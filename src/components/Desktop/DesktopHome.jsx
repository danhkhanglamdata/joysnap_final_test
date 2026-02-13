import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DesktopEventCard from './DesktopEventCard';
import { getEvents, EVENT_TYPES, EVENT_TYPE_LABELS } from '../../services/eventService';
import { Loader2 } from 'lucide-react';

/**
 * DesktopHome - Desktop homepage showing event feed
 * Uses same getEvents() API as mobile HomeScreen
 * Data transform logic is identical to mobile HomeScreen.fetchEvents()
 */
const DesktopHome = ({ onEventClick }) => {
    const navigate = useNavigate();
    const [events, setEvents] = useState([]);
    const [selectedType, setSelectedType] = useState('ALL');
    const [isLoadingEvents, setIsLoadingEvents] = useState(true);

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
                        image: item.eventMedia,
                        images: item.eventMedia ? [item.eventMedia] : [],
                        comments: item.comments || 0,
                        participants: item.participants || 0,
                        isPrivate: item.isPrivate,
                        eventType: item.eventType,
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

    // Category filter buttons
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
            <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
                {categories.map((type) => (
                    <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 ${selectedType === type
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
