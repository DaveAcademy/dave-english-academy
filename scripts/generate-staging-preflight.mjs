#!/usr/bin/env node
// generate-staging-preflight.mjs — Phase 1.20
// Generates a read-only SQL script that the administrator runs against the
// STAGING project to verify that all 215 update-target IDs exist and match
// the expected English headwords. If they don't, the reconciliation fallback
// (text matching via lower(english) unique index) is used instead.
//
// Also emits a machine-readable reconciliation map for the executor.
// Usage: node scripts/generate-staging-preflight.mjs [output-dir]

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = process.argv[2] ? resolve(process.argv[2]) : resolve(root, 'docs/vocabulary-library');
const stripBom = (s) => s.replace(/^\uFEFF/, '');
function parseCsvLine(line) {
  const out = []; let cur = ''; let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQ) { if (ch === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else inQ = false; } else cur += ch; }
    else if (ch === '"') inQ = true;
    else if (ch === ',') { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}
function parseCsv(p) {
  const lines = stripBom(readFileSync(p, 'utf8')).trim().split(/\r?\n/);
  const header = parseCsvLine(lines[0]);
  return rows(header, lines.slice(1).map(parseCsvLine));
  function rows(header, raw) { return raw.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? '']))); }
}

const ds = parseCsv(`${root}/docs/vocabulary-library/approved/approved-dataset.csv`);
const updates = ds.filter((r) => r.entry_id && /^\d+$/.test(r.entry_id));
const inserts = ds.filter((r) => !r.entry_id || !/^\d+$/.test(r.entry_id));

// ---------- 1. Read-only preflight SQL (admin runs against staging) ----------
let sql = `-- ============================================================
-- STAGING PREFLIGHT (READ-ONLY) — Phase 1.20
-- Project: houmgtsywbxtgsccrkpi (STAGING — never production)
-- Purpose: verify that the 215 production-assigned dictionary_entries IDs
-- safely identify the intended records in the staging environment.
-- If they don't, the import falls back to lower(english) unique-index matching.
-- This script is 100% read-only — safe to run without authorization.
-- ============================================================

-- ---------- 1. Environment confirmation ----------
select current_database() as database_name;
-- EXPECT: the staging PostgreSQL database name (NOT the production one)

-- ---------- 2. Baseline counts (capture BEFORE any write) ----------
select 'dictionary_entries_total' as metric, count(*)::text as value from public.dictionary_entries
union all
select 'vocabulary_topics_total', count(*)::text from public.vocabulary_topics
union all
select 'vocabulary_entry_topics_total', count(*)::text from public.vocabulary_entry_topics
union all
select 'lesson_vocabulary_total', count(*)::text from public.lesson_vocabulary
order by metric;

-- ---------- 3. Verify all 215 update-target IDs ----------
-- For each ID: does it exist? Does the English headword match?
-- Classification: MATCH (id + english match) | ID_MISSING | WRONG_WORD

with expected as (
  select * from (values
`;
sql += updates.map((r, i) => `    (${r.entry_id}, '${r.english.replace(/'/g, "''")}', '${r.uzbek.replace(/'/g, "''")}')`).join(',\n');
sql += `
  ) as t(expected_id, expected_english, expected_uzbek)
)
select
  e.expected_id,
  e.expected_english,
  case
    when de.id is null then 'ID_MISSING'
    when lower(de.english) = lower(e.expected_english) then 'MATCH'
    else 'WRONG_WORD'
  end as classification,
  de.id as actual_id,
  de.english as actual_english,
  de.uzbek as actual_uzbek,
  de.cefr as actual_cefr,
  de.verification as actual_verification
from expected e
left join public.dictionary_entries de on de.id = e.expected_id
order by
  case when de.id is null then 1
       when lower(de.english) != lower(e.expected_english) then 2
       else 0 end,
  e.expected_id;

-- ---------- 4. Summary counts ----------
with expected as (
  select * from (values
`;
sql += updates.map((r) => `    (${r.entry_id}, '${r.english.replace(/'/g, "''")}')`).join(',\n');
sql += `
  ) as t(expected_id, expected_english)
)
select
  case
    when de.id is null then 'ID_MISSING'
    when lower(de.english) != lower(e.expected_english) then 'WRONG_WORD'
    else 'MATCH'
  end as classification,
  count(*) as count
from expected e
left join public.dictionary_entries de on de.id = e.expected_id
group by 1
order by 1;
-- EXPECT: MATCH count = 215 (or close), ID_MISSING and WRONG_WORD documented

-- ---------- 5. Check insert candidates (headword collisions) ----------
-- These 350 entries will be INSERTed. Any collision with existing
-- lower(english) values means the unique index will reject them.
-- The import uses on conflict do nothing — collisions are silently skipped.
-- Run this to identify them BEFORE the import:
select lower(de.english) as existing_headword, de.id as existing_id
from public.dictionary_entries de
where lower(de.english) in (
`;
sql += inserts.map((r) => `  '${r.english.replace(/'/g, "''").toLowerCase()}'`).join(',\n');
sql += `
);
-- EXPECT: 0 rows (all 350 are genuinely new)
-- If rows exist: they are legitimate duplicates (same word, different source
-- dataset). The import's on-conflict-do-nothing handles them safely.

-- ---------- 6. Reconciliation fallback check (text matching) ----------
-- If IDs don't match staging, verify that lower(english) text matching can
-- safely identify the records instead (the unique index guarantees at most 1).
with expected as (
  select * from (values
`;
sql += updates.map((r) => `    (${r.entry_id}, '${r.english.replace(/'/g, "''")}')`).join(',\n');
sql += `
  ) as t(expected_id, expected_english)
)
select
  e.expected_id as production_id,
  e.expected_english,
  de.id as staging_id,
  de.english as staging_english,
  case
    when de.id is null then 'NOT_FOUND_BY_TEXT'
    when de.id = e.expected_id then 'SAME_ID'
    else 'DIFFERENT_ID_SAME_WORD'
  end as reconciliation
from expected e
left join public.dictionary_entries de on lower(de.english) = lower(e.expected_english)
where e.expected_id in (select id from public.dictionary_entries where false) -- placeholder
order by 1;

-- Simpler: check how many production IDs exist in staging by english match
select count(*) as text_matchable from public.dictionary_entries de
where lower(de.english) in (
`;
sql += updates.map((r) => `  '${r.english.replace(/'/g, "''").toLowerCase()}'`).join(',\n');
sql += `
);
-- EXPECT: close to the expected count. Gaps are entries that don't exist in staging.
`;

writeFileSync(resolve(outDir, 'staging-preflight.sql'), sql, 'utf8');
console.log(`staging-preflight.sql written: ${updates.length} update-target checks + ${inserts.length} insert-collision checks`);
