package com.refugio.domain;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;
import java.util.Set;
import java.util.HashSet;

import jakarta.persistence.ElementCollection;
import jakarta.persistence.FetchType;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Column;

@Entity
@Table(name = "forum_topics")
public class ForumTopic extends PanacheEntityBase {

    @Id
    @GeneratedValue
    public UUID id;

    public String title;

    // Using simple String for content for now, could be CLOB/TEXT later
    public String content;

    public String authorId;
    public String authorName;

    // Status: PENDING, APPROVED, REJECTED
    public String status;

    // Category: BUILDS, GAMEPLAY, ECONOMY
    public String category;

    @CreationTimestamp
    public LocalDateTime createdAt;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "forum_topic_upvotes", joinColumns = @JoinColumn(name = "topic_id"))
    @Column(name = "user_id")
    public Set<String> upvotedBy = new HashSet<>();

    @Column(name = "vote_count")
    public Integer voteCount = 0;

    @org.hibernate.annotations.Formula("(SELECT count(*) FROM forum_comments c WHERE c.topic_id = id)")
    public Long commentCount;
}
