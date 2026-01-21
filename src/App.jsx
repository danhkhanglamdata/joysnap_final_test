import React, { useState, useRef, useEffect } from 'react';
import HomeScreen from './components/HomeScreen';
import WelcomeScreen from './components/WelcomeScreen';
import RegistrationLayout from './components/RegistrationLayout';
import StepEmail from './components/StepEmail';
import StepName from './components/StepName';
import StepDOB from './components/StepDOB';
import StepPassword from './components/StepPassword';
import EventDetailPage from './components/EventDetailPage';
import CreateEvent from './components/CreateEvent';
import ThanksCard from './components/ThanksCard';
import ThanksCardReveal from './components/ThanksCardReveal';
import EventShareScreen from './components/EventShareScreen';
import EventDetailCompleted from './components/EventDetailCompleted';
import ScanQRScreen from './components/ScanQRScreen';

/**
 * App Component - Main application với navigation stack
 *
 * Navigation Stack Pattern:
 * - Sử dụng array để lưu lịch sử các màn hình
 * - Push: Thêm màn hình mới vào stack
 * - Pop: Quay lại màn hình trước đó
 * - Điều này cho phép back về đúng màn hình trước, không phải luôn về home
 */
function App() {
  // Navigation stack: Lưu lịch sử các màn hình
  // Mỗi phần tử là object: { screen: 'screenName', data: {...} }
  const [navigationStack, setNavigationStack] = useState([
    { screen: 'welcome', data: null }
  ]);

  const [registrationStep, setRegistrationStep] = useState(1);
  const savedScrollPosition = useRef(0);

  // Lấy màn hình hiện tại (màn hình cuối cùng trong stack)
  const currentRoute = navigationStack[navigationStack.length - 1];
  const currentScreen = currentRoute.screen;

  /**
   * Push màn hình mới vào stack
   * @param {string} screen - Tên màn hình
   * @param {object} data - Dữ liệu đi kèm (event, params, etc.)
   */
  const navigateTo = (screen, data = null) => {
    setNavigationStack(prev => [...prev, { screen, data }]);
  };

  /**
   * Pop màn hình hiện tại, quay về màn hình trước
   */
  const navigateBack = () => {
    if (navigationStack.length > 1) {
      setNavigationStack(prev => prev.slice(0, -1));
    }
  };

  // ============ HANDLERS ============

  const startRegistration = () => {
    navigateTo('register');
    setRegistrationStep(1);
  };

  const handleLogin = () => {
    navigateTo('home');
  };

  const handleNextStep = () => {
    if (registrationStep < 4) {
      setRegistrationStep(prev => prev + 1);
    } else {
      // Finished registration - Replace stack với home
      setNavigationStack([{ screen: 'home', data: null }]);
    }
  };

  const handleBackStep = () => {
    if (registrationStep > 1) {
      setRegistrationStep(prev => prev - 1);
    } else {
      navigateBack(); // Quay về welcome
    }
  };

  const handleEventClick = (event) => {
    // Save scroll position trước khi navigate
    savedScrollPosition.current = window.scrollY;
    savedScrollPosition.eventId = event.id;

    // Navigate to event detail
    navigateTo('eventDetail', { event });
  };

  const handleCreateEvent = () => {
    // Navigate to create event (có thể từ home hoặc eventDetail)
    navigateTo('createEvent');
  };

  const handleCreateEventComplete = (eventData) => {
    // Sau khi tạo event xong, chuyển sang màn hình ThanksCard
    // Truyền eventData để dùng cho màn hình EventShareScreen sau này
    navigateTo('thanksCard', { eventData });
  };

  const handleThanksCardSubmit = (data) => {
    console.log('Thanks card submitted:', data);
    // Chuyển sang màn hình xem thiệp với hiệu ứng lật
    navigateTo('thanksCardReveal', { cardData: data });
  };

  const handleThanksCardSkip = () => {
    // Bỏ qua thiệp cảm ơn, chuyển sang màn hình chia sẻ event
    const eventData = currentRoute.data?.eventData;
    navigateTo('eventShare', { eventData });
  };

  const handleThanksCardRevealClose = () => {
    // Sau khi xem xong thiệp, chuyển sang màn hình chia sẻ event
    const eventData = currentRoute.data?.eventData;
    navigateTo('eventShare', { eventData });
  };

  const handleEventShareComplete = () => {
    // Hoàn tất chia sẻ, chuyển sang màn hình EventDetailCompleted
    // TODO: Backend integration - Sẽ truyền eventData khi có backend
    navigateTo('eventDetailCompleted');
  };

  const handleShowQRFromEventDetail = () => {
    // Từ EventDetailCompleted quay lại EventShareScreen
    // TODO: Backend integration - Sẽ truyền eventData khi có backend
    navigateTo('eventShare');
  };

  const handleScanQR = () => {
    // Navigate to scan QR screen
    navigateTo('scanQR');
  };

  const handleScanSuccess = (qrData) => {
    // TODO: Backend integration - Xử lý kết quả scan QR
    console.log('QR scanned:', qrData);
    // Tạm thời chuyển về home
    setNavigationStack([{ screen: 'home', data: null }]);
  };

  // ============ SCROLL RESTORATION ============

  useEffect(() => {
    if (currentScreen === 'home' && savedScrollPosition.current > 0) {
      requestAnimationFrame(() => {
        if (savedScrollPosition.eventId) {
          const eventCard = document.querySelector(`[data-event-id="${savedScrollPosition.eventId}"]`);
          if (eventCard) {
            const cardRect = eventCard.getBoundingClientRect();
            const absoluteTop = cardRect.top + window.scrollY;
            const viewportHeight = window.innerHeight;
            const cardHeight = cardRect.height;
            const scrollTo = absoluteTop - (viewportHeight / 2) + (cardHeight / 2);
            window.scrollTo(0, Math.max(0, scrollTo));
          } else {
            window.scrollTo(0, savedScrollPosition.current);
          }
        } else {
          window.scrollTo(0, savedScrollPosition.current);
        }
      });
    }
  }, [currentScreen]);

  // ============ RENDER HELPERS ============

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

  // ============ RENDER SCREEN ============

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onStart={startRegistration} onLogin={handleLogin} />;

      case 'register':
        return (
          <RegistrationLayout
            step={registrationStep}
            totalSteps={4}
            onBack={handleBackStep}
          >
            {renderRegistrationStep()}
          </RegistrationLayout>
        );

      case 'home':
        return (
          <HomeScreen
            onEventClick={handleEventClick}
            onCreateEvent={handleCreateEvent}
            onScanClick={handleScanQR}
          />
        );

      case 'eventDetail':
        return (
          <EventDetailPage
            event={currentRoute.data?.event}
            onBack={navigateBack}
            onCreateEvent={handleCreateEvent}
            onScanClick={handleScanQR}
            onHomeClick={() => setNavigationStack([{ screen: 'home', data: null }])}
          />
        );

      case 'createEvent':
        return (
          <CreateEvent
            onBack={navigateBack}
            onHomeClick={() => setNavigationStack([{ screen: 'home', data: null }])}
            onEventCreated={handleCreateEventComplete}
            onScanClick={handleScanQR}
          />
        );

      case 'thanksCard':
        return (
          <ThanksCard
            onSubmit={handleThanksCardSubmit}
            onSkip={handleThanksCardSkip}
            onBack={navigateBack}
            onHomeClick={() => setNavigationStack([{ screen: 'home', data: null }])}
            onCreateEvent={handleCreateEvent}
            onScanClick={handleScanQR}
          />
        );

      case 'thanksCardReveal':
        return (
          <ThanksCardReveal
            cardData={currentRoute.data?.cardData}
            onClose={handleThanksCardRevealClose}
          />
        );

      case 'eventShare':
        return (
          <EventShareScreen
            eventData={currentRoute.data?.eventData}
            onBack={navigateBack}
            onComplete={handleEventShareComplete}
            onHomeClick={() => setNavigationStack([{ screen: 'home', data: null }])}
            onCreateEvent={handleCreateEvent}
            onScanClick={handleScanQR}
          />
        );

      case 'eventDetailCompleted':
        return (
          <EventDetailCompleted
            event={currentRoute.data?.eventData}
            onBack={() => setNavigationStack([{ screen: 'home', data: null }])}
            onShowQR={handleShowQRFromEventDetail}
            onHomeClick={() => setNavigationStack([{ screen: 'home', data: null }])}
            onCreateEvent={handleCreateEvent}
            onScanClick={handleScanQR}
          />
        );

      case 'scanQR':
        return (
          <ScanQRScreen
            onBack={navigateBack}
            onScanSuccess={handleScanSuccess}
            onHomeClick={() => setNavigationStack([{ screen: 'home', data: null }])}
            onCreateEvent={handleCreateEvent}
          />
        );

      default:
        return <WelcomeScreen onStart={startRegistration} onLogin={handleLogin} />;
    }
  };

  return (
    <div className="bg-[#09090b] min-h-screen text-white font-sans flex justify-center">
      {/* Mobile Container */}
      <div className="w-full max-w-md bg-[#faf9f9] min-h-screen relative shadow-2xl overflow-hidden scroll-smooth">
        {renderScreen()}
      </div>
    </div>
  );
}

export default App;
