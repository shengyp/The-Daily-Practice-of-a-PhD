package com.phd.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "submissions")
public class SubmissionEntity {

    @Id
    @Column(length = 64)
    public String id;

    @Column(name = "user_id", length = 64, nullable = false)
    public String userId;

    @Column(length = 64)
    public String submitterName;

    public Boolean anonymous;

    @Column(length = 512, nullable = false)
    public String title;

    @Column(columnDefinition = "TEXT", nullable = false)
    public String url;

    @Column(length = 256)
    public String source;

    @Column(length = 512)
    public String reason;

    /** Submission ownership: "category" (default) or "topic". */
    @Column(length = 16)
    public String scope;

    @Column(length = 128, nullable = false)
    public String expectedNodeId;

    @Column(length = 128)
    public String finalNodeId;

    @Column(length = 64)
    public String expectedTopicSlug;

    @Column(length = 64)
    public String finalTopicSlug;

    @Column(length = 16)
    public String resourceType;

    @Column(columnDefinition = "LONGTEXT")
    public String cover;

    @Column(length = 16, nullable = false)
    public String status;

    @Column(length = 512)
    public String rejectReason;

    public Instant createdAt;

    public Instant updatedAt;

    public Instant reviewedAt;

    @Column(length = 64)
    public String reviewerId;

    /** Soft-delete timestamp for an approved submission merged as a resource. */
    public Instant deletedAt;

    @Column(name = "deleted_by", length = 64)
    public String deletedBy;

    public SubmissionEntity() {
    }
}
