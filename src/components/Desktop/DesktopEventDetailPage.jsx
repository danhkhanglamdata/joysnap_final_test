import React, { useMemo, useContext, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Users, ChevronLeft, ChevronRight, Loader2, MessageCircle, Globe, Lock, Tag, User } from 'lucide-react';
import { AuthContext, DEFAULT_AVATAR } from '../../contexts/AuthContext';
import { getEventDetails, getCommentsByEventId, getThanksCardByEventId, EVENT_TYPE_LABELS } from '../../services/eventService';
import MasonryCard from '../Common/MasonryCard';
import DesktopNavbar from './DesktopNavbar';
import DesktopCommentTrigger from './DesktopCommentTrigger';
import DesktopCreateCommentModal from './DesktopCreateCommentModal';
import DesktopThanksCardRevealModal from './DesktopThanksCardRevealModal';
import JoinEventScreen from '../Guest/JoinEventScreen';

/**
 * DesktopEventDetailPage - Desktop event detail view (user/participant role)
 * Combines mobile EventDetailPage + EventComments into one screen.
 * Uses REAL APIs: getEventDetails(), getCommentsByEventId()
 * Data transform logic is identical to mobile EventDetailPage & EventComments.
 */
const DesktopEventDetailPage = ({ showNavbar = true }) => {
    const { eventId } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Event data state (from getEventDetails API)
    const [eventData, setEventData] = useState(null);
    const [isLoadingEvent, setIsLoadingEvent] = useState(true);
    const [eventError, setEventError] = useState(null);
    const [requirePassword, setRequirePassword] = useState(false);

    // Comments state (from getCommentsByEventId API)
    const [comments, setComments] = useState([]);
    const [isLoadingComments, setIsLoadingComments] = useState(true);
    const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
    const [isThanksRevealOpen, setIsThanksRevealOpen] = useState(false);

    // Fixed 3 Columns for PC Web
    const columnCount = 3;

    const backPath = user ? '/home' : '/guest';

    const handleJoinSuccess = (data) => {
        setEventData(data);
        setRequirePassword(false);
    };


    // ========== FETCH EVENT DETAILS (same as mobile EventDetailPage) ==========
    useEffect(() => {
        const fetchEventDetails = async () => {
            if (!eventId) {
                setEventError('Không tìm thấy event ID');
                setIsLoadingEvent(false);
                return;
            }

            try {
                setIsLoadingEvent(true);
                const response = await getEventDetails(eventId);

                if (response.event === "REQUIRE_PASSWORD") {
                    setRequirePassword(true);
                    setIsLoadingEvent(false);
                } else {
                    setEventData(response.event);
                    setRequirePassword(false);
                    setIsLoadingEvent(false);
                }
            } catch (err) {
                console.error('Failed to fetch event details:', err);
                setEventError(err.message || 'Không thể tải thông tin event');
                setIsLoadingEvent(false);
            }
        };

        fetchEventDetails();
    }, [eventId]);

    // ========== FETCH COMMENTS ==========
    // Chỉ phụ thuộc vào eventId và requirePassword.
    // eventData được đọc trực tiếp để guard, không cần trong deps (tránh re-fetch thừa).
    useEffect(() => {
        const controller = new AbortController();

        const fetchComments = async () => {
            if (!eventId || requirePassword) {
                setIsLoadingComments(false);
                return;
            }

            try {
                setIsLoadingComments(true);
                const response = await getCommentsByEventId(eventId);
                if (controller.signal.aborted) return;

                // Transform API data to match UI format (identical to mobile EventComments)
                const transformedComments = (response.items || []).map((item, index) => {
                    // Detect video via contentType (server returns 'video/mp4' etc.)
                    const isVideoMedia = item.contentType?.startsWith('video/') || item.mediaType?.startsWith('video/');

                    let type = 'text';
                    if (item.media && item.message) {
                        type = isVideoMedia ? 'video_text' : 'image_text';
                    } else if (item.media && !item.message) {
                        type = isVideoMedia ? 'video' : 'image';
                    }

                    return {
                        id: `${item.userId}-${index}`,
                        type: type,
                        content: item.message,
                        mediaUrl: item.media,
                        thumbnailUrl: null, // server chưa trả thumbnail riêng; video tự render qua <video>
                        user: {
                            name: item.ownerName,
                            avatar: item.avatar ? `https://pub-b027114f0fc04e6b93296e7f9917da86.r2.dev/shamo-files/${item.avatar}` : DEFAULT_AVATAR
                        },
                        userId: item.userId,
                        visibility: item.private ? 'host-only' : 'public',
                        isMine: item.owner,
                        createdDate: item.createdDate,
                        anonymous: item.anonymous
                    };
                });

                setComments(transformedComments);
            } catch (err) {
                if (controller.signal.aborted) return;
                console.error('Failed to fetch comments:', err);
            } finally {
                if (!controller.signal.aborted) setIsLoadingComments(false);
            }
        };

        fetchComments();
        return () => controller.abort();
    }, [eventId, requirePassword]);

    // Masonry Layout Logic (Fixed 3 Columns)
    const columns = useMemo(() => {
        const cols = Array.from({ length: columnCount }, () => []);
        comments.forEach((comment, i) => {
            cols[i % columnCount].push(comment);
        });
        return cols;
    }, [comments]);

    // Conditional rendering for password entry
    if (requirePassword) {
        return (
            <div className="min-h-screen bg-[#faf9f9] flex flex-col font-sans text-gray-900">
                {showNavbar && <DesktopNavbar onCreateClick={() => navigate('/event/create')} />}
                <div className="flex-1 flex items-center justify-center p-4">
                    <JoinEventScreen
                        eventId={eventId}
                        eventName={eventData?.name || ''}
                        onJoinSuccess={handleJoinSuccess}
                        onBack={() => navigate(backPath)}
                    />
                </div>
            </div>
        );
    }

    // Loading state
    if (isLoadingEvent) {
        return (
            <div className="min-h-screen bg-[#faf9f9] flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#ff5722] animate-spin" />
            </div>
        );
    }

    // Error state
    if (eventError || !eventData) {
        return (
            <div className="min-h-screen bg-[#faf9f9] flex flex-col items-center justify-center p-6">
                <p className="text-red-500 text-center mb-4">{eventError || 'Không tìm thấy event'}</p>
                <button
                    onClick={() => navigate(backPath)}
                    className="px-6 py-2 bg-[#ff5722] text-white rounded-full"
                >
                    Quay lại
                </button>
            </div>
        );
    }

    // Process media from API response (same as mobile EventDetailPage)
    const images = eventData.medias?.map(m => m.url) || [];

    const handleNextImage = () => {
        setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const handlePrevImage = () => {
        setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    return (
        <div className="min-h-screen bg-[#faf9f9] flex flex-col font-sans text-gray-900">
            {showNavbar && <DesktopNavbar onCreateClick={() => navigate('/event/create')} />}

            <main className={`flex-1 w-full max-w-[1486px] mx-auto px-4 pb-12 ${showNavbar ? 'pt-6' : 'pt-8'}`}>

                {/* 0. BREADCRUMBS / BACK BUTTON */}
                <div className="flex items-center gap-4 mb-6">
                    <button
                        onClick={() => navigate(backPath)}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-xl text-sm font-bold text-gray-600 hover:text-[#ff5722] hover:border-[#ff5722] transition-all shadow-sm active:scale-95"
                    >
                        <ChevronLeft className="w-5 h-5" />
                        {user ? 'Quay lại bảng tin' : 'Quay lại trang chủ'}
                    </button>
                </div>

                {/* 1. INSTAGRAM-STYLE HEADER */}
                <div className="bg-white border border-gray-100 mb-10 shadow-sm rounded-xl overflow-hidden">
                    {/* IMAGE FRAME - Only render if images exist */}
                    {images.length > 0 && (
                        <div className="relative w-full h-[500px] bg-black group">
                            <img
                                src={images[currentImageIndex]}
                                alt={eventData.name}
                                className="w-full h-full object-contain"
                            />

                            {/* Navigation Buttons */}
                            {images.length > 1 && (
                                <>
                                    <button
                                        onClick={handlePrevImage}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-lg transition-all opacity-0 group-hover:opacity-100"
                                    >
                                        <ChevronLeft className="w-6 h-6 text-gray-900" />
                                    </button>
                                    <button
                                        onClick={handleNextImage}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-lg transition-all opacity-0 group-hover:opacity-100"
                                    >
                                        <ChevronRight className="w-6 h-6 text-gray-900" />
                                    </button>
                                </>
                            )}

                            {/* Image Counter */}
                            {images.length > 1 && (
                                <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full font-medium">
                                    {currentImageIndex + 1} / {images.length}
                                </div>
                            )}
                        </div>
                    )}

                    {/* CONTENT BELOW IMAGE */}
                    <div className="p-8">
                        {/* Title & Description */}
                        <div className="mb-8 text-center sm:text-left">
                            <h1 className="text-3xl font-extrabold mb-3 leading-tight text-gray-900">{eventData.name}</h1>
                            {eventData.description && (
                                <p className="text-gray-600 text-lg leading-relaxed">{eventData.description}</p>
                            )}
                        </div>

                        {/* Meta Info Bar - Minimalist Black & White */}
                        <div className="flex flex-wrap items-center gap-x-10 gap-y-6 pt-6 border-t border-gray-100">
                            {/* Date */}
                            <div className="flex items-center gap-2.5">
                                <Calendar className="w-5 h-5 text-gray-400" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-tight">Thời Gian</span>
                                    <span className="text-sm font-bold text-gray-900 leading-tight">
                                        {eventData.createdDate ? new Date(eventData.createdDate.replace(' ', 'T')).toLocaleDateString('vi-VN', {
                                            day: 'numeric', month: 'long', year: 'numeric'
                                        }) : 'N/A'}
                                    </span>
                                </div>
                            </div>

                            {/* Author */}
                            <div className="flex items-center gap-2.5">
                                <User className="w-5 h-5 text-gray-400" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-tight">Đăng bởi</span>
                                    <span className="text-sm font-bold text-gray-900 leading-tight">
                                        {eventData.ownerName || 'User'}
                                    </span>
                                </div>
                            </div>

                            {/* Privacy */}
                            <div className="flex items-center gap-2.5">
                                {eventData.isPrivate ? <Lock className="w-5 h-5 text-gray-400" /> : <Globe className="w-5 h-5 text-gray-400" />}
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-tight">Quyền riêng tư</span>
                                    <span className="text-sm font-bold text-gray-900 leading-tight">{eventData.isPrivate ? 'Riêng tư' : 'Công khai'}</span>
                                </div>
                            </div>

                            {/* Category/Type */}
                            <div className="flex items-center gap-2.5">
                                <Tag className="w-5 h-5 text-gray-400" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-tight">Thể loại</span>
                                    <span className="text-sm font-bold text-gray-900 leading-tight">{EVENT_TYPE_LABELS[eventData.eventType] || eventData.eventType || 'Khác'}</span>
                                </div>
                            </div>

                            {/* Participants */}
                            <div className="flex items-center gap-2.5">
                                <Users className="w-5 h-5 text-gray-400" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-tight">Tham gia</span>
                                    <span className="text-sm font-bold text-gray-900 leading-tight">{eventData.totalParticipants || 0} người</span>
                                </div>
                            </div>

                            {/* Comments Count */}
                            <div className="flex items-center gap-2.5">
                                <MessageCircle className="w-5 h-5 text-gray-400" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-tight">Bình luận</span>
                                    <span className="text-sm font-bold text-gray-900 leading-tight">{eventData.totalComments || 0} lượt</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div >

                {/* 2. COMMENT TRIGGER */}
                <DesktopCommentTrigger
                    onClick={() => setIsCommentModalOpen(true)}
                />

                {/* CREATE COMMENT MODAL */}
                <DesktopCreateCommentModal
                    isOpen={isCommentModalOpen}
                    onClose={() => setIsCommentModalOpen(false)}
                    eventData={eventData}
                    currentUser={user}
                    onCommentAdded={async (newComment, isGuestReveal) => {
                        setComments(prev => [newComment, ...prev]);
                        setEventData(prev => ({
                            ...prev,
                            totalComments: (prev.totalComments || 0) + 1
                        }));

                        // Logic: Only show reveal popup if thanks card EXISTS
                        if (isGuestReveal && eventId) {
                            try {
                                const thanksCard = await getThanksCardByEventId(eventId);
                                if (thanksCard) {
                                    setTimeout(() => setIsThanksRevealOpen(true), 100);
                                }
                            } catch (error) {
                                // Silent fail: No thanks card -> No popup (as requested)
                                console.log('No thanks card found, skipping reveal popup');
                            }
                        }
                    }}
                />

                {/* THANKS REVEAL MODAL */}
                <DesktopThanksCardRevealModal
                    isOpen={isThanksRevealOpen}
                    onClose={() => setIsThanksRevealOpen(false)}
                    eventId={eventId}
                />

                {/* 3. FIXED COLUMNS MASONRY (331.46px) */}
                {isLoadingComments ? (
                    <div className="flex items-center justify-center py-20">
                        <Loader2 className="w-8 h-8 text-[#ff5722] animate-spin" />
                    </div>
                ) : (
                    <>
                        <div className="flex gap-4 items-start justify-center">
                            {columns.map((col, colIndex) => (
                                <div
                                    key={colIndex}
                                    className="flex flex-col gap-4 flex-1 min-w-0"
                                >
                                    {col.map((item) => (
                                        <div key={item.id} className="">
                                            <MasonryCard item={item} onClick={() => { }} currentUserId={user?.id} />
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>

                        {comments.length === 0 && (
                            <div className="text-center py-12 text-gray-400">
                                <p>Chưa có khoảnh khắc nào được chia sẻ.</p>
                            </div>
                        )}
                    </>
                )}
            </main>
        </div>
    );
};

export default DesktopEventDetailPage;
