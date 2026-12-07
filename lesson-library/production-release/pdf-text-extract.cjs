#!/usr/bin/env node
// pdf-text-extract.cjs — extract text from a PDF using pdfjs-dist legacy build (Node).
"use strict";
var path = require("path");
var pdfPath = process.argv[2];
if (!pdfPath) { console.error("usage: node pdf-text-extract.cjs <pdf>"); process.exit(1); }
(async function () {
  var fs = require("fs");
  var modUrl = "file:///" + path.resolve(__dirname, "..", "..", "node_modules", "pdfjs-dist", "legacy", "build", "pdf.mjs").replace(/\\/g, "/");
  var pdfjs = await import(modUrl);
  var data = new Uint8Array(fs.readFileSync(pdfPath));
  var doc = await pdfjs.getDocument({ data: data, useSystemFonts: true }).promise;
  var out = [];
  for (var p = 1; p <= doc.numPages; p++) {
    var page = await doc.getPage(p);
    var tc = await page.getTextContent();
    var line = tc.items.map(function (it) { return it.str; }).join(" ").replace(/\s+/g, " ").trim();
    out.push("== page " + p + " ==\n" + line);
  }
  console.log("PAGES: " + doc.numPages);
  console.log(out.join("\n"));
  var fs = require("fs");
})().catch(function (e) { console.error("EXTRACT-FAIL: " + e.message); process.exit(2); });
