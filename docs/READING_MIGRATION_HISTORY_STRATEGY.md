# Reading Migration-History Strategy (Prod ledger 339)
**Status: NO-GO (blocker).** No prod SQL, no migration tracking changes, no `supabase db push --linked`, no history reset/fabrication. Evidence: `%TEMP%\opencode\migration-integration\{CANONICAL_MAPPING_ASSESSMENT.json,RECONCILIATION_AUDIT.md,READING_FINAL_RELEASE_ASSESSMENT.md}`.

## 1) Known issues (evidence)
- **339** prod migration records (latest `20261121000200`), no `20261126*`/`reading_*`.
- Mappings: **270 proven**, **1 strongly supported**, **68 unresolved** (`CANONICAL_MAPPING_ASSESSMENT.json`: counts/entries; unresolved include null/ambiguous ledger names, duplicates/invalid timestamps).
- **Unrecovered:** `20261105000000_homework_grade_null_safety.sql` (source unrecoverable from available sources per reconciliation audit; must not be invented).
- **Non-canonical:** `20261106000000_exam_starts_at` (content intent strongly supported from `20261105000000_exam_starts_at.sql`, exact versioned filename/canonical parity not recoverable).
- Duplicates/invalid historical timestamps and 215 legacy-format artifacts complicate CLI discovery; reliable linked dry-run not possible without complete defensible history.
- **`supabase db push --linked` unsafe** until full ledger parity proven (risk of replay/drift/mis-detect).

## 2) Strategy evaluation

### A. Recover missing historical migrations (GitHub, contributors, branches, releases, backups)
- **Feasibility:** **Partial/low for closure.** Broad searches already performed (git refs/branches/stashes, ab536b4, temp workspaces) per audit; `20261105000000_homework_grade_null_safety` remained unrecoverable. 68 unresolved/duplicates may yield some matches with wider external access; canonical parity for `20261106000000` uncertain.
- **Risks:** Time/effort; may remain incomplete; must avoid guessing.
- **Effect on future migrations:** If fully recovered + reconciled, enables trustworthy CLI state; otherwise no.
- **Required evidence:** Source SQL per version with provenance, hash/blob/commit, ledger name/version match, review vs prod behavior.
- **Recovery requirements:** Access to all org repos/forks, contributor machines, CI artifacts, release bundles, historical backups/exports.
- **Reversible:** Investigation yes; adopted files become repo artifacts (versioned).

### B. Reconcile history using only independently verified evidence
- **Feasibility:** **Partial now.** 270 proven + 1 strongly supported can be documented/bound; 68 unresolved and the two critical gaps prevent full parity. No fabrication/reset.
- **Risks:** Residual gaps keep CLI unsafe; overconfidence if misclassified.
- **Effect on future migrations:** Improves auditability but does not by itself make `db push --linked` safe.
- **Required evidence:** Per-version mapping with class/rationale (proven/strongly_supported/unresolved), hashes, and explicit gap register.
- **Recovery requirements:** Same evidence sources as A; owner decisions on accepting documented non-parity (without rewriting history).
- **Reversible:** Documentation/process changes reversible; does not alter prod ledger.

### C. Controlled manual deployment of 5 Reading migrations with accurate tracking entries, preserving unresolved discrepancies
- **Feasibility:** **Technically feasible but operationally high-risk.** Reading set is additive, deps validated, isolated PG17 evidence strong (`docs/READING_PG17_VALIDATION_EVIDENCE_2026-11-17.md`); apply/track can be done manually and accurately for these 5 only.
- **Data/deployment risks:** Partial/failed apply without verified restore → data-loss/downtime risk; out-of-band ledger drift; prod Auth/JWT/runtime and unexercised races unvalidated in prod-equiv; live dependency variance.
- **Effect on future migrations:** **Negative/complicated.** History remains inconsistent; future `db push/pull`, diff, repair may mis-detect or prompt harmful actions; requires continued manual discipline.
- **Required evidence:** Verified full-project recovery rehearsal, approved maintenance window, privileged access, exact hash-verified artifacts, and explicit reconciliation/recording plan for the 5 versions.
- **Recovery requirements:** Proven restore path (blocker today).
- **Reversible:** **Only via restore/PITR** if failure or defect; no down-migrations. Tracking entries are additional history (not a falsification if accurately recorded) but add to mixed state.

### D. Safe future CLI migration workflow without pretending historical inconsistencies resolved
- **Feasibility:** **Feasible as policy, not as a claim of parity.** Options: (1) keep `db push --linked` prohibited; use audited manual SQL + explicit, accurate tracking for any approved change, with read-only `migration list` checks; (2) long-term: migrate to a clean project/baseline **only** with full verified data/Auth/Storage/config migration and owner-approved cutover (major program, out of current scope) — not a history rewrite of prod.
- **Risks:** Human/process error in manual flow; long-term operational burden; clean-baseline migration carries its own migration risks.
- **Effect on future migrations:** (1) preserves safety but slows/complicates delivery; (2) can restore CLI safety if executed flawlessly (unproven here).
- **Required evidence:** Runbooks, approvals, change controls; for (2) complete parity/rehearsal evidence.
- **Recovery requirements:** As per C for any prod apply; as per full-project migration plan for (2).
- **Reversible:** Policy reversible; prod data changes only via restore/cutover rollback plans.

## 3) Comparison summary
| Strategy | Feasible now | Safe for prod now | Enables safe CLI `push --linked` | Primary blocker |
|---|---:|---:|---:|---|
| A Recover missing | Partial | N/A | Only if complete | Unrecovered/ambiguous sources, access |
| B Reconcile verified-only | Partial | N/A | No (gaps remain) | 68 unresolved + 2 critical gaps |
| C Manual deploy 5 (track only 5) | Technically yes | **No** (recovery unproven) | No | Recovery proof + history drift |
| D Safe workflow w/o pretending | Policy yes | Only with safeguards; deploy still NO-GO | No (unless full re-baseline later) | Discipline; re-baseline scope |

## 4) Recommended approach (no deployment recommended)
1. **Pursue A+B (prerequisite):** expand evidence recovery with owner-provided sources/access; produce/maintain a verified mapping register and explicit unresolved/gap list (do not fabricate). Target: credible closure or a formally owner-accepted, documented residual-risk position **without** rewriting/resetting prod history.
2. **Adopt D(1) immediately:** treat `supabase db push --linked` as prohibited; any future approved change must be manual, audited, hash-verified, with accurate tracking and read-only pre/post checks.
3. **Do not execute C now:** manual apply of Reading migrations remains **NO-GO** until (a) full-project recovery/restore rehearsal is independently verified and (b) migration-history handling is owner-approved with understood drift risks. Do **not** recommend deployment unless both major blockers have credible, independently verified solutions.
4. **Long-term (optional, separate decision):** evaluate clean-project re-baseline/migration only with full verification scope and approvals; not a substitute for (1)-(3).

## 5) Decisions for owner
- Provide access/sources for A or formally accept documented unresolved gaps (and consequences).
- Approve D(1) operating policy; prohibit CLI linked push.
- Defer/go/no-go on C only after verified recovery + explicit acceptance of history/operational risks.

## 6) Reconciliation update (2026-11-21, read-only)
- **New authoritative evidence tapped:** the prod ledger's statements column (applied SQL for 262/339 rows; empty for the 68 unresolved-era rows). Recorded text is cp437-mojibaked for non-ASCII (prod data verified clean); deterministic repair applied.
- **The 68 unresolved are now fully classified** (see docs/READING_MIGRATION_RECONCILIATION_2026-11-21.md): 64 STRONGLY SUPPORTED (version-exact unique local files), 1 PROVEN by content (0196 -> 0205_pet_collection_system.sql), 1 PROVEN-LEDGER-ONLY (0200 four_stage_homework; applied SQL recovered from ledger), 1 MARKER-ONLY (0198), 1 UNRECOVERABLE (homework_grade_null_safety; statements column empty = independent confirmation).
- **New drift finding:** 13 prior-"proven" local files do NOT match the applied SQL (5 wholesale); all 14 affected applied-SQL sets recovered to evidence. 3 ledger rows are comment-only markers (out-of-band applies). Duplicate groups 20260921000000/20260930000001 now content-PROVEN.
- **Verdict impact:** NO-GO reinforced — local migration set is not a faithful applied-history record; supabase db push --linked stays prohibited. A reconstruction path now exists (ledger archive + classified files + documented irrecoverables) pending owner approval.
