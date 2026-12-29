# PHASE 10 ENGINEERING PROMPT — O9 Implementation & Import Preparation

> Copy this prompt into a new session when the owner is ready. **Do not execute during Phase 9.**
> Context docs: `docs/vocabulary-library/o9-engineering-brief.md`, `import-runbook.md`, `owner-review-pack.md`, `final-qa-log.md`.

---

# DAVE ENGLISH ACADEMY — PHASE 10: O9 IMPLEMENTATION (Stage A/B) + IMPORT PREPARATION (Stage C)

You are implementing the approved alternate-translation support and preparing the vocabulary import. **Production writes require explicit owner authorization at the stated gates — treat every gate as hard.**

## Safety model — distinguish four environments
1. **Local development:** code edits, local reasoning, unit tests. Always allowed.
2. **Test/staging Supabase project** (`houmgtsywbxtgsccrkpi`, credentials in `phase4-test-credentials.local.json`): migrations M1/M2, RPC verification, UI smoke. Allowed after Stage A code review.
3. **Production database** (`usqzcsoolkbuxyiiawmx`): migrations and data changes ONLY after owner authorization at Gate P1 (Stage C).
4. **Production import authorization:** separate explicit owner act at Gate P2 (Stage C) — not implied by O8/O9.

## Stage A — O9 implementation (follow `o9-engineering-brief.md` §2 exactly)
- Inspect the current repository first; do not trust the brief blindly (file line numbers may have drifted).
- M1: `supabase/migrations/<timestamp>_search_dictionary_unified_v3_alternates.sql` — drop+create the RPC with 3 additive columns (`alternate_translations`, `usage_note`, `matched_on`), extend dictionary-branch WHERE/rank via `unnest(alternate_translations)`, re-apply the revoke/grant trio.
- M2: additive columns in `get_next_dictionary_words` + `get_due_dictionary_reviews` (introspect current bodies first).
- F1: `SenseList` component in `src/features/dictionary/components/shared.jsx` (parses `pos:` prefixes; tolerant of malformed entries; `lang="uz"`; aria-label).
- F2/F3: wire SenseList into SearchTab, WordsTab, Learn/Review cards in `DictionaryTabs.jsx` / `Dictionary.jsx`.
- F5: extend `tests/dictionary-p0.test.mjs` per brief §4 (6 test cases).
- Regenerate `supabase/production-types.ts`.
- Verify: primary translations byte-identical; SRS/favorites/games/grading code paths untouched (assert via test 6); zero primary-match ordering regressions.

## Stage B — O9 acceptance testing (pass/fail)
1. On the TEST project: apply M1/M2; run all 6 tests — all must pass.
2. Search `sevgi` → returns `love` with `matched_on='alternate'` (fixture required).
3. Regression snapshot: v2-vs-v3 identical for 20 primary-only queries.
4. UI smoke on staging build: 0/1/3 alternates, malformed alternate, mobile viewport.
5. Rollback drill: recreate v2 RPC body from migration history; re-run tests against v2; confirm clean revert. Document the drill in the ledger.
**O9 closes ONLY when all pass and the owner signs off. Any failure → fix or rollback; do not proceed to Stage C.**

## Stage C — Import preparation (NO production writes)
1. Verify import-runbook preconditions A1–A9 one by one; report each with evidence.
2. Confirm owner approvals (O8) cover the batches being imported and the open decisions (O1, O3, O10, O11, O13, O15, O16) are resolved.
3. Prepare checkpoint C1 artifacts: DDL script (Phase-3 Deliverable-8), topic seed list, pre-import snapshot commands, ledger rows.
4. **Gate P1:** request explicit owner authorization for production migration. Stop.
5. **Gate P2:** request explicit owner authorization for data import. Stop.
Do not conflate P1/P2 with O8/O9.

## Deliverables
Implemented O9 (M1, M2, F1-F3, F5, types), test results, ledger entries, staging evidence, C1 package, gate requests.

## Efficiency
Reuse the brief and scripts; inspect only touched files; batch verification queries; log every row-count transition.
