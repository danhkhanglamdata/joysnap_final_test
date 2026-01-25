import React, { createContext, useState, useEffect } from 'react';

/**
 * NotificationContext - Quản lý thông báo
 *
 * Provides:
 * - notifications: Array of notification objects
 * - unreadCount: Number of unread notifications
 * - markAsRead: Function to mark notification as read
 * - markAllAsRead: Function to mark all as read
 * - addNotification: Function to add new notification
 */
export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);

    // Load notifications from localStorage on mount
    useEffect(() => {
        const savedNotifications = localStorage.getItem('joysnap_notifications');
        if (savedNotifications) {
            try {
                const notificationsData = JSON.parse(savedNotifications);

                // MIGRATION: Check if old data without commentId
                const needsMigration = notificationsData.some(n => !n.commentId);

                if (needsMigration) {
                    // console.log('NotificationContext - Migrating old notification data...');
                    // Clear old data and reinitialize
                    localStorage.removeItem('joysnap_notifications');
                    initializeMockNotifications();
                } else {
                    setNotifications(notificationsData);

                    // Calculate unread count
                    const unread = notificationsData.filter(n => !n.isRead).length;
                    setUnreadCount(unread);
                }
            } catch (error) {
                console.error('Error parsing saved notifications:', error);
                localStorage.removeItem('joysnap_notifications');
                // Initialize with mock data
                initializeMockNotifications();
            }
        } else {
            // Initialize with mock data on first load
            initializeMockNotifications();
        }
    }, []);

    /**
     * Initialize mock notifications for demo
     * 
     * IMPORTANT: All commentId values MUST exist in MOCK_COMMENTS
     * Import MOCK_COMMENTS to validate IDs
     */
    const initializeMockNotifications = () => {
        // Import for validation (in real app, this would be dynamic)
        // For now, we hardcode but ensure IDs match mockComments.js

        const mockNotifications = [
            {
                id: 1,
                type: 'comment',
                eventId: 1,
                eventTitle: 'Bảo Tàng Lịch Sử 1945',
                commentId: 1, // ✅ Matches MOCK_COMMENTS id: 1 (Minh Đức - image_text)
                user: {
                    name: 'Minh Đức',
                    avatar: 'https://i.pravatar.cc/150?img=8'
                },
                message: 'đã chia sẻ khoảnh khắc với bạn.',
                timestamp: new Date().toISOString(),
                isRead: false,
                commentPreview: 'Sự kiện thật ý nghĩa! Cảm ơn bạn đã tổ chức.'
            },
            {
                id: 2,
                type: 'comment',
                eventId: 2,
                eventTitle: 'Giải Cứu Thế Giới 2026',
                commentId: 3, // ✅ Matches MOCK_COMMENTS id: 3 (Huyền Nê - text)
                user: {
                    name: 'Huyền Nê',
                    avatar: 'https://i.pravatar.cc/150?img=5'
                },
                message: 'đã chia sẻ bình luận với bạn.',
                timestamp: new Date().toISOString(),
                isRead: false,
                commentPreview: 'Chương trình quá tuyệt vời! Mọi người nên đi sớm...'
            },
            {
                id: 3,
                type: 'comment',
                eventId: 1,
                eventTitle: 'Bảo Tàng Lịch Sử 1945',
                commentId: 5, // ✅ Matches MOCK_COMMENTS id: 5 (Minh Đức - image_text)
                user: {
                    name: 'Minh Đức',
                    avatar: 'https://i.pravatar.cc/150?img=8'
                },
                message: 'đã chia sẻ khoảnh khắc với bạn.',
                timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // Yesterday
                isRead: true,
                commentPreview: 'Team mình đã sẵn sàng! Kỷ niệm đẹp!'
            },
            {
                id: 4,
                type: 'comment',
                eventId: 3,
                eventTitle: 'Kí Sự Họp Lớp',
                commentId: 7, // ✅ Matches MOCK_COMMENTS id: 7 (Huyền Nê - image_text)
                user: {
                    name: 'Huyền Nê',
                    avatar: 'https://i.pravatar.cc/150?img=5'
                },
                message: 'đã chia sẻ bình luận với bạn.',
                timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // Yesterday
                isRead: false,
                commentPreview: 'Check-in cùng thần tượng! Nhớ mãi khoảng thời gian ấy.'
            },
            {
                id: 5,
                type: 'comment',
                eventId: 2,
                eventTitle: 'Giải Cứu Thế Giới 2026',
                commentId: 2, // ✅ Matches MOCK_COMMENTS id: 2 (John Doe - image)
                user: {
                    name: 'John Doe',
                    avatar: 'https://i.pravatar.cc/150?img=2'
                },
                message: 'đã chia sẻ ảnh với bạn.',
                timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
                isRead: true,
                commentPreview: '[Ảnh]'
            },
            {
                id: 6,
                type: 'comment',
                eventId: 3,
                eventTitle: 'Kí Sự Họp Lớp',
                commentId: 11, // ✅ Matches MOCK_COMMENTS id: 11 (Minh Đức - image_text)
                user: {
                    name: 'Minh Đức',
                    avatar: 'https://i.pravatar.cc/150?img=8'
                },
                message: 'đã chia sẻ khoảnh khắc với bạn.',
                timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
                isRead: true,
                commentPreview: 'Hoàng hôn hôm nay đẹp quá. Thật tuyệt vời!'
            }
        ];

        console.log('NotificationContext - Initialized notifications with commentIds:',
            mockNotifications.map(n => n.commentId));

        setNotifications(mockNotifications);
        const unread = mockNotifications.filter(n => !n.isRead).length;
        setUnreadCount(unread);
        localStorage.setItem('joysnap_notifications', JSON.stringify(mockNotifications));
    };

    /**
     * Mark notification as read
     * @param {number} notificationId - ID of notification to mark as read
     */
    const markAsRead = (notificationId) => {
        const updatedNotifications = notifications.map(notification => {
            if (notification.id === notificationId && !notification.isRead) {
                return { ...notification, isRead: true };
            }
            return notification;
        });

        setNotifications(updatedNotifications);

        // Recalculate unread count
        const unread = updatedNotifications.filter(n => !n.isRead).length;
        setUnreadCount(unread);

        // Save to localStorage
        localStorage.setItem('joysnap_notifications', JSON.stringify(updatedNotifications));
    };

    /**
     * Mark all notifications as read
     */
    const markAllAsRead = () => {
        const updatedNotifications = notifications.map(notification => ({
            ...notification,
            isRead: true
        }));

        setNotifications(updatedNotifications);
        setUnreadCount(0);

        // Save to localStorage
        localStorage.setItem('joysnap_notifications', JSON.stringify(updatedNotifications));
    };

    /**
     * Add new notification
     * @param {Object} notification - Notification object
     */
    const addNotification = (notification) => {
        const newNotification = {
            ...notification,
            id: Date.now(),
            timestamp: new Date().toISOString(),
            isRead: false
        };

        const updatedNotifications = [newNotification, ...notifications];
        setNotifications(updatedNotifications);
        setUnreadCount(unreadCount + 1);

        // Save to localStorage
        localStorage.setItem('joysnap_notifications', JSON.stringify(updatedNotifications));
    };

    const value = {
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        addNotification
    };

    return (
        <NotificationContext.Provider value={value}>
            {children}
        </NotificationContext.Provider>
    );
};
