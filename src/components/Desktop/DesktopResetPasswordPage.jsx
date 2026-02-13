import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Eye, EyeOff, Lock, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useUI } from '../../hooks/useUI';
import DesktopNavbar from './DesktopNavbar';

/**
 * DesktopResetPasswordPage - Change password page
 * 
 * Features:
 * - Current password verification
 * - New password with confirmation
 * - Password strength indicator
 * - Input validation
 */
const DesktopResetPasswordPage = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showToast } = useUI();

    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    // Password strength calculation
    const getPasswordStrength = (password) => {
        if (!password) return { level: 0, text: '', color: '' };

        let strength = 0;
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^a-zA-Z0-9]/.test(password)) strength++;

        if (strength <= 2) return { level: 1, text: 'Yếu', color: 'bg-red-500' };
        if (strength <= 3) return { level: 2, text: 'Trung bình', color: 'bg-yellow-500' };
        if (strength <= 4) return { level: 3, text: 'Tốt', color: 'bg-green-500' };
        return { level: 4, text: 'Mạnh', color: 'bg-green-600' };
    };

    const passwordStrength = getPasswordStrength(newPassword);

    const handleSave = () => {
        // Validation
        if (!currentPassword) {
            showToast('Vui lòng nhập mật khẩu hiện tại', 'error');
            return;
        }

        if (currentPassword !== user?.password) {
            showToast('Mật khẩu hiện tại không đúng', 'error');
            return;
        }

        if (!newPassword) {
            showToast('Vui lòng nhập mật khẩu mới', 'error');
            return;
        }

        if (newPassword.length < 8) {
            showToast('Mật khẩu mới phải có ít nhất 8 ký tự', 'error');
            return;
        }

        if (newPassword !== confirmPassword) {
            showToast('Mật khẩu xác nhận không khớp', 'error');
            return;
        }

        if (currentPassword === newPassword) {
            showToast('Mật khẩu mới phải khác mật khẩu hiện tại', 'error');
            return;
        }

        setIsLoading(true);

        setTimeout(() => {
            const updatedUser = {
                ...(user || JSON.parse(localStorage.getItem('Joysnap_user'))),
                password: newPassword
            };

            localStorage.setItem('Joysnap_user', JSON.stringify(updatedUser));
            setIsLoading(false);
            showToast('Đổi mật khẩu thành công!', 'success');
            navigate(-1);
        }, 800);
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
                        <h1 className="text-3xl font-bold text-gray-900">Đặt lại mật khẩu</h1>
                        <p className="text-gray-500 mt-1">Thay đổi mật khẩu của bạn</p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                    {/* INFO ALERT */}
                    <div className="flex gap-3 p-4 bg-orange-50 border border-orange-100 rounded-xl mb-6">
                        <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm text-orange-900">
                            <p className="font-semibold mb-1">Lưu ý khi đổi mật khẩu:</p>
                            <ul className="list-disc list-inside space-y-1 text-orange-700">
                                <li>Mật khẩu phải có ít nhất 8 ký tự</li>
                                <li>Nên kết hợp chữ hoa, chữ thường, số và ký tự đặc biệt</li>
                                <li>Không dùng mật khẩu dễ đoán</li>
                            </ul>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* CURRENT PASSWORD */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">
                                Mật khẩu hiện tại <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    type={showCurrentPassword ? 'text' : 'password'}
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    placeholder="Nhập mật khẩu hiện tại"
                                    className="w-full px-4 py-3 pr-12 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all text-gray-900"
                                />
                                <button
                                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                    className="absolute right-0 top-0 bottom-0 px-4 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showCurrentPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <div className="h-px bg-gray-200"></div>

                        {/* NEW PASSWORD */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">
                                Mật khẩu mới <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    type={showNewPassword ? 'text' : 'password'}
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    placeholder="Nhập mật khẩu mới"
                                    className="w-full px-4 py-3 pr-12 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all text-gray-900"
                                />
                                <button
                                    onClick={() => setShowNewPassword(!showNewPassword)}
                                    className="absolute right-0 top-0 bottom-0 px-4 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>

                            {/* PASSWORD STRENGTH INDICATOR */}
                            {newPassword && (
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-gray-600">Độ mạnh mật khẩu:</span>
                                        <span className={`font-semibold ${passwordStrength.level === 1 ? 'text-red-500' :
                                            passwordStrength.level === 2 ? 'text-yellow-500' :
                                                'text-green-500'
                                            }`}>
                                            {passwordStrength.text}
                                        </span>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full ${passwordStrength.color} transition-all duration-300`}
                                            style={{ width: `${(passwordStrength.level / 4) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* CONFIRM PASSWORD */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">
                                Xác nhận mật khẩu <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="Nhập lại mật khẩu mới"
                                    className="w-full px-4 py-3 pr-12 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all text-gray-900"
                                />
                                <button
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-0 top-0 bottom-0 px-4 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>

                            {/* MATCH INDICATOR */}
                            {confirmPassword && (
                                <div className="flex items-center gap-2">
                                    {confirmPassword === newPassword ? (
                                        <>
                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                            <span className="text-xs text-green-600 font-medium">Mật khẩu khớp</span>
                                        </>
                                    ) : (
                                        <>
                                            <AlertCircle className="w-4 h-4 text-red-500" />
                                            <span className="text-xs text-red-600 font-medium">Mật khẩu không khớp</span>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* ACTION BUTTONS */}
                        <div className="flex gap-3 pt-4 border-t border-gray-100">
                            <button
                                onClick={() => navigate(-1)}
                                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 rounded-xl transition-all"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={isLoading}
                                className="flex-1 bg-[#ff5722] hover:bg-[#f4511e] text-white font-bold py-3 rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isLoading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Đang lưu...
                                    </>
                                ) : (
                                    <>
                                        <Lock className="w-5 h-5" />
                                        Đổi mật khẩu
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DesktopResetPasswordPage;
