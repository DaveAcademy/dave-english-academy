# Reading Production Deployment Runbook (DRAFT for owner approval) — 2026-11-22

**Method:** Strategy B — one-time manual audited deployment of exactly the 5 hash-verified Reading migrations. **No CLI push. No credentials in this document.** This draft must be executed by a careful operator with the owner's explicit go approval. Channel: `supabase db query --linked -f <file>` (the CLI's linked SQL channel — Unicode-safe, verified) plus explicit ledger inserts.

**Release identifier:** branch `release/dashboard-redesign`, HEAD `38f79aa` (Reading commits `5458d20`, `1f07a3d`, `889aa03`, `38f79aa`).

## 0. Approved migration order + SHA-256 (frozen; any mismatch = ABORT)

| Order | File | SHA-256 |
|---|---|---|
| 1 | `20261126000000_reading_foundation.sql` | `d886dda2bb5d25c8d94f7edaf722443012ba974d40b074dbc0010dd2c6e3f2a1` |
| 2 | `20261126000100_reading_rpcs.sql` | `1750a6ebf5e412d5cbacac324084328a8a0d2da4efad7e2116ac0d26f7a746b9` |
| 3 | `20261126000200_reading_seed_a1.sql` | `3b4ca5bbe1e5d312d59d32baeaa6f192bbc7eb3e9479c01398eab16e5664642c` |
| 4 | `20261126000210_reading_seed_a2.sql` | `9fd9a7f448f39314f218670cdec4e1b18c9cf17bebe739810f6c4d022deb6316` |
| 5 | `20261126000220_reading_seed_b1.sql` | `f4bbee925f0231e3bde109fa4ea69a639abcfe140d8af79b2c31fa8fd5479679` |

## 1. Pre-deployment (all steps mandatory; any failure = ABORT before SQL)

0. **Production identity verification**: confirm the CLI link target is the approved project — `supabase/.temp/project-ref` must contain exactly `usqzcsoolkbuxyiiawmx` — and run `supabase db query --linked -o json "select current_database(), current_user, version()"` (expect database `postgres`, user `postgres`, PostgreSQL 17.6.x). Any other project → ABORT (the second project `houmgtsywbxtgsccrkpi` must never be targeted).
1. **Approvals**: owner go-record for this runbook + deployment window. (Approvals to apply/track are owner actions per the readiness reports.)
2. **Restore point (mandatory)**: start Docker Desktop; then
   `supabase db dump --linked -f restorepoint_schema_<ts>.sql` and
   `supabase db dump --linked --data-only -f restorepoint_data_<ts>.sql`
   in the repo workdir; verify both files are non-empty; record SHA-256s. **The schema dump must hash-match `077daf9416b581bcdfc8b72a45a78b14aeb987470edf9cf48e51262da682d351`** (proven stable); a different hash = schema drift since 2026-11-22 → investigate before proceeding.
3. **Git verification**: `git status` clean for `supabase/migrations/20261126*`; HEAD = `38f79aa` or later including the four Reading commits.
4. **Hash gate**: `Get-FileHash` each of the 5 files; compare to §0; **any mismatch = ABORT** (rehearsed failure 1/2).
5. **Pending-migration assertion**: `supabase migration list --linked` in the repo workdir → the local-only set must contain the 5 Reading versions **plus the 20 known unledgered versions and nothing else**. This confirms no NEW unexpected pending migration appeared. **The manual method below never applies anything except the 5 named files — the 20 are never read.** If any unknown version appears → ABORT (rehearsed failure 11).
6. **Schema drift check**: re-run the schema dump (step 2) and compare hash — same as above.
7. **RLS invariant check (read-only)**: `supabase db query --linked -o json` with:
   `select count(*) from pg_policies where schemaname='public'` → expect **246**; `select count(*) from pg_policies where tablename like 'homework%'` → expect **35**; `select count(*) from pg_policies where tablename like 'reading_%'` → expect **0** (not deployed yet).
8. **Homework baseline (read-only)**: record row counts: `homework=98, homework_status=2, homework_questions=2095, homework_stages=378` (2026-11-22 values; record live values and keep them as the comparison baseline).
9. **Student-data safety**: the 5 migrations are additive-only (`reading_*` objects); they contain no UPDATE/DELETE of existing rows (verified by hash + review + tests). Confirm no other operator is running migrations (check with the owner).
10. **Ledger sanity (read-only)**: `select count(*) from supabase_migrations.schema_migrations` → **339** and `max(version)='20261121000200'`. A different count = history changed → ABORT.
11. **Explicit non-execution confirmation**: acknowledge in the run log: *"Only the 5 files in §0 will be executed. The 20 unledgered local migrations will NOT be executed. No CLI push will be run."*

## 2. Deployment (per migration, in order 1→5; HALT on any error)

For each migration file `M` in §0 order:

1. **Wrap for atomicity** (never modify the original file): create a temp copy with `begin;` as the first line and `commit;` as the last line.
2. **Apply**: `supabase db query --linked -f <temp-copy>`. Expected output: no errors; the CLI prints nothing on success beyond completion. **Any error → HALT** (transaction rolled back automatically — rehearsed: failures 3–7).
3. **Verify objects** (read-only):
   - After M1: `reading_*` tables = 5; public policies = 246+11 = **257**; `reading_questions` has **no** policy granting SELECT to `authenticated` other than admin.
   - After M2: Reading functions = 14; `has_function_privilege('anon','public.get_reading_library()','EXECUTE') = false`; `has_function_privilege('authenticated','public.finalize_reading_attempt(bigint)','EXECUTE') = false`.
   - After M3/M4/M5: exercises = 60 (20 per level), questions = 580, vocab = 360.
   **Any mismatch = HALT** (rehearsed failures 10/12).
4. **Record the ledger** (exactly once per migration; HALT on failure — rehearsed failure 9):
   Use the **pre-generated SQL file** for each migration: `evidence/ledger_insert_<version>.sql` (generated and validated 2026-11-22 in `C:\Users\miste\.local\dave-academy-recovery-2026-11-22\final-authorization-audit\evidence\`; escaping round-trips byte-exact). Apply with `supabase db query --linked -f <generated-file>`; the file contains both the `INSERT … ON CONFLICT (version) DO NOTHING` and the verification `SELECT statements[1] …`.
   **Byte-exact verification (replaces fuzzy fingerprinting)**: because `-o json` returns the last statement's row, capture the returned `recorded_text` and compare **byte-for-byte** against the migration file (UTF-8). The JSON round-trip is exact; byte-equality subsumes the cp437/mojibake check (the historical corruption was a re-encoding of recorded text — byte-equality makes it impossible to miss). **Any difference = HALT + re-record correctly.**
   **Ledger-behind rule (scenario C)**: if the SQL committed but the ledger INSERT failed, the ledger is temporarily behind committed reality. **NEVER re-run an already-committed migration** (its `create table` statements are deliberately non-idempotent and will fail loudly). Instead: halt → verify the committed state with read-only checks → backfill the ledger row from the verified A1 archive → byte-compare → resume at the **next** migration only after consistency is restored (rehearsed S09). To identify the last committed migration: read-only check of both the ledger rows and the schema (`select version from supabase_migrations.schema_migrations order by version` + `to_regclass('public.reading_*')` presence).
5. **Homework spot check** between migrations 1 and 2 (and after 5): Homework row counts equal the §1.8 baseline; Homework policy count = 35. **Any difference = STOP-THE-LINE** (rehearsed failure 15).

**Halt conditions (any → stop, preserve logs, escalate to owner):** hash mismatch; pending-set anomaly; RLS/policy count mismatch; Homework baseline difference; ledger fingerprint mismatch; any SQL error; connection failure mid-file (auto-rolled back — safe to retry the same file after investigation); verification failure of any kind.

**Logging**: capture every command + output to a timestamped deployment log; record `clock_timestamp()` at each step start/end.

## 3. Post-deployment verification (read-only)

1. **Ledger**: 339 + 5 = **344** rows; the 5 new rows carry correct names + fingerprints matching §0 hashes.
2. **Schema**: reading tables=5, Reading policies=11, Reading functions=14, exercises=60, questions=580, vocab=360.
3. **RLS invariants**: public policies = 246+11; Homework policies = 35; `reading_questions` not readable by authenticated non-admins (`select count(*) from public.reading_questions` under an authenticated JWT context = 0 — via a read-only session check or deferred to app smoke).
4. **Auth/JWT smoke (student)**: with a real test student account in the app: open `/reading` (library loads 60), start an exercise, save an answer, submit → graded result renders; retake works; second student cannot see the first student's attempts (check with two test accounts).
5. **Staff smoke**: teacher/admin `/reading-analytics` loads; teacher sees only their assigned level's students.
6. **Homework regression**: run the existing Homework test paths (or at minimum: homework list + one submission flow + teacher grading view); Homework row counts unchanged by Reading usage.
7. **Application deployment (Vercel) — separate authorization D12, required for Reading usability**:
   - **Why required**: the production Vercel bundle predates Reading (no Reading routes/chunks exist in the currently-live build); the database migrations alone make Reading usable only via API — students see nothing until the app is deployed.
   - **Exact content**: deploy of commit `38f79aa` (HEAD). **The Vercel deploy is not Reading-only**: it ships every commit since the last production deployment, including the placement gv-60 monthly-cap work (Nov-11). Post-deploy verification must therefore cover Reading **and** placement **and** Homework flows.
   - **Target**: Vercel project `dave-english-academy` (`prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY`), production. Build: `npm run build` (verified passing at this commit).
   - **Procedure**: `vercel --prod` from the repo root (CLI installed; link already in `.vercel/project.json`). Expected: build succeeds, deployment READY, production URL serves the new bundle.
   - **Verification**: `/reading` renders the library (60 exercises) for a test student; `/reading/:id` runs an exercise; `/reading-analytics` loads for staff; **placement** flow still works (gv-60, 10-attempt cap); **Homework** list + submission + grading views unchanged; error monitor clean.
   - **Rollback**: Vercel dashboard -> Deployments -> previous production deployment -> **Instant Rollback** (no rebuild); or redeploy the previous commit via CLI. DB-side Reading objects remain (harmless — the previous bundle simply has no Reading UI). No database rollback is triggered by an app rollback.
   - **Authorization**: D12 (separate from D11). Neither implies the other.
8. **Error monitoring**: watch Supabase logs + Vercel logs + app error boundary for 30–60 minutes post-deploy.

## 4. Rollback / recovery

**Preferred principle: preserve student data — use forward recovery. Drop-rollback only when no student Reading data exists yet, or with the owner's explicit acceptance of Reading-data loss.** Full analysis: `docs/READING_FINAL_ROLLBACK_AND_TRANSACTION_ANALYSIS_2026-11-22.md` (rollback executed against real Reading data on 2026-11-22 — consequences below are verified, not assumed).

- **Transaction rollback (automatic)**: any failure inside a migration's `begin;…commit;` rolls back that entire migration; the database is unchanged and immediately usable (proven: SQL error, timeout, backend termination).
- **Forward recovery (PREFERRED)**: defective functions replaced via corrective migration; interrupted seeds re-applied idempotently (proven); ledger rows backfilled from the A1 archive (proven); dropped policies restored from migration source (proven). Zero student-data loss.
- **Manual drop-rollback (destroys Reading student data)**: drops the 5 `reading_*` tables (cascade), the 14 Reading functions, and deletes the 5 ledger rows. **Verified consequences (2026-11-22 rehearsal):** all Reading structure/content removed and fully restorable by re-applying the five files; **any student attempts/answers/results are permanently destroyed**; Homework and all other modules untouched (98 rows / 35 policies / students intact). **Precondition: a fresh export taken immediately before** (preserves a point-in-time copy of any Reading data).
- **Full restoration (last resort)**: replay of the pre-deployment export — restores the entire pre-Reading state but also discards every post-export change; owner authorization required.
- **Cannot be reversed by drop alone**: none for Reading (no cross-module writes). If an unexpected cross-module effect appears (Homework regression), **stop-the-line** and use the pre-deployment restore point (schema+data export from §1.2) — restore procedure: new database or in-place restore via export replay; decision authority: **owner only**.
- **D11 boundary**: the execution authorization does **not** automatically authorize destructive (drop-)rollback. Destructive rollback requires a fresh verified export **and** explicit owner acceptance of Reading-data loss at that moment.
- **Stop-the-deployment criteria**: any Homework difference; any unknown pending migration; any hash mismatch; any verification failure that cannot be repaired by the documented forward procedures within the window.

**Status: DRAFT — execution requires owner approval of this runbook plus the standing NO-GO gates to be lifted.**

---

## Audit verification addendum (2026-11-22, final authorization audit; text re-issued cleanly the same day after an appending-tool encoding defect)

The production channel's exact semantics were verified on 2026-11-22 via read-only probes against production (`probe_error_semantics.sql`, `probe_tx_semantics.sql` in the audit evidence):

- `supabase db query --linked -f <file>` sends the whole file to the Management API query endpoint. **Any statement error means HTTP 400, CLI exit code 1, and no results are returned** - the operator sees a hard failure, never a partial success.
- The `begin;` ... `commit;` wrapper (Section 2 step 1) is **mandatory, not optional**: without it each statement autocommits individually, so a mid-file error would leave earlier statements committed. With the wrapper, an error aborts the open transaction and rolls back everything in the file (verified: a temp-table probe created/inserted/rolled back cleanly and a follow-up query confirmed no lingering transaction state).
- The CLI returns **only the last statement's result rows** in `-o json` - all verification queries in this runbook are therefore single-SELECT queries.
- Unicode transport through this channel is byte-exact (encoding probe verified 2026-11-21 and re-confirmed 2026-11-22), which is why the cp437 corruption seen in a historical ledger recording cannot occur through this channel when the byte-compare above passes.
- The exact ledger-record SQL for all five migrations was generated, escape-round-trip checked, and syntax-validated against a disposable PostgreSQL 17.12 (harness note: the local validation's only diff was the harness capturing psql's `INSERT 0 1` status line; the recorded text itself was byte-exact).
- This channel applies ONLY the file it is given. The 20 applied-but-unledgered and other non-Reading migrations are never referenced by any command in this runbook.
