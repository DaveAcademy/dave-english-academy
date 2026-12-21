# Student Account Premium Redesign — Investigation & Design Proposal

Date: 2026-12-21  
Session: Student Account — Premium Visual Design  
Branch / worktree: edesign/student-account-premium-glass / C:\Users\miste\AppData\Local\Temp\opencode\student-premium-glass  
Baseline: 429e130 (ix: resolve admin review load failures for homework and placement) — matches expected production commit.  
Production URL checked: https://dave-english-academy.vercel.app (HTTP 200, 2026-12-21).  
Live baseline note: production responds; local baseline is on the expected commit 429e130. No production changes made.

## Scope / guardrails

- Investigation + 3 dashboard concepts only. **No full redesign implemented.**
- No DB/RLS/permission changes. No Production deploy. No real student record modifications.
- Admin/teacher designs untouched. Shared components flagged for scoped handling.
- Protected: approved My Achievements mobile layout + monthly points correction.
- Credentials located locally (.claude / local JSON files) for authorized staging test accounts (A1/B/C exist; A missing). Credentials were not copied into git/report.

## 1. Complete student section inventory

### Shell / navigation (student)
| Surface | Source | Notes |
|---|---|---|
| Student shell | src/App.jsx | PortalSidebar (desktop) + PortalBottomNav (mobile) + "More" bottom sheet; max-w-6xl content; no student premium surface class yet. |
| Desktop sidebar | src/shared/components/PortalNav.jsx | Brand-600 ruled texture; grouped Lessons section; unread badge support. |
| Mobile bottom nav | src/shared/components/PortalNav.jsx | 4 primary tabs + More sheet (3-col grid). 44px-ish targets but visual style plain/legacy. |
| Mobile header | src/App.jsx (MobileHeader) | Shared; student mode shows logo/title only (no hamburger). |
| Route guard / inactive | src/App.jsx (InactiveAccountNotice) | Blocks inactive student UI. |
| Route error boundary | src/shared/components/RouteErrorBoundary | Keyed by pathname. |

### Student routes (actual inventory from src/App.jsx)
| Route | Component | Actual source | Status |
|---|---|---|---|
| / | PortalHomeV3 | src/pages/portal/PortalHomeV3.jsx | Active student home |
| /dashboard-v3 | PortalHomeV3 | same | Alias |
| /progress | MyProgress | src/pages/portal/MyProgress.jsx | Active |
| /my-exams | MyExams | src/features/exams/pages/MyExams.jsx | Active |
| /online-tests | OnlineTests | src/features/onlineTests/pages/OnlineTests.jsx | Active |
| /online-tests/:testId | OnlineTestRunner | src/features/onlineTests/pages/OnlineTestRunner.jsx | Active |
| /placement | PlacementTest | src/features/placementTest/pages/PlacementTest.jsx | Active |
| /placement/attempt/:attemptId | PlacementRunner | src/features/placementTest/pages/PlacementRunner.jsx | Active |
| /iq-brain/* | redirect to / | — | Disabled/redirect |
| /reading | ReadingLibrary | src/features/reading/pages/ReadingLibrary.jsx | Feature-flagged (VITE_READING_PREVIEW) |
| /reading/:exerciseId | ReadingExercise | src/features/reading/pages/ReadingExercise.jsx | Feature-flagged |
| /my-homework | MyHomework | src/features/homework/pages/MyHomework.jsx | Active |
| /my-lessons | MyLessons | src/features/lessons/pages/MyLessons.jsx | Active |
| /my-lessons/:id | LessonHub | src/features/lessons/pages/LessonHub.jsx | Active, **shared admin/teacher/student** |
| /my-vocabulary | MyVocabulary | src/features/dictionary/pages/MyVocabulary.jsx | Active (route exists; nav points to Dictionary/Games areas) |
| /dictionary | Dictionary | src/features/dictionary/pages/Dictionary.jsx | Active |
| /games | GameCenter | src/features/games/pages/GameCenter.jsx | Active |
| /word-scramble | WordScramble | src/features/games/pages/WordScramble.jsx | Active |
| /vocabulary-quiz | VocabularyQuiz | src/features/games/pages/VocabularyQuiz.jsx | Active |
| /word-match | WordMatch | src/features/games/pages/WordMatch.jsx | Active |
| /speed-challenge | SpeedChallenge | src/features/games/pages/SpeedChallenge.jsx | Active |
| /word-builder | WordBuilder | src/features/games/pages/WordBuilder.jsx | Active |
| /sentence-scramble | SentenceScramble | src/features/games/pages/SentenceScramble.jsx | Active |
| /hangman | Hangman | src/features/games/pages/Hangman.jsx | Active |
| /grammar-battle | GrammarBattle | src/features/games/pages/GrammarBattle.jsx | Active |
| /picture-quiz | PictureQuiz | src/features/games/pages/PictureQuiz.jsx | Active |
| /picture-word | PictureWord | src/features/games/pages/PictureWord.jsx | Active |
| /geography | Geography | src/features/games/geography/pages/Geography.jsx | Active |
| /geography/play | GeographyPlay | src/features/games/geography/pages/GeographyPlay.jsx | Active |
| /avatar | redirect to / | AvatarStudio.jsx exists | Hidden/redirect (unfinished) |
| /pet-collection | PetCollection | src/pages/portal/PetCollection.jsx | Active (route exists; nav hidden by comment) |
| /my-certificates | MyAchievements | src/features/certificates/pages/MyAchievements.jsx | Active (**protected**) |
| /my-ranking | MyRanking | src/features/rankings/pages/MyRanking.jsx | Active |
| /settings | Settings | src/features/settings/pages/Settings.jsx | Active, **shared** |
| /vocab-library | VocabLibraryPage | feature-flagged | Hidden behind preview flag |

### Related student-facing/embedded components
- src/features/certificates/pages/MyCertificates.jsx (4623B) exists but route uses MyAchievements.
- Achievement UI: src/features/achievements/components/* (BadgeShelf, BadgeCard, AchievementPetCard, StudentAchievementsPanel, Badge).
- Shared student UI: src/components/Panel.jsx, StatCard.jsx, SectionLabel.jsx, StatusPill.jsx, QuickActions.jsx, Skeleton.jsx, ErrorBanner.jsx, ProfileHeroCard.jsx.
- LessonHub subcomponents: src/features/lessons/components/* (also used by admin/teacher flows).

## 2. Visual quality & mobile usability ratings (code-review based)

Scale: 1–10 (10 = premium, mobile-perfect). Ratings are evidence-based code review; no real-device/browser QA run in this session.

| Section | Visual | Mobile | Evidence / notes |
|---|---:|---:|---|
| Student shell (sidebar + bottom nav + More sheet) | 6.5 | 7.5 | Functional and clear; legacy brand-600 sidebar / plain white bottom nav. More sheet is usable but not premium-glass styled. Bottom nav fixed with safe-area padding. |
| Home / Dashboard (PortalHomeV3) | 6.8 | 7.2 | Strong information architecture (greeting, next action, exams, missions, stats, quick actions). Visually plain white cards; no premium glass atmosphere; hero/CTA blocks feel utilitarian. |
| My Progress | 7.0 | 7.0 | Rich data sections, skeletons, overflow guards; dense and long; visually flat. |
| My Achievements (**protected**) | 7.2 | 7.8 | Clear overview + monthly history; mobile layout already approved. Keep structure/behavior intact. |
| My Homework | 6.5 | 6.8 | Functional but heavy (784 lines). Has skeleton/empty; moderate responsive classes. Needs calmer hierarchy and clearer submission states. |
| My Lessons | 6.7 | 6.8 | Good learning-surface structure (continue banner, filters, month groups). Crude signal shows no skeleton/empty markers; visually plain. |
| Lesson Hub (shared) | 6.0 | 6.2 | Very dense (1075 lines), many actions; shared with admin/teacher so high regression risk. Needs careful role-scoped visual pass only. |
| Dictionary | 6.5 | 6.5 | Useful tabs and search-first flow; dense controls; mobile can feel cramped. |
| My Vocabulary | 6.3 | 6.4 | Parallel to dictionary patterns; utilitarian. |
| Games hub | 7.0 | 7.4 | Good responsive signals, skeletons; card grid works. Needs premium-glass polish and clearer category hierarchy. |
| Individual games (12+) | 6.2 | 6.5 | Functional but inconsistent visual polish across game types; touch targets vary by game. |
| Rankings / My Ranking | 6.8 | 7.0 | Skeletons and responsive present; dense competitive data; needs clearer personal rank highlight. |
| Online Tests list | 6.4 | 6.8 | Simple, usable; plain. |
| Online Test runner | 6.3 | 6.6 | Functional flow; needs stronger focus/readability and mobile-safe controls. |
| Placement test / runner | 6.3 | 6.6 | Functional; plain and slightly clinical. |
| Reading Library / Exercise (flagged) | 6.0 | 6.3 | Preview-flagged, NO-GO history noted in project context; keep isolated. |
| Pet Collection | 6.8 | 7.0 | Large/feature-rich; visually playful but not aligned to premium glass. |
| Settings (shared) | 6.2 | 7.0 | Clear accordion sections; plain styling. Shared component - scope carefully. |
| Profile/identity surfaces | 6.0 | 6.5 | No dedicated student profile page; identity appears in header/hero/settings. |

## 3. Problems and improvement opportunities

### Visual / system
- No student-scoped premium-glass surface equivalent to admin's dmin-premium; student pages use plain white cards (g-white shadow-card) over default paper background.
- Token drift: old ink/paper/brand/active Tailwind tokens coexist with newer admin glass variables; student redesign should introduce a scoped student surface (e.g. student-premium) rather than global rewrites.
- Inconsistent card idiom and spacing across pages (already noted in prior audit docs).
- Status UI partially unified (StatusPill) but many pages still have local styling patterns.
- Typography hierarchy is functional but not premium/heroic; headings and KPI values need a consistent student display treatment.

### Mobile usability
- Bottom nav is practical but visually dated; More sheet is plain and can feel detached from premium identity.
- Dense pages (Homework, LessonHub, Dictionary, OnlineTest runner, MyProgress) risk cognitive overload on 320–390px.
- Some controls likely below/near 44px in dense flows (LessonHub, games, dictionary filters) — needs pass during implementation.
- Long lists/tables need consistent cardification on mobile (no horizontal overflow, no clipped names/actions).

### Learning experience
- Dashboard has the right data but lacks a single calm "do this next" focal point.
- Progress/achievements/rankings are split across pages; dashboard should summarize, not duplicate.
- Homework and exams need clearer urgency/state language (due soon, submitted, graded, missed) with consistent tones.
- Games and dictionary feel separate from learning journey; can be framed as practice.

### Localization / theme
- No dedicated student dark-theme glass mapping (admin has dark vars in dminPremium.css); student premium must define both.
- EN/UZ strings already flow through i18n; redesign must preserve keys and avoid hardcoded English in shared components.

### Accessibility
- Focus-visible exists globally (good). Need to preserve/extend for glass surfaces.
- Contrast must be checked for glass-on-gradient backgrounds, especially muted text in dark mode.
- Reduced-motion support exists globally (prefers-reduced-motion) — keep animations subtle.

## 4. Three interactive dashboard design concepts

Locally accessible prototypes (open in browser):
- docs/student-redesign/prototypes/concept-a-calm-premium-learning.html
- docs/student-redesign/prototypes/concept-b-engaging-academic-progress.html
- docs/student-redesign/prototypes/concept-c-dave-premium-glass-hybrid.html

Each prototype includes:
- realistic fictional student data (Sevara K., B1 Evening, Lesson 24, attendance/homework/exam/points)
- desktop + mobile viewport toggle (390px)
- light + dark theme toggle
- premium glass styling (DM Sans, glass cards, soft orbs/gradient, clear hierarchy)
- interactive controls (viewport/theme)

| Concept | Direction | Strength | Risk |
|---|---|---|---|
| A — Calm Premium Learning | Serene, spacious, low cognitive load | Best for stressed learners; very readable | May feel too quiet for gamified motivation |
| B — Engaging Academic Progress | Momentum, XP/rank/achievements forward | Strong motivation and energy | Can become busy if overused across all pages |
| C — Dave Premium Glass Student Hybrid | Admin-aligned glass DNA, balanced student hierarchy | Most consistent with approved admin identity; scalable to all student pages; clear next action + real data | Needs discipline to avoid copying admin density |

## 5. Recommended student design direction

**Recommend Concept C — Dave Premium Glass Student Hybrid** as the base, with Concept A's calm spacing and Concept B's selective motivation blocks.

Why:
- Directly matches approved Dave Premium Glass identity (same token language, DM Sans, glass surfaces, orbs, accent system, light/dark parity).
- Preserves the current dashboard's real-data strengths (next learning action, exams, missions, streak, achievements, progress stats) while making hierarchy clearer.
- Scales to non-dashboard pages: the same surface/card/button/input rules can be applied to Lessons, Homework, Dictionary, Games, Rankings, Settings.
- Lowest regression risk because it extends the established admin pattern into a student-scoped surface (student-premium) instead of inventing a new visual system.

Use A for: spacing, calm copy tone, reduced visual noise.  
Use B for: one motivation strip (streak/XP/rank/achievement) — not everywhere.

## 6. Prioritized implementation roadmap

### Phase 0 — Foundation (no visual behavior change outside student shell)
- Add student-scoped design surface (student-premium / sp-*) in a new CSS file (e.g. src/features/student/ui/studentPremium.css), mirroring admin token structure.
- Apply class in App.jsx only for ole === 'student' (or student layout wrapper) without touching admin/teacher.
- Add shared student primitives mapping: pagehead, card, stat, pill, button, input, table/list row, empty/error/skeleton.

### Phase 1 — Shell + Dashboard (highest impact)
- Redesign PortalSidebar, PortalBottomNav, More sheet, mobile header student presentation.
- Redesign PortalHomeV3 using Concept C layout.
- Verify EN/UZ, light/dark, 320–1440, 44px targets.

### Phase 2 — Core learning flows
- My Progress, My Lessons, LessonHub (student-scoped only; do not disturb admin/teacher), My Homework.
- My Exams / Online Tests list / Test runner / Placement / Placement runner.

### Phase 3 — Practice & discovery
- Dictionary, My Vocabulary, Games hub, game detail pages (shared game shell), Reading (flagged, only if in scope).

### Phase 4 — Motivation/profile/support
- My Ranking, My Achievements (**protected layout/mobile behavior**), Pet Collection, Settings.
- Keep My Achievements monthly points correction and approved mobile layout intact; only reskin with compatible classes.

### Phase 5 — QA / hardening
- Playwright/visual pass at 320/360/375/390/430/768/1280/1440.
- Light/dark + EN/UZ screenshots.
- Axe/contrast spot checks and keyboard/focus pass.
- Verify no admin/teacher regressions and no shared-component leakage.

## 7. Technical risks and protected functionality

### Protected (must not regress)
- My Achievements approved mobile layout and monthly points correction (eatures/certificates/pages/MyAchievements.jsx and related achievements/rankings data logic).
- Student auth/role routing, inactive-account block.
- Lesson access/progress rules (lessonLogic.js, useAcademy data flows).
- Homework submission/grading flows, exam flows, placement flows, dictionary SRS scheduling (server-authoritative).
- Ranking/points calculations and RPC behavior.
- Reading feature flag behavior (NO-GO preview remains gated).

### High-risk shared surfaces
- LessonHub.jsx is shared by admin/teacher/student — any structural/styling change must be role-scoped or proven safe.
- Settings.jsx is shared.
- Shared components (Panel, StatCard, StatusPill, Skeleton, ErrorBanner, nav shell) used across roles/pages; prefer additive student-scoped classes/wrappers.
- App.jsx shell class application must not affect admin premium.

### Implementation risks
- Global CSS/token remap can leak into admin/teacher if not scoped.
- Glass blur/gradients can hurt readability and low-end performance if overused.
- Dense pages (LessonHub/Homework/Dictionary) need structural mobile reflow, not only cosmetic styling.
- Dark mode contrast risk on translucent surfaces and muted text.
- EN/UZ text length can overflow compact cards/buttons.

### Recommended safety controls
- Introduce student-premium scope only under student role/layout.
- No business-logic changes in redesign PRs; visual-only commits.
- Snapshot smoke for admin + teacher routes after shared-component touches.
- Keep My Achievements DOM structure stable; apply compatible surface classes only.
- Verify with existing staging test accounts A1/B/C (different levels/features) before any rollout.

## Evidence collected (this session)
- Code inventory from src/App.jsx, src/pages/portal/*, src/features/*/pages/*, src/shared/components/PortalNav.jsx.
- Design reference: docs/admin-redesign/FINAL-STRUCTURAL-REDESIGN.md, src/features/admin/ui/adminPremium.css, student portal audit/design-system docs.
- Staging credential files located locally (not exposed). Production URL responded 200.