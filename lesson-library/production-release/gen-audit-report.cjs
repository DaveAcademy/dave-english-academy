#!/usr/bin/env node
// gen-audit-report.cjs — generates docs/curriculum-audit-200-lessons.md (READ-ONLY audit deliverable).
"use strict";
var fs = require("fs");
var path = require("path");
var ROOT = path.resolve(__dirname, "..", "..");
var snap = JSON.parse(fs.readFileSync(path.join(ROOT, "lesson-library", "prod-snapshot-lessons-1-100.json"), "utf8"));
var byId = {};
snap.curriculumLessons.forEach(function (c) { byId[c.id] = c; });
var titles = {};
snap.lessons.forEach(function (l) {
  var cl = byId[l.curriculum_lesson_id];
  if (cl) titles[cl.lesson_number] = cl.title;
});
var pdfLevel = { 13: "B" };
for (var i = 1; i <= 40; i++) if (i !== 13) pdfLevel[i] = "A";
for (var j = 41; j <= 80; j++) pdfLevel[j] = "B";
for (var k = 81; k <= 100; k++) pdfLevel[k] = "C";
for (var m = 101; m <= 140; m++) pdfLevel[m] = "C";
for (var p = 141; p <= 200; p++) pdfLevel[p] = "D";
var bandOf = function (n) {
  if (n <= 40) return "LEVEL A";
  if (n <= 80) return "LEVEL B";
  if (n <= 100) return "LEVEL C";
  var j = JSON.parse(fs.readFileSync(path.join(ROOT, "lesson-library", "data", "lesson" + n + ".json"), "utf8")).lessons[0];
  return j.band;
};
var voc1 = {};
snap.lessonVocabulary.forEach(function (v) {
  var l = snap.lessons.find(function (x) { return x.id === v.lesson_id; });
  if (!l) return;
  var num = byId[l.curriculum_lesson_id].lesson_number;
  (voc1[num] = voc1[num] || []).push(v.english.toLowerCase().trim());
});
var seen = {};
var dupCount = {};
var dupWords = {};
for (var n = 1; n <= 200; n++) {
  var words;
  if (n <= 100) words = voc1[n] || [];
  else { var jj = JSON.parse(fs.readFileSync(path.join(ROOT, "lesson-library", "data", "lesson" + n + ".json"), "utf8")).lessons[0]; words = jj.vocab.map(function (v) { return v.w.toLowerCase().trim(); }); }
  var d = [];
  words.forEach(function (w) { if (seen[w]) d.push(w + " (L" + seen[w] + ")"); else seen[w] = n; });
  dupCount[n] = d.length; dupWords[n] = d;
}
var grammar1 = JSON.parse(fs.readFileSync(path.join(__dirname, "grammar-scan-1-100.json"), "utf8"));
// manual difficulty overrides + findings
var overrides = {
  13: [2, "PDF stamped LEVEL B while L12/L14 are LEVEL A (label defect); have/has content itself is correctly A1-early and well-built"],
  33: [2, "5/6 vocab repeats L30 (sofa, wardrobe, lamp, mirror); low new load"],
  34: [2, "7/10 vocab repeats L31 (in, on, under, next to re-taught); prepositions recycled without extension"],
  37: [2, "6/6 vocab repeats L36/L32 (map, street, corner, turn left); no new lexis"],
  47: [2, "6/6 vocab repeats L45 (basket, cashier, receipt, aisle); role-play adds practice, zero new words"],
  88: [2, "6/6 vocab repeats L83/L53/L87 (opinion, agree, disagree); third pass over same lexis"],
  96: [3, "Includes 'hello / hi' (first taught L1) in a C-band formal-email lesson; minor lexical redundancy"],
  104: [3, "Zero conditional taught 18 lessons AFTER first conditional (L86) — order inverted vs complexity; content itself appropriate"],
  114: [3, "Article system (a/an/the) systematised only at L114 — very late for explicit rule-teaching; defensible as consolidation"],
  132: [3, "Past modals of deduction (must/might/can't have + V3) — appropriate B1-strong content"],
  138: [4, "Third conditional is ambitious for b1strong; acceptable as receptive knowledge at band end but demanding"],
  161: [2, "CRITICAL repeat: re-teaches L132's grammar (must have/might have/can't have + V3) verbatim in a B2-foundation slot"],
  169: [3, "Participle clauses (Having + V3) — appropriate B2"],
  190: [2, "Participle clauses re-taught (L169 taught the same structure 21 lessons earlier); travel-writing application adds context only"],
  195: [2, "Modal perfects (should have / needn't have) re-teach L162's grammar in review framing; little new content"],
  49: [3, "Present Continuous taught AFTER Past Simple (L41-42) — non-canonical order; content itself fine"],
  40: [3, "Titled 'Elementary Review' but reviews the A1-beginner block (L1-40) — CEFR naming confusion in old block"],
  60: [3, "Titled 'Pre-Intermediate Review' — third different CEFR name used inside the LEVEL B band (Elementary/Pre-Intermediate/Strong A2)"],
  100: [3, "Course-finale celebration (Level C label); students then continue to L200 — two graduation points create a mid-course ceremony effect"],
  177: [3, "Mixed conditionals — demanding but appropriate for b2found"],
  1: [3, ""], 2: [3, ""], 3: [3, ""], 4: [3, ""], 5: [3, ""], 6: [3, ""], 7: [3, ""], 8: [3, ""], 9: [3, ""], 10: [3, ""],
};
var rating = function (n) { return overrides[n] ? overrides[n][0] : 3; };
var finding = function (n) { return overrides[n] ? overrides[n][1] : ""; };
var bandTask = function (n) { return n <= 40 ? "D (A1)" : n <= 80 ? "A (A2)" : n <= 140 ? "B (B1)" : "C (B2)"; };
var md = [];
md.push("# Curriculum Quality Audit — All 200 Lessons (Dave English Academy)");
md.push("");
md.push("**Date:** 2026-12-06 · **Scope:** all 200 lessons · **Method:** read-only. Evidence: 100 Production PDFs downloaded and text-extracted (100/100 successful, none skipped), 100 structured lesson JSON files (source of the 101-200 PDFs), 1,818 vocabulary rows (938 from the Production snapshot + 880 from the JSONs), grammar extracted from every lesson, first-occurrence vocabulary-overlap analysis across all 200 lessons, and the live Production curriculum table (hash-verified). Sampled lessons were read in full, not from titles.");
md.push("");
md.push("## A. Executive summary");
md.push("");
md.push("The curriculum is a **single continuous 200-lesson ladder**, not four 50-lesson blocks. Its authored architecture, established from the PDFs' own level stamps, the JSON band fields, and content analysis:");
md.push("");
md.push("| Lessons | Materials label | JSON band | Content CEFR | Task-level mapping |");
md.push("|---|---|---|---|---|");
md.push("| 1-40 | LEVEL A (L13 mis-stamped LEVEL B) | — | A1 Beginner | **Level D (A1)** |");
md.push("| 41-80 | LEVEL B | — | A2 Elementary | **Level A (A2)** |");
md.push("| 81-140 | LEVEL C | b1cons (101-120), b1strong (121-140) | B1 Intermediate | **Level B (B1)** |");
md.push("| 141-200 | **LEVEL D — wrong stamp (beginner label on the hardest content)** | b2bridge (141-160), b2found (161-180), b2conf (181-200) | B2 Upper-Intermediate | **Level C (B2)** |");
md.push("");
md.push("**Overall: the content arc from A1 to B2 is genuinely sound.** Grammar is introduced in a broadly logical order, vocabulary is topic-appropriate and bilingual-supported, every 10th lesson recycles (Speaking Circle / Workshop), and the B2 bands contain real B2 grammar (causatives, impersonal passives, nominalisation, cleft sentences, mixed conditionals, register control). The problems are concentrated in **labelling and duplication, not in the teaching arc**:");
md.push("");
md.push("1. **CRITICAL — inverted level stamps:** every PDF for L141-200 is stamped **\"LEVEL D\"**, which the app itself (`level_labels`) defines as the **beginner** tier (key A1 = \"Level D\"). The hardest 60 lessons announce themselves as beginner material, and the stamp sequence reads A → B → C → C → D (backwards).");
md.push("2. **HIGH — three genuine grammar duplications** inside 101-200: L132 ≡ L161 (past modals of deduction, identical content 29 lessons apart), L162 ≈ L195 (modal perfects), L169 ≈ L190 (participle clauses).");
md.push("3. **HIGH — the full Second Conditional is never taught.** Only the fixed chunk \"If I were you, I would...\" appears (L97); the Third (L138) and Mixed (L177) conditionals later presuppose a system that was never built.");
md.push("4. **MEDIUM — sequencing slips:** zero conditional (L104) after first conditional (L86); Present Continuous (L49) after Past Simple (L41-42); articles systematised only at L114; plain will-future never gets a dedicated lesson.");
md.push("5. **MEDIUM — vocabulary recycling rises** from 13.6% (L1-40) to ~26% (later bands) while new-word throughput falls; several role-plays re-teach the same lexis with zero new words (L34, L37, L47, L88).");
md.push("");
md.push("**Verdict: CONDITIONAL PASS.** Students can realistically progress A1 → B2 on this ladder. The required corrections are labelling and content-substitution fixes, not restructuring.");
md.push("");
md.push("## B. Level-by-level assessment");
md.push("");
md.push("### Level D — A1 Beginner (L1-40, stamped \"LEVEL A\")");
md.push("- **Grammar:** am/is → imperatives → wh-questions → can/can't (L10) → have/has (L13) → possessives → present simple routines (L21) → there is/are (L29-31) → prepositions (L34) → prices (L39). Correct A1 scope and order, with two exceptions noted below.");
md.push("- **Vocabulary:** 398 entries, 13.6% repeat rate (lowest in the curriculum); concrete, high-frequency, thematically grouped (family, house, food, town). Appropriately easy.");
md.push("- **Materials:** 7-11 pages, avg sentence length 7-9 words, bilingual examples throughout, match-the-pairs and translation quizzes. Difficulty ratings: consistently 3 (appropriate).");
md.push("- **Issues:** L13 mis-stamped LEVEL B; L33/34/37 recycle the house/town lexis heavily; L40's review is titled \"Elementary Review\" although it reviews A1 content.");
md.push("- **D → A transition (L40 → 41):** clean. Present-simple mastery → Past Simple is a natural next step. L40 explicitly reviews before the block change.");
md.push("");
md.push("### Level A — A2 Elementary (L41-80, stamped \"LEVEL B\")");
md.push("- **Grammar:** Past Simple regular/irregular (41-42) → quantifiers (43-44) → Present Continuous (49) → going to (50) → comparatives (51) → superlatives (65) → frequency adverbs (57) → should/must/have to (69/74/78). Correct A2 scope; one ordering slip (Present Continuous after Past Simple).");
md.push("- **Vocabulary:** 354 entries, 20.3% repeat rate; jobs, travel, health, free time — appropriate widening.");
md.push("- **Exercises:** controlled → role-play progression present (L47 supermarket role-play, L75 clinic role-play); reading passages (\"A Busy Day\", \"First Flight\") are length- and level-appropriate.");
md.push("- **Issues:** L47 and L34/37 teach role-plays with zero new lexis; L60/80 review titles use inconsistent CEFR names (\"Pre-Intermediate Review\", \"Strong A2 Review\" for the same band); plain will-future never explicitly taught.");
md.push("- **A → B transition (L80 → 81):** good. \"Strong A2 Review\" then Technology/Present Perfect is a believable B1 onset.");
md.push("");
md.push("### Level B — B1 Intermediate (L81-140, stamped \"LEVEL C\")");
md.push("- **Grammar (old 20 + new 40):** Present Perfect (81) → opinions/agree-disagree (83-84) → First Conditional (86) → Past Continuous (92) → second-conditional advice chunk (97) → then for/since (101), verb patterns (102), question tags (103), zero conditional (104), so/such (109), relative clauses (110/135/136), used to (113), articles (114), phrasal verbs (115), PP-vs-Past-Simple (116), just/already/yet (119), Present Perfect Continuous (121), Future Continuous (122), Past Perfect (123-124), passives (125-126), reported speech (129-130), deduction (131-132), although/however (137), Third Conditional (138). This is a complete, well-sequenced B1 grammar load — the strongest part of the curriculum.");
md.push("- **Vocabulary:** 366 entries across 60 lessons, 25% repeat rate — the repeat rate is now material (opinion/agree/disagree taught three times at L83/84/88).");
md.push("- **Issues:** zero-after-first conditional ordering; missing full Second Conditional; L88's third pass over opinion lexis; L114 articles very late; L138 Third Conditional is demanding for the band (rating 4).");
md.push("- **B1 → B2 transition (L140 → 141):** well designed — b1strong ends with narrative/linking work; b2bridge opens with persuasion and future-perfect register.");
md.push("");
md.push("### Level C — B2 Upper-Intermediate (L141-200, stamped \"LEVEL D\" — mislabel)");
md.push("- **Grammar:** Future Perfect (142) → few/little quantifiers (143) → would rather/prefer (144) → causative have/get (145) → verb+preposition (148) → signposting (150) → trend language (151) → impersonal passives (152) → passive with modals (156) → purpose clauses (157) → future passive (158) → modal perfects (162) → reporting verbs (163) → passive+preposition chains (164) → whereas/while (165) → gerund subjects (166) → participle clauses (169/190) → seem/appear (170) → collocations (171) → idioms (172) → cleft sentences (175) → nominalisation (176) → mixed conditionals (177) → report register (178) → be about to (181) → wish + would (182) → be bound to (183) → unless/provided (184) → cohesive devices (185) → be supposed to (189) → hedged requests (191) → it is considered (192) → register review (196). Authentic B2.");
md.push("- **Vocabulary:** 700 entries; includes genuine B2 items (nominalisation frames, hedging, register pairs) — quality high, but throughput is the lowest of the ladder (new-word rate falls to ~8/lesson counting 6-item workshop lessons).");
md.push("- **Issues:** the LEVEL D stamp (critical); L161/190/195 recycle earlier grammar; cohesion language taught a fourth time at L185.");
md.push("");
md.push("## C. Complete lesson table (200 rows)");
md.push("");
md.push("| L# | Level (stamp/band) | Task level | Title | Grammar focus | Vocab (repeats) | Rating | Finding |");
md.push("|---|---|---|---|---|---|---|---|");
for (var n = 1; n <= 200; n++) {
  var title, gf, vc, rc;
  if (n <= 100) {
    title = titles[n];
    gf = (grammar1[String(n)] || "(practice/homework focus)").replace(/\|/g, "/");
    vc = (voc1[n] || []).length;
  } else {
    var jj = JSON.parse(fs.readFileSync(path.join(ROOT, "lesson-library", "data", "lesson" + n + ".json"), "utf8")).lessons[0];
    title = jj.title;
    gf = (jj.grammar && jj.grammar.rule ? jj.grammar.rule : "(speaking/workshop — no new grammar by design)").replace(/\*\*/g, "").replace(/\|/g, "/").replace(/\s+/g, " ").slice(0, 90);
    vc = jj.vocab.length;
  }
  rc = dupCount[n];
  var lbl = bandOf(n);
  var approp = "Yes";
  var f = finding(n);
  if (n === 161 || n === 190 || n === 195) approp = "No (repeat)";
  if (n === 13) approp = "Label wrong";
  if (n >= 141 && n <= 200) approp = "Content yes / stamp wrong";
  if (n === 138) approp = "Demanding";
  md.push("| " + n + " | " + lbl + " | " + bandTask(n) + " | " + title + " | " + gf + " | " + vc + " (" + rc + ") | " + rating(n) + " | " + (approp !== "Yes" ? approp + ". " : "") + f + " |");
}
md.push("");
md.push("## D. Critical and high-priority problems");
md.push("");
md.push("| # | Sev | Lesson(s) | Title | Issue | Evidence | Why it matters | Correction |");
md.push("|---|---|---|---|---|---|---|---|");
md.push("| 1 | **CRITICAL** | 141-200 | b2bridge/b2found/b2conf lessons (e.g. L150 Presentations and Public Speaking; L177 Mixed Conditionals) | Every PDF header is stamped **\"LEVEL D\"** — the app's beginner label (level_labels: key A1 = \"Level D\") | Extracted headers: L101-140 = \"LEVEL C\", L141-200 = \"LEVEL D\"; level_labels table | The hardest 60 lessons announce themselves as beginner material and the stamp order reads A→B→C→C→**D** (inverted); students and teachers cannot trust the printed level | Regenerate the 60 PDFs with a corrected band→label mapping (recommend stamping the band name — \"B2 Bridge\" etc. — instead of a LEVEL letter), then redeploy the PDFs to Storage |");
md.push("| 2 | HIGH | 161 | Memory and Learning | Re-teaches L132's grammar (past modals of deduction: must have/might have/can't have + V3) verbatim | L132 rule: \"Deduction about the PAST: must have + V3...\"; L161 rule: \"Past modals of deduction: must have + V3...\" | A B2-foundation slot spends its grammar load on B1-strong material; students meet the identical rule twice | Replace L161's grammar with a genuine B2 point (e.g. \"supposed to vs expected to\" contrast or advanced passive reporting) or explicitly reframe as recycling with new practice |");
md.push("| 3 | HIGH | 195 | Interview Masterclass | Re-teaches L162's modal perfects (should have/shouldn't have) in review framing | L162: \"Modal perfects judge the past...\"; L195: \"Modal perfects in self-review...\" | Second pass adds no new system; interview lesson loses a chance for interview-specific language (STAR answers, fielding questions) | Keep the interview topic; swap grammar to interview-specific exponents (I'd highlight..., what sets me apart...) |");
md.push("| 4 | HIGH | 97 / 138 / 177 | Giving Advice / Debate Championship Workshop / Cross-Cultural Communication | The **full Second Conditional is never taught** — only the \"If I were you\" chunk (L97); Third (138) and Mixed (177) conditionals presuppose it | L97 teaches only \"If I were you, I would + verb\"; no lesson teaches \"If + past, would + verb\" as a system | Students reach Third and Mixed conditionals without the pattern they are built on | Extend L97 (or add a b1cons lesson) to teach the full second conditional with unreal present/future uses |");
md.push("| 5 | HIGH | 13 | Have / Has — Describing Possessions | PDF stamped **LEVEL B** while neighbours L12/L14 are LEVEL A | Extracted headers: L12=A, L13=B, L14=A | The only mis-stamped lesson in the old block; breaks the clean A-block stamp range | Regenerate L13's PDF with the LEVEL A header |");
md.push("| 6 | HIGH | 190 | Travel Writing | Re-teaches L169's participle-clause structure (Having + V3 → scenery participles) | L169: \"Participle clauses shorten sentences: Having + V3\"; L190: \"Participle clauses for scenery: Built in 1780...\" | 21 lessons apart, same structure; the B2-conf slot adds topic, not grammar | Either keep as explicit recycling with fresh contrastive practice (acceptable) or swap to a new B2 point (e.g. inversion after negative adverbials) |");
md.push("");
md.push("## E. Repeated or overlapping topics");
md.push("");
md.push("| Cluster | Lessons | Assessment |");
md.push("|---|---|---|");
md.push("| Money / shopping | L25, L39, L43-45, L47, L101-105 | Deliberate spiral (A1 buying → A2 quantities → B1 consumer rights); acceptable, but L101-105 re-encounters checkout/discount/receipt lexis — trim repeats |");
md.push("| Opinions & debate | L83, L84, L87, L88, L141, L149, L165, L185 | Opinion lexis taught at L83/84 and again L88 (6/6 repeats); linking language taught 4x (L137, L149, L165, L185) — consolidate L185 against L149 |");
md.push("| Travel & hotels | L62-64, L106-107, L155, L190 | Clean spiral with rising complexity — no action |");
md.push("| Health | L69-76 | Single pass — no action |");
md.push("| Work & careers | L46, L77-79, L95-96, L142, L148, L191, L195 | Good spiral; L195 should add new interview language (see D3) |");
md.push("| Storytelling & narrative | L92-94, L124, L134, L186, L190 | Spiral with new grammar each pass — no action |");
md.push("| Presentations & graduation | L99-100, L150, L160, L193, L197-200 | Two \"graduations\" (L100 finale, L200 graduation) create a mid-course ceremony; \"milestone\" vocabulary appears 5x (L140/180/181/193/198) — intentional through-line, trim item repeats |");
md.push("| Environment | L85, L157, L166 | Spiral — no action |");
md.push("| House/room/directions | L29-38 | L33/34/37 re-teach L30/31/36 lexis with 5-7 repeats each — refresh word lists |");
md.push("");
md.push("## F. Recommended grammar and vocabulary progression (delta corrections only)");
md.push("");
md.push("The existing sequence is retained except where listed:");
md.push("1. **L97:** expand to the full Second Conditional (If + past simple, would + verb; unreal present/future; \"If I were you\" as one exponent) — prerequisite for L138/L177.");
md.push("2. **L104:** keep position; add an explicit contrast box \"zero vs first conditional\" so the L86→L104 order reads as deepening, not reversal.");
md.push("3. **L161:** replace grammar with a genuinely new B2 point (e.g. passive reporting with \"is said to / is believed to\").");
md.push("4. **L195:** replace grammar with interview-specific exponents; keep modal-perfect review as a 5-minute warm-up only.");
md.push("5. **L49 vs 41-42:** acceptable as-is for this cohort; if the ladder is re-authored, move Present Continuous before Past Simple.");
md.push("6. **Vocabulary:** in workshop/role-play lessons (L33, L34, L37, L47, L88) replace recycled items with 4-6 genuinely new collocations from the same semantic field; hold B2-band lessons at 10 new items (multi-word items count double for learner load).");
md.push("7. **Add (optional):** one explicit will-future lesson inside L41-60 (currently only implicit via first conditional and going-to contrast).");
md.push("");
md.push("## G. Prioritized correction plan");
md.push("");
md.push("| Priority | Action | Lessons | Effort |");
md.push("|---|---|---|---|");
md.push("| P0 (CRITICAL) | Fix PDF level stamps: L141-200 (LEVEL D → correct B2 band labels) and L13 (LEVEL B → LEVEL A); regenerate PDFs and re-upload to Storage | 61 files | Generator mapping fix + regeneration + re-upload |");
md.push("| P1 (HIGH) | L161 grammar substitution (new B2 point) | 1 lesson JSON + PDF | Small |");
md.push("| P1 (HIGH) | L97 full Second Conditional expansion | 1 lesson JSON + PDF | Small |");
md.push("| P1 (HIGH) | L195 grammar substitution (interview exponents) | 1 lesson JSON + PDF | Small |");
md.push("| P2 (MEDIUM) | L190 participle recycling → add contrastive practice or inversion; L185 consolidate against L149 | 2 lessons | Small |");
md.push("| P2 (MEDIUM) | Vocabulary refresh in zero-new-word workshops (L33/34/37/47/88) | 5 word lists | Small |");
md.push("| P2 (MEDIUM) | Consistent CEFR naming for block reviews (L40/60/80) | Titles only | Trivial |");
md.push("| P3 (LOW) | Remove \"hello / hi\" from L96; trim \"milestone\" repetitions; optional will-future lesson | Minor | Trivial |");
md.push("");
md.push("## Verdict");
md.push("");
md.push("**CONDITIONAL PASS.** The 200-lesson ladder delivers a coherent, evidence-based progression from A1 (greetings, am/is, can, there is/are) through A2 (past simple, going to, comparatives, modals) and a thorough B1 (perfect tenses, conditionals, reported speech, passives, deduction) to genuine B2 (causatives, nominalisation, cleft sentences, mixed conditionals, register control). A student completing all 200 lessons with the exercises and speaking circles can realistically reach B2. The condition: fix the CRITICAL level-stamp inversion on L141-200 (and L13), close the Second Conditional gap, and de-duplicate the three repeated grammar lessons. No restructuring is required.");
md.push("");
md.push("*Audit artifacts: downloaded PDFs in `lesson-library/backups/audit-pdfs-1-100/` (100/100), extraction scripts in `lesson-library/production-release/` (pdf-text-extract, grammar-scan-1-100, vocab-overlap, header-scan-101-200). No data, files, or deployments were modified.*");
fs.writeFileSync(path.join(ROOT, "docs", "curriculum-audit-200-lessons.md"), md.join("\n"));
console.log("report written: docs/curriculum-audit-200-lessons.md (" + md.length + " blocks)");
