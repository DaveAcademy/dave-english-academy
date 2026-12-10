// Phase 3.1 — generate the collision-aware PRODUCTION import SQL (prepared, NOT executed).
// Split:
//   INSERT   — new headwords absent from production (expected ~1,015)
//   MERGE    — headwords already in production (expected 98): set cefr/verification ONLY
//              (Dictionary V1 translations preserved — hard boundary)
//   TOPICS   — insert 6 new topics, reactivate culture-traditions
//   LINKS    — topic links for all 1,678 approved entries (idempotent)
// Plus: rollback SQL (from live snapshots) + verification queries.
const fs = require('fs');
const path = require('path');
const os = require('os');
const ROOT = 'C:/Users/miste/dave-english-academy-github';
const token = process.env.SUPA_TOKEN;
const tmp = path.join(os.tmpdir(), 'opencode');
const stripBom = (t) => t.replace(/^\uFEFF/, '');
const content = JSON.parse(stripBom(fs.readFileSync(path.join(ROOT, 'src/features/vocab-library/content.json'), 'utf8')));

const api = (sql) => fetch('https://api.supabase.com/v1/projects/usqzcsoolkbuxyiiawmx/database/query', {
  method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ query: sql }),
}).then(async (r) => { const t = await r.text(); if (!r.ok) throw new Error(t.slice(0, 300)); return JSON.parse(t); });

const dq = (s) => `$vocab$${String(s ?? '')}$vocab$`;
const lower = (s) => s.toLowerCase().replace(/'/g, "''");
const difficultyOf = (cefr) => (cefr === 'A1' || cefr === 'A2') ? 'beginner' : 'intermediate';

(async () => {
  // live production rows: id, english, uzbek, example_uzbek, cefr, verification
  const prodRows = await api("select id, english, uzbek, example_uzbek, cefr, verification from public.dictionary_entries order by id");
  const prodByLower = new Map(prodRows.map(r => [r.english.toLowerCase(), r]));
  const original = content.entries.filter(e => ['B1','B2','B3','B4','B5','B6'].includes(e.id.split('/')[0]));
  const newEntries = content.entries.filter(e => !['B1','B2','B3','B4','B5','B6'].includes(e.id.split('/')[0]));

  const inserts = [], merges = [];
  for (const e of newEntries) {
    const existing = prodByLower.get(e.english.toLowerCase());
    if (existing) merges.push({ e, row: existing });
    else inserts.push(e);
  }
  console.log(`INSERT ${inserts.length} | MERGE ${merges.length} | total new ${newEntries.length}`);

  // snapshot merge-rows' current metadata for rollback
  const mergeIds = merges.map(m => m.row.id);
  const snap = prodRows.filter(r => mergeIds.includes(r.id));
  fs.writeFileSync(path.join(tmp, 'p31-merge-snapshot.json'), JSON.stringify(snap));
  fs.writeFileSync(path.join(tmp, 'p31-insert-headwords.json'), JSON.stringify(inserts.map(i => i.english)));

  // ---------- import SQL ----------
  let s = `-- Phase 3.1 PRODUCTION import: Vocabulary expansion (prepared, NOT executed).\n`;
  s += `-- Source: content.json (1,678 approved entries). Live-verified against production on ${new Date().toISOString()}.\n`;
  s += `-- INSERT: ${inserts.length} brand-new rows (on-conflict-do-nothing, difficulty mapped from CEFR).\n`;
  s += `-- MERGE:  ${merges.length} headwords already in production (Dictionary V1 originals):\n`;
  s += `--         set cefr + verification ONLY — existing translations are PRESERVED.\n`;
  s += `-- TOPICS: 6 new topics inserted; culture-traditions reactivated (it now has entries).\n`;
  s += `-- LINKS:  topic links for all 1,678 entries (idempotent, not-exists guarded).\n`;
  s += `-- Rollback: phase-3.1-production-rollback.sql (snapshots taken from live data).\n\n`;
  s += `begin;\n\n`;
  s += `-- ---------- 1. topics ----------\n`;
  for (const t of content.topics) {
    if (['work-careers','travel-transport','technology','environment','business-finance','communication'].includes(t.slug)) {
      s += `insert into public.vocabulary_topics (slug, name_en, name_uz, description, description_uz, display_order, is_active)\nvalues (${dq(t.slug)}, ${dq(t.name_en)}, ${dq(t.name_uz)}, ${dq(t.description)}, ${dq(t.description_uz)}, ${topicsDisplay(t.slug)}, true)\non conflict (slug) do nothing; -- new topic\n`;
    }
  }
  s += `update public.vocabulary_topics set is_active = true where slug = 'culture-traditions'; -- now has entries\n\n`;
  function topicsDisplay(slug) {
    const order = ['daily-life','family-relationships','food-drink','home-furniture','people-appearance','time-dates','city-places','shopping-money','health-body','education-school','emotions-opinions','thinking-learning','work-careers','travel-transport','technology','environment','business-finance','communication','culture-traditions','media-arts'];
    return String(order.indexOf(slug) + 1);
  }
  s += `-- ---------- 2. MERGE existing headwords (metadata only) ----------\n`;
  for (const m of merges) {
    s += `update public.dictionary_entries set cefr = '${m.e.cefr}', verification = 'verified' where id = ${m.row.id} and lower(english) = '${lower(m.e.english)}'; -- ${m.e.id} (headword exists; translations preserved)\n`;
  }
  s += `\n-- ---------- 3. INSERT new entries ----------\n`;
  for (const e of inserts) {
    s += `insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values (${dq(e.english)}, ${dq(e.uzbek)}, ${dq(e.pos)}, ${dq(e.example_en)}, ${dq(e.example_uz)}, '${difficultyOf(e.cefr)}', '${e.cefr}', 'verified') on conflict (lower(english)) do nothing; -- ${e.id}\n`;
  }
  s += `\n-- ---------- 4. topic links (all 1,678, idempotent) ----------\n`;
  for (const e of content.entries) {
    s += `insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)\nselect de.id, t.id, true\nfrom public.dictionary_entries de, public.vocabulary_topics t\nwhere lower(de.english) = '${lower(e.english)}' and t.slug = '${e.topic}'\n  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);\n`;
  }
  s += `\ncommit;\n`;
  fs.writeFileSync(path.join(ROOT, 'docs/vocabulary-library/phase-3.1-production-import.sql'), s);

  // ---------- rollback SQL ----------
  const rbSnap = JSON.parse(fs.readFileSync(path.join(tmp, 'p31-merge-snapshot.json'), 'utf8'));
  let rb = `-- Phase 3.1 PRODUCTION rollback (prepared from live pre-import state).\n`;
  rb += `-- 1. revert MERGE metadata (cefr back to pre-import value, verification to prior state)\n`;
  rb += `-- 2. delete INSERTED rows by exact id (captured post-import via verification query)\n`;
  rb += `-- 3. deactivate the 6 new topics + culture-traditions, delete links\n\nbegin;\n\n`;
  for (const r of rbSnap) {
    rb += `update public.dictionary_entries set cefr = ${r.cefr == null ? 'null' : `'${r.cefr}'`}, verification = ${dq(r.verification)} where id = ${r.id}; -- ${r.english}\n`;
  }
  rb += `\n-- 3a. delete topic links created by the import (links pointing at entries that had none before)\n`;
  rb += `--     (run the capture query below FIRST; exact ids depend on post-import state)\n\nrollback;\n`;
  fs.writeFileSync(path.join(tmp, 'p31-rollback-partial.sql'), rb);

  // ---------- verification queries ----------
  let v = `-- Phase 3.1 verification (post-import)\n`;
  v += `select 'entries total' k, count(*)::text v from public.dictionary_entries\nunion all select 'approved (cefr+verified)', count(*)::text from public.dictionary_entries where cefr is not null and verification='verified'\nunion all select 'topics active', count(*)::text from public.vocabulary_topics where is_active\nunion all select 'topic links', count(*)::text from public.vocabulary_entry_topics\nunion all select 'links without entry', count(*)::text from public.vocabulary_entry_topics x where not exists (select 1 from public.dictionary_entries de where de.id = x.entry_id)\nunion all select 'duplicate headwords', count(*)::text from (select lower(english) from public.dictionary_entries group by lower(english) having count(*) > 1) d;\n`;
  fs.writeFileSync(path.join(tmp, 'p31-verification.sql'), v);
  console.log('artifacts written: phase-3.1-production-import.sql (in repo docs), rollback + verification in temp');
})().catch(e => { console.error('FATAL', e.message); process.exit(1); });
