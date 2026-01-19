import React, { useMemo } from 'react';
import { ChevronLeft, Image as ImageIcon, FileVideo, Play, MessageCircle, Heart, MoreHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * MOCK DATA - Dữ liệu giả lập
 * ------------------------------------------------------------------
 * BACKEND NOTE (Lưu ý cho Backend):
 * - API Endpoint: GET /api/v1/events/:eventId/comments
 * - Pagination: Sử dụng cursor-based hoặc page-based (page=1, limit=20)
 * - Sorting: Mặc định sắp xếp theo thời gian mới nhất (created_at DESC)
 * 
 * Data Model Structure (Cấu trúc dữ liệu trả về):
 * {
 *   id: string,
 *   type: 'text' | 'image' | 'video' | 'gif',
 *   content: string (nội dung text, có thể null nếu chỉ đăng ảnh/video),
 *   mediaUrl: string (link ảnh/video/gif),
 *   thumbnailUrl: string (nếu là video, cần thumbnail),
 *   user: {
 *     id: string,
 *     name: string,
 *     avatar: string
 *   },
 *   createdAt: string/timestamp
 * }
 */
const MOCK_COMMENTS = [
    {
        id: 1,
        type: 'image_text',
        content: 'Rất đẹp, tôi rất thích! very good. Tôi sẽ tham gia.',
        mediaUrl: 'https://images.unsplash.com/photo-1552674605-4695272eb967?auto=format&fit=crop&q=80&w=600',
        user: { name: 'Misapprehend...', avatar: 'https://i.pravatar.cc/150?img=1' }
    },
    {
        id: 2,
        type: 'image',
        content: null,
        mediaUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600',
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
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-womans-feet-splashing-in-the-pool-1261-large.mp4', // Link video sample
        thumbnailUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=600',
        user: { name: 'Music Lover', avatar: 'https://i.pravatar.cc/150?img=4' }
    },
    {
        id: 5,
        type: 'image_text',
        content: 'Team mình đã sẵn sàng! 🏃‍♂️',
        mediaUrl: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&q=80&w=600',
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
        mediaUrl: 'https://images.unsplash.com/photo-1514525253440-b393452e8d03?auto=format&fit=crop&q=80&w=600',
        user: { name: 'Fan Girl', avatar: 'https://i.pravatar.cc/150?img=7' }
    },
    {
        id: 8,
        type: 'image',
        content: null,
        mediaUrl: 'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?auto=format&fit=crop&q=80&w=600',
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
        thumbnailUrl: 'https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&q=80&w=600',
        user: { name: 'Party Boy', avatar: 'https://i.pravatar.cc/150?img=10' }
    },
    {
        id: 11,
        type: 'image_text',
        content: 'Hoàng hôn hôm nay đẹp quá.',
        mediaUrl: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9d869?auto=format&fit=crop&q=80&w=600',
        user: { name: 'Sunset Hunter', avatar: 'https://i.pravatar.cc/150?img=11' }
    },
    {
        id: 12,
        type: 'text',
        content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
        user: { name: 'Lorem Master', avatar: 'https://i.pravatar.cc/150?img=12' }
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
const MasonryCard = ({ item }) => {
    // BACKEND: Xử lý click play video hoặc zoom ảnh ở đây
    const hasMedia = item.type.includes('image') || item.type.includes('video');
    const isVideo = item.type.includes('video');

    return (
        <div className="mb-3 break-inside-avoid">
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col">

                {/* 1. SECTION: MEDIA (Ảnh/Video) */}
                {hasMedia && (
                    <div className="relative w-full overflow-hidden">
                        {/* BACKEND: Dùng mediaUrl từ API */}
                        <img
                            src={isVideo ? item.thumbnailUrl : item.mediaUrl}
                            alt="Media content"
                            className="w-full h-auto object-cover block"
                            loading="lazy"
                        />

                        {/* Overlay cho Video */}
                        {isVideo && (
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                <div className="w-8 h-8 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center">
                                    <Play size={14} className="text-white ml-0.5" fill="currentColor" />
                                </div>
                                <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-black/50 rounded text-[10px] text-white font-medium">
                                    VIDEO
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* 2. SECTION: CONTENT (Nội dung Text + User Info) */}
                {/* Nếu chỉ có ảnh/video mà không có text (content=null) thì padding sẽ nhỏ hơn chút để user name hiện lên */}
                <div className={`flex flex-col ${item.content ? 'p-3' : 'p-2'}`}>

                    {/* Text Content */}
                    {item.content && (
                        <p className="text-sm text-gray-800 font-normal leading-snug mb-2 line-clamp-4">
                            {item.content}
                        </p>
                    )}

                    {/* User Info & Time (Mini Footer) */}
                    <div className="flex items-center justify-between mt-auto pt-1">
                        <div className="flex items-center gap-1.5 overflow-hidden">
                            {/* BACKEND: Avatar user */}
                            <img
                                src={item.user.avatar}
                                alt={item.user.name}
                                className="w-4 h-4 rounded-full bg-gray-200 flex-shrink-0"
                            />
                            {/* BACKEND: Tên user - Cắt ngắn bớt nếu dài */}
                            <span className="text-[10px] text-gray-500 font-medium truncate max-w-[80px]">
                                {item.user.name}
                            </span>
                        </div>

                        {/* Nút Like nhỏ (Optional Feature) */}
                        {/* <button className="text-gray-400 hover:text-red-500">
                             <Heart size={10} />
                        </button> */}
                    </div>
                </div>

            </div>
        </div>
    );
};

const EventComments = ({ onBack }) => {
    // LOGIC: Chia mảng comments thành 3 cột để hiển thị dạng Masonry (So le)
    // Cột 1: index 0, 3, 6...
    // Cột 2: index 1, 4, 7...
    // Cột 3: index 2, 5, 8...
    const columns = useMemo(() => {
        const cols = [[], [], []];
        MOCK_COMMENTS.forEach((comment, i) => {
            cols[i % 3].push(comment);
        });
        return cols;
    }, []);

    return (
        <div className="fixed inset-0 z-[60] bg-[#faf9f9] flex flex-col">

            {/* HEADER */}
            <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-md px-4 py-3 flex items-center justify-between shadow-sm">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors"
                >
                    <ChevronLeft className="text-gray-600" size={24} />
                </button>
                <h1 className="text-lg font-bold text-gray-800">Lời Chia Sẻ (18)</h1>
                <div className="w-10 h-10"></div> {/* Spacer để cân đối title */}
            </div>

            {/* BODY: MASONRY GRID 3 COLUMNS */}
            <div className="flex-1 overflow-y-auto px-2 py-4 no-scrollbar">
                <div className="flex gap-2 items-start" style={{ alignItems: 'start' }}>
                    {/* CỘT 1 */}
                    <div className="flex-1 flex flex-col gap-0">
                        {columns[0].map(comment => <MasonryCard key={comment.id} item={comment} />)}
                    </div>
                    {/* CỘT 2 */}
                    <div className="flex-1 flex flex-col gap-0">
                        {columns[1].map(comment => <MasonryCard key={comment.id} item={comment} />)}
                    </div>
                    {/* CỘT 3 */}
                    <div className="flex-1 flex flex-col gap-0">
                        {columns[2].map(comment => <MasonryCard key={comment.id} item={comment} />)}
                    </div>
                </div>

                {/* Spacer dưới cùng để không bị che bởi FooterInput */}
                <div className="h-24"></div>
            </div>

            {/* FOOTER: INPUT (SHARE COMPONENT) */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 z-50 pb-8 sm:pb-8">
                <button
                    className="w-full flex items-center gap-3 bg-gray-100 rounded-xl sm:rounded-2xl px-4 py-3 cursor-text hover:bg-gray-50 transition-colors"
                    onClick={() => console.log('Open Keyboard')}
                >
                    {/* BACKEND: Avatar của User đang đăng nhập (Current User) */}
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-gray-300 flex-shrink-0 shadow-sm border border-white">
                        <img src="https://i.pravatar.cc/150?img=8" alt="Current User" className="w-full h-full object-cover" />
                    </div>

                    <span className="flex-1 text-left text-sm sm:text-base text-gray-500 font-medium">
                        Hãy gửi lời chia sẻ!
                    </span>

                    <div className="flex items-center gap-3">
                        <div className="text-[#ff5722]">
                            <ImageIcon size={24} strokeWidth={2} />
                        </div>
                        <div className="text-[#ff5722]">
                            <FileVideo size={24} strokeWidth={2} />
                        </div>
                    </div>
                </button>
            </div>

        </div>
    );
};

export default EventComments;
