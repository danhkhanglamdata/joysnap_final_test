import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Camera, Eye, EyeOff, Calendar, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import { DEFAULT_AVATAR } from '../../contexts/AuthContext';
import { updateUser, updateAvatar } from '../../services/authService';
import { uploadMedia } from '../../services/eventService';

// ============ CONSTANTS ============
const ITEM_HEIGHT = 40;

// ============ HELPER COMPONENTS ============
const WheelColumn = ({ items, selected, onSelect, label, loop = false }) => {
    const containerRef = useRef(null);
    const initialScrollRef = useRef(false);
    const webTimeout = useRef(null);

    // Create a large list for looping effect
    const loopedItems = loop
        ? Array.from({ length: 40 }).flatMap(() => items)
        : items;

    useEffect(() => {
        if (containerRef.current && !initialScrollRef.current) {
            let targetIndex;

            if (loop) {
                const middleSet = 20;
                const baseIndex = items.indexOf(selected);
                targetIndex = (middleSet * items.length) + baseIndex;
            } else {
                targetIndex = items.indexOf(selected);
            }

            if (targetIndex !== -1) {
                containerRef.current.scrollTop = targetIndex * ITEM_HEIGHT;
                initialScrollRef.current = true;
            }
        }
    }, []);

    const handleScroll = (e) => {
        if (webTimeout.current) clearTimeout(webTimeout.current);

        const scrollTop = e.target.scrollTop;
        const index = Math.round(scrollTop / ITEM_HEIGHT);

        webTimeout.current = setTimeout(() => {
            const actualItem = loopedItems[index];
            if (actualItem && actualItem !== selected) {
                onSelect(actualItem);
            }
        }, 100);
    };

    return (
        <div className="h-[200px] relative flex-1 overflow-hidden cursor-grab active:cursor-grabbing z-10 w-full">
            <div
                ref={containerRef}
                onScroll={handleScroll}
                className="absolute inset-0 overflow-y-auto snap-y snap-mandatory no-scrollbar z-20 py-[80px]"
            >
                {loopedItems.map((item, i) => (
                    <div
                        key={i}
                        className="h-[40px] flex items-center justify-center snap-center w-full"
                    >
                        <span
                            className={`transition-all duration-200 ${item === selected
                                ? 'text-gray-900 font-bold text-xl scale-110'
                                : 'text-gray-400 font-medium text-base'
                                }`}
                        >
                            {label ? `${label} ${item}` : item}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

const EditProfileScreen = () => {
    const navigate = useNavigate();
    const { user, updateUserProfile } = useAuth();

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

    // Form State
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [avatar, setAvatar] = useState(resolveUrl(user?.avatarUrl || user?.avatar));

    // Date Picker State
    const [day, setDay] = useState('01');
    const [month, setMonth] = useState(1);
    const [year, setYear] = useState(2000);

    // Display State
    const [displayDob, setDisplayDob] = useState('');

    // UI State
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [showDobPicker, setShowDobPicker] = useState(false);
    const avatarInputRef = useRef(null);

    // Initial Data Load
    useEffect(() => {
        const savedUser = user || JSON.parse(localStorage.getItem('Joysnap_user'));

        if (savedUser) {
            setFirstName(savedUser.firstName || 'Danh');
            setLastName(savedUser.lastName || 'Khang');
            setUsername(savedUser.username || 'khanghehe');
            setPassword(savedUser.password || 'password123');
            setAvatar(savedUser.avatarUrl || savedUser.avatar || DEFAULT_AVATAR);

            // Parse DOB
            if (savedUser.dob) {
                setDisplayDob(savedUser.dob);
                const parts = savedUser.dob.split('/');
                if (savedUser.dob.includes('-')) {
                    const [y, m, d] = savedUser.dob.split('-');
                    setYear(parseInt(y));
                    setMonth(parseInt(m));
                    setDay(d);
                } else if (parts.length === 3) {
                    setDay(parts[0]);
                    setMonth(parseInt(parts[1]));
                    setYear(parseInt(parts[2]));
                }
            } else {
                setDisplayDob('01/01/2000');
            }
        }
    }, [user]);

    // Data Ranges
    const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString().padStart(2, '0'));
    const months = Array.from({ length: 12 }, (_, i) => i + 1);
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

    const handleAvatarChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            alert('Ảnh quá lớn! Vui lòng chọn ảnh nhỏ hơn 5MB.');
            return;
        }

        try {
            // Show preview immediately
            const reader = new FileReader();
            reader.onloadend = () => setAvatar(reader.result);
            reader.readAsDataURL(file);

            // Upload to server
            setIsLoading(true);
            const uploadResult = await uploadMedia([file]);

            if (uploadResult.success && uploadResult.media.length > 0) {
                const mediaItem = uploadResult.media[0];
                const mediaId = mediaItem.id;

                // Update avatar via API
                const result = await updateAvatar(mediaId);
                const finalUrl = resolveUrl(result.avatarUrl || result.avatar || mediaItem.url);

                // Update context
                updateUserProfile({ avatarUrl: finalUrl, avatar: finalUrl });
                setAvatar(finalUrl);

                alert('Đã cập nhật ảnh đại diện thành công!');
            }
        } catch (error) {
            console.error('Failed to upload avatar:', error);
            alert('Không thể tải lên ảnh. Vui lòng thử lại!');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDobConfirm = () => {
        const formatted = `${day}/${month}/${year}`;
        setDisplayDob(formatted);
        setShowDobPicker(false);
    };

    const handleSave = async () => {
        setIsLoading(true);

        try {
            // Convert date format from DD/MM/YYYY to YYYY-MM-DD
            const [d, m, y] = displayDob.split('/');
            const birthDate = `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;

            // Call API to update user profile
            await updateUser({
                firstName,
                lastName,
                birthDate
            });

            // Update AuthContext with new user data (this also updates localStorage)
            updateUserProfile({
                firstName,
                lastName,
                birthDate,
                dob: displayDob
            });

            // Navigate back
            navigate(-1);
        } catch (error) {
            console.error('Failed to update profile:', error);
            alert('Không thể cập nhật hồ sơ. Vui lòng thử lại!');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white">
            <style>{`
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>

            {/* HEADER */}
            <div className="sticky top-0 z-50 bg-white border-b border-gray-100 flex items-center justify-between px-4 py-4" style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                <button
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all"
                >
                    <ChevronLeft className="w-6 h-6 text-gray-900" />
                </button>
                <h1 className="text-base font-bold text-gray-900">Chỉnh sửa hồ sơ</h1>
                <div className="w-10 h-10"></div>
            </div>

            {/* FORM CONTENT - Scrollable với padding bottom cho button */}
            <div className="px-4 sm:px-6 py-6 pb-28 overflow-y-auto" style={{ paddingBottom: 'max(7rem, calc(env(safe-area-inset-bottom) + 7rem))' }}>

                {/* FORM - Balanced & Responsive Layout */}
                <div className="space-y-5 max-w-md mx-auto">

                    {/* HỌ & TÊN - Responsive Grid */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div className="space-y-2">
                            <label className="text-sm sm:text-base font-semibold text-gray-900 ml-1 block">Họ</label>
                            <input
                                type="text"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                placeholder="Nhập họ"
                                className="w-full h-12 sm:h-14 px-3 sm:px-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all font-medium text-gray-900 text-[15px] sm:text-base"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm sm:text-base font-semibold text-gray-900 ml-1 block">Tên</label>
                            <input
                                type="text"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                placeholder="Nhập tên"
                                className="w-full h-12 sm:h-14 px-3 sm:px-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all font-medium text-gray-900 text-[15px] sm:text-base"
                            />
                        </div>
                    </div>

                    {/* USERNAME (READONLY) - Responsive */}
                    <div className="space-y-2">
                        <label className="text-sm sm:text-base font-semibold text-gray-900 ml-1 block">Tên đăng nhập</label>
                        <div className="w-full h-12 sm:h-14 px-3 sm:px-4 bg-gray-100 border border-gray-200 rounded-xl text-gray-900 font-medium select-none flex items-center text-[15px] sm:text-base">
                            {username}
                        </div>
                    </div>

                    {/* DOB - Responsive */}
                    <div className="space-y-2">
                        <label className="text-sm sm:text-base font-semibold text-gray-900 ml-1 block">Ngày sinh</label>
                        <div className="relative" onClick={() => setShowDobPicker(true)}>
                            <div className="w-full h-12 sm:h-14 px-3 sm:px-4 bg-white border border-gray-200 rounded-xl text-gray-900 font-medium flex items-center justify-between active:bg-gray-50 transition-colors cursor-pointer text-[15px] sm:text-base">
                                <span>{displayDob}</span>
                                <Calendar className="text-gray-400 w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
                            </div>
                        </div>
                    </div>

                    {/* PASSWORD (READONLY) - Responsive */}
                    <div className="space-y-2">
                        <label className="text-sm sm:text-base font-semibold text-gray-900 ml-1 block">Mật khẩu</label>
                        <div className="relative">
                            <div className="w-full h-12 sm:h-14 px-3 sm:px-4 bg-gray-100 border border-gray-200 rounded-xl text-gray-900 font-medium pr-12 sm:pr-14 select-none flex items-center text-[15px] sm:text-base">
                                <span className="overflow-hidden text-ellipsis whitespace-nowrap flex-1">
                                    {showPassword ? password : '••••••••••••'}
                                </span>
                            </div>
                            <button
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-0 top-0 bottom-0 px-3 sm:px-4 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-400 ml-1 mt-1.5">Mật khẩu không thể thay đổi ở đây.</p>
                    </div>

                </div>
            </div>

            {/* SAVE BUTTON - Fixed Bottom (Always Visible) */}
            <div className="fixed bottom-0 left-0 right-0 px-4 sm:px-6 pb-6 z-50" style={{ paddingBottom: 'max(1.5rem, calc(env(safe-area-inset-bottom) + 1.5rem))' }}>
                <div className="max-w-md mx-auto">
                    <button
                        onClick={handleSave}
                        disabled={isLoading}
                        className="w-full bg-[#ff5722] hover:bg-[#f4511e] active:bg-[#e64a19] text-white font-bold py-4 rounded-full transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-base"
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            'Lưu Thay Đổi'
                        )}
                    </button>
                </div>
            </div>

            {/* DOB PICKER BOTTOM SHEET */}
            <AnimatePresence>
                {showDobPicker && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowDobPicker(false)}
                            className="fixed inset-0 bg-black/50 z-[60]"
                        />
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                            className="fixed bottom-0 left-0 right-0 bg-white z-[70] rounded-t-3xl overflow-hidden pb-8"
                        >
                            {/* Toolbar */}
                            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                                <button
                                    onClick={() => setShowDobPicker(false)}
                                    className="text-gray-600 font-medium text-sm"
                                >
                                    Hủy
                                </button>
                                <span className="font-bold text-gray-900">Chọn ngày sinh</span>
                                <button
                                    onClick={handleDobConfirm}
                                    className="text-[#ff5722] font-bold text-sm"
                                >
                                    Xong
                                </button>
                            </div>

                            {/* Picker CONTENT */}
                            <div className="p-6">
                                <div className="relative flex justify-center h-[200px]">
                                    {/* Unified Selection Bar - CENTERED */}
                                    <div className="absolute top-1/2 left-4 right-4 h-[36px] -mt-[18px] bg-gray-100 rounded-lg pointer-events-none z-0" />

                                    <div className="flex w-full z-10 px-4">
                                        <WheelColumn items={days} selected={day} onSelect={setDay} loop={true} />
                                        <div className="w-4"></div>
                                        <WheelColumn items={months} selected={month} onSelect={setMonth} label="tháng" loop={true} />
                                        <div className="w-4"></div>
                                        <WheelColumn items={years} selected={year} onSelect={setYear} loop={false} />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default EditProfileScreen;
