// logs-investigation.cjs — READ-ONLY attempt to attribute HS256 bearers in edge logs.
// Aggregates only; never prints tokens or keys.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
const REF = 'houmgtsywbxtgsccrkpi';

function post(p, body) {
  return new Promise((res, rej) => {
    const data = JSON.stringify(body);
    const req = https.request({ hostname: 'api.supabase.com', path: p, method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } }, r => {
      let s = ''; r.on('data', d => s += d); r.on('end', () => res({ status: r.statusCode, text: s }));
    });
    req.on('error', rej); req.write(data); req.end();
  });
}

(async () => {
  // Edge Function request logs (last 7 days): inspect Authorization-header shapes only
  const sql = `
    select
      count(*) as total,
      count(*) filter (where request.method = 'POST') as posts,
      min(timestamp) as from_ts,
      max(timestamp) as to_ts
    from edge_logs
    cross join unnest(metadata) as m
    cross join unnest(m.request) as r
    where r.path like '%admin-create-user%'
      and timestamp > now() - interval '7 days'`;
  const r = await post(`/projects/${REF}/analytics/endpoints/logs.all`, { sql });
  console.log('edge-logs query status:', r.status);
  console.log('body head:', r.text.slice(0, 400));
})();
