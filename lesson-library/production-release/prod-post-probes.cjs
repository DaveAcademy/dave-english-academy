// prod-post-probes.cjs — post-migration access probes (anon + service_role) on Production.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const { createClient } = require('@supabase/supabase-js');

const PROD = 'usqzcsoolkbuxyiiawmx';
const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();

function apiKeys(ref) {
  return new Promise((res, rej) => {
    https.get(`https://api.supabase.com/v1/projects/${ref}/api-keys`, { headers: { Authorization: `Bearer ${token}` } }, r => { let s = ''; r.on('data', d => s += d); r.on('end', () => res(JSON.parse(s))); }).on('error', rej);
  });
}

(async () => {
  const keys = await apiKeys(PROD);
  const anon = keys.find(k => k.name === 'anon' && k.type === 'legacy').api_key;
  const sr = keys.find(k => k.name === 'service_role' && k.type === 'legacy').api_key;
  const sbA = createClient(`https://${PROD}.supabase.co`, anon, { auth: { persistSession: false, autoRefreshToken: false } });
  const sbS = createClient(`https://${PROD}.supabase.co`, sr, { auth: { persistSession: false, autoRefreshToken: false } });
  for (const t of ['game_points_forensic_log', 'game_level_corrections']) {
    const { error: eA } = await sbA.from(t).select('*').limit(1);
    console.log(`anon SELECT ${t}: ${eA ? 'DENIED ✓' : 'ALLOWED ✗'} ${eA ? '(' + (eA.message || '').slice(0, 50) + ')' : ''}`);
    const { error: eS, data: dS } = await sbS.from(t).select('*').limit(1);
    console.log(`service SELECT ${t}: ${eS ? 'ERROR ✗' : 'OK (' + (dS || []).length + ' rows)'}`);
  }
  // counts
  const { count: fc } = await sbS.from('game_points_forensic_log').select('id', { count: 'exact', head: true });
  const { count: cc } = await sbS.from('game_level_corrections').select('id', { count: 'exact', head: true });
  console.log(`forensic rows: ${fc} | corrections rows: ${cc}`);
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
