import React, { useState, useEffect, useContext } from 'react';
import { User, Calendar, Mail, CheckCircle2, AlertCircle, Loader2, Lock, Eye, EyeOff } from 'lucide-react';
import { getUsernameSuggestion, register, activateAccount } from '../../../services/authService';
import { checkUsernameAvailability } from '../../../services/mockAuthService'; // Keep for checkUsernameAvailability if implementation is still mock-based or move to real service if available
// Actually Mobile StepUsername uses mockAuthService for checkUsernameAvailability, so we keep it or change if we want real check.
// Checking Mobile StepUsername: line 4: import { checkUsernameAvailability } from '../../services/mockAuthService';
// So we keep using mock for availability check as per Mobile implementation for now, OR better, check if authService has it?
// Mobile StepUsername uses import { getUsernameSuggestion, register } from '../../services/authService';
// and import { checkUsernameAvailability } from '../../services/mockAuthService';
// Wait, I should check if authService has checkUsernameAvailability?
// I viewed authService.js and it DOES NOT have checkUsernameAvailability. It has getUsernameSuggestion.
// So availability check is indeed mock or missing in real service. I will stick to what Mobile does.

import { AuthContext } from '../../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

// ============ STEP 1: NAME ============
export const DesktopStepName = ({ onNext, initialData }) => {
    const [firstName, setFirstName] = useState(initialData?.firstName || '');
    const [lastName, setLastName] = useState(initialData?.lastName || '');
    const isValid = firstName.trim().length > 0;

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Tên <span className="text-red-500">*</span></label>
                    <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Tên của bạn"
                        className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                        autoFocus
                    />
                </div>
                <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Họ</label>
                    <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Họ (tuỳ chọn)"
                        className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                    />
                </div>
            </div>

            <button
                onClick={() => onNext({ firstName, lastName })}
                disabled={!isValid}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${isValid
                    ? 'bg-[#ff5722] text-white hover:bg-[#f4511e] shadow-lg shadow-orange-500/20 active:scale-[0.98]'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
            >
                Tiếp tục
            </button>
        </div>
    );
};

// ============ STEP 2: DOB ============
export const DesktopStepDOB = ({ onNext, initialData }) => {
    // Parse initial data if exists
    const parseInitialDate = () => {
        if (!initialData?.dob) return { d: '', m: '', y: '' };
        const [year, month, day] = initialData.dob.split('-');
        return { d: parseInt(day).toString(), m: parseInt(month).toString(), y: year };
    };

    const initial = parseInitialDate();
    const [day, setDay] = useState(initial.d);
    const [month, setMonth] = useState(initial.m);
    const [year, setYear] = useState(initial.y);

    // Generate ranges
    const currentYear = new Date().getFullYear();
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const months = Array.from({ length: 12 }, (_, i) => i + 1);
    const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

    const isValidDate = () => {
        if (!day || !month || !year) return false;
        const d = parseInt(day);
        const m = parseInt(month);
        const y = parseInt(year);
        const date = new Date(y, m - 1, d);
        return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
    };

    const handleNext = () => {
        if (isValidDate()) {
            // Format to YYYY-MM-DD for consistency with backend expectation
            const formattedDate = `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
            onNext({ dob: formattedDate });
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Ngày sinh <span className="text-red-500">*</span></label>

                <div className="grid grid-cols-3 gap-3">
                    {/* DAY */}
                    <div className="relative">
                        <select
                            value={day}
                            onChange={(e) => setDay(e.target.value)}
                            className="w-full bg-gray-100 text-gray-900 px-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white appearance-none cursor-pointer"
                        >
                            <option value="" disabled>Ngày</option>
                            {days.map(d => (
                                <option key={d} value={d}>{d}</option>
                            ))}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>

                    {/* MONTH */}
                    <div className="relative">
                        <select
                            value={month}
                            onChange={(e) => setMonth(e.target.value)}
                            className="w-full bg-gray-100 text-gray-900 px-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white appearance-none cursor-pointer"
                        >
                            <option value="" disabled>Tháng</option>
                            {months.map(m => (
                                <option key={m} value={m}>Tháng {m}</option>
                            ))}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>

                    {/* YEAR */}
                    <div className="relative">
                        <select
                            value={year}
                            onChange={(e) => setYear(e.target.value)}
                            className="w-full bg-gray-100 text-gray-900 px-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white appearance-none cursor-pointer"
                        >
                            <option value="" disabled>Năm</option>
                            {years.map(y => (
                                <option key={y} value={y}>{y}</option>
                            ))}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>
                </div>

                <p className="text-xs text-gray-500 mt-2 ml-1">
                    Thông tin này giúp chúng tôi mang đến trải nghiệm phù hợp với lứa tuổi của bạn.
                </p>
            </div>

            <button
                onClick={handleNext}
                disabled={!isValidDate()}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${isValidDate()
                    ? 'bg-[#ff5722] text-white hover:bg-[#f4511e] shadow-lg shadow-orange-500/20 active:scale-[0.98]'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
            >
                Tiếp tục
            </button>
        </div>
    );
};

// ============ STEP 3: USERNAME & REGISTER ============
export const DesktopStepUsername = ({ onNext, firstName, lastName, birthDate }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    // Validation
    const [isChecking, setIsChecking] = useState(false);
    const [isValidUser, setIsValidUser] = useState(null);
    const [userMessage, setUserMessage] = useState('');

    // Registration
    const [isRegistering, setIsRegistering] = useState(false);
    const [registrationError, setRegistrationError] = useState('');

    const suggestionAttemptedRef = React.useRef(false);

    // Generate suggestion (ONCE)
    useEffect(() => {
        if (!suggestionAttemptedRef.current && (firstName || lastName)) {
            suggestionAttemptedRef.current = true;
            const fetchSuggestion = async () => {
                try {
                    const fullName = `${firstName.trim()}${lastName.trim().toLowerCase()}`;
                    const suggestion = await getUsernameSuggestion(fullName);
                    setUsername(suggestion);
                    checkUsername(suggestion);
                } catch (error) {
                    console.error('Failed to get username suggestion:', error);
                }
            };
            fetchSuggestion();
        }
    }, [firstName, lastName]);

    // Check username debounce
    useEffect(() => {
        setIsValidUser(null);
        setUserMessage('');
        const timer = setTimeout(() => {
            if (username.length >= 3) checkUsername(username);
        }, 800);
        return () => clearTimeout(timer);
    }, [username]);

    const checkUsername = async (val) => {
        setIsChecking(true);
        const result = await checkUsernameAvailability(val);
        setIsChecking(false);
        setIsValidUser(result.isAvailable);
        setUserMessage(result.message);
    };

    const handleRegister = async () => {
        setIsRegistering(true);
        setRegistrationError('');

        try {
            // Call register API
            const registerResult = await register({
                firstName,
                lastName,
                username,
                password,
                birthDate // Ensure this is YYYY-MM-DD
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
            }
        } catch (error) {
            console.error('Registration error:', error);
            setRegistrationError(error.message || 'Đăng ký thất bại. Vui lòng thử lại.');
        } finally {
            setIsRegistering(false);
        }
    };

    const isValidPassword = password.length >= 8 && /[a-zA-Z]/.test(password) && /[0-9]/.test(password);
    const isValid = isValidUser === true && isValidPassword;

    return (
        <div className="space-y-5 animate-fade-in">
            {/* Username */}
            <div>
                <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Tên đăng nhập</label>
                <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value.replace(/[^\x00-\x7F]/g, "").toLowerCase().replace(/\s/g, ''))}
                        className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 pl-12 pr-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                        placeholder="username"
                        disabled={isRegistering}
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        {isChecking && <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />}
                        {!isChecking && isValidUser === true && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                        {!isChecking && isValidUser === false && <AlertCircle className="w-5 h-5 text-red-500" />}
                    </div>
                </div>
                <p className={`text-xs mt-1.5 ml-1 font-medium ${isValidUser === false ? 'text-red-500' : 'text-gray-500'}`}>
                    {userMessage || "Tên đăng nhập viết liền không dấu."}
                </p>
            </div>

            {/* Password */}
            <div>
                <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Mật khẩu</label>
                <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value.replace(/[^\x00-\x7F]/g, ""))}
                        placeholder="Mật khẩu (tối thiểu 8 ký tự)"
                        className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 pl-12 pr-12 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                        disabled={isRegistering}
                    />
                    <button
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        tabIndex="-1"
                        type="button"
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                </div>
            </div>
            {/* Password Validation Message */}
            <div className="mt-1.5 ml-1 flex items-center gap-1.5">
                {isValidPassword ? (
                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                ) : (
                    <div className={`w-3 h-3 rounded-full border ${password.length > 0 ? 'border-red-400 bg-red-50' : 'border-gray-200'}`} />
                )}
                <span className={`text-xs font-medium transition-colors ${isValidPassword ? 'text-green-600' : (password.length > 0 ? 'text-red-500' : 'text-gray-400')}`}>
                    Tối thiểu 8 ký tự, bao gồm chữ và số
                </span>
            </div>


            {/* Registration Error */}
            {
                registrationError && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                        <p className="text-sm text-red-500 font-medium text-center">{registrationError}</p>
                    </div>
                )
            }

            <button
                onClick={handleRegister}
                disabled={!isValid || isRegistering}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all mt-4 flex items-center justify-center gap-2 ${isValid && !isRegistering
                    ? 'bg-[#ff5722] text-white hover:bg-[#f4511e] shadow-lg shadow-orange-500/20 active:scale-[0.98]'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
            >
                {isRegistering ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Đang đăng ký...</span>
                    </>
                ) : (
                    'Tiếp tục'
                )}
            </button>
        </div >
    );
};

// ============ STEP 4: EMAIL & ACTIVATE ============
export const DesktopStepEmail = ({ onNext, registrationData }) => {
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const [email, setEmail] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState('');
    const [isValidEmail, setIsValidEmail] = useState(false);

    useEffect(() => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setIsValidEmail(emailRegex.test(email));
        setError('');
    }, [email]);

    const handleComplete = async () => {
        if (!isValidEmail) return;

        if (!registrationData || !registrationData.userId) {
            setError('Thiếu thông tin đăng ký. Vui lòng thử lại.');
            return;
        }

        setIsProcessing(true);
        setError('');

        try {
            // Step 1: Activate account
            await activateAccount(registrationData.userId, email);

            // Step 2: Auto-login
            const loginResult = await login(registrationData.username, registrationData.password);

            if (loginResult.success) {
                navigate('/');
            } else {
                setError('Kích hoạt thành công! Vui lòng đăng nhập.');
                setTimeout(() => navigate('/login'), 2000);
            }
        } catch (err) {
            console.error('Activation flow error:', err);
            setError(err.message || 'Đã có lỗi xảy ra. Vui lòng thử lại.');
            setIsProcessing(false);
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Email xác thực</label>
                <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 pl-12 pr-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                        disabled={isProcessing}
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        {isProcessing && <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />}
                        {!isProcessing && isValidEmail && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                    </div>
                </div>
                <p className="text-xs text-gray-500 mt-2 ml-1">
                    Email dùng để lấy lại mật khẩu và nhận thông báo.
                </p>
                {/* Error Message */}
                {error && (
                    <div className="mt-3 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                        <p className="text-sm text-red-500 font-medium text-center">{error}</p>
                    </div>
                )}
            </div>

            <button
                onClick={handleComplete}
                disabled={!isValidEmail || isProcessing}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${isValidEmail && !isProcessing
                    ? 'bg-[#ff5722] text-white hover:bg-[#f4511e] shadow-lg shadow-orange-500/20 active:scale-[0.98]'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
            >
                {isProcessing ? 'Đang xử lý...' : 'Hoàn tất đăng ký'}
            </button>
        </div>
    );
};
