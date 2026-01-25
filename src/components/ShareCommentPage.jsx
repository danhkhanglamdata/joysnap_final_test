
import React, { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, User, UserX, Lock, Globe, Camera, X, Play, ImageIcon, FileVideo } from 'lucide-react';
import { motion } from 'framer-motion';

import GifPicker from './GifPicker';

/**
 * ShareCommentPage - Full page for sharing comments/emotions
 * 
 * Features:
 * - Profile/Anonymous mode toggle
 * - Host-only/Public visibility toggle
 * - Unlimited text input
 * - Upload 1 media file (image/video/GIF)
 * - Preview uploaded media
 */
const ShareCommentPage = ({ onBack }) => {
    const navigate = useNavigate();
    const location = useLocation();

    // Form state
    const [mode, setMode] = useState('profile');
    const [visibility, setVisibility] = useState('host-only');
    const [message, setMessage] = useState('');
    const [error, setError] = useState(''); // Error state for validation
    const [mediaFile, setMediaFile] = useState(null);
    const [showGifPicker, setShowGifPicker] = useState(false); // GIF Picker State
    const [showMediaSheet, setShowMediaSheet] = useState(false); // Media Sheet State

    // Refs for file inputs
    const imageInputRef = useRef(null);
    const cameraInputRef = useRef(null); // New Camera Input
    const videoInputRef = useRef(null);

    // Get event data
    const eventData = location.state?.eventData || {};

    // --- MEDIA HANDLING ---
    const handleFileSelect = (e, type) => {
        const file = e.target.files[0];
        if (!file) return;

        // Size check (50MB)
        if (file.size > 50 * 1024 * 1024) {
            alert('File quá lớn! Vui lòng chọn file nhỏ hơn 50MB');
            return;
        }

        const preview = URL.createObjectURL(file);
        setMediaFile({
            file,
            type, // 'image' or 'video'
            preview,
            name: file.name
        });

        // Close sheet if open
        setShowMediaSheet(false);
    };

    // Open GIF Picker
    const handleGifClick = () => {
        setShowGifPicker(true);
    };

    // Handle GIF Selection
    const handleGifSelect = (gif) => {
        const gifUrl = gif.images.original.url;
        setMediaFile({
            type: 'gif',
            preview: gifUrl,
            id: gif.id,
            name: 'funny.gif'
        });
        setShowGifPicker(false);
    };

    const handleRemoveMedia = () => {
        if (mediaFile?.preview && !mediaFile.type.includes('gif')) {
            URL.revokeObjectURL(mediaFile.preview);
        }
        setMediaFile(null);
    };

    // --- SUBMIT ---
    const handleSubmit = () => {
        // Validation: Message is REQUIRED only if NO media is selected
        if (!mediaFile && !message.trim()) {
            setError('Bạn hãy nhập nội dung hoặc chọn hình ảnh/video nhé');
            return;
        }

        const newComment = {
            id: Date.now(),
            content: message,
            type: mediaFile ? (mediaFile.type === 'video' ? 'video' : (mediaFile.type === 'gif' ? 'gif' : 'image')) : 'text',
            mediaUrl: mediaFile ? mediaFile.preview : null,
            user: {
                name: mode === 'anonymous' ? 'Người ẩn danh' : 'Tôi',
                avatar: mode === 'anonymous' ? 'https://i.pravatar.cc/150?img=0' : 'https://i.pravatar.cc/150?img=99'
            },
            visibility,
            isMine: true,
            timestamp: new Date().toISOString()
        };

        navigate('/event/comments', {
            state: { newComment, event: eventData },
            replace: true
        });
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Header */}
            <div className="sticky top-0 z-50 bg-white border-b border-gray-100 flex items-center justify-between px-4 py-3" style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                <button onClick={() => navigate(-1)} className="text-gray-500 font-medium text-sm">Hủy</button>
                <h1 className="font-bold text-gray-900">Chia sẻ cảm xúc</h1>
                <button onClick={handleSubmit} className="text-[#ff5722] font-bold text-sm">Đăng</button>
            </div>

            <div className="flex-1 overflow-y-auto py-2 flex flex-col gap-2">

                {/* 1. Mode Toggle */}
                <div className="px-4">
                    <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                        Chế độ hiển thị
                    </label>
                    <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
                        <button
                            onClick={() => setMode('profile')}
                            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${mode === 'profile'
                                ? 'bg-white shadow text-gray-900'
                                : 'text-gray-500'
                                }`}
                        >
                            <User className="w-4 h-4 inline mr-1.5" />
                            Dùng profile
                        </button>
                        <button
                            onClick={() => setMode('anonymous')}
                            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${mode === 'anonymous'
                                ? 'bg-white shadow text-gray-900'
                                : 'text-gray-600'
                                }`}
                        >
                            <UserX className="w-4 h-4 inline mr-1.5" />
                            Ẩn danh
                        </button>
                    </div>
                </div>

                {/* 2. Visibility Toggle */}
                <div className="px-4">
                    <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                        Ai có thể xem?
                    </label>
                    <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
                        <button
                            onClick={() => setVisibility('host-only')}
                            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${visibility === 'host-only'
                                ? 'bg-white shadow text-gray-900'
                                : 'text-gray-600'
                                }`}
                        >
                            <Lock className="w-4 h-4 inline mr-1.5" />
                            Chỉ host thấy
                        </button>
                        <button
                            onClick={() => setVisibility('public')}
                            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${visibility === 'public'
                                ? 'bg-white shadow text-gray-900'
                                : 'text-gray-600'
                                }`}
                        >
                            <Globe className="w-4 h-4 inline mr-1.5" />
                            Mọi người thấy
                        </button>
                    </div>
                </div>

                {/* 3. Media Selection */}
                <div className="px-4">
                    <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                        Đính kèm
                    </label>
                    {!mediaFile ? (
                        <div className="flex gap-2">
                            {/* Unified Image/Video Button */}
                            <button
                                onClick={() => setShowMediaSheet(true)}
                                className="flex-1 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl flex items-center justify-center gap-2 border border-gray-200 transition-all"
                            >
                                <ImageIcon className="w-5 h-5 text-gray-700" />
                                <span className="text-sm font-medium text-gray-700">Ảnh / Video</span>
                            </button>

                            {/* GIF Button */}
                            <button
                                onClick={handleGifClick}
                                className="flex-1 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl flex items-center justify-center gap-2 border border-gray-200 transition-all"
                            >
                                <div className="border border-gray-700 rounded px-0.5 text-[9px] font-bold text-gray-700 leading-none">GIF</div>
                                <span className="text-sm font-medium text-gray-700">GIF</span>
                            </button>

                            {/* Hidden Inputs */}
                            <input
                                ref={imageInputRef}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => handleFileSelect(e, 'image')}
                            />
                            <input
                                ref={cameraInputRef}
                                type="file"
                                accept="image/*"
                                capture="environment"
                                className="hidden"
                                onChange={(e) => handleFileSelect(e, 'image')}
                            />
                            <input
                                ref={videoInputRef}
                                type="file"
                                accept="video/*"
                                className="hidden"
                                onChange={(e) => handleFileSelect(e, 'video')}
                            />
                        </div>
                    ) : (
                        <div className="relative rounded-xl overflow-hidden bg-black border border-gray-200">
                            {/* Preview Logic */}
                            {mediaFile.type === 'video' ? (
                                <video src={mediaFile.preview} className="w-full h-64 object-contain" controls />
                            ) : (
                                <img src={mediaFile.preview} className="w-full h-64 object-contain" alt="Preview" />
                            )}
                            <button
                                onClick={handleRemoveMedia}
                                className="absolute top-2 right-2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white backdrop-blur-sm hover:bg-black/70"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div>

                {/* 4. Message Input */}
                <div className="px-4">
                    <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                        Lời nhắn {!mediaFile && <span className="text-red-500">*</span>}
                    </label>
                    <textarea
                        value={message}
                        onChange={(e) => {
                            setMessage(e.target.value);
                            if (error) setError(''); // Clear error when typing
                        }}
                        placeholder="Chia sẻ cảm xúc của bạn..."
                        className={`w-full h-32 bg-gray-50 border rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none resize-none transition-all ${error ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-gray-200 focus:border-[#ff5722] focus:ring-1 focus:ring-[#ff5722]'
                            }`}
                    />
                    {/* Inline Error Message */}
                    {error && (
                        <motion.p
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-500 text-xs mt-1.5 font-medium flex items-center gap-1"
                        >
                            <span className="inline-block w-1 h-1 rounded-full bg-red-500"></span>
                            {error}
                        </motion.p>
                    )}
                </div>

                {/* 5. Bottom Button */}
                <div className="px-4 pt-2 pb-6 mt-auto">
                    <button
                        onClick={handleSubmit}
                        className="w-full py-3.5 bg-[#ff5722] text-white font-bold rounded-xl shadow-lg shadow-orange-200 active:scale-[0.98] transition-all"
                    >
                        Gửi chia sẻ
                    </button>
                </div>
            </div>

            {/* GIF Picker Overlay */}
            <GifPicker
                isOpen={showGifPicker}
                onClose={() => setShowGifPicker(false)}
                onSelect={handleGifSelect}
            />

            {/* Media Selection Sheet */}
            {showMediaSheet && (
                <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div
                        className="absolute inset-0"
                        onClick={() => setShowMediaSheet(false)}
                    ></div>
                    <div className="relative w-full bg-white rounded-t-2xl p-4 animate-in slide-in-from-bottom duration-300">
                        <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6"></div>

                        <div className="space-y-2">
                            {/* Thư viện ảnh */}
                            <button
                                onClick={() => imageInputRef.current?.click()}
                                className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors"
                            >
                                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                                    <ImageIcon className="w-6 h-6 text-blue-600" />
                                </div>
                                <div className="text-left">
                                    <h3 className="font-semibold text-gray-900">Thư viện ảnh</h3>
                                    <p className="text-xs text-gray-500">Chọn ảnh từ thư viện</p>
                                </div>
                            </button>

                            {/* Chụp ảnh */}
                            <button
                                onClick={() => cameraInputRef.current?.click()}
                                className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors"
                            >
                                <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center">
                                    <Camera className="w-6 h-6 text-purple-600" />
                                </div>
                                <div className="text-left">
                                    <h3 className="font-semibold text-gray-900">Chụp ảnh</h3>
                                    <p className="text-xs text-gray-500">Mở camera để chụp ảnh</p>
                                </div>
                            </button>

                            {/* Video */}
                            <button
                                onClick={() => videoInputRef.current?.click()}
                                className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors"
                            >
                                <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                                    <FileVideo className="w-6 h-6 text-green-600" />
                                </div>
                                <div className="text-left">
                                    <h3 className="font-semibold text-gray-900">Chọn video</h3>
                                    <p className="text-xs text-gray-500">Chọn video từ thư viện</p>
                                </div>
                            </button>
                        </div>

                        <button
                            onClick={() => setShowMediaSheet(false)}
                            className="w-full mt-4 py-3 bg-gray-100 font-semibold text-gray-900 rounded-xl hover:bg-gray-200"
                        >
                            Hủy
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ShareCommentPage;
