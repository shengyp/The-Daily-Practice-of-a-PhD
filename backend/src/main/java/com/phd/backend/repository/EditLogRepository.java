package com.phd.backend.repository;

import com.phd.backend.model.EditLogEntity;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EditLogRepository extends JpaRepository<EditLogEntity, String> {

    Page<EditLogEntity> findAllByOrderByCreatedAtDesc(Pageable pageable);

    List<EditLogEntity> findByActionAndArticleIdOrderByCreatedAtDesc(String action, String articleId);
}
