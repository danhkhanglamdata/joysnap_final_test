import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DesktopEventCard from './DesktopEventCard';
import { getEvents, EVENT_TYPES, EVENT_TYPE_LABELS } from '../../services/eventService';
import { useNotifications } from '../../hooks/useNotifications';
import { subscribeToNotifications, stopSubscription } from '../../services/sseService';
import { Loader2, Heart, Users, Plane, Sparkles, Briefcase, PartyPopper, LayoutGrid } from 'lucide-react';

/**
 * DesktopHome - Desktop homepage showing event feed
 * Uses same getEvents() API as mobile HomeScreen
 * Data transform logic is identical to mobile HomeScreen.fetchEvents()
 */
const DesktopHome = ({ onEventClick }) => {
    const navigate = useNavigate();
    const { setUnreadCount, refreshUnreadCount } = useNotifications();

    // State declarations
    const [events, setEvents] = useState([]);
    const [isLoadingEvents, setIsLoadingEvents] = useState(true);
    const [selectedType, setSelectedType] = useState(EVENT_TYPES.ALL);

    // API Base URL for resolving relative image paths
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://84.247.147.193:8080';

    /**
     * Resolve image URL - handles relative paths from server
     */
    const resolveUrl = (url) => {
        if (!url) return null;
        if (url.startsWith('http') || url.startsWith('data:')) return url;
        // Prefix with API base URL if relative
        const cleanUrl = url.startsWith('/') ? url : `/${url}`;
        return `${API_BASE_URL}${cleanUrl}`;
    };

    // SSE Subscription for real-time updates (Only on Home)
    useEffect(() => {
        const accessToken = localStorage.getItem('Joysnap_access_token');
        if (accessToken) {
            // console.log('DesktopHome - Starting SSE subscription...');
            subscribeToNotifications((newCount) => {
                // Update directly using the count returned by SSE
                setUnreadCount(newCount);
            });
        }

        return () => {
            // console.log('DesktopHome - Stopping SSE subscription...');
            stopSubscription();
        };
    }, [setUnreadCount]);

    // Initial fetch of unread count is now handled centrally in NotificationProvider

    // Fetch events from API (same logic as mobile HomeScreen)
    useEffect(() => {
        const fetchEvents = async () => {
            setIsLoadingEvents(true);
            try {
                const response = await getEvents({
                    type: selectedType,
                    pageNum: 0,
                    pageSize: 100
                });

                // Transform API data to match DesktopEventCard format
                // (identical to mobile HomeScreen transform)
                const transformedEvents = response.items.map((item, index) => {
                    const dateObj = new Date(item.createdDate.replace(' ', 'T'));
                    const day = dateObj.getDate();
                    const month = dateObj.toLocaleDateString('vi-VN', { month: 'long' });

                    const isNewMonth = index === 0 ||
                        new Date(response.items[index - 1].createdDate.replace(' ', 'T')).getMonth() !== dateObj.getMonth();

                    return {
                        id: item.eventId,
                        title: item.name,
                        author: item.ownerName,
                        date: day.toString(),
                        month: month,
                        isNewMonth: isNewMonth,
                        image: resolveUrl(item.eventMedia),
                        images: item.eventMedia ? [resolveUrl(item.eventMedia)] : [],
                        comments: item.comments || 0,
                        participants: item.participants || 0,
                        privacy: item.isPrivate ? 'private' : 'public',
                        eventType: item.eventType,
                        category: EVENT_TYPE_LABELS[item.eventType] || item.eventType,
                        description: item.description,
                        active: false
                    };
                });

                setEvents(transformedEvents);
            } catch (error) {
                console.error('Failed to fetch events:', error);
                setEvents([]);
            } finally {
                setIsLoadingEvents(false);
            }
        };

        fetchEvents();
    }, [selectedType]);

    const handleEventClick = (evt) => {
        if (onEventClick) {
            onEventClick(evt);
        } else {
            navigate(`/event/${evt.id}`);
        }
    };

    // Category filter buttons - now just types as requested (no icons)
    const categories = [
        EVENT_TYPES.ALL,
        EVENT_TYPES.FAMILY,
        EVENT_TYPES.FRIENDS,
        EVENT_TYPES.WORK,
        EVENT_TYPES.TRAVEL,
        EVENT_TYPES.INDIVIDUAL,
        EVENT_TYPES.OTHER
    ];

    return (
        <div className="w-full">
            {/* Category Filter Bar */}
            <div className="flex gap-2 mb-12 overflow-x-auto pb-4 scrollbar-hide justify-center">
                {categories.map((type) => (
                    <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 ${selectedType === type
                            ? 'bg-[#ff5722] text-white shadow-md shadow-orange-500/20'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {EVENT_TYPE_LABELS[type] || type}
                    </button>
                ))}
            </div>

            {/* Event Feed */}
            {isLoadingEvents ? (
                <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                    <Loader2 className="w-8 h-8 animate-spin text-[#ff5722] mb-4" />
                    <p>Đang tải sự kiện...</p>
                </div>
            ) : events.length > 0 ? (
                <div className="max-w-3xl mx-auto space-y-6">
                    {events.map(event => (
                        <DesktopEventCard
                            key={event.id}
                            event={event}
                            onClick={handleEventClick}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                    <p>Không có sự kiện nào.</p>
                </div>
            )}
        </div>
    );
};

export default DesktopHome;
