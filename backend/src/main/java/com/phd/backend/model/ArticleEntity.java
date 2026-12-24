package com.phd.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "articles")
public class ArticleEntity {

    @Id
    @Column(length = 64)
    public String id;

    @Column(length = 512, nullable = false)
    public String title;

    @Column(columnDefinition = "TEXT", nullable = false)
    public String url;

    @Column(name = "article_date", length = 32)
    public String date;

    @Column(columnDefinition = "LONGTEXT")
    public String extrasJson;

    @Column(length = 128)
    public String originalCategory;

    @Column(length = 128, nullable = false)
    public String nodeId;

    /** Resource ownership: "category" (columns) or "topic" (separate topic pool). */
    @Column(length = 16)
    public String scope;

    @Column(length = 64)
    public String topicSlug;

    @Column(length = 16)
    public String resourceType;

    @Column(columnDefinition = "LONGTEXT")
    public String cover;

    @Column(length = 255)
    public String source;

    public Integer sortOrder;

    /** Soft-delete timestamp; rows are kept for 7 days so admins can restore them. */
    @Column(name = "deleted_at")
    public Instant deletedAt;

    @Column(name = "deleted_by", length = 64)
    public String deletedBy;

    public ArticleEntity() {
    }
}
