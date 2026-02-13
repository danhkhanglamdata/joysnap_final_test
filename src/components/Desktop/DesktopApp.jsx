import React, { useState } from 'react';
import { useNavigate, useLocation, useParams, Routes, Route, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Bell, User } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import DesktopNavbar from './DesktopNavbar';
import DesktopCreateEventModal from './DesktopCreateEventModal';
import DesktopHome from './DesktopHome';
import DesktopEventDetailPage from './DesktopEventDetailPage';
import DesktopProfilePage from './DesktopProfilePage';
import DesktopMyEventDetailPage from './DesktopMyEventDetailPage';
import DesktopEditProfilePage from './DesktopEditProfilePage';
import DesktopSettingsPage from './DesktopSettingsPage';
import DesktopSettingsLayout from './DesktopSettingsLayout';
import DesktopGuestLayout from './Guest/DesktopGuestLayout';
import DesktopGuestHome from './Guest/DesktopGuestHome';
import DesktopEventShareScreen from './DesktopEventShareScreen';
import DesktopCreateComment from './DesktopCreateComment';

import DesktopLogin from './Auth/DesktopLogin';
import DesktopRegisterWrapper from './Auth/DesktopRegisterWrapper';
import DesktopForgotPasswordPage from './DesktopForgotPasswordPage';

function DesktopLayout() {
    const navigate = useNavigate();
    const location = useLocation();

    // Determine if Create Modal should be open based on URL
    const isCreateRoute = location.pathname === '/event/create' ||
        location.pathname.match(/\/event\/[^/]+\/thanks/) ||
        location.pathname.match(/\/event\/[^/]+\/share/);

    return (
        <div className="min-h-screen bg-[#faf9f9] flex flex-col font-sans text-gray-900">

            {/* NAVBAR */}
            <DesktopNavbar onCreateClick={() => navigate('/event/create')} />

            {/* MAIN CONTENT AREA */}
            <main className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-8">
                {/* CENTRE FEED (Outlet renders the matching children) */}
                <div className="space-y-6">
                    <Outlet />
                </div>
            </main>

            {/* MODALS */}
            <AnimatePresence>
                {isCreateRoute && (
                    <DesktopCreateEventModal
                        isOpen={isCreateRoute}
                        onClose={() => navigate(-1)} // Go back to previous page
                    />
                )}
            </AnimatePresence>
        </div>
    );
}

function DesktopApp() {
    // Lifted Registration State to persist across steps
    const [registrationData, setRegistrationData] = useState({
        firstName: '',
        lastName: '',
        dob: '',
        username: '',
        password: '',
        email: ''
    });

    // Note: Providers (Auth, Event, UI, Notification) are at App.jsx level
    // They are shared between Mobile and Desktop
    return (
        <Routes>
            {/* AUTH ROUTES */}
            <Route path="/login" element={<DesktopLogin />} />
            <Route
                path="/register/:step"
                element={
                    <DesktopRegisterWrapper
                        formData={registrationData}
                        setFormData={setRegistrationData}
                    />
                }
            />

            {/* SHARED FORGOT PASSWORD (Accessible from Login & Settings) */}
            <Route path="/forgot-password" element={<DesktopForgotPasswordPage />} />

            {/* USER ROUTES (Wrapped in DesktopLayout for consistency) */}
            <Route element={<DesktopLayout />}>
                <Route path="/" element={<DesktopHome />} />
                <Route path="/home" element={<DesktopHome />} />
                <Route path="/profile" element={<DesktopProfilePage />} />
                <Route path="/event/create" element={<React.Fragment />} />
                <Route path="/event/:eventId/thanks" element={<React.Fragment />} />
                <Route path="/event/:eventId/share" element={<React.Fragment />} />
            </Route>

            {/* STANDALONE ROUTES */}
            <Route path="/event/my/:eventId" element={<DesktopMyEventDetailPage />} />
            <Route path="/event/:eventId" element={<DesktopEventDetailPage showNavbar={true} />} />
            <Route path="/event/:eventId/share-emotion" element={<DesktopCreateComment />} />
            <Route path="/profile/edit" element={<DesktopEditProfilePage />} />

            {/* SETTINGS ROUTES (Separate Layout) */}
            <Route path="/settings/*" element={<DesktopSettingsLayout />} />

            {/* GUEST ROUTES (Separate Layout) */}
            <Route element={<DesktopGuestLayout />}>
                <Route path="/guest" element={<DesktopGuestHome />} />
                <Route path="/guest/home" element={<DesktopGuestHome />} />
                <Route path="/guest/event/:eventId" element={<DesktopEventDetailPage showNavbar={false} />} />
            </Route>

            {/* JOIN ROUTE - works for both authenticated and guest */}
            <Route path="/join/:eventId" element={<DesktopEventDetailPage showNavbar={true} />} />
            <Route path="/event/:eventId/share-comment" element={<DesktopCreateComment />} />
        </Routes>
    );
}

export default DesktopApp;
