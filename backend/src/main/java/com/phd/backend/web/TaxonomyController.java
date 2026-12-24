package com.phd.backend.web;

import com.phd.backend.service.TaxonomyService;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class TaxonomyController {

    private final TaxonomyService taxonomyService;

    public TaxonomyController(TaxonomyService taxonomyService) {
        this.taxonomyService = taxonomyService;
    }

    @GetMapping("/taxonomy")
    public Map<String, Object> taxonomy() {
        return taxonomyService.getTaxonomyPayload();
    }

    @GetMapping("/categories/tree")
    public List<Map<String, Object>> categoryTree() {
        return taxonomyService.getCountedTree();
    }

    @GetMapping("/categories/{nodeId}")
    public Map<String, Object> categoryInfo(@PathVariable String nodeId) {
        return taxonomyService.getCategoryInfo(nodeId);
    }
}
