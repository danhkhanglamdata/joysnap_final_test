import { useState, useRef, useEffect } from 'react';
import { generateShortCode } from '../utils/generateShortCode';
import { generateAccessCode } from '../utils/generateAccessCode';
import { generateVideoThumbnail } from '../utils/fileUtils';

/**
 * useCreateEvent Hook
 * Handles logic for CreateEvent component
 */
export const useCreateEvent = (onEventCreated, onBack) => {
    // ============ STATE ============
    const [privacy, setPrivacy] = useState('public');
    const [category, setCategory] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [selectedFiles, setSelectedFiles] = useState([]);

    // UI States
    const [showPrivacyDropdown, setShowPrivacyDropdown] = useState(false);
    const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
    const [showMediaSheet, setShowMediaSheet] = useState(false);
    const [showDescriptionEditor, setShowDescriptionEditor] = useState(false);
    const [titleError, setTitleError] = useState('');
    const [isInputFocused, setIsInputFocused] = useState(false);

    // ============ HANDLERS ============

    /**
     * Handle File Selection
     * Uses generic fileUtils for thumbnail generation
     */
    const handleFileSelect = async (event, fileType) => {
        const files = Array.from(event.target.files);
        if (files.length === 0) return;

        // Validation logic similar to original component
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

        // Process files
        const newFiles = await Promise.all(
            files.map(async (file) => {
                let preview;
                let videoUrl = null;

                if (fileType === 'video') {
                    // Use the robust utility function
                    preview = await generateVideoThumbnail(file);
                    videoUrl = URL.createObjectURL(file);
                } else {
                    preview = URL.createObjectURL(file);
                }

                return {
                    file,
                    type: fileType,
                    preview,
                    videoUrl, // Only for video
                    name: file.name,
                    size: file.size,
                    id: Date.now() + Math.random()
                };
            })
        );

        setSelectedFiles(prev => [...prev, ...newFiles]);
        setShowMediaSheet(false);
    };

    /**
     * Remove file
     */
    const handleRemoveFile = (fileId) => {
        setSelectedFiles(prev => {
            const fileToRemove = prev.find(f => f.id === fileId);
            if (fileToRemove) {
                URL.revokeObjectURL(fileToRemove.preview);
                if (fileToRemove.videoUrl) URL.revokeObjectURL(fileToRemove.videoUrl);
            }
            return prev.filter(f => f.id !== fileId);
        });
    };

    /**
     * Handle Capture from CameraModal
     */
    const handleCapture = (file) => {
        const preview = URL.createObjectURL(file);
        const newFile = {
            file,
            type: 'image',
            preview,
            name: file.name,
            id: Date.now() + Math.random()
        };
        setSelectedFiles(prev => [...prev, newFile]);
        setShowMediaSheet(false);
    };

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
                eventId: 'evt_' + Math.random().toString(36).substr(2, 9),
                shortCode: generateShortCode(),
                accessCode: privacy === 'private' ? generateAccessCode() : null,
                qrUrl: `${window.location.origin}/join/${generateShortCode()}`
            }
        };

        const { data } = backendResponse;
        const eventData = {
            title,
            description,
            privacy,
            category,
            eventId: data.eventId,
            shortCode: data.shortCode,
            accessCode: data.accessCode,
            qrUrl: data.qrUrl,
            images: selectedFiles.filter(f => f.type === 'image').map(f => f.preview),
            videos: selectedFiles.filter(f => f.type === 'video').map(f => f.videoUrl),
            createdAt: new Date().toISOString()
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
        handleCapture,
        handleSubmit
    };
};
