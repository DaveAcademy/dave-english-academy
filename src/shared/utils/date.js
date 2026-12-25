// date.js

import { MONTH_NAMES } from './format';

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

// Today's date in the academy's own timezone (Asia/Tashkent), not the
// browser's - matches week_bounds()/month_bounds() and the class_session
// leaderboard RPCs (migration 0139), which all resolve "today" server-side
// via `now() at time zone 'Asia/Tashkent'`. A teacher's device clock/locale
// must not decide which day a class session belongs to.
export function todayTashkentISO() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tashkent' }).format(new Date());
}

// Pure calendar-component arithmetic on a "YYYY-MM-DD" string via
// Date.UTC, deliberately never touching the browser's local timezone -
// unlike `new Date(iso)` + local getters, this can't shift the result by
// a day depending on where the browser is. Used for period navigation
// (recognition week/month prev/next): the result only needs to land
// somewhere inside the target period, since the server's week_bounds()/
// month_bounds() snap it to the real boundaries.
export function addDaysISO(iso, days) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

// The academy's fixed Tuesday/Thursday/Saturday class-day schedule for a
// given month, grouped by calendar week (Mon-Sun, keyed by that week's
// Monday) - pure calendar math via Date.UTC, same never-touch-the-
// browser's-local-timezone convention as addDaysISO/addMonthsISO above.
// There is no day-of-week concept anywhere in the schema (class_session
// just stores whatever date a session was opened for) - Rankings.jsx once
// inferred "which days are class days" from raw lesson_date history and
// retired that approach on 2026-08-15 because the assumed schedule turned
// out not to hold. This is deliberately the opposite: a pure generator of
// what the fixed schedule SHOULD be for a month, used only to drive the
// Manual Class Score Entry calendar view, never to infer or validate past
// data.
const CLASS_WEEKDAYS = [2, 4, 6]; // Date#getUTCDay(): Tue, Thu, Sat

export function getMonthlyClassSchedule(year, month) {
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const dates = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const dt = new Date(Date.UTC(year, month - 1, d));
    if (CLASS_WEEKDAYS.includes(dt.getUTCDay())) dates.push(dt.toISOString().slice(0, 10));
  }
  const mondayOf = (iso) => {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    dt.setUTCDate(dt.getUTCDate() - ((dt.getUTCDay() + 6) % 7));
    return dt.toISOString().slice(0, 10);
  };
  const weeks = new Map();
  for (const iso of dates) {
    const key = mondayOf(iso);
    if (!weeks.has(key)) weeks.set(key, []);
    weeks.get(key).push(iso);
  }
  return [...weeks.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([weekStart, days], i) => ({ weekStart, label: `Week ${i + 1}`, dates: days }));
}

export function addMonthsISO(iso, months) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1 + months, d)).toISOString().slice(0, 10);
}

/** Days from today until a given day-of-month next occurs.
 * 0 = due today, negative = already passed this month (overdue), positive = upcoming. */
export function daysUntilDue(deadlineDay) {
  const now = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const effectiveDeadline = Math.min(Number(deadlineDay) || 1, daysInMonth);
  return effectiveDeadline - now.getDate();
}

/** Time-of-day greeting, returned as a dashboard-namespace translation key
 * (greetingMorning/greetingAfternoon/greetingEvening) rather than literal
 * text, since this is a plain util with no access to `t()` - callers
 * translate it themselves. */
export function timeOfDayGreeting(date = new Date()) {
  const hour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tashkent', hour: 'numeric', hour12: false }).format(date));
  if (hour >= 6 && hour < 12) return 'greetingMorning';
  if (hour >= 12 && hour < 18) return 'greetingAfternoon';
  if (hour >= 18 && hour < 24) return 'greetingEvening';
  return 'greetingNight';
}

// Explicit Uzbek date formatting - this runtime's Intl support for the
// 'uz' locale is unreliable (observed producing malformed output like
// "M07 21, Tue" from toLocaleDateString('uz', ...), an unlocalized ICU
// pattern leaking through rather than real month/weekday names), so
// Uzbek dates are built from fixed name tables instead of depending on
// ICU locale data for 'uz' at all. English formatting is untouched -
// still real toLocaleDateString('en-US', ...) calls, same as before.
const UZ_WEEKDAYS = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
const UZ_WEEKDAYS_SHORT = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Juma', 'Shan'];
const UZ_MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];

function uzWeekday(date, short) {
  return (short ? UZ_WEEKDAYS_SHORT : UZ_WEEKDAYS)[date.getDay()];
}

function uzDayMonth(date) {
  return `${date.getDate()}-${UZ_MONTHS[date.getMonth()]}`;
}

export function formatFullDate(date = new Date(), locale = 'en-US') {
  if (locale === 'uz') return `${uzWeekday(date, false)}, ${uzDayMonth(date)}`;
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

/** Weekday name alone, full length ("Wednesday" / "Chorshanba") - for the
 * dashboard hero card, which shows weekday, date, and time as separate
 * pieces rather than one combined string. */
export function formatWeekdayName(date = new Date(), locale = 'en-US') {
  if (locale === 'uz') return uzWeekday(date, false);
  return date.toLocaleDateString('en-US', { weekday: 'long' });
}

/** Weekday + day-month, for list-style date labels (next lesson). `short`
 * controls weekday length only - Uzbek month names aren't abbreviated the
 * way English ones are, so there's no separate short-month form. */
export function formatWeekdayDate(date, locale = 'en-US', { short = false } = {}) {
  if (locale === 'uz') return `${uzWeekday(date, short)}, ${uzDayMonth(date)}`;
  return date.toLocaleDateString('en-US', { weekday: short ? 'short' : 'long', month: 'short', day: 'numeric' });
}

/** Full date + time, for the upcoming-lessons list timestamp. Uses 'en-GB'
 * only for the time digits (24-hour format) - a reliably-supported locale
 * for that purpose, not a dependency on 'uz' Intl support.
 * Accepts a Date or a timestamp string (e.g. Supabase timestamptz), so
 * callers don't have to pre-convert. Uses Asia/Tashkent calendar components
 * for Uzbek so the displayed day matches academy time. */
export function formatDateTime(date, locale = 'en-US') {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return '';
  if (locale === 'uz') {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Tashkent', year: 'numeric', month: 'numeric', day: 'numeric',
    }).formatToParts(d);
    const get = (type) => parts.find((p) => p.type === type)?.value;
    const day = Number(get('day'));
    const month = Number(get('month'));
    const y = Number(get('year'));
    const time = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Tashkent' });
    return `${day}-${UZ_MONTHS[month - 1]} ${y}, ${time}`;
  }
  return d.toLocaleString('en-US', { timeZone: 'Asia/Tashkent' });
}

/** Compact day-month only, no weekday - for list rows (point history,
 * recognition period ranges) where a full date reads as clutter. */
export function formatMonthDay(date, locale = 'en-US') {
  if (locale === 'uz') return uzDayMonth(date);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/** Month and year only - for monthly history table headers. */
export function formatMonthYear(date, locale = 'en-US') {
  if (locale === 'uz') return `${UZ_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

/** Day-month-year spellout for the dashboard hero card ("30 July 2026" /
 * "30-iyul 2026") - distinct from formatFullDate (weekday + month/day, no
 * year) which serves a different label elsewhere. Uses 'en-GB' for English
 * deliberately: 'en-US' ignores the day/month/year option order and always
 * renders "July 30, 2026" - 'en-GB' is what reliably gives day-first with
 * no comma. Uzbek reuses the same uzDayMonth table as the rest of this
 * file rather than depending on ICU 'uz' support (see header comment). */
export function formatFullDateNumeric(date = new Date(), locale = 'en-US') {
  if (locale === 'uz') return `${uzDayMonth(date)} ${date.getFullYear()}`;
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

/** "14 October 2026" / "14-oktyabr 2026" - same output shape as
 * formatFullDateNumeric, but for date-ONLY values (billing/due dates,
 * "paid until") where the input is a "YYYY-MM-DD" string, not a moment in
 * time. Built directly from the string's own components - deliberately
 * never `new Date(iso)` + local getters, which can silently shift a
 * date-only value by a day depending on the browser's timezone (same
 * reasoning as addDaysISO/addMonthsISO above). Use this, not
 * formatFullDateNumeric, for anything payment/billing-date related. */
export function formatDateOnly(iso, locale = 'en-US') {
  if (!iso) return '';
  let datePart = String(iso);
  // Timestamps (e.g. Supabase timestamptz) arrive as full ISO strings with a
  // "T" separator. Resolve their calendar date in the academy's timezone
  // rather than feeding the whole string into the date-only split below
  // (which produced "NaN <month>").
  if (datePart.includes('T')) {
    const d = new Date(datePart);
    if (Number.isNaN(d.getTime())) return '';
    datePart = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tashkent' }).format(d);
  } else {
    datePart = datePart.slice(0, 10);
  }
  const [y, m, d] = datePart.split('-').map(Number);
  if (!y || !m || !d) return '';
  if (locale === 'uz') return `${d}-${UZ_MONTHS[m - 1]} ${y}`;
  return `${d} ${MONTH_NAMES[m - 1]} ${y}`;
}

/** Clock time for the dashboard hero card. English: zero-padded 12-hour
 * ("09:45 AM") - toLocaleTimeString's hour12 output isn't reliably
 * zero-padded across engines, so this pads by hand. Uzbek: 24-hour
 * ("09:45"), matching the 24-hour convention formatDateTime already uses
 * for Uzbek elsewhere in this file - no AM/PM concept to translate. */
export function formatClockTime(date = new Date(), locale = 'en-US') {
  const minutes = String(date.getMinutes()).padStart(2, '0');
  if (locale === 'uz') return `${String(date.getHours()).padStart(2, '0')}:${minutes}`;
  const period = date.getHours() >= 12 ? 'PM' : 'AM';
  const hours = date.getHours() % 12 || 12;
  return `${String(hours).padStart(2, '0')}:${minutes} ${period}`;
}

/** { year, month } for the current month and the one directly before it. */
export function currentAndPreviousMonth(date = new Date()) {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const prev = new Date(y, date.getMonth() - 1, 1);
  return {
    current: { year: y, month: m },
    previous: { year: prev.getFullYear(), month: prev.getMonth() + 1 },
  };
}

/** Trend descriptor from two comparable numeric rates/values (e.g. this month's
 * attendance rate vs last month's). `unit` is appended after the number, e.g. '%' or 'pt'. */
export function trendFrom(current, previous, unit = 'pt') {
  if (current == null || previous == null) return null;
  const delta = Math.round((current - previous) * 10) / 10;
  if (delta === 0) return { direction: 'flat', key: 'trendNoChange', values: {} };
  const direction = delta > 0 ? 'up' : 'down';
  return { direction, key: 'trendVsLastMonth', values: { delta: Math.abs(delta), unit } };
}
