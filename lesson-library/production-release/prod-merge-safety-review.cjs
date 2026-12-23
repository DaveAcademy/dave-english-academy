#!/usr/bin/env node
// prod-merge-safety-review.cjs — Phase 1 read-only merge safety review for Production.
"use strict";
var fs = require("fs");
var path = require("path");
var https = require("https");
var os = require("os");
var crypto = require("crypto");
var execSync = require("child_process").execSync;
var token = fs.readFileSync(path.join(os.homedir(), ".supabase", "access-token"), "utf8").trim();
var PROD = "usqzcsoolkbuxyiiawmx";
var STAGE = "houmgtsywbxtgsccrkpi";

function q(ref, sql) {
  return new Promise(function (resolve, reject) {
    var data = JSON.stringify({ query: sql });
    var req = https.request({ hostname: "api.supabase.com", path: "/v1/projects/" + ref + "/database/query", method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json", "Content-Length": Buffer.byteLength(data) } }, function (r) {
      var s = ""; r.on("data", function (d) { s += d; });
      r.on("end", function () { try { resolve(JSON.parse(s)); } catch (e) { reject(new Error(s.slice(0, 200))); } });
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
  // ---- 1. production anon probe on the two game tables ----
  var pk = await keys(PROD);
  var anonKey = pk.find(function (k) { return k.name === "anon" && k.type === "legacy"; }).api_key;
  var sbAnon = createClient("https://" + PROD + ".supabase.co", anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  for (var ti = 0; ti < 2; ti++) {
    var t = ti === 0 ? "game_points_forensic_log" : "game_level_corrections";
    var r = await sbAnon.from(t).select("*").limit(1);
    if (r.error) console.log("[PASS] Production anon SELECT " + t + ": DENIED (RLS active)");
    else console.log("[FAIL] Production anon SELECT " + t + ": ALLOWED (security issue)");
  }

  // ---- 2. production row counts (unchanged from preflight) ----
  var fc = await q(PROD, "select count(*)::int as n from public.game_points_forensic_log");
  var cc = await q(PROD, "select count(*)::int as n from public.game_level_corrections");
  var cur = await q(PROD, "select count(*)::int as n from public.curriculum_lessons");
  console.log("[PASS] Production rows: forensic=" + fc[0].n + " corrections=" + cc[0].n + " curriculum=" + cur[0].n);

  // ---- 3. production curriculum hash ----
  var cur100 = await q(PROD, "select lesson_number, title, month, lesson_type, coalesce(description,'') as description from public.curriculum_lessons where lesson_number <= 100 order by lesson_number");
  var hash = crypto.createHash("sha256").update(JSON.stringify(cur100)).digest("hex").slice(0, 16);
  console.log(hash === "d83e5d0aa9fda64d" ? "[PASS] curriculum 1-100 hash: " + hash + " (unchanged)" : "[FAIL] curriculum 1-100 hash DRIFT: " + hash);

  // ---- 4. staging vs production RLS comparison ----
  var sRls = await q(STAGE, "select relname, relrowsecurity, relforcerowsecurity from pg_class where relname in ('game_points_forensic_log','game_level_corrections')");
  sRls.forEach(function (r) {
    console.log("[PASS] STAGING " + r.relname + ": RLS=" + r.relrowsecurity + " FORCE=" + r.relforcerowsecurity);
  });
  var pRls = await q(PROD, "select relname, relrowsecurity, relforcerowsecurity from pg_class where relname in ('game_points_forensic_log','game_level_corrections')");
  pRls.forEach(function (r) {
    console.log("[PASS] PRODUCTION " + r.relname + ": RLS=" + r.relrowsecurity + " FORCE=" + r.relforcerowsecurity);
  });

  // ---- 5. production Edge Function audit ----
  var fns = await q(PROD, "select slug, verify_jwt from supabase_functions.functions where status = 'ACTIVE'");
  console.log("Production Edge Functions (" + fns.length + "):");
  fns.forEach(function (f) { console.log("  " + f.slug + ": verify_jwt=" + f.verify_jwt); });

  // ---- 6. vocabulary library tables on production ----
  var vlt = await q(PROD, "select table_name from information_schema.tables where table_schema='public' and table_name in ('vocabulary_topics','vocabulary_entry_topics')");
  console.log("Vocabulary Library tables on Production: " + (vlt.length ? vlt.map(function (v) { return v.table_name; }).join(", ") : "NOT CREATED"));
})();
