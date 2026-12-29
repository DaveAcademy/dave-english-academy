# Authentication & Security Report

**Scope:** production authentication must remain unchanged; staging key exposure
investigated; Vocabulary Library authorization validated against existing roles.

## 1. Production authentication — unchanged

- No users created, deleted, or modified; no passwords reset; no auth settings touched
  (entire release prep used read-only production access — verified by
  `student-data-preservation-report.md`: 61 auth users / 61 students before = expected after).
- Existing students keep their emails/passwords; the app's login flow, GoTrue config, and
  RLS are untouched by every migration in the plan.
- Vocabulary Library authorization on production: the C1 migration grants
  `select` on `vocabulary_topics`/`vocabulary_entry_topics` to `authenticated` and
  read/write policies to `is_admin() or is_teacher()` — the same role model production
  already uses (profiles/students role via `handle_new_user`). Students interact through
  the static-content UI + existing dictionary RLS; no new privilege paths for students.
  Validated on staging with real student logins (Phase 1.34: 19/19) and re-validated in
  the Preview regression (student role, level A).

## 2. Staging key exposure — investigation result

| Item | Finding |
|---|---|
| What leaked | A staging **`service_role` JWT** (legacy JWT derived from the project secret) during the Vocabulary Library session; an `sb_secret_…` key appeared only as a masked prefix. |
| Where | Not in the repository — scan of **1,579 tracked files found 0 long JWTs** (`scan-committed-jwts.cjs`, rerun 2026-12-01). Phase 1.34 confirms it was not exposed in chat, reports, or the repo; leak surface was session-local. |
| Rotation status | **NOT rotated** (Phase 1.34, 2026-11-29). No API/CLI rotation path exists; Supabase Management API key-creation returned 400 for this project. **Still unrotated as of 2026-12-01** — no remote method exists to verify or perform rotation; only the dashboard can. |
| Blast radius | Staging project `houmgtsywbxtgsccrkpi` only (test/sandbox data, 17 students incl. synthetic accounts). **Production keys are separate and unaffected.** |
| Required owner action | Dashboard → `houmgtsywbxtgsccrkpi` → Settings → API → **JWT Settings → Rotate JWT secret**; then update `VITE_SUPABASE_ANON_KEY` in **Vercel Preview scope** and redeploy the Preview. (Listed in `owner-actions.md`; blocking only staging hygiene, not the production release.) |
| Production credentials | Never touched; rotation of production credentials is explicitly out of scope and not recommended as part of this release. |

## 3. Secrets hygiene of this release preparation

- `scan-committed-jwts.cjs`: 1,579 tracked files → **0 JWTs** committed.
- Credentials used during staging verification live only in gitignored
  `*.local.json` files (`phase4-test-credentials.local.json`,
  `level-test-credentials.local.json`).
- No secret values are printed in any report; key material is referenced by masked names only.
- Production service-role key was fetched via the Management API at runtime for read-only
  scripts and never written to disk or logs.

## 4. Residual risks (accepted, documented)

1. Staging service_role JWT valid until the owner rotates (staging-only blast radius).
2. Staging test/staff accounts exist by design (sandbox); the UAT account cleanup from
   Phase 1.34 remains an owner action.
3. The deploy pipeline uses the owner's Vercel/Supabase tokens via CLI — same trust
   boundary as all previous sessions.
