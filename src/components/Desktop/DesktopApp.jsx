import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Home, Bell, User } from 'lucide-react';

// Hooks (Providers are at App.jsx level - shared with Mobile)
import { useAuth } from '../../hooks/useAuth';

// Components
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

// Auth Components
import DesktopLogin from './Auth/DesktopLogin';
import DesktopRegisterWrapper from './Auth/DesktopRegisterWrapper';

function DesktopLayout() {
    const [showCreateModal, setShowCreateModal] = useState(false);
    // Get user data (Fix hardcoded data)
    const { user } = useAuth();

    // Default avatar if user doesn't have one
    const userAvatar = user?.avatar || "https://i.pravatar.cc/150?img=12";
    const userName = user?.firstName ? `${user.firstName} ${user.lastName}` : "Danh Khang";
    const userHandle = user?.username ? `@${user.username}` : "@danhkhang";

    return (
        <div className="min-h-screen bg-[#faf9f9] flex flex-col font-sans text-gray-900">

            {/* NAVBAR */}
            <DesktopNavbar onCreateClick={() => setShowCreateModal(true)} />

            {/* MAIN CONTENT AREA */}
            <main className="flex-1 max-w-5xl mx-auto w-full p-4 sm:p-8 grid grid-cols-12 gap-8">

                {/* LEFT SIDEBAR (Navigation & Shortcuts) */}
                <aside className="col-span-3 hidden lg:block sticky top-24 h-[calc(100vh-8rem)]">


                    {/* Menu - Simplified */}
                    <nav className="space-y-2">
                        {/* Bảng tin */}
                        <div className="flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm cursor-pointer transition-all bg-white text-[#ff5722] shadow-sm">
                            <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center">
                                <Home className="w-3 h-3 text-[#ff5722]" />
                            </div>
                            Bảng tin
                        </div>

                        {/* Thông báo */}
                        <div className="flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm cursor-pointer transition-all text-gray-600 hover:bg-white hover:text-[#ff5722] hover:shadow-sm">
                            <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                                <Bell className="w-3 h-3 text-gray-500" />
                            </div>
                            Thông báo
                        </div>

                        {/* Hồ sơ */}
                        <div
                            onClick={() => window.location.href = '/profile'}
                            className="flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm cursor-pointer transition-all text-gray-600 hover:bg-white hover:text-[#ff5722] hover:shadow-sm"
                        >
                            <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                                <User className="w-3 h-3 text-gray-500" />
                            </div>
                            Hồ sơ cá nhân
                        </div>
                    </nav>

                    <div className="pt-6">
                        <p className="text-xs text-gray-400 leading-relaxed px-4">
                            &copy; 2026 Joysnap Inc. <br />
                            Privacy • Terms • Cookies
                        </p>
                    </div>
                </aside>

                {/* CENTRE FEED (Expanded to fill Right Sidebar space) */}
                <div className="col-span-12 lg:col-span-9 space-y-6">
                    <Routes>
                        <Route path="/" element={<DesktopHome />} />
                        <Route path="/home" element={<DesktopHome />} />
                    </Routes>
                </div>
            </main>

            {/* MODALS */}
            <AnimatePresence>
                {showCreateModal && (
                    <DesktopCreateEventModal
                        isOpen={showCreateModal}
                        onClose={() => setShowCreateModal(false)}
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

            {/* USER ROUTES */}
            <Route path="/" element={<DesktopLayout />} />
            <Route path="/home" element={<DesktopLayout />} />
            <Route path="/profile" element={<DesktopProfilePage />} />
            <Route path="/event/:eventId" element={<DesktopEventDetailPage showNavbar={true} />} />
            <Route path="/event/my/:eventId" element={<DesktopMyEventDetailPage />} />
            <Route path="/event/:eventId/share" element={<DesktopEventShareScreen />} />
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
