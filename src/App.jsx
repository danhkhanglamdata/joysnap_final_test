import React, { useState, useRef, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';

// ============ CONTEXT PROVIDERS ============
import { AuthProvider } from './contexts/AuthContext';
import { EventProvider } from './contexts/EventContext';
import { UIProvider } from './contexts/UIContext';
import { NotificationProvider } from './contexts/NotificationContext';

// ============ ERROR BOUNDARY ============
import { ErrorBoundary } from './components/ErrorBoundary';

// ============ SCREEN COMPONENTS (Lazy Load) ============
const HomeScreen = React.lazy(() => import('./components/HomeScreen'));
const WelcomeScreen = React.lazy(() => import('./components/WelcomeScreen'));
const RegistrationLayout = React.lazy(() => import('./components/RegistrationLayout'));
const StepEmail = React.lazy(() => import('./components/StepEmail'));
const StepName = React.lazy(() => import('./components/StepName'));
const StepDOB = React.lazy(() => import('./components/StepDOB'));
const StepPassword = React.lazy(() => import('./components/StepPassword'));
const EventDetailPage = React.lazy(() => import('./components/EventDetailPage'));
const CreateEvent = React.lazy(() => import('./components/CreateEvent'));
const ThanksCard = React.lazy(() => import('./components/ThanksCard'));
const ThanksCardReveal = React.lazy(() => import('./components/ThanksCardReveal'));
const EventShareScreen = React.lazy(() => import('./components/EventShareScreen'));
const EventDetailCompleted = React.lazy(() => import('./components/EventDetailCompleted'));
const ScanQRScreen = React.lazy(() => import('./components/ScanQRScreen'));
const ProfileScreen = React.lazy(() => import('./components/ProfileScreen'));
const ShareCommentPage = React.lazy(() => import('./components/ShareCommentPage'));
const SettingsScreen = React.lazy(() => import('./components/SettingsScreen'));
const NotificationScreen = React.lazy(() => import('./components/NotificationScreen'));
const EventComments = React.lazy(() => import('./components/EventComments'));
const CommentDetailScreen = React.lazy(() => import('./components/CommentDetailScreen'));

// ============ LOADING COMPONENT ============
import LoadingScreen from './components/LoadingScreen';

// ============ PWA COMPONENTS ============
import OfflineIndicator from './components/OfflineIndicator';
import InstallBanner from './components/InstallBanner';
import UpdatePrompt from './components/UpdatePrompt';

// ============ GUEST COMPONENTS (Lazy Load) ============
const JoinEventScreen = React.lazy(() => import('./components/Guest/JoinEventScreen'));
const GuestEventDetail = React.lazy(() => import('./components/Guest/GuestEventDetail'));
const GuestSharePage = React.lazy(() => import('./components/Guest/GuestSharePage'));
const GuestHomeScreen = React.lazy(() => import('./components/Guest/GuestHomeScreen'));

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
 * 
 * --- GUEST ROUTES ---
 * /join/:shortCode     → JoinEventScreen (QR Entry)
 * /guest/event/:id     → GuestEventDetail
 * /guest/share-comment → GuestSharePage
 */
function App() {
  // ============ REACT ROUTER HOOKS ============
  // useNavigate: Thay thế cho custom navigateTo function
  // useLocation: Lấy current route và state data
  const navigate = useNavigate();
  const location = useLocation();

  const handleGuestEntry = () => {
    navigate('/guest/home');
  };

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
                  <React.Suspense fallback={<LoadingScreen />}>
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
                            onGuest={handleGuestEntry}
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
                          <CreateEvent
                            onBack={() => navigate(-1)}
                            onHomeClick={() => navigate('/home')}
                            onEventCreated={(eventData) => {
                              // After creating event, go to thanks card
                              navigate('/event/thanks', { state: { eventData } });
                            }}
                            onScanClick={() => navigate('/scan')}
                          />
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
                              // TODO: Backend integration - Parse QR and navigate to event
                              console.log('QR scanned:', qrData);
                              navigate('/home');
                            }}
                            onHomeClick={() => navigate('/home')}
                            onCreateEvent={() => navigate('/event/create')}
                          />
                        }
                      />

                      {/* 
                  PROFILE SCREEN - User profile
                  Path: /profile
                  Shows user info, avatar, and created events
                */}
                      <Route
                        path="/profile"
                        element={
                          <ProfileScreen
                            onBack={() => navigate(-1)}
                            onHomeClick={() => navigate('/home')}
                            onCreateEvent={() => navigate('/event/create')}
                            onScanClick={() => navigate('/scan')}
                          />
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

                      {/* ============ GUEST ROUTES ============ */}
                      <Route path="/guest/home" element={<GuestHomeScreen />} />
                      <Route path="/join/:shortCode" element={<JoinEventScreen />} />
                      <Route path="/guest/event/:eventId" element={<GuestEventDetail />} />
                      <Route path="/guest/share-comment" element={<GuestSharePage />} />
                    </Routes>
                  </React.Suspense>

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

export default App;
