package com.refugio.repository;

import com.refugio.domain.LessonProgress;
import io.quarkus.hibernate.orm.panache.PanacheRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.util.Optional;
import java.util.List;

@ApplicationScoped
public class LessonProgressRepository implements PanacheRepository<LessonProgress> {

    public Optional<LessonProgress> findByUserAndLesson(String userId, String lessonId) {
        return find("userId = ?1 and lessonId = ?2", userId, lessonId).firstResultOptional();
    }

    public List<LessonProgress> findByUser(String userId) {
        return find("userId", userId).list();
    }
}
