import React, { useState, useEffect } from 'react';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

const StepEmail = ({ onNext }) => {
    const [email, setEmail] = useState('');
    const [isChecking, setIsChecking] = useState(false);
    const [isValid, setIsValid] = useState(null); // null, true, false
    const [message, setMessage] = useState('');

    // Debounced Check
    useEffect(() => {
        const timer = setTimeout(() => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(email)) {
                checkEmail(email);
            } else {
                setIsValid(null);
                setMessage('');
            }
        }, 800);

        return () => clearTimeout(timer);
    }, [email]);

    const checkEmail = (val) => {
        setIsChecking(true);
        // Simulate API
        setTimeout(() => {
            setIsChecking(false);
            if (val === 'registered@example.com') {
                setIsValid(false);
                setMessage('Email này đã được sử dụng');
            } else {
                setIsValid(true);
                setMessage('Email hợp lệ');
            }
        }, 1000);
    };

    const handleComplete = () => {
        if (isValid) {
            onNext({ email });
        }
    };

    return (
        <div className="flex flex-col h-full animate-slide-in">
            <div className="flex-1 mt-8 sm:mt-10 space-y-4">
                <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Email</label>
                    <div className="relative">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Nhập địa chỉ email"
                            className={`w-full bg-white text-black placeholder-gray-400 px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl text-base sm:text-lg outline-none focus:ring-2 focus:ring-[#ff5722]/50 transition-all font-medium ${isValid === false ? 'border-2 border-red-500' : ''}`}
                        />
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                            {isChecking && <Loader2 className="h-5 w-5 text-gray-400 animate-spin" />}
                            {!isChecking && isValid === true && <CheckCircle2 className="h-5 w-5 text-green-500 animate-scale-in" />}
                            {!isChecking && isValid === false && <AlertCircle className="h-5 w-5 text-red-500 animate-scale-in" />}
                        </div>
                    </div>
                    {/* Validation/Status Message */}
                    <p className={`text-xs mt-2 ml-1 font-medium transition-all ${isValid === false ? 'text-red-500' : isValid === true ? 'text-green-500' : 'text-gray-500'}`}>
                        {message}
                    </p>
                </div>
            </div>

            <button
                onClick={handleComplete}
                disabled={!isValid}
                className={`mt-auto w-full py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all transform active:scale-[0.98] mb-2 ${isValid
                    ? 'bg-[#ff5722] text-white hover:bg-[#f4511e] shadow-lg shadow-orange-500/20'
                    : 'bg-white/10 cursor-not-allowed text-gray-400'
                    }`}
            >
                Hoàn thành
            </button>
        </div>
    );
};

export default StepEmail;
