import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const ChangePasswordScreen = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    // Form State
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // UI State
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Error State
    const [errors, setErrors] = useState({
        current: '',
        new: '',
        confirm: ''
    });

    // Helpers
    const isLengthValid = newPassword.length >= 8;
    const isAllNumbers = /^\d+$/.test(newPassword);

    const validate = () => {
        const newErrors = {};
        let isValid = true;
        const savedUser = user || JSON.parse(localStorage.getItem('joysnap_user'));
        const actualCurrentPass = savedUser?.password || 'password123'; // Fallback for dev

        // 1. Validate Current Password
        if (!currentPassword) {
            newErrors.current = 'Vui lòng nhập mật khẩu hiện tại';
            isValid = false;
        } else if (currentPassword !== actualCurrentPass) {
            newErrors.current = 'Mật khẩu hiện tại không đúng';
            isValid = false;
        }

        // 2. Validate New Password
        if (!newPassword) {
            newErrors.new = 'Vui lòng nhập mật khẩu mới';
            isValid = false;
        } else if (!isLengthValid) {
            newErrors.new = 'Mật khẩu phải có ít nhất 8 ký tự';
            isValid = false;
        }

        // 3. Validate Confirm Password
        if (!confirmPassword) {
            newErrors.confirm = 'Vui lòng xác nhận mật khẩu';
            isValid = false;
        } else if (newPassword !== confirmPassword) {
            newErrors.confirm = 'Mật khẩu xác nhận không khớp';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = () => {
        if (!validate()) return;

        setIsLoading(true);
        // Simulate API delay
        setTimeout(() => {
            // Update password in local storage
            const savedUser = user || JSON.parse(localStorage.getItem('joysnap_user'));
            if (savedUser) {
                const updatedUser = { ...savedUser, password: newPassword };
                localStorage.setItem('joysnap_user', JSON.stringify(updatedUser));
            }

            setIsLoading(false);
            alert('Đổi mật khẩu thành công!');
            navigate(-1);
        }, 1500);
    };

    // Clear checks on type
    const handleType = (field, value, setter) => {
        setter(value);
        if (errors[field]) {
            setErrors({ ...errors, [field]: '' });
        }
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="sticky top-0 z-50 bg-white border-b border-gray-100 flex items-center justify-between px-4 py-3" style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                <button
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all"
                >
                    <ChevronLeft className="w-6 h-6 text-gray-900" />
                </button>
                <h1 className="text-base font-bold text-gray-900">Đổi mật khẩu</h1>
                <div className="w-10 h-10"></div>
            </div>

            <div className="px-6 py-8 space-y-6">

                {/* Current Password */}
                <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase ml-1">Mật khẩu hiện tại</label>
                    <div className="relative">
                        <input
                            type={showCurrent ? "text" : "password"}
                            value={currentPassword}
                            onChange={(e) => handleType('current', e.target.value, setCurrentPassword)}
                            placeholder="Nhập mật khẩu hiện tại"
                            className={`w-full bg-gray-50 text-gray-900 px-4 py-3.5 rounded-xl border focus:ring-1 outline-none transition-all font-medium ${errors.current
                                    ? 'border-red-500 focus:border-red-500 focus:ring-red-200 bg-red-50/50'
                                    : 'border-gray-200 focus:border-[#ff5722] focus:ring-[#ff5722]'
                                }`}
                        />
                        <button
                            onClick={() => setShowCurrent(!showCurrent)}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
                        >
                            {showCurrent ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                    {errors.current && (
                        <p className="text-xs text-red-500 ml-1 font-medium animate-pulse">{errors.current}</p>
                    )}
                    <div className="flex justify-end">
                        <button
                            onClick={() => navigate('/settings/forgot-password')}
                            className="text-xs font-semibold text-[#ff5722] hover:text-[#f4511e]"
                        >
                            Quên mật khẩu?
                        </button>
                    </div>
                </div>

                <hr className="border-gray-100 my-2" />

                {/* New Password */}
                <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase ml-1">Mật khẩu mới</label>
                    <div className="relative">
                        <input
                            type={showNew ? "text" : "password"}
                            value={newPassword}
                            onChange={(e) => handleType('new', e.target.value, setNewPassword)}
                            placeholder="Nhập mật khẩu mới"
                            className={`w-full bg-gray-50 text-gray-900 px-4 py-3.5 rounded-xl border focus:ring-1 outline-none transition-all font-medium ${errors.new
                                    ? 'border-red-500 focus:border-red-500 focus:ring-red-200 bg-red-50/50'
                                    : 'border-gray-200 focus:border-[#ff5722] focus:ring-[#ff5722]'
                                }`}
                        />
                        <button
                            onClick={() => setShowNew(!showNew)}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
                        >
                            {showNew ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>

                    {/* Validation Feedback */}
                    <div className="space-y-1 mt-1 ml-1">
                        {/* Error Message */}
                        {errors.new && (
                            <p className="text-xs text-red-500 font-medium animate-pulse mb-1">{errors.new}</p>
                        )}

                        {/* Length Check */}
                        <div className={`text-xs flex items-center gap-1.5 font-medium transition-colors ${isLengthValid ? 'text-green-600' : 'text-gray-400'}`}>
                            {isLengthValid ? <CheckCircle2 className="w-3.5 h-3.5" /> : <div className="w-3.5 h-3.5 rounded-full border border-gray-300" />}
                            <span>Tối thiểu 8 ký tự</span>
                        </div>

                        {/* Weak Password Warning */}
                        {isLengthValid && isAllNumbers && (
                            <div className="text-xs flex items-center gap-1.5 font-medium text-orange-500 animate-pulse">
                                <AlertCircle className="w-3.5 h-3.5" />
                                <span>Mật khẩu chưa mạnh (nên thêm chữ cái)</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase ml-1">Xác nhận mật khẩu mới</label>
                    <div className="relative">
                        <input
                            type={showConfirm ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) => handleType('confirm', e.target.value, setConfirmPassword)}
                            placeholder="Nhập lại mật khẩu mới"
                            className={`w-full bg-gray-50 text-gray-900 px-4 py-3.5 rounded-xl border focus:ring-1 outline-none transition-all font-medium ${errors.confirm
                                    ? 'border-red-500 focus:border-red-500 focus:ring-red-200 bg-red-50/50'
                                    : 'border-gray-200 focus:border-[#ff5722] focus:ring-[#ff5722]'
                                }`}
                        />
                        <button
                            onClick={() => setShowConfirm(!showConfirm)}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
                        >
                            {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                    {errors.confirm && (
                        <p className="text-xs text-red-500 ml-1 font-medium animate-pulse">{errors.confirm}</p>
                    )}
                </div>

                {/* Submit Button */}
                <button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className="w-full bg-[#ff5722] hover:bg-[#f4511e] text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-500/30 transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-8"
                >
                    {isLoading ? 'Đang lưu...' : 'Lưu mật khẩu'}
                </button>

            </div>
        </div>
    );
};

export default ChangePasswordScreen;
