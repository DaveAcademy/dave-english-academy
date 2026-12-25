import json, threading, http.server, socketserver, subprocess, sys, os

class H(http.server.BaseHTTPRequestHandler):
    routes = {}
    def do_GET(self):
        path = self.path.split('?')[0]
        status, ctype, body = self.routes.get(path, (404,'text/plain','not found'))
        b = body.encode() if isinstance(body,str) else body
        self.send_response(status)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(len(b)))
        self.end_headers()
        self.wfile.write(b)
    def log_message(self, *a): pass

def run_gate(port, extra_args):
    url = f'http://127.0.0.1:{port}'
    cmd = [sys.executable, os.path.join(os.path.dirname(__file__), 'release-gate.py'), '--url', url] + extra_args
    r = subprocess.run(cmd, text=True, capture_output=True)
    return r.returncode, r.stdout + r.stderr

def with_server(routes, fn):
    H.routes = routes
    with socketserver.TCPServer(('127.0.0.1',0), H) as httpd:
        port = httpd.server_address[1]
        t = threading.Thread(target=httpd.handle_request)
        # serve multiple requests
        t2 = threading.Thread(target=httpd.serve_forever)
        t2.daemon=True; t2.start()
        try:
            fn(port)
        finally:
            httpd.shutdown()

def ok(name): print('PASS:', name)
def bad(name, msg): raise SystemExit(f'FAIL: {name}: {msg}')

def main():
    good_bi = json.dumps({'commitSha':'abc123','buildId':'b1','envClass':'production'})
    good_sw = 'self.unregister(); self.skipWaiting(); ACADEMY_OWNED_CACHE_CLEANUP'
    good_html = '<html><script src="/assets/app.js"></script></html>'
    base = {
        '/build-info.json': (200,'application/json', good_bi),
        '/sw.js': (200,'application/javascript', good_sw),
        '/login': (200,'text/html', good_html),
        '/assets/app.js': (200,'application/javascript', 'ok'),
    }
    def t(port, routes, args, expect_code, needle, name):
        H.routes = routes
        code,out = run_gate(port, args)
        if code != expect_code: bad(name, f'exit {code} != {expect_code}\n{out}')
        if needle.lower() not in out.lower(): bad(name, f'missing {needle}\n{out}')
        ok(name)

    with_server({}, lambda port: None)
    # need a persistent server
    H.routes = base
    with socketserver.TCPServer(('127.0.0.1',0), H) as httpd:
        port = httpd.server_address[1]
        t2 = threading.Thread(target=httpd.serve_forever); t2.daemon=True; t2.start()
        try:
            skip = ['--skip-browser']
            t(port, base, ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'] + skip, 0, 'RESULT: PASS', 'gate passes when all correct')
            t(port, {**base, '/build-info.json': (200,'application/json', json.dumps({'commitSha':'wrong','buildId':'b1','envClass':'production'}))},
              ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'] + skip, 1, 'commitSha mismatch', 'reject wrong commit')
            t(port, {**base, '/build-info.json': (200,'application/json', json.dumps({'commitSha':'abc123','buildId':'b1','envClass':'preview'}))},
              ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'] + skip, 1, 'envClass mismatch', 'reject wrong env')
            t(port, {**base, '/build-info.json': (200,'application/json', json.dumps({'commitSha':'abc123','buildId':'','envClass':'production'}))},
              ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'] + skip, 1, 'buildId missing', 'reject missing build id')
            t(port, {**base, '/build-info.json': (200,'application/json', json.dumps({'commitSha':'unknown','buildId':'b1','envClass':'production'}))},
              ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'] + skip, 1, 'commitSha unknown', 'reject commitSha unknown')
            t(port, {**base, '/sw.js': (200,'application/javascript', 'nope')},
              ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'] + skip, 1, 'sw missing unregister', 'reject bad SW')
            t(port, {**base, '/assets/app.js': (404,'text/plain','missing')},
              ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'] + skip, 1, 'missing assets', 'reject missing asset')
        finally:
            httpd.shutdown()

    # Browser rendering regression scenarios (white-page / crash / missing bundle / stuck loading).
    # These require Playwright+node; skip gracefully if unavailable.
    try:
        pw_dir = os.environ.get('PLAYWRIGHT_DIR', r'C:\Users\miste\dave-english-academy-github')
        probe = subprocess.run(['node', '-e', "import('playwright').then(()=>process.exit(0)).catch(()=>process.exit(1))"], cwd=pw_dir, capture_output=True, text=True)
        has_pw = probe.returncode == 0
    except Exception:
        has_pw = False
    if not has_pw:
        print('SKIP: browser regression scenarios (Playwright not available)')
    else:
        # A minimal SPA-like page that renders content and a login form.
        good_index = '''<!doctype html><html><head><meta charset="utf-8"><script type="module" src="/assets/app.js"></script></head><body><div id="root"></div></body></html>'''
        good_app = r"""
          const p = location.pathname;
          const root = document.getElementById('root');
          if (p.startsWith('/login')) {
            root.innerHTML = '<h1>Sign in</h1><form><input type="email" /><input type="password" /><button type="submit">Login</button></form>';
          } else {
            root.innerHTML = '<nav><a href="/">Home</a><a href="/login">Login</a></nav><main><h1>Dave English Academy</h1><p>Welcome</p></main>';
          }
        """
        def browser_routes(index_body, app_body):
            return {
                '/': (200,'text/html', index_body),
                '/login': (200,'text/html', index_body),
                '/build-info.json': (200,'application/json', good_bi),
                '/sw.js': (200,'application/javascript', good_sw),
                '/assets/app.js': (200,'application/javascript', app_body),
            }
        H.routes = {}
        with socketserver.TCPServer(('127.0.0.1',0), H) as httpd:
            port = httpd.server_address[1]
            t2 = threading.Thread(target=httpd.serve_forever); t2.daemon=True; t2.start()
            try:
                # control: good render passes
                t(port, browser_routes(good_index, good_app), ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'], 0, 'browser rendering checks passed', 'browser gate passes on rendered app')
                # white page: empty root
                t(port, browser_routes(good_index, "/* no render */"), ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'], 1, 'root is empty', 'reject white page (empty root)')
                # JS crash
                t(port, browser_routes(good_index, "throw new Error('boom');"), ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'], 1, 'JS/page errors', 'reject JS init crash')
                # missing bundle
                bad_bundle = {**browser_routes(good_index, good_app), '/assets/app.js': (404,'text/plain','missing')}
                t(port, bad_bundle, ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'], 1, 'missing assets', 'reject missing JS bundle')
                # stuck loading
                stuck = "const r=document.getElementById('root'); r.innerHTML='<div>Loading...</div>';"
                t(port, browser_routes(good_index, stuck), ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'], 1, 'stuck in loading', 'reject stuck loading screen')
                # invalid env-like runtime crash (simulated by app throwing config error)
                cfg = "throw new Error('Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.');"
                t(port, browser_routes(good_index, cfg), ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'], 1, 'JS/page errors', 'reject invalid env config crash')

                # protected route redirect/behavior: unauthenticated app redirects to /login
                protected_app = '''
                  const p = location.pathname;
                  const root = document.getElementById('root');
                  if (p.startsWith('/login')) {
                    root.innerHTML = '<h1>Sign in</h1><form><input type="email" /><input type="password" /><button type="submit">Login</button></form>';
                  } else if (p.startsWith('/dashboard')) {
                    location.replace('/login');
                  } else {
                    root.innerHTML = '<nav><a href="/">Home</a></nav><main><h1>Dave English Academy</h1><p>Welcome</p></main>';
                  }
                '''
                # gate still passes because it checks / and /login; protected-route behavior is validated separately
                t(port, browser_routes(good_index, protected_app), ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'], 0, 'browser rendering checks passed', 'gate passes with protected-route redirect app')

                # login interaction check is covered by form presence; simulate missing submit -> fails
                no_submit = "const p=location.pathname; const r=document.getElementById('root'); if(p.startsWith('/login')){r.innerHTML='<h1>Sign in</h1><form><input type=\"email\" /><input type=\"password\" /></form>';} else {r.innerHTML='<nav><a href=\"/\">Home</a></nav><main><h1>Dave English Academy</h1><p>Welcome</p></main>'; }"
                t(port, browser_routes(good_index, no_submit), ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'], 1, 'login submit missing', 'reject login missing submit control')
            finally:
                httpd.shutdown()

    # Supabase identity / env validation (HTTP-level, skip-browser)
    H.routes = base
    with socketserver.TCPServer(('127.0.0.1',0), H) as httpd:
        port = httpd.server_address[1]
        t2 = threading.Thread(target=httpd.serve_forever); t2.daemon=True; t2.start()
        try:
            good_app_url = "const u='https://usqzcsoolkbuxyiiawmx.supabase.co'; const k='sb_publishable_abcdefghijklmnopqrstuvwxyz123456';"
            placeholder_app = "const u='https://your-project.supabase.co'; const k='sb_publishable_placeholder';"
            wrong_host_app = "const u='https://houmgtsywbxtgsccrkpi.supabase.co'; const k='sb_publishable_abcdefghijklmnopqrstuvwxyz123456';"
            secret_app = "const u='https://usqzcsoolkbuxyiiawmx.supabase.co'; const k='sb_secret_abcdefghijklmnopqrstuvwxyz123456';"
            routes_ok = {**base, '/login': (200,'text/html','<html><script src="/assets/app.js"></script></html>'), '/assets/app.js': (200,'application/javascript', good_app_url)}
            routes_placeholder = {**routes_ok, '/assets/app.js': (200,'application/javascript', placeholder_app)}
            routes_wrong = {**routes_ok, '/assets/app.js': (200,'application/javascript', wrong_host_app)}
            routes_secret = {**routes_ok, '/assets/app.js': (200,'application/javascript', secret_app)}
            # exact hostname validation pass (may warn/fail on connectivity in local test; check hostname line)
            # We use a non-routable expectation? Instead test wrong host/placeholder/secret rejection deterministically.
            t(port, routes_placeholder, ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw','--skip-browser','--expected-supabase-ref','usqzcsoolkbuxyiiawmx'], 1, 'supabase URL hostname mismatch', 'reject placeholder supabase hostname')
            t(port, routes_wrong, ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw','--skip-browser','--expected-supabase-ref','usqzcsoolkbuxyiiawmx'], 1, 'supabase URL hostname mismatch', 'reject wrong/staging supabase hostname')
            t(port, routes_secret, ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw','--skip-browser','--expected-supabase-ref','usqzcsoolkbuxyiiawmx'], 1, 'secret key detected', 'reject secret key in client bundle')
        finally:
            httpd.shutdown()

    # Browser execution failures must fail gate
    H.routes = base
    with socketserver.TCPServer(('127.0.0.1',0), H) as httpd:
        port = httpd.server_address[1]
        t2 = threading.Thread(target=httpd.serve_forever); t2.daemon=True; t2.start()
        try:
            # missing Playwright / bad node
            env_bad = os.environ.copy(); env_bad['NODE_BIN'] = 'node-does-not-exist-xyz'
            url = f'http://127.0.0.1:{port}'
            cmd = [sys.executable, os.path.join(os.path.dirname(__file__), 'release-gate.py'), '--url', url, '--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw']
            r = subprocess.run(cmd, text=True, capture_output=True, env=env_bad)
            if r.returncode == 0: bad('missing playwright/node must fail gate', r.stdout+r.stderr)
            if 'browser' not in (r.stdout+r.stderr).lower(): bad('missing playwright/node must fail gate', 'missing browser failure message')
            ok('missing playwright/node causes gate failure')

            # browser execution failure / bad playwright dir (no playwright module)
            env_bad2 = os.environ.copy(); env_bad2['PLAYWRIGHT_DIR'] = os.path.dirname(__file__)
            r = subprocess.run(cmd, text=True, capture_output=True, env=env_bad2)
            if r.returncode == 0: bad('browser execution failure must fail gate', r.stdout+r.stderr)
            if 'browser' not in (r.stdout+r.stderr).lower(): bad('browser execution failure must fail gate', 'missing browser failure message')
            ok('browser execution failure causes gate failure')
        finally:
            httpd.shutdown()
    print('ALL GATE TESTS PASSED')

if __name__=='__main__': main()
