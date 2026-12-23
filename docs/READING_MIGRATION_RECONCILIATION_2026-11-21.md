# Migration-History Reconciliation — 2026-11-21 (Read-Only)

**Production:** `usqzcsoolkbuxyiiawmx`. **Scope:** classify all 339 production migration-ledger versions — with emphasis on the 68 previously-unresolved mappings — using a newly-tapped authoritative evidence source. **No production writes; no `db push`; no history changes; no fabrication.**
**Evidence (new, nothing overwritten):** `C:\Users\miste\.local\dave-academy-recovery-2026-11-21\migration-reconciliation\` (`evidence/`, scripts, logs; SHA-256 manifest at `evidence\SHA256SUMS_migration_reconciliation_20261121.txt`).
**Prior work extended (not repeated):** `%TEMP%\opencode\migration-integration\` (13-Nov-26: `CANONICAL_MAPPING_ASSESSMENT.json` — 270 proven / 1 strongly supported / 68 unresolved by filename/name matching; `RECONCILIATION_AUDIT.md`) and `docs/READING_MIGRATION_HISTORY_STRATEGY.md`.

## 1. New evidence source: the ledger's `statements` column

`supabase_migrations.schema_migrations` (339 rows) columns: `version, statements (text[]), name, created_by, idempotency_key, rollback`. The **`statements` column stores the actual applied SQL for 262 of 339 rows** (~1.76 MB); `created_by`/`rollback`/`idempotency_key` are empty project-wide. The 13-Nov-26 reconciliation mapped by filename/name only — the applied-SQL content had not been used. All 68 unresolved rows were checked against it: **65 of 68 have EMPTY statements** (legacy era predates statement recording); 3 (`0196`, `0198`, `0200`) have statements.

## 2. Encoding finding (verified, material)

Recorded statement text for non-ASCII content is **cp437-mojibaked** (UTF-8 bytes decoded through the OEM codepage at record time; e.g. `—` stored as `ΓÇö`, `🦉` as `≡ƒªë`). Verified **not** a capture artifact (round-trip probe with Unicode literals returned clean through the same pipeline; `evidence\encoding_probe.raw.json`). Prod **data** was probed and is **clean** (`pet_definitions` em-dashes render correctly; `evidence\prod_unicode_probe_petdefs.raw.json`) — i.e. the SQL executed correctly; only the ledger's recorded *text* is mangled. A deterministic cp437→UTF-8 repair was applied before all comparisons (`repair_mojibake()` in the evidence scripts; strict repair succeeded on all tested rows).

## 3. Method

1. Fingerprint = SHA-256 of comment-stripped, whitespace/semicolon-insensitive SQL (robust to the CLI's statement splitting and to mojibake after repair).
2. Compared every with-statements ledger row against **all** local `.sql` files: repo `supabase/migrations/` + the preserved 13-Nov-26 integration tree (`migrations_original_backup`, `migrations_unresolved_preserved`).
3. **Harness validation:** of 258 name-matched rows with statements, **243 content-agree** (94.2%); the 15 disagreements are themselves findings (below), not harness errors (marker-only and drift rows verified manually).
4. Prior classification retained as baseline; every change is evidence-backed and recorded per-version.

## 4. Result: full 339-version classification

| New class | Count | Meaning |
|---|---:|---|
| **PROVEN** | 256 | 245 with statements: applied SQL **content-exact** matches a local file (incl. one version-drift case, §5.3); 11 name+version-matched rows whose statements column is empty (content-unverifiable) |
| **PROVEN-LEDGER-ONLY** | 14 | Applied SQL **preserved in the ledger and recovered to evidence**; **no local file matches** (13 prior-"proven" files drifted + `0200` from the unresolved set) |
| **STRONGLY SUPPORTED** | 65 | Statements empty; no ledger name; exactly one local file with the exact version number (58 legacy `0137–0195` + 6 timestamped) — or `exam_starts_at` (intent-matched) |
| **MARKER-ONLY** | 3 | Ledger stores a **comment-only marker** (`0164` "SUPERSEDED BY 0172", `0198` "applied via direct SQL", `20261001000001` "applied via Management API"); real SQL was applied out-of-band and is not in the ledger |
| **UNRECOVERABLE** | 1 | `20261105000000 homework_grade_null_safety`: statements **empty** (independent confirmation) + exhaustive git/filesystem search negative; must not be invented |

**The prior 68 unresolved are now fully classified:** 64 → STRONGLY SUPPORTED (version-exact unique local files); 1 → PROVEN (`0196 pet_collection_system` — after encoding repair its applied SQL exactly equals `0205_pet_collection_system.sql`); 1 → PROVEN-LEDGER-ONLY (`0200 four_stage_homework` — 65 statements/20 KB recovered to `evidence\applied_sql_0200_four_stage_homework.sql`, no local file matches ≥0.80); 1 → MARKER-ONLY (`0198`); 1 → UNRECOVERABLE (`homework_grade_null_safety`).

## 5. Material new findings

1. **13 prior-"proven" mappings are not content-true:** the local file differs from what production actually applied. Severity ranges from minor (≥0.98 similarity: 8 rows, e.g. `20260902000000` 0.9944) through moderate (5 rows, 0.73–0.97) to **wholesale replacement** (<0.30: `20260920000001`, `20260927000000`, `20260929000000`, `20261002000000`, `20261121000100`, `0204`, `0207`). The applied SQL for all 14 PROVEN-LEDGER-ONLY rows is recovered in `evidence\applied_sql_*.sql` (13 + `0200`).
2. **Out-of-band apply pattern evidenced:** three ledger entries record only marker comments — production SQL was applied via direct SQL/Management API with the ledger entry added as a bookmark (`0164`, `0198`, `20261001000001`). Their local files were never applied under those versions.
3. **Version drift demonstrated:** ledger `0196 pet_collection_system` = file `0205_pet_collection_system.sql` (exact after repair). Ledger `0205` (same name) is a **different, larger iteration** (sim 0.926) preserved **only** in the ledger — pet_collection_system was applied twice with changed content.
4. **Duplicate-timestamp groups:** `20260921000000` → `groups_table.sql` and `20260930000001` → `fix_picture_word_whitelist.sql` are now **content-PROVEN** (prior: medium/medium-high inference); their rival files (`speed_challenge_vocab_diversity`, `level_labels`) are definitively not what those versions applied. `20261005000000` (`anagram_builder_game`) and `20261104000000` (`homework_revoke_dormant_quiz_rpcs`) have empty statements — name-matched PROVEN (content-unverifiable), rivals unmapped, as before.
5. **`homework_grade_null_safety` (20261105000000) confirmed unrecoverable from a second independent source:** the ledger's statements column — which would have settled it — is empty for this row. Local `20261105000000_fix_student_deletion_fkeys.sql` and `20261105000000_exam_starts_at.sql` are distinct, unmapped-to-this-version files.
6. **`20261106000000 exam_starts_at` remains STRONGLY SUPPORTED:** statements empty; content intent from `20261105000000_exam_starts_at.sql` (adds `exams.starts_at`); exact canonical parity unprovable from available sources.

## 6. What can now be genuinely recovered

- **262/339 applied SQL texts are recoverable verbatim from the ledger** (with deterministic cp437 repair where needed) — including all 14 drifted/marker-adjacent cases. 15 extracts already saved as evidence (the 14 PROVEN-LEDGER-ONLY + `0196` twin + `0198`/`0200`/`0205` for analysis).
- **Reconstruction path (owner-approval required, no prod writes):** build a verified applied-history archive from ledger statements + the 64 STRONGLY SUPPORTED version-exact files + 11 name-proven no-statement files, explicitly marking the 3 marker-only entries and the 1 unrecoverable gap. This would give a defensible `migration list`/dry-run baseline **without fabricating anything**.
- **Still not recoverable:** exact SQL for the 77 statement-less rows (of which 76 have version/name-mapped candidate files; 1 — `homework_grade_null_safety` — has none).

## 7. Impact on the deployment verdict

- **NO-GO is reinforced, not relaxed.** The local migration set is demonstrably **not a faithful record** of applied history (15 content mismatches, 3 markers, 1 unrecoverable). A linked CLI `push`/dry-run comparing against local files could mis-detect drift and prompt harmful re-application. `supabase db push --linked` remains **prohibited**.
- The Reading deployment gates (migration history, Auth/JWT, recovery, explicit approval) remain unresolved. The ledger-statement archive materially improves the migration-history gate's outlook but does not by itself satisfy it.

## 8. Register

Per-version register (all 339): `evidence\migration_reconciliation_register.json` and `.csv` (columns: version, ledger_name, prior_cls, new_cls, statements, repair, basis). Analysis scripts: `list_unresolved.py`, `match_ledger_statements.py`, `analyze_details.py`, `analyze_drift.py`, `match_repair_aware.py`, `extract_applied_sql.py`, `build_register.py`, `crosstab.py` (in the reconciliation dir). Key evidence files: `ledger_full_statements.utf8.json` (raw ledger dump), `unresolved_ledger_rows.json`, `statement_matches_repair_aware.json`, `diff_ledger_0196_vs_0205.txt`, `encoding_probe.raw.json`, `prod_unicode_probe_petdefs.raw.json`, `applied_sql_*.sql` (14 recovered applied-SQL sets + twin analyses).
