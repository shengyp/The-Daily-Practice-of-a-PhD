package com.phd.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "subscriptions")
public class SubscriptionEntity {

    @Id
    @Column(name = "user_id", length = 64)
    public String userId;

    @Column(columnDefinition = "TEXT")
    public String leafIdsJson;

    @Column(length = 16)
    public String channel;

    public Instant updatedAt;

    public SubscriptionEntity() {
    }
}
