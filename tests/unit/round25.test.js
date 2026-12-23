'use strict';
/*
 * Round 25 regression tests: shared zero-knowledge playtest fixes and the four
 * coverage gaps (4SP1/01 listening, 4EA1 Paper 3 coursework, Klara and the Sun
 * label, 8552 NEA written-paper replacement).
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const Tutor = require('../../src/core/ask-tutor');
const Bank = require('../../src/core/lesson-bank');
const Lesson = require('../../src/core/lesson');
const PastPapers = require('../../src/core/past-papers');

const RAW = {};
for (const r of Bank.allLessons()) RAW[r.id] = r;
function lesson(id) {
  assert.ok(RAW[id], 'missing built-in lesson ' + id);
  return Lesson.cleanLesson(RAW[id], { source: 'builtin' });
}

test('Round 25: Ask tutor gives a full explanation from the current step, not a refusal or a later step', () => {
  const ids = [
    'biology-course-pathogens',
    'chemistry-course-other-electrolysis-half-equations',
    'maths4ma1-completing-the-square',
    'fsmq-algebra-notation',
    'geography-course-coastal-waves',
    'dt8552-levers-and-moments'
  ];
  for (const id of ids) {
    const l = lesson(id);
    const step = l.steps[0];
    const r = Tutor.ask('I do not understand this at all, please explain from the start', l, { stage: 'question', stepIndex: 0 });
    assert.equal(r.ok, true, id + ' must answer the from-start request');
    assert.equal(r.kind, 'explanation', id + ' full explanation kind');
    assert.equal(r.stepIndex, 0, id + ' must stay on the current step');
    assert.match(r.title, /Explaining from the start/i);
    assert.ok(r.answer.includes(step.teach.slice(0, 40)), id + ' explanation includes the current step teaching');
    assert.equal(r.example, step.example, id + ' includes the current step worked example');
    assert.match(r.answer, /step 1|current|This screen asks/i);
  }
});

test('Round 25: Give me a hint uses the current question hint and never the old generic template', () => {
  const ids = [
    ['biology-course-pathogens', 'It causes disease.'],
    ['chemistry-course-states-particles', 'Think about the description: Particles packed closely in a fixed regular arrangement that vibrate about fixed positions. Which key term matches it?'],
    ['maths4ma1-completing-the-square', 'Halve 10 and subtract 5^2.'],
    ['fsmq-algebra-notation', 'Look at the number in front of x.'],
    ['geography-course-coastal-waves', 'Think about which flow is stronger.']
  ];
  for (const [id, expected] of ids) {
    const l = lesson(id);
    const q = l.steps[0].question;
    const r = Tutor.ask('Give me a hint', l, { stage: 'question', stepIndex: 0 });
    assert.equal(r.ok, true, id + ' hint ok');
    assert.equal(r.kind, 'hint', id + ' hint kind');
    assert.equal(r.hint, q.hint, id + ' uses the question own hint field');
    assert.equal(r.hint, expected, id + ' expected hint text');
    assert.doesNotMatch(r.answer, /Guiding question: what is the first thing the lesson says to notice/i);
    assert.ok(!Lesson.normalizeText(r.hint).includes(Lesson.normalizeText(Lesson.displayAnswer(q))) || q.hint.length < 4, id + ' hint does not leak the answer');
  }
});

test('Round 25: wrong-answer feedback state keeps a reason and the UI shows why it is not right yet', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'renderer', 'ui-actions.js'), 'utf8');
  assert.match(src, /data-why-wrong/, 'wrong feedback renders a why-this-is-wrong block');
  assert.match(src, /Why this is not right yet/, 'wrong feedback has a plain label');
  assert.match(src, /const whyWrongHtml = \(!fb\.correct && !fb\.revealed && fb\.why\)/, 'wrong feedback uses fb.why before the answer is revealed');
  assert.match(src, /Re-teach this exact step/, 'wrong feedback labels the exact re-teach');

  // Check a real wrong answer still carries the specific reason, and no longer
  // carries the old generic re-teach sentence.
  const l = lesson('maths4ma1-completing-the-square');
  const session = Lesson.createSession(l, Date.now());
  session.stage = 'question';
  session.stepIndex = 0;
  session.questionsSeen = 1;
  const q = l.steps[0].question;
  const fb = Lesson.submitAnswer(session, l, 'zzz definitely wrong', Date.now() + 1000);
  assert.equal(fb.correct, false);
  assert.equal(fb.revealed, false, 'answer is still hidden on first wrong try');
  assert.ok(fb.why && fb.why.length > 10, 'feedback carries the specific why');
  assert.doesNotMatch(fb.reteach, /Go back to the worked example for .* follow each step/i);
});

test('Round 25: fallback re-teach wording is specific and English no longer says model paragraph for short answers', () => {
  const oldGeneric = /follow each step, then use the key idea from the explanation/i;
  const oldEnglish = /model paragraph and sentence starters to rebuild your answer/i;
  for (const r of Bank.allLessons()) {
    const l = Lesson.cleanLesson(r, { source: 'builtin' });
    const questions = (l.steps || []).map(s => s.question).concat(l.finalCheck ? [l.finalCheck] : []);
    for (const q of questions) {
      if (!q || !q.reteach) continue;
      assert.doesNotMatch(q.reteach, oldGeneric, l.id + ' still has old generic re-teach');
      assert.doesNotMatch(q.reteach, oldEnglish, l.id + ' still has old English re-teach wording');
    }
  }
  const eng = lesson('english-language-course-comprehension-retrieval');
  assert.match(eng.steps[0].question.reteach, /worked example|Key idea/i);
  assert.ok(eng.steps[0].question.reteach.length > 30);
});

test('Round 25: worked examples show the skipped lines and no longer copy the first question', () => {
  const balancing = lesson('chemistry-course-formulae-balancing-equations');
  assert.match(balancing.steps[0].example, /2H2 \+ O2 -> 2H2O/);
  assert.match(balancing.steps[0].example, /simplest whole-number ratio is 2:1:2/);
  assert.doesNotMatch(balancing.steps[0].example, /Dividing coefficients by 2 gives the simplest ratio/);

  const half = lesson('chemistry-course-other-electrolysis-half-equations');
  assert.match(half.steps[0].example, /2Cu2\+ \+ 4e- -> 2Cu/);
  assert.match(half.steps[0].example, /2Cu2\+ \+ 2H2O -> 2Cu \+ O2 \+ 4H\+/);

  const square = lesson('maths4ma1-completing-the-square');
  assert.match(square.steps[0].example, /\(x \+ 3\)\(x \+ 3\)/);
  assert.match(square.steps[0].example, /3\^2/);

  const reverse = lesson('maths4ma1-reverse-percentages');
  const firstQ = reverse.steps[0].question.prompt;
  assert.match(reverse.steps[0].example, /£54/);
  assert.doesNotMatch(firstQ, /£54/, 'first question must not be the worked example number');
  assert.match(firstQ, /£78/);

  const levers = lesson('dt8552-levers-and-moments');
  assert.match(levers.steps[0].example, /6 N x 2 cm = 12 N cm/);
  assert.match(levers.steps[0].example, /12 ÷ 4 = 3 N/);

  const systems = lesson('dt8552-systems-input-process-output');
  assert.match(systems.steps[0].example, /Feedback arrow/);
  assert.match(systems.steps[0].example, /wheel encoder/i);
});

test('Round 25: FSMQ lessons show the OCR FSMQ 6993 badge, not 4MA1 Higher', () => {
  const fsmq = lesson('fsmq-algebra-notation');
  assert.equal(fsmq.category, 'fsmq');
  assert.equal(fsmq.fsmqCourse, true);
  assert.notEqual(fsmq.mathsCourse, true);
  assert.equal(Lesson.courseBadge(fsmq), 'OCR FSMQ 6993');
  const maths = lesson('maths4ma1-completing-the-square');
  assert.equal(maths.mathsCourse, true);
  assert.equal(Lesson.courseBadge(maths), '4MA1 Higher');
  const ui = fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'renderer', 'ui-core.js'), 'utf8');
  assert.match(ui, /courseBadge\(l\)/);
  assert.match(ui, /OCR FSMQ 6993/);
});

test('Round 25: Spanish 4SP1/01 listening gap is closed with a real transcript and an audio-not-included note', () => {
  const q = PastPapers.ALL_QUESTIONS.find(x => x.id === 'spa-4sp1-jun2024-q3-listening');
  assert.ok(q, 'listening question exists');
  assert.equal(q.real, true);
  assert.equal(q.code, '4SP1');
  assert.equal(q.paperCode, '4SP1/01');
  assert.equal(q.session, 'Jun 2024');
  assert.equal(q.questionRef, 'Q3');
  assert.match(q.prompt, /read-aloud listening task/i);
  assert.match(q.prompt, /real exam plays an audio recording/i);
  assert.match(q.prompt, /OnTask has no audio file/i);
  assert.match(q.listening.transcript, /Soy Isabel\. Tengo que comprar un regalo para mi hermana/);
  assert.match(q.listening.transcript, /cuesta 150 euros/);
  assert.equal(q.listening.kind, 'read-aloud');
  assert.ok(q.listening.spokenCheck.length >= 4, 'spoken-aloud key phrase check');
  assert.match(q.listening.note, /real exam has an audio recording/i);
  assert.match(q.listening.note, /no audio file/i);
  assert.match(q.markSchemeUrl, /4sp1-01-rms-20240822\.pdf$/);
  assert.equal(q.keyPoints.length, 6);
  assert.match(q.model, /mi hermana/);
  assert.match(q.model, /150 euros/);
  for (const id of ['spanish-course-b01-listening-practice-1', 'spanish-course-b02-listening-practice-2']) {
    const l = lesson(id);
    const qs = PastPapers.questionsForLesson(l);
    assert.ok(qs.some(x => x.id === q.id), id + ' includes the real 4SP1/01 listening question');
    assert.ok(PastPapers.isRecentExactQuestion(q, l), id + ' counts as recent exact-course 4SP1');
  }
});

test('Round 25: 4EA1 Paper 3 lessons state coursework and have no written-paper questions', () => {
  for (const id of ['english-language-course-p3-coursework-poetry-prose', 'english-language-course-p3-coursework-imaginative']) {
    const l = lesson(id);
    assert.match(l.summary, /coursework/i);
    assert.match(l.summary, /no written-paper exam questions/i);
    assert.match(l.steps[0].teach, /Paper 3 is coursework, not a written examination/i);
    assert.match(l.steps[0].teach, /no written-paper past questions/i);
    for (const q of PastPapers.questionsForLesson(l)) {
      assert.equal(q.real, true, id + ' uses real questions');
      assert.ok(q.code === '4EA1' && /^4EA1\/0[12]$/.test(q.paperCode), id + ' uses 4EA1 Paper 1 or Paper 2 same-skill questions, got ' + q.paperCode);
      assert.ok(!/4EA1\/03/.test(q.paperCode || ''), id + ' does not label any question as Paper 3 written paper');
    }
  }
});

test('Round 25: Klara and the Sun stays labelled as not a past paper after checking 2019-2022', () => {
  const l = lesson('english-literature-course-klara-context');
  assert.match(l.summary, /new 4ET1 set text/i);
  assert.match(l.summary, /not labelled as a past paper/i);
  assert.match(l.steps[0].teach, /no 2019–2025 4ET1 past-paper question exists/i);
  assert.match(l.steps[0].teach, /not a past paper/i);
  const klaraQs = PastPapers.ALL_QUESTIONS.filter(q => q.real && /Klara and the Sun/i.test(q.prompt || ''));
  assert.equal(klaraQs.length, 0, 'no real past-paper question is claimed for Klara and the Sun');
  const gap = require('../../src/core/past-papers-data/recent-english').GAPS.find(g => g.topic.indexOf('Klara') >= 0);
  assert.ok(gap, 'coverage gap note exists');
  assert.match(gap.reason, /no Klara question is claimed/i);
  assert.ok(Array.isArray(gap.lessons) && gap.lessons.length >= 1);
});

test('Round 25: 8552 NEA lessons say the NEA has no written paper and use real written-paper theory questions', () => {
  const ids = ['dt8552-nea-overview-8552', 'dt8552-nea-documentation-and-evidence', 'dt8552-nea-final-evaluation-and-improvements'];
  const expected = ['dt-8552-jun2024-q01', 'dt-8552-jun2024-q02', 'dt-8552-jun2024-q05', 'dt-8552-jun2025-q11', 'dt-8552-jun2025-q13', 'dt-8552-jun2025-q14-1', 'dt-8552-jun2025-q15', 'dt-8552-jun2025-q19'];
  for (const id of ids) {
    const l = lesson(id);
    assert.match(l.summary, /NEA has no written paper/i);
    assert.match(l.steps[0].teach, /NEA has no written paper/i);
    assert.match(l.steps[0].teach, /teacher-assessed coursework/i);
    const qs = PastPapers.questionsForLesson(l);
    assert.equal(qs.length, 8, id + ' has 8 past-paper questions');
    assert.deepEqual(qs.map(q => q.id).sort(), expected.slice().sort(), id + ' uses the targeted real 8552 written-paper theory questions');
    for (const q of qs) {
      assert.equal(q.real, true, id + ' uses real questions');
      assert.equal(q.code, '8552');
      assert.equal(q.paperCode, '8552/W', id + ' questions are from the written paper');
      assert.ok(PastPapers.isRecentExactQuestion(q, l), id + ' recent exact-course question');
    }
  }
});

test('Round 25: coverage report records that all four gaps are closed or keep the honest label', () => {
  const md = fs.readFileSync(path.join(__dirname, '..', '..', 'docs', 'real-questions-coverage.md'), 'utf8');
  assert.match(md, /read-aloud listening task/i);
  assert.match(md, /real exam has an audio recording/i);
  assert.match(md, /no audio file or fake audio was added/i);
  assert.match(md, /NEA has no written paper/i);
  assert.match(md, /Paper 3 is internally assessed coursework and has no external written paper/i);
  assert.match(md, /2021 and 2022 4ET1\/01 papers were checked/i);
  assert.match(md, /no Klara question is claimed|not with a Klara question/i);
});
