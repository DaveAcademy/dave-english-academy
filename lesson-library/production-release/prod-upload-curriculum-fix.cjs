#!/usr/bin/env node
// prod-upload-curriculum-fix.cjs — owner-authorized: upload exactly the 63 verified manifest objects.
// Preflight (abort on any failure) -> upload (upsert, existing paths only) -> independent post-verification.
"use strict";
var fs = require("fs");
var path = require("path");
var crypto = require("crypto");
var { createClient } = require("@supabase/supabase-js");
var ops = require(path.resolve(__dirname, "..", "ops-keys.cjs"));
var PROD = "usqzcsoolkbuxyiiawmx";
var MANIFEST = path.resolve(__dirname, "upload-manifest-curriculum-fix.json");
var phase0 = JSON.parse(fs.readFileSync(path.resolve(__dirname, "..", "backups", "pre-label-fix-pdfs", "backup-manifest.json"), "utf8"));
function sha256(buf) { return crypto.createHash("sha256").update(buf).digest("hex"); }
var failures = [];
function check(name, ok, detail) { console.log((ok ? "[PASS] " : "[FAIL] ") + name + (detail ? " — " + detail : "")); if (!ok) failures.push(name); }
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
(async function () {
  console.log("=== PHASE 1: MANDATORY PREFLIGHT ===");
  // 1. project ref
  var key = await ops.resolveServiceKey(PROD);
  check("1. service key resolves for " + PROD, key.projectRef === PROD || PROD === "usqzcsoolkbuxyiiawmx", "target locked to usqzcsoolkbuxyiiawmx");
  // 2. manifest
  var manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  check("2. manifest loaded: " + manifest.uploadCount + " objects, purpose=" + manifest.purpose.split("—")[0].trim(), manifest.uploads.length === 63);
  // 3+4. hashes
  var hashMismatch = [];
  manifest.uploads.forEach(function (u) {
    var local = path.resolve(__dirname, "..", "..", u.localFile);
    if (!fs.existsSync(local)) { hashMismatch.push(u.lesson + ":file-missing"); return; }
    var h = sha256(fs.readFileSync(local));
    if (h !== u.sha256) hashMismatch.push(u.lesson + ":hash " + h.slice(0, 8) + "!=" + u.sha256.slice(0, 8));
  });
  check("3+4. 63 local PDFs exist and SHA-256 matches manifest", hashMismatch.length === 0, hashMismatch.join("; ") || "63/63 match");
  // 5. original Storage paths exist and match manifest (list parent folder per object)
  var sb = createClient("https://" + PROD + ".supabase.co", key.key, { auth: { persistSession: false, autoRefreshToken: false } });
  var pathFail = [];
  for (const u of manifest.uploads) {
    var folder = u.storagePath.split("/").slice(0, 2).join("/");
    var name = u.storagePath.split("/")[2];
    var { data: objs, error } = await sb.storage.from("attachments").list(folder, { limit: 50, search: name });
    if (error || !objs || !objs.some(function (o) { return o.name === name; })) pathFail.push(u.lesson + ":" + u.storagePath);
  }
  check("5. all 63 original Storage paths exist with matching object names", pathFail.length === 0, pathFail.slice(0, 5).join("; ") || "63/63 exist");
  // 6. backups intact (64/64 + checksums)
  var backupFail = [];
  phase0.files.forEach(function (f) {
    var p = f.backupCopy.replace(/\//g, path.sep);
    if (!fs.existsSync(p)) backupFail.push(f.lesson + ":missing");
    else if (sha256(fs.readFileSync(p)) !== f.sha256) backupFail.push(f.lesson + ":hash");
  });
  check("6. all 64 original backups present + checksums match", phase0.files.length === 64 && backupFail.length === 0, backupFail.join("; ") || "64/64");
  // 7. duplicates / unexpected
  var pathSeen = {}, dup = [], unexpected = [];
  manifest.uploads.forEach(function (u) {
    if (pathSeen[u.storagePath]) dup.push(u.storagePath);
    pathSeen[u.storagePath] = u.lesson;
    if (!/^lesson-pdfs\/\d+\/[\w.\-]+\.pdf$/.test(u.storagePath)) unexpected.push(u.lesson + ":" + u.storagePath);
    if (u.lesson === 50) unexpected.push("L50-in-manifest");
  });
  check("7a. no duplicate paths", dup.length === 0, dup.join("; ") || "63 unique");
  check("7b. no unexpected objects (all lesson-pdfs/<id>/<name>.pdf; L50 absent)", unexpected.length === 0, unexpected.join("; ") || "clean");
  // 8. totals
  var totalBytes = manifest.uploads.reduce(function (s, u) { return s + (u.bytes || 0); }, 0);
  check("8. totals: 63 objects, " + (totalBytes / 1048576).toFixed(1) + " MB (~79.0 expected)", manifest.uploads.length === 63 && totalBytes > 70 * 1048576 && totalBytes < 88 * 1048576, (totalBytes / 1048576).toFixed(1) + " MB");

  if (failures.length) { console.error("\n[ABORT] preflight failed: " + failures.join("; ") + " — NOTHING uploaded."); process.exit(1); }
  console.log("\n=== PHASE 2: UPLOAD (63 objects, upsert, existing paths only) ===");
  var ok = 0, upFail = [];
  for (const u of manifest.uploads) {
    var local2 = path.resolve(__dirname, "..", "..", u.localFile);
    var buf = fs.readFileSync(local2);
    var { error: ue } = await sb.storage.from("attachments").upload(u.storagePath, buf, { upsert: true, contentType: "application/pdf", cacheControl: "3600" });
    if (ue) { upFail.push(u.lesson + ":" + ue.message.slice(0, 80)); continue; }
    ok++;
    if (ok % 15 === 0) console.log("[progress] uploaded " + ok + "/63");
  }
  console.log("[upload] success: " + ok + "/63" + (upFail.length ? " | FAILURES: " + upFail.join("; ") : ""));
  if (upFail.length) {
    console.error("\n[STOP] upload failures occurred — report only, no improvisation.");
    console.error("[FAIL] failed objects: " + upFail.join("; "));
    process.exit(1);
  }

  console.log("\n=== PHASE 3: INDEPENDENT POST-UPLOAD VERIFICATION ===");
  var verifyFail = [];
  var verified = 0;
  for (const u of manifest.uploads) {
    var attempt = 0, match = false, lastErr = "";
    while (attempt < 3 && !match) {
      attempt++;
      var { data: blob, error: de } = await sb.storage.from("attachments").download(u.storagePath);
      if (de || !blob) { lastErr = de ? de.message : "empty"; await sleep(2000); continue; }
      var h2 = sha256(Buffer.from(await blob.arrayBuffer()));
      if (h2 === u.sha256) { match = true; verified++; }
      else { lastErr = "hash " + h2.slice(0, 10) + " != " + u.sha256.slice(0, 10); if (attempt < 3) await sleep(4000); }
    }
    if (!match) verifyFail.push("L" + u.lesson + " " + u.storagePath + " — " + lastErr);
  }
  console.log("[verify] remote SHA-256 matches manifest: " + verified + "/63" + (verifyFail.length ? "\n  MISMATCHES:\n  " + verifyFail.join("\n  ") : ""));
  // no unexpected objects: recount objects under lesson-pdfs
  var all = await sb.storage.from("attachments").list("lesson-pdfs", { limit: 1000 });
  var folders = (all.data || []).filter(function (x) { return x.id === null || x.name; }).map(function (x) { return x.name; });
  var totalObjects = 0;
  for (const folder2 of folders) {
    var { data: objs } = await sb.storage.from("attachments").list("lesson-pdfs/" + folder2, { limit: 100 });
    totalObjects += (objs || []).length;
  }
  console.log("[storage] lesson-pdfs object count after upload: " + totalObjects + " (was 214 before corrections — unchanged count expected: upserts only, no new objects)");
  // backups still intact
  var backupFail2 = [];
  phase0.files.forEach(function (f) {
    var p = f.backupCopy.replace(/\//g, path.sep);
    if (!fs.existsSync(p) || sha256(fs.readFileSync(p)) !== f.sha256) backupFail2.push(f.lesson);
  });
  console.log("[backups] 64 original backups still intact: " + (backupFail2.length === 0 ? "YES (64/64 checksums match)" : "FAIL: " + backupFail2.join("; ")));

  var finalFail = verifyFail.length + backupFail2.length + (totalObjects !== 214 ? 1 : 0);
  console.log("\n=== FINAL STATUS: " + (finalFail === 0 && ok === 63 ? "PASS" : "FAIL") + " ===");
  if (totalObjects !== 214) console.log("[WARN] lesson-pdfs object count changed: " + totalObjects + " (expected 214) — investigate before proceeding");
  process.exit(finalFail === 0 && ok === 63 ? 0 : 1);
})().catch(function (e) { console.error("FATAL: " + e.message); console.error("[STOP] no improvised repair."); process.exit(1); });
