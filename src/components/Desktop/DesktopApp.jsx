import React, { useState } from 'react';
import { useNavigate, useLocation, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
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

/**
 * PrivateRoute - Bảo vệ route yêu cầu đăng nhập.
 * Nếu chưa login → redirect về /guest (landing page).
 */
function PrivateRoute({ element }) {
    const { isAuthenticated, isLoading } = useAuth();
    if (isLoading) return null;
    return isAuthenticated ? element : <Navigate to="/guest" replace />;
}

/**
 * PrivateLayout - Layout cho các route yêu cầu đăng nhập.
 * Redirect về /guest nếu chưa đăng nhập.
 */
function PrivateLayout() {
    const { isAuthenticated, isLoading } = useAuth();
    if (isLoading) return null;
    if (!isAuthenticated) return <Navigate to="/guest" replace />;
    return <DesktopLayout />;
}

/**
 * EventDetailRoute - Route xem event, truy cập được cả khi chưa đăng nhập.
 * Navbar chỉ hiển thị khi đã đăng nhập.
 */
function EventDetailRoute() {
    const { isAuthenticated } = useAuth();
    return <DesktopEventDetailPage showNavbar={isAuthenticated} />;
}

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

            {/* PROTECTED USER ROUTES (Wrapped in PrivateLayout → redirect /guest nếu chưa login) */}
            <Route element={<PrivateLayout />}>
                <Route path="/" element={<DesktopHome />} />
                <Route path="/home" element={<DesktopHome />} />
                <Route path="/profile" element={<DesktopProfilePage />} />
                <Route path="/event/create" element={<React.Fragment />} />
                <Route path="/event/:eventId/thanks" element={<React.Fragment />} />
                <Route path="/event/:eventId/share" element={<React.Fragment />} />
            </Route>

            {/* PROTECTED STANDALONE ROUTES */}
            <Route path="/event/my/:eventId" element={<PrivateRoute element={<DesktopMyEventDetailPage />} />} />
            <Route path="/event/:eventId/share-emotion" element={<PrivateRoute element={<DesktopCreateComment />} />} />
            <Route path="/profile/edit" element={<PrivateRoute element={<DesktopEditProfilePage />} />} />
            <Route path="/event/:eventId/share-comment" element={<PrivateRoute element={<DesktopCreateComment />} />} />

            {/* SETTINGS ROUTES (Separate Layout) */}
            <Route path="/settings/*" element={<PrivateRoute element={<DesktopSettingsLayout />} />} />

            {/* PUBLIC EVENT ROUTES - Truy cập được cả khi chưa đăng nhập
                Navbar hiển thị dựa vào trạng thái auth */}
            <Route path="/event/:eventId" element={<EventDetailRoute />} />
            <Route path="/join/:eventId" element={<EventDetailRoute />} />

            {/* GUEST ROUTES (Landing Page - Không cần đăng nhập) */}
            <Route element={<DesktopGuestLayout />}>
                <Route path="/guest" element={<DesktopGuestHome />} />
                <Route path="/guest/home" element={<DesktopGuestHome />} />
                <Route path="/guest/event/:eventId" element={<DesktopEventDetailPage showNavbar={false} />} />
            </Route>
        </Routes>
    );
}

export default DesktopApp;
