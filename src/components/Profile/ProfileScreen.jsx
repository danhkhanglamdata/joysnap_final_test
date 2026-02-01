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
    // Use MOCK DATA
    const userEvents = MOCK_MY_EVENTS;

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
                <div className="flex items-center justify-between px-4 py-4">
                    <button
                        onClick={onBack}
                        className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all"
                    >
                        <ChevronLeft className="w-6 h-6 text-gray-900" />
                    </button>
                    <h1 className="text-lg font-bold text-gray-900">Trang Cá Nhân</h1>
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
                        <img
                            src={avatar}
                            alt="Profile"
                            className="w-full h-full rounded-full object-cover border-2 border-gray-200"
                        />
                        {/* Camera button overlay */}
                        <button
                            onClick={() => avatarInputRef.current?.click()}
                            className="absolute bottom-0 right-0 w-6 h-6 bg-[#ff5722] rounded-full flex items-center justify-center shadow-lg hover:bg-[#f4511e] transition-colors"
                        >
                            <Camera className="w-3 h-3 text-white" />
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
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 leading-tight">Danh Khang</h2>
                                <p className="text-gray-500 text-sm">@khanghehe</p>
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
// MOCK DATA: 10 Diverse Events
const MOCK_MY_EVENTS = [
    {
        id: 101,
        title: 'Lễ Thành Hôn: Minh & Lan',
        date: '20-12-2025',
        location: 'White Palace, TP.HCM',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
        participants: 156,
        description: 'Ngày chung đôi của chúng mình. Rất mong sự hiện diện của các bạn!'
    },
    {
        id: 102,
        title: 'Sinh Nhật Bé Bông 3 Tuổi',
        date: '15-11-2025',
        location: 'Joy Kids Center',
        image: 'https://images.unsplash.com/photo-1530103862676-de3c9da59af7?q=80&w=800&auto=format&fit=crop',
        participants: 42,
        description: 'Tiệc ngọt ấm cúng mừng Bông tròn 3 tuổi. Có chú hề bong bóng nha!'
    },
    {
        id: 103,
        title: 'Workshop: Gốm & Cafe',
        date: '05-11-2025',
        location: 'The Potter Studio',
        image: 'https://images.unsplash.com/photo-1565193566173-7a64c27876af?q=80&w=800&auto=format&fit=crop',
        participants: 18,
        description: 'Trải nghiệm tự tay làm gốm và thưởng thức cafe thư giãn cuối tuần.'
    },
    {
        id: 104,
        title: 'Company Trip: Amazing Đà Lạt',
        date: '20-10-2025',
        location: 'Đà Lạt, Lâm Đồng',
        image: 'https://images.unsplash.com/photo-1626015091642-cb3c9cc9c943?q=80&w=800&auto=format&fit=crop',
        participants: 85,
        description: 'Chuyến đi gắn kết tinh thần đồng đội. Săn mây, lử trại và BBQ.'
    },
    {
        id: 105,
        title: 'Họp Lớp C3 Niên Khóa 2010-2013',
        date: '02-09-2025',
        location: 'Trường THPT Chuyên',
        image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800&auto=format&fit=crop',
        participants: 60,
        description: '12 năm ra trường, chúng ta cùng nhau ôn lại kỷ niệm xưa.'
    },
    {
        id: 106,
        title: 'Đêm Nhạc Acoustic: Mùa Thu',
        date: '15-08-2025',
        location: 'Sky Bar Rooftop',
        image: 'https://images.unsplash.com/photo-1514525253440-b393452e8d03?q=80&w=800&auto=format&fit=crop',
        participants: 120,
        description: 'Thả mình vào những giai điệu nhẹ nhàng và ngắm nhìn thành phố về đêm.'
    },
    {
        id: 107,
        title: 'Chiến Dịch Mùa Hè Xanh',
        date: '10-07-2025',
        location: 'Bến Tre',
        image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=800&auto=format&fit=crop',
        participants: 200,
        description: 'Cùng chung tay xây dựng cầu đường và dạy học cho trẻ em nghèo.'
    },
    {
        id: 108,
        title: 'Camping: Hồ Trị An',
        date: '20-04-2025',
        location: 'Đồng Nai',
        image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?q=80&w=800&auto=format&fit=crop',
        participants: 25,
        description: 'Cuối tuần "đi trốn" khói bụi thành phố. Chèo SUP, nướng thịt.'
    },
    {
        id: 109,
        title: 'Grand Opening: Joy Coffee',
        date: '01-01-2025',
        location: 'Q.1, TP.HCM',
        image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop',
        participants: 300,
        description: 'Khai trương quán cafe mới toanh. Giảm giá 50% cho 100 khách đầu tiên.'
    },
    {
        id: 110,
        title: 'Tiệc Tất Niên 2024: Year End Party',
        date: '31-12-2024',
        location: 'Gem Center',
        image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop',
        participants: 500,
        description: 'Gala dinner tổng kết năm. Dresscode: Glamour & Gold.'
    }
];

const UserEventCard = ({ event, onClick }) => {
    const displayImage = event.images && event.images.length > 0 ? event.images[0] : event.image;
    const hasImage = !!displayImage;

    return (
        <div
            onClick={onClick}
            className="rounded-2xl overflow-hidden relative shadow-sm border border-gray-100 bg-white cursor-pointer hover:shadow-lg transition-all duration-300"
        >
            {/* Image Section - Height adjusted */}
            {hasImage && (
                <div className="relative w-full h-[140px] overflow-hidden">
                    <img
                        src={displayImage}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

                    {/* Date Badge Overlay */}
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg shadow-sm">
                        <span className="text-xs font-bold text-gray-900">{event.date}</span>
                    </div>
                </div>
            )}

            {/* Info Section */}
            <div className="px-4 py-3">
                {/* Title */}
                <h3 className="font-bold text-gray-900 text-base leading-snug line-clamp-1 mb-1">
                    {event.title}
                </h3>

                {/* Location */}
                <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#ff5722]"></span>
                    {event.location}
                </p>

                {/* Footer - Stats & Action */}
                <div className="flex items-center justify-between border-t border-gray-50 pt-3">
                    {/* Participants */}
                    <div className="flex items-center gap-1.5 text-gray-500 text-xs bg-gray-50 px-2 py-1 rounded-md">
                        <UsersIcon className="w-3.5 h-3.5" strokeWidth={2} />
                        <span className="font-medium">{event.participants} người tham gia</span>
                    </div>

                    {/* Action Icon */}
                    <button
                        className="w-8 h-8 rounded-full bg-orange-50 text-[#ff5722] flex items-center justify-center hover:bg-[#ff5722] hover:text-white transition-all"
                    >
                        <MessageCircle className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProfileScreen;
