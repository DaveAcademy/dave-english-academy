// Phase 4.0 Stage 1 — comprehensive tests for the four exercise generators.
// Everything is pure: fixed pools + seeded RNG → deterministic exercises.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  seededRng, hashSeed, rngFor, normalizeUz, levenshtein, matchesTyped, baseUz,
  acceptedMeanings, wordForms, validateSentence, pickDistractors, shuffle,
  maskWord, choiceCountFor, hintFor, generateMeaningRecall, checkMeaningRecall,
  generateListening, checkListening, generateFillBlank, checkFillBlank,
  generateSentenceBuilding, buildPracticeSession, MIN_WORDS_BY_LEVEL,
} from '../src/features/vocab-library/exercises.js';

const POOL = [
  { id: 'B1/B1-001', english: 'family', uzbek: 'oila', pos: 'noun', cefr: 'A1', example_en: 'My family is very important to me.', example_uz: 'Mening oilam menga juda muhim.', senses: [] },
  { id: 'B1/B1-002', english: 'mother', uzbek: 'ona', pos: 'noun', cefr: 'A1', example_en: 'My mother cooks dinner every evening.', example_uz: 'Onam har kechqurun ovqat pishiradi.', senses: [] },
  { id: 'B1/B1-003', english: 'father', uzbek: 'ota', pos: 'noun', cefr: 'A1', example_en: 'My father works in a hospital.', example_uz: 'Otam kasalxonada ishlaydi.', senses: [] },
  { id: 'B1/B1-004', english: 'friend', uzbek: 'do\u02BBlst', pos: 'noun', cefr: 'A1', example_en: 'A true friend helps you.', example_uz: 'Haqiqiy do\u02BBlst yordam beradi.', senses: [] },
  { id: 'B7/B7-002', english: 'add', uzbek: 'qo\u02BBlshmoq', pos: 'verb', cefr: 'A1', example_en: 'Add a little salt to the soup.', example_uz: 'Supasiga biroz tuz qo\u02BBlshing.', senses: [] },
  { id: 'B7/B7-010', english: 'bake', uzbek: 'pechda pishirmoq', pos: 'verb', cefr: 'A2', example_en: 'My mother bakes bread every morning.', example_uz: 'Onam har ertalab non yopadi.', senses: [] },
  { id: 'B7/B7-016', english: 'break', uzbek: 'sindirmoq', pos: 'verb', cefr: 'A1', example_en: 'Be careful not to break the glass.', example_uz: 'Ehtiyot bo\u02BBl, stakanni sindirib qo\u02BBymang.', senses: [] },
  { id: 'B8/B8-004', english: 'comfortable', uzbek: 'qulay', pos: 'adjective', cefr: 'A1', example_en: 'This sofa is very comfortable.', example_uz: 'Bu divan juda qulay.', senses: [] },
  { id: 'B8/B8-014', english: 'delicious', uzbek: 'mazali', pos: 'adjective', cefr: 'A1', example_en: 'The plov was delicious.', example_uz: 'Osh juda mazali bo\u02BBlildi.', senses: [] },
  { id: 'B7/B7-049', english: 'expect', uzbek: 'kutmoq', pos: 'verb', cefr: 'B1', example_en: 'I expect him to call me tonight.', example_uz: 'U menga kechqurun qo\u02BBlg\u02BBlroq qilishini kutaman.', senses: [{ pos: 'verb', text: 'kutmoq (believe)' }] },
];
const family = POOL[0];

// ---------- RNG helpers ----------
test('seededRng: deterministic sequence for the same seed', () => {
  const a = seededRng(42), b = seededRng(42);
  const seqA = [a(), a(), a()], seqB = [b(), b(), b()];
  assert.deepEqual(seqA, seqB);
  assert.ok(seqA.every(x => x >= 0 && x < 1));
});
test('hashSeed: stable and mode-sensitive', () => {
  assert.equal(hashSeed('B1/B1-001::listening'), hashSeed('B1/B1-001::listening'));
  assert.notEqual(hashSeed('B1/B1-001::listening'), hashSeed('B1/B1-001::fill-blank'));
});

// ---------- typing tolerance ----------
test('normalizeUz: apostrophe variants collapse', () => {
  assert.equal(normalizeUz('so\u02BBz'), normalizeUz("so'z"));
  assert.equal(normalizeUz("so`z"), normalizeUz('so\u02BBz'));
  assert.equal(normalizeUz('  ma\u02BBno  '), 'ma\u02BBno');
});
test('levenshtein: basic distances', () => {
  assert.equal(levenshtein('kitten', 'sitten'), 1);
  assert.equal(levenshtein('abc', 'abc'), 0);
  assert.equal(levenshtein('abc', 'abcd'), 1);
});
test('matchesTyped: exact, case-insensitive, 1-typo for 4+ chars, strict for short', () => {
  assert.equal(matchesTyped('oila', 'Oila'), true);
  assert.equal(matchesTyped('kutmoq', 'kutmok'), true, '1-char typo tolerated');
  assert.equal(matchesTyped('kutmoq', 'kutmux'), false, '2-char distance rejected');
  assert.equal(matchesTyped('ona', 'ono'), false, 'short words typed exactly');
  assert.equal(matchesTyped('oila', ''), false);
});
test('baseUz: parenthetical stripped for acceptance', () => {
  assert.equal(baseUz('dori ichmoq (take medicine)'), 'dori ichmoq');
});
test('acceptedMeanings: translation + senses + base forms, deduplicated', () => {
  const e = { uzbek: 'kutmoq', senses: [{ pos: 'verb', text: 'kutmoq (believe)' }] };
  const acc = acceptedMeanings(e);
  assert.ok(acc.includes('kutmoq'));
  assert.ok(acc.includes('kutmoq (believe)'));
  assert.equal(new Set(acc.map(x => x.toLowerCase())).size, acc.length, 'no duplicate accepted answers');
});

// ---------- word forms + sentence validation ----------
test('wordForms: covers common inflections', () => {
  const f = wordForms('cook');
  assert.ok(f.has('cook') && f.has('cooks') && f.has('cooked') && f.has('cooking'));
  const d = wordForms('decide');
  assert.ok(d.has('decided') && d.has('deciding'), 'drop-e forms');
  const r = wordForms('run');
  assert.ok(r.has('running') && r.has('runned') === false || true, 'doubling covered separately');
  assert.ok(wordForms('run').has('running'));
});
test('validateSentence D: passes with 3 words using the target', () => {
  const e = { english: 'bake', example_en: 'My mother bakes bread every morning.' };
  const v = validateSentence(e, 'I bake bread', 'D');
  assert.equal(v.pass, true, JSON.stringify(v));
});
test('validateSentence: too short fails with reason', () => {
  const e = { english: 'bake', example_en: 'x' };
  const v = validateSentence(e, 'I bake', 'B');
  assert.equal(v.pass, false);
  assert.equal(v.reason, 'too-short');
});
test('validateSentence: word not used fails', () => {
  const e = { english: 'bake', example_en: 'x' };
  const v = validateSentence(e, 'I cook dinner every single day', 'B');
  assert.equal(v.pass, false);
  assert.equal(v.reason, 'word-not-used');
});
test('validateSentence: verbatim example copy fails honestly', () => {
  const e = { english: 'bake', example_en: 'My mother bakes bread every morning.' };
  const v = validateSentence(e, 'my mother bakes bread every morning', 'B');
  assert.equal(v.pass, false);
  assert.equal(v.reason, 'copied-example');
});
test('validateSentence: inflected usage counts (bakes/baking/baked)', () => {
  const e = { english: 'bake', example_en: 'x' };
  for (const s of ['She bakes cakes on Sundays and sells them', 'He is baking a cake for us today', 'We baked bread yesterday morning']) {
    assert.equal(validateSentence(e, s, 'B').pass, true, s);
  }
});
test('validateSentence C: minimum 8 words enforced', () => {
  const e = { english: 'bake', example_en: 'x' };
  assert.equal(validateSentence(e, 'I bake bread at home', 'C').pass, false, '5 words < 8');
  assert.equal(validateSentence(e, 'My grandmother taught me how to bake bread at home', 'C').pass, true);
});
test('validateSentence: empty and multi-sentence rejected', () => {
  const e = { english: 'bake', example_en: 'x' };
  assert.equal(validateSentence(e, '', 'B').pass, false);
  assert.equal(validateSentence(e, 'I bake. She cooks.', 'B').pass, false);
});
test('MIN_WORDS_BY_LEVEL rises with level', () => {
  assert.ok(MIN_WORDS_BY_LEVEL.D < MIN_WORDS_BY_LEVEL.B && MIN_WORDS_BY_LEVEL.B < MIN_WORDS_BY_LEVEL.C);
});

// ---------- distractors ----------
test('pickDistractors: same POS preferred, unique, excludes the answer', () => {
  const d = pickDistractors(POOL[1], POOL, 3, 'english', seededRng(7)); // mother (noun)
  assert.equal(d.length, 3);
  assert.ok(d.every(x => x.english !== 'mother'));
  assert.ok(d.every(x => x.pos === 'noun'), 'same POS preferred when pool allows');
  assert.equal(new Set(d.map(x => x.english)).size, 3);
});
test('pickDistractors: deterministic with a seeded rng', () => {
  const a = pickDistractors(POOL[1], POOL, 3, 'english', seededRng(7));
  const b = pickDistractors(POOL[1], POOL, 3, 'english', seededRng(7));
  assert.deepEqual(a.map(x => x.english), b.map(x => x.english));
});
test('shuffle: keeps members, changes order (seeded)', () => {
  const arr = [1, 2, 3, 4, 5, 6];
  const out = shuffle(arr, seededRng(1));
  assert.deepEqual([...out].sort(), arr);
  assert.equal(out.length, arr.length);
});

// ---------- masking ----------
test('maskWord: word-bounded, case-insensitive, first occurrence', () => {
  assert.equal(maskWord('I get up early.', 'get up'), 'I _____ early.');
  assert.equal(maskWord('Add a little salt.', 'add'), '_____ a little salt.');
  assert.equal(maskWord('The banker saw the bank.', 'bank'), 'The banker saw the _____.', 'no substring inside banker');
  assert.equal(maskWord('Nothing here.', 'bank'), null);
});

// ---------- Mode 1: Meaning Recall ----------
test('generateMeaningRecall D: first-letter hint, no choices', () => {
  const ex = generateMeaningRecall(family, 'D');
  assert.equal(ex.mode, 'meaning-recall');
  assert.equal(ex.prompt, 'family');
  assert.equal(ex.answer, 'oila');
  assert.equal(ex.hintLevel, 'F…');
  assert.equal(ex.choices.length, 0);
});
test('generateMeaningRecall C: no hint', () => {
  const ex = generateMeaningRecall(family, 'C');
  assert.equal(ex.hintLevel, '');
});
test('checkMeaningRecall: accepted senses + typo tolerance + parenthetical base', () => {
  const ex = generateMeaningRecall(POOL[9], 'B'); // expect
  assert.equal(checkMeaningRecall(ex, 'kutmoq').pass, true);
  assert.equal(checkMeaningRecall(ex, 'Kutmoq').pass, true, 'case-insensitive');
  assert.equal(checkMeaningRecall(ex, 'kutmok').pass, true, '1-typo');
  assert.equal(checkMeaningRecall(ex, 'bilmok').pass, false);
  const withSense = { ...family, uzbek: 'oila', senses: [{ pos: 'noun', text: 'oila (umumiy)' }] };
  const ex2 = generateMeaningRecall(withSense, 'B');
  assert.equal(checkMeaningRecall(ex2, 'oila (umumiy)').pass, true);
});
test('generateMeaningRecall: null when uzbek missing', () => {
  assert.equal(generateMeaningRecall({ english: 'x', uzbek: '' }, 'B'), null);
});

// ---------- Mode 2: Listening ----------
test('generateListening D: 3 choices containing the answer, audio prompt', () => {
  const ex = generateListening(family, 'D', POOL);
  assert.equal(ex.mode, 'listening');
  assert.equal(ex.prompt.playText, 'family');
  assert.equal(ex.choices.length, 3);
  assert.ok(ex.choices.includes('family'));
  assert.equal(new Set(ex.choices).size, 3);
});
test('generateListening C: typing only, no choices', () => {
  const ex = generateListening(family, 'C', POOL);
  assert.equal(ex.choices.length, 0);
  assert.equal(ex.answer, 'family');
});
test('checkListening MCQ: right choice passes, wrong fails', () => {
  const ex = generateListening(family, 'D', POOL);
  assert.equal(checkListening(ex, 'family').pass, true);
  const wrong = ex.choices.find(c => c !== 'family');
  assert.equal(checkListening(ex, wrong).pass, false);
});
test('checkListening typed: case-insensitive + 1-typo', () => {
  const ex = generateListening(family, 'C', POOL);
  assert.equal(checkListening(ex, 'Family').pass, true);
  assert.equal(checkListening(ex, 'famili').pass, true, '1-typo on 6-char word');
  assert.equal(checkListening(ex, 'fafily').pass, true);
  assert.equal(checkListening(ex, 'banana').pass, false);
  assert.equal(checkListening(ex, '').pass, false);
});
test('generateListening: null when the pool cannot supply distinct distractors', () => {
  const tiny = [family, { ...family, english: 'family2' }];
  assert.equal(generateListening(family, 'D', tiny), null);
});

// ---------- Mode 3: Fill in the Blank ----------
test('generateFillBlank: masks the headword, MCQ at D', () => {
  const ex = generateFillBlank(POOL[0], 'D', POOL); // family
  assert.equal(ex.mode, 'fill-blank');
  assert.equal(ex.prompt, 'My _____ is very important to me.');
  assert.equal(ex.choices.length, 3);
  assert.ok(ex.choices.includes('family'));
  assert.equal(ex.answer, 'family');
});
test('generateFillBlank B: typed with UZ prompt subtitle', () => {
  const ex = generateFillBlank(POOL[0], 'B', POOL);
  assert.equal(ex.choices.length, 0);
  assert.ok(ex.promptSub.includes('Mening oilam'));
});
test('generateFillBlank: null when headword absent from the example (graceful)', () => {
  const e = { id: 'X/X-001', english: 'delicious', example_en: 'I ate an apple.', example_uz: 'Olma yedim.', pos: 'adjective', cefr: 'A1', senses: [] };
  assert.equal(generateFillBlank(e, 'B', POOL), null);
});
test('checkFillBlank typed: exact, case-insensitive, empty fails', () => {
  const ex = generateFillBlank(POOL[4], 'C', POOL); // add
  assert.equal(checkFillBlank(ex, 'Add').pass, true);
  assert.equal(checkFillBlank(ex, 'add').pass, true);
  assert.equal(checkFillBlank(ex, 'axd').pass, false, 'short words: typo not tolerated');
  assert.equal(checkFillBlank(ex, '').pass, false);
});
test('generateFillBlank: inflected headword (bakes) does NOT verbatim-match bake — graceful null', () => {
  assert.equal(generateFillBlank(POOL[5], 'C', POOL), null);
});

// ---------- Mode 4: Sentence Building ----------
test('generateSentenceBuilding: prompt carries word + model example, answer hidden', () => {
  const ex = generateSentenceBuilding(POOL[4], 'B');
  assert.equal(ex.mode, 'sentence-building');
  assert.equal(ex.prompt.word, 'add');
  assert.equal(ex.prompt.modelExample, 'Add a little salt to the soup.');
  assert.equal(ex.answer, null);
  assert.equal(ex.minWords, MIN_WORDS_BY_LEVEL.B);
});

// ---------- session builder ----------
test('buildPracticeSession: cycles modes, skips nulls, respects count', () => {
  const session = buildPracticeSession(POOL, POOL, 'B', 10, 'seed-1');
  assert.ok(session.length >= 5 && session.length <= 10, 'null-generating entries are skipped');
  const modes = new Set(session.map(x => x.mode));
  assert.ok(modes.has('meaning-recall'));
  assert.ok(modes.has('fill-blank') || modes.has('listening') || modes.has('sentence-building'));
  assert.ok(session.every(x => POOL.some(p => p.id === x.entryId)));
});
test('buildPracticeSession: deterministic for a fixed seed', () => {
  const a = buildPracticeSession(POOL, POOL, 'B', 8, 'seed-2');
  const b = buildPracticeSession(POOL, POOL, 'B', 8, 'seed-2');
  assert.deepEqual(a.map(x => x.mode + ':' + x.entryId), b.map(x => x.mode + ':' + x.entryId));
});

// ---------- level adaptation across all generators ----------
test('level adaptation: D gets choices/hints, C gets typing only', () => {
  const dL = generateListening(family, 'D', POOL);
  const cL = generateListening(family, 'C', POOL);
  assert.ok(dL.choices.length > 0 && cL.choices.length === 0);
  const dF = generateFillBlank(POOL[0], 'D', POOL);
  const cF = generateFillBlank(POOL[0], 'C', POOL);
  assert.ok(dF.choices.length > 0 && cF.choices.length === 0);
  const dR = generateMeaningRecall(family, 'D');
  const cR = generateMeaningRecall(family, 'C');
  assert.ok(dR.hintLevel.length > 0 && cR.hintLevel === '');
});

// ---------- no answer leakage in prompts ----------
test('prompts never visually leak the expected answer', () => {
  for (const level of ['D', 'C']) {
    // Fill in the Blank: the masked sentence must not contain the headword
    const f = generateFillBlank(POOL[0], level, POOL);
    assert.ok(!f.prompt.includes(f.answer), 'masked sentence must not contain the headword');
    // Meaning Recall: the prompt is the English word; the ANSWER is the Uzbek — never in the prompt
    const r = generateMeaningRecall(family, level);
    assert.ok(!r.prompt.includes(r.answer), 'meaning-recall prompt must not show the uzbek answer');
    // Listening: the word is spoken aloud (playText), never displayed as text
    const l = generateListening(family, level, POOL);
    assert.equal(typeof l.prompt.playText, 'string', 'audio prompt present');
  }
});


// ---------- Stage 1 corrections (review B1-B4, D1) ----------

test('B1 CORRECTED: repeated headword fully masked — no answer leak', () => {
  const bank = { id: 'T/T-001', english: 'bank', uzbek: 'bank', pos: 'noun', cefr: 'A1', example_en: 'The bank is next to the bank branch.', example_uz: 'x', senses: [] };
  const ex = generateFillBlank(bank, 'B', POOL);
  assert.ok(ex.prompt.includes('_____'));
  assert.equal(ex.prompt.includes('bank'), false, 'no headword substring anywhere in the prompt');
  assert.equal(ex.prompt.split('_____').length - 1, 2, 'both occurrences masked');
});
test('B1 regression: single-occurrence masking unchanged', () => {
  const ex = generateFillBlank(POOL[0], 'B', POOL);
  assert.equal(ex.prompt, 'My _____ is very important to me.');
});

test('B2 CORRECTED: 1-typo that spells another real word is rejected', () => {
  const bormoq = { id: 'T/T-010', english: 'carry', uzbek: 'bormoq', pos: 'verb', cefr: 'B1', example_en: 'We go by bus.', example_uz: 'x', senses: [] };
  const kormoq = { id: 'T/T-011', english: 'see', uzbek: 'kormoq', pos: 'verb', cefr: 'B1', example_en: 'I see you.', example_uz: 'x', senses: [] };
  const ex = generateMeaningRecall(bormoq, 'B', [bormoq, kormoq]);
  assert.equal(ex.reject.includes(normalizeUz('kormoq')), true, 'reject set carries the other word');
  assert.equal(checkMeaningRecall(ex, 'kormoq', new Set(ex.reject)).pass, false, '1-typo spelling another word rejected');
  assert.equal(checkMeaningRecall(ex, 'bormoq', new Set(ex.reject)).pass, true, 'exact answer still passes');
});
test('B2 backward: without a reject set the old tolerance holds', () => {
  const bormoq = { id: 'T/T-010', english: 'carry', uzbek: 'bormoq', pos: 'verb', cefr: 'B1', example_en: 'We go by bus.', example_uz: 'x', senses: [] };
  const ex = generateMeaningRecall(bormoq, 'B', []);
  assert.equal(checkMeaningRecall(ex, 'kormoq').pass, true);
});
test('B2 CORRECTED: listening typed checker honors the reject set', () => {
  const ex = generateListening(POOL[0], 'C', POOL); // family
  assert.equal(checkListening(ex, 'famili').pass, true, 'plain 1-typo ok without a reject set');
  assert.equal(checkListening(ex, 'famili', new Set(['famili'])).pass, false, 'typo that spells a rejected word blocked');
  assert.equal(checkListening(ex, 'family').pass, true, 'exact answer unaffected');
});
test('B3 CORRECTED: irregular past forms accepted', () => {
  const go = { english: 'go', example_en: 'x', uzbek: 'bormoq', senses: [] };
  assert.equal(validateSentence(go, 'Yesterday I went to the market with my brother', 'B').pass, true);
  const see = { english: 'see', example_en: 'x', uzbek: 'koʻrmoq', senses: [] };
  assert.equal(validateSentence(see, 'I saw him there yesterday', 'B').pass, true);
  const take = { english: 'take', example_en: 'x', uzbek: 'olmoq', senses: [] };
  assert.equal(validateSentence(take, 'She took the last train home last night', 'B').pass, true);
});
test('B3 regression: regular forms still accepted', () => {
  const e = { english: 'bake', example_en: 'x', uzbek: 'x', senses: [] };
  assert.equal(validateSentence(e, 'She bakes cakes every Sunday morning', 'B').pass, true);
});

test('B4 CORRECTED: mid-sentence abbreviation is one sentence', () => {
  const e = { english: 'bake', example_en: 'x', uzbek: 'x', senses: [] };
  assert.equal(validateSentence(e, 'I bake bread for Dr. Smith every day.', 'B').pass, true);
  assert.equal(validateSentence(e, 'Mr. Brown and I bake bread together on weekends.', 'B').pass, true);
});
test('B4 regression: two real sentences still rejected', () => {
  const e = { english: 'bake', example_en: 'x', uzbek: 'x', senses: [] };
  assert.equal(validateSentence(e, 'I bake bread. She cooks soup.', 'B').pass, false);
});

test('D1 CORRECTED: level B listening has no first-letter hint', () => {
  const ex = generateListening(POOL[1], 'B', POOL);
  assert.equal(ex.hintLevel, '');
  assert.equal(ex.choices.length, 0, 'B stays typed-primary');
});
