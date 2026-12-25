import argparse, json, os, pathlib, re, subprocess, sys, tempfile, urllib.request

def fetch(url):
    req=urllib.request.Request(url, headers={'User-Agent':'release-gate'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.status, r.headers.get('content-type',''), r.read()

def fail(msg): print('FAIL:', msg); return False
def ok(msg): print('OK:', msg); return True

def browser_check(base, expect_sw=False):
    # Real browser render check (catches white-page / JS crash / missing bundle).
    node = os.environ.get('NODE_BIN', 'node')
    # try to find playwright from known location
    explicit = os.environ.get('PLAYWRIGHT_DIR')
    if explicit:
        pw_dir = explicit
    else:
        candidates = [os.getcwd(), str(pathlib.Path(__file__).resolve().parent.parent), r'C:\Users\miste\dave-english-academy-github']
        pw_dir = os.getcwd()
        for c in candidates:
            if c and os.path.isdir(os.path.join(c, 'node_modules', 'playwright')):
                pw_dir = c; break
    js = r'''
import { createRequire } from 'module';
const require = createRequire(process.cwd() + '/package.json');
const { chromium } = require('playwright');
const base = process.argv[2];
const results = [];
async function run(name, url, vp, checks) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: vp });
  const page = await context.newPage();
  const errors = [];
  const failed = [];
  page.on('pageerror', e => errors.push(String(e).slice(0,500)));
  page.on('requestfailed', req => { const u=req.url(); if(u.includes('/assets/')||u.endsWith('.js')||u.endsWith('.css')) failed.push(req.failure()?.errorText+':'+u); });
  let gotoErr = null;
  try { await page.goto(url, { waitUntil: 'load', timeout: 30000 }); } catch(e) { gotoErr = String(e).slice(0,300); }
  await page.waitForTimeout(3500);
  const state = await page.evaluate(() => {
    const r = document.getElementById('root');
    const bodyText = (document.body?.innerText||'').trim();
    const rootText = (r?.innerText||'').trim();
    const loading = /loading/i.test(rootText) && rootText.length < 80;
    return { rootExists: !!r, rootChildren: r?.children?.length||0, rootHtmlLen: (r?.innerHTML||'').length, bodyTextLen: bodyText.length, rootTextLen: rootText.length, rootText: rootText.slice(0,200), loading };
  }).catch(e=>({evalError:String(e).slice(0,200)}));
  const extra = await checks(page, state).catch(e=>({checkError:String(e).slice(0,300)}));
  await page.screenshot({ path: process.env.SHOT_DIR ? process.env.SHOT_DIR + '/' + name + '.png' : undefined, fullPage:false }).catch(()=>{});
  await context.close();
  await browser.close();
  results.push({ name, url, gotoErr, errors: errors.slice(0,10), failed: failed.slice(0,10), state, extra });
}
const homeChecks = async (page, state) => {
  const visible = state.rootChildren > 0 && state.rootTextLen > 20 && !state.loading;
  const hasNav = await page.locator('a,button').count();
  return { visible, hasNav };
};
const loginChecks = async (page, state) => {
  const email = await page.locator('input[type="email"]').count();
  const pass = await page.locator('input[type="password"], input[type="text"]').count();
  const submit = await page.locator('button[type="submit"], button').count();
  const visible = state.rootChildren > 0 && state.rootTextLen > 10 && !state.loading;
  return { visible, email, pass, submit };
};
await run('home-desktop', base+'/', {width:1366,height:768}, homeChecks);
await run('home-mobile', base+'/', {width:390,height:844}, homeChecks);
await run('login-desktop', base+'/login', {width:1366,height:768}, loginChecks);
await run('login-mobile', base+'/login', {width:390,height:844}, loginChecks);
console.log(JSON.stringify(results));
'''
    with tempfile.TemporaryDirectory() as td:
        script = os.path.join(td, 'gate_browser.mjs')
        with open(script, 'w', encoding='utf-8') as f: f.write(js)
        env = os.environ.copy()
        env.setdefault('SHOT_DIR', td)
        try:
            r = subprocess.run([node, script, base], cwd=pw_dir, env=env, text=True, encoding='utf-8', errors='replace', capture_output=True, timeout=180)
        except Exception as e:
            return False, [f'browser check could not run: {e}']
        out = (r.stdout or '').strip()
        if r.returncode != 0 and not out:
            return False, [f'browser check process failed: {(r.stderr or "")[:400]}']
        # take last JSON line
        line = ''
        for l in out.splitlines()[::-1]:
            if l.strip().startswith('['):
                line = l.strip(); break
        if not line:
            return False, [f'browser check produced no JSON: {out[:400]} {(r.stderr or "")[:300]}']
        try:
            results = json.loads(line)
        except Exception as e:
            return False, [f'browser check JSON parse error: {e} :: {line[:300]}']
        msgs = []
        all_ok = True
        for res in results:
            name = res.get('name')
            state = res.get('state') or {}
            extra = res.get('extra') or {}
            errs = res.get('errors') or []
            failed = res.get('failed') or []
            gotoErr = res.get('gotoErr')
            def bad(m): 
                nonlocal all_ok
                all_ok = False; msgs.append(f'{name}: {m}')
            def good(m): msgs.append(f'{name}: {m}')
            if gotoErr: bad(f'navigation error {gotoErr}')
            if not state.get('rootExists'): bad('root #root missing')
            if (state.get('rootChildren') or 0) < 1: bad('root is empty (no children)')
            if (state.get('rootHtmlLen') or 0) < 20: bad('root HTML too small')
            if (state.get('rootTextLen') or 0) < 10: bad('visible text too short')
            if state.get('loading'): bad('stuck in loading state')
            if errs: bad(f'JS/page errors: {errs[0][:200]}')
            fatal_assets = [f for f in failed if '/assets/' in str(f) or str(f).endswith('.js') or str(f).endswith('.css')]
            if fatal_assets: bad(f'asset/request failures: {fatal_assets[0][:200]}')
            if name.startswith('home-'):
                if not extra.get('visible'): bad('homepage not visibly rendered')
                if (extra.get('hasNav') or 0) < 1: bad('no nav/button elements')
                if extra.get('visible') and (extra.get('hasNav') or 0) >= 1: good('homepage rendered')
            if name.startswith('login-'):
                if (extra.get('email') or 0) < 1: bad('login email input missing')
                if (extra.get('pass') or 0) < 1: bad('login password input missing')
                if (extra.get('submit') or 0) < 1: bad('login submit missing')
                if extra.get('visible') and (extra.get('email') or 0) >= 1: good('login form rendered')
        return all_ok, msgs

def extract_supabase_config(base):
    # Extract VITE_SUPABASE_URL/ANON_KEY from deployed JS bundles (no secrets printed).
    try:
        _,_,html = fetch(base + '/login')
        htmlt = html.decode('utf-8','ignore')
        assets = re.findall(r'(?:src|href)="(/assets/[^"]+\.js)"', htmlt)
    except Exception:
        assets = []
    url = None
    key = None
    for a in assets[:20]:
        try:
            _,_,b = fetch(base+a)
            js = b.decode('utf-8','ignore')
        except Exception:
            continue
        if not url:
            # look for full supabase URL
            m = re.search(r'https://([a-z0-9-]+)\.supabase\.co/?', js)
            if m:
                url = m.group(0)
        if not key:
            # publishable key
            m = re.search(r'sb_publishable_[A-Za-z0-9_-]+', js)
            if m:
                key = m.group(0)
            else:
                # secret key (must be detected and rejected)
                m = re.search(r'sb_secret_[A-Za-z0-9_-]+', js)
                if m:
                    key = m.group(0)
                else:
                    # anon JWT (public client key) - capture but never print
                    m = re.search(r'eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}', js)
                    if m:
                        key = m.group(0)
        if url and key:
            break
    return url, key

def verify_supabase_identity(base, expected_ref, expected_url=''):
    msgs = []
    ok_all = True
    def bad(m):
        nonlocal ok_all; ok_all=False; msgs.append(('FAIL', m))
    def good(m):
        msgs.append(('OK', m))
    url, key = extract_supabase_config(base)
    if not url:
        bad('supabase URL not found in deployed bundles')
        return ok_all, msgs
    # parse/validate URL
    try:
        from urllib.parse import urlparse
        pu = urlparse(url)
        host = (pu.hostname or '').lower()
        if pu.scheme != 'https':
            bad(f'supabase URL scheme is not https ({pu.scheme})')
        expected_host = f'{expected_ref}.supabase.co'.lower()
        if host == expected_host:
            good(f'supabase URL hostname matches expected ({expected_host})')
        else:
            bad(f'supabase URL hostname mismatch (expected {expected_host}, got {host})')
        if expected_url and url.rstrip('/') != expected_url.rstrip('/'):
            bad('supabase URL does not exactly match expected URL')
        # reject placeholders
        if not host or 'example' in host or 'placeholder' in host or 'your' in host:
            bad('supabase URL appears to be placeholder/invalid')
    except Exception as e:
        bad(f'supabase URL parse/validation error: {e}')

    if not key:
        bad('supabase public key not found in deployed bundles')
        return ok_all, msgs
    # key checks (never print key)
    if 'service_role' in key.lower():
        bad('service_role key detected in client bundle (FORBIDDEN)')
    if key.lower() in ('undefined','null','none',''):
        bad('supabase key is placeholder/empty')
    if key.startswith('sb_secret_'):
        bad('secret key detected in client bundle (FORBIDDEN)')
    if key.startswith('sb_publishable_'):
        good('supabase key format: publishable')
    elif key.startswith('eyJ'):
        # decode JWT payload shape only (no print)
        try:
            payload = key.split('.')[1]
            payload += '=' * (-len(payload) % 4)
            import base64
            data = json.loads(base64.urlsafe_b64decode(payload))
            role = (data.get('role') or '').lower()
            ref = (data.get('ref') or '').lower()
            if role == 'service_role':
                bad('service_role JWT detected in client bundle (FORBIDDEN)')
            elif role in ('anon','authenticated',''):
                good(f'supabase key format: JWT (role={role or "unknown"})')
            else:
                good(f'supabase key format: JWT (role present)')
            if ref and expected_ref and ref != expected_ref.lower():
                bad(f'supabase JWT ref mismatch (expected {expected_ref})')
            elif ref:
                good('supabase JWT ref matches expected project')
        except Exception:
            good('supabase key format: JWT (payload not decoded)')
    else:
        bad('supabase key has unknown/invalid format')

    # read-only connectivity check
    try:
        supabase_url = f'https://{expected_ref}.supabase.co'
        req = urllib.request.Request(supabase_url + '/auth/v1/health', headers={'apikey': key})
        with urllib.request.urlopen(req, timeout=20) as r:
            status = r.status
            body = r.read().decode('utf-8','ignore')
        if status == 200:
            good('supabase auth health reachable with configured key (read-only)')
        else:
            bad(f'supabase auth health unexpected status {status}')
    except Exception as e:
        bad(f'supabase read-only connectivity check failed: {e}')
    return ok_all, msgs

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('--url', required=True)
    ap.add_argument('--expected-commit', default='')
    ap.add_argument('--expected-env', default='')
    ap.add_argument('--expected-build-id', default='')
    ap.add_argument('--expect-self-destroying-sw', action='store_true')
    ap.add_argument('--expected-supabase-ref', default='')
    ap.add_argument('--expected-supabase-url', default='')
    ap.add_argument('--skip-browser', action='store_true', help='Skip real browser rendering check (not recommended)')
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
    # Supabase environment identity (no secret values printed)
    if args.expected_supabase_ref:
        sok, smsgs = verify_supabase_identity(base, args.expected_supabase_ref, args.expected_supabase_url)
        for kind, msg in smsgs:
            if kind == 'OK': ok(msg)
            else: passed &= fail(msg)
        if not sok:
            passed = False
    else:
        print('SKIP: supabase identity check (no --expected-supabase-ref)')

    # Browser rendering assertions (white-page / crash / missing-bundle protection)
    if args.skip_browser:
        print('SKIP: browser rendering check (--skip-browser)')
    else:
        bok, bmsgs = browser_check(base)
        for m in bmsgs:
            low = m.lower()
            is_bad = any(x in low for x in ['missing', 'empty', 'too small', 'too short', 'stuck in loading', 'js/page errors', 'asset/request failures', 'navigation error', 'not visibly', 'could not run', 'no json', 'parse error', 'process failed'])
            if is_bad:
                passed &= fail(m)
            else:
                ok(m)
        if bok:
            ok('browser rendering checks passed')
        else:
            passed = False
    print('RESULT:', 'PASS' if passed else 'FAIL')
    sys.exit(0 if passed else 1)

if __name__=='__main__': main()
