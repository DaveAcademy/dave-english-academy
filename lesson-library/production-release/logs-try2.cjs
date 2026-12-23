// logs-try2.cjs — retry the logs endpoint with correct POST shape.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
const REF = 'houmgtsywbxtgsccrkpi';
const body = JSON.stringify({ sql: "select count(*) as total from edge_logs where timestamp > now() - interval '1 day'" });
const req = https.request({ hostname: 'api.supabase.com', path: `/v1/projects/${REF}/analytics/endpoints/logs.all`, method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } }, r => {
  let s = ''; r.on('data', d => s += d);
  r.on('end', () => console.log('status:', r.statusCode, '| body:', s.slice(0, 300)));
});
req.on('error', e => console.log('ERR', e.message));
req.write(body); req.end();
