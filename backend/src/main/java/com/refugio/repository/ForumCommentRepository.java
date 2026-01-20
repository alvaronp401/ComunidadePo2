package com.refugio.repository;

import com.refugio.domain.ForumComment;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;

import java.util.List;
import java.util.UUID;

@ApplicationScoped
public class ForumCommentRepository implements PanacheRepositoryBase<ForumComment, UUID> {

    public List<ForumComment> findByTopicId(UUID topicId) {
        return list("topic.id = ?1 ORDER BY createdAt ASC", topicId);
    }
}
