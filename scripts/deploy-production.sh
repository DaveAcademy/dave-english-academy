#!/usr/bin/env bash
# Hardened production deploy for dave-english-academy.
# Run via: npm run deploy:production -- --candidate <sha>  (or directly via Git Bash)
#
# Safety model:
# - NEVER deploys working directory state.
# - Requires an explicit candidate commit.
# - Verifies candidate preserves live production ancestry (unless --allow-recovery).
# - Builds with production env in a disposable worktree, deploys as immutable preview (no alias change).
# - Runs release gate on the immutable preview before promotion.
# - Verifies immutable rollback target (current live production deployment) before promotion.
# - Promotes only after explicit confirmation and all checks pass.
# - Runs release gate again on the production alias after promotion.
# - Fails closed on any mandatory verification failure.
set -euo pipefail

PROD_ALIAS="dave-english-academy.vercel.app"
EXPECTED_PROJECT_ID="prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY"
EXPECTED_PROJECT_NAME="dave-english-academy"
EXPECTED_PROD_SUPABASE_REF="usqzcsoolkbuxyiiawmx"
STAGING_SUPABASE_REF="houmgtsywbxtgsccrkpi"
DEPLOY_WORKTREE="${DEPLOY_WORKTREE:-C:/Dave-Academy-Deploy}"
# Normalize to forward slashes for git worktree matching
DEPLOY_WORKTREE="$(printf '%s' "$DEPLOY_WORKTREE" | sed 's|\\|/|g')"

CANDIDATE=""
ALLOW_RECOVERY="false"
DRY_RUN="false"
SKIP_CONFIRM="false" # only for --dry-run internal use; never skips real promotion confirm

usage() {
  cat <<'USAGE'
Usage:
  npm run deploy:production -- --candidate <commit-sha> [--dry-run] [--allow-recovery]

Required:
  --candidate <sha>    Explicit commit SHA to deploy (full or unique prefix). Must be reachable from origin.

Options:
  --dry-run            Run all local/preflight validations and show the planned actions. No build, no deploy, no promotion.
  --allow-recovery     Allow a candidate that does NOT descend from the current live production commit.
                       Requires interactive typed confirmation. Use only for reviewed rollback/recovery.
  -h, --help           Show this help.

This script NEVER runs `vercel --prod` from a working directory. It builds in a disposable worktree and
promotes an immutable preview deployment only after release-gate passes.
USAGE
}

log() { printf '%s\n' "$*"; }
fail() { printf 'FAIL: %s\n' "$*" >&2; exit 1; }
warn() { printf 'WARN: %s\n' "$*" >&2; }

while [[ $# -gt 0 ]]; do
  case "$1" in
    --candidate) CANDIDATE="${2:-}"; shift 2 ;;
    --allow-recovery) ALLOW_RECOVERY="true"; shift ;;
    --dry-run) DRY_RUN="true"; shift ;;
    -h|--help) usage; exit 0 ;;
    *) fail "Unknown argument: $1 (use --help)" ;;
  esac
done

[[ -n "$CANDIDATE" ]] || fail "--candidate <commit-sha> is required. Refusing to guess."

command -v git >/dev/null 2>&1 || fail "git not found"
command -v vercel >/dev/null 2>&1 || fail "vercel CLI not found"
command -v python >/dev/null 2>&1 || command -v python3 >/dev/null 2>&1 || fail "python is required for JSON parsing/release gate"

PYTHON_BIN="python"
command -v python >/dev/null 2>&1 || PYTHON_BIN="python3"

REPO_ROOT="$(git rev-parse --show-toplevel)"
common_dir="$(git rev-parse --path-format=absolute --git-common-dir)"
MAIN_REPO="$(dirname "$common_dir")"
cd "$REPO_ROOT"

log "== 0. Preconditions =="
log "repo: $REPO_ROOT"
log "candidate (requested): $CANDIDATE"
log "dry-run: $DRY_RUN"

# Fail closed on dirty source repo (prevents ambiguous operator context).
if [[ -n "$(git status --porcelain --untracked-files=normal)" ]]; then
  git status --short
  fail "Source repo is dirty. Commit/stash/clean it first. This script refuses ambiguous deployment context."
fi

log "== 1. Fetch origin and resolve candidate =="
git fetch origin --prune --quiet
if ! git rev-parse --verify --quiet "${CANDIDATE}^{commit}" >/dev/null; then
  fail "Candidate commit not found locally: $CANDIDATE"
fi
CANDIDATE_SHA="$(git rev-parse --verify "${CANDIDATE}^{commit}")"
log "candidate SHA: $CANDIDATE_SHA"

# Ensure candidate is reachable from origin (pushed). Fail closed.
if ! git branch -r --contains "$CANDIDATE_SHA" | grep -qE 'origin/'; then
  fail "Candidate $CANDIDATE_SHA is not reachable from any origin/* branch. Push it first; never deploy unpushed commits."
fi
log "OK: candidate is reachable from origin"

log "== 2. Verify Vercel project link =="
PROJECT_JSON=""
if [[ -f "$REPO_ROOT/.vercel/project.json" ]]; then
  PROJECT_JSON="$REPO_ROOT/.vercel/project.json"
elif [[ -f "$MAIN_REPO/.vercel/project.json" ]]; then
  PROJECT_JSON="$MAIN_REPO/.vercel/project.json"
else
  fail ".vercel/project.json not found in $REPO_ROOT or $MAIN_REPO. Run 'vercel link' and verify the project."
fi
# Ensure vercel CLI can resolve project from REPO_ROOT
mkdir -p "$REPO_ROOT/.vercel"
if [[ ! -f "$REPO_ROOT/.vercel/project.json" ]]; then
  cp "$PROJECT_JSON" "$REPO_ROOT/.vercel/project.json"
fi
PROJ_ID="$($PYTHON_BIN -c "import json; print(json.load(open(r'$PROJECT_JSON'))['projectId'])")"
PROJ_NAME="$($PYTHON_BIN -c "import json; print(json.load(open(r'$PROJECT_JSON'))['projectName'])")"
[[ "$PROJ_ID" == "$EXPECTED_PROJECT_ID" ]] || fail "Vercel projectId mismatch (expected $EXPECTED_PROJECT_ID, got $PROJ_ID)"
[[ "$PROJ_NAME" == "$EXPECTED_PROJECT_NAME" ]] || fail "Vercel projectName mismatch (expected $EXPECTED_PROJECT_NAME, got $PROJ_NAME)"
log "OK: linked Vercel project $PROJ_NAME ($PROJ_ID)"

log "== 3. Inspect live production (rollback target) =="
# Capture current production deployment metadata. This is the immutable rollback target.
PROD_DEPLOY_ID="$(vercel inspect "$PROD_ALIAS" 2>&1 | grep -m1 -oE 'dpl_[A-Za-z0-9]+' | head -1 || true)"
[[ -n "$PROD_DEPLOY_ID" ]] || fail "Could not determine current production deployment id. Refusing to proceed without rollback target."
PROD_INSPECT_JSON="$(MSYS_NO_PATHCONV=1 vercel api "/v13/deployments/$PROD_DEPLOY_ID" 2>/dev/null || true)"
[[ -n "$PROD_INSPECT_JSON" ]] || fail "Could not fetch live production deployment JSON. Refusing to proceed."

ROLLBACK_ID="$($PYTHON_BIN -c "import json,sys; j=json.load(sys.stdin); print(j.get('id',''))" <<<"$PROD_INSPECT_JSON")"
ROLLBACK_URL="$($PYTHON_BIN -c "import json,sys; j=json.load(sys.stdin); print(j.get('url',''))" <<<"$PROD_INSPECT_JSON")"
ROLLBACK_COMMIT="$($PYTHON_BIN -c "import json,sys; j=json.load(sys.stdin); m=j.get('meta') or {}; print(m.get('githubCommitSha') or m.get('gitCommitSha') or '')" <<<"$PROD_INSPECT_JSON")"
ROLLBACK_TARGET="$($PYTHON_BIN -c "import json,sys; j=json.load(sys.stdin); print(j.get('target',''))" <<<"$PROD_INSPECT_JSON")"
[[ -n "$ROLLBACK_ID" ]] || fail "Live production deployment id missing; cannot establish rollback target."
[[ "$ROLLBACK_TARGET" == "production" || -n "$ROLLBACK_URL" ]] || fail "Live deployment is not a valid production target."
log "rollback target deployment: $ROLLBACK_ID"
log "rollback target url: ${ROLLBACK_URL:-<none>}"
log "live production commit (from metadata): ${ROLLBACK_COMMIT:-<unknown>}"

if [[ -n "$ROLLBACK_COMMIT" ]]; then
  if [[ "$ROLLBACK_COMMIT" == "$CANDIDATE_SHA" ]]; then
    log "NOTE: production is already at candidate $CANDIDATE_SHA."
    log "No deploy needed. Exiting."
    exit 0
  fi
  if git merge-base --is-ancestor "$ROLLBACK_COMMIT" "$CANDIDATE_SHA" 2>/dev/null; then
    log "OK: candidate descends from live production commit (ancestry preserved)."
  else
    if [[ "$ALLOW_RECOVERY" == "true" ]]; then
      warn "Candidate does NOT descend from live production commit."
      warn "This is a recovery/rollback operation. It requires explicit reviewed authorization."
      echo "Type RECOVER to continue with non-ancestry candidate $CANDIDATE_SHA (or anything else to abort):"
      read -r confirm_recover
      [[ "$confirm_recover" == "RECOVER" ]] || fail "Recovery not confirmed. Aborted."
    else
      fail "Candidate $CANDIDATE_SHA does NOT descend from live production commit $ROLLBACK_COMMIT. Refusing to deploy (ancestry not preserved). Use --allow-recovery only for reviewed recovery."
    fi
  fi
else
  warn "Could not determine live production git commit from Vercel metadata."
  warn "Ancestry check cannot be proven automatically. Failing closed."
  fail "Live production commit unknown; cannot verify ancestry. Record/verify manually and use a reviewed recovery procedure."
fi

log "== 4. Prepare disposable deploy worktree =="
if git -C "$MAIN_REPO" worktree list --porcelain | grep -qF "worktree $DEPLOY_WORKTREE"; then
  if [[ -d "$DEPLOY_WORKTREE" ]]; then
    log "Reusing existing worktree at $DEPLOY_WORKTREE"
    git -C "$DEPLOY_WORKTREE" reset --hard --quiet
    git -C "$DEPLOY_WORKTREE" clean -fdx --quiet -e node_modules || true
    rm -rf "$DEPLOY_WORKTREE/.vercel"
    git -C "$DEPLOY_WORKTREE" checkout --detach --force "$CANDIDATE_SHA" --quiet
  else
    log "Pruning stale worktree registration for $DEPLOY_WORKTREE"
    git -C "$MAIN_REPO" worktree remove --force "$DEPLOY_WORKTREE" 2>/dev/null || true
    git -C "$MAIN_REPO" worktree prune --expire now 2>/dev/null || true
    if git -C "$MAIN_REPO" worktree list --porcelain | grep -qF "worktree $DEPLOY_WORKTREE"; then
      admin_base="$(git -C "$MAIN_REPO" rev-parse --git-dir)/worktrees"
      for d in "$admin_base"/*; do
        if [[ -f "$d/gitdir" ]] && grep -qF "$DEPLOY_WORKTREE" "$d/gitdir" 2>/dev/null; then rm -rf "$d"; fi
      done
      git -C "$MAIN_REPO" worktree prune --expire now 2>/dev/null || true
    fi
    rm -rf "$DEPLOY_WORKTREE"
    git -C "$MAIN_REPO" worktree add --detach "$DEPLOY_WORKTREE" "$CANDIDATE_SHA"
  fi
else
  rm -rf "$DEPLOY_WORKTREE"
  git -C "$MAIN_REPO" worktree add --detach "$DEPLOY_WORKTREE" "$CANDIDATE_SHA"
fi
WORKTREE_HEAD="$(git -C "$DEPLOY_WORKTREE" rev-parse HEAD)"
[[ "$WORKTREE_HEAD" == "$CANDIDATE_SHA" ]] || fail "Worktree HEAD mismatch (expected $CANDIDATE_SHA, got $WORKTREE_HEAD)"
if [[ -n "$(git -C "$DEPLOY_WORKTREE" status --porcelain --untracked-files=normal)" ]]; then
  fail "Deploy worktree is not clean after checkout."
fi
log "OK: clean disposable worktree at $DEPLOY_WORKTREE @ $WORKTREE_HEAD"

log "== 5. Link Vercel project in worktree =="
mkdir -p "$DEPLOY_WORKTREE/.vercel"
cp "$MAIN_REPO/.vercel/project.json" "$DEPLOY_WORKTREE/.vercel/project.json"
log "OK: project.json copied"

log "== 6. Pull PRODUCTION env (no alias change) =="
if [[ "$DRY_RUN" == "true" ]]; then
  log "DRY RUN: pulling production env for validation (no deploy/promotion will occur)"
fi
(cd "$DEPLOY_WORKTREE" && vercel pull --yes --environment=production >/dev/null)

log "== 7. Validate pulled production env shape (no secrets printed) =="
ENV_FILE="$DEPLOY_WORKTREE/.vercel/.env.production.local"
[[ -f "$ENV_FILE" ]] || fail "Expected production env file missing: $ENV_FILE"
if grep -q "$STAGING_SUPABASE_REF" "$ENV_FILE"; then
  fail "Staging Supabase ref ($STAGING_SUPABASE_REF) found in production env pull. Refusing to deploy."
fi
# Encrypted Vercel vars may be redacted in local pull; do not print values.
SUPABASE_URL_LINE="$(grep -E '^VITE_SUPABASE_URL=' "$ENV_FILE" | tail -1 || true)"
SUPABASE_URL_VALUE="${SUPABASE_URL_LINE#VITE_SUPABASE_URL=}"
SUPABASE_URL_VALUE="${SUPABASE_URL_VALUE%\"}"; SUPABASE_URL_VALUE="${SUPABASE_URL_VALUE#\"}"
SUPABASE_URL_VALUE="${SUPABASE_URL_VALUE%\'}"; SUPABASE_URL_VALUE="${SUPABASE_URL_VALUE#\'}"
SUPABASE_URL_VALUE="$(printf '%s' "$SUPABASE_URL_VALUE" | tr -d '\r')"
ANON_LINE="$(grep -E '^VITE_SUPABASE_ANON_KEY=' "$ENV_FILE" | tail -1 || true)"
ANON_VALUE="${ANON_LINE#VITE_SUPABASE_ANON_KEY=}"
ANON_VALUE="${ANON_VALUE%\"}"; ANON_VALUE="${ANON_VALUE#\"}"
ANON_VALUE="${ANON_VALUE%\'}"; ANON_VALUE="${ANON_VALUE#\'}"
ANON_VALUE="$(printf '%s' "$ANON_VALUE" | tr -d '\r')"
if [[ -n "$SUPABASE_URL_VALUE" && "$SUPABASE_URL_VALUE" =~ ^https://[A-Za-z0-9.-]+\.supabase\.co/?$ && "$SUPABASE_URL_VALUE" == *"$EXPECTED_PROD_SUPABASE_REF"* && -n "$ANON_VALUE" && ${#ANON_VALUE} -ge 20 ]]; then
  log "OK: pulled production env values look valid (shape only; values not printed)."
else
  warn "Pulled production env URL/key are redacted or invalid for local prebuild (expected for encrypted Vercel vars)."
  warn "Will use Vercel cloud build with verified BUILD_COMMIT_SHA; deployed bundle/gate will verify actual env identity."
fi

log "== 8. Create immutable production-target candidate via Vercel CLOUD build (NO production alias) =="
# Cloud build uses Vercel production env (safe for encrypted vars). Local prebuilt is unsafe when pull is redacted.
if [[ "$DRY_RUN" == "true" ]]; then
  log "DRY RUN: would run 'vercel deploy --prod --skip-domain --yes --build-env BUILD_COMMIT_SHA=$CANDIDATE_SHA' (cloud build)"
  DEPLOY_URL="https://example-candidate.vercel.app"
else
  DEPLOY_LOG="$DEPLOY_WORKTREE/.vercel-deploy-output.txt"
  (cd "$DEPLOY_WORKTREE" && vercel deploy --prod --skip-domain --yes --build-env BUILD_COMMIT_SHA="$CANDIDATE_SHA" 2>&1 | tee "$DEPLOY_LOG")
  DEPLOY_URL="$(grep -Eo 'https://[a-zA-Z0-9.-]+\.vercel\.app' "$DEPLOY_LOG" | tail -1 || true)"
  [[ -n "$DEPLOY_URL" ]] || fail "Could not parse deployment URL from vercel deploy output."
fi
log "immutable candidate deployment: $DEPLOY_URL"

log "== 9. Verify deployed candidate bundle identity (no secrets printed) =="
if [[ "$DRY_RUN" == "true" ]]; then
  log "DRY RUN: would verify deployed JS bundles contain exact prod supabase host and no staging ref"
else
  HTML="$(curl -fsS "$DEPLOY_URL/login" || true)"
  [[ -n "$HTML" ]] || fail "Could not fetch candidate /login HTML for bundle verification."
  ASSETS="$(printf '%s' "$HTML" | grep -Eo '/assets/[^"'\'' ]+\.js' | head -5 || true)"
  [[ -n "$ASSETS" ]] || fail "No JS assets found in candidate HTML."
  BUNDLE_OK=false
  while IFS= read -r asset; do
    [[ -n "$asset" ]] || continue
    JS="$(curl -fsS "$DEPLOY_URL$asset" || true)"
    [[ -n "$JS" ]] || continue
    if printf '%s' "$JS" | grep -q "$STAGING_SUPABASE_REF"; then
      fail "Staging Supabase ref found in deployed candidate bundle ($asset)."
    fi
    if printf '%s' "$JS" | grep -Fq "https://${EXPECTED_PROD_SUPABASE_REF}.supabase.co"; then
      BUNDLE_OK=true
    fi
  done <<< "$ASSETS"
  [[ "$BUNDLE_OK" == "true" ]] || fail "Expected production Supabase URL not found in deployed candidate bundles. Refusing to promote."
  log "OK: deployed candidate bundles reference expected production Supabase host and contain no staging ref."
fi

if [[ "$DRY_RUN" == "true" ]]; then
  log "DRY RUN: would verify deployed JS bundles contain exact prod supabase host and no staging ref"
  log "DRY RUN: would run release gate against immutable candidate URL"
  log "DRY RUN: would verify rollback target $ROLLBACK_ID remains valid and prod alias unchanged"
  log "DRY RUN: would prompt for promotion confirmation, then run 'vercel promote <url> --yes'"
  log "DRY RUN: would run release gate against $PROD_ALIAS after promotion"
  log "DRY RUN COMPLETE: all preflight validations passed."
  exit 0
fi

log "== 10. Verify immutable candidate metadata =="
CANDIDATE_DEPLOY_ID="$(vercel inspect "$DEPLOY_URL" 2>&1 | grep -m1 -oE 'dpl_[A-Za-z0-9]+' | head -1 || true)"
[[ -n "$CANDIDATE_DEPLOY_ID" ]] || fail "Could not determine candidate deployment id from '$DEPLOY_URL'."
CANDIDATE_JSON="$(MSYS_NO_PATHCONV=1 vercel api "/v13/deployments/$CANDIDATE_DEPLOY_ID" 2>/dev/null || true)"
CANDIDATE_ID="$($PYTHON_BIN -c "import json,sys; j=json.JSONDecoder().raw_decode((sys.stdin.read() or '{}').lstrip())[0]; print(j.get('id',''))" <<<"${CANDIDATE_JSON:-{}}")"
CANDIDATE_TARGET="$($PYTHON_BIN -c "import json,sys; j=json.JSONDecoder().raw_decode((sys.stdin.read() or '{}').lstrip())[0]; print(j.get('target') or '')" <<<"${CANDIDATE_JSON:-{}}")"
CANDIDATE_COMMIT="$($PYTHON_BIN -c "import json,sys; j=json.JSONDecoder().raw_decode((sys.stdin.read() or '{}').lstrip())[0]; m=j.get('meta') or {}; print(m.get('githubCommitSha') or m.get('gitCommitSha') or '')" <<<"${CANDIDATE_JSON:-{}}")"
[[ -n "$CANDIDATE_ID" ]] || fail "Could not determine candidate deployment id."
[[ "$CANDIDATE_TARGET" == "production" ]] || fail "Candidate deployment target is not production (got '${CANDIDATE_TARGET:-none}'). Refusing to promote a non-production-target build."
if [[ -n "$CANDIDATE_COMMIT" && "$CANDIDATE_COMMIT" != "$CANDIDATE_SHA" ]]; then
  fail "Candidate deployment commit mismatch (expected $CANDIDATE_SHA, got $CANDIDATE_COMMIT)."
fi
# Ensure production alias was NOT moved by the deploy step.
ALIAS_ID_NOW="$(vercel inspect "$PROD_ALIAS" 2>&1 | grep -m1 -oE 'dpl_[A-Za-z0-9]+' | head -1 || true)"
[[ "$ALIAS_ID_NOW" == "$ROLLBACK_ID" ]] || fail "Production alias moved during candidate deploy (was $ROLLBACK_ID, now ${ALIAS_ID_NOW:-unknown}). Refusing to continue."
log "candidate deployment id: $CANDIDATE_ID (target=$CANDIDATE_TARGET)"
log "OK: production alias unchanged ($PROD_ALIAS -> $ROLLBACK_ID)"

log "== 11. Pre-promotion release gate on immutable candidate =="
$PYTHON_BIN "$REPO_ROOT/scripts/release-gate.py" --url "$DEPLOY_URL" --expected-commit "$CANDIDATE_SHA" --expected-env "production" --expect-self-destroying-sw

log "== 12. Confirm rollback target and alias still unchanged =="
CURRENT_PROD_ID="$(vercel inspect "$PROD_ALIAS" 2>&1 | grep -m1 -oE 'dpl_[A-Za-z0-9]+' | head -1 || true)"
[[ "$CURRENT_PROD_ID" == "$ROLLBACK_ID" ]] || fail "Production deployment changed during release (was $ROLLBACK_ID, now ${CURRENT_PROD_ID:-unknown}). Refusing to promote."
log "OK: rollback target unchanged ($ROLLBACK_ID)"

log ""
log "READY TO PROMOTE"
log "  candidate commit:  $CANDIDATE_SHA"
log "  immutable candidate: $DEPLOY_URL ($CANDIDATE_ID, target=$CANDIDATE_TARGET)"
log "  rollback target:   $ROLLBACK_ID (${ROLLBACK_URL:-no-url})"
log "  production alias:  $PROD_ALIAS (currently unchanged)"
echo "Type PROMOTE to promote $CANDIDATE_ID to production (anything else aborts):"
read -r confirm_promote
[[ "$confirm_promote" == "PROMOTE" ]] || fail "Promotion not confirmed. Candidate remains unpromoted: $DEPLOY_URL"

log "== 13. Promote immutable deployment to production =="
vercel promote "$DEPLOY_URL" --yes

log "== 14. Verify promoted deployment identity =="
PROMOTED_ID="$(vercel inspect "$PROD_ALIAS" 2>&1 | grep -m1 -oE 'dpl_[A-Za-z0-9]+' | head -1 || true)"
[[ "$PROMOTED_ID" == "$CANDIDATE_ID" ]] || fail "Promoted production deployment id mismatch (expected $CANDIDATE_ID, got ${PROMOTED_ID:-unknown}). Run rollback immediately: vercel promote $ROLLBACK_ID --yes"
log "OK: production alias now points to promoted candidate $PROMOTED_ID"

log "== 15. Post-promotion release gate on production alias =="
if ! $PYTHON_BIN "$REPO_ROOT/scripts/release-gate.py" --url "https://$PROD_ALIAS" --expected-commit "$CANDIDATE_SHA" --expected-env "production" --expect-self-destroying-sw; then
  warn "POST-PROMOTION GATE FAILED. Evaluating safe rollback..."
  CURRENT_AFTER_FAIL="$(vercel inspect "$PROD_ALIAS" 2>&1 | grep -m1 -oE 'dpl_[A-Za-z0-9]+' | head -1 || true)"
  if [[ "$CURRENT_AFTER_FAIL" != "$CANDIDATE_ID" ]]; then
    fail "POST-PROMOTION GATE FAILED and production alias moved to ${CURRENT_AFTER_FAIL:-unknown} (not our candidate $CANDIDATE_ID). NOT rolling back automatically. Manual investigation required."
  fi
  warn "Production still points to failed candidate $CANDIDATE_ID. Attempting automatic rollback to recorded rollback target $ROLLBACK_ID..."
  if vercel promote "$ROLLBACK_ID" --yes; then
    ROLLED_BACK_ID="$(vercel inspect "$PROD_ALIAS" 2>&1 | grep -m1 -oE 'dpl_[A-Za-z0-9]+' | head -1 || true)"
    if [[ "$ROLLED_BACK_ID" != "$ROLLBACK_ID" ]]; then
      fail "POST-PROMOTION GATE FAILED. Rollback promote issued but alias is ${ROLLED_BACK_ID:-unknown} (expected $ROLLBACK_ID). Manual intervention required."
    fi
    if ! $PYTHON_BIN "$REPO_ROOT/scripts/release-gate.py" --url "https://$PROD_ALIAS" --expected-commit "$ROLLBACK_COMMIT" --expected-env "production" --expect-self-destroying-sw; then
      fail "POST-PROMOTION GATE FAILED. Rollback promoted $ROLLBACK_ID but rollback verification gate failed. Manual intervention required."
    fi
    fail "POST-PROMOTION GATE FAILED. Automatic rollback to $ROLLBACK_ID succeeded and rollback gate passed."
  else
    fail "POST-PROMOTION GATE FAILED. Automatic rollback command failed. Manual rollback required: vercel promote $ROLLBACK_ID --yes"
  fi
fi

log "== 15. Post-promotion smoke checklist (manual) =="
cat <<'SMOKE'
Manual smoke (required):
- Public home/login loads
- Admin Dashboard loads and key pages render
- Teacher Dashboard loads
- Teacher /students page loads (known issue under investigation; confirm status)
- Student Portal loads
- Homework submission/grading flows unaffected (regression check only)
- Language switching works
- Mobile viewport sanity check
- Light/Dark mode
- Seasonal snowfall behavior (if in-season) / absence (if out-of-season)
SMOKE

log "== 16. Cleanup =="
git -C "$DEPLOY_WORKTREE" clean -fdx --quiet -e node_modules -e .vercel || true
log "DONE. Production promoted. Rollback: vercel promote <rollback-deployment-url-or-id> --yes (target: $ROLLBACK_ID / ${ROLLBACK_URL:-see vercel inspect})"