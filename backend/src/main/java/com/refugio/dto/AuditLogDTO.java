package com.refugio.dto;

import java.time.LocalDateTime;

public class AuditLogDTO {
    public Long id;
    public Long userId;
    public String userEmail;
    public String termType;
    public LocalDateTime acceptedAt;
    public String ipAddress;
    public String userAgent;
    public String termVersion; // Added missing field

    public AuditLogDTO() {
    }

    // Constructor missing 'email' used by LegalService
    public AuditLogDTO(Long id, Long userId, String termType, String termVersion,
            LocalDateTime acceptedAt, String ip, String ua) {
        this.id = id;
        this.userId = userId;
        this.userEmail = null; // Default to null if not provided
        this.termType = termType;
        this.termVersion = termVersion;
        this.acceptedAt = acceptedAt;
        this.ipAddress = ip;
        this.userAgent = ua;
    }

    public AuditLogDTO(Long id, Long userId, String userEmail, String termType, String termVersion,
            LocalDateTime acceptedAt, String ip,
            String ua) {
        this.id = id;
        this.userId = userId;
        this.userEmail = userEmail;
        this.termType = termType;
        this.termVersion = termVersion;
        this.acceptedAt = acceptedAt;
        this.ipAddress = ip;
        this.userAgent = ua;
    }
}
