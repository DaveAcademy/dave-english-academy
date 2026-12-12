# PRODUCTION BASELINE RECORD

## Recovery Baseline Information

**Date:** December 12, 2026  
**Recovery Branch:** `recovery/complete`  
**Recovery Commit:** `f18527aa75f26487d126ffcc44954b9ad00f1595` (f18527a)  
**Git Tag:** `production-recovery-2026-12-12` (points to f18527a)

## Production Deployment

**Production URL:** `https://dave-english-academy.vercel.app`  
**Production Deployment ID:** `dpl_CSorUj6dAaB5tjzxgrFfTgUjzQ95` (aliased to `https://dave-english-academy.vercel.app`)  
**Recovery Branch:** `recovery/complete` @ `f18527a`  
**Git Tag:** `production-recovery-2026-12-12` (points to f18527a)  

## Production Supabase

**Project ID:** `usqzcsoolkbuxyiiawmx`  
**Project URL:** `https://usqzcsoolkbuxyiiawmx.supabase.co`

## Rollback Deployment

**Rollback Deployment ID:** `dpl_2ArE4BqGPzsLTGs3hyj9pMM5gtf7`  
**Rollback URL:** `https://dave-english-academy-r2t538h8b-student-management-system2.vercel.app`  
**Rollback Alias:** `https://dave-english-academy.vercel.app`  
**Rollback Design:** Teal design (Batch 1 on `7a334a3` base)  
**Rollback Supabase:** `usqzcsoolkbuxyiiawmx` (Production)

## Font Setting

**Setting:** `app_settings.website_font`  
**Previous Value:** `Inter`  
**Current Value:** `Plus Jakarta Sans`  
**Updated:** `2026-12-12T08:32:12.889721+00:00`  
**Rows Affected:** 1 row

## Recovery Date

**Date:** December 12, 2026

## Design Specification

**Theme:** Modern blue-and-white  
**Primary Color:** `#4F6EF7` (brand-500)  
**Secondary Color:** `#3D5CE6` (brand-600)  
**Theme Color:** `#2948D2` (brand-700)  
**Background:** `#F5F6F8` (bg-paper)  
**Font:** Plus Jakarta Sans (display + body)  
**Language Support:** English + Uzbek (i18n)

## Production Configuration

**Vercel Project:** `student-management-system2/dave-english-academy`  
**Production Alias:** `https://dave-english-academy.vercel.app`  
**Production Supabase:** `usqzcsoolkbuxyiiawmx`  
**Production Anon Key:** Configured in Vercel environment variables  
**Vercel Environment Variables (Production):**
- `VITE_SUPABASE_URL` = `https://usqzcsoolkbuxyiiawmx.supabase.co`
- `VITE_SUPABASE_ANON_KEY` = [configured in Vercel]

## Rollback Information

**Rollback Deployment ID:** `dpl_2ArE4BqGPzsLTGs3hyj9pMM5gtf7`  
**Rollback URL:** `https://dave-english-academy-r2t538h8b-student-management-system2.vercel.app`  
**Rollback Alias:** `https://dave-english-academy.vercel.app`  
**Rollback Command:** `vercel promote https://dave-english-academy-r2t538h8b-student-management-system2.vercel.app --scope=student-management-system2`

## Recovery Branch & Commit

**Recovery Branch:** `recovery/complete`  
**Recovery Commit:** `f18527aa75f26487d126ffcc44954b9ad00f1595` (f18527a)  
**Git Tag:** `production-recovery-2026-12-12` (points to f18527a)  
**Branch Protection:** Recommended (see below)

## Git Tag

**Tag Name:** `production-recovery-2026-12-12`  
**Tag Message:** "Known-good Dave English Academy Production recovery baseline. Modern blue-and-white design, Plus Jakarta Sans, verified Production configuration."  
**Tag Commit:** `f18527aa75f26487d126ffcc44954b9ad00f1595` (f18527a)  
**Tag Pushed to Remote:** Yes (`origin`)

## Branch Protection Recommendations

For the `recovery/complete` branch, the following GitHub branch protection rules are recommended:

1. **Require pull request reviews before merging** - At least 1 approving review
2. **Require status checks to pass before merging** - Require CI/build checks
3. **Require conversation resolution before merging** - All conversations must be resolved
4. **Require signed commits** - Require signed commits
5. **Require linear history** - No merge commits
6. **Restrict pushes to matching branches** - Only allow pushes from protected branches
7. **Do not allow force pushes** - Prevent force pushes
8. **Do not allow branch deletion** - Prevent branch deletion

These can be configured in GitHub repository settings: Settings > Branches > Branch protection rules

## Verification Checklist

- [x] Git tag `production-recovery-2026-12-12` points to `f18527a`
- [x] Remote tag exists on `origin`
- [x] Recovery branch `recovery/complete` exists locally and on remote
- [x] Recovery branch points to `f18527a` (local and remote)
- [x] Production deployment `dpl_CSorUj6dAaB5tjzxgrFfTgUjzQ95` is live
- [x] Production URL `https://dave-english-academy.vercel.app` serves the recovery
- [x] Production Supabase `usqzcsoolkbuxyiiawmx` is active
- [x] Rollback deployment `dpl_2ArE4BqGPzsLTGs3hyj9pMM5gtf7` is available
- [x] Font setting corrected to `Plus Jakarta Sans`
- [x] No application source files modified during freeze
- [x] No database changes made (except font setting fix)
- [x] No deployments triggered during freeze
- [x] Rollback deployment available and verified

## Font Setting Correction

**Setting:** `app_settings.website_font`  
**Previous Value:** `Inter`  
**Corrected Value:** `Plus Jakarta Sans`  
**Updated:** `2026-12-12T08:32:12.889721+00:00`  
**Rows Affected:** 1 row  
**Method:** Direct SQL UPDATE via Supabase REST API

---

*This document was created on the `docs/production-baseline` branch to avoid modifying the protected recovery commit.*