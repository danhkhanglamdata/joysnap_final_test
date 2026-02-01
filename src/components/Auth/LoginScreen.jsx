import React, { useState, useEffect } from 'react';
import { ChevronLeft, Eye, EyeOff, Mail, Lock, CheckCircle2, User, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * LoginScreen
 * Supports: Username OR Email + Password
 * Forgot Password Flow: Email -> OTP -> Verify
 */
const LoginScreen = () => {
    const navigate = useNavigate();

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

        // Simulate API
        setTimeout(() => {
            setIsLoading(false);
            if (password === 'password') { // Demo logic
                navigate('/home');
            } else {
                setError('Tên đăng nhập hoặc mật khẩu không đúng');
            }
        }, 1500);
    };

    // --- FORGOT PASSWORD LOGIC ---
    const handleSendResetEmail = () => {
        if (!resetEmail.includes('@')) {
            alert('Vui lòng nhập email hợp lệ');
            return;
        }
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setResetStep(2);
            setTimer(30);
        }, 1000);
    };

    const handleVerifyOtp = () => {
        const otpString = otp.join('');
        if (otpString.length !== 6) return;

        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            alert('Xác minh thành công! Mật khẩu mới đã được gửi đến email.');
            setShowForgotPassword(false);
            setResetStep(1);
        }, 1500);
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

        // Focus next input
        if (element.value && element.nextSibling) {
            element.nextSibling.focus();
        }
    };

    // --- RENDER ---

    // Forgot Password Modal/Overlay
    if (showForgotPassword) {
        return (
            <div className="min-h-screen bg-black text-white p-6 flex flex-col pt-safe">
                <button onClick={() => setShowForgotPassword(false)} className="self-start mb-8 p-2 bg-white/10 rounded-full">
                    <ChevronLeft className="text-white" />
                </button>

                <h2 className="text-2xl font-bold mb-2">Quên mật khẩu?</h2>
                <p className="text-gray-400 mb-8 text-sm">
                    {resetStep === 1
                        ? "Nhập email của bạn để nhận mã xác minh."
                        : `Mã xác minh đã được gửi đến ${resetEmail}`}
                </p>

                {resetStep === 1 ? (
                    <div className="space-y-6 animate-fade-in">
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-2 block">Email</label>
                            <input
                                type="email"
                                value={resetEmail}
                                onChange={(e) => setResetEmail(e.target.value)}
                                className="w-full bg-[#1c1c1e] text-white p-4 rounded-xl border border-white/10 focus:border-[#ff5722] outline-none transition-all"
                                placeholder="name@example.com"
                            />
                        </div>
                        <button
                            onClick={handleSendResetEmail}
                            disabled={isLoading}
                            className="w-full py-4 bg-[#ff5722] rounded-xl font-bold text-white shadow-lg shadow-orange-500/20 active:scale-95 transition-all"
                        >
                            {isLoading ? 'Đang gửi...' : 'Gửi mã xác minh'}
                        </button>
                    </div>
                ) : (
                    <div className="space-y-8 animate-fade-in">
                        <div className="flex justify-between gap-2">
                            {otp.map((data, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    maxLength="1"
                                    className="w-12 h-14 bg-[#1c1c1e] border border-white/10 rounded-xl text-center text-xl font-bold focus:border-[#ff5722] outline-none transition-all"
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

                        <button
                            onClick={handleVerifyOtp}
                            disabled={isLoading || otp.join('').length < 6}
                            className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all ${otp.join('').length === 6 ? 'bg-[#ff5722] shadow-orange-500/20 active:scale-95' : 'bg-gray-700 text-gray-400'}`}
                        >
                            {isLoading ? 'Đang xử lý...' : 'Xác minh'}
                        </button>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white flex flex-col relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff5722] rounded-full filter blur-[100px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>

            {/* Header */}
            <div className="p-6 pt-12 z-10">
                <button onClick={() => navigate('/')} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md hover:bg-white/20 transition-all">
                    <ChevronLeft className="text-white" />
                </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 px-6 flex flex-col z-10 pt-4 pb-8">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Chào mừng trở lại!</h1>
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
                                    onChange={(e) => setIdentifier(e.target.value)}
                                    className="w-full bg-[#1c1c1e] text-white pl-12 pr-4 py-4 rounded-2xl border border-white/5 focus:border-[#ff5722] outline-none transition-all font-medium placeholder-gray-600"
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
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-[#1c1c1e] text-white pl-12 pr-12 py-4 rounded-2xl border border-white/5 focus:border-[#ff5722] outline-none transition-all font-medium placeholder-gray-600"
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
                        </div>

                        {/* Forgot Password Link */}
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={() => setShowForgotPassword(true)}
                                className="text-sm text-[#ff5722] font-semibold hover:text-[#f4511e]"
                            >
                                Quên mật khẩu?
                            </button>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <p className="text-red-500 text-sm font-medium text-center bg-red-500/10 py-2 rounded-lg border border-red-500/20">{error}</p>
                        )}
                    </div>

                    {/* Login Button - Pushed to bottom */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="mt-auto w-full py-4 bg-[#ff5722] hover:bg-[#d84315] active:scale-[0.98] rounded-2xl font-bold text-white text-lg shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-2 mb-2"
                    >
                        {isLoading ? <span className="animate-pulse">Đang đăng nhập...</span> : 'Đăng nhập'}
                        {!isLoading && <ArrowRight size={20} />}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginScreen;
