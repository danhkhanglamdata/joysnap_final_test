import React from 'react';
import { ImageIcon, Camera, FileVideo } from 'lucide-react';

/**
 * MediaPickerSheet
 * Bottom sheet hiển thị các tùy chọn chọn media (Thư viện, Camera Trước, Camera Sau, Video)
 *
 * Props:
 * @param {boolean} isOpen - Trạng thái hiển thị sheet
 * @param {Function} onClose - Hàm đóng sheet
 * @param {Function} onSelectLibrary - Handler chọn ảnh từ thư viện
 * @param {Function} onSelectCameraFront - Handler mở camera trước (selfie)
 * @param {Function} onSelectCameraBack - Handler mở camera sau
 * @param {Function} onSelectVideo - Handler chọn video
 */
const MediaPickerSheet = ({ isOpen, onClose, onSelectLibrary, onSelectCameraFront, onSelectCameraBack, onSelectVideo }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            {/* Backdrop click to close */}
            <div
                className="absolute inset-0"
                onClick={onClose}
            ></div>

            {/* Sheet Content */}
            <div className="relative w-full bg-white rounded-t-2xl p-4 animate-in slide-in-from-bottom duration-300">
                {/* Drag Handle */}
                <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6"></div>

                <div className="space-y-2">
                    {/* Thư viện ảnh */}
                    <button
                        onClick={onSelectLibrary}
                        className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors"
                    >
                        <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                            <ImageIcon className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="text-left">
                            <h3 className="font-semibold text-gray-900">Thư viện ảnh</h3>
                            <p className="text-xs text-gray-500">Chọn ảnh từ thư viện</p>
                        </div>
                    </button>

                    {/* Chụp ảnh - Camera Trước (Selfie) */}
                    <button
                        onClick={onSelectCameraFront}
                        className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors"
                    >
                        <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center">
                            <Camera className="w-6 h-6 text-purple-600" />
                        </div>
                        <div className="text-left">
                            <h3 className="font-semibold text-gray-900">Camera trước (Selfie)</h3>
                            <p className="text-xs text-gray-500">Chụp ảnh bằng camera trước</p>
                        </div>
                    </button>

                    {/* Chụp ảnh - Camera Sau */}
                    <button
                        onClick={onSelectCameraBack}
                        className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors"
                    >
                        <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center">
                            <Camera className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div className="text-left">
                            <h3 className="font-semibold text-gray-900">Camera sau</h3>
                            <p className="text-xs text-gray-500">Chụp ảnh bằng camera sau</p>
                        </div>
                    </button>

                    {/* Video */}
                    <button
                        onClick={onSelectVideo}
                        className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors"
                    >
                        <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                            <FileVideo className="w-6 h-6 text-green-600" />
                        </div>
                        <div className="text-left">
                            <h3 className="font-semibold text-gray-900">Chọn video</h3>
                            <p className="text-xs text-gray-500">Chọn video từ thư viện</p>
                        </div>
                    </button>
                </div>

                {/* Cancel Button */}
                <button
                    onClick={onClose}
                    className="w-full mt-4 py-3 bg-gray-100 font-semibold text-gray-900 rounded-xl hover:bg-gray-200"
                >
                    Hủy
                </button>
            </div>
        </div>
    );
};

export default MediaPickerSheet;
