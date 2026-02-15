import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useUI } from '../../hooks/useUI';
import * as authService from '../../services/authService';

const ForgotPasswordScreen = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    const { showToast } = useUI();

    // Steps: 1. Email, 2. OTP, 3. New Password
    const [step, setStep] = useState(1);

    // Form State
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // UI State
    const [error, setError] = useState('');
    const [timer, setTimer] = useState(30);
    const [isLoading, setIsLoading] = useState(false);
    const [verifyCode, setVerifyCode] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    // Debounced Error State (for Step 3)
    const [debouncedErrors, setDebouncedErrors] = useState({
        new: '',
        confirm: ''
    });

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

    // --- API HANDLERS ---

    const handleSendResetEmail = async () => {
        setError('');
        if (!email.includes('@')) {
            setError('Vui lòng nhập email hợp lệ');
            return;
        }

        // Optional: Check against logged-in user email if we want to force them to use their own email
        const savedUser = user || JSON.parse(localStorage.getItem('Joysnap_user'));
        if (savedUser?.email && email.trim() !== savedUser.email) {
            setError('Email không khớp với tài khoản hiện tại');
            return;
        }

        setIsLoading(true);
        try {
            const response = await authService.sendOtp(email);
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

    const handleVerifyOtp = async () => {
        const otpString = otp.join('');
        if (otpString.length !== 6) return;

        setIsLoading(true);
        setError('');
        try {
            const response = await authService.verifyOtp(email, otpString);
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
        try {
            const response = await authService.changeForgotPassword(verifyCode, newPassword, email);
            if (response.success) {
                showToast('Đổi mật khẩu thành công!', 'success');
                setTimeout(() => {
                    navigate(-1); // Navigate back to Change Password screen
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

    const handleOtpChange = (element, index) => {
        if (isNaN(element.value)) return;
        const newOtp = [...otp];
        newOtp[index] = element.value;
        setOtp(newOtp);
        setError('');

        if (element.value && element.nextSibling) {
            element.nextSibling.focus();
        }
    };

    return (
        <div className="min-h-screen bg-white text-gray-900">
            {/* Header */}
            <div className="sticky top-0 z-50 bg-white flex items-center justify-between px-4 py-3" style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                <button
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all"
                >
                    <ChevronLeft className="w-6 h-6 text-gray-900" />
                </button>
                <div className="w-10 h-10"></div>
            </div>

            <div className="px-6 pt-4 pb-8">
                <h2 className="text-2xl font-bold mb-2 text-gray-900">
                    {step === 3 ? "Tạo mật khẩu mới" : "Quên mật khẩu?"}
                </h2>
                <p className="text-gray-400 mb-8 text-sm">
                    {step === 1 && "Nhập email của bạn để nhận mã xác minh."}
                    {step === 2 && `Mã xác minh đã được gửi đến ${email}`}
                    {step === 3 && "Nhập mật khẩu mới cho tài khoản của bạn."}
                </p>

                {/* Error Banner */}
                {error && (
                    <div className="mb-6 p-3 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2 animate-shake">
                        <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                        <p className="text-sm text-red-600 font-medium">{error}</p>
                    </div>
                )}

                {step === 1 && (
                    <div className="space-y-6 animate-fade-in">
                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-2 block">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setError('');
                                }}
                                className="w-full bg-gray-50 text-gray-900 px-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#ff5722] focus:ring-[#ff5722] outline-none transition-all font-medium"
                                placeholder="name@example.com"
                            />
                        </div>
                        <button
                            onClick={handleSendResetEmail}
                            disabled={isLoading}
                            className="w-full py-4 bg-[#ff5722] hover:bg-[#f4511e] rounded-xl font-bold text-white shadow-lg shadow-orange-500/20 active:scale-95 transition-all flex items-center justify-center"
                        >
                            {isLoading ? 'Đang gửi...' : 'Gửi mã xác minh'}
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-8 animate-fade-in">
                        <div className="flex justify-between gap-2">
                            {otp.map((data, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    maxLength="1"
                                    className="w-12 h-14 bg-gray-50 border border-gray-200 rounded-xl text-center text-xl font-bold text-gray-900 focus:border-[#ff5722] focus:ring-1 focus:ring-[#ff5722] outline-none transition-all"
                                    value={data}
                                    onChange={e => handleOtpChange(e.target, index)}
                                    onFocus={e => e.target.select()}
                                />
                            ))}
                        </div>

                        <div className="text-center">
                            {timer > 0 ? (
                                <p className="text-sm text-gray-400">Gửi lại mã sau <span className="text-[#ff5722] font-semibold">{timer}s</span></p>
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
                            className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all ${otp.join('').length === 6 ? 'bg-[#ff5722] shadow-orange-500/25 active:scale-[0.98]' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                        >
                            {isLoading ? 'Đang xử lý...' : 'Xác minh'}
                        </button>
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-6 animate-fade-in">
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-2 block">Mật khẩu mới</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="w-full bg-gray-50 text-gray-900 px-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#ff5722] focus:ring-[#ff5722] outline-none transition-all font-medium"
                                        placeholder="Nhập mật khẩu mới"
                                    />
                                    <button
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-2 block">Xác nhận mật khẩu</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full bg-gray-50 text-gray-900 px-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#ff5722] focus:ring-[#ff5722] outline-none transition-all font-medium"
                                        placeholder="Nhập lại mật khẩu mới"
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleResetPassword}
                            disabled={isLoading}
                            className="w-full py-4 bg-[#ff5722] hover:bg-[#f4511e] rounded-xl font-bold text-white shadow-lg shadow-orange-500/20 active:scale-95 transition-all flex items-center justify-center"
                        >
                            {isLoading ? 'Đang lưu...' : 'Đổi mật khẩu'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ForgotPasswordScreen;
