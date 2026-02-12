import React, { useRef } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { User, UserX, Lock, Globe, ImageIcon, X, Repeat2, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const GifPicker = React.lazy(() => import('../Common/GifPicker'));
import MediaPickerSheet from '../Common/MediaPickerSheet';
import TabBar from '../Common/TabBar';
import { useShareComment } from '../../hooks/useShareComment';

/**
 * ShareCommentPage - Full page for sharing comments/emotions
 * (Refactored to use useShareComment hook)
 */
const ShareCommentPage = ({ onBack }) => {
    const navigate = useNavigate();
    const params = useParams();
    const location = useLocation();
    const eventFromState = location.state?.eventData || {};
    const eventId = params.eventId || eventFromState.eventId || eventFromState.id;
    const isHost = location.state?.isHost;
    const editComment = location.state?.editComment;

    // Use Custom Hook
    const {
        mode, setMode,
        visibility, setVisibility,
        message, setMessage,
        error, setError,
        mediaFile,
        isFlipped, setIsFlipped,
        isSubmitting,

        showMediaSheet, setShowMediaSheet,
        showGifPicker, setShowGifPicker,

        handleFileSelect,
        handleGifSelect,
        handleRemoveMedia,
        handleSubmit
    } = useShareComment({ ...eventFromState, eventId }, navigate, isHost, editComment);

    // Refs
    const imageInputRef = useRef(null);
    const cameraInputRef = useRef(null);
    const videoInputRef = useRef(null);

    return (
        <div className="min-h-screen bg-white flex flex-col pb-20">
            {/* Header */}
            <div className="sticky top-0 z-50 bg-white border-b border-gray-100 flex items-center justify-between px-4 py-3" style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                <button onClick={() => navigate(-1)} className="text-gray-600 font-medium text-sm">Hủy</button>
                <h1 className="font-bold text-gray-900">{editComment ? 'Chỉnh sửa chia sẻ' : 'Chia sẻ cảm xúc'}</h1>
                <button
                    onClick={handleSubmit}
                    disabled={isSubmitting || mediaFile?.isUploading}
                    className={`text-[#ff5722] font-bold text-sm ${(isSubmitting || mediaFile?.isUploading) ? 'opacity-50' : ''}`}
                >
                    {isSubmitting ? 'Đang đăng...' : (editComment ? 'Lưu' : 'Đăng')}
                </button>
            </div>

            <div className="flex-1 overflow-y-auto py-2 flex flex-col gap-2">

                {/* 1. Mode Toggle - Hide if Host */}
                {!isHost && (
                    <div className="px-4">
                        <label className="block text-sm font-semibold text-gray-900 mb-1.5">Chế độ hiển thị</label>
                        <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
                            <button
                                onClick={() => setMode('profile')}
                                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${mode === 'profile' ? 'bg-white shadow text-gray-900' : 'text-gray-600'}`}
                            >
                                <User className="w-4 h-4 inline mr-1.5" />Dùng profile
                            </button>
                            <button
                                onClick={() => setMode('anonymous')}
                                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${mode === 'anonymous' ? 'bg-white shadow text-gray-900' : 'text-gray-600'}`}
                            >
                                <UserX className="w-4 h-4 inline mr-1.5" />Ẩn danh
                            </button>
                        </div>
                    </div>
                )}

                {/* 2. Visibility Toggle - Hide if Host */}
                {!isHost && (
                    <div className="px-4">
                        <label className="block text-sm font-semibold text-gray-900 mb-1.5">Ai có thể xem?</label>
                        <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
                            <button
                                onClick={() => setVisibility('public')}
                                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${visibility === 'public' ? 'bg-white shadow text-gray-900' : 'text-gray-600'}`}
                            >
                                <Globe className="w-4 h-4 inline mr-1.5" />Mọi người thấy
                            </button>
                            <button
                                onClick={() => setVisibility('host-only')}
                                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${visibility === 'host-only' ? 'bg-white shadow text-gray-900' : 'text-gray-600'}`}
                            >
                                <Lock className="w-4 h-4 inline mr-1.5" />Chỉ người tạo khoảnh khắc thấy
                            </button>
                        </div>
                    </div>
                )}

                {/* 3. Media Selection */}
                <div className="px-4">
                    <label className="block text-sm font-semibold text-gray-900 mb-1.5">Đính kèm</label>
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
                                    <Loader2 className="w-8 h-8 text-[#ff5722] animate-spin mb-2" />
                                    <span className="text-white text-xs font-bold">Đang tải lên...</span>
                                </div>
                            )}

                            {/* Error Overlay */}
                            {mediaFile.error && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-500/60 backdrop-blur-[1px] z-10">
                                    <X className="w-8 h-8 text-white mb-2" />
                                    <span className="text-white text-xs font-bold px-4 text-center">Lỗi tải lên</span>
                                </div>
                            )}

                            <button
                                onClick={handleRemoveMedia}
                                className="absolute top-2 right-2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white backdrop-blur-sm z-20"
                            >
                                <X className="w-4 h-4" />
                            </button>
                            {mediaFile.type === 'image' && !mediaFile.isUploading && !mediaFile.error && (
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
                <div className="px-4">
                    <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                        Lời nhắn {!mediaFile && <span className="text-red-500">*</span>}
                    </label>
                    <textarea
                        value={message}
                        onChange={(e) => { setMessage(e.target.value); if (error) setError(''); }}
                        placeholder="Chia sẻ cảm xúc của bạn..."
                        className={`w-full h-32 bg-gray-50 border rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none resize-none transition-all ${error ? 'border-red-500' : 'border-gray-200 focus:border-[#ff5722]'}`}
                    />
                    {error && (
                        <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-red-500 text-xs mt-1.5 font-medium flex items-center gap-1">
                            <span className="inline-block w-1 h-1 rounded-full bg-red-500"></span>{error}
                        </motion.p>
                    )}
                </div>
            </div>

            {/* Hidden Inputs */}
            <input ref={imageInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFileSelect(e, 'image')} />
            <input ref={cameraInputRef} type="file" accept="image/*" capture className="hidden" onChange={(e) => handleFileSelect(e, 'image')} />
            <input ref={videoInputRef} type="file" accept="video/*" className="hidden" onChange={(e) => handleFileSelect(e, 'video')} />

            {/* Overlays */}
            <React.Suspense fallback={null}>
                <GifPicker isOpen={showGifPicker} onClose={() => setShowGifPicker(false)} onSelect={handleGifSelect} />
            </React.Suspense>

            <MediaPickerSheet
                isOpen={showMediaSheet}
                onClose={() => setShowMediaSheet(false)}
                onSelectLibrary={() => { setShowMediaSheet(false); imageInputRef.current?.click(); }}
                onSelectCamera={() => { setShowMediaSheet(false); cameraInputRef.current?.click(); }}
                onSelectVideo={() => { setShowMediaSheet(false); videoInputRef.current?.click(); }}
            />

            <TabBar
                activeTab="home"
                onHomeClick={() => navigate('/home')}
                onCreateEvent={() => navigate('/event/create')}
                onScanClick={() => navigate('/home')}
                onProfileClick={() => navigate('/profile')}
            />
        </div>
    );
};

export default ShareCommentPage;
