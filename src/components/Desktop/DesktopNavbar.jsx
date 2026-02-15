import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Home, Compass, Bell, User, Plus, PlusCircle, MessageCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useUI } from '../../hooks/useUI';
import { useNotifications } from '../../hooks/useNotifications';
import { DEFAULT_AVATAR } from '../../contexts/AuthContext';

const DesktopNavbar = ({ onCreateClick }) => {
    const { user, loginAsGuest } = useAuth();
    const { showToast } = useUI();
    const { unreadCount } = useNotifications();
    const navigate = useNavigate();
    const location = useLocation();

    // Determine active tab based on current path
    const isActive = (path) => {
        if (path === '/home' && (location.pathname === '/home' || location.pathname === '/')) return true;
        return location.pathname.startsWith(path);
    };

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
                <nav className="flex items-center gap-4 sm:gap-8">
                    {/* Home Tab */}
                    <div
                        onClick={() => navigate('/home')}
                        className={`relative group cursor-pointer px-2 py-4 sm:px-6 border-b-2 transition-colors flex items-center justify-center ${isActive('/home') ? 'border-[#ff5722]' : 'border-transparent hover:border-gray-200'
                            }`}
                    >
                        <Home
                            className={`w-7 h-7 ${isActive('/home') ? 'text-[#ff5722]' : 'text-gray-400 group-hover:text-gray-600'}`}
                            strokeWidth={isActive('/home') ? 2.5 : 2}
                        />
                    </div>

                    {/* Create Tab */}
                    <div
                        onClick={onCreateClick}
                        className={`relative group cursor-pointer px-2 py-4 sm:px-6 border-b-2 transition-colors flex items-center justify-center ${isActive('/event/create') ? 'border-[#ff5722]' : 'border-transparent hover:border-gray-200'
                            }`}
                    >
                        <PlusCircle
                            className={`w-7 h-7 ${isActive('/event/create') ? 'text-[#ff5722]' : 'text-gray-400 group-hover:text-gray-600'}`}
                            strokeWidth={isActive('/event/create') ? 2.5 : 2}
                        />
                    </div>

                    {/* Profile Tab */}
                    <div
                        onClick={() => navigate('/profile')}
                        className={`relative group cursor-pointer px-2 py-4 sm:px-6 border-b-2 transition-colors flex items-center justify-center ${isActive('/profile') ? 'border-[#ff5722]' : 'border-transparent hover:border-gray-200'
                            }`}
                    >
                        <User
                            className={`w-7 h-7 ${isActive('/profile') ? 'text-[#ff5722]' : 'text-gray-400 group-hover:text-gray-600'}`}
                            strokeWidth={isActive('/profile') ? 2.5 : 2}
                        />
                    </div>
                </nav>
            </div>

            {/* RIGHT: PLACEHOLDER (To balance layout) */}
            <div className="w-[140px] hidden sm:block"></div>
        </header>
    );
};

export default DesktopNavbar;
