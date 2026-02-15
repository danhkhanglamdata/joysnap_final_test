import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MessageCircle, Calendar, Users, Globe, MapPin, Image as ImageIcon, FileVideo, QrCode, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TabBar from '../Common/TabBar';
import EventComments from './EventComments';
import { getEventDetails, deleteEvent } from '../../services/eventService';
import { useAuth } from '../../hooks/useAuth';
import { DEFAULT_AVATAR } from '../../contexts/AuthContext';
import { isVideoUrl } from '../../utils/mediaHelpers';

/**
 * EventDetailCompleted - Màn hình detail event sau khi hoàn tất tạo event
 * Khác với EventDetailPage: Bỏ phần avatar người tạo, thêm button "Show QR Code"
 * UPDATED: Fetch event details from API
 */
const EventDetailCompleted = ({ event, onBack, onCreateEvent, onHomeClick, onShowQR, onScanClick }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [[page, direction], setPage] = useState([0, 0]);
    const [isExpanded, setIsExpanded] = useState(false);
    const [isTitleExpanded, setIsTitleExpanded] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [showOptionsMenu, setShowOptionsMenu] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    // API state
    const [eventData, setEventData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Get eventId from URL parameters
    const params = useParams();
    const eventId = params.eventId;

    // Fetch event details from API
    useEffect(() => {
        const fetchEventDetails = async () => {
            if (!eventId) {
                setError('Không tìm thấy event ID');
                setIsLoading(false);
                return;
            }

            try {
                setIsLoading(true);
                const response = await getEventDetails(eventId);
                setEventData(response.event);
            } catch (err) {
                console.error('Failed to fetch event details:', err);
                setError('Không thể tải thông tin event');
            } finally {
                setIsLoading(false);
            }
        };

        fetchEventDetails();
    }, [eventId]);

    // Get images array from event data
    // Support both formats: medias (array from details API) and eventMedia (single URL from my-events)
    let eventImages = [];
    if (eventData?.medias && Array.isArray(eventData.medias)) {
        eventImages = eventData.medias; // From getEventDetails
    } else if (eventData?.media && Array.isArray(eventData.media)) {
        eventImages = eventData.media; // Fallback
    } else if (eventData?.eventMedia) {
        // Convert single eventMedia URL to array format
        eventImages = [{ url: eventData.eventMedia, type: 'image' }];
    }
    const hasImages = eventImages.length > 0;

    // Scroll to top when component mounts
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Navigate to next/previous image
    const paginate = (newDirection) => {
        const newIndex = currentImageIndex + newDirection;
        if (newIndex >= 0 && newIndex < eventImages.length) {
            setCurrentImageIndex(newIndex);
            setPage([newIndex, newDirection]);
        }
    };

    // Swipe detection - Facebook-style: Fast and sensitive
    const swipeConfidenceThreshold = 3000; // Cực kỳ nhạy như Facebook
    const swipePower = (offset, velocity) => {
        return Math.abs(offset) * velocity;
    };

    const variants = {
        enter: (direction) => {
            return {
                x: direction > 0 ? '100%' : '-100%',
                opacity: 0.7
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
                x: direction < 0 ? '100%' : '-100%',
                opacity: 0.7
            };
        }
    };

    /**
     * Handle delete event
     */
    const handleDeleteEvent = async () => {
        if (!eventId) return;

        const confirmed = window.confirm('Bạn có chắc chắn muốn xóa event này không? Hành động này không thể hoàn tác.');
        if (!confirmed) return;

        try {
            setIsDeleting(true);
            const result = await deleteEvent(eventId);
            if (result.success) {
                // console.log('Event deleted successfully');
                navigate('/home', { replace: true });
            }
        } catch (err) {
            console.error('Failed to delete event:', err);
            alert('Có lỗi xảy ra khi xóa event. Vui lòng thử lại.');
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="min-h-screen bg-white text-gray-900 pb-20 sm:pb-24">
            {/* Loading State */}
            {isLoading && (
                <div className="flex items-center justify-center min-h-screen">
                    <p className="text-gray-400">Đang tải...</p>
                </div>
            )}

            {/* Error State */}
            {error && (
                <div className="flex flex-col items-center justify-center min-h-screen px-4">
                    <p className="text-red-500 mb-4">{error}</p>
                    <button
                        onClick={onBack}
                        className="px-6 py-2.5 bg-[#ff5722] text-white rounded-full font-bold"
                    >
                        Quay lại
                    </button>
                </div>
            )}

            {/* Event Content */}
            {!isLoading && !error && eventData && (
                <>
                    {/* Header - Always Visible */}
                    <div className={`${hasImages ? 'absolute' : 'sticky'} top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 pb-3 sm:pb-4 ${hasImages ? '' : 'bg-white border-b border-gray-100'}`} style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                        <button
                            onClick={onBack}
                            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full ${hasImages ? 'bg-white/90 backdrop-blur-md' : 'bg-gray-100'} flex items-center justify-center hover:${hasImages ? 'bg-white' : 'bg-gray-200'} transition-all shadow-lg`}
                        >
                            <ChevronLeft className={`w-6 h-6 sm:w-7 sm:h-7 ${hasImages ? 'text-gray-600' : 'text-gray-900'}`} />
                        </button>
                        <h1 className={`text-base sm:text-lg font-bold ${hasImages ? 'text-white drop-shadow-lg' : 'text-gray-900'}`}>Event Details</h1>
                        <div className="relative">
                            {eventData?.owner && (
                                <button
                                    onClick={() => setShowOptionsMenu(!showOptionsMenu)}
                                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full ${hasImages ? 'bg-white/90 backdrop-blur-md' : 'bg-gray-100'} flex items-center justify-center hover:${hasImages ? 'bg-white' : 'bg-gray-200'} transition-all shadow-lg`}
                                >
                                    <MoreVertical className={`w-6 h-6 sm:w-7 sm:h-7 ${hasImages ? 'text-gray-600' : 'text-gray-900'}`} />
                                </button>
                            )}

                            {/* Options Menu Dropdown */}
                            <AnimatePresence>
                                {showOptionsMenu && (
                                    <>
                                        {/* Overlay to close menu */}
                                        <div
                                            className="fixed inset-0 z-40"
                                            onClick={() => setShowOptionsMenu(false)}
                                        />
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                            className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden"
                                        >
                                            <button
                                                onClick={() => {
                                                    setShowOptionsMenu(false);
                                                    navigate('/event/create', { state: { editEvent: eventData } });
                                                }}
                                                className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors"
                                            >
                                                <Edit2 className="w-4 h-4 text-gray-600" />
                                                <span className="text-sm font-semibold text-gray-900">Chỉnh sửa</span>
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setShowOptionsMenu(false);
                                                    handleDeleteEvent();
                                                }}
                                                className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-red-50 transition-colors border-t border-gray-50"
                                            >
                                                <Trash2 className="w-4 h-4 text-red-500" />
                                                <span className="text-sm font-semibold text-red-500">Xóa Event</span>
                                            </button>
                                        </motion.div>
                                    </>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Image/Video Carousel with Swipe Support */}
                    {hasImages && (
                        <div className="relative w-full h-[35vh] sm:h-[40vh] overflow-hidden bg-black">
                            <AnimatePresence initial={false} custom={direction}>
                                {isVideoUrl(eventImages[currentImageIndex].url) ? (
                                    <motion.video
                                        key={page}
                                        src={eventImages[currentImageIndex].url}
                                        custom={direction}
                                        variants={variants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{
                                            x: { type: "tween", duration: 0.2, ease: "easeOut" },
                                            opacity: { duration: 0.15, ease: "easeOut" }
                                        }}
                                        className="absolute w-full h-full object-contain"
                                        controls
                                        autoPlay
                                    />
                                ) : (
                                    <motion.img
                                        key={page}
                                        src={eventImages[currentImageIndex].url}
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

                                            if (swipe < -swipeConfidenceThreshold) {
                                                paginate(1);
                                            } else if (swipe > swipeConfidenceThreshold) {
                                                paginate(-1);
                                            }
                                        }}
                                        className="absolute w-full h-full object-contain cursor-grab active:cursor-grabbing"
                                        style={{ touchAction: 'pan-y' }}
                                    />
                                )}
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
                        <div className="mb-3 sm:mb-4">
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                {isExpanded ? (
                                    <>
                                        {eventData.description}{' '}
                                        <span
                                            className="text-[#ff5722] font-semibold cursor-pointer"
                                            onClick={() => setIsExpanded(false)}
                                        >
                                            Thu Gọn
                                        </span>
                                    </>
                                ) : (
                                    <>
                                        {eventData.description?.length > 100 ? eventData.description.substring(0, 100) + '...' : eventData.description}{' '}
                                        {eventData.description?.length > 100 && (
                                            <span
                                                className="text-[#ff5722] font-semibold cursor-pointer"
                                                onClick={() => setIsExpanded(true)}
                                            >
                                                Xem Thêm
                                            </span>
                                        )}
                                    </>
                                )}
                            </p>
                        </div>

                        {/* Event Info Row with Comment Button */}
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
                                    <span className="text-gray-900 font-medium">+{eventData.totalParticipants || eventData.participants || 0} người tham gia</span>
                                </div>

                                {/* Privacy & Category */}
                                <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                                    <Globe className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-600 flex-shrink-0" />
                                    <span className="text-gray-900 font-medium">{eventData.isPrivate ? 'Private' : 'Public'}</span>
                                    <span className="text-gray-200">•</span>
                                    <MapPin className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-600 flex-shrink-0" />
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
                                    <span className="text-lg sm:text-xl font-bold leading-tight">+{eventData.totalComments || eventData.comments || 0}</span>
                                    <span className="text-[10px] sm:text-[11px] font-medium leading-tight whitespace-nowrap">Bấm Để Xem</span>
                                </div>
                            </button>
                        </div>

                        {/* Share Emotion Section */}
                        <div className="mt-5 sm:mt-6">
                            <button
                                className="w-full flex items-center gap-3 bg-gray-100 rounded-xl sm:rounded-2xl px-4 py-3 cursor-text transition-colors hover:bg-gray-200"
                                onClick={() => navigate(`/event/${eventId}/share-emotion`, {
                                    state: {
                                        eventData: { ...eventData, eventId },
                                        isHost: eventData.owner
                                    }
                                })}
                            >
                                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 shadow-sm">
                                    <img
                                        src={user?.avatarUrl || user?.avatar || DEFAULT_AVATAR}
                                        alt="User"
                                        className="w-full h-full object-cover"
                                        onError={(e) => e.target.src = DEFAULT_AVATAR}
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
                        </div>

                        {/* Show QR Code Button - Moved below Share Emotion Section */}
                        <div className="mt-5 sm:mt-6">
                            <button
                                onClick={() => navigate(`/event/${eventId}/share`, { state: { eventId } })}
                                className="w-full flex items-center justify-center gap-2.5 bg-[#ff5722] hover:bg-[#f4511e] active:bg-[#e64a19] text-white px-4 py-3 rounded-xl shadow-lg shadow-orange-500/30 transition-all active:scale-98"
                            >
                                <QrCode className="w-5 h-5" strokeWidth={2.5} />
                                <span className="font-bold text-base">Show QR Code</span>
                            </button>
                        </div>
                    </div>

                    {
                        showComments && (
                            <EventComments eventData={{ ...eventData, eventId }} onBack={() => setShowComments(false)} />
                        )
                    }
                    <TabBar
                        activeTab="none"
                        onCreateEvent={onCreateEvent}
                        onScanClick={onScanClick}
                        onHomeClick={onHomeClick}
                    />
                </>
            )
            }
        </div >
    );
};

export default EventDetailCompleted;
