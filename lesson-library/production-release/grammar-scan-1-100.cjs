#!/usr/bin/env node
// grammar-scan-1-100.cjs — extract grammar teaching points from all 100 PDFs (grammar section + cue patterns).
"use strict";
var fs = require("fs");
var path = require("path");
var dir = path.resolve(__dirname, "..", "backups", "audit-pdfs-1-100");
(async function () {
  var rows = {};
  var modUrl = "file:///" + path.resolve(__dirname, "..", "..", "node_modules", "pdfjs-dist", "legacy", "build", "pdf.mjs").replace(/\\/g, "/");
  var pdfjs = await import(modUrl);
  for (var n = 1; n <= 100; n++) {
    var f = "Lesson_" + String(n).padStart(3, "0") + ".pdf";
    var fp = path.join(dir, f);
    if (!fs.existsSync(fp)) { console.log(n + " | MISSING-PDF"); continue; }
    try {
      var data = new Uint8Array(fs.readFileSync(fp));
      var doc = await pdfjs.getDocument({ data: data, useSystemFonts: true }).promise;
      var text = "";
      for (var p = 1; p <= doc.numPages; p++) {
        var tc = await (await doc.getPage(p)).getTextContent();
        text += tc.items.map(function (it) { return it.str; }).join(" ") + "\n";
      }
      var flat = text.replace(/\s+/g, " ");
      var lvl = (flat.match(/LEVEL\s+[A-Z0-9]+/i) || ["?"])[0];
      // grammar section: text after "Grammar" heading up to next known section heading
      var gm = flat.match(/(?:⚙|📘|📖)?\s*Grammar[!:]?\s*([^]{0,160}?)(?:Practice|Mashq|Let's Practice|✍|Speaking|💬)/i);
      var g = gm ? gm[1].trim().slice(0, 150) : "";
      if (!g) {
        // fallback: look for verb-tense cue words anywhere
        var cues = ["Present Simple", "Present Continuous", "Past Simple", "Future", "going to", "Comparative", "Superlative", "can \\/ can't", "have \\/ has", "there is", "there are", "Prepositions", "Adverbs of Frequency", "First Conditional", "Question", "Imperative", "Possessive", "Articles", "Countable", "Modals", "Present Perfect"];
        var found = cues.filter(function (c) { return new RegExp(c, "i").test(flat); });
        g = found.join(", ");
      }
      console.log(n + " | " + lvl.replace("LEVEL ", "") + " | " + (g.replace(/\s+/g, " ").slice(0, 140) || "(no explicit grammar section found)"));
      rows[String(n)] = g.replace(/\s+/g, " ").slice(0, 160) || "(practice/homework focus)";
    } catch (e) {
      console.log(n + " | EXTRACT-FAIL: " + e.message.slice(0, 80));
    }
  }
  fs.writeFileSync(path.join(__dirname, "grammar-scan-1-100.json"), JSON.stringify(rows, null, 1));
})();