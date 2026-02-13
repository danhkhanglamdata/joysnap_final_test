import apiClient from './apiClient';

/**
 * Notification Service
 * 
 * Handles notification-related API calls
 */

/**
 * Get unread notification count
 * @returns {Promise<number>} Unread count
 */
export const getUnreadCount = async () => {
    try {
        const response = await apiClient.get('/api/v1/notifications/unread-count');
        if (response.success && response.data !== undefined) {
            return response.data;
        }
        return 0;
    } catch (error) {
        console.error('Failed to fetch unread count:', error);
        return 0;
    }
};

/**
 * Mark all notifications as read
 * @returns {Promise<boolean>} Success status
 */
export const markAllNotificationsRead = async () => {
    try {
        const response = await apiClient.post('/api/v1/notifications/mark-all-read');
        return response.success;
    } catch (error) {
        console.error('Failed to mark all notifications as read:', error);
        return false;
    }
};
