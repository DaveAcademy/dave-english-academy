// Reading Practice - schema, RLS, answer-key security, grading, staff scope.
// Static checks over the two structure migrations (behavioral checks run
// against a linked DB, matching the iq-brain/placement harnesses).
// Run: node tests/reading-schema.test.mjs

import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let failures = 0;
function check(cond, msg) {
  if (!cond) { console.error(`FAIL ${msg}`); failures++; }
  else console.log(`ok ${msg}`);
}
function read(p) {
  try { return readFileSync(resolve(root, p), 'utf8'); } catch { return ''; }
}
const strip = (sql) => sql.replace(/--.*$/gm, '');

const M1 = 'supabase/migrations/20261126000000_reading_foundation.sql';
const M2 = 'supabase/migrations/20261126000100_reading_rpcs.sql';
const M3 = 'supabase/migrations/20261126000200_reading_seed_a1.sql';

console.log('ASCII-START reading-schema');

check(existsSync(resolve(root, M1)), 'foundation migration exists');
check(existsSync(resolve(root, M2)), 'RPC migration exists');
check(existsSync(resolve(root, M3)), 'seed migration exists');
const base = (p) => p.slice(p.lastIndexOf('/') + 1);
check(base(M1) < base(M2) && base(M2) < base(M3), 'foundation < RPCs < seeds timestamp order');

const f = read(M1);
const rpc = read(M2);
const fcode = strip(f);
const rpccode = strip(rpc);

const tableRe = /create table public\.(reading_[a-z_]+)/g;
const tables = [...f.matchAll(tableRe)].map((m) => m[1]);
const expected = ['reading_exercises', 'reading_vocab', 'reading_questions', 'reading_attempts', 'reading_answers'];
check(tables.length === 5, `exactly 5 reading tables (got ${tables.length}: ${tables.join(',')})`);
for (const t of expected) check(tables.includes(t), `table ${t} created`);
check(tables.every((t) => expected.includes(t)), 'no unexpected reading table');

check(/exercise_id\s+bigint not null references public\.reading_exercises \(id\) on delete cascade/.test(f),
  'vocab/questions cascade from exercise');
check(/attempt_id\s+bigint not null references public\.reading_attempts \(id\) on delete cascade/.test(f),
  'answers cascade from attempt');
check(/question_id\s+bigint not null references public\.reading_questions \(id\) on delete restrict/.test(f),
  'answers keep question history (restrict)');
check(/student_id\s+bigint not null references public\.students \(id\) on delete cascade/.test(f),
  'attempts reference students, cascade on delete');

check(/create unique index reading_attempts_one_active[\s\S]{0,140}?where status = 'in_progress'/.test(f),
  'one live attempt per student per exercise (partial unique index)');
check(/unique \(level, slug\)/.test(f), 'exercise slug unique within level');
check(/create unique index reading_exercises_level_order/.test(f), 'exercise order unique within level');
check(/unique \(exercise_id, word\)/.test(f), 'vocabulary word unique within exercise');
check(/unique \(exercise_id, position\)/.test(f), 'question position unique within exercise');
check(/primary key \(attempt_id, question_id\)/.test(f), 'answers keyed by attempt + question');

for (const col of [
  "level\\s+text not null check \\(level in \\('a1', 'a2', 'b1'\\)\\)",
  'word_count\\s+int not null check \\(word_count between 30 and 400\\)',
  'reading_minutes\\s+int not null default 1',
  "status\\s+text not null default 'published'",
  "q_type\\s+text not null check \\(q_type in",
  'answer_key\\s+jsonb not null check \\(jsonb_typeof\\(answer_key\\) = .object.\\)',
  'percentage\\s+numeric\\(5, 2\\)',
]) check(new RegExp(col).test(f), `column contract: ${col}`);

for (const t of expected) {
  check(new RegExp(`alter table public\\.${t} enable row level security`).test(f), `RLS enabled on ${t}`);
}

const policyNames = (t) => [...f.matchAll(new RegExp(`create policy ([a-z_]+) on public\\.${t}`, 'g'))].map((m) => m[1]);
for (const t of expected) check(policyNames(t).length > 0, `${t} has RLS policies`);

check(policyNames('reading_questions').length === 1 && policyNames('reading_questions')[0] === 'reading_questions_admin_all',
  'reading_questions is admin-only (no student/teacher SELECT policy)');
check(/create policy reading_questions_admin_all on public\.reading_questions\s+for all to authenticated using \(public\.is_admin\(\)\)/.test(f),
  'question policy is FOR ALL admin only');
check(!/reading_questions[\s\S]{0,200}?for select to authenticated using \(true\)/.test(f),
  'no public SELECT policy on answer-bearing questions');

check(/create policy reading_attempts_self_read[\s\S]{0,260}?public\.is_own_student\(student_id\)/.test(f),
  'students can read only their own attempts (house is_own_student helper)');
check(/grant execute on function public\.reading_staff_can_read\(text\) to authenticated/.test(f),
  'staff scope helper is executable by the RLS policy caller');
check(!/profiles?\.profile_id|s\.profile_id = auth\.uid\(\)/.test(f),
  'no raw students.profile_id subquery in RLS (0024 column-privilege trap)');
check(/create policy reading_attempts_staff_read[\s\S]{0,280}?reading_staff_can_read\(s\.level\)/.test(f),
  'staff attempt reads are level-scoped');
check(/create or replace function public\.reading_staff_can_read\(p_student_level text\)[\s\S]{0,420}?teacher_group_assignments[\s\S]{0,160}?tga\.teacher_id = auth\.uid\(\)/.test(fcode),
  'staff scope uses teacher_group_assignments + is_admin');

const allAttemptPolicies = [...f.matchAll(/create policy ([a-z_]+) on public\.reading_(attempts|answers)[\s\S]{0,60}?for (all|select|insert|update|delete)/g)]
  .map((m) => ({ name: m[1], table: m[2], op: m[3] }));
check(allAttemptPolicies.every((p) => p.op === 'select' || p.name.endsWith('_admin_all')),
  'no client INSERT/UPDATE/DELETE policy on attempts/answers (RPC-only writes)');

check(/security definer/.test(rpccode), 'RPCs are SECURITY DEFINER');
check(/create or replace function public\.finalize_reading_attempt/.test(rpc), 'server-side finalize exists');
check(/pg_advisory_xact_lock\(hashtext\('reading_submit:/.test(rpc), 'submit takes an advisory lock (exactly-once grading)');
check(/v_attempt\.status = 'in_progress'/.test(rpc), 'only in-progress attempts can be finalized');
check(/select \* into v_attempt from public\.reading_attempts a where a\.id = p_attempt_id for update/.test(rpc),
  'finalize locks the attempt row before grading');
check(/from public\.reading_attempts a[\s\S]{0,160}?for update;/.test(rpc),
  'autosave locks the attempt row so it cannot race finalize');
check(/status = 'submitted',\s+submitted_at = now\(\)/.test(rpc), 'finalize freezes status + submitted_at');
check(/percentage = case when v_max > 0 then round\(v_score \* 100\.0 \/ v_max, 2\)/.test(rpc),
  'percentage computed server-side');

check(/create or replace function public\.grade_reading_answer/.test(rpc), 'deterministic grader exists');
check(/reading_norm_answer/.test(rpc), 'short/fill answers are normalized');
check(/translate\(/.test(rpc), 'normalizer handles accented characters');
check(/v_ok := false/.test(rpc) && /return coalesce\(v_ok, false\)/.test(rpc), 'malformed answers grade incorrect, never correct');
check(/jsonb_typeof\(p_key\) <> 'object'/.test(rpc), 'grader rejects non-object keys');
check(/p_accepted is not null and jsonb_typeof\(p_accepted\) = 'array'/.test(rpc), 'accepted answers are a JSON array');
check(/jsonb_object_agg\(e\.k, e\.v #>> '\{\}'\)/.test(rpc), 'matching pairs canonicalized before comparison');

const fnBody = (name) => {
  const start = rpc.indexOf(`create or replace function public.${name}`);
  if (start < 0) return '';
  const next = rpc.indexOf('create or replace function', start + 20);
  return strip(rpc.slice(start, next < 0 ? undefined : next));
};
const exerciseFn = fnBody('get_reading_exercise');
check(exerciseFn.length > 0, 'get_reading_exercise exists');
check(!/answer_key|accepted_answers|explanation/.test(exerciseFn), 'get_reading_exercise never returns answers/explanations');
const libraryFn = fnBody('get_reading_library');
check(!/answer_key|accepted_answers|explanation/.test(libraryFn), 'get_reading_library never returns answer keys');
const attemptFn = fnBody('reading_attempt_payload');
check(/v_attempt\.status = 'in_progress'[\s\S]{0,260}?v_review := '\{\}'::jsonb/.test(attemptFn),
  'review payload reveals keys only after grading');

check(/public\.is_teacher\(\)/.test(rpc), 'staff RPCs require teacher or admin');
check(/count\(fb\.student_id\) filter \(where fb\.pct < 60\) as struggling/.test(rpc), 'overview flags struggling students (<60%)');
check(/list_reading_staff_results/.test(rpc), 'per-exercise roster RPC exists');

const allCode = fcode + rpccode;
for (const t of ['payments', 'payment_schedule', 'homework', 'homework_status', 'exams', 'exam_scores',
  'attendance', 'student_lesson_progress', 'point_transactions', 'achievements', 'student_achievements',
  'online_test_attempts', 'certificates', 'game_sessions']) {
  check(!new RegExp(`\\b(insert into|update|delete from) public\\.${t}\\b`, 'i').test(allCode), `never writes protected system: ${t}`);
}
check(!/\bupdate public\.students\b|\binsert into public\.students\b|\bdelete from public\.students\b/i.test(allCode),
  'students table never written');
check(!/students\.points\s*=|\bpoints\s*=\s*points/.test(allCode), 'student points never touched');

check(/revoke execute on function public\.grade_reading_answer[\s\S]{0,120}?from public/.test(rpc), 'grader not executable by clients');
check(/revoke all on function public\.finalize_reading_attempt\(bigint\) from anon, authenticated/.test(rpc),
  'finalize not executable by clients');
check(/grant execute on function public\.get_reading_library\(\) to authenticated/.test(rpc),
  'public library readable by authenticated users');
check(/revoke execute on function public\.submit_reading_attempt\(bigint\) from anon/.test(rpc),
  'submit not executable by anon');

console.log(failures === 0 ? 'ALL READING-SCHEMA CHECKS PASS' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);

