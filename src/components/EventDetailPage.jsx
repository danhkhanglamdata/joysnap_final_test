import React, { useState } from 'react';
import { ChevronLeft, MessageCircle, Calendar, Users, Globe, MapPin, Share } from 'lucide-react';
import { motion } from 'framer-motion';
import TabBar from './TabBar';

const EventDetailPage = ({ event, onBack }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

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

    return (
        <div className="min-h-screen bg-white text-gray-900 pb-24">
            {/* Image Carousel - Instagram 4:5 Aspect Ratio */}
            {hasImages && (
                <div className="relative w-full h-[300px] overflow-hidden">
                    <motion.img
                        key={currentImageIndex}
                        src={eventImages[currentImageIndex]}
                        alt={event.title}
                        className="w-full h-full object-cover"
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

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

                    {/* Image Indicators - Instagram Style */}
                    {eventImages.length > 1 && (
                        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 z-10 px-4">
                            {eventImages.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentImageIndex(idx)}
                                    className={`h-[3px] rounded-full transition-all duration-300 ${
                                        idx === currentImageIndex
                                            ? 'bg-white w-7'
                                            : 'bg-white/50 w-[3px] hover:bg-white/70'
                                    }`}
                                    aria-label={`View image ${idx + 1}`}
                                />
                            ))}
                        </div>
                    )}

                    {/* Image Counter Text - Instagram Style */}
                    {eventImages.length > 1 && (
                        <div className="absolute top-20 right-4 z-50 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-md">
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
