import React, { useState, useEffect, useContext } from 'react';
import { ChevronLeft, Eye, EyeOff, Lock, CheckCircle2, User, ArrowRight, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import { useUI } from '../../hooks/useUI';
import * as authService from '../../services/authService';


/**
 * LoginScreen
 * Supports: Username OR Email + Password
 * Forgot Password Flow: Email -> OTP -> Verify
 */
const LoginScreen = () => {
    const navigate = useNavigate();
    const { login, isAuthenticated, isLoading: isAuthLoading } = useContext(AuthContext);
    const { showToast } = useUI();

    // Redirect if already authenticated
    useEffect(() => {
        if (!isAuthLoading && isAuthenticated) {
            navigate('/home', { replace: true });
        }
    }, [isAuthenticated, isAuthLoading, navigate]);

    // UI State
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    // Forgot Password State
    const [showForgotPassword, setShowForgotPassword] = useState(false);
    const [resetStep, setResetStep] = useState(1); // 1: Email, 2: OTP
    const [resetEmail, setResetEmail] = useState('');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [timer, setTimer] = useState(30);

    // Reset Password Form State
    const [newResetPassword, setNewResetPassword] = useState('');
    const [confirmResetPassword, setConfirmResetPassword] = useState('');
    const [showResetPassword, setShowResetPassword] = useState(false);
    const [verifyCode, setVerifyCode] = useState(''); // NEW: From BE verify-otp

    // Debounced Error State for Reset Flow
    const [debouncedErrors, setDebouncedErrors] = useState({
        new: '',
        confirm: ''
    });

    // Form State
    const [identifier, setIdentifier] = useState(''); // Username or Email
    const [password, setPassword] = useState('');

    // --- LOGIN LOGIC ---
    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        if (!identifier.trim() || !password.trim()) {
            setError('Vui lòng nhập đầy đủ thông tin');
            return;
        }

        setIsLoading(true);

        try {
            const result = await login(identifier, password);

            if (result.success) {
                // Navigate to home on success
                navigate('/home');
            } else {
                setError(result.error || 'Đăng nhập thất bại');
            }
        } catch (err) {
            setError('Đã có lỗi xảy ra. Vui lòng thử lại.');
        } finally {
            setIsLoading(false);
        }
    };

    // --- FORGOT PASSWORD LOGIC ---
    const handleSendResetEmail = async () => {
        if (!resetEmail.includes('@')) {
            setError('Vui lòng nhập email hợp lệ');
            return;
        }
        setIsLoading(true);
        setError('');
        try {
            const cleanEmail = resetEmail.trim();
            const response = await authService.sendOtp(cleanEmail);
            if (response.success) {
                setResetStep(2);
                setTimer(30);
                showToast('Mã xác minh đã được gửi', 'success');
            } else {
                setError(response.message || 'Không thể gửi mã OTP. Vui lòng thử lại.');
            }
        } catch (err) {
            console.error('Send OTP Error:', err);
            setError(err.message || 'Đã có lỗi xảy ra. Vui lòng thử lại.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerifyOtp = async () => {
        const otpString = otp.join('');
        if (otpString.length !== 6) return;

        setIsLoading(true);
        setError('');
        try {
            const cleanEmail = resetEmail.trim();
            const response = await authService.verifyOtp(cleanEmail, otpString);

            // Expected response.data.data is the verifyCode string
            if (response.success && response.data?.data) {
                setVerifyCode(response.data.data);
                setResetStep(3);
                setError('');
                showToast('Xác minh thành công', 'success');
            } else {
                setError(response.message || 'Mã OTP không hợp lệ hoặc đã hết hạn.');
            }
        } catch (err) {
            console.error('Verify OTP Error:', err);
            setError(err.message || 'Mã OTP không hợp lệ hoặc đã hết hạn.');
        } finally {
            setIsLoading(false);
        }
    };

    // --- VALIDATION EFFECTS (Ported from ChangePasswordScreen) ---
    // New Password Validation
    useEffect(() => {
        if (!showForgotPassword || resetStep !== 3) return; // Only run in step 3

        setDebouncedErrors(prev => ({ ...prev, new: '' }));
        if (!newResetPassword) return;

        const timer = setTimeout(() => {
            if (newResetPassword.length < 8) {
                setDebouncedErrors(prev => ({ ...prev, new: 'Mật khẩu phải có ít nhất 8 ký tự' }));
            }
        }, 800);

        return () => clearTimeout(timer);
    }, [newResetPassword, showForgotPassword, resetStep]);

    // Confirm Password Validation
    useEffect(() => {
        if (!showForgotPassword || resetStep !== 3) return;

        setDebouncedErrors(prev => ({ ...prev, confirm: '' }));
        if (!confirmResetPassword) return;

        const timer = setTimeout(() => {
            if (newResetPassword !== confirmResetPassword) {
                setDebouncedErrors(prev => ({ ...prev, confirm: 'Mật khẩu không khớp' }));
            }
        }, 800);

        return () => clearTimeout(timer);
    }, [confirmResetPassword, newResetPassword, showForgotPassword, resetStep]);


    const handleResetPassword = async () => {
        // Instant check before submit
        if (newResetPassword.length < 8) {
            setDebouncedErrors(prev => ({ ...prev, new: 'Mật khẩu phải có ít nhất 8 ký tự' }));
            return;
        }
        if (newResetPassword !== confirmResetPassword) {
            setDebouncedErrors(prev => ({ ...prev, confirm: 'Mật khẩu không khớp' }));
            return;
        }

        setIsLoading(true);
        setError('');
        try {
            const cleanEmail = resetEmail.trim();
            const response = await authService.changeForgotPassword(verifyCode, newResetPassword, cleanEmail);

            if (response.success) {
                showToast('Đổi mật khẩu thành công! Vui lòng đăng nhập lại.', 'success');
                setTimeout(() => {
                    setShowForgotPassword(false); // Close Modal
                    setResetStep(1);
                    setResetEmail('');
                    setOtp(['', '', '', '', '', '']);
                    setNewResetPassword('');
                    setConfirmResetPassword('');
                    setVerifyCode('');
                }, 1500); // Wait for toast
            } else {
                setError(response.message || 'Đổi mật khẩu thất bại. Vui lòng thử lại.');
            }
        } catch (err) {
            console.error('Reset Password Error:', err);
            setError(err.message || 'Đã có lỗi xảy ra. Vui lòng thử lại.');
        } finally {
            setIsLoading(false);
        }
    };

    // Timer for OTP
    useEffect(() => {
        let interval;
        if (resetStep === 2 && timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [resetStep, timer]);

    const handleOtpChange = (element, index) => {
        if (isNaN(element.value)) return;
        const newOtp = [...otp];
        newOtp[index] = element.value;
        setOtp(newOtp);
        setError('');

        // Focus next input
        if (element.value && element.nextSibling) {
            element.nextSibling.focus();
        }
    };

    // --- RENDER ---

    const isMatchNow = newResetPassword && newResetPassword === confirmResetPassword;

    // Forgot Password Modal/Overlay
    if (showForgotPassword) {
        return (
            <div className="min-h-screen bg-white text-gray-900 p-6 flex flex-col pt-safe">
                <button onClick={() => setShowForgotPassword(false)} className="self-start mb-8 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-all">
                    <ChevronLeft className="text-gray-900" />
                </button>

                <h2 className="text-2xl font-bold mb-2 text-gray-900">
                    {resetStep === 3 ? "Tạo mật khẩu mới" : "Quên mật khẩu?"}
                </h2>
                <p className="text-gray-400 mb-8 text-sm">
                    {resetStep === 1 && "Nhập email của bạn để nhận mã xác minh."}
                    {resetStep === 2 && `Mã xác minh đã được gửi đến ${resetEmail}`}
                    {resetStep === 3 && "Vui lòng nhập mật khẩu mới cho tài khoản của bạn."}
                </p>

                {resetStep === 1 && (
                    <div className="space-y-6 animate-fade-in">
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-2 block">Email</label>
                            <input
                                type="email"
                                value={resetEmail}
                                onChange={(e) => {
                                    setResetEmail(e.target.value.trim()); // Trim email
                                    setError('');
                                }}
                                className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl border border-transparent focus:border-[#ff5722] focus:bg-white outline-none transition-all font-medium"
                                placeholder="name@example.com"
                            />
                        </div>
                        {/* Error Message */}
                        {error && (
                            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center justify-center gap-2 animate-shake">
                                <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                                <p className="text-sm text-red-500 font-medium text-center">{error}</p>
                            </div>
                        )}

                        <button
                            onClick={handleSendResetEmail}
                            disabled={isLoading}
                            className="w-full py-4 bg-[#ff5722] rounded-full font-bold text-white shadow-lg shadow-orange-500/20 active:scale-95 transition-all"
                        >
                            {isLoading ? 'Đang gửi...' : 'Gửi mã xác minh'}
                        </button>
                    </div>
                )}

                {resetStep === 2 && (
                    <div className="space-y-8 animate-fade-in">
                        <div className="flex justify-between gap-2">
                            {otp.map((data, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    maxLength="1"
                                    className="w-12 h-14 bg-gray-100 border border-transparent rounded-xl text-center text-xl font-bold text-gray-900 focus:border-[#ff5722] focus:bg-white outline-none transition-all"
                                    value={data}
                                    onChange={e => handleOtpChange(e.target, index)}
                                    onFocus={e => e.target.select()}
                                />
                            ))}
                        </div>

                        <div className="text-center">
                            {timer > 0 ? (
                                <p className="text-sm text-gray-500">Gửi lại mã sau <span className="text-[#ff5722]">{timer}s</span></p>
                            ) : (
                                <button
                                    onClick={handleSendResetEmail}
                                    className="text-sm text-[#ff5722] font-semibold hover:underline"
                                >
                                    Gửi lại mã
                                </button>
                            )}
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center justify-center gap-2 animate-shake">
                                <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                                <p className="text-sm text-red-500 font-medium text-center">{error}</p>
                            </div>
                        )}

                        <button
                            onClick={handleVerifyOtp}
                            disabled={isLoading || otp.join('').length < 6}
                            className={`w-full py-4 rounded-full font-bold text-white shadow-lg transition-all ${otp.join('').length === 6 ? 'bg-[#ff5722] shadow-orange-500/25 active:scale-[0.98]' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                        >
                            {isLoading ? 'Đang xử lý...' : 'Xác minh'}
                        </button>
                    </div>
                )}

                {resetStep === 3 && (
                    <div className="space-y-6 animate-fade-in">
                        {/* New Password */}
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-2 block">Mật khẩu mới</label>
                            <div className="relative">
                                <input
                                    type={showResetPassword ? "text" : "password"}
                                    value={newResetPassword}
                                    onChange={(e) => {
                                        setNewResetPassword(e.target.value.replace(/[^\x00-\x7F]/g, ""));
                                        setError('');
                                    }}
                                    className={`w-full bg-[#1c1c1e] text-white p-4 rounded-xl border outline-none transition-all ${debouncedErrors.new
                                        ? 'border-red-500 focus:border-red-500 bg-red-500/10'
                                        : 'border-white/10 focus:border-[#ff5722]'
                                        }`}
                                    placeholder="Nhập mật khẩu mới"
                                />
                                <button
                                    onClick={() => setShowResetPassword(!showResetPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                                >
                                    {showResetPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                            {debouncedErrors.new && (
                                <p className="text-xs text-red-500 mt-1.5 ml-1 font-medium animate-fade-in">{debouncedErrors.new}</p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-2 block">Xác nhận mật khẩu</label>
                            <input
                                type={showResetPassword ? "text" : "password"}
                                value={confirmResetPassword}
                                onChange={(e) => {
                                    setConfirmResetPassword(e.target.value.replace(/[^\x00-\x7F]/g, ""));
                                    setError('');
                                }}
                                className={`w-full bg-[#1c1c1e] text-white p-4 rounded-xl border outline-none transition-all ${debouncedErrors.confirm
                                    ? 'border-red-500 focus:border-red-500 bg-red-500/10'
                                    : 'border-white/10 focus:border-[#ff5722]'
                                    }`}
                                placeholder="Nhập lại mật khẩu mới"
                            />
                            {debouncedErrors.confirm ? (
                                <p className="text-xs text-red-500 mt-1.5 ml-1 font-medium animate-fade-in">{debouncedErrors.confirm}</p>
                            ) : (isMatchNow && confirmResetPassword.length > 0 && !debouncedErrors.confirm) ? (
                                <div className="flex items-center gap-1.5 mt-1.5 ml-1 text-green-500 animate-fade-in">
                                    <CheckCircle2 size={14} />
                                    <p className="text-xs font-medium">Mật khẩu khớp</p>
                                </div>
                            ) : null}
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center justify-center gap-2 animate-shake">
                                <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                                <p className="text-sm text-red-500 font-medium text-center">{error}</p>
                            </div>
                        )}

                        <button
                            onClick={handleResetPassword}
                            disabled={isLoading}
                            className="w-full py-4 bg-[#ff5722] rounded-full font-bold text-white shadow-lg shadow-orange-500/20 active:scale-95 transition-all mt-4"
                        >
                            {isLoading ? 'Đang lưu...' : 'Đổi mật khẩu'}
                        </button>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white text-gray-900 flex flex-col relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff5722] rounded-full filter blur-[100px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>

            {/* Header */}
            <div className="p-6 pt-12 z-10">
                <button onClick={() => navigate('/')} className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-all">
                    <ChevronLeft className="text-gray-900" />
                </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 px-6 flex flex-col z-10 pt-4 pb-8">
                <div>
                    <h1 className="text-3xl font-bold mb-2 text-gray-900">Chào mừng trở lại!</h1>
                    <p className="text-gray-400 mb-8">Đăng nhập để tiếp tục kết nối.</p>
                </div>

                <form onSubmit={handleLogin} className="flex-1 flex flex-col h-full">

                    <div className="space-y-5">
                        {/* Username/Email Input */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase ml-1">Tên đăng nhập hoặc Email</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    value={identifier}
                                    onChange={(e) => {
                                        setIdentifier(e.target.value.replace(/[^\x00-\x7F]/g, ""));
                                        setError('');
                                    }}
                                    className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 pl-12 pr-4 py-3 rounded-xl border border-transparent focus:border-[#ff5722] focus:bg-white outline-none transition-all font-medium"
                                    placeholder="Nhập username hoặc email"
                                />
                            </div>
                            {/* Inline Validation */}
                            {identifier.length > 3 && (
                                <div className="flex items-center gap-2 px-1 animate-fade-in">
                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                    <span className="text-xs text-green-500 font-medium">Hợp lệ</span>
                                </div>
                            )}
                        </div>

                        {/* Password Input */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase ml-1">Mật khẩu</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value.replace(/[^\x00-\x7F]/g, ""));
                                        setError('');
                                    }}
                                    className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 pl-12 pr-12 py-3 rounded-xl border border-transparent focus:border-[#ff5722] focus:bg-white outline-none transition-all font-medium"
                                    placeholder="Nhập mật khẩu"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-white"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                            <div className="flex justify-end">
                                <button
                                    type="button"
                                    onClick={() => setShowForgotPassword(true)}
                                    className="text-xs font-semibold text-[#ff5722] hover:text-[#f4511e] hover:underline transition-all"
                                >
                                    Quên mật khẩu?
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1"></div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center justify-center gap-2 animate-shake">
                            <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                            <p className="text-sm text-red-500 font-medium">{error}</p>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full py-4 bg-[#ff5722] rounded-full font-bold text-white shadow-lg shadow-orange-500/20 active:scale-95 transition-all text-lg flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                            <span>Đang xử lý...</span>
                        ) : (
                            <>
                                <span>Đăng Nhập</span>
                                <ArrowRight className="w-5 h-5" />
                            </>
                        )}
                    </button>

                </form>
            </div>
        </div>
    );
};

export default LoginScreen;
