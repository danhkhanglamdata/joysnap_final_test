import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Settings, Camera, MessageCircle, Users as UsersIcon, Loader2 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { getMyEvents, uploadMedia } from '../../services/eventService';
import { updateAvatar } from '../../services/authService';
import TabBar from '../Common/TabBar';
import { DEFAULT_AVATAR } from '../../contexts/AuthContext';
import AlertModal from '../Common/AlertModal';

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
    const { user, updateUserProfile } = useAuth();
    const avatarInputRef = useRef(null);

    // API Base URL for resolving relative image paths
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://84.247.147.193:8080';

    /**
     * Resolve image URL - handles relative paths from server
     */
    const resolveUrl = (url) => {
        if (!url) return DEFAULT_AVATAR;
        if (url.startsWith('http') || url.startsWith('data:')) return url;
        // Prefix with API base URL if relative
        const cleanUrl = url.startsWith('/') ? url : `/${url}`;
        return `${API_BASE_URL}${cleanUrl}`;
    };

    // Avatar state (local + from user context)
    const [avatar, setAvatar] = useState(
        resolveUrl(user?.avatarUrl || user?.avatar)
    );

    // Sync local avatar state with user context changes
    useEffect(() => {
        if (user) {
            setAvatar(resolveUrl(user.avatarUrl || user.avatar));
        }
    }, [user]);

    // Events state
    const [userEvents, setUserEvents] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isAvatarUpdating, setIsAvatarUpdating] = useState(false);
    const [error, setError] = useState(null);
    const [alertConfig, setAlertConfig] = useState({
        isOpen: false,
        type: 'info',
        title: '',
        message: ''
    });

    // Fetch user's events
    useEffect(() => {
        const fetchMyEvents = async () => {
            try {
                setIsLoading(true);
                const response = await getMyEvents(0, 100); // Get first 100 events

                if (response.success) {
                    // Transform API data to match UI format
                    const transformedEvents = response.items.map(item => ({
                        id: item.eventId,
                        title: item.name,
                        description: item.description,
                        date: item.createdDate,
                        image: item.eventMedia || null,
                        participants: item.participants || 0,
                        comments: item.comments || 0,
                        isPrivate: item.isPrivate,
                        eventType: item.eventType
                    }));
                    setUserEvents(transformedEvents);
                }
            } catch (err) {
                console.error('Failed to fetch my events:', err);
                setError('Không thể tải danh sách sự kiện');
            } finally {
                setIsLoading(false);
            }
        };

        fetchMyEvents();
    }, []);

    /**
     * Handle avatar upload
     * Converts image to base64 and saves to localStorage
     */
    const handleAvatarChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            setAlertConfig({
                isOpen: true,
                type: 'warning',
                title: '',
                message: 'Vui lòng chọn file ảnh hợp lệ'
            });
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            setAlertConfig({
                isOpen: true,
                type: 'warning',
                title: 'Ảnh quá lớn',
                message: 'Vui lòng chọn ảnh nhỏ hơn 5MB'
            });
            return;
        }

        try {
            // Show preview immediately
            const reader = new FileReader();
            reader.onloadend = () => setAvatar(reader.result);
            reader.readAsDataURL(file);

            setIsAvatarUpdating(true);

            // 1. Upload media to get ID
            const uploadResponse = await uploadMedia([file]);

            if (uploadResponse.success && uploadResponse.media?.length > 0) {
                const mediaItem = uploadResponse.media[0];
                const mediaId = mediaItem.id;
                const uploadedUrl = resolveUrl(mediaItem.url);

                // 2. Update user avatar via API
                const result = await updateAvatar(mediaId);
                const finalUrl = resolveUrl(result.avatarUrl || result.avatar || mediaItem.url);

                // 3. Update AuthContext & localStorage
                updateUserProfile({
                    avatar: finalUrl,
                    avatarUrl: finalUrl
                });

                // Ensure local state is updated even if effect is delayed
                setAvatar(finalUrl);

                // No alert - silent success for better UX
            } else {
                throw new Error('Upload failed');
            }
        } catch (error) {
            console.error('Failed to change avatar:', error);
            // Only alert on failure using AlertModal
            setAlertConfig({
                isOpen: true,
                type: 'error',
                title: 'Lỗi cập nhật',
                message: 'Không thể cập nhật ảnh đại diện. Vui lòng thử lại!'
            });
        } finally {
            setIsAvatarUpdating(false);
        }
    };

    /**
     * Handle event card click
     * Navigate to EventDetailCompleted with eventId
     */
    const handleEventClick = (event) => {
        const eventId = event.eventId || event.id;
        navigate(`/event/${eventId}/completed`);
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
            <div className="px-4 py-4">
                {/* Horizontal layout: Avatar on left, Info on right */}
                <div className="flex items-center gap-4">
                    {/* Avatar with upload button */}
                    <div className="relative w-16 h-16 flex-shrink-0">
                        <div className={`relative w-full h-full rounded-full overflow-hidden border-2 border-gray-200 ${isAvatarUpdating ? 'opacity-50' : ''}`}>
                            <img
                                src={avatar || DEFAULT_AVATAR}
                                alt="Profile"
                                className="w-full h-full object-cover"
                                onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                            />
                            {isAvatarUpdating && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                                    <Loader2 className="w-6 h-6 text-[#ff5722] animate-spin" />
                                </div>
                            )}
                        </div>
                        {/* Camera button overlay */}
                        {!isAvatarUpdating && (
                            <button
                                onClick={() => avatarInputRef.current?.click()}
                                className="absolute bottom-0 right-0 w-6 h-6 bg-[#ff5722] rounded-full flex items-center justify-center shadow-lg hover:bg-[#f4511e] transition-colors z-10"
                            >
                                <Camera className="w-3 h-3 text-white" />
                            </button>
                        )}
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
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 leading-tight">
                                    {user?.firstName && user?.lastName
                                        ? `${user.firstName} ${user.lastName}`
                                        : user?.username || 'User'}
                                </h2>
                                <p className="text-gray-600 text-sm">@{user?.username || 'username'}</p>
                            </div>

                            {/* Edit Profile Button - Compact Version */}
                            <button
                                onClick={() => navigate('/profile/edit')}
                                className="px-4 py-1.5 border border-[#ff5722] text-[#ff5722] rounded-full font-bold text-xs hover:bg-[#ff5722] hover:text-white transition-all shadow-sm"
                            >
                                Chỉnh Sửa
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* ============ USER EVENTS ============ */}
            <div className="px-4 mt-2">
                <h3 className="font-bold text-lg text-gray-900 mb-4">
                    Sự kiện của tôi
                </h3>

                {/* Events Grid */}
                <div className="space-y-3">
                    {isLoading ? (
                        <div className="text-center py-12">
                            <p className="text-gray-400">Đang tải...</p>
                        </div>
                    ) : error ? (
                        <div className="text-center py-12">
                            <p className="text-red-500">{error}</p>
                        </div>
                    ) : userEvents.length > 0 ? (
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

            {/* ============ ALERT MODAL ============ */}
            <AlertModal
                isOpen={alertConfig.isOpen}
                type={alertConfig.type}
                title={alertConfig.title}
                message={alertConfig.message}
                onClose={() => setAlertConfig(prev => ({ ...prev, isOpen: false }))}
            />
        </div>
    );
};

/**
 * UserEventCard - EventCard without author info
 * Reuses EventCard design but removes author section
 */
// MOCK DATA: 10 Diverse Events
const MOCK_MY_EVENTS = [
    {
        id: 101,
        title: 'Lễ Thành Hôn: Minh & Lan',
        date: '20-12-2025',
        location: 'White Palace, TP.HCM',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
        participants: 156,
        comments: 42,
        description: 'Ngày chung đôi của chúng mình. Rất mong sự hiện diện của các bạn!'
    },
    {
        id: 102,
        title: 'Sinh Nhật Bé Bông 3 Tuổi',
        date: '15-11-2025',
        location: 'Joy Kids Center',
        image: 'https://images.unsplash.com/photo-1530103862676-de3c9da59af7?q=80&w=800&auto=format&fit=crop',
        participants: 42,
        comments: 18,
        description: 'Tiệc ngọt ấm cúng mừng Bông tròn 3 tuổi. Có chú hề bong bóng nha!'
    },
    {
        id: 103,
        title: 'Workshop: Gốm & Cafe',
        date: '05-11-2025',
        location: 'The Potter Studio',
        image: 'https://images.unsplash.com/photo-1565193566173-7a64c27876af?q=80&w=800&auto=format&fit=crop',
        participants: 18,
        comments: 5,
        description: 'Trải nghiệm tự tay làm gốm và thưởng thức cafe thư giãn cuối tuần.'
    },
    {
        id: 104,
        title: 'Company Trip: Amazing Đà Lạt',
        date: '20-10-2025',
        location: 'Đà Lạt, Lâm Đồng',
        image: 'https://images.unsplash.com/photo-1626015091642-cb3c9cc9c943?q=80&w=800&auto=format&fit=crop',
        participants: 85,
        comments: 27,
        description: 'Chuyến đi gắn kết tinh thần đồng đội. Săn mây, lử trại và BBQ.'
    },
    {
        id: 105,
        title: 'Họp Lớp C3 Niên Khóa 2010-2013',
        date: '02-09-2025',
        location: 'Trường THPT Chuyên',
        image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800&auto=format&fit=crop',
        participants: 60,
        comments: 35,
        description: '12 năm ra trường, chúng ta cùng nhau ôn lại kỷ niệm xưa.'
    },
    {
        id: 106,
        title: 'Đêm Nhạc Acoustic: Mùa Thu',
        date: '15-08-2025',
        location: 'Sky Bar Rooftop',
        image: 'https://images.unsplash.com/photo-1514525253440-b393452e8d03?q=80&w=800&auto=format&fit=crop',
        participants: 120,
        comments: 38,
        description: 'Thả mình vào những giai điệu nhẹ nhàng và ngắm nhìn thành phố về đêm.'
    },
    {
        id: 107,
        title: 'Chiến Dịch Mùa Hè Xanh',
        date: '10-07-2025',
        location: 'Bến Tre',
        image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=800&auto=format&fit=crop',
        participants: 200,
        comments: 50,
        description: 'Cùng chung tay xây dựng cầu đường và dạy học cho trẻ em nghèo.'
    },
    {
        id: 108,
        title: 'Camping: Hồ Trị An',
        date: '20-04-2025',
        location: 'Đồng Nai',
        image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?q=80&w=800&auto=format&fit=crop',
        participants: 25,
        comments: 8,
        description: 'Cuối tuần "đi trốn" khói bụi thành phố. Chèo SUP, nướng thịt.'
    },
    {
        id: 109,
        title: 'Grand Opening: Joy Coffee',
        date: '01-01-2025',
        location: 'Q.1, TP.HCM',
        image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop',
        participants: 300,
        comments: 65,
        description: 'Khai trương quán cafe mới toanh. Giảm giá 50% cho 100 khách đầu tiên.'
    },
    {
        id: 110,
        title: 'Tiệc Tất Niên 2024: Year End Party',
        date: '31-12-2024',
        location: 'Gem Center',
        image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop',
        participants: 500,
        comments: 88,
        description: 'Gala dinner tổng kết năm. Dresscode: Glamour & Gold.'
    }
];

const UserEventCard = ({ event, onClick }) => {
    const displayImage = event.images && event.images.length > 0 ? event.images[0] : event.image;
    const hasImage = !!displayImage;

    return (
        <div
            onClick={onClick}
            className="rounded-2xl sm:rounded-3xl overflow-hidden relative shadow-sm bg-[#1c1c1e] cursor-pointer hover:shadow-lg transition-shadow"
        >
            {/* Image Section - Height adjusted */}
            {hasImage && (
                <div className="relative w-full h-[120px] overflow-hidden">
                    <img
                        src={displayImage}
                        alt={event.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                </div>
            )}

            <div className="px-4 py-2.5">
                {/* Title */}
                <h3 className="font-bold text-white text-base sm:text-lg leading-snug line-clamp-2 overflow-hidden mb-2.5">
                    {event.title}
                </h3>

                {/* Footer - Stats & Action */}
                <div className="flex items-center justify-between">
                    {/* Participants - Text only, no icon */}
                    <div className="text-xs font-semibold text-gray-600">
                        +{event.participants} người tham gia
                    </div>

                    {/* Chat Button - Smaller with comment count */}
                    <button className="px-3 py-1.5 rounded-full bg-[#ff5722] text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-orange-500/30 hover:bg-[#f4511e] transition-all">
                        <MessageCircle className="w-3.5 h-3.5" fill="currentColor" /> {event.comments || 0}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProfileScreen;
