import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, Mail, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useUI } from '../../hooks/useUI';
import * as authService from '../../services/authService';
import DesktopNavbar from './DesktopNavbar';

/**
 * DesktopForgotPasswordPage - Desktop version of ForgotPasswordScreen
 * Adapted to match Desktop UI standards
 */
const DesktopForgotPasswordPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from || '/login';
    const { user } = useAuth(); // If accessed from settings, user is likely logged in
    const { showToast } = useUI();

    // Forgot Password State
    const [step, setStep] = useState(1); // 1: Email, 2: OTP
    const [email, setEmail] = useState(''); // If logged in, maybe pre-fill?
    const [error, setError] = useState('');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [timer, setTimer] = useState(30);
    const [isLoading, setIsLoading] = useState(false);
    const [verifyCode, setVerifyCode] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Pre-fill email if user is logged in
    useEffect(() => {
        if (user?.email && !email) {
            setEmail(user.email);
        }
    }, [user]);

    // Timer for OTP
    useEffect(() => {
        let interval;
        if (step === 2 && timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [step, timer]);

    const handleSendResetEmail = async () => {
        const cleanEmail = email.trim();
        setError('');
        if (!cleanEmail.includes('@')) {
            setError('Vui lòng nhập email hợp lệ');
            return;
        }

        // Validate against registered email if user is logged in
        if (user?.email && cleanEmail !== user.email) {
            setError('Email không khớp với tài khoản hiện tại');
            return;
        }

        setIsLoading(true);
        try {
            const response = await authService.sendOtp(cleanEmail);
            if (response.success) {
                setStep(2);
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

    const handleVerifyOtp = async () => {
        const cleanEmail = email.trim();
        const otpString = otp.join('');
        if (otpString.length !== 6) return;

        setIsLoading(true);
        setError('');
        try {
            const response = await authService.verifyOtp(cleanEmail, otpString);
            if (response.success && response.data?.data) {
                setVerifyCode(response.data.data);
                setStep(3); // Move to password reset step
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

    const handleResetPassword = async () => {
        const cleanEmail = email.trim();
        // Validation
        if (newPassword.length < 8) {
            setError('Mật khẩu phải có ít nhất 8 ký tự');
            return;
        }
        if (!/[a-zA-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
            setError('Mật khẩu phải bao gồm cả chữ và số');
            return;
        }
        if (newPassword !== confirmPassword) {
            setError('Mật khẩu không khớp');
            return;
        }

        setIsLoading(true);
        setError('');

        console.log('Reset Password Data:', { verifyCode, newPassword, email: cleanEmail });

        try {
            const response = await authService.changeForgotPassword(verifyCode, newPassword, cleanEmail);
            if (response.success) {
                showToast('Đổi mật khẩu thành công! Vui lòng đăng nhập lại.', 'success');
                setTimeout(() => {
                    navigate(from, { replace: true });
                }, 1500);
            } else {
                setError(response.message || 'Đổi mật khẩu thất bại.');
            }
        } catch (err) {
            console.error('Reset Password Error:', err);
            setError(err.message || 'Đã có lỗi xảy ra.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#faf9f9]">
            <DesktopNavbar />

            <main className="max-w-2xl mx-auto px-8 py-8">
                {/* HEADER */}
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <ChevronLeft className="w-6 h-6 text-gray-600" />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Quên mật khẩu</h1>
                        <p className="text-gray-500 mt-1">Khôi phục quyền truy cập tài khoản</p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                    <div className="max-w-md mx-auto py-4">
                        {step === 1 ? (
                            <div className="space-y-6 animate-fade-in">
                                <div className="text-center mb-8">
                                    <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Mail className="w-8 h-8 text-[#ff5722]" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">Nhập email của bạn</h3>
                                    <p className="text-gray-500 mt-2">
                                        Chúng tôi sẽ gửi mã xác minh gồm 6 số đến email này
                                    </p>
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">Email nhận mã</label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            if (error) setError('');
                                        }}
                                        className={`w-full px-4 py-3 bg-gray-50 border rounded-xl focus:outline-none transition-all font-medium text-gray-900 ${error
                                            ? 'border-red-500 focus:border-red-500 bg-red-50/50'
                                            : 'border-gray-200 focus:border-[#ff5722] focus:ring-2 focus:ring-[#ff5722]/20'
                                            }`}
                                        placeholder="name@example.com"
                                    />
                                    {error && (
                                        <p className="text-sm text-red-500 mt-2 font-medium flex items-center gap-1">
                                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500"></span>
                                            {error}
                                        </p>
                                    )}
                                </div>

                                <button
                                    onClick={handleSendResetEmail}
                                    disabled={isLoading}
                                    className="w-full py-4 bg-[#ff5722] hover:bg-[#f4511e] rounded-xl font-bold text-white shadow-lg shadow-orange-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                                >
                                    {isLoading ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Đang gửi...
                                        </>
                                    ) : (
                                        <>
                                            Gửi mã xác minh
                                            <ArrowRight className="w-5 h-5" />
                                        </>
                                    )}
                                </button>
                            </div>
                        ) : step === 2 ? (
                            <div className="space-y-8 animate-fade-in">
                                <div className="text-center mb-6">
                                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <ShieldCheck className="w-8 h-8 text-green-500" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">Nhập mã xác minh</h3>
                                    <p className="text-gray-500 mt-2">
                                        Mã đã được gửi đến <span className="font-bold text-gray-900">{email}</span>
                                    </p>
                                </div>

                                <div className="flex justify-center gap-3">
                                    {otp.map((data, index) => (
                                        <input
                                            key={index}
                                            type="text"
                                            maxLength="1"
                                            className="w-12 h-14 sm:w-14 sm:h-16 bg-gray-50 border border-gray-200 rounded-xl text-center text-2xl font-bold text-gray-900 focus:border-[#ff5722] focus:ring-2 focus:ring-[#ff5722]/20 outline-none transition-all"
                                            value={data}
                                            onChange={e => handleOtpChange(e.target, index)}
                                            onFocus={e => e.target.select()}
                                        />
                                    ))}
                                </div>

                                <div className="text-center">
                                    {timer > 0 ? (
                                        <p className="text-sm text-gray-400 font-medium">
                                            Gửi lại mã sau <span className="text-[#ff5722]">{timer}s</span>
                                        </p>
                                    ) : (
                                        <button
                                            onClick={handleSendResetEmail}
                                            className="text-sm text-[#ff5722] font-bold hover:underline flex items-center justify-center gap-1 mx-auto"
                                        >
                                            <RefreshCw className="w-4 h-4" />
                                            Gửi lại mã
                                        </button>
                                    )}
                                </div>

                                {error && (
                                    <p className="text-sm text-red-500 text-center font-medium">
                                        {error}
                                    </p>
                                )}

                                <button
                                    onClick={handleVerifyOtp}
                                    disabled={isLoading || otp.join('').length < 6}
                                    className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2
                                        ${otp.join('').length === 6
                                            ? 'bg-[#ff5722] hover:bg-[#f4511e] shadow-orange-500/25 active:scale-[0.98]'
                                            : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'}`}
                                >
                                    {isLoading ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Đang xác minh...
                                        </>
                                    ) : (
                                        'Xác minh'
                                    )}
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-6 animate-fade-in">
                                <div className="text-center mb-8">
                                    <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <ShieldCheck className="w-8 h-8 text-[#ff5722]" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">Tạo mật khẩu mới</h3>
                                    <p className="text-gray-500 mt-2">
                                        Nhập mật khẩu mới cho tài khoản của bạn
                                    </p>
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">Mật khẩu mới</label>
                                    <input
                                        type="password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value.replace(/[^\x00-\x7F]/g, ""))}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#ff5722] focus:ring-2 focus:ring-[#ff5722]/20 transition-all font-medium text-gray-900"
                                        placeholder="••••••••"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">Xác nhận mật khẩu</label>
                                    <input
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value.replace(/[^\x00-\x7F]/g, ""))}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#ff5722] focus:ring-2 focus:ring-[#ff5722]/20 transition-all font-medium text-gray-900"
                                        placeholder="••••••••"
                                    />
                                </div>

                                {error && (
                                    <p className="text-sm text-red-500 mt-2 font-medium flex items-center gap-1">
                                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500"></span>
                                        {error}
                                    </p>
                                )}

                                <button
                                    onClick={handleResetPassword}
                                    disabled={isLoading}
                                    className="w-full py-4 bg-[#ff5722] hover:bg-[#f4511e] rounded-xl font-bold text-white shadow-lg shadow-orange-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                                >
                                    {isLoading ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Đang lưu...
                                        </>
                                    ) : (
                                        'Đổi mật khẩu'
                                    )}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DesktopForgotPasswordPage;
