// gen-migration-101-200.cjs — one-shot generator for the curriculum expansion migration.
const fs = require('fs');
const DIR = 'C:/Users/miste/dave-english-academy-github/lesson-library/data';
const OUT = 'C:/Users/miste/dave-english-academy-github/supabase/migrations/20261130000001_curriculum_lessons_101_200.sql';
const lessons = [];
for (const f of fs.readdirSync(DIR).sort()) {
  if (!f.endsWith('.json') || f === 'lessons-01-29-manual.json') continue;
  const d = JSON.parse(fs.readFileSync(DIR + '/' + f, 'utf8'));
  for (const l of (d.lessons || d)) if (l && l.title && l.n >= 101) lessons.push(l);
}
lessons.sort((a, b) => a.n - b.n);
if (lessons.length !== 100) { console.error('expected 100, got ' + lessons.length); process.exit(1); }
const q = (s) => s.replace(/'/g, "''");
const values = lessons
  .map((l) => `  (${l.n}, '${q(l.title)}', ${Math.ceil(l.n / 10)}, 'normal')`)
  .join(',\n');
const sql =
`-- Curriculum expansion: lessons 101-200 (Dave English Academy).
-- Companion content: lesson-library/data/lesson101..200.json, HTML and PDFs
-- (docs/curriculum-plan-lessons-101-200.md is the master plan).
--
-- 1. Widens two 0089 checks that capped the curriculum at 120 lessons and
--    12 months: lesson_number 1..200, month 1..24 (101-200 map to months
--    11-20 under the ceil(n/10) convention used by import-lessons.cjs).
-- 2. Inserts the 100 curriculum_lessons rows, idempotent (on conflict do
--    nothing). Titles match lesson-library content exactly.
-- No other tables, policies or functions are touched. Existing lessons,
-- homework, exams, progress rows and student access are unaffected.

alter table public.curriculum_lessons drop constraint if exists curriculum_lessons_lesson_number_check;
alter table public.curriculum_lessons add constraint curriculum_lessons_lesson_number_check
  check (lesson_number between 1 and 200);

alter table public.curriculum_lessons drop constraint if exists curriculum_lessons_month_check;
alter table public.curriculum_lessons add constraint curriculum_lessons_month_check
  check (month between 1 and 24);

insert into public.curriculum_lessons (lesson_number, title, month, lesson_type) values
${values}
on conflict (lesson_number) do nothing;
`;
fs.writeFileSync(OUT, sql);
console.log('migration written: 100 rows, months 11-20');
