package com.refugio.service;

import com.refugio.domain.LessonProgress;
import com.refugio.repository.LessonProgressRepository;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import java.util.Map;
import java.util.stream.Collectors;

@ApplicationScoped
public class LessonService {

    @Inject
    LessonProgressRepository repository;

    public Map<String, Boolean> getUserProgress(String userId) {
        return repository.findByUser(userId).stream()
                .collect(Collectors.toMap(lp -> lp.lessonId, lp -> lp.completed));
    }

    @Transactional
    public boolean toggleLesson(String userId, String lessonId) {
        LessonProgress progress = repository.findByUserAndLesson(userId, lessonId)
                .orElse(null);

        if (progress == null) {
            progress = LessonProgress.create(userId, lessonId, true);
            repository.persist(progress);
            return true;
        } else {
            progress.completed = !progress.completed;
            return progress.completed;
        }
    }
}
