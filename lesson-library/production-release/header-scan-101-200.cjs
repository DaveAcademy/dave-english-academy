#!/usr/bin/env node
// header-scan-101-200.cjs — extract LEVEL marker from all local 101-200 PDFs.
"use strict";
var fs = require("fs");
var path = require("path");
var dir = path.resolve(__dirname, "..", "pdf");
(async function () {
  var modUrl = "file:///" + path.resolve(__dirname, "..", "..", "node_modules", "pdfjs-dist", "legacy", "build", "pdf.mjs").replace(/\\/g, "/");
  var pdfjs = await import(modUrl);
  for (var n = 101; n <= 200; n++) {
    var f = "Lesson_" + String(n).padStart(3, "0") + "_";
    var file = fs.readdirSync(dir).find(function (x) { return x.startsWith(f) && x.endsWith(".pdf"); });
    if (!file) { console.log(n + " | MISSING"); continue; }
    try {
      var data = new Uint8Array(fs.readFileSync(path.join(dir, file)));
      var doc = await pdfjs.getDocument({ data: data, useSystemFonts: true }).promise;
      var tc = await (await doc.getPage(1)).getTextContent();
      var head = tc.items.map(function (it) { return it.str; }).join(" ").replace(/\s+/g, " ");
      var lvl = (head.match(/LEVEL\s+[A-Z0-9]+/i) || ["?"])[0];
      console.log(n + " | " + lvl.replace(/LEVEL /i, ""));
    } catch (e) { console.log(n + " | EXTRACT-FAIL " + e.message.slice(0, 60)); }
  }
})();
