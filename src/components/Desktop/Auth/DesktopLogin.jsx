import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import { useUI } from '../../../hooks/useUI';
import DesktopAuthLayout from './DesktopAuthLayout';

// Mock Forgot Password Logic removed - using DesktopForgotPasswordPage

const DesktopLogin = () => {
    const navigate = useNavigate();
    const { login, isAuthenticated } = useAuth();
    const { showToast } = useUI();

    // Redirect if already logged in
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!identifier || !password) {
            showToast('Vui lòng nhập đầy đủ thông tin', 'error');
            return;
        }

        setIsLoading(true);

        try {
            const result = await login(identifier, password);
            if (result.success) {
                navigate('/');
            } else {
                showToast(result.error || 'Đăng nhập thất bại', 'error');
            }
        } catch (err) {
            showToast('Đã có lỗi xảy ra', 'error');
        } finally {
            setIsLoading(false);
        }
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
                                onClick={() => navigate('/forgot-password', { state: { from: '/login' } })}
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

            {/* Forgot Password Modal removed - using navigation */}
        </DesktopAuthLayout>
    );
};

export default DesktopLogin;
