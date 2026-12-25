// i18n/index.js
// Locale JSON lives under src/locales/ (translator-facing, no code) and is
// imported as ES modules rather than fetched at runtime - Vite bundles
// them straight into the JS chunks, so both languages stay available
// offline through the app's existing PWA cache with no vite.config.js
// changes needed.

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enCommon from '../locales/en/common.json';
import uzCommon from '../locales/uz/common.json';
import enAuth from '../locales/en/auth.json';
import uzAuth from '../locales/uz/auth.json';
import enNav from '../locales/en/nav.json';
import uzNav from '../locales/uz/nav.json';
import enDashboard from '../locales/en/dashboard.json';
import uzDashboard from '../locales/uz/dashboard.json';
import enStudents from '../locales/en/students.json';
import uzStudents from '../locales/uz/students.json';
import enAttendance from '../locales/en/attendance.json';
import uzAttendance from '../locales/uz/attendance.json';
import enHomework from '../locales/en/homework.json';
import uzHomework from '../locales/uz/homework.json';
import enExams from '../locales/en/exams.json';
import uzExams from '../locales/uz/exams.json';
import enPortal from '../locales/en/portal.json';
import uzPortal from '../locales/uz/portal.json';
import enSettings from '../locales/en/settings.json';
import uzSettings from '../locales/uz/settings.json';
import enChat from '../locales/en/chat.json';
import uzChat from '../locales/uz/chat.json';
import enLessons from '../locales/en/lessons.json';
import uzLessons from '../locales/uz/lessons.json';
import enGame from '../locales/en/game.json';
import uzGame from '../locales/uz/game.json';
import enDictionary from '../locales/en/dictionary.json';
import uzDictionary from '../locales/uz/dictionary.json';
import enGroups from '../locales/en/groups.json';
import uzGroups from '../locales/uz/groups.json';
import enPayments from '../locales/en/payments.json';
import uzPayments from '../locales/uz/payments.json';
import enOnlineTest from '../locales/en/onlineTest.json';
import uzOnlineTest from '../locales/uz/onlineTest.json';
import enReading from '../locales/en/reading.json';
import uzReading from '../locales/uz/reading.json';
import enPlacement from '../locales/en/placement.json';
import uzPlacement from '../locales/uz/placement.json';
import enRankings from '../locales/en/rankings.json';
import uzRankings from '../locales/uz/rankings.json';
import { supabase } from '../lib/supabaseClient';

const LANGUAGE_KEY = 'dave-academy-language';
const SUPPORTED_LANGUAGES = ['uz', 'en'];
let activeUserId = null;
const storedLanguage = localStorage.getItem(LANGUAGE_KEY);
const initialLanguage = SUPPORTED_LANGUAGES.includes(storedLanguage) ? storedLanguage : 'uz';

// Uzbek is the default interface language for first-time visitors (all roles).
// An explicit saved choice is always respected across sessions/reloads.
let currentRole = null;

function applyLanguage(lang) {
  localStorage.setItem(LANGUAGE_KEY, lang);
  i18n.changeLanguage(lang);
  document.documentElement.lang = lang === 'uz' ? 'uz' : 'en';
}

i18n.use(initReactI18next).init({
  resources: {
    en: {
      common: enCommon,
      auth: enAuth,
      nav: enNav,
      dashboard: enDashboard,
      students: enStudents,
      attendance: enAttendance,
      homework: enHomework,
      exams: enExams,
      portal: enPortal,
      settings: enSettings,
      chat: enChat,
      lessons: enLessons,
      game: enGame,
      dictionary: enDictionary,
      groups: enGroups,
      payments: enPayments,
      onlineTest: enOnlineTest,
      reading: enReading,
      placement: enPlacement,
      rankings: enRankings,
    },
    uz: {
      common: uzCommon,
      auth: uzAuth,
      nav: uzNav,
      dashboard: uzDashboard,
      students: uzStudents,
      attendance: uzAttendance,
      homework: uzHomework,
      exams: uzExams,
      portal: uzPortal,
      settings: uzSettings,
      chat: uzChat,
      lessons: uzLessons,
      game: uzGame,
      dictionary: uzDictionary,
      groups: uzGroups,
      payments: uzPayments,
      onlineTest: uzOnlineTest,
      reading: uzReading,
      placement: uzPlacement,
      rankings: uzRankings,
    },
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  defaultNS: 'common',
  interpolation: { escapeValue: false },
});

// The one place that changes the active language. Uzbek is the default for all
// roles; English remains available via the language switcher. Explicit choices
// are persisted locally and, when signed in, to the user's profile so the
// preference follows the account across devices.
// Keep <html lang> in sync even when i18next was initialised from localStorage
// (a full reload resets the document element to the static markup default).
function syncDocumentLanguage(lang) {
  document.documentElement.lang = lang === 'en' ? 'en' : 'uz';
}

if (typeof document !== 'undefined') syncDocumentLanguage(i18n.language);

export function setLanguage(lang) {
  const safe = SUPPORTED_LANGUAGES.includes(lang) ? lang : 'uz';
  applyLanguage(safe);
  if (!activeUserId) return Promise.resolve({ persisted: false });
  return Promise.resolve(
    supabase
      .from('profiles')
      .update({ language: safe })
      .eq('id', activeUserId)
      .then(({ error }) => {
        if (error) {
          console.warn('setLanguage: account save failed, kept local language only.', error.message);
          return { persisted: false, error };
        }
        return { persisted: true };
      })
      .catch((error) => {
        console.warn('setLanguage: account save failed, kept local language only.', error?.message || error);
        return { persisted: false, error };
      }),
  );
}

// Apply the signed-in account's saved language (profiles.language). A NULL
// value means the account has no preference yet - keep the existing local /
// default behaviour untouched. Called from AppShell whenever the profile is
// available so a choice made on one device applies on every device.
export function syncLanguageForUser(profile) {
  activeUserId = profile?.id ?? null;
  const saved = profile?.language;
  if (SUPPORTED_LANGUAGES.includes(saved)) {
    if (i18n.language !== saved) applyLanguage(saved);
    else syncDocumentLanguage(saved);
  }
}

export function clearLanguageUser(userId) {
  if (!userId || activeUserId === userId) activeUserId = null;
}

// Pre-auth login screen default: first-time visitors (nothing ever saved)
// see Uzbek immediately. Never overrides an explicit past choice, and
// post-login role pinning is unchanged.
export function applyLoginDefaultLanguage() {
  if (localStorage.getItem(LANGUAGE_KEY) == null) applyLanguage('uz');
}

// Call whenever the authenticated role becomes known or changes (App.jsx,
// on every role value including null/logout). Respects any explicit saved
// preference; defaults first-time visitors (no saved value) to Uzbek.
export function syncLanguageForRole(role) {
  currentRole = role;
  if (localStorage.getItem(LANGUAGE_KEY) == null) {
    applyLanguage('uz');
  }
}

export default i18n;
