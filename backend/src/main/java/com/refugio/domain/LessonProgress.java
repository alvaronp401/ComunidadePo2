package com.refugio.domain;

import com.refugio.core.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;

@Entity
@Table(name = "lesson_progress", uniqueConstraints = {
        @UniqueConstraint(columnNames = { "user_id", "lesson_id" })
})
public class LessonProgress extends BaseEntity {

    @Column(name = "user_id", nullable = false)
    public String userId;

    @Column(name = "lesson_id", nullable = false)
    public String lessonId;

    @Column(nullable = false)
    public boolean completed;

    public static LessonProgress create(String userId, String lessonId, boolean completed) {
        LessonProgress progress = new LessonProgress();
        progress.userId = userId;
        progress.lessonId = lessonId;
        progress.completed = completed;
        return progress;
    }
}
