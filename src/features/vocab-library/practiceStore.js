// practiceStore.js — Phase 4.0 Stage 2: per-mode ACTIVE-practice persistence.
//
// Two layers (same proven pattern as progressStore):
// 1. localStorage  — instant device cache + offline fallback.
// 2. vocabulary_practice table — durable per-student storage, RLS-locked to
//    own rows. Counter semantics: the CLIENT computes absolute counters
//    (attempts+1, correct(+1), streak) and upserts the full row; the
//    `correct <= attempts` CHECK guards malformed writes server-side.
//
// Cache shape: flat keys `"<entryId>::<mode>"` → { attempts, correct,
// streak, last }. mergePracticeRecords merges by newest `last` (tie →
// higher correct), mirroring mergeProgress.
//
// Storage NEVER blocks practice: every failure falls back to the device
// cache and is caught up on the next hydration.


const KEY = 'vocab-practice-v1';

// ---------- device cache ----------
export function loadPracticeCache() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out = {};
    for (const [k, rec] of Object.entries(parsed)) {
      if (rec && typeof rec === 'object' && typeof rec.attempts === 'number' &&
          typeof rec.correct === 'number' && typeof rec.last === 'string') out[k] = rec;
    }
    return out;
  } catch { return {}; }
}
export function savePracticeCache(records) {
  try { localStorage.setItem(KEY, JSON.stringify(records)); return true; } catch { return false; }
}
export function clearPracticeCache() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}

// ---------- merged record for one exercise result ----------
export function nextPracticeRecord(base, passed, now = Date.now()) {
  const b = base || { attempts: 0, correct: 0, streak: 0, last: '' };
  const last = new Date(now).toISOString().slice(0, 10);
  return {
    attempts: (b.attempts || 0) + 1,
    correct: (b.correct || 0) + (passed ? 1 : 0),
    streak: passed ? (b.streak || 0) + 1 : 0,
    last,
  };
}
export function practiceKey(entryId, mode) { return `${entryId}::${mode}`; }

// ---------- hydration: DB + cache → merged, catch-up push ----------
async function currentUserId(supabase) {
  try {
    const { data } = await supabase.auth.getUser();
    return data?.user?.id ?? null;
  } catch { return null; }
}

export async function hydratePractice(supabase) {
  const local = loadPracticeCache();
  if (!supabase) return local;
  try {
    const uid = await currentUserId(supabase);
    if (!uid) return local; // anonymous: device cache only
    const { data, error } = await supabase
      .from('vocabulary_practice')
      .select('entry_id,mode,attempts,correct,streak,last')
      .eq('user_id', uid);
    if (error) throw error;
    const remote = {};
    for (const row of data || []) {
      if (row && row.entry_id && row.mode && typeof row.last === 'string') {
        remote[practiceKey(row.entry_id, row.mode)] = {
          attempts: row.attempts ?? 0, correct: row.correct ?? 0,
          streak: row.streak ?? 0, last: row.last,
        };
      }
    }
    const merged = mergePracticeRecords(local, remote);
    savePracticeCache(merged);
    const toPush = Object.entries(merged)
      .filter(([k, rec]) => {
        const r = remote[k];
        return !r || rec.last > r.last || (rec.last === r.last && rec.correct > r.correct);
      })
      .map(([k, rec]) => {
        const [entryId, mode] = k.split('::');
        return { user_id: uid, entry_id: entryId, mode, attempts: rec.attempts, correct: rec.correct, streak: rec.streak, last: rec.last };
      });
    if (toPush.length > 0) {
      const { error: upsertError } = await supabase.from('vocabulary_practice').upsert(toPush);
      if (upsertError) throw upsertError;
    }
    return merged;
  } catch {
    return local; // DB unreachable: device cache keeps working
  }
}

// ---------- record one result (compute counters + persist both layers) ----------
// Returns { record, persisted } — persisted=false means the device cache
// holds the record and the DB write failed (honest, never claims success).
export async function recordPractice(supabase, entryId, mode, passed, now = Date.now()) {
  const cache = loadPracticeCache();
  const key = practiceKey(entryId, mode);
  const record = nextPracticeRecord(cache[key], passed, now);
  const next = { ...cache, [key]: record };
  savePracticeCache(next);
  let persisted = false;
  if (supabase) {
    try {
      const uid = await currentUserId(supabase);
      if (uid) {
        const { error } = await supabase.from('vocabulary_practice').upsert({
          user_id: uid, entry_id: entryId, mode,
          attempts: record.attempts, correct: record.correct,
          streak: record.streak, last: record.last,
        });
        persisted = !error;
      }
    } catch { /* offline: caught up on next hydrate */ }
  }
  return { record, persisted };
}

// ---------- clear (device + database) ----------
export async function clearPracticeEverywhere(supabase) {
  clearPracticeCache();
  if (!supabase) return;
  try {
    const uid = await currentUserId(supabase);
    if (!uid) return;
    await supabase.from('vocabulary_practice').delete().neq('entry_id', '');
  } catch { /* ignore */ }
}

// ---------- merge (practice-specific: newest `last` wins, tie → higher correct) ----------
// Deliberately NOT mergeProgress: the recall SRS ties on streak (its own
// semantics); practice competence ties on correct answers. Existing SRS
// logic is untouched.
export function mergePracticeRecords(local = {}, remote = {}) {
  const out = { ...remote };
  for (const [k, rec] of Object.entries(local)) {
    const r = out[k];
    if (!r) { out[k] = rec; continue; }
    const lLast = rec.last || '';
    const rLast = r.last || '';
    if (lLast > rLast) out[k] = rec;
    else if (lLast === rLast && (rec.correct || 0) > (r.correct || 0)) out[k] = rec;
  }
  return out;
}
