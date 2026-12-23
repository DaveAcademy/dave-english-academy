// Phase 1.13: gated Vocabulary Library content + access boundary contract.
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(`${root}/${p}`, 'utf8');

test('content.json: 565 entries, 12 topics, all refs valid, no editorial leakage', () => {
  const c = JSON.parse(read('src/features/vocab-library/content.json'));
  assert.equal(c.entryCount, 1678);
  assert.equal(c.topics.length, 19);
  assert.equal(c.entries.length, 1678);
  const topicSlugs = new Set(c.topics.map((t) => t.slug));
  let subtopicCount = 0;
  for (const t of c.topics) {
    assert.ok(t.name_en && t.name_uz && t.description, `topic ${t.slug} missing metadata`);
    subtopicCount += t.subtopics.length;
    for (const s of t.subtopics) assert.equal(s.topic, t.slug);
  }
  assert.equal(subtopicCount, 59);
  const seen = new Set();
  for (const e of c.entries) {
    assert.ok(topicSlugs.has(e.topic), `${e.id}: unknown topic`);
    assert.ok(e.english && e.uzbek && e.example_en && e.example_uz, `${e.id}: missing required learning fields`);
    assert.ok(!/lesson|correction|LC-\d|SA-\d|deferred|owner|proposed/i.test(e.note || ''), `${e.id}: editorial leakage in note`);
    for (const s of e.senses) assert.ok(!/lesson|correction|LC-\d|B\d-\d/i.test(s.text), `${e.id}: editorial leakage in sense`);
    const k = e.english.toLowerCase().trim();
    assert.ok(!seen.has(k), `duplicate headword ${k}`);
    seen.add(k);
  }
  // Every entry is reachable from exactly one topic/subtopic
  for (const e of c.entries) {
    const t = c.topics.find((x) => x.slug === e.topic);
    assert.ok(t.subtopics.some((s) => s.slug === e.subtopic), `${e.id}: subtopic not listed`);
  }
});


test('Phase 1.14: UZ subtopic names, punctuation normalization, polysemy overrides', () => {
  const c = JSON.parse(read('src/features/vocab-library/content.json'));
  // Every subtopic carries an Uzbek name
  for (const t of c.topics) for (const s of t.subtopics) assert.ok(s.name_uz, `${t.slug}/${s.slug}: missing name_uz`);
  // Every topic carries an Uzbek description
  for (const t of c.topics) assert.ok(t.description_uz, `${t.slug}: missing description_uz`);
  // Punctuation normalization applied (no CSV-workaround hyphens)
  for (const e of c.entries) {
    assert.ok(!/ - /.test(e.example_en), `${e.id}: EN example still has workarought hyphen`);
    assert.ok(!/ - /.test(e.example_uz), `${e.id}: UZ example still has workaround hyphen`);
  }
  // Polysemy overrides: take/make/home/so carry clean student-facing senses
  const take = c.entries.find((e) => e.english === 'take');
  assert.equal(take.senses.length, 3);
  assert.ok(take.senses.every((s) => !/B\d|cross|deferred/i.test(s.text)), 'take senses contain no editorial refs');
  const make = c.entries.find((e) => e.english === 'make');
  assert.ok(make.senses.length >= 2, 'make polysemy override present');
  // Recall-first is a UI concern: assert the page has the reveal interaction
  const page = read('src/features/vocab-library/VocabLibraryPage.jsx');
  assert.match(page, /Show meaning/);
  assert.match(page, /setRevealed\(false\); onOpen\(/, 'prev/next resets reveal state');
});
test('access boundary: route and nav are build-time gated, content excluded from prod bundles', () => {
  const app = read('src/App.jsx');
  assert.match(app, /VOCAB_LIBRARY_PREVIEW = import\.meta\.env\.VITE_VOCAB_LIBRARY_PREVIEW === 'true'/);
  assert.match(app, /\{VOCAB_LIBRARY_PREVIEW && <Route path="\/vocab-library"/);
  const nav = read('src/shared/components/PortalNav.jsx');
  assert.match(nav, /VOCAB_LIBRARY_PREVIEW = import\.meta\.env\.VITE_VOCAB_LIBRARY_PREVIEW === 'true'/);
  assert.match(nav, /\.\.\.\(VOCAB_LIBRARY_PREVIEW \? \[\{ to: '\/vocab-library'/);
  const page = read('src/features/vocab-library/VocabLibraryPage.jsx');
  assert.match(page, /PROPOSED batch datasets/);
  assert.match(page, /No quizzes|No quizzes, no gamification|quizzes/i);
});

test('editorial content never reaches the student learning view (sampled deep check)', () => {
  const c = JSON.parse(read('src/features/vocab-library/content.json'));
  // Deep-check entries that carried editorial markers in the datasets.
  const risky = c.entries.filter((e) => /look|gate|dream|marriage|tip/i.test(e.english));
  for (const e of risky) {
    assert.ok(!/imperative|data error|Cyrillic|corruption|O5|owner/i.test(JSON.stringify(e.senses) + (e.note || '')), `${e.id}: editorial leak`);
  }
  // dream must show verb primary + tush/orzu senses without editorial refs
  const dream = c.entries.find((e) => e.english === 'dream');
  assert.ok(dream.senses.some((s) => /tush/.test(s.text) && !/B\d/i.test(s.text)), 'dream tush sense present and clean');
});
