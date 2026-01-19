import React, { useState } from 'react';
import HomeScreen from './components/HomeScreen';
import WelcomeScreen from './components/WelcomeScreen';
import RegistrationLayout from './components/RegistrationLayout';
import StepEmail from './components/StepEmail';
import StepName from './components/StepName';
import StepDOB from './components/StepDOB';
import StepPassword from './components/StepPassword';
import EventDetailPage from './components/EventDetailPage';

function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome'); // 'welcome', 'register', 'home', 'eventDetail'
  const [registrationStep, setRegistrationStep] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const startRegistration = () => {
    setCurrentScreen('register');
    setRegistrationStep(1);
  };

  const handleLogin = () => {
    // For now, jump straight to home or you could implement a dedicated login flow
    setCurrentScreen('home');
  };

  const handleNextStep = () => {
    if (registrationStep < 4) {
      setRegistrationStep(prev => prev + 1);
    } else {
      // Finished registration
      setCurrentScreen('home');
    }
  };

  const handleBackStep = () => {
    if (registrationStep > 1) {
      setRegistrationStep(prev => prev - 1);
    } else {
      setCurrentScreen('welcome');
    }
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setCurrentScreen('eventDetail');
  };

  const handleBackFromDetail = () => {
    setCurrentScreen('home');
    setSelectedEvent(null);
  };

  const renderRegistrationStep = () => {
    switch (registrationStep) {
      case 1:
        return <StepEmail onNext={handleNextStep} />;
      case 2:
        return <StepName onNext={handleNextStep} />;
      case 3:
        return <StepDOB onNext={handleNextStep} />;
      case 4:
        return <StepPassword onNext={handleNextStep} />;
      default:
        return <StepEmail onNext={handleNextStep} />;
    }
  };

  return (
    <div className="bg-[#09090b] min-h-screen text-white font-sans flex justify-center">
      {/* Mobile Container Limitation for Desktop Viewers */}
      <div className="w-full max-w-md bg-[#faf9f9] min-h-screen relative shadow-2xl overflow-hidden scroll-smooth">
        {currentScreen === 'welcome' && (
          <WelcomeScreen onStart={startRegistration} onLogin={handleLogin} />
        )}

        {currentScreen === 'register' && (
          <RegistrationLayout
            step={registrationStep}
            totalSteps={4}
            onBack={handleBackStep}
          >
            {renderRegistrationStep()}
          </RegistrationLayout>
        )}

        {currentScreen === 'home' && (
          <HomeScreen onEventClick={handleEventClick} />
        )}

        {currentScreen === 'eventDetail' && selectedEvent && (
          <EventDetailPage event={selectedEvent} onBack={handleBackFromDetail} />
        )}
      </div>
    </div>
  );
}

export default App;
