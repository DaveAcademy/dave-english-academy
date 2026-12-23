// inspect-edge-functions.cjs — READ-ONLY inventory of staging Edge Functions.
// Lists functions + verify_jwt flags; downloads each function's code for local
// inspection. Never prints secrets.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');

const REF = 'houmgtsywbxtgsccrkpi';
const OUT = path.join(__dirname, 'edge-functions');
const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();

function api(p) {
  return new Promise((res, rej) => {
    https.get(`https://api.supabase.com/v1${p}`, { headers: { Authorization: `Bearer ${token}` } }, r => {
      const b = []; r.on('data', d => b.push(d));
      r.on('end', () => { try { res({ status: r.statusCode, json: JSON.parse(Buffer.concat(b).toString()) }); } catch (e) { res({ status: r.statusCode, text: Buffer.concat(b).toString() }); } });
    }).on('error', rej);
  });
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const list = await api(`/projects/${REF}/functions`);
  const fns = Array.isArray(list.json) ? list.json : (list.json.functions || []);
  console.log(`edge functions: ${fns.length}`);
  for (const f of fns) {
    console.log(`- ${f.slug} | id=${f.id} | verify_jwt=${f.verify_jwt} | status=${f.status} | updated=${f.updated_at}`);
    // fetch code body (management API supports body download)
    const body = await api(`/projects/${REF}/functions/${f.slug}/body`).catch(e => ({ text: String(e.message) }));
    const text = body.text !== undefined ? body.text : JSON.stringify(body.json);
    fs.writeFileSync(path.join(OUT, `${f.slug}.ts`), typeof text === 'string' ? text : JSON.stringify(text));
  }
  console.log('[ok] code saved to', OUT);
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
