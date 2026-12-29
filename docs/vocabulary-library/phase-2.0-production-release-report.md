# Phase 2.0 — Vocabulary Library Production Release (Completion Report)

**Date:** 2026-12-07 · **Prod branch:** `release/dashboard-redesign` @ `30109fe` (pushed) · **Live deployment:** `dpl_C2NHi3sh2zbGcidGWf39oYvaLP1g` (`i0e3js6m3`)

**Verdict: COMPLETE** — deployed to Production and verified live with an authenticated student (desktop + mobile), including durable cross-device progress, RLS isolation, and an untouched Dictionary V1.

---

## 1. Implementation summary

- **Durable per-student progress** (the one real functional gap): new `vocabulary_progress` table (staging + production) with owner-only RLS; `progressStore.js` reworked to hydrate from the database, merge with the device cache (newest-study-date wins, same-day tie → higher streak), and upsert on every grade. Offline work catches up on next hydration; DB failures degrade gracefully to the device cache. `mergeProgress` added to the pure model (fully unit-tested).
- **Production data foundation**: C1 (topics/links tables, cefr/verification/related_words columns, RLS, trigger) applied; the approved 565-entry dataset reconciled (215 updates by approved production `entry_id` + 2 headword merges + 348 inserts with CEFR→difficulty mapping); 565 topic links (C4) generated for BOTH environments.
- **Staging repairs**: the Phase 1.26 PowerShell Unicode corruption (`ʻ`→`?`) — 285 rows repaired from clean content.json; 31 non-approved rows wrongly marked by the Phase 1.26 import reverted to pre-import state; 32 approved rows missing cefr marked; 1 stale duplicate (`neighbour`, id 615, unapproved import artifact) removed. Staging now: 744 entries, 565 approved, 565 links.
- **Root cause of every historical text corruption** identified and fixed in the toolchain: PowerShell 5.1 `Invoke-RestMethod` encodes string bodies as Latin-1 (`ʻ`→`?` in transit). All database writes now go through a UTF-8-safe Node applier (`apply-sql.js`).
- **Transport-level root cause of the Phase 1.26 corruption** is documented; all import artifacts were regenerated from content.json (the clean authority) with per-row rollback files.

## 2. Production dataset

| Metric | Value |
|---|---|
| Vocabulary entries (total) | 744 (396 pre-existing + 348 new + 0 deleted) |
| Owner-approved entries (cefr + verified) | **565** |
| Active topics | **12** (2 unused draft topics deactivated, not deleted) |
| Entry↔topic links | **565** (zero orphans either direction) |
| Duplicate headwords | 0 |

## 3. Database changes and migration results

| Migration | Staging | Production |
|---|---|---|
| `20261126000001_vocab_library_c1_topics_and_links.sql` (pre-existing, idempotent) | applied (earlier phase) | **applied this phase** |
| `20261201000001_vocab_progress_table.sql` (new) | applied | applied |
| `20261201000002_vocab_topics_deactivate_unused.sql` (new) | applied | applied |
| C2/C3 import (`phase-2.0-production-c2c3-import.sql`) | n/a (earlier phase) | applied |
| C4 links (`phase-2.0-c4-topic-links.sql`) | applied | applied |

All migrations additive/idempotent; rollback files generated from pre-import snapshots (`phase-2.0-production-rollback.sql`, `phase-2.0-staging-rollback.sql`) — 217 production rows + 567 staging rows restorable; C3 rows identifiable by pre-import id list. Production Dictionary V1 rows outside the approved 565 are untouched.

## 4. Student progress persistence

- Database-backed (`vocabulary_progress`), per-student, survives refresh, logout, browser wipe, and device change — **verified live on production**: 4 words graded → logout → localStorage+sessionStorage wiped → re-login → 4 words restored from the database; a second fresh-profile session restored 8 words.
- Fixed en route: upserts originally omitted `user_id` → RLS `with check` rejected every write silently. Now every write includes the authenticated uid; reads are scoped by uid.
- Intervals verified in the pure model and by tests: 0/1/3/7/14/30 days; 70% review cap; retry-once dedupe; overdue-never-punished; mastered at 4-streak; UTC date boundaries.

## 5. Security and RLS verification

- `vocabulary_progress`: 4 RLS policies (select/insert/update/delete), each `auth.uid() = user_id`; no anon policy. **DB-level isolation probes executed on BOTH environments** (rollback transactions, real user ids): own-row insert allowed; cross-student insert blocked (`insufficient_privilege`); other student sees 0 rows.
- Live production bundle: exactly one JWT (publishable anon key), production Supabase URL, staging URL absent, no service-role/secret keys (the `sb_secret` string is supabase-js's key-format check, not a value).
- No RLS weakened; no legacy keys re-enabled; no new dependencies.

## 6. Automated tests

**117/117 pass** (added: merge semantics ×4, DB hydration/offline fallback/push ×3 with a mock client). Production build verified locally and live.

## 7. Student & administrator testing

- **Live production, desktop (CDP, real student): 15/16** — login, grading, durable progress restore, 12 topics, 42 subtopics (swept), entry detail, recall-first reveal + Uzbek, EN+UZ search, Dictionary V1, zero runtime exceptions. The one FAIL is a test-expectation artifact: words graded today have *future* due dates, so nothing is "ready for review" (correct spaced-repetition behavior; due-today path covered by unit tests).
- **Live production, mobile (390×844, touch): 6/6** — no horizontal overflow on any screen, tap-reveal works.
- Staging UAT student journey: 19/19 (Phase 1.34) + DB-progress journey 15/16 (same artifact).
- Administrator experience: approved design has no vocab-management UI (content is code/data-driven); admins retain normal portal access; progress is private by design. No new admin tooling added per the mission's scope rule.

## 8. Deployment

- **URL:** https://dave-english-academy.vercel.app
- **Deployment id:** `dpl_C2NHi3sh2zbGcidGWf39oYvaLP1g` (`i0e3js6m3`), target=production, Ready
- Built by the house script from a clean worktree of `origin/release/dashboard-redesign` @ `30109fe`; gate `VITE_VOCAB_LIBRARY_PREVIEW=true` set in Production scope only; commit `30109fe` pushed before deploy.

## 9. Live verification results

See §7 — verified against the live site with a real browser, authenticated student, mobile + desktop, including durable-progress and isolation probes. Temporary production verification student was deleted after testing (progress rows cascade-removed; table back to 0 rows).

## 10. Dictionary V1

Untouched and functional (live check passed). Its 396 original rows preserved; only the 215 approved-correction rows received owner-approved `cefr/verification/uzbek/example_uzbek` values (headword-guarded, per-row rollback recorded). Dictionary V1's RPCs (3/3) present in production.

## 11. Known limitations

1. Progress sync is online-per-grade with offline catch-up at hydration; a student fully offline across two devices could hit a same-day merge tie (resolved to higher streak by design).
2. The staging `service_role` JWT (leaked during Phase 1.33 diagnostics) remains unrotated — **dashboard-only action for the owner** (Settings → API → Rotate JWT secret), then update `VITE_SUPABASE_ANON_KEY` in Preview scope + redeploy previews. Production keys were never exposed.
3. `self-claim-student` edge function still absent on staging (pre-existing console noise, unrelated).
4. Progress deletion UI ("reset my progress") is not part of the approved design; `clearProgressEverywhere` exists in the store if ever needed.
