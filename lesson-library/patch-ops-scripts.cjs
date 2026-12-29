// patch-ops-scripts.cjs — one-shot: switch staging ops scripts to ops-keys.cjs
// (sb_secret exclusive via gitignored local file; prod refs keep legacy resolution).
const fs = require('fs');
const path = require('path');
const D = 'C:/Users/miste/dave-english-academy-github';

const REQUIRE_LINE = `const { resolveServiceKey } = require(path.join(__dirname, "ops-keys.cjs"));`;

// --- 1. backfill-staging-curriculum-1-100.cjs (staging-only) ---
{
  const p = path.join(D, 'lesson-library', 'backfill-staging-curriculum-1-100.cjs');
  let c = fs.readFileSync(p, 'utf8');
  if (!c.includes('ops-keys.cjs')) {
    c = c.replace(
      `const { createClient } = require('@supabase/supabase-js');`,
      `const { createClient } = require('@supabase/supabase-js');\nconst { resolveServiceKey } = require(path.join(__dirname, 'ops-keys.cjs'));`
    );
    c = c.replace(
      /  const keys = await apiGet\(`\/projects\/\$\{REF\}\/api-keys`\);\n  const sr = keys\.find\(k => k\.type === 'secret'\) \|\| keys\.find\(k => k\.name === 'service_role'\);\n  const sb = createClient\(`https:\/\/\$\{REF\}\.supabase\.co`, sr,/,
      `  const { key: sr } = await resolveServiceKey(REF);\n  const sb = createClient(\`https://\${REF}.supabase.co\`, sr,`
    );
    fs.writeFileSync(p, c);
    console.log('patched backfill-staging-curriculum-1-100.cjs');
  }
}

// --- 2. create-level-test-students.cjs + repair-level-a.cjs (staging-only) ---
for (const name of ['create-level-test-students.cjs', 'repair-level-a.cjs']) {
  const p = path.join(D, 'lesson-library', name);
  let c = fs.readFileSync(p, 'utf8');
  if (!c.includes('ops-keys.cjs')) {
    c = c.replace(
      /const \{ createClient \} = require\('@supabase\/supabase-js'\);/,
      `const { createClient } = require('@supabase/supabase-js');\nconst { resolveServiceKey } = require(path.join(__dirname, 'ops-keys.cjs'));`
    );
    c = c.replace(
      /const keys = await apiGet\(`\/projects\/\$\{REF\}\/api-keys`\);([\s\S]*?)const sr = keys\.find\(k => k\.name === 'service_role'\)\.api_key;/,
      `const { key: sr } = await resolveServiceKey(REF);`
    );
    fs.writeFileSync(p, c);
    console.log('patched ' + name);
  }
}

// --- 3. import-lessons-101-200.cjs (dual-target: staging secret file, prod legacy) ---
{
  const p = path.join(D, 'lesson-library', 'import-lessons-101-200.cjs');
  let c = fs.readFileSync(p, 'utf8');
  if (!c.includes('ops-keys.cjs')) {
    c = c.replace(
      /const serviceRole = await fetchServiceRole\(\);/,
      `const serviceRole = await resolveServiceKey(REF);`
    );
    // replace the whole fetchServiceRole function with a thin wrapper
    c = c.replace(
      /function fetchServiceRole\(\) \{[\s\S]*?\n\}\n/,
      `function fetchServiceRole() { return resolveServiceKey(REF).then(r => r.key); }\n`
    );
    c = c.replace(
      /const \{ createClient \} = require\('@supabase\/supabase-js'\);/,
      `const { createClient } = require('@supabase/supabase-js');\nconst { resolveServiceKey } = require(path.join(__dirname, 'ops-keys.cjs'));`
    );
    fs.writeFileSync(p, c);
    console.log('patched import-lessons-101-200.cjs');
  }
}
console.log('done');
