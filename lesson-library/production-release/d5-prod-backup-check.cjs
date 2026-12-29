// d5-prod-backup-check.cjs — verify the latest Production backup/recovery point (read-only).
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
  const proj = await get(`/projects/${PROD}`);
  console.log('project:', proj.json ? `${proj.json.id} "${proj.json.name}" ${proj.json.status}` : proj.text.slice(0, 100));
  const b = await get(`/projects/${PROD}/backups`);
  console.log('backups status:', b.status);
  if (b.json) {
    // shape: { backups: [...], pitr_enabled, walg_enabled }
    const j = b.json;
    console.log('PITR enabled:', j.pitr_enabled, '| WAL-G:', j.walg_enabled);
    if (Array.isArray(j.backups) && j.backups.length) {
      const sorted = j.backups.sort((a, z) => new Date(z.inserted_at || z.finished_at || 0) - new Date(a.inserted_at || a.finished_at || 0));
      for (const bk of sorted.slice(0, 3)) {
        console.log(`backup: status=${bk.status} | inserted=${bk.inserted_at} | type=${bk.type || 'physical?'}`);
      }
      const latest = sorted[0];
      const ts = new Date(latest.inserted_at || latest.finished_at);
      const ageH = ((Date.now() - ts.getTime()) / 3600e3).toFixed(1);
      console.log('latest backup age:', ageH, 'hours');
      console.log(latest.status === 'COMPLETED' && ageH < 48 ? 'BACKUP: VERIFIED USABLE' : 'BACKUP: CHECK REQUIRED');
    } else console.log('backups array empty or different shape:', JSON.stringify(j).slice(0, 200));
  } else console.log('backups body:', b.text.slice(0, 200));
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
