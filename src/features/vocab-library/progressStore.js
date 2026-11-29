// progressStore.js — per-device persistence adapter (localStorage).
// Privacy: progress never leaves the device; nothing is shared between
// students or uploaded. Corrupt data resets to empty (fail-safe, never
// blocks studying). Dev-preview scope: production persistence arrives with
// the C1 migration + an authenticated RPC (integration-ready design).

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
