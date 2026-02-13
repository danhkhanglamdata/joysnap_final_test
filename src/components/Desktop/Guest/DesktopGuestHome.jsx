import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ArrowRight, Sparkles, Users, Camera, Share2,
    ChevronRight, Play, Star, Check, X,
    Heart, MapPin, Briefcase, Plane, User, Gift,
    Image as ImageIcon, MessageCircle, Lock, Globe
} from 'lucide-react';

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
        coverColor: 'from-orange-400 to-amber-300',
        coverEmoji: '🏖️',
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
        coverColor: 'from-pink-400 to-rose-300',
        coverEmoji: '🎉',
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
        coverColor: 'from-blue-500 to-indigo-400',
        coverEmoji: '🚀',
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
        coverColor: 'from-teal-400 to-cyan-300',
        coverEmoji: '🌊',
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
        coverColor: 'from-purple-400 to-fuchsia-300',
        coverEmoji: '💝',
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
        coverColor: 'from-amber-400 to-yellow-300',
        coverEmoji: '🎓',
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

// ─── TEMPLATE DETAIL MODAL ────────────────────────────────────────────────────
const TemplateModal = ({ template, onClose, onSignUp }) => {
    if (!template) return null;
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

            {/* Modal */}
            <div
                className="relative bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                {/* Header / Cover */}
                <div className={`relative h-56 bg-gradient-to-br ${template.coverColor} flex items-center justify-center overflow-hidden flex-shrink-0`}>
                    <span className="text-9xl opacity-30 select-none">{template.coverEmoji}</span>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm mb-3 ${template.tagText}`}
                            style={{ backgroundColor: 'rgba(255,255,255,0.25)', color: 'white' }}>
                            {template.emoji} {template.category}
                        </span>
                        <h2 className="text-2xl font-black text-white drop-shadow-md leading-tight">{template.title}</h2>
                        <p className="text-white/80 text-sm mt-2">{template.subtitle}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-9 h-9 bg-black/30 hover:bg-black/50 rounded-full flex items-center justify-center transition-all"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>
                </div>

                {/* Scrollable content */}
                <div className="flex-1 overflow-y-auto">
                    {/* Event meta */}
                    <div className="px-8 py-5 border-b border-gray-100">
                        <div className="flex items-center gap-6 text-sm text-gray-500">
                            <span className="flex items-center gap-1.5">
                                <Users className="w-4 h-4" />
                                {template.participants} người tham gia
                            </span>
                            <span className="flex items-center gap-1.5">
                                <MessageCircle className="w-4 h-4" />
                                {template.wishes.length} lời chúc
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Globe className="w-4 h-4" />
                                Công khai
                            </span>
                        </div>
                        <p className="mt-3 text-gray-600 text-sm leading-relaxed">{template.description}</p>
                    </div>

                    {/* Wishes / Comments */}
                    <div className="px-8 py-5">
                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                            Lời chúc & ký ức từ mọi người
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                            {template.wishes.map((wish, i) => (
                                <div
                                    key={i}
                                    className={`${template.gradientBg} ${template.borderColor} border rounded-2xl p-4`}
                                >
                                    <div className="flex items-center gap-2.5 mb-2.5">
                                        <div className={`w-8 h-8 rounded-full ${wish.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                                            {wish.initial}
                                        </div>
                                        <span className="text-sm font-semibold text-gray-800">{wish.name}</span>
                                    </div>
                                    <p className="text-sm text-gray-600 leading-relaxed">{wish.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Placeholder more cards */}
                    <div className="px-8 pb-4">
                        <div className="flex items-center gap-3">
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="flex-1 h-20 rounded-2xl bg-gray-100 animate-pulse" />
                            ))}
                        </div>
                        <p className="text-center text-xs text-gray-400 mt-2">+ {template.participants - template.wishes.length} ký ức khác đang chờ bạn...</p>
                    </div>
                </div>

                {/* Footer CTA */}
                <div className="px-8 py-5 border-t border-gray-100 bg-gray-50/50 flex-shrink-0">
                    <button
                        onClick={onSignUp}
                        className="w-full py-3.5 bg-gradient-to-r from-[#ff5722] to-[#f4511e] text-white font-bold text-base rounded-2xl hover:shadow-lg hover:shadow-orange-500/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                        <Sparkles className="w-5 h-5" />
                        Tạo sự kiện tương tự – Miễn phí
                        <ArrowRight className="w-5 h-5" />
                    </button>
                    <p className="text-center text-xs text-gray-400 mt-2">Không cần thẻ tín dụng · Tạo trong 2 phút</p>
                </div>
            </div>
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
                                Nền tảng lưu giữ khoảnh khắc #1
                            </div>

                            <h1 className="text-5xl lg:text-6xl font-black text-gray-900 leading-[1.1] mb-6">
                                Mọi kỷ niệm{' '}
                                <span className="relative">
                                    <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-[#ff5722] to-[#f97316]">
                                        đều xứng đáng
                                    </span>
                                    <span className="absolute -bottom-1 left-0 right-0 h-3 bg-orange-200/50 rounded-full -z-0" />
                                </span>
                                {' '}được lưu lại
                            </h1>

                            <p className="text-xl text-gray-500 leading-relaxed mb-10 max-w-lg">
                                Tạo sự kiện, mời mọi người chia sẻ ảnh và lời chúc.
                                Tất cả hội tụ thành một album ký ức đẹp – mãi mãi.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 mb-10">
                                <button
                                    onClick={() => navigate('/register/1')}
                                    className="flex items-center justify-center gap-2.5 bg-[#ff5722] hover:bg-[#f4511e] text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-orange-500/30 hover:shadow-orange-500/40 active:scale-[0.98]"
                                >
                                    <Sparkles className="w-5 h-5" />
                                    Bắt đầu miễn phí
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => navigate('/login')}
                                    className="flex items-center justify-center gap-2 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 px-8 py-4 rounded-2xl font-bold text-lg transition-all hover:bg-gray-50"
                                >
                                    Đăng nhập
                                </button>
                            </div>

                            <div className="flex items-center gap-3 text-sm text-gray-400">
                                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                                <span>Miễn phí hoàn toàn</span>
                                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                                <span>Không cần tải app</span>
                                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                                <span>Tạo trong 2 phút</span>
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

            {/* ══════════════ STATS BAR ══════════════ */}
            <section className="bg-[#ff5722] py-10">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {STATS.map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                                <div className="text-orange-200 text-sm font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════ HOW IT WORKS ══════════════ */}
            <section className="py-24 bg-white">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-xs font-bold tracking-widest text-[#ff5722] uppercase mb-3 block">Đơn giản & nhanh chóng</span>
                        <h2 className="text-4xl font-black text-gray-900">Chỉ 3 bước là xong</h2>
                        <p className="text-gray-500 mt-3 text-lg max-w-xl mx-auto">Không cần kỹ thuật, không cần tải app. Ai cũng làm được.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 relative">
                        {/* Connector line */}
                        <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-orange-200 via-[#ff5722]/30 to-orange-200" />

                        {HOW_IT_WORKS.map((step, i) => (
                            <div key={i} className="relative text-center group">
                                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-orange-50 to-amber-50 border-2 border-orange-100 rounded-3xl flex items-center justify-center group-hover:border-[#ff5722]/40 transition-all shadow-sm">
                                    <step.icon className="w-10 h-10 text-[#ff5722]" />
                                </div>
                                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-7 h-7 bg-[#ff5722] rounded-full flex items-center justify-center -ml-10">
                                    <span className="text-white text-xs font-black">{i + 1}</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                                <p className="text-gray-500 leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════ EVENT TEMPLATES SHOWCASE ══════════════ */}
            <section className="py-24 bg-[#faf9f9]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-xs font-bold tracking-widest text-[#ff5722] uppercase mb-3 block">Dành cho mọi dịp</span>
                        <h2 className="text-4xl font-black text-gray-900">6 loại sự kiện phổ biến</h2>
                        <p className="text-gray-500 mt-3 text-lg max-w-xl mx-auto">
                            Từ sinh nhật, kỳ nghỉ gia đình đến team building công ty – Joysnap có tất cả.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {EVENT_TEMPLATES.map((template) => (
                            <button
                                key={template.id}
                                onClick={() => setSelectedTemplate(template)}
                                className="group text-left bg-white rounded-3xl border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                            >
                                {/* Card cover */}
                                <div className={`relative h-44 bg-gradient-to-br ${template.coverColor} flex items-end p-5 overflow-hidden`}>
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-7xl opacity-20 select-none group-hover:opacity-30 transition-opacity">
                                        {template.coverEmoji}
                                    </span>
                                    <div className="relative z-10">
                                        <span className="text-xs font-bold bg-white/25 text-white rounded-full px-3 py-1 backdrop-blur-sm">
                                            {template.emoji} {template.category}
                                        </span>
                                    </div>
                                    {/* Hover overlay */}
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all flex items-center justify-center">
                                        <div className="opacity-0 group-hover:opacity-100 transition-all bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 text-sm font-bold text-gray-800 shadow-lg">
                                            <Play className="w-4 h-4 text-[#ff5722]" fill="currentColor" />
                                            Xem mẫu
                                        </div>
                                    </div>
                                </div>

                                {/* Card body */}
                                <div className="p-5">
                                    <h3 className="font-bold text-gray-900 text-base leading-snug mb-2 group-hover:text-[#ff5722] transition-colors line-clamp-2">
                                        {template.title}
                                    </h3>
                                    <p className="text-xs text-gray-400 mb-4">{template.subtitle}</p>

                                    {/* Mini wish previews */}
                                    <div className="space-y-2">
                                        {template.wishes.slice(0, 2).map((wish, i) => (
                                            <div key={i} className="flex items-start gap-2">
                                                <div className={`w-5 h-5 rounded-full ${wish.color} flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0 mt-0.5`}>
                                                    {wish.initial}
                                                </div>
                                                <p className="text-xs text-gray-500 line-clamp-1">{wish.text}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Footer */}
                                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                                        <div className="flex items-center gap-1 text-xs text-gray-400">
                                            <Users className="w-3.5 h-3.5" />
                                            {template.participants} người
                                        </div>
                                        <span className="text-xs font-bold text-[#ff5722] flex items-center gap-1">
                                            Xem chi tiết <ChevronRight className="w-3.5 h-3.5" />
                                        </span>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════ FEATURES ══════════════ */}
            <section className="py-24 bg-white">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-xs font-bold tracking-widest text-[#ff5722] uppercase mb-3 block">Tại sao chọn Joysnap?</span>
                            <h2 className="text-4xl font-black text-gray-900 mb-8 leading-tight">
                                Nơi mọi khoảnh khắc được trân trọng
                            </h2>

                            <div className="space-y-6">
                                {[
                                    { icon: ImageIcon, title: 'Ảnh & Video chất lượng cao', desc: 'Lưu trữ ảnh gốc không nén. Xem lại sắc nét như ngày đầu dù bao năm sau.' },
                                    { icon: Lock, title: 'Sự kiện riêng tư', desc: 'Tạo sự kiện riêng với mã truy cập. Chỉ người được mời mới có thể xem và chia sẻ.' },
                                    { icon: Share2, title: 'Chia sẻ bằng QR Code', desc: 'Mỗi sự kiện có mã QR riêng. Scan là vào ngay, không cần đăng ký tài khoản.' },
                                    { icon: MessageCircle, title: 'Lời chúc từ trái tim', desc: 'Mọi người gửi ảnh kèm lời chúc. Tất cả hiện thành mosaic đẹp mắt, cảm động.' },
                                ].map((feat, i) => (
                                    <div key={i} className="flex items-start gap-4">
                                        <div className="w-11 h-11 bg-orange-50 border border-orange-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                                            <feat.icon className="w-5 h-5 text-[#ff5722]" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 mb-1">{feat.title}</h4>
                                            <p className="text-gray-500 text-sm leading-relaxed">{feat.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Visual mockup */}
                        <div className="relative">
                            <div className="bg-gradient-to-br from-[#ff5722]/5 to-amber-50 rounded-3xl p-8 border border-orange-100">
                                {/* Share options card */}
                                <div className="bg-white rounded-2xl shadow-lg p-5 mb-4 border border-gray-100">
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Chia sẻ sự kiện</p>
                                    <div className="space-y-3">
                                        {[
                                            { icon: Share2, label: 'Sao chép link', color: 'bg-blue-50 text-blue-600' },
                                            { icon: Lock, label: 'Mã truy cập: JOY-2025', color: 'bg-orange-50 text-orange-600' },
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-xl">
                                                <div className={`w-8 h-8 rounded-lg ${item.color} flex items-center justify-center`}>
                                                    <item.icon className="w-4 h-4" />
                                                </div>
                                                <span className="text-sm font-medium text-gray-700">{item.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* QR code mockup */}
                                <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Mã QR sự kiện</p>
                                    <div className="flex items-center gap-4">
                                        <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center">
                                            <div className="grid grid-cols-4 gap-0.5">
                                                {[...Array(16)].map((_, i) => (
                                                    <div key={i} className={`w-3.5 h-3.5 rounded-sm ${Math.random() > 0.4 ? 'bg-gray-800' : 'bg-transparent'}`} />
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-gray-900">Scan để tham gia</p>
                                            <p className="text-xs text-gray-400 mt-1">Không cần tài khoản</p>
                                            <div className="flex -space-x-2 mt-2">
                                                {['bg-orange-400', 'bg-blue-400', 'bg-pink-400', 'bg-green-400'].map((c, i) => (
                                                    <div key={i} className={`w-6 h-6 rounded-full ${c} border-2 border-white`} />
                                                ))}
                                                <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center">
                                                    <span className="text-gray-500 text-[8px] font-bold">+8</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ FINAL CTA ══════════════ */}
            <section className="py-24 bg-gradient-to-br from-[#ff5722] via-[#f4511e] to-orange-400 relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-2xl" />
                </div>

                <div className="relative max-w-3xl mx-auto px-6 text-center">
                    <div className="text-5xl mb-6">✨</div>
                    <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
                        Bắt đầu lưu giữ ký ức ngay hôm nay
                    </h2>
                    <p className="text-orange-100 text-xl mb-10 max-w-xl mx-auto leading-relaxed">
                        Miễn phí · Không cần thẻ tín dụng · Tạo sự kiện đầu tiên trong 2 phút
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => navigate('/register/1')}
                            className="inline-flex items-center justify-center gap-2.5 bg-white text-[#ff5722] px-10 py-4 rounded-2xl font-black text-lg hover:bg-orange-50 transition-all shadow-2xl shadow-black/20 active:scale-[0.98]"
                        >
                            <Sparkles className="w-5 h-5" />
                            Đăng ký miễn phí
                            <ArrowRight className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => navigate('/login')}
                            className="inline-flex items-center justify-center gap-2 bg-white/15 text-white border-2 border-white/30 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white/25 transition-all backdrop-blur-sm"
                        >
                            Đăng nhập
                        </button>
                    </div>

                    <div className="flex items-center justify-center gap-6 mt-10 text-orange-200 text-sm">
                        {['Miễn phí hoàn toàn', 'Bảo mật tuyệt đối', 'Hỗ trợ 24/7'].map((item, i) => (
                            <span key={i} className="flex items-center gap-1.5">
                                <Check className="w-4 h-4 text-white" />
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Template Modal */}
            {selectedTemplate && (
                <TemplateModal
                    template={selectedTemplate}
                    onClose={() => setSelectedTemplate(null)}
                    onSignUp={() => { setSelectedTemplate(null); navigate('/register/1'); }}
                />
            )}
        </div>
    );
};

export default DesktopGuestHome;
