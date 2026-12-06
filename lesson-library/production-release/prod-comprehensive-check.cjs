// prod-comprehensive-check.cjs — full read-only Production state verification.
"use strict";
const fs = require("fs");
const path = require("path");
const https = require("https");
const os = require("os");
const crypto = require("crypto");
const { createClient } = require("@supabase/supabase-js");
const token = fs.readFileSync(path.join(os.homedir(), ".supabase", "access-token"), "utf8").trim();
const PROD = "usqzcsoolkbuxyiiawmx";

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
async function keys(ref) {
  return new Promise(function (res, rej) {
    https.get("https://api.supabase.com/v1/projects/" + ref + "/api-keys", { headers: { Authorization: "Bearer " + token } }, function (r) {
      var s = ""; r.on("data", function (d) { s += d; }); r.on("end", function () { res(JSON.parse(s)); });
    }).on("error", rej);
  });
}

(async function () {
  var pk = await keys(PROD);
  var sr = pk.find(function (k) { return k.name === "service_role"; }).api_key;
  var anon = pk.find(function (k) { return k.name === "anon"; }).api_key;
  var sb = createClient("https://" + PROD + ".supabase.co", sr, { auth: { persistSession: false, autoRefreshToken: false } });
  var sbA = createClient("https://" + PROD + ".supabase.co", anon, { auth: { persistSession: false, autoRefreshToken: false } });

  // ---- 1. RLS hardening (from the completed RLS project) ----
  console.log("=== RLS HARDENING ===");
  var rls = await q(PROD, "select relname, relrowsecurity, relforcerowsecurity from pg_class where relname in ('game_points_forensic_log','game_level_corrections')");
  rls.forEach(function (r) {
    console.log(r.relname + ": RLS=" + r.relrowsecurity + " FORCE=" + r.relforcerowsecurity);
  });

  // ---- 2. curriculum integrity (100 lessons) ----
  console.log("\n=== CURRICULUM INTEGRITY ===");
  var cur = await q(PROD, "select count(*)::int as n from public.curriculum_lessons");
  console.log("curriculum_lessons:", cur[0].n, "(expected 100)");
  var cur100 = await q(PROD, "select lesson_number, title, month, lesson_type, coalesce(description,'') as description from public.curriculum_lessons where lesson_number <= 100 order by lesson_number");
  var hash = crypto.createHash("sha256").update(JSON.stringify(cur100)).digest("hex").slice(0, 16);
  console.log("curriculum 1-100 hash:", hash, hash === "d83e5d0aa9fda64d" ? "(UNCHANGED)" : "(DRIFT!)");

  // ---- 3. student data baseline ----
  console.log("\n=== STUDENT DATA BASELINE ===");
  var sd = await q(PROD, "select (select count(*)::int from public.students) as students, (select count(*)::int from public.student_lesson_progress) as progress, (select count(*)::int from public.homework) as homework, (select count(*)::int from public.exam_scores) as exam_scores, (select count(*)::int from public.game_sessions) as sessions");
  console.log("students:", sd[0].students, "| progress:", sd[0].progress, "| homework:", sd[0].homework, "| exam_scores:", sd[0].exam_scores, "| sessions:", sd[0].sessions);

  // ---- 4. anon access probes (should be DENIED on the two game tables) ----
  console.log("\n=== ANON ACCESS PROBES ===");
  for (var ti = 0; ti < 2; ti++) {
    var t = ti === 0 ? "game_points_forensic_log" : "game_level_corrections";
    var r = await sbA.from(t).select("*").limit(1);
    console.log("anon SELECT " + t + ": " + (r.error ? "DENIED (correct)" : "ALLOWED (security issue!)"));
  }

  // ---- 5. open-access verification (lessons readable by all students) ----
  console.log("\n=== OPEN ACCESS (from 20261130000000) ===");
  var openPdfs = await q(PROD, "select count(*)::int as n from public.lessons where pdf_path is not null");
  console.log("lessons with PDFs:", openPdfs[0].n, "(all accessible via open-access policy)");

  // ---- 6. Edge Functions ----
  var fns = await q(PROD, "select slug, verify_jwt from supabase_functions.functions where status = 'ACTIVE'");
  console.log("\n=== EDGE FUNCTIONS ===");
  fns.forEach(function (f) { console.log(f.slug + ": verify_jwt=" + f.verify_jwt); });

  // ---- 7. vocab library tables ----
  console.log("\n=== VOCAB LIBRARY TABLES ===");
  var vt = await q(PROD, "select table_name from information_schema.tables where table_schema='public' and table_name in ('vocabulary_topics','vocabulary_entry_topics')");
  console.log("vocab library tables:", vt.length ? vt.map(function (v) { return v.table_name; }).join(", ") : "NOT CREATED (migration not yet applied)");
})().catch(function (e) { console.error("[fatal]", e.message); process.exit(1); });
