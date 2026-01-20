package com.refugio.service;

import com.refugio.domain.ForumComment;
import com.refugio.domain.ForumTopic;
import com.refugio.repository.ForumCommentRepository;
import com.refugio.repository.ForumTopicRepository;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;

import java.util.List;
import java.util.UUID;

@ApplicationScoped
public class ForumCommentService {

    @Inject
    ForumCommentRepository commentRepository;

    @Inject
    ForumTopicRepository topicRepository;

    @Inject
    NotificationService notificationService;

    @Transactional
    public ForumComment addComment(UUID topicId, ForumComment comment) {
        ForumTopic topic = topicRepository.findById(topicId);
        if (topic == null) {
            throw new IllegalArgumentException("Topic not found");
        }
        comment.topic = topic;

        // Handle Nested Reply
        if (comment.parentId != null) {
            ForumComment parent = commentRepository.findById(comment.parentId);
            if (parent != null) {
                comment.parentComment = parent;
            } else {
                // Determine behavior: fail or ignore? Let's ignore or throw.
                // Ignoring implies it becomes a root comment, which might be confusing.
                // Assuming valid ID for now.
            }
        }

        commentRepository.persist(comment);

        // Notify Logic
        if (comment.parentComment != null && !comment.parentComment.authorId.equals(comment.authorId)) {
            notificationService.createNotification(
                    comment.parentComment.authorId,
                    "REPLY",
                    comment.authorName + " respondeu ao seu comentário.",
                    topic.id);
        } else if (comment.parentComment == null && !topic.authorId.equals(comment.authorId)) {
            notificationService.createNotification(
                    topic.authorId,
                    "REPLY",
                    comment.authorName + " comentou no seu tópico: " + topic.title,
                    topic.id);
        }

        return comment;
    }

    public List<ForumComment> getComments(UUID topicId) {
        List<ForumComment> comments = commentRepository.findByTopicId(topicId);
        // Populate transient parentId for frontend
        comments.forEach(c -> {
            if (c.parentComment != null) {
                c.parentId = c.parentComment.id;
            }
        });
        return comments;
    }
}
