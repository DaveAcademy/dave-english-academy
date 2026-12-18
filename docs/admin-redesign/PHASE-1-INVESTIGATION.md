# Admin Account Premium Visual Redesign — Phase 1 Investigation Report

Date: 2026-12-18
Status: Phase 1 complete. Application code untouched. Planning held pending the approved Dave Premium Glass dashboard.

> **Project update (owner decision):** Dave Premium Glass (Option C) is now the selected website-wide visual identity. A separate Admin Dashboard session is implementing and testing it. This report's extracted tokens (section 4) and design-system proposal (section 6) are **provisional and superseded** once that actual Dashboard is approved. No visual implementation or prototype work will begin until then. Once approved: re-verify the Production baseline (section 1), extract the exact Dave Premium Glass tokens/styles/components from the live approved Dashboard, and refresh sections 4–7 before any section work. Section inventory (section 2), screenshot baseline (section 3), inconsistencies (section 5), shared-component risks (section 8) and safety rules remain valid and continue to be the working inventory.

---

## 1. Verified production baseline

Independently verified against Vercel and the live site (not assumed from local branch):

| Item | Verified value |
|---|---|
| Live site | https://dave-english-academy.vercel.app (HTTP 200) |
| Production deployment | `dpl_7baXiui6K3sB7Bcd22sJfeiPDK4e` — target `production`, state `READY`, created 2026-12-18 17:26:57 +0500 |
| Aliased to | `dave-english-academy.vercel.app` (+ `dave-english-academy-student-management-system2.vercel.app`) |
| Deployed commit | `c93f60c87165d632fe8f9f9f015db16eb3c6a279` (`c93f60c`) — "fix(admin-dashboard): apply approved hybrid visual design (scoped styles)" |
| Deployed git ref | `integration/admin-dashboard-redesign-618866d` |
| Live entry bundle | `index-BKianiKX.js` / `index-Eeg7p73K.css`; lazy Dashboard chunk `Dashboard-DAGHA5Rt.js` / `Dashboard-BFM4qVhp.css` |
| Build check vs `c93f60c` | Local build of `c93f60c` produced byte-identical CSS hashes (`index-Eeg7p73K.css`, `Dashboard-BFM4qVhp.css`); Dashboard JS content identical after normalising dependency-hash references (only shared chunk hash names differ, due to build-env differences in other chunks) |
| Staging reference used for screenshots | Preview `dpl_9vuFXv12VvWHDsN6fA5zPJfQ58m9` (Ready, created 17:13 today, same commit `c93f60c`, staging Supabase project `houmgtsywbxtgsccrkpi`) |
| Staging URL | `https://dave-english-academy-eiertxugo-student-management-system2.vercel.app` |

Important: `origin/main` is `7a334a3` from 2026-07-23, does not contain the current application tree, and is NOT Production. Production is deployed from the `integration/admin-dashboard-redesign-618866d` branch line. Worktree/branch created for this redesign: `C:\Users\miste\dave-english-academy-admin-redesign`, branch `redesign/admin-account-premium` at `c93f60c` (isolated from the My Achievements branch/worktree at `C:\Users\miste\dave-english-academy-achv-mobile`, left untouched).

---

## 2. Complete administrator section inventory

Active administrator routes in `src/App.jsx` (non-student branch). Nav visibility and admin-only flags come from `src/shared/components/Nav.jsx`.

| # | Route | Screen / source | Access | In nav | LOC | Key sections / controls (preserve all) |
|---|---|---|---|---|---|---|
| 1 | `/` | Dashboard — `src/features/dashboard/pages/Dashboard.jsx` (AdminDashboard branch) | Admin + teacher variant in same file | Yes | 769 | Masthead (date eyebrow, greeting, summary, level select), 4 KPIs, 4 quick actions, 3 alert cards (payments/attendance/academic), today's schedule + upcoming exams, 6-month finance bar chart, **More insights** disclosure (website engagement, class health table, progress analytics, activity feed). **Approved design — do not change.** |
| 2 | `/students` | Students — `src/features/students/pages/Students.jsx` (+ `StudentForm`, `ImportModal`, `ConfirmDialog`, `StudentAchievementsModal`) | Admin + teacher (admin sees extra columns/actions) | Yes | 451 (+ subcomponents) | Header actions (Import, Add student), search + 3 filters (level, status, website status), sortable table (desktop), student cards (mobile), add/edit form, delete confirm, import modal, achievements modal, per-student actions. |
| 3 | `/groups` | Group Management — `src/features/students/pages/GroupsManagement.jsx` | Admin only | Yes | 637 | Academy Levels list (rename labels), Custom Groups (create/edit/activate/deactivate/delete, roster sheet with student search/assign), create/edit modal, delete confirm. |
| 4 | `/payments` | Payments — `src/features/payments/pages/Payments.jsx` | Admin only | Yes | 1371 | Payment overview (4 KPI tiles + progress), per-group breakdown, summary chips (Paid/Due soon/Overdue/No payment), Export CSV, search, level/status filters, sort, select-all + bulk bar, per-student rows/cards with history, message, record payment; modals (record payment, bulk, history/details). **Most complex screen.** |
| 5 | `/attendance` | Attendance — `src/features/attendance/pages/Attendance.jsx` | Admin + teacher (teacher level scope) | Yes | 397 | Level tabs, date picker, month picker, Present/Late/Absent counters, student search, Mark all Present, marked progress bar, roster cards with Present/Late/Absent buttons. |
| 6 | `/lessons` | Lessons — `src/features/lessons/pages/Lessons.jsx` | Admin + teacher | Yes | 396 | Create lesson, per-level curriculum progress editor, search, scope filter (all/curriculum/legacy), curriculum + legacy lesson rows with edit/delete/comment toggle/download/link to Lesson Hub and chat. |
| 7 | `/lessons/:id` | Lesson Hub — `src/features/lessons/pages/LessonHub.jsx` | Admin + teacher (and students via `/my-lessons/:id`, same component) | via Lessons | 1075 | PDF viewer, lesson navigation/jump menu, homework + quiz creation/grading links, vocabulary preview, notes, work submissions rosters, grading rosters, confirm dialogs. **Highest shared-role risk.** |
| 8 | `/vocabulary` | Vocabulary — `src/features/dictionary/pages/Vocabulary.jsx` | Admin + teacher | Hidden route (still active) | 368 | Lesson select + level badge, bulk import textarea + import button, search, add-one-word, vocabulary list/table, edit modal. |
| 9 | `/exams` | Exams — `src/features/exams/pages/Exams.jsx` | Admin + teacher | Yes | 579 | Header + New exam form (title/description/lesson/level/deadline/max score/files), exam list, results view, grading roster, countdown utilities. |
| 10 | `/homework` | Homework — `src/features/homework/pages/Homework.jsx` | Admin + teacher | Yes | 630 | Header + New homework form (title/description/lesson/level/due date/files), homework list, grading roster with status filter, written-answers manual review, "All submissions (Homework + Submit Work)" roster grouped by level. |
| 11 | `/certificates` | Certificates — `src/features/certificates/pages/Certificates.jsx` | Admin + teacher (admin-only template status + issue form) | Yes | 411 | Certificate template status cards (Student of Week/Month), issue form (student, title), search + level/student/type filters, issued certificate list with edit/reissue/delete + confirm dialog. |
| 12 | `/rankings` | Rankings — `src/features/rankings/pages/Rankings.jsx` | Admin + teacher (role-specific sections) | Yes | 1042 | Level Leaderboard (level tabs + Class/Week/Month/All Time + period navigation + tables), Class Score entry per level/date, Add Points form, links to manual class score entry. |
| 13 | `/rankings/manual-entry` | Monthly Class Score Management — `src/pages/ManualClassScoreEntry.jsx` | Admin (reached from Rankings) | via Rankings | 636 | Back link, month navigation, week-grouped scheduled class days with status (Not Entered/Entered/Upcoming), review-before-saving step. |
| 14 | `/game-results` | Game Results — `src/features/games/pages/GameResults.jsx` | Admin + teacher | Yes | 394 | Blue gradient hero with time tabs (Today/This Week/This Month/All Time), 4 KPI cards, 3 leaderboard tables / empty states. |
| 15 | `/dictionary-admin` | Dictionary Performance — `src/features/dictionary/pages/DictionaryAdmin.jsx` | Admin + teacher | Yes | 334 | 6 KPI tiles, filters (level pills, "Needs attention only"), sortable wide student performance table with View action, student detail panel/modal with dictionary words table. |
| 16 | `/recognition` | Recognition — `src/features/rankings/pages/Recognition.jsx` | Admin only | Yes | 454 | Week/Month award tabs, period navigation, 4 level candidate cards, finalize winner action, existing awards list with revoke modal + reason. |
| 17 | `/reports` | Reports — `src/features/reports/pages/Reports.jsx` | Admin only (role-guarded) | Hidden route (still active) | 338 | 8 report tabs (Attendance, Payment Collection, Exams, Homework, Lesson Progress, Certificates, Points, Student Coverage), level/from/to filters, Export PDF, report table. |
| 18 | `/online-test-analytics` | Online Test Analytics — `src/features/onlineTests/pages/AdminOnlineTestAnalytics.jsx` | Admin only (role-guarded) | Yes | 604 | 3 tabs (Overview, Student Results, Performance Ranking), search/level/test filters, overview test cards, student results table, ranking table, student detail modal. |
| 19 | `/placement-review` | Placement Test review — `src/features/placementTest/pages/PlacementReview.jsx` | Admin + teacher (scoped) | Yes | 591 | Search + group/estimated CEFR/review status filters, attempt list, detail view with skill breakdown, answers, review form (submit review). |
| 20 | `/reading-analytics` | Reading Analytics — `src/features/reading/pages/ReadingAnalytics.jsx` | Admin + teacher; **staging-only feature flag** (`VITE_READING_PREVIEW`) | Yes only when flag on | 300 | Level tabs, KPI tiles, tables, detail modal. Not in Production bundle today. |
| 21 | `/settings` | Settings — `src/features/settings/pages/Settings.jsx` + `features/settings/components/*` | Admin + teacher/student (admin mode) | Yes | 169 (+ ~700 in child forms) | Accordions: Appearance (Typography website font + preview, Theme light/dark/system), Account & Security (change password), Notifications, Administration (create user, bulk create student accounts, teacher group assignments). |

Route-disabled / hidden code (not active; do not re-enable in this project): `/reminders`, `/files`, `/ai-assistant`, `/chat`, `/avatar`, `/vocabulary` nav item hidden but route active.

Overlays/dialogs used across admin screens: `ConfirmDialog` (two implementations), `ImportModal`, `StudentForm` modal, `StudentAchievementsModal`, `HomeworkGradingRoster` / `HomeworkAnswerReview`, `ExamGradingRoster` / `ExamResultsView`, `LessonWorkReviewRoster`, `PdfViewer`, `LessonJumpMenu`, Payments modals, Groups modals/roster sheet, Recognition revoke modal, Dictionary detail panel, Online Test student detail modal, Placement review detail, Settings accordions.

Teacher-visible screens (same component as admin; visual work must be admin-role-scoped so teacher UI stays unchanged): Dashboard (separate TeacherDashboard branch already), Students, Attendance, Lessons, LessonHub, Vocabulary, Exams, Homework, Certificates, Rankings, Game Results, Dictionary Admin, Placement Review, Reading Analytics, Settings. True admin-only screens: Groups, Payments, Recognition, Reports, Online Test Analytics.

---

## 3. Current authenticated Staging screenshots

Captured on staging preview `dpl_9vuFXv12VvWHDsN6fA5zPJfQ58m9` (same commit `c93f60c`) with the existing authorized staging admin test account (`stg-admin-dashboard-test@daveacademy.app`, credentials not stored in repo):

- Folder: `C:\Users\miste\AppData\Local\Temp\opencode\admin-redesign\shots\`
- 19 routes × 3 modes (missing one was re-captured): `m390` light (390×844), `d1280` light (1280×900), `m390-dark` dark.
- File naming: `{m390|d1280|m390-dark}__{route}.png`; route keys: dashboard, students, groups, payments, attendance, lessons, exams, homework, certificates, rankings, recognition, game-results, online-test-analytics, placement-review, dictionary-admin, settings, reports, vocabulary, manual-entry.
- Machine-readable capture data: `shots\report-m390.json`, `report-d1280.json`, `report-m390-dark.json`.
- Touch/typography audit output: `C:\Users\miste\AppData\Local\Temp\opencode\admin-redesign\` scripts + logs; key numbers below.

Measured on 390px mobile (staging, light):
- Page-level horizontal overflow: **none** (`scrollWidth == clientWidth`) on all 19 routes; internal scrollers exist (Payments chips, wide tables).
- Interactive targets under 44px (buttons, links, inputs, selects, textareas): Students 99/99, Payments 80/86, Lessons 631/735, Rankings 30/30, Dictionary Admin 41/41, Recognition 5/5, Game Results 5/5, Reports 13/13, Manual Entry 19/19, Certificates 7/7, Groups 7/7, Settings 3/11, Placement Review 5/5, Vocabulary 5/6, Online Test Analytics 4/17, Attendance 4/79, Exams 2/2, Homework 2/2, Dashboard 1/12 (shell menu button only).
- Tiny text (<12px) examples: Lessons 312 nodes, Attendance 23, Payments 21, Dictionary Admin 18, Manual Entry 14, Dashboard 13 (approved 11px section labels), Game Results 4.
- Ellipsis-truncated text nodes: Students 23 (long names), Dictionary Admin 7 (table cells), Settings 1.
- Shell note: the shared mobile header hamburger is 32×32px on every admin page.

---

## 4. Extracted premium design standards (approved live Dashboard)

Source of truth: live `adminDashboard.css` / AdminDashboard JSX in `Dashboard.jsx` at `c93f60c`; matches the owner-approved prototype tokens (`FINAL-hybrid-B-A-C.html`). Prototype `--bg:#F7F8FA` is not applied live — the live dashboard uses a transparent page background over the app's global `bg-paper` (#F5F6F8 light), so do not add a new page background for the dashboard.

### 4.1 Color tokens (light)
| Token | Value | Use |
|---|---|---|
| font | `'DM Sans', system-ui, -apple-system, Segoe UI, sans-serif` (Google font 400/500/600/700) | all dashboard scope text |
| surface | `#FFFFFF` | cards, panels, inputs |
| surface2 | `#FCFCFD` | count pills, subtle fills |
| text | `#18212B` | headings, values, names |
| muted | `#667085` | labels, meta, summaries |
| muted2 | `#8A94A3` | section labels, icons, small captions |
| line | `#E8EBF0` | card/input borders, masthead rule, section rules |
| line2 | `#EEF1F5` | list row dividers, bar tracks |
| accent | `#4F6EF7` | primary action fill, active time |
| accent-soft | `#F2F5FF` | icon square background |
| accent-ink | `#3D5CE6` | links, icon color |
| good / soft | `#1F9D7C` / `#ECF8F4` | success |
| bad / soft | `#D9534F` / `#FBF1F0` | danger/overdue |
| warn / soft | `#D18A00` / `#FCF7EA` | warning |
| shadow | `0 1px 2px rgba(16,24,40,.04)` | card elevation (near-flat) |
| radius | `16px` cards; `12px` actions/inputs; `999px` pills | |

### 4.2 Color tokens (dark, `[data-theme="dark"] .admin-redesign`)
surface `#171F2B` · surface2 `#192233` · text `#EDF2F8` · muted `#9AA8B8` · muted2 `#7F8DA0` · line `#263246` · line2 `#22304A` · accent `#8BA2FF` · accent-soft `#1C2742` · accent-ink `#A8B8FF` · good `#5DD4B4` / `#183430` · bad `#F07A70` / `#3A2428` · warn `#F2C46D` / `#3A311C` · shadow `0 1px 2px rgba(0,0,0,.2)`.

### 4.3 Typography & spacing
- Masthead: bottom padding 18px, 1px `line` rule, margin-bottom 18px.
- Eyebrow: 12px / 500 muted; H1 30px / 1.12 / 700 / -0.025em (26px ≤720px); summary 14px muted (13px ≤720px).
- Section label: 11px / 700 / 0.08em uppercase muted2, flex with trailing 1px line; section top margin 24px.
- KPI label 12px / 500 muted with 16px outline icon (muted2); KPI value 32px / 1 / 700 / -0.03em tabular-nums (28px ≤720, 24px ≤390); unit 13px / 600 muted; meta 12px / 1.45 muted.
- Panel title 14px / 700; panel sub 12px muted; panel icon 30×30 rounded 8px accent-soft with 15px icon.
- Row name 13px / 600; detail 12px muted; value 12px / 700 tabular nowrap; list row padding 11px 0 with 1px line2 top divider (first row none).
- Link 12px / 700 accent-ink, min-height 44px inline-flex; count pill 12px / 700, 999px radius, 4px 9px padding.
- Money 28px / 700 / -0.02em tabular (24px ≤390); bars label 11px / 600 muted; bar value 10px muted2; time 12px / 700 accent min-width 54px.
- Spacing: KPI grid gap 14px (10px ≤720), panels padding 18px (16px ≤720, 14/12px KPI ≤390), actions gap 10px (8px ≤720).

### 4.4 Component patterns
- Cards: surface + 1px line + 16px radius + 1px shadow; no heavy drop shadows, no gradient cards.
- Primary action button (`ar-action primary`): min-height 48px, 12px radius, accent fill, white 13px/600 text, 16px icon; secondary: surface, 1px line, same geometry, hover border `#C9D4F7`.
- Select: min-height 44px, 12px radius, 1px line, 13px/500, custom chevron 12px inset.
- KPI grid 4-col → 2-col ≤1100 → 2-col compact ≤720; actions 4-col → 2-col; attention grid 3-col → 1-col ≤1100; split 1.1fr/.9fr → 1fr; finance bars 180px tall (160px ≤720), track line2 radius 8, fill vertical gradient `#7F9BFF → #4F6EF7`, labels under bars.
- Disclosure `<details class="ar-more">`: summary min-height 52px, card border/radius, 14px/700 title with muted hint; muted body.
- Tables inside approved dashboard: 13px font, uppercase 11px/600 muted2 header, padding 8px 4px, 1px line2 row dividers, 10px health dot.
- Icons: lucide outline, 16px in labels/actions, muted2 default, accent-ink on secondary action, white on primary.
- Motion: none beyond hover color/border; global reduced-motion rule respected.
- Breakpoints: 1100px (grids collapse), 720px (typography/padding compact), 390px (KPI value 24px). Mobile-first verification at 320/360/375/390/430/768/1280/1440.

---

## 5. Current visual inconsistencies across admin sections

1. **Two design languages.** Only Dashboard uses DM Sans + `#4F6EF7` accent + flat 16px bordered cards. Every other admin screen is legacy Tailwind: Plus Jakarta Sans (`--font-app`), `bg-white rounded-xl shadow-card`, `brand-600` (#3D5CE6) buttons, `text-ink/50` subtitles. So the first screen after login (approved) and every subsequent screen look like different products.
2. **Headings inconsistent.** Dashboard H1 30px/700/-0.025em DM Sans; other pages `font-display text-2xl font-bold` in Plus Jakarta Sans; Placement Review and Dictionary Admin use `text-lg`/`text-xl font-semibold` on mobile; Settings uses `mb-4 sm:mb-6` which triggers the global ≤640px header rule shrinking H1 to 1.125rem, others use `mb-3`/`mb-4` and escape it. Section labels: uppercase muted2 with rule (dashboard) vs uppercase `text-[11px]` muted40 (Payments), `text-sm font-bold uppercase tracking-wide text-ink/50` (Exams), `text-sm font-bold` (Groups) etc.
3. **Buttons and touch targets.** Dashboard actions are 48px with 44px minimum links. Other pages: primary buttons ~36–40px high (`py-2 text-sm`), tiny inline actions 24–28px (Groups "edit" 57×24, Rankings level pills 28×24, Manual Entry calendar arrows 28×28, Game Results time pills 25px, Mobile Students action icons, dropdown/chips 28px). At 390px, the touch audit found 99/99 Students controls, 80/86 Payments, 631/735 Lessons, 41/41 Dictionary Admin, 30/30 Rankings under 44px; the shell hamburger itself is 32×32.
4. **Cards/surfaces.** Dashboard: 16px radius, 1px `#E8EBF0`, 1px shadow. Others mix `rounded-xl` (12px), `rounded-2xl` (16px), `shadow-card`, nested cards, colored left-border KPI strips (Game Results), blue gradient hero (Game Results), tinted/colored KPI backgrounds (Dictionary Admin grey tiles), and doubled panels.
5. **Dark mode token mismatch.** Dashboard has its own dark tokens (`surface #171F2B`, page transparent → global `#0B1220`). Legacy pages rely on the generated `index.css` dark remaps (`bg-white → #16213A`, `bg-paper → #0B1220`, brand soft colors) and hardcoded gradients/white surfaces — two different dark palettes and different surface colors/elevation. Settings typography preview card is fixed-white even in dark mode. Any new admin-scoped system must provide one coherent dark token set matching Dashboard.
6. **Forms.** Dashboard select: 44px, radius 12, border `line`, 13px/500. Legacy `.input`: 34px high at 390px (global phone rule cuts py-2 → py-1.5), radius 8, border `ink/15`, 14px, plus scattered raw inputs with ad-hoc classes (`rounded-lg border-ink/10 bg-white py-2 ...`). Search inputs differ in icon size/inset; date inputs browser-native; no unified focus/disabled/invalid styling inside admin scope.
7. **Tables vs cards.** Students desktop table has 10+ columns in an `overflow-x-auto` card — at 1280px the right columns (Website status/actions) are cut off until horizontal scroll. Dictionary Admin squeezes 12 columns into the card with 11px uppercase headers and 7 truncated names. Payments uses stacked cards with 11px uppercase metadata and dense rows. Rankings has two tables with sticky first column. No shared table/card pattern and no shared mobile fallback; Long student names truncate with ellipsis on mobile Students (23 nodes) and Dictionary Admin (7 nodes), violating the "readable long student names" requirement.
8. **Payments visual density.** 19 `text-[11px]`, 8 `uppercase`, 5 inline styles; filter chips row is horizontally scrollable and clipped at the right edge on 390px ("No p…") with no clear scroll affordance; KPI tiles (4-up) become 2-up with tiny labels, progress bars use red/green hardcoded colors; bulk action bar and per-student Record Payment button dominate each row.
9. **Empty/error/loading states.** Mixed: bare white cards with `No exams yet`, soft rose error banners (Placement Review), red plain text "Could not load answers for review." (Homework), skeletons (Online Test Analytics/Placement), legacy spinners. No shared empty/error styling matching the Dashboard's muted `.ar-muted`/bordered panels.
10. **i18n coverage is uneven.** Dashboard, Students, Groups, Payments, Attendance, Exams, Homework, Online Test Analytics, Placement Review, Reading Analytics, Settings use `useTranslation`; **zero i18n calls** in Lessons, Lesson Hub UI fragments, Vocabulary, Certificates, Rankings, Manual Class Score Entry, Game Results, Dictionary Admin, Recognition, Reports (hardcoded English). Uzbek strings are longer — visual redesign must test both languages, and pages with hardcoded English cannot display Uzbek without approved copy/i18n additions.
11. **Grade/pill components duplicated.** `Badge` (feature) vs Tailwind inline pills vs `StatusPill` (legacy + shared copies); pills are 10px/11px uppercase in some screens, normal case 12px in others; semantic colors come from tailwind palette (`emerald`, `red`, `amber`) in legacy screens vs Dashboard's tuned `good/bad/warn` tokens.
12. **Charts.** Dashboard bar chart: flat line2 track + accent gradient, 180px height, 11px labels. Other pages use colored progress bars of varying heights/radii (`h-1`, `h-2`, `h-3.5`), inline widths, colored text percentages; no shared chart styling.
13. **Mobile header/H1/scroll.** Global phone density rule in `index.css` targets utility-class patterns (`main header[class*="mb-5"] h1` etc.) so only some pages shrink; dashboard masthead is exempt. Several screens use horizontal internal scrollers (lessons list is enormous: 735 interactions and 312 tiny-text nodes on mobile).
14. **No page-level horizontal overflow** was measured on any route at 390 or 1280 in staging — preserve this property.

---

## 6. Proposed reusable, admin-scoped design system

### 6.1 Scoping (non-negotiable)
- Introduce a new admin-only scope class (working name `.admin-ui`) applied by the app shell **only when `role === 'administrator'` and the route is not `/` Dashboard**. AppShell/RoutedContent already has access to `role` and `useLocation`; this is the only shared-shell change and must be gated so teachers/students get byte-identical markup/styles. Alternatively each admin page root receives the class via a role prop/check — decide in Phase 2; shell-level gating is fewer edits.
- Never edit `adminDashboard.css` or the AdminDashboard JSX/CSS classes; Dashboard remains the pixel reference. Do not let `.admin-ui` rules match `.admin-redesign` descendants.
- Never modify `src/index.css`, `tailwind.config.js`, global `.input`, `.shadow-card`, dark remap rules, or shared Nav/Portal styles. All new CSS lives in a new admin-scoped stylesheet (e.g. `src/features/admin/theme/adminTheme.css`), variables prefixed `--adm-*`, classes prefixed `adm-` (or `admin-ui` scoped selectors).
- Shared components used by students/teachers are not restyled at source; where an admin page needs a premium variant, pass an additive `className`/`tone="adm"` via wrapper or use the new admin primitives around existing content.

### 6.2 Tokens
Adopt the exact Dashboard tokens (section 4.1/4.2) as `--adm-*` variables in `.admin-ui`, with dark values under `[data-theme="dark"] .admin-ui` (and `.dark` fallback). Page canvas remains global `bg-paper` / dark `#0B1220`; surfaces `--adm-surface`, lines `--adm-line`, accent `#4F6EF7` / dark `#8BA2FF`, semantic good/bad/warn pairs, radius 16/12/999, shadow 1px. Typography: `'DM Sans'` inside `.admin-ui` only (include the Google Fonts import in the admin stylesheet so deep links to non-Dashboard admin pages also get it); sizes/weights/letter-spacing as section 4.3. Spacing scale 4/8/10/12/14/16/18/24 with card padding 18 (16 mobile) and section margin 24. Minimum touch target 44px for all interactive controls (48px for primary actions), 44×44 for icon buttons.

### 6.3 Primitive components (presentational only, `src/features/admin/ui/`)
- `AdminPageHeader` — optional date eyebrow, H1, muted summary, right-side action slot (48px actions).
- `AdminSectionLabel` — 11px uppercase muted2 label with trailing rule (matches `.ar-slabel`).
- `AdminCard` / `AdminPanel` — surface, border, radius 16, optional header with icon square, title/sub, count pill, link/action.
- `AdminStat` / `AdminStatGrid` — label + icon, large tabular value, unit/meta; 4→2→2 grid.
- `AdminButton` (primary/secondary/ghost/danger, min-height 48/44), `AdminIconButton` (44×44), `AdminLinkAction`.
- `AdminFilterBar` + `AdminInput` / `AdminSelect` / `AdminSearch` / `AdminTextarea` — 44px height, radius 12, line border, 13px/500, focus ring from accent, consistent chevron/search icon; filter chips (`AdminChip`) 44px tall on mobile or wrap into grid rather than clipped scroller.
- `AdminTabs` — Dashboard-style active state (accent fill white text or surface pill), 44px targets, horizontally scrollable only when necessary with visible affordance.
- `AdminBadge` / `AdminCountPill` — semantic tones using `--adm-good/bad/warn` + soft pairs; no arbitrary rainbow Tailwind colors.
- `AdminTable` — responsive pattern: desktop table inside card with 1px line2 row dividers, 13px cells, 11px uppercase muted2 headers, sticky name column when needed, internal horizontal scroll contained with scrollbar/affordance; mobile card/list fallback with full names wrapping (no `truncate`), tabular numbers, 44px row actions.
- `AdminModal` / `AdminSheet` — surface, radius 16 (bottom sheet on mobile), scrim consistent with existing modals, header 14–16px/700, action row with AdminButton; preserve every existing focus trap/Escape/onClose/aria attribute.
- `AdminEmptyState`, `AdminErrorBanner`, `AdminSkeleton` — muted centered card / soft bad banner / line2 skeleton using admin tokens.
- `AdminProgress` / `AdminBarChart` — line2 track radius 8 + accent gradient fill, tabular labels; preserve existing data/props.
- `AdminDisclosure` — details/summary 52px min-height card matching `.ar-more`.

### 6.4 Implementation rules
- Prefer replacing visual `className` values and wrapper elements over deep descendant overrides; any CSS bridge for legacy utility markup must be scoped under `.admin-ui` and use `:where()` low-specificity so page-level premium classes win.
- No business logic, handlers, state, effects, queries, calculations, permissions, route paths, labels/data, DOM keys, or conditional rendering may change; only JSX element types/classes around content. Preserve all props passed to shared components.
- Mobile-first: design at 390px first, verify 320/360/375/390/430/768/1280/1440; no page horizontal overflow; no clipping; long names wrap; amounts use tabular-nums and keep 24px+ monetary value on mobile; check fixed header/drawer/modal overlap and bottom padding (`main` already has `pb-24 md:pb-8`; admin has no bottom nav — verify modals/bottom sheets don't collide with viewport bottom).
- Both themes: inherit `data-theme="dark"` via admin tokens; verify every screen in light+dark.
- Both languages: use existing translation keys; new chrome uses existing keys where available and new keys added to `en`/`uz` only with Phase 2 approval (flag: 9 screens currently have no i18n — see section 8).

---

## 7. Section-by-section implementation plan

Phase 2 first delivers isolated prototypes (fictional data, all controls present) for owner approval — representative set: **Students, Payments, Attendance, Lessons, Homework, Exams, Reports, Settings** plus discovered **Groups, Lesson Hub (admin-only), Vocabulary, Certificates, Rankings, Manual Class Score Entry, Game Results, Dictionary Admin, Recognition, Online Test Analytics, Placement Review, Reading Analytics (flag-off in prod; prototype optional)**. Prototypes are static HTML/JSX mock pages under a docs/temp folder, opened automatically in the owner's browser, using the tokens above, at 390 and desktop, light/dark, EN/UZ. Only after approval are real pages changed.

| Wave | Sections | Approach | Complexity |
|---|---|---|---|
| 0 | Foundation | Add `.admin-ui` shell gate (admin role, non-Dashboard), `adminTheme.css` tokens + DM Sans import, primitives + responsive rules, visual regression checklist (screenshot diff against staging baseline, 8 widths, light/dark, EN/UZ), ensure Dashboard unchanged. | Medium |
| 1 | Students; Payments; Attendance; Exams; Homework | Prototype + implement first: admin header, filter bar (44px controls, wrapping chips), responsive table→cards with wrapping names, semantic status badges, KPI tiles, 48px actions, modal/sheet restyle. Payments: highest effort — preserve overview, group breakdown, CSV, bulk, history, record-payment modals; mobile amounts readable, no 11px uppercase, chips wrap. Attendance: level tabs + date/month filters + KPI row + roster cards with 44px Present/Late/Absent segmented controls. Exams/Homework: form cards, list cards, grading roster/review panels restyled via admin-scoped wrappers; preserve roster logic. | High (Payments, Students, Lessons-like lists) |
| 2 | Lessons; Lesson Hub; Vocabulary; Dictionary Admin; Placement Review | Lessons: header/action + curriculum progress card + filter toolbar + long list rows (wrapping titles, 44px row actions/menus instead of 735 tiny controls packed; keep all row actions). Lesson Hub: **admin-scope only** wrapper; do not alter student `/my-lessons/:id` or teacher rendering; restyle header/tabs/PDF frame/side cards/rosters; largest shared-component risk — may be split into sub-pass. Vocabulary: compact form card + list + edit modal. Dictionary Admin: 6 KPI tiles → premium KPI row; filter card; wide table responsive pattern with full names; detail panel restyle. Placement Review: filter card, list cards, detail/review panels, error banner tokens. | High (Lessons, Lesson Hub, Dictionary Admin) / Medium (Vocabulary, Placement) |
| 3 | Rankings; Manual Class Score Entry; Certificates; Recognition; Game Results; Online Test Analytics; Reports | Rankings: two-card layout (leaderboard tabs/period nav + Class Score card + Add Points) with admin header, premium tabs/tables, 44px level/period pills; preserve teacher/admin differences. Manual Entry: month nav 44px buttons, week cards, status pills, review step. Certificates: template status cards, underline-free forms, issue form card, filter row, table/cards. Recognition: tab pills, period nav, level candidate cards, award/revoke modal restyle. Game Results: replace gradient hero with standard admin header + premium KPI row and tables (time filter as AdminTabs); keep read-only. Online Test Analytics: tabs, filters, test cards as panels, detail modal, skeleton/error restyle. Reports: tab bar scroll/wrap, filter card, export button, report table card (PDF export output unchanged). | Medium–High (Rankings, Online Test Analytics) / Medium (others) |
| 4 | Groups; Settings; Reading Analytics (conditional) | Groups: header + academy levels card + custom groups cards/empty state + roster sheet/modals. Settings: accordion cards premium styling, typography preview/theme selector, password form, admin create/bulk user forms, teacher group assignments — shared with teacher/student (role-gated admin scope only). Reading Analytics: apply only if flag enabled; low priority. | Medium–High (Settings forms, Groups) / Low–Medium (Reading) |
| Locked | Dashboard `/` | No visual changes; verify pixel parity before/after each wave. Reference implementation for all tokens/primitives. | None |

Overall ordering driver: owner's phone usage → Wave 1 leads with highest daily-use mobile screens and fixes 44px/touch/readability issues; shared components risk is isolated via admin scope before touching any teacher-shared page.

---

## 8. Shared-component risks and safeguards

1. **Global styles/utilities**: `src/index.css` contains base `.input`, focus ring, phone density overrides, and 220+ `[data-theme="dark"]` remaps that every role consumes. Do not edit. New admin styles must be `.admin-ui`-scoped and rely on `--adm-*` tokens.
2. **Shared components imported by student/teacher screens** (verified import graph):
   - `components/Badge.jsx` (11 importers incl. homework/lessons portal), `components/Panel.jsx` (+ `shared/components/Panel.jsx`), `components/StatCard.jsx` (+ shared copy), `components/StatusPill.jsx` (+ shared copy; used by MyExams/MyProgress/PortalHome), `components/Skeleton.jsx` (17 importers incl. student files), `components/ErrorBanner.jsx` (13 importers), `components/ConfirmDialog.jsx` (+ shared copy; OnlineTestRunner, FileManager), `components/SectionLabel.jsx`/`QuickActions.jsx` (also PortalHomeV3/MyProgress), `components/PdfViewer.jsx` (LessonHub + MyLessons), `features/lessons/components/LessonJumpMenu.jsx`, `features/exams/components/ExamCountdown.jsx` (MyExams + PortalHome), `features/onlineTests/...`, `features/reading/components/LevelBadge.jsx` (student reading), `shared/components/StatusPill.jsx` (HomeworkCard/MyHomework), `features/settings/components/TypographySettings.jsx`/`ThemeSettings.jsx`/`ChangePasswordForm.jsx` (student/teacher Settings), `features/students/components/StudentForm.jsx` (Students only), `features/students/components/CreateUserForm.jsx`/`BulkCreateStudentAccounts.jsx` (Settings admin/teacher), `components/HomeworkGradingRoster/ExamGradingRoster/LessonWorkReviewRoster` (LessonHub + admin homework/exams), `features/homework/components/HomeworkAnswerReview.jsx` (also legacy `components/HomeworkAnswerReview.jsx`), `features/exams/components/ExamResultsView.jsx` (also `components/ExamResultsView.jsx`).
   - Safeguard: never restyle these internals for admin benefit; wrap in admin-scoped containers or add an additive class prop passed only from admin pages. Verify student portal + teacher role screenshots unchanged.
3. **Same component, multiple roles**: `LessonHub.jsx` serves `/lessons/:id` (admin/teacher) and `/my-lessons/:id` (student) via `useAuth().role`; Dashboard.jsx picks AdminDashboard vs TeacherDashboard by role; Students, Certificates, Attendance, Rankings, Homework, Exams, Settings, Placement Review, Reading Analytics have role-dependent branches/gates. Admin scope must be applied only for `role === 'administrator'` so teacher views and student portal stay visually identical. Do not remove existing role conditionals.
4. **Duplicated legacy component copies**: `src/components/{Panel,ConfirmDialog,StatCard,StatusPill,Skeleton,ErrorBanner,ImportModal,RouteErrorBoundary}.jsx` vs `src/shared/components/*` (not identical), plus `components/HomeworkGradingRoster` vs `features/homework/components/HomeworkGradingRoster`, `components/ExamGradingRoster` vs `features/exams/components/ExamGradingRoster`, `components/HomeworkAnswerReview` vs feature copy, `components/ExamResultsView` vs feature copy, `components/StatCard` vs `shared/components/StatCard`. Project rule report (CLAUDE.md): **Problem** — duplicate component implementations with divergent styles (e.g., admin pages import a mix: Groups/GameResults import `shared/components`, most others import `components`); **Why it costs** — duplicated CSS/JSX bloat, inconsistent visuals, two places to fix; **Recommended** — do not consolidate in this visual-only project unless approved; when implementing admin primitives, avoid adding a third copy; log for later cleanup; **Priority** Medium; **Defer** until after redesign or handle only if needed for consistency.
5. **Parallel session / other scopes**: My Achievements mobile optimization (`redesign/my-achievements-mobile` at `C:\Users\miste\dave-english-academy-achv-mobile`) is separate; do not touch its branch/worktree or `features/certificates/pages/MyAchievements.jsx`, `components/StudentAchievementsModal` internals unless needed (it is used by Students admin modal — restyle the modal wrapper only if unavoidable, preserve contents). Student pages (`src/pages/portal/*`, `PortalHomeV3`, `PortalNav`) and TeacherDashboard are out of scope and must render unchanged.
6. **Auth/permissions**: Do not touch `AuthContext`, `AuthGate`, route guards, `role` logic, RLS, Supabase functions, or `storageBridge`. Visual wrappers must not assume role beyond the class gate; preserve all existing `isAdmin`/`isTeacher` conditional UI (do not show/hide info).
7. **Data/calculations**: Payments totals/collection rate/outstanding, Attendance stats, Rankings points/scores, Reports datasets, Dashboard metrics are computed in existing code; restyle only presentation. Do not change `formatUZS`/`format` output or table sorting/filtering state.
8. **Modals/accessibility**: Preserve `role="dialog"`, `aria-modal`, labels, `autoFocus`, Escape handling, body scroll lock, backdrop click behavior, and z-index layering (mobile header z-30, drawer z-50, modal overlay must remain above header). Re-test modal open/close and form submit visually only.
9. **i18n**: 9 admin screens have zero translation calls (Lessons, Vocabulary, Certificates, Rankings, Manual Class Score Entry, Game Results, Dictionary Admin, Recognition, Reports; LessonHub partial). Adding translations for existing hardcoded copy is a content change and must be owner-approved separately; Phase 2 prototypes should show EN/UZ labels for any new chrome/design-system labels and flag existing English-only labels. Do not translate via CSS.
10. **PWA/service worker & environments**: Staging preview allows `VITE_READING_PREVIEW=true`; Production omits it. Build/test with the staging preview and staging env; cached service worker can serve old chunks (verify with fresh context/disable SW during screenshots as needed). No production deploy or merge.

---

## 9. Existing bugs observed (reported only — not fixed)

- **Dashboard i18n keys missing**: `todaysScheduleTitle` and `noUpcomingExams` rendered literally on staging dashboard; `src/locales/en/dashboard.json` and `src/locales/uz/dashboard.json` contain `upcomingExamsTitle`/`noLessonsToday` but not these two keys. (Visual impact: raw key text in the approved Dashboard's schedule panel.)
- **Payment alert rows show "undefined · A"**: staging Dashboard "Payment alerts" list renders `undefined` as student name (data mapping in alert source likely differs from `full_name`); staging also shows "Payment alerts count 17" with mismatched data. Do not fix in this project unless approved as separate bug.
- **Staging nav label "Reading"** appears because the staging preview build enables `VITE_READING_PREVIEW`; Production does not include the route/nav item. Expected env difference, not a bug.
- **Global mobile header hamburger 32×32px** (below 44px touch guideline) shared by admin/teacher mobile shell. Redesign can address only within approved admin scope/decision, since header is shared app shell.
- **Duplicate legacy/shared component copies** — see section 8 item 4 (token/complexity issue, Medium, deferred).
- **Staging-only data**: staging uses synthetic test student names/zero amounts; visual checks for long names/amounts should also use the Phase 2 fictional prototypes with realistic long Uzbek/English names and large UZS amounts.

---

## 10. Safety confirmation

- No application code modified (`git status` on worktree clean except this docs report; only docs added).
- No database changes, no migrations, no security/auth changes, no financial calculation changes, no feature additions/removals, no unrelated bug fixes.
- No merge into main, no Production deployment, no destructive Git operations.
- Existing staging admin test account reused; no accounts created.
- My Achievements branch/worktree untouched; student and teacher interfaces untouched.
- Phase 1 stops here. Awaiting owner approval of this plan before Phase 2 prototypes.
