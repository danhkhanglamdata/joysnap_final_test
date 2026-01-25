import React, { useState } from 'react';
import { CheckCircle2, ChevronDown } from 'lucide-react';

const StepPassword = ({ onNext }) => {
    const [password, setPassword] = useState('');

    const minLength = password.length >= 8;

    return (
        <div className="flex flex-col h-full animate-slide-in">
            <div className="flex-1 mt-8 sm:mt-10 space-y-5 sm:space-y-6">
                <div>
                    <div className="flex justify-between items-center mb-1.5 sm:mb-2">
                        <label className="block text-[11px] sm:text-xs font-bold text-gray-400 ml-1 uppercase tracking-wider">Đổi mật khẩu</label>
                        <ChevronDown size={16} className="text-gray-500" />
                    </div>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Nhập mật khẩu"
                        className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl text-base sm:text-lg outline-none focus:bg-white focus:text-black focus:placeholder-gray-400 transition-all font-medium"
                    />
                </div>

                {/* Validation Criteria */}
                <div className={`flex items-center gap-2 transition-colors duration-300 px-1 ${minLength ? 'text-green-500' : 'text-gray-500'}`}>
                    <CheckCircle2 size={16} className={minLength ? "fill-current text-white" : ""} />
                    <span className="text-[11px] sm:text-xs font-medium">Mật khẩu của bạn phải có ít nhất 8 ký tự</span>
                </div>

                {/* Disclaimer */}
                <p className="text-[10px] text-gray-500 leading-relaxed px-1 mt-auto">
                    Thông qua việc chạm vào Tiếp tục, bạn đồng ý với các <span className="font-bold text-gray-300">điều khoản dịch vụ</span> và <span className="font-bold text-gray-300">chính sách quyền riêng tư</span> của chúng tôi.
                </p>
            </div>

            <button
                onClick={onNext} // In a real app, this would submit
                disabled={!minLength}
                className={`mt-auto w-full py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all transform active:scale-[0.98] mb-2 ${minLength
                    ? 'bg-[#1a1a1c] text-white hover:bg-black shadow-lg shadow-black/20'
                    : 'bg-[#1a1a1c]/50 cursor-not-allowed text-gray-400'
                    }`}
            >
                Đồng ý và tiếp tục
            </button>
        </div>
    );
};

export default StepPassword;
