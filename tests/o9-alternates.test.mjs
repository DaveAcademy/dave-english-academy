// O9 contract: alternate-translation search/display. Static migration
// assertions (repo convention, see dictionary-p0.test.mjs) plus behavioral
// tests for the pure sense-parsing helpers.
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(`${root}/${p}`, 'utf8');

let failures = 0;
function check(cond, msg) {
  if (!cond) { console.error(`FAIL ${msg}`); failures++; }
  else console.log(`ok ${msg}`);
}

const M1 = 'supabase/migrations/20261125000001_search_dictionary_unified_v3_alternates.sql';
const M2 = 'supabase/migrations/20261125000002_dictionary_rpc_alternate_columns.sql';

check(existsSync(`${root}/${M1}`), 'M1 migration exists');
check(existsSync(`${root}/${M2}`), 'M2 migration exists');

const m1 = existsSync(`${root}/${M1}`) ? read(M1) : '';
check(m1.includes('alternate_translations text[]'), 'M1 returns alternate_translations');
check(m1.includes('usage_note text'), 'M1 returns usage_note');
check(m1.includes("matched_on text"), 'M1 returns matched_on');
check(m1.includes("else 'alternate'"), 'M1 identifies alternate matches');
check(m1.includes('unnest(de.alternate_translations)'), 'M1 searches alternates via unnest');
check(m1.includes('grant execute on function public.search_dictionary_unified(text, integer) to authenticated'), 'M1 re-applies search grant');
check(m1.includes('revoke execute on function public.search_dictionary_unified(text, integer) from anon'), 'M1 revokes anon');
check(m1.includes('order by s.rnk'), 'M1 keeps primary-match ranking order');
check(!m1.match(/drop table/i), 'M1 drops no tables');
check(!m1.match(/drop policy/i), 'M1 touches no RLS policies');

const m2 = existsSync(`${root}/${M2}`) ? read(M2) : '';
check(m2.includes('alternate_translations text[]'), 'M2 adds alternate_translations column');
check(m2.includes('usage_note text'), 'M2 adds usage_note column');
check(m2.includes('get_next_dictionary_words(p_student_id bigint, p_limit integer DEFAULT 5)'), 'M2 keeps next-words signature');
check(m2.includes('get_due_dictionary_reviews(p_student_id bigint, p_limit integer DEFAULT 20)'), 'M2 keeps due-reviews signature');
check(m2.includes('de.alternate_translations'), 'M2 sources alternates from dictionary_entries');
check(!m2.match(/drop table/i), 'M2 drops no tables');
check(!m2.match(/delete from/i), 'M2 performs no deletes');

// Behavioral: sense parsing helpers (pure JS, no React).
const helpers = read('src/features/dictionary/components/senseLabel.js');
check(helpers.includes('export function parseSense'), 'senseLabel exports parseSense');
check(helpers.includes('export function sensesOf'), 'senseLabel exports sensesOf');
check(helpers.includes('export function hasSenseData'), 'senseLabel exports hasSenseData');

const { parseSense, sensesOf, hasSenseData } = await import(
  `file://${root.replace(/\\/g, '/')}/src/features/dictionary/components/senseLabel.js`
);

const p1 = parseSense('noun: sevgi');
check(p1 && p1.pos === 'noun' && p1.text === 'sevgi', 'parseSense splits known POS prefix');
const p2 = parseSense('koʻproq variant');
check(p2 && p2.pos === null && p2.text === 'koʻproq variant', 'parseSense tolerates unprefixed text');
check(parseSense(null) === null, 'parseSense handles null');
check(parseSense('   ') === null, 'parseSense handles blank');
const p3 = parseSense('notapos: text');
check(p3 && p3.pos === null && p3.text === 'notapos: text', 'parseSense ignores unknown POS prefixes');

check(sensesOf(null).length === 0, 'sensesOf handles null entry');
check(sensesOf({}).length === 0, 'sensesOf handles missing field');
check(sensesOf({ alternate_translations: null }).length === 0, 'sensesOf handles null array');
check(sensesOf({ alternate_translations: ['noun: sevgi', 'verb: sevmoq'] }).length === 2, 'sensesOf maps arrays');
check(sensesOf({ alternate_translations: 'noun: sevgi' }).length === 1, 'sensesOf tolerates single string');
check(hasSenseData({}).false_ !== true && hasSenseData({}) === false, 'hasSenseData false for empty entry');
check(hasSenseData({ usage_note: 'uncountable' }) === true, 'hasSenseData true for usage note');
check(hasSenseData({ alternate_translations: ['adj: katta'] }) === true, 'hasSenseData true for alternates');

// UI wiring: SenseList rendered in all three surfaces.
const shared = read('src/features/dictionary/components/shared.jsx');
check(shared.includes('export function SenseList'), 'SenseList component exists');
check(shared.includes('hasSenseData(entry)'), 'SenseList renders nothing without data');
check(shared.includes('aria-label'), 'SenseList is labelled for accessibility');

const tabs = read('src/features/dictionary/components/DictionaryTabs.jsx');
check(tabs.includes('<SenseList entry={entry} />'), 'SearchTab renders SenseList');

const page = read('src/features/dictionary/pages/Dictionary.jsx');
check(page.includes('<SenseList entry={word} />'), 'Learn card renders SenseList');
check(page.includes('<SenseList entry={current} />'), 'Review answer renders SenseList');

if (failures) {
  console.error(`\n${failures} failure(s)`);
  process.exit(1);
}
console.log('\nAll O9 contract checks passed');
