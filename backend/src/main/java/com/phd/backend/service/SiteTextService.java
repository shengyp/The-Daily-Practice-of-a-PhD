package com.phd.backend.service;

import com.phd.backend.config.ApiException;
import com.phd.backend.model.EditLogEntity;
import com.phd.backend.model.SiteTextEntity;
import com.phd.backend.model.UserEntity;
import com.phd.backend.repository.EditLogRepository;
import com.phd.backend.repository.SiteTextRepository;
import java.time.Instant;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SiteTextService {

    private static final int MAX_KEY = 512;
    private static final int MAX_ROUTE = 512;
    private static final int MAX_LOCATION = 512;
    private static final int MAX_TEXT = 2000;

    private final SiteTextRepository siteTextRepository;
    private final EditLogRepository editLogRepository;

    public SiteTextService(SiteTextRepository siteTextRepository, EditLogRepository editLogRepository) {
        this.siteTextRepository = siteTextRepository;
        this.editLogRepository = editLogRepository;
    }

    public Map<String, Object> listPublic() {
        List<Map<String, Object>> items = new ArrayList<>();
        for (SiteTextEntity entity : siteTextRepository.findAllByOrderByUpdatedAtDesc()) {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("key", entity.textKey);
            item.put("text", safe(entity.currentText));
            item.put("originalText", safe(entity.originalText));
            item.put("route", safe(entity.route));
            item.put("location", safe(entity.location));
            item.put("updatedAt", entity.updatedAt == null ? "" : entity.updatedAt.toString());
            items.add(item);
        }
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("items", items);
        result.put("total", items.size());
        return result;
    }

    @Transactional
    public Map<String, Object> saveText(UserEntity operator, Map<String, Object> payload) {
        String key = limit(required(payload.get("key"), "缺少文字位置标识"), MAX_KEY, "文字位置标识过长");
        String text = safe(payload.get("text"));
        if (text.length() > MAX_TEXT) {
            throw new ApiException("VALIDATION", "修改后的文字不能超过 " + MAX_TEXT + " 个字符", 400);
        }
        String originalText = safe(payload.get("originalText"));
        if (originalText.length() > MAX_TEXT) {
            throw new ApiException("VALIDATION", "原始文字不能超过 " + MAX_TEXT + " 个字符", 400);
        }
        String route = limit(safe(payload.get("route")), MAX_ROUTE, "页面地址过长");
        String location = limit(safe(payload.get("location")), MAX_LOCATION, "文字位置描述过长");

        SiteTextEntity existing = siteTextRepository.findById(key).orElse(null);
        String original;
        String oldText;
        if (existing != null) {
            original = existing.originalText;
            oldText = existing.currentText;
        } else {
            original = originalText;
            oldText = originalText;
        }
        if (original.length() > MAX_TEXT) {
            throw new ApiException("VALIDATION", "原始文字不能超过 " + MAX_TEXT + " 个字符", 400);
        }

        boolean changed = existing != null || !Objects.equals(oldText, text);
        boolean restored = text.equals(original);
        boolean active = !restored;

        if (restored) {
            if (existing != null) {
                siteTextRepository.delete(existing);
            }
        } else {
            SiteTextEntity entity = existing == null ? new SiteTextEntity() : existing;
            Instant now = Instant.now();
            if (existing == null) {
                entity.textKey = key;
                entity.originalText = original;
                entity.createdAt = now;
            }
            entity.currentText = text;
            entity.route = route;
            entity.location = location;
            entity.updatedById = operator == null ? "" : operator.id;
            entity.updatedByName = operator == null ? "管理员" : safe(operator.nickname);
            entity.updatedAt = now;
            siteTextRepository.save(entity);
        }

        EditLogEntity log = null;
        if (changed && !Objects.equals(oldText, text)) {
            String action = restored ? "restore" : (text.trim().isEmpty() ? "delete" : "edit");
            log = saveLog(operator, key, route, location, oldText, text, action);
            editLogRepository.save(log);
        }

        Map<String, Object> item = new LinkedHashMap<>();
        item.put("key", key);
        item.put("text", text);
        item.put("originalText", original);
        item.put("route", route);
        item.put("location", location);
        item.put("active", active);

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("item", item);
        result.put("log", log == null ? null : logView(log));
        return result;
    }

    @Transactional
    public Map<String, Object> recordEnter(UserEntity operator, Map<String, Object> payload) {
        String route = limit(safe(payload.get("route")), MAX_ROUTE, "页面地址过长");
        String location = limit(safe(payload.get("location")), MAX_LOCATION, "文字位置描述过长");
        if (location.isEmpty()) {
            location = "开启编辑模式 · 页面 " + route;
        }
        EditLogEntity log = saveLog(operator, "", route, location, "", "", "enter");
        editLogRepository.save(log);
        return logView(log);
    }

    public Map<String, Object> listLogs(int page, int pageSize) {
        int safePage = Math.max(1, page);
        int safeSize = Math.max(1, Math.min(100, pageSize));
        Page<EditLogEntity> result =
                editLogRepository.findAllByOrderByCreatedAtDesc(PageRequest.of(safePage - 1, safeSize));
        List<Map<String, Object>> items = new ArrayList<>();
        for (EditLogEntity entity : result.getContent()) {
            items.add(logView(entity));
        }
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("items", items);
        response.put("page", safePage);
        response.put("pageSize", safeSize);
        response.put("total", result.getTotalElements());
        response.put("totalPages", Math.max(1, result.getTotalPages()));
        return response;
    }

    private EditLogEntity saveLog(UserEntity operator, String key, String route, String location,
                                  String oldText, String newText, String action) {
        EditLogEntity log = new EditLogEntity();
        log.id = UUID.randomUUID().toString().replace("-", "");
        log.textKey = key;
        log.route = route;
        log.location = location;
        log.oldText = oldText;
        log.newText = newText;
        log.action = action;
        log.operatorId = operator == null ? "" : operator.id;
        log.operatorName = operator == null ? "管理员" : safe(operator.nickname);
        log.createdAt = Instant.now();
        return log;
    }

    private Map<String, Object> logView(EditLogEntity log) {
        Map<String, Object> item = new LinkedHashMap<>();
        item.put("id", log.id);
        item.put("textKey", safe(log.textKey));
        item.put("route", safe(log.route));
        item.put("location", safe(log.location));
        item.put("oldText", safe(log.oldText));
        item.put("newText", safe(log.newText));
        item.put("action", safe(log.action));
        item.put("operatorId", safe(log.operatorId));
        item.put("operatorName", safe(log.operatorName));
        item.put("targetType", safe(log.targetType));
        item.put("targetId", safe(log.targetId));
        item.put("articleId", safe(log.articleId));
        item.put("resourceUrl", safe(log.resourceUrl));
        item.put("restorePath", safe(log.restorePath));
        item.put("restoreDeadline", log.restoreDeadline == null ? "" : log.restoreDeadline.toString());
        item.put("resourceState", safe(log.resourceState));
        boolean restorable = "deleted".equals(log.resourceState)
                && log.restoreDeadline != null
                && Instant.now().isBefore(log.restoreDeadline);
        item.put("restorable", restorable);
        item.put("createdAt", log.createdAt == null ? "" : log.createdAt.toString());
        return item;
    }

    private String required(Object value, String message) {
        String text = safe(value);
        if (text.trim().isEmpty()) {
            throw new ApiException("VALIDATION", message, 400);
        }
        return text;
    }

    private String limit(String value, int max, String message) {
        if (value.length() > max) {
            throw new ApiException("VALIDATION", message, 400);
        }
        return value;
    }

    private String safe(Object value) {
        return value == null ? "" : String.valueOf(value);
    }
}
