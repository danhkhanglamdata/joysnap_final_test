import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MessageCircle, Calendar, Users, Globe, MapPin, Share as ShareIcon, Image as ImageIcon, FileVideo } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import EventComments from '../Event/EventComments';

/**
 * GuestEventDetail
 * Simplified version of EventDetailPage for guests
 * - No "Edit" button
 * - "Back" goes to Home (or Join screen)
 * - "Share" leads to GuestSharePage
 * - Auth guards on interactive elements
 */
const GuestEventDetail = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const event = location.state?.event;

    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [[page, direction], setPage] = useState([0, 0]);
    const [isExpanded, setIsExpanded] = useState(false);
    const [isTitleExpanded, setIsTitleExpanded] = useState(false);
    const [showComments, setShowComments] = useState(false);

    // Get images array
    const eventImages = event?.images || (event?.image ? [event.image] : []);
    const hasImages = eventImages.length > 0;

    useEffect(() => {
        window.scrollTo(0, 0);
        if (!event) {
            navigate('/'); // Redirect to welcome if no event data
        }
    }, [event, navigate]);

    if (!event) return null;

    // --- CAROUSEL LOGIC (Reused) ---
    const paginate = (newDirection) => {
        const newIndex = currentImageIndex + newDirection;
        if (newIndex >= 0 && newIndex < eventImages.length) {
            setCurrentImageIndex(newIndex);
            setPage([newIndex, newDirection]);
        }
    };

    // Swipe detection
    const swipeConfidenceThreshold = 10000;
    const swipePower = (offset, velocity) => Math.abs(offset) * velocity;

    const variants = {
        enter: (direction) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
        center: { zIndex: 1, x: 0, opacity: 1 },
        exit: (direction) => ({ zIndex: 0, x: direction < 0 ? 300 : -300, opacity: 0 })
    };

    return (
        <div className="min-h-screen bg-white text-gray-900 pb-20 sm:pb-24">
            {/* Header */}
            <div className={`${hasImages ? 'absolute' : 'sticky'} top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 pb-3 sm:pb-4 ${hasImages ? '' : 'bg-white border-b border-gray-100'}`} style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                <button
                    onClick={() => navigate('/')} // Guest Back -> Welcome/Home
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full ${hasImages ? 'bg-white/90 backdrop-blur-md' : 'bg-gray-100'} flex items-center justify-center hover:${hasImages ? 'bg-white' : 'bg-gray-200'} transition-all shadow-lg`}
                >
                    <ChevronLeft className={`w-6 h-6 sm:w-7 sm:h-7 ${hasImages ? 'text-gray-800' : 'text-gray-900'}`} />
                </button>
                <div className="flex gap-2">
                    {/* Share Button */}
                    <button
                        onClick={() => {
                            // Copy link specifically for guest sharing
                            navigator.clipboard.writeText(window.location.href);
                            alert('Đã sao chép liên kết sự kiện!');
                        }}
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full ${hasImages ? 'bg-white/90 backdrop-blur-md' : 'bg-gray-100'} flex items-center justify-center hover:${hasImages ? 'bg-white' : 'bg-gray-200'} transition-all shadow-lg text-[#ff5722]`}
                    >
                        <ShareIcon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.5} />
                    </button>
                </div>
            </div>

            {/* Image Carousel */}
            {hasImages && (
                <div className="relative w-full h-[35vh] sm:h-[40vh] overflow-hidden bg-black">
                    <AnimatePresence initial={false} custom={direction}>
                        <motion.img
                            key={page}
                            src={eventImages[currentImageIndex]}
                            alt={event.title}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={1}
                            onDragEnd={(e, { offset, velocity }) => {
                                const swipe = swipePower(offset.x, velocity.x);
                                if (swipe < -swipeConfidenceThreshold) paginate(1);
                                else if (swipe > swipeConfidenceThreshold) paginate(-1);
                            }}
                            className="absolute w-full h-full object-contain cursor-grab active:cursor-grabbing"
                        />
                    </AnimatePresence>
                    {/* Navigation Arrows & Indicators (Same as EventDetail) */}
                    {eventImages.length > 1 && (
                        <>
                            <div className="absolute bottom-3 sm:bottom-4 left-0 right-0 flex justify-center gap-1.5 z-10 px-4 pointer-events-none">
                                {eventImages.map((_, idx) => (
                                    <div key={idx} className={`h-[3px] rounded-full transition-all duration-300 ${idx === currentImageIndex ? 'bg-white w-6' : 'bg-white/50 w-[3px]'}`} />
                                ))}
                            </div>
                        </>
                    )}
                </div>
            )}

            {/* Content Body */}
            <div className="px-4 sm:px-6 pt-3 sm:pt-4 pb-6 sm:pb-8 bg-white min-h-screen">
                {/* Title */}
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight mb-2 sm:mb-3">
                    {event.title}
                </h2>

                {/* Description */}
                <div className="mb-2 sm:mb-3">
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                        {event.description || "Không có mô tả cho sự kiện này."}
                    </p>
                </div>

                {/* Event Info Row with Button */}
                <div className="flex items-stretch justify-between gap-3 sm:gap-4 mb-4">
                    {/* Left Side - Event Info */}
                    <div className="flex-1 space-y-2 sm:space-y-2.5">
                        {/* Time */}
                        <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                            <Calendar className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-500 flex-shrink-0" />
                            <span className="text-gray-900 font-medium">09/01/2026 • 16:00 PM</span>
                        </div>

                        {/* Participants */}
                        <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                            <Users className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-500 flex-shrink-0" />
                            <span className="text-gray-900 font-medium">+12 người tham gia</span>
                        </div>

                        {/* Privacy & Category */}
                        <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                            <Globe className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-500 flex-shrink-0" />
                            <span className="text-gray-900 font-medium">Public</span>
                            <span className="text-gray-300">•</span>
                            <MapPin className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-500 flex-shrink-0" />
                            <span className="text-gray-900 font-medium">Du lịch</span>
                        </div>
                    </div>

                    {/* Right Side - Comment Button */}
                    <button
                        className="rounded-xl sm:rounded-2xl bg-[#ff5722] text-white px-3 sm:px-4 py-2 sm:py-2.5 flex items-center gap-2 sm:gap-3 shadow-lg shadow-orange-500/30 hover:bg-[#f4511e] transition-all flex-shrink-0"
                        onClick={() => navigate('/event/comments', { state: { event } })}
                    >
                        <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8" fill="currentColor" />
                        <div className="flex flex-col items-start justify-center">
                            <span className="text-lg sm:text-xl font-bold leading-tight">+12</span>
                            <span className="text-[10px] sm:text-[11px] font-medium leading-tight whitespace-nowrap">Bấm Để Xem</span>
                        </div>
                    </button>
                </div>

                {/* CTA - Share Emotion */}
                <div className="mt-5 sm:mt-6">
                    <button
                        className="w-full flex items-center gap-3 bg-orange-50 hover:bg-orange-100 border border-orange-100 rounded-xl sm:rounded-2xl px-4 py-3 transition-colors group relative overflow-hidden"
                        onClick={() => navigate('/guest/share-comment', { state: { event } })}
                    >
                        {/* Highlight Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:animate-shimmer" />

                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[#ff5722] text-white flex-shrink-0 shadow-md">
                            <ShareIcon className="w-5 h-5" />
                        </div>
                        <span className="flex-1 text-left text-sm sm:text-base text-gray-800 font-bold">
                            Chia sẻ ảnh & Cảm xúc của bạn
                        </span>
                        <div className="flex gap-2 mr-2">
                            <div className="text-[#ff5722] font-bold text-[10px] sm:text-xs border border-[#ff5722] rounded px-0.5 flex items-center justify-center h-5 sm:h-5.5">
                                GIF
                            </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                    </button>
                    <p className="text-center text-xs text-gray-400 mt-2">
                        Không cần đăng nhập • Nhanh chóng & Dễ dàng
                    </p>
                </div>
            </div>
        </div>
    );
};

export default GuestEventDetail;
