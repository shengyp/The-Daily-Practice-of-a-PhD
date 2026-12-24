package com.phd.backend.repository;

import com.phd.backend.model.SessionEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SessionRepository extends JpaRepository<SessionEntity, String> {
    void deleteByUserId(String userId);
}
