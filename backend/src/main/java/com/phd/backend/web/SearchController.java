package com.phd.backend.web;

import com.phd.backend.service.ArticleService;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class SearchController {

    private final ArticleService articleService;

    public SearchController(ArticleService articleService) {
        this.articleService = articleService;
    }

    @GetMapping("/search")
    public Map<String, Object> search(@RequestParam(required = false) String q,
                                      @RequestParam(required = false) String rootId,
                                      @RequestParam(required = false) String year,
                                      @RequestParam(required = false) String source,
                                      @RequestParam(defaultValue = "1") int page,
                                      @RequestParam(defaultValue = "20") int pageSize,
                                      @RequestParam(required = false) String sort) {
        return articleService.searchArticles(q, rootId, year, source, page, pageSize,
                sort == null ? "relevance" : sort);
    }

    @GetMapping("/search/facets")
    public Map<String, Object> facets() {
        return articleService.getSearchFacets();
    }
}
