package com.phd.backend.repository;

import com.phd.backend.model.SiteTextEntity;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SiteTextRepository extends JpaRepository<SiteTextEntity, String> {

    List<SiteTextEntity> findAllByOrderByUpdatedAtDesc();
}
