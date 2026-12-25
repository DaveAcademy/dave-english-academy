-- 20261226000002_homework_reading_keys.sql
--
-- Educational content corrections (DATA only — no schema/RLS/points changes).
-- Authoritative, idempotent, reversible deployment artifact for the reading
-- answer keys + passage instruction separation validated on staging
-- (see docs/HOMEWORK-GRADING-ACCURACY-RC2/RC3-2026-12-25.md).
--
-- Affected production question ids (before/after values in comments):
--   1859  hw 112 Lesson 8  review (optional)
--         before: passage "Read and Answer Hi! My name is Malika. ...";
--                 sub-questions [{type:"sa", question:"What are Malika's hobbies? → ___"}];
--                 accepted_targets NULL
--         after:  passage "Read and answer.\n\nHi! My name is Malika. ...";
--                 same single sub-question;
--                 accepted_targets = 10 approved variants (core phrase, full
--                 sentences, word-order swaps, "reading and drawing")
--   1850  hw 110 Lesson 6  review (optional)
--         before: passage "Read and Answer Ali asks Malika questions. ...";
--                 accepted_targets NULL
--         after:  passage "Read and answer.\n\nAli asks Malika questions. ...";
--                 accepted_targets = ["In Tashkent", "Tashkent",
--                 "She lives in Tashkent.", "Malika lives in Tashkent."]
--   1805  hw 106 Lesson 2  review (optional)
--         before: passage clean; 2 sub-questions without keys
--         after:  per-sub-question accepted arrays
--                 Q0 "How old is Malika?" → ["nine","9","She is nine (years old).",
--                    "She is nine years old.","Malika is nine years old."]
--                 Q1 "How many balloons does she have?" → ["ten","10",
--                    "She has ten balloons.","Ten balloons."]
--
-- Grading semantics: with keys authored, reading_comprehension grades
-- deterministically (normalized equality per sub-question, all must match).
-- Without keys an item stays score-neutral/teacher-reviewed — removing the
-- keys (rollback below) reverts to teacher review; nothing else changes.
--
-- Historical-data protections:
--   * No homework_answers / homework_status / points rows are read or written.
--   * Existing stored answers keep their stored is_correct (never regraded
--     retroactively); only NEW answer attempts use the keys.
--   * If any of these questions has historical student answers, the keys still
--     only affect future attempts; already-finalized homework scores are
--     immutable (submit_homework_attempt replay returns the stored grade).
--
-- Rollback: set accepted_targets = NULL for 1859/1850 and remove the
-- "accepted" members from 1805's question_data; restore the original passages
-- (strings preserved verbatim in this file's comments).

-- 1859 — Lesson 8 (passage instruction separation + keys)
update public.homework_questions
set question_data = jsonb_set(
      jsonb_set(question_data, '{passage}',
        to_jsonb('Read and answer.' || chr(10) || chr(10) ||
          'Hi! My name is Malika. I am nine years old. I live in Bukhara. My favorite color is purple. I like reading books and drawing. Nice to meet you!')),
      '{questions}',
      '[{"type":"sa","question":"What are Malika''s hobbies? → ______________"}]'::jsonb),
    accepted_targets = array[
      'reading books and drawing',
      'Reading books and drawing.',
      'drawing and reading books',
      'Her hobbies are reading books and drawing.',
      'Her hobbies are drawing and reading books.',
      'She likes reading books and drawing.',
      'She likes drawing and reading books.',
      'Malika''s hobbies are reading books and drawing.',
      'reading and drawing',
      'drawing and reading'
    ]::text[]
where id = 1859
  and question_type = 'reading_comprehension';

-- 1850 — Lesson 6 (passage instruction separation + keys)
update public.homework_questions
set question_data = jsonb_set(question_data, '{passage}',
      to_jsonb('Read and answer.' || chr(10) || chr(10) ||
        'Ali asks Malika questions. "Who is your teacher?" "Mrs. Ana." "Where do you live?" "In Tashkent." "What is your favorite color?" "Blue!"')),
    accepted_targets = array[
      'In Tashkent',
      'Tashkent',
      'She lives in Tashkent.',
      'Malika lives in Tashkent.'
    ]::text[]
where id = 1850
  and question_type = 'reading_comprehension';

-- 1805 — Lesson 2 (per-sub-question keys)
update public.homework_questions
set question_data = jsonb_set(question_data, '{questions,0,accepted}',
      '["nine","9","She is nine (years old).","She is nine years old.","Malika is nine years old."]'::jsonb)
where id = 1805
  and question_type = 'reading_comprehension';

update public.homework_questions
set question_data = jsonb_set(question_data, '{questions,1,accepted}',
      '["ten","10","She has ten balloons.","Ten balloons."]'::jsonb)
where id = 1805
  and question_type = 'reading_comprehension';

-- verification (idempotent): 3 rows, all keyed
select id,
       public.homework_reading_has_keys(question_data, accepted_targets) as keyed,
       (question_data->>'passage') like 'Read and answer.' || chr(10) || chr(10) || '%' as passage_split
from public.homework_questions
where id in (1859, 1850, 1805)
order by id;
