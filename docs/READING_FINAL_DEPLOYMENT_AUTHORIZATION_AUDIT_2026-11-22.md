# Final Pre-Deployment Authorization Audit — 2026-11-22

**Auditor scope:** independently verify that the Strategy-B deployment runbook is sufficiently precise, verified, and safe to receive explicit owner approval. **This was an audit, not a deployment.** Production access was read-only (SELECT-only + two no-persistent-effect probes: an aborted `begin;…rollback;` batch and a temp-table probe that created and rolled back a session-local temp table).

**Evidence:** `C:\Users\miste\.local\dave-academy-recovery-2026-11-22\final-authorization-audit\` (SHA-256 manifest appended at end of this file's creation).

## A. Executive verdict

**READY FOR OWNER DEPLOYMENT APPROVAL** — with two explicit owner acceptances required at approval time (§H: gateway-layer JWT risk; DB-layer-only restore point). Technical readiness is **not** deployment authorization: nothing was deployed and this report grants nothing.

## B. Five-migration verification (independently recomputed 2026-11-22)

| Order | File | Expected SHA-256 (runbook/evidence) | Actual (recomputed) | Match | Transaction safety | Scope |
|---|---|---|---|---|---|---|
| 1 | `20261126000000_reading_foundation.sql` | `d886dda2…e3f2a1` | `d886dda2…e3f2a1` | **MATCH** | Safe — no non-transactional statements; `drop policy if exists` guards target only `reading_*` policies | 23 objects, all `reading_*` |
| 2 | `20261126000100_reading_rpcs.sql` | `1750a6eb…6ac0d26f…` | `1750a6eb…` | **MATCH** | Safe | 13 functions, all Reading |
| 3 | `20261126000200_reading_seed_a1.sql` | `3b4ca5bb…46442c` | `3b4ca5bb…` | **MATCH** | Safe (the word "vacuum" flagged by a scanner is passage **content**, not a VACUUM statement) | data only |
| 4 | `20261126000210_reading_seed_a2.sql` | `9fd9a7f4…deb6316` | `9fd9a7f4…` | **MATCH** | Safe | data only |
| 5 | `20261126000220_reading_seed_b1.sql` | `f4bbee92…8fd5479679` | `f4bbee92…` | **MATCH** | Safe ("listen" is passage content) | data only |

Order is dependency-correct (foundation → RPCs → seeds). Zero destructive operations against existing objects; zero protected-system references. **No mismatch: no FAIL.**

## C. Runbook audit (commands vs rehearsals)

| Runbook step | Command | Rehearsed? | Success signal | Halt signal | Can it execute an unrelated migration? |
|---|---|---|---|---|---|
| §1.2 Restore point | `supabase db dump --linked` (schema/data) | **Yes — executed 2026-11-22 on production** (fresh export) | Non-empty files; schema hash = `077daf94…` | Empty file / hash differs from baseline | No |
| §1.5 Pending tripwire | `supabase migration list --linked` | Yes (scratch worktrees, 3 runs incl. 2026-11-22 re-check) | local-only = 5 Reading + 20 known unledgered, nothing else | **Any unknown version → ABORT** | No (read-only listing) |
| §1.7–1.10 Invariants | `supabase db query --linked -o json` (SELECT counts) | Yes (read-only probes throughout Nov 21–22) | 246 public policies, 35 homework policies, 0 reading, ledger 339/max `20261121000200` | Any count differs → ABORT | No |
| §2.1–2.2 Apply | `supabase db query --linked -f <begin/commit-wrapped copy>` | **Verified on the exact channel 2026-11-22** (error probe + temp-table probe; see §C addendum below) | exit 0 | exit 1 + HTTP 400 (whole file aborts) | No — the file contains only that migration's SQL |
| §2.3 Object verification | single-SELECT counts via `-o json` | Yes (channel returns last statement's rows — verified) | counts per §0 | any mismatch | No |
| §2.4 Ledger record + byte-compare | pre-generated `ledger_insert_<version>.sql` via the channel; `-o json` returns `statements[1]` | **Locally validated 2026-11-22** (escaping round-trips exactly; syntax validated on disposable PG17; recorded text byte-exact — harness diff was only psql's `INSERT 0 1` status line) | byte-equal to file | byte-difference (e.g. cp437) → HALT + re-record | No |
| §2.5 Homework spot check | SELECT counts | Yes (S15 + fresh-restore diff) | identical to baseline | any difference → STOP-THE-LINE | No |

**Corrections applied to the runbook during this audit (narrowly scoped, evidence-justified):**
1. The vague ledger step (`ARRAY[<file text>]`) was replaced with the **pre-generated, validated SQL files** and a **byte-exact** verification procedure (supersedes fuzzy fingerprinting; byte-equality subsumes the cp437 check).
2. An **audit verification addendum** was appended documenting the exact channel semantics: whole-file submission to the Management API; any error → HTTP 400 + exit 1 with the entire file aborting; the `begin;…commit;` wrapper is **mandatory** (without it statements autocommit individually and a mid-file error would leave earlier statements committed); the CLI returns only the last statement's rows; Unicode transport byte-exact.

**Remaining runbook vagueness found and fixed; none left in the deployment path.** The only instruction class NOT executable verbatim from the document is §3's app-level smoke (uses real test accounts — described precisely but by nature interactive).

## D. Migration replay protection (20 unrelated migrations)

Independently re-verified 2026-11-22:
- Read-only `migration list` (scratch worktree, re-run today): pending set = **25** = 5 Reading (`20261126*`) + the 20 unledgered versions (`20261007000000` … `20261125000000`).
- Production ledger SELECT: **0 of the 20 exist in the ledger**; ledger total 339, max `20261121000200`, zero Reading objects in prod.
- Exclusion mechanism: the manual channel executes only the five named files (§0 allowlist, hash-gated); it never invokes the CLI pending mechanism. The pending tripwire halts if the 25-set changes. A hypothetical CLI push remains prohibited and would still see 25 pending — the protection is procedural **and** technical (hash gates + tripwire).

## E. Restore-point verification

- Artifacts exist: `prod_fresh_schema_20261122.sql` (768,647 B, `077daf94…` — **byte-identical to the audited 2026-11-18 baseline**), `prod_fresh_data_20261122.sql` (18,081,216 B, `0f922eea…`), `prod_fresh_roles_20261122.sql` (358 B, `4350a72b…` — limited roles dump, hash identical to Nov-18).
- **Manifest defect found and corrected**: the original manifest listed a deleted 0-byte file; a corrected 3-file manifest was added (`SHA256SUMS_fresh_export_20261122_corrected.txt`); all 3 files re-hashed match.
- Restoration rehearsal evidence exists (8-second restore; baseline verified: 61 students, 246 public policies, Homework 98/2/2095/378 + 35 policies) and is **separate from the disposable test environments** (artifacts in `fresh-export/`, environments were ephemeral in WSL and destroyed).
- **Verified**: database-layer restoration (schema + data + RLS + RPCs + Reading apply rehearsal). **NOT verified (must not be claimed)**: full Supabase platform restoration — Auth users/identities, Storage bytes, secrets, and Edge-Function configuration remain unrecoverable from artifacts (platform gaps; owner-gated per the recovery matrix).

## F. Homework protection

Independent evidence, re-confirmed today: static scan (zero protected-system references in the 5 migrations — recomputed); dynamic catalog A/B (35 policies/grants/triggers + row counts identical with/without Reading — Nov-21 and Nov-22 rehearsals); frontend (C2 diff touches no Homework route/component/key; full suite **69/69 PASS and build PASS re-run today**). Residual uncertainty: production Homework behavior after deploy is covered by the runbook's stop-the-line criteria and post-deploy regression steps, not by the isolated rehearsals (they prove isolation, not the live app).

## G. Security assessment

- **Database-side JWT authorization: 76/76 dynamic checks PASS** (2026-11-21, claims-based auth functions = Supabase's real DB-side semantics; cross-student isolation, answer-key secrecy, no grading oracle, staff scoping, anon/ghost/inactive denials). This proves **database policy/RPC behavior for gateway-verified tokens**.
- **Gateway-level JWT verification (signature/expiry/issuer, real GoTrue issuance): NOT TESTED** and remains untested. It is platform infrastructure shared by every module — **Homework authenticates through the same gateway in production today** — so Reading introduces no new gateway surface; its risk is that Reading-specific authorization was validated only below the gateway.
- Classification: **documented residual risk that the owner may explicitly accept** — not a mandatory blocker. Reasoning: the gateway verifies tokens identically regardless of module; a failure there would affect the whole application, not Reading specifically; and the runbook's post-deploy smoke (§3.4–3.5) provides real-credential functional verification. The optional closure (disposable Supabase project matrix) remains available but is not required for a controlled deploy.

## H. Residual risks

| # | Risk | Severity | Evidence | Mitigation | Blocks? |
|---|---|---|---|---|---|
| R1 | No managed backup/PITR; restore point covers DB layer only (Auth/Storage/secrets unrecoverable) | Medium | `backups: []`, PITR off (API-verified 2026-11-21/22); recovery matrix | Mandatory fresh export immediately pre-deploy; stop-the-line criteria | **Owner acceptance required** (not a technical blocker for additive deploy) |
| R2 | Manual-channel human error | Low-Med | 15 executed failure scenarios; hash gates; per-file transactions; byte-exact ledger verification | Runbook discipline; decision authority present | No |
| R3 | Ledger-recording fidelity (historical cp437 corruption) | Low | Byte-exact JSON verification mandated; generated SQL validated | HALT + re-record on any byte difference | No |
| R4 | Gateway-layer JWT untested for Reading | Low (documented residual) | §G | Owner acceptance + post-deploy smoke; optional disposable-project matrix | **Owner acceptance required** |
| R5 | Migration-history debt (20 unledgered, 1 unrecoverable, 3 markers) until A2 | Medium (standing) | Reconciliation + workflow readiness docs | Manual channel excludes them; A2 gated separately | No (CLI push stays prohibited) |

## I. Owner decision checklist (genuinely owner-only)

1. **Approve the runbook** (`READING_DEPLOYMENT_RUNBOOK_DRAFT_2026-11-22.md` with the 2026-11-22 audit corrections) and set the deployment window.
2. **Accept R1**: DB-layer-only restore point (no platform backup exists without a purchase).
3. **Accept R4**: gateway-layer JWT risk as documented residual (or authorize the optional disposable-project test).
4. **Provide decision authority during the window** (stop-the-line calls).
5. Optional/separate: authorize the A2 program; commit documentation; review the 5 deferred uncommitted paths.

## J. Explicit deployment boundary

**NO PRODUCTION MIGRATIONS WERE EXECUTED.**
**NO PRODUCTION WRITES WERE PERFORMED** (all production access was SELECT-only, plus two probes whose net effect is provably zero: an aborted transaction batch and a session-local temp table rolled back in the same batch).
**NO VERCEL DEPLOYMENT WAS PERFORMED.**
**NO DEPLOYMENT AUTHORIZATION WAS IMPLIED.**
