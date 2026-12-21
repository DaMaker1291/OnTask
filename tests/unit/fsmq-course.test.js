const PP = require('./past-paper-helpers');
'use strict';
/*
 * Round 6: full OCR FSMQ Additional Maths (6993) mastery course, 128 lessons.
 * Checks course size, spec coverage of all 62 statements across 7 sections,
 * spec / difficulty / beyond-6993 metadata, full mastery sessions with
 * 20 mixed questions and original worked examples, marking of every
 * question, mastery play with new questions on missed points, and planner /
 * checklist integration.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Engine = require('../../src/core/engine');
const Lesson = require('../../src/core/lesson');
const Bank = require('../../src/core/lesson-bank');
const Planner = require('../../src/core/planner');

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
const fsmq = all.filter(function (l) { return l.category === 'fsmq'; });

test('FSMQ course: at least 100 lessons, all 62 OCR 6993 statements across 7 sections, spec and difficulty metadata', () => {
  assert.ok(fsmq.length >= 100, 'FSMQ course needs at least 100 lessons, got ' + fsmq.length);
  assert.equal(fsmq.length, 128, 'FSMQ course has 128 lessons');
  fsmq.forEach(function (l) {
    assert.equal(l.subject, 'FSMQ Additional Maths', l.id + ' subject');
    assert.equal(l.category, 'fsmq', l.id + ' category');
    assert.equal(l.level, 'A', l.id + ' level');
    assert.equal(l.levelLabel, 'FSMQ Level 3', l.id + ' level label');
    assert.equal(l.source, 'builtin', l.id + ' source');
    assert.match(l.specPoint, /^(AL|EN|CG|PT|CA|NM|EL)([1-9]|1[0-5])$/, l.id + ' needs a 6993 spec code');
    assert.equal(l.spec, l.specPoint, l.id + ' spec copy');
    assert.ok(['Foundation', 'Core', 'Stretch'].includes(l.difficulty), l.id + ' difficulty');
    assert.equal(l.difficultyLabel, l.difficulty, l.id + ' difficulty label');
    assert.equal(typeof l.beyond, 'boolean', l.id + ' beyond flag');
    if (l.beyond) assert.match(l.beyondNote, /Beyond 6993/, l.id + ' beyond note');
    else assert.equal(l.beyondNote, '', l.id + ' ordinary lesson has no beyond note');
    assert.ok(l.section && l.sectionTitle && l.unit === l.section, l.id + ' section metadata');
  });
  // All 62 current spec statements are covered.
  const expected = [];
  [['AL', 11], ['EN', 6], ['CG', 8], ['PT', 6], ['CA', 15], ['NM', 9], ['EL', 7]].forEach(function (pair) {
    for (let i = 1; i <= pair[1]; i++) expected.push(pair[0] + i);
  });
  assert.equal(expected.length, 62);
  const codes = new Set(fsmq.map(function (l) { return l.specPoint; }));
  expected.forEach(function (code) { assert.ok(codes.has(code), 'spec point covered: ' + code); });
  assert.equal(codes.size, 62, 'no spec code outside the 62 statements');
  const sections = new Set(fsmq.map(function (l) { return l.section; }));
  ['algebra', 'enumeration', 'coordinate', 'trig', 'calculus', 'numerical', 'exponentials'].forEach(function (s) { assert.ok(sections.has(s), 'section present: ' + s); });
  const byDiff = { Foundation: 0, Core: 0, Stretch: 0 };
  fsmq.forEach(function (l) { byDiff[l.difficulty]++; });
  assert.ok(byDiff.Foundation >= 30 && byDiff.Core >= 50 && byDiff.Stretch >= 20, 'difficulty spread: ' + JSON.stringify(byDiff));
  assert.equal(byDiff.Foundation + byDiff.Core + byDiff.Stretch, 128);
  const beyond = fsmq.filter(function (l) { return l.beyond; });
  assert.equal(beyond.length, 7, 'seven optional beyond-6993 lessons');
  assert.deepEqual(beyond.map(function (l) { return l.id; }).sort(), [
    'fsmq-arithmetic-series', 'fsmq-data-sampling', 'fsmq-differentiation-first-principles', 'fsmq-geometric-series',
    'fsmq-hypothesis-testing-basics', 'fsmq-limiting-sum', 'fsmq-radians-enrichment'
  ]);
  // Bank registry and library metadata.
  assert.ok(Bank.CATEGORY_LABELS.fsmq, 'category label for fsmq');
  assert.ok(Bank.CATEGORY_ORDER.indexOf('fsmq') === Bank.CATEGORY_ORDER.indexOf('maths') + 1, 'FSMQ category sits after Maths');
  assert.ok(Bank.SUBJECT_LABELS.includes('FSMQ Additional Maths'), 'subject label');
  const ids = new Set();
  all.forEach(function (l) { assert.ok(!ids.has(l.id), 'duplicate lesson id ' + l.id); ids.add(l.id); });
  fsmq.forEach(function (l) { assert.ok(Bank.getLesson(l.id), 'bank returns ' + l.id); });
});

test('every FSMQ lesson is a mastery session: teaching, worked examples, 10 progressive questions, harder tail and marking', () => {
  let count = 0;
  fsmq.forEach(function (l) {
    count++;
    assert.equal(l.minQuestions, 10, l.id + ' minQuestions 10');
    assert.equal(l.drill, false, l.id + ' drill flag');
    assert.ok(l.estimatedMin >= 20 && l.estimatedMin <= 30, l.id + ' estimated 20-30 min');
    assert.ok(Array.isArray(l.steps) && l.steps.length === 9, l.id + ' has 9 teaching/question steps');
    assert.ok(l.finalCheck, l.id + ' has a final check');
    const qs = l.steps.map(function (s) { return s.question; }).concat([l.finalCheck]);
    assert.equal(qs.length, 10, l.id + ' has exactly 10 questions');
    const types = new Set(qs.map(function (q) { return q.type; }));
    ['typed', 'choice', 'numeric', 'written'].forEach(function (t) { assert.ok(types.has(t), l.id + ' needs a ' + t + ' question'); });
    l.steps.forEach(function (s) {
      assert.ok(s.title && s.title.length > 2, l.id + ' step title');
      assert.ok(s.teach && s.teach.length > 40, l.id + ' step needs real teaching');
      assert.ok(s.example && s.example.length > 20, l.id + ' step needs a worked example');
    });
    assert.ok(qs.slice(-3).every(function (q) { return q.hard === true; }), l.id + ' last 3 questions must be harder');
    assert.equal(new Set(qs.map(function (q) { return q.prompt; })).size, 10, l.id + ' has 10 distinct prompts');
    assert.ok(l.recap && l.recap.points.length >= 2, l.id + ' needs a recap');
    assert.equal(l.glossary.length, 4, l.id + ' needs 4 key terms');
    qs.forEach(function (q, i) {
      assert.ok(q.prompt && q.why && q.reteach, l.id + ' q' + (i + 1) + ' needs question and feedback');
      if (q.type === 'numeric') assert.ok(Number.isFinite(q.answer), l.id + ' numeric answer finite: ' + q.prompt);
      if (q.type === 'choice') assert.ok(q.options.length >= 3 && q.answer >= 0 && q.answer < q.options.length, l.id + ' choice options/answer');
      if (q.type === 'typed') assert.ok(q.accept.length >= 1, l.id + ' typed answer');
      if (q.type === 'written') assert.ok(q.keyPoints.length >= 2 && q.model, l.id + ' written key points');
      const mark = Lesson.markAnswer(q, Lesson.displayAnswer(q));
      assert.equal(mark.correct, true, l.id + ' q' + (i + 1) + ' (' + q.type + ') correct answer must mark right: ' + q.prompt + ' -> ' + Lesson.displayAnswer(q));
    });
  });
  assert.equal(count, 128);
});

test('FSMQ metadata survives cleaning and reaches the engine lesson map and live lesson view', () => {
  const e = freshEngine();
  const snap = e.derive(NOW);
  const beyond = snap.lessons.find(function (x) { return x.id === 'fsmq-data-sampling'; });
  assert.ok(beyond, 'beyond-6993 FSMQ lesson in derived lessons');
  assert.equal(beyond.levelLabel, 'FSMQ Level 3');
  assert.equal(beyond.difficulty, 'Core');
  assert.equal(beyond.beyond, true);
  assert.match(beyond.beyondNote, /Beyond 6993/);
  assert.equal(beyond.specPoint, 'EN6');
  const ordinary = snap.lessons.find(function (x) { return x.id === 'fsmq-differentiate-powers'; });
  assert.ok(ordinary, 'ordinary FSMQ lesson in derived lessons');
  assert.equal(ordinary.levelLabel, 'FSMQ Level 3');
  assert.equal(ordinary.difficulty, 'Foundation');
  assert.equal(ordinary.beyond, false);
  assert.equal(ordinary.specPoint, 'CA1');

  e.startLesson({ lessonId: 'fsmq-data-sampling' }, NOW + 1000);
  const v = e.lessonView(NOW + 2000);
  assert.equal(v.lessonId, 'fsmq-data-sampling');
  assert.equal(v.subject, 'FSMQ Additional Maths');
  assert.equal(v.levelLabel, 'FSMQ Level 3');
  assert.equal(v.specPoint, 'EN6');
  assert.equal(v.difficulty, 'Core');
  assert.equal(v.difficultyLabel, 'Core');
  assert.equal(v.beyond, true);
  assert.match(v.beyondNote, /Beyond 6993/);
  assert.equal(v.questionTotal, 10, 'FSMQ lesson opens a 10-question mastery session');
});

test('FSMQ mastery sessions need 20 correct answers; new questions continue until mastery', () => {
  // All right: a 10-question lesson keeps adding new questions until 20 answers are credited.
  let e = freshEngine();
  const p = play(e, 'fsmq-differentiate-powers', NOW, {});
  assert.ok(p.record, 'FSMQ lesson should finish');
  assert.equal(p.record.completed, true);
  assert.ok(p.record.totalQuestions >= 20, 'needs at least 20 correct answers');
  assert.equal(p.record.firstTryCorrect, p.record.totalQuestions);
  assert.ok(p.record.mastery.credited >= 20);
  assert.equal(p.record.mastery.met, true);
  assert.ok(p.seenExt.length >= 3, 'new questions are added after the first 10 to reach 20 correct answers');

  // Wrong answers on early steps: queued skills must be answered right twice more, then new questions reach 20 credits.
  e = freshEngine();
  const missed = fsmq.find(function (l) { return l.id === 'fsmq-trig-equations-sin-cos'; });
  assert.ok(missed, 'trig equations lesson exists');
  const m = play(e, missed.id, NOW, { wrongKeys: ['s0', 's1', 's2', 's3', 's4'] });
  assert.ok(m.record, 'FSMQ trig lesson should finish after mastery');
  assert.equal(m.record.completed, true);
  assert.ok(m.record.totalQuestions >= 20, 'needs at least 20 correct answers');
  assert.ok(m.record.attempts.filter(function (a) { return !a.correct; }).length >= 5, 'wrong answers were attempted');
  assert.ok(m.record.mastery.credited >= 20, 'got ' + m.record.mastery.credited);
  assert.equal(m.record.mastery.queuePending, 0);
  assert.equal(m.record.mastery.met, true);
  assert.equal(m.record.questionsCompleted, m.record.totalQuestions);

  // Wrong final check: it is answered right twice more, and new questions still reach 20 credits.
  e = freshEngine();
  const s = play(e, 'fsmq-exponential-graph', NOW, { wrongKeys: ['f0'] });
  assert.ok(s.record, 'FSMQ exponential lesson should finish after mastery');
  assert.equal(s.record.completed, true);
  assert.ok(s.record.totalQuestions >= 20, 'needs at least 20 correct answers');
  assert.ok(s.record.mastery.credited >= 20);
  assert.equal(s.record.mastery.queuePending, 0);
  assert.equal(s.record.mastery.met, true);
  assert.ok(s.seenExt.length >= 3, 'new final check plus new questions on missed points');
});

test('planner and topic checklists include all seven FSMQ sections and planned blocks open FSMQ course lessons', () => {
  const maths = Planner.CHECKLISTS.maths;
  const fsmqTopics = maths.filter(function (t) { return t.fsmq; });
  assert.equal(fsmqTopics.length, 7, 'seven FSMQ checklist topics');
  const wanted = ['fsmq-algebra', 'fsmq-enumeration', 'fsmq-coordinate', 'fsmq-trig', 'fsmq-calculus', 'fsmq-numerical', 'fsmq-exponentials'];
  wanted.forEach(function (id) {
    const t = fsmqTopics.find(function (x) { return x.id === id; });
    assert.ok(t, 'FSMQ checklist topic ' + id);
    assert.equal(t.resource.type, 'lesson', id + ' opens a lesson');
    assert.match(t.resource.lessonId, /^fsmq-/, id + ' opens an FSMQ course lesson');
    assert.ok(Bank.getLesson(t.resource.lessonId), 'valid FSMQ lesson ' + t.resource.lessonId);
  });
  assert.ok(maths.some(function (t) { return !t.fsmq && /^ma-/.test(t.id); }), 'GCSE maths topics stay on the checklist');
  ['fsmq', 'FSMQ Additional Maths', 'Additional Maths', 'Additional Mathematics', 'OCR 6993'].forEach(function (alias) {
    assert.equal(Planner.normSubject(alias), 'maths', 'subject alias ' + alias);
  });
  // Lesson classification maps every FSMQ section to its checklist topic.
  fsmq.forEach(function (l) {
    const c = Planner.classifyLesson(Lesson.cleanLesson(l, { source: 'builtin' }));
    assert.equal(c.subject, 'maths', l.id + ' classifies to maths');
    assert.equal(c.topicId, 'fsmq-' + l.section, l.id + ' classifies to its FSMQ section checklist topic');
  });

  const plan = Planner.buildPlan({ now: NOW });
  const mathsBlocks = plan.blocks.filter(function (b) { return b.kind === 'exam' && b.subject === 'maths'; });
  const fsmqBlocks = mathsBlocks.filter(function (b) { return /^fsmq-/.test(b.topicId || ''); });
  assert.ok(fsmqBlocks.length >= 7, 'FSMQ blocks scheduled, got ' + fsmqBlocks.length);
  fsmqBlocks.forEach(function (b) {
    assert.equal(b.resource.type, 'lesson', b.id);
    assert.match(b.resource.lessonId, /^fsmq-/, 'FSMQ planner block opens an FSMQ lesson: ' + b.id);
    assert.ok(Bank.getLesson(b.resource.lessonId), 'valid FSMQ lesson ' + b.resource.lessonId);
    assert.match(b.checklistNote, /FSMQ Additional Maths 6993/, 'FSMQ block carries its checklist note');
  });
  fsmqTopics.forEach(function (t) { assert.ok(fsmqBlocks.some(function (b) { return b.topicId === t.id; }), 'scheduled FSMQ topic ' + t.id); });

  // Starting an FSMQ planner block opens a 20-question lesson with spec and difficulty metadata.
  const e = freshEngine();
  const snap2 = e.derive(NOW);
  const first = snap2.planner.blocks.find(function (b) { return b.kind === 'exam' && b.subject === 'maths' && /^fsmq-/.test(b.topicId || ''); });
  assert.ok(first, 'planner has an FSMQ block');
  e.startLesson({ lessonId: first.resource.lessonId }, NOW + 1000);
  const v = e.lessonView(NOW + 2000);
  assert.equal(v.lessonId, first.resource.lessonId);
  assert.match(v.specPoint, /^(AL|EN|CG|PT|CA|NM|EL)\d+$/);
  assert.ok(['Foundation', 'Core', 'Stretch'].includes(v.difficulty));
  assert.equal(v.levelLabel, 'FSMQ Level 3');
  assert.equal(v.questionTotal, 10, 'planner FSMQ block opens a 10-question mastery session');
});
