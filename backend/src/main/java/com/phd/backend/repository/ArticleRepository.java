package com.phd.backend.repository;

import com.phd.backend.model.ArticleEntity;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ArticleRepository extends JpaRepository<ArticleEntity, String> {
    List<ArticleEntity> findAllByOrderBySortOrderAscIdAsc();
}
