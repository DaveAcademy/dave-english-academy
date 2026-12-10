# Reading Practice — Final Release Report
**Date:** 2026-11-18  
**Project:** Dave English Academy (one website, one production Supabase project, separate learning modules)  
**Production target:** Supabase `usqzcsoolkbuxyiiawmx` (“DaveAcademy's Project”, repo-linked per `supabase/.temp`)  
**Vercel project:** `dave-english-academy` (`prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY`, per `.vercel/project.json`); domain documented `https://dave-english-academy.vercel.app` (live env bindings/deployment state **not verified** without access)  
**Second project:** `houmgtsywbxtgsccrkpi` — **NOT approved for repurposing; not modified**  
**Release status:** **NOT DEPLOYED / NO-GO** (mandatory safety gates unsatisfied)

## 1. Architecture delivered
- **Approved model implemented in-repo:** one academy website + one production Supabase project + independent learning sections. Homework and Reading coexist; Reading is independent (no Homework dependency, no changes to Homework grading/tables/behavior).
- **Reading module (separate):** own tables `reading_exercises, reading_vocab, reading_questions, reading_attempts, reading_answers`; own grading/RPCs and RLS; own student UI (`/reading`, `/reading/:exerciseId`), staff analytics (`/reading-analytics`), autosave/save, server-side grading, idempotent submit, retakes, own data lifecycle. No automatic official group/academy-level promotion.
- **Integration:** Homework routes remain (`/homework`, `/my-homework`) alongside Reading; navigation/i18n updated (modified: `src/App.jsx`, `src/shared/components/Nav.jsx`, `src/shared/components/PortalNav.jsx`, `src/i18n/index.js`, nav/reading locales). Reading frontend uses RPC-only API (`src/features/reading/lib/readingApi.js`); no direct grading/table writes.
- **Release artifacts (verified 2026-11-18, hashes match documented release):**
  - `20261126000000_reading_foundation.sql` `d886dda2bb5d25c8d94f7edaf722443012ba974d40b074dbc0010dd2c6e3f2a1` (11710)
  - `20261126000100_reading_rpcs.sql` `1750a6ebf5e412d5cbacac324084328a8a0d2da4efad7e2116ac0d26f7a746b9` (34902) — **authoritative; semantics preserved**
  - `20261126000200_reading_seed_a1.sql` `3b4ca5bbe1e5d312d59d32baeaa6f192bbc7eb3e9479c01398eab16e5664642c` (77418)
  - `20261126000210_reading_seed_a2.sql` `9fd9a7f448f39314f218670cdec4e1b18c9cf17bebe739810f6c4d022deb6316` (86470)
  - `20261126000220_reading_seed_b1.sql` `f4bbee925f0231e3bde109fa4ea69a639abcfe140d8af79b2c31fa8fd5479679` (105718)

## 2. Homework protection and regression results
- **Protection:** no Homework rebuild/removal; no changes to existing Homework grading behavior or Homework tables (no rename/replace); Homework auth/submissions/storage/analytics code paths not modified by Reading; no dependency making Homework rely on Reading.
- **Regression tests (2026-11-18):** `node --test` **69/69 pass, 0 fail** including Homework suites (`homework-completed-count`, `homework-evidence`, `homework-finalize`, `homework-full-auto`, `homework-hardening`, `homework-pagination`, `homework-stage-select`). **No Homework regressions detected (automated/isolated).**
- **Production Homework runtime:** **not verified** (no prod deploy/access).

## 3. Reading implementation status
- **Content/implementation:** 60 exercises (A1/A2/B1), 580 questions, 360 vocabulary entries; student library/exercise flow, staff analytics, autosave/save, server-side grading, idempotent submit, retakes (in-repo + isolated evidence).
- **Isolated PG17.12 validation (documented, prior):** fresh apply 60/580/360; 62P/0F/7NT + 106P/0F/5NT; all 60 correct 100% & retake-wrong 0%; RLS/ops matrix and scoping pass; concurrency 5P/0F/2NT and direct grading-RPC separate-session checks consistent; rollback boundaries 4P/0F/1NT (disposable). Evidence: `docs/READING_PG17_VALIDATION_EVIDENCE_2026-11-17.md`, `%TEMP%\opencode\{reading_final_apply.out,reading_val_run.out,reading_val_full.out,reading_concurrency.out,reading_grade_conc.out,rollback_check.out}`.
- **Not production-equivalent:** real Supabase Auth/JWT/managed runtime, live prod dependencies, full mobile/device QA under prod auth, and unexercised race permutations **not verified**.

## 4. Database migration results
- **Production (`usqzcsoolkbuxyiiawmx`):** **no migrations applied, no migration tracking modified, no SQL executed.** (`supabase db push --linked` not run; unsafe until reconciliation.)
- **Plan (ready, not executed):** manual audited apply in exact order `00000→00100→00200→00210→00220`, `ON_ERROR_STOP`/appropriate boundaries, stop-on-error, read-only pre/post checks, track only these 5 accurately — `docs/READING_PRODUCTION_DEPLOYMENT_RUNBOOK.md`.

## 5. Security validation
- **Verified (repo/isolated):** RLS enforces self/level-scoped-staff/admin reads; `reading_questions` answer-key not student/teacher-readable by policy design; direct client writes constrained to SECURITY DEFINER RPCs with `search_path='public'` and explicit revoke/grant (internal grading/finalize/helpers not exposed to anon/auth/public). Student isolation, teacher assignment scoping, admin access, and idempotent/grading behavior validated in isolated PG17 tests/evidence. No accidental writes to Homework/points/xp/rankings/exams observed.
- **Not verified:** live production security checks, prod Auth/JWT/RLS behavior, prod role/config state, post-apply verification (blocked).

## 6. Test results
| Area | Result | Notes |
|---|---|---|
| `node --test` (full suite) | **69/69 pass, 0 fail** | 2026-11-18, includes Homework + Reading |
| `npm run build` | **pass** | 2026-11-18, Vite production build |
| Isolated PG17 functional/RLS/content | **168P/0F/12NT** (documented aggregate) | prior evidence, synthetic PG17 |
| Concurrency (separate sessions) | **5P/0F/2NT** + direct grading RPC consistent | prior evidence |
| Rollback boundaries (disposable DB) | **4P/0F/1NT** | prior evidence |
| Production smoke / prod Auth/JWT | **NOT RUN** | blocked |

## 7. Production deployment
- **Deployed:** **No.** Vercel configuration/deployments not modified.
- **Production deployment URL:** N/A (existing documented domain `https://dave-english-academy.vercel.app`, not changed/verified).
- **Deployment identifier:** N/A.
- **Environment verification:** repo indicates prod Supabase ref `usqzcsoolkbuxyiiawmx` and Vercel project id above; actual prod/preview env bindings and served deployment **not verified**.

## 8. Production smoke-test results
**Not executed.** Required when gates satisfied: real-auth Reading (start/save/submit/retake/idempotent), staff analytics/scoping, RLS denies, Homework and other academy flows/regressions, counts 60/580/360, correct domain/deployment/env targeting.

## 9. Remaining limitations and blockers (genuine, external)
1. **Verified full-project recovery/restore rehearsal missing (prod `usqzcsoolkbuxyiiawmx`).** pg_dump ≠ full Supabase recoverability (must cover DB schema/data, Auth users/config, Storage, roles/grants/extensions/RLS/functions, project config/secrets, managed resources, PITR/retention). **Need:** dashboard/support confirmation of plan/backup/retention/PITR; isolated no-purchase restore target + privileged access; executed R1–R5 rehearsal with evidence (`docs/READING_RECOVERY_STRATEGY.md`).
2. **Migration-history not independently reconciled (339 entries: 270 proven, 1 strongly supported, 68 unresolved).** `20261105000000_homework_grade_null_safety.sql` **unrecovered** (git/all-ref + available-source searches found no source); `20261106000000_exam_starts_at.sql` **non-canonical** (intent-aligned content present as `supabase/migrations/20261105000000_exam_starts_at.sql`; exact canonical/version parity unproven). Duplicates/invalid timestamps remain. `supabase db push --linked` **unsafe**; do not fabricate/mark-unverified/reset history. **Need:** authoritative sources or explicit owner-approved documented non-parity handling, and approved manual-only/no-`db push` + track-only-5 strategy (`docs/READING_MIGRATION_HISTORY_STRATEGY.md`).
3. **Prod-equivalent validation and authorized execution access.** No privileged prod DB/Supabase admin/Vercel access to verify pre-state, perform read-only pre-checks, apply/track migrations safely, or validate real Auth/JWT/runtime and post-deploy smokes. **Need:** approved maintenance window, credentials, rollback/halt criteria, go/no-go, and risk acceptance (residual prod Auth/JWT, prod recovery, unexercised races).

**Second project:** `houmgtsywbxtgsccrkpi` audited NOT SAFE TO REPURPOSE; not a production substitute and not modified.

## 10. Actions taken (non-production)
- Read required docs; inspected repo/git/release artifacts and implementation; verified hashes/integration/security design; searched git refs/available sources for missing migrations (not recovered, not fabricated).
- Reconfirmed tests/build: `node --test` 69/69, `npm run build` pass (2026-11-18).
- Updated `docs/READING_PRODUCTION_DEPLOYMENT_RUNBOOK.md`, `docs/READING_OWNER_DECISION_BRIEF.md`, `docs/READING_OWNER_ACTION_SHEET_2026-11-17.md` with 2026-11-18 findings; created this report. No prod/2nd-project/Vercel/DB/tracking changes; no unsafe CLI actions.

**Definition of done:** not met for production deployment due to unresolved external safety gates above. All feasible independent non-production work completed; blockers reported precisely. No completion faked, no unsafe deployment forced.