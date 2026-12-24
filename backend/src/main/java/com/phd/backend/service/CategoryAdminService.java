package com.phd.backend.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.phd.backend.config.ApiException;
import com.phd.backend.model.ArticleEntity;
import com.phd.backend.model.CategoryEntity;
import com.phd.backend.model.SubmissionEntity;
import com.phd.backend.model.SubscriptionEntity;
import com.phd.backend.model.UserEntity;
import com.phd.backend.repository.ArticleRepository;
import com.phd.backend.repository.CategoryRepository;
import com.phd.backend.repository.SubmissionRepository;
import com.phd.backend.repository.SubscriptionRepository;
import java.time.Instant;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.regex.Pattern;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Admin-facing category management. Categories are stored in MySQL and the
 * public taxonomy endpoints read them live, so changes take effect immediately.
 * The site navigation is fixed at three levels, so every write validates depth.
 */
@Service
public class CategoryAdminService {

    private static final int MAX_LEVEL = 3;
    private static final Pattern SLUG_PATTERN = Pattern.compile("^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$");

    private final CategoryRepository categoryRepository;
    private final ArticleRepository articleRepository;
    private final SubmissionRepository submissionRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final TaxonomyService taxonomyService;
    private final ObjectMapper objectMapper;

    public CategoryAdminService(CategoryRepository categoryRepository, ArticleRepository articleRepository,
                                SubmissionRepository submissionRepository,
                                SubscriptionRepository subscriptionRepository,
                                TaxonomyService taxonomyService, ObjectMapper objectMapper) {
        this.categoryRepository = categoryRepository;
        this.articleRepository = articleRepository;
        this.submissionRepository = submissionRepository;
        this.subscriptionRepository = subscriptionRepository;
        this.taxonomyService = taxonomyService;
        this.objectMapper = objectMapper;
    }

    public List<Map<String, Object>> tree() {
        return taxonomyService.getCountedTree();
    }

    @Transactional
    public Map<String, Object> create(UserEntity admin, Map<String, Object> body) {
        String name = validateName(body.get("name"));
        String slug = trim(body.get("slug"));
        if (slug.isEmpty()) {
            slug = generateSlug();
        } else {
            validateSlug(slug);
        }
        String icon = validateIcon(body.get("icon"));
        String description = validateDescription(body.get("description"));
        String parentId = trim(body.get("parentId"));
        CategoryEntity parent = null;
        if (!parentId.isEmpty()) {
            parent = categoryRepository.findById(parentId).orElse(null);
            if (parent == null) {
                throw new ApiException("NOT_FOUND", "上级栏目不存在", 404);
            }
            if (parent.level != null && parent.level >= MAX_LEVEL) {
                throw new ApiException("VALIDATION", "当前站点最多支持三级栏目，不能再向下新增", 400);
            }
        }
        ensureUniqueIdentifiers(slug, null);

        CategoryEntity entity = new CategoryEntity();
        entity.id = slug;
        entity.slug = slug;
        entity.name = name;
        entity.level = parent == null ? 1 : (parent.level == null ? 1 : parent.level) + 1;
        entity.icon = icon;
        entity.description = description;
        entity.parentId = parent == null ? null : parent.id;
        entity.rootId = parent == null ? "" : (parent.level != null && parent.level == 1
                ? parent.id : (parent.rootId == null ? "" : parent.rootId));
        entity.originalCategoriesJson = "[]";
        entity.directArticleCount = 0;
        entity.articleCount = 0;
        int maxSort = -1;
        for (CategoryEntity item : categoryRepository.findAllByOrderBySortOrderAscIdAsc()) {
            maxSort = Math.max(maxSort, item.sortOrder == null ? 0 : item.sortOrder);
        }
        entity.sortOrder = maxSort + 1;
        categoryRepository.saveAndFlush(entity);
        return response(entity.id);
    }

    @Transactional
    public Map<String, Object> update(UserEntity admin, String id, Map<String, Object> body) {
        CategoryEntity entity = categoryRepository.findById(id).orElse(null);
        if (entity == null) {
            throw new ApiException("NOT_FOUND", "栏目不存在", 404);
        }
        List<CategoryEntity> all = categoryRepository.findAllByOrderBySortOrderAscIdAsc();
        Map<String, CategoryEntity> byId = index(all);

        if (body.containsKey("name")) {
            entity.name = validateName(body.get("name"));
        }
        if (body.containsKey("slug")) {
            String slug = trim(body.get("slug"));
            if (slug.isEmpty()) {
                throw new ApiException("VALIDATION", "栏目路径标识不能为空", 400);
            }
            validateSlug(slug);
            ensureUniqueIdentifiers(slug, id);
            entity.slug = slug;
        }
        if (body.containsKey("icon")) {
            entity.icon = validateIcon(body.get("icon"));
        }
        if (body.containsKey("description")) {
            entity.description = validateDescription(body.get("description"));
        }

        if (body.containsKey("parentId")) {
            String parentId = trim(body.get("parentId"));
            String newParentId = parentId.isEmpty() ? null : parentId;
            if (id.equals(newParentId)) {
                throw new ApiException("VALIDATION", "不能把栏目移动到自己的下方", 400);
            }
            CategoryEntity parent = null;
            if (newParentId != null) {
                parent = byId.get(newParentId);
                if (parent == null) {
                    throw new ApiException("NOT_FOUND", "上级栏目不存在", 404);
                }
                Set<String> subtree = new LinkedHashSet<>();
                collectSubtreeIds(id, all, subtree);
                if (subtree.contains(newParentId)) {
                    throw new ApiException("VALIDATION", "不能把栏目移动到自己的子栏目下", 400);
                }
                if (parent.level != null && parent.level >= MAX_LEVEL) {
                    throw new ApiException("VALIDATION", "当前站点最多支持三级栏目，不能移动到这里", 400);
                }
            }
            int newLevel = parent == null ? 1 : (parent.level == null ? 1 : parent.level) + 1;
            int heightBelow = heightOf(id, all);
            if (newLevel + heightBelow > MAX_LEVEL) {
                throw new ApiException("VALIDATION", "移动后栏目层级将超过三级，请先调整子栏目", 400);
            }
            entity.parentId = newParentId;
            String rootIdForEntity = parent == null ? "" : (parent.level != null && parent.level == 1
                    ? parent.id : (parent.rootId == null ? "" : parent.rootId));
            applyHierarchy(entity, newLevel, rootIdForEntity, byId);
        }
        categoryRepository.saveAndFlush(entity);
        return response(entity.id);
    }

    @Transactional
    public Map<String, Object> delete(UserEntity admin, String id) {
        CategoryEntity entity = categoryRepository.findById(id).orElse(null);
        if (entity == null) {
            throw new ApiException("NOT_FOUND", "栏目不存在", 404);
        }
        long children = categoryRepository.countByParentId(id);
        if (children > 0) {
            throw new ApiException("VALIDATION", "该栏目下还有子栏目，请先删除或移走子栏目", 400);
        }
        long resourceCount = 0;
        for (ArticleEntity article : articleRepository.findAllByOrderBySortOrderAscIdAsc()) {
            if (id.equals(article.nodeId)) {
                resourceCount++;
            }
        }
        if (resourceCount > 0) {
            throw new ApiException("VALIDATION", "该栏目下仍有 " + resourceCount + " 篇资源（含待还原资源），请先处理后再删除栏目", 400);
        }
        for (SubmissionEntity submission : submissionRepository.findAllByOrderByCreatedAtDesc()) {
            if ("pending".equals(submission.status) || "approved".equals(submission.status)) {
                if (id.equals(submission.expectedNodeId) || id.equals(submission.finalNodeId)) {
                    throw new ApiException("VALIDATION", "该栏目仍有关联投稿，请先处理后再删除栏目", 400);
                }
            }
        }
        categoryRepository.delete(entity);
        categoryRepository.flush();
        pruneSubscriptions(id);
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("deletedId", id);
        result.put("tree", taxonomyService.getCountedTree());
        return result;
    }

    private Map<String, Object> response(String id) {
        List<Map<String, Object>> tree = taxonomyService.getCountedTree();
        Map<String, Object> node = taxonomyService.findInTree(tree, id);
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("node", node);
        result.put("tree", tree);
        return result;
    }

    private Map<String, CategoryEntity> index(List<CategoryEntity> all) {
        Map<String, CategoryEntity> byId = new LinkedHashMap<>();
        for (CategoryEntity entity : all) {
            byId.put(entity.id, entity);
        }
        return byId;
    }

    private void ensureUniqueIdentifiers(String slug, String currentId) {
        for (CategoryEntity item : categoryRepository.findAllByOrderBySortOrderAscIdAsc()) {
            if (currentId != null && currentId.equals(item.id)) {
                continue;
            }
            if (item.id.equalsIgnoreCase(slug) || (item.slug != null && item.slug.equalsIgnoreCase(slug))) {
                throw new ApiException("VALIDATION", "栏目路径标识已存在，请更换一个", 400);
            }
        }
    }

    private String generateSlug() {
        for (int attempt = 0; attempt < 10; attempt++) {
            String candidate = "cat-" + UUID.randomUUID().toString().replace("-", "").substring(0, 8);
            boolean used = categoryRepository.findAllByOrderBySortOrderAscIdAsc().stream()
                    .anyMatch(item -> item.id.equalsIgnoreCase(candidate)
                            || (item.slug != null && item.slug.equalsIgnoreCase(candidate)));
            if (!used) {
                return candidate;
            }
        }
        throw new ApiException("INTERNAL_ERROR", "无法生成栏目路径标识", 500);
    }

    private void applyHierarchy(CategoryEntity node, int level, String rootIdForNode,
                                Map<String, CategoryEntity> byId) {
        node.level = level;
        node.rootId = level == 1 ? "" : (rootIdForNode == null ? "" : rootIdForNode);
        categoryRepository.save(node);
        String childrenRootId = level == 1 ? node.id : node.rootId;
        for (CategoryEntity child : byId.values()) {
            if (node.id.equals(child.parentId)) {
                applyHierarchy(child, level + 1, childrenRootId, byId);
            }
        }
    }

    private void collectSubtreeIds(String nodeId, List<CategoryEntity> all, Set<String> out) {
        out.add(nodeId);
        for (CategoryEntity item : all) {
            if (nodeId.equals(item.parentId)) {
                collectSubtreeIds(item.id, all, out);
            }
        }
    }

    private int heightOf(String nodeId, List<CategoryEntity> all) {
        int height = 0;
        for (CategoryEntity item : all) {
            if (nodeId.equals(item.parentId)) {
                height = Math.max(height, 1 + heightOf(item.id, all));
            }
        }
        return height;
    }

    private void pruneSubscriptions(String categoryId) {
        for (SubscriptionEntity subscription : subscriptionRepository.findAll()) {
            List<String> leafIds = taxonomyService.parseStringArray(subscription.leafIdsJson);
            List<String> kept = new ArrayList<>();
            for (String leafId : leafIds) {
                if (!categoryId.equals(leafId) && !kept.contains(leafId)) {
                    kept.add(leafId);
                }
            }
            if (kept.size() != leafIds.size()) {
                try {
                    subscription.leafIdsJson = objectMapper.writeValueAsString(kept);
                } catch (Exception ex) {
                    subscription.leafIdsJson = "[]";
                }
                subscription.updatedAt = Instant.now();
                subscriptionRepository.save(subscription);
            }
        }
    }

    private String validateName(Object value) {
        String name = trim(value);
        if (name.isEmpty() || name.length() > 60) {
            throw new ApiException("VALIDATION", "栏目名称需为 1–60 个字符", 400);
        }
        return name;
    }

    private void validateSlug(String slug) {
        if (!SLUG_PATTERN.matcher(slug).matches()) {
            throw new ApiException("VALIDATION", "栏目路径标识仅支持字母、数字、连字符或下划线，且不超过 64 个字符", 400);
        }
    }

    private String validateIcon(Object value) {
        String icon = trim(value);
        if (icon.length() > 16) {
            throw new ApiException("VALIDATION", "栏目图标不能超过 16 个字符", 400);
        }
        return icon;
    }

    private String validateDescription(Object value) {
        String description = trim(value);
        if (description.length() > 500) {
            throw new ApiException("VALIDATION", "栏目简介不能超过 500 个字符", 400);
        }
        return description;
    }

    private String trim(Object value) {
        return value == null ? "" : String.valueOf(value).trim();
    }
}
