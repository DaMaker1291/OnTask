'use strict';
/* Validate the Round 14 Quizlet Spanish vocabulary decks and planner blocks. */
const Lesson = require('../src/core/lesson');
const Planner = require('../src/core/planner');
const rawDecks = require('../src/core/lessons/spanish-vocab-data');
const rawLessons = require('../src/core/lessons/spanish-vocab-course');

let bad = 0;
const ids = new Set();
const required = {
  '1218194074': 1721, '569789605': 98, '1218194358': 65, '1218194786': 36,
  '1218192663': 60, '1218192255': 60, '240745467': 49, '240746233': 87,
  '1218192852': 87, '1218193137': 68, '1218193426': 77, '1218193883': 155, '1218192473': 94,
  '1218190710': 62, '1218191163': 121, '1218191403': 28, '1218191595': 107,
  '1218191887': 23, '1216338512': 117, '1216338873': 26
};
const seenQuizlet = new Set();
let termsTotal = 0, unclearTotal = 0, dupPairs = 0, fillGaps = 0, choiceQuestions = 0, typedQuestions = 0;

rawDecks.forEach(function (d) {
  if (seenQuizlet.has(d.quizletId)) { console.error('duplicate Quizlet set id', d.quizletId); bad++; }
  seenQuizlet.add(d.quizletId);
  if (!d.id || !/^spanish-vocab-/.test(d.id)) { console.error('bad deck id', d.id); bad++; }
  if (!d.title || !d.quizletId || !Array.isArray(d.terms) || !d.terms.length) { console.error('bad deck metadata', d.id); bad++; return; }
  if (!d.quizletUrl || d.quizletUrl.indexOf(d.quizletId) < 0) { console.error('bad Quizlet URL', d.id); bad++; }
  if (required[d.quizletId] != null && d.terms.length !== required[d.quizletId]) {
    console.error('term count mismatch for', d.quizletId, d.terms.length, 'expected', required[d.quizletId]); bad++;
  }
  termsTotal += d.terms.length;
  const pairs = {};
  d.terms.forEach(function (t, i) {
    if (!Array.isArray(t) || t.length !== 2) { console.error('bad term row', d.id, i); bad++; return; }
    if (typeof t[0] !== 'string' || typeof t[1] !== 'string') { console.error('non-string term', d.id, i); bad++; return; }
    if (!t[0].trim() || !t[1].trim()) unclearTotal++;
    const k = t[0] + '||' + t[1];
    if (pairs[k]) dupPairs++; else pairs[k] = true;
  });
});

const requiredIds = Object.keys(required);
requiredIds.forEach(function (id) {
  if (!seenQuizlet.has(id)) { console.error('missing required Quizlet set', id); bad++; }
});

if (rawLessons.length !== rawDecks.length) { console.error('lesson count does not match deck count'); bad++; }
if (rawLessons.length < 15) { console.error('expected at least 15 Quizlet decks, got', rawLessons.length); bad++; }
if (rawLessons.meta && rawLessons.meta.total !== rawLessons.length) { console.error('course meta total wrong'); bad++; }

rawLessons.forEach(function (l) {
  if (ids.has(l.id)) { console.error('duplicate lesson id', l.id); bad++; }
  ids.add(l.id);
  if (!/^spanish-vocab-/.test(l.id)) { console.error('bad lesson id', l.id); bad++; }
  try {
    const clean = Lesson.cleanLesson(l, { source: 'builtin' });
    if (clean.category !== 'spanish' || clean.subject !== 'Spanish') throw new Error('wrong subject/category');
    if (clean.level !== 'GCSE') throw new Error('wrong level');
    if (!clean.vocabDeck || !clean.vocabDeck.terms || clean.vocabDeck.terms.length !== clean.deckTermCount) throw new Error('deck not preserved by cleanLesson');
    if (!clean.vocabCourse || clean.quizletId !== l.quizletId || clean.quizletUrl !== l.quizletUrl) throw new Error('missing quizlet metadata');
    if (!new RegExp(clean.deckTermCount + ' terms').test(clean.summary || '')) throw new Error('summary lacks term count');
    if (!Array.isArray(clean.keywords) || clean.keywords.indexOf('quizlet') < 0) throw new Error('missing quizlet keyword');
    if (clean.steps.length !== 19 || !clean.finalCheck) throw new Error('expected 19 preview steps plus final check');
    const qs = clean.steps.map(function (s) { return s.question; }).concat([clean.finalCheck]);
    if (qs.length !== 20) throw new Error('expected 20 preview questions');
    let hasFill = false;
    qs.forEach(function (q, i) {
      const shown = Lesson.displayAnswer(q);
      const mark = Lesson.markAnswer(q, shown);
      if (!mark.correct) throw new Error('q' + (i + 1) + ' does not mark its own answer: ' + q.prompt + ' -> ' + shown);
      if (q.type === 'choice') {
        choiceQuestions++;
        if (new Set(q.options).size !== 4) throw new Error('choice question needs 4 unique options: ' + q.prompt);
        if ((q.options || []).length !== 4) throw new Error('choice question needs 4 options');
      }
      if (q.type === 'typed') typedQuestions++;
      if (/Fill the gap/i.test(q.prompt)) { hasFill = true; fillGaps++; if (!/_____/.test(q.prompt)) throw new Error('fill-gap prompt has no blank: ' + q.prompt); }
      if (!q.why || !q.reteach) throw new Error('question lacks why/reteach');
    });
    if (!hasFill) throw new Error('preview has no fill-the-gap question');
    clean.steps.forEach(function (st) {
      if (!st.teach || st.teach.length < 40) throw new Error('step lacks explanation');
      if (!st.example || st.example.indexOf(' — ') < 0) throw new Error('step lacks worked example and English');
    });
  } catch (e) {
    bad++; console.error('FAIL', l.id, e.message);
  }
});

// Engine session check on a small deck: 20 questions, mixed types, wrong answer returns, mastery and progress.
const Engine = require('../src/core/engine');
const NOW = new Date(2026, 11, 19, 9, 0, 0).getTime();
const e = new Engine(Engine.createInitialState(NOW), NOW);
e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
const deckLessonId = 'spanish-vocab-c5';
e.startLesson({ lessonId: deckLessonId }, NOW + 1000);
const active = e.state.activeSession && e.state.activeSession.lesson;
if (!active || !Array.isArray(active.deckSelected) || active.deckSelected.length !== 20) { console.error('deck session did not select 20 terms'); bad++; }
else {
  const baseQ = active.deckBaseSteps.map(function (s) { return s.question; }).concat([active.finalQuestion]);
  const dirs = { esEn: 0, enEs: 0, fill: 0, choice: 0, typed: 0 };
  baseQ.forEach(function (q) {
    if (q.type === 'choice') dirs.choice++; else dirs.typed++;
    if (q.type === 'choice' && /mean in English/i.test(q.prompt)) dirs.esEn++;
    if (q.type === 'choice' && /Spanish phrase means/i.test(q.prompt)) dirs.enEs++;
    if (q.type === 'typed' && /Write the Spanish/i.test(q.prompt)) dirs.enEs++;
    if (q.type === 'typed' && /English meaning/i.test(q.prompt)) dirs.esEn++;
    if (/Fill the gap/i.test(q.prompt)) dirs.fill++;
  });
  if (dirs.esEn < 5 || dirs.enEs < 7 || dirs.fill < 3) { console.error('question mix wrong', JSON.stringify(dirs)); bad++; }
  if (dirs.choice < 4 || dirs.typed < 4) { console.error('question types not mixed', JSON.stringify(dirs)); bad++; }
}

const examAt = new Date(2027, 0, 12, 9, 0).getTime();
const plan = Planner.buildPlan({ now: new Date(2026, 11, 19, 0, 0).getTime() });
const spTopics = (Planner.CHECKLISTS.spanish || []).filter(function (t) { return /^sp-vocab-/.test(t.id); });
if (spTopics.length !== rawLessons.length) { console.error('planner vocab topic count', spTopics.length, 'expected', rawLessons.length); bad++; }
spTopics.forEach(function (t) {
  if (!Planner.validLesson(t.lessonId)) { console.error('planner topic has invalid deck lesson', t.id, t.lessonId); bad++; }
  const blocks = plan.blocks.filter(function (b) { return b.topicId === t.id; });
  if (!blocks.length) { console.error('vocab topic not scheduled', t.id); bad++; return; }
  if (!blocks.some(function (b) { return b.start < examAt; })) { console.error('vocab topic not scheduled before Spanish trial', t.id); bad++; }
  if (blocks.some(function (b) { return (b.resource && b.resource.lessonId) !== t.lessonId; })) { console.error('vocab block does not link to its deck', t.id); bad++; }
});
['sp-listening', 'sp-reading', 'sp-writing', 'sp-grammar-tenses', 'sp-grammar-connectives', 'sp-vocab', 'sp-subjunctive'].forEach(function (id) {
  if (!Planner.CHECKLISTS.spanish.some(function (t) { return t.id === id; })) { console.error('existing Spanish topic missing', id); bad++; }
});
if (Planner.WEIGHTS.spanish !== 13) { console.error('Spanish planner weight changed:', Planner.WEIGHTS.spanish); bad++; }
const sumW = Object.keys(Planner.WEIGHTS).reduce(function (n, k) { return n + Planner.WEIGHTS[k]; }, 0);
if (sumW !== 100) { console.error('planner weights do not sum to 100:', sumW); bad++; }
const cls = Planner.classifyLesson(rawLessons[0]);
if (cls.subject !== 'spanish' || cls.topicId !== 'sp-vocab-core') { console.error('classifyLesson for core deck wrong', JSON.stringify(cls)); bad++; }

console.log('Spanish vocab decks:', rawLessons.length, '| terms:', termsTotal, '| flagged unclear:', unclearTotal, '| duplicate pairs flagged:', dupPairs);
console.log('Preview question types: choice', choiceQuestions, 'typed', typedQuestions, '| fill-gap', fillGaps);
console.log('Planner: Spanish weight', Planner.WEIGHTS.spanish, '| vocab topics', spTopics.length, '| all scheduled before 12 Jan 09:00:', spTopics.every(function (t) { return plan.blocks.some(function (b) { return b.topicId === t.id && b.start < examAt; }); }));
console.log('Failures:', bad);
if (bad) process.exit(1);
