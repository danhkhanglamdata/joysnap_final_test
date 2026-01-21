import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ImagePlus, X } from 'lucide-react';
import TabBar from './TabBar';

/**
 * ThanksCard - Màn hình tạo thiệp cảm ơn
 * UPDATED: Compact layout, responsive, với TabBar
 * UPDATED: Hide TabBar when keyboard opens, keep submit button visible
 */

// Danh sách templates - giảm kích thước để fit màn hình
const TEMPLATES = [
    {
        id: 'hoamai',
        name: 'Hoa Mai',
        front: '/thankscard-front.png',
        back: '/thankscard-template.png'
    },
    {
        id: 'simple',
        name: 'Đơn giản',
        front: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=400&h=600&fit=crop',
        back: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400&h=600&fit=crop'
    },
    {
        id: 'flower',
        name: 'Hoa lá',
        front: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=600&fit=crop',
        back: 'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=400&h=600&fit=crop'
    },
    {
        id: 'minimal',
        name: 'Tối giản',
        front: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=600&fit=crop',
        back: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&h=600&fit=crop'
    }
];

const ThanksCard = ({ onSubmit, onSkip, onBack, onHomeClick, onCreateEvent, onScanClick }) => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
    const [isInputFocused, setIsInputFocused] = useState(false);

    const MAX_CHARS = 150;
    const imageInputRef = useRef(null);

    const handleImageSelect = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        // Kiểm tra nếu đã có ảnh rồi thì không cho chọn thêm
        if (selectedImage) {
            setError('Chỉ được chọn 1 ảnh duy nhất!');
            setTimeout(() => setError(''), 2000);
            return;
        }

        const preview = URL.createObjectURL(file);
        setSelectedImage({ file, preview });
    };

    const handleRemoveImage = () => {
        if (selectedImage) {
            URL.revokeObjectURL(selectedImage.preview);
            setSelectedImage(null);
        }
    };

    const handleSubmit = () => {
        if (!message.trim()) {
            setError('Vui lòng nhập lời cảm ơn để gửi thiệp');
            return;
        }

        // Đóng keyboard trước khi chuyển trang
        document.activeElement?.blur();
        setIsInputFocused(false);

        const data = {
            image: selectedImage?.file || null,
            imagePreview: selectedImage?.preview || null,
            message: message,
            template: selectedTemplate
        };
        onSubmit && onSubmit(data);
    };

    const canSubmit = message.trim().length > 0;

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* HEADER */}
            <div
                className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-gray-100"
                style={{ paddingTop: 'env(safe-area-inset-top)' }}
            >
                <div className="flex items-center justify-between px-4 py-3">
                    <button
                        onClick={onBack}
                        className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all active:scale-95"
                    >
                        <ChevronLeft className="w-6 h-6 text-gray-900" />
                    </button>
                    <h1 className="text-base font-bold text-gray-900">Thiệp Cảm Ơn</h1>
                    <button
                        onClick={onSkip}
                        className="text-gray-500 text-sm font-medium hover:text-gray-700 transition-colors"
                    >
                        Bỏ qua
                    </button>
                </div>
            </div>

            {/* CONTENT - Compact, centered */}
            <div className={`flex-1 px-4 py-2 overflow-y-auto flex flex-col items-center ${isInputFocused ? 'pb-4' : 'pb-36'}`}>
                <div className="w-full max-w-sm flex flex-col items-center">

                    {/* CARD - Tăng lên 220px để rõ hơn */}
                    <div
                        className="relative w-full max-w-[220px] rounded-xl overflow-hidden shadow-xl mb-2"
                        style={{ aspectRatio: '10/16' }}
                    >
                        <img
                            src={selectedTemplate.back}
                            alt="Card Template"
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 flex flex-col items-center justify-start p-3 pt-5">
                            {/* Vùng ảnh - Luôn giữ nguyên chiều cao để text ở vị trí cố định */}
                            <div className="w-[80%] flex items-center justify-center" style={{ height: '28%', marginTop: '2px', marginBottom: '8px' }}>
                                {selectedImage ? (
                                    <div className="relative w-full h-full rounded-lg overflow-hidden shadow-md bg-white">
                                        <img
                                            src={selectedImage.preview}
                                            alt="Selected"
                                            className="w-full h-full object-cover"
                                        />
                                        <button
                                            onClick={handleRemoveImage}
                                            className="absolute top-1 right-1 w-5 h-5 bg-black/60 rounded-full flex items-center justify-center hover:bg-black/80 transition-all"
                                        >
                                            <X className="w-3 h-3 text-white" strokeWidth={2.5} />
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => imageInputRef.current?.click()}
                                        className="w-full h-full rounded-lg border-2 border-dashed border-gray-300/80 bg-white/60 flex flex-col items-center justify-center gap-0.5 hover:bg-white/80 transition-all"
                                    >
                                        <ImagePlus className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
                                        <span className="text-[8px] text-gray-500">Thêm ảnh</span>
                                    </button>
                                )}
                            </div>

                            {/* Lời nhắn - Vị trí cố định */}
                            <div className="w-[80%] flex flex-col flex-1">
                                <textarea
                                    value={message}
                                    onChange={(e) => {
                                        const text = e.target.value;
                                        if (text.length <= MAX_CHARS) {
                                            setMessage(text);
                                            if (text.trim()) setError('');
                                            e.target.style.height = 'auto';
                                            e.target.style.height = e.target.scrollHeight + 'px';
                                        }
                                    }}
                                    onFocus={() => setIsInputFocused(true)}
                                    onBlur={(e) => {
                                        setIsInputFocused(false);
                                        e.target.style.height = e.target.scrollHeight + 'px';
                                    }}
                                    placeholder="Hãy gửi lời cảm ơn..."
                                    maxLength={MAX_CHARS}
                                    rows={1}
                                    className={`w-full bg-transparent border ${error ? 'border-red-400' : 'border-gray-400/50'} rounded-lg px-2 py-1.5 text-gray-800 placeholder-gray-500 text-[12px] resize-none focus:outline-none focus:ring-2 ${error ? 'focus:ring-red-200' : 'focus:ring-orange-200/50'} transition-all overflow-hidden`}
                                    style={{ minHeight: '28px' }}
                                />
                                <div className="flex justify-between items-center mt-0.5">
                                    {error ? (
                                        <span className="text-red-500 text-[8px] font-medium">{error}</span>
                                    ) : (
                                        <span></span>
                                    )}
                                    <span className={`text-[8px] ${message.length >= MAX_CHARS ? 'text-red-500' : 'text-gray-500'}`}>
                                        {message.length}/{MAX_CHARS}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* TEMPLATE SELECTOR - Ẩn khi keyboard mở */}
                    {!isInputFocused && (
                        <div className="w-full mb-2">
                            <p className="text-[10px] font-medium text-gray-600 mb-1.5 text-center">Chọn mẫu thiệp</p>
                            <div className="flex gap-1.5 overflow-x-auto pb-1 justify-center">
                                {TEMPLATES.map((template) => (
                                    <button
                                        key={template.id}
                                        onClick={() => setSelectedTemplate(template)}
                                        className={`flex-shrink-0 w-9 h-[54px] rounded-md overflow-hidden border-2 transition-all ${
                                            selectedTemplate.id === template.id
                                                ? 'border-[#ff5722] shadow-md scale-105'
                                                : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                    >
                                        <img
                                            src={template.back}
                                            alt={template.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <input
                        ref={imageInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageSelect}
                        className="hidden"
                    />

                    {/* Text thông báo - Ẩn khi keyboard mở */}
                    {!isInputFocused && (
                        <p className="text-center text-[#ff5722] text-[10px] font-medium mb-3">
                            Lời cảm ơn sẽ được gửi đến người chia sẻ!
                        </p>
                    )}

                    {/* BUTTON - Nhảy lên vị trí template khi keyboard mở */}
                    <button
                        onMouseDown={(e) => {
                            // Prevent blur event on textarea when clicking button
                            e.preventDefault();
                        }}
                        onClick={handleSubmit}
                        disabled={!canSubmit}
                        className={`w-full py-3 font-bold text-base rounded-full shadow-lg transition-all ${
                            canSubmit
                                ? 'bg-[#ff5722] hover:bg-[#f4511e] active:bg-[#e64a19] text-white shadow-orange-500/30 active:scale-98'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                    >
                        Hoàn Thành
                    </button>
                </div>
            </div>

            {/* TAB BAR - Hide when input is focused */}
            {!isInputFocused && (
                <TabBar
                    onHomeClick={onHomeClick}
                    onCreateEvent={onCreateEvent}
                    onScanClick={onScanClick}
                    activeTab="create"
                />
            )}
        </div>
    );
};

export default ThanksCard;
