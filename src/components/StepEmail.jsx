import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

const StepEmail = ({ onNext }) => {
    const [email, setEmail] = useState('');

    // Simulate validation
    const showSuccess = email.length > 5 && email.includes('@');

    return (
        <div className="flex flex-col h-full animate-slide-in">
            <div className="flex-1 mt-8 sm:mt-10 space-y-4">
                <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Nhập địa chỉ email"
                        className="w-full bg-white text-black placeholder-gray-400 px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl text-base sm:text-lg outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                    />
                </div>

                {/* Validation/Status Message */}
                {showSuccess && (
                    <div className="flex items-center gap-2 text-green-500 animate-fade-in px-1">
                        <CheckCircle2 size={16} className="fill-current text-background" />
                        <span className="text-[11px] sm:text-xs font-medium">Tên đăng nhập đã có sẵn</span>
                    </div>
                )}
            </div>

            <button
                onClick={onNext}
                disabled={!email}
                className={`w-full py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all transform active:scale-[0.98] ${email
                        ? 'bg-[#1a1a1c] text-white hover:bg-black shadow-lg shadow-black/20'
                        : 'bg-[#1a1a1c]/50 cursor-not-allowed text-gray-400'
                    }`}
            >
                Tiếp Tục
            </button>
        </div>
    );
};

export default StepEmail;
