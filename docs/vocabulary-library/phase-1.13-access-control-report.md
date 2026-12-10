# Phase 1.13 — Access Control Report

**Date:** 2026-11-25 · **Verdict: proposed vocabulary cannot reach ordinary production students.**

## Threat model
565 proposed (unapproved) entries must never be visible to students in production, and must never enter any database.

## Boundary layers (verified)

| Layer | Mechanism | Evidence |
|---|---|---|
| 1. Build-time exclusion | `VOCAB_LIBRARY_PREVIEW = import.meta.env.DEV && VITE_VOCAB_LIBRARY_PREVIEW === 'true'` — a build-time constant; Vite tree-shakes the lazy chunk + content.json out of production builds | `dist` audit: 0 occurrences of `VocabLibraryPage`/`VOCAB_LIBRARY_PREVIEW`/`fotixa`/`content.json` in production JS; no vocab-library chunk; content.json absent |
| 2. Route absence | `/vocab-library` registered only inside `{VOCAB_LIBRARY_PREVIEW && ...}` — in production the route does not exist | App.jsx (test-asserted) |
| 3. Nav absence | PortalNav item conditionally spread only when the flag is true | PortalNav.jsx (test-asserted) |
| 4. No database exposure | The 565 entries exist only in repo CSVs + the dev content.json. No DB table contains them; production queries cannot return what is not there | No migrations executed; no inserts performed (whole project history) |
| 5. No RLS bypass | No staging/production database was accessed for writes at any point | Session history + runbook gates |

## Honest boundary statement
This is a static SPA: "server-side access boundary" in the full sense (RLS-gated data) arrives with the C1 migration, when content moves into gated database tables. In the current dev-preview design the equivalent guarantee is **bundle-level exclusion** — verified by searching the actual production build output. When the feature goes live post-approval, enforcement moves to RLS + the existing authenticated RPC pattern (fail-closed by default, matching Dictionary V1's `dictionary_entries_read_all` authenticated-only policy).

## Verification commands (any reviewer)
```powershell
npm run build
Get-ChildItem dist -Recurse -File | Where-Object Name -match 'VocabLibrary|content.json'   # expect: none
Select-String -Path dist\assets\*.js -Pattern 'VOCAB_LIBRARY_PREVIEW|fotixa' -List        # expect: none
```

## Existing Dictionary V1 access: unchanged
No Dictionary V1 file, route, RPC, or policy was modified (git diff scope: App.jsx 2 insertions, PortalNav 2 insertions, plus the new isolated feature folder).
