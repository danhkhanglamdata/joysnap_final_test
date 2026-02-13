import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MessageCircle, Send, Star } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useUI } from '../../hooks/useUI';
import DesktopNavbar from './DesktopNavbar';

/**
 * DesktopFeedbackPage - User feedback submission page
 * 
 * Features:
 * - Category selection
 * - Rating system
 * - Text feedback
 * - Email contact (optional)
 */
const DesktopFeedbackPage = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showToast } = useUI();

    const [category, setCategory] = useState('');
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState('');
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const categories = [
        { value: 'bug', label: 'Báo lỗi', icon: '🐛' },
        { value: 'feature', label: 'Đề xuất tính năng', icon: '💡' },
        { value: 'ui', label: 'Giao diện / UX', icon: '🎨' },
        { value: 'performance', label: 'Hiệu suất', icon: '⚡' },
        { value: 'other', label: 'Khác', icon: '📝' }
    ];

    const handleSubmit = () => {
        // Validation
        if (!category) {
            showToast('Vui lòng chọn danh mục', 'error');
            return;
        }

        if (!feedback.trim()) {
            showToast('Vui lòng nhập nội dung phản hồi', 'error');
            return;
        }

        if (feedback.length < 10) {
            showToast('Nội dung phản hồi quá ngắn (tối thiểu 10 ký tự)', 'error');
            return;
        }

        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            const feedbackData = {
                user: user?.username || 'Khách',
                category,
                rating,
                feedback,
                email: email || user?.email,
                timestamp: new Date().toISOString()
            };

            console.log('Feedback submitted:', feedbackData);

            // In real app, would send to backend
            // await api.submitFeedback(feedbackData);

            setIsLoading(false);
            showToast('Cảm ơn bạn đã gửi phản hồi! 🧡', 'success');
            navigate(-1);
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-[#faf9f9]">
            <DesktopNavbar />

            <main className="max-w-3xl mx-auto px-8 py-8">
                {/* HEADER */}
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <ChevronLeft className="w-6 h-6 text-gray-600" />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Gửi phản hồi</h1>
                        <p className="text-gray-500 mt-1">Ý kiến của bạn giúp chúng tôi cải thiện JoySnap</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* MAIN FORM */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                            <div className="space-y-6">
                                {/* CATEGORY SELECTION */}
                                <div className="space-y-3">
                                    <label className="text-sm font-semibold text-gray-700">
                                        Danh mục <span className="text-red-500">*</span>
                                    </label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {categories.map((cat) => (
                                            <button
                                                key={cat.value}
                                                onClick={() => setCategory(cat.value)}
                                                className={`p-4 rounded-xl border-2 transition-all text-left ${category === cat.value
                                                    ? 'border-[#ff5722] bg-orange-50'
                                                    : 'border-gray-200 hover:border-gray-300 bg-white'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span className="text-2xl">{cat.icon}</span>
                                                    <span className={`font-semibold ${category === cat.value ? 'text-[#ff5722]' : 'text-gray-900'
                                                        }`}>
                                                        {cat.label}
                                                    </span>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* RATING */}
                                <div className="space-y-3">
                                    <label className="text-sm font-semibold text-gray-700">
                                        Đánh giá trải nghiệm (tùy chọn)
                                    </label>
                                    <div className="flex items-center gap-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                onClick={() => setRating(star)}
                                                className="focus:outline-none transition-transform hover:scale-110"
                                            >
                                                <Star
                                                    className={`w-8 h-8 ${star <= rating
                                                        ? 'fill-yellow-400 text-yellow-400'
                                                        : 'text-gray-300'
                                                        }`}
                                                />
                                            </button>
                                        ))}
                                        {rating > 0 && (
                                            <span className="ml-2 text-sm text-gray-600 font-medium">
                                                {rating === 1 && 'Rất tệ'}
                                                {rating === 2 && 'Tệ'}
                                                {rating === 3 && 'Bình thường'}
                                                {rating === 4 && 'Tốt'}
                                                {rating === 5 && 'Tuyệt vời'}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* FEEDBACK TEXT */}
                                <div className="space-y-3">
                                    <label className="text-sm font-semibold text-gray-700">
                                        Nội dung phản hồi <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        value={feedback}
                                        onChange={(e) => setFeedback(e.target.value)}
                                        placeholder="Vui lòng mô tả chi tiết vấn đề hoặc ý tưởng của bạn..."
                                        rows={8}
                                        maxLength={1000}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all text-gray-900 resize-none"
                                    />
                                    <div className="flex justify-between items-center text-xs text-gray-500">
                                        <span>Tối thiểu 10 ký tự</span>
                                        <span>{feedback.length}/1000</span>
                                    </div>
                                </div>

                                {/* EMAIL (Optional) */}
                                <div className="space-y-3">
                                    <label className="text-sm font-semibold text-gray-700">
                                        Email liên hệ (tùy chọn)
                                    </label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder={user?.email || 'your@email.com'}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all text-gray-900"
                                    />
                                    <p className="text-xs text-gray-500">
                                        Chúng tôi sẽ liên hệ nếu cần thêm thông tin
                                    </p>
                                </div>

                                {/* SUBMIT BUTTONS */}
                                <div className="flex gap-3 pt-4">
                                    <button
                                        onClick={() => navigate(-1)}
                                        className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 rounded-xl transition-all"
                                    >
                                        Hủy
                                    </button>
                                    <button
                                        onClick={handleSubmit}
                                        disabled={isLoading}
                                        className="flex-1 bg-[#ff5722] hover:bg-[#f4511e] text-white font-bold py-3 rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {isLoading ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                Đang gửi...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-5 h-5" />
                                                Gửi phản hồi
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SIDEBAR - Info */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-orange-50 rounded-lg">
                                    <MessageCircle className="w-6 h-6 text-[#ff5722]" />
                                </div>
                                <h3 className="font-bold text-gray-900">Gợi ý khi gửi</h3>
                            </div>

                            <div className="space-y-4 text-sm text-gray-600">
                                <div className="flex gap-2">
                                    <span className="text-green-500 flex-shrink-0">✓</span>
                                    <p>Mô tả chi tiết vấn đề hoặc ý tưởng</p>
                                </div>
                                <div className="flex gap-2">
                                    <span className="text-green-500 flex-shrink-0">✓</span>
                                    <p>Đính kèm ảnh chụp màn hình nếu có thể</p>
                                </div>
                                <div className="flex gap-2">
                                    <span className="text-green-500 flex-shrink-0">✓</span>
                                    <p>Ghi rõ thiết bị/trình duyệt bạn đang dùng</p>
                                </div>
                                <div className="flex gap-2">
                                    <span className="text-green-500 flex-shrink-0">✓</span>
                                    <p>Đề xuất giải pháp nếu có</p>
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-gray-100">
                                <p className="text-xs text-gray-500">
                                    Phản hồi của bạn sẽ được gửi đến đội ngũ phát triển JoySnap.
                                    Chúng tôi đọc tất cả các phản hồi! 🧡
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DesktopFeedbackPage;
