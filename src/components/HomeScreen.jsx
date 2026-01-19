import React from 'react';
import TabBar from './TabBar';
import EventCard from './EventCard';
import { Bell, Image as ImageIcon, FileVideo } from 'lucide-react';

const HomeScreen = ({ onEventClick }) => {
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
            month: 'Oct',
            isNewMonth: true,
            title: 'Lễ Hội Mùa Thu',
            image: 'https://images.unsplash.com/photo-1507608869274-2c3301a1e89b?q=80&w=1080&h=1350&auto=format&fit=crop',
            author: 'Ban Tổ Chức',
            active: false
        }
    ];

    return (
        <div className="min-h-screen bg-white text-gray-900 pb-20 sm:pb-24 font-sans">
            {/* Header */}
            <div className="bg-white sticky top-0 z-40 px-4 sm:px-6 pt-10 sm:pt-12 pb-3 sm:pb-4">
                <div className="flex justify-between items-center mb-4 sm:mb-6">
                    <img src="/logo.png" alt="joySnap" className="h-10 sm:h-12 object-contain" />
                    <div className="flex items-center gap-2 sm:gap-3">
                        <button className="p-1.5 sm:p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                            <Bell className="w-5 h-5 sm:w-5 sm:h-5 text-gray-600" />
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
                        <input
                            type="text"
                            placeholder="Tạo kỉ niệm cho bản thân nhé!"
                            className="flex-1 text-sm sm:text-base bg-transparent outline-none placeholder-gray-400 font-medium text-gray-600"
                        />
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
            <div className="px-4 sm:px-6 py-2 overflow-x-auto no-scrollbar flex gap-2 sm:gap-3 sticky top-[170px] sm:top-[180px] z-30 bg-white/95 backdrop-blur-sm pb-3 sm:pb-4 pt-2 sm:pt-3">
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
            <div className="px-4 sm:px-6 mt-8 sm:mt-10">
                {events.map((event, idx) => (
                    <EventCard key={event.id} event={event} index={idx} onEventClick={onEventClick} />
                ))}
            </div>

            <TabBar />
        </div>
    );
};

export default HomeScreen;
