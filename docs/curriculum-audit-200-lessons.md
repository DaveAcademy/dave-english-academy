# Curriculum Quality Audit — All 200 Lessons (Dave English Academy)

**Date:** 2026-12-06 · **Scope:** all 200 lessons · **Method:** read-only. Evidence: 100 Production PDFs downloaded and text-extracted (100/100 successful, none skipped), 100 structured lesson JSON files (source of the 101-200 PDFs), 1,818 vocabulary rows (938 from the Production snapshot + 880 from the JSONs), grammar extracted from every lesson, first-occurrence vocabulary-overlap analysis across all 200 lessons, and the live Production curriculum table (hash-verified). Sampled lessons were read in full, not from titles.

## A. Executive summary

The curriculum is a **single continuous 200-lesson ladder**, not four 50-lesson blocks. Its authored architecture, established from the PDFs' own level stamps, the JSON band fields, and content analysis:

| Lessons | Materials label | JSON band | Content CEFR | Task-level mapping |
|---|---|---|---|---|
| 1-40 | LEVEL A (L13 mis-stamped LEVEL B) | — | A1 Beginner | **Level D (A1)** |
| 41-80 | LEVEL B | — | A2 Elementary | **Level A (A2)** |
| 81-140 | LEVEL C | b1cons (101-120), b1strong (121-140) | B1 Intermediate | **Level B (B1)** |
| 141-200 | **LEVEL D — wrong stamp (beginner label on the hardest content)** | b2bridge (141-160), b2found (161-180), b2conf (181-200) | B2 Upper-Intermediate | **Level C (B2)** |

**Overall: the content arc from A1 to B2 is genuinely sound.** Grammar is introduced in a broadly logical order, vocabulary is topic-appropriate and bilingual-supported, every 10th lesson recycles (Speaking Circle / Workshop), and the B2 bands contain real B2 grammar (causatives, impersonal passives, nominalisation, cleft sentences, mixed conditionals, register control). The problems are concentrated in **labelling and duplication, not in the teaching arc**:

1. **CRITICAL — inverted level stamps:** every PDF for L141-200 is stamped **"LEVEL D"**, which the app itself (`level_labels`) defines as the **beginner** tier (key A1 = "Level D"). The hardest 60 lessons announce themselves as beginner material, and the stamp sequence reads A → B → C → C → D (backwards).
2. **HIGH — three genuine grammar duplications** inside 101-200: L132 ≡ L161 (past modals of deduction, identical content 29 lessons apart), L162 ≈ L195 (modal perfects), L169 ≈ L190 (participle clauses).
3. **HIGH — the full Second Conditional is never taught.** Only the fixed chunk "If I were you, I would..." appears (L97); the Third (L138) and Mixed (L177) conditionals later presuppose a system that was never built.
4. **MEDIUM — sequencing slips:** zero conditional (L104) after first conditional (L86); Present Continuous (L49) after Past Simple (L41-42); articles systematised only at L114; plain will-future never gets a dedicated lesson.
5. **MEDIUM — vocabulary recycling rises** from 13.6% (L1-40) to ~26% (later bands) while new-word throughput falls; several role-plays re-teach the same lexis with zero new words (L34, L37, L47, L88).

**Verdict: CONDITIONAL PASS.** Students can realistically progress A1 → B2 on this ladder. The required corrections are labelling and content-substitution fixes, not restructuring.

## B. Level-by-level assessment

### Level D — A1 Beginner (L1-40, stamped "LEVEL A")
- **Grammar:** am/is → imperatives → wh-questions → can/can't (L10) → have/has (L13) → possessives → present simple routines (L21) → there is/are (L29-31) → prepositions (L34) → prices (L39). Correct A1 scope and order, with two exceptions noted below.
- **Vocabulary:** 398 entries, 13.6% repeat rate (lowest in the curriculum); concrete, high-frequency, thematically grouped (family, house, food, town). Appropriately easy.
- **Materials:** 7-11 pages, avg sentence length 7-9 words, bilingual examples throughout, match-the-pairs and translation quizzes. Difficulty ratings: consistently 3 (appropriate).
- **Issues:** L13 mis-stamped LEVEL B; L33/34/37 recycle the house/town lexis heavily; L40's review is titled "Elementary Review" although it reviews A1 content.
- **D → A transition (L40 → 41):** clean. Present-simple mastery → Past Simple is a natural next step. L40 explicitly reviews before the block change.

### Level A — A2 Elementary (L41-80, stamped "LEVEL B")
- **Grammar:** Past Simple regular/irregular (41-42) → quantifiers (43-44) → Present Continuous (49) → going to (50) → comparatives (51) → superlatives (65) → frequency adverbs (57) → should/must/have to (69/74/78). Correct A2 scope; one ordering slip (Present Continuous after Past Simple).
- **Vocabulary:** 354 entries, 20.3% repeat rate; jobs, travel, health, free time — appropriate widening.
- **Exercises:** controlled → role-play progression present (L47 supermarket role-play, L75 clinic role-play); reading passages ("A Busy Day", "First Flight") are length- and level-appropriate.
- **Issues:** L47 and L34/37 teach role-plays with zero new lexis; L60/80 review titles use inconsistent CEFR names ("Pre-Intermediate Review", "Strong A2 Review" for the same band); plain will-future never explicitly taught.
- **A → B transition (L80 → 81):** good. "Strong A2 Review" then Technology/Present Perfect is a believable B1 onset.

### Level B — B1 Intermediate (L81-140, stamped "LEVEL C")
- **Grammar (old 20 + new 40):** Present Perfect (81) → opinions/agree-disagree (83-84) → First Conditional (86) → Past Continuous (92) → second-conditional advice chunk (97) → then for/since (101), verb patterns (102), question tags (103), zero conditional (104), so/such (109), relative clauses (110/135/136), used to (113), articles (114), phrasal verbs (115), PP-vs-Past-Simple (116), just/already/yet (119), Present Perfect Continuous (121), Future Continuous (122), Past Perfect (123-124), passives (125-126), reported speech (129-130), deduction (131-132), although/however (137), Third Conditional (138). This is a complete, well-sequenced B1 grammar load — the strongest part of the curriculum.
- **Vocabulary:** 366 entries across 60 lessons, 25% repeat rate — the repeat rate is now material (opinion/agree/disagree taught three times at L83/84/88).
- **Issues:** zero-after-first conditional ordering; missing full Second Conditional; L88's third pass over opinion lexis; L114 articles very late; L138 Third Conditional is demanding for the band (rating 4).
- **B1 → B2 transition (L140 → 141):** well designed — b1strong ends with narrative/linking work; b2bridge opens with persuasion and future-perfect register.

### Level C — B2 Upper-Intermediate (L141-200, stamped "LEVEL D" — mislabel)
- **Grammar:** Future Perfect (142) → few/little quantifiers (143) → would rather/prefer (144) → causative have/get (145) → verb+preposition (148) → signposting (150) → trend language (151) → impersonal passives (152) → passive with modals (156) → purpose clauses (157) → future passive (158) → modal perfects (162) → reporting verbs (163) → passive+preposition chains (164) → whereas/while (165) → gerund subjects (166) → participle clauses (169/190) → seem/appear (170) → collocations (171) → idioms (172) → cleft sentences (175) → nominalisation (176) → mixed conditionals (177) → report register (178) → be about to (181) → wish + would (182) → be bound to (183) → unless/provided (184) → cohesive devices (185) → be supposed to (189) → hedged requests (191) → it is considered (192) → register review (196). Authentic B2.
- **Vocabulary:** 700 entries; includes genuine B2 items (nominalisation frames, hedging, register pairs) — quality high, but throughput is the lowest of the ladder (new-word rate falls to ~8/lesson counting 6-item workshop lessons).
- **Issues:** the LEVEL D stamp (critical); L161/190/195 recycle earlier grammar; cohesion language taught a fourth time at L185.

## C. Complete lesson table (200 rows)

| L# | Level (stamp/band) | Task level | Title | Grammar focus | Vocab (repeats) | Rating | Finding |
|---|---|---|---|---|---|---|---|
| 1 | LEVEL A | D (A1) | Hello! Nice to Meet You | 5 sentences with "My name is/I am" · | 12 (0) | 3 |  |
| 2 | LEVEL A | D (A1) | How Old Are You? | 5 sentences with "I am ... years old" · | 12 (0) | 3 |  |
| 3 | LEVEL A | D (A1) | Colors All Around | 5 sentences with "It is..." · | 12 (0) | 3 |  |
| 4 | LEVEL A | D (A1) | Classroom Language | 5 imperative sentences · | 12 (0) | 3 |  |
| 5 | LEVEL A | D (A1) | Numbers 20-100 and More | 5 sentences with "How many" · | 12 (0) | 3 |  |
| 6 | LEVEL A | D (A1) | Asking Questions - The Toolbox | 5 questions with wh-words · | 12 (0) | 3 |  |
| 7 | LEVEL A | D (A1) | Numbers & Colors Games Day | there are | 6 (0) | 3 |  |
| 8 | LEVEL A | D (A1) | Speaking Circle: Introducing Yourself | Question | 6 (0) | 3 |  |
| 9 | LEVEL A | D (A1) | Animals | 5 sentences with "It is a/an..." · | 12 (0) | 3 |  |
| 10 | LEVEL A | D (A1) | Can You...? - Abilities | 5 sentences with "I can / I can't" · | 12 (0) | 3 |  |
| 11 | LEVEL A | D (A1) | Where Are You From? | 5 sentences with "I am from / I live in" · | 12 (2) | 3 |  |
| 12 | LEVEL A | D (A1) | My Family | 5 sentences with "This is my/his/her..." · | 12 (0) | 3 |  |
| 13 | LEVEL A | D (A1) | Have / Has - Describing Possessions | 5 sentences with have/has (positive, question, negative) · | 12 (5) | 2 | Label wrong. PDF stamped LEVEL B while L12/L14 are LEVEL A (label defect); have/has content itself is correctly A1-early and well-built |
| 14 | LEVEL A | D (A1) | Days and Months | 5 sentences with "today is/tomorrow is" · | 12 (0) | 3 |  |
| 15 | LEVEL A | D (A1) | Describing People - Adjectives | 5 sentences with "He/She is..." · | 12 (2) | 3 |  |
| 16 | LEVEL A | D (A1) | All About Me - My Introduction | 5 sentences with "I like..." · | 12 (3) | 3 |  |
| 17 | LEVEL A | D (A1) | Family Tree Workshop | today! Just reuse "my/his/her" with the new family words. Bugun yangi qoida yo'q - faqat oldingi qoidani ishlatamiz. Dave English Academy · Lesson 17  | 6 (0) | 3 |  |
| 18 | LEVEL A | D (A1) | Speaking Circle: All About My Family | (practice/homework focus) | 6 (1) | 3 |  |
| 19 | LEVEL A | D (A1) | My School | 5 sentences with "This is my..." and "I have..." · | 12 (0) | 3 |  |
| 20 | LEVEL A | D (A1) | Speaking Circle: All About My Life | (practice/homework focus) | 6 (1) | 3 |  |
| 21 | LEVEL A | D (A1) | Daily Routine | 5 sentences about your daily routine with times · Reading: re-read "My Day" and answer the 5 questions in full sentences · | 12 (0) | 3 |  |
| 22 | LEVEL A | D (A1) | Telling the Time | write 5 clock times in words (o'clock, half past, quarter past/to) · Reading: re-read "Aziz's School Day" and answer the questions in full sentences · | 12 (0) | 3 |  |
| 23 | LEVEL A | D (A1) | Food and Drinks | 5 sentences with "I like / I don't like" · Reading: re-read "Malika's Breakfast" and answer the questions in full sentences · | 12 (0) | 3 |  |
| 24 | LEVEL A | D (A1) | At the Restaurant | 5 sentences with "Can I have...?" or "I'd like..." · Reading: re-read the restaurant text and answer the questions in full sentences · | 12 (0) | 3 |  |
| 25 | LEVEL A | D (A1) | Shopping for Clothes | 5 sentences with "this/that/these/those" · Reading: re-read "Shopping with Mom" and answer the questions in full sentences · | 12 (0) | 3 |  |
| 26 | LEVEL A | D (A1) | Weather and Seasons | write 4 sentences, one for each season, with weather · Reading: re-read "My Favorite Season" and answer the questions in full sentences · | 12 (0) | 3 |  |
| 27 | LEVEL A | D (A1) | Action Games Workshop | today! Just reuse "can/can't" with the new action words. Bugun yangi qoida yo'q - faqat oldingi qoidani ishlatamiz. Dave English Academy · Lesson 27 P | 6 (0) | 3 |  |
| 28 | LEVEL A | D (A1) | Speaking Circle: My Day | (practice/homework focus) | 6 (0) | 3 |  |
| 29 | LEVEL A | D (A1) | My House | 5 sentences with "There is/There are" · Reading: re-read "My House" and answer the questions in full sentences · | 12 (0) | 3 |  |
| 30 | LEVEL A | D (A1) | Furniture | 5 sentences about your room with 'There is / There are' · Reading: re-read 'My Dream Room' and answer the 4 questions in full sentences · | 10 (2) | 3 |  |
| 31 | LEVEL A | D (A1) | Where Is It? | 5 questions with 'Where is/are' + answers · Reading: re-read 'Ben's Room', answer the 4 questions · | 8 (1) | 3 |  |
| 32 | LEVEL A | D (A1) | My Neighborhood | 5 sentences about places near your home (near/far from) · Reading: re-read 'My Street', answer 3 questions · | 10 (2) | 3 |  |
| 33 | LEVEL A | D (A1) | Design Your Room Workshop | there is, there are, Question | 6 (5) | 2 | 5/6 vocab repeats L30 (sofa, wardrobe, lamp, mirror); low new load |
| 34 | LEVEL A | D (A1) | Prepositions | 6 sentences with different prepositions about your room · Reading: re-read 'Where Is Everything?', answer 4 questions · | 10 (7) | 2 | 7/10 vocab repeats L31 (in, on, under, next to re-taught); prepositions recycled without extension |
| 35 | LEVEL A | D (A1) | Describing a Room | 6 sentences describing a room (use prepositions) · Reading: re-read 'Anna's Living Room', answer 4 questions · | 10 (4) | 3 |  |
| 36 | LEVEL A | D (A1) | Giving Directions | write 5 direction sentences · Reading: re-read 'A Trip to the Library' · | 10 (0) | 3 |  |
| 37 | LEVEL A | D (A1) | City Map Workshop | (practice/homework focus) | 6 (6) | 2 | 6/6 vocab repeats L36/L32 (map, street, corner, turn left); no new lexis |
| 38 | LEVEL A | D (A1) | Speaking Circle: My House and Town | there is, Prepositions, Question | 6 (6) | 3 |  |
| 39 | LEVEL A | D (A1) | Big Numbers and Prices | 5 'How much...?' questions + answers · Reading: re- read 'The Market', answer 3 questions · | 10 (4) | 3 |  |
| 40 | LEVEL A | D (A1) | Speaking Circle: Elementary Review | there is, Question | 6 (3) | 3 | Titled 'Elementary Review' but reviews the A1-beginner block (L1-40) — CEFR naming confusion in old block |
| 41 | LEVEL B | A (A2) | Past Simple: Regular Verbs | 6 sentences about your yesterday · Reading: re-read 'A Busy Day', answer 4 questions · | 10 (0) | 3 |  |
| 42 | LEVEL B | A (A2) | Past Simple: Irregular Verbs | 6 sentences with irregular pasts · Reading: re-read 'A Weekend Visit' · | 10 (0) | 3 |  |
| 43 | LEVEL B | A (A2) | Food and Quantities | 6 sentences with some/any about food at home · Reading: re-read 'The Shopping List' · | 10 (6) | 3 |  |
| 44 | LEVEL B | A (A2) | How Many / How Much | 6 how many/how much questions + answers · Reading: re-read 'At the Market' · | 10 (0) | 3 |  |
| 45 | LEVEL B | A (A2) | At the Supermarket | write a shopping dialogue · Reading: re- read 'A Quick Shopping Trip' · | 10 (2) | 3 |  |
| 46 | LEVEL B | A (A2) | Jobs and Occupations | 6 questions + answers about jobs · Reading: re-read 'People in My Family' · | 10 (1) | 3 |  |
| 47 | LEVEL B | A (A2) | Supermarket Role-Play Workshop | (practice/homework focus) | 6 (6) | 2 | 6/6 vocab repeats L45 (basket, cashier, receipt, aisle); role-play adds practice, zero new words |
| 48 | LEVEL B | A (A2) | Speaking Circle: Talking About Yesterday | (practice/homework focus) | 6 (1) | 3 |  |
| 49 | LEVEL B | A (A2) | Present Continuous | 6 sentences about actions now · Reading: re-read 'A Busy Park' · | 10 (0) | 3 | Present Continuous taught AFTER Past Simple (L41-42) — non-canonical order; content itself fine |
| 50 | LEVEL B | A (A2) | Making Plans | 6 'going to' sentences · Reading: re-read 'Weekend Plans' · | 10 (1) | 3 |  |
| 51 | LEVEL B | A (A2) | Comparing Things | 6 comparative sentences · Reading: re- read 'Two Cities' · | 10 (0) | 3 |  |
| 52 | LEVEL B | A (A2) | Free Time Activities | 6 sentences with like/love/enjoy · Reading: re-read 'My Free Time' · | 10 (3) | 3 |  |
| 53 | LEVEL B | A (A2) | Making Invitations | write an invitation + answer · Reading: re- read 'The Invitation' · | 10 (3) | 3 |  |
| 54 | LEVEL B | A (A2) | Weekend Plans Workshop | going to, there is | 6 (2) | 3 |  |
| 55 | LEVEL B | A (A2) | Speaking Circle: My Free Time | (practice/homework focus) | 6 (4) | 3 |  |
| 56 | LEVEL B | A (A2) | My Weekend | 8-sentence weekend story · Reading: re-read 'A Perfect Weekend' · | 6 (1) | 3 |  |
| 57 | LEVEL B | A (A2) | Adverbs of Frequency | 6 habit sentences with frequency adverbs · Reading: re-read 'My Morning Routine' · | 10 (7) | 3 |  |
| 58 | LEVEL B | A (A2) | A Typical Week | 7-sentence typical week · Reading: re-read 'Aziz's Week' · | 10 (4) | 3 |  |
| 59 | LEVEL B | A (A2) | Plan a Weekend Trip | going to, Comparative | 8 (1) | 3 |  |
| 60 | LEVEL B | A (A2) | Speaking Circle: Pre-Intermediate Review | Future, going to, Comparative | 6 (1) | 3 | Titled 'Pre-Intermediate Review' — third different CEFR name used inside the LEVEL B band (Elementary/Pre-Intermediate/Strong A2) |
| 61 | LEVEL B | A (A2) | Holidays and Celebrations | 6 sentences about your favourite holiday · Reading: re-read 'Nowruz in Our Home' · | 10 (3) | 3 |  |
| 62 | LEVEL B | A (A2) | Travel and Transport | 6 sentences about travelling · Reading: re- read 'To Samarkand by Train' · | 10 (1) | 3 |  |
| 63 | LEVEL B | A (A2) | At the Airport and Station | write the airport dialogue · Reading: re-read 'First Flight' · | 10 (0) | 3 |  |
| 64 | LEVEL B | A (A2) | Describing a Trip | write a trip paragraph · Reading: re-read 'A Day in Khiva' · | 10 (0) | 3 |  |
| 65 | LEVEL B | A (A2) | Comparing Cities | 6 comparisons + superlatives · Reading: re-read 'Two Lives' · | 10 (1) | 3 |  |
| 66 | LEVEL B | A (A2) | Cultural Traditions | 6 sentences about traditions · Reading: re- read 'An Uzbek Wedding' · | 10 (2) | 3 |  |
| 67 | LEVEL B | A (A2) | Class Trip Workshop | Comparative | 6 (1) | 3 |  |
| 68 | LEVEL B | A (A2) | Speaking Circle: Holiday | (practice/homework focus) | 6 (0) | 3 |  |
| 69 | LEVEL B | A (A2) | Healthy Habits | 6 should/shouldn't sentences · Reading: re-read 'A Healthier Me' · | 10 (1) | 3 |  |
| 70 | LEVEL B | A (A2) | Feelings and Emotions | 6 sentences about feelings + because · Reading: re- read 'A Big Surprise' · | 10 (3) | 3 |  |
| 71 | LEVEL B | A (A2) | Body Parts | 6 sentences with 'my/her + part' + hurts · Reading: re-read 'Football Injury' · | 10 (0) | 3 |  |
| 72 | LEVEL B | A (A2) | Health Problems | 6 sentences about symptoms + advice · Reading: re-read 'Lola's Sick Day' · | 10 (2) | 3 |  |
| 73 | LEVEL B | A (A2) | At the Doctor's | write the doctor-patient dialogue · Reading: re- read 'A Visit to the Doctor' · | 10 (0) | 3 |  |
| 74 | LEVEL B | A (A2) | Emergencies | 5 safety rules with must/mustn't · Reading: re-read 'The Quick Decision' · | 10 (1) | 3 |  |
| 75 | LEVEL B | A (A2) | Clinic Role-Play Workshop | (practice/homework focus) | 6 (4) | 3 |  |
| 76 | LEVEL B | A (A2) | Speaking Circle: Health | (practice/homework focus) | 6 (4) | 3 |  |
| 77 | LEVEL B | A (A2) | Career Dreams | 6 sentences about your dream job · Reading: re-read 'Three Dreams' · | 10 (1) | 3 |  |
| 78 | LEVEL B | A (A2) | At Work | 6 sentences with have to · Reading: re-read 'A Nurse's Day' · | 10 (1) | 3 |  |
| 79 | LEVEL B | A (A2) | Job Interview Workshop | Question | 10 (2) | 3 |  |
| 80 | LEVEL B | A (A2) | Speaking Circle: Strong A2 Review | (practice/homework focus) | 6 (2) | 3 |  |
| 81 | LEVEL C | B (B1) | Technology | 6 Present Perfect sentences · Reading: re- read 'My Phone and Me' · | 10 (0) | 3 |  |
| 82 | LEVEL C | B (B1) | Social Media | 5 safety rules · Reading: re-read 'A Safe Account' · | 10 (1) | 3 |  |
| 83 | LEVEL C | B (B1) | Giving Opinions | 6 opinion sentences with reasons · Reading: re-read 'Books or Films?' · | 10 (1) | 3 |  |
| 84 | LEVEL C | B (B1) | Agreeing and Disagreeing | 4 agree/disagree sentences · Reading: re- read 'A School Discussion' · | 10 (5) | 3 |  |
| 85 | LEVEL C | B (B1) | Environment | 5 eco suggestions · Reading: re-read 'The River That Was Clean' · | 10 (1) | 3 |  |
| 86 | LEVEL C | B (B1) | First Conditional | 6 first conditional sentences · Reading: re- read 'The Weather Test' · | 10 (4) | 3 |  |
| 87 | LEVEL C | B (B1) | Debate Workshop | Question | 10 (1) | 3 |  |
| 88 | LEVEL C | B (B1) | Speaking Circle: Opinions | Question | 6 (6) | 2 | 6/6 vocab repeats L83/L53/L87 (opinion, agree, disagree); third pass over same lexis |
| 89 | LEVEL C | B (B1) | City vs Countryside | 6 pros/cons sentences · Reading: re- read 'Where Is Home?' · | 10 (1) | 3 |  |
| 90 | LEVEL C | B (B1) | Global Cultures | 6 sentences about customs · Reading: re-read 'A Festival in My School' · | 10 (4) | 3 |  |
| 91 | LEVEL C | B (B1) | Famous People | 6 sentences about a famous person · Reading: re-read 'The Legend of Our School' · | 10 (2) | 3 |  |
| 92 | LEVEL C | B (B1) | Telling a Story | 6 Past Continuous sentences · Reading: re-read 'The Missing Key' · | 10 (3) | 3 |  |
| 93 | LEVEL C | B (B1) | Mini Documentary Workshop | Question | 8 (1) | 3 |  |
| 94 | LEVEL C | B (B1) | Speaking Circle: Storytelling | Past Simple, Question | 6 (2) | 3 |  |
| 95 | LEVEL C | B (B1) | Job Applications | write your own application · Reading: re- read 'A Successful Application' · | 10 (3) | 3 |  |
| 96 | LEVEL C | B (B1) | Email Writing | write a formal and an informal email · Reading: re-read 'A Teacher's Email' · | 10 (2) | 3 | Includes 'hello / hi' (first taught L1) in a C-band formal-email lesson; minor lexical redundancy |
| 97 | LEVEL C | B (B1) | Giving Advice | 6 'If I were you' sentences · Reading: re-read 'Ask the Teacher' · | 10 (3) | 3 |  |
| 98 | LEVEL C | B (B1) | Problems and Solutions | 6 problem-solution sentences · Reading: re-read 'The Crowded Bus Problem' · | 10 (6) | 3 |  |
| 99 | LEVEL C | B (B1) | Final Project Workshop | (practice/homework focus) | 10 (2) | 3 |  |
| 100 | LEVEL C | B (B1) | Final Presentations | Question | 6 (2) | 3 | Course-finale celebration (Level C label); students then continue to L200 — two graduation points create a mid-course ceremony effect |
| 101 | b1cons | B (B1) | Money and Banking | Use for + period (for two years) and since + starting point (since 2022) with the Present  | 10 (1) | 3 |  |
| 102 | b1cons | B (B1) | Online Shopping | After enjoy, finish, mind, avoid, suggest use -ing: *I enjoy shopping.* After want, need,  | 10 (5) | 3 |  |
| 103 | b1cons | B (B1) | When Online Shopping Goes Wrong | Question tags check information: positive sentence → negative tag, negative sentence → pos | 10 (2) | 3 |  |
| 104 | b1cons | B (B1) | Consumer Rights | Zero conditional = general truth or rule: If + present simple, present simple. *If you hav | 10 (1) | 3 | Zero conditional taught 18 lessons AFTER first conditional (L86) — order inverted vs complexity; content itself appropriate |
| 105 | b1cons | B (B1) | Comparing Products | Compare with not as + adjective + as (*Phone A is not as fast as Phone B*), the same as (* | 10 (1) | 3 |  |
| 106 | b1cons | B (B1) | At the Hotel | Use the Present Continuous for personal future arrangements: We are staying for three nigh | 10 (5) | 3 |  |
| 107 | b1cons | B (B1) | Travel Problems Workshop | (speaking/workshop — no new grammar by design) | 6 (3) | 3 |  |
| 108 | b1cons | B (B1) | Speaking Circle: Money and Me | (speaking/workshop — no new grammar by design) | 6 (4) | 3 |  |
| 109 | b1cons | B (B1) | Sports and Fitness | React and intensify: so + adjective (*The match was so exciting!*) and such + (a/an) + adj | 10 (0) | 3 |  |
| 110 | b1cons | B (B1) | Personality and Character | Define with relative clauses: who for people, which/that for things. *A person who helps o | 10 (2) | 3 |  |
| 111 | b1cons | B (B1) | Friendship and Relationships | Some verbs change meaning: stop + -ing = end an action (*stop arguing*), stop + to + verb  | 10 (3) | 3 |  |
| 112 | b1cons | B (B1) | Making Phone Calls | Indirect questions are politer. Direct: *Where is the office?* Indirect: Could you tell me | 10 (0) | 3 |  |
| 113 | b1cons | B (B1) | Past Habits | used to + verb = past habit or state that is not true now: *We used to play outside every  | 10 (3) | 3 |  |
| 114 | b1cons | B (B1) | Articles: a, an, the | a/an = one of many, first mention (*a beautiful city*). the = we both know which one, seco | 10 (3) | 3 | Article system (a/an/the) systematised only at L114 — very late for explicit rule-teaching; defensible as consolidation |
| 115 | b1cons | B (B1) | Everyday Phrasal Verbs | Separable phrasal verbs: the object can go after or inside — *turn the music down* / *turn | 10 (0) | 3 |  |
| 116 | b1cons | B (B1) | Films and Cinema | Present Perfect for experience without a time: *I have seen that film three times.* Past S | 10 (3) | 3 |  |
| 117 | b1cons | B (B1) | Film Review Workshop | (speaking/workshop — no new grammar by design) | 6 (3) | 3 |  |
| 118 | b1cons | B (B1) | Speaking Circle: Entertainment | (speaking/workshop — no new grammar by design) | 6 (3) | 3 |  |
| 119 | b1cons | B (B1) | TV and the News | just = a very short time ago; already = sooner than expected; yet = in negatives and quest | 10 (3) | 3 |  |
| 120 | b1cons | B (B1) | Speaking Circle: Consolidation 101-119 | (speaking/workshop — no new grammar by design) | 6 (2) | 3 |  |
| 121 | b1strong | B (B1) | Learning and Exams | Present Perfect Continuous = an activity over a period, still happening or very recent: Ho | 10 (2) | 3 |  |
| 122 | b1strong | B (B1) | University Life | Future Continuous = an action in progress at a future time: This time next year, I will be | 10 (2) | 3 |  |
| 123 | b1strong | B (B1) | Science and Discoveries | Past Perfect = the earlier of two past events: had + V3. *The scientists had finished the  | 10 (3) | 3 |  |
| 124 | b1strong | B (B1) | Space Exploration | Narrative mix: Past Perfect for background before the key event, Past Simple for the event | 10 (0) | 3 |  |
| 125 | b1strong | B (B1) | Wildlife and Conservation | Present Simple Passive = is/are + V3, when the action matters more than the doer: *Snow le | 10 (1) | 3 |  |
| 126 | b1strong | B (B1) | Natural Disasters | Past Simple Passive = was/were + V3: *The village was flooded. Hundreds were rescued.* Use | 10 (0) | 3 |  |
| 127 | b1strong | B (B1) | Newsroom Workshop | (speaking/workshop — no new grammar by design) | 6 (2) | 3 |  |
| 128 | b1strong | B (B1) | Speaking Circle: Our Changing World | (speaking/workshop — no new grammar by design) | 6 (3) | 3 |  |
| 129 | b1strong | B (B1) | News and Reporting | Reported speech (statements): said/said that + the tense moves one step back. *'I am tired | 10 (4) | 3 |  |
| 130 | b1strong | B (B1) | Reporting Questions and Orders | Reported questions lose the question form: *'Where do you live?' → She asked where I lived | 10 (1) | 3 |  |
| 131 | b1strong | B (B1) | Crime and Rules | Modals of deduction: must be = I'm sure it's true; might/could be = it's possible; can't b | 10 (0) | 3 |  |
| 132 | b1strong | B (B1) | Detective Stories | Deduction about the PAST: must have + V3 (sure it happened), might have + V3 (possible), c | 10 (1) | 3 | Past modals of deduction (must/might/can't have + V3) — appropriate B1-strong content |
| 133 | b1strong | B (B1) | Mystery Workshop | (speaking/workshop — no new grammar by design) | 6 (2) | 3 |  |
| 134 | b1strong | B (B1) | Speaking Circle: Books and Stories | (speaking/workshop — no new grammar by design) | 6 (1) | 3 |  |
| 135 | b1strong | B (B1) | Art and Artists | Defining relative clauses identify exactly which one: *The painter who made this was blind | 10 (1) | 3 |  |
| 136 | b1strong | B (B1) | Music and Musicians | whose shows possession in a relative clause: *a singer whose voice is amazing* (= his/her  | 10 (2) | 3 |  |
| 137 | b1strong | B (B1) | Film Reviews | although + clause and however (new sentence, comma) join contrasting ideas: *Although the  | 10 (5) | 3 |  |
| 138 | b1strong | B (B1) | Books and Reading | Third conditional = imaginary past: If + had + V3, would have + V3. *If I had read that bo | 10 (5) | 4 | Demanding. Third conditional is ambitious for b1strong; acceptable as receptive knowledge at band end but demanding |
| 139 | b1strong | B (B1) | Story Project Workshop | (speaking/workshop — no new grammar by design) | 6 (4) | 3 |  |
| 140 | b1strong | B (B1) | Speaking Circle: Strong B1 Review | (speaking/workshop — no new grammar by design) | 6 (2) | 3 |  |
| 141 | b2bridge | C (B2) | Advertising and Brands | persuade + object + to + verb (they succeeded) and convince + object + that / to (they agr | 10 (3) | 3 | Content yes / stamp wrong.  |
| 142 | b2bridge | C (B2) | Business and Start-ups | Future Perfect = completed by a future time: will have + V3. *By 2030, they will have open | 10 (1) | 3 | Content yes / stamp wrong.  |
| 143 | b2bridge | C (B2) | Budgets and Saving | few / a few with countables; little / a little with uncountables; plenty of and a great de | 10 (0) | 3 | Content yes / stamp wrong.  |
| 144 | b2bridge | C (B2) | Renting a Home | would rather + verb (I'd rather live alone) vs prefer + -ing / to + verb (I prefer walking | 10 (0) | 3 | Content yes / stamp wrong.  |
| 145 | b2bridge | C (B2) | House Repairs and DIY | Causative have/get something done = someone does it for you: *I had the tap repaired. / We | 10 (1) | 3 | Content yes / stamp wrong.  |
| 146 | b2bridge | C (B2) | Negotiation Workshop | (speaking/workshop — no new grammar by design) | 10 (3) | 3 | Content yes / stamp wrong.  |
| 147 | b2bridge | C (B2) | Speaking Circle: Money Talks | (speaking/workshop — no new grammar by design) | 6 (0) | 3 | Content yes / stamp wrong.  |
| 148 | b2bridge | C (B2) | Remote Work | Verb + preposition pairs stay together: depend on, deal with, apply for, belong to, wait f | 10 (3) | 3 | Content yes / stamp wrong.  |
| 149 | b2bridge | C (B2) | Teamwork and Leadership | Link ideas: although/however (contrast), therefore (result — new sentence, comma), despite | 10 (2) | 3 | Content yes / stamp wrong.  |
| 150 | b2bridge | C (B2) | Presentations and Public Speaking | Signposting language organises speech: *First of all... / Moving on to... / This brings me | 10 (2) | 3 | Content yes / stamp wrong.  |
| 151 | b2bridge | C (B2) | Describing Trends | Verbs of change + adverbs of manner: *Sales rose steadily. / Costs fell sharply.* Noun ver | 10 (0) | 3 | Content yes / stamp wrong.  |
| 152 | b2bridge | C (B2) | Statistics and Surveys | Impersonal passive = it + passive + that-clause: *It is believed that students read more o | 10 (0) | 3 | Content yes / stamp wrong.  |
| 153 | b2bridge | C (B2) | Data Story Workshop | (speaking/workshop — no new grammar by design) | 6 (2) | 3 | Content yes / stamp wrong.  |
| 154 | b2bridge | C (B2) | Speaking Circle: Numbers and Trends | (speaking/workshop — no new grammar by design) | 6 (4) | 3 | Content yes / stamp wrong.  |
| 155 | b2bridge | C (B2) | Travel and Tourism | Present Perfect Continuous (have been + -ing) = the activity over time; Present Perfect =  | 10 (2) | 3 | Content yes / stamp wrong.  |
| 156 | b2bridge | C (B2) | Cultural Heritage | Passive with modals = modal + be + V3: *Old tiles must be preserved. / Tickets can be boug | 10 (1) | 3 | Content yes / stamp wrong.  |
| 157 | b2bridge | C (B2) | Sustainable Living | Purpose clauses: in order to / to + verb (same subject) and so that + subject + can/would  | 10 (2) | 3 | Content yes / stamp wrong.  |
| 158 | b2bridge | C (B2) | Cities of Tomorrow | Future passive = will be + V3: *A new line will be opened in 2029. / Sensors will be insta | 10 (2) | 3 | Content yes / stamp wrong.  |
| 159 | b2bridge | C (B2) | City Project Workshop | (speaking/workshop — no new grammar by design) | 6 (1) | 3 | Content yes / stamp wrong.  |
| 160 | b2bridge | C (B2) | Speaking Circle: B2 Bridge Review | (speaking/workshop — no new grammar by design) | 6 (4) | 3 | Content yes / stamp wrong.  |
| 161 | b2found | C (B2) | Technology and AI | Past modals of deduction: must have + V3 (sure it happened), might/could have + V3 (possib | 10 (2) | 2 | Content yes / stamp wrong. CRITICAL repeat: re-teaches L132's grammar (must have/might have/can't have + V3) verbatim in a B2-foundation slot |
| 162 | b2found | C (B2) | Digital Privacy | Modal perfects judge the past: should have + V3 (it was right, you didn't), shouldn't have | 10 (2) | 3 | Content yes / stamp wrong.  |
| 163 | b2found | C (B2) | Media Literacy | Reporting verbs carry attitude: claim (unproven), admit (reluctantly true), deny (says it' | 10 (3) | 3 | Content yes / stamp wrong.  |
| 164 | b2found | C (B2) | Law and Justice | Passive + preposition chains describe the process: *be accused of theft, be charged with f | 10 (4) | 3 | Content yes / stamp wrong.  |
| 165 | b2found | C (B2) | Global Issues: Inequality | whereas / while contrast two facts in ONE sentence: *City schools have labs, whereas villa | 10 (2) | 3 | Content yes / stamp wrong.  |
| 166 | b2found | C (B2) | Volunteering and Community | Gerund as subject: *Volunteering builds skills.* And succeed in + -ing: *We succeeded in c | 10 (5) | 3 | Content yes / stamp wrong.  |
| 167 | b2found | C (B2) | Charity Project Workshop | (speaking/workshop — no new grammar by design) | 6 (1) | 3 | Content yes / stamp wrong.  |
| 168 | b2found | C (B2) | Speaking Circle: Global Citizens | (speaking/workshop — no new grammar by design) | 6 (5) | 3 | Content yes / stamp wrong.  |
| 169 | b2found | C (B2) | Memory and Learning | Participle clauses shorten sentences: Having + V3 (earlier action): *Having revised the li | 10 (2) | 3 | Content yes / stamp wrong. Participle clauses (Having + V3) — appropriate B2 |
| 170 | b2found | C (B2) | Body Language | seem to / appear to + verb = impressions, not facts: *He seems to be nervous. / She appear | 10 (3) | 3 | Content yes / stamp wrong.  |
| 171 | b2found | C (B2) | Collocations with Get, Take, Make | Collocations are fixed partnerships: make a decision/mistake/progress/noise, take a risk/p | 10 (0) | 3 | Content yes / stamp wrong.  |
| 172 | b2found | C (B2) | Idioms and Informal English | Idioms are fixed phrases: the words can't change (*a piece of cake*, never *a piece of pie | 10 (0) | 3 | Content yes / stamp wrong.  |
| 173 | b2found | C (B2) | Comedy Sketch Workshop | (speaking/workshop — no new grammar by design) | 6 (0) | 3 | Content yes / stamp wrong.  |
| 174 | b2found | C (B2) | Speaking Circle: Language and Culture | (speaking/workshop — no new grammar by design) | 6 (1) | 3 | Content yes / stamp wrong.  |
| 175 | b2found | C (B2) | Natural Wonders | Cleft sentences emphasise one part: What + clause + is/was + focus: *What surprises me is  | 10 (1) | 3 | Content yes / stamp wrong.  |
| 176 | b2found | C (B2) | Moments in History | Nominalisation packs actions into nouns for a formal, historical register: *people invente | 10 (4) | 3 | Content yes / stamp wrong.  |
| 177 | b2found | C (B2) | Turning Points and Regrets | Mixed conditionals cross time: past cause → present result (*If I had taken that job, I wo | 10 (0) | 3 | Content yes / stamp wrong. Mixed conditionals — demanding but appropriate for b2found |
| 178 | b2found | C (B2) | Research and Reports | Report register = impersonal passives + nominalisation + hedging: *It was found that... /  | 10 (6) | 3 | Content yes / stamp wrong.  |
| 179 | b2found | C (B2) | Research Project Workshop | (speaking/workshop — no new grammar by design) | 6 (0) | 3 | Content yes / stamp wrong.  |
| 180 | b2found | C (B2) | Speaking Circle: B2 Foundation Review | (speaking/workshop — no new grammar by design) | 6 (3) | 3 | Content yes / stamp wrong.  |
| 181 | b2conf | C (B2) | Life Plans and Milestones | be about to + verb = the very next moment: *Hurry — the ceremony is about to start.* on th | 10 (4) | 3 | Content yes / stamp wrong.  |
| 182 | b2conf | C (B2) | Dreams and Ambitions | wish + would = you want a change in someone/something else (often annoyance): *I wish my n | 10 (0) | 3 | Content yes / stamp wrong.  |
| 183 | b2conf | C (B2) | Careers of the Future | Calibrated predictions: be bound to = certain; be likely to / be unlikely to = probable/im | 10 (1) | 3 | Content yes / stamp wrong.  |
| 184 | b2conf | C (B2) | Ethics and Decisions | Conditional connectors: unless = if...not (*You can't grow unless you try*); provided that | 10 (2) | 3 | Content yes / stamp wrong.  |
| 185 | b2conf | C (B2) | Writing a Blog | Cohesive devices glue paragraphs: moreover / in addition (add), as a result / therefore (r | 10 (4) | 3 | Content yes / stamp wrong.  |
| 186 | b2conf | C (B2) | Creative Writing: Short Stories | Narrative toolkit: past simple for events, past continuous for background (*The rain was f | 10 (3) | 3 | Content yes / stamp wrong.  |
| 187 | b2conf | C (B2) | Debate Championship Workshop | (speaking/workshop — no new grammar by design) | 6 (0) | 3 | Content yes / stamp wrong.  |
| 188 | b2conf | C (B2) | Speaking Circle: Big Questions | (speaking/workshop — no new grammar by design) | 6 (0) | 3 | Content yes / stamp wrong.  |
| 189 | b2conf | C (B2) | Plans That Changed | Unfulfilled plans: be supposed to + verb (an arrangement/expectation that failed): *We wer | 10 (0) | 3 | Content yes / stamp wrong.  |
| 190 | b2conf | C (B2) | Travel Writing | Participle clauses for scenery keep prose light: *Built in 1780, the bridge still hums wit | 10 (2) | 2 | Content yes / stamp wrong. Participle clauses re-taught (L169 taught the same structure 21 lessons earlier); travel-writing application adds context only |
| 191 | b2conf | C (B2) | Emails Masterclass | Hedged requests for professional tone: *Could you...? / Would you mind + -ing? / I was won | 10 (1) | 3 | Content yes / stamp wrong.  |
| 192 | b2conf | C (B2) | Cross-Cultural Communication | It is considered + adjective (+ to verb) = what a culture judges: *Punctuality is consider | 10 (4) | 3 | Content yes / stamp wrong.  |
| 193 | b2conf | C (B2) | Capstone Project Workshop | (speaking/workshop — no new grammar by design) | 6 (1) | 3 | Content yes / stamp wrong.  |
| 194 | b2conf | C (B2) | Speaking Circle: My Learning Journey | (speaking/workshop — no new grammar by design) | 6 (4) | 3 | Content yes / stamp wrong.  |
| 195 | b2conf | C (B2) | Interview Masterclass | Modal perfects in self-review: *I should have researched the company. / I needn't have pan | 10 (6) | 2 | Content yes / stamp wrong. Modal perfects (should have / needn't have) re-teach L162's grammar in review framing; little new content |
| 196 | b2conf | C (B2) | The Final Portfolio | Register review across genres: informal (idioms, contractions), neutral (everyday clarity) | 10 (4) | 3 | Content yes / stamp wrong.  |
| 197 | b2conf | C (B2) | Mock Exam and Feedback Workshop | (speaking/workshop — no new grammar by design) | 6 (2) | 3 | Content yes / stamp wrong.  |
| 198 | b2conf | C (B2) | Speaking Circle: Gratitude and Goals | (speaking/workshop — no new grammar by design) | 6 (4) | 3 | Content yes / stamp wrong.  |
| 199 | b2conf | C (B2) | Graduation Project Workshop | (speaking/workshop — no new grammar by design) | 6 (0) | 3 | Content yes / stamp wrong.  |
| 200 | b2conf | C (B2) | Final Presentations and Next Steps | (speaking/workshop — no new grammar by design) | 6 (2) | 3 | Content yes / stamp wrong.  |

## D. Critical and high-priority problems

| # | Sev | Lesson(s) | Title | Issue | Evidence | Why it matters | Correction |
|---|---|---|---|---|---|---|---|
| 1 | **CRITICAL** | 141-200 | b2bridge/b2found/b2conf lessons (e.g. L150 Presentations and Public Speaking; L177 Mixed Conditionals) | Every PDF header is stamped **"LEVEL D"** — the app's beginner label (level_labels: key A1 = "Level D") | Extracted headers: L101-140 = "LEVEL C", L141-200 = "LEVEL D"; level_labels table | The hardest 60 lessons announce themselves as beginner material and the stamp order reads A→B→C→C→**D** (inverted); students and teachers cannot trust the printed level | Regenerate the 60 PDFs with a corrected band→label mapping (recommend stamping the band name — "B2 Bridge" etc. — instead of a LEVEL letter), then redeploy the PDFs to Storage |
| 2 | HIGH | 161 | Memory and Learning | Re-teaches L132's grammar (past modals of deduction: must have/might have/can't have + V3) verbatim | L132 rule: "Deduction about the PAST: must have + V3..."; L161 rule: "Past modals of deduction: must have + V3..." | A B2-foundation slot spends its grammar load on B1-strong material; students meet the identical rule twice | Replace L161's grammar with a genuine B2 point (e.g. "supposed to vs expected to" contrast or advanced passive reporting) or explicitly reframe as recycling with new practice |
| 3 | HIGH | 195 | Interview Masterclass | Re-teaches L162's modal perfects (should have/shouldn't have) in review framing | L162: "Modal perfects judge the past..."; L195: "Modal perfects in self-review..." | Second pass adds no new system; interview lesson loses a chance for interview-specific language (STAR answers, fielding questions) | Keep the interview topic; swap grammar to interview-specific exponents (I'd highlight..., what sets me apart...) |
| 4 | HIGH | 97 / 138 / 177 | Giving Advice / Debate Championship Workshop / Cross-Cultural Communication | The **full Second Conditional is never taught** — only the "If I were you" chunk (L97); Third (138) and Mixed (177) conditionals presuppose it | L97 teaches only "If I were you, I would + verb"; no lesson teaches "If + past, would + verb" as a system | Students reach Third and Mixed conditionals without the pattern they are built on | Extend L97 (or add a b1cons lesson) to teach the full second conditional with unreal present/future uses |
| 5 | HIGH | 13 | Have / Has — Describing Possessions | PDF stamped **LEVEL B** while neighbours L12/L14 are LEVEL A | Extracted headers: L12=A, L13=B, L14=A | The only mis-stamped lesson in the old block; breaks the clean A-block stamp range | Regenerate L13's PDF with the LEVEL A header |
| 6 | HIGH | 190 | Travel Writing | Re-teaches L169's participle-clause structure (Having + V3 → scenery participles) | L169: "Participle clauses shorten sentences: Having + V3"; L190: "Participle clauses for scenery: Built in 1780..." | 21 lessons apart, same structure; the B2-conf slot adds topic, not grammar | Either keep as explicit recycling with fresh contrastive practice (acceptable) or swap to a new B2 point (e.g. inversion after negative adverbials) |

## E. Repeated or overlapping topics

| Cluster | Lessons | Assessment |
|---|---|---|
| Money / shopping | L25, L39, L43-45, L47, L101-105 | Deliberate spiral (A1 buying → A2 quantities → B1 consumer rights); acceptable, but L101-105 re-encounters checkout/discount/receipt lexis — trim repeats |
| Opinions & debate | L83, L84, L87, L88, L141, L149, L165, L185 | Opinion lexis taught at L83/84 and again L88 (6/6 repeats); linking language taught 4x (L137, L149, L165, L185) — consolidate L185 against L149 |
| Travel & hotels | L62-64, L106-107, L155, L190 | Clean spiral with rising complexity — no action |
| Health | L69-76 | Single pass — no action |
| Work & careers | L46, L77-79, L95-96, L142, L148, L191, L195 | Good spiral; L195 should add new interview language (see D3) |
| Storytelling & narrative | L92-94, L124, L134, L186, L190 | Spiral with new grammar each pass — no action |
| Presentations & graduation | L99-100, L150, L160, L193, L197-200 | Two "graduations" (L100 finale, L200 graduation) create a mid-course ceremony; "milestone" vocabulary appears 5x (L140/180/181/193/198) — intentional through-line, trim item repeats |
| Environment | L85, L157, L166 | Spiral — no action |
| House/room/directions | L29-38 | L33/34/37 re-teach L30/31/36 lexis with 5-7 repeats each — refresh word lists |

## F. Recommended grammar and vocabulary progression (delta corrections only)

The existing sequence is retained except where listed:
1. **L97:** expand to the full Second Conditional (If + past simple, would + verb; unreal present/future; "If I were you" as one exponent) — prerequisite for L138/L177.
2. **L104:** keep position; add an explicit contrast box "zero vs first conditional" so the L86→L104 order reads as deepening, not reversal.
3. **L161:** replace grammar with a genuinely new B2 point (e.g. passive reporting with "is said to / is believed to").
4. **L195:** replace grammar with interview-specific exponents; keep modal-perfect review as a 5-minute warm-up only.
5. **L49 vs 41-42:** acceptable as-is for this cohort; if the ladder is re-authored, move Present Continuous before Past Simple.
6. **Vocabulary:** in workshop/role-play lessons (L33, L34, L37, L47, L88) replace recycled items with 4-6 genuinely new collocations from the same semantic field; hold B2-band lessons at 10 new items (multi-word items count double for learner load).
7. **Add (optional):** one explicit will-future lesson inside L41-60 (currently only implicit via first conditional and going-to contrast).

## G. Prioritized correction plan

| Priority | Action | Lessons | Effort |
|---|---|---|---|
| P0 (CRITICAL) | Fix PDF level stamps: L141-200 (LEVEL D → correct B2 band labels) and L13 (LEVEL B → LEVEL A); regenerate PDFs and re-upload to Storage | 61 files | Generator mapping fix + regeneration + re-upload |
| P1 (HIGH) | L161 grammar substitution (new B2 point) | 1 lesson JSON + PDF | Small |
| P1 (HIGH) | L97 full Second Conditional expansion | 1 lesson JSON + PDF | Small |
| P1 (HIGH) | L195 grammar substitution (interview exponents) | 1 lesson JSON + PDF | Small |
| P2 (MEDIUM) | L190 participle recycling → add contrastive practice or inversion; L185 consolidate against L149 | 2 lessons | Small |
| P2 (MEDIUM) | Vocabulary refresh in zero-new-word workshops (L33/34/37/47/88) | 5 word lists | Small |
| P2 (MEDIUM) | Consistent CEFR naming for block reviews (L40/60/80) | Titles only | Trivial |
| P3 (LOW) | Remove "hello / hi" from L96; trim "milestone" repetitions; optional will-future lesson | Minor | Trivial |

## Verdict

**CONDITIONAL PASS.** The 200-lesson ladder delivers a coherent, evidence-based progression from A1 (greetings, am/is, can, there is/are) through A2 (past simple, going to, comparatives, modals) and a thorough B1 (perfect tenses, conditionals, reported speech, passives, deduction) to genuine B2 (causatives, nominalisation, cleft sentences, mixed conditionals, register control). A student completing all 200 lessons with the exercises and speaking circles can realistically reach B2. The condition: fix the CRITICAL level-stamp inversion on L141-200 (and L13), close the Second Conditional gap, and de-duplicate the three repeated grammar lessons. No restructuring is required.

*Audit artifacts: downloaded PDFs in `lesson-library/backups/audit-pdfs-1-100/` (100/100), extraction scripts in `lesson-library/production-release/` (pdf-text-extract, grammar-scan-1-100, vocab-overlap, header-scan-101-200). No data, files, or deployments were modified.*