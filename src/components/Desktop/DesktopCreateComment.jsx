import React, { useRef, useState } from 'react';
import { User, UserX, Lock, Globe, ImageIcon, X, Repeat2, Send, Smile } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShareComment } from '../../hooks/useShareComment';
import { DEFAULT_AVATAR } from '../../contexts/AuthContext';
import { useEvents } from '../../hooks/useEvents';
import CustomSelect from '../Common/CustomSelect';

const DesktopCreateComment = ({ eventData, currentUser, onCommentAdded, isHost = false }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    // Mock Navigate to handle flow locally without page reload/redirect
    // useShareComment navigates to /event/{eventId}/comments (host) or /event/{eventId}/thanks/reveal (guest)
    const mockNavigate = (path, options) => {
        if (path.includes('/comments')) {
            // Host/edit success case — comment posted, navigate to comments
            if (options?.state?.newComment) {
                onCommentAdded && onCommentAdded(options.state.newComment);
            }
            if (options?.state?.updatedComment) {
                onCommentAdded && onCommentAdded(options.state.updatedComment);
            }
            // Reset form
            setIsExpanded(false);
            setMessage('');
            handleRemoveMedia();
        } else if (path.includes('/thanks/reveal')) {
            // Guest success case — comment posted, thanks reveal flow
            const isGuestReveal = true;
            if (options?.state?.nextState?.newComment) {
                onCommentAdded && onCommentAdded(options.state.nextState.newComment, isGuestReveal);
            }
            // Reset form
            setIsExpanded(false);
            setMessage('');
            handleRemoveMedia();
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
        handleRemoveMedia,
        handleSubmit,
        guestName, setGuestName
    } = useShareComment(eventData, mockNavigate, false, null);

    // Force profile mode for Host
    React.useEffect(() => {
        if (isHost && currentUser) {
            setMode('profile');
            setVisibility('public'); // Host comments always public
        } else if (!currentUser) {
            // Force Anonymous for Guest
            setMode('anonymous');
        }
    }, [isHost, currentUser, setMode, setVisibility]);

    const fileInputRef = useRef(null);

    // Determines avatar to show based on mode
    const currentAvatar = mode === 'anonymous'
        ? `https://ui-avatars.com/api/?name=${guestName || 'Anonymous'}&background=random`
        : (currentUser?.avatar || DEFAULT_AVATAR);

    const currentName = mode === 'anonymous' ? (guestName || 'Người ẩn danh') : (currentUser?.name || 'Tôi');

    const handleExpand = () => setIsExpanded(true);
    const handleCancel = () => setIsExpanded(false);

    return (
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden mb-8 transition-all duration-300 hover:shadow-md">

            {/* COLLAPSED STATE */}
            {!isExpanded && (
                <div
                    onClick={handleExpand}
                    className="p-4 flex items-center gap-4 cursor-text bg-gray-50/50 hover:bg-gray-50 transition-colors"
                >
                    <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden shrink-0 border border-gray-100">
                        <img src={currentUser?.avatar || DEFAULT_AVATAR} alt="User" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 bg-white border border-gray-200 rounded-full h-12 px-6 flex items-center text-gray-400 font-medium shadow-sm hover:border-gray-300 transition-colors">
                        Hãy chia sẻ cảm xúc của bạn...
                    </div>
                    <div className="flex gap-2 text-gray-400">
                        <div className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ImageIcon className="w-6 h-6" /></div>
                        <div className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Smile className="w-6 h-6" /></div>
                    </div>
                </div>
            )}

            {/* EXPANDED STATE */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex flex-col"
                    >
                        {/* Header Profile Info */}
                        <div className="p-4 border-b border-gray-50 flex items-center justify-between bg-white">
                            {/* LEFT: Avatar+Name (User) OR Name Input (Guest) */}
                            {currentUser ? (
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden ring-2 ring-orange-50">
                                        <img src={currentAvatar} alt="Avatar" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="font-bold text-gray-900 text-sm">{currentName}</span>
                                        <span className="text-xs text-gray-500">{isHost ? 'Chủ sự kiện đang chia sẻ...' : 'Đang chia sẻ cảm nghĩ...'}</span>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex-1 mr-4">
                                    <input
                                        type="text"
                                        value={guestName}
                                        onChange={(e) => setGuestName(e.target.value)}
                                        placeholder="Nhập tên của bạn (mặc định sẽ là người dùng ẩn danh)"
                                        className="bg-transparent border-none outline-none text-base font-bold text-gray-900 placeholder-gray-400 w-full p-0 focus:ring-0"
                                        autoComplete="off"
                                    />
                                </div>
                            )}

                            {/* RIGHT: Options - HIDDEN FOR HOST */}
                            {!isHost && (
                                <div className="flex items-center gap-3">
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
                                            { value: 'public', label: 'Mọi người đều thấy', icon: Globe },
                                            { value: 'host-only', label: 'Chỉ người tạo event thấy', icon: Lock }
                                        ]}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Media Preview (Moved Above) */}
                        {mediaFile && (
                            <div className="px-4 pt-4">
                                <div className="relative rounded-xl overflow-hidden border border-gray-100 bg-gray-50 inline-block max-h-[300px]">
                                    {mediaFile.type === 'video' ? (
                                        <video src={mediaFile.preview} className="h-[250px] w-auto object-contain bg-black" controls />
                                    ) : (
                                        <img
                                            src={mediaFile.preview}
                                            alt="Preview"
                                            className="h-[250px] w-auto object-contain bg-gray-100"
                                            style={{ transform: isFlipped ? 'scaleX(-1)' : 'none' }}
                                        />
                                    )}
                                    <button
                                        onClick={handleRemoveMedia}
                                        className="absolute top-2 right-2 w-8 h-8 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white backdrop-blur-sm transition-colors"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                    {mediaFile.type === 'image' && (
                                        <button
                                            onClick={() => setIsFlipped(!isFlipped)}
                                            className="absolute bottom-2 right-2 px-3 py-1.5 bg-black/50 hover:bg-black/70 rounded-lg flex items-center gap-1.5 text-white backdrop-blur-sm transition-colors"
                                        >
                                            <Repeat2 className="w-4 h-4" />
                                            <span className="text-xs font-bold">Lật</span>
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Text Area */}
                        <div className="p-4">
                            <textarea
                                value={message}
                                onChange={(e) => { setMessage(e.target.value); if (error) setError(''); }}
                                placeholder={`Bạn đang nghĩ gì về sự kiện này?
(Lời hay ý đẹp sẽ nhận được thiệp cảm ơn từ Host đó! ❤️)`}
                                className={`w-full h-32 text-lg text-gray-800 placeholder-gray-400 border-none outline-none ring-0 resize-none bg-transparent leading-relaxed ${error ? 'placeholder-red-300' : ''}`}
                                autoFocus={!mediaFile}
                            />
                        </div>

                        {/* Private Mode Preview - Mobile Style */}
                        {visibility === 'host-only' && (
                            <div className="px-4 pb-4">
                                <div className="bg-white border border-gray-100 rounded-xl p-3 flex items-start gap-3">
                                    <div className="p-1.5 bg-orange-50 rounded-full shadow-sm shrink-0">
                                        <Lock className="w-4 h-4 text-[#ff5722]" />
                                    </div>
                                    <div>
                                        <p className="text-[#ff5722] font-bold text-xs mb-0.5 uppercase tracking-wide">Quyền riêng tư: Chỉ mình chủ biết</p>
                                        <p className="text-xs text-gray-600 leading-relaxed">
                                            Nội dung này sẽ được ẩn với mọi người và chỉ hiển thị với người tạo sự kiện.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Error Message */}
                        {error && (
                            <div className="px-4 pb-2 text-red-500 text-sm font-medium flex items-center gap-1 animate-pulse">
                                ! {error}
                            </div>
                        )}

                        {/* Footer: Tools & Actions */}
                        <div className="p-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/30">
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="p-2.5 rounded-full hover:bg-green-50 text-gray-500 hover:text-green-600 transition-colors tooltip-trigger relative group"
                                >
                                    <ImageIcon className="w-5 h-5" />
                                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Thêm ảnh/video</span>
                                </button>
                                <button className="p-2.5 rounded-full hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-colors relative group">
                                    <div className="border-[1.5px] border-current rounded px-1 text-[9px] font-bold leading-none h-4 flex items-center">GIF</div>
                                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Thêm GIF</span>
                                </button>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={handleCancel}
                                    className="px-5 py-2.5 rounded-xl font-bold text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors text-sm"
                                >
                                    Hủy
                                </button>
                                <button
                                    onClick={handleSubmit}
                                    className="px-6 py-2.5 rounded-xl font-bold text-white bg-[#ff5722] hover:bg-[#f4511e] active:scale-[0.98] transition-all shadow-lg shadow-orange-500/20 flex items-center gap-2 text-sm"
                                >
                                    <Send className="w-4 h-4" />
                                    Chia sẻ ngay
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={(e) => handleFileSelect(e, 'image')} // Default to 'image' typ but can handle mixed (update hook if needed)
            // Note: useShareComment.js handleFileSelect assumes type is passed. 
            // We might need to detect type from file or use specific buttons. 
            // For now, defaulting to 'image' for the main button, checking mime type inside handler is better.
            />
        </div>
    );
};

export default DesktopCreateComment;
