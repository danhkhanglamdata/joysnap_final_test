import React, { useState, useEffect, useContext, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, MessageCircle, Send, MoreHorizontal, Bookmark, Smile, ChevronLeft, ChevronRight, Image as ImageIcon, Calendar, Users, Globe, MapPin } from 'lucide-react';

// CONTEXT & DATA
import { AuthContext, DEFAULT_AVATAR } from '../../contexts/AuthContext';
import { getCommentsByEventId } from '../../services/eventService';
import MasonryCard from '../Common/MasonryCard'; // Shared Component

const DesktopEventDetailModal = ({ event, onClose }) => {
    const { user } = useContext(AuthContext);

    // --- STATE ---
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isTitleExpanded, setIsTitleExpanded] = useState(false);
    const [isDescExpanded, setIsDescExpanded] = useState(false);

    // --- DATA PREP (Match Mobile Logic) ---
    useEffect(() => {
        if (event) {
            setComments(getCommentsByEventId(event.id));
        }
    }, [event]);

    // Masonry Columns Logic (3 Columns)
    const columns = useMemo(() => {
        const cols = [[], [], []];
        comments.forEach((comment, i) => {
            cols[i % 3].push(comment);
        });
        return cols;
    }, [comments]);

    if (!event) return null;

    // Media Processing (Same as EventDetailPage.jsx)
    const rawImages = event?.images || (event?.image ? [event.image] : []);
    const rawVideos = event?.videos || [];
    const eventMedia = [
        ...rawImages.map(url => ({ type: 'image', url })),
        ...rawVideos.map(url => ({ type: 'video', url }))
    ];
    const hasMedia = eventMedia.length > 0;
    const currentMedia = hasMedia ? eventMedia[currentImageIndex] : null;

    // --- HANDLERS ---
    const handleNextImage = (e) => {
        e.stopPropagation();
        if (currentImageIndex < eventMedia.length - 1) {
            setCurrentImageIndex(prev => prev + 1);
        }
    };

    const handlePrevImage = (e) => {
        e.stopPropagation();
        if (currentImageIndex > 0) {
            setCurrentImageIndex(prev => prev - 1);
        }
    };

    const handlePostComment = () => {
        if (!newComment.trim()) return;

        const newCommentObj = {
            id: Date.now(),
            type: 'text',
            content: newComment,
            user: {
                name: user?.name || 'Guest',
                avatar: user?.avatar || DEFAULT_AVATAR
            },
            userId: user?.id,
            isMine: true,
            time: 'Vừa xong'
        };

        setComments(prev => [newCommentObj, ...prev]);
        setNewComment('');
    };

    const handleCommentClick = (item) => {
        console.log("View comment detail:", item);
    };

    // --- ANIMATION VARIANTS ---
    const backdropVariants = { hidden: { opacity: 0 }, visible: { opacity: 1 } };
    const modalVariants = {
        hidden: { opacity: 0, scale: 0.95, y: 20 },
        visible: { opacity: 1, scale: 1, y: 0 }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">

            {/* Backdrop */}
            <motion.div
                className="fixed inset-0 bg-black/80 backdrop-blur-md"
                variants={backdropVariants}
                initial="hidden" animate="visible" exit="hidden"
                onClick={onClose}
            />

            {/* Modal Content - Vertical Layout */}
            <motion.div
                className="bg-white w-full max-w-5xl h-[90vh] rounded-2xl overflow-hidden relative z-10 flex flex-col shadow-2xl"
                variants={modalVariants}
                initial="hidden" animate="visible" exit="hidden"
            >
                {/* 1. Header (Sticky) */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white z-20 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden ring-2 ring-[#ff5722] ring-offset-2">
                            <img src={event.authorAvatar || DEFAULT_AVATAR} className="w-full h-full object-cover" alt="Author" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900">{event.author}</h3>
                            <p className="text-xs text-gray-500 flex items-center gap-1">
                                {event.date || '20/11/2026'} • {event.location || 'Hồ Chí Minh'}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={onClose}
                        className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                    >
                        <X className="w-6 h-6 text-gray-600" />
                    </button>
                </div>

                {/* 2. Scrollable Content */}
                <div className="flex-1 overflow-y-auto custom-scrollbar bg-gray-50">

                    {/* A. Media Section (Carousel) */}
                    {hasMedia && (
                        <div className="bg-black relative w-full h-[500px] group flex items-center justify-center">
                            {currentMedia.type === 'video' ? (
                                <video src={currentMedia.url} controls className="max-w-full max-h-full object-contain" />
                            ) : (
                                <img src={currentMedia.url} alt="Event" className="max-w-full max-h-full object-contain" />
                            )}

                            {/* Carousel Controls */}
                            {eventMedia.length > 1 && (
                                <>
                                    <button
                                        onClick={handlePrevImage}
                                        disabled={currentImageIndex === 0}
                                        className={`absolute left-4 p-3 rounded-full bg-black/50 hover:bg-black/70 text-white transition-opacity ${currentImageIndex === 0 ? 'opacity-0' : 'opacity-100'}`}
                                    >
                                        <ChevronLeft className="w-6 h-6" />
                                    </button>
                                    <button
                                        onClick={handleNextImage}
                                        disabled={currentImageIndex === eventMedia.length - 1}
                                        className={`absolute right-4 p-3 rounded-full bg-black/50 hover:bg-black/70 text-white transition-opacity ${currentImageIndex === eventMedia.length - 1 ? 'opacity-0' : 'opacity-100'}`}
                                    >
                                        <ChevronRight className="w-6 h-6" />
                                    </button>
                                    {/* Indicators */}
                                    <div className="absolute bottom-4 flex gap-2">
                                        {eventMedia.map((_, idx) => (
                                            <div
                                                key={idx}
                                                className={`h-1.5 rounded-full transition-all ${idx === currentImageIndex ? 'bg-white w-6' : 'bg-white/40 w-1.5'}`}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    )}

                    {/* B. Event Info (Title, Desc, Stats) */}
                    <div className="bg-white p-6 sm:p-8 mb-4 shadow-sm">
                        <div className="max-w-4xl mx-auto">
                            {/* Title */}
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                {event.title}
                            </h2>

                            {/* Meta Row */}
                            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-4">
                                <span className="flex items-center gap-2 bg-orange-50 text-[#ff5722] px-3 py-1 rounded-full font-medium">
                                    <Calendar className="w-4 h-4" /> 09/01/2026 • 16:00 PM
                                </span>
                                <span className="flex items-center gap-2">
                                    <Users className="w-4 h-4" /> +{event.participants || 12} người tham gia
                                </span>
                                <span className="flex items-center gap-2">
                                    <Globe className="w-4 h-4" /> {event.privacy === 'private' ? 'Riêng tư' : 'Công khai'}
                                </span>
                            </div>

                            {/* Description */}
                            <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                                {isDescExpanded ? (
                                    event.description || "Hãy cùng tham gia sự kiện này nhé!"
                                ) : (
                                    (event.description || "Hãy cùng tham gia sự kiện này nhé!").slice(0, 200) + (event.description?.length > 200 ? '...' : '')
                                )}
                                {event.description?.length > 200 && (
                                    <button
                                        onClick={() => setIsDescExpanded(!isDescExpanded)}
                                        className="text-[#ff5722] font-semibold ml-2 hover:underline"
                                    >
                                        {isDescExpanded ? 'Thu gọn' : 'Xem thêm'}
                                    </button>
                                )}
                            </p>

                            {/* Interaction Stats */}
                            <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                                <button className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors group">
                                    <Heart className="w-6 h-6 group-hover:fill-current" />
                                    <span className="font-semibold">{event.likes || 123} Yêu thích</span>
                                </button>
                                <div className="flex items-center gap-2 text-gray-600">
                                    <MessageCircle className="w-6 h-6" />
                                    <span className="font-semibold">{comments.length} Chia sẻ</span>
                                </div>
                                <div className="flex-1"></div>
                                <button className="p-2 hover:bg-gray-100 rounded-full">
                                    <Bookmark className="w-6 h-6 text-gray-400" />
                                </button>
                                <button className="p-2 hover:bg-gray-100 rounded-full">
                                    <MoreHorizontal className="w-6 h-6 text-gray-400" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* C. Masonry Comments Section */}
                    <div className="max-w-4xl mx-auto px-6 pb-20">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-gray-900 border-l-4 border-[#ff5722] pl-3">
                                Lời Chia Sẻ ({comments.length})
                            </h3>
                            {/* Filter/Sort options could go here */}
                        </div>

                        {comments.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-12 bg-white rounded-2xl border border-dashed border-gray-300">
                                <MessageCircle className="w-12 h-12 text-gray-200 mb-3" />
                                <p className="text-gray-400 font-medium">Chưa có chia sẻ nào. Hãy là người đầu tiên!</p>
                            </div>
                        ) : (
                            <div className="flex gap-4 items-start">
                                {/* COLUMN 1 */}
                                <div className="flex-1 flex flex-col gap-4">
                                    {columns[0].map(comment => (
                                        <MasonryCard key={comment.id} item={comment} onClick={handleCommentClick} currentUserId={user?.id} />
                                    ))}
                                </div>
                                {/* COLUMN 2 */}
                                <div className="flex-1 flex flex-col gap-4">
                                    {columns[1].map(comment => (
                                        <MasonryCard key={comment.id} item={comment} onClick={handleCommentClick} currentUserId={user?.id} />
                                    ))}
                                </div>
                                {/* COLUMN 3 */}
                                <div className="flex-1 flex flex-col gap-4">
                                    {columns[2].map(comment => (
                                        <MasonryCard key={comment.id} item={comment} onClick={handleCommentClick} currentUserId={user?.id} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* 3. Footer Input (Sticky Bottom) */}
                <div className="bg-white border-t border-gray-200 p-4 shrink-0 z-20">
                    <div className="max-w-4xl mx-auto flex items-center gap-3">
                        <img src={user?.avatar || DEFAULT_AVATAR} className="w-10 h-10 rounded-full object-cover border border-gray-200" />
                        <div className="flex-1 bg-gray-100 rounded-full px-4 py-2 flex items-center gap-2 focus-within:bg-orange-50 focus-within:ring-1 focus-within:ring-[#ff5722] transition-colors">
                            <input
                                type="text"
                                placeholder="Chia sẻ cảm xúc của bạn..."
                                className="bg-transparent border-none outline-none text-sm w-full placeholder-gray-500"
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handlePostComment()}
                            />
                            <button className="text-gray-400 hover:text-[#ff5722]">
                                <Smile className="w-5 h-5" />
                            </button>
                            <button className="text-gray-400 hover:text-[#ff5722]">
                                <ImageIcon className="w-5 h-5" />
                            </button>
                        </div>
                        <button
                            onClick={handlePostComment}
                            disabled={!newComment.trim()}
                            className={`p-3 rounded-full transition-all ${newComment.trim() ? 'bg-[#ff5722] text-white shadow-lg hover:bg-[#f4511e]' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </div>

            </motion.div>
        </div>
    );
};

export default DesktopEventDetailModal;
