'use strict';
/* Validate one or more English data files (or all of them) with the shared builder. */
const path = require('path');
const Lesson = require('../src/core/lesson');
const Kit = require('../src/core/lessons/eng-kit');

const files = process.argv.slice(2);
const names = [
  'lang-p1-reading', 'lang-p1-transactional', 'lang-p2-anthology', 'lang-p2-imaginative', 'lang-p3-exam',
  'lit-macbeth', 'lit-inspector', 'lit-klara', 'lit-poetry', 'lit-exam'
];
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
  names.forEach(function (n) { parts = parts.concat(require('../src/core/lessons/eng-data-' + n)); });
}
const raw = Kit.buildLessons(parts);
let bad = 0;
const ids = new Set();
const refs = {};
const diffs = {};
const papers = {};
const subjects = {};
const types = {};
let rich = 0, quoteQuestions = 0, writtenQuestions = 0, modelLessons = 0;
const ALLOWED = Kit.ALLOWED_REFS;
const expected = ALLOWED.slice();

raw.forEach(function (l) {
  if (ids.has(l.id)) { console.error('duplicate id', l.id); bad++; }
  ids.add(l.id);
  refs[l.specPoint] = (refs[l.specPoint] || 0) + 1;
  diffs[l.difficulty] = (diffs[l.difficulty] || 0) + 1;
  papers[l.paper] = (papers[l.paper] || 0) + 1;
  subjects[l.englishSubject] = (subjects[l.englishSubject] || 0) + 1;
  if (l.rich) rich++;
  try {
    const clean = Lesson.cleanLesson(l, { source: 'builtin' });
    if (!['English Language', 'English Literature'].includes(clean.subject)) throw new Error('unexpected subject ' + clean.subject);
    if (!['english-language', 'english-literature'].includes(clean.category)) throw new Error('unexpected category ' + clean.category);
    if (!['Language', 'Literature'].includes(clean.englishSubject)) throw new Error('missing Language/Literature badge');
    if (clean.englishSubjectLabel !== clean.englishSubject) throw new Error('Language/Literature badge label mismatch');
    if (clean.subject === 'English Language' && clean.category !== 'english-language') throw new Error('Language subject/category mismatch');
    if (clean.subject === 'English Literature' && clean.category !== 'english-literature') throw new Error('Literature subject/category mismatch');
    if (!/^4E[AT]1\/\d{2}-[A-C]$/.test(clean.specPoint)) throw new Error('bad Edexcel spec reference ' + clean.specPoint);
    if (!/^Paper [123] · /.test(clean.title)) throw new Error('title must start with the paper marker');
    if (clean.paper !== Number(clean.specPoint.charAt(6))) throw new Error('paper label does not match spec reference ' + clean.specPoint);
    if (clean.paperLabel !== 'Paper ' + clean.paper) throw new Error('paperLabel mismatch');
    if (!clean.paperTitle || clean.paperTitle.length < 8) throw new Error('paperTitle missing');
    if (clean.trial !== true) throw new Error('English lesson must be marked January trial');
    if (clean.trialLabel !== 'January trial list') throw new Error('trial label mismatch');
    if (!clean.rich && clean.steps[0].teach.length < 300) throw new Error('teach too short');
    if (clean.rich && clean.steps[0].teach.length < 550) throw new Error('rich teach too short');
    if (clean.glossary.length !== 4) throw new Error('needs exactly 4 key terms');
    if (clean.steps.length !== 19 || clean.finalCheck == null) throw new Error('not 19 steps plus final');
    const qs = clean.steps.map(function (s) { return s.question; }).concat([clean.finalCheck]);
    if (qs.length !== 20) throw new Error('not 20 questions');
    const qtypes = new Set(qs.map(function (q) { return q.type; }));
    ['typed', 'choice', 'written'].forEach(function (t) { if (!qtypes.has(t)) throw new Error('missing question type ' + t); });
    qs.forEach(function (q) { types[q.type] = (types[q.type] || 0) + 1; });
    const qcount = qs.filter(function (q) { return /^quotation recognition:/i.test(q.prompt); }).length;
    if (qcount !== 4) throw new Error('needs 4 quotation recognition questions, got ' + qcount);
    quoteQuestions += qcount;
    const wqs = qs.filter(function (q) { return q.type === 'written'; });
    if (wqs.length < 2) throw new Error('needs at least 2 written key-point questions');
    writtenQuestions += wqs.length;
    wqs.forEach(function (q) {
      if (!q.keyPoints || q.keyPoints.length < 3) throw new Error('written question needs at least 3 key points');
      if (!q.model || q.model.length < 80) throw new Error('written question needs a substantial model answer');
      const shown = Lesson.displayAnswer(q);
      const marked = Lesson.markAnswer(q, shown);
      if (!marked.correct) throw new Error('written model should mark itself right: ' + String(q.prompt).slice(0, 60));
    });
    qs.forEach(function (q, i) {
      if (q.type !== 'written') {
        const shown = Lesson.displayAnswer(q);
        const mark = Lesson.markAnswer(q, shown);
        if (!mark.correct) throw new Error('q' + (i + 1) + ' does not mark its own answer: ' + q.prompt + ' -> ' + shown);
      }
      if (!q.hint) throw new Error('q' + (i + 1) + ' needs a hint');
      if (!q.why || !q.reteach) throw new Error('q' + (i + 1) + ' needs why and reteach');
    });
    qs.slice(-3).forEach(function (q) { if (!q.hard) throw new Error('last 3 questions must be hard'); });
    const allPrompts = qs.map(function (q) { return q.prompt; }).join(' ');
    ['describe', 'explain', 'analyse', 'evaluate'].forEach(function (w) { if (!new RegExp('\\b' + w, 'i').test(allPrompts)) throw new Error('missing command word: ' + w); });
    const text = [clean.steps[0].teach].concat(clean.steps.map(function (s) { return s.example; })).join(' ');
    if (!/(model paragraph|sentence starter|annotated|essay structure|paragraph structure|planning structure|answer structure|worked paragraph|model answer|model response|guided paragraph)/i.test(text)) throw new Error('needs a model paragraph, sentence starter, annotated example or answer structure');
    if (/(model paragraph|sentence starter|annotated|essay structure|worked paragraph|model answer|model response|guided paragraph)/i.test(text)) modelLessons++;
    if (clean.steps.some(function (s) { return !s.teach || !s.example; })) throw new Error('every step needs teaching and a worked example');
  } catch (e) {
    bad++;
    console.error('FAIL', l.id, e.message);
  }
});
const missing = expected.filter(function (c) { return !refs[c]; });
const extra = Object.keys(refs).filter(function (c) { return !ALLOWED.includes(c); });
console.log('Specs:', parts.length, 'Built:', raw.length, 'Clean failures:', bad);
console.log('Spec references covered:', Object.keys(refs).length + '/' + expected.length, missing.length ? 'MISSING: ' + missing.join(', ') : 'all covered', extra.length ? 'EXTRA: ' + extra.join(', ') : '');
console.log('Subjects:', JSON.stringify(subjects), 'Papers:', JSON.stringify(papers), 'Difficulty:', JSON.stringify(diffs), 'Rich lessons:', rich);
console.log('Question types:', JSON.stringify(types), 'Quotation recognition questions:', quoteQuestions, 'Written key-point questions:', writtenQuestions, 'Lessons with model/sentence-starter support:', modelLessons);
const full = files.length === 0;
if (full) {
  if (bad || missing.length || extra.length || raw.length < 100 || quoteQuestions < 400 || writtenQuestions < 200) {
    if (raw.length < 100) console.error('NEED AT LEAST 100 LESSONS, got ' + raw.length);
    if (missing.length) console.error('MISSING SPEC REFERENCES: ' + missing.join(', '));
    if (bad) console.error('CLEAN OR METADATA FAILURES: ' + bad);
    process.exit(1);
  }
} else if (bad || extra.length) process.exit(1);
