import React from 'react';
import { MessageCircle, MapPin, Globe, Users } from 'lucide-react';

/**
 * EventCard - Card hiển thị event trong timeline
 * 
 * UPDATED: Bỏ scroll-driven animations, hiển thị đầy đủ thông tin luôn
 * - Image height: 160px (fixed)
 * - Title: Always visible với scale 1.12
 * - Meta info: Always visible
 * - Footer: Always visible
 */
const EventCard = ({ event, onEventClick }) => {
    // LOGIC BACKEND: Ưu tiên lấy ảnh đầu tiên trong mảng images
    const displayImage = event.images && event.images.length > 0 ? event.images[0] : event.image;
    const hasImage = !!displayImage;

    return (
        <div className="flex gap-3 sm:gap-4 relative pb-6 sm:pb-8" data-event-id={event.id}>
            {/* ============ TIMELINE NODE ============ */}
            <div className="flex flex-col items-center min-w-[44px] sm:min-w-[50px] relative pt-0 justify-start">
                {/*
                   LOGIC BACKEND (Dành cho Dev tích hợp):
                   - Dữ liệu `event` sẽ được fetch từ API.
                   - `isNewMonth`: true nếu tháng khác với event trước.
                */}

                {/* Month Label: Absolute positioning to float above */}
                {event.isNewMonth && (
                    <div className="absolute -top-8 sm:-top-9 text-[#ff5722] font-bold text-xs sm:text-sm uppercase tracking-wider px-1 z-20">
                        {event.month}
                    </div>
                )}

                {/* Connecting Line */}
                <div className="absolute top-0 bottom-0 w-[1.5px] sm:w-[2px] bg-gray-200/50 z-0 transform translate-x-[0.5px]"></div>

                {/* Date Bubble */}
                <div className={`
                    flex flex-col items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl z-10 shadow-sm relative shrink-0
                    ${event.active ? 'bg-[#ff5722]/10 text-[#ff5722]' : 'bg-white border border-gray-100 text-gray-400'}
                `}>
                    <span className="font-bold text-base sm:text-lg">{event.date}</span>
                </div>
            </div>

            {/* ============ CARD CONTENT ============ */}
            <div
                onClick={() => onEventClick && onEventClick(event)}
                className="flex-1 rounded-[1.25rem] sm:rounded-[1.5rem] overflow-hidden relative shadow-sm border border-gray-800 bg-[#1c1c1e] cursor-pointer hover:shadow-lg transition-shadow"
            >
                {/* Image Section - Fixed height 160px */}
                {hasImage && (
                    <div className="relative w-full h-[160px] overflow-hidden">
                        {/* LOGIC BACKEND: Lấy ảnh đầu tiên trong mảng images (event.images[0]) */}
                        <img
                            src={displayImage}
                            alt={event.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                    </div>
                )}

                {/* Info Section - Always visible */}
                <div className="px-4 sm:px-5 py-3.5">
                    {/*
                       LOGIC BACKEND:
                       - Title: string (max 2 dòng) -> use line-clamp-2
                       - Author: event.creator.name
                       - Privacy: event.visibility ('public' | 'private' | 'only_me')
                       - Category: event.category_name (Du Lịch, Ăn Uống...)
                    */}

                    {/* Title - Always scaled to 1.12 */}
                    <h3
                        className="font-bold text-white text-base sm:text-lg leading-snug line-clamp-2 text-ellipsis overflow-hidden break-words pr-1 mb-3.5"
                        style={{ transform: 'scale(1.12)', transformOrigin: 'left' }}
                    >
                        {event.title}
                    </h3>

                    {/* Meta Info - Always visible */}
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

                    {/* Footer - Always visible */}
                    {/* LOGIC BACKEND: Participants (List avatar), Comment Count */}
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
                </div>
            </div>
        </div>
    );
};

export default EventCard;

