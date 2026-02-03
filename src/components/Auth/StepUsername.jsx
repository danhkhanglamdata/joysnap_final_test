import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, XCircle, Loader2, Eye, EyeOff, User, Lock } from 'lucide-react';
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
    // Generate suggestion on mount
    useEffect(() => {
        // Only generate if username is empty and we have at least a first name
        if (!username && (firstName || lastName)) {
            const cleanName = (str) => {
                if (!str) return '';
                // Remove accents, spaces, special chars, toLower
                return str.normalize("NFD")
                    .replace(/[\u0300-\u036f]/g, "")
                    .replace(/[^a-zA-Z0-9]/g, "")
                    .toLowerCase();
            };

            const f = cleanName(firstName);
            const l = cleanName(lastName);

            if (f || l) {
                // Generate suggestion: last + first + random 2 digits
                const suggestion = `${l}${f}${Math.floor(Math.random() * 90) + 10}`;
                setUsername(suggestion);
                initialSuggestionRef.current = suggestion;
                // Immediate check
                checkAvailability(suggestion, true);
            }
        }
    }, [firstName, lastName, username]); // Added username to deps to ensure it doesn't loop (guarded by !username)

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
        // Simplified Validation: Only check length >= 8
        const isValid = password.length >= 8;
        setIsPasswordValid(isValid);

        if (password.length > 0 && !isValid) {
            setPasswordError('Mật khẩu phải có ít nhất 8 ký tự');
        } else {
            setPasswordError('');
        }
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
            <div className="space-y-6 mt-4">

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
                                setUsername(e.target.value.replace(/[^\x00-\x7F]/g, "").toLowerCase().replace(/\s/g, ''));
                                setIsAvailable(null);
                            }}
                            placeholder="Chọn tên đăng nhập"
                            className="w-full bg-white text-gray-900 placeholder-gray-400 pl-12 pr-4 py-3 sm:py-3.5 rounded-xl text-base sm:text-lg outline-none transition-all font-medium border border-gray-200 focus:border-[#ff5722]"
                        />
                    </div>
                    {/* Feedback Message */}
                    <div className="flex items-center gap-2 mt-2 ml-1 min-h-[20px]">
                        {isChecking && <Loader2 className="h-4 w-4 text-gray-400 animate-spin" />}
                        {!isChecking && isAvailable === true && <CheckCircle2 className="h-4 w-4 text-green-500 animate-scale-in" />}
                        {!isChecking && isAvailable === false && <XCircle className="h-4 w-4 text-red-500 animate-scale-in" />}

                        <p className={`text-xs font-medium transition-all ${isAvailable === false ? 'text-red-500' :
                            isAvailable === true ? 'text-green-500' : 'text-gray-500'
                            }`}>
                            {checkMessage || 'Tên đăng nhập là duy nhất trong hệ thống'}
                        </p>
                    </div>
                </div>

                {/* Password Input */}
                <div>
                    <div className="flex justify-between items-center mb-1.5 sm:mb-2 ml-1">
                        <label className="block text-[11px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider">Mật khẩu</label>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value.replace(/[^\x00-\x7F]/g, ""))}
                            placeholder="Tạo mật khẩu"
                            className="w-full bg-white text-gray-900 placeholder-gray-400 pl-12 pr-12 py-3 sm:py-3.5 rounded-xl text-base sm:text-lg outline-none transition-all font-medium border border-gray-200 focus:border-[#ff5722]"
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
                    </div>
                </div>

            </div>

            <button
                onClick={() => onNext({ username, password })}
                disabled={!isValid}
                className={`w-full py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all transform active:scale-[0.98] mt-8 ${isValid
                    ? 'bg-[#ff5722] text-white hover:bg-[#f4511e] shadow-lg shadow-orange-500/20'
                    : 'bg-gray-100 cursor-not-allowed text-gray-400'
                    }`}
            >
                Tiếp Tục
            </button>
        </div>
    );
};

export default StepUsername;
