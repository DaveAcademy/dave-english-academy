# Curriculum Correction Plan — Implementation Detail

**Date:** 2026-12-06 · **Basis:** `docs/curriculum-audit-200-lessons.md` · **Status:** PLAN ONLY (nothing modified)
**Execution pipeline (verified in repo):** `lesson-library/data/*.json` (sources for L30-200; L1-29 hand-authored outside the generator) → `lesson-library/build.cjs` (JSON→HTML; `BAND_META` holds the level pill mapping) → `lesson-library/make-pdf.cjs` (HTML→PDF via headless Chrome) → Storage upload to the exact `pdf_path` recorded in Production.

---

## 1. PDF label corrections

### 1.1 The 60 PDFs stamped LEVEL D

**Identified (extraction-verified, 60/60):** every PDF L141–200 renders the pill `LEVEL D` — produced by `lesson-library/build.cjs` `BAND_META`:

```js
b2bridge: { pill: 'LEVEL D', label: 'B2 Bridge' },      // line 46
b2found:  { pill: 'LEVEL D', label: 'B2 Foundation' },  // line 47
b2conf:   { pill: 'LEVEL D', label: 'B2 Confidence' },  // line 48
```

**Correct label = LEVEL C — confirmed.** Justification:
1. The app's complete label set (`level_labels`) is Level A / Level B / Level C / **Level D**, where "Level D" is the **beginner** entry tier (key `A1`). "LEVEL D" on B2 content collides with the beginner label and inverts the ladder (…→ LEVEL C → LEVEL D).
2. App tier **C = the top student tier (B2)** (`level_labels`: key `C` → "Level C"); the `b2*` bands teach B2 to C-tier students → pill `LEVEL C`.
3. The pill sequence becomes A (1–40) → B (41–80) → C (81–200), with the band subtitle (Strong B1 / B2 Bridge / B2 Foundation / B2 Confidence) carrying the B1/B2 distinction.

**Owner decision flagged (not part of this plan's default):** under a strict 1:1 tier-to-content reading, L101–140 (B1 content, currently LEVEL C) would argue for "LEVEL B". Recommend **not** changing those (the C pill already spans "Beginning B1 → B2" in the authored design, L81–140), keeping this fix to the 60 colliding files.

**Fix:** change 3 lines in `build.cjs` (`pill: 'LEVEL C'` for the three `b2*` bands). Labels ('B2 Bridge' etc.) stay — they are informative subtitles.

### 1.2 L13's LEVEL B stamp

- L13 "Have / Has — Describing Possessions" is stamped `LEVEL B`; L12 and L14 are stamped `LEVEL A`. Correct label: **LEVEL A** (it sits inside the elementary band, L1–40).
- Root cause differs from the L141–200 bug: **L1–29 were hand-authored outside the generator** (`build.cjs` line 361: the manual JSON "holds QC records… those lessons are built outside this generator"; `lesson-library/lessons/lesson13.html` does not exist in the repo). The pill came from the external builder, not `BAND_META`.
- Production object (from the snapshot): `lesson-pdfs/52/1785941563243-y1jl66i2si.pdf` — note the **legacy timestamp object name**, unlike the slug names of L30–200. The re-upload must target this exact path; `pdf_name` in the DB stays `Lesson_013_Have_Has_Describing_Possessions.pdf`.

**Fix:** author `lesson-library/data/lesson13.json` from the extracted PDF text (schema per `lesson101.json`; `band: 'elementary'` so `BAND_META` yields the LEVEL A pill), then `BUILD_FROM=13 node build.cjs` → `node make-pdf.cjs 13`. Content parity against the current PDF text is a mandatory gate (only the header pill may differ).

### 1.3 Exactly which source files change

| File | Change | Why |
|---|---|---|
| `lesson-library/build.cjs` | 3 lines: b2bridge/b2found/b2conf pill → `'LEVEL C'` | Root cause of the 60 wrong stamps |
| `lesson-library/data/lesson13.json` | **new file** (from extracted L13 content, band `elementary`) | L13 has no source in the repo |
| `lesson-library/lessons/lessonNNN.html` | regenerated (101–200 + 13) by `build.cjs` | Build artifact feeding make-pdf |
| `lesson-library/pdf/Lesson_NNN_*.pdf` | regenerated (60 + 1) by `make-pdf.cjs` | The corrected PDFs |
| `lesson-library/manifest.json` | auto-updated by `build.cjs` | Manifest records pill/band/pages |

**Regeneration commands** (run from repo root):
```
node lesson-library/build.cjs                    # default BUILD_FROM=101 → rewrites HTML for 101-200
BUILD_FROM=13 node lesson-library/build.cjs      # writes lesson13.html
node lesson-library/make-pdf.cjs 13 141 142 ... 200   # explicit lesson list
```
**Content preservation guarantee:** for all 61 files the ONLY permitted diff vs the current PDF text is the header pill token. A word-level text diff (existing `pdf-text-extract.cjs` output vs new) is the acceptance gate; any other diff blocks the upload.

### 1.4 Storage re-upload (separate authorization required)

- New script `lesson-library/production-release/reupload-pdfs.cjs`: for each target lesson, read `pdf_path`/`pdf_name` from the Production DB (exact object names — L13's legacy timestamp name included), `upload(path, bytes, { upsert: true, contentType: 'application/pdf' })` with the service key. DB columns are **not** touched (object names unchanged; only object bytes replaced).
- **Phase 0 backup (mandatory, read-only):** download the current bytes of all 61 target objects to `lesson-library/backups/pre-label-fix-pdfs/` before any overwrite.
- Note: Supabase Storage/CDN may serve the previous bytes briefly after upsert; verification uses a direct download with cache bypass and re-check after a short delay.

---

## 2. Grammar gap — the Second Conditional

### 2.1 Placement: expand **L97 "Giving Advice" in place**

No lesson may be inserted: every key (curriculum rows, `lessons.curriculum_lesson_id` links, vocabulary rows, PDF object names, student progress) is keyed to lesson numbers; renumbering 200 lessons would be a destructive migration. L97 is the only viable host:

- **Why L97:** (a) it already teaches the advice chunk ("If I were you, I would…"), so the full system extends rather than replaces; (b) it sits in the B1 band 9 lessons after the First Conditional (L86) — close enough for explicit contrast, late enough to avoid interference; (c) it precedes the Third Conditional (L138, 41 lessons later) and Mixed (L177), supplying their missing prerequisite; (d) its topic (advice) naturally hosts unreal-present conditionals beyond the fixed chunk.
- **Teaching load (complete Second Conditional, not just the chunk):**
  1. Form: `If + past simple, would/wouldn't + base verb` (unreal present/future)
  2. `were` for all persons (If I were / If she were) — already flagged as the L97 "wrong/right" pair, now systematised
  3. Contractions: `I'd / wouldn't`
  4. Meaning contrast vs L86: real future (If it rains, I'll stay) vs unreal present (If I had time, I would travel)
  5. "If I were you…" kept as one exponent of the system, not the whole lesson
  - New examples: "If I had more free time, I would learn the guitar." / "If we lived closer, we would visit every week." / "She would help if you asked her."
- **Relationship checks:** L86 (first, real) → **L97 (second, unreal present — FULL SYSTEM)** → L104 (zero — general truths; contrast box added per §4) → L138 (third, unreal past) → L177 (mixed). Every later conditional now has its foundation. L97's existing 10 vocabulary items (advice, problem, solution, worried…) are retained; no DB vocabulary change.
- **Files:** `lesson-library/data/lessons-91-100.json` (L97 entry: grammar.rule/ex + 2 practice + quiz items), regenerate `lesson97.html`/PDF (`BUILD_FROM=97`), re-upload 1 PDF. **DB: none.**

---

## 3. Duplicate-grammar replacements (keep titles; swap the grammar slot)

All three are JSON edits + PDF regeneration + 1-PDF re-uploads. **DB: none** (existing 10-word vocabulary lists are kept; examples re-frame them).

### 3.1 L161 "Technology and AI" (b2found, month 17)

| | Current | Proposed |
|---|---|---|
| Grammar | Past modals of deduction — **verbatim repeat of L132** | **`used to + verb` vs `be used to + -ing` vs `get used to + -ing`** |
| Vocabulary | 10 tech items (device, data, …) | unchanged — reframed: "People **used to keep** paper files. I **am used to** cloud storage. Older staff **can't get used to** AI assistants." |
| Outcomes | — | Distinguish past habit vs familiarity vs adaptation; use all three frames about technology; write a 6-sentence "adapting to new tech" paragraph |
| Why here | — | Deepens L113 (B1 `used to`) into the classic B2 three-way contrast — a true spiral-up, not a repeat; the theme is a natural host; fills the one B2 gap in the aspect/modality family not already covered (be-passives L125/126, modal passives L156, future passive L158 all exist) |

### 3.2 L190 "Travel Writing" (b2conf, month 19)

| | Current | Proposed |
|---|---|---|
| Grammar | Participle clauses for scenery — **repeats L169** (21 lessons earlier) | **Inversion after negative/restrictive adverbials for emphasis** — "Never have I seen such a sunset." / "Only in Samarkand can you hear this silence." / "Rarely does a place feel so timeless." |
| Vocabulary | 10 travel-writing items (journal, itinerary, vivid, hidden gem, off the beaten track…) | unchanged — the register items pair naturally with inverted emphasis |
| Outcomes | — | Transform plain sentences into emphatic inversions; deploy 2–3 in the existing 150-word travel piece; recognise the register effect |
| Why here | — | Inversion is the canonical B2/C1 travel-writing device, absent from the entire ladder; b2conf is the writing-mastery band; follows L186's narrative toolkit as the rhetorical capstone |

### 3.3 L195 "Interview Masterclass" (b2conf, month 20)

| | Current | Proposed |
|---|---|---|
| Grammar | Modal perfects self-review — **repeats L162** | **`get`-passives in career contexts** — get hired / get shortlisted / get promoted / get rejected / get laid off; register contrast with be-passive |
| Vocabulary | 10 career items (strength, achievement, reference, notice period…) | unchanged — "I **got shortlisted** thanks to my references. She **got promoted** within a year." |
| Outcomes | — | Form get-passives; choose be- vs get- by register; answer three interview questions using them; sustain a 2-minute mock interview |
| Why here | — | Completes the passive family as a spiral close (be-passive 125/126 → modal passive 156 → future passive 158 → **get-passive 195**); authentic interview register; the final band should add new system, not re-review |

---

## 4. Remaining audit findings — necessary vs optional

| Finding | Verdict | Action |
|---|---|---|
| Zero conditional (L104) after first (L86) | **Necessary (minimal)** | Add a contrast box to L104 ("zero = general truth, first = real future — you met first at L86; both share If + present") — no reorder, no renumbering. 1 PDF |
| Present Continuous (L49) after Past Simple (L41–42) | **No change** | Sound material; the order is defensible as separate block openers; renumbering cost is prohibitive. Document rationale |
| Articles systematised at L114 | **No change** | Defensible as explicit consolidation after 100 lessons of implicit exposure; moving it would orphan later references |
| Plain will-future never explicit | **Optional, recommended** | Add a short "will vs going to" contrast section to L50 "Making Plans" (its going-to topic hosts it). 1 PDF. No DB change |
| Linking language 4× (137/149/165/185); PP family 6× | **Optional** | Add a consolidation note to L185 mapping it against L149 (one PDF). The PP exposures are a genuine spiral (intro → for/since → vs Past Simple → just/already/yet → PPC → PPC-vs-PP) — no change |
| Zero-new-word workshops L33/34/37/47/88 | **Deferred** | Feasible (JSON sources exist for all five) **but** requires DB `lesson_vocabulary` INSERTs for L1–100 rows (the 1–100 vocab was imported outside the current pipeline) and care with `student_vocabulary_favorites` FKs (523 rows). Add-only strategy (keep old items). Requires separate authorization — recommend deferring until after P0/P1 |
| Review-lesson titles L40/60/80 ("Elementary"/"Pre-Intermediate"/"Strong A2") | **Deferred** | Requires DB title UPDATEs + 3 PDF regens; cosmetic. Defer |

---

## 5. Implementation sequence (dependency-aware)

| # | Task | Lessons | Files | PDF regen | DB write | Validation | Risks |
|---|---|---|---|---|---|---|---|
| 0 | **Backup current PDFs** (read-only) | 13, 50, 97, 104, 141–200, 161, 185, 190, 195 (68 objects) | → `backups/pre-label-fix-pdfs/` | No | No | Byte sizes + hashes recorded | None |
| 1 | **Pill fix** in `build.cjs` (3 lines) | — | `build.cjs` | No (enables) | No | `node --check`; diff review | None |
| 2 | **Regenerate L141–200** | 60 | 60 HTML + 60 PDF + manifest | **Yes** | No | Header scan = 60/60 `LEVEL C`; word-level text diff vs backups shows ONLY the header token changed | Template/Chrome path (`CHROME` env); build validate() must pass |
| 3 | **L13 rebuild** | 13 | new `lesson13.json` + 1 HTML + 1 PDF | **Yes** | No | Extract new PDF: header `LEVEL A`; content parity vs backup (only header differs) | Template drift vs hand-authored original — parity gate mandatory |
| 4 | **L97 Second Conditional** | 97 | `lessons-91-100.json` + 1 HTML + 1 PDF | **Yes** | No | PDF contains full system + keeps "If I were you"; conditional chain L86→97→138→177 documented; build validate() | Overloading one lesson (mitigated: advice topic absorbs it; quiz split across two pages) |
| 5 | **L161/L190/L195 substitutions** | 3 | 3 JSONs + 3 HTML + 3 PDFs | **Yes** | No | `audit-duplication` re-run: no dedup hits on 161/190/195; PDFs contain the new grammar; existing vocab lists unchanged | Topic-grammar fit (reviewed above) |
| 6 | **Optional batch** | 50, 104, 185 | 3 JSON/band files + 3 PDFs | **Yes** | No | PDF text contains the added sections | Low |
| 7 | **Storage re-upload** (SEPARATE AUTHORIZATION) | all touched (61–68) | Storage objects only | n/a | **No** (object names unchanged) | Service download byte-diff vs local; delayed re-check for CDN cache; student-facing spot check | Overwrite error (mitigated: Phase-0 backup + exact-path targeting); CDN cache lag |
| 8 | **Re-audit** | all 200 | — | No | No | Header scan 200/200 correct; duplication scan clean; the 13 DB integrity checks unchanged | None |

**Sequence dependencies:** 0 → 1 → 2 → 3 → 4 → 5 → (6) → gate re-validation → 7 → 8. Tasks 2–5 are independent of each other after task 1 and may be batched into one build+PDF run. **Total Production surface:** 61–68 Storage objects replaced; **zero DB writes; zero deploys** (the frontend serves PDFs from Storage; no code change ships).

---

## 6. Protection requirements (restated)

- No Production/Staging DB writes anywhere in this plan (Storage object byte replacement in task 7 is not a DB write and still needs its own authorization).
- No PDF edits or regeneration executed now — everything above is prepared work.
- No commits/pushes; no deployments; no env/flag changes; no student-data changes; existing lesson content preserved except the four grammar-slot substitutions (L97/161/190/195) explicitly specified above.

**Awaiting approval.** On approval the execution order is: Phase 0 backup → tasks 1–5 (+ optional 6) with the local validation gate → separate authorization for task 7 (Storage) → task 8 re-audit.
