import React, { useState, useEffect } from 'react';
import { User, Calendar, Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { validateEmailAvailability, checkUsernameAvailability } from '../../../services/mockAuthService';

// ============ STEP 1: NAME ============
export const DesktopStepName = ({ onNext, initialData }) => {
    const [firstName, setFirstName] = useState(initialData?.firstName || '');
    const [lastName, setLastName] = useState(initialData?.lastName || '');
    const isValid = firstName.trim().length > 0;

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Tên <span className="text-red-500">*</span></label>
                    <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Tên của bạn"
                        className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                        autoFocus
                    />
                </div>
                <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Họ</label>
                    <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Họ (tuỳ chọn)"
                        className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                    />
                </div>
            </div>

            <button
                onClick={() => onNext({ firstName, lastName })}
                disabled={!isValid}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${isValid
                    ? 'bg-[#ff5722] text-white hover:bg-[#f4511e] shadow-lg shadow-orange-500/20 active:scale-[0.98]'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
            >
                Tiếp tục
            </button>
        </div>
    );
};

// ============ STEP 2: DOB ============
export const DesktopStepDOB = ({ onNext, initialData }) => {
    const [dob, setDob] = useState(initialData?.dob || '');
    const isValid = dob.length > 0;

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Ngày sinh <span className="text-red-500">*</span></label>
                <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="date"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 pl-12 pr-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                    />
                </div>
                <p className="text-xs text-gray-500 mt-2 ml-1">
                    Thông tin này giúp chúng tôi mang đến trải nghiệm phù hợp với lứa tuổi của bạn.
                </p>
            </div>

            <button
                onClick={() => onNext({ dob })}
                disabled={!isValid}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${isValid
                    ? 'bg-[#ff5722] text-white hover:bg-[#f4511e] shadow-lg shadow-orange-500/20 active:scale-[0.98]'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
            >
                Tiếp tục
            </button>
        </div>
    );
};

// ============ STEP 3: USERNAME ============
export const DesktopStepUsername = ({ onNext, firstName, lastName }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isChecking, setIsChecking] = useState(false);
    const [isValidUser, setIsValidUser] = useState(null);
    const [userMessage, setUserMessage] = useState('');

    // Generate suggestion
    useEffect(() => {
        if ((firstName || lastName) && !username) {
            const cleanName = (str) => {
                if (!str) return '';
                return str.normalize("NFD")
                    .replace(/[\u0300-\u036f]/g, "")
                    .replace(/[^a-zA-Z0-9]/g, "")
                    .toLowerCase();
            };
            const f = cleanName(firstName);
            const l = cleanName(lastName);
            // Mobile pattern: Last + First + Random (10-99)
            const suggestion = `${l}${f}${Math.floor(Math.random() * 90) + 10}`;
            setUsername(suggestion);
        }
    }, [firstName, lastName]);

    // Check username debounce
    useEffect(() => {
        setIsValidUser(null);
        setUserMessage('');
        const timer = setTimeout(() => {
            if (username.length >= 3) checkUsername(username);
        }, 800);
        return () => clearTimeout(timer);
    }, [username]);

    const checkUsername = async (val) => {
        setIsChecking(true);
        const result = await checkUsernameAvailability(val);
        setIsChecking(false);
        setIsValidUser(result.isAvailable);
        setUserMessage(result.message);
    };

    const isValid = isValidUser === true && password.length >= 8;

    return (
        <div className="space-y-5 animate-fade-in">
            {/* Username */}
            <div>
                <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Tên đăng nhập</label>
                <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value.replace(/[^\x00-\x7F]/g, "").toLowerCase().replace(/\s/g, ''))}
                        className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 pl-12 pr-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                        placeholder="username"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        {isChecking && <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />}
                        {!isChecking && isValidUser === true && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                        {!isChecking && isValidUser === false && <AlertCircle className="w-5 h-5 text-red-500" />}
                    </div>
                </div>
                <p className={`text-xs mt-1.5 ml-1 font-medium ${isValidUser === false ? 'text-red-500' : 'text-gray-500'}`}>
                    {userMessage || "Tên đăng nhập viết liền không dấu."}
                </p>
            </div>

            {/* Password */}
            <div>
                <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Mật khẩu</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value.replace(/[^\x00-\x7F]/g, ""))}
                    placeholder="Mật khẩu (tối thiểu 8 ký tự)"
                    className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                />
            </div>

            <button
                onClick={() => onNext({ username, password })}
                disabled={!isValid}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all mt-4 ${isValid
                    ? 'bg-[#ff5722] text-white hover:bg-[#f4511e] shadow-lg shadow-orange-500/20 active:scale-[0.98]'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
            >
                Tiếp tục
            </button>
        </div>
    );
};

// ============ STEP 4: EMAIL ============
export const DesktopStepEmail = ({ onNext }) => {
    const [email, setEmail] = useState('');
    const [isChecking, setIsChecking] = useState(false);
    const [isValid, setIsValid] = useState(null);
    const [message, setMessage] = useState('');

    useEffect(() => {
        setIsValid(null);
        const timer = setTimeout(() => {
            if (email.length > 5 && email.includes('@')) checkEmail(email);
        }, 800);
        return () => clearTimeout(timer);
    }, [email]);

    const checkEmail = async (val) => {
        setIsChecking(true);
        const result = await validateEmailAvailability(val);
        setIsChecking(false);
        setIsValid(result.isValid);
        setMessage(result.message);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Email xác thực</label>
                <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 pl-12 pr-4 py-3 rounded-xl text-sm outline-none transition-all font-medium border border-transparent focus:border-[#ff5722] focus:bg-white"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        {isChecking && <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />}
                        {!isChecking && isValid === true && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                        {!isChecking && isValid === false && <AlertCircle className="w-5 h-5 text-red-500" />}
                    </div>
                </div>
                <p className={`text-xs mt-1.5 ml-1 font-medium ${isValid === false ? 'text-red-500' : 'text-gray-500'}`}>
                    {message || "Email dùng để lấy lại mật khẩu và nhận thông báo."}
                </p>
            </div>

            <button
                onClick={() => onNext({ email })}
                disabled={!isValid}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${isValid
                    ? 'bg-[#ff5722] text-white hover:bg-[#f4511e] shadow-lg shadow-orange-500/20 active:scale-[0.98]'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
            >
                Hoàn tất đăng ký
            </button>
        </div>
    );
};
