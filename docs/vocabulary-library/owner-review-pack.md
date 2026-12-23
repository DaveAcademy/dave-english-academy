# Owner Review Pack — Vocabulary Library

**Date:** 2026-11-24 · **Prepared in Phase 9 (documentation & verification only)**
**Bottom line:** 520 proposed entries across 12 topics are ready for your review. **Nothing is approved or imported.** Two hard gates (O8 content sign-off, O9 alternate-translation implementation) stand between this package and production.

---

## A. Executive summary

- **Purpose:** a topic-based English vocabulary library for Uzbek-speaking learners, built on the existing Dictionary V1 (SRS, favorites, search, games) — extending, not replacing it.
- **Proposed content:** 520 entries · 12 topics · 37 subtopics · CEFR A1 291 / A2 117 / B1 74 / B2 38.
- **Sources:** 196 reuse canonical `dictionary_entries` rows (stable IDs preserved) · 85 adopt lesson-only words · 239 newly authored.
- **Quality state:** 0 duplicates across all 520 rows; 0 automated QA errors; 100% CEFR-rationale coverage above A1; 4 entries flagged for your decision; 10 subtopics intentionally below the 12-entry target (documented, no filler); 7 numbered sense-add proposals (SA-1..4, 8-10 — numbering SA-5..7 was skipped, see QA log §3).
- **Limitations:** alternates/usage notes are not yet visible to students (O9); 4 needs-review entries; ~20 carried conflicts belong to future topics; subtopic depth varies (12→6).
- **This library is PROPOSED, not approved.** Approval happens only via the worksheet (§ below) and gates O8/O9.

## B. Batch-by-batch approval overview

| Batch | Entries | Topics | Sources (dict/lesson/new) | CEFR | Key editorial decisions | Representative words | Open items |
|---|---|---|---|---|---|---|---|
| B1 | 198 | family, home, food-drink, daily-life | 74/29/95 | A1 110 · A2 74 · B1 14 | conflict resolutions LC-01..19; sense-adds SA-1..4; US→BrE spelling flag | family, plov, kettle, make the bed | engagement, bottle, dream (needs_review) |
| B2 | 109 | people-appearance, time-dates + home/food top-ups | 39/22/48 | A1 62 · A2 19 · B1 22 · B2 6 | LC-20..36; sense-add mechanism standardized; BrE primary adopted | smart, hour, neighbourhood, move in | 8 provisional restaurant-cafe placements (O3) |
| B3 | 75 | city-places, shopping-money + O7 top-ups | 27/15/33 | A1 48 · A2 14 · B1 10 · B2 3 | LC-37..47 (park/bogʻ, account/bill hisob split…) | traffic light, suburb, wallet | hospital placement (O11) |
| B4 | 67 | health-body, education-school | 34/7/26 | A1 42 · A2 6 · B1 12 · B2 8 | LC-48..52 + SA-8..10; deferred emotions words | prescription, grade, revise | nervous/happy/sad/reason deferred → B5 |
| B5 | 71 | emotions-opinions, thinking-learning + top-ups | 23/13/36 | A1 30 · A2 4 · B1 16 · B2 21 | LC-53..60 adopted/resolved; 4 subtopics recommended <12 | mood, guess, afford, credit card | agree needs dict entry (O15) |

Approval status for all five: **PENDING — use `approval-worksheet.csv`.**

## C. Open decisions (from `open-issues.md` v5 — retrieved, not invented)

| ID | Status | Evidence | Decision required | Recommended default | If accepted / rejected | Blocks import? |
|---|---|---|---|---|---|---|
| O1 | open | `B2-105` tip→choychaqa; cultural practice differs | confirm or replace Uzbek term | accept choychaqa with note | accepted: entry stays verified / rejected: supply alternative | No (single entry) |
| O3 | proposed | `batch-3-review.md` §6 — 8 Batch-2 words sit under restaurant-cafe | approve re-placement to true topics (change→shopping, close→action-verbs, free→shopping, like→emotions, party→culture, proud→emotions, subject→education, reading→media) | approve all 8 | accepted: students see correct topics / rejected: words stay misfiled | Yes (before student exposure) |
| O10 | documented | shared Uzbek headwords: bogʻ (park/garden), hisob (account/bill), mehmonxona (hotel/living room), dars (class/lesson), fan (science/subject), oʻqimoq (study/read), aqlli (smart/clever), fikr (idea/opinion), retsept (recipe/prescription) | approve sense-note wording as the disambiguation mechanism | approve notes as recorded | accepted: disambiguation via notes / rejected: needs per-sense schema (bigger change) | Yes (UX correctness) |
| O11 | proposed | hospital in B3 (city) deduped from B4 | approve placement health-body primary + city secondary | approve | accepted: hospital under Health / rejected: stays under City | No |
| O13 | documented | 10 subtopics <12 (`library-state-summary.md` §6) | accept smaller subtopics or commission more content | accept 5 as-is (online-shopping 6, hospital-staff 8, shops 9, prices-bargains 10, urban-life 10); others near-target | accepted: leaner library / rejected: author more in a later batch | No |
| O15 | proposed | `agree` is lesson-only (4 consistent lesson rows), no dict entry | approve creating the dict entry at import | approve | accepted: agree becomes SRS-able / rejected: agree stays out of dictionary | No |
| O16 | noted | B5-030 mind idioms deferred | approve deferral to future idioms batch | approve | either: no import impact | No |
| O4 | open | `B1-035` neighbor — authored before the BrE-primary convention; existing `neighborhood` (dict 319) stays US-spelled | approve rename to `neighbour` (BrE), `neighbor` labeled AmE | approve | consistent with convention / rejected: US form stays primary | No |
| O17 | open | SA-5..7 numbering gap in historical sense-add references (`final-qa-log.md` D1) — no content missing | keep the gap; renumber nothing | keep gap | historical records stay stable / rejected: renumber at import | No |

## D. Four needs-review entries (decide each before approving its batch)

| Ref | Word | Why flagged | Remaining uncertainty | Decision required | Exclude until resolved? |
|---|---|---|---|---|---|
| B1-027 | engagement | Uzbek equivalent `fotixa toʻy` is a cultural-ceremony term, proposed by me | whether the academy prefers a different anchor (e.g. transliteration) | pick the Uzbek term | Yes — keep out of approval until decided |
| B1-144 | bottle | lesson teaches `shisha`, I recommend standard `butelka` | which form students should learn first | pick primary + alternate | Yes |
| B1-154 | dream | verb (tush koʻrmoq) vs noun (orzu) sense split | which sense is primary for display | confirm verb primary | Yes |
| B2-105 | tip | `choychaqa` proposed; tipping practice differs culturally | whether to teach the word at all at A2/B2 | confirm or defer | Yes |

## E. Hard gates

- **O8 — Content approval (owner):** sign-off on the worksheet plus decisions C/D above. **Not satisfied by this package existing** — it requires your explicit per-batch approval.
- **O9 — Alternate-translation support (engineering):** spec + engineering brief are complete (`o9-implementation-spec.md`, `o9-engineering-brief.md`), but **nothing is implemented or tested**. Until O9 ships, the 10 sense-adds and all polysemous entries are invisible to students. **Not satisfied by documentation.**

## F. Recommended approval sequence

1. Owner reviews vocabulary (`approval-worksheet.csv`, ~520 rows, grouped by batch/topic).
2. Owner resolves the 7 open decisions (C) and 4 needs-review entries (D).
3. Owner signs off approved content → O8 satisfied for approved rows.
4. Engineering implements O9 per the brief → tests pass → O9 closed.
5. Import preconditions verified (`import-runbook.md` A1–A9).
6. Owner **explicitly authorizes** production import (separate act from O8).
7. Import proceeds checkpoint-by-checkpoint (C1–C7) with the audit ledger.
