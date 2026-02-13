import React, { useState, useEffect, useRef, useContext } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MessageCircle, Calendar, Users, Globe, MapPin, Share, Image as ImageIcon, FileVideo, MoreHorizontal, Edit, Trash2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TabBar from '../Common/TabBar';
import { AuthContext, DEFAULT_AVATAR } from '../../contexts/AuthContext';
import { getEventDetails, EVENT_TYPE_LABELS } from '../../services/eventService';
import JoinEventScreen from '../Guest/JoinEventScreen';

const EventDetailPage = ({ onBack, onCreateEvent, onHomeClick, onScanClick }) => {
    const location = useLocation();
    const { eventId: urlEventId } = useParams();
    const eventId = urlEventId || location.state?.eventId;

    const [eventData, setEventData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [requirePassword, setRequirePassword] = useState(false);

    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [[page, direction], setPage] = useState([0, 0]);
    const [isExpanded, setIsExpanded] = useState(false);
    const [isTitleExpanded, setIsTitleExpanded] = useState(false);
    const [showMenu, setShowMenu] = useState(false);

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

    // Process media from API response
    const rawImages = eventData?.medias?.map(m => m.url) || [];
    const eventImages = rawImages.map(url => ({ type: 'image', url }));
    const hasImages = eventImages.length > 0;

    // --- CAROUSEL LOGIC ---
    const paginate = (newDirection) => {
        const newIndex = currentImageIndex + newDirection;
        if (newIndex >= 0 && newIndex < eventImages.length) {
            setCurrentImageIndex(newIndex);
            setPage([newIndex, newDirection]);
        }
    };

    const swipeConfidenceThreshold = 3000; // Facebook-style: Cực kỳ nhạy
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

    const handleDeleteEvent = () => {
        setShowMenu(false);
        // Simulate API Delete
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-4 py-2 rounded-full text-sm z-[100] animate-fade-in-up';
        toast.innerText = 'Đã xóa sự kiện';
        document.body.appendChild(toast);
        const toastTimer = setTimeout(() => toast.remove(), 2000);
        const navTimer = setTimeout(() => {
            onHomeClick ? onHomeClick() : navigate('/home');
        }, 500);
        // Cleanup timers nếu component unmount trước khi timeout hoàn thành
        return () => { clearTimeout(toastTimer); clearTimeout(navTimer); };
    };

    const handleEditEvent = () => {
        setShowMenu(false);
        navigate('/event/create', { state: { editEvent: eventData } });
    };


    // Scroll to top when component mounts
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
                onBack={onBack || (() => navigate('/home'))}
            />
        );
    }

    // Loading state
    if (isLoading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#ff5722] animate-spin" />
            </div>
        );
    }

    // Error state
    if (error || !eventData) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
                <p className="text-red-500 text-center mb-4">{error || 'Không tìm thấy event'}</p>
                <button
                    onClick={onBack || (() => navigate('/home'))}
                    className="px-6 py-2 bg-[#ff5722] text-white rounded-full"
                >
                    Quay lại
                </button>
            </div>
        );
    }



    return (
        <div className="min-h-screen bg-white text-gray-900 pb-20 sm:pb-24">
            {/* Header - Always Visible */}
            <div className={`${hasImages ? 'absolute' : 'sticky'} top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 pb-4 sm:pb-6 ${hasImages ? '' : 'bg-white border-b border-gray-100'}`} style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                <button
                    onClick={onBack}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full ${hasImages ? 'bg-white/90 backdrop-blur-md' : 'bg-gray-100'} flex items-center justify-center hover:${hasImages ? 'bg-white' : 'bg-gray-200'} transition-all shadow-lg`}
                >
                    <ChevronLeft className={`w-5 h-5 sm:w-6 sm:h-6 ${hasImages ? 'text-gray-600' : 'text-gray-900'}`} />
                </button>
                <h1 className={`text-base sm:text-lg font-bold ${hasImages ? 'text-white drop-shadow-lg' : 'text-gray-900'}`}>Chi Tiết Sự Kiện</h1>

                {/* 3-DOT MENU BUTTON */}
                <div className="relative z-50">
                    <button
                        onClick={() => setShowMenu(!showMenu)}
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full ${hasImages ? 'bg-white/90 backdrop-blur-md' : 'bg-gray-100'} flex items-center justify-center hover:${hasImages ? 'bg-white' : 'bg-gray-200'} transition-all shadow-lg`}
                    >
                        <MoreHorizontal className={`w-5 h-5 sm:w-6 sm:h-6 ${hasImages ? 'text-gray-600' : 'text-gray-900'}`} />
                    </button>

                    {/* DROPDOWN MENU */}
                    <AnimatePresence>
                        {showMenu && (
                            <>
                                <div
                                    className="fixed inset-0 z-40 bg-transparent"
                                    onClick={() => setShowMenu(false)}
                                />
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                    className="absolute right-0 top-full mt-2 w-40 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 flex flex-col"
                                >
                                    <button
                                        onClick={handleEditEvent}
                                        className="px-4 py-3 text-left text-sm font-medium text-gray-600 hover:bg-gray-50 flex items-center gap-2 border-b border-gray-50"
                                    >
                                        <Edit className="w-4 h-4" />
                                        Chỉnh sửa
                                    </button>
                                    <button
                                        onClick={handleDeleteEvent}
                                        className="px-4 py-3 text-left text-sm font-medium text-red-600 hover:bg-red-50 flex items-center gap-2"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                        Xóa Sự Kiện
                                    </button>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Optimized CSS Scroll Snap Carousel */}
            {/* Optimized Framer Motion Carousel (Swipeable) - Smooth Mobile Experience */}
            {hasImages && (
                <div className="relative w-full h-[35vh] sm:h-[40vh] bg-black overflow-hidden group touch-pan-y">
                    <AnimatePresence initial={false} custom={direction} mode="popLayout">
                        <motion.div
                            key={page}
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
                            className="absolute w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
                            style={{ touchAction: 'pan-y' }}
                        >
                            {eventImages[currentImageIndex].type === 'video' ? (
                                <video
                                    src={eventImages[currentImageIndex].url}
                                    controls
                                    className="w-full h-full object-contain"
                                    playsInline
                                    draggable="false"
                                />
                            ) : (
                                <img
                                    src={eventImages[currentImageIndex].url}
                                    alt={eventData.name}
                                    className="w-full h-full object-contain"
                                    draggable="false"
                                />
                            )}
                        </motion.div>
                    </AnimatePresence>

                    {/* Arrow Navigation Buttons - Show on Hover/Touch */}
                    {eventImages.length > 1 && (
                        <>
                            {/* Previous Button */}
                            <button
                                onClick={() => paginate(-1)}
                                disabled={currentImageIndex === 0}
                                className={`absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-40 p-2 rounded-full bg-black/20 text-white backdrop-blur-sm transition-opacity ${currentImageIndex === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                            >
                                <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8 drop-shadow-md" strokeWidth={2.5} />
                            </button>

                            {/* Next Button */}
                            <button
                                onClick={() => paginate(1)}
                                disabled={currentImageIndex === eventImages.length - 1}
                                className={`absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-40 p-2 rounded-full bg-black/20 text-white backdrop-blur-sm transition-opacity ${currentImageIndex === eventImages.length - 1 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                            >
                                <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 drop-shadow-md" strokeWidth={2.5} />
                            </button>
                        </>
                    )}

                    {/* Image Indicators */}
                    {eventImages.length > 1 && (
                        <div className="absolute bottom-3 sm:bottom-4 left-0 right-0 flex justify-center gap-1.5 z-10 px-4 pointer-events-none">
                            {eventImages.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        const newDir = idx > currentImageIndex ? 1 : -1;
                                        setCurrentImageIndex(idx);
                                        setPage([idx, newDir]);
                                    }}
                                    className={`h-[2.5px] sm:h-[3px] rounded-full transition-all duration-300 pointer-events-auto shadow-sm ${idx === currentImageIndex
                                        ? 'bg-white w-6 sm:w-7'
                                        : 'bg-white/50 w-[2.5px] sm:w-[3px] hover:bg-white/80'
                                        }`}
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
                        {eventData.name}
                    </span>
                    {eventData.name.length > 60 && (
                        <span
                            className="text-[#ff5722] font-semibold cursor-pointer ml-1 text-sm sm:text-base"
                            onClick={() => setIsTitleExpanded(!isTitleExpanded)}
                        >
                            {isTitleExpanded ? 'Thu Gọn' : 'Xem Thêm'}
                        </span>
                    )}
                </h2>

                {/* Description */}
                {eventData.description && (
                    <div className="mb-2 sm:mb-3">
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            {isExpanded || eventData.description.length <= 150 ? (
                                <>
                                    {eventData.description}
                                    {eventData.description.length > 150 && (
                                        <span
                                            className="text-[#ff5722] font-semibold cursor-pointer ml-1"
                                            onClick={() => setIsExpanded(false)}
                                        >
                                            Thu Gọn
                                        </span>
                                    )}
                                </>
                            ) : (
                                <>
                                    {eventData.description.substring(0, 150)}...{' '}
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
                )}

                {/* Author Info */}
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-gray-200 shadow-sm flex-shrink-0">
                        <img
                            src={eventData.ownerAvatar || DEFAULT_AVATAR}
                            alt={eventData.ownerName}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                        />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-gray-900 text-sm sm:text-base">{eventData.ownerName}</h3>
                    </div>
                </div>

                {/* Event Info Row with Button */}
                <div className="flex items-stretch justify-between gap-3 sm:gap-4 mb-4">
                    {/* Left Side - Event Info */}
                    <div className="flex-1 space-y-2 sm:space-y-2.5">
                        {/* Time */}
                        <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                            <Calendar className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-600 flex-shrink-0" />
                            <span className="text-gray-900 font-medium">{eventData.createdDate}</span>
                        </div>

                        {/* Participants */}
                        <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                            <Users className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-600 flex-shrink-0" />
                            <span className="text-gray-900 font-medium">+{eventData.totalParticipants} người tham gia</span>
                        </div>

                        {/* Privacy & Category */}
                        <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                            <Globe className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-600 flex-shrink-0" />
                            <span className="text-gray-900 font-medium">{eventData.isPrivate ? 'Riêng tư' : 'Công khai'}</span>
                            <span className="text-gray-200">•</span>
                            <MapPin className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-600 flex-shrink-0" />
                            <span className="text-gray-900 font-medium">{EVENT_TYPE_LABELS[eventData.eventType] || eventData.eventType}</span>
                        </div>
                    </div>

                    {/* Right Side - Comment Button */}
                    <button
                        className="rounded-xl sm:rounded-2xl bg-[#ff5722] text-white px-3 sm:px-4 py-2 sm:py-2.5 flex items-center gap-2 sm:gap-3 shadow-lg shadow-orange-500/30 hover:bg-[#f4511e] transition-all flex-shrink-0"
                        onClick={() => navigate(`/event/${eventData.eventId || eventData.id}/comments`, { state: { event: eventData } })}
                    >
                        <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8" fill="currentColor" />
                        <div className="flex flex-col items-start justify-center">
                            <span className="text-lg sm:text-xl font-bold leading-tight">+{eventData.totalComments}</span>
                            <span className="text-[10px] sm:text-[11px] font-medium leading-tight whitespace-nowrap">Bấm Để Xem</span>
                        </div>
                    </button>
                </div>

                {/* Share Emotion Section */}
                <div className="mt-6 sm:mt-8">
                    <button
                        className="w-full flex items-center gap-3 bg-gray-100 hover:bg-gray-200 rounded-xl sm:rounded-2xl px-4 py-3 transition-colors"
                        onClick={() => navigate(`/event/${eventData.eventId || eventData.id}/share-emotion`, { state: { eventData, isHost: eventData.owner } })}
                    >
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 shadow-sm">
                            <img
                                src={eventData?.authorAvatar || DEFAULT_AVATAR}
                                alt="User"
                                className="w-full h-full object-cover"
                                onError={(e) => e.target.src = DEFAULT_AVATAR}
                            />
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
                            <div className="text-[#ff5722] font-bold text-[10px] sm:text-xs border border-[#ff5722] rounded px-0.5 flex items-center justify-center h-5 sm:h-5.5 mt-1 sm:mt-1.5">
                                GIF
                            </div>
                        </div>
                    </button>
                </div>
            </div>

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
