package com.phd.backend.web;

import com.phd.backend.model.UserEntity;
import com.phd.backend.service.AuthService;
import com.phd.backend.service.SubmissionService;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class SubmissionController {

    private final SubmissionService submissionService;
    private final AuthService authService;

    public SubmissionController(SubmissionService submissionService, AuthService authService) {
        this.submissionService = submissionService;
        this.authService = authService;
    }

    @PostMapping("/submissions")
    public Map<String, Object> create(HttpServletRequest request,
                                      @RequestBody(required = false) Map<String, Object> body) {
        UserEntity user = authService.requireUser(request);
        return submissionService.create(user, body == null ? Map.of() : body);
    }

    @GetMapping("/submissions/mine")
    public List<Map<String, Object>> mine(HttpServletRequest request) {
        UserEntity user = authService.requireUser(request);
        return submissionService.listMine(user);
    }

    @PostMapping("/submissions/{id}/withdraw")
    public Map<String, Object> withdraw(@PathVariable String id, HttpServletRequest request) {
        UserEntity user = authService.requireUser(request);
        return submissionService.withdraw(user, id);
    }

    @GetMapping("/admin/submissions")
    public List<Map<String, Object>> adminList(@RequestParam(required = false) String status,
                                               HttpServletRequest request) {
        authService.requireAdmin(request);
        return submissionService.listAll(status);
    }

    @PostMapping("/admin/submissions/{id}/review")
    public Map<String, Object> review(@PathVariable String id, HttpServletRequest request,
                                      @RequestBody(required = false) Map<String, Object> body) {
        UserEntity admin = authService.requireAdmin(request);
        return submissionService.review(admin, id, body == null ? Map.of() : body);
    }

    @PostMapping("/admin/submissions/batch-review")
    public Map<String, Object> reviewBatch(HttpServletRequest request,
                                           @RequestBody(required = false) Map<String, Object> body) {
        UserEntity admin = authService.requireAdmin(request);
        return submissionService.reviewBatch(admin, body == null ? Map.of() : body);
    }
}
