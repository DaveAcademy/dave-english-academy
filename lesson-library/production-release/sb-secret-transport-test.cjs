// sb-secret-transport-test.cjs — determine the correct transport for sb_secret_ keys.
const fs = require('fs');
const https = require('https');
const os = require('os');
const path = require('path');
const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
function rest(key, withBearer) {
  return new Promise((res) => {
    const headers = { apikey: key };
    if (withBearer) headers.Authorization = `Bearer ${key}`;
    https.get(`https://houmgtsywbxtgsccrkpi.supabase.co/rest/v1/vocabulary_topics?select=slug&limit=1`, { headers }, r => {
      const b = []; r.on('data', d => b.push(d));
      r.on('end', () => res(`HTTP ${r.statusCode} ${Buffer.concat(b).toString().slice(0, 60)}`));
    }).on('error', e => res('ERR ' + e.message));
  });
}
(async () => {
  const keys = await new Promise((res) => {
    https.get(`https://api.supabase.com/v1/projects/houmgtsywbxtgsccrkpi/api-keys`, { headers: { Authorization: `Bearer ${token}` } }, r => { let s = ''; r.on('data', d => s += d); r.on('end', () => res(JSON.parse(s))); });
  });
  const sec = keys.find(k => k.type === 'secret').api_key;
  const pub = keys.find(k => k.type === 'publishable').api_key;
  console.log('secret  apikey-only      :', await rest(sec, false));
  console.log('secret  apikey + Bearer  :', await rest(sec, true));
  console.log('publishable apikey-only  :', await rest(pub, false));
  // legacy for control
  const legacy = keys.find(k => k.name === 'service_role').api_key;
  console.log('legacy   apikey + Bearer :', await rest(legacy, true));
})();
