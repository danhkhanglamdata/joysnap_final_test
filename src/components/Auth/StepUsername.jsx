import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, XCircle, Loader2, Eye, EyeOff, User } from 'lucide-react';
import { checkUsernameAvailability, validatePasswordStrength } from '../../services/mockAuthService';

const StepUsername = ({ onNext, firstName = '', lastName = '' }) => {
    // State
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const [isChecking, setIsChecking] = useState(false);
    const [isAvailable, setIsAvailable] = useState(null); // null, true, false
    const [checkMessage, setCheckMessage] = useState('');

    // Password Validation State
    const [passwordError, setPasswordError] = useState('');
    const [isPasswordValid, setIsPasswordValid] = useState(false);

    // Store the initial suggestion to compare later
    const initialSuggestionRef = useRef('');

    // Generate suggestion on mount
    useEffect(() => {
        if (!username && (firstName || lastName)) {
            // Remove Vietnamese accents and spaces
            const cleanName = (str) => {
                if (!str) return '';
                return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "").toLowerCase();
            };

            const suggestion = `${cleanName(lastName)}${cleanName(firstName)}${Math.floor(Math.random() * 100)}`;
            setUsername(suggestion);
            initialSuggestionRef.current = suggestion;
            // Trigger check for suggestion
            checkAvailability(suggestion, true);
        }
    }, [firstName, lastName]); // Added deps

    // Debounced Check Username
    useEffect(() => {
        const timer = setTimeout(() => {
            if (username.length >= 3) {
                checkAvailability(username, false);
            } else {
                setIsAvailable(null);
                setCheckMessage('');
            }
        }, 800);

        return () => clearTimeout(timer);
    }, [username]);

    // Check Password on change
    useEffect(() => {
        const { isValid, message } = validatePasswordStrength(password);
        setIsPasswordValid(isValid);
        setPasswordError(message); // Only show if not valid and typed something? 
        // Actually showing error always or conditionally? 
        // Let's keep it clean: show requirements
    }, [password]);

    const checkAvailability = async (val, isInitialCheck = false) => {
        setIsChecking(true);
        setIsAvailable(null);
        setCheckMessage('Đang kiểm tra...');

        // Call Mock Service
        const result = await checkUsernameAvailability(val);

        setIsChecking(false);
        setIsAvailable(result.isAvailable);

        if (!result.isAvailable) {
            setCheckMessage(result.message);
        } else {
            // Check if it matches the auto-suggestion pattern
            if (val === initialSuggestionRef.current) {
                setCheckMessage('Tên đăng nhập được gợi ý. Bạn có thể đổi.');
            } else {
                setCheckMessage(result.message);
            }
        }
    };

    const isValid = isAvailable === true && isPasswordValid;

    return (
        <div className="flex flex-col h-full animate-slide-in">
            <div className="flex-1 mt-6 sm:mt-8 space-y-6">

                {/* Username Input */}
                <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Tên đăng nhập</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => {
                                setUsername(e.target.value.toLowerCase().replace(/\s/g, ''));
                                setIsAvailable(null);
                            }}
                            placeholder="Chọn tên đăng nhập"
                            className={`w-full bg-white text-black placeholder-gray-400 pl-12 pr-4 py-3 sm:py-3.5 rounded-xl text-base sm:text-lg outline-none focus:ring-2 focus:ring-[#ff5722]/50 transition-all font-medium border-2 ${isAvailable === false ? 'border-red-500 focus:border-red-500' :
                                isAvailable === true ? 'border-green-500 focus:border-green-500' : 'border-transparent'
                                }`}
                        />
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                            {isChecking && <Loader2 className="h-5 w-5 text-gray-400 animate-spin" />}
                            {!isChecking && isAvailable === true && <CheckCircle2 className="h-5 w-5 text-green-500 animate-scale-in" />}
                            {!isChecking && isAvailable === false && <XCircle className="h-5 w-5 text-red-500 animate-scale-in" />}
                        </div>
                    </div>
                    {/* Feedback Message */}
                    <p className={`text-xs mt-2 ml-1 font-medium transition-all ${isAvailable === false ? 'text-red-500' :
                        isAvailable === true ? 'text-green-500' : 'text-gray-500'
                        }`}>
                        {checkMessage || 'Tên đăng nhập là duy nhất trong hệ thống'}
                    </p>
                </div>

                {/* Password Input */}
                <div>
                    <div className="flex justify-between items-center mb-1.5 sm:mb-2 ml-1">
                        <label className="block text-[11px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider">Mật khẩu</label>
                    </div>

                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Tạo mật khẩu"
                            className={`w-full bg-white text-black placeholder-gray-400 pl-4 pr-12 py-3 sm:py-3.5 rounded-xl text-base sm:text-lg outline-none focus:ring-2 focus:ring-[#ff5722]/50 transition-all font-medium border-2 border-transparent ${password.length > 0 && !isPasswordValid ? 'border-orange-200' : ''}`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-black transition-colors"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>

                    {/* Password Rules Feedback */}
                    <div className="mt-3 space-y-1">
                        <div className={`text-[11px] flex items-center gap-1.5 font-medium transition-colors ${password.length >= 8 ? 'text-green-600' : 'text-gray-400'}`}>
                            {password.length >= 8 ? <CheckCircle2 className="w-3 h-3" /> : <div className="w-3 h-3 rounded-full border border-gray-300" />}
                            <span>Tối thiểu 8 ký tự</span>
                        </div>
                        <div className={`text-[11px] flex items-center gap-1.5 font-medium transition-colors ${(/[a-zA-Z]/.test(password) && /[0-9]/.test(password)) ? 'text-green-600' : 'text-gray-400'}`}>
                            {(/[a-zA-Z]/.test(password) && /[0-9]/.test(password)) ? <CheckCircle2 className="w-3 h-3" /> : <div className="w-3 h-3 rounded-full border border-gray-300" />}
                            <span>Chứa cả chữ và số</span>
                        </div>
                    </div>
                </div>

            </div>

            {/* Submit Button */}
            <button
                onClick={() => onNext({ username, password })}
                disabled={!isValid}
                className={`mt-auto w-full py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all transform active:scale-[0.98] mb-2 ${isValid
                    ? 'bg-[#ff5722] text-white hover:bg-[#f4511e] shadow-lg shadow-orange-500/20'
                    : 'bg-white/10 cursor-not-allowed text-gray-500'
                    }`}
            >
                Tiếp Tục
            </button>
        </div>
    );
};

export default StepUsername;
