import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Shield } from 'lucide-react';

const UserPolicy = () => {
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
                <h1 className="text-lg font-bold flex-1">Chính Sách Bảo Mật</h1>
                <div className="w-10"></div>
            </div>

            {/* Content */}
            <div className="px-5 py-6 space-y-6">
                <div className="flex items-center justify-center mb-6">
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-500">
                        <Shield size={32} />
                    </div>
                </div>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-blue-800">1. Lắng nghe để thấu hiểu</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Để mang đến cho bạn những trải nghiệm cá nhân hóa tuyệt vời nhất, JoySnap xin phép được ghi nhận một số thông tin khi bạn sử dụng:
                    </p>
                    <ul className="text-gray-600 text-sm leading-relaxed mt-2 space-y-1 ml-4">
                        <li>• <strong>Thông tin tài khoản:</strong> Họ tên, email, ảnh đại diện</li>
                        <li>• <strong>Nội dung chia sẻ:</strong> Ảnh, video, tin nhắn, bình luận</li>
                        <li>• <strong>Thông tin sự kiện:</strong> Tiêu đề, mô tả, cài đặt riêng tư</li>
                        <li>• <strong>Dữ liệu phiên:</strong> Thông tin đăng nhập (lưu trên thiết bị)</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-blue-800">2. Nâng tầm trải nghiệm</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Những nội dung bạn chia sẻ hay những sự kiện bạn quan tâm là nguồn cảm hứng để JoySnap không ngừng hoàn thiện.
                        <br /><br />
                        Chúng tôi sử dụng thông tin để:
                    </p>
                    <ul className="text-gray-600 text-sm leading-relaxed mt-2 space-y-1 ml-4">
                        <li>• Hiển thị nội dung bạn chia sẻ cho người tham gia sự kiện</li>
                        <li>• Duy trì phiên đăng nhập của bạn</li>
                        <li>• Cải thiện và phát triển tính năng mới</li>
                        <li>• Gửi thông báo về hoạt động trong sự kiện</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-blue-800">3. Chia sẻ trong sự tin cậy</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Chúng tôi hiểu rằng niềm tin là nền tảng của mọi mối quan hệ. Tại JoySnap, thông tin của bạn được bảo vệ với tiêu chuẩn cao nhất.
                        <br /><br />
                        <strong className="text-blue-700">Chúng tôi cam kết KHÔNG bán thông tin cá nhân của bạn.</strong>
                        <br /><br />
                        Thông tin chỉ được chia sẻ trong các trường hợp:
                    </p>
                    <ul className="text-gray-600 text-sm leading-relaxed mt-2 space-y-1 ml-4">
                        <li>• <strong>Trong sự kiện:</strong> Nội dung hiển thị cho người tham gia (tùy cài đặt của bạn)</li>
                        <li>• <strong>Dịch vụ GIF:</strong> Khi bạn chọn GIF từ Giphy</li>
                        <li>• <strong>Yêu cầu pháp luật:</strong> Khi có yêu cầu từ cơ quan có thẩm quyền</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-blue-800">4. Lá chắn bảo vệ an toàn</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Đội ngũ kỹ thuật của JoySnap luôn túc trực để xây dựng và củng cố các lớp bảo mật vững chắc:
                    </p>
                    <ul className="text-gray-600 text-sm leading-relaxed mt-2 space-y-1 ml-4">
                        <li>• Mã hóa dữ liệu truyền tải (HTTPS)</li>
                        <li>• Mật khẩu được băm an toàn</li>
                        <li>• Dữ liệu phiên lưu cục bộ trên thiết bị của bạn</li>
                    </ul>
                    <p className="text-gray-600 text-sm leading-relaxed mt-2 text-justify">
                        An toàn thông tin của bạn là ưu tiên hàng đầu, để bạn có thể an tâm tận hưởng trọn vẹn niềm vui chia sẻ.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-blue-800">5. Quyền tự quyết của bạn</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Tại JoySnap, bạn là người làm chủ. Bạn hoàn toàn có quyền:
                    </p>
                    <ul className="text-gray-600 text-sm leading-relaxed mt-2 space-y-1 ml-4">
                        <li>• <strong>Xem & chỉnh sửa:</strong> Cập nhật thông tin hồ sơ bất kỳ lúc nào</li>
                        <li>• <strong>Xóa nội dung:</strong> Gỡ bỏ ảnh, video, bình luận đã đăng</li>
                        <li>• <strong>Ẩn danh:</strong> Chọn chế độ ẩn danh khi chia sẻ</li>
                        <li>• <strong>Xóa tài khoản:</strong> Liên hệ chúng tôi để yêu cầu xóa</li>
                    </ul>
                    <p className="text-gray-600 text-sm leading-relaxed mt-2 text-justify">
                        Chúng tôi luôn tôn trọng mọi quyết định của bạn và sẵn sàng hỗ trợ khi bạn cần.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-blue-800">6. Độ tuổi sử dụng</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        JoySnap dành cho người dùng từ 13 tuổi trở lên. Nếu bạn là phụ huynh và phát hiện con mình sử dụng dịch vụ mà chưa đủ tuổi, vui lòng liên hệ với chúng tôi.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-blue-800">7. Liên hệ</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Nếu có bất kỳ câu hỏi nào về quyền riêng tư, đừng ngần ngại liên hệ với chúng tôi qua email:
                        <span className="text-blue-600 font-medium"> support@joysnap.app</span>
                    </p>
                </section>

                <div className="pt-4 border-t border-gray-100 text-center">
                    <p className="text-xs text-gray-400">Cập nhật lần cuối: 01/02/2026</p>
                </div>
            </div>
        </div>
    );
};

export default UserPolicy;
