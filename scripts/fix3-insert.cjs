// Phase 1.25 fix3: insert the 3 remaining entries with proper UTF-8 handling
const https = require('https');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ROOT = 'C:/Users/miste/dave-english-academy-github';
const REF = 'houmgtsywbxtgsccrkpi';
const TOKEN = fs.readFileSync(path.join(os.homedir(), '.supabase', 'access-token'), 'utf8').trim();

function apiQuery(sql) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({ query: sql });
    const opts = {
      hostname: 'api.supabase.com',
      path: `/v1/projects/${REF}/database/query`,
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${TOKEN}`,
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(body, 'utf8')
      }
    };
    const req = https.request(opts, (res) => {
      let data = '';
      res.on('data', d => data += d);
      res.on('end', () => resolve({ status: res.statusCode, data }));
    });
    req.on('error', (e) => resolve({ status: 0, error: e.message }));
    req.write(body, 'utf8');
    req.end();
  });
}

function parseCsvLine(line) {
  const out = []; let cur = ''; let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQ) { if (ch === '"') { if (line[i+1] === '"') { cur += '"'; i++; } else inQ = false; } else cur += ch; }
    else if (ch === '"') inQ = true;
    else if (ch === ',') { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}

async function main() {
  const csvPath = path.join(ROOT, 'docs/vocabulary-library/approved/approved-dataset.csv');
  const csv = fs.readFileSync(csvPath, 'utf8').replace(/^\uFEFF/, '');
  const lines = csv.trim().split(/\r?\n/);
  const header = parseCsvLine(lines[0]);
  const colIdx = {};
  header.forEach((h, i) => { colIdx[h.trim()] = i; });

  const targets = ['landlord', 'lecture', 'injection'];
  let inserted = 0;

  for (const word of targets) {
    const line = lines.find(l => {
      const parsed = parseCsvLine(l);
      return parsed[colIdx['english']] === word;
    });
    if (!line) { console.log(`${word}: NOT FOUND`); continue; }
    const fields = parseCsvLine(line);
    const english = fields[colIdx['english']];
    const uzbek = fields[colIdx['uzbek']];
    const pos = fields[colIdx['pos']];
    const cefr = fields[colIdx['cefr']];
    const difficulty = fields[colIdx['difficulty']] || 'beginner';

    // Use dollar-quoting for safe embedding of all characters
    const tag = '$v$';
    const sql = `insert into public.dictionary_entries (english, uzbek, part_of_speech, difficulty, cefr, verification) values (${tag}${english}${tag}, ${tag}${uzbek}${tag}, '${pos}', '${cefr}', '${verification}') on conflict (lower(english)) do nothing;`;

    console.log(`inserting ${english}...`);
    try {
      const r = await apiQuery(sql);
      if (r.status === 200) { console.log(`  OK (status 200)`); inserted++; }
      else { console.log(`  FAIL: status ${r.status} — ${r.data.slice(0, 200)}`); }
    } catch (e) { console.log(`  ERROR: ${e}`); }
  }

  console.log(`\nInserted: ${inserted} / ${targets.length}`);
  const countResult = await apiQuery('select count(*) as cnt from public.dictionary_entries');
  const countMatch = countResult.data.match(/(\d+)/);
  console.log(`Total staging entries: ${countMatch ? countMatch[1] : 'unknown'}`);
}

main().catch(e => { console.error(e); process.exit(1); });
