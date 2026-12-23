// gen-production-vocab-import.cjs — generates the PRODUCTION-reconciled vocabulary import.
//
// The staged c2-c3-reconciled-import.sql resolves entry IDs against STAGING;
// its "prod_id" comments are stale (verified: prod id 299 = "boy", not "aunt").
// This generator re-resolves every C2 update against LIVE PRODUCTION by
// lower(english) text match and emits:
//   - c2-c3-production-import.sql  (verified ids, idempotent, safe)
//   - c2-c3-production-reconciliation.json (ambiguity + missing report)
// READ-ONLY against production. Production SQL is generated, not applied.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');

const PROD_REF = 'usqzcsoolkbuxyiiawmx';
const SRC = path.join(__dirname, '..', '..', 'docs', 'vocabulary-library', 'c2-c3-reconciled-import.sql');
const OUT_SQL = path.join(__dirname, 'c2-c3-production-import.sql');
const OUT_JSON = path.join(__dirname, 'c2-c3-production-reconciliation.json');

function prodQuery(sql) {
  const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ query: sql });
    const req = https.request({ hostname: 'api.supabase.com', path: `/v1/projects/${PROD_REF}/database/query`, method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } }, r => {
      let s = ''; r.on('data', d => s += d); r.on('end', () => { try { resolve(JSON.parse(s)); } catch (e) { reject(new Error(s.slice(0, 300))); } });
    });
    req.on('error', reject); req.write(data); req.end();
  });
}

(async () => {
  const text = fs.readFileSync(SRC, 'utf8');

  // ---- parse C2 updates: set cefr, verification where id = <stagingId>; -- headword (prod_id=.. -> staging_id=..)
  const updateRe = /^update public\.dictionary_entries set cefr = '([A-C][12])', verification = '([a-zA-Z_]+)' where id = (\d+); -- (.+?) \((?:prod_id=\d+ -> )?staging_id=\d+\)\s*$/gm;
  const updates = [];
  const sourceFixes = [];
  let m;
  while ((m = updateRe.exec(text)) !== null) {
    let verification = m[2];
    if (verification !== 'verified') {
      // Source defect: e.g. verification = 'Iltimos' violates the C1 check
      // constraint (verified|needs_review). Approved dataset status is
      // 'verified' — normalize and flag.
      sourceFixes.push({ headword: m[4].trim(), stagingId: Number(m[3]), sourceValue: verification, fixedTo: 'verified' });
      verification = 'verified';
    }
    updates.push({ cefr: m[1], stagingId: Number(m[3]), headword: m[4].trim(), verification });
  }

  // ---- parse C3 inserts (verbatim, id-free, conflict-safe)
  const insertLines = [...text.matchAll(/^insert into public\.dictionary_entries .*$/gm)].map(x => x[0]);
  const insertTags = [...text.matchAll(/^insert into public\.dictionary_entries .*$ -- ([A-Z0-9-]+)$/gm)].map(x => x[1]);

  if (sourceFixes.length) console.log('source verification values normalized:', JSON.stringify(sourceFixes));
  console.log(`parsed: ${updates.length} C2 updates, ${insertLines.length} C3 inserts`);
  if (updates.length !== 215 || insertLines.length !== 350) console.log('WARNING: expected 215/350');

  // ---- production dictionary snapshot (read-only)
  const prod = await prodQuery(`select id, lower(english) as english, part_of_speech from public.dictionary_entries order by id`);
  console.log(`production dictionary_entries: ${prod.length}`);
  const byWord = new Map();
  for (const r of prod) {
    const w = r.english.trim();
    if (!byWord.has(w)) byWord.set(w, []);
    byWord.get(w).push({ id: r.id, pos: r.part_of_speech });
  }

  // ---- resolve each update
  const resolved = [], ambiguous = [], missing = [];
  for (const u of updates) {
    const w = u.headword.toLowerCase().trim();
    const hits = byWord.get(w) || [];
    if (hits.length === 1) resolved.push({ ...u, prodId: hits[0].id });
    else if (hits.length > 1) ambiguous.push({ ...u, prodIds: hits.map(h => h.id), pos: hits.map(h => h.pos) });
    else missing.push({ ...u });
  }
  console.log(`resolved: ${resolved.length} | ambiguous: ${ambiguous.length} | missing: ${missing.length}`);

  // ---- C3 duplicate check: which insert headwords already exist in prod?
  const insertWords = insertLines.map(line => {
    const m2 = line.match(/values \('([^']+)',/);
    return m2 ? m2[1].toLowerCase() : null;
  }).filter(Boolean);
  const alreadyInProd = insertWords.filter(w => byWord.has(w));
  console.log(`C3 inserts whose headword already exists in prod (will be skipped by on-conflict): ${alreadyInProd.length}`);

  // ---- emit production SQL
  const lines = [];
  lines.push(`-- C2/C3 Vocabulary Library content import — PRODUCTION-RECONCILED`);
  lines.push(`-- Generated ${new Date().toISOString().slice(0, 10)} by lesson-library/production-release/gen-production-vocab-import.cjs`);
  lines.push(`-- Source: docs/vocabulary-library/c2-c3-reconciled-import.sql (staging IDs) re-resolved`);
  lines.push(`-- against LIVE production dictionary_entries by lower(english) text match.`);
  lines.push(`-- DO NOT run the staging-side file on production — its IDs resolve to different words.`);
  lines.push(`--`);
  lines.push(`-- Resolution: ${resolved.length} verified | ${ambiguous.length} ambiguous (see reconciliation JSON) | ${missing.length} missing (skipped)`);
  lines.push(`-- C3 inserts: ${insertLines.length} (on conflict (lower(english)) do nothing — already-present headwords: ${alreadyInProd.length})`);
  lines.push(`-- Requires C1 (20261126000001_vocab_library_c1_topics_and_links.sql) applied first (cefr/verification columns).`);
  lines.push(`-- Idempotent: safe to re-run. Rollback: see production-release/rollback-runbook.md (C2 restores prior cefr/verification).`);
  lines.push(``);
  lines.push(`begin;`);
  lines.push(``);
  lines.push(`-- ============ C2: updates (production IDs, text-match verified) ============`);
  for (const r of resolved) {
    lines.push(`update public.dictionary_entries set cefr = '${r.cefr}', verification = 'verified' where id = ${r.prodId}; -- ${r.headword}`);
  }
  lines.push(``);
  lines.push(`-- ============ C3: inserts (id-free, conflict-safe, verbatim from approved dataset) ============`);
  for (const line of insertLines) lines.push(line);
  lines.push(``);
  lines.push(`-- ============ verification ============`);
  lines.push(`-- Expected after run (see reconciliation JSON for exact numbers):`);
  lines.push(`--   verified entries total, C2-affected rows = ${resolved.length} (+ ambiguous if owner approves)`);
  lines.push(`commit;`);
  fs.writeFileSync(OUT_SQL, lines.join('\n') + '\n');

  fs.writeFileSync(OUT_JSON, JSON.stringify({
    generatedAt: new Date().toISOString(),
    resolved: resolved.map(r => ({ headword: r.headword, cefr: r.cefr, prodId: r.prodId })),
    ambiguous,
    sourceFixes,
    missing,
    c3Inserts: insertLines.length,
    c3AlreadyInProd: alreadyInProd,
  }, null, 1));

  console.log('[ok] wrote', OUT_SQL);
  console.log('[ok] wrote', OUT_JSON);
  if (ambiguous.length) { console.log('ambiguous headwords:', ambiguous.map(a => a.headword + '(' + a.prodIds.join('/') + ')').join(', ')); }
  if (missing.length) { console.log('missing headwords:', missing.map(x => x.headword).join(', ')); }
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
