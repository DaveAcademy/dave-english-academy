// Reading Practice - client model helpers (grouping, progress, recommendations,
// answer state). Pure functions, no React.
// Run: node tests/reading-model.test.mjs

import {
  READING_LEVELS,
  QUESTION_TYPES,
  emptyStats,
  groupLibrary,
  formatPercent,
  recommendationKey,
  statusKey,
  statusTone,
  isAnswered,
  isQuestionAnswered,
  answeredCount,
  answerText,
  expectedText,
} from '../src/features/reading/lib/readingModel.js';

let failures = 0;
function check(cond, msg) {
  if (!cond) { console.error(`FAIL ${msg}`); failures++; }
  else console.log(`ok ${msg}`);
}
const t = (k, opts) => (opts ? `${k}:${JSON.stringify(opts)}` : k);

console.log('ASCII-START reading-model');

check(READING_LEVELS.map((l) => l.key).join(',') === 'a1,a2,b1', 'three CEFR levels in order');
check(QUESTION_TYPES.length === 5, 'five question types');
check(QUESTION_TYPES.join(',') === 'multiple_choice,true_false,fill_blank,matching,short_answer',
  'question types match DB q_type CHECK');
check(JSON.stringify(emptyStats()) === JSON.stringify({ available: 0, completed: 0, avg_best_pct: null, progress_pct: 0 }),
  'emptyStats shape');

const grouped = groupLibrary(
  [
    { level: 'a2', order_index: 2 },
    { level: 'a1', order_index: 3 },
    { level: 'a1', order_index: 1 },
    { level: 'b1', order_index: 1 },
    { level: 'x9', order_index: 1 },
  ],
  { a1: { available: 4, completed: 2, avg_best_pct: 85, progress_pct: 50 } },
);
check(grouped.length === 3, 'groupLibrary returns 3 levels');
check(grouped[0].exercises.map((e) => e.order_index).join(',') === '1,3', 'A1 exercises sorted by order_index');
check(grouped[1].exercises.map((e) => e.order_index).join(',') === '2', 'A2 exercises kept');
check(grouped[0].stats.progress_pct === 50 && grouped[0].stats.avg_best_pct === 85, 'provided stats merged');
check(grouped[2].stats.progress_pct === 0 && grouped[2].stats.avg_best_pct === null, 'missing stats filled from emptyStats');
check(groupLibrary(null).every((l) => l.exercises.length === 0), 'null library yields empty groups');
check(groupLibrary([], { a1: null })[0].stats.available === 0, 'null level stats fall back to emptyStats');

check(formatPercent(84.444) === 84.4, 'formatPercent rounds to 1 decimal');
check(formatPercent('73.16') === 73.2, 'formatPercent parses numeric strings');
check(formatPercent(null) === 0 && formatPercent('abc') === 0, 'formatPercent guards non-numeric');

check(recommendationKey(0) === 'recReview' && recommendationKey(59.9) === 'recReview', 'under 60% -> review');
check(recommendationKey(60) === 'recPractice' && recommendationKey(79.9) === 'recPractice', '60-79% -> practice');
check(recommendationKey(80) === 'recChallenge' && recommendationKey(100) === 'recChallenge', '80%+ -> harder');
check(recommendationKey(null) === 'recPractice' && recommendationKey('x') === 'recPractice', 'missing score -> practice');

check(statusKey('in_progress') === 'statusInProgress', 'in-progress status key');
check(statusKey('completed') === 'statusCompleted', 'completed status key');
check(statusKey(undefined) === 'statusAvailable', 'unknown status -> available');
check(statusTone('in_progress').includes('amber') && statusTone('completed').includes('emerald') && statusTone(null).includes('brand'),
  'status tones map to distinct palettes');

check(isAnswered('multiple_choice', { selected_index: 0 }), 'MC index 0 counts as answered');
check(!isAnswered('multiple_choice', { selected_index: 1.5 }) && !isAnswered('multiple_choice', {}),
  'MC needs an integer index');
check(isAnswered('true_false', { value: false }), 'false is a valid TF answer');
check(!isAnswered('true_false', { value: 'false' }), 'TF rejects string booleans');
check(isAnswered('fill_blank', { value: '  cats ' }) && isAnswered('short_answer', { value: 'yes' }),
  'fill/short need non-blank text');
check(!isAnswered('fill_blank', { value: '   ' }) && !isAnswered('short_answer', null), 'blank/null not answered');
check(isAnswered('matching', { pairs: { 0: '1', 1: '' } }), 'matching with at least one pair counts');
check(!isAnswered('matching', { pairs: { 0: '', 1: null } }), 'empty matching not answered');
check(!isAnswered('unknown', { value: 'x' }) && !isAnswered('multiple_choice', null), 'unknown/absent answers are unanswered');

const questions = [
  { id: 1, q_type: 'multiple_choice' },
  { id: 2, q_type: 'true_false' },
  { id: 3, q_type: 'fill_blank' },
  { id: 4, q_type: 'matching' },
  { id: 5, q_type: 'short_answer' },
  { id: 6, q_type: 'multiple_choice' },
];
const draft = {
  1: { selected_index: 0 },
  2: { value: false },
  3: { value: 'cat' },
  4: { pairs: { 0: '1' } },
  6: { selected_index: null },
};
check(answeredCount(questions, draft) === 4, 'answeredCount counts 4 complete answers');
check(answeredCount(null, draft) === 0, 'answeredCount guards null questions');

const match2 = { q_type: 'matching', options: { left: ['a', 'b'], right: ['x', 'y'] } };
check(!isQuestionAnswered(match2, { pairs: { 0: '1' } }), 'partial matching is not answered');
check(isQuestionAnswered(match2, { pairs: { 0: '1', 1: '0' } }), 'complete matching is answered');
check(isQuestionAnswered({ q_type: 'multiple_choice' }, { selected_index: 0 }) === true, 'non-matching questions delegate to isAnswered');

const mc = { q_type: 'multiple_choice', options: ['a', 'b', 'c'] };
check(answerText(mc, { selected_index: 1 }, t) === 'b', 'answerText maps MC index to option');
check(expectedText(mc, { key: { correct_index: 2 } }, t) === 'c', 'expectedText maps correct_index');
const tf = { q_type: 'true_false' };
check(answerText(tf, { value: false }, t) === 'falseLabel', 'answerText renders false label');
check(expectedText(tf, { key: { value: true } }, t) === 'trueLabel', 'expectedText renders true label');
const fill = { q_type: 'fill_blank' };
check(answerText(fill, { value: 'cat' }, t) === 'cat' && expectedText(fill, { key: { value: 'cats' } }, t) === 'cats',
  'fill text round-trips without key shown before grading');
const match = { q_type: 'matching', options: { left: ['L0', 'L1'], right: ['R0', 'R1'] } };
check(answerText(match, { pairs: { 0: '1', 1: '0' } }, t) === 'L0 \u2192 R1; L1 \u2192 R0', 'matching answer text');
check(expectedText(match, { key: { pairs: { 0: '1', 1: '0' } } }, t) === 'L0 \u2192 R1; L1 \u2192 R0', 'matching expected text');
check(answerText(mc, null, t) === 'notAnswered', 'unanswered renders notAnswered');
check(expectedText(mc, null, t) === '' && expectedText(mc, {}, t) === '', 'no review key -> empty expected text');

console.log(failures === 0 ? 'ALL READING-MODEL CHECKS PASS' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
