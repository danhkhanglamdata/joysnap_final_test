import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Home, Compass, Bell, User, Plus, MessageCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useUI } from '../../hooks/useUI';
import { useNotifications } from '../../hooks/useNotifications';
import { DEFAULT_AVATAR } from '../../contexts/AuthContext';

const DesktopNavbar = ({ onCreateClick }) => {
    const { user, loginAsGuest } = useAuth();
    const { showToast } = useUI();
    const { unreadCount } = useNotifications();
    const navigate = useNavigate();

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

    const userAvatar = resolveUrl(user?.avatarUrl || user?.avatar);

    const handleComingSoon = () => showToast('Tính năng đang phát triển', 'info');

    return (
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 h-16 px-4 sm:px-6 flex items-center justify-between transition-all duration-300">

            {/* LEFT: LOGO */}
            <div
                onClick={() => navigate('/home')}
                className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            >
                <div className="w-8 h-8 bg-gradient-to-tr from-[#ff5722] to-[#ff8a50] rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-orange-500/20">
                    J
                </div>
                <h1 className="text-lg font-bold tracking-tight text-gray-900 hidden sm:block">Joysnap</h1>
            </div>

            {/* CENTER: TAB BAR */}
            <div className="flex-1 flex justify-center px-4">
                <nav className="flex items-center gap-1 sm:gap-2">
                    {/* Home Tab */}
                    <div
                        onClick={() => navigate('/home')}
                        className="relative group cursor-pointer px-4 py-2 sm:px-8 sm:py-3 border-b-2 border-[#ff5722] hover:bg-gray-50 rounded-t-lg transition-colors"
                    >
                        <Home className="w-6 h-6 text-[#ff5722]" />
                    </div>

                    {/* Notifications Tab */}
                    <div
                        onClick={handleComingSoon}
                        className="relative group cursor-pointer px-4 py-2 sm:px-8 sm:py-3 border-b-2 border-transparent hover:bg-gray-50 hover:border-gray-200 rounded-t-lg transition-colors"
                    >
                        <Bell className="w-6 h-6 text-gray-500 group-hover:text-gray-900" />
                        {unreadCount > 0 && (
                            <div className="absolute top-1.5 right-5 sm:right-7 min-w-[16px] h-4 px-1 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
                                <span className="text-[8px] font-bold text-white">{unreadCount}</span>
                            </div>
                        )}
                    </div>
                </nav>
            </div>

            {/* RIGHT: ACTIONS */}
            <div className="flex items-center gap-2 sm:gap-4">
                {/* Create Button */}
                <button
                    onClick={onCreateClick}
                    className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 px-3 py-2 rounded-full font-bold text-sm transition-all active:scale-95 duration-200"
                >
                    <Plus className="w-5 h-5 bg-black text-white rounded-full p-1" />
                    <span className="hidden lg:inline">Tạo</span>
                </button>

                {/* User Avatar */}
                <div
                    onClick={() => navigate('/profile')}
                    className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden cursor-pointer border border-gray-100 hover:ring-2 hover:ring-[#ff5722] hover:ring-offset-2 transition-all duration-200"
                >
                    <img
                        src={userAvatar}
                        alt="Avatar"
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                    />
                </div>
            </div>
        </header>
    );
};

export default DesktopNavbar;
