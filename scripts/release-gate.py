import argparse, json, os, re, subprocess, sys, urllib.request
from pathlib import Path

def fetch(url):
    req=urllib.request.Request(url, headers={'User-Agent':'release-gate'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.status, r.headers.get('content-type',''), r.read()

def fail(msg): print('FAIL:', msg); return False
def ok(msg): print('OK:', msg); return True

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('--url', required=True)
    ap.add_argument('--expected-commit', default='')
    ap.add_argument('--expected-env', default='')
    ap.add_argument('--expected-build-id', default='')
    ap.add_argument('--expected-supabase-ref', default='')
    ap.add_argument('--forbidden-supabase-ref', default='')
    ap.add_argument('--source-dir', default='.')
    args=ap.parse_args()
    passed=True
    # build-info
    try:
        status, ct, body = fetch(args.url.rstrip('/') + '/build-info.json?ts=gate')
        text=body.decode('utf-8','ignore')
    except Exception as e:
        print('FAIL: build-info fetch error', e); sys.exit(2)
    if status!=200: passed &= fail(f'build-info status {status}')
    else: passed &= ok('build-info status 200')
    lowct=(ct or '').lower()
    if 'json' not in lowct: passed &= fail(f'build-info content-type {ct}')
    else: passed &= ok('build-info content-type json')
    try:
        bi=json.loads(text)
    except Exception as e:
        print('FAIL: build-info invalid json', e); sys.exit(2)
    commit=(bi.get('commitSha') or '').strip()
    build_id=(bi.get('buildId') or '').strip()
    env=(bi.get('envClass') or '').strip()
    if not commit: passed &= fail('commitSha missing')
    elif commit.lower()=='unknown': passed &= fail('commitSha unknown')
    else: passed &= ok(f'commitSha present {commit[:12]}')
    if args.expected_commit:
        if commit==args.expected_commit: passed &= ok('commitSha matches expected')
        else: passed &= fail(f'commitSha mismatch expected={args.expected_commit[:12]} actual={commit[:12]}')
    if not build_id: passed &= fail('buildId missing')
    else: passed &= ok(f'buildId present {build_id[:16]}')
    if args.expected_build_id:
        if build_id==args.expected_build_id: passed &= ok('buildId matches expected')
        else: passed &= fail(f'buildId mismatch expected={args.expected_build_id} actual={build_id}')
    if not env: passed &= fail('envClass missing')
    else: passed &= ok(f'envClass {env}')
    if args.expected_env:
        if env==args.expected_env: passed &= ok('envClass matches expected')
        else: passed &= fail(f'envClass mismatch expected={args.expected_env} actual={env}')
    # supabase ref check in served JS bundle
    try:
        status,ct,html = fetch(args.url.rstrip('/') + '/login')
        htmlt=html.decode('utf-8','ignore')
        m=re.search(r'src="(/assets/index-[^"]+\.js)"', htmlt)
        js_text=''
        if m:
            _,_,jsb = fetch(args.url.rstrip('/') + m.group(1))
            js_text=jsb.decode('utf-8','ignore')
        if args.expected_supabase_ref:
            passed &= ok('expected supabase ref present') if args.expected_supabase_ref in js_text else fail('expected supabase ref missing')
        if args.forbidden_supabase_ref:
            passed &= fail('forbidden supabase ref present') if args.forbidden_supabase_ref in js_text else ok('forbidden supabase ref absent')
    except Exception as e:
        passed &= fail(f'asset/ref check error {e}')
    # precache integrity
    try:
        _,_,swb = fetch(args.url.rstrip('/') + '/sw.js')
        sw=swb.decode('utf-8','ignore')
        urls=re.findall(r'url:"([^"]+)"', sw)
        missing=[]
        for u in urls:
            try:
                s,_,_ = fetch(args.url.rstrip('/') + '/' + u.lstrip('/'))
                if s>=400: missing.append(u)
            except Exception:
                missing.append(u)
        if missing: passed &= fail(f'precache missing {len(missing)} (first {missing[0]})')
        else: passed &= ok(f'precache assets present ({len(urls)})')
    except Exception as e:
        passed &= fail(f'sw/precache check error {e}')
    print('RESULT:', 'PASS' if passed else 'FAIL')
    sys.exit(0 if passed else 1)

if __name__=='__main__': main()
