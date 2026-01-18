import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { MoreHorizontal, MessageCircle, MapPin, Globe, Users } from 'lucide-react';

const EventCard = ({ event }) => {
    return (
        <div className="flex gap-4 relative pb-8">
            {/* Timeline Node */}
            <div className="flex flex-col items-center min-w-[50px] relative pt-0 justify-start">
                {/* 
                   LOGIC BACKEND (Dành cho Dev tích hợp):
                   - Dữ liệu `event` sẽ được fetch từ API.
                   - `isNewMonth`: true nếu tháng khác với event trước.
                */}

                {/* Month Label: Absolute positioning to float above without affecting flow */}
                {event.isNewMonth && (
                    <div className="absolute -top-9 text-[#ff5722] font-bold text-sm uppercase tracking-wider px-1 z-20">
                        {event.month}
                    </div>
                )}

                {/* Connecting Line */}
                <div className="absolute top-0 bottom-0 w-[2px] bg-gray-200/50 z-0 transform translate-x-[0.5px]"></div>

                {/* Date Bubble: Static position at top 0 to align with Card */}
                <div className={`
                flex flex-col items-center justify-center w-12 h-12 rounded-2xl z-10 shadow-sm relative shrink-0
                ${event.active ? 'bg-[#ff5722]/10 text-[#ff5722]' : 'bg-white border border-gray-100 text-gray-400'}
             `}>
                    <span className="font-bold text-lg">{event.date}</span>
                </div>
            </div>

            {/* Card Content */}
            <ScrollAwareCard event={event} />
        </div>
    );
};

import { useScroll, useTransform } from 'framer-motion';

const ScrollAwareCard = ({ event }) => {
    const ref = useRef(null);
    const hasImage = !!event.image;

    // Track scroll progress of the card relative to the viewport
    // 0 = entering from bottom, 0.5 = center, 1 = leaving top
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    // Animate values based on scroll position (Peak at 0.5 - Center)
    // We use a broader plateau in the middle [0.45, 0.55] so it stays fully expanded for a bit
    const inputRange = [0.3, 0.5, 0.7];

    // Image Height: Small -> Large -> Small
    const imageHeight = useTransform(scrollYProgress, inputRange, [100, 180, 100]);
    const imageScale = useTransform(scrollYProgress, inputRange, [1.1, 1, 1.1]);
    const imageGrayscale = useTransform(scrollYProgress, inputRange, ["10%", "0%", "10%"]);

    // Title Size (rem-like scaling approximated, or just scale)
    // Using scale for title might be jittery on text, let's use fontSize interpolation if possible, 
    // but fontSize check ensures string '1rem' etc. Framer motion handles number fontSizes well (px). 
    // Let's use scale origin left to keep it smoother or just mapped alignment.
    // Simpler: Animate paddingY of container to "push" layout.
    const containerPaddingY = useTransform(scrollYProgress, inputRange, [12, 24, 12]);
    const titleMarginBottom = useTransform(scrollYProgress, inputRange, [0, 16, 0]);
    const titleScale = useTransform(scrollYProgress, inputRange, [1, 1.15, 1]);

    // Extra Info (Meta + Footer)
    // 0 opacity at edges, 1 in center
    const infoOpacity = useTransform(scrollYProgress, inputRange, [0, 1, 0]);
    // Height estimation for Meta+Footer to animate opening
    // Adjust 100px based on actual content size
    const infoHeight = useTransform(scrollYProgress, inputRange, [0, 100, 0]);

    return (
        <motion.div
            ref={ref}
            className="flex-1 rounded-[1.5rem] overflow-hidden relative shadow-sm border border-gray-800 bg-[#1c1c1e] group cursor-pointer"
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
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover"
                        style={{
                            scale: imageScale,
                            filter: useTransform(imageGrayscale, g => `grayscale(${g})`)
                        }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                    <div className="absolute top-4 right-4">
                        <button className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                            <MoreHorizontal size={16} />
                        </button>
                    </div>
                </motion.div>
            )}

            {/* Info Section */}
            <motion.div
                className="px-5"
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
                    className="font-bold text-white leading-tight origin-left line-clamp-2 text-ellipsis overflow-hidden"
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
                    <div className="flex items-center gap-3 text-xs text-gray-400 mb-4 font-medium">
                        <span className="flex items-center gap-1 text-gray-200">
                            <Users size={12} className="text-[#ff5722]" /> {event.author}
                        </span>
                        <span className="flex items-center gap-1">
                            <Globe size={12} /> Public
                        </span>
                        <span className="flex items-center gap-1">
                            <MapPin size={12} /> Du Lịch
                        </span>
                    </div>

                    {/* Footer - LOGIC BACKEND: Participants (List avatar), Comment Count */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center -space-x-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                                    <img src={`https://i.pravatar.cc/150?img=${i + 10}`} className="w-full h-full object-cover" alt="User" />
                                </div>
                            ))}
                            <div className="text-[10px] pl-3 font-semibold text-gray-500">
                                +12 người tham gia
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button className="px-3 py-1.5 rounded-full bg-[#ff5722] text-white text-xs font-bold flex items-center gap-1 shadow-lg shadow-orange-500/30">
                                <MessageCircle size={12} fill="currentColor" /> 3
                            </button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

export default EventCard;
