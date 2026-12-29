#!/usr/bin/env node
// download-1-100-pdfs.cjs — READ-ONLY: download lessons 1-100 PDFs from Production storage for local text audit.
"use strict";
var fs = require("fs");
var path = require("path");
var { createClient } = require("@supabase/supabase-js");
var ops = require(path.resolve(__dirname, "..", "ops-keys.cjs"));
var PROD = "usqzcsoolkbuxyiiawmx";
var snap = JSON.parse(fs.readFileSync(path.resolve(__dirname, "..", "prod-snapshot-lessons-1-100.json"), "utf8"));
var outDir = path.resolve(__dirname, "..", "backups", "audit-pdfs-1-100");
fs.mkdirSync(outDir, { recursive: true });
(async function () {
  var key = await ops.resolveServiceKey(PROD);
  var sb = createClient("https://" + PROD + ".supabase.co", key.key, { auth: { persistSession: false, autoRefreshToken: false } });
  // map lesson_number -> lessons row
  var byNum = {};
  snap.lessons.forEach(function (l) {
    var cl = snap.curriculumLessons.find(function (c) { return c.id === l.curriculum_lesson_id; });
    if (cl) byNum[cl.lesson_number] = l;
  });
  var targets = process.argv[2] ? process.argv[2].split(",").map(Number) : Object.keys(byNum).map(Number);
  var ok = 0, fail = [];
  for (const n of targets.sort(function (a, b) { return a - b; })) {
    var l = byNum[n];
    if (!l || !l.pdf_path) { fail.push(n + ":no-path"); continue; }
    var outFile = path.join(outDir, "Lesson_" + String(n).padStart(3, "0") + ".pdf");
    if (fs.existsSync(outFile) && fs.statSync(outFile).size > 10000) { ok++; continue; }
    var { data, error } = await sb.storage.from("attachments").download(l.pdf_path);
    if (error || !data) { fail.push(n + ":" + (error ? error.message : "empty")); continue; }
    fs.writeFileSync(outFile, Buffer.from(await data.arrayBuffer()));
    ok++;
  }
  console.log("downloaded: " + ok + "/" + targets.length + (fail.length ? " | FAILURES: " + fail.join("; ") : ""));
})().catch(function (e) { console.error("FATAL: " + e.message); process.exit(1); });
