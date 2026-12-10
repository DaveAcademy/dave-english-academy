-- Reading Practice system: isolated learning module (A1 / A2 / B1 libraries).
--
-- Separate from Homework, Payments, Exams, Groups, Games, Online Tests,
-- Rankings, XP, students.points, student_lesson_progress, achievements and
-- the CEFR Placement Assessment. No FKs into those systems, no writes to
-- them from any object here, and no automatic changes to a student's
-- official group or academy level - reading levels live only here.
--
-- Tables (exactly five):
--   reading_exercises  published passages per CEFR reading level
--   reading_vocab      per-passage vocabulary (word, uz translation, definition, example)
--   reading_questions  comprehension questions; answer_key never readable by students
--   reading_attempts   lifecycle + graded result (retakes allowed, one live attempt)
--   reading_answers    per-question answer record
--
-- C1 (answer-key security): reading_questions has NO student/teacher SELECT
-- policy at all - same pattern as iq_questions / online_test_items. Students
-- receive content only through the keyless SECURITY DEFINER RPCs in the next
-- migration; correct answers and explanations are revealed only after grading.
-- C2 (no duplicate submissions): exactly one in_progress attempt per student
-- per exercise (unique partial index); grading happens exactly once per
-- attempt, server-side, behind an advisory lock.
-- C3 (progression): no level promotion here. Scores only drive UI
-- recommendations (<60% review, 60-79% practice, 80%+ harder material).
--
-- Plain `create table` (not `if not exists`) on purpose: a pre-existing
-- object must fail the migration loudly instead of silently adopting
-- someone else's shape.

-- ---------- Tables ----------

create table public.reading_exercises (
  id              bigint generated always as identity primary key,
  level           text not null check (level in ('a1', 'a2', 'b1')),
  slug            text not null,
  title           text not null check (length(btrim(title)) between 2 and 120),
  passage         text not null check (length(btrim(passage)) between 40 and 6000),
  word_count      int not null check (word_count between 30 and 400),
  reading_minutes int not null default 1 check (reading_minutes between 1 and 15),
  order_index     int not null check (order_index between 1 and 1000),
  status          text not null default 'published'
                    check (status in ('draft', 'published', 'retired')),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  unique (level, slug)
);

create unique index reading_exercises_level_order
  on public.reading_exercises (level, order_index);

create index reading_exercises_level_published
  on public.reading_exercises (level)
  where status = 'published';

create table public.reading_vocab (
  id             bigint generated always as identity primary key,
  exercise_id    bigint not null references public.reading_exercises (id) on delete cascade,
  word           text not null check (length(btrim(word)) between 1 and 60),
  translation_uz text not null check (length(btrim(translation_uz)) between 1 and 120),
  definition_en  text not null check (length(btrim(definition_en)) between 2 and 300),
  example        text not null check (length(btrim(example)) between 2 and 300),
  position       int not null default 0,
  unique (exercise_id, word)
);

create index reading_vocab_exercise
  on public.reading_vocab (exercise_id, position);

create table public.reading_questions (
  id               bigint generated always as identity primary key,
  exercise_id      bigint not null references public.reading_exercises (id) on delete cascade,
  q_type           text not null check (q_type in
                     ('multiple_choice', 'true_false', 'fill_blank', 'matching', 'short_answer')),
  position         int not null check (position between 1 and 100),
  prompt           text not null check (length(btrim(prompt)) between 2 and 600),
  -- multiple_choice: ["option A", ...]; matching: {"left": [...], "right": [...]}.
  -- "right" is stored in its displayed (deliberately non-trivial) order; the
  -- answer_key pair indices refer to positions in this displayed array.
  options          jsonb,
  -- multiple_choice: {"correct_index": n}; true_false: {"value": bool};
  -- fill_blank: {"value": "word"}; short_answer: {"value": "primary accepted"};
  -- matching: {"pairs": {"0": "2", ...}} - values are indices into options.right.
  answer_key       jsonb not null check (jsonb_typeof(answer_key) = 'object'),
  -- extra accepted answers for fill_blank / short_answer (normalized text array)
  accepted_answers jsonb,
  explanation      text check (explanation is null or length(btrim(explanation)) between 2 and 600),
  points           int not null default 1 check (points between 1 and 5),
  unique (exercise_id, position)
);

create index reading_questions_exercise
  on public.reading_questions (exercise_id, position);

create table public.reading_attempts (
  id            bigint generated always as identity primary key,
  exercise_id   bigint not null references public.reading_exercises (id) on delete cascade,
  student_id    bigint not null references public.students (id) on delete cascade,
  status        text not null default 'in_progress'
                  check (status in ('in_progress', 'submitted')),
  started_at    timestamptz not null default now(),
  submitted_at  timestamptz,
  score         int check (score is null or score >= 0),
  max_score     int check (max_score is null or max_score >= 0),
  percentage    numeric(5, 2) check (percentage is null or percentage between 0 and 100),
  correct_count int check (correct_count is null or correct_count >= 0),
  duration_ms   int check (duration_ms is null or duration_ms >= 0),
  created_at    timestamptz not null default now()
);

-- Exactly one live attempt per student per exercise: the race-safe resume
-- target. A finished attempt does not block a deliberate retake (new row).
create unique index reading_attempts_one_active
  on public.reading_attempts (exercise_id, student_id)
  where status = 'in_progress';

create index reading_attempts_student_recent
  on public.reading_attempts (student_id, started_at desc);

create index reading_attempts_exercise_student
  on public.reading_attempts (exercise_id, student_id, started_at desc);

create table public.reading_answers (
  attempt_id    bigint not null references public.reading_attempts (id) on delete cascade,
  question_id   bigint not null references public.reading_questions (id) on delete restrict,
  answer        jsonb,
  -- null while the attempt is in_progress: correctness is decided exactly
  -- once, server-side, at submit. Never a pre-submit oracle.
  is_correct    boolean,
  points_earned int not null default 0 check (points_earned between 0 and 5),
  answered_at   timestamptz,
  updated_at    timestamptz not null default now(),
  primary key (attempt_id, question_id)
);

create index reading_answers_attempt on public.reading_answers (attempt_id);

-- ---------- Staff read scope helper ----------

-- The academy's verified teacher model: a teacher sees reading results only
-- for students whose academy level they are assigned (teacher_group_assignments,
-- same pattern as exam_scores/homework/attendance level scoping). Admins see
-- everything. Reading levels never widen or replace this scope.
create or replace function public.reading_staff_can_read(p_student_level text)
returns boolean
language sql
stable
security definer
set search_path = 'public'
as $$
  select public.is_admin() or exists (
    select 1
    from public.teacher_group_assignments tga
    where tga.teacher_id = auth.uid()
      and tga.level = p_student_level
  );
$$;

revoke execute on function public.reading_staff_can_read(text) from public;
revoke all on function public.reading_staff_can_read(text) from anon;
grant execute on function public.reading_staff_can_read(text) to authenticated;

-- ---------- RLS ----------

alter table public.reading_exercises enable row level security;
alter table public.reading_vocab enable row level security;
alter table public.reading_questions enable row level security;
alter table public.reading_attempts enable row level security;
alter table public.reading_answers enable row level security;

-- Exercises + vocabulary are pure content: published rows readable by any
-- signed-in user (students and staff); writes are admin-only.
drop policy if exists reading_exercises_read_published on public.reading_exercises;
create policy reading_exercises_read_published on public.reading_exercises
  for select to authenticated using (status = 'published');

drop policy if exists reading_exercises_admin_all on public.reading_exercises;
create policy reading_exercises_admin_all on public.reading_exercises
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists reading_vocab_read_all on public.reading_vocab;
create policy reading_vocab_read_all on public.reading_vocab
  for select to authenticated using (true);

drop policy if exists reading_vocab_admin_all on public.reading_vocab;
create policy reading_vocab_admin_all on public.reading_vocab
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- reading_questions carries answer_key: admin-only. No student/teacher
-- SELECT policy exists on purpose (C1). Zero policies = deny for those roles.
drop policy if exists reading_questions_admin_all on public.reading_questions;
create policy reading_questions_admin_all on public.reading_questions
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Attempts / answers: self SELECT only for students, plus the level-scoped
-- staff read (reading_staff_can_read). Deliberately NO INSERT / UPDATE /
-- DELETE policy for anyone but admin: all writes go through SECURITY DEFINER
-- RPCs, so a client-written score is impossible by construction.
drop policy if exists reading_attempts_self_read on public.reading_attempts;
create policy reading_attempts_self_read on public.reading_attempts
  for select to authenticated
  using (public.is_own_student(student_id));

drop policy if exists reading_attempts_staff_read on public.reading_attempts;
create policy reading_attempts_staff_read on public.reading_attempts
  for select to authenticated
  using (exists (
    select 1
    from public.students s
    where s.id = reading_attempts.student_id
      and public.reading_staff_can_read(s.level)
  ));

drop policy if exists reading_attempts_admin_all on public.reading_attempts;
create policy reading_attempts_admin_all on public.reading_attempts
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists reading_answers_self_read on public.reading_answers;
create policy reading_answers_self_read on public.reading_answers
  for select to authenticated
  using (exists (
    select 1
    from public.reading_attempts a
    where a.id = attempt_id
      and public.is_own_student(a.student_id)
  ));

drop policy if exists reading_answers_staff_read on public.reading_answers;
create policy reading_answers_staff_read on public.reading_answers
  for select to authenticated
  using (exists (
    select 1
    from public.reading_attempts a
    join public.students s on s.id = a.student_id
    where a.id = attempt_id
      and public.reading_staff_can_read(s.level)
  ));

drop policy if exists reading_answers_admin_all on public.reading_answers;
create policy reading_answers_admin_all on public.reading_answers
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
