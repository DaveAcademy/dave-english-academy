// App.jsx

import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu } from 'lucide-react';
import { Sidebar, AdminMobileDrawer } from './shared/components/Nav';
import { PortalSidebar, PortalBottomNav } from './shared/components/PortalNav';
import { AcademyDataProvider, useAcademy } from './lib/AcademyDataContext';
import { AuthProvider, useAuth } from './lib/AuthContext';
import { applyForUser } from './lib/siteTheme';
import AuthGate from './features/auth/components/AuthGate';
import RouteErrorBoundary from './shared/components/RouteErrorBoundary';
import { syncLanguageForRole } from './i18n';
import './features/admin/ui/adminPremium.css';
import { BUILD_INFO } from './generated/buildInfo.js';
import './features/student/ui/studentPremium.css';

// Route-level code splitting - each page is its own chunk, loaded on
// first visit rather than all bundled into one file up front. This
// matters most for Reports.jsx/Certificates.jsx, which pull in jsPDF (a
// large dependency) that most sessions never touch.
const Dashboard = lazy(() => import('./features/dashboard/pages/Dashboard'));
const Students = lazy(() => import('./features/students/pages/Students'));
const GroupsManagement = lazy(() => import('./features/students/pages/GroupsManagement'));
const Payments = lazy(() => import('./features/payments/pages/Payments'));
// Reminders temporarily hidden (2026-08-19) - route disabled, feature kept intact.
// const Reminders = lazy(() => import('./pages/Reminders'));
const Attendance = lazy(() => import('./features/attendance/pages/Attendance'));
const Lessons = lazy(() => import('./features/lessons/pages/Lessons'));
const LessonHub = lazy(() => import('./features/lessons/pages/LessonHub'));
const Vocabulary = lazy(() => import('./features/dictionary/pages/Vocabulary'));
const Exams = lazy(() => import('./features/exams/pages/Exams'));
const Homework = lazy(() => import('./features/homework/pages/Homework'));
const Certificates = lazy(() => import('./features/certificates/pages/Certificates'));
const Rankings = lazy(() => import('./features/rankings/pages/Rankings'));
const GameResults = lazy(() => import('./features/games/pages/GameResults'));
const DictionaryAdmin = lazy(() => import('./features/dictionary/pages/DictionaryAdmin'));
const ManualClassScoreEntry = lazy(() => import('./pages/ManualClassScoreEntry'));
const Recognition = lazy(() => import('./features/rankings/pages/Recognition'));
const Reports = lazy(() => import('./features/reports/pages/Reports'));
const Settings = lazy(() => import('./features/settings/pages/Settings'));
// Phase 1.13 gated preview: the topic-based Vocabulary Library is a
// staging/dev-only feature until content approval (O8) and the C1 migration
// land. The flag is a build-time constant set per environment â€” production
// bundles exclude this chunk and route entirely (the variable is never set
// in the production Vercel environment).
const VOCAB_LIBRARY_PREVIEW = import.meta.env.VITE_VOCAB_LIBRARY_PREVIEW === 'true';
const VocabLibraryPage = VOCAB_LIBRARY_PREVIEW ? lazy(() => import('./features/vocab-library/VocabLibraryPage')) : null;
const Chat = lazy(() => import('./pages/Chat'));
const FileManager = lazy(() => import('./pages/FileManager'));
const AiAssistant = lazy(() => import('./pages/AiAssistant'));
const PortalHomeV3 = lazy(() => import('./pages/portal/PortalHomeV3'));
const MyProgress = lazy(() => import('./pages/portal/MyProgress'));
const MyExams = lazy(() => import('./features/exams/pages/MyExams'));
const MyHomework = lazy(() => import('./features/homework/pages/MyHomework'));
const MyLessons = lazy(() => import('./features/lessons/pages/MyLessons'));
const MyVocabulary = lazy(() => import('./features/dictionary/pages/MyVocabulary'));
const Dictionary = lazy(() => import('./features/dictionary/pages/Dictionary'));
const MyRanking = lazy(() => import('./features/rankings/pages/MyRanking'));
const OnlineTests = lazy(() => import('./features/onlineTests/pages/OnlineTests'));
const OnlineTestRunner = lazy(() => import('./features/onlineTests/pages/OnlineTestRunner'));
const AdminOnlineTestAnalytics = lazy(() => import('./features/onlineTests/pages/AdminOnlineTestAnalytics'));
// Reading ships feature-flagged (same pattern as Vocabulary Library): the
// reading_* migrations are already in production, but the module's own
// release review concluded NO-GO â€” so it stays out of the production UI until
// the owner enables VITE_READING_PREVIEW in the Vercel environment.
const READING_PREVIEW = import.meta.env.VITE_READING_PREVIEW === 'true';
const ReadingLibrary = READING_PREVIEW ? lazy(() => import('./features/reading/pages/ReadingLibrary')) : null;
const ReadingExercise = READING_PREVIEW ? lazy(() => import('./features/reading/pages/ReadingExercise')) : null;
const ReadingAnalytics = READING_PREVIEW ? lazy(() => import('./features/reading/pages/ReadingAnalytics')) : null;
const PlacementTest = lazy(() => import('./features/placementTest/pages/PlacementTest'));
const PlacementRunner = lazy(() => import('./features/placementTest/pages/PlacementRunner'));
const PlacementReview = lazy(() => import('./features/placementTest/pages/PlacementReview'));
const MyAchievements = lazy(() => import('./features/certificates/pages/MyAchievements'));
const PetCollection = lazy(() => import('./pages/portal/PetCollection'));
// Avatar temporarily hidden (unfinished) - import kept for later restore.
// const AvatarStudio = lazy(() => import('./pages/portal/AvatarStudio'));
const GameCenter = lazy(() => import('./features/games/pages/GameCenter'));
const Hangman = lazy(() => import('./features/games/pages/Hangman'));
const VocabularyQuiz = lazy(() => import('./features/games/pages/VocabularyQuiz'));
const WordMatch = lazy(() => import('./features/games/pages/WordMatch'));
const WordScramble = lazy(() => import('./features/games/pages/WordScramble'));
const SentenceScramble = lazy(() => import('./features/games/pages/SentenceScramble'));
const WordBuilder = lazy(() => import('./features/games/pages/WordBuilder'));
const PictureWord = lazy(() => import('./features/games/pages/PictureWord'));
const GrammarBattle = lazy(() => import('./features/games/pages/GrammarBattle'));
const PictureQuiz = lazy(() => import('./features/games/pages/PictureQuiz'));
const Geography = lazy(() => import('./features/games/geography/pages/Geography'));
const GeographyPlay = lazy(() => import('./features/games/geography/pages/GeographyPlay'));
const SpeedChallenge = lazy(() => import('./features/games/pages/SpeedChallenge'));
const Install = lazy(() => import('./pages/Install'));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public: reachable before login, so students can install the PWA
            straight from a shared link without an account in hand yet. */}
        <Route
          path="/install"
          element={
            <Suspense fallback={<PageLoading />}>
              <Install />
            </Suspense>
          }
        />
        <Route
          path="/*"
          element={
            <AuthProvider>
              <AuthGate>
                <AppShell />
              </AuthGate>
              <UpdateAvailableBanner />
            </AuthProvider>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

const _CHECK_MS = 5 * 60 * 1000;
const _RELOAD_GUARD = 'dea_update_reload_ts';
function _isBusyWorkflow() {
  const pth = window.location.pathname || '';
  if (/\/online-tests\/.+|\/placement-test|\/games\/.+\/play|\/lesson\/[^/]+/.test(pth)) return true;
  try { if (document.querySelector('[data-unsaved="true"], form[data-dirty="true"]')) return true; } catch {}
  return false;
}
async function _fetchServerBuild() {
  let res;
  try { res = await fetch(`/build-info.json?ts=${Date.now()}`, { cache: 'no-store', credentials: 'same-origin', headers: { accept: 'application/json' } }); }
  catch { return { status: 'network-error' }; }
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  if (res.status === 404) return { status: 'legacy-missing' };
  if (!res.ok) return { status: 'network-error' };
  const text = await res.text();
  if (!ct.includes('json')) { if (text.trim().startsWith('<') || text.includes('<!DOCTYPE')) return { status: 'legacy-missing' }; return { status: 'invalid' }; }
  try { const json = JSON.parse(text); if (!json || typeof json !== 'object' || !json.buildId) return { status: 'legacy-missing' }; return { status: 'ok', info: json }; }
  catch { return { status: 'invalid' }; }
}
async function _applyUpdate() {
  try {
    const last = Number(sessionStorage.getItem(_RELOAD_GUARD) || '0');
    if (Date.now() - last < 10000) return;
    sessionStorage.setItem(_RELOAD_GUARD, String(Date.now()));
  } catch {}
  try {
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      const scope = window.location.origin + '/';
      await Promise.all(regs.filter((r) => (r.scope || '').startsWith(scope)).map((r) => r.unregister()));
    }
    if ('caches' in window) {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => /^(workbox|vite-pwa|workbox-precache)/i.test(n)).map((n) => caches.delete(n)));
    }
  } catch {}
  window.location.reload();
}
function UpdateAvailableBanner() {
  const [serverBuild, setServerBuild] = useState(null);
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const check = async () => {
      try {
        const r = await _fetchServerBuild();
        if (cancelled) return;
        if (r.status === 'network-error') return;
        const localId = BUILD_INFO?.buildId || '';
        const remoteId = r.status === 'ok' ? (r.info?.buildId || '') : '';
        const isLegacy = r.status === 'legacy-missing' || r.status === 'invalid';
        if (isLegacy && localId) { setServerBuild({ buildId: 'legacy', legacy: true }); return; }
        if (remoteId && localId && remoteId !== localId) { setServerBuild(r.info); return; }
      } catch {}
    };
    check();
    const tmr = window.setInterval(check, _CHECK_MS);
    const onFocus = () => check();
    const onVisible = () => { if (document.visibilityState === 'visible') check(); };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisible);
    return () => { cancelled = true; window.clearInterval(tmr); window.removeEventListener('focus', onFocus); document.removeEventListener('visibilitychange', onVisible); };
  }, []);
  if (!serverBuild || dismissed) return null;
  const busy = _isBusyWorkflow();
  return (
    <div role="status" aria-live="polite" style={{position:'fixed',right:16,bottom:16,zIndex:10000,maxWidth:360,background:'#1e2f5f',color:'#fff',padding:'12px 14px',borderRadius:14,boxShadow:'0 10px 30px rgba(0,0,0,.25)',fontSize:13,lineHeight:1.4}}>
      <div style={{fontWeight:700,marginBottom:4}}>Website update available</div>
      <div style={{opacity:.9,marginBottom:10}}>{busy ? 'A new version is ready. Update after you finish your current activity.' : 'A new version is ready.'}</div>
      <div style={{display:'flex',gap:8}}>
        <button onClick={_applyUpdate} style={{background:'#fff',color:'#1e2f5f',border:0,borderRadius:10,padding:'8px 12px',fontWeight:700,cursor:'pointer'}}>Update now</button>
        <button onClick={()=>setDismissed(true)} style={{background:'transparent',color:'#fff',border:'1px solid rgba(255,255,255,.35)',borderRadius:10,padding:'8px 12px',cursor:'pointer'}}>Later</button>
      </div>
    </div>
  );
}

function AppShell() {
  const { session, role, profile } = useAuth();
  const isStudent = role === 'student';
  const location = useLocation();
  // Admin redesign scope: administrator-only, cumulative overnight rollout.
  // Approved Dashboard ("/") keeps its own .admin-redesign surface; teachers
  // keep legacy UI. All other admin-accessible routes use admin-premium.
  const isAdminPremium = role === 'administrator' && location.pathname !== '/';
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Re-resolve the effective theme (personal override ?? site default) for
  // whoever just signed in; falls back to the site default on sign-out when
  // this shell unmounts, so one user's choice never leaks into the next.
  useEffect(() => {
    applyForUser(profile?.theme ?? null);
    return () => applyForUser(null);
  }, [profile?.id, profile?.theme]);

  // AuthGate only renders AppShell once the profile (and therefore role)
  // has resolved, so this is the first point role is definitively known -
  // enforce the role's language rule as soon as that happens.
  useEffect(() => {
    syncLanguageForRole(role);
  }, [role]);

  return (
    <AcademyDataProvider key={session.user.id}>
      <div className={`flex min-h-screen ${isStudent ? 'student-premium-shell bg-transparent' : 'bg-paper'}`}>
        {isStudent ? <PortalSidebar /> : <Sidebar />}
        <div className="min-w-0 flex-1">
          <MobileHeader isStudent={isStudent} isAdmin={role === 'administrator'} onMenu={() => setMobileNavOpen(true)} />
          <main className={`${isAdminPremium ? 'admin-premium ' : ''}${isStudent ? 'student-premium ' : ''}mx-auto max-w-6xl px-4 pb-24 pt-4 sm:px-6 sm:pt-6 md:pb-8`}>
            <RoutedContent isStudent={isStudent} />
          </main>
        </div>
        {isStudent ? (
          <PortalBottomNav />
        ) : (
          <AdminMobileDrawer open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
        )}
        <UpdateAvailableBanner />
      </div>
    </AcademyDataProvider>
  );
}

// A route that throws is caught by RouteErrorBoundary, but a class error
// boundary's hasError state does NOT reset on its own when its children
// change - React Router swaps <Routes>' matched child without ever
// touching the boundary's own props, so nothing tells it "we're on a
// different page now, try rendering again". Without this, one failed
// route (e.g. a stale chunk hiccup) would leave every *other* route -
// Homework included - stuck on the same "Something went wrong" fallback
// for the rest of the session, since clicking a different nav item never
// remounts the boundary. Keying it on the pathname forces a fresh
// instance (hasError: false) on every navigation.
function RoutedContent({ isStudent }) {
  const location = useLocation();
  const { role } = useAuth();
  const { me } = useAcademy();
  const isInactiveStudent = isStudent && me && me.status && me.status !== 'Active';

  return (
    <RouteErrorBoundary key={location.pathname}>
      <Suspense fallback={<PageLoading />}>
        {isInactiveStudent ? (
          <InactiveAccountNotice />
        ) : isStudent ? (
          <Routes>
            <Route path="/" element={<PortalHomeV3 />} />
            <Route path="/dashboard-v3" element={<PortalHomeV3 />} />
            <Route path="/progress" element={<MyProgress />} />
            <Route path="/my-exams" element={<MyExams />} />
            <Route path="/online-tests" element={<OnlineTests />} />
            <Route path="/online-tests/:testId" element={<OnlineTestRunner />} />
            <Route path="/placement" element={<PlacementTest />} />
            <Route path="/placement/attempt/:attemptId" element={<PlacementRunner />} />
            {/* IQ & Brain removed - stale links and bookmarks land on the
                portal home; page, RPCs, tables and data kept intact in DB. */}
            <Route path="/iq-brain/*" element={<Navigate to="/" replace />} />
            {READING_PREVIEW && <Route path="/reading" element={<ReadingLibrary />} />}
            {READING_PREVIEW && <Route path="/reading/:exerciseId" element={<ReadingExercise />} />}
            <Route path="/my-homework" element={<MyHomework />} />
            <Route path="/my-lessons" element={<MyLessons />} />
            <Route path="/my-lessons/:id" element={<LessonHub />} />
            <Route path="/my-vocabulary" element={<MyVocabulary />} />
            <Route path="/dictionary" element={<Dictionary />} />
            <Route path="/games" element={<GameCenter />} />
            <Route path="/word-scramble" element={<WordScramble />} />
            <Route path="/vocabulary-quiz" element={<VocabularyQuiz />} />
            <Route path="/word-match" element={<WordMatch />} />
            <Route path="/speed-challenge" element={<SpeedChallenge />} />
            <Route path="/word-builder" element={<WordBuilder />} />
            <Route path="/sentence-scramble" element={<SentenceScramble />} />
            <Route path="/hangman" element={<Hangman />} />
            <Route path="/grammar-battle" element={<GrammarBattle />} />
            <Route path="/picture-quiz" element={<PictureQuiz />} />
            <Route path="/picture-word" element={<PictureWord />} />
            <Route path="/geography" element={<Geography />} />
            <Route path="/geography/play" element={<GeographyPlay />} />
            {/* Avatar temporarily hidden (unfinished) - route redirects to
                Portal Home; page, components, RPCs, tables and assets kept
                intact for later restore. Uncomment the studio route to re-expose. */}
            {/* <Route path="/avatar" element={<AvatarStudio />} /> */}
            <Route path="/avatar" element={<Navigate to="/" replace />} />
            <Route path="/pet-collection" element={<PetCollection />} />
            <Route path="/my-certificates" element={<MyAchievements />} />
            <Route path="/my-ranking" element={<MyRanking />} />
            {/* AI Assistant hidden from normal navigation - page, client, and
                backend kept intact for later restore. Uncomment to re-expose. */}
            {/* <Route path="/ai-assistant" element={<AiAssistant />} /> */}
            {/* <Route path="/chat" element={<Chat />} /> */}
            <Route path="/settings" element={<Settings />} />
            {VOCAB_LIBRARY_PREVIEW && <Route path="/vocab-library" element={<VocabLibraryPage />} />}

          </Routes>
        ) : (
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/groups" element={<GroupsManagement />} />
            <Route path="/payments" element={<Payments />} />
            {/* <Route path="/reminders" element={<Reminders />} /> */}
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/lessons" element={<Lessons />} />
            <Route path="/lessons/:id" element={<LessonHub />} />
            <Route path="/vocabulary" element={<Vocabulary />} />
            <Route path="/exams" element={<Exams />} />
            <Route path="/homework" element={<Homework />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/rankings" element={<Rankings />} />
            <Route path="/rankings/manual-entry" element={<ManualClassScoreEntry />} />
            <Route path="/game-results" element={<GameResults />} />
            <Route path="/dictionary-admin" element={role === 'teacher' ? <DictionaryAdmin /> : <Navigate to="/" replace />} />
            <Route path="/recognition" element={<Recognition />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/online-test-analytics" element={<AdminOnlineTestAnalytics />} />
            <Route path="/placement-review" element={<PlacementReview />} />
            {READING_PREVIEW && <Route path="/reading-analytics" element={<ReadingAnalytics />} />}
            {/* AI Assistant hidden from normal navigation - page, client, and
                backend kept intact for later restore. Uncomment to re-expose. */}
            {/* <Route path="/ai-assistant" element={<AiAssistant />} /> */}
            {/* <Route path="/chat" element={<Chat />} /> */}
            {/* File Manager hidden - the page is an upload/manage library with
                no upload-free purpose. Route disabled; page, client, and
                backend kept intact for later restore. Uncomment to re-expose. */}
            {/* <Route path="/files" element={<FileManager />} /> */}
            <Route path="/settings" element={<Settings />} />
          </Routes>
        )}
      </Suspense>
    </RouteErrorBoundary>
  );
}

// Blocks every student route once students.status !== 'Active' - mirrors
// PortalHomeV3's existing "not linked yet" pattern rather than inventing a
// new one. Data isn't touched (RLS still lets the student read their own
// row), this only stops the UI from rendering current-student functionality.
function InactiveAccountNotice() {
  const { t } = useTranslation('dashboard');
  return (
    <div className="rounded-xl bg-white p-10 text-center shadow-card">
      <p className="font-display text-lg font-semibold text-ink">{t('accountInactiveTitle')}</p>
      <p className="mt-1 text-sm text-ink/50">{t('accountInactiveSubtitle')}</p>
    </div>
  );
}

function PageLoading() {
  const { t } = useTranslation('common');
  return <div className="p-10 text-center text-sm text-ink/40">{t('loading')}</div>;
}

function MobileHeader({ isStudent, isAdmin, onMenu }) {
  return (
    <header className={`sticky top-0 z-30 flex items-center gap-3 px-4 py-2.5 md:hidden ${isStudent ? 'sp-mobile-header' : 'bg-brand-700 text-white shadow-md'}`}>
      {!isStudent && (
        <button
          type="button"
          onClick={onMenu}
          className={`-ml-1 inline-flex items-center justify-center rounded-lg hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${isAdmin ? 'min-h-[44px] min-w-[44px] p-2.5' : 'p-1.5'}`}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>
      )}
      <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl ${isStudent ? 'bg-brand-600/10' : ''}`}>
        <img src="/icons/icon-192.png" alt="" className="h-7 w-7 flex-shrink-0 rounded-lg object-contain" />
      </div>
      <div className="min-w-0">
        <p className={`text-sm font-semibold leading-tight ${isStudent ? 'text-ink' : ''}`}>Dave Academy</p>
        {isStudent && <p className="text-[11px] text-ink/50 leading-tight">Student portal</p>}
      </div>
    </header>
  );
}
