package com.phd.backend.web;

import com.phd.backend.model.UserEntity;
import com.phd.backend.service.AuthService;
import com.phd.backend.service.SubscriptionService;
import jakarta.servlet.http.HttpServletRequest;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class SubscriptionController {

    private final SubscriptionService subscriptionService;
    private final AuthService authService;

    public SubscriptionController(SubscriptionService subscriptionService, AuthService authService) {
        this.subscriptionService = subscriptionService;
        this.authService = authService;
    }

    @GetMapping("/subscriptions")
    public Map<String, Object> get(HttpServletRequest request) {
        UserEntity user = authService.currentUser(request);
        return subscriptionService.get(user);
    }

    @PutMapping("/subscriptions")
    public Map<String, Object> save(HttpServletRequest request,
                                    @RequestBody(required = false) Map<String, Object> body) {
        UserEntity user = authService.requireUser(request);
        return subscriptionService.save(user, body == null ? Map.of() : body);
    }
}
