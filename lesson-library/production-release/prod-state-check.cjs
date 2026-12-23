// prod-state-check.cjs — comprehensive Production state check (read-only).
"use strict";
const fs = require("fs");
const path = require("path");
const https = require("https");
const os = require("os");
const crypto = require("crypto");
const { createClient } = require("@supabase/supabase-js");
const token = fs.readFileSync(path.join(os.homedir(), ".supabase", "access-token"), "utf8").trim();
const PROD = "usqzcsoolkbuxyiiawmx";
const STAGE = "houmgtsywbxtgsccrkpi";

function q(ref, sql) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ query: sql });
    const req = https.request({ hostname: "api.supabase.com", path: "/v1/projects/" + ref + "/database/query", method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json", "Content-Length": Buffer.byteLength(data) } }, function (r) {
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
  var sk = await keys(STAGE);
  var srP = pk.find(function (k) { return k.name === "service_role"; }).api_key;
  var srS = sk.find(function (k) { return k.name === "service_role"; }).api_key;
  var sbP = createClient("https://" + PROD + ".supabase.co", srP, { auth: { persistSession: false, autoRefreshToken: false } });
  var sbS = createClient("https://" + STAGE + ".supabase.co", srS, { auth: { persistSession: false, autoRefreshToken: false } });

  // ---- 1. Production database state ----
  console.log("=== PRODUCTION DATABASE ===");
  var pc = await q(PROD, "select (select count(*)::int from public.curriculum_lessons) as curriculum, (select count(*)::int from public.lesson_vocabulary) as vocab, (select count(*)::int from public.students) as students, (select count(*)::int from public.student_lesson_progress) as progress, (select count(*)::int from public.homework) as homework, (select count(*)::int from public.exam_scores) as exam_scores");
  console.log("curriculum_lessons:", pc[0].curriculum, "(expected 100 — 200-lesson expansion NOT yet applied)");
  console.log("lesson_vocabulary:", pc[0].vocab);
  console.log("students:", pc[0].students, "| progress:", pc[0].progress, "| homework:", pc[0].homework, "| exam_scores:", pc[0].exam_scores);

  var pRls = await q(PROD, "select relname, relrowsecurity, relforcerowsecurity from pg_class where relname in ('game_points_forensic_log','game_level_corrections')");
  pRls.forEach(function (r) { console.log("RLS " + r.relname + ": enabled=" + r.relrowsecurity + " force=" + r.relforcerowsecurity); });

  var pFns = await q(PROD, "select n.nspname||'.'||p.proname as fn from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and (p.prosrc like '%game_points_forensic_log%' or p.prosrc like '%game_level_corrections%')");
  console.log("DB functions referencing the tables:", pFns.length ? pFns.map(function (f) { return f.fn; }).join(", ") : "NONE");

  // anon probes (should be DENIED — RLS migration already applied to Production)
  var anonKey = pk.find(function (k2) { return k2.name === "anon" && k2.type === "legacy"; }).api_key;
  var sbAnonP = createClient("https://" + PROD + ".supabase.co", anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  var rA = await sbAnonP.from("game_points_forensic_log").select("*").limit(1);
  console.log("anon SELECT game_points_forensic_log:", rA.error ? "DENIED (RLS active)" : "ALLOWED (no RLS)");

  // ---- 2. Staging database state (for comparison) ----
  console.log("\n=== STAGING DATABASE ===");
  var sc = await q(STAGE, "select (select count(*)::int from public.curriculum_lessons) as curriculum, (select count(*)::int from public.lesson_vocabulary) as vocab, (select count(*)::int from public.students) as students");
  console.log("curriculum_lessons:", sc[0].curriculum, "(expected 200 — migration applied)");
  console.log("lesson_vocabulary:", sc[0].vocab);
  console.log("students:", sc[0].students);

  var sRls = await q(STAGE, "select relname, relrowsecurity, relforcerowsecurity from pg_class where relname in ('game_points_forensic_log','game_level_corrections')");
  sRls.forEach(function (r) { console.log("RLS " + r.relname + ": enabled=" + r.relrowsecurity + " force=" + r.relforcerowsecurity); });

  // ---- 3. API key states ----
  console.log("\n=== API KEYS ===");
  var pKeys = await keys(PROD);
  console.log("PROD legacy keys:", pk ? pk.filter(function (k2) { return k2.type === "legacy"; }).length : "?", "| publishable:", pk.filter(function (k2) { return k2.type === "publishable"; }).length, "| secret:", pk.filter(function (k2) { return k2.type === "secret"; }).length);
  var sKeys = await keys(STAGE);
  console.log("STAGING legacy keys:", sKeys.filter(function (k2) { return k2.type === "legacy"; }).length, "| publishable:", sKeys.filter(function (k2) { return k2.type === "publishable"; }).length, "| secret:", sKeys.filter(function (k2) { return k2.type === "secret"; }).length);
})().catch(function (e) { console.error("[fatal]", e.message); process.exit(1); });
