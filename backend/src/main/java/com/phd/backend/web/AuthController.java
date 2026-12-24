package com.phd.backend.web;

import com.fasterxml.jackson.databind.node.JsonNodeFactory;
import com.phd.backend.model.UserEntity;
import com.phd.backend.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.time.Duration;
import java.util.Map;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/auth/code")
    public Map<String, Object> sendCode(@RequestBody(required = false) Map<String, Object> body) {
        Map<String, Object> payload = body == null ? Map.of() : body;
        String account = payload.get("account") == null ? null : String.valueOf(payload.get("account"));
        String type = payload.get("type") == null ? null : String.valueOf(payload.get("type"));
        return authService.sendCode(account, type);
    }

    @PostMapping("/auth/login")
    public Map<String, Object> login(@RequestBody(required = false) Map<String, Object> body,
                                     HttpServletResponse response) {
        Map<String, Object> payload = body == null ? Map.of() : body;
        boolean autoLogin = parseBoolean(payload.get("autoLogin"));
        Map<String, Object> result = authService.login(
                payload.get("account") == null ? null : String.valueOf(payload.get("account")),
                payload.get("type") == null ? null : String.valueOf(payload.get("type")),
                payload.get("code") == null ? null : String.valueOf(payload.get("code")),
                autoLogin);
        attachToken(result, response, autoLogin);
        return result;
    }

    @PostMapping("/auth/register")
    public Map<String, Object> register(@RequestBody(required = false) Map<String, Object> body,
                                        HttpServletResponse response) {
        Map<String, Object> payload = body == null ? Map.of() : body;
        Object agreeObj = payload.get("agree");
        boolean agree = agreeObj instanceof Boolean b ? b : "true".equalsIgnoreCase(String.valueOf(agreeObj));
        Map<String, Object> result = authService.register(
                payload.get("nickname") == null ? null : String.valueOf(payload.get("nickname")),
                payload.get("account") == null ? null : String.valueOf(payload.get("account")),
                payload.get("type") == null ? null : String.valueOf(payload.get("type")),
                payload.get("code") == null ? null : String.valueOf(payload.get("code")),
                agree);
        attachToken(result, response, false);
        return result;
    }

    @PostMapping("/auth/logout")
    public Map<String, Object> logout(HttpServletRequest request, HttpServletResponse response) {
        Map<String, Object> result = authService.logout(request);
        ResponseCookie cookie = ResponseCookie.from(AuthService.AUTH_COOKIE, "")
                .httpOnly(true).secure(false).path("/").maxAge(0).sameSite("Lax").build();
        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
        return result;
    }

    @GetMapping("/auth/me")
    public Object me(HttpServletRequest request) {
        UserEntity user = authService.currentUser(request);
        if (user == null) {
            return JsonNodeFactory.instance.nullNode();
        }
        return authService.toPublicUser(user);
    }

    @PatchMapping("/me")
    public Map<String, Object> updateMe(HttpServletRequest request,
                                        @RequestBody(required = false) Map<String, Object> body) {
        return authService.updateProfile(request, body == null ? Map.of() : body);
    }

    private void attachToken(Map<String, Object> result, HttpServletResponse response, boolean autoLogin) {
        Object token = result.remove("token");
        if (token != null) {
            var builder = ResponseCookie.from(AuthService.AUTH_COOKIE, String.valueOf(token))
                    .httpOnly(true).secure(false).path("/").sameSite("Lax");
            if (autoLogin) {
                builder.maxAge(Duration.ofDays(AuthService.AUTO_LOGIN_MAX_AGE_DAYS));
            }
            response.addHeader(HttpHeaders.SET_COOKIE, builder.build().toString());
        }
    }

    private boolean parseBoolean(Object value) {
        if (value instanceof Boolean bool) {
            return bool;
        }
        return "true".equalsIgnoreCase(String.valueOf(value));
    }
}
