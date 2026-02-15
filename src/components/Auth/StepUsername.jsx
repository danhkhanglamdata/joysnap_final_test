import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, XCircle, Loader2, Eye, EyeOff, User, Lock } from 'lucide-react';
import { getUsernameSuggestion, register } from '../../services/authService';
import { checkUsernameAvailability } from '../../services/mockAuthService';

const StepUsername = ({ onNext, firstName = '', lastName = '', birthDate = '' }) => {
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

    // Registration State
    const [isRegistering, setIsRegistering] = useState(false);
    const [registrationError, setRegistrationError] = useState('');

    // Store the initial suggestion to compare later
    const initialSuggestionRef = useRef('');

    // Generate suggestion on mount
    const suggestionAttemptedRef = useRef(false);

    // Generate suggestion on mount (ONCE only)
    useEffect(() => {
        // Only generate if we haven't tried yet, AND we have name data
        if (!suggestionAttemptedRef.current && (firstName || lastName)) {
            suggestionAttemptedRef.current = true; // Mark as attempted

            const fetchSuggestion = async () => {
                try {
                    const fullName = `${firstName.trim()}${lastName.trim().toLowerCase()}`;
                    const suggestion = await getUsernameSuggestion(fullName);

                    setUsername(suggestion);
                    initialSuggestionRef.current = suggestion;
                    // Immediate check
                    checkAvailability(suggestion, true);
                } catch (error) {
                    console.error('Failed to get username suggestion:', error);
                }
            };

            fetchSuggestion();
        }
    }, [firstName, lastName]); // Removed username from deps to prevent re-suggest on clear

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
        // Enhanced Validation: Length >= 8 AND chars + numbers
        const hasLetter = /[a-zA-Z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        const isLengthValid = password.length >= 8;

        const isValid = isLengthValid && hasLetter && hasNumber;
        setIsPasswordValid(isValid);

        if (password.length > 0 && !isValid) {
            if (!isLengthValid) {
                setPasswordError('Mật khẩu phải có ít nhất 8 ký tự');
            } else if (!hasLetter || !hasNumber) {
                setPasswordError('Mật khẩu phải bao gồm cả chữ và số');
            }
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

    const handleNext = async () => {
        if (!isValid) return;

        setIsRegistering(true);
        setRegistrationError('');

        try {
            // Call register API
            const registerResult = await register({
                firstName,
                lastName,
                username,
                password,
                birthDate
            });

            if (registerResult.success) {
                // Pass username, password, and userId to next step
                onNext({
                    username,
                    password,
                    userId: registerResult.userId
                });
            } else {
                setRegistrationError('Đăng ký thất bại. Vui lòng thử lại.');
                setIsRegistering(false);
            }
        } catch (error) {
            console.error('Registration error:', error);
            setRegistrationError(error.message || 'Đăng ký thất bại. Vui lòng thử lại.');
            setIsRegistering(false);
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
                            disabled={isRegistering}
                            className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 pl-12 pr-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white disabled:opacity-50"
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
                            disabled={isRegistering}
                            className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 pl-12 pr-12 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white disabled:opacity-50"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            disabled={isRegistering}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-black transition-colors disabled:opacity-50"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>

                    {/* Password Rules Feedback */}
                    <div className="mt-3 space-y-1">
                        <div className={`text-[11px] flex items-center gap-1.5 font-medium transition-colors ${password.length >= 8 && /[a-zA-Z]/.test(password) && /[0-9]/.test(password) ? 'text-green-600' : 'text-gray-400'}`}>
                            {isPasswordValid ? <CheckCircle2 className="w-3 h-3" /> : <div className={`w-3 h-3 rounded-full border ${password.length > 0 ? 'border-red-400 bg-red-100' : 'border-gray-200'}`} />}
                            <span className={password.length > 0 && !isPasswordValid ? 'text-red-500' : ''}>Tối thiểu 8 ký tự, bao gồm chữ và số</span>
                        </div>
                    </div>
                </div>

                {/* Registration Error */}
                {registrationError && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                        <p className="text-sm text-red-500 font-medium text-center">{registrationError}</p>
                    </div>
                )}

            </div>

            <button
                onClick={handleNext}
                disabled={!isValid || isRegistering}
                className={`w-full py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all transform active:scale-[0.98] mt-8 ${isValid && !isRegistering
                    ? 'bg-[#ff5722] text-white hover:bg-[#f4511e] shadow-lg shadow-orange-500/20'
                    : 'bg-gray-100 cursor-not-allowed text-gray-400'
                    }`}
            >
                {isRegistering ? (
                    <div className="flex items-center justify-center gap-2">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Đang đăng ký...</span>
                    </div>
                ) : (
                    'Tiếp Tục'
                )}
            </button>
        </div>
    );
};

export default StepUsername;
