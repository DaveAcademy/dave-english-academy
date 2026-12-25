#!/usr/bin/env python3
"""Deterministic privilege regression check (Phase 1).
Run against a Supabase project ref via Management API token (read-only DB query).
Fails if anon/public regain dangerous grants beyond explicit allowlist.
Usage: python scripts/check-db-privileges.py --ref <project_ref>
"""
import argparse, json, os, urllib.request, sys

ALLOW_ANON_EXEC = {"is_setup_complete"}
ALLOW_ANON_TABLE_SELECT = {"app_settings"}

def q(ref, token, sql):
    req = urllib.request.Request(f'https://api.supabase.com/v1/projects/{ref}/database/query',
        data=json.dumps({'query': sql}).encode(),
        headers={'Authorization': f'Bearer {token}', 'Content-Type':'application/json'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--ref', required=True)
    args = ap.parse_args()
    token = open(os.path.expanduser(r'~/.supabase/access-token')).read().strip()
    bad = []
    rows = q(args.ref, token, """
      select g.routine_name
      from information_schema.role_routine_grants g
      join pg_proc p on p.proname=g.routine_name
      join pg_namespace n on n.oid=p.pronamespace and n.nspname=g.routine_schema
      left join pg_depend d on d.objid=p.oid and d.deptype='e'
      where g.routine_schema='public' and g.grantee='anon' and d.objid is null
      group by g.routine_name order by 1;""")
    for r in rows:
        if r['routine_name'] not in ALLOW_ANON_EXEC:
            bad.append(f"anon execute on non-extension function: {r['routine_name']}")
    rows = q(args.ref, token, """
      select g.routine_name
      from information_schema.role_routine_grants g
      join pg_proc p on p.proname=g.routine_name
      join pg_namespace n on n.oid=p.pronamespace and n.nspname=g.routine_schema
      left join pg_depend d on d.objid=p.oid and d.deptype='e'
      where g.routine_schema='public' and g.grantee='PUBLIC' and d.objid is null
      group by g.routine_name order by 1;""")
    for r in rows:
        bad.append(f"PUBLIC execute on non-extension function: {r['routine_name']}")
    rows = q(args.ref, token, """
      select table_name, privilege_type from information_schema.role_table_grants
      where grantee='anon' and table_schema='public'
        and privilege_type in ('INSERT','UPDATE','DELETE','TRUNCATE','TRIGGER','REFERENCES')
      order by table_name, privilege_type;""")
    for r in rows:
        bad.append(f"anon {r['privilege_type']} on table: {r['table_name']}")
    rows = q(args.ref, token, """
      select table_name from information_schema.role_table_grants
      where grantee='anon' and table_schema='public' and privilege_type='SELECT'
      group by table_name order by 1;""")
    for r in rows:
        if r['table_name'] not in ALLOW_ANON_TABLE_SELECT:
            bad.append(f"anon SELECT on non-allowlisted table: {r['table_name']}")
    rows = q(args.ref, token, """
      select object_name, privilege_type from information_schema.role_usage_grants
      where grantee='anon' and object_schema='public' and object_type='SEQUENCE';""")
    for r in rows:
        bad.append(f"anon sequence privilege: {r['object_name']} {r['privilege_type']}")
    rows = q(args.ref, token, """
      select 1 from information_schema.role_routine_grants
      where routine_schema='public' and grantee='anon' and routine_name='homework_orphan_counts';""")
    if rows:
        bad.append('anon can execute homework_orphan_counts')
    if bad:
        print('FAIL: privilege regression detected')
        for b in bad: print(' -', b)
        sys.exit(1)
    print('PASS: privilege invariants hold (allowlist: anon exec={%s}, anon select={%s})' % (
        ','.join(sorted(ALLOW_ANON_EXEC)), ','.join(sorted(ALLOW_ANON_TABLE_SELECT))))

if __name__ == '__main__':
    main()
