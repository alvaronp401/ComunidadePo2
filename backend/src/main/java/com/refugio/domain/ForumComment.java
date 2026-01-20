package com.refugio.domain;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "forum_comments")
public class ForumComment extends PanacheEntityBase {

    @Id
    @GeneratedValue
    public UUID id;

    @Column(columnDefinition = "TEXT")
    public String content;

    public String authorId;
    public String authorName;

    @CreationTimestamp
    public LocalDateTime createdAt;

    @ManyToOne
    @JoinColumn(name = "topic_id", nullable = false)
    public ForumTopic topic;

    // Optional: For nested replies later
    @ManyToOne
    @JoinColumn(name = "parent_id")
    public ForumComment parentComment;

    @Transient
    public UUID parentId;
}
