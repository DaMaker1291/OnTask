'use strict';
/*
 * Round 11: Edexcel IGCSE Mathematics A (4MA1) Higher course, 128 lessons.
 * Checks full 4MA1 Higher spec coverage, Higher-tier-only markings, rich
 * teaching metadata, full 20-question mastery sessions, maths notation
 * metadata, past-paper real/fallback labels and planner integration.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Engine = require('../../src/core/engine');
const Lesson = require('../../src/core/lesson');
const Bank = require('../../src/core/lesson-bank');
const Planner = require('../../src/core/planner');
const PastPapers = require('../../src/core/past-papers');
const PP = require('./past-paper-helpers');

const NOW = new Date(2026, 11, 18, 9, 0, 0).getTime();

function freshEngine() {
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  return e;
}
function wrongFor(q) {
  if (q.type === 'choice') return 'zzz wrong choice';
  if (q.type === 'numeric') return String((Number.isFinite(Number(q.answer)) ? Number(q.answer) : 0) + 987654);
  if (q.type === 'typed') return 'zzz completely wrong';
  return 'idk';
}
function play(e, lessonId, startAt, opts) {
  const o = opts || {};
  let t = startAt || NOW;
  const tick = () => { t += 1000; return t; };
  const wrongKeys = new Set(o.wrongKeys || []);
  const firstDone = new Set();
  const seenExt = [];
  e.startLesson({ lessonId: lessonId }, tick());
  let guard = 0;
  while (e.state.activeSession && e.state.activeSession.mode === 'lesson' && guard++ < 3000) {
    const l = e.getLessonById(e.state.activeSession.lessonId);
    const s = e.state.activeSession.lesson;
    if (s.stage === 'done') break;
    if (s.cycle > 0 && s.extraSteps && s.extraSteps.length) {
      s.extraSteps.forEach(function (st) { if (!seenExt.some(function (x) { return x.prompt === st.question.prompt; })) seenExt.push(st.question); });
      if (s.finalQuestion && !seenExt.some(function (x) { return x.prompt === s.finalQuestion.prompt; })) seenExt.push(s.finalQuestion);
    }
    if (s.stage === 'teach' || s.stage === 'recap') { e.advanceLesson(tick()); continue; }
    if (s.stage === 'question' || s.stage === 'final') {
      const q = s.retry && s.retry.question ? s.retry.question : Lesson.currentQuestion(s, l);
      assert.ok(q, 'a question must exist in stage ' + s.stage);
      const key = s.stage === 'final' ? 'f' + (s.cycle || 0) : 's' + s.stepIndex;
      let answer;
      if (!s.retry && s.tries === 0 && !firstDone.has(key)) {
        firstDone.add(key);
        answer = wrongKeys.has(key) ? wrongFor(q) : Lesson.displayAnswer(q);
      } else {
        answer = Lesson.displayAnswer(q);
      }
      e.submitLessonAnswer(answer, tick());
      continue;
    }
    if (s.stage === 'feedback' || s.stage === 'finalFeedback') { e.advanceLesson(tick()); continue; }
    if (s.stage === 'pastpaper') { PP.playPastPaper(e, l.id, tick); continue; }
    throw new Error('Unexpected lesson stage: ' + s.stage);
  }
  const s = e.state.activeSession ? e.state.activeSession.lesson : null;
  const rec = s && s.stage === 'done' ? e.finishLesson(tick()) : null;
  return { active: s, record: rec, seenExt: seenExt };
}

const all = Lesson.allAvailableLessons([]);
const maths = all.filter(function (l) { return l.category === 'maths' && l.mathsCourse; });

test('Maths 4MA1 Higher course: 128 lessons cover all 39 official 4MA1 Higher spec statements in 9 sections', function () {
  assert.equal(maths.length, 128, 'Maths 4MA1 Higher has 128 lessons');
  const expected = [];
  [['1', 11], ['2', 8], ['3', 4], ['4', 11], ['5', 2], ['6', 3]].forEach(function (pair) {
    for (let i = 1; i <= pair[1]; i++) expected.push(pair[0] + '.' + i);
  });
  assert.equal(expected.length, 39);
  const refs = new Set(maths.map(function (l) { return l.specPoint; }));
  expected.forEach(function (r) { assert.ok(refs.has(r), 'spec statement covered: ' + r); });
  assert.equal(refs.size, 39, 'no spec ref outside the 39 official statements');
  const sections = {};
  maths.forEach(function (l) { sections[l.section] = (sections[l.section] || 0) + 1; });
  assert.deepEqual(sections, { number: 13, ratio: 12, algebra: 22, sequences: 9, graphs: 12, geometry: 29, vectors: 6, calculus: 9, probability: 16 });
  maths.forEach(function (l) {
    assert.equal(l.subject, 'Mathematics', l.id + ' subject');
    assert.equal(l.category, 'maths', l.id + ' category');
    assert.equal(l.level, 'GCSE', l.id + ' level');
    assert.equal(l.levelLabel, 'IGCSE Higher', l.id + ' level label');
    assert.equal(l.source, 'builtin', l.id + ' source');
    assert.equal(l.mathsCourse, true, l.id + ' mathsCourse');
    assert.equal(l.mathsTier, 'Higher', l.id + ' tier');
    assert.equal(l.examBoard, 'Edexcel IGCSE Mathematics A (4MA1)', l.id + ' board');
    assert.match(l.qualification, /4MA1/, l.id + ' qualification');
    assert.match(l.papersLabel, /Paper 1H \/ 2H/, l.id + ' papers label');
    assert.match(l.specPoint, /^\d+\.\d+$/, l.id + ' spec point');
    assert.equal(l.spec, l.specPoint, l.id + ' spec copy');
    assert.ok(['Foundation', 'Core', 'Stretch'].includes(l.difficulty), l.id + ' difficulty band');
    assert.equal(l.difficultyLabel, l.difficulty, l.id + ' difficulty label');
    assert.ok(l.section && l.sectionTitle && l.unit === l.section, l.id + ' section metadata');
    assert.equal(typeof l.higherOnly, 'boolean', l.id + ' higherOnly flag');
    if (l.higherOnly) assert.equal(l.higherOnlyLabel, 'Higher tier only', l.id + ' higher-only label');
    else assert.equal(l.higherOnlyLabel, '', l.id + ' non-higher lesson has no higher-only label');
    assert.equal(l.trial, true, l.id + ' on January trial list');
    assert.match(l.trialNote, /14 Jan 2027|4MA1H|4MA1/, l.id + ' trial note');
  });
  // Whole sections that are Higher tier only must all be marked.
  ['2.5', '3.2', '3.4', '5.1'].forEach(function (ref) {
    const list = maths.filter(function (l) { return l.specPoint === ref; });
    assert.ok(list.length > 0, 'section present: ' + ref);
    assert.ok(list.every(function (l) { return l.higherOnly === true; }), 'all lessons in Higher-only section ' + ref + ' marked');
  });
  assert.equal(maths.filter(function (l) { return l.higherOnly; }).length, 56, '56 Higher-tier-only lessons');
  const diffs = {};
  maths.forEach(function (l) { diffs[l.difficulty] = (diffs[l.difficulty] || 0) + 1; });
  assert.ok(diffs.Foundation >= 20 && diffs.Core >= 40 && diffs.Stretch >= 40, 'difficulty spread: ' + JSON.stringify(diffs));
});

test('Maths 4MA1 Higher rich lessons: 32 rich lessons cover calculus, 3D trig/vectors, hard algebra, simultaneous/quadratics, functions, circle theorems, conditional probability and mixed problems', function () {
  const rich = maths.filter(function (l) { return l.rich; });
  assert.equal(rich.length, 32, '32 rich lessons');
  const ids = new Set(rich.map(function (l) { return l.id; }));
  const need = [
    'maths4ma1-differentiation-powers', 'maths4ma1-tangents-and-normals', 'maths4ma1-stationary-points', 'maths4ma1-maxima-minima-problems', 'maths4ma1-calculus-problem-solving',
    'maths4ma1-3d-pythagoras-and-trigonometry', 'maths4ma1-sine-rule', 'maths4ma1-cosine-rule',
    'maths4ma1-geometric-vectors-proof', 'maths4ma1-position-vectors-midpoints', 'maths4ma1-vectors-problem-solving',
    'maths4ma1-completing-the-square', 'maths4ma1-algebraic-fractions-add-subtract', 'maths4ma1-algebraic-proof-identities',
    'maths4ma1-simultaneous-linear-quadratic', 'maths4ma1-quadratic-completing-square-solve', 'maths4ma1-mixed-two-topic-problem-solving',
    'maths4ma1-function-notation-domain-range', 'maths4ma1-composite-functions', 'maths4ma1-inverse-functions',
    'maths4ma1-circle-theorems-angles', 'maths4ma1-circle-theorems-cyclic-quadrilaterals', 'maths4ma1-circle-theorems-tangents-chords', 'maths4ma1-circle-theorem-problem-solving',
    'maths4ma1-conditional-probability-trees', 'maths4ma1-probability-problem-solving'
  ];
  need.forEach(function (id) { assert.ok(ids.has(id), 'rich lesson present: ' + id); });
  rich.forEach(function (l) {
    assert.equal(l.higherOnly, true, l.id + ' rich lesson is Higher tier content');
    assert.ok(l.misconception && /^maths-/.test(l.misconception), l.id + ' misconception id');
    assert.ok(Array.isArray(l.teachBack) && l.teachBack.length >= 3, l.id + ' teachBack 3+');
    const st = l.steps[0];
    assert.ok(st.styles && st.styles.analogy && st.styles.formal && st.styles.plain && st.styles.visual, l.id + ' multiple explanation styles');
    assert.match(st.styles.visual, /<svg/i, l.id + ' picture style has SVG');
    assert.ok(st.faded && st.faded.prompt && st.faded.steps && st.faded.answer, l.id + ' authored faded example');
  });
});

test('every Maths 4MA1 lesson is a mastery session: 10 progressive questions, harder tail, self-marking is consistent', function () {
  maths.forEach(function (l) {
    assert.equal(l.minQuestions, 10, l.id + ' minQuestions 10');
    assert.equal(l.drill, false, l.id + ' drill flag');
    assert.equal(l.estimatedMin, 30, l.id + ' 30 min');
    assert.equal(l.steps.length, 9, l.id + ' 9 steps');
    const qs = l.steps.map(function (s) { return s.question; }).concat([l.finalCheck]);
    assert.equal(qs.length, 10, l.id + ' 10 questions');
    const types = new Set(qs.map(function (q) { return q.type; }));
    ['typed', 'choice', 'numeric', 'written'].forEach(function (t) { assert.ok(types.has(t), l.id + ' needs ' + t); });
    qs.slice(-3).forEach(function (q) { assert.equal(q.hard, true, l.id + ' last 3 questions harder'); });
    assert.equal(new Set(qs.map(function (q) { return q.prompt; })).size, 10, l.id + ' 10 distinct prompts');
    assert.ok(l.recap && l.recap.points.length >= 2, l.id + ' recap');
    assert.equal(l.glossary.length, 4, l.id + ' four key terms');
    qs.forEach(function (q, i) {
      assert.ok(q.prompt && q.why && q.reteach, l.id + ' q' + (i + 1) + ' needs feedback');
      if (q.type === 'numeric') assert.ok(Number.isFinite(q.answer), l.id + ' numeric answer');
      if (q.type === 'choice') assert.ok(q.options.length >= 3 && q.answer >= 0 && q.answer < q.options.length, l.id + ' choice valid');
      if (q.type === 'typed') assert.ok(q.accept.length >= 1, l.id + ' typed accept');
      if (q.type === 'written') assert.ok(q.keyPoints.length >= 2 && q.model, l.id + ' written key points');
      assert.equal(Lesson.markAnswer(q, Lesson.displayAnswer(q)).correct, true, l.id + ' q' + (i + 1) + ' self-mark');
    });
  });
  const allText = maths.map(function (l) {
    return [l.steps[0].teach, l.steps[0].example, l.finalCheck.prompt].concat(l.steps.map(function (s) { return s.question.prompt + ' ' + (s.question.options || []).join(' '); })).join(' ');
  }).join(' ');
  assert.ok(/\d+\s*\/\s*\d+|\\frac|fraction/.test(allText), 'fractions present in Maths prompts');
  assert.ok(/\^|²|³|index|indices/.test(allText), 'indices present in Maths prompts');
  assert.ok(/√|sqrt|surd/.test(allText), 'surds present in Maths prompts');
  assert.ok(/sin|cos|tan|θ/.test(allText), 'trig notation present in Maths prompts');
  assert.ok(/\\vec|\\colvec|vector/.test(allText), 'vector notation present in Maths prompts');
  assert.ok(/≤|≥|inequalit|</.test(allText), 'inequality notation present in Maths prompts');
  assert.equal(maths.length, 128);
});

test('maths metadata survives cleaning and reaches the live lesson view', function () {
  const e = freshEngine();
  const v0 = e.derive(NOW);
  const rec = v0.lessons.find(function (x) { return x.id === 'maths4ma1-differentiation-powers'; });
  assert.ok(rec, 'Maths 4MA1 lesson in derived lessons');
  assert.equal(rec.mathsCourse, true);
  assert.equal(rec.higherOnly, true);
  assert.equal(rec.papersLabel, 'Paper 1H / 2H · calculator');
  assert.equal(rec.rich, true);
  assert.equal(rec.specPoint, '3.4');
  e.startLesson({ lessonId: 'maths4ma1-differentiation-powers' }, NOW + 1000);
  const v = e.lessonView(NOW + 2000);
  assert.equal(v.lessonId, 'maths4ma1-differentiation-powers');
  assert.equal(v.subject, 'Mathematics');
  assert.equal(v.levelLabel, 'IGCSE Higher');
  assert.equal(v.mathsCourse, true);
  assert.equal(v.higherOnly, true);
  assert.equal(v.higherOnlyLabel, 'Higher tier only');
  assert.equal(v.papersLabel, 'Paper 1H / 2H · calculator');
  assert.match(v.qualification, /4MA1/);
  assert.equal(v.specPoint, '3.4');
  assert.equal(v.rich, true);
  assert.equal(v.questionTotal, 10, 'Maths lesson opens a 10-question mastery session');
});

test('Maths 4MA1 mastery sessions need 20 correct answers; new questions continue until mastery', function () {
  let e = freshEngine();
  const p = play(e, 'maths4ma1-differentiation-powers', NOW, {});
  assert.ok(p.record, 'Maths lesson should finish');
  assert.equal(p.record.completed, true);
  assert.ok(p.record.totalQuestions >= 20, 'needs at least 20 correct answers');
  assert.equal(p.record.firstTryCorrect, p.record.totalQuestions);
  assert.ok(p.record.mastery.credited >= 20);
  assert.equal(p.record.mastery.met, true);
  assert.ok(p.seenExt.length >= 3, 'new questions are added after the first 10 to reach 20 correct answers');

  e = freshEngine();
  const m = play(e, 'maths4ma1-conditional-probability-trees', NOW, { wrongKeys: ['s0', 's1', 's2', 's3', 's4', 's5'] });
  assert.ok(m.record, 'Maths rich lesson should finish after mastery');
  assert.equal(m.record.completed, true);
  assert.ok(m.record.totalQuestions >= 20, 'needs at least 20 correct answers');
  assert.ok(m.record.attempts.filter(function (a) { return !a.correct; }).length >= 6, 'wrong answers were attempted');
  assert.ok(m.record.mastery.credited >= 20);
  assert.equal(m.record.mastery.queuePending, 0);
  assert.equal(m.record.mastery.met, true);
});

test('Maths 4MA1 past paper step: all 128 lessons end with 8 real Edexcel/OCR/AQA maths questions', function () {
  const cov = PastPapers.coverage(maths);
  assert.equal(cov.bySubject.maths.lessons, 128);
  assert.equal(cov.bySubject.maths.withReal, 128, 'all 128 Maths lessons have real questions, got ' + cov.bySubject.maths.withReal);
  assert.equal(cov.bySubject.maths.originalOnly, 0, 'no Maths lesson uses original questions, got ' + cov.bySubject.maths.originalOnly);
  assert.equal(cov.bySubject.maths.withReal + cov.bySubject.maths.originalOnly, 128);
  // Explicitly mapped real question appears on its matching lesson.
  const ratio = maths.find(function (l) { return l.id === 'maths4ma1-ratio-problem-solving-maps'; });
  const pq = PastPapers.questionsForLesson(ratio);
  assert.ok(pq.some(function (q) { return q.real && q.id === 'edexcel-4ma1-jan2020-1h-q5'; }), 'ratio lesson has the real 4MA1 ratio question');
  // Every lesson, including calculus, gets 8 real maths questions from the same tier.
  const calc = maths.find(function (l) { return l.id === 'maths4ma1-differentiation-powers'; });
  const cq = PastPapers.questionsForLesson(calc);
  assert.equal(cq.length, 8, 'calculus lesson has 8 real questions');
  assert.equal(cq.filter(function (q) { return q.real; }).length, 8, 'calculus lesson uses only real questions');
  cq.forEach(function (q) {
    assert.equal(q.real, true);
    assert.ok(/Edexcel|OCR|AQA/.test(q.board));
    assert.ok(q.url && q.markSchemeUrl && (q.questionType === 'numeric' ? Number.isFinite(Number(q.answer)) : q.keyPoints && q.keyPoints.length));
  });
  // Engine past paper step carries real flag and source labels.
  const e = freshEngine();
  e.startLesson({ lessonId: 'maths4ma1-differentiation-powers' }, NOW + 1000);
  const s = e.state.activeSession.lesson;
  const l = e.getLessonById('maths4ma1-differentiation-powers');
  const pp = Lesson.ensurePastPaper(s, l);
  assert.ok(pp && pp.question, 'past paper step exists');
  assert.equal(pp.question.real, true, 'calculus lesson past paper question is real');
  assert.match(pp.question.board, /Edexcel|OCR|AQA/);
  const p = play(freshEngine(), 'maths4ma1-differentiation-powers', NOW + 5000, {});
  assert.ok(p.record && p.record.completed, 'lesson with fallback past paper finishes');
  assert.ok(p.record.pastPaper && p.record.pastPaper.attempted >= 8, 'all 8 past paper questions were attempted and counted');
});

test('Maths 4MA1 planner: trial date and weighting, 9 new checklist topics, blocks, aliases and classification', function () {
  const exam = Planner.EXAM_DATES.find(function (x) { return x.subject === 'maths'; });
  assert.ok(exam, 'Maths exam in planner');
  assert.equal(new Date(Planner.examDate(exam)).getDate(), 14);
  assert.equal(new Date(Planner.examDate(exam)).getMonth(), 0);
  assert.equal(new Date(Planner.examDate(exam)).getFullYear(), 2027);
  assert.equal(new Date(Planner.examDate(exam)).getHours(), 9);
  assert.match(exam.title, /Maths A 4MA1H/);
  assert.match(exam.paper, /Paper 1H \/ 2H/);
  assert.match(exam.paper, /calculator allowed/);
  assert.ok(Planner.WEIGHTS.maths >= 4, 'Maths keeps real planner weight, got ' + Planner.WEIGHTS.maths);

  const mathsTopics = Planner.CHECKLISTS.maths;
  const m4 = mathsTopics.filter(function (t) { return t.maths4ma1; });
  assert.equal(m4.length, 9, 'nine 4MA1H checklist topics');
  const wanted = ['m4-number', 'm4-ratio', 'm4-algebra', 'm4-sequences', 'm4-graphs', 'm4-geometry', 'm4-vectors', 'm4-calculus', 'm4-probability'];
  wanted.forEach(function (id) {
    const t = m4.find(function (x) { return x.id === id; });
    assert.ok(t, '4MA1H checklist topic ' + id);
    assert.equal(t.resource.type, 'lesson');
    assert.ok(maths.some(function (l) { return l.id === t.resource.lessonId; }), id + ' opens a 4MA1H course lesson');
    assert.ok(t.section && maths.some(function (l) { return l.section === t.section && l.id === t.resource.lessonId; }), id + ' linked lesson is in its section');
  });
  maths.forEach(function (l) {
    const c = Planner.classifyLesson(l);
    assert.equal(c.subject, 'maths', l.id + ' classifies to maths');
    assert.equal(c.topicId, 'm4-' + l.section, l.id + ' classifies to its section checklist topic');
  });
  ['maths a 4ma1h', 'Maths A 4MA1H', '4MA1H', '4MA1', 'Edexcel IGCSE Mathematics A', 'IGCSE Maths A'].forEach(function (alias) {
    assert.equal(Planner.normSubject(alias), 'maths', 'subject alias ' + alias);
  });
  // Existing FSMQ and legacy checklist topics stay.
  assert.equal(mathsTopics.filter(function (t) { return t.fsmq; }).length, 7, 'FSMQ topics kept');
  assert.ok(mathsTopics.some(function (t) { return /^ma-/.test(t.id); }), 'legacy maths topics kept');

  const plan = Planner.buildPlan({ now: NOW });
  const blocks = plan.blocks.filter(function (b) { return b.kind === 'exam' && b.subject === 'maths'; });
  const m4Blocks = blocks.filter(function (b) { return /^m4-/.test(b.topicId || ''); });
  assert.equal(m4Blocks.length, 9, 'all nine 4MA1H topics are scheduled for the trial');
  m4TopicsCheck(m4, blocks, m4Blocks);
  m4Blocks.forEach(function (b) {
    assert.equal(b.resource.type, 'lesson', b.id);
    assert.ok(maths.some(function (l) { return l.id === b.resource.lessonId; }), 'block opens a 4MA1H lesson');
    assert.match(b.checklistNote, /Edexcel IGCSE Mathematics A \(4MA1\) Higher/);
    assert.match(b.checklistNote, /Paper 1H \/ 2H/);
    assert.match(b.checklistNote, /calculator allowed/);
    assert.match(b.checklistNote, /January trial list/);
  });
  // Planner block opens the matching lesson in the engine.
  const first = m4Blocks[0];
  const e = freshEngine();
  e.startLesson({ lessonId: first.resource.lessonId }, NOW + 1000);
  const v = e.lessonView(NOW + 2000);
  assert.equal(v.lessonId, first.resource.lessonId);
  assert.equal(v.mathsCourse, true);
  assert.equal(v.levelLabel, 'IGCSE Higher');
  assert.match(v.specPoint, /^\d+\.\d+$/);
  assert.equal(v.questionTotal, 10);
});

function m4TopicsCheck(m4, blocks, m4Blocks) {
  m4.forEach(function (t) {
    assert.ok(blocks.some(function (b) { return b.topicId === t.id; }), 'scheduled 4MA1H topic ' + t.id);
  });
  assert.ok(m4Blocks.some(function (b) { return /Rich teaching/.test(b.checklistNote || ''); }), 'rich 4MA1H topics show rich note');
  assert.ok(m4.every(function (t) { return t.resource && t.resource.type === 'lesson'; }), 'all 4MA1H topics open lessons');
}
