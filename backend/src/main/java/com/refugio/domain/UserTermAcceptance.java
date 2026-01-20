package com.refugio.domain;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "user_term_acceptances")
public class UserTermAcceptance extends PanacheEntityBase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    @Column(name = "user_id", nullable = false)
    public Long userId;

    @ManyToOne
    @JoinColumn(name = "legal_term_id", nullable = false)
    public LegalTerm legalTerm;

    @Column(name = "accepted_at")
    public LocalDateTime acceptedAt;

    @Column(name = "ip_address")
    public String ipAddress;

    @Column(name = "user_agent")
    public String userAgent;

    // Construtor auxiliar para facilitar criação do registro
    public static UserTermAcceptance createLog(Long userId, LegalTerm term, String ip, String device) {
        UserTermAcceptance acceptance = new UserTermAcceptance();
        acceptance.userId = userId;
        acceptance.legalTerm = term;
        acceptance.acceptedAt = LocalDateTime.now();
        acceptance.ipAddress = ip;
        acceptance.userAgent = device;
        return acceptance;
    }
}
