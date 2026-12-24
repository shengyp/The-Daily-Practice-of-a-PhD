package com.phd.backend.web;

import com.phd.backend.model.UserEntity;
import com.phd.backend.service.AuthService;
import com.phd.backend.service.SiteTextService;
import jakarta.servlet.http.HttpServletRequest;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class SiteTextController {

    private final SiteTextService siteTextService;
    private final AuthService authService;

    public SiteTextController(SiteTextService siteTextService, AuthService authService) {
        this.siteTextService = siteTextService;
        this.authService = authService;
    }

    /** Public overrides; the frontend applies them to the matching DOM locations. */
    @GetMapping("/content/texts")
    public Map<String, Object> listPublic() {
        return siteTextService.listPublic();
    }

    @PostMapping("/admin/site-texts")
    public Map<String, Object> saveText(@RequestBody Map<String, Object> payload, HttpServletRequest request) {
        UserEntity admin = authService.requireAdmin(request);
        return siteTextService.saveText(admin, payload);
    }

    @PostMapping("/admin/edit-mode/enter")
    public Map<String, Object> enterEditMode(@RequestBody(required = false) Map<String, Object> payload,
                                             HttpServletRequest request) {
        UserEntity admin = authService.requireAdmin(request);
        return siteTextService.recordEnter(admin, payload == null ? Map.of() : payload);
    }

    @GetMapping("/admin/edit-logs")
    public Map<String, Object> listLogs(@RequestParam(defaultValue = "1") int page,
                                        @RequestParam(defaultValue = "20") int pageSize,
                                        HttpServletRequest request) {
        authService.requireAdmin(request);
        return siteTextService.listLogs(page, pageSize);
    }
}
