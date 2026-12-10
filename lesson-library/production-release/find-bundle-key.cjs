// find-bundle-key.cjs — locate the exact key string format in the preview bundle.
const https = require('https');
function get(u) {
  return new Promise((res, rej) => {
    https.get(u, r => { const b = []; r.on('data', d => b.push(d)); r.on('end', () => res(Buffer.concat(b).toString())); }).on('error', rej);
  });
}
(async () => {
  const BASE = 'https://dave-english-academy-au5j5l09x-student-management-system2.vercel.app';
  const html = await get(BASE + '/');
  const assets = [...html.matchAll(/src="(\/assets\/[^"]+\.js)"/g)].map(m => m[1]);
  for (const a of assets) {
    const js = await get(BASE + a);
    const idx = js.indexOf('houmgtsywbxtgsccrkpi');
    console.log(a, '| supabase-ref occurrences:', (js.match(/houmgtsywbxtgsccrkpi/g) || []).length);
    if (idx > -1) {
      console.log('context around ref:', JSON.stringify(js.slice(idx - 120, idx + 60)));
    }
    const i2 = js.indexOf('sb_publishable');
    console.log('sb_publishable index:', i2, i2 > -1 ? JSON.stringify(js.slice(i2 - 30, i2 + 60)) : '');
  }
})();
