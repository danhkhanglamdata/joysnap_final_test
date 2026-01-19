import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Calendar, Users, Globe, MapPin, Share } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TabBar from './TabBar';

const EventDetailPage = ({ event, onBack }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [[page, direction], setPage] = useState([0, 0]);

    // Get images array (prioritize images array, fallback to single image)
    const eventImages = event?.images || (event?.image ? [event.image] : []);
    const hasImages = eventImages.length > 0;

    if (!event) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <p className="text-gray-500">Event not found</p>
            </div>
        );
    }

    // Navigate to next/previous image
    const paginate = (newDirection) => {
        const newIndex = currentImageIndex + newDirection;
        if (newIndex >= 0 && newIndex < eventImages.length) {
            setCurrentImageIndex(newIndex);
            setPage([newIndex, newDirection]);
        }
    };

    // Swipe detection
    const swipeConfidenceThreshold = 10000;
    const swipePower = (offset, velocity) => {
        return Math.abs(offset) * velocity;
    };

    const variants = {
        enter: (direction) => {
            return {
                x: direction > 0 ? 300 : -300,
                opacity: 0
            };
        },
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction) => {
            return {
                zIndex: 0,
                x: direction < 0 ? 300 : -300,
                opacity: 0
            };
        }
    };

    return (
        <div className="min-h-screen bg-white text-gray-900 pb-24">
            {/* Image Carousel with Swipe Support */}
            {hasImages && (
                <div className="relative w-full h-[300px] overflow-hidden bg-black">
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
                            transition={{
                                x: { type: "spring", stiffness: 300, damping: 30 },
                                opacity: { duration: 0.2 }
                            }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={1}
                            onDragEnd={(e, { offset, velocity }) => {
                                const swipe = swipePower(offset.x, velocity.x);

                                if (swipe < -swipeConfidenceThreshold) {
                                    paginate(1);
                                } else if (swipe > swipeConfidenceThreshold) {
                                    paginate(-1);
                                }
                            }}
                            className="absolute w-full h-full object-contain cursor-grab active:cursor-grabbing"
                        />
                    </AnimatePresence>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 pointer-events-none" />

                    {/* Floating Header Buttons */}
                    <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-4 pt-12 pb-4">
                        <button
                            onClick={onBack}
                            className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center hover:bg-white transition-all shadow-lg"
                        >
                            <ChevronLeft size={24} className="text-gray-800" />
                        </button>
                        <h1 className="text-lg font-bold text-white drop-shadow-lg">Event Details</h1>
                        <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center hover:bg-white transition-all shadow-lg">
                            <Share size={20} className="text-gray-800" />
                        </button>
                    </div>

                    {/* Arrow Navigation Buttons */}
                    {eventImages.length > 1 && (
                        <>
                            {/* Previous Button */}
                            {currentImageIndex > 0 && (
                                <button
                                    onClick={() => paginate(-1)}
                                    className="absolute left-2 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center hover:bg-white transition-all shadow-lg opacity-0 hover:opacity-100 focus:opacity-100"
                                    aria-label="Previous image"
                                >
                                    <ChevronLeft size={24} className="text-gray-800" />
                                </button>
                            )}

                            {/* Next Button */}
                            {currentImageIndex < eventImages.length - 1 && (
                                <button
                                    onClick={() => paginate(1)}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center hover:bg-white transition-all shadow-lg opacity-0 hover:opacity-100 focus:opacity-100"
                                    aria-label="Next image"
                                >
                                    <ChevronRight size={24} className="text-gray-800" />
                                </button>
                            )}
                        </>
                    )}

                    {/* Image Indicators - Instagram Style */}
                    {eventImages.length > 1 && (
                        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 z-10 px-4 pointer-events-none">
                            {eventImages.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        setCurrentImageIndex(idx);
                                        setPage([idx, idx > currentImageIndex ? 1 : -1]);
                                    }}
                                    className={`h-[3px] rounded-full transition-all duration-300 pointer-events-auto ${
                                        idx === currentImageIndex
                                            ? 'bg-white w-7'
                                            : 'bg-white/50 w-[3px] hover:bg-white/70'
                                    }`}
                                    aria-label={`View image ${idx + 1}`}
                                />
                            ))}
                        </div>
                    )}

                    {/* Image Counter Text */}
                    {eventImages.length > 1 && (
                        <div className="absolute top-20 right-4 z-50 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-md pointer-events-none">
                            <span className="text-white text-xs font-medium">
                                {currentImageIndex + 1}/{eventImages.length}
                            </span>
                        </div>
                    )}
                </div>
            )}

            {/* Content - Full White Background */}
            <div className="px-4 pt-4 pb-8 bg-white min-h-screen">
                {/* Title */}
                <h2 className="text-xl font-bold text-gray-900 leading-tight mb-3">
                    {event.title}
                </h2>

                {/* Description */}
                <div className="mb-5">
                    <p className="text-sm text-gray-600 leading-relaxed">
                        Kỷ niệm 20 năm Ngày Dí sân Văn hóa Việt Nam (23/11/2005 - 23/11/2025), Bảo tàng TPHCM mở triển lãm Nam điền - ý phục người Việt qua... <span className="text-[#ff5722] font-semibold cursor-pointer">Xem Thêm</span>
                    </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3 mb-5 pb-5 border-b border-gray-100">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 shadow-sm">
                        <img
                            src="https://i.pravatar.cc/150?img=12"
                            alt={event.author}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-gray-900 text-sm">{event.author}</h3>
                        <p className="text-xs text-gray-500">Event Creator</p>
                    </div>
                </div>

                {/* Event Info Row with Button */}
                <div className="flex items-start justify-between gap-4 mb-4">
                    {/* Left Side - Event Info */}
                    <div className="flex-1 space-y-3">
                        {/* Time */}
                        <div className="flex items-center gap-2 text-xs">
                            <Calendar size={14} className="text-gray-500 flex-shrink-0" />
                            <span className="text-gray-900 font-medium">09/01/2026 • 16:00 PM</span>
                        </div>

                        {/* Participants */}
                        <div className="flex items-center gap-2 text-xs">
                            <Users size={14} className="text-gray-500 flex-shrink-0" />
                            <span className="text-gray-900 font-medium">+12 người tham gia</span>
                        </div>

                        {/* Privacy & Category */}
                        <div className="flex items-center gap-2 text-xs">
                            <Globe size={14} className="text-gray-500 flex-shrink-0" />
                            <span className="text-gray-900 font-medium">Public</span>
                            <span className="text-gray-300">•</span>
                            <MapPin size={14} className="text-gray-500 flex-shrink-0" />
                            <span className="text-gray-900 font-medium">Du lịch</span>
                        </div>
                    </div>

                    {/* Right Side - Comment Button */}
                    <button className="px-5 py-3 rounded-full bg-[#ff5722] text-white text-sm font-bold flex items-center gap-2 shadow-lg shadow-orange-500/30 hover:bg-[#f4511e] transition-all flex-shrink-0">
                        <MessageCircle size={16} fill="currentColor" />
                        <span>+12</span>
                        <span>Bấm Để Xem</span>
                    </button>
                </div>
            </div>

            <TabBar />
        </div>
    );
};

export default EventDetailPage;
