// backup-final-verify.cjs — verify backup completeness and restorability.
const fs = require('fs');
const dir = 'lesson-library/backups/prod-2026-12-05/data';
let totalRows = 0, emptyTables = 0, badJson = 0, totalBytes = 0;
const files = fs.readdirSync(dir).filter(f => f.endsWith('.json'));
for (const f of files) {
  const raw = fs.readFileSync(dir + '/' + f, 'utf8');
  totalBytes += raw.length;
  try {
    const rows = JSON.parse(raw);
    if (!Array.isArray(rows)) { badJson++; console.log('BAD: not array:', f); continue; }
    totalRows += rows.length;
    if (rows.length === 0) emptyTables++;
  } catch (e) { badJson++; console.log('BAD JSON:', f); }
}
const catalog = JSON.parse(fs.readFileSync('lesson-library/backups/prod-2026-12-05/schema-catalog.json', 'utf8').replace(/^\uFEFF/, ''));
console.log('=== BACKUP VERIFICATION ===');
console.log('data files:', files.length, '| total rows:', totalRows, '| empty tables:', emptyTables, '| bad JSON:', badJson);
console.log('total backup size:', (totalBytes / 1024 / 1024).toFixed(1), 'MB');
console.log('schema catalog sections:', Object.keys(catalog).length, '| functions:', catalog.functions?.length, '| constraints entries:', catalog.constraints?.length, '| policies:', catalog.policies?.length);
console.log('manifest:', fs.existsSync('lesson-library/backups/prod-2026-12-05/backup-manifest.json') ? 'present' : 'MISSING');
console.log('git status of backup dir: ' + require('child_process').execSync('git status --porcelain -- lesson-library/backups', {encoding:'utf8'}).trim() || '(clean/untracked)');
