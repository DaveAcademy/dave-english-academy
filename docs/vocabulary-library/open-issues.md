# Vocabulary Library — Open Issues (living document)

**Version:** 29 · **Date:** 2026-11-26 · **Owner:** project owner
Supersedes the open-issues list embedded in `batch-1-review.md`. Original batch datasets remain untouched (raw-byte SHA-256 verified through Phase 1.30).
**Phase 1.30 student pilot readiness:** pilot preparation complete — Uzbek student guide (`student-pilot-instructions-uz.md`), feedback template (`student-pilot-feedback-template.md`), readiness report (`phase-1.30-student-pilot-readiness.md`); preview deployment verified (HTTP 200, VocabLibraryPage included); feature gate updated (VITE_VOCAB_LIBRARY_PREVIEW controls both dev and staging, production excluded). Test suite: **113 pass / 0 fail**.
**Phase 1.23 independent C2 audit:** all 215 C2 UPDATE statements independently verified correct using freshly queried staging data (not prior reports). 165 ID_MATCH + 50 TEXT_MATCH, 0 wrong targets, 0 duplicates, 0 non-approved column modifications. The 5-record ID offset explained (staging missing 5 early production rows). **Verdict: PASS.** Suite: **113 pass / 0 fail**.
**Phase 1.24 Stage 0 preflight EXECUTED against live staging:** staging project restored from INACTIVE via Management API; 396 dictionary_entries confirmed; 215 update targets classified: **165 ID_MATCH + 50 TEXT_MATCH, 0 CONFLICT, 0 MISSING, 0 AMBIGUOUS**; 1 insert collision (desk, handled by on-conflict-do-nothing); C1 NOT applied (expected); M1/M2 RPCs EXIST (already deployed); evidence: `stage-0-preflight-evidence.md` + `stage0-match-results.csv`. **Stage 0: PASS.**
**Phase 1.25 desk collision resolved:** Category A (safe to reuse), supplementary UPDATE by staging id=318 documented; 9-stage staging write plan finalized.

## Resolved this phase (proposed — awaiting owner sign-off)

| # | Issue | Proposed resolution |
|---|---|---|
| R1 | B1-027 `engagement` UZ term | `fotixa toʻy` accepted with cultural note; verified |
| R2 | B1-144 `bottle` UZ term | `butelka` primary; `shisha` colloquial alternate; verified |
| R3 | B1-154 `dream` sense split | verb `tush koʻrmoq` primary; noun `orzu` via sense-add; verified |
| R4 | Sense-add representation | Single row per headword; secondary senses in `alternate_translations[]` with `pos:` prefix; sense examples in `usage_note`; no schema change. Applies to SA-1..SA-4 + Batch 2 polysemies (month, date, fan, change) |
| R5 | Spelling convention | British English primary for new entries; existing US-spelled canonical rows unchanged (stable IDs); AmE variants labeled |
| R6 | `watch` timepiece | Sense-add to B1-177 (no new entry — cross-batch duplicate avoided) |

## Open (owner decision needed)

| # | Issue | Status | Recommendation |
|---|---|---|---|
| O1 | B2-105 `tip` → `choychaqa` | needs native review | confirm or replace |
| O2 | Sense-add display in student UI | design dependency | show primary sense + expandable alternates |
| O3 | Provisional placement of 8 conflict words (change, close, free, like, party, proud, subject, reading) | reassign in Batch 3 import | move to their true topics before student exposure |
| O4 | B1-035 `neighbor` → `neighbour` | British-primary decision vs existing US entry | rename at import; keep existing `neighborhood` (319) as-is |
| O5 | Lesson data fixes (listen imperative, reading POS, orange color-split, bottle shisha) | separate reviewed batch touching `lesson_vocabulary` | schedule after library import is stable |
| O6 | Batch 2 lesson-provenance IDs not recorded | provenance gap vs Batch 1 | capture at import via english+uzbek match |
| O7 | Subtopic min-12 gaps | **CLOSED in Batch 3** (people-basics 12, physical-description 12, character-traits 12) | verify at import |
| O8 | Batch approval (Batches 1–3) | **gated** | owner review of all three sign-off docs |
| O9 | **Sense-add visibility (BLOCKING)** | Full inspection done: `alternate_translations`+`usage_note` read by no app code; search ignores them; quiz grades vs lesson_vocabulary (safe). Spec delivered: `o9-implementation-spec.md` | implement spec (RPC v3 + SenseList UI + select-list additions) → tests → approval. Open until shipped |
| O10 | Shared-Uzbek-headword pairs (park/garden=bogʻ; account/bill=hisob; hotel/living-room=mehmonxona; class/lesson=dars; science/subject=fan; study/read=oʻqimoq) | sense notes recorded on both entries of each pair (Batches 2–4) | UI must surface sense notes (part of O9 UI work); teacher review of wording |
| O11 | hospital canonical placement | exists in B3 (city-places) and was deduped from B4 | approve re-placement → health-body/hospital-staff (primary), city-places secondary |
| O12 | Deferred conflict words (nervous, happy, sad, reason — LC-53..56) | **CLOSED in Batch 5** — adopted with dict IDs (110/111/115/377), resolutions LC-53..56 in `batch-5-review.md` §4 | confirm at import |
| O13 | Subtopic min-12 gaps | reduced 10→10 with +25 top-ups; 6 subtopics now ≥12; 4 recommended to stay below 12 by design (`batch-5-review.md` §5) | owner accepts smaller subtopics or requests more content |
| O14 | Import-readiness gate | **runbook delivered** (`import-runbook.md`): checks A1–A9, checkpoints C1–C7, ledger schema, per-stage rollback | runbook execution still gated on O8+O9 |
| O15 | `agree` has no dictionary entry (lesson-only, 4 rows) | Batch 5 proposes new dict entry from lesson translation | create at import (C3) |
| O16 | Batch 5 `B5-030 mind` idioms deferred (Mind your own business etc.) | noted in dataset sense_info | cover in a future idioms/academic batch |
| O17 | SA numbering gap (SA-5..7 skipped; datasets contain SA-1..4, 8..10) | `final-qa-log.md` §D1 — editorial numbering slip, no content impact | owner picks: renumber at import or keep gap; blocks nothing but must be decided before C2 ledger entries |
| O18 | Approval workflow now live | `approval-worksheet.csv` (520 rows, owner columns blank) + `owner-review-pack.md` | owner completes worksheet per `owner-review-pack.md` §F; closes O8 per batch |
| O19 | **O9 implemented, live verification pending** | migrations M1/M2 + SenseList + 33-check test suite all pass; staging DB access unavailable in-session (no DB password) | apply M1/M2 on staging (or SQL editor), verify live search/display, regenerate types |
| O20 | Production import gate (P1/P2) | `production-authorization-request.md` drafted; nothing executed | explicit owner authorization statement required; then runbook C1–C5 |

## Carried forward
- Remaining 32 of the 66 legacy conflicts (topics: shopping, emotions, education, media, city, travel…).
- Audio pilot (Phase 3 Deliverable 7) — unchanged, still pending secrets + owner go.
- `production-types.ts` regeneration after any DDL.

**Phase 1.31 staging integration verified:** 745 entries confirmed via live read-only queries; 12 topics confirmed; RLS policies confirmed; O9 RPCs confirmed; Dictionary V1 untouched; entry-topic links 0 (C4 pending student enablement); full evidence in `phase-1.31-staging-integration-verification.md`.
**Phase 1.33 RESOLVED (student-facing):** Vocabulary Library verified working for an authenticated student on Vercel Preview (18/18 browser checks; 12 topics, 42 subtopics, search, sessions, persistence, Dictionary V1 intact). Root causes: (1) missing BookOpen import crashed the page at runtime — fixed in ef1ded5; (2) Preview env pointed at PRODUCTION Supabase — repointed Preview scope to staging; (3) prior bundle verifications matched lazy-chunk filenames instead of fetching the chunk. Full evidence: phase-1.33-preview-recovery-report.md. Flags: self-claim-student edge function missing on staging (pre-existing); rotate staging service_role key after UAT; delete staging test student after UAT.
**Phase 1.34 COMPLETE (auth audit):** Owner login failure = staging password mismatch (accounts are a backup-era snapshot; production passwords do not carry over) — not an app or auth-pipeline defect. 3 staging accounts (2 students, 1 teacher) repaired after the Phase 1.33 NULL-field defect made them unloginnable (500 on any attempt); verified 400-healthy after repair. Redirect allow-list fixed (reset links were dead-ending at localhost). Fresh UAT account created via supported GoTrue signup; obsolete SQL-seeded account deleted. Full journey 19/19 in browser (login/refresh/logout/relogin, 12 topics / 42 subtopics, pronunciation, EN+UZ search, sessions, persistence, games, Dictionary V1). Owner actions: rotate staging JWT secret (dashboard-only; invalidates leaked service_role JWT), then update VITE_SUPABASE_ANON_KEY + redeploy; self-service password reset via 'Forgot password'. Report: phase-1.34-auth-audit-report.md.
**Phase 2.0 RELEASED (COMPLETE):** Vocabulary Library live in Production (dpl_C2NHi3sh2zbGcidGWf39oYvaLP1g from clean origin/release/dashboard-redesign @ 30109fe). Durable DB-backed per-student progress (vocabulary_progress, owner-only RLS, probes on both environments); production dataset reconciled (744 entries, 565 approved, 12 active topics, 565 links); staging corruption repaired at the root (PS 5.1 Latin-1 transport bug — all writes now via UTF-8-safe Node applier); 117/117 tests; live student journey desktop 15/16 + mobile 6/6 (one benign expectation artifact); Dictionary V1 untouched. Rollback files for every touched row committed. Limitations: staging service_role JWT rotation remains owner action; offline merge tie resolves to higher streak.
**Phase 2.1 RESOLVED (translation report + rename):** Translation audit found the complete pipeline intact — 565/565 entries with Uzbek translations and example translations in content.json, the live bundle, the rendered UI (full 42-subtopic browser sweep: 0 empty cards), and the production DB (0 empty fields). Root cause of the owner report: recall-first design hides Uzbek until 'Show meaning' (approved design) + the nav item rendered the raw i18n key 'vocabularyLibrary' (fixed). Renamed the section to 'Vocabulary' (en) / 'Soʻz boyligi' (uz), page h1 renamed, Dictionary unchanged ('Lugʼat'); content status label now 'approved' (was 'proposed - gated preview'). Live: nav 'Soʻz boyligi', h1 'Vocabulary', subtitle 'approved · R1-2026-11-25' (deployment 4fyerxi7s). 117/117 tests.