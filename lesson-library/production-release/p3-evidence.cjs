// p3-evidence.cjs — P3/P4 evidence: 'anon' context in public functions + api-keys fields.
const fs = require('fs');
const https = require('https');
const os = require('os');
const path = require('path');
const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
function q(ref, sql) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ query: sql });
    const req = https.request({ hostname: 'api.supabase.com', path: `/v1/projects/${ref}/database/query`, method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } }, r => {
      let s = ''; r.on('data', d => s += d); r.on('end', () => { try { resolve(JSON.parse(s)); } catch (e) { reject(new Error(s.slice(0, 300))); } });
    });
    req.on('error', reject); req.write(data); req.end();
  });
}
(async () => {
  const rows = await q('houmgtsywbxtgsccrkpi', `select n.nspname||'.'||p.proname as fn, substring(p.prosrc from greatest(position('anon' in p.prosrc)-40,1) for 110) as ctx from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.prosrc like '%anon%'`);
  for (const row of rows) console.log(row.fn, '|', JSON.stringify(row.ctx));
  const keys = await new Promise((res) => {
    https.get(`https://api.supabase.com/v1/projects/houmgtsywbxtgsccrkpi/api-keys`, { headers: { Authorization: `Bearer ${token}` } }, r => { let s = ''; r.on('data', d => s += d); r.on('end', () => res(JSON.parse(s))); });
  });
  console.log('api-keys entry fields:', Object.keys(keys[0]).join(', '));
  for (const k of keys) {
    if (k.type === 'legacy') {
      const meta = Object.fromEntries(Object.entries(k).filter(([kk]) => kk !== 'api_key'));
      console.log(`legacy ${k.name}: metadata:`, JSON.stringify(meta));
    }
  }
})();
