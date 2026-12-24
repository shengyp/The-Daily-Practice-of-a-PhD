package com.phd.backend.service;

import com.phd.backend.config.ApiException;
import com.phd.backend.model.ArticleEntity;
import com.phd.backend.model.EditLogEntity;
import com.phd.backend.model.SubmissionEntity;
import com.phd.backend.model.UserEntity;
import com.phd.backend.repository.ArticleRepository;
import com.phd.backend.repository.EditLogRepository;
import com.phd.backend.repository.SubmissionRepository;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Soft deletion, restoration and final purge for resources. Both seeded
 * articles and approved submission resources are supported; the public API
 * only sees rows whose deletedAt is null.
 */
@Service
public class ResourceAdminService {

    public static final int RESTORE_DAYS = 7;
    private static final int MAX_BATCH = 500;
    private static final String RESTORE_PATH_PREFIX = "/api/admin/articles/";

    private final ArticleRepository articleRepository;
    private final SubmissionRepository submissionRepository;
    private final EditLogRepository editLogRepository;
    private final TaxonomyService taxonomyService;
    private final ArticleService articleService;

    public ResourceAdminService(ArticleRepository articleRepository, SubmissionRepository submissionRepository,
                                EditLogRepository editLogRepository, TaxonomyService taxonomyService,
                                ArticleService articleService) {
        this.articleRepository = articleRepository;
        this.submissionRepository = submissionRepository;
        this.editLogRepository = editLogRepository;
        this.taxonomyService = taxonomyService;
        this.articleService = articleService;
    }

    @Transactional
    public Map<String, Object> batchDelete(UserEntity admin, Map<String, Object> body) {
        Object rawIds = body.get("ids");
        if (!(rawIds instanceof List<?> list) || list.isEmpty()) {
            throw new ApiException("VALIDATION", "请选择要删除的资源", 400);
        }
        Set<String> ids = new LinkedHashSet<>();
        for (Object raw : list) {
            String id = raw == null ? "" : String.valueOf(raw).trim();
            if (!id.isEmpty()) {
                ids.add(id);
            }
        }
        if (ids.isEmpty()) {
            throw new ApiException("VALIDATION", "请选择要删除的资源", 400);
        }
        if (ids.size() > MAX_BATCH) {
            throw new ApiException("VALIDATION", "单次最多删除 " + MAX_BATCH + " 篇资源", 400);
        }
        Instant now = Instant.now();
        Instant deadline = now.plus(RESTORE_DAYS, ChronoUnit.DAYS);
        List<String> deletedIds = new ArrayList<>();
        List<Map<String, Object>> failed = new ArrayList<>();
        for (String id : ids) {
            try {
                deleteOne(admin, id, now, deadline);
                deletedIds.add(id);
            } catch (ApiException ex) {
                Map<String, Object> failure = new LinkedHashMap<>();
                failure.put("id", id);
                failure.put("message", ex.getMessage());
                failed.add(failure);
            }
        }
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("deletedIds", deletedIds);
        result.put("deletedCount", deletedIds.size());
        result.put("failed", failed);
        result.put("failedCount", failed.size());
        return result;
    }

    private void deleteOne(UserEntity admin, String articleId, Instant now, Instant deadline) {
        if (articleId.startsWith("submitted-")) {
            String submissionId = articleId.substring("submitted-".length());
            SubmissionEntity submission = submissionRepository.findById(submissionId).orElse(null);
            if (submission == null || !"approved".equals(submission.status)) {
                throw new ApiException("NOT_FOUND", "资源不存在", 404);
            }
            if (submission.deletedAt != null) {
                throw new ApiException("VALIDATION", "该资源已经删除，请勿重复操作", 400);
            }
            String scope = ArticleService.normalizeScope(submission.scope);
            String topicSlug = "topic".equals(scope) ? effectiveTopicSlug(submission) : "";
            String nodeId = "topic".equals(scope) ? "" : effectiveNodeId(submission);
            submission.deletedAt = now;
            submission.deletedBy = admin.id;
            submission.updatedAt = now;
            submissionRepository.save(submission);
            saveDeleteLog(admin, articleId, "submission", submission.id, nodeId, scope, topicSlug,
                    submission.title, submission.url, now, deadline);
            return;
        }
        ArticleEntity article = articleRepository.findById(articleId).orElse(null);
        if (article == null) {
            throw new ApiException("NOT_FOUND", "资源不存在", 404);
        }
        if (article.deletedAt != null) {
            throw new ApiException("VALIDATION", "该资源已经删除，请勿重复操作", 400);
        }
        String scope = ArticleService.normalizeScope(article.scope);
        String topicSlug = "topic".equals(scope) ? safe(article.topicSlug) : "";
        String nodeId = "topic".equals(scope) ? "" : safe(article.nodeId);
        article.deletedAt = now;
        article.deletedBy = admin.id;
        articleRepository.save(article);
        saveDeleteLog(admin, articleId, "article", article.id, nodeId, scope, topicSlug,
                article.title, article.url, now, deadline);
    }

    @Transactional
    public Map<String, Object> restore(UserEntity admin, String articleId) {
        Instant now = Instant.now();
        if (articleId.startsWith("submitted-")) {
            String submissionId = articleId.substring("submitted-".length());
            SubmissionEntity submission = submissionRepository.findById(submissionId).orElse(null);
            if (submission == null || !"approved".equals(submission.status)) {
                throw new ApiException("NOT_FOUND", "资源不存在", 404);
            }
            if (submission.deletedAt == null) {
                throw new ApiException("INVALID_STATE", "该资源未被删除，无需还原", 400);
            }
            Instant deadline = submission.deletedAt.plus(RESTORE_DAYS, ChronoUnit.DAYS);
            if (!now.isBefore(deadline)) {
                throw new ApiException("EXPIRED", "已超过 7 天恢复期限，资源已彻底删除，无法还原", 400);
            }
            String scope = ArticleService.normalizeScope(submission.scope);
            String topicSlug = "topic".equals(scope) ? effectiveTopicSlug(submission) : "";
            String nodeId = "topic".equals(scope) ? "" : effectiveNodeId(submission);
            submission.deletedAt = null;
            submission.deletedBy = null;
            submission.updatedAt = now;
            submissionRepository.save(submission);
            markDeleteLog(submissionIdToArticleId(submissionId), "restored");
            saveActionLog(admin, articleId, "submission", submission.id, nodeId, scope, topicSlug,
                    submission.title, submission.url, "article-restore", "restored", deadline, now);
            return result(articleId, true, deadline);
        }
        ArticleEntity article = articleRepository.findById(articleId).orElse(null);
        if (article == null) {
            throw new ApiException("NOT_FOUND", "资源不存在", 404);
        }
        if (article.deletedAt == null) {
            throw new ApiException("INVALID_STATE", "该资源未被删除，无需还原", 400);
        }
        Instant deadline = article.deletedAt.plus(RESTORE_DAYS, ChronoUnit.DAYS);
        if (!now.isBefore(deadline)) {
            throw new ApiException("EXPIRED", "已超过 7 天恢复期限，资源已彻底删除，无法还原", 400);
        }
        String scope = ArticleService.normalizeScope(article.scope);
        String topicSlug = "topic".equals(scope) ? safe(article.topicSlug) : "";
        String nodeId = "topic".equals(scope) ? "" : safe(article.nodeId);
        article.deletedAt = null;
        article.deletedBy = null;
        articleRepository.save(article);
        markDeleteLog(articleId, "restored");
        saveActionLog(admin, articleId, "article", article.id, nodeId, scope, topicSlug,
                article.title, article.url, "article-restore", "restored", deadline, now);
        return result(articleId, true, deadline);
    }

    @Scheduled(fixedDelay = 3600000L, initialDelay = 60000L)
    @Transactional
    public Map<String, Object> purgeExpired() {
        Instant now = Instant.now();
        Instant cutoff = now.minus(RESTORE_DAYS, ChronoUnit.DAYS);
        List<String> purgedIds = new ArrayList<>();
        for (ArticleEntity article : articleRepository.findAllByOrderBySortOrderAscIdAsc()) {
            if (article.deletedAt != null && !article.deletedAt.isAfter(cutoff)) {
                String scope = ArticleService.normalizeScope(article.scope);
                String topicSlug = "topic".equals(scope) ? safe(article.topicSlug) : "";
                String nodeId = "topic".equals(scope) ? "" : safe(article.nodeId);
                markDeleteLog(article.id, "purged");
                saveActionLog(null, article.id, "article", article.id, nodeId, scope, topicSlug,
                        article.title, article.url, "article-purge", "purged",
                        article.deletedAt.plus(RESTORE_DAYS, ChronoUnit.DAYS), now);
                articleRepository.delete(article);
                purgedIds.add(article.id);
            }
        }
        for (SubmissionEntity submission : submissionRepository.findAll()) {
            if (submission.deletedAt != null && "approved".equals(submission.status)
                    && !submission.deletedAt.isAfter(cutoff)) {
                String articleId = submissionIdToArticleId(submission.id);
                String scope = ArticleService.normalizeScope(submission.scope);
                String topicSlug = "topic".equals(scope) ? effectiveTopicSlug(submission) : "";
                String nodeId = "topic".equals(scope) ? "" : effectiveNodeId(submission);
                markDeleteLog(articleId, "purged");
                saveActionLog(null, articleId, "submission", submission.id, nodeId, scope, topicSlug,
                        submission.title, submission.url, "article-purge", "purged",
                        submission.deletedAt.plus(RESTORE_DAYS, ChronoUnit.DAYS), now);
                submissionRepository.delete(submission);
                purgedIds.add(articleId);
            }
        }
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("purgedIds", purgedIds);
        result.put("purgedCount", purgedIds.size());
        return result;
    }

    public List<Map<String, Object>> listDeleted() {
        List<Map<String, Object>> items = new ArrayList<>();
        for (ArticleEntity article : articleRepository.findAllByOrderBySortOrderAscIdAsc()) {
            if (article.deletedAt != null) {
                String scope = ArticleService.normalizeScope(article.scope);
                String topicSlug = "topic".equals(scope) ? safe(article.topicSlug) : "";
                String nodeId = "topic".equals(scope) ? "" : safe(article.nodeId);
                items.add(deletedView(article.id, "article", article.id, nodeId, scope, topicSlug,
                        article.title, article.url, article.resourceType, article.cover, article.deletedAt));
            }
        }
        for (SubmissionEntity submission : submissionRepository.findAllByOrderByCreatedAtDesc()) {
            if (submission.deletedAt != null && "approved".equals(submission.status)) {
                String scope = ArticleService.normalizeScope(submission.scope);
                String topicSlug = "topic".equals(scope) ? effectiveTopicSlug(submission) : "";
                String nodeId = "topic".equals(scope) ? "" : effectiveNodeId(submission);
                items.add(deletedView(submissionIdToArticleId(submission.id), "submission", submission.id,
                        nodeId, scope, topicSlug, submission.title, submission.url,
                        submission.resourceType, submission.cover, submission.deletedAt));
            }
        }
        items.sort((a, b) -> String.valueOf(b.get("deletedAt")).compareTo(String.valueOf(a.get("deletedAt"))));
        return items;
    }

    private Map<String, Object> deletedView(String articleId, String targetType, String targetId,
                                            String nodeId, String scope, String topicSlug,
                                            String title, String url,
                                            String resourceType, String cover, Instant deletedAt) {
        Map<String, Object> item = new LinkedHashMap<>();
        boolean topicScope = "topic".equals(scope);
        item.put("articleId", articleId);
        item.put("targetType", targetType);
        item.put("targetId", targetId);
        item.put("title", title == null ? "" : title);
        item.put("url", url == null ? "" : url);
        item.put("scope", scope);
        item.put("topicSlug", topicScope ? safe(topicSlug) : "");
        item.put("topicName", topicScope ? articleService.topicName(topicSlug) : "");
        item.put("nodeId", topicScope ? "" : safe(nodeId));
        item.put("nodeName", topicScope ? "" : taxonomyService.nodeName(nodeId));
        item.put("categoryPath", topicScope ? new ArrayList<>() : taxonomyService.pathNames(nodeId));
        item.put("resourceType", ArticleService.str(resourceType).isEmpty() ? "article" : resourceType);
        item.put("cover", cover == null ? "" : cover);
        item.put("deletedAt", deletedAt == null ? "" : deletedAt.toString());
        Instant deadline = deletedAt == null ? null : deletedAt.plus(RESTORE_DAYS, ChronoUnit.DAYS);
        item.put("restoreDeadline", deadline == null ? "" : deadline.toString());
        item.put("restorePath", restorePath(articleId));
        return item;
    }

    private String effectiveNodeId(SubmissionEntity submission) {
        if (submission.finalNodeId != null && !submission.finalNodeId.isEmpty()) {
            return submission.finalNodeId;
        }
        return submission.expectedNodeId == null ? "" : submission.expectedNodeId;
    }

    private String effectiveTopicSlug(SubmissionEntity submission) {
        if (submission.finalTopicSlug != null && !submission.finalTopicSlug.isEmpty()) {
            return submission.finalTopicSlug;
        }
        return submission.expectedTopicSlug == null ? "" : submission.expectedTopicSlug;
    }

    private String submissionIdToArticleId(String submissionId) {
        return "submitted-" + submissionId;
    }

    private String restorePath(String articleId) {
        return RESTORE_PATH_PREFIX + articleId + "/restore";
    }

    private Map<String, Object> result(String articleId, boolean restored, Instant deadline) {
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("articleId", articleId);
        result.put("restored", restored);
        result.put("restoreDeadline", deadline == null ? "" : deadline.toString());
        return result;
    }

    private void saveDeleteLog(UserEntity admin, String articleId, String targetType, String targetId,
                               String nodeId, String scope, String topicSlug, String title, String url,
                               Instant now, Instant deadline) {
        EditLogEntity log = baseLog(admin, articleId, targetType, targetId, nodeId, scope, topicSlug,
                title, url, "article-delete", "deleted", deadline, now);
        log.restorePath = restorePath(articleId);
        editLogRepository.save(log);
    }

    private void saveActionLog(UserEntity admin, String articleId, String targetType, String targetId,
                               String nodeId, String scope, String topicSlug, String title, String url,
                               String action, String state, Instant deadline, Instant now) {
        EditLogEntity log = baseLog(admin, articleId, targetType, targetId, nodeId, scope, topicSlug,
                title, url, action, state, deadline, now);
        log.restorePath = restorePath(articleId);
        editLogRepository.save(log);
    }

    private EditLogEntity baseLog(UserEntity admin, String articleId, String targetType, String targetId,
                                  String nodeId, String scope, String topicSlug, String title, String url,
                                  String action, String state, Instant deadline, Instant now) {
        boolean topicScope = "topic".equals(scope);
        String topicName = topicScope ? articleService.topicName(topicSlug) : "";
        EditLogEntity log = new EditLogEntity();
        log.id = UUID.randomUUID().toString().replace("-", "");
        log.action = action;
        log.textKey = "";
        if (topicScope) {
            log.route = "/topic/" + safe(topicSlug);
            log.location = "专题 / " + (topicName.isEmpty() ? safe(topicSlug) : topicName)
                    + " · " + safe(title);
        } else {
            log.route = "/category/" + leafSlug(nodeId);
            log.location = String.join(" / ", taxonomyService.pathNames(nodeId)) + " · " + safe(title);
        }
        log.oldText = safe(title);
        log.newText = "";
        log.operatorId = admin == null ? "" : admin.id;
        log.operatorName = admin == null ? "系统" : safe(admin.nickname);
        log.targetType = targetType;
        log.targetId = targetId;
        log.articleId = articleId;
        log.resourceUrl = safe(url);
        log.restorePath = restorePath(articleId);
        log.restoreDeadline = deadline;
        log.resourceState = state;
        log.createdAt = now;
        return log;
    }

    private String leafSlug(String nodeId) {
        if (nodeId == null || nodeId.isEmpty()) {
            return "";
        }
        List<Map<String, Object>> path = taxonomyService.pathMinimal(nodeId);
        Object slug = path.isEmpty() ? nodeId : path.get(path.size() - 1).get("slug");
        return slug == null ? nodeId : String.valueOf(slug);
    }

    private void markDeleteLog(String articleId, String state) {
        List<EditLogEntity> logs =
                editLogRepository.findByActionAndArticleIdOrderByCreatedAtDesc("article-delete", articleId);
        for (EditLogEntity log : logs) {
            if ("deleted".equals(log.resourceState)) {
                log.resourceState = state;
                editLogRepository.save(log);
                return;
            }
        }
    }

    private String safe(Object value) {
        return value == null ? "" : String.valueOf(value);
    }
}
