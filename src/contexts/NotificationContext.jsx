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
                    console.log('NotificationContext - Migrating old notification data...');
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
     */
    const initializeMockNotifications = () => {
        const mockNotifications = [
            {
                id: 1,
                type: 'comment',
                eventId: 1,
                eventTitle: 'Bảo Tàng Lịch Sử 1945',
                commentId: 1, // ID của comment trong EventComments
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
                commentId: 3, // ID của comment trong EventComments
                user: {
                    name: 'Huyền Nê',
                    avatar: 'https://i.pravatar.cc/150?img=5'
                },
                message: 'đã chia sẻ bình luận với bạn.',
                timestamp: new Date().toISOString(),
                isRead: false,
                commentPreview: 'Tuyệt vời quá! Mình rất thích sự kiện này.'
            },
            {
                id: 3,
                type: 'comment',
                eventId: 1,
                eventTitle: 'Bảo Tàng Lịch Sử 1945',
                commentId: 5,
                user: {
                    name: 'Minh Đức',
                    avatar: 'https://i.pravatar.cc/150?img=8'
                },
                message: 'đã chia sẻ khoảnh khắc với bạn.',
                timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // Yesterday
                isRead: true,
                commentPreview: 'Kỷ niệm đẹp!'
            },
            {
                id: 4,
                type: 'comment',
                eventId: 3,
                eventTitle: 'Kí Sự Họp Lớp',
                commentId: 7,
                user: {
                    name: 'Huyền Nê',
                    avatar: 'https://i.pravatar.cc/150?img=5'
                },
                message: 'đã chia sẻ bình luận với bạn.',
                timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // Yesterday
                isRead: false,
                commentPreview: 'Nhớ mãi khoảng thời gian ấy.'
            },
            {
                id: 5,
                type: 'comment',
                eventId: 2,
                eventTitle: 'Giải Cứu Thế Giới 2026',
                commentId: 2,
                user: {
                    name: 'Minh Đức',
                    avatar: 'https://i.pravatar.cc/150?img=8'
                },
                message: 'đã chia sẻ khoảnh khắc với bạn.',
                timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
                isRead: true,
                commentPreview: 'Sự kiện ý nghĩa!'
            },
            {
                id: 6,
                type: 'comment',
                eventId: 3,
                eventTitle: 'Kí Sự Họp Lớp',
                commentId: 11,
                user: {
                    name: 'Minh Đức',
                    avatar: 'https://i.pravatar.cc/150?img=8'
                },
                message: 'đã chia sẻ khoảnh khắc với bạn.',
                timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
                isRead: true,
                commentPreview: 'Thật tuyệt vời!'
            }
        ];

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
