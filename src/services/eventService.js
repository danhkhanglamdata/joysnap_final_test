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

/**
 * Get event details (for share screen)
 * @param {string} eventId - Event ID
 * @param {string} password - Optional password for private events
 * @returns {Promise<Object>} Event details
 */
export const getEventDetails = async (eventId, password = null) => {
    try {
        const params = { eventId };
        if (password) {
            params.password = password;
        }

        const response = await apiClient.get('/api/v1/events/details', { params });

        if (response.success && response.data) {
            return {
                success: true,
                event: response.data
            };
        } else {
            throw new Error('Failed to fetch event details');
        }
    } catch (error) {
        console.error('Get event details error:', error);
        throw error;
    }
};

/**
 * Upload media files (images/videos)
 * @param {File[]} files - Array of files to upload
 * @returns {Promise<Object>} Upload result with media IDs and URLs
 */
export const uploadMedia = async (files) => {
    try {
        const formData = new FormData();
        files.forEach((file) => {
            formData.append('files', file);
        });

        const response = await apiClient.post('/api/v1/medias/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            },
            withCredentials: true // Explicitly ensure cookies (UPLOAD_TOKEN) are handled
        });

        if (response.success && response.data) {
            // Response format: { success, code, message, data: [{ id, url, originalName, contentType, createdDate }], timestamp }
            return {
                success: true,
                media: response.data
            };
        } else {
            throw new Error('Failed to upload media');
        }
    } catch (error) {
        console.error('Upload media error:', error);
        throw error;
    }
};

/**
 * Update existing event
 * @param {string} eventId - Event ID
 * @param {Object} eventData - Updated event data
 * @returns {Promise<Object>} Result data
 */
export const updateEvent = async (eventId, eventData) => {
    try {
        const response = await apiClient.put(`/api/v1/events/${eventId}`, {
            name: eventData.name,
            description: eventData.description,
            isPrivate: eventData.isPrivate,
            eventType: eventData.eventType,
            password: eventData.password || null,
            newMediaIds: eventData.newMediaIds || [],
            removeMediaIds: eventData.removeMediaIds || []
        });

        if (response.success) {
            return {
                success: true,
                message: response.data?.message || 'Cập nhật thành công'
            };
        } else {
            throw new Error('Failed to update event');
        }
    } catch (error) {
        console.error('Update event error:', error);
        throw error;
    }
};

/**
 * Delete event
 * @param {string} eventId - Event ID
 * @returns {Promise<Object>} Result data
 */
export const deleteEvent = async (eventId) => {
    try {
        const response = await apiClient.delete(`/api/v1/events/${eventId}`);

        if (response.success) {
            return {
                success: true,
                message: response.data?.message || 'Xóa thành công'
            };
        } else {
            throw new Error('Failed to delete event');
        }
    } catch (error) {
        console.error('Delete event error:', error);
        throw error;
    }
};

/**
 * Create new event
 * @param {Object} eventData - Event data
 * @param {string} eventData.name - Event name/title
 * @param {string} eventData.description - Event description
 * @param {boolean} eventData.isPrivate - Privacy setting
 * @param {string} eventData.eventType - Event type (FAMILY, FRIENDS, WORK, TRAVEL, OTHER, INDIVIDUAL)
 * @param {number[]} eventData.mediaIds - Array of media IDs from upload
 * @returns {Promise<Object>} Created event data
 */
export const createEvent = async (eventData) => {
    try {
        const response = await apiClient.post('/api/v1/events/create', {
            name: eventData.name,
            description: eventData.description,
            isPrivate: eventData.isPrivate,
            eventType: eventData.eventType,
            mediaIds: eventData.mediaIds || []
        });

        if (response.success && response.data) {
            // Response format: { success, code, message, data: { message, data: "event-id" }, timestamp }
            const eventId = response.data.data;
            return {
                success: true,
                eventId: eventId,
                message: response.data.message
            };
        } else {
            throw new Error('Failed to create event');
        }
    } catch (error) {
        console.error('Create event error:', error);
        throw error;
    }
};

/**
 * Get thanks card background templates
 * @returns {Promise<Object>} Background templates data
 */
export const getThanksCardBackgrounds = async () => {
    try {
        const response = await apiClient.get('/api/v1/thanks-card/background');

        if (response.success && response.data) {
            // Response format: { success, code, message, data: [{ id, url, originalName, contentType, createdDate }], timestamp }
            return {
                success: true,
                backgrounds: response.data
            };
        } else {
            throw new Error('Failed to fetch thanks card backgrounds');
        }
    } catch (error) {
        console.error('Get thanks card backgrounds error:', error);
        throw error;
    }
};

/**
 * Create thanks card
 * @param {Object} thanksCardData - Thanks card data
 * @param {number} thanksCardData.mediaId - Media ID (from uploaded image, optional)
 * @param {string} thanksCardData.content - Thank you message content
 * @param {string} thanksCardData.eventId - Event ID
 * @param {number} thanksCardData.backgroundMediaId - Background template media ID
 * @returns {Promise<Object>} Created thanks card data
 */
export const createThanksCard = async (thanksCardData) => {
    try {
        const response = await apiClient.post('/api/v1/thanks-card', {
            mediaId: thanksCardData.mediaId || null,
            content: thanksCardData.content,
            eventId: thanksCardData.eventId,
            backgroundMediaId: thanksCardData.backgroundMediaId
        });

        if (response.success && response.data) {
            return {
                success: true,
                thanksCard: response.data
            };
        } else {
            throw new Error('Failed to create thanks card');
        }
    } catch (error) {
        console.error('Create thanks card error:', error);
        throw error;
    }
};

/**
 * Get comments by event ID
 * @param {string} eventId - Event ID
 * @param {number} pageNum - Page number (default: 0)
 * @param {number} pageSize - Page size (default: 50)
 * @returns {Promise<Object>} Comments data with pagination
 */
export const getCommentsByEventId = async (eventId, pageNum = 0, pageSize = 50) => {
    try {
        const params = {
            pageNum,
            pageSize
        };

        const response = await apiClient.get(`/api/v1/comments/event/${eventId}`, { params });

        if (response.success && response.data) {
            // Response format: { success, code, message, data: { meta, items }, timestamp }
            return {
                success: true,
                meta: response.data.meta,
                items: response.data.items || []
            };
        } else {
            throw new Error('Failed to fetch comments');
        }
    } catch (error) {
        console.error('Get comments by event ID error:', error);
        throw error;
    }
};

/**
 * Create comment
 * @param {Object} commentData - Comment data
 * @param {string} commentData.content - Comment message/content
 * @param {string} commentData.eventId - Event ID
 * @param {boolean} commentData.isAnonymous - Anonymous mode
 * @param {number} commentData.media - Media ID (from uploaded image, optional)
 * @param {boolean} commentData.isPrivate - Privacy setting (host-only)
 * @returns {Promise<Object>} Created comment data
 */
export const createComment = async (commentData) => {
    try {
        // Debug: Log for guest comment creation
        const isGuest = !localStorage.getItem('Joysnap_access_token');
        if (isGuest) {
            console.log('[Create Comment] Guest user creating comment');
            console.log('[Create Comment] Cookies available:', document.cookie);
            console.log('[Create Comment] Media ID:', commentData.media);
        }

        const response = await apiClient.post('/api/v1/comments/create', {
            owner: commentData.owner,
            content: commentData.content,
            eventId: commentData.eventId,
            isAnonymous: commentData.isAnonymous || false,
            media: commentData.media || null,
            isPrivate: commentData.isPrivate || false
        }, {
            withCredentials: true // Explicitly ensure UPLOAD_TOKEN cookie is sent
        });

        if (response.success && response.data) {
            return {
                success: true,
                comment: response.data
            };
        } else {
            throw new Error('Failed to create comment');
        }
    } catch (error) {
        console.error('Create comment error:', error);
        throw error;
    }
};

/**
 * Get my events (user's created events)
 * @param {number} pageNum - Page number (default: 0)
 * @param {number} pageSize - Page size (default: 50)
 * @returns {Promise<Object>} My events data with pagination
 */
export const getMyEvents = async (pageNum = 0, pageSize = 50) => {
    try {
        const params = {
            pageNum,
            pageSize
        };

        const response = await apiClient.get('/api/v1/events/my-events', { params });

        if (response.success && response.data) {
            // Response format: { success, code, message, data: { meta, items }, timestamp }
            return {
                success: true,
                meta: response.data.meta,
                items: response.data.items || []
            };
        } else {
            throw new Error('Failed to fetch my events');
        }
    } catch (error) {
        console.error('Get my events error:', error);
        throw error;
    }
};

/**
 * Get thanks card by event ID
 * @param {string} eventId - Event ID
 * @returns {Promise<Object>} Thanks card data
 */
export const getThanksCardByEventId = async (eventId) => {
    try {
        const response = await apiClient.get('/api/v1/thanks-card/event', {
            params: { eventId }
        });

        if (response.success && response.data) {
            return response.data;
        } else {
            throw new Error('Failed to fetch thanks card');
        }
    } catch (error) {
        console.error('Get thanks card by event ID error:', error);
        throw error;
    }
};



