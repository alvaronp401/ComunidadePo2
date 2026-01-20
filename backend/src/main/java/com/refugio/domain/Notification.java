package com.refugio.domain;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "notifications")
public class Notification extends PanacheEntityBase {
    @Id
    @GeneratedValue
    public UUID id;

    public String userId; // Recipient (Keycloak ID)
    public String type; // e.g., "REPLY", "MENTION"
    public String message;
    public UUID relatedEntityId; // e.g., Topic ID
    public boolean isRead;

    @CreationTimestamp
    public LocalDateTime createdAt;
}
