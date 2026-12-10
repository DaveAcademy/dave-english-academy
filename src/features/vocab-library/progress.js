// progress.js — Phase 1.15 learning-state model + review scheduler.
//
// PURE logic (no storage, no React) so node tests exercise every rule.
// Design goals (Workstreams E/F/G):
// - Transparent: intervals and state transitions are stated here, in order,
//   with no hidden multipliers.
// - Evidence-based: states move only on student self-graded recall.
// - Honest: one correct answer NEVER marks a word mastered.
// - Forgiving: overdue words simply stay due; missed sessions never punish.
// - Privacy: storage is per-device (localStorage) — see progressStore below.

export const STATES = { NEW: 'new', LEARNING: 'learning', REVIEW: 'review', MASTERED: 'mastered', LAPSED: 'lapsed' };

// Review intervals (days) indexed by consecutive-correct streak.
// Streak 0 = just (re)learned → due immediately in the same session.
export const INTERVALS_DAYS = [0, 1, 3, 7, 14, 30];
export const MASTER_STREAK = 4; // 4 consecutive correct recalls → mastered (never after one)

const DAY_MS = 86400000;
const today = (now) => new Date(now).toISOString().slice(0, 10);

// Create the initial progress record for a brand-new word.
export function newRecord(now = Date.now()) {
  return { state: STATES.NEW, streak: 0, lapses: 0, due: today(now), last: today(now) };
}

// Apply one self-graded recall result.
// grade: 'correct' | 'wrong'   now: epoch ms
// Returns the UPDATED record (pure — caller persists).
export function grade(record, grade, now = Date.now()) {
  const r = { ...record, last: today(now) };
  if (grade === 'correct') {
    r.streak = (r.streak || 0) + 1;
    if (r.state === STATES.LAPSED) r.state = STATES.LEARNING; // recovered
    if (r.state === STATES.NEW) r.state = STATES.LEARNING;
    if (r.state === STATES.LEARNING && r.streak >= 2) r.state = STATES.REVIEW;
    if (r.state === STATES.REVIEW && r.streak >= MASTER_STREAK) r.state = STATES.MASTERED;
    if (r.state === STATES.MASTERED) r.streak = Math.max(r.streak, MASTER_STREAK); // stays mastered
    const idx = Math.min(r.streak, INTERVALS_DAYS.length - 1);
    r.due = today(now + INTERVALS_DAYS[idx] * DAY_MS);
  } else {
    // wrong: forgotten → due again immediately (same session), streak reset
    r.state = r.state === STATES.NEW ? STATES.NEW : STATES.LAPSED;
    r.streak = 0;
    r.lapses = (r.lapses || 0) + 1;
    r.due = today(now);
  }
  return r;
}

// Is a word due for study right now? (overdue included — never punished)
export function isDue(record, now = Date.now()) {
  if (!record) return false;
  if (record.state === STATES.MASTERED) return false;
  if (record.state === STATES.NEW) return false; // new words enter via the session queue, not due-ness
  return record.due <= today(now);
}

// Session queue builder: due reviews first (most overdue first), then new
// words in the library's learning order, capped at `limit`. Reviews are
// capped at 70% so new vocabulary keeps entering every session; leftover
// slots go to overflow reviews only when no new words remain.
// entries: [{ id, learningOrder }]; records: { [id]: record }
export function buildSessionQueue(entries, records, limit = 10, now = Date.now()) {
  const due = [];
  const fresh = [];
  for (const e of entries) {
    const rec = records[e.id];
    if (rec && isDue(rec, now)) due.push({ id: e.id, learningOrder: e.learningOrder, due: rec.due });
    else if (!rec) fresh.push({ id: e.id, learningOrder: e.learningOrder });
  }
  due.sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : a.learningOrder - b.learningOrder));
  fresh.sort((a, b) => a.learningOrder - b.learningOrder);

  const reviewSlots = Math.min(due.length, Math.ceil(limit * 0.7));
  const newSlots = Math.min(fresh.length, limit - reviewSlots);
  const overflowSlots = limit - reviewSlots - newSlots; // only if new words ran out

  const queue = [];
  for (const d of due.slice(0, reviewSlots)) queue.push({ id: d.id, kind: 'review' });
  for (const f of fresh.slice(0, newSlots)) queue.push({ id: f.id, kind: 'new' });
  for (const d of due.slice(reviewSlots, reviewSlots + overflowSlots)) queue.push({ id: d.id, kind: 'review' });
  return queue.map((q) => ({ ...q, entry: entries.find((e) => e.id === q.id) }));
}

// Progress summary for the UI (honest counts only).
export function summarize(records) {
  const counts = { new: 0, learning: 0, review: 0, mastered: 0, lapsed: 0 };
  let due = 0;
  for (const rec of Object.values(records || {})) {
    if (counts[rec.state] !== undefined) counts[rec.state]++;
    if (isDue(rec)) due++;
  }
  return { ...counts, due, studied: Object.keys(records || {}).length };
}

// Session retry: when a student fails a card, re-queue it ONCE at the end of
// the current session (standard flashcard re-testing) unless it is already
// queued as a retry — no infinite loops, no duplicate cards.
export function appendRetry(queue, failedId) {
  if (queue.some((q) => q.id === failedId && q.kind === 'retry')) return queue;
  const entry = queue.find((q) => q.id === failedId)?.entry ?? null;
  return [...queue, { id: failedId, kind: 'retry', entry }];
}

// Merge local (device cache) and remote (database) progress records.
// Newest `last` study date wins per word; on an exact date tie the higher
// streak wins (two devices studied the same word the same day — take the
// stronger recall). Pure so node tests exercise every rule.
export function mergeProgress(local = {}, remote = {}) {
  const out = { ...remote };
  for (const [id, rec] of Object.entries(local)) {
    const r = out[id];
    if (!r) { out[id] = rec; continue; }
    const lLast = rec.last || '';
    const rLast = r.last || '';
    if (lLast > rLast) out[id] = rec;
    else if (lLast === rLast && (rec.streak || 0) > (r.streak || 0)) out[id] = rec;
  }
  return out;
}
