// Fictional data for the public guest demo. No real users, no DB.
export const demoStudent = {
  name: 'Sara Karimova',
  group: 'Intermediate B1',
  level: 'B1',
  points: 1240,
  rank: 3,
  streak: 7,
  attendance: 96,
};

export const demoLessons = [
  { id: 1, title: 'Speaking Practice: Travel', date: '2026-04-06', time: '17:00', status: 'upcoming', topic: 'Conversation' },
  { id: 2, title: 'Grammar: Present Perfect', date: '2026-04-04', time: '17:00', status: 'completed', topic: 'Grammar' },
  { id: 3, title: 'Vocabulary: Work & Careers', date: '2026-04-02', time: '17:00', status: 'completed', topic: 'Vocabulary' },
  { id: 4, title: 'Listening: Daily routines', date: '2026-03-31', time: '17:00', status: 'completed', topic: 'Listening' },
];

export const demoHomework = [
  { id: 1, title: 'Workbook p. 42-43', due: '2026-04-07', status: 'pending', subject: 'Grammar' },
  { id: 2, title: 'Write a short paragraph about your city', due: '2026-04-05', status: 'submitted', subject: 'Writing' },
  { id: 3, title: 'Learn 10 new words', due: '2026-04-03', status: 'checked', subject: 'Vocabulary', score: '9/10' },
];

export const demoVocab = [
  { word: 'achieve', meaning: 'to succeed in doing something', example: 'She worked hard to achieve her goal.', mastered: true },
  { word: 'confident', meaning: 'feeling sure about your abilities', example: 'He feels confident when speaking English.', mastered: true },
  { word: 'improve', meaning: 'to become better', example: 'Practice helps you improve.', mastered: false },
  { word: 'challenge', meaning: 'something that is difficult but worthwhile', example: 'Learning a new language is a challenge.', mastered: false },
  { word: 'progress', meaning: 'forward movement toward a goal', example: 'Her progress this month was great.', mastered: true },
];

export const demoDict = [
  { word: 'curious', pos: 'adjective', meaning: 'wanting to know or learn something', example: 'Students are curious about new words.' },
  { word: 'effort', pos: 'noun', meaning: 'physical or mental energy used to do something', example: 'Success takes effort.' },
  { word: 'practice', pos: 'verb', meaning: 'to do something repeatedly to improve', example: 'Practice speaking every day.' },
  { word: 'confident', pos: 'adjective', meaning: 'feeling sure about your abilities', example: 'She felt confident during the speaking test.' },
  { word: 'achieve', pos: 'verb', meaning: 'to succeed in doing something', example: 'He worked hard to achieve his goal.' },
  { word: 'progress', pos: 'noun', meaning: 'forward movement toward a goal', example: 'Her progress this month was great.' },
];

export const demoGames = [
  { name: 'Word Match', desc: 'Match words with their meanings', tag: 'Vocabulary', color: 'bg-emerald-500/10 text-emerald-700' },
  { name: 'Grammar Sprint', desc: 'Choose the correct sentence', tag: 'Grammar', color: 'bg-sky-500/10 text-sky-700' },
  { name: 'Spelling Bee', desc: 'Spell words before time runs out', tag: 'Spelling', color: 'bg-amber-500/10 text-amber-700' },
  { name: 'Sentence Builder', desc: 'Put words in the right order', tag: 'Grammar', color: 'bg-violet-500/10 text-violet-700' },
];

export const demoTests = [
  { title: 'Unit 5 Grammar Test', questions: 20, duration: '15 min', status: 'available' },
  { title: 'Vocabulary Quiz: Travel', questions: 10, duration: '8 min', status: 'completed', score: '90%' },
  { title: 'Listening Check', questions: 12, duration: '10 min', status: 'available' },
];

export const demoProgress = {
  weekly: [40, 65, 55, 80, 72, 90, 78],
  skills: [
    { label: 'Speaking', value: 72 },
    { label: 'Listening', value: 81 },
    { label: 'Reading', value: 76 },
    { label: 'Writing', value: 68 },
  ],
  months: [
    { month: 'Jan', points: 420 }, { month: 'Feb', points: 560 }, { month: 'Mar', points: 680 }, { month: 'Apr', points: 320 },
  ],
};

export const demoAchievements = [
  { title: 'First Steps', desc: 'Completed your first lesson', icon: '🌟', earned: true },
  { title: '7-Day Streak', desc: 'Studied 7 days in a row', icon: '🔥', earned: true },
  { title: 'Word Master', desc: 'Learned 50 new words', icon: '📚', earned: true },
  { title: 'Homework Hero', desc: 'Submitted 10 homeworks on time', icon: '✅', earned: false },
  { title: 'Top Performer', desc: 'Reached top 3 in ranking', icon: '🏆', earned: true },
  { title: 'Perfect Score', desc: 'Scored 100% on a test', icon: '💯', earned: false },
];

export const demoRanking = [
  { rank: 1, name: 'Aziza R.', points: 1520, group: 'B1', me: false },
  { rank: 2, name: 'Javohir T.', points: 1380, group: 'B1', me: false },
  { rank: 3, name: 'Sara K. (You)', points: 1240, group: 'B1', me: true },
  { rank: 4, name: 'Malika S.', points: 1175, group: 'B1', me: false },
  { rank: 5, name: 'Timur A.', points: 1090, group: 'B1', me: false },
];

export const demoPets = [
  { name: 'Mochi', type: 'Cat', level: 3, mood: 'Happy', emoji: '🐱', unlocked: true },
  { name: 'Biscuit', type: 'Dog', level: 2, mood: 'Playful', emoji: '🐶', unlocked: true },
  { name: 'Luna', type: 'Owl', level: 1, mood: 'Curious', emoji: '🦉', unlocked: true },
  { name: 'Pip', type: 'Fox', level: 0, mood: 'Locked', emoji: '🦊', unlocked: false },
];
