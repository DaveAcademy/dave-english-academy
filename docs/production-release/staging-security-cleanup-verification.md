# Staging Security Cleanup — Verification Report

**Date:** 2026-12-02 · **Scope:** verify the owner-reported manual staging security actions
(`houmgtsywbxtgsccrkpi`) before production authorization. **Read-only.** No secrets printed.

## Verdict: PARTIAL — 1 blocker remains (staging JWT secret not rotated)

| # | Check | Status | Evidence |
|---|---|---|---|
| 1 | Staging JWT secret rotated | **FAIL — not rotated** | The staging legacy `anon`/`service_role` JWTs are byte-identical to the pre-rotation keys (anon JWT sig-hash `3a6d5f172abb`, unchanged since 2026-09-16) and still validate (HTTP 200 on staging REST). A JWT-secret rotation always re-issues these keys with a new signature. The leaked `service_role` JWT must therefore be presumed **still valid**. |
| 2 | Vercel Preview uses the replacement anon/publishable key | **PASS (with caveat)** | The deployed Preview (`au5j5l09x`, Ready) embeds the anon key that is byte-identical to the **current** staging anon JWT from the Management API — i.e. the Preview's key is current and functional. Caveat: since no rotation occurred (check 1), there is no "replacement" key; the Preview key is simply the unchanged current one. After a real rotation the Preview env + redeploy step becomes mandatory. |
| 3 | Preview connects exclusively to staging | **PASS** | Deployed JS bundle references `houmgtsywbxtgsccrkpi` only; production ref (`usqzcsoolkbuxyiiawmx`) absent from the bundle. |
| 4 | Authenticated student login | **PASS** | `exp200.level-a@example.com` password login succeeds on staging; full student journey re-verified earlier (14/14 regression). |
| 5 | Vocabulary Library loads and functions | **PASS** | 12 topics present in staging DB; UI validated (Phase 1.34: 19/19 browser checks incl. search, recall-first grading, progress persistence; Preview regression: section opens at `/vocab-library`). |
| 6 | Lessons 1–200 + PDFs accessible | **PASS** | Student sees 200/200 curriculum slots; `can_read_lesson_pdf` = true for all 103 teaching instances (0 denials); PDF downloads verified for L101/L150/L200 (`%PDF`, 200 OK). |
| 7 | `vocab-uat-*` account deleted | **PASS** | Admin user list: **0** accounts with the `vocab-uat-` prefix. |
| 8 | Owner staging access works | **NOT VERIFIED** | No owner-style (non-test) staging account found among staging users to verify remotely; the owner must confirm their own Preview login (password reset was the self-service path). |
| 9 | Production unchanged | **PASS** | Production curriculum = 100 rows (no 101-200), env untouched, no writes performed in this phase (read-only throughout). |

## Remaining blockers

1. **Staging JWT secret rotation is still outstanding** (check 1). Owner action:
   Supabase Dashboard → `houmgtsywbxtgsccrkpi` → Settings → API → JWT Settings →
   **Rotate JWT secret**. After rotation: update `VITE_SUPABASE_ANON_KEY` in the Vercel
   **Preview** scope and redeploy the Preview (the current preview embeds a JWT that
   rotation would invalidate).
2. If the owner believes rotation was already performed via a different flow (e.g. new API
   keys): the `sb_secret_` key replacement is **not remotely verifiable** (opaque keys, no
   metadata exposed by the Management API). Owner should confirm in the dashboard which
   keys exist and when they were created.

## Impact on the production release

- **None direct.** The leaked key is staging-scoped; production credentials, database, and
  environment are separate and untouched (check 9).
- The production rollout may proceed on owner authorization independently; item 1 stays on
  the staging-hygiene list until the dashboard rotation is performed.

## Evidence scripts (read-only, no secrets printed)

`verify-security-cleanup.cjs`, `bundle-jwt-check2.cjs`, `old-jwt-validity.cjs`,
`bundle-key-compare.cjs` (in `lesson-library/production-release/`).
