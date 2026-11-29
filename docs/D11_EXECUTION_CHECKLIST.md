# D11 Execution Checklist — Database phase (Reading migrations)
# Operator: OpenCode in the owner's authorized local environment. Any FAIL = automatic halt.
# Prerequisite: owner has marked D1-D10 AND D11 in docs/READING_PRODUCTION_DEPLOYMENT_OWNER_APPROVAL.md.
# Run in repo: C:\Users\miste\dave-english-academy-github  |  Window: 22:00-23:00 +05 2026-11-22

## P0 Identity + connectivity (read-only)
[ ] supabase/.temp/project-ref == usqzcsoolkbuxyiiawmx
[ ] supabase db query --linked -o json "select current_database(), current_user, version()"
    EXPECT: postgres / postgres / PostgreSQL 17.6.x

## P1 Fresh restore point (MANDATORY before any SQL)
[ ] supabase db dump --linked -f restorepoint_schema_<ts>.sql
[ ] supabase db dump --linked --data-only -f restorepoint_data_<ts>.sql
[ ] schema file SHA-256 == 077daf9416b581bcdfc8b72a45a78b14aeb987470edf9cf48e51262da682d351
    HALT IF: empty file, dump error, or hash differs (investigate drift before proceeding)

## P2 Ledger + invariants (read-only)
[ ] select count(*) from supabase_migrations.schema_migrations -> 339
[ ] select max(version) from supabase_migrations.schema_migrations -> 20261121000200
[ ] public policies = 246 | homework policies = 35 | reading policies = 0
[ ] homework rows: homework / homework_status / homework_questions / homework_stages recorded as baseline
    (2026-11-22 reference: 98 / 2 / 2095 / 378)

## P3 Pending tripwire (read-only)
[ ] supabase migration list --linked
    EXPECT local-only: 5 Reading (20261126*) + the 20 known unledgered versions, nothing else
    HALT IF: any unknown version

## P4 Hash gate
[ ] Get-FileHash the 5 files -> exactly the approved hashes (D3)
    HALT IF: any mismatch

## P5 Non-execution acknowledgment
[ ] log: "Only the 5 allowlisted files execute. The 20 unledgered migrations will NOT execute. No CLI push."

## A1..A5 Apply (per migration, in order) — wrapped temp copy (begin;/commit;), then:
[ ] supabase db query --linked -f <wrapped>            EXPECT exit 0 (any error = rollback + HALT)
[ ] verify objects (M1: 5 tables, public policies 257; M2: 14 functions, anon/finalize execute=false;
    M3-M5: exercises=60, questions=580, vocab=360)
[ ] ledger record: supabase db query --linked -f owner-approval-package/ledger_sql/ledger_insert_<version>.sql
[ ] byte-compare returned recorded_text vs migration file  HALT IF: any byte differs
    LEDGER-BEHIND RULE: SQL committed but ledger INSERT failed -> NEVER re-run the migration;
    verify committed state read-only, backfill from A1 archive, byte-compare, resume at NEXT migration
[ ] homework spot check (after M1 and after M5): counts == P2 baseline  HALT IF: any difference

## V1 Post-verification (read-only)
[ ] ledger rows = 344; five new rows' recorded text byte-matches
[ ] reading tables=5, policies=11, functions=14, exercises=60, questions=580, vocab=360
[ ] public policies = 246+11 = 257; homework policies = 35
[ ] has_function_privilege('anon','public.get_reading_library()','EXECUTE') = false
[ ] has_function_privilege('authenticated','public.finalize_reading_attempt(bigint)','EXECUTE') = false

## ROLLBACK (only if owner directs; forward recovery is preferred)
- Transaction failures: already rolled back automatically; retry same file after fix
- Ledger-behind: backfill from A1 archive; resume NEXT migration
- Drop-rollback (destroys Reading student data; never automatic): requires fresh export taken in P1
  AND explicit owner acceptance at that moment
