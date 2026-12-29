// bundle-key-compare.cjs — compare deployed preview bundle key with current staging key (hashed).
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
const h = (x) => crypto.createHash('sha256').update(x).digest('hex').slice(0, 12);
(async () => {
  const keys = JSON.parse((await get(`https://api.supabase.com/v1/projects/houmgtsywbxtgsccrkpi/api-keys`, { Authorization: `Bearer ${token}` })).text);
  const pub = keys.find(k => k.type === 'publishable').api_key;
  console.log('current staging publishable key hash:', h(pub));
  for (const BASE of [
    'https://dave-english-academy-au5j5l09x-student-management-system2.vercel.app',
    'https://dave-english-academy-7g454nccj-student-management-system2.vercel.app',
  ]) {
    const html = (await get(BASE + '/')).text;
    const assets = [...html.matchAll(/src="(\/assets\/[^"]+\.js)"/g)].map(m => m[1]);
    let bundle = '';
    for (const a of assets) bundle += (await get(BASE + a)).text;
    const bundleKeys = [...bundle.matchAll(/(sb_publishable_[A-Za-z0-9_-]{20,})/g)].map(m => m[1]);
    console.log(BASE.split('//')[1].slice(0, 24), '| bundle publishable keys:', bundleKeys.length, bundleKeys.map(k => h(k)).join(','), '| matches current:', bundleKeys.includes(pub));
  }
})();
