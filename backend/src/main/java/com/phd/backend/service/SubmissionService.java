package com.phd.backend.service;

import com.phd.backend.config.ApiException;
import com.phd.backend.model.SubmissionEntity;
import com.phd.backend.model.UserEntity;
import com.phd.backend.repository.SubmissionRepository;
import com.phd.backend.repository.UserRepository;
import java.net.URI;
import java.time.Instant;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;
import java.util.regex.Pattern;
import org.springframework.stereotype.Service;

@Service
public class SubmissionService {

    private static final Pattern COVER_DATA_URL_RE =
            Pattern.compile("^data:image/(?:png|jpe?g|webp|gif);base64,", Pattern.CASE_INSENSITIVE);
    private static final int MAX_COVER_LENGTH = 2_000_000;
    private static final List<String> ACTIVE_STATUSES = List.of("pending", "approved");

    private final SubmissionRepository submissionRepository;
    private final UserRepository userRepository;
    private final TaxonomyService taxonomyService;
    private final ArticleService articleService;

    public SubmissionService(SubmissionRepository submissionRepository, UserRepository userRepository,
                             TaxonomyService taxonomyService, ArticleService articleService) {
        this.submissionRepository = submissionRepository;
        this.userRepository = userRepository;
        this.taxonomyService = taxonomyService;
        this.articleService = articleService;
    }

    public Map<String, Object> create(UserEntity user, Map<String, Object> body) {
        String title = ArticleService.str(body.get("title")).trim();
        if (title.isEmpty()) {
            throw new ApiException("VALIDATION", "请填写资源标题", 400);
        }
        if (title.length() > 160) {
            throw new ApiException("VALIDATION", "资源标题不能超过 160 个字符", 400);
        }
        Object rtObj = body.get("resourceType");
        String resourceType = rtObj == null ? "article" : ArticleService.str(rtObj);
        if (!"article".equals(resourceType) && !"video".equals(resourceType)) {
            throw new ApiException("VALIDATION", "请选择正确的资源类型", 400);
        }
        String normalizedUrl = normalizeUrl(body.get("url"));
        String rawScope = ArticleService.str(body.get("scope")).trim();
        String scope = rawScope.isEmpty() ? "category" : rawScope;
        if (!"category".equals(scope) && !"topic".equals(scope)) {
            throw new ApiException("VALIDATION", "请选择投稿去向", 400);
        }
        String nodeId = "";
        String topicSlug = "";
        if ("topic".equals(scope)) {
            topicSlug = ArticleService.str(body.get("topicSlug")).trim();
            validateTopic(topicSlug, "期望投稿专题");
        } else {
            nodeId = ArticleService.str(body.get("nodeId")).trim();
            validateLeafNode(nodeId, "期望投稿分类");
        }
        String normalizedCover = normalizeCover(body.get("cover"), resourceType);
        String source = ArticleService.str(body.get("source")).trim();
        String reason = ArticleService.str(body.get("reason")).trim();
        if (source.length() > 100) {
            throw new ApiException("VALIDATION", "来源/作者不能超过 100 个字符", 400);
        }
        if (reason.length() > 200) {
            throw new ApiException("VALIDATION", "推荐理由不能超过 200 字", 400);
        }
        List<SubmissionEntity> duplicates = submissionRepository.findByUrlAndStatusIn(normalizedUrl, ACTIVE_STATUSES)
                .stream().filter(item -> item.deletedAt == null).toList();
        if (!duplicates.isEmpty()) {
            String statusText = "approved".equals(duplicates.get(0).status) ? "已通过审核" : "正在审核中";
            throw new ApiException("DUPLICATE_SUBMISSION", "该链接已投稿（" + statusText + "），请勿重复提交", 409);
        }

        boolean isAnonymous = bool(body.get("anonymous")) && !"admin".equals(user.role);
        Instant now = Instant.now();
        SubmissionEntity submission = new SubmissionEntity();
        submission.id = "sub_" + UUID.randomUUID().toString().replace("-", "").substring(0, 16);
        submission.userId = user.id;
        submission.submitterName = isAnonymous ? "匿名" : user.nickname;
        submission.anonymous = isAnonymous;
        submission.title = title;
        submission.url = normalizedUrl;
        submission.source = source;
        submission.reason = reason;
        submission.scope = scope;
        submission.expectedNodeId = nodeId;
        submission.finalNodeId = "";
        submission.expectedTopicSlug = topicSlug;
        submission.finalTopicSlug = "";
        submission.resourceType = resourceType;
        submission.cover = normalizedCover;
        submission.status = "pending";
        submission.rejectReason = null;
        submission.createdAt = now;
        submission.updatedAt = now;
        submissionRepository.save(submission);
        return decorate(submission);
    }

    public List<Map<String, Object>> listMine(UserEntity user) {
        List<Map<String, Object>> result = new ArrayList<>();
        for (SubmissionEntity submission : submissionRepository.findByUserIdOrderByCreatedAtDesc(user.id)) {
            if (submission.deletedAt == null) {
                result.add(decorate(submission));
            }
        }
        return result;
    }

    public List<Map<String, Object>> listAll(String status) {
        String cleanStatus = status == null ? "" : status.trim();
        List<SubmissionEntity> all = submissionRepository.findAllByOrderByCreatedAtDesc();
        List<Map<String, Object>> result = new ArrayList<>();
        for (SubmissionEntity submission : all) {
            if (submission.deletedAt != null) {
                continue;
            }
            if (cleanStatus.isEmpty() || cleanStatus.equals(submission.status)) {
                result.add(decorate(submission));
            }
        }
        return result;
    }

    public Map<String, Object> withdraw(UserEntity user, String id) {
        SubmissionEntity submission = submissionRepository.findById(id).orElse(null);
        if (submission == null || submission.deletedAt != null) {
            throw new ApiException("NOT_FOUND", "投稿记录不存在", 404);
        }
        if (!user.id.equals(submission.userId)) {
            throw new ApiException("FORBIDDEN", "只能撤回自己的投稿", 403);
        }
        if (!"pending".equals(submission.status)) {
            throw new ApiException("INVALID_STATE", "只有待审核的投稿可以撤回", 400);
        }
        submission.status = "withdrawn";
        submission.updatedAt = Instant.now();
        submissionRepository.save(submission);
        return decorate(submission);
    }

    public Map<String, Object> review(UserEntity admin, String id, Map<String, Object> body) {
        SubmissionEntity submission = submissionRepository.findById(id).orElse(null);
        if (submission == null) {
            throw new ApiException("NOT_FOUND", "投稿记录不存在", 404);
        }
        applyReview(submission, body, admin.id);
        submissionRepository.save(submission);
        return decorate(submission);
    }

    public Map<String, Object> reviewBatch(UserEntity admin, Map<String, Object> body) {
        Object idsObj = body.get("ids");
        if (!(idsObj instanceof List<?> ids) || ids.isEmpty()) {
            throw new ApiException("VALIDATION", "请选择要审核的投稿", 400);
        }
        List<String> reviewed = new ArrayList<>();
        List<Map<String, Object>> failed = new ArrayList<>();
        for (Object rawId : ids) {
            String id = ArticleService.str(rawId);
            try {
                SubmissionEntity submission = submissionRepository.findById(id).orElse(null);
                if (submission == null) {
                    throw new ApiException("NOT_FOUND", "投稿记录不存在", 404);
                }
                applyReview(submission, body, admin.id);
                submissionRepository.save(submission);
                reviewed.add(id);
            } catch (ApiException ex) {
                Map<String, Object> failure = new LinkedHashMap<>();
                failure.put("id", id);
                failure.put("message", ex.getMessage());
                failed.add(failure);
            }
        }
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("reviewed", reviewed);
        result.put("failed", failed);
        return result;
    }

    private void applyReview(SubmissionEntity submission, Map<String, Object> body, String reviewerId) {
        if (!"pending".equals(submission.status)) {
            throw new ApiException("INVALID_STATE", "该投稿已处理，不能重复审核", 400);
        }
        if (submission.deletedAt != null) {
            throw new ApiException("INVALID_STATE", "该投稿资源已删除，请先还原", 400);
        }
        String action = ArticleService.str(body.get("action"));
        Instant now = Instant.now();
        if ("approve".equals(action)) {
            String scope = ArticleService.normalizeScope(submission.scope);
            submission.scope = scope;
            if ("topic".equals(scope)) {
                String topicSlug = ArticleService.str(body.get("topicSlug")).trim();
                if (topicSlug.isEmpty()) {
                    topicSlug = ArticleService.str(submission.expectedTopicSlug).trim();
                }
                validateTopic(topicSlug, "最终专题");
                submission.finalTopicSlug = topicSlug;
                submission.finalNodeId = "";
            } else {
                String nodeId = ArticleService.str(body.get("nodeId")).trim();
                String finalNodeId = nodeId.isEmpty() ? submission.expectedNodeId : nodeId;
                validateLeafNode(finalNodeId, "最终分类");
                submission.finalNodeId = finalNodeId;
                submission.finalTopicSlug = "";
            }
            submission.status = "approved";
            submission.rejectReason = "";
        } else if ("reject".equals(action)) {
            String reason = ArticleService.str(body.get("reason")).trim();
            if (reason.isEmpty()) {
                throw new ApiException("VALIDATION", "驳回时必须填写原因", 400);
            }
            if (reason.length() > 200) {
                throw new ApiException("VALIDATION", "驳回原因不能超过 200 字", 400);
            }
            submission.status = "rejected";
            submission.rejectReason = reason;
        } else {
            throw new ApiException("VALIDATION", "未知的审核操作", 400);
        }
        submission.reviewedAt = now;
        submission.updatedAt = now;
        submission.reviewerId = reviewerId;
    }

    public Map<String, Object> decorate(SubmissionEntity submission) {
        UserEntity user = userRepository.findById(submission.userId).orElse(null);
        ArticleService.SubmitterInfo submitter = articleService.resolveSubmitter(submission, user);
        String scope = ArticleService.normalizeScope(submission.scope);
        boolean topicScope = "topic".equals(scope);
        String expectedNodeId = topicScope ? "" : ArticleService.str(submission.expectedNodeId);
        String finalNodeId = topicScope ? "" : ArticleService.str(submission.finalNodeId);
        String expectedTopicSlug = topicScope ? ArticleService.str(submission.expectedTopicSlug) : "";
        String finalTopicSlug = topicScope ? ArticleService.str(submission.finalTopicSlug) : "";
        List<String> expectedPath = topicScope ? new ArrayList<>() : taxonomyService.pathNames(expectedNodeId);
        List<String> finalPath = new ArrayList<>();
        if (!topicScope && !finalNodeId.isEmpty()) {
            finalPath = taxonomyService.pathNames(finalNodeId);
        }
        String expectedNodeName = topicScope ? "" : taxonomyService.nodeName(expectedNodeId);
        String finalNodeName = (!topicScope && !finalNodeId.isEmpty())
                ? taxonomyService.nodeName(finalNodeId) : "";
        String expectedTopicName = topicScope ? articleService.topicName(expectedTopicSlug) : "";
        String finalTopicName = topicScope ? articleService.topicName(finalTopicSlug) : "";
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("id", submission.id);
        result.put("userId", submission.userId);
        result.put("submitterName", submitter.name());
        result.put("anonymous", Boolean.TRUE.equals(submission.anonymous));
        result.put("title", submission.title == null ? "" : submission.title);
        result.put("url", submission.url == null ? "" : submission.url);
        result.put("source", submission.source == null ? "" : submission.source);
        result.put("reason", submission.reason == null ? "" : submission.reason);
        result.put("scope", scope);
        result.put("expectedNodeId", expectedNodeId);
        result.put("finalNodeId", finalNodeId);
        result.put("expectedTopicSlug", expectedTopicSlug);
        result.put("finalTopicSlug", finalTopicSlug);
        result.put("resourceType", ArticleService.normalizeResourceType(submission.resourceType));
        result.put("cover", submission.cover == null ? "" : submission.cover);
        result.put("status", submission.status == null ? "" : submission.status);
        result.put("rejectReason", submission.rejectReason == null ? "" : submission.rejectReason);
        result.put("createdAt", submission.createdAt == null ? "" : submission.createdAt.toString());
        result.put("updatedAt", submission.updatedAt == null ? "" : submission.updatedAt.toString());
        result.put("reviewedAt", submission.reviewedAt == null ? "" : submission.reviewedAt.toString());
        result.put("reviewerId", submission.reviewerId == null ? "" : submission.reviewerId);
        result.put("expectedPath", expectedPath);
        result.put("finalPath", finalPath);
        result.put("expectedNodeName", expectedNodeName);
        result.put("finalNodeName", finalNodeName);
        result.put("expectedTopicName", expectedTopicName);
        result.put("finalTopicName", finalTopicName);
        result.put("expectedLabel", targetLabel(topicScope, expectedPath, expectedNodeName,
                expectedTopicSlug, expectedTopicName));
        result.put("finalLabel", targetLabel(topicScope, finalPath, finalNodeName,
                finalTopicSlug, finalTopicName));
        result.put("submitterId", submitter.id());
        result.put("submitterAnonymous", submitter.anonymous());
        result.put("submitterClickable", submitter.clickable());
        return result;
    }

    private String targetLabel(boolean topicScope, List<String> path, String nodeName,
                               String topicSlug, String topicName) {
        if (topicScope) {
            if (topicSlug == null || topicSlug.isEmpty()) {
                return "";
            }
            return "专题 / " + (topicName == null || topicName.isEmpty() ? topicSlug : topicName);
        }
        if (path != null && !path.isEmpty()) {
            return String.join(" / ", path);
        }
        return nodeName == null ? "" : nodeName;
    }

    private void validateTopic(String topicSlug, String fieldLabel) {
        if (topicSlug == null || topicSlug.isEmpty() || !articleService.isTopic(topicSlug)) {
            throw new ApiException("VALIDATION", "请选择有效的" + fieldLabel, 400);
        }
    }

    private void validateLeafNode(String nodeId, String fieldLabel) {
        if (nodeId == null || nodeId.isEmpty() || taxonomyService.categoryById(nodeId) == null) {
            throw new ApiException("VALIDATION", "请选择" + fieldLabel, 400);
        }
        if (!taxonomyService.isLeaf(nodeId)) {
            throw new ApiException("VALIDATION", fieldLabel + "需选择到最末级栏目", 400);
        }
    }

    private String normalizeUrl(Object value) {
        String raw = ArticleService.str(value).trim();
        URI uri;
        try {
            uri = new URI(raw);
        } catch (Exception ex) {
            throw new ApiException("VALIDATION", "请输入正确的 http/https 资源链接", 400);
        }
        String scheme = uri.getScheme();
        if (scheme == null || uri.getHost() == null) {
            throw new ApiException("VALIDATION", "请输入正确的 http/https 资源链接", 400);
        }
        String lower = scheme.toLowerCase(Locale.ROOT);
        if (!"http".equals(lower) && !"https".equals(lower)) {
            throw new ApiException("VALIDATION", "资源链接仅支持 http:// 或 https://", 400);
        }
        return raw;
    }

    private String normalizeCover(Object value, String resourceType) {
        String cover = ArticleService.str(value == null ? "" : value).trim();
        if (cover.isEmpty()) {
            if ("video".equals(resourceType)) {
                throw new ApiException("VALIDATION", "视频投稿必须上传封面图片", 400);
            }
            return "";
        }
        if (!COVER_DATA_URL_RE.matcher(cover).find()) {
            throw new ApiException("VALIDATION", "封面图片格式无效，请重新选择图片", 400);
        }
        if (cover.length() > MAX_COVER_LENGTH) {
            throw new ApiException("VALIDATION", "封面图片过大，请换一张更小的图片", 400);
        }
        return cover;
    }

    private boolean bool(Object value) {
        if (value instanceof Boolean b) {
            return b;
        }
        return "true".equalsIgnoreCase(ArticleService.str(value));
    }
}
