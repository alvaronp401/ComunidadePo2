const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

export interface UserNotification {
    id: string;
    userId: string;
    type: string;
    message: string;
    relatedEntityId: string; // e.g., Topic ID
    isRead: boolean;
    createdAt: string;
}

export const notificationService = {
    getMyNotifications: async (token: string): Promise<UserNotification[]> => {
        const res = await fetch(`${API_URL}/notifications`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Failed to fetch notifications");
        return res.json();
    },

    getUnreadCount: async (token: string): Promise<number> => {
        const res = await fetch(`${API_URL}/notifications/count`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Failed to count notifications");
        const json = await res.json();
        return typeof json === 'number' ? json : 0;
    },

    markAsRead: async (token: string, id: string): Promise<void> => {
        await fetch(`${API_URL}/notifications/${id}/read`, {
            method: "PUT",
            headers: { Authorization: `Bearer ${token}` }
        });
    },

    deleteNotification: async (token: string, id: string): Promise<void> => {
        await fetch(`${API_URL}/notifications/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` }
        });
    }
};
