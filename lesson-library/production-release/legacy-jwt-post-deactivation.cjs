// legacy-jwt-post-deactivation.cjs — verify the deactivated legacy staging keys are now
// REJECTED by the Data API (proves deactivation took effect). Read-only; no tokens printed.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');

const REF = 'houmgtsywbxtgsccrkpi';
const mToken = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();

function rest(key) {
  return new Promise((res) => {
    https.get(`https://${REF}.supabase.co/rest/v1/vocabulary_topics?select=slug&limit=1`, { headers: { apikey: key, Authorization: `Bearer ${key}` } }, r => {
      const b = []; r.on('data', d => b.push(d));
      r.on('end', () => res({ status: r.statusCode, body: Buffer.concat(b).toString().slice(0, 50) }));
    }).on('error', e => res({ status: 'ERR', body: e.message }));
  });
}
function apiKeys() {
  return new Promise((res, rej) => {
    https.get(`https://api.supabase.com/v1/projects/${REF}/api-keys`, { headers: { Authorization: `Bearer ${mToken}` } }, r => {
      let s = ''; r.on('data', d => s += d); r.on('end', () => res(JSON.parse(s)));
    }).on('error', rej);
  });
}

(async () => {
  const keys = await apiKeys();
  for (const k of keys) {
    const r = await rest(k.api_key);
    const verdict = r.status === 200 ? 'STILL VALID' : `REJECTED (HTTP ${r.status})`;
    console.log(`${k.name} (${k.type}): ${verdict}`);
  }
})();
