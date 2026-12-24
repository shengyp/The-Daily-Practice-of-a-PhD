package com.phd.backend.repository;

import com.phd.backend.model.FavoriteEntity;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FavoriteRepository extends JpaRepository<FavoriteEntity, Long> {
    List<FavoriteEntity> findByUserIdOrderByAddedAtDesc(String userId);
    Optional<FavoriteEntity> findByUserIdAndArticleId(String userId, String articleId);
}
