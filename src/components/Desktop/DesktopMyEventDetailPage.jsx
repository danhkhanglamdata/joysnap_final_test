import React, { useMemo, useContext, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { Calendar, Users, MessageCircle, Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEvents } from '../../hooks/useEvents';
import { AuthContext } from '../../contexts/AuthContext';
import { getCommentsByEventId } from '../../services/eventService';
import MasonryCard from '../Common/MasonryCard';
import DesktopNavbar from './DesktopNavbar';
import DesktopCreateComment from './DesktopCreateComment';
import DesktopEventShareScreen from './DesktopEventShareScreen';

/**
 * DesktopMyEventDetailPage - Host view of event detail
 * Based on DesktopEventDetailPage but with host-specific features:
 * - Shows participant count and comment count
 * - NO anonymous comment mode
 * - NO visibility settings (all host comments are public)
 * - Shows ALL comments including private ones
 */
const DesktopMyEventDetailPage = () => {
    const { eventId } = useParams();
    const location = useLocation();
    const { getEventById } = useEvents();
    const { user } = useContext(AuthContext);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Share Modal state
    const [showShareModal, setShowShareModal] = useState(false);

    const columnCount = 3;

    // Get event from state or fetch
    const event = location.state?.event || getEventById(eventId);

    const [comments, setComments] = useState(() => {
        const initial = getCommentsByEventId(eventId);
        return initial;
    });

    const columns = useMemo(() => {
        const cols = Array.from({ length: columnCount }, () => []);
        comments.forEach((comment, i) => {
            cols[i % columnCount].push(comment);
        });
        return cols;
    }, [comments]);

    if (!event) return null;

    // Image Handling
    const images = event.images && event.images.length > 0 ? event.images : (event.image ? [event.image] : []);

    const handleNextImage = () => {
        setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const handlePrevImage = () => {
        setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    return (
        <div className="min-h-screen bg-[#faf9f9] flex flex-col font-sans text-gray-900">
            <DesktopNavbar />

            <main className="flex-1 w-full max-w-[1486px] mx-auto px-4 pb-12 pt-6">

                {/* EVENT HEADER */}
                <div className="bg-white border border-gray-100 mb-10 shadow-sm rounded-xl overflow-hidden">
                    {/* IMAGE FRAME - Only render if images exist */}
                    {images.length > 0 && (
                        <div className="relative w-full h-[500px] bg-black group">
                            <img
                                src={images[currentImageIndex]}
                                alt={event.title}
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
                            <h1 className="text-3xl font-extrabold mb-3 leading-tight text-gray-900">{event.title}</h1>
                            {event.description && (
                                <p className="text-gray-600 text-lg leading-relaxed">{event.description}</p>
                            )}
                        </div>

                        {/* Meta Info Bar - SAME FORMAT AS DESKTOP EVENT DETAIL */}
                        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-6 border-t border-gray-100">
                            {/* Date */}
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-orange-50 text-[#ff5722] flex items-center justify-center shrink-0">
                                    <Calendar className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Thời Gian</p>
                                    <p className="text-sm font-bold text-gray-900">{event.date}</p>
                                </div>
                            </div>

                            {/* Author */}
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-100 overflow-hidden ring-2 ring-gray-50 shrink-0">
                                    <img src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'Host'}&background=random`} alt={user?.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Đăng bởi</p>
                                    <p className="text-sm font-bold text-gray-900">{user?.name || 'Bạn'}</p>
                                </div>
                            </div>

                            {/* Participants */}
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
                                    <Users className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Tham gia</p>
                                    <p className="text-sm font-bold text-gray-900">{event.participants || 0} người</p>
                                </div>
                            </div>

                            {/* Comments Count */}
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center shrink-0">
                                    <MessageCircle className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Comment</p>
                                    <p className="text-sm font-bold text-gray-900">{comments.length}</p>
                                </div>
                            </div>

                            {/* Privacy & Share - Combined Row */}
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-green-50 text-green-500 flex items-center justify-center shrink-0">
                                    <Share2 className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Quyền riêng tư</p>
                                    <p className="text-sm font-bold text-gray-900 capitalize">{event.privacy === 'public' ? 'Công khai' : 'Riêng tư'}</p>
                                </div>
                                {/* Share Button */}
                                <button
                                    onClick={() => setShowShareModal(true)}
                                    className="ml-2 px-4 py-2 bg-[#ff5722] hover:bg-[#f4511e] text-white rounded-lg text-sm font-bold transition-all active:scale-95 flex items-center gap-2 shadow-sm"
                                >
                                    <Share2 className="w-4 h-4" />
                                    Chia sẻ
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* COMMENT CREATION - HOST MODE (No Anonymous, No Visibility) */}
                <DesktopCreateComment
                    eventData={event}
                    currentUser={user}
                    onCommentAdded={(newComment) => setComments([newComment, ...comments])}
                    isHost={true}  // Always true for this page
                />

                {/* MASONRY COMMENTS */}
                <div className="mt-10">
                    <div className="grid grid-cols-3 gap-6">
                        {columns.map((column, columnIndex) => (
                            <div key={columnIndex} className="flex flex-col gap-6">
                                {column.map((comment) => (
                                    <MasonryCard
                                        key={comment.id}
                                        comment={comment}
                                        isHost={true}  // Host sees all comments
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
                </div>
            </main>

            {/* Share Modal */}
            {showShareModal && (
                <DesktopEventShareScreen
                    isOpen={showShareModal}
                    onClose={() => setShowShareModal(false)}
                    eventData={event}
                />
            )}
        </div>
    );
};

export default DesktopMyEventDetailPage;
