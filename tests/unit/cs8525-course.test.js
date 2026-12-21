'use strict';
/*
 * Round 12: AQA GCSE Computer Science 8525 course, 128 lessons.
 * Checks full 8525 spec coverage, CS course metadata, rich teaching,
 * full 20-question mastery sessions, C# code and table content,
 * past-paper real/fallback labels and planner integration.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Engine = require('../../src/core/engine');
const Lesson = require('../../src/core/lesson');
const Planner = require('../../src/core/planner');
const PastPapers = require('../../src/core/past-papers');
const Teaching = require('../../src/core/teaching');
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
    throw new Error('Unexpected lesson stage: ' + s.stage);
  }
  const s = e.state.activeSession ? e.state.activeSession.lesson : null;
  const view = s && s.stage === 'done' ? e.lessonView(tick()) : null;
  if (o.keepOpen) return { active: s, record: null, view: view, seenExt: seenExt };
  const rec = s && s.stage === 'done' ? e.finishLesson(tick()) : null;
  return { active: s, record: rec, view: view, seenExt: seenExt };
}

const cs = Lesson.allAvailableLessons([]).filter(function (l) { return l.csCourse === true; });

test('CS 8525 course: 128 lessons cover all 36 taught 8525 spec references in 8 sections with CS metadata', function () {
  assert.equal(cs.length, 128, 'AQA 8525 course has 128 lessons');
  const expected = ['3.1.1', '3.1.2', '3.1.3', '3.1.4',
    '3.2.1', '3.2.2', '3.2.3', '3.2.4', '3.2.5', '3.2.6', '3.2.7', '3.2.8', '3.2.9', '3.2.10', '3.2.11',
    '3.3.1', '3.3.2', '3.3.3', '3.3.4', '3.3.5', '3.3.6', '3.3.7', '3.3.8',
    '3.4.1', '3.4.2', '3.4.3', '3.4.4', '3.4.5',
    '3.5', '3.6.1', '3.6.2.1', '3.6.2.2', '3.6.3', '3.7.1', '3.7.2', '3.8'];
  const refs = new Set(cs.map(function (l) { return l.specPoint; }));
  expected.forEach(function (r) { assert.ok(refs.has(r), 'spec reference covered: ' + r); });
  assert.equal(refs.size, expected.length, 'no spec reference outside the 8525 list');
  const sections = {};
  cs.forEach(function (l) { sections[l.section] = (sections[l.section] || 0) + 1; });
  assert.deepEqual(sections, { algorithms: 15, programming: 30, data: 25, systems: 21, networks: 8, security: 11, databases: 10, ethics: 8 });
  cs.forEach(function (l) {
    assert.match(l.id, /^cs8525-/, l.id + ' id prefix');
    assert.equal(l.subject, 'Computer Science', l.id + ' subject');
    assert.equal(l.category, 'computer-science', l.id + ' category');
    assert.equal(l.level, 'GCSE', l.id + ' level');
    assert.equal(l.levelLabel, 'GCSE 9-1', l.id + ' level label');
    assert.equal(l.source, 'builtin', l.id + ' source');
    assert.equal(l.csCourse, true, l.id + ' csCourse');
    assert.equal(l.schoolSubject, 'AQA Computing 8525A', l.id + ' school subject');
    assert.equal(l.examBoard, 'AQA', l.id + ' board');
    assert.equal(l.qualification, 'AQA GCSE Computer Science 8525', l.id + ' qualification');
    assert.match(l.papersLabel, /^Paper [12]/, l.id + ' papers label');
    assert.equal(l.csPaper, l.papersLabel.indexOf('Paper 1') === 0 ? 1 : 2, l.id + ' paper number matches label');
    assert.ok(['Foundation', 'Core', 'Stretch'].includes(l.difficulty), l.id + ' difficulty band');
    assert.equal(l.difficultyLabel, l.difficulty, l.id + ' difficulty label');
    assert.ok(l.section && l.sectionTitle && l.unit === l.section, l.id + ' section metadata');
    assert.equal(l.trial, true, l.id + ' on January trial list');
    assert.equal(l.trialLabel, 'January trial list', l.id + ' trial label');
    assert.match(l.trialNote, /15 Jan 2027|AQA Computing 8525A|8525/, l.id + ' trial note');
  });
  const diffs = {};
  cs.forEach(function (l) { diffs[l.difficulty] = (diffs[l.difficulty] || 0) + 1; });
  assert.ok(diffs.Foundation >= 30 && diffs.Core >= 60 && diffs.Stretch >= 10, 'difficulty spread: ' + JSON.stringify(diffs));
});

test('CS 8525 rich lessons: 19 rich lessons have analogy, method, faded example, misconception and teach-back', function () {
  const rich = cs.filter(function (l) { return l.rich; });
  assert.equal(rich.length, 19, '19 rich lessons');
  const ids = new Set(rich.map(function (l) { return l.id; }));
  ['cs8525-binary-search', 'cs8525-binary-addition', 'cs8525-bitmap-file-size-calculations', 'cs8525-huffman-trees-codes', 'cs8525-combined-logic-circuits',
    'cs8525-compilers-interpreters-assemblers', 'cs8525-fetch-execute-cycle', 'cs8525-network-security-methods', 'cs8525-tcp-ip-model',
    'cs8525-malware-virus-trojan-spyware', 'cs8525-layered-security-exam-practice', 'cs8525-redundancy-inconsistency',
    'cs8525-privacy-vs-security', 'cs8525-environmental-impacts-e-waste'].forEach(function (id) { assert.ok(ids.has(id), 'rich lesson present: ' + id); });
  rich.forEach(function (l) {
    assert.match(l.misconception, /^cs-/, l.id + ' CS misconception id');
    assert.ok(Teaching.ruleById(l.misconception), l.id + ' misconception exists in teaching library');
    assert.ok(Array.isArray(l.teachBack) && l.teachBack.length >= 3, l.id + ' teachBack 3+');
    const st = l.steps[0];
    assert.ok(st.styles && st.styles.analogy && st.styles.formal && st.styles.plain, l.id + ' explanation styles');
    assert.ok(st.faded && st.faded.prompt && st.faded.steps && st.faded.answer, l.id + ' authored faded example');
    const qs = l.steps.map(function (s) { return s.question; }).concat([l.finalCheck]);
    assert.ok(qs.some(function (q) { return q.misconceptionId === l.misconception; }), l.id + ' question carries misconception id');
  });
});

test('every CS 8525 lesson is a full mastery session: 20 mixed questions, harder tail, self-marking consistent, C# code and tables present', function () {
  let csharpLessons = 0, tableLessons = 0;
  cs.forEach(function (l) {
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
    qs.forEach(function (q, i) {
      assert.ok(q.prompt && q.why && q.reteach, l.id + ' q' + (i + 1) + ' needs feedback');
      if (q.type === 'numeric') assert.ok(Number.isFinite(q.answer), l.id + ' numeric answer');
      if (q.type === 'choice') assert.ok(q.options.length >= 3 && q.answer >= 0 && q.answer < q.options.length, l.id + ' choice valid');
      if (q.type === 'typed') assert.ok(q.accept.length >= 1, l.id + ' typed accept');
      if (q.type === 'written') assert.ok(q.keyPoints.length >= 2 && q.model, l.id + ' written key points');
      assert.equal(Lesson.markAnswer(q, Lesson.displayAnswer(q)).correct, true, l.id + ' q' + (i + 1) + ' self-mark');
    });
    const text = JSON.stringify(l);
    if (/```csharp/.test(text)) csharpLessons++;
    if (/\| --- \|/.test(text)) tableLessons++;
  });
  assert.ok(csharpLessons >= 30, 'C# code examples in at least 30 lessons, got ' + csharpLessons);
  assert.ok(tableLessons >= 5, 'tables in at least 5 lessons, got ' + tableLessons);
});

test('CS 8525 metadata survives cleaning and reaches the live lesson view', function () {
  const l = cs.find(function (x) { return x.id === 'cs8525-binary-search'; });
  assert.ok(l, 'binary search lesson exists');
  assert.equal(l.rich, true);
  assert.equal(l.csCourse, true);
  const e = freshEngine();
  e.startLesson({ lessonId: 'cs8525-binary-search' }, NOW + 1000);
  const v = e.lessonView(NOW + 2000);
  assert.equal(v.lessonId, 'cs8525-binary-search');
  assert.equal(v.subject, 'Computer Science');
  assert.equal(v.levelLabel, 'GCSE 9-1');
  assert.equal(v.csCourse, true);
  assert.equal(v.schoolSubject, 'AQA Computing 8525A');
  assert.equal(v.examBoard, 'AQA');
  assert.match(v.qualification, /8525/);
  assert.match(v.papersLabel, /^Paper [12]/);
  assert.equal(v.rich, true);
  assert.match(v.specPoint, /^3\./);
  assert.equal(v.questionTotal, 20, 'CS lesson opens a 20-question mastery session');
  const rec = play(freshEngine(), 'cs8525-binary-search', NOW + 5000, {});
  assert.ok(rec.record && rec.record.completed, 'rich CS lesson finishes');
  assert.ok(rec.record.pastPaper && rec.record.pastPaper.attempted >= 2, 'past paper step attempted and counted');
});

test('CS 8525 mastery sessions: all right finishes at 20; misses add new questions until mastery', function () {
  let e = freshEngine();
  const p = play(e, 'cs8525-binary-search', NOW, {});
  assert.ok(p.record, 'CS lesson should finish');
  assert.equal(p.record.completed, true);
  assert.equal(p.record.totalQuestions, 20);
  assert.equal(p.record.firstTryCorrect, 20);
  assert.equal(p.record.mastery.credited, 20);
  assert.equal(p.record.mastery.queuePending, 0);
  assert.equal(p.record.mastery.met, true);
  assert.equal(p.seenExt.length, 0, 'no extra questions when mastery met at 20');

  e = freshEngine();
  const m = play(e, 'cs8525-robust-secure-programming', NOW, { wrongKeys: ['s0', 's1', 's2', 's3', 's4', 's5'] });
  assert.ok(m.record, 'CS rich lesson should finish after mastery');
  assert.equal(m.record.completed, true);
  assert.ok(m.record.totalQuestions >= 20, 'answered at least 20 questions');
  assert.ok(m.record.attempts.filter(function (a) { return !a.correct; }).length >= 6, 'wrong answers were attempted');
  assert.ok(m.record.mastery.credited >= 20, '20 correct answers credited');
  assert.equal(m.record.mastery.queuePending, 0, 'queued skills answered right twice more');
  assert.equal(m.record.mastery.met, true);
});

test('CS 8525 past paper step: all 128 lessons end with 8 real AQA/OCR questions', function () {
  const cov = PastPapers.coverage(cs);
  assert.equal(cov.bySubject['computer-science'].lessons, 128);
  assert.equal(cov.bySubject['computer-science'].withReal, 128, 'all 128 CS lessons have real questions');
  assert.equal(cov.bySubject['computer-science'].originalOnly, 0, 'no CS lesson uses original questions');
  assert.equal(cov.bySubject['computer-science'].withReal + cov.bySubject['computer-science'].originalOnly, 128);
  // Real question mapped to units lesson and to binary search lesson.
  const units = cs.find(function (l) { return l.id === 'cs8525-comparing-file-units'; });
  const uq = PastPapers.questionsForLesson(units);
  assert.ok(uq.some(function (q) { return q.real && q.id === 'cs-aqa-85252-jun2023-q4'; }), 'file units lesson has the real AQA 8525 units question');
  const bs = cs.find(function (l) { return l.id === 'cs8525-binary-search'; });
  const bq = PastPapers.questionsForLesson(bs);
  assert.ok(bq.some(function (q) { return q.real && q.id === 'cs-ocr-j27702-jun2022-q3b'; }), 'binary search lesson has the real OCR J277 question');
  // Every lesson, including topics without a direct lesson-id mapping, gets 8 real questions.
  const fallback = cs.find(function (l) { return l.id === 'cs8525-fetch-execute-cycle'; });
  const fq = PastPapers.questionsForLesson(fallback);
  assert.equal(fq.length, 8, 'fetch-execute lesson has 8 real questions');
  assert.equal(fq.filter(function (q) { return q.real; }).length, 8, 'fetch-execute lesson uses only real questions');
  fq.forEach(function (q) {
    assert.equal(q.real, true);
    assert.match(q.board, /AQA|OCR/);
    assert.ok(q.url && q.markSchemeUrl && (q.questionType === 'numeric' ? Number.isFinite(Number(q.answer)) : q.keyPoints && q.keyPoints.length));
  });
  // Engine past paper step carries real flag and labels.
  const e = freshEngine();
  e.startLesson({ lessonId: 'cs8525-comparing-file-units' }, NOW + 1000);
  const s = e.state.activeSession.lesson;
  const l = e.getLessonById('cs8525-comparing-file-units');
  const pp = Lesson.ensurePastPaper(s, l);
  assert.ok(pp && pp.question, 'past paper step exists');
  assert.equal(pp.question.real, true, 'mapped lesson past paper question is real');
  assert.match(pp.question.paperTitle, /AQA GCSE Computer Science/);
  const fallbackEngine = freshEngine();
  fallbackEngine.startLesson({ lessonId: 'cs8525-fetch-execute-cycle' }, NOW + 1000);
  const fs = fallbackEngine.state.activeSession.lesson;
  const fl = fallbackEngine.getLessonById('cs8525-fetch-execute-cycle');
  const fpp = Lesson.ensurePastPaper(fs, fl);
  assert.equal(fpp.question.real, true, 'unmapped lesson uses a real same-subject question');
  assert.match(fpp.question.board, /AQA|OCR/);
});

test('lesson summary after the past paper step reads the past paper summary counts, not the true/false view flag', function () {
  const open = play(freshEngine(), 'cs8525-binary-search', NOW, { keepOpen: true });
  assert.ok(open.active && open.active.stage === 'done', 'lesson reaches done stage');
  const v = open.view;
  assert.ok(v && v.pastPaperSummary, 'lesson view includes the past paper summary');
  const sum = v.pastPaperSummary;
  assert.equal(v.pastPaper.attempted, true, 'live past paper view attempted flag is boolean true at done');
  assert.equal(sum.total, v.pastPaper.total, 'summary total matches question count');
  assert.ok(sum.total >= 2, 'at least two past paper questions');
  assert.equal(sum.attempted, sum.total, 'all past paper questions attempted');
  assert.equal(typeof sum.attempted, 'number', 'attempted count is a number, not true');
  assert.ok(sum.maxMarks > 0, 'summary has mark-scheme total marks');
  assert.equal(sum.awarded, sum.maxMarks, 'all correct answers get full marks');
  assert.equal(sum.questions.length, sum.total);
  sum.questions.forEach(function (q) {
    assert.equal(q.attempted, true);
    assert.equal(q.awarded, q.total, 'each question shows its marks');
    assert.ok(q.total > 0);
  });
  assert.equal(open.record, null, 'summary checked before finishing');
  const p = play(freshEngine(), 'cs8525-binary-search', NOW, {});
  assert.equal(p.record.pastPaper.attempted, p.record.pastPaper.total);
  assert.equal(p.record.pastPaper.awarded, p.record.pastPaper.maxMarks);
});

test('CS 8525 planner: trial date and weight, 8 new checklist topics, blocks, aliases and classification', function () {
  const exam = Planner.EXAM_DATES.find(function (x) { return x.subject === 'computer-science'; });
  assert.ok(exam, 'CS exam in planner');
  assert.equal(new Date(Planner.examDate(exam)).getDate(), 15);
  assert.equal(new Date(Planner.examDate(exam)).getMonth(), 0);
  assert.equal(new Date(Planner.examDate(exam)).getFullYear(), 2027);
  assert.equal(new Date(Planner.examDate(exam)).getHours(), 9);
  assert.equal(exam.title, 'Computing 8525A');
  assert.match(exam.paper, /Paper 1 \/ Paper 2/);
  assert.match(exam.paper, /C# examples/);
  assert.ok(Planner.WEIGHTS['computer-science'] >= 8, 'CS has real planner weight, got ' + Planner.WEIGHTS['computer-science']);
  assert.equal(Object.keys(Planner.WEIGHTS).reduce(function (n, k) { return n + Planner.WEIGHTS[k]; }, 0), 100, 'weights sum to 100');

  const csTopics = Planner.CHECKLISTS['computer-science'];
  const newTopics = csTopics.filter(function (t) { return t.cs8525; });
  assert.equal(newTopics.length, 8, 'eight 8525 CS checklist topics');
  const wanted = ['cs8525-algorithms', 'cs8525-programming', 'cs8525-data', 'cs8525-systems', 'cs8525-networks', 'cs8525-security', 'cs8525-databases', 'cs8525-ethics'];
  wanted.forEach(function (id) {
    const t = newTopics.find(function (x) { return x.id === id; });
    assert.ok(t, 'CS checklist topic ' + id);
    assert.equal(t.resource.type, 'lesson');
    assert.ok(cs.some(function (l) { return l.id === t.resource.lessonId; }), id + ' opens a CS course lesson');
    assert.ok(t.section && cs.some(function (l) { return l.section === t.section && l.id === t.resource.lessonId; }), id + ' linked lesson is in its section');
  });
  cs.forEach(function (l) {
    const c = Planner.classifyLesson(l);
    assert.equal(c.subject, 'computer-science', l.id + ' classifies to computer-science');
    assert.equal(c.topicId, 'cs8525-' + l.section, l.id + ' classifies to its section checklist topic');
  });
  ['AQA Computing 8525A', 'Computing 8525A', '8525A', '8525', 'AQA Computer Science', 'AQA Computing', 'Computing'].forEach(function (alias) {
    assert.equal(Planner.normSubject(alias), 'computer-science', 'subject alias ' + alias);
  });
  // Legacy CS checklist topics stay.
  assert.ok(csTopics.some(function (t) { return t.id === 'cs-loops'; }), 'legacy CS topic kept');
  assert.ok(csTopics.some(function (t) { return t.id === 'cs-sql'; }), 'legacy SQL topic kept');

  const plan = Planner.buildPlan({ now: NOW });
  const blocks = plan.blocks.filter(function (b) { return b.kind === 'exam' && b.subject === 'computer-science'; });
  const newBlocks = blocks.filter(function (b) { return /^cs8525-/.test(b.topicId || ''); });
  assert.ok(newBlocks.length >= 8, 'all eight CS topics are scheduled for the trial, got ' + newBlocks.length);
  wanted.forEach(function (id) { assert.ok(blocks.some(function (b) { return b.topicId === id; }), 'scheduled CS topic ' + id); });
  newBlocks.forEach(function (b) {
    assert.equal(b.resource.type, 'lesson', b.id);
    assert.ok(cs.some(function (l) { return l.id === b.resource.lessonId; }), 'block opens a CS lesson');
    assert.ok(b.start < new Date(2027, 0, 15, 9, 0, 0).getTime(), 'CS block before the trial');
    assert.match(b.checklistNote, /AQA GCSE Computer Science 8525 \(school: AQA Computing 8525A\)/);
    assert.match(b.checklistNote, /Paper 1 \/ Paper 2/);
    assert.match(b.checklistNote, /C# examples/);
    assert.match(b.checklistNote, /January trial list/);
  });
  assert.ok(newBlocks.some(function (b) { return /Rich teaching/.test(b.checklistNote || ''); }), 'rich CS topics show rich note');
  const first = newBlocks[0];
  const e = freshEngine();
  e.startLesson({ lessonId: first.resource.lessonId }, NOW + 1000);
  const v = e.lessonView(NOW + 2000);
  assert.equal(v.lessonId, first.resource.lessonId);
  assert.equal(v.csCourse, true);
  assert.equal(v.levelLabel, 'GCSE 9-1');
  assert.equal(v.questionTotal, 20);
});
