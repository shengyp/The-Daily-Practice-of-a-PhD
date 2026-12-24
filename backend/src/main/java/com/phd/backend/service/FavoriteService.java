package com.phd.backend.service;

import com.phd.backend.config.ApiException;
import com.phd.backend.model.FavoriteEntity;
import com.phd.backend.model.UserEntity;
import com.phd.backend.repository.FavoriteRepository;
import java.time.Instant;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;

@Service
public class FavoriteService {

    private final FavoriteRepository favoriteRepository;
    private final ArticleService articleService;

    public FavoriteService(FavoriteRepository favoriteRepository, ArticleService articleService) {
        this.favoriteRepository = favoriteRepository;
        this.articleService = articleService;
    }

    public List<Map<String, Object>> list(UserEntity user) {
        List<Map<String, Object>> result = new ArrayList<>();
        for (FavoriteEntity favorite : favoriteRepository.findByUserIdOrderByAddedAtDesc(user.id)) {
            Map<String, Object> article = articleService.findArticleById(favorite.articleId);
            if (article == null) {
                continue;
            }
            result.add(view(favorite, article));
        }
        return result;
    }

    public List<String> ids(UserEntity user) {
        List<String> result = new ArrayList<>();
        for (FavoriteEntity favorite : favoriteRepository.findByUserIdOrderByAddedAtDesc(user.id)) {
            result.add(favorite.articleId);
        }
        return result;
    }

    public Map<String, Object> toggle(UserEntity user, String articleId) {
        Map<String, Object> article = articleService.findArticleById(articleId);
        if (article == null) {
            throw new ApiException("NOT_FOUND", "文章不存在", 404);
        }
        FavoriteEntity existing = favoriteRepository.findByUserIdAndArticleId(user.id, articleId).orElse(null);
        boolean favorited;
        if (existing != null) {
            favoriteRepository.delete(existing);
            favorited = false;
        } else {
            FavoriteEntity favorite = new FavoriteEntity();
            favorite.userId = user.id;
            favorite.articleId = articleId;
            favorite.addedAt = Instant.now();
            favoriteRepository.save(favorite);
            favorited = true;
        }
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("favorited", favorited);
        result.put("articleId", articleId);
        return result;
    }

    private Map<String, Object> view(FavoriteEntity favorite, Map<String, Object> article) {
        List<?> pathNodes = (List<?>) article.get("categoryNodes");
        List<String> categoryPath = new ArrayList<>();
        if (article.get("categoryPath") instanceof List<?> names) {
            for (Object name : names) {
                categoryPath.add(ArticleService.str(name));
            }
        }
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("articleId", article.get("id"));
        result.put("addedAt", favorite.addedAt == null ? "" : favorite.addedAt.toString());
        result.put("title", article.get("title"));
        result.put("url", article.get("url"));
        result.put("date", article.get("date"));
        result.put("originalCategory", article.get("originalCategory"));
        String scope = ArticleService.normalizeScope(article.get("scope"));
        String topicSlug = "topic".equals(scope) ? ArticleService.str(article.get("topicSlug")) : "";
        String topicName = "topic".equals(scope) ? ArticleService.str(article.get("topicName")) : "";
        result.put("scope", scope);
        result.put("topicSlug", topicSlug);
        result.put("topicName", topicName);
        result.put("nodeId", article.get("nodeId"));
        result.put("nodeName", article.get("nodeName"));
        result.put("categoryPath", categoryPath);
        result.put("categoryNodes", pathNodes == null ? new ArrayList<>() : pathNodes);
        result.put("categoryLabel", "topic".equals(scope)
                ? "专题 / " + (topicName.isEmpty() ? topicSlug : topicName)
                : String.join(" / ", categoryPath));
        result.put("isSubmission", Boolean.TRUE.equals(article.get("isSubmission")));
        result.put("resourceType", ArticleService.normalizeResourceType(article.get("resourceType")));
        result.put("cover", article.get("cover") instanceof String ? article.get("cover") : "");
        result.put("submitterId", ArticleService.str(article.get("submitterId")));
        result.put("submitterName", ArticleService.str(article.get("submitterName")));
        result.put("submitterAnonymous", Boolean.TRUE.equals(article.get("submitterAnonymous")));
        result.put("submitterClickable", Boolean.TRUE.equals(article.get("submitterClickable")));
        return result;
    }
}
