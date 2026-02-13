import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Camera, MessageCircle, Plus } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useUI } from '../../hooks/useUI';
import { DEFAULT_AVATAR } from '../../contexts/AuthContext';
import { getMyEvents } from '../../services/eventService';
import DesktopNavbar from './DesktopNavbar';
import DesktopCreateEventModal from './DesktopCreateEventModal';
import DesktopEventCard from './DesktopEventCard';

/**
 * DesktopProfilePage - Desktop version of ProfileScreen
 * Adapted from Mobile ProfileScreen.jsx
 * 
 * Features:
 * - 2-column layout (Profile info left, Events right)
 * - Avatar upload with validation
 * - User info with edit/settings buttons
 * - Grid layout for events (2 columns)
 */
const DesktopProfilePage = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showToast } = useUI();
    const avatarInputRef = useRef(null);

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

    // Avatar state
    const [avatar, setAvatar] = useState(resolveUrl(user?.avatarUrl || user?.avatar) || DEFAULT_AVATAR);

    // Sync avatar when user context updates
    useEffect(() => {
        if (user) {
            setAvatar(resolveUrl(user.avatarUrl || user.avatar) || DEFAULT_AVATAR);
        }
    }, [user]);

    // Events from API
    const [myEvents, setMyEvents] = useState([]);
    const [isLoadingEvents, setIsLoadingEvents] = useState(true);

    // Fetch user's events from API
    const fetchMyEvents = async () => {
        setIsLoadingEvents(true);
        try {
            const response = await getMyEvents(0, 50); // Fetch first 50
            if (response.success && response.items) {
                // Transform API data to match List format (same as home feed)
                const transformedEvents = response.items.map((item, index) => {
                    const dateObj = new Date(item.createdDate.replace(' ', 'T'));
                    const day = dateObj.getDate();
                    const month = dateObj.toLocaleDateString('vi-VN', { month: 'long' });

                    const isNewMonth = index === 0 ||
                        new Date(response.items[index - 1].createdDate.replace(' ', 'T')).getMonth() !== dateObj.getMonth();

                    return {
                        id: item.eventId,
                        title: item.name,
                        author: item.ownerName || user?.firstName || 'Tôi',
                        date: day.toString(),
                        month: month,
                        isNewMonth: isNewMonth,
                        image: resolveUrl(item.eventMedia),
                        participants: item.participants || 0,
                        comments: item.comments || 0,
                        privacy: item.isPrivate ? 'private' : 'public',
                        eventType: item.eventType,
                        description: item.description
                    };
                });
                setMyEvents(transformedEvents);
            }
        } catch (error) {
            console.error('Failed to fetch my events:', error);
        } finally {
            setIsLoadingEvents(false);
        }
    };

    useEffect(() => {
        fetchMyEvents();
    }, []);

    // Refresh when page becomes visible or focused (to catch newly created events)
    useEffect(() => {
        const handleFocus = () => fetchMyEvents();
        window.addEventListener('focus', handleFocus);
        return () => window.removeEventListener('focus', handleFocus);
    }, []);

    // COPY LOGIC từ Mobile: Avatar upload handler
    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            showToast('Vui lòng chọn file ảnh', 'error');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            showToast('Ảnh quá lớn! Vui lòng chọn ảnh nhỏ hơn 5MB', 'error');
            return;
        }

        // Convert to base64 and preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setAvatar(reader.result);

            // Save to localStorage
            const updatedUser = { ...user, avatar: reader.result };
            localStorage.setItem('Joysnap_user', JSON.stringify(updatedUser));
        };
        reader.readAsDataURL(file);
    };

    // Navigate to MY event detail (host view)
    const handleEventClick = (event) => {
        navigate(`/event/my/${event.id}`, { state: { event } });
    };

    return (
        <div className="w-full">
            <div className="grid grid-cols-12 gap-8">
                {/* LEFT SIDEBAR - Profile Card */}
                <aside className="col-span-4">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sticky top-24">
                        {/* Avatar Section */}
                        <div className="flex flex-col items-center mb-6">
                            <div className="relative w-32 h-32 mb-4">
                                <img
                                    src={avatar}
                                    alt="Profile"
                                    className="w-full h-full rounded-full object-cover border-4 border-gray-100"
                                    onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                                />
                                {/* Camera button overlay */}
                                <button
                                    onClick={() => avatarInputRef.current?.click()}
                                    className="absolute bottom-2 right-2 w-10 h-10 bg-[#ff5722] rounded-full flex items-center justify-center shadow-lg hover:bg-[#f4511e] transition-all active:scale-95"
                                >
                                    <Camera className="w-5 h-5 text-white" />
                                </button>
                                <input
                                    ref={avatarInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleAvatarChange}
                                    className="hidden"
                                />
                            </div>

                            {/* User Info */}
                            <h2 className="text-2xl font-bold text-gray-900 mb-1">{user?.firstName || user?.name || 'User'} {user?.lastName || ''}</h2>
                            <p className="text-gray-500 text-sm mb-6">@{user?.username || 'user'}</p>

                            {/* Action Buttons */}
                            <div className="flex gap-3 w-full">
                                <button
                                    onClick={() => navigate('/profile/edit')}
                                    className="flex-1 px-4 py-2.5 bg-[#ff5722] hover:bg-[#f4511e] text-white rounded-xl font-semibold transition-all active:scale-95 shadow-sm"
                                >
                                    Chỉnh Sửa
                                </button>
                                <button
                                    onClick={() => navigate('/settings')}
                                    className="px-4 py-2.5 border border-gray-200 hover:bg-gray-50 rounded-xl transition-all active:scale-95"
                                >
                                    <Settings className="w-5 h-5 text-gray-600" />
                                </button>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* RIGHT CONTENT - Events List */}
                <div className="col-span-8">
                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900">Sự kiện của tôi</h2>
                        <button
                            onClick={() => navigate('/event/create')}
                            className="px-5 py-2.5 bg-[#ff5722] hover:bg-[#f4511e] text-white rounded-xl font-semibold flex items-center gap-2 transition-all active:scale-95 shadow-sm"
                        >
                            <Plus className="w-5 h-5" />
                            Tạo sự kiện mới
                        </button>
                    </div>

                    {isLoadingEvents ? (
                        <div className="text-center py-20">
                            <div className="w-8 h-8 border-2 border-[#ff5722] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                            <p className="text-gray-400">Đang tải sự kiện...</p>
                        </div>
                    ) : myEvents.length > 0 ? (
                        <div className="space-y-6">
                            {myEvents.map(event => (
                                <DesktopEventCard
                                    key={event.id}
                                    event={event}
                                    onClick={() => handleEventClick(event)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                            <div className="flex flex-col items-center">
                                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                    <MessageCircle className="w-8 h-8 text-gray-400" />
                                </div>
                                <p className="text-gray-500">Bạn chưa tạo sự kiện nào</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};



export default DesktopProfilePage;
