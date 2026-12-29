// Reading seed content - Level B1 (part 1 of 5: exercises 1-4, 180-300 words each).
// See reading-content-a1.mjs header for the data format.

export const LEVEL = 'b1';
export const WORDS = { min: 180, max: 300 };

export const READINGS = [
  {
    slug: 'b1-01-importance-of-education',
    title: 'The Importance of Education',
    passage: `Education is often described as the key that opens doors. It is not only about learning facts for exams; it also teaches people how to think, solve problems, and make better decisions. A good education helps us understand the world and gives us the confidence to ask questions when something is unclear.
In many countries, children spend more than ten years in school. During this time they learn languages, mathematics, science, and history. However, education is not limited to the classroom. Books, documentaries, conversations with older people, and even mistakes can teach us valuable lessons. Some of the most successful people in the world did not finish university, but they never stopped learning.
Education also has a social value. When people are educated, they are more likely to find stable jobs, support their families, and take part in their communities. Educated citizens can recognise false information and make wiser choices during elections. For this reason, governments spend a large part of their budget on schools and universities.
Of course, education alone cannot solve every problem. Hard work, good health, and a supportive family matter too. Yet education remains one of the best investments a person can make. It cannot be taken away, and it continues to help us long after the final exam.`,
    vocab: [
      ['confidence', 'ishonch', 'the feeling that you can do something well', 'Education gives us the confidence to ask questions.'],
      ['stable', 'barqaror', 'not likely to change suddenly', 'Educated people are more likely to find stable jobs.'],
      ['recognise', 'tanimoq', 'to know or notice something', 'Educated citizens can recognise false information.'],
      ['budget', 'byudjet', 'the money available to spend', 'Governments spend part of their budget on schools.'],
      ['investment', 'sarmoya', 'time, money, or effort put into something useful', 'Education is one of the best investments a person can make.'],
      ['supportive', 'qo\u2018llab-quvvatlovchi', 'giving help and encouragement', 'A supportive family also matters.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What does the passage say education is NOT only about?', options: ['Learning facts for exams', 'Solving problems', 'Making decisions'], answer: 0, explanation: 'The passage says it is not only about learning facts for exams.' },
      { type: 'mc', prompt: 'Besides school, what can teach us valuable lessons?', options: ['Only teachers', 'Books, documentaries, and mistakes', 'Only exams'], answer: 1, explanation: 'The passage lists books, documentaries, conversations, and even mistakes.' },
      { type: 'mc', prompt: 'Why do governments spend a large part of their budget on education?', options: ['To build taller buildings', 'Because educated citizens make wiser choices', 'To reduce the number of teachers'], answer: 1, explanation: 'The passage links education to wiser choices and stable jobs.' },
      { type: 'tf', prompt: 'Some successful people in the world did not finish university.', answer: true, explanation: 'The passage says this and adds that they never stopped learning.' },
      { type: 'tf', prompt: 'The passage says education alone can solve every problem.', answer: false, explanation: 'It says education alone cannot solve every problem.' },
      { type: 'fill', prompt: 'Educated citizens can recognise ___ information.', answer: 'false', explanation: 'The passage says: recognise false information.' },
      { type: 'fill', prompt: 'Education is one of the best ___ a person can make.', answer: 'investments', accepted: ['investment'], explanation: 'The passage says: one of the best investments a person can make.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['stable', 'mistake', 'citizen', 'investment'], right: ['a person who belongs to a country', 'putting money or effort into something useful', 'not likely to change suddenly', 'something done wrong'], pairs: [2, 3, 0, 1], explanation: 'stable - not likely to change; mistake - something done wrong; citizen - belongs to a country; investment - money or effort put into something.' },
      { type: 'short', prompt: 'What continues to help us long after the final exam?', answer: 'education', accepted: ['education', 'our education'], explanation: 'The passage says education continues to help us long after the final exam.' },
    ],
  },
  {
    slug: 'b1-02-social-media-and-young-people',
    title: 'Social Media and Young People',
    passage: `Social media has changed the way young people communicate. A few decades ago, teenagers mostly spoke to their friends at school or on the phone. Today they share photos, opinions, and short videos with hundreds of people at once. These platforms can be entertaining and useful, but they also bring new challenges.
One clear benefit is connection. Young people can stay in touch with relatives who live far away, join communities that share their interests, and learn about events in their city. For students, social media can also be a source of study tips, practice exercises, and creative ideas. Many small businesses started by teenagers have grown because of free online promotion.
However, the disadvantages deserve attention. Users often compare their daily lives with the perfect pictures posted by others, which can make them feel unhappy or less confident. Spending hours scrolling also reduces time for sleep, homework, and sport. In addition, false information spreads quickly, and young people may believe it before checking the facts.
The solution is not to ban social media completely. Instead, families and schools should teach responsible use. Young people can set time limits, follow reliable accounts, and turn off notifications while studying. They should also remember that an online profile shows only a small part of a person's real life. Used wisely, social media can be a helpful tool rather than a source of stress.`,
    vocab: [
      ['platform', 'platforma', 'a website or app that people use to share content', 'These platforms can be entertaining and useful.'],
      ['benefit', 'foyda', 'a good result or advantage', 'One clear benefit is connection.'],
      ['compare', 'solishtirmoq', 'to look at how things are different or similar', 'Users compare their lives with perfect pictures.'],
      ['scrolling', 'varaqlamoq', 'moving through posts on a screen', 'Spending hours scrolling reduces time for sleep.'],
      ['responsible', 'mas\u2019uliyatli', 'sensible and careful about what you do', 'Families should teach responsible use.'],
      ['reliable', 'ishonchli', 'able to be trusted', 'Follow reliable accounts.'],
    ],
    questions: [
      { type: 'mc', prompt: 'How did teenagers mostly communicate a few decades ago?', options: ['Through social media', 'At school or on the phone', 'By email'], answer: 1, explanation: 'The passage says they mostly spoke to friends at school or on the phone.' },
      { type: 'mc', prompt: 'According to the passage, what can social media help students find?', options: ['Cheaper phones', 'Study tips and practice exercises', 'Free transport'], answer: 1, explanation: 'The passage mentions study tips, practice exercises, and creative ideas.' },
      { type: 'mc', prompt: 'What problem does comparing lives with perfect pictures cause?', options: ['People feel unhappy or less confident', 'Phones break more often', 'People sleep too much'], answer: 0, explanation: 'The passage says it can make them feel unhappy or less confident.' },
      { type: 'tf', prompt: 'The passage recommends banning social media completely.', answer: false, explanation: 'It says the solution is not to ban it completely.' },
      { type: 'tf', prompt: 'False information can spread quickly on social media.', answer: true, explanation: 'The passage says false information spreads quickly.' },
      { type: 'fill', prompt: 'Young people can set time ___ on social media.', answer: 'limits', explanation: 'The passage says: Young people can set time limits.' },
      { type: 'fill', prompt: 'An online profile shows only a small part of a person\u2019s ___ life.', answer: 'real', explanation: 'The passage says a profile shows only a small part of real life.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['benefit', 'compare', 'reliable', 'responsible'], right: ['able to be trusted', 'sensible and careful', 'a good result or advantage', 'to look at similarities and differences'], pairs: [2, 3, 0, 1], explanation: 'benefit - a good result; compare - look at similarities/differences; reliable - trusted; responsible - careful and sensible.' },
      { type: 'short', prompt: 'What should young people turn off while studying?', answer: 'notifications', accepted: ['notifications', 'the notifications'], explanation: 'The passage suggests turning off notifications while studying.' },
    ],
  },
  {
    slug: 'b1-03-artificial-intelligence',
    title: 'Artificial Intelligence in Everyday Life',
    passage: `Artificial intelligence, often called AI, is no longer only a subject for science fiction films. It is already part of ordinary life. When a music app suggests a song you might enjoy, or a map chooses the fastest route home, AI is working quietly in the background. Banks use it to notice unusual payments, and hospitals use it to help doctors examine medical images.
Supporters believe AI will make our lives easier and safer. Machines can process enormous amounts of information in seconds and never become tired. They can translate languages, help farmers predict the weather, and allow students to practise with virtual tutors at any time. In factories, AI-controlled robots perform dangerous tasks that could injure people.
However, there are serious concerns. Some jobs that involve repeating the same actions may disappear, and workers will need new skills. AI systems can also make mistakes because they learn from data created by humans, and that data may contain unfair ideas. Another worry is privacy: to give good answers, these systems often need personal information.
Most experts agree that AI should support human decisions rather than replace them completely. Governments are beginning to write rules about how personal data may be used and when AI decisions must be explained. For ordinary people, the most important skill will be critical thinking: we should question the answers a machine gives us and remember that technology is a tool, not an authority.`,
    vocab: [
      ['artificial', 'sun\u2019iy', 'made by people, not by nature', 'Artificial intelligence is part of ordinary life.'],
      ['suggest', 'taklif qilmoq', 'to offer an idea for someone to consider', 'A music app suggests a song you might enjoy.'],
      ['process', 'qayta ishlamoq', 'to handle or deal with information', 'Machines process enormous amounts of information.'],
      ['injury', 'jarohat', 'harm done to a person\u2019s body', 'Robots perform tasks that could injure people.'],
      ['privacy', 'maxfiylik', 'the right to keep personal information secret', 'Another worry is privacy.'],
      ['authority', 'hokimiyat', 'the power to make decisions or give orders', 'Technology is a tool, not an authority.'],
    ],
    questions: [
      { type: 'mc', prompt: 'According to the passage, when is AI working in the background?', options: ['When a map chooses the fastest route', 'When you write with a pen', 'When you open a window'], answer: 0, explanation: 'The passage gives the example of a map choosing the fastest route.' },
      { type: 'mc', prompt: 'Why might AI systems make unfair decisions?', options: ['They never learn', 'They learn from human data that may contain unfair ideas', 'They are too slow'], answer: 1, explanation: 'The passage says they learn from human data that may contain unfair ideas.' },
      { type: 'mc', prompt: 'What do most experts say AI should do?', options: ['Replace all human decisions', 'Support human decisions', 'Only translate languages'], answer: 1, explanation: 'Experts agree AI should support, not replace, human decisions.' },
      { type: 'tf', prompt: 'AI can process large amounts of information without becoming tired.', answer: true, explanation: 'The passage says machines process enormous amounts of information and never become tired.' },
      { type: 'tf', prompt: 'The passage says AI is only a subject for science fiction films.', answer: false, explanation: 'It says AI is no longer only a subject for science fiction films.' },
      { type: 'fill', prompt: 'Robots can perform dangerous tasks that could ___ people.', answer: 'injure', explanation: 'The passage says tasks that could injure people.' },
      { type: 'fill', prompt: 'Governments are beginning to write ___ about how personal data may be used.', answer: 'rules', explanation: 'The passage says governments are writing rules.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['artificial', 'suggest', 'privacy', 'authority'], right: ['the right to keep personal information secret', 'made by people, not nature', 'the power to make decisions', 'to offer an idea'], pairs: [1, 3, 0, 2], explanation: 'artificial - made by people; suggest - offer an idea; privacy - keeping information secret; authority - power to decide.' },
      { type: 'short', prompt: 'What skill will be most important for ordinary people?', answer: 'critical thinking', accepted: ['critical thinking', 'thinking critically'], explanation: 'The passage says the most important skill will be critical thinking.' },
    ],
  },
  {
    slug: 'b1-04-protecting-the-environment',
    title: 'Protecting the Environment',
    passage: `The environment is facing pressure from many directions. Forests are cut down to make space for farms and buildings, oceans are polluted with plastic, and the burning of coal and oil releases gases that warm the planet. Scientists warn that these changes affect weather patterns, food production, and the health of millions of people.
Some people believe that protecting the environment is the responsibility of governments and large companies. It is true that big decisions about energy and industry matter most. However, individual habits also add up. A family that separates rubbish, saves water, and walks instead of driving for short trips reduces waste over time. Schools can teach children to value nature, and communities can organise clean-up events in parks and rivers.
There are also economic opportunities. Solar panels and wind turbines create jobs, while repairing broken products uses fewer resources than producing new ones. Some cities have redesigned their roads to encourage cycling, which reduces air pollution and keeps people active. These changes are often cheaper than building new motorways.
The biggest danger may be a feeling of helplessness. People sometimes think their small actions are useless, so they do nothing. In reality, environmental protection depends on thousands of ordinary decisions made every day. If governments, businesses, and citizens work in the same direction, the damage can be reduced, and future generations will inherit a cleaner world.`,
    vocab: [
      ['pollute', 'ifloslantirmoq', 'to make water, air, or land dirty', 'Oceans are polluted with plastic.'],
      ['release', 'chiqarmoq', 'to let something go out', 'Burning coal releases gases.'],
      ['responsibility', 'mas\u2019uliyat', 'a duty that you are expected to handle', 'Some people believe it is the government\u2019s responsibility.'],
      ['resource', 'resurs', 'something useful that can be used', 'Repairing products uses fewer resources.'],
      ['encourage', 'rag\u2019batlantirmoq', 'to give support so someone does something', 'Cities redesign roads to encourage cycling.'],
      ['helplessness', 'nochorlik', 'the feeling that you cannot do anything useful', 'The biggest danger may be a feeling of helplessness.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What does the passage say forests are cut down for?', options: ['To make space for farms and buildings', 'To produce clean water', 'To create national parks'], answer: 0, explanation: 'The passage says forests are cut down to make space for farms and buildings.' },
      { type: 'mc', prompt: 'Why have some cities redesigned their roads?', options: ['To make cars faster', 'To encourage cycling', 'To increase pollution'], answer: 1, explanation: 'The passage says cities redesigned roads to encourage cycling.' },
      { type: 'mc', prompt: 'According to the passage, what is the biggest danger?', options: ['New motorways', 'A feeling of helplessness', 'Solar panels'], answer: 1, explanation: 'The passage says the biggest danger may be a feeling of helplessness.' },
      { type: 'tf', prompt: 'Individual habits can reduce waste over time.', answer: true, explanation: 'The passage says individual habits add up.' },
      { type: 'tf', prompt: 'Repairing broken products uses more resources than producing new ones.', answer: false, explanation: 'The passage says repairing uses fewer resources.' },
      { type: 'fill', prompt: 'Burning coal and oil releases ___ that warm the planet.', answer: 'gases', explanation: 'The passage says burning coal and oil releases gases.' },
      { type: 'fill', prompt: 'Communities can organise ___ events in parks and rivers.', answer: 'clean-up', accepted: ['clean up', 'cleanup'], explanation: 'The passage mentions clean-up events.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['pollute', 'release', 'resource', 'encourage'], right: ['to give support so someone does something', 'to make air, water, or land dirty', 'something useful that can be used', 'to let something go out'], pairs: [1, 3, 2, 0], explanation: 'pollute - make dirty; release - let out; resource - something useful; encourage - give support.' },
      { type: 'short', prompt: 'Who does the passage say must work in the same direction?', answer: 'governments, businesses, and citizens', accepted: ['governments, businesses, and citizens', 'governments businesses and citizens', 'governments, businesses and citizens'], explanation: 'The passage says governments, businesses, and citizens must work in the same direction.' },
    ],
  },
];
