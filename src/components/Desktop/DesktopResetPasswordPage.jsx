import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Eye, EyeOff, Lock, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useUI } from '../../hooks/useUI';
import { changePassword } from '../../services/authService';
import DesktopNavbar from './DesktopNavbar';

/**
 * DesktopResetPasswordPage - Change password page
 * 
 * Features:
 * - Syncs validation logic with Mobile (Debounced checks)
 * - Real API integration (changePassword)
 * - Forgot Password link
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

    // Debounced Error State
    const [debouncedErrors, setDebouncedErrors] = useState({
        current: '',
        new: '',
        confirm: ''
    });

    // Password strength visual calculation (kept for UI enhancement, but validation follows mobile rules)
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

    // --- DEBOUNCED VALIDATION EFFECTS (Synced with Mobile) ---

    // 1. Current Password Validation
    useEffect(() => {
        setDebouncedErrors(prev => ({ ...prev, current: '' }));
    }, [currentPassword]);

    // 2. New Password Validation
    useEffect(() => {
        setDebouncedErrors(prev => ({ ...prev, new: '' }));
        if (!newPassword) return;

        const timer = setTimeout(() => {
            if (newPassword.length < 8) {
                setDebouncedErrors(prev => ({ ...prev, new: 'Mật khẩu phải có ít nhất 8 ký tự' }));
            } else if (!/[a-zA-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
                setDebouncedErrors(prev => ({ ...prev, new: 'Mật khẩu phải bao gồm cả chữ và số' }));
            }
        }, 800);
        return () => clearTimeout(timer);
    }, [newPassword]);

    // 3. Confirm Password Validation
    useEffect(() => {
        setDebouncedErrors(prev => ({ ...prev, confirm: '' }));
        if (!confirmPassword) return;

        const timer = setTimeout(() => {
            if (newPassword !== confirmPassword) {
                setDebouncedErrors(prev => ({ ...prev, confirm: 'Mật khẩu không khớp' }));
            }
        }, 800);
        return () => clearTimeout(timer);
    }, [confirmPassword, newPassword]);


    const handleSave = async () => {
        // Instant check before submit
        let isValid = true;
        const submitErrors = { ...debouncedErrors };

        if (!currentPassword) {
            submitErrors.current = 'Vui lòng nhập mật khẩu hiện tại';
            isValid = false;
        }

        if (!newPassword) {
            submitErrors.new = 'Vui lòng nhập mật khẩu mới';
            isValid = false;
        } else if (newPassword.length < 8) {
            submitErrors.new = 'Mật khẩu phải có ít nhất 8 ký tự';
            isValid = false;
        } else if (!/[a-zA-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
            submitErrors.new = 'Mật khẩu phải bao gồm cả chữ và số';
            isValid = false;
        }

        if (!confirmPassword) {
            submitErrors.confirm = 'Vui lòng xác nhận mật khẩu';
            isValid = false;
        } else if (newPassword !== confirmPassword) {
            submitErrors.confirm = 'Mật khẩu không khớp';
            isValid = false;
        }

        setDebouncedErrors(submitErrors);

        if (!isValid) {
            // Also show toast for visibility
            // showToast('Vui lòng kiểm tra lại thông tin', 'error');
            return;
        }

        setIsLoading(true);

        try {
            await changePassword(currentPassword, newPassword);
            setIsLoading(false);
            showToast('Đổi mật khẩu thành công!', 'success');
            navigate('/settings');
        } catch (error) {
            console.error('Change password error:', error);
            setIsLoading(false);

            if (error.message && error.message.includes('Mật khẩu hiện tại không đúng')) {
                setDebouncedErrors(prev => ({ ...prev, current: 'Mật khẩu hiện tại không đúng' }));
                showToast('Mật khẩu hiện tại không đúng', 'error');
            } else {
                showToast(error.message || 'Đổi mật khẩu thất bại', 'error');
            }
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
                            <div className="flex justify-between items-center">
                                <label className="text-sm font-semibold text-gray-700">
                                    Mật khẩu hiện tại <span className="text-red-500">*</span>
                                </label>
                            </div>

                            <div className="relative">
                                <input
                                    type={showCurrentPassword ? 'text' : 'password'}
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    placeholder="Nhập mật khẩu hiện tại"
                                    className={`w-full px-4 py-3 pr-12 bg-gray-50 border rounded-lg focus:outline-none transition-all text-gray-900 ${debouncedErrors.current
                                        ? 'border-red-500 focus:border-red-500 bg-red-50/50'
                                        : 'border-gray-200 focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722]'
                                        }`}
                                />
                                <button
                                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                    className="absolute right-0 top-0 bottom-0 px-4 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showCurrentPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>

                            {/* Validation & Forgot Link */}
                            <div className="flex justify-between items-start min-h-[20px]">
                                {debouncedErrors.current ? (
                                    <p className="text-xs text-red-500 font-medium animate-in fade-in slide-in-from-top-1">
                                        {debouncedErrors.current}
                                    </p>
                                ) : <div></div>}

                                <button
                                    onClick={() => navigate('/forgot-password', { state: { from: '/settings/change-password' } })}
                                    className="text-xs font-semibold text-[#ff5722] hover:text-[#f4511e] hover:underline"
                                >
                                    Quên mật khẩu?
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
                                    className={`w-full px-4 py-3 pr-12 bg-gray-50 border rounded-lg focus:outline-none transition-all text-gray-900 ${debouncedErrors.new
                                        ? 'border-red-500 focus:border-red-500 bg-red-50/50'
                                        : 'border-gray-200 focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722]'
                                        }`}
                                />
                                <button
                                    onClick={() => setShowNewPassword(!showNewPassword)}
                                    className="absolute right-0 top-0 bottom-0 px-4 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                            {debouncedErrors.new && (
                                <p className="text-xs text-red-500 font-medium animate-in fade-in slide-in-from-top-1">
                                    {debouncedErrors.new}
                                </p>
                            )}

                            {/* PASSWORD STRENGTH INDICATOR */}
                            {newPassword && !debouncedErrors.new && (
                                <div className="space-y-2 pt-1">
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
                                    className={`w-full px-4 py-3 pr-12 bg-gray-50 border rounded-lg focus:outline-none transition-all text-gray-900 ${debouncedErrors.confirm
                                        ? 'border-red-500 focus:border-red-500 bg-red-50/50'
                                        : 'border-gray-200 focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722]'
                                        }`}
                                />
                                <button
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-0 top-0 bottom-0 px-4 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>

                            {debouncedErrors.confirm && (
                                <p className="text-xs text-red-500 font-medium animate-in fade-in slide-in-from-top-1">
                                    {debouncedErrors.confirm}
                                </p>
                            )}

                            {/* MATCH INDICATOR */}
                            {!debouncedErrors.confirm && confirmPassword && (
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
