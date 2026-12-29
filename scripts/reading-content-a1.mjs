// Reading seed content - Level A1 (20 exercises, 50-100 words each).
// Single source of truth for scripts/generate-reading-seed.mjs.
// Question types: mc (multiple_choice), tf (true_false), fill (fill_blank),
// match (matching), short (short_answer).
// matching: pairs[i] = index into right[] for left[i]; right[] is stored in
// its displayed (scrambled) order.

export const LEVEL = 'a1';
export const WORDS = { min: 50, max: 100 };

export const READINGS = [
  {
    slug: 'a1-01-my-family',
    title: 'My Family',
    passage: `Hello! My name is Aziz. I am nine years old. I have a big family.
My mother's name is Dilnoza. She is a teacher. My father's name is Timur. He works in a shop.
I have one sister. Her name is Lola. She is five years old.
My grandmother lives with us. She makes very good food. We eat dinner together every evening. Then I read a book with my sister. I love my family very much.`,
    vocab: [
      ['family', 'oila', 'a group of people who are related: parents, children', 'I have a big family.'],
      ['mother', 'ona', 'your female parent', "My mother's name is Dilnoza."],
      ['father', 'ota', 'your male parent', "My father's name is Timur."],
      ['sister', 'singil', 'a girl with the same parents as you', 'I have one sister.'],
      ['grandmother', 'buvi', 'the mother of your mother or father', 'My grandmother lives with us.'],
      ['dinner', 'kechki ovqat', 'the big meal you eat in the evening', 'We eat dinner together every evening.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What is Aziz\u2019s mother\u2019s name?', options: ['Dilnoza', 'Lola', 'Timur'], answer: 0, explanation: 'The passage says: My mother\u2019s name is Dilnoza.' },
      { type: 'mc', prompt: 'What does Aziz\u2019s father do?', options: ['He is a teacher.', 'He works in a shop.', 'He is five years old.'], answer: 1, explanation: 'The passage says: He works in a shop.' },
      { type: 'mc', prompt: 'Who lives with Aziz\u2019s family?', options: ['His uncle', 'His grandmother', 'His friend'], answer: 1, explanation: 'The passage says: My grandmother lives with us.' },
      { type: 'tf', prompt: 'Aziz is nine years old.', answer: true, explanation: 'The passage says: I am nine years old.' },
      { type: 'tf', prompt: 'Lola is Aziz\u2019s mother.', answer: false, explanation: 'Lola is his sister. She is five years old.' },
      { type: 'fill', prompt: 'Aziz has one ___.', answer: 'sister', accepted: ['a sister'], explanation: 'The passage says: I have one sister.' },
      { type: 'fill', prompt: 'His grandmother makes very good ___.', answer: 'food', explanation: 'The passage says: She makes very good food.' },
      { type: 'match', prompt: 'Match the person to what the passage says.', left: ['mother', 'father', 'sister', 'grandmother'], right: ['He works in a shop.', 'She is a teacher.', 'She makes very good food.', 'She is five years old.'], pairs: [1, 0, 3, 2], explanation: 'mother - a teacher; father - works in a shop; sister - five years old; grandmother - makes good food.' },
      { type: 'short', prompt: 'What is Aziz\u2019s father\u2019s name?', answer: 'Timur', accepted: ['timur'], explanation: 'The passage says: My father\u2019s name is Timur.' },
      { type: 'short', prompt: 'When does the family eat dinner together?', answer: 'every evening', accepted: ['every evening', 'in the evening', 'evening'], explanation: 'The passage says: We eat dinner together every evening.' },
    ],
  },
  {
    slug: 'a1-02-my-daily-routine',
    title: 'My Daily Routine',
    passage: `My name is Malika. Every day I wake up at seven o'clock.
First, I wash my face and brush my teeth. Then I have breakfast with my brother.
I eat bread and drink tea. At eight o'clock I go to school with my friend.
We walk to school together. School starts at nine.
After school I do my homework. In the evening I play with my cat or watch TV.
I go to bed at ten o'clock. I like my day.`,
    vocab: [
      ['breakfast', 'nonushta', 'the first meal of the day', 'I have breakfast with my brother.'],
      ['bread', 'non', 'a basic food made of flour', 'I eat bread and drink tea.'],
      ['tea', 'choy', 'a hot drink', 'I drink tea.'],
      ['teeth', 'tishlar', 'the white things in your mouth', 'I brush my teeth.'],
      ['homework', 'uy vazifasi', 'school work you do at home', 'After school I do my homework.'],
      ['together', 'birga', 'with each other', 'We walk to school together.'],
    ],
    questions: [
      { type: 'mc', prompt: 'When does Malika wake up?', options: ['At seven', 'At eight', 'At nine'], answer: 0, explanation: 'The passage says: I wake up at seven o\u2019clock.' },
      { type: 'mc', prompt: 'What does she eat for breakfast?', options: ['Bread', 'Rice', 'Soup'], answer: 0, explanation: 'The passage says: I eat bread and drink tea.' },
      { type: 'mc', prompt: 'How does she go to school?', options: ['By bus', 'On foot', 'By car'], answer: 1, explanation: 'The passage says: We walk to school together.' },
      { type: 'tf', prompt: 'School starts at eight.', answer: false, explanation: 'School starts at nine.' },
      { type: 'tf', prompt: 'Malika has a cat.', answer: true, explanation: 'The passage says: I play with my cat.' },
      { type: 'fill', prompt: 'At eight o\u2019clock I go to ___ with my friend.', answer: 'school', explanation: 'The passage says: I go to school with my friend.' },
      { type: 'fill', prompt: 'She eats bread and drinks ___.', answer: 'tea', explanation: 'The passage says: I eat bread and drink tea.' },
      { type: 'match', prompt: 'Match the time to the activity.', left: ['seven', 'eight', 'nine', 'ten'], right: ['School starts.', 'She goes to bed.', 'She wakes up.', 'She goes to school.'], pairs: [2, 3, 0, 1], explanation: 'seven - wake up; eight - go to school; nine - school starts; ten - bed.' },
      { type: 'short', prompt: 'What does Malika do after school?', answer: 'homework', accepted: ['does her homework', 'homework', 'she does her homework', 'do her homework'], explanation: 'The passage says: After school I do my homework.' },
      { type: 'short', prompt: 'Who does she have breakfast with?', answer: 'her brother', accepted: ['her brother', 'brother'], explanation: 'The passage says: I have breakfast with my brother.' },
    ],
  },
  {
    slug: 'a1-03-my-school',
    title: 'My School',
    passage: `My school is big and new. It has twelve classrooms.
My classroom is on the first floor. There are twenty-four students in my class.
My teacher's name is Nodira. She is very kind.
We learn English, maths, and art. My favourite lesson is art because I like to draw.
After lessons we play in the yard. My school has a small library too.
I read books there every week. I like my school very much.`,
    vocab: [
      ['classroom', 'sinfxona', 'a room where students learn', 'My classroom is on the first floor.'],
      ['teacher', 'o\u2018qituvchi', 'a person who helps students learn', 'My teacher\u2019s name is Nodira.'],
      ['kind', 'mehribon', 'nice and friendly to people', 'She is very kind.'],
      ['draw', 'chizmoq', 'to make a picture with a pen or pencil', 'I like to draw.'],
      ['library', 'kutubxona', 'a place with many books', 'My school has a small library.'],
      ['yard', 'hovli', 'the open space outside a building', 'After lessons we play in the yard.'],
    ],
    questions: [
      { type: 'mc', prompt: 'How many classrooms does the school have?', options: ['Two', 'Twelve', 'Twenty'], answer: 1, explanation: 'The passage says: It has twelve classrooms.' },
      { type: 'mc', prompt: 'What is the teacher\u2019s name?', options: ['Nodira', 'Malika', 'Lola'], answer: 0, explanation: 'The passage says: My teacher\u2019s name is Nodira.' },
      { type: 'mc', prompt: 'What is the writer\u2019s favourite lesson?', options: ['English', 'Maths', 'Art'], answer: 2, explanation: 'The passage says: My favourite lesson is art.' },
      { type: 'tf', prompt: 'There are twenty-four students in the class.', answer: true, explanation: 'The passage says: There are twenty-four students in my class.' },
      { type: 'tf', prompt: 'The school has a big library.', answer: false, explanation: 'The library is small.' },
      { type: 'fill', prompt: 'We learn English, maths, and ___.', answer: 'art', explanation: 'The passage says: We learn English, maths, and art.' },
      { type: 'fill', prompt: 'I read books there every ___.', answer: 'week', explanation: 'The passage says: I read books there every week.' },
      { type: 'match', prompt: 'Match the word to its meaning in the passage.', left: ['art', 'yard', 'library', 'teacher'], right: ['a place with books', 'a person who helps us learn', 'a place to play after lessons', 'a lesson where we draw'], pairs: [3, 2, 0, 1], explanation: 'art - a lesson where we draw; yard - play after lessons; library - a place with books; teacher - helps us learn.' },
      { type: 'short', prompt: 'Where is the writer\u2019s classroom?', answer: 'on the first floor', accepted: ['on the first floor', 'first floor', 'the first floor'], explanation: 'The passage says: My classroom is on the first floor.' },
      { type: 'short', prompt: 'How many students are in the class?', answer: '24', accepted: ['24', 'twenty-four', 'twentyfour'], explanation: 'The passage says: There are twenty-four students in my class.' },
    ],
  },
  {
    slug: 'a1-04-my-best-friend',
    title: 'My Best Friend',
    passage: `I want to tell you about my best friend. His name is Jasur.
We are ten years old. Jasur lives next door to me.
He is tall and has dark hair. Jasur is very funny. He tells good jokes.
We play football after school. Sometimes we ride our bikes in the park.
Jasur is also kind. He shares his food with me.
When I am sad, he helps me. A good friend is very important.
I am happy Jasur is my friend.`,
    vocab: [
      ['best', 'eng yaxshi', 'better than all others', 'Jasur is my best friend.'],
      ['tall', 'uzun bo\u2018yli', 'not short; high in size', 'He is tall and has dark hair.'],
      ['funny', 'kulgili', 'making you laugh', 'Jasur is very funny.'],
      ['jokes', 'hazillar', 'short funny stories', 'He tells good jokes.'],
      ['share', 'bo\u2018lib bermoq', 'to give part of something to another person', 'He shares his food with me.'],
      ['important', 'muhim', 'having great value', 'A good friend is very important.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What is the friend\u2019s name?', options: ['Jasur', 'Aziz', 'Timur'], answer: 0, explanation: 'The passage says: His name is Jasur.' },
      { type: 'mc', prompt: 'What do they play after school?', options: ['Basketball', 'Football', 'Tennis'], answer: 1, explanation: 'The passage says: We play football after school.' },
      { type: 'mc', prompt: 'Where do they ride bikes?', options: ['In the street', 'In the park', 'At school'], answer: 1, explanation: 'The passage says: Sometimes we ride our bikes in the park.' },
      { type: 'tf', prompt: 'Jasur has fair hair.', answer: false, explanation: 'Jasur has dark hair.' },
      { type: 'tf', prompt: 'Jasur tells good jokes.', answer: true, explanation: 'The passage says: He tells good jokes.' },
      { type: 'fill', prompt: 'Jasur lives next ___ to me.', answer: 'door', explanation: 'The passage says: Jasur lives next door to me.' },
      { type: 'fill', prompt: 'He is tall and has ___ hair.', answer: 'dark', explanation: 'The passage says: He is tall and has dark hair.' },
      { type: 'match', prompt: 'Match the word to what the passage says.', left: ['funny', 'tall', 'sad', 'kind'], right: ['He is not short.', 'He tells good jokes.', 'He shares his food with me.', 'When I am this, he helps me.'], pairs: [1, 0, 3, 2], explanation: 'funny - jokes; tall - not short; sad - he helps me; kind - shares food.' },
      { type: 'short', prompt: 'How old is Jasur?', answer: '10', accepted: ['10', 'ten'], explanation: 'The passage says: We are ten years old.' },
      { type: 'short', prompt: 'What does Jasur share with the writer?', answer: 'his food', accepted: ['his food', 'food'], explanation: 'The passage says: He shares his food with me.' },
    ],
  },
  {
    slug: 'a1-05-my-favourite-food',
    title: 'My Favourite Food',
    passage: `My favourite food is plov. It is a famous dish in Uzbekistan.
My mother makes plov every Friday. She uses rice, carrots, meat, and oil.
First, she cuts the carrots. Then she cooks everything in a big pot.
The kitchen smells very good. I eat plov with bread and salad.
My little brother likes plov with yogurt. After dinner we drink green tea.
I always ask for more plov. It is the best food in the world!`,
    vocab: [
      ['famous', 'mashhur', 'known by many people', 'Plov is a famous dish in Uzbekistan.'],
      ['dish', 'taom', 'food that is cooked in a special way', 'Plov is a famous dish.'],
      ['rice', 'guruch', 'small white grains we eat', 'She uses rice, carrots, meat, and oil.'],
      ['carrot', 'sabzi', 'a long orange vegetable', 'First, she cuts the carrots.'],
      ['pot', 'qozon', 'a deep round container for cooking', 'She cooks everything in a big pot.'],
      ['salad', 'salat', 'cold food made of cut vegetables', 'I eat plov with bread and salad.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What is the writer\u2019s favourite food?', options: ['Salad', 'Plov', 'Yogurt'], answer: 1, explanation: 'The passage says: My favourite food is plov.' },
      { type: 'mc', prompt: 'When does his mother make plov?', options: ['Every day', 'Every Friday', 'Every Sunday'], answer: 1, explanation: 'The passage says: My mother makes plov every Friday.' },
      { type: 'mc', prompt: 'What does the brother like with plov?', options: ['Tea', 'Bread', 'Yogurt'], answer: 2, explanation: 'The passage says: My little brother likes plov with yogurt.' },
      { type: 'tf', prompt: 'Mother cooks plov in a small pot.', answer: false, explanation: 'She cooks in a big pot.' },
      { type: 'tf', prompt: 'The writer drinks green tea after dinner.', answer: true, explanation: 'The passage says: After dinner we drink green tea.' },
      { type: 'fill', prompt: 'She uses rice, carrots, meat, and ___.', answer: 'oil', explanation: 'The passage says: She uses rice, carrots, meat, and oil.' },
      { type: 'fill', prompt: 'They eat plov with bread and ___.', answer: 'salad', explanation: 'The passage says: I eat plov with bread and salad.' },
      { type: 'match', prompt: 'Match the person to what the passage says.', left: ['I', 'my mother', 'my brother', 'we'], right: ['likes plov with yogurt', 'drink green tea', 'ask for more plov', 'makes plov every Friday'], pairs: [2, 3, 0, 1], explanation: 'I ask for more; mother makes plov; brother likes yogurt; we drink green tea.' },
      { type: 'short', prompt: 'What country is plov from?', answer: 'Uzbekistan', accepted: ['uzbekistan', 'in uzbekistan', 'from uzbekistan'], explanation: 'The passage says: It is a famous dish in Uzbekistan.' },
      { type: 'short', prompt: 'What do they drink after dinner?', answer: 'green tea', accepted: ['green tea', 'tea'], explanation: 'The passage says: After dinner we drink green tea.' },
    ],
  },
  {
    slug: 'a1-06-my-hobbies',
    title: 'My Hobbies',
    passage: `I have three hobbies. My first hobby is drawing.
I draw animals and flowers in my notebook. My second hobby is swimming.
I go to the pool with my father on Saturdays. My third hobby is reading.
I read stories about magic and adventures.
Drawing is my favourite hobby because I can do it everywhere.
I draw at home, at school, and in the park.
My mother likes my pictures. She puts them on the wall.
Maybe one day I will be a famous artist!`,
    vocab: [
      ['hobby', 'sevimli mashg\u2018ulot', 'an activity you enjoy in your free time', 'I have three hobbies.'],
      ['drawing', 'chizish', 'making pictures', 'My first hobby is drawing.'],
      ['swimming', 'suzish', 'moving in water', 'My second hobby is swimming.'],
      ['stories', 'hikoyalar', 'descriptions of events, real or imagined', 'I read stories about magic.'],
      ['magic', 'sehr', 'special powers in stories', 'I read stories about magic and adventures.'],
      ['wall', 'devor', 'the flat side of a room or building', 'She puts them on the wall.'],
    ],
    questions: [
      { type: 'mc', prompt: 'How many hobbies does the writer have?', options: ['Two', 'Three', 'Four'], answer: 1, explanation: 'The passage says: I have three hobbies.' },
      { type: 'mc', prompt: 'When does he go to the pool?', options: ['On Saturdays', 'On Sundays', 'Every day'], answer: 0, explanation: 'The passage says: I go to the pool with my father on Saturdays.' },
      { type: 'mc', prompt: 'Who puts the pictures on the wall?', options: ['His father', 'His teacher', 'His mother'], answer: 2, explanation: 'The passage says: My mother likes my pictures. She puts them on the wall.' },
      { type: 'tf', prompt: 'The writer only draws at home.', answer: false, explanation: 'He draws at home, at school, and in the park.' },
      { type: 'tf', prompt: 'Drawing is his favourite hobby.', answer: true, explanation: 'The passage says: Drawing is my favourite hobby.' },
      { type: 'fill', prompt: 'I read stories about magic and ___.', answer: 'adventures', explanation: 'The passage says: I read stories about magic and adventures.' },
      { type: 'fill', prompt: 'She puts them on the ___.', answer: 'wall', explanation: 'The passage says: She puts them on the wall.' },
      { type: 'match', prompt: 'Match the word to what the passage says.', left: ['drawing', 'swimming', 'reading', 'pictures'], right: ['with his father on Saturdays', 'stories about magic', 'on the wall', 'at home and in the park'], pairs: [3, 0, 1, 2], explanation: 'drawing - everywhere; swimming - with father; reading - stories about magic; pictures - on the wall.' },
      { type: 'short', prompt: 'Where does the writer draw?', answer: 'everywhere', accepted: ['everywhere', 'at home, at school, and in the park', 'home, school, and the park'], explanation: 'The passage says: I can do it everywhere.' },
      { type: 'short', prompt: 'Who likes his pictures?', answer: 'his mother', accepted: ['his mother', 'mother'], explanation: 'The passage says: My mother likes my pictures.' },
    ],
  },
  {
    slug: 'a1-07-my-town',
    title: 'My Town',
    passage: `I live in a small town. It is next to a big river.
There is one long street with shops and a market. My house is near the market.
Every morning I see the bakers. They make fresh bread.
In the middle of the town there is a beautiful square.
Children play there after school. There is also a train station.
The train goes to the big city in one hour.
In summer, people swim in the river.
My town is small, but I love it. It is a friendly place.`,
    vocab: [
      ['town', 'shaharcha', 'a small city', 'I live in a small town.'],
      ['river', 'daryo', 'a long line of moving water', 'It is next to a big river.'],
      ['market', 'bozor', 'a place where people buy and sell food', 'There is one long street with shops and a market.'],
      ['square', 'maydon', 'an open place in the middle of a town', 'In the middle of the town there is a beautiful square.'],
      ['station', 'stansiya', 'a place where trains stop', 'There is also a train station.'],
      ['friendly', 'samimiy', 'kind and nice to people', 'It is a friendly place.'],
    ],
    questions: [
      { type: 'mc', prompt: 'Where is the town?', options: ['In the mountains', 'Next to a big river', 'Far from water'], answer: 1, explanation: 'The passage says: It is next to a big river.' },
      { type: 'mc', prompt: 'What do the bakers make?', options: ['Cakes', 'Soup', 'Fresh bread'], answer: 2, explanation: 'The passage says: They make fresh bread.' },
      { type: 'mc', prompt: 'How long does the train take to the big city?', options: ['Thirty minutes', 'Two hours', 'One hour'], answer: 2, explanation: 'The passage says: The train goes to the big city in one hour.' },
      { type: 'tf', prompt: 'The town has many long streets.', answer: false, explanation: 'There is one long street.' },
      { type: 'tf', prompt: 'People swim in the river in summer.', answer: true, explanation: 'The passage says: In summer, people swim in the river.' },
      { type: 'fill', prompt: 'There is one long street with shops and a ___.', answer: 'market', explanation: 'The passage says: shops and a market.' },
      { type: 'fill', prompt: 'In the middle of the town there is a beautiful ___.', answer: 'square', explanation: 'The passage says: there is a beautiful square.' },
      { type: 'match', prompt: 'Match the place to what happens there.', left: ['market', 'square', 'train station', 'river'], right: ['you can buy food here', 'people swim in summer', 'the train leaves for the city', 'children play after school'], pairs: [0, 3, 2, 1], explanation: 'market - buy food; square - children play; station - the train; river - swimming.' },
      { type: 'short', prompt: 'Where is the writer\u2019s house?', answer: 'near the market', accepted: ['near the market', 'by the market', 'next to the market'], explanation: 'The passage says: My house is near the market.' },
      { type: 'short', prompt: 'What kind of place is the town?', answer: 'friendly', accepted: ['friendly', 'a friendly place'], explanation: 'The passage says: It is a friendly place.' },
    ],
  },
  {
    slug: 'a1-08-my-weekend',
    title: 'My Weekend',
    passage: `On Saturday I do not go to school.
In the morning, I help my mother at home. I clean my room and water the flowers.
Then I am free. I invite my friend Rustam to my house.
We play computer games and laugh a lot.
In the afternoon we go to the park. We ride our bikes there.
On Sunday my family visits my grandparents. Grandma cooks our favourite meal.
In the evening I pack my bag for school.
The weekend is short, but I like it very much.`,
    vocab: [
      ['weekend', 'dam olish kunlari', 'Saturday and Sunday', 'The weekend is short, but I like it.'],
      ['invite', 'taklif qilmoq', 'to ask somebody to come', 'I invite my friend Rustam to my house.'],
      ['laugh', 'kulmoq', 'to smile loudly when something is funny', 'We play computer games and laugh a lot.'],
      ['afternoon', 'tushdan keyin', 'the time between noon and evening', 'In the afternoon we go to the park.'],
      ['grandparents', 'bobo va buvi', 'the parents of your mother or father', 'My family visits my grandparents.'],
      ['pack', 'jamlamoq', 'to put things in a bag', 'I pack my bag for school.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What does the writer do on Saturday morning?', options: ['Goes to school', 'Helps his mother', 'Visits grandparents'], answer: 1, explanation: 'The passage says: In the morning, I help my mother at home.' },
      { type: 'mc', prompt: 'Who does he invite to his house?', options: ['Rustam', 'Jasur', 'His cousin'], answer: 0, explanation: 'The passage says: I invite my friend Rustam.' },
      { type: 'mc', prompt: 'Where does the family go on Sunday?', options: ['To the park', 'To the grandparents', 'To the market'], answer: 1, explanation: 'The passage says: On Sunday my family visits my grandparents.' },
      { type: 'tf', prompt: 'The writer cleans his room on Saturday.', answer: true, explanation: 'The passage says: I clean my room and water the flowers.' },
      { type: 'tf', prompt: 'The family visits grandparents on Saturday.', answer: false, explanation: 'They visit them on Sunday.' },
      { type: 'fill', prompt: 'We ride our ___ in the park.', answer: 'bikes', explanation: 'The passage says: We ride our bikes there.' },
      { type: 'fill', prompt: 'In the evening I pack my ___ for school.', answer: 'bag', explanation: 'The passage says: I pack my bag for school.' },
      { type: 'match', prompt: 'Match the time to the activity.', left: ['Saturday morning', 'Saturday afternoon', 'Sunday', 'Sunday evening'], right: ['the family visits grandparents', 'he helps his mother', 'he packs his bag for school', 'they ride bikes in the park'], pairs: [1, 3, 0, 2], explanation: 'Saturday morning - helps mother; Saturday afternoon - bikes; Sunday - grandparents; evening - packs bag.' },
      { type: 'short', prompt: 'Who cooks the favourite meal?', answer: 'Grandma', accepted: ['grandma', 'grandmother', 'his grandma'], explanation: 'The passage says: Grandma cooks our favourite meal.' },
      { type: 'short', prompt: 'What does the writer pack in the evening?', answer: 'bag', accepted: ['my bag', 'bag', 'his bag', 'the bag', 'school bag'], explanation: 'The passage says: I pack my bag for school.' },
    ],
  },
  {
    slug: 'a1-09-my-house',
    title: 'My House',
    passage: `My family lives in a small house with a red roof.
There are six rooms: a kitchen, a living room, three bedrooms, and a bathroom.
My favourite room is the kitchen. My mother cooks there, and the food smells wonderful.
My bedroom is small but comfortable. I have a bed, a desk, and a big bookshelf.
There are many books on it.
In front of the house we have a garden. I water the flowers with my sister.
Behind the house there is an old apple tree. I like to read under it in summer.`,
    vocab: [
      ['roof', 'tom', 'the top cover of a house', 'a small house with a red roof'],
      ['kitchen', 'oshxona', 'the room where you cook', 'My favourite room is the kitchen.'],
      ['comfortable', 'qulay', 'nice to sit or sleep in', 'My bedroom is small but comfortable.'],
      ['bookshelf', 'kitob javoni', 'a piece of furniture for books', 'I have a bed, a desk, and a big bookshelf.'],
      ['garden', 'bog\u2018', 'a place with flowers near a house', 'In front of the house we have a garden.'],
      ['apple tree', 'olma daraxti', 'a tree with apples', 'Behind the house there is an old apple tree.'],
    ],
    questions: [
      { type: 'mc', prompt: 'How many rooms are in the house?', options: ['Four', 'Five', 'Six'], answer: 2, explanation: 'The passage says: There are six rooms.' },
      { type: 'mc', prompt: 'What is the writer\u2019s favourite room?', options: ['The kitchen', 'The bedroom', 'The living room'], answer: 0, explanation: 'The passage says: My favourite room is the kitchen.' },
      { type: 'mc', prompt: 'What is behind the house?', options: ['A garden', 'An apple tree', 'A garage'], answer: 1, explanation: 'The passage says: Behind the house there is an old apple tree.' },
      { type: 'tf', prompt: 'The writer\u2019s bedroom is big.', answer: false, explanation: 'His bedroom is small but comfortable.' },
      { type: 'tf', prompt: 'There are many books on the bookshelf.', answer: true, explanation: 'The passage says: There are many books on it.' },
      { type: 'fill', prompt: 'My family lives in a small house with a red ___.', answer: 'roof', explanation: 'The passage says: a small house with a red roof.' },
      { type: 'fill', prompt: 'I water the flowers with my ___.', answer: 'sister', explanation: 'The passage says: I water the flowers with my sister.' },
      { type: 'match', prompt: 'Match the word to what the passage says.', left: ['kitchen', 'bedroom', 'bookshelf', 'garden'], right: ['in front of the house', 'mother cooks here', 'small but comfortable', 'it has many books'], pairs: [1, 2, 3, 0], explanation: 'kitchen - cooking; bedroom - small but comfortable; bookshelf - many books; garden - in front.' },
      { type: 'short', prompt: 'What does the writer like to do under the apple tree?', answer: 'read', accepted: ['read', 'reads', 'read books', 'reading'], explanation: 'The passage says: I like to read under it in summer.' },
      { type: 'short', prompt: 'How many bedrooms are there?', answer: 'three', accepted: ['three', '3'], explanation: 'The passage says: three bedrooms.' },
    ],
  },
  {
    slug: 'a1-10-my-cat',
    title: 'My Cat',
    passage: `I have a small cat. Her name is Mushuk.
She is white with black ears. Mushuk is two years old.
She sleeps a lot in the day. At night she is active and plays with her toy mouse.
Mushuk likes milk and fish. She drinks milk every morning.
She does not like water. When it rains, she hides under my bed.
Every evening Mushuk sits on my knees and purrs.
She is my best animal friend. I take care of her every day.`,
    vocab: [
      ['ears', 'quloqlar', 'the body parts for hearing', 'She is white with black ears.'],
      ['sleeps', 'uxlaydi', 'rests with eyes closed', 'She sleeps a lot in the day.'],
      ['toy', 'o\u2018yinchoq', 'a thing children or animals play with', 'She plays with her toy mouse.'],
      ['milk', 'sut', 'a white drink from cows', 'She drinks milk every morning.'],
      ['hides', 'yashirinadi', 'goes where nobody can see', 'When it rains, she hides under my bed.'],
      ['knees', 'tizzalar', 'the middle points of your legs', 'Mushuk sits on my knees.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What colour is Mushuk?', options: ['Black', 'White with black ears', 'Grey'], answer: 1, explanation: 'The passage says: She is white with black ears.' },
      { type: 'mc', prompt: 'What does Mushuk like?', options: ['Water', 'Milk and fish', 'Vegetables'], answer: 1, explanation: 'The passage says: Mushuk likes milk and fish.' },
      { type: 'mc', prompt: 'When is Mushuk active?', options: ['In the morning', 'In the day', 'At night'], answer: 2, explanation: 'The passage says: At night she is active.' },
      { type: 'tf', prompt: 'Mushuk is three years old.', answer: false, explanation: 'Mushuk is two years old.' },
      { type: 'tf', prompt: 'Mushuk hides under the bed when it rains.', answer: true, explanation: 'The passage says: When it rains, she hides under my bed.' },
      { type: 'fill', prompt: 'At night she plays with her toy ___.', answer: 'mouse', explanation: 'The passage says: she plays with her toy mouse.' },
      { type: 'fill', prompt: 'She drinks ___ every morning.', answer: 'milk', explanation: 'The passage says: She drinks milk every morning.' },
      { type: 'match', prompt: 'Match the word to what the passage says.', left: ['Mushuk', 'toy mouse', 'water', 'knees'], right: ['she does not like it', 'she plays with it at night', 'she sits on them every evening', 'a white cat with black ears'], pairs: [3, 1, 0, 2], explanation: 'Mushuk - white cat; toy mouse - night play; water - not liked; knees - evening sitting.' },
      { type: 'short', prompt: 'What is the cat\u2019s name?', answer: 'Mushuk', accepted: ['mushuk'], explanation: 'The passage says: Her name is Mushuk.' },
      { type: 'short', prompt: 'Where does she hide when it rains?', answer: 'under my bed', accepted: ['under my bed', 'under the bed', 'under bed', 'under his bed'], explanation: 'The passage says: she hides under my bed.' },
    ],
  },
  {
    slug: 'a1-11-at-the-market',
    title: 'At the Market',
    passage: `Every Sunday I go to the market with my father.
The market is very big and noisy. People sell fruit, vegetables, meat, and flowers.
First, we buy apples and grapes. I carry the heavy bag for my father.
Then we look at the flowers for my mother. She loves yellow roses.
After the market we go to a small cafe.
My father drinks tea and I eat ice cream.
The sellers at the market know my father. They always smile and say hello.
I like our Sundays at the market.`,
    vocab: [
      ['market', 'bozor', 'a place where people buy and sell food', 'Every Sunday I go to the market.'],
      ['noisy', 'shovqinli', 'full of loud sounds', 'The market is very big and noisy.'],
      ['sell', 'sotmoq', 'to give something for money', 'People sell fruit, vegetables, meat, and flowers.'],
      ['grapes', 'uzum', 'small round sweet fruit', 'We buy apples and grapes.'],
      ['heavy', 'og\u2018ir', 'not easy to carry', 'I carry the heavy bag for my father.'],
      ['roses', 'atirgullar', 'beautiful flowers with a sweet smell', 'She loves yellow roses.'],
    ],
    questions: [
      { type: 'mc', prompt: 'When do they go to the market?', options: ['Every day', 'Every Saturday', 'Every Sunday'], answer: 2, explanation: 'The passage says: Every Sunday I go to the market.' },
      { type: 'mc', prompt: 'What do they buy first?', options: ['Roses', 'Apples and grapes', 'Ice cream'], answer: 1, explanation: 'The passage says: First, we buy apples and grapes.' },
      { type: 'mc', prompt: 'What does father drink at the cafe?', options: ['Tea', 'Coffee', 'Juice'], answer: 0, explanation: 'The passage says: My father drinks tea.' },
      { type: 'tf', prompt: 'The market is quiet.', answer: false, explanation: 'The market is big and noisy.' },
      { type: 'tf', prompt: 'The writer\u2019s mother loves yellow roses.', answer: true, explanation: 'The passage says: She loves yellow roses.' },
      { type: 'fill', prompt: 'People sell fruit, vegetables, meat, and ___.', answer: 'flowers', explanation: 'The passage says: fruit, vegetables, meat, and flowers.' },
      { type: 'fill', prompt: 'I carry the ___ bag for my father.', answer: 'heavy', explanation: 'The passage says: I carry the heavy bag.' },
      { type: 'match', prompt: 'Match the person to what the passage says.', left: ['father', 'mother', 'I', 'sellers'], right: ['eat ice cream at the cafe', 'smile and say hello', 'love yellow roses', 'drink tea at the cafe'], pairs: [3, 2, 0, 1], explanation: 'father - tea; mother - yellow roses; I - ice cream; sellers - smile and say hello.' },
      { type: 'short', prompt: 'What colour roses does mother love?', answer: 'yellow', explanation: 'The passage says: She loves yellow roses.' },
      { type: 'short', prompt: 'Where do they go after the market?', answer: 'a small cafe', accepted: ['a small cafe', 'cafe', 'to a small cafe', 'small cafe', 'the cafe'], explanation: 'The passage says: After the market we go to a small cafe.' },
    ],
  },
  {
    slug: 'a1-12-my-birthday',
    title: 'My Birthday',
    passage: `My birthday is on the fifth of May. This year I had a big party at home.
My mother made a chocolate cake. My father bought balloons and put them on the walls.
My friends came at four o'clock. We played funny games in the yard.
Then we sang "Happy Birthday" and I blew out the candles. I made a wish.
After the cake, we opened my presents.
I got a new football and some books.
My friends went home at seven. It was a wonderful day!`,
    vocab: [
      ['birthday', 'tug\u2018ilgan kun', 'the day you were born', 'My birthday is on the fifth of May.'],
      ['cake', 'tort', 'a sweet food for parties', 'My mother made a chocolate cake.'],
      ['balloons', 'sharlar', 'colourful rubber balls full of air', 'My father bought balloons.'],
      ['candles', 'shamlar', 'small sticks of wax with fire', 'I blew out the candles.'],
      ['presents', 'sovg\u2018alar', 'things you give to somebody', 'We opened my presents.'],
      ['wish', 'tilak', 'a hope for something', 'I made a wish.'],
    ],
    questions: [
      { type: 'mc', prompt: 'When is the writer\u2019s birthday?', options: ['The fifth of March', 'The fifth of May', 'The fourth of May'], answer: 1, explanation: 'The passage says: My birthday is on the fifth of May.' },
      { type: 'mc', prompt: 'What kind of cake did mother make?', options: ['Apple', 'Chocolate', 'Ice cream'], answer: 1, explanation: 'The passage says: My mother made a chocolate cake.' },
      { type: 'mc', prompt: 'What presents did the writer get?', options: ['A new bike and toys', 'A new football and books', 'Clothes and games'], answer: 1, explanation: 'The passage says: I got a new football and some books.' },
      { type: 'tf', prompt: 'The party was at a restaurant.', answer: false, explanation: 'The party was at home.' },
      { type: 'tf', prompt: 'The writer blew out the candles.', answer: true, explanation: 'The passage says: I blew out the candles.' },
      { type: 'fill', prompt: 'My father bought ___ and put them on the walls.', answer: 'balloons', explanation: 'The passage says: My father bought balloons.' },
      { type: 'fill', prompt: 'I got a new ___ and some books.', answer: 'football', explanation: 'The passage says: I got a new football and some books.' },
      { type: 'match', prompt: 'Match the person to what they did.', left: ['mother', 'father', 'friends', 'I'], right: ['blew out the candles', 'made a chocolate cake', 'bought balloons', 'came at four o\u2019clock'], pairs: [1, 2, 3, 0], explanation: 'mother - cake; father - balloons; friends - came at four; I - candles.' },
      { type: 'short', prompt: 'What did the writer make after blowing out the candles?', answer: 'a wish', accepted: ['a wish', 'wish'], explanation: 'The passage says: I made a wish.' },
      { type: 'short', prompt: 'What time did the friends go home?', answer: 'seven', accepted: ['seven', 'at seven', "seven o'clock", '7'], explanation: 'The passage says: My friends went home at seven.' },
    ],
  },
  {
    slug: 'a1-13-the-park',
    title: 'The Park',
    passage: `There is a beautiful park near my house. Big green trees grow there.
In spring the flowers open and the park is very colourful.
People walk, run, and ride bikes. Children play on the swings and slides.
There is a small lake in the middle. Ducks swim on the water.
Old men play chess at the tables. My sister and I feed the ducks with bread.
We sit on a bench and eat ice cream.
In winter the park is quiet and white with snow.
I love the park in every season.`,
    vocab: [
      ['park', 'park', 'a green public place with trees', 'There is a beautiful park near my house.'],
      ['colourful', 'rang-barang', 'full of many colours', 'In spring the park is very colourful.'],
      ['lake', 'ko\u2018l', 'a big area of water', 'There is a small lake in the middle.'],
      ['ducks', 'o\u2018rdaklar', 'water birds that say quack', 'Ducks swim on the water.'],
      ['bench', 'skameyka', 'a long seat for two or more people', 'We sit on a bench.'],
      ['snow', 'qor', 'soft white frozen water that falls in winter', 'The park is white with snow.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What is in the middle of the park?', options: ['A playground', 'A lake', 'A fountain'], answer: 1, explanation: 'The passage says: There is a small lake in the middle.' },
      { type: 'mc', prompt: 'What do the children play on?', options: ['Chess', 'Swings and slides', 'Bikes'], answer: 1, explanation: 'The passage says: Children play on the swings and slides.' },
      { type: 'mc', prompt: 'What do the writer and sister feed the ducks?', options: ['Seeds', 'Ice cream', 'Bread'], answer: 2, explanation: 'The passage says: My sister and I feed the ducks with bread.' },
      { type: 'tf', prompt: 'Old men play chess in the park.', answer: true, explanation: 'The passage says: Old men play chess at the tables.' },
      { type: 'tf', prompt: 'The park is noisy in winter.', answer: false, explanation: 'In winter the park is quiet.' },
      { type: 'fill', prompt: 'In spring the flowers open and the park is very ___.', answer: 'colourful', explanation: 'The passage says: the park is very colourful.' },
      { type: 'fill', prompt: 'Old men play ___ at the tables.', answer: 'chess', explanation: 'The passage says: Old men play chess at the tables.' },
      { type: 'match', prompt: 'Match who does what in the park.', left: ['ducks', 'old men', 'children', 'the writer'], right: ['feed the ducks with bread', 'swim on the lake', 'play chess at the tables', 'play on the swings and slides'], pairs: [1, 2, 3, 0], explanation: 'ducks - swim; old men - chess; children - swings; the writer - feeds ducks.' },
      { type: 'short', prompt: 'Where is the park?', answer: 'near my house', accepted: ['near my house', 'near the house', 'near his house', 'nearby'], explanation: 'The passage says: There is a beautiful park near my house.' },
      { type: 'short', prompt: 'What is the park like in winter?', answer: 'quiet and white with snow', accepted: ['quiet and white with snow', 'quiet', 'white with snow'], explanation: 'The passage says: In winter the park is quiet and white with snow.' },
    ],
  },
  {
    slug: 'a1-14-my-clothes',
    title: 'My Clothes',
    passage: `Today I want to talk about clothes.
In summer I wear a T-shirt and shorts. My favourite T-shirt is blue with a white star.
In winter I wear warm clothes: a coat, a hat, and gloves.
My hat is grey and my gloves are black.
At school we wear a uniform. It is dark green.
On Fridays we do not wear the uniform. Then I wear jeans and trainers.
My mother washes my clothes every weekend. I put my clean clothes in the wardrobe.
My little sister always takes my hat!`,
    vocab: [
      ['wear', 'kiymoq', 'to have clothes on your body', 'In summer I wear a T-shirt and shorts.'],
      ['warm', 'iliq', 'a little hot; not cold', 'In winter I wear warm clothes.'],
      ['coat', 'palto', 'warm clothes for the top of your body', 'In winter I wear a coat, a hat, and gloves.'],
      ['gloves', 'qo\u2018lqoplar', 'clothes for your hands', 'My gloves are black.'],
      ['uniform', 'forma', 'special clothes for school or work', 'At school we wear a uniform.'],
      ['wardrobe', 'kiyim shkafi', 'a big piece of furniture for clothes', 'I put my clean clothes in the wardrobe.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What is on the writer\u2019s favourite T-shirt?', options: ['A blue star', 'A white star', 'A green star'], answer: 1, explanation: 'The passage says: blue with a white star.' },
      { type: 'mc', prompt: 'What colour is the school uniform?', options: ['Dark blue', 'Dark green', 'Grey'], answer: 1, explanation: 'The passage says: It is dark green.' },
      { type: 'mc', prompt: 'When does the writer wear jeans and trainers?', options: ['Every day', 'On Fridays', 'In winter'], answer: 1, explanation: 'The passage says: On Fridays we do not wear the uniform.' },
      { type: 'tf', prompt: 'The writer wears a coat in summer.', answer: false, explanation: 'He wears a coat in winter.' },
      { type: 'tf', prompt: 'Mother washes clothes every weekend.', answer: true, explanation: 'The passage says: My mother washes my clothes every weekend.' },
      { type: 'fill', prompt: 'In winter I wear warm clothes: a coat, a hat, and ___.', answer: 'gloves', explanation: 'The passage says: a coat, a hat, and gloves.' },
      { type: 'fill', prompt: 'My mother washes my clothes every ___.', answer: 'weekend', explanation: 'The passage says: every weekend.' },
      { type: 'match', prompt: 'Match the clothes to their colour.', left: ['T-shirt', 'hat', 'gloves', 'uniform'], right: ['black', 'blue with a white star', 'dark green', 'grey'], pairs: [1, 3, 0, 2], explanation: 'T-shirt - blue with star; hat - grey; gloves - black; uniform - dark green.' },
      { type: 'short', prompt: 'What does the little sister always take?', answer: 'my hat', accepted: ['my hat', 'the hat', 'his hat', 'hat'], explanation: 'The passage says: My little sister always takes my hat!' },
      { type: 'short', prompt: 'Where does the writer put clean clothes?', answer: 'in the wardrobe', accepted: ['in the wardrobe', 'the wardrobe', 'wardrobe'], explanation: 'The passage says: I put my clean clothes in the wardrobe.' },
    ],
  },
  {
    slug: 'a1-15-weather-in-spring',
    title: 'Weather in Spring',
    passage: `Spring is my favourite season. It starts in March in my country.
The weather is warm and sunny, but sometimes it rains.
The rain is good for the gardens. After the rain, rainbows appear in the sky.
I can see seven colours in a rainbow.
Birds come back from warm countries. They sing in the trees every morning.
We open the windows because the air is fresh.
My father plants tomatoes and flowers. My mother cleans the yard.
At the weekend we walk in the mountains. Spring is a beautiful time.`,
    vocab: [
      ['spring', 'bahor', 'the season after winter', 'Spring is my favourite season.'],
      ['warm', 'iliq', 'a little hot; not cold', 'The weather is warm and sunny.'],
      ['rain', 'yomg\u2018ir', 'water that falls from the sky', 'Sometimes it rains.'],
      ['rainbow', 'kamalak', 'many colours in the sky after rain', 'Rainbows appear in the sky.'],
      ['birds', 'qushlar', 'animals with wings that fly', 'Birds come back from warm countries.'],
      ['fresh', 'toza', 'clean and new', 'The air is fresh.'],
    ],
    questions: [
      { type: 'mc', prompt: 'When does spring start in the writer\u2019s country?', options: ['In April', 'In March', 'In May'], answer: 1, explanation: 'The passage says: It starts in March in my country.' },
      { type: 'mc', prompt: 'What appears in the sky after rain?', options: ['Birds', 'Rainbows', 'Clouds'], answer: 1, explanation: 'The passage says: After the rain, rainbows appear in the sky.' },
      { type: 'mc', prompt: 'What does father plant?', options: ['Apples', 'Tomatoes and flowers', 'Trees'], answer: 1, explanation: 'The passage says: My father plants tomatoes and flowers.' },
      { type: 'tf', prompt: 'The weather in spring is always rainy.', answer: false, explanation: 'It is warm and sunny, but sometimes it rains.' },
      { type: 'tf', prompt: 'Birds sing in the trees every morning.', answer: true, explanation: 'The passage says: They sing in the trees every morning.' },
      { type: 'fill', prompt: 'After the rain, ___ appear in the sky.', answer: 'rainbows', explanation: 'The passage says: rainbows appear in the sky.' },
      { type: 'fill', prompt: 'My father plants tomatoes and ___.', answer: 'flowers', explanation: 'The passage says: My father plants tomatoes and flowers.' },
      { type: 'match', prompt: 'Match the word to what the passage says.', left: ['rain', 'rainbow', 'birds', 'father'], right: ['sing in the trees', 'plants tomatoes and flowers', 'is good for the gardens', 'has seven colours'], pairs: [2, 3, 0, 1], explanation: 'rain - good for gardens; rainbow - seven colours; birds - sing; father - plants.' },
      { type: 'short', prompt: 'How many colours are in a rainbow?', answer: 'seven', accepted: ['seven', '7'], explanation: 'The passage says: I can see seven colours in a rainbow.' },
      { type: 'short', prompt: 'What does the family do at the weekend?', answer: 'walk in the mountains', accepted: ['walk in the mountains', 'they walk in the mountains', 'go to the mountains', 'walking in the mountains'], explanation: 'The passage says: At the weekend we walk in the mountains.' },
    ],
  },
  {
    slug: 'a1-16-my-classroom',
    title: 'My Classroom',
    passage: `Let me describe my classroom. It is on the second floor.
The walls are light yellow. There are three big windows, so the room is very bright.
We have a green board and a teacher's desk.
My desk is near the window. There are books and pencils in my desk.
Twelve desks stand in four rows. There is a computer on a small table.
In the corner there are plants in pots. Our class looks after them.
I water them on Mondays. I like my classroom because it is light and clean.`,
    vocab: [
      ['floor', 'qavat', 'a level of a building', 'It is on the second floor.'],
      ['bright', 'yorug\u2018', 'full of light', 'The room is very bright.'],
      ['rows', 'qatorlar', 'lines of things one behind another', 'Twelve desks stand in four rows.'],
      ['corner', 'burchak', 'the place where two walls meet', 'In the corner there are plants in pots.'],
      ['plants', 'o\u2018simliklar', 'living things that grow in soil', 'There are plants in pots.'],
      ['water', 'sug\u2018ormoq', 'to give water to plants', 'I water them on Mondays.'],
    ],
    questions: [
      { type: 'mc', prompt: 'Where is the classroom?', options: ['On the first floor', 'On the second floor', 'Near the entrance'], answer: 1, explanation: 'The passage says: It is on the second floor.' },
      { type: 'mc', prompt: 'What colour are the walls?', options: ['Light yellow', 'Light green', 'White'], answer: 0, explanation: 'The passage says: The walls are light yellow.' },
      { type: 'mc', prompt: 'What does the writer water on Mondays?', options: ['The flowers in the garden', 'The plants in pots', 'The board'], answer: 1, explanation: 'The passage says: I water them on Mondays.' },
      { type: 'tf', prompt: 'There are three big windows.', answer: true, explanation: 'The passage says: There are three big windows.' },
      { type: 'tf', prompt: 'The computer is on the teacher\u2019s desk.', answer: false, explanation: 'The computer is on a small table.' },
      { type: 'fill', prompt: 'There is a computer on a small ___.', answer: 'table', explanation: 'The passage says: a computer on a small table.' },
      { type: 'fill', prompt: 'In the corner there are ___ in pots.', answer: 'plants', explanation: 'The passage says: In the corner there are plants in pots.' },
      { type: 'match', prompt: 'Match the word to what the passage says.', left: ['board', 'desk', 'windows', 'plants'], right: ['my books and pencils are inside', 'it is green', 'they grow in pots', 'they make the room bright'], pairs: [1, 0, 3, 2], explanation: 'board - green; desk - books and pencils; windows - bright; plants - in pots.' },
      { type: 'short', prompt: 'Where is the writer\u2019s desk?', answer: 'near the window', accepted: ['near the window', 'by the window', 'next to the window'], explanation: 'The passage says: My desk is near the window.' },
      { type: 'short', prompt: 'How many desks are in the classroom?', answer: 'twelve', accepted: ['twelve', '12'], explanation: 'The passage says: Twelve desks stand in four rows.' },
    ],
  },
  {
    slug: 'a1-17-a-picnic',
    title: 'A Picnic',
    passage: `Last Sunday my family went on a picnic. We went to the lake by car.
My mother made sandwiches and salad. My father took a ball and a big blanket.
My sister took her camera. The weather was sunny and warm.
We found a nice place under a tree. First we ate our food.
The sandwiches were tasty. Then my father and I played football.
My sister took photos of the ducks on the lake.
In the afternoon we swam in the water. The water was cold but good.
We came home at six o'clock. It was a perfect day.`,
    vocab: [
      ['picnic', 'piknik', 'a meal you eat outside', 'Last Sunday my family went on a picnic.'],
      ['sandwiches', 'buterbrodlar', 'bread with food inside', 'My mother made sandwiches and salad.'],
      ['camera', 'fotoapparat', 'a thing for taking photos', 'My sister took her camera.'],
      ['tasty', 'mazali', 'with a good taste', 'The sandwiches were very tasty.'],
      ['perfect', 'mukammal', 'as good as possible', 'It was a perfect day.'],
      ['cold', 'sovuq', 'with a low temperature', 'The water was cold but good.'],
    ],
    questions: [
      { type: 'mc', prompt: 'How did the family go to the lake?', options: ['By bus', 'By car', 'On foot'], answer: 1, explanation: 'The passage says: We went to the lake by car.' },
      { type: 'mc', prompt: 'Who took photos of the ducks?', options: ['The mother', 'The father', 'The sister'], answer: 2, explanation: 'The passage says: My sister took photos of the ducks.' },
      { type: 'mc', prompt: 'What did they do in the afternoon?', options: ['Played football', 'Swam', 'Slept'], answer: 1, explanation: 'The passage says: In the afternoon we swam in the water.' },
      { type: 'tf', prompt: 'The weather was cold and rainy.', answer: false, explanation: 'The weather was sunny and warm.' },
      { type: 'tf', prompt: 'They came home at six o\u2019clock.', answer: true, explanation: 'The passage says: We came home at six o\u2019clock.' },
      { type: 'fill', prompt: 'My mother made ___ and salad.', answer: 'sandwiches', explanation: 'The passage says: My mother made sandwiches and salad.' },
      { type: 'fill', prompt: 'We found a nice place under a ___.', answer: 'tree', explanation: 'The passage says: We found a nice place under a tree.' },
      { type: 'match', prompt: 'Match the person to what they took or made.', left: ['mother', 'father', 'sister', 'we'], right: ['made sandwiches and salad', 'took a camera', 'swam in the afternoon', 'took a ball and a blanket'], pairs: [0, 3, 1, 2], explanation: 'mother - sandwiches; father - ball and blanket; sister - camera; we - swam.' },
      { type: 'short', prompt: 'What was the weather like?', answer: 'sunny and warm', accepted: ['sunny and warm', 'sunny', 'warm'], explanation: 'The passage says: The weather was sunny and warm.' },
      { type: 'short', prompt: 'What was the water like?', answer: 'cold but good', accepted: ['cold but good', 'cold'], explanation: 'The passage says: The water was cold but good.' },
    ],
  },
  {
    slug: 'a1-18-my-bike',
    title: 'My Bike',
    passage: `I have a new bicycle. It is a present from my uncle.
The bicycle is red and black. It has a small bell and a basket.
I ride my bike to school every day. The road is not long.
It takes ten minutes. At the weekend I ride in the park with my friends.
We stop at the fountain and drink water.
My father taught me to ride when I was six.
First I fell many times, but I did not cry.
Now I ride very well. My bike is my favourite thing.`,
    vocab: [
      ['bicycle', 'velosiped', 'a machine with two wheels for riding', 'I have a new bicycle.'],
      ['bell', 'qo\u2019ng\u2019iroq', 'a small thing that makes a ringing sound', 'It has a small bell and a basket.'],
      ['basket', 'savat', 'an open container for carrying things', 'It has a small bell and a basket.'],
      ['present', 'sovg\u2018a', 'a thing you give to somebody', 'It is a present from my uncle.'],
      ['road', 'yo\u2018l', 'a long way for cars and bikes', 'The road is not long.'],
      ['fountain', 'favvora', 'water that jumps up in a pretty way', 'We stop at the fountain.'],
    ],
    questions: [
      { type: 'mc', prompt: 'Who gave the bike to the writer?', options: ['His father', 'His uncle', 'His friend'], answer: 1, explanation: 'The passage says: It is a present from my uncle.' },
      { type: 'mc', prompt: 'How long does the ride to school take?', options: ['Five minutes', 'Ten minutes', 'Twenty minutes'], answer: 1, explanation: 'The passage says: It takes ten minutes.' },
      { type: 'mc', prompt: 'When did the writer learn to ride?', options: ['At four', 'At six', 'At eight'], answer: 1, explanation: 'The passage says: when I was six.' },
      { type: 'tf', prompt: 'The bicycle is blue and black.', answer: false, explanation: 'The bicycle is red and black.' },
      { type: 'tf', prompt: 'The writer fell many times at first.', answer: true, explanation: 'The passage says: First I fell many times.' },
      { type: 'fill', prompt: 'It has a small bell and a ___.', answer: 'basket', explanation: 'The passage says: a small bell and a basket.' },
      { type: 'fill', prompt: 'At the weekend I ride in the ___ with my friends.', answer: 'park', explanation: 'The passage says: I ride in the park with my friends.' },
      { type: 'match', prompt: 'Match the word to what the passage says.', left: ['bell', 'basket', 'father', 'friends'], right: ['taught the writer to ride', 'makes a sound', 'ride together in the park', 'things go inside it'], pairs: [1, 3, 0, 2], explanation: 'bell - sound; basket - things inside; father - taught; friends - ride together.' },
      { type: 'short', prompt: 'What colour is the bicycle?', answer: 'red and black', accepted: ['red and black', 'red'], explanation: 'The passage says: The bicycle is red and black.' },
      { type: 'short', prompt: 'What is the writer\u2019s favourite thing?', answer: 'my bike', accepted: ['my bike', 'bike', 'my bicycle', 'bicycle'], explanation: 'The passage says: My bike is my favourite thing.' },
    ],
  },
  {
    slug: 'a1-19-colours-i-like',
    title: 'Colours I Like',
    passage: `I like many colours. My favourite colour is green.
Green is the colour of grass and leaves. It is a calm colour.
When I see green fields, I feel happy and quiet.
I also like yellow. Yellow is the colour of the sun. It is warm and bright.
My room is yellow, and my school bag is yellow too.
My sister likes red, but I do not. Red is too loud for me.
Blue is the colour of the sky. I wear my blue jacket when it rains.
Colours make our world beautiful.`,
    vocab: [
      ['colour', 'rang', 'red, blue, green and others', 'I like many colours.'],
      ['grass', 'o\u2018t', 'green plants in a field', 'Green is the colour of grass.'],
      ['calm', 'tinch', 'quiet and relaxed', 'It is a calm colour.'],
      ['bright', 'yorqin', 'full of light', 'It is warm and bright.'],
      ['loud', 'juda yorqin', 'strong and easy to notice', 'Red is too loud for me.'],
      ['jacket', 'kurtka', 'a short coat', 'I wear my blue jacket when it rains.'],
    ],
    questions: [
      { type: 'mc', prompt: 'What is the writer\u2019s favourite colour?', options: ['Red', 'Yellow', 'Green'], answer: 2, explanation: 'The passage says: My favourite colour is green.' },
      { type: 'mc', prompt: 'What colour is the writer\u2019s room?', options: ['Green', 'Yellow', 'Blue'], answer: 1, explanation: 'The passage says: My room is yellow.' },
      { type: 'mc', prompt: 'What is blue the colour of?', options: ['The sun', 'The grass', 'The sky'], answer: 2, explanation: 'The passage says: Blue is the colour of the sky.' },
      { type: 'tf', prompt: 'The writer likes red.', answer: false, explanation: 'My sister likes red, but I do not.' },
      { type: 'tf', prompt: 'The writer wears a blue jacket when it rains.', answer: true, explanation: 'The passage says: I wear my blue jacket when it rains.' },
      { type: 'fill', prompt: 'Green is the colour of grass and ___.', answer: 'leaves', explanation: 'The passage says: the colour of grass and leaves.' },
      { type: 'fill', prompt: 'I wear my blue ___ when it rains.', answer: 'jacket', explanation: 'The passage says: I wear my blue jacket.' },
      { type: 'match', prompt: 'Match the colour to the thing.', left: ['green', 'yellow', 'blue', 'red'], right: ['the colour of the sky', 'the colour the sister likes', 'the colour of the sun', 'the colour of grass and leaves'], pairs: [3, 2, 0, 1], explanation: 'green - grass; yellow - sun; blue - sky; red - sister\u2019s colour.' },
      { type: 'short', prompt: 'How does the writer feel in green fields?', answer: 'happy and quiet', accepted: ['happy and quiet', 'happy', 'quiet'], explanation: 'The passage says: I feel happy and quiet.' },
      { type: 'short', prompt: 'Whose favourite colour is red?', answer: 'sister', accepted: ['sister', 'my sister', 'his sister', 'the sister', "my sister's", "his sister's"], explanation: 'The passage says: My sister likes red.' },
    ],
  },
  {
    slug: 'a1-20-help-at-home',
    title: 'Help at Home',
    passage: `In our house everybody helps.
My father takes out the rubbish in the morning. My mother cooks and washes the clothes.
I have my own jobs too. I make my bed every day.
I feed our dog every morning and evening. His name is Rex.
On Saturdays I clean my room and vacuum the floor.
My sister washes the dishes after dinner. Sometimes she forgets, and then I help her.
At the end of the week, my parents give us pocket money for our work.
Helping at home is not difficult, and our house is always clean and happy.`,
    vocab: [
      ['everybody', 'hamma', 'all the people', 'In our house everybody helps.'],
      ['rubbish', 'axlat', 'things you throw away', 'My father takes out the rubbish.'],
      ['feed', 'boqmoq', 'to give food to an animal or person', 'I feed our dog in the morning.'],
      ['dishes', 'idishlar', 'plates, cups, and other kitchen things', 'My sister washes the dishes.'],
      ['difficult', 'qiyin', 'not easy', 'Helping at home is not difficult.'],
      ['clean', 'toza', 'not dirty', 'Our house is always clean and happy.'],
    ],
    questions: [
      { type: 'mc', prompt: 'Who takes out the rubbish?', options: ['The father', 'The mother', 'The sister'], answer: 0, explanation: 'The passage says: My father takes out the rubbish.' },
      { type: 'mc', prompt: 'What does the writer do every day?', options: ['Cleans the yard', 'Makes the bed', 'Cooks dinner'], answer: 1, explanation: 'The passage says: I make my bed every day.' },
      { type: 'mc', prompt: 'What is the dog\u2019s name?', options: ['Rex', 'Max', 'Jack'], answer: 0, explanation: 'The passage says: His name is Rex.' },
      { type: 'tf', prompt: 'The sister washes the dishes after dinner.', answer: true, explanation: 'The passage says: My sister washes the dishes after dinner.' },
      { type: 'tf', prompt: 'The parents give toys for the children\u2019s work.', answer: false, explanation: 'They give pocket money.' },
      { type: 'fill', prompt: 'On Saturdays I clean my room and ___ the floor.', answer: 'vacuum', explanation: 'The passage says: I clean my room and vacuum the floor.' },
      { type: 'fill', prompt: 'My sister washes the ___ after dinner.', answer: 'dishes', explanation: 'The passage says: My sister washes the dishes after dinner.' },
      { type: 'match', prompt: 'Match the person to their job.', left: ['father', 'mother', 'I', 'sister'], right: ['washes the dishes', 'makes the bed and feeds the dog', 'cooks and washes the clothes', 'takes out the rubbish'], pairs: [3, 2, 1, 0], explanation: 'father - rubbish; mother - cooks; I - bed and dog; sister - dishes.' },
      { type: 'short', prompt: 'When does the writer feed the dog?', answer: 'in the morning and in the evening', accepted: ['in the morning and in the evening', 'morning and evening', 'in the morning and evening', 'twice a day'], explanation: 'The passage says: I feed our dog in the morning and in the evening.' },
      { type: 'short', prompt: 'What do the parents give at the end of the week?', answer: 'pocket money', accepted: ['pocket money', 'money'], explanation: 'The passage says: my parents give us pocket money.' },
    ],
  },
];
