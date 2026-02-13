import React from 'react';

// ============ CONTEXT PROVIDERS ============
import { AuthProvider } from './contexts/AuthContext';
import { EventProvider } from './contexts/EventContext';
import { UIProvider } from './contexts/UIContext';
import { NotificationProvider } from './contexts/NotificationContext';

// ============ ERROR BOUNDARY ============
import { ErrorBoundary } from './components/Common/ErrorBoundary';

// ============ HOOKS ============
import { useMediaQuery } from './hooks/useMediaQuery';

// ============ KILL SWITCH ============
// Set to false to disable Desktop and force Mobile on all viewports
const ENABLE_DESKTOP_VIEW = true;

// ============ CODE SPLITTING ============
// Desktop and Mobile are lazy loaded so users only download what they need
const MobileApp = React.lazy(() => import('./components/Mobile/MobileApp'));
const DesktopApp = React.lazy(() => import('./components/Desktop/DesktopApp'));

/**
 * ResponsiveShell - Switches between Desktop and Mobile based on viewport width.
 * Uses `useMediaQuery` to determine screen size at runtime.
 * 
 * Breakpoint: 1024px (lg)
 * - >= 1024px → DesktopApp
 * - < 1024px  → MobileApp
 * 
 * Kill switch: Set ENABLE_DESKTOP_VIEW = false to force MobileApp on all viewports.
 */
function ResponsiveShell() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  // Kill switch: force mobile if Desktop is disabled
  const showDesktop = ENABLE_DESKTOP_VIEW && isDesktop;

  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-[#faf9f9] flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-[#ff5722] border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      {showDesktop ? <DesktopApp /> : <MobileApp />}
    </React.Suspense>
  );
}

/**
 * App - Root component
 * 
 * Responsibilities:
 * 1. Wrap the app with shared context providers (Auth, Event, UI, Notification)
 * 2. Render ResponsiveShell which picks Desktop or Mobile
 * 
 * Context providers are shared between Desktop and Mobile, so both
 * versions share the same auth state, event data, notifications, etc.
 */
function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <EventProvider>
          <UIProvider>
            <NotificationProvider>
              <ResponsiveShell />
            </NotificationProvider>
          </UIProvider>
        </EventProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
