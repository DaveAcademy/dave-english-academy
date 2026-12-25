import json, os, shutil, subprocess, sys, tempfile, stat
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / 'scripts' / 'deploy-production.sh'
BASH = r'C:\Program Files\Git\bin\bash.exe'

def run(cmd, cwd=None, env=None, check=True):
    r = subprocess.run(cmd, cwd=cwd, env=env, text=True, capture_output=True)
    if check and r.returncode != 0:
        raise AssertionError(f"cmd failed: {cmd}\nstdout:\n{r.stdout}\nstderr:\n{r.stderr}")
    return r

def write_exe(path: Path, content: str):
    path.write_text(content, encoding='utf-8', newline='\n')
    try:
        path.chmod(path.stat().st_mode | stat.S_IEXEC)
    except Exception:
        pass

def make_fake_vercel(bin_dir: Path, *, project_id, project_name, prod_id='dpl_prod123', prod_commit='aaa111', prod_target='production', api_json=None):
    api_obj = api_json or {
        'id': prod_id, 'url': 'dave-english-academy-abc.vercel.app', 'target': prod_target,
        'meta': {'gitCommitSha': prod_commit}
    }
    data = json.dumps(api_obj)
    v = bin_dir / 'vercel'
    write_exe(v, f"""#!/usr/bin/env bash
set -euo pipefail
cmd="${{1:-}}"; shift || true
if [[ "$cmd" == "inspect" ]]; then
  echo "  id\t\t{prod_id}"
  echo "  name\tdave-english-academy"
  echo "  target\t{prod_target}"
  exit 0
fi
if [[ "$cmd" == "api" ]]; then
  cat <<'JSON'
{data}
JSON
  exit 0
fi
if [[ "$cmd" == "pull" ]]; then
  mkdir -p .vercel
  cat > .vercel/.env.production.local <<'ENV'
VITE_SUPABASE_URL=https://usqzcsoolkbuxyiiawmx.supabase.co
VITE_SUPABASE_ANON_KEY=test-anon-key-long-enough-1234567890
ENV
  echo "pulled"
  exit 0
fi
if [[ "$cmd" == "build" ]]; then
  mkdir -p .vercel/output/static
  echo "https://usqzcsoolkbuxyiiawmx.supabase.co" > .vercel/output/static/index.html
  echo "built"
  exit 0
fi
if [[ "$cmd" == "deploy" ]]; then
  echo "https://dave-english-academy-preview.vercel.app"
  exit 0
fi
if [[ "$cmd" == "promote" ]]; then
  echo "promoted"
  exit 0
fi
echo "unknown vercel cmd: $cmd" >&2; exit 1
""")
    (bin_dir / 'vercel.cmd').write_text(f'@echo off\r\n"{BASH}" "%~dp0vercel" %*\r\n', encoding='utf-8')

def setup_repo(tmp: Path, *, dirty=False, project_id='prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY', project_name='dave-english-academy'):
    origin = tmp / 'origin.git'
    run(['git', 'init', '--bare', str(origin)])
    work = tmp / 'work'
    run(['git', 'clone', str(origin), str(work)])
    run(['git', 'config', 'user.email', 'test@test.com'], cwd=work)
    run(['git', 'config', 'user.name', 'Test'], cwd=work)
    (work / 'README.md').write_text('base\n', encoding='utf-8')
    scripts = work / 'scripts'
    scripts.mkdir(parents=True, exist_ok=True)
    shutil.copy2(SCRIPT, scripts / 'deploy-production.sh')
    shutil.copy2(ROOT / 'scripts' / 'release-gate.py', scripts / 'release-gate.py')
    (work / '.vercel').mkdir(exist_ok=True)
    (work / '.vercel' / 'project.json').write_text(json.dumps({'projectId': project_id, 'orgId': 'team_x', 'projectName': project_name}), encoding='utf-8')
    run(['git', 'add', '.'], cwd=work)
    run(['git', 'commit', '-m', 'base'], cwd=work)
    run(['git', 'push', '-u', 'origin', 'HEAD:main'], cwd=work)
    base = run(['git', 'rev-parse', 'HEAD'], cwd=work).stdout.strip()
    (work / 'feature.txt').write_text('ok\n', encoding='utf-8')
    run(['git', 'add', '.'], cwd=work)
    run(['git', 'commit', '-m', 'candidate'], cwd=work)
    candidate = run(['git', 'rev-parse', 'HEAD'], cwd=work).stdout.strip()
    run(['git', 'push', 'origin', 'HEAD:feature'], cwd=work)
    return work, base, candidate

def run_script(work, args, env_extra=None, deploy_worktree=None):
    env = os.environ.copy()
    if env_extra:
        env.update(env_extra)
    if deploy_worktree:
        env['DEPLOY_WORKTREE'] = str(deploy_worktree).replace('\\','/')
    else:
        env.setdefault('DEPLOY_WORKTREE', str(Path(work).parent / 'deploy-wt').replace('\\','/'))
    cmd = [BASH, str(work / 'scripts' / 'deploy-production.sh')] + args
    return subprocess.run(cmd, cwd=work, env=env, text=True, capture_output=True)

def assert_fail(res, needle, name):
    if res.returncode == 0:
        raise AssertionError(f"{name}: expected failure but exited 0\n{res.stdout}\n{res.stderr}")
    hay = res.stdout + "\n" + res.stderr
    if needle.lower() not in hay.lower():
        raise AssertionError(f"{name}: expected '{needle}' in output\n{hay}")
    print(f"PASS: {name}")

def assert_ok(res, name):
    if res.returncode != 0:
        raise AssertionError(f"{name}: expected success\nstdout:\n{res.stdout}\nstderr:\n{res.stderr}")
    print(f"PASS: {name}")

def main():
    tmp = Path(tempfile.mkdtemp(prefix='deploy-test-'))
    try:
        work, base, cand = setup_repo(tmp)
        bin_dir = tmp / 'bin'; bin_dir.mkdir()
        make_fake_vercel(bin_dir, project_id='prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY', project_name='dave-english-academy', prod_commit=base)
        env = {'PATH': str(bin_dir) + os.pathsep + os.environ.get('PATH','')}

        res = run_script(work, [], env)
        assert_fail(res, '--candidate', 'reject missing candidate')

        (work / 'dirty.txt').write_text('x', encoding='utf-8')
        res = run_script(work, ['--candidate', cand, '--dry-run'], env)
        assert_fail(res, 'dirty', 'reject dirty source repo')
        (work / 'dirty.txt').unlink()

        (work / 'local.txt').write_text('x', encoding='utf-8')
        run(['git', 'add', '.'], cwd=work)
        run(['git', 'commit', '-m', 'local only'], cwd=work)
        local_only = run(['git', 'rev-parse', 'HEAD'], cwd=work).stdout.strip()
        res = run_script(work, ['--candidate', local_only, '--dry-run'], env)
        assert_fail(res, 'not reachable from any origin', 'reject unpushed candidate')
        run(['git', 'reset', '--hard', 'origin/feature'], cwd=work)
        run(['git', 'clean', '-fd'], cwd=work)

        bin2 = tmp / 'bin2'; bin2.mkdir()
        make_fake_vercel(bin2, project_id='prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY', project_name='dave-english-academy', prod_commit='deadbeefdeadbeefdeadbeefdeadbeefdeadbeef')
        env2 = {'PATH': str(bin2) + os.pathsep + os.environ.get('PATH','')}
        res = run_script(work, ['--candidate', cand, '--dry-run'], env2)
        assert_fail(res, 'does NOT descend', 'reject non-ancestry candidate')

        # missing rollback target (inspect returns no deployment id and api returns no id)
        bin_nr = tmp / 'bin_nr'; bin_nr.mkdir()
        v = bin_nr / 'vercel'
        write_exe(v, """#!/usr/bin/env bash
set -euo pipefail
cmd="${1:-}"; shift || true
if [[ "$cmd" == "inspect" ]]; then echo "  name\tdave-english-academy"; exit 0; fi
if [[ "$cmd" == "api" ]]; then echo '{}'; exit 0; fi
exit 0
""")
        (bin_nr / 'vercel.cmd').write_text(f'@echo off\r\n"{BASH}" "%~dp0vercel" %*\r\n', encoding='utf-8')
        res = run_script(work, ['--candidate', cand, '--dry-run'], {'PATH': str(bin_nr) + os.pathsep + os.environ.get('PATH','')})
        assert_fail(res, 'Could not determine current production deployment id', 'reject missing rollback target')

        # wrong project: must be committed (dirty is checked earlier)
        work2, base2, cand2 = setup_repo(tmp / 'w2', project_id='prj_wrong', project_name='dave-english-academy')
        res = run_script(work2, ['--candidate', cand2, '--dry-run'], {'PATH': str(bin_dir) + os.pathsep + os.environ.get('PATH','')})
        assert_fail(res, 'projectId mismatch', 'reject wrong project id')

        # staging ref in pulled env -> must fail
        bin_staging = tmp / 'bin_staging'; bin_staging.mkdir()
        make_fake_vercel(bin_staging, project_id='prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY', project_name='dave-english-academy', prod_commit=base)
        v = bin_staging / 'vercel'
        txt = v.read_text(encoding='utf-8').replace(
            "VITE_SUPABASE_URL=https://usqzcsoolkbuxyiiawmx.supabase.co",
            "VITE_SUPABASE_URL=https://houmgtsywbxtgsccrkpi.supabase.co")
        v.write_text(txt, encoding='utf-8')
        res = run_script(work, ['--candidate', cand, '--dry-run'], {'PATH': str(bin_staging) + os.pathsep + os.environ.get('PATH','')})
        assert_fail(res, 'Staging Supabase ref', 'reject staging supabase ref in production env')

        # missing/redacted supabase env vars in pulled env -> warn and proceed to cloud build (gate/bundle verify actual env)
        bin_noprod = tmp / 'bin_noprod'; bin_noprod.mkdir()
        make_fake_vercel(bin_noprod, project_id='prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY', project_name='dave-english-academy', prod_commit=base)
        v = bin_noprod / 'vercel'
        txt = v.read_text(encoding='utf-8')
        txt = txt.replace("VITE_SUPABASE_URL=https://usqzcsoolkbuxyiiawmx.supabase.co\n", "")
        txt = txt.replace("VITE_SUPABASE_ANON_KEY=test-anon-key-long-enough-1234567890\n", "")
        v.write_text(txt, encoding='utf-8')
        res = run_script(work, ['--candidate', cand, '--dry-run'], {'PATH': str(bin_noprod) + os.pathsep + os.environ.get('PATH','')})
        assert_ok(res, 'missing/redacted env vars warn but dry-run proceeds to cloud build')
        hay = res.stdout + res.stderr
        if 'cloud build' not in hay.lower():
            raise AssertionError('expected cloud-build warning in output')
        print('PASS: missing/redacted pulled env warns and proceeds to cloud build')

        # invalid/redacted supabase URL in pulled env -> must warn and proceed to cloud build (not local prebuild)
        bin_badurl = tmp / 'bin_badurl'; bin_badurl.mkdir()
        make_fake_vercel(bin_badurl, project_id='prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY', project_name='dave-english-academy', prod_commit=base)
        v = bin_badurl / 'vercel'
        txt = v.read_text(encoding='utf-8').replace(
            "VITE_SUPABASE_URL=https://usqzcsoolkbuxyiiawmx.supabase.co",
            "VITE_SUPABASE_URL=not-a-url")
        v.write_text(txt, encoding='utf-8')
        res = run_script(work, ['--candidate', cand, '--dry-run'], {'PATH': str(bin_badurl) + os.pathsep + os.environ.get('PATH','')})
        assert_ok(res, 'redacted/invalid pulled env warns but dry-run proceeds to cloud build')
        hay = res.stdout + res.stderr
        if 'cloud build' not in hay.lower():
            raise AssertionError('expected cloud-build warning/path in output')
        print('PASS: redacted/invalid pulled env warns and proceeds to cloud build (no local prebuild)')

        res = run_script(work, ['--candidate', cand, '--dry-run'], env)
        assert_ok(res, 'dry-run success with valid candidate')
        hay = res.stdout + res.stderr
        for needle in ['DRY RUN COMPLETE', 'candidate SHA:', 'rollback target deployment:']:
            if needle.lower() not in hay.lower():
                raise AssertionError(f"dry-run output missing '{needle}'\n{hay}")
        print('PASS: dry-run output contains expected markers')
        print('\nALL TESTS PASSED')
        return 0
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

if __name__ == '__main__':
    sys.exit(main())
