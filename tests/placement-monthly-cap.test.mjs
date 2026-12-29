// placement-monthly-cap.test.mjs - static verification of the 10-attempts-
// per-calendar-month cap (migration 20261125000000) and the frontend/model
// parity that renders it. No live DB needed.
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let failures = 0;
function check(cond, msg) {
  if (!cond) { console.error(`FAIL ${msg}`); failures++; }
  else console.log(`ok ${msg}`);
}
const mig = readFileSync(root + '/supabase/migrations/20261125000000_placement_max_attempts_10.sql', 'utf8');
const model = readFileSync(root + '/src/features/placementTest/lib/placementModel.js', 'utf8');
const hub = readFileSync(root + '/src/features/placementTest/pages/PlacementTest.jsx', 'utf8');
const api = readFileSync(root + '/src/features/placementTest/lib/placementApi.js', 'utf8');
const en = JSON.parse(readFileSync(root + '/src/locales/en/placement.json', 'utf8'));
const uz = JSON.parse(readFileSync(root + '/src/locales/uz/placement.json', 'utf8'));

// --- 1. Monthly cap definition ------------------------------------------------
check(/create or replace function public\.placement_max_attempts\(\)\s*returns int language sql immutable as \$\$\s*select 10;/s.test(mig),
  'placement_max_attempts() returns 10 (monthly limit)');

// --- 2. start_placement_attempt: monthly window, all statuses, resume-first ---
const startBody = mig.slice(mig.indexOf('function public.start_placement_attempt()'));
check(startBody.includes("pg_advisory_xact_lock(hashtext('placement_start:'"),
  'start keeps the placement_start advisory lock');
const resumePos = startBody.indexOf("status = 'in_progress'");
const countPos = startBody.indexOf('select count(*) into v_attempt_count');
check(resumePos > -1 && countPos > resumePos,
  'in-progress resume happens BEFORE the monthly count (active attempt never blocks itself)');
check(startBody.includes("(started_at at time zone 'Asia/Tashkent')"),
  'monthly window buckets started_at in Asia/Tashkent (academy timezone)');
check(startBody.includes("date_trunc('month', now() at time zone 'Asia/Tashkent')"),
  'monthly window is the current calendar month');
check(!/select count\(\*\) into v_attempt_count\s*\n\s*from public\.placement_attempts\s*\n\s*where student_id = v_student\.id;/.test(startBody),
  'lifetime all-attempts count removed (previous months must not block)');
check(!/where student_id = v_student\.id\s*\n\s*and a\.status/.test(startBody) && !/and status in/.test(startBody),
  'monthly count does not filter by status (submitted, reviewed, expired all count)');
check(startBody.includes('if v_attempt_count >= public.placement_max_attempts() then'),
  'cap enforced as count >= placement_max_attempts()');
check(startBody.includes("raise exception 'attempt limit reached';"),
  '11th attempt in the month rejected with attempt limit reached');
check(startBody.includes("'gv-60'"),
  'new attempts still created with the gv-60 format marker');
check(startBody.includes('insert into public.placement_attempts (student_id, deadline, format)'),
  'attempt creation unchanged (no data-schema changes)');

// --- 3. Monthly usage RPC ------------------------------------------------------
check(mig.includes('create or replace function public.placement_monthly_attempts()'),
  'placement_monthly_attempts() usage RPC exists');
check(mig.includes("'used'") && mig.includes("'limit'") && mig.includes("'remaining'"),
  'usage RPC returns used, limit, remaining');
check(/revoke execute on function public\.placement_monthly_attempts\(\) from public, anon;\s*grant execute on function public\.placement_monthly_attempts\(\) to authenticated;/s.test(mig),
  'usage RPC granted to authenticated only (nothing to anon/public)');
const usageBody = mig.slice(mig.indexOf('function public.placement_monthly_attempts()'));
check(usageBody.includes('security definer') && usageBody.includes('set search_path = public'),
  'usage RPC is SECURITY DEFINER with pinned search_path');
check(usageBody.includes('s.profile_id = auth.uid()'),
  'usage RPC scopes to the signed-in student only');

// --- 4. No destructive statements ----------------------------------------------
check(!/delete from|truncate|drop table/i.test(mig),
  'migration contains no deletes/truncates/drops (history preserved)');

// --- 5. Frontend/model parity with the server contract --------------------------
check(model.includes('export const QUESTIONS_PER_LEVEL = 15;'),
  'model QUESTIONS_PER_LEVEL = 15 (mirrors server per_level)');
check(model.includes("export const TOTAL_QUESTIONS = 60;") && model.includes("export const MAX_SCORE = 600;"),
  'model totals 60 questions / 600 points');
check(model.includes('export const TOTAL_LEVELS = 4;'),
  'model TOTAL_LEVELS = 4 (assessment delivers A1-B2 only)');
check(/result\.format === 'gv-60' \|\| result\.format === 'fixed-60'/.test(model),
  'isFixed60Result accepts the gv-60 marker the server persists (plus legacy fixed-60)');
check(model.includes("timeZone: 'Asia/Tashkent'"),
  'tashkentDateISO renders attempt dates on the academy calendar');
const runner = readFileSync(root + '/src/features/placementTest/pages/PlacementRunner.jsx', 'utf8');
check(runner.includes('ASSESSMENT_LEVELS') && !runner.includes('CEFR_LEVELS.map'),
  'runner progress bar renders only the 4 delivered levels');
check(runner.includes('lvl === TOTAL_LEVELS && asked >= total'),
  'runner final-level done marker targets B2 (not the removed C2)');
check(hub.includes('getPlacementMonthlyAttempts') && api.includes('placement_monthly_attempts'),
  'student hub fetches server-authoritative monthly usage');
check(hub.includes("t('placement:monthlyUsage'"),
  'student hub displays the monthly attempt count');

// --- 6. Locale messages ----------------------------------------------------------
check(en.monthlyUsage.includes('{{used}}') && en.monthlyUsage.includes('{{limit}}') && en.monthlyUsage.includes('{{remaining}}'),
  'en monthlyUsage shows used/limit/remaining');
check(uz.monthlyUsage.includes('{{used}}') && uz.monthlyUsage.includes('{{limit}}') && uz.monthlyUsage.includes('{{remaining}}'),
  'uz monthlyUsage shows used/limit/remaining');
check(en.limitReached.includes('{{limit}}') && !en.limitReached.includes('maximum number of attempts (5)'),
  'en limitReached is monthly with interpolated limit (no hardcoded 5)');
check(uz.limitReached.includes('{{limit}}') && uz.limitReached.length > 20,
  'uz limitReached is monthly with interpolated limit');

// --- 7. Mojibake regression guard ------------------------------------------------
const moji = /[\u00c2\u00c3][\u0080-\u00bf\u00a2]|â€/;
for (const [name, text] of [['PlacementTest.jsx', hub], ['PlacementRunner.jsx', runner], ['placementModel.js', model], ['en/placement.json', JSON.stringify(en)], ['uz/placement.json', JSON.stringify(uz)]]) {
  check(!moji.test(text), `${name} free of double-encoded mojibake`);
}
const review = readFileSync(root + '/src/features/placementTest/pages/PlacementReview.jsx', 'utf8');
check(!moji.test(review), 'PlacementReview.jsx free of double-encoded mojibake');

console.log(failures === 0 ? 'PLACEMENT-MONTHLY-CAP ALL CHECKS PASS' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
