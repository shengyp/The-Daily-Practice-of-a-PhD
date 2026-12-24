package com.phd.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;

/**
 * Audit trail for entering edit mode and every text modification.
 * `textKey` is empty for "enter" logs; `route` is the full frontend location
 * (path + query) used when jumping back to the edited spot.
 */
@Entity
@Table(name = "edit_logs")
public class EditLogEntity {

    @Id
    @Column(length = 40, nullable = false)
    public String id;

    @Column(name = "text_key", length = 512)
    public String textKey;

    @Column(length = 512)
    public String route;

    @Column(length = 512)
    public String location;

    @Column(name = "old_text", columnDefinition = "TEXT")
    public String oldText;

    @Column(name = "new_text", columnDefinition = "TEXT")
    public String newText;

    @Column(length = 20, nullable = false)
    public String action;

    @Column(name = "operator_id", length = 64)
    public String operatorId;

    @Column(name = "operator_name", length = 100)
    public String operatorName;

    @Column(name = "target_type", length = 20)
    public String targetType;

    @Column(name = "target_id", length = 100)
    public String targetId;

    @Column(name = "article_id", length = 100)
    public String articleId;

    @Column(name = "resource_url", columnDefinition = "TEXT")
    public String resourceUrl;

    @Column(name = "restore_path", length = 512)
    public String restorePath;

    public Instant restoreDeadline;

    @Column(name = "resource_state", length = 20)
    public String resourceState;

    public Instant createdAt;

    public EditLogEntity() {
    }
}
