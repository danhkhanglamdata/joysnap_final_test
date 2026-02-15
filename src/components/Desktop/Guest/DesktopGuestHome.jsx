import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ArrowRight, Sparkles, Users, Camera, Share2,
    ChevronRight, Play, Star, Check, X,
    Heart, MapPin, Briefcase, Plane, User, Gift,
    Image as ImageIcon, MessageCircle, Lock, Globe,
    Tag, Calendar, ChevronLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── UNSPLASH HELPERS ─────────────────────────────────────────────────────────
const unsplash = (id, w = 800) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

// ─── DỮ LIỆU MẪU CHO 6 CATEGORY ─────────────────────────────────────────────
const EVENT_TEMPLATES = [
    {
        id: 'family',
        category: 'Gia đình',
        emoji: '👨‍👩‍👧‍👦',
        icon: Heart,
        gradient: 'from-orange-400 via-red-400 to-pink-500',
        gradientBg: 'bg-gradient-to-br from-orange-50 to-red-50',
        borderColor: 'border-orange-200',
        tagBg: 'bg-orange-100',
        tagText: 'text-orange-700',
        title: 'Kỳ nghỉ biển Phú Quốc cùng gia đình',
        subtitle: 'Gia đình Nguyễn • 5 ngày 4 đêm',
        description: 'Những khoảnh khắc đáng nhớ trong chuyến du lịch biển Phú Quốc. Tiếng cười của lũ trẻ, những bữa hải sản tươi ngon và ánh hoàng hôn tuyệt đẹp mãi in đậm trong ký ức mỗi người.',
        participants: 14,
        date: 'Tháng 8, 2025',
        author: 'Ba Hùng',
        coverColor: 'from-orange-400 to-amber-300',
        coverEmoji: '🏖️',
        // Unsplash: tropical beach
        unsplashImage: unsplash('1507525428034-b723cf961d3e'),
        mockComments: [
            { id: 1, type: 'image_text', name: 'Mẹ Lan', initial: 'L', avatarColor: 'bg-orange-400', mediaUrl: unsplash('1519046904884-53103b34b206', 400), content: 'Chuyến đi tuyệt vời nhất từ trước đến giờ! Cảm ơn ba đã lên kế hoạch chu đáo cho cả nhà 💕' },
            { id: 2, type: 'text', name: 'Con Minh', initial: 'M', avatarColor: 'bg-blue-400', content: 'Con thích nhất là lúc mình cùng nhau xây lâu đài cát và bị sóng xóa mất 😂 Nhớ mãi!' },
            { id: 3, type: 'image', name: 'Ba Hùng', initial: 'H', avatarColor: 'bg-green-500', mediaUrl: unsplash('1507525428034-b723cf961d3e', 400) },
            { id: 4, type: 'text', name: 'Bà ngoại', initial: 'B', avatarColor: 'bg-pink-400', content: 'Bà vui lắm khi thấy các con cháu đoàn tụ. Năm sau lại đi nhé! 🌸' },
            { id: 5, type: 'image', name: 'Chú Bình', initial: 'B', avatarColor: 'bg-teal-400', mediaUrl: unsplash('1476673160081-cf065607f449', 400) },
            { id: 6, type: 'image_text', name: 'Dì Thu', initial: 'T', avatarColor: 'bg-yellow-400', mediaUrl: unsplash('1682687982468-4584f7559beb', 400), content: 'Hoàng hôn trên biển đẹp không thể tả được! 🌅' },
            { id: 7, type: 'image', name: 'Chị Hai', initial: 'C', avatarColor: 'bg-rose-400', mediaUrl: unsplash('1501426026826-31c667bdf23d', 400) },
            { id: 8, type: 'image_text', name: 'Cô Ba', initial: 'C', avatarColor: 'bg-violet-400', mediaUrl: unsplash('1484821582734-6c6c9f99a672', 400), content: 'Những bữa hải sản tươi ngon nhất đời! Cả nhà ăn no mê mệt 🦀' },
            { id: 9, type: 'text', name: 'Em Út', initial: 'U', avatarColor: 'bg-sky-400', content: 'Em chưa thấy biển bao giờ mà giờ đã bơi được 😍 Cảm ơn cả nhà!' },
        ],
        wishes: [
            { name: 'Mẹ Lan', initial: 'L', color: 'bg-orange-400', text: 'Chuyến đi tuyệt vời nhất từ trước đến giờ! Cảm ơn ba đã lên kế hoạch chu đáo cho cả nhà 💕' },
            { name: 'Con Minh', initial: 'M', color: 'bg-blue-400', text: 'Con thích nhất là lúc mình cùng nhau xây lâu đài cát và bị sóng xóa mất 😂 Nhớ mãi!' },
            { name: 'Bà ngoại', initial: 'B', color: 'bg-pink-400', text: 'Bà vui lắm khi thấy các con cháu đoàn tụ. Năm sau lại đi nhé! 🌸' },
            { name: 'Chú Bình', initial: 'B', color: 'bg-green-400', text: 'Màn đánh bóng chuyền bãi biển hôm đó siêu đỉnh! Team gia đình bất bại 🏐' },
        ]
    },
    {
        id: 'friends',
        category: 'Bạn bè',
        emoji: '🎂',
        icon: Gift,
        gradient: 'from-pink-400 via-rose-400 to-red-400',
        gradientBg: 'bg-gradient-to-br from-pink-50 to-rose-50',
        borderColor: 'border-pink-200',
        tagBg: 'bg-pink-100',
        tagText: 'text-pink-700',
        title: 'Sinh nhật bất ngờ của Linh 🎉',
        subtitle: 'Nhóm thân lớp 12A3 • 28 lời chúc',
        description: 'Một bữa tiệc bất ngờ được cả nhóm bạn thân lên kế hoạch bí mật suốt 2 tuần. Khoảnh khắc Linh bật khóc khi thấy mọi người hiện ra sẽ không bao giờ bị lãng quên.',
        participants: 28,
        date: 'Tháng 10, 2025',
        author: 'Bảo Châu',
        coverColor: 'from-pink-400 to-rose-300',
        coverEmoji: '🎉',
        // Unsplash: birthday celebration
        unsplashImage: unsplash('1530103862676-de8c9debad1d'),
        mockComments: [
            { id: 1, type: 'image_text', name: 'Bảo Châu', initial: 'C', avatarColor: 'bg-pink-400', mediaUrl: unsplash('1464349153735-7db50ed83c84', 400), content: '11 năm tình bạn! Chúc mày luôn vui nha Linh ơi! 🥳' },
            { id: 2, type: 'text', name: 'Trọng Nghĩa', initial: 'N', avatarColor: 'bg-indigo-400', content: 'Từ hồi lớp 10 đến giờ tao chưa bao giờ thấy mày khóc nhiều đến vậy 😂 Đùa thôi, yêu mày!' },
            { id: 3, type: 'image', name: 'Hương Giang', initial: 'G', avatarColor: 'bg-yellow-400', mediaUrl: unsplash('1527529482837-4698179dc6ce', 400) },
            { id: 4, type: 'text', name: 'Mỹ Linh', initial: 'L', avatarColor: 'bg-rose-400', content: 'Surprise thành công! Mặt Linh lúc bật đèn lên ấy... không quên được 🤣' },
            { id: 5, type: 'image', name: 'Tuấn Kiệt', initial: 'K', avatarColor: 'bg-blue-400', mediaUrl: unsplash('1533777857889-4be7c70b33f7', 400) },
            { id: 6, type: 'image_text', name: 'Ngọc Anh', initial: 'A', avatarColor: 'bg-purple-400', mediaUrl: unsplash('1530103862676-de8c9debad1d', 400), content: 'Cái bánh sinh nhật năm nay ngon hơn hẳn mọi năm 🎂' },
            { id: 7, type: 'image', name: 'Phước Lộc', initial: 'P', avatarColor: 'bg-green-400', mediaUrl: unsplash('1467810563316-b90c04d9ea5b', 400) },
            { id: 8, type: 'image_text', name: 'Diễm My', initial: 'D', avatarColor: 'bg-orange-400', mediaUrl: unsplash('1516450360452-9312f5e86fc7', 400), content: 'Những khoảnh khắc bên nhau thế này mới thật sự đáng nhớ ❤️' },
            { id: 9, type: 'text', name: 'Quang Huy', initial: 'Q', avatarColor: 'bg-teal-400', content: 'Happy birthday Linh! Mong năm nay thật nhiều điều tốt đẹp đến với mày! 🌟' },
        ],
        wishes: [
            { name: 'Bảo Châu', initial: 'C', color: 'bg-pink-400', text: '11 năm tình bạn và mình vẫn còn nhiều chuyện để kể cho nhau nghe. Chúc mày luôn vui nha! 🥳' },
            { name: 'Trọng Nghĩa', initial: 'N', color: 'bg-indigo-400', text: 'Từ hồi lớp 10 đến giờ tao chưa bao giờ thấy mày khóc nhiều đến vậy 😂 Đùa thôi, yêu mày!' },
            { name: 'Hương Giang', initial: 'G', color: 'bg-yellow-400', text: 'Surprise thành công! Mặt mày lúc bật đèn lên ấy... không quên được 🤣' },
        ]
    },
    {
        id: 'work',
        category: 'Công việc',
        emoji: '🏆',
        icon: Briefcase,
        gradient: 'from-blue-400 via-indigo-400 to-violet-500',
        gradientBg: 'bg-gradient-to-br from-blue-50 to-indigo-50',
        borderColor: 'border-blue-200',
        tagBg: 'bg-blue-100',
        tagText: 'text-blue-700',
        title: 'Team Building Quý 4 – 2025 🚀',
        subtitle: 'Công ty ABC Tech • 47 thành viên',
        description: 'Hoạt động team building kết thúc năm của phòng Marketing. Những trò chơi, thử thách và màn trình diễn talent show đã giúp cả team gắn kết hơn bao giờ hết.',
        participants: 47,
        date: 'Tháng 12, 2025',
        author: 'HR Thu Thảo',
        coverColor: 'from-blue-500 to-indigo-400',
        coverEmoji: '🚀',
        // Unsplash: modern office team
        unsplashImage: unsplash('1556761175-5973dc0f32e7'),
        mockComments: [
            { id: 1, type: 'image_text', name: 'Giám đốc Hùng', initial: 'H', avatarColor: 'bg-blue-500', mediaUrl: unsplash('1522071820081-009f0129c71c', 400), content: 'Cảm ơn cả team! Kết quả tăng 40% là thành quả của từng người. Năm mới bứt phá hơn nhé! 🚀' },
            { id: 2, type: 'text', name: 'HR Thu Thảo', initial: 'T', avatarColor: 'bg-teal-400', content: 'Lần đầu tổ chức event cho 50 người mà suôn sẻ là nhờ mọi người hợp tác tuyệt vời!' },
            { id: 3, type: 'image', name: 'Dev Team', initial: 'D', avatarColor: 'bg-violet-400', mediaUrl: unsplash('1552664730-d307ca884978', 400) },
            { id: 4, type: 'text', name: 'Minh Tuấn', initial: 'T', avatarColor: 'bg-indigo-400', content: 'Trò chơi trust fall hôm nay ai cũng sợ mà cuối cùng ai cũng làm được 😂' },
            { id: 5, type: 'image', name: 'Lan Phương', initial: 'L', avatarColor: 'bg-pink-400', mediaUrl: unsplash('1544531585-9847b68c8c86', 400) },
            { id: 6, type: 'image_text', name: 'Marketing Team', initial: 'M', avatarColor: 'bg-orange-400', mediaUrl: unsplash('1573496359142-b8d87734a5a2', 400), content: 'Q4 achievement party! Mọi người nhớ giữ lại năng lượng này cho năm 2026 nhé ⚡' },
            { id: 7, type: 'image', name: 'Sales Lead', initial: 'S', avatarColor: 'bg-green-500', mediaUrl: unsplash('1497366216548-37526070297c', 400) },
            { id: 8, type: 'image_text', name: 'Design Team', initial: 'D', avatarColor: 'bg-rose-400', mediaUrl: unsplash('1516321318423-f06f85e504b3', 400), content: 'Cảm ơn công ty đã tạo cơ hội cho cả team vui như thế này! 🎊' },
            { id: 9, type: 'text', name: 'Quản lý Bảo', initial: 'B', avatarColor: 'bg-amber-500', content: 'Bug-free year 2026! Trân trọng những ai cùng code qua đêm với team 💻✨' },
        ],
        wishes: [
            { name: 'Giám đốc Hùng', initial: 'H', color: 'bg-blue-500', text: 'Cảm ơn cả team! Kết quả tăng 40% là thành quả của từng người. Năm mới bứt phá hơn nhé! 🚀' },
            { name: 'HR Thu Thảo', initial: 'T', color: 'bg-teal-400', text: 'Lần đầu tổ chức event cho 50 người mà suôn sẻ là nhờ mọi người hợp tác tuyệt vời!' },
            { name: 'Dev Team', initial: 'D', color: 'bg-violet-400', text: 'Bug-free year 2026! Trân trọng những ai cùng code qua đêm với team 💻✨' },
        ]
    },
    {
        id: 'travel',
        category: 'Du lịch',
        emoji: '✈️',
        icon: Plane,
        gradient: 'from-teal-400 via-cyan-400 to-sky-500',
        gradientBg: 'bg-gradient-to-br from-teal-50 to-cyan-50',
        borderColor: 'border-teal-200',
        tagBg: 'bg-teal-100',
        tagText: 'text-teal-700',
        title: 'Hành trình Hội An – Đà Nẵng',
        subtitle: '6 người bạn • 5 ngày phượt xe máy',
        description: 'Chuyến phượt bằng xe máy xuyên qua đèo Hải Vân huyền thoại. Buổi sáng café phố cổ Hội An, buổi chiều biển Mỹ Khê, tối thả đèn lồng lung linh dưới trăng.',
        participants: 6,
        date: 'Tháng 9, 2025',
        author: 'Phong Trần',
        coverColor: 'from-teal-400 to-cyan-300',
        coverEmoji: '🌊',
        // Unsplash: Hoi An lanterns
        unsplashImage: unsplash('1559592413-7cec4d0cae2b'),
        mockComments: [
            { id: 1, type: 'image_text', name: 'Phong Trần', initial: 'P', avatarColor: 'bg-teal-400', mediaUrl: unsplash('1559592413-7cec4d0cae2b', 400), content: 'Đèo Hải Vân 6h sáng không ai kêu mệt. Nhớ nhất đoạn dừng xe ngắm biển, không ai nói gì 🌊' },
            { id: 2, type: 'text', name: 'Yến Nhi', initial: 'Y', avatarColor: 'bg-pink-400', content: 'Quán mì Quảng bà cụ Hội An ngon nhất đời! Ai nhớ địa chỉ không ơi???' },
            { id: 3, type: 'image', name: 'Hoàng Long', initial: 'L', avatarColor: 'bg-amber-400', mediaUrl: unsplash('1506905925346-21bda4d32df4', 400) },
            { id: 4, type: 'text', name: 'Minh Khoa', initial: 'K', avatarColor: 'bg-sky-400', content: 'Chuyến tốn tiền sửa xe nhất nhưng cũng vui nhất. Năm sau Sapa không mọi người? 🏔️' },
            { id: 5, type: 'image', name: 'Thanh Tùng', initial: 'T', avatarColor: 'bg-indigo-400', mediaUrl: unsplash('1476514525535-07fb3b4ae5f1', 400) },
            { id: 6, type: 'image_text', name: 'Hải Yến', initial: 'H', avatarColor: 'bg-emerald-400', mediaUrl: unsplash('1583417319070-4a69db38a482', 400), content: 'Thả đèn lồng dưới trăng, khoảnh khắc đó không bao giờ quên được ✨' },
            { id: 7, type: 'image', name: 'Phong Trần', initial: 'P', avatarColor: 'bg-teal-500', mediaUrl: unsplash('1558618666-fcd25c85cd64', 400) },
            { id: 8, type: 'image_text', name: 'Yến Nhi', initial: 'Y', avatarColor: 'bg-rose-400', mediaUrl: unsplash('1559592413-7cec4d0cae2b', 400), content: 'Phố cổ Hội An về đêm đẹp như tranh vẽ 🏮' },
            { id: 9, type: 'text', name: 'Hoàng Long', initial: 'L', avatarColor: 'bg-yellow-500', content: 'Chuyến đi không hoàn hảo nhưng đó là điều làm nó trở nên hoàn hảo. Tình bạn mãi bền! 🤙' },
        ],
        wishes: [
            { name: 'Phong Trần', initial: 'P', color: 'bg-teal-400', text: 'Đèo Hải Vân 6h sáng không ai kêu mệt. Nhớ nhất đoạn dừng xe ngắm biển, không ai nói gì 🌊' },
            { name: 'Yến Nhi', initial: 'Y', color: 'bg-pink-400', text: 'Quán mì Quảng bà cụ Hội An ngon nhất đời! Ai nhớ địa chỉ không ơi???' },
            { name: 'Hoàng Long', initial: 'L', color: 'bg-amber-400', text: 'Chuyến tốn tiền sửa xe nhất nhưng cũng vui nhất. Năm sau Sapa không mọi người? 🏔️' },
        ]
    },
    {
        id: 'individual',
        category: 'Cá nhân',
        emoji: '💝',
        icon: User,
        gradient: 'from-purple-400 via-violet-400 to-fuchsia-500',
        gradientBg: 'bg-gradient-to-br from-purple-50 to-violet-50',
        borderColor: 'border-purple-200',
        tagBg: 'bg-purple-100',
        tagText: 'text-purple-700',
        title: '1 năm yêu thương – Kỷ niệm ngày đặc biệt',
        subtitle: 'Kỷ niệm riêng tư • 12 người thân chúc mừng',
        description: 'Kỷ niệm 1 năm của hai đứa mình. 365 ngày mà mỗi ngày đều có điều gì đó đáng nhớ, dù nhỏ bé hay lớn lao. Cảm ơn vì đã ở đây, ở đây vì nhau.',
        participants: 12,
        date: 'Tháng 11, 2025',
        author: 'An Nhiên',
        coverColor: 'from-purple-400 to-fuchsia-300',
        coverEmoji: '💝',
        // Unsplash: romantic couple
        unsplashImage: unsplash('1529636798458-92182e662485'),
        mockComments: [
            { id: 1, type: 'image_text', name: 'Mẹ', initial: 'M', avatarColor: 'bg-rose-400', mediaUrl: unsplash('1518199266791-5375a83190b7', 400), content: 'Mẹ thấy con gái mẹ hạnh phúc là mẹ vui rồi. Chúc hai đứa mãi như vậy nhé 🌸' },
            { id: 2, type: 'text', name: 'Chị Hai', initial: 'C', avatarColor: 'bg-purple-400', content: 'Nhớ ngày đầu mày kể tao nghe mà mặt đỏ như gấc 😂 Giờ 1 năm rồi nha! Cưng nhau mãi!' },
            { id: 3, type: 'image', name: 'Bạn thân Mia', initial: 'B', avatarColor: 'bg-sky-400', mediaUrl: unsplash('1529636798458-92182e662485', 400) },
            { id: 4, type: 'text', name: 'Ba', initial: 'B', avatarColor: 'bg-indigo-500', content: 'Ba chúc hai con hạnh phúc. Người đàn ông tốt biết trân trọng con gái ba là người đàn ông tốt 💙' },
            { id: 5, type: 'image', name: 'Anh yêu', initial: 'A', avatarColor: 'bg-pink-500', mediaUrl: unsplash('1444723121867-7a241cacace9', 400) },
            { id: 6, type: 'image_text', name: 'Cô giáo cũ', initial: 'C', avatarColor: 'bg-amber-400', mediaUrl: unsplash('1460661419201-fd4cecdf8a8b', 400), content: 'Thầy cô luôn dõi theo và vui vì trò đã tìm được hạnh phúc của mình 🌺' },
            { id: 7, type: 'image', name: 'Bạn Trang', initial: 'T', avatarColor: 'bg-violet-400', mediaUrl: unsplash('1518199266791-5375a83190b7', 400) },
            { id: 8, type: 'image_text', name: 'Anh Hai', initial: 'A', avatarColor: 'bg-teal-400', mediaUrl: unsplash('1529636798458-92182e662485', 400), content: 'Anh thấy em rạng ngời hơn từ ngày có người ấy. Chúc hai đứa bền vững nhé! 💫' },
            { id: 9, type: 'text', name: 'Bạn thân Khoa', initial: 'K', avatarColor: 'bg-green-400', content: '365 ngày tao vẫn cứ là thứ 3 😭 Joke thôi, chúc hai đứa hạnh phúc mãi! 🎉' },
        ],
        wishes: [
            { name: 'Mẹ', initial: 'M', color: 'bg-rose-400', text: 'Mẹ thấy con gái mẹ hạnh phúc là mẹ vui rồi. Chúc hai đứa mãi như vậy nhé 🌸' },
            { name: 'Chị Hai', initial: 'C', color: 'bg-purple-400', text: 'Nhớ ngày đầu mày kể tao nghe mà mặt đỏ như gấc 😂 Giờ 1 năm rồi nha! Cưng nhau mãi!' },
            { name: 'Bạn thân', initial: 'B', color: 'bg-sky-400', text: '365 ngày tao vẫn cứ là thứ 3 😭 Joke thôi, chúc hai đứa hạnh phúc! 🎉' },
        ]
    },
    {
        id: 'other',
        category: 'Sự kiện',
        emoji: '🎓',
        icon: Star,
        gradient: 'from-amber-400 via-yellow-400 to-orange-400',
        gradientBg: 'bg-gradient-to-br from-amber-50 to-yellow-50',
        borderColor: 'border-amber-200',
        tagBg: 'bg-amber-100',
        tagText: 'text-amber-700',
        title: 'Lễ tốt nghiệp – Lớp CNTT K19',
        subtitle: 'Đại học Bách Khoa • 63 thành viên',
        description: 'Bốn năm đại học đã khép lại. Từng đêm thức trắng làm đồ án, từng buổi họp nhóm căng thẳng, từng kỳ thi marathon... Tất cả đều xứng đáng với khoảnh khắc này.',
        participants: 63,
        date: 'Tháng 6, 2025',
        author: 'Lớp CNTT K19',
        coverColor: 'from-amber-400 to-yellow-300',
        coverEmoji: '🎓',
        // Unsplash: graduation ceremony
        unsplashImage: unsplash('1523050854058-8df90110c9f1'),
        mockComments: [
            { id: 1, type: 'image_text', name: 'Thầy Hưng', initial: 'H', avatarColor: 'bg-amber-500', mediaUrl: unsplash('1523050854058-8df90110c9f1', 400), content: 'Chúc mừng cả lớp! Đây không phải kết thúc mà là bắt đầu của hành trình thực sự. Thầy tự hào 🎓' },
            { id: 2, type: 'text', name: 'Thảo Nguyên', initial: 'N', avatarColor: 'bg-green-400', content: '4 năm trước tao còn nghĩ sẽ bỏ học giữa chừng... Giờ nhìn lại thấy mình giỏi phết 😂' },
            { id: 3, type: 'image', name: 'Nhóm lab B4', initial: 'B', avatarColor: 'bg-blue-400', mediaUrl: unsplash('1541339907198-e08756dedf3f', 400) },
            { id: 4, type: 'text', name: 'Minh Trí', initial: 'T', avatarColor: 'bg-violet-400', content: 'Những đêm code đến 3h sáng trong lab B4 sẽ mãi là ký ức đẹp. Gặp lại nhau ngoài kia nhé! 🚀' },
            { id: 5, type: 'image', name: 'Lớp trưởng', initial: 'L', avatarColor: 'bg-orange-400', mediaUrl: unsplash('1627556704302-624286467c65', 400) },
            { id: 6, type: 'image_text', name: 'Cả lớp', initial: 'C', avatarColor: 'bg-rose-400', mediaUrl: unsplash('1523050854058-8df90110c9f1', 400), content: '4 năm đã qua – chúng ta đã làm được rồi! 🥂' },
            { id: 7, type: 'image', name: 'Ba Mẹ Minh', initial: 'B', avatarColor: 'bg-pink-400', mediaUrl: unsplash('1543269865-cbf427effbad', 400) },
            { id: 8, type: 'image_text', name: 'Cô Hằng', initial: 'H', avatarColor: 'bg-teal-400', mediaUrl: unsplash('1541339907198-e08756dedf3f', 400), content: 'Cô chúc các em thành công rực rỡ trong sự nghiệp phía trước 🌟' },
            { id: 9, type: 'text', name: 'Phương Nam', initial: 'N', avatarColor: 'bg-sky-500', content: 'Nhóm mình hứa 5 năm sau gặp lại. Hẹn nhau tại buổi reunion 2030 nhé anh em! 👊' },
        ],
        wishes: [
            { name: 'Thầy Hưng', initial: 'H', color: 'bg-amber-500', text: 'Chúc mừng cả lớp! Đây không phải kết thúc mà là bắt đầu của hành trình thực sự. Thầy tự hào 🎓' },
            { name: 'Thảo Nguyên', initial: 'N', color: 'bg-green-400', text: '4 năm trước tao còn nghĩ sẽ bỏ học giữa chừng... Giờ nhìn lại thấy mình giỏi phết 😂' },
            { name: 'Nhóm lab B4', initial: 'B', color: 'bg-blue-400', text: 'Những đêm code đến 3h sáng trong lab B4 sẽ mãi là ký ức đẹp. Gặp lại nhau ngoài kia nhé! 🚀' },
        ]
    }
];

const STATS = [
    { value: '50K+', label: 'Sự kiện được tạo' },
    { value: '500K+', label: 'Lời chúc & ký ức' },
    { value: '200K+', label: 'Người dùng' },
    { value: '4.9★', label: 'Đánh giá trung bình' },
];

const HOW_IT_WORKS = [
    { step: '01', icon: Camera, title: 'Tạo sự kiện', desc: 'Chọn loại sự kiện, thêm tiêu đề và hình ảnh. Chỉ mất 2 phút.' },
    { step: '02', icon: Share2, title: 'Mời mọi người', desc: 'Chia sẻ link hoặc mã QR. Mọi người tham gia không cần tải app.' },
    { step: '03', icon: Sparkles, title: 'Thu thập ký ức', desc: 'Từng người gửi ảnh, lời chúc. Tất cả hội tụ thành album đẹp mãi.' },
];

// ─── MOCK MASONRY CARD (giống MasonryCard thật nhưng dùng static data) ────────
const MockMasonryCard = ({ item }) => {
    if (item.type === 'image_text') {
        return (
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                <div className="relative w-full" style={{ height: '150px' }}>
                    <img
                        src={item.mediaUrl}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover"
                        onError={e => { e.currentTarget.style.display = 'none'; }}
                    />
                </div>
                <div className="p-3.5">
                    <div className="flex items-center gap-2 mb-2">
                        <div className={`w-6 h-6 rounded-full ${item.avatarColor} flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0`}>
                            {item.initial}
                        </div>
                        <span className="text-xs font-semibold text-gray-700">{item.name}</span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">{item.content}</p>
                </div>
            </div>
        );
    }

    if (item.type === 'image') {
        return (
            <div className="relative rounded-2xl overflow-hidden shadow-sm" style={{ minHeight: '140px' }}>
                <img
                    src={item.mediaUrl}
                    alt=""
                    loading="lazy"
                    className="w-full object-cover"
                    style={{ height: '160px' }}
                    onError={e => { e.currentTarget.parentElement.style.display = 'none'; }}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-3">
                    <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full ${item.avatarColor} flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0`}>
                            {item.initial}
                        </div>
                        <span className="text-xs text-white font-semibold">{item.name}</span>
                    </div>
                </div>
            </div>
        );
    }

    // type === 'text'
    return (
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2.5 mb-3">
                <div className={`w-8 h-8 rounded-full ${item.avatarColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                    {item.initial}
                </div>
                <span className="text-sm font-semibold text-gray-800">{item.name}</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{item.content}</p>
        </div>
    );
};

// ─── FULL-SCREEN TEMPLATE DETAIL (giống DesktopEventDetailPage) ───────────────
const TemplateDetailModal = ({ template, onClose, onSignUp }) => {
    // Lock body scroll khi modal mở
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = ''; };
    }, []);

    if (!template) return null;

    // Phân bổ mock comments vào 3 cột (giống logic DesktopEventDetailPage)
    const columns = [0, 1, 2].map(colIdx =>
        template.mockComments.filter((_, i) => i % 3 === colIdx)
    );

    return (
        <div className="fixed inset-0 z-50 bg-[#faf9f9] overflow-y-auto font-sans text-gray-900">

            {/* ── STICKY TOP NAV (giống breadcrumb DesktopEventDetailPage) ── */}
            <div className="sticky top-0 z-10 bg-[#faf9f9]/95 backdrop-blur-sm border-b border-gray-100 px-4 py-3 flex items-center justify-between">
                <button
                    onClick={onClose}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-xl text-sm font-bold text-gray-600 hover:text-[#ff5722] hover:border-[#ff5722]/40 transition-all shadow-sm active:scale-95"
                >
                    <ChevronLeft className="w-5 h-5" />
                    Quay lại trang chủ
                </button>
                <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400 hidden sm:block">Đây là sự kiện mẫu</span>
                    <button
                        onClick={onClose}
                        className="w-9 h-9 bg-white border border-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-all shadow-sm active:scale-95"
                    >
                        <X className="w-4 h-4 text-gray-500" />
                    </button>
                </div>
            </div>

            {/* ── MAIN CONTENT ── */}
            <main className="w-full max-w-[1200px] mx-auto px-4 pb-16 pt-6">

                {/* 1. INSTAGRAM-STYLE HEADER (giống DesktopEventDetailPage section 1) */}
                <div className="bg-white border border-gray-100 mb-8 shadow-sm rounded-xl overflow-hidden">
                    {/* Cover image */}
                    <div className="relative w-full h-[400px] bg-black">
                        <img
                            src={template.unsplashImage}
                            alt={template.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                    </div>

                    {/* Event info */}
                    <div className="p-8">
                        <div className="mb-6 text-center sm:text-left">
                            <h1 className="text-3xl font-extrabold mb-3 leading-tight text-gray-900">
                                {template.title}
                            </h1>
                            <p className="text-gray-600 text-lg leading-relaxed">{template.description}</p>
                        </div>

                        {/* Meta Info Bar (giống hệt DesktopEventDetailPage) */}
                        <div className="flex flex-wrap items-center gap-x-10 gap-y-5 pt-6 border-t border-gray-100">
                            <div className="flex items-center gap-2.5">
                                <Calendar className="w-5 h-5 text-gray-400" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-tight">Thời Gian</span>
                                    <span className="text-sm font-bold text-gray-900 leading-tight">{template.date}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <User className="w-5 h-5 text-gray-400" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-tight">Đăng bởi</span>
                                    <span className="text-sm font-bold text-gray-900 leading-tight">{template.author}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Globe className="w-5 h-5 text-gray-400" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-tight">Quyền riêng tư</span>
                                    <span className="text-sm font-bold text-gray-900 leading-tight">Công khai</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Tag className="w-5 h-5 text-gray-400" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-tight">Thể loại</span>
                                    <span className="text-sm font-bold text-gray-900 leading-tight">{template.category}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Users className="w-5 h-5 text-gray-400" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-tight">Tham gia</span>
                                    <span className="text-sm font-bold text-gray-900 leading-tight">{template.participants} người</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <MessageCircle className="w-5 h-5 text-gray-400" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-tight">Bình luận</span>
                                    <span className="text-sm font-bold text-gray-900 leading-tight">{template.mockComments.length} lượt</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. GUEST CTA TRIGGER (thay DesktopCommentTrigger cho khách) */}
                <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center justify-between shadow-sm mb-8 gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                            <User className="w-5 h-5 text-gray-400" />
                        </div>
                        <div className="min-w-0">
                            <p className="font-bold text-gray-900 text-sm">Gửi ký ức của bạn</p>
                            <p className="text-xs text-gray-400 truncate">Đăng ký miễn phí để chia sẻ ảnh và lời chúc</p>
                        </div>
                    </div>
                    <button
                        onClick={onSignUp}
                        className="flex-shrink-0 px-5 py-2.5 bg-[#ff5722] text-white rounded-xl font-bold text-sm hover:bg-[#f4511e] transition-all shadow-lg shadow-orange-500/25 active:scale-95"
                    >
                        Tham gia ngay
                    </button>
                </div>

                {/* 3. MASONRY 3 CỘT (giống hệt DesktopEventDetailPage section 3) */}
                <div className="flex gap-4 items-start">
                    {columns.map((col, colIndex) => (
                        <div key={colIndex} className="flex flex-col gap-4 flex-1 min-w-0">
                            {col.map((item) => (
                                <MockMasonryCard key={item.id} item={item} />
                            ))}
                        </div>
                    ))}
                </div>

                {/* 4. SIGN-UP NUDGE CUỐI TRANG */}
                <div className="mt-14 text-center bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100 rounded-3xl p-10">
                    <div className="text-4xl mb-4">✨</div>
                    <p className="text-2xl font-black text-gray-900 mb-2">
                        Còn {template.participants - template.mockComments.length} ký ức nữa đang chờ bạn
                    </p>
                    <p className="text-gray-500 mb-8 max-w-md mx-auto">
                        Tạo sự kiện của riêng bạn, mời mọi người scan QR và cùng nhau lưu giữ khoảnh khắc.
                    </p>
                    <button
                        onClick={onSignUp}
                        className="inline-flex items-center gap-2.5 bg-[#ff5722] text-white px-8 py-3.5 rounded-2xl font-bold text-base hover:bg-[#f4511e] transition-all shadow-xl shadow-orange-500/30 active:scale-[0.98]"
                    >
                        <Sparkles className="w-5 h-5" />
                        Tạo sự kiện của tôi – Miễn phí
                        <ArrowRight className="w-5 h-5" />
                    </button>
                    <p className="text-xs text-gray-400 mt-3">Không cần thẻ tín dụng · Tạo trong 2 phút · Không cần tải app</p>
                </div>
            </main>
        </div>
    );
};

// ─── MAIN LANDING PAGE ────────────────────────────────────────────────────────
const DesktopGuestHome = () => {
    const navigate = useNavigate();
    const [selectedTemplate, setSelectedTemplate] = useState(null);

    return (
        <div className="font-sans text-gray-900 overflow-x-hidden">

            {/* ══════════════ HERO SECTION ══════════════ */}
            <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#faf9f9]">
                {/* Background decoration */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-orange-200/40 to-red-200/30 blur-3xl" />
                    <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-amber-200/30 to-orange-100/40 blur-2xl" />
                </div>

                <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full py-20">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* LEFT: Copy */}
                        <div>
                            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold px-4 py-2 rounded-full mb-6">
                                <Sparkles className="w-3.5 h-3.5" />
                                Lưu giữ khoảnh khắc cá nhân
                            </div>

                            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-[1.1] mb-8">
                                Lưu lại <br />
                                <span className="text-[#ff5722]">tất cả</span> kỷ niệm
                            </h1>

                            <p className="text-xl text-gray-500 leading-relaxed mb-10 max-w-lg">
                                Không cần là nhiếp ảnh gia, chỉ cần quét mã QR.
                                Mọi người cùng nhau xây dựng album ký ức sống động và trọn vẹn nhất.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 mb-10">
                                <button
                                    onClick={() => navigate('/register/1')}
                                    className="flex items-center justify-center gap-2.5 bg-[#ff5722] hover:bg-[#f4511e] text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all shadow-xl shadow-orange-500/30 hover:shadow-orange-500/40 active:scale-[0.98]"
                                >
                                    Bắt đầu ngay – Miễn phí
                                </button>
                                <button
                                    onClick={() => navigate('/login')}
                                    className="flex items-center justify-center gap-2 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 px-10 py-5 rounded-2xl font-bold text-xl transition-all hover:bg-gray-50"
                                >
                                    Đăng nhập
                                </button>
                            </div>

                            <div className="flex items-center gap-6 text-sm text-gray-400">
                                <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-green-500" /> Miễn phí</span>
                                <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-green-500" /> Không cần tải app</span>
                                <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-green-500" /> Quét QR là dùng</span>
                            </div>
                        </div>

                        {/* RIGHT: Preview Card mockup */}
                        <div className="relative">
                            {/* Main event card */}
                            <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                                {/* Cover image */}
                                <div className="h-52 bg-gradient-to-br from-orange-400 to-amber-300 flex items-center justify-center relative overflow-hidden">
                                    <span className="text-8xl opacity-20 select-none absolute">🏖️</span>
                                    <div className="relative z-10 text-center text-white px-6">
                                        <p className="text-xs font-semibold bg-white/20 rounded-full px-3 py-1 inline-block mb-2">👨‍👩‍👧‍👦 Gia đình</p>
                                        <h3 className="text-xl font-black">Kỳ nghỉ biển Phú Quốc</h3>
                                        <p className="text-white/70 text-sm mt-1">14 thành viên · 5 ngày</p>
                                    </div>
                                </div>

                                {/* Comment cards preview */}
                                <div className="p-5 grid grid-cols-2 gap-3">
                                    {[
                                        { text: 'Chuyến đi tuyệt vời nhất từ trước đến giờ! 💕', name: 'Mẹ Lan', color: 'bg-orange-100' },
                                        { text: 'Con thích lúc mình xây lâu đài cát 😂 Nhớ mãi!', name: 'Con Minh', color: 'bg-blue-100' },
                                        { text: 'Bà vui lắm khi các con cháu đoàn tụ. Năm sau đi!', name: 'Bà ngoại', color: 'bg-pink-100' },
                                        { text: 'Team gia đình bất bại trên sân bóng chuyền 🏐', name: 'Chú Bình', color: 'bg-green-100' },
                                    ].map((card, i) => (
                                        <div key={i} className={`${card.color} rounded-2xl p-3`}>
                                            <p className="text-xs text-gray-700 leading-relaxed">{card.text}</p>
                                            <p className="text-xs font-semibold text-gray-500 mt-2">{card.name}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Floating notification */}
                            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl border border-gray-100 px-4 py-3 flex items-center gap-3 min-w-[200px]">
                                <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <Sparkles className="w-4 h-4 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-800">Mẹ Lan vừa gửi ảnh</p>
                                    <p className="text-xs text-gray-400">2 giây trước</p>
                                </div>
                            </div>

                            {/* Floating QR badge */}
                            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl border border-gray-100 px-4 py-3">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-[#ff5722] rounded-lg flex items-center justify-center">
                                        <Share2 className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-800">Chia sẻ dễ dàng</p>
                                        <p className="text-xs text-gray-400">QR · Link · Mã riêng</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>



            {/* ══════════════ EVENT TEMPLATES SHOWCASE ══════════════ */}
            <section className="py-24 bg-[#faf9f9]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="mb-16">
                        <h2 className="text-4xl font-black text-gray-900 mb-4">Khám phá các khoảnh khắc</h2>
                        <p className="text-gray-500 text-lg">Xem cách mọi người đang sử dụng Joysnap để lưu giữ kỷ niệm</p>
                    </div>

                    {/* ── GRID CARDS KIỂU MOBILE EVENTCARD ── */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {EVENT_TEMPLATES.map((template) => (
                            <button
                                key={template.id}
                                onClick={() => setSelectedTemplate(template)}
                                className="group text-left rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-[#1c1c1e] active:scale-[0.98] focus:outline-none flex flex-col"
                            >
                                {/* ── COVER IMAGE ── */}
                                <div className="relative w-full overflow-hidden" style={{ height: '180px' }}>
                                    <img
                                        src={template.unsplashImage}
                                        alt={template.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                                    <div className="absolute top-3 left-3">
                                        <span className="text-[10px] font-black bg-black/40 backdrop-blur-sm text-white rounded-full px-3 py-1 uppercase tracking-wider">
                                            {template.emoji} {template.category}
                                        </span>
                                    </div>
                                </div>

                                {/* ── CARD BODY ── */}
                                <div className="px-5 py-4 flex-1 flex flex-col">
                                    <h3 className="font-bold text-white text-lg leading-snug line-clamp-2 mb-3 italic">
                                        {template.title}
                                    </h3>

                                    <div className="flex items-center gap-3 text-[10px] text-gray-400 mb-4 font-bold uppercase tracking-widest flex-wrap">
                                        <span className="flex items-center gap-1.5 text-gray-300">
                                            <User className="w-3.5 h-3.5" /> {template.author}
                                        </span>
                                        <span className="flex items-center gap-1.5 text-gray-300">
                                            <Globe className="w-3.5 h-3.5" /> Công Khai
                                        </span>
                                    </div>

                                    <div className="mt-auto flex items-center justify-between">
                                        <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                                            +{template.participants} người tham gia
                                        </span>
                                        <div className="px-3 py-1.5 rounded-full bg-[#ff5722] text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-orange-500/30 group-hover:bg-[#f4511e] transition-colors">
                                            <MessageCircle className="w-3.5 h-3.5" fill="currentColor" /> {template.mockComments.length}
                                        </div>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════ DETAIL OVERLAY ══════════════ */}
            <AnimatePresence>
                {selectedTemplate && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="fixed inset-0 z-[100]"
                    >
                        <TemplateDetailModal
                            template={selectedTemplate}
                            onClose={() => setSelectedTemplate(null)}
                            onSignUp={() => {
                                setSelectedTemplate(null);
                                navigate('/register/1');
                            }}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ══════════════ FINAL CTA ══════════════ */}
            <section className="py-24 bg-gradient-to-br from-[#ff5722] to-orange-500 text-center text-white px-6">
                <div className="max-w-3xl mx-auto">
                    <Sparkles className="w-12 h-12 mx-auto mb-6 text-orange-200" />
                    <h2 className="text-4xl font-black mb-6">Bắt đầu lưu giữ ký ức ngay hôm nay</h2>
                    <p className="text-xl text-orange-100 mb-10">Miễn phí · Không cần tải app · Quét QR là dùng</p>
                    <button
                        onClick={() => navigate('/register/1')}
                        className="px-10 py-5 bg-white text-[#ff5722] rounded-2xl font-black text-xl shadow-2xl shadow-black/10 hover:scale-105 active:scale-95 transition-all"
                    >
                        Tạo sự kiện miễn phí
                    </button>
                </div>
            </section>

            <footer className="py-12 bg-[#faf9f9] text-center border-t border-gray-100">
                <img src="/Chu logo.png" className="h-10 mx-auto mb-4 grayscale opacity-30" alt="Logo" />
                <p className="text-gray-400 text-sm italic font-medium">&copy; 2026 Joysnap. Made for your precious moments.</p>
            </footer>
        </div>
    );
};

export default DesktopGuestHome;
