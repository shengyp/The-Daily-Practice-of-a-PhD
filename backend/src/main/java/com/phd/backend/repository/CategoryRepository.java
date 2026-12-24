package com.phd.backend.repository;

import com.phd.backend.model.CategoryEntity;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<CategoryEntity, String> {
    List<CategoryEntity> findAllByOrderBySortOrderAscIdAsc();
    long countByParentId(String parentId);
}
