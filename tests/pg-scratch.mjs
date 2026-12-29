// Shared throwaway-PostgreSQL harness for SQL regression suites (B0 auth,
// B1 student privacy). Boots a real local PostgreSQL cluster with random
// port + trust auth, hands the test a psql runner, tears everything down.
// Skips cleanly (returns false from havePgBinaries) when PostgreSQL is not
// installed, so CI without the binaries still passes.
//
// Windows note: pg_ctl must be spawned with stdio 'ignore' — the detached
// postgres grandchild inherits pg_ctl's pipe handles otherwise, and
// spawnSync then waits forever for pipe EOF after pg_ctl exits.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomInt } from 'node:crypto';

export function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', windowsHide: true, ...opts });
  if (r.error && r.error.code === 'ENOENT') return null;
  return r;
}

export function havePgBinaries() {
  return ['initdb', 'pg_ctl', 'psql'].every((cmd) => {
    const r = run(cmd, ['--version']);
    return r !== null && r.status === 0;
  });
}

// Shared SQL assertion helpers: apply once per scratch database, after the
// migrations. tests_assert labels appear as "ok - <label>" notices; tests_
// expect_error runs a statement and requires it to fail with a matching
// message; tests_set_claims simulates the JWT context PostgREST would set.
export const SQL_ASSERT_HELPERS = `
create or replace function tests_assert(cond boolean, label text) returns void
language plpgsql as $fn$
begin
  if not cond then
    raise exception 'FAIL: %', label;
  end if;
  raise notice 'ok - %', label;
end;
$fn$;

create or replace function tests_set_claims(p_claims text) returns void
language sql as $fn$
  select set_config('request.jwt.claims', p_claims, false);
$fn$;

create or replace function tests_expect_error(p_sql text, p_match text, p_label text) returns void
language plpgsql as $fn$
begin
  execute p_sql;
  raise exception 'FAIL: % (no error raised)', p_label;
exception
  when others then
    if p_match is null or sqlerrm ilike '%' || p_match || '%' then
      raise notice 'ok - %', p_label;
    else
      raise exception 'FAIL: % (wrong error: %)', p_label, sqlerrm;
    end if;
end;
$fn$;
`;

// fn receives { psqlFile } — call psqlFile(sqlText, label) to execute a SQL
// string with ON_ERROR_STOP; resolves with combined output, rejects with it
// on failure. Returns fn's return value; always stops the cluster + cleans up.
export async function withScratchPg(fn) {
  const workDir = mkdtempSync(join(tmpdir(), 'b-pg-'));
  const dataDir = join(workDir, 'data');
  const port = randomInt(21000, 39999);
  let started = false;

  const psql = (args) => {
    const r = run('psql', ['-h', '127.0.0.1', '-p', String(port), '-U', 'postgres', '-v', 'ON_ERROR_STOP=1', ...args]);
    if (r === null) throw new Error('psql did not run');
    return r;
  };
  const psqlFile = (sqlText, label) => {
    const file = join(workDir, `q-${psqlFileSeq++}-${label.replace(/[^a-z0-9_-]+/gi, '_')}.sql`);
    writeFileSync(file, sqlText);
    const r = psql(['-f', file]);
    const out = (r.stdout || '') + (r.stderr || '');
    if (r.status !== 0) throw new Error(`${label} failed:\n${out}`);
    return out;
  };
  let psqlFileSeq = 0;

  try {
    let r = run('initdb', ['-D', dataDir, '-A', 'trust', '-U', 'postgres', '-E', 'UTF8', '--no-locale']);
    if (r.status !== 0) throw new Error(`initdb failed:\n${r.stdout}\n${r.stderr}`);

    writeFileSync(join(dataDir, 'postgresql.conf'),
      `\nport = ${port}\nlisten_addresses = '127.0.0.1'\n`, { flag: 'a' });

    r = run('pg_ctl', ['-D', dataDir, '-l', join(workDir, 'pg.log'), '-w', 'start'], { stdio: 'ignore' });
    if (r.status !== 0) throw new Error(`pg_ctl start failed:\n${r.stdout}\n${r.stderr}`);
    started = true;

    r = psql(['-d', 'postgres', '-c', 'create database scratch']);
    if (r.status !== 0) throw new Error(`createdb failed:\n${r.stdout}\n${r.stderr}`);

    const psqlDb = (args) => psql(['-d', 'scratch', ...args]);
    const psqlDbFile = (sqlText, label) => {
      const file = join(workDir, `q-${psqlFileSeq++}-${label.replace(/[^a-z0-9_-]+/gi, '_')}.sql`);
      writeFileSync(file, sqlText);
      const r = psqlDb(['-f', file]);
      const out = (r.stdout || '') + (r.stderr || '');
      if (r.status !== 0) throw new Error(`${label} failed:\n${out}`);
      return out;
    };

    return await fn({ port, psqlDbFile });
  } finally {
    if (started) run('pg_ctl', ['-D', dataDir, '-m', 'fast', 'stop'], { stdio: 'ignore' });
    rmSync(workDir, { recursive: true, force: true, maxRetries: 5 });
  }
}
