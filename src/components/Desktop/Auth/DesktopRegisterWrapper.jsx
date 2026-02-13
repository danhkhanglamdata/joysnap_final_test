import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DesktopAuthLayout from './DesktopAuthLayout';
import { DesktopStepName, DesktopStepDOB, DesktopStepUsername, DesktopStepEmail } from './DesktopRegisterSteps';
import { useAuth } from '../../../hooks/useAuth';

const DesktopRegisterWrapper = ({ formData, setFormData }) => {
    const navigate = useNavigate();
    const { step } = useParams();
    const currentStep = parseInt(step) || 1;
    const { register } = useAuth();

    const handleNextStep = async (data) => {
        const updatedData = { ...formData, ...data };
        setFormData(updatedData);

        if (currentStep < 4) {
            navigate(`/register/${currentStep + 1}`);
        } else {
            // Final Step - Complete Registration
            const success = await register(updatedData);
            if (success) {
                navigate('/'); // Redirect to home (user logic handles auth redirect)
            } else {
                console.error("Registration failed");
            }
        }
    };

    const steps = [
        { id: 1, title: "Tên của bạn", subtitle: "Hãy cho chúng tôi biết tên của bạn." },
        { id: 2, title: "Ngày sinh", subtitle: "Thông tin này giúp chúng tôi cá nhân hóa trải nghiệm." },
        { id: 3, title: "Tạo tài khoản", subtitle: "Chọn một tên đăng nhập và mật khẩu an toàn." },
        { id: 4, title: "Xác thực Email", subtitle: "Bước cuối cùng để bảo vệ tài khoản của bạn." }
    ];

    const currentStepInfo = steps.find(s => s.id === currentStep) || steps[0];

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <DesktopStepName onNext={handleNextStep} initialData={formData} />;
            case 2:
                return <DesktopStepDOB onNext={handleNextStep} initialData={formData} />;
            case 3:
                return <DesktopStepUsername onNext={handleNextStep} firstName={formData.firstName} lastName={formData.lastName} />;
            case 4:
                return <DesktopStepEmail onNext={handleNextStep} />;
            default:
                return <DesktopStepName onNext={handleNextStep} initialData={formData} />;
        }
    };

    return (
        <DesktopAuthLayout
            title={currentStepInfo.title}
            subtitle={currentStepInfo.subtitle}
            showBack={true}
        >
            {/* Stepper Indicator */}
            <div className="flex gap-2 mb-8">
                {[1, 2, 3, 4].map(s => (
                    <div
                        key={s}
                        className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${s <= currentStep ? 'bg-[#ff5722]' : 'bg-gray-200'}`}
                    ></div>
                ))}
            </div>

            {renderStep()}
        </DesktopAuthLayout>
    );
};

export default DesktopRegisterWrapper;
