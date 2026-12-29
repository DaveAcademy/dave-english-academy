// check-preview-bundle.cjs — confirm the deployed Preview bundle points at STAGING Supabase.
const https = require('https');
const BASE = 'https://dave-english-academy-7g454nccj-student-management-system2.vercel.app';
function get(u) {
  return new Promise((res, rej) => {
    https.get(u, r => { const b = []; r.on('data', d => b.push(d)); r.on('end', () => res(Buffer.concat(b))); }).on('error', rej);
  });
}
(async () => {
  const html = (await get(BASE + '/')).toString();
  const assets = [...html.matchAll(/src="(\/assets\/[^"]+\.js)"/g)].map(m => m[1]);
  console.log('js assets found:', assets.length);
  for (const a of assets.slice(0, 3)) {
    const js = (await get(BASE + a)).toString();
    console.log(a.slice(0, 44), '| staging ref:', js.includes('houmgtsywbxtgsccrkpi'), '| prod ref:', js.includes('usqzcsoolkbuxyiiawmx'));
  }
})();
