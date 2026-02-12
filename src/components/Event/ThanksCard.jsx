import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ImagePlus, X, Loader2 } from 'lucide-react';
import { useLocation, useParams } from 'react-router-dom';
import TabBar from '../Common/TabBar';
import { getThanksCardBackgrounds, uploadMedia, createThanksCard } from '../../services/eventService';

/**
 * ThanksCard - Màn hình tạo thiệp cảm ơn
 * UPDATED: Compact layout, responsive, với TabBar
 * UPDATED: Hide TabBar when keyboard opens, keep submit button visible
 * UPDATED v3: Dynamic height card, Template selector, Sample data for testing
 */

const ThanksCard = ({ onSubmit, onSkip, onBack, onHomeClick, onCreateEvent, onScanClick }) => {
    const params = useParams();
    const eventId = params.eventId;
    const location = useLocation();

    const [selectedImage, setSelectedImage] = useState(null);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [templates, setTemplates] = useState([]);
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [isInputFocused, setIsInputFocused] = useState(false);
    const [isLoadingTemplates, setIsLoadingTemplates] = useState(true);

    const MAX_CHARS = 200;
    const imageInputRef = useRef(null);

    // Fetch background templates on mount
    useEffect(() => {
        const fetchBackgrounds = async () => {
            try {
                const response = await getThanksCardBackgrounds();
                // Merge API data with hardcoded TEMPLATES
                const apiTemplates = response.backgrounds.map((bg) => ({
                    id: bg.id.toString(),
                    name: bg.originalName.replace(/thankscard_|\.(png|jpg|jpeg)$/gi, '').replace(/_/g, ' '),
                    back: bg.url,
                    front: bg.url,
                    layout: 'dynamic' // Default to dynamic for API templates
                }));

                const allTemplates = [...apiTemplates];
                setTemplates(allTemplates);

                if (allTemplates.length > 0) {
                    setSelectedTemplate(allTemplates[0]);
                }
            } catch (error) {
                console.error('Failed to fetch backgrounds:', error);
                setTemplates(TEMPLATES);
                if (TEMPLATES.length > 0) {
                    setSelectedTemplate(TEMPLATES[0]);
                }
            } finally {
                setIsLoadingTemplates(false);
            }
        };

        fetchBackgrounds();
    }, []);

    const handleImageSelect = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        if (selectedImage) {
            setError('Chỉ được chọn 1 ảnh duy nhất!');
            setTimeout(() => setError(''), 2000);
            return;
        }

        const preview = URL.createObjectURL(file);
        setSelectedImage({
            file,
            preview,
            isUploading: true,
            mediaId: null
        });

        // ===== UPLOAD CHỖ NÀY LUÔN =====
        try {
            const uploadRes = await uploadMedia([file]);
            if (uploadRes.success && uploadRes.media.length > 0) {
                setSelectedImage(prev => prev ? {
                    ...prev,
                    isUploading: false,
                    mediaId: uploadRes.media[0].id
                } : null);
            }
        } catch (err) {
            console.error('Immediate upload error:', err);
            setSelectedImage(prev => prev ? {
                ...prev,
                isUploading: false,
                error: 'Upload failed'
            } : null);
        }
    };

    const handleRemoveImage = () => {
        if (selectedImage) {
            URL.revokeObjectURL(selectedImage.preview);
            setSelectedImage(null);
        }
    };

    const handleSubmit = async () => {
        if (!message.trim()) {
            setError('Vui lòng nhập lời cảm ơn để gửi thiệp');
            return;
        }

        if (!eventId) {
            setError('Không tìm thấy event ID');
            return;
        }

        if (!selectedTemplate) {
            setError('Vui lòng chọn mẫu thiệp');
            return;
        }

        try {
            if (selectedImage?.isUploading) {
                alert('Vui lòng đợi quá trình upload ảnh hoàn tất!');
                return;
            }

            let mediaId = selectedImage?.mediaId || null;

            // Step 2: Create thanks card
            const thanksCardData = {
                mediaId: mediaId,
                content: message,
                eventId: eventId,
                backgroundMediaId: isNaN(parseInt(selectedTemplate.id)) ? null : parseInt(selectedTemplate.id)
            };

            const result = await createThanksCard(thanksCardData);

            if (result.success) {
                // Close keyboard
                document.activeElement?.blur();
                setIsInputFocused(false);

                // Call onSubmit callback if provided
                if (onSubmit) {
                    onSubmit({
                        thanksCard: result.thanksCard,
                        message: message,
                        image: selectedImage,
                        template: selectedTemplate
                    });
                } else {
                    alert('Gửi thiệp cảm ơn thành công!');
                    if (onBack) onBack();
                }
            }
        } catch (error) {
            console.error('Submit thanks card error:', error);
            setError('Có lỗi xảy ra khi gửi thiệp. Vui lòng thử lại.');
        }
    };

    const canSubmit = message.trim().length > 0;

    // Determine layout mode
    const isDynamic = selectedTemplate?.layout === 'dynamic';

    // Dynamic height behavior
    const cardStyle = isDynamic
        ? { minHeight: selectedImage ? 'auto' : '320px' }
        : { aspectRatio: '10/16' };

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
                    <h1 className="text-base font-bold text-gray-900">Lời Cảm Ơn</h1>
                    <button
                        onClick={onSkip}
                        className="text-gray-600 text-sm font-medium hover:text-gray-900 transition-colors"
                    >
                        Bỏ qua
                    </button>
                </div>
            </div>

            {/* CONTENT */}
            <div className={`flex-1 px-4 py-6 overflow-y-auto flex flex-col items-center ${isInputFocused ? 'pb-4' : 'pb-36'}`}>
                <div className="w-full max-w-sm flex flex-col items-center">

                    {/* MAIN CARD PREVIEW */}
                    {selectedTemplate ? (
                        <div
                            className={`relative w-[90%] sm:w-[340px] rounded-3xl shadow-2xl mb-2 transition-all duration-300`}
                            style={cardStyle}
                        >
                            {/* Background Frame */}
                            <img
                                src={selectedTemplate.back}
                                alt="Card Template"
                                className="absolute inset-0 w-full h-full pointer-events-none rounded-3xl"
                                style={{
                                    objectFit: 'stretch',
                                    zIndex: 10
                                }}
                            />

                            {/* Content Container */}
                            <div className={`${isDynamic ? 'relative w-full h-full' : 'absolute inset-0'} z-20 flex flex-col p-6 sm:p-8`}>

                                {isDynamic ? (
                                    // === DYNAMIC LAYOUT ===
                                    <div className={`w-full h-full flex flex-col items-center justify-start bg-white/95 rounded-2xl overflow-hidden px-4 py-4 shadow-sm`}>
                                        {/* IMAGE SECTION */}
                                        {selectedImage && (
                                            <div className="w-full min-h-[128px] h-auto mb-4 rounded-xl overflow-hidden shadow-sm relative group bg-gray-50 border border-gray-100 flex items-center justify-center">
                                                <img
                                                    src={selectedImage.preview}
                                                    alt="Selected"
                                                    className="max-w-full h-auto object-contain"
                                                />

                                                {/* Upload Status */}
                                                {selectedImage.isUploading && (
                                                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[1px]">
                                                        <Loader2 className="w-6 h-6 text-white animate-spin mb-1" />
                                                        <span className="text-[10px] text-white font-medium">Uploading...</span>
                                                    </div>
                                                )}

                                                {selectedImage.error && (
                                                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-500/60 backdrop-blur-[1px]">
                                                        <X className="w-6 h-6 text-white mb-1" />
                                                        <span className="text-[10px] text-white font-medium">Lỗi upload</span>
                                                    </div>
                                                )}

                                                {!selectedImage.isUploading && (
                                                    <button
                                                        onClick={handleRemoveImage}
                                                        className="absolute top-2 right-2 w-6 h-6 bg-black/60 rounded-full flex items-center justify-center hover:bg-black/80 transition-all opacity-0 group-hover:opacity-100 z-10"
                                                    >
                                                        <X className="w-3.5 h-3.5 text-white" />
                                                    </button>
                                                )}
                                            </div>
                                        )}

                                        {/* IMAGE PLACEHOLDER */}
                                        {!selectedImage && (
                                            <div className="absolute top-8 right-8 z-30">
                                                <button
                                                    onClick={() => imageInputRef.current?.click()}
                                                    className="p-2 bg-white/80 backdrop-blur-md rounded-full hover:bg-white transition-colors shadow-md border border-gray-100"
                                                    title="Thêm ảnh"
                                                >
                                                    <ImagePlus className="w-4 h-4 text-orange-500" />
                                                </button>
                                            </div>
                                        )}

                                        {/* MESSAGE SECTION */}
                                        <div className={`w-full flex-1 flex flex-col min-h-[200px]`}>
                                            <textarea
                                                value={message}
                                                onChange={(e) => {
                                                    const text = e.target.value;
                                                    if (text.length <= MAX_CHARS) setMessage(text);
                                                    if (e.target.scrollHeight > e.target.clientHeight) {
                                                        e.target.style.height = 'auto';
                                                        e.target.style.height = e.target.scrollHeight + 'px';
                                                    }
                                                }}
                                                onFocus={() => setIsInputFocused(true)}
                                                onBlur={() => setIsInputFocused(false)}
                                                placeholder="Viết lời chúc..."
                                                className={`w-full h-full bg-transparent text-center font-sans text-gray-900 placeholder-gray-400 resize-none focus:outline-none overflow-hidden
                                                    ${selectedImage ? 'text-sm' : 'text-lg leading-relaxed'}
                                                `}
                                            />
                                        </div>
                                        <div className="w-full text-right mt-1 shrink-0">
                                            <span className={`text-[10px] ${message.length >= MAX_CHARS ? 'text-red-500' : 'text-gray-400'}`}>
                                                {message.length}/{MAX_CHARS}
                                            </span>
                                        </div>
                                    </div>
                                ) : (
                                    // === STATIC LAYOUT ===
                                    <div className="absolute inset-0 flex flex-col items-center justify-start p-3 pt-5">
                                        <div className="w-[80%] flex items-center justify-center h-[28%] mt-1 mb-2">
                                            {selectedImage ? (
                                                <div className="relative w-full h-full rounded-lg overflow-hidden">
                                                    <img src={selectedImage.preview} className="w-full h-full object-cover" />
                                                    <button onClick={handleRemoveImage} className="absolute top-1 right-1 w-5 h-5 bg-black/60 rounded-full flex items-center justify-center"><X className="w-3 h-3 text-white" /></button>
                                                </div>
                                            ) : (
                                                <button onClick={() => imageInputRef.current?.click()} className="w-full h-full rounded-lg border-2 border-dashed border-gray-200 bg-white/60 flex flex-col items-center justify-center">
                                                    <ImagePlus className="w-4 h-4 text-gray-400" />
                                                    <span className="text-[8px] text-gray-400">Thêm ảnh</span>
                                                </button>
                                            )}
                                        </div>
                                        <div className="w-[80%] flex flex-col flex-1">
                                            <textarea
                                                value={message}
                                                onChange={(e) => {
                                                    const text = e.target.value;
                                                    if (text.length <= MAX_CHARS) setMessage(text);
                                                }}
                                                onFocus={() => setIsInputFocused(true)}
                                                onBlur={() => setIsInputFocused(false)}
                                                placeholder="Lời cảm ơn..."
                                                className="w-full bg-transparent border border-gray-400 rounded-lg px-2 py-1.5 text-[12px] resize-none focus:outline-none"
                                                style={{ minHeight: '30px' }}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className={`relative w-[90%] sm:w-[340px] rounded-3xl shadow-xl mb-2 bg-gray-100 flex items-center justify-center`} style={{ minHeight: '320px' }}>
                            <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
                        </div>
                    )}

                    {/* TEMPLATE SELECTOR */}
                    {!isInputFocused && (
                        <div className="w-full mb-4">
                            <div className="flex gap-3 overflow-x-auto pb-2 justify-center px-4">
                                {isLoadingTemplates ? (
                                    <Loader2 className="w-6 h-6 text-orange-500 animate-spin" />
                                ) : (
                                    templates.map((template) => (
                                        <button
                                            key={template.id}
                                            onClick={() => setSelectedTemplate(template)}
                                            className={`flex-shrink-0 w-9 h-14 rounded-lg overflow-hidden border-2 transition-all relative ${selectedTemplate?.id === template.id
                                                ? 'border-[#ff5722] shadow-lg ring-2 ring-orange-100 scale-105'
                                                : 'border-gray-200 hover:border-gray-300 opacity-80 hover:opacity-100'
                                                }`}
                                        >
                                            <img
                                                src={template.back}
                                                alt={template.name}
                                                className="absolute top-0 left-0 w-[300%] h-[300%] max-w-none object-cover object-left-top"
                                            />
                                        </button>
                                    ))
                                )}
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

                    {error && (
                        <p className="text-red-500 text-xs mb-3 font-medium">{error}</p>
                    )}

                    <button
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={handleSubmit}
                        disabled={!canSubmit}
                        className={`w-full py-4 font-bold text-lg rounded-full shadow-xl transition-all ${canSubmit
                            ? 'bg-gradient-to-r from-[#ff5722] to-[#ff8a65] hover:to-[#ff5722] text-white shadow-orange-500/30 transform hover:-translate-y-1 active:translate-y-0'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            }`}
                    >
                        Gửi Thiệp Cảm Ơn
                    </button>
                </div>
            </div>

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
