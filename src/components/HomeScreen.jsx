import React from 'react';
import TabBar from './TabBar';
import EventCard from './EventCard';
import { Bell, Image as ImageIcon, FileVideo } from 'lucide-react';

const HomeScreen = () => {
    // Mock Data
    const events = [
        {
            id: 1,
            date: '12',
            month: 'Nov',
            isNewMonth: true,
            title: 'Bảo Tàng Lịch Sử 1945',
            image: 'https://images.unsplash.com/photo-1599553535973-776472b53641?q=80&w=1000&auto=format&fit=crop',
            author: 'Danh Khang',
            active: false
        },
        {
            id: 2,
            date: '23',
            month: 'Nov',
            isNewMonth: false,
            title: 'Giải Cứu Thế Giới 2026',
            image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1000&auto=format&fit=crop',
            author: 'Danh Khang',
            active: false
        },
        {
            id: 3,
            date: '28',
            month: 'Nov',
            isNewMonth: false,
            title: 'Kí Sự Họp Lớp',
            image: null,
            author: 'Lớp 12A3',
            active: false
        },
        {
            id: 4,
            date: '29',
            month: 'Nov',
            isNewMonth: false,
            title: 'Hội Yêu Rau Xanh',
            image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1000&auto=format&fit=crop',
            author: 'Team Green',
            active: false
        },
        {
            id: 5,
            date: '01',
            month: 'Oct',
            isNewMonth: true,
            title: 'Lễ Hội Mùa Thu',
            image: 'https://images.unsplash.com/photo-1507608869274-2c3301a1e89b?q=80&w=1000&auto=format&fit=crop',
            author: 'Ban Tổ Chức',
            active: false
        }
    ];

    return (
        <div className="min-h-screen bg-[#faf9f9] text-gray-900 pb-24 font-sans">
            {/* Header */}
            <div className="bg-white sticky top-0 z-40 px-6 pt-12 pb-4 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-black tracking-tight text-[#ff5722]">joysnap</h1>
                    <div className="flex items-center gap-3">
                        <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                            <Bell size={20} className="text-gray-600" />
                        </button>
                        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-100">
                            <img src="https://i.pravatar.cc/150?img=12" alt="Avatar" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>

                {/* Greeting */}
                <div className="mb-6">
                    <h2 className="text-2xl font-bold leading-tight text-gray-800">
                        Hello! Danh Khang <br />
                        <span className="text-gray-500">Have a Good Day. 👋</span>
                    </h2>
                </div>

                {/* Create Post Input */}
                <div className="flex items-center gap-3 bg-white border border-gray-100 p-2 rounded-full shadow-sm mb-2">
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                        <img src="https://i.pravatar.cc/150?img=12" alt="Me" className="w-full h-full object-cover" />
                    </div>
                    <input
                        type="text"
                        placeholder="Tạo kỉ niệm cho bản thân nhé!"
                        className="flex-1 text-sm bg-transparent outline-none placeholder-gray-400 font-medium"
                    />
                    <div className="flex gap-1 pr-2">
                        <button className="p-1.5 hover:bg-gray-100 rounded-full text-[#ff5722]">
                            <ImageIcon size={18} />
                        </button>
                        <button className="p-1.5 hover:bg-gray-100 rounded-full text-[#ff5722]">
                            <FileVideo size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Categories */}
            <div className="px-6 py-4 overflow-x-auto no-scrollbar flex gap-3 sticky top-[180px] z-30 bg-[#faf9f9]/95 backdrop-blur-sm">
                <button className="px-6 py-2.5 rounded-full bg-[#ff5722] text-white text-sm font-bold shadow-lg shadow-orange-500/20 whitespace-nowrap">
                    All Event
                </button>
                <button className="px-6 py-2.5 rounded-full bg-white border border-gray-200 text-gray-600 text-sm font-bold whitespace-nowrap">
                    BrithDay
                </button>
                <button className="px-6 py-2.5 rounded-full bg-white border border-gray-200 text-gray-600 text-sm font-bold whitespace-nowrap">
                    Company
                </button>
                <button className="px-6 py-2.5 rounded-full bg-white border border-gray-200 text-gray-600 text-sm font-bold whitespace-nowrap">
                    Family
                </button>
            </div>

            {/* Timeline Feed */}
            <div className="px-6 mt-10">
                {events.map((event, idx) => (
                    <EventCard key={event.id} event={event} index={idx} />
                ))}
            </div>

            <TabBar />
        </div>
    );
};

export default HomeScreen;
