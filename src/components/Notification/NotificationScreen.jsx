import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { useNotifications } from '../../hooks/useNotifications';
import TabBar from '../Common/TabBar';

/**
 * NotificationScreen - Màn hình thông báo
 *
 * Features:
 * - Hiển thị danh sách thông báo (comment/share)
 * - Nhóm theo thời gian: Hôm nay, Hôm qua, các ngày khác
 * - Badge cam bên trái cho thông báo chưa đọc
 * - Click vào thông báo → điều hướng đến EventComments
 * - Tự động đánh dấu đã đọc khi click
 * - Empty state khi không có thông báo
 * - TabBar luôn hiển thị
 */
const NotificationScreen = ({ onHomeClick, onCreateEvent, onScanClick }) => {
    const navigate = useNavigate();
    const { notifications, markAsRead } = useNotifications();

    // console.log('NotificationScreen - Rendered');

    /**
     * Handle back navigation
     */
    const handleBack = () => {
        navigate(-1);
    };

    /**
     * Handle notification click
     * - Mark as read
     * - Navigate directly to CommentDetailView via /comment/:commentId route
     */
    const handleNotificationClick = (notification) => {
        // console.log('NotificationScreen - Notification clicked:', notification);

        // Mark as read
        if (!notification.isRead) {
            markAsRead(notification.id);
        }

        // Navigate directly to comment detail screen
        // console.log('NotificationScreen - Navigating to /comment/' + notification.commentId);
        navigate(`/comment/${notification.commentId}`);
    };

    /**
     * Group notifications by time period
     * Returns: { today: [], yesterday: [], older: [] }
     */
    const groupNotificationsByTime = () => {
        const now = new Date();
        const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const yesterdayStart = new Date(todayStart);
        yesterdayStart.setDate(yesterdayStart.getDate() - 1);

        const groups = {
            today: [],
            yesterday: [],
            older: []
        };

        notifications.forEach(notification => {
            const notifDate = new Date(notification.timestamp);

            if (notifDate >= todayStart) {
                groups.today.push(notification);
            } else if (notifDate >= yesterdayStart) {
                groups.yesterday.push(notification);
            } else {
                groups.older.push(notification);
            }
        });

        return groups;
    };

    /**
     * Format date for older notifications
     */
    const formatDate = (timestamp) => {
        const date = new Date(timestamp);
        const day = date.getDate();
        const month = date.getMonth() + 1;
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    };

    /**
     * Group older notifications by date
     */
    const groupOlderByDate = (olderNotifications) => {
        const grouped = {};

        olderNotifications.forEach(notification => {
            const dateKey = formatDate(notification.timestamp);
            if (!grouped[dateKey]) {
                grouped[dateKey] = [];
            }
            grouped[dateKey].push(notification);
        });

        return grouped;
    };

    const groupedNotifications = groupNotificationsByTime();
    const olderGrouped = groupOlderByDate(groupedNotifications.older);

    // Check if there are any notifications
    const hasNotifications = notifications.length > 0;

    return (
        <div className="min-h-screen bg-white pb-24">
            {/* ============ HEADER ============ */}
            <div
                className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-gray-100"
                style={{ paddingTop: 'env(safe-area-inset-top)' }}
            >
                <div className="flex items-center justify-center px-4 py-4 relative">
                    {/* Back button - Absolute left */}
                    <button
                        onClick={handleBack}
                        className="absolute left-4 w-10 h-10 rounded-full bg-transparent flex items-center justify-center hover:bg-gray-100 transition-all"
                    >
                        <ChevronLeft className="w-6 h-6 text-gray-900" />
                    </button>

                    {/* Title - Center */}
                    <h1 className="text-base font-bold text-gray-900">Thông Báo</h1>
                </div>
            </div>

            {/* ============ CONTENT ============ */}
            <div className="px-4 py-4">
                {!hasNotifications ? (
                    // Empty State
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="w-32 h-32 mb-6 flex items-center justify-center">
                            <svg
                                viewBox="0 0 200 200"
                                className="w-full h-full text-gray-200"
                                fill="currentColor"
                            >
                                <circle cx="100" cy="100" r="80" opacity="0.2" />
                                <path
                                    d="M100 40c-22.1 0-40 17.9-40 40v20c0 11-9 20-20 20v10h120v-10c-11 0-20-9-20-20V80c0-22.1-17.9-40-40-40zm0-10c5.5 0 10 4.5 10 10s-4.5 10-10 10-10-4.5-10-10 4.5-10 10-10zm-20 120h40c0 11-9 20-20 20s-20-9-20-20z"
                                    opacity="0.3"
                                />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Chưa có thông báo
                        </h3>
                        <p className="text-sm text-gray-600 text-center">
                            Bạn sẽ nhận được thông báo khi có người<br />
                            chia sẻ khoảnh khắc với bạn
                        </p>
                    </div>
                ) : (
                    <>
                        {/* TODAY SECTION */}
                        {groupedNotifications.today.length > 0 && (
                            <div className="mb-6">
                                <h2 className="text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">
                                    Hôm nay
                                </h2>
                                <div className="space-y-2">
                                    {groupedNotifications.today.map(notification => (
                                        <NotificationItem
                                            key={notification.id}
                                            notification={notification}
                                            onClick={() => handleNotificationClick(notification)}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* YESTERDAY SECTION */}
                        {groupedNotifications.yesterday.length > 0 && (
                            <div className="mb-6">
                                <h2 className="text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">
                                    Hôm qua
                                </h2>
                                <div className="space-y-2">
                                    {groupedNotifications.yesterday.map(notification => (
                                        <NotificationItem
                                            key={notification.id}
                                            notification={notification}
                                            onClick={() => handleNotificationClick(notification)}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* OLDER SECTIONS - Grouped by date */}
                        {Object.keys(olderGrouped).length > 0 && (
                            <>
                                {Object.entries(olderGrouped).map(([date, notifs]) => (
                                    <div key={date} className="mb-6">
                                        <h2 className="text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">
                                            {date}
                                        </h2>
                                        <div className="space-y-2">
                                            {notifs.map(notification => (
                                                <NotificationItem
                                                    key={notification.id}
                                                    notification={notification}
                                                    onClick={() => handleNotificationClick(notification)}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </>
                        )}
                    </>
                )}
            </div>

            {/* ============ TAB BAR ============ */}
            <TabBar
                activeTab="notifications"
                onHomeClick={onHomeClick}
                onCreateEvent={onCreateEvent}
                onScanClick={onScanClick}
                onProfileClick={() => navigate('/profile')}
            />
        </div>
    );
};

/**
 * NotificationItem - Single notification card
 *
 * @param {Object} notification - Notification object
 * @param {Function} onClick - Click handler
 */
const NotificationItem = ({ notification, onClick }) => {
    const { user, message, eventTitle, commentPreview, isRead } = notification;

    return (
        <button
            onClick={onClick}
            className="w-full flex items-start gap-3 p-3 bg-white hover:bg-gray-50 transition-all rounded-xl border border-gray-100 relative"
        >
            {/* Unread Badge - Orange bar on left */}
            {!isRead && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#ff5722] rounded-l-xl" />
            )}

            {/* Avatar */}
            <div className="flex-shrink-0 ml-2">
                <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-12 h-12 rounded-full object-cover"
                />
            </div>

            {/* Content */}
            <div className="flex-1 text-left min-w-0">
                {/* User name and action */}
                <p className="text-sm text-gray-900 mb-1">
                    <span className="font-semibold">{user.name}</span>{' '}
                    <span className="text-gray-600">{message}</span>
                </p>

                {/* Event title */}
                <p className="text-xs text-gray-600 mb-1 line-clamp-1">
                    {eventTitle}
                </p>

                {/* Comment preview */}
                {commentPreview && (
                    <p className="text-xs text-gray-600 line-clamp-2 bg-gray-50 rounded-lg p-2 mt-2">
                        "{commentPreview}"
                    </p>
                )}

                {/* Timestamp */}
                <p className="text-xs text-gray-400 mt-2">
                    {formatTimestamp(notification.timestamp)}
                </p>
            </div>
        </button>
    );
};

/**
 * Format timestamp to relative time
 */
const formatTimestamp = (timestamp) => {
    const now = new Date();
    const date = new Date(timestamp);
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffMins < 1) return 'Vừa xong';
    if (diffMins < 60) return `${diffMins} phút trước`;
    if (diffHours < 24) return `${diffHours} giờ trước`;

    // For older dates, show date
    const day = date.getDate();
    const month = date.getMonth() + 1;
    return `${day}/${month}`;
};

export default NotificationScreen;
