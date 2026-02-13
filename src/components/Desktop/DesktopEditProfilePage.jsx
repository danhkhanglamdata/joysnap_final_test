import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, ChevronLeft, User, Calendar, Mail, Upload, X, Check, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import { DEFAULT_AVATAR } from '../../contexts/AuthContext';
import { useUI } from '../../hooks/useUI';
import DesktopNavbar from './DesktopNavbar';

/**
 * DesktopEditProfilePage - BREAKTHROUGH REDESIGN
 * 
 * Features:
 * - Drag & drop avatar upload with animations
 * - Live preview with before/after
 * - Character counter for bio (animated)
 * - Enhanced visual feedback
 * - 2-column layout: Preview (left) + Form (right)
 * - Real-time validation
 */
const DesktopEditProfilePage = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showToast } = useUI();

    // Form State
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [username, setUsername] = useState('');
    const [bio, setBio] = useState('');
    const [avatar, setAvatar] = useState('');
    const [oldAvatar, setOldAvatar] = useState(''); // For before/after

    // Date Fields
    const [dobDay, setDobDay] = useState('');
    const [dobMonth, setDobMonth] = useState('');
    const [dobYear, setDobYear] = useState('');

    // UI State
    const [isLoading, setIsLoading] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [showBeforeAfter, setShowBeforeAfter] = useState(false);
    const [hasChanges, setHasChanges] = useState(false);

    const avatarInputRef = useRef(null);
    const dropZoneRef = useRef(null);

    // Load initial data
    useEffect(() => {
        const savedUser = user || JSON.parse(localStorage.getItem('Joysnap_user'));

        if (savedUser) {
            setFirstName(savedUser.firstName || 'Danh');
            setLastName(savedUser.lastName || 'Khang');
            setUsername(savedUser.username || 'khanghehe');
            setBio(savedUser.bio || '');
            setAvatar(savedUser.avatar || DEFAULT_AVATAR);
            setOldAvatar(savedUser.avatar || DEFAULT_AVATAR);

            // Parse DOB
            if (savedUser.dob) {
                const parts = savedUser.dob.split('/');
                if (parts.length === 3) {
                    setDobDay(parts[0]);
                    setDobMonth(parts[1]);
                    setDobYear(parts[2]);
                }
            } else {
                setDobDay('01');
                setDobMonth('01');
                setDobYear('2000');
            }
        }
    }, [user]);

    // Track changes
    useEffect(() => {
        setHasChanges(avatar !== oldAvatar || bio.length > 0);
    }, [avatar, bio, oldAvatar]);

    // Avatar upload with progress simulation
    const handleAvatarUpload = (file) => {
        if (!file) return;

        // Validate
        if (!file.type.startsWith('image/')) {
            showToast('Vui lòng chọn file ảnh', 'error');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            showToast('Ảnh quá lớn! Tối đa 5MB', 'error');
            return;
        }

        // Simulate upload progress
        setUploadProgress(0);
        const interval = setInterval(() => {
            setUploadProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 10;
            });
        }, 100);

        const reader = new FileReader();
        reader.onloadend = () => {
            setTimeout(() => {
                setAvatar(reader.result);
                setShowBeforeAfter(true);
                setUploadProgress(0);
                showToast('Ảnh đã được cập nhật!', 'success');
            }, 1200);
        };
        reader.readAsDataURL(file);
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        handleAvatarUpload(file);
    };

    // Drag & Drop handlers
    const handleDragEnter = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        const file = e.dataTransfer.files[0];
        handleAvatarUpload(file);
    };

    // Save handler
    const handleSave = () => {
        // Validation
        if (!firstName || !lastName) {
            showToast('Vui lòng nhập họ và tên', 'error');
            return;
        }

        const day = parseInt(dobDay);
        const month = parseInt(dobMonth);
        const year = parseInt(dobYear);

        if (!dobDay || !dobMonth || !dobYear || day < 1 || day > 31 || month < 1 || month > 12 || year < 1900) {
            showToast('Vui lòng nhập ngày sinh hợp lệ', 'error');
            return;
        }

        setIsLoading(true);

        setTimeout(() => {
            const formattedDob = `${dobDay.padStart(2, '0')}/${dobMonth.padStart(2, '0')}/${dobYear}`;
            const updatedUser = {
                ...(user || JSON.parse(localStorage.getItem('Joysnap_user'))),
                firstName,
                lastName,
                username,
                bio,
                dob: formattedDob,
                avatar
            };

            localStorage.setItem('Joysnap_user', JSON.stringify(updatedUser));
            setIsLoading(false);
            showToast('Cập nhật thành công! 🎉', 'success');
            navigate(-1);
        }, 800);
    };

    const bioMaxLength = 200;
    const bioProgress = (bio.length / bioMaxLength) * 100;
    const bioColor = bio.length > bioMaxLength * 0.9
        ? 'text-red-500'
        : bio.length > bioMaxLength * 0.7
            ? 'text-orange-500'
            : 'text-green-500';

    return (
        <div className="min-h-screen bg-[#faf9f9]">
            <DesktopNavbar />

            <main className="max-w-6xl mx-auto px-8 py-8">
                {/* HEADER */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate(-1)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <ChevronLeft className="w-6 h-6 text-gray-600" />
                        </button>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Chỉnh sửa hồ sơ</h1>
                            <p className="text-gray-500 mt-1">Cập nhật thông tin cá nhân của bạn</p>
                        </div>
                    </div>

                    {hasChanges && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="px-4 py-2 bg-orange-50 border border-orange-200 rounded-lg text-sm text-orange-700 font-medium"
                        >
                            <AlertCircle className="w-4 h-4 inline mr-2" />
                            Có thay đổi chưa lưu
                        </motion.div>
                    )}
                </div>

                <div className="grid grid-cols-12 gap-8">
                    {/* LEFT - AVATAR PREVIEW */}
                    <div className="col-span-4">
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 stick top-24">
                            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-6 flex items-center gap-2">
                                <Camera className="w-4 h-4" />
                                Ảnh đại diện
                            </h2>

                            {/* DRAG & DROP ZONE */}
                            <div
                                ref={dropZoneRef}
                                onDragEnter={handleDragEnter}
                                onDragLeave={handleDragLeave}
                                onDragOver={handleDragOver}
                                onDrop={handleDrop}
                                className={`relative border-2 border-dashed rounded-2xl p-6 transition-all ${isDragging
                                    ? 'border-[#ff5722] bg-orange-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                {/* Avatar Preview */}
                                <div className="flex flex-col items-center gap-4">
                                    <div className="relative">
                                        <motion.img
                                            key={avatar}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ duration: 0.3 }}
                                            src={avatar}
                                            alt="Avatar"
                                            className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-lg"
                                        />

                                        {/* Upload Progress */}
                                        {uploadProgress > 0 && uploadProgress < 100 && (
                                            <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full">
                                                <div className="text-center">
                                                    <div className="text-white font-bold text-lg">{uploadProgress}%</div>
                                                    <div className="w-24 h-1 bg-gray-300 rounded-full mt-2 overflow-hidden">
                                                        <motion.div
                                                            className="h-full bg-[#ff5722]"
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${uploadProgress}%` }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="text-center space-y-2">
                                        <button
                                            onClick={() => avatarInputRef.current?.click()}
                                            className="w-full bg-[#ff5722] hover:bg-[#f4511e] text-white font-semibold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2"
                                        >
                                            <Upload className="w-5 h-5" />
                                            Tải ảnh lên
                                        </button>

                                        <p className="text-xs text-gray-400">
                                            hoặc kéo thả ảnh vào đây
                                        </p>

                                        <p className="text-xs text-gray-500">
                                            JPG, PNG • Tối đa 5MB
                                        </p>
                                    </div>

                                    <input
                                        ref={avatarInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={handleAvatarChange}
                                        className="hidden"
                                    />
                                </div>

                                {/* Drag Overlay */}
                                {isDragging && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-orange-50/90 rounded-2xl">
                                        <div className="text-center">
                                            <Upload className="w-12 h-12 text-[#ff5722] mx-auto mb-2" />
                                            <p className="font-semibold text-[#ff5722]">Thả ảnh vào đây</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Before/After Toggle */}
                            {showBeforeAfter && avatar !== oldAvatar && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-4 p-4 bg-gray-50 rounded-xl"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-sm font-semibold text-gray-700">So sánh</span>
                                        <button
                                            onClick={() => setAvatar(oldAvatar)}
                                            className="text-xs text-gray-500 hover:text-gray-700"
                                        >
                                            Hoàn tác
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="text-center">
                                            <img
                                                src={oldAvatar}
                                                alt="Old"
                                                className="w-16 h-16 rounded-full mx-auto mb-1 object-cover border-2 border-gray-200"
                                            />
                                            <span className="text-xs text-gray-500">Cũ</span>
                                        </div>
                                        <div className="text-center">
                                            <img
                                                src={avatar}
                                                alt="New"
                                                className="w-16 h-16 rounded-full mx-auto mb-1 object-cover border-2 border-[#ff5722]"
                                            />
                                            <span className="text-xs text-[#ff5722] font-semibold">Mới</span>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT - FORM */}
                    <div className="col-span-8">
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-6 flex items-center gap-2">
                                <User className="w-4 h-4" />
                                Thông tin cá nhân
                            </h2>

                            <div className="space-y-6">
                                {/* NAME */}
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField
                                        label="Họ"
                                        required
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                        placeholder="Nguyễn"
                                    />
                                    <FormField
                                        label="Tên"
                                        required
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                        placeholder="Văn A"
                                    />
                                </div>

                                {/* USERNAME - Display only, cannot be changed */}
                                <FormField
                                    label="Tên người dùng"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="username"
                                    prefix="@"
                                    disabled
                                    helperText="Tên người dùng và email không thể thay đổi"
                                />

                                {/* BIO with Character Counter */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700 flex items-center justify-between">
                                        <span>Giới thiệu bản thân</span>
                                        <span className={`text-xs font-mono ${bioColor}`}>
                                            {bio.length}/{bioMaxLength}
                                        </span>
                                    </label>
                                    <textarea
                                        value={bio}
                                        onChange={(e) => setBio(e.target.value.slice(0, bioMaxLength))}
                                        placeholder="Viết vài dòng về bản thân..."
                                        rows={4}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all text-gray-900 resize-none"
                                    />
                                    {/* Progress Bar */}
                                    <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                                        <motion.div
                                            className={`h-full ${bioProgress > 90 ? 'bg-red-500' : bioProgress > 70 ? 'bg-orange-500' : 'bg-green-500'
                                                }`}
                                            initial={{ width: 0 }}
                                            animate={{ width: `${bioProgress}%` }}
                                            transition={{ duration: 0.2 }}
                                        />
                                    </div>
                                </div>

                                {/* DOB */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        Ngày sinh <span className="text-red-500">*</span>
                                    </label>
                                    <div className="grid grid-cols-3 gap-3">
                                        <input
                                            type="number"
                                            value={dobDay}
                                            onChange={(e) => setDobDay(e.target.value)}
                                            placeholder="Ngày"
                                            min="1"
                                            max="31"
                                            className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all text-gray-900 text-center"
                                        />
                                        <input
                                            type="number"
                                            value={dobMonth}
                                            onChange={(e) => setDobMonth(e.target.value)}
                                            placeholder="Tháng"
                                            min="1"
                                            max="12"
                                            className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all text-gray-900 text-center"
                                        />
                                        <input
                                            type="number"
                                            value={dobYear}
                                            onChange={(e) => setDobYear(e.target.value)}
                                            placeholder="Năm"
                                            min="1900"
                                            max={new Date().getFullYear()}
                                            className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all text-gray-900 text-center"
                                        />
                                    </div>
                                </div>

                                {/* ACTION BUTTONS */}
                                <div className="flex gap-3 pt-6 border-t border-gray-100">
                                    <button
                                        onClick={() => navigate(-1)}
                                        className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 rounded-xl transition-all"
                                    >
                                        Hủy
                                    </button>
                                    <button
                                        onClick={handleSave}
                                        disabled={isLoading}
                                        className="flex-1 bg-[#ff5722] hover:bg-[#f4511e] text-white font-bold py-3 rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {isLoading ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                Đang lưu...
                                            </>
                                        ) : (
                                            <>
                                                <Check className="w-5 h-5" />
                                                Lưu thay đổi
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

// FormField Component
const FormField = ({ label, required, value, onChange, placeholder, type = 'text', prefix, disabled, helperText, icon }) => {
    return (
        <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <div className="relative">
                {icon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2">
                        {icon}
                    </div>
                )}
                {prefix && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">
                        {prefix}
                    </div>
                )}
                <input
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    disabled={disabled}
                    className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all text-gray-900 ${icon ? 'pl-10' : ''
                        } ${prefix ? 'pl-8' : ''} ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
                />
            </div>
            {helperText && (
                <p className="text-xs text-gray-500">{helperText}</p>
            )}
        </div>
    );
};

export default DesktopEditProfilePage;
