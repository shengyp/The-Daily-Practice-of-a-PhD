package com.phd.backend.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.phd.backend.config.ApiException;
import com.phd.backend.model.ArticleEntity;
import com.phd.backend.model.CategoryEntity;
import com.phd.backend.model.SubmissionEntity;
import com.phd.backend.repository.ArticleRepository;
import com.phd.backend.repository.CategoryRepository;
import com.phd.backend.repository.SubmissionRepository;
import jakarta.annotation.PostConstruct;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

@Service
public class TaxonomyService {

    private final CategoryRepository categoryRepository;
    private final SubmissionRepository submissionRepository;
    private final ArticleRepository articleRepository;
    private final ObjectMapper objectMapper;
    private JsonNode taxonomyMeta;

    public TaxonomyService(CategoryRepository categoryRepository, SubmissionRepository submissionRepository,
                           ArticleRepository articleRepository, ObjectMapper objectMapper) {
        this.categoryRepository = categoryRepository;
        this.submissionRepository = submissionRepository;
        this.articleRepository = articleRepository;
        this.objectMapper = objectMapper;
    }

    @PostConstruct
    public void loadMeta() {
        try (InputStream stream = new ClassPathResource("data/taxonomy.json").getInputStream()) {
            taxonomyMeta = objectMapper.readTree(stream);
        } catch (Exception ex) {
            throw new IllegalStateException("无法读取 taxonomy.json", ex);
        }
    }

    public List<CategoryEntity> allCategories() {
        return categoryRepository.findAllByOrderBySortOrderAscIdAsc();
    }

    public CategoryEntity categoryById(String id) {
        if (id == null) {
            return null;
        }
        return categoryRepository.findById(id).orElse(null);
    }

    public boolean isLeaf(String id) {
        CategoryEntity entity = categoryById(id);
        return entity != null && categoryRepository.countByParentId(id) == 0;
    }

    public String nodeName(String id) {
        CategoryEntity entity = categoryById(id);
        return entity == null || entity.name == null ? "" : entity.name;
    }

    public String rootIdForNode(String id) {
        CategoryEntity entity = categoryById(id);
        if (entity == null) {
            return "";
        }
        if (entity.rootId != null && !entity.rootId.isEmpty()) {
            return entity.rootId;
        }
        List<Map<String, Object>> path = pathMinimal(id);
        return path.isEmpty() ? "" : String.valueOf(path.get(0).get("id"));
    }

    public List<Map<String, Object>> pathMinimal(String id) {
        List<CategoryEntity> all = allCategories();
        Map<String, CategoryEntity> byId = index(all);
        List<Map<String, Object>> result = new ArrayList<>();
        CategoryEntity current = byId.get(id);
        int guard = 0;
        while (current != null && guard++ < 16) {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("id", current.id);
            item.put("slug", current.slug);
            item.put("name", current.name);
            item.put("level", current.level);
            result.add(item);
            current = current.parentId == null ? null : byId.get(current.parentId);
        }
        Collections.reverse(result);
        return result;
    }

    public List<String> pathNames(String id) {
        List<String> names = new ArrayList<>();
        for (Map<String, Object> item : pathMinimal(id)) {
            names.add(String.valueOf(item.get("name")));
        }
        return names;
    }

    public List<String> leafIds(String nodeId) {
        List<CategoryEntity> all = allCategories();
        Map<String, CategoryEntity> byId = index(all);
        CategoryEntity node = byId.get(nodeId);
        if (node == null) {
            return List.of();
        }
        List<String> result = new ArrayList<>();
        collectLeaves(nodeId, byId, result);
        return result;
    }

    private void collectLeaves(String nodeId, Map<String, CategoryEntity> byId, List<String> out) {
        boolean hasChild = false;
        for (CategoryEntity entity : byId.values()) {
            if (nodeId.equals(entity.parentId)) {
                hasChild = true;
                collectLeaves(entity.id, byId, out);
            }
        }
        if (!hasChild) {
            out.add(nodeId);
        }
    }

    public List<Map<String, Object>> getCountedTree() {
        List<CategoryEntity> all = allCategories();
        Map<String, CategoryEntity> byId = index(all);
        CountResult counts = computeCounts(byId);
        Map<String, List<CategoryEntity>> childrenByParent = new LinkedHashMap<>();
        for (CategoryEntity entity : all) {
            childrenByParent.computeIfAbsent(entity.parentId == null ? "" : entity.parentId,
                    key -> new ArrayList<>()).add(entity);
        }
        List<Map<String, Object>> roots = new ArrayList<>();
        for (CategoryEntity root : all) {
            if (root.parentId == null) {
                roots.add(buildNode(root, byId, childrenByParent, counts));
            }
        }
        return roots;
    }

    private Map<String, Object> buildNode(CategoryEntity entity, Map<String, CategoryEntity> byId,
                                          Map<String, List<CategoryEntity>> childrenByParent,
                                          CountResult counts) {
        List<Map<String, Object>> children = new ArrayList<>();
        for (CategoryEntity child : childrenByParent.getOrDefault(entity.id, List.of())) {
            children.add(buildNode(child, byId, childrenByParent, counts));
        }
        Map<String, Object> node = new LinkedHashMap<>();
        node.put("id", entity.id);
        node.put("slug", entity.slug);
        node.put("name", entity.name);
        node.put("level", entity.level);
        node.put("icon", entity.icon == null ? "" : entity.icon);
        node.put("description", entity.description == null ? "" : entity.description);
        node.put("rootId", entity.rootId == null ? "" : entity.rootId);
        node.put("parentId", entity.parentId);
        node.put("originalCategories", parseStringArray(entity.originalCategoriesJson));
        node.put("directArticleCount", counts.direct.getOrDefault(entity.id, 0));
        node.put("articleCount", counts.total.getOrDefault(entity.id, 0));
        node.put("children", children);
        return node;
    }

    /**
     * Counts are computed from the live tables, never from the static seed counters,
     * so admin category edits and soft-deleted resources are reflected immediately.
     */
    private CountResult computeCounts(Map<String, CategoryEntity> byId) {
        CountResult result = new CountResult();
        for (ArticleEntity article : articleRepository.findAllByOrderBySortOrderAscIdAsc()) {
            if (article.deletedAt != null) {
                continue;
            }
            if ("topic".equals(ArticleService.normalizeScope(article.scope))) {
                continue;
            }
            if (article.nodeId == null || !byId.containsKey(article.nodeId)) {
                continue;
            }
            result.baseCount++;
            result.direct.merge(article.nodeId, 1, Integer::sum);
            incrementPath(article.nodeId, byId, result.total);
        }
        List<SubmissionEntity> approved = submissionRepository.findByStatusOrderByCreatedAtDesc("approved");
        for (SubmissionEntity submission : approved) {
            if (submission.deletedAt != null) {
                continue;
            }
            if ("topic".equals(ArticleService.normalizeScope(submission.scope))) {
                continue;
            }
            String leaf = submission.finalNodeId != null && !submission.finalNodeId.isEmpty()
                    ? submission.finalNodeId : submission.expectedNodeId;
            if (leaf == null || !byId.containsKey(leaf)) {
                continue;
            }
            result.validCount++;
            result.direct.merge(leaf, 1, Integer::sum);
            incrementPath(leaf, byId, result.total);
        }
        return result;
    }

    private void incrementPath(String nodeId, Map<String, CategoryEntity> byId, Map<String, Integer> target) {
        CategoryEntity current = byId.get(nodeId);
        int guard = 0;
        while (current != null && guard++ < 16) {
            target.merge(current.id, 1, Integer::sum);
            current = current.parentId == null ? null : byId.get(current.parentId);
        }
    }

    public Map<String, Object> getTaxonomyPayload() {
        List<CategoryEntity> all = allCategories();
        Map<String, CategoryEntity> byId = index(all);
        CountResult counts = computeCounts(byId);
        Map<String, List<CategoryEntity>> childrenByParent = new LinkedHashMap<>();
        for (CategoryEntity entity : all) {
            childrenByParent.computeIfAbsent(entity.parentId == null ? "" : entity.parentId,
                    key -> new ArrayList<>()).add(entity);
        }
        List<Map<String, Object>> roots = new ArrayList<>();
        for (CategoryEntity root : all) {
            if (root.parentId == null) {
                roots.add(buildNode(root, byId, childrenByParent, counts));
            }
        }
        Map<String, Object> payload = new LinkedHashMap<>();
        payload.put("version", taxonomyMeta.path("version").asText(""));
        payload.put("source", taxonomyMeta.path("source").asText(""));
        payload.put("sourceUrl", taxonomyMeta.path("sourceUrl").asText(""));
        payload.put("updatedAt", taxonomyMeta.path("updatedAt").asText(""));
        Map<String, Object> stats = new LinkedHashMap<>();
        JsonNode metaStats = taxonomyMeta.path("stats");
        if (metaStats.isObject()) {
            var fields = metaStats.fields();
            while (fields.hasNext()) {
                var entry = fields.next();
                JsonNode value = entry.getValue();
                if (value.isIntegralNumber()) {
                    stats.put(entry.getKey(), value.asLong());
                } else if (value.isTextual()) {
                    stats.put(entry.getKey(), value.asText());
                } else {
                    stats.put(entry.getKey(), objectMapper.convertValue(value, Object.class));
                }
            }
        }
        long small = all.stream().filter(c -> c.level != null && c.level == 2).count();
        long third = all.stream().filter(c -> c.level != null && c.level == 3).count();
        long leaves = all.stream().filter(c -> categoryRepository.countByParentId(c.id) == 0).count();
        stats.put("roots", (long) roots.size());
        stats.put("smallCategories", small);
        stats.put("thirdLevelCategories", third);
        stats.put("totalNodes", (long) all.size());
        stats.put("leafNodes", leaves);
        stats.put("articles", (long) counts.baseCount + counts.validCount);
        payload.put("stats", stats);
        payload.put("roots", roots);
        return payload;
    }

    public Map<String, Object> getCategoryInfo(String slug) {
        List<Map<String, Object>> roots = getCountedTree();
        Map<String, Object> node = findInTree(roots, slug);
        if (node == null) {
            throw new ApiException("NOT_FOUND", "栏目不存在", 404);
        }
        String nodeId = String.valueOf(node.get("id"));
        List<Map<String, Object>> path = pathMinimal(nodeId);
        List<Object> leafIds = new ArrayList<>();
        collectLeafIdsFromMap(node, leafIds);
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("node", node);
        result.put("path", path);
        result.put("isLeaf", isLeaf(nodeId));
        result.put("leafIds", leafIds);
        return result;
    }

    @SuppressWarnings("unchecked")
    private void collectLeafIdsFromMap(Map<String, Object> node, List<Object> out) {
        List<Map<String, Object>> children = (List<Map<String, Object>>) node.get("children");
        if (children == null || children.isEmpty()) {
            out.add(node.get("id"));
            return;
        }
        for (Map<String, Object> child : children) {
            collectLeafIdsFromMap(child, out);
        }
    }

    @SuppressWarnings("unchecked")
    public Map<String, Object> findInTree(List<Map<String, Object>> nodes, String id) {
        for (Map<String, Object> node : nodes) {
            if (id.equals(node.get("id")) || id.equals(node.get("slug"))) {
                return node;
            }
            List<Map<String, Object>> children = (List<Map<String, Object>>) node.get("children");
            if (children != null) {
                Map<String, Object> found = findInTree(children, id);
                if (found != null) {
                    return found;
                }
            }
        }
        return null;
    }

    public List<String> parseStringArray(String json) {
        List<String> result = new ArrayList<>();
        if (json == null || json.isBlank()) {
            return result;
        }
        try {
            JsonNode node = objectMapper.readTree(json);
            if (node.isArray()) {
                for (JsonNode item : node) {
                    result.add(item.asText());
                }
            }
        } catch (Exception ignored) {
            // keep empty list for invalid historical data
        }
        return result;
    }

    public Map<String, CategoryEntity> index(List<CategoryEntity> all) {
        Map<String, CategoryEntity> map = new LinkedHashMap<>();
        for (CategoryEntity entity : all) {
            map.put(entity.id, entity);
        }
        return map;
    }

    private static class CountResult {
        Map<String, Integer> total = new LinkedHashMap<>();
        Map<String, Integer> direct = new LinkedHashMap<>();
        int baseCount = 0;
        int validCount = 0;
    }
}
