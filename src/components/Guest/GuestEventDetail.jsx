import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MessageCircle, Calendar, Users, Globe, MapPin, Share as ShareIcon, Image as ImageIcon, FileVideo } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import EventComments from '../Event/EventComments';
import TabBar from '../Common/TabBar';
import AuthRequiredModal from '../Auth/AuthRequiredModal';
import { getEventDetails } from '../../services/eventService';
import { DEFAULT_AVATAR } from '../../contexts/AuthContext';
import JoinEventScreen from './JoinEventScreen';

/**
 * GuestEventDetail
 * Simplified version of EventDetailPage for guests
 */
const GuestEventDetail = () => {
    const navigate = useNavigate();
    const { eventId: urlEventId } = useParams();
    const location = useLocation();

    // API state
    const [eventData, setEventData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [requirePassword, setRequirePassword] = useState(false);

    const eventId = urlEventId || location.state?.eventId;

    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [[page, direction], setPage] = useState([0, 0]);
    const [isExpanded, setIsExpanded] = useState(false);
    const [isTitleExpanded, setIsTitleExpanded] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [showAuthModal, setShowAuthModal] = useState(false);

    // Fetch event details on mount
    const fetchEventDetails = async (password = null) => {
        if (!eventId) {
            setError('Không tìm thấy event ID');
            setIsLoading(false);
            return;
        }

        try {
            setIsLoading(true);
            const response = await getEventDetails(eventId, password);

            if (response.event === "REQUIRE_PASSWORD") {
                setRequirePassword(true);
                setIsLoading(false);
            } else {
                setEventData(response.event);
                setRequirePassword(false);
                setIsLoading(false);
            }
        } catch (err) {
            console.error('Failed to fetch event details:', err);
            setError(err.message || 'Không thể tải thông tin event');
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchEventDetails();
    }, [eventId]);

    const handleJoinSuccess = (data) => {
        setEventData(data);
        setRequirePassword(false);
    };

    // Get images array from event data
    const eventImages = eventData?.medias?.map(m => m.url) || [];
    const hasImages = eventImages.length > 0;

    // Scroll to top
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Conditional rendering for password entry
    if (requirePassword) {
        return (
            <JoinEventScreen
                eventId={eventId}
                eventName={eventData?.name || ''}
                onJoinSuccess={handleJoinSuccess}
                onBack={() => navigate('/')}
            />
        );
    }

    // --- CAROUSEL LOGIC (Reused) ---
    const paginate = (newDirection) => {
        const newIndex = currentImageIndex + newDirection;
        if (newIndex >= 0 && newIndex < eventImages.length) {
            setCurrentImageIndex(newIndex);
            setPage([newIndex, newDirection]);
        }
    };

    // Swipe detection - Facebook-style: Fast and sensitive
    const swipeConfidenceThreshold = 3000; // Cực kỳ nhạy như Facebook
    const swipePower = (offset, velocity) => Math.abs(offset) * velocity;

    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? '100%' : '-100%',
            opacity: 0.7
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? '100%' : '-100%',
            opacity: 0.7
        })
    };

    return (
        <div className="min-h-screen bg-white text-gray-900 pb-20 sm:pb-24">
            {/* Loading State */}
            {isLoading && (
                <div className="flex items-center justify-center min-h-screen">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#ff5722]"></div>
                </div>
            )}

            {/* Error State */}
            {error && (
                <div className="flex flex-col items-center justify-center min-h-screen px-4">
                    <p className="text-red-500 mb-4">{error}</p>
                    <button
                        onClick={() => navigate('/')}
                        className="px-6 py-2.5 bg-[#ff5722] text-white rounded-full font-bold"
                    >
                        Quay lại
                    </button>
                </div>
            )}

            {/* Event Content */}
            {!isLoading && !error && eventData && (
                <>
                    {/* Header */}
                    <div className={`${hasImages ? 'absolute' : 'sticky'} top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 pb-3 sm:pb-4 ${hasImages ? '' : 'bg-white border-b border-gray-100'}`} style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                        <button
                            onClick={() => navigate('/')} // Guest Back -> Welcome/Home
                            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full ${hasImages ? 'bg-white/90 backdrop-blur-md' : 'bg-gray-100'} flex items-center justify-center hover:${hasImages ? 'bg-white' : 'bg-gray-200'} transition-all shadow-lg`}
                        >
                            <ChevronLeft className={`w-6 h-6 sm:w-7 sm:h-7 ${hasImages ? 'text-gray-600' : 'text-gray-900'}`} />
                        </button>
                    </div>

                    {/* Image Carousel - Smooth Mobile Swipe */}
                    {hasImages && (
                        <div className="relative w-full h-[35vh] sm:h-[40vh] overflow-hidden bg-black">
                            <AnimatePresence initial={false} custom={direction} mode="popLayout">
                                <motion.img
                                    key={page}
                                    src={eventImages[currentImageIndex]}
                                    alt={eventData.name}
                                    custom={direction}
                                    variants={variants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{
                                        x: { type: "tween", duration: 0.2, ease: "easeOut" },
                                        opacity: { duration: 0.15, ease: "easeOut" }
                                    }}
                                    drag="x"
                                    dragConstraints={{ left: 0, right: 0 }}
                                    dragElastic={0.1}
                                    dragMomentum={false}
                                    dragTransition={{ power: 0.2, timeConstant: 200 }}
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
                                <div className="absolute bottom-3 sm:bottom-4 left-0 right-0 flex justify-center gap-1.5 z-10 px-4 pointer-events-none">
                                    {eventImages.map((_, idx) => (
                                        <div key={idx} className={`h-[3px] rounded-full transition-all duration-300 ${idx === currentImageIndex ? 'bg-white w-6' : 'bg-white/50 w-[3px]'}`} />
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Content Body */}
                    <div className="px-4 sm:px-6 pt-3 sm:pt-4 pb-6 sm:pb-8 bg-white min-h-screen">
                        {/* Title */}
                        <h2 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight mb-2 sm:mb-3">
                            {eventData.name}
                        </h2>

                        {/* Description */}
                        <div className="mb-2 sm:mb-3">
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                {eventData.description || "Không có mô tả cho sự kiện này."}
                            </p>
                        </div>

                        {/* Event Info Row with Button */}
                        <div className="flex items-stretch justify-between gap-3 sm:gap-4 mb-4">
                            {/* Left Side - Event Info */}
                            <div className="flex-1 space-y-2 sm:space-y-2.5">
                                {/* Time */}
                                <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                                    <Calendar className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-500 flex-shrink-0" />
                                    <span className="text-gray-900 font-medium">{eventData.createdDate}</span>
                                </div>

                                {/* Participants */}
                                <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                                    <Users className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-500 flex-shrink-0" />
                                    <span className="text-gray-900 font-medium">+{eventData.totalParticipants || 0} người tham gia</span>
                                </div>

                                {/* Privacy & Category */}
                                <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                                    <Globe className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-500 flex-shrink-0" />
                                    <span className="text-gray-900 font-medium">{eventData.isPrivate ? 'Private' : 'Public'}</span>
                                    <span className="text-gray-200">•</span>
                                    <MapPin className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-500 flex-shrink-0" />
                                    <span className="text-gray-900 font-medium">{eventData.eventType || 'Event'}</span>
                                </div>
                            </div>

                            {/* Right Side - Comment Button */}
                            <button
                                className="rounded-xl sm:rounded-2xl bg-[#ff5722] text-white px-3 sm:px-4 py-2 sm:py-2.5 flex items-center gap-2 sm:gap-3 shadow-lg shadow-orange-500/30 hover:bg-[#f4511e] transition-all flex-shrink-0"
                                onClick={() => setShowComments(true)}
                            >
                                <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8" fill="currentColor" />
                                <div className="flex flex-col items-start justify-center">
                                    <span className="text-lg sm:text-xl font-bold leading-tight">+{eventData.totalComments || 0}</span>
                                    <span className="text-[10px] sm:text-[11px] font-medium leading-tight whitespace-nowrap">Bấm Để Xem</span>
                                </div>
                            </button>
                        </div>

                        {/* CTA - Share Emotion (UPDATED STYLE) */}
                        <div className="mt-5 sm:mt-6">
                            <button
                                className="w-full flex items-center gap-3 bg-gray-100 rounded-xl sm:rounded-2xl px-4 py-3 cursor-text transition-colors hover:bg-gray-200"
                                onClick={() => navigate(`/event/${eventId}/share-comment`, { state: { event: { ...eventData, eventId } } })}
                            >
                                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 shadow-sm">
                                    <img
                                        src={DEFAULT_AVATAR}
                                        alt="Guest"
                                        className="w-full h-full object-cover"
                                        onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                                    />
                                </div>
                                <span className="flex-1 text-left text-sm sm:text-base text-gray-500 font-medium">
                                    Hãy gửi lời chia sẻ!
                                </span>
                                <div className="flex gap-0.5 items-center">
                                    <div className="text-[#ff5722] p-1 sm:p-1.5 rounded-full">
                                        <ImageIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={2} />
                                    </div>
                                    <div className="text-[#ff5722] p-1 sm:p-1.5 rounded-full">
                                        <FileVideo className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={2} />
                                    </div>
                                    <div className="text-[#ff5722] font-bold text-[10px] sm:text-xs border border-[#ff5722] rounded px-0.5 flex items-center justify-center h-5 sm:h-5.5">
                                        GIF
                                    </div>
                                </div>
                            </button>
                            <p className="text-center text-xs text-gray-400 mt-2">
                                Không cần đăng nhập • Nhanh chóng & Dễ dàng
                            </p>
                        </div>
                    </div>

                    {showComments && (
                        <EventComments
                            eventData={{ ...eventData, eventId }}
                            onBack={() => setShowComments(false)}
                            isGuest={true}
                        />
                    )}

                    {/* Guest TabBar using Main TabBar component */}
                    <TabBar
                        activeTab="home"
                        onHomeClick={() => navigate('/guest/home')}
                        onScanClick={() => navigate('/scan')}
                        onCreateEvent={() => setShowAuthModal(true)}
                        onProfileClick={() => setShowAuthModal(true)}
                    />
                </>
            )}

            {/* Auth Required Modal */}
            <AuthRequiredModal
                isOpen={showAuthModal}
                onClose={() => setShowAuthModal(false)}
            />
        </div>
    );
};

export default GuestEventDetail;
