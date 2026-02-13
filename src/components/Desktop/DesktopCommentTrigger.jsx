import React from 'react';
import { Plus, Share2 } from 'lucide-react';

const DesktopCommentTrigger = ({ onClick, onShareClick }) => {
    return (
        <div className="fixed bottom-10 right-10 z-50 flex flex-col gap-4 items-center">
            {/* Share Button (Optional) */}
            {onShareClick && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onShareClick();
                    }}
                    className="w-12 h-12 bg-white text-gray-600 rounded-full flex items-center justify-center shadow-lg hover:scale-110 hover:text-[#ff5722] active:scale-95 transition-all duration-300 group border border-gray-100"
                    title="Chia sẻ sự kiện"
                >
                    <Share2 className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
                </button>
            )}

            {/* Main Add Button */}
            <button
                onClick={onClick}
                className="w-16 h-16 bg-[#ff5722] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 hover:bg-[#f4511e] active:scale-95 transition-all duration-300 group"
                title="Chia sẻ cảm xúc"
            >
                <Plus className="w-8 h-8 transition-transform duration-300 group-hover:rotate-90" />
            </button>
        </div>
    );
};

export default DesktopCommentTrigger;
