#!/usr/bin/env node
// prod-open-all-preflight.cjs — Phase 1 mandatory preflight (v2: dollar-quote-aware parsing).
// Aborts before execution on any failure.
"use strict";
var fs = require("fs");
var path = require("path");
var https = require("https");
var os = require("os");
var crypto = require("crypto");
var token = fs.readFileSync(path.join(os.homedir(), ".supabase", "access-token"), "utf8").trim();
var PROD = "usqzcsoolkbuxyiiawmx";
var FIX = path.resolve(__dirname, "prod-open-all-lessons-PRODUCTION.sql");
var MIG = path.resolve(__dirname, "..", "..", "supabase", "migrations", "20261130000000_open_all_lessons_to_all_students.sql");
var RB = path.resolve(__dirname, "prod-rollback-open-all-lessons-PRODUCTION.sql");
var failures = [];
function check(name, ok, detail) { console.log((ok ? "[PASS] " : "[FAIL] ") + name + (detail ? " — " + detail : "")); if (!ok) failures.push(name); }
function proj() {
  return new Promise(function (resolve, reject) {
    https.get("https://api.supabase.com/v1/projects/" + PROD, { headers: { Authorization: "Bearer " + token } }, function (r) {
      var s = ""; r.on("data", function (d) { s += d; });
      r.on("end", function () { try { resolve(JSON.parse(s)); } catch (e) { reject(new Error(s.slice(0, 200))); } });
    }).on("error", reject);
  });
}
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
// strip line comments, collapse whitespace, drop a single trailing semicolon (bodies end with one inside $-tags)
function norm(s) { return s.replace(/--[^\n]*/g, "").replace(/\s+/g, " ").trim().toLowerCase().replace(/;$/, ""); }
// extract a dollar-quoted function body for fnName (handles $$ and $function$ tags, optional public. qualifier)
function fnBody(sql, fnName) {
  var re = new RegExp("create\\s+or\\s+replace\\s+function\\s+(?:public\\.)?" + fnName + "\\s*\\([\\s\\S]*?as\\s+(\\$\\$|\\$function\\$)([\\s\\S]*?)\\1", "i");
  var m = sql.match(re);
  return m ? norm(m[2]) : null;
}
// dollar-quote-aware statement splitter: replace $$...$$ blocks with placeholders, split on ;
function splitStatements(sql) {
  var out = [], placeholders = [], i = 0;
  var scrubbed = sql.replace(/--[^\n]*/g, "").replace(/\$\$[\s\S]*?\$\$/g, function (m) { placeholders.push(m); return "\u0000PLH" + (placeholders.length - 1) + "\u0000"; });
  scrubbed.split(";").map(function (s) { return s.trim(); }).filter(function (s) { return s.length; }).forEach(function (st) {
    out.push(st.replace(/\u0000PLH(\d+)\u0000/g, function (_, n) { return placeholders[Number(n)]; }));
  });
  return out;
}
(async function () {
  // 1. target
  var p = await proj();
  check("1. active target is " + PROD, p.id === PROD && p.status === "ACTIVE_HEALTHY", p.name + " / " + p.status);

  // 2. files
  var fix = fs.readFileSync(FIX, "utf8");
  var mig = fs.readFileSync(MIG, "utf8");
  var rb = fs.readFileSync(RB, "utf8");
  check("2. prepared SQL file present (" + fix.length + " bytes, sha256-16 " + crypto.createHash("sha256").update(fix).digest("hex").slice(0, 16) + ")", fix.length > 1000);

  // 3. function bodies identical to the approved migration
  var fixPdf = fnBody(fix, "can_read_lesson_pdf");
  var migPdf = fnBody(mig, "can_read_lesson_pdf");
  var fixVoc = fnBody(fix, "can_read_lesson_vocabulary");
  var migVoc = fnBody(mig, "can_read_lesson_vocabulary");
  check("3a. can_read_lesson_pdf body == approved migration body", !!fixPdf && fixPdf === migPdf, "len fix=" + (fixPdf || "null").length + " mig=" + (migPdf || "null").length);
  check("3b. can_read_lesson_vocabulary body == approved migration body", !!fixVoc && fixVoc === migVoc, "len fix=" + (fixVoc || "null").length + " mig=" + (migVoc || "null").length);
  check("3c. approved bodies contain NO cap/level gates", !/max_available_lesson/.test(fixPdf) && !/l\.level\s*=/.test(fixPdf), "open-access semantics");

  // 4. rollback restores the original live defs exactly (captured from pg_proc during investigation)
  var livePdf = "select exists ( select 1 from public.lessons l join public.students s on s.profile_id = auth.uid() left join public.curriculum_lessons cl on cl.id = l.curriculum_lesson_id left join public.curriculum_progress cp on cp.level = s.level where l.id = p_lesson_id and (l.level is null or l.level = s.level) and (cl.lesson_number is null or cl.lesson_number <= coalesce(cp.max_available_lesson, 100000)) )";
  var liveVoc = "select exists ( select 1 from public.lessons l join public.students s on s.profile_id = auth.uid() where l.id = p_lesson_id and (l.level is null or l.level = s.level) )";
  var rbPdf = fnBody(rb, "can_read_lesson_pdf");
  var rbVoc = fnBody(rb, "can_read_lesson_vocabulary");
  check("4a. rollback restores original can_read_lesson_pdf exactly (live-captured body)", rbPdf === norm(livePdf), rbPdf === norm(livePdf) ? "exact" : "rb=" + (rbPdf || "null").slice(0, 120));
  check("4b. rollback restores original can_read_lesson_vocabulary exactly (live-captured body)", rbVoc === norm(liveVoc), rbVoc === norm(liveVoc) ? "exact" : "rb=" + (rbVoc || "null").slice(0, 120));

  // 5. statement inventory
  var statements = splitStatements(fix);
  var kinds = statements.map(function (st) {
    if (/^begin$/i.test(st)) return "begin";
    if (/^commit$/i.test(st)) return "commit";
    if (/^insert into supabase_migrations\.schema_migrations/i.test(st)) return "ledger";
    if (/^create or replace function (public\.)?can_read_lesson_pdf/i.test(st)) return "fn-pdf";
    if (/^create or replace function (public\.)?can_read_lesson_vocabulary/i.test(st)) return "fn-voc";
    if (/^(grant|revoke) execute on function (public\.)?can_read_lesson_(pdf|vocabulary)/i.test(st)) return "grant/revoke";
    return "UNEXPECTED: " + st.slice(0, 90);
  });
  var bad = kinds.filter(function (k) { return k.indexOf("UNEXPECTED") === 0; });
  check("5a. statements = begin + 2 fn + 4 grant/revoke + ledger + commit (9 total, 0 unexpected)", statements.length === 9 && bad.length === 0, kinds.join(" | ") || "(none)");
  check("5b. no policy/storage/bucket/data-table operations", !/create\s+policy|alter\s+policy|drop\s+policy|storage\.buckets|update\s+|delete\s+from|truncate|insert\s+into\s+public\./i.test(fix.replace(/--[^\n]*/g, "").replace(/\$\$[\s\S]*?\$\$/g, "BODY")), "none found");

  // 6. single transaction
  check("6. single transaction (one begin, one commit)", (fix.match(/^\s*begin\s*;/gim) || []).length === 1 && (fix.match(/^\s*commit\s*;/gim) || []).length === 1);

  // 6b. live pre-state unchanged
  var led = await q("select count(*)::int as n from supabase_migrations.schema_migrations where version='20261130000000'");
  check("pre: ledger free of 20261130000000", led[0].n === 0, "rows=" + led[0].n);
  var cur = await q("select pg_get_functiondef('public.can_read_lesson_pdf(bigint)'::regprocedure) as def");
  check("pre: current PROD function still has cap (investigated state unchanged)", /max_available_lesson/.test(cur[0].def));

  if (failures.length) { console.error("\n[ABORT] preflight failed: " + failures.join("; ") + " — NOT executing."); process.exit(1); }
  console.log("\n[GO] all preflight checks passed — executing prepared SQL now.");
  try {
    await q(fix.replace(/--[^\n]*/g, ""));
    console.log("[OK] executed atomically (transaction committed)");
  } catch (e) {
    console.error("[FATAL] execution failed (rolled back): " + e.message);
    console.error("[STOP] no improvised repair per authorization.");
    process.exit(1);
  }
  process.exit(0);
})().catch(function (e) { console.error("FATAL: " + e.message); process.exit(1); });
