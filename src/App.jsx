import React, { useState, useRef, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';

// ============ CONTEXT PROVIDERS ============
import { AuthProvider } from './contexts/AuthContext';
import { EventProvider } from './contexts/EventContext';
import { UIProvider } from './contexts/UIContext';
import { NotificationProvider } from './contexts/NotificationContext';

// ============ ERROR BOUNDARY ============
import { ErrorBoundary } from './components/ErrorBoundary';

// ============ SCREEN COMPONENTS ============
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
import ProfileScreen from './components/ProfileScreen';
import ShareCommentPage from './components/ShareCommentPage';
import SettingsScreen from './components/SettingsScreen';
import NotificationScreen from './components/NotificationScreen';
import EventComments from './components/EventComments';
import CommentDetailScreen from './components/CommentDetailScreen';
import GuestAuthGuard from './components/GuestAuthGuard';
import { useAuth } from './hooks/useAuth';

// ============ PWA COMPONENTS ============
import OfflineIndicator from './components/OfflineIndicator';
import InstallBanner from './components/InstallBanner';
import UpdatePrompt from './components/UpdatePrompt';

/**
 * App Component - Main application với React Router DOM
 * 
 * MIGRATION NOTES:
 * - Đã migrate từ custom Navigation Stack sang React Router
 * - Mỗi screen giờ có URL riêng (deep linking support)
 * - Browser back/forward buttons hoạt động
 * - Data được pass qua location.state thay vì navigation stack
 * 
 * ROUTE STRUCTURE:
 * /                    → WelcomeScreen
 * /register/:step      → RegistrationLayout (steps 1-4)
 * /home                → HomeScreen
 * /event/:eventId      → EventDetailPage
 * /event/create        → CreateEvent
 * /event/thanks        → ThanksCard
 * /event/thanks/reveal → ThanksCardReveal
 * /event/share         → EventShareScreen
 * /event/completed     → EventDetailCompleted
 * /scan                → ScanQRScreen
 * /join/:shortCode     → JoinRedirect (Mới)
 */
function App() {
  // ============ REACT ROUTER HOOKS ============
  // useNavigate: Thay thế cho custom navigateTo function
  // useLocation: Lấy current route và state data
  const navigate = useNavigate();
  const location = useLocation();
  const { loginAsGuest } = useAuth();

  // ============ STATE MANAGEMENT ============
  // Scroll position để restore khi quay lại home
  const savedScrollPosition = useRef(0);

  // ============ SCROLL RESTORATION ============
  /**
   * Restore scroll position khi quay lại home screen
   * React Router không tự động restore scroll cho dynamic content
   */
  useEffect(() => {
    if (location.pathname === '/home' && savedScrollPosition.current > 0) {
      requestAnimationFrame(() => {
        if (savedScrollPosition.eventId) {
          // Scroll to specific event card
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
  }, [location.pathname]);

  return (
    <ErrorBoundary>
      <AuthProvider>
        <EventProvider>
          <UIProvider>
            <NotificationProvider>
              <div className="bg-[#09090b] min-h-screen text-white font-sans flex justify-center">
                {/* Mobile Container - Max width 448px (md breakpoint) */}
                <div className="w-full max-w-md bg-[#faf9f9] min-h-screen relative shadow-2xl overflow-hidden scroll-smooth">

                  {/* ============ ROUTES DEFINITION ============ */}
                  <Routes>
                    {/* 
                  WELCOME SCREEN - Landing page
                  Path: /
                  No authentication required
                */}
                    <Route
                      path="/"
                      element={
                        <WelcomeScreen
                          onStart={() => navigate('/register/1')}
                          onLogin={() => navigate('/home')}
                          onSkip={() => {
                            loginAsGuest();
                            navigate('/home');
                          }}
                        />
                      }
                    />

                    {/* 
                  REGISTRATION FLOW - 4 steps
                  Path: /register/:step (1-4)
                  Uses URL params để track current step
                */}
                    <Route
                      path="/register/:step"
                      element={<RegistrationRoute />}
                    />

                    {/* 
                  HOME SCREEN - Main timeline
                  Path: /home
                  Shows list of events
                */}
                    <Route
                      path="/home"
                      element={
                        <GuestAuthGuard active onSecondaryAction={() => navigate('/')}>
                          <HomeScreen
                            onEventClick={(event) => {
                              // Save scroll position before navigating
                              savedScrollPosition.current = window.scrollY;
                              savedScrollPosition.eventId = event.id;

                              // Navigate với event data qua state
                              navigate(`/event/${event.id}`, { state: { event } });
                            }}
                            onCreateEvent={() => navigate('/event/create')}
                            onScanClick={() => navigate('/scan')}
                          />
                        </GuestAuthGuard>
                      }
                    />

                    {/* 
                  EVENT DETAIL - View single event
                  Path: /event/:eventId
                  Receives event data from location.state
                */}
                    <Route
                      path="/event/:eventId"
                      element={
                        <EventDetailPage
                          event={location.state?.event}
                          onBack={() => navigate(-1)} // Browser back
                          onCreateEvent={() => navigate('/event/create')}
                          onScanClick={() => navigate('/scan')}
                          onHomeClick={() => navigate('/home')}
                        />
                      }
                    />

                    {/* 
                  CREATE EVENT - Form to create new event
                  Path: /event/create
                */}
                    <Route
                      path="/event/create"
                      element={
                        <GuestAuthGuard active onSecondaryAction={() => navigate(-1)}>
                          <CreateEvent
                            onBack={() => navigate(-1)}
                            onHomeClick={() => navigate('/home')}
                            onEventCreated={(eventData) => {
                              // After creating event, go to thanks card
                              navigate('/event/thanks', { state: { eventData } });
                            }}
                            onScanClick={() => navigate('/scan')}
                          />
                        </GuestAuthGuard>
                      }
                    />

                    {/* 
                  THANKS CARD - Create thank you card after event creation
                  Path: /event/thanks
                */}
                    <Route
                      path="/event/thanks"
                      element={
                        <ThanksCard
                          onSubmit={(cardData) => {
                            // Show card reveal animation
                            navigate('/event/thanks/reveal', {
                              state: {
                                cardData,
                                eventData: location.state?.eventData
                              }
                            });
                          }}
                          onSkip={() => {
                            // Skip thanks card, go to share screen
                            navigate('/event/share', {
                              state: { eventData: location.state?.eventData }
                            });
                          }}
                          onBack={() => navigate(-1)}
                          onHomeClick={() => navigate('/home')}
                          onCreateEvent={() => navigate('/event/create')}
                          onScanClick={() => navigate('/scan')}
                        />
                      }
                    />

                    {/* 
                  THANKS CARD REVEAL - Flip animation for thanks card
                  Path: /event/thanks/reveal
                */}
                    <Route
                      path="/event/thanks/reveal"
                      element={
                        <ThanksCardReveal
                          cardData={location.state?.cardData}
                          onClose={() => {
                            // After viewing card, go to share screen
                            navigate('/event/share', {
                              state: { eventData: location.state?.eventData }
                            });
                          }}
                        />
                      }
                    />

                    {/* 
                  EVENT SHARE - Share event via QR/Link
                  Path: /event/share
                */}
                    <Route
                      path="/event/share"
                      element={
                        <EventShareScreen
                          eventData={location.state?.eventData}
                          onBack={() => navigate(-1)}
                          onComplete={() => navigate('/event/completed', {
                            state: { eventData: location.state?.eventData }
                          })}
                          onHomeClick={() => navigate('/home')}
                          onCreateEvent={() => navigate('/event/create')}
                          onScanClick={() => navigate('/scan')}
                        />
                      }
                    />

                    {/* 
                  EVENT DETAIL COMPLETED - View event after creation
                  Path: /event/completed
                */}
                    <Route
                      path="/event/completed"
                      element={
                        <EventDetailCompleted
                          event={location.state?.eventData}
                          onBack={() => navigate('/home')}
                          onShowQR={() => navigate('/event/share', {
                            state: { eventData: location.state?.eventData }
                          })}
                          onHomeClick={() => navigate('/home')}
                          onCreateEvent={() => navigate('/event/create')}
                          onScanClick={() => navigate('/scan')}
                        />
                      }
                    />

                    {/* 
                  SCAN QR - Scan QR code to join event
                  Path: /scan
                */}
                    <Route
                      path="/scan"
                      element={
                        <ScanQRScreen
                          onBack={() => navigate(-1)}
                          onScanSuccess={(qrData) => {
                            // Xử lý quét mã QR (Có thể là URL join trực tiếp)
                            if (qrData.includes('/join/')) {
                              const shortCode = qrData.split('/join/')[1];
                              navigate(`/join/${shortCode}`);
                            } else {
                              console.log('QR scanned:', qrData);
                              navigate('/home');
                            }
                          }}
                          onHomeClick={() => navigate('/home')}
                          onCreateEvent={() => navigate('/event/create')}
                        />
                      }
                    />

                    {/* 
                  JOIN ROUTE - Redirect from shortCode to event
                  Path: /join/:shortCode
                */}
                    <Route
                      path="/join/:shortCode"
                      element={<JoinRedirect />}
                    />

                    {/* 
                  PROFILE SCREEN - User profile
                  Path: /profile
                  Shows user info, avatar, and created events
                */}
                    <Route
                      path="/profile"
                      element={
                        <GuestAuthGuard active onSecondaryAction={() => navigate(-1)}>
                          <ProfileScreen
                            onBack={() => navigate(-1)}
                            onHomeClick={() => navigate('/home')}
                            onCreateEvent={() => navigate('/event/create')}
                            onScanClick={() => navigate('/scan')}
                          />
                        </GuestAuthGuard>
                      }
                    />

                    {/*
                  SHARE COMMENT - Guest comment/share page
                  Path: /event/share-comment
                  For guests to share emotions/comments about event
                */}
                    <Route
                      path="/event/share-comment"
                      element={
                        <ShareCommentPage
                          onBack={() => navigate(-1)}
                        />
                      }
                    />

                    {/*
                  SETTINGS SCREEN - App settings
                  Path: /settings
                  User settings, language, terms, logout
                */}
                    <Route
                      path="/settings"
                      element={<SettingsScreen />}
                    />

                    {/*
                  NOTIFICATION SCREEN - Notifications list
                  Path: /notifications
                  Shows all notifications grouped by time
                */}
                    <Route
                      path="/notifications"
                      element={
                        <NotificationScreen
                          onHomeClick={() => navigate('/home')}
                          onCreateEvent={() => navigate('/event/create')}
                          onScanClick={() => navigate('/scan')}
                        />
                      }
                    />

                    {/*
                  EVENT COMMENTS - Comments list for an event
                  Path: /event/comments
                  Displays all comments in masonry layout
                  Can open specific comment detail if commentId provided
                */}
                    <Route
                      path="/event/comments"
                      element={
                        <EventComments
                          onBack={() => navigate(-1)}
                        />
                      }
                    />

                    {/*
                  COMMENT DETAIL - Single comment detail view
                  Path: /comment/:commentId
                  Displays CommentDetailView full screen
                  Direct access from notifications
                */}
                    <Route
                      path="/comment/:commentId"
                      element={<CommentDetailScreen />}
                    />
                  </Routes>

                  {/* ============ PWA COMPONENTS ============ */}
                  {/* 
                These components are always rendered regardless of route
                They handle PWA features like offline detection, install prompt, updates
              */}
                  <OfflineIndicator />
                  <InstallBanner />
                  <UpdatePrompt />
                </div>
              </div>
            </NotificationProvider>
          </UIProvider>
        </EventProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

/**
 * RegistrationRoute - Separate component for registration flow
 * 
 * WHY SEPARATE COMPONENT:
 * - Registration has complex state (4 steps)
 * - Easier to manage step navigation
 * - Can use useParams hook to get step from URL
 * 
 * URL STRUCTURE:
 * /register/1 → Email step
 * /register/2 → Name step
 * /register/3 → DOB step
 * /register/4 → Password step
 */
function RegistrationRoute() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get step number from URL params
  // Example: /register/2 → step = "2"
  const { step } = useParams();
  const currentStep = parseInt(step) || 1;

  /**
   * Handle next step in registration
   * - If not last step: Navigate to next step URL
   * - If last step: Complete registration, go to home
   */
  const handleNextStep = () => {
    if (currentStep < 4) {
      navigate(`/register/${currentStep + 1}`);
    } else {
      // Registration complete
      navigate('/home');
    }
  };

  /**
   * Handle back button in registration
   * - If not first step: Go to previous step
   * - If first step: Go back to welcome screen
   */
  const handleBackStep = () => {
    if (currentStep > 1) {
      navigate(`/register/${currentStep - 1}`);
    } else {
      navigate('/');
    }
  };

  /**
   * Render appropriate step component based on URL
   */
  const renderStep = () => {
    switch (currentStep) {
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
    <RegistrationLayout
      step={currentStep}
      totalSteps={4}
      onBack={handleBackStep}
    >
      {renderStep()}
    </RegistrationLayout>
  );
}

/**
 * JoinRedirect - Component trung gian để xử lý link QR
 * Tìm kiếm eventId từ shortCode và điều hướng
 */
function JoinRedirect() {
  const { shortCode } = useParams();
  const navigate = useNavigate();
  const { loginAsGuest, isAuthenticated, isGuest } = useAuth();

  useEffect(() => {
    // Nếu chưa đăng nhập và chưa là khách, tự động set thành khách
    if (!isAuthenticated && !isGuest) {
      loginAsGuest();
    }

    // Giả lập tìm kiếm eventId từ shortCode
    // Trong thực tế sẽ gọi API: GET /api/events/by-shortcode/:shortCode
    setTimeout(() => {
      // Demo: map shortCode sang id (Giả định ID dựa trên shortCode)
      const eventId = `evt_${shortCode}`;

      // Navigate tới trang chi tiết event
      // Lưu ý: Màn hình EventDetailPage cần xử lý được việc fetch data từ Id
      navigate(`/event/${eventId}`, {
        state: {
          fromQR: true,
          shortCode: shortCode
        }
      });
    }, 500);
  }, [shortCode]);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 border-4 border-[#ff5722] border-t-transparent rounded-full animate-spin mb-6"></div>
      <h2 className="text-xl font-bold text-gray-900 mb-2">Đang kết nối sự kiện...</h2>
      <p className="text-gray-500 text-sm">Vui lòng chờ trong giây lát</p>
    </div>
  );
}

export default App;
