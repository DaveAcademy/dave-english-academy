# Vocabulary Learning Library — Phase 2 Report

**Date:** 2026-11-24 · **Scope:** READ-ONLY analysis. No application code, schema, or production data was modified. Live figures were read via `supabase db query --linked` (read-only SELECTs only).
**Predecessor:** Vocabulary Investigation Report (Phase 1, same day).
**Model note:** This environment does not support runtime model switching. All work was done with one model; the complex steps (live DB verification, data-integrity analysis, architecture design) used full reasoning capability.

---

## 1. Verified vocabulary inventory (live production, 2026-11-24)

Access used: `supabase db query --linked` against project `usqzcsoolkbuxyiiawmx` (CLI 2.109.1, linked project, read-only SELECT). This is the same access path documented in `docs/READING_SUPABASE_RECOVERY_FINAL_REPORT.md`. RLS does not apply to this connection (runs at owner level), which is why Phase 1's anon-REST attempts returned zeros.

### lesson_vocabulary — 938 rows

| Metric | Value |
|---|---|
| Total / active / inactive | 938 / 938 / **0** (no archived concept exists — only `is_active`) |
| Lessons covered | 100 of 100 `curriculum_lessons` (avg 9.4 words/lesson) |
| `example` filled | 938 (100%) |
| `pronunciation` filled | 815 (87%) |
| `image_path` filled | **0** (feature unused in practice) |
| `part_of_speech` filled | 96 (10%) — free-form values, see §4 |
| `dictionary_candidate` (SRS-eligible) | 646 |
| Duplicates | see §2 |

### dictionary_entries — 396 rows

| Metric | Value |
|---|---|
| Total | 396 (286 seeded by migration `0117`, +110 by `0120`; unchanged since) |
| `difficulty` set | 396 (100%): beginner 323 · intermediate 73 · advanced 0 |
| `part_of_speech` set | 396 (100%): noun 210 · verb 100 · adjective 70 · adverb 16 |
| `pronunciation` filled | 388 (98%) |
| `example` / `example_uzbek` | 396 / 396 (100%) |
| `usage_note` | 47 (12%) |
| `alternate_translations[]` used | 5 |
| `audio_path` | **0** (no stored audio, see §3) |

### Related state

| Table | Rows | Notes |
|---|---|---|
| `student_dictionary_words` | 683 | SRS: NEW 189 · LEARNING 89 · REVIEWING 390 · LAPSED 15 · **MASTERED 0** |
| `student_vocabulary_favorites` | 523 | dual-source since `20261018000014` |
| `students` / `lessons` / `curriculum_lessons` | 61 / 100 / 100 | curriculum fully published 1–100 |

**Authoritative-source recommendation:** `dictionary_entries` should be the authoritative source for the independent topic library. Rationale: enforced uniqueness (`lower(english)`), 100% POS/difficulty/example coverage, EN+UZ examples, trigram search indexes, already SRS-linkable (`student_dictionary_words.dictionary_entry_id`), already in unified search and favorites. `lesson_vocabulary` remains the curriculum-owned pool for lessons and games; the 182 shared words are bridged (§2, §7).

---

## 2. Duplicate and source-overlap analysis (live queries)

| Measure | Result |
|---|---|
| Same English word repeated within `lesson_vocabulary` | **144 groups** (260 rows involved in exact EN+UZ duplicates) |
| Unique English words in **both** sources | **182** (263 lesson rows) |
| Translation mismatches between sources (raw) | **91 of 263 rows** |
| After normalizing Uzbek apostrophes (`ʻ`/`ʼ` vs `'`) | **66** → ≈25 genuine semantic variants, rest orthographic noise |

Examples (from live sample):
- Orthographic-only: `street` → lesson `Ko'cha` vs dict `koʻcha` (three separate lesson rows).
- Genuine variants: `bed` → `To'shak` (lesson) vs `krovat` (dict); `desk` → `Parta` vs `parta/stol`; `hobby` → 4 different lesson translations (`Qiziqish`, `Qiziqish, mashg'ulot`, `sevimli mashg'ulot`, `Sevimli mashg'ulot`) plus dict `hobbi`; `change` → lesson `Qaytim` (likely a typo) vs dict `oʻzgartirmoq`.
- Top duplicates within lessons: `agree`, `hobby`, `plan`, `proud`, `respect`, `sometimes`, `street`, `usually` ×4 each.

**Assessment:** entries can be linked reliably by `lower(english)` (182 overlaps confirmed), but automated merging is **not safe without human review** because of the ~66 normalized mismatches and 144 in-lesson duplicate groups. Recommended policy:
1. Apostrophe/orthography normalization is safe to automate.
2. Translation conflicts require a teacher review queue (the `change → Qaytim` case shows data errors exist).
3. The library must key words by UUID (`dictionary_entries.id`), never by text — consistent with migration `0048`'s design note.

---

## 3. Audio and pronunciation audit

**Current state: production has zero stored word audio.**

| Component | Status |
|---|---|
| `dictionary-audio` storage bucket (public) | Exists, but **0 objects today**. Nov-18 recovery evidence (`docs/READING_SUPABASE_RECOVERY_FINAL_REPORT.md`) recorded 5.24 MB of MP3s; the Nov-24 live count shows the bucket empty. Cross-check: `attachments` 143 objs/154 MB, `game-content` 111 objs/1.6 MB — same project, so the audio objects are gone. |
| `lesson_vocabulary.audio_path` / `image_path` usage | 0 rows use either |
| `dictionary_entries.audio_path` | 0 rows |
| Browser TTS fallback | Working — `src/features/dictionary/components/shared.jsx:17-34`: HTML5 `<audio>` from `{SUPABASE_URL}/storage/v1/object/public/dictionary-audio/{source}/{id}.mp3`, falls back to `speechSynthesis` when the MP3 is missing. Since the bucket is empty, **100% of pronunciation today is browser TTS.** |
| Edge Function `supabase/functions/dictionary-tts` | Complete (Azure `en-US-JennyNeural`, writes MP3 to the bucket, per-word idempotent). **Unused because:** (a) no client code invokes it (verified — no `invoke('dictionary-tts')` in `src/`), and (b) it 503s without `AZURE_SPEECH_KEY`/`AZURE_SPEECH_REGION` secrets (`index.ts:135-140`), which are not among the 23 configured secret names per the recovery evidence. |

**Recommended audio strategy (no generation performed):**
1. Configure the two Azure secrets, then run one batch backfill of all 396 `dictionary_entries` + optionally the 938 lesson words through the existing function — the path convention `{source}/{id}.mp3` already matches the client.
2. Going forward: generate at entry-creation time (admin tool calls the function) or a small scheduled batch for missing audio. Idempotent per word.
3. **Capacity/cost:** ≈45 KB per word MP3 → 1,500 words ≈ 65 MB (trivial for Supabase storage; the whole bucket was 5.24 MB for ~100+ words). Azure free tier is 0.5 M chars/month; 1,500 words ≈ 9 K chars. Negligible.
4. Keep the browser-TTS fallback permanently (it already works on mobile).
5. Reuse: the bucket, path convention, client player, and edge function are all reusable as-is — only secrets + a caller are missing.

---

## 4. Difficulty-scale audit

| # | Scale | Defined at | Used by | Assignment |
|---|---|---|---|---|
| 1 | `beginner` / `intermediate` / `advanced` | `dictionary_entries.difficulty` CHECK (`0116:25`) | Dictionary, future library | Curated at seed time; 323/73/0 — **no `advanced` used** |
| 2 | `very_easy` … `very_hard` (5-tier) | `game_content_bank.difficulty` (`0144`) | 3 content games (Sentence Scramble, Word Detective, Grammar Battle) | Curated per item with `min_lesson_number` provenance |
| 3 | Academy level groups `A`, `A1`, `B`, `C` | `src/features/games/utils/levels.js` (`LEVELS`), `lessons.level`, RLS | Lessons, student scoping, DictionaryAdmin tabs (`A`,`A1`,`B`,`C`) | Students/lessons assigned administratively; A1 is display-renamed "D" (`src/lib/levels.js:17`) |
| — | Placement bands A1–B2 | placement test (`locales/en/placement.json`) | Placement estimation only | Computed, not stored on words |
| — | Free-form POS in `lesson_vocabulary` | teacher input | 96 rows: `greeting`, `imperative`, `number`, `question`, `question word`, `phrase`, `noun phrase`, `verb phrase`, `pronoun` | Inconsistent vs dictionary's clean 4 values |

## 5. Proposed CEFR mapping

One standard: add `cefr text CHECK (cefr IN ('A1','A2','B1','B2','C1','C2'))` to `dictionary_entries` (nullable during migration). Keep legacy columns; do not repurpose them.

| Existing value | Proposed CEFR | Confidence / rule |
|---|---|---|
| `dictionary_entries.beginner` (323) | **A1** default, review band A1–A2 | High-frequency core; auto-assign A1, flag words containing irregular forms for review |
| `dictionary_entries.intermediate` (73) | **B1** default, review band A2–B1 | Auto-assign B1; teacher spot-check |
| `dictionary_entries.advanced` (0) | **B2+** (unused) | Reserved |
| `game_content_bank.very_easy` | A1 | Structural mapping only |
| `game_content_bank.easy` | A1–A2 | „ |
| `game_content_bank.medium` | A2–B1 | „ |
| `game_content_bank.hard` | B1–B2 | „ |
| `game_content_bank.very_hard` | B2+ | „ |
| Academy level `A` | pre-A1/A1 | Students, not words |
| Academy level `A1` | A1–A2 | „ |
| Academy level `B` | A2–B1 | „ |
| Academy level `C` | B1–B2+ | „ |

**Explicitly NOT auto-assigned to words:** CEFR is a band estimate. Bulk-converting 396 existing labels is acceptable (they were curated), but new library entries must get CEFR per word during content authoring (frequency + grammatical complexity + curriculum anchor), not by a formula. Words appearing in Lessons 1–20 should not be labelled above A2 regardless of other signals.

---

## 6. Topic taxonomy proposal (~30 topics)

Structure: Topic → Subtopics (2–6 each) → Words. Designed for Uzbek-speaking learners: everyday first, academic/professional later, CEFR-gated per subtopic. Extensible: adding a topic/subtopic is a row insert, never a migration.

| # | Topic | Subtopics | Example words |
|---|---|---|---|
| 1 | Family & Relationships | family members; marriage; friendship; life stages | mother, uncle, wedding, neighbour |
| 2 | People & Appearance | body; face; description; character | tall, kind, smile,性格→character |
| 3 | Home & Furniture | rooms; furniture; appliances; rent | kitchen, wardrobe, fridge, landlord |
| 4 | Daily Life & Routines | daily actions; chores; free time | wake up, sweep, hobby |
| 5 | Food & Drink | fruit/vegetables; meals; cooking; restaurant | bread, beef, fry, menu |
| 6 | Shopping & Money | shops; clothes shopping; prices; banking | discount, receipt, cash, account |
| 7 | Clothing & Fashion | clothes; footwear; sizes; materials | shirt, sandals, fit, cotton |
| 8 | City & Places | buildings; directions; transport stops | bridge, corner, pharmacy |
| 9 | Travel & Transport | vehicles; airport/train; hotel; holidays | departure, luggage, booking, abroad |
| 10 | Weather & Nature | weather; seasons; plants; animals | humid, blossom, Pet→…, wildlife |
| 11 | Time & Dates | clock; days/months; frequency; deadlines | midnight, weekday, rarely, deadline |
| 12 | Numbers & Quantity | cardinal/ordinal; fractions; measurements | three-quarter, dozen, width |
| 13 | Health & Body | illness; medicine; hospital; healthy habits | fever, prescription, recovery |
| 14 | Sports & Fitness | ball games; gym; competition | referee,stretch→stretch, tournament |
| 15 | Education & School | school; university; studying; exams | semester, tuition, revise |
| 16 | Work & Profession | jobs; office; job search; workplace | employer, shift, apply, colleague |
| 17 | Business & Economy | companies; trade; marketing; finance | profit, invoice, demand, invest |
| 18 | Technology & Devices | computers; phone/internet; social media | download, password, upload, notify |
| 19 | Communication | conversation; phone calls; letters/email; manners | greet, reply, apology, polite |
| 20 | Emotions & Opinions | feelings; opinions; agreement/disagreement | worried, suggest, although, appreciate |
| 21 | Thinking & Learning | mind; memory; problem-solving; ideas | decide, remind, solution, curious |
| 22 | Law & Society | rules; crime; government; citizenship | fine, guilty, election, law |
| 23 | Media & Arts | film; music; books; art | plot, concert, novel, exhibition |
| 24 | Culture & Traditions | Uzbek culture; world cultures; festivals | Navruz, tradition, ceremony, custom |
| 25 | Geography & World | countries; landscape; nationalities | border, desert, abroad, passport |
| 26 | Science & Environment | nature science; environment; energy | research, pollution, renewable |
| 27 | Verbs of Action | movement; senses; speech acts | stare, whisper, grab, hesitate |
| 28 | Adjectives & Description | size; quality; condition | enormous, reliable, ancient, shabby |
| 29 | Function & Connectors | linkers; discourse; filler; question tools | however, therefore, in fact, whereas |
| 30 | Academic & Advanced | abstract nouns; formal register; idioms | assumption, threshold, breakthrough, ʻbreak the iceʼ |

Rules: subtopics are free-form rows; a word lives in exactly one primary subtopic (multiple-topic links allowed sparingly — see §7); overlap avoided by "one primary home" policy; every subtopic carries an indicative CEFR band so browsing filters naturally.

---

## 7. Recommended database architecture (design only — no migrations written)

**Principle: extend Dictionary V1; no parallel systems.**

```
vocabulary_topics            vocabulary_entry_topics
  id bigint PK                 id bigint PK
  parent_id → vocabulary_topics (NULL = topic; set = subtopic)
  slug text unique             entry_id → dictionary_entries.id (cascade)
  name_en, name_uz             topic_id → vocabulary_topics.id (cascade)
  icon, display_order          is_primary boolean
  is_active, timestamps        unique (entry_id, topic_id)
                               unique partial: one is_primary per entry
dictionary_entries (existing, authoritative)
  + cefr text NULL CHECK(A1..C2)        (new, §5)
  + verification text DEFAULT 'verified' (new: verified|needs_review)
  + related_words text[] NULL            (new, optional)
student_dictionary_words (existing) — unchanged; already links entry_id
student_vocabulary_favorites (existing) — unchanged
lesson_vocabulary (existing) — unchanged; stays curriculum-owned
```

Key decisions:
1. **One self-referencing `vocabulary_topics` table** instead of two tables — supports "Topics → Subtopics" now and deeper nesting later without restructuring (requirement §4 of the brief). Enforce depth ≤ 2 with a simple CHECK trigger if desired.
2. **M2M `vocabulary_entry_topics`** with `is_primary` — most words single-topic; genuinely multi-topic words (e.g. `change`) get one primary + optional secondary. Browse lists use primary; Search shows all.
3. **`dictionary_entries` is the library source of truth** (§1). Lesson words are NOT copied in. The existing `search_dictionary_unified()` already spans both sources, and `student_dictionary_words` already links entries — zero SRS/favorites/games changes.
4. **RLS:** topics/entry_topics = SELECT for any authenticated user (`0116` precedent), writes admin/teacher only.
5. **Future admin content management** reuses `/vocabulary` bulk-import patterns (`src/utils/vocabularyImport.js`) extended with topic + CEFR columns.
6. `game_content_bank` untouched; topic-based game rounds can come later via `student_available_vocabulary()`-style RPCs.

---

## 8. Student interface recommendations (no pages removed)

Within `/dictionary` (`src/features/dictionary/pages/Dictionary.jsx`, tabs list at line 26):

1. **Add a "Topics" (Browse) tab as the first tab**: Topics grid → Subtopic list → Word cards. Word cards reuse the existing row/card patterns (star, speaker, image) from `MyVocabulary.jsx` and open the existing practice flow.
2. **Learn / Review / Challenge / Progress / Leaderboard / Knowledge / Words / Search stay untouched** — they are server-driven and independent of browsing.
3. **Search** gains an optional topic filter chip (RPC already ranked server-side; filter parameter only).
4. **Words tab**: add a topic column/filter (server-side via the new join).
5. **Unifying `/my-vocabulary`:** yes — it is nav-hidden and overlaps Progress + Words. Phase 3+ can fold its Mastery Overview into `Progress` and its word list into `Words`, keeping the route as a redirect. Do not remove it now.
6. Navigation unchanged (`PortalNav.jsx` single "Dictionary" item) — the library lives inside it, so no new nav clutter.

---

## 9. SQL verification script (read-only — for Supabase SQL Editor / `db query`)

Executed successfully on 2026-11-24; preserved here for reproducibility. SELECT-only.

```sql
-- 1. Inventory
select (select count(*) from public.lesson_vocabulary) lv_total,
       (select count(*) from public.lesson_vocabulary where is_active) lv_active,
       (select count(*) from public.lesson_vocabulary where not is_active) lv_inactive,
       (select count(*) from public.dictionary_entries) de_total,
       (select count(*) from public.student_dictionary_words) srs_rows,
       (select count(*) from public.student_vocabulary_favorites) favorites,
       (select count(*) from public.students) students;

-- 2. Field coverage
select (select count(*) from public.lesson_vocabulary where coalesce(example,'')<>'') lv_example,
       (select count(*) from public.lesson_vocabulary where coalesce(pronunciation,'')<>'') lv_pron,
       (select count(*) from public.lesson_vocabulary where coalesce(image_path,'')<>'') lv_image,
       (select count(*) from public.lesson_vocabulary where coalesce(part_of_speech,'')<>'') lv_pos,
       (select count(*) from public.lesson_vocabulary where dictionary_candidate) lv_candidates,
       (select count(*) from public.dictionary_entries where coalesce(pronunciation,'')<>'') de_pron,
       (select count(*) from public.dictionary_entries where coalesce(audio_path,'')<>'') de_audio,
       (select count(*) from public.dictionary_entries where difficulty is not null) de_diff_set;

-- 3. Duplicates & overlap
select (select count(*) from (select lower(english) e from public.lesson_vocabulary group by 1 having count(*)>1) d) lv_dup_groups,
       (select coalesce(sum(c),0) from (select count(*) c from public.lesson_vocabulary group by lower(english), lower(uzbek) having count(*)>1) d2) lv_dup_exact_rows,
       (select count(*) from (select lower(l.english) e from public.lesson_vocabulary l join public.dictionary_entries d on lower(l.english)=lower(d.english) group by 1) x) overlap_words,
       (select count(*) from public.lesson_vocabulary l join public.dictionary_entries d on lower(l.english)=lower(d.english) where lower(l.uzbek)<>lower(d.uzbek)) mismatch_raw,
       (select count(*) from public.lesson_vocabulary l join public.dictionary_entries d on lower(l.english)=lower(d.english)
          where lower(translate(l.uzbek,'ʻʼ',''''''))<>lower(translate(d.uzbek,'ʻʼ',''''''))) mismatch_norm_apostrophe;

-- 4. Translation-mismatch sample (teacher review queue input)
select lv.english, lv.uzbek lesson_uz, de.uzbek dict_uz
from public.lesson_vocabulary lv
join public.dictionary_entries de on lower(lv.english)=lower(de.english)
where lower(lv.uzbek)<>lower(de.uzbek) limit 50;

-- 5. Distributions
select 'srs:'||state k, count(*) c from public.student_dictionary_words group by 1
union all select 'de_diff:'||coalesce(difficulty,'(null)'), count(*) from public.dictionary_entries group by 1
union all select 'lv_pos:'||part_of_speech, count(*) from public.lesson_vocabulary where part_of_speech is not null group by 1
union all select 'de_pos:'||part_of_speech, count(*) from public.dictionary_entries where part_of_speech is not null group by 1
order by k;

-- 6. Audio bucket state
select bucket_id, count(*) objs, pg_size_pretty(coalesce(sum((metadata->>'size')::bigint),0)) sz
from storage.objects group by 1;
```

---

## 10. Risks, dependencies, implementation priorities

**Risks**
- *Translation conflicts:* 66 normalized mismatches (plus ~25 genuine variants) — merging/curating needs a teacher review queue, not automation.
- *Empty audio bucket:* pronunciation quality depends on browser TTS until the Azure secrets are set and a backfill runs — user-visible quality risk if the library grows before audio.
- *CEFR drift:* mechanical mapping of the 3-tier scale would leave 0 `advanced` words and over-label A1; per-word review needed for anything above A2.
- *Blast radius:* any change to `lesson_vocabulary` ripples into ~25 game RPCs and the knowledge read model (`20261018000015-22`); the proposal avoids touching it.
- *Process:* production migrations require the migration-ledger workflow; regenerate `supabase/production-types.ts` after DDL (it is already stale, dated Sep 9).

**Dependencies**
- Azure Speech secrets (`AZURE_SPEECH_KEY/REGION`) for TTS.
- Supabase SQL editor / migration pipeline access for Phase 3 DDL.
- Teacher/admin availability for translation-conflict review and CEFR spot-checks.

**Priorities (suggested order, not started)**
1. P0 — Decide taxonomy sign-off (§6) and entry standard (§11 below).
2. P0 — Configure TTS secrets + audio backfill (smallest effort, biggest UX gain).
3. P1 — Migration: `vocabulary_topics` + `vocabulary_entry_topics` + `cefr` column; regenerate types.
4. P1 — Seed ~30 topics/subtopics; link existing 396 entries (auto via 182-overlap + review queue for the 66 conflicts).
5. P2 — "Topics" tab in `/dictionary`; topic filter in Search/Words.
6. P2 — Author new library entries against the standard (accuracy over volume).
7. P3 — Fold `/my-vocabulary` into `/dictionary` Progress/Words; topic-based game rounds.

## 11. Recommended vocabulary entry standard

**Mandatory:** `english` (word or expression, unique per `lower(english)`), `uzbek` (primary translation), `part_of_speech` (restricted to noun/verb/adjective/adverb/phrase/adverbial — extend the CHECK, retire free-form variants), `cefr`, primary topic link.
**Optional:** `pronunciation` (IPA in the existing text column), `audio_path`, `image_path` (only where a picture genuinely teaches the word — nouns/concrete verbs), `definition_en`, `example` + `example_uzbek` (both required in practice — currently 100%), `usage_note`, `alternate_translations[]` (dialect/secondary), `related_words text[]`, `verification` status.
**Deliberately excluded:** per-topic difficulty overrides, JSON flexibility blobs, numeric difficulty — one CEFR enum is the single standard (§5).

---

## Project continuity summary

**Verified findings:** 938 lesson words (100% active, 100 lessons) + 396 dictionary entries (fully POS/difficulty/example-covered); 182 shared words with 66 post-normalization translation conflicts; zero stored audio and zero images despite working pipeline code; SRS at 683 rows with no MASTERED words yet; favorites 523.

**Unresolved questions:** (1) who owns teacher review of the 66 translation conflicts; (2) final topic taxonomy sign-off; (3) whether lesson vocabulary should ever join the topic library directly or only via entries; (4) Azure TTS account owner.

**Recommended next phase:** Phase 3 — implementation planning for the two new tables + CEFR column (migration design only), the topic-management admin UX, and the `/dictionary` Topics tab; beginning with the P0 items (taxonomy sign-off + TTS enablement).
