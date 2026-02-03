import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { X, Camera, SwitchCamera, Repeat2 } from 'lucide-react';

const CameraModal = ({ isOpen, onClose, onCapture }) => {
    const webcamRef = useRef(null);
    const [facingMode, setFacingMode] = useState('user'); // 'user' (front) or 'environment' (back)
    const [imgSrc, setImgSrc] = useState(null);

    const [isMockMode, setIsMockMode] = useState(false);

    // Toggle Front/Back Camera
    const toggleCamera = () => {
        setFacingMode(prev => (prev === 'user' ? 'environment' : 'user'));
    };

    // Capture Photo
    const capture = useCallback(() => {
        if (isMockMode) {
            // Mock capture: use the placeholder image
            setImgSrc('https://images.unsplash.com/photo-1595431026909-786d5252b47e?w=800&q=80');
        } else if (webcamRef.current) {
            const imageSrc = webcamRef.current.getScreenshot();
            setImgSrc(imageSrc);
        }
    }, [webcamRef, isMockMode]);

    // Retake Photo
    const retake = () => {
        setImgSrc(null);
    };

    // Confirm Photo
    const confirmPhoto = async () => {
        if (!imgSrc) return;

        // Convert Base64/URL to File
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

    // Handle Camera Error (No device found)
    const handleCameraError = useCallback((error) => {
        console.warn("Camera error:", error);
        setIsMockMode(true); // Auto-switch to mock mode on error
    }, []);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col">
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10">
                <button onClick={onClose} className="p-2 bg-black/40 rounded-full text-white backdrop-blur-sm">
                    <X className="w-6 h-6" />
                </button>
                {/* Mock Mode Toggle (Hidden feature: Double click switch camera? Or just nice toggle) */}
                <div className="flex gap-2">
                    <button
                        onClick={() => setIsMockMode(!isMockMode)}
                        className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm ${isMockMode ? 'bg-[#ff5722] text-white' : 'bg-black/40 text-gray-400'}`}
                    >
                        {isMockMode ? 'MOCK ON' : 'DEV'}
                    </button>
                    <button onClick={toggleCamera} className="p-2 bg-black/40 rounded-full text-white backdrop-blur-sm">
                        <SwitchCamera className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Camera View / Preview */}
            <div className="flex-1 relative bg-black flex items-center justify-center overflow-hidden">
                {!imgSrc ? (
                    isMockMode ? (
                        <div className="w-full h-full relative">
                            <img
                                src="https://images.unsplash.com/photo-1595431026909-786d5252b47e?w=800&q=80"
                                alt="Mock Camera"
                                className="w-full h-full object-cover opacity-80"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <p className="text-white/50 font-bold text-xl uppercase tracking-widest">Mock Camera Mode</p>
                            </div>
                        </div>
                    ) : (
                        <Webcam
                            audio={false}
                            ref={webcamRef}
                            screenshotFormat="image/jpeg"
                            videoConstraints={{
                                facingMode: facingMode
                            }}
                            mirrored={facingMode === 'user'} // Auto-mirror if front camera
                            className="w-full h-full object-cover"
                            onUserMediaError={handleCameraError} // Handle no camera
                        />
                    )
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
