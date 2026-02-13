import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TabBar from '../Common/TabBar';
import EventCard from './EventCard';
import { Bell, Image as ImageIcon, FileVideo, Loader2 } from 'lucide-react';
import { useNotifications } from '../../hooks/useNotifications';
import { subscribeToNotifications, stopSubscription } from '../../services/sseService';
import { useAuth } from '../../hooks/useAuth';
import { DEFAULT_AVATAR } from '../../contexts/AuthContext';
import { getUserInfo } from '../../services/authService';
import { getEvents, EVENT_TYPES, EVENT_TYPE_LABELS } from '../../services/eventService';
import LogoHeaderFinal from '../../assets/logo_header_final.png';

const HomeScreen = ({ onEventClick, onCreateEvent, onScanClick }) => {
    const navigate = useNavigate();
    const { unreadCount, setUnreadCount, refreshUnreadCount } = useNotifications();
    const { user } = useAuth();
    const [userInfo, setUserInfo] = useState(null);
    const [events, setEvents] = useState([]);
    const [selectedType, setSelectedType] = useState('ALL');
    const [isLoadingEvents, setIsLoadingEvents] = useState(false);

    // Fetch user info on mount
    useEffect(() => {
        const fetchUserInfo = async () => {
            try {
                const data = await getUserInfo();
                setUserInfo(data);
            } catch (error) {
                console.error('Failed to fetch user info:', error);
                // Fallback to user from AuthContext or localStorage
                const storedUser = localStorage.getItem('Joysnap_user');
                if (storedUser) {
                    setUserInfo(JSON.parse(storedUser));
                }
            }
        };

        fetchUserInfo();
    }, []); // Only run once on mount

    // SSE Subscription for real-time updates (Only on Home)
    useEffect(() => {
        const accessToken = localStorage.getItem('Joysnap_access_token');
        if (accessToken) {
            // console.log('HomeScreen - Starting SSE subscription...');
            subscribeToNotifications((newCount) => {
                // Update directly using the count returned by SSE
                setUnreadCount(newCount);
            });
        }

        return () => {
            // console.log('HomeScreen - Stopping SSE subscription...');
            stopSubscription();
        };
    }, [setUnreadCount]);

    // Fetch events when selectedType changes
    useEffect(() => {
        const fetchEvents = async () => {
            setIsLoadingEvents(true);
            try {
                const response = await getEvents({
                    type: selectedType,
                    pageNum: 0,
                    pageSize: 100 // Get more events for better UX
                });

                // Transform API data to match EventCard format
                const transformedEvents = response.items.map((item, index) => {
                    // Parse date from "2026-01-25 10:42" format
                    const dateObj = new Date(item.createdDate.replace(' ', 'T'));
                    const day = dateObj.getDate();
                    const month = dateObj.toLocaleDateString('vi-VN', { month: 'long' });

                    // Check if this is the first event of a new month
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
                        active: false // Will be set based on scroll position if needed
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

    // Get display name and avatar
    const displayName = userInfo
        ? `${userInfo.firstName || ''} ${userInfo.lastName || ''}`.trim() || userInfo.username
        : user?.name || 'User';

    const avatarUrl = userInfo?.avatarUrl || user?.avatar || DEFAULT_AVATAR;

    // Category buttons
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
        <div className="min-h-screen bg-white text-gray-900 pb-20 sm:pb-24 font-sans">
            {/* Header */}
            <div className="bg-white sticky top-0 z-40 px-4 sm:px-6 pb-4 sm:pb-6" style={{ paddingTop: 'max(1.5rem, calc(env(safe-area-inset-top) + 1.5rem))' }}>
                <div className="flex justify-between items-center mb-6 sm:mb-8">
                    <button onClick={() => window.location.reload()} className="focus:outline-none transition-transform active:scale-95 -ml-1">
                        <img src={LogoHeaderFinal} alt="Joysnap" className="h-10 sm:h-12 object-contain" />
                    </button>
                    <div className="flex items-center gap-3 sm:gap-4">
                        <button
                            onClick={() => navigate('/notifications')}
                            className="relative p-2 sm:p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                        >
                            <Bell className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
                            {/* Unread Badge */}
                            {unreadCount > 0 && (
                                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 bg-[#ff5722] rounded-full flex items-center justify-center">
                                    <span className="text-[9px] font-bold text-white">
                                        {unreadCount}
                                    </span>
                                </span>
                            )}
                        </button>
                    </div>
                </div>

                {/* Create Post Input */}
                <div className="flex items-center justify-between mt-2 mb-2">
                    <div className="flex items-center gap-3 sm:gap-4 flex-1">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 shadow-sm">
                            <img
                                src={avatarUrl}
                                alt={displayName}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.target.src = DEFAULT_AVATAR;
                                }}
                            />
                        </div>
                        <button
                            onClick={onCreateEvent}
                            className="flex-1 text-sm sm:text-base bg-transparent outline-none placeholder-gray-400 font-medium text-gray-600 text-left"
                        >
                            Tạo kỉ niệm cho bản thân nhé!
                        </button>
                    </div>
                    <div className="flex pl-1.5 sm:pl-2 gap-0.5">
                        <button className="text-[#ff5722] hover:bg-orange-50 p-1 sm:p-1.5 rounded-full transition-colors">
                            <ImageIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={2} />
                        </button>
                        <button className="text-[#ff5722] hover:bg-orange-50 p-1 sm:p-1.5 rounded-full transition-colors">
                            <FileVideo className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={2} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Categories */}
            <div className="px-4 sm:px-6 py-2 overflow-x-auto no-scrollbar flex gap-2 sm:gap-3 sticky top-[155px] sm:top-[165px] z-30 bg-white/95 backdrop-blur-sm pb-3 sm:pb-4 pt-2 sm:pt-3">
                {categories.map((type) => (
                    <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${selectedType === type
                            ? 'bg-[#ff5722] text-white shadow-lg shadow-orange-500/20 border border-transparent ring-1 ring-[#ff5722] ring-offset-2'
                            : 'bg-white border border-gray-200 text-gray-600 shadow-sm hover:border-gray-300'
                            }`}
                    >
                        {EVENT_TYPE_LABELS[type]}
                    </button>
                ))}
            </div>

            {/* Timeline Feed */}
            <div className="px-4 sm:px-6 mt-12 sm:mt-16 pb-32 sm:pb-40">
                {isLoadingEvents ? (
                    <div className="flex justify-center items-center py-20">
                        <Loader2 className="w-8 h-8 text-[#ff5722] animate-spin" />
                    </div>
                ) : events.length > 0 ? (
                    events.map((event, idx) => (
                        <EventCard key={event.id} event={event} index={idx} onEventClick={onEventClick} />
                    ))
                ) : (
                    <div className="text-center py-20">
                        <p className="text-gray-400 text-sm">Chưa có sự kiện nào</p>
                    </div>
                )}
            </div>

            <TabBar
                activeTab="home"
                onCreateEvent={onCreateEvent}
                onScanClick={onScanClick}
                onHomeClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                onProfileClick={() => navigate('/profile')}
            />
        </div>
    );
};

export default HomeScreen;
