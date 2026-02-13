import React, { useMemo, useState, useEffect, useContext } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Image as ImageIcon, FileVideo, Play, MessageCircle, Heart, MoreHorizontal, Lock, Trash2, Edit, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CommentDetailView from '../Notification/CommentDetailView';
import { AuthContext, DEFAULT_AVATAR } from '../../contexts/AuthContext';
import { getCommentsByEventId } from '../../services/eventService';

/**
 * Component hiển thị từng thẻ Comment (Card)
    {
        id: 1,
        type: 'image_text',
        content: 'Rất đẹp, tôi rất thích! very good. Tôi sẽ tham gia.',
        mediaUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=600&auto=format&fit=crop', // Cocktail/Party
        user: { name: 'Misapprehend...', avatar: 'https://i.pravatar.cc/150?img=1' },
        userId: 1 // Simulate logged-in user comment
    },
    {
        id: 2,
        type: 'image',
        content: null,
        mediaUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600&auto=format&fit=crop', // Event crowd
        user: { name: 'John Doe', avatar: 'https://i.pravatar.cc/150?img=2' }
    },
    {
        id: 3,
        type: 'text',
        content: 'Chương trình quá tuyệt vời! Mọi người nên đi sớm để check-in nhé, đông lắm đó. Hẹn gặp mọi người ở cổng chính nhé! ❤️',
        user: { name: 'Alice Nguyen', avatar: 'https://i.pravatar.cc/150?img=3' }
    },
    {
        id: 4,
        type: 'video_text',
        content: 'Không khí sôi động quá nè các bác ơi! 🎵',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-cheering-crowd-at-a-concert-4573-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Music Lover', avatar: 'https://i.pravatar.cc/150?img=4' }
    },
    {
        id: 5,
        type: 'image_text',
        content: 'Team mình đã sẵn sàng! 🏃‍♂️',
        mediaUrl: 'https://images.unsplash.com/photo-1480099225005-2513f8946dc6?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Runner Group', avatar: 'https://i.pravatar.cc/150?img=5' }
    },
    {
        id: 6,
        type: 'text',
        content: 'Vé mua ở đâu vậy mọi người? Có ai pass lại không?',
        user: { name: 'Hỏi Dạo', avatar: 'https://i.pravatar.cc/150?img=6' }
    },
    {
        id: 7,
        type: 'image_text',
        content: 'Check-in cùng thần tượng! 😍',
        mediaUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Fan Girl', avatar: 'https://i.pravatar.cc/150?img=7' }
    },
    {
        id: 8,
        type: 'image',
        content: null,
        mediaUrl: 'https://images.unsplash.com/photo-1514525253440-b393452e8d03?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Photographer', avatar: 'https://i.pravatar.cc/150?img=8' }
    },
    {
        id: 9,
        type: 'text',
        content: 'Tuyệt vời!!!',
        user: { name: 'Shorty', avatar: 'https://i.pravatar.cc/150?img=9' }
    },
    {
        id: 10,
        type: 'video',
        content: null,
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-people-dancing-at-a-party-4231-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Party Boy', avatar: 'https://i.pravatar.cc/150?img=10' }
    },
    {
        id: 11,
        type: 'image_text',
        content: 'Hoàng hôn hôm nay đẹp quá.',
        mediaUrl: 'https://images.unsplash.com/photo-1616036740257-9449ea1f6605?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Sunset Hunter', avatar: 'https://i.pravatar.cc/150?img=11' }
    },
    {
        id: 12,
        type: 'gif_text',
        content: 'Hóng quá đi mất!!',
        mediaUrl: 'https://media.giphy.com/media/oF5oUYTOhvFnO/giphy.gif',
        user: { name: 'Gif Master', avatar: 'https://i.pravatar.cc/150?img=12' }
    },
    {
        id: 13,
        type: 'image',
        content: null,
        mediaUrl: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Tech Bro', avatar: 'https://i.pravatar.cc/150?img=15' }
    },
    {
        id: 14,
        type: 'video',
        content: null,
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-fireworks-display-4174-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Firework Fan', avatar: 'https://i.pravatar.cc/150?img=16' }
    },
    {
        id: 15,
        type: 'video_text',
        content: 'Nhảy múa cùng mọi người nè! Vui quá trời luôn 🎉',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-friends-dancing-happily-4811-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Dancer Queen', avatar: 'https://i.pravatar.cc/150?img=17' }
    },
    {
        id: 16,
        type: 'video_text',
        content: 'View từ sân khấu nhìn xuống đẹp phết 🔥',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-dj-playing-music-at-a-concert-4571-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Stage Crew', avatar: 'https://i.pravatar.cc/150?img=18' }
    },
    // === THÊM 20 MẪU MỚI ĐA DẠNG ===
    {
        id: 17,
        type: 'text',
        content: 'Mình vừa đến nơi, không khí ở đây thật sự rất tuyệt vời! Ban tổ chức chuẩn bị rất chu đáo, từ khâu check-in đến khu vực nghỉ ngơi đều rất chỉn chu. Mọi người nhớ mang theo nước uống và đồ ăn nhẹ nhé vì bên trong có hơi đông, phải xếp hàng khá lâu. Recommend mọi người đến sớm khoảng 30 phút để tìm chỗ đẹp! 🎉✨',
        user: { name: 'Long Text Master', avatar: 'https://i.pravatar.cc/150?img=19' }
    },
    {
        id: 18,
        type: 'gif',
        content: null,
        mediaUrl: 'https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif',
        user: { name: 'GIF Only', avatar: 'https://i.pravatar.cc/150?img=20' }
    },
    {
        id: 19,
        type: 'image_text',
        content: 'Đây là lần đầu tiên mình tham gia sự kiện như này và thật sự không hối hận! Cảm ơn những người bạn đã rủ mình đi, cảm ơn ban tổ chức đã tạo nên một đêm đáng nhớ. Năm sau nhất định sẽ quay lại! Ai chưa đi thì tiếc lắm đó, đừng bỏ lỡ những sự kiện tiếp theo nhé! 💕🌟',
        mediaUrl: 'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=600&auto=format&fit=crop',
        user: { name: 'First Timer', avatar: 'https://i.pravatar.cc/150?img=21' }
    },
    {
        id: 20,
        type: 'video_text',
        content: 'Khoảnh khắc pháo hoa bùng nổ trên bầu trời đêm, ai cũng reo hò vui sướng! Đây chắc chắn là highlight của cả đêm, mình đã quay lại được video này để lưu giữ kỷ niệm. Chia sẻ với mọi người, hi vọng các bạn cũng có một đêm tuyệt vời như mình! 🎆🎇',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-fireworks-burst-in-the-night-sky-4234-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1451290337906-ac938fc89bce?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Firework Catcher', avatar: 'https://i.pravatar.cc/150?img=22' }
    },
    {
        id: 21,
        type: 'gif_text',
        content: 'Cảm xúc của mình khi nghe tin có sự kiện này diễn ra! Đã chờ đợi quá lâu rồi, cuối cùng cũng được tham gia. Mọi người ơi, ai đi nhớ comment ở đây để giao lưu với nhau nhé! Mình sẽ mặc áo đỏ, ai thấy cứ gọi tên mình nha! 😆🔥💃',
        mediaUrl: 'https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif',
        user: { name: 'Excited Fan', avatar: 'https://i.pravatar.cc/150?img=23' }
    },
    {
        id: 22,
        type: 'image',
        content: null,
        mediaUrl: 'https://images.unsplash.com/photo-1501281668745-f7f57925c138?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Night Owl', avatar: 'https://i.pravatar.cc/150?img=24' }
    },
    {
        id: 23,
        type: 'text',
        content: 'Best event ever! 🔥',
        user: { name: 'Short Comment', avatar: 'https://i.pravatar.cc/150?img=25' }
    },
    {
        id: 24,
        type: 'video',
        content: null,
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-crowd-of-people-at-a-concert-with-lights-4252-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Concert Goer', avatar: 'https://i.pravatar.cc/150?img=26' }
    },
    {
        id: 25,
        type: 'gif_text',
        content: 'Dancing all night! 💃🕺',
        mediaUrl: 'https://media.giphy.com/media/3o7TKMeCOV3oXSb5bq/giphy.gif',
        user: { name: 'Dance Party', avatar: 'https://i.pravatar.cc/150?img=27' }
    },
    {
        id: 26,
        type: 'image_text',
        content: 'Góc check-in xinh xỉu!',
        mediaUrl: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Check-in Queen', avatar: 'https://i.pravatar.cc/150?img=28' }
    },
    {
        id: 27,
        type: 'text',
        content: 'Mình muốn chia sẻ một chút về trải nghiệm hôm nay. Đầu tiên là về giao thông - nên đi sớm vì kẹt xe kinh khủng lắm luôn! Thứ hai là về đồ ăn - bên trong có rất nhiều gian hàng, giá cả hợp lý, đồ ăn ngon. Thứ ba là về âm thanh ánh sáng - quá đỉnh, đội ngũ kỹ thuật làm việc rất chuyên nghiệp. Tóm lại là 10/10 recommend! 👍👍👍',
        user: { name: 'Review Expert', avatar: 'https://i.pravatar.cc/150?img=29' }
    },
    {
        id: 28,
        type: 'gif',
        content: null,
        mediaUrl: 'https://media.giphy.com/media/26tOZ42Mg6pbTUPHW/giphy.gif',
        user: { name: 'Pure GIF', avatar: 'https://i.pravatar.cc/150?img=30' }
    },
    {
        id: 29,
        type: 'video_text',
        content: 'Cháy hết mình! 🔥🎤',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-singer-on-a-stage-725-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Singer Fan', avatar: 'https://i.pravatar.cc/150?img=31' }
    },
    {
        id: 30,
        type: 'image',
        content: null,
        mediaUrl: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Stage Photo', avatar: 'https://i.pravatar.cc/150?img=32' }
    },
    {
        id: 31,
        type: 'image_text',
        content: 'Đêm nay đã trở thành một trong những kỷ niệm đẹp nhất của mình trong năm nay. Được gặp gỡ những người bạn mới, được thưởng thức âm nhạc tuyệt vời, được hòa mình vào không khí sôi động. Cảm ơn tất cả mọi người đã cùng nhau tạo nên đêm nay! See you next time! 🌙✨🎶',
        mediaUrl: 'https://images.unsplash.com/photo-1496024840928-4c417adf211d?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Memory Keeper', avatar: 'https://i.pravatar.cc/150?img=33' }
    },
    {
        id: 32,
        type: 'text',
        content: '❤️❤️❤️',
        user: { name: 'Heart Only', avatar: 'https://i.pravatar.cc/150?img=34' }
    },
    {
        id: 33,
        type: 'gif_text',
        content: 'Khi bạn bè rủ đi event mà bạn đang kẹt việc ở nhà... Nhưng cuối cùng vẫn bỏ hết để đi vì YOLO! Và đây là quyết định đúng đắn nhất trong tuần của mình. Ai cũng nên có những khoảnh khắc bất chấp như vậy trong đời! 😂🏃‍♂️💨',
        mediaUrl: 'https://media.giphy.com/media/3o7aCTfyhYawMw5zfq/giphy.gif',
        user: { name: 'YOLO Friend', avatar: 'https://i.pravatar.cc/150?img=35' }
    },
    {
        id: 34,
        type: 'video',
        content: null,
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-lights-reflecting-on-a-woman-face-4161-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Light Show', avatar: 'https://i.pravatar.cc/150?img=36' }
    },
    {
        id: 35,
        type: 'image_text',
        content: 'Squad goals achieved! 👯‍♀️',
        mediaUrl: 'https://images.unsplash.com/photo-1529543544277-068fc36eb852?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Squad Leader', avatar: 'https://i.pravatar.cc/150?img=37' }
    },
    {
        id: 36,
        type: 'video_text',
        content: 'Phải nói là đây là sự kiện đỉnh nhất mà mình từng tham gia. Từ lúc vào cổng cho đến khi ra về, mọi thứ đều hoàn hảo. Đặc biệt là phần biểu diễn chính, ca sĩ hát live quá hay, nhảy quá đẹp. Mình đã quay được đoạn này, xem lại vẫn còn rùng mình! Ai không đi thì tiếc lắm đó nha! 🎤🌟💫',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-dancing-at-a-house-party-4606-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Super Fan', avatar: 'https://i.pravatar.cc/150?img=38' }
    },
    // === ẢNH DỌC (PORTRAIT) ===
    {
        id: 37,
        type: 'image',
        content: null,
        mediaUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
        user: { name: 'Portrait Model', avatar: 'https://i.pravatar.cc/150?img=39' }
    },
    {
        id: 38,
        type: 'image_text',
        content: 'Outfit hôm nay xịn chưa! Chuẩn bị kỹ lắm mới đi event được 💅✨',
        mediaUrl: 'https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?q=80&w=400&auto=format&fit=crop',
        user: { name: 'Fashion Icon', avatar: 'https://i.pravatar.cc/150?img=40' }
    },
    {
        id: 39,
        type: 'image',
        content: null,
        mediaUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
        user: { name: 'Selfie King', avatar: 'https://i.pravatar.cc/150?img=41' }
    },
    {
        id: 40,
        type: 'image_text',
        content: 'Góc này chụp đẹp lắm nè mọi người! Ai muốn có ảnh đẹp thì qua khu vực bên trái sân khấu, có backdrop cực xịn luôn. Mình đã chụp được mấy tấm ưng ý lắm, share cho mọi người xem thử! 📸🌟',
        mediaUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=400&auto=format&fit=crop',
        user: { name: 'Photo Spot Hunter', avatar: 'https://i.pravatar.cc/150?img=42' }
    },
    // === MOCK HOST-ONLY COMMENTS (Testing UI) ===
    {
        id: 991,
        type: 'image_text',
        content: 'Feedback riêng cho Host: Món ăn hôm nay hơi nguội xíu nha.',
        mediaUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=400&auto=format&fit=crop',
        user: { name: 'Silent Guest', avatar: 'https://i.pravatar.cc/150?img=43' },
        visibility: 'host-only',
        isMine: false // Simulate someone else's private comment
    },
    {
        id: 992,
        type: 'text',
        content: 'Chỉ Host mới đọc được tin này thôi nhé 🤫',
        user: { name: 'Mystery Man', avatar: 'https://i.pravatar.cc/150?img=44' },
        visibility: 'host-only',
        isMine: false
    }
];

/**
 * Component hiển thị từng thẻ Comment (Card)
 * ------------------------------------------------------------------
 * Logic hiển thị:
 * - Nếu có media (ảnh/video) -> Hiển thị ở trên cùng (full width).
 * - Nếu là video -> Hiển thị thumbnail + nút Play overlay.
 * - Text -> Hiển thị bên dưới media hoặc chỉ hiện text nếu không có media.
 * - Line-clamp -> Cắt chữ nếu quá dài 4 dòng.
 */
const MasonryCard = ({ item, onClick, isHost, currentUserId, onLongPress }) => {
    // Logic check visibility
    // 1. If public -> Show
    // 2. If host-only -> Show only if (isHost OR isAuthor)
    // For Mock: 'isAuthor' is determined by item.isMine (frontend mock) or checking ID if we had auth.
    // We used 'isMine' flag for new comments. For old mock comments, we assume they are public or not ours.

    // Simplification for Mock:
    // If visibility === 'host-only' AND !isMine AND !isHost -> HIDE CONTENT

    const isPrivate = item.visibility === 'host-only';

    // Check if I am the author
    const isMine = item.isMine || (currentUserId && item.userId === currentUserId);
    const isVisible = !isPrivate || isMine || isHost;

    const longPressTimer = React.useRef(null);
    const isLongPress = React.useRef(false);

    const handleTouchStart = (e) => {
        isLongPress.current = false;
        longPressTimer.current = setTimeout(() => {
            isLongPress.current = true;
            // Get touch position
            const touch = e.touches[0];
            onLongPress && onLongPress(item, { x: touch.clientX, y: touch.clientY });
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
                <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 p-4 flex items-center justify-center min-h-[100px] cursor-not-allowed bg-gray-50/50">
                    <div className="text-center opacity-50">
                        <Lock className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                        <p className="text-xs text-gray-600 font-medium">Chỉ chủ sự kiện mới thấy</p>
                    </div>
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
                className={`bg-white rounded-xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.12)] transition-shadow duration-300 cursor-pointer ${isMine ? 'border-2 border-[#ff5722]' : 'border border-gray-100'}`}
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
                    <div className="relative w-full overflow-hidden">
                        <img
                            src={isVideo ? item.thumbnailUrl : item.mediaUrl}
                            alt="Media content"
                            className="w-full h-auto object-cover block"
                            loading="lazy"
                            onError={(e) => { e.target.style.display = 'none'; }}
                        />

                        {/* Video Label - Chỉ nhãn, không nút play */}
                        {isVideo && (
                            <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-black/50 rounded text-[10px] text-white font-medium">
                                VIDEO
                            </div>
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
                        {item.user.name}
                        {isPrivate && <Lock className="w-3 h-3 text-[#ff5722]" />}
                    </span>
                </div>

            </div>
        </div>
    );
};

const EventComments = ({ onBack, eventData: eventDataProp, isGuest: isGuestProp }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    // Check if user is Guest Logic
    const isRealUser = localStorage.getItem('Joysnap_user');
    const isGuestSession = localStorage.getItem('Joysnap_is_guest') === 'true';
    const isGuest = isGuestProp || (isGuestSession && !isRealUser);

    // Get event data from prop or URL params
    const params = useParams();
    const eventFromState = location.state?.event || {};
    const event = eventDataProp || eventFromState;
    const eventId = params.eventId || event.eventId || event.id;

    // State for comments list
    const [comments, setComments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch comments from API
    useEffect(() => {
        const controller = new AbortController();

        const fetchComments = async () => {
            if (!eventId) {
                setError('Không tìm thấy event ID');
                setIsLoading(false);
                return;
            }

            try {
                const response = await getCommentsByEventId(eventId);
                if (controller.signal.aborted) return;

                // Transform API data to match UI format
                const transformedComments = (response.items || []).map((item, index) => {
                    // Determine type based on media and message
                    let type = 'text';
                    if (item.media && item.message) {
                        type = 'image_text';
                    } else if (item.media && !item.message) {
                        type = 'image';
                    }

                    return {
                        id: `${item.userId}-${index}`, // Generate unique ID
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
                setError('Không thể tải bình luận');
            } finally {
                if (!controller.signal.aborted) setIsLoading(false);
            }
        };

        fetchComments();
        return () => controller.abort();
    }, [eventId]);

    // Updated Comment from Edit
    useEffect(() => {
        if (location.state?.updatedComment) {
            setComments(prev => prev.map(c =>
                c.id === location.state.updatedComment.id ? location.state.updatedComment : c
            ));
        }
    }, [location.state?.updatedComment]);

    // Effect to add new comment from navigation state
    useEffect(() => {
        if (location.state?.newComment) {
            const newComment = {
                ...location.state.newComment,
                // Ensure ID is passed or safely fallback, though logic above guarantees ID
                user: location.state.newComment.user || { name: 'You', avatar: user?.avatar || DEFAULT_AVATAR },
                userId: user?.id, // Attach user ID
                isMine: true // Explicitly mark as mine
            };

            setComments(prev => {
                // Check if comment with this ID already exists to prevent duplicates
                if (prev.some(c => c.id === newComment.id)) {
                    return prev;
                }
                return [newComment, ...prev];
            });
        }
    }, [location.state?.newComment, user]);

    // Auto-open comment detail view if commentId provided from notification
    useEffect(() => {
        const { commentId, fromNotification } = location.state || {};

        if (fromNotification && commentId) {
            // Find comment by ID
            const comment = comments.find(c => c.id === commentId);

            if (comment) {
                // Delay to ensure UI is ready
                setTimeout(() => {
                    setSelectedComment(comment);
                }, 300);
            }
        }
    }, [location.state, comments]); // Add comments to dependency

    // Scroll to top khi component mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Determine if the current user is the host
    const isHost = event.owner || (user?.id && event.creatorId === user.id);

    // LOGIC: Chia mảng comments thành 3 cột để hiển thị dạng Masonry (So le)
    const columns = useMemo(() => {
        const cols = [[], [], []];
        comments.forEach((comment, i) => {
            cols[i % 3].push(comment);
        });
        return cols;
    }, [comments]); // Re-calc when comments change

    // State cho comment được chọn để xem chi tiết
    const [selectedComment, setSelectedComment] = useState(null);

    // Handler khi click vào 1 comment
    const [menuData, setMenuData] = useState(null); // { item, x, y }

    const handleLongPress = (item, coords) => {
        const isMine = item.isMine || (user?.id && item.userId === user?.id);
        // Only allow action if it's my comment
        if (isMine) {
            // Vibrate if mobile
            if (navigator.vibrate) navigator.vibrate(50);
            setMenuData({ item, ...coords });
        }
    };

    const handleDeleteComment = () => {
        if (menuData) {
            setComments(prev => prev.filter(c => c.id !== menuData.item.id));
            setMenuData(null);
            // Simulate Toast
            const toast = document.createElement('div');
            toast.className = 'fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-4 py-2 rounded-full text-sm z-[100] animate-fade-in-up';
            toast.innerText = 'Đã xóa chia sẻ';
            document.body.appendChild(toast);
            setTimeout(() => toast.remove(), 2000);
        }
    };

    const handleEditComment = () => {
        if (menuData) {
            const isGuestUser = isGuest;
            setMenuData(null);
            navigate(isGuestUser ? `/event/${eventId}/share-comment` : `/event/${eventId}/share-emotion`, {
                state: {
                    eventData: event,
                    isHost: false, // Comment editing for normal user/guest
                    editComment: menuData.item
                }
            });
        }
    };

    const handleCommentClick = (item) => {
        // Prevent click if menu is opening or just closed
        if (menuData) {
            setMenuData(null);
            return;
        }
        navigate(`/comment/${item.id}`, { state: { comment: item } });
    };

    // Handle Share Input Click
    const handleShareClick = () => {
        if (isGuest) {
            // Consistent navigation for guests matching GuestEventDetail.jsx
            navigate('/guest/share-comment', { state: { event: { ...event, eventId } } });
        } else {
            // Include isHost flag for the host-specific UI
            // matching EventDetailPage.jsx navigation state naming (eventData)
            navigate(`/event/${eventId}/share-emotion`, {
                state: {
                    eventData: event,
                    isHost: isHost
                }
            });
        }
    };


    return (
        <div className="fixed inset-0 z-[60] bg-white flex flex-col">

            {/* HEADER */}
            <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-4 sm:px-6 pb-4 sm:pb-6 shadow-sm" style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                <button
                    onClick={() => {
                        // Always use Back navigation to avoid history loops
                        onBack ? onBack() : navigate(-1);
                    }}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all shadow-lg"
                >
                    <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 text-gray-900" />
                </button>
                <h1 className="text-base sm:text-lg font-bold text-gray-900">Lời Chia Sẻ</h1>
                <div className="w-10 h-10 sm:w-11 sm:h-11"></div>
            </div>

            {/* BODY: MASONRY GRID 3 COLUMNS or EMPTY STATE */}
            <div className="flex-1 overflow-y-auto px-1 py-4 no-scrollbar">
                {isLoading ? (
                    /* LOADING STATE */
                    <div className="flex flex-col items-center justify-center h-full px-6">
                        <Loader2 className="w-12 h-12 text-[#ff5722] animate-spin mb-4" />
                        <p className="text-gray-400 text-base font-medium text-center">
                            Đang tải bình luận...
                        </p>
                    </div>
                ) : error ? (
                    /* ERROR STATE */
                    <div className="flex flex-col items-center justify-center h-full px-6">
                        <MessageCircle className="w-16 h-16 text-gray-200 mb-4" />
                        <p className="text-red-500 text-base font-medium text-center mb-2">
                            {error}
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-4 py-2 bg-[#ff5722] text-white rounded-full text-sm"
                        >
                            Thử lại
                        </button>
                    </div>
                ) : comments.length === 0 ? (
                    /* EMPTY STATE */
                    <div className="flex flex-col items-center justify-center h-full px-6">
                        <MessageCircle className="w-16 h-16 text-gray-200 mb-4" />
                        <p className="text-gray-400 text-base font-medium text-center">
                            Hãy là người chia sẻ đầu tiên
                        </p>
                    </div>
                ) : (
                    /* MASONRY GRID */
                    <>
                        <div className="flex gap-1.5 items-start" style={{ alignItems: 'start' }}>
                            {/* CỘT 1 */}
                            <div className="flex-1 min-w-0 flex flex-col gap-2">
                                {columns[0].map(comment => <MasonryCard key={comment.id} item={comment} onClick={handleCommentClick} currentUserId={user?.id} isHost={isHost} onLongPress={handleLongPress} />)}
                            </div>
                            {/* CỘT 2 */}
                            <div className="flex-1 min-w-0 flex flex-col gap-2">
                                {columns[1].map(comment => <MasonryCard key={comment.id} item={comment} onClick={handleCommentClick} currentUserId={user?.id} isHost={isHost} onLongPress={handleLongPress} />)}
                            </div>
                            {/* CỘT 3 */}
                            <div className="flex-1 min-w-0 flex flex-col gap-2">
                                {columns[2].map(comment => <MasonryCard key={comment.id} item={comment} onClick={handleCommentClick} currentUserId={user?.id} isHost={isHost} onLongPress={handleLongPress} />)}
                            </div>
                        </div>

                        {/* Spacer dưới cùng để không bị che bởi FooterInput */}
                        <div className="h-28"></div>
                    </>
                )}
            </div>

            {/* Share Emotion Section */}
            <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-4 bg-gradient-to-t from-white via-white/90 to-transparent">
                <button
                    className="w-full flex items-center gap-3 bg-gray-50/80 backdrop-blur-md rounded-xl sm:rounded-2xl px-4 py-3 cursor-text shadow-sm border border-gray-200"
                    onClick={handleShareClick}
                >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 shadow-sm">
                        <img
                            src={isGuest ? DEFAULT_AVATAR : (user?.avatarUrl || user?.avatar || DEFAULT_AVATAR)}
                            alt="User"
                            className="w-full h-full object-cover"
                            onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                        />
                    </div>
                    <span className="flex-1 text-left text-sm sm:text-base text-gray-500 font-medium">
                        {isGuest ? "Hãy gửi lời chia sẻ!" : "Chia sẻ cảm xúc của bạn..."}
                    </span>
                    <div className="flex items-center gap-3">
                        <div className="text-[#ff5722]">
                            <ImageIcon size={24} strokeWidth={2} />
                        </div>
                        <div className="text-[#ff5722]">
                            <FileVideo size={24} strokeWidth={2} />
                        </div>
                        <div className="text-[#ff5722] font-bold text-xs border border-[#ff5722] rounded px-0.5">
                            GIF
                        </div>
                    </div>
                </button>
            </div>

            {/* COMMENT DETAIL VIEW - Lightbox */}
            {selectedComment && (
                <CommentDetailView
                    item={selectedComment}
                    allComments={comments}
                    currentIndex={comments.findIndex(c => c.id === selectedComment.id)}
                    onClose={() => setSelectedComment(null)}
                    onNavigate={(newIndex) => setSelectedComment(comments[newIndex])}
                />
            )}

            {/* EDIT/DELETE MENU POPUP */}
            <AnimatePresence>
                {menuData && (
                    <>
                        <div
                            className="fixed inset-0 z-[70] bg-transparent"
                            onClick={() => setMenuData(null)}
                            onTouchStart={() => setMenuData(null)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 10 }}
                            style={{
                                position: 'fixed',
                                top: Math.min(menuData.y - 80, window.innerHeight - 150), // Position above finger
                                left: Math.min(Math.max(menuData.x - 75, 10), window.innerWidth - 160),
                                zIndex: 80
                            }}
                            className="bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden w-[160px] flex flex-col"
                        >
                            <button
                                onClick={handleEditComment}
                                className="px-4 py-3.5 text-left text-sm font-medium text-gray-600 hover:bg-gray-50 flex items-center gap-3 border-b border-gray-50 active:bg-gray-100"
                            >
                                <Edit className="w-4 h-4 text-gray-600" />
                                Chỉnh sửa
                            </button>
                            <button
                                onClick={handleDeleteComment}
                                className="px-4 py-3.5 text-left text-sm font-medium text-red-600 hover:bg-red-50 flex items-center gap-3 active:bg-red-50"
                            >
                                <Trash2 className="w-4 h-4" />
                                Xóa
                            </button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

        </div>
    );
};

export default EventComments;
