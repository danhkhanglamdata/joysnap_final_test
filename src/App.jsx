import React, { useState, useRef, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

// ============ CONTEXT PROVIDERS ============
import { AuthProvider } from './contexts/AuthContext';
import { EventProvider } from './contexts/EventContext';
import { UIProvider } from './contexts/UIContext';
import { NotificationProvider } from './contexts/NotificationContext';

// ============ ERROR BOUNDARY ============
import { ErrorBoundary } from './components/Common/ErrorBoundary';
import AnimatedPage from './components/Common/AnimatedPage';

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
const FeedbackScreen = React.lazy(() => import('./components/Profile/FeedbackScreen'));
const NotificationScreen = React.lazy(() => import('./components/Notification/NotificationScreen'));
const EventComments = React.lazy(() => import('./components/Event/EventComments'));
const CommentDetailScreen = React.lazy(() => import('./components/Notification/CommentDetailScreen'));
const ChangePasswordScreen = React.lazy(() => import('./components/Profile/ChangePasswordScreen'));
const ForgotPasswordScreen = React.lazy(() => import('./components/Profile/ForgotPasswordScreen'));
const TermsOfService = React.lazy(() => import('./components/Profile/TermsOfService'));
const UserPolicy = React.lazy(() => import('./components/Profile/UserPolicy'));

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

  // Lifted Registration State to persist across route transitions
  const [registrationData, setRegistrationData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    username: '',
    password: '',
    email: ''
  });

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
                <div className="w-full max-w-md bg-[#faf9f9] min-h-screen relative shadow-2xl overflow-hidden scroll-smooth transition-colors duration-300">

                  {/* ============ ROUTES DEFINITION ============ */}
                  <React.Suspense fallback={<div className="min-h-screen bg-[#faf9f9]" />}>
                    <AnimatePresence mode="wait">
                      <Routes location={location} key={location.pathname}>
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
                          element={
                            <RegistrationRoute
                              formData={registrationData}
                              setFormData={setRegistrationData}
                            />
                          }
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
                                // Navigate to event detail with event ID
                                navigate(`/event/${event.id}`, {
                                  state: { eventId: event.id }
                                });
                              }}
                              onCreateEvent={() => navigate('/event/create')}
                              onScanClick={() => navigate('/scan')}
                            />
                          }
                        />

                        {/* 
                  GUEST FLOW - Join event by code
                  Path: /join 
                */}
                        <Route
                          path="/join"
                          element={
                            <AnimatedPage>
                              <JoinEventScreen onBack={() => navigate(-1)} />
                            </AnimatedPage>
                          }
                        />

                        {/* 
                  EVENT DETAIL - View specific event
                  Path: /event/:eventId
                  Receives event data from location.state
                */}


                        {/* 
                  CREATE EVENT - Form to create new event
                  Path: /event/create
                */}
                        <Route
                          path="/event/create"
                          element={
                            <AnimatedPage variant="bottom">
                              <CreateEvent
                                onBack={() => navigate(-1)}
                                onHomeClick={() => navigate('/home')}
                                onEventCreated={(data) => {
                                  // After creating event, go to thanks card with event ID
                                  navigate('/event/thanks', { state: { eventId: data.eventId } });
                                }}
                                onScanClick={() => navigate('/scan')}
                              />
                            </AnimatedPage>
                          }
                        />

                        {/* 
                  THANKS CARD - Create thank you card after event creation
                  Path: /event/thanks
                */}
                        <Route
                          path="/event/thanks"
                          element={
                            <AnimatedPage>
                              <ThanksCard
                                onSubmit={(cardData) => {
                                  // After creating thanks card, go to share screen with event ID
                                  navigate('/event/share', {
                                    state: { eventId: location.state?.eventId }
                                  });
                                }}
                                onSkip={() => {
                                  // Skip thanks card, go to share screen with event ID
                                  navigate('/event/share', {
                                    state: { eventId: location.state?.eventId }
                                  });
                                }}
                                onBack={() => navigate(-1)}
                                onHomeClick={() => navigate('/home')}
                                onCreateEvent={() => navigate('/event/create')}
                                onScanClick={() => navigate('/scan')}
                              />
                            </AnimatedPage>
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
                                  navigate(nextPath, { state: nextState, replace: true });
                                } else {
                                  // Default fallback (e.g. for Host preview)
                                  navigate('/event/share', {
                                    state: { eventData: location.state?.eventData },
                                    replace: true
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
                            <AnimatedPage variant="bottom">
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
                            </AnimatedPage>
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
                              onBack={() => navigate(-1)}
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
                            <AnimatedPage variant="bottom">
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
                            </AnimatedPage>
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
                            <AnimatedPage>
                              <ProfileScreen
                                onBack={() => navigate(-1)}
                                onHomeClick={() => navigate('/home')}
                                onCreateEvent={() => navigate('/event/create')}
                                onScanClick={() => navigate('/scan')}
                              />
                            </AnimatedPage>
                          }
                        />
                        <Route
                          path="/profile/edit"
                          element={
                            <AnimatedPage>
                              <EditProfileScreen />
                            </AnimatedPage>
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
                            <AnimatedPage variant="bottom">
                              <ShareCommentPage
                                onBack={() => navigate(-1)}
                              />
                            </AnimatedPage>
                          }
                        />

                        {/*
                  SETTINGS SCREEN - App settings
                  Path: /settings
                  User settings, language, terms, logout
                */}
                        <Route
                          path="/settings"
                          element={
                            <AnimatedPage>
                              <SettingsScreen />
                            </AnimatedPage>
                          }
                        />
                        <Route
                          path="/settings/change-password"
                          element={
                            <AnimatedPage>
                              <ChangePasswordScreen />
                            </AnimatedPage>
                          }
                        />
                        <Route
                          path="/settings/forgot-password"
                          element={
                            <AnimatedPage>
                              <ForgotPasswordScreen />
                            </AnimatedPage>
                          }
                        />
                        <Route
                          path="/settings/terms"
                          element={
                            <AnimatedPage>
                              <TermsOfService />
                            </AnimatedPage>
                          }
                        />
                        <Route
                          path="/settings/policy"
                          element={
                            <AnimatedPage>
                              <UserPolicy />
                            </AnimatedPage>
                          }
                        />
                        <Route
                          path="/settings/feedback"
                          element={
                            <AnimatedPage>
                              <FeedbackScreen />
                            </AnimatedPage>
                          }
                        />

                        {/*
                  NOTIFICATION SCREEN - Notifications list
                  Path: /notifications
                  Shows all notifications grouped by time
                */}
                        <Route
                          path="/notifications"
                          element={
                            <AnimatedPage>
                              <NotificationScreen
                                onHomeClick={() => navigate('/home')}
                                onCreateEvent={() => navigate('/event/create')}
                                onScanClick={() => navigate('/scan')}
                              />
                            </AnimatedPage>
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
                            <AnimatedPage variant="bottom">
                              <EventComments
                                onBack={() => navigate(-1)}
                              />
                            </AnimatedPage>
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

                        {/* 
                  EVENT DETAIL - View specific event
                  Path: /event/:eventId
                  Fetches event details from API using eventId from state
                  MOVED DOWN to avoid collision with /event/create, /event/comments etc.
                */}
                        <Route
                          path="/event/:eventId"
                          element={
                            <EventDetailPage
                              onBack={() => navigate(-1)} // Browser back
                              onCreateEvent={() => navigate('/event/create')}
                              onScanClick={() => navigate('/scan')}
                              onHomeClick={() => navigate('/home')}
                            />
                          }
                        />

                        {/* ============ GUEST ROUTES ============ */}
                        <Route path="/guest/home" element={<GuestHomeScreen />} />
                        <Route
                          path="/join/:eventId"
                          element={
                            localStorage.getItem('access_token') ? (
                              <EventDetailPage
                                onBack={() => navigate(-1)}
                                onHomeClick={() => navigate('/home')}
                                onCreateEvent={() => navigate('/event/create')}
                                onScanClick={() => navigate('/scan')}
                              />
                            ) : (
                              <GuestEventDetail />
                            )
                          }
                        />
                        <Route path="/guest/event/:eventId" element={<GuestEventDetail />} />
                        <Route path="/guest/share-comment" element={<GuestSharePage />} />
                      </Routes>
                    </AnimatePresence>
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
function RegistrationRoute({ formData, setFormData }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Local state removed - using props from App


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

  /* Animation Wrappers for Steps */
  const StepWrapper = ({ children, keyName }) => (
    <motion.div
      key={keyName}
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -20, opacity: 0 }}
      transition={{ duration: 0.3, type: "tween", ease: "easeInOut" }}
      className="h-full flex flex-col"
    >
      {children}
    </motion.div>
  );

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        // Step 1: Name (First, Last)
        return (
          <StepWrapper keyName="step1">
            <StepName onNext={handleNextStep} initialData={formData} />
          </StepWrapper>
        );
      case 2:
        // Step 2: DOB
        return (
          <StepWrapper keyName="step2">
            <StepDOB onNext={handleNextStep} initialData={formData} />
          </StepWrapper>
        );
      case 3:
        // Step 3: Username & Password (+ Registration)
        return (
          <StepWrapper keyName="step3">
            <StepUsername
              onNext={handleNextStep}
              firstName={formData.firstName}
              lastName={formData.lastName}
              birthDate={formData.birthDate}
            />
          </StepWrapper>
        );
      case 4:
        // Step 4: Email (Final Check + Registration + Activation)
        return (
          <StepWrapper keyName="step4">
            <StepEmail onNext={handleNextStep} registrationData={formData} />
          </StepWrapper>
        );
      default:
        return (
          <StepWrapper keyName="default">
            <StepName onNext={handleNextStep} />
          </StepWrapper>
        );
    }
  };

  // Wrap Registration with Animation too? It's a flow. 
  // AnimatedPage might break step flow transition if inside Layout.
  // RegistrationLayout handles its own animation usually (stepper). 
  // But moving TO registration could be animated. 
  // Let's keep Registration simple for now.

  return (
    <RegistrationLayout
      step={currentStep}
      totalSteps={4}
      onBack={handleBackStep}
    >
      <AnimatePresence mode="wait">
        {renderStep()}
      </AnimatePresence>
    </RegistrationLayout>
  );
}

export default App;
