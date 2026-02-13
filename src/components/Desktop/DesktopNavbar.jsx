import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Home, Compass, Bell, User, Plus, MessageCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const DesktopNavbar = ({ onCreateClick }) => {
    const { user, loginAsGuest } = useAuth();
    const navigate = useNavigate();
    const userAvatar = user?.avatar || "https://i.pravatar.cc/150?img=12";

    return (
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 h-16 px-4 sm:px-8 flex items-center justify-between transition-all duration-300">

            {/* LEFT: LOGO */}
            <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
                <div className="w-9 h-9 bg-gradient-to-tr from-[#ff5722] to-[#ff8a50] rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-orange-500/20">
                    J
                </div>
                <h1 className="text-xl font-bold tracking-tight text-gray-900 hidden sm:block">Joysnap</h1>
            </div>

            {/* CENTER: TAB BAR (New Request) */}
            <div className="flex-1 flex justify-center px-8">
                <nav className="flex items-center gap-1 sm:gap-4">
                    {/* Home Tab (Active) */}
                    <div className="relative group cursor-pointer px-4 py-2 sm:px-10 sm:py-3 border-b-2 border-[#ff5722] hover:bg-gray-50 rounded-t-lg transition-colors">
                        <Home className="w-6 h-6 text-[#ff5722]" />
                    </div>
                    {/* Messages Tab */}
                    <div className="relative group cursor-pointer px-4 py-2 sm:px-10 sm:py-3 border-b-2 border-transparent hover:bg-gray-50 hover:border-gray-200 rounded-t-lg transition-colors">
                        <MessageCircle className="w-6 h-6 text-gray-500 group-hover:text-gray-900" />
                    </div>
                    {/* Notifications Tab (Moved from Right) */}
                    <div className="relative group cursor-pointer px-4 py-2 sm:px-10 sm:py-3 border-b-2 border-transparent hover:bg-gray-50 hover:border-gray-200 rounded-t-lg transition-colors">
                        <Bell className="w-6 h-6 text-gray-500 group-hover:text-gray-900" />
                        <div className="absolute top-2 right-8 sm:right-10 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></div>
                    </div>
                </nav>
            </div>

            {/* RIGHT: ACTIONS */}
            <div className="flex items-center gap-2 sm:gap-4">
                {/* DEV SWITCH */}
                <button
                    onClick={() => {
                        loginAsGuest();
                        navigate('/guest');
                    }}
                    className="bg-gray-200 text-gray-600 px-2 py-1 rounded text-xs hover:bg-gray-300 mr-2"
                >
                    🔄 Dev: Guest
                </button>

                {/* Create Button */}
                <button
                    onClick={onCreateClick}
                    className="hidden sm:flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 px-3 py-2 rounded-full font-bold text-sm transition-all active:scale-95 duration-200 ml-2"
                >
                    <Plus className="w-5 h-5 bg-black text-white rounded-full p-1" />
                    <span className="hidden lg:inline">Tạo</span>
                </button>

                {/* Apps Menu (Optional replacement for Nav) */}
                <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 cursor-pointer text-gray-900">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /><circle cx="12" cy="5" r="1" /><circle cx="12" cy="19" r="1" /><circle cx="19" cy="5" r="1" /><circle cx="19" cy="19" r="1" /><circle cx="5" cy="5" r="1" /><circle cx="5" cy="19" r="1" /></svg>
                </div>

                {/* Messenger (moved from Tab? Or keep both?) - Let's keep Tab only for now to be clean */}

                {/* User Avatar */}
                <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden cursor-pointer border border-gray-100 hover:ring-2 hover:ring-[#ff5722] hover:ring-offset-2 transition-all duration-200">
                    <img src={userAvatar} alt="Avatar" className="w-full h-full object-cover" />
                </div>
            </div>
        </header>
    );
};

export default DesktopNavbar;
