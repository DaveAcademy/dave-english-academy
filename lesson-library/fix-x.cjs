// fix-x.cjs — repair vocab entries where "x": "en", "uz" } was written without array brackets.
const fs = require('fs');
const DIR = 'C:/Users/miste/dave-english-academy-github/lesson-library/data';
const from = Number(process.argv[2] || 101);
const to = Number(process.argv[3] || 200);
let fixed = 0;
const re = /"x": "((?:[^"\\]|\\.)*)", "((?:[^"\\]|\\.)*)"\s*\}/g;
for (let n = from; n <= to; n++) {
  const f = `${DIR}/lesson${n}.json`;
  if (!fs.existsSync(f)) continue;
  const t = fs.readFileSync(f, 'utf8');
  const t2 = t.replace(re, '"x": ["$1", "$2"]}');
  if (t2 !== t) {
    fs.writeFileSync(f, t2);
    fixed++;
    console.log(`fixed lesson${n}.json`);
  }
}
console.log(`done: ${fixed} files fixed`);
