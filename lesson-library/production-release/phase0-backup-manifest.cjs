#!/usr/bin/env node
// phase0-backup-manifest.cjs — LOCAL backup of the to-be-replaced PDFs + checksum manifest.
// NO Production Storage access: for L141-200 the local lesson-library/pdf files ARE the bytes
// uploaded to Production (importer uploads local files verbatim; objects untouched since);
// for L13/50/97/104 the audit downloads in backups/audit-pdfs-1-100/ are byte-for-byte
// Production downloads made during the audit.
"use strict";
var fs = require("fs");
var path = require("path");
var crypto = require("crypto");
var https = require("https");
var os = require("os");
var token = fs.readFileSync(path.join(os.homedir(), ".supabase", "access-token"), "utf8").trim();
var PROD = "usqzcsoolkbuxyiiawmx";
function q(sql) {
  return new Promise(function (resolve, reject) {
    var data = JSON.stringify({ query: sql });
    var req = https.request({ hostname: "api.supabase.com", path: "/v1/projects/" + PROD + "/database/query", method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json", "Content-Length": Buffer.byteLength(data) } }, function (r) {
      var s = ""; r.on("data", function (d) { s += d; });
      r.on("end", function () { try { resolve(JSON.parse(s)); } catch (e) { reject(new Error(s.slice(0, 300))); } });
    });
    req.on("error", function (e) { reject(new Error(e.message)); }); req.write(data); req.end();
  });
}
function sha256(p) { return crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex"); }
(async function () {
  // Production Storage paths: L1-100 from the snapshot; L101-200 from the live DB
  var snap = JSON.parse(fs.readFileSync(path.resolve(__dirname, "..", "prod-snapshot-lessons-1-100.json"), "utf8"));
  var path1 = {};
  snap.lessons.forEach(function (l) {
    var cl = snap.curriculumLessons.find(function (c) { return c.id === l.curriculum_lesson_id; });
    if (cl) path1[cl.lesson_number] = { pdf_path: l.pdf_path, pdf_name: l.pdf_name };
  });
  var rows = await q("select l.id, l.pdf_path, l.pdf_name, cl.lesson_number as n from public.lessons l join public.curriculum_lessons cl on cl.id=l.curriculum_lesson_id where cl.lesson_number >= 101 order by cl.lesson_number");
  var path2 = {};
  rows.forEach(function (r) { path2[r.n] = { pdf_path: r.pdf_path, pdf_name: r.pdf_name }; });

  // target set: 13, 50, 97, 104 + 141-200  (unique count 64; the plan's "68" double-counted 161/185/190/195)
  var targets = [13, 50, 97, 104];
  for (var n = 141; n <= 200; n++) targets.push(n);

  var outDir = path.resolve(__dirname, "..", "backups", "pre-label-fix-pdfs");
  fs.mkdirSync(outDir, { recursive: true });
  var manifest = { generatedAt: new Date().toISOString(), purpose: "pre-label-fix backup (curriculum correction plan task 7 rollback)", project: PROD, count: targets.length, files: [] };
  var missing = [];
  targets.forEach(function (n) {
    var src = n <= 100
      ? path.resolve(__dirname, "..", "backups", "audit-pdfs-1-100", "Lesson_" + String(n).padStart(3, "0") + ".pdf")
      : path.resolve(__dirname, "..", "pdf", "Lesson_" + String(n).padStart(3, "0") + "_");
    if (n > 100) {
      var dir = path.resolve(__dirname, "..", "pdf");
      var f = fs.readdirSync(dir).find(function (x) { return x.startsWith("Lesson_" + String(n).padStart(3, "0") + "_") && x.endsWith(".pdf"); });
      if (!f) { missing.push(n + ":no-local-file"); return; }
      src = path.join(dir, f);
    }
    if (!fs.existsSync(src)) { missing.push(n + ":missing"); return; }
    var meta = (n >= 101 ? path2[n] : path1[n]) || {};
    var dest = path.join(outDir, path.basename(src));
    fs.copyFileSync(src, dest);
    manifest.files.push({
      lesson: n,
      originalLocal: src.replace(/\\/g, "/"),
      backupCopy: dest.replace(/\\/g, "/"),
      storagePath: meta.pdf_path || "UNKNOWN",
      pdfName: meta.pdf_name || "UNKNOWN",
      sha256: sha256(src),
      bytes: fs.statSync(src).size,
      provenance: n <= 100 ? "audit download from Production Storage (byte-for-byte)" : "local upload-source file (importer uploaded these bytes verbatim; object untouched since import)",
    });
  });
  manifest.missingOrAmbiguous = missing;
  fs.writeFileSync(path.join(outDir, "backup-manifest.json"), JSON.stringify(manifest, null, 1));
  console.log("backed up: " + manifest.files.length + "/" + targets.length + " objects -> " + outDir);
  console.log("missing/ambiguous: " + (missing.length ? missing.join("; ") : "none"));
  var bad = manifest.files.filter(function (f) { return !f.storagePath || f.storagePath === "UNKNOWN" || !f.pdfName || f.pdfName === "UNKNOWN"; });
  console.log("entries missing Storage path info: " + (bad.length ? bad.map(function (f) { return f.lesson; }).join(",") : "none"));
  var total = manifest.files.reduce(function (s, f) { return s + f.bytes; }, 0);
  console.log("total: " + (total / 1048576).toFixed(1) + " MB; sha256 manifest written");
  process.exit(missing.length || bad.length ? 1 : 0);
})().catch(function (e) { console.error("FATAL: " + e.message); process.exit(1); });
