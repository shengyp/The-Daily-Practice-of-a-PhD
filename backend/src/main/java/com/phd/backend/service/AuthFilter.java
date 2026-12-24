package com.phd.backend.service;

import com.phd.backend.model.SessionEntity;
import com.phd.backend.model.UserEntity;
import com.phd.backend.repository.SessionRepository;
import com.phd.backend.repository.UserRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.time.Instant;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
@Order(Ordered.HIGHEST_PRECEDENCE)
public class AuthFilter extends OncePerRequestFilter {

    public static final String CURRENT_USER_ATTR = "currentUser";

    private final SessionRepository sessionRepository;
    private final UserRepository userRepository;

    public AuthFilter(SessionRepository sessionRepository, UserRepository userRepository) {
        this.sessionRepository = sessionRepository;
        this.userRepository = userRepository;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        String token = "";
        String header = request.getHeader("Authorization");
        if (header != null && header.regionMatches(true, 0, "Bearer ", 0, 7)) {
            token = header.substring(7).trim();
        }
        if (token.isEmpty() && request.getCookies() != null) {
            for (var cookie : request.getCookies()) {
                if (AuthService.AUTH_COOKIE.equals(cookie.getName())) {
                    token = cookie.getValue() == null ? "" : cookie.getValue();
                    break;
                }
            }
        }
        if (!token.isEmpty()) {
            SessionEntity session = sessionRepository.findById(token).orElse(null);
            if (session != null && session.expiresAt != null && session.expiresAt.isAfter(Instant.now())) {
                UserEntity user = userRepository.findById(session.userId).orElse(null);
                if (user != null) {
                    request.setAttribute(CURRENT_USER_ATTR, user);
                }
            }
        }
        filterChain.doFilter(request, response);
    }
}
