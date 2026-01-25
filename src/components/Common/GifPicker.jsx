import React, { Suspense, lazy } from 'react';
import { X } from 'lucide-react';

// Lazy load the content component
const LazyGifContent = lazy(() => import('./GifPickerContent'));

const GifPicker = ({ isOpen, onClose, onSelect }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="absolute inset-0" onClick={onClose}></div>
            <div className="relative w-full bg-white rounded-t-3xl shadow-2xl h-[70vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 shrink-0">
                    <div className="w-8"></div>
                    <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto" />
                    <button onClick={onClose} className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                        <X className="w-5 h-5 text-gray-600" />
                    </button>
                </div>

                {/* Lazy Load content wrapper */}
                <Suspense fallback={
                    <div className="flex-1 flex items-center justify-center">
                        <div className="w-8 h-8 border-2 border-[#ff5722] rounded-full animate-spin border-t-transparent" />
                    </div>
                }>
                    <LazyGifContent onSelect={onSelect} />
                </Suspense>
            </div>
        </div>
    );
};

export default GifPicker;
