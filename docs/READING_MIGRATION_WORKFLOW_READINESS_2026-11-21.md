# Migration Workflow Readiness — 2026-11-21

**Scope:** validate the permanent-workflow design (`docs/READING_MIGRATION_RECONSTRUCTION_STRATEGY_2026-11-21.md`, Phase 3) against real evidence. **No production migrations were applied or tracked; `db push --linked` was not run** (only the read-only `migration list`). Scratch worktrees live in `%TEMP%\migration-workflow-scratch-20261121\` with **scratch-local `.temp` links** (production untouched; repo untouched). Evidence: `C:\Users\miste\.local\dave-academy-recovery-2026-11-21\workflow-readiness-20261121\`.

## 1. A1 archive provenance & integrity — PASS (re-verified today)

`verify_a1_archive.py` re-run: **PASS** — 1,048/1,048 manifest re-hashes, 524/524 byte-compares, 48/48 cp437 round-trips, coverage 262 + 77 = 339 disjoint versions, all classified. The archive (`applied-history-archive-20261121-203355`) preserves raw ledger statement arrays, separately-stored repaired text, per-version provenance, and the full register.

## 2. Fingerprint drift detection — PASS (demonstrated)

Whitespace/comment/semicolon-insensitive fingerprint of ledger statements vs local file:
- `20260921000000_groups_table.sql`: file fingerprint == ledger fingerprint (`0084039017edf183`) — match.
- Tampering the file with **executable** content (`select 1;`) changes the fingerprint → **detected** (`64bfb6f9cead996d`).
- Comment-only edits are intentionally fingerprint-neutral (normalization documented) — content-level changes are what the check guards.

## 3. Naming / timestamp validation — PASS (validator works; current tree fails by design)

Validator (`workflow_checks.py`) over the **active repo migrations dir (348 SQL files)**:
- `^\d{14}_[a-z0-9_]+\.sql$`: **127 valid, 221 invalid** (legacy `0NNN_name.sql` era + artifacts) — the validator correctly flags the known 215-legacy + non-canonical set.
- Duplicate-timestamp detection: **5 duplicate groups found** (`20260921000000`, `20260930000001`, `20261005000000`, `20261104000000`, `20261105000000` — exactly the reconciliation's dup groups).
- Timestamp monotonicity: file order is strictly increasing ✓.

## 4. Pending-migration assertions (scratch worktrees, read-only `migration list`)

Remote ledger = 339 versions (311 matched + 28 remote-only in variant A). Parsed results (`evidence/migration_list_parsed.json`):

| Variant | Tree | "Both" | **Local-only (would-be PENDING)** | Remote-only |
|---|---|---:|---|---:|
| A | current repo `supabase/migrations/` (348 files) | 311 | **25** = 5 Reading + **20 unledgered** | 28 |
| B | clean candidate (143) + 5 Reading | 123 | **25** (same set) | 216 |

**The 25-version pending set is identical in both variants — and it is NOT just the 5 Reading migrations.** Under a hypothetical `db push`, the CLI would attempt to apply all 25: the 5 Reading migrations **plus 20 already-applied-but-unledgered migrations** (`20261007000000`, `20261008000000`, `20261013000004`, `20261014000000`, `20261015000000`, `20261017000000`, `20261019000000`, `20261105000001`, `20261109000000`, `20261110000000`, `20261113000000`, `20261114000000`, `20261115000000`, `20261116000000`, `20261118000000`, `20261120000000`, `20261120000002`, `20261122000000`, `20261123000000`, `20261125000000`) — i.e. **historical replay risk, now proven with the CLI's own listing**.

## 5. The unledgered 20 — what they are

Direct check: the ledger contains **none** of these 20 versions (`ledger_check_localonly.json` → `[]`; ledger = 339 rows = 215 legacy short versions + 124 `2026*` timestamps). Yet their effects live in production — verified exemplar: `20261007000000_game_level_advancement_9_of_10.sql` defines `submit_game_round(uuid, text, jsonb)`, which **exists in prod today** (`prod_submit_game_round.json`). They are the same **applied-out-of-band** pattern as the 3 marker-only ledger entries, but without even a marker row. Classification for the register: **applied-unledgered (effect verified in prod for sampled entries; full per-file verification = 20 catalog spot-checks)**.

## 6. Can the CLI operate safely without rewriting/misrepresenting history?

- `migration list` (read-only) is safe **today** and is now a validated drift check: its pending set must equal exactly the intended set before any deploy.
- `db push` is **unsafe with every existing file tree** (proven above: 20 replay candidates). It can only become safe after: (a) A2 activation (all 339 ledger versions present locally with content-faithful files, pending = Reading 5), **and** (b) the 20 unledgered local files + `0126b` + 6 `PROD_RECONCILED_*` + legacy `0223` **isolated out of CLI scope**, **and** (c) the gates from the reconstruction strategy (recovery rehearsal, parse validation, archived dry-run, explicit approval).
- `supabase link` in a scratch workdir writes only that workdir's `.temp` — verified safe pattern (used here; repo link untouched).

## 7. Required treatment of unrecoverable & marker-only versions (validated design)

- **Unrecoverable (`20261105000000 homework_grade_null_safety`)**: in any reconstructed tree, a **tripwire file** (comment header + `raise exception`, zero executable SQL) so a fresh-install attempt fails loudly; never fabricated; never replayed against prod (version exists in ledger, so push never touches it).
- **Marker-only (0164, 0198, 20261001000001)**: reconstructed files reproduce the ledger's comment-only content exactly (no executable SQL); their real out-of-band SQL remains archived as "presumed, unproven".
- **Applied-unledgered (the 20)**: remain in the archive with their local files; excluded from any CLI-discovered scope so they never appear as pending; register entry records the prod-effect verification.

## 8. Verdict

- **Workflow tooling (fingerprinting, naming/duplicate validation, pending assertions, read-only `migration list`): READY — all demonstrated working.**
- **CLI linked-push readiness: NOT READY — replay risk proven (25 ≠ 5 pending set).** Requires the gated A2 + isolation path from the reconstruction strategy; until then the manual audited procedure is the only sanctioned deployment channel, and Reading stays NO-GO per the standing gates.
