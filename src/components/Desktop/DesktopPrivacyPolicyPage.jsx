import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Shield, ChevronDown, ChevronUp, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import DesktopNavbar from './DesktopNavbar';

/**
 * DesktopPrivacyPolicyPage - Customer-centric redesign
 * 
 * Same approach as Terms of Service for consistency
 */
const DesktopPrivacyPolicyPage = () => {
    const navigate = useNavigate();
    const [expandedSection, setExpandedSection] = useState(null);
    const [activeSection, setActiveSection] = useState('section-1');

    const sections = [
        { id: 'section-1', title: 'Thông tin thu thập', icon: '📋' },
        { id: 'section-2', title: 'Cách sử dụng thông tin', icon: '🔍' },
        { id: 'section-3', title: 'Chia sẻ thông tin', icon: '🤝' },
        { id: 'section-4', title: 'Bảo vệ thông tin', icon: '🔒' },
        { id: 'section-5', title: 'Quyền của bạn', icon: '⚖️' },
        { id: 'section-6', title: 'Cookie & theo dõi', icon: '🍪' },
        { id: 'section-7', title: 'Lưu trữ dữ liệu', icon: '💾' },
        { id: 'section-8', title: 'Dịch vụ bên thứ ba', icon: '🔗' },
        { id: 'section-9', title: 'Thay đổi chính sách', icon: '🔄' },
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
                        <h1 className="text-3xl font-bold text-gray-900">Chính sách bảo mật</h1>
                        <p className="text-gray-500 mt-1">Cập nhật: 08/02/2026 • Đọc trong 12 phút</p>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-6">
                    {/* TABLE OF CONTENTS - Sticky Sidebar */}
                    <aside className="col-span-3 sticky top-24 h-fit">
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Shield className="w-5 h-5 text-[#ff5722]" />
                                Mục lục
                            </h3>
                            <nav className="space-y-1">
                                {sections.map((section) => (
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
                                    🔒 <strong>Cam kết:</strong> Chúng tôi không bán dữ liệu cá nhân của bạn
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
                                    <Shield className="w-6 h-6 text-[#ff5722]" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-orange-900 mb-2">Cam kết bảo mật của JoySnap</h3>
                                    <p className="text-orange-800 leading-relaxed">
                                        Quyền riêng tư của bạn rất quan trọng với chúng tôi. Chính sách này giải thích
                                        rõ ràng cách chúng tôi thu thập, bảo vệ và sử dụng thông tin của bạn. Chúng tôi
                                        cam kết <strong className="underline">không bán dữ liệu cá nhân</strong> cho bất kỳ ai.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Sections */}
                        <div className="space-y-4">
                            <CollapsibleSection
                                id="section-1"
                                number="1"
                                title="Thông tin chúng tôi thu thập"
                                expanded={expandedSection === 'section-1'}
                                onToggle={() => toggleSection('section-1')}
                            >
                                <SubSection title="Thông tin bạn cung cấp">
                                    <InfoGrid items={[
                                        { label: 'Tài khoản', value: 'Họ tên, email, mật khẩu, ngày sinh' },
                                        { label: 'Hồ sơ', value: 'Ảnh đại diện, tiểu sử' },
                                        { label: 'Nội dung', value: 'Hình ảnh, bình luận, sự kiện bạn tạo' }
                                    ]} />
                                </SubSection>

                                <SubSection title="Thông tin tự động thu thập">
                                    <InfoGrid items={[
                                        { label: 'Dữ liệu sử dụng', value: 'Thời gian truy cập, tính năng sử dụng' },
                                        { label: 'Thiết bị', value: 'Loại thiết bị, hệ điều hành, trình duyệt' },
                                        { label: 'Vị trí', value: 'Vị trí sự kiện (nếu bạn cho phép)' }
                                    ]} />
                                </SubSection>
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-2"
                                number="2"
                                title="Cách chúng tôi sử dụng thông tin"
                                expanded={expandedSection === 'section-2'}
                                onToggle={() => toggleSection('section-2')}
                            >
                                <p className="mb-3">Thông tin của bạn được sử dụng để:</p>
                                <CheckList items={[
                                    { text: 'Cung cấp dịch vụ', desc: 'Tạo tài khoản, tổ chức sự kiện, chia sẻ ảnh' },
                                    { text: 'Cải thiện trải nghiệm', desc: 'Tối ưu hóa tính năng, phân tích hành vi' },
                                    { text: 'Bảo mật', desc: 'Phát hiện và ngăn chặn hoạt động gian lận' },
                                    { text: 'Giao tiếp', desc: 'Gửi thông báo, cập nhật, hỗ trợ khách hàng' },
                                    { text: 'Tuân thủ pháp luật', desc: 'Đáp ứng yêu cầu pháp lý khi cần thiết' }
                                ]} />
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-3"
                                number="3"
                                title="Chia sẻ thông tin"
                                expanded={expandedSection === 'section-3'}
                                onToggle={() => toggleSection('section-3')}
                            >
                                <KeyPoint>
                                    Chúng tôi KHÔNG BÁN thông tin cá nhân của bạn
                                </KeyPoint>

                                <p className="mb-3">Chúng tôi chỉ chia sẻ thông tin trong các trường hợp sau:</p>

                                <div className="space-y-4">
                                    <ShareScenario
                                        icon="👥"
                                        title="Với người dùng khác"
                                        description="Thông tin công khai (ảnh, bình luận, sự kiện) hiển thị theo cài đặt quyền riêng tư của bạn"
                                    />
                                    <ShareScenario
                                        icon="🔧"
                                        title="Với đối tác dịch vụ"
                                        description="Nhà cung cấp lưu trữ đám mây, phân tích dữ liệu (bị ràng buộc bảo mật)"
                                    />
                                    <ShareScenario
                                        icon="⚖️"
                                        title="Yêu cầu pháp lý"
                                        description="Khi được yêu cầu bởi cơ quan có thẩm quyền"
                                    />
                                </div>
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-4"
                                number="4"
                                title="Bảo vệ thông tin"
                                expanded={expandedSection === 'section-4'}
                                onToggle={() => toggleSection('section-4')}
                            >
                                <SecurityMeasures />

                                <WarningBox>
                                    <p className="text-sm">
                                        <strong>Lưu ý:</strong> Không có hệ thống nào an toàn tuyệt đối. Chúng tôi khuyến
                                        nghị bạn sử dụng mật khẩu mạnh và không chia sẻ thông tin đăng nhập.
                                    </p>
                                </WarningBox>
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-5"
                                number="5"
                                title="Quyền của bạn"
                                expanded={expandedSection === 'section-5'}
                                onToggle={() => toggleSection('section-5')}
                            >
                                <p className="mb-4">Bạn có toàn quyền kiểm soát dữ liệu của mình:</p>
                                <RightsList items={[
                                    { icon: '👁', title: 'Truy cập', desc: 'Xem thông tin chúng tôi lưu trữ về bạn' },
                                    { icon: '✏️', title: 'Chỉnh sửa', desc: 'Cập nhật thông tin cá nhân bất cứ lúc nào' },
                                    { icon: '🗑', title: 'Xóa', desc: 'Yêu cầu xóa tài khoản và dữ liệu liên quan' },
                                    { icon: '📥', title: 'Xuất dữ liệu', desc: 'Tải về bản sao dữ liệu của bạn' },
                                    { icon: '🚫', title: 'Từ chối', desc: 'Không đồng ý với việc xử lý dữ liệu nhất định' }
                                ]} />

                                <div className="mt-4 bg-gray-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-700">
                                        Để thực hiện các quyền này, vui lòng liên hệ:{' '}
                                        <a href="mailto:privacy@joysnap.vn" className="text-[#ff5722] font-semibold">privacy@joysnap.vn</a>
                                    </p>
                                </div>
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-6"
                                number="6"
                                title="Cookie và công nghệ theo dõi"
                                expanded={expandedSection === 'section-6'}
                                onToggle={() => toggleSection('section-6')}
                            >
                                <p className="mb-3">Chúng tôi sử dụng cookie để:</p>
                                <CheckList items={[
                                    { text: 'Ghi nhớ đăng nhập và tùy chọn' },
                                    { text: 'Phân tích cách người dùng sử dụng ứng dụng' },
                                    { text: 'Cải thiện hiệu suất và bảo mật' }
                                ]} />
                                <p className="mt-3 text-sm text-gray-600">
                                    💡 Bạn có thể tắt cookie trong cài đặt trình duyệt, nhưng một số tính năng có thể
                                    không hoạt động đúng.
                                </p>
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-7"
                                number="7"
                                title="Lưu trữ dữ liệu"
                                expanded={expandedSection === 'section-7'}
                                onToggle={() => toggleSection('section-7')}
                            >
                                <p className="mb-3">Chúng tôi lưu trữ thông tin của bạn:</p>
                                <CheckList items={[
                                    { text: 'Trong suốt thời gian tài khoản còn hoạt động' },
                                    { text: 'Trong khoảng thời gian cần thiết để cung cấp dịch vụ' },
                                    { text: 'Để tuân thủ nghĩa vụ pháp lý' }
                                ]} />
                                <KeyPoint>
                                    Khi bạn xóa tài khoản, dữ liệu sẽ được xóa/ẩn danh trong vòng 30 ngày
                                </KeyPoint>
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-8"
                                number="8"
                                title="Dịch vụ bên thứ ba"
                                expanded={expandedSection === 'section-8'}
                                onToggle={() => toggleSection('section-8')}
                            >
                                <p>
                                    JoySnap có thể chứa liên kết đến trang web/dịch vụ bên thứ ba. Chúng tôi không chịu
                                    trách nhiệm về chính sách bảo mật của họ. Vui lòng đọc kỹ trước khi cung cấp thông tin.
                                </p>
                            </CollapsibleSection>

                            <CollapsibleSection
                                id="section-9"
                                number="9"
                                title="Thay đổi chính sách"
                                expanded={expandedSection === 'section-9'}
                                onToggle={() => toggleSection('section-9')}
                            >
                                <KeyPoint>
                                    Thay đổi quan trọng sẽ được thông báo qua email hoặc thông báo trong ứng dụng
                                </KeyPoint>
                                <p>
                                    Ngày "Cập nhật lần cuối" ở đầu trang cho biết phiên bản mới nhất của chính sách.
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
                                    <p className="font-semibold text-gray-900 mb-4">Có câu hỏi về bảo mật?</p>
                                    <div className="space-y-2 text-gray-700">
                                        <p>📧 Email: <a href="mailto:privacy@joysnap.vn" className="text-[#ff5722] font-semibold">privacy@joysnap.vn</a></p>
                                        <p>📞 Điện thoại: <span className="font-semibold">(+84) 123 456 789</span></p>
                                        <p>📍 Địa chỉ: <span className="font-semibold">123 Đường ABC, Quận XYZ, TP.HCM</span></p>
                                        <p>💬 Hoặc <a href="/settings/feedback" className="text-[#ff5722] font-semibold">gửi phản hồi</a> trực tiếp</p>
                                    </div>
                                </div>
                            </CollapsibleSection>
                        </div>

                        {/* Footer */}
                        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
                            <p className="text-sm text-gray-500">
                                © 2026 JoySnap. Chúng tôi cam kết bảo vệ quyền riêng tư của bạn.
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
    <div className="bg-orange-50 border-l-4 border-[#ff5722] p-4 rounded-r-lg">
        <p className="text-orange-900 font-semibold flex items-start gap-2">
            <span className="text-[#ff5722] flex-shrink-0">💡</span>
            {children}
        </p>
    </div>
);

const CheckList = ({ items }) => (
    <ul className="space-y-3">
        {items.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
                <Check className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-500" />
                <div>
                    <span className="font-semibold text-gray-900">{item.text}</span>
                    {item.desc && <p className="text-sm text-gray-600 mt-0.5">{item.desc}</p>}
                </div>
            </li>
        ))}
    </ul>
);

const SubSection = ({ title, children }) => (
    <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#ff5722] rounded-full"></span>
            {title}
        </h4>
        {children}
    </div>
);

const InfoGrid = ({ items }) => (
    <div className="grid gap-3">
        {items.map((item, i) => (
            <div key={i} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="font-semibold text-gray-900 min-w-[100px]">{item.label}:</span>
                <span className="text-gray-700">{item.value}</span>
            </div>
        ))}
    </div>
);

const ShareScenario = ({ icon, title, description }) => (
    <div className="flex gap-4 p-4 bg-gray-50 rounded-lg">
        <span className="text-2xl flex-shrink-0">{icon}</span>
        <div>
            <h5 className="font-semibold text-gray-900 mb-1">{title}</h5>
            <p className="text-sm text-gray-600">{description}</p>
        </div>
    </div>
);

const SecurityMeasures = () => (
    <div className="grid grid-cols-2 gap-3">
        {[
            { icon: '🔐', title: 'Mã hóa', desc: 'Mật khẩu được mã hóa, HTTPS' },
            { icon: '🔑', title: 'Kiểm soát truy cập', desc: 'Chỉ nhân viên ủy quyền' },
            { icon: '📡', title: 'Giám sát 24/7', desc: 'Phát hiện xâm nhập' },
            { icon: '💾', title: 'Sao lưu', desc: 'Dữ liệu được backup định kỳ' }
        ].map((item, i) => (
            <div key={i} className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="text-2xl mb-2">{item.icon}</div>
                <h5 className="font-semibold text-gray-900 mb-1 text-sm">{item.title}</h5>
                <p className="text-xs text-gray-600">{item.desc}</p>
            </div>
        ))}
    </div>
);

const RightsList = ({ items }) => (
    <div className="grid gap-3">
        {items.map((item, i) => (
            <div key={i} className="flex items-start gap-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                    <h5 className="font-semibold text-gray-900 mb-1">{item.title}</h5>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
            </div>
        ))}
    </div>
);

const WarningBox = ({ children }) => (
    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mt-4">
        {children}
    </div>
);

export default DesktopPrivacyPolicyPage;
