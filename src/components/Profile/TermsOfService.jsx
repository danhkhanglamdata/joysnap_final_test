import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, FileText } from 'lucide-react';

const TermsOfService = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-white text-gray-900 pb-10">
            {/* Header */}
            <div className="sticky top-0 z-50 bg-white border-b border-gray-100 flex items-center px-4 py-3" style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                <button
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-all mr-3"
                >
                    <ChevronLeft className="w-6 h-6 text-gray-900" />
                </button>
                <h1 className="text-base font-bold flex-1">Điều Khoản Dịch Vụ</h1>
                <div className="w-10"></div>
            </div>

            {/* Content */}
            <div className="px-5 py-6 space-y-6">
                <div className="flex items-center justify-center mb-6">
                    <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center text-[#ff5722]">
                        <FileText size={32} />
                    </div>
                </div>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">1. Chào mừng bạn đến với ngôi nhà chung JoySnap</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Chúng tôi rất vinh dự khi được bạn tin chọn là nơi lưu giữ những khoảnh khắc quý giá trong cuộc sống. Mục tiêu của JoySnap là kiến tạo một không gian số ấm áp, nơi mọi kỷ niệm đều được nâng niu và trân trọng.
                        <br /><br />
                        Khi sử dụng dịch vụ của chúng tôi, đồng nghĩa với việc bạn đã thấu hiểu và đồng hành cùng các nguyên tắc dưới đây để cùng xây dựng một cộng đồng văn minh.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">2. Giá trị chúng tôi mang lại</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        JoySnap cung cấp nền tảng công nghệ giúp kết nối và sẻ chia cảm xúc thông qua các tính năng ưu việt:
                    </p>
                    <ul className="text-gray-600 text-sm leading-relaxed mt-2 space-y-1 ml-4">
                        <li>• <strong>Kiến tạo sự kiện:</strong> Dễ dàng tổ chức và mời bạn bè tham gia chỉ với một thao tác quét QR.</li>
                        <li>• <strong>Lưu giữ khoảnh khắc:</strong> Chia sẻ hình ảnh, video chất lượng cao vào dòng thời gian chung.</li>
                        <li>• <strong>Trao gửi yêu thương:</strong> Gửi gắm những lời cảm ơn chân thành qua thiệp điện tử tinh tế.</li>
                        <li>• <strong>Kết nối không giới hạn:</strong> Tham gia sự kiện nhanh chóng, thuận tiện mà không cần thủ tục rườm rà.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">3. Quyền sở hữu và Bảo vệ tác quyền</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Tại JoySnap, mỗi bức ảnh và dòng chữ bạn chia sẻ đều là tài sản trí tuệ và tinh thần của riêng bạn.
                        <br /><br />
                        Chúng tôi khẳng định bạn nắm giữ toàn quyền sở hữu đối với nội dung mình tạo ra. JoySnap chỉ đóng vai trò là "chiếc rương bảo mật" giúp lưu trữ an toàn và truyền tải trọn vẹn những cảm xúc đó đến đúng những người bạn yêu thương.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">4. Chuẩn mực cộng đồng</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Để duy trì một môi trường tích cực và văn minh, chúng tôi khuyến khích sự tương tác dựa trên sự tử tế và tôn trọng lẫn nhau.
                        <br /><br />
                        Chúng tôi xin phép từ chối lưu trữ những nội dung:
                    </p>
                    <ul className="text-gray-600 text-sm leading-relaxed mt-2 space-y-1 ml-4">
                        <li>• Vi phạm pháp luật hoặc xâm phạm quyền lợi của người khác.</li>
                        <li>• Mang tính chất đả kích, thù địch hoặc gây tổn thương.</li>
                        <li>• Chứa thông tin sai lệch, lừa đảo hoặc vi phạm thuần phong mỹ tục.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">5. Tôn trọng quyền riêng tư</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Bạn có toàn quyền kiểm soát không gian riêng tư của mình thông qua các chế độ linh hoạt:
                    </p>
                    <ul className="text-gray-600 text-sm leading-relaxed mt-2 space-y-1 ml-4">
                        <li>• <strong>Sự kiện Công khai:</strong> Mở rộng kết nối đến cộng đồng.</li>
                        <li>• <strong>Sự kiện Riêng tư:</strong> Bảo mật tuyệt đối với mã truy cập riêng.</li>
                        <li>• <strong>Chế độ Ẩn danh:</strong> Tự do chia sẻ cảm xúc một cách kín đáo.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">6. Bảo mật tài khoản</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Tài khoản JoySnap là chìa khóa định danh của bạn trong thế giới số. Chúng tôi khuyến nghị bạn bảo quản thông tin đăng nhập cẩn thận.
                        <br /><br />
                        Đội ngũ hỗ trợ của chúng tôi luôn túc trực để trợ giúp bạn ngay lập tức khi phát hiện bất kỳ dấu hiệu bất thường nào.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">7. Cam kết chất lượng</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Chúng tôi nỗ lực không ngừng để mang đến trải nghiệm dịch vụ ổn định và mượt mà nhất.
                        Tuy nhiên, trong quá trình vận hành kỹ thuật đôi khi khó tránh khỏi những gián đoạn khách quan, chúng tôi mong nhận được sự thấu hiểu từ phía bạn.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">8. Đồng hành và Phát triển</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        JoySnap luôn lắng nghe và đổi mới mỗi ngày để phục vụ bạn tốt hơn.
                        Mọi sự thay đổi về chính sách hay tính năng đều hướng đến mục tiêu duy nhất: Tối ưu hóa trải nghiệm của người dùng.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">9. Liên hệ</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Nếu có bất kỳ thắc mắc nào, đừng ngần ngại liên hệ với chúng tôi qua email:
                        <span className="text-[#ff5722] font-medium"> support@joysnap.app</span>
                    </p>
                </section>

                <div className="pt-4 border-t border-gray-100 text-center">
                    <p className="text-xs text-gray-400">Cập nhật lần cuối: 01/02/2026</p>
                </div>
            </div>
        </div>
    );
};

export default TermsOfService;
