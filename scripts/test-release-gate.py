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
            t(port, base, ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'], 0, 'RESULT: PASS', 'gate passes when all correct')
            t(port, {**base, '/build-info.json': (200,'application/json', json.dumps({'commitSha':'wrong','buildId':'b1','envClass':'production'}))},
              ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'], 1, 'commitSha mismatch', 'reject wrong commit')
            t(port, {**base, '/build-info.json': (200,'application/json', json.dumps({'commitSha':'abc123','buildId':'b1','envClass':'preview'}))},
              ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'], 1, 'envClass mismatch', 'reject wrong env')
            t(port, {**base, '/build-info.json': (200,'application/json', json.dumps({'commitSha':'abc123','buildId':'','envClass':'production'}))},
              ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'], 1, 'buildId missing', 'reject missing build id')
            t(port, {**base, '/sw.js': (200,'application/javascript', 'nope')},
              ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'], 1, 'sw missing unregister', 'reject bad SW')
            t(port, {**base, '/assets/app.js': (404,'text/plain','missing')},
              ['--expected-commit','abc123','--expected-env','production','--expect-self-destroying-sw'], 1, 'missing assets', 'reject missing asset')
        finally:
            httpd.shutdown()
    print('ALL GATE TESTS PASSED')

if __name__=='__main__': main()
