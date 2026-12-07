// progressStore.js — per-student persistence with secure database storage.
//
// Storage layers:
// 1. localStorage  — instant cache + offline fallback (per device).
// 2. vocabulary_progress table — durable per-student storage, protected by
//    RLS (each student can only ever touch their own rows).
//
// On hydration the two layers are merged with newest-study-date-wins
// (see mergeProgress in progress.js) so a student can switch devices and
// keep their progress, and offline work is caught up to the database.

import { mergeProgress } from './progress.js';

const KEY = 'vocab-library-progress-v1';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    // Shape check: drop malformed rows (fail-safe per entry).
    const out = {};
    for (const [id, rec] of Object.entries(parsed)) {
      if (rec && typeof rec === 'object' && rec.state && typeof rec.streak === 'number' && typeof rec.due === 'string') out[id] = rec;
    }
    return out;
  } catch { return {}; }
}

export function saveProgress(records) {
  try { localStorage.setItem(KEY, JSON.stringify(records)); return true; } catch { return false; } // quota/private-mode: study continues in-memory
}

export function clearProgress() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}

// Load the student's durable progress from the database, merge with the
// device cache, cache the merged result, and push any locally-newer rows
// back (offline catch-up). Falls back to the local cache on any failure —
// studying must never be blocked by storage problems.
export async function hydrateProgress(supabase) {
  const local = loadProgress();
  if (!supabase) return local;
  try {
    const uid = await currentUserId(supabase);
    if (!uid) return local; // not signed in: device cache only
    const { data, error } = await supabase
      .from('vocabulary_progress')
      .select('entry_id,state,streak,lapses,due,last')
      .eq('user_id', uid);
    if (error) throw error;
    const remote = {};
    for (const row of data || []) {
      if (row && row.entry_id && row.state && typeof row.due === 'string') {
        remote[row.entry_id] = { state: row.state, streak: row.streak ?? 0, lapses: row.lapses ?? 0, due: row.due, last: row.last };
      }
    }
    const merged = mergeProgress(local, remote);
    saveProgress(merged);
    const toPush = Object.entries(merged)
      .filter(([id, rec]) => {
        const r = remote[id];
        return !r || rec.last > r.last || (rec.last === r.last && rec.streak > r.streak);
      })
      .map(([id, rec]) => ({ user_id: uid, entry_id: id, state: rec.state, streak: rec.streak, lapses: rec.lapses ?? 0, due: rec.due, last: rec.last }));
    if (toPush.length > 0) {
      const { error: upsertError } = await supabase.from('vocabulary_progress').upsert(toPush);
      if (upsertError) throw upsertError;
    }
    return merged;
  } catch {
    return local; // DB unreachable: device cache keeps working
  }
}

// Upsert a single graded word to the database (fire-and-forget safe).
export function pushProgress(supabase, entryId, record) {
  if (!supabase || !entryId || !record) return;
  (async () => {
    const uid = await currentUserId(supabase);
    if (!uid) return; // anonymous: device cache only
    const row = { user_id: uid, entry_id: entryId, state: record.state, streak: record.streak, lapses: record.lapses ?? 0, due: record.due, last: record.last };
    const { error } = await supabase.from('vocabulary_progress').upsert(row);
    if (error) { /* device cache still holds the record */ }
  })().catch(() => { /* offline: caught up on next hydrate */ });
}

async function currentUserId(supabase) {
  try {
    const { data } = await supabase.auth.getUser();
    return data?.user?.id ?? null;
  } catch { return null; }
}

// Remove the word from both layers (device + database).
export async function clearProgressEverywhere(supabase) {
  clearProgress();
  if (!supabase) return;
  try {
    const uid = await currentUserId(supabase);
    if (!uid) return;
    await supabase.from('vocabulary_progress').delete().eq('user_id', uid);
  } catch { /* ignore */ }
}
