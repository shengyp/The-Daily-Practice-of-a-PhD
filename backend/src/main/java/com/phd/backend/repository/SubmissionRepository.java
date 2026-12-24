package com.phd.backend.repository;

import com.phd.backend.model.SubmissionEntity;
import java.util.Collection;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SubmissionRepository extends JpaRepository<SubmissionEntity, String> {
    List<SubmissionEntity> findByStatusOrderByCreatedAtDesc(String status);
    List<SubmissionEntity> findByUserIdOrderByCreatedAtDesc(String userId);
    List<SubmissionEntity> findAllByOrderByCreatedAtDesc();
    List<SubmissionEntity> findByUrlAndStatusIn(String url, Collection<String> statuses);
    long countByStatus(String status);
}
