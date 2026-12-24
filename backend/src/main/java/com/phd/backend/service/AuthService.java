package com.phd.backend.service;

import com.phd.backend.config.ApiException;
import com.phd.backend.model.SessionEntity;
import com.phd.backend.model.UserEntity;
import com.phd.backend.repository.SessionRepository;
import com.phd.backend.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Objects;
import java.util.UUID;
import java.util.regex.Pattern;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private static final Pattern EMAIL_RE = Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");
    private static final Pattern PHONE_RE = Pattern.compile("^1[3-9]\\d{9}$");
    private static final Pattern CODE_RE = Pattern.compile("^\\d{6}$");
    private static final long AUTO_LOGIN_TTL_DAYS = 7;
    private static final long SESSION_TTL_DAYS = 1;
    public static final long AUTO_LOGIN_MAX_AGE_DAYS = AUTO_LOGIN_TTL_DAYS;
    public static final String AUTH_COOKIE = "PHD_TOKEN";

    private final UserRepository userRepository;
    private final SessionRepository sessionRepository;

    public AuthService(UserRepository userRepository, SessionRepository sessionRepository) {
        this.userRepository = userRepository;
        this.sessionRepository = sessionRepository;
    }

    public UserEntity currentUser(HttpServletRequest request) {
        Object value = request.getAttribute(AuthFilter.CURRENT_USER_ATTR);
        return value instanceof UserEntity ? (UserEntity) value : null;
    }

    public UserEntity requireUser(HttpServletRequest request) {
        UserEntity user = currentUser(request);
        if (user == null) {
            throw new ApiException("UNAUTHORIZED", "请先登录后再操作", 401);
        }
        return user;
    }

    public UserEntity requireAdmin(HttpServletRequest request) {
        UserEntity user = requireUser(request);
        if (!"admin".equals(user.role)) {
            throw new ApiException("FORBIDDEN", "仅管理员可以访问该功能", 403);
        }
        return user;
    }

    public String tokenFromRequest(HttpServletRequest request) {
        String header = request.getHeader("Authorization");
        if (header != null && header.regionMatches(true, 0, "Bearer ", 0, 7)) {
            return header.substring(7).trim();
        }
        if (request.getCookies() != null) {
            for (var cookie : request.getCookies()) {
                if (AUTH_COOKIE.equals(cookie.getName())) {
                    return cookie.getValue() == null ? "" : cookie.getValue();
                }
            }
        }
        return "";
    }

    public String normalizeType(String type) {
        return "phone".equals(type) ? "phone" : "email";
    }

    public String validateAccount(String type, String account) {
        String value = account == null ? "" : account.trim();
        if (value.isEmpty()) {
            throw new ApiException("VALIDATION", "phone".equals(type) ? "请输入手机号" : "请输入邮箱", 400);
        }
        if ("phone".equals(type)) {
            if (!PHONE_RE.matcher(value).matches()) {
                throw new ApiException("VALIDATION", "请输入正确的 11 位手机号", 400);
            }
            return value;
        }
        if (!EMAIL_RE.matcher(value).matches()) {
            throw new ApiException("VALIDATION", "请输入正确的邮箱地址", 400);
        }
        return value.toLowerCase();
    }

    public String validateCode(String code) {
        String value = code == null ? "" : code.trim();
        if (!CODE_RE.matcher(value).matches()) {
            throw new ApiException("VALIDATION", "请输入 6 位数字验证码", 400);
        }
        return value;
    }

    public Map<String, Object> sendCode(String account, String type) {
        String normalizedType = normalizeType(type);
        validateAccount(normalizedType, account);
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("ok", true);
        result.put("expiresIn", 60);
        return result;
    }

    public Map<String, Object> login(String account, String type, String code, boolean autoLogin) {
        String normalizedType = normalizeType(type);
        String normalized = validateAccount(normalizedType, account);
        validateCode(code);
        UserEntity user = "phone".equals(normalizedType)
                ? userRepository.findByPhone(normalized).orElse(null)
                : userRepository.findByEmailIgnoreCase(normalized).orElse(null);
        if (user == null) {
            throw new ApiException("ACCOUNT_NOT_FOUND", "该账号尚未注册，请先注册后再登录", 404);
        }
        String token = createSession(user.id, autoLogin);
        Map<String, Object> result = toPublicUser(user);
        result.put("token", token);
        return result;
    }

    public Map<String, Object> register(String nickname, String account, String type, String code, boolean agree) {
        String name = nickname == null ? "" : nickname.trim();
        if (name.length() < 2 || name.length() > 20) {
            throw new ApiException("VALIDATION", "昵称长度需为 2–20 个字符", 400);
        }
        String normalizedType = normalizeType(type);
        String normalized = validateAccount(normalizedType, account);
        validateCode(code);
        if (!agree) {
            throw new ApiException("VALIDATION", "请先阅读并同意用户协议", 400);
        }
        UserEntity existing = "phone".equals(normalizedType)
                ? userRepository.findByPhone(normalized).orElse(null)
                : userRepository.findByEmailIgnoreCase(normalized).orElse(null);
        if (existing != null) {
            throw new ApiException("ACCOUNT_EXISTS", "该联系方式已注册，可直接登录", 400);
        }
        UserEntity user = new UserEntity();
        user.id = "u_" + UUID.randomUUID().toString().replace("-", "");
        user.nickname = name;
        user.email = "email".equals(normalizedType) ? normalized : null;
        user.phone = "phone".equals(normalizedType) ? normalized : null;
        user.role = "user";
        user.createdAt = Instant.now();
        userRepository.save(user);
        // Registration only creates the account. The user signs in afterwards
        // with the verification code, matching the frontend flow.
        return toPublicUser(user);
    }

    public Map<String, Object> logout(HttpServletRequest request) {
        String token = tokenFromRequest(request);
        if (!token.isEmpty()) {
            sessionRepository.deleteById(token);
        }
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("ok", true);
        return result;
    }

    public Map<String, Object> updateProfile(HttpServletRequest request, Map<String, Object> body) {
        UserEntity current = requireUser(request);
        UserEntity target = userRepository.findById(current.id)
                .orElseThrow(() -> new ApiException("UNAUTHORIZED", "登录状态已失效，请重新登录", 401));
        Map<String, Object> payload = body == null ? Map.of() : body;

        String nextNickname = payload.get("nickname") == null
                ? target.nickname
                : String.valueOf(payload.get("nickname")).trim();
        if (nextNickname.length() < 2 || nextNickname.length() > 20) {
            throw new ApiException("VALIDATION", "昵称长度需为 2–20 个字符", 400);
        }
        String nextEmail = payload.get("email") == null
                ? (target.email == null ? "" : target.email)
                : String.valueOf(payload.get("email")).trim().toLowerCase();
        String nextPhone = payload.get("phone") == null
                ? (target.phone == null ? "" : target.phone)
                : String.valueOf(payload.get("phone")).trim();
        if (!nextEmail.isEmpty() && !EMAIL_RE.matcher(nextEmail).matches()) {
            throw new ApiException("VALIDATION", "请输入正确的邮箱地址", 400);
        }
        if (!nextPhone.isEmpty() && !PHONE_RE.matcher(nextPhone).matches()) {
            throw new ApiException("VALIDATION", "请输入正确的 11 位手机号", 400);
        }
        if (nextEmail.isEmpty() && nextPhone.isEmpty()) {
            throw new ApiException("VALIDATION", "邮箱和手机号至少保留一项，用于接收订阅通知", 400);
        }
        for (UserEntity other : userRepository.findAll()) {
            if (Objects.equals(other.id, target.id)) {
                continue;
            }
            boolean emailConflict = !nextEmail.isEmpty() && other.email != null
                    && other.email.equalsIgnoreCase(nextEmail);
            boolean phoneConflict = !nextPhone.isEmpty() && other.phone != null
                    && other.phone.equals(nextPhone);
            if (emailConflict || phoneConflict) {
                throw new ApiException("ACCOUNT_EXISTS", "该邮箱或手机号已被其他账号使用", 400);
            }
        }
        target.nickname = nextNickname;
        target.email = nextEmail.isEmpty() ? null : nextEmail;
        target.phone = nextPhone.isEmpty() ? null : nextPhone;
        userRepository.save(target);
        return toPublicUser(target);
    }

    public Map<String, Object> toPublicUser(UserEntity user) {
        Map<String, Object> result = new LinkedHashMap<>();
        if (user == null) {
            return null;
        }
        result.put("id", user.id);
        result.put("nickname", user.nickname);
        result.put("email", user.email == null ? "" : user.email);
        result.put("phone", user.phone == null ? "" : user.phone);
        result.put("role", user.role);
        result.put("createdAt", formatInstant(user.createdAt));
        return result;
    }

    public Map<String, Object> toProfileUser(UserEntity user) {
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("id", user.id);
        result.put("nickname", user.nickname == null ? "未知用户" : user.nickname);
        result.put("role", "admin".equals(user.role) ? "admin" : "user");
        result.put("createdAt", formatInstant(user.createdAt));
        return result;
    }

    public String formatInstant(Instant value) {
        return value == null ? "" : value.toString();
    }

    private String createSession(String userId, boolean autoLogin) {
        String token = UUID.randomUUID().toString().replace("-", "")
                + UUID.randomUUID().toString().replace("-", "");
        SessionEntity session = new SessionEntity();
        session.token = token;
        session.userId = userId;
        session.expiresAt = Instant.now().plus(autoLogin ? AUTO_LOGIN_TTL_DAYS : SESSION_TTL_DAYS, ChronoUnit.DAYS);
        sessionRepository.save(session);
        return token;
    }
}
