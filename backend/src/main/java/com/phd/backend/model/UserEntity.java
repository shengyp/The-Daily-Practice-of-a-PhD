package com.phd.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "users")
public class UserEntity {

    @Id
    @Column(length = 64)
    public String id;

    @Column(length = 64, nullable = false)
    public String nickname;

    @Column(length = 255, unique = true)
    public String email;

    @Column(length = 32, unique = true)
    public String phone;

    @Column(length = 16, nullable = false)
    public String role;

    public Instant createdAt;

    public UserEntity() {
    }
}
