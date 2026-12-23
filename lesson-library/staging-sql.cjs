// staging-sql.cjs — run a SQL script against a Supabase project via Management API.
// Usage: node staging-sql.cjs <project-ref> <path-to-sql-file | --query "sql">
// READ/WRITE: whatever the SQL does. Never point at production unless authorized.
const fs = require('fs');
const os = require('os');
const path = require('path');
const https = require('https');

function apiRequest(method, apiPath, body, token) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const req = https.request({
      hostname: 'api.supabase.com',
      path: apiPath,
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        ...(data ? { 'Content-Length': Buffer.byteLength(data) } : {}),
      },
    }, (res) => {
      let s = '';
      res.on('data', d => s += d);
      res.on('end', () => {
        if (res.statusCode >= 400) return reject(new Error(`HTTP ${res.statusCode}: ${s.slice(0, 500)}`));
        try { resolve(s ? JSON.parse(s) : null); } catch (e) { resolve(s); }
      });
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

async function main() {
  const [ref, ...rest] = process.argv.slice(2);
  if (!ref || !rest.length) { console.error('usage: node staging-sql.cjs <ref> <sqlfile | --query "sql">'); process.exit(2); }
  const token = fs.readFileSync(path.join(os.homedir(), '.supabase', 'access-token'), 'utf8').trim();
  let sql;
  if (rest[0] === '--query') sql = rest.slice(1).join(' ');
  else sql = fs.readFileSync(path.resolve(rest[0]), 'utf8');
  const res = await apiRequest('POST', `/v1/projects/${ref}/database/query`, { query: sql }, token);
  console.log(JSON.stringify(res, null, 1));
}

main().catch(e => { console.error('[error]', e.message); process.exit(1); });
