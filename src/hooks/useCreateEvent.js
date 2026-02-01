import { useState, useRef, useEffect } from 'react';
import { generateShortCode } from '../utils/generateShortCode';
import { generateAccessCode } from '../utils/generateAccessCode';
import { generateVideoThumbnail, processImageFile } from '../utils/fileUtils';

/**
 * useCreateEvent Hook
 * Handles logic for CreateEvent component
 */
export const useCreateEvent = (onEventCreated, onBack, initialData = null) => {
    // ============ STATE ============
    const [privacy, setPrivacy] = useState(initialData?.privacy || 'public');
    const [category, setCategory] = useState(initialData?.category || '');
    const [title, setTitle] = useState(initialData?.title || '');
    const [description, setDescription] = useState(initialData?.description || '');
    const [selectedFiles, setSelectedFiles] = useState(() => {
        if (!initialData) return [];
        // Flatten images/videos from initialData into selectedFiles format
        const images = (initialData.images || []).map(url => ({
            id: Math.random(),
            type: 'image',
            preview: url,
            isExisting: true
        }));
        const videos = (initialData.videos || []).map(url => ({
            id: Math.random(),
            type: 'video',
            preview: initialData.videoPreview || url, // Simplification
            videoUrl: url,
            isExisting: true
        }));
        return [...images, ...videos];
    });

    // UI States
    const [showPrivacyDropdown, setShowPrivacyDropdown] = useState(false);
    const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
    const [showMediaSheet, setShowMediaSheet] = useState(false);
    const [showDescriptionEditor, setShowDescriptionEditor] = useState(false);
    const [titleError, setTitleError] = useState('');
    const [isInputFocused, setIsInputFocused] = useState(false);

    // ============ HANDLERS ============

    /**
     * Handle File Selection - Twitter Style
     * Xử lý tất cả ảnh: JPEG conversion + Resize
     * @param {Event} event - File input event
     * @param {String} fileType - 'image' or 'video'
     */
    const handleFileSelect = async (event, fileType) => {
        const files = Array.from(event.target.files);
        if (files.length === 0) return;

        // Validation logic
        if (fileType === 'image') {
            const currentImages = selectedFiles.filter(f => f.type === 'image');
            if (currentImages.length + files.length > 20) {
                alert('Chỉ được upload tối đa 20 ảnh!');
                return;
            }
        }

        if (fileType === 'video') {
            const currentVideos = selectedFiles.filter(f => f.type === 'video');
            if (currentVideos.length + files.length > 2) {
                alert('Chỉ được upload tối đa 2 video!');
                return;
            }
        }

        // Process files (Convert HEIC → JPEG + Resize)
        const newFiles = await Promise.all(
            files.map(async (file) => {
                let processedFile = file;
                let preview;
                let videoUrl = null;

                // ===== XỬ LÝ ẢNH: JPEG + RESIZE (Giống Twitter) =====
                if (fileType === 'image') {
                    processedFile = await processImageFile(file);
                }

                if (fileType === 'video') {
                    preview = await generateVideoThumbnail(processedFile);
                    videoUrl = URL.createObjectURL(processedFile);
                } else {
                    preview = URL.createObjectURL(processedFile);
                }

                return {
                    file: processedFile,
                    type: fileType,
                    preview,
                    videoUrl,
                    name: processedFile.name,
                    size: processedFile.size,
                    id: Date.now() + Math.random()
                };
            })
        );

        setSelectedFiles(prev => [...prev, ...newFiles]);
        setShowMediaSheet(false);

        // Reset input value
        event.target.value = '';
    };

    /**
     * Remove file
     */
    const handleRemoveFile = (fileId) => {
        setSelectedFiles(prev => {
            const fileToRemove = prev.find(f => f.id === fileId);
            if (fileToRemove && !fileToRemove.isExisting) {
                URL.revokeObjectURL(fileToRemove.preview);
                if (fileToRemove.videoUrl) URL.revokeObjectURL(fileToRemove.videoUrl);
            }
            return prev.filter(f => f.id !== fileId);
        });
    };

    // Removed handleCapture - no longer using CameraModal

    /**
     * Submit Form
     */
    const handleSubmit = async () => {
        // Validation
        setTitleError('');
        if (!title.trim()) {
            setTitleError('Vui lòng nhập tiêu đề để có thể tạo event');
            return;
        }

        // Simulate API
        // console.log('Submitting event...', { title, description, privacy, category, files: selectedFiles.length });

        // Mock Delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        const backendResponse = {
            success: true,
            data: {
                eventId: initialData ? initialData.id : 'evt_' + Math.random().toString(36).substr(2, 9),
                shortCode: initialData ? initialData.shortCode : generateShortCode(),
                accessCode: privacy === 'private' ? (initialData?.accessCode || generateAccessCode()) : null,
                qrUrl: initialData ? initialData.qrUrl : `${window.location.origin}/join/${generateShortCode()}`
            }
        };

        const { data } = backendResponse;
        const eventData = {
            ...initialData,
            title,
            description,
            privacy,
            category,
            id: data.eventId,
            shortCode: data.shortCode,
            accessCode: data.accessCode,
            qrUrl: data.qrUrl,
            images: selectedFiles.filter(f => f.type === 'image').map(f => f.preview),
            videos: selectedFiles.filter(f => f.type === 'video').map(f => f.videoUrl || f.preview), // Fallback
            createdAt: initialData ? initialData.createdAt : new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        if (onEventCreated) {
            onEventCreated(eventData);
        } else {
            alert('Đăng thành công!');
            if (onBack) onBack();
        }
    };

    /**
     * Cleanup Object URLs on unmount to prevent memory leaks
     */
    useEffect(() => {
        return () => {
            selectedFiles.forEach(file => {
                if (file.preview && file.preview.startsWith('blob:')) {
                    URL.revokeObjectURL(file.preview);
                }
                if (file.videoUrl && file.videoUrl.startsWith('blob:')) {
                    URL.revokeObjectURL(file.videoUrl);
                }
            });
        };
    }, [selectedFiles]);

    return {
        // State
        privacy, setPrivacy,
        category, setCategory,
        title, setTitle,
        description, setDescription,
        selectedFiles,

        // UI State Handlers
        showPrivacyDropdown, setShowPrivacyDropdown,
        showCategoryDropdown, setShowCategoryDropdown,
        showMediaSheet, setShowMediaSheet,
        showDescriptionEditor, setShowDescriptionEditor,
        titleError, setTitleError,
        isInputFocused, setIsInputFocused,

        // Action Handlers
        handleFileSelect,
        handleRemoveFile,
        handleSubmit
    };
};
