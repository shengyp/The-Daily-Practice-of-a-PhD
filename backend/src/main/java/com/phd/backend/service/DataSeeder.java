package com.phd.backend.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.phd.backend.model.ArticleEntity;
import com.phd.backend.model.CategoryEntity;
import com.phd.backend.model.SubmissionEntity;
import com.phd.backend.model.UserEntity;
import com.phd.backend.repository.ArticleRepository;
import com.phd.backend.repository.CategoryRepository;
import com.phd.backend.repository.SubmissionRepository;
import com.phd.backend.repository.UserRepository;
import java.io.InputStream;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ArticleRepository articleRepository;
    private final SubmissionRepository submissionRepository;
    private final ObjectMapper objectMapper;

    public DataSeeder(UserRepository userRepository, CategoryRepository categoryRepository,
                      ArticleRepository articleRepository, SubmissionRepository submissionRepository,
                      ObjectMapper objectMapper) {
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.articleRepository = articleRepository;
        this.submissionRepository = submissionRepository;
        this.objectMapper = objectMapper;
    }

    @Override
    public void run(ApplicationArguments args) throws Exception {
        seedAdmin();
        seedCategoriesIfEmpty();
        seedArticlesIfEmpty();
        backfillScopes();
    }

    private void backfillScopes() {
        List<ArticleEntity> dirtyArticles = new ArrayList<>();
        for (ArticleEntity article : articleRepository.findAll()) {
            boolean changed = false;
            if (article.scope == null || article.scope.isBlank()) {
                article.scope = "category";
                changed = true;
            }
            if (article.topicSlug == null) {
                article.topicSlug = "";
                changed = true;
            }
            if (changed) {
                dirtyArticles.add(article);
            }
        }
        if (!dirtyArticles.isEmpty()) {
            articleRepository.saveAll(dirtyArticles);
            log.info("Backfilled scope for {} articles", dirtyArticles.size());
        }
        List<SubmissionEntity> dirtySubmissions = new ArrayList<>();
        for (SubmissionEntity submission : submissionRepository.findAll()) {
            boolean changed = false;
            if (submission.scope == null || submission.scope.isBlank()) {
                submission.scope = "category";
                changed = true;
            }
            if (submission.expectedTopicSlug == null) {
                submission.expectedTopicSlug = "";
                changed = true;
            }
            if (submission.finalTopicSlug == null) {
                submission.finalTopicSlug = "";
                changed = true;
            }
            if (changed) {
                dirtySubmissions.add(submission);
            }
        }
        if (!dirtySubmissions.isEmpty()) {
            submissionRepository.saveAll(dirtySubmissions);
            log.info("Backfilled scope for {} submissions", dirtySubmissions.size());
        }
    }

    private void seedAdmin() {
        if (userRepository.findById("u_admin").isPresent()
                || userRepository.findByEmailIgnoreCase("admin@example.com").isPresent()) {
            return;
        }
        UserEntity admin = new UserEntity();
        admin.id = "u_admin";
        admin.nickname = "管理员";
        admin.email = "admin@example.com";
        admin.phone = null;
        admin.role = "admin";
        admin.createdAt = Instant.parse("2024-01-03T00:00:00Z");
        userRepository.save(admin);
        log.info("Seeded admin account {}", admin.id);
    }

    private void seedCategoriesIfEmpty() throws Exception {
        if (categoryRepository.count() > 0) {
            return;
        }
        try (InputStream stream = new ClassPathResource("data/taxonomy.json").getInputStream()) {
            JsonNode root = objectMapper.readTree(stream);
            List<CategoryEntity> entities = new ArrayList<>();
            JsonNode roots = root.path("roots");
            int[] order = {0};
            for (JsonNode node : roots) {
                flattenCategory(node, null, entities, order);
            }
            categoryRepository.saveAll(entities);
            log.info("Seeded {} categories", entities.size());
        }
    }

    private void flattenCategory(JsonNode node, String parentId, List<CategoryEntity> out, int[] order) {
        CategoryEntity entity = new CategoryEntity();
        entity.id = node.path("id").asText();
        entity.slug = node.path("slug").asText(entity.id);
        entity.name = node.path("name").asText("");
        entity.level = node.path("level").asInt(1);
        entity.icon = node.path("icon").asText("");
        entity.description = node.path("description").asText("");
        entity.rootId = node.path("rootId").isMissingNode() || node.path("rootId").isNull()
                ? "" : node.path("rootId").asText("");
        entity.parentId = parentId;
        JsonNode original = node.path("originalCategories");
        entity.originalCategoriesJson = original.isArray() ? original.toString() : "[]";
        entity.directArticleCount = node.path("directArticleCount").asInt(0);
        entity.articleCount = node.path("articleCount").asInt(0);
        entity.sortOrder = order[0]++;
        out.add(entity);
        JsonNode children = node.path("children");
        if (children.isArray()) {
            for (JsonNode child : children) {
                flattenCategory(child, entity.id, out, order);
            }
        }
    }

    private void seedArticlesIfEmpty() throws Exception {
        if (articleRepository.count() > 0) {
            return;
        }
        try (InputStream stream = new ClassPathResource("data/articles.json").getInputStream()) {
            JsonNode root = objectMapper.readTree(stream);
            if (!root.isArray()) {
                log.warn("articles.json root is not an array");
                return;
            }
            List<ArticleEntity> entities = new ArrayList<>();
            int order = 0;
            for (JsonNode node : root) {
                ArticleEntity entity = new ArticleEntity();
                entity.id = node.path("id").asText();
                entity.title = node.path("title").asText("");
                entity.url = node.path("url").asText("");
                entity.date = node.hasNonNull("date") ? node.get("date").asText("") : "";
                JsonNode extras = node.path("extras");
                entity.extrasJson = extras.isArray() ? extras.toString() : "[]";
                entity.originalCategory = node.path("originalCategory").asText("");
                entity.nodeId = node.path("nodeId").asText("");
                entity.scope = "category";
                entity.topicSlug = "";
                entity.resourceType = "article";
                entity.cover = "";
                entity.source = "";
                entity.sortOrder = order++;
                entities.add(entity);
            }
            articleRepository.saveAll(entities);
            log.info("Seeded {} articles", entities.size());
        }
    }
}
