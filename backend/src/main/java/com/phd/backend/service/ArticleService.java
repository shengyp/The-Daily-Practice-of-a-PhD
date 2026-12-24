package com.phd.backend.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.phd.backend.config.ApiException;
import com.phd.backend.model.ArticleEntity;
import com.phd.backend.model.CategoryEntity;
import com.phd.backend.model.SubmissionEntity;
import com.phd.backend.model.UserEntity;
import com.phd.backend.repository.ArticleRepository;
import com.phd.backend.repository.SubmissionRepository;
import com.phd.backend.repository.UserRepository;
import jakarta.annotation.PostConstruct;
import java.io.InputStream;
import java.net.URI;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

@Service
public class ArticleService {

    private static final int SEARCH_MAX_GAP = 2;

    private final ArticleRepository articleRepository;
    private final SubmissionRepository submissionRepository;
    private final UserRepository userRepository;
    private final TaxonomyService taxonomyService;
    private final ObjectMapper objectMapper;
    private List<TopicDef> topics = List.of();

    public ArticleService(ArticleRepository articleRepository, SubmissionRepository submissionRepository,
                          UserRepository userRepository, TaxonomyService taxonomyService,
                          ObjectMapper objectMapper) {
        this.articleRepository = articleRepository;
        this.submissionRepository = submissionRepository;
        this.userRepository = userRepository;
        this.taxonomyService = taxonomyService;
        this.objectMapper = objectMapper;
    }

    @PostConstruct
    public void loadTopics() {
        try (InputStream stream = new ClassPathResource("data/topics.json").getInputStream()) {
            JsonNode root = objectMapper.readTree(stream);
            List<TopicDef> loaded = new ArrayList<>();
            if (root.isArray()) {
                for (JsonNode node : root) {
                    loaded.add(new TopicDef(
                            node.path("id").asText(),
                            node.path("slug").asText(),
                            node.path("name").asText(),
                            node.path("description").asText(),
                            node.path("icon").asText("")
                    ));
                }
            }
            this.topics = loaded;
        } catch (Exception ex) {
            throw new IllegalStateException("无法读取 topics.json", ex);
        }
    }

    public static String normalizeResourceType(Object value) {
        return "video".equals(value) ? "video" : "article";
    }

    public static String normalizeScope(Object value) {
        return "topic".equals(value) ? "topic" : "category";
    }

    private TopicDef findTopic(String slug) {
        if (slug == null) {
            return null;
        }
        for (TopicDef topic : topics) {
            if (topic.slug().equals(slug)) {
                return topic;
            }
        }
        return null;
    }

    public boolean isTopic(String slug) {
        return findTopic(slug) != null;
    }

    public String topicName(String slug) {
        TopicDef topic = findTopic(slug);
        return topic == null ? "" : topic.name();
    }

    private String effectiveNodeId(SubmissionEntity submission) {
        String nodeId = submission.finalNodeId != null && !submission.finalNodeId.isEmpty()
                ? submission.finalNodeId : submission.expectedNodeId;
        return nodeId == null ? "" : nodeId;
    }


    public String getSourceDomain(String url) {
        if (url == null) {
            return "";
        }
        try {
            URI uri = new URI(url.trim());
            String host = uri.getHost();
            if (host == null) {
                return "";
            }
            host = host.toLowerCase(Locale.ROOT);
            return host.startsWith("www.") ? host.substring(4) : host;
        } catch (Exception ex) {
            return "";
        }
    }

    public List<Map<String, Object>> mergedRawArticles() {
        List<Map<String, Object>> result = new ArrayList<>();
        List<SubmissionEntity> approved = new ArrayList<>(
                submissionRepository.findByStatusOrderByCreatedAtDesc("approved"));
        approved.sort((a, b) -> sortKey(b).compareTo(sortKey(a)));
        for (SubmissionEntity submission : approved) {
            if (submission.deletedAt != null) {
                continue;
            }
            Map<String, Object> article = buildSubmissionArticle(submission);
            if (article != null) {
                result.add(article);
            }
        }
        for (ArticleEntity entity : articleRepository.findAllByOrderBySortOrderAscIdAsc()) {
            if (entity.deletedAt != null) {
                continue;
            }
            Map<String, Object> article = new LinkedHashMap<>();
            article.put("id", entity.id);
            article.put("title", entity.title == null ? "" : entity.title);
            article.put("url", entity.url == null ? "" : entity.url);
            article.put("date", entity.date == null ? "" : entity.date);
            article.put("extras", parseExtras(entity.extrasJson));
            article.put("originalCategory", entity.originalCategory == null ? "" : entity.originalCategory);
            article.put("nodeId", entity.nodeId == null ? "" : entity.nodeId);
            article.put("scope", normalizeScope(entity.scope));
            article.put("topicSlug", entity.topicSlug == null ? "" : entity.topicSlug);
            article.put("isSubmission", false);
            article.put("resourceType", normalizeResourceType(entity.resourceType));
            article.put("cover", entity.cover == null ? "" : entity.cover);
            result.add(article);
        }
        return result;
    }

    private String sortKey(SubmissionEntity submission) {
        if (submission.reviewedAt != null) {
            return submission.reviewedAt.toString();
        }
        return submission.createdAt == null ? "" : submission.createdAt.toString();
    }

    private Map<String, Object> buildSubmissionArticle(SubmissionEntity submission) {
        String scope = normalizeScope(submission.scope);
        String nodeId = "";
        String topicSlug = "";
        if ("topic".equals(scope)) {
            topicSlug = submission.finalTopicSlug != null && !submission.finalTopicSlug.isEmpty()
                    ? submission.finalTopicSlug
                    : (submission.expectedTopicSlug == null ? "" : submission.expectedTopicSlug);
            if (!isTopic(topicSlug)) {
                return null;
            }
        } else {
            nodeId = effectiveNodeId(submission);
            if (nodeId.isEmpty() || taxonomyService.categoryById(nodeId) == null) {
                return null;
            }
        }
        String dateSource = submission.reviewedAt != null
                ? submission.reviewedAt.toString()
                : (submission.createdAt == null ? "" : submission.createdAt.toString());
        String date = dateSource.length() >= 10 ? dateSource.substring(0, 10) : dateSource;
        UserEntity user = userRepository.findById(submission.userId).orElse(null);
        SubmitterInfo submitter = resolveSubmitter(submission, user);
        Map<String, Object> article = new LinkedHashMap<>();
        article.put("id", "submitted-" + submission.id);
        article.put("title", submission.title == null ? "" : submission.title);
        article.put("url", submission.url == null ? "" : submission.url);
        article.put("date", date);
        article.put("extras", new ArrayList<>());
        article.put("originalCategory", "topic".equals(scope) ? "专题投稿" : "投稿收录");
        article.put("scope", scope);
        article.put("topicSlug", topicSlug);
        article.put("nodeId", nodeId);
        article.put("resourceType", normalizeResourceType(submission.resourceType));
        article.put("cover", submission.cover == null ? "" : submission.cover);
        article.put("isSubmission", true);
        article.put("submissionId", submission.id);
        article.put("submitter", submitter.name);
        article.put("submitterId", submitter.id);
        article.put("submitterName", submitter.name);
        article.put("submitterAnonymous", submitter.anonymous);
        article.put("submitterClickable", submitter.clickable);
        article.put("createdAt", submission.createdAt == null ? "" : submission.createdAt.toString());
        article.put("reviewedAt", submission.reviewedAt == null ? "" : submission.reviewedAt.toString());
        return article;
    }

    public SubmitterInfo resolveSubmitter(SubmissionEntity submission, UserEntity user) {
        boolean anonymous = Boolean.TRUE.equals(submission.anonymous)
                && (user == null || !"admin".equals(user.role));
        if (anonymous) {
            return new SubmitterInfo("", "匿名", true, false);
        }
        String name;
        if (user != null && user.nickname != null && !user.nickname.isEmpty()) {
            name = user.nickname;
        } else if (submission.submitterName != null && !submission.submitterName.isEmpty()) {
            name = submission.submitterName;
        } else {
            name = "未知用户";
        }
        return new SubmitterInfo(user != null ? user.id : "", name, false, user != null);
    }

    public Map<String, Object> enrich(Map<String, Object> raw) {
        Map<String, Object> article = new LinkedHashMap<>(raw);
        String scope = normalizeScope(article.get("scope"));
        String topicSlug = str(article.get("topicSlug"));
        String nodeId = str(article.get("nodeId"));
        List<Map<String, Object>> path = new ArrayList<>();
        List<String> categoryPath = new ArrayList<>();
        String nodeName;
        String rootId = "";
        String topicName = "";
        if ("topic".equals(scope)) {
            topicName = topicName(topicSlug);
            nodeId = "";
            nodeName = "";
            article.put("nodeId", "");
        } else {
            CategoryEntity node = taxonomyService.categoryById(nodeId);
            path = taxonomyService.pathMinimal(nodeId);
            for (Map<String, Object> item : path) {
                categoryPath.add(str(item.get("name")));
            }
            if (node != null && node.name != null) {
                nodeName = node.name;
            } else if (!categoryPath.isEmpty()) {
                nodeName = categoryPath.get(categoryPath.size() - 1);
            } else {
                nodeName = "";
            }
            if (node != null && node.rootId != null && !node.rootId.isEmpty()) {
                rootId = node.rootId;
            } else if (!path.isEmpty()) {
                rootId = str(path.get(0).get("id"));
            }
            topicSlug = "";
            article.put("topicSlug", "");
        }
        article.put("scope", scope);
        article.put("topicSlug", topicSlug);
        article.put("topicName", topicName);
        article.put("isSubmission", Boolean.TRUE.equals(article.get("isSubmission")));
        article.put("rootId", rootId);
        article.put("nodeName", nodeName);
        article.put("categoryPath", categoryPath);
        article.put("categoryNodes", path);
        article.put("resourceType", normalizeResourceType(article.get("resourceType")));
        article.put("cover", article.get("cover") instanceof String ? article.get("cover") : "");
        article.put("source", getSourceDomain(str(article.get("url"))));
        return article;
    }

    private Object parseExtras(String json) {
        if (json == null || json.isBlank()) {
            return new ArrayList<>();
        }
        try {
            JsonNode node = objectMapper.readTree(json);
            if (node.isArray()) {
                return objectMapper.convertValue(node, List.class);
            }
        } catch (Exception ignored) {
            // invalid historical extras -> empty
        }
        return new ArrayList<>();
    }

    public List<Map<String, Object>> mergedEnrichedArticles() {
        List<Map<String, Object>> result = new ArrayList<>();
        for (Map<String, Object> raw : mergedRawArticles()) {
            result.add(enrich(raw));
        }
        return result;
    }

    public Map<String, Object> findArticleById(String id) {
        for (Map<String, Object> article : mergedRawArticles()) {
            if (id.equals(article.get("id"))) {
                return enrich(article);
            }
        }
        return null;
    }

    private List<Map<String, Object>> sortByDate(List<Map<String, Object>> items) {
        List<Map<String, Object>> copy = new ArrayList<>(items);
        copy.sort((a, b) -> {
            String da = str(a.get("date"));
            String db = str(b.get("date"));
            if (da.isEmpty() && db.isEmpty()) {
                return 0;
            }
            if (da.isEmpty()) {
                return 1;
            }
            if (db.isEmpty()) {
                return -1;
            }
            return db.compareTo(da);
        });
        return copy;
    }

    private Map<String, Object> paginate(List<Map<String, Object>> items, int page, int pageSize) {
        int size = Math.max(1, Math.min(100, pageSize <= 0 ? 20 : pageSize));
        int requestedPage = Math.max(1, page);
        int total = items.size();
        int totalPages = Math.max(1, (int) Math.ceil((double) total / size));
        int current = Math.min(requestedPage, totalPages);
        int from = (current - 1) * size;
        int to = Math.min(from + size, total);
        List<Map<String, Object>> pageItems = new ArrayList<>(items.subList(from, to));
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("items", pageItems);
        result.put("page", current);
        result.put("pageSize", size);
        result.put("total", total);
        result.put("totalPages", totalPages);
        return result;
    }

    public Map<String, Object> getArticles(String nodeId, int page, int pageSize, String sort) {
        CategoryEntity node = taxonomyService.categoryById(nodeId);
        if (node == null) {
            throw new ApiException("NOT_FOUND", "栏目不存在", 404);
        }
        Set<String> allowed = new LinkedHashSet<>(taxonomyService.leafIds(nodeId));
        List<Map<String, Object>> filtered = new ArrayList<>();
        for (Map<String, Object> article : mergedRawArticles()) {
            if (!"category".equals(normalizeScope(article.get("scope")))) {
                continue;
            }
            if (allowed.contains(str(article.get("nodeId")))) {
                filtered.add(article);
            }
        }
        if ("latest".equals(sort)) {
            filtered = sortByDate(filtered);
        }
        Map<String, Object> pageMap = paginate(filtered, page, pageSize);
        List<Map<String, Object>> enriched = new ArrayList<>();
        for (Object item : (List<?>) pageMap.get("items")) {
            enriched.add(enrich((Map<String, Object>) item));
        }
        pageMap.put("items", enriched);
        return pageMap;
    }

    public List<Map<String, Object>> getLatestArticles(Integer limit) {
        int lim = (limit == null || limit == 0) ? 8 : Math.max(1, limit);
        List<Map<String, Object>> all = mergedEnrichedArticles();
        List<Map<String, Object>> sorted = sortByDate(all);
        return new ArrayList<>(sorted.subList(0, Math.min(lim, sorted.size())));
    }

    public List<Map<String, Object>> getTopics() {
        List<Map<String, Object>> result = new ArrayList<>();
        for (TopicDef topic : topics) {
            result.add(topicSummary(topic));
        }
        return result;
    }

    public Map<String, Object> getTopicInfo(String slug) {
        TopicDef topic = findTopic(slug);
        if (topic == null) {
            throw new ApiException("NOT_FOUND", "专题不存在", 404);
        }
        return topicSummary(topic);
    }

    public Map<String, Object> getTopicArticles(String slug, int page, int pageSize) {
        TopicDef topic = findTopic(slug);
        if (topic == null) {
            throw new ApiException("NOT_FOUND", "专题不存在", 404);
        }
        List<Map<String, Object>> filtered = new ArrayList<>();
        for (Map<String, Object> article : mergedRawArticles()) {
            if ("topic".equals(normalizeScope(article.get("scope")))
                    && topic.slug().equals(str(article.get("topicSlug")))) {
                filtered.add(article);
            }
        }
        filtered = sortByDate(filtered);
        Map<String, Object> pageMap = paginate(filtered, page, pageSize);
        List<Map<String, Object>> enriched = new ArrayList<>();
        for (Object item : (List<?>) pageMap.get("items")) {
            enriched.add(enrich((Map<String, Object>) item));
        }
        pageMap.put("items", enriched);
        return pageMap;
    }

    private Map<String, Object> topicSummary(TopicDef topic) {
        int count = 0;
        for (Map<String, Object> article : mergedRawArticles()) {
            if ("topic".equals(normalizeScope(article.get("scope")))
                    && topic.slug().equals(str(article.get("topicSlug")))) {
                count++;
            }
        }
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("id", topic.id());
        result.put("slug", topic.slug());
        result.put("name", topic.name());
        result.put("description", topic.description());
        result.put("icon", topic.icon());
        result.put("articleCount", count);
        result.put("empty", count == 0);
        return result;
    }

    public Map<String, Object> getSearchFacets() {
        List<Map<String, Object>> all = mergedRawArticles();
        Map<String, Integer> yearCounts = new LinkedHashMap<>();
        Map<String, Integer> sourceCounts = new LinkedHashMap<>();
        for (Map<String, Object> article : all) {
            String date = str(article.get("date"));
            if (date.length() >= 4) {
                String year = date.substring(0, 4);
                if (!year.isEmpty()) {
                    yearCounts.merge(year, 1, Integer::sum);
                }
            }
            String source = getSourceDomain(str(article.get("url")));
            if (!source.isEmpty()) {
                sourceCounts.merge(source, 1, Integer::sum);
            }
        }
        List<Map<String, Object>> years = new ArrayList<>();
        List<String> yearKeys = new ArrayList<>(yearCounts.keySet());
        yearKeys.sort((a, b) -> b.compareTo(a));
        for (String key : yearKeys) {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("value", key);
            item.put("count", yearCounts.get(key));
            years.add(item);
        }
        List<Map<String, Object>> sources = new ArrayList<>();
        List<String> sourceKeys = new ArrayList<>(sourceCounts.keySet());
        sourceKeys.sort((a, b) -> {
            int cmp = sourceCounts.get(b).compareTo(sourceCounts.get(a));
            return cmp != 0 ? cmp : a.compareTo(b);
        });
        for (String key : sourceKeys) {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("value", key);
            item.put("count", sourceCounts.get(key));
            sources.add(item);
        }
        List<Map<String, Object>> roots = new ArrayList<>();
        for (Map<String, Object> root : taxonomyService.getCountedTree()) {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("id", root.get("id"));
            item.put("name", root.get("name"));
            item.put("count", root.get("articleCount"));
            roots.add(item);
        }
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("years", years);
        result.put("sources", sources);
        result.put("roots", roots);
        return result;
    }

    public Map<String, Object> searchArticles(String q, String rootId, String year, String source,
                                               int page, int pageSize, String sort) {
        String rawQuery = q == null ? "" : q.trim();
        String query = rawQuery.toLowerCase(Locale.ROOT);
        String[] tokens = query.isEmpty() ? new String[0] : query.split("\\s+");
        String filterRoot = rootId == null ? "" : rootId.trim();
        String filterYear = year == null ? "" : year.trim();
        String filterSource = source == null ? "" : source.trim().toLowerCase(Locale.ROOT);

        List<Map<String, Object>> filtered = new ArrayList<>();
        for (Map<String, Object> article : mergedRawArticles()) {
            String scope = normalizeScope(article.get("scope"));
            String nodeId = str(article.get("nodeId"));
            if (!filterRoot.isEmpty()) {
                if ("topic".equals(scope)) {
                    continue;
                }
                CategoryEntity node = taxonomyService.categoryById(nodeId);
                if (node == null || !filterRoot.equals(node.rootId)) {
                    continue;
                }
            }
            String date = str(article.get("date"));
            if (!filterYear.isEmpty() && (date.length() < 4 || !filterYear.equals(date.substring(0, 4)))) {
                continue;
            }
            String domain = getSourceDomain(str(article.get("url")));
            if (!filterSource.isEmpty() && !domain.equalsIgnoreCase(filterSource)) {
                continue;
            }
            if (tokens.length > 0) {
                String locationName = "topic".equals(scope)
                        ? topicName(str(article.get("topicSlug")))
                        : String.join(" ", taxonomyService.pathNames(nodeId));
                String title = str(article.get("title"));
                String submitterName = str(article.get("submitterName"));
                String haystack = (title + " " + locationName + " " + submitterName).toLowerCase(Locale.ROOT);
                boolean matched = true;
                for (String token : tokens) {
                    if (!fuzzyMatch(haystack, token)) {
                        matched = false;
                        break;
                    }
                }
                if (!matched) {
                    continue;
                }
            }
            filtered.add(article);
        }
        if ("latest".equals(sort)) {
            filtered = sortByDate(filtered);
        }
        Map<String, Object> pageMap = paginate(filtered, page, pageSize);
        List<Map<String, Object>> enriched = new ArrayList<>();
        for (Object item : (List<?>) pageMap.get("items")) {
            enriched.add(enrich((Map<String, Object>) item));
        }
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("query", rawQuery);
        result.put("items", enriched);
        result.put("page", pageMap.get("page"));
        result.put("pageSize", pageMap.get("pageSize"));
        result.put("total", pageMap.get("total"));
        result.put("totalPages", pageMap.get("totalPages"));
        return result;
    }

    private boolean fuzzyMatch(String haystack, String token) {
        if (token == null || token.isEmpty()) {
            return true;
        }
        if (haystack.contains(token)) {
            return true;
        }
        if (token.length() < 2) {
            return false;
        }
        int from = 0;
        while (from < haystack.length()) {
            int first = haystack.indexOf(token.charAt(0), from);
            if (first == -1) {
                return false;
            }
            int cursor = first + 1;
            boolean matched = true;
            for (int i = 1; i < token.length(); i++) {
                int next = haystack.indexOf(token.charAt(i), cursor);
                if (next == -1 || next - cursor > SEARCH_MAX_GAP) {
                    matched = false;
                    break;
                }
                cursor = next + 1;
            }
            if (matched) {
                return true;
            }
            from = first + 1;
        }
        return false;
    }

    public Map<String, Object> getUserProfile(String userId) {
        UserEntity user = userRepository.findById(userId).orElse(null);
        if (user == null) {
            throw new ApiException("NOT_FOUND", "投稿者不存在", 404);
        }
        Map<String, Object> publicUser = new LinkedHashMap<>();
        publicUser.put("id", user.id);
        publicUser.put("nickname", user.nickname == null ? "未知用户" : user.nickname);
        publicUser.put("role", "admin".equals(user.role) ? "admin" : "user");
        publicUser.put("createdAt", user.createdAt == null ? "" : user.createdAt.toString());

        List<Map<String, Object>> resources = new ArrayList<>();
        for (Map<String, Object> raw : mergedRawArticles()) {
            boolean submission = Boolean.TRUE.equals(raw.get("isSubmission"));
            boolean anonymous = Boolean.TRUE.equals(raw.get("submitterAnonymous"));
            String submitterId = str(raw.get("submitterId"));
            if (submission && !anonymous && user.id.equals(submitterId)) {
                resources.add(raw);
            }
        }
        resources.sort((a, b) -> {
            String ka = !str(a.get("reviewedAt")).isEmpty() ? str(a.get("reviewedAt")) : str(a.get("createdAt"));
            String kb = !str(b.get("reviewedAt")).isEmpty() ? str(b.get("reviewedAt")) : str(b.get("createdAt"));
            return kb.compareTo(ka);
        });
        List<Map<String, Object>> enrichedResources = new ArrayList<>();
        for (Map<String, Object> item : resources) {
            enrichedResources.add(enrich(item));
        }
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("user", publicUser);
        result.put("resources", enrichedResources);
        return result;
    }

    public static String str(Object value) {
        return value == null ? "" : String.valueOf(value);
    }

    public record SubmitterInfo(String id, String name, boolean anonymous, boolean clickable) {
    }

    public record TopicDef(String id, String slug, String name, String description, String icon) {
    }
}
