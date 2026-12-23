# Reading Deployment — Final Owner Decision Summary — 2026-11-22

**One-paragraph status:** the Reading module is technically complete and verified; the safest deployment method (manual audited execution of five hash-frozen migrations) has been rehearsed including 15 failure scenarios; a verified database restore point exists; everything that can be prepared without you has been prepared. **Four decisions remain, and only you can make them.**

## What is already verified (no action needed)
- Five migration files, hashes, order, transaction safety, scope — 5/5 independently recomputed.
- Production project `usqzcsoolkbuxyiiawmx` — unchanged, untouched, no Reading objects present.
- Restore point — fresh 2026-11-22 export, schema byte-identical to the audited baseline, restore rehearsed and verified in 8 seconds.
- Replay protection — the 20 unrelated pending migrations provably cannot execute through the approved channel.
- Homework safety — proven statically, dynamically, and in the frontend; 69/69 tests + build pass.
- Database-side security — 76/76 checks with real JWT-claims semantics.
- The runbook — every command audited against the rehearsals; failure behaviors executed, not assumed.

## The five decisions that require you
1. **R1 — platform recovery risk** (recommendation: ACCEPT). The verified restore point covers the database only. Auth users, Storage files, and secrets have no restorable backup — true today regardless of Reading. → tick ACCEPT or NOT ACCEPTED.
2. **R4 — gateway JWT risk** (recommendation: ACCEPT). Reading's database security is fully tested; the token-verification gateway is shared platform infrastructure that already serves Homework in production. → tick ACCEPT, CLOSE FIRST, or NOT ACCEPTED.
3. **Deployment window** (proposal: tonight, Sunday 2026-11-22, 22:00–23:00 Asia/Tashkent). → accept or substitute a time.
4. **Execution authorization (D11)** — the explicit "go" for production SQL. This is the only instruction that starts the deployment.

All four live in **`docs/READING_PRODUCTION_DEPLOYMENT_OWNER_APPROVAL.md`** — tick the boxes there (or reply with your decisions in words; either counts as your explicit authorization if it names the decisions).

## What exactly will execute when you authorize
Five additive SQL files against `usqzcsoolkbuxyiiawmx`, in this order, each inside its own transaction, hash-checked before execution, ledger-recorded with byte-exact verification:
1. `20261126000000_reading_foundation.sql` — 5 reading tables, RLS, staff-scope helper
2. `20261126000100_reading_rpcs.sql` — 14 functions (9 public RPCs + 5 internal), grants
3. `20261126000200_reading_seed_a1.sql` — A1 content
4. `20261126000210_reading_seed_a2.sql` — A2 content
5. `20261126000220_reading_seed_b1.sql` — B1 content
Expected end state: 5 tables, 11 Reading policies, 14 functions, 60 exercises / 580 questions / 360 vocab, ledger 339→344. Homework: zero changes (proven identical catalogs before/after in rehearsals).

## If a preflight check fails
Execution halts **before any SQL** — the database is untouched. This is rehearsed behavior, not a hope. You would be told exactly which check failed and why.

## If something fails mid-deployment
Each migration is atomic: a failure rolls back that entire migration automatically (proven with a real mid-transaction backend kill). Recovery paths: retry after fix; ledger backfill from the verified archive; policy restoration from migration source. Worst case: restore from the pre-deployment export (taken fresh in the window). A Homework difference at any point = immediate stop-the-line.

## Where everything lives
- Decision document: `docs/READING_PRODUCTION_DEPLOYMENT_OWNER_APPROVAL.md`
- Runbook: `docs/READING_DEPLOYMENT_RUNBOOK_DRAFT_2026-11-22.md`
- Audit: `docs/READING_FINAL_DEPLOYMENT_AUTHORIZATION_AUDIT_2026-11-22.md`
- Evidence package: `C:\Users\miste\.local\dave-academy-recovery-2026-11-22\owner-approval-package\` (15 files, SHA-256 manifest)

## Rollback clarity (added 2026-11-22, second pass)

- **Forward recovery is the default**: defective functions are replaced by corrective migrations; interrupted seeds re-apply; ledger rows backfill from the verified archive. Zero student-data loss.
- **Drop-rollback destroys student Reading data** (attempts, answers, scores) — verified by executing it against real data. It never touches Homework or other modules. It is used only before students have used Reading, or with your explicit acceptance of Reading-data loss, and only after a fresh export.
- Full analysis with the executed rehearsal: docs/READING_FINAL_ROLLBACK_AND_TRANSACTION_ANALYSIS_2026-11-22.md.
- **Operator**: OpenCode runs the runbook in your authorized local environment, exactly as written; any check failure or unexpected result = automatic stop.
## Fifth decision — application deployment (added 2026-11-22)

The database migrations alone do not make Reading visible to students: the live Vercel bundle predates Reading. A **separate** authorization (D12) covers one production deploy of commit 38f79aa via ercel --prod. Important honesty note: **that deploy is not Reading-only** — it ships every commit since the last production deployment, including the placement gv-60 monthly-cap work. Post-deploy verification therefore covers Reading, placement, and Homework. Rollback is a Vercel instant rollback (no database involvement). D11 and D12 are independent: neither implies the other.