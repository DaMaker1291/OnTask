'use strict';
/* Validate the Edexcel IGCSE Mathematics A (4MA1) Higher course (Round 11). */
const Lesson = require('../src/core/lesson');
const raw = require('../src/core/lessons/maths4ma1-course');

let bad = 0;
const ids = new Set();
const reflected = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9', '1.10', '1.11',
  '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7', '2.8',
  '3.1', '3.2', '3.3', '3.4',
  '4.1', '4.2', '4.3', '4.4', '4.5', '4.6', '4.7', '4.8', '4.9', '4.10', '4.11',
  '5.1', '5.2', '6.1', '6.2', '6.3'];
const seenRefs = {};
const sections = {};
let rich = 0, higherOnly = 0, withFaded = 0, withNotation = 0;

raw.forEach(function (l) {
  if (ids.has(l.id)) { console.error('duplicate id', l.id); bad++; }
  ids.add(l.id);
  sections[l.section] = (sections[l.section] || 0) + 1;
  if (l.rich) rich++;
  if (l.higherOnly) higherOnly++;
  try {
    const clean = Lesson.cleanLesson(l, { source: 'builtin' });
    if (!clean.mathsCourse || clean.mathsTier !== 'Higher') throw new Error('missing maths course metadata');
    if (clean.level !== 'GCSE' || clean.levelLabel !== 'IGCSE Higher') throw new Error('wrong level metadata');
    if (!clean.examBoard || !clean.qualification || !clean.papersLabel) throw new Error('missing exam metadata');
    if (!/^\d+\.\d+$/.test(clean.specPoint)) throw new Error('bad spec ref: ' + clean.specPoint);
    if (!['Foundation', 'Core', 'Stretch'].includes(clean.difficulty)) throw new Error('bad difficulty: ' + clean.difficulty);
    if (!clean.section || !clean.sectionTitle || clean.unit !== clean.section) throw new Error('bad section metadata');
    if (clean.steps.length !== 19 || !clean.finalCheck) throw new Error('not 19 steps plus final check');
    const qs = clean.steps.map(function (s) { return s.question; }).concat([clean.finalCheck]);
    if (qs.length !== 20) throw new Error('not 20 questions');
    const types = new Set(qs.map(function (q) { return q.type; }));
    ['typed', 'choice', 'numeric', 'written'].forEach(function (t) { if (!types.has(t)) throw new Error('missing question type ' + t); });
    qs.forEach(function (q, i) {
      const shown = Lesson.displayAnswer(q);
      const mark = Lesson.markAnswer(q, shown);
      if (!mark.correct) throw new Error('q' + (i + 1) + ' does not mark its own answer: ' + q.prompt + ' -> ' + shown);
    });
    if (clean.rich) {
      if (!/^maths-/.test(l.misconception || '')) throw new Error('rich lesson needs a maths misconception id');
      if (!Array.isArray(clean.teachBack) || clean.teachBack.length < 3) throw new Error('rich lesson needs 3+ teachBack points');
      const st = clean.steps[0];
      if (!st.styles || !st.styles.analogy || !st.styles.formal || !st.styles.visual) throw new Error('rich lesson needs styles (analogy/formal/picture)');
      if (!st.faded || !st.faded.answer) throw new Error('rich lesson needs a faded example');
      withFaded++;
    }
    const text = JSON.stringify(clean);
    if (/\\frac|\\vec|\\colvec|\\sqrt|x\^2|\^/.test(text)) withNotation++;
    seenRefs[clean.specPoint] = (seenRefs[clean.specPoint] || 0) + 1;
  } catch (e) {
    bad++;
    console.error('FAIL', l.id, e.message);
  }
});

const missing = reflected.filter(function (r) { return !seenRefs[r]; });
const extra = Object.keys(seenRefs).filter(function (r) { return !reflected.includes(r); });
if (missing.length) { console.error('Missing spec refs:', missing.join(', ')); bad++; }
if (extra.length) { console.error('Unexpected spec refs:', extra.join(', ')); bad++; }
['2.5', '3.2', '3.4', '5.1'].forEach(function (ref) {
  const allHigher = raw.filter(function (l) { return l.specPoint === ref; }).every(function (l) { return l.higherOnly === true; });
  if (!allHigher) { console.error('Higher-only section not marked: ' + ref); bad++; }
});

const PP = require('../src/core/past-papers');
let cov = { total: 0, realLessons: 0, originalOnlyLessons: 0 };
try { cov = PP.coverage(raw.map(function (l) { return Lesson.cleanLesson(l, { source: 'builtin' }); })); } catch (e) { console.error('coverage check failed:', e.message); bad++; }

console.log('Lessons:', raw.length, 'Rich:', rich, 'Higher tier only:', higherOnly, 'Clean failures:', bad);
console.log('Sections:', JSON.stringify(sections));
console.log('Spec refs covered:', Object.keys(seenRefs).length, '/', reflected.length);
console.log('Difficulty:', raw.reduce(function (a, l) { a[l.difficulty] = (a[l.difficulty] || 0) + 1; return a; }, {}));
console.log('Rich lessons with styled/faded content:', withFaded, 'Lessons containing maths notation:', withNotation);
console.log('Real past-paper matches: ' + cov.realLessons + ' / ' + cov.total + ' lessons (' + cov.originalOnlyLessons + ' use clearly labelled original exam-style)');
if (bad) process.exit(1);
