# Environment Configuration Checklist

## Vercel project `dave-english-academy` (existing — the ONLY deployment target)

| Scope | Variable | Current | Required for release | Action |
|---|---|---|---|---|
| Production | `VITE_SUPABASE_URL` | production project URL | unchanged | none |
| Production | `VITE_SUPABASE_ANON_KEY` | production anon key | unchanged | none |
| Production | `VITE_VOCAB_LIBRARY_PREVIEW` | unset | `true` to expose Vocabulary Library | **Owner adds (production scope)** |
| Production | `VITE_READING_PREVIEW` | unset | leave unset (Reading stays hidden) | none |
| Preview | `VITE_SUPABASE_URL` | staging URL | unchanged | none |
| Preview | `VITE_SUPABASE_ANON_KEY` | staging publishable key | unchanged | none |
| Preview | `VITE_VOCAB_LIBRARY_PREVIEW` | `true` | unchanged | none |
| Preview | `VITE_READING_PREVIEW` | `true` (added 2026-12-01) | unchanged | none |

Rules: never copy staging values into production scope; never rotate production keys as part
of this release; if the staging JWT secret is rotated later, only the **Preview**-scope
`VITE_SUPABASE_ANON_KEY` needs updating (see auth-security-report.md).

## Local / repo (no deployment impact)

- `.env.development.local` → production (existing developer setup; unchanged).
- `.env.phase4.local` → staging (local verification; unchanged).
- `.env.*` are gitignored; no secrets in the repository (scan: 0 JWTs in 1,579 tracked files).

## Build-time behavior

- `VITE_VOCAB_LIBRARY_PREVIEW === 'true'` → Vocabulary Library route + nav included.
- `VITE_READING_PREVIEW === 'true'` → Reading route + nav included (student + staff).
- Both flags off (production default with only the owner-added vocab flag) → exactly the
  three intended features ship; Reading stays out until separately approved.
