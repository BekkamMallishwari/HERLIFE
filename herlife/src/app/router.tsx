import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/features/authentication/hooks/useAuth';

// Lazy-loaded pages
import { lazy, Suspense } from 'react';
import { LoadingScreen } from '@/components/ui/LoadingScreen';

const WelcomePage = lazy(() => import('@/features/authentication/components/WelcomePage').then(m => ({ default: m.WelcomePage })));
const AuthCallback = lazy(() => import('@/features/authentication/components/AuthCallback').then(m => ({ default: m.AuthCallback })));
const OnboardingFlow = lazy(() => import('@/features/onboarding/components/OnboardingFlow').then(m => ({ default: m.OnboardingFlow })));
const DashboardPage = lazy(() => import('@/features/dashboard/components/DashboardPage').then(m => ({ default: m.DashboardPage })));
const HealthHubPage = lazy(() => import('@/features/dashboard/components/HealthHubPage').then(m => ({ default: m.HealthHubPage })));
const PeriodTrackerPage = lazy(() => import('@/features/period-tracking/components/PeriodTrackerPage').then(m => ({ default: m.PeriodTrackerPage })));
const WellnessPage = lazy(() => import('@/features/wellness/components/WellnessPage').then(m => ({ default: m.WellnessPage })));
const NotesPage = lazy(() => import('@/features/notes/components/NotesPage').then(m => ({ default: m.NotesPage })));
const SafetyPage = lazy(() => import('@/features/safety/components/SafetyPage').then(m => ({ default: m.SafetyPage })));
const ProfilePage = lazy(() => import('@/features/profile/components/ProfilePage').then(m => ({ default: m.ProfilePage })));
const NotificationsPage = lazy(() => import('@/features/notifications/components/NotificationsPage').then(m => ({ default: m.NotificationsPage })));
const AppLayout = lazy(() => import('@/components/navigation/AppLayout').then(m => ({ default: m.AppLayout })));

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, isGuest, isLoading } = useAuth();
  if (isLoading) return <LoadingScreen />;
  if (!user && !isGuest) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function RequireOnboarding({ children }: { children: React.ReactNode }) {
  // Check if onboarding is complete (stored in localStorage for now)
  const onboarded = localStorage.getItem('herlife_onboarded') === 'true';
  if (!onboarded) return <Navigate to="/onboarding" replace />;
  return <>{children}</>;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingScreen />}>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route
            path="/onboarding"
            element={
              <RequireAuth>
                <OnboardingFlow />
              </RequireAuth>
            }
          />
          <Route
            path="/app"
            element={
              <RequireAuth>
                <RequireOnboarding>
                  <AppLayout />
                </RequireOnboarding>
              </RequireAuth>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="health" element={<HealthHubPage />} />
            <Route path="health/period" element={<PeriodTrackerPage />} />
            <Route path="health/wellness" element={<WellnessPage />} />
            <Route path="safety" element={<SafetyPage />} />
            <Route path="notes" element={<NotesPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="notifications" element={<NotificationsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
