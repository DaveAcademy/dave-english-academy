// PortalNav.jsx
// The student portal's own, deliberately smaller nav - no Students,
// Payments, or admin tools. This is a structural guarantee (not a filtered
// version of the admin nav) that a student never sees academy financial
// information, backed underneath by RLS either way.

import * as React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LayoutDashboard, TrendingUp, FileCheck2, BookOpen, BookOpenText, Library, Award, Trophy, Settings, MessageSquare, Languages, Gamepad2, Sparkles, PawPrint, Shirt, ClipboardList, ListChecks } from 'lucide-react';
import { useAuth } from '../../lib/AuthContext';
import { useAcademy } from '../../lib/AcademyDataContext';

// Phase 1.13 gated preview: the topic-based Vocabulary Library nav item
// exists only in dev builds with the preview flag ΓÇö production students
// never see it (same build-time boundary as the App.jsx route).
const VOCAB_LIBRARY_PREVIEW = import.meta.env.VITE_VOCAB_LIBRARY_PREVIEW === 'true';

// Reading is feature-flagged like Vocabulary Library (see App.jsx) ΓÇö its own
// release review concluded NO-GO, so the nav item exists only with the flag.
const READING_PREVIEW = import.meta.env.VITE_READING_PREVIEW === 'true';

// label/shortLabel are nav-namespace translation keys, looked up at render
// time (see Nav.jsx's header comment for why this can't happen up here).
// Several keys are shared with Nav.jsx's staff items where the exact same
// English word is already used by both (e.g. "Certificates", "Messages").
//
// "Home" renders Dashboard V3 (Progress Studio), the only student
// dashboard - V1/V2 are no longer reachable from navigation (files kept
// temporarily for rollback, see App.jsx's routes).
// The lessonsGroup flag marks the Lessons/Homework/Exams block as one
// section (see PortalSidebar's "Lessons" header above it) - students land
// on lesson content, homework, and exams from a single grouped area
// instead of three scattered top-level items. Bottom nav can't nest, so it
// just keeps these three adjacent instead.
const PORTAL_NAV_ITEMS = [
  { to: '/', label: 'home', shortLabel: 'homeShort', Icon: LayoutDashboard, end: true },
  { to: '/progress', label: 'myProgress', shortLabel: 'myProgressShort', Icon: TrendingUp },
  ...(VOCAB_LIBRARY_PREVIEW ? [{ to: '/vocab-library', label: 'vocabularyLibrary', shortLabel: 'vocabularyLibraryShort', Icon: BookOpen }] : []),
  { to: '/my-lessons', label: 'myLessonsFull', shortLabel: 'lessonsShort', Icon: Library, lessonsGroup: true },
  { to: '/my-homework', label: 'myHomeworkFull', shortLabel: 'homeworkShort', Icon: BookOpen, lessonsGroup: true },
  { to: '/my-exams', label: 'myExamsFull', shortLabel: 'examsShort', Icon: FileCheck2, lessonsGroup: true },
  ...(READING_PREVIEW ? [{ to: '/reading', label: 'readingFull', shortLabel: 'readingShort', Icon: BookOpenText }] : []),
  { to: '/online-tests', label: 'onlineTestsFull', shortLabel: 'onlineTestsShort', Icon: ClipboardList },
  { to: '/placement', label: 'placementFull', shortLabel: 'placementShort', Icon: ListChecks },
  { to: '/dictionary', label: 'dictionary', shortLabel: 'dictionaryShort', Icon: Languages },
  { to: '/games', label: 'gameCenterFull', shortLabel: 'gameCenterShort', Icon: Gamepad2 },
  // Avatar temporarily hidden (unfinished) - page, components, RPCs, tables
  // and assets kept intact for later restore. Uncomment to re-expose.
  // { to: '/avatar', label: 'avatar', shortLabel: 'avatarShort', Icon: Shirt },
  { to: '/pet-collection', label: 'petCollection', shortLabel: 'petCollectionShort', Icon: PawPrint },
  { to: '/my-certificates', label: 'achievements', shortLabel: 'achievementsShort', Icon: Award },
  { to: '/my-ranking', label: 'ranking', shortLabel: 'rankingsShort', Icon: Trophy },
  // AI Assistant temporarily hidden from student nav - page, client, and
  // backend kept intact for later restore. Uncomment to re-expose.
  // { to: '/ai-assistant', label: 'aiAssistant', shortLabel: 'aiAssistantShort', Icon: Sparkles },
  // { to: '/chat', label: 'messages', shortLabel: 'messagesShort', Icon: MessageSquare },
  { to: '/settings', label: 'settings', shortLabel: 'settingsShort', Icon: Settings },
];

// Same rule as Nav.jsx's useUnreadCount - kept as a local duplicate rather
// than a shared hook since these two nav components already don't share
// any code (see the header comment above).
function useUnreadCount() {
  const { profile } = useAuth();
  const { messages, messageReads } = useAcademy();
  const readIds = new Set(messageReads.filter((r) => r.profile_id === profile.id).map((r) => r.message_id));
  return messages.filter((m) => m.sender_id !== profile.id && !readIds.has(m.id)).length;
}

function UnreadBadge({ count, floating }) {
  if (!count) return null;
  return (
    <span
      className={
        floating
          ? 'absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-inactive px-1 text-[10px] font-bold text-white'
          : 'ml-auto flex h-5 min-w-[20px] items-center justify-center rounded-full bg-inactive px-1.5 text-[10px] font-bold text-white'
      }
    >
      {count > 9 ? '9+' : count}
    </span>
  );
}

export function PortalSidebar() {
  const { t } = useTranslation('nav');
  const unread = useUnreadCount();
  return (
    <aside className="sp-sidebar hidden h-screen w-64 flex-shrink-0 flex-col text-white md:flex">
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="sp-brand-mark">
          <img src="/icons/icon-192.png" alt="Dave English Academy" className="h-9 w-9 flex-shrink-0 rounded-lg object-contain" />
        </div>
        <div>
          <p className="font-display text-sm font-bold leading-tight tracking-tight">Dave</p>
          <p className="text-xs text-white/60">English Academy</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        {PORTAL_NAV_ITEMS.map(({ to, label, Icon, end, lessonsGroup }, i) => (
          <div key={to}>
            {lessonsGroup && !PORTAL_NAV_ITEMS[i - 1]?.lessonsGroup && (
              <p className="sp-nav-group">
                {t('lessons')}
              </p>
            )}
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                `sp-nav-item ${lessonsGroup ? 'grouped' : ''} ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={20} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
              <span className="min-w-0 truncate">{t(label)}</span>
              {to === '/chat' && <UnreadBadge count={unread} />}
            </NavLink>
          </div>
        ))}
      </nav>

      <div className="px-6 py-4 text-xs text-white/45">{t('studentPortal')}</div>
    </aside>
  );
}

const PRIMARY_BOTTOM_ITEMS = [
  { to: '/', label: 'home', shortLabel: 'homeShort', Icon: LayoutDashboard, end: true },
  { to: '/progress', label: 'myProgress', shortLabel: 'myProgressShort', Icon: TrendingUp },
  { to: '/my-lessons', label: 'myLessonsFull', shortLabel: 'lessonsShort', Icon: Library },
  { to: '/games', label: 'gameCenterFull', shortLabel: 'gameCenterShort', Icon: Gamepad2 },
];

const MORE_ITEMS = PORTAL_NAV_ITEMS.filter(
  (item) => !PRIMARY_BOTTOM_ITEMS.some((p) => p.to === item.to)
);

export function PortalBottomNav() {
  const { t } = useTranslation('nav');
  const unread = useUnreadCount();
  const [moreOpen, setMoreOpen] = React.useState(false);
  const moreRef = React.useRef(null);

  React.useEffect(() => {
    if (!moreOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMoreOpen(false); };
    const onClick = (e) => { if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick); };
  }, [moreOpen]);

  const moreActive = MORE_ITEMS.some((item) => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname;
    return path === item.to || (item.to !== '/' && path.startsWith(item.to));
  });

  return (
    <>
      <nav className="sp-bottom-nav fixed bottom-0 left-0 right-0 z-20 flex overflow-x-auto px-2 pb-[env(safe-area-inset-bottom)] md:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label={t('studentPortal')}>
        {PRIMARY_BOTTOM_ITEMS.map(({ to, shortLabel, Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `sp-bottom-nav-item relative flex min-w-[56px] flex-1 flex-col items-center justify-center gap-1 px-0.5 py-3 text-[11px] font-semibold leading-tight transition-colors ${
                isActive ? 'active' : ''
              }`
            }
          >
            <Icon size={20} strokeWidth={1.8} className="sp-nav-icon shrink-0" aria-hidden="true" />
            <span className="w-full truncate text-center leading-none">{t(shortLabel)}</span>
          </NavLink>
        ))}
        <button
          type="button"
          onClick={() => setMoreOpen((v) => !v)}
          aria-expanded={moreOpen}
          aria-haspopup="dialog"
          aria-label={t('more')}
          className={`sp-bottom-nav-item relative flex min-w-[56px] flex-1 flex-col items-center justify-center gap-1 px-0.5 py-3 text-[11px] font-semibold leading-tight transition-colors ${moreActive || moreOpen ? 'active' : ''}`}
        >
          <span className="relative flex h-5 w-5 shrink-0 items-center justify-center" aria-hidden="true">
            <span className={`absolute h-1 w-1 rounded-full bg-current transition-all ${moreOpen ? 'translate-y-0' : '-translate-y-1.5'}`} />
            <span className="absolute h-1 w-1 rounded-full bg-current" />
            <span className={`absolute h-1 w-1 rounded-full bg-current transition-all ${moreOpen ? 'translate-y-0' : 'translate-y-1.5'}`} />
          </span>
          <span className="w-full truncate text-center leading-none">{t('more', { defaultValue: 'More' })}</span>
          {unread > 0 && !moreOpen && <span className="absolute right-3 top-1.5 h-2 w-2 rounded-full bg-red-500" aria-hidden="true" />}
        </button>
      </nav>

      {moreOpen && (
        <div className="sp-more-backdrop fixed inset-0 z-30 flex items-end justify-center md:hidden" role="presentation">
          <div ref={moreRef} role="dialog" aria-modal="true" aria-label={t('more')} className="sp-more-sheet w-full max-h-[72vh] overflow-y-auto overscroll-contain rounded-t-[24px]">
            <div className="flex justify-center pt-3">
              <span className="h-1 w-10 rounded-full bg-ink/10" aria-hidden="true" />
            </div>
            <div className="px-5 pt-3 pb-1">
              <p className="text-sm font-bold text-ink">{t('more', { defaultValue: 'More' })}</p>
              <p className="text-xs text-ink/50 mt-0.5">{t('studentPortal')}</p>
            </div>
            <div className="grid grid-cols-3 gap-2.5 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:grid-cols-4 overflow-y-auto">
              {MORE_ITEMS.map(({ to, label, Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setMoreOpen(false)}
                  className={({ isActive }) =>
                    `sp-more-item flex flex-col items-center justify-center gap-2 px-2 py-3.5 text-center transition-colors ${isActive ? 'active' : ''}`
                  }
                >
                  <Icon size={20} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-semibold leading-tight">{t(label)}</span>
                  {to === '/chat' && unread > 0 && <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">{unread > 9 ? '9+' : unread}</span>}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
