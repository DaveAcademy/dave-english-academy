# Migration-History Reconstruction Strategy — 2026-11-21 (Proposal, Not Executed)

**Production:** `usqzcsoolkbuxyiiawmx`. **Status of this document:** a design proposal only. **No migration-history change, file move, file replacement, or production write is authorized or performed by it.** Reading deployment remains **NO-GO**.

**Inputs (all preserved, evidence-backed):**
- Per-version register (all 339): `C:\Users\miste\.local\dave-academy-recovery-2026-11-21\migration-reconciliation\evidence\migration_reconciliation_register.{json,csv}`
- Applied-SQL extracts (15 of 262 recoverable sets already saved): `evidence\applied_sql_*.sql`, `ledger_statements_*.sql`
- Reconciliation narrative: `docs/READING_MIGRATION_RECONCILIATION_2026-11-21.md`
- Prior strategies: `docs/READING_MIGRATION_HISTORY_STRATEGY.md` (A–D evaluation)

**Classification recap:** 256 PROVEN (245 content-exact vs applied SQL, 11 name+version-only), 14 PROVEN-LEDGER-ONLY (applied SQL recovered from ledger; local file differs — 5 wholesale), 65 STRONGLY SUPPORTED (version-exact unique local files; ledger statements empty), 3 MARKER-ONLY (comment-only ledger entries; SQL applied out-of-band), 1 UNRECOVERABLE (`20261105000000 homework_grade_null_safety`).

**Common facts that constrain every approach:**
1. The production ledger is authoritative and **must never be edited, reset, or deleted**.
2. The CLI tracks **versions only** (no checksums) in `schema_migrations`; `migration list` compares version sets; `db push` applies only files whose versions are absent from the ledger.
3. Reconstructed historical files can align CLI state but can **never be certified as a fresh-install recipe**: the ledger's statement arrays are CLI-parsed splits (join fidelity unproven for all 262), one migration is unrecoverable, and many historical migrations are point-in-time data corrections that must not be replayed.
4. No approach may touch production until the **verified backup/restore rehearsal gate** is passed (currently unproven: PITR off, no listed backups).
5. Artifacts with no ledger row (`0126b_secure_achievement_evaluator.sql`, 6 `PROD_RECONCILED_*`, legacy `0223_expose_paid_through_date.sql`) must be **isolated out of any CLI-discovered directory** before any approach that lets the CLI scan files — otherwise they surface as phantom "pending" migrations.
6. The 5 Reading migrations (`20261126000*`) are intentionally absent from the ledger (pending) and are the only legitimate future "pending" set.

---

## Approach A — Reconstruct local files from exact production ledger statements

**A1 (archive form — recommended now):** extract all 262 statement-sets into a verified applied-history archive outside `supabase/migrations/` (e.g. `docs/migration-history-archive/` or a preserved `.local` path), one file per version, named `<version>_<ledger_name>.sql`, each carrying a header with version, ledger name, repair method, and SHA-256 of both the raw and repaired text. The 77 statement-less versions get pointer files referencing their classified local file (11 PROVEN-name, 65 STRONGLY SUPPORTED) or a marker/unrecoverable note (3+1). Register CSV ships alongside. Zero CLI impact; pure evidence.

**A2 (active-dir alignment — gated, optional future step):** after A1 + artifact isolation + owner approval, make the CLI-discovered `supabase/migrations/` contain exactly one file per ledger version: 262 reconstructed-from-ledger files, 77 adopted classified files (each header-marked with provenance class), 3 marker files reproducing the ledger's comment-only content, and 1 **tripwire** for `homework_grade_null_safety` containing no SQL except a `raise exception` guard (so a fresh-install attempt fails loudly instead of silently skipping an unknown effect). Drifted local files are archived, never deleted.

**Per-class handling (A):** 14 PROVEN-LEDGER-ONLY → files replaced by exact ledger SQL (originals archived; version drift documented, e.g. ledger `0196` ↔ file `0205_pet_collection_system.sql` normalized by content with an alias note). 65 STRONGLY SUPPORTED → adopted as-is with "content-unverifiable" provenance headers. 3 MARKER-ONLY → marker files matching the ledger exactly; their real-SQL local files archived as "presumed out-of-band SQL, unproven". 1 UNRECOVERABLE → tripwire (no fabricated SQL).

**Preserves exact prod schema/history?** Prod: untouched (ledger never modified). History *record* becomes content-faithful for 262/339 + documented for the rest — the most faithful achievable from available evidence. Fresh-install reproduction: **not certified** (fact 3).

**CLI effect:** `migration list` becomes coherent (339 applied, 5 Reading pending) once artifacts are isolated; `db push` becomes *technically* meaningful but **remains prohibited** until the recovery gate + explicit approval + dry-run review. Normal workflows (new migrations, `db pull`-style checks) operate on a clean slate.

**Risks:** statement-join infidelity in some of the 262 (mitigation: spot-parse every reconstructed file with psql in a disposable local PG17 — no prod); encoding-repair residuals (mitigation: strict-repair-only policy, loose repairs flagged and human-reviewed); isolation mistakes exposing phantom pendings (mitigation: pending-set assertion = exactly 5 Reading); human misconception that reconstructed history can be replayed (mitigation: headers + tripwire + docs).

**Prerequisites:** A1 complete; artifact isolation (owner-approved moves); disposable PG17 parse validation of all 262; recovery-rehearsal gate passed; owner approval for A2 specifically.

**Rollback:** current `supabase/migrations/` archived in full (pattern: `migrations_original_backup`); all changes on a dedicated git branch; prod ledger untouched — rollback = restore directory/branch. Trivially reversible because nothing touches production.

**Independent verification:** fingerprint harness re-run must show 100% coverage (262 content-exact + 77 documented); disposable-cluster parse pass 262/262; from a **scratch workdir link** (local `.temp` only), read-only `migration list` shows exactly 339 applied + 5 pending; `db push --dry-run` output reviewed and archived (no execution).

---

## Approach B — Verified baseline + reconciled-exceptions register (no file surgery)

**What it is:** accept the production ledger as the system of record; publish the **applied-history archive (A1)** and the **per-version register** as the canonical history documentation; isolate non-canonical artifacts; adopt a **forward-only protocol**: every future migration is clean (Phase 3 rules), applied via an audited procedure, and verified against the ledger immediately after apply. Local historical files stay physically as-is (or isolated per the already-documented plan); their discrepancies are carried by the register instead of by file surgery.

**Per-class handling (B):** 14 PROVEN-LEDGER-ONLY → register declares the ledger SQL authoritative and the local file non-canonical (with similarity); nothing replaced. 65 STRONGLY SUPPORTED → register carries the version-exact file as presumptive with "unverifiable" flag. 3 MARKER-ONLY → register documents the out-of-band apply and the marker text. 1 UNRECOVERABLE → register carries the gap with the two independent negative evidences (git search; empty statements column).

**Preserves exact prod schema/history?** Prod: untouched. History record: faithful (ledger + archive) but the CLI-discovered file tree remains inconsistent with the ledger — deliberately.

**CLI effect:** `migration list` stays noisy/misleading (local version set ≠ ledger set by construction); `db push` **stays prohibited** (its pending-set computation is untrustworthy against this tree); all future applies proceed manually per Phase 3. This is the lowest-risk posture but perpetuates manual discipline.

**Risks:** ongoing human error in manual applies; CLI outputs misunderstood by future maintainers; drift between register and reality if discipline lapses.

**Prerequisites:** A1 extraction; register publication; isolation decision; Phase 3 workflow adoption.

**Rollback:** documentation-only; reversible by definition.

**Independent verification:** register cross-checked against ledger counts (339) and class totals; archive fingerprints recomputed; periodic re-verification (Phase 3 §7).

---

## Approach C — Controlled manual apply-and-track for unreconstructable exceptions

**What it is:** an exception protocol, not a full strategy: for versions whose SQL cannot be reconstructed (the 1 UNRECOVERABLE; effectively the 3 MARKER-ONLY whose real SQL is unknown), declare their effects **applied and permanently undocumented-at-SQL-level**; never replay them; on any future re-baseline (separate program), handle those versions by explicit manual steps derived from **current schema introspection** (never invented SQL), each individually approved. All future normal changes follow the Phase 3 manual apply-and-track procedure: write migration file → verify fingerprint vs ledger post-apply → record version accurately.

**Per-class handling (C):** 14 PROVEN-LEDGER-ONLY and 65 STRONGLY SUPPORTED are *not* exceptions (their SQL is known/presumed) — they are simply never replayed. 3 MARKER-ONLY → permanent exceptions (never replayed; re-baseline manual steps from introspection). 1 UNRECOVERABLE → permanent exception with an **unknown-effects register entry**; any re-baseline must introspect current schema to infer what the missing migration must have done, and document that inference as inferred (not historical).

**Preserves exact prod schema/history?** Prod: untouched. History: honest but with permanent, explicit holes; no parity claims.

**CLI effect:** same as B (push prohibited; manual discipline).

**Risks:** knowledge attrition (the unrecoverable gap becomes folklore unless the register is maintained); re-baseline far in the future may lack context; manual applies risk human error (mitigated only by Phase 3 checks).

**Prerequisites:** register maintained as living document; owner sign-off on the permanent-gap acceptance.

**Rollback:** documentation-only.

**Independent verification:** annual (or pre-release) re-verification that the exception register still matches the ledger and that no exception file crept into CLI-discovered scope.

---

## Comparison matrix

| Question | A (A1+A2) | B (baseline+register) | C (exception protocol) |
|---|---|---|---|
| 14 PROVEN-LEDGER-ONLY | Files replaced with exact ledger SQL; originals archived | Ledger authoritative; files marked non-canonical in register | Not exceptions; never replayed |
| 65 STRONGLY SUPPORTED | Adopted version-exact, flagged unverifiable | Registered as presumptive, flagged | Never replayed |
| 3 MARKER-ONLY | Marker files match ledger; real SQL archived unproven | Registered out-of-band | Permanent exceptions |
| 1 UNRECOVERABLE | Tripwire file (raise exception; zero SQL) | Registered gap | Permanent exception; re-baseline via introspection |
| Exact prod schema/history preserved? | Prod untouched; record content-faithful (262 exact + documented rest); fresh-install NOT certified | Prod untouched; record faithful via ledger+archive | Prod untouched; permanent holes |
| `migration list` | Coherent (339 applied + 5 Reading pending) after isolation | Noisy by construction | Noisy |
| `db push` / CLI workflows | Technically coherent, still gated (recovery + approval + dry-run) | Prohibited; manual only | Prohibited; manual only |
| Key risk | Join/repair fidelity; phantom pendings; replay misconception | Permanent manual discipline | Knowledge attrition |
| Rollback | Directory/branch restore (prod untouched) | Trivial (docs) | Trivial (docs) |
| Verification | 100% fingerprint coverage + parse pass + scratch `migration list` + dry-run review | Register vs ledger audits | Periodic register audit |

## Recommendation

1. **Execute A1 + B now** (evidence-only, no CLI impact): extract all 262 statement-sets to the verified archive; publish the register; isolate artifacts (owner-approved file moves only); adopt Phase 3 forward-only workflow.
2. **Keep A2 as a gated future step:** only after (a) verified backup/restore rehearsal, (b) disposable-cluster parse validation 262/262, (c) scratch-workdir `migration list` showing exactly the 5 Reading pendings, (d) archived `--dry-run` review, and (e) explicit owner approval. Until then `db push --linked` remains prohibited.
3. **Adopt C as the embedded exception protocol** for the 3 marker-only + 1 unrecoverable versions inside whichever posture is active.

## Phase 3 — Permanent workflow (prevents recurrence)

**3.1 File↔ledger verification (mandatory, every migration).** After every apply: fetch the new ledger row (read-only), compute the whitespace/comment/semicolon-insensitive fingerprint of the file and of the ledger statements (with the cp437 repair helper), and require **exact match** — this single check would have caught every drift found in 2026-11-21 and the cp437 corruption at apply time. Offline variant: compare against a dated ledger snapshot export (`migration list --json` or a `schema_migrations` SELECT). Scripted (Node or Python) so it can run in CI; output archived.

**3.2 Naming and timestamp controls.** Enforce `^\d{14}_[a-z0-9_]+\.sql$`; timestamps strictly greater than the ledger's max version; strictly increasing; **no duplicates** (pre-commit/CI check); no renames after apply; no documentation-only or `PROD_RECONCILED_*` files inside `supabase/migrations/`; one logical change per file; every file begins with a header stating intent and rollback posture.

**3.3 Pre-deployment drift checks (read-only).** (a) `migration list` from a scratch-linked workdir — expect exactly the intended pending set; (b) fingerprint parity of to-be-applied files vs ledger absence; (c) schema expectation diff (pg_dump of a disposable PG17 that replayed the pending set against the last baseline) — structural only; (d) RLS/policy invariants (e.g. public policy count, FORCE RLS set) unchanged except by design; (e) review gate with SHA-256 manifest of the pending files, recorded in the change ticket.

**3.4 Safe deployment procedure.** Preferred channel once gates pass: `supabase db push --linked` (it records statements in the ledger) applied in a maintenance window after the verified backup/restore rehearsal; one migration batch per change ticket; interim channel (until A2 activation) = manual audited apply: execute the exact file content (bytes verified), then immediately INSERT the accurate ledger record **with statements recorded in correct UTF-8** and run check 3.1 — any mismatch (including mojibake) blocks completion and triggers investigation. Never mix channels for one version. Homework tables are protected: no migration may touch them without a dedicated approved ticket (module isolation rule).

**3.5 Post-deployment verification.** Ledger row present (version, name, statements, fingerprint match); object-count and policy-count deltas match the migration's declared scope; functional smoke of affected RPCs/tables (student + teacher + anon contexts); app health check; evidence (queries + outputs) attached to the change ticket.

**3.6 Recovery and rollback documentation.** A `docs/MIGRATION_OPERATIONS_RUNBOOK.md` maintained with: pre-apply backup verification steps (currently a **blocker** — no evidenced restore path), per-migration rollback strategy (compensating SQL where safe, otherwise restore), the exception register pointer, and the decision tree for failed applies (retry vs reverse vs restore). The recovery/restore rehearsal gate from the recovery program feeds this runbook; deployment remains **NO-GO** while it is unproven.

**3.7 Recurrence guards.** Quarterly re-run of the fingerprint harness over the whole ledger vs the active tree (drift alarm); the register and archive updated only via reviewed commits; any manually-applied emergency change must still produce a migration file + ledger record within the same change ticket (no out-of-band applies — the exact practice that produced the 3 marker-only entries and the cp437 corruption).

---

## Explicit non-execution statement

This document proposes only. It performs **no** file moves, replacements, deletions, ledger writes, or production access beyond the read-only evidence already gathered. Every activation step above (A1 extraction, isolation, A2, any future apply) requires separate explicit owner approval. Reading deployment remains **NO-GO** until migration-history, Auth/JWT, recovery, and approval gates are resolved.
