import React, { useRef } from 'react';
import { Lock } from 'lucide-react';

/**
 * Component hiển thị từng thẻ Comment (Card) - Shared for Mobile & Desktop
 * ------------------------------------------------------------------
 * Logic hiển thị:
 * - Nếu có media (ảnh/video) -> Hiển thị ở trên cùng (full width).
 * - Nếu là video -> Hiển thị thumbnail + nút Play overlay.
 * - Text -> Hiển thị bên dưới media hoặc chỉ hiện text nếu không có media.
 * - Line-clamp -> Cắt chữ nếu quá dài 4 dòng.
 */
const MasonryCard = ({ item, onClick, isHost, currentUserId, onLongPress }) => {
    if (!item) return null;
    // Logic check visibility
    // 1. If public -> Show
    // 2. If host-only -> Show only if (isHost OR isAuthor)
    // For Mock: 'isAuthor' is determined by item.isMine (frontend mock) or checking ID if we had auth.
    // We used 'isMine' flag for new comments. For old mock comments, we assume they are public or not ours.

    // Simplification for Mock:
    // If visibility === 'host-only' AND !isMine AND !isHost -> HIDE CONTENT

    const isPrivate = item?.visibility === 'host-only';

    // Check if I am the author
    const isMine = item.isMine || (currentUserId && item.userId === currentUserId);
    const isVisible = !isPrivate || isMine || isHost;

    const longPressTimer = useRef(null);
    const isLongPress = useRef(false);

    const handleTouchStart = (e) => {
        isLongPress.current = false;
        longPressTimer.current = setTimeout(() => {
            isLongPress.current = true;
            // Get touch position
            if (e.touches && e.touches[0]) {
                const touch = e.touches[0];
                onLongPress && onLongPress(item, { x: touch.clientX, y: touch.clientY });
            }
        }, 500); // 500ms for long press
    };

    const handleTouchEnd = () => {
        if (longPressTimer.current) {
            clearTimeout(longPressTimer.current);
        }
    };

    const handleTouchMove = () => {
        // If moved significantly, cancel long press
        if (longPressTimer.current) {
            clearTimeout(longPressTimer.current);
        }
    };

    // For Desktop Mouse
    const handleMouseDown = (e) => {
        isLongPress.current = false;
        longPressTimer.current = setTimeout(() => {
            isLongPress.current = true;
            onLongPress && onLongPress(item, { x: e.clientX, y: e.clientY });
        }, 500);
    };

    const handleMouseUp = () => {
        if (longPressTimer.current) {
            clearTimeout(longPressTimer.current);
        }
    };

    if (!isVisible) {
        return (
            <div className="mb-2 break-inside-avoid">
                <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 p-4 flex flex-col items-center justify-center min-h-[100px] cursor-not-allowed">
                    <div className="p-2 bg-orange-50 rounded-full mb-2">
                        <Lock className="w-5 h-5 text-[#ff5722]" />
                    </div>
                    <p className="text-xs text-[#ff5722] font-bold uppercase tracking-wide mb-1">Riêng tư</p>
                    <p className="text-[11px] text-gray-500 font-medium text-center">Chỉ người tạo sự kiện mới thấy</p>
                </div>
            </div>
        );
    }

    // Normal Render
    const hasMedia = item.type?.includes('image') || item.type?.includes('video') || item.type?.includes('gif');
    const isVideo = item.type?.includes('video');

    return (
        <div className="mb-0 break-inside-avoid select-none">
            <div
                className={`bg-white rounded-xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.08)] cursor-pointer border border-gray-100 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 active:scale-[0.98]`}
                onClick={() => {
                    if (!isLongPress.current) {
                        onClick && onClick(item);
                    }
                }}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onTouchMove={handleTouchMove}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onContextMenu={(e) => {
                    // Prevent default context menu on long press if desired, mostly for mobile
                    // e.preventDefault(); 
                }}
            >

                {/* MEDIA (Ảnh/Video/Gif) - Nếu có */}
                {hasMedia && (
                    <div className="relative w-full overflow-hidden bg-black">
                        {isVideo ? (
                            /* ── VIDEO: dùng <video> tag, thumbnail làm poster nếu có ── */
                            <video
                                src={item.mediaUrl}
                                poster={item.thumbnailUrl || undefined}
                                className="w-full block"
                                style={{ maxHeight: '300px', objectFit: 'contain' }}
                                controls
                                playsInline
                                preload="metadata"
                                onClick={(e) => e.stopPropagation()}
                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                            />
                        ) : (
                            /* ── ẢNH / GIF ── */
                            <img
                                src={item.mediaUrl}
                                alt="Media content"
                                className="w-full h-auto object-cover block"
                                loading="lazy"
                                decoding="async"
                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                            />
                        )}

                        {/* GIF Label */}
                        {item.type.includes('gif') && (
                            <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-black/50 rounded text-[10px] text-white font-medium">
                                GIF
                            </div>
                        )}
                    </div>
                )}

                {/* TEXT + AUTHOR */}
                <div className="px-3 py-2.5">
                    {item.content && (
                        <p className="text-[13px] text-gray-600 leading-relaxed mb-2">
                            {item.content}
                        </p>
                    )}
                    <span className="text-[11px] text-gray-400 font-medium block truncate flex items-center gap-1">
                        {item.user?.name || 'Vô danh'}
                        {isPrivate && <Lock className="w-3 h-3 text-[#ff5722]" />}
                    </span>
                </div>

            </div>
        </div>
    );
};

export default MasonryCard;
