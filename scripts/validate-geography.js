'use strict';
/* Validate one or more Geography data files (or all of them) with the shared builder. */
const path = require('path');
const Lesson = require('../src/core/lesson');
const Kit = require('../src/core/lessons/geo-kit');

const files = process.argv.slice(2);
const names = ['p1-hazards', 'p1-living', 'p1-landscapes', 'p2-urban', 'p2-economic', 'p2-resources', 'p3-skills'];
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
  names.forEach(function (n) { parts = parts.concat(require('../src/core/lessons/geo-data-' + n)); });
}
const raw = Kit.buildLessons(parts);
let bad = 0;
const ids = new Set();
const codes = {};
const diffs = {};
const papers = {};
let caseStudies = 0, skillsLessons = 0, rich = 0;
const ALLOWED = Kit.ALLOWED_CODES;
const expected = ALLOWED.slice();

raw.forEach(function (l) {
  if (ids.has(l.id)) { console.error('duplicate id', l.id); bad++; }
  ids.add(l.id);
  (l.specCodes || []).forEach(function (c) { codes[c] = (codes[c] || 0) + 1; });
  diffs[l.difficulty] = (diffs[l.difficulty] || 0) + 1;
  papers[l.paper] = (papers[l.paper] || 0) + 1;
  if (l.caseStudy) caseStudies++;
  if (l.skills) skillsLessons++;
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
    const allPrompts = qs.map(function (q) { return q.prompt; }).join(' ');
    ['describe', 'explain', 'evaluate'].forEach(function (w) { if (!new RegExp('\\b' + w + '\\b', 'i').test(allPrompts)) throw new Error('missing command word: ' + w); });
    if (!/^Paper [123] · /.test(clean.title)) throw new Error('title must start with the paper marker');
    if (clean.caseStudy) {
      if (!clean.caseStudyName || !clean.caseStudyLabel) throw new Error('case study needs a clear name and label');
      if (!/location/i.test(clean.steps[0].teach) || !/caus/i.test(clean.steps[0].teach) || !/effect/i.test(clean.steps[0].teach) || !/response|management|action|strategy|strateg/i.test(clean.steps[0].teach)) throw new Error('case study teach needs location, causes, effects and responses/management');
    }
    if (l.specPoint.indexOf('AQA 8035 ') !== 0) throw new Error('specPoint must start AQA 8035');
  } catch (e) {
    bad++;
    console.error('FAIL', l.id, e.message);
  }
});
const missing = expected.filter(function (c) { return !codes[c]; });
const extra = Object.keys(codes).filter(function (c) { return !ALLOWED.includes(c); });
console.log('Specs:', parts.length, 'Built:', raw.length, 'Clean failures:', bad);
console.log('Spec codes covered:', Object.keys(codes).length + '/' + expected.length, missing.length ? 'MISSING: ' + missing.join(', ') : 'all covered', extra.length ? 'EXTRA: ' + extra.join(', ') : '');
console.log('Papers:', JSON.stringify(papers), 'Difficulty:', JSON.stringify(diffs), 'Case studies:', caseStudies, 'Skills lessons:', skillsLessons, 'Rich lessons:', rich);
const full = files.length === 0;
if (full) {
  if (bad || missing.length || extra.length || raw.length < 100) {
    if (raw.length < 100) console.error('NEED AT LEAST 100 LESSONS, got ' + raw.length);
    if (missing.length) console.error('MISSING SPEC CODES: ' + missing.join(', '));
    process.exit(1);
  }
} else if (bad || extra.length) process.exit(1);
