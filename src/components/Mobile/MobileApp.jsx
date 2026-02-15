import React, { useState, useRef, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

// ============ HOOKS ============
import { useAuth } from '../../hooks/useAuth';

// ============ COMMON COMPONENTS ============
import AnimatedPage from '../Common/AnimatedPage';

// ============ SCREEN COMPONENTS (Lazy Load) ============
const HomeScreen = React.lazy(() => import('../Event/HomeScreen'));
const WelcomeScreen = React.lazy(() => import('../Auth/WelcomeScreen'));
const RegistrationLayout = React.lazy(() => import('../Auth/RegistrationLayout'));
const StepName = React.lazy(() => import('../Auth/StepName'));
const StepDOB = React.lazy(() => import('../Auth/StepDOB'));
const StepEmail = React.lazy(() => import('../Auth/StepEmail'));
const LoginScreen = React.lazy(() => import('../Auth/LoginScreen'));
const StepUsername = React.lazy(() => import('../Auth/StepUsername'));

const CreateEvent = React.lazy(() => import('../Event/CreateEvent'));
const EventDetailPage = React.lazy(() => import('../Event/EventDetailPage'));
const ThanksCard = React.lazy(() => import('../Event/ThanksCard'));
const ThanksCardReveal = React.lazy(() => import('../Event/ThanksCardReveal'));
const EventShareScreen = React.lazy(() => import('../Event/EventShareScreen'));
const EventDetailCompleted = React.lazy(() => import('../Event/EventDetailCompleted'));
const ScanQRScreen = React.lazy(() => import('../Common/ScanQRScreen'));
const ProfileScreen = React.lazy(() => import('../Profile/ProfileScreen'));
const EditProfileScreen = React.lazy(() => import('../Profile/EditProfileScreen'));
const ShareCommentPage = React.lazy(() => import('../Event/ShareCommentPage'));
const SettingsScreen = React.lazy(() => import('../Profile/SettingsScreen'));
const FeedbackScreen = React.lazy(() => import('../Profile/FeedbackScreen'));
const NotificationScreen = React.lazy(() => import('../Notification/NotificationScreen'));
const EventComments = React.lazy(() => import('../Event/EventComments'));
const CommentDetailScreen = React.lazy(() => import('../Notification/CommentDetailScreen'));
const ChangePasswordScreen = React.lazy(() => import('../Profile/ChangePasswordScreen'));
const ForgotPasswordScreen = React.lazy(() => import('../Profile/ForgotPasswordScreen'));
const TermsOfService = React.lazy(() => import('../Profile/TermsOfService'));
const UserPolicy = React.lazy(() => import('../Profile/UserPolicy'));

// ============ GUEST COMPONENTS (Lazy Load) ============
const JoinEventScreen = React.lazy(() => import('../Guest/JoinEventScreen'));
const GuestEventDetail = React.lazy(() => import('../Guest/GuestEventDetail'));
const GuestSharePage = React.lazy(() => import('../Guest/GuestSharePage'));
const GuestHomeScreen = React.lazy(() => import('../Guest/GuestHomeScreen'));

// ============ PWA COMPONENTS ============
import OfflineIndicator from '../Common/OfflineIndicator';
import InstallBanner from '../Common/InstallBanner';
import UpdatePrompt from '../Common/UpdatePrompt';
import OfflinePage from '../Common/OfflinePage';

/**
 * MobileApp - Contains all mobile routes and the mobile container shell.
 * Extracted from App.jsx so Desktop can live separately.
 * Providers are NOT included here — they live in App.jsx (shared with Desktop).
 */
function MobileApp() {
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

    const { isAuthenticated, isLoading } = useAuth(); // Get isLoading

    // Prevent Flash of Login: Redirect if already logged in
    useEffect(() => {
        if (!isLoading && isAuthenticated) {
            const publicPaths = ['/', '/login'];
            // Check if current path is a public auth path
            const isPublicAuthPath = publicPaths.includes(location.pathname) || location.pathname.startsWith('/register');

            if (isPublicAuthPath) {
                navigate('/home', { replace: true });
            }
        }
    }, [isLoading, isAuthenticated, location.pathname, navigate]);

    // ============ STATE MANAGEMENT ============
    // Scroll position để restore khi quay lại home
    const savedScrollPosition = useRef(0);

    if (!isOnline) {
        return <OfflinePage />;
    }

    // Show loading spinner while checking auth to prevent flashing Welcome/Login screen
    if (isLoading) {
        return (
            <div className="bg-[#faf9f9] min-h-screen flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-[#ff5722] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="bg-[#09090b] min-h-screen text-white font-sans flex justify-center">
            {/* Mobile Container - Max width 448px (md breakpoint) */}
            <div className="w-full max-w-md bg-[#faf9f9] min-h-screen relative shadow-2xl overflow-hidden scroll-smooth transition-colors duration-300">

                {/* ============ ROUTES DEFINITION ============ */}
                <React.Suspense fallback={<div className="min-h-screen bg-[#faf9f9]" />}>
                    <AnimatePresence mode="wait">
                        <Routes location={location} key={location.pathname}>
                            {/* LOGIN SCREEN */}
                            <Route
                                path="/login"
                                element={<LoginScreen />}
                            />

                            {/* WELCOME SCREEN - Landing page */}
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

                            {/* REGISTRATION FLOW - 4 steps */}
                            <Route
                                path="/register/:step"
                                element={
                                    <RegistrationRoute
                                        formData={registrationData}
                                        setFormData={setRegistrationData}
                                    />
                                }
                            />

                            {/* HOME SCREEN - Main timeline */}
                            <Route
                                path="/home"
                                element={
                                    <HomeScreen
                                        onEventClick={(event) => {
                                            const eventId = event.eventId || event.id;
                                            navigate(`/event/${eventId}`);
                                        }}
                                        onCreateEvent={() => navigate('/event/create')}
                                        onScanClick={() => navigate('/scan')}
                                    />
                                }
                            />

                            {/* GUEST FLOW - Join event by code */}
                            <Route
                                path="/join"
                                element={
                                    <AnimatedPage>
                                        <JoinEventScreen onBack={() => navigate(-1)} />
                                    </AnimatedPage>
                                }
                            />

                            {/* CREATE EVENT */}
                            <Route
                                path="/event/create"
                                element={
                                    <AnimatedPage variant="bottom">
                                        <CreateEvent
                                            onBack={() => navigate(-1)}
                                            onHomeClick={() => navigate('/home')}
                                            onEventCreated={(data) => {
                                                if (data.isEdit) {
                                                    navigate(`/event/${data.eventId}/completed`);
                                                } else {
                                                    navigate(`/event/${data.eventId}/thanks`);
                                                }
                                            }}
                                            onScanClick={() => navigate('/scan')}
                                        />
                                    </AnimatedPage>
                                }
                            />

                            {/* THANKS CARD */}
                            <Route
                                path="/event/:eventId/thanks"
                                element={
                                    <AnimatedPage>
                                        <ThanksCard
                                            onSubmit={(cardData) => {
                                                const { eventId } = cardData?.thanksCard || {};
                                                const targetId = eventId || window.location.pathname.split('/')[2];
                                                navigate(`/event/${targetId}/share`);
                                            }}
                                            onSkip={() => {
                                                const urlParts = window.location.pathname.split('/');
                                                const eventId = urlParts[urlParts.length - 2];
                                                navigate(`/event/${eventId}/share`);
                                            }}
                                            onBack={() => navigate(-1)}
                                            onHomeClick={() => navigate('/home')}
                                            onCreateEvent={() => navigate('/event/create')}
                                            onScanClick={() => navigate('/scan')}
                                        />
                                    </AnimatedPage>
                                }
                            />

                            {/* THANKS CARD REVEAL */}
                            <Route
                                path="/event/:eventId/thanks/reveal"
                                element={
                                    <ThanksCardReveal
                                        onClose={() => {
                                            const nextPath = location.state?.nextPath;
                                            const nextState = location.state?.nextState;

                                            if (nextPath) {
                                                navigate(nextPath, { state: nextState, replace: true });
                                            } else {
                                                const urlParts = window.location.pathname.split('/');
                                                const eventId = urlParts[urlParts.length - 3];
                                                navigate(`/event/${eventId}/share`, {
                                                    replace: true
                                                });
                                            }
                                        }}
                                    />
                                }
                            />

                            {/* EVENT SHARE */}
                            <Route
                                path="/event/:eventId/share"
                                element={
                                    <AnimatedPage variant="bottom">
                                        <EventShareScreen
                                            onBack={() => navigate(-1)}
                                            onComplete={(eventId) => navigate(`/event/${eventId}/completed`)}
                                            onHomeClick={() => navigate('/home')}
                                            onCreateEvent={() => navigate('/event/create')}
                                            onScanClick={() => navigate('/scan')}
                                        />
                                    </AnimatedPage>
                                }
                            />

                            {/* EVENT DETAIL COMPLETED */}
                            <Route
                                path="/event/:eventId/completed"
                                element={
                                    <EventDetailCompleted
                                        onBack={() => navigate(-1)}
                                        onShowQR={(eventId) => navigate(`/event/${eventId}/share`)}
                                        onHomeClick={() => navigate('/home')}
                                        onCreateEvent={() => navigate('/event/create')}
                                        onScanClick={() => navigate('/scan')}
                                    />
                                }
                            />

                            {/* SCAN QR */}
                            <Route
                                path="/scan"
                                element={
                                    <AnimatedPage variant="bottom">
                                        <ScanQRScreen
                                            onBack={() => navigate(-1)}
                                            onScanSuccess={(qrData) => {
                                                console.log('QR scanned:', qrData);
                                                const joinMatch = qrData.match(/\/join\/([a-zA-Z0-9-]+)/);
                                                const eventId = joinMatch ? joinMatch[1] : qrData;
                                                navigate(`/join/${eventId}`);
                                            }}
                                            onHomeClick={() => navigate('/home')}
                                            onCreateEvent={() => navigate('/event/create')}
                                        />
                                    </AnimatedPage>
                                }
                            />

                            {/* PROFILE */}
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

                            {/* SHARE COMMENT */}
                            <Route
                                path="/event/:eventId/share-emotion"
                                element={
                                    <AnimatedPage variant="bottom">
                                        <ShareCommentPage
                                            onBack={() => navigate(-1)}
                                        />
                                    </AnimatedPage>
                                }
                            />

                            {/* SETTINGS */}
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

                            {/* NOTIFICATIONS */}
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

                            {/* EVENT COMMENTS */}
                            <Route
                                path="/event/:eventId/comments"
                                element={
                                    <AnimatedPage variant="bottom">
                                        <EventComments
                                            onBack={() => navigate(-1)}
                                        />
                                    </AnimatedPage>
                                }
                            />

                            {/* COMMENT DETAIL */}
                            <Route
                                path="/comment/:commentId"
                                element={<CommentDetailScreen />}
                            />

                            {/* EVENT DETAIL - Must be after /event/create etc. to avoid route collision */}
                            <Route
                                path="/event/:eventId"
                                element={
                                    <EventDetailPage
                                        onBack={() => navigate(-1)}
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
                                    isAuthenticated ? (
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
                            <Route
                                path="/guest/event/:eventId"
                                element={
                                    isAuthenticated ? (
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
                            <Route path="/event/:eventId/share-comment" element={<GuestSharePage />} />
                        </Routes>
                    </AnimatePresence>
                </React.Suspense>

                {/* ============ PWA COMPONENTS ============ */}
                <OfflineIndicator />
                <InstallBanner />
                <UpdatePrompt />
            </div>
        </div>
    );
}

/**
 * RegistrationRoute - Separate component for registration flow
 */
function RegistrationRoute({ formData, setFormData }) {
    const navigate = useNavigate();
    const location = useLocation();

    const { step } = useParams();
    const currentStep = parseInt(step) || 1;

    const handleNextStep = (data) => {
        const updatedData = { ...formData, ...data };
        setFormData(updatedData);

        if (currentStep < 4) {
            navigate(`/register/${currentStep + 1}`);
        } else {
            console.log('Registration Complete:', updatedData);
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
                return (
                    <StepWrapper keyName="step1">
                        <StepName onNext={handleNextStep} initialData={formData} />
                    </StepWrapper>
                );
            case 2:
                return (
                    <StepWrapper keyName="step2">
                        <StepDOB onNext={handleNextStep} initialData={formData} />
                    </StepWrapper>
                );
            case 3:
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

export default MobileApp;
