package com.phd.backend.web;

import com.phd.backend.model.UserEntity;
import com.phd.backend.service.AuthService;
import com.phd.backend.service.CategoryAdminService;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/categories")
public class AdminCategoryController {

    private final CategoryAdminService categoryAdminService;
    private final AuthService authService;

    public AdminCategoryController(CategoryAdminService categoryAdminService, AuthService authService) {
        this.categoryAdminService = categoryAdminService;
        this.authService = authService;
    }

    @GetMapping
    public List<Map<String, Object>> tree(HttpServletRequest request) {
        authService.requireAdmin(request);
        return categoryAdminService.tree();
    }

    @PostMapping
    public Map<String, Object> create(@RequestBody(required = false) Map<String, Object> body,
                                      HttpServletRequest request) {
        UserEntity admin = authService.requireAdmin(request);
        return categoryAdminService.create(admin, body == null ? Map.of() : body);
    }

    @PatchMapping("/{id}")
    public Map<String, Object> update(@PathVariable String id,
                                      @RequestBody(required = false) Map<String, Object> body,
                                      HttpServletRequest request) {
        UserEntity admin = authService.requireAdmin(request);
        return categoryAdminService.update(admin, id, body == null ? Map.of() : body);
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable String id, HttpServletRequest request) {
        UserEntity admin = authService.requireAdmin(request);
        return categoryAdminService.delete(admin, id);
    }
}
