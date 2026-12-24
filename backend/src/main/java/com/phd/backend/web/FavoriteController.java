package com.phd.backend.web;

import com.phd.backend.model.UserEntity;
import com.phd.backend.service.AuthService;
import com.phd.backend.service.FavoriteService;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class FavoriteController {

    private final FavoriteService favoriteService;
    private final AuthService authService;

    public FavoriteController(FavoriteService favoriteService, AuthService authService) {
        this.favoriteService = favoriteService;
        this.authService = authService;
    }

    @GetMapping("/favorites")
    public List<Map<String, Object>> list(HttpServletRequest request) {
        UserEntity user = authService.requireUser(request);
        return favoriteService.list(user);
    }

    @GetMapping("/favorites/ids")
    public List<String> ids(HttpServletRequest request) {
        UserEntity user = authService.requireUser(request);
        return favoriteService.ids(user);
    }

    @PostMapping("/favorites/{articleId}/toggle")
    public Map<String, Object> toggle(@PathVariable String articleId, HttpServletRequest request) {
        UserEntity user = authService.requireUser(request);
        return favoriteService.toggle(user, articleId);
    }
}
