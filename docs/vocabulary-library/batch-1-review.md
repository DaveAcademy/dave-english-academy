# Vocabulary Library — Batch 1 Review & Sign-Off Document

**Batch:** Foundational Topics 1 · **Date:** 2026-11-24 · **Status: PROPOSED — NOT APPROVED**
**Dataset:** `docs/vocabulary-library/batch-1-dataset.csv` (198 rows) · **Standards:** `docs/VOCABULARY_LIBRARY_PHASE3_STANDARDS.md`
**Safety:** No production writes. Existing entries referenced by real IDs; new entries use `B1-*` temp IDs. QA = automated schema/enums/duplicates/apostrophe checks (0 errors) + editorial pass.

---

## 1. Batch overview
Foundational vocabulary for the four everyday topics students need first. Built by **reusing the canonical `dictionary_entries` rows wherever possible** (stable IDs preserved), adopting lesson translations where the dictionary lacks a word, and authoring only genuine gaps. 198 entries total, all with example pairs, IPA, POS, CEFR (+rationale above A1), and topic/subtopic placement.

## 2. Topic / subtopic breakdown
| Topic (slug) | Entries | Subtopics (entries) |
|---|---|---|
| Family & Relationships (`family-relationships`) | 43 | family-members 19 · marriage-relationships 12 · friendship-life-stages 12 |
| Home & Furniture (`home-furniture`) | 40 | rooms 15 · furniture 12 · appliances 5 · household-items 4 · renting 4 |
| Food & Drink (`food-drink`) | 62 | meals 19 · fruit-vegetables 12 · drinks 16 · cooking 8 · restaurant-cafe 7 |
| Daily Life (`daily-life`) | 53 | daily-actions 17 · chores 12 · habits-routines 12 · free-time 12 |

**Taxonomy note (per Batch-1 instruction):** the prompt's "Food" and "Drinks" are covered inside the approved topic `food-drink` — Drinks is the `drinks` subtopic (16 entries, meets its 15–25 target); no merge/rename performed, no new topics invented. "Family & People" is covered by `family-relationships`; appearance vocabulary deferred to `people-appearance` (Batch 2). "Daily Activities" = `daily-life`; every entry fits an approved subtopic (frequency adverbs placed under `habits-routines`, not a miscellaneous bucket).

## 3. Existing entries reused — 74
Canonical `dictionary_entries` rows with real IDs (e.g. `family` id 2, `sleep` id 176, `always` id 236). DB pronunciations retained; two entries lack DB examples and have proposed examples flagged in notes (`family`, `sleep`).

## 4. New entries authored — 95
Words absent from both sources (e.g. `twins`, `bride`, `wardrobe`, `watermelon`, `coffee`, `juice`, `tidy up`, `make the bed`, `routine`). All carry full field sets including IPA and CEFR rationale.

## 5. Corrected entries proposed — 8 (no production changes)
| Entry | Proposal |
|---|---|
| `love` (121) | SA-1: add noun sense `sevgi` (verb-only today) |
| `full` (393) | SA-2: add food sense `toʻq` (I am full) via usage_note |
| `drink` (175) | SA-3: add noun sense `ichimlik` |
| `clean` (55) | SA-4: add verb sense `tozalamoq` (adjective-only today) |
| `listen` lesson rows | fix imperative `Eshiting` → infinitive (data error) |
| `reading` lesson rows | POS error `Oʻqimoqda` (out of batch scope; recorded) |
| `neighborhood` lesson rows | orthography normalize (out of batch scope; recorded) |
| Unique-index constraint note | same-spelling multi-POS words must be single rows with sense notes — `alternate_translations`/`usage_note`, never a duplicate row |

## 6. Duplicates identified — 0 in batch
Automated check: no duplicate `lower(english)` within the dataset. 28 lesson-only words reuse lesson translations as the basis for future dictionary rows (no duplicate dictionary entries created).

## 7. Legacy conflicts reviewed — 19 (of the 66 verified in Phase 2)
Classification codes: A different-sense · B synonym-variant · C kinship-variant · D lesson error · F orthographic residue.

| LC | English | Lesson UZ | Dict UZ | Class | Recommendation | Confidence |
|---|---|---|---|---|---|---|
| LC-01 | always | Har doim | doim | B | `doim` primary; `har doim` alternate | high |
| LC-02 | aunt | Amma / xola | xola/amma | C | dict order (covers both sides) | high |
| LC-03 | bed | Toʼshak | krovat | B | `krovat` (furniture); `toʼshak` alt (bedding) | high |
| LC-04 | brother | Aka / Uka | aka/uka | F | dict form | high |
| LC-05 | hobby | Qiziqish / sevimli mashgʻulot (4 variants) | hobbi | B | `hobbi` primary; lesson variants as alternates | high |
| LC-06 | desk | Parta | parta/stol | B | `parta` | high |
| LC-07 | help | Yordam | yordam bermoq | A/D | verb primary (lesson shows noun) | high |
| LC-08 | listen | Eshiting | tinglamoq | D | dict correct; lesson row is an imperative — fix lesson | high |
| LC-09 | remember | Eslab qolmoq | eslamoq | B | `eslamoq`; `eslab qolmoq` alt (recall) | high |
| LC-10 | rest | Dam olish | dam olmoq | A | verb primary; noun alt | high |
| LC-11 | visit | Bormoq (tashrif) | tashrif buyurmoq | B | dict primary; lesson alt informal | high |
| LC-12 | sister | Opa / Singil | opa/singil | F | dict form | high |
| LC-13 | sleep | Uyqu | uxlamoq | A | dict verb primary; `uyqu` noun alt | high |
| LC-14 | dream | Orzu | — (new verb entry) | A | verb `tush koʻrmoq` primary; noun `orzu` alt — needs_review | medium |
| LC-15 | uncle | Amaki / toʻga | amaki/toʻga | F | dict form (normalized ʻ) | high |
| LC-16 | orange | toʻq sariq (color, L57) | — (fruit sense) | A | fruit `apelsin` primary in food context; color alt — needs review vs lesson | high |
| LC-17 | bottle | Shisha | — (new entry) | B | `butelka` recommended (standard); shisha colloquial — needs_review | medium |
| LC-18 | — | — | — | — | (unused; numbering gap retained) | — |
| LC-19 | sometimes | Baʼzan | baʼzan | F | dict form | high |

**Remaining 47 of the 66 conflicts** concern topics outside this batch (change, close, free, like, old, party, proud, subject, reading, ticket, together, traffic…) — unchanged, carried to their topic batches.

## 8. CEFR distribution
A1 **110** · A2 **74** · B1 **14** · B2+ 0. Every entry above A1 carries a rationale (automated check). Provisional legacy labels were **lowered where evidence justified** (cousin/relative/marriage/adult/roof: B1→A2); no entry was raised. No bulk conversion was performed — reused entries keep their provisional mapping with rationale, subject to teacher review queue.

## 9. Uncertain entries requiring attention (3)
| Temp ID | English | Issue |
|---|---|---|
| B1-027 | engagement | Cultural Uzbek equivalent `fotixa toʻy` proposed — native review wanted |
| B1-144 | bottle | `butelka` vs lesson's `shisha` — native confirmation wanted |
| B1-154 | dream | Verb/noun sense split (`tush koʻrmoq` / `orzu`) — reviewer confirm primary sense |

Plus 4 sense-add proposals (§5) need a decision on mechanism (usage_note vs alternate_translations vs future schema for senses).

## 10. QA results
- **Automated (script):** 198 rows parsed · 0 schema errors · 0 missing mandatory fields · POS/CEFR/source enums valid · subtopic slugs valid for their topics · 0 duplicate headwords · 0 straight-apostrophe violations in authored Uzbek (ʻ/ʼ normalized) · all >A1 rows have rationale · entry_id only on reuse rows.
- **Editorial:** example pairs authored with varied sentence patterns; no repeated template sentences; Uzbek orthography normalized to ʻ/ʼ; US spelling convention adopted (`neighbor`) to match the existing dictionary (`neighborhood`); irregular forms recorded for child/child(ren), shelf/shelves, tomato(es), potato(es), cut, feed, get married, grow up, invite.
- **Known subtopic size gaps** (below the Phase-3 min-12 target; planned top-up in Batch 2): appliances 5, household-items 4, renting 4, restaurant-cafe 7, cooking 8.

## 11. Sample vocabulary per topic
- **Family:** family, mother, wedding, get married, mother-in-law, best friend, grow up
- **Home:** bedroom, living room, yard, wardrobe, fridge, kettle, key, landlord
- **Food & Drink:** plov, watermelon, cheese, boil, breakfast, waiter, coffee, piyola (cup)
- **Daily Life:** get up, make the bed, sweep, do the laundry, free time, usually, on time

## 12. Open issues
1. Sense-add mechanism for the 4 SA proposals (needs a small schema/editorial decision before import).
2. The 3 `needs_review` entries (§9).
3. Lesson-vocabulary write-back: conflict resolutions (e.g. `listen` imperative error) eventually need fixing in `lesson_vocabulary` — separate reviewed batch, not this one.
4. Spelling convention confirmed? (US English recommended to match existing dictionary + en-US TTS voice.)

## 13. Recommended next batch
**Batch 2 — People & Time (foundational, completes the A1 core):**
- `people-appearance` (body, face, description) — 30–40
- `time-dates` (clock, days/months, frequency top-up) — 30–40
- `home-furniture` top-up (appliances→12, household→12, renting→12) — ~15
- `food-drink` top-up (cooking→12, restaurant→12) — ~9
Then Batch 3: `city-places` + `shopping-money`; Batch 4: `health-body` + `education-school`.

---

**Approval gates:** production import, migrations, audio generation, and any `lesson_vocabulary` writes remain gated on owner approval. This document is a review artifact only.
