import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

import { useAuth } from '../../hooks/useAuth';

const ForgotPasswordScreen = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    // Forgot Password State
    const [step, setStep] = useState(1); // 1: Email, 2: OTP
    const [email, setEmail] = useState('');
    const [error, setError] = useState(''); // New error state
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [timer, setTimer] = useState(30);
    const [isLoading, setIsLoading] = useState(false);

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

    const handleSendResetEmail = () => {
        setError('');
        if (!email.includes('@')) {
            setError('Vui lòng nhập email hợp lệ');
            return;
        }

        // Validate against registered email
        const savedUser = user || JSON.parse(localStorage.getItem('Joysnap_user'));
        const registeredEmail = savedUser?.email;

        // If we have a registered email, check against it. 
        // If not (guest/dev mode?), maybe skip or use a default logic. 
        // Assuming normal flow where user is logged in to access Settings.
        if (registeredEmail && email.trim() !== registeredEmail) {
            setError('Bạn cần nhập đúng email khi tạo tài khoản');
            return;
        }

        setIsLoading(true);
        // Simulate API
        setTimeout(() => {
            setIsLoading(false);
            setStep(2);
            setTimer(30);
        }, 1000);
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

    const handleVerifyOtp = () => {
        const otpString = otp.join('');
        if (otpString.length !== 6) return;

        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            alert('Xác minh thành công! Mật khẩu mới đã được gửi đến email.');
            navigate('/settings/change-password'); // Or back to login? Usually back to where they came from. 
            // Since this is inside "Settings -> Change Password -> Forgot", redirecting to Change Password seems odd if they don't know the old one.
            // But usually this flow sends a temp password to email. So going back to Login or just back to Settings is fine.
            // Let's go back -1 for now.
            navigate(-1);
        }, 1500);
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
                <h2 className="text-2xl font-bold mb-2 text-gray-900">Quên mật khẩu?</h2>
                <p className="text-gray-500 mb-8 text-sm">
                    {step === 1
                        ? "Nhập email của bạn để nhận mã xác minh."
                        : `Mã xác minh đã được gửi đến ${email}`}
                </p>

                {step === 1 ? (
                    <div className="space-y-6 animate-fade-in">
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-2 block">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (error) setError('');
                                }}
                                className={`w-full bg-gray-50 text-gray-900 px-4 py-3.5 rounded-xl border outline-none transition-all font-medium ${error
                                        ? 'border-red-500 focus:border-red-500 focus:ring-red-200 bg-red-50/50'
                                        : 'border-gray-200 focus:border-[#ff5722] focus:ring-[#ff5722]'
                                    }`}
                                placeholder="name@example.com"
                            />
                            {error && (
                                <p className="text-xs text-red-500 mt-1.5 font-medium animate-in slide-in-from-top-1">{error}</p>
                            )}
                        </div>
                        <button
                            onClick={handleSendResetEmail}
                            disabled={isLoading}
                            className="w-full py-4 bg-[#ff5722] hover:bg-[#f4511e] rounded-xl font-bold text-white shadow-lg shadow-orange-500/20 active:scale-95 transition-all flex items-center justify-center"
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
                                    className="w-12 h-14 bg-gray-50 border border-gray-200 rounded-xl text-center text-xl font-bold text-gray-900 focus:border-[#ff5722] focus:ring-1 focus:ring-[#ff5722] outline-none transition-all"
                                    value={data}
                                    onChange={e => handleOtpChange(e.target, index)}
                                    onFocus={e => e.target.select()}
                                />
                            ))}
                        </div>

                        <div className="text-center">
                            {timer > 0 ? (
                                <p className="text-sm text-gray-500">Gửi lại mã sau <span className="text-[#ff5722] font-semibold">{timer}s</span></p>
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
                            className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all ${otp.join('').length === 6 ? 'bg-[#ff5722] shadow-orange-500/20 active:scale-95' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                        >
                            {isLoading ? 'Đang xử lý...' : 'Xác minh'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ForgotPasswordScreen;
