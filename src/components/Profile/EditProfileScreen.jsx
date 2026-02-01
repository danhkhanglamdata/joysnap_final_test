import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Camera, Eye, EyeOff, Calendar, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';

// ============ HELPER COMPONENTS ============
const ITEM_HEIGHT = 40;
const VISIBLE_ITEMS = 5;

const WheelColumn = ({ items, selected, onSelect, label, loop = false }) => {
    const containerRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);

    // Create a large list for looping effect
    const loopedItems = loop
        ? Array.from({ length: 40 }).flatMap(() => items) // Repeat 40 times -> enough for smooth infinite feel
        : items;

    // Calculate initial scroll position to start in the middle of the loop
    const initialScrollRef = useRef(false);

    useEffect(() => {
        if (containerRef.current && !initialScrollRef.current) {
            let targetIndex;

            if (loop) {
                // Find the instance of 'selected' closest to the middle of the huge list
                const middleSet = 20; // roughly middle multiplier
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
    }, []); // Run once on mount to set initial position

    const handleScroll = (e) => {
        if (webTimeout.current) clearTimeout(webTimeout.current);

        // Calculate centered selection
        const scrollTop = e.target.scrollTop;
        const index = Math.round(scrollTop / ITEM_HEIGHT);

        webTimeout.current = setTimeout(() => {
            const actualItem = loopedItems[index]; // Even if index is large, this accesses the correct value
            if (actualItem && actualItem !== selected) {
                onSelect(actualItem);
            }
        }, 100);
    };

    const webTimeout = useRef(null);

    return (
        <div className="h-[200px] relative flex-1 overflow-hidden cursor-grab active:cursor-grabbing z-10 w-full">
            <div
                ref={containerRef}
                onScroll={handleScroll}
                className="absolute inset-0 overflow-y-auto snap-y snap-mandatory no-scrollbar z-20 py-[80px]" // 200px height / 2 = 100px center. Item 40px. 100 - 20 = 80px padding. Perfect Center.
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

// ============ MAIN COMPONENT ============
const EditProfileScreen = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    // Form State
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [avatar, setAvatar] = useState('');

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
        const savedUser = user || JSON.parse(localStorage.getItem('joysnap_user'));

        if (savedUser) {
            setFirstName(savedUser.firstName || 'Danh');
            setLastName(savedUser.lastName || 'Khang');
            setUsername(savedUser.username || 'khanghehe');
            setPassword(savedUser.password || 'password123');
            setAvatar(savedUser.avatar || 'https://i.pravatar.cc/150?img=12');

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

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) {
            alert('Ảnh quá lớn!');
            return;
        }
        const reader = new FileReader();
        reader.onloadend = () => setAvatar(reader.result);
        reader.readAsDataURL(file);
    };

    const handleDobConfirm = () => {
        const formatted = `${day}/${month}/${year}`;
        setDisplayDob(formatted);
        setShowDobPicker(false);
    };

    const handleSave = () => {
        setIsLoading(true);
        setTimeout(() => {
            const updatedUser = {
                ...(user || JSON.parse(localStorage.getItem('joysnap_user'))),
                firstName,
                lastName,
                dob: displayDob,
                avatar
            };

            localStorage.setItem('joysnap_user', JSON.stringify(updatedUser));
            setIsLoading(false);
            navigate(-1);
        }, 800);
    };

    return (
        <div className="min-h-screen bg-white">
            <style>{`
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>

            {/* HEADER */}
            <div className="sticky top-0 z-50 bg-white border-b border-gray-100 flex items-center justify-between px-4 py-3" style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                <button
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all"
                >
                    <ChevronLeft className="w-6 h-6 text-gray-900" />
                </button>
                <h1 className="text-base font-bold text-gray-900">Chỉnh sửa hồ sơ</h1>
                <div className="w-10 h-10"></div>
            </div>

            <div className="px-4 py-6 pb-24">
                {/* AVATAR */}
                <div className="flex flex-col items-center mb-8">
                    <div className="relative w-24 h-24 mb-3">
                        <img
                            src={avatar}
                            alt="Profile"
                            className="w-full h-full rounded-full object-cover border-4 border-white shadow-lg"
                        />
                        <button
                            onClick={() => avatarInputRef.current?.click()}
                            className="absolute bottom-0 right-0 w-8 h-8 bg-[#ff5722] rounded-full flex items-center justify-center shadow-md hover:bg-[#f4511e]"
                        >
                            <Camera className="w-4 h-4 text-white" />
                        </button>
                        <input
                            ref={avatarInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleAvatarChange}
                            className="hidden"
                        />
                    </div>
                </div>

                {/* FORM */}
                <div className="space-y-6">

                    {/* HỌ & TÊN */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Họ</label>
                            <input
                                type="text"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all font-medium text-gray-900"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Tên</label>
                            <input
                                type="text"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all font-medium text-gray-900"
                            />
                        </div>
                    </div>

                    {/* USERNAME (READONLY) */}
                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-gray-700 ml-1">Tên đăng nhập</label>
                        <div className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-xl text-gray-900 font-medium select-none">
                            {username}
                        </div>
                    </div>

                    {/* DOB */}
                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-gray-700 ml-1">Ngày sinh</label>
                        <div className="relative" onClick={() => setShowDobPicker(true)}>
                            <div className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 font-medium flex items-center justify-between active:bg-gray-50 transition-colors cursor-pointer">
                                <span>{displayDob}</span>
                                <Calendar className="text-gray-400 w-5 h-5" />
                            </div>
                        </div>
                    </div>

                    {/* PASSWORD (READONLY) */}
                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-gray-700 ml-1">Mật khẩu</label>
                        <div className="relative">
                            <div className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-xl text-gray-900 font-medium pr-12 select-none overflow-hidden text-ellipsis whitespace-nowrap">
                                {showPassword ? password : '••••••••••••'}
                            </div>
                            <button
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-0 top-0 bottom-0 px-4 flex items-center justify-center text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        <p className="text-xs text-gray-400 ml-1">Mật khẩu không thể thay đổi ở đây.</p>
                    </div>

                </div>

                {/* SAVE BUTTON */}
                <div className="mt-10">
                    <button
                        onClick={handleSave}
                        disabled={isLoading}
                        className="w-full bg-[#ff5722] hover:bg-[#f4511e] text-white font-bold py-4 rounded-2xl shadow-lg shadow-orange-500/30 transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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
                                    className="text-gray-500 font-medium text-sm"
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
