'use strict';
/* Validate one or more Biology data files (or all of them) with the shared builder. */
const path = require('path');
const Lesson = require('../src/core/lesson');
const Kit = require('../src/core/lessons/bio-kit');

const files = process.argv.slice(2);
const names = ['s1', 'cells', 'nutrition', 'resp-gas-transport', 'human-transport', 'reproduction', 'inheritance', 'ecology', 'resources'];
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
  names.forEach(function (n) { parts = parts.concat(require('../src/core/lessons/bio-data-' + n)); });
}
const raw = Kit.buildLessons(parts);
let bad = 0;
const ids = new Set();
const codes = {};
const diffs = {};
let triple = 0, practical = 0, rich = 0;
const practicalCodes = ['2.9', '2.12', '2.14B', '2.17', '2.23', '2.33B', '2.39', '2.45B', '2.50', '2.58B', '3.5', '4.2', '4.4B', '5.6'];
const expected = [];
['1.1', '1.2', '1.3', '1.4'].forEach(function (c) { expected.push(c); });
for (let n = 1; n <= 69; n++) expected.push('2.' + n + ([5, 6, 14, 33, 40, 41, 42, 43, 44, 45, 55, 56, 57, 58, 63, 64].includes(n) ? 'B' : ''));
for (let n = 1; n <= 39; n++) expected.push('3.' + n + ([10, 16, 17, 18, 21, 35, 36, 37].includes(n) ? 'B' : ''));
for (let n = 1; n <= 18; n++) expected.push('4.' + n + ([3, 4, 11, 18].includes(n) ? 'B' : ''));
for (let n = 1; n <= 14; n++) expected.push('5.' + n + (n === 9 ? 'B' : ''));
[17, 18, 19].forEach(function (n) { expected.push('5.' + n + 'B'); });

raw.forEach(function (l) {
  if (ids.has(l.id)) { console.error('duplicate id', l.id); bad++; }
  ids.add(l.id);
  (l.specCodes || []).forEach(function (c) { codes[c] = (codes[c] || 0) + 1; });
  diffs[l.difficulty] = (diffs[l.difficulty] || 0) + 1;
  if (l.triple) triple++;
  if (l.practical) practical++;
  if (l.rich) rich++;
  try {
    const clean = Lesson.cleanLesson(l, { source: 'builtin' });
    if (clean.steps.length !== 19 || clean.finalCheck == null) throw new Error('not 19 steps plus final');
    const qs = clean.steps.map(function (s) { return s.question; }).concat([clean.finalCheck]);
    if (qs.length !== 20) throw new Error('not 20 questions');
    const types = new Set(qs.map(function (q) { return q.type; }));
    ['typed', 'choice', 'numeric', 'written'].forEach(function (t) { if (!types.has(t)) throw new Error('missing question type ' + t); });
    qs.forEach(function (q, i) {
      if (q.type === 'numeric' && !(q.unit && String(q.unit).trim())) throw new Error('numeric q' + (i + 1) + ' has no unit');
      const shown = Lesson.displayAnswer(q);
      const mark = Lesson.markAnswer(q, shown);
      if (!mark.correct) throw new Error('q' + (i + 1) + ' does not mark its own answer: ' + q.prompt + ' -> ' + shown);
    });
    qs.slice(-3).forEach(function (q) { if (!q.hard) throw new Error('last 3 questions must be hard'); });
  } catch (e) {
    bad++;
    console.error('FAIL', l.id, e.message);
  }
});
const missing = expected.filter(function (c) { return !codes[c]; });
const extra = Object.keys(codes).filter(function (c) { return !expected.includes(c); });
const practicalLessons = raw.filter(function (l) { return l.practical; });
console.log('Specs:', parts.length, 'Built:', raw.length, 'Clean failures:', bad);
console.log('Spec codes covered:', Object.keys(codes).length + '/' + expected.length, missing.length ? 'MISSING: ' + missing.join(', ') : 'all covered', extra.length ? 'EXTRA: ' + extra.join(', ') : '');
console.log('Difficulty:', JSON.stringify(diffs), 'Triple (B) lessons:', triple, 'Core practical lessons:', practical, 'Rich lessons:', rich);
console.log('Practical codes:', practicalLessons.map(function (l) { return l.specCodes.join('+'); }).join(', '));
console.log('Practical codes expected:', practicalCodes.join(', '));
const full = files.length === 0;
if (full) {
  const missingPracticals = practicalCodes.filter(function (c) { return !practicalLessons.some(function (l) { return l.specCodes.indexOf(c) >= 0; }); });
  if (missingPracticals.length) console.error('MISSING CORE PRACTICAL LESSONS: ' + missingPracticals.join(', '));
  if (bad || missing.length || extra.length || practicalLessons.length !== practicalCodes.length || missingPracticals.length) process.exit(1);
} else if (bad || extra.length || practicalLessons.some(function (l) { return !practicalCodes.some(function (c) { return l.specCodes.indexOf(c) >= 0; }); })) {
  process.exit(1);
}
