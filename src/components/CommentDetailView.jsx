import React, { useState } from 'react';
import { ChevronLeft, Clock } from 'lucide-react';

/**
 * CommentDetailView - Lightbox style viewer for comments
 * ------------------------------------------------------------------
 * Hiển thị chi tiết một comment khi bấm vào từ Masonry grid.
 * Giống style của Facebook post viewer.
 * 
 * Props:
 * - item: { id, type, content, mediaUrl, thumbnailUrl?, user: { name, avatar } }
 * - onClose: () => void
 */
const CommentDetailView = ({ item, onClose }) => {
    const [isTextExpanded, setIsTextExpanded] = useState(false);

    // Xác định loại media
    const isVideo = item.type?.includes('video');
    const isGif = item.type?.includes('gif');
    const hasMedia = item.type?.includes('image') || isVideo || isGif;

    // Kiểm tra text có dài không (> 150 ký tự)
    const isLongText = item.content && item.content.length > 150;
    const displayText = isLongText && !isTextExpanded
        ? item.content.substring(0, 150) + '...'
        : item.content;

    // Mock timestamp (trong production sẽ lấy từ API)
    const timestamp = '16:00 PM';

    return (
        <div className="fixed inset-0 z-[70] bg-black flex flex-col">

            {/* HEADER - Back Button */}
            <div className="absolute top-0 left-0 right-0 z-10 p-4">
                <button
                    onClick={onClose}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                    <ChevronLeft className="text-white" size={24} />
                </button>
            </div>

            {/* MAIN CONTENT - Scrollable */}
            <div className="flex-1 overflow-y-auto flex flex-col">

                {/* MEDIA SECTION - Centered */}
                {hasMedia && (
                    <div className="flex-shrink-0 flex items-center justify-center min-h-[40vh] max-h-[60vh] px-4 pt-16">
                        {isVideo ? (
                            <video
                                src={item.mediaUrl}
                                poster={item.thumbnailUrl}
                                controls
                                className="max-w-full max-h-full object-contain rounded-lg"
                                playsInline
                            />
                        ) : (
                            <img
                                src={item.mediaUrl}
                                alt="Media content"
                                className="max-w-full max-h-full object-contain rounded-lg"
                                style={{ touchAction: 'pinch-zoom' }}
                            />
                        )}
                    </div>
                )}

                {/* INFO SECTION - Below media */}
                <div className={`px-5 ${hasMedia ? 'pt-6' : 'pt-20'} pb-8`}>

                    {/* Sender Name */}
                    <h2 className="text-white text-lg font-semibold mb-1">
                        From {item.user?.name || 'Unknown'}
                    </h2>

                    {/* Timestamp */}
                    <div className="flex items-center gap-1.5 text-gray-400 text-sm mb-4">
                        <Clock size={14} />
                        <span>{timestamp}</span>
                    </div>

                    {/* Message Content */}
                    {item.content && (
                        <div className="text-gray-200 text-base leading-relaxed">
                            <p>{displayText}</p>

                            {/* Xem thêm / Thu gọn button */}
                            {isLongText && (
                                <button
                                    onClick={() => setIsTextExpanded(!isTextExpanded)}
                                    className="text-[#ff5722] font-medium mt-2 hover:underline"
                                >
                                    {isTextExpanded ? 'Thu gọn' : 'Xem thêm'}
                                </button>
                            )}
                        </div>
                    )}

                    {/* Spacer for bottom safe area */}
                    <div className="h-8"></div>
                </div>

            </div>

        </div>
    );
};

export default CommentDetailView;
