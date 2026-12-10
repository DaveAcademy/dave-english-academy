-- ============================================================
-- VOCABULARY LIBRARY C2/C3 IMPORT SQL
-- Generated from the approved 565-entry dataset (Phase 1.19)
-- PREREQUISITES:
--   1. C1 migration applied (vocabulary_topics + vocabulary_entry_topics + dictionary_entries columns)
--   2. Topics seeded (12 rows in vocabulary_topics where parent_id is null)
--   3. Baseline captured (see baseline-capture section below)
--   4. Owner authorization for staging writes
-- ENVIRONMENT: STAGING (houmgtsywbxtgsccrkpi) — NOT production
-- ============================================================

-- ---------- BASELINE CAPTURE (run FIRST, save output) ----------
-- Capture pre-import state for rollback and change verification.
-- select id, english, cefr, verification, related_words
--   from public.dictionary_entries order by id;
-- select count(*) from public.dictionary_entries;
-- select count(*) from public.vocabulary_topics;
-- select count(*) from public.vocabulary_entry_topics;

-- ---------- C2: UPDATE existing entries (215 rows, stable bigint PK) ----------
-- Only sets cefr + verification. Does NOT overwrite english, uzbek,
-- examples, or any existing content. Idempotent (re-running produces
-- the same values). 192 rows are likely no-ops (values already match);
-- 23 rows carry meaningful corrections.

-- Sample (the executor generates the full set from approved-dataset.csv):
-- update public.dictionary_entries set cefr = 'A2', verification = 'verified' where id = 305; -- cousin
-- update public.dictionary_entries set cefr = 'A2', verification = 'verified' where id = 25;  -- relative
-- update public.dictionary_entries set cefr = 'A2', verification = 'verified' where id = 26;  -- marriage
-- update public.dictionary_entries set cefr = 'A2', verification = 'verified' where id = 54;  -- roof
-- update public.dictionary_entries set cefr = 'A2', verification = 'verified' where id = 301; -- adult
-- update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 228; -- honest
-- update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 229; -- brave
-- ... (192 additional rows generated from approved-dataset.csv by the administrator)

-- ---------- C3: INSERT new entries (350 rows) ----------
-- The administrator generates INSERT statements from approved-dataset.csv
-- (rows without entry_id). The unique index on lower(english) is the
-- duplicate backstop — any collision fails loudly.
-- Template:
-- insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification)
-- values ('headword', 'uzbek translation', 'pos', 'example', 'uzbek example', 'beginner|intermediate', 'cefr', 'verified')
-- on conflict (lower(english)) do nothing;  -- hard duplicate backstop

-- ---------- C4: Topic links ----------
-- insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
-- select de.id, vt.id, true
--   from (values ('headword', 'topic-slug')) as x(english, topic_slug)
--   join public.dictionary_entries de on lower(de.english) = lower(x.english)
--   join public.vocabulary_topics vt on vt.slug = x.topic_slug;
