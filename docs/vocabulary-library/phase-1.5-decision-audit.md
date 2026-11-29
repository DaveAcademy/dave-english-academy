# Phase 1.5 — Decision Audit, Evidence Verification & Unblocked Progress

**Date:** 2026-11-25 · **Method:** fresh inspection of repository state, all owner-facing documents, the five datasets, the O9 implementation files, and a full re-run of the test suites. Prior reports treated as claims until re-verified.

## 1. Repository state (verified)
- Branch `feature/vocabulary-library-owner-review`, HEAD `38f79aa` (unchanged since Phase 1.3).
- O9 files present: M1 + M2 migrations, `senseLabel.js`, `tests/o9-alternates.test.mjs` — all verified on disk.
- **Fresh test run:** `o9-alternates` + `dictionary-p0` + `business-logic` — **3/3 pass, 0 failures**.
- Owner decisions recorded: **0** (worksheet blank — nothing fabricated).
- Recommendations CSV: 520 rows — 512 Approve / 4 Amend / 4 NOR (matches all prior reconciliations).

## 2. Audit of the 23 independent decisions

| # | Decision | Category | Re-audit verdict | Evidence checked | Notes |
|---|---|---|---|---|---|
| A1–A5 | Batch approvals ×5 | owner-only | Reasonable to approve **after** B/C items | Batch QA logs, per-batch reviews | Blankets exclude flagged/amend/issue rows by construction |
| B1 | engagement (B1-027) | owner-only (cultural) | See §4.1 — recommendation stands, one enrichment proposed | dataset row + sense analysis | New: add `tush`-style sense completeness check → see §4.3 pattern |
| B2 | bottle (B1-144) | educational | **Approve as proposed** (butelka primary / shisha alternate) | dict absence of `bottle`, lesson 96 `shisha`, standard register | Solid |
| B3 | dream (B1-154) | educational | **Approve + one enrichment** (see §4.3) | dict, lesson 127, sense analysis | New finding: sleep-dream noun `tush` missing from notes |
| B4 | tip (B2-105) | owner-only (cultural) | Approve-with-note OR defer — owner's call | sense analysis, cultural context | Other senses (advice=maslahat, point=uch) correctly deferred |
| B5 | neighbour (B1-035) | editorial (A) | **Amend confirmed** — no meaning change, pure spelling convention | Phase 3 convention; dict 319 untouched | Safe |
| B6 | marriage (B1-023) | editorial (A) | **Amend confirmed** — `turmush qurish` is the gerund; noun needs `turmush / nikoh` | grammar; no conflict with B2-025 `get married` (turmush qurmoq) | Safe |
| B7 | hope CEFR A2 (B5-013) | educational (B) | **Amend confirmed** | frequency band; clause pattern; no conflicting entry | Safe |
| B8 | sure form (B5-024) | educational (B) | **Amend confirmed** — `aniq / ishonchli`; response usage to note | sure-of-course distinction preserved | Safe |
| B9 | 0 rejections confirm | editorial (A) | **Confirm** — audit found no rejection-worthy entry | full 520-row pass | Safe |
| C2 | O3 re-placements | educational | **Approve** — misplacements demonstrable | batch-2 review; topic definitions | Affects 8 rows |
| C3 | O10 sense notes | editorial (A) | **Approve** — notes exist and are accurate | 9 pairs verified | Documentation-level |
| C4 | O11 hospital → health | educational | **Approve** | semantics; B4 dedup history | 1 row |
| C5 | O13 small subtopics | educational | **Accept** — no filler possible without quality loss | subtopic census | 10 subtopics; 5 by design |
| C6 | O15 agree entry | editorial (A) | **Approve** — 4 consistent lesson rows prove the gap | lesson census | Creates 1 entry at import |
| C7 | O16 mind idioms | educational | **Approve deferral** | scope discipline | No content impact |
| C8 | O17 SA numbering | editorial (A) | **Keep gap** — SA-5..7 never assigned; historical refs stable | dataset grep (SA-1..4, 8..10 only) | Documentary |
| C1 | O1 tip (linked B4) | owner-only | Follows B4 | — | Linked |
| C9 | O4 neighbour (linked B5) | editorial | Follows B5 | — | Linked |
| D1 | Final content approval | owner-only | Prepared; waits for A/B/C | `content-approval-candidate.md` | — |
| D2 | Close O8 | owner-only | Prepared; waits for D1 | — | — |

## 3. Independent verification of O9 (claims → evidence)
- Migrations M1/M2 exist and contain exactly the promised changes (asserted by `tests/o9-alternates.test.mjs`: new columns, `matched_on`, unnest-based alternate search, grant trio, **no** DROP TABLE / DROP POLICY / DELETE).
- `SenseList` wired in SearchTab + Learn card + Review answer (asserted by tests reading the actual source files).
- Primary-translation preservation: v3 keeps `order by s.rnk, s.english` and identical primary-match predicates (asserted).
- SRS/favorites/games/TTS: no related files modified (asserted: test checks migration content; git-tracked diff limited to the 7 listed files).
- **Fresh test run this phase: 3 suites, 0 failures.**
- Remaining O9 gap: live staging verification (needs SQL-editor/DB access) — procedure prepared, see `staging-verification-procedure.md`.

## 4. The four flagged entries — deep dive

### 4.1 engagement (B1-027)
- **Intended sense:** agreement to marry. Other English senses (employment engagement; military engagement) are irrelevant at A2/B1 and are deliberately absent.
- **Uzbek options:** `fotixa toʻy` (the betrothal ceremony — the cultural event Uzbek speakers recognize as "engagement") · `uxlatish` (the act of betrothing; dated/rural register) · transliteration (not established).
- **Example:** "We celebrated their engagement at home." / "Ularning fotixa toʻyini uyda nishonladik." — coherent with the ceremony anchor.
- **Recommendation:** Approve `fotixa toʻy` with `uxlatish` as a documented alternate in the usage note. **Owner must confirm** the cultural anchor — both options are defensible; this is a register/tradition choice.

### 4.2 bottle (B1-144)
- Intended sense: container. POS noun ✓. `butelka` is the standard literary form; `shisha` is the widespread colloquial form (lesson 96 teaches it). Topic placement (drinks) ✓; example ✓.
- **Recommendation:** Approve as proposed (butelka primary, shisha alternate). No owner ambiguity beyond confirming the register preference — which the recommendation already handles by keeping both forms.

### 4.3 dream (B1-154)
- Three educationally relevant senses: **verb** (sleep dream) = `tush koʻrmoq` (primary, matches the A2 example); **noun** (sleep vision) = `tush`; **noun** (aspiration) = `orzu` (currently the recorded alternate).
- **New audit finding:** the sleep-dream noun `tush` is missing from the alternates. **Proposed enrichment (amendment candidate):** `alternate_translations += 'noun: tush (sleep dream)'` and usage note distinguishing `tush` vs `orzu`.
- CEFR A2 ✓ (verb sense, clause pattern).

### 4.4 tip (B2-105)
- Senses: gratuity (`choychaqa` — primary, taught) · advice (`maslahat` — deferred) · point/end (irrelevant at B2).
- Usage note should state explicitly: *tipping is not customary in Uzbekistan; common when travelling abroad.* (Enrichment candidate.)
- **Recommendation:** Approve with enriched note, or defer the entry — owner decides whether the word earns its place at B2.

## 5. Amendments verification (all 4)
| Ref | Original → Proposed | Meaning-change risk | Conflict check |
|---|---|---|---|
| B1-023 marriage | `turmush qurish` → `turmush / nikoh` | None (gerund→noun correction) | `get married` (B2-025) keeps the verb form — no collision |
| B1-035 neighbor | `neighbor` → `neighbour` | None (spelling) | dict `neighborhood` (319) untouched |
| B5-013 hope | CEFR A1 → A2 | None (frequency-justified) | no other hope entry |
| B5-024 sure | `ishonch bilan / albatta` → `aniq / ishonchli` | Low (register precision) | of-course distinction preserved |
Staged in `editorial-corrections-candidates.csv` (originals preserved). **A 5th candidate added this phase:** B1-154 dream sense enrichment (see §4.3).

## 6. Issues audit (O1–O20)
- **Resolved by existing evidence:** O6 (provenance), O7 (subtopic gaps), O12 (deferred words — adopted in B5), O14 (runbook delivered).
- **Require owner judgment:** O1, O3, O4, O10, O11, O13, O15, O16, O17 + gates O8/D1/D2.
- **Technical, in progress:** O2 (sense-add UI — implemented via O9, pending live verification), O9 (implemented; staging pending), O18 (worksheet live), O19 (live verification pending), O20 (authorization gate — not requested yet).
- **Separate work item:** O5 (lesson-data fixes — deliberately isolated; not blocked).
- Nothing silently closed.

## 7. Unblocked engineering completed this phase
- Fresh regression run (3 suites green).
- New finding converted into a traceable amendment candidate (dream `tush`).
- Remaining independent items (import validation test + rollback SQL + staging procedure) delivered alongside this audit — see the files list in the final report.

## 8. Status
- Owner decisions recorded: **0 of 23** (nothing fabricated).
- **Next genuine gate:** owner answers in `owner-minimal-decision-set.md` (10 questions).
- Phase 2+ (corrections application, O8 manifest) prepared and executes automatically once decisions arrive.
