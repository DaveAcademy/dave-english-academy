#!/usr/bin/env node
// vocab-overlap.cjs — READ-ONLY: per-lesson vocabulary + cross-lesson repetition analysis for all 200 lessons.
"use strict";
var fs = require("fs");
var path = require("path");
var PROD = "usqzcsoolkbuxyiiawmx";
var https = require("https");
var os = require("os");
var token = fs.readFileSync(path.join(os.homedir(), ".supabase", "access-token"), "utf8").trim();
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
var snap = JSON.parse(fs.readFileSync(path.resolve(__dirname, "..", "prod-snapshot-lessons-1-100.json"), "utf8"));
function bandOf(n) {
  if (n <= 40) return "A-pdf";
  if (n <= 80) return "B-pdf";
  if (n <= 100) return "C-pdf";
  return JSON.parse(fs.readFileSync(path.resolve(__dirname, "..", "data", "lesson" + n + ".json"), "utf8")).lessons[0].band;
}
(async function () {
  // 1-100 vocab from snapshot (map lesson_id -> lesson_number)
  var byId = {};
  snap.curriculumLessons.forEach(function (c) { byId[c.id] = c.lesson_number; });
  var voc1 = {}; // num -> [words]
  snap.lessonVocabulary.forEach(function (v) {
    var l = snap.lessons.find(function (x) { return x.id === v.lesson_id; });
    if (!l) return;
    var num = byId[l.curriculum_lesson_id];
    (voc1[num] = voc1[num] || []).push(v.english.toLowerCase().trim());
  });
  // 101-200 vocab from JSONs
  var voc2 = {};
  for (var n = 101; n <= 200; n++) {
    var j = JSON.parse(fs.readFileSync(path.resolve(__dirname, "..", "data", "lesson" + n + ".json"), "utf8"));
    voc2[n] = j.lessons[0].vocab.map(function (v) { return v.w.toLowerCase().trim(); });
  }
  // per-lesson: count + how many words already seen in EARLIER lessons (first-occurrence analysis)
  var seen = {};
  var rows = [];
  var totalDup = 0;
  for (var n2 = 1; n2 <= 200; n2++) {
    var words = voc1[n2] || voc2[n2] || [];
    var dups = [];
    words.forEach(function (w) {
      if (seen[w]) dups.push(w + "(L" + seen[w] + ")");
      else seen[w] = n2;
    });
    totalDup += dups.length;
    rows.push({ n: n2, band: bandOf(n2), count: words.length, dupCount: dups.length, dups: dups.slice(0, 4).join(",") });
  }
  console.log("TOTAL vocab entries: " + (938 + 880) + " ; first-occurrence duplicates: " + totalDup);
  console.log("lesson | band | count | repeatCount | repeats(first 4)");
  rows.forEach(function (r) {
    if (r.dupCount > 0) console.log("L" + r.n + " | " + r.band + " | " + r.count + " | " + r.dupCount + " | " + r.dups);
  });
  // lessons with zero repeats (clean) count per band
  var bandStats = {};
  rows.forEach(function (r) {
    var b = r.band;
    bandStats[b] = bandStats[b] || { lessons: 0, words: 0, dups: 0 };
    bandStats[b].lessons++; bandStats[b].words += r.count; bandStats[b].dups += r.dupCount;
  });
  console.log("\nband stats: band | lessons | words | repeats");
  Object.keys(bandStats).forEach(function (b) { var s = bandStats[b]; console.log(b + " | " + s.lessons + " | " + s.words + " | " + s.dups); });
})().catch(function (e) { console.error("FATAL: " + e.message); process.exit(1); });
