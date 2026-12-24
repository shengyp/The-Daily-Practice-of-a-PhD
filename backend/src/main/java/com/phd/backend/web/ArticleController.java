package com.phd.backend.web;

import com.phd.backend.service.ArticleService;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class ArticleController {

    private final ArticleService articleService;

    public ArticleController(ArticleService articleService) {
        this.articleService = articleService;
    }

    @GetMapping("/articles")
    public Map<String, Object> articles(@RequestParam(required = false) String nodeId,
                                        @RequestParam(defaultValue = "1") int page,
                                        @RequestParam(defaultValue = "20") int pageSize,
                                        @RequestParam(required = false) String sort) {
        if (nodeId == null || nodeId.isBlank()) {
            throw new com.phd.backend.config.ApiException("VALIDATION", "请选择栏目", 400);
        }
        return articleService.getArticles(nodeId, page, pageSize, sort == null ? "default" : sort);
    }

    @GetMapping("/articles/latest")
    public List<Map<String, Object>> latest(@RequestParam(required = false) Integer limit) {
        return articleService.getLatestArticles(limit);
    }
}
