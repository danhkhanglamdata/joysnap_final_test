import React from 'react';
import { MessageCircle, MapPin, Globe, Users } from 'lucide-react';

const DesktopEventCard = ({ event, onClick }) => {
    // Logic: Use first image or fallback
    const displayImage = event.images && event.images.length > 0 ? event.images[0] : event.image;

    return (
        <div className="flex gap-6 relative pb-8 group" data-event-id={event.id}>
            {/* ============ TIMELINE NODE ============ */}
            <div className="flex flex-col items-center min-w-[70px] relative pt-0 justify-start">
                {/* Month Label: Absolute positioning to float above */}
                {event.isNewMonth && (
                    <div className="absolute -top-10 text-[#ff5722] font-bold text-base uppercase tracking-wider px-1 z-20 whitespace-nowrap">
                        {event.month}
                    </div>
                )}

                {/* Connecting Line */}
                <div className="absolute top-0 bottom-0 w-[2px] bg-gray-200/50 z-0 transform translate-x-[0.5px]"></div>

                {/* Date Bubble */}
                <div className={`
                    flex flex-col items-center justify-center w-14 h-14 rounded-2xl z-10 shadow-sm relative shrink-0 transition-transform duration-300 group-hover:scale-110
                    ${event.active ? 'bg-[#ff5722]/10 text-[#ff5722]' : 'bg-white border border-gray-100 text-gray-400 group-hover:border-[#ff5722] group-hover:text-[#ff5722]'}
                `}>
                    <span className="font-bold text-xl">{event.date}</span>
                </div>
            </div>

            {/* ============ CARD CONTENT (Vertical Layout like Mobile) ============ */}
            <div
                onClick={() => onClick(event)}
                className="flex-1 rounded-3xl overflow-hidden relative shadow-sm bg-white border border-gray-100 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
                {/* Image Section - Only render if image exists */}
                {displayImage && (
                    <div className="relative aspect-video w-full h-[280px] bg-gray-100 overflow-hidden">
                        <img
                            src={displayImage}
                            alt={event.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                        />

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                    </div>
                )}

                {/* Info Section */}
                <div className="p-6">
                    {/* Title */}
                    <h3 className="font-bold text-gray-900 text-2xl leading-snug line-clamp-2 overflow-hidden mb-4 group-hover:text-[#ff5722] transition-colors break-words">
                        {event.title}
                    </h3>

                    {/* Meta Info */}
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-6 font-medium shrink-0">
                        <span className="flex items-center gap-1.5 hover:text-gray-900 transition-colors">
                            <Users className="w-4 h-4" /> {event.author}
                        </span>
                        <span className="flex items-center gap-1.5 hover:text-gray-900 transition-colors">
                            <Globe className="w-4 h-4" /> {event.privacy === 'private' ? 'Riêng tư' : 'Công khai'}
                        </span>
                        <span className="flex items-center gap-1.5 hover:text-gray-900 transition-colors">
                            <MapPin className="w-4 h-4" /> {event.category || 'Sự kiện'}
                        </span>
                    </div>

                    {/* Description Excerpt (Desktop Bonus) */}
                    <p className="text-gray-500 mb-6 line-clamp-2 leading-relaxed break-words">
                        {event.description}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center text-sm font-semibold text-gray-600">
                            {event.participants ? `+${event.participants} người tham gia` : 'Hãy là người đầu tiên tham gia'}
                        </div>

                        <button className="px-4 py-2 rounded-full bg-[#ff5722] text-white text-sm font-bold flex items-center gap-2 shadow-lg shadow-orange-500/20 hover:bg-[#f4511e] transition-colors">
                            <MessageCircle className="w-4 h-4" fill="currentColor" />
                            {event.comments > 0 ? `${event.comments} bình luận` : 'Bình luận'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DesktopEventCard;
