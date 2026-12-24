package com.phd.backend.web;

import com.phd.backend.model.UserEntity;
import com.phd.backend.service.AuthService;
import com.phd.backend.service.ResourceAdminService;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class ResourceAdminController {

    private final ResourceAdminService resourceAdminService;
    private final AuthService authService;

    public ResourceAdminController(ResourceAdminService resourceAdminService, AuthService authService) {
        this.resourceAdminService = resourceAdminService;
        this.authService = authService;
    }

    @PostMapping("/articles/batch-delete")
    public Map<String, Object> batchDelete(@RequestBody(required = false) Map<String, Object> body,
                                           HttpServletRequest request) {
        UserEntity admin = authService.requireAdmin(request);
        return resourceAdminService.batchDelete(admin, body == null ? Map.of() : body);
    }

    @PostMapping("/articles/{articleId}/restore")
    public Map<String, Object> restore(@PathVariable String articleId, HttpServletRequest request) {
        UserEntity admin = authService.requireAdmin(request);
        return resourceAdminService.restore(admin, articleId);
    }

    @PostMapping("/articles/purge-expired")
    public Map<String, Object> purgeExpired(HttpServletRequest request) {
        authService.requireAdmin(request);
        return resourceAdminService.purgeExpired();
    }

    @GetMapping("/articles/deleted")
    public List<Map<String, Object>> deleted(HttpServletRequest request) {
        authService.requireAdmin(request);
        return resourceAdminService.listDeleted();
    }
}
