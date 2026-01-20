import api from '../api/client';

export interface LessonProgressMap {
    [key: string]: boolean;
}

export const LessonService = {
    /**
     * Fetches the user's progress for all lessons.
     * Returns a map where key is lessonId and value is isCompleted.
     */
    getProgress: async (): Promise<LessonProgressMap> => {
        try {
            const response = await api.get<LessonProgressMap>('/lessons/progress');
            return response.data;
        } catch (error) {
            console.error('Error fetching progress:', error);
            return {};
        }
    },

    /**
     * Toggles the completion status of a lesson.
     * Returns the new status (true = completed, false = incomplete).
     */
    toggleLesson: async (lessonId: string): Promise<boolean> => {
        try {
            const response = await api.post<boolean>(`/lessons/${lessonId}/toggle`);
            return response.data;
        } catch (error) {
            console.error('Error toggling lesson:', error);
            throw error; // Let the UI handle or ignore
        }
    }
};
