package com.refugio.service;

import com.refugio.domain.Notification;
import com.refugio.repository.NotificationRepository;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import java.util.List;
import java.util.UUID;

@ApplicationScoped
public class NotificationService {
    @Inject
    NotificationRepository notificationRepository;

    @Transactional
    public void createNotification(String userId, String type, String message, UUID relatedEntityId) {
        Notification notification = new Notification();
        notification.userId = userId;
        notification.type = type;
        notification.message = message;
        notification.relatedEntityId = relatedEntityId;
        notification.isRead = false;
        notificationRepository.persist(notification);
    }

    public List<Notification> getUserNotifications(String userId) {
        return notificationRepository.findByUserId(userId);
    }

    public long getUnreadCount(String userId) {
        return notificationRepository.countUnread(userId);
    }

    @Transactional
    public void markAsRead(UUID id) {
        Notification notification = notificationRepository.findById(id);
        if (notification != null) {
            notification.isRead = true;
        }
    }

    @Transactional
    public void deleteNotification(UUID id) {
        notificationRepository.deleteById(id);
    }
}
