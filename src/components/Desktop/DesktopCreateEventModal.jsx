import React, { useRef, useState, useContext, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X, Image as ImageIcon, Globe, Lock, Tag, AlignLeft,
    Users, Plane, Cake, Briefcase, Heart, PartyPopper,
    Eye, Sparkles, Check, ChevronDown, Smile, Plus
} from 'lucide-react';
import { useCreateEvent } from '../../hooks/useCreateEvent';
import { useAuth } from '../../hooks/useAuth';
import { EventContext } from '../../contexts/EventContext';
import { EVENT_TYPES, EVENT_TYPE_LABELS } from '../../services/eventService';
// Import DEFAULT_AVATAR from AuthContext to ensure consistency
import { DEFAULT_AVATAR } from '../../contexts/AuthContext';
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
 * - URL Routing synchronized (Sync with Mobile)
 */
const DesktopCreateEventModal = ({ isOpen, onClose }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { eventId: urlEventId } = useParams();

    const { user } = useAuth();
    const { updateEvent, events } = useContext(EventContext);

    // API Base URL for resolving relative image paths
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://84.247.147.193:8080';

    /**
     * Resolve image URL - handles relative paths from server
     */
    const resolveUrl = (url) => {
        if (!url) return DEFAULT_AVATAR;
        if (url === DEFAULT_AVATAR) return DEFAULT_AVATAR; // Use local asset if it's default
        if (url.startsWith('http') || url.startsWith('data:')) return url;
        const cleanUrl = url.startsWith('/') ? url : `/${url}`;
        return `${API_BASE_URL}${cleanUrl}`;
    };

    const userAvatar = resolveUrl(user?.avatarUrl || user?.avatar);
    // Consistent name display matching DesktopSettingsPage and DesktopProfilePage
    const userName = user?.name || (user?.firstName ? `${user.firstName} ${user.lastName || ''}` : "User");

    // Determine current step from URL
    const getStepFromUrl = () => {
        if (location.pathname.includes('/thanks')) return 'thanks';
        if (location.pathname.includes('/share')) return 'share';
        return 'create';
    };

    // State for flows
    const [step, setStep] = useState(getStepFromUrl());
    const [createdEventId, setCreatedEventId] = useState(urlEventId || null);
    const [eventData, setEventData] = useState(null);

    // Sync state with URL when it changes
    useEffect(() => {
        const newStep = getStepFromUrl();
        setStep(newStep);
        if (urlEventId) setCreatedEventId(urlEventId);

        // If we have an eventId but no eventData (e.g. refresh on thanks page), try to get it from context
        if (urlEventId && !eventData && events) {
            const found = events.find(e => e.id === urlEventId || e.eventId === urlEventId);
            if (found) setEventData(found);
        }
    }, [location.pathname, urlEventId, events]);

    // Dropdown states
    const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
    const [showPrivacyDropdown, setShowPrivacyDropdown] = useState(false);

    // Hook logic
    const {
        privacy, setPrivacy,
        category, setCategory,
        title, setTitle,
        description, setDescription,
        selectedFiles,
        handleFileSelect,
        handleRemoveFile,
        handleSubmit,
        isSubmitting
    } = useCreateEvent(
        (data) => {
            setCreatedEventId(data.eventId);
            setEventData(data);
            if (data.isEdit) {
                navigate(`/event/my/${data.eventId}`);
            } else {
                navigate(`/event/${data.eventId}/thanks`);
            }
        },
        onClose,
        location.state?.editEvent
    );

    const fileInputRef = useRef(null);

    // Thanks & Share handlers
    const handleThanksSubmit = async (cardData) => {
        if (createdEventId) {
            await updateEvent(createdEventId, { thanksCard: cardData });
        }
        navigate(`/event/${createdEventId}/share`);
    };

    const handleSkipThanks = () => {
        navigate(`/event/${createdEventId}/share`);
    };

    const handleShareComplete = () => {
        if (createdEventId) {
            navigate(`/event/my/${createdEventId}`);
        } else {
            onClose();
        }
    };

    // Template suggestions
    const templates = [
        { title: 'Chuyến đi đáng nhớ', category: EVENT_TYPES.TRAVEL },
        { title: 'Sinh nhật vui vẻ', category: EVENT_TYPES.OTHER }, // No specific BIRTHDAY type in service
        { title: 'Khoảnh khắc gia đình', category: EVENT_TYPES.FAMILY },
        { title: 'Họp mặt bạn bè', category: EVENT_TYPES.FRIENDS },
        { title: 'Sự kiện công ty', category: EVENT_TYPES.WORK },
    ];

    // Category options (Text only as requested)
    const categories = [
        { value: EVENT_TYPES.FAMILY, label: EVENT_TYPE_LABELS.FAMILY, color: 'pink' },
        { value: EVENT_TYPES.FRIENDS, label: EVENT_TYPE_LABELS.FRIENDS, color: 'blue' },
        { value: EVENT_TYPES.TRAVEL, label: EVENT_TYPE_LABELS.TRAVEL, color: 'cyan' },
        { value: EVENT_TYPES.INDIVIDUAL, label: EVENT_TYPE_LABELS.INDIVIDUAL, color: 'purple' },
        { value: EVENT_TYPES.WORK, label: EVENT_TYPE_LABELS.WORK, color: 'gray' },
        { value: EVENT_TYPES.OTHER, label: EVENT_TYPE_LABELS.OTHER, color: 'orange' },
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

    if (!isOpen) return null;

    // Helper to wrap steps in consistent modal shell
    const renderModalShell = (content, size = "max-w-7xl", isThanksShare = false, isShareStep = false) => (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 text-gray-900 font-sans">
            {/* Backdrop */}
            <motion.div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm"
                variants={backdropVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                onClick={isShareStep ? handleShareComplete : (isThanksShare ? handleSkipThanks : onClose)}
            />

            {/* Modal Container */}
            <motion.div
                className={`bg-white w-full ${size} rounded-3xl shadow-2xl overflow-hidden relative z-10 h-[90vh] flex flex-col`}
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                {!isThanksShare && (
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/5 hover:bg-black/10 transition-colors"
                    >
                        <X className="w-6 h-6 text-gray-500" />
                    </button>
                )}
                {content}
            </motion.div>
        </div>
    );

    // RENDER SHARE STEP
    if (step === 'share') {
        return renderModalShell(
            <div className="w-full h-full flex flex-col">
                <DesktopEventShareScreen
                    eventData={eventData}
                    onComplete={handleShareComplete}
                    onBack={() => navigate(`/event/${createdEventId}/thanks`)}
                />
            </div>,
            "max-w-4xl",
            true, // isThanksShare
            true  // isShareStep
        );
    }

    // RENDER THANKS STEP
    if (step === 'thanks') {
        return renderModalShell(
            <div className="w-full h-full flex flex-col">
                <DesktopThanksCard
                    eventId={createdEventId}
                    onSubmit={handleThanksSubmit}
                    onSkip={handleSkipThanks}
                    onBack={handleSkipThanks}
                />
            </div>,
            "max-w-2xl",
            true
        );
    }

    // RENDER CREATE STEP
    return renderModalShell(
        <>
            {/* FORM CONTAINER */}
            <div className="w-full flex flex-col h-full bg-white">
                {/* Header */}
                <div className="p-8 border-b border-gray-100">
                    <h2 className="font-bold text-3xl text-gray-900 mb-2">{location.state?.editEvent ? 'Sửa bài viết' : 'Tạo bài viết mới'}</h2>
                    <p className="text-gray-500">{location.state?.editEvent ? 'Cập nhật nội dung cho khoảnh khắc của bạn' : 'Chia sẻ khoảnh khắc đáng nhớ của bạn'}</p>
                </div>

                {/* User Profile + Selectors */}
                <div className="px-8 py-6 border-b border-gray-50">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden shadow-sm">
                                <img
                                    src={userAvatar}
                                    alt="user"
                                    className="w-full h-full object-cover"
                                    onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                                />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900">{userName}</h4>
                                <div className="flex items-center gap-2 mt-1">
                                    {/* Small Category Selector */}
                                    <div className="relative">
                                        <button
                                            onClick={() => {
                                                setShowCategoryDropdown(!showCategoryDropdown);
                                                setShowPrivacyDropdown(false);
                                            }}
                                            className="flex items-center gap-1.5 px-2 py-1 text-[11px] font-bold text-gray-500 hover:text-gray-900 transition-colors"
                                        >
                                            <Tag className="w-3 h-3" />
                                            {categories.find(c => c.value === category)?.label || 'Thể loại'}
                                            <ChevronDown className="w-3 h-3" />
                                        </button>
                                        <AnimatePresence>
                                            {showCategoryDropdown && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}
                                                    className="absolute top-full left-0 mt-1 bg-white border border-gray-100 rounded-lg shadow-xl overflow-hidden z-50 w-40"
                                                >
                                                    {categories.map((cat) => (
                                                        <button
                                                            key={cat.value}
                                                            onClick={() => { setCategory(cat.value); setShowCategoryDropdown(false); }}
                                                            className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold hover:bg-gray-50 ${category === cat.value ? 'text-[#ff5722]' : 'text-gray-700'}`}
                                                        >
                                                            {cat.label}
                                                            {category === cat.value && <Check className="w-3 h-3" />}
                                                        </button>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    <span className="text-gray-300">•</span>

                                    {/* Small Privacy Selector */}
                                    <div className="relative">
                                        <button
                                            onClick={() => {
                                                setShowPrivacyDropdown(!showPrivacyDropdown);
                                                setShowCategoryDropdown(false);
                                            }}
                                            className="flex items-center gap-1.5 px-2 py-1 text-[11px] font-bold text-gray-500 hover:text-gray-900 transition-colors"
                                        >
                                            {privacy === 'public' ? <Globe className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                                            {privacy === 'public' ? 'Công khai' : 'Riêng tư'}
                                            <ChevronDown className="w-3 h-3" />
                                        </button>
                                        <AnimatePresence>
                                            {showPrivacyDropdown && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}
                                                    className="absolute top-full left-0 mt-1 bg-white border border-gray-100 rounded-lg shadow-xl overflow-hidden z-50 w-40"
                                                >
                                                    <button
                                                        onClick={() => { setPrivacy('public'); setShowPrivacyDropdown(false); }}
                                                        className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold hover:bg-gray-50 ${privacy === 'public' ? 'text-[#ff5722]' : 'text-gray-700'}`}
                                                    >
                                                        Công khai
                                                        {privacy === 'public' && <Check className="w-3 h-3" />}
                                                    </button>
                                                    <button
                                                        onClick={() => { setPrivacy('private'); setShowPrivacyDropdown(false); }}
                                                        className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold hover:bg-gray-50 ${privacy === 'private' ? 'text-[#ff5722]' : 'text-gray-700'}`}
                                                    >
                                                        Riêng tư
                                                        {privacy === 'private' && <Check className="w-3 h-3" />}
                                                    </button>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Overlays for dropdown closure */}
                {(showCategoryDropdown || showPrivacyDropdown) && (
                    <div className="fixed inset-0 z-40 bg-transparent" onClick={() => { setShowCategoryDropdown(false); setShowPrivacyDropdown(false); }} />
                )}


                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto px-8 py-4 space-y-6">
                    {/* Media Upload Section - MOVED TO TOP */}
                    <div className="space-y-3">
                        <label className="text-sm font-bold text-gray-900 flex items-center gap-2">
                            <ImageIcon className="w-4 h-4" />
                            Ảnh & Video
                        </label>

                        {selectedFiles.length > 0 ? (
                            <div className="grid grid-cols-4 gap-3">
                                {selectedFiles.map(file => (
                                    <div key={file.id} className="relative aspect-square rounded-xl overflow-hidden group shadow-sm border border-gray-100">
                                        <img src={file.preview} alt="preview" className="w-full h-full object-cover" />
                                        <button
                                            onClick={() => handleRemoveFile(file.id)}
                                            className="absolute top-2 right-2 p-1.5 bg-black/60 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                                        >
                                            <X className="w-3.5 h-3.5 text-white" />
                                        </button>
                                    </div>
                                ))}

                                {/* Add More Button */}
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="aspect-square rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center hover:bg-gray-50 transition-all gap-1"
                                >
                                    <Plus className="w-5 h-5 text-gray-400" />
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="w-full p-8 border-2 border-dashed border-gray-200 rounded-2xl hover:bg-gray-50 transition-all flex flex-col items-center gap-3"
                            >
                                <div className="w-14 h-14 bg-gray-50 rounded-full flex items-center justify-center">
                                    <ImageIcon className="w-6 h-6 text-gray-400" />
                                </div>
                                <div className="text-center">
                                    <p className="text-sm font-bold text-gray-800">Thêm ảnh hoặc video</p>
                                    <p className="text-xs text-gray-500 mt-1">Kéo thả hoặc click để tải lên</p>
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

                    {/* Title */}
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-900 flex items-center gap-2">
                            <Sparkles className="w-4 h-4" />
                            Tiêu đề
                        </label>
                        <textarea
                            placeholder="Đặt tiêu đề cho bài viết..."
                            className="w-full text-xl font-bold placeholder-gray-200 border-none outline-none ring-0 px-0 py-1 text-gray-900 bg-transparent transition-all resize-none overflow-hidden"
                            value={title}
                            onChange={(e) => {
                                setTitle(e.target.value);
                                e.target.style.height = 'auto';
                                e.target.style.height = e.target.scrollHeight + 'px';
                            }}
                            rows={1}
                        />
                    </div>


                    {/* Description */}
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-900 flex items-center gap-2">
                            <AlignLeft className="w-4 h-4" />
                            Mô tả
                        </label>
                        <textarea
                            placeholder="Hãy chia sẻ câu chuyện của bạn..."
                            className="w-full min-h-[100px] resize-none text-sm text-gray-800 placeholder-gray-400 border-none outline-none ring-0 px-0 py-1 bg-transparent leading-relaxed transition-all"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-gray-100 bg-white">
                    <button
                        onClick={handleSubmit}
                        disabled={!title.trim() || isSubmitting}
                        className={`w-full py-3 rounded-xl font-bold text-lg transition-all ${title.trim() && !isSubmitting
                            ? 'bg-[#ff5722] hover:bg-[#f4511e] text-white shadow-lg shadow-orange-500/20 active:scale-[0.98]'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            }`}
                    >
                        {isSubmitting ? (location.state?.editEvent ? 'Đang cập nhật...' : 'Đang đăng...') : (location.state?.editEvent ? 'Lưu thay đổi' : 'Đăng bài')}
                    </button>
                </div>
            </div>

        </>,
        "max-w-2xl"
    );
};

export default DesktopCreateEventModal;
