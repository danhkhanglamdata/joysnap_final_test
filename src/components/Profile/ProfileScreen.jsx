import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Settings, Camera, MessageCircle, Users as UsersIcon } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { mockEvents } from '../../data';
import TabBar from '../Common/TabBar';

/**
 * ProfileScreen - Màn hình profile cá nhân
 * 
 * Features:
 * - Avatar upload (click to change)
 * - User info (name, username)
 * - Edit Profile button
 * - User's created events (EventCard without author)
 */
const ProfileScreen = ({ onBack, onHomeClick, onCreateEvent, onScanClick }) => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const avatarInputRef = useRef(null);

    // Avatar state (local + from user context)
    const [avatar, setAvatar] = useState(user?.avatar || 'https://i.pravatar.cc/150?img=12');

    // Filter events created by current user
    // TODO: Replace with API call to /api/users/{userId}/events
    const userEvents = mockEvents.filter(event => event.author === 'Danh Khang');

    /**
     * Handle avatar upload
     * Converts image to base64 and saves to localStorage
     */
    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert('Vui lòng chọn file ảnh');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('Ảnh quá lớn! Vui lòng chọn ảnh nhỏ hơn 5MB');
            return;
        }

        // Convert to base64 and preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setAvatar(reader.result);

            // Save to localStorage
            const updatedUser = { ...user, avatar: reader.result };
            localStorage.setItem('joysnap_user', JSON.stringify(updatedUser));
        };
        reader.readAsDataURL(file);
    };

    /**
     * Handle event card click
     * Navigate to EventDetailCompleted
     */
    const handleEventClick = (event) => {
        navigate('/event/completed', { state: { eventData: event } });
    };

    return (
        <div className="min-h-screen bg-white pb-24">
            {/* ============ HEADER ============ */}
            <div
                className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-gray-100"
                style={{ paddingTop: 'env(safe-area-inset-top)' }}
            >
                <div className="flex items-center justify-between px-4 py-3">
                    <button
                        onClick={onBack}
                        className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all"
                    >
                        <ChevronLeft className="w-6 h-6 text-gray-900" />
                    </button>
                    <h1 className="text-base font-bold text-gray-900">Trang Cá Nhân</h1>
                    <button
                        onClick={() => navigate('/settings')}
                        className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all"
                    >
                        <Settings className="w-5 h-5 text-gray-900" />
                    </button>
                </div>
            </div>

            {/* ============ PROFILE HEADER ============ */}
            <div className="px-4 py-6">
                {/* Horizontal layout: Avatar on left, Info on right */}
                <div className="flex items-start gap-4">
                    {/* Avatar with upload button */}
                    <div className="relative w-20 h-20 flex-shrink-0">
                        <img
                            src={avatar}
                            alt="Profile"
                            className="w-full h-full rounded-full object-cover border-2 border-gray-200"
                        />
                        {/* Camera button overlay */}
                        <button
                            onClick={() => avatarInputRef.current?.click()}
                            className="absolute bottom-0 right-0 w-8 h-8 bg-[#ff5722] rounded-full flex items-center justify-center shadow-lg hover:bg-[#f4511e] transition-colors"
                        >
                            <Camera className="w-4 h-4 text-white" />
                        </button>
                        {/* Hidden file input */}
                        <input
                            ref={avatarInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleAvatarChange}
                            className="hidden"
                        />
                    </div>

                    {/* User Info - Right side */}
                    <div className="flex-1 flex flex-col justify-center">
                        <h2 className="text-xl font-bold text-gray-900 mb-0.5">Danh Khang</h2>
                        <p className="text-gray-500 text-sm mb-3">@khanghehe</p>

                        {/* Edit Profile Button */}
                        <button
                            onClick={() => navigate('/profile/edit')}
                            className="self-start px-5 py-2 border-2 border-[#ff5722] text-[#ff5722] rounded-full font-semibold text-sm hover:bg-[#ff5722] hover:text-white transition-all"
                        >
                            Edit Profile
                        </button>
                    </div>
                </div>
            </div>

            {/* ============ USER EVENTS ============ */}
            <div className="px-4 mt-2">
                <h3 className="font-bold text-lg text-gray-900 mb-4">
                    Sự kiện của tôi ({userEvents.length})
                </h3>

                {/* Events Grid */}
                <div className="space-y-3">
                    {userEvents.length > 0 ? (
                        userEvents.map(event => (
                            <UserEventCard
                                key={event.id}
                                event={event}
                                onClick={() => handleEventClick(event)}
                            />
                        ))
                    ) : (
                        <div className="text-center py-12 flex flex-col items-center">
                            <p className="text-gray-400 mb-4">Bạn chưa tạo sự kiện nào</p>
                            <button
                                onClick={onCreateEvent}
                                className="px-6 py-2.5 bg-[#ff5722] hover:bg-[#f4511e] text-white text-sm font-bold rounded-full shadow-lg shadow-orange-500/20 active:scale-95 transition-all"
                            >
                                Tạo sự kiện ngay
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* ============ TAB BAR ============ */}
            <TabBar
                activeTab="profile"
                onHomeClick={onHomeClick}
                onCreateEvent={onCreateEvent}
                onScanClick={onScanClick}
                onProfileClick={() => { }} // Already on profile
            />
        </div>
    );
};

/**
 * UserEventCard - EventCard without author info
 * Reuses EventCard design but removes author section
 */
const UserEventCard = ({ event, onClick }) => {
    const displayImage = event.images && event.images.length > 0 ? event.images[0] : event.image;
    const hasImage = !!displayImage;

    return (
        <div
            onClick={onClick}
            className="rounded-2xl overflow-hidden relative shadow-sm border border-gray-800 bg-[#1c1c1e] cursor-pointer hover:shadow-lg transition-shadow"
        >
            {/* Image Section - Reduced from 160px to 100px */}
            {hasImage && (
                <div className="relative w-full h-[100px] overflow-hidden">
                    <img
                        src={displayImage}
                        alt={event.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                </div>
            )}

            {/* Info Section */}
            <div className="px-4 py-3">
                {/* Title */}
                <h3
                    className="font-bold text-white text-sm leading-snug line-clamp-1 text-ellipsis overflow-hidden break-words pr-1 mb-2"
                    style={{ transform: 'scale(1.08)', transformOrigin: 'left' }}
                >
                    {event.title}
                </h3>

                {/* Footer - Stats */}
                <div className="flex items-center justify-between">
                    {/* Participants */}
                    <div className="flex items-center gap-4 text-white/70 text-xs">
                        <div className="flex items-center gap-1.5">
                            <UsersIcon className="w-3.5 h-3.5" strokeWidth={2} />
                            <span className="font-medium">+{event.participants || 12} người</span>
                        </div>
                    </div>

                    {/* Comment Button */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onClick();
                        }}
                        className="w-9 h-9 bg-[#ff5722] hover:bg-[#f4511e] rounded-full flex items-center justify-center transition-colors shadow-lg shadow-orange-500/30"
                    >
                        <MessageCircle className="w-4 h-4 text-white" strokeWidth={2} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProfileScreen;
