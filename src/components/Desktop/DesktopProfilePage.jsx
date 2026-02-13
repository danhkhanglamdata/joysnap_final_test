import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Camera, MessageCircle, Plus } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useUI } from '../../hooks/useUI';
import { getMyEvents } from '../../services/eventService';
import DesktopNavbar from './DesktopNavbar';
import DesktopCreateEventModal from './DesktopCreateEventModal';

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

    // Avatar state
    const [avatar, setAvatar] = useState(user?.avatar || '/logo/default-avatar.png');

    // Modal state for Create Event
    const [showCreateModal, setShowCreateModal] = useState(false);

    // Events from API
    const [myEvents, setMyEvents] = useState([]);
    const [isLoadingEvents, setIsLoadingEvents] = useState(true);

    // Fetch user's events from API
    useEffect(() => {
        const fetchMyEvents = async () => {
            try {
                const response = await getMyEvents();
                if (response.success) {
                    setMyEvents(response.events || []);
                }
            } catch (error) {
                console.error('Failed to fetch my events:', error);
            } finally {
                setIsLoadingEvents(false);
            }
        };
        fetchMyEvents();
    }, []);

    // ✅ COPY LOGIC từ Mobile: Avatar upload handler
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
        <div className="min-h-screen bg-[#faf9f9]">
            <DesktopNavbar />

            <main className="max-w-7xl mx-auto px-8 py-8">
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

                    {/* RIGHT CONTENT - Events Grid */}
                    <div className="col-span-8">
                        <div className="flex items-center justify-between mb-6">
                            <h1 className="text-2xl font-bold text-gray-900">Sự kiện của tôi</h1>
                            <button
                                onClick={() => setShowCreateModal(true)}
                                className="px-5 py-2.5 bg-[#ff5722] hover:bg-[#f4511e] text-white rounded-xl font-semibold flex items-center gap-2 transition-all active:scale-95 shadow-sm"
                            >
                                <Plus className="w-5 h-5" />
                                Tạo sự kiện mới
                            </button>
                        </div>

                        {/* Events Grid */}
                        {isLoadingEvents ? (
                            <div className="text-center py-20">
                                <div className="w-8 h-8 border-2 border-[#ff5722] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                <p className="text-gray-400">Đang tải sự kiện...</p>
                            </div>
                        ) : myEvents.length > 0 ? (
                            <div className="grid grid-cols-2 gap-5">
                                {myEvents.map(event => (
                                    <DesktopUserEventCard
                                        key={event.eventId || event.id}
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
                                    <p className="text-gray-500 mb-6">Bạn chưa tạo sự kiện nào</p>
                                    <button
                                        onClick={() => setShowCreateModal(true)}
                                        className="px-6 py-3 bg-[#ff5722] hover:bg-[#f4511e] text-white font-bold rounded-xl shadow-lg shadow-orange-500/20 active:scale-95 transition-all"
                                    >
                                        Tạo sự kiện ngay
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Create Event Modal */}
            {showCreateModal && (
                <DesktopCreateEventModal
                    isOpen={showCreateModal}
                    onClose={() => setShowCreateModal(false)}
                />
            )}
        </div>
    );
};


/**
 * DesktopUserEventCard - Desktop version adapted from Mobile
 * Larger card with hover effects
 */
const DesktopUserEventCard = ({ event, onClick }) => {
    const displayImage = event.images && event.images.length > 0 ? event.images[0] : event.image;
    const hasImage = !!displayImage;

    return (
        <div
            onClick={onClick}
            className="rounded-2xl overflow-hidden relative shadow-sm bg-[#1c1c1e] cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
            {/* Image Section */}
            {hasImage && (
                <div className="relative w-full h-[180px] overflow-hidden">
                    <img
                        src={displayImage}
                        alt={event.title}
                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>
            )}

            <div className="px-5 py-4">
                {/* Title */}
                <h3 className="font-bold text-white text-lg leading-snug line-clamp-2 mb-3">
                    {event.title}
                </h3>

                {/* Footer */}
                <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold text-gray-400">
                        +{event.participants} người tham gia
                    </div>

                    <button className="px-4 py-2 rounded-full bg-[#ff5722] text-white text-sm font-bold flex items-center gap-2 shadow-lg shadow-orange-500/30 hover:bg-[#f4511e] transition-all active:scale-95">
                        <MessageCircle className="w-4 h-4" fill="currentColor" />
                        {event.comments || 0}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DesktopProfilePage;
