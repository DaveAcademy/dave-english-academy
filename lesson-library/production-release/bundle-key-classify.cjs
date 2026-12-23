// bundle-key-classify.cjs â€” classify the key embedded in the CURRENT preview bundle.
const https = require('https');
function get(u) {
  return new Promise((res, rej) => {
    https.get(u, r => { const b = []; r.on('data', d => b.push(d)); r.on('end', () => res(Buffer.concat(b).toString())); }).on('error', rej);
  });
}
(async () => {
  const BASE = 'https://dave-english-academy-quuycq2vt-student-management-system2.vercel.app';
  const html = await get(BASE + '/');
  const assets = [...html.matchAll(/src="(\/assets\/[^"]+\.js)"/g)].map(m => m[1]);
  for (const a of assets) {
    const js = await get(BASE + a);
    const idx = js.indexOf('houmgtsywbxtgsccrkpi.supabase.co');
    if (idx === -1) { console.log(a, '| no supabase url'); continue; }
    const ctx = js.slice(idx, idx + 300);
    const jwt = ctx.match(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/);
    const pub = ctx.match(/sb_publishable_[A-Za-z0-9_-]+/);
    console.log(a);
    console.log('  key format near URL:', jwt ? 'LEGACY JWT (HS256)' : pub ? 'NEW publishable key' : 'unknown');
    console.log('  context:', JSON.stringify(ctx.slice(0, 150)));
  }
})();
