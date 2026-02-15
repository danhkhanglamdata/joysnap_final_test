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

    // Use createdDate from API or fallback to hardcoded time
    const timestamp = item.createdDate || '16:00 PM';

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

    // Swipe detection - Sensitive for quick navigation
    const swipeConfidenceThreshold = 3000;
    const swipePower = (offset, velocity) => Math.abs(offset) * velocity;

    // Animation variants - Instagram-style slide (continuous flow)
    const variants = {
        enter: (direction) => ({
            // Swipe left (next) → New comment vào từ phải
            // Swipe right (prev) → New comment vào từ trái
            x: direction > 0 ? '100%' : '-100%',
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            // Swipe left (next) → Old comment ra sang trái
            // Swipe right (prev) → Old comment ra sang phải
            zIndex: 0,
            x: direction > 0 ? '-100%' : '100%',  // ✨ FIX: Đảo ngược direction
            opacity: 0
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

                {allComments.length > 0 && (
                    <span className="text-white text-base sm:text-lg font-bold drop-shadow-lg">
                        {currentIndex + 1} / {allComments.length}
                    </span>
                )}

                <div className="w-10 h-10 sm:w-11 sm:h-11"></div>
            </div>

            {/* SWIPEABLE FULL AREA - Instagram-style continuous slide */}
            <AnimatePresence initial={false} custom={direction}>
                <motion.div
                    key={item.id}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                        x: { type: "spring", stiffness: 350, damping: 35, restDelta: 0.5 },
                        opacity: { duration: 0.25 }
                    }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.7}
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

                        {/* MEDIA SECTION - Primary visual, takes more space (60% height to avoid header) */}
                        {hasMedia && (
                            <div className="flex-shrink-0 flex items-center justify-center h-[60vh] w-full bg-black/20 mt-20">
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
                        {/* SPACER - Push content down when no media to keep layout consistent or center text */}
                        {!hasMedia && (
                            <div className="flex-shrink-0 h-[30vh]"></div>
                        )}

                        {/* INFO SECTION - Below media */}
                        <div className={`px-5 py-6`}>

                            {/* Message Content - Priority 2 */}
                            {item.content && (
                                <div className="text-gray-200 text-lg leading-relaxed mb-3">
                                    <p>{displayText}</p>

                                    {isLongText && (
                                        <button
                                            onClick={() => setIsTextExpanded(!isTextExpanded)}
                                            className="text-[#ff5722] font-medium mt-1 hover:underline text-sm"
                                        >
                                            {isTextExpanded ? 'Thu gọn' : 'Xem thêm'}
                                        </button>
                                    )}
                                </div>
                            )}

                            {/* Sender Name - Priority 3 */}
                            <h2 className="text-white text-base font-bold mb-1">
                                {item.user?.name || 'Unknown'}
                            </h2>

                            {/* Timestamp - Priority 4 */}
                            <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                                <Clock size={12} />
                                <span>{timestamp}</span>
                            </div>

                            <div className="h-8"></div>
                        </div>

                    </div>
                </motion.div>
            </AnimatePresence>

        </div>
    );
};

export default CommentDetailView;
