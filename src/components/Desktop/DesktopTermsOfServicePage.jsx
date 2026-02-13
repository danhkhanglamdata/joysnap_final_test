import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, FileText, ChevronDown, ChevronUp, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import DesktopNavbar from './DesktopNavbar';

/**
 * DesktopTermsOfServicePage - Customer-centric redesign
 * 
 * Focus: Easy to read, navigate, and understand
 * Features:
 * - Table of Contents with navigation
 * - Collapsible sections
 * - Highlighted key points
 * - Progress indicator
 */
const DesktopTermsOfServicePage = () => {
    const navigate = useNavigate();
    const [expandedSection, setExpandedSection] = useState(null);
    const [activeSection, setActiveSection] = useState('section-1');

    const sections = [
        { id: 'section-1', title: 'Chấp nhận điều khoản', icon: '✓' },
        { id: 'section-2', title: 'Mô tả dịch vụ', icon: '📱' },
        { id: 'section-3', title: 'Tài khoản người dùng', icon: '👤' },
        { id: 'section-4', title: 'Nội dung người dùng', icon: '📸' },
        { id: 'section-5', title: 'Quyền sở hữu trí tuệ', icon: '©' },
        { id: 'section-6', title: 'Hành vi bị cấm', icon: '🚫' },
        { id: 'section-7', title: 'Chấm dứt', icon: '⏹' },
        { id: 'section-8', title: 'Giới hạn trách nhiệm', icon: '⚠️' },
        { id: 'section-9', title: 'Thay đổi điều khoản', icon: '🔄' },
        { id: 'section-10', title: 'Liên hệ', icon: '📧' }
    ];

    const toggleSection = (id) => {
        setExpandedSection(expandedSection === id ? null : id);
    };

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setActiveSection(id);
        }
    };

    // Track scroll position for active section
    useEffect(() => {
        const handleScroll = () => {
            const sectionElements = sections.map(s => ({
                id: s.id,
                element: document.getElementById(s.id)
            }));

            for (let i = sectionElements.length - 1; i >= 0; i--) {
                const { id, element } = sectionElements[i];
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 200) {
                        setActiveSection(id);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen bg-[#faf9f9]">
            <DesktopNavbar />

            <main className="max-w-7xl mx-auto px-8 py-8">
                {/* HEADER */}
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <ChevronLeft className="w-6 h-6 text-gray-600" />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Điều khoản dịch vụ</h1>
                        <p className="text-gray-500 mt-1">Cập nhật: 08/02/2026 • Đọc trong 10 phút</p>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-6">
                    {/* TABLE OF CONTENTS - Sticky Sidebar */}
                    <aside className="col-span-3 sticky top-24 h-fit">
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <FileText className="w-5 h-5 text-[#ff5722]" />
                                Mục lục
                            </h3>
                            <nav className="space-y-1">
                                {sections.map((section, index) => (
                                    <button
                                        key={section.id}
                                        onClick={() => scrollToSection(section.id)}
                                        className={`w-full text-left px-3 py-2 rounded-lg transition-all flex items-center gap-2 ${activeSection === section.id
                                                ? 'bg-orange-50 text-[#ff5722] font-semibold'
                                                : 'text-gray-600 hover:bg-gray-50'
                                            }`}
                                    >
                                        <span className="text-sm">{section.icon}</span>
                                        <span className="text-sm flex-1">{section.title}</span>
                                        {activeSection === section.id && (
                                            <Check className="w-4 h-4 text-[#ff5722]" />
                                        )}
                                    </button>
                                ))}
                            </nav>

                            {/* Quick Info */}
                            <div className="mt-6 pt-6 border-t border-gray-100">
                                <p className="text-xs text-gray-500 leading-relaxed">
                                    💡 <strong>Mẹo:</strong> Click vào mục để chuyển nhanh đến phần đó
                                </p>
                            </div>
                        </div>
                    </aside>

                    {/* MAIN CONTENT */}
                    <div className="col-span-9">
                        {/* Intro Card */}
                        <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 border border-orange-200 rounded-2xl p-6 mb-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white rounded-xl shadow-sm">
                                    <FileText className="w-6 h-6 text-[#ff5722]" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-orange-900 mb-2">Chào mừng đến với JoySnap!</h3>
                                    <p className="text-orange-800 leading-relaxed">
                                        Điều khoản dịch vụ này giải thích quyền và trách nhiệm của bạn khi sử dụng JoySnap.
                                        Chúng tôi đã cố gắng viết một cách dễ hiểu nhất có thể. Nếu có thắc mắc, đừng ngần ngại <a href="/settings/feedback" className="underline font-semibold">liên hệ với chúng tôi</a>.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Sections */}
                        <div className="space-y-4">
                            <CollapsibleSection
                                id="section-1"
                                number="1"
                                title="Chấp nhận điều khoản"
                                expanded={expandedSection === 'section-1'}
                                onToggle={() => toggleSection('section-1')}
                            >
                                <KeyPoint>
                                    Bằng việc sử dụng JoySnap, bạn đồng ý với tất cả các điều khoản này.
                                </KeyPoint>
                                <p>
                                    Khi truy cập và sử dụng JoySnap, bạn chấp nhận tuân thủ các điều khoản và điều kiện
                                    được nêu trong tài liệu này. Nếu bạn không đồng ý với bất kỳ phần nào, vui lòng không
                                    sử dụng dịch vụ.
                                </p>
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-2"
                                number="2"
                                title="Mô tả dịch vụ"
                                expanded={expandedSection === 'section-2'}
                                onToggle={() => toggleSection('section-2')}
                            >
                                <p className="mb-3">JoySnap là nền tảng chia sẻ ảnh và tạo sự kiện, cho phép bạn:</p>
                                <FeatureList items={[
                                    'Tạo và quản lý sự kiện',
                                    'Chia sẻ hình ảnh và bình luận',
                                    'Tương tác với người dùng khác',
                                    'Lưu trữ kỷ niệm của các sự kiện'
                                ]} />
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-3"
                                number="3"
                                title="Tài khoản người dùng"
                                expanded={expandedSection === 'section-3'}
                                onToggle={() => toggleSection('section-3')}
                            >
                                <SubSection title="Đăng ký tài khoản">
                                    <KeyPoint>Bạn phải cung cấp thông tin chính xác và giữ bí mật thông tin đăng nhập.</KeyPoint>
                                    <p>
                                        Bạn chịu trách nhiệm về tất cả hoạt động diễn ra dưới tài khoản của bạn.
                                    </p>
                                </SubSection>

                                <SubSection title="Trách nhiệm của bạn">
                                    <p>
                                        Bạn chịu trách nhiệm về tất cả nội dung được đăng tải từ tài khoản của mình,
                                        bao gồm hình ảnh, bình luận và thông tin sự kiện.
                                    </p>
                                </SubSection>
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-4"
                                number="4"
                                title="Nội dung người dùng"
                                expanded={expandedSection === 'section-4'}
                                onToggle={() => toggleSection('section-4')}
                            >
                                <p className="mb-3">Khi đăng tải nội dung lên JoySnap, bạn cam kết:</p>
                                <CheckList items={[
                                    'Bạn sở hữu hoặc có quyền sử dụng nội dung',
                                    'Không vi phạm bản quyền của người khác',
                                    'Không chứa nội dung bất hợp pháp hoặc gây hại',
                                    'Tôn trọng quyền riêng tư của người khác'
                                ]} />
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-5"
                                number="5"
                                title="Quyền sở hữu trí tuệ"
                                expanded={expandedSection === 'section-5'}
                                onToggle={() => toggleSection('section-5')}
                            >
                                <KeyPoint>
                                    Tất cả quyền sở hữu trí tuệ của JoySnap (thiết kế, logo, mã nguồn) thuộc về chúng tôi.
                                </KeyPoint>
                                <p>
                                    Bạn được cấp quyền sử dụng có giới hạn để truy cập và sử dụng dịch vụ theo đúng
                                    mục đích.
                                </p>
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-6"
                                number="6"
                                title="Hành vi bị cấm"
                                expanded={expandedSection === 'section-6'}
                                onToggle={() => toggleSection('section-6')}
                            >
                                <WarningBox>
                                    <p className="font-semibold mb-2">⚠️ Các hành vi sau đây bị nghiêm cấm:</p>
                                    <CheckList variant="warning" items={[
                                        'Sử dụng cho mục đích bất hợp pháp',
                                        'Đăng spam hoặc quảng cáo không được phép',
                                        'Truy cập trái phép vào hệ thống',
                                        'Sử dụng bot hoặc tự động hóa',
                                        'Quấy rối hoặc bắt nạt người khác'
                                    ]} />
                                </WarningBox>
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-7"
                                number="7"
                                title="Chấm dứt"
                                expanded={expandedSection === 'section-7'}
                                onToggle={() => toggleSection('section-7')}
                            >
                                <p>
                                    Chúng tôi có quyền tạm ngưng hoặc chấm dứt tài khoản nếu bạn vi phạm điều khoản.
                                    Bạn cũng có thể tự xóa tài khoản bất cứ lúc nào trong phần Cài đặt.
                                </p>
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-8"
                                number="8"
                                title="Giới hạn trách nhiệm"
                                expanded={expandedSection === 'section-8'}
                                onToggle={() => toggleSection('section-8')}
                            >
                                <p className="mb-3">JoySnap được cung cấp "như hiện tại". Chúng tôi không chịu trách nhiệm về:</p>
                                <CheckList items={[
                                    'Thiệt hại từ việc sử dụng dịch vụ',
                                    'Mất mát dữ liệu hoặc gián đoạn',
                                    'Hành vi của người dùng khác',
                                    'Nội dung do người dùng đăng tải'
                                ]} />
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-9"
                                number="9"
                                title="Thay đổi điều khoản"
                                expanded={expandedSection === 'section-9'}
                                onToggle={() => toggleSection('section-9')}
                            >
                                <KeyPoint>
                                    Chúng tôi có thể cập nhật điều khoản này. Thay đổi quan trọng sẽ được thông báo trước.
                                </KeyPoint>
                                <p>
                                    Việc bạn tiếp tục sử dụng sau khi thay đổi có nghĩa là bạn chấp nhận điều khoản mới.
                                </p>
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-10"
                                number="10"
                                title="Liên hệ"
                                expanded={expandedSection === 'section-10'}
                                onToggle={() => toggleSection('section-10')}
                            >
                                <div className="bg-gray-50 rounded-xl p-6">
                                    <p className="font-semibold text-gray-900 mb-4">Có câu hỏi về Điều khoản dịch vụ?</p>
                                    <div className="space-y-2 text-gray-700">
                                        <p>📧 Email: <a href="mailto:support@joysnap.vn" className="text-[#ff5722] font-semibold">support@joysnap.vn</a></p>
                                        <p>📞 Điện thoại: <span className="font-semibold">(+84) 123 456 789</span></p>
                                        <p>💬 Hoặc <a href="/settings/feedback" className="text-[#ff5722] font-semibold">gửi phản hồi</a> trực tiếp</p>
                                    </div>
                                </div>
                            </CollapsibleSection>
                        </div>

                        {/* Footer */}
                        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
                            <p className="text-sm text-gray-500">
                                © 2026 JoySnap. Bản quyền thuộc về JoySnap.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

// ===== SUB-COMPONENTS =====

const CollapsibleSection = ({ id, number, title, expanded, onToggle, children }) => {
    return (
        <div id={id} className="scroll-mt-24 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <button
                onClick={onToggle}
                className="w-full p-6 flex items-center gap-4 hover:bg-gray-50 transition-colors"
            >
                <div className="flex items-center justify-center w-10 h-10 bg-[#ff5722] text-white rounded-xl font-bold">
                    {number}
                </div>
                <h2 className="flex-1 text-left text-xl font-bold text-gray-900">{title}</h2>
                {expanded ? (
                    <ChevronUp className="w-6 h-6 text-gray-400" />
                ) : (
                    <ChevronDown className="w-6 h-6 text-gray-400" />
                )}
            </button>

            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="px-6 pb-6 text-gray-700 space-y-4">
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const KeyPoint = ({ children }) => (
    <div className="bg-orange-50 border-l-4 border-[#ff5722] p-4 rounded-r-lg mb-4">
        <p className="text-orange-900 font-semibold flex items-start gap-2">
            <span className="text-[#ff5722] flex-shrink-0">💡</span>
            {children}
        </p>
    </div>
);

const FeatureList = ({ items }) => (
    <ul className="space-y-2">
        {items.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
                <span className="text-[#ff5722] mt-1">✓</span>
                <span>{item}</span>
            </li>
        ))}
    </ul>
);

const CheckList = ({ items, variant = 'normal' }) => (
    <ul className="space-y-2">
        {items.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
                <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${variant === 'warning' ? 'text-red-500' : 'text-green-500'
                    }`} />
                <span>{item}</span>
            </li>
        ))}
    </ul>
);

const SubSection = ({ title, children }) => (
    <div className="mb-4">
        <h4 className="font-semibold text-gray-900 mb-2">{title}</h4>
        {children}
    </div>
);

const WarningBox = ({ children }) => (
    <div className="bg-red-50 border border-red-200 rounded-xl p-5">
        {children}
    </div>
);

export default DesktopTermsOfServicePage;
