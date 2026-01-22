import React from 'react';
import { useNavigate } from 'react-router-dom';
import TabBar from './TabBar';
import EventCard from './EventCard';
import { Bell, Image as ImageIcon, FileVideo } from 'lucide-react';
import { useNotifications } from '../hooks/useNotifications';

const HomeScreen = ({ onEventClick, onCreateEvent, onScanClick }) => {
    const navigate = useNavigate();
    const { unreadCount } = useNotifications();
    // Mock Data with various image sizes
    const events = [
        {
            id: 1,
            date: '12',
            month: 'Nov',
            isNewMonth: true,
            title: 'Bảo Tàng Lịch Sử 1945',
            images: [
                // Portrait - 1080x1350 (4:5)
                'https://images.unsplash.com/photo-1599553535973-776472b53641?q=80&w=1080&h=1350&auto=format&fit=crop',
                // Landscape - 1920x1080 (16:9)
                'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?q=80&w=1920&h=1080&auto=format&fit=crop',
                // Square - 1080x1080 (1:1)
                'https://images.unsplash.com/photo-1465101162946-4377e57745c3?q=80&w=1080&h=1080&auto=format&fit=crop'
            ],
            image: 'https://images.unsplash.com/photo-1599553535973-776472b53641?q=80&w=1080&h=1350&auto=format&fit=crop',
            author: 'Danh Khang',
            active: false
        },
        {
            id: 2,
            date: '23',
            month: 'Nov',
            isNewMonth: false,
            title: 'Giải Cứu Thế Giới 2026',
            images: [
                // Portrait
                'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1080&h=1350&auto=format&fit=crop',
                // Landscape
                'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1920&h=1080&auto=format&fit=crop',
                // Square
                'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1080&h=1080&auto=format&fit=crop',
                // Vertical panorama - 1080x1920 (9:16)
                'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1080&h=1920&auto=format&fit=crop',
                // Wide panorama - 2400x1080 (21:9)
                'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2400&h=1080&auto=format&fit=crop'
            ],
            image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1080&h=1350&auto=format&fit=crop',
            author: 'Danh Khang',
            active: false
        },
        {
            id: 3,
            date: '28',
            month: 'Nov',
            isNewMonth: false,
            title: 'Kí Sự Họp Lớp - Kỷ niệm 10 năm ngày ra trường của tập thể lớp 12A3 siêu quậy và đáng nhớ nhất hệ mặt trời',
            images: [
                // Portrait
                'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1080&h=1350&auto=format&fit=crop',
                // Landscape
                'https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=1920&h=1080&auto=format&fit=crop',
                // Square
                'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1080&h=1080&auto=format&fit=crop',
                // Portrait
                'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1080&h=1350&auto=format&fit=crop',
                // Landscape
                'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1920&h=1080&auto=format&fit=crop',
                // Wide
                'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2400&h=1080&auto=format&fit=crop'
            ],
            image: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1080&h=1350&auto=format&fit=crop',
            author: 'Lớp 12A3',
            active: false
        },
        {
            id: 4,
            date: '29',
            month: 'Nov',
            isNewMonth: false,
            title: 'Hội Yêu Rau Xanh',
            images: [
                'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1080&h=1350&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1599553535973-776472b53641?q=80&w=1920&h=1080&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1080&h=1080&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=1080&h=1350&auto=format&fit=crop'
            ],
            image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1080&h=1350&auto=format&fit=crop',
            author: 'Team Green',
            active: false
        },
        {
            id: 5,
            date: '01',
            month: 'Dec',
            isNewMonth: true,
            title: 'Lễ Hội Mùa Thu',
            images: [
                'https://images.unsplash.com/photo-1507608869274-2c3301a1e89b?q=80&w=1080&h=1350&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1920&h=1080&auto=format&fit=crop'
            ],
            image: 'https://images.unsplash.com/photo-1507608869274-2c3301a1e89b?q=80&w=1080&h=1350&auto=format&fit=crop',
            author: 'Ban Tổ Chức',
            active: false
        },
        {
            id: 6,
            date: '05',
            month: 'Dec',
            isNewMonth: false,
            title: 'Workshop Nhiếp Ảnh',
            images: [
                'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=1080&h=1350&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1495121553079-4c61bcce1894?q=80&w=1920&h=1080&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=1080&h=1080&auto=format&fit=crop'
            ],
            image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=1080&h=1350&auto=format&fit=crop',
            author: 'Photo Club',
            active: false
        },
        {
            id: 7,
            date: '10',
            month: 'Dec',
            isNewMonth: false,
            title: 'Trại Hè Sáng Tạo 2026',
            images: [
                'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=1080&h=1350&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1920&h=1080&auto=format&fit=crop'
            ],
            image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=1080&h=1350&auto=format&fit=crop',
            author: 'Youth Team',
            active: false
        },
        {
            id: 8,
            date: '15',
            month: 'Dec',
            isNewMonth: false,
            title: 'Concert Nhạc Indie',
            images: [
                'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1080&h=1350&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1920&h=1080&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=1080&h=1080&auto=format&fit=crop'
            ],
            image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1080&h=1350&auto=format&fit=crop',
            author: 'Music Lovers',
            active: false
        },
        {
            id: 9,
            date: '20',
            month: 'Dec',
            isNewMonth: false,
            title: 'Chuyến Đi Phượt Núi',
            images: [
                'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1080&h=1350&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1920&h=1080&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=1080&h=1080&auto=format&fit=crop'
            ],
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1080&h=1350&auto=format&fit=crop',
            author: 'Adventure Squad',
            active: false
        },
        {
            id: 10,
            date: '25',
            month: 'Dec',
            isNewMonth: false,
            title: 'Tiệc Giáng Sinh 2026',
            images: [
                'https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=1080&h=1350&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?q=80&w=1920&h=1080&auto=format&fit=crop'
            ],
            image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=1080&h=1350&auto=format&fit=crop',
            author: 'Christmas Team',
            active: false
        },
        {
            id: 11,
            date: '28',
            month: 'Dec',
            isNewMonth: false,
            title: 'Họp Mặt Đầu Năm 2027',
            author: 'Office Team',
            active: false
        },
        {
            id: 12,
            date: '05',
            month: 'Jan',
            isNewMonth: true,
            title: 'Khóa Học Lập Trình Cơ Bản',
            author: 'Tech Academy',
            active: false
        },
        {
            id: 13,
            date: '08',
            month: 'Jan',
            isNewMonth: false,
            title: 'Buổi Chia Sẻ Kinh Nghiệm Làm Việc',
            author: 'Career Hub',
            active: false
        },
        {
            id: 14,
            date: '12',
            month: 'Jan',
            isNewMonth: false,
            title: 'Tổng Kết Dự Án Quý 4/2026',
            author: 'Project Manager',
            active: false
        },
        {
            id: 15,
            date: '15',
            month: 'Jan',
            isNewMonth: false,
            title: 'Cuộc Thi Sáng Tạo Nội Dung',
            author: 'Marketing Team',
            active: false
        },
        {
            id: 16,
            date: '18',
            month: 'Jan',
            isNewMonth: false,
            title: 'Triển Lãm Nghệ Thuật Đương Đại Việt Nam: Hành Trình Khám Phá Văn Hóa Truyền Thống Qua Góc Nhìn Hiện Đại Của Các Nghệ Sĩ Trẻ',
            author: 'Art Gallery',
            active: false
        }
    ];

    return (
        <div className="min-h-screen bg-white text-gray-900 pb-20 sm:pb-24 font-sans">
            {/* Header */}
            <div className="bg-white sticky top-0 z-40 px-4 sm:px-6 pb-3 sm:pb-4" style={{ paddingTop: 'max(1.5rem, calc(env(safe-area-inset-top) + 1.5rem))' }}>
                <div className="flex justify-between items-center mb-4 sm:mb-6">
                    <img src="/logo.png" alt="joySnap" className="h-10 sm:h-12 object-contain" />
                    <div className="flex items-center gap-2 sm:gap-3">
                        <button
                            onClick={() => navigate('/notifications')}
                            className="relative p-1.5 sm:p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                        >
                            <Bell className="w-5 h-5 sm:w-5 sm:h-5 text-gray-600" />
                            {/* Unread Badge */}
                            {unreadCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#ff5722] rounded-full flex items-center justify-center">
                                    <span className="text-[9px] font-bold text-white">
                                        {unreadCount > 9 ? '9+' : unreadCount}
                                    </span>
                                </span>
                            )}
                        </button>
                    </div>
                </div>

                {/* Greeting */}
                <div className="mb-4 sm:mb-6">
                    <h2 className="text-xl sm:text-2xl font-bold leading-tight text-gray-800">
                        Hello! Danh Khang <br />
                        <span className="text-gray-500 text-base sm:text-xl">Have a Good Day. 👋</span>
                    </h2>
                </div>

                {/* Create Post Input */}
                <div className="flex items-center justify-between mb-2 mt-2">
                    <div className="flex items-center gap-2.5 sm:gap-3 flex-1">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 shadow-sm">
                            <img src="https://i.pravatar.cc/150?img=12" alt="Me" className="w-full h-full object-cover" />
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
                <button className="px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#ff5722] text-white text-xs sm:text-sm font-bold shadow-lg shadow-orange-500/20 whitespace-nowrap border border-transparent ring-1 ring-[#ff5722] ring-offset-2">
                    All Event
                </button>
                <button className="px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-white border border-gray-200 text-gray-600 text-xs sm:text-sm font-bold whitespace-nowrap shadow-sm">
                    BrithDay
                </button>
                <button className="px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-white border border-gray-200 text-gray-600 text-xs sm:text-sm font-bold whitespace-nowrap shadow-sm">
                    Company
                </button>
                <button className="px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-white border border-gray-200 text-gray-600 text-xs sm:text-sm font-bold whitespace-nowrap shadow-sm">
                    Family
                </button>
            </div>

            {/* Timeline Feed */}
            <div className="px-4 sm:px-6 mt-8 sm:mt-10 pb-32 sm:pb-40">
                {events.map((event, idx) => (
                    <EventCard key={event.id} event={event} index={idx} onEventClick={onEventClick} />
                ))}
            </div>

            <TabBar
                activeTab="home"
                onCreateEvent={onCreateEvent}
                onScanClick={onScanClick}
                onHomeClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                onProfileClick={() => window.location.href = '/profile'}
            />
        </div>
    );
};

export default HomeScreen;
