import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import { useUI } from '../../../hooks/useUI';
import DesktopAuthLayout from './DesktopAuthLayout';

// Mock Forgot Password Logic (same as mobile)
const DesktopForgotPassword = ({ onClose }) => {
    const { showToast } = useUI();
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSendResetEmail = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setStep(2);
        }, 1000);
    };

    const handleVerifyOtp = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setStep(3);
        }, 1000);
    };

    const handleResetPassword = () => {
        if (newPassword !== confirmPassword) {
            showToast('Mật khẩu không khớp', 'error');
            return;
        }
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            showToast('Đổi mật khẩu thành công!', 'success');
            onClose();
        }, 1500);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl w-full max-w-md p-8 relative shadow-2xl">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                    ✕
                </button>

                <h2 className="text-2xl font-bold mb-2">Quên mật khẩu?</h2>
                <p className="text-gray-500 mb-6 text-sm">
                    {step === 1 && "Nhập email để nhận mã xác minh."}
                    {step === 2 && `Nhập mã OTP đã gửi đến ${email}`}
                    {step === 3 && "Tạo mật khẩu mới cho tài khoản của bạn."}
                </p>

                {step === 1 && (
                    <div className="space-y-4">
                        <input
                            type="email"
                            placeholder="Email của bạn"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                        />
                        <button onClick={handleSendResetEmail} disabled={isLoading} className="w-full bg-[#ff5722] text-white py-3 rounded-xl font-bold hover:bg-[#ff7043] transition-colors">
                            {isLoading ? 'Đang gửi...' : 'Gửi mã xác minh'}
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-4">
                        <div className="flex gap-2 justify-center">
                            {otp.map((d, i) => (
                                <input
                                    key={i}
                                    type="text"
                                    maxLength="1"
                                    value={d}
                                    onChange={(e) => {
                                        const newOtp = [...otp];
                                        newOtp[i] = e.target.value;
                                        setOtp(newOtp);
                                        if (e.target.value && e.target.nextSibling) e.target.nextSibling.focus();
                                    }}
                                    className="w-10 h-12 text-center text-xl font-bold bg-gray-100 border border-transparent rounded-xl focus:border-[#ff5722] focus:bg-white outline-none transition-all"
                                />
                            ))}
                        </div>
                        <button onClick={handleVerifyOtp} disabled={isLoading} className="w-full bg-[#ff5722] text-white py-3 rounded-xl font-bold hover:bg-[#ff7043] transition-colors">
                            {isLoading ? 'Đang xác thực...' : 'Xác minh'}
                        </button>
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-4">
                        <input
                            type="password"
                            placeholder="Mật khẩu mới"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                        />
                        <input
                            type="password"
                            placeholder="Xác nhận mật khẩu"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                        />
                        <button onClick={handleResetPassword} disabled={isLoading} className="w-full bg-[#ff5722] text-white py-3 rounded-xl font-bold hover:bg-[#ff7043] transition-colors">
                            {isLoading ? 'Đang lưu...' : 'Đổi mật khẩu'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

const DesktopLogin = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const { showToast } = useUI();
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [showForgotPassword, setShowForgotPassword] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!identifier || !password) {
            showToast('Vui lòng nhập đầy đủ thông tin', 'error');
            return;
        }

        setIsLoading(true);
        // Simulate API delay
        setTimeout(async () => {
            const success = await login(identifier, password);
            setIsLoading(false);
            if (success) {
                navigate('/');
            } else {
                showToast('Tên đăng nhập hoặc mật khẩu không đúng', 'error');
            }
        }, 1000);
    };

    return (
        <DesktopAuthLayout
            title="Đăng nhập"
            subtitle="Chào mừng trở lại! Hãy đăng nhập để tiếp tục."
            showBack={true}
        >
            <form onSubmit={handleLogin} className="space-y-6 mt-8">
                <div className="space-y-6">
                    <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">Email hoặc Tên đăng nhập</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                                placeholder="Nhập email hoặc username"
                                className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 pl-12 pr-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-1.5 ml-1">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Mật khẩu</label>
                            <button
                                type="button"
                                onClick={() => setShowForgotPassword(true)}
                                className="text-xs font-bold text-[#ff5722] hover:underline"
                            >
                                Quên mật khẩu?
                            </button>
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Nhập mật khẩu"
                                className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 pl-12 pr-12 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#ff5722] hover:bg-[#f4511e] text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-orange-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                    {isLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                </button>

                <p className="text-center text-gray-500 mt-6">
                    Chưa có tài khoản?{' '}
                    <button
                        type="button"
                        onClick={() => navigate('/register/1')}
                        className="text-[#ff5722] font-bold hover:underline"
                    >
                        Đăng ký ngay
                    </button>
                </p>
            </form>

            {showForgotPassword && (
                <DesktopForgotPassword onClose={() => setShowForgotPassword(false)} />
            )}
        </DesktopAuthLayout>
    );
};

export default DesktopLogin;
