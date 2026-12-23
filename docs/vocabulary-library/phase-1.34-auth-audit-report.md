# Phase 1.34 — Preview Authentication and Student Access Audit

**Date:** 2026-11-29 · **Branch:** `feature/vocabulary-library-owner-review` · **Preview:** `4xcdgqzi3` (Ready, commit `ef1ded5` code / `8801890` docs)
**Verdict:** **CONDITIONAL PASS** — every technical repair is complete and the full authenticated student journey passes 19/19 in a real browser; the owner's own login now requires one self-service step (password reset) because staging credentials are frozen at backup time.

---

## 1. Exact reason the owner could not log in

**Staging accounts are a snapshot from the backup era — production passwords do not carry over.** The Preview now (correctly) points at the staging project; the owner's production password cannot match the staging hash. Verified empirically:

- Deployment: Ready, correct code, staging URL baked, no production URL, no service/secret keys in the bundle, exactly one publishable anon JWT.
- A genuine staging user with wrong password returns **400 invalid-credentials** (healthy path) — not a 500 — so the auth pipeline is working.
- The Phase 1.33 NULL-field defect was audited across **all 16 staging users**: 13 (incl. the administrator) were healthy; **3 users (2 students, 1 teacher) had NULL `confirmation_token`/`recovery_token`/`email_change`/`email_change_token_new`** and were unloginnable (500 on any attempt). These were repaired.

## 2. Account vs configuration vs code

| Layer | Finding |
|---|---|
| Application code | **Healthy** — no defects found; 19/19 browser checks pass |
| Auth configuration | Two gaps fixed: empty redirect allow-list (reset links dead-ended at `localhost:3000`); email-confirmation requirement blocked test-account creation |
| Accounts | 3 staging accounts repaired (NULL → GoTrue-signup defaults, restorative, no data lost); owner's staging password needs a reset (their action, email-based) |

## 3. Changes made (staging only)

1. **Repaired 3 unloginnable accounts**: NULL token columns → `''` (the exact values GoTrue signup writes). Verified: previously-500ing accounts now return 400 for wrong passwords (healthy scan path).
2. **`uri_allow_list` set** on staging auth config: `https://dave-english-academy-*-student-management-system2.vercel.app/**` — password-reset links now land on the Preview.
3. **Fresh UAT test account created via the supported GoTrue signup process** (no SQL seeding): role `student` auto-assigned by `handle_new_user`, confirmed, login verified 200. Credentials stored **locally only** at `%TEMP%\opencode\uat-credentials.txt` (never printed, never committed).
4. **Obsolete Phase 1.33 SQL-seeded test account deleted** (profiles → identities → auth.users; 0 rows remain).
5. `mailer_autoconfirm` was flipped on only during signup and restored to `false` immediately (verified).

## 4. Credential rotation status

- **Leaked staging `service_role` JWT: NOT rotated — no API/CLI rotation path exists.** Legacy JWTs derive from the project JWT secret; the authorized rotation process is Dashboard → Project Settings → API → Rotate JWT secret. **This is the primary remaining owner action.** Rotation will also change the anon key — after rotating, update `VITE_SUPABASE_ANON_KEY` in Vercel Preview scope and redeploy (2-minute fix; the anon key in the current bundle is a public publishable key and was not leaked).
- The `sb_secret_...` key leaked only as a masked prefix; Management API key-creation returned 400 (not enabled for this project) — rotation via dashboard if desired.
- Production credentials untouched, as required.

## 5. Authenticated student testing — 19/19 PASS (headless browser, fresh supported-process account)

| Area | Result |
|---|---|
| Login succeeds · session persists after refresh · logout works · login works again | PASS ×4 |
| Student role recognized (`student` profile via trigger); authorized routes accessible | PASS |
| Library opens; 12 topics; **taxonomy sweep: 12 topics / 42 subtopics** | PASS |
| Entry cards, Uzbek translations + examples, recall-first reveal | PASS |
| Pronunciation button present; action safe (speech or graceful fallback) | PASS |
| English search (4 results) · Uzbek search (4 results) | PASS |
| Session grading: **Practice Again + I remembered** both exercised; 4 words graded | PASS |
| Progress survives refresh | PASS |
| Games center accessible · Dictionary V1 functional | PASS |
| Zero runtime exceptions · no failed requests (12 pre-existing `self-claim-student` 404s on staging flagged, unrelated) | PASS |

## 6. Current deployment

- **URL:** https://dave-english-academy-4xcdgqzi3-student-management-system2.vercel.app (Preview, Ready)
- **Commit:** `ef1ded5` (app code; docs at `8801890` on origin)
- No redeploy was needed: no app code changed this phase (account repairs + auth config only).

## 7. Remaining owner actions

1. **Rotate the staging JWT secret** (invalidates the leaked service_role JWT): Dashboard → `houmgtsywbxtgsccrkpi` → Settings → API → JWT Settings → Rotate. Then update `VITE_SUPABASE_ANON_KEY` (Preview scope) with the new anon key and redeploy the Preview.
2. **Log in on the Preview**: use "Forgot password" with your production email — the reset email now redirects to the Preview (allow-list fixed); set a new staging password and sign in. (A reset email triggered programmatically hit the built-in mailer's rate limit; the self-service form uses the same flow.)
3. Delete the UAT test account (`vocab-uat-*`, credentials in `%TEMP%\opencode\uat-credentials.txt`) after UAT — via Dashboard → Authentication → Users.

## Safety compliance

Production untouched (read-only comparisons only) · no production deployment · no student records copied · RLS untouched · no destructive operations on genuine accounts (repairs were additive NULL→default only) · no credentials exposed in chat, reports, or the repository.
