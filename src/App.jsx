// App.jsx

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Sidebar, BottomNav } from './components/Nav';
import { PortalSidebar, PortalBottomNav } from './components/PortalNav';
import { AcademyDataProvider } from './lib/AcademyDataContext';
import { AuthProvider, useAuth } from './lib/AuthContext';
import { isSetupComplete, claimFirstAdmin, signOut } from './lib/auth';
import FirstTimeSetup from './components/auth/FirstTimeSetup';
import Login from './components/auth/Login';
import { syncLanguageForRole } from './i18n';
import PublicHome from './components/public/PublicHome';
import { FeaturesPage, AboutPage, ContactPage } from './components/public/PublicPages';
import ExploreApp from './components/public/ExploreApp';

// Route-level code splitting - each page is its own chunk, loaded on
// first visit rather than all bundled into one file up front.
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Students = lazy(() => import('./pages/Students'));
const Payments = lazy(() => import('./pages/Payments'));
const Attendance = lazy(() => import('./pages/Attendance'));
const Lessons = lazy(() => import('./pages/Lessons'));
const Exams = lazy(() => import('./pages/Exams'));
const Homework = lazy(() => import('./pages/Homework'));
const Certificates = lazy(() => import('./pages/Certificates'));
const Rankings = lazy(() => import('./pages/Rankings'));
const Recognition = lazy(() => import('./pages/Recognition'));
const Reports = lazy(() => import('./pages/Reports'));
const Settings = lazy(() => import('./pages/Settings'));
const Chat = lazy(() => import('./pages/Chat'));
const FileManager = lazy(() => import('./pages/FileManager'));
const PortalHome = lazy(() => import('./pages/portal/PortalHome'));
const MyProgress = lazy(() => import('./pages/portal/MyProgress'));
const MyExams = lazy(() => import('./pages/portal/MyExams'));
const MyHomework = lazy(() => import('./pages/portal/MyHomework'));
const MyCertificates = lazy(() => import('./pages/portal/MyCertificates'));
const MyRanking = lazy(() => import('./pages/portal/MyRanking'));

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

function useSetupState(session, role, refreshProfile) {
  const [setupComplete, setSetupComplete] = useState(null);
  const [checkingSetup, setCheckingSetup] = useState(true);
  const bootstrapAttempted = useRef(false);

  useEffect(() => {
    let mounted = true;
    isSetupComplete()
      .then((v) => mounted && setSetupComplete(v))
      .catch(() => mounted && setSetupComplete(true))
      .finally(() => mounted && setCheckingSetup(false));
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (session && setupComplete === false && role && role !== 'administrator' && !bootstrapAttempted.current) {
      bootstrapAttempted.current = true;
      claimFirstAdmin()
        .then(() => { setSetupComplete(true); refreshProfile(); })
        .catch(() => { setSetupComplete(true); });
    }
  }, [session, setupComplete, role, refreshProfile]);

  return { setupComplete, setSetupComplete, checkingSetup };
}

function LoadingScreen() {
  const { t } = useTranslation('common');
  return (
    <div className="flex min-h-screen items-center justify-center bg-[color:var(--pub-bg)]">
      <p className="text-sm text-[color:var(--pub-muted)]">{t('loading')}</p>
    </div>
  );
}

function ProfileErrorScreen() {
  const { t } = useTranslation(['auth', 'common']);
  const { profileError, refreshProfile } = useAuth();
  return (
    <div className="flex min-h-screen items-center justify-center bg-[color:var(--pub-bg)] px-4">
      <div className="w-full max-w-sm rounded-xl bg-[color:var(--pub-surface-solid)] p-6 text-center shadow-card border border-[color:var(--pub-border)]">
        <p className="mb-1 font-display text-base font-bold text-[color:var(--pub-text)]">{t('auth:couldntLoadAccount')}</p>
        <p className="mb-4 text-sm text-[color:var(--pub-muted)]">{profileError}</p>
        <div className="flex flex-col gap-2">
          <button onClick={refreshProfile} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">{t('common:tryAgain')}</button>
          <button onClick={() => signOut()} className="rounded-lg border border-[color:var(--pub-border)] px-4 py-2.5 text-sm font-semibold text-[color:var(--pub-muted)] hover:bg-[color:var(--pub-surface)]">{t('common:signOut')}</button>
        </div>
      </div>
    </div>
  );
}

function LoginRoute() {
  const { session, role, loading: authLoading, refreshProfile } = useAuth();
  const { setupComplete, setSetupComplete, checkingSetup } = useSetupState(session, role, refreshProfile);
  const location = useLocation();
  const next = location.state?.from?.pathname;

  if (authLoading || checkingSetup) return <LoadingScreen />;
  if (session) return <Navigate to={next && next !== '/login' ? next : '/'} replace />;
  return setupComplete ? <Login /> : <FirstTimeSetup onSetupComplete={() => setSetupComplete(true)} />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginRoute />} />
      <Route path="/explore/*" element={<ExploreApp />} />
      <Route path="/features" element={<FeaturesPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/*" element={<RootGate />} />
    </Routes>
  );
}

function RootGate() {
  const { session, profile, profileError, role, loading: authLoading, refreshProfile } = useAuth();
  const { setupComplete, checkingSetup } = useSetupState(session, role, refreshProfile);
  const location = useLocation();

  if (authLoading) return <LoadingScreen />;

  // Public homepage when not authenticated and at root.
  if (!session) {
    if (location.pathname === '/') return <PublicHome />;
    // Preserve protected bookmarks: send to login, keep intended destination.
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Authenticated: wait for setup/profile checks.
  if (checkingSetup) return <LoadingScreen />;
  if (profileError) return <ProfileErrorScreen />;
  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[color:var(--pub-bg)]">
        <p className="text-sm text-[color:var(--pub-muted)]">Loading your account...</p>
      </div>
    );
  }

  // Safety: if setup is somehow incomplete but a session exists (admin-claim case handled in hook)
  if (setupComplete === false && role !== 'administrator') {
    return <Navigate to="/login" replace />;
  }

  return <AuthenticatedAppShell />;
}

function AuthenticatedAppShell() {
  const { session, role } = useAuth();
  const isStudent = role === 'student';

  useEffect(() => {
    syncLanguageForRole(role);
  }, [role]);

  return (
    <AcademyDataProvider key={session.user.id}>
      <div className="flex min-h-screen bg-paper">
        {isStudent ? <PortalSidebar /> : <Sidebar />}
        <div className="flex-1">
          <MobileHeader />
          <main className="mx-auto max-w-6xl px-4 pb-24 pt-4 sm:px-6 sm:pt-6 md:pb-8">
            <Suspense fallback={<PageLoading />}>
              {isStudent ? (
                <Routes>
                  <Route path="/" element={<PortalHome />} />
                  <Route path="/progress" element={<MyProgress />} />
                  <Route path="/my-exams" element={<MyExams />} />
                  <Route path="/my-homework" element={<MyHomework />} />
                  <Route path="/my-certificates" element={<MyCertificates />} />
                  <Route path="/my-ranking" element={<MyRanking />} />
                  <Route path="/chat" element={<Chat />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              ) : (
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/students" element={<Students />} />
                  <Route path="/payments" element={<Payments />} />
                  <Route path="/attendance" element={<Attendance />} />
                  <Route path="/lessons" element={<Lessons />} />
                  <Route path="/exams" element={<Exams />} />
                  <Route path="/homework" element={<Homework />} />
                  <Route path="/certificates" element={<Certificates />} />
                  <Route path="/rankings" element={<Rankings />} />
                  <Route path="/recognition" element={<Recognition />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="/chat" element={<Chat />} />
                  <Route path="/files" element={<FileManager />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              )}
            </Suspense>
          </main>
        </div>
        {isStudent ? <PortalBottomNav /> : <BottomNav />}
      </div>
    </AcademyDataProvider>
  );
}

function PageLoading() {
  const { t } = useTranslation('common');
  return <div className="p-10 text-center text-sm text-ink/40">{t('loading')}</div>;
}

function MobileHeader() {
  return (
    <header className="sticky top-0 z-10 bg-brand-700 px-4 py-3 text-white shadow-md md:hidden">
      <p className="text-sm font-semibold leading-tight">Dave Academy</p>
    </header>
  );
}
