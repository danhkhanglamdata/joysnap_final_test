import React, { useState } from 'react';
import { ChevronLeft, MessageCircle, Calendar, Users, Globe, MapPin, Share, Image as ImageIcon } from 'lucide-react';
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
            {/* Header */}
            <div className="sticky top-0 z-50 bg-gradient-to-b from-black/60 to-transparent backdrop-blur-sm">
                <div className="flex items-center justify-between px-4 pt-12 pb-4">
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
            </div>

            {/* Image Carousel */}
            {hasImages && (
                <div className="relative w-full h-[280px] -mt-20 overflow-hidden">
                    <motion.img
                        key={currentImageIndex}
                        src={eventImages[currentImageIndex]}
                        alt={event.title}
                        className="w-full h-full object-cover"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                    {/* Image Indicators */}
                    {eventImages.length > 1 && (
                        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                            {eventImages.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentImageIndex(idx)}
                                    className={`h-1.5 rounded-full transition-all ${
                                        idx === currentImageIndex
                                            ? 'bg-[#ff5722] w-8'
                                            : 'bg-white/50 w-1.5'
                                    }`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Content */}
            <div className="px-4 -mt-6 relative z-10">
                {/* White Card Container */}
                <div className="bg-white rounded-3xl shadow-2xl p-6 border border-gray-100">
                    {/* Title */}
                    <h2 className="text-2xl font-bold text-gray-900 leading-tight mb-4">
                        {event.title}
                    </h2>

                    {/* Description */}
                    <div className="mb-6">
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Kỷ niệm 20 năm Ngày Dí sân Văn hóa Việt Nam (23/11/2005 - 23/11/2025), Bảo tàng TPHCM mở triển lãm Nam điền - ý phục người Việt qua... <span className="text-[#ff5722] font-semibold">Xem Thêm</span>
                        </p>
                    </div>

                    {/* Author Info */}
                    <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 shadow-sm">
                            <img
                                src="https://i.pravatar.cc/150?img=12"
                                alt={event.author}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-gray-900">{event.author}</h3>
                            <p className="text-xs text-gray-500">Event Creator</p>
                        </div>
                    </div>

                    {/* Event Info Grid */}
                    <div className="space-y-4 mb-6">
                        <div className="flex items-center gap-3 text-sm">
                            <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                                <Calendar size={16} className="text-gray-600" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Thời gian</p>
                                <p className="font-semibold text-gray-900">09/01/2026 • 16:00 PM</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 text-sm">
                            <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                                <Users size={16} className="text-gray-600" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Người tham gia</p>
                                <p className="font-semibold text-gray-900">+12 người tham gia</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 text-sm">
                            <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                                <Globe size={16} className="text-gray-600" />
                            </div>
                            <div className="flex items-center gap-3">
                                <div>
                                    <p className="text-xs text-gray-500">Quyền riêng tư</p>
                                    <p className="font-semibold text-gray-900">Public</p>
                                </div>
                                <span className="text-gray-300">•</span>
                                <div className="flex items-center gap-1">
                                    <MapPin size={14} className="text-gray-600" />
                                    <p className="font-semibold text-gray-900">Du lịch</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Comment Button - Positioned Right */}
                    <div className="flex justify-end mb-6">
                        <button className="px-6 py-3 rounded-full bg-[#ff5722] text-white text-sm font-bold flex items-center gap-2 shadow-lg shadow-orange-500/30 hover:bg-[#f4511e] transition-all">
                            <MessageCircle size={18} fill="currentColor" />
                            <span>+12</span>
                            <span>Bấm Để Xem</span>
                        </button>
                    </div>
                </div>

                {/* Comment Section */}
                <div className="mt-6 bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-4">Bình luận</h3>

                    {/* Comment Input */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                            <img
                                src="https://i.pravatar.cc/150?img=8"
                                alt="Current user"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <input
                            type="text"
                            placeholder="Hãy gửi lời chia sẻ!"
                            className="flex-1 bg-gray-50 text-gray-900 placeholder-gray-400 px-4 py-2.5 rounded-full text-sm outline-none focus:ring-2 focus:ring-[#ff5722]/30 transition-all"
                        />
                        <button className="p-2 text-[#ff5722] hover:bg-orange-50 rounded-full transition-colors">
                            <ImageIcon size={20} />
                        </button>
                        <button className="p-2 text-[#ff5722] hover:bg-orange-50 rounded-full transition-colors">
                            <MessageCircle size={20} />
                        </button>
                    </div>

                    {/* Sample Comments */}
                    <div className="space-y-4">
                        {/* Comment 1 */}
                        <div className="flex gap-3">
                            <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                                <img
                                    src="https://i.pravatar.cc/150?img=5"
                                    alt="User"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex-1">
                                <div className="bg-gray-50 rounded-2xl px-4 py-3">
                                    <p className="font-semibold text-sm text-gray-900">Minh Anh</p>
                                    <p className="text-sm text-gray-700 mt-1">Sự kiện này nhìn rất thú vị! Mình đã đăng ký tham gia rồi 🎉</p>
                                </div>
                                <div className="flex items-center gap-4 mt-2 px-4">
                                    <button className="text-xs text-gray-500 hover:text-[#ff5722] font-semibold">Thích</button>
                                    <button className="text-xs text-gray-500 hover:text-[#ff5722] font-semibold">Trả lời</button>
                                    <span className="text-xs text-gray-400">2 giờ trước</span>
                                </div>
                            </div>
                        </div>

                        {/* Comment 2 */}
                        <div className="flex gap-3">
                            <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                                <img
                                    src="https://i.pravatar.cc/150?img=9"
                                    alt="User"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex-1">
                                <div className="bg-gray-50 rounded-2xl px-4 py-3">
                                    <p className="font-semibold text-sm text-gray-900">Tuấn Kiệt</p>
                                    <p className="text-sm text-gray-700 mt-1">Địa điểm tổ chức ở đâu vậy mọi người?</p>
                                </div>
                                <div className="flex items-center gap-4 mt-2 px-4">
                                    <button className="text-xs text-gray-500 hover:text-[#ff5722] font-semibold">Thích</button>
                                    <button className="text-xs text-gray-500 hover:text-[#ff5722] font-semibold">Trả lời</button>
                                    <span className="text-xs text-gray-400">5 giờ trước</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <TabBar />
        </div>
    );
};

export default EventDetailPage;
