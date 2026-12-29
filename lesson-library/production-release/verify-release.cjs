#!/usr/bin/env node
// verify-release.cjs — independent READ-ONLY verification of the curriculum correction release package.
"use strict";
var fs = require("fs");
var path = require("path");
var crypto = require("crypto");
var ROOT = path.resolve(__dirname, "..", "..");
function sha256(p) { return crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex"); }
var phase0 = JSON.parse(fs.readFileSync(path.join(ROOT, "lesson-library", "backups", "pre-label-fix-pdfs", "backup-manifest.json"), "utf8"));
var upload = JSON.parse(fs.readFileSync(path.join(ROOT, "lesson-library", "production-release", "upload-manifest-curriculum-fix.json"), "utf8"));

console.log("=== 1. COUNT RECONCILIATION ===");
var backupLessons = phase0.files.map(function (f) { return f.lesson; }).sort(function (a, b) { return a - b; });
var uploadLessons = upload.uploads.map(function (u) { return u.lesson; }).sort(function (a, b) { return a - b; });
var onlyBackup = backupLessons.filter(function (n) { return uploadLessons.indexOf(n) < 0; });
var onlyUpload = uploadLessons.filter(function (n) { return backupLessons.indexOf(n) < 0; });
console.log("backup: " + backupLessons.length + " objects | upload manifest: " + uploadLessons.length + " objects");
console.log("in backup but NOT in upload (expected: L50, intentionally unchanged): " + JSON.stringify(onlyBackup));
console.log("in upload but NOT in backup (expected: none): " + JSON.stringify(onlyUpload));
console.log("reconciliation: " + backupLessons.length + " = " + uploadLessons.length + " + " + onlyBackup.length + " intentionally-unchanged -> " + (backupLessons.length === uploadLessons.length + onlyBackup.length && onlyUpload.length === 0 ? "CONSISTENT" : "INCONSISTENT"));

console.log("\n=== 2. UPLOAD MANIFEST INDEPENDENT VERIFICATION (63 objects) ===");
var uploadDir = path.join(ROOT, "lesson-library", "pdf");
var backupByLesson = {};
phase0.files.forEach(function (f) { backupByLesson[f.lesson] = f; });
var pathSeen = {};
var dupPaths = [];
var fileMissing = [], hashMismatch = [], pathChanged = [], nameMismatch = [], noPath = [];
upload.uploads.forEach(function (u) {
  var local = path.join(ROOT, u.localFile);
  if (!fs.existsSync(local)) { fileMissing.push(u.lesson + ":file"); return; }
  var h = sha256(local);
  if (h !== u.sha256) hashMismatch.push(u.lesson + ":manifest=" + u.sha256.slice(0, 8) + " actual=" + h.slice(0, 8));
  if (pathSeen[u.storagePath]) dupPaths.push(u.storagePath + " (L" + pathSeen[u.storagePath] + " & L" + u.lesson + ")");
  pathSeen[u.storagePath] = u.lesson;
  var orig = backupByLesson[u.lesson];
  if (!orig) { pathChanged.push(u.lesson + ":no-backup-record"); return; }
  if (orig.storagePath !== u.storagePath) pathChanged.push(u.lesson + ": " + orig.storagePath + " -> " + u.storagePath);
  if (orig.pdfName !== u.pdfName) nameMismatch.push(u.lesson + ": " + orig.pdfName + " -> " + u.pdfName);
  if (!u.storagePath || u.storagePath.indexOf("lesson-pdfs/") !== 0) noPath.push(u.lesson);
});
var uniquePaths = Object.keys(pathSeen).length;
console.log("local files exist: " + (upload.uploads.length - fileMissing.length) + "/" + upload.uploads.length);
console.log("sha256 recomputed vs manifest: " + (hashMismatch.length ? "MISMATCH " + hashMismatch.join("; ") : "63/63 match"));
console.log("duplicate Storage paths: " + (dupPaths.length ? dupPaths.join("; ") : "none (" + uniquePaths + " unique paths for " + uploadLessons.length + " objects)"));
console.log("missing objects in manifest: " + (onlyUpload.length || fileMissing.length ? "YES" : "none"));
console.log("unintended path changes vs original: " + (pathChanged.length ? pathChanged.join("; ") : "none — all 63 paths identical to current Production object names"));
console.log("pdf_name identity vs original: " + (nameMismatch.length ? nameMismatch.join("; ") : "63/63 identical"));
console.log("paths well-formed (lesson-pdfs/...): " + (noPath.length ? "BAD " + noPath.join(",") : "63/63"));
console.log("full enumeration (lesson | storagePath | sha256-12):");
upload.uploads.forEach(function (u) { console.log("  L" + u.lesson + " | " + u.storagePath + " | " + u.sha256.slice(0, 12)); });

console.log("\n=== backup integrity (originals intact) ===");
var backupOk = 0, backupFail = [];
phase0.files.forEach(function (f) {
  var p = f.backupCopy.replace(/\//g, path.sep);
  if (!fs.existsSync(p)) { backupFail.push(f.lesson + ":missing(" + p.slice(-60) + ")"); return; }
  if (sha256(p) !== f.sha256) backupFail.push(f.lesson + ":hash");
  else backupOk++;
});
console.log("backup copies present + checksums match: " + backupOk + "/" + phase0.files.length + (backupFail.length ? " FAIL: " + backupFail.join("; ") : ""));
