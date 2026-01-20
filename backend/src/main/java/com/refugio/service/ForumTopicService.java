package com.refugio.service;

import com.refugio.domain.ForumTopic;
import com.refugio.repository.ForumTopicRepository;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import java.util.List;
import java.util.UUID;

@ApplicationScoped
public class ForumTopicService {

    @Inject
    ForumTopicRepository repository;

    @Inject
    DiscordNotificationService discordNotificationService;

    @Transactional
    public ForumTopic createTopic(ForumTopic topic) {
        // Default status for new topics is PENDING
        if (topic.status == null || topic.status.isEmpty()) {
            topic.status = "PENDING";
        }
        repository.persist(topic);

        // Notify Discord ONLY if Approved (Auto-approval case)
        if ("APPROVED".equals(topic.status)) {
            discordNotificationService.sendNewTopicNotification(topic);
        }

        return topic;
    }

    public ForumTopic getTopic(UUID id) {
        return repository.findById(id);
    }

    @Transactional
    public ForumTopic updateStatus(UUID id, String newStatus) {
        System.out.println("DEBUG: updateStatus called for ID: " + id + " with status: " + newStatus);
        ForumTopic topic = repository.findById(id);
        if (topic != null) {
            String oldStatus = topic.status;
            System.out.println("DEBUG: Old Status: " + oldStatus);

            topic.status = newStatus;

            // Notify Discord if transitioning to APPROVED
            if (!"APPROVED".equals(oldStatus) && "APPROVED".equals(newStatus)) {
                System.out.println("DEBUG: Transitioning to APPROVED. Sending Discord Notification...");
                discordNotificationService.sendNewTopicNotification(topic);
            } else {
                System.out.println("DEBUG: Condition not met. Not sending notification.");
            }
        } else {
            System.out.println("DEBUG: Topic not found for ID: " + id);
        }
        return topic;
    }

    public List<ForumTopic> listPublicTopics() {
        return repository.list("status = ?1 ORDER BY voteCount DESC, createdAt DESC", "APPROVED");
    }

    public List<ForumTopic> listAllTopics() {
        // For Admin view, list everything (or filter only PENDING later)
        return repository.listAll();
    }

    public List<ForumTopic> listPendingTopics() {
        return repository.findByStatus("PENDING");
    }

    public List<ForumTopic> listByStatus(String status) {
        return repository.findByStatus(status);
    }

    @Transactional
    public boolean deleteTopic(UUID id) {
        return repository.deleteById(id);
    }

    @Transactional
    public ForumTopic toggleUpvote(UUID topicId, String userId) {
        ForumTopic topic = repository.findById(topicId);
        if (topic == null)
            return null;

        if (topic.upvotedBy.contains(userId)) {
            topic.upvotedBy.remove(userId);
        } else {
            topic.upvotedBy.add(userId);
        }
        topic.voteCount = topic.upvotedBy.size();
        // Since it's attached (Persistent), changes are auto-saved on commit
        return topic;
    }

    public long countPendingTopics() {
        return repository.countPending();
    }

    // Pagination Support
    public com.refugio.dto.PaginatedResponseDTO<ForumTopic> listPublicTopicsPaginated(int page, int size) {
        var query = repository.find("status = ?1 ORDER BY voteCount DESC, createdAt DESC", "APPROVED").page(page, size);
        return new com.refugio.dto.PaginatedResponseDTO<>(query.list(), page, size, query.count(), query.pageCount());
    }

    public com.refugio.dto.PaginatedResponseDTO<ForumTopic> listAdminTopicsPaginated(String status, int page,
            int size) {
        io.quarkus.hibernate.orm.panache.PanacheQuery<ForumTopic> query;
        if (status != null && !status.isEmpty()) {
            query = repository.find("status", status.toUpperCase()).page(page, size);
        } else {
            query = repository.findAll().page(page, size);
        }
        return new com.refugio.dto.PaginatedResponseDTO<>(query.list(), page, size, query.count(), query.pageCount());
    }
}
