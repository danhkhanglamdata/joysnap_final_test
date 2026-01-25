import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { X, Camera, SwitchCamera, Repeat2 } from 'lucide-react';

const CameraModal = ({ isOpen, onClose, onCapture }) => {
    const webcamRef = useRef(null);
    const [facingMode, setFacingMode] = useState('user'); // 'user' (front) or 'environment' (back)
    const [imgSrc, setImgSrc] = useState(null);

    // Toggle Front/Back Camera
    const toggleCamera = () => {
        setFacingMode(prev => (prev === 'user' ? 'environment' : 'user'));
    };

    // Capture Photo
    const capture = useCallback(() => {
        const imageSrc = webcamRef.current.getScreenshot();
        setImgSrc(imageSrc);
    }, [webcamRef]);

    // Retake Photo
    const retake = () => {
        setImgSrc(null);
    };

    // Confirm Photo
    const confirmPhoto = async () => {
        if (!imgSrc) return;

        // Convert Base64 to File
        try {
            const res = await fetch(imgSrc);
            const blob = await res.blob();
            const file = new File([blob], `camera_${Date.now()}.jpg`, { type: 'image/jpeg' });
            onCapture(file);
            onClose();
        } catch (error) {
            console.error("Error converting image:", error);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col">
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10">
                <button onClick={onClose} className="p-2 bg-black/40 rounded-full text-white backdrop-blur-sm">
                    <X className="w-6 h-6" />
                </button>
                <button onClick={toggleCamera} className="p-2 bg-black/40 rounded-full text-white backdrop-blur-sm">
                    <SwitchCamera className="w-6 h-6" />
                </button>
            </div>

            {/* Camera View / Preview */}
            <div className="flex-1 relative bg-black flex items-center justify-center overflow-hidden">
                {!imgSrc ? (
                    <Webcam
                        audio={false}
                        ref={webcamRef}
                        screenshotFormat="image/jpeg"
                        videoConstraints={{
                            facingMode: facingMode
                        }}
                        mirrored={facingMode === 'user'} // Auto-mirror if front camera
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <img src={imgSrc} alt="Preview" className="w-full h-full object-contain" />
                )}
            </div>

            {/* Footer / Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-8 pb-10 flex justify-center items-center bg-gradient-to-t from-black/80 to-transparent">
                {!imgSrc ? (
                    <button
                        onClick={capture}
                        className="w-20 h-20 border-4 border-white rounded-full p-1 flex items-center justify-center"
                    >
                        <div className="w-full h-full bg-white rounded-full active:scale-90 transition-transform"></div>
                    </button>
                ) : (
                    <div className="flex gap-6 w-full max-w-xs">
                        <button
                            onClick={retake}
                            className="flex-1 py-3 bg-white/20 backdrop-blur-md text-white font-semibold rounded-xl"
                        >
                            Chụp lại
                        </button>
                        <button
                            onClick={confirmPhoto}
                            className="flex-1 py-3 bg-[#ff5722] text-white font-semibold rounded-xl shadow-lg"
                        >
                            Sử dụng ảnh
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CameraModal;
