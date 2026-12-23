# Batch 6 Review & Sign-Off Document

**Date:** 2026-11-25 · **45 entries** · **Status: PROPOSED — NOT APPROVED**
**Dataset:** `batch-6-dataset.csv` · **Overlap report:** `batch-6-source-overlap-report.csv` · **Gap analysis:** `batch-6-gap-analysis.md`

## Composition
| Topic | Entries | Highlights |
|---|---|---|
| daily-life (daily-actions) | 24 | go, come, take, give, see, say, tell, look, make, thing, job, thank you, sorry, excuse me, goodbye, good morning/night |
| education-school (studying) | 8 | ask + 7 question words (what, where, when, why, who, how, which) |
| thinking-learning (problem-solving) | 6 | because, but, and, or, so, if |
| home-furniture | 5 | home, gate, ceiling, picture, box, phone |
| food-drink (meals) | 1 | eat |
| health-body (healthy-habits) | 1 | run |

## Sources (live-verified)
- **18 canonical dictionary reuses** (real IDs: go 345, come 347, take 184, give 183, make 185, put 361, sit 367, stand 369, open 187, bring 349, see 346, say 161, tell 163, ask 164, run 171, phone 84, job 74, thing 372)
- **14 lesson adoptions** (look, what, where, when, why, who, how, because, if, gate, picture, box, sorry, good morning)
- **13 newly authored** (home, gate→lesson, thank you, excuse me, you're welcome, goodbye, good night, which, but, and, or, so, eat? no—eat is dict; ceiling, home, picture→lesson)

## Key contrast sets documented (pedagogical core of this batch)
- **see / look / watch** — three-way perception contrast (see = involuntary koʻrmoq; look = directed qaramoq; watch = B2-177 cross-linked)
- **say / tell** — say + words / tell + person (dictionary already distinguishes: aytmoq vs aytib bermoq)
- **house / home** — house = building (B1-080); home = place you live; "go home" (no preposition) documented
- **job / work** — both `ish` in Uzbek; employment vs activity distinction
- **gate / door** — darvoza vs eshik
- **excuse me / sorry** — before vs after

## QA results (45 rows)
- **0 errors**: schema, enums, topic/subtopic validity, CEFR rationale coverage (>A1), entry_id only on reuse-dictionary rows, no straight apostrophes, no Cyrillic/ligatures, 0 cross-batch duplicates against all 565 rows.
- 1 entry flagged `needs_review`: **B6-032 good night** (Uzbek farewell phrasing `yaxshi uxlang` needs native confirmation).
- Sources: 18 reuse-dictionary / 14 reuse-lesson / 13 new. CEFR: A1 40 / A2 5.

## Lesson-data defects discovered (→ O5 list)
1. **gate** lesson row contains Cyrillic corruption: `Darvaza (gейт)` — corrected to `darvoza` in the dict entry; lesson fix proposed.
2. **look** lesson row is an imperative (`Qarang`) — same pattern as the `listen` error (LC-08); dict entry proposes the infinitive.

## Provisional placements (documented)
Question words → education-school/studying; connectors → thinking-learning/problem-solving. Both carry notes; a future `connectors & function words` topic (taxonomy #29) can absorb them when that batch runs.

## Recommended batch decision
**Blanket-approve the 44 unflagged rows**; decide B6-032 (good night) individually.

## Gates unchanged
No production writes, no migrations, no O8 closure, no decision-record changes.
