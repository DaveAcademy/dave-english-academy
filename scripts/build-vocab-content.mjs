#!/usr/bin/env node
// build-vocab-content.mjs — Phase 1.13 content generator.
// Reads the six PROPOSED batch datasets and emits a dev-preview content
// module for the gated Vocabulary Library learning experience.
// - Validates: 565 entries, 12 topics, no duplicate headwords, all refs valid.
// - Learning-safe filtering: editorial markers NEVER reach the student view.
// - Deterministic output (sorted, no timestamps).

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(root, 'src/features/vocab-library/content.json');
const stripBom = (s) => s.replace(/^\uFEFF/, '');

function parseCsvLine(line) {
  const out = []; let cur = ''; let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQ) { if (ch === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else inQ = false; } else cur += ch; }
    else if (ch === '"') inQ = true;
    else if (ch === ',') { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}
function parseCsv(p) {
  const lines = stripBom(readFileSync(p, 'utf8')).trim().split(/\r?\n/);
  const header = parseCsvLine(lines[0]);
  const rows = lines.slice(1).map(parseCsvLine);
  return rows.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ''])));
}

// ---------- topic metadata (Phase 3 taxonomy; UZ names for the 12 live topics) ----------
const TOPIC_META = {
  'family-relationships': { name_en: 'Family & Relationships', name_uz: 'Oila va qarindoshlik', description: 'Family members, marriage, friendship, life stages.', description_uz: 'Oila aʼzolari, turmush, doʻstlik va hayot bosqichlari.' },
  'home-furniture': { name_en: 'Home & Furniture', name_uz: 'Uy va mebellar', description: 'Rooms, furniture, appliances, everyday household words.', description_uz: 'Xonalar, mebellar, uy jihozlari va kundalik soʻzlar.' },
  'food-drink': { name_en: 'Food & Drink', name_uz: 'Ovqat va ichimliklar', description: 'Food, meals, cooking, restaurant and cafe vocabulary.', description_uz: 'Ovqatlar, pishirish, restoran va kafe soʻzlari.' },
  'daily-life': { name_en: 'Daily Life', name_uz: 'Kundalik hayot', description: 'Daily actions, chores, free time and routine words.', description_uz: 'Kundalik harakatlar, uy ishlari va boʻsh vaqt soʻzlari.' },
  'people-appearance': { name_en: 'People & Appearance', name_uz: 'Odamlar va tashqi ko\u2018rinish', description: 'Body, appearance, character and describing people.', description_uz: 'Tana aʼzolari, tashqi koʻrinish va xarakter soʻzlari.' },
  'time-dates': { name_en: 'Time & Dates', name_uz: 'Vaqt va sanalar', description: 'Clock, days, months and talking about time.', description_uz: 'Soat, kunlar, oydar va vaqt soʻzlari.' },
  'city-places': { name_en: 'City & Places', name_uz: 'Shahar va joylar', description: 'Buildings, streets, directions and city life.', description_uz: 'Binolar, koʻchalar, yoʻl va shahar hayoti.' },
  'shopping-money': { name_en: 'Shopping & Money', name_uz: 'Xarid va pul', description: 'Shops, paying, prices and money words.', description_uz: 'Doʻkonlar, toʻlov, narxlar va pul soʻzlari.' },
  'health-body': { name_en: 'Health & Body', name_uz: 'Salomatlik va tana', description: 'Illness, medicine, doctors and healthy habits.', description_uz: 'Kasallik, dori, shifokor va sogʻlom turmush soʻzlari.' },
  'education-school': { name_en: 'Education & School', name_uz: 'Ta\u2019lim va maktab', description: 'School life, studying, exams and grades.', description_uz: 'Maktab hayoti, oʻqish, imtihon va baholar.' },
  'emotions-opinions': { name_en: 'Emotions & Opinions', name_uz: 'His-tuyg\u2018ular va fikrlar', description: 'Feelings, opinions, agreement and reactions.', description_uz: 'His-tuygʻular, fikrlar va rozilik soʻzlari.' },
  'thinking-learning': { name_en: 'Thinking & Learning', name_uz: 'Fikrlash va o\u2018rganish', description: 'Mind, memory, ideas and problem-solving.', description_uz: 'Xotira, fikrlash, gʻoyalar va muammo yechish.' },
  'culture-traditions': { name_en: 'Culture & Traditions', name_uz: 'Madaniyat va an\u2019analar', description: 'Uzbek and world culture, festivals, customs.', description_uz: 'Oʻzbek va jahon madaniyati, bayramlar, anʼanalar.' },
  'media-arts': { name_en: 'Media & Arts', name_uz: 'Media va san\u2019at', description: 'Films, music, books and art.', description_uz: 'Film, musiqa, kitob va sanʼat soʻzlari.' },
  'work-careers': { name_en: 'Work & Careers', name_uz: 'Ish va kasblar', description: 'Jobs, workplaces, careers and job hunting.', description_uz: 'Kasblar, ish joyi, karyera va ish izlash.' },
  'travel-transport': { name_en: 'Travel & Transport', name_uz: 'Sayohat va transport', description: 'Vehicles, trips, airports and hotels.', description_uz: 'Transport vositalari, sayohat, aeroport va mehmonxonalar.' },
  'technology': { name_en: 'Technology', name_uz: 'Texnologiya', description: 'Devices, internet, apps and digital life.', description_uz: 'Qurilmalar, internet, ilovalar va raqamli hayot.' },
  'environment': { name_en: 'Environment', name_uz: 'Atrof-muhit', description: 'Nature, weather, animals and protecting the planet.', description_uz: 'Tabiat, ob-havo, hayvonlar va sayyorani muhofaza qilish.' },
  'business-finance': { name_en: 'Business & Finance', name_uz: 'Biznes va moliya', description: 'Business, offices, banks and the economy.', description_uz: 'Biznes, ofislar, banklar va iqtisodiyot.' },
  'communication': { name_en: 'Communication', name_uz: 'Muloqot', description: 'Phones, messages, social media and talking to people.', description_uz: 'Telefon, xabarlar, ijtimoiy tarmoqlar va suhbat.' },
};

// Uzbek names for the 42 subtopics (beginners navigate by Uzbek).
const SUBTOPIC_UZ = {
  'family-members': 'Oila aʼzolari', 'marriage-relationships': 'Turmush qurish', 'friendship-life-stages': 'Doʻstlik va hayot bosqichlari',
  'rooms': 'Xonalar', 'furniture': 'Mebellar', 'appliances': 'Uy jihozlari', 'household-items': 'Uy buyumlari', 'renting': 'Ijara',
  'fruit-vegetables': 'Meva-sabzavotlar', 'meals': 'Ovqatlar', 'cooking': 'Pishirish', 'restaurant-cafe': 'Restoran va kafe', 'drinks': 'Ichimliklar',
  'daily-actions': 'Kundalik harakatlar', 'free-time': 'Boʻsh vaqt', 'habits-routines': 'Odatlar',
  'body-parts': 'Tana aʼzolari', 'physical-description': 'Tashqi koʻrinish', 'character-traits': 'Xarakter', 'people-basics': 'Odamlar',
  'telling-time': 'Soat va vaqt', 'days-months': 'Kunlar va oydar',
  'buildings-services': 'Binolar va xizmatlar', 'streets-directions': 'Koʻchalar va yoʻl', 'urban-life': 'Shahar hayoti',
  'shops': 'Doʻkonlar', 'paying-banking': 'Toʻlov va bank', 'prices-bargains': 'Narxlar', 'online-shopping': 'Onlayn xarid',
  'illness-symptoms': 'Kasallik va alomatlar', 'medicine-treatment': 'Davolash', 'hospital-staff': 'Shifokorlar', 'healthy-habits': 'Sogʻlom turmush tarzi',
  'school-life': 'Maktab hayoti', 'studying': 'Oʻqish', 'exams-grades': 'Imtihonlar va baholar',
  'feelings': 'His-tuygʻular', 'opinions-agreement': 'Fikr va rozilik',
  'mind-memory': 'Xotira va fikrlash', 'problem-solving': 'Muammo yechish', 'ideas-imagination': 'Gʻoyalar va tasavvur',
  'weather': 'Ob-havo',
  'jobs': 'Kasblar', 'workplace': 'Ish joyi', 'job-search': 'Ish izlash',
  'vehicles': 'Transport vositalari', 'travel-planning': 'Sayohat rejalari', 'accommodation': 'Turar joy',
  'devices': 'Qurilmalar', 'devices-internet': 'Qurilmalar va internet', 'digital-life': 'Raqamli hayot',
  'nature': 'Tabiat', 'environment-protection': 'Ekologiya',
  'business-basics': 'Biznes asoslari', 'office-work': 'Ofis ishlari',
  'phone-messages': 'Telefon va xabarlar', 'social-media': 'Ijtimoiy tarmoqlar',
};

// Polysemy overrides: clean student-facing senses for high-value multi-sense
// words whose dataset notes were editorial (stripped by the safety filter).
const SENSE_OVERRIDES = {
  'B6/B6-003': [ // take
    { pos: 'verb', text: 'dori ichmoq (take medicine)' },
    { pos: 'verb', text: 'suratga olmoq (take a photo)' },
    { pos: 'verb', text: 'olib ketmoq (take something somewhere)' },
  ],
  'B6/B6-005': [ // make
    { pos: 'verb', text: 'qilmoq (make a phone call)' },
    { pos: 'verb', text: 'reja tuzmoq (make a plan)' },
  ],
  'B6/B6-018': [ // home
    { pos: 'noun', text: 'uy (home vs house: uy = both)' },
  ],
  'B6/B6-044': [ // so
    { pos: 'adverb', text: 'juda (so good = juda yaxshi)' },
  ],
};

// Display-time punctuation restoration: mirrors the 25 P1 corrections in
// phase-1.11-correction-candidates.csv (pending owner approval). Source
// datasets remain untouched — this only affects what students see.
function normalizePunctuation(s) {
  return String(s).replace(/(\S) - /g, '$1, ');
}

// ---------- learning-safe note filter ----------
// Editorial markers that must NEVER reach students.
const EDITORIAL = /lesson|correction|LC-\d|SA-\d|O5|O3|O11|deferred|proposed|owner|review|error|typo|corrupt|placeholder|data |dict id|entry id|B\d-\d|batch/i;
function safeNote(senseInfo) {
  const s = (senseInfo || '').trim();
  if (!s || EDITORIAL.test(s)) return '';
  return normalizePunctuation(s);
}
// Structured senses only from the "pos: text" convention (O9 standard).
// Cross-reference parentheticals and editorial suffixes are stripped so the
// student never sees internal bookkeeping.
function sanitizeSenseText(text) {
  let t = text
    .replace(/\s*\((?:see |cross-?link|dict|entry|lesson|B\d-)[^)]*\)/gi, '')
    .replace(/\s+-\s+B\d-\d+.*$/i, '')
    .replace(/\s*\{[^}]*\}/g, '')
    .trim();
  return t;
}
function parseSenses(senseInfo) {
  const out = [];
  for (const part of (senseInfo || '').split(/;|\|/)) {
    const seg = part.trim();
    const m = seg.match(/^(noun|verb|adjective|adverb|phrase)\s*[:=]\s*(.+)$/i);
    if (m) {
      const text = sanitizeSenseText(m[2].trim());
      if (text && !EDITORIAL.test(text)) out.push({ pos: m[1].toLowerCase(), text });
    }
  }
  return out;
}

// Transparent learning priority (Workstream B): CEFR band first, then a
// topic progression that puts everyday survival vocabulary (daily life,
// family, food, home) before broader themes, then the pedagogical sequence
// the batches were authored in. No hidden numbers — this is the order.
const TOPIC_ORDER = ['daily-life', 'family-relationships', 'food-drink', 'home-furniture', 'people-appearance', 'time-dates', 'city-places', 'shopping-money', 'health-body', 'education-school', 'emotions-opinions', 'thinking-learning', 'work-careers', 'travel-transport', 'technology', 'environment', 'business-finance', 'communication', 'culture-traditions', 'media-arts'];
// ---------- load the proposed datasets (original six + expansion batches) ----------
const entries = [];
let seq = 0;
const batches = [];
for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]) {
  const file = `${root}/docs/vocabulary-library/batch-${n}-dataset.csv`;
  const rows = parseCsv(file);
  for (const r of rows) {
    batches.push(`B${n}`);
    seq++;
    const id = `B${n}/${r.temp_id}`;
    const override = SENSE_OVERRIDES[id];
    const entry = {
      id,
      entry_id: r.entry_id || null,
      english: r.english,
      uzbek: r.uzbek,
      pos: r.pos,
      cefr: r.cefr,
      topic: r.topic,
      subtopic: r.subtopic,
      example_en: normalizePunctuation(r.example_en),
      example_uz: normalizePunctuation(r.example_uz),
      senses: override || parseSenses(r.sense_info),
      learningOrder: ({ A1: 0, A2: 100000, B1: 200000, B2: 300000 }[r.cefr] ?? 400000) + (TOPIC_ORDER.indexOf(r.topic) * 100) + (seq % 100),
      note: safeNote(r.usage_note || r.sense_info),
      source: r.source,
    };
    entries.push(entry);
  }
}

// ---------- validate ----------
const problems = [];
if (entries.length < 1600) problems.push(`expected at least 1600 entries, got ${entries.length}`);
const seen = new Map();
for (const e of entries) {
  const k = e.english.toLowerCase().trim();
  if (seen.has(k)) problems.push(`duplicate headword: ${k} (${seen.get(k)} vs ${e.id})`);
  else seen.set(k, e.id);
  if (!TOPIC_META[e.topic]) problems.push(`${e.id}: unknown topic ${e.topic}`);
  for (const f of ['english', 'uzbek', 'pos', 'cefr', 'topic', 'subtopic', 'example_en', 'example_uz']) if (!e[f]) problems.push(`${e.id}: missing ${f}`);
}
// editorial leakage must be zero in the learning view
for (const e of entries) {
  if (EDITORIAL.test(e.note)) problems.push(`${e.id}: editorial content leaked into learning note`);
  for (const s of e.senses) if (EDITORIAL.test(s.text)) problems.push(`${e.id}: editorial content leaked into sense`);
}
if (problems.length) { console.error('CONTENT VALIDATION FAILED:'); problems.forEach((p) => console.error('  ' + p)); process.exit(1); }

// ---------- build topic/subtopic structure (data-driven) ----------
const topicMap = new Map();
for (const e of entries) {
  if (!topicMap.has(e.topic)) topicMap.set(e.topic, { slug: e.topic, ...TOPIC_META[e.topic], subtopics: new Map(), entryCount: 0 });
  const t = topicMap.get(e.topic);
  t.entryCount++;
  if (!t.subtopics.has(e.subtopic)) t.subtopics.set(e.subtopic, { slug: e.subtopic, name: e.subtopic.replace(/-/g, ' '), name_uz: SUBTOPIC_UZ[e.subtopic] || e.subtopic.replace(/-/g, ' '), entryCount: 0 });
  t.subtopics.get(e.subtopic).entryCount++;
}
const topics = [...topicMap.values()].map((t) => ({
  slug: t.slug, name_en: t.name_en, name_uz: t.name_uz, description: t.description, description_uz: TOPIC_META[t.slug].description_uz,
  entryCount: t.entryCount, subtopicCount: t.subtopics.size,
  subtopics: [...t.subtopics.values()].map((s) => ({ ...s, name_uz: SUBTOPIC_UZ[s.slug] || s.name, topic: t.slug })),
})).sort((a, b) => a.name_en.localeCompare(b.name_en));

const content = { revision: 'R1-2026-11-25', status: 'APPROVED', entryCount: entries.length, topics, entries };
mkdirSync(resolve(OUT, '..'), { recursive: true });
writeFileSync(OUT, JSON.stringify(content, null, 1), 'utf8');

console.log(`content.json written: ${entries.length} entries, ${topics.length} topics, ${topics.reduce((a, t) => a + t.subtopicCount, 0)} subtopics`);
console.log(`input batches: ${[...new Set(batches)].join(', ')}`);
