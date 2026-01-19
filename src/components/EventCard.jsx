import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, MapPin, Globe, Users } from 'lucide-react';

const EventCard = ({ event, onEventClick }) => {
    return (
        <div className="flex gap-3 sm:gap-4 relative pb-6 sm:pb-8">
            {/* Timeline Node */}
            <div className="flex flex-col items-center min-w-[44px] sm:min-w-[50px] relative pt-0 justify-start">
                {/*
                   LOGIC BACKEND (Dành cho Dev tích hợp):
                   - Dữ liệu `event` sẽ được fetch từ API.
                   - `isNewMonth`: true nếu tháng khác với event trước.
                */}

                {/* Month Label: Absolute positioning to float above without affecting flow */}
                {event.isNewMonth && (
                    <div className="absolute -top-8 sm:-top-9 text-[#ff5722] font-bold text-xs sm:text-sm uppercase tracking-wider px-1 z-20">
                        {event.month}
                    </div>
                )}

                {/* Connecting Line */}
                <div className="absolute top-0 bottom-0 w-[1.5px] sm:w-[2px] bg-gray-200/50 z-0 transform translate-x-[0.5px]"></div>

                {/* Date Bubble: Static position at top 0 to align with Card */}
                <div className={`
                flex flex-col items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl z-10 shadow-sm relative shrink-0
                ${event.active ? 'bg-[#ff5722]/10 text-[#ff5722]' : 'bg-white border border-gray-100 text-gray-400'}
             `}>
                    <span className="font-bold text-base sm:text-lg">{event.date}</span>
                </div>
            </div>

            {/* Card Content */}
            <ScrollAwareCard event={event} onEventClick={onEventClick} />
        </div>
    );
};

import { useScroll, useTransform } from 'framer-motion';

const ScrollAwareCard = ({ event, onEventClick }) => {
    const ref = useRef(null);
    // LOGIC BACKEND: Ưu tiên lấy ảnh đầu tiên trong mảng images, nếu không có thì fallback về biến image đơn
    const displayImage = event.images && event.images.length > 0 ? event.images[0] : event.image;
    const hasImage = !!displayImage;

    // Track scroll progress of the card relative to the viewport
    // 0 = entering from bottom, 0.5 = center, 1 = leaving top
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    // Animate values based on scroll position (Peak at 0.5 - Center)
    // We use a broader plateau in the middle [0.45, 0.55] so it stays fully expanded for a bit
    const inputRange = [0.3, 0.5, 0.7];

    // Image Height: Small -> Large -> Small (responsive)
    const imageHeight = useTransform(scrollYProgress, inputRange, [90, 160, 90]);
    const imageScale = useTransform(scrollYProgress, inputRange, [1.1, 1, 1.1]);
    const imageGrayscale = useTransform(scrollYProgress, inputRange, ["10%", "0%", "10%"]);

    // Title Size (rem-like scaling approximated, or just scale)
    // Using scale for title might be jittery on text, let's use fontSize interpolation if possible,
    // but fontSize check ensures string '1rem' etc. Framer motion handles number fontSizes well (px).
    // Let's use scale origin left to keep it smoother or just mapped alignment.
    // Simpler: Animate paddingY of container to "push" layout.
    const containerPaddingY = useTransform(scrollYProgress, inputRange, [10, 14, 10]);
    const titleMarginBottom = useTransform(scrollYProgress, inputRange, [0, 14, 0]);
    const titleScale = useTransform(scrollYProgress, inputRange, [1, 1.12, 1]);

    // Extra Info (Meta + Footer)
    // 0 opacity at edges, 1 in center
    const infoOpacity = useTransform(scrollYProgress, inputRange, [0, 1, 0]);
    // Height estimation for Meta+Footer to animate opening (responsive)
    const infoHeight = useTransform(scrollYProgress, inputRange, [0, 75, 0]);

    return (
        <motion.div
            onClick={() => onEventClick && onEventClick(event)}
            ref={ref}
            className="flex-1 rounded-[1.25rem] sm:rounded-[1.5rem] overflow-hidden relative shadow-sm border border-gray-800 bg-[#1c1c1e] group cursor-pointer"
            style={{
                // Optional: Scale entire card slightly?
                // scale: useTransform(scrollYProgress, inputRange, [0.95, 1, 0.95])
            }}
        >
            {/* Image Section */}
            {hasImage && (
                <motion.div
                    style={{ height: imageHeight }}
                    className="relative w-full overflow-hidden will-change-[height]"
                >
                    {/* LOGIC BACKEND: Lấy ảnh đầu tiên trong mảng images (event.images[0]) */}
                    <motion.img
                        src={displayImage}
                        alt={event.title}
                        className="w-full h-full object-cover"
                        style={{
                            scale: imageScale,
                            filter: useTransform(imageGrayscale, g => `grayscale(${g})`)
                        }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                </motion.div>
            )}

            {/* Info Section */}
            <motion.div
                className="px-4 sm:px-5"
                style={{
                    paddingTop: containerPaddingY,
                    paddingBottom: containerPaddingY
                }}
            >
                {/*
                   LOGIC BACKEND:
                   - Title: string (max 2 dòng) -> use line-clamp-2
                   - Author: event.creator.name
                   - Privacy: event.visibility ('public' | 'private' | 'only_me')
                   - Category: event.category_name (Du Lịch, Ăn Uống...)
                */}
                <motion.h3
                    className="font-bold text-white text-base sm:text-lg leading-snug origin-left line-clamp-2 text-ellipsis overflow-hidden break-words pr-1"
                    style={{
                        scale: titleScale,
                        marginBottom: titleMarginBottom
                    }}
                >
                    {event.title}
                </motion.h3>

                {/* Details Wrapper (Meta + Footer) */}
                <motion.div
                    style={{
                        height: infoHeight,
                        opacity: infoOpacity,
                    }}
                    className="overflow-hidden"
                >
                    {/* Meta Info */}
                    <div className="flex items-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-gray-200 mb-3 sm:mb-4 font-medium">
                        <span className="flex items-center gap-1 text-white">
                            <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> {event.author}
                        </span>
                        <span className="flex items-center gap-1 text-white">
                            <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Public
                        </span>
                        <span className="flex items-center gap-1 text-white">
                            <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Du Lịch
                        </span>
                    </div>

                    {/* Footer - LOGIC BACKEND: Participants (List avatar), Comment Count */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <div className="text-[9px] sm:text-[10px] font-semibold text-gray-500">
                                +12 người tham gia
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#ff5722] text-white text-[11px] sm:text-xs font-bold flex items-center gap-1 shadow-lg shadow-orange-500/30">
                                <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="currentColor" /> 3
                            </button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

export default EventCard;
