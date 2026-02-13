import React, { useRef, useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X, Image as ImageIcon, Globe, Lock, Tag, Smile,
    Users, Plane, Cake, Briefcase, Heart, PartyPopper,
    Eye, Sparkles, Check, ChevronDown
} from 'lucide-react';
import { useCreateEvent } from '../../hooks/useCreateEvent';
import { useAuth } from '../../hooks/useAuth';
import { EventContext } from '../../contexts/EventContext';
import DesktopThanksCard from './DesktopThanksCard';
import DesktopEventShareScreen from './DesktopEventShareScreen';

/**
 * DesktopCreateEventModal - BREAKTHROUGH REDESIGN (Phase 2)
 * 
 * Features:
 * - Visual category selector with icons (no dropdown)
 * - Live preview sidebar
 * - Template title suggestions
 * - Better visual hierarchy
 * - Smooth animations
 */
const DesktopCreateEventModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const { user } = useAuth();
    const { updateEvent } = useContext(EventContext);

    // State for flows
    const [step, setStep] = useState('create');
    const [createdEventId, setCreatedEventId] = useState(null);
    const [eventData, setEventData] = useState(null);
    // Dropdown states
    const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
    const [showPrivacyDropdown, setShowPrivacyDropdown] = useState(false);

    const userAvatar = user?.avatar || "https://i.pravatar.cc/150?img=12";
    const userName = user?.firstName ? `${user.firstName} ${user.lastName}` : "Danh Khang";

    // Hook logic
    const {
        privacy, setPrivacy,
        category, setCategory,
        title, setTitle,
        description, setDescription,
        selectedFiles,
        handleFileSelect,
        handleRemoveFile,
        handleSubmit
    } = useCreateEvent(
        (eventDataFromHook) => {
            setCreatedEventId(eventDataFromHook.id);
            setEventData(eventDataFromHook);
            setStep('thanks');
        },
        onClose
    );

    const fileInputRef = useRef(null);

    // Thanks & Share handlers
    const handleThanksSubmit = async (cardData) => {
        if (createdEventId) {
            await updateEvent(createdEventId, { thanksCard: cardData });
        }
        setStep('share');
    };

    const handleSkipThanks = () => {
        setStep('share');
    };

    const handleShareComplete = () => {
        onClose();
        setStep('create');
        setCreatedEventId(null);
        setEventData(null);
    };

    // Template suggestions
    const templates = [
        { title: 'Chuyến đi đáng nhớ', category: 'travel' },
        { title: 'Sinh nhật vui vẻ', category: 'birthday' },
        { title: 'Khoảnh khắc gia đình', category: 'family' },
        { title: 'Họp mặt bạn bè', category: 'friends' },
        { title: 'Sự kiện công ty', category: 'company' },
    ];

    // Category options with icons
    const categories = [
        { value: 'family', label: 'Gia Đình', icon: Heart, color: 'pink' },
        { value: 'friends', label: 'Bạn Bè', icon: Users, color: 'blue' },
        { value: 'travel', label: 'Du Lịch', icon: Plane, color: 'cyan' },
        { value: 'entertainment', label: 'Giải Trí', icon: PartyPopper, color: 'purple' },
        { value: 'company', label: 'Công Ty', icon: Briefcase, color: 'gray' },
        { value: 'birthday', label: 'Sinh Nhật', icon: Cake, color: 'orange' },
    ];

    const selectedCategory = categories.find(c => c.value === category);

    // Animation variants
    const backdropVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 }
    };

    const modalVariants = {
        hidden: { opacity: 0, scale: 0.95, y: 20 },
        visible: { opacity: 1, scale: 1, y: 0 }
    };

    // RENDER SHARE STEP
    if (step === 'share') {
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 text-gray-900 font-sans">
                <motion.div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm"
                    variants={backdropVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                />
                <motion.div
                    className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden relative z-10 h-[85vh] flex flex-col"
                    variants={modalVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    onClick={(e) => e.stopPropagation()}
                >
                    <DesktopEventShareScreen
                        eventData={eventData}
                        onComplete={handleShareComplete}
                        onBack={() => setStep('thanks')}
                    />
                </motion.div>
            </div>
        );
    }

    // RENDER THANKS STEP
    if (step === 'thanks') {
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 text-gray-900 font-sans">
                <motion.div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm"
                    variants={backdropVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    onClick={handleSkipThanks}
                />
                <motion.div
                    className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden relative z-10 h-[85vh] flex flex-col"
                    variants={modalVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    onClick={(e) => e.stopPropagation()}
                >
                    <DesktopThanksCard
                        onSubmit={handleThanksSubmit}
                        onSkip={handleSkipThanks}
                        onBack={handleSkipThanks}
                    />
                </motion.div>
            </div>
        );
    }

    // RENDER CREATE STEP
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 text-gray-900 font-sans">
            {/* Backdrop */}
            <motion.div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm"
                variants={backdropVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                onClick={onClose}
            />

            {/* Modal Container */}
            <motion.div
                className="bg-white w-full max-w-7xl rounded-3xl shadow-2xl overflow-hidden relative z-10 flex flex-col md:flex-row h-[90vh]"
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/5 hover:bg-black/10 transition-colors"
                >
                    <X className="w-6 h-6 text-gray-500" />
                </button>

                {/* LEFT: FORM (60%) */}
                <div className="w-full md:w-[60%] flex flex-col h-full bg-white">
                    {/* Header */}
                    <div className="p-8 border-b border-gray-100">
                        <h2 className="font-bold text-3xl text-gray-900 mb-2">Tạo bài viết mới</h2>
                        <p className="text-gray-500">Chia sẻ khoảnh khắc đáng nhớ của bạn</p>
                    </div>

                    {/* User Profile */}
                    <div className="px-8 py-6 border-b border-gray-50">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-full bg-gray-200 overflow-hidden shadow-sm">
                                <img src={userAvatar} alt="user" className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-lg text-gray-900">{userName}</h4>
                            </div>
                        </div>

                        {/* Category & Privacy - Side by Side Dropdowns */}
                        {/* Category & Privacy - Side by Side Custom Dropdowns */}
                        <div className="grid grid-cols-2 gap-3 mt-4 relative z-20">
                            {/* Category Dropdown */}
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                    <Tag className="w-4 h-4" />
                                    Thể loại
                                </label>
                                <div className="relative">
                                    <button
                                        onClick={() => {
                                            setShowCategoryDropdown(!showCategoryDropdown);
                                            setShowPrivacyDropdown(false);
                                        }}
                                        className="w-full flex items-center justify-between px-4 py-2.5 bg-white border-2 border-gray-200 rounded-lg hover:border-gray-300 focus:outline-none focus:border-[#ff5722] transition-all"
                                    >
                                        <span className="text-sm font-semibold text-gray-700">
                                            {categories.find(c => c.value === category)?.label || 'Chọn thể loại'}
                                        </span>
                                        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${showCategoryDropdown ? 'rotate-180' : ''}`} />
                                    </button>

                                    {/* Dropdown Menu */}
                                    <AnimatePresence>
                                        {showCategoryDropdown && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 5 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 5 }}
                                                className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden z-50 max-h-60 overflow-y-auto"
                                            >
                                                {categories.map((cat) => (
                                                    <button
                                                        key={cat.value}
                                                        onClick={() => {
                                                            setCategory(cat.value);
                                                            setShowCategoryDropdown(false);
                                                        }}
                                                        className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-orange-50 transition-colors ${category === cat.value ? 'bg-orange-50 text-[#ff5722]' : 'text-gray-700'
                                                            }`}
                                                    >
                                                        <div className={`p-1.5 rounded-full ${category === cat.value ? 'bg-white' : 'bg-gray-100'}`}>
                                                            <cat.icon className={`w-4 h-4 ${category === cat.value ? 'text-[#ff5722]' : 'text-gray-500'}`} />
                                                        </div>
                                                        <span className="text-sm font-semibold flex-1 text-left">{cat.label}</span>
                                                        {category === cat.value && <Check className="w-4 h-4 text-[#ff5722]" />}
                                                    </button>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {/* Click Outside Overlay */}
                                    {showCategoryDropdown && (
                                        <div
                                            className="fixed inset-0 z-40 bg-transparent"
                                            onClick={() => setShowCategoryDropdown(false)}
                                        />
                                    )}
                                </div>
                            </div>

                            {/* Privacy Dropdown */}
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                    {privacy === 'public' ? <Globe className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                                    Quyền riêng tư
                                </label>
                                <div className="relative">
                                    <button
                                        onClick={() => {
                                            setShowPrivacyDropdown(!showPrivacyDropdown);
                                            setShowCategoryDropdown(false);
                                        }}
                                        className="w-full flex items-center justify-between px-4 py-2.5 bg-white border-2 border-gray-200 rounded-lg hover:border-gray-300 focus:outline-none focus:border-[#ff5722] transition-all"
                                    >
                                        <div className="flex items-center gap-2">
                                            {privacy === 'public' ? <Globe className="w-4 h-4 text-gray-500" /> : <Lock className="w-4 h-4 text-gray-500" />}
                                            <span className="text-sm font-semibold text-gray-700">
                                                {privacy === 'public' ? 'Công khai' : 'Riêng tư'}
                                            </span>
                                        </div>
                                        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${showPrivacyDropdown ? 'rotate-180' : ''}`} />
                                    </button>

                                    {/* Dropdown Menu */}
                                    <AnimatePresence>
                                        {showPrivacyDropdown && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 5 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 5 }}
                                                className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden z-50"
                                            >
                                                <button
                                                    onClick={() => {
                                                        setPrivacy('public');
                                                        setShowPrivacyDropdown(false);
                                                    }}
                                                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-orange-50 transition-colors ${privacy === 'public' ? 'bg-orange-50 text-[#ff5722]' : 'text-gray-700'
                                                        }`}
                                                >
                                                    <div className={`p-1.5 rounded-full ${privacy === 'public' ? 'bg-white' : 'bg-gray-100'}`}>
                                                        <Globe className={`w-4 h-4 ${privacy === 'public' ? 'text-[#ff5722]' : 'text-gray-500'}`} />
                                                    </div>
                                                    <div className="flex-1 text-left">
                                                        <span className="text-sm font-semibold block">Công khai</span>
                                                        <span className="text-xs text-gray-500">Mọi người đều có thể nhìn thấy</span>
                                                    </div>
                                                    {privacy === 'public' && <Check className="w-4 h-4 text-[#ff5722]" />}
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        setPrivacy('private');
                                                        setShowPrivacyDropdown(false);
                                                    }}
                                                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-orange-50 transition-colors ${privacy === 'private' ? 'bg-orange-50 text-[#ff5722]' : 'text-gray-700'
                                                        }`}
                                                >
                                                    <div className={`p-1.5 rounded-full ${privacy === 'private' ? 'bg-white' : 'bg-gray-100'}`}>
                                                        <Lock className={`w-4 h-4 ${privacy === 'private' ? 'text-[#ff5722]' : 'text-gray-500'}`} />
                                                    </div>
                                                    <div className="flex-1 text-left">
                                                        <span className="text-sm font-semibold block">Riêng tư</span>
                                                        <span className="text-xs text-gray-500">Chỉ mình bạn được nhìn thấy</span>
                                                    </div>
                                                    {privacy === 'private' && <Check className="w-4 h-4 text-[#ff5722]" />}
                                                </button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {/* Click Outside Overlay */}
                                    {showPrivacyDropdown && (
                                        <div
                                            className="fixed inset-0 z-40 bg-transparent"
                                            onClick={() => setShowPrivacyDropdown(false)}
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Scrollable Content */}
                    <div className="flex-1 overflow-y-auto px-8 py-4 space-y-4">
                        {/* Title with Templates */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-[#ff5722]" />
                                Tiêu đề
                            </label>
                            <textarea
                                placeholder="Đặt tiêu đề cho bài viết..."
                                className="w-full text-xl font-bold placeholder-gray-300 border-2 border-gray-100 focus:border-[#ff5722] outline-none ring-0 px-3 py-2.5 text-gray-900 bg-white rounded-lg transition-all resize-none overflow-hidden"
                                value={title}
                                onChange={(e) => {
                                    setTitle(e.target.value);
                                    e.target.style.height = 'auto';
                                    e.target.style.height = e.target.scrollHeight + 'px';
                                }}
                                rows={1}
                                autoFocus
                            />

                            {/* Template Suggestions */}
                            {!title && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex flex-wrap gap-1.5"
                                >
                                    <span className="text-[10px] text-gray-500 font-semibold">Gợi ý:</span>
                                    {templates.map((template, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => {
                                                setTitle(template.title);
                                                setCategory(template.category);
                                            }}
                                            className="px-2.5 py-1 bg-orange-50 hover:bg-orange-100 text-[#ff5722] text-[10px] font-semibold rounded-md transition-all"
                                        >
                                            {template.title}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </div>


                        {/* Description */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                <Smile className="w-4 h-4" />
                                Mô tả
                            </label>
                            <textarea
                                placeholder="Hãy chia sẻ câu chuyện của bạn..."
                                className="w-full min-h-[120px] resize-none text-sm text-gray-800 placeholder-gray-400 border-2 border-gray-100 focus:border-[#ff5722] outline-none ring-0 px-3 py-2.5 bg-white rounded-lg leading-relaxed transition-all"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>

                        {/* Media Upload Section */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                <ImageIcon className="w-4 h-4" />
                                Ảnh & Video ({selectedFiles.length})
                            </label>

                            {selectedFiles.length > 0 ? (
                                <div className="grid grid-cols-3 gap-2">
                                    {selectedFiles.map(file => (
                                        <div key={file.id} className="relative aspect-square rounded-lg overflow-hidden group shadow-sm border border-gray-100">
                                            <img src={file.preview} alt="preview" className="w-full h-full object-cover" />
                                            <button
                                                onClick={() => handleRemoveFile(file.id)}
                                                className="absolute top-2 right-2 p-1.5 bg-black/60 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                                            >
                                                <X className="w-4 h-4 text-white" />
                                            </button>
                                        </div>
                                    ))}

                                    {/* Add More Button */}
                                    <button
                                        onClick={() => fileInputRef.current?.click()}
                                        className="aspect-square rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center hover:bg-gray-50 transition-all gap-1"
                                    >
                                        <ImageIcon className="w-6 h-6 text-gray-400" />
                                        <span className="text-[10px] text-gray-500 font-semibold">Thêm</span>
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="w-full p-6 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-50 transition-all flex flex-col items-center gap-2"
                                >
                                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                                        <ImageIcon className="w-6 h-6 text-gray-400" />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-sm font-semibold text-gray-700">Thêm ảnh hoặc video</p>
                                        <p className="text-xs text-gray-500 mt-0.5">Click hoặc kéo thả file vào đây</p>
                                    </div>
                                </button>
                            )}

                            <input
                                ref={fileInputRef}
                                type="file"
                                multiple
                                accept="image/*,video/*"
                                className="hidden"
                                onChange={(e) => handleFileSelect(e, 'mixed')}
                            />
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="p-6 border-t border-gray-100 bg-white">
                        <button
                            onClick={handleSubmit}
                            disabled={!title.trim()}
                            className={`w-full py-3 rounded-xl font-bold text-lg transition-all ${title.trim()
                                ? 'bg-[#ff5722] hover:bg-[#f4511e] text-white shadow-lg shadow-orange-500/20 active:scale-[0.98]'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            Đăng bài
                        </button>
                    </div>
                </div>

                {/* RIGHT: LIVE PREVIEW (40%) - Always visible */}
                <div className="w-full md:w-[40%] bg-gradient-to-br from-gray-50 to-gray-100 border-l border-gray-200 p-8 overflow-y-auto">
                    <div className="sticky top-0">
                        <div className="flex items-center gap-2 mb-6">
                            <Eye className="w-5 h-5 text-[#ff5722]" />
                            <h3 className="font-bold text-lg text-gray-900">Xem trước</h3>
                        </div>

                        {/* Preview Card */}
                        <motion.div
                            key={`${title}-${category}-${selectedFiles.length}`}
                            initial={{ opacity: 0.5 }}
                            animate={{ opacity: 1 }}
                            className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
                        >
                            {/* Post Header */}
                            <div className="p-4">
                                <div className="flex items-center gap-3 mb-4">
                                    <img src={userAvatar} alt="avatar" className="w-12 h-12 rounded-full object-cover" />
                                    <div className="flex-1">
                                        <p className="font-bold text-gray-900">{userName}</p>
                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            {privacy === 'public' ? <Globe className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                                            <span>{privacy === 'public' ? 'Công khai' : 'Riêng tư'}</span>
                                            {selectedCategory && (
                                                <>
                                                    <span>•</span>
                                                    <Tag className="w-3 h-3" />
                                                    <span>{selectedCategory.label}</span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Title */}
                                {title && (
                                    <h4 className="font-bold text-xl text-gray-900 mb-2">{title}</h4>
                                )}

                                {/* Description */}
                                {description && (
                                    <p className="text-gray-700 text-sm leading-relaxed mb-3">{description}</p>
                                )}
                            </div>

                            {/* Media Preview */}
                            {selectedFiles.length > 0 && (
                                <div className={`grid gap-1 ${selectedFiles.length === 1 ? 'grid-cols-1' :
                                    selectedFiles.length === 2 ? 'grid-cols-2' :
                                        selectedFiles.length === 3 ? 'grid-cols-3' :
                                            'grid-cols-2'
                                    }`}>
                                    {selectedFiles.slice(0, 4).map((file, idx) => (
                                        <div
                                            key={file.id}
                                            className={`relative ${selectedFiles.length === 1 ? 'aspect-[4/3]' :
                                                idx === 0 && selectedFiles.length === 3 ? 'col-span-3 aspect-[16/9]' :
                                                    'aspect-square'
                                                } overflow-hidden bg-gray-100`}
                                        >
                                            <img src={file.preview} alt="" className="w-full h-full object-cover" />
                                            {idx === 3 && selectedFiles.length > 4 && (
                                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                                    <span className="text-white font-bold text-2xl">+{selectedFiles.length - 4}</span>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Empty State */}
                            {!title && !description && selectedFiles.length === 0 && (
                                <div className="p-12 text-center">
                                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Sparkles className="w-8 h-8 text-gray-400" />
                                    </div>
                                    <p className="text-gray-400 text-sm">Bắt đầu tạo bài viết để xem preview</p>
                                </div>
                            )}
                        </motion.div>

                        {/* Tips */}
                        <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-xl">
                            <p className="text-xs text-orange-800">
                                <strong>💡 Mẹo:</strong> Chọn thể loại và thêm mô tả để bài viết của bạn dễ tìm kiếm hơn!
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div >
        </div >
    );
};

export default DesktopCreateEventModal;
