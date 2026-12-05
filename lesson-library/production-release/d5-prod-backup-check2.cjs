// d5-prod-backup-check2.cjs — backup verification via the v1 backups sub-paths.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
const PROD = 'usqzcsoolkbuxyiiawmx';
function get(p) {
  return new Promise((res, rej) => {
    https.get(`https://api.supabase.com/v1${p}`, { headers: { Authorization: `Bearer ${token}` } }, r => {
      let s = ''; r.on('data', d => s += d);
      r.on('end', () => { try { res({ status: r.statusCode, json: JSON.parse(s) }); } catch (e) { res({ status: r.statusCode, text: s }); } });
    }).on('error', rej);
  });
}
(async () => {
  for (const p of [`/projects/${PROD}/database/backups`, `/projects/${PROD}/backups`, `/projects/${PROD}/database/pitr`]) {
    const r = await get(p).catch(e => ({ status: 0, text: e.message }));
    console.log(p, '->', r.status, '|', (r.json ? JSON.stringify(r.json).slice(0, 200) : (r.text || '').slice(0, 200)));
  }
})();
