import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MessageCircle, Calendar, Users, Globe, MapPin, Share, Image as ImageIcon, FileVideo } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TabBar from './TabBar';
import EventComments from './EventComments';
import { mockEvents } from '../data/mockEvents';

const EventDetailPage = ({ event: propEvent, onBack, onCreateEvent, onHomeClick, onScanClick }) => {
    const navigate = useNavigate();
    const { eventId } = useParams();
    const [event, setEvent] = useState(propEvent || null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [[page, direction], setPage] = useState([0, 0]);
    const [isExpanded, setIsExpanded] = useState(false);
    const [isTitleExpanded, setIsTitleExpanded] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [loading, setLoading] = useState(!propEvent);

    // Fetch event if not provided by props (for direct URL/QR access)
    useEffect(() => {
        if (!propEvent && eventId) {
            setLoading(true);
            // Giả lập tìm kiếm event từ bộ dữ liệu mẫu
            // Trong thực tế sẽ gọi API: GET /api/events/:eventId
            setTimeout(() => {
                // Thử tìm trong mockEvents (xóa prefix 'evt_' nếu có để map với demo)
                const searchId = eventId.startsWith('evt_') ? eventId : eventId;
                const foundEvent = mockEvents.find(e => e.id.toString() === searchId.replace('evt_', ''));

                // Demo: Nếu không tìm thấy, lấy event đầu tiên làm mẫu cho QR flow
                setEvent(foundEvent || mockEvents[0]);
                setLoading(false);
            }, 800);
        }
    }, [propEvent, eventId]);



    // Get images array (prioritize images array, fallback to single image)
    const eventImages = event?.images || (event?.image ? [event.image] : []);
    const hasImages = eventImages.length > 0;

    // Scroll to top when component mounts
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
                <div className="w-12 h-12 border-4 border-[#ff5722] border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-gray-500 font-medium tracking-wide">Đang tải dữ liệu sự kiện...</p>
            </div>
        );
    }

    if (!event) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
                <div className="mb-4 text-gray-300">
                    <Calendar className="w-16 h-16" />
                </div>
                <p className="text-gray-500 font-bold mb-6">Không tìm thấy sự kiện</p>
                <button
                    onClick={() => navigate('/home')}
                    className="px-6 py-2 bg-gray-100 text-gray-900 rounded-full font-bold shadow-sm"
                >
                    Về Trang Chủ
                </button>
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
        <div className="min-h-screen bg-white text-gray-900 pb-20 sm:pb-24">
            {/* Header - Always Visible */}
            <div className={`${hasImages ? 'absolute' : 'sticky'} top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 pb-3 sm:pb-4 ${hasImages ? '' : 'bg-white border-b border-gray-100'}`} style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                <button
                    onClick={onBack}
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full ${hasImages ? 'bg-white/90 backdrop-blur-md' : 'bg-gray-100'} flex items-center justify-center hover:${hasImages ? 'bg-white' : 'bg-gray-200'} transition-all shadow-lg`}
                >
                    <ChevronLeft className={`w-6 h-6 sm:w-7 sm:h-7 ${hasImages ? 'text-gray-800' : 'text-gray-900'}`} />
                </button>
                <h1 className={`text-base sm:text-lg font-bold ${hasImages ? 'text-white drop-shadow-lg' : 'text-gray-900'}`}>Event Details</h1>
                <div className="w-10 h-10 sm:w-11 sm:h-11"></div>
            </div>

            {/* Image Carousel with Swipe Support */}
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

                    {/* Arrow Navigation Buttons */}
                    {eventImages.length > 1 && (
                        <>
                            {/* Previous Button */}
                            {currentImageIndex > 0 && (
                                <button
                                    onClick={() => paginate(-1)}
                                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-40"
                                    aria-label="Previous image"
                                >
                                    <ChevronLeft className="w-7 h-7 sm:w-8 sm:h-8 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]" strokeWidth={2.5} />
                                </button>
                            )}

                            {/* Next Button */}
                            {currentImageIndex < eventImages.length - 1 && (
                                <button
                                    onClick={() => paginate(1)}
                                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-40"
                                    aria-label="Next image"
                                >
                                    <ChevronRight className="w-7 h-7 sm:w-8 sm:h-8 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]" strokeWidth={2.5} />
                                </button>
                            )}
                        </>
                    )}

                    {/* Image Indicators - Instagram Style */}
                    {eventImages.length > 1 && (
                        <div className="absolute bottom-3 sm:bottom-4 left-0 right-0 flex justify-center gap-1.5 z-10 px-4 pointer-events-none">
                            {eventImages.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        setCurrentImageIndex(idx);
                                        setPage([idx, idx > currentImageIndex ? 1 : -1]);
                                    }}
                                    className={`h-[2.5px] sm:h-[3px] rounded-full transition-all duration-300 pointer-events-auto ${idx === currentImageIndex
                                        ? 'bg-white w-6 sm:w-7'
                                        : 'bg-white/50 w-[2.5px] sm:w-[3px] hover:bg-white/70'
                                        }`}
                                    aria-label={`View image ${idx + 1}`}
                                />
                            ))}
                        </div>
                    )}

                </div>
            )}

            {/* Content - Full White Background */}
            <div className="px-4 sm:px-6 pt-3 sm:pt-4 pb-6 sm:pb-8 bg-white min-h-screen">
                {/* Title with Expand/Collapse */}
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight mb-2 sm:mb-3">
                    <span className={isTitleExpanded ? '' : 'line-clamp-2'}>
                        {event.title}
                    </span>
                    {event.title.length > 60 && (
                        <span
                            className="text-[#ff5722] font-semibold cursor-pointer ml-1 text-sm sm:text-base"
                            onClick={() => setIsTitleExpanded(!isTitleExpanded)}
                        >
                            {isTitleExpanded ? 'Thu Gọn' : 'Xem Thêm'}
                        </span>
                    )}
                </h2>

                {/* Description */}
                <div className="mb-2 sm:mb-3">
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                        {isExpanded ? (
                            <>
                                Kỷ niệm 20 năm Ngày Di sản Văn hóa Việt Nam (23/11/2005 - 23/11/2025), Bảo tàng TPHCM mở triển lãm Nam điền - y phục người Việt qua các thời kỳ lịch sử. Triển lãm giới thiệu hơn 200 hiện vật quý giá bao gồm áo dài truyền thống, trang phục cung đình, và y phục dân gian từ các vùng miền khác nhau của Việt Nam. Đây là cơ hội tuyệt vời để tìm hiểu về sự phát triển và biến đổi của thời trang Việt Nam qua hàng trăm năm lịch sử.{' '}
                                <span
                                    className="text-[#ff5722] font-semibold cursor-pointer"
                                    onClick={() => setIsExpanded(false)}
                                >
                                    Thu Gọn
                                </span>
                            </>
                        ) : (
                            <>
                                Kỷ niệm 20 năm Ngày Di sân Văn hóa Việt Nam (23/11/2005 - 23/11/2025), Bảo tàng TPHCM mở triển lãm Nam điền - y phục người Việt qua...{' '}
                                <span
                                    className="text-[#ff5722] font-semibold cursor-pointer"
                                    onClick={() => setIsExpanded(true)}
                                >
                                    Xem Thêm
                                </span>
                            </>
                        )}
                    </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-3">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-gray-200 shadow-sm flex-shrink-0">
                        <img
                            src="https://i.pravatar.cc/150?img=12"
                            alt={event.author}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-gray-900 text-sm sm:text-base">{event.author}</h3>
                    </div>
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
                        onClick={() => setShowComments(true)}
                    >
                        <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8" fill="currentColor" />
                        <div className="flex flex-col items-start justify-center">
                            <span className="text-lg sm:text-xl font-bold leading-tight">+12</span>
                            <span className="text-[10px] sm:text-[11px] font-medium leading-tight whitespace-nowrap">Bấm Để Xem</span>
                        </div>
                    </button>
                </div>

                {/* Share Emotion Section */}
                <div className="mt-5 sm:mt-6">
                    <button
                        className="w-full flex items-center gap-3 bg-gray-100 hover:bg-gray-200 rounded-xl sm:rounded-2xl px-4 py-3 transition-colors"
                        onClick={() => navigate('/event/share-comment', { state: { eventData: event } })}
                    >
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-gray-300 flex-shrink-0 shadow-sm">
                            <img src="https://i.pravatar.cc/150?img=8" alt="User" className="w-full h-full object-cover" />
                        </div>
                        <span className="flex-1 text-left text-sm sm:text-base text-gray-600 font-medium">
                            Chia sẻ cảm xúc của bạn...
                        </span>
                        <div className="flex gap-0.5">
                            <div className="text-[#ff5722] p-1 sm:p-1.5 rounded-full">
                                <ImageIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={2} />
                            </div>
                            <div className="text-[#ff5722] p-1 sm:p-1.5 rounded-full">
                                <FileVideo className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={2} />
                            </div>
                        </div>
                    </button>
                </div>
            </div>

            {showComments && (
                <EventComments onBack={() => setShowComments(false)} />
            )}
            <TabBar
                activeTab="home"
                onCreateEvent={onCreateEvent}
                onScanClick={onScanClick}
                onHomeClick={onHomeClick}
                onProfileClick={() => navigate('/profile')}
            />
        </div>
    );
};

export default EventDetailPage;
