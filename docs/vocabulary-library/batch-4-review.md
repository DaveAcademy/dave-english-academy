# Vocabulary Library — Batch 4 Review & Sign-Off Document

**Batch:** Foundational Topics 4 (Health & Education) · **Date:** 2026-11-24 · **Status: PROPOSED — NOT APPROVED**
**Dataset:** `docs/vocabulary-library/batch-4-dataset.csv` (67 rows) · **Companion docs:** `o9-implementation-spec.md`, `library-state-summary.md`, `open-issues.md` (v4)

---

## 1. Entry counts (67)

| Topic | Entries | Subtopics |
|---|---|---|
| `health-body` | 31 | illness-symptoms 10 · medicine-treatment 8 · healthy-habits 8 · hospital-staff 5 |
| `education-school` | 36 | school-life 13 · studying 12 · exams-grades 11 |

Note: `hospital` (dict 126) already exists in Batch 3 (city-places/buildings). Same canonical entry cannot appear twice — the B4 copy was removed during QA; **proposed re-placement: hospital → health-body/hospital-staff, secondary link city-places** (open-issues O11).

## 2. Source breakdown
- **Reused canonical dictionary entries: 34** (real IDs: health 123, fever 129, headache 130, pain 128, exercise 131, medicine 127, doctor 124, nurse 125, school 143, teacher 3, classroom 321, lesson 146, homework 147, student 144, learn 152, teach 153, practice 9, question 150, answer 151, knowledge 149, write 371, exam 148, test 331, grade 330, result 378, study 154, cold 224, book 327, notebook 324, page 328, pen 325, pencil 326, break 350)
- **Adopted lesson-only entries: 7** (healthy, ambulance, emergency, patient, pass, fail + class)
- **Newly authored: 26** (sick, hurt, illness, allergy, disease, pill, dentist, operation, checkup, treatment, clinic, blood, diet, fit, weight, smoke, vitamin, skill, math, history, science, mark, university, college, lecture, professor)

## 3. Duplicate check
Within batch 0 · cross-batch (449 rows) **0** after removing the hospital double-reference (logged). Row-count integrity log (Phase 7 §6):

| Checkpoint | Count |
|---|---|
| 1. Authored rows | 72 |
| 2. Validated source rows (after removing 4 deferred-conflict rows + ligature/typo fixes) | 68 |
| 3. Exported CSV rows | 68 |
| 4. Re-imported CSV rows | 68 |
| 5. Unique identifier count | 67 unique english (hospital dedup) / 67 unique temp_ids |
| 6. Missing-field count (final QA) | 0 |
| 7. Field-level comparison | canonical 68-word list vs file — 0 missing, 0 dups after hospital resolution |

**Incidents documented (not silently repaired):** (1) 27 rows truncated at Import-Csv (overflow fields silently dropped — root cause: hand-authored rows with >17 comma-separated fields); restored from authored content via explicit field arrays; (2) 4 rows wrongly auto-removed by a case-insensitive 'deferred' filter; restored; (3) all transitions logged with before/after counts; final file re-validated end-to-end.

## 4. CEFR distribution
A1 **42** · A2 **6** · B1 **12** · B2 **8** (B2 heavy on medical/education register — appropriate). Rationale coverage 100% of >A1.

## 5. Legacy conflicts (LC-48..LC-56)
| LC | Word | Lesson | Dict | Class | Resolution |
|---|---|---|---|---|---|
| LC-48 | classroom | Sinf xonasi | sinfxona | F | spacing variant; dict one-word primary |
| LC-49 | class vs lesson | Dars | dars | A | both map to `dars` — disambiguation notes recorded on both entries (class=sinf/dars; lesson=dars) |
| LC-50 | student | Oʻquvchi | talaba/oʻquvchi | A | both legitimate; university sense primary for academy context; pupil distinction in usage_note |
| LC-51 | practice | Mashq qilish | mashq qilmoq | D/F | lesson is the nominalized form; dict verb primary |
| LC-52 | science vs subject | Fan | fan/mavzu | A | same Uzbek headword `fan`; science = tabiiy fan (disambiguated) |
| — | grade vs mark | — | baho/sinf | A+label | BrE mark / AmE grade pair documented |
| — | cold (illness) | — | sovuq | A | SA-8: noun shamollash sense-add |
| — | break (school) | — | sindirmoq | A | SA-10: noun tanaffus sense-add |
| — | study vs read | — | oʻqimoq | A | near-collision recorded on both entries |
| LC-53 | nervous | Asabiy | asabiylashgan variant | B | **deferred** — belongs to `emotions-opinions` (Batch 5) |
| LC-54 | happy | Baxtli / xursand | xursand (dict 0-sample: happy not returned in dict query — verify at emotions batch) | B | **deferred** — emotions topic |
| LC-55 | sad | Gʼamgin | xafa | B | **deferred** — emotions; orthography fix (gʻamgin) at import |
| LC-56 | reason | Sabab | sabab | F | **deferred** — thinking-learning topic |

Deferred rows are NOT in the dataset (they were excluded during validation; recommendations recorded above for the emotions/thinking batches).

## 6. Sense-add proposals (cumulative, mechanism per Batch 2 standard)
SA-1..SA-7 (Batches 1–2) + **SA-8** cold→shamollash, **SA-9** exercise→jismoniy mashq (noun), **SA-10** break→tanaffus (noun). Total 10. All blocked on O9 implementation (they are invisible to students until O9 ships).

## 7. Uncertain entries
0 flagged needs_review in Batch 4. Register notes recorded inline (mark/grade BrE-AmE, math/maths, college AmE-BrE meaning difference deferred).

## 8. Automated QA results
Final: 67 rows · **0 errors** — schema, enums, topic/subtopic validity, >A1 rationale 100%, entry_id only on reuse rows, no straight apostrophes, no Cyrillic/ligatures, IPA 100%, 0 within-batch and 0 cross-batch duplicates.

## 9. Manual editorial QA
Examples varied and level-matched (medical dialogues, school dialogues); Uzbek normalized to ʻ/ʼ; BrE primary with AmE labeled (math/maths, mark/grade); irregulars recorded (hurt, teach, write, pay, buy, sell, cost, pass); confusables noted (study/read, sell/sail carried from B3, class/lesson).

## 10. Remaining risks
1. O9 remains **blocking** — 10 sense-adds + all polysemous entries are invisible to students until it ships.
2. health-body/hospital-staff sits at 5/12 (4 after hospital re-placement resolves into it); healthy-habits 8/12 — top-up planned in the emotions/city batch (Batch 5).
3. Deferred conflict words (nervous, happy, sad, reason) must be authored in Batch 5 with their true topics.

**Gates unchanged:** no production import, no migrations, no audio, no lesson writes.
