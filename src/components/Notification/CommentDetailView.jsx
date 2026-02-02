import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * CommentDetailView - Lightbox style viewer for comments
 * ------------------------------------------------------------------
 * Toàn bộ màn hình có thể swipe để chuyển comment
 */
const CommentDetailView = ({ item, allComments = [], currentIndex = 0, onClose, onNavigate }) => {
    const [isTextExpanded, setIsTextExpanded] = useState(false);
    const [[page, direction], setPage] = useState([currentIndex, 0]);

    useEffect(() => {
        setIsTextExpanded(false);
    }, [item.id]);

    // Xác định loại media
    const isVideo = item.type?.includes('video');
    const isGif = item.type?.includes('gif');
    const hasMedia = item.type?.includes('image') || isVideo || isGif;

    // Text truncation
    const isLongText = item.content && item.content.length > 150;
    const displayText = isLongText && !isTextExpanded
        ? item.content.substring(0, 150) + '...'
        : item.content;

    const timestamp = '16:00 PM';

    // Navigation
    const hasPrev = currentIndex > 0;
    const hasNext = currentIndex < allComments.length - 1;

    const paginate = (newDirection) => {
        const newIndex = currentIndex + newDirection;
        if (newIndex >= 0 && newIndex < allComments.length && onNavigate) {
            setPage([newIndex, newDirection]);
            onNavigate(newIndex);
        }
    };

    // Swipe detection - Facebook-style: Sensitive and fast
    const swipeConfidenceThreshold = 3000; // Giảm xuống 3000 cho cực kỳ nhạy
    const swipePower = (offset, velocity) => Math.abs(offset) * velocity;

    // Animation variants - Facebook-style: Fast tween, no bounce
    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? '100%' : '-100%',
            opacity: 0.7
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? '100%' : '-100%',
            opacity: 0.7
        })
    };

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowLeft') paginate(-1);
            if (e.key === 'ArrowRight') paginate(1);
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentIndex]);

    return (
        <div className="fixed inset-0 z-[70] bg-black flex flex-col overflow-hidden">

            {/* HEADER */}
            <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-4 sm:px-6 pb-3 sm:pb-4" style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                <button
                    onClick={onClose}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center hover:bg-white transition-all shadow-lg"
                >
                    <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 text-gray-800" />
                </button>

                <span className="text-white text-base sm:text-lg font-bold drop-shadow-lg">
                    {currentIndex + 1} / {allComments.length}
                </span>

                <div className="w-10 h-10 sm:w-11 sm:h-11"></div>
            </div>

            {/* SWIPEABLE FULL AREA - Smooth slide transition */}
            <AnimatePresence initial={false} custom={direction} mode="sync">
                <motion.div
                    key={item.id}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                        x: { type: "tween", duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
                        opacity: { duration: 0.3, ease: "easeInOut" }
                    }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.1}
                    dragMomentum={false}
                    dragTransition={{ power: 0.2, timeConstant: 200 }}
                    onDragEnd={(e, { offset, velocity }) => {
                        const swipe = swipePower(offset.x, velocity.x);
                        if (swipe < -swipeConfidenceThreshold) {
                            paginate(1);
                        } else if (swipe > swipeConfidenceThreshold) {
                            paginate(-1);
                        }
                    }}
                    className="absolute inset-0 flex flex-col cursor-grab active:cursor-grabbing touch-pan-y"
                    style={{ touchAction: 'pan-y' }}
                >
                    {/* MAIN CONTENT - Flexible layout based on media presence */}
                    <div className="flex-1 overflow-y-auto flex flex-col">

                        {/* MEDIA SECTION - Centered, pushed down (only if media exists) */}
                        {hasMedia && (
                            <div className="flex-shrink-0 flex items-center justify-center min-h-[40vh] max-h-[60vh] w-full pt-32">
                                {isVideo ? (
                                    <video
                                        src={item.mediaUrl}
                                        poster={item.thumbnailUrl}
                                        controls
                                        className="max-w-full max-h-full object-contain rounded-lg"
                                        playsInline
                                    />
                                ) : (
                                    <img
                                        src={item.mediaUrl}
                                        alt="Media content"
                                        className="max-w-full max-h-full object-contain rounded-lg pointer-events-none"
                                        draggable={false}
                                    />
                                )}
                            </div>
                        )}

                        {/* SPACER - Push content down when no media */}
                        {!hasMedia && (
                            <div className="flex-shrink-0 h-[40vh]"></div>
                        )}

                        {/* INFO SECTION - Below media or below spacer */}
                        <div className={`px-5 ${hasMedia ? 'pt-6' : 'pt-8'} pb-8`}>

                            {/* Sender Name - Bỏ chữ "From" */}
                            <h2 className="text-white text-lg font-semibold mb-1">
                                {item.user?.name || 'Unknown'}
                            </h2>

                            {/* Timestamp */}
                            <div className="flex items-center gap-1.5 text-gray-400 text-sm mb-4">
                                <Clock size={14} />
                                <span>{timestamp}</span>
                            </div>

                            {/* Message Content */}
                            {item.content && (
                                <div className="text-gray-200 text-base leading-relaxed">
                                    <p>{displayText}</p>

                                    {isLongText && (
                                        <button
                                            onClick={() => setIsTextExpanded(!isTextExpanded)}
                                            className="text-[#ff5722] font-medium mt-2 hover:underline"
                                        >
                                            {isTextExpanded ? 'Thu gọn' : 'Xem thêm'}
                                        </button>
                                    )}
                                </div>
                            )}

                            <div className="h-8"></div>
                        </div>

                    </div>
                </motion.div>
            </AnimatePresence>

        </div>
    );
};

export default CommentDetailView;
