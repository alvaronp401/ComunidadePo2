package com.refugio.resource;

import com.refugio.domain.Notification;
import com.refugio.service.NotificationService;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import org.eclipse.microprofile.jwt.JsonWebToken;

import java.util.List;
import java.util.UUID;

@Path("/api/notifications")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@io.quarkus.security.Authenticated
public class NotificationResource {

    @Inject
    com.refugio.service.ForumTopicService topicService;

    @Inject
    NotificationService notificationService;

    @Inject
    JsonWebToken jwt;

    @GET
    public List<Notification> getMyNotifications() {
        System.out.println("DEBUG: Entering getMyNotifications");
        String userId = null;
        try {
            userId = jwt.getSubject();
            System.out.println("DEBUG: userId from JWT: " + userId);
        } catch (Exception e) {
            System.out.println("DEBUG: Error getting subject: " + e.getMessage());
        }

        if (userId == null) {
            System.out.println("DEBUG: User not authenticated");
            throw new NotAuthorizedException("User not authenticated");
        }

        List<Notification> notifications = notificationService.getUserNotifications(userId);
        System.out.println("DEBUG: DB Notifications count: " + notifications.size());

        // Inject Synthetic Notification for Admins
        boolean isAdmin = isAdmin();

        System.out.println("DEBUG: Final isAdmin: " + isAdmin);

        if (isAdmin) {
            long pendingCount = topicService.countPendingTopics();
            System.out.println("DEBUG: Pending Topics Count: " + pendingCount);

            if (pendingCount > 0) {
                Notification adminAlert = new Notification();
                adminAlert.id = UUID.randomUUID();
                adminAlert.userId = userId;
                adminAlert.type = "ADMIN_APPROVAL";
                adminAlert.message = "Há " + pendingCount + " tópicos aguardando aprovação.";
                adminAlert.isRead = false;
                adminAlert.createdAt = java.time.LocalDateTime.now();
                adminAlert.relatedEntityId = UUID.fromString("00000000-0000-0000-0000-000000000000");

                notifications.add(0, adminAlert);
                System.out.println("DEBUG: Added Admin Alert");
            }
        }

        return notifications;
    }

    private boolean checkRealmRole(String role) {
        try {
            Object realmAccessObj = jwt.getClaim("realm_access");
            System.err.println("DEBUG: realm_access object: " + realmAccessObj);

            if (realmAccessObj == null)
                return false;

            if (realmAccessObj instanceof java.util.Map) {
                var map = (java.util.Map) realmAccessObj;
                System.err.println("DEBUG: realm_access is Map: " + map);
                Object rolesObj = map.get("roles");
                if (rolesObj instanceof java.util.List) {
                    return ((java.util.List) rolesObj).contains(role);
                }
            } else {
                System.err.println("DEBUG: realm_access is NOT Map, it is: " + realmAccessObj.getClass().getName());
            }

            // Fallback: String check
            String str = realmAccessObj.toString();
            return str.contains("roles") && str.contains(role);

        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    @GET
    @Path("/count")
    public long getUnreadCount() {
        String userId = jwt.getSubject();
        if (userId == null)
            return 0;

        long count = notificationService.getUnreadCount(userId);

        // Add pending topics for Admins
        if (isAdmin()) {
            count += topicService.countPendingTopics();
        }

        return count;
    }

    private boolean isAdmin() {
        try {
            System.out.println("DEBUG: Claims: " + jwt.getClaimNames());
            // Check realm roles
            var realmAccess = (java.util.Map<String, Object>) jwt.getClaim("realm_access");
            System.out.println("DEBUG: Realm Access: " + realmAccess);
            if (realmAccess != null && realmAccess.containsKey("roles")) {
                var roles = (java.util.List<String>) realmAccess.get("roles");
                System.out.println("DEBUG: Roles: " + roles);
                if (roles.contains("admin"))
                    return true;
            }

            // Fallback: Check username for "admin" (Matches "alvaro (admin)")
            String username = jwt.getClaim("preferred_username");
            if (username != null && username.toLowerCase().contains("admin")) {
                System.out.println("DEBUG: Admin detected via username: " + username);
                return true;
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
        return false;
    }

    @GET
    @Path("/debug")
    public java.util.Map<String, Object> debug() {
        java.util.Map<String, Object> result = new java.util.HashMap<>();
        try {
            result.put("subject", jwt.getSubject());
            result.put("groups", jwt.getGroups());
            result.put("claimNames", jwt.getClaimNames());
            Object realmAccess = jwt.getClaim("realm_access");
            result.put("realm_access_type", realmAccess != null ? realmAccess.getClass().getName() : "null");
            result.put("realm_access_toString", realmAccess != null ? realmAccess.toString() : "null");
            result.put("isAdmin_check", isAdmin());
            result.put("checkRealmRole_admin", checkRealmRole("admin"));
        } catch (Exception e) {
            result.put("error", e.getMessage());
        }
        return result;
    }

    @PUT
    @Path("/{id}/read")
    public void markAsRead(@PathParam("id") UUID id) {
        // In a real scenario, check if notification.userId == jwt.sub
        notificationService.markAsRead(id);
    }

    @DELETE
    @Path("/{id}")
    public void deleteNotification(@PathParam("id") UUID id) {
        notificationService.deleteNotification(id);
    }
}
