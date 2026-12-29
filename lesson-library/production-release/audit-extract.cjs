#!/usr/bin/env node
// audit-extract.cjs — extract level marker + text metrics from downloaded 1-100 PDFs.
"use strict";
var fs = require("fs");
var path = require("path");
var dir = path.resolve(__dirname, "..", "backups", "audit-pdfs-1-100");
(async function () {
  var modUrl = "file:///" + path.resolve(__dirname, "..", "..", "node_modules", "pdfjs-dist", "legacy", "build", "pdf.mjs").replace(/\\/g, "/");
  var pdfjs = await import(modUrl);
  var files = fs.readdirSync(dir).filter(function (f) { return f.endsWith(".pdf"); }).sort();
  for (const f of files) {
    try {
      var data = new Uint8Array(fs.readFileSync(path.join(dir, f)));
      var doc = await pdfjs.getDocument({ data: data, useSystemFonts: true }).promise;
      var text = [];
      for (var p = 1; p <= doc.numPages; p++) {
        var tc = await (await doc.getPage(p)).getTextContent();
        text.push(tc.items.map(function (it) { return it.str; }).join(" "));
      }
      var full = text.join(" ").replace(/\s+/g, " ").trim();
      var lvl = (full.match(/LEVEL\s+[A-Z0-9]+/i) || [])[0] || "?";
      var words = full.toLowerCase().match(/[a-z']+/g) || [];
      var sentences = full.split(/[.!?]+/).filter(function (s) { return s.trim().length > 10; });
      var avgLen = sentences.length ? Math.round(words.length / sentences.length) : 0;
      console.log(f + " | " + lvl + " | pages=" + doc.numPages + " words=" + words.length + " avgSentLen=" + avgLen);
    } catch (e) {
      console.log(f + " | EXTRACT-FAIL: " + e.message.slice(0, 80));
    }
  }
})();
