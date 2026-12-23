import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repo = path.resolve(__dirname, '..');
const rpcPath = path.join(repo, 'supabase', 'migrations', '20261126000100_reading_rpcs.sql');

test('reading_norm_answer has no malformed nested lower(regexp_replace(translate...)) form', () => {
  const sql = fs.readFileSync(rpcPath, 'utf8');
  assert.match(sql, /create or replace function public\.reading_norm_answer/);
  assert.doesNotMatch(sql, /lower\(regexp_replace\(\s*translate\(/s, 'malformed nesting that caused PG17 syntax error near ";"');
  assert.match(sql, /lower\(\s*translate\(/s, 'expected fixed normalization structure');
});
