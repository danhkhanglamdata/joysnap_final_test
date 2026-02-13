import React, { useMemo, useContext, useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { Calendar, Users, MessageCircle, Share2, ChevronLeft, ChevronRight, Loader2, Tag, Lock, Globe, User, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { AuthContext, DEFAULT_AVATAR } from '../../contexts/AuthContext';
import { getEventDetails, getCommentsByEventId, EVENT_TYPE_LABELS, deleteEvent } from '../../services/eventService';
import MasonryCard from '../Common/MasonryCard';
import DesktopNavbar from './DesktopNavbar';
import DesktopCommentTrigger from './DesktopCommentTrigger';
import DesktopCreateCommentModal from './DesktopCreateCommentModal';
import DesktopShareModal from './DesktopShareModal';

/**
 * DesktopMyEventDetailPage - Host view of event detail
 * Combines mobile EventDetailCompleted + EventComments into one screen.
 * Uses REAL APIs: getEventDetails(), getCommentsByEventId()
 * Data transform logic is identical to mobile EventDetailCompleted & EventComments.
 *
 * Host-specific features:
 * - Shows participant count and comment count
 * - NO anonymous comment mode
 * - Shows ALL comments including private ones
 * - Share button for event sharing
 */
const DesktopMyEventDetailPage = () => {
    const { eventId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Share Modal state
    const [showShareModal, setShowShareModal] = useState(false);

    // Event data state (from getEventDetails API)
    const [eventData, setEventData] = useState(null);
    const [isLoadingEvent, setIsLoadingEvent] = useState(true);
    const [eventError, setEventError] = useState(null);

    // Comments state (from getCommentsByEventId API)
    const [comments, setComments] = useState([]);
    const [isLoadingComments, setIsLoadingComments] = useState(true);
    const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
    const [showOptionsMenu, setShowOptionsMenu] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const columnCount = 3;

    // ========== FETCH EVENT DETAILS (same as mobile EventDetailCompleted) ==========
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
                setEventData(response.event);
            } catch (err) {
                console.error('Failed to fetch event details:', err);
                setEventError('Không thể tải thông tin event');
            } finally {
                setIsLoadingEvent(false);
            }
        };

        fetchEventDetails();
    }, [eventId]);

    // ========== FETCH COMMENTS (same as mobile EventComments) ==========
    useEffect(() => {
        const controller = new AbortController();

        const fetchComments = async () => {
            if (!eventId) {
                setIsLoadingComments(false);
                return;
            }

            try {
                const response = await getCommentsByEventId(eventId);
                if (controller.signal.aborted) return;

                // Transform API data to match UI format (identical to mobile EventComments)
                const transformedComments = (response.items || []).map((item, index) => {
                    let type = 'text';
                    if (item.media && item.message) {
                        type = 'image_text';
                    } else if (item.media && !item.message) {
                        type = 'image';
                    }

                    return {
                        id: `${item.userId}-${index}`,
                        type: type,
                        content: item.message,
                        mediaUrl: item.media,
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
    }, [eventId]);

    // Masonry Layout Logic (Fixed 3 Columns)
    const columns = useMemo(() => {
        const cols = Array.from({ length: columnCount }, () => []);
        comments.forEach((comment, i) => {
            cols[i % columnCount].push(comment);
        });
        return cols;
    }, [comments]);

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
                    onClick={() => navigate('/home')}
                    className="px-6 py-2 bg-[#ff5722] text-white rounded-full"
                >
                    Quay lại
                </button>
            </div>
        );
    }

    // Process media from API response (same as mobile EventDetailCompleted)
    const images = eventData.medias?.map(m => m.url) || [];

    const handleNextImage = () => {
        setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const handlePrevImage = () => {
        setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const handleDeleteEvent = async () => {
        if (!eventId) return;

        const confirmed = window.confirm('Bạn có chắc chắn muốn xóa event này không? Hành động này không thể hoàn tác.');
        if (!confirmed) return;

        try {
            setIsDeleting(true);
            const result = await deleteEvent(eventId);
            if (result.success) {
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
        <div className="min-h-screen bg-[#faf9f9] flex flex-col font-sans text-gray-900">
            <DesktopNavbar onCreateClick={() => navigate('/event/create')} />

            <main className="flex-1 w-full max-w-[1486px] mx-auto px-4 pb-12 pt-6">

                {/* 0. BREADCRUMBS / BACK BUTTON */}
                <div className="flex items-center gap-4 mb-6">
                    <button
                        onClick={() => navigate('/profile')}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-xl text-sm font-bold text-gray-600 hover:text-[#ff5722] hover:border-[#ff5722] transition-all shadow-sm active:scale-95"
                    >
                        <ChevronLeft className="w-5 h-5" />
                        Quay lại hồ sơ
                    </button>
                    <button
                        onClick={() => navigate('/home')}
                        className="px-4 py-2 bg-gray-50 text-gray-400 rounded-xl text-sm font-medium hover:bg-gray-100 hover:text-gray-600 transition-all"
                    >
                        Về trang chủ
                    </button>

                    {/* MORE OPTIONS BUTTON */}
                    <div className="relative ml-auto">
                        <button
                            onClick={() => setShowOptionsMenu(!showOptionsMenu)}
                            className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[#ff5722] hover:border-[#ff5722] transition-all shadow-sm active:scale-95"
                        >
                            <MoreVertical className="w-5 h-5" />
                        </button>

                        {/* Dropdown Menu */}
                        {showOptionsMenu && (
                            <>
                                <div className="fixed inset-0 z-40" onClick={() => setShowOptionsMenu(false)} />
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden py-1">
                                    <button
                                        onClick={() => {
                                            setShowOptionsMenu(false);
                                            // PC edit screen doesn't exist separately yet, use CREATE but shared state
                                            navigate('/event/create', { state: { editEvent: eventData } });
                                        }}
                                        className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-gray-50 text-gray-700 transition-colors"
                                    >
                                        <Edit2 className="w-4 h-4 text-gray-400" />
                                        <span className="text-sm font-bold">Chỉnh sửa</span>
                                    </button>
                                    <button
                                        onClick={() => {
                                            setShowOptionsMenu(false);
                                            handleDeleteEvent();
                                        }}
                                        disabled={isDeleting}
                                        className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-red-50 text-red-500 transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                        <span className="text-sm font-bold">Xóa sự kiện</span>
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* EVENT HEADER */}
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
                                        {eventData.ownerName || user?.name || 'User'}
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
                </div>

                {/* 2. COMMENT & SHARE TRIGGER */}
                <DesktopCommentTrigger
                    onClick={() => setIsCommentModalOpen(true)}
                    onShareClick={() => setShowShareModal(true)}
                />

                {/* CREATE COMMENT MODAL */}
                <DesktopCreateCommentModal
                    isOpen={isCommentModalOpen}
                    onClose={() => setIsCommentModalOpen(false)}
                    eventData={eventData}
                    currentUser={user}
                    onCommentAdded={(newComment) => {
                        setComments(prev => [newComment, ...prev]);
                        setEventData(prev => ({
                            ...prev,
                            totalComments: (prev.totalComments || 0) + 1
                        }));
                    }}
                    isHost={true}
                />

                {/* MASONRY COMMENTS */}
                <div className="mt-10">
                    {isLoadingComments ? (
                        <div className="flex items-center justify-center py-20">
                            <Loader2 className="w-8 h-8 text-[#ff5722] animate-spin" />
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-3 gap-6">
                                {columns.map((column, columnIndex) => (
                                    <div key={columnIndex} className="flex flex-col gap-6">
                                        {column.map((comment) => (
                                            <MasonryCard
                                                key={comment.id}
                                                item={comment}
                                                isHost={true}
                                            />
                                        ))}
                                    </div>
                                ))}
                            </div>

                            {comments.length === 0 && (
                                <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                                    <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                    <p className="text-gray-500">Chưa có bình luận nào</p>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </main>

            {/* Share Modal */}
            <DesktopShareModal
                isOpen={showShareModal}
                onClose={() => setShowShareModal(false)}
                eventData={eventData}
            />
        </div>
    );
};

export default DesktopMyEventDetailPage;
