package com.phd.backend.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.phd.backend.config.ApiException;
import com.phd.backend.model.SubscriptionEntity;
import com.phd.backend.model.UserEntity;
import com.phd.backend.repository.SubscriptionRepository;
import java.time.Instant;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.stereotype.Service;

@Service
public class SubscriptionService {

    private static final Set<String> CHANNELS = Set.of("email", "phone");

    private final SubscriptionRepository subscriptionRepository;
    private final TaxonomyService taxonomyService;
    private final ObjectMapper objectMapper;

    public SubscriptionService(SubscriptionRepository subscriptionRepository, TaxonomyService taxonomyService,
                               ObjectMapper objectMapper) {
        this.subscriptionRepository = subscriptionRepository;
        this.taxonomyService = taxonomyService;
        this.objectMapper = objectMapper;
    }

    public Map<String, Object> get(UserEntity user) {
        if (user == null) {
            return present(null, List.of(), "email", "");
        }
        SubscriptionEntity record = subscriptionRepository.findById(user.id).orElse(null);
        List<String> leafIds = record == null ? List.of() : readLeafIds(record.leafIdsJson);
        String channel = record == null || record.channel == null || !CHANNELS.contains(record.channel)
                ? "email" : record.channel;
        String updatedAt = record == null || record.updatedAt == null ? "" : record.updatedAt.toString();
        return present(user, leafIds, channel, updatedAt);
    }

    public Map<String, Object> save(UserEntity user, Map<String, Object> body) {
        String channel = body.get("channel") == null ? "email" : ArticleService.str(body.get("channel"));
        if (!CHANNELS.contains(channel)) {
            throw new ApiException("VALIDATION", "请选择通知方式：邮箱或手机号", 400);
        }
        Set<String> uniqueIds = new LinkedHashSet<>();
        Object rawLeafIds = body.get("leafIds");
        if (rawLeafIds instanceof List<?> list) {
            for (Object item : list) {
                uniqueIds.add(ArticleService.str(item));
            }
        }
        for (String id : uniqueIds) {
            if (taxonomyService.categoryById(id) == null) {
                throw new ApiException("VALIDATION", "订阅列表包含未知栏目", 400);
            }
            if (!taxonomyService.isLeaf(id)) {
                throw new ApiException("VALIDATION", "订阅单位必须是末级栏目", 400);
            }
        }
        String contact = "phone".equals(channel) ? user.phone : user.email;
        if (contact == null || contact.isBlank()) {
            throw new ApiException("NO_CONTACT", "phone".equals(channel)
                    ? "当前账号未绑定手机号，请先在个人资料中补充手机号"
                    : "当前账号未绑定邮箱，请先在个人资料中补充邮箱", 400);
        }
        Instant now = Instant.now();
        SubscriptionEntity record = new SubscriptionEntity();
        record.userId = user.id;
        try {
            record.leafIdsJson = objectMapper.writeValueAsString(new ArrayList<>(uniqueIds));
        } catch (Exception ex) {
            throw new IllegalStateException("无法保存订阅栏目", ex);
        }
        record.channel = channel;
        record.updatedAt = now;
        subscriptionRepository.save(record);
        return present(user, new ArrayList<>(uniqueIds), channel, now.toString());
    }

    private List<String> readLeafIds(String json) {
        List<String> result = new ArrayList<>();
        if (json == null || json.isBlank()) {
            return result;
        }
        try {
            var node = objectMapper.readTree(json);
            if (node.isArray()) {
                for (var item : node) {
                    String id = item.asText();
                    if (id != null && !id.isEmpty() && taxonomyService.isLeaf(id)) {
                        result.add(id);
                    }
                }
            }
        } catch (Exception ignored) {
            // corrupt stored preferences -> empty
        }
        return result;
    }

    private Map<String, Object> present(UserEntity user, List<String> leafIds, String channel, String updatedAt) {
        List<String> validLeafIds = new ArrayList<>();
        for (String id : leafIds) {
            if (taxonomyService.isLeaf(id)) {
                validLeafIds.add(id);
            }
        }
        String email = user == null || user.email == null ? "" : user.email;
        String phone = user == null || user.phone == null ? "" : user.phone;
        String contact = user == null ? "" : ("phone".equals(channel) ? phone : email);
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("authenticated", user != null);
        result.put("leafIds", validLeafIds);
        result.put("channel", channel);
        result.put("email", email);
        result.put("phone", phone);
        result.put("contact", contact);
        result.put("updatedAt", updatedAt == null ? "" : updatedAt);
        return result;
    }
}
