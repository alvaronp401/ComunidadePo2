package com.refugio.service;

import com.refugio.domain.LegalTerm;
import com.refugio.domain.User;
import com.refugio.domain.UserTermAcceptance;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import java.util.List;

@ApplicationScoped
public class LegalService {

    public LegalTerm getCurrentTerm(String type) {
        return LegalTerm.find("type = ?1 and active = true order by version desc", type)
                .firstResult();
    }

    @Transactional
    public void registerAcceptanceByEmail(String email, String termType, String ipAddress, String userAgent) {
        // 1. Find or Create User (Sync Logic)
        User user = User.findByEmail(email);
        if (user == null) {
            user = new User();
            user.email = email;
            user.password = "synced_from_keycloak";
            user.roles = "user";
            user.createdAt = java.time.LocalDateTime.now();
            user.updatedAt = java.time.LocalDateTime.now();
            user.persist();
        }

        registerAcceptance(user.id, termType, ipAddress, userAgent);
    }

    @Transactional
    public void registerAcceptance(Long userId, String termType, String ipAddress, String userAgent) {
        LegalTerm term = getCurrentTerm(termType);
        if (term == null) {
            // If checking fails, maybe Seed data missing. Log error but don't break flow if
            // possible,
            // or ensure seeding runs.
            throw new IllegalArgumentException("Term type not found: " + termType);
        }

        UserTermAcceptance existing = UserTermAcceptance.find("userId = ?1 and legalTerm = ?2", userId, term)
                .firstResult();

        if (existing == null) {
            UserTermAcceptance acceptance = UserTermAcceptance.createLog(userId, term, ipAddress, userAgent);
            acceptance.persist();
        }
    }

    @Transactional
    public java.util.List<com.refugio.dto.AuditLogDTO> getAuditLog() {
        // Use raw stream to avoid any overhead, map carefully
        return UserTermAcceptance.<UserTermAcceptance>listAll().stream()
                .map(log -> {
                    try {
                        String tType = (log.legalTerm != null) ? log.legalTerm.type : "UNKNOWN";
                        String tVersion = (log.legalTerm != null) ? log.legalTerm.version : "N/A";

                        return new com.refugio.dto.AuditLogDTO(
                                log.id,
                                log.userId,
                                tType,
                                tVersion,
                                log.acceptedAt,
                                log.ipAddress,
                                log.userAgent);
                    } catch (Exception e) {
                        return null; // Skip bad records silenty to ensure list loads
                    }
                })
                .filter(java.util.Objects::nonNull)
                .collect(java.util.stream.Collectors.toList());
    }
}
