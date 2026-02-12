import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Lock, Globe, FileText, Shield, MessageCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { DEFAULT_AVATAR } from '../../contexts/AuthContext';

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
    const [showLogoutModal, setShowLogoutModal] = useState(false);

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
     * Show confirmation modal instead of browser confirm
     */
    const handleLogout = () => {
        setShowLogoutModal(true);
    };

    /**
     * Confirm logout action
     */
    const confirmLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    /**
     * Placeholder handlers for other buttons
     */
    const handleResetPassword = () => {
        navigate('/settings/change-password');
    };

    const handleLanguage = () => {
        // TODO: Navigate to language selection screen
        alert('Tính năng chọn ngôn ngữ đang được phát triển');
    };

    const handleTerms = () => {
        navigate('/settings/terms');
    };

    const handleUserPolicy = () => {
        navigate('/settings/policy');
    };

    const handleFeedback = () => {
        navigate('/settings/feedback');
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
                    <h1 className="text-base font-bold text-gray-900">Cài Đặt</h1>
                </div>
            </div>

            {/* ============ SETTINGS CONTENT ============ */}
            <div className="px-4 py-6">
                <SettingButton
                    onClick={handleProfileClick}
                    icon={
                        <img
                            src={user?.avatarUrl || user?.avatar || DEFAULT_AVATAR}
                            onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                            alt="Profile"
                            className="w-10 h-10 rounded-full object-cover"
                        />
                    }
                    title={user?.name || `${user?.lastName || ''} ${user?.firstName || ''}`.trim() || 'Người dùng'}
                    subtitle={`@${user?.username || 'user'}`}
                    hasChevron
                />

                {/* Đặt Lại Mật Khẩu */}
                <SettingButton
                    onClick={handleResetPassword}
                    icon={<Lock className="w-5 h-5 text-gray-600" />}
                    title="Đặt Lại Mật Khẩu"
                    hasChevron
                />

                {/* Language */}
                <SettingButton
                    onClick={handleLanguage}
                    icon={<Globe className="w-5 h-5 text-gray-600" />}
                    title="Ngôn Ngữ"
                    hasChevron
                />

                {/* Terms of Service */}
                <SettingButton
                    onClick={handleTerms}
                    icon={<FileText className="w-5 h-5 text-gray-600" />}
                    title="Điều Khoản Dịch Vụ"
                    hasChevron
                />

                {/* User Policy */}
                <SettingButton
                    onClick={handleUserPolicy}
                    icon={<Shield className="w-5 h-5 text-gray-600" />}
                    title="Chính Sách Bảo Mật"
                    hasChevron
                />

                {/* Feedback */}
                <SettingButton
                    onClick={handleFeedback}
                    icon={<MessageCircle className="w-5 h-5 text-gray-600" />}
                    title="Phản Hồi"
                    hasChevron
                />

                {/* ============ LOGOUT BUTTON ============ */}
                <button
                    onClick={handleLogout}
                    className="w-full mt-6 py-4 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold rounded-full transition-all"
                >
                    Đăng Xuất
                </button>
            </div>

            {/* ============ LOGOUT CONFIRMATION MODAL ============ */}
            {showLogoutModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center animate-in fade-in duration-150">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                        onClick={() => setShowLogoutModal(false)}
                    ></div>

                    {/* Modal Content - Centered, compact */}
                    <div className="relative w-[90%] max-w-[300px] bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 fade-in duration-150">
                        {/* Title */}
                        <div className="px-5 pt-5 pb-3">
                            <h3 className="text-lg font-bold text-gray-900 text-center">
                                Đăng xuất
                            </h3>
                            <p className="text-xs text-gray-600 text-center mt-1">
                                Bạn có chắc muốn đăng xuất?
                            </p>
                        </div>

                        {/* Buttons - Horizontal */}
                        <div className="px-3 pb-3 flex gap-2">
                            {/* Cancel Button - Left */}
                            <button
                                onClick={() => setShowLogoutModal(false)}
                                className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 active:bg-gray-200 text-gray-900 font-semibold text-sm rounded-lg transition-all active:scale-[0.98]"
                            >
                                Huỷ
                            </button>

                            {/* Logout Button - Right */}
                            <button
                                onClick={confirmLogout}
                                className="flex-1 py-2.5 bg-[#ff5722] hover:bg-[#f4511e] active:bg-[#e64a19] text-white font-bold text-sm rounded-lg transition-all active:scale-[0.98]"
                            >
                                Đăng xuất
                            </button>
                        </div>
                    </div>
                </div>
            )}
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
