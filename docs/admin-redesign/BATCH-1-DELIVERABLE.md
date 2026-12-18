# Admin Account Redesign — Batch 1 Deliverable (Students, Groups, Attendance)

Status: **Batch 1 implemented and verified on a Staging Preview — STOPPED here awaiting owner visual approval.**
No Production deployment, no database/migration, no auth/security or calculation changes, no functionality added or removed.

## 1. Baseline and deployment

| Item | Value |
|---|---|
| Production baseline commit | `ada53c97f6ee9910a2bdfe02dadafe58d2b3f9bc` (`fix(admin-dashboard): prevent glass bg overflow on mobile`) |
| Production deployment (unchanged) | `dpl_FpA8h4t2Zwx3ssw5Tck9eNPgRxd8` → `dave-english-academy.vercel.app` (re-checked after Batch 1: still production) |
| Worktree / branch | `C:\Users\miste\dave-english-academy-admin-redesign` / `redesign/admin-account-premium` |
| Staging Preview URL | https://dave-english-academy-a79u4f3h8-student-management-system2.vercel.app |
| Preview deployment | `dpl_6s3cqFuaycxESyTh3hQ9jBvaGKZ9` (target: preview, not production) |
| Staging admin account | existing authorized staging admin test account (credentials never printed or committed) |

## 2. Design system (admin-scoped)

Approved Dave Premium Glass tokens extracted from `src/features/dashboard/pages/adminDashboard.css` and mirrored under `--adm-*` in the new stylesheet `src/features/admin/ui/adminPremium.css`:

- Surfaces: bg `#F1F6FB` / `#0F1724`, glass `rgba(255,255,255,.62)` / `rgba(26,38,58,.58)`, glass-solid `#F9FBFE` / `#192436`, radius 18, blur 16/8, light/dark shadow + gradient + orbs, DM Sans.
- Applied only on `<main class="admin-premium">`, gated in `App.jsx` by `role === 'administrator'` **and** pathname `/students`, `/groups`, `/attendance`.
- Approved Admin Dashboard (`/`) keeps its existing `.admin-redesign` surface untouched. Teachers/students keep legacy UI. Shared modals only gain inert `ap-*` class hooks that do nothing outside `.admin-premium`.
- Selective glass: atmospheric main surface + primary panels/modals; table rows, roster cards and status buttons use opaque/soft surfaces (no heavy blur per row).

## 3. What changed (visual only)

- **Students** (`Students.jsx`): glass page header/actions, toolbar search/selects, state cards, glass table with sticky first column and sticky Actions column on desktop, mobile card layout (`ap-mobile-card`), row/icon action styling and aria-labels. All columns, search/filters, Import, Add/Edit/Reset/Delete, achievements modal unchanged.
- **Groups** (`GroupsManagement.jsx`): glass page header, Academy Levels panel and rows, Custom Groups glass table → mobile card transform, empty state, create/edit modal, detail modal with roster search / Add students picker / Move to select / footer, and confirm dialogs styled. Modal close icon size corrected visually from `5` to `18`; all handlers, labels and data unchanged.
- **Attendance** (`Attendance.jsx`): level tabs, date/month cards, Present/Late/Absent counter cards, search + Mark all Present toolbar with progress bar, skeleton loading, empty/guidance states, roster cards with avatar tones/level chip/month metadata, Present/Late/Absent buttons preserving `aria-pressed`/`disabled`/`aria-label`, accessible input labels (`htmlFor`), and announcements.
- **Shared modals** (`StudentForm.jsx`, `ConfirmDialog.jsx`, `ImportModal.jsx`, `StudentAchievementsModal.jsx`): class hooks only + `aria-label` on close buttons; focus-visible and touch sizing scoped to `.admin-premium`.

### Changed files

| File | Change |
|---|---|
| `src/features/admin/ui/adminPremium.css` | **New** admin-scoped Dave Premium Glass design system (tokens, layout, tables/cards, forms, modals, responsive, a11y, reduced motion) |
| `src/App.jsx` | Imports the admin CSS; applies `admin-premium` only for admin on `/students`, `/groups`, `/attendance` |
| `src/features/students/pages/Students.jsx` | Visual hooks; mobile cards restructured preserving all data/actions; aria-labels; encoding repaired |
| `src/features/students/pages/GroupsManagement.jsx` | Visual hooks for panels/table/modals/detail; close icon size; `data-label` for mobile table cards |
| `src/features/attendance/pages/Attendance.jsx` | Visual hooks; avatar/status button classes; accessible labels; markup unchanged functionally |
| `src/features/students/components/StudentForm.jsx` | Modal class hooks + close aria-label |
| `src/shared/components/ConfirmDialog.jsx` | Modal class hooks |
| `src/shared/components/ImportModal.jsx` | Modal class hooks + close aria-label |
| `src/features/achievements/components/StudentAchievementsModal.jsx` | Modal class hooks + close aria-label |
| `docs/admin-redesign/PHASE-1-INVESTIGATION.md` | Phase 1 inventory report preserved as checkpoint |
| `docs/admin-redesign/BATCH-1-DELIVERABLE.md` | This report |

No changes to `adminDashboard.css`, `Dashboard.jsx`, `src/index.css`, `tailwind.config.js`, auth/DB/calculations, students/teachers portals, or other admin routes.

## 4. Verification results (Staging Preview, authenticated admin)

### Matrix captured (30 full-page captures)

- Widths: **320, 360, 375, 390, 430, 768, 1280, 1440**; light theme (320–1440) plus **dark theme** at 390 and 1280, each on `/students`, `/groups`, `/attendance`.
- Result: **0 horizontal page/main overflow, 0 elements overflowing the viewport, 0 console errors, 0 missing accessible names, `hasPremium=true` on all 30**.
- Touch-target audit (all visible buttons/links/inputs/selects/textarea inside `main.admin-premium`): **0 failures** across all 30 captures (smallest controls ≥ 44px tall / ≥ 24px wide).
- Modals captured in light/dark and mobile/desktop (`Add student`, `Add group`, edit student, delete confirm, import) — modal width ≤ viewport, confirm dialog centered on mobile (`top 319 / bottom 525` in 844px viewport), open/close works, no overflow.
- Group table/mobile card transform and roster details are implemented but cannot be exercised against Staging fixture data because Staging currently has **no custom groups** (only Academy Levels). See limitations.

### Safe functional interaction checks (no DB writes)

- Students (390 mobile): 23 cards rendered, desktop table wrapper hidden on mobile; search "Dave" narrows to 1 card; clear restores; Import modal opens/closes; Edit student form opens with 12 fields and closes; Delete opens confirm dialog and Cancel closes without action.
- Attendance (390 mobile): 23 roster cards; level tab "Level A" activates and shows 12 cards; "All" restores 23; search "Dave" narrows to 1.
- Groups (390 mobile): "Add group" create modal opens/closes.
- No save/delete/status/bulk actions were submitted on Staging; Staging data untouched.

### Accessibility

- One `h1` per page; all controls have accessible names; all `img` have `alt`; date/month inputs now have explicit `<label htmlFor>`; icon-only mobile student action buttons have `aria-label` + `title`; modal close buttons have `aria-label`; attendance status buttons preserve `aria-pressed`, `disabled`, `aria-label`; bulk progress uses `role="progressbar"` with min/max/now; live region announcement preserved.
- Focus-visible outlines, 44px primary touch targets, `prefers-reduced-motion` guard added in admin CSS.
- Contrast tokens: light mode primary buttons match approved Dashboard white-on-accent (accent `#4F6EF7`→`#7390FF`); dark mode uses dark ink `#0B1324` on light-blue gradient for legibility. Status colors tuned darker in light mode for better contrast.

### Performance / build

- `npm run build` succeeds (Vite 5.4.21, PWA precache 160 entries). No new runtime dependencies; only one new CSS module imported by `App.jsx`.
- Preview DOM node counts: Students 1,922 nodes (23 students, desktop table + mobile cards), Attendance 503, Groups 60. Admin CSS uses backdrop blur only on main surface/panels/modals, not per row/card.
- Preview load observed from 390/light + dark: ready selector in ~0.7s (Groups/Attendance) and ~2.6s (Students roster data) from cold navigation; bounded by Supabase data fetch, not styling.

### Language

- Existing product rule (`src/i18n/index.js`, `syncLanguageForRole`) restricts staff/admin accounts to **English**; Uzbek is only available to students. That rule was preserved unchanged. Therefore the Staging admin account renders English only; long labels/names (fixture "PDF Workflow Test Student", "Placement Browser Student", etc.) were verified for wrapping/no clipping at 320–430px.

## 5. Before / after screenshots

- **Before (Production baseline `ada53c9`, Phase 1 capture):** `C:\Users\miste\AppData\Local\Temp\opencode\admin-redesign\shots\`
  - e.g. `d1280__students.png`, `m390__students.png`, `m390-dark__students.png`, `d1280__groups.png`, `m390__groups.png`, `m390-dark__groups.png`, `d1280__attendance.png`, `m390__attendance.png`, `m390-dark__attendance.png`
- **After (Batch 1 Staging Preview):** `C:\Users\miste\AppData\Local\Temp\opencode\admin-redesign\shots-batch1\`
  - 30 matrix shots: `<mode>__<page>.png` where mode ∈ `m320, m360, m375, m390, m390-dark, m430, t768, d1280, d1280-dark, d1440`; page ∈ `students, groups, attendance`.
  - Dialog/interaction shots: `m390__students-modal.png`, `m390-dark__students-modal.png`, `d1280__students-modal.png`, `m390__groups-modal.png`, `m390-dark__groups-modal.png`, `d1280__groups-modal.png`, `m390__students-edit-modal.png`, `m390__students-confirm.png`, `m390__groups-create-modal.png`.
  - Machine-readable audit: `shots-batch1/report.json` (all 30 entries clean).

(Full-resolution screenshots are kept in the temp capture folder and not committed to Git to keep the checkpoint lightweight.)

## 6. Known limitations / notes

1. Staging has **0 custom groups**, so the Groups glass table, mobile card transform, detail/roster/picker modals were not visually exercised with live rows; markup/CSS and build are in place and will be checked when group data exists (or on a future batch test fixture).
2. Automated axe-core scanning was not run; accessibility checks were manual/DOM assertions (names, landmarks, labels, overflow, touch targets, focus styles, reduced motion).
3. Shared modal components (`ConfirmDialog`, `ImportModal`, `StudentAchievementsModal`) received class hooks only; outside `.admin-premium` they produce no style change.
4. Phase 1 report (`PHASE-1-INVESTIGATION.md`) still documents the pre-reset baseline/asset hashes; Production baseline is `ada53c9` as stated in section 1 above.
5. Staging Preview cluster currently relies on the existing project's preview env; production alias untouched and verified after deployments.

## 7. Next step

Awaiting **owner visual approval of Batch 1**. Do not start Batch 2 or promote to Production until approved.
