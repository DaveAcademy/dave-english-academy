#!/usr/bin/env node
// label-only-diff.cjs — compare regenerated PDFs vs pre-change backups: ONLY the header pill may differ.
"use strict";
var fs = require("fs");
var path = require("path");
(async function () {
  var modUrl = "file:///" + path.resolve(__dirname, "..", "..", "node_modules", "pdfjs-dist", "legacy", "build", "pdf.mjs").replace(/\\/g, "/");
  var pdfjs = await import(modUrl);
  async function textOf(p) {
    var data = new Uint8Array(fs.readFileSync(p));
    var doc = await pdfjs.getDocument({ data: data, useSystemFonts: true }).promise;
    var pages = [];
    for (var i = 1; i <= doc.numPages; i++) {
      var tc = await (await doc.getPage(i)).getTextContent();
      pages.push(tc.items.map(function (it) { return it.str; }).join(" ").replace(/\s+/g, " ").trim());
    }
    return { pages: pages, numPages: doc.numPages };
  }
  var backupDir = path.resolve(__dirname, "..", "backups", "pre-label-fix-pdfs");
  var newDir = path.resolve(__dirname, "..", "pdf");
  var clean = 0, diffs = [];
  for (var n = 141; n <= 200; n++) {
    var pad = String(n).padStart(3, "0");
    var oldF = path.join(backupDir, "Lesson_" + pad + "_");
    var oldFile = fs.readdirSync(backupDir).find(function (x) { return x.startsWith("Lesson_" + pad + "_"); });
    var newFile = fs.readdirSync(newDir).find(function (x) { return x.startsWith("Lesson_" + pad + "_"); });
    if (!oldFile || !newFile) { diffs.push(n + ":file-missing"); continue; }
    var o = await textOf(path.join(backupDir, oldFile));
    var nw = await textOf(path.join(newDir, newFile));
    if (o.numPages !== nw.numPages) { diffs.push(n + ":page-count " + o.numPages + "->" + nw.numPages); continue; }
    var pageDiffs = [];
    for (var i = 0; i < o.numPages; i++) {
      if (o.pages[i] === nw.pages[i]) continue;
      var a = o.pages[i], b = nw.pages[i];
      // normalise: if the only change is the pill token, accept
      var bn = b.replace(/LEVEL\s+C/g, "LEVEL D");
      if (a === bn) { pageDiffs.push("p" + (i + 1) + ":pill-only"); continue; }
      // token-level diff for reporting
      var at = a.split(" "), bt = b.split(" ");
      var dif = [];
      for (var t = 0; t < Math.max(at.length, bt.length); t++) if (at[t] !== bt[t]) dif.push((at[t] || "∅") + "->" + (bt[t] || "∅"));
      pageDiffs.push("p" + (i + 1) + ": " + dif.slice(0, 6).join(" | "));
    }
    if (pageDiffs.length === 0) { clean++; continue; }
    var only = pageDiffs.every(function (d) { return d.indexOf("pill-only") >= 0; });
    if (only) clean++; else diffs.push(n + ": " + pageDiffs.join(" ; ").slice(0, 200));
  }
  console.log("label-only changes confirmed: " + clean + "/60");
  console.log("unexpected diffs: " + (diffs.length ? "\n  " + diffs.join("\n  ") : "none"));
  process.exit(diffs.length ? 1 : 0);
})();
