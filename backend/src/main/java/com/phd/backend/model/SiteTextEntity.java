package com.phd.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;

/**
 * One editable text override. `textKey` is a stable, frontend-generated
 * location key; `originalText` keeps the source text so the frontend can
 * verify that a DOM location still means the same thing before applying it.
 */
@Entity
@Table(name = "site_texts")
public class SiteTextEntity {

    @Id
    @Column(name = "text_key", length = 512, nullable = false)
    public String textKey;

    @Column(name = "original_text", columnDefinition = "TEXT", nullable = false)
    public String originalText;

    @Column(name = "current_text", columnDefinition = "TEXT", nullable = false)
    public String currentText;

    @Column(name = "route", length = 512)
    public String route;

    @Column(name = "location", length = 512)
    public String location;

    @Column(name = "updated_by_id", length = 64)
    public String updatedById;

    @Column(name = "updated_by_name", length = 100)
    public String updatedByName;

    public Instant createdAt;

    public Instant updatedAt;

    public SiteTextEntity() {
    }
}
