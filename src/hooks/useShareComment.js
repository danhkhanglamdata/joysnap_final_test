import { useState, useEffect } from 'react';
import { generateVideoThumbnail, flipImageFile, processImageFile } from '../utils/fileUtils';

export const useShareComment = (eventData, navigate, isHost = false) => {
    // ============ STATE ============
    const [mode, setMode] = useState('profile');
    const [visibility, setVisibility] = useState('public');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [mediaFile, setMediaFile] = useState(null);
    const [isFlipped, setIsFlipped] = useState(false);

    // UI States
    const [showMediaSheet, setShowMediaSheet] = useState(false);
    const [showGifPicker, setShowGifPicker] = useState(false);

    /**
     * Cleanup Object URLs on unmount
     */
    useEffect(() => {
        return () => {
            if (mediaFile?.preview && mediaFile.preview.startsWith('blob:')) {
                URL.revokeObjectURL(mediaFile.preview);
            }
        };
    }, [mediaFile]);


    // ============ HANDLERS ============

    const handleFileSelect = async (e, type, source = 'library') => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 50 * 1024 * 1024) {
            alert('File quá lớn! Vui lòng chọn file nhỏ hơn 50MB');
            return;
        }

        let processedFile = file;

        // ===== XỬ LÝ ẢNH TỪ CAMERA =====
        if (type === 'image' && source.startsWith('camera-')) {
            const isFrontCamera = source === 'camera-front';
            // Lật ảnh nếu là camera trước (selfie)
            processedFile = await processImageFile(file, isFrontCamera);
        }

        let preview;
        if (type === 'video') {
            preview = await generateVideoThumbnail(processedFile);
        } else {
            preview = URL.createObjectURL(processedFile);
        }

        setMediaFile({
            file: processedFile, // File đã xử lý (đã lật nếu cần)
            type,
            preview,
            name: processedFile.name
        });
        setIsFlipped(false);
        setShowMediaSheet(false);

        // Reset input value
        e.target.value = '';
    };

    // Removed handleCapture - no longer using CameraModal

    const handleGifSelect = (gif) => {
        const gifUrl = gif.images.original.url;
        setMediaFile({
            type: 'gif',
            preview: gifUrl,
            id: gif.id,
            name: 'funny.gif'
        });
        setIsFlipped(false);
        setShowGifPicker(false);
    };

    const handleRemoveMedia = () => {
        if (mediaFile?.preview && !mediaFile.type.includes('gif')) {
            URL.revokeObjectURL(mediaFile.preview);
        }
        setMediaFile(null);
        setIsFlipped(false);
    };

    const handleSubmit = async () => {
        if (!mediaFile && !message.trim()) {
            setError('Bạn hãy nhập nội dung hoặc chọn hình ảnh/video nhé');
            return;
        }

        let finalMediaFile = mediaFile;

        // Process Flip (Image Only)
        if (mediaFile && mediaFile.type === 'image' && isFlipped) {
            try {
                const flippedFile = await flipImageFile(mediaFile.file);
                const newPreview = URL.createObjectURL(flippedFile);

                finalMediaFile = {
                    ...mediaFile,
                    file: flippedFile,
                    preview: newPreview
                };
            } catch (err) {
                console.error("Error flipping image:", err);
            }
        }

        const newComment = {
            id: Date.now(),
            content: message,
            type: finalMediaFile ? (finalMediaFile.type === 'video' ? 'video' : (finalMediaFile.type === 'gif' ? 'gif' : 'image')) : 'text',
            mediaUrl: finalMediaFile ? finalMediaFile.preview : null,
            user: {
                name: mode === 'anonymous' ? 'Người ẩn danh' : 'Tôi',
                avatar: mode === 'anonymous' ? 'https://i.pravatar.cc/150?img=0' : 'https://i.pravatar.cc/150?img=99'
            },
            visibility,
            isMine: true,
            timestamp: new Date().toISOString()
        };

        // IF HOST -> SKIP THANKS REVEAL
        if (isHost) {
            navigate('/event/comments', {
                state: { newComment, event: eventData },
                replace: true
            });
            return;
        }

        // IF GUEST -> SHOW THANKS REVEAL
        // MOCK THANKS CARD DATA (In real app, this comes from eventData.thanksCard)
        const mockThanksCard = eventData?.thanksCard || {
            template: {
                id: 'hoamai',
                name: 'Hoa Mai',
                front: '/thankscard-front.png',
                back: '/thankscard-template.png'
            },
            message: 'Cảm ơn bạn đã tham gia sự kiện và chia sẻ những khoảnh khắc tuyệt vời này! ❤️',
            imagePreview: eventData?.authorAvatar || 'https://i.pravatar.cc/150?img=12'
        };

        // Navigate to Thanks Reveal first
        navigate('/event/thanks/reveal', {
            state: {
                cardData: mockThanksCard,
                eventData: eventData,
                nextPath: '/event/comments',
                nextState: { newComment, event: eventData }
            },
            replace: true
        });
    };

    return {
        // State
        mode, setMode,
        visibility, setVisibility,
        message, setMessage,
        error, setError,
        mediaFile,
        isFlipped, setIsFlipped,

        // UI State
        showMediaSheet, setShowMediaSheet,
        showGifPicker, setShowGifPicker,

        // Handlers
        handleFileSelect,
        handleGifSelect,
        handleRemoveMedia,
        handleSubmit
    };
};
