package com.phd.backend.web;

import java.nio.charset.StandardCharsets;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * Friendly landing page for the API server root.
 * The actual UI is served by the frontend dev server (or by a reverse proxy in production).
 */
@Controller
public class HomeController {

    @GetMapping(value = "/", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> index() {
        String html = """
                <!doctype html>
                <html lang="zh-CN">
                <head>
                  <meta charset="utf-8">
                  <meta name="viewport" content="width=device-width, initial-scale=1">
                  <title>PhD · 博士修行 — 后端服务</title>
                  <style>
                    body { font-family: "Segoe UI", "Microsoft YaHei", sans-serif; margin: 48px auto; max-width: 720px; padding: 0 24px; color: #1f2937; line-height: 1.7; }
                    h1 { font-size: 24px; margin-bottom: 12px; }
                    code { background: #f3f4f6; padding: 2px 6px; border-radius: 4px; }
                    a { color: #2563eb; }
                    .card { border: 1px solid #e5e7eb; border-radius: 12px; padding: 20px 24px; margin-top: 20px; }
                  </style>
                </head>
                <body>
                  <h1>PhD · 博士修行 后端服务运行中</h1>
                  <p>这里是后端 API 服务（端口 <code>8081</code>），不是网站页面。</p>
                  <div class="card">
                    <p><strong>前端页面：</strong><a href="http://127.0.0.1:5173/">http://127.0.0.1:5173/</a></p>
                    <p><strong>API 基础路径：</strong><code>/api</code>，例如 <a href="/api/taxonomy">/api/taxonomy</a></p>
                    <p><strong>接口文档：</strong><code>docs/API.md</code></p>
                  </div>
                </body>
                </html>
                """;
        MediaType htmlType = new MediaType("text", "html", StandardCharsets.UTF_8);
        return ResponseEntity.ok().contentType(htmlType).body(html);
    }
}
