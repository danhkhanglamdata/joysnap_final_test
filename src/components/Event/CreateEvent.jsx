import React, { useRef, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronLeft, Globe, Lock, Tag, ImageIcon, X, Play, Loader2 } from 'lucide-react';
import { useCreateEvent } from '../../hooks/useCreateEvent';
import MediaPickerSheet from '../Common/MediaPickerSheet';
import TabBar from '../Common/TabBar';
import { EVENT_TYPE_LABELS } from '../../services/eventService';
import { DEFAULT_AVATAR } from '../../contexts/AuthContext';

/**
 * Component CreateEvent - Màn hình tạo event/khoảnh khắc mới
 * (Refactored to use useCreateEvent hook)
 */
const CreateEvent = ({ onBack, onHomeClick, onEventCreated, onScanClick }) => {
    // Refs
    const privacyRef = useRef(null);
    const categoryRef = useRef(null);
    const imageLibraryInputRef = useRef(null);
    const cameraInputRef = useRef(null);
    const videoInputRef = useRef(null);
    const titleTextareaRef = useRef(null);
    const descriptionTextareaRef = useRef(null);

    // Get Edit Data
    const location = useLocation();
    const editEvent = location?.state?.editEvent;

    // Get user info from localStorage
    const [userInfo, setUserInfo] = useState(null);

    useEffect(() => {
        try {
            const storedUser = localStorage.getItem('Joysnap_user');
            if (storedUser) {
                setUserInfo(JSON.parse(storedUser));
            }
        } catch {
            // localStorage parse error - ignore, user info will be missing
        }
    }, []);

    // Use Custom Hook
    const {
        privacy, setPrivacy,
        category, setCategory,
        title, setTitle,
        description, setDescription,
        selectedFiles,
        showPrivacyDropdown, setShowPrivacyDropdown,
        showCategoryDropdown, setShowCategoryDropdown,
        showMediaSheet, setShowMediaSheet,
        showDescriptionEditor, setShowDescriptionEditor,
        titleError, setTitleError,
        handleFileSelect,
        handleRemoveFile,
        handleSubmit,
        isSubmitting
    } = useCreateEvent(onEventCreated, onBack, editEvent);



    const [isFocused, setIsFocused] = React.useState(false);

    // ============ EFFECTS ============

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (privacyRef.current && !privacyRef.current.contains(event.target)) {
                setShowPrivacyDropdown(false);
            }
            if (categoryRef.current && !categoryRef.current.contains(event.target)) {
                setShowCategoryDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [setShowPrivacyDropdown, setShowCategoryDropdown]);

    useEffect(() => {
        if (titleTextareaRef.current) {
            titleTextareaRef.current.style.height = 'auto';
            titleTextareaRef.current.style.height = titleTextareaRef.current.scrollHeight + 'px';
        }
    }, [title]);

    useEffect(() => {
        if (descriptionTextareaRef.current) {
            descriptionTextareaRef.current.style.height = 'auto';
            descriptionTextareaRef.current.style.height = descriptionTextareaRef.current.scrollHeight + 'px';
        }
    }, [description]);

    // Data Options
    const privacyOptions = [
        { value: 'public', label: 'Công Khai', icon: Globe },
        { value: 'private', label: 'Riêng Tư', icon: Lock }
    ];

    const categoryOptions = [
        { value: 'family', label: EVENT_TYPE_LABELS.FAMILY },
        { value: 'friends', label: EVENT_TYPE_LABELS.FRIENDS },
        { value: 'work', label: EVENT_TYPE_LABELS.WORK },
        { value: 'travel', label: EVENT_TYPE_LABELS.TRAVEL },
        { value: 'individual', label: EVENT_TYPE_LABELS.INDIVIDUAL },
        { value: 'other', label: EVENT_TYPE_LABELS.OTHER }
    ];

    const selectedPrivacy = privacyOptions.find(opt => opt.value === privacy) || privacyOptions[0];
    const PrivacyIcon = selectedPrivacy.icon;

    // ============ DESCRIPTION EDITOR MODE ============
    if (showDescriptionEditor) {
        return (
            <div className="min-h-screen bg-white flex flex-col">
                <div className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-gray-100" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
                    <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
                        <button onClick={() => setShowDescriptionEditor(false)} className="text-gray-600 font-medium">Hủy</button>
                        <h1 className="text-lg font-bold text-gray-900">Mô tả</h1>
                        <button onClick={() => setShowDescriptionEditor(false)} className="text-[#ff5722] font-bold">Xong</button>
                    </div>
                </div>
                <div className="flex-1 px-4 sm:px-6 pt-4 pb-4">
                    <textarea
                        autoFocus
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                        placeholder="Bạn đang nghĩ gì?"
                        className="w-full h-full bg-transparent text-base text-gray-900 placeholder-gray-400 border-none outline-none resize-none"
                    />
                </div>
            </div>
        );
    }

    // ============ MAIN RENDER ============
    return (
        <div className="min-h-screen bg-white pb-32 sm:pb-40">
            {/* H E A D E R */}
            <div className="sticky top-0 bg-white border-b border-gray-100 z-50" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
                <div className="flex items-center justify-between px-4 py-3">
                    <button onClick={onBack} className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <ChevronLeft className="w-6 h-6 text-gray-900" />
                    </button>
                    <h1 className="text-base font-bold text-gray-900">{editEvent ? 'Chỉnh sửa Event' : 'Tạo Event'}</h1>
                    <div className="w-10 h-10"></div>
                </div>
            </div>

            <div className="px-4 pt-5">
                {/* User Info */}
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                        <img
                            src={userInfo?.avatarUrl || DEFAULT_AVATAR}
                            alt="Avatar"
                            className="w-full h-full object-cover"
                            onError={(e) => e.target.src = DEFAULT_AVATAR}
                        />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900">
                            {userInfo ? `${userInfo.firstName || ''} ${userInfo.lastName || ''}`.trim() || userInfo.username : 'User'}
                        </h3>
                    </div>
                </div>

                {/* Privacy & Category */}
                <div className="flex items-center gap-3 mb-5">
                    {/* Privacy Dropdown */}
                    <div className="relative" ref={privacyRef}>
                        <button
                            onClick={() => { setShowPrivacyDropdown(!showPrivacyDropdown); setShowCategoryDropdown(false); }}
                            className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 rounded-lg border border-gray-200 text-gray-900"
                        >
                            <PrivacyIcon className="w-4 h-4 text-gray-600" />
                            <span className="text-sm font-semibold">{selectedPrivacy.label}</span>
                        </button>
                        {showPrivacyDropdown && (
                            <div className="absolute top-full left-0 mt-2 w-44 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                                {privacyOptions.map(opt => (
                                    <button
                                        key={opt.value}
                                        onClick={() => { setPrivacy(opt.value); setShowPrivacyDropdown(false); }}
                                        className={`w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-50 text-gray-900 ${privacy === opt.value ? 'bg-orange-50' : ''}`}
                                    >
                                        <opt.icon className="w-4 h-4 text-gray-600" />
                                        <span className="text-sm font-medium">{opt.label}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Category Dropdown */}
                    <div className="relative" ref={categoryRef}>
                        <button
                            onClick={() => { setShowCategoryDropdown(!showCategoryDropdown); setShowPrivacyDropdown(false); }}
                            className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 rounded-lg border border-gray-200 text-gray-900"
                        >
                            <Tag className="w-4 h-4 text-gray-600" />
                            <span className="text-sm font-semibold">
                                {category ? categoryOptions.find(c => c.value === category)?.label : 'Thể loại'}
                            </span>
                        </button>
                        {showCategoryDropdown && (
                            <div className="absolute top-full left-0 mt-2 w-44 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                                {categoryOptions.map(opt => (
                                    <button
                                        key={opt.value}
                                        onClick={() => { setCategory(opt.value); setShowCategoryDropdown(false); }}
                                        className={`w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-50 text-gray-900 ${category === opt.value ? 'bg-orange-50' : ''}`}
                                    >
                                        <span className="text-sm font-medium">{opt.label}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Media Button */}
                <div className="mb-6">
                    <button
                        onClick={() => setShowMediaSheet(true)}
                        className="w-full flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200"
                    >
                        <ImageIcon className="w-5 h-5 text-gray-600" />
                        <span className="text-sm font-semibold text-gray-900">Thêm ảnh/video</span>
                    </button>
                </div>

                {/* Previews */}
                {selectedFiles.length > 0 && (
                    <div className="mb-5 grid grid-cols-4 gap-2">
                        {selectedFiles.map((file) => (
                            <div key={file.id} className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                                <img src={file.preview} alt="preview" className="w-full h-full object-cover" />
                                {file.type === 'video' && !file.isUploading && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                        <div className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center">
                                            <Play className="w-4 h-4 text-gray-900 ml-0.5" fill="currentColor" />
                                        </div>
                                    </div>
                                )}

                                {file.isUploading && (
                                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[1px]">
                                        <Loader2 className="w-6 h-6 text-white animate-spin mb-1" />
                                        <span className="text-[10px] text-white font-medium">Uploading...</span>
                                    </div>
                                )}

                                {file.error && (
                                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-500/60 backdrop-blur-[1px]">
                                        <X className="w-6 h-6 text-white mb-1" />
                                        <span className="text-[10px] text-white font-medium px-1 text-center">Lỗi upload</span>
                                    </div>
                                )}
                                <button
                                    onClick={() => handleRemoveFile(file.id)}
                                    className="absolute top-1 right-1 w-5 h-5 bg-black/60 rounded-full flex items-center justify-center"
                                >
                                    <X className="w-3.5 h-3.5 text-white" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {/* Title Input */}
                <div className="mb-5">
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Tiêu đề</label>
                    <textarea
                        ref={titleTextareaRef}
                        value={title}
                        onChange={(e) => {
                            setTitle(e.target.value);
                            setTitleError('');
                            e.target.style.height = 'auto';
                            e.target.style.height = e.target.scrollHeight + 'px';
                        }}
                        placeholder="Nhập tiêu đề"
                        rows={1}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                        className={`w-full px-4 py-3 bg-gray-50 border ${titleError ? 'border-red-500' : 'border-gray-200'} rounded-xl text-base text-gray-900 outline-none focus:border-[#ff5722] resize-none overflow-hidden`}
                    />
                    {titleError && <p className="text-red-500 text-sm mt-1">{titleError}</p>}
                </div>

                {/* Description */}
                <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Mô tả</label>
                    <textarea
                        ref={descriptionTextareaRef}
                        value={description}
                        onChange={(e) => {
                            setDescription(e.target.value);
                            e.target.style.height = 'auto';
                            e.target.style.height = e.target.scrollHeight + 'px';
                        }}
                        placeholder="Bạn đang nghĩ gì?"
                        rows={1}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-base text-gray-900 outline-none focus:border-[#ff5722] resize-none overflow-hidden"
                    />
                </div>

                {/* Fixed Bottom Action Bar (Only shows when focused) */}
                {isFocused && (
                    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 z-50" style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
                        <button
                            onMouseDown={(e) => e.preventDefault()} // Prevent focus loss on click
                            onClick={handleSubmit}
                            disabled={!title.trim() || isSubmitting}
                            className={`w-full py-3.5 text-white font-bold text-lg rounded-full shadow-lg transition-all active:scale-[0.98] ${title.trim() && !isSubmitting ? 'bg-[#ff5722] hover:bg-[#f4511e] shadow-orange-500/25' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                        >
                            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : (editEvent ? 'Lưu thay đổi' : 'Đăng')}
                        </button>
                    </div>
                )}

                {/* Inline Submit Button (Always visible in flow) */}
                <div className={`px-4 pb-6 ${isFocused ? 'opacity-0 pointer-events-none h-0' : ''}`}>
                    <button
                        onClick={handleSubmit}
                        disabled={!title.trim() || isSubmitting}
                        className={`w-full py-3.5 text-white font-bold text-lg rounded-full shadow-lg transition-all active:scale-[0.98] ${title.trim() && !isSubmitting ? 'bg-[#ff5722] hover:bg-[#f4511e] shadow-orange-500/25' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                    >
                        {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : (editEvent ? 'Lưu thay đổi' : 'Đăng')}
                    </button>
                </div>

            </div>

            {/* Hidden Inputs */}

            {/* Hidden Inputs */}
            {/* Thư viện ảnh */}
            <input
                ref={imageLibraryInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => handleFileSelect(e, 'image')}
                className="hidden"
            />
            {/* Camera - User có thể chuyển front/back trong app camera native */}
            <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture
                onChange={(e) => handleFileSelect(e, 'image')}
                className="hidden"
            />
            {/* Video */}
            <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                multiple
                onChange={(e) => handleFileSelect(e, 'video')}
                className="hidden"
            />

            {/* Shared Components */}
            <MediaPickerSheet
                isOpen={showMediaSheet}
                onClose={() => setShowMediaSheet(false)}
                onSelectLibrary={() => { setShowMediaSheet(false); imageLibraryInputRef.current?.click(); }}
                onSelectCamera={() => { setShowMediaSheet(false); cameraInputRef.current?.click(); }}
                onSelectVideo={() => { setShowMediaSheet(false); videoInputRef.current?.click(); }}
            />

            {/* TabBar (Only when NOT focused) */}
            {!isFocused && (
                <TabBar
                    activeTab="create"
                    onCreateEvent={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    onHomeClick={onHomeClick}
                    onScanClick={onScanClick}
                    onProfileClick={() => window.location.href = '/profile'}
                />
            )}

        </div>
    );
};

export default CreateEvent;
