import React, { useState, useEffect, useContext } from 'react';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { activateAccount } from '../../services/authService';
import { AuthContext } from '../../contexts/AuthContext';

const StepEmail = ({ onNext, registrationData }) => {
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const [email, setEmail] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState('');
    const [isValidEmail, setIsValidEmail] = useState(false);

    // Simple email validation
    useEffect(() => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setIsValidEmail(emailRegex.test(email));
        setError(''); // Clear error on typing
    }, [email]);

    const handleComplete = async () => {
        if (!isValidEmail) {
            setError('Vui lòng nhập email hợp lệ');
            return;
        }

        if (!registrationData || !registrationData.userId) {
            setError('Thiếu thông tin đăng ký. Vui lòng thử lại.');
            return;
        }

        setIsProcessing(true);
        setError('');

        try {
            // Step 1: Activate account with email
            await activateAccount(registrationData.userId, email);

            // Step 2: Auto-login
            const loginResult = await login(registrationData.username, registrationData.password);

            if (loginResult.success) {
                // Navigate to home
                navigate('/home');
            } else {
                // Activation successful but login failed
                // Navigate to login page
                setError('Kích hoạt thành công! Vui lòng đăng nhập.');
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            }
        } catch (err) {
            console.error('Activation flow error:', err);
            setError(err.message || 'Đã có lỗi xảy ra. Vui lòng thử lại.');
            setIsProcessing(false);
        }
    };

    return (
        <div className="flex flex-col h-full animate-slide-in">
            <div className="space-y-4 mt-4">
                <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Email</label>
                    <div className="relative">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value.replace(/[^\x00-\x7F]/g, ""))}
                            placeholder="Nhập địa chỉ email"
                            disabled={isProcessing}
                            className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white disabled:opacity-50"
                        />
                    </div>

                    {/* Validation Message */}
                    {email.length > 0 && !isProcessing && (
                        <div className="flex items-center gap-2 mt-2 ml-1 min-h-[20px]">
                            {isValidEmail ? (
                                <>
                                    <CheckCircle2 className="h-4 w-4 text-green-500 animate-scale-in" />
                                    <p className="text-xs font-medium text-green-500">Email hợp lệ</p>
                                </>
                            ) : (
                                <>
                                    <AlertCircle className="h-4 w-4 text-red-500 animate-scale-in" />
                                    <p className="text-xs font-medium text-red-500">Email không hợp lệ</p>
                                </>
                            )}
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="mt-3 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                            <p className="text-sm text-red-500 font-medium text-center">{error}</p>
                        </div>
                    )}
                </div>

                <button
                    onClick={handleComplete}
                    disabled={!isValidEmail || isProcessing}
                    className={`w-full py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all transform active:scale-[0.98] mt-8 ${isValidEmail && !isProcessing
                            ? 'bg-[#ff5722] text-white hover:bg-[#f4511e] shadow-lg shadow-orange-500/20'
                            : 'bg-gray-100 cursor-not-allowed text-gray-400'
                        }`}
                >
                    {isProcessing ? (
                        <div className="flex items-center justify-center gap-2">
                            <Loader2 className="h-5 w-5 animate-spin" />
                            <span>Đang xử lý...</span>
                        </div>
                    ) : (
                        'Hoàn tất'
                    )}
                </button>
            </div>
        </div>
    );
};

export default StepEmail;
