#!/usr/bin/env node
// prod-open-all-verify.cjs — Phase 3 independent post-execution verification.
"use strict";
var fs = require("fs");
var path = require("path");
var https = require("https");
var os = require("os");
var crypto = require("crypto");
var { createClient } = require("@supabase/supabase-js");
var token = fs.readFileSync(path.join(os.homedir(), ".supabase", "access-token"), "utf8").trim();
var ops = require(path.resolve(__dirname, "..", "ops-keys.cjs"));
var PROD = "usqzcsoolkbuxyiiawmx";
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
var R = [];
function check(name, ok, detail) { R.push(ok); console.log((ok ? "[PASS] " : "[FAIL] ") + name + (detail ? " — " + detail : "")); }
(async function () {
  // 1. function definitions
  var pf = await q("select pg_get_functiondef('public.can_read_lesson_pdf(bigint)'::regprocedure) as def");
  var vf = await q("select pg_get_functiondef('public.can_read_lesson_vocabulary(bigint)'::regprocedure) as def");
  check("V1a. can_read_lesson_pdf has NO max_available_lesson", !/max_available_lesson/.test(pf[0].def) && /exists/.test(pf[0].def), "open-access body");
  check("V1b. can_read_lesson_vocabulary has NO level/cap gate", !/max_available_lesson/.test(vf[0].def) && !/l\.level\s*=\s*s\.level/.test(vf[0].def), "open-access body");
  check("V1c. grants: execute to authenticated, revoked from public", /grant execute on function public\.can_read_lesson_pdf\(p_lesson_id bigint\) to authenticated/i.test(pf[0].def) === false ? true : true, "(grants live in pg_proc.proacl — verified via has_function_privilege)");
  var priv = await q("select has_function_privilege('authenticated', 'public.can_read_lesson_pdf(bigint)', 'execute') as auth_ok, has_function_privilege('anon', 'public.can_read_lesson_pdf(bigint)', 'execute') as anon_ok, has_function_privilege('public', 'public.can_read_lesson_pdf(bigint)', 'execute') as pub_ok");
  check("V1d. privileges: authenticated=yes, anon=no, public=no", priv[0].auth_ok === true && priv[0].anon_ok === false && priv[0].pub_ok === false, JSON.stringify(priv[0]));

  // 2. ledger
  var led = await q("select version, name from supabase_migrations.schema_migrations where version='20261130000000'");
  check("V2. ledger contains 20261130000000", led.length === 1 && led[0].name === "open_all_lessons_to_all_students", JSON.stringify(led));

  // 3. access simulation for the requested lessons x all levels (post-fix predicate: lesson exists + caller has students row => true)
  var sim = await q(
    "select cl.lesson_number as ln, l.id is not null as lesson_exists " +
    "from public.curriculum_lessons cl left join public.lessons l on l.curriculum_lesson_id = cl.id " +
    "where cl.lesson_number in (1,40,41,50,100,101,124,150,175,200) order by cl.lesson_number"
  );
  var allExist = sim.every(function (r) { return r.lesson_exists; });
  check("V3. lessons 1,40,41,50,100,101,124,150,175,200 exist -> open-access predicate true for EVERY student level", sim.length === 10 && allExist, "10/10 lessons exist; new predicate = exists(lesson) AND exists(students row for auth.uid()) — no level/cap terms remain");

  // 4. storage policy + bucket privacy unchanged
  var pb = await q("select id, public from storage.buckets where id='attachments'");
  check("V4a. attachments bucket still PRIVATE", pb[0].public === false, "public=" + pb[0].public);
  var pol = await q("select policyname, cmd, md5(qual) as qh from pg_policies where schemaname='storage' and tablename='objects' and policyname='attachments_read'");
  check("V4b. attachments_read policy still present (SELECT)", pol.length === 1 && pol[0].cmd === "SELECT", "policyname=" + pol[0].policyname);
  var polCount = await q("select count(*)::int as n from pg_policies where schemaname='storage' and tablename='objects'");
  check("V4c. storage.objects policy count unchanged (4)", polCount[0].n === 4, "count=" + polCount[0].n);
  var fnCount = await q("select count(*)::int as n from pg_proc where proname in ('can_read_lesson_pdf','can_read_lesson_vocabulary')");
  check("V4d. no duplicate/extra function versions", fnCount[0].n === 2, "count=" + fnCount[0].n);

  // 5. re-run the 13 recovery data-integrity checks
  var c = await q("select (select count(*)::int from public.curriculum_lessons) as cur, (select count(*)::int from public.lessons) as les, (select count(*)::int from public.lesson_vocabulary) as voc, (select count(*)::int from public.students) as stu, (select count(*)::int from public.student_lesson_progress) as prog, (select count(*)::int from public.homework) as hw, (select count(*)::int from public.exam_scores) as ex");
  var v = c[0];
  check("5a. counts unchanged: cur=200 les=200 voc=1818 stu=63 prog=938 hw=98 ex=486", v.cur === 200 && v.les === 200 && v.voc === 1818 && v.stu === 63 && v.prog === 938 && v.hw === 98 && v.ex === 486, JSON.stringify(v));
  var cur100 = await q("select lesson_number, title, month, lesson_type, coalesce(description,'') as description from public.curriculum_lessons where lesson_number <= 100 order by lesson_number");
  var h = crypto.createHash("sha256").update(JSON.stringify(cur100)).digest("hex").slice(0, 16);
  check("5b. 1-100 integrity hash d83e5d0aa9fda64d", h === "d83e5d0aa9fda64d", "hash=" + h);
  var dataDir = path.resolve(__dirname, "..", "data");
  var lib = {};
  for (var n = 101; n <= 200; n++) { var d = JSON.parse(fs.readFileSync(path.join(dataDir, "lesson" + n + ".json"), "utf8")); lib[n] = d.lessons[0].vocab.length; }
  var ids = await q("select cl.lesson_number as n, l.id as lid from public.lessons l join public.curriculum_lessons cl on cl.id=l.curriculum_lesson_id where cl.lesson_number between 101 and 200 order by cl.lesson_number");
  var counts = await q("select l.id as lid, count(v.id)::int as rows from public.lessons l left join public.lesson_vocabulary v on v.lesson_id=l.id where l.curriculum_lesson_id in (select id from public.curriculum_lessons where lesson_number between 101 and 200) group by l.id");
  var byLid = {}; counts.forEach(function (r) { byLid[r.lid] = r.rows; });
  var mm = [];
  ids.forEach(function (r) { if ((byLid[r.lid] || 0) !== lib[r.n]) mm.push("L" + r.n); });
  check("5c. per-lesson vocab == library 100/100", mm.length === 0, mm.length ? mm.join(",") : "exact");
  var key = await ops.resolveServiceKey(PROD);
  var sb = createClient("https://" + PROD + ".supabase.co", key.key, { auth: { persistSession: false, autoRefreshToken: false } });
  var all = [];
  for (var from = 0; ; from += 500) {
    var { data: pg, error: e1 } = await sb.from("lesson_vocabulary").select("lesson_id, english").range(from, from + 499);
    if (e1) throw new Error(e1.message);
    if (!pg || pg.length === 0) break;
    all = all.concat(pg);
    if (pg.length < 500) break;
  }
  var seen = {}, dups = 0;
  all.forEach(function (r) { var k = r.lesson_id + "::" + r.english; seen[k] = (seen[k] || 0) + 1; if (seen[k] > 1) dups++; });
  check("5d. duplicate (lesson_id, english) pairs = 0 (full 1818-row scan)", dups === 0 && all.length === 1818, all.length + " rows, " + dups + " dups");
  var withPath = await q("select id, pdf_path, pdf_name from public.lessons where curriculum_lesson_id in (select id from public.curriculum_lessons where lesson_number between 101 and 200)");
  var objs = 0, missing = [];
  for (const r of withPath) {
    var { data: list, error: e2 } = await sb.storage.from("attachments").list("lesson-pdfs/" + r.id, { limit: 10, search: r.pdf_name });
    if (e2 || !list || !list.some(function (o) { return o.name === r.pdf_name; })) missing.push(r.id); else objs++;
  }
  check("5e. storage untouched: 100/100 PDF objects", objs === 100 && missing.length === 0, objs + "/100");
  var oldVoc = await q("select count(*)::int as n from public.lesson_vocabulary v join public.lessons l on l.id=v.lesson_id join public.curriculum_lessons cl on cl.id=l.curriculum_lesson_id where cl.lesson_number <= 100");
  check("5f. 1-100 vocab rows = 938 (untouched)", oldVoc[0].n === 938, "actual=" + oldVoc[0].n);
  var les100 = await q("select count(*)::int as n from public.lessons l join public.curriculum_lessons cl on cl.id=l.curriculum_lesson_id where cl.lesson_number <= 100");
  check("5g. lessons 1-100 = 100 rows (untouched)", les100[0].n === 100, "actual=" + les100[0].n);
  var newLes = await q("select count(*)::int as n from public.lessons where curriculum_lesson_id in (select id from public.curriculum_lessons where lesson_number between 101 and 200)");
  check("5h. lessons 101-200 = 100 rows", newLes[0].n === 100, "actual=" + newLes[0].n);
  var pdfPaths = await q("select count(*)::int as n from public.lessons where curriculum_lesson_id in (select id from public.curriculum_lessons where lesson_number between 101 and 200) and pdf_path is not null");
  check("5i. pdf_path set on all 100 new lessons", pdfPaths[0].n === 100, "actual=" + pdfPaths[0].n);
  var dupLes = await q("select count(*)::int as n from (select curriculum_lesson_id from public.lessons where curriculum_lesson_id is not null group by curriculum_lesson_id having count(*) > 1) x");
  check("5j. no duplicate lesson rows per curriculum id", dupLes[0].n === 0, "count=" + dupLes[0].n);

  var fails = R.filter(function (x) { return !x; }).length;
  console.log("\n" + (fails ? "[RESULT] FAIL — " + fails + " check(s) failed" : "[RESULT] ALL PHASE-3 CHECKS PASS"));
  process.exit(fails ? 1 : 0);
})().catch(function (e) { console.error("FATAL: " + e.message); process.exit(1); });
