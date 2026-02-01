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
                <h1 className="text-base font-bold flex-1">Chính Sách Bảo Mật</h1>
                <div className="w-10"></div>
            </div>

            {/* Content */}
            <div className="px-5 py-6 space-y-6">
                <div className="flex items-center justify-center mb-6">
                    <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center text-[#ff5722]">
                        <Shield size={32} />
                    </div>
                </div>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">1. Sự minh bạch trong thu thập dữ liệu</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Tại JoySnap, chúng tôi đề cao sự minh bạch. Để đảm bảo trải nghiệm dịch vụ tốt nhất, chúng tôi chỉ thu thập những thông tin cần thiết và tối thiểu:
                    </p>
                    <ul className="text-gray-600 text-sm leading-relaxed mt-2 space-y-1 ml-4">
                        <li>• <strong>Hồ sơ người dùng:</strong> Các thông tin cơ bản giúp định danh và kết nối bạn với sự kiện.</li>
                        <li>• <strong>Nội dung số:</strong> Hình ảnh, video và những khoảnh khắc bạn chủ động chia sẻ.</li>
                        <li>• <strong>Dữ liệu sự kiện:</strong> Thông tin chi tiết để tổ chức và quản lý sự kiện hiệu quả.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">2. Trách nhiệm trong sử dụng thông tin</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Mọi thông tin bạn cung cấp đều được chúng tôi trân trọng và sử dụng với tinh thần trách nhiệm cao nhất, nhằm mục đích:
                    </p>
                    <ul className="text-gray-600 text-sm leading-relaxed mt-2 space-y-1 ml-4">
                        <li>• <strong>Kết nối cộng đồng:</strong> Hiển thị khoảnh khắc đến đúng những người tham gia sự kiện của bạn.</li>
                        <li>• <strong>Duy trì dịch vụ:</strong> Đảm bảo hệ thống vận hành ổn định và liên tục.</li>
                        <li>• <strong>Nâng cao trải nghiệm:</strong> Cải tiến tính năng dựa trên nhu cầu thực tế của người dùng.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">3. Cam kết bảo mật tuyệt đối</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Bảo vệ dữ liệu cá nhân của khách hàng là tôn chỉ hoạt động của JoySnap. Chúng tôi hiểu rằng sự an tâm của bạn là vô giá.
                        <br /><br />
                        <strong className="text-gray-800">Chúng tôi cam kết tuyệt đối không thương mại hóa dữ liệu người dùng dưới bất kỳ hình thức nào.</strong>
                        <br /><br />
                        Thông tin của bạn được lưu trữ an toàn và chỉ được chia sẻ trong những trường hợp thực sự cần thiết để vận hành dịch vụ (như hiển thị ảnh trong sự kiện bạn tham gia) hoặc theo quy định của pháp luật hiện hành.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">4. Tiêu chuẩn an toàn khắt khe</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Hệ thống JoySnap được xây dựng dựa trên các tiêu chuẩn bảo mật tiên tiến nhất. Đội ngũ kỹ thuật của chúng tôi làm việc không ngừng nghỉ để thiết lập những hàng rào bảo vệ vững chắc:
                    </p>
                    <ul className="text-gray-600 text-sm leading-relaxed mt-2 space-y-1 ml-4">
                        <li>• Mã hóa toàn trình dữ liệu truyền tải (HTTPS).</li>
                        <li>• Lưu trữ mật khẩu an toàn với thuật toán mã hóa hiện đại.</li>
                        <li>• Giám sát hệ thống liên tục để ngăn chặn mọi rủi ro tiềm ẩn.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">5. Tôn trọng quyền làm chủ</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Tại JoySnap, bạn là người sở hữu duy nhất đối với dữ liệu của mình. Chúng tôi tôn trọng tuyệt đối quyền kiểm soát của bạn:
                    </p>
                    <ul className="text-gray-600 text-sm leading-relaxed mt-2 space-y-1 ml-4">
                        <li>• Bạn có quyền truy cập, chỉnh sửa hoặc xóa thông tin cá nhân bất cứ lúc nào.</li>
                        <li>• Bạn có toàn quyền quyết định ai có thể xem nội dung mình chia sẻ.</li>
                        <li>• Chúng tôi luôn sẵn sàng hỗ trợ bạn thực hiện các quyền này một cách nhanh chóng và thuận tiện nhất.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">6. Độ tuổi sử dụng</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        JoySnap dành cho người dùng từ 13 tuổi trở lên. Nếu bạn là phụ huynh và phát hiện con mình sử dụng dịch vụ mà chưa đủ tuổi, vui lòng liên hệ với chúng tôi.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold mb-3 text-gray-800">7. Liên hệ</h2>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                        Nếu có bất kỳ câu hỏi nào về quyền riêng tư, đừng ngần ngại liên hệ với chúng tôi qua email:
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

export default UserPolicy;
