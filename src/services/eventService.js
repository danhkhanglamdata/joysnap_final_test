import apiClient from './apiClient';

/**
 * Event Service
 * 
 * Handles all event-related API calls
 */

/**
 * Event type mapping
 */
export const EVENT_TYPES = {
    ALL: 'ALL',
    FAMILY: 'FAMILY',
    FRIENDS: 'FRIENDS',
    WORK: 'WORK',
    TRAVEL: 'TRAVEL',
    OTHER: 'OTHER',
    INDIVIDUAL: 'INDIVIDUAL'
};

/**
 * Event type labels in Vietnamese
 */
export const EVENT_TYPE_LABELS = {
    ALL: 'Tất Cả',
    FAMILY: 'Gia Đình',
    FRIENDS: 'Bạn Bè',
    WORK: 'Công Ty',
    TRAVEL: 'Du Lịch',
    OTHER: 'Khác',
    INDIVIDUAL: 'Cá Nhân'
};

/**
 * Get events with filters
 * @param {Object} params - Query parameters
 * @param {string} params.type - Event type (ALL, FAMILY, FRIENDS, WORK, TRAVEL, OTHER, INDIVIDUAL)
 * @param {number} params.pageNum - Page number (default: 0)
 * @param {number} params.pageSize - Page size (default: 20)
 * @returns {Promise<Object>} Events data with pagination
 */
export const getEvents = async ({ type = 'ALL', pageNum = 0, pageSize = 20 } = {}) => {
    try {
        const params = {
            pageNum,
            pageSize
        };

        // Only add type if not ALL
        if (type !== 'ALL') {
            params.type = type;
        }

        const response = await apiClient.get('/api/v1/events', { params });

        if (response.success && response.data) {
            // Response format: { success, code, message, data: { meta, items }, timestamp }
            return {
                success: true,
                meta: response.data.meta,
                items: response.data.items || []
            };
        } else {
            throw new Error('Failed to fetch events');
        }
    } catch (error) {
        console.error('Get events error:', error);
        throw error;
    }
};

/**
 * Get event by ID
 * @param {string} eventId - Event ID
 * @returns {Promise<Object>} Event data
 */
export const getEventById = async (eventId) => {
    try {
        const response = await apiClient.get(`/api/v1/events/${eventId}`);

        if (response.success && response.data) {
            return response.data;
        } else {
            throw new Error('Failed to fetch event');
        }
    } catch (error) {
        console.error('Get event by ID error:', error);
        throw error;
    }
};
