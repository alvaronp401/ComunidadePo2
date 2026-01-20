
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

// Pagination Response Interface
export interface PaginatedResponse<T> {
    content: T[];
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
}

export const forumService = {
    // Public Feed (Approved Topics)
    getTopics: async (token: string, page = 0, size = 5): Promise<PaginatedResponse<any>> => {
        const res = await fetch(`${API_URL}/forum?page=${page}&size=${size}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Failed to fetch topics");
        return res.json();
    },

    // Admin Feed (Pending/All Topics)
    getAdminTopics: async (token: string, status?: string, page = 0, size = 5): Promise<PaginatedResponse<any>> => {
        let url = `${API_URL}/forum/admin?page=${page}&size=${size}`;
        if (status) url += `&status=${status}`;

        const res = await fetch(url, {
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Failed to fetch admin topics");
        return res.json();
    },

    // Create Topic
    createTopic: async (token: string, data: { title: string; content: string; category: string }) => {
        const res = await fetch(`${API_URL}/forum`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        if (!res.ok) {
            const errorText = await res.text();
            throw new Error(`Failed to create topic: ${res.status} ${res.statusText} - ${errorText}`);
        }
        return res.json();
    },

    // Approve/Reject Topic (Admin)
    updateStatus: async (token: string, id: string, status: "APPROVED" | "REJECTED") => {
        const res = await fetch(`${API_URL}/forum/${id}/status?status=${status}`, {
            method: "PUT",
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Failed to update status");
        return res.json();
    },

    // Delete Topic (Admin)
    deleteTopic: async (token: string, id: string) => {
        const res = await fetch(`${API_URL}/forum/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Failed to delete topic");
        return res; // Usually returns boolean or 204
    },

    // Toggle Upvote
    toggleUpvote: async (token: string, id: string) => {
        const res = await fetch(`${API_URL}/forum/${id}/upvote`, {
            method: "POST",
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Failed to vote");
        return res.json();
    },

    // Get Pending Count (Admin)
    getPendingCount: async (token: string) => {
        try {
            // Robust Fallback: Fetch list (page=0, size=1) just to get totalElements
            const res = await forumService.getAdminTopics(token, "PENDING", 0, 1);
            return res.totalElements || 0;
        } catch (e) {
            console.error("Failed to count pending topics (fallback)", e);
            return 0;
        }
    },

    // --- Details & Comments ---
    getTopicById: async (token: string, id: string) => {
        const res = await fetch(`${API_URL}/forum/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Failed to fetch topic");
        return res.json();
    },

    getComments: async (token: string, id: string) => {
        const res = await fetch(`${API_URL}/forum/${id}/comments`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Failed to fetch comments");
        return res.json();
    },

    createComment: async (token: string, id: string, content: string, parentId?: string) => {
        const res = await fetch(`${API_URL}/forum/${id}/comments`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ content, parentId })
        });
        if (!res.ok) throw new Error("Failed to post comment");
        return res.json();
    }
};
