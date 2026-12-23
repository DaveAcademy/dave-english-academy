// Reading seed content - Level B1 (part 4 of 5: exercises 13-16, 180-300 words each).
// See reading-content-a1.mjs header for the data format.

export const LEVEL = 'b1';
export const WORDS = { min: 180, max: 300 };

export const READINGS = [
  {
    slug: 'b1-13-power-of-reading',
    title: 'The Power of Reading',
    passage: `Reading is one of the simplest pleasures in life, yet it is also one of the most powerful. A good book can transport us to another country, another century, or even another planet. It can make us laugh, cry, or see an ordinary situation from a completely new angle. Unlike a film, a book lets us move at our own speed and imagine the characters in our own way.
Reading regularly has practical benefits too. People who read often develop a larger vocabulary and express their ideas more clearly. Studies suggest that reading fiction can improve empathy, because readers must understand the thoughts and feelings of imaginary people. Reading before bed may also help the mind relax, especially if the book is printed on paper rather than shown on a bright screen.
Unfortunately, many adults read very little after finishing school. They are busy with work and family, and social media fills the short moments that could be used for a few pages. Some people believe that books are expensive, but public libraries offer them for free, and second-hand copies are often cheap.
A useful habit is to carry a book or an e-reader and read during small pauses: on the bus, while waiting for an appointment, or during a lunch break. Twenty minutes a day is enough to finish several books a year. The goal is not to read more than your friends, but to enjoy the experience and keep learning.`,
    vocab: [
      ['transport', 'olib bormoq', 'to take someone to another place or time in imagination', 'A book can transport us to another country.'],
      ['angle', 'nuqtai nazar', 'a way of looking at a situation', 'See a situation from a new angle.'],
      ['empathy', 'hamdardlik', 'the ability to understand another person\u2019s feelings', 'Reading fiction can improve empathy.'],
      ['vocabulary', 'lug\u2018at boyligi', 'the words a person knows', 'Readers develop a larger vocabulary.'],
      ['second-hand', 'ishlatilgan', 'previously owned by someone else', 'Second-hand copies are often cheap.'],
      ['habit', 'odat', 'something you do regularly', 'A useful habit is to carry a book.'],
    ],
    questions: [
      { type: 'mc', prompt: 'How is a book different from a film, according to the passage?', options: ['It is always shorter', 'We can move at our own speed', 'It never has characters'], answer: 1, explanation: 'The passage says a book lets us move at our own speed.' },
      { type: 'mc', prompt: 'What can reading fiction improve?', options: ['Empathy', 'Handwriting', 'Mathematical speed'], answer: 0, explanation: 'The passage says reading fiction can improve empathy.' },
      { type: 'mc', prompt: 'Who offers books for free?', options: ['Public libraries', 'Second-hand shops', 'Large companies'], answer: 0, explanation: 'The passage says public libraries offer books for free.' },
      { type: 'tf', prompt: 'Reading on a bright screen before bed may help the mind relax more than paper.', answer: false, explanation: 'The passage suggests paper may be better than a bright screen.' },
      { type: 'tf', prompt: 'Twenty minutes of reading a day is enough to finish several books a year.', answer: true, explanation: 'The passage says exactly this.' },
      { type: 'fill', prompt: 'People who read often develop a larger ___.', answer: 'vocabulary', explanation: 'The passage says they develop a larger vocabulary.' },
      { type: 'fill', prompt: 'The goal is not to read more than your ___.', answer: 'friends', explanation: 'The passage says not to read more than your friends.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['empathy', 'vocabulary', 'habit', 'angle'], right: ['the words a person knows', 'a way of looking at a situation', 'something you do regularly', 'understanding another person\u2019s feelings'], pairs: [3, 0, 2, 1], explanation: 'empathy - understanding feelings; vocabulary - known words; habit - regular action; angle - way of looking.' },
      { type: 'short', prompt: 'Where can people read during small pauses?', answer: 'on the bus', accepted: ['on the bus', 'while waiting for an appointment', 'during a lunch break', 'bus'], explanation: 'The passage lists the bus, waiting for an appointment, or a lunch break.' },
    ],
  },
  {
    slug: 'b1-14-managing-stress',
    title: 'Managing Stress',
    passage: `Stress is a normal part of life. Everyone feels worried before an exam, a job interview, or an important conversation. In small amounts, stress can even help us prepare and stay focused. The problem begins when stress becomes constant and starts to affect sleep, health, and relationships.
One useful step is to identify the cause. Sometimes the reason is clear, such as too many deadlines. At other times, people feel anxious without knowing why. Writing down worries can make them easier to understand. Once a problem has a name, it is often easier to plan a practical response.
Another helpful method is to divide large tasks into smaller steps. A student who thinks about a whole year of study may feel overwhelmed, but someone who plans one week at a time can make steady progress. It is also important to take real breaks. Scrolling through messages is not the same as resting; a short walk or a few minutes of silence can be more refreshing.
Social support matters too. Talking to a friend or family member often reduces the feeling of being alone. In more serious cases, professional help is necessary and should not be considered a sign of weakness.
Finally, remember that nobody can control every situation. Accepting this can reduce pressure. We can prepare, do our best, and then let go of what is outside our influence.`,
    vocab: [
      ['normal', 'odatiy', 'usual and expected', 'Stress is a normal part of life.'],
      ['focused', 'diqqatli', 'giving attention to one thing', 'Small amounts of stress can help us stay focused.'],
      ['deadline', 'muddat', 'the time by which work must be finished', 'Too many deadlines can cause stress.'],
      ['overwhelmed', 'bosim ostida', 'feeling that something is too much to handle', 'Thinking about a whole year may feel overwhelming.'],
      ['refreshing', 'tetiklashtiruvchi', 'making you feel fresh and full of energy', 'A short walk can be refreshing.'],
      ['influence', 'ta\u2019sir', 'the power to affect something', 'Some things are outside our influence.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What can small amounts of stress do?', options: ['Help us prepare and stay focused', 'Always damage health', 'Stop us sleeping'], answer: 0, explanation: 'The passage says small amounts can help us prepare and stay focused.' },
      { type: 'mc', prompt: 'Why is writing down worries useful?', options: ['It makes worries disappear', 'It makes them easier to understand', 'It improves handwriting'], answer: 1, explanation: 'The passage says writing can make worries easier to understand.' },
      { type: 'mc', prompt: 'What does the passage say about scrolling through messages?', options: ['It is the best rest', 'It is not the same as resting', 'It reduces stress completely'], answer: 1, explanation: 'The passage says scrolling is not the same as resting.' },
      { type: 'tf', prompt: 'The passage says professional help is a sign of weakness.', answer: false, explanation: 'It says professional help should not be considered a sign of weakness.' },
      { type: 'tf', prompt: 'Talking to a friend often reduces the feeling of being alone.', answer: true, explanation: 'The passage says exactly this.' },
      { type: 'fill', prompt: 'A student who plans one ___ at a time can make steady progress.', answer: 'week', explanation: 'The passage suggests planning one week at a time.' },
      { type: 'fill', prompt: 'We can prepare, do our best, and then let go of what is outside our ___.', answer: 'influence', explanation: 'The passage says let go of what is outside our influence.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['deadline', 'overwhelmed', 'refreshing', 'influence'], right: ['making you feel fresh and full of energy', 'the time by which work must be finished', 'the power to affect something', 'feeling that something is too much'], pairs: [1, 3, 0, 2], explanation: 'deadline - finish time; overwhelmed - too much to handle; refreshing - energising; influence - power to affect.' },
      { type: 'short', prompt: 'What should you do with large tasks?', answer: 'divide them into smaller steps', accepted: ['divide them into smaller steps', 'divide into smaller steps', 'break them into smaller steps'], explanation: 'The passage says divide large tasks into smaller steps.' },
    ],
  },
  {
    slug: 'b1-15-technology-and-friendship',
    title: 'Technology and Friendship',
    passage: `Technology has changed friendship in ways that were difficult to imagine thirty years ago. Friends can now send messages instantly, share photographs, and make video calls from opposite sides of the world. For families separated by distance, these tools are extremely valuable. Grandparents can watch their grandchildren grow up, and old classmates can find each other again.
However, some researchers worry that digital communication is replacing deeper contact. A person may have hundreds of online contacts but very few close friends. Sending a quick "like" is not the same as listening to a friend who is having a difficult day. When people spend time together, they often look at their phones instead of each other. This can make a real meeting feel less personal.
The solution is not to reject technology but to use it thoughtfully. Voice messages are warmer than short text messages, and a video call is better than a long chain of written replies. It also helps to agree on phone-free moments, for example during meals or when a friend is sharing something important.
Good friendship still requires time, attention, and honesty. Technology can support these qualities, but it cannot replace them. A message can remind a friend that you care; only your presence can truly show it. The healthiest approach is to let technology help us stay connected while making sure that our most important relationships receive real, unhurried attention.`,
    vocab: [
      ['instantly', 'darhol', 'immediately, without delay', 'Friends can send messages instantly.'],
      ['researcher', 'tadqiqotchi', 'a person who studies a subject carefully', 'Some researchers worry about digital communication.'],
      ['replace', 'almashtirmoq', 'to take the place of something', 'Digital communication may replace deeper contact.'],
      ['thoughtfully', 'o\u2018ylab', 'in a careful and considerate way', 'Use technology thoughtfully.'],
      ['presence', 'huzur', 'being with someone in person', 'Only your presence can truly show it.'],
      ['unhurried', 'shoshilmasdan', 'done without rushing', 'Important relationships need unhurried attention.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What can grandparents do with modern technology?', options: ['Watch their grandchildren grow up', 'Travel more cheaply', 'Avoid all phone calls'], answer: 0, explanation: 'The passage says grandparents can watch grandchildren grow up.' },
      { type: 'mc', prompt: 'What do some researchers worry about?', options: ['Too many real meetings', 'Digital communication replacing deeper contact', 'Cheaper phones'], answer: 1, explanation: 'The passage says researchers worry digital communication is replacing deeper contact.' },
      { type: 'mc', prompt: 'What can feel less personal?', options: ['A real meeting where people look at phones', 'A video call', 'A voice message'], answer: 0, explanation: 'The passage says meetings where people look at phones feel less personal.' },
      { type: 'tf', prompt: 'Sending a quick like is the same as listening to a friend.', answer: false, explanation: 'The passage says it is not the same.' },
      { type: 'tf', prompt: 'Voice messages are warmer than short text messages, according to the passage.', answer: true, explanation: 'The passage says voice messages are warmer.' },
      { type: 'fill', prompt: 'Good friendship still requires time, attention, and ___.', answer: 'honesty', explanation: 'The passage lists time, attention, and honesty.' },
      { type: 'fill', prompt: 'It helps to agree on phone-free ___.', answer: 'moments', explanation: 'The passage says agree on phone-free moments.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['instantly', 'researcher', 'presence', 'unhurried'], right: ['being with someone in person', 'immediately, without delay', 'done without rushing', 'a person who studies a subject carefully'], pairs: [1, 3, 0, 2], explanation: 'instantly - immediately; researcher - careful studier; presence - being there in person; unhurried - without rushing.' },
      { type: 'short', prompt: 'What can only your presence truly show?', answer: 'that you care', accepted: ['that you care', 'you care', 'caring'], explanation: 'The passage says only your presence can truly show that you care.' },
    ],
  },
  {
    slug: 'b1-16-saving-money-as-a-student',
    title: 'Saving Money as a Student',
    passage: `Many students believe that saving money is impossible on a limited budget. Rent, transport, books, and food seem to use every coin that arrives. However, financial advisers say that even small savings can make a difference, especially when they become a habit.
The first step is to know where your money goes. For one month, write down every purchase, including snacks and drinks. Most people are surprised to discover how much they spend on small, unnecessary items. Once the pattern is clear, it is easier to decide what to reduce.
The second step is to separate needs from wants. A need is something necessary for study or health, such as food or a bus ticket. A want is something pleasant but optional, such as a new game or a third pair of shoes. This does not mean that students should never enjoy themselves; it means they should spend deliberately.
A simple technique is to save a fixed amount as soon as money arrives, rather than waiting to see what is left at the end of the month. Even a very small amount adds up over a year. Students can also look for discounts, buy second-hand books, share meals with friends, and use free campus facilities.
Finally, an emergency fund is important. Unexpected costs, such as a broken phone or a medical appointment, can create serious stress. Having a little money set aside protects students from borrowing at high interest. Saving is not about being mean with money; it is about gaining control and reducing worry.`,
    vocab: [
      ['budget', 'byudjet', 'a plan for how money will be spent', 'Saving may seem impossible on a limited budget.'],
      ['purchase', 'xarid', 'something you buy', 'Write down every purchase.'],
      ['optional', 'ixtiyoriy', 'not necessary; you can choose', 'A want is something optional.'],
      ['deliberately', 'ataylab', 'in a careful, planned way', 'Spend deliberately.'],
      ['discount', 'chegirma', 'a reduction in price', 'Students can look for discounts.'],
      ['emergency', 'favqulodda', 'a serious, unexpected situation', 'An emergency fund is important.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What is the first step to saving money?', options: ['Borrow more money', 'Know where your money goes', 'Stop eating out completely'], answer: 1, explanation: 'The passage says the first step is to know where your money goes.' },
      { type: 'mc', prompt: 'What often surprises people when they record purchases?', options: ['How much they spend on small items', 'How rich they are', 'How cheap food is'], answer: 0, explanation: 'The passage says people are surprised by spending on small unnecessary items.' },
      { type: 'mc', prompt: 'What is an example of a need?', options: ['A new game', 'A third pair of shoes', 'A bus ticket'], answer: 2, explanation: 'The passage gives food or a bus ticket as needs.' },
      { type: 'tf', prompt: 'The passage says students should never enjoy themselves.', answer: false, explanation: 'It says students should spend deliberately, not never enjoy themselves.' },
      { type: 'tf', prompt: 'Saving a fixed amount as soon as money arrives is recommended.', answer: true, explanation: 'The passage recommends saving a fixed amount immediately.' },
      { type: 'fill', prompt: 'Students can buy ___ books to save money.', answer: 'second-hand', accepted: ['second hand', 'secondhand', 'used'], explanation: 'The passage suggests second-hand books.' },
      { type: 'fill', prompt: 'An ___ fund protects students from unexpected costs.', answer: 'emergency', explanation: 'The passage recommends an emergency fund.' },
      { type: 'match', prompt: 'Match each word to its meaning.', left: ['purchase', 'optional', 'deliberately', 'discount'], right: ['a reduction in price', 'something you buy', 'not necessary; you can choose', 'in a careful, planned way'], pairs: [1, 2, 3, 0], explanation: 'purchase - something bought; optional - not necessary; deliberately - carefully planned; discount - price reduction.' },
      { type: 'short', prompt: 'What does saving give students, according to the passage?', answer: 'control and less worry', accepted: ['control and less worry', 'control', 'less worry', 'gaining control and reducing worry'], explanation: 'The passage says saving is about gaining control and reducing worry.' },
    ],
  },
];
