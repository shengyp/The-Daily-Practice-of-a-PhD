package com.phd.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "auth_sessions")
public class SessionEntity {

    @Id
    @Column(length = 128)
    public String token;

    @Column(name = "user_id", length = 64, nullable = false)
    public String userId;

    public Instant expiresAt;

    public SessionEntity() {
    }
}
