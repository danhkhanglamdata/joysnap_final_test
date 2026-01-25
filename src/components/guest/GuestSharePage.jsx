import React, { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, User, Camera, X, Play, Image as ImageIcon } from 'lucide-react';

/**
 * GuestSharePage
 * Simplified sharing interface for Guests
 * - Requires "Your Name" (since no account)
 * - Auto-set to "Anonymous" logic or "Guest Name"
 * - Upload Image/Video
 * - Message text
 */
const GuestSharePage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const mediaInputRef = useRef(null);
    const event = location.state?.event || {};

    // Guest Form State
    const [guestName, setGuestName] = useState('');
    const [message, setMessage] = useState('');
    const [mediaFile, setMediaFile] = useState(null); // { file, type, preview }
    const [isSubmitting, setIsSubmitting] = useState(false);

    // --- MEDIA HANDLING (Same as unified page) ---
    const handleMediaSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const isImage = file.type.startsWith('image/');
        const isVideo = file.type.startsWith('video/');

        if (!isImage && !isVideo) {
            alert('Chỉ hỗ trợ file ảnh hoặc video.');
            return;
        }

        const preview = URL.createObjectURL(file);
        setMediaFile({
            file,
            type: isVideo ? 'video' : 'image',
            preview
        });
    };

    const handleRemoveMedia = () => {
        if (mediaFile) URL.revokeObjectURL(mediaFile.preview);
        setMediaFile(null);
    };

    const handleSubmit = async () => {
        if (!guestName.trim()) {
            alert('Vui lòng nhập tên của bạn để mọi người biết ai đang chia sẻ nhé!');
            return;
        }
        if (!message.trim() && !mediaFile) {
            alert('Hãy viết đôi lời nhắn hoặc chọn một bức ảnh đẹp!');
            return;
        }

        setIsSubmitting(true);
        // Simulate API
        // await new Promise(r => setTimeout(r, 1500)); // Removed delay

        // console.log('--- GUEST SUBMISSION ---');
        // console.log('Event:', event.title);
        // console.log('Guest:', guestName);
        // console.log('Message:', message);
        // console.log('Media:', mediaFile);

        // Construct new comment object
        const newComment = {
            id: Date.now(),
            content: message,
            type: mediaFile ? (mediaFile.type === 'video' ? 'video' : 'image') : 'text', // Simplification
            mediaUrl: mediaFile ? mediaFile.preview : null,
            user: {
                name: guestName || 'Khách',
                avatar: 'https://i.pravatar.cc/150?img=0' // Guest avatar placeholder
            },
            visibility: 'public', // Default for guest for now, or add toggle later
            isMine: true,
            timestamp: new Date().toISOString()
        };

        alert('Cảm ơn bạn! Khoảnh khắc đã được chia sẻ thành công.');
        setIsSubmitting(false);

        // Navigate to Comment List to see the result
        // Using replace: true so back button goes to Event Detail, not back to Share form
        navigate('/event/comments', {
            state: {
                newComment,
                fromGuest: true,
                event // KEEP EVENT CONTEXT
            },
            replace: true
        });
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Header */}
            <div className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between" style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                <button
                    onClick={() => navigate(-1)}
                    className="text-gray-500 font-medium text-sm"
                >
                    Hủy
                </button>
                <h1 className="font-bold text-gray-900">Khách Chia Sẻ</h1>
                <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className={`text-[#ff5722] font-bold text-sm ${isSubmitting ? 'opacity-50' : ''}`}
                >
                    {isSubmitting ? 'Đang gửi...' : 'Đăng'}
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">

                {/* 1. Guest Identification (Required) */}
                <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">
                        Tên của bạn <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            value={guestName}
                            onChange={(e) => setGuestName(e.target.value)}
                            placeholder="VD: Bạn A, Người lạ tốt bụng..."
                            className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-[#ff5722] focus:border-[#ff5722] block w-full pl-10 p-3 outline-none transition-all"
                        />
                    </div>
                </div>

                {/* 2. Message Input */}
                <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">
                        Lời nhắn
                    </label>
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={`Gửi lời chúc đến ${event.title || 'mọi người'}...`}
                        rows={4}
                        className="block w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-[#ff5722] focus:border-[#ff5722] outline-none resize-none"
                    />
                </div>

                {/* 3. Media Upload */}
                <div>
                    {!mediaFile ? (
                        <button
                            onClick={() => mediaInputRef.current?.click()}
                            className="w-full flex flex-col items-center justify-center gap-2 py-8 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl active:bg-gray-100 transition-colors"
                        >
                            <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center">
                                <ImageIcon className="w-6 h-6 text-[#ff5722]" />
                            </div>
                            <span className="text-sm font-medium text-gray-600">Thêm hình ảnh / video</span>
                        </button>
                    ) : (
                        <div className="relative rounded-xl overflow-hidden bg-black">
                            {mediaFile.type === 'video' ? (
                                <video src={mediaFile.preview} className="w-full h-64 object-contain" controls />
                            ) : (
                                <img src={mediaFile.preview} className="w-full h-64 object-contain" alt="Preview" />
                            )}
                            <button
                                onClick={handleRemoveMedia}
                                className="absolute top-2 right-2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white backdrop-blur-sm"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                    <input
                        ref={mediaInputRef}
                        type="file"
                        accept="image/*,video/*"
                        className="hidden"
                        onChange={handleMediaSelect}
                    />
                </div>

            </div>
        </div>
    );
};

export default GuestSharePage;
