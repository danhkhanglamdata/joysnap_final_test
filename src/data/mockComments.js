/**
 * Centralized Mock Comments Data
 * 
 * This file contains all comment mock data used across the app.
 * Import this in EventComments, CommentDetailScreen, and NotificationContext
 * to ensure ID consistency.
 * 
 * IMPORTANT: When creating notifications, use these exact comment IDs
 */

export const MOCK_COMMENTS = [
    // ID 1
    {
        id: 1,
        type: 'image_text',
        content: 'Sự kiện thật ý nghĩa! Cảm ơn bạn đã tổ chức. Rất đẹp, tôi rất thích! very good. Tôi sẽ tham gia.',
        mediaUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=600&auto=format&fit=crop',
        user: {
            name: 'Minh Đức',
            avatar: 'https://i.pravatar.cc/150?img=8'
        },
        eventId: 1, // Bảo Tàng Lịch Sử 1945
        timestamp: new Date().toISOString()
    },
    // ID 2
    {
        id: 2,
        type: 'image',
        content: null,
        mediaUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600&auto=format&fit=crop',
        user: {
            name: 'John Doe',
            avatar: 'https://i.pravatar.cc/150?img=2'
        },
        eventId: 2,
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    // ID 3
    {
        id: 3,
        type: 'text',
        content: 'Chương trình quá tuyệt vời! Mọi người nên đi sớm để check-in nhé, đông lắm đó. Hẹn gặp mọi người ở cổng chính nhé! ❤️',
        user: {
            name: 'Huyền Nê',
            avatar: 'https://i.pravatar.cc/150?img=5'
        },
        eventId: 2, // Giải Cứu Thế Giới 2026
        timestamp: new Date().toISOString()
    },
    // ID 4
    {
        id: 4,
        type: 'video_text',
        content: 'Không khí sôi động quá nè các bác ơi! 🎵',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-cheering-crowd-at-a-concert-4573-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=600&auto=format&fit=crop',
        user: {
            name: 'Music Lover',
            avatar: 'https://i.pravatar.cc/150?img=4'
        },
        eventId: 1,
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
    },
    // ID 5
    {
        id: 5,
        type: 'image_text',
        content: 'Team mình đã sẵn sàng! 🏃‍♂️ Kỷ niệm đẹp!',
        mediaUrl: 'https://images.unsplash.com/photo-1480099225005-2513f8946dc6?q=80&w=600&auto=format&fit=crop',
        user: {
            name: 'Minh Đức',
            avatar: 'https://i.pravatar.cc/150?img=8'
        },
        eventId: 1, // Bảo Tàng Lịch Sử 1945
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
    },
    // ID 6
    {
        id: 6,
        type: 'text',
        content: 'Vé mua ở đâu vậy mọi người? Có ai pass lại không?',
        user: {
            name: 'Hỏi Dạo',
            avatar: 'https://i.pravatar.cc/150?img=6'
        },
        eventId: 2,
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
    },
    // ID 7
    {
        id: 7,
        type: 'image_text',
        content: 'Check-in cùng thần tượng! 😍 Nhớ mãi khoảng thời gian ấy.',
        mediaUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop',
        user: {
            name: 'Huyền Nê',
            avatar: 'https://i.pravatar.cc/150?img=5'
        },
        eventId: 3, // Kí Sự Họp Lớp
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
    },
    // ID 8
    {
        id: 8,
        type: 'image',
        content: null,
        mediaUrl: 'https://images.unsplash.com/photo-1514525253440-b393452e8d03?q=80&w=600&auto=format&fit=crop',
        user: {
            name: 'Photographer',
            avatar: 'https://i.pravatar.cc/150?img=8'
        },
        eventId: 1,
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString()
    },
    // ID 9
    {
        id: 9,
        type: 'text',
        content: 'Tuyệt vời!!!',
        user: {
            name: 'Shorty',
            avatar: 'https://i.pravatar.cc/150?img=9'
        },
        eventId: 2,
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
    },
    // ID 10
    {
        id: 10,
        type: 'video',
        content: null,
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-people-dancing-at-a-party-4231-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=600&auto=format&fit=crop',
        user: {
            name: 'Party Boy',
            avatar: 'https://i.pravatar.cc/150?img=10'
        },
        eventId: 3,
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
    },
    // ID 11
    {
        id: 11,
        type: 'image_text',
        content: 'Hoàng hôn hôm nay đẹp quá. Thật tuyệt vời!',
        mediaUrl: 'https://images.unsplash.com/photo-1616036740257-9449ea1f6605?q=80&w=600&auto=format&fit=crop',
        user: {
            name: 'Minh Đức',
            avatar: 'https://i.pravatar.cc/150?img=8'
        },
        eventId: 3, // Kí Sự Họp Lớp
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    },
    // ID 12
    {
        id: 12,
        type: 'gif_text',
        content: 'Hóng quá đi mất!!',
        mediaUrl: 'https://media.giphy.com/media/oF5oUYTOhvFnO/giphy.gif',
        user: {
            name: 'Gif Master',
            avatar: 'https://i.pravatar.cc/150?img=12'
        },
        eventId: 1,
        timestamp: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString()
    },
    // Additional comments for richer data
    {
        id: 13,
        type: 'text',
        content: 'Ai đi cùng mình không? Mình đang ở quận 1',
        user: {
            name: 'Lonely Soul',
            avatar: 'https://i.pravatar.cc/150?img=13'
        },
        eventId: 2,
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
    },
    {
        id: 14,
        type: 'image_text',
        content: 'Đồ ăn ở đây ngon lắm nha!',
        mediaUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop',
        user: {
            name: 'Foodie',
            avatar: 'https://i.pravatar.cc/150?img=14'
        },
        eventId: 1,
        timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString()
    },
    {
        id: 15,
        type: 'text',
        content: 'Cảm ơn mọi người đã đến! ❤️',
        user: {
            name: 'Danh Khang',
            avatar: 'https://i.pravatar.cc/150?img=12'
        },
        eventId: 1,
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
    }
];

/**
 * Get comment by ID
 * @param {number} commentId 
 * @returns {Object|null}
 */
export const getCommentById = (commentId) => {
    return MOCK_COMMENTS.find(comment => comment.id === commentId) || null;
};

/**
 * Get comments by event ID
 * @param {number} eventId 
 * @returns {Array}
 */
export const getCommentsByEventId = (eventId) => {
    return MOCK_COMMENTS.filter(comment => comment.eventId === eventId);
};

/**
 * Get comment index in array
 * @param {number} commentId 
 * @returns {number} -1 if not found
 */
export const getCommentIndex = (commentId) => {
    return MOCK_COMMENTS.findIndex(comment => comment.id === commentId);
};
