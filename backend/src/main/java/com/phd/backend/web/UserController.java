package com.phd.backend.web;

import com.phd.backend.service.ArticleService;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class UserController {

    private final ArticleService articleService;

    public UserController(ArticleService articleService) {
        this.articleService = articleService;
    }

    @GetMapping("/users/{id}")
    public Map<String, Object> profile(@PathVariable String id) {
        return articleService.getUserProfile(id);
    }
}
