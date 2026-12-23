#!/usr/bin/env node
// phase2-grammar-edits.cjs — implements the approved grammar corrections (L97 additive, L104 additive, L161/190/195 replacements).
"use strict";
var fs = require("fs");
var path = require("path");
function read(p) { return JSON.parse(fs.readFileSync(p, "utf8")); }
function write(p, j) { fs.writeFileSync(p, JSON.stringify(j, null, 1)); }

// ---- L97: full Second Conditional (additive expansion) ----
var p97 = path.resolve(__dirname, "..", "data", "lessons-91-100.json");
var j97 = read(p97);
var l97 = j97.lessons.find(function (l) { return l.n === 97; });
l97.grammar.rule = "**Second Conditional:** **If + past simple, would/wouldn't + base verb** — unreal or unlikely situations now. *If I **had** more time, I **would learn** the guitar.* Advice chunk: **If I were you, I would rest.** ('were' for all persons). Contrast with the First Conditional (L86, real future): *If it rains, I'll stay home.*";
l97.grammar.uz = "II shart gap: 'If + o'tgan zamon, would + fe'l' — hozirgi haqiqatsiz vaziyat. Maslahat: 'If I were you, I would rest.' ('were' barcha shaxslar uchun). L86'dagi I shart gapdan farqi: I shart — real kelajak, II shart — haqiqatsiz.";
l97.grammar.ex = [
  ["**If I were you, I would** rest more.", "Sizning o'rningizda bo'lsam, ko'proq dam olardim."],
  ["**If I had** more free time, **I would learn** the guitar.", "Agar erkin vaqtim bo'lsa, gitara chalardim."],
  ["If we **lived** closer, we **would visit** every week.", "Agar yaqinroq yashasak, har hafta kelardik."],
  ["**If I were you, I wouldn't** worry.", "Sizning o'rningizda bo'lsam, xavotirlanmasdim."],
  ["Maybe **you should** talk to your teacher.", "Balki o'qituvchingiz bilan gaplashishingiz kerak."]
];
l97.grammar.mistake = [
  "Wrong: *If I was you.* → Right: *If I were you.*  ·  Wrong: *If I will have time, I would help.* → Right: *If I had time, I would help.*",
  "'If I were you' — qat'iy shakl; 'if' qismida 'will' ishlatilmaydi."
];
var fill97 = l97.practice.find(function (p) { return p.t === "fill"; });
fill97.items = fill97.items.concat([
  "If I _blank_ (have) more time, I would travel. (had)",
  "If she _blank_ (be) here, she would help. (were)"
]);
l97.quiz = l97.quiz.concat(["Fill: 'If I ___ (have) a car, I would drive to Bukhara.' (had)"]);
l97.homework = "Vocabulary: 10 advice words 3× · Grammar: 6 second-conditional sentences (3 advice with 'If I were you', 3 unreal with If + past) · Reading: re-read 'Ask the Teacher' · Speaking: role-play advice with your family.";

// ---- L104: zero vs first contrast (additive) ----
var p104 = path.resolve(__dirname, "..", "data", "lesson104.json");
var j104 = read(p104);
var l104 = j104.lessons[0];
l104.grammar.rule = l104.grammar.rule + " **Zero vs First (L86):** zero = the result ALWAYS happens (a rule of the world); first = one real future possibility (*If it rains tomorrow, we'll cancel the trip.*). Both use present simple in the 'if' clause — neither allows *will* there.";
l104.grammar.ex = l104.grammar.ex.concat([
  ["**Zero:** If you heat ice, it melts. (always) **First:** If it rains tomorrow, we'll cancel the trip. (one future)", "**Zero:** muz isitsangiz eriydi (doim). **First:** ertaga yomg'ir yog'sa, sayohatni bekor qilamiz (bitta kelajak)."]
]);
var q104 = j104.lessons[0];
q104.quiz = q104.quiz.concat(["Fill and name the type: 'If you ___ (press) this button, the machine starts.' — zero or first?"]);

// ---- L161: used to / be used to / get used to (replacement) ----
var p161 = path.resolve(__dirname, "..", "data", "lesson161.json");
var j161 = read(p161);
var l161 = j161.lessons[0];
l161.goals[1] = ["🔁 Contrast used to / be used to / get used to", "'used to', 'be used to', 'get used to' farqi"];
l161.grammar.rule = "**used to + verb** = a past habit, not true now: *People **used to keep** paper files.* · **be used to + -ing/noun** = familiar, normal for you: *I **am used to** cloud storage.* · **get used to + -ing/noun** = the process of adapting: *Grandad **can't get used to** voice assistants.*";
l161.grammar.uz = "'used to + fe'l' — o'tgan odat (endi yo'q); 'be used to + -ing' — ko'nikkan (oddiy holat); 'get used to + -ing' — ko'nikmoqda (jarayon).";
l161.grammar.ex = [
  ["People **used to keep** paper files; now everything is digital.", "Odamlar qog'oz fayllarni saqlardilar; endi hammasi raqamli."],
  ["I **am used to** checking my phone first thing in the morning.", "Men ertalab telefonga qarashga ko'nikkanman."],
  ["Grandad **can't get used to** voice assistants.", "Boboa ovozli yordamchilarga ko'nikolmayapti."]
];
l161.grammar.mistake = [
  "Wrong: *I am used to wake up early.* → Right: *I am used to waking up early.*",
  "'be/get used to' dan keyin -ing keladi ('used to + fe'l' emas)."
];
var f161 = l161.practice.find(function (p) { return p.t === "fill"; });
f161.title = "used to / be used to / get used to";
f161.items = [
  "People ___ ___ (keep) paper receipts before apps. (used to keep)",
  "I ___ ___ ___ (check) my phone first thing in the morning. (am used to checking)",
  "She can't ___ ___ ___ (work) with the new system yet. (get used to working)",
  "___ you ___ (live) in a smart home as a child? (Did you use to live)"
];
var c161 = l161.practice.find(function (p) { return p.t === "circle"; });
c161.title = "Circle the Answer";
c161.items = [
  "He ___ smoke, but he stopped last year.  a) used to  b) is used to",
  "I ___ working nights — it feels normal now.  a) used to  b) am used to"
];
var o161 = l161.practice.find(function (p) { return p.t === "order"; });
o161.items = [
  "used / People / to / paper files / keep / .",
  "am / I / used to / waking up early / ."
];
l161.quiz = [
  "People ___ ___ (rely) on paper maps before GPS. (used to rely)",
  "I can't ___ ___ ___ (use) this voice assistant. (get used to using)",
  "'I am used to working remotely' means: a) it is normal for me b) I did it before c) I am adapting",
  "Order: used / She / to / voice commands / hate / .",
  "Correct: 'I am used to wake up early.'"
];
l161.homework = "Learn the 10 new words. Write 3 sentences about technology in your home: one with used to, one with be used to, one with get used to. / 10 ta so'zni o'rganing. Uydagi texnologiya haqida 3 gap: used to, be used to va get used to bilan.";

// ---- L190: inversion (replacement) ----
var p190 = path.resolve(__dirname, "..", "data", "lesson190.json");
var j190 = read(p190);
var l190 = j190.lessons[0];
l190.goals[1] = ["🔀 Use inversion for emphasis (Never have I...)", "Inversiya bilan dramatik urg'u"];
l190.grammar.rule = "**Inversion** after negative/restrictive adverbials adds drama: **Never have I seen** such a sunset. **Only in Samarkand can you** hear four languages at once. **Rarely does** a bazaar feel so endless. Word order: adverbial first, then the **auxiliary** (have I / can you / does it), then the subject.";
l190.grammar.uz = "Inversiya — 'Never have I...', 'Only in Samarkand can you...', 'Rarely does...' — yordamchi fe'l olga chiqadi va nutqga dramatik urg'u beradi.";
l190.grammar.ex = [
  ["**Never have I felt** more alive than on that mountain road.", "O'sha tog' yo'lida hech qachon bunday jonli his qilmaganman."],
  ["**Only at dawn can you hear** the caravanserai breathe.", "Faqat tandir paytida karvon saroyning nafasini eshitishingiz mumkin."],
  ["**Rarely does** a bazaar feel so endless.", "Bozorning bu qadar cheksiz his qilinishi kamdan-kam."]
];
l190.grammar.mistake = [
  "Wrong: *Never I have seen such stars.* → Right: *Never have I seen such stars.*",
  "Inversiyada yordamchi fe'l (have/can/does) ergashuvchidan oldin keladi."
];
var f190 = l190.practice.find(function (p) { return p.t === "fill"; });
f190.title = "Make it Dramatic (Inversion)";
f190.items = [
  "Never ___ I seen such stars. (have)",
  "Only in Khiva ___ you hear that silence. (can)",
  "Rarely ___ the bazaar feel so calm. (does)"
];
var c190 = l190.practice.find(function (p) { return p.t === "circle"; });
c190.title = "Circle the Inversion";
c190.items = [
  "Which is correct?  a) Never I have felt so free  b) Never have I felt so free"
];
var o190 = l190.practice.find(function (p) { return p.t === "order"; });
o190.title = "Build the Emphasis";
o190.items = [
  "have / Never / such / I / sunsets / seen / .",
  "can / Only / you / there / the tulips / in spring / see / ."
];
l190.quiz = [
  "Never ___ I tasted such sweet grapes. (have)",
  "Only at dawn ___ the desert cool down. (does)",
  "'Rarely does a place feel so timeless' is: a) inversion b) passive c) reported speech",
  "Order: have / Never / I / such / seen / mosaics / .",
  "Correct: 'Only there you can find blue tiles.'"
];
l190.homework = "Learn the 10 new words. Polish your 150-word place and add two inversions; the best travel pieces go on the class wall. / 10 ta so'zni o'rganing. Yozuvga ikkita inversiya qo'shib keling.";

// ---- L195: get-passives (replacement) ----
var p195 = path.resolve(__dirname, "..", "data", "lesson195.json");
var j195 = read(p195);
var l195 = j195.lessons[0];
l195.goals[1] = ["💼 Use get-passives (get hired, get shortlisted)", "'get + V3' qurilmasini ishlatish"];
l195.grammar.rule = "**get + V3** = things that happen to you — often career and life events: *She **got shortlisted** for the internship. / He **got promoted** after the project. / I **got rejected** — and applied again.* More informal and personal than the be-passive (*was hired*).";
l195.grammar.uz = "'get + V3' — sizga nima sodir bo'lganini bildiradi (ko'proq norasmiy, shaxsiy): 'get hired' — ishga qabul qilindi, 'get promoted' — lavozimi ko'tarildi, 'get rejected' — rad etildi.";
l195.grammar.ex = [
  ["I **got shortlisted** — the interview is on Friday.", "Men suhbatga tanlandim — juma kunida bo'lib o'tadi."],
  ["She **got promoted** to team lead last month.", "U o'tgan oy jamoa yetakchisiga ko'tarildi."],
  ["He **got rejected** twice before the offer — keep going.", "Taklifdan oldin u ikki marta rad etildi — taslim bo'lmang."]
];
l195.grammar.mistake = [
  "Wrong: *I got hire last summer.* → Right: *I got hired last summer.*",
  "'get' + V3 (get hired — 'get hire' emas)."
];
var f195 = l195.practice.find(function (p) { return p.t === "fill"; });
f195.title = "Career Get-Passives";
f195.items = [
  "She ___ ___ (shortlist) for the internship. (got shortlisted)",
  "He ___ ___ (promote) after the launch. (got promoted)",
  "They ___ ___ (reject) twice before saying yes. (got rejected)"
];
var c195 = l195.practice.find(function (p) { return p.t === "circle"; });
c195.title = "Circle the Register";
c195.items = [
  "Which sounds more personal and informal?  a) She was promoted  b) She got promoted"
];
var o195 = l195.practice.find(function (p) { return p.t === "order"; });
o195.title = "Build the Career Line";
o195.items = [
  "got / I / shortlisted / the programme / for / .",
  "promoted / He / got / last spring / ."
];
l195.quiz = [
  "I ___ ___ (invite) to a second interview — got or was? (got invited)",
  "He ___ ___ (promote) after the launch. (got promoted)",
  "'get hired' is more ___ than 'be hired': a) informal b) formal c) wrong",
  "Order: got / She / the internship / for / shortlisted / .",
  "Correct: 'I got hire last summer.'"
];
l195.homework = "Learn the 10 new words. Rehearse your two STAR answers aloud — record once — and use two get-passives about your future career. / 10 ta so'zni o'rganing. STAR javoblarni ovozga olib, kelajakdagi kasbingiz haqida ikkita 'get + V3' gap qo'shing.";

write(p97, j97); write(p104, j104); write(p161, j161); write(p190, j190); write(p195, j195);
console.log("Phase 2 edits written: L97 (additive), L104 (additive), L161/L190/L195 (replacements)");
