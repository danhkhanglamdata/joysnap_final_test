import React, { createContext, useState, useEffect, useCallback, useRef } from 'react';
import { subscribeToNotifications, stopSubscription } from '../services/sseService';
import { getUnreadCount } from '../services/notificationService';

/**
 * NotificationContext - Quản lý thông báo
 *
 * Provides:
 * - notifications: Array of notification objects
 * - unreadCount: Number of unread notifications
 * - setUnreadCount: Function to update unread count
 * - refreshUnreadCount: Function to fetch latest count from API
 * - markAsRead: Function to mark notification as read
 * - markAllAsRead: Function to mark all as read
 * - addNotification: Function to add new notification
 */
export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const isInitialFetched = useRef(false);

    /**
     * Refresh unread count from API
     */
    const refreshUnreadCount = useCallback(async () => {
        const accessToken = localStorage.getItem('Joysnap_access_token');
        if (accessToken) {
            const count = await getUnreadCount();
            setUnreadCount(count);
        }
    }, []);

    /**
     * Initialize mock notifications for demo
     */
    const initializeMockNotifications = useCallback(() => {
        const mockNotifications = [
            {
                id: 1,
                type: 'comment',
                eventId: 1,
                eventTitle: 'Bảo Tàng Lịch Sử 1945',
                commentId: 1,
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
                commentId: 3,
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
                timestamp: new Date().toISOString(),
                isRead: false,
                commentPreview: 'Check-in cùng thần tượng! Nhớ mãi khoảng thời gian ấy.'
            }
        ];

        setNotifications(mockNotifications);
        const unread = mockNotifications.filter(n => !n.isRead).length;
        setUnreadCount(unread);
        localStorage.setItem('Joysnap_notifications', JSON.stringify(mockNotifications));
    }, []);

    // Load notifications from localStorage on mount
    useEffect(() => {
        const savedNotifications = localStorage.getItem('Joysnap_notifications');
        if (savedNotifications) {
            try {
                const notificationsData = JSON.parse(savedNotifications);

                // MIGRATION: Check if old data without commentId
                const needsMigration = notificationsData.some(n => !n.commentId);

                if (needsMigration) {
                    // console.log('NotificationContext - Migrating old notification data...');
                    // Clear old data and reinitialize
                    localStorage.removeItem('Joysnap_notifications');
                    initializeMockNotifications();
                } else {
                    setNotifications(notificationsData);

                    // Calculate unread count (local only)
                    const unread = notificationsData.filter(n => !n.isRead).length;
                    setUnreadCount(unread);
                }
            } catch (error) {
                console.error('Error parsing saved notifications:', error);
                localStorage.removeItem('Joysnap_notifications');
                // Initialize with mock data
                initializeMockNotifications();
            }
        } else {
            // Initialize with mock data on first load
            initializeMockNotifications();
        }
    }, [initializeMockNotifications]);

    // FETCH UNREAD COUNT EXACTLY ONCE ON APP START
    useEffect(() => {
        if (!isInitialFetched.current) {
            // console.log('NotificationContext - Fetching initial unread count...');
            refreshUnreadCount();
            isInitialFetched.current = true;
        }
    }, [refreshUnreadCount]);

    /**
     * Mark notification as read
     */
    const markAsRead = useCallback((notificationId) => {
        setNotifications(prev => {
            const updated = prev.map(notification => {
                if (notification.id === notificationId && !notification.isRead) {
                    return { ...notification, isRead: true };
                }
                return notification;
            });

            const unread = updated.filter(n => !n.isRead).length;
            setUnreadCount(unread);
            localStorage.setItem('Joysnap_notifications', JSON.stringify(updated));
            return updated;
        });
    }, []);

    /**
     * Mark all notifications as read
     */
    const markAllAsRead = useCallback(() => {
        setNotifications(prev => {
            const updated = prev.map(notification => ({
                ...notification,
                isRead: true
            }));
            setUnreadCount(0);
            localStorage.setItem('Joysnap_notifications', JSON.stringify(updated));
            return updated;
        });
    }, []);

    /**
     * Add new notification
     */
    const addNotification = useCallback((notification) => {
        const newNotification = {
            ...notification,
            id: Date.now(),
            timestamp: new Date().toISOString(),
            isRead: false
        };

        setNotifications(prev => {
            const updated = [newNotification, ...prev];
            setUnreadCount(updated.filter(n => !n.isRead).length);
            localStorage.setItem('Joysnap_notifications', JSON.stringify(updated));
            return updated;
        });
    }, []);

    const value = {
        notifications,
        unreadCount,
        setUnreadCount,
        refreshUnreadCount,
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
