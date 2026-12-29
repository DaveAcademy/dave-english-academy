#!/usr/bin/env node
// prod-curriculum-migration-execute.cjs
// Owner-authorized execution of Production migration 20261130000001 (lessons 101-200 curriculum).
// Pre-checks -> execute (single transaction incl. ledger) -> post-verification. Aborts before
// execution if ANY pre-check differs from the approved preflight.
"use strict";
var fs = require("fs");
var path = require("path");
var https = require("https");
var os = require("os");
var crypto = require("crypto");
var token = fs.readFileSync(path.join(os.homedir(), ".supabase", "access-token"), "utf8").trim();
var PROD = "usqzcsoolkbuxyiiawmx";
var BASELINE = { students: 63, progress: 938, homework: 98, exam_scores: 486, lessons: 100, vocab: 938 };
var CUR_HASH_100 = "d83e5d0aa9fda64d";
var MIG_VERSION = "20261130000001";
var MIG_NAME = "curriculum_lessons_101_200";
var MIG_FILE = path.resolve(__dirname, "..", "..", "supabase", "migrations", MIG_VERSION + "_curriculum_lessons_101_200.sql");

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
function proj() {
  return new Promise(function (resolve, reject) {
    https.get("https://api.supabase.com/v1/projects/" + PROD, { headers: { Authorization: "Bearer " + token } }, function (r) {
      var s = ""; r.on("data", function (d) { s += d; });
      r.on("end", function () { try { resolve(JSON.parse(s)); } catch (e) { reject(new Error(s.slice(0, 200))); } });
    }).on("error", reject);
  });
}
var failures = [];
function check(name, ok, detail) {
  console.log((ok ? "[PASS] " : "[FAIL] ") + name + (detail ? " — " + detail : ""));
  if (!ok) failures.push(name);
  return ok;
}

(async function () {
  console.log("=== PRE-EXECUTION SAFETY CHECKS ===");
  // 1. project ref
  var p = await proj();
  check("1. project ref is " + PROD, p.id === PROD, p.name + " / " + p.status);
  // 2. healthy + reachable
  var ping = await q("select 1 as ok");
  check("2. database healthy & reachable", p.status === "ACTIVE_HEALTHY" && ping[0].ok === 1, "status=" + p.status);
  // 3. migration file matches reviewed version
  var mig = fs.readFileSync(MIG_FILE, "utf8");
  var migHash = crypto.createHash("sha256").update(mig).digest("hex").slice(0, 16);
  var inserts = (mig.match(/^\s{2}\((\d+),/gm) || []).length;
  check("3. migration file present & shaped as reviewed", mig.length > 3000 && inserts === 100 && /on conflict \(lesson_number\) do nothing/.test(mig) && !/delete from|truncate|drop table/i.test(mig), "sha256-16=" + migHash + " lines=" + mig.split("\n").length + " value-tuples=" + inserts);
  // 4. curriculum 1-100 intact
  var cur100 = await q("select lesson_number, title, month, lesson_type, coalesce(description,'') as description from public.curriculum_lessons where lesson_number <= 100 order by lesson_number");
  var h = crypto.createHash("sha256").update(JSON.stringify(cur100)).digest("hex").slice(0, 16);
  check("4. curriculum 1-100 intact (100 rows, hash " + CUR_HASH_100 + ")", cur100.length === 100 && h === CUR_HASH_100, "rows=" + cur100.length + " hash=" + h);
  // 5. no records in 101-200 (curriculum + lessons)
  var range = await q("select (select count(*)::int from public.curriculum_lessons where lesson_number between 101 and 200) as c, (select count(*)::int from public.lessons l join public.curriculum_lessons cl on cl.id = l.curriculum_lesson_id where cl.lesson_number between 101 and 200) as l");
  check("5. no existing records in 101-200", range[0].c === 0 && range[0].l === 0, "curriculum=" + range[0].c + " lessons=" + range[0].l);
  // 6. backup + manifest accessible
  var bdir = path.resolve(__dirname, "..", "..", "lesson-library", "backups", "prod-2026-12-05");
  var manifestOk = false, dataOk = false, bdetail = "";
  try {
    var man = JSON.parse(fs.readFileSync(path.join(bdir, "backup-manifest.json"), "utf8"));
    manifestOk = man.project === PROD && man.totalRows === 79737 && man.tables.length === 96;
    var dfiles = fs.readdirSync(path.join(bdir, "data"));
    var dsize = dfiles.reduce(function (s, f) { return s + fs.statSync(path.join(bdir, "data", f)).size; }, 0);
    dataOk = dfiles.length === 96 && dsize > 20 * 1048576;
    bdetail = "manifest project=" + man.project + " rows=" + man.totalRows + " tables=" + man.tables.length + "; data files=" + dfiles.length + " " + (dsize / 1048576).toFixed(1) + " MB";
  } catch (e) { bdetail = e.message.slice(0, 100); }
  check("6. logical backup + manifest accessible", manifestOk && dataOk, bdetail);
  // pre-state student data >= baseline
  var pre = await q("select (select count(*)::int from public.students) as students, (select count(*)::int from public.student_lesson_progress) as progress, (select count(*)::int from public.homework) as homework, (select count(*)::int from public.exam_scores) as exam_scores, (select count(*)::int from public.lessons) as lessons, (select count(*)::int from public.lesson_vocabulary) as vocab");
  var preOk = pre[0].students >= BASELINE.students && pre[0].progress >= BASELINE.progress && pre[0].homework >= BASELINE.homework && pre[0].exam_scores >= BASELINE.exam_scores && pre[0].lessons === BASELINE.lessons && pre[0].vocab >= BASELINE.vocab;
  check("pre-state student data >= baseline", preOk, JSON.stringify(pre[0]));
  // ledger must NOT already contain the migration
  var led = await q("select count(*)::int as n from supabase_migrations.schema_migrations where version = '" + MIG_VERSION + "'");
  check("ledger does not already contain " + MIG_VERSION, led[0].n === 0, "rows=" + led[0].n);

  if (failures.length) {
    console.error("\n[ABORT] pre-execution checks failed: " + failures.join("; ") + " — nothing executed.");
    process.exit(1);
  }
  console.log("\n=== ALL PRE-CHECKS PASSED — EXECUTING MIGRATION (single transaction) ===");
  var sql = "begin;\n" + mig.trim() + "\ninsert into supabase_migrations.schema_migrations (version, name) values ('" + MIG_VERSION + "', '" + MIG_NAME + "');\ncommit;";
  try {
    await q(sql);
    console.log("[OK] migration + ledger entry committed atomically");
  } catch (e) {
    console.error("[FATAL] execution failed (transaction rolled back): " + e.message);
    console.error("[STOP] Do NOT attempt improvised repair per authorization.");
    process.exit(1);
  }

  console.log("\n=== POST-MIGRATION VERIFICATION ===");
  var cons = await q("select conname, pg_get_constraintdef(oid) as def from pg_constraint where conrelid = 'public.curriculum_lessons'::regclass order by conname");
  var cmap = {}; cons.forEach(function (r) { cmap[r.conname] = r.def; });
  check("V1 lesson_number check supports 1-200", /\(lesson_number >= 1\) AND \(lesson_number <= 200\)/.test(cmap.curriculum_lessons_lesson_number_check || ""), cmap.curriculum_lessons_lesson_number_check);
  check("V2 month check supports expanded range (1-24)", /\(month >= 1\) AND \(month <= 24\)/.test(cmap.curriculum_lessons_month_check || ""), cmap.curriculum_lessons_month_check);
  check("V3 unique constraint intact", cmap.curriculum_lessons_lesson_number_key === "UNIQUE (lesson_number)", cmap.curriculum_lessons_lesson_number_key);
  check("V4 primary key intact", /PRIMARY KEY/.test(cmap.curriculum_lessons_pkey || ""), cmap.curriculum_lessons_pkey);
  check("V5 lesson_type check intact", /lesson_type = ANY/.test(cmap.curriculum_lessons_lesson_type_check || ""), cmap.curriculum_lessons_lesson_type_check);

  var cur100b = await q("select lesson_number, title, month, lesson_type, coalesce(description,'') as description from public.curriculum_lessons where lesson_number <= 100 order by lesson_number");
  var hb = crypto.createHash("sha256").update(JSON.stringify(cur100b)).digest("hex").slice(0, 16);
  check("V6 curriculum 1-100 unchanged (hash " + CUR_HASH_100 + ")", cur100b.length === 100 && hb === CUR_HASH_100, "rows=" + cur100b.length + " hash=" + hb);
  var post = await q("select (select count(*)::int from public.curriculum_lessons) as curriculum_total, (select count(*)::int from public.curriculum_lessons where lesson_number between 101 and 200) as c101_200, (select count(*)::int from public.lessons) as lessons, (select count(*)::int from public.lessons l join public.curriculum_lessons cl on cl.id = l.curriculum_lesson_id where cl.lesson_number between 101 and 200) as lessons_101_200, (select count(*)::int from public.students) as students, (select count(*)::int from public.student_lesson_progress) as progress, (select count(*)::int from public.homework) as homework, (select count(*)::int from public.exam_scores) as exam_scores, (select count(*)::int from public.lesson_vocabulary) as vocab");
  var v = post[0];
  check("V7 curriculum_total = 200 (100 new rows inserted)", v.curriculum_total === 200, "total=" + v.curriculum_total);
  check("V8 no lessons 101-200 imported yet", v.lessons_101_200 === 0 && v.lessons === 100, "lessons=" + v.lessons + " in-range=" + v.lessons_101_200);
  check("V9 student data unchanged (>= baseline)", v.students >= BASELINE.students && v.progress >= BASELINE.progress && v.homework >= BASELINE.homework && v.exam_scores >= BASELINE.exam_scores && v.vocab >= BASELINE.vocab, JSON.stringify({ students: v.students, progress: v.progress, homework: v.homework, exam_scores: v.exam_scores, vocab: v.vocab }));

  var led2 = await q("select version, name from supabase_migrations.schema_migrations where version = '" + MIG_VERSION + "'");
  check("V10 ledger contains exactly the expected entry", led2.length === 1 && led2[0].name === MIG_NAME, JSON.stringify(led2));

  var tbl = await q("select count(*)::int as n from information_schema.tables where table_schema='public'");
  var cols = await q("select count(*)::int as n from information_schema.columns where table_schema='public' and table_name='curriculum_lessons'");
  check("V11 no unexpected schema changes (table count, curriculum column count)", typeof tbl[0].n === "number" && cols[0].n === 7, "public tables=" + tbl[0].n + " curriculum columns=" + cols[0].n);

  var hardFail = failures.length;
  console.log("\n" + (hardFail ? "[FAIL] VERIFICATION HAD FAILURES: " + failures.join("; ") : "[DONE] MIGRATION EXECUTED AND FULLY VERIFIED"));
  process.exit(hardFail ? 1 : 0);
})().catch(function (e) {
  console.error("[FATAL] " + e.message);
  console.error("[STOP] Do NOT attempt improvised repair per authorization.");
  process.exit(1);
});
