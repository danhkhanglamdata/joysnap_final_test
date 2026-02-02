import React, { useState, useEffect } from 'react';

const StepName = ({ onNext, initialData }) => {
    const [firstName, setFirstName] = useState(initialData?.firstName || '');
    const [lastName, setLastName] = useState(initialData?.lastName || '');

    const isValid = firstName.trim().length > 0;

    const handleSubmit = () => {
        if (isValid) {
            onNext({ firstName, lastName });
        }
    };

    return (
        <div className="flex flex-col h-full animate-fade-in">
            <div className="space-y-5 sm:space-y-6 mt-4">
                <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Tên <span className="text-red-500">*</span></label>
                    <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Nhập tên của bạn"
                        className="w-full bg-white text-gray-900 placeholder-gray-400 px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl text-base sm:text-lg outline-none transition-all font-medium border border-gray-200 focus:border-[#ff5722]"
                    />
                </div>

                <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Họ</label>
                    <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Nhập họ (tuỳ chọn)"
                        className="w-full bg-white text-gray-900 placeholder-gray-400 px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl text-base sm:text-lg outline-none transition-all font-medium border border-gray-200 focus:border-[#ff5722]"
                    />
                </div>
            </div>

            <button
                onClick={handleSubmit}
                disabled={!isValid}
                className={`w-full py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all transform active:scale-[0.98] mt-8 ${isValid
                    ? 'bg-[#ff5722] text-white hover:bg-[#f4511e] shadow-lg shadow-orange-500/20'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
            >
                Tiếp Tục
            </button>
        </div>
    );
};

export default StepName;
