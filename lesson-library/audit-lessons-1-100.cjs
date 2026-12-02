#!/usr/bin/env node
/**
 * audit-lessons-1-100.cjs â€” Phase 1 curriculum audit tool.
 *
 * READ-ONLY against production (SELECT only; never writes).
 *
 * Outputs:
 *   1. lesson-library/prod-snapshot-lessons-1-100.json  â€” baseline snapshot
 *      (curriculum_lessons + lessons + lesson_vocabulary for 1-100) used by
 *      verify-lessons-1-100-unchanged.cjs after the 101-200 work.
 *   2. docs/curriculum-audit-lessons-1-100.md           â€” the audit document
 *      (per-lesson tables generated here; analysis sections are hand-added).
 *
 * Sources: lesson-library/data/*.json (lessons 30-100), lesson-library/pdf
 * filenames (titles for 1-29), production DB (titles + vocabulary for 1-29,
 * plus teaching-instance status for all of 1-100).
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const https = require('https');
const { createClient } = require('@supabase/supabase-js');

const ROOT = path.resolve(__dirname);
const DATA_DIR = path.join(ROOT, 'data');
const PDF_DIR = path.join(ROOT, 'pdf');
const OUT_MD = path.join(ROOT, '..', 'docs', 'curriculum-audit-lessons-1-100.md');
const OUT_SNAPSHOT = path.join(ROOT, 'prod-snapshot-lessons-1-100.json');
const URL = 'https://usqzcsoolkbuxyiiawmx.supabase.co';
const REF = 'usqzcsoolkbuxyiiawmx';

function fetchServiceRole() {
  return new Promise((resolve, reject) => {
    const token = fs.readFileSync(path.join(os.homedir(), '.supabase', 'access-token'), 'utf8').trim();
    https.get(`https://api.supabase.com/v1/projects/${REF}/api-keys`, { headers: { Authorization: `Bearer ${token}` } }, res => {
      let s = '';
      res.on('data', d => s += d);
      res.on('end', () => {
        try {
          const keys = JSON.parse(s);
          resolve((keys.find(k => k.name === 'service_role') || keys.find(k => k.type === 'secret')).api_key);
        } catch (e) { reject(new Error('api-keys: ' + s.slice(0, 200))); }
      });
    }).on('error', reject);
  });
}

function loadGenerated() {
  const all = [];
  for (const f of fs.readdirSync(DATA_DIR).filter(f => /^lessons-.*\.json$/.test(f)).sort()) {
    const d = JSON.parse(fs.readFileSync(path.join(DATA_DIR, f), 'utf8'));
    all.push(...(d.lessons || d));
  }
  return all.filter(l => l.n >= 30 && l.n <= 100).sort((a, b) => a.n - b.n);
}

function titleFromPdf(n) {
  const pad = String(n).padStart(3, '0');
  const m = fs.readdirSync(PDF_DIR).find(f => f.startsWith(`Lesson_${pad}_`) && f.endsWith('.pdf'));
  if (!m) return null;
  const base = m.replace(/^Lesson_\d+_/, '').replace(/\.pdf$/, '');
  return base.replace(/_/g, ' ');
}

const BANDS = {
  20: ['Foundation', 'A0 -> A1'],
  40: ['Elementary', 'A1'],
  60: ['Pre-Intermediate', 'Strong A1'],
  80: ['Strong A2', 'A1+/Early A2 -> A2'],
  100: ['Beginning B1', 'A2 -> Strong A2/B1'],
};
function bandOf(n) {
  for (const k of [20, 40, 60, 80, 100]) if (n <= k) return BANDS[k];
  return ['?'];
}

(async () => {
  const generated = loadGenerated();
  const byNum = new Map(generated.map(l => [l.n, l]));

  // ---- production snapshot (read-only) ----
  const serviceRole = await fetchServiceRole();
  const sb = createClient(URL, serviceRole, { auth: { persistSession: false, autoRefreshToken: false } });

  const { data: curRows, error: e1 } = await sb.from('curriculum_lessons')
    .select('id, lesson_number, title, month, lesson_type, description')
    .gte('lesson_number', 1).lte('lesson_number', 100).order('lesson_number');
  if (e1) { console.error('[fatal] curriculum read:', e1.message); process.exit(1); }

  const { data: lesRows, error: e2 } = await sb.from('lessons')
    .select('id, topic, level, group_name, pdf_path, pdf_name, curriculum_lesson_id, scheduled_at')
    .not('curriculum_lesson_id', 'is', null);
  if (e2) { console.error('[fatal] lessons read:', e2.message); process.exit(1); }
  const curIds = new Set(curRows.map(r => r.id));
  const lesByCur = new Map(lesRows.filter(r => curIds.has(r.curriculum_lesson_id)).map(r => [r.curriculum_lesson_id, r]));
  // lessons.id keyed map for correct vocabulary scoping (1-100 teaching instances only)
  const lesById100 = new Map(lesRows.filter(r => curIds.has(r.curriculum_lesson_id)).map(r => [r.id, r]));

  const { data: vocabRows, error: e3 } = await sb.from('lesson_vocabulary')
    .select('id, lesson_id, english, uzbek, example, pronunciation, display_order, is_active').order('display_order');
  if (e3) { console.error('[fatal] vocab read:', e3.message); process.exit(1); }
  const vocabByLesson = new Map();
  for (const v of vocabRows) {
    if (!vocabByLesson.has(v.lesson_id)) vocabByLesson.set(v.lesson_id, []);
    vocabByLesson.get(v.lesson_id).push(v);
  }

  fs.writeFileSync(OUT_SNAPSHOT, JSON.stringify({
    generatedAt: new Date().toISOString(),
    scope: 'lessons 1-100 (curriculum_lessons, linked lessons rows, lesson_vocabulary) â€” read-only baseline',
    curriculumLessons: curRows,
    lessons: lesRows.filter(r => curIds.has(r.curriculum_lesson_id)),
    lessonVocabulary: vocabRows.filter(v => lesById100.has(v.lesson_id)),
  }, null, 1));
  console.log(`[snapshot] ${curRows.length} curriculum rows, ${lesByCur.size} lessons rows, ${vocabRows.filter(v => lesById100.has(v.lesson_id)).length} vocab rows -> prod-snapshot-lessons-1-100.json`);

  // ---- build audit table ----
  const lines = [];
  const push = (s) => lines.push(s);
  push('| # | Title | Type | Grammar focus | Vocabulary (sample) | Built (PDF+vocab) |');
  push('|--:|---|---|---|---|---|');
  const stats = { total: 100, built: 0, withVocab: 0, vocabWords: 0, byBand: {} };
  for (let n = 1; n <= 100; n++) {
    const cur = curRows.find(r => r.lesson_number === n);
    const les = cur ? lesByCur.get(cur.id) : null;
    const g = byNum.get(n);
    const dbVocab = les ? (vocabByLesson.get(les.id) || []) : [];
    const title = g ? g.title : (cur ? cur.title : (titleFromPdf(n) || '?'));
    const type = g ? g.type : (cur && cur.lesson_type !== 'normal' ? cur.lesson_type : '');
    const vocabWords = g ? g.vocab.map(v => v.w) : dbVocab.map(v => v.english);
    const grammar = g && g.grammar ? g.grammar.rule.replace(/\*\*/g, '') : '';
    const themes = g
      ? g.vocab.slice(0, 6).map(v => v.w).join(', ')
      : [...new Set(dbVocab.map(v => v.english))].slice(0, 8).join(', ');
    const built = les && les.pdf_path && dbVocab.length > 0;
    if (built) { stats.built++; stats.vocabWords += dbVocab.length; }
    if (dbVocab.length) stats.withVocab++;
    const band = bandOf(n)[0];
    stats.byBand[band] = stats.byBand[band] || { lessons: 0, built: 0 };
    stats.byBand[band].lessons++; if (built) stats.byBand[band].built++;
    push(`| ${n} | ${title} | ${type || 'normal'} | ${grammar || 'â€”'} | ${themes || 'â€”'} | ${built ? `Yes (${dbVocab.length} words)` : (les ? 'Partial' : 'No')} |`);
  }

  const md = `# Curriculum Audit â€” Lessons 1-100 (Dave English Academy)

**Generated:** ${new Date().toISOString().slice(0, 10)} by \`lesson-library/audit-lessons-1-100.cjs\`
**Sources:** \`lesson-library/data/*.json\` (authored content 30-100), \`lesson-library/pdf\` filenames (1-29),
production DB \`curriculum_lessons\` / \`lessons\` / \`lesson_vocabulary\` (read-only snapshot:
\`lesson-library/prod-snapshot-lessons-1-100.json\`), and
\`docs/curriculum-plan-lessons-21-120-proposed.md\` (approved plan, grammar/theme intent per lesson).

## Band structure (per docs/lesson-hub-four-skill-progression.md)

| Lessons | Band | CEFR target | Skills |
|---:|---|---|---|
| 1-20 | Foundation | A0 -> A1 | vocab, grammar, pronunciation, speaking; no reading/listening sections |
| 21-40 | Elementary (LEVEL A) | A1 | + reading (from 21), + listening (from 31) |
| 41-60 | Pre-Intermediate (LEVEL B) | Strong A1 | balanced four skills |
| 61-80 | Strong A2 (LEVEL B) | A2 | more complexity, independence |
| 81-100 | Beginning B1 (LEVEL C) | A2 -> B1 | authentic tasks, projects by 100 |

## Production fill status

- curriculum_lessons rows for 1-100: **${curRows.length}/100**
- teaching instances (\`lessons\` row + PDF + vocabulary): **${stats.built}/100**
- lessons with vocabulary loaded: **${stats.withVocab}/100** (${stats.vocabWords} vocabulary rows total)

## Per-lesson audit

${lines.join('\n')}

## Grammar taught (first introduction), lessons 1-100

Foundation (1-20): verb "be", questions (What/How old/Where), can/can't, this/that/these/those,
have/has got, prepositions of place (basic), plural s, imperatives (basic), "It is a...".
Elementary (21-40): Present Simple habitual, telling time, like/don't like, "Can I have... / I'd like...",
How much is it, There is/There are, where-questions, in/on/under/next to/between (L34 anchor),
imperatives for directions, numbers 100+.
Pre-Intermediate (41-60): Past Simple regular/irregular, some/any + countable/uncountable,
How many/How much (L44 anchor), quantifiers, jobs "What does he/she do?", Present Continuous,
be going to, comparatives, adverbs of frequency, would like to + invitations.
Strong A2 (61-80): by + transport, requests, past narrative, comparatives + superlatives,
used to, should/shouldn't, must/mustn't, have to / don't have to, would like to be (career).
Beginning B1 (81-100): Present Perfect (intro: have used/seen), opinion language, first conditional,
superlatives reuse, past continuous vs past simple, formal register (emails, applications),
second conditional (advice/problems), integrated projects.

## Vocabulary themes covered (1-100)

Greetings/names/feelings, numbers/colors, classroom, animals, abilities, countries/nationalities,
family, possessions, dates, appearance/adjectives, school, daily routine, time, food & drinks,
restaurant, clothes shopping, weather/seasons, house, furniture, position words, neighborhood,
directions, city places, big numbers/prices, past-time expressions, quantities, supermarket,
jobs/occupations, plans, comparisons, free time, invitations, weekend, frequency, week schedule,
holidays/celebrations, transport, airport/station, trips, cities, traditions, health habits,
feelings/emotions, body parts, health problems, doctor, emergencies, careers, workplace,
technology, social media, opinions/agreement, environment/protecting the planet, city vs countryside,
global cultures, famous people, storytelling, job applications, email writing, advice, problems/solutions.

## Formats observed in authored content (30-100 JSON schema)

- Normal lesson: warm-up (2 activities), vocabulary 10-12 words (EN + UZ + example EN/UZ),
  grammar (rule + UZ + 3 examples + common-mistake card), 3-4 practice items (fill/match/circle/order),
  reading passage + 3-5 questions, listening (5 tasks + teacher script), writing task,
  speaking (partner table + real-life mission), mini quiz (4-6), homework, "I can..." checklist,
  teacher notes.
- Workshop: reuse/consolidation of the preceding block's vocabulary and grammar through a
  role-play/project/mapping task (27, 33, 37, 47, 54, 59, 67, 75, 79, 87, 93, 99).
- Speaking circle: cumulative fluency, no new vocabulary (8, 18, 20, 28, 38, 40, 48, 55, 60, 68, 76, 80, 88, 94, 100).

## Gaps identified (input to the 101-200 roadmap)

Grammar never introduced in 1-100: relative clauses, past perfect, reported speech, passive voice,
present perfect continuous, question tags, zero conditional, used to (vs simple past contrast),
verb patterns (-ing vs infinitive) as a focus, articles system, too/enough, so/such,
modals of deduction, modal perfects (should have...), third conditional, future continuous/perfect,
discourse connectors (although/however/despite), phrasal verbs (as a focus), causative structures.

Situations/themes not yet covered: money/banking/budgeting, online shopping & e-commerce problems,
consumer rights & returning goods, comparing products in depth, hotels & accommodation, renting,
complaints & polite problem-solving on the phone, sports & fitness, personality & relationships,
news & media, crime & rules, science & space, education/exams/university, art/music/film reviews,
natural disasters & wildlife, business & entrepreneurship, advertising, teamwork/leadership,
remote work/freelancing, negotiation, driving & road safety, describing graphs/trends/statistics,
formal letters of complaint, reports, global issues (poverty, climate policy), technology ethics/AI,
media literacy/fake news, mental health, nutrition, idioms & informal register, volunteering/community,
cultural heritage & tourism impact, presentations/public speaking as a skill.

## Known data notes

- Lessons 1-29 have PDFs but no HTML source in the repo (hand-authored before the generator existed);
  their authoritative content lives in production (PDF + lesson_vocabulary).
- DB \`curriculum_lessons.lesson_type\` is 'normal' for all built lessons; workshop/speaking distinction
  is kept in the content JSON and lesson titles only.
- DB checks (from 0089/0090): \`lesson_number between 1 and 120\`, \`month between 1 and 12\` â€”
  both must be widened before lessons 101-200 can be inserted.
`;
  fs.writeFileSync(OUT_MD, md);
  console.log(`[audit] wrote ${OUT_MD}`);
  console.log('[stats]', JSON.stringify(stats, null, 1));
})().catch(e => { console.error('[fatal]', e); process.exit(1); });
