-- Phase 3.1 PRODUCTION import: Vocabulary expansion (prepared, NOT executed).
-- Source: content.json (1,678 approved entries). Live-verified against production on 2026-12-07T14:46:32.727Z.
-- INSERT: 1015 brand-new rows (on-conflict-do-nothing, difficulty mapped from CEFR).
-- MERGE:  98 headwords already in production (Dictionary V1 originals):
--         set cefr + verification ONLY — existing translations are PRESERVED.
-- TOPICS: 6 new topics inserted; culture-traditions reactivated (it now has entries).
-- LINKS:  topic links for all 1,678 entries (idempotent, not-exists guarded).
-- Rollback: phase-3.1-production-rollback.sql (snapshots taken from live data).

begin;

-- ---------- 1. topics ----------
insert into public.vocabulary_topics (slug, name_en, name_uz, description, description_uz, display_order, is_active)
values ($vocab$business-finance$vocab$, $vocab$Business & Finance$vocab$, $vocab$Biznes va moliya$vocab$, $vocab$Business, offices, banks and the economy.$vocab$, $vocab$Biznes, ofislar, banklar va iqtisodiyot.$vocab$, 17, true)
on conflict (slug) do nothing; -- new topic
insert into public.vocabulary_topics (slug, name_en, name_uz, description, description_uz, display_order, is_active)
values ($vocab$communication$vocab$, $vocab$Communication$vocab$, $vocab$Muloqot$vocab$, $vocab$Phones, messages, social media and talking to people.$vocab$, $vocab$Telefon, xabarlar, ijtimoiy tarmoqlar va suhbat.$vocab$, 18, true)
on conflict (slug) do nothing; -- new topic
insert into public.vocabulary_topics (slug, name_en, name_uz, description, description_uz, display_order, is_active)
values ($vocab$environment$vocab$, $vocab$Environment$vocab$, $vocab$Atrof-muhit$vocab$, $vocab$Nature, weather, animals and protecting the planet.$vocab$, $vocab$Tabiat, ob-havo, hayvonlar va sayyorani muhofaza qilish.$vocab$, 16, true)
on conflict (slug) do nothing; -- new topic
insert into public.vocabulary_topics (slug, name_en, name_uz, description, description_uz, display_order, is_active)
values ($vocab$technology$vocab$, $vocab$Technology$vocab$, $vocab$Texnologiya$vocab$, $vocab$Devices, internet, apps and digital life.$vocab$, $vocab$Qurilmalar, internet, ilovalar va raqamli hayot.$vocab$, 15, true)
on conflict (slug) do nothing; -- new topic
insert into public.vocabulary_topics (slug, name_en, name_uz, description, description_uz, display_order, is_active)
values ($vocab$travel-transport$vocab$, $vocab$Travel & Transport$vocab$, $vocab$Sayohat va transport$vocab$, $vocab$Vehicles, trips, airports and hotels.$vocab$, $vocab$Transport vositalari, sayohat, aeroport va mehmonxonalar.$vocab$, 14, true)
on conflict (slug) do nothing; -- new topic
insert into public.vocabulary_topics (slug, name_en, name_uz, description, description_uz, display_order, is_active)
values ($vocab$work-careers$vocab$, $vocab$Work & Careers$vocab$, $vocab$Ish va kasblar$vocab$, $vocab$Jobs, workplaces, careers and job hunting.$vocab$, $vocab$Kasblar, ish joyi, karyera va ish izlash.$vocab$, 13, true)
on conflict (slug) do nothing; -- new topic
update public.vocabulary_topics set is_active = true where slug = 'culture-traditions'; -- now has entries

-- ---------- 2. MERGE existing headwords (metadata only) ----------
update public.dictionary_entries set cefr = 'A2', verification = 'verified' where id = 156 and lower(english) = 'explain'; -- B7/B7-037 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 357 and lower(english) = 'hold'; -- B7/B7-047 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 5 and lower(english) = 'improve'; -- B7/B7-050 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 283 and lower(english) = 'plan'; -- B7/B7-074 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 363 and lower(english) = 'ride'; -- B7/B7-101 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 366 and lower(english) = 'sing'; -- B7/B7-112 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 68 and lower(english) = 'travel'; -- B7/B7-125 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 207 and lower(english) = 'big'; -- B8/B8-001 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 220 and lower(english) = 'boring'; -- B8/B8-002 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 392 and lower(english) = 'bright'; -- B8/B8-003 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 400 and lower(english) = 'comfortable'; -- B8/B8-004 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 399 and lower(english) = 'dangerous'; -- B8/B8-007 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 391 and lower(english) = 'dark'; -- B8/B8-008 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 403 and lower(english) = 'different'; -- B8/B8-009 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 215 and lower(english) = 'difficult'; -- B8/B8-010 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 56 and lower(english) = 'dirty'; -- B8/B8-011 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 214 and lower(english) = 'easy'; -- B8/B8-013 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 394 and lower(english) = 'empty'; -- B8/B8-014 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 210 and lower(english) = 'fast'; -- B8/B8-017 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 387 and lower(english) = 'heavy'; -- B8/B8-019 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 223 and lower(english) = 'hot'; -- B8/B8-021 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 6 and lower(english) = 'important'; -- B8/B8-022 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 219 and lower(english) = 'interesting'; -- B8/B8-023 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 388 and lower(english) = 'light'; -- B8/B8-024 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 235 and lower(english) = 'loud'; -- B8/B8-025 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 212 and lower(english) = 'new'; -- B8/B8-029 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 398 and lower(english) = 'safe'; -- B8/B8-032 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 211 and lower(english) = 'slow'; -- B8/B8-033 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 206 and lower(english) = 'small'; -- B8/B8-034 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 225 and lower(english) = 'warm'; -- B8/B8-039 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 389 and lower(english) = 'wide'; -- B8/B8-041 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A2', verification = 'verified' where id = 390 and lower(english) = 'deep'; -- B8/B8-051 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 200 and lower(english) = 'believe'; -- B8/B8-089 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 186 and lower(english) = 'build'; -- B8/B8-091 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 358 and lower(english) = 'keep'; -- B8/B8-103 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 194 and lower(english) = 'lose'; -- B8/B8-105 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 364 and lower(english) = 'send'; -- B8/B8-113 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 365 and lower(english) = 'show'; -- B8/B8-114 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 370 and lower(english) = 'wear'; -- B8/B8-126 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 195 and lower(english) = 'win'; -- B8/B8-127 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 75 and lower(english) = 'work'; -- B8/B8-128 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 173 and lower(english) = 'swim'; -- B8/B8-133 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 276 and lower(english) = 'celebrate'; -- B8/B8-139 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 243 and lower(english) = 'carefully'; -- B9/B9-013 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 251 and lower(english) = 'really'; -- B9/B9-047 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 242 and lower(english) = 'slowly'; -- B9/B9-051 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 249 and lower(english) = 'together'; -- B9/B9-068 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 241 and lower(english) = 'quickly'; -- B9/B9-086 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 78 and lower(english) = 'employee'; -- B11/B11-004 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 81 and lower(english) = 'colleague'; -- B11/B11-006 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 77 and lower(english) = 'manager'; -- B11/B11-007 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 79 and lower(english) = 'salary'; -- B11/B11-008 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 287 and lower(english) = 'experience'; -- B11/B11-013 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 80 and lower(english) = 'meeting'; -- B11/B11-014 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 65 and lower(english) = 'airport'; -- B12/B12-001 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 63 and lower(english) = 'train'; -- B12/B12-002 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 62 and lower(english) = 'bus'; -- B12/B12-003 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 66 and lower(english) = 'ticket'; -- B12/B12-004 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 70 and lower(english) = 'passport'; -- B12/B12-005 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 69 and lower(english) = 'luggage'; -- B12/B12-006 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 72 and lower(english) = 'bicycle'; -- B12/B12-012 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 311 and lower(english) = 'truck'; -- B12/B12-014 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 67 and lower(english) = 'journey'; -- B12/B12-017 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 82 and lower(english) = 'computer'; -- B12/B12-028 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 87 and lower(english) = 'screen'; -- B12/B12-030 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 85 and lower(english) = 'email'; -- B12/B12-034 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 86 and lower(english) = 'password'; -- B12/B12-035 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 91 and lower(english) = 'battery'; -- B12/B12-038 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B2', verification = 'verified' where id = 88 and lower(english) = 'software'; -- B12/B12-042 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 165 and lower(english) = 'message'; -- B12/B12-046 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 166 and lower(english) = 'conversation'; -- B12/B12-048 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 109 and lower(english) = 'nature'; -- B12/B12-050 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 103 and lower(english) = 'tree'; -- B12/B12-051 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 104 and lower(english) = 'flower'; -- B12/B12-052 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 93 and lower(english) = 'mountain'; -- B12/B12-053 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 94 and lower(english) = 'river'; -- B12/B12-054 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 95 and lower(english) = 'sea'; -- B12/B12-056 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 96 and lower(english) = 'sky'; -- B12/B12-057 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 99 and lower(english) = 'star'; -- B12/B12-058 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 97 and lower(english) = 'sun'; -- B12/B12-059 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 98 and lower(english) = 'moon'; -- B12/B12-060 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 100 and lower(english) = 'rain'; -- B12/B12-061 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 101 and lower(english) = 'snow'; -- B12/B12-062 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 102 and lower(english) = 'wind'; -- B12/B12-063 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 268 and lower(english) = 'weather'; -- B12/B12-065 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 105 and lower(english) = 'animal'; -- B12/B12-066 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 106 and lower(english) = 'bird'; -- B12/B12-067 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 92 and lower(english) = 'forest'; -- B12/B12-071 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 90 and lower(english) = 'download'; -- B12/B12-110 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 274 and lower(english) = 'gift'; -- B14/B14-016 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 170 and lower(english) = 'letter'; -- B14/B14-026 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 284 and lower(english) = 'goal'; -- B14/B14-084 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 405 and lower(english) = 'necessary'; -- B15/B15-018 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 401 and lower(english) = 'popular'; -- B15/B15-022 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 404 and lower(english) = 'possible'; -- B15/B15-024 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 406 and lower(english) = 'real'; -- B15/B15-030 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 402 and lower(english) = 'similar'; -- B15/B15-034 (headword exists; translations preserved)
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 233 and lower(english) = 'ugly'; -- B15/B15-041 (headword exists; translations preserved)

-- ---------- 3. INSERT new entries ----------
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$accept$vocab$, $vocab$qabul qilmoq$vocab$, $vocab$verb$vocab$, $vocab$She accepted the invitation with a smile.$vocab$, $vocab$U daʼvatnomani tabassum bilan qabul qildi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-001
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$appear$vocab$, $vocab$paydo boʻlmoq$vocab$, $vocab$verb$vocab$, $vocab$The stars appear at night.$vocab$, $vocab$Yulduzlar kechqurun paydo boʻladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-002
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$apply$vocab$, $vocab$ariza topshirmoq$vocab$, $vocab$verb$vocab$, $vocab$He applied for a job at the bank.$vocab$, $vocab$U bankka ishga ariza topshirdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-003
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$argue$vocab$, $vocab$bahslashmoq$vocab$, $vocab$verb$vocab$, $vocab$They often argue about politics.$vocab$, $vocab$Ular tez-tez siyosat haqida bahslashadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-004
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$arrive$vocab$, $vocab$yetib kelmoq$vocab$, $vocab$verb$vocab$, $vocab$The train arrives at six o'clock.$vocab$, $vocab$Poyezd soat oltida yetib keladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-005
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$avoid$vocab$, $vocab$chetlanmoq$vocab$, $vocab$verb$vocab$, $vocab$Avoid eating too much sugar.$vocab$, $vocab$Koʻp shakar yeyishdan saqlaning.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-006
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$beat$vocab$, $vocab$yengmoq$vocab$, $vocab$verb$vocab$, $vocab$Our team beat them 3-0.$vocab$, $vocab$Bizning jamoa ularni 3:0 hisobida yengdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-007
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$bite$vocab$, $vocab$tishlamoq$vocab$, $vocab$verb$vocab$, $vocab$The dog bit my hand.$vocab$, $vocab$It qoʻlimni tishladi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-008
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$blow$vocab$, $vocab$puflamoq$vocab$, $vocab$verb$vocab$, $vocab$The wind blows hard in winter.$vocab$, $vocab$Qishda shamol kuchli esadi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-009
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$borrow$vocab$, $vocab$olmoq (qarz)$vocab$, $vocab$verb$vocab$, $vocab$Can I borrow your pen?$vocab$, $vocab$Ruchkangizni olamanmi?$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-010
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$burn$vocab$, $vocab$yonmoq$vocab$, $vocab$verb$vocab$, $vocab$Don't burn your hand on the stove.$vocab$, $vocab$Ochoqda qoʻlingizni kuydirib olmang.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-011
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$carry$vocab$, $vocab$olib yurmoq$vocab$, $vocab$verb$vocab$, $vocab$He carried the heavy bag upstairs.$vocab$, $vocab$U ogʻir sumkani yuqoriga koʻtarib chiqdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-012
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$catch$vocab$, $vocab$tutmoq$vocab$, $vocab$verb$vocab$, $vocab$We caught the last bus home.$vocab$, $vocab$Uyga oxirgi avtobusga ulgurdik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-013
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$climb$vocab$, $vocab$tirmashmoq$vocab$, $vocab$verb$vocab$, $vocab$We climbed the hill to see the view.$vocab$, $vocab$Manzarani koʻrish uchun tepalikka chiqdik.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-014
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$complain$vocab$, $vocab$shikoyat qilmoq$vocab$, $vocab$verb$vocab$, $vocab$She complained about the noise.$vocab$, $vocab$U shovqin haqida shikoyat qildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-015
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$compare$vocab$, $vocab$solishtirmoq$vocab$, $vocab$verb$vocab$, $vocab$Compare the two answers carefully.$vocab$, $vocab$Ikki javobni sinchkovlik bilan solishtiring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-016
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$compete$vocab$, $vocab$musobaqalashmoq$vocab$, $vocab$verb$vocab$, $vocab$Twenty runners compete in the race.$vocab$, $vocab$Yugurish musobaqasida yigirmata yuguruvchi qatnashadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-017
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$complete$vocab$, $vocab$bajarib boʻlmoq$vocab$, $vocab$verb$vocab$, $vocab$Please complete the form and sign it.$vocab$, $vocab$Iltimos, shaklni toʻldirib imzolang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-018
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$connect$vocab$, $vocab$ulanmoq$vocab$, $vocab$verb$vocab$, $vocab$Connect your phone to the Wi-Fi.$vocab$, $vocab$Telefoningizni Wi-Fi-ga ulang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-019
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$continue$vocab$, $vocab$davom etmoq$vocab$, $vocab$verb$vocab$, $vocab$They continued working until evening.$vocab$, $vocab$Ular kechqurungacha ishlashni davom ettirdi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-020
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$count$vocab$, $vocab$sanamoq$vocab$, $vocab$verb$vocab$, $vocab$The child can count to twenty.$vocab$, $vocab$Bola yigirmagacha sanay oladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-021
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$cover$vocab$, $vocab$qoplash$vocab$, $vocab$verb$vocab$, $vocab$Snow covered the whole city.$vocab$, $vocab$Butun shaharni qor qoplab oldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-022
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$create$vocab$, $vocab$yaratmoq$vocab$, $vocab$verb$vocab$, $vocab$She created a new account.$vocab$, $vocab$U yangi hisob yaratdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-023
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$describe$vocab$, $vocab$tavsiflamoq$vocab$, $vocab$verb$vocab$, $vocab$Describe your best friend to me.$vocab$, $vocab$Eng yaqin doʻstingizni tasvirlab bering.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-024
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$destroy$vocab$, $vocab$buzmoq$vocab$, $vocab$verb$vocab$, $vocab$Fire destroyed the old house.$vocab$, $vocab$Yongʻin eski uyni butunlay vayron qildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-025
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$discuss$vocab$, $vocab$muhokama qilmoq$vocab$, $vocab$verb$vocab$, $vocab$We discussed the plan for an hour.$vocab$, $vocab$Biz reja haqida bir soat muhokama qildik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-026
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$divide$vocab$, $vocab$boʻlmoq$vocab$, $vocab$verb$vocab$, $vocab$Divide the class into two groups.$vocab$, $vocab$Sinfdagilarni ikki guruhga boʻling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-027
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$draw$vocab$, $vocab$chizmoq$vocab$, $vocab$verb$vocab$, $vocab$The children draw pictures of animals.$vocab$, $vocab$Bolalar hayvonlar rasmini chizadi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-028
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$dress$vocab$, $vocab$kiyintirmoq$vocab$, $vocab$verb$vocab$, $vocab$She dresses the baby every morning.$vocab$, $vocab$U har ertalab bolani kiyintiradi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-029
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$drop$vocab$, $vocab$tushirib yubormoq$vocab$, $vocab$verb$vocab$, $vocab$Careful! You'll drop the plate!$vocab$, $vocab$Ehtiyot boʻling, tovoqni tushirib yuborasiz!$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-030
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$earn$vocab$, $vocab$daromad qilmoq$vocab$, $vocab$verb$vocab$, $vocab$He earns a good salary.$vocab$, $vocab$U yaxshi maosh oladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-031
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$educate$vocab$, $vocab$oʻqitmoq$vocab$, $vocab$verb$vocab$, $vocab$The school educates over a thousand students.$vocab$, $vocab$Bu maktab mingdan ortiq oʻquvchini oʻqitadi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-032
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$encourage$vocab$, $vocab$ragʻbatlantirmoq$vocab$, $vocab$verb$vocab$, $vocab$Teachers encourage students to ask questions.$vocab$, $vocab$Oʻqituvchilar oʻquvchilarni savol berishga undaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-033
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$enter$vocab$, $vocab$kirmoq$vocab$, $vocab$verb$vocab$, $vocab$Please enter the room quietly.$vocab$, $vocab$Iltimos, xonaga sokin kir.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-034
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$escape$vocab$, $vocab$qochmoq$vocab$, $vocab$verb$vocab$, $vocab$The bird escaped from the cage.$vocab$, $vocab$Qush qafasdan qochib ketdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-035
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$expect$vocab$, $vocab$kutmoq$vocab$, $vocab$verb$vocab$, $vocab$I expect him to call me tonight.$vocab$, $vocab$U menga bugun kechqurun qoʻngʻiroq qilishini kutyapman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-036
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fetch$vocab$, $vocab$olib kelmoq$vocab$, $vocab$verb$vocab$, $vocab$Fetch me a glass of water, please.$vocab$, $vocab$Menga bir stakan suv olib kel.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-038
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fill$vocab$, $vocab$toʻldirmoq$vocab$, $vocab$verb$vocab$, $vocab$Fill the bottle with water.$vocab$, $vocab$Idishni suv bilan toʻldir.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-039
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fold$vocab$, $vocab$bukmoq$vocab$, $vocab$verb$vocab$, $vocab$Fold the clothes and put them away.$vocab$, $vocab$Kiyimlarni buklib qoʻying.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-040
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$follow$vocab$, $vocab$ergashmoq$vocab$, $vocab$verb$vocab$, $vocab$Follow this road to the market.$vocab$, $vocab$Bozorga qadar shu yoʻldan boring.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-041
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$handle$vocab$, $vocab$boshqarmoq$vocab$, $vocab$verb$vocab$, $vocab$She handles customer questions.$vocab$, $vocab$U mijozlar savollarini hal qiladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-042
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hang$vocab$, $vocab$osmoq$vocab$, $vocab$verb$vocab$, $vocab$Hang the picture on the wall.$vocab$, $vocab$Rasmni devorga osing.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-043
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$happen$vocab$, $vocab$sodir boʻlmoq$vocab$, $vocab$verb$vocab$, $vocab$What happened after the meeting?$vocab$, $vocab$Uchrashuvdan keyin nima boʻldi?$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-044
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hire$vocab$, $vocab$yollamoq$vocab$, $vocab$verb$vocab$, $vocab$The company hired five new workers.$vocab$, $vocab$Kompaniya besh yangi ishchi yolladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-045
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hit$vocab$, $vocab$urmoq$vocab$, $vocab$verb$vocab$, $vocab$He hit the ball over the wall.$vocab$, $vocab$U toʻpni devor orqasiga urib yubordi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-046
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hop$vocab$, $vocab$sakramoq (bir oyoqda)$vocab$, $vocab$verb$vocab$, $vocab$The child hopped across the yard.$vocab$, $vocab$Bola hovlidan sakrab oʻtdi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-048
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hunt$vocab$, $vocab$ov qilmoq$vocab$, $vocab$verb$vocab$, $vocab$Wolves hunt in groups.$vocab$, $vocab$Boʻrilar toʻdasi bilan ov qiladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-049
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$include$vocab$, $vocab$qamrab olmoq$vocab$, $vocab$verb$vocab$, $vocab$The price includes breakfast.$vocab$, $vocab$Narxga nonushta ham kiradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-051
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$increase$vocab$, $vocab$oshirmoq$vocab$, $vocab$verb$vocab$, $vocab$They increased the price of tickets.$vocab$, $vocab$Chipta narxini oshirdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-052
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$interview$vocab$, $vocab$suhbat oʻtkazmoq$vocab$, $vocab$verb$vocab$, $vocab$She interviewed ten candidates.$vocab$, $vocab$U oʻn nomzod bilan suhbat oʻtkazdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-053
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$introduce$vocab$, $vocab$tanishtirmoq$vocab$, $vocab$verb$vocab$, $vocab$Let me introduce my friend.$vocab$, $vocab$Doʻstimga tanishtiraman.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-054
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$join$vocab$, $vocab$qoʻshilmoq$vocab$, $vocab$verb$vocab$, $vocab$Join the club and play with us.$vocab$, $vocab$Klubga qoʻshilib biz bilan oʻynang.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-055
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$joke$vocab$, $vocab$hazil qilmoq$vocab$, $vocab$verb$vocab$, $vocab$He often jokes with his friends.$vocab$, $vocab$U doʻstlari bilan koʻpincha hazillashadi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-056
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$kick$vocab$, $vocab$tepmoq$vocab$, $vocab$verb$vocab$, $vocab$Don't kick the ball inside the house.$vocab$, $vocab$Uy ichida toʻpni tepma.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-057
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$kill$vocab$, $vocab$oʻldirmoq$vocab$, $vocab$verb$vocab$, $vocab$Smoking kills thousands every year.$vocab$, $vocab$Chekish har yili minglab odamni oʻldiradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-058
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$kiss$vocab$, $vocab$oʻpmoq$vocab$, $vocab$verb$vocab$, $vocab$She kissed her mother goodbye.$vocab$, $vocab$U onasini oʻpib xayrlashdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-059
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$knock$vocab$, $vocab$taqillatmoq$vocab$, $vocab$verb$vocab$, $vocab$Somebody is knocking at the door.$vocab$, $vocab$Eshikni kimdir taqillatayapti.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-060
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$lift$vocab$, $vocab$koʻtarmoq$vocab$, $vocab$verb$vocab$, $vocab$Can you lift this box?$vocab$, $vocab$Bu qutini koʻtara olasizmi?$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-061
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$list$vocab$, $vocab$roʻyxat chizmoq$vocab$, $vocab$verb$vocab$, $vocab$List all the things you need.$vocab$, $vocab$Kerakli narsalarning barchasini roʻyxatini tuzing.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-062
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$manage$vocab$, $vocab$boshqarmoq$vocab$, $vocab$verb$vocab$, $vocab$She manages a team of ten people.$vocab$, $vocab$U oʻn kishilik jamoaga rahbarlik qiladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-063
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$marry$vocab$, $vocab$uylanmoq/turmushga chiqmoq$vocab$, $vocab$verb$vocab$, $vocab$They married after five years together.$vocab$, $vocab$Ular besh yillik munosabatdan keyin turmush qurishdi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-064
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$measure$vocab$, $vocab$oʻlchamoq$vocab$, $vocab$verb$vocab$, $vocab$Measure the room before you buy the carpet.$vocab$, $vocab$Gilam sotib olishdan oldin xonani oʻlchang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-065
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$mention$vocab$, $vocab$eslatib oʻtmoq$vocab$, $vocab$verb$vocab$, $vocab$He mentioned your name twice.$vocab$, $vocab$U ismingizni ikki marta tilga oldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-066
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$nod$vocab$, $vocab$bosh irgʻamoq$vocab$, $vocab$verb$vocab$, $vocab$She nodded to show she agreed.$vocab$, $vocab$U roziligini bildirish uchun bosh irgʻadi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-067
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$note$vocab$, $vocab$yozib olishmoq$vocab$, $vocab$verb$vocab$, $vocab$Note the important dates in your calendar.$vocab$, $vocab$Muhim sanalarni kalendaringizga yozib oling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-068
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$offer$vocab$, $vocab$taklif qilmoq$vocab$, $vocab$verb$vocab$, $vocab$They offered us a cup of tea.$vocab$, $vocab$Ular bizga choy taklif qildi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-069
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$organise$vocab$, $vocab$tashkil etmoq$vocab$, $vocab$verb$vocab$, $vocab$They organised a party for the students.$vocab$, $vocab$Ular oʻquvchilar uchun tadbir tashkil qildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-070
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$own$vocab$, $vocab$qaramoq (mulki boʻlish)$vocab$, $vocab$verb$vocab$, $vocab$His family owns three shops.$vocab$, $vocab$Uning oilasida uchta doʻkon bor.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-071
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$paint$vocab$, $vocab$boʻyamoq$vocab$, $vocab$verb$vocab$, $vocab$We painted the kitchen light blue.$vocab$, $vocab$Oshxonani och koʻk rangga boʻyadik.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-072
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pick$vocab$, $vocab$terib olmoq$vocab$, $vocab$verb$vocab$, $vocab$We picked apples in the garden.$vocab$, $vocab$Bogʻdan olma terdik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-073
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$practise$vocab$, $vocab$mashq qilmoq$vocab$, $vocab$verb$vocab$, $vocab$Practise English every day.$vocab$, $vocab$Har kuni ingliz tilini mashq qiling.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-075
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$predict$vocab$, $vocab$bashorat qilmoq$vocab$, $vocab$verb$vocab$, $vocab$Scientists predict warmer summers.$vocab$, $vocab$Olimlar yozlari iliqroq boʻlishini bashorat qilmoqda.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-076
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$prepare$vocab$, $vocab$tayyorlamoq$vocab$, $vocab$verb$vocab$, $vocab$She is preparing dinner in the kitchen.$vocab$, $vocab$U oshxonada kechki ovqat tayyorlamoqda.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-077
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$prevent$vocab$, $vocab$oldini olmoq$vocab$, $vocab$verb$vocab$, $vocab$Exercise prevents many illnesses.$vocab$, $vocab$Mashq koʻp kasalliklarning oldini oladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-078
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$produce$vocab$, $vocab$ishlab chiqarmoq$vocab$, $vocab$verb$vocab$, $vocab$This factory produces car parts.$vocab$, $vocab$Bu zavod avtomobil ehtiyot qismlarini ishlab chiqaradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-079
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$promise$vocab$, $vocab$vaʼda bermoq$vocab$, $vocab$verb$vocab$, $vocab$He promised to help me move house.$vocab$, $vocab$U koʻchishda yordam berishga vaʼda berdi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-080
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$protect$vocab$, $vocab$himoya qilmoq$vocab$, $vocab$verb$vocab$, $vocab$We must protect our rivers.$vocab$, $vocab$Daryolarimizni muhofaza qilishimiz kerak.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-081
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$provide$vocab$, $vocab$taqdim etmoq$vocab$, $vocab$verb$vocab$, $vocab$The hotel provides free breakfast.$vocab$, $vocab$Mehmonxona bepul nonushta beradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-082
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pull$vocab$, $vocab$tortmoq$vocab$, $vocab$verb$vocab$, $vocab$Pull the door to open it.$vocab$, $vocab$Eshikni oʻzingizga torting.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-083
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$push$vocab$, $vocab$itarmoq$vocab$, $vocab$verb$vocab$, $vocab$Push the trolley towards the shelves.$vocab$, $vocab$Vaganchani javonga qarab itaring.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-084
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$raise$vocab$, $vocab$koʻtarmoq (qoʻl/narx)$vocab$, $vocab$verb$vocab$, $vocab$Raise your hand if you know the answer.$vocab$, $vocab$Javobni biladigan qoʻlingizni koʻtaring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-085
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$reach$vocab$, $vocab$yetib bormoq$vocab$, $vocab$verb$vocab$, $vocab$We reached the hotel before dark.$vocab$, $vocab$Qorongʻulashdan oldin mehmonxonaga yetib bordik.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-086
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$realise$vocab$, $vocab$sezmoq$vocab$, $vocab$verb$vocab$, $vocab$I didn't realise the time.$vocab$, $vocab$Vaqt sezmay qoldim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-087
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$receive$vocab$, $vocab$qabul qilib olmoq$vocab$, $vocab$verb$vocab$, $vocab$I received your message this morning.$vocab$, $vocab$Xabaringizni ertalab qabul qilib oldim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-088
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$recognise$vocab$, $vocab$tanimoq$vocab$, $vocab$verb$vocab$, $vocab$I recognised her voice immediately.$vocab$, $vocab$Ovozini darrov tanidim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-089
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$recommend$vocab$, $vocab$tavsiya qilmoq$vocab$, $vocab$verb$vocab$, $vocab$The waiter recommended the fish soup.$vocab$, $vocab$Ofitsiant baliq shurpasini tavsiya qildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-090
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$record$vocab$, $vocab$yozib olishmoq$vocab$, $vocab$verb$vocab$, $vocab$She recorded the lesson on her phone.$vocab$, $vocab$U darsni telefoniga yozib oldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-091
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$refuse$vocab$, $vocab$rad etmoq$vocab$, $vocab$verb$vocab$, $vocab$He refused the offer politely.$vocab$, $vocab$U taklifni muloyim rad etdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-092
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$remain$vocab$, $vocab$qolmoq$vocab$, $vocab$verb$vocab$, $vocab$The old castle remains standing.$vocab$, $vocab$Eski qal'a hali ham turibdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-093
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$remind$vocab$, $vocab$eslatmoq$vocab$, $vocab$verb$vocab$, $vocab$Please remind me about the meeting.$vocab$, $vocab$Iltimos, menga uchrashuvni eslatib qoʻying.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-094
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$repair$vocab$, $vocab$taʼmirlamoq$vocab$, $vocab$verb$vocab$, $vocab$He repaired the broken chair.$vocab$, $vocab$U sindirilgan stulni taʼmirladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-095
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$repeat$vocab$, $vocab$qaytarmoq$vocab$, $vocab$verb$vocab$, $vocab$Repeat the sentence after me.$vocab$, $vocab$Mendan keyin gapni takrorlang.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-096
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$reply$vocab$, $vocab$javob qaytarmoq$vocab$, $vocab$verb$vocab$, $vocab$I replied to his email immediately.$vocab$, $vocab$Uning elektron xatiga zudlik bilan javob berdim.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-097
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$rescue$vocab$, $vocab$qutqarmoq$vocab$, $vocab$verb$vocab$, $vocab$The firefighters rescued the cat from the tree.$vocab$, $vocab$Oʻt oʻchiruvchilar mushukni qutqardi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-098
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$retire$vocab$, $vocab$nafaqaga chiqmoq$vocab$, $vocab$verb$vocab$, $vocab$My father retired last year.$vocab$, $vocab$Otam oʻtgan yili nafaqaga chiqdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-099
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$return$vocab$, $vocab$qaytarmoq$vocab$, $vocab$verb$vocab$, $vocab$I returned the shirt because it was too small.$vocab$, $vocab$Koʻylakni kichik boʻlgani uchun qaytardim.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-100
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$ring$vocab$, $vocab$qoʻngʻiroq qilmoq$vocab$, $vocab$verb$vocab$, $vocab$Ring me when you arrive.$vocab$, $vocab$Kelganingizda menga qoʻngʻiroq qiling.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-102
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$rise$vocab$, $vocab$koʻtarilmoq$vocab$, $vocab$verb$vocab$, $vocab$The sun rises in the east.$vocab$, $vocab$Quyosh sharqdan chiqadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-103
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$roll$vocab$, $vocab$aylanmoq$vocab$, $vocab$verb$vocab$, $vocab$The ball rolled under the table.$vocab$, $vocab$Toʻp stol ostiga aylanib ketdi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-104
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$save$vocab$, $vocab$tejamkorlik qilmoq$vocab$, $vocab$verb$vocab$, $vocab$We save money for our holidays.$vocab$, $vocab$Biz taʼtil uchun pul tejaymiz.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-105
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$search$vocab$, $vocab$qidirmoq$vocab$, $vocab$verb$vocab$, $vocab$Search the internet for the answer.$vocab$, $vocab$Javobni internetdan qidirib koʻring.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-106
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$seem$vocab$, $vocab$koʻrinmoq$vocab$, $vocab$verb$vocab$, $vocab$She seems very happy today.$vocab$, $vocab$U bugun juda xursand koʻrinadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-107
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$shake$vocab$, $vocab$silkitmoq$vocab$, $vocab$verb$vocab$, $vocab$They shook hands after the game.$vocab$, $vocab$Ular oʻyindan keyin qoʻl siqishdi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-108
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$share$vocab$, $vocab$boʻlishmoq$vocab$, $vocab$verb$vocab$, $vocab$Share your toys with your brother.$vocab$, $vocab$Oʻyinchogʻlaringni akangiz bilan boʻlib oʻyna.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-109
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$shine$vocab$, $vocab$porlamoq$vocab$, $vocab$verb$vocab$, $vocab$The sun was shining all day.$vocab$, $vocab$Quyosh butun kun porlab turdi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-110
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$shout$vocab$, $vocab$baqirmoq$vocab$, $vocab$verb$vocab$, $vocab$Don't shout in the library.$vocab$, $vocab$Kutubxonada baqirma!$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-111
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$slip$vocab$, $vocab$sirpanmoq$vocab$, $vocab$verb$vocab$, $vocab$I slipped on the wet floor.$vocab$, $vocab$Hoʻl pollardan sirpanib ketdim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-113
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$smell$vocab$, $vocab$hidlamoq$vocab$, $vocab$verb$vocab$, $vocab$The bread smells wonderful.$vocab$, $vocab$Nonning hidi juda yoqimli.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-114
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$sound$vocab$, $vocab$tovush chiqarmoq$vocab$, $vocab$verb$vocab$, $vocab$That sounds like a good idea.$vocab$, $vocab$Bu yaxshi gʻoyadek tuyuladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-115
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$spread$vocab$, $vocab$yoylmoq$vocab$, $vocab$verb$vocab$, $vocab$Spread the butter on the bread.$vocab$, $vocab$Nonga moyni surt.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-116
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$steal$vocab$, $vocab$oʻgʻirlamoq$vocab$, $vocab$verb$vocab$, $vocab$Someone stole my bike last week.$vocab$, $vocab$Oʻtgan hafta kimdir velosipedimni oʻgʻirlab ketdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-117
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$stir$vocab$, $vocab$aralashtirmoq$vocab$, $vocab$verb$vocab$, $vocab$Stir the soup slowly.$vocab$, $vocab$Supni sekin aralashtir.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-118
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$stretch$vocab$, $vocab$choʻzilmoq$vocab$, $vocab$verb$vocab$, $vocab$Stretch your arms before exercise.$vocab$, $vocab$Mashqdan oldin qoʻllaringizni choʻzing.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-119
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$suppose$vocab$, $vocab$faraz qilmoq$vocab$, $vocab$verb$vocab$, $vocab$I suppose you are right.$vocab$, $vocab$Menimcha, haqsiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-120
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$survive$vocab$, $vocab$tirik qolmoq$vocab$, $vocab$verb$vocab$, $vocab$Camels survive without water for weeks.$vocab$, $vocab$Tuyalar haftalar davomida suvsiz yashay oladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-121
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$throw$vocab$, $vocab$otlamoq$vocab$, $vocab$verb$vocab$, $vocab$Throw the ball to me!$vocab$, $vocab$Toʻpni menga ot!$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-122
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$touch$vocab$, $vocab$tegmoq$vocab$, $vocab$verb$vocab$, $vocab$Don't touch the hot pan.$vocab$, $vocab$Issiq qozonga tegma.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-123
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$translate$vocab$, $vocab$tarjima qilmoq$vocab$, $vocab$verb$vocab$, $vocab$Translate this sentence into Uzbek.$vocab$, $vocab$Bu gapni oʻzbek tiliga tarjima qiling.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-124
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$trust$vocab$, $vocab$ishonch bildirmoq$vocab$, $vocab$verb$vocab$, $vocab$You can trust him with your keys.$vocab$, $vocab$Kalitingizni unga ishonib topshirsangiz boʻladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-126
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$wave$vocab$, $vocab$qoʻl silkitmoq$vocab$, $vocab$verb$vocab$, $vocab$She waved goodbye from the window.$vocab$, $vocab$U oynadan qoʻl silkitib xayrlashdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-127
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$whisper$vocab$, $vocab$pichirlamoq$vocab$, $vocab$verb$vocab$, $vocab$The students whispered during the exam.$vocab$, $vocab$Oʻquvchilar imtihon paytida pichirlashdi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-128
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$I$vocab$, $vocab$men$vocab$, $vocab$pronoun$vocab$, $vocab$I live in Tashkent.$vocab$, $vocab$Men Toshkentda yashayman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-129
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$you (singular)$vocab$, $vocab$sen / siz$vocab$, $vocab$pronoun$vocab$, $vocab$You are my best friend.$vocab$, $vocab$Sen mening eng yaxshi doʻstimsan.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-130
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$he$vocab$, $vocab$u (erkak)$vocab$, $vocab$pronoun$vocab$, $vocab$He is my older brother.$vocab$, $vocab$U akam.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-131
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$she$vocab$, $vocab$u (ayol)$vocab$, $vocab$pronoun$vocab$, $vocab$She is a teacher.$vocab$, $vocab$U oʻqituvchi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-132
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$we$vocab$, $vocab$biz$vocab$, $vocab$pronoun$vocab$, $vocab$We are a big family.$vocab$, $vocab$Biz katta oilamiz.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-133
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$they$vocab$, $vocab$ular$vocab$, $vocab$pronoun$vocab$, $vocab$They live next door.$vocab$, $vocab$Ular qoʻshnida yashaydilar.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-134
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$me$vocab$, $vocab$meni / menga$vocab$, $vocab$pronoun$vocab$, $vocab$Give the book to me, please.$vocab$, $vocab$Kitobni menga bering.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-135
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$him$vocab$, $vocab$uni (erkak)$vocab$, $vocab$pronoun$vocab$, $vocab$I saw him at the market.$vocab$, $vocab$Uni bozorda koʻrganman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-136
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$her$vocab$, $vocab$uni (ayol)$vocab$, $vocab$pronoun$vocab$, $vocab$Tell her the truth.$vocab$, $vocab$Unga haqiqatni ayting.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-137
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$us$vocab$, $vocab$bizni / bizga$vocab$, $vocab$pronoun$vocab$, $vocab$They invited us to dinner.$vocab$, $vocab$Ular bizni kechki ovqatga chaqirdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-138
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$them$vocab$, $vocab$ularni$vocab$, $vocab$pronoun$vocab$, $vocab$I know them very well.$vocab$, $vocab$Men ularni juda yaxshi taniyman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-139
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$myself$vocab$, $vocab$oʻzim$vocab$, $vocab$pronoun$vocab$, $vocab$I made this cake myself.$vocab$, $vocab$Bu tortni oʻzim pishirdim.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-140
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$yourself$vocab$, $vocab$oʻzingiz$vocab$, $vocab$pronoun$vocab$, $vocab$Take care of yourself.$vocab$, $vocab$Oʻzingizni asrang.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-141
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$each other$vocab$, $vocab$bir-birimizni$vocab$, $vocab$pronoun$vocab$, $vocab$We help each other with homework.$vocab$, $vocab$Biz bir-birimizga uy vazifasida yordam beramiz.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-142
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$everyone$vocab$, $vocab$hamma / hamma odam$vocab$, $vocab$pronoun$vocab$, $vocab$Everyone enjoyed the party.$vocab$, $vocab$Hamma bazmdan zavqlandi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-143
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$something$vocab$, $vocab$biror narsa$vocab$, $vocab$pronoun$vocab$, $vocab$I want to eat something.$vocab$, $vocab$Biror narsa yeyishim kelyapti.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-144
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$nothing$vocab$, $vocab$hech narsa$vocab$, $vocab$pronoun$vocab$, $vocab$There is nothing in the fridge.$vocab$, $vocab$Muzlatgichda hech narsa yoʻq.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-145
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$anything$vocab$, $vocab$hamma narsa / biror narsa$vocab$, $vocab$pronoun$vocab$, $vocab$Do you need anything from the shop?$vocab$, $vocab$Doʻkondan biror narsa kerakmi?$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-146
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$nobody$vocab$, $vocab$hech kim$vocab$, $vocab$pronoun$vocab$, $vocab$Nobody was at home.$vocab$, $vocab$Uyda hech kim yoʻq edi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-147
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$this$vocab$, $vocab$bu$vocab$, $vocab$determiner$vocab$, $vocab$This apple is sweet.$vocab$, $vocab$Bu olma shirin.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-148
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$that$vocab$, $vocab$u / oʻsha$vocab$, $vocab$determiner$vocab$, $vocab$That house is very old.$vocab$, $vocab$U uy juda eski.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-149
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$these$vocab$, $vocab$bular$vocab$, $vocab$determiner$vocab$, $vocab$These flowers smell nice.$vocab$, $vocab$Bu gullarning hidi chiroyli.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-150
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$those$vocab$, $vocab$ular / oʻshalar$vocab$, $vocab$determiner$vocab$, $vocab$Those books belong to my sister.$vocab$, $vocab$U kitoblar opamga tegishli.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-151
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$every$vocab$, $vocab$har bir$vocab$, $vocab$determiner$vocab$, $vocab$Every student has a textbook.$vocab$, $vocab$Har bir oʻquvchida darslik bor.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-152
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$each$vocab$, $vocab$har biri$vocab$, $vocab$determiner$vocab$, $vocab$Each answer is worth two points.$vocab$, $vocab$Har bir javob ikki ballga ega.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-153
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$all$vocab$, $vocab$hammasi / barcha$vocab$, $vocab$determiner$vocab$, $vocab$All the children are here.$vocab$, $vocab$Barcha bollar shu yerda.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-154
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$both$vocab$, $vocab$ikkalasi / ikkisi ham$vocab$, $vocab$determiner$vocab$, $vocab$Both brothers are tall.$vocab$, $vocab$Ikki aka-uka ham boʻyli.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-155
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$some$vocab$, $vocab$bir nechta / ozgina$vocab$, $vocab$determiner$vocab$, $vocab$I need some sugar.$vocab$, $vocab$Menga ozgina shakar kerak.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-156
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$any$vocab$, $vocab$hech qanday / birorta$vocab$, $vocab$determiner$vocab$, $vocab$Do you have any questions?$vocab$, $vocab$Savollaringiz bormi?$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-157
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$no$vocab$, $vocab$yoʻq / hech qanday$vocab$, $vocab$determiner$vocab$, $vocab$There is no milk left.$vocab$, $vocab$Sut qolmagan.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-158
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$many$vocab$, $vocab$koʻp (sanaladigan)$vocab$, $vocab$determiner$vocab$, $vocab$Many students passed the exam.$vocab$, $vocab$Koʻp oʻquvchilar imtihondan oʻtdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-159
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$much$vocab$, $vocab$koʻp (sanalanmaydigan)$vocab$, $vocab$determiner$vocab$, $vocab$How much money do you need?$vocab$, $vocab$Qancha pul kerak?$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-160
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$a few$vocab$, $vocab$bir nechta$vocab$, $vocab$determiner$vocab$, $vocab$A few apples are enough.$vocab$, $vocab$Bir nechta olma yetadi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-161
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$a little$vocab$, $vocab$ozgina$vocab$, $vocab$determiner$vocab$, $vocab$Add a little water.$vocab$, $vocab$Ozgina suv quying.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-162
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$several$vocab$, $vocab$bir necha$vocab$, $vocab$determiner$vocab$, $vocab$Several shops are closed today.$vocab$, $vocab$Bugun bir necha doʻkon yopiq.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-163
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$enough$vocab$, $vocab$yetarli$vocab$, $vocab$determiner$vocab$, $vocab$We have enough time.$vocab$, $vocab$Vaqtimiz yetarli.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-164
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$other$vocab$, $vocab$boshqa$vocab$, $vocab$determiner$vocab$, $vocab$Do you have other colours?$vocab$, $vocab$Boshqa ranglar bormi?$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-165
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$another$vocab$, $vocab$yana bir / boshqa bir$vocab$, $vocab$determiner$vocab$, $vocab$Would you like another cup of tea?$vocab$, $vocab$Yana bir choy xohlaysizmi?$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-166
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$in$vocab$, $vocab$-da / ichida$vocab$, $vocab$preposition$vocab$, $vocab$The keys are in the drawer.$vocab$, $vocab$Kalitlar tortda.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-167
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$on$vocab$, $vocab$-da (ustida)$vocab$, $vocab$preposition$vocab$, $vocab$The book is on the table.$vocab$, $vocab$Kitob stol ustida.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-168
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$under$vocab$, $vocab$pastida$vocab$, $vocab$preposition$vocab$, $vocab$The cat is under the bed.$vocab$, $vocab$Mushuk krovat ostida.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-169
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$next to$vocab$, $vocab$yogʻida$vocab$, $vocab$preposition$vocab$, $vocab$The bank is next to the post office.$vocab$, $vocab$Bank pochta yonida.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-170
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$in front of$vocab$, $vocab$oldida$vocab$, $vocab$preposition$vocab$, $vocab$There is a tree in front of the house.$vocab$, $vocab$Uy oldida daraxt bor.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-171
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$behind$vocab$, $vocab$orqasida$vocab$, $vocab$preposition$vocab$, $vocab$The garden is behind the house.$vocab$, $vocab$Bogʻ uy orqasida.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-172
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$above$vocab$, $vocab$yuqorisida$vocab$, $vocab$preposition$vocab$, $vocab$We saw a plane above the clouds.$vocab$, $vocab$Bulutlar ustida samolyot koʻrdik.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-173
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$below$vocab$, $vocab$quyida$vocab$, $vocab$preposition$vocab$, $vocab$The valley lies below the mountain.$vocab$, $vocab$Vodiy togʻ quyidasida joylashgan.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-174
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$among$vocab$, $vocab$orasida (koʻp ichida)$vocab$, $vocab$preposition$vocab$, $vocab$The house stands among the trees.$vocab$, $vocab$Uy daraxtlar orasida joylashgan.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-175
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$through$vocab$, $vocab$ichidan / orqali$vocab$, $vocab$preposition$vocab$, $vocab$We walked through the old town.$vocab$, $vocab$Biz eski shahar boʻylab yurdik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-176
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$across$vocab$, $vocab$uzunidan / narigacha$vocab$, $vocab$preposition$vocab$, $vocab$There is a bridge across the river.$vocab$, $vocab$Daryo uzra koʻprik bor.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-177
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$along$vocab$, $vocab$boʻylab$vocab$, $vocab$preposition$vocab$, $vocab$We cycled along the river.$vocab$, $vocab$Biz daryo boʻylab velosiped yurdik.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-178
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$around$vocab$, $vocab$atrofida$vocab$, $vocab$preposition$vocab$, $vocab$Children played around the fountain.$vocab$, $vocab$Bolalar favvora atrofida oʻynashdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-179
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$during$vocab$, $vocab$davomida / mobaynida$vocab$, $vocab$preposition$vocab$, $vocab$It rained during the night.$vocab$, $vocab$Kechqurun yomgʻir yogʻdi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-180
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$before$vocab$, $vocab$oldin / oldida$vocab$, $vocab$preposition$vocab$, $vocab$Wash your hands before eating.$vocab$, $vocab$Yeyishdan oldin qoʻlingizni yuving.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-181
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$after$vocab$, $vocab$keyin / orqasida$vocab$, $vocab$preposition$vocab$, $vocab$We go for a walk after dinner.$vocab$, $vocab$Kechki ovqatdan keyin sayr chiqamiz.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-182
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$from$vocab$, $vocab$-dan$vocab$, $vocab$preposition$vocab$, $vocab$She is from Bukhara.$vocab$, $vocab$U Buxorodan.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-183
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$to$vocab$, $vocab$-ga$vocab$, $vocab$preposition$vocab$, $vocab$We go to school by bus.$vocab$, $vocab$Biz maktabga avtobusda boramiz.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-184
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$towards$vocab$, $vocab$tomon$vocab$, $vocab$preposition$vocab$, $vocab$The car moved towards the city.$vocab$, $vocab$Mashina shahar tomon yurdi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-185
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$against$vocab$, $vocab$qarshi / tikka$vocab$, $vocab$preposition$vocab$, $vocab$He leaned the ladder against the wall.$vocab$, $vocab$U narvonni devorga tikka qoʻydi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-186
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$without$vocab$, $vocab$-siz / -masdan$vocab$, $vocab$preposition$vocab$, $vocab$You can't buy bread without money.$vocab$, $vocab$Siz pulisiz non sotib ola olmaysiz.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-187
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$with$vocab$, $vocab$bilan / -li$vocab$, $vocab$preposition$vocab$, $vocab$I write with a pen.$vocab$, $vocab$Men ruchka bilan yozaman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-188
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$inside$vocab$, $vocab$ichida / ichiga$vocab$, $vocab$preposition$vocab$, $vocab$Come inside, it's cold.$vocab$, $vocab$Ichiga kir, sovuq.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-189
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$outside$vocab$, $vocab$tashqarida$vocab$, $vocab$preposition$vocab$, $vocab$The children are playing outside.$vocab$, $vocab$Bolalar tashqarida oʻynayapti.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-190
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$since$vocab$, $vocab$-dan beri$vocab$, $vocab$preposition$vocab$, $vocab$I have lived here since 2010.$vocab$, $vocab$Men 2010-yildan beri shu yerda yashayman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-191
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$until$vocab$, $vocab$-gacha$vocab$, $vocab$preposition$vocab$, $vocab$The shop is open until nine.$vocab$, $vocab$Doʻkon toʻqqizgacha ochiq.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-192
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$by$vocab$, $vocab$yonida / -tomon / -dan$vocab$, $vocab$preposition$vocab$, $vocab$She travels to work by car.$vocab$, $vocab$U ishga mashinada boradi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-193
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$although$vocab$, $vocab$garchi... boʻlsa-da$vocab$, $vocab$conjunction$vocab$, $vocab$Although he was tired, he kept working.$vocab$, $vocab$Garchi charchagan boʻlsa-da, ishlashda davom etdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-194
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$while$vocab$, $vocab$-yotganda / paytida$vocab$, $vocab$conjunction$vocab$, $vocab$I read while my sister cooks.$vocab$, $vocab$Opam ovqat pishirayotganda men kitob oʻqiyman.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-195
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$as soon as$vocab$, $vocab$... bilano / tez orada$vocab$, $vocab$conjunction$vocab$, $vocab$Call me as soon as you land.$vocab$, $vocab$Qoʻnish bilan menga qoʻngʻiroq qiling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-196
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$unless$vocab$, $vocab$...masa$vocab$, $vocab$conjunction$vocab$, $vocab$We won't fly unless the weather is clear.$vocab$, $vocab$Ob-havo och boʻlmasa, uchmaymiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-197
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$however$vocab$, $vocab$ammo / biroq$vocab$, $vocab$conjunction$vocab$, $vocab$The plan is good; however, it is expensive.$vocab$, $vocab$Reja yaxshi, ammo qimmat.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-198
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$than$vocab$, $vocab$-dan (qiyosda)$vocab$, $vocab$conjunction$vocab$, $vocab$This bag is cheaper than that one.$vocab$, $vocab$Bu sumka u shudan arzon.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-199
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$that (connective)$vocab$, $vocab$-ligini / -ganini$vocab$, $vocab$conjunction$vocab$, $vocab$He said that he would come.$vocab$, $vocab$U kelishini aytdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-200
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$whether$vocab$, $vocab$...yoki yoʻqligini$vocab$, $vocab$conjunction$vocab$, $vocab$I don't know whether to go or stay.$vocab$, $vocab$Borishmi, qolishmimi — bilmayman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-201
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$while (contrast)$vocab$, $vocab$-gan boʻlsa-da$vocab$, $vocab$conjunction$vocab$, $vocab$While I like tea, my brother prefers coffee.$vocab$, $vocab$Men choyni yaxshi koʻrgan boʻlsamda, akam qahvani afzal koʻradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-202
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$whenever$vocab$, $vocab$har qachon$vocab$, $vocab$conjunction$vocab$, $vocab$Visit us whenever you like.$vocab$, $vocab$Xohlagan vaqtingizda keling.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B7/B7-203
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$correct$vocab$, $vocab$toʻgʻri$vocab$, $vocab$adjective$vocab$, $vocab$Your answer is correct.$vocab$, $vocab$Javobingiz toʻgʻri.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-005
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$crowded$vocab$, $vocab$odam koʻp / gavjum$vocab$, $vocab$adjective$vocab$, $vocab$The market is crowded on Sundays.$vocab$, $vocab$Bozor yakshanbalarda gavjum boʻladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-006
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$dry$vocab$, $vocab$quruq$vocab$, $vocab$adjective$vocab$, $vocab$The weather is hot and dry.$vocab$, $vocab$Ob-havo issiq va quruq.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-012
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$famous$vocab$, $vocab$mashhur$vocab$, $vocab$adjective$vocab$, $vocab$Samarkand is famous for its architecture.$vocab$, $vocab$Samarqand meʼmorchiligi bilan mashhur.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-015
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$far$vocab$, $vocab$uzoq$vocab$, $vocab$adjective$vocab$, $vocab$Is the airport far from here?$vocab$, $vocab$Aeroport bu yerdan uzoqmi?$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-016
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fat$vocab$, $vocab$semiz$vocab$, $vocab$adjective$vocab$, $vocab$The cat got fat because it ate too much.$vocab$, $vocab$Mushuk koʻp yegan uchun semib qoldi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-018
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$high$vocab$, $vocab$baland (balandlik)$vocab$, $vocab$adjective$vocab$, $vocab$The mountains are very high here.$vocab$, $vocab$Togʻlar bu yerda juda baland.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-020
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$lucky$vocab$, $vocab$baxtli (omadli)$vocab$, $vocab$adjective$vocab$, $vocab$You are lucky to have such friends.$vocab$, $vocab$Bunday doʻstlaring bor — omadingiz katta.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-026
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$modern$vocab$, $vocab$zamonaviy$vocab$, $vocab$adjective$vocab$, $vocab$Their school has modern computers.$vocab$, $vocab$Ular maktabida zamonaviy kompyuterlar bor.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-027
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$narrow$vocab$, $vocab$tor$vocab$, $vocab$adjective$vocab$, $vocab$The old streets are narrow and charming.$vocab$, $vocab$Eski koʻchalar tor va yoqimli.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-028
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$nice$vocab$, $vocab$yoqimli / yaxshi$vocab$, $vocab$adjective$vocab$, $vocab$Our neighbours are very nice.$vocab$, $vocab$Qoʻshnilarimiz juda yoqimli odamlar.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-030
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$noisy$vocab$, $vocab$shovqinli$vocab$, $vocab$adjective$vocab$, $vocab$The street is noisy during the day.$vocab$, $vocab$Koʻcha kunduzi shovqinli boʻladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-031
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$soft$vocab$, $vocab$yumshoq$vocab$, $vocab$adjective$vocab$, $vocab$The blanket is soft and warm.$vocab$, $vocab$Yopinchiq yumshoq va iliq.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-035
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$sweet$vocab$, $vocab$shirin$vocab$, $vocab$adjective$vocab$, $vocab$This melon is very sweet.$vocab$, $vocab$Bu qovun juda shirin.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-036
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$terrible$vocab$, $vocab$dahshatli$vocab$, $vocab$adjective$vocab$, $vocab$The traffic this morning was terrible.$vocab$, $vocab$Ertalabki tirbandlik dahshatli edi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-037
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$tidy$vocab$, $vocab$tartibli$vocab$, $vocab$adjective$vocab$, $vocab$Her desk is always tidy.$vocab$, $vocab$Uning stoli doim tartibli.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-038
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$wet$vocab$, $vocab$hoʻl / nam$vocab$, $vocab$adjective$vocab$, $vocab$Take an umbrella — the roads are wet.$vocab$, $vocab$Chaqiriq oling — yoʻllar hoʻl.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-040
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$wonderful$vocab$, $vocab$ajoyib$vocab$, $vocab$adjective$vocab$, $vocab$We had a wonderful holiday in the mountains.$vocab$, $vocab$Togʻlarda ajoyib taʼtil oʻtkazdik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-042
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$absent$vocab$, $vocab$yoʻq (sababsiz)$vocab$, $vocab$adjective$vocab$, $vocab$Three students were absent today.$vocab$, $vocab$Bugun uch oʻquvchi sababsiz kelmedi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-043
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$ancient$vocab$, $vocab$qadimiy$vocab$, $vocab$adjective$vocab$, $vocab$Bukhara is an ancient city.$vocab$, $vocab$Buxoro qadimiy shahar.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-044
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$annoyed$vocab$, $vocab$jahlil / ranjishgan$vocab$, $vocab$adjective$vocab$, $vocab$She was annoyed by the constant noise.$vocab$, $vocab$Uzluksiz shovqindan u ranjidi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-045
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$anxious$vocab$, $vocab$tashvishlangan$vocab$, $vocab$adjective$vocab$, $vocab$He felt anxious about the results.$vocab$, $vocab$U natijalar bilan bogʻliq tashvishlandi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-046
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$ashamed$vocab$, $vocab$uyalchan$vocab$, $vocab$adjective$vocab$, $vocab$He was ashamed of his mistake.$vocab$, $vocab$U xatosidan uyandi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-047
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$aware$vocab$, $vocab$xabardor$vocab$, $vocab$adjective$vocab$, $vocab$Be aware of the risks.$vocab$, $vocab$Xavflardan xabardor boʻling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-048
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$bitter$vocab$, $vocab$achchiq (taʼm)$vocab$, $vocab$adjective$vocab$, $vocab$The medicine tastes bitter.$vocab$, $vocab$Dori achchiq taʼm beradi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-049
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$careful$vocab$, $vocab$ehtiyotkor$vocab$, $vocab$adjective$vocab$, $vocab$Be careful with the hot tea.$vocab$, $vocab$Issiq choy bilan ehtiyot boʻling.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-050
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$double$vocab$, $vocab$ikki karra / juft$vocab$, $vocab$adjective$vocab$, $vocab$We booked a double room.$vocab$, $vocab$Biz juft xona band qildik.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-052
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$electronic$vocab$, $vocab$elektron$vocab$, $vocab$adjective$vocab$, $vocab$She prefers electronic books.$vocab$, $vocab$U elektron kitoblarni afzal koʻradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-053
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$enormous$vocab$, $vocab$ulkan$vocab$, $vocab$adjective$vocab$, $vocab$An enormous mountain towered over the valley.$vocab$, $vocab$Ulkan togʻ vodiy ustida koʻtarilgan.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-054
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$excellent$vocab$, $vocab$alo / aʼlo$vocab$, $vocab$adjective$vocab$, $vocab$She got an excellent mark on the test.$vocab$, $vocab$U imtihondan aʼlo baho oldi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-055
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$extra$vocab$, $vocab$qoʻshimcha$vocab$, $vocab$adjective$vocab$, $vocab$You pay extra for delivery.$vocab$, $vocab$Yetkazib berish uchun qoʻshimcha toʻlaysiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-056
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fair$vocab$, $vocab$adil / och (rangi)$vocab$, $vocab$adjective$vocab$, $vocab$The decision was fair.$vocab$, $vocab$Qaror adil chiqdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-057
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$familiar$vocab$, $vocab$tanish$vocab$, $vocab$adjective$vocab$, $vocab$His face looked familiar.$vocab$, $vocab$Uning yuzi tanish koʻrindi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-058
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$famous for$vocab$, $vocab$bilan mashhur$vocab$, $vocab$phrase$vocab$, $vocab$Urganch is famous for its cotton.$vocab$, $vocab$Urganch paxtasi bilan mashhur.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-059
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fresh$vocab$, $vocab$yangi (dasturxon)$vocab$, $vocab$adjective$vocab$, $vocab$We bought fresh bread this morning.$vocab$, $vocab$Ertalab yangi non oldik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-060
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$gentle$vocab$, $vocab$yumshoq (xulqli)$vocab$, $vocab$adjective$vocab$, $vocab$She has a gentle voice.$vocab$, $vocab$Uning ovozi yumshoq.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-061
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$huge$vocab$, $vocab$dahshatli katta$vocab$, $vocab$adjective$vocab$, $vocab$They built a huge new bridge.$vocab$, $vocab$Ular ulkan yangi koʻprik qurdilar.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-062
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hungry (for knowledge)$vocab$, $vocab$bilimga chanqoq$vocab$, $vocab$phrase$vocab$, $vocab$Young minds are hungry for knowledge.$vocab$, $vocab$Yosh xayollar bilimga chanqoq boʻladi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-063
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$ill$vocab$, $vocab$kasal$vocab$, $vocab$adjective$vocab$, $vocab$She stayed home because she was ill.$vocab$, $vocab$U kasal boʻlgani uchun uyda qoldi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-064
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$impossible$vocab$, $vocab$imkonsiz / mumkin emas$vocab$, $vocab$adjective$vocab$, $vocab$Nothing is impossible if you try.$vocab$, $vocab$Harakat qilsangiz, mumkin boʻlmagan narsa yoʻq.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-065
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$lazy bones$vocab$, $vocab$dangasa (hazil)$vocab$, $vocab$phrase$vocab$, $vocab$Get up, lazy bones!$vocab$, $vocab$Tur, dangasa!$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-066
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$loud (voice)$vocab$, $vocab$jahlilmagan ovoz$vocab$, $vocab$phrase$vocab$, $vocab$Please speak in a loud, clear voice.$vocab$, $vocab$Iltimos, baland va aniq ovozda gapiring.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-067
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$lucky charm$vocab$, $vocab$omad keltiruvchi narsa$vocab$, $vocab$phrase$vocab$, $vocab$She keeps a lucky charm in her bag.$vocab$, $vocab$U sumkasida omad keltiruvchi narsa saqlaydi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-068
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$perfect$vocab$, $vocab$mukammal$vocab$, $vocab$adjective$vocab$, $vocab$Your pronunciation is almost perfect.$vocab$, $vocab$Talaffuzingiz deyarli mukammal.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-069
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$quiet (person)$vocab$, $vocab$kamgap$vocab$, $vocab$adjective$vocab$, $vocab$He is quiet but very observant.$vocab$, $vocab$U kamgap, lekin juda kuzatokan.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-070
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$rare$vocab$, $vocab$nodir / kam uchraydigan$vocab$, $vocab$adjective$vocab$, $vocab$Snow is rare in this region.$vocab$, $vocab$Bu hududda qor kam uchraydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-071
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$responsible$vocab$, $vocab$masʼul$vocab$, $vocab$adjective$vocab$, $vocab$She is responsible for the new project.$vocab$, $vocab$U yangi loyiha uchun masʼul.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-072
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$sour$vocab$, $vocab$nordon$vocab$, $vocab$adjective$vocab$, $vocab$Green apples taste sour.$vocab$, $vocab$Yashil olmalar nordon boʻladi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-073
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$spicy$vocab$, $vocab$achchiq (ziravorli)$vocab$, $vocab$adjective$vocab$, $vocab$Uzbek pilaf is not very spicy.$vocab$, $vocab$Oʻzbek oshi juda achchiq boʻlmaydi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-074
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$strict$vocab$, $vocab$qatʼiy$vocab$, $vocab$adjective$vocab$, $vocab$Our maths teacher is strict but fair.$vocab$, $vocab$Matematika oʻqituvchimiz qatʼiy, lekin adil.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-075
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$stupid$vocab$, $vocab$ahmoqona$vocab$, $vocab$adjective$vocab$, $vocab$It was a stupid decision.$vocab$, $vocab$Bu ahmoqona qaror edi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-076
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$successful$vocab$, $vocab$muvaffaqiyatli$vocab$, $vocab$adjective$vocab$, $vocab$She is a successful businesswoman.$vocab$, $vocab$U muvaffaqiyatli tadbirkor ayol.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-077
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$sudden$vocab$, $vocab$toʻsatdan$vocab$, $vocab$adjective$vocab$, $vocab$The car made a sudden stop.$vocab$, $vocab$Mashina toʻsatdan toʻxtadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-078
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$tiny$vocab$, $vocab$juda kichik$vocab$, $vocab$adjective$vocab$, $vocab$They live in a tiny flat.$vocab$, $vocab$Ular juda kichik kvartirada yashaydilar.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-079
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$unusual$vocab$, $vocab$odatiy boʻlmagan / gʻalati$vocab$, $vocab$adjective$vocab$, $vocab$The story has an unusual ending.$vocab$, $vocab$Hikoyada gʻalati tugallanish bor.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-080
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$useful$vocab$, $vocab$foydali$vocab$, $vocab$adjective$vocab$, $vocab$This dictionary is very useful.$vocab$, $vocab$Bu lugʻat juda foydali.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-081
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$usual$vocab$, $vocab$odatiy$vocab$, $vocab$adjective$vocab$, $vocab$She left at the usual time.$vocab$, $vocab$U odatdagidek vaqtida chiqib ketdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-082
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$valuable$vocab$, $vocab$qimmatli$vocab$, $vocab$adjective$vocab$, $vocab$Time is more valuable than money.$vocab$, $vocab$Vaqtdan qimmatli narsa yoʻq — puldan ham qimmat.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-083
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$walk (distance)$vocab$, $vocab$piyoda masofa$vocab$, $vocab$phrase$vocab$, $vocab$The station is within walking distance.$vocab$, $vocab$Vokzal piyoda boradigan masofada.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-084
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$whole$vocab$, $vocab$butun$vocab$, $vocab$adjective$vocab$, $vocab$The whole family gathered for Navruz.$vocab$, $vocab$Butun oila Navroʻzga yigʻildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-085
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$wise$vocab$, $vocab$donol$vocab$, $vocab$adjective$vocab$, $vocab$My grandmother is a wise woman.$vocab$, $vocab$Bobom donol ayol.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-086
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$accept (an offer)$vocab$, $vocab$taklifni qabul qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$He accepted the job offer.$vocab$, $vocab$U ish taklifini qabul qildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-087
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$become$vocab$, $vocab$boʻlmoq / aylanmoq$vocab$, $vocab$verb$vocab$, $vocab$She wants to become a doctor.$vocab$, $vocab$U shifokor boʻlishni xohlaydi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-088
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$belong$vocab$, $vocab$tegishli boʻlmoq$vocab$, $vocab$verb$vocab$, $vocab$This jacket belongs to my brother.$vocab$, $vocab$Bu kurtka akamga tegishli.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-090
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$care$vocab$, $vocab$parvarish qilmoq / gʻamxoʻrlik qilmoq$vocab$, $vocab$verb$vocab$, $vocab$She cares for her elderly parents.$vocab$, $vocab$U keksa ota-onasiga gʻamxoʻrlik qiladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-092
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$check$vocab$, $vocab$tekshirmoq$vocab$, $vocab$verb$vocab$, $vocab$Check your answers before you submit.$vocab$, $vocab$Topshirishdan oldin javoblaringizni tekshiring.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-093
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$clean (verb)$vocab$, $vocab$tozalmoq$vocab$, $vocab$verb$vocab$, $vocab$Clean the kitchen after cooking.$vocab$, $vocab$Ovqat pishirgandan keyin oshxonani tozalang.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-094
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$close (verb)$vocab$, $vocab$yopmoq$vocab$, $vocab$verb$vocab$, $vocab$Close the window, please.$vocab$, $vocab$Iltimos, oynani yoping.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-095
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$collect$vocab$, $vocab$yigʻmoq$vocab$, $vocab$verb$vocab$, $vocab$He collects stamps from different countries.$vocab$, $vocab$U turli mamlakatlar markalarini yigʻadi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-096
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$describe (feelings)$vocab$, $vocab$his-tuygʻularni ifodalamoq$vocab$, $vocab$phrase$vocab$, $vocab$It is hard to describe my feelings.$vocab$, $vocab$His-tuygʻularimni ifodalash qiyin.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-097
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$doubt$vocab$, $vocab$shubhalanmoq$vocab$, $vocab$verb$vocab$, $vocab$I doubt he will come today.$vocab$, $vocab$U bugun kelishiga shubhalanaman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-098
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$expect (a baby)$vocab$, $vocab$farzand kutmoq$vocab$, $vocab$phrase$vocab$, $vocab$They are expecting a baby in May.$vocab$, $vocab$Ular may oyida farzand kutmoqda.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-099
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fight$vocab$, $vocab$janjal qilmoq / kurashmoq$vocab$, $vocab$verb$vocab$, $vocab$The brothers fought over the remote control.$vocab$, $vocab$Aka-uka pult uchun janjal qildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-100
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$guess (meaning)$vocab$, $vocab$maʼnoni taxmin qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$Try to guess the meaning of new words.$vocab$, $vocab$Yangi soʻzlarning maʼnosini taxmin qilib koʻring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-101
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hide$vocab$, $vocab$yashirmoq$vocab$, $vocab$verb$vocab$, $vocab$The children hid behind the door.$vocab$, $vocab$Bolalar eshik ortiga yashirinishdi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-102
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$lend$vocab$, $vocab$qarz bermoq$vocab$, $vocab$verb$vocab$, $vocab$Can you lend me twenty dollars?$vocab$, $vocab$Menga yigirma dollar qarz bera olasizmi?$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-104
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$mind (object to)$vocab$, $vocab$qarshi boʻlmoq$vocab$, $vocab$verb$vocab$, $vocab$Do you mind if I open the window?$vocab$, $vocab$Oynani ochsam qarshimisiz?$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-106
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$miss$vocab$, $vocab$soʻzmoq (tomosha)$vocab$, $vocab$verb$vocab$, $vocab$We missed the beginning of the film.$vocab$, $vocab$Filmning boshini koʻra olmadik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-107
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$notice$vocab$, $vocab$sezib qoldi$vocab$, $vocab$verb$vocab$, $vocab$I noticed a new shop on our street.$vocab$, $vocab$Koʻchamizda yangi doʻkon sezdim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-108
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$practise (sport)$vocab$, $vocab$sport bilan shugʻullanmoq$vocab$, $vocab$phrase$vocab$, $vocab$He practises football three times a week.$vocab$, $vocab$U haftada uch marta futbol bilan shugʻullanadi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-109
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$prefer$vocab$, $vocab$afzal koʻrmoq$vocab$, $vocab$verb$vocab$, $vocab$I prefer green tea to coffee.$vocab$, $vocab$Kofe oʻrniga koʻk choyni afzal koʻraman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-110
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$prepare (for exam)$vocab$, $vocab$imtihonga tayyorlanmoq$vocab$, $vocab$phrase$vocab$, $vocab$She is preparing for the IELTS exam.$vocab$, $vocab$U IELTS imtihoniga tayyorlanmoqda.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-111
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$promise (keep a promise)$vocab$, $vocab$vaʼdada turmoq$vocab$, $vocab$phrase$vocab$, $vocab$Always keep your promises.$vocab$, $vocab$Vaʼdangizda doim turing.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-112
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$sit down$vocab$, $vocab$oʻtirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Sit down and open your books.$vocab$, $vocab$Oʻtiring va kitoblaringizni oching.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-115
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$spend (time)$vocab$, $vocab$vaqt oʻtkazmoq$vocab$, $vocab$phrase$vocab$, $vocab$We spent the weekend at our village.$vocab$, $vocab$Biz dam olish kunlarini qishloqda oʻtkazdik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-116
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$stay$vocab$, $vocab$qolmoq$vocab$, $vocab$verb$vocab$, $vocab$We stayed at my uncle's house.$vocab$, $vocab$Biz amakim uyida qoldik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-117
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$stop$vocab$, $vocab$toʻxtamoq$vocab$, $vocab$verb$vocab$, $vocab$The bus stops near the park.$vocab$, $vocab$Avtobus bogʻ yaqinida toʻxtaydi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-118
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take care of$vocab$, $vocab$gʻamxoʻrlik qilmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Take care of your little sister.$vocab$, $vocab$Kichik singlingizga gʻamxoʻrlik qiling.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-119
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$tell (a story)$vocab$, $vocab$hikoya qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$Grandfather told us a long story.$vocab$, $vocab$Bobom bizga uzoq hikoya qildi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-120
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$turn on$vocab$, $vocab$yoqmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Turn on the lights, please.$vocab$, $vocab$Iltimos, chiroqlarni yoqing.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-121
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$turn off$vocab$, $vocab$oʻchirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Turn off your phone in class.$vocab$, $vocab$Darsda telefonlaringizni oʻchiring.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-122
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$use$vocab$, $vocab$ishlatmoq$vocab$, $vocab$verb$vocab$, $vocab$Use a dictionary to check new words.$vocab$, $vocab$Yangi soʻzlarni tekshirish uchun lugʻatdan foydalaning.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-123
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$wait for$vocab$, $vocab$kutmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Wait for me at the entrance.$vocab$, $vocab$Kirish eshigida menga qarab turing.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-124
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$wake up (someone)$vocab$, $vocab$budmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Wake me up at seven, please.$vocab$, $vocab$Iltimos, meni yettida bud.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-125
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$worry$vocab$, $vocab$tashvishlanmoq$vocab$, $vocab$verb$vocab$, $vocab$Don't worry — everything will be fine.$vocab$, $vocab$Tashvishlanmang — hammasi yaxshi boʻladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-129
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$move$vocab$, $vocab$koʻchmoq$vocab$, $vocab$verb$vocab$, $vocab$They moved to a bigger flat.$vocab$, $vocab$Ular kattaroq kvartiraga koʻchishdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-130
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fly (plane)$vocab$, $vocab$boshqarib uchmoq$vocab$, $vocab$verb$vocab$, $vocab$The pilot flies to Moscow every week.$vocab$, $vocab$Uchuvchi har hafta Moskvaga uchadi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-131
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$drive (car)$vocab$, $vocab$haydamoq$vocab$, $vocab$verb$vocab$, $vocab$He drives a taxi in the city.$vocab$, $vocab$U shaharda taksi haydaydi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-132
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$dive$vocab$, $vocab$shuʼngimoq$vocab$, $vocab$verb$vocab$, $vocab$The boys dived into the pool.$vocab$, $vocab$Bolalar hovuzga shuʼngishdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-134
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$shave$vocab$, $vocab$pichoq bilan soqol olmoq$vocab$, $vocab$verb$vocab$, $vocab$He shaves every morning before work.$vocab$, $vocab$U har ertalab ishga borishdan oldin soqol oladi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-135
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$brush (teeth)$vocab$, $vocab$tishlarini yuvgan$vocab$, $vocab$verb$vocab$, $vocab$Brush your teeth twice a day.$vocab$, $vocab$Tishlaringizni kuniga ikki marta yuving.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-136
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$queue$vocab$, $vocab$navbat kutmoq$vocab$, $vocab$verb$vocab$, $vocab$We queued for thirty minutes.$vocab$, $vocab$Biz oʻttiz daqiqa navbat kutdik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-137
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$apologise$vocab$, $vocab$uzr soʻramoq$vocab$, $vocab$verb$vocab$, $vocab$He apologised for being late.$vocab$, $vocab$U kechikkan uchun uzr soʻradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-138
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$cheer (up)$vocab$, $vocab$quvonch bildirmoq / ruhlantirmoq$vocab$, $vocab$verb$vocab$, $vocab$The fans cheered their team on.$vocab$, $vocab$Muhibbarlar jamoasini ruhlantirdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-140
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$obey$vocab$, $vocab$itmoq (buyruqni)$vocab$, $vocab$verb$vocab$, $vocab$Students must obey the school rules.$vocab$, $vocab$Oʻquvchilar maktab qoidalariga boʻysunishi kerak.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-141
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$bother$vocab$, $vocab$bezovta qilmoq$vocab$, $vocab$verb$vocab$, $vocab$Sorry to bother you so early.$vocab$, $vocab$Bunchalik erta bezovta qilganim uchun uzr.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-142
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$appreciate$vocab$, $vocab$minnatdor boʻlmoq / qadrlamoq$vocab$, $vocab$verb$vocab$, $vocab$I really appreciate your help.$vocab$, $vocab$Yordamingiz uchun chin qalbimdan minnatdorman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-143
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$apologise for$vocab$, $vocab$uzr soʻrash (sababi)$vocab$, $vocab$phrase$vocab$, $vocab$She apologised for the mistake.$vocab$, $vocab$U xato uchun uzr soʻradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-144
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$depend (on)$vocab$, $vocab$bogʻliq boʻlmoq$vocab$, $vocab$phrase$vocab$, $vocab$The trip depends on the weather.$vocab$, $vocab$Sayohat ob-havoga bogʻliq.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-145
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$insist (on)$vocab$, $vocab$qatʼiy talab qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$He insisted on paying the bill.$vocab$, $vocab$U hisobni oʻzi toʻlashda qatʼiy turdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-146
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$succeed$vocab$, $vocab$erishmoq (maqsadga)$vocab$, $vocab$verb$vocab$, $vocab$She succeeded in her first attempt.$vocab$, $vocab$U birinchi urinishdayoq erishdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-147
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$accept (defeat)$vocab$, $vocab$magʻlubiyatni tan olmoq$vocab$, $vocab$phrase$vocab$, $vocab$A good player accepts defeat gracefully.$vocab$, $vocab$Yaxshi oʻyinni magʻlubiyatni betaraf qabul qiladi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B8/B8-148
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$absolutely$vocab$, $vocab$mutlaqo / butunlay$vocab$, $vocab$adverb$vocab$, $vocab$The food was absolutely delicious.$vocab$, $vocab$Ovqat mutlaqo mazali chiqdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-001
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$accidentally$vocab$, $vocab$tasodifan$vocab$, $vocab$adverb$vocab$, $vocab$I accidentally deleted the file.$vocab$, $vocab$Faylni tasodifan oʻchirib yubordim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-002
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$actually$vocab$, $vocab$aslida / aslida olganda$vocab$, $vocab$adverb$vocab$, $vocab$Actually, I have never been to Khiva.$vocab$, $vocab$Aslida men Xivada hech qachon boʻlmaganman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-003
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$almost$vocab$, $vocab$deyarli$vocab$, $vocab$adverb$vocab$, $vocab$It is almost time for dinner.$vocab$, $vocab$Kechki ovqat vaqti deyarli keldi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-004
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$alone$vocab$, $vocab$yolgʻiz$vocab$, $vocab$adverb$vocab$, $vocab$She lives alone in a small flat.$vocab$, $vocab$U kichik kvartirada yolgʻiz yashaydi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-005
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$already$vocab$, $vocab$allaqachon$vocab$, $vocab$adverb$vocab$, $vocab$I have already finished my homework.$vocab$, $vocab$Uy vazifamni allaqachon tugatdim.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-006
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$angrily$vocab$, $vocab$jahli bilan$vocab$, $vocab$adverb$vocab$, $vocab$He angrily closed the door.$vocab$, $vocab$U eshikni jahli bilan yopdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-007
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$anyway$vocab$, $vocab$baribir$vocab$, $vocab$adverb$vocab$, $vocab$Anyway, thank you for your help.$vocab$, $vocab$Baribir yordamingiz uchun rahmat.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-008
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$apparently$vocab$, $vocab$aytilishicha / koʻrinib turibdiki$vocab$, $vocab$adverb$vocab$, $vocab$Apparently, the flight is delayed.$vocab$, $vocab$Aytilishicha, reys kechikkan.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-009
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$badly$vocab$, $vocab$juda / yomon tarzda$vocab$, $vocab$adverb$vocab$, $vocab$The room needs cleaning badly.$vocab$, $vocab$Xonaga juda zarur tozalash kerak.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-010
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$barely$vocab$, $vocab$zoʻrgʻa$vocab$, $vocab$adverb$vocab$, $vocab$We barely caught the train.$vocab$, $vocab$Poyezdga zoʻrgʻa ulgurdik.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-011
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$basically$vocab$, $vocab$asosan / qisqasi$vocab$, $vocab$adverb$vocab$, $vocab$Basically, the plan is simple.$vocab$, $vocab$Qisqasi, reja oddiy.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-012
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$certainly$vocab$, $vocab$albatta$vocab$, $vocab$adverb$vocab$, $vocab$I will certainly help you.$vocab$, $vocab$Albatta yordam beraman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-014
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$clearly$vocab$, $vocab$aniq$vocab$, $vocab$adverb$vocab$, $vocab$Please speak clearly on the phone.$vocab$, $vocab$Telefonda aniq gapiring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-015
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$completely$vocab$, $vocab$toʻliq$vocab$, $vocab$adverb$vocab$, $vocab$I completely agree with you.$vocab$, $vocab$Siz bilan toʻliq roziman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-016
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$correctly$vocab$, $vocab$toʻgʻri (xatosiz)$vocab$, $vocab$adverb$vocab$, $vocab$Write the words correctly.$vocab$, $vocab$Soʻzlarni toʻgʻri yozing.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-017
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$currently$vocab$, $vocab$hozirda$vocab$, $vocab$adverb$vocab$, $vocab$She is currently working from home.$vocab$, $vocab$U hozirda uydah ishlaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-018
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$daily$vocab$, $vocab$kundan-kun / har kuni$vocab$, $vocab$adverb$vocab$, $vocab$Take this medicine daily.$vocab$, $vocab$Bu dorini har kuni iching.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-019
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$deeply$vocab$, $vocab$chuqur (his qilib)$vocab$, $vocab$adverb$vocab$, $vocab$She was deeply moved by the film.$vocab$, $vocab$U filmidan chuqur taassurot oldi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-020
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$definitely$vocab$, $vocab$shubhasiz / aniq$vocab$, $vocab$adverb$vocab$, $vocab$I will definitely come to the party.$vocab$, $vocab$Baymga albatta kelaman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-021
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$easily$vocab$, $vocab$oson$vocab$, $vocab$adverb$vocab$, $vocab$She passed the test easily.$vocab$, $vocab$U imtihondan oson oʻtdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-022
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$especially$vocab$, $vocab$ayniqsa$vocab$, $vocab$adverb$vocab$, $vocab$I love fruit, especially melons.$vocab$, $vocab$Men mevalarni, ayniqsa qovunni yaxshi koʻraman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-023
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$even$vocab$, $vocab$hatto$vocab$, $vocab$adverb$vocab$, $vocab$He can even speak three languages.$vocab$, $vocab$U hatto uch tilda gapiradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-024
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$eventually$vocab$, $vocab$nihoyat / oxir-oqibat$vocab$, $vocab$adverb$vocab$, $vocab$Eventually, they solved the problem.$vocab$, $vocab$Oxir-oqibat ular muammoni yechdi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-025
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$exactly$vocab$, $vocab$aynan$vocab$, $vocab$adverb$vocab$, $vocab$You are exactly right.$vocab$, $vocab$Siz aynan toʻgʻri aytdingiz.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-026
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$extremely$vocab$, $vocab$juda / gʻoyat$vocab$, $vocab$adverb$vocab$, $vocab$The exam was extremely difficult.$vocab$, $vocab$Imtihon gʻoyat qiyin boʻldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-027
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fairly$vocab$, $vocab$uncha-quncha / ancha$vocab$, $vocab$adverb$vocab$, $vocab$The hotel was fairly cheap.$vocab$, $vocab$Mehmonxona uncha-quncha arzon edi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-028
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fast (run)$vocab$, $vocab$tez (yugurish)$vocab$, $vocab$adverb$vocab$, $vocab$He runs fast for his age.$vocab$, $vocab$Yoshiga qaragan tez yuguradi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-029
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$finally$vocab$, $vocab$nihoyat$vocab$, $vocab$adverb$vocab$, $vocab$Finally, we found the hotel.$vocab$, $vocab$Nihoyat, mehmonxonani topdik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-030
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$gently$vocab$, $vocab$muloyim / ehtiyotkorlik bilan$vocab$, $vocab$adverb$vocab$, $vocab$She closed the door gently.$vocab$, $vocab$U eshikni muloyim yopdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-031
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$gradually$vocab$, $vocab$asta-sekin$vocab$, $vocab$adverb$vocab$, $vocab$The weather is gradually getting warmer.$vocab$, $vocab$Ob-havo asta-sekin iliqshalmoqda.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-032
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$honestly$vocab$, $vocab$rostoni / halol$vocab$, $vocab$adverb$vocab$, $vocab$Honestly, I did not see anything.$vocab$, $vocab$Rostoni, men hech narsani koʻrmadim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-033
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hopefully$vocab$, $vocab$umid qilamanki$vocab$, $vocab$adverb$vocab$, $vocab$Hopefully, the weather will be sunny.$vocab$, $vocab$Umid qilamanki, ob-havo quyoshli boʻladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-034
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$immediately$vocab$, $vocab$zudlik bilan$vocab$, $vocab$adverb$vocab$, $vocab$Call the doctor immediately.$vocab$, $vocab$Shifokorni zudlik bilan chaqiring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-035
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$instead$vocab$, $vocab$oʻrniga$vocab$, $vocab$adverb$vocab$, $vocab$Let's walk instead of taking a taxi.$vocab$, $vocab$Taksi oʻrniga piyoda boramiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-036
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$just (now)$vocab$, $vocab$hozirgina$vocab$, $vocab$adverb$vocab$, $vocab$The bus has just left.$vocab$, $vocab$Avtobus hozirgina ketdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-037
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$kindly$vocab$, $vocab$iltimos (muloyim)$vocab$, $vocab$adverb$vocab$, $vocab$Kindly close the door behind you.$vocab$, $vocab$Oʻzingizdan keyin eshikni yoping, iltimos.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-038
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$lately$vocab$, $vocab$oxirgi paytlarda$vocab$, $vocab$adverb$vocab$, $vocab$Have you seen him lately?$vocab$, $vocab$Uni oxirgi paytlarda koʻrganmisiz?$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-039
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$luckily$vocab$, $vocab$omadga koʻra$vocab$, $vocab$adverb$vocab$, $vocab$Luckily, we found a taxi quickly.$vocab$, $vocab$Omadingizga, tez taksi topdik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-040
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$nearly$vocab$, $vocab$deyarli$vocab$, $vocab$adverb$vocab$, $vocab$It is nearly midnight.$vocab$, $vocab$Deyarli yarim kecha boʻldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-041
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$obviously$vocab$, $vocab$albatta / aniq koʻrinib turibdi$vocab$, $vocab$adverb$vocab$, $vocab$Obviously, we need more practice.$vocab$, $vocab$Aiq koʻrinib turibdiki, bizga koʻproq mashq kerak.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-042
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$only$vocab$, $vocab$faqat$vocab$, $vocab$adverb$vocab$, $vocab$This shirt costs only ten dollars.$vocab$, $vocab$Bu koʻylak faqat oʻn dollar.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-043
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$politely$vocab$, $vocab$muloyim / odob bilan$vocab$, $vocab$adverb$vocab$, $vocab$He politely asked for directions.$vocab$, $vocab$U yoʻlni odob bilan soʻradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-044
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$probably$vocab$, $vocab$ehtimol$vocab$, $vocab$adverb$vocab$, $vocab$It will probably rain tomorrow.$vocab$, $vocab$Ertaga ehtimol yomgʻir yogʻadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-045
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$quietly$vocab$, $vocab$sokin$vocab$, $vocab$adverb$vocab$, $vocab$The students worked quietly.$vocab$, $vocab$Oʻquvchilar sokin ishladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-046
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$recently$vocab$, $vocab$yaqinda$vocab$, $vocab$adverb$vocab$, $vocab$They recently moved to Tashkent.$vocab$, $vocab$Ular yaqinda Toshkentga koʻchishdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-048
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$regularly$vocab$, $vocab$muntazam$vocab$, $vocab$adverb$vocab$, $vocab$Exercise regularly for good health.$vocab$, $vocab$Salomatlik uchun muntazam mashq qiling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-049
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$seriously$vocab$, $vocab$jiddiy$vocab$, $vocab$adverb$vocab$, $vocab$Take your studies seriously.$vocab$, $vocab$Oʻqishni jiddiy qabul qiling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-050
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$suddenly$vocab$, $vocab$toʻsatdan$vocab$, $vocab$adverb$vocab$, $vocab$Suddenly, the lights went out.$vocab$, $vocab$Toʻsatdan chiroqlar oʻchdi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-052
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$successfully$vocab$, $vocab$muvaffaqiyatli$vocab$, $vocab$adverb$vocab$, $vocab$They successfully finished the project.$vocab$, $vocab$Ular loyihani muvaffaqiyatli yakunladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-053
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$well$vocab$, $vocab$yaxshi$vocab$, $vocab$adverb$vocab$, $vocab$She speaks English well.$vocab$, $vocab$U ingliz tilini yaxshi gapiradi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-054
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$wisely$vocab$, $vocab$donolik bilan$vocab$, $vocab$adverb$vocab$, $vocab$Spend your money wisely.$vocab$, $vocab$Pulingizni donolik bilan sarflang.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-055
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$yet (not yet)$vocab$, $vocab$hali$vocab$, $vocab$adverb$vocab$, $vocab$The film has not started yet.$vocab$, $vocab$Film hali boshlanmagan.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-056
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$abroad$vocab$, $vocab$chet elda$vocab$, $vocab$adverb$vocab$, $vocab$She wants to study abroad.$vocab$, $vocab$U chet elda oʻqishni xohlaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-057
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$ahead$vocab$, $vocab$oldinda / oldinga$vocab$, $vocab$adverb$vocab$, $vocab$The bank is straight ahead.$vocab$, $vocab$Bank toʻgʻridan-toʻgʻri oldinda.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-058
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$alike$vocab$, $vocab$bir xil / oʻxshash$vocab$, $vocab$adverb$vocab$, $vocab$The twins think alike.$vocab$, $vocab$Egizaklar bir xil oʻylashadi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-059
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$anywhere$vocab$, $vocab$biror joyda$vocab$, $vocab$adverb$vocab$, $vocab$We can go anywhere you like.$vocab$, $vocab$Xohlagan joyingizga boramiz.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-060
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$back (return)$vocab$, $vocab$orqaga$vocab$, $vocab$adverb$vocab$, $vocab$I will be back in ten minutes.$vocab$, $vocab$Oʻn daqiqada qaytaman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-061
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$everywhere$vocab$, $vocab$hamma yerda$vocab$, $vocab$adverb$vocab$, $vocab$We looked for the keys everywhere.$vocab$, $vocab$Kalitlarni hamma joyda qidirdik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-062
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$everyday$vocab$, $vocab$kundalik$vocab$, $vocab$adjective$vocab$, $vocab$These are my everyday clothes.$vocab$, $vocab$Bular mening kundalik kiyimlarim.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-063
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$nowhere$vocab$, $vocab$hech joyda$vocab$, $vocab$adverb$vocab$, $vocab$The taxi could go nowhere in the snow.$vocab$, $vocab$Qorda taksi hech joyga yura olmadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-064
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$offline$vocab$, $vocab$oflayn / tarmoqsiz$vocab$, $vocab$adverb$vocab$, $vocab$The app works offline too.$vocab$, $vocab$Ilova oflayn ham ishlaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-065
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$outside (place)$vocab$, $vocab$tashqarida$vocab$, $vocab$adverb$vocab$, $vocab$It is cold outside, wear a coat.$vocab$, $vocab$Tashqarida sovuq, pustinos kiying.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-066
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$somewhere$vocab$, $vocab$biror joyda$vocab$, $vocab$adverb$vocab$, $vocab$I put my keys somewhere in this room.$vocab$, $vocab$Kalitlarim shu xonaning biror joyida.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-067
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$upstairs$vocab$, $vocab$yuqori qavatda$vocab$, $vocab$adverb$vocab$, $vocab$The bathroom is upstairs.$vocab$, $vocab$Hammom yuqori qavatda.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-069
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$downstairs$vocab$, $vocab$pastki qavatda$vocab$, $vocab$adverb$vocab$, $vocab$The kitchen is downstairs.$vocab$, $vocab$Oshxona pastki qavatda.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-070
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$apart$vocab$, $vocab$alohida / narida$vocab$, $vocab$adverb$vocab$, $vocab$The family lives miles apart.$vocab$, $vocab$Oilasi millab uzoqda alohida yashaydi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-071
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$briefly$vocab$, $vocab$qisqacha$vocab$, $vocab$adverb$vocab$, $vocab$He explained the plan briefly.$vocab$, $vocab$U rejani qisqacha tushuntirdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-072
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$constantly$vocab$, $vocab$uzluksiz / doimiy$vocab$, $vocab$adverb$vocab$, $vocab$My phone constantly rings.$vocab$, $vocab$Telefonim uzluksiz jiringlaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-073
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$directly$vocab$, $vocab$toʻgʻridan-toʻgʻri$vocab$, $vocab$adverb$vocab$, $vocab$The bus goes directly to the airport.$vocab$, $vocab$Avtobus toʻgʻridan-toʻgʻri aeroportga boradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-074
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$enormously$vocab$, $vocab$gʻoyat darajada$vocab$, $vocab$adverb$vocab$, $vocab$I enjoyed the trip enormously.$vocab$, $vocab$Sayohatdan gʻoyat bahramand boʻldim.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-075
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$exactly (time)$vocab$, $vocab$aynan (vaqt)$vocab$, $vocab$phrase$vocab$, $vocab$The train leaves at exactly six o'clock.$vocab$, $vocab$Poyezd aynan soat oltida ketadi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-076
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$extremely fast$vocab$, $vocab$gʻoyat tez$vocab$, $vocab$phrase$vocab$, $vocab$The new internet is extremely fast.$vocab$, $vocab$Yangi internet gʻoyat tez ishlaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-077
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$firmly$vocab$, $vocab$qatʼiy$vocab$, $vocab$adverb$vocab$, $vocab$She firmly refused the offer.$vocab$, $vocab$U taklifni qatʼiy rad etdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-078
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$instantly$vocab$, $vocab$darrov / bir zumda$vocab$, $vocab$adverb$vocab$, $vocab$The message arrived instantly.$vocab$, $vocab$Xabar darrov yetib keldi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-079
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$mainly$vocab$, $vocab$asosan$vocab$, $vocab$adverb$vocab$, $vocab$We eat mainly vegetables in summer.$vocab$, $vocab$Yozda asosan sabzavotlar yeymiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-080
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$mostly$vocab$, $vocab$koʻpincha / asosan$vocab$, $vocab$adverb$vocab$, $vocab$I work mostly from home.$vocab$, $vocab$Men asosan uydah ishlayman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-081
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$naturally$vocab$, $vocab$albatta / tabiiy$vocab$, $vocab$adverb$vocab$, $vocab$Naturally, she said yes.$vocab$, $vocab$Albatta, u rozi boʻldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-082
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$normally$vocab$, $vocab$oddatda$vocab$, $vocab$adverb$vocab$, $vocab$Normally, school starts at eight.$vocab$, $vocab$Odatda maktab sakkizda boshlanadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-083
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$occasionally$vocab$, $vocab$baʼzan$vocab$, $vocab$adverb$vocab$, $vocab$We occasionally eat out.$vocab$, $vocab$Baʼzan tashqarida ovqatlanamiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-084
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$properly$vocab$, $vocab$toʻgʻri (kerakli tarzda)$vocab$, $vocab$adverb$vocab$, $vocab$Make sure the door closes properly.$vocab$, $vocab$Eshik toʻgʻri yopilishiga ishonch hosil qiling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-085
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$rapidly$vocab$, $vocab$juda tez (surʼat bilan)$vocab$, $vocab$adverb$vocab$, $vocab$The city is growing rapidly.$vocab$, $vocab$Shahar juda tez oʻsmoqda.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-087
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$rarely (formal)$vocab$, $vocab$kamdan-kam hollarda$vocab$, $vocab$phrase$vocab$, $vocab$He is rarely late for class.$vocab$, $vocab$U darsga kamdan-kam kechikadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-088
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$recently (past)$vocab$, $vocab$soʻnggi paytlarda$vocab$, $vocab$phrase$vocab$, $vocab$She has been busy recently.$vocab$, $vocab$U soʻnggi paytlarda band.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-089
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$silently$vocab$, $vocab$jim-jidlik bilan$vocab$, $vocab$adverb$vocab$, $vocab$The students read silently.$vocab$, $vocab$Oʻquvchilar jim-jidlik bilan oʻqidi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-090
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$simply$vocab$, $vocab$sodda / shunchaki$vocab$, $vocab$adverb$vocab$, $vocab$Simply press this button.$vocab$, $vocab$Shunchaki shu tugmani bosing.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-091
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$slightly$vocab$, $vocab$ozgina / sal$vocab$, $vocab$adverb$vocab$, $vocab$The price increased slightly.$vocab$, $vocab$Narx ozgina oshdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-092
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$smoothly$vocab$, $vocab$silliq / muammosiz$vocab$, $vocab$adverb$vocab$, $vocab$The meeting went smoothly.$vocab$, $vocab$Uchrashuv muammosiz oʻtdi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-093
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$softly$vocab$, $vocab$mayin / yumshoq$vocab$, $vocab$adverb$vocab$, $vocab$She spoke softly to the baby.$vocab$, $vocab$U bolaga mayin gapirdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-094
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$somehow$vocab$, $vocab$qandaydir tarzda$vocab$, $vocab$adverb$vocab$, $vocab$We finished the work somehow.$vocab$, $vocab$Ishni qandaydir tarzda tugatdik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-095
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$strongly$vocab$, $vocab$qatʼiy / kuchli$vocab$, $vocab$adverb$vocab$, $vocab$I strongly recommend this book.$vocab$, $vocab$Bu kitobni qatʼiy tavsiya qilaman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-096
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$suddenly (weather)$vocab$, $vocab$ob-havo toʻsatdan$vocab$, $vocab$phrase$vocab$, $vocab$Suddenly, it started to snow.$vocab$, $vocab$Toʻsatdan qor yogʻa boshladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-097
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$totally$vocab$, $vocab$butunlay / toʻliq$vocab$, $vocab$adverb$vocab$, $vocab$I totally forgot about the meeting.$vocab$, $vocab$Uchrashuvni butunlay esdan chiqardim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-098
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$truly$vocab$, $vocab$chin / haqiqatan$vocab$, $vocab$adverb$vocab$, $vocab$Thank you — you are truly kind.$vocab$, $vocab$Rahmat — siz chin yurakdan meherbansiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-099
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$typically$vocab$, $vocab$odatda / odatiy holda$vocab$, $vocab$adverb$vocab$, $vocab$Typically, our lunch is at one.$vocab$, $vocab$Odatda, tushlik soat birda boʻladi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-100
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$unfortunately$vocab$, $vocab$ afsuski$vocab$, $vocab$adverb$vocab$, $vocab$Unfortunately, the tickets are sold out.$vocab$, $vocab$Afsuski, chiptalar tugagan.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-101
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$urgently$vocab$, $vocab$shoshilinch$vocab$, $vocab$adverb$vocab$, $vocab$The patient needs help urgently.$vocab$, $vocab$Bemorga shoshilinch yordam kerak.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-102
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$usually (routines)$vocab$, $vocab$odatdagidek$vocab$, $vocab$phrase$vocab$, $vocab$The morning went as usual.$vocab$, $vocab$Ertalab odatdagidek oʻtdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-103
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$widely$vocab$, $vocab$keng tarqalgan$vocab$, $vocab$adverb$vocab$, $vocab$English is widely spoken here.$vocab$, $vocab$Bu yerda ingliz tili keng qoʻllanadi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-104
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$willingly$vocab$, $vocab$ixtiyorsiz / xoʻshnlik bilan$vocab$, $vocab$adverb$vocab$, $vocab$She willingly helped her neighbours.$vocab$, $vocab$U qoʻshnilariga ixtiyorsiz yordam berdi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-105
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$rude$vocab$, $vocab$qoʻpol$vocab$, $vocab$adjective$vocab$, $vocab$It is rude to interrupt.$vocab$, $vocab$Suhbatni boʻlish qoʻpollik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-106
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$selfish$vocab$, $vocab$oʻzini oʻylaydigan / shaxsiyparast$vocab$, $vocab$adjective$vocab$, $vocab$Sharing food shows you are not selfish.$vocab$, $vocab$Ovqat boʻlishish — shaxsiyparast emasligingiz belgisi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-107
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$sensible$vocab$, $vocab$aqlli (oqilona)$vocab$, $vocab$adjective$vocab$, $vocab$That is a sensible decision.$vocab$, $vocab$Bu oqilona qaror.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-108
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$sensitive$vocab$, $vocab$nozik (sezgir)$vocab$, $vocab$adjective$vocab$, $vocab$Be gentle — she is sensitive about this topic.$vocab$, $vocab$Muloyim boʻling — u bu mavzuda nozik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-109
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$stubborn$vocab$, $vocab$qatʼiy (oʻz fikrida)$vocab$, $vocab$adjective$vocab$, $vocab$My uncle is stubborn but kind.$vocab$, $vocab$Amakim qatʼiy, lekin meherban.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-110
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$patient (person)$vocab$, $vocab$sabrli$vocab$, $vocab$adjective$vocab$, $vocab$A good teacher is patient.$vocab$, $vocab$Yaxshi oʻqituvchi sabrli boʻladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-111
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$reliable$vocab$, $vocab$ishonchli$vocab$, $vocab$adjective$vocab$, $vocab$He is a reliable colleague.$vocab$, $vocab$U ishonchli hamkasb.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-112
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$humble$vocab$, $vocab$kamtar$vocab$, $vocab$adjective$vocab$, $vocab$Despite his success, he is humble.$vocab$, $vocab$Muvaffaqiyatiga qaramay, u kamtar.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-113
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$cheerful$vocab$, $vocab$quvnoq$vocab$, $vocab$adjective$vocab$, $vocab$Our teacher is always cheerful.$vocab$, $vocab$Oʻqituvchimiz doim quvnoq.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-114
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$confident$vocab$, $vocab$ishonchli (oʻziga)$vocab$, $vocab$adjective$vocab$, $vocab$She is confident in her English.$vocab$, $vocab$U ingliz tiliga ishonchi komil.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-115
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$polite request$vocab$, $vocab$odobli soʻrov$vocab$, $vocab$phrase$vocab$, $vocab$Could you help me? — a polite request.$vocab$, $vocab$Yordam bera olasizmi? — odobli soʻrov.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-116
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$at least$vocab$, $vocab$kamida / hech boʻlmaganda$vocab$, $vocab$adverb$vocab$, $vocab$Drink at least two litres of water a day.$vocab$, $vocab$Kunida kamida ikki litr suv iching.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-117
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$at once$vocab$, $vocab$hoziroq / bir vaqtda$vocab$, $vocab$adverb$vocab$, $vocab$Stop smoking at once.$vocab$, $vocab$Chekishni hoziroq toʻxtating.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-118
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$at last$vocab$, $vocab$nihoyat$vocab$, $vocab$adverb$vocab$, $vocab$At last, the bus arrived.$vocab$, $vocab$Nihoyat, avtobus keldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-119
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$in time$vocab$, $vocab$oʻz vaqtida$vocab$, $vocab$adverb$vocab$, $vocab$We arrived in time for the train.$vocab$, $vocab$Poyezdga oʻz vaqtida yetib bordik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-120
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$as well$vocab$, $vocab$ham$vocab$, $vocab$adverb$vocab$, $vocab$I speak Uzbek and English as well.$vocab$, $vocab$Men oʻzbek va ingliz tillarini ham bilaman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-121
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$as well as$vocab$, $vocab$- bilan birga$vocab$, $vocab$phrase$vocab$, $vocab$She teaches maths as well as physics.$vocab$, $vocab$U fizikadan tashqari matematikani ham oʻqitadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-122
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$more and more$vocab$, $vocab$borgan sari koʻproq$vocab$, $vocab$phrase$vocab$, $vocab$More and more people shop online.$vocab$, $vocab$Borgan sari koʻproq odam onlayn xarid qiladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-123
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$over and over$vocab$, $vocab$qayta-qayta$vocab$, $vocab$phrase$vocab$, $vocab$I listened to the song over and over.$vocab$, $vocab$Qoʻshiqni qayta-qayta tingladim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-124
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$step by step$vocab$, $vocab$bosqichma-bosqich$vocab$, $vocab$phrase$vocab$, $vocab$Learn step by step, not all at once.$vocab$, $vocab$Hammasini birdan emas, bosqichma-bosqich oʻrganing.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-125
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$day by day$vocab$, $vocab$kun sayin / kunma-kun$vocab$, $vocab$phrase$vocab$, $vocab$His health is improving day by day.$vocab$, $vocab$Salomatligi kun sayin yaxshilanmoqda.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-126
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$little by little$vocab$, $vocab$astalik bilan$vocab$, $vocab$phrase$vocab$, $vocab$Little by little, the city changed.$vocab$, $vocab$Shahar astalik bilan oʻzgardi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B9/B9-127
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$stand up$vocab$, $vocab$oʻrnidan turmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Stand up when the teacher enters.$vocab$, $vocab$Oʻqituvchi kirganda oʻrnidan turing.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-001
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$look for$vocab$, $vocab$qidirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$I am looking for my glasses.$vocab$, $vocab$Koʻzoynagimni qidirayapman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-002
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$look at$vocab$, $vocab$qarmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Look at this photo of my family.$vocab$, $vocab$Odamning bu suratiga qarang.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-003
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$look after$vocab$, $vocab$parvarish qilmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$She looks after her little brother.$vocab$, $vocab$U ukasiga qaraydi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-004
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$look forward to$vocab$, $vocab$sabrsizlik bilan kutmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$I look forward to seeing you soon.$vocab$, $vocab$Tez orada koʻrishganimizni sabrsizlik bilan kutaman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-005
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$look up (word)$vocab$, $vocab$lugʻatdan topmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Look up the new words in a dictionary.$vocab$, $vocab$Yangi soʻzlarni lugʻatdan toping.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-006
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$put on$vocab$, $vocab$kiymoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Put on your coat — it is cold outside.$vocab$, $vocab$Pustinogʻingizni kiying — tashqarida sovuq.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-007
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take off (clothes)$vocab$, $vocab$yechmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Take off your shoes at the door.$vocab$, $vocab$Eshik oldida poyabzalingizni yeching.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-008
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take off (plane)$vocab$, $vocab$uchib ketmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$The plane took off on time.$vocab$, $vocab$Samolyot oʻz vaqtida uchdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-009
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$turn up (volume)$vocab$, $vocab$balandlashtirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Turn up the radio, please.$vocab$, $vocab$Iltimos, radioni balandlashtiring.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-010
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$turn down (volume)$vocab$, $vocab$pasaytirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Turn down the music — the baby is sleeping.$vocab$, $vocab$Musiqani pasaytiring — bola uxlamoqda.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-011
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$turn down (offer)$vocab$, $vocab$rad etmoq (taklifni)$vocab$, $vocab$phrasal verb$vocab$, $vocab$She turned down the job offer.$vocab$, $vocab$U ish taklifini rad etdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-012
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get on (bus)$vocab$, $vocab$minmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Get on the bus at the main square.$vocab$, $vocab$Avtobusga asosiy maydonda chiqing.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-013
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get off (bus)$vocab$, $vocab$tushmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Get off the bus at the next stop.$vocab$, $vocab$Keyingi bekatda avtobusdan tushing.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-014
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get in (car)$vocab$, $vocab$mashinaga chiqmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Get in the car — we are leaving.$vocab$, $vocab$Mashinaga chiqing — ketamiz.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-015
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get out of (car)$vocab$, $vocab$mashinadan tushmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$He got out of the taxi and paid.$vocab$, $vocab$U taksixona dan tushib toʻladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-016
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get back (home)$vocab$, $vocab$qaytib kelmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$I got back home very late.$vocab$, $vocab$Uyga juda kech qaytdim.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-017
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get up (prices)$vocab$, $vocab$oshmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Prices got up again this month.$vocab$, $vocab$Bu oy narxlar yana oshdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-018
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$give up$vocab$, $vocab$taslim boʻlmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Never give up on your dreams.$vocab$, $vocab$Orzularingizdan hech qachon qaytma.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-019
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$give back$vocab$, $vocab$qaytarib bermoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Give back the pen when you finish.$vocab$, $vocab$Tugatib boʻlgach ruchkani qaytar.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-020
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$give away$vocab$, $vocab$sovgʻa qilmoq / bepul bermoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$She gave away her old clothes.$vocab$, $vocab$U eski kiyimlarini bepul tarqatib yubordi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-021
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$come back$vocab$, $vocab$qaytib kelmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Come back soon — we miss you.$vocab$, $vocab$Tez qayting — sizni soʻraymiz.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-022
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$come in$vocab$, $vocab$kirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Come in and make yourself comfortable.$vocab$, $vocab$Kiring va erkin oʻtiring.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-023
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$come on$vocab$, $vocab$yur / shoshil$vocab$, $vocab$phrasal verb$vocab$, $vocab$Come on, we are late for class!$vocab$, $vocab$Yur, darsga kechikamiz!$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-024
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$come over$vocab$, $vocab$tashrif buyurmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Come over for dinner tonight.$vocab$, $vocab$Kechki ovqatga keling.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-025
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$come up with$vocab$, $vocab$oʻylab topmoq (yechim)$vocab$, $vocab$phrasal verb$vocab$, $vocab$She came up with a great idea.$vocab$, $vocab$U ajoyib gʻoya oʻylab topdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-026
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$go back$vocab$, $vocab$qaytib bormoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$We went back for the forgotten keys.$vocab$, $vocab$Unutilgan kalitlar uchun qaytdik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-027
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$go on$vocab$, $vocab$davom etmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Go on — I am listening to your story.$vocab$, $vocab$Davom eting — hikoyangizni tinglayapman.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-028
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$go over$vocab$, $vocab$koʻzdan kechirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Let's go over the answers together.$vocab$, $vocab$Javoblarni birga koʻzdan kechiramiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-029
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$run out of$vocab$, $vocab$tugamoq (zaxira)$vocab$, $vocab$phrasal verb$vocab$, $vocab$We ran out of milk this morning.$vocab$, $vocab$Ertalab sutimiz tugadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-030
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$run into$vocab$, $vocab$tasodifan uchratmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$I ran into my old teacher at the market.$vocab$, $vocab$Bozorda eski oʻqituvchim bilan tasodifan uchrashdim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-031
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$put away$vocab$, $vocab$olib qoʻymoq (joyiga)$vocab$, $vocab$phrasal verb$vocab$, $vocab$Put away your toys after playing.$vocab$, $vocab$Oʻynab boʻlgach oʻyinchogʻlaringizni joyiga qoʻying.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-032
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$put down$vocab$, $vocab$qoʻyib yubormoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Put down that heavy bag and rest.$vocab$, $vocab$Ogʻir sumkani qoʻyib dam oling.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-033
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$put up with$vocab$, $vocab$koʻrib chidamoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$I can't put up with the noise any longer.$vocab$, $vocab$Shovqinni boshqa koʻtarolmayman.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-034
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pick up (object)$vocab$, $vocab$olib olish (yerdan)$vocab$, $vocab$phrasal verb$vocab$, $vocab$Pick up your bag from the floor.$vocab$, $vocab$Sumkangizni yerdan oling.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-035
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pick up (someone)$vocab$, $vocab$golib ketmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$I will pick you up at seven.$vocab$, $vocab$Meni yettida olib ketaman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-036
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pick up (language)$vocab$, $vocab$oʻrganib olish (tilni)$vocab$, $vocab$phrasal verb$vocab$, $vocab$Children pick up languages quickly.$vocab$, $vocab$Bolalar tillarni tez oʻrganib oladilar.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-037
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$find out$vocab$, $vocab$maʼlumot topmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Find out when the next bus leaves.$vocab$, $vocab$Keyingi avtobus qachon ketishini aniqlang.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-038
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$throw away$vocab$, $vocab$tashlab yubormoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Don't throw away old plastic bottles.$vocab$, $vocab$Eski plastik idishlarni tashlab yubormang.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-039
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$write down$vocab$, $vocab$yozib olishmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Write down my phone number.$vocab$, $vocab$Telefon raqamimni yozib oling.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-040
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$clean up$vocab$, $vocab$tozalab chiqmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Let's clean up the kitchen together.$vocab$, $vocab$Oshxonani birga tozalab chiqamiz.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-041
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$eat out$vocab$, $vocab$tashqarida ovqatlanmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$We eat out on special days.$vocab$, $vocab$Maxsus kunlarda tashqarida ovqatlanamiz.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-042
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fill in (form)$vocab$, $vocab$toʻldirmoq (shaklni)$vocab$, $vocab$phrasal verb$vocab$, $vocab$Fill in your name at the top.$vocab$, $vocab$Yuqoriga ismingizni yozing.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-043
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get along with$vocab$, $vocab$yaxshi chiqishmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$I get along well with my neighbours.$vocab$, $vocab$Qoʻshnilarim bilan yaxshi munosabatdamiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-044
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get to know$vocab$, $vocab$bilishib olishmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$It takes time to get to know a person.$vocab$, $vocab$Odanni bilish vaqt talab qiladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-045
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get lost$vocab$, $vocab$yoʻlidan adashmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$We got lost in the old city.$vocab$, $vocab$Eski shaharda yoʻlidan adashdik.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-046
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get better$vocab$, $vocab$yaxshilanmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$My grandmother is getting better.$vocab$, $vocab$Bobom ahvoli yaxshilanmoqda.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-047
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get ready$vocab$, $vocab$tayyorlanmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Get ready — the guests arrive in an hour.$vocab$, $vocab$Tayyorlaning — mehmonlar bir soatda keladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-048
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$grow out of$vocab$, $vocab$oʻsib chiqmoq (kiyimdan)$vocab$, $vocab$phrasal verb$vocab$, $vocab$The baby has grown out of his shoes.$vocab$, $vocab$Chaqaloq poyabzallaridan oʻsib chiqdi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-049
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hold on (phone)$vocab$, $vocab$chidab turing (telefonda)$vocab$, $vocab$phrasal verb$vocab$, $vocab$Hold on, please — I will get a pen.$vocab$, $vocab$Kuting — ruchka olib kelaman.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-050
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hang up (phone)$vocab$, $vocab$telefonni qoʻymoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Don't hang up — I need more details.$vocab$, $vocab$Uzilmang — meniga batafsil maʼlumot kerak.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-051
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$call back$vocab$, $vocab$qayta qoʻngʻiroq qilmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$I will call you back in five minutes.$vocab$, $vocab$Besh daqiqadan keyin qayta qoʻngʻiroq qilaman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-052
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$check in (hotel)$vocab$, $vocab$xatga yozilmoq (mehmonxona)$vocab$, $vocab$phrasal verb$vocab$, $vocab$We checked in at noon.$vocab$, $vocab$Biz tushlik vaqtida roʻyxatga yozildik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-053
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$check out (hotel)$vocab$, $vocab$chiqmoq (mehmonxonadan)$vocab$, $vocab$phrasal verb$vocab$, $vocab$Guests must check out before noon.$vocab$, $vocab$Mehmonlar tushgacha chiqib ketishi kerak.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-054
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$set off (journey)$vocab$, $vocab$yoʻlga chiqmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$We set off early to avoid traffic.$vocab$, $vocab$Tirbandlikdan qochish uchun erta yoʻlga chiqdik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-055
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take off (time)$vocab$, $vocab$taʼtil olmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$He took two days off work.$vocab$, $vocab$U ishdan ikki kun taʼtil oldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-056
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$break down (car)$vocab$, $vocab$ishdan chiqmoq (mashina)$vocab$, $vocab$phrasal verb$vocab$, $vocab$Our car broke down on the highway.$vocab$, $vocab$Mashinamiz magistralda ishdan chiqdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-057
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$bring up (children)$vocab$, $vocab$tarbiyalamoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$They brought up three children.$vocab$, $vocab$Ular uch farzand tarbiyaladilar.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-058
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$bring back (memories)$vocab$, $vocab$eslatmoq (xotirani)$vocab$, $vocab$phrasal verb$vocab$, $vocab$This song brings back old memories.$vocab$, $vocab$Bu qoʻshiq eski xotiralarni eslatadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-059
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$care for (like)$vocab$, $vocab$yoqtirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$I don't care for strong coffee.$vocab$, $vocab$Kuchli kofega qiziqmayman.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-060
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$carry on$vocab$, $vocab$davom etmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Carry on with your work.$vocab$, $vocab$Ishingizni davom ettiring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-061
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$clear up (weather)$vocab$, $vocab$ochilmoq (ob-havo)$vocab$, $vocab$phrasal verb$vocab$, $vocab$The sky cleared up after the rain.$vocab$, $vocab$Yomgʻirdan keyin osmon ochildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-062
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$drop off (sleep)$vocab$, $vocab$uxtab ketmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$The baby dropped off in my arms.$vocab$, $vocab$Bola qoʻlimda uxlab qoldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-063
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$end up$vocab$, $vocab$tuganmoq (natijada)$vocab$, $vocab$phrasal verb$vocab$, $vocab$We ended up staying for a week.$vocab$, $vocab$Natijada bir hafta qolib ketdik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-064
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fall over$vocab$, $vocab$yiqilmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$He fell over on the icy road.$vocab$, $vocab$U muzli yoʻlda yiqilib ketdi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-065
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fall asleep$vocab$, $vocab$uxlab qolmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$I fell asleep during the film.$vocab$, $vocab$Film davomida uxlab qoldim.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-066
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$figure out$vocab$, $vocab$tushunib olishmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$I can't figure out this puzzle.$vocab$, $vocab$Bu boshqotirmani tushunib ololmayapman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-067
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fill up (tank)$vocab$, $vocab$toʻldirmoq (bakka)$vocab$, $vocab$phrasal verb$vocab$, $vocab$Fill up the tank before the trip.$vocab$, $vocab$Sayohatdan oldin bakni toʻldirib qoʻying.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-068
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get on with$vocab$, $vocab$yaxshi munosabatda boʻlmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$She gets on with everyone in the office.$vocab$, $vocab$U ofisdagi hammaga yaxshi munosabatda.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-069
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$give in$vocab$, $vocab$koʻnish$vocab$, $vocab$phrasal verb$vocab$, $vocab$The kids begged until Dad gave in.$vocab$, $vocab$Bolalar otalar koʻnunguncha iltimos qildilar.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-070
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hand in$vocab$, $vocab$topshirmoq (hujjatni)$vocab$, $vocab$phrasal verb$vocab$, $vocab$Hand in your essays by Friday.$vocab$, $vocab$Insholaringizni jumagacha topshiring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-071
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hang out$vocab$, $vocab$yigʻilib oʻtirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$We hang out at the cafe after class.$vocab$, $vocab$Darsdan keyin kafeda yigʻilamiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-072
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$keep on (doing)$vocab$, $vocab$qilishda davom etmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Keep on practising every day.$vocab$, $vocab$Har kuni mashq qilishda davom eting.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-073
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$look out (danger)$vocab$, $vocab$ehtiyot boʻlmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Look out! The floor is wet!$vocab$, $vocab$Ehtiyot boʻling — pol hoʻl!$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-074
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$look up to$vocab$, $vocab$hurmat qilmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$I look up to my older sister.$vocab$, $vocab$Opamga hurmat bilan qarayman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-075
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make up (story)$vocab$, $vocab$oʻylab topmoq (hikoya)$vocab$, $vocab$phrasal verb$vocab$, $vocab$Don't make up excuses — tell the truth.$vocab$, $vocab$Bahona oʻylab topma — rostni ayting.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-076
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make up (reconcile)$vocab$, $vocab$kelishmoq (jangdan keyin)$vocab$, $vocab$phrasal verb$vocab$, $vocab$They argued but made up quickly.$vocab$, $vocab$Ular janjallashdi, lekin tez orada kelishib oldilar.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-077
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pass away$vocab$, $vocab$vafot etmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Her grandfather passed away last winter.$vocab$, $vocab$Bobosi oʻtgan qishda vafot etdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-078
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pay back$vocab$, $vocab$qaytarib bermoq (qarzni)$vocab$, $vocab$phrasal verb$vocab$, $vocab$I will pay you back next week.$vocab$, $vocab$Oʻtgan hafta qarzni qaytaraman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-079
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$point out$vocab$, $vocab$koʻrsatib oʻtmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$She pointed out two mistakes.$vocab$, $vocab$U ikkita xatoni koʻrsatib oʻtdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-080
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$put off$vocab$, $vocab$kechiktirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Don't put off your homework until Sunday.$vocab$, $vocab$Uy vazifasini yakshanbagacha qoldirma.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-081
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$run away$vocab$, $vocab$qochib ketmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$The dog ran away from home.$vocab$, $vocab$It uydan qochib ketdi.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-082
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$show around$vocab$, $vocab$sayr qildirmoq (shaharni)$vocab$, $vocab$phrasal verb$vocab$, $vocab$They showed us around the old city.$vocab$, $vocab$Ular bizga eski shaharni koʻrsatdilar.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-083
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$show off$vocab$, $vocab$kotkalamoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$He loves showing off his new phone.$vocab$, $vocab$U yangi telefonini kotkalamoqni yaxshi koʻradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-084
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$sort out$vocab$, $vocab$hal qilmoq / saralashmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$We need to sort out this problem today.$vocab$, $vocab$Bu muammoni bugun hal qilishimiz kerak.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-085
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$switch on$vocab$, $vocab$yoqmoq (qurilmani)$vocab$, $vocab$phrasal verb$vocab$, $vocab$Switch on your computer and log in.$vocab$, $vocab$Kompyuteringizni yoqing va tizimga kiring.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-086
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$switch off$vocab$, $vocab$oʻchirmoq (qurilmani)$vocab$, $vocab$phrasal verb$vocab$, $vocab$Switch off the printer at night.$vocab$, $vocab$Kechqurun printerni oʻchiring.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-087
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take after$vocab$, $vocab$oʻxshamoq (ota-onaga)$vocab$, $vocab$phrasal verb$vocab$, $vocab$She takes after her mother.$vocab$, $vocab$U onasiga oʻxshaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-088
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take back (words)$vocab$, $vocab$qaytarib olmoq (soʻzni)$vocab$, $vocab$phrasal verb$vocab$, $vocab$I take back what I said — I was wrong.$vocab$, $vocab$Aytkan soʻzlarimni qaytarib olaman — xato qilganman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-089
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$try on$vocab$, $vocab$kiyib koʻrmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Try on the jacket before buying.$vocab$, $vocab$Sotib olishdan oldin kurtkani kiyib koʻring.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-090
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$turn around$vocab$, $vocab$aylanmoq (orqasiga)$vocab$, $vocab$phrasal verb$vocab$, $vocab$Turn around and smile for the photo.$vocab$, $vocab$Aylaning va suratga tabassum qiling.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-091
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$warm up$vocab$, $vocab$ishitmoq / mashgʻulot oldi$vocab$, $vocab$phrasal verb$vocab$, $vocab$Warm up before you run.$vocab$, $vocab$Yugurishdan oldin tanani isitib oling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-092
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$wash up (dishes)$vocab$, $vocab$idishlarni yuvmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$I will wash up after dinner.$vocab$, $vocab$Kechki ovqatdan keyin idishlarni yuvaman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-093
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$work out (gym)$vocab$, $vocab$mashgʻulot qilmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$He works out at the gym twice a week.$vocab$, $vocab$U haftada ikki marta fitneslda mashgʻulot qiladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-094
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$work out (solve)$vocab$, $vocab$yechib olishmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$We worked out the cost together.$vocab$, $vocab$Xarajatni birga hisoblab chiqdik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-095
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$ask for$vocab$, $vocab$soʻramoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Ask for help if you need it.$vocab$, $vocab$Kerak boʻlsa yordam soʻrang.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-096
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$belong to$vocab$, $vocab$tegishli boʻlmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$This key belongs to the front door.$vocab$, $vocab$Bu kalit asosiy eshiknikidir.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-097
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$blow up (inflate)$vocab$, $vocab$shishirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$The kids blew up balloons for the party.$vocab$, $vocab$Bolalar toʻy uchun sharchalarni shishirdilar.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-098
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$break up (couple)$vocab$, $vocab$ajralishmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$They broke up after two years.$vocab$, $vocab$Ular ikki yildan keyin ajralishdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-099
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$bring up (topic)$vocab$, $vocab$koʻtarib chiqmoq (mavzuni)$vocab$, $vocab$phrasal verb$vocab$, $vocab$He brought up the budget question.$vocab$, $vocab$U byudjet masalasini koʻtarib chiqdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-100
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$call off (event)$vocab$, $vocab$bekor qilmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$The trip was called off because of rain.$vocab$, $vocab$Sayohat yomgʻir sababli bekor qilindi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-101
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$carry out (plan)$vocab$, $vocab$bajarib chiqmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$They carried out the plan successfully.$vocab$, $vocab$Ular rejani muvaffaqiyatli bajardilar.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-102
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$come across$vocab$, $vocab$tasodifan koʻrmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$I came across an old photo album.$vocab$, $vocab$Eski surat albomiga tasodifan duch keldim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-103
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$come from$vocab$, $vocab$-dan boʻlmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$She comes from a small village.$vocab$, $vocab$U kichik qishloqdan.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-104
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$count on$vocab$, $vocab$tayanmoq (umid qilmoq)$vocab$, $vocab$phrasal verb$vocab$, $vocab$You can count on me.$vocab$, $vocab$Menga tayanishingiz mumkin.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-105
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$deal with$vocab$, $vocab$shugʻullanmoq / hal qilmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$She deals with customer complaints.$vocab$, $vocab$U mijozlar shikoyatlari bilan shugʻullanadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-106
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$do without$vocab$, $vocab$-siz qilmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$We can do without sugar in tea.$vocab$, $vocab$Choyga shakarsiz ham qilamiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-107
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fall behind$vocab$, $vocab$ortda qolmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$He fell behind with his homework.$vocab$, $vocab$U uy vazifalarida ortda qoldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-108
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get over (illness)$vocab$, $vocab$tuzalib chiqmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$It took a week to get over the flu.$vocab$, $vocab$Grippdan tuzalishim bir hafta oldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-109
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$go through (documents)$vocab$, $vocab$koʻzdan kechirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$The manager went through the reports.$vocab$, $vocab$Rahbar hisobotlarni koʻzdan kechirdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-110
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hold up (traffic)$vocab$, $vocab$toʻxtatmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$An accident held up the traffic for an hour.$vocab$, $vocab$Avtohalokat tirbandlikni bir soat toʻxtatdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-111
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$keep up with$vocab$, $vocab$ortda qolmasmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$It is hard to keep up with new technology.$vocab$, $vocab$Yangi texnologiyalardan ortda qolmaslik qiyin.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-112
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$let down (someone)$vocab$, $vocab$umidsizlantirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Don't let your team down.$vocab$, $vocab$Jamoyangizni umidsiz qoldirmang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-113
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$live up to$vocab$, $vocab$oqlamoq (umidni)$vocab$, $vocab$phrasal verb$vocab$, $vocab$The hotel lived up to its reviews.$vocab$, $vocab$Mehmonxona sharhlarini oqladi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-114
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$look into$vocab$, $vocab$oʻrganib chiqmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$The committee will look into the complaint.$vocab$, $vocab$Komissiya shikoyatni oʻrganib chiqadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-115
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make out (see)$vocab$, $vocab$ajratib koʻrmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$I could barely make out the sign in the fog.$vocab$, $vocab$Tumanda yozuvni zoʻrgʻa ajratdim.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-116
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pass on (information)$vocab$, $vocab$uzatmoq (xabarni)$vocab$, $vocab$phrasal verb$vocab$, $vocab$Please pass on the message to your team.$vocab$, $vocab$Xabarni jamoangizga uzating.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-117
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$put up (tent)$vocab$, $vocab$tikmoq (choyni)$vocab$, $vocab$phrasal verb$vocab$, $vocab$We put up the tent near the river.$vocab$, $vocab$Chodirni daryo boʻyida tikdik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-118
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$set up (business)$vocab$, $vocab$tashkil etmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$She set up a small online shop.$vocab$, $vocab$U kichik onlayn doʻkon ochdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-119
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$show up (arrive)$vocab$, $vocab$kelib chiqmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$He showed up an hour late.$vocab$, $vocab$U bir soat kechikib keldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-120
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$sort through$vocab$, $vocab$saralab chiqmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$We sorted through the old boxes.$vocab$, $vocab$Eski qutilarni saralab chiqdik.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-121
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$stand for (mean)$vocab$, $vocab$anglatmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$UZB stands for Uzbekistan.$vocab$, $vocab$UZB — Oʻzbekiston degani.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-122
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take over$vocab$, $vocab$oʻz zimmasiga olmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Her son took over the family shop.$vocab$, $vocab$Uning oʻgʻli oila doʻkonini boshqarishni oldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-123
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take up (space/hobby)$vocab$, $vocab$shugʻullanmoq (yangi ish)$vocab$, $vocab$phrasal verb$vocab$, $vocab$She took up painting last year.$vocab$, $vocab$U oʻtgan yili rassomchilik bilan shugʻullana boshladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-124
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$tear up (paper)$vocab$, $vocab$yirtib tashlamoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$He tore up the old contract.$vocab$, $vocab$U eski shartnomani yirtib tashladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-125
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$think over$vocab$, $vocab$oʻylab koʻrmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Think over my offer for a few days.$vocab$, $vocab$Taklifim ustida bir necha kun oʻylab koʻring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-126
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$throw up (sick)$vocab$, $vocab$qusmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$The child threw up after eating too much sweets.$vocab$, $vocab$Bola koʻp shirinlik yegach qusdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-127
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$try out (test)$vocab$, $vocab$sinab koʻrmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Try out the new app and tell me.$vocab$, $vocab$Yangi ilovani sinab koʻrib, menga ayting.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-128
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$turn into$vocab$, $vocab$aylanmoq (boshqaga)$vocab$, $vocab$phrasal verb$vocab$, $vocab$The caterpillar turned into a butterfly.$vocab$, $vocab$Qurt kapalakka aylandi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-129
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$turn up (appear)$vocab$, $vocab$kelib chiqmoq (topilib)$vocab$, $vocab$phrasal verb$vocab$, $vocab$My lost keys turned up in my coat.$vocab$, $vocab$Yoʻqolgan kalitlarim pustinoda topildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-130
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$wear out$vocab$, $vocab$eskirmoq (kiyim)$vocab$, $vocab$phrasal verb$vocab$, $vocab$These shoes wore out in one year.$vocab$, $vocab$Bu poyabzal bir yilda eskirdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-131
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$wipe up (spill)$vocab$, $vocab$artib olishmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Wipe up the milk before it dries.$vocab$, $vocab$Sut qurimasdan oldin artib oling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-132
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$back up (data)$vocab$, $vocab$zaxiralashmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Back up your files every week.$vocab$, $vocab$Fayllaringizni har hafta zaxiralang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-133
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$log in$vocab$, $vocab$tizimga kirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Log in with your email and password.$vocab$, $vocab$Elektron pochtangiz va parolingiz bilan tizimga kiring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-134
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$log out$vocab$, $vocab$tizimdan chiqmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Always log out on shared computers.$vocab$, $vocab$Umumiy kompyuterlarda tizimdan chiqishni unutmang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-135
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$sign up$vocab$, $vocab$roʻyxatdan oʻtmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Sign up for the online course today.$vocab$, $vocab$Onlayn kursga bugun roʻyxatdan oʻting.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-136
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$opt out$vocab$, $vocab$chiqib ketmoq (roʻyxatdan)$vocab$, $vocab$phrasal verb$vocab$, $vocab$You can opt out of the emails anytime.$vocab$, $vocab$Elektron xatlardan istalgan vaqtda chiqib ketishingiz mumkin.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-137
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$scroll down$vocab$, $vocab$pastga suring$vocab$, $vocab$phrasal verb$vocab$, $vocab$Scroll down to see more results.$vocab$, $vocab$Koʻproq natijalarni koʻrish uchun pastga suring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-138
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$zoom in$vocab$, $vocab$yaqinlashtirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Zoom in to read the small text.$vocab$, $vocab$Kichik matnni oʻqish uchun yaqinlashtiring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-139
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$cut down (on)$vocab$, $vocab$kamaytirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Cut down on sugar for better health.$vocab$, $vocab$Salomatlik uchun shakarni kamaytiring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-140
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$set aside$vocab$, $vocab$ajratib qoʻymoq (vaqt/pul)$vocab$, $vocab$phrasal verb$vocab$, $vocab$Set aside some money each month.$vocab$, $vocab$Har oy qanchadir pul ajratib qoʻying.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-141
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$see off (trip)$vocab$, $vocab$yuborib qoʻymoq (yoʻlga)$vocab$, $vocab$phrasal verb$vocab$, $vocab$We saw our guests off at the airport.$vocab$, $vocab$Mehmonlarimizni aeroportda yubordik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-142
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$slow down$vocab$, $vocab$sekinlashtirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Slow down near the school.$vocab$, $vocab$Maktab yaqinida sekinlashtiring.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-143
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$speed up$vocab$, $vocab$tezlashtirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$The internet suddenly sped up.$vocab$, $vocab$Internet birdan tezlashdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-144
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$split up$vocab$, $vocab$ajralmoq (guruh)$vocab$, $vocab$phrasal verb$vocab$, $vocab$We split up to search the market faster.$vocab$, $vocab$Bozorni tezroq qidirish uchun guruhlarga boʻlinamiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-145
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$stay up$vocab$, $vocab$uxlamasdan oʻtirmoq$vocab$, $vocab$phrasal verb$vocab$, $vocab$Don't stay up too late on weekdays.$vocab$, $vocab$Ish kunlarida kechqacha uxlamasdan oʻtirma.$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B10/B10-146
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$career$vocab$, $vocab$karyera$vocab$, $vocab$noun$vocab$, $vocab$A teaching career needs patience.$vocab$, $vocab$Oʻqituvchilik karyerasi sabr talab qiladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-001
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$company$vocab$, $vocab$kompaniya / korxona$vocab$, $vocab$noun$vocab$, $vocab$He works for a big company.$vocab$, $vocab$U katta kompaniyada ishlaydi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-002
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$boss$vocab$, $vocab$rahbar / boshliq$vocab$, $vocab$noun$vocab$, $vocab$My boss is very understanding.$vocab$, $vocab$Rahbarim juda tushunuvchan.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-003
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$employer$vocab$, $vocab$ish beruvchi$vocab$, $vocab$noun$vocab$, $vocab$Good employers respect their staff.$vocab$, $vocab$Yaxshi ish beruvchilar xodimlarni qadrlaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-005
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$wage$vocab$, $vocab$ish haqi (soatbay)$vocab$, $vocab$noun$vocab$, $vocab$The minimum wage rose this year.$vocab$, $vocab$Bu yili eng kam ish haqi oshdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-009
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$interview (meeting)$vocab$, $vocab$suhbat (ish bilan)$vocab$, $vocab$noun$vocab$, $vocab$The interview lasted forty minutes.$vocab$, $vocab$Suhbat qirq daqiqa davom etdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-010
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$CV / resume$vocab$, $vocab$rezyume$vocab$, $vocab$noun$vocab$, $vocab$Attach your CV to the application.$vocab$, $vocab$Arizaga rezyumeingizni ilova qiling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-011
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$application$vocab$, $vocab$ariza$vocab$, $vocab$noun$vocab$, $vocab$Send your application before Friday.$vocab$, $vocab$Arizani jumagacha yuboring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-012
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$deadline$vocab$, $vocab$muddat (oxirgi sana)$vocab$, $vocab$noun$vocab$, $vocab$The deadline is the end of the month.$vocab$, $vocab$Muddat oy oxirigacha.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-015
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$project$vocab$, $vocab$loyiha$vocab$, $vocab$noun$vocab$, $vocab$Our new project starts in March.$vocab$, $vocab$Yangi loyihamiz martda boshlanadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-016
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$report$vocab$, $vocab$hisobot$vocab$, $vocab$noun$vocab$, $vocab$She writes a report every Friday.$vocab$, $vocab$U har juma hisobot yozadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-017
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$schedule$vocab$, $vocab$jadval / grafig$vocab$, $vocab$noun$vocab$, $vocab$My schedule is full this week.$vocab$, $vocab$Bu hafta jadvalim toʻla.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-018
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$shift$vocab$, $vocab$smena$vocab$, $vocab$noun$vocab$, $vocab$She works the night shift.$vocab$, $vocab$U tungi smenada ishlaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-019
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$overtime$vocab$, $vocab$qoʻshimcha ish vaqti$vocab$, $vocab$noun$vocab$, $vocab$He earns extra pay for overtime.$vocab$, $vocab$U qoʻshimcha ish vaqti uchun qoʻshimcha haq oladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-020
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$promotion$vocab$, $vocab$lavozim koʻtarilish$vocab$, $vocab$noun$vocab$, $vocab$She got a promotion after two years.$vocab$, $vocab$Ikki yildan keyin u lavozimida koʻtarildi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-021
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$retirement$vocab$, $vocab$nafaqa (yoshi)$vocab$, $vocab$noun$vocab$, $vocab$Retirement gives him time for his garden.$vocab$, $vocab$Nafaqa unga bogʻbonchilik uchun vaqt berdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-022
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$unemployment$vocab$, $vocab$ishsizlik$vocab$, $vocab$noun$vocab$, $vocab$Unemployment fell this year.$vocab$, $vocab$Bu yili ishsizlik kamaydi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-023
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$applicant$vocab$, $vocab$nomzod$vocab$, $vocab$noun$vocab$, $vocab$Ten applicants applied for the job.$vocab$, $vocab$Ishga oʻn nomzod ariza topshirdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-024
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$colleague (teamwork)$vocab$, $vocab$jamoa aʼzosi$vocab$, $vocab$phrase$vocab$, $vocab$Teamwork makes difficult jobs easier.$vocab$, $vocab$Jamoa ishi qiyin ishlarni osonlashtiradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-025
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$internship$vocab$, $vocab$amaliyot$vocab$, $vocab$noun$vocab$, $vocab$He did a summer internship at a bank.$vocab$, $vocab$U bankda yozgi amaliyot oʻtadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-026
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$workshop (training)$vocab$, $vocab$oʻquv seminari$vocab$, $vocab$noun$vocab$, $vocab$The teachers attended a two-day workshop.$vocab$, $vocab$Oʻqituvchilar ikki kunlik seminar qatnashdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-027
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$business$vocab$, $vocab$biznes / savdo$vocab$, $vocab$noun$vocab$, $vocab$My uncle runs a small business.$vocab$, $vocab$Amakim kichik biznes bilan shugʻullanadi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-028
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$profit$vocab$, $vocab$foyda$vocab$, $vocab$noun$vocab$, $vocab$The company made a big profit last year.$vocab$, $vocab$Kompaniya oʻtgan yili katta foyda koʻrdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-029
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$loss$vocab$, $vocab$zarar$vocab$, $vocab$noun$vocab$, $vocab$The shop closed after two years of losses.$vocab$, $vocab$Doʻkon ikki yillik zarardan keyin yopildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-030
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$card (bank)$vocab$, $vocab$bank kartasi$vocab$, $vocab$noun$vocab$, $vocab$My card works in every ATM.$vocab$, $vocab$Kartam barcha bankomatlarda ishlaydi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-031
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$loan$vocab$, $vocab$kredit / qarz (bank)$vocab$, $vocab$noun$vocab$, $vocab$They took a loan for the new car.$vocab$, $vocab$Ular yangi mashina uchun kredit oldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-032
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$debt$vocab$, $vocab$qarz (majburiyat)$vocab$, $vocab$noun$vocab$, $vocab$He paid off all his debts.$vocab$, $vocab$U barcha qarzlarini toʻlab boʻldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-033
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$tax$vocab$, $vocab$soliq$vocab$, $vocab$noun$vocab$, $vocab$Taxes pay for schools and roads.$vocab$, $vocab$Soliqlar maktab va yoʻllarga sarflanadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-034
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$economy$vocab$, $vocab$iqtisodiyot$vocab$, $vocab$noun$vocab$, $vocab$The economy grew by five percent.$vocab$, $vocab$Iqtisodiyot besh foizga oʻsdi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-035
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$investment$vocab$, $vocab$investitsiya$vocab$, $vocab$noun$vocab$, $vocab$Education is the best investment.$vocab$, $vocab$Taʼlim — eng yaxshi investitsiya.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-036
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$invoice$vocab$, $vocab$hisob-faktura$vocab$, $vocab$noun$vocab$, $vocab$Please send the invoice by email.$vocab$, $vocab$Hisob-fakturani elektron pochtadan yuboring.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-037
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$contract$vocab$, $vocab$shartnoma$vocab$, $vocab$noun$vocab$, $vocab$Read the contract before signing.$vocab$, $vocab$Imzolashdan oldin shartnomani oʻqing.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-038
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$deal (agreement)$vocab$, $vocab$bitim / kelishuv$vocab$, $vocab$noun$vocab$, $vocab$We closed a good deal with the supplier.$vocab$, $vocab$Yetkazib beruvchi bilan yaxshi bitim tuzdik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-039
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$product$vocab$, $vocab$mahsulot$vocab$, $vocab$noun$vocab$, $vocab$This product is made in Uzbekistan.$vocab$, $vocab$Bu mahsulot Oʻzbekistonda ishlab chiqarilgan.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-040
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$service$vocab$, $vocab$xizmat$vocab$, $vocab$noun$vocab$, $vocab$The hotel service was excellent.$vocab$, $vocab$Mehmonxona xizmati aʼlo edi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-041
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$quality$vocab$, $vocab$sifat$vocab$, $vocab$noun$vocab$, $vocab$Quality matters more than quantity.$vocab$, $vocab$Sifat miqdordan muhimroq.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-042
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$supply$vocab$, $vocab$taʼminot$vocab$, $vocab$noun$vocab$, $vocab$The supply of fresh water is limited.$vocab$, $vocab$Toza suv taʼminoti cheklangan.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-043
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$demand$vocab$, $vocab$talab$vocab$, $vocab$noun$vocab$, $vocab$Demand for engineers is growing.$vocab$, $vocab$Muhandislarga talab oshmoqda.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-044
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$bosses and staff$vocab$, $vocab$rahbariyat va xodimlar$vocab$, $vocab$phrase$vocab$, $vocab$The meeting is for bosses and staff.$vocab$, $vocab$Yigʻilish rahbariyat va xodimlar uchun.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-045
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$apply for a job$vocab$, $vocab$ishga ariza topshirmoq$vocab$, $vocab$phrase$vocab$, $vocab$I applied for a job online.$vocab$, $vocab$Men onlayn ishga ariza topshirdim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-046
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$job interview$vocab$, $vocab$ish suhbati$vocab$, $vocab$phrase$vocab$, $vocab$The job interview went well.$vocab$, $vocab$Ish suhbati yaxshi oʻtdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-047
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$full-time$vocab$, $vocab$toʻliq ish kuni$vocab$, $vocab$phrase$vocab$, $vocab$She works full-time at a hospital.$vocab$, $vocab$U kasalxonada toʻliq ish kuni bilan ishlaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-048
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$part-time$vocab$, $vocab$yarim kunlik ish$vocab$, $vocab$phrase$vocab$, $vocab$Students often look for part-time work.$vocab$, $vocab$Oʻquvchilar koʻpincha yarim kunlik ish qidiradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-049
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make money$vocab$, $vocab$pul topmoq$vocab$, $vocab$phrase$vocab$, $vocab$He makes money fixing phones.$vocab$, $vocab$U telefonlar taʼmirlab pul topadi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-050
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$run a business$vocab$, $vocab$biznes yuritmoq$vocab$, $vocab$phrase$vocab$, $vocab$Running a business needs discipline.$vocab$, $vocab$Biznes yuritish intizom talab qiladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-051
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$sign a contract$vocab$, $vocab$shartnoma imzolamoq$vocab$, $vocab$phrase$vocab$, $vocab$We signed a two-year contract.$vocab$, $vocab$Biz ikki yillik shartnoma imzoladik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-052
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pay a bill$vocab$, $vocab$hisobni toʻlamoq$vocab$, $vocab$phrase$vocab$, $vocab$I paid the electricity bill online.$vocab$, $vocab$Elektr hisobini onlayn toʻladim.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-053
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make a deal$vocab$, $vocab$bitim tuzmoq$vocab$, $vocab$phrase$vocab$, $vocab$The two companies made a deal.$vocab$, $vocab$Ikkala kompaniya bitim tuzdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-054
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$do business$vocab$, $vocab$savdo-sotiq qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$They do business with three countries.$vocab$, $vocab$Ular uch mamlakat bilan savdo qiladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-055
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$work hard$vocab$, $vocab$qattiq ishlamoq$vocab$, $vocab$phrase$vocab$, $vocab$If you work hard, you will succeed.$vocab$, $vocab$Qattiq ishlasangiz, muvaffaqiyatga erishasiz.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-056
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$earn a living$vocab$, $vocab$tirikchilik qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$He earns a living as a driver.$vocab$, $vocab$U haydovchilik bilan tirikchilik qiladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-057
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$look for work$vocab$, $vocab$ish qidirmoq$vocab$, $vocab$phrase$vocab$, $vocab$He has been looking for work for a month.$vocab$, $vocab$U bir oydan beri ish qidiradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-058
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$start a career$vocab$, $vocab$karyerani boshlamoq$vocab$, $vocab$phrase$vocab$, $vocab$She started her career as a nurse.$vocab$, $vocab$U hamshiralik bilan karyerasini boshlagan.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-059
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$gain experience$vocab$, $vocab$tajriba yigʻmoq$vocab$, $vocab$phrase$vocab$, $vocab$Internships help students gain experience.$vocab$, $vocab$Amaliyot oʻquvchilarga tajriba yigʻishga yordam beradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-060
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$meet a deadline$vocab$, $vocab$muddatga ulgurmoq$vocab$, $vocab$phrase$vocab$, $vocab$We met the deadline without overtime.$vocab$, $vocab$Biz qoʻshimcha vaqtsiz muddatga ulgurdik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-061
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$attend a meeting$vocab$, $vocab$yigʻilishda qatnashmoq$vocab$, $vocab$phrase$vocab$, $vocab$All managers must attend the meeting.$vocab$, $vocab$Barcha rahbarlar yigʻilishda qatnashishi kerak.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-062
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take notes$vocab$, $vocab$yozib olish (daftar)$vocab$, $vocab$phrase$vocab$, $vocab$Take notes during the lecture.$vocab$, $vocab$Maʼruzada yozib boring.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-063
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make a report$vocab$, $vocab$hisobot tuzmoq$vocab$, $vocab$phrase$vocab$, $vocab$She made a report about sales.$vocab$, $vocab$U savdo boʻyicha hisobot tuzdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-064
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pay taxes$vocab$, $vocab$soliq toʻlamoq$vocab$, $vocab$phrase$vocab$, $vocab$Every business pays taxes.$vocab$, $vocab$Har bir korxona soliq toʻlaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-065
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$open an account$vocab$, $vocab$hisob ochmoq$vocab$, $vocab$phrase$vocab$, $vocab$Open a bank account for your salary.$vocab$, $vocab$Maosh uchun bank hisob oching.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-066
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$save money$vocab$, $vocab$pul tejamoq$vocab$, $vocab$phrase$vocab$, $vocab$Save money for emergencies.$vocab$, $vocab$Favqulodda holatlar uchun pul tejamoq.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-067
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$spend money on$vocab$, $vocab$pul sarflamoq (narsaga)$vocab$, $vocab$phrase$vocab$, $vocab$They spend money on books and tools.$vocab$, $vocab$Ular pulni kitob va asbob-uskunalarga sarflaydi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-068
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$engineer$vocab$, $vocab$muhandis$vocab$, $vocab$noun$vocab$, $vocab$The engineer designed the new bridge.$vocab$, $vocab$Muhandis yangi koʻprik loyihalashtirdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-069
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$lawyer$vocab$, $vocab$yurist / advokat$vocab$, $vocab$noun$vocab$, $vocab$The lawyer reviewed the contract.$vocab$, $vocab$Yurist shartnomani koʻzdan kechirdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-070
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$accountant$vocab$, $vocab$buxgalter$vocab$, $vocab$noun$vocab$, $vocab$The accountant checks all payments.$vocab$, $vocab$Buxgalter barcha toʻlovlarni tekshiradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-071
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$driver$vocab$, $vocab$haydovchi$vocab$, $vocab$noun$vocab$, $vocab$Our driver knows every street in town.$vocab$, $vocab$Haydovchimiz shahardagi har bir koʻchani biladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-072
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$farmer$vocab$, $vocab$dehqon / fermer$vocab$, $vocab$noun$vocab$, $vocab$The farmer grows wheat and vegetables.$vocab$, $vocab$Fermer bugʻdoy va sabzavot yetishtiradi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-073
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$builder$vocab$, $vocab$quruvchi$vocab$, $vocab$noun$vocab$, $vocab$The builders finished the roof.$vocab$, $vocab$Quruvchilar tomni tugatdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-074
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$tailor$vocab$, $vocab$tikuvchi / duradgor$vocab$, $vocab$noun$vocab$, $vocab$The tailor made a suit for the wedding.$vocab$, $vocab$Tikuvchi toʻy uchun kostyum tikdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-075
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$cashier$vocab$, $vocab$kassir$vocab$, $vocab$noun$vocab$, $vocab$The cashier counted the money twice.$vocab$, $vocab$Kassir pulni ikki marta sanadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-076
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$secretary$vocab$, $vocab$kotiba$vocab$, $vocab$noun$vocab$, $vocab$The secretary manages the schedule.$vocab$, $vocab$Kotiba jadvalni boshqaradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-077
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$programmer$vocab$, $vocab$dasturchi$vocab$, $vocab$noun$vocab$, $vocab$The programmer fixed the bug.$vocab$, $vocab$Dasturchi xatoni tuzatdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-078
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$photographer$vocab$, $vocab$fotograf$vocab$, $vocab$noun$vocab$, $vocab$The photographer took beautiful portraits.$vocab$, $vocab$Fotograf chiroyli portretlar oldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-079
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$chef$vocab$, $vocab$oshpaz$vocab$, $vocab$noun$vocab$, $vocab$The chef trained in France.$vocab$, $vocab$Oshpaz Fransiyada malakasini oshirgan.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-080
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$architect$vocab$, $vocab$meʼmor$vocab$, $vocab$noun$vocab$, $vocab$The architect drew the city plans.$vocab$, $vocab$Meʼmor shahar loyihalarini chizdi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-081
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$judge$vocab$, $vocab$sudya$vocab$, $vocab$noun$vocab$, $vocab$The judge listened to both sides.$vocab$, $vocab$Sudya ikkala tomonni tingladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-082
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$electrician$vocab$, $vocab$elektrik (usta)$vocab$, $vocab$noun$vocab$, $vocab$Call the electrician for the broken wire.$vocab$, $vocab$Sindirilgan sim uchun elektrikni chaqiring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-083
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$plumber$vocab$, $vocab$santexnik$vocab$, $vocab$noun$vocab$, $vocab$The plumber fixed the leaking pipe.$vocab$, $vocab$Santexnik oqayotgan trubkani tuzatdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-084
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pilot$vocab$, $vocab$uchuvchi$vocab$, $vocab$noun$vocab$, $vocab$The pilot announced the landing.$vocab$, $vocab$Uchuvchi qoʻnish haqida eʼlon qildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-085
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$salesperson$vocab$, $vocab$savdo xodimi / sotuvchi$vocab$, $vocab$noun$vocab$, $vocab$The salesperson explained every feature.$vocab$, $vocab$Sotuvchi har bir xususiyatni tushuntirdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-086
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$vet (animal doctor)$vocab$, $vocab$vetshinor$vocab$, $vocab$noun$vocab$, $vocab$The vet vaccinated our dog.$vocab$, $vocab$Vetshinor itimizga vaksina qildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-087
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$librarian$vocab$, $vocab$kutubxonachi$vocab$, $vocab$noun$vocab$, $vocab$The librarian helped me find the book.$vocab$, $vocab$Kutubxonachi kitobni topishga yordam berdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-088
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$translator$vocab$, $vocab$tarjimon$vocab$, $vocab$noun$vocab$, $vocab$The translator speaks four languages.$vocab$, $vocab$Tarjimon toʻrt tilda gapiradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-089
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$businessman$vocab$, $vocab$tadbirkor / biznesmen$vocab$, $vocab$noun$vocab$, $vocab$The businessman opened a new branch.$vocab$, $vocab$Tadbirkor yangi filial ochdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-090
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$partner$vocab$, $vocab$sherik$vocab$, $vocab$noun$vocab$, $vocab$Business partners must trust each other.$vocab$, $vocab$Sheriklar bir-biriga ishonishi kerak.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-091
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$client$vocab$, $vocab$mijoz (doimiy)$vocab$, $vocab$noun$vocab$, $vocab$The client signed the contract today.$vocab$, $vocab$Mijoz bugun shartnomani imzoladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-092
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$office hours$vocab$, $vocab$ish vaqti$vocab$, $vocab$phrase$vocab$, $vocab$Office hours are from nine to six.$vocab$, $vocab$Ish vaqti toʻqqizdan oltigacha.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-093
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$business trip$vocab$, $vocab$xizmat safari$vocab$, $vocab$phrase$vocab$, $vocab$My father is on a business trip.$vocab$, $vocab$Otam xizmat safarida.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-094
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make an appointment$vocab$, $vocab$uchrashuvga yozilmoq$vocab$, $vocab$phrase$vocab$, $vocab$Make an appointment with the dentist.$vocab$, $vocab$Stomatologga yoziling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-095
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$work from home$vocab$, $vocab$uydan ishlamoq$vocab$, $vocab$phrase$vocab$, $vocab$Many people work from home now.$vocab$, $vocab$Hozir koʻp odam uydah ishlaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-096
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$on duty$vocab$, $vocab$smenada / navbatda$vocab$, $vocab$phrase$vocab$, $vocab$The doctor is on duty tonight.$vocab$, $vocab$Shifokor bugun tungi smenada.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-097
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$business plan$vocab$, $vocab$biznes reja$vocab$, $vocab$phrase$vocab$, $vocab$A good business plan attracts investors.$vocab$, $vocab$Yaxshi biznes reja investorlarni jalb qiladi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-098
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make a profit$vocab$, $vocab$foyda olish$vocab$, $vocab$phrase$vocab$, $vocab$The shop made a profit in its first year.$vocab$, $vocab$Doʻkon birinchi yilidayoq foyda koʻrdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-099
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$raise prices$vocab$, $vocab$narxlarni oshirmoq$vocab$, $vocab$phrase$vocab$, $vocab$Shops raise prices before holidays.$vocab$, $vocab$Doʻkonlar bayramlar oldidan narxlarni oshiradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-100
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$customer service$vocab$, $vocab$mijozlarga xizmat$vocab$, $vocab$phrase$vocab$, $vocab$Good customer service builds loyalty.$vocab$, $vocab$Yaxshi mijozlarga xizmat sadoqat yaratadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-101
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$team leader$vocab$, $vocab$jamoa rahbari$vocab$, $vocab$phrase$vocab$, $vocab$The team leader assigns the tasks.$vocab$, $vocab$Jamoa rahbari vazifalarni taqsimlaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-102
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make a decision$vocab$, $vocab$qaror qabul qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$The manager made a quick decision.$vocab$, $vocab$Rahbar tez qaror qabul qildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-103
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$work experience$vocab$, $vocab$ish tajribasi$vocab$, $vocab$phrase$vocab$, $vocab$Work experience helps young graduates.$vocab$, $vocab$Ish tajribasi yosh bitiruvchilarga yordam beradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-104
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get promoted$vocab$, $vocab$lavozimi oshirmoq$vocab$, $vocab$phrase$vocab$, $vocab$She got promoted to senior manager.$vocab$, $vocab$U katta menejer lavozimiga koʻtarildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-105
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$lose your job$vocab$, $vocab$ishdan boʻshamoq$vocab$, $vocab$phrase$vocab$, $vocab$He lost his job during the crisis.$vocab$, $vocab$U inqirozda ishdan boʻshatildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-106
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fill out a form$vocab$, $vocab$shaklni toʻldirmoq$vocab$, $vocab$phrase$vocab$, $vocab$Fill out this form and wait for a call.$vocab$, $vocab$Bu shaklni toʻldirib, qoʻngʻiroqni kutib turing.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-107
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$go on strike$vocab$, $vocab$ish tashlashmoq$vocab$, $vocab$phrase$vocab$, $vocab$The workers went on strike for better pay.$vocab$, $vocab$Ishchilar yuqoriroq haq uchun ish tashlashdi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-108
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$apply for a visa$vocab$, $vocab$vizaga ariza topshirmoq$vocab$, $vocab$phrase$vocab$, $vocab$She applied for a student visa.$vocab$, $vocab$U talaba vizasiga ariza topshirdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-109
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$do paperwork$vocab$, $vocab$hujjatlar bilan ishlamoq$vocab$, $vocab$phrase$vocab$, $vocab$Starting a business involves paperwork.$vocab$, $vocab$Biznes boshlash koʻp hujjatlar talab qiladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-110
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make a living$vocab$, $vocab$tirikchilik qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$Farmers make a living from the land.$vocab$, $vocab$Dehqonlar yerdan tirikchilik qiladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-111
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take on (responsibility)$vocab$, $vocab$zimmasiga olmoq$vocab$, $vocab$phrase$vocab$, $vocab$She took on more responsibility this year.$vocab$, $vocab$U bu yili koʻproq masʼuliyat zimmasiga oldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-112
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$work overtime$vocab$, $vocab$qoʻshimcha ishlamoq$vocab$, $vocab$phrase$vocab$, $vocab$We worked overtime to finish the report.$vocab$, $vocab$Hisobotni tugatish uchun qoʻshimcha ishladik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-113
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$be in charge of$vocab$, $vocab$rahbarlik qilmoq / javob boʻlmoq$vocab$, $vocab$phrase$vocab$, $vocab$Who is in charge of this department?$vocab$, $vocab$Bu boʻlimga kim rahbarlik qiladi?$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B11/B11-114
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$suitcase$vocab$, $vocab$chamadon$vocab$, $vocab$noun$vocab$, $vocab$Her suitcase is full of gifts.$vocab$, $vocab$Uning chamadoni sovgʻalarga toʻla.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-007
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$guesthouse$vocab$, $vocab$mehmonxona (uy) / mehmon uyi$vocab$, $vocab$noun$vocab$, $vocab$The guesthouse serves homemade breakfast.$vocab$, $vocab$Mehmon uyida uy nonushtasi beriladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-008
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$flight$vocab$, $vocab$parvoz$vocab$, $vocab$noun$vocab$, $vocab$Our flight was delayed by two hours.$vocab$, $vocab$Parvoyimiz ikki soat kechikdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-009
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$passenger$vocab$, $vocab$yoʻlovchi$vocab$, $vocab$noun$vocab$, $vocab$All passengers must fasten their belts.$vocab$, $vocab$Barcha yoʻlovchilar kamar bogʻlashi kerak.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-010
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$platform$vocab$, $vocab$peron$vocab$, $vocab$noun$vocab$, $vocab$The train leaves from platform three.$vocab$, $vocab$Poyezd uchinchi perondan ketadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-011
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$motorbike$vocab$, $vocab$mototsikl$vocab$, $vocab$noun$vocab$, $vocab$He rides a motorbike to work.$vocab$, $vocab$U ishga mototsiklda boradi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-013
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$taxi (car)$vocab$, $vocab$taksi$vocab$, $vocab$noun$vocab$, $vocab$The taxi driver knew a shortcut.$vocab$, $vocab$Taksi haydovchisi qisqa yoʻlni bilardi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-015
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$ship$vocab$, $vocab$kema$vocab$, $vocab$noun$vocab$, $vocab$The ship sails along the Amu Darya.$vocab$, $vocab$Kema Amudaryo boʻylab suzadi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-016
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$trip$vocab$, $vocab$safar / sayr$vocab$, $vocab$noun$vocab$, $vocab$Our trip to the mountains was amazing.$vocab$, $vocab$Togʻlarga safarimiz ajoyib oʻtdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-018
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$tourist$vocab$, $vocab$sayyoh$vocab$, $vocab$noun$vocab$, $vocab$Tourists love the ancient cities of Uzbekistan.$vocab$, $vocab$Sayyohlar Oʻzbekistonning qadimiy shaharlarini sevadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-019
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$border$vocab$, $vocab$chegara$vocab$, $vocab$noun$vocab$, $vocab$We crossed the border in the morning.$vocab$, $vocab$Biz ertalab chegaradan oʻtdik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-020
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$journey (long)$vocab$, $vocab$uzoq yoʻl$vocab$, $vocab$phrase$vocab$, $vocab$It was a long journey through the desert.$vocab$, $vocab$Bu choʻldan oʻtgan uzoq yoʻl edi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-021
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$round trip$vocab$, $vocab$borish-kelish$vocab$, $vocab$phrase$vocab$, $vocab$A round trip ticket is cheaper.$vocab$, $vocab$Borish-kelish chiptasi arzonroq.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-022
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$single ticket$vocab$, $vocab$bir tomonlama chipta$vocab$, $vocab$phrase$vocab$, $vocab$I bought a single ticket to Termez.$vocab$, $vocab$Termizga bir tomonlama chipta oldim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-023
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$book a room$vocab$, $vocab$xona band qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$Book a room with a mountain view.$vocab$, $vocab$Togʻ manzarali xona band qiling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-024
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take a taxi$vocab$, $vocab$taksi olmoq$vocab$, $vocab$phrase$vocab$, $vocab$Take a taxi — it is faster than the bus.$vocab$, $vocab$Taksi oling — avtobusdan tezroq.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-025
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$miss the flight$vocab$, $vocab$parvozni qoʻldan boy bermoq$vocab$, $vocab$phrase$vocab$, $vocab$Leave early or you will miss the flight.$vocab$, $vocab$Erta chiqing, aks holda parvozni qoldirasiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-026
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$sightseeing$vocab$, $vocab$sayr (shaharni koʻrish)$vocab$, $vocab$phrase$vocab$, $vocab$We went sightseeing in the old town.$vocab$, $vocab$Eski shaharni koʻrgazmali sayr qildik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-027
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$laptop$vocab$, $vocab$noutbuk$vocab$, $vocab$noun$vocab$, $vocab$She takes her laptop to the office.$vocab$, $vocab$U noutbukini ofisga olib boradi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-029
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$keyboard$vocab$, $vocab$klaviatura$vocab$, $vocab$noun$vocab$, $vocab$The keyboard has Russian and English letters.$vocab$, $vocab$Klaviaturada rus va ingliz harflari bor.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-031
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$mouse (computer)$vocab$, $vocab$kompyuter sichqoni$vocab$, $vocab$noun$vocab$, $vocab$This mouse is wireless.$vocab$, $vocab$Bu sichqon simsiz.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-032
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$printer$vocab$, $vocab$printer$vocab$, $vocab$noun$vocab$, $vocab$The printer is out of ink.$vocab$, $vocab$Printerdagi boʻyoq tugagan.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-033
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$file$vocab$, $vocab$fayl$vocab$, $vocab$noun$vocab$, $vocab$Save the file before closing.$vocab$, $vocab$Yopishdan oldin faylni saqlang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-036
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$app (application)$vocab$, $vocab$mobil ilova$vocab$, $vocab$noun$vocab$, $vocab$This app teaches English for free.$vocab$, $vocab$Bu ilova ingliz tilini bepul oʻrgatadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-037
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$charger$vocab$, $vocab$quvvatlagich$vocab$, $vocab$noun$vocab$, $vocab$I forgot my phone charger at home.$vocab$, $vocab$Telefon quvvatlagichim uyda qolib ketdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-039
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$wireless$vocab$, $vocab$simsiz$vocab$, $vocab$adjective$vocab$, $vocab$We installed a wireless printer.$vocab$, $vocab$Simsiz printer oʻrnatdik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-040
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$digital$vocab$, $vocab$raqamli$vocab$, $vocab$adjective$vocab$, $vocab$Digital books are lighter than paper ones.$vocab$, $vocab$Raqamli kitoblar qogʻozdanga qaraganda yengil.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-041
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$device$vocab$, $vocab$qurilma$vocab$, $vocab$noun$vocab$, $vocab$This device measures blood pressure.$vocab$, $vocab$Bu qurilma qon bosimini oʻlchaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-043
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$screen time$vocab$, $vocab$ekran oldida oʻtkazilgan vaqt$vocab$, $vocab$phrase$vocab$, $vocab$Limit your children's screen time.$vocab$, $vocab$Bolalaringizning ekran oldidagi vaqtini cheklang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-044
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$social media$vocab$, $vocab$ijtimoiy tarmoqlar$vocab$, $vocab$noun$vocab$, $vocab$Social media connects people worldwide.$vocab$, $vocab$Ijtimoiy tarmoqlar butun dunyo odamlarini bogʻlaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-045
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$phone call$vocab$, $vocab$telefon qoʻngʻirogʻi$vocab$, $vocab$noun$vocab$, $vocab$Grandpa loves long phone calls.$vocab$, $vocab$Bobom uzoq telefon suhbatlarini yaxshi koʻradi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-047
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$contact$vocab$, $vocab$aloqa / tanish (bogʻlanish)$vocab$, $vocab$noun$vocab$, $vocab$Save my number as an emergency contact.$vocab$, $vocab$Raqamimni favqulodda aloqa sifatida saqlang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-049
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$lake$vocab$, $vocab$koʻl$vocab$, $vocab$noun$vocab$, $vocab$The lake is famous for its fish.$vocab$, $vocab$Koʻl baliqlari bilan mashhur.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-055
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$cloud$vocab$, $vocab$bulut$vocab$, $vocab$noun$vocab$, $vocab$Dark clouds mean rain.$vocab$, $vocab$Qora bulutlar yomgʻirdan xabar beradi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-064
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$horse$vocab$, $vocab$ot$vocab$, $vocab$noun$vocab$, $vocab$He rides a horse in the village.$vocab$, $vocab$U qishloqda ot minib yuradi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-068
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$sheep$vocab$, $vocab$qoʻy$vocab$, $vocab$noun$vocab$, $vocab$The shepherd has fifty sheep.$vocab$, $vocab$Choʻponning ellik qoʻyi bor.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-069
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$camel$vocab$, $vocab$tuya$vocab$, $vocab$noun$vocab$, $vocab$Camels can travel far without water.$vocab$, $vocab$Tuyalar suvsiz uzoq yoʻl bosadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-070
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$desert$vocab$, $vocab$choʻl$vocab$, $vocab$noun$vocab$, $vocab$The desert is cold at night.$vocab$, $vocab$Choʻl kechqurun sovuq boʻladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-072
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$planet$vocab$, $vocab$sayyora$vocab$, $vocab$noun$vocab$, $vocab$Earth is our only home planet.$vocab$, $vocab$Yer — bizning yagona uy sayyoramiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-073
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$earth$vocab$, $vocab$Yer (sayyora) / tuproq$vocab$, $vocab$noun$vocab$, $vocab$The earth is covered with snow in winter.$vocab$, $vocab$Qishda yer qor bilan qoplanadi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-074
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pollution$vocab$, $vocab$ifloslanish$vocab$, $vocab$noun$vocab$, $vocab$Air pollution is a serious problem in big cities.$vocab$, $vocab$Katta shaharlarda havoning ifloslanishi jiddiy muammo.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-075
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$plastic$vocab$, $vocab$plastmassa$vocab$, $vocab$noun$vocab$, $vocab$Plastic waste harms ocean animals.$vocab$, $vocab$Plastik chiqindi okean hayvonlariga zarar yetkazadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-076
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$recycle$vocab$, $vocab$qayta ishlamoq$vocab$, $vocab$verb$vocab$, $vocab$We recycle paper and glass.$vocab$, $vocab$Biz qogʻoz va shishalarni qayta ishlaymiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-077
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$protect the environment$vocab$, $vocab$atrof-muhitni muhofaza qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$Everyone can help protect the environment.$vocab$, $vocab$Har bir odam atrof-muhitni muhofaza qilishga yordam beradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-078
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$save energy$vocab$, $vocab$energiyani tejamoq$vocab$, $vocab$phrase$vocab$, $vocab$Turn off lights to save energy.$vocab$, $vocab$Energiyani tejash uchun chiroqlarni oʻchiring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-079
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$climate$vocab$, $vocab$iqlim$vocab$, $vocab$noun$vocab$, $vocab$The climate is getting warmer.$vocab$, $vocab$Iqlim iliqshmoqda.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-080
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$global warming$vocab$, $vocab$global isish$vocab$, $vocab$phrase$vocab$, $vocab$Global warming affects farmers everywhere.$vocab$, $vocab$Global isish hamma yerda dehqonlarga taʼsir qiladi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-081
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$solar energy$vocab$, $vocab$quyosh energiyasi$vocab$, $vocab$phrase$vocab$, $vocab$Solar energy is popular in sunny regions.$vocab$, $vocab$Quyosh energiyasi quyoshli hududlarda mashhur.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-082
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$degree (temperature)$vocab$, $vocab$daraja (harorat)$vocab$, $vocab$noun$vocab$, $vocab$It is thirty degrees today.$vocab$, $vocab$Bugun oʻttiz daraja issiq.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-083
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$forecast$vocab$, $vocab$ob-havo maʼlumoti / prognoz$vocab$, $vocab$noun$vocab$, $vocab$The forecast says rain tomorrow.$vocab$, $vocab$Prognozga koʻra ertaga yomgʻir boʻladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-084
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$temperature$vocab$, $vocab$harorat$vocab$, $vocab$noun$vocab$, $vocab$The nurse measured my temperature.$vocab$, $vocab$Hamshira haroratimni oʻlchadi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-085
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$spring$vocab$, $vocab$bahor$vocab$, $vocab$noun$vocab$, $vocab$Spring is the season of Navruz.$vocab$, $vocab$Bahor — Navroʻz mavsumi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-086
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$summer$vocab$, $vocab$yoz$vocab$, $vocab$noun$vocab$, $vocab$Summer holidays start in June.$vocab$, $vocab$Yozgi taʼtil iyunda boshlanadi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-087
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$autumn$vocab$, $vocab$kuz$vocab$, $vocab$noun$vocab$, $vocab$Autumn is the harvest season.$vocab$, $vocab$Kuz — hosil yigʻish mavsumi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-088
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$winter$vocab$, $vocab$qish$vocab$, $vocab$noun$vocab$, $vocab$Winter in Uzbekistan is cold but sunny.$vocab$, $vocab$Oʻzbekistonda qish sovuq, lekin quyoshli.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-089
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$sunny$vocab$, $vocab$quyoshli$vocab$, $vocab$adjective$vocab$, $vocab$It is sunny and warm today.$vocab$, $vocab$Bugun quyoshli va iliq.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-090
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$cloudy$vocab$, $vocab$bulutli$vocab$, $vocab$adjective$vocab$, $vocab$Tomorrow will be cloudy and cool.$vocab$, $vocab$Ertaga bulutli va salqin boʻladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-091
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$rainy$vocab$, $vocab$yomgʻirli$vocab$, $vocab$adjective$vocab$, $vocab$April is a rainy month in Tashkent.$vocab$, $vocab$Aprel Toshkentda yomgʻirli oy.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-092
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$snowy$vocab$, $vocab$qorli$vocab$, $vocab$adjective$vocab$, $vocab$The mountain village is snowy in January.$vocab$, $vocab$Togʻ qishlogʻi yanvarda qorli boʻladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-093
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$windy$vocab$, $vocab$shamolli$vocab$, $vocab$adjective$vocab$, $vocab$It is too windy to play outside.$vocab$, $vocab$Tashqarida oʻynashga juda shamolli.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-094
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$foggy$vocab$, $vocab$tumanli$vocab$, $vocab$adjective$vocab$, $vocab$The road was foggy in the morning.$vocab$, $vocab$Yoʻl ertalab tumanli edi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-095
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$freezing$vocab$, $vocab$muzqaymoq darajada sovuq$vocab$, $vocab$adjective$vocab$, $vocab$It is freezing outside today.$vocab$, $vocab$Bugun tashqarida qotib qoladigan sovuq.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-096
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$mild$vocab$, $vocab$salqin / yumshoq (ob-havo)$vocab$, $vocab$adjective$vocab$, $vocab$We had a mild winter this year.$vocab$, $vocab$Bu qish yumshoq oʻtdi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-097
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$check the weather$vocab$, $vocab$ob-havoni tekshirmoq$vocab$, $vocab$phrase$vocab$, $vocab$Check the weather before a picnic.$vocab$, $vocab$Piknikdan oldin ob-havoni tekshirib qoʻying.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-098
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get wet$vocab$, $vocab$hoʻl boʻlmoq$vocab$, $vocab$phrase$vocab$, $vocab$Take an umbrella or you will get wet.$vocab$, $vocab$Chaqiriq oling, aks holda hoʻl boʻlasiz.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-099
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$heavy rain$vocab$, $vocab$kuchli yomgʻir$vocab$, $vocab$phrase$vocab$, $vocab$Heavy rain stopped the football match.$vocab$, $vocab$Kuchli yomgʻir futbol oʻyinini toʻxtatdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-100
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$clear sky$vocab$, $vocab$och osmon$vocab$, $vocab$phrase$vocab$, $vocab$We saw stars in the clear sky.$vocab$, $vocab$Och osmonda yulduzlarni koʻrdik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-101
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$natural$vocab$, $vocab$tabiiy$vocab$, $vocab$adjective$vocab$, $vocab$Honey is a natural product.$vocab$, $vocab$Asal tabiiy mahsulot.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-102
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$electric$vocab$, $vocab$elektr$vocab$, $vocab$adjective$vocab$, $vocab$My father bought an electric car.$vocab$, $vocab$Otam elektr avtomobil sotib oldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-103
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$smart (phone/device)$vocab$, $vocab$aqlli (qurilma)$vocab$, $vocab$adjective$vocab$, $vocab$Smart devices make life easier.$vocab$, $vocab$Aqlli qurilmalar hayotni osonlashtiradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-104
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$battery life$vocab$, $vocab$batareya quvvati (umri)$vocab$, $vocab$phrase$vocab$, $vocab$This phone has a long battery life.$vocab$, $vocab$Bu telefonning batareyasi uzoq yetadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-105
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$text message$vocab$, $vocab$SMS xabar$vocab$, $vocab$phrase$vocab$, $vocab$Send me a text message when you arrive.$vocab$, $vocab$Kelganda menga SMS yuboring.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-106
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$video call$vocab$, $vocab$video qoʻngʻiroq$vocab$, $vocab$phrase$vocab$, $vocab$We had a video call with grandma.$vocab$, $vocab$Bobom bilan video qoʻngʻiroq qildik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-107
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$email address$vocab$, $vocab$elektron pochta manzili$vocab$, $vocab$phrase$vocab$, $vocab$Write your email address here.$vocab$, $vocab$Bu yerga elektron pochtangizni yozing.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-108
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$search engine$vocab$, $vocab$qidiruv tizimi$vocab$, $vocab$phrase$vocab$, $vocab$Search engines find information in seconds.$vocab$, $vocab$Qidiruv tizimlari maʼlumotni soniyalarda topadi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-109
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$upload$vocab$, $vocab$yuklamoq (tarmoqqa)$vocab$, $vocab$verb$vocab$, $vocab$Upload the photos to the cloud.$vocab$, $vocab$Suratlarni bulutli xotiraga yuklang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-111
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$click$vocab$, $vocab$bosmoq (sichqoncha)$vocab$, $vocab$verb$vocab$, $vocab$Click the link to open the page.$vocab$, $vocab$Sahifani ochish uchun havolani bosing.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-112
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$charge$vocab$, $vocab$quvvatlamoq$vocab$, $vocab$verb$vocab$, $vocab$Charge your phone before the trip.$vocab$, $vocab$Sayohatdan oldin telefonni quvvatlang.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-113
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$install$vocab$, $vocab$oʻrnatmoq$vocab$, $vocab$verb$vocab$, $vocab$Install the app from the official store.$vocab$, $vocab$Ilovani rasmiy doʻkondan oʻrnating.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-114
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$update$vocab$, $vocab$yangilamoq$vocab$, $vocab$verb$vocab$, $vocab$Update your apps once a month.$vocab$, $vocab$Ilovalaringizni oyda bir marta yangilang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-115
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$share (online)$vocab$, $vocab$tarqatmoq (tarmoqda)$vocab$, $vocab$verb$vocab$, $vocab$Share the video with your friends.$vocab$, $vocab$Videoni doʻstlaringiz bilan boʻlishing.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-116
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$post (online)$vocab$, $vocab$joylashtirmoq (post)$vocab$, $vocab$verb$vocab$, $vocab$She posted the photos on Instagram.$vocab$, $vocab$U suratlarni Instagramga joyladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-117
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$follow (account)$vocab$, $vocab$obuna boʻlmoq$vocab$, $vocab$verb$vocab$, $vocab$Follow the academy page for updates.$vocab$, $vocab$Yangilanishlar uchun akademiya sahifasiga obuna boʻling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-118
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$block (user)$vocab$, $vocab$bloklamoq$vocab$, $vocab$verb$vocab$, $vocab$Block users who send rude messages.$vocab$, $vocab$Qoʻpol xabar yuborayotganlarni bloklang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-119
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$camping$vocab$, $vocab$chodir da sayohat$vocab$, $vocab$noun$vocab$, $vocab$Camping in the mountains is popular here.$vocab$, $vocab$Togʻlarda chodir bilan sayohat mashhur.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-120
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hiking$vocab$, $vocab$poyezdli yurish / piyoda sayr$vocab$, $vocab$noun$vocab$, $vocab$We went hiking in the Chimgan hills.$vocab$, $vocab$Biz Chimgan tepaliklarida piyoda sayr qildik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-121
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$picnic$vocab$, $vocab$piknik$vocab$, $vocab$noun$vocab$, $vocab$We had a picnic by the river.$vocab$, $vocab$Daryo boʻyida piknik qildik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B12/B12-122
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$can (ability)$vocab$, $vocab$xila (qobiliyat)$vocab$, $vocab$modal verb$vocab$, $vocab$She can speak three languages.$vocab$, $vocab$U uch tilda gapira oladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-001
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$can (permission)$vocab$, $vocab$ruxsat (mumkinmi)$vocab$, $vocab$modal verb$vocab$, $vocab$Can I go out, teacher?$vocab$, $vocab$Oʻqituvchi, chiqishim mumkinmi?$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-002
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$could (polite)$vocab$, $vocab$iltimos (muloyim soʻrov)$vocab$, $vocab$modal verb$vocab$, $vocab$Could you pass the salt, please?$vocab$, $vocab$Iltimos, tuzni uzatasizmi?$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-003
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$could (past ability)$vocab$, $vocab$olardi (oʻtmishda)$vocab$, $vocab$modal verb$vocab$, $vocab$When I was five, I could already read.$vocab$, $vocab$Besh yoshimdayoq oʻqiy olardim.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-004
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$may (possibility)$vocab$, $vocab$-ishi mumkin$vocab$, $vocab$modal verb$vocab$, $vocab$It may snow in the mountains tonight.$vocab$, $vocab$Togʻlarda kechqurun qor yogʻishi mumkin.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-005
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$might (possibility)$vocab$, $vocab$-ishi ehtimol$vocab$, $vocab$modal verb$vocab$, $vocab$We might miss the train if we walk slowly.$vocab$, $vocab$Sekin yursak, poyezdni qoldirishimiz mumkin.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-006
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$must (obligation)$vocab$, $vocab$-ishi shart / zarur$vocab$, $vocab$modal verb$vocab$, $vocab$You must take the medicine on time.$vocab$, $vocab$Dorini oʻz vaqtida ichishingiz shart.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-007
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$must not$vocab$, $vocab$-ish mumkin emas / taqiqlangan$vocab$, $vocab$modal verb$vocab$, $vocab$You must not use phones during the test.$vocab$, $vocab$Sinov paytida telefondan foydalanish mumkin emas.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-008
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$should (advice)$vocab$, $vocab$-ishi kerak (maslahat)$vocab$, $vocab$modal verb$vocab$, $vocab$You should drink more water in summer.$vocab$, $vocab$Yozda koʻproq suv ichishingiz kerak.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-009
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$should not$vocab$, $vocab$-maslik kerak$vocab$, $vocab$modal verb$vocab$, $vocab$You should not eat before swimming.$vocab$, $vocab$Suzishdan oldin yemaslik kerak.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-010
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$have to (necessity)$vocab$, $vocab$-ishi zarur (majburiy)$vocab$, $vocab$modal verb$vocab$, $vocab$I have to finish the report today.$vocab$, $vocab$Hisobotni bugun tugatishim zarur.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-011
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$need to$vocab$, $vocab$-ishi lozim$vocab$, $vocab$modal verb$vocab$, $vocab$You need to book tickets in advance.$vocab$, $vocab$Chiptalarni oldindan olishingiz lozim.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-012
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$would (polite request)$vocab$, $vocab$iltimos (soʻrov shakli)$vocab$, $vocab$modal verb$vocab$, $vocab$Would you mind helping me for a minute?$vocab$, $vocab$Bir daqiqaga yordam bera olasizmi?$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-013
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$would like$vocab$, $vocab$xohlayman (muloyim)$vocab$, $vocab$modal verb$vocab$, $vocab$I would like a cup of green tea, please.$vocab$, $vocab$Iltimos, bir choy xohlayman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-014
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$shall (suggestion)$vocab$, $vocab$-mizmi (taklif)$vocab$, $vocab$modal verb$vocab$, $vocab$Shall we go for a walk?$vocab$, $vocab$Sayrga chiqamizmi?$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-015
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$ought to$vocab$, $vocab$-ishi kerak edi (burch)$vocab$, $vocab$modal verb$vocab$, $vocab$You ought to respect your elders.$vocab$, $vocab$Kattalarni hurmat qilishingiz kerak.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-016
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make friends$vocab$, $vocab$doʻstlashmoq$vocab$, $vocab$phrase$vocab$, $vocab$It is easy to make friends at school.$vocab$, $vocab$Maktabda doʻstlashish oson.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-017
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make a mistake$vocab$, $vocab$xato qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$Everyone makes mistakes sometimes.$vocab$, $vocab$Har kim vaqti-vaqti bilan xato qiladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-018
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make progress$vocab$, $vocab$taraqqiyot qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$You are making great progress!$vocab$, $vocab$Siz katta taraqqiyot qilyapsiz!$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-019
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make an effort$vocab$, $vocab$harakat qilmoq (jiddiy)$vocab$, $vocab$phrase$vocab$, $vocab$Make an effort and finish on time.$vocab$, $vocab$Jiddiy harakat qilib oʻz vaqtida tugat.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-020
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make fun of$vocab$, $vocab$masxara qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$Nobody should make fun of others.$vocab$, $vocab$Hech kim boshqalarni masxara qilmasligi kerak.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-021
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make sense$vocab$, $vocab$maʼno beradi / toʻgʻri$vocab$, $vocab$phrase$vocab$, $vocab$Your plan makes sense.$vocab$, $vocab$Rejangiz toʻgʻri maʼno beradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-022
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take a photo$vocab$, $vocab$suratga olmoq$vocab$, $vocab$phrase$vocab$, $vocab$May I take a photo of the view?$vocab$, $vocab$Manzarani suratga olsam boʻladimi?$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-023
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take a break$vocab$, $vocab$tanaffus olish$vocab$, $vocab$phrase$vocab$, $vocab$Let's take a short break.$vocab$, $vocab$Qisqa tanaffus qilamiz.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-024
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take part in$vocab$, $vocab$qatnashmoq$vocab$, $vocab$phrase$vocab$, $vocab$All students take part in Navruz games.$vocab$, $vocab$Barcha oʻquvchilar Navroʻz oʻyinlarida qatnashadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-025
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take place$vocab$, $vocab$boʻlib oʻtmoq$vocab$, $vocab$phrase$vocab$, $vocab$The concert takes place on Friday.$vocab$, $vocab$Konsert juma kuni boʻlib oʻtadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-026
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take care$vocab$, $vocab$ehtiyot boʻling$vocab$, $vocab$phrase$vocab$, $vocab$Take care on your way home.$vocab$, $vocab$Uyga yoʻlda ehtiyot boʻling.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-027
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$take it easy$vocab$, $vocab$boʻshashmoq / oson qabul qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$Take it easy — one test is not the end.$vocab$, $vocab$Boʻshashing — bitta imtihon oxiri emas.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-028
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pay attention$vocab$, $vocab$eʼtibor bermoq$vocab$, $vocab$phrase$vocab$, $vocab$Pay attention to the teacher's words.$vocab$, $vocab$Oʻqituvchi soʻzlariga eʼtibor bering.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-029
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pay a visit$vocab$, $vocab$tashrif buyurmoq$vocab$, $vocab$phrase$vocab$, $vocab$We paid a visit to our old teacher.$vocab$, $vocab$Eski oʻqituvchimizga tashrif buyurdik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-030
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$do your best$vocab$, $vocab$eng yaxshini qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$Do your best on the exam.$vocab$, $vocab$Imtihonda eng yaxshini qiling.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-031
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$do homework$vocab$, $vocab$uy vazifasini bajarish$vocab$, $vocab$phrase$vocab$, $vocab$I do my homework after dinner.$vocab$, $vocab$Kechki ovqatdan keyin uy vazifasini bajaraman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-032
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$do the shopping$vocab$, $vocab$xarid qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$Mom does the shopping on Saturdays.$vocab$, $vocab$Onam shanbalarda xarid qiladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-033
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$do sports$vocab$, $vocab$sport bilan shugʻullanmoq$vocab$, $vocab$phrase$vocab$, $vocab$Do sports to stay healthy.$vocab$, $vocab$Sogʻlom boʻlish uchun sport bilan shugʻullaning.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-034
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get better (at)$vocab$, $vocab$mahorat oshirmoq$vocab$, $vocab$phrase$vocab$, $vocab$She is getting better at English.$vocab$, $vocab$U ingliz tilida yaxshilanyapti.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-035
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get angry$vocab$, $vocab$jahli chiqmoq$vocab$, $vocab$phrase$vocab$, $vocab$He gets angry when people are late.$vocab$, $vocab$Odamlar kechikkanda uning jahli chiqadi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-036
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get in touch$vocab$, $vocab$aloqaga chiqmoq$vocab$, $vocab$phrase$vocab$, $vocab$Get in touch when you arrive.$vocab$, $vocab$Kelganingizda aloqaga chiqing.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-037
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get used to$vocab$, $vocab$koʻnikma hosil qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$I got used to waking up early.$vocab$, $vocab$Ertaga turishga koʻnikib oldim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-038
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$have fun$vocab$, $vocab$koʻngil ochmoq$vocab$, $vocab$phrase$vocab$, $vocab$Have fun at the party!$vocab$, $vocab$Bazmda yaxshi dam oling!$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-039
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$have a good time$vocab$, $vocab$yaxshi vaqt oʻtkazmoq$vocab$, $vocab$phrase$vocab$, $vocab$We had a good time at the lake.$vocab$, $vocab$Koʻl boʻyida yaxshi vaqt oʻtkazdik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-040
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$have a rest$vocab$, $vocab$dam olish$vocab$, $vocab$phrase$vocab$, $vocab$Have a rest after lunch.$vocab$, $vocab$Tushlikdan keyin dam oling.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-041
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$have a look$vocab$, $vocab$koʻrib chiqmoq$vocab$, $vocab$phrase$vocab$, $vocab$Have a look at this new model.$vocab$, $vocab$Yangi modelga koʻz tashlang.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-042
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$have in common$vocab$, $vocab$umumiy tomoni bor$vocab$, $vocab$phrase$vocab$, $vocab$We have a lot in common.$vocab$, $vocab$Bizda koʻp umumiy tomonlar bor.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-043
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$as soon as possible$vocab$, $vocab$imkon boricha tez$vocab$, $vocab$phrase$vocab$, $vocab$Send the documents as soon as possible.$vocab$, $vocab$Hujjatlarni imkon boricha tez yuboring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-044
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$in my opinion$vocab$, $vocab$menimcha$vocab$, $vocab$phrase$vocab$, $vocab$In my opinion, this is the best choice.$vocab$, $vocab$Menimcha, bu eng yaxshi tanlov.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-045
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$by the way$vocab$, $vocab$aytib oʻtish joiki$vocab$, $vocab$phrase$vocab$, $vocab$By the way, how is your family?$vocab$, $vocab$Aytib oʻtish joiki, oilangiz qalay?$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-046
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$for example$vocab$, $vocab$masalan$vocab$, $vocab$phrase$vocab$, $vocab$Learn words in phrases, for example: hot tea.$vocab$, $vocab$Soʻzlarni iboralarda oʻrganing, masalan: issiq choy.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-047
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$for free$vocab$, $vocab$bepul$vocab$, $vocab$phrase$vocab$, $vocab$The app teaches English for free.$vocab$, $vocab$Ilova ingliz tilini bepul oʻrgatadi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-048
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$in advance$vocab$, $vocab$oldindan$vocab$, $vocab$phrase$vocab$, $vocab$Book tickets in advance in summer.$vocab$, $vocab$Yozda chiptalarni oldindan oling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-049
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$in the end$vocab$, $vocab$oxir-oqibatda$vocab$, $vocab$phrase$vocab$, $vocab$In the end, everything worked out.$vocab$, $vocab$Oxir-oqibatda hammasi joyiga keldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-050
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$at the moment$vocab$, $vocab$hozirda$vocab$, $vocab$phrase$vocab$, $vocab$She is busy at the moment.$vocab$, $vocab$U hozirda band.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-051
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$once a week$vocab$, $vocab$haftada bir marta$vocab$, $vocab$phrase$vocab$, $vocab$I go swimming once a week.$vocab$, $vocab$Haftada bir marta suzishga boraman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-052
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$the day after tomorrow$vocab$, $vocab$indin$vocab$, $vocab$phrase$vocab$, $vocab$The exam is the day after tomorrow.$vocab$, $vocab$Imtihon indin boʻladi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-053
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$the day before yesterday$vocab$, $vocab$birinchi$vocab$, $vocab$phrase$vocab$, $vocab$We returned the day before yesterday.$vocab$, $vocab$Biz birinchi qaytib keldik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-054
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$from time to time$vocab$, $vocab$vaqti-vaqti bilan$vocab$, $vocab$phrase$vocab$, $vocab$From time to time we visit the countryside.$vocab$, $vocab$Vaqti-vaqti bilan qishloqqa borib turamiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-055
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$right now$vocab$, $vocab$hozir / ayni damda$vocab$, $vocab$phrase$vocab$, $vocab$I am busy right now, call me later.$vocab$, $vocab$Hozir bandman, keyinroq qoʻngʻiroq qiling.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-056
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$so far$vocab$, $vocab$shu paytgacha$vocab$, $vocab$phrase$vocab$, $vocab$So far, I have learned three hundred words.$vocab$, $vocab$Shu paytgacha uch yuz soʻz oʻrgandim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-057
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$at first$vocab$, $vocab$avvaliga$vocab$, $vocab$phrase$vocab$, $vocab$At first, English seemed hard.$vocab$, $vocab$Avvaliga ingliz tili qiyin tuyulardi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-058
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$long time no see$vocab$, $vocab$koʻp yillar boʻldi (koʻrishmagani)$vocab$, $vocab$phrase$vocab$, $vocab$Long time no see! How are you?$vocab$, $vocab$Koʻrishmagani koʻp boʻlibdi! Qalaysiz?$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-059
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$as a matter of fact$vocab$, $vocab$aslida / rostini aytsam$vocab$, $vocab$phrase$vocab$, $vocab$As a matter of fact, I finished early.$vocab$, $vocab$Rostini aytsam, erta tugatdim.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-060
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$keep in touch$vocab$, $vocab$aloqada boʻlish$vocab$, $vocab$phrase$vocab$, $vocab$Let's keep in touch after graduation.$vocab$, $vocab$Bitirgach ham aloqada boʻlamiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-061
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$it depends$vocab$, $vocab$holatga bogʻliq$vocab$, $vocab$phrase$vocab$, $vocab$It depends on the weather.$vocab$, $vocab$Holat ob-havoga bogʻliq.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-062
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$no problem$vocab$, $vocab$muammo emas / arzimaydi$vocab$, $vocab$phrase$vocab$, $vocab$No problem, I can wait.$vocab$, $vocab$Muammo emas, kutib turaman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-063
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$what's up$vocab$, $vocab$nima yangiliklar$vocab$, $vocab$phrase$vocab$, $vocab$What's up? You look happy.$vocab$, $vocab$Nima yangiliklar? Xursand koʻrinasiz.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-064
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$good luck$vocab$, $vocab$omad tilayman$vocab$, $vocab$phrase$vocab$, $vocab$Good luck on your exam!$vocab$, $vocab$Imtihoningizga omad!$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-065
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$well done$vocab$, $vocab$juda yaxshi / barakalla$vocab$, $vocab$phrase$vocab$, $vocab$Well done — your English is improving.$vocab$, $vocab$Barakalla — ingliz tilingiz yaxshilanmoqda.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-066
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$never mind$vocab$, $vocab$mayli / ahamiyatsiz$vocab$, $vocab$phrase$vocab$, $vocab$Never mind, I will do it myself.$vocab$, $vocab$Mayli, oʻzim qilaman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-067
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$conversation (deep)$vocab$, $vocab$chuqur suhbat$vocab$, $vocab$phrase$vocab$, $vocab$We had a deep conversation about life.$vocab$, $vocab$Hayot haqida chuqur suhbat qildik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-068
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$phone number$vocab$, $vocab$telefon raqami$vocab$, $vocab$phrase$vocab$, $vocab$Can I have your phone number?$vocab$, $vocab$Telefon raqamingizni olishim mumkinmi?$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-069
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$message (verb)$vocab$, $vocab$xabar yubormoq$vocab$, $vocab$verb$vocab$, $vocab$Message me when you are free.$vocab$, $vocab$Boʻsh boʻlganda xabar yuboring.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-070
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$greet$vocab$, $vocab$salomlashmoq$vocab$, $vocab$verb$vocab$, $vocab$Uzbeks greet guests warmly.$vocab$, $vocab$Oʻzbeklar mehmonni iliq kutib oladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-071
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$chat$vocab$, $vocab$oʻlib-choʻlib gaplashmoq$vocab$, $vocab$verb$vocab$, $vocab$We chatted over tea.$vocab$, $vocab$Choymizni ichib oʻtirib suhbat qildik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-072
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$announce$vocab$, $vocab$eʼlon qilmoq$vocab$, $vocab$verb$vocab$, $vocab$The principal announced the results.$vocab$, $vocab$Direktor natijalarni eʼlon qildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-073
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$express$vocab$, $vocab$ifodalamoq$vocab$, $vocab$verb$vocab$, $vocab$Express your ideas clearly.$vocab$, $vocab$Fikrlaringizni aniq ifodalang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-074
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$suggest$vocab$, $vocab$taklif qilmoq$vocab$, $vocab$verb$vocab$, $vocab$I suggest starting early.$vocab$, $vocab$Erta boshlashni taklif qilaman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-075
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$deny$vocab$, $vocab$inkor etmoq$vocab$, $vocab$verb$vocab$, $vocab$He denied taking the money.$vocab$, $vocab$U pul olganini inkor etdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-076
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$compliment$vocab$, $vocab$maqtamoq$vocab$, $vocab$verb$vocab$, $vocab$She complimented my English.$vocab$, $vocab$U mening ingliz tilimni maqtadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-077
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$message (noun, long)$vocab$, $vocab$maktub / xabar (uzunroq)$vocab$, $vocab$noun$vocab$, $vocab$I received a long message from my teacher.$vocab$, $vocab$Oʻqituvchimdan uzun xabar keldi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-078
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$greeting$vocab$, $vocab$salomlashish$vocab$, $vocab$noun$vocab$, $vocab$Assalomu alaykum is a warm Uzbek greeting.$vocab$, $vocab$Assalomu alaykum — iliq oʻzbek salomlashuvi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-079
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$voice message$vocab$, $vocab$ovozli xabar$vocab$, $vocab$noun$vocab$, $vocab$She sent a voice message instead of typing.$vocab$, $vocab$U yozish oʻrniga ovozli xabar yubordi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-080
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$notification$vocab$, $vocab$bildirishnoma$vocab$, $vocab$noun$vocab$, $vocab$Turn off notifications at night.$vocab$, $vocab$Kechqurun bildirishnomalarni oʻchiring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-081
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$contact list$vocab$, $vocab$aloqalar roʻyxati$vocab$, $vocab$phrase$vocab$, $vocab$My contact list has over two hundred people.$vocab$, $vocab$Aloqalar roʻyxatimda ikki yuzdan ortiq odam bor.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-082
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$in person$vocab$, $vocab$shaxsan / yuzma-yuz$vocab$, $vocab$phrase$vocab$, $vocab$It is better to talk in person.$vocab$, $vocab$Yuzma-yuz gapirish yaxshiroq.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-083
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$body language$vocab$, $vocab$tana tili$vocab$, $vocab$phrase$vocab$, $vocab$Body language shows true feelings.$vocab$, $vocab$Tana tili chin his-tuygʻularni koʻrsatadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-084
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$small talk$vocab$, $vocab$erkin suhbat (majburiy emas)$vocab$, $vocab$phrase$vocab$, $vocab$Small talk about weather is common in Britain.$vocab$, $vocab$Britaniyada ob-havo haqida erkin suhbat odatiy.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-085
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$get a message$vocab$, $vocab$xabar olish$vocab$, $vocab$phrase$vocab$, $vocab$I got your message last night.$vocab$, $vocab$Xabaringizni kecha oqshom oldim.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-086
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$make a call$vocab$, $vocab$qoʻngʻiroq qilmoq$vocab$, $vocab$phrase$vocab$, $vocab$I need to make a quick call.$vocab$, $vocab$Tez qoʻngʻiroq qilishim kerak.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-087
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hang out (online)$vocab$, $vocab$tarmoqda oʻtirmoq$vocab$, $vocab$phrase$vocab$, $vocab$Young people hang out online nowadays.$vocab$, $vocab$Hozirgi yoshlar tarmoqda koʻp oʻtiradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-088
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$go viral$vocab$, $vocab$tarmoqda tarqalib ketmoq$vocab$, $vocab$phrase$vocab$, $vocab$The video went viral in one day.$vocab$, $vocab$Video bir kunda tarqalib ketdi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-089
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$give feedback$vocab$, $vocab$fikr-mulohaza bildirmoq$vocab$, $vocab$phrase$vocab$, $vocab$The teacher gave helpful feedback.$vocab$, $vocab$Oʻqituvchi foydali fikr-mulohaza bildirdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-090
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$spread the word$vocab$, $vocab$ogʻizdan-ogʻizga yoyish$vocab$, $vocab$phrase$vocab$, $vocab$Please spread the word about the course.$vocab$, $vocab$Kurs haqida boshqalarga ham ayting.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-091
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$keep a secret$vocab$, $vocab$sir saqlamoq$vocab$, $vocab$phrase$vocab$, $vocab$True friends keep secrets.$vocab$, $vocab$Chin doʻstlar sirni saqlaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-092
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$tell the truth$vocab$, $vocab$rostini aytmoq$vocab$, $vocab$phrase$vocab$, $vocab$Always tell the truth, even when it is hard.$vocab$, $vocab$Qiyin boʻlsa-da doim rostini ayt.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-093
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$tell a lie$vocab$, $vocab$yolgʻon gapirmoq$vocab$, $vocab$phrase$vocab$, $vocab$Never tell a lie to your parents.$vocab$, $vocab$Ota-onangizga hech qachon yolgʻon gapirma.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-094
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$say sorry$vocab$, $vocab$uzr soʻrash$vocab$, $vocab$phrase$vocab$, $vocab$Say sorry when you are wrong.$vocab$, $vocab$Xato qilsangiz uzr soʻrang.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-095
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$ask a question$vocab$, $vocab$savol bermoq$vocab$, $vocab$phrase$vocab$, $vocab$Ask a question if something is unclear.$vocab$, $vocab$Nomaʼlum joy boʻlsa savol bering.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-096
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$change the subject$vocab$, $vocab$mavzuni oʻzgartirmoq$vocab$, $vocab$phrase$vocab$, $vocab$He changed the subject quickly.$vocab$, $vocab$U mavzuni tez oʻzgartirdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B13/B13-097
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$alarm$vocab$, $vocab$budilnik / signalizatsiya$vocab$, $vocab$noun$vocab$, $vocab$The alarm rings at six every morning.$vocab$, $vocab$Budilnik har ertalab soat oltida jiringlaydi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-001
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$appointment$vocab$, $vocab$yoziluv / uchrashuv vaqti$vocab$, $vocab$noun$vocab$, $vocab$I have a dentist appointment at four.$vocab$, $vocab$Soat toʻrtta stomatologga yoziluvim bor.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-002
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$bookshelf$vocab$, $vocab$kitob javoni$vocab$, $vocab$noun$vocab$, $vocab$Put the dictionary on the bookshelf.$vocab$, $vocab$Lugʻatni kitob javoniga qoʻying.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-003
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$broom$vocab$, $vocab$supurgi$vocab$, $vocab$noun$vocab$, $vocab$Sweep the yard with the broom.$vocab$, $vocab$Hovlini supurgi bilan sur.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-004
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$bucket$vocab$, $vocab$chodir (suv uchun idish)$vocab$, $vocab$noun$vocab$, $vocab$Bring a bucket of clean water.$vocab$, $vocab$Bir chodir toza suv olib keling.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-005
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$candle$vocab$, $vocab$sham$vocab$, $vocab$noun$vocab$, $vocab$We lit candles when the power went out.$vocab$, $vocab$Tok oʻchganda shamlarni yoqdim.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-006
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$chalk$vocab$, $vocab$boʻr$vocab$, $vocab$noun$vocab$, $vocab$The teacher writes with chalk.$vocab$, $vocab$Oʻqituvchi boʻr bilan yozadi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-007
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$clock (wall)$vocab$, $vocab$devor soati$vocab$, $vocab$noun$vocab$, $vocab$The wall clock stopped last night.$vocab$, $vocab$Devor soati kechqurun toʻxtab qoldi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-008
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$cupboard$vocab$, $vocab$javon (idish javoni)$vocab$, $vocab$noun$vocab$, $vocab$The plates are in the kitchen cupboard.$vocab$, $vocab$Tovoqlar oshxona javonida.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-009
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$cushion$vocab$, $vocab$yostiqcha$vocab$, $vocab$noun$vocab$, $vocab$The sofa has red cushions.$vocab$, $vocab$Divanda qizil yostiqchalar bor.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-010
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$drawer$vocab$, $vocab$tortma$vocab$, $vocab$noun$vocab$, $vocab$The keys are in the top drawer.$vocab$, $vocab$Kalitlar yuqori tortmada.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-011
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$dustbin$vocab$, $vocab$axlat idishi$vocab$, $vocab$noun$vocab$, $vocab$Throw the paper in the dustbin.$vocab$, $vocab$Qogʻozni axlat idishiga tashlang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-012
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$envelope$vocab$, $vocab$konvert$vocab$, $vocab$noun$vocab$, $vocab$She sealed the envelope carefully.$vocab$, $vocab$U konvertni ehtiyotkorlik bilan yopdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-013
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$eraser$vocab$, $vocab$qatirgʻich$vocab$, $vocab$noun$vocab$, $vocab$May I borrow your eraser?$vocab$, $vocab$Qatirgʻichingizni olamanmi?$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-014
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$garage$vocab$, $vocab$garaj$vocab$, $vocab$noun$vocab$, $vocab$The car sleeps in the garage.$vocab$, $vocab$Mashina garajda turadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-015
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$gloves$vocab$, $vocab$qoʻlqop$vocab$, $vocab$noun$vocab$, $vocab$Wear gloves — it is freezing outside.$vocab$, $vocab$Qoʻlqop kiying — tashqarida qotib qoladigan sovuq.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-017
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hammer$vocab$, $vocab$bolgʻa$vocab$, $vocab$noun$vocab$, $vocab$He hit the nail with a hammer.$vocab$, $vocab$U mixni bolgʻa bilan qondi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-018
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$handbag$vocab$, $vocab$sumka (ayollar)$vocab$, $vocab$noun$vocab$, $vocab$She left her handbag on the chair.$vocab$, $vocab$U sumkasini stulda qoldirdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-019
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$handle (door)$vocab$, $vocab$dastasi (eshik)$vocab$, $vocab$noun$vocab$, $vocab$Turn the handle and push the door.$vocab$, $vocab$Dastani burab eshikni itaring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-020
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$helmet$vocab$, $vocab$shlem / kaska$vocab$, $vocab$noun$vocab$, $vocab$Wear a helmet when you ride a bike.$vocab$, $vocab$Velosiped minib kaska kiying.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-021
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$housework$vocab$, $vocab$uy ishlari$vocab$, $vocab$noun$vocab$, $vocab$We share the housework equally.$vocab$, $vocab$Uy ishlarini teng taqsimlaymiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-022
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$iron (appliance)$vocab$, $vocab$dazmol$vocab$, $vocab$noun$vocab$, $vocab$Iron the shirt before the meeting.$vocab$, $vocab$Uchrashuvdan oldin koʻylakni dazmollang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-023
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$jar$vocab$, $vocab$banok$vocab$, $vocab$noun$vocab$, $vocab$The jar is full of honey.$vocab$, $vocab$Bank asalga toʻla.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-024
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$jug$vocab$, $vocab$koʻzga (choynak)$vocab$, $vocab$noun$vocab$, $vocab$She poured juice into a jug.$vocab$, $vocab$U sharbatni koʻzga quydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-025
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$locker$vocab$, $vocab$shkafcha (maktab)$vocab$, $vocab$noun$vocab$, $vocab$Students keep books in their lockers.$vocab$, $vocab$Oʻquvchilar kitoblarni shkafchalarida saqlaydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-027
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$magazine$vocab$, $vocab$jurnal$vocab$, $vocab$noun$vocab$, $vocab$She reads a fashion magazine.$vocab$, $vocab$U moda jurnali oʻqiydi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-028
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$mailbox$vocab$, $vocab$pochta qutisi$vocab$, $vocab$noun$vocab$, $vocab$Check the mailbox for the letter.$vocab$, $vocab$Maktub uchun pochta qutisini tekshiring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-029
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$mug$vocab$, $vocab$krujka$vocab$, $vocab$noun$vocab$, $vocab$This mug was a gift from Samarkand.$vocab$, $vocab$Bu krujka Samarqanddan sovgʻa boʻlgan.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-030
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$newspaper$vocab$, $vocab$gazeta$vocab$, $vocab$noun$vocab$, $vocab$My grandfather reads the newspaper every day.$vocab$, $vocab$Bobom har kuni gazeta oʻqiydi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-031
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pan (frying)$vocab$, $vocab$qozon (tovuq uchun tovok)$vocab$, $vocab$noun$vocab$, $vocab$Heat the pan before frying.$vocab$, $vocab$Qovurishdan oldin tovoqni qizdiring.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-032
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$paper$vocab$, $vocab$qogʻoz$vocab$, $vocab$noun$vocab$, $vocab$Recycle used paper.$vocab$, $vocab$Ishlatilgan qogʻozni qayta ishlang.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-033
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pencil case$vocab$, $vocab$pencil case / qalamdon$vocab$, $vocab$noun$vocab$, $vocab$My pencil case has two pens.$vocab$, $vocab$Qalamdonimda ikkita qalam bor.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-034
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$perfume$vocab$, $vocab$parfum / atir$vocab$, $vocab$noun$vocab$, $vocab$She bought perfume for her sister.$vocab$, $vocab$U opasiga atir sotib oldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-035
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$pocket$vocab$, $vocab$choʻntak$vocab$, $vocab$noun$vocab$, $vocab$I keep my keys in my pocket.$vocab$, $vocab$Kalitlarimni choʻntagimda saqlayman.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-036
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$purse$vocab$, $vocab$pul qopi (ayollar)$vocab$, $vocab$noun$vocab$, $vocab$Her purse is small but beautiful.$vocab$, $vocab$Uning pul qopiqasi kichik, lekin chiroyli.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-037
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$radio$vocab$, $vocab$radio$vocab$, $vocab$noun$vocab$, $vocab$My father listens to the radio while driving.$vocab$, $vocab$Otam haydash paytida radio tinglaydi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-038
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$ring (jewelry)$vocab$, $vocab$uzuk$vocab$, $vocab$noun$vocab$, $vocab$The gold ring was a wedding gift.$vocab$, $vocab$Oltin uzuk toʻy sovgʻasi edi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-039
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$ruler$vocab$, $vocab$chizgʻich$vocab$, $vocab$noun$vocab$, $vocab$Draw a line with the ruler.$vocab$, $vocab$Chizgʻich bilan chiziq chizing.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-040
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$saucepan$vocab$, $vocab$qozoncha (ovqat uchun)$vocab$, $vocab$noun$vocab$, $vocab$The soup is in the saucepan.$vocab$, $vocab$Sup qozonchada.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-041
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$scissors$vocab$, $vocab$qaychi$vocab$, $vocab$noun$vocab$, $vocab$Cut the paper with the scissors.$vocab$, $vocab$Qogʻozni qaychi bilan kesing.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-042
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$stamp$vocab$, $vocab$marka$vocab$, $vocab$noun$vocab$, $vocab$Put a stamp on the envelope.$vocab$, $vocab$Konvertga marka yopishtiring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-043
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$tap$vocab$, $vocab$kranches (suv)$vocab$, $vocab$noun$vocab$, $vocab$Turn off the tap after washing.$vocab$, $vocab$Yuvib boʻlgach kranchesni yoping.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-044
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$toothpaste$vocab$, $vocab$tish pastasi$vocab$, $vocab$noun$vocab$, $vocab$Buy toothpaste with fluoride.$vocab$, $vocab$Ftorli tish pastasi oling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-045
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$toy$vocab$, $vocab$oʻyinchoq$vocab$, $vocab$noun$vocab$, $vocab$The child plays with soft toys.$vocab$, $vocab$Bola yumshoq oʻyinchoqlar bilan oʻynaydi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-046
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$tray$vocab$, $vocab$kospa / podnos$vocab$, $vocab$noun$vocab$, $vocab$The waiter carried a tray of tea glasses.$vocab$, $vocab$Ofitsiant choy piyolalari toʻla kospa koʻtardi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-047
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$umbrella$vocab$, $vocab$chaqiriq$vocab$, $vocab$noun$vocab$, $vocab$Take an umbrella — it may rain.$vocab$, $vocab$Chaqiriq oling — yomgʻir yogʻishi mumkin.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-048
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$watch (wrist)$vocab$, $vocab$qoʻl soati$vocab$, $vocab$noun$vocab$, $vocab$My watch is five minutes fast.$vocab$, $vocab$Qoʻl soatim besh daqiqa oldinda.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-049
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$window sill$vocab$, $vocab$oyna osti (tokchasi)$vocab$, $vocab$noun$vocab$, $vocab$There are flowers on the window sill.$vocab$, $vocab$Oyna ostida gullar bor.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-050
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$soap (bar)$vocab$, $vocab$soab gʻujasi$vocab$, $vocab$phrase$vocab$, $vocab$Buy a bar of soap and a new towel.$vocab$, $vocab$Soab gʻujasi va yangi sochiq oling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-051
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$drinking water$vocab$, $vocab$ichimlik suvi$vocab$, $vocab$phrase$vocab$, $vocab$Drink clean drinking water every day.$vocab$, $vocab$Har kuni toza ichimlik suvi iching.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-052
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$achievement$vocab$, $vocab$yutuq$vocab$, $vocab$noun$vocab$, $vocab$Winning the medal was a great achievement.$vocab$, $vocab$Medalni yutish katta yutuq boʻldi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-053
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$advice$vocab$, $vocab$maslahat$vocab$, $vocab$noun$vocab$, $vocab$My teacher gave me useful advice.$vocab$, $vocab$Oʻqituvchim menga foydali maslahat berdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-054
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$agreement$vocab$, $vocab$kelishuv / rozilik$vocab$, $vocab$noun$vocab$, $vocab$Both sides reached an agreement.$vocab$, $vocab$Ikkala tomon kelishuvga keldi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-055
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$attention$vocab$, $vocab$eʻtibor$vocab$, $vocab$noun$vocab$, $vocab$Children need love and attention.$vocab$, $vocab$Bollarga mehr va eʻtibor kerak.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-056
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$attitude$vocab$, $vocab$munosabat / kayfiyat$vocab$, $vocab$noun$vocab$, $vocab$A positive attitude helps in hard times.$vocab$, $vocab$Ijobiy kayfiyat qiyin damlarda yordam beradi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-057
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$benefit$vocab$, $vocab$foyda (manfaat)$vocab$, $vocab$noun$vocab$, $vocab$Morning walks have many benefits.$vocab$, $vocab$Ertalabki yurish koʻp foyda keltiradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-058
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$brain$vocab$, $vocab$miya$vocab$, $vocab$noun$vocab$, $vocab$The brain controls the whole body.$vocab$, $vocab$Miya butun tanani boshqaradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-059
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$breath$vocab$, $vocab$nafas$vocab$, $vocab$noun$vocab$, $vocab$Take a deep breath and relax.$vocab$, $vocab$Chuqur nafas olib boʻshashing.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-060
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$budget$vocab$, $vocab$byudjet$vocab$, $vocab$noun$vocab$, $vocab$The family budget needs planning.$vocab$, $vocab$Oilaviy byudjet rejalashtirish talab qiladi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-061
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$challenge$vocab$, $vocab$qiyin vazifa / sinov$vocab$, $vocab$noun$vocab$, $vocab$Learning a language is a fun challenge.$vocab$, $vocab$Til oʻrganish qiziqarli sinov.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-062
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$choice$vocab$, $vocab$tanlov$vocab$, $vocab$noun$vocab$, $vocab$There are many choices in this shop.$vocab$, $vocab$Bu doʻkonda koʻp tanlov bor.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-063
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$confidence$vocab$, $vocab$ishonch (oʻziga)$vocab$, $vocab$noun$vocab$, $vocab$Practice gives you confidence.$vocab$, $vocab$Mashq sizga ishonch beradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-064
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$congratulations$vocab$, $vocab$tabriklayman$vocab$, $vocab$noun$vocab$, $vocab$Congratulations on your success!$vocab$, $vocab$Muvaffaqiyatingiz bilan tabriklayman!$vocab$, 'beginner', 'A2', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-065
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$courage$vocab$, $vocab$jasorat$vocab$, $vocab$noun$vocab$, $vocab$It takes courage to say sorry.$vocab$, $vocab$Uzr soʻrash jasorat talab qiladi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-066
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$decision$vocab$, $vocab$qaror$vocab$, $vocab$noun$vocab$, $vocab$Changing jobs was a hard decision.$vocab$, $vocab$Ishni almashtirish qiyin qaror edi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-067
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$design$vocab$, $vocab$dizayn / loyiha$vocab$, $vocab$noun$vocab$, $vocab$The design of the app is simple.$vocab$, $vocab$Ilova dizayni sodda.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-068
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$destination$vocab$, $vocab$manzil$vocab$, $vocab$noun$vocab$, $vocab$Bukhara is a popular destination.$vocab$, $vocab$Buxoro mashhur manzil.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-069
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$disaster$vocab$, $vocab$falokat / ofat$vocab$, $vocab$noun$vocab$, $vocab$The flood was a natural disaster.$vocab$, $vocab$Suv toshqini tabiiy ofat edi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-070
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$discipline$vocab$, $vocab$intizom$vocab$, $vocab$noun$vocab$, $vocab$Discipline brings freedom.$vocab$, $vocab$Intizom erkinlik keltiradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-071
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$discussion$vocab$, $vocab$muhokama$vocab$, $vocab$noun$vocab$, $vocab$We had a long discussion about the trip.$vocab$, $vocab$Sayohat haqida uzun muhokama qildik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-072
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$distance$vocab$, $vocab$masofa$vocab$, $vocab$noun$vocab$, $vocab$The distance between the cities is 300 km.$vocab$, $vocab$Shaharlar orasidagi masofa 300 km.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-073
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$document$vocab$, $vocab$hujjat$vocab$, $vocab$noun$vocab$, $vocab$Bring your documents to the office.$vocab$, $vocab$Hujjatlaringizni ofisga olib keling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-074
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$effort$vocab$, $vocab$harakat$vocab$, $vocab$noun$vocab$, $vocab$Success needs daily effort.$vocab$, $vocab$Muvaffaqiyat kundalik harakat talab qiladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-075
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$electricity$vocab$, $vocab$elektr energiyasi$vocab$, $vocab$noun$vocab$, $vocab$Electricity prices changed this year.$vocab$, $vocab$Bu yili elektr narxi oʻzgardi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-076
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$equipment$vocab$, $vocab$uskunalar / jihozlar$vocab$, $vocab$noun$vocab$, $vocab$The lab has modern equipment.$vocab$, $vocab$Laboratoriyada zamonaviy uskunalar bor.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-077
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$essay$vocab$, $vocab$insho$vocab$, $vocab$noun$vocab$, $vocab$Write a short essay about your city.$vocab$, $vocab$Shahringiz haqida qisqa insho yozing.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-078
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$experiment$vocab$, $vocab$tajriba (ilmiy)$vocab$, $vocab$noun$vocab$, $vocab$The chemistry experiment was exciting.$vocab$, $vocab$Kimyo tajribasi qiziqarli oʻtdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-079
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$expert$vocab$, $vocab$mutaxassis$vocab$, $vocab$noun$vocab$, $vocab$Ask an expert before you decide.$vocab$, $vocab$Qaror qilishdan oldin mutaxassisdan soʻrang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-080
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$feedback$vocab$, $vocab$fikr-mulohaza$vocab$, $vocab$noun$vocab$, $vocab$Feedback helps students improve.$vocab$, $vocab$Fikr-mulohaza oʻquvchilarga yordam beradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-081
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$festival$vocab$, $vocab$festival / bayram$vocab$, $vocab$noun$vocab$, $vocab$The Silk and Spices festival is famous in Bukhara.$vocab$, $vocab$Buxorodagi Ipak va ziravorlar festivali mashhur.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-082
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$freedom$vocab$, $vocab$erkinlik$vocab$, $vocab$noun$vocab$, $vocab$Freedom comes with responsibility.$vocab$, $vocab$Erkinlik masʻuilder bilan keladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-083
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$government$vocab$, $vocab$hukumat$vocab$, $vocab$noun$vocab$, $vocab$The government built new schools.$vocab$, $vocab$Hukumat yangi maktablar qurdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-085
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$graduate$vocab$, $vocab$bitiruvchi$vocab$, $vocab$noun$vocab$, $vocab$She is a graduate of our academy.$vocab$, $vocab$U akademiyamiz bitiruvchisi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-086
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$habit$vocab$, $vocab$odat$vocab$, $vocab$noun$vocab$, $vocab$Reading before bed is a good habit.$vocab$, $vocab$Uxlashdan oldin oʻqish foydali odat.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-087
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$happiness$vocab$, $vocab$baxt / xursandchilik$vocab$, $vocab$noun$vocab$, $vocab$Small things bring great happiness.$vocab$, $vocab$Kichik narsalar katta baxt keltiradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B14/B14-088
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$brilliant$vocab$, $vocab$zoʻr / ajoyib$vocab$, $vocab$adjective$vocab$, $vocab$That is a brilliant idea!$vocab$, $vocab$Bu zoʻr gʻoya!$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-001
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$common$vocab$, $vocab$keng tarqalgan / umumiy$vocab$, $vocab$adjective$vocab$, $vocab$Ahmad is a common name in Uzbekistan.$vocab$, $vocab$Ahmad Oʻzbekistonda keng tarqalgan ism.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-002
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$convenient$vocab$, $vocab$qulay (joylashuv/vaqt)$vocab$, $vocab$adjective$vocab$, $vocab$The hotel is convenient for the airport.$vocab$, $vocab$Mehmonxona aeroportga qulay joyda.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-003
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$crazy$vocab$, $vocab$jinni / telba$vocab$, $vocab$adjective$vocab$, $vocab$The fans went crazy after the goal.$vocab$, $vocab$Gol ichidan muhibbilar jinnilardek quvondi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-004
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$eager$vocab$, $vocab$shoshilinch (qiziqqan)$vocab$, $vocab$adjective$vocab$, $vocab$The students were eager to start.$vocab$, $vocab$Oʻquvchilar boshlashqa shoshilardilar.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-005
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$essential$vocab$, $vocab$zarur / muhim$vocab$, $vocab$adjective$vocab$, $vocab$Water is essential for life.$vocab$, $vocab$Suv hayot uchun zarur.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-006
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fantastic$vocab$, $vocab$fantastik / zoʻr$vocab$, $vocab$adjective$vocab$, $vocab$We had a fantastic time in Khiva.$vocab$, $vocab$Xivada zoʻr dam oldik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-007
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$favourite$vocab$, $vocab$sevimli$vocab$, $vocab$adjective$vocab$, $vocab$Melon is my favourite fruit.$vocab$, $vocab$Qovun mening sevimli mevam.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-008
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$fluent$vocab$, $vocab$ravon (tilni)$vocab$, $vocab$adjective$vocab$, $vocab$She is fluent in three languages.$vocab$, $vocab$U uch tilda ravon gapiradi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-009
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$foreign$vocab$, $vocab$chet elga oid$vocab$, $vocab$adjective$vocab$, $vocab$He speaks two foreign languages.$vocab$, $vocab$U ikki chet tilini biladi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-010
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$grateful$vocab$, $vocab$minnatdor$vocab$, $vocab$adjective$vocab$, $vocab$I am grateful for your kindness.$vocab$, $vocab$Yaxshiligingiz uchun minnatdorman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-011
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$harmful$vocab$, $vocab$zararli$vocab$, $vocab$adjective$vocab$, $vocab$Smoking is harmful to your lungs.$vocab$, $vocab$Chekish oʻpkangizga zararli.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-012
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$ideal$vocab$, $vocab$ideal / mukammal$vocab$, $vocab$adjective$vocab$, $vocab$Spring is the ideal season for travel.$vocab$, $vocab$Bahor sayohat uchun ideal mavsum.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-013
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$independent$vocab$, $vocab$mustaqil$vocab$, $vocab$adjective$vocab$, $vocab$She is independent and confident.$vocab$, $vocab$U mustaqil va oʻziga ishonadigan.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-014
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$intelligent$vocab$, $vocab$aql-idrokli$vocab$, $vocab$adjective$vocab$, $vocab$Dolphins are intelligent animals.$vocab$, $vocab$Delfinlar aql-idrokli hayvonlar.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-015
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$jealous$vocab$, $vocab$hasad qiluvchi$vocab$, $vocab$adjective$vocab$, $vocab$He was jealous of his friend's success.$vocab$, $vocab$U doʻstining muvaffaqiyatiga hasad qildi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-016
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$medical$vocab$, $vocab$tibbiy$vocab$, $vocab$adjective$vocab$, $vocab$She needs medical help immediately.$vocab$, $vocab$Unga zudlik bilan tibbiy yordam kerak.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-017
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$ordinary$vocab$, $vocab$oddiy$vocab$, $vocab$adjective$vocab$, $vocab$It was an ordinary Tuesday.$vocab$, $vocab$Odatda seshanba kuni edi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-019
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$painful$vocab$, $vocab$ogʻriqli$vocab$, $vocab$adjective$vocab$, $vocab$The injection was painful.$vocab$, $vocab$Ukol ogʻriqli boʻldi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-020
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$peaceful$vocab$, $vocab$tinchligi$vocab$, $vocab$adjective$vocab$, $vocab$The village is quiet and peaceful.$vocab$, $vocab$Qishloq sokin va tinch joy.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-021
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$positive$vocab$, $vocab$ijobiy$vocab$, $vocab$adjective$vocab$, $vocab$Stay positive before the exam.$vocab$, $vocab$Imtihon oldidan ijobiy kayfiyatda boʻling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-023
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$precious$vocab$, $vocab$qimmatbaho$vocab$, $vocab$adjective$vocab$, $vocab$Time is a precious resource.$vocab$, $vocab$Vaqt — qimmatbaho resurs.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-025
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$private$vocab$, $vocab$shaxsiy$vocab$, $vocab$adjective$vocab$, $vocab$Please keep this information private.$vocab$, $vocab$Bu maʼlumotni shaxsiy saqlang.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-026
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$professional$vocab$, $vocab$professional / malakali$vocab$, $vocab$adjective$vocab$, $vocab$Their service is fast and professional.$vocab$, $vocab$Ular xizmati tez va professional.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-027
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$public$vocab$, $vocab$ommaviy / jamoat$vocab$, $vocab$adjective$vocab$, $vocab$The park is a public place.$vocab$, $vocab$Bogʻ — jamoat joyi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-028
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$quick$vocab$, $vocab$tezkor$vocab$, $vocab$adjective$vocab$, $vocab$We had a quick lunch before the train.$vocab$, $vocab$Poyezddan oldin tez tushlik qildik.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-029
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$reasonable$vocab$, $vocab$oqilona (narxda)$vocab$, $vocab$adjective$vocab$, $vocab$The hotel prices are reasonable.$vocab$, $vocab$Mehmonxona narxlari oqilona.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-031
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$simple$vocab$, $vocab$oddiy / soddaroq$vocab$, $vocab$adjective$vocab$, $vocab$The recipe is simple and quick.$vocab$, $vocab$Retsept oddiy va tez.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-032
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$sincere$vocab$, $vocab$samoniy / samimiy$vocab$, $vocab$adjective$vocab$, $vocab$Thank you for your sincere help.$vocab$, $vocab$Samimiy yordamingiz uchun rahmat.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-033
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$strange$vocab$, $vocab$gʻalati / kutilmagan$vocab$, $vocab$adjective$vocab$, $vocab$I heard a strange noise at night.$vocab$, $vocab$Kechqurun gʻalati tovush eshitdim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-035
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$suitable$vocab$, $vocab$mos (maqsadga)$vocab$, $vocab$adjective$vocab$, $vocab$This book is suitable for beginners.$vocab$, $vocab$Bu kitob boshlangʻichlar uchun mos.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-036
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$tasty$vocab$, $vocab$mazzali$vocab$, $vocab$adjective$vocab$, $vocab$The samsa was hot and tasty.$vocab$, $vocab$Somsa issiq va mazzali edi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-037
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$tough$vocab$, $vocab$qiyin / qattiq$vocab$, $vocab$adjective$vocab$, $vocab$It was a tough decision to make.$vocab$, $vocab$Qabul qilish qiyin qaror edi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-038
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$traditional$vocab$, $vocab$anʼanaviy$vocab$, $vocab$adjective$vocab$, $vocab$Sumalak is a traditional Navruz dish.$vocab$, $vocab$Sumalak — anʼanaviy Navroʻz taomi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-039
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$typical$vocab$, $vocab$odatiy / xos$vocab$, $vocab$adjective$vocab$, $vocab$This weather is typical for March.$vocab$, $vocab$Bunday ob-havo martga xos.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-040
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$useless$vocab$, $vocab$foydasiz$vocab$, $vocab$adjective$vocab$, $vocab$The broken umbrella is useless now.$vocab$, $vocab$Sindirilgan chaqiriq endi foydasiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-042
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$various$vocab$, $vocab$turli-tuman$vocab$, $vocab$adjective$vocab$, $vocab$The shop sells various tools.$vocab$, $vocab$Doʻkon turli asbob-uskunalar sotadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-043
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$willing$vocab$, $vocab$ixtiyorsiz tayyor$vocab$, $vocab$adjective$vocab$, $vocab$She is willing to help us move.$vocab$, $vocab$U koʻchishda yordam berishga tayyor.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-044
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$wild$vocab$, $vocab$yovvoyi$vocab$, $vocab$adjective$vocab$, $vocab$Wild horses run in the steppe.$vocab$, $vocab$Choʻlda yovvoyi otlar chopadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-045
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$beyond$vocab$, $vocab$narida / tashqarisida$vocab$, $vocab$preposition$vocab$, $vocab$The village lies beyond the hills.$vocab$, $vocab$Qishloq tepaliklar narida joylashgan.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-046
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$besides$vocab$, $vocab$-dan tashqari$vocab$, $vocab$preposition$vocab$, $vocab$Besides English, he studies German.$vocab$, $vocab$Ingliz tildan tashqari u nemis tilini ham oʻrganadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-047
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$despite$vocab$, $vocab$-ga qaramay$vocab$, $vocab$preposition$vocab$, $vocab$Despite the rain, we went hiking.$vocab$, $vocab$Yomgʻirga qaramay, sayrga chiqdik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-048
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$except$vocab$, $vocab$-dan tashqari (istisno)$vocab$, $vocab$preposition$vocab$, $vocab$Everyone passed except Sanjar.$vocab$, $vocab$Sanjardan tashqari hammasi oʻtdi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-049
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$per$vocab$, $vocab$-iga (har biriga)$vocab$, $vocab$preposition$vocab$, $vocab$The room costs forty dollars per night.$vocab$, $vocab$Xona har kechaga qirq dollar.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-050
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$throughout$vocab$, $vocab$-ning hamma joyida / davomida$vocab$, $vocab$preposition$vocab$, $vocab$The festival runs throughout the week.$vocab$, $vocab$Festival butun hafta davomida oʻtadi.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-051
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$via$vocab$, $vocab$orqali (yoʻnalishda)$vocab$, $vocab$preposition$vocab$, $vocab$We flew to Paris via Istanbul.$vocab$, $vocab$Istanbul orqali Parijga uchdim.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-052
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$within$vocab$, $vocab$ichida (muddat/joy)$vocab$, $vocab$preposition$vocab$, $vocab$You will get an answer within three days.$vocab$, $vocab$Uch kun ichida javob olasiz.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-053
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$even though$vocab$, $vocab$...ga qaramay$vocab$, $vocab$conjunction$vocab$, $vocab$Even though it was late, we kept talking.$vocab$, $vocab$Kech boʻlsa-da, suhbatni davom ettirdik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-054
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$in case$vocab$, $vocab$-sa (ehtiyot chorasi)$vocab$, $vocab$conjunction$vocab$, $vocab$Take a jacket in case it gets cold.$vocab$, $vocab$Sovuq tushishi bilan olib keting, kurtka oling.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-055
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$so that$vocab$, $vocab$-ishi uchun$vocab$, $vocab$conjunction$vocab$, $vocab$Speak slowly so that everyone understands.$vocab$, $vocab$Hammaga tushunarli boʻlishi uchun sekin gapiring.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-056
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$though$vocab$, $vocab$-sa-da / garchi$vocab$, $vocab$conjunction$vocab$, $vocab$Though it was hard, we enjoyed the trip.$vocab$, $vocab$Qiyin boʻlsa-da, sayohatdan zavqlandik.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-057
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$whereas$vocab$, $vocab$-gan boʻlsa, (boshqasi)...$vocab$, $vocab$conjunction$vocab$, $vocab$My sister is quiet, whereas I am talkative.$vocab$, $vocab$Opam kamgap, men esa gapirstiradigan odamman.$vocab$, 'intermediate', 'B2', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-058
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$once (when)$vocab$, $vocab$-gach / bir kuni$vocab$, $vocab$conjunction$vocab$, $vocab$Once you learn the rules, it gets easier.$vocab$, $vocab$Qoidalarni oʻrganganingizda osonlashadi.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-059
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$either...or$vocab$, $vocab$yo... yo... / yoki$vocab$, $vocab$conjunction$vocab$, $vocab$You can pay either by card or in cash.$vocab$, $vocab$Karta bilan ham, naqd ham toʻlashingiz mumkin.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-060
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$mine$vocab$, $vocab$meniki$vocab$, $vocab$pronoun$vocab$, $vocab$This book is mine.$vocab$, $vocab$Bu kitob meniki.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-061
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$yours$vocab$, $vocab$sizniki / seniki$vocab$, $vocab$pronoun$vocab$, $vocab$Is this jacket yours?$vocab$, $vocab$Bu kurtka siznikiymi?$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-062
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$hers$vocab$, $vocab$uniki (ayol)$vocab$, $vocab$pronoun$vocab$, $vocab$The red bag is hers.$vocab$, $vocab$Qizil sumka uniki.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-063
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$ours$vocab$, $vocab$bizniki$vocab$, $vocab$pronoun$vocab$, $vocab$The blue car is ours.$vocab$, $vocab$Koʻk mashina bizniki.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-064
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$theirs$vocab$, $vocab$ularniki$vocab$, $vocab$pronoun$vocab$, $vocab$That garden is theirs.$vocab$, $vocab$U bogʻ ularniki.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-065
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$whose (belonging)$vocab$, $vocab$kimning$vocab$, $vocab$determiner$vocab$, $vocab$Whose shoes are these?$vocab$, $vocab$Bu poyabzal kimning?$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-066
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$such$vocab$, $vocab$bunday / shunday$vocab$, $vocab$determiner$vocab$, $vocab$I have never seen such a beautiful place.$vocab$, $vocab$Bunday chiroyli joyni hech koʻrmaganman.$vocab$, 'intermediate', 'B1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-067
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, cefr, verification) values ($vocab$half$vocab$, $vocab$yarim$vocab$, $vocab$determiner$vocab$, $vocab$Half the class passed the test.$vocab$, $vocab$Sinfdagi yarmi imtihondan oʻtdi.$vocab$, 'beginner', 'A1', 'verified') on conflict (lower(english)) do nothing; -- B15/B15-068

-- ---------- 4. topic links (all 1,678, idempotent) ----------
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'family' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mother' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'father' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'parents' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'brother' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sister' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'grandmother' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'grandfather' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'son' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'daughter' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'child' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'baby' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wife' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'husband' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'aunt' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'uncle' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cousin' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'relative' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'twins' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wedding' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bride' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'groom' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'marriage' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'married' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get married' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'divorce' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'engagement' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'single' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'love' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mother-in-law' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'father-in-law' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'friend' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'best friend' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'classmate' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'neighbor' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'meet' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'friendly' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'birth' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'childhood' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'grow up' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'adult' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'teenager' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'elderly' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'room' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'kitchen' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bedroom' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bathroom' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'living room' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hallway' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'balcony' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'garden' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'yard' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stairs' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'floor' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'roof' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wall' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'door' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'window' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'furniture' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'table' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'chair' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bed' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sofa' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wardrobe' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shelf' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mirror' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'carpet' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'curtain' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'desk' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lamp' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fridge' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stove' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'washing machine' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'television' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'kettle' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'towel' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'blanket' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pillow' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'key' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'house' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'apartment' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rent' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'landlord' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'apple' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'banana' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'orange' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'grape' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'watermelon' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'melon' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tomato' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'carrot' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cucumber' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'potato' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cabbage' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'garlic' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bread' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rice' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'meat' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'chicken' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fish' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'egg' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'soup' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'salad' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cheese' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'butter' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sugar' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'salt' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'plov' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'noodles' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'snack' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'breakfast' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lunch' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dinner' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'meal' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cook' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'delicious' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'boil' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fry' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bake' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cut' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'taste' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'recipe' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'menu' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'waiter' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'order' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bill' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hungry' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'thirsty' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'full' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cafe' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'water' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tea' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'coffee' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'milk' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'drink' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'juice' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lemonade' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mineral water' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'soft drink' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'beer' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wine' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'glass' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cup' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bottle' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ice' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wake up' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get up' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get dressed' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wash' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'brush' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shower' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'go to bed' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sleep' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dream' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rest' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hurry' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'forget' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'remember' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'start' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'finish' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'help' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wait' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'chores' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'clean' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tidy up' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make the bed' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wash the dishes' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'laundry' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'iron' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sweep' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rubbish' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take out the rubbish' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'water the plants' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'feed' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'free time' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'relax' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'watch' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'listen' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'play' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'read' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'walk' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'visit' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'invite' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hobby' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'go out' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'enjoy' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'usually' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'always' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'often' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sometimes' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'never' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rarely' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'routine' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'early' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'late' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'busy' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tired' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'on time' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'head' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hair' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'face' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'eye' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ear' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'nose' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mouth' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tooth' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hand' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'arm' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'leg' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'foot' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'finger' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'knee' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tall' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'short' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'young' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'old' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'beautiful' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'handsome' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'strong' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'weak' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'glasses' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'beard' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'smile' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'kind' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'funny' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'smart' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'quiet' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'serious' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shy' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lazy' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'honest' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'polite' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'brave' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'generous' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'man' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'woman' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'name' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'time' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'clock' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hour' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'minute' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'midnight' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'today' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tomorrow' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'yesterday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'now' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'soon' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'morning' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'afternoon' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'evening' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'night' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'day' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'week' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'month' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'year' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'monday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tuesday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wednesday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'thursday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'friday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'saturday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sunday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'weekend' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'birthday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'calendar' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'date' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'oven' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'microwave' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'vacuum cleaner' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'air conditioner' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fan' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'heater' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dishwasher' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'soap' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'comb' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'toothbrush' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'plate' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bowl' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'spoon' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fork' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'knife' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'neighborhood' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tenant' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'deposit' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'furnished' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'move in' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'utilities' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'flatmate' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'live' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pour' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mix' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'add' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'heat' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ingredient' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'change' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'close' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'free' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'like' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'party' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'proud' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'subject' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'reading' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tip' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'reserve' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'customer' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dessert' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'napkin' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hospital' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'restaurant' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'library' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bank' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hotel' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mosque' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cinema' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'office' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'building' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'factory' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'station' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'park' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'playground' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'street' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'road' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bridge' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'corner' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'between' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'opposite' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'near' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'left' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'right' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'straight' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'map' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'city' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'town' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'village' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'square' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'market' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'traffic' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bus stop' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'parking' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'noise' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'crowd' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'center' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'money' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pay' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cash' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'card' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'account' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'buy' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sell' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'receipt' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'discount' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sale' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cheap' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'expensive' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'price' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cost' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'spend' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rich' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'poor' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shop' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'store' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'supermarket' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mall' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bakery' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pharmacy' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shopping' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bag' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'basket' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'online' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'website' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'delivery' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'thin' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hardworking' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'boy' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'girl' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'people' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'kid' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'human' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'couple' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stranger' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'guest' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'generation' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'health' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sick' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'healthy' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fever' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cold' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cough' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'headache' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pain' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hurt' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'illness' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'allergy' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'disease' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'medicine' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pill' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dentist' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ambulance' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'emergency' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'operation' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'checkup' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'treatment' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'doctor' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'nurse' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'patient' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'clinic' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'blood' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'exercise' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'diet' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fit' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'weight' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'smoke' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'vitamin' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'school' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'teacher' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'classroom' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'class' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lesson' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'homework' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'student' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pencil' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pen' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'book' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'notebook' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'page' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'break' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'study' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'learn' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'teach' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'practice' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'question' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'answer' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'knowledge' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'skill' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'write' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'math' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'history' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'science' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'exam' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'test' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'grade' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mark' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pass' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fail' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'result' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'university' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'college' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lecture' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'professor' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'happy' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sad' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'angry' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'afraid' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'worried' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'surprised' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'excited' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'calm' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'nervous' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cry' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'laugh' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hate' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hope' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lonely' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bored' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'feel' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'feeling' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mood' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'opinion' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'agree' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'disagree' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wrong' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'true' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sure' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'maybe' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'of course' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'think' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'understand' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'know' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mind' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'memory' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'clever' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'idea' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'problem' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'solution' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'decide' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'choose' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'try' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'solve' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'reason' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'creative' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'imagine' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'curious' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'guess' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'invent' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'discover' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'internet' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'app' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cart' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'surgeon' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'x-ray' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ward' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'traffic light' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'suburb' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'recover' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'injection' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'prescription' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'painkiller' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'gym' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'workout' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hygiene' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'worth' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'afford' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bookshop' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wallet' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'coin' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'credit card' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sneeze' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dizzy' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'injury' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'revise' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'go' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'come' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'give' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'put' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sit' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stand' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'open' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bring' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'see' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'look' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'say' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tell' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ask' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'eat' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'run' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'home' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'gate' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ceiling' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'picture' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'box' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'phone' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'job' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'thing' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'thank you' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sorry' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'excuse me' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'you''re welcome' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'goodbye' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'good morning' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'good night' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'what' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'where' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'when' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'why' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'who' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'how' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'which' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'because' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'but' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'and' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'or' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'so' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'if' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'accept' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'appear' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'apply' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'argue' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'arrive' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'avoid' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'beat' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bite' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'blow' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'borrow' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'burn' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'carry' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'catch' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'climb' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'complain' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'compare' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'compete' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'complete' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'connect' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'continue' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'count' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cover' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'create' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'describe' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'destroy' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'discuss' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'divide' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'draw' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dress' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'drop' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'earn' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'educate' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'encourage' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'enter' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'escape' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'expect' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'explain' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fetch' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fill' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fold' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'follow' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'handle' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hang' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'happen' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hire' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hit' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hold' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hop' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hunt' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'improve' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'include' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'increase' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'interview' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'introduce' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'join' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'joke' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'kick' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'kill' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'kiss' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'knock' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lift' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'list' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'manage' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'marry' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'measure' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mention' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'nod' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'note' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'offer' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'organise' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'own' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'paint' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pick' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'plan' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'practise' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'predict' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'prepare' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'prevent' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'produce' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'promise' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'protect' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'provide' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pull' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'push' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'raise' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'reach' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'realise' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'receive' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'recognise' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'recommend' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'record' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'refuse' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'remain' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'remind' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'repair' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'repeat' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'reply' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rescue' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'retire' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'return' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ride' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ring' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rise' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'roll' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'save' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'search' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'seem' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shake' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'share' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shine' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shout' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sing' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'slip' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'smell' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sound' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'spread' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'steal' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stir' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stretch' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'suppose' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'survive' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'throw' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'touch' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'translate' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'travel' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'trust' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wave' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'whisper' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'i' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'you (singular)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'he' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'she' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'we' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'they' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'me' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'him' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'her' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'us' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'them' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'myself' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'yourself' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'each other' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'everyone' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'something' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'nothing' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'anything' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'nobody' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'this' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'that' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'these' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'those' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'every' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'each' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'all' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'both' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'some' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'any' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'no' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'many' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'much' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'a few' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'a little' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'several' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'enough' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'other' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'another' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'in' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'on' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'under' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'next to' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'in front of' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'behind' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'above' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'below' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'among' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'through' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'across' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'along' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'around' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'during' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'before' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'after' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'from' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'to' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'towards' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'against' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'without' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'with' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'inside' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'outside' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'since' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'until' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'by' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'although' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'while' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'as soon as' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'unless' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'however' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'than' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'that (connective)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'whether' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'while (contrast)' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'whenever' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'big' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'boring' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bright' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'comfortable' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'correct' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'crowded' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dangerous' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dark' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'different' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'difficult' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dirty' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dry' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'easy' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'empty' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'famous' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'far' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fast' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fat' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'heavy' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'high' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hot' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'important' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'interesting' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'light' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'loud' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lucky' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'modern' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'narrow' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'new' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'nice' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'noisy' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'safe' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'slow' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'small' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'soft' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sweet' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'terrible' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tidy' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'warm' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wet' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wide' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wonderful' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'absent' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ancient' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'annoyed' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'anxious' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ashamed' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'aware' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bitter' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'careful' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'deep' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'double' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'electronic' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'enormous' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'excellent' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'extra' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fair' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'familiar' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'famous for' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fresh' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'gentle' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'huge' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hungry (for knowledge)' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ill' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'impossible' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lazy bones' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'loud (voice)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lucky charm' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'perfect' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'quiet (person)' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rare' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'responsible' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sour' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'spicy' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'strict' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stupid' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'successful' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sudden' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tiny' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'unusual' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'useful' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'usual' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'valuable' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'walk (distance)' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'whole' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wise' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'accept (an offer)' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'become' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'believe' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'belong' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'build' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'care' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'check' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'clean (verb)' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'close (verb)' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'collect' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'describe (feelings)' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'doubt' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'expect (a baby)' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fight' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'guess (meaning)' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hide' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'keep' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lend' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lose' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mind (object to)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'miss' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'notice' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'practise (sport)' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'prefer' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'prepare (for exam)' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'promise (keep a promise)' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'send' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'show' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sit down' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'spend (time)' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stay' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stop' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take care of' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tell (a story)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'turn on' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'turn off' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'use' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wait for' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wake up (someone)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wear' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'win' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'work' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'worry' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'move' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fly (plane)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'drive (car)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'swim' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dive' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shave' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'brush (teeth)' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'queue' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'apologise' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'celebrate' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cheer (up)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'obey' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bother' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'appreciate' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'apologise for' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'depend (on)' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'insist (on)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'succeed' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'accept (defeat)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'absolutely' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'accidentally' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'actually' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'almost' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'alone' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'already' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'angrily' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'anyway' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'apparently' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'badly' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'barely' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'basically' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'carefully' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'certainly' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'clearly' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'completely' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'correctly' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'currently' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'daily' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'deeply' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'definitely' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'easily' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'especially' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'even' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'eventually' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'exactly' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'extremely' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fairly' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fast (run)' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'finally' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'gently' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'gradually' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'honestly' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hopefully' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'immediately' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'instead' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'just (now)' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'kindly' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lately' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'luckily' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'nearly' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'obviously' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'only' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'politely' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'probably' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'quietly' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'really' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'recently' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'regularly' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'seriously' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'slowly' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'suddenly' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'successfully' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'well' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wisely' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'yet (not yet)' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'abroad' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ahead' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'alike' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'anywhere' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'back (return)' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'everywhere' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'everyday' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'nowhere' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'offline' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'outside (place)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'somewhere' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'together' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'upstairs' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'downstairs' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'apart' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'briefly' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'constantly' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'directly' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'enormously' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'exactly (time)' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'extremely fast' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'firmly' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'instantly' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mainly' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mostly' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'naturally' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'normally' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'occasionally' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'properly' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'quickly' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rapidly' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rarely (formal)' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'recently (past)' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'silently' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'simply' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'slightly' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'smoothly' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'softly' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'somehow' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'strongly' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'suddenly (weather)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'totally' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'truly' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'typically' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'unfortunately' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'urgently' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'usually (routines)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'widely' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'willingly' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rude' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'selfish' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sensible' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sensitive' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stubborn' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'patient (person)' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'reliable' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'humble' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cheerful' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'confident' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'polite request' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'at least' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'at once' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'at last' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'in time' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'as well' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'as well as' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'more and more' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'over and over' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'step by step' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'day by day' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'little by little' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stand up' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'look for' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'look at' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'look after' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'look forward to' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'look up (word)' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'put on' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take off (clothes)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take off (plane)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'turn up (volume)' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'turn down (volume)' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'turn down (offer)' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get on (bus)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get off (bus)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get in (car)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get out of (car)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get back (home)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get up (prices)' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'give up' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'give back' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'give away' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'come back' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'come in' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'come on' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'come over' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'come up with' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'go back' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'go on' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'go over' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'run out of' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'run into' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'put away' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'put down' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'put up with' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pick up (object)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pick up (someone)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pick up (language)' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'find out' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'throw away' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'write down' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'clean up' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'eat out' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fill in (form)' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get along with' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get to know' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get lost' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get better' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get ready' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'grow out of' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hold on (phone)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hang up (phone)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'call back' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'check in (hotel)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'check out (hotel)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'set off (journey)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take off (time)' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'break down (car)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bring up (children)' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bring back (memories)' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'care for (like)' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'carry on' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'clear up (weather)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'drop off (sleep)' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'end up' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fall over' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fall asleep' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'figure out' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fill up (tank)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get on with' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'give in' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hand in' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hang out' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'keep on (doing)' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'look out (danger)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'look up to' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make up (story)' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make up (reconcile)' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pass away' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pay back' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'point out' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'put off' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'run away' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'show around' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'show off' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sort out' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'switch on' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'switch off' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take after' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take back (words)' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'try on' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'turn around' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'warm up' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wash up (dishes)' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'work out (gym)' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'work out (solve)' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ask for' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'belong to' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'blow up (inflate)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'break up (couple)' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bring up (topic)' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'call off (event)' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'carry out (plan)' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'come across' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'come from' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'count on' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'deal with' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'do without' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fall behind' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get over (illness)' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'go through (documents)' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hold up (traffic)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'keep up with' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'let down (someone)' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'live up to' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'look into' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make out (see)' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pass on (information)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'put up (tent)' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'set up (business)' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'show up (arrive)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sort through' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stand for (mean)' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take over' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take up (space/hobby)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tear up (paper)' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'think over' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'throw up (sick)' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'try out (test)' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'turn into' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'turn up (appear)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wear out' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wipe up (spill)' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'back up (data)' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'log in' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'log out' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sign up' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'opt out' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'scroll down' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'zoom in' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cut down (on)' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'set aside' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'see off (trip)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'slow down' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'speed up' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'split up' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stay up' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'career' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'company' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'boss' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'employee' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'employer' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'colleague' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'manager' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'salary' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wage' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'interview (meeting)' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cv / resume' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'application' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'experience' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'meeting' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'deadline' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'project' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'report' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'schedule' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shift' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'overtime' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'promotion' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'retirement' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'unemployment' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'applicant' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'colleague (teamwork)' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'internship' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'workshop (training)' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'business' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'profit' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'loss' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'card (bank)' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'loan' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'debt' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tax' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'economy' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'investment' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'invoice' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'contract' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'deal (agreement)' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'product' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'service' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'quality' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'supply' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'demand' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bosses and staff' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'apply for a job' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'job interview' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'full-time' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'part-time' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make money' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'run a business' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sign a contract' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pay a bill' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make a deal' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'do business' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'work hard' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'earn a living' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'look for work' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'start a career' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'gain experience' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'meet a deadline' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'attend a meeting' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take notes' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make a report' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pay taxes' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'open an account' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'save money' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'spend money on' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'engineer' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lawyer' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'accountant' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'driver' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'farmer' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'builder' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tailor' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cashier' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'secretary' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'programmer' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'photographer' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'chef' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'architect' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'judge' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'electrician' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'plumber' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pilot' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'salesperson' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'vet (animal doctor)' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'librarian' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'translator' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'businessman' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'partner' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'client' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'office hours' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'business trip' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make an appointment' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'work from home' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'on duty' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'business plan' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make a profit' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'raise prices' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'customer service' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'team leader' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make a decision' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'work experience' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get promoted' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lose your job' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fill out a form' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'go on strike' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'apply for a visa' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'do paperwork' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make a living' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take on (responsibility)' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'work overtime' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'be in charge of' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'airport' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'train' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bus' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ticket' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'passport' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'luggage' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'suitcase' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'guesthouse' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'flight' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'passenger' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'platform' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bicycle' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'motorbike' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'truck' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'taxi (car)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ship' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'journey' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'trip' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tourist' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'border' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'journey (long)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'round trip' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'single ticket' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'book a room' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take a taxi' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'miss the flight' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sightseeing' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'computer' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'laptop' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'screen' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'keyboard' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mouse (computer)' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'printer' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'email' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'password' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'file' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'app (application)' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'battery' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'charger' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wireless' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'digital' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'software' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'device' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'screen time' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'social media' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'message' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'phone call' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'conversation' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'contact' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'nature' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tree' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'flower' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mountain' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'river' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lake' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sea' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sky' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'star' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sun' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'moon' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rain' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'snow' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wind' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cloud' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'weather' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'animal' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bird' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'horse' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sheep' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'camel' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'forest' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'desert' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'planet' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'earth' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pollution' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'plastic' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'recycle' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'protect the environment' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'save energy' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'climate' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'global warming' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'solar energy' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'degree (temperature)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'forecast' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'temperature' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'spring' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'summer' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'autumn' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'winter' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sunny' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cloudy' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rainy' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'snowy' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'windy' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'foggy' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'freezing' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mild' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'check the weather' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get wet' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'heavy rain' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'clear sky' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'natural' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'electric' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'smart (phone/device)' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'battery life' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'text message' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'video call' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'email address' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'search engine' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'download' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'upload' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'click' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'charge' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'install' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'update' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'share (online)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'post (online)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'follow (account)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'block (user)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'camping' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hiking' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'picnic' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'can (ability)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'can (permission)' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'could (polite)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'could (past ability)' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'may (possibility)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'might (possibility)' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'must (obligation)' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'must not' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'should (advice)' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'should not' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'have to (necessity)' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'need to' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'would (polite request)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'would like' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shall (suggestion)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ought to' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make friends' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make a mistake' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make progress' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make an effort' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make fun of' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make sense' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take a photo' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take a break' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take part in' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take place' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take care' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take it easy' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pay attention' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pay a visit' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'do your best' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'do homework' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'do the shopping' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'do sports' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get better (at)' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get angry' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get in touch' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get used to' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'have fun' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'have a good time' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'have a rest' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'have a look' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'have in common' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'as soon as possible' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'in my opinion' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'by the way' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'for example' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'for free' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'in advance' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'in the end' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'at the moment' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'once a week' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'the day after tomorrow' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'the day before yesterday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'from time to time' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'right now' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'so far' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'at first' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'long time no see' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'as a matter of fact' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'keep in touch' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'it depends' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'no problem' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'what''s up' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'good luck' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'well done' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'never mind' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'conversation (deep)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'phone number' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'message (verb)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'greet' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'chat' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'announce' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'express' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'suggest' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'deny' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'compliment' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'message (noun, long)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'greeting' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'voice message' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'notification' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'contact list' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'in person' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'body language' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'small talk' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get a message' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make a call' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hang out (online)' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'go viral' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'give feedback' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'spread the word' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'keep a secret' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tell the truth' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tell a lie' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'say sorry' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ask a question' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'change the subject' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'alarm' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'appointment' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bookshelf' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'broom' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bucket' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'candle' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'chalk' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'clock (wall)' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cupboard' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cushion' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'drawer' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dustbin' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'envelope' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'eraser' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'garage' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'gift' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'gloves' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hammer' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'handbag' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'handle (door)' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'helmet' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'housework' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'iron (appliance)' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'jar' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'jug' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'letter' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'locker' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'magazine' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mailbox' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mug' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'newspaper' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pan (frying)' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'paper' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pencil case' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'perfume' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pocket' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'purse' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'radio' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ring (jewelry)' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ruler' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'saucepan' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'scissors' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stamp' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tap' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'toothpaste' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'toy' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tray' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'umbrella' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'watch (wrist)' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'window sill' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'soap (bar)' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'drinking water' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'achievement' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'advice' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'agreement' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'attention' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'attitude' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'benefit' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'brain' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'breath' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'budget' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'challenge' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'choice' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'confidence' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'congratulations' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'courage' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'decision' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'design' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'destination' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'disaster' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'discipline' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'discussion' and t.slug = 'communication'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'distance' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'document' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'effort' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'electricity' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'equipment' and t.slug = 'technology'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'essay' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'experiment' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'expert' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'feedback' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'festival' and t.slug = 'culture-traditions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'freedom' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'goal' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'government' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'graduate' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'habit' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'happiness' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'brilliant' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'common' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'convenient' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'crazy' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'eager' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'essential' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fantastic' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'favourite' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fluent' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'foreign' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'grateful' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'harmful' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ideal' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'independent' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'intelligent' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'jealous' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'medical' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'necessary' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ordinary' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'painful' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'peaceful' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'popular' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'positive' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'possible' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'precious' and t.slug = 'business-finance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'private' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'professional' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'public' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'quick' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'real' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'reasonable' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'simple' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sincere' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'similar' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'strange' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'suitable' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tasty' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tough' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'traditional' and t.slug = 'culture-traditions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'typical' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ugly' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'useless' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'various' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'willing' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wild' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'beyond' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'besides' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'despite' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'except' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'per' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'throughout' and t.slug = 'environment'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'via' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'within' and t.slug = 'work-careers'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'even though' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'in case' and t.slug = 'travel-transport'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'so that' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'though' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'whereas' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'once (when)' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'either...or' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mine' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'yours' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hers' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ours' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'theirs' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'whose (belonging)' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'such' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'half' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);

commit;
