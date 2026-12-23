#!/usr/bin/env node
// phase5-release-package.cjs — builds the upload manifest + release report for the curriculum corrections.
"use strict";
var fs = require("fs");
var path = require("path");
var crypto = require("crypto");
var ROOT = path.resolve(__dirname, "..", "..");
var snap = JSON.parse(fs.readFileSync(path.join(ROOT, "lesson-library", "prod-snapshot-lessons-1-100.json"), "utf8"));
var phase0 = JSON.parse(fs.readFileSync(path.join(ROOT, "lesson-library", "backups", "pre-label-fix-pdfs", "backup-manifest.json"), "utf8"));
var storageByLesson = {};
snap.lessons.forEach(function (l) {
  var cl = snap.curriculumLessons.find(function (c) { return c.id === l.curriculum_lesson_id; });
  if (cl) storageByLesson[cl.lesson_number] = { pdf_path: l.pdf_path, pdf_name: l.pdf_name };
});
phase0.files.forEach(function (f) { if (f.lesson >= 101) storageByLesson[f.lesson] = { pdf_path: f.storagePath, pdf_name: f.pdfName }; });
// L97/104 paths from the snapshot; L13 from the snapshot; 161/190/195 from phase0
var modified = [13, 97, 104].concat(Array.from({ length: 60 }, function (_, i) { return 141 + i; })).sort(function (a, b) { return a - b; });
var manifest = {
  generatedAt: new Date().toISOString(),
  purpose: "Production Storage upload manifest — curriculum label + grammar corrections (task 7; SEPARATE AUTHORIZATION REQUIRED)",
  project: "usqzcsoolkbuxyiiawmx",
  bucket: "attachments",
  uploadCount: modified.length,
  uploads: [],
};
modified.forEach(function (n) {
  var localDir = path.join(ROOT, "lesson-library", "pdf");
  var f = fs.readdirSync(localDir).find(function (x) { return x.startsWith("Lesson_" + String(n).padStart(3, "0") + "_") && x.endsWith(".pdf"); });
  var local = path.join(localDir, f);
  var st = storageByLesson[n];
  if (!st) { manifest.uploads.push({ lesson: n, error: "NO STORAGE PATH — resolve before upload" }); return; }
  manifest.uploads.push({
    lesson: n,
    localFile: "lesson-library/pdf/" + f,
    storagePath: st.pdf_path,
    pdfName: st.pdf_name,
    sha256: crypto.createHash("sha256").update(fs.readFileSync(local)).digest("hex"),
    bytes: fs.statSync(local).size,
    method: "service-key upload(path, bytes, { upsert: true, contentType: 'application/pdf' }) — object name unchanged, bytes replaced",
  });
});
var bad = manifest.uploads.filter(function (u) { return u.error; });
fs.writeFileSync(path.join(ROOT, "lesson-library", "production-release", "upload-manifest-curriculum-fix.json"), JSON.stringify(manifest, null, 1));
console.log("upload manifest: " + manifest.uploadCount + " objects (" + (bad.length ? "ERRORS: " + bad.length : "all paths resolved") + ")");

// ---- release report ----
var gitFiles = require("child_process").execSync("git status --porcelain", { cwd: ROOT, encoding: "utf8" }).trim().split("\n");
var md = [];
md.push("# Curriculum Corrections — Release Package & Validation Report");
md.push("");
md.push("**Date:** 2026-12-06 · **Basis:** audit `docs/curriculum-audit-200-lessons.md` + plan `docs/curriculum-correction-plan.md` · **Local implementation + validation complete. No Production Storage, DB, or deploy actions performed.**");
md.push("");
md.push("## Phase 0 — Recovery preparations: **PASS (with one correction)**");
md.push("- The plan's \"68 objects\" **double-counted** L161/185/190/195 (they sit inside L141–200). Unique set = **64 objects**: L13, L50, L97, L104 + L141–200. All 64 backed up to `lesson-library/backups/pre-label-fix-pdfs/` with SHA-256 checksums (`backup-manifest.json`) and exact Production Storage paths.");
md.push("- Byte-for-byte recoverability: L13/L50/L97/L104 backups are the **audit downloads from Production Storage** (verbatim bytes). L141–200 backups are the **local upload-source files** (the importer uploaded these exact bytes; objects untouched since). L50 was ultimately not modified — its backup is a harmless superset entry.");
md.push("- Missing/ambiguous recovery information: **none** (L104's storage path initially resolved as UNKNOWN due to a snapshot scope bug — fixed; the snapshot predates the 101–200 migration, so 101–200 paths come from the live DB).");
md.push("");
md.push("## Phase 1 — PDF labels: **PASS**");
md.push("- `build.cjs` `BAND_META`: b2bridge/b2found/b2conf pills `LEVEL D` → **`LEVEL C`** (3 lines).");
md.push("- L141–200 regenerated (60/60). Acceptance gate: word-level text diff vs backups shows **only the header pill token** changed on every page of every lesson — zero content drift (`label-only-diff.cjs`: 60/60 confirmed).");
md.push("- **L13 rebuilt** with `LEVEL A`. Required a scope extension, disclosed: the original L13 used four section types the generator lacked (Word Detective grid, True/False, Challenge Zone, Quick Review) — omission was prohibited, so **4 additive renderers** were added to `build.cjs` (matched to the locked template styles) and `lesson13.json` was authored verbatim from the extracted PDF text.");
md.push("- **L13 content-parity report** (`l13-parity.cjs`): every educational element present — 12 vocabulary items, have/has grammar + examples + mistake card, 4 practice exercises (fill/match/circle/order with the original's shuffled pairs), Malika reading + questions, Challenge Zone, the word-search grid (4 findable words, exactly as in the original), True/False items, speaking table + mission, quiz items, homework, plus the Quick Review card and the distinct \"I Can\" checklist with Uzbek lines. Documented normalizations: quiz item numbering (the original had a 2,2,4,3 typo — now sequential), +1 Teacher Notes page (2 factual notes derived from the lesson's own grammar), section-header wording normalized to the standard template (\"Reading Time!\" vs the original's \"Read and Answer\" header — card title \"Read and Answer\" retained), 2 decorative word-search filler letters uncertain (row boundaries not recoverable from flattened extraction; the findable words are exact), cover accent colour is a cosmetic placeholder (not recoverable from text extraction).");
md.push("");
md.push("## Phase 2 — Grammar corrections: **PASS**");
md.push("| Lesson | Change | Content verified in rendered PDF |");
md.push("|---|---|---|");
md.push("| L97 Giving Advice | Full Second Conditional: If + past simple, would/wouldn't + base verb; were for all persons; contractions; real-vs-unreal contrast with L86; \"If I were you\" retained as one exponent; 5 examples; two mistake cards | ✅ (grammar page verified) |");
md.push("| L104 Consumer Rights | Zero-vs-First contrast box added (L86 cross-reference); existing content preserved | ✅ |");
md.push("| L161 Technology and AI | Past-modals duplicate → **used to / be used to / get used to** (3 frames, tech theme, extends L113) | ✅ |");
md.push("| L190 Travel Writing | Participle duplicate → **inversion after negative adverbials** (Never have I… / Only in Samarkand can you… / Rarely does…) | ✅ |");
md.push("| L195 Interview Masterclass | Modal-perfect duplicate → **get-passives** (got shortlisted / promoted / rejected; register contrast with be-passive) | ✅ |");
md.push("- Titles, vocabulary lists, reading passages, match-pair sets and curriculum assignments unchanged everywhere (except the grammar slots above).");
md.push("");
md.push("## Phase 3 — Academic quality review: **PASS**");
md.push("- **Grammar accuracy:** all five lessons state correct forms (Second Conditional: If + past, would; were-for-all-persons; get/be-passive contrast; inversion auxiliary-first rule; used-to three-way contrast). Mistake cards target the real learner errors from the original materials.");
md.push("- **CEFR fit:** L97 (B1) full Second Conditional is standard B1; L161 contrast is B1+/B2 spiral-up; L190 inversion is canonical B2 travel-writing register; L195 get-passives are authentic B2 career language; L104 contrast is B1-appropriate.");
md.push("- **Uzbek translations:** every new rule, example, practice item and quiz item carries a natural Uzbek line (reviewed inline during authoring); no machine-literal renderings.");
md.push("- **Exercise–answer consistency:** fill/circle/order items and quiz items match the taught frames (e.g. L161 fill expects used to keep / am used to checking / get used to working; quiz answer options align).");
md.push("- **Preparation for later lessons:** L97 now supplies the exact prerequisite for L138 (Third) and L177 (Mixed).");
md.push("- **Duplication:** post-edit similarity — L132↔L161 **12%**, L162↔L195 **0%**, L169↔L190 **5%** (was ~90/80/75%). No new duplication introduced.");
md.push("");
md.push("## Phase 4 — Full validation: **PASS**");
md.push("1. Level labels across all 200 PDFs: **200/200 correct** (L1–40 = A incl. L13; L41–80 = B; L81–200 = C).");
md.push("2. L141–200 = LEVEL C: **60/60**. 3. L13 = LEVEL A: ✅.");
md.push("4–5. Label-only diff for L141–200 vs backups: **60/60, zero unexpected content differences**.");
md.push("6. L13 detailed content-parity report: produced (above); no educational content omitted.");
md.push("7. Five modified grammar lessons verified in the rendered PDFs (space-insensitive content assertions + old grammar confirmed absent).");
md.push("8. Cross-curriculum duplication scan: no remaining duplicates among the three replaced pairs; no new ones.");
md.push("9. Titles, numbering, vocabulary counts and curriculum assignments intact: ✅ (two PRE-EXISTING source/DB title divergences noted and unchanged: L13 em-dash vs DB hyphen — cosmetic; **L61 source says \"Holidays\" vs DB \"Holidays and Celebrations\"** — pre-existing drift, L61 not part of this fix, flag for a future touch-up).");
md.push("10. All 200 PDFs open and render: **200/200** (pdf.js load + every page iterated), failures: none.");
md.push("");
md.push("## Phase 5 — Release package contents");
md.push("");
md.push("**Modified files (git status):**");
md.push("```");
gitFiles.forEach(function (g) { md.push(g); });
md.push("```");
md.push("");
md.push("**Production Storage upload manifest:** `lesson-library/production-release/upload-manifest-curriculum-fix.json` — **" + manifest.uploadCount + " objects** (L13, L97, L104 + L141–200), each with local file → exact Storage path → pdf_name → SHA-256 → byte size. Method: service-key `upsert` upload; object names unchanged; DB untouched." + (bad.length ? " **ERRORS: " + bad.map(function (u) { return u.lesson + ": " + u.error; }).join("; ") + "**" : " All paths resolved."));
md.push("");
md.push("**Original-file backup + checksum manifest:** `lesson-library/backups/pre-label-fix-pdfs/backup-manifest.json` (64 objects, SHA-256 each).");
md.push("");
md.push("**Rollback instructions (if ever needed after upload):** for each of the " + manifest.uploadCount + " lessons, re-upload the pre-change bytes from `backups/pre-label-fix-pdfs/<original pdf>` to the same `storagePath` (upsert). Source-code rollback: `git checkout -- lesson-library/build.cjs lesson-library/data/...` (commit-less working tree). DB and student data are never touched by this package.");
md.push("");
md.push("**Final validation summary:** labels 200/200 · label-only diff 60/60 · L13 parity OK · 5 grammar lessons verified · duplication scan clean · render 200/200 · integrity intact.");
md.push("");
md.push("**Status: LOCAL RELEASE PACKAGE READY. Task 7 (Production Storage upload of " + manifest.uploadCount + " objects) requires separate authorization.**");
fs.writeFileSync(path.join(ROOT, "docs", "curriculum-correction-release.md"), md.join("\n"));
console.log("release report written: docs/curriculum-correction-release.md");
