// bundle-jwt-check2.cjs — extract the key next to the staging URL and test validity.
const https = require('https');
const crypto = require('crypto');
function get(u) {
  return new Promise((res, rej) => {
    https.get(u, r => { const b = []; r.on('data', d => b.push(d)); r.on('end', () => res(Buffer.concat(b).toString())); }).on('error', rej);
  });
}
const sigHash = (t) => crypto.createHash('sha256').update(t.split('.')[2]).digest('hex').slice(0, 12);
(async () => {
  const token = require('fs').readFileSync(require('path').join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
  const keys = await new Promise((res) => {
    https.get(`https://api.supabase.com/v1/projects/houmgtsywbxtgsccrkpi/api-keys`, { headers: { Authorization: `Bearer ${token}` } }, r => { let s2 = ''; r.on('data', d => s2 += d); r.on('end', () => res(JSON.parse(s2))); });
  });
  const currentAnon = keys.find(k => k.name === 'anon').api_key;

  const BASE = 'https://dave-english-academy-au5j5l09x-student-management-system2.vercel.app';
  const js = await get(BASE + '/assets/index-B5JFiaX6.js');
  const idx = js.indexOf('houmgtsywbxtgsccrkpi');
  const after = js.slice(idx, idx + 400);
  const m = after.match(/"(eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)"/);
  const bundleKey = m ? m[1] : null;
  if (!bundleKey) { console.log('no JWT extracted'); return; }
  const p = JSON.parse(Buffer.from(bundleKey.split('.')[1], 'base64').toString('utf8'));
  const cur = JSON.parse(Buffer.from(currentAnon.split('.')[1], 'base64').toString('utf8'));
  console.log('bundle key: ref=' + p.ref, 'role=' + p.role, '| sig hash:', sigHash(bundleKey));
  console.log('current key: ref=' + cur.ref, 'role=' + cur.role, '| sig hash:', sigHash(currentAnon));
  console.log('bundle key IDENTICAL to current staging anon JWT:', bundleKey === currentAnon);
  // validity
  const validity = (key) => new Promise((res) => {
    https.get(`https://houmgtsywbxtgsccrkpi.supabase.co/rest/v1/vocabulary_topics?select=slug&limit=1`, { headers: { apikey: key, Authorization: `Bearer ${key}` } }, r => {
      const b = []; r.on('data', d => b.push(d)); r.on('end', () => res({ status: r.statusCode, body: Buffer.concat(b).toString().slice(0, 60) }));
    }).on('error', e => res({ status: 'ERR', body: e.message }));
  });
  const v1 = await validity(bundleKey);
  console.log('bundle key validity on staging: HTTP', v1.status, v1.status === 200 ? '(VALID)' : '(INVALIDATED — rotated)', '|', v1.body);
  const v2 = await validity(currentAnon);
  console.log('current anon JWT validity: HTTP', v2.status, '|', v2.body);
})();
