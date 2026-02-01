import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Image as ImageIcon, FileVideo } from 'lucide-react';
import TabBar from '../Common/TabBar';
import AuthRequiredModal from '../Auth/AuthRequiredModal';
import LogoHeader from '../../assets/logo_header.png';

/**
 * GuestHomeScreen
 * Clone of HomeScreen for Guest Users
 * - Identical UI structure
 * - Empty Event Feed (since guest has no data)
 * - "Create Event" / "Profile" triggers Auth Modal
 * - "Scan QR" works normally
 */
const GuestHomeScreen = () => {
    const navigate = useNavigate();
    const [showAuthModal, setShowAuthModal] = useState(false);

    // Guest has no events
    const events = [];

    const handleAuthRequiredAction = () => {
        setShowAuthModal(true);
    };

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
                            onClick={handleAuthRequiredAction}
                            className="relative p-1.5 sm:p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                        >
                            <Bell className="w-5 h-5 sm:w-5 sm:h-5 text-gray-600" />
                        </button>
                    </div>
                </div>

                {/* Greeting - Generic for Guest */}
                <div className="mb-4 sm:mb-6">
                    <h2 className="text-xl sm:text-2xl font-bold leading-tight text-gray-800">
                        Hello! Guest <br />
                        <span className="text-gray-500 text-base sm:text-xl">Have a Good Day. 👋</span>
                    </h2>
                </div>

                {/* Create Post Input (Blocked) */}
                <div className="flex items-center justify-between mb-2 mt-2">
                    <div className="flex items-center gap-2.5 sm:gap-3 flex-1">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 shadow-sm">
                            <img src="https://i.pravatar.cc/150?img=0" alt="Me" className="w-full h-full object-cover" />
                        </div>
                        <button
                            onClick={handleAuthRequiredAction}
                            className="flex-1 text-sm sm:text-base bg-transparent outline-none placeholder-gray-400 font-medium text-gray-600 text-left"
                        >
                            Tạo kỉ niệm cho bản thân nhé!
                        </button>
                    </div>
                    <div className="flex pl-1.5 sm:pl-2 gap-0.5">
                        <button
                            onClick={handleAuthRequiredAction}
                            className="text-[#ff5722] hover:bg-orange-50 p-1 sm:p-1.5 rounded-full transition-colors"
                        >
                            <ImageIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={2} />
                        </button>
                        <button
                            onClick={handleAuthRequiredAction}
                            className="text-[#ff5722] hover:bg-orange-50 p-1 sm:p-1.5 rounded-full transition-colors"
                        >
                            <FileVideo className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={2} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Categories (Non-functional for guest empty state but kept for UI consistency) */}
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

            {/* Timeline Feed - Empty State */}
            <div className="px-4 sm:px-6 mt-8 sm:mt-10 pb-32 sm:pb-40 flex flex-col items-center justify-center text-center">
                <div className="w-48 h-48 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                    <ImageIcon className="w-16 h-16 text-gray-300" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Chưa có sự kiện nào</h3>
                <p className="text-gray-500 max-w-xs mx-auto">
                    Bạn đang xem với tư cách khách. Hãy đăng ký tài khoản để bắt đầu tạo và lưu giữ những kỷ niệm của riêng mình nhé!
                </p>
                <button
                    onClick={handleAuthRequiredAction}
                    className="mt-6 px-6 py-3 bg-[#ff5722] text-white font-bold rounded-full shadow-lg shadow-orange-500/20 hover:bg-[#f4511e] transition-all"
                >
                    Tạo kỷ niệm ngay
                </button>
            </div>

            {/* TabBar with Guards */}
            <TabBar
                activeTab="home"
                onCreateEvent={handleAuthRequiredAction}
                onScanClick={() => navigate('/scan')}
                onHomeClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                onProfileClick={handleAuthRequiredAction}
            />

            {/* Auth Modal */}
            <AuthRequiredModal
                isOpen={showAuthModal}
                onClose={() => setShowAuthModal(false)}
            />
        </div>
    );
};

export default GuestHomeScreen;
