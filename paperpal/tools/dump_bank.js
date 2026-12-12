// Turns the JavaScript question bank into question_bank.json for the Python app.
// Word subjects are copied as they are. Maths questions are made by number
// generators, so we make a big pool of them for every grade and level.
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../src/logic.js'), 'utf8');
const ctx = {};
new Function('ctx', src + '\nctx.BANK=BANK;ctx.mathMcq=mathMcq;ctx.mathFib=mathFib;ctx.mathShort=mathShort;ctx.makeRng=makeRng;ctx.SUBJECT_COLORS=SUBJECT_COLORS;')(ctx);
const POOL = 30, out = { colors: ctx.SUBJECT_COLORS, subjects: {} };
for (const [subject, topics] of Object.entries(ctx.BANK)) {
  out.subjects[subject] = {};
  for (const [topic, t] of Object.entries(topics)) {
    if (!t.gen) {
      out.subjects[subject][topic] = {
        grades: t.g,
        mcq: t.mcq.map(([q, a, w, lv]) => ({ q, answer: a, wrong: w, level: lv })),
        fib: t.fib.map(([q, a, lv]) => ({ q, answer: a, level: lv })),
        short: t.short.map(([q, a, lv]) => ({ q, answer: a, level: lv }))
      };
      continue;
    }
    const pool = {};
    for (let g = t.g[0]; g <= t.g[1]; g++) {
      pool[g] = {};
      for (let lv = 1; lv <= 3; lv++) {
        const ml = t.gen === 'Fractions' ? Math.max(1, Math.min(lv, g - 3)) : lv;
        const rng = ctx.makeRng(g * 1000 + lv * 77 + topic.length);
        const set = { mcq: [], fib: [], short: [] };
        const fill = (key, make, shape) => {
          const seen = new Set();
          for (let i = 0; i < POOL * 6 && set[key].length < POOL; i++) {
            const r = make();
            if (seen.has(r[0])) continue;
            seen.add(r[0]); set[key].push(shape(r));
          }
        };
        fill('mcq', () => ctx.mathMcq(t.gen, ml, rng, g), r => ({ q: r[0], answer: String(r[1]), wrong: r[2].map(String) }));
        fill('fib', () => ctx.mathFib(t.gen, ml, rng, g), r => ({ q: r[0], answer: String(r[1]) }));
        fill('short', () => ctx.mathShort(t.gen, ml, rng, g), r => ({ q: r[0], answer: String(r[1]) }));
        pool[g][lv] = set;
      }
    }
    out.subjects[subject][topic] = { grades: t.g, maths_pool: pool };
  }
}
fs.writeFileSync(process.argv[2], JSON.stringify(out));
console.log('wrote', process.argv[2]);
