// old-jwt-validity.cjs — is the anon JWT embedded in the deployed preview still valid?
// Compares payloads (rotation keeps payload, changes signature) and tests API acceptance.
const fs = require('fs');
const https = require('https');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const token = fs.readFileSync(path.join(os.homedir(), '.supabase', 'access-token'), 'utf8').trim();
function get(u, h = {}) {
  return new Promise((res, rej) => {
    https.get(u, { headers: h }, r => { const b = []; r.on('data', d => b.push(d)); r.on('end', () => res({ status: r.statusCode, text: Buffer.concat(b).toString() })); }).on('error', rej);
  });
}
const sigHash = (t) => crypto.createHash('sha256').update(t.split('.')[2]).digest('hex').slice(0, 12);
(async () => {
  const keys = JSON.parse((await get(`https://api.supabase.com/v1/projects/houmgtsywbxtgsccrkpi/api-keys`, { Authorization: `Bearer ${token}` })).text);
  const currentAnon = keys.find(k => k.name === 'anon' && k.type === 'legacy').api_key;
  console.log('current staging anon JWT sig hash:', sigHash(currentAnon));

  const BASE = 'https://dave-english-academy-au5j5l09x-student-management-system2.vercel.app';
  const html = (await get(BASE + '/')).text;
  const assets = [...html.matchAll(/src="(\/assets\/[^"]+\.js)"/g)].map(m => m[1]);
  let bundle = '';
  for (const a of assets) bundle += (await get(BASE + a)).text;
  const bundleJwts = [...bundle.matchAll(/eyJ[A-Za-z0-9_-]{40,}\.eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}/g)].map(m => m[0]);
  console.log('JWTs found in deployed preview bundle:', bundleJwts.length);
  for (const t of bundleJwts) {
    const p = JSON.parse(Buffer.from(t.split('.')[1], 'base64').toString('utf8'));
    const samePayload = JSON.stringify(p) === JSON.stringify(JSON.parse(Buffer.from(currentAnon.split('.')[1], 'base64').toString('utf8')));
    console.log(`- ref=${p.ref} role=${p.role} | payload==current:${samePayload} | sig hash: ${sigHash(t)}`);
    // validity test: use it as apikey on a REST select
    const r = await get(`https://houmgtsywbxtgsccrkpi.supabase.co/rest/v1/vocabulary_topics?select=slug&limit=1`, { apikey: t, Authorization: `Bearer ${t}` });
    console.log(`  validity: HTTP ${r.status} ${r.status === 200 ? '(STILL VALID)' : '(INVALIDATED — rotated)'}`);
  }
  const r2 = await get(`https://houmgtsywbxtgsccrkpi.supabase.co/rest/v1/vocabulary_topics?select=slug&limit=1`, { apikey: currentAnon, Authorization: `Bearer ${currentAnon}` });
  console.log('current anon JWT validity: HTTP', r2.status, r2.status === 200 ? '(VALID)' : '(INVALID)');
})();
