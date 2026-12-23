// prod-bundle-check.cjs — extract the key format from the PRODUCTION deployment bundle.
const https = require('https');
function get(u) {
  return new Promise((res, rej) => {
    https.get(u, r => { const b = []; r.on('data', d => b.push(d)); r.on('end', () => res(Buffer.concat(b).toString())); }).on('error', rej);
  });
}
(async () => {
  const html = await get('https://dave-english-academy.vercel.app/');
  const assets = [...html.matchAll(/src="(\/assets\/[^"]+\.js)"/g)].map(m => m[1]);
  for (const a of assets) {
    const js = await get('https://dave-english-academy.vercel.app' + a);
    const idx = js.indexOf('supabase.co');
    if (idx === -1) { console.log(a, '| no supabase url'); continue; }
    const ctx = js.slice(idx - 30, idx + 200);
    const jwt = ctx.match(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/);
    const pub = ctx.match(/sb_publishable_[A-Za-z0-9_-]+/);
    const secret = ctx.match(/sb_secret_/);
    console.log(a);
    console.log('  key format:', jwt ? 'LEGACY JWT (HS256)' : pub ? 'NEW publishable key' : secret ? 'secret key leaked!' : 'unknown');
    console.log('  project ref:', js.includes('usqzcsoolkbuxyiiawmx') ? 'PRODUCTION' : js.includes('houmgtsywbxtgsccrkpi') ? 'STAGING (!)' : 'unknown');
    if (jwt) {
      const payload = JSON.parse(Buffer.from(jwt[0].split('.')[1], 'base64').toString('utf8'));
      console.log('  JWT iat:', payload.iat ? new Date(payload.iat * 1000).toISOString().slice(0, 10) : '?', '| role:', payload.role);
    }
  }
})();
