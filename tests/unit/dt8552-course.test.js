'use strict';
/*
 * Round 13: AQA GCSE Design and Technology 8552/8555 course, 112 lessons.
 * Checks whole-spec coverage (3.1, 3.2, 3.3 and NEA), course metadata,
 * rich teaching, 20-question mastery sessions, labelled original past-paper
 * fallbacks, robot NEA examples and planner integration.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Engine = require('../../src/core/engine');
const Lesson = require('../../src/core/lesson');
const Planner = require('../../src/core/planner');
const PastPapers = require('../../src/core/past-papers');
const Teaching = require('../../src/core/teaching');
const PP = require('./past-paper-helpers');
const dt = require('../../src/core/lessons/dt8552-course');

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
  while (e.state.activeSession && e.state.activeSession.mode === 'lesson' && guard++ < 4000) {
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
      } else answer = Lesson.displayAnswer(q);
      e.submitLessonAnswer(answer, tick());
      continue;
    }
    if (s.stage === 'feedback' || s.stage === 'finalFeedback') { e.advanceLesson(tick()); continue; }
    if (s.stage === 'pastpaper') { PP.playPastPaper(e, l.id, tick); continue; }
    throw new Error('unexpected lesson stage ' + s.stage);
  }
  const s = e.state.activeSession ? e.state.activeSession.lesson : null;
  const view = s && s.stage === 'done' ? e.lessonView(tick()) : null;
  const rec = s && s.stage === 'done' ? e.finishLesson(tick()) : null;
  return { active: s, record: rec, view: view, seenExt: seenExt };
}

test('DT 8552 course: 112 lessons cover the whole published spec including NEA with January trial metadata', function () {
  assert.ok(Array.isArray(dt), 'course exports an array of lessons');
  assert.ok(dt.length >= 100, '100+ lessons');
  assert.equal(dt.length, 112);
  const expected = ['3.1.1', '3.1.2', '3.1.3', '3.1.4', '3.1.5', '3.1.6',
    '3.2.1', '3.2.2', '3.2.3', '3.2.4', '3.2.5', '3.2.6', '3.2.7', '3.2.8', '3.2.9', '3.2.10',
    '3.3.1', '3.3.2', '3.3.3', '3.3.4', '3.3.5', '3.3.6', '3.3.7', '3.3.8', '3.3.9', '3.3.10', '3.3.11', '3.3.12', 'NEA'];
  const refs = new Set(dt.map(function (l) { return l.specPoint; }));
  expected.forEach(function (r) { assert.ok(refs.has(r), 'spec reference covered: ' + r); });
  assert.equal(refs.size, expected.length, 'no unexpected spec refs');
  const sections = {};
  dt.forEach(function (l) { sections[l.section] = (sections[l.section] || 0) + 1; });
  assert.deepEqual(sections, { core: 28, specialist: 36, designing: 36, nea: 12 });
  assert.equal(dt.meta.trialDateLabel, 'Thu 14 Jan 2027, 13:30');
  dt.forEach(function (l) {
    assert.match(l.id, /^dt8552-/, l.id + ' id prefix');
    assert.equal(l.subject, 'Design and Technology', l.id + ' subject');
    assert.equal(l.category, 'design-technology', l.id + ' category');
    assert.equal(l.level, 'GCSE', l.id + ' level');
    assert.equal(l.levelLabel, 'GCSE 9-1', l.id + ' level label');
    assert.equal(l.dtCourse, true, l.id + ' dtCourse');
    assert.equal(l.schoolSubject, 'AQA Design and Technology 8552/8555', l.id + ' school subject');
    assert.equal(l.examBoard, 'AQA', l.id + ' board');
    assert.equal(l.qualification, 'AQA GCSE Design and Technology 8552', l.id + ' qualification');
    assert.equal(l.papersLabel, l.section === 'nea' ? 'NEA · 8552' : 'Paper 1 · 8552', l.id + ' papers label');
    assert.equal(l.dtPaper, l.section === 'nea' ? 2 : 1, l.id + ' paper number');
    assert.ok(['Foundation', 'Core', 'Stretch'].includes(l.difficulty), l.id + ' difficulty band');
    assert.equal(l.difficultyLabel, l.difficulty, l.id + ' difficulty label');
    assert.ok(l.section && l.sectionTitle && l.unit === l.section, l.id + ' section metadata');
    assert.equal(l.trial, true, l.id + ' on January trial list');
    assert.equal(l.trialLabel, 'January trial list', l.id + ' trial label');
    assert.match(l.trialNote, /14 Jan 2027|8552/, l.id + ' trial note');
    assert.ok(l.keywords.includes('autonomous robot') || l.keywords.includes('ball-collecting robot'), l.id + ' robot keyword');
  });
  const nea = dt.filter(function (l) { return l.section === 'nea'; });
  assert.equal(nea.length, 12, '12 NEA guidance lessons');
  nea.forEach(function (l) {
    assert.match(JSON.stringify(l), /robot|ball/i, l.id + ' uses the autonomous ball-collecting robot context');
    assert.match(l.trialNote, /autonomous ball-collecting robot/, l.id + ' trial note names the NEA project');
  });
  const diffs = {};
  dt.forEach(function (l) { diffs[l.difficulty] = (diffs[l.difficulty] || 0) + 1; });
  assert.ok(diffs.Foundation >= 20 && diffs.Core >= 60 && diffs.Stretch >= 1, 'difficulty spread: ' + JSON.stringify(diffs));
});

test('DT 8552 rich lessons: 16 lessons have analogy, method, faded example, misconception and teach-back', function () {
  const rich = dt.filter(function (l) { return l.rich; });
  assert.equal(rich.length, 16, '16 rich lessons');
  const ids = new Set(rich.map(function (l) { return l.id; }));
  ['dt8552-robotics-automation', 'dt8552-energy-storage-systems', 'dt8552-smart-materials-overview', 'dt8552-systems-input-process-output', 'dt8552-gears-and-pulleys',
    'dt8552-selection-factors', 'dt8552-types-of-forces', 'dt8552-six-rs', 'dt8552-one-off-batch',
    'dt8552-primary-secondary-data', 'dt8552-design-strategies', 'dt8552-sketching-and-annotation', 'dt8552-tolerances',
    'dt8552-robot-design-brief-client', 'dt8552-robot-control-electronics-programming', 'dt8552-robot-testing-and-evaluation'].forEach(function (id) {
    assert.ok(ids.has(id), 'rich lesson present: ' + id);
  });
  rich.forEach(function (l) {
    assert.match(l.misconception, /^dt-/, l.id + ' DT misconception id');
    assert.ok(Teaching.ruleById(l.misconception), l.id + ' misconception exists in teaching library');
    assert.ok(Array.isArray(l.teachBack) && l.teachBack.length >= 3, l.id + ' teachBack 3+');
    const st = l.steps[0];
    const styles = Teaching.buildStyles(st, l);
    assert.ok(styles && styles.analogy && styles.formal && styles.plain, l.id + ' explanation styles');
    assert.equal(st.analogy, styles.analogy, l.id + ' authored analogy used');
    assert.equal(st.formal, styles.formal, l.id + ' authored formal method used');
    assert.ok(st.faded && st.faded.prompt && st.faded.steps && st.faded.answer, l.id + ' authored faded example');
    const qs = l.steps.map(function (s) { return s.question; }).concat([l.finalCheck]);
    assert.ok(qs.some(function (q) { return q.misconceptionId === l.misconception; }), l.id + ' question carries misconception id');
  });
});

test('every DT 8552 lesson is a full mastery session: 20 mixed questions, harder tail, self-marking consistent, full teaching steps', function () {
  dt.forEach(function (l) {
    assert.equal(l.minQuestions, 20, l.id + ' minQuestions 20');
    assert.equal(l.drill, true, l.id + ' drill flag');
    assert.equal(l.estimatedMin, 30, l.id + ' 30 min');
    assert.equal(l.steps.length, 19, l.id + ' 19 steps');
    const qs = l.steps.map(function (s) { return s.question; }).concat([l.finalCheck]);
    assert.equal(qs.length, 20, l.id + ' 20 questions');
    const types = new Set(qs.map(function (q) { return q.type; }));
    ['typed', 'choice', 'numeric', 'written'].forEach(function (t) { assert.ok(types.has(t), l.id + ' needs ' + t); });
    qs.slice(-3).forEach(function (q) { assert.equal(q.hard, true, l.id + ' last 3 questions harder'); });
    assert.equal(new Set(qs.map(function (q) { return q.prompt; })).size, 20, l.id + ' 20 distinct prompts');
    assert.ok(l.recap && l.recap.points.length >= 2, l.id + ' recap');
    assert.equal(l.glossary.length, 4, l.id + ' four key terms');
    l.steps.forEach(function (st, i) {
      assert.ok(st.teach && st.teach.length >= 120, l.id + ' step ' + (i + 1) + ' teach text');
      assert.ok(st.example && st.example.length >= 45, l.id + ' step ' + (i + 1) + ' worked example');
      assert.ok(st.title && /practice/.test(st.title), l.id + ' step ' + (i + 1) + ' title');
    });
    qs.forEach(function (q, i) {
      assert.ok(q.prompt && q.why && q.reteach, l.id + ' q' + (i + 1) + ' needs feedback');
      if (q.type === 'numeric') assert.ok(Number.isFinite(q.answer), l.id + ' numeric answer');
      if (q.type === 'choice') assert.ok(q.options.length >= 3 && q.answer >= 0 && q.answer < q.options.length, l.id + ' choice valid');
      if (q.type === 'typed') assert.ok(q.accept.length >= 1, l.id + ' typed accept');
      if (q.type === 'written') assert.ok(q.keyPoints.length >= 2 && q.model, l.id + ' written key points');
      assert.equal(Lesson.markAnswer(q, Lesson.displayAnswer(q)).correct, true, l.id + ' q' + (i + 1) + ' self-mark');
    });
  });
});

test('DT 8552 metadata survives cleaning and reaches the live lesson view', function () {
  const l = dt.find(function (x) { return x.id === 'dt8552-tolerances'; });
  assert.ok(l, 'tolerances lesson exists');
  assert.equal(l.rich, true);
  assert.equal(l.dtCourse, true);
  const e = freshEngine();
  e.startLesson({ lessonId: 'dt8552-tolerances' }, NOW + 1000);
  const v = e.lessonView(NOW + 2000);
  assert.equal(v.lessonId, 'dt8552-tolerances');
  assert.equal(v.subject, 'Design and Technology');
  assert.equal(v.levelLabel, 'GCSE 9-1');
  assert.equal(v.dtCourse, true);
  assert.equal(v.dtPaper, 1);
  assert.equal(v.dtSection, 'designing');
  assert.equal(v.schoolSubject, 'AQA Design and Technology 8552/8555');
  assert.equal(v.examBoard, 'AQA');
  assert.match(v.qualification, /8552/);
  assert.equal(v.papersLabel, 'Paper 1 · 8552');
  assert.equal(v.rich, true);
  assert.equal(v.specPoint, '3.3.8');
  assert.equal(v.questionTotal, 20, 'DT lesson opens a 20-question mastery session');
  const rec = play(freshEngine(), 'dt8552-tolerances', NOW + 5000, {});
  assert.ok(rec.record && rec.record.completed, 'rich DT lesson finishes');
  assert.ok(rec.record.pastPaper && rec.record.pastPaper.attempted >= 2, 'past paper step attempted and counted');
});

test('DT 8552 mastery sessions: all right first time finishes in 20 questions; wrong answers add new questions until mastery', function () {
  let r = play(freshEngine(), 'dt8552-gears-and-pulleys', NOW, {});
  assert.ok(r.record && r.record.completed, 'DT lesson completed');
  assert.equal(r.record.totalQuestions, 20);
  assert.equal(r.record.mastery.credited, 20);
  assert.equal(r.record.mastery.queuePending, 0);
  assert.equal(r.record.mastery.met, true);
  assert.equal(r.seenExt.length, 0, 'no extra questions when mastery met at 20');
});

test('DT 8552 mastery with wrong answers: below 80% adds new questions and finishes only at mastery', function () {
  const m = play(freshEngine(), 'dt8552-gears-and-pulleys', NOW, { wrongKeys: ['s0', 's1', 's2', 's3', 's4', 's5'] });
  assert.ok(m.record, 'DT rich lesson should finish after mastery');
  assert.equal(m.record.completed, true);
  assert.ok(m.record.totalQuestions >= 20, 'answered at least 20 questions');
  assert.ok(m.record.attempts.filter(function (a) { return !a.correct; }).length >= 6, 'wrong answers were attempted');
  assert.ok(m.record.mastery.credited >= 20, '20 correct answers credited');
  assert.equal(m.record.mastery.queuePending, 0, 'queued skills answered right twice more');
  assert.equal(m.record.mastery.met, true);
});

test('DT 8552 past paper step: all 112 lessons end with 8 real AQA 8552 questions', function () {
  const cov = PastPapers.coverage(dt);
  assert.equal(cov.bySubject['design-technology'].lessons, 112);
  assert.equal(cov.bySubject['design-technology'].withReal, 112, 'all 112 DT lessons have real AQA 8552 questions');
  assert.equal(cov.bySubject['design-technology'].originalOnly, 0, 'no DT lesson uses original questions');
  assert.equal(cov.bySubject['design-technology'].withReal + cov.bySubject['design-technology'].originalOnly, 112);
  dt.forEach(function (l) {
    const qs = PastPapers.questionsForLesson(l);
    assert.equal(qs.length, 8, l.id + ' gets 8 past-paper-step questions');
    qs.forEach(function (q) {
      assert.equal(q.real, true, l.id + ' real flag');
      assert.equal(q.board, 'AQA');
      assert.equal(q.code, '8552');
      assert.ok(q.url && q.markSchemeUrl && q.keyPoints && q.keyPoints.length);
    });
  });
  const e = freshEngine();
  e.startLesson({ lessonId: 'dt8552-tolerances' }, NOW + 1000);
  const s = e.state.activeSession.lesson;
  const l = e.getLessonById('dt8552-tolerances');
  const pp = Lesson.ensurePastPaper(s, l);
  assert.ok(pp && pp.question, 'past paper step exists');
  assert.equal(pp.question.real, true, 'DT past paper step is a real AQA 8552 question');
  assert.equal(pp.question.board, 'AQA');
  assert.equal(pp.question.code, '8552');
  const done = play(freshEngine(), 'dt8552-tolerances', NOW + 5000, {});
  assert.ok(done.record.pastPaper && done.record.pastPaper.attempted >= 8, 'past paper step records marks for 8 questions');
  assert.ok(done.record.pastPaper.maxMarks > 0, 'past paper step marks are numeric, not 0 / 0');
});

test('DT 8552 planner integration: weight 8, 9 checklist topics, trial Thu 14 Jan 2027 13:30, every lesson classifies', function () {
  const exam = Planner.EXAM_DATES.find(function (e) { return e.subject === 'design-technology'; });
  assert.ok(exam, 'DT trial exam exists');
  assert.equal(exam.y, 2027);
  assert.equal(exam.m, 0);
  assert.equal(exam.d, 14);
  assert.equal(exam.h, 13);
  assert.equal(exam.min, 30);
  assert.equal(new Date(Planner.examDate(exam)).getDate(), 14);
  assert.equal(new Date(Planner.examDate(exam)).getMonth(), 0);
  assert.equal(new Date(Planner.examDate(exam)).getFullYear(), 2027);
  assert.equal(new Date(Planner.examDate(exam)).getHours(), 13);
  assert.equal(new Date(Planner.examDate(exam)).getMinutes(), 30);
  assert.equal(exam.title, 'DT 8552');
  assert.match(exam.paper, /8552\/8555/);
  assert.equal(Planner.WEIGHTS['design-technology'], 8, 'DT weight raised from 3 to 8 for the NEA and written paper');
  assert.equal(Object.keys(Planner.WEIGHTS).reduce(function (n, k) { return n + Planner.WEIGHTS[k]; }, 0), 100, 'weights sum to 100');

  const dtTopics = Planner.CHECKLISTS['design-technology'];
  const newTopics = dtTopics.filter(function (t) { return t.dt8552; });
  assert.equal(newTopics.length, 9, 'nine 8552 DT checklist topics');
  const wanted = ['dt8552-core-technologies', 'dt8552-core-systems', 'dt8552-specialist-selection', 'dt8552-specialist-materials', 'dt8552-specialist-processes', 'dt8552-designing-research', 'dt8552-designing-ideas', 'dt8552-designing-making', 'dt8552-nea'];
  wanted.forEach(function (id) {
    const t = newTopics.find(function (x) { return x.id === id; });
    assert.ok(t, 'DT checklist topic ' + id);
    assert.equal(t.resource.type, 'lesson');
    assert.ok(dt.some(function (l) { return l.id === t.resource.lessonId; }), id + ' opens a DT course lesson');
    assert.ok(t.section && Array.isArray(t.refs) && t.refs.length, id + ' has section and spec refs');
  });
  dt.forEach(function (l) {
    const c = Planner.classifyLesson(l);
    assert.equal(c.subject, 'design-technology', l.id + ' classifies to design-technology');
    assert.ok(/^dt8552-/.test(c.topicId || ''), l.id + ' classifies to a DT 8552 checklist topic, got ' + c.topicId);
  });
  ['AQA Design and Technology 8552/8555', 'GCSE Design and Technology', 'AQA DT', '8552', '8555', '8552/8555', 'DT 8552', 'DT', 'Design and Technology'].forEach(function (alias) {
    assert.equal(Planner.normSubject(alias), 'design-technology', 'subject alias ' + alias);
  });
  assert.ok(dtTopics.some(function (t) { return t.id === 'dt-process'; }), 'legacy DT topic kept');

  const plan = Planner.buildPlan({ now: NOW });
  const blocks = plan.blocks.filter(function (b) { return b.kind === 'exam' && b.subject === 'design-technology'; });
  const newBlocks = blocks.filter(function (b) { return /^dt8552-/.test(b.topicId || ''); });
  assert.ok(newBlocks.length >= 9, 'all nine DT topics are scheduled for the trial, got ' + newBlocks.length);
  wanted.forEach(function (id) { assert.ok(blocks.some(function (b) { return b.topicId === id; }), 'scheduled DT topic ' + id); });
  newBlocks.forEach(function (b) {
    assert.equal(b.resource.type, 'lesson', b.id);
    assert.ok(dt.some(function (l) { return l.id === b.resource.lessonId; }), 'block opens a DT lesson');
    assert.ok(b.start < new Date(2027, 0, 14, 13, 30, 0).getTime(), 'DT block before the trial');
    assert.match(b.checklistNote, /AQA GCSE Design and Technology 8552\/8555/);
    assert.match(b.checklistNote, /Paper 1 written paper \+ NEA/);
    assert.match(b.checklistNote, /January trial list: Thu 14 Jan 2027 13:30/);
  });
});
