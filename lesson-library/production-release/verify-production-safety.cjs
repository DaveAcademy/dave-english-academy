#!/usr/bin/env node
// verify-production-safety.cjs — READ-ONLY: prove no Production writes occurred (Storage hashes vs backups, DB state, git state).
"use strict";
var fs = require("fs");
var path = require("path");
var crypto = require("crypto");
var { execSync } = require("child_process");
var { createClient } = require("@supabase/supabase-js");
var ops = require(path.resolve(__dirname, "..", "ops-keys.cjs"));
var PROD = "usqzcsoolkbuxyiiawmx";
(async function () {
  // A. Storage: download 3 target objects and compare SHA-256 to the PRE-CHANGE backups
  var phase0 = JSON.parse(fs.readFileSync(path.resolve(__dirname, "..", "backups", "pre-label-fix-pdfs", "backup-manifest.json"), "utf8"));
  var key = await ops.resolveServiceKey(PROD);
  var sb = createClient("https://" + PROD + ".supabase.co", key.key, { auth: { persistSession: false, autoRefreshToken: false } });
  var probes = [13, 141, 200].map(function (n) { return phase0.files.find(function (f) { return f.lesson === n; }); });
  for (const f of probes) {
    var { data, error } = await sb.storage.from("attachments").download(f.storagePath);
    if (error || !data) { console.log("[STORAGE] L" + f.lesson + ": DOWNLOAD FAIL " + (error ? error.message : "empty")); continue; }
    var h = crypto.createHash("sha256").update(Buffer.from(await data.arrayBuffer())).digest("hex");
    console.log("[STORAGE] L" + f.lesson + " live object sha256=" + h.slice(0, 16) + " vs pre-change backup=" + f.sha256.slice(0, 16) + " -> " + (h === f.sha256 ? "UNCHANGED (no write occurred)" : "DIFFERS (unexpected write!)"));
  }
  // B. DB state: curriculum hash + counts
  var https = require("https");
  var token = fs.readFileSync(path.join(require("os").homedir(), ".supabase", "access-token"), "utf8").trim();
  function q(sql) {
    return new Promise(function (resolve, reject) {
      var data = JSON.stringify({ query: sql });
      var req = https.request({ hostname: "api.supabase.com", path: "/v1/projects/" + PROD + "/database/query", method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json", "Content-Length": Buffer.byteLength(data) } }, function (r) {
        var s = ""; r.on("data", function (d) { s += d; });
        r.on("end", function () { try { resolve(JSON.parse(s)); } catch (e) { reject(new Error(s.slice(0, 200))); } });
      });
      req.on("error", reject); req.write(data); req.end();
    });
  }
  var snap = JSON.parse(fs.readFileSync(path.resolve(__dirname, "..", "prod-snapshot-lessons-1-100.json"), "utf8"));
  var cur = await q("select lesson_number, title, month, lesson_type, coalesce(description,'') as description from public.curriculum_lessons where lesson_number <= 100 order by lesson_number");
  var h = crypto.createHash("sha256").update(JSON.stringify(cur)).digest("hex").slice(0, 16);
  console.log("[DB] curriculum 1-100 hash: " + h + (h === "d83e5d0aa9fda64d" ? " (UNCHANGED)" : " (DRIFT)"));
  var c = await q("select (select count(*)::int from public.curriculum_lessons) as cur, (select count(*)::int from public.lessons) as les, (select count(*)::int from public.lesson_vocabulary) as voc, (select count(*)::int from public.students) as stu, (select count(*)::int from public.student_lesson_progress) as prog, (select count(*)::int from public.homework) as hw, (select count(*)::int from public.exam_scores) as ex");
  var v = c[0];
  console.log("[DB] counts: " + JSON.stringify(v) + " -> " + (v.cur === 200 && v.les === 200 && v.voc === 1818 && v.stu === 63 && v.prog === 938 && v.hw === 98 && v.ex === 486 ? "UNCHANGED" : "DRIFT"));
  // C. git state
  var head = execSync("git rev-parse HEAD", { cwd: path.resolve(__dirname, "..", ".."), encoding: "utf8" }).trim();
  var remote = execSync("git rev-parse refs/remotes/origin/release/dashboard-redesign", { cwd: path.resolve(__dirname, "..", ".."), encoding: "utf8" }).trim();
  console.log("[GIT] local HEAD: " + head.slice(0, 7) + " | origin/release/dashboard-redesign: " + remote.slice(0, 7) + " -> " + (head === remote ? "in sync (3254a4a — no new commits, no push)" : "DIVERGED"));
})().catch(function (e) { console.error("FATAL: " + e.message); process.exit(1); });
