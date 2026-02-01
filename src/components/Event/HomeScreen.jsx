import React from 'react';
import { useNavigate } from 'react-router-dom';
import TabBar from '../Common/TabBar';
import EventCard from './EventCard';
import { Bell, Image as ImageIcon, FileVideo } from 'lucide-react';
import { useNotifications } from '../../hooks/useNotifications';
import { useAuth } from '../../hooks/useAuth';
import { mockEvents } from '../../data/mockEvents';
import LogoHeader from '../../assets/logo_header.png';

const HomeScreen = ({ onEventClick, onCreateEvent, onScanClick }) => {
    const navigate = useNavigate();
    const { unreadCount } = useNotifications();
    const { user } = useAuth();

    // Use imported mock data
    const events = mockEvents;

    return (
        <div className="min-h-screen bg-white text-gray-900 pb-20 sm:pb-24 font-sans">
            {/* Header */}
            <div className="bg-white sticky top-0 z-40 px-4 sm:px-6 pb-3 sm:pb-4" style={{ paddingTop: 'max(1.5rem, calc(env(safe-area-inset-top) + 1.5rem))' }}>
                <div className="flex justify-between items-center mb-4 sm:mb-6">
                    <button onClick={() => window.location.reload()} className="focus:outline-none transition-transform active:scale-95 -ml-2">
                        <img src={LogoHeader} alt="joySnap" className="h-14 sm:h-16 object-contain" />
                    </button>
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
                        Hello! {user?.name || 'Guest'} <br />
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
