# Vocabulary Library — Phase 3: Taxonomy Finalization & Implementation Preparation

**Date:** 2026-11-24 · **Scope:** Planning and content standards only. No production data, migrations, SRS behavior, or application code changed. Live figures re-verified via read-only `supabase db query --linked` where cited.
**Foundation:** Phase 1 investigation + Phase 2 report (`docs/VOCABULARY_LIBRARY_PHASE2_REPORT.md`).
**Model note:** environment does not support runtime model switching; reasoning-grade analysis was used for the integrity-sensitive tasks (taxonomy design, conflict classification, migration design).

---

## Deliverable 1 — Finalized working taxonomy

30 topics, 100+ subtopics. Stable slugs (immutable once published; renames allowed, slug never changes). Extensible: a new topic/subtopic is an INSERT, never a migration. Words get **one primary** topic; genuinely poly-context words may take one secondary link (`is_primary=false`).

**Band codes:** coverage intended for that CEFR band, informative not restrictive.

| # | Slug | Name (EN / UZ) | Subtopics (with focus) | Example words | Band | Overlap risk |
|---|------|----------------|------------------------|---------------|------|--------------|
| 1 | `family-relationships` | Family & Relationships / Oila va qarindoshlik | family members (core kinship) · marriage & wedding · friendship · life stages · relatives-in-law | mother, uncle, wedding, engagement, neighbour, toddler, in-laws | A1–B1 | #2 (people) |
| 2 | `people-appearance` | People & Appearance / Odamlar va tashqi ko'rinish | body parts · face & features · physical description · character traits | shoulder, freckles, slim, generous | A1–B2 | #1, #20 |
| 3 | `home-furniture` | Home & Furniture / Uy va mebellar | rooms · furniture · appliances · household items · renting | hallway, wardrobe, kettle, pillow, landlord | A1–B1 | #6 (shopping) |
| 4 | `daily-life` | Daily Life & Routines / Kundalik hayot va kundalik ishlar | daily actions · chores · free time · habits | wake up, sweep, laundry, usually | A1–A2 | #11 (time) |
| 5 | `food-drink` | Food & Drink / Ovqat va ichimliklar | fruit & vegetables · meals · cooking · restaurant & cafe · diets | beef, fry, napkin, starter, vegetarian | A1–B1 | #6 (money/restaurant) |
| 6 | `shopping-money` | Shopping & Money / Xarid va pul muno-sabotlari | shops · paying & banking · prices & bargains · online shopping | receipt, discount, cash, refund, e-commerce | A1–B2 | #5, #17 |
| 7 | `clothing` | Clothing & Fashion / Kiyim va moda | clothes · footwear & accessories · sizes & fit · materials & care | shirt, sandals, sleeve, cotton, try on | A1–B1 | #3 (laundry) |
| 8 | `city-places` | City & Places / Shahar va joylar | buildings & services · streets & directions · urban life | pharmacy, crossroads, sidewalk, skyscraper | A1–B2 | #9, #25 |
| 9 | `travel-transport` | Travel & Transport / Sayohat va transport | vehicles · air travel · rail & road · accommodation · documents | departure, luggage, platform, hostel, visa | A2–B2 | #8, #25 |
| 10 | `nature-weather` | Nature & Weather / Tabiat va ob-havo | weather · seasons & climate · plants · animals · landscapes | humid, drizzle, blossom, wildlife, valley | A1–B2 | #26 |
| 11 | `time-dates` | Time & Dates / Vaqt va sanalar | telling time · days & months · frequency · deadlines & duration | noon, weekday, rarely, postpone | A1–B1 | #4, #12 |
| 12 | `numbers-quantity` | Numbers & Quantity / Sonlar va miqdor | cardinal & ordinal · fractions & decimals · measurement · amount words | eighth, three-quarters, width, handful | A1–B1 | #11 |
| 13 | `health-body` | Health & Body / Salomatlik va tana | illness & symptoms · medicine & treatment · hospital & staff · healthy habits | fever, prescription, recovery, checkup | A1–B2 | #2 (body) |
| 14 | `sports-fitness` | Sports & Fitness / Sport va fitnes | ball & team games · gym & exercise · competition | referee, sprint, warm-up, tournament | A1–B2 | #4 |
| 15 | `education-school` | Education & School / Ta'lim va maktab | school life · university · studying skills · exams & grades | semester, tuition, revise, scholarship | A1–B2 | #16 |
| 16 | `work-profession` | Work & Profession / Ish va kasblar | jobs · workplace · job search · working conditions | employer, shift, apply, overtime, resign | A2–B2 | #15, #17 |
| 17 | `business-economy` | Business & Economy / Biznes va iqtisod | companies · trade & sales · finance & investment · economy | profit, invoice, demand, stake, inflation | B1–C1 | #6, #16 |
| 18 | `technology` | Technology & Devices / Texnologiya va qurilmalar | computers · phone & internet · apps & social media · tech problems | download, password, notify, glitch | A2–B2 | #19, #23 |
| 19 | `communication` | Communication / Muloqot va aloqa | conversation · calls & messages · letters & email · politeness | greet, reply, subject line, polite | A1–B2 | #18, #20 |
| 20 | `emotions-opinions` | Emotions & Opinions / His-tuyg'ular va fikrlar | feelings · opinions & agreement · reactions | worried, suggest, delighted, object to | A1–B2 | #21 |
| 21 | `thinking-learning` | Thinking & Learning / Fikrlash va o'rganish | mind & memory · problem-solving · ideas & imagination | decide, remind, curious, brainstorm | A2–C1 | #15, #20 |
| 22 | `law-society` | Law & Society / Qonun va jamiyat | rules & laws · crime & punishment · government · citizenship | fine, guilty, election, jury | B1–C2 | #25 |
| 23 | `media-arts` | Media & Arts / Media va san'at | film & TV · music · books & reading · art & design | plot, concert, novel, exhibition | A2–B2 | #18 |
| 24 | `culture-traditions` | Culture & Traditions / Madaniyat va an'analar | Uzbek culture · world cultures · festivals & customs | Navruz, tradition, ceremony, heritage | A2–C1 | #23, #25 |
| 25 | `geography-world` | Geography & World / Geografiya va dunyo | countries & nationalities · landscapes · world issues | border, continent, drought, embassy | A1–C1 | #9, #10, #22 |
| 26 | `science-environment` | Science & Environment / Fan va atrof-muhit | basic science · research · environment & climate · energy | experiment, pollution, renewable, species | A2–C2 | #10, #25 |
| 27 | `action-verbs` | Action Verbs / Harakat fe'llari | movement · senses · speech acts · handling objects | stare, whisper, grab, hesitate | A1–C1 | cross-cutting (see note) |
| 28 | `describing-things` | Describing Things / Sifatlar va tavsiflash | size & shape · quality · condition & state | enormous, reliable, ancient, shabby | A1–C1 | cross-cutting |
| 29 | `connectors-function` | Connectors & Function Words / Bog'lovchi va funksional so'zlar | linkers · discourse markers · emphasis & contrast | however, therefore, in fact, whereas | A2–C2 | cross-cutting |
| 30 | `academic-advanced` | Academic & Advanced / Akademik va ilg'or leksika | abstract nouns · formal register · idioms & collocations | assumption, threshold, breakthrough, break the ice | B2–C2 | #17, #21, #26 |

**Design rules (finalized):**
1. **Cross-cutting topics (#27–29) are the only "grammar-flavored" buckets** — they exist because verbs/adjectives/linkers genuinely need a home outside concrete domains. Concrete words never go there if a domain topic fits.
2. **Overlap policy:** each topic lists its known overlap partners (column above). Disambiguation rule: *assign by the word's most common teaching context* (e.g., `receipt` → #6 primary, secondary link to #9 travel only if pedagogically justified). Max 2 topics per word; `is_primary` decides browsing placement.
3. **Minimum subtopic size:** a subtopic must target ≥ 12 words at authoring time; otherwise merge upward. Prevents "3-word subtopics".
4. **Subtopic slugs** are `topic-slug/subtopic-slug` (e.g., `food-drink/cooking`); renaming a subtopic never changes its id.
5. **Reordering** via `display_order` integers; gaps allowed (10, 20, 30…).
6. **Student-facing names** use both EN and UZ (Uzbek primary for A-bands, English grows with level).

---

## Deliverable 2 — Vocabulary editorial standard

### Field spec (`dictionary_entries` + new columns; mandatory = required at publish)

| Field | Status | Notes |
|---|---|---|
| `english` | **Mandatory** | word or expression; unique per `lower(english)` (existing constraint) |
| `uzbek` | **Mandatory** | primary translation; Uzbek-script apostrophes (`ʻ` `ʼ`) normalized |
| `part_of_speech` | **Mandatory** | restricted set: noun, verb, adjective, adverb, phrase, preposition, conjunction, pronoun, number, exclamation. Retires the free-form lesson values (`greeting`, `question word`, …) |
| `cefr` | **Mandatory** | A1–C2 (new column; see Deliverable 3) |
| Primary topic + subtopic | **Mandatory** | via `vocabulary_entry_topics` |
| `example` + `example_uzbek` | **Mandatory** | one natural sentence each (current corpus is 100% compliant — keep it that way) |
| `pronunciation` | **Mandatory** | IPA (current corpus 98%; complete the 8 gaps during review) |
| `audio_path` | Conditional | filled by audio pipeline (Deliverable 7); never hand-typed |
| `definition_en` | Optional | required when: abstract word, multiple meanings, or false-friend risk for Uzbek speakers |
| `alternate_translations[]` | Optional | legitimate synonym translations, sense-2 glosses |
| `usage_note` | Optional | register, grammar pattern (e.g., "uncountable"), cultural note |
| `related_words[]` | Optional | 2–6 word family / collocates (new column) |
| `synonyms` / `antonyms` | Optional | store inside `related_words[]` with `syn:`/`ant:` prefix — avoids two new columns |
| `irregular forms` | Optional | verbs/nouns/plurals: store as `past=went, pp=gone` inside `usage_note` (no new column at this stage) |
| `image_path` | Optional | concrete nouns and distinctive verbs only |
| `verification` | **Mandatory** | `verified` / `needs_review` (new column, default `needs_review` for imported rows) |

### Per-archetype requirements (avoid unnecessary fields)

| Archetype | Mandatory beyond base | Example |
|---|---|---|
| Basic concrete noun (A1: `cat`) | plural form in usage_note only if irregular | `cat` — no definition needed |
| Common verb (A1–B1: `work`) | irregular forms if any; pattern note | `work` — `worked/worked`, regular |
| Complex/multi-sense verb (B1+: `change`) | definition_en + one example **per sense** (sense-2 examples go in `usage_note`) | `change` (alter vs money) |
| Adjective (A1: `big`) | comparative pattern if irregular | `big → bigger` |
| Phrase/idiom (`break the ice`) | definition_en mandatory; literal translation forbidden as `uzbek`; meaning-based Uzbek translation | — |
| Polysemy | one row per headword; senses listed via `alternate_translations` + `usage_note`; **do not create duplicate rows per sense** (unique index forbids it) | `subject` (fan / email subject) |

### Editorial quality bar
- Uzbek translations use standard Latin Uzbek with `ʻ`/`ʼ`; no Russianisms where a good Uzbek word exists (`bilet` → `chipta`).
- Examples: 5–12 words, A-frequency vocabulary, present the word in its primary sense.
- No circular definitions; no translating a word with itself transliterated unless it's a loanword actually used in Uzbek (`restoran`, `kompyuter`).

---

## Deliverable 3 — CEFR classification standard

`dictionary_entries.cefr` becomes the single authoritative scale (new column). Legacy `difficulty` stays for the 3 games' content bank (untouched) and is eventually read-only.

### 1. Mapping of existing scales (approved in Phase 2, unchanged)

| Legacy | → CEFR | Notes |
|---|---|---|
| `dictionary_entries.beginner` (323) | A1 (review subset → A2) | flag irregular/derivative words during review |
| `dictionary_entries.intermediate` (73) | B1 (review subset → B2) | |
| `dictionary_entries.advanced` (0) | B2+ reserved | unused |
| `game_content_bank` very_easy→very_hard | A1 / A1–A2 / A2–B1 / B1–B2 / B2+ | mapping only; bank data untouched |
| Academy student levels A / A1 / B / C | pre-A1–A1 / A1–A2 / A2–B1 / B1–B2+ | students, not words |

### 2. Assignment criteria for NEW words (decision order)
1. **Curriculum anchor:** first taught in Lessons 1–20 ⇒ ≤ A2; 21–40 ⇒ ≤ B1; etc. Hard ceiling from curriculum provenance.
2. **Frequency:** top ~1,000 spoken frequency ⇒ A1–A2; 1,000–3,000 ⇒ A2–B1; 3,000–5,000 ⇒ B1–B2; beyond ⇒ B2+.
3. **Complexity:** multi-sense, idiomatic, or figurative ⇒ +1 band over its base.
4. **Uzbek-speaker difficulty:** sounds/structures with no Uzbek equivalent (`θ`, `ð`, `w`, consonant clusters, final devoicing traps) never downgrade a level — pronunciation difficulty ≠ vocabulary difficulty. Cognates/loanwords (`telefon`, `restoran`) may downgrade one band for recognition.
5. **Conservative tie-break:** when between two bands, choose the lower one.

### 3. Legacy review rules (396 existing entries)
- No bulk re-assignment. Each entry inherits the mapped band (A1/B1) as a **provisional** value with `verification='needs_review'` for the 73 intermediates and any irregular beginners.
- Review queue priority: (a) the 73 intermediates, (b) beginners containing irregular forms or 3+ syllables, (c) the 182 overlap words (they surface in lesson contexts too).
- A reviewer only **raises** a provisional level with a written reason; lowering is free.

### 4. Correctly classified examples
| Word | Level | Why |
|---|---|---|
| `cat` | A1 | concrete, top-frequency, taught L1–10 |
| `always` | A1 | top-frequency adverb, simple meaning |
| `library` | A1 | concrete place, taught early despite 3 syllables |
| `comfortable` | A2 | frequent but reduced-pronunciation trap; everyday usefulness |
| `journey` | B1 | travel-register noun, longer, less frequent than `trip` |
| `nervous` | B1 | emotion + collocation requirements |
| `inflation` | B2 | abstract, economic register |
| `break the ice` | B2 (idiom) | figurative; never A-level despite simple words |

### 5. Uncertain classifications (editorial review list — live candidates)
From the live corpus: `change` (A1 word, B1 money-sense), `subject` (A1 school sense vs B1 email sense), `like` (A1 verb vs modern noun "layk"), `free` (A1 price sense vs B1 availability), `old` (A1 objects vs B1 polite "elderly"), `close` (A1 verb vs B2 adjective), `party` (A1 event vs B1 political), `traffic` (A2 vs B1 collocations), `reading` (A1 activity vs B1 gerund register), `rest` (A1 verb vs noun). Rule for all: **assign by the primary sense taught in the academy's curriculum**, list secondary senses in `alternate_translations`.

---

## Deliverable 4 — Legacy vocabulary review plan

### Verified problem inventory (live counts, 2026-11-24)

| Class | Count | Handling |
|---|---|---|
| 1. Exact duplicates (same EN+UZ, different lessons) | 260 rows in 144 groups | **No merge needed** — lesson vocabulary stays curriculum-owned; duplicates are legitimate (same word retaught). Library uses `dictionary_entries` only. |
| 2. Capitalization-only variants | 48 groups | Auto-normalize display; zero review cost |
| 3. Apostrophe/orthographic variants (EN field or UZ field, `ʻʼ` vs `'`) | 48 groups (UZ side: resolves all but 66→66 raw→66? see below) | Auto-normalize to `ʻ`/`ʼ`; zero review cost |
| 4. Spelling variations | 0 detected in EN (unique index on `dictionary_entries`; lesson EN checked — none beyond case/apostrophe) | n/a |
| 5. Different word forms (lemma vs inflected, e.g. `reading`) | few; review class | Flag during POS review |
| 6. Genuine multiple meanings across sources | ~25 (66 normalized mismatches − orthographic) | **Human review** |
| 7. Incorrect translations | ≥2 confirmed live (`Hamkasab` typo; `reading → O'qimoqda` POS error) | Human review, fix in lesson data |
| 8. Context-dependent translations | interleave with class 6 | Human review with example context |

### The 66 translation-conflict cases — review format

Columns: English entry · Lesson translation · Dictionary translation · Normalized comparison · POS (dict; lesson POS exists in only 96/938 rows so dict is authoritative) · Context/examples (both sides) · Recommended translation · Conflict class (A different-sense / B synonym-variant / C kinship-term variant / D lesson typo / E register-note / F orthographic residue) · Review status.

### Representative sample (12 of 66; remaining 54 follow the identical process in batches of ~15)

| English | Lesson UZ | Dictionary UZ | Class | Recommendation | Status |
|---|---|---|---|---|---|
| always | Har doim | doim | B | `doim` (shorter, high-frequency); keep `har doim` as alt | ready |
| aunt | Amma / xola | xola/amma | C | dict form (covers both) | ready |
| bed | To'shak | krovat | B | `krovat` (furniture); `to'shak` alt (mattress/bedding) | ready |
| brother | Aka / Uka | aka/uka | C | dict form | ready |
| change | Qaytim (example: money) | oʻzgartirmoq | A | **both senses valid** — primary: verb `oʻzgartirmoq`; money sense into alt + usage_note | review |
| close | Yaqin (adj) | yopmoq (verb) | A | primary verb; adjective sense alt | review |
| colleague | Hamkasab | hamkasb | D | `hamkasb` — fix lesson typo | ready |
| desk | Parta | parta/stol | B | `parta` | ready |
| exercise | Mashq / Jismoniy mashq (noun) | mashq qilmoq (verb) | A | primary verb; noun alt | review |
| free | Bepul / Bo'sh (vaqt) | bepul/erkin | A | primary `bepul`; availability sense in usage_note | review |
| like | yaxshi ko'rmoq / Yoqtirish (layk) | yoqtirmoq | A | primary verb; social-media noun sense in usage_note | review |
| reading | O'qimoqda | kitob oʻqish | D+A | dict is correct noun; lesson UZ is a verb form — fix lesson row | ready |

**Process for the remaining 54:** export via the Phase 2 verification script (§9 query 4) into the same table format → reviewer classifies each row (5 classes above) → `ready` rows get their recommended translation recorded for the Phase 4+ content batches → `review` rows get both senses documented for `alternate_translations`/`usage_note`. **No production writes in this phase.**

---

## Deliverable 5 — Admin content management specification (design only)

Builds on existing `/vocabulary` (lesson-word manager) and `/dictionary-admin` (analytics). New area: **Vocabulary Library Admin**, staff-only (reuse `is_admin() / is_teacher()` RLS precedent from `0048`).

**Screens**
1. **Topics manager** — tree view (topics → subtopics); create/rename (slug immutable); reorder (drag or ↑/↓ writes `display_order`); deactivate (never hard-delete).
2. **Entry editor** — all Deliverable-2 fields with validation (IPA pattern, CEFR enum, POS enum); live duplicate check against `lower(english)` while typing (existing unique index will also enforce); example sentence pair with length hint.
3. **Review queue** — list of `verification='needs_review'` rows; filters: conflict-class, CEFR band, source (lesson-overlap vs new); approve/edit/escalate.
4. **Bulk tools** — CSV import (extends `src/utils/vocabularyImport.js` parser: columns english, uzbek, pos, cefr, topic, subtopic, example, example_uzbek, pronunciation) with dry-run preview showing: duplicates found, missing mandatory fields, unknown topics; CSV export with the same columns.
5. **Diagnostics dashboard** — counts per topic/subtopic (min-12 rule violations), missing audio/images/definitions, CEFR distribution.

**Safety rules**
- **Topic deletion:** topics are never hard-deleted. Deactivate → entries keep links; a "reassign" flow lists affected entries and offers bulk move to a target subtopic before deactivation is allowed to complete. `ON DELETE RESTRICT` on the FK (not CASCADE) so accidental orphaning is impossible at the DB level too.
- **Entry edits:** single authoritative row; edits write `updated_at` (existing trigger pattern); no destructive bulk translation overwrites — bulk import only **creates**, edits go through the editor or review queue.
- **Lesson vocabulary untouched:** library admin never writes `lesson_vocabulary`; the overlap shows as read-only reference.
- **Permissions:** read = admin+teacher; write = admin (teacher write can be granted later per `0048` precedent if desired); audit via `updated_at` + future audit table (pattern exists: `20260918000001_game_points_audit_trail.sql`).

---

## Deliverable 6 — Student Topics tab specification (design only)

**Placement:** new **"Topics"** tab, first position in `/dictionary` (`src/features/dictionary/pages/Dictionary.jsx:26` TABS array → `['topics', 'learn', …]`). Existing 8 tabs untouched; adding one key is additive (i18n: add `tab_topics` to `en/dictionary.json` + `uz/dictionary.json`).

**Navigation flow**
```
Topics grid (topic cards) → Topic detail (subtopic chips + word list) → Word card (existing detail pattern)
   ↑ back / breadcrumb: Topics › Food & Drink › Cooking
```

**Topic card:** illustration/icon (reuse `game-content` public-bucket pattern; optional at launch — emoji/icon fallback), EN + UZ name, word count (exact, from DB), progress ring **only where reliable data exists** (words started/mastered from `student_dictionary_words` — no fabricated progress; 0 words ⇒ show count only).

**Topic detail:** subtopic chips (name + count); within-topic search box (client-side filter of loaded subtopic list, max ~100 words/subtopic); CEFR filter chips (A1…C2) shown only on topics spanning ≥2 bands; word rows reuse existing card components (star/speaker from `MyVocabulary.jsx`), tap → existing word-detail/practice flow.

**States:** loading (existing `SkeletonRows`), empty topic ("Content coming soon" — must be possible, subtopics may exist before content), error (existing `ErrorBanner` pattern).

**Mobile:** single column, ≥44px targets (existing convention), horizontal-scroll chips, breadcrumb collapses to back-arrow + topic name.

**Explicitly out of scope this phase:** topic quizzes/challenges (existing Challenge/Review flows already practice any word in the SRS), new RPCs beyond one read-only `get_vocabulary_topics_summary()`-style listing.

---

## Deliverable 7 — Audio restoration plan (pilot only; no generation performed)

**Configuration needed:** Supabase secrets `AZURE_SPEECH_KEY`, `AZURE_SPEECH_REGION` (voice optional, default `en-US-JennyNeural`). No code changes — `supabase/functions/dictionary-tts/index.ts` is complete and idempotent per word (uploads `{source}/{id}.mp3` to public `dictionary-audio`).

**Pilot: 20 words** (all verified live in `dictionary_entries`, chosen for phonetic coverage of Uzbek-hard sounds and difficulty spread):

| # | Word | Target sound | # | Word | Target sound |
|---|---|---|---|---|---|
| 1 | think | θ | 11 | father | ð |
| 2 | thirty* | θ (+ r) | 12 | weather | ð |
| 3 | brother | ð | 13 | clothes | kl cluster + ð |
| 4 | bird | ɜːr | 14 | work | ɜːr |
| 5 | girl | ɡ + ɜːr | 15 | world | w + ɜːr + ld |
| 6 | learn | ɜːr | 16 | water | w + ˈɔː |
| 7 | very | v (vs w) | 17 | bright | br cluster |
| 8 | vegetable | dʒ + reduced syllables | 18 | comfortable | ˈkʌmftəbl reduction |
| 9 | library | aɪ + br | 19 | restaurant | ˈrɒ + cluster |
| 10 | cat | æ (vs e/a) | 20 | dog | ɒ/ɔː |

\*`thirty` not currently in `dictionary_entries` (no match returned live) — substitute `three` if absent at pilot time, or use another θ word from the review output.

**Procedure:** configure secrets → invoke function with the 20 ids (dictionary_entries source) → playback check on Android + iOS Safari (the two environments the SPA targets) against a reference dictionary → teacher signs off on the 20 → then, and only then, batch the remaining entries in chunks of 100 with a 24 h soak between chunks.

**Safeguards:** batch = idempotent re-run safe; function returns per-word success/error (existing behavior); retry failed words individually; never exceed 1 request/sec; verify each chunk by counting `storage.objects` where `bucket_id='dictionary-audio'` and spot-listening 5 random files per chunk; store source text + voice + date in a small manifest (docs table, not DB).

**Costs:** ~45 KB/word ⇒ 1,336 words ≈ 60 MB total (Supabase free tier 1 GB — fine). Azure free tier 0.5 M chars/month ⇒ full corpus ≈ 10 K chars ⇒ effectively $0.

**Rollback:** audio is additive — delete the bucket contents to revert; client falls back to browser TTS automatically (`shared.jsx:17-34`), so a bad batch degrades gracefully, never breaks.

---

## Deliverable 8 — Database architecture (final; migration design only — nothing executed)

Phase 2 proposal confirmed with refinements:

```sql
-- 1. Hierarchy: one self-referencing table (depth 2 now, extensible later)
create table public.vocabulary_topics (
  id bigint generated by default as identity primary key,
  parent_id bigint references public.vocabulary_topics(id) on delete restrict,
  slug text not null unique,                    -- stable, never renamed
  name_en text not null,
  name_uz text not null,
  description text,
  icon text,                                    -- emoji/illustration key, optional
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index vocabulary_topics_parent_idx on public.vocabulary_topics(parent_id);

-- 2. Entry↔topic M2M with exactly one primary
create table public.vocabulary_entry_topics (
  id bigint generated by default as identity primary key,
  entry_id bigint not null references public.dictionary_entries(id) on delete cascade,
  topic_id bigint not null references public.vocabulary_topics(id) on delete restrict,
  is_primary boolean not null default false,
  created_at timestamptz not null default now(),
  unique (entry_id, topic_id)
);
create unique index vocabulary_entry_topics_one_primary
  on public.vocabulary_entry_topics(entry_id) where is_primary;
create index vocabulary_entry_topics_topic_idx on public.vocabulary_entry_topics(topic_id);

-- 3. Authoritative difficulty + editorial state on the existing table
alter table public.dictionary_entries
  add column cefr text check (cefr in ('A1','A2','B1','B2','C1','C2')),
  add column verification text not null default 'needs_review'
    check (verification in ('verified','needs_review')),
  add column related_words text[];
```

**Decision rationale:** `ON DELETE RESTRICT` on both FKs (deletion safety = Deliverable 5); partial unique index enforces one primary topic; SRS (`student_dictionary_words`), favorites, search, games, lesson vocabulary: **zero changes**. Search extension: one RPC revision adding optional topic/CEFR filters (pattern: `search_dictionary_unified` v2 in `20261018000014`). Read model for the Topics tab: one SECURITY DEFINER, authenticated-EXECUTE RPC returning topic/subtopic counts + the caller's started/mastered counts (pattern: `get_my_words_known`). RLS: both new tables SELECT for `auth.uid() is not null`, ALL for `is_admin()`; teacher-write deferred (decision, §10). `updated_at` trigger per house pattern.

**Depth-2 enforcement:** optional trigger rejecting `parent_id` rows whose parent already has a parent (keeps hierarchy shallow while schema allows deeper later).

---

## Deliverable 9 — Implementation sequence

| Step | Item | Gate |
|---|---|---|
| 1 | Taxonomy sign-off (this doc, Deliverable 1) | **owner approval** |
| 2 | Azure secrets + 20-word audio pilot + sign-off | **owner approval for scale-up** |
| 3 | Migration (Deliverable 8 DDL) via ledger process + `production-types.ts` regen | **migration approval** |
| 4 | Seed 30 topics + subtopics (INSERT only) | taxonomy sign-off |
| 5 | Map existing 396 entries: auto-link where unambiguous; provisional CEFR; verification flags | none (reversible) |
| 6 | Teacher review batches: 66 conflicts, 73 intermediates, min-12 subtopic rule | per-batch |
| 7 | Admin UI (Deliverable 5) | standard PR review |
| 8 | Student Topics tab (Deliverable 6) + RPC | standard PR review |
| 9 | New content authoring (Phase 4): foundational topics first, batches of 50–100 | **batch sign-off** |
| 10 | `/my-vocabulary` fold-in (post-launch, separate phase) | owner approval |

## Deliverable 10 — Risks and unresolved decisions

**Risks:** CEFR provisional labels could mislead if launch happens before review batches (mitigate: hide CEFR chips until a topic is ≥80% verified); topics with sparse content look broken (mitigate: "coming soon" state + authoring order = foundational topics first); RLS grant on new tables must not weaken `dictionary_entries` (no policy changes to existing tables); audio pilot must validate on low-end Android (Web Speech fallback quality varies).

**Unresolved decisions (owner):** (1) taxonomy sign-off + any renames; (2) teacher vs admin write access to the library; (3) whether lesson-overlap words (`bed`, `change`…) get their conflict resolutions written back into `lesson_vocabulary` rows (recommended: yes, as a later reviewed batch — not this phase); (4) topic illustrations: emoji now vs commissioned art later; (5) voice choice beyond JennyNeural if pilot disappoints.

**Approval gates respected this phase:** no migrations executed, no bulk assignments, no audio generated, no production writes; all DB access was read-only SELECT.
