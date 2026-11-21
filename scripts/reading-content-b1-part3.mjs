// Reading seed content - Level B1 (part 3 of 5: exercises 9-12, 180-300 words each).
// See reading-content-a1.mjs header for the data format.

export const LEVEL = 'b1';
export const WORDS = { min: 180, max: 300 };

export const READINGS = [
  {
    slug: 'b1-09-healthy-habits-busy-people',
    title: 'Healthy Habits for Busy People',
    passage: `Many people say they are too busy to be healthy. Between work, studies, and family duties, exercise and cooking often seem impossible. However, health experts believe that small daily habits matter more than occasional extreme effort. You do not need a two-hour training session to improve your health.
Sleep is a good example. Adults generally need seven to nine hours each night, but many people sleep less because they watch videos or answer messages late at night. A regular bedtime, even on weekends, helps the body rest properly. Tired people also make poorer food choices, so sleep affects almost everything else.
Food is another area where small changes help. Preparing a simple meal at home is usually cheaper and healthier than buying fast food. Keeping fruit and nuts nearby makes it easier to choose a healthy snack. Drinking water instead of sweet drinks is a simple habit that many people ignore.
Physical activity can be fitted into an ordinary day. Walking to the shop, taking the stairs, or stretching during a short break all count. Experts suggest at least thirty minutes of moderate activity on most days, but even ten-minute sessions have value.
Finally, mental health deserves attention. Spending a few minutes without a phone, talking to a friend, or writing down worries can reduce stress. Busy people often postpone these small actions, yet they make daily life calmer and more productive.`,
    vocab: [
      ['occasional', 'vaqti-vaqti bilan', 'happening sometimes, not regularly', 'Occasional extreme effort matters less than small habits.'],
      ['regular', 'muntazam', 'happening at fixed times', 'A regular bedtime helps the body rest.'],
      ['moderate', 'o\u2018rtacha', 'not too much and not too little', 'Experts suggest moderate activity.'],
      ['productive', 'samarali', 'producing good results', 'These actions make life more productive.'],
      ['postpone', 'kechiktirmoq', 'to move something to a later time', 'Busy people postpone these actions.'],
      ['attention', 'e\u2019tibor', 'careful thought given to something', 'Mental health deserves attention.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What do health experts believe matters more?', options: ['Occasional extreme effort', 'Small daily habits', 'Two-hour training sessions'], answer: 1, explanation: 'The passage says small daily habits matter more.' },
      { type: 'mc', prompt: 'How many hours of sleep do adults generally need?', options: ['Three to five', 'Seven to nine', 'Ten to twelve'], answer: 1, explanation: 'The passage says seven to nine hours.' },
      { type: 'mc', prompt: 'What does the passage say about sleep?', options: ['It only matters at weekends', 'It affects almost everything else', 'It is less important than food'], answer: 1, explanation: 'The passage says sleep affects almost everything else.' },
      { type: 'tf', prompt: 'Preparing a meal at home is usually cheaper and healthier than fast food.', answer: true, explanation: 'The passage says exactly this.' },
      { type: 'tf', prompt: 'Ten-minute sessions of activity have no value.', answer: false, explanation: 'The passage says even ten-minute sessions have value.' },
      { type: 'fill', prompt: 'Adults generally need seven to nine hours of ___ each night.', answer: 'sleep', explanation: 'The passage says seven to nine hours each night.' },
      { type: 'fill', prompt: 'Drinking ___ instead of sweet drinks is a simple habit.', answer: 'water', explanation: 'The passage suggests drinking water instead of sweet drinks.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['occasional', 'regular', 'moderate', 'postpone'], right: ['happening sometimes, not regularly', 'not too much and not too little', 'happening at fixed times', 'to move something to a later time'], pairs: [0, 2, 1, 3], explanation: 'occasional - sometimes; regular - at fixed times; moderate - balanced; postpone - delay.' },
      { type: 'short', prompt: 'What can reduce stress according to the passage?', answer: 'spending a few minutes without a phone', accepted: ['spending a few minutes without a phone', 'talking to a friend', 'writing down worries'], explanation: 'The passage lists time without a phone, talking to a friend, or writing down worries.' },
    ],
  },
  {
    slug: 'b1-10-choosing-a-career',
    title: 'Choosing a Career',
    passage: `Choosing a career is one of the most important decisions a young person makes. Some students already know exactly what they want to do, while others feel confused by the many possibilities. There is no single correct method, but a few ideas can make the choice easier.
First, it helps to think about interests and strengths. A person who enjoys explaining things may be suited to teaching, while someone who likes building and repairing things might enjoy engineering. However, interests can change, so it is wise to explore several subjects before deciding. Part-time jobs, school clubs, and short online courses provide useful experience.
Second, students should learn what the work is really like. A career may look exciting on television but involve long hours, paperwork, or difficult conditions in reality. Speaking to people who already do the job is one of the best ways to understand it. They can explain both the rewards and the disadvantages.
Third, it is important to remember that a career is not a life sentence. Many adults change professions several times, and skills learned in one job often help in another. A person who begins in sales may later become a manager, a trainer, or an entrepreneur.
Finally, salary matters, but it should not be the only consideration. A well-paid job that makes you unhappy is difficult to continue for thirty years. A reasonable balance between income, interest, and free time usually leads to greater satisfaction.`,
    vocab: [
      ['career', 'kasb', 'the work a person does over many years', 'Choosing a career is an important decision.'],
      ['confused', 'chalkash', 'unable to think clearly or decide', 'Others feel confused by the many possibilities.'],
      ['explore', 'o\u2018rganmoq', 'to learn about something by trying or studying it', 'It is wise to explore several subjects.'],
      ['reward', 'mukofot', 'something good you get from doing something', 'They can explain the rewards and disadvantages.'],
      ['salary', 'maosh', 'money paid regularly for work', 'Salary matters, but not only salary.'],
      ['consideration', 'e\u2019tiborga olish', 'something to think about when deciding', 'Salary should not be the only consideration.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What may a person who enjoys explaining things be suited to?', options: ['Teaching', 'Engineering', 'Sales'], answer: 0, explanation: 'The passage gives teaching as the example.' },
      { type: 'mc', prompt: 'What is one of the best ways to understand a job?', options: ['Watching television', 'Speaking to people who already do it', 'Reading advertisements'], answer: 1, explanation: 'The passage recommends speaking to people in the job.' },
      { type: 'mc', prompt: 'What does the passage say about changing professions?', options: ['It is impossible', 'Many adults change several times', 'It always wastes skills'], answer: 1, explanation: 'The passage says many adults change professions several times.' },
      { type: 'tf', prompt: 'Interests can change, so it is wise to explore several subjects.', answer: true, explanation: 'The passage says exactly this.' },
      { type: 'tf', prompt: 'The passage says salary should be the only consideration.', answer: false, explanation: 'It says salary should not be the only consideration.' },
      { type: 'fill', prompt: 'Part-time jobs and school clubs provide useful ___.', answer: 'experience', explanation: 'The passage says they provide useful experience.' },
      { type: 'fill', prompt: 'A career is not a life ___.', answer: 'sentence', explanation: 'The passage says a career is not a life sentence.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['career', 'confused', 'salary', 'consideration'], right: ['money paid regularly for work', 'unable to decide clearly', 'something to think about when deciding', 'work done over many years'], pairs: [3, 1, 0, 2], explanation: 'career - long-term work; confused - unclear; salary - regular pay; consideration - something to think about.' },
      { type: 'short', prompt: 'What usually leads to greater satisfaction?', answer: 'a reasonable balance', accepted: ['a reasonable balance', 'balance', 'a reasonable balance between income interest and free time'], explanation: 'The passage says a reasonable balance leads to greater satisfaction.' },
    ],
  },
  {
    slug: 'b1-11-value-of-volunteering',
    title: 'The Value of Volunteering',
    passage: `Volunteering means giving your time and effort to help others without payment. Some people believe it is only for wealthy individuals or retired people, but in fact volunteers are students, workers, parents, and professionals of all ages. They help in schools, hospitals, animal shelters, environmental projects, and many other places.
One reason people volunteer is that it feels good to be useful. Helping a child learn to read or spending time with an elderly person can bring a deep sense of satisfaction. Volunteers often say that they receive more than they give, because the work gives them purpose and new friendships.
Volunteering can also develop skills that are useful at work. Organising an event, managing a team, or speaking to strangers builds confidence and communication. Young people who have limited job experience can demonstrate responsibility through volunteer work. For this reason, universities and employers often value it highly.
There are practical benefits too. Volunteers meet people from different backgrounds and learn about problems they might never see otherwise. They may discover a new profession or decide to change their studies.
Of course, volunteering must not replace fair paid work, and volunteers should not be treated as free employees. A good organisation explains the tasks clearly and respects its volunteers' time. When it is done properly, volunteering strengthens communities and helps both the people who receive support and those who provide it.`,
    vocab: [
      ['volunteer', 'ko\u2018ngilli', 'a person who works without payment to help others', 'Volunteers are people of all ages.'],
      ['shelter', 'boshpana', 'a place that protects people or animals', 'They help in animal shelters.'],
      ['satisfaction', 'qoniqish', 'a happy feeling from doing something worthwhile', 'Helping others brings satisfaction.'],
      ['purpose', 'maqsad', 'a reason for doing something', 'The work gives them purpose.'],
      ['demonstrate', 'namoyish qilmoq', 'to show clearly', 'Young people can demonstrate responsibility.'],
      ['strengthen', 'mustahkamlamoq', 'to make stronger', 'Volunteering strengthens communities.'],
    ],
    questions: [
      { type: 'mc', prompt: 'Who can be a volunteer, according to the passage?', options: ['Only wealthy people', 'Only retired people', 'People of all ages and backgrounds'], answer: 2, explanation: 'The passage lists students, workers, parents, and professionals.' },
      { type: 'mc', prompt: 'What do volunteers often say about their work?', options: ['They receive more than they give', 'It is always easy', 'It never helps their careers'], answer: 0, explanation: 'The passage says volunteers often say they receive more than they give.' },
      { type: 'mc', prompt: 'Why do universities and employers value volunteering?', options: ['It is required by law', 'It demonstrates responsibility', 'It costs nothing'], answer: 1, explanation: 'The passage says young people can demonstrate responsibility through it.' },
      { type: 'tf', prompt: 'Volunteering can help people discover a new profession.', answer: true, explanation: 'The passage says they may discover a new profession.' },
      { type: 'tf', prompt: 'Volunteers should be treated as free employees.', answer: false, explanation: 'The passage says volunteers should not be treated as free employees.' },
      { type: 'fill', prompt: 'Volunteering means helping others without ___.', answer: 'payment', accepted: ['payment', 'pay'], explanation: 'The passage says without payment.' },
      { type: 'fill', prompt: 'Volunteering can develop skills that are useful at ___.', answer: 'work', explanation: 'The passage says skills useful at work.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['volunteer', 'shelter', 'purpose', 'strengthen'], right: ['a reason for doing something', 'to make stronger', 'a place that protects people or animals', 'a person who works without payment'], pairs: [3, 2, 0, 1], explanation: 'volunteer - unpaid helper; shelter - protective place; purpose - reason; strengthen - make stronger.' },
      { type: 'short', prompt: 'What should a good organisation respect?', answer: 'its volunteers\u2019 time', accepted: ['its volunteers time', 'volunteers time', 'the time of its volunteers'], explanation: 'The passage says a good organisation respects its volunteers\u2019 time.' },
    ],
  },
  {
    slug: 'b1-12-living-in-a-big-city',
    title: 'Living in a Big City',
    passage: `Millions of people move to big cities every year in search of work, education, and excitement. Cities offer opportunities that small towns often cannot match: universities, hospitals, theatres, international companies, and a wide choice of shops and restaurants. For young people especially, the energy of a large city can feel inspiring.
Yet city life has a price. Housing is usually expensive, and many workers spend a large part of their income on rent. Apartments may be small, and neighbours may live very close together. Traffic and noise are constant, and the air in some districts is not clean. People often travel long distances to work, which leaves little time for family and rest.
Cities also change the way people relate to each other. It is possible to live in a building with hundreds of residents and know none of them. On the other hand, cities attract people from many cultures, so residents can try food, music, and ideas from around the world without leaving their neighbourhood.
Some families decide to move to smaller towns after a few years, while others cannot imagine living anywhere else. There is no single answer about which is better. Much depends on a person\u2019s age, job, budget, and personality. What matters is choosing a place that supports the life you actually want, not only the life advertised in films.`,
    vocab: [
      ['opportunity', 'imkoniyat', 'a chance to do something', 'Cities offer opportunities that towns cannot match.'],
      ['inspiring', 'ilhomlantiruvchi', 'making you feel excited and motivated', 'The energy of a city can feel inspiring.'],
      ['resident', 'yashovchi', 'a person who lives in a place', 'Residents can try food from around the world.'],
      ['constant', 'doimiy', 'happening all the time', 'Traffic and noise are constant.'],
      ['personality', 'shaxsiyat', 'the qualities that make a person who they are', 'Much depends on a person\u2019s personality.'],
      ['advertised', 'reklama qilingan', 'described publicly to attract interest', 'Not only the life advertised in films.'],
    ],
    questions: [
      { type: 'mc', prompt: 'Why do millions of people move to big cities?', options: ['To find work and education', 'To avoid hospitals', 'To live more cheaply'], answer: 0, explanation: 'The passage says they search for work, education, and excitement.' },
      { type: 'mc', prompt: 'What is a common cost of city life?', options: ['Too much free time', 'Expensive housing', 'Few restaurants'], answer: 1, explanation: 'The passage says housing is usually expensive.' },
      { type: 'mc', prompt: 'What can residents of cities do without leaving their neighbourhood?', options: ['Travel abroad', 'Try food and music from around the world', 'Avoid all noise'], answer: 1, explanation: 'The passage says cities attract many cultures.' },
      { type: 'tf', prompt: 'It is possible to live in a building and know none of your neighbours.', answer: true, explanation: 'The passage says exactly this.' },
      { type: 'tf', prompt: 'The passage says there is one clear answer about which place is better.', answer: false, explanation: 'It says there is no single answer.' },
      { type: 'fill', prompt: 'Many workers spend a large part of their income on ___.', answer: 'rent', explanation: 'The passage says they spend much of their income on rent.' },
      { type: 'fill', prompt: 'People often travel long distances to ___.', answer: 'work', explanation: 'The passage says people travel long distances to work.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['opportunity', 'resident', 'constant', 'personality'], right: ['happening all the time', 'a person who lives in a place', 'a chance to do something', 'the qualities that make a person who they are'], pairs: [2, 1, 0, 3], explanation: 'opportunity - a chance; resident - local person; constant - all the time; personality - personal qualities.' },
      { type: 'short', prompt: 'What should a place support, according to the passage?', answer: 'the life you actually want', accepted: ['the life you actually want', 'the life you want', 'your actual life'], explanation: 'The passage says choose a place that supports the life you actually want.' },
    ],
  },
];
