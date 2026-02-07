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

        try {
            // Import API functions
            const { uploadMedia, createEvent } = await import('../services/eventService');
            const { EVENT_TYPES } = await import('../services/eventService');

            // Map category to EVENT_TYPE
            const categoryToEventType = {
                'family': EVENT_TYPES.FAMILY,
                'friends': EVENT_TYPES.FRIENDS,
                'work': EVENT_TYPES.WORK,
                'travel': EVENT_TYPES.TRAVEL,
                'individual': EVENT_TYPES.INDIVIDUAL,
                'other': EVENT_TYPES.OTHER
            };

            let mediaIds = [];

            // Step 1: Upload media files if any
            const filesToUpload = selectedFiles.filter(f => !f.isExisting && f.file);
            if (filesToUpload.length > 0) {
                const files = filesToUpload.map(f => f.file);
                const uploadResult = await uploadMedia(files);
                mediaIds = uploadResult.media.map(m => m.id);
            }

            // Step 2: Create event
            const eventData = {
                name: title,
                description: description || '',
                isPrivate: privacy === 'private',
                eventType: categoryToEventType[category] || EVENT_TYPES.OTHER,
                mediaIds: mediaIds
            };

            const result = await createEvent(eventData);

            if (result.success) {
                console.log('Event created successfully, ID:', result.eventId);
                if (onEventCreated) {
                    onEventCreated({ eventId: result.eventId });
                } else if (onBack) {
                    onBack();
                }
            }
        } catch (error) {
            console.error('Submit error:', error);
            alert('Có lỗi xảy ra khi tạo event. Vui lòng thử lại.');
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
