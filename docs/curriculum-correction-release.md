# Curriculum Corrections — Release Package & Validation Report

**Date:** 2026-12-06 · **Basis:** audit `docs/curriculum-audit-200-lessons.md` + plan `docs/curriculum-correction-plan.md` · **Local implementation + validation complete. No Production Storage, DB, or deploy actions performed.**

## Phase 0 — Recovery preparations: **PASS (with one correction)**
- The plan's "68 objects" **double-counted** L161/185/190/195 (they sit inside L141–200). Unique set = **64 objects**: L13, L50, L97, L104 + L141–200. All 64 backed up to `lesson-library/backups/pre-label-fix-pdfs/` with SHA-256 checksums (`backup-manifest.json`) and exact Production Storage paths.
- Byte-for-byte recoverability: L13/L50/L97/L104 backups are the **audit downloads from Production Storage** (verbatim bytes). L141–200 backups are the **local upload-source files** (the importer uploaded these exact bytes; objects untouched since). L50 was ultimately not modified — its backup is a harmless superset entry.
- Missing/ambiguous recovery information: **none** (L104's storage path initially resolved as UNKNOWN due to a snapshot scope bug — fixed; the snapshot predates the 101–200 migration, so 101–200 paths come from the live DB).

## Phase 1 — PDF labels: **PASS**
- `build.cjs` `BAND_META`: b2bridge/b2found/b2conf pills `LEVEL D` → **`LEVEL C`** (3 lines).
- L141–200 regenerated (60/60). Acceptance gate: word-level text diff vs backups shows **only the header pill token** changed on every page of every lesson — zero content drift (`label-only-diff.cjs`: 60/60 confirmed).
- **L13 rebuilt** with `LEVEL A`. Required a scope extension, disclosed: the original L13 used four section types the generator lacked (Word Detective grid, True/False, Challenge Zone, Quick Review) — omission was prohibited, so **4 additive renderers** were added to `build.cjs` (matched to the locked template styles) and `lesson13.json` was authored verbatim from the extracted PDF text.
- **L13 content-parity report** (`l13-parity.cjs`): every educational element present — 12 vocabulary items, have/has grammar + examples + mistake card, 4 practice exercises (fill/match/circle/order with the original's shuffled pairs), Malika reading + questions, Challenge Zone, the word-search grid (4 findable words, exactly as in the original), True/False items, speaking table + mission, quiz items, homework, plus the Quick Review card and the distinct "I Can" checklist with Uzbek lines. Documented normalizations: quiz item numbering (the original had a 2,2,4,3 typo — now sequential), +1 Teacher Notes page (2 factual notes derived from the lesson's own grammar), section-header wording normalized to the standard template ("Reading Time!" vs the original's "Read and Answer" header — card title "Read and Answer" retained), 2 decorative word-search filler letters uncertain (row boundaries not recoverable from flattened extraction; the findable words are exact), cover accent colour is a cosmetic placeholder (not recoverable from text extraction).

## Phase 2 — Grammar corrections: **PASS**
| Lesson | Change | Content verified in rendered PDF |
|---|---|---|
| L97 Giving Advice | Full Second Conditional: If + past simple, would/wouldn't + base verb; were for all persons; contractions; real-vs-unreal contrast with L86; "If I were you" retained as one exponent; 5 examples; two mistake cards | ✅ (grammar page verified) |
| L104 Consumer Rights | Zero-vs-First contrast box added (L86 cross-reference); existing content preserved | ✅ |
| L161 Technology and AI | Past-modals duplicate → **used to / be used to / get used to** (3 frames, tech theme, extends L113) | ✅ |
| L190 Travel Writing | Participle duplicate → **inversion after negative adverbials** (Never have I… / Only in Samarkand can you… / Rarely does…) | ✅ |
| L195 Interview Masterclass | Modal-perfect duplicate → **get-passives** (got shortlisted / promoted / rejected; register contrast with be-passive) | ✅ |
- Titles, vocabulary lists, reading passages, match-pair sets and curriculum assignments unchanged everywhere (except the grammar slots above).

## Phase 3 — Academic quality review: **PASS**
- **Grammar accuracy:** all five lessons state correct forms (Second Conditional: If + past, would; were-for-all-persons; get/be-passive contrast; inversion auxiliary-first rule; used-to three-way contrast). Mistake cards target the real learner errors from the original materials.
- **CEFR fit:** L97 (B1) full Second Conditional is standard B1; L161 contrast is B1+/B2 spiral-up; L190 inversion is canonical B2 travel-writing register; L195 get-passives are authentic B2 career language; L104 contrast is B1-appropriate.
- **Uzbek translations:** every new rule, example, practice item and quiz item carries a natural Uzbek line (reviewed inline during authoring); no machine-literal renderings.
- **Exercise–answer consistency:** fill/circle/order items and quiz items match the taught frames (e.g. L161 fill expects used to keep / am used to checking / get used to working; quiz answer options align).
- **Preparation for later lessons:** L97 now supplies the exact prerequisite for L138 (Third) and L177 (Mixed).
- **Duplication:** post-edit similarity — L132↔L161 **12%**, L162↔L195 **0%**, L169↔L190 **5%** (was ~90/80/75%). No new duplication introduced.

## Phase 4 — Full validation: **PASS**
1. Level labels across all 200 PDFs: **200/200 correct** (L1–40 = A incl. L13; L41–80 = B; L81–200 = C).
2. L141–200 = LEVEL C: **60/60**. 3. L13 = LEVEL A: ✅.
4–5. Label-only diff for L141–200 vs backups: **60/60, zero unexpected content differences**.
6. L13 detailed content-parity report: produced (above); no educational content omitted.
7. Five modified grammar lessons verified in the rendered PDFs (space-insensitive content assertions + old grammar confirmed absent).
8. Cross-curriculum duplication scan: no remaining duplicates among the three replaced pairs; no new ones.
9. Titles, numbering, vocabulary counts and curriculum assignments intact: ✅ (two PRE-EXISTING source/DB title divergences noted and unchanged: L13 em-dash vs DB hyphen — cosmetic; **L61 source says "Holidays" vs DB "Holidays and Celebrations"** — pre-existing drift, L61 not part of this fix, flag for a future touch-up).
10. All 200 PDFs open and render: **200/200** (pdf.js load + every page iterated), failures: none.

## Phase 5 — Release package contents

**Modified files (git status):**
```
M lesson-library/build.cjs
 M lesson-library/data/lesson104.json
 M lesson-library/data/lesson161.json
 M lesson-library/data/lesson190.json
 M lesson-library/data/lesson195.json
 M lesson-library/data/lessons-91-100.json
 M lesson-library/lessons/lesson100.html
 M lesson-library/lessons/lesson101.html
 M lesson-library/lessons/lesson102.html
 M lesson-library/lessons/lesson103.html
 M lesson-library/lessons/lesson104.html
 M lesson-library/lessons/lesson105.html
 M lesson-library/lessons/lesson106.html
 M lesson-library/lessons/lesson107.html
 M lesson-library/lessons/lesson108.html
 M lesson-library/lessons/lesson109.html
 M lesson-library/lessons/lesson110.html
 M lesson-library/lessons/lesson111.html
 M lesson-library/lessons/lesson112.html
 M lesson-library/lessons/lesson113.html
 M lesson-library/lessons/lesson114.html
 M lesson-library/lessons/lesson115.html
 M lesson-library/lessons/lesson116.html
 M lesson-library/lessons/lesson117.html
 M lesson-library/lessons/lesson118.html
 M lesson-library/lessons/lesson119.html
 M lesson-library/lessons/lesson120.html
 M lesson-library/lessons/lesson121.html
 M lesson-library/lessons/lesson122.html
 M lesson-library/lessons/lesson123.html
 M lesson-library/lessons/lesson124.html
 M lesson-library/lessons/lesson125.html
 M lesson-library/lessons/lesson126.html
 M lesson-library/lessons/lesson127.html
 M lesson-library/lessons/lesson128.html
 M lesson-library/lessons/lesson129.html
 M lesson-library/lessons/lesson130.html
 M lesson-library/lessons/lesson131.html
 M lesson-library/lessons/lesson132.html
 M lesson-library/lessons/lesson133.html
 M lesson-library/lessons/lesson134.html
 M lesson-library/lessons/lesson135.html
 M lesson-library/lessons/lesson136.html
 M lesson-library/lessons/lesson137.html
 M lesson-library/lessons/lesson138.html
 M lesson-library/lessons/lesson139.html
 M lesson-library/lessons/lesson140.html
 M lesson-library/lessons/lesson141.html
 M lesson-library/lessons/lesson142.html
 M lesson-library/lessons/lesson143.html
 M lesson-library/lessons/lesson144.html
 M lesson-library/lessons/lesson145.html
 M lesson-library/lessons/lesson146.html
 M lesson-library/lessons/lesson147.html
 M lesson-library/lessons/lesson148.html
 M lesson-library/lessons/lesson149.html
 M lesson-library/lessons/lesson150.html
 M lesson-library/lessons/lesson151.html
 M lesson-library/lessons/lesson152.html
 M lesson-library/lessons/lesson153.html
 M lesson-library/lessons/lesson154.html
 M lesson-library/lessons/lesson155.html
 M lesson-library/lessons/lesson156.html
 M lesson-library/lessons/lesson157.html
 M lesson-library/lessons/lesson158.html
 M lesson-library/lessons/lesson159.html
 M lesson-library/lessons/lesson160.html
 M lesson-library/lessons/lesson161.html
 M lesson-library/lessons/lesson162.html
 M lesson-library/lessons/lesson163.html
 M lesson-library/lessons/lesson164.html
 M lesson-library/lessons/lesson165.html
 M lesson-library/lessons/lesson166.html
 M lesson-library/lessons/lesson167.html
 M lesson-library/lessons/lesson168.html
 M lesson-library/lessons/lesson169.html
 M lesson-library/lessons/lesson170.html
 M lesson-library/lessons/lesson171.html
 M lesson-library/lessons/lesson172.html
 M lesson-library/lessons/lesson173.html
 M lesson-library/lessons/lesson174.html
 M lesson-library/lessons/lesson175.html
 M lesson-library/lessons/lesson176.html
 M lesson-library/lessons/lesson177.html
 M lesson-library/lessons/lesson178.html
 M lesson-library/lessons/lesson179.html
 M lesson-library/lessons/lesson180.html
 M lesson-library/lessons/lesson181.html
 M lesson-library/lessons/lesson182.html
 M lesson-library/lessons/lesson183.html
 M lesson-library/lessons/lesson184.html
 M lesson-library/lessons/lesson185.html
 M lesson-library/lessons/lesson186.html
 M lesson-library/lessons/lesson187.html
 M lesson-library/lessons/lesson188.html
 M lesson-library/lessons/lesson189.html
 M lesson-library/lessons/lesson190.html
 M lesson-library/lessons/lesson191.html
 M lesson-library/lessons/lesson192.html
 M lesson-library/lessons/lesson193.html
 M lesson-library/lessons/lesson194.html
 M lesson-library/lessons/lesson195.html
 M lesson-library/lessons/lesson196.html
 M lesson-library/lessons/lesson197.html
 M lesson-library/lessons/lesson198.html
 M lesson-library/lessons/lesson199.html
 M lesson-library/lessons/lesson200.html
 M lesson-library/lessons/lesson30.html
 M lesson-library/lessons/lesson31.html
 M lesson-library/lessons/lesson32.html
 M lesson-library/lessons/lesson33.html
 M lesson-library/lessons/lesson34.html
 M lesson-library/lessons/lesson35.html
 M lesson-library/lessons/lesson36.html
 M lesson-library/lessons/lesson37.html
 M lesson-library/lessons/lesson38.html
 M lesson-library/lessons/lesson39.html
 M lesson-library/lessons/lesson40.html
 M lesson-library/lessons/lesson41.html
 M lesson-library/lessons/lesson42.html
 M lesson-library/lessons/lesson43.html
 M lesson-library/lessons/lesson44.html
 M lesson-library/lessons/lesson45.html
 M lesson-library/lessons/lesson46.html
 M lesson-library/lessons/lesson47.html
 M lesson-library/lessons/lesson48.html
 M lesson-library/lessons/lesson49.html
 M lesson-library/lessons/lesson50.html
 M lesson-library/lessons/lesson51.html
 M lesson-library/lessons/lesson52.html
 M lesson-library/lessons/lesson53.html
 M lesson-library/lessons/lesson54.html
 M lesson-library/lessons/lesson55.html
 M lesson-library/lessons/lesson56.html
 M lesson-library/lessons/lesson57.html
 M lesson-library/lessons/lesson58.html
 M lesson-library/lessons/lesson59.html
 M lesson-library/lessons/lesson60.html
 M lesson-library/lessons/lesson61.html
 M lesson-library/lessons/lesson62.html
 M lesson-library/lessons/lesson63.html
 M lesson-library/lessons/lesson64.html
 M lesson-library/lessons/lesson65.html
 M lesson-library/lessons/lesson66.html
 M lesson-library/lessons/lesson67.html
 M lesson-library/lessons/lesson68.html
 M lesson-library/lessons/lesson69.html
 M lesson-library/lessons/lesson70.html
 M lesson-library/lessons/lesson71.html
 M lesson-library/lessons/lesson72.html
 M lesson-library/lessons/lesson73.html
 M lesson-library/lessons/lesson74.html
 M lesson-library/lessons/lesson75.html
 M lesson-library/lessons/lesson76.html
 M lesson-library/lessons/lesson77.html
 M lesson-library/lessons/lesson78.html
 M lesson-library/lessons/lesson79.html
 M lesson-library/lessons/lesson80.html
 M lesson-library/lessons/lesson81.html
 M lesson-library/lessons/lesson82.html
 M lesson-library/lessons/lesson83.html
 M lesson-library/lessons/lesson84.html
 M lesson-library/lessons/lesson85.html
 M lesson-library/lessons/lesson86.html
 M lesson-library/lessons/lesson87.html
 M lesson-library/lessons/lesson88.html
 M lesson-library/lessons/lesson89.html
 M lesson-library/lessons/lesson90.html
 M lesson-library/lessons/lesson91.html
 M lesson-library/lessons/lesson92.html
 M lesson-library/lessons/lesson93.html
 M lesson-library/lessons/lesson94.html
 M lesson-library/lessons/lesson95.html
 M lesson-library/lessons/lesson96.html
 M lesson-library/lessons/lesson97.html
 M lesson-library/lessons/lesson98.html
 M lesson-library/lessons/lesson99.html
 M lesson-library/manifest.json
 M lesson-library/pdf/Lesson_013_Have_Has_Describing_Possessions.pdf
 M lesson-library/pdf/Lesson_097_Giving_Advice.pdf
 M lesson-library/pdf/Lesson_104_Consumer_Rights.pdf
 M lesson-library/pdf/Lesson_141_Advertising_and_Brands.pdf
 M lesson-library/pdf/Lesson_142_Business_and_Start_ups.pdf
 M lesson-library/pdf/Lesson_143_Budgets_and_Saving.pdf
 M lesson-library/pdf/Lesson_144_Renting_a_Home.pdf
 M lesson-library/pdf/Lesson_145_House_Repairs_and_DIY.pdf
 M lesson-library/pdf/Lesson_146_Negotiation_Workshop.pdf
 M lesson-library/pdf/Lesson_147_Speaking_Circle_Money_Talks.pdf
 M lesson-library/pdf/Lesson_148_Remote_Work.pdf
 M lesson-library/pdf/Lesson_149_Teamwork_and_Leadership.pdf
 M lesson-library/pdf/Lesson_150_Presentations_and_Public_Speaking.pdf
 M lesson-library/pdf/Lesson_151_Describing_Trends.pdf
 M lesson-library/pdf/Lesson_152_Statistics_and_Surveys.pdf
 M lesson-library/pdf/Lesson_153_Data_Story_Workshop.pdf
 M lesson-library/pdf/Lesson_154_Speaking_Circle_Numbers_and_Trends.pdf
 M lesson-library/pdf/Lesson_155_Travel_and_Tourism.pdf
 M lesson-library/pdf/Lesson_156_Cultural_Heritage.pdf
 M lesson-library/pdf/Lesson_157_Sustainable_Living.pdf
 M lesson-library/pdf/Lesson_158_Cities_of_Tomorrow.pdf
 M lesson-library/pdf/Lesson_159_City_Project_Workshop.pdf
 M lesson-library/pdf/Lesson_160_Speaking_Circle_B2_Bridge_Review.pdf
 M lesson-library/pdf/Lesson_161_Technology_and_AI.pdf
 M lesson-library/pdf/Lesson_162_Digital_Privacy.pdf
 M lesson-library/pdf/Lesson_163_Media_Literacy.pdf
 M lesson-library/pdf/Lesson_164_Law_and_Justice.pdf
 M lesson-library/pdf/Lesson_165_Global_Issues_Inequality.pdf
 M lesson-library/pdf/Lesson_166_Volunteering_and_Community.pdf
 M lesson-library/pdf/Lesson_167_Charity_Project_Workshop.pdf
 M lesson-library/pdf/Lesson_168_Speaking_Circle_Global_Citizens.pdf
 M lesson-library/pdf/Lesson_169_Memory_and_Learning.pdf
 M lesson-library/pdf/Lesson_170_Body_Language.pdf
 M lesson-library/pdf/Lesson_171_Collocations_with_Get_Take_Make.pdf
 M lesson-library/pdf/Lesson_172_Idioms_and_Informal_English.pdf
 M lesson-library/pdf/Lesson_173_Comedy_Sketch_Workshop.pdf
 M lesson-library/pdf/Lesson_174_Speaking_Circle_Language_and_Culture.pdf
 M lesson-library/pdf/Lesson_175_Natural_Wonders.pdf
 M lesson-library/pdf/Lesson_176_Moments_in_History.pdf
 M lesson-library/pdf/Lesson_177_Turning_Points_and_Regrets.pdf
 M lesson-library/pdf/Lesson_178_Research_and_Reports.pdf
 M lesson-library/pdf/Lesson_179_Research_Project_Workshop.pdf
 M lesson-library/pdf/Lesson_180_Speaking_Circle_B2_Foundation_Review.pdf
 M lesson-library/pdf/Lesson_181_Life_Plans_and_Milestones.pdf
 M lesson-library/pdf/Lesson_182_Dreams_and_Ambitions.pdf
 M lesson-library/pdf/Lesson_183_Careers_of_the_Future.pdf
 M lesson-library/pdf/Lesson_184_Ethics_and_Decisions.pdf
 M lesson-library/pdf/Lesson_185_Writing_a_Blog.pdf
 M lesson-library/pdf/Lesson_186_Creative_Writing_Short_Stories.pdf
 M lesson-library/pdf/Lesson_187_Debate_Championship_Workshop.pdf
 M lesson-library/pdf/Lesson_188_Speaking_Circle_Big_Questions.pdf
 M lesson-library/pdf/Lesson_189_Plans_That_Changed.pdf
 M lesson-library/pdf/Lesson_190_Travel_Writing.pdf
 M lesson-library/pdf/Lesson_191_Emails_Masterclass.pdf
 M lesson-library/pdf/Lesson_192_Cross_Cultural_Communication.pdf
 M lesson-library/pdf/Lesson_193_Capstone_Project_Workshop.pdf
 M lesson-library/pdf/Lesson_194_Speaking_Circle_My_Learning_Journey.pdf
 M lesson-library/pdf/Lesson_195_Interview_Masterclass.pdf
 M lesson-library/pdf/Lesson_196_The_Final_Portfolio.pdf
 M lesson-library/pdf/Lesson_197_Mock_Exam_and_Feedback_Workshop.pdf
 M lesson-library/pdf/Lesson_198_Speaking_Circle_Gratitude_and_Goals.pdf
 M lesson-library/pdf/Lesson_199_Graduation_Project_Workshop.pdf
 M lesson-library/pdf/Lesson_200_Final_Presentations_and_Next_Steps.pdf
?? docs/curriculum-audit-200-lessons.md
?? docs/curriculum-correction-plan.md
?? docs/curriculum-correction-release.md
?? lesson-library/data/lesson13.json
?? lesson-library/lessons/lesson13.html
?? lesson-library/production-release/audit-extract.cjs
?? lesson-library/production-release/download-1-100-pdfs.cjs
?? lesson-library/production-release/gen-audit-report.cjs
?? lesson-library/production-release/grammar-scan-1-100.cjs
?? lesson-library/production-release/grammar-scan-1-100.json
?? lesson-library/production-release/header-scan-101-200.cjs
?? lesson-library/production-release/l13-parity.cjs
?? lesson-library/production-release/label-only-diff.cjs
?? lesson-library/production-release/level-structure.cjs
?? lesson-library/production-release/pdf-text-extract.cjs
?? lesson-library/production-release/phase0-backup-manifest.cjs
?? lesson-library/production-release/phase2-grammar-edits.cjs
?? lesson-library/production-release/phase4-validation.cjs
?? lesson-library/production-release/phase5-release-package.cjs
?? lesson-library/production-release/prod-acl-check.cjs
?? lesson-library/production-release/prod-cap-check.cjs
?? lesson-library/production-release/prod-cap-sim.cjs
?? lesson-library/production-release/prod-content-verify.cjs
?? lesson-library/production-release/prod-curriculum-migration-execute.cjs
?? lesson-library/production-release/prod-curriculum-preflight.cjs
?? lesson-library/production-release/prod-dryrun-preflight.cjs
?? lesson-library/production-release/prod-import-preflight.cjs
?? lesson-library/production-release/prod-import-verify.cjs
?? lesson-library/production-release/prod-ledger-schema.cjs
?? lesson-library/production-release/prod-live-api-probe.cjs
?? lesson-library/production-release/prod-no-overwrite-check.cjs
?? lesson-library/production-release/prod-open-all-preflight.cjs
?? lesson-library/production-release/prod-open-all-verify.cjs
?? lesson-library/production-release/prod-range-check.cjs
?? lesson-library/production-release/prod-recovery-final-verify.cjs
?? lesson-library/production-release/prod-rest-truncation-check.cjs
?? lesson-library/production-release/prod-resume-dryrun-verify.cjs
?? lesson-library/production-release/prod-resume-preflight.cjs
?? lesson-library/production-release/prod-storage-policy-audit.cjs
?? lesson-library/production-release/prod-test-accounts.cjs
?? lesson-library/production-release/prod-vocab-fn-check.cjs
?? lesson-library/production-release/prod-vocab-gap-check.cjs
?? lesson-library/production-release/upload-manifest-curriculum-fix.json
?? lesson-library/production-release/vocab-overlap.cjs
```

**Production Storage upload manifest:** `lesson-library/production-release/upload-manifest-curriculum-fix.json` — **63 objects** (L13, L97, L104 + L141–200), each with local file → exact Storage path → pdf_name → SHA-256 → byte size. Method: service-key `upsert` upload; object names unchanged; DB untouched. All paths resolved.

**Original-file backup + checksum manifest:** `lesson-library/backups/pre-label-fix-pdfs/backup-manifest.json` (64 objects, SHA-256 each).

**Rollback instructions (if ever needed after upload):** for each of the 63 lessons, re-upload the pre-change bytes from `backups/pre-label-fix-pdfs/<original pdf>` to the same `storagePath` (upsert). Source-code rollback: `git checkout -- lesson-library/build.cjs lesson-library/data/...` (commit-less working tree). DB and student data are never touched by this package.

**Final validation summary:** labels 200/200 · label-only diff 60/60 · L13 parity OK · 5 grammar lessons verified · duplication scan clean · render 200/200 · integrity intact.

**Status: LOCAL RELEASE PACKAGE READY. Task 7 (Production Storage upload of 63 objects) requires separate authorization.**