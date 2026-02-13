import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DesktopAuthLayout from './DesktopAuthLayout';
import { DesktopStepName, DesktopStepDOB, DesktopStepUsername, DesktopStepEmail } from './DesktopRegisterSteps';

const DesktopRegisterWrapper = ({ formData, setFormData }) => {
    const navigate = useNavigate();
    const { step } = useParams();
    const currentStep = parseInt(step) || 1;

    const handleNextStep = (data) => {
        const updatedData = { ...formData, ...data };
        setFormData(updatedData);

        if (currentStep < 4) {
            navigate(`/register/${currentStep + 1}`);
        } else {
            // Final Step - Complete Registration logic is now in DesktopStepEmail
            // We shouldn't actually get here via onNext from StepElement if it handles navigation,
            // but if it passes data up, we might want to just ensure we are done.
            // However, DesktopStepEmail in the previous edit handles navigation to '/' itself on success.
            // So we can arguably leave this empty or redirect to home just in case.
            navigate('/');
        }
    };

    const steps = [
        { id: 1, title: "Tên của bạn", subtitle: "Hãy cho chúng tôi biết tên của bạn." },
        { id: 2, title: "Ngày sinh", subtitle: "Thông tin này giúp chúng tôi cá nhân hóa trải nghiệm." },
        { id: 3, title: "Tạo tài khoản", subtitle: "Chọn một tên đăng nhập và mật khẩu an toàn." },
        { id: 4, title: "Xác thực Email", subtitle: "Bước cuối cùng để bảo vệ tài khoản của bạn." }
    ];

    const currentStepInfo = steps.find(s => s.id === currentStep) || steps[0];

    // Mobile uses 'birthDate' for the registration payload.
    // DesktopStepDOB uses 'dob' (YYYY-MM-DD from date input).
    // so we pass formData.dob as birthDate.
    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <DesktopStepName onNext={handleNextStep} initialData={formData} />;
            case 2:
                return <DesktopStepDOB onNext={handleNextStep} initialData={formData} />;
            case 3:
                return <DesktopStepUsername
                    onNext={handleNextStep}
                    firstName={formData.firstName}
                    lastName={formData.lastName}
                    birthDate={formData.dob}
                />;
            case 4:
                return <DesktopStepEmail onNext={handleNextStep} registrationData={formData} />;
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
