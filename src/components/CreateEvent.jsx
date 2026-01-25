import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Globe, Lock, Tag, ImageIcon, FileVideo, Camera, X, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TabBar from './TabBar';
import { generateAccessCode } from '../utils/generateAccessCode';
import { generateShortCode } from '../utils/generateShortCode';

/**
 * Component CreateEvent - Màn hình tạo event/khoảnh khắc mới
 *
 * Chức năng:
 * - Cho phép user tạo event với title, description, privacy, category
 * - Upload media (ảnh, video, GIF)
 * - Dropdown chọn chế độ công khai/riêng tư
 * - Dropdown chọn thể loại event
 *
 * Props:
 * @param {Function} onBack - Callback khi nhấn nút quay lại
 * @param {Function} onHomeClick - Callback khi nhấn icon Home để về trang feed
 * @param {Function} onEventCreated - Callback khi tạo event thành công (điều hướng tới ThanksCard)
 */
const CreateEvent = ({ onBack, onHomeClick, onEventCreated, onScanClick }) => {
    // ============ STATE MANAGEMENT ============

    // State lưu chế độ riêng tư: 'public' (công khai) hoặc 'private' (riêng tư)
    const [privacy, setPrivacy] = useState('public');

    // State lưu thể loại event: 'family', 'friends', 'travel', 'company', 'birthday', 'entertainment'
    // Mặc định để rỗng '' nghĩa là chưa chọn thể loại
    const [category, setCategory] = useState('');

    // State kiểm soát hiển thị dropdown chọn privacy
    const [showPrivacyDropdown, setShowPrivacyDropdown] = useState(false);

    // State kiểm soát hiển thị dropdown chọn category
    const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

    // State lưu tiêu đề event
    const [title, setTitle] = useState('');

    // State lưu mô tả event
    const [description, setDescription] = useState('');

    // State lưu danh sách files đã chọn (ảnh, video)
    const [selectedFiles, setSelectedFiles] = useState([]);

    // State hiển thị lỗi validation
    const [titleError, setTitleError] = useState('');

    // State kiểm soát hiển thị màn hình nhập mô tả
    const [showDescriptionEditor, setShowDescriptionEditor] = useState(false);

    // State theo dõi focus vào input (để ẩn/hiện TabBar)
    const [isInputFocused, setIsInputFocused] = useState(false);

    // State hiển thị bottom sheet chọn media
    const [showMediaSheet, setShowMediaSheet] = useState(false);

    // ============ REFS ============

    // Ref để detect click outside dropdown privacy
    const privacyRef = useRef(null);

    // Ref để detect click outside dropdown category
    const categoryRef = useRef(null);

    // Ref cho input file ẩn - Thư viện ảnh
    const imageLibraryInputRef = useRef(null);

    // Ref cho input file ẩn - Chụp ảnh
    const cameraCaptureInputRef = useRef(null);

    // Ref cho input file ẩn - Chọn video
    const videoInputRef = useRef(null);

    // Ref cho textarea tiêu đề (để restore height)
    const titleTextareaRef = useRef(null);

    // Ref cho button mô tả (để tính chiều cao)
    const descriptionButtonRef = useRef(null);

    // ============ EFFECTS ============

    /**
     * Effect: Scroll to top khi component mount
     */
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    /**
     * Effect: Đóng dropdown khi click bên ngoài
     * - Lắng nghe sự kiện mousedown trên toàn document
     * - Kiểm tra xem click có nằm ngoài dropdown không
     * - Nếu có thì đóng dropdown
     */
    useEffect(() => {
        const handleClickOutside = (event) => {
            // Kiểm tra privacy dropdown
            if (privacyRef.current && !privacyRef.current.contains(event.target)) {
                setShowPrivacyDropdown(false);
            }
            // Kiểm tra category dropdown
            if (categoryRef.current && !categoryRef.current.contains(event.target)) {
                setShowCategoryDropdown(false);
            }
        };

        // Đăng ký event listener
        document.addEventListener('mousedown', handleClickOutside);

        // Cleanup: Hủy đăng ký khi component unmount
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    /**
     * Effect: Restore chiều cao của textarea tiêu đề khi component render
     * Chạy mỗi khi showDescriptionEditor thay đổi để resize khi quay lại từ màn hình mô tả
     */
    useEffect(() => {
        if (titleTextareaRef.current && title) {
            // Reset height về auto trước để tính toán lại scrollHeight chính xác
            titleTextareaRef.current.style.height = 'auto';
            // Set height bằng scrollHeight để hiển thị đủ nội dung
            titleTextareaRef.current.style.height = titleTextareaRef.current.scrollHeight + 'px';
        }
    }, [title, showDescriptionEditor]);

    /**
     * Effect: Scroll to top khi mở description editor
     */
    useEffect(() => {
        if (showDescriptionEditor) {
            window.scrollTo(0, 0);
        }
    }, [showDescriptionEditor]);

    // ============ DATA OPTIONS ============

    /**
     * Danh sách options cho privacy dropdown
     * - public: Công khai (ai cũng xem được)
     * - private: Riêng tư (chỉ mình xem được)
     */
    const privacyOptions = [
        { value: 'public', label: 'Công Khai', icon: Globe },
        { value: 'private', label: 'Riêng Tư', icon: Lock }
    ];

    /**
     * Danh sách options cho category dropdown
     * - family: Gia đình
     * - friends: Bạn bè
     * - travel: Du lịch
     * - entertainment: Giải trí
     * - company: Công ty
     * - birthday: Sinh nhật
     *
     * Backend có thể mở rộng thêm categories nếu cần
     */
    const categoryOptions = [
        { value: 'family', label: 'Gia Đình' },
        { value: 'friends', label: 'Bạn Bè' },
        { value: 'travel', label: 'Du Lịch' },
        { value: 'entertainment', label: 'Giải Trí' },
        { value: 'company', label: 'Công Ty' },
        { value: 'birthday', label: 'Sinh Nhật' }
    ];

    // ============ EVENT HANDLERS ============

    /**
     * Helper: Tạo thumbnail cho video
     * @param {File} videoFile - File video
     * @returns {Promise<string>} - URL của thumbnail
     */
    const generateVideoThumbnail = (videoFile) => {
        return new Promise((resolve) => {
            const video = document.createElement('video');
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');

            video.preload = 'metadata';
            video.muted = true;
            video.playsInline = true;

            video.onloadeddata = () => {
                // Seek đến giây thứ 1 (hoặc 0 nếu video ngắn hơn)
                video.currentTime = Math.min(1, video.duration / 2);
            };

            video.onseeked = () => {
                // Set canvas size bằng video size
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;

                // Draw video frame lên canvas
                context.drawImage(video, 0, 0, canvas.width, canvas.height);

                // Convert canvas thành blob URL
                canvas.toBlob((blob) => {
                    const thumbnailUrl = URL.createObjectURL(blob);
                    resolve(thumbnailUrl);
                }, 'image/jpeg', 0.8);

                // Cleanup
                video.src = '';
            };

            video.onerror = () => {
                // Nếu lỗi, trả về URL video gốc
                resolve(URL.createObjectURL(videoFile));
            };

            video.src = URL.createObjectURL(videoFile);
        });
    };

    /**
     * Handler: Xử lý khi user chọn file (ảnh, video)
     * @param {Event} event - Event từ input file
     * @param {String} fileType - Loại file: 'image', 'video'
     */
    const handleFileSelect = async (event, fileType) => {
        const files = Array.from(event.target.files);
        if (files.length === 0) return;

        // Validation cho ảnh
        if (fileType === 'image') {
            const currentImages = selectedFiles.filter(f => f.type === 'image');
            const totalImages = currentImages.length + files.length;

            if (totalImages > 20) {
                alert('Chỉ được upload tối đa 20 ảnh!');
                return;
            }
        }

        // Validation cho video
        if (fileType === 'video') {
            const currentVideos = selectedFiles.filter(f => f.type === 'video');

            if (currentVideos.length >= 2) {
                alert('Chỉ được upload tối đa 2 video!');
                return;
            }

            if (currentVideos.length + files.length > 2) {
                alert('Chỉ được upload tối đa 2 video!');
                return;
            }
        }

        // Lưu files vào state để preview và upload sau
        const newFiles = await Promise.all(
            files.map(async (file) => {
                const preview = fileType === 'video'
                    ? await generateVideoThumbnail(file)
                    : URL.createObjectURL(file);

                return {
                    file: file,
                    type: fileType,
                    preview: preview, // Thumbnail cho video, URL gốc cho ảnh
                    videoUrl: fileType === 'video' ? URL.createObjectURL(file) : null, // URL video gốc
                    name: file.name,
                    size: file.size,
                    id: Date.now() + Math.random() // Unique ID để xóa
                };
            })
        );

        setSelectedFiles(prev => [...prev, ...newFiles]);
        console.log('Files đã chọn:', newFiles);
    };

    /**
     * Handler: Xóa file đã chọn
     * @param {String} fileId - ID của file cần xóa
     */
    const handleRemoveFile = (fileId) => {
        setSelectedFiles(prev => {
            const fileToRemove = prev.find(f => f.id === fileId);
            if (fileToRemove) {
                URL.revokeObjectURL(fileToRemove.preview); // Giải phóng memory thumbnail
                if (fileToRemove.videoUrl) {
                    URL.revokeObjectURL(fileToRemove.videoUrl); // Giải phóng memory video URL
                }
            }
            return prev.filter(f => f.id !== fileId);
        });
    };

    /**
     * Handler: Mở bottom sheet chọn media
     */
    const handleOpenMediaSheet = () => {
        setShowMediaSheet(true);
    };

    /**
     * Handler: Đóng bottom sheet
     */
    const handleCloseMediaSheet = () => {
        setShowMediaSheet(false);
    };

    /**
     * Handler: Chọn từ thư viện ảnh
     */
    const handleSelectFromLibrary = () => {
        handleCloseMediaSheet();
        setTimeout(() => imageLibraryInputRef.current?.click(), 300);
    };

    /**
     * Handler: Chụp ảnh bằng camera
     */
    const handleCapturePhoto = () => {
        handleCloseMediaSheet();
        setTimeout(() => cameraCaptureInputRef.current?.click(), 300);
    };

    /**
     * Handler: Chọn video
     */
    const handleSelectVideo = () => {
        handleCloseMediaSheet();
        setTimeout(() => videoInputRef.current?.click(), 300);
    };

    /**
     * Handler: Submit form tạo event mới
     *
     * CÁCH BACKEND NHẬN DỮ LIỆU:
     * -------------------------
     * 1. Sử dụng FormData để gửi multipart/form-data (vì có file upload)
     * 2. Endpoint API: POST /api/events/create
     * 3. Headers cần có:
     *    - Authorization: Bearer {token} (để xác thực user)
     *    - Content-Type: multipart/form-data (tự động set bởi FormData)
     *
     * 4. Dữ liệu gửi đi:
     *    - title: String (tiêu đề event)
     *    - description: String (mô tả event)
     *    - privacy: String ('public' hoặc 'private')
     *    - category: String ('family', 'friends', 'travel', etc.)
     *    - media[]: Array of Files (ảnh, video, GIF đã chọn)
     *    - userId: String (ID của user đang đăng nhập - lấy từ token)
     *    - createdAt: Timestamp (thời gian tạo - có thể để backend tự gen)
     *
     * 5. Response từ backend:
     *    Success (201 Created):
     *    {
     *      success: true,
     *      message: "Event created successfully",
     *      data: {
     *        eventId: "123abc",
     *        title: "...",
     *        mediaUrls: ["https://cdn.../image1.jpg", "https://cdn.../video1.mp4"],
     *        createdAt: "2026-01-20T10:30:00Z"
     *      }
     *    }
     *
     *    Error (400/500):
     *    {
     *      success: false,
     *      message: "Error message",
     *      errors: ["Title is required", "Invalid category"]
     *    }
     */
    const handleSubmit = async () => {
        // Clear lỗi cũ
        setTitleError('');

        // Validation: Kiểm tra tiêu đề không được rỗng
        if (!title.trim()) {
            setTitleError('Vui lòng nhập tiêu đề để có thể tạo event');
            return;
        }

        // Tạo FormData để gửi lên server (hỗ trợ file upload)
        const formData = new FormData();

        // Thêm các trường text vào FormData
        formData.append('title', title);
        formData.append('description', description);
        formData.append('privacy', privacy);
        formData.append('category', category);

        // Thêm các files vào FormData
        // Backend sẽ nhận mảng files với key 'media[]'
        selectedFiles.forEach((fileObj) => {
            formData.append('media[]', fileObj.file);
        });

        // Log data để debug (chỉ dùng trong development)
        console.log('=== DỮ LIỆU GỬI LÊN BACKEND ===');
        console.log('Title:', title);
        console.log('Description:', description);
        console.log('Privacy:', privacy);
        console.log('Category:', category);
        console.log('Number of files:', selectedFiles.length);
        console.log('Files:', selectedFiles);

        try {
            /**
             * MÔ PHỎNG GỌI API BACKEND:
             * 1. Gửi FormData (title, description, privacy, category, media[])
             * 2. Backend xử lý: Lưu DB, Lưu Media, Sinh mã ShortCode, Sinh mã AccessCode
             * 3. Backend trả về: data { eventId, shortCode, accessCode, qrUrl }
             */
            console.log('--- Đang gửi dữ liệu lên Backend... ---');

            // Giả lập API call với delay 1s
            await new Promise(resolve => setTimeout(resolve, 1000));

            // GIẢ LẬP PHẢN HỒI TỪ BACKEND (Response Receipt)
            // Trong thực tế, các mã này sẽ do Backend cấp để đảm bảo tính duy nhất
            const backendResponse = {
                success: true,
                data: {
                    eventId: 'evt_' + Math.random().toString(36).substr(2, 9),
                    shortCode: generateShortCode(), // Mã duy nhất cho QR/URL
                    accessCode: privacy === 'private' ? generateAccessCode() : null, // Mã 2 chữ 2 số
                    qrUrl: `${window.location.origin}/join/${generateShortCode()}` // Backend có thể trả về sẵn URL
                }
            };

            const { data } = backendResponse;

            console.log('=== ĐÃ NHẬN DỮ LIỆU TỪ BACKEND ===');
            console.log('Short Code:', data.shortCode);
            console.log('Access Code:', data.accessCode);
            console.log('Event ID:', data.eventId);

            /**
             * Chuẩn bị dữ liệu sự kiện để truyền sang màn hình chia sẻ
             * Dữ liệu này giờ đây lấy hoàn toàn từ "phản hồi của Backend"
             */
            const eventData = {
                title: title,
                description: description,
                privacy: privacy,
                category: category,
                eventId: data.eventId,
                shortCode: data.shortCode,
                accessCode: data.accessCode,
                qrUrl: data.qrUrl,
                images: selectedFiles.filter(f => f.type === 'image').map(f => f.preview),
                videos: selectedFiles.filter(f => f.type === 'video').map(f => f.videoUrl),
                createdAt: new Date().toISOString()
            };

            // Điều hướng tới ThanksCard/EventShareScreen với eventData
            if (onEventCreated) {
                onEventCreated(eventData); // Pass eventData to next screen
            } else {
                alert('Đăng thành công!');
                onBack();
            }

        } catch (error) {
            console.error('Lỗi khi tạo event:', error);
            alert('Có lỗi xảy ra, vui lòng thử lại!');
        }
    };

    // Lấy privacy option đang được chọn để hiển thị
    const selectedPrivacy = privacyOptions.find(opt => opt.value === privacy);
    const PrivacyIcon = selectedPrivacy.icon;

    // ============ DESCRIPTION EDITOR SCREEN ============
    if (showDescriptionEditor) {
        return (
            <div className="min-h-screen bg-white flex flex-col">
                {/* Header */}
                <div className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-gray-100" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
                    <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
                        <button
                            onClick={() => setShowDescriptionEditor(false)}
                            className="text-gray-500 text-sm sm:text-base font-medium"
                        >
                            Hủy
                        </button>
                        <h1 className="text-base sm:text-lg font-bold text-gray-900">Mô tả</h1>
                        <button
                            onClick={() => setShowDescriptionEditor(false)}
                            className="text-[#ff5722] text-sm sm:text-base font-bold"
                        >
                            Xong
                        </button>
                    </div>
                </div>

                {/* Textarea đơn giản */}
                <div className="flex-1 px-4 sm:px-6 pt-4 pb-4">
                    <textarea
                        ref={(el) => {
                            if (el) {
                                // Đặt cursor ở cuối text khi component mount
                                el.focus();
                                const length = el.value.length;
                                el.setSelectionRange(length, length);
                            }
                        }}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Bạn đang nghĩ gì?"
                        rows={20}
                        className="w-full h-full bg-transparent text-sm sm:text-base text-gray-900 placeholder-gray-400 border-none outline-none resize-none"
                        style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}
                    />
                </div>
            </div>
        );
    }

    // ============ RENDER UI ============

    return (
        <div className="min-h-screen bg-white pb-20 sm:pb-24">
            {/* ========== HEADER ========== */}
            <div className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-gray-100" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
                <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
                    {/* Nút quay lại */}
                    <button
                        onClick={onBack}
                        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all"
                    >
                        <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 text-gray-900" />
                    </button>

                    {/* Tiêu đề trang */}
                    <h1 className="text-base sm:text-lg font-bold text-gray-900">Tạo Event</h1>

                    {/* Spacer để center title */}
                    <div className="w-10 h-10 sm:w-11 sm:h-11"></div>
                </div>
            </div>

            {/* ========== CONTENT ========== */}
            <div className="px-4 sm:px-6 pt-4 sm:pt-5">

                {/* ========== USER INFO ========== */}
                {/* Hiển thị avatar và tên user đang tạo event */}
                <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-gray-200 shadow-sm flex-shrink-0">
                        <img
                            src="https://i.pravatar.cc/150?img=12"
                            alt="Danh Khang"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-gray-900 text-sm sm:text-base">Danh Khang</h3>
                        {/* TODO: Thay bằng tên user thực từ auth context */}
                    </div>
                </div>

                {/* ========== PRIVACY & CATEGORY SETTINGS ========== */}
                <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5">

                    {/* ===== PRIVACY DROPDOWN ===== */}
                    {/* Dropdown chọn chế độ công khai/riêng tư */}
                    <div className="relative" ref={privacyRef}>
                        {/* Button hiển thị privacy đang chọn */}
                        <button
                            onClick={() => {
                                setShowPrivacyDropdown(!showPrivacyDropdown);
                                setShowCategoryDropdown(false); // Đóng dropdown kia
                            }}
                            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
                        >
                            <PrivacyIcon className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-700" />
                            <span className="text-xs sm:text-sm font-semibold text-gray-900">{selectedPrivacy.label}</span>
                        </button>

                        {/* Dropdown menu */}
                        {showPrivacyDropdown && (
                            <div className="absolute top-full left-0 mt-2 w-40 sm:w-44 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
                                {privacyOptions.map((option) => {
                                    const Icon = option.icon;
                                    return (
                                        <button
                                            key={option.value}
                                            onClick={() => {
                                                setPrivacy(option.value); // Cập nhật state
                                                setShowPrivacyDropdown(false); // Đóng dropdown
                                            }}
                                            className={`w-full flex items-center gap-2.5 px-3 sm:px-4 py-2.5 sm:py-3 hover:bg-gray-50 transition-colors ${privacy === option.value ? 'bg-orange-50' : '' // Highlight nếu đang chọn
                                                }`}
                                        >
                                            <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-700" />
                                            <span className="text-xs sm:text-sm font-medium text-gray-900">{option.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* ===== CATEGORY DROPDOWN ===== */}
                    {/* Dropdown chọn thể loại event */}
                    <div className="relative" ref={categoryRef}>
                        {/* Button hiển thị category đang chọn */}
                        <button
                            onClick={() => {
                                setShowCategoryDropdown(!showCategoryDropdown);
                                setShowPrivacyDropdown(false); // Đóng dropdown kia
                            }}
                            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
                        >
                            <Tag className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-700" />
                            <span className="text-xs sm:text-sm font-semibold text-gray-900">
                                {category ? categoryOptions.find(c => c.value === category)?.label : 'Thể loại'}
                            </span>
                        </button>

                        {/* Dropdown menu */}
                        {showCategoryDropdown && (
                            <div className="absolute top-full left-0 mt-2 w-40 sm:w-44 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
                                {categoryOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        onClick={() => {
                                            setCategory(option.value); // Cập nhật state
                                            setShowCategoryDropdown(false); // Đóng dropdown
                                        }}
                                        className={`w-full flex items-center gap-2.5 px-3 sm:px-4 py-2.5 sm:py-3 hover:bg-gray-50 transition-colors ${category === option.value ? 'bg-orange-50' : '' // Highlight nếu đang chọn
                                            }`}
                                    >
                                        <span className="text-xs sm:text-sm font-medium text-gray-900">{option.label}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* ========== MEDIA UPLOAD BUTTON ========== */}
                {/* 1 nút duy nhất để mở bottom sheet */}
                <div className="mb-5 sm:mb-6">
                    <button
                        onClick={handleOpenMediaSheet}
                        className="w-full flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
                    >
                        <ImageIcon className="w-5 h-5 text-gray-700" strokeWidth={2} />
                        <span className="text-sm font-semibold text-gray-900">Thêm ảnh/video</span>
                    </button>
                </div>

                {/* Input file ẩn - Thư viện ảnh */}
                <input
                    ref={imageLibraryInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => handleFileSelect(e, 'image')}
                    className="hidden"
                />

                {/* Input file ẩn - Chụp ảnh */}
                <input
                    ref={cameraCaptureInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={(e) => handleFileSelect(e, 'image')}
                    className="hidden"
                />

                {/* Input file ẩn - Chọn video */}
                <input
                    ref={videoInputRef}
                    type="file"
                    accept="video/*"
                    multiple
                    onChange={(e) => handleFileSelect(e, 'video')}
                    className="hidden"
                />

                {/* ========== PREVIEW THUMBNAILS ========== */}
                {selectedFiles.length > 0 && (
                    <div className="mb-4 sm:mb-5">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-sm text-gray-600">
                                Đã chọn: {selectedFiles.filter(f => f.type === 'image').length} ảnh
                                {selectedFiles.filter(f => f.type === 'video').length > 0 &&
                                    `, ${selectedFiles.filter(f => f.type === 'video').length} video`}
                            </p>
                        </div>

                        {/* Grid preview thumbnails */}
                        <div className="grid grid-cols-4 gap-2">
                            {selectedFiles.map((file) => (
                                <div key={file.id} className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                                    {/* Hiển thị thumbnail (cả ảnh và video đều dùng img) */}
                                    <img
                                        src={file.preview}
                                        alt={file.name}
                                        className="w-full h-full object-cover"
                                    />

                                    {/* Overlay icon Play cho video */}
                                    {file.type === 'video' && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                            <div className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center">
                                                <Play className="w-4 h-4 text-gray-900 ml-0.5" fill="currentColor" />
                                            </div>
                                        </div>
                                    )}

                                    {/* Badge hiển thị thời lượng video (optional) */}
                                    {file.type === 'video' && (
                                        <div className="absolute bottom-1 right-1 bg-black/70 px-1.5 py-0.5 rounded text-[10px] text-white font-medium">
                                            <FileVideo className="w-3 h-3" />
                                        </div>
                                    )}

                                    {/* Nút xóa */}
                                    <button
                                        onClick={() => handleRemoveFile(file.id)}
                                        className="absolute top-1 right-1 w-5 h-5 bg-black/60 rounded-full flex items-center justify-center hover:bg-black/80 transition-colors"
                                    >
                                        <X className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ========== TITLE INPUT ========== */}
                {/* Textarea nhập tiêu đề event (tự động xuống dòng) */}
                <div className="mb-4 sm:mb-5">
                    <label className="block text-sm sm:text-base font-semibold text-gray-900 mb-2">Tiêu đề</label>
                    <textarea
                        ref={titleTextareaRef}
                        value={title}
                        onChange={(e) => {
                            setTitle(e.target.value);
                            if (titleError) setTitleError(''); // Clear error khi user bắt đầu nhập
                            // Auto-resize khi onChange
                            e.target.style.height = 'auto';
                            e.target.style.height = e.target.scrollHeight + 'px';
                        }}
                        onFocus={() => setIsInputFocused(true)}
                        onBlur={(e) => {
                            setIsInputFocused(false);
                            // Giữ nguyên chiều cao khi blur
                            e.target.style.height = e.target.scrollHeight + 'px';
                        }}
                        placeholder="Nhập tiêu đề"
                        rows={1}
                        className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-50 border ${titleError ? 'border-red-500' : 'border-gray-200'
                            } rounded-lg sm:rounded-xl text-sm sm:text-base text-gray-900 placeholder-gray-400 outline-none focus:border-[#ff5722] focus:ring-2 focus:ring-orange-100 transition-all resize-none overflow-hidden`}
                        style={{
                            wordBreak: 'break-word',
                            overflowWrap: 'break-word',
                            minHeight: '44px'
                        }}
                    />
                    {titleError && (
                        <p className="text-red-500 text-xs sm:text-sm mt-1.5">{titleError}</p>
                    )}
                </div>

                {/* ========== DESCRIPTION DISPLAY ========== */}
                {/* Box hiển thị mô tả, tự động mở rộng theo nội dung */}
                <div className="mb-5 sm:mb-6">
                    <label className="block text-sm sm:text-base font-semibold text-gray-900 mb-2">Mô tả</label>
                    <button
                        ref={descriptionButtonRef}
                        onClick={() => setShowDescriptionEditor(true)}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-50 border border-gray-200 rounded-lg sm:rounded-xl text-sm sm:text-base text-left transition-all hover:bg-gray-100"
                        style={{
                            minHeight: description ? 'auto' : '44px'
                        }}
                    >
                        <span className={description ? 'text-gray-900 whitespace-pre-wrap break-words block' : 'text-gray-400'}>
                            {description || 'Bạn đang nghĩ gì?'}
                        </span>
                    </button>
                </div>

                {/* ========== SUBMIT BUTTON ========== */}
                {/* Nút đăng event - Màu xám khi chưa nhập title, màu cam khi đã nhập */}
                <button
                    onClick={handleSubmit}
                    className={`w-full py-3 sm:py-4 text-white font-bold text-base sm:text-lg rounded-xl sm:rounded-2xl shadow-lg transition-all ${title.trim()
                        ? 'bg-[#ff5722] hover:bg-[#f4511e] shadow-orange-500/30 cursor-pointer'
                        : 'bg-gray-300 shadow-gray-300/30 cursor-pointer'
                        }`}
                >
                    Đăng
                </button>
            </div>

            {/* ========== TAB BAR ========== */}
            {/* Chỉ hiển thị TabBar khi không focus vào input */}
            {!isInputFocused && (
                <TabBar
                    activeTab="create"
                    onHomeClick={onHomeClick}
                    onScanClick={onScanClick}
                />
            )}

            {/* ========== BOTTOM SHEET CHỌN MEDIA ========== */}
            <AnimatePresence>
                {showMediaSheet && (
                    <>
                        {/* Overlay đen mờ */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={handleCloseMediaSheet}
                            className="fixed inset-0 bg-black/40 z-[998]"
                        />

                        {/* Bottom Sheet */}
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-[999] shadow-2xl"
                            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
                        >
                            {/* Header với thanh kéo */}
                            <div className="pt-2 pb-1 flex justify-center">
                                <div className="w-10 h-1 bg-gray-300 rounded-full" />
                            </div>

                            {/* Menu items */}
                            <div className="px-2 pb-2">
                                {/* Thư viện ảnh */}
                                <button
                                    onClick={handleSelectFromLibrary}
                                    className="w-full flex items-center gap-3 px-4 py-4 hover:bg-gray-50 active:bg-gray-100 rounded-xl transition-colors"
                                >
                                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                                        <ImageIcon className="w-5 h-5 text-blue-600" strokeWidth={2} />
                                    </div>
                                    <div className="flex-1 text-left">
                                        <p className="text-base font-semibold text-gray-900">Thư viện ảnh</p>
                                        <p className="text-xs text-gray-500">Chọn ảnh từ thư viện (tối đa 20 ảnh)</p>
                                    </div>
                                </button>

                                {/* Chụp ảnh */}
                                <button
                                    onClick={handleCapturePhoto}
                                    className="w-full flex items-center gap-3 px-4 py-4 hover:bg-gray-50 active:bg-gray-100 rounded-xl transition-colors"
                                >
                                    <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center">
                                        <Camera className="w-5 h-5 text-purple-600" strokeWidth={2} />
                                    </div>
                                    <div className="flex-1 text-left">
                                        <p className="text-base font-semibold text-gray-900">Chụp ảnh</p>
                                        <p className="text-xs text-gray-500">Mở camera để chụp ảnh</p>
                                    </div>
                                </button>

                                {/* Chọn video */}
                                <button
                                    onClick={handleSelectVideo}
                                    className="w-full flex items-center gap-3 px-4 py-4 hover:bg-gray-50 active:bg-gray-100 rounded-xl transition-colors"
                                >
                                    <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                                        <FileVideo className="w-5 h-5 text-green-600" strokeWidth={2} />
                                    </div>
                                    <div className="flex-1 text-left">
                                        <p className="text-base font-semibold text-gray-900">Chọn video</p>
                                        <p className="text-xs text-gray-500">Chọn video từ thư viện (tối đa 2 video)</p>
                                    </div>
                                </button>

                                {/* Nút hủy */}
                                <button
                                    onClick={handleCloseMediaSheet}
                                    className="w-full mt-2 py-3.5 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 rounded-xl font-bold text-gray-900 transition-colors"
                                >
                                    Hủy
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CreateEvent;

/**
 * ============================================================
 * HƯỚNG DẪN TÍCH HỢP BACKEND CHO COMPONENT NÀY
 * ============================================================
 *
 * 1. ENDPOINT API CẦN TẠO:
 *    POST /api/events/create
 *
 * 2. REQUEST FORMAT:
 *    - Content-Type: multipart/form-data
 *    - Headers: Authorization: Bearer {token}
 *    - Body (FormData):
 *      {
 *        title: String (required),
 *        description: String (optional),
 *        privacy: String (required: 'public' | 'private'),
 *        category: String (required: 'family' | 'friends' | 'travel' | 'entertainment' | 'company' | 'birthday'),
 *        media[]: File[] (optional - array of files)
 *      }
 *
 * 3. DATABASE SCHEMA (Mongoose example):
 *    const EventSchema = new Schema({
 *      userId: { type: ObjectId, ref: 'User', required: true },
 *      title: { type: String, required: true, maxLength: 200 },
 *      description: { type: String, maxLength: 2000 },
 *      privacy: { type: String, enum: ['public', 'private'], default: 'public' },
 *      category: { type: String, enum: ['family', 'friends', 'travel', 'entertainment', 'company', 'birthday'] },
 *      mediaUrls: [{ type: String }], // URLs sau khi upload lên cloud storage
 *      mediaTypes: [{ type: String, enum: ['image', 'video', 'gif'] }],
 *      createdAt: { type: Date, default: Date.now },
 *      updatedAt: { type: Date, default: Date.now }
 *    });
 *
 * 4. BACKEND XỬ LÝ:
 *    a) Xác thực user qua JWT token
 *    b) Validate dữ liệu input:
 *       - Title không rỗng, max 200 chars
 *       - Description max 2000 chars
 *       - Privacy chỉ nhận 'public' hoặc 'private'
 *       - Category phải nằm trong list cho phép
 *    c) Upload files lên cloud storage (AWS S3, Cloudinary, etc.):
 *       - Compress ảnh nếu cần
 *       - Generate thumbnail cho video
 *       - Validate file type và size
 *    d) Lưu event vào database với mediaUrls
 *    e) Trả về response thành công
 *
 * 5. RESPONSE FORMAT:
 *    Success (201):
 *    {
 *      success: true,
 *      message: "Event created successfully",
 *      data: {
 *        eventId: "507f1f77bcf86cd799439011",
 *        title: "Picnic gia đình",
 *        description: "Đi picnic cùng gia đình...",
 *        privacy: "public",
 *        category: "family",
 *        mediaUrls: [
 *          "https://cdn.joysnap.com/events/img1.jpg",
 *          "https://cdn.joysnap.com/events/video1.mp4"
 *        ],
 *        author: {
 *          id: "507f1f77bcf86cd799439012",
 *          name: "Danh Khang",
 *          avatar: "https://..."
 *        },
 *        createdAt: "2026-01-20T10:30:00.000Z"
 *      }
 *    }
 *
 *    Error (400):
 *    {
 *      success: false,
 *      message: "Validation failed",
 *      errors: [
 *        { field: "title", message: "Title is required" },
 *        { field: "category", message: "Invalid category" }
 *      ]
 *    }
 *
 * 6. FRONTEND CẦN LÀM THÊM:
 *    - Tích hợp auth token từ localStorage/Redux
 *    - Hiển thị loading spinner khi đang submit
 *    - Hiển thị preview thumbnails của files đã chọn
 *    - Hiển thị progress bar khi upload file lớn
 *    - Xử lý errors và hiển thị message phù hợp
 *    - Refresh danh sách events sau khi tạo thành công
 *
 * 7. BẢO MẬT:
 *    - Validate file type và size ở cả frontend và backend
 *    - Scan virus cho uploaded files
 *    - Rate limiting để tránh spam tạo events
 *    - CORS policy cho API endpoint
 *    - Sanitize user input để tránh XSS
 */
