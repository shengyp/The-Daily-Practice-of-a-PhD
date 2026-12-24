package com.phd.backend.web;

import com.phd.backend.service.ArticleService;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class TopicController {

    private final ArticleService articleService;

    public TopicController(ArticleService articleService) {
        this.articleService = articleService;
    }

    @GetMapping("/topics")
    public List<Map<String, Object>> topics() {
        return articleService.getTopics();
    }

    @GetMapping("/topics/{slug}")
    public Map<String, Object> topicInfo(@PathVariable String slug) {
        return articleService.getTopicInfo(slug);
    }

    @GetMapping("/topics/{slug}/articles")
    public Map<String, Object> topicArticles(@PathVariable String slug,
                                             @RequestParam(defaultValue = "1") int page,
                                             @RequestParam(defaultValue = "20") int pageSize) {
        return articleService.getTopicArticles(slug, page, pageSize);
    }
}
