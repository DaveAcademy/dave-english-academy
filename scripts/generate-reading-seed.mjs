// Generate the three Reading seed migrations from the content modules.
//
//   node scripts/generate-reading-seed.mjs          # write migrations
//   node scripts/generate-reading-seed.mjs --check  # validate only
//
// Content lives in scripts/reading-content-{a1,a2,b1}.mjs. The generated SQL
// is idempotent (on conflict do nothing) and inserts content only - it never
// touches any other table.

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import * as A1 from './reading-content-a1.mjs';
import * as A2 from './reading-content-a2.mjs';
import * as B1 from './reading-content-b1.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(here, '..');
const migrationsDir = join(repoRoot, 'supabase', 'migrations');

const LEVELS = [
  { level: 'a1', mod: A1, file: '20261126000200_reading_seed_a1.sql' },
  { level: 'a2', mod: A2, file: '20261126000210_reading_seed_a2.sql' },
  { level: 'b1', mod: B1, file: '20261126000220_reading_seed_b1.sql' },
];

const TYPE_MAP = {
  mc: 'multiple_choice',
  tf: 'true_false',
  fill: 'fill_blank',
  match: 'matching',
  short: 'short_answer',
};

const fail = (msg) => {
  throw new Error(msg);
};

const wordsOf = (passage) => passage.trim().split(/\s+/).filter(Boolean).length;
const readingMinutesOf = (words) => Math.max(1, Math.ceil(words / 100));

function sqlQuote(value) {
  return `'${String(value).replace(/'/g, "''")}'`;
}

function sqlJson(value) {
  return `${sqlQuote(JSON.stringify(value))}::jsonb`;
}

function sqlPassage(passage) {
  if (passage.includes('$p$')) fail('passage contains the $p$ dollar-quote tag');
  return `$p$${passage}$p$`;
}

function answerKeyFor(q, where) {
  switch (q.type) {
    case 'mc':
      if (!Array.isArray(q.options) || q.options.length < 2) fail(`${where}: mc needs >=2 options`);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) {
        fail(`${where}: mc answer out of range`);
      }
      return { correct_index: q.answer };
    case 'tf':
      if (typeof q.answer !== 'boolean') fail(`${where}: tf answer must be boolean`);
      return { value: q.answer };
    case 'fill':
    case 'short':
      if (typeof q.answer !== 'string' || !q.answer.trim()) fail(`${where}: ${q.type} answer missing`);
      return { value: q.answer };
    case 'match': {
      const left = q.left;
      const right = q.right;
      const pairs = q.pairs;
      if (!Array.isArray(left) || !Array.isArray(right) || !Array.isArray(pairs)) {
        fail(`${where}: match needs left/right/pairs arrays`);
      }
      if (left.length !== right.length || pairs.length !== left.length) {
        fail(`${where}: match arrays must be the same length`);
      }
      if (right.length < 2) fail(`${where}: match needs >=2 right options`);
      const seen = new Set();
      for (const p of pairs) {
        if (!Number.isInteger(p) || p < 0 || p >= right.length || seen.has(p)) {
          fail(`${where}: match pairs must be a permutation of right indices`);
        }
        seen.add(p);
      }
      return { pairs: Object.fromEntries(pairs.map((p, i) => [String(i), String(p)])) };
    }
    default:
      fail(`${where}: unknown question type ${q.type}`);
  }
}

function optionsFor(q) {
  if (q.type === 'mc') return q.options;
  if (q.type === 'match') return { left: q.left, right: q.right };
  return null;
}

// Deterministic option rotation: the authored source tends to put the correct
// answer in the same slot, which lets students score by position alone. Rotate
// each exercise's MC options across slots at generation time; text and the
// correct answer's content are unchanged, only its position.
export function balanceMcOptions(readings) {
  return readings.map((reading, ri) => {
    let mcIndex = 0;
    return {
      ...reading,
      questions: reading.questions.map((q) => {
        if (q.type !== 'mc') return q;
        const target = (ri + mcIndex) % q.options.length;
        mcIndex += 1;
        if (target === q.answer) return q;
        const options = [...q.options];
        [options[q.answer], options[target]] = [options[target], options[q.answer]];
        return { ...q, options, answer: target };
      }),
    };
  });
}

function checkContent(level, readings, words) {
  if (!Array.isArray(readings) || readings.length !== 20) {
    fail(`${level}: expected 20 readings, found ${Array.isArray(readings) ? readings.length : 'none'}`);
  }
  const slugs = new Set();
  readings.forEach((r, i) => {
    const where = `${level}[${i}] ${r.slug || '(no slug)'}`;
    if (!r.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.slug)) fail(`${where}: invalid slug`);
    if (slugs.has(r.slug)) fail(`${where}: duplicate slug`);
    slugs.add(r.slug);
    if (!r.title || r.title.trim().length < 2 || r.title.trim().length > 120) fail(`${where}: bad title`);
    if (!r.passage || r.passage.trim().length < 40 || r.passage.trim().length > 6000) {
      fail(`${where}: bad passage length`);
    }
    const wc = wordsOf(r.passage);
    if (wc < words.min || wc > words.max) {
      fail(`${where}: ${wc} words, expected ${words.min}-${words.max}`);
    }
    if (!Array.isArray(r.vocab) || r.vocab.length < 5 || r.vocab.length > 10) {
      fail(`${where}: expected 5-10 vocabulary entries`);
    }
    const seenWords = new Set();
    r.vocab.forEach((v) => {
      if (!Array.isArray(v) || v.length !== 4 || v.some((s) => typeof s !== 'string' || !s.trim())) {
        fail(`${where}: vocab entry must be [word, uz, definition, example]`);
      }
      if (seenWords.has(v[0])) fail(`${where}: duplicate vocab word ${v[0]}`);
      seenWords.add(v[0]);
    });
    if (!Array.isArray(r.questions) || r.questions.length < 8 || r.questions.length > 10) {
      fail(`${where}: expected 8-10 questions`);
    }
    r.questions.forEach((q, qi) => {
      const qWhere = `${where} q${qi + 1}`;
      if (!TYPE_MAP[q.type]) fail(`${qWhere}: unknown type ${q.type}`);
      if (!q.prompt || !q.prompt.trim()) fail(`${qWhere}: missing prompt`);
      answerKeyFor(q, qWhere);
      if (q.accepted !== undefined) {
        if (!Array.isArray(q.accepted) || q.accepted.some((a) => typeof a !== 'string' || !a.trim())) {
          fail(`${qWhere}: accepted must be a string array`);
        }
      }
    });
  });
}

function buildMigration(level, readings) {
  const lines = [];
  const balanced = balanceMcOptions(readings);
  lines.push(`-- Reading Practice seed - level ${level.toUpperCase()}: ${balanced.length} exercises.`);
  lines.push('-- Generated by scripts/generate-reading-seed.mjs - do not edit by hand.');
  lines.push('-- Idempotent content inserts only; no other table is touched.');
  lines.push('-- MC options are deterministically rotated at generation time (see balanceMcOptions).');
  lines.push('');
  lines.push('do $seed$');
  lines.push('declare');
  lines.push('  v_id bigint;');
  lines.push('begin');

  balanced.forEach((r, index) => {
    const wc = wordsOf(r.passage);
    lines.push('');
    lines.push(`  -- ${index + 1}. ${r.title} (${wc} words)`);
    lines.push('  insert into public.reading_exercises');
    lines.push('    (level, slug, title, passage, word_count, reading_minutes, order_index)');
    lines.push('  values');
    lines.push(
      `    (${sqlQuote(level)}, ${sqlQuote(r.slug)}, ${sqlQuote(r.title)}, ${sqlPassage(r.passage)}, ${wc}, ${readingMinutesOf(wc)}, ${index + 1})`,
    );
    lines.push('  on conflict (level, slug) do nothing;');
    lines.push('');
    lines.push('  select e.id into v_id from public.reading_exercises e');
    lines.push(`  where e.level = ${sqlQuote(level)} and e.slug = ${sqlQuote(r.slug)};`);
    lines.push('');
    lines.push('  insert into public.reading_vocab');
    lines.push('    (exercise_id, word, translation_uz, definition_en, example, position)');
    lines.push('  values');
    const vocabRows = r.vocab.map(
      (v, vi) => `    (v_id, ${sqlQuote(v[0])}, ${sqlQuote(v[1])}, ${sqlQuote(v[2])}, ${sqlQuote(v[3])}, ${vi})`,
    );
    lines.push(vocabRows.join(',\n'));
    lines.push('  on conflict (exercise_id, word) do nothing;');
    lines.push('');
    lines.push('  insert into public.reading_questions');
    lines.push('    (exercise_id, q_type, position, prompt, options, answer_key, accepted_answers, explanation, points)');
    lines.push('  values');
    const questionRows = r.questions.map((q, qi) => {
      const key = answerKeyFor(q, `${r.slug} q${qi + 1}`);
      const options = optionsFor(q);
      const accepted = q.accepted && q.accepted.length ? sqlJson(q.accepted) : 'null';
      const explanation = q.explanation ? sqlQuote(q.explanation) : 'null';
      return `    (v_id, ${sqlQuote(TYPE_MAP[q.type])}, ${qi + 1}, ${sqlQuote(q.prompt)}, ${
        options ? sqlJson(options) : 'null'
      }, ${sqlJson(key)}, ${accepted}, ${explanation}, 1)`;
    });
    lines.push(questionRows.join(',\n'));
    lines.push('  on conflict (exercise_id, position) do nothing;');
  });

  lines.push('end $seed$;');
  lines.push('');
  return lines.join('\n');
}

const checkOnly = process.argv.includes('--check');

let total = 0;
for (const { level, mod, file } of LEVELS) {
  checkContent(level, mod.READINGS, mod.WORDS);
  total += mod.READINGS.length;
  if (checkOnly) continue;
  const sql = buildMigration(level, mod.READINGS);
  writeFileSync(join(migrationsDir, file), sql, 'utf8');
  console.log(`wrote ${file} (${mod.READINGS.length} exercises)`);
}

console.log(checkOnly ? `content OK: ${total} exercises` : `done: ${total} exercises seeded`);

