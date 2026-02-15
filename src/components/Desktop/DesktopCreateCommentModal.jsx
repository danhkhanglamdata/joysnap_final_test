import React, { useRef, useEffect, useState } from 'react';
import { User, UserX, Lock, Globe, ImageIcon, X, Repeat2, Send, Smile, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShareComment } from '../../hooks/useShareComment';
import { DEFAULT_AVATAR } from '../../contexts/AuthContext';
import CustomSelect from '../Common/CustomSelect';

// Giphy Imports
import { Grid } from '@giphy/react-components';
import { GiphyFetch } from '@giphy/js-fetch-api';

// Initialize Giphy
const gf = new GiphyFetch(import.meta.env.VITE_GIPHY_API_KEY || 'OIvCEUaOHkFlceDKCHsozX0Endlh00eO');

const DesktopCreateCommentModal = ({ isOpen, onClose, eventData, currentUser, onCommentAdded, isHost = false }) => {
    const fileInputRef = useRef(null);

    // Mock Navigate used by useShareComment
    const mockNavigate = (path, options) => {
        if (path.includes('/comments') || path.includes('/thanks/reveal')) {
            const isGuestReveal = path.includes('/thanks/reveal');

            // Extract the new comment from options
            const newComment = path.includes('/comments')
                ? (options?.state?.newComment || options?.state?.updatedComment)
                : options?.state?.nextState?.newComment;

            if (newComment) {
                onCommentAdded && onCommentAdded(newComment, isGuestReveal);
            }

            // Close modal on success
            onClose();
        }
    };

    const {
        mode, setMode,
        visibility, setVisibility,
        message, setMessage,
        error, setError,
        mediaFile,
        isFlipped, setIsFlipped,
        handleFileSelect,
        handleGifSelect, // Existing handler from hook
        handleRemoveMedia,
        handleSubmit,
        guestName, setGuestName,
        showGifPicker, setShowGifPicker // UI state from hook
    } = useShareComment(eventData, mockNavigate, isHost, null);

    // Giphy Search State
    const [gifTerm, setGifTerm] = useState('');
    const fetchGifs = (offset) => gf.search(gifTerm || 'trending', { offset, limit: 10 });

    // Force profile mode for Host/Guest initial state
    useEffect(() => {
        if (isHost && currentUser) {
            setMode('profile');
            setVisibility('public');
        } else if (!currentUser) {
            setMode('anonymous');
        }
    }, [isHost, currentUser, isOpen]);

    // Reset form when modal opens
    useEffect(() => {
        if (isOpen) {
            // Clear all form state for fresh start
            setMessage('');
            handleRemoveMedia();
            setError('');
            setGuestName('');
            setShowGifPicker(false);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const currentAvatar = (mode === 'anonymous' || !currentUser)
        ? DEFAULT_AVATAR
        : (currentUser?.avatar || DEFAULT_AVATAR);

    const currentName = mode === 'anonymous'
        ? 'Người ẩn danh'
        : (currentUser ? (currentUser.name || currentUser.firstName + ' ' + currentUser.lastName || 'Tôi') : (guestName || 'Người dùng ẩn danh'));

    // Responsive Grid Width
    const gridWidth = Math.min(600, window.innerWidth - 48);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]"
            >
                {/* Header */}
                <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white shrink-0">
                    <h3 className="text-xl font-bold text-gray-900 ml-2">Chia sẻ cảm xúc</h3>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X className="w-6 h-6 text-gray-500" />
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto custom-scrollbar relative">
                    {/* User Profile Info */}
                    <div className="p-4 flex items-center gap-6 bg-gray-50/30">
                        {currentUser ? (
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-full bg-gray-200 overflow-hidden ring-2 ring-gray-100">
                                    <img src={currentAvatar} alt="Avatar" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-bold text-gray-900">{currentName}</span>
                                    <span className="text-xs text-gray-500">{isHost ? 'Chủ sự kiện đang chia sẻ...' : (mode === 'anonymous' ? 'Chào mừng bạn đến với sự kiện!' : 'Đang chia sẻ cảm nghĩ...')}</span>
                                </div>
                            </div>
                        ) : (
                            <div className="flex-1 px-2 border-b-2 border-gray-100 pb-2 mb-2">
                                <label className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1 block">Tên của bạn</label>
                                <input
                                    type="text"
                                    value={guestName}
                                    onChange={(e) => setGuestName(e.target.value)}
                                    placeholder="Người dùng ẩn danh..."
                                    className="bg-transparent border-none outline-none text-lg font-bold text-gray-900 placeholder-gray-400 w-full p-0 focus:ring-0"
                                    autoFocus
                                />
                            </div>
                        )}

                        {/* Options Selectors */}
                        {!isHost && (
                            <div className="flex items-center gap-2">
                                {currentUser && (
                                    <CustomSelect
                                        value={mode}
                                        onChange={setMode}
                                        options={[
                                            { value: 'profile', label: 'Profile', icon: User },
                                            { value: 'anonymous', label: 'Ẩn danh', icon: UserX }
                                        ]}
                                    />
                                )}

                                <CustomSelect
                                    value={visibility}
                                    onChange={setVisibility}
                                    options={[
                                        { value: 'public', label: 'Công khai', icon: Globe },
                                        { value: 'host-only', label: 'Chỉ Host', icon: Lock }
                                    ]}
                                />
                            </div>
                        )}
                    </div>

                    {/* Media Preview */}
                    {mediaFile && (
                        <div className="px-6 pt-4 text-center">
                            <div className="relative rounded-2xl overflow-hidden border border-gray-100 bg-gray-100 inline-block max-h-[400px]">
                                {mediaFile.type === 'video' ? (
                                    <video src={mediaFile.preview} className="max-h-[350px] w-auto bg-black" controls />
                                ) : (
                                    <img
                                        src={mediaFile.preview}
                                        alt="Preview"
                                        className="max-h-[350px] w-auto object-contain bg-gray-100 transition-transform duration-300"
                                        style={{ transform: isFlipped ? 'scaleX(-1)' : 'none' }}
                                    />
                                )}
                                <button
                                    onClick={handleRemoveMedia}
                                    className="absolute top-3 right-3 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white backdrop-blur-md transition-all shadow-lg"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                                {mediaFile.type === 'image' && (
                                    <button
                                        onClick={() => setIsFlipped(!isFlipped)}
                                        className="absolute bottom-3 right-3 px-4 py-2 bg-black/50 hover:bg-black/70 rounded-full flex items-center gap-2 text-white backdrop-blur-md transition-all shadow-lg font-bold text-sm"
                                    >
                                        <Repeat2 className="w-4 h-4" />
                                        Lật ảnh
                                    </button>
                                )}
                            </div>
                        </div>
                    )}

                    {/* TextArea */}
                    <div className="p-6">
                        <textarea
                            value={message}
                            onChange={(e) => { setMessage(e.target.value); if (error) setError(''); }}
                            placeholder={`Bạn đang nghĩ gì về sự kiện này?
(Lời hay ý đẹp sẽ nhận được thiệp cảm ơn đó! ❤️)`}
                            className={`w-full min-h-[180px] text-xl text-gray-800 placeholder-gray-400 border-none outline-none ring-0 resize-none bg-transparent leading-relaxed ${error ? 'placeholder-red-300' : ''}`}
                            autoFocus={!mediaFile && currentUser}
                        />
                    </div>

                    {/* Private Info Alert */}
                    {visibility === 'host-only' && (
                        <div className="px-6 pb-6">
                            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 flex items-start gap-3">
                                <div className="p-2 bg-gray-200 rounded-full shrink-0">
                                    <Lock className="w-4 h-4 text-gray-900" />
                                </div>
                                <div>
                                    <p className="text-gray-900 font-bold text-sm mb-1 uppercase tracking-wide">Quyền riêng tư: Chỉ người tạo sự kiện</p>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        Nội dung này sẽ được bảo mật và chỉ người tạo sự kiện mới có thể xem được chia sẻ của bạn.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* GIF PICKER OVERLAY - Absolute, covering the textarea area */}
                    <AnimatePresence>
                        {showGifPicker && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                className="absolute inset-0 z-20 bg-white flex flex-col"
                            >
                                <div className="p-4 border-b border-gray-100 flex items-center gap-3">
                                    <div className="flex-1 relative">
                                        <input
                                            type="text"
                                            placeholder="Tìm kiếm GIF..."
                                            className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-[#ff5722]"
                                            value={gifTerm}
                                            onChange={(e) => setGifTerm(e.target.value)}
                                            autoFocus
                                        />
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    </div>
                                    <button
                                        onClick={() => setShowGifPicker(false)}
                                        className="p-2 hover:bg-gray-100 rounded-full"
                                    >
                                        <X className="w-6 h-6 text-gray-500" />
                                    </button>
                                </div>
                                <div className="flex-1 overflow-y-auto p-4 flex justify-center custom-scrollbar">
                                    <Grid
                                        width={gridWidth}
                                        columns={3}
                                        fetchGifs={fetchGifs}
                                        key={gifTerm} // Force re-render on search
                                        onGifClick={handleGifSelect}
                                        noLink
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-gray-100 flex items-center justify-between bg-white shrink-0">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="p-3 rounded-xl hover:bg-green-50 text-gray-500 hover:text-green-600 transition-all group flex items-center gap-2"
                        >
                            <ImageIcon className="w-6 h-6" />
                            <span className="hidden sm:inline font-bold text-sm">Ảnh / Video</span>
                        </button>
                        <button
                            onClick={() => setShowGifPicker(true)}
                            className={`p-3 rounded-xl hover:bg-blue-50 transition-all flex items-center gap-2 ${showGifPicker ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
                        >
                            <div className="border-[1.5px] border-current rounded px-1 text-[9px] font-bold leading-none h-4 flex items-center">GIF</div>
                            <span className="hidden sm:inline font-bold text-sm">GIF</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        {error && (
                            <span className="text-red-500 text-sm font-bold mr-2 animate-pulse">! {error}</span>
                        )}
                        <button
                            onClick={handleSubmit}
                            disabled={!message.trim() && !mediaFile}
                            className={`px-8 py-3 rounded-2xl font-bold text-white transition-all shadow-xl flex items-center gap-2 
                                ${(!message.trim() && !mediaFile)
                                    ? 'bg-gray-300 cursor-not-allowed shadow-none'
                                    : 'bg-gray-900 hover:bg-black active:scale-[0.98] shadow-gray-200'}`}
                        >
                            {/* Icon Send replacement logic if you prefer */}
                            <Send className="w-5 h-5" />
                            Chia sẻ ngay
                        </button>
                    </div>
                </div>
            </motion.div>

            <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={(e) => handleFileSelect(e, 'image')}
            />
        </div>
    );
};

export default DesktopCreateCommentModal;
