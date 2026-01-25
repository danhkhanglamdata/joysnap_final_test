import React, { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, User, UserX, Lock, Globe, Camera, X, Play } from 'lucide-react';
import { motion } from 'framer-motion';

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
    const mediaInputRef = useRef(null);

    // Get event data from navigation state
    const eventData = location.state?.eventData || {};

    // Form state
    const [mode, setMode] = useState('profile'); // 'profile' | 'anonymous'
    const [visibility, setVisibility] = useState('host-only'); // 'host-only' | 'public'
    const [message, setMessage] = useState('');
    const [guestName, setGuestName] = useState(''); // New state for guest name
    const [mediaFile, setMediaFile] = useState(null); // { file, type, preview }

    const { isGuest } = useAuth(); // Import useAuth hook

    /**
     * Handle media file selection
     * Supports: image, video, GIF
     */
    const handleMediaSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        const isImage = file.type.startsWith('image/');
        const isVideo = file.type.startsWith('video/');

        if (!isImage && !isVideo) {
            alert('Chỉ hỗ trợ ảnh, video hoặc GIF');
            return;
        }

        // Validate file size (max 50MB)
        if (file.size > 50 * 1024 * 1024) {
            alert('File quá lớn! Vui lòng chọn file nhỏ hơn 50MB');
            return;
        }

        // Create preview URL
        const preview = URL.createObjectURL(file);
        const type = isVideo ? 'video' : 'image';

        setMediaFile({
            file,
            type,
            preview,
            name: file.name,
            size: file.size
        });
    };

    /**
     * Remove uploaded media
     */
    const handleRemoveMedia = () => {
        if (mediaFile) {
            URL.revokeObjectURL(mediaFile.preview);
            setMediaFile(null);
        }
    };

    /**
     * Submit comment
     */
    const handleSubmit = async () => {
        // Validation
        if (!message.trim() && !mediaFile) {
            alert('Vui lòng nhập nội dung hoặc chọn ảnh/video');
            return;
        }

        // Prepare data
        const formData = new FormData();
        formData.append('eventId', eventData.id);
        formData.append('mode', isGuest ? (guestName.trim() ? 'guest' : 'anonymous') : mode);
        formData.append('guestName', guestName.trim() || 'Ẩn danh');
        formData.append('visibility', visibility);
        formData.append('message', message);

        if (mediaFile) {
            formData.append('media', mediaFile.file);
        }

        // TODO: API call
        console.log('=== COMMENT DATA ===');
        console.log('Is Guest:', isGuest);
        console.log('Display Name:', isGuest ? (guestName.trim() || 'Ẩn danh') : 'User Profile');
        console.log('Mode:', mode);
        console.log('Visibility:', visibility);
        console.log('Message:', message);
        console.log('Media:', mediaFile);

        // Simulate success
        alert('Chia sẻ thành công!');

        // Navigate back to event
        if (onBack) {
            onBack();
        } else {
            navigate(-1);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* ============ HEADER ============ */}
            <div
                className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-gray-100"
                style={{ paddingTop: 'env(safe-area-inset-top)' }}
            >
                <div className="flex items-center justify-between px-4 py-3">
                    <button
                        onClick={() => navigate(-1)}
                        className="text-gray-500 text-sm font-medium"
                    >
                        Hủy
                    </button>
                    <h1 className="text-base font-bold text-gray-900">Chia sẻ cảm xúc</h1>
                    <button
                        onClick={handleSubmit}
                        className="text-[#ff5722] text-sm font-bold"
                    >
                        Xong
                    </button>
                </div>
            </div>

            {/* ============ CONTENT ============ */}
            <div className="flex-1 overflow-y-auto pb-6">

                {/* Guest Name Input - Only for Guests */}
                {isGuest && (
                    <div className="px-4 pt-4 pb-2">
                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                            Bạn tên là gì? (Tùy chọn)
                        </label>
                        <input
                            type="text"
                            value={guestName}
                            onChange={(e) => setGuestName(e.target.value)}
                            placeholder="Nhập tên để mọi người biết bạn là ai..."
                            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-[#ff5722] focus:ring-2 focus:ring-orange-100 transition-all font-medium"
                        />
                        <p className="text-[10px] text-gray-500 mt-2 italic leading-tight">
                            * Nếu bạn không nhập tên, hệ thống sẽ tự động hiển thị bạn là <strong>"Ẩn danh"</strong>.
                        </p>
                    </div>
                )}

                {/* Mode Toggle - Hide or disable for guest since they use Name input */}
                {!isGuest && (
                    <div className="px-4 pt-4 pb-3">
                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                            Chế độ hiển thị
                        </label>
                        <div className="flex gap-2 p-1 bg-gray-100 rounded-full">
                            <button
                                onClick={() => setMode('profile')}
                                className={`flex-1 py-2.5 rounded-full text-sm font-medium transition-all ${mode === 'profile'
                                    ? 'bg-white shadow-sm text-gray-900'
                                    : 'text-gray-600'
                                    }`}
                            >
                                <User className="w-4 h-4 inline mr-1.5" />
                                Dùng profile
                            </button>
                            <button
                                onClick={() => setMode('anonymous')}
                                className={`flex-1 py-2.5 rounded-full text-sm font-medium transition-all ${mode === 'anonymous'
                                    ? 'bg-white shadow-sm text-gray-900'
                                    : 'text-gray-600'
                                    }`}
                            >
                                <UserX className="w-4 h-4 inline mr-1.5" />
                                Ẩn danh
                            </button>
                        </div>
                    </div>
                )}

                {/* Visibility Toggle */}
                <div className="px-4 pb-4">
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Ai có thể xem?
                    </label>
                    <div className="flex gap-2 p-1 bg-gray-100 rounded-full">
                        <button
                            onClick={() => setVisibility('host-only')}
                            className={`flex-1 py-2.5 rounded-full text-sm font-medium transition-all ${visibility === 'host-only'
                                ? 'bg-white shadow-sm text-gray-900'
                                : 'text-gray-600'
                                }`}
                        >
                            <Lock className="w-4 h-4 inline mr-1.5" />
                            Chỉ host thấy
                        </button>
                        <button
                            onClick={() => setVisibility('public')}
                            className={`flex-1 py-2.5 rounded-full text-sm font-medium transition-all ${visibility === 'public'
                                ? 'bg-white shadow-sm text-gray-900'
                                : 'text-gray-600'
                                }`}
                        >
                            <Globe className="w-4 h-4 inline mr-1.5" />
                            Mọi người thấy
                        </button>
                    </div>
                </div>

                {/* Media Upload */}
                <div className="px-4 pb-4">
                    {!mediaFile ? (
                        <button
                            onClick={() => mediaInputRef.current?.click()}
                            className="w-full flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors border border-gray-200"
                        >
                            <Camera className="w-5 h-5 text-gray-700" />
                            <span className="text-sm font-semibold text-gray-900">
                                Thêm ảnh/video/GIF
                            </span>
                        </button>
                    ) : (
                        <div className="relative rounded-xl overflow-hidden border border-gray-200">
                            {/* Media Preview */}
                            {mediaFile.type === 'image' ? (
                                <img
                                    src={mediaFile.preview}
                                    alt="Preview"
                                    className="w-full h-48 object-cover"
                                />
                            ) : (
                                <div className="relative w-full h-48 bg-black">
                                    <video
                                        src={mediaFile.preview}
                                        className="w-full h-full object-contain"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                        <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                                            <Play className="w-6 h-6 text-gray-900 ml-0.5" fill="currentColor" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Remove button */}
                            <button
                                onClick={handleRemoveMedia}
                                className="absolute top-2 right-2 w-8 h-8 bg-black/60 rounded-full flex items-center justify-center hover:bg-black/80 transition-colors"
                            >
                                <X className="w-5 h-5 text-white" strokeWidth={2} />
                            </button>
                        </div>
                    )}

                    {/* Hidden file input */}
                    <input
                        ref={mediaInputRef}
                        type="file"
                        accept="image/*,video/*"
                        onChange={handleMediaSelect}
                        className="hidden"
                    />
                </div>

                {/* Message Input */}
                <div className="px-4">
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Lời nhắn
                    </label>
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Chia sẻ cảm xúc của bạn về sự kiện này..."
                        rows={10}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-[#ff5722] focus:ring-2 focus:ring-orange-100 transition-all resize-none"
                        style={{
                            wordBreak: 'break-word',
                            overflowWrap: 'break-word'
                        }}
                    />
                    <p className="text-xs text-gray-500 mt-1.5">
                        Không giới hạn ký tự
                    </p>
                </div>

                {/* Info Note */}
                <div className="px-4 pt-4">
                    <div className={`${isGuest ? 'bg-orange-50 border-orange-200' : 'bg-blue-50 border-blue-200'} border rounded-xl p-3`}>
                        <p className={`text-xs ${isGuest ? 'text-orange-800' : 'text-blue-800'}`}>
                            💡 <strong>Lưu ý:</strong> {
                                isGuest
                                    ? 'Bạn đang chia sẻ dưới tư cách Khách. Hãy đăng ký tài khoản để quản lý các kỷ niệm của bạn tốt hơn!'
                                    : (visibility === 'host-only'
                                        ? 'Chỉ người tạo sự kiện mới thấy được chia sẻ của bạn.'
                                        : 'Tất cả mọi người tham gia sự kiện đều có thể xem chia sẻ của bạn.')
                            }
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShareCommentPage;
