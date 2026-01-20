package com.refugio.repository;

import com.refugio.domain.Notification;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;

import java.util.List;
import java.util.UUID;

@ApplicationScoped
public class NotificationRepository implements PanacheRepositoryBase<Notification, UUID> {

    public List<Notification> findByUserId(String userId) {
        return find("userId = ?1 ORDER BY createdAt DESC", userId).list();
    }

    public long countUnread(String userId) {
        return find("userId = ?1 AND isRead = false", userId).count();
    }
}
