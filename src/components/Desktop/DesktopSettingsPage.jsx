import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, User, Lock, Globe, FileText, MessageCircle, LogOut, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import { useUI } from '../../hooks/useUI';
import { getUserInfo } from '../../services/authService';
import DesktopNavbar from './DesktopNavbar';

/**
 * DesktopSettingsPage - Simple, clean desktop version
 *
 * REVERTED to simpler design based on user feedback
 * - Clean list layout (not complex grid)
 * - Clear sections
 * - Desktop-appropriate but simple
 */
const DesktopSettingsPage = () => {
    const navigate = useNavigate();
    const { user, logout, updateUserProfile } = useAuth(); // Destructure updateUserProfile
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const { showToast } = useUI();

    // Local state to ensure we display fetched data immediately
    const [displayUser, setDisplayUser] = useState(user);

    // Fetch latest user info on mount
    useEffect(() => {
        const fetchUserInfo = async () => {
            try {
                // Call API to get real user name
                const userData = await getUserInfo();
                if (userData) {
                    setDisplayUser(userData);
                    // Update global context too
                    updateUserProfile(userData);
                }
            } catch (error) {
                console.error("Failed to fetch user info in settings:", error);
            }
        };

        fetchUserInfo();
    }, []);

    // Sync with context if it changes elsewhere
    useEffect(() => {
        if (user) {
            setDisplayUser(user);
        }
    }, [user]);

    const handleLogout = () => {
        setShowLogoutModal(true);
    };

    const confirmLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    return (
        <div className="min-h-screen bg-[#faf9f9]">
            <DesktopNavbar />

            <main className="max-w-3xl mx-auto px-8 py-8">
                {/* HEADER */}
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <ChevronLeft className="w-6 h-6 text-gray-600" />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Cài đặt</h1>
                        <p className="text-gray-500 mt-1">Quản lý tài khoản và tùy chọn</p>
                    </div>
                </div>

                {/* SETTINGS LIST - Simple & Clean */}
                <div className="space-y-6">
                    {/* PROFILE CARD */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">
                            Tài khoản
                        </h2>

                        <SettingButton
                            onClick={() => navigate('/profile')}
                            icon={
                                <img
                                    src={displayUser?.avatar || '/logo/default-avatar.png'}
                                    alt="Profile"
                                    className="w-12 h-12 rounded-full object-cover"
                                />
                            }
                            // Use exact logic from DesktopProfilePage.jsx
                            title={`${displayUser?.firstName || displayUser?.name || 'User'} ${displayUser?.lastName || ''}`}
                            subtitle={`@${displayUser?.username || ''}`}
                        />

                        <div className="h-px bg-gray-100 my-4"></div>

                        <SettingButton
                            onClick={() => navigate('/settings/change-password')}
                            icon={<Lock className="w-6 h-6 text-gray-600" />}
                            title="Đặt lại mật khẩu"
                        />
                    </div>

                    {/* PREFERENCES */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">
                            Tùy chọn
                        </h2>

                        <SettingButton
                            onClick={() => showToast('Tính năng đang phát triển', 'info')}
                            icon={<Globe className="w-6 h-6 text-gray-600" />}
                            title="Ngôn ngữ"
                            subtitle="Tiếng Việt"
                        />
                    </div>

                    {/* LEGAL & SUPPORT */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">
                            Pháp lý & Hỗ trợ
                        </h2>

                        <SettingButton
                            onClick={() => navigate('/settings/terms')}
                            icon={<FileText className="w-6 h-6 text-gray-600" />}
                            title="Điều khoản dịch vụ"
                        />

                        <div className="h-px bg-gray-100 my-3"></div>

                        <SettingButton
                            onClick={() => navigate('/settings/policy')}
                            icon={<Shield className="w-6 h-6 text-gray-600" />}
                            title="Chính sách bảo mật"
                        />

                        <div className="h-px bg-gray-100 my-3"></div>

                        <SettingButton
                            onClick={() => navigate('/settings/feedback')}
                            icon={<MessageCircle className="w-6 h-6 text-gray-600" />}
                            title="Gửi phản hồi"
                        />
                    </div>

                    {/* LOGOUT */}
                    <button
                        onClick={handleLogout}
                        className="w-full py-4 bg-white hover:bg-gray-50 border border-gray-200 hover:border-red-200 text-gray-900 hover:text-red-600 font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                        <LogOut className="w-5 h-5" />
                        Đăng xuất
                    </button>
                </div>
            </main>

            {/* LOGOUT MODAL */}
            <AnimatePresence>
                {showLogoutModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                            onClick={() => setShowLogoutModal(false)}
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.15 }}
                            className="relative w-[90%] max-w-[400px] bg-white rounded-2xl shadow-2xl overflow-hidden"
                        >
                            <div className="px-6 pt-6 pb-4">
                                <h3 className="text-xl font-bold text-gray-900 text-center">
                                    Đăng xuất
                                </h3>
                                <p className="text-sm text-gray-600 text-center mt-2">
                                    Bạn có chắc muốn đăng xuất?
                                </p>
                            </div>

                            <div className="px-6 pb-6 flex gap-3">
                                <button
                                    onClick={() => setShowLogoutModal(false)}
                                    className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold rounded-xl transition-all"
                                >
                                    Hủy
                                </button>
                                <button
                                    onClick={confirmLogout}
                                    className="flex-1 py-3 bg-[#ff5722] hover:bg-[#f4511e] text-white font-bold rounded-xl transition-all"
                                >
                                    Đăng xuất
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

/**
 * SettingButton - Simple clean button
 */
const SettingButton = ({ onClick, icon, title, subtitle }) => {
    return (
        <button
            onClick={onClick}
            className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-all rounded-xl group"
        >
            <div className="flex-shrink-0">
                {icon}
            </div>

            <div className="flex-1 text-left">
                <h3 className="text-base font-semibold text-gray-900">
                    {title}
                </h3>
                {subtitle && (
                    <p className="text-sm text-gray-500 mt-0.5">
                        {subtitle}
                    </p>
                )}
            </div>

            <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 group-hover:text-gray-600 transition-colors" />
        </button>
    );
};

export default DesktopSettingsPage;
