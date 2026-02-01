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
                <h1 className="text-lg font-bold flex-1">Điều Khoản Dịch Vụ</h1>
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
                    <h2 className="text-lg font-bold mb-3 text-gray-800">1. Chào mừng đến với JoySnap</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Cảm ơn bạn đã lựa chọn JoySnap làm nơi lưu giữ và chia sẻ những khoảnh khắc quý giá.
                        Mục tiêu của chúng tôi là xây dựng một không gian kỹ thuật số ấm áp, nơi mọi kỷ niệm đều được trân trọng.
                        <br /><br />
                        Bằng việc sử dụng JoySnap, bạn đồng ý với các điều khoản dưới đây. Nếu chưa đồng ý, bạn vui lòng không sử dụng dịch vụ nhé.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">2. JoySnap mang đến cho bạn</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        JoySnap là nền tảng chia sẻ khoảnh khắc sự kiện, giúp bạn:
                    </p>
                    <ul className="text-gray-600 text-sm leading-relaxed mt-2 space-y-1 ml-4">
                        <li>• Tạo sự kiện và mời bạn bè qua mã QR hoặc link</li>
                        <li>• Chia sẻ ảnh, video, GIF vào dòng thời gian chung</li>
                        <li>• Gửi thiệp cảm ơn đến người tham gia</li>
                        <li>• Tham gia sự kiện với tư cách khách (không cần đăng ký)</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">3. Quyền làm chủ kỷ niệm</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Tại JoySnap, chúng tôi tin rằng mỗi bức ảnh, mỗi dòng chia sẻ đều là tài sản tinh thần vô giá của bạn.
                        <br /><br />
                        Bạn nắm giữ toàn quyền sở hữu đối với mọi nội dung mình tạo ra. JoySnap chỉ đóng vai trò là "chiếc hộp lưu trữ" giúp bạn gìn giữ những khoảnh khắc đó an toàn và chia sẻ chúng đến đúng những người bạn mời vào sự kiện.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">4. Văn hóa cộng đồng</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Để JoySnap luôn là một nơi đáng mến, chúng tôi khuyến khích sự tương tác dựa trên sự tử tế và chân thành.
                        <br /><br />
                        Vui lòng không chia sẻ những nội dung:
                    </p>
                    <ul className="text-gray-600 text-sm leading-relaxed mt-2 space-y-1 ml-4">
                        <li>• Vi phạm pháp luật hoặc quyền của người khác</li>
                        <li>• Khiêu dâm, bạo lực hoặc gây tổn thương</li>
                        <li>• Quấy rối, đe dọa hoặc phân biệt đối xử</li>
                        <li>• Spam, lừa đảo hoặc thông tin sai lệch</li>
                    </ul>
                    <p className="text-gray-600 text-sm leading-relaxed mt-2 text-justify">
                        Chúng tôi có quyền gỡ bỏ nội dung vi phạm để bảo vệ cộng đồng.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">5. Quyền riêng tư trong sự kiện</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Bạn hoàn toàn kiểm soát ai có thể thấy nội dung của mình:
                    </p>
                    <ul className="text-gray-600 text-sm leading-relaxed mt-2 space-y-1 ml-4">
                        <li>• <strong>Sự kiện công khai:</strong> Ai có link/QR đều tham gia được</li>
                        <li>• <strong>Sự kiện riêng tư:</strong> Cần mã truy cập để tham gia</li>
                        <li>• <strong>Ẩn danh:</strong> Chia sẻ mà không hiển thị tên của bạn</li>
                        <li>• <strong>Chỉ host thấy:</strong> Chỉ người tổ chức mới thấy nội dung</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">6. Trách nhiệm tài khoản</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Tài khoản JoySnap là chìa khóa dẫn vào thế giới kỷ niệm của riêng bạn. Hãy giữ gìn chiếc chìa khóa này cẩn thận.
                        <br /><br />
                        Nếu bạn nhận thấy bất kỳ dấu hiệu bất thường nào, hãy cho chúng tôi biết ngay để được hỗ trợ kịp thời.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">7. Giới hạn trách nhiệm</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        JoySnap luôn nỗ lực mang đến trải nghiệm tốt nhất, nhưng dịch vụ được cung cấp "nguyên trạng".
                        Đôi khi có thể xảy ra gián đoạn do bảo trì hoặc lỗi kỹ thuật.
                        <br /><br />
                        Chúng tôi khuyến khích bạn lưu trữ thêm những nội dung quan trọng ở nơi khác để an tâm hơn.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">8. Cải thiện không ngừng</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        JoySnap luôn nỗ lực từng ngày để mang đến trải nghiệm mượt mà nhất.
                        Đôi khi, những cập nhật mới có thể thay đổi nhỏ trong cách thức hoạt động,
                        nhưng mọi sự thay đổi đều hướng đến mục đích duy nhất: Phục vụ bạn tốt hơn mỗi ngày.
                        <br /><br />
                        Nếu có thay đổi quan trọng, chúng tôi sẽ thông báo cho bạn.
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
