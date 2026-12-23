# Curriculum Audit — Lessons 1-100 (Dave English Academy)

**Generated:** 2026-11-30 by `lesson-library/audit-lessons-1-100.cjs`
**Sources:** `lesson-library/data/*.json` (authored content 30-100), `lesson-library/pdf` filenames (1-29),
production DB `curriculum_lessons` / `lessons` / `lesson_vocabulary` (read-only snapshot:
`lesson-library/prod-snapshot-lessons-1-100.json`), and
`docs/curriculum-plan-lessons-21-120-proposed.md` (approved plan, grammar/theme intent per lesson).

## Band structure (per docs/lesson-hub-four-skill-progression.md)

| Lessons | Band | CEFR target | Skills |
|---:|---|---|---|
| 1-20 | Foundation | A0 -> A1 | vocab, grammar, pronunciation, speaking; no reading/listening sections |
| 21-40 | Elementary (LEVEL A) | A1 | + reading (from 21), + listening (from 31) |
| 41-60 | Pre-Intermediate (LEVEL B) | Strong A1 | balanced four skills |
| 61-80 | Strong A2 (LEVEL B) | A2 | more complexity, independence |
| 81-100 | Beginning B1 (LEVEL C) | A2 -> B1 | authentic tasks, projects by 100 |

## Production fill status

- curriculum_lessons rows for 1-100: **100/100**
- teaching instances (`lessons` row + PDF + vocabulary): **100/100**
- lessons with vocabulary loaded: **100/100** (938 vocabulary rows total)

## Per-lesson audit

| # | Title | Type | Grammar focus | Vocabulary (sample) | Built (PDF+vocab) |
|--:|---|---|---|---|---|
| 1 | Hello! Nice to Meet You | normal | — | Hello / Hi, Good morning, Good afternoon, Good evening, Goodbye / Bye, Name, Nice to meet you, Fine | Yes (12 words) |
| 2 | How Old Are You? | normal | — | one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve, age, years old, How old are you?, birthday | Yes (12 words) |
| 3 | Colors All Around | normal | — | red, blue, yellow, green, black, white, pink, purple | Yes (12 words) |
| 4 | Classroom Language | normal | — | pencil, book, chair, desk, eraser, board, Look!, Listen! | Yes (12 words) |
| 5 | Numbers 20-100 and More | normal | — | twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, hundred, twenty-one, How many? | Yes (12 words) |
| 6 | Asking Questions - The Toolbox | normal | — | who, what, where, when, why, how, Who is this?, What is this? | Yes (12 words) |
| 7 | Numbers & Colors Games Day | normal | — | one red apple, two blue balls, three green books, team, winner, turn | Yes (6 words) |
| 8 | Speaking Circle: Introducing Yourself | normal | — | favorite, like, hobby, live, also, everyone | Yes (6 words) |
| 9 | Animals | normal | — | Animal, Cat, Dog, Bird, Fish, Lion, Elephant, Rabbit | Yes (12 words) |
| 10 | Can You...? - Abilities | normal | — | Run, Jump, Swim, Climb, Catch, Throw, Kick, Hop | Yes (12 words) |
| 11 | Where Are You From? | normal | — | Country, City, From, Uzbekistan, England, America, Russia, Korea | Yes (12 words) |
| 12 | My Family | normal | — | Family, Mother, Father, Sister, Brother, Parents, Grandmother, Grandfather | Yes (12 words) |
| 13 | Have / Has - Describing Possessions | normal | — | bag, phone, book, ball, dog, cat, bike, glasses | Yes (12 words) |
| 14 | Days and Months | normal | — | Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday, Today | Yes (12 words) |
| 15 | Describing People - Adjectives | normal | — | Tall, Short, Happy, Sad, Funny, Kind, Strong, Beautiful | Yes (12 words) |
| 16 | All About Me - My Introduction | normal | — | Like, Favorite, Hobby, Sport, Music, Read, Draw, Sing | Yes (12 words) |
| 17 | Family Tree Workshop | normal | — | Aunt, Uncle, Cousin, Niece, Nephew, Relative | Yes (6 words) |
| 18 | Speaking Circle: All About My Family | normal | — | Everyone, Together, Love, Take care of, Close, Proud of | Yes (6 words) |
| 19 | My School | normal | — | School, Classroom, Teacher, Student, Playground, Library, Gym, Subject | Yes (12 words) |
| 20 | Speaking Circle: All About My Life | normal | — | Favorite subject, Best friend, Confident, Proud, Already, Also | Yes (6 words) |
| 21 | Daily Routine | normal | — | Wake up, Get up, Have breakfast, Brush teeth, Get dressed, Have lunch, Do homework, Have dinner | Yes (12 words) |
| 22 | Telling the Time | normal | — | O'clock, Half past, Quarter past, Quarter to, Minute, Hour, Morning, Afternoon | Yes (12 words) |
| 23 | Food and Drinks | normal | — | Bread, Rice, Milk, Tea, Apple, Water, Egg, Cheese | Yes (12 words) |
| 24 | At the Restaurant | normal | — | Restaurant, Menu, Order, Waiter, Delicious, Hungry, Thirsty, Bill | Yes (12 words) |
| 25 | Shopping for Clothes | normal | — | Shirt, Trousers, Shoes, Dress, Hat, Jacket, Price, Expensive | Yes (12 words) |
| 26 | Weather and Seasons | normal | — | Sunny, Rainy, Snowy, Windy, Cloudy, Hot / Cold, Spring, Summer | Yes (12 words) |
| 27 | Action Games Workshop | normal | — | Skip, Clap, Stretch, Touch your toes, Spin around, Freeze | Yes (6 words) |
| 28 | Speaking Circle: My Day | normal | — | Usually, Sometimes, Always, Never, All day, Busy | Yes (6 words) |
| 29 | My House | normal | — | House, Room, Kitchen, Bedroom, Bathroom, Living room, Door, Window | Yes (12 words) |
| 30 | Furniture | normal | There is a + one thing / There are + two or more | bed, table, chair, sofa, lamp, wardrobe | Yes (10 words) |
| 31 | Where Is It? | normal | Where is (singular) / Where are (plural) → It's / They're + place | in, on, under, next to, behind, in front of | Yes (8 words) |
| 32 | My Neighborhood | normal | There is a park near my house. / The school is far from my house. | park, shop, school, hospital, street, near | Yes (10 words) |
| 33 | Design Your Room Workshop | workshop | — | sofa, wardrobe, lamp, mirror, carpet, shelf | Yes (6 words) |
| 34 | Prepositions | normal | in, on, under, next to, between, behind, in front of + the + place | in, on, under, next to, between, behind | Yes (10 words) |
| 35 | Describing a Room | normal | Describing: There is/are + noun + preposition + place | curtains, shelf, carpet, mirror, clock, wall | Yes (10 words) |
| 36 | Giving Directions | normal | Imperatives: Turn left. / Turn right. / Go straight. | turn left, turn right, go straight, corner, block, left | Yes (10 words) |
| 37 | City Map Workshop | workshop | — | map, street, corner, turn left, turn right, go straight | Yes (6 words) |
| 38 | Speaking Circle: My House and Town | speaking | — | house, room, street, park, shop, near | Yes (6 words) |
| 39 | Big Numbers and Prices | normal | Numbers: hundred / thousand · Prices: How much is/are...? — It's / They're ... | hundred, thousand, price, cheap, expensive, money | Yes (10 words) |
| 40 | Speaking Circle: Elementary Review | speaking | — | routine, furniture, neighborhood, directions, price, street | Yes (6 words) |
| 41 | Past Simple: Regular Verbs | normal | Regular past: verb + -ed (play → played, watch → watched) | watched, played, cleaned, cooked, walked, visited | Yes (10 words) |
| 42 | Past Simple: Irregular Verbs | normal | Irregular pasts: go→went, have→had, do→did, see→saw, eat→ate, buy→bought | went, had, did, saw, ate, came | Yes (10 words) |
| 43 | Food and Quantities | normal | some (positive) / any (negative & questions) · countable: a/an, -s · uncountable: no plural | rice, bread, apple, sugar, milk, eggs | Yes (10 words) |
| 44 | How Many / How Much | normal | How many + countable (apples, eggs) · How much + uncountable (milk, sugar) | how many, how much, bottle, packet, box, a lot of | Yes (10 words) |
| 45 | At the Supermarket | normal | Polite requests: I'd like... / Can I have...? + quantities | basket, cart, cashier, checkout, pay, receipt | Yes (10 words) |
| 46 | Jobs and Occupations | normal | What does he/she do? — He/She is a... (+ what they do at work) | doctor, teacher, engineer, farmer, driver, chef | Yes (10 words) |
| 47 | Supermarket Role-Play Workshop | workshop | — | basket, cashier, receipt, aisle, discount, change | Yes (6 words) |
| 48 | Speaking Circle: Talking About Yesterday | speaking | — | yesterday, last night, last week, went out, stayed, got up | Yes (6 words) |
| 49 | Present Continuous | normal | am/is/are + verb-ing (do → doing, run → running, write → writing) | now, right now, look, listen, wait, talking | Yes (10 words) |
| 50 | Making Plans | normal | Future plan: am/is/are going to + verb | tonight, next weekend, plan, visit, stay, buy | Yes (10 words) |
| 51 | Comparing Things | normal | Short adjectives: -er + than (big→bigger, fast→faster) · long: more + adj + than (more expensive) | bigger, smaller, faster, slower, taller, cheaper | Yes (10 words) |
| 52 | Free Time Activities | normal | like / love / enjoy + -ing (I like playing games) | hobby, swim, ride a bike, play games, watch movies, listen to music | Yes (10 words) |
| 53 | Making Invitations | normal | Invitations: Would you like to...? / Let's... / Do you want to...? · Accept: Yes, I'd love to · Decline: I'm sorry, I can't | invite, party, meet, join, come, agree | Yes (10 words) |
| 54 | Weekend Plans Workshop | workshop | — | plan, picnic, concert, ticket, together, decide | Yes (6 words) |
| 55 | Speaking Circle: My Free Time | speaking | — | hobby, usually, sometimes, every day, free time, boring | Yes (6 words) |
| 56 | My Weekend | normal | Weekend story: regular + irregular past verbs in time order | weekend, went fishing, had a barbecue, visited, rested, enjoyed | Yes (6 words) |
| 57 | Adverbs of Frequency | normal | Frequency adverb goes before the main verb (I always do) but after am/is/are (I am always...) | always, usually, often, sometimes, rarely, never | Yes (10 words) |
| 58 | A Typical Week | normal | Describe a week: On + day + activity + frequency adverb | Monday, weekday, weekend, class, homework, spare time | Yes (10 words) |
| 59 | Plan a Weekend Trip | workshop | — | trip, mountain, lake, camping, backpack, map | Yes (8 words) |
| 60 | Speaking Circle: Pre-Intermediate Review | speaking | — | review, remember, happen, still, everything, plan | Yes (6 words) |
| 61 | Holidays | normal | How do you celebrate...? / We usually... + traditions | holiday, celebrate, tradition, gift, invite, decorate | Yes (10 words) |
| 62 | Travel and Transport | normal | Travel expressions: It takes + time · depart/arrive at + time · by plane/train/bus | plane, train, bus, ticket, depart, arrive | Yes (10 words) |
| 63 | At the Airport and Station | normal | Help phrases: Where is...? / Can I...? / How long does it take? / What time does it...? | check-in, boarding pass, departure, arrival, gate, customs | Yes (10 words) |
| 64 | Describing a Trip | normal | Sequence: First... Then... After that... Finally... + past tense | first, then, after that, finally, scenery, view | Yes (10 words) |
| 65 | Comparing Cities | normal | Comparative: -er / more + than · Superlative: the -est / the most | city, village, population, modern, ancient, crowded | Yes (10 words) |
| 66 | Cultural Traditions | normal | It is a custom/tradition to + verb · describing what people usually do | tradition, culture, custom, wedding, ceremony, hospitality | Yes (10 words) |
| 67 | Class Trip Workshop | workshop | — | trip, budget, entrance fee, guide, schedule, safe | Yes (6 words) |
| 68 | Speaking Circle: Holiday | speaking | — | rest, beach, relax, enjoy, exciting, memories | Yes (6 words) |
| 69 | Healthy Habits | normal | Advice: should + verb (recommendation) · shouldn't + verb (warning) | healthy, unhealthy, exercise, sleep, breakfast, should | Yes (10 words) |
| 70 | Feelings and Emotions | normal | Feelings with am/is/are + adjective · feel + adjective · reasons with because | happy, sad, angry, nervous, excited, tired | Yes (10 words) |
| 71 | Body Parts | normal | My/his/her/our + body part · body part + hurts (it hurts) | head, shoulder, arm, hand, finger, leg | Yes (10 words) |
| 72 | Health Problems | normal | I have a cold/a headache/a fever · My ... hurts · You should... | a cold, a cough, a fever, a headache, a stomach ache, a sore throat | Yes (10 words) |
| 73 | At the Doctor's | normal | Doctor phrases: What's the problem? / I have... / Take... / You should... | appointment, patient, receptionist, examine, prescription, pharmacy | Yes (10 words) |
| 74 | Emergencies | normal | must + verb (obligation) · mustn't + verb (forbidden) · imperatives for safety | emergency, ambulance, fire, accident, help, danger | Yes (10 words) |
| 75 | Clinic Role-Play Workshop | workshop | — | receptionist, patient, nurse, doctor, pharmacist, waiting room | Yes (6 words) |
| 76 | Speaking Circle: Health | speaking | — | healthy, lifestyle, exercise, energy, advice, recover | Yes (6 words) |
| 77 | Career Dreams | normal | Dreams: I want to be a... / I'm going to be a... / I'd like to... + reason with because | career, dream, become, engineer, scientist, designer | Yes (10 words) |
| 78 | At Work | normal | have to + verb (necessary) · don't/doesn't have to + verb (not necessary) | have to, doesn't have to, duty, schedule, overtime, uniform | Yes (10 words) |
| 79 | Job Interview Workshop | workshop | — | interview, employer, employee, skills, experience, strength | Yes (10 words) |
| 80 | Speaking Circle: Strong A2 Review | speaking | — | achievement, progress, experience, improve, goal, proud | Yes (6 words) |
| 81 | Technology | normal | Present Perfect: have/has + past participle for experiences (ever/never) | technology, device, screen, download, upload, search | Yes (10 words) |
| 82 | Social Media | normal | Advice and rules: should/shouldn't + verb · never + verb (imperative) | post, like, share, comment, follower, profile | Yes (10 words) |
| 83 | Giving Opinions | normal | Opinions: I think / In my opinion / I agree / I disagree + reason with because | opinion, I think, In my opinion, agree, disagree, because | Yes (10 words) |
| 84 | Agreeing and Disagreeing | normal | Agree: I agree / Exactly / That's true · Disagree: I'm afraid I disagree / I see your point, but... | agree, disagree, exactly, perhaps, however, in fact | Yes (10 words) |
| 85 | Environment | normal | Suggestions: should + verb · We must + verb for strong obligation · problem → solution | environment, pollution, waste, recycle, rubbish, plastic | Yes (10 words) |
| 86 | First Conditional | normal | First conditional: If + present, will + verb (real future possibility) | if, will, predict, probably, instead, plan | Yes (10 words) |
| 87 | Debate Workshop | workshop | — | debate, argue, for, against, reason, support | Yes (10 words) |
| 88 | Speaking Circle: Opinions | speaking | — | opinion, agree, disagree, reason, respect, conclusion | Yes (6 words) |
| 89 | City vs Countryside | normal | Discuss pros and cons: advantage/disadvantage + is · on the one hand / on the other hand | countryside, peaceful, convenient, crowded, noisy, fresh air | Yes (10 words) |
| 90 | Global Cultures | normal | Describe customs: In + country, people + verb · It is a tradition to + verb | culture, custom, greet, festival, traditional, foreign | Yes (10 words) |
| 91 | Famous People | normal | Describe a person: was born in / became / won / is famous for + -ing or noun | famous, achievement, discover, invent, successful, history | Yes (10 words) |
| 92 | Telling a Story | normal | Past Continuous: was/were + -ing for background action · interrupted by Past Simple | while, was doing, were doing, suddenly, at that moment, happen | Yes (10 words) |
| 93 | Mini Documentary Workshop | workshop | — | documentary, script, scene, camera, interview, narrator | Yes (8 words) |
| 94 | Speaking Circle: Storytelling | speaking | — | Once upon a time, suddenly, in the end, surprise, memory, laugh | Yes (6 words) |
| 95 | Job Applications | normal | Formal application: Dear... → I am writing to apply for → my skills include → I am available → Yours sincerely | apply, application, Dear Sir/Madam, skills, experience, qualification | Yes (10 words) |
| 96 | Email Writing | normal | Email structure: greeting → purpose → details → closing · formal vs informal tone | subject, attachment, forward, reply, sender, receiver | Yes (10 words) |
| 97 | Giving Advice | normal | Second Conditional: If I were you, I would + verb (imaginary advice) | If I were you, I would, advice, problem, solution, worried | Yes (10 words) |
| 98 | Problems and Solutions | normal | Problems → solutions: The problem is... / The best solution is to... / You should... / If I were you... | problem, solution, deal with, fix, improve, difficult | Yes (10 words) |
| 99 | Final Project Workshop | workshop | — | project, presentation, slide, audience, topic, introduce | Yes (10 words) |
| 100 | Final Presentations | speaking | — | introduce, present, congratulate, proud, success, graduate | Yes (6 words) |

## Grammar taught (first introduction), lessons 1-100

Foundation (1-20): verb "be", questions (What/How old/Where), can/can't, this/that/these/those,
have/has got, prepositions of place (basic), plural s, imperatives (basic), "It is a...".
Elementary (21-40): Present Simple habitual, telling time, like/don't like, "Can I have... / I'd like...",
How much is it, There is/There are, where-questions, in/on/under/next to/between (L34 anchor),
imperatives for directions, numbers 100+.
Pre-Intermediate (41-60): Past Simple regular/irregular, some/any + countable/uncountable,
How many/How much (L44 anchor), quantifiers, jobs "What does he/she do?", Present Continuous,
be going to, comparatives, adverbs of frequency, would like to + invitations.
Strong A2 (61-80): by + transport, requests, past narrative, comparatives + superlatives,
used to, should/shouldn't, must/mustn't, have to / don't have to, would like to be (career).
Beginning B1 (81-100): Present Perfect (intro: have used/seen), opinion language, first conditional,
superlatives reuse, past continuous vs past simple, formal register (emails, applications),
second conditional (advice/problems), integrated projects.

## Vocabulary themes covered (1-100)

Greetings/names/feelings, numbers/colors, classroom, animals, abilities, countries/nationalities,
family, possessions, dates, appearance/adjectives, school, daily routine, time, food & drinks,
restaurant, clothes shopping, weather/seasons, house, furniture, position words, neighborhood,
directions, city places, big numbers/prices, past-time expressions, quantities, supermarket,
jobs/occupations, plans, comparisons, free time, invitations, weekend, frequency, week schedule,
holidays/celebrations, transport, airport/station, trips, cities, traditions, health habits,
feelings/emotions, body parts, health problems, doctor, emergencies, careers, workplace,
technology, social media, opinions/agreement, environment/protecting the planet, city vs countryside,
global cultures, famous people, storytelling, job applications, email writing, advice, problems/solutions.

## Formats observed in authored content (30-100 JSON schema)

- Normal lesson: warm-up (2 activities), vocabulary 10-12 words (EN + UZ + example EN/UZ),
  grammar (rule + UZ + 3 examples + common-mistake card), 3-4 practice items (fill/match/circle/order),
  reading passage + 3-5 questions, listening (5 tasks + teacher script), writing task,
  speaking (partner table + real-life mission), mini quiz (4-6), homework, "I can..." checklist,
  teacher notes.
- Workshop: reuse/consolidation of the preceding block's vocabulary and grammar through a
  role-play/project/mapping task (27, 33, 37, 47, 54, 59, 67, 75, 79, 87, 93, 99).
- Speaking circle: cumulative fluency, no new vocabulary (8, 18, 20, 28, 38, 40, 48, 55, 60, 68, 76, 80, 88, 94, 100).

## Gaps identified (input to the 101-200 roadmap)

Grammar never introduced in 1-100: relative clauses, past perfect, reported speech, passive voice,
present perfect continuous, question tags, zero conditional, used to (vs simple past contrast),
verb patterns (-ing vs infinitive) as a focus, articles system, too/enough, so/such,
modals of deduction, modal perfects (should have...), third conditional, future continuous/perfect,
discourse connectors (although/however/despite), phrasal verbs (as a focus), causative structures.

Situations/themes not yet covered: money/banking/budgeting, online shopping & e-commerce problems,
consumer rights & returning goods, comparing products in depth, hotels & accommodation, renting,
complaints & polite problem-solving on the phone, sports & fitness, personality & relationships,
news & media, crime & rules, science & space, education/exams/university, art/music/film reviews,
natural disasters & wildlife, business & entrepreneurship, advertising, teamwork/leadership,
remote work/freelancing, negotiation, driving & road safety, describing graphs/trends/statistics,
formal letters of complaint, reports, global issues (poverty, climate policy), technology ethics/AI,
media literacy/fake news, mental health, nutrition, idioms & informal register, volunteering/community,
cultural heritage & tourism impact, presentations/public speaking as a skill.

## Known data notes

- Lessons 1-29 have PDFs but no HTML source in the repo (hand-authored before the generator existed);
  their authoritative content lives in production (PDF + lesson_vocabulary).
- DB `curriculum_lessons.lesson_type` is 'normal' for all built lessons; workshop/speaking distinction
  is kept in the content JSON and lesson titles only.
- DB checks (from 0089/0090): `lesson_number between 1 and 120`, `month between 1 and 12` —
  both must be widened before lessons 101-200 can be inserted.
