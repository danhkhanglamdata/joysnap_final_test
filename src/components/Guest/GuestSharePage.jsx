import React, { useState, useRef, Suspense } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { ChevronLeft, User, Image as ImageIcon, X, Repeat2 } from 'lucide-react';
import { motion } from 'framer-motion';

// Lazy load heavy components
const GifPicker = React.lazy(() => import('../Common/GifPicker'));
import MediaPickerSheet from '../Common/MediaPickerSheet';
import { generateVideoThumbnail, flipImageFile, processImageFile } from '../../utils/fileUtils';
import { uploadMedia, createComment } from '../../services/eventService';
import { DEFAULT_AVATAR } from '../../contexts/AuthContext';

const GuestSharePage = () => {
    const navigate = useNavigate();
    const params = useParams();
    const location = useLocation();
    const event = location.state?.event || {};
    const eventId = params.eventId || event.eventId || event.id;

    // Guest Form State
    const [guestName, setGuestName] = useState('');
    const [visibility, setVisibility] = useState('public');
    const [message, setMessage] = useState('');
    const [mediaFile, setMediaFile] = useState(null); // { file, type, preview }
    const [isFlipped, setIsFlipped] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // UI States for Modals
    const [showMediaSheet, setShowMediaSheet] = useState(false);
    const [showGifPicker, setShowGifPicker] = useState(false);

    // Refs
    const imageInputRef = useRef(null);
    const cameraInputRef = useRef(null);
    const videoInputRef = useRef(null);

    const [error, setError] = useState('');

    // --- HANDLERS ---
    const handleFileSelect = async (e, type) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 50 * 1024 * 1024) {
            alert('File quá lớn! Vui lòng chọn file nhỏ hơn 50MB');
            return;
        }

        let processedFile = file;

        // ===== XỬ LÝ ẢNH: JPEG + RESIZE (Giống Twitter) =====
        if (type === 'image') {
            processedFile = await processImageFile(file);
        }

        let preview;
        if (type === 'video') {
            preview = await generateVideoThumbnail(processedFile);
        } else {
            preview = URL.createObjectURL(processedFile);
        }

        setMediaFile({
            file: processedFile,
            type,
            preview,
            name: processedFile.name,
            isUploading: true,
            mediaId: null
        });
        setIsFlipped(false);
        setShowMediaSheet(false);
        setError(''); // Clear error

        // Reset input value
        e.target.value = '';

        // ===== UPLOAD CHỖ NÀY LUÔN =====
        try {
            const uploadRes = await uploadMedia([processedFile]);
            setMediaFile(prev => prev ? {
                ...prev,
                isUploading: false,
                mediaId: uploadRes.media[0].id
            } : null);
        } catch (err) {
            console.error('Immediate upload error:', err);
            setMediaFile(prev => prev ? {
                ...prev,
                isUploading: false,
                error: 'Upload failed'
            } : null);
        }
    };

    const handleGifSelect = async (gif) => {
        try {
            const gifUrl = gif.images.original.url;

            // Set preview immediately
            setMediaFile({
                type: 'gif',
                preview: gifUrl,
                id: gif.id,
                name: 'funny.gif',
                isUploading: true,
                mediaId: null
            });
            setIsFlipped(false);
            setShowGifPicker(false);
            setError('');

            // Fetch the GIF as a blob
            const response = await fetch(gifUrl);
            const blob = await response.blob();
            const file = new File([blob], 'giphy.gif', { type: 'image/gif' });

            // Upload to backend
            const uploadRes = await uploadMedia([file]);

            if (uploadRes.success && uploadRes.media.length > 0) {
                setMediaFile(prev => prev ? {
                    ...prev,
                    isUploading: false,
                    mediaId: uploadRes.media[0].id
                } : null);
            } else {
                throw new Error('Upload failed');
            }
        } catch (err) {
            console.error('Error processing GIF:', err);
            setMediaFile(prev => prev ? {
                ...prev,
                isUploading: false,
                error: 'Failed to upload GIF'
            } : null);
        }
    };

    const handleRemoveMedia = () => {
        if (mediaFile && !mediaFile.type.includes('gif')) {
            URL.revokeObjectURL(mediaFile.preview);
        }
        setMediaFile(null);
        setIsFlipped(false);
    };

    const handleSubmit = async () => {
        if (!message.trim() && !mediaFile) {
            setError('Bạn hãy nhập nội dung hoặc chọn hình ảnh/video nhé');
            return;
        }

        setIsSubmitting(true);
        setError('');

        try {
            if (mediaFile?.isUploading) {
                alert('Vui lòng đợi quá trình upload ảnh/video hoàn tất!');
                setIsSubmitting(false);
                return;
            }

            let mediaId = mediaFile?.mediaId || null;

            // 1. Handle Media Flip (If flipped, we re-upload the flipped version at the end)
            // Note: Ideally flipping should also trigger immediate upload, but let's keep it simple for now
            if (mediaFile && mediaFile.type === 'image' && isFlipped) {
                const flippedFile = await flipImageFile(mediaFile.file);
                const uploadRes = await uploadMedia([flippedFile]);
                mediaId = uploadRes.media[0].id;
            }

            // 2. Validate UPLOAD_TOKEN if media is present
            if (mediaId) {
                // Check if UPLOAD_TOKEN exists (needed for backend to associate media with comment)
                const uploadToken = localStorage.getItem('UPLOAD_TOKEN') ||
                    (document.cookie.match(/UPLOAD_TOKEN=([^;]+)/) || [])[1];

                if (!uploadToken) {
                    console.error('[Guest Submit] No UPLOAD_TOKEN found but media ID exists!');
                    setError('Lỗi: Không tìm thấy phiên upload. Vui lòng thử upload lại.');
                    setIsSubmitting(false);
                    return;
                }

                console.log('[Guest Submit] UPLOAD_TOKEN verified:', uploadToken);
            }

            // 3. Prepare Comment Data
            // Prefix guest name to message if provided
            const displayedName = guestName.trim() || 'Người ẩn danh';
            const finalContent = message.trim();

            const commentPayload = {
                owner: displayedName,
                content: finalContent || (mediaId ? '' : 'Sent a media'),
                eventId: eventId,
                isAnonymous: true, // Guests are always anonymous in the system's eyes if no token
                media: mediaId,
                isPrivate: visibility === 'host-only'
            };

            // 4. Create Comment via API
            const response = await createComment(commentPayload);

            if (response.success) {
                // Construct local comment object for UI (matching Masonry style)
                const newComment = {
                    id: response.comment.id || Date.now(),
                    content: message, // Original message for local UI display
                    type: mediaFile ? (mediaFile.type === 'video' ? 'video' : (mediaFile.type === 'gif' ? 'gif' : 'image')) : 'text',
                    mediaUrl: mediaFile?.type === 'gif' ? mediaFile.preview : (response.comment.media || mediaFile?.preview),
                    user: {
                        name: displayedName,
                        avatar: DEFAULT_AVATAR
                    },
                    visibility: visibility,
                    isMine: true,
                    timestamp: new Date().toISOString()
                };

                // 5. Navigate to Thanks Reveal Flow
                const mockThanksCard = event?.thanksCard || {
                    template: {
                        id: 'hoamai',
                        name: 'Hoa Mai',
                        front: '/thankscard-front.png',
                        back: '/thankscard-template.png'
                    },
                    message: event.thanksMessage || 'Cảm ơn bạn đã tham gia sự kiện và chia sẻ những khoảnh khắc tuyệt vời này! ❤️',
                    imagePreview: event?.authorAvatar || DEFAULT_AVATAR
                };

                navigate(`/event/${eventId}/thanks/reveal`, {
                    state: {
                        eventId: eventId,
                        eventData: event,
                        nextPath: `/event/${eventId}/comments`,
                        nextState: { newComment, event, fromGuest: true }
                    },
                    replace: true
                });
            }
        } catch (err) {
            console.error('Guest submit error:', err);
            setError(err.message || 'Có lỗi xảy ra khi gửi bình luận. Vui lòng thử lại.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Header */}
            <div className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between" style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                <button
                    onClick={() => navigate(-1)}
                    className="text-gray-600 font-medium text-sm"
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

                {/* 1. Guest Identification */}
                <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">
                        Tên của bạn <span className="text-gray-400 font-normal text-xs">(Không bắt buộc)</span>
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            value={guestName}
                            onChange={(e) => setGuestName(e.target.value)}
                            placeholder="Nhập tên (Mặc định: Người ẩn danh)"
                            className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-[#ff5722] focus:border-[#ff5722] block w-full pl-10 p-3 outline-none transition-all"
                        />
                    </div>
                </div>

                {/* 2. Visibility Toggle */}
                <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Ai có thể xem?</label>
                    <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
                        <button
                            onClick={() => setVisibility('public')}
                            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${visibility === 'public' ? 'bg-white shadow text-gray-900' : 'text-gray-600'}`}
                        >
                            Mọi người thấy
                        </button>
                        <button
                            onClick={() => setVisibility('host-only')}
                            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${visibility === 'host-only' ? 'bg-white shadow text-gray-900' : 'text-gray-600'}`}
                        >
                            Chỉ chủ sự kiện thấy
                        </button>
                    </div>
                </div>

                {/* 3. Media Selection (Unified Style) */}
                <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Đính kèm</label>
                    {!mediaFile ? (
                        <div className="flex gap-2">
                            <button
                                onClick={() => setShowMediaSheet(true)}
                                className="flex-1 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl flex items-center justify-center gap-2 border border-gray-200 transition-all"
                            >
                                <ImageIcon className="w-5 h-5 text-gray-600" />
                                <span className="text-sm font-medium text-gray-600">Ảnh / Video</span>
                            </button>
                            <button
                                onClick={() => setShowGifPicker(true)}
                                className="flex-1 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl flex items-center justify-center gap-2 border border-gray-200 transition-all"
                            >
                                <div className="border border-gray-700 rounded px-0.5 text-[9px] font-bold text-gray-600 leading-none">GIF</div>
                                <span className="text-sm font-medium text-gray-600">GIF</span>
                            </button>
                        </div>
                    ) : (
                        <div className="relative rounded-xl overflow-hidden bg-black border border-gray-200">
                            {mediaFile.type === 'video' ? (
                                <video src={mediaFile.preview} className="w-full h-64 object-contain" controls />
                            ) : (
                                <img
                                    src={mediaFile.preview}
                                    className="w-full h-64 object-contain transition-transform duration-300"
                                    style={{ transform: isFlipped ? 'scaleX(-1)' : 'none' }}
                                    alt="Preview"
                                />
                            )}

                            {/* Upload Status Overlay */}
                            {mediaFile.isUploading && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[1px] z-10">
                                    <div className="w-10 h-10 border-4 border-[#ff5722] border-t-transparent rounded-full animate-spin mb-2"></div>
                                    <span className="text-white text-xs font-bold">Đang tải lên...</span>
                                </div>
                            )}

                            {mediaFile.error && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-500/60 backdrop-blur-[1px] z-10">
                                    <X className="w-8 h-8 text-white mb-2" />
                                    <span className="text-white text-xs font-bold text-center px-4">Lỗi tải lên. Vui lòng thử lại.</span>
                                </div>
                            )}

                            <button
                                onClick={handleRemoveMedia}
                                className="absolute top-2 right-2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white backdrop-blur-sm z-20"
                            >
                                <X className="w-4 h-4" />
                            </button>
                            {mediaFile.type === 'image' && !mediaFile.isUploading && (
                                <button
                                    onClick={() => setIsFlipped(!isFlipped)}
                                    className="absolute bottom-2 right-2 px-3 py-1.5 bg-black/50 rounded-lg flex items-center gap-1.5 text-white backdrop-blur-sm z-20"
                                >
                                    <Repeat2 className="w-4 h-4" />
                                    <span className="text-xs font-semibold">Lật</span>
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* 4. Message Input */}
                <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">
                        Lời nhắn {error && <span className="text-red-500">*</span>}
                    </label>
                    <textarea
                        value={message}
                        onChange={(e) => { setMessage(e.target.value); setError(''); }}
                        placeholder={`Gửi lời chúc đến ${event.title || 'mọi người'}...`}
                        rows={4}
                        className={`block w-full p-3 bg-gray-50 border rounded-xl text-sm text-gray-900 focus:outline-none resize-none transition-all ${error ? 'border-red-500 ring-1 ring-red-500/20' : 'border-gray-200 focus:ring-[#ff5722] focus:border-[#ff5722]'}`}
                    />
                    {error && (
                        <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-red-500 text-xs mt-2 font-medium flex items-center gap-1">
                            • {error}
                        </motion.p>
                    )}
                </div>

                {/* 5. Bottom Button */}
                <div className="pt-2 pb-6 mt-auto">
                    <button onClick={handleSubmit} className="w-full py-3.5 bg-[#ff5722] text-white font-bold rounded-xl shadow-lg">Gửi chia sẻ</button>
                </div>

            </div>

            {/* Hidden Inputs */}
            <input ref={imageInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFileSelect(e, 'image')} />
            <input ref={cameraInputRef} type="file" accept="image/*" capture className="hidden" onChange={(e) => handleFileSelect(e, 'image')} />
            <input ref={videoInputRef} type="file" accept="video/*" className="hidden" onChange={(e) => handleFileSelect(e, 'video')} />

            {/* Overlays */}
            <Suspense fallback={null}>
                <GifPicker isOpen={showGifPicker} onClose={() => setShowGifPicker(false)} onSelect={handleGifSelect} />
            </Suspense>

            <MediaPickerSheet
                isOpen={showMediaSheet}
                onClose={() => setShowMediaSheet(false)}
                onSelectLibrary={() => { setShowMediaSheet(false); imageInputRef.current?.click(); }}
                onSelectCamera={() => { setShowMediaSheet(false); cameraInputRef.current?.click(); }}
                onSelectVideo={() => { setShowMediaSheet(false); videoInputRef.current?.click(); }}
            />
        </div>
    );
};

export default GuestSharePage;
