// Reading seed content - Level B1 (part 2 of 5: exercises 5-8, 180-300 words each).
// See reading-content-a1.mjs header for the data format.

export const LEVEL = 'b1';
export const WORDS = { min: 180, max: 300 };

export const READINGS = [
  {
    slug: 'b1-05-learning-about-other-cultures',
    title: 'Learning About Other Cultures',
    passage: `Travelling is one way to learn about other cultures, but it is not the only one. Books, films, music, and conversations with neighbours can also introduce us to traditions that are different from our own. Understanding these differences can make life richer and help us avoid misunderstandings.
Every culture has its own rules about polite behaviour. In some countries, people greet each other with a handshake; in others, they bow or kiss on the cheek. Table manners also vary. In one place it may be polite to finish everything on your plate, while in another it may mean that your host did not give you enough food. These small differences are not right or wrong; they are simply different customs.
Learning about other cultures does not mean that we must copy them or forget our own traditions. Instead, it helps us see our own habits more clearly. When we compare the way different societies celebrate weddings, care for older people, or organise their working day, we begin to understand why people behave as they do.
The most important part is respect. We should ask questions politely, listen carefully, and accept that our way is not the only way. This attitude is especially valuable at school and at work, where people from different backgrounds often meet. A person who can move comfortably between cultures has an advantage in almost every profession.`,
    vocab: [
      ['tradition', 'an\u2019ana', 'a custom that has continued for a long time', 'Traditions can be different from our own.'],
      ['misunderstanding', 'tushunmovchilik', 'a situation where people do not understand each other correctly', 'Learning about cultures can help avoid misunderstandings.'],
      ['custom', 'urf-odat', 'a usual way of behaving in a society', 'These small differences are simply different customs.'],
      ['compare', 'solishtirmoq', 'to examine differences and similarities', 'We compare the way different societies celebrate weddings.'],
      ['respect', 'hurmat', 'polite and kind treatment of others', 'The most important part is respect.'],
      ['advantage', 'afzallik', 'something that helps you do better', 'Such a person has an advantage in almost every profession.'],
    ],
    questions: [
      { type: 'mc', prompt: 'Besides travelling, what can introduce us to other cultures?', options: ['Only university courses', 'Books, films, music, and conversations', 'Only newspapers'], answer: 1, explanation: 'The passage lists books, films, music, and conversations with neighbours.' },
      { type: 'mc', prompt: 'What does finishing everything on your plate mean in some places?', options: ['That the food was bad', 'That your host did not give you enough food', 'That you want more'], answer: 1, explanation: 'The passage says in some places it may mean the host did not give enough food.' },
      { type: 'mc', prompt: 'What is the most important part of learning about other cultures?', options: ['Respect', 'Copying every custom', 'Forgetting your own traditions'], answer: 0, explanation: 'The passage says the most important part is respect.' },
      { type: 'tf', prompt: 'The passage says small cultural differences are either right or wrong.', answer: false, explanation: 'It says they are not right or wrong; they are simply different.' },
      { type: 'tf', prompt: 'A person who moves comfortably between cultures has an advantage at work.', answer: true, explanation: 'The passage says such a person has an advantage in almost every profession.' },
      { type: 'fill', prompt: 'In some countries, people greet each other with a ___.', answer: 'handshake', accepted: ['handshake', 'hand shake'], explanation: 'The passage mentions a handshake.' },
      { type: 'fill', prompt: 'We should ask questions politely and listen ___.', answer: 'carefully', explanation: 'The passage says to listen carefully.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['tradition', 'custom', 'respect', 'advantage'], right: ['polite and kind treatment', 'a custom continued for a long time', 'something that helps you do better', 'a usual way of behaving'], pairs: [1, 3, 0, 2], explanation: 'tradition - long-standing custom; custom - usual behaviour; respect - polite treatment; advantage - something helpful.' },
      { type: 'short', prompt: 'Where do people from different backgrounds often meet, according to the passage?', answer: 'at school and at work', accepted: ['at school and at work', 'school and work', 'at school and work'], explanation: 'The passage says this is valuable at school and at work.' },
    ],
  },
  {
    slug: 'b1-06-future-of-work',
    title: 'The Future of Work',
    passage: `The world of work is changing faster than many people expected. A generation ago, most employees worked in one office from morning until evening and stayed with the same company for many years. Today, remote work, online meetings, and freelance projects are common, and new technologies continue to appear.
These changes bring freedom. People can sometimes choose where and when they work, which is helpful for parents and for those who live far from big cities. Companies can hire talented workers from other countries without asking them to move. Online courses also make it easier for adults to learn new skills while they keep their jobs.
However, there are disadvantages. Remote workers may feel lonely because they do not meet colleagues face to face. It can also be difficult to separate work from private life when the office is in your bedroom. Freelancers often enjoy flexibility but must manage their own taxes, holidays, and savings. In addition, older employees may struggle if they are not offered proper training in new tools.
Experts advise young people to develop skills that machines cannot easily copy: clear communication, creativity, and the ability to solve unexpected problems. Technical knowledge is valuable, but it is not enough on its own. The most successful workers of the future will probably be those who keep learning throughout their lives and who can adapt when conditions change.`,
    vocab: [
      ['employee', 'xodim', 'a person who works for a company', 'Most employees worked in one office.'],
      ['remote', 'masofaviy', 'done from a place away from the office', 'Remote work is now common.'],
      ['hire', 'ishga olmoq', 'to employ someone', 'Companies can hire workers from other countries.'],
      ['flexibility', 'moslashuvchanlik', 'the ability to change easily to suit conditions', 'Freelancers enjoy flexibility.'],
      ['adapt', 'moslashmoq', 'to change in order to fit a new situation', 'Successful workers can adapt when conditions change.'],
      ['colleague', 'hamkasb', 'a person you work with', 'Remote workers may not meet colleagues face to face.'],
    ],
    questions: [
      { type: 'mc', prompt: 'How did most employees work a generation ago?', options: ['From home', 'In one office from morning until evening', 'In different countries every month'], answer: 1, explanation: 'The passage says most worked in one office from morning until evening.' },
      { type: 'mc', prompt: 'What is one advantage of remote work mentioned in the passage?', options: ['It is always better paid', 'Parents can choose when and where they work', 'It removes the need for training'], answer: 1, explanation: 'The passage says it is helpful for parents and those far from cities.' },
      { type: 'mc', prompt: 'Which skill does the passage say machines cannot easily copy?', options: ['Typing quickly', 'Creativity', 'Remembering facts'], answer: 1, explanation: 'The passage names communication, creativity, and problem solving.' },
      { type: 'tf', prompt: 'Freelancers must manage their own taxes and savings.', answer: true, explanation: 'The passage says freelancers manage their own taxes, holidays, and savings.' },
      { type: 'tf', prompt: 'The passage says technical knowledge alone is enough for success.', answer: false, explanation: 'It says technical knowledge is not enough on its own.' },
      { type: 'fill', prompt: 'Online courses make it easier for adults to learn new ___.', answer: 'skills', explanation: 'The passage says adults can learn new skills while keeping their jobs.' },
      { type: 'fill', prompt: 'It can be difficult to separate work from ___ life.', answer: 'private', explanation: 'The passage mentions separating work from private life.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['remote', 'flexibility', 'adapt', 'colleague'], right: ['the ability to change to suit conditions', 'a person you work with', 'done away from the office', 'to change in order to fit a new situation'], pairs: [2, 0, 3, 1], explanation: 'remote - away from the office; flexibility - ability to change; adapt - adjust to a new situation; colleague - co-worker.' },
      { type: 'short', prompt: 'What must older employees be offered so they do not struggle?', answer: 'proper training', accepted: ['proper training', 'training', 'proper training in new tools'], explanation: 'The passage mentions proper training in new tools.' },
    ],
  },
  {
    slug: 'b1-07-learning-foreign-languages',
    title: 'Why Learn Foreign Languages',
    passage: `Learning a foreign language is hard work, but the benefits are worth the effort. Studies suggest that bilingual people find it easier to concentrate and to switch between tasks. For older adults, regular language practice may even help keep the mind active. These mental benefits alone are a good reason to begin.
There are practical advantages as well. Many jobs now require communication with clients or colleagues in other countries. A person who speaks English, for example, can apply for international positions, read technical documents, and take part in online courses. Knowing another language can also make travel more enjoyable, because you can order food, ask for directions, and understand local jokes without help.
Language learning also changes the way we see the world. Every language has words and expressions that are difficult to translate exactly. When you learn how another culture describes time, family, or politeness, you begin to understand that your own way of thinking is not universal. This can make you more patient and open-minded.
The most common mistake is waiting for the perfect moment to start. In reality, short daily practice is more effective than a long session once a month. Listening to songs, watching films with subtitles, and speaking with friends are simple ways to improve. Progress may feel slow, but every small step builds confidence. The important thing is to keep going, even when you make mistakes.`,
    vocab: [
      ['benefit', 'foyda', 'an advantage or good result', 'The benefits are worth the effort.'],
      ['concentrate', 'diqqatni jamlamoq', 'to give all your attention to something', 'Bilingual people find it easier to concentrate.'],
      ['practical', 'amaliy', 'useful in real situations', 'There are practical advantages as well.'],
      ['translate', 'tarjima qilmoq', 'to change words from one language to another', 'Some expressions are difficult to translate exactly.'],
      ['universal', 'umumiy', 'true or shared by everyone', 'Your own way of thinking is not universal.'],
      ['progress', 'taraqqiyot', 'movement toward a better state', 'Progress may feel slow.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What do studies suggest about bilingual people?', options: ['They sleep less', 'They find it easier to concentrate', 'They never make mistakes'], answer: 1, explanation: 'The passage says bilingual people find it easier to concentrate.' },
      { type: 'mc', prompt: 'What can a person who speaks English do?', options: ['Apply for international positions', 'Avoid all travel', 'Stop learning'], answer: 0, explanation: 'The passage lists international positions and online courses.' },
      { type: 'mc', prompt: 'What is the most common mistake in language learning?', options: ['Practising daily', 'Waiting for the perfect moment to start', 'Watching films'], answer: 1, explanation: 'The passage says the most common mistake is waiting for the perfect moment.' },
      { type: 'tf', prompt: 'Every language has expressions that are difficult to translate exactly.', answer: true, explanation: 'The passage says exactly this.' },
      { type: 'tf', prompt: 'A long session once a month is more effective than short daily practice.', answer: false, explanation: 'The passage says short daily practice is more effective.' },
      { type: 'fill', prompt: 'Regular language practice may help keep the ___ active.', answer: 'mind', explanation: 'The passage says it may keep the mind active.' },
      { type: 'fill', prompt: 'Watching films with ___ is a simple way to improve.', answer: 'subtitles', explanation: 'The passage mentions films with subtitles.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['benefit', 'concentrate', 'translate', 'progress'], right: ['movement toward a better state', 'an advantage or good result', 'to change words into another language', 'to give all your attention'], pairs: [1, 3, 2, 0], explanation: 'benefit - advantage; concentrate - give attention; translate - change languages; progress - movement forward.' },
      { type: 'short', prompt: 'What should you do even when you make mistakes?', answer: 'keep going', accepted: ['keep going', 'continue', 'keep learning'], explanation: 'The passage says to keep going even when you make mistakes.' },
    ],
  },
  {
    slug: 'b1-08-impact-of-tourism',
    title: 'The Impact of Tourism',
    passage: `Tourism is one of the largest industries in the world. Each year millions of people travel to see famous buildings, beautiful beaches, and traditional festivals. For many cities and regions, visitors bring money, create jobs, and help local businesses grow. Hotels, restaurants, guides, and taxi drivers all depend on tourists.
Yet tourism can also cause problems. In popular destinations, the number of visitors may be much larger than the local population can manage. Streets become crowded, prices rise, and ordinary residents may find it difficult to rent a home. Old buildings can be damaged when too many people walk through them, and beautiful natural areas sometimes suffer from rubbish and careless behaviour.
Some experts argue that the solution is not to stop tourism but to manage it better. They recommend limiting the number of visitors to sensitive places, encouraging travellers to visit outside the busiest months, and asking tourists to respect local customs. Money from tourism can also be used to repair historical sites and protect wildlife.
Responsible travellers can make a difference. They can buy from local shops, learn a few words of the local language, and avoid activities that harm animals. They can also choose trains or buses instead of short flights. If visitors and local communities work together, tourism can remain a source of income without destroying the places that make it attractive.`,
    vocab: [
      ['industry', 'sanoat', 'the business of producing goods or services', 'Tourism is one of the largest industries.'],
      ['destination', 'manzil', 'a place people travel to', 'In popular destinations, visitors may outnumber locals.'],
      ['resident', 'yashovchi', 'a person who lives in a place', 'Residents may find it hard to rent a home.'],
      ['sensitive', 'nozik', 'easily damaged or affected', 'Limit visitors to sensitive places.'],
      ['wildlife', 'yovvoyi tabiat', 'animals and plants living in nature', 'Money can be used to protect wildlife.'],
      ['income', 'daromad', 'money received from work or business', 'Tourism can remain a source of income.'],
    ],
    questions: [
      { type: 'mc', prompt: 'Which workers does the passage say depend on tourists?', options: ['Farmers and engineers', 'Hotel workers, guides, and taxi drivers', 'Doctors and lawyers'], answer: 1, explanation: 'The passage names hotels, restaurants, guides, and taxi drivers.' },
      { type: 'mc', prompt: 'What problem can tourism cause in popular destinations?', options: ['Streets become empty', 'Prices rise', 'Fewer jobs'], answer: 1, explanation: 'The passage says streets become crowded and prices rise.' },
      { type: 'mc', prompt: 'What do some experts recommend?', options: ['Stopping tourism completely', 'Managing tourism better', 'Building more airports'], answer: 1, explanation: 'The passage says experts argue for managing tourism better, not stopping it.' },
      { type: 'tf', prompt: 'Tourism creates jobs for local businesses.', answer: true, explanation: 'The passage says it creates jobs and helps local businesses grow.' },
      { type: 'tf', prompt: 'The passage says tourists should visit sensitive places at the busiest time.', answer: false, explanation: 'It recommends limiting visitors to sensitive places and avoiding the busiest months.' },
      { type: 'fill', prompt: 'Too many visitors can ___ old buildings.', answer: 'damage', explanation: 'The passage says old buildings can be damaged.' },
      { type: 'fill', prompt: 'Responsible travellers can buy from local ___.', answer: 'shops', explanation: 'The passage suggests buying from local shops.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['industry', 'destination', 'resident', 'sensitive'], right: ['easily damaged or affected', 'a place people travel to', 'the business of producing goods or services', 'a person who lives in a place'], pairs: [2, 1, 3, 0], explanation: 'industry - business sector; destination - travel place; resident - local person; sensitive - easily damaged.' },
      { type: 'short', prompt: 'What transport does the passage suggest instead of short flights?', answer: 'trains or buses', accepted: ['trains or buses', 'trains and buses', 'train or bus'], explanation: 'The passage says choose trains or buses instead of short flights.' },
    ],
  },
];
