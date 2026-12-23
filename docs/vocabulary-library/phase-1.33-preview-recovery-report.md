# Phase 1.33 — Preview Deployment and Student Library Recovery

**Date:** 2026-11-29 · **Branch:** `feature/vocabulary-library-owner-review` @ `ef1ded5` (pushed to origin)
**Verdict:** **PASS** — the Vocabulary Library loads and works for an authenticated student on the deployed Preview.

---

## 1. What was outdated and why

- The student-facing Preview was built from `dc9d817`; commits `ac818cf`/`ef1ded5` existed only locally — **the branch had never been pushed to origin**, so no git-integration build ever picked up later phases.
- Phase 1.28/1.32 "bundle verified" checks matched the *lazy-chunk filename string* inside the entry JS (`VocabLibraryPage-*.js` appears in `index-*.js` as a dynamic-import path) **without ever fetching the chunk itself** — false-positive verification in both phases.

## 2. Root causes of the student-facing failure

| # | Cause | Evidence |
|---|---|---|
| 1 | **Missing `BookOpen` import** in `VocabLibraryPage.jsx` (present in both `dc9d817` and `ac818cf`). JSX compiles to a runtime reference; Vite builds pass, the 113 logic-only tests never render the component, so the browser threw `ReferenceError: BookOpen is not defined` the moment the home view rendered — blank/error page for every student. | Source diff; reproduced via headless browser before fix, clean after |
| 2 | **Preview env pointed at the PRODUCTION Supabase project** (`https://usqzcsoolkbuxyiiawmx.supabase.co` baked into the served bundle). Previews have always authenticated against production — unsafe, and staging-verification impossible. | Regex scan of the deployed entry chunk found only the production URL |
| 3 | Deployment/gate drift: CLI deploys during Phases 1.28–1.32 did not reliably carry `VITE_VOCAB_LIBRARY_PREVIEW=true`, so some previews shipped **without the feature at all**. | `p62l1deep` bundle had no library page; env re-created explicitly |

Secondary discovery while creating a staging test student: GoTrue (v2.199.0) 500s on password grant for **SQL-seeded** users whose nullable text columns (`confirmation_token`, `recovery_token`, `email_change`, `email_change_token_new`, `reauthentication_token`, `phone_change`, `phone_change_token`, `phone`) are NULL — its row-scan requires the empty-string defaults its own signup writes. Normalizing the test user fixed login (500 → 400 wrong-password → 200 correct-password). Real GoTrue-created students are unaffected.

## 3. Fixes applied

1. `src/features/vocab-library/VocabLibraryPage.jsx` — added `BookOpen` to the lucide-react import (commit `ef1ded5`).
2. **Vercel Preview env repointed to staging** (Preview scope ONLY; Production scope untouched):
   - `VITE_SUPABASE_URL` → `https://houmgtsywbxtgsccrkpi.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` → staging anon (publishable) key, retrieved via Management API
   - `VITE_VOCAB_LIBRARY_PREVIEW` → `true` (re-created explicitly)
3. Branch pushed to origin (`ef1ded5`) so git-integration previews build the fixed code.
4. New CLI preview deployed and chunk-verified **by fetching the actual lazy chunk** (the check previous phases got wrong).

## 4. Database changes

- **None to production.** Production was never written to (verified read-only comparisons only).
- Staging only: created throwaway test student `vocab-preview-test@example.com` (role `student`) via SQL; normalized its nullable fields to GoTrue-signup defaults; cleaned up two probe rows from transaction testing.

## 5. Tests

- Full suite: **113/113 pass** at `ef1ded5`.
- `vite build` with gate on: lazy chunk `VocabLibraryPage-DUSWK21-.js` (184 KB) generated and referenced by the entry chunk.
- Deployed-bundle checks: staging URL baked ✓ · production URL absent ✓ · library chunk reachable and contains all key UI strings ✓ · `/vocab-library` route + nav gate active ✓.

## 6. Student-level verification (real browser, headless Edge via CDP)

Authenticated staging student on the deployed Preview — **18/18 checks pass**:

| Check | Result |
|---|---|
| Login page renders / credentials fill / student login succeeds | PASS |
| Library home renders without error — **12 topic cards** | PASS |
| Study panel ("Start studying") present | PASS |
| **Full taxonomy sweep: 12 topics, 42 subtopics visited** | PASS |
| Topic view renders (e.g. "City & Places", 3 subtopics) | PASS |
| Entry list renders (14 cards) | PASS |
| Recall-first reveal: Uzbek hidden → shown after "Show meaning" | PASS |
| Translation + example display (EN example + UZ example visible) | PASS |
| English search ("water" → 4 results) | PASS |
| Uzbek search (uzbek substring → 4 results) | PASS |
| Session grading saves (3 words in localStorage) | PASS |
| Progress survives full page refresh | PASS |
| Review scheduling (3 words with future due dates; summary panel renders) | PASS |
| Dictionary V1 unaffected ("Lug'at" renders) | PASS |
| Zero uncaught exceptions during the entire journey | PASS |
| No failed requests (see flag below) | PASS |

Screenshots: `%TEMP%\opencode\cdp-artifacts\01…06*.png`.

## 7. Deployment

- **URL:** https://dave-english-academy-4xcdgqzi3-student-management-system2.vercel.app (Preview, Ready)
- **Commit:** `ef1ded5` (fix) on `feature/vocabulary-library-owner-review`, pushed to origin
- Staging test student for owner UAT: `vocab-preview-test@example.com` / password set during this phase (documented in chat) — **delete after UAT**.

## 8. Flags for the owner (not fixed — out of scope)

1. `functions/v1/self-claim-student` does not exist on staging → a CORS/fetch console error on every portal mount. Pre-existing, unrelated to the Vocabulary Library; deploy the edge function to staging or ignore.
2. The staging **service_role** JWT was printed to terminal output during key retrieval (Supabase CLI lists keys verbatim). It was never used or stored, but **rotating staging keys after UAT is recommended**.
3. Preview-scope env now points ALL branch previews at staging — intended per this phase's authorization; Production scope was verified untouched.

## Safety compliance

- Production Supabase: read-only comparisons only, zero writes ✓
- No production deployment ✓ (Production env scope and last Production deployment untouched)
- No student records copied ✓ · RLS untouched ✓ · no destructive operations ✓
- Test account + all probes confined to staging `houmgtsywbxtgsccrkpi` ✓
