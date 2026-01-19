import React, { useState } from 'react';

const StepName = ({ onNext }) => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');

    const isValid = firstName.trim().length > 0;

    return (
        <div className="flex flex-col h-full animate-fade-in">
            <div className="flex-1 space-y-5 sm:space-y-6 mt-8 sm:mt-10">
                <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Tên</label>
                    <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Nhập tên"
                        className="w-full bg-white text-black placeholder-gray-400 px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl text-base sm:text-lg outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                    />
                </div>

                <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Họ</label>
                    <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Nhập họ (tuỳ chọn)"
                        className="w-full bg-white/10 backdrop-blur-sm border border-white/10 text-white placeholder-gray-500 px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl text-base sm:text-lg outline-none focus:bg-white focus:text-black focus:placeholder-gray-400 transition-all font-medium"
                    />
                </div>
            </div>

            <button
                onClick={onNext}
                disabled={!isValid}
                className={`w-full py-3.5 sm:py-4 rounded-full font-bold text-white text-base sm:text-lg transition-all transform active:scale-[0.98] ${isValid
                        ? 'bg-[#1a1a1c] hover:bg-black shadow-lg shadow-black/20'
                        : 'bg-[#1a1a1c]/50 cursor-not-allowed text-gray-500'
                    }`}
            >
                Tiếp Tục
            </button>
        </div>
    );
};

export default StepName;
