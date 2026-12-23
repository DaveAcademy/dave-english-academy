import argparse, json, re, sys, urllib.request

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
    ap.add_argument('--expect-self-destroying-sw', action='store_true')
    args=ap.parse_args()
    passed=True
    base=args.url.rstrip('/')
    # build-info
    try:
        status, ct, body = fetch(base + '/build-info.json?ts=gate')
        text=body.decode('utf-8','ignore')
    except Exception as e:
        print('FAIL: build-info fetch error', e); sys.exit(2)
    passed &= ok('build-info status 200') if status==200 else fail(f'build-info status {status}')
    lowct=(ct or '').lower()
    passed &= ok('build-info content-type json') if 'json' in lowct else fail(f'build-info content-type {ct}')
    try:
        bi=json.loads(text)
    except Exception as e:
        print('FAIL: build-info invalid json', e); sys.exit(2)
    commit=(bi.get('commitSha') or '').strip(); build_id=(bi.get('buildId') or '').strip(); env=(bi.get('envClass') or '').strip()
    if not commit: passed &= fail('commitSha missing')
    elif commit.lower()=='unknown': passed &= fail('commitSha unknown')
    else: passed &= ok(f'commitSha present {commit[:12]}')
    if args.expected_commit:
        passed &= ok('commitSha matches expected') if commit==args.expected_commit else fail(f'commitSha mismatch expected={args.expected_commit[:12]} actual={commit[:12]}')
    if not build_id: passed &= fail('buildId missing')
    else: passed &= ok(f'buildId present {build_id[:16]}')
    if args.expected_build_id:
        passed &= ok('buildId matches expected') if build_id==args.expected_build_id else fail(f'buildId mismatch expected={args.expected_build_id} actual={build_id}')
    if not env: passed &= fail('envClass missing')
    else: passed &= ok(f'envClass {env}')
    if args.expected_env:
        passed &= ok('envClass matches expected') if env==args.expected_env else fail(f'envClass mismatch expected={args.expected_env} actual={env}')
    # SW / architecture
    try:
        s,_,swb = fetch(base + '/sw.js')
        sw=swb.decode('utf-8','ignore')
        if args.expect_self_destroying_sw:
            passed &= ok('sw.js 200') if s==200 else fail(f'sw.js status {s}')
            passed &= ok('sw self-destroying (unregister)') if 'unregister' in sw else fail('sw missing unregister')
            passed &= ok('sw has skipWaiting') if 'skipWaiting' in sw else fail('sw missing skipWaiting')
            passed &= fail('sw contains precacheAndRoute') if 'precacheAndRoute' in sw else ok('sw has no precacheAndRoute')
            passed &= ok('sw cache cleanup restricted') if 'ACADEMY_OWNED_CACHE_CLEANUP' in sw else fail('sw missing academy-owned cache cleanup marker')
        else:
            passed &= ok('sw.js reachable')
    except Exception as e:
        passed &= fail(f'sw check error {e}')
    # asset integrity
    try:
        _,_,html = fetch(base + '/login')
        htmlt=html.decode('utf-8','ignore')
        assets=re.findall(r'(?:src|href)="(/assets/[^"]+)"', htmlt)
        missing=[]
        for a in assets[:30]:
            try:
                st,_,_ = fetch(base+a)
                if st>=400: missing.append(a)
            except Exception:
                missing.append(a)
        if not assets: passed &= fail('no /assets refs found in html')
        elif missing: passed &= fail(f'missing assets {missing[:2]}')
        else: passed &= ok(f'assets reachable ({len(assets)} refs)')
    except Exception as e:
        passed &= fail(f'asset check error {e}')
    print('RESULT:', 'PASS' if passed else 'FAIL')
    sys.exit(0 if passed else 1)

if __name__=='__main__': main()
