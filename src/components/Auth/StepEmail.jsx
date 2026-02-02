import React, { useState, useEffect } from 'react';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { validateEmailAvailability } from '../../services/mockAuthService';

const StepEmail = ({ onNext }) => {
    const [email, setEmail] = useState('');
    const [isChecking, setIsChecking] = useState(false);
    const [isValid, setIsValid] = useState(null); // null, true, false
    const [message, setMessage] = useState('');

    // Debounced Check
    useEffect(() => {
        // Reset state on typing
        setIsValid(null);
        setMessage('');

        const timer = setTimeout(() => {
            if (email.length > 5) { // Basic length check before calling service
                checkEmail(email);
            }
        }, 800);

        return () => clearTimeout(timer);
    }, [email]);

    const checkEmail = async (val) => {
        setIsChecking(true);
        setIsValid(null);

        // Call Mock Service
        const result = await validateEmailAvailability(val);

        setIsChecking(false);
        setIsValid(result.isValid);
        setMessage(result.message);
    };

    const handleComplete = () => {
        if (isValid) {
            onNext({ email });
        }
    };

    return (
        <div className="flex flex-col h-full animate-slide-in">
            <div className="space-y-4 mt-4">
                <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Email</label>
                    <div className="relative">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value.replace(/[^\x00-\x7F]/g, ""))}
                            placeholder="Nhập địa chỉ email"
                            className="w-full bg-white text-gray-900 placeholder-gray-400 px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl text-base sm:text-lg outline-none transition-all font-medium border border-gray-200 focus:border-[#ff5722]"
                        />
                    </div>
                    {/* Validation/Status Message */}
                    <div className="flex items-center gap-2 mt-2 ml-1 min-h-[20px]">
                        {isChecking && <Loader2 className="h-4 w-4 text-gray-400 animate-spin" />}
                        {!isChecking && isValid === true && <CheckCircle2 className="h-4 w-4 text-green-500 animate-scale-in" />}
                        {!isChecking && isValid === false && <AlertCircle className="h-4 w-4 text-red-500 animate-scale-in" />}

                        <p className={`text-xs font-medium transition-all ${isValid === false ? 'text-red-500' : isValid === true ? 'text-green-500' : 'text-gray-500'}`}>
                            {message}
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleComplete}
                    disabled={!isValid}
                    className={`w-full py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all transform active:scale-[0.98] mt-8 ${isValid
                        ? 'bg-[#ff5722] text-white hover:bg-[#f4511e] shadow-lg shadow-orange-500/20'
                        : 'bg-gray-100 cursor-not-allowed text-gray-400'
                        }`}
                >
                    Hoàn tất
                </button>
            </div>
        </div>
    );
};

export default StepEmail;
