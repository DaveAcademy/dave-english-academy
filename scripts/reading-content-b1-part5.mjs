// Reading seed content - Level B1 (part 5 of 5: exercises 17-20, 180-300 words each).
// See reading-content-a1.mjs header for the data format.

export const LEVEL = 'b1';
export const WORDS = { min: 180, max: 300 };

export const READINGS = [
  {
    slug: 'b1-17-sports-and-teamwork',
    title: 'Sports and Teamwork',
    passage: `Team sports teach lessons that are difficult to learn from books. On a football field or a basketball court, players must communicate, share responsibility, and trust one another. A talented player who refuses to pass the ball rarely helps the team win. Success depends on cooperation, not only individual skill.
Young people who play team sports often develop better social abilities. They learn how to accept defeat without blaming others, and how to celebrate victory without boasting. They also discover that every member has a role, including those who spend more time on the bench than on the field. Respect for coaches, opponents, and officials is part of the game.
Sports also improve physical health. Regular training strengthens the heart, builds muscles, and helps control weight. It can reduce stress and improve sleep. These benefits are important at every age, although the type and intensity of exercise should suit the individual.
Of course, sport is not always perfectly fair. Some children have more opportunities than others, and pressure from parents or coaches can remove the fun. A healthy sports programme focuses on effort, improvement, and enjoyment rather than trophies alone. Winning is pleasant, but the habits learned through teamwork last much longer than a single result.`,
    vocab: [
      ['cooperation', 'hamkorlik', 'working together toward a shared goal', 'Success depends on cooperation.'],
      ['defeat', 'mag\u2018lubiyat', 'losing a game or competition', 'They learn how to accept defeat.'],
      ['boast', 'maqtanmoq', 'to talk too proudly about your achievements', 'They celebrate without boasting.'],
      ['opponent', 'raqib', 'the person or team you compete against', 'Respect opponents and officials.'],
      ['intensity', 'shiddat', 'the strength or energy of an activity', 'The intensity of exercise should suit the individual.'],
      ['trophy', 'kubok', 'a prize given to the winner', 'Focus on enjoyment rather than trophies alone.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What does team success depend on?', options: ['Individual skill only', 'Cooperation', 'Lucky weather'], answer: 1, explanation: 'The passage says success depends on cooperation, not only individual skill.' },
      { type: 'mc', prompt: 'What do young players learn about defeat?', options: ['To blame others', 'To accept it without blaming others', 'To stop playing'], answer: 1, explanation: 'The passage says they learn to accept defeat without blaming others.' },
      { type: 'mc', prompt: 'What should a healthy sports programme focus on?', options: ['Trophies alone', 'Effort, improvement, and enjoyment', 'Winning every match'], answer: 1, explanation: 'The passage says focus on effort, improvement, and enjoyment.' },
      { type: 'tf', prompt: 'Every team member has a role, including those on the bench.', answer: true, explanation: 'The passage says every member has a role.' },
      { type: 'tf', prompt: 'The passage says sport is always perfectly fair.', answer: false, explanation: 'It says sport is not always perfectly fair.' },
      { type: 'fill', prompt: 'Regular training strengthens the ___.', answer: 'heart', explanation: 'The passage says training strengthens the heart.' },
      { type: 'fill', prompt: 'Pressure from parents or coaches can remove the ___.', answer: 'fun', explanation: 'The passage says pressure can remove the fun.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['cooperation', 'defeat', 'opponent', 'trophy'], right: ['losing a game or competition', 'a prize for the winner', 'working together toward a goal', 'the person or team you compete against'], pairs: [2, 0, 3, 1], explanation: 'cooperation - working together; defeat - losing; opponent - competitor; trophy - prize.' },
      { type: 'short', prompt: 'What lasts much longer than a single result?', answer: 'the habits learned through teamwork', accepted: ['the habits learned through teamwork', 'habits learned through teamwork', 'habits'], explanation: 'The passage says the habits learned through teamwork last longer.' },
    ],
  },
  {
    slug: 'b1-18-food-waste',
    title: 'Reducing Food Waste',
    passage: `Every year, a huge amount of food is thrown away while millions of people do not have enough to eat. Food waste happens at every stage: farmers leave vegetables in fields, shops remove products that are still safe, and families throw away meals they forgot about. This waste costs money and damages the environment, because producing food uses water, land, and energy.
The reasons for waste are often simple. Shops reject fruit that looks unusual, even when it tastes the same. Restaurants serve portions that are too large. Families buy food without a plan, then discover that it has gone bad in the fridge. In many countries, the words "best before" are misunderstood; people throw away food that is still perfectly good.
There are practical solutions. Planning meals for the week and writing a shopping list reduces unnecessary purchases. Storing food correctly makes it last longer, and freezing leftovers prevents them from spoiling. Shops can sell imperfect vegetables at a lower price, and restaurants can offer smaller portions or boxes for unfinished food.
Some cities have started community fridges where residents share food instead of throwing it away. Schools can teach children why waste matters, and governments can make the rules on food labels clearer.
Reducing waste does not require perfection. If every household saved a little more food each week, the total effect would be enormous. Small changes in shopping, cooking, and storage can protect both family budgets and the planet.`,
    vocab: [
      ['waste', 'isrof', 'unnecessary loss of something useful', 'A huge amount of food is thrown away.'],
      ['stage', 'bosqich', 'a step in a process', 'Food waste happens at every stage.'],
      ['reject', 'rad etmoq', 'to refuse to accept something', 'Shops reject fruit that looks unusual.'],
      ['portion', 'porsiya', 'an amount of food for one person', 'Restaurants serve portions that are too large.'],
      ['leftover', 'qolgan ovqat', 'food not eaten during a meal', 'Freezing leftovers prevents spoiling.'],
      ['household', 'xonadon', 'all the people living in one home', 'Every household can save a little more food.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What happens to some vegetables at the farming stage?', options: ['They are left in fields', 'They are given to schools', 'They are frozen'], answer: 0, explanation: 'The passage says farmers leave vegetables in fields.' },
      { type: 'mc', prompt: 'Why do shops reject some fruit?', options: ['It tastes bad', 'It looks unusual', 'It is too expensive'], answer: 1, explanation: 'The passage says shops reject fruit that looks unusual.' },
      { type: 'mc', prompt: 'What can prevent leftovers from spoiling?', options: ['Freezing them', 'Buying more food', 'Cooking larger portions'], answer: 0, explanation: 'The passage says freezing leftovers prevents spoiling.' },
      { type: 'tf', prompt: 'Producing food uses water, land, and energy.', answer: true, explanation: 'The passage says exactly this.' },
      { type: 'tf', prompt: 'The passage says reducing waste requires perfection.', answer: false, explanation: 'It says reducing waste does not require perfection.' },
      { type: 'fill', prompt: 'Planning meals and writing a shopping ___ reduces unnecessary purchases.', answer: 'list', explanation: 'The passage suggests writing a shopping list.' },
      { type: 'fill', prompt: 'Some cities have community ___ where residents share food.', answer: 'fridges', accepted: ['fridge'], explanation: 'The passage mentions community fridges.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['waste', 'stage', 'portion', 'household'], right: ['a step in a process', 'all the people living in one home', 'unnecessary loss of something useful', 'an amount of food for one person'], pairs: [2, 0, 3, 1], explanation: 'waste - unnecessary loss; stage - process step; portion - food amount; household - people in one home.' },
      { type: 'short', prompt: 'What can make the rules on food labels clearer?', answer: 'governments', accepted: ['governments', 'the government'], explanation: 'The passage says governments can make label rules clearer.' },
    ],
  },
  {
    slug: 'b1-19-public-transport',
    title: 'The Case for Public Transport',
    passage: `In many cities, traffic is becoming a serious problem. Roads are crowded, journeys take longer, and the air is polluted by exhaust fumes. One solution is to encourage people to use public transport instead of private cars. Buses, trains, and underground systems can carry far more passengers in the same amount of space.
Good public transport brings clear benefits. It is usually cheaper than owning and running a car, especially when fuel, insurance, and repairs are counted. Passengers can read, study, or rest during the journey instead of concentrating on the road. For elderly people and those who cannot drive, buses and trains provide essential access to hospitals, shops, and work.
Public transport is also better for the environment. A full bus produces less pollution per passenger than several cars carrying one person each. If more people choose shared transport, cities can reduce traffic and improve air quality.
There are challenges, of course. Services may be unreliable, crowded, or unavailable late at night. People with heavy shopping or small children may find cars more convenient. These problems require investment: more frequent buses, safer stations, and clear information.
Cities that have invested in public transport often report cleaner air and fewer accidents. However, the system must be affordable and trustworthy; if it is not, people will continue to choose private cars. Public transport is not simply a service for the poor. It is essential infrastructure that benefits everyone.`,
    vocab: [
      ['traffic', 'transport oqimi', 'the movement of vehicles on roads', 'Traffic is becoming a serious problem.'],
      ['exhaust', 'chiqindi gaz', 'waste gas from an engine', 'The air is polluted by exhaust fumes.'],
      ['passenger', 'yo\u2018lovchi', 'a person travelling in a vehicle', 'A bus carries many passengers.'],
      ['essential', 'muhim', 'extremely important and necessary', 'Buses provide essential access to hospitals.'],
      ['unreliable', 'ishonchsiz', 'not dependable; likely to fail', 'Services may be unreliable.'],
      ['infrastructure', 'infratuzilma', 'basic systems such as roads and transport', 'Public transport is essential infrastructure.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What can public transport do better than private cars?', options: ['Carry more passengers in the same space', 'Travel faster in every situation', 'Use more fuel'], answer: 0, explanation: 'The passage says they can carry far more passengers in the same space.' },
      { type: 'mc', prompt: 'What can passengers do during a journey?', options: ['Read, study, or rest', 'Repair the vehicle', 'Buy fuel'], answer: 0, explanation: 'The passage says passengers can read, study, or rest.' },
      { type: 'mc', prompt: 'What is needed to fix unreliable services?', options: ['Fewer stations', 'Investment', 'Higher car prices only'], answer: 1, explanation: 'The passage says these problems require investment.' },
      { type: 'tf', prompt: 'A full bus produces less pollution per passenger than several cars.', answer: true, explanation: 'The passage says exactly this.' },
      { type: 'tf', prompt: 'The passage says public transport is only for poor people.', answer: false, explanation: 'It says public transport is not simply a service for the poor.' },
      { type: 'fill', prompt: 'Roads are crowded and journeys take ___.', answer: 'longer', explanation: 'The passage says journeys take longer.' },
      { type: 'fill', prompt: 'Cities that invest in public transport often report cleaner ___.', answer: 'air', explanation: 'The passage says they report cleaner air.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['exhaust', 'passenger', 'unreliable', 'infrastructure'], right: ['not dependable; likely to fail', 'basic systems such as roads and transport', 'waste gas from an engine', 'a person travelling in a vehicle'], pairs: [2, 3, 0, 1], explanation: 'exhaust - waste gas; passenger - traveller; unreliable - not dependable; infrastructure - basic systems.' },
      { type: 'short', prompt: 'What must public transport be to keep people using it?', answer: 'affordable and trustworthy', accepted: ['affordable and trustworthy', 'affordable and reliable', 'affordable', 'trustworthy'], explanation: 'The passage says it must be affordable and trustworthy.' },
    ],
  },
  {
    slug: 'b1-20-benefits-of-travel',
    title: 'The Benefits of Travel',
    passage: `Travel is often seen as a luxury, something people do when they have extra money and free time. Yet even a short journey to an unfamiliar place can teach us a great deal. Travel exposes us to different languages, foods, landscapes, and ways of living. It reminds us that the world is larger and more varied than our daily routine suggests.
One benefit is confidence. Finding a train station in a foreign city, ordering a meal in another language, or solving a problem when plans change can make people more independent. Small successes build the belief that we can manage unfamiliar situations.
Travel also encourages understanding. When we meet people from another country face to face, stereotypes become weaker. We see that most people are kind, practical, and busy with the same concerns: family, work, health, and happiness. This experience can reduce fear and prejudice.
Furthermore, travel creates memories that last for years. Photographs fade in importance, but shared stories grow richer each time they are told. A difficult journey may become a favourite family story.
There are disadvantages. Travel can be expensive and tiring, and tourism may damage fragile places if it is not managed carefully. Responsible travellers therefore respect local customs and avoid harming the environment.
The most valuable journeys are not always the longest or the most expensive. Even a day trip to a nearby village can open the mind if we pay attention. Travel is valuable because it changes our perspective, and perspective shapes how we live.`,
    vocab: [
      ['luxury', 'hashamat', 'something pleasant but not necessary', 'Travel is often seen as a luxury.'],
      ['expose', 'tanishtirmoq', 'to let someone experience something new', 'Travel exposes us to different ways of living.'],
      ['varied', 'xilma-xil', 'having many different forms', 'The world is more varied than our routine.'],
      ['stereotype', 'stereotip', 'an unfair fixed idea about a group', 'Stereotypes become weaker.'],
      ['prejudice', 'noto\u2019g\u2019ri qarash', 'an unfair opinion not based on facts', 'Experience can reduce prejudice.'],
      ['perspective', 'dunyoqarash', 'a way of viewing things', 'Travel changes our perspective.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What does travel remind us about the world?', options: ['It is smaller than we think', 'It is larger and more varied than our routine', 'It is always dangerous'], answer: 1, explanation: 'The passage says the world is larger and more varied than our daily routine.' },
      { type: 'mc', prompt: 'What can make people more independent?', options: ['Staying at home', 'Solving problems when plans change', 'Avoiding all strangers'], answer: 1, explanation: 'The passage says solving problems builds independence and confidence.' },
      { type: 'mc', prompt: 'What can reduce fear and prejudice?', options: ['Meeting people face to face', 'Watching more television', 'Reading stereotypes'], answer: 0, explanation: 'The passage says meeting people face to face can reduce fear and prejudice.' },
      { type: 'tf', prompt: 'Even a day trip to a nearby village can open the mind.', answer: true, explanation: 'The passage says exactly this.' },
      { type: 'tf', prompt: 'The passage says the longest journeys are always the most valuable.', answer: false, explanation: 'It says the most valuable journeys are not always the longest or most expensive.' },
      { type: 'fill', prompt: 'Travel can be expensive and ___.', answer: 'tiring', explanation: 'The passage says travel can be expensive and tiring.' },
      { type: 'fill', prompt: 'Shared stories grow ___ each time they are told.', answer: 'richer', explanation: 'The passage says shared stories grow richer.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['luxury', 'expose', 'stereotype', 'perspective'], right: ['a way of viewing things', 'an unfair fixed idea about a group', 'something pleasant but not necessary', 'to let someone experience something new'], pairs: [2, 3, 1, 0], explanation: 'luxury - unnecessary pleasure; expose - give new experience; stereotype - fixed unfair idea; perspective - way of viewing.' },
      { type: 'short', prompt: 'What shapes how we live?', answer: 'perspective', accepted: ['perspective', 'our perspective'], explanation: 'The passage says perspective shapes how we live.' },
    ],
  },
];
