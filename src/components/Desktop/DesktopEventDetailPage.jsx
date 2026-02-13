import React, { useMemo, useContext, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEvents } from '../../hooks/useEvents';
import { AuthContext } from '../../contexts/AuthContext';
import { getCommentsByEventId } from '../../services/eventService';
import MasonryCard from '../Common/MasonryCard';
import DesktopNavbar from './DesktopNavbar';
import DesktopCreateComment from './DesktopCreateComment';

const DesktopEventDetailPage = ({ showNavbar = true }) => {
    const { eventId } = useParams();
    const { getEventById } = useEvents();
    const { user } = useContext(AuthContext);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Fixed 3 Columns for PC Web
    const columnCount = 3;

    // Fetch Event Data
    const event = getEventById(eventId);

    // State for Comments (Initialized from Mock Data + Manual Test Data)
    const [comments, setComments] = useState(() => {
        const initial = getCommentsByEventId(eventId);
        return [
            // MOCK TEST: Private Comment (Visible to Author/Host)
            {
                id: 'mock-private-visible',
                type: 'text',
                content: 'Đây là tin nhắn riêng tư chỉ Host mới thấy được (Demo hiển thị cho người gửi).',
                user: { name: 'Bạn (Demo)', avatar: 'https://ui-avatars.com/api/?name=Me&background=random' },
                visibility: 'host-only',
                isMine: true, // Simulate it's mine
                timestamp: new Date().toISOString()
            },
            // MOCK TEST: Private Comment (Hidden/Locked for others)
            {
                id: 'mock-private-hidden',
                type: 'text',
                content: 'Hidden Content',
                user: { name: 'Người bí ẩn', avatar: 'https://ui-avatars.com/api/?name=X&background=random' },
                visibility: 'host-only',
                isMine: false,
                timestamp: new Date().toISOString()
            },
            ...initial
        ];
    });

    // Masonry Layout Logic (Fixed 3 Columns)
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
            {showNavbar && <DesktopNavbar />}

            <main className={`flex-1 w-full max-w-[1486px] mx-auto px-4 pb-12 ${showNavbar ? 'pt-6' : 'pt-8'}`}>

                {/* 1. INSTAGRAM-STYLE HEADER */}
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
                            <p className="text-gray-600 text-lg leading-relaxed">{event.description}</p>
                        </div>

                        {/* Meta Info Bar */}
                        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-6 border-t border-gray-100">
                            {/* Date */}
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-orange-50 text-[#ff5722] flex items-center justify-center shrink-0">
                                    <Calendar className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Thời Gian</p>
                                    <p className="text-sm font-bold text-gray-900">{event.date} {event.month}, 2026</p>
                                </div>
                            </div>

                            {/* Author */}
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-100 overflow-hidden ring-2 ring-gray-50 shrink-0">
                                    <img src={`https://ui-avatars.com/api/?name=${event.author}&background=random`} alt={event.author} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Đăng bởi</p>
                                    <p className="text-sm font-bold text-gray-900">{event.author}</p>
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
                        </div>
                    </div>
                </div >

                {/* 2. CREATE COMMENT SECTION */}
                < DesktopCreateComment
                    eventData={event}
                    currentUser={user}
                    onCommentAdded={(newComment) => {
                        // Optimistically add comment to list
                        // Since 'comments' is memoized from imports, we need to convert it to state to update it
                        // See step 4 in instruction - I will need to refactor the component state first.
                        // Ideally, we should lift the state up or use a context/store.
                        // For now, I'll update the component to use state for comments.
                        setComments(prev => [newComment, ...prev]);
                    }}
                />

                {/* 3. FIXED COLUMNS MASONRY (331.46px) */}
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

                {
                    comments.length === 0 && (
                        <div className="text-center py-12 text-gray-400">
                            <p>Chưa có khoảnh khắc nào được chia sẻ.</p>
                        </div>
                    )
                }
            </main >
        </div >
    );
};

export default DesktopEventDetailPage;
