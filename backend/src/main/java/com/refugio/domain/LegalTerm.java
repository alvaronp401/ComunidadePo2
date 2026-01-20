package com.refugio.domain;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "legal_terms")
public class LegalTerm extends PanacheEntityBase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    @Column(nullable = false)
    public String type; // TERMS_OF_USE, PRIVACY_POLICY

    @Column(nullable = false)
    public String version;

    @Column(columnDefinition = "TEXT")
    public String content;

    public Boolean active;

    @Column(name = "created_at")
    public LocalDateTime createdAt;

    @Column(name = "effective_at")
    public LocalDateTime effectiveAt;
}
