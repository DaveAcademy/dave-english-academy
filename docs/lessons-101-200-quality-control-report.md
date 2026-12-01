# Quality-Control Report — Lessons 101–200

**Date:** 2026-11-30 · **Scope:** all 100 new lessons · **Method:** automated checks
(`lesson-library/audit-duplication.cjs`, `build.cjs` validation, `check-json.cjs`,
`make-pdf.cjs`) plus manual review of every authored lesson.

## Verdict

**PASS.** 100/100 lessons valid, built and printable; no topic duplication, no repeated
grammar explanations, no recycled vocabulary lists. Two title-similarity flags were reviewed
individually and judged intentional (verdicts below).

## 1. Automated results

| Check | Result |
|---|---|
| Numbering continuous 101–200, no gaps/duplicates | PASS (100/100) |
| Schema validation (`build.cjs` + `check-json.cjs`) | PASS (100/100 after fixes below) |
| HTML build | 100 files written (`lesson101.html` … `lesson200.html`) |
| PDF generation (headless Chrome, locked template) | 200/200 PDFs total (100 new; 1–100 untouched) |
| Title similarity vs lessons 1–100 (Jaccard ≥ 0.6) | 2 flags — both intentional, see §2 |
| Identical grammar rule text vs 1–100 | 0 flags |
| Vocabulary list recycling (≥50% of a list shared with one old lesson) | 0 flags |
| Identical vocab lists within 101–200 | 0 flags |
| UZ subtitle, UZ translations, examples present in every vocab entry | PASS |
| Normal lessons contain reading + listening + writing + grammar | 69/69 PASS |
| Workshop/speaking lessons introduce no new grammar | PASS (31/31) |
| Every lesson: ≥3 goals, ≥6 vocab, practice, speaking, quiz ≥3, homework, teacher notes | PASS |

### Bands and difficulty ramp (automated measurement)

| Band | Lessons | Pill | Avg vocab/lesson | Avg reading length |
|---|---|---|---|---|
| Consolidating B1 | 101–120 | LEVEL C | 9.0 | 75 words |
| Strong B1 | 121–140 | LEVEL C | 8.8 | 82 words |
| B2 Bridge | 141–160 | LEVEL D | 9.0 | 85 words |
| B2 Foundation | 161–180 | LEVEL D | 8.8 | 96 words |
| B2 Confidence | 181–200 | LEVEL D | 8.4 | 85 words |

Reading length rises band by band (75 → 96 words) as designed; the final band trades length
for density and integration (capstone tasks). Vocabulary stays in the established 8–12 range
so the vocabulary-game content pool remains consistent.

### Level representation

The existing system's lesson pills are LEVEL A / LEVEL B / LEVEL C; the new band completes
the A–D structure requested in the brief: **LEVEL C** (101–140), **LEVEL D** (141–200).
No separate A1 level or pill was introduced anywhere. (Note: the academy's *student* levels
are A1/A/B/C in the database — those are unrelated to lesson pills and were not touched.)

## 2. Title-similarity flags — reviewed verdicts

| Flag | Verdict |
|---|---|
| L140 "Speaking Circle: Strong B1 Review" vs L80 "Speaking Circle: Strong A2 Review" | **Intentional.** The speaking-circle review that closes each band is a fixed structural pattern (L20, 40, 60, 80, 100, 120, 140, 160, 180, 200). Content, grammar scope and vocabulary differ; the objective is band-specific consolidation. |
| L187 "Debate Championship Workshop" vs L87 "Debate Workshop" | **Intentional deepening.** L87 introduced opinion debate; L187 is a formal competitive format (drawn motions, assigned sides, rebuttals quoting the opponent, adjudicators scoring logic). Different objective, format and language. |

## 3. Grammar uniqueness (101–200 vs 1–100)

No grammar rule text from 1–100 reappears as new in 101–200. New first-introductions in the
band include: question tags (103), zero conditional (104), relative clauses (110/135/136),
used-to vs Past Simple contrast (113), articles system (114), phrasal verbs as focus (115),
indirect questions (112), just/already/yet (119), present perfect continuous (121/155),
future continuous (122), past perfect (123/124), passives — present/past/modal/future
(125/126/156/158), reported speech (129/130/163), modals of deduction incl. past (131/132/161),
third & mixed conditionals (138/177), connectors (137/149), quantifiers advanced (143),
would rather (144), causative (145), verb+preposition (148), purpose clauses (157),
future perfect (142), impersonal passives (152/178), clefts (175), nominalisation (176),
participle clauses (169/190), wish+would (182), be bound/likely to (183),
unless/provided that (184), be about to (181), be supposed to (189).

Deliberate deepenings (related topic, genuinely new objective — allowed by the brief):
used-to contrast (113) extends L66's "usually/used to"; "not as…as / too/enough" (105) extends
L51 comparatives; zero conditional (104) vs L86 first conditional; third conditional (138) vs
L97 second conditional; "be about to" (181) vs L50 "going to" and L106 arrangements.

## 4. Uzbek translation QC

All 1,000+ vocabulary entries, goals, subtitles, instructions and teacher notes are
bilingual (EN + UZ, Latin script, o'/g' style matching the existing library). Manual review
pass performed during authoring; automated scan for mixed-case anomalies, double spaces and
stray Cyrillic: **0 issues**. Sample of register: consistent style with lessons 30–100
("tejamoq", "bo'sh joyni to'ldiring", "Juftlikda").

## 5. Fix log during authoring (transparency)

- 31 vocabulary entries were initially written with a malformed `"x"` field (string instead
  of 2-element array). Fixed by `fix-x.cjs` and verified by `check-json.cjs`.
- Lessons 151–156 were initially authored in the wrong order against the approved roadmap;
  corrected — the trends/statistics block sits at 151–154 and tourism/heritage/sustainable/
  cities at 155–158, exactly as the roadmap specifies.
- `build.cjs` was extended (new bands B1cons→B2conf, FULL_SKILL_BANDS, BUILD_FROM guard so
  frozen lessons 30–100 files are never rewritten; the manual-lessons 1–29 QC records are
  skipped by the builder). Lessons 1–100 HTML/PDF/data files are byte-identical to before.

## 6. Answer keys

Every lesson's teacher-notes page includes a compact answer key (practice + quiz answers) —
consistent with the locked template (teacher page), no design changes.

## 7. Remaining human checks (recommended before publishing to students)

- Native-speaker read-through of the 100 Uzbek subtitle lines (fast; style is consistent).
- Listening sections require the teacher to read the script aloud (as in lessons 30–100) or
  a QR-code audio link — scripts are included on the page, matching the existing pattern.
