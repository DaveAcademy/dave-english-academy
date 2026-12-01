// check-json.cjs — validate per-lesson data files (range from argv), flag broken "x" fields.
const fs = require('fs');
const DIR = 'C:/Users/miste/dave-english-academy-github/lesson-library/data';
const from = Number(process.argv[2] || 101);
const to = Number(process.argv[3] || 200);
let bad = [];
for (let n = from; n <= to; n++) {
  const f = `${DIR}/lesson${n}.json`;
  try {
    const d = JSON.parse(fs.readFileSync(f, 'utf8'));
    const l = d.lessons[0];
    if (l.n !== n) bad.push(`${n}:num(${l.n})`);
    const v = l.vocab.filter(x => !Array.isArray(x.x) || x.x.length !== 2);
    if (v.length) bad.push(`${n}:vocab(${v.map(x => x.w).join(',')})`);
    if (!Array.isArray(l.goals) || l.goals.length < 3) bad.push(n + ':goals');
    if (!Array.isArray(l.quiz) || l.quiz.length < 3) bad.push(n + ':quiz');
  } catch (e) {
    const m = e.message.match(/position (\d+)/);
    if (m) {
      const t = fs.readFileSync(f, 'utf8');
      const line = t.slice(0, Number(m[1])).split('\n').length;
      bad.push(`${n}:JSON line ${line}: ${t.split('\n')[line - 1].trim().slice(0, 90)}`);
    } else bad.push(`${n}:${e.message.slice(0, 60)}`);
  }
}
console.log(bad.length ? bad.join('\n') : `ALL LESSONS ${from}-${to} VALID`);
