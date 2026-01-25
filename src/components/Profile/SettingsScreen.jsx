import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Lock, Globe, FileText, Shield, MessageCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

/**
 * SettingsScreen - Màn hình cài đặt
 *
 * Features:
 * - User profile button (điều hướng về ProfileScreen)
 * - Đặt lại mật khẩu button
 * - Language button
 * - Terms of Service button
 * - User Policy button
 * - Feedback button
 * - Logout button (màu cam ở cuối)
 */
const SettingsScreen = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    /**
     * Handle back navigation
     */
    const handleBack = () => {
        navigate(-1);
    };

    /**
     * Handle navigate to profile screen
     */
    const handleProfileClick = () => {
        navigate('/profile');
    };

    /**
     * Handle logout
     * Clear user data and redirect to welcome screen
     */
    const handleLogout = () => {
        if (window.confirm('Bạn có chắc muốn đăng xuất?')) {
            logout();
            navigate('/welcome', { replace: true });
        }
    };

    /**
     * Placeholder handlers for other buttons
     */
    const handleResetPassword = () => {
        // TODO: Navigate to reset password screen
        alert('Tính năng đặt lại mật khẩu đang được phát triển');
    };

    const handleLanguage = () => {
        // TODO: Navigate to language selection screen
        alert('Tính năng chọn ngôn ngữ đang được phát triển');
    };

    const handleTerms = () => {
        // TODO: Navigate to terms of service screen
        alert('Tính năng điều khoản dịch vụ đang được phát triển');
    };

    const handleUserPolicy = () => {
        // TODO: Navigate to user policy screen
        alert('Tính năng chính sách người dùng đang được phát triển');
    };

    const handleFeedback = () => {
        // TODO: Navigate to feedback screen
        alert('Tính năng phản hồi đang được phát triển');
    };

    return (
        <div className="min-h-screen bg-white">
            {/* ============ HEADER ============ */}
            <div
                className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-gray-100"
                style={{ paddingTop: 'env(safe-area-inset-top)' }}
            >
                <div className="flex items-center justify-center px-4 py-3 relative">
                    {/* Back button - Absolute left */}
                    <button
                        onClick={handleBack}
                        className="absolute left-4 w-10 h-10 rounded-full bg-transparent flex items-center justify-center hover:bg-gray-100 transition-all"
                    >
                        <ChevronLeft className="w-6 h-6 text-gray-900" />
                    </button>

                    {/* Title - Center */}
                    <h1 className="text-base font-bold text-gray-900">Settings</h1>
                </div>
            </div>

            {/* ============ SETTINGS CONTENT ============ */}
            <div className="px-4 py-6">
                {/* User Profile Button - Special style with avatar */}
                <SettingButton
                    onClick={handleProfileClick}
                    icon={
                        <img
                            src={user?.avatar || 'https://i.pravatar.cc/150?img=12'}
                            alt="Profile"
                            className="w-10 h-10 rounded-full object-cover"
                        />
                    }
                    title={user?.name || 'Danh Khang'}
                    subtitle={`@${user?.username || 'khanghehe'}`}
                    hasChevron
                />

                {/* Đặt Lại Mật Khẩu */}
                <SettingButton
                    onClick={handleResetPassword}
                    icon={<Lock className="w-5 h-5 text-gray-700" />}
                    title="Đặt Lại Mật Khẩu"
                    hasChevron
                />

                {/* Language */}
                <SettingButton
                    onClick={handleLanguage}
                    icon={<Globe className="w-5 h-5 text-gray-700" />}
                    title="Language"
                    hasChevron
                />

                {/* Terms of Service */}
                <SettingButton
                    onClick={handleTerms}
                    icon={<FileText className="w-5 h-5 text-gray-700" />}
                    title="Terms Of Service"
                    hasChevron
                />

                {/* User Policy */}
                <SettingButton
                    onClick={handleUserPolicy}
                    icon={<Shield className="w-5 h-5 text-gray-700" />}
                    title="User Policy"
                    hasChevron
                />

                {/* Feedback */}
                <SettingButton
                    onClick={handleFeedback}
                    icon={<MessageCircle className="w-5 h-5 text-gray-700" />}
                    title="Feedback"
                    hasChevron
                />

                {/* ============ LOGOUT BUTTON ============ */}
                <button
                    onClick={handleLogout}
                    className="w-full mt-6 py-4 bg-[#ff5722] hover:bg-[#f4511e] text-white font-bold rounded-full transition-all shadow-lg shadow-orange-500/30"
                >
                    Đăng Xuất
                </button>
            </div>
        </div>
    );
};

/**
 * SettingButton - Reusable button component for settings list
 *
 * @param {Function} onClick - Click handler
 * @param {ReactNode} icon - Icon component or image
 * @param {string} title - Main title text
 * @param {string} subtitle - Optional subtitle (for user profile)
 * @param {boolean} hasChevron - Show chevron right icon
 */
const SettingButton = ({ onClick, icon, title, subtitle, hasChevron = true }) => {
    return (
        <button
            onClick={onClick}
            className="w-full flex items-center gap-3 p-4 bg-white hover:bg-gray-50 transition-all rounded-xl mb-2 border border-gray-100"
        >
            {/* Icon or Avatar */}
            <div className="flex-shrink-0">
                {icon}
            </div>

            {/* Text content */}
            <div className="flex-1 text-left">
                <h3 className="text-sm font-semibold text-gray-900">
                    {title}
                </h3>
                {subtitle && (
                    <p className="text-xs text-gray-500 mt-0.5">
                        {subtitle}
                    </p>
                )}
            </div>

            {/* Chevron right */}
            {hasChevron && (
                <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            )}
        </button>
    );
};

export default SettingsScreen;
