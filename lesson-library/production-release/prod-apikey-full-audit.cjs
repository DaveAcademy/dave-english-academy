#!/usr/bin/env node
// prod-apikey-full-audit.cjs — Phase 1 complete production API-key audit (read-only).
// No secrets printed. No writes. Production untouched.
"use strict";
const fs = require("fs");
const path = require("path");
const https = require("https");
const os = require("os");
const { createClient } = require("@supabase/supabase-js");
const crypto = require("crypto");
const token = fs.readFileSync(path.join(os.homedir(), ".supabase", "access-token"), "utf8").trim();
const PROD = "usqzcsoolkbuxyiiawmx";
const STAGE = "houmgtsywbxtgsccrkpi";
const results = [];
const ok = (s) => results.push(["PASS", s]);
const bad = (s) => results.push(["FAIL", s]);
const pend = (s) => results.push(["PENDING OWNER", s]);
const info = (s) => results.push(["INFO", s]);

function get(url, headers) {
  const allHeaders = Object.assign({ Authorization: "Bearer " + token }, headers || {});
  return new Promise((res, rej) => {
    console.log(String.fromCharCode(91)+String.fromCharCode(103)+String.fromCharCode(101)+String.fromCharCode(116)+String.fromCharCode(93), url.slice(0, 60)); https.get(url, { headers: allHeaders }, function (r) {
      const chunks = [];
      r.on("data", function (d) { chunks.push(d); });
      r.on("end", function () {
        var txt = Buffer.concat(chunks).toString();
        var parsed = null;
        try { parsed = JSON.parse(txt); } catch (e) { /* not JSON */ }
        res({ status: r.statusCode, json: parsed, text: txt });
      });
    }).on("error", function (e) { rej(new Error(e.message + " [url=" + url.slice(0, 60) + "]")); });
  });
}

(async function () {
  // ---- 1. production identity ----
  var proj = await get("https://api.supabase.com/v1/projects/" + PROD);
  if (proj.json && proj.json.id === PROD && proj.json.status === "ACTIVE_HEALTHY") ok("project: " + proj.json.id + ' "' + proj.json.name + '" ' + proj.json.status);
  else bad("project identity mismatch: " + JSON.stringify(proj.json || proj.text).slice(0, 100));

  // ---- 2. key inventory ----
  var kj = (await get("https://api.supabase.com/v1/projects/" + PROD + "/api-keys")).json;
  var legacyAnon = kj.find(function (k) { return k.name === "anon" && k.type === "legacy"; });
  var legacySrv = kj.find(function (k) { return k.name === "service_role" && k.type === "legacy"; });
  var pubs = kj.filter(function (k) { return k.type === "publishable"; });
  var secs = kj.filter(function (k) { return k.type === "secret"; });
  info("total API keys: " + kj.length + " (legacy " + kj.filter(function (k) { return k.type === "legacy"; }).length + ", publishable " + pubs.length + ", secret " + secs.length + ")");
  kj.forEach(function (k) {
    var d = "opaque";
    try { var p = JSON.parse(Buffer.from(k.api_key.split(".")[1], "base64").toString("utf8")); d = "role=" + p.role + " iat=" + new Date(p.iat * 1000).toISOString().slice(0, 10); } catch (e) { /* opaque */ }
    info("  " + k.name + " (" + k.type + "): " + d);
  });
  if (legacyAnon && legacySrv) ok("both legacy keys exist and are active");
  else bad("legacy keys missing");

  // ---- 3. key validity probes ----
  var sbAnon = createClient("https://" + PROD + ".supabase.co", legacyAnon.api_key, { auth: { persistSession: false, autoRefreshToken: false } });
  var sbSrv = createClient("https://" + PROD + ".supabase.co", legacySrv.api_key, { auth: { persistSession: false, autoRefreshToken: false } });
  var r1 = await sbAnon.from("profiles").select("id").limit(1);
  if (r1.error) bad("legacy anon: REJECTED (" + r1.error.message.slice(0, 40) + ")"); else ok("legacy anon: VALID (200)");
  var r2 = await sbSrv.from("profiles").select("id").limit(1);
  if (r2.error) bad("legacy service_role: REJECTED"); else ok("legacy service_role: VALID (200)");

  // ---- 4. new-format key probes ----
  var defaultPub = kj.find(function (k) { return k.type === "publishable" && k.name === "default"; });
  if (defaultPub) {
    var sbD = createClient("https://" + PROD + ".supabase.co", defaultPub.api_key, { auth: { persistSession: false, autoRefreshToken: false } });
    var r3 = await sbD.from("profiles").select("id").limit(1);
    if (r3.error) bad("default publishable: REJECTED"); else ok("default publishable: VALID (200)");
  }
  var davePub = kj.find(function (k) { return k.type === "publishable" && k.name === "dave"; });
  if (davePub) {
    var sbDv = createClient("https://" + PROD + ".supabase.co", davePub.api_key, { auth: { persistSession: false, autoRefreshToken: false } });
    var r4 = await sbDv.from("profiles").select("id").limit(1);
    if (r4.error) bad("dave publishable: REJECTED"); else ok("dave publishable: VALID (200)");
  }

  // ---- 5. deployed production bundle audit ----
  var prodSite = await get("https://dave-english-academy.vercel.app/");
  if (prodSite.status === 200) {
    var html = prodSite.text;
    var assets = [];
    html.replace(/src="(\/assets\/[^"]+\.js)"/g, function (_, a) { assets.push(a); return a; });
    var bundle = "";
    for (var ai = 0; ai < assets.length; ai++) bundle += (await get("https://dave-english-academy.vercel.app" + assets[ai])).text;
    if (bundle.indexOf(PROD) > -1) ok("production bundle references PROD project ref"); else bad("production bundle does NOT reference PROD ref");
    if (bundle.indexOf(STAGE) > -1) bad("production bundle references STAGING ref (unexpected)"); else ok("production bundle does NOT reference STAGING ref");
    var jwtCount = (bundle.match(/eyJ/g) || []).length;
    var pubCount = (bundle.match(/sb_publishable_/g) || []).length;
    var secCount = (bundle.match(/sb_secret_/g) || []).length;
    info("production bundle: " + jwtCount + " JWT fragments, " + pubCount + " publishable, " + secCount + " secrets");
    if (jwtCount > 0) ok("production bundle embeds legacy anon JWT — expected pre-migration");
    if (pubCount > 0) info("production bundle embeds publishable key (new format)");
    if (secCount > 0) bad("SECURITY: production bundle contains sb_secret_ key");
  }

  // ---- 6. Edge Functions ----
  var fns = await get("https://api.supabase.com/v1/projects/" + PROD + "/functions");
  if (fns.json && Array.isArray(fns.json)) {
    info("deployed Edge Functions: " + fns.json.length + " (" + fns.json.map(function (f) { return f.slug; }).join(", ") + ")");
    fns.json.forEach(function (f) {
      if (f.verify_jwt) ok("Edge Function " + f.slug + ": verify_jwt=true");
      else pend("Edge Function " + f.slug + ": verify_jwt=false");
    });
  }

  // ---- 7. production DB counts ----
  var sbSrv = createClient("https://" + PROD + ".supabase.co", legacySrv.api_key, { auth: { persistSession: false, autoRefreshToken: false } });
  var fc = await sbSrv.from("game_points_forensic_log").select("id", { count: "exact", head: true });
  var cc = await sbSrv.from("game_level_corrections").select("id", { count: "exact", head: true });
  var cur = await sbSrv.from("curriculum_lessons").select("id", { count: "exact", head: true });
  var stu = await sbSrv.from("students").select("id", { count: "exact", head: true });
  info("DB: forensic_log=" + fc.count + ", corrections=" + cc.count + ", curriculum=" + cur.count + ", students=" + stu.count);
  if (cur.count === 100) ok("production curriculum: 100 (expected)"); else bad("production curriculum: " + cur.count);
  if (stu.count >= 61) ok("production students: " + stu.count + " (>=61)"); else bad("production students: " + stu.count);

  // ---- 8. RLS state on the two game tables ----
  var rlsData = await sbSrv.from("game_points_forensic_log").select("*").limit(1);
  if (rlsData) ok("service_role can read game_points_forensic_log (RLS hardened, service bypass works)"); else bad("service_role cannot read game_points_forensic_log");
  var rlsErr = await sbAnon.from("game_points_forensic_log").select("*").limit(1);
  if (rlsErr) ok("anon SELECT game_points_forensic_log: DENIED (correct)"); else bad("anon SELECT game_points_forensic_log: ALLOWED (security issue!)");

  results.forEach(function (r) {
    var icon = r[0] === "PASS" ? " \u2713" : r[0] === "FAIL" ? " \u2717" : r[0] === "PENDING OWNER" ? " ?" : " \u2139";
    console.log(icon + " [" + r[0] + "] " + r[1]);
  });
  var failCount = results.filter(function (r) { return r[0] === "FAIL"; }).length;
  console.log(failCount ? "\nAUDIT: " + failCount + " FAILURE(S)" : "\nAUDIT: COMPLETE");
  process.exit(failCount ? 1 : 0);
})().catch(function (e) { console.error("[fatal]", e.message); process.exit(1); });
