// Reading seed content - Level A2 (20 exercises, 100-180 words each).
// Single source of truth for scripts/generate-reading-seed.mjs.
// See reading-content-a1.mjs header for the data format.

export const LEVEL = 'a2';
export const WORDS = { min: 100, max: 180 };

export const READINGS = [
  {
    slug: 'a2-01-travelling-abroad',
    title: 'Travelling Abroad',
    passage: `Last summer my family travelled abroad for the first time. We went to Turkey by plane. The flight took four hours. I was a little afraid, but the flight was smooth.

At the airport, we showed our passports and collected our suitcases. Then we took a taxi to our hotel. The hotel was near the beach. Every morning we had breakfast by the sea. We swam, played beach volleyball, and walked in the old town. I practised my English with the hotel workers. They were friendly and patient.

We also tried new food: kebabs, olives, and sweet baklava. My favourite was baklava. Before we came home, we bought small presents for our relatives.

Travelling abroad taught me many things. I learned that the world is big and people are different, but kindness is the same everywhere. Next year I want to visit another country.`,
    vocab: [
      ['abroad', 'chet elda', 'in another country', 'My family travelled abroad for the first time.'],
      ['flight', 'parvoz', 'a journey by plane', 'The flight took four hours.'],
      ['passport', 'pasport', 'an official document for travelling', 'We showed our passports at the airport.'],
      ['beach', 'plyaj', 'a sandy place by the sea', 'The hotel was near the beach.'],
      ['friendly', 'samimiy', 'kind and nice to people', 'They were friendly and patient.'],
      ['relatives', 'qarindoshlar', 'members of your family', 'We bought small presents for our relatives.'],
    ],
    questions: [
      { type: 'mc', prompt: 'How did the family travel to Turkey?', options: ['By train', 'By plane', 'By bus'], answer: 1, explanation: 'The passage says: We went to Turkey by plane.' },
      { type: 'mc', prompt: 'How long was the flight?', options: ['Two hours', 'Four hours', 'Six hours'], answer: 1, explanation: 'The passage says: The flight took four hours.' },
      { type: 'mc', prompt: 'What was the writer\u2019s favourite food?', options: ['Kebabs', 'Olives', 'Baklava'], answer: 2, explanation: 'The passage says: My favourite was baklava.' },
      { type: 'tf', prompt: 'The hotel was near the beach.', answer: true, explanation: 'The passage says: The hotel was near the beach.' },
      { type: 'tf', prompt: 'The writer did not speak English with the hotel workers.', answer: false, explanation: 'He practised his English with them.' },
      { type: 'fill', prompt: 'At the airport, we showed our ___ and collected our suitcases.', answer: 'passports', explanation: 'The passage says: we showed our passports.' },
      { type: 'fill', prompt: 'Before we came home, we bought small presents for our ___.', answer: 'relatives', explanation: 'The passage says: small presents for our relatives.' },
      { type: 'match', prompt: 'Match the word to what the passage says.', left: ['flight', 'airport', 'beach', 'old town'], right: ['it took four hours', 'they showed their passports there', 'they swam and played volleyball near it', 'they walked around it'], pairs: [0, 1, 2, 3], explanation: 'flight - four hours; airport - passports; beach - swimming; old town - walks.' },
      { type: 'short', prompt: 'Where was the hotel?', answer: 'near the beach', accepted: ['near the beach', 'by the beach', 'next to the beach'], explanation: 'The passage says: The hotel was near the beach.' },
      { type: 'short', prompt: 'What did they buy before coming home?', answer: 'presents', accepted: ['presents', 'small presents', 'presents for relatives', 'gifts'], explanation: 'The passage says: we bought small presents for our relatives.' },
    ],
  },
  {
    slug: 'a2-02-a-day-at-the-hospital',
    title: 'A Day at the Hospital',
    passage: `Last month my little brother fell off his bike and hurt his arm. My mother did not panic. She called a taxi and took him to the hospital.

At the hospital, a nurse cleaned the arm and asked questions. Then a doctor examined my brother carefully. He moved the arm gently and watched my brother's face. "Good news," the doctor said. "It is not broken. It is only a bad bruise."

The nurse put a soft bandage on the arm. The doctor told my brother to rest and not to carry heavy things. He also gave us a prescription for a mild painkiller. We waited twenty minutes at the pharmacy.

My brother got better quickly. Two weeks later, he was riding his bike again. This time he wore a helmet. The doctors and nurses at the hospital were kind and professional, and we were grateful for their help.`,
    vocab: [
      ['hurt', 'jarohatlamoq', 'to cause pain to a body part', 'My little brother fell off his bike and hurt his arm.'],
      ['nurse', 'hamshira', 'a person who helps doctors and patients', 'A nurse cleaned the arm.'],
      ['examine', 'tekshirmoq', 'to look at somebody carefully to find a problem', 'A doctor examined my brother carefully.'],
      ['bruise', 'ko\u2018karish', 'a dark painful mark on the skin', 'It is only a bad bruise.'],
      ['bandage', 'bint', 'a long piece of cloth for a wound', 'The nurse put a soft bandage on the arm.'],
      ['grateful', 'minnatdor', 'feeling that you want to thank somebody', 'We were grateful for their help.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What happened to the little brother?', options: ['He broke his leg', 'He hurt his arm', 'He caught a cold'], answer: 1, explanation: 'The passage says: fell off his bike and hurt his arm.' },
      { type: 'mc', prompt: 'How did they get to the hospital?', options: ['By ambulance', 'By taxi', 'By bus'], answer: 1, explanation: 'The passage says: She called a taxi.' },
      { type: 'mc', prompt: 'What was the diagnosis?', options: ['A broken arm', 'A bad bruise', 'A sprained wrist'], answer: 1, explanation: 'The doctor said: It is only a bad bruise.' },
      { type: 'tf', prompt: 'The doctor said the arm was broken.', answer: false, explanation: 'The doctor said it was not broken.' },
      { type: 'tf', prompt: 'The brother wore a helmet after the accident.', answer: true, explanation: 'The passage says: This time he wore a helmet.' },
      { type: 'fill', prompt: 'The nurse put a soft ___ on the arm.', answer: 'bandage', explanation: 'The passage says: a soft bandage on the arm.' },
      { type: 'fill', prompt: 'The doctor gave us a ___ for a mild painkiller.', answer: 'prescription', explanation: 'The passage says: a prescription for a mild painkiller.' },
      { type: 'match', prompt: 'Match the person to what they did.', left: ['mother', 'nurse', 'doctor', 'brother'], right: ['examined the arm carefully', 'fell off his bike', 'called a taxi', 'put on a bandage'], pairs: [2, 3, 0, 1], explanation: 'mother - taxi; nurse - bandage; doctor - examined; brother - fell.' },
      { type: 'short', prompt: 'How long did they wait at the pharmacy?', answer: 'twenty minutes', accepted: ['twenty minutes', '20 minutes', '20'], explanation: 'The passage says: We waited twenty minutes at the pharmacy.' },
      { type: 'short', prompt: 'What did the doctor tell the brother to do?', answer: 'rest', accepted: ['rest', 'to rest', 'not carry heavy things', 'not to carry heavy things', 'rest and not carry heavy things', 'rest and not to carry heavy things'], explanation: 'The doctor told him to rest and not to carry heavy things.' },
    ],
  },
  {
    slug: 'a2-03-healthy-lifestyle',
    title: 'Healthy Lifestyle',
    passage: `My grandfather is seventy years old, but he is very healthy. He told me his secrets.

First, he goes to bed early and gets up early. He sleeps eight hours every night. Second, he walks every morning. He walks for an hour in the park near his house. Third, he eats a lot of vegetables and fruit. He grows tomatoes, cucumbers, and apples in his garden. He does not eat much sugar or salt. He drinks water instead of fizzy drinks.

My grandfather also does not smoke, and he only drinks tea. Finally, he stays positive. He laughs a lot and meets his friends every day. "A healthy body starts with a happy mind," he says.

I want to be like my grandfather. Since last month, I have walked to school instead of taking the bus, and I feel better already.`,
    vocab: [
      ['healthy', 'so\u2018g\u2018lom', 'strong and well, not ill', 'My grandfather is very healthy.'],
      ['secrets', 'sirlar', 'things that few people know', 'He told me his secrets.'],
      ['vegetables', 'sabzavotlar', 'plants we eat, like carrots', 'He eats a lot of vegetables and fruit.'],
      ['sugar', 'shakar', 'a very sweet white substance', 'He does not eat much sugar or salt.'],
      ['instead', 'o\u2018rniga', 'in the place of something else', 'He drinks water instead of fizzy drinks.'],
      ['positive', 'ijobiy', 'thinking about good things', 'Finally, he stays positive.'],
    ],
    questions: [
      { type: 'mc', prompt: 'How long does grandfather sleep?', options: ['Six hours', 'Seven hours', 'Eight hours'], answer: 2, explanation: 'The passage says: He sleeps eight hours every night.' },
      { type: 'mc', prompt: 'What does he grow in his garden?', options: ['Flowers', 'Vegetables and fruit', 'Tea'], answer: 1, explanation: 'He grows tomatoes, cucumbers, and apples.' },
      { type: 'mc', prompt: 'How does the writer go to school now?', options: ['By bus', 'By car', 'On foot'], answer: 2, explanation: 'I have walked to school instead of taking the bus.' },
      { type: 'tf', prompt: 'Grandfather drinks fizzy drinks every day.', answer: false, explanation: 'He drinks water instead of fizzy drinks.' },
      { type: 'tf', prompt: 'Grandfather meets his friends every day.', answer: true, explanation: 'The passage says: He laughs a lot and meets his friends every day.' },
      { type: 'fill', prompt: 'He does not eat much sugar or ___.', answer: 'salt', explanation: 'The passage says: not much sugar or salt.' },
      { type: 'fill', prompt: 'He drinks water ___ of fizzy drinks.', answer: 'instead', explanation: 'The passage says: instead of fizzy drinks.' },
      { type: 'match', prompt: 'Match the activity to the detail.', left: ['sleeps', 'walks', 'eats', 'drinks'], right: ['water and tea', 'eight hours every night', 'vegetables and fruit', 'for an hour every morning'], pairs: [1, 3, 2, 0], explanation: 'sleeps - eight hours; walks - an hour; eats - vegetables; drinks - water and tea.' },
      { type: 'short', prompt: 'How long does grandfather walk every morning?', answer: 'an hour', accepted: ['an hour', 'one hour', '1 hour', 'hour'], explanation: 'He walks for an hour in the park.' },
      { type: 'short', prompt: 'What does a healthy body start with?', answer: 'a happy mind', accepted: ['a happy mind', 'happy mind'], explanation: '"A healthy body starts with a happy mind," he says.' },
    ],
  },
  {
    slug: 'a2-04-shopping-online',
    title: 'Shopping Online',
    passage: `More and more people buy things online. Last week I ordered a pair of trainers from an internet shop. First, I looked at different websites and compared prices. Some shops were cheap, but the delivery was slow. In the end, I chose a shop with good reviews.

I put the trainers in my virtual basket and paid with my bank card. The website said the parcel would arrive in three days. On Thursday the courier called me and brought the box to my door. I opened it immediately. The trainers were exactly my size, and the quality was good.

However, online shopping also has risks. Some photos look better than the real product. My friend once received a fake phone case. So my advice is simple: read the reviews, check the return policy, and never save your card details on a strange website.`,
    vocab: [
      ['order', 'buyurtma qilmoq', 'to ask for goods to be sent to you', 'Last week I ordered a pair of trainers.'],
      ['compare', 'qiyoslamoq', 'to look at differences between things', 'I compared prices.'],
      ['delivery', 'yetkazib berish', 'bringing goods to your home', 'The delivery was slow.'],
      ['reviews', 'sharhlar', 'opinions of other customers', 'I chose a shop with good reviews.'],
      ['parcel', 'posilka', 'a box sent to you', 'The parcel would arrive in three days.'],
      ['fake', 'soxta', 'not real; made to look real', 'My friend once received a fake phone case.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What did the writer order?', options: ['A phone case', 'Trainers', 'A book'], answer: 1, explanation: 'The passage says: I ordered a pair of trainers.' },
      { type: 'mc', prompt: 'When did the website say the parcel would arrive?', options: ['The next day', 'In three days', 'In a week'], answer: 1, explanation: 'The website said it would arrive in three days.' },
      { type: 'mc', prompt: 'What advice does the writer give?', options: ['Never shop online', 'Read reviews and check the return policy', 'Always choose the cheapest shop'], answer: 1, explanation: 'Read the reviews, check the return policy.' },
      { type: 'tf', prompt: 'The writer paid with cash.', answer: false, explanation: 'He paid with his bank card.' },
      { type: 'tf', prompt: 'The trainers fitted well.', answer: true, explanation: 'The trainers were exactly my size.' },
      { type: 'fill', prompt: 'I put the trainers in my virtual ___ and paid with my bank card.', answer: 'basket', explanation: 'The passage says: in my virtual basket.' },
      { type: 'fill', prompt: 'Some photos look better than the ___ product.', answer: 'real', explanation: 'The passage says: better than the real product.' },
      { type: 'match', prompt: 'Match the word to its meaning.', left: ['reviews', 'courier', 'delivery', 'fake'], right: ['brought the box to the door', 'other customers\u2019 opinions', 'can be slow in some shops', 'not real, like the phone case'], pairs: [1, 0, 2, 3], explanation: 'reviews - opinions; courier - brought the box; delivery - can be slow; fake - not real.' },
      { type: 'short', prompt: 'How did the writer pay?', answer: 'with my bank card', accepted: ['with my bank card', 'bank card', 'by bank card', 'with a bank card', 'card', 'with his bank card'], explanation: 'The passage says: paid with my bank card.' },
      { type: 'short', prompt: 'What did the friend receive?', answer: 'a fake phone case', accepted: ['a fake phone case', 'fake phone case', 'a phone case', 'phone case'], explanation: 'My friend once received a fake phone case.' },
    ],
  },
  {
    slug: 'a2-05-learning-english',
    title: 'Learning English',
    passage: `I started learning English two years ago. At first it was difficult. I could not remember new words, and my pronunciation was poor. Then I found good methods.

Now I learn five new words every day. I write them in a small notebook and repeat them on the bus. I also watch English cartoons with subtitles. At the weekend I speak English with my cousin. She lives in London, and we video call every Sunday.

My biggest problem was fear. I was afraid to make mistakes, so I did not talk. My teacher told me: "Mistakes are your friends. They show you what to learn." Now I speak without fear.

Last month I got a high mark in my English test. My dream is to study at a university abroad. I know that English is the key to that door.`,
    vocab: [
      ['pronunciation', 'talaffuz', 'the way you say words', 'My pronunciation was poor.'],
      ['methods', 'usullar', 'ways of doing something', 'Then I found good methods.'],
      ['repeat', 'takrorlamoq', 'to say or do again', 'I repeat them on the bus.'],
      ['subtitles', 'subtitrlar', 'the words at the bottom of a film', 'I watch English cartoons with subtitles.'],
      ['mistakes', 'xatolar', 'wrong actions or answers', 'I was afraid to make mistakes.'],
      ['mark', 'baho', 'a grade for school work', 'I got a high mark in my English test.'],
    ],
    questions: [
      { type: 'mc', prompt: 'How long has the writer learned English?', options: ['One year', 'Two years', 'Five years'], answer: 1, explanation: 'The passage says: I started learning English two years ago.' },
      { type: 'mc', prompt: 'How many new words does he learn every day?', options: ['Three', 'Five', 'Ten'], answer: 1, explanation: 'The passage says: I learn five new words every day.' },
      { type: 'mc', prompt: 'What was the writer\u2019s biggest problem?', options: ['Grammar', 'Fear', 'Time'], answer: 1, explanation: 'The passage says: My biggest problem was fear.' },
      { type: 'tf', prompt: 'The writer watches English cartoons with subtitles.', answer: true, explanation: 'The passage says: I watch English cartoons with subtitles.' },
      { type: 'tf', prompt: 'The writer still avoids speaking English.', answer: false, explanation: 'She says: Now I speak without fear.' },
      { type: 'fill', prompt: 'I write them in a small ___ and repeat them on the bus.', answer: 'notebook', explanation: 'The passage says: in a small notebook.' },
      { type: 'fill', prompt: 'My dream is to study at a ___ abroad.', answer: 'university', explanation: 'The passage says: to study at a university abroad.' },
      { type: 'match', prompt: 'Match the word to what the passage says.', left: ['notebook', 'cousin', 'teacher', 'mistakes'], right: ['said that mistakes are your friends', 'lives in London', 'show you what to learn', 'new words go into it every day'], pairs: [3, 1, 0, 2], explanation: 'notebook - words; cousin - London; teacher - mistakes are friends; mistakes - show what to learn.' },
      { type: 'short', prompt: 'Who does the writer speak English with at the weekend?', answer: 'his cousin', accepted: ['his cousin', 'cousin', 'my cousin', 'her cousin'], explanation: 'The passage says: I speak English with my cousin.' },
      { type: 'short', prompt: 'When do they video call?', answer: 'every Sunday', accepted: ['every sunday', 'sunday', 'on sunday'], explanation: 'The passage says: we video call every Sunday.' },
    ],
  },
  {
    slug: 'a2-06-life-in-a-big-city',
    title: 'Life in a Big City',
    passage: `Millions of people live in big cities like Tashkent, New York, or Tokyo. Life in a big city is exciting, but it is not easy.

There are many advantages. Cities have big libraries, museums, and universities. You can find a good job and study almost anything. Buses and the metro run all day, so you do not need a car. Shops are open until late in the evening.

However, city life also has disadvantages. Flats are small and expensive. The traffic is terrible in the morning, and the air is not clean. People often do not know their neighbours.

My uncle moved from a village to Tashkent ten years ago. He says the city gave him opportunities, but he misses the quiet village and fresh air. "The city pays you money," he jokes, "but the village gives you sleep."

I think every place has good and bad sides. The important thing is to find your own balance.`,
    vocab: [
      ['advantage', 'afzallik', 'a good point of something', 'There are many advantages.'],
      ['disadvantage', 'kamchilik', 'a bad point of something', 'City life also has disadvantages.'],
      ['expensive', 'qimmat', 'costing a lot of money', 'Flats are small and expensive.'],
      ['traffic', 'tirbandlik', 'many cars on the road', 'The traffic is terrible in the morning.'],
      ['opportunities', 'imkoniyatlar', 'chances to do something good', 'The city gave him opportunities.'],
      ['balance', 'muvozanat', 'a state where different parts are equal', 'Find your own balance.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What can you find in cities?', options: ['Only problems', 'Good jobs and universities', 'Farms'], answer: 1, explanation: 'You can find a good job and study almost anything.' },
      { type: 'mc', prompt: 'What are city flats like?', options: ['Big and cheap', 'Small and expensive', 'Free'], answer: 1, explanation: 'Flats are small and expensive.' },
      { type: 'mc', prompt: 'What does the uncle miss?', options: ['The traffic', 'The metro', 'The quiet village'], answer: 2, explanation: 'He misses the quiet village and fresh air.' },
      { type: 'tf', prompt: 'Shops in the city close early.', answer: false, explanation: 'Shops are open until late in the evening.' },
      { type: 'tf', prompt: 'The uncle moved to the city ten years ago.', answer: true, explanation: 'He moved from a village to Tashkent ten years ago.' },
      { type: 'fill', prompt: 'The ___ is terrible in the morning, and the air is not clean.', answer: 'traffic', explanation: 'The passage says: The traffic is terrible in the morning.' },
      { type: 'fill', prompt: 'The important thing is to find your own ___.', answer: 'balance', explanation: 'The passage says: find your own balance.' },
      { type: 'match', prompt: 'Match the word to what the passage says.', left: ['advantage', 'disadvantage', 'village', 'metro'], right: ['buses and trains run all day', 'small flats and bad traffic', 'quiet air and sleep', 'museums and universities'], pairs: [3, 1, 2, 0], explanation: 'advantage - libraries and universities; disadvantage - small flats; village - quiet; metro - runs all day.' },
      { type: 'short', prompt: 'Where did the uncle live before?', answer: 'in a village', accepted: ['in a village', 'village', 'a village'], explanation: 'He moved from a village to Tashkent.' },
      { type: 'short', prompt: 'How long has he lived in Tashkent?', answer: 'ten years', accepted: ['ten years', '10 years', '10'], explanation: 'He moved ten years ago.' },
    ],
  },
  {
    slug: 'a2-07-technology-in-our-lives',
    title: 'Technology in Our Lives',
    passage: `Technology changes our lives every year. Twenty years ago, people did not have smartphones. Now almost everybody has one. We use phones to talk, take photos, find roads, and pay for things.

At school we use computers and interactive boards. My grandmother learned to video call last year. Now she talks to my aunt in Moscow every evening.

Technology helps doctors too. Machines can see inside the body and find illnesses early.

However, technology has a dark side. Many people look at their phones all day and do not talk to their families. Some children play games all night and are tired at school.

My rule is simple: phones off at dinner. We sit together, eat, and really talk. Technology is a good servant but a bad master. We must control our gadgets, not let them control us.`,
    vocab: [
      ['technology', 'texnologiya', 'machines and ways of doing things', 'Technology changes our lives every year.'],
      ['smartphone', 'smartfon', 'a mobile phone with apps', 'People did not have smartphones.'],
      ['interactive', 'interaktiv', 'working together with the user', 'We use computers and interactive boards.'],
      ['illnesses', 'kasalliklar', 'diseases; problems with health', 'Machines can find illnesses early.'],
      ['gadgets', 'gadjetlar', 'small electronic devices', 'We must control our gadgets.'],
      ['master', 'egasi', 'the boss; the one who controls', 'Technology is a good servant but a bad master.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What did the grandmother learn last year?', options: ['To drive', 'To video call', 'To play games'], answer: 1, explanation: 'My grandmother learned to video call last year.' },
      { type: 'mc', prompt: 'Who talks to the aunt in Moscow?', options: ['The writer', 'The grandmother', 'The teacher'], answer: 1, explanation: 'Now she talks to my aunt in Moscow every evening.' },
      { type: 'mc', prompt: 'What is the family rule?', options: ['No phones at dinner', 'Phones at dinner', 'Games all night'], answer: 0, explanation: 'My rule is simple: phones off at dinner.' },
      { type: 'tf', prompt: 'Technology helps doctors find illnesses early.', answer: true, explanation: 'Machines can see inside the body and find illnesses early.' },
      { type: 'tf', prompt: 'The writer uses a phone during dinner.', answer: false, explanation: 'The writer’s rule is phones off at dinner.' },
      { type: 'fill', prompt: 'Machines can see inside the body and find ___ early.', answer: 'illnesses', explanation: 'The passage says: find illnesses early.' },
      { type: 'fill', prompt: 'Technology is a good servant but a bad ___.', answer: 'master', explanation: 'The passage says: a good servant but a bad master.' },
      { type: 'match', prompt: 'Match the group to what the passage says.', left: ['phones', 'doctors', 'children', 'families'], right: ['use machines to find illnesses', 'sit together at dinner', 'play games all night', 'can pay and take photos'], pairs: [3, 0, 2, 1], explanation: 'phones - pay and photos; doctors - machines; children - games; families - dinner.' },
      { type: 'short', prompt: 'How often does grandmother talk to the aunt?', answer: 'every evening', accepted: ['every evening'], explanation: 'Now she talks to my aunt in Moscow every evening.' },
      { type: 'short', prompt: 'What did people not have twenty years ago?', answer: 'smartphones', accepted: ['smartphones', 'smartphone'], explanation: 'People did not have smartphones.' },
    ],
  },
  {
    slug: 'a2-08-my-last-holiday',
    title: 'My Last Holiday',
    passage: `In August I spent two weeks at my aunt's house in the mountains. The village is called Chimgan. The air there is cool and fresh.

Every morning I got up early and watched the sunrise over the peaks. The colours were amazing: first pink, then orange, then bright yellow. My aunt keeps goats and grows apples. I helped her feed the goats and pick apples.

In the afternoons we walked to the river. The water was ice cold, but we swam anyway.

In the evenings the neighbours came to our house. We sat in the yard, drank hot tea, and told stories. There was no TV and no internet, and I did not miss them at all.

When I came back to the city, I felt strong and happy. Next summer I want to go back for a whole month.`,
    vocab: [
      ['sunrise', 'quyosh chiqishi', 'the time when the sun comes up', 'I watched the sunrise over the peaks.'],
      ['peaks', 'cho\u2018qqilar', 'the high pointed tops of mountains', 'The sunrise over the peaks was amazing.'],
      ['goats', 'echkilar', 'farm animals with horns', 'My aunt keeps goats.'],
      ['amazing', 'ajoyib', 'very surprising and wonderful', 'The colours were amazing.'],
      ['neighbours', 'qo\u2018shnilar', 'people who live near you', 'The neighbours came to our house.'],
      ['miss', 'sog\u2018inmoq', 'to feel sad about something you do not have', 'I did not miss them at all.'],
    ],
    questions: [
      { type: 'mc', prompt: 'Where did the writer spend the holiday?', options: ['At the sea', 'In the mountains', 'In the capital'], answer: 1, explanation: 'I spent two weeks at my aunt\u2019s house in the mountains.' },
      { type: 'mc', prompt: 'What animals does the aunt keep?', options: ['Cows', 'Sheep', 'Goats'], answer: 2, explanation: 'My aunt keeps goats.' },
      { type: 'mc', prompt: 'What did they do in the evenings?', options: ['Watched TV', 'Sat in the yard and told stories', 'Played games'], answer: 1, explanation: 'We sat in the yard, drank hot tea, and told stories.' },
      { type: 'tf', prompt: 'The water in the river was warm.', answer: false, explanation: 'The water was ice cold.' },
      { type: 'tf', prompt: 'The writer helped feed the goats.', answer: true, explanation: 'I helped her feed the goats.' },
      { type: 'fill', prompt: 'Every morning I got up early and watched the ___ over the peaks.', answer: 'sunrise', explanation: 'The passage says: watched the sunrise over the peaks.' },
      { type: 'fill', prompt: 'In the afternoons we walked to the ___.', answer: 'river', explanation: 'The passage says: we walked to the river.' },
      { type: 'match', prompt: 'Match the time to the activity.', left: ['morning', 'afternoon', 'evening', 'August'], right: ['they told stories in the yard', 'the writer watched the sunrise', 'the holiday happened then', 'they walked to the river'], pairs: [1, 3, 0, 2], explanation: 'morning - sunrise; afternoon - river; evening - stories; August - the holiday.' },
      { type: 'short', prompt: 'What did the aunt grow?', answer: 'apples', accepted: ['apples', 'apple'], explanation: 'My aunt keeps goats and grows apples.' },
      { type: 'short', prompt: 'How did the writer feel after the holiday?', answer: 'strong and happy', accepted: ['strong and happy', 'happy', 'strong'], explanation: 'I felt strong and happy.' },
    ],
  },
  {
    slug: 'a2-09-my-first-job',
    title: 'My First Job',
    passage: `Last summer I worked in my uncle's bakery for one month. I got up at five o'clock in the morning because the bread must be fresh for breakfast.

My first job was to carry flour and water. It was hard, and my arms hurt after the first day. Then my uncle taught me to make small bread rolls. My first rolls looked funny, but customers bought them anyway.

I learned to work fast and to be polite. The customers always said "thank you", and it made me feel good. I worked six days a week and rested on Sundays.

At the end of the month, my uncle paid me my first salary. I bought new trainers with the money and saved the rest. Now I understand my parents better. Money is not easy to earn.

It was a hot, tiring, and wonderful summer.`,
    vocab: [
      ['bakery', 'nonvoyxona', 'a place where bread is made', 'I worked in my uncle\u2019s bakery.'],
      ['flour', 'un', 'a white powder used for bread', 'My first job was to carry flour and water.'],
      ['customers', 'mijozlar', 'people who buy things', 'Customers bought them anyway.'],
      ['polite', 'odobli', 'behaving in a respectful way', 'I learned to be polite.'],
      ['salary', 'oylik', 'money you get for your work', 'My uncle paid me my first salary.'],
      ['earn', 'ishlab topmoq', 'to get money for work', 'Money is not easy to earn.'],
    ],
    questions: [
      { type: 'mc', prompt: 'Where did the writer work?', options: ['In a cafe', 'In a bakery', 'In a shop'], answer: 1, explanation: 'The passage says: I worked in my uncle\u2019s bakery.' },
      { type: 'mc', prompt: 'What was the first job?', options: ['Making bread rolls', 'Carrying flour and water', 'Selling bread'], answer: 1, explanation: 'My first job was to carry flour and water.' },
      { type: 'mc', prompt: 'What did the writer buy?', options: ['A phone', 'New trainers', 'A bike'], answer: 1, explanation: 'I bought new trainers with the money.' },
      { type: 'tf', prompt: 'The writer worked seven days a week.', answer: false, explanation: 'He worked six days a week and rested on Sundays.' },
      { type: 'tf', prompt: 'The customers bought the first funny-looking rolls.', answer: true, explanation: 'My first rolls looked funny, but customers bought them anyway.' },
      { type: 'fill', prompt: 'My uncle taught me to make small bread ___.', answer: 'rolls', explanation: 'The passage says: small bread rolls.' },
      { type: 'fill', prompt: 'At the end of the month, my uncle paid me my first ___.', answer: 'salary', explanation: 'The passage says: my first salary.' },
      { type: 'match', prompt: 'Match the word to what the passage says.', left: ['bread', 'customers', 'Sundays', 'salary'], right: ['must be fresh for breakfast', 'the day off', 'money for the work', 'always said thank you'], pairs: [0, 3, 1, 2], explanation: 'bread - fresh; customers - thank you; Sundays - day off; salary - money.' },
      { type: 'short', prompt: 'What time did the writer get up?', answer: "at five o'clock", accepted: ['at five oclock', 'five', '5', 'five oclock', 'at five', '5 oclock'], explanation: 'I got up at five o\u2019clock in the morning.' },
      { type: 'short', prompt: 'How does the writer describe the summer?', answer: 'hot, tiring, and wonderful', accepted: ['hot tiring and wonderful', 'wonderful', 'tiring', 'hot'], explanation: 'It was a hot, tiring, and wonderful summer.' },
    ],
  },
  {
    slug: 'a2-10-public-transport',
    title: 'Public Transport',
    passage: `I live in Tashkent, and I do not have a car. I use public transport every day. The metro is my favourite. It is fast, cheap, and cool in summer. The stations are beautiful, like small museums. My favourite one has blue ceilings and big chandeliers.

In the morning the metro is full of people. Everybody goes to work or school. Sometimes I read a book on the way.

Buses are slower because of traffic, but they go to more places. I have a transport card, so I do not need cash. One ride costs about 1,400 sums.

My grandfather remembers old yellow buses without air conditioning. He says the new buses are much more comfortable. I agree.

Public transport saves money and helps the air stay cleaner. One bus can carry fifty people. That means fifty fewer cars on the road.`,
    vocab: [
      ['metro', 'metro', 'an underground train', 'The metro is my favourite.'],
      ['traffic', 'tirbandlik', 'many cars on the road', 'Buses are slower because of traffic.'],
      ['cash', 'naqd pul', 'money in notes and coins', 'I do not need cash.'],
      ['comfortable', 'qulay', 'nice to sit in; not hard', 'The new buses are much more comfortable.'],
      ['save', 'tejamoq', 'to keep money or time instead of losing it', 'Public transport saves money.'],
      ['ride', 'safar', 'a journey in a vehicle', 'One ride costs about 1,400 sums.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What is the writer\u2019s favourite transport?', options: ['The bus', 'The metro', 'Taxis'], answer: 1, explanation: 'The metro is my favourite.' },
      { type: 'mc', prompt: 'What does the favourite station have?', options: ['Red walls', 'Blue ceilings and big chandeliers', 'No people'], answer: 1, explanation: 'My favourite one has blue ceilings and big chandeliers.' },
      { type: 'mc', prompt: 'Why do buses go slower?', options: ['They are old', 'Because of traffic', 'Drivers rest'], answer: 1, explanation: 'Buses are slower because of traffic.' },
      { type: 'tf', prompt: 'The writer needs cash for one ride.', answer: false, explanation: 'He has a transport card, so he does not need cash.' },
      { type: 'tf', prompt: 'One bus can carry fifty people.', answer: true, explanation: 'One bus can carry fifty people.' },
      { type: 'fill', prompt: 'I have a transport ___ , so I do not need cash.', answer: 'card', explanation: 'The passage says: I have a transport card.' },
      { type: 'fill', prompt: 'One bus can carry ___ people.', answer: 'fifty', accepted: ['fifty', '50'], explanation: 'The passage says: One bus can carry fifty people.' },
      { type: 'match', prompt: 'Match the word to what the passage says.', left: ['metro', 'buses', 'card', 'grandfather'], right: ['remembers old yellow buses', 'slower but go to more places', 'fast and cheap', 'you do not need cash with it'], pairs: [2, 1, 3, 0], explanation: 'metro - fast and cheap; buses - slower; card - no cash; grandfather - old buses.' },
      { type: 'short', prompt: 'What does the writer do on the way?', answer: 'reads a book', accepted: ['reads a book', 'reads', 'read a book', 'reading a book', 'reading'], explanation: 'Sometimes I read a book on the way.' },
      { type: 'short', prompt: 'How much does one ride cost?', answer: '1400 sums', accepted: ['1400 sums', '1400', 'about 1400 sums', 'about 1400'], explanation: 'One ride costs about 1,400 sums.' },
    ],
  },
  {
    slug: 'a2-11-a-visit-to-the-dentist',
    title: 'A Visit to the Dentist',
    passage: `I was afraid of dentists for a long time. Last Tuesday my tooth started to hurt at night, so I could not sleep. In the morning my mother made an appointment at a new dental clinic.

I was nervous in the waiting room. My hands were cold. Then the nurse called my name. The dentist was a young woman with a warm smile. She showed me all the tools and explained everything before she started. "Raise your left hand if it hurts," she said.

She found a small hole in my tooth and cleaned it. It took twenty minutes, and it did not hurt at all. She told me to brush my teeth twice a day and to eat less sugar.

Now I am not afraid of dentists. I even look forward to my next visit in six months.`,
    vocab: [
      ['appointment', 'qabulga yozilish', 'an arranged time to meet a doctor', 'My mother made an appointment.'],
      ['clinic', 'klinika', 'a place where doctors see patients', 'A new dental clinic.'],
      ['nervous', 'xavotirli', 'worried about something', 'I was nervous in the waiting room.'],
      ['tools', 'asboblar', 'things used to do a job', 'She showed me all the tools.'],
      ['hole', 'teshik', 'an empty space in something solid', 'She found a small hole in my tooth.'],
      ['explain', 'tushuntirmoq', 'to make something clear', 'She explained everything before she started.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What happened last Tuesday?', options: ['The writer\u2019s tooth hurt', 'The writer had a cold', 'The writer broke a tooth'], answer: 0, explanation: 'My tooth started to hurt at night.' },
      { type: 'mc', prompt: 'How long did the treatment take?', options: ['Ten minutes', 'Twenty minutes', 'One hour'], answer: 1, explanation: 'It took twenty minutes.' },
      { type: 'mc', prompt: 'What advice did the dentist give?', options: ['Eat more sugar', 'Brush once a day', 'Brush twice a day and eat less sugar'], answer: 2, explanation: 'Brush my teeth twice a day and eat less sugar.' },
      { type: 'tf', prompt: 'The dentist was an old man.', answer: false, explanation: 'The dentist was a young woman.' },
      { type: 'tf', prompt: 'The treatment did not hurt at all.', answer: true, explanation: 'It did not hurt at all.' },
      { type: 'fill', prompt: 'She found a small ___ in my tooth and cleaned it.', answer: 'hole', explanation: 'The passage says: a small hole in my tooth.' },
      { type: 'fill', prompt: 'She told me to brush my teeth twice a ___.', answer: 'day', explanation: 'The passage says: brush my teeth twice a day.' },
      { type: 'match', prompt: 'Match the person to what they did.', left: ['mother', 'nurse', 'dentist', 'writer'], right: ['called the patient\u2019s name', 'made the appointment', 'was afraid at first', 'explained the tools'], pairs: [1, 0, 3, 2], explanation: 'mother - appointment; nurse - called the name; writer - afraid; dentist - explained.' },
      { type: 'short', prompt: 'At what time of day did the tooth start to hurt?', answer: 'at night', accepted: ['at night', 'night'], explanation: 'Last Tuesday my tooth started to hurt at night.' },
      { type: 'short', prompt: 'When is the next visit?', answer: 'in six months', accepted: ['in six months', 'six months', 'in 6 months', '6 months'], explanation: 'My next visit in six months.' },
    ],
  },
  {
    slug: 'a2-12-sports-and-exercise',
    title: 'Sports and Exercise',
    passage: `Exercise is important for everybody, not only for sportsmen. Our body needs movement like a car needs fuel. Doctors say that thirty minutes of exercise a day makes your heart strong.

You do not need an expensive gym. Walking, running, swimming, and dancing are free or cheap. My friend Aziz goes to the gym three times a week. He lifts weights and runs on the treadmill. I prefer team sports. I play volleyball with my classmates on Wednesdays and Fridays. It is fun, and we laugh a lot.

My sister does yoga in her room every morning. She says yoga helps her concentrate at school.

The most important rule is regularity. One long training day is not so useful as short exercises every day. Also remember to drink water before and after training. Turn off the TV, put on your trainers, and move!`,
    vocab: [
      ['exercise', 'mashq', 'physical activity for health', 'Exercise is important for everybody.'],
      ['gym', 'sportzal', 'a place with equipment for exercise', 'Aziz goes to the gym three times a week.'],
      ['prefer', 'afzal ko\u2018rmoq', 'to like one thing more than another', 'I prefer team sports.'],
      ['concentrate', 'e\u2019tiborni jamlamoq', 'to give all your attention to something', 'Yoga helps her concentrate at school.'],
      ['regularity', 'muntazamlik', 'doing something often and evenly', 'The most important rule is regularity.'],
      ['heart', 'yurak', 'the organ that pumps blood', 'Exercise makes your heart strong.'],
    ],
    questions: [
      { type: 'mc', prompt: 'How much exercise do doctors recommend daily?', options: ['Ten minutes', 'Thirty minutes', 'Two hours'], answer: 1, explanation: 'Doctors say that thirty minutes of exercise a day.' },
      { type: 'mc', prompt: 'What sports does the writer play?', options: ['Football', 'Volleyball', 'Basketball'], answer: 1, explanation: 'I play volleyball with my classmates.' },
      { type: 'mc', prompt: 'When does the sister do yoga?', options: ['In the evening', 'Every morning', 'At weekends'], answer: 1, explanation: 'My sister does yoga every morning.' },
      { type: 'tf', prompt: 'You need an expensive gym to be healthy.', answer: false, explanation: 'You do not need an expensive gym.' },
      { type: 'tf', prompt: 'The writer plays volleyball twice a week.', answer: true, explanation: 'On Wednesdays and Fridays.' },
      { type: 'fill', prompt: 'Doctors say thirty minutes of exercise a day makes your ___ strong.', answer: 'heart', explanation: 'The passage says: makes your heart strong.' },
      { type: 'fill', prompt: 'One long training day is not so useful as short exercises every ___.', answer: 'day', explanation: 'The passage says: short exercises every day.' },
      { type: 'match', prompt: 'Match the person to their activity.', left: ['Aziz', 'the writer', 'the sister', 'doctors'], right: ['recommend thirty minutes a day', 'lifts weights at the gym', 'plays volleyball with classmates', 'does yoga in her room'], pairs: [1, 2, 3, 0], explanation: 'Aziz - gym; the writer - volleyball; the sister - yoga; doctors - advice.' },
      { type: 'short', prompt: 'How many times a week does Aziz go to the gym?', answer: 'three times', accepted: ['three times', '3 times', 'three', '3'], explanation: 'Aziz goes to the gym three times a week.' },
      { type: 'short', prompt: 'What should you drink before and after training?', answer: 'water', explanation: 'Remember to drink water before and after training.' },
    ],
  },
  {
    slug: 'a2-13-cooking-a-special-dinner',
    title: 'Cooking a Special Dinner',
    passage: `Yesterday my parents had their wedding anniversary. I decided to cook dinner for them. It was my first real dinner for guests.

In the morning I asked my grandmother for her secret soup recipe. Then I went to the market and bought chicken, potatoes, and cream. At home I put on my mother's apron and started. I cut the onions and cried a little. I boiled the soup slowly and added salt and pepper. For the main course I made fried rice with vegetables. The kitchen was a mess, but the food smelled wonderful.

I set the table with the good plates and candles. When my parents came home, they were very surprised. The soup was a little too salty, but they ate everything and smiled.

"This is the best dinner in the world," my father said. I think he was not completely honest, but it was a lovely evening.`,
    vocab: [
      ['anniversary', 'yillik', 'a date remembered every year', 'My parents had their wedding anniversary.'],
      ['recipe', 'retsept', 'instructions for cooking a dish', 'I asked my grandmother for her secret soup recipe.'],
      ['apron', 'fartuk', 'cloth worn in front to protect clothes', 'I put on my mother\u2019s apron.'],
      ['boil', 'qaynatmoq', 'to cook in very hot water', 'I boiled the soup slowly.'],
      ['mess', 'tartibsizlik', 'a state of untidiness', 'The kitchen was a mess.'],
      ['surprised', 'hayron', 'feeling something unexpected happened', 'They were very surprised.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What was the occasion?', options: ['A birthday', 'A wedding anniversary', 'A school party'], answer: 1, explanation: 'My parents had their wedding anniversary.' },
      { type: 'mc', prompt: 'What did the writer buy at the market?', options: ['Beef and rice', 'Chicken, potatoes, and cream', 'Only vegetables'], answer: 1, explanation: 'I bought chicken, potatoes, and cream.' },
      { type: 'mc', prompt: 'How was the soup?', options: ['Perfect', 'A little too salty', 'Cold'], answer: 1, explanation: 'The soup was a little too salty.' },
      { type: 'tf', prompt: 'The writer set the table with good plates and candles.', answer: true, explanation: 'I set the table with the good plates and candles.' },
      { type: 'tf', prompt: 'The soup was too sweet.', answer: false, explanation: 'The soup was a little too salty.' },
      { type: 'fill', prompt: 'In the morning I asked my grandmother for her secret soup ___.', answer: 'recipe', explanation: 'The passage says: her secret soup recipe.' },
      { type: 'fill', prompt: 'I cut the ___ and cried a little.', answer: 'onions', explanation: 'The passage says: I cut the onions and cried a little.' },
      { type: 'match', prompt: 'Match the word to what the passage says.', left: ['soup', 'main course', 'kitchen', 'parents'], right: ['was a mess', 'came home and were surprised', 'fried rice with vegetables', 'boiled slowly with salt and pepper'], pairs: [3, 2, 0, 1], explanation: 'soup - boiled; main course - fried rice; kitchen - mess; parents - surprised.' },
      { type: 'short', prompt: 'Who gave the writer the recipe?', answer: 'grandmother', accepted: ['grandmother', 'my grandmother', 'his grandmother', 'grandma'], explanation: 'I asked my grandmother for her secret soup recipe.' },
      { type: 'short', prompt: 'What did the father say about the dinner?', answer: 'the best dinner in the world', accepted: ['the best dinner in the world', 'best dinner in the world'], explanation: '"This is the best dinner in the world," my father said.' },
    ],
  },
  {
    slug: 'a2-14-the-lost-phone',
    title: 'The Lost Phone',
    passage: `On Monday I lost my phone at school. I looked for it everywhere: in the classroom, in the library, and in the playground. My heart was beating fast. The phone was a birthday present, and it had all my photos.

My best friend Kamola helped me. She called my number, but nobody answered. Then our teacher, Mrs Rahimova, had an idea. "Think slowly," she said. "Where did you use it last?"

I remembered the last place: the school canteen. I ate an apple there and put my phone on the tray. We ran to the canteen. The phone was not on the table. I almost cried. Then the cook smiled and opened a drawer. Somebody found the phone on the floor and gave it to her.

I said "thank you" three times. Now I keep my phone in my bag, not on the tray.`,
    vocab: [
      ['lose', 'yo\u2018qotmoq', 'to not know where something is', 'On Monday I lost my phone at school.'],
      ['playground', 'o\u2018yin maydonchasi', 'an outdoor place for children to play', 'I looked in the classroom, library, and playground.'],
      ['beat', 'urmoq', 'to hit again and again', 'My heart was beating fast.'],
      ['canteen', 'oshxona', 'a place to eat at school or work', 'The last place: the school canteen.'],
      ['tray', 'podnos', 'a flat board for carrying food', 'I put my phone on the tray.'],
      ['drawer', 'tortma', 'a box that slides in and out of furniture', 'The cook opened a drawer.'],
    ],
    questions: [
      { type: 'mc', prompt: 'Where did the writer lose the phone?', options: ['In the library', 'In the canteen', 'In the playground'], answer: 1, explanation: 'I remembered the last place: the school canteen.' },
      { type: 'mc', prompt: 'Who called the number?', options: ['The teacher', 'The cook', 'Kamola'], answer: 2, explanation: 'Kamola called my number.' },
      { type: 'mc', prompt: 'Who opened the drawer?', options: ['The cook', 'Kamola', 'The teacher'], answer: 0, explanation: 'The cook smiled and opened a drawer.' },
      { type: 'tf', prompt: 'The phone had photos on it.', answer: true, explanation: 'It had all my photos.' },
      { type: 'tf', prompt: 'The phone was on the table in the canteen.', answer: false, explanation: 'Somebody found it on the floor.' },
      { type: 'fill', prompt: 'I ate an apple there and put my phone on the ___.', answer: 'tray', explanation: 'The passage says: put my phone on the tray.' },
      { type: 'fill', prompt: 'The cook smiled and opened a ___.', answer: 'drawer', explanation: 'The passage says: opened a drawer.' },
      { type: 'match', prompt: 'Match the person to what they did.', left: ['Kamola', 'Mrs Rahimova', 'the cook', 'I'], right: ['kept the phone in a drawer', 'looked everywhere', 'suggested thinking slowly', 'called my number'], pairs: [3, 2, 0, 1], explanation: 'Kamola - called; teacher - suggested; cook - drawer; I - looked everywhere.' },
      { type: 'short', prompt: 'What day did the writer lose the phone?', answer: 'Monday', accepted: ['monday', 'on monday'], explanation: 'On Monday I lost my phone at school.' },
      { type: 'short', prompt: 'Where should the phone be kept now?', answer: 'in my bag', accepted: ['in my bag', 'in the bag', 'bag', 'in his bag'], explanation: 'Now I keep my phone in my bag.' },
    ],
  },
  {
    slug: 'a2-15-moving-to-a-new-flat',
    title: 'Moving to a New Flat',
    passage: `Next month my family is moving to a new flat. It is on the seventh floor of a tall building. Our old flat is small, and my sister and I share one room. In the new flat we will each have our own room.

I am happy, but moving is a lot of work. We have already packed our books in twelve boxes. My father will carry the heavy furniture with his friends. My mother is choosing new curtains for the kitchen.

I am a little sad too. I will miss our old neighbours, especially Mr Karim. He always gave us sweets and told funny stories about the city. My parents say we can visit him.

The new area has a big playground and a sports school near the metro station. My sister and I plan to join the sports school. New places bring new friends.`,
    vocab: [
      ['move', 'ko\u2018chmoq', 'to go and live in a new place', 'My family is moving to a new flat.'],
      ['flat', 'kvartira', 'a home inside a big building', 'The new flat is on the seventh floor of a tall building.'],
      ['furniture', 'mebel', 'tables, beds, and chairs', 'My father will carry the heavy furniture.'],
      ['curtains', 'pardalar', 'hanging cloth at windows', 'My mother is choosing new curtains.'],
      ['sweets', 'shirinliklar', 'candies and chocolates', 'He always gave us sweets.'],
      ['area', 'hudud', 'a part of a town or city', 'The new area has a big playground.'],
    ],
    questions: [
      { type: 'mc', prompt: 'Which floor is the new flat on?', options: ['The first', 'The fifth', 'The seventh'], answer: 2, explanation: 'It is on the seventh floor.' },
      { type: 'mc', prompt: 'What has the family already packed?', options: ['Clothes', 'Books', 'Toys'], answer: 1, explanation: 'We have already packed our books in twelve boxes.' },
      { type: 'mc', prompt: 'What is near the new flat?', options: ['A cinema', 'A sports school and playground', 'A factory'], answer: 1, explanation: 'A big playground and a sports school near the metro station.' },
      { type: 'tf', prompt: 'The children will share a room in the new flat.', answer: false, explanation: 'We will each have our own room.' },
      { type: 'tf', prompt: 'Mr Karim told funny stories.', answer: true, explanation: 'He told funny stories about the city.' },
      { type: 'fill', prompt: 'In the new flat we will each have our own ___.', answer: 'room', explanation: 'The passage says: our own room.' },
      { type: 'fill', prompt: 'We have already packed our books in twelve ___.', answer: 'boxes', explanation: 'The passage says: packed our books in twelve boxes.' },
      { type: 'match', prompt: 'Match the person to what the passage says.', left: ['father', 'mother', 'Mr Karim', 'sister and I'], right: ['gave us sweets', 'will carry the furniture', 'will join the sports school', 'is choosing new curtains'], pairs: [1, 3, 0, 2], explanation: 'father - furniture; mother - curtains; Mr Karim - sweets; children - sports school.' },
      { type: 'short', prompt: 'What will the children join?', answer: 'the sports school', accepted: ['the sports school', 'sports school'], explanation: 'We plan to join the sports school.' },
      { type: 'short', prompt: 'Who always gave the family sweets?', answer: 'Mr Karim', accepted: ['mr karim', 'karim', 'mister karim'], explanation: 'Mr Karim always gave us sweets.' },
    ],
  },
  {
    slug: 'a2-16-my-neighbours',
    title: 'My Neighbours',
    passage: `Good neighbours are like a second family. I live in a house with three flats. On the ground floor there is Mr and Mrs Saidov. They are retired teachers. Every spring they plant flowers near the entrance, and our yard looks like a small garden.

My family lives on the first floor. On the second floor there is a young family with a baby. Sometimes the baby cries at night, but nobody is angry. We understand: everybody was a baby once.

Last winter our heating broke. It was minus fifteen outside. The Saidovs invited us to their warm flat, and we drank tea together for three days. When their car broke down in summer, my father helped to repair it.

We also share things: bread, tools, and books. My mother says, "A good neighbour is closer than a far relative." I think she is right.`,
    vocab: [
      ['retired', 'nafaqadagi', 'no longer working because of age', 'They are retired teachers.'],
      ['entrance', 'kirish', 'the door where you go in', 'They plant flowers near the entrance.'],
      ['heating', 'isitish', 'the system that keeps a building warm', 'Last winter our heating broke.'],
      ['broke', 'buzildi', 'stopped working', 'Their car broke down in summer.'],
      ['repair', 'ta\u2019mirlamoq', 'to fix something broken', 'My father helped to repair it.'],
      ['relative', 'qarindosh', 'a member of your family', 'A good neighbour is closer than a far relative.'],
    ],
    questions: [
      { type: 'mc', prompt: 'Who are Mr and Mrs Saidov?', options: ['Young doctors', 'Retired teachers', 'Engineers'], answer: 1, explanation: 'They are retired teachers.' },
      { type: 'mc', prompt: 'What happened last winter?', options: ['The water broke', 'The heating broke', 'The car broke'], answer: 1, explanation: 'Last winter our heating broke.' },
      { type: 'mc', prompt: 'What does the mother say about a good neighbour?', options: ['Richer than money', 'Closer than a far relative', 'Better than friends'], answer: 1, explanation: 'A good neighbour is closer than a far relative.' },
      { type: 'tf', prompt: 'The baby cries and the neighbours are angry.', answer: false, explanation: 'Nobody is angry. Everybody was a baby once.' },
      { type: 'tf', prompt: 'The father repaired the Saidovs\u2019 car.', answer: true, explanation: 'My father helped to repair it.' },
      { type: 'fill', prompt: 'Every spring they plant ___ near the entrance.', answer: 'flowers', explanation: 'The passage says: they plant flowers near the entrance.' },
      { type: 'fill', prompt: 'The Saidovs invited us to their warm ___.', answer: 'flat', explanation: 'The passage says: to their warm flat.' },
      { type: 'match', prompt: 'Match the person to what the passage says.', left: ['Saidovs', 'the baby', 'my father', 'my family'], right: ['drank tea with the Saidovs for three days', 'plant flowers every spring', 'cries at night sometimes', 'helped repair the car'], pairs: [1, 2, 3, 0], explanation: 'Saidovs - flowers; baby - cries; father - repair; family - tea.' },
      { type: 'short', prompt: 'How many flats are in the house?', answer: 'three', accepted: ['three', '3'], explanation: 'I live in a house with three flats.' },
      { type: 'short', prompt: 'How cold was it outside?', answer: 'minus fifteen', accepted: ['minus fifteen', '-15', 'minus 15', 'fifteen below zero'], explanation: 'It was minus fifteen outside.' },
    ],
  },
  {
    slug: 'a2-17-joining-the-library',
    title: 'Joining the Library',
    passage: `Our city library is an old building with tall windows. Last September I became a member. It is free for students. First, you fill in a form and show your student card. Then they give you a plastic card with a number.

The library has three floors. On the first floor there are books for children. The second floor is for teenagers: novels, comics, and magazines. The third floor has a quiet reading room and free internet.

I go there every Thursday after school. You can borrow four books for two weeks. If you need more time, you can renew them online. I have already read five detective stories this year. My favourite writer is Agatha Christie.

The librarians are very helpful. Once they found an old book about the history of Tashkent for my school project. Libraries are not boring. They are doors to a thousand worlds.`,
    vocab: [
      ['library', 'kutubxona', 'a place with many books to read or borrow', 'Our city library is an old building.'],
      ['member', 'a\u2018zo', 'a person who belongs to a group', 'Last September I became a member.'],
      ['borrow', 'qarzga olmoq', 'to take something for a short time', 'You can borrow four books.'],
      ['renew', 'uzaytirmoq', 'to make valid for more time', 'You can renew them online.'],
      ['detective', 'detektiv', 'a story about solving crimes', 'I have read five detective stories.'],
      ['novels', 'romanlar', 'long stories in books', 'The second floor is for novels.'],
    ],
    questions: [
      { type: 'mc', prompt: 'How much does membership cost for students?', options: ['It is free', 'Ten dollars', 'Twenty thousand sums'], answer: 0, explanation: 'It is free for students.' },
      { type: 'mc', prompt: 'How many books can you borrow?', options: ['Two', 'Four', 'Six'], answer: 1, explanation: 'You can borrow four books for two weeks.' },
      { type: 'mc', prompt: 'Who is the writer\u2019s favourite writer?', options: ['A historian', 'Agatha Christie', 'A local poet'], answer: 1, explanation: 'My favourite writer is Agatha Christie.' },
      { type: 'tf', prompt: 'The library has a quiet reading room on the third floor.', answer: true, explanation: 'The third floor has a quiet reading room.' },
      { type: 'tf', prompt: 'You must return books in one week.', answer: false, explanation: 'You can borrow four books for two weeks.' },
      { type: 'fill', prompt: 'You can borrow four books for two ___.', answer: 'weeks', explanation: 'The passage says: four books for two weeks.' },
      { type: 'fill', prompt: 'I have already read five ___ stories this year.', answer: 'detective', explanation: 'The passage says: five detective stories.' },
      { type: 'match', prompt: 'Match the floor to its content.', left: ['first floor', 'second floor', 'third floor', 'card'], right: ['novels, comics, and magazines', 'books for children', 'you get it after the form', 'a quiet room and free internet'], pairs: [1, 0, 3, 2], explanation: 'first - children; second - novels; third - quiet room; card - after the form.' },
      { type: 'short', prompt: 'How often does the writer go to the library?', answer: 'every Thursday', accepted: ['every thursday', 'thursday', 'on thursday'], explanation: 'I go there every Thursday after school.' },
      { type: 'short', prompt: 'What did the librarians find for the project?', answer: 'an old book about the history of Tashkent', accepted: ['an old book about the history of tashkent', 'a book about the history of tashkent', 'an old book', 'book about history of tashkent'], explanation: 'They found an old book about the history of Tashkent.' },
    ],
  },
  {
    slug: 'a2-18-a-rainy-sunday',
    title: 'A Rainy Sunday',
    passage: `Last Sunday it rained all day. My friend and I wanted to play football outside, but the rain stopped us. At first I was bored. I sat by the window and watched the drops run down the glass.

Then my mother said, "Rainy days are for cosy things." So we made a plan. We built a house of blankets between two chairs. My little brother brought his toy dinosaurs. We played there for two hours.

Then we made hot chocolate and watched a funny film together. In the afternoon the power went off because of the storm. We lit candles and my father told us a story about his childhood.

Outside, the wind was strong, but inside it was warm and bright. Sometimes a rainy day is the best day of the month.`,
    vocab: [
      ['bored', 'zerikkan', 'feeling tired because nothing is interesting', 'At first I was bored.'],
      ['cosy', 'shinam', 'warm and comfortable', 'Rainy days are for cosy things.'],
      ['blanket', 'yopinchoq', 'a warm cover for a bed', 'We built a house of blankets.'],
      ['storm', 'bo\u2018ron', 'very bad weather with wind and rain', 'The power went off because of the storm.'],
      ['power', 'tok', 'electricity', 'The power went off in the afternoon.'],
      ['drops', 'tomchilar', 'small round shapes of water', 'I watched the drops run down the glass.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What did the friends want to do?', options: ['Watch a film', 'Play football', 'Swim'], answer: 1, explanation: 'We wanted to play football outside.' },
      { type: 'mc', prompt: 'What did they build?', options: ['A tree house', 'A house of blankets', 'A tent'], answer: 1, explanation: 'We built a house of blankets between two chairs.' },
      { type: 'mc', prompt: 'Why did the power go off?', options: ['Somebody broke it', 'Because of the storm', 'They forgot to pay'], answer: 1, explanation: 'The power went off because of the storm.' },
      { type: 'tf', prompt: 'The writer was bored all day.', answer: false, explanation: 'He was bored at first, then they played and watched a film.' },
      { type: 'tf', prompt: 'The father told a story about his childhood.', answer: true, explanation: 'My father told us a story about his childhood.' },
      { type: 'fill', prompt: 'We lit ___ and my father told us a story.', answer: 'candles', explanation: 'The passage says: We lit candles.' },
      { type: 'fill', prompt: 'We made hot ___ and watched a funny film.', answer: 'chocolate', explanation: 'The passage says: we made hot chocolate.' },
      { type: 'match', prompt: 'Match the person to what they did.', left: ['rain', 'mother', 'brother', 'father'], right: ['brought toy dinosaurs', 'told a story', 'stopped the football game', 'said rainy days are for cosy things'], pairs: [2, 3, 0, 1], explanation: 'rain - stopped football; mother - cosy things; brother - dinosaurs; father - story.' },
      { type: 'short', prompt: 'What did they watch?', answer: 'a funny film', accepted: ['a funny film', 'funny film', 'film'], explanation: 'We watched a funny film together.' },
      { type: 'short', prompt: 'What did they drink?', answer: 'hot chocolate', accepted: ['hot chocolate', 'chocolate'], explanation: 'We made hot chocolate.' },
    ],
  },
  {
    slug: 'a2-19-road-safety',
    title: 'Road Safety',
    passage: `Every year many people have accidents on the roads. Most accidents happen because people are in a hurry or do not follow the rules.

Here are the most important rules. When you cross the street, always use the zebra crossing. First stop, look left, look right, and then look left again. Never run across the road. Wait for the green light. Red means stop, yellow means wait, and green means go, but still look around.

If there is no pavement, walk on the left side of the road, facing the cars. At night wear something bright so drivers can see you. In the car, always wear your seatbelt, even for short trips. Children under twelve should sit in the back.

Roads are for everybody: drivers, cyclists, and pedestrians. If we all follow the rules, we will all get home safely.`,
    vocab: [
      ['accident', 'baxtsiz hodisa', 'an unexpected event that causes damage or injury', 'Many people have accidents on the roads.'],
      ['rules', 'qoidalar', 'instructions that say what you must do', 'People do not follow the rules.'],
      ['zebra crossing', 'piyodalar o\u2018tish joyi', 'white stripes where people cross the road', 'Always use the zebra crossing.'],
      ['pavement', 'piyodalar yo\u2018lkasi', 'the path next to the road for walking', 'If there is no pavement, walk on the left side.'],
      ['seatbelt', 'xavfsizlik kamari', 'the belt that holds you in a car seat', 'Always wear your seatbelt.'],
      ['pedestrian', 'piyoda', 'a person walking on the street', 'Roads are for pedestrians too.'],
    ],
    questions: [
      { type: 'mc', prompt: 'Why do most accidents happen?', options: ['Bad weather', 'People are in a hurry and do not follow rules', 'Old cars'], answer: 1, explanation: 'People are in a hurry or do not follow the rules.' },
      { type: 'mc', prompt: 'What does yellow light mean?', options: ['Go', 'Wait', 'Turn left'], answer: 1, explanation: 'Yellow means wait.' },
      { type: 'mc', prompt: 'Where should children under twelve sit?', options: ['In the front', 'In the back', 'In the middle'], answer: 1, explanation: 'Children under twelve should sit in the back.' },
      { type: 'tf', prompt: 'You should run across the road quickly.', answer: false, explanation: 'Never run across the road.' },
      { type: 'tf', prompt: 'At night you should wear something bright.', answer: true, explanation: 'At night wear something bright so drivers can see you.' },
      { type: 'fill', prompt: 'Always wear your ___ , even for short trips.', answer: 'seatbelt', explanation: 'The passage says: always wear your seatbelt.' },
      { type: 'fill', prompt: 'If there is no pavement, walk on the ___ side of the road.', answer: 'left', explanation: 'The passage says: walk on the left side of the road.' },
      { type: 'match', prompt: 'Match the word to its meaning.', left: ['red light', 'green light', 'zebra crossing', 'seatbelt'], right: ['saves you in the car', 'means stop', 'the safe place to cross', 'means go, but still look around'], pairs: [1, 3, 2, 0], explanation: 'red - stop; green - go; zebra - safe crossing; seatbelt - saves you.' },
      { type: 'short', prompt: 'Which side of the road should you walk on without a pavement?', answer: 'the left side', accepted: ['the left side', 'left', 'left side', 'the left'], explanation: 'Walk on the left side of the road, facing the cars.' },
      { type: 'short', prompt: 'How long should you wear your seatbelt?', answer: 'always', accepted: ['always', 'all the time', 'even for short trips'], explanation: 'Always wear your seatbelt, even for short trips.' },
    ],
  },
  {
    slug: 'a2-20-an-email-to-a-hotel',
    title: 'An Email to a Hotel',
    passage: `Last week I wrote my first email in English. I want to tell you how I did it. My family plans to visit Samarkand in October. My father said, "You learn English, so you write to the hotel."

I was nervous, but I started politely: "Dear Sir or Madam." Then I introduced myself and asked my questions. I wrote four short questions: How much is a double room? Is breakfast included? Can we check in early? Do you have a family room? I also asked about the distance from the train station.

I finished with "I look forward to your reply" and "Best regards". I checked my spelling twice and pressed "Send".

Two days later the hotel answered. The family room costs sixty dollars a night, and breakfast is free for children. Now I believe that English is not only for school. It is a tool that opens doors everywhere.`,
    vocab: [
      ['politely', 'odob bilan', 'in a respectful way', 'I started politely: "Dear Sir or Madam."'],
      ['introduce', 'tanishtirmoq', 'to tell people who you are', 'I introduced myself.'],
      ['included', 'kiritilgan', 'part of the price', 'Is breakfast included?'],
      ['distance', 'masofa', 'how far away something is', 'I asked about the distance from the train station.'],
      ['reply', 'javob', 'an answer', 'I look forward to your reply.'],
      ['tool', 'vosita', 'a thing that helps you do something', 'English is a tool that opens doors.'],
    ],
    questions: [
      { type: 'mc', prompt: 'Where will the family travel?', options: ['Bukhara', 'Samarkand', 'Khiva'], answer: 1, explanation: 'My family plans to visit Samarkand in October.' },
      { type: 'mc', prompt: 'When will they travel?', options: ['In October', 'In August', 'In December'], answer: 0, explanation: 'They plan to visit Samarkand in October.' },
      { type: 'mc', prompt: 'How much is the family room?', options: ['Sixty dollars a night', 'Sixteen dollars a night', 'Free'], answer: 0, explanation: 'The family room costs sixty dollars a night.' },
      { type: 'tf', prompt: 'The writer did not ask about the distance from the station.', answer: false, explanation: 'He also asked about the distance from the train station.' },
      { type: 'tf', prompt: 'Breakfast is free for children.', answer: true, explanation: 'Breakfast is free for children.' },
      { type: 'fill', prompt: 'I also asked about the ___ from the train station.', answer: 'distance', explanation: 'The passage says: about the distance from the train station.' },
      { type: 'fill', prompt: 'I finished with "I look forward to your ___".', answer: 'reply', explanation: 'The passage says: I look forward to your reply.' },
      { type: 'match', prompt: 'Match the part of the email to its example.', left: ['greeting', 'questions', 'spelling', 'reply'], right: ['four short ones about the room', 'came two days later', 'Dear Sir or Madam', 'checked it twice'], pairs: [2, 0, 3, 1], explanation: 'greeting - Dear Sir or Madam; questions - about the room; reply - two days later; spelling - checked twice.' },
      { type: 'short', prompt: 'What did the hotel say about breakfast for children?', answer: 'it is free', accepted: ['it is free', 'free', 'breakfast is free'], explanation: 'Breakfast is free for children.' },
      { type: 'short', prompt: 'When did the hotel answer?', answer: 'two days later', accepted: ['two days later', 'in two days', 'two days'], explanation: 'Two days later the hotel answered.' },
    ],
  },
];
