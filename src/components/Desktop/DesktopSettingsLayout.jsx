import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DesktopSettingsPage from './DesktopSettingsPage';
import DesktopResetPasswordPage from './DesktopResetPasswordPage';
// import DesktopForgotPasswordPage from './DesktopForgotPasswordPage'; // Moved to DesktopApp
import DesktopTermsOfServicePage from './DesktopTermsOfServicePage';
import DesktopPrivacyPolicyPage from './DesktopPrivacyPolicyPage';
import DesktopFeedbackPage from './DesktopFeedbackPage';

/**
 * DesktopSettingsLayout - Wrapper for all Settings routes
 * 
 * Purpose: Prevents Settings pages from being affected by
 * the main DesktopApp grid layout (grid-cols-12) which causes
 * unwanted borders/gaps at the bottom.
 * 
 * Similar to DesktopGuestLayout approach.
 */
const DesktopSettingsLayout = () => {
    return (
        <Routes>
            <Route path="/" element={<DesktopSettingsPage />} />
            <Route path="/change-password" element={<DesktopResetPasswordPage />} />
            {/* Route path="/forgot-password" moved to DesktopApp for shared access */}
            <Route path="/terms" element={<DesktopTermsOfServicePage />} />
            <Route path="/policy" element={<DesktopPrivacyPolicyPage />} />
            <Route path="/feedback" element={<DesktopFeedbackPage />} />
        </Routes>
    );
};

export default DesktopSettingsLayout;
