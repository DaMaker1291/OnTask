'use strict';
/* Validate one or more FSMQ data files (or all of them) with the shared builder. */
const path = require('path');
const Lesson = require('../src/core/lesson');
const Kit = require('../src/core/lessons/fsmq-kit');

const files = process.argv.slice(2);
let parts = [];
if (files.length) {
  files.forEach(function (f) {
    const p = path.resolve(f);
    delete require.cache[p];
    const part = require(p);
    if (!Array.isArray(part)) throw new Error(f + ' must export an array of lesson specs');
    parts = parts.concat(part);
  });
} else {
  ['algebra-a', 'algebra-b', 'enumeration', 'coordinate', 'trig', 'calculus', 'nm-el'].forEach(function (n) {
    parts = parts.concat(require('../src/core/lessons/fsmq-data-' + n));
  });
}
const raw = Kit.buildLessons(parts);
let bad = 0;
const ids = new Set();
raw.forEach(function (l) {
  if (ids.has(l.id)) { console.error('duplicate id', l.id); bad++; }
  ids.add(l.id);
  try {
    const clean = Lesson.cleanLesson(l, { source: 'builtin' });
    if (clean.steps.length !== 19 || clean.finalCheck == null) throw new Error('not 19 steps plus final');
    const qs = clean.steps.map(function (s) { return s.question; }).concat([clean.finalCheck]);
    if (qs.length !== 20) throw new Error('not 20 questions');
    qs.forEach(function (q, i) {
      const shown = Lesson.displayAnswer(q);
      const mark = Lesson.markAnswer(q, shown);
      if (!mark.correct) throw new Error('q' + (i + 1) + ' does not mark its own answer: ' + q.prompt + ' -> ' + shown);
    });
  } catch (e) {
    bad++;
    console.error('FAIL', l.id, e.message);
  }
});
const codes = {};
raw.forEach(function (l) { codes[l.specPoint] = (codes[l.specPoint] || 0) + 1; });
console.log('Specs:', parts.length, 'Built:', raw.length, 'Clean failures:', bad);
console.log('Spec codes covered:', Object.keys(codes).sort().join(', '));
console.log('Difficulty:', raw.reduce(function (a, l) { a[l.difficulty] = (a[l.difficulty] || 0) + 1; return a; }, {}));
if (bad) process.exit(1);
