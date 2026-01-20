package com.refugio.repository;

import com.refugio.domain.ForumTopic;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;

import java.util.List;
import java.util.UUID;

@ApplicationScoped
public class ForumTopicRepository implements PanacheRepositoryBase<ForumTopic, UUID> {

    public List<ForumTopic> findByStatus(String status) {
        return list("status", status);
    }

    public long countPending() {
        return count("status", "PENDING");
    }
}
