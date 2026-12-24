package com.phd.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "categories")
public class CategoryEntity {

    @Id
    @Column(length = 128)
    public String id;

    @Column(length = 128, nullable = false)
    public String slug;

    @Column(length = 255, nullable = false)
    public String name;

    public Integer level;

    @Column(length = 128)
    public String icon;

    @Column(length = 1024)
    public String description;

    @Column(length = 128)
    public String rootId;

    @Column(length = 128)
    public String parentId;

    @Column(columnDefinition = "TEXT")
    public String originalCategoriesJson;

    public Integer directArticleCount;

    public Integer articleCount;

    public Integer sortOrder;

    public CategoryEntity() {
    }
}
