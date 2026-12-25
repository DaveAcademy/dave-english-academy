# Production Deployment (Dave English Academy)

## Authoritative procedure (2026-12-25)

This document is the single authoritative deployment procedure. Do not use any other ad-hoc deploy flow.

### Production baseline (verify before every release)
- Production alias: `https://dave-english-academy.vercel.app`
- Vercel project: `dave-english-academy` (`prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY`, team `student-management-system2`)
- Production Supabase: `usqzcsoolkbuxyiiawmx`
- Staging Supabase (must never be deployed to prod): `houmgtsywbxtgsccrkpi`

Verify live production before any release:
```bash
vercel inspect dave-english-academy.vercel.app
```
Record the live deployment id (`dpl_...`) and git commit SHA. The live deployment id is the immutable rollback target.

### Entry point (only supported path)
```bash
npm run deploy:production -- --candidate <full-commit-sha>
```
Launcher: `scripts/deploy-production.cjs` (Windows-safe) -> `scripts/deploy-production.sh`.
Never run `vercel --prod` directly. Never deploy from a working directory.

### Mandatory release sequence
1. **Verify baseline** - confirm live alias, deployment id, commit, env.
2. **Verify candidate** - explicit commit SHA required; candidate must be pushed to `origin/*`; candidate must descend from live production commit (ancestry preserved). Non-ancestry is allowed only for reviewed recovery with `--allow-recovery` and typed `RECOVER` confirmation.
3. **Clean context** - script fails if source repo is dirty.
4. **Disposable worktree** - script resets `C:/Dave-Academy-Deploy` to the candidate commit (clean detached checkout). No local working-tree state is deployed.
5. **Project/env verification** - verifies `.vercel/project.json` matches expected project; pulls production env; fails if staging Supabase ref is present or production ref is missing; fails if build output contains staging ref or lacks production ref.
6. **Build immutable candidate** - `vercel build --prod` in deploy worktree (production env, no alias change).
7. **Deploy immutable preview** - `vercel deploy --prebuilt --yes` (no `--prod`, no alias change). Capture preview URL/deployment id.
8. **Pre-promotion release gate (mandatory)** - run `scripts/release-gate.py` against the immutable preview URL:
   - `/build-info.json` reachable, JSON
   - `commitSha` matches candidate
   - `envClass` is `production`
   - `buildId` present
   - self-destroying SW markers present (`unregister`, `skipWaiting`, no `precacheAndRoute`, academy-owned cache cleanup marker)
   - key assets reachable
9. **Rollback target confirmation** - confirm current live production deployment id is unchanged before promotion.
10. **Promote only after all checks pass** - explicit typed `PROMOTE` confirmation, then `vercel promote <preview-url> --yes`.
11. **Post-promotion gate (mandatory)** - run `scripts/release-gate.py` against `https://dave-english-academy.vercel.app` with same expected commit/env.
12. **Targeted smoke tests** - public home/login, admin, teacher, teacher students, student portal, homework flows, language switch, mobile, light/dark, seasonal snowfall behavior, auth.

### Dry run (no deploy/promotion)
```bash
npm run deploy:production -- --candidate <sha> --dry-run
```
Runs validations up to env pull validation and prints planned actions. Does not build/deploy/promote.

### Rollback
1. Identify previous known-good immutable deployment id (recorded before promotion).
2. Confirm it is Ready:
   ```bash
   vercel inspect <deployment-id-or-url>
   ```
3. Promote it:
   ```bash
   vercel promote <deployment-id-or-url> --yes
   ```
4. Run release gate against production alias:
   ```bash
   python scripts/release-gate.py --url https://dave-english-academy.vercel.app --expected-commit <rollback-commit> --expected-env production --expect-self-destroying-sw
   ```
5. Smoke test critical paths. Do not run DB rollback without explicit owner authorization and a reviewed DB rollback plan.

### Safety rules
- One deploying session at a time.
- Never run `vercel --prod` directly.
- Never deploy unpushed commits.
- Never bypass failed checks.
- Never promote a preview whose gate failed.
- Never use staging Supabase ref in production.
- Never expose secrets/tokens in logs.
- DB migrations are separate from frontend deploy; production DB changes require explicit owner authorization.

### Obsolete/conflicting entry points
- `vercel --prod` (direct) - forbidden.
- Any deploy flow that does not require explicit candidate commit, ancestry check, env validation, release gate, and rollback-target confirmation - forbidden.
- `scripts/deploy-production.sh` is the implementation behind the npm script; do not invoke ad-hoc variants.

### Related docs
- `docs/production-release/production-rollout-runbook.md` (historical release-specific runbook; follow this DEPLOYMENT.md for deployment mechanics)
- `docs/production-release/rollback-runbook.md`
- `docs/production-release/FINAL-EXECUTION-CHECKLIST.md`
