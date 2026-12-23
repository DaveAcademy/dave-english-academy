# D12 Execution Checklist — Application phase (Vercel deploy)
# Operator: OpenCode. Prerequisite: D11 completed + V1 verified + owner has marked D12 separately.
# Ships commit 38f79aa — NOT Reading-only: includes all commits since the last production
# deployment (placement gv-60 monthly-cap work included). Post-deploy checks cover Reading,
# Placement, AND Homework.

## V2 Deploy
[ ] git HEAD == 38f79aa (or the exact approved commit; re-confirm nothing new was committed)
[ ] npm run build        EXPECT: success (verified passing at this commit)
[ ] vercel --prod        (from repo root; link: .vercel/project.json -> dave-english-academy)
    EXPECT: build completes, deployment READY, production URL updated
    HALT IF: build failure or deployment error

## V3 Reading smoke (real test student account)
[ ] /reading renders library: 60 exercises across a1/a2/b1, level stats visible
[ ] /reading/<exerciseId>: passage + vocab + keyless questions; no answer keys visible pre-submit
[ ] start -> save answer -> submit: graded result renders (score, percentage, review with keys)
[ ] retake: new attempt allowed; second live attempt resumes the same one
[ ] second test student: cannot see the first student's attempts/results anywhere

## V4 Placement smoke (regression — this deploy also ships placement changes)
[ ] /placement renders and starts a gv-60 attempt
[ ] 10-attempt monthly cap behavior intact (11th attempt in the same month rejected with message)
[ ] submit + review flow completes

## V5 Homework smoke (regression)
[ ] /homework (student): list loads, stages/submission flow opens, existing submissions visible
[ ] teacher: homework grading/roster views load; no new errors in monitor
[ ] homework row counts unchanged from the D11 baseline (98 / 2 / 2095 / 378)

## V6 Staff + global
[ ] /reading-analytics (teacher: own level only; admin: all)
[ ] error monitor: no new errors 30-60 min post-deploy
[ ] previous Vercel deployment identified for instant rollback if needed

## ROLLBACK (app phase)
- Vercel dashboard -> Deployments -> previous production deployment -> Instant Rollback (no rebuild)
- DB-side Reading objects remain; harmless (previous bundle has no Reading UI). No DB rollback.
