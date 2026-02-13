import React from 'react';
import { MessageCircle, Tag, Globe, Users, Lock, User } from 'lucide-react';
import { EVENT_TYPE_LABELS } from '../../services/eventService';

/**
 * EventCard - Card hiển thị event trong timeline
 * 
 * UPDATED: Bỏ scroll-driven animations, hiển thị đầy đủ thông tin luôn
 * - Image height: 160px (fixed)
 * - Title: Always visible với scale 1.12
 * - Meta info: Always visible
 * - Footer: Always visible
 */
const EventCard = React.memo(({ event, onEventClick }) => {
    // LOGIC BACKEND: Ưu tiên lấy ảnh đầu tiên trong mảng images
    const displayImage = event.images && event.images.length > 0 ? event.images[0] : event.image;
    const hasImage = !!displayImage;

    // Get event type label
    const eventTypeLabel = EVENT_TYPE_LABELS[event.eventType] || 'Khác';

    // Privacy status
    const privacyLabel = event.isPrivate ? 'Riêng Tư' : 'Công Khai';
    const PrivacyIcon = event.isPrivate ? Lock : Globe;

    return (
        <div className="flex gap-3 sm:gap-4 relative pb-6 sm:pb-8" data-event-id={event.id}>
            {/* ============ TIMELINE NODE ============ */}
            <div className="flex flex-col items-center min-w-[50px] sm:min-w-[60px] relative pt-0 justify-start">
                {/* Month Label: Absolute positioning to float above */}
                {event.isNewMonth && (
                    <div className="absolute -top-8 sm:-top-9 text-[#ff5722] font-bold text-xs sm:text-sm uppercase tracking-wider px-1 z-20 whitespace-nowrap">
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
                className="flex-1 rounded-2xl sm:rounded-3xl overflow-hidden relative shadow-sm bg-[#1c1c1e] cursor-pointer hover:shadow-lg transition-shadow"
            >
                {/* Image Section - Fixed height 160px */}
                {hasImage && (
                    <div className="relative w-full h-[160px] overflow-hidden">
                        <img
                            src={displayImage}
                            alt={event.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                    </div>
                )}

                {/* Info Section - Always visible */}
                <div className="px-4 sm:px-5 py-3.5">
                    {/* Title - Native sizing instead of transform for better padding control */}
                    <h3
                        className="font-bold text-white text-lg sm:text-xl leading-snug line-clamp-2 overflow-hidden mb-3.5"
                    >
                        {event.title}
                    </h3>

                    {/* Meta Info */}
                    <div className="flex items-center gap-3 text-xs text-gray-200 mb-4 font-medium">
                        <span className="flex items-center gap-1.5 text-white">
                            <User className="w-3.5 h-3.5" /> {event.author}
                        </span>
                        <span className="flex items-center gap-1.5 text-white">
                            <PrivacyIcon className="w-3.5 h-3.5" /> {privacyLabel}
                        </span>
                        <span className="flex items-center gap-1.5 text-white">
                            <Tag className="w-3.5 h-3.5" /> {eventTypeLabel}
                        </span>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <div className="text-xs font-semibold text-gray-600">
                                {event.participants > 0 ? `+${event.participants} người tham gia` : 'Chưa có người tham gia'}
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button className="px-3 py-1.5 rounded-full bg-[#ff5722] text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-orange-500/30">
                                <MessageCircle className="w-3.5 h-3.5" fill="currentColor" /> {event.comments || 0}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}, (prevProps, nextProps) => {
    // Re-render nếu id, active status, hoặc comment count thay đổi
    return prevProps.event.id === nextProps.event.id &&
        prevProps.event.active === nextProps.event.active &&
        prevProps.event.comments === nextProps.event.comments &&
        prevProps.event.totalComments === nextProps.event.totalComments;
});

export default EventCard;

