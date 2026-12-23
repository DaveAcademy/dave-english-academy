# Phase 1.10 — Adversarial QA & Failure-Recovery Report

**Date:** 2026-11-25 · **Branch:** `feature/vocabulary-library-owner-review` @ `38f79aa` · **All tests actually executed; no staging/production access.**

## 1. Tests attempted
Adversarial suite `tests/adversarial.test.mjs` — 15 cases: decision-record attacks (missing fields, unknown keys, q2-as-string, empty/whitespace values, case variations, malformed/truncated JSON, duplicate keys, Unicode-corrupted enums, nonexistent batches), executor output validation (no-APPROVED-without-complete, refusal leaves no artifacts), orchestrator stale-artifact cleanup, repeated-execution determinism. Plus the 5 existing suites (97 total checks after fixes).

## 2. Failures discovered (all reproduced, all fixed)

| # | Defect | Impact | Fix | Regression test |
|---|---|---|---|---|
| F1 | **Validator flagged MISSING fields as invalid** (`undefined !== null` bug) — a record with omitted keys exited 1 instead of VALID-incomplete | Inconsistent with null=incomplete design; false alarms | Nullish handling (`!= null`) in all field checks | adversarial: missing-fields test |
| F2 | **Validator's `allRecorded` had the same bug** — a record with d1/d2/q3/q4 *omitted* reported "VALID — complete" | False readiness signal | Same fix in `allRecorded` | adversarial: unknown-keys + missing-fields |
| F3 | **Executor accepted incomplete records without `--preview`** (`allRecorded` omitted d2) — d2=null sailed through with exit 0 | Fail-closed violation | d2 added to `allRecorded` | adversarial: incomplete-refuses test (exit 2, no artifacts) |
| F4 | **Orchestrator left stale APPROVED artifacts after a failed run** (cleanup ran at step 2, after step-1 could fail) | Stale APPROVED manifest could be mistaken for current approval evidence — the highest-severity finding | Cleanup moved to **step 0**, before validation | adversarial: stale-artifact test |
| F5 | **Nested `node --test` suppressed by Node's recursive-run detection** — orchestrator's suite children produced empty output and "failed" whenever the orchestrator ran inside an outer test process | False suite failures / false readiness confusion | Suites run directly (`node <file>`, no nested runner); pass/fail by **exit status** (output parsing removed) | adversarial: repeated-execution test now passes consistently |
| F6 | Executor output rows lacked POS/CEFR enum validation | Corrupted source could emit invalid values silently | Enum checks added to output validation | covered by full-suite runs |
| F7 | `esc()` would emit embedded newlines that the line-based reader cannot parse | Round-trip corruption risk | Newlines normalized to `' / '` at generation | (documented; no corpus row triggers it) |
| F8 | Unknown decisions-record keys silently ignored | Typos (`q1_aply…`) unnoticed | Loud WARNING in validator + executor (not rejected — forward-compatible) | adversarial: unknown-keys test |

## 3. Reproduction notes
- F1/F2: run `validate-decisions.mjs` on `{"q1_apply_recommendations":true,"q2_batch_approvals":{…all true…},"q1_aply_recommendations":true}` (typo) — pre-fix output showed "VALID — complete" despite d1/d2/q3/q4 being *absent*.
- F3: run the executor on FULL-minus-d2 → pre-fix: exit 0 + PREVIEW manifest; post-fix: exit 2.
- F4: seed `out/approved-manifest.json` = `{"status":"APPROVED"}`, run the orchestrator with an invalid record → pre-fix: stale manifest survived; post-fix: removed at step 0.
- F5: run the orchestrator from within `node --test tests\*.test.mjs` → pre-fix: child suite output empty + "skipping running files" warning; post-fix: suites run directly with exit-status verdicts.

## 4. New regression tests
`tests/adversarial.test.mjs` — 15 cases (record attacks ×10, executor output ×2, orchestrator cleanup + determinism ×2, preview ×1). Fixed harness defects of its own along the way (stderr capture on success, missing out-dir mkdir).

## 5. Final test totals
**97 pass / 0 fail** across 6 suites (o9-alternates, dictionary-p0, business-logic, import-candidates, build-approved-dataset, adversarial + decision-validation). Build: PASS (unchanged app code since Phase 1.4). Independent confirmations: validator refuses the untouched null record; all five dataset raw-byte hashes match the Phase 9 audited revision (drift safeguard now executes and passes).

## 6. Import & rollback safety review (static, no execution)
- `rollback-o9.sql`: create-or-replace only — **cannot delete data**; search v2 body referenced from migration history (no duplication drift).
- Runbook C3 rollback: DELETE by captured `returning id` list — cannot remove pre-existing rows.
- C2 rollback: pre-import snapshot restore — additive columns only.
- Unique-constraint backstop (`lower(english)`) makes duplicate imports fail loudly.
- Environment targeting: executor/tests are repo-local (no DB); `supabase db query --linked` targets **production** — read-only-only rule documented in `staging-access-diagnostic.md`.

## 7. Approval-integrity assessment
Fail-closed verified end-to-end: incomplete → refuse (exit 2, no artifacts); invalid → refuse; failed run → stale artifacts removed; preview → never APPROVED; deterministic output (byte-identical modulo `generated_at`). **No path produces an APPROVED manifest without d1+d2 explicitly true on the audited dataset revision.**

## 8. Remaining external blockers
1. Owner's 5 decisions (`owner-final-decisions.md`) — O8.
2. Administrator SQL-editor access to staging `houmgtsywbxtgsccrkpi` — O19 (`staging-access-diagnostic.md` + `staging-verification-procedure.md` ready).
3. Production authorization P1/P2 — `production-authorization-request.md` ready.

## 9. Exact next action
**Owner returns the 5 answers** → fill `owner-decisions-record.json` → run `node scripts/post-approval-check.mjs` (one command: validates, regenerates, tests, reports) → O8 closes → staging verification → P1/P2.
