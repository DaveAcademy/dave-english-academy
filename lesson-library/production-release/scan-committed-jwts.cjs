// scan-committed-jwts.cjs — verify no service-role JWTs are committed (security check).
// Scans tracked files for long JWT-like strings, decodes payloads, reports role claims.
// Never prints token values.
const { execSync } = require('child_process');
const crypto = require('crypto');

const files = execSync('git ls-files', { cwd: 'C:/Users/miste/dave-english-academy-github', encoding: 'utf8' })
  .split('\n').filter(Boolean);
const jwtRe = /eyJ[A-Za-z0-9_-]{40,}\.eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}/g;
let findings = [];
for (const f of files) {
  let content = '';
  try { content = require('fs').readFileSync('C:/Users/miste/dave-english-academy-github/' + f, 'utf8'); } catch (e) { continue; }
  const matches = content.match(jwtRe) || [];
  for (const tok of matches) {
    let role = 'unknown', ref = '';
    try {
      const payload = JSON.parse(Buffer.from(tok.split('.')[1], 'base64').toString('utf8'));
      role = payload.role || 'none'; ref = payload.ref || '';
    } catch (e) { /* not a supabase jwt */ }
    const hash = crypto.createHash('sha256').update(tok).digest('hex').slice(0, 12);
    findings.push({ file: f, role, ref, hash });
  }
}
console.log('tracked files scanned:', files.length);
console.log('long JWTs found in tracked files:', findings.length);
for (const f of findings) console.log(`  - ${f.file} | role=${f.role} | ref=${f.ref} | sha256:${f.hash}`);
const svc = findings.filter(f => f.role === 'service_role');
console.log(svc.length ? '⚠ service_role JWTs COMMITTED: ' + svc.length : 'OK: no service_role JWTs in tracked files');
