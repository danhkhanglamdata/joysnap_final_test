import React, { useState, useRef, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';

// ============ CONTEXT PROVIDERS ============
import { AuthProvider } from './contexts/AuthContext';
import { EventProvider } from './contexts/EventContext';
import { UIProvider } from './contexts/UIContext';
import { NotificationProvider } from './contexts/NotificationContext';

// ============ ERROR BOUNDARY ============
import { ErrorBoundary } from './components/Common/ErrorBoundary';

// ============ SCREEN COMPONENTS (Lazy Load) ============
const HomeScreen = React.lazy(() => import('./components/Event/HomeScreen'));
const WelcomeScreen = React.lazy(() => import('./components/Auth/WelcomeScreen'));
const RegistrationLayout = React.lazy(() => import('./components/Auth/RegistrationLayout'));
const StepName = React.lazy(() => import('./components/Auth/StepName'));
const StepDOB = React.lazy(() => import('./components/Auth/StepDOB'));
const StepEmail = React.lazy(() => import('./components/Auth/StepEmail'));
const LoginScreen = React.lazy(() => import('./components/Auth/LoginScreen'));
const StepUsername = React.lazy(() => import('./components/Auth/StepUsername'));


const CreateEvent = React.lazy(() => import('./components/Event/CreateEvent'));
const EventDetailPage = React.lazy(() => import('./components/Event/EventDetailPage'));
const ThanksCard = React.lazy(() => import('./components/Event/ThanksCard'));
const ThanksCardReveal = React.lazy(() => import('./components/Event/ThanksCardReveal'));
const EventShareScreen = React.lazy(() => import('./components/Event/EventShareScreen'));
const EventDetailCompleted = React.lazy(() => import('./components/Event/EventDetailCompleted'));
const ScanQRScreen = React.lazy(() => import('./components/Common/ScanQRScreen'));
const ProfileScreen = React.lazy(() => import('./components/Profile/ProfileScreen'));
const EditProfileScreen = React.lazy(() => import('./components/Profile/EditProfileScreen'));
const ShareCommentPage = React.lazy(() => import('./components/Event/ShareCommentPage'));
const SettingsScreen = React.lazy(() => import('./components/Profile/SettingsScreen'));
const NotificationScreen = React.lazy(() => import('./components/Notification/NotificationScreen'));
const EventComments = React.lazy(() => import('./components/Event/EventComments'));
const CommentDetailScreen = React.lazy(() => import('./components/Notification/CommentDetailScreen'));
const ChangePasswordScreen = React.lazy(() => import('./components/Profile/ChangePasswordScreen'));
const ForgotPasswordScreen = React.lazy(() => import('./components/Profile/ForgotPasswordScreen'));

// ============ GUEST COMPONENTS (Lazy Load) ============
const JoinEventScreen = React.lazy(() => import('./components/Guest/JoinEventScreen'));
const GuestEventDetail = React.lazy(() => import('./components/Guest/GuestEventDetail'));
const GuestSharePage = React.lazy(() => import('./components/Guest/GuestSharePage'));
const GuestHomeScreen = React.lazy(() => import('./components/Guest/GuestHomeScreen'));

// ============ LOADING COMPONENT ============
import LoadingScreen from './components/Common/LoadingScreen';
import OfflinePage from './components/Common/OfflinePage';

// ============ PWA COMPONENTS ============
import OfflineIndicator from './components/Common/OfflineIndicator';
import InstallBanner from './components/Common/InstallBanner';
import UpdatePrompt from './components/Common/UpdatePrompt';

// ... (Rest of imports)

function App() {
  // ============ REACT ROUTER HOOKS ============
  const navigate = useNavigate();
  const location = useLocation();
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleGuestEntry = () => {
    navigate('/guest/home');
  };

  // ============ STATE MANAGEMENT ============
  // Scroll position để restore khi quay lại home
  const savedScrollPosition = useRef(0);

  // ... (Scroll restoration effect)

  if (!isOnline) {
    return <OfflinePage />;
  }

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
                  LOGIN SCREEN
                  Path: /login
                */}
                      <Route
                        path="/login"
                        element={<LoginScreen />}
                      />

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
                            onLogin={() => navigate('/login')}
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
                              // Host Flow: Create -> Thanks -> Share (QR)
                              // Save cardData to event object (simulated)
                              const updatedEventData = {
                                ...location.state?.eventData,
                                thanksCard: cardData
                              };

                              navigate('/event/share', {
                                state: { eventData: updatedEventData }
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
                  Reusable for both Host (if needed) and Guest
                */}
                      <Route
                        path="/event/thanks/reveal"
                        element={
                          <ThanksCardReveal
                            cardData={location.state?.cardData}
                            onClose={() => {
                              // Dynamic Navigation
                              const nextPath = location.state?.nextPath;
                              const nextState = location.state?.nextState;

                              if (nextPath) {
                                navigate(nextPath, { state: nextState });
                              } else {
                                // Default fallback (e.g. for Host preview)
                                navigate('/event/share', {
                                  state: { eventData: location.state?.eventData }
                                });
                              }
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
                      <Route
                        path="/profile/edit"
                        element={<EditProfileScreen />}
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
                      <Route
                        path="/settings/change-password"
                        element={<ChangePasswordScreen />}
                      />
                      <Route
                        path="/settings/forgot-password"
                        element={<ForgotPasswordScreen />}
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

  // Local state to store registration data
  // Using simple state here; in a real app, use Context or Redux
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    username: '',
    password: '',
    email: ''
  });

  // Get step number from URL params
  const { step } = useParams();
  const currentStep = parseInt(step) || 1;

  /**
   * Universal handler to update data and move next
   */
  const handleNextStep = (data) => {
    // Update form data with new data from current step
    const updatedData = { ...formData, ...data };
    setFormData(updatedData);

    if (currentStep < 4) {
      navigate(`/register/${currentStep + 1}`);
    } else {
      // Registration complete
      console.log('Registration Complete:', updatedData);
      // Here you would call an API registration endpoint
      navigate('/home');
    }
  };

  const handleBackStep = () => {
    if (currentStep > 1) {
      navigate(`/register/${currentStep - 1}`);
    } else {
      navigate('/');
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        // Step 1: Name (First, Last)
        return <StepName onNext={handleNextStep} initialData={formData} />;
      case 2:
        // Step 2: DOB
        return <StepDOB onNext={handleNextStep} initialData={formData} />;
      case 3:
        // Step 3: Username & Password
        return <StepUsername
          onNext={handleNextStep}
          firstName={formData.firstName}
          lastName={formData.lastName}
        />;
      case 4:
        // Step 4: Email (Final Check)
        return <StepEmail onNext={handleNextStep} />;
      default:
        return <StepName onNext={handleNextStep} />;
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
