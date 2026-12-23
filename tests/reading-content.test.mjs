// Reading Practice - content library (60 original exercises, 20 per CEFR level).
// Validates the content modules and the generated seed migrations.
// Run: node tests/reading-content.test.mjs

import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as A1 from '../scripts/reading-content-a1.mjs';
import * as A2 from '../scripts/reading-content-a2.mjs';
import * as B1 from '../scripts/reading-content-b1.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let failures = 0;
function check(cond, msg) {
  if (!cond) { console.error(`FAIL ${msg}`); failures++; }
  else console.log(`ok ${msg}`);
}
function read(p) {
  try { return readFileSync(resolve(root, p), 'utf8'); } catch { return ''; }
}
const words = (text) => text.trim().split(/\s+/).filter(Boolean).length;
const TYPES = new Set(['mc', 'tf', 'fill', 'match', 'short']);

console.log('ASCII-START reading-content');

const levels = [
  { level: 'a1', mod: A1, seed: 'supabase/migrations/20261126000200_reading_seed_a1.sql' },
  { level: 'a2', mod: A2, seed: 'supabase/migrations/20261126000210_reading_seed_a2.sql' },
  { level: 'b1', mod: B1, seed: 'supabase/migrations/20261126000220_reading_seed_b1.sql' },
];

const allSlugs = new Set();
let total = 0;
for (const { level, mod, seed } of levels) {
  const readings = mod.READINGS;
  check(mod.LEVEL === level, `${level}: module LEVEL is ${level}`);
  check(Array.isArray(readings) && readings.length === 20, `${level}: exactly 20 exercises (got ${readings?.length})`);
  check(mod.WORDS.min === (level === 'a1' ? 50 : level === 'a2' ? 100 : 180), `${level}: min word target ${mod.WORDS.min}`);
  check(mod.WORDS.max === (level === 'a1' ? 100 : level === 'a2' ? 180 : 300), `${level}: max word target ${mod.WORDS.max}`);

  let questionTotal = 0;
  readings.forEach((r, i) => {
    const tag = `${level}[${i}] ${r.slug}`;
    check(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.slug), `${tag}: valid slug`);
    check(!allSlugs.has(r.slug), `${tag}: slug globally unique`);
    allSlugs.add(r.slug);
    check(r.title && r.title.trim().length >= 2 && r.title.trim().length <= 120, `${tag}: title length`);
    const wc = words(r.passage);
    check(wc >= mod.WORDS.min && wc <= mod.WORDS.max, `${tag}: ${wc} words within ${mod.WORDS.min}-${mod.WORDS.max}`);
    check(Array.isArray(r.vocab) && r.vocab.length >= 5 && r.vocab.length <= 10, `${tag}: 5-10 vocabulary entries`);
    const seen = new Set();
    let vocabOk = true;
    r.vocab.forEach((v) => {
      if (!Array.isArray(v) || v.length !== 4 || v.some((s) => typeof s !== 'string' || !s.trim())) vocabOk = false;
      if (seen.has(v[0])) vocabOk = false;
      seen.add(v[0]);
    });
    check(vocabOk, `${tag}: valid, non-duplicate vocab rows`);
    check(Array.isArray(r.questions) && r.questions.length >= 8 && r.questions.length <= 10, `${tag}: 8-10 questions`);
    questionTotal += r.questions.length;

    let qOk = true;
    r.questions.forEach((q, qi) => {
      const qtag = `${tag} q${qi + 1}`;
      if (!TYPES.has(q.type)) qOk = false;
      if (!q.prompt || !q.prompt.trim()) qOk = false;
      if (q.type === 'mc') {
        if (!Array.isArray(q.options) || q.options.length < 2) qOk = false;
        if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) qOk = false;
      } else if (q.type === 'tf') {
        if (typeof q.answer !== 'boolean') qOk = false;
      } else if (q.type === 'fill' || q.type === 'short') {
        if (typeof q.answer !== 'string' || !q.answer.trim()) qOk = false;
        if (q.accepted !== undefined && (!Array.isArray(q.accepted) || q.accepted.some((a) => typeof a !== 'string'))) qOk = false;
      } else if (q.type === 'match') {
        if (!Array.isArray(q.left) || !Array.isArray(q.right) || !Array.isArray(q.pairs)) qOk = false;
        else {
          if (q.left.length !== q.right.length || q.pairs.length !== q.left.length || q.right.length < 2) qOk = false;
          const used = new Set();
          q.pairs.forEach((p) => {
            if (!Number.isInteger(p) || p < 0 || p >= q.right.length || used.has(p)) qOk = false;
            used.add(p);
          });
          if (used.size !== q.pairs.length) qOk = false;
        }
      }
      if (!qOk) console.error(`FAIL ${qtag}: invalid question shape`);
    });
    check(qOk, `${tag}: every question is well-formed`);
  });
  check(questionTotal >= 160 && questionTotal <= 200, `${level}: ${questionTotal} total questions (8-10 each)`);
  total += readings.length;

  check(existsSync(resolve(root, seed)), `${level}: seed migration exists`);
  const sql = read(seed);
  check((sql.match(/on conflict \(exercise_id, position\) do nothing;/g) || []).length === 20,
    `${level}: seed inserts 20 question blocks`);
  check((sql.match(/on conflict \(exercise_id, word\) do nothing;/g) || []).length === 20,
    `${level}: seed inserts 20 vocabulary blocks`);
  check((sql.match(/insert into public\.reading_exercises/g) || []).length === 20,
    `${level}: seed inserts 20 exercises`);
  check(sql.includes('Generated by scripts/generate-reading-seed.mjs'), `${level}: seed is generator output`);
  check(!/\bupdate public\.students\b|\binsert into public\.students\b/i.test(sql), `${level}: seed never writes students`);
}

check(total === 60, `exactly 60 exercises total (got ${total})`);

const seedSql = levels.map(({ seed }) => read(seed)).join('\n');
const dist = [0, 0, 0, 0];
for (const m of seedSql.matchAll(/"correct_index":\s*(\d)/g)) dist[Number(m[1])] += 1;
check(dist.reduce((a, b) => a + b, 0) === 180, `seed has 180 MC keys (got ${dist.reduce((a, b) => a + b, 0)})`);
check(dist.every((n, i) => (i === 3 ? n === 0 : n >= 50)),
  `seed MC correct positions are balanced (got A=${dist[0]} B=${dist[1]} C=${dist[2]} D=${dist[3]})`);

const slugCounts = [...allSlugs].reduce((acc, s) => {
  const key = s.split('-').slice(0, 2).join('-');
  acc[key] = (acc[key] || 0) + 1;
  return acc;
}, {});
check(Object.keys(slugCounts).length === 60, 'no exercise shares its level-number/topic prefix');

console.log(failures === 0 ? 'ALL READING-CONTENT CHECKS PASS' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);

