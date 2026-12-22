const PP = require('./past-paper-helpers');
'use strict';
/*
 * Lesson engine and built-in bank tests. Covers bank integrity across subjects,
 * topic-to-lesson matching, level handling, all four question types, marking,
 * wrong-answer re-teaching, retries, reveal, recap, final check, summary,
 * custom class lessons and class-pack carrying.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Engine = require('../../src/core/engine');
const Lesson = require('../../src/core/lesson');
const Bank = require('../../src/core/lesson-bank');

const NOW = new Date(2026, 11, 17, 9, 0, 0).getTime();
const MIN = 60000;

function fresh() {
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  return e;
}
function wrongAnswerFor(q) {
  q = Lesson.normalizeQuestion(q);
  if (q.type === 'choice') return 'zzz wrong choice';
  if (q.type === 'numeric') return String((Number.isFinite(q.answer) ? q.answer : 0) + 987654);
  if (q.type === 'typed') return 'zzz completely wrong';
  return 'idk';
}
function playLesson(e, lesson, startAt) {
  const times = { t: startAt || NOW };
  const tick = () => { times.t += 1000; return times.t; };
  e.startLesson({ lessonId: lesson.id }, tick());
  let guard = 0;
  while (e.state.activeSession && e.state.activeSession.mode === 'lesson' && guard++ < 600) {
    const s = e.state.activeSession.lesson;
    if (s.stage === 'done') break;
    if (s.stage === 'teach' || s.stage === 'recap') e.advanceLesson(tick());
    else if (s.stage === 'question' || s.stage === 'final') {
      const q = Lesson.currentQuestion(s, e.getLessonById(lesson.id));
      e.submitLessonAnswer(Lesson.displayAnswer(q), tick());
    } else if (s.stage === 'feedback' || s.stage === 'finalFeedback') e.advanceLesson(tick());
    else if (s.stage === 'pastpaper') PP.playPastPaper(e, lesson.id, tick);
    else break;
  }
  return e.finishLesson(tick());
}

test('built-in bank has real lessons across at least 15 subjects and 7 subject groups', () => {
  const all = Bank.allLessons();
  assert.ok(all.length >= 29, 'expected at least 29 built-in lessons, got ' + all.length);
  const ids = new Set(); const categories = new Set(); const subjects = new Set();
  const types = new Set();
  for (const raw of all) {
    const l = Lesson.cleanLesson(raw, { source: 'builtin' });
    assert.ok(l.id && !ids.has(l.id), 'duplicate or missing id: ' + l.id); ids.add(l.id);
    categories.add(l.category); subjects.add(l.subject);
    assert.ok(['KS3', 'GCSE', 'A'].includes(l.level), l.id + ' has invalid level ' + l.level);
    assert.ok(l.title && l.subject && l.summary && l.keywords.length, l.id + ' needs title, subject, summary and keywords');
    assert.ok(l.steps.length >= 2, l.id + ' should have at least 2 teaching steps');
    if (l.proofTrack) {
      assert.ok(l.minQuestions >= (/^imo-sl-extra-/.test(l.id) ? 3 : 4) && l.steps.length + 1 >= l.minQuestions, l.id + ' proof session should have 3 or 4 written questions');
      assert.ok(l.estimatedMin >= 45 && l.estimatedMin <= 120, l.id + ' proof session should expect 45 to 120 minutes');
    } else if (l.category === 'fsmq' || l.mathsCourse) {
      assert.ok(l.minQuestions >= 4 && l.steps.length + 1 === l.minQuestions, l.id + ' maths/FSMQ mastery session must not pad: target = steps + final');
      assert.ok(l.estimatedMin >= 20 && l.estimatedMin <= 30, l.id + ' should expect 20 to 30 minutes');
    } else if (l.sourceOnly) {
      assert.ok(l.minQuestions >= 3 && l.minQuestions <= 6 && l.steps.length + 1 === l.minQuestions, l.id + ' sourced session should have 3 to 6 real questions');
      assert.ok(l.estimatedMin >= 20 && l.estimatedMin <= 30, l.id + ' sourced session should expect 20 to 30 minutes');
    } else {
      assert.ok(l.minQuestions >= 12 && l.steps.length + 1 >= l.minQuestions, l.id + ' should be a full session');
      assert.ok(l.estimatedMin >= 20 && l.estimatedMin <= 30, l.id + ' should expect 20 to 30 minutes');
    }
    for (const s of l.steps) {
      assert.ok(s.title && s.teach.length > 30, l.id + ': step needs a title and real teaching text');
      assert.ok(s.example.length > 10, l.id + ': step needs a worked example');
      assert.ok(s.question.prompt && s.question.why && s.question.reteach, l.id + ': question needs prompt, why and reteach');
      types.add(s.question.type);
      if (s.question.type === 'written') assert.ok(s.question.keyPoints.length >= 2, l.id + ': written question needs key points');
      if (s.question.type === 'choice') assert.ok(s.question.options.length >= 2, l.id + ': choice needs options');
    }
    assert.ok((l.recap && l.recap.points.length >= 2), l.id + ': needs a recap');
    assert.ok(l.finalCheck.prompt && l.finalCheck.why && l.finalCheck.reteach, l.id + ': needs a final check');
    types.add(l.finalCheck.type);
  }
  for (const cat of ['maths', 'sciences', 'english', 'history', 'geography', 'computing', 'languages']) {
    assert.ok(categories.has(cat), 'missing category ' + cat);
  }
  assert.ok(subjects.size >= 10, 'expected at least 10 distinct subject names, got ' + subjects.size);
  assert.ok(all.length >= 15, 'expected at least 15 lessons across the subjects');
  assert.ok(all.filter(l => l.level === 'A').length >= 3, 'expected A level lessons');
  assert.ok(all.filter(l => l.level === 'KS3').length >= 6, 'expected KS3 lessons');
  assert.ok(all.filter(l => l.level === 'GCSE').length >= 12, 'expected GCSE lessons');
  for (const t of ['numeric', 'typed', 'choice', 'written']) assert.ok(types.has(t), 'bank should include ' + t + ' questions');
});

test('the six example topics resolve to the right lesson and level', () => {
  const all = Lesson.allAvailableLessons([]);
  const cases = [
    ['GCSE chemistry moles', 'science-chemistry-moles-gcse', 'GCSE'],
    ['fractions', 'maths-fractions-gcse', 'GCSE'],
    ['Spanish preterite', 'languages-spanish-preterite-gcse', 'GCSE'],
    ['the causes of World War One', 'history-ww1-causes-gcse', 'GCSE'],
    ['Python loops', 'computing-python-loops-gcse', 'GCSE'],
    ['BMO1 number theory', 'maths-bmo-number-theory-a', 'A']
  ];
  for (const [query, id, level] of cases) {
    const res = Lesson.resolveTopic(all, query, 'GCSE');
    assert.equal(res.ok, true, 'no match for ' + query);
    assert.equal(res.lesson.id, id, query + ' matched ' + res.lesson.id);
    assert.equal(res.lesson.level, level, query + ' level');
    assert.ok(res.lesson.steps.length >= 2);
  }
});

test('level picker defaults to GCSE, reads level from the topic and falls back clearly', () => {
  const all = Lesson.allAvailableLessons([]);
  assert.equal(Lesson.normLevel(undefined), 'GCSE');
  assert.equal(Lesson.normLevel('nonsense'), 'GCSE');
  assert.equal(Lesson.resolveTopic(all, 'fractions', 'KS3').lesson.id, 'maths-fractions-ks3');
  assert.equal(Lesson.resolveTopic(all, 'fractions', 'GCSE').lesson.id, 'maths-fractions-gcse');
  const explicit = Lesson.resolveTopic(all, 'GCSE chemistry moles', 'KS3');
  assert.equal(explicit.lesson.level, 'GCSE');
  assert.equal(explicit.explicitLevel, true);
  assert.match(explicit.note, /GCSE/);
  const fallback = Lesson.resolveTopic(all, 'Python loops', 'A');
  assert.equal(fallback.ok, true);
  assert.equal(fallback.lesson.level, 'GCSE');
  assert.equal(fallback.levelFallback, true);
  assert.match(fallback.note, /Showing the GCSE version/);
  assert.match(fallback.note, /no A level lesson/);
  const k = Lesson.resolveTopic(all, 'quadratic equations', 'KS3');
  assert.equal(k.ok, true);
  assert.match(k.note, /KS3/);
  const none = Lesson.resolveTopic(all, 'zzzqxj qqqvbn', 'GCSE');
  assert.equal(none.ok, false);
  assert.match(none.error, /No built-in lesson matches/);
  assert.equal(Lesson.resolveTopic(all, '   ', 'GCSE').ok, false);
});

test('answers are marked by the app for numeric, typed, choice and written questions', () => {
  // Numeric: tolerance, fractions, units and junk
  const num = { type: 'numeric', prompt: 'How many moles?', answer: 0.5, tolerance: 0.01, unit: 'mol', why: 'n = m / Mr', reteach: 'Try m / Mr again.' };
  assert.equal(Lesson.markAnswer(num, '0.5').correct, true);
  assert.equal(Lesson.markAnswer(num, '1/2').correct, true);
  assert.equal(Lesson.markAnswer(num, '0.505 mol').correct, true);
  assert.equal(Lesson.markAnswer(num, '0.51').correct, true);
  assert.equal(Lesson.markAnswer(num, '0.6').correct, false);
  assert.equal(Lesson.markAnswer(num, 'half').correct, false);
  assert.match(Lesson.markAnswer(num, 'half').result.reteach, /Try/);
  // Typed: case, punctuation and spacing are forgiving; wrong is wrong
  const typed = { type: 'typed', prompt: 'Name the gas', accept: ['oxygen', 'O2'], why: 'It is released.', reteach: 'Think of the waste gas.' };
  assert.equal(Lesson.markAnswer(typed, ' Oxygen ').correct, true);
  assert.equal(Lesson.markAnswer(typed, 'o2').correct, true);
  assert.equal(Lesson.markAnswer(typed, 'Oxygen.').correct, true);
  assert.equal(Lesson.markAnswer(typed, 'nitrogen').correct, false);
  assert.equal(Lesson.markAnswer(typed, 'oxygn').nearMiss, true);
  // Multiple choice: index or text
  const choice = { type: 'choice', prompt: 'Pick one', options: ['Mitochondria', 'Chloroplast', 'Nucleus'], answer: 1, why: 'Chloroplasts absorb light.', reteach: 'Where is chlorophyll?' };
  assert.equal(Lesson.markAnswer(choice, '1').correct, true);
  assert.equal(Lesson.markAnswer(choice, 'chloroplast').correct, true);
  assert.equal(Lesson.markAnswer(choice, '0').correct, false);
  // Written: mark scheme key points and a minimum of three words
  const written = { type: 'written', prompt: 'Explain', keyPoints: [{ label: 'more particles', any: ['more particles', 'particle count'] }, { label: 'higher pressure', any: ['pressure increases', 'higher pressure'] }], minPoints: 2, why: 'More collisions.', reteach: 'Think about collisions.' };
  const good = Lesson.markAnswer(written, 'There are more particles so the pressure increases inside the box.');
  assert.equal(good.correct, true);
  assert.equal(good.result.pointsHit.length, 2);
  const partial = Lesson.markAnswer(written, 'There are more particles in the box now.');
  assert.equal(partial.correct, false);
  assert.equal(partial.result.pointsHit.length, 1);
  assert.equal(partial.result.pointsMissed.length, 1);
  const shortQ = { type: 'written', prompt: 'One word?', keyPoints: [{ label: 'energy', any: ['energy'] }], minPoints: 1, why: 'Energy is transferred.', reteach: 'Think of what is transferred.' };
  assert.equal(Lesson.markAnswer(shortQ, 'energy').correct, false, 'a one-word answer should not pass the 3-word minimum');
  assert.equal(Lesson.markAnswer(shortQ, 'energy is transferred').correct, true);
  assert.equal(Lesson.markAnswer(written, '').correct, false);
});

test('wrong answer re-teaches another way, hides the answer, retries, then reveals on the third try', () => {
  const e = fresh();
  const lesson = e.resolveLesson('GCSE chemistry moles', 'GCSE').lesson;
  e.startLesson({ topic: 'GCSE chemistry moles', level: 'GCSE' }, NOW);
  e.advanceLesson(NOW + 1000); // teach -> question
  const s = () => e.state.activeSession.lesson;
  assert.equal(s().stage, 'question');
  const q = lesson.steps[0].question;
  const wrong = wrongAnswerFor(q);
  e.submitLessonAnswer(wrong, NOW + 2000);
  assert.equal(s().stage, 'feedback');
  let fb = s().lastFeedback;
  assert.equal(fb.correct, false);
  assert.equal(fb.revealed, false, 'answer must not be shown on the first wrong try');
  assert.equal(fb.expected, '');
  assert.ok(fb.reteach && fb.reteach.length > 5, 'a re-teach must be given');
  assert.equal(s().reteachCount, 1);
  assert.equal(s().firstTryCorrect, 0);
  assert.equal(fb.goBack, true, 'wrong answer goes back to the explanation or easier step');
  e.advanceLesson(NOW + 3000);
  assert.equal(s().stage, 'teach', 'wrong answer goes back to the explanation');
  assert.ok(s().lastReminder.length > 5, 'explanation screen should carry the re-teach reminder');
  e.advanceLesson(NOW + 3500);
  assert.equal(s().stage, 'question', 'then returns to the question');
  assert.equal(s().tries, 1);
  e.submitLessonAnswer(wrong, NOW + 4000);
  assert.equal(s().lastFeedback.correct, false);
  assert.equal(s().lastFeedback.revealed, false);
  e.advanceLesson(NOW + 5000);
  assert.equal(s().stage, 'teach');
  e.advanceLesson(NOW + 5500);
  assert.equal(s().stage, 'question');
  assert.equal(s().tries, 2);
  e.submitLessonAnswer(wrong, NOW + 6000);
  fb = s().lastFeedback;
  assert.equal(fb.revealed, true, 'third wrong try reveals the answer');
  assert.ok(fb.expected, 'revealed answer should be shown');
  assert.ok(fb.why, 'revealed feedback explains why');
  assert.equal(s().questionsCompleted, 1, 'a revealed question still counts as completed');
  e.advanceLesson(NOW + 7000);
  assert.equal(s().stage, 'teach');
  assert.equal(s().stepIndex, 1, 'moves to the next step after reveal');
  assert.equal(s().firstTryCorrect, 0);
  // Finish the rest and check the summary counts
  let t = NOW + 8000, guard = 0;
  while (e.state.activeSession && s().stage !== 'done' && guard++ < 80) {
    if (s().stage === 'teach' || s().stage === 'recap') e.advanceLesson(t += 1000);
    else if (s().stage === 'question' || s().stage === 'final') {
      const qq = (s().retry && s().retry.question) ? s().retry.question : Lesson.currentQuestion(s(), lesson);
      e.submitLessonAnswer(Lesson.displayAnswer(qq), t += 1000);
    } else if (s().stage === 'pastpaper') PP.playPastPaper(e, lesson.id, () => (t += 1000));
    else e.advanceLesson(t += 1000);
  }
  assert.equal(s().stage, 'done');
  const rec = e.finishLesson(t + 1000);
  assert.equal(rec.completed, true);
  assert.equal(rec.endReason, 'completed');
  assert.ok(rec.totalQuestions >= 20, 'mastery needs 20 correct answers');
  assert.equal(rec.questionsCompleted, rec.totalQuestions);
  assert.equal(rec.firstTryCorrect, rec.totalQuestions - 1);
  assert.equal(rec.reteachCount, 2);
  assert.equal(rec.learned[0], lesson.steps[0].title);
  assert.ok(rec.learned.includes('Final check'));
  assert.ok(rec.seconds >= 0);
  assert.equal(e.state.activeSession, null);
  assert.equal(e.state.lessonSessions.length, 1);
  assert.equal(e.derive(t + 2000).lessonHistory[0].id, rec.id);
});

test('every built-in lesson is playable end to end on the correct path', () => {
  for (const raw of Bank.allLessons()) {
    const e = fresh();
    const lesson = e.getLessonById(raw.id);
    const rec = playLesson(e, lesson, NOW);
    const totalQ = lesson.steps.length + 1;
    assert.equal(rec.completed, true, lesson.id + ' did not complete');
    assert.ok(rec.totalQuestions >= totalQ, lesson.id + ' total questions');
    assert.ok(rec.totalQuestions >= 20 || lesson.proofTrack || lesson.sourceOnly, lesson.id + ' needs 20 correct answers for mastery, got ' + rec.totalQuestions);
    assert.equal(rec.questionsCompleted, rec.totalQuestions, lesson.id + ' completed questions');
    assert.equal(rec.firstTryCorrect, rec.questionsCompleted, lesson.id + ' expected every answer right first try');
    assert.equal(rec.reteachCount, 0, lesson.id + ' should need no re-teach');
    assert.equal(rec.attempts.length, rec.questionsCompleted, lesson.id + ' attempts');
    assert.ok(rec.attempts.every(a => a.correct && a.firstTry), lesson.id + ' attempts all correct first try');
    assert.ok(rec.mastery.credited >= 20 || lesson.proofTrack || lesson.sourceOnly, lesson.id + ' mastery credited');
  }
});

test('lesson session has a step path, never times out, and resumes after the app is closed', () => {
  const e = fresh();
  e.startLesson({ topic: 'fractions', level: 'GCSE' }, NOW);
  let v = e.lessonView();
  assert.equal(v.stepNumber, 1);
  assert.equal(v.totalSteps, e.getLessonById(v.lessonId).steps.length + 1);
  assert.equal(v.totalSteps, e.getLessonById(v.lessonId).minQuestions);
  assert.equal(v.questionNumber, 1);
  assert.match(v.expectedLabel, /20–30/);
  assert.equal(v.stage, 'teach');
  e.advanceLesson(NOW + 1000);
  assert.equal(e.lessonView().stage, 'question');
  assert.equal(e.lessonView().stepNumber, 1);
  // Hours later the lesson is still locked and no timer asks for a code
  const res = e.tickSession(NOW + 4 * 60 * MIN, { onTask: true, appName: 'OnTask' });
  assert.equal(res.timeReached, false);
  assert.equal(e.state.activeSession.timeReached, false);
  assert.equal(e.state.activeSession.authorizedForRecall, false);
  const before = e.state.activeSession.id;
  e.resumeActiveSession(NOW + 5 * 60 * MIN);
  assert.equal(e.state.activeSession.id, before);
  assert.equal(e.state.activeSession.interrupted, true);
  assert.equal(e.state.activeSession.timeReached, false);
  assert.equal(e.lessonView().stage, 'question');
  // Finishing before the final check is rejected
  assert.throws(() => e.finishLesson(NOW + 6 * 60 * MIN), /Finish the final check/);
  // A second lesson cannot start during one
  assert.throws(() => e.startLesson({ topic: 'fractions' }, NOW + 6 * 60 * MIN), /already running/);
});

test('a lesson can be ended early with the code, saving it as left early', () => {
  const e = fresh();
  e.startLesson({ lessonId: 'english-macbeth-ambition-gcse' }, NOW);
  e.advanceLesson(NOW + 1000);
  const rec = e.endLessonEarly(NOW + 5000);
  assert.equal(rec.endReason, 'unlocked');
  assert.equal(rec.completed, false);
  assert.equal(e.state.activeSession, null);
  assert.equal(e.state.lessonSessions.length, 1);
  assert.equal(e.state.lessonSessions[0].endReason, 'unlocked');
});

test('teacher can add, edit and delete a class lesson; students cannot; it resolves by keyword', () => {
  const e = fresh();
  assert.throws(() => e.saveLesson({ title: 'Nope' }, 'student', NOW), /teacher or parent/);
  const saved = e.saveLesson({
    title: 'Water cycle', subject: 'Geography', level: 'KS3', keywords: 'water cycle, evaporation, condensation',
    summary: 'The water cycle moves water around Earth.', estimatedMin: 10,
    recap: { points: ['Evaporation turns liquid water into vapour.', 'Condensation forms clouds.'] },
    steps: [
      { title: 'Evaporation', teach: 'The Sun heats liquid water in seas, lakes and rivers. Some water turns into water vapour and rises.', example: 'A puddle disappears on a warm day. The water has evaporated into the air.', question: { type: 'typed', prompt: 'What gas is water vapour?', accept: ['water vapour', 'water vapor'], why: 'Water vapour is water as a gas.', reteach: 'Liquid water becomes a gas called water vapour.' } },
      { title: 'Condensation', teach: 'High in the air it is colder. Water vapour cools and turns back into tiny liquid droplets. These droplets make clouds.', example: 'A cold can of drink gets droplets on the outside. Water vapour in the air condensed on the cold metal.', question: { type: 'choice', prompt: 'What process makes clouds?', options: ['Evaporation', 'Condensation', 'Precipitation'], answer: 1, why: 'Cooling vapour condenses into droplets.', reteach: 'Clouds are tiny liquid droplets, so look for the process that turns gas into liquid.' } }
    ],
    finalCheck: { type: 'written', prompt: 'Explain what happens to water during evaporation.', why: 'Water gains energy and becomes vapour.', reteach: 'Think about heat from the Sun.', keyPoints: [{ label: 'water turns into vapour', any: ['water vapour', 'gas', 'vapour'] }, { label: 'heat from the Sun', any: ['sun', 'heat', 'heated'] }], minPoints: 1 }
  }, 'teacher', NOW);
  assert.equal(saved.source, 'teacher');
  const all = e.availableLessons();
  assert.ok(all.some(l => l.id === saved.id), 'custom lesson should be available');
  const res = e.resolveLesson('water cycle evaporation', 'KS3');
  assert.equal(res.ok, true);
  assert.equal(res.lesson.id, saved.id);
  assert.equal(res.lesson.level, 'KS3');
  // Validation errors are clear
  assert.throws(() => e.saveLesson({ title: 'Empty lesson' }, 'teacher', NOW), /at least one teaching step/);
  assert.throws(() => e.saveLesson({ title: 'Bad numeric', steps: [{ title: 'x', teach: 'teach text', question: { type: 'numeric', prompt: 'How many?', answer: '' } }] }, 'teacher', NOW), /correct number/);
  // Edit keeps the id and created time
  const edited = e.saveLesson({ id: saved.id, title: 'Water cycle (KS3)', subject: 'Geography', level: 'KS3', keywords: 'water cycle', steps: saved.steps, finalCheck: saved.finalCheck, recap: saved.recap }, 'teacher', NOW + 5000);
  assert.equal(edited.id, saved.id);
  assert.equal(e.availableLessons().filter(l => l.id === saved.id).length, 1);
  assert.equal(e.getLessonById(saved.id).title, 'Water cycle (KS3)');
  // Deleting needs the teacher and removes it from the library
  assert.throws(() => e.deleteLesson(saved.id, 'student', NOW + 9000), /teacher or parent/);
  e.deleteLesson(saved.id, 'teacher', NOW + 9000);
  assert.equal(e.getLessonById(saved.id), null);
});

test('class packs carry class lessons, import them once, and never overwrite a built-in lesson', () => {
  const teacher = fresh();
  const saved = teacher.saveLesson({
    title: 'Causes of the Cold War', subject: 'History', level: 'GCSE', keywords: 'cold war, ideology, Yalta', summary: 'Why the Grand Alliance broke down.',
    recap: { points: ['Ideological differences over communism and capitalism.', 'Wartime tensions over the Second Front and atomic bomb.'] },
    steps: [
      { title: 'Ideology', teach: 'The USA was capitalist and the USSR was communist. Each side believed the other system would spread and threaten it.', example: 'The USA wanted free elections in Eastern Europe. The USSR wanted friendly communist neighbours after losing millions in the war.', question: { type: 'typed', prompt: 'Which country was communist?', accept: ['USSR', 'Soviet Union'], why: 'The USSR followed communist ideology.', reteach: 'Think of the red flag and the Soviet Union.' } },
      { title: 'Yalta and Potsdam', teach: 'At Yalta the leaders agreed on zones of occupation in Germany. At Potsdam, after Roosevelt died and the atomic bomb was tested, trust had fallen.', example: 'Stalin promised free elections at Yalta. By Potsdam the USA distrusted his plans for Poland.', question: { type: 'numeric', prompt: 'In which year was the Potsdam Conference?', answer: 1945, tolerance: 0, why: 'Potsdam took place in July 1945.', reteach: 'It was the year the Second World War ended.' } }
    ],
    finalCheck: { type: 'choice', prompt: 'Which is a cause of the Cold War?', options: ['The Marshall Plan', 'Ideological differences', 'The Berlin Wall falling'], answer: 1, why: 'Opposing ideologies made compromise hard.', reteach: 'Look for the long-term cause about beliefs.' }
  }, 'teacher', NOW);
  const pack = teacher.exportClassPack(NOW + 1000);
  assert.equal(pack.format, 'ontask-class');
  assert.equal(pack.lessons.length, 1);
  assert.equal(pack.lessons[0].title, 'Causes of the Cold War');
  const student = fresh();
  const summary = student.importClassPack(pack, NOW + 2000);
  assert.equal(summary.lessons, 1);
  const got = student.resolveLesson('causes of the Cold War', 'GCSE');
  assert.equal(got.ok, true);
  assert.equal(got.lesson.id, saved.id);
  assert.equal(got.lesson.title, 'Causes of the Cold War');
  const again = student.importClassPack(pack, NOW + 3000);
  assert.equal(again.lessons, 0);
  assert.equal(student.availableLessons().filter(l => l.id === saved.id).length, 1, 'lesson should not be duplicated');
  // A hostile pack cannot replace a built-in lesson
  const evil = { format: 'ontask-class', version: 1, assignments: [], cards: [], returns: [], lessons: [{ id: 'maths-fractions-gcse', title: 'Fake', subject: 'Maths', level: 'GCSE', steps: [{ title: 'x', teach: 'x', question: { type: 'typed', prompt: 'x', accept: ['x'] } }], finalCheck: { type: 'typed', prompt: 'x', accept: ['x'] } }] };
  const blocked = student.importClassPack(evil, NOW + 4000);
  assert.equal(blocked.lessons, 0);
  assert.notEqual(student.getLessonById('maths-fractions-gcse').title, 'Fake');
  assert.ok(student.getLessonById('maths-fractions-gcse').title.length > 3);
});

test('migration keeps custom lessons and lesson history, and Freebuff identity is recognised', () => {
  const base = Engine.createInitialState(NOW);
  assert.deepEqual(base.customLessons, []);
  assert.deepEqual(base.lessonSessions, []);
  const migrated = Engine.migrate({
    customLessons: [{ title: 'Old custom', subject: 'Maths', level: 'GCSE', steps: [{ title: 'One', teach: 'Teach this idea properly.', question: { type: 'typed', prompt: '1 + 1?', accept: ['2'] } }], finalCheck: { type: 'typed', prompt: '2 + 2?', accept: ['4'] } }],
    lessonSessions: [{ title: 'Done lesson', totalSteps: 4, totalQuestions: 3, completed: true, endReason: 'completed', endedAt: NOW, firstTryCorrect: 2 }]
  }, NOW);
  assert.equal(migrated.customLessons.length, 1);
  assert.equal(migrated.customLessons[0].source, 'teacher');
  assert.equal(migrated.lessonSessions.length, 1);
  assert.equal(migrated.lessonSessions[0].endReason, 'completed');
  const h = Engine.helpers;
  assert.equal(h.isFreebuffApp({ bundleId: 'com.freebuff.app', name: 'Freebuff' }), true);
  assert.equal(h.isFreebuffApp({ bundleId: 'com.freebuff.desktop', name: 'Freebuff' }), true);
  assert.equal(h.isFreebuffApp({ bundleId: 'com.freebuff.mac', name: 'Freebuff' }), true);
  assert.equal(h.isFreebuffApp({ bundleId: 'com.freebuff.app.helper', name: 'Freebuff Helper' }), true);
  assert.equal(h.isFreebuffApp({ name: 'Freebuff' }), true);
  assert.equal(h.isFreebuffApp({ bundleId: 'com.apple.Notes', name: 'Notes' }), false);
  assert.equal(h.isFreebuffApp({ bundleId: 'com.google.Chrome', name: 'Google Chrome' }), false);
  assert.equal(h.isFreebuffApp(null), false);
  assert.ok(h.FREEBUFF_BUNDLE_IDS.includes('com.freebuff.app'));
  assert.ok(h.APP_CATALOG.some(a => a.bundleId === 'com.freebuff.app' && a.name === 'Freebuff'), 'Freebuff should be in the catalog');
});

test('a right first-try answer skips ahead and a wrong answer goes back to the explanation or an easier step', () => {
  const e = fresh();
  e.startLesson({ topic: 'GCSE chemistry moles', level: 'GCSE' }, NOW);
  const lesson = e.getLessonById('science-chemistry-moles-gcse');
  assert.ok(lesson.steps.length >= 2, 'lesson has more than one step');
  const s = () => e.state.activeSession.lesson;
  e.advanceLesson(NOW + 1000); // teach -> question
  e.submitLessonAnswer(Lesson.displayAnswer(lesson.steps[0].question), NOW + 2000);
  let fb = s().lastFeedback;
  assert.equal(fb.correct, true);
  assert.equal(fb.firstTry, true);
  assert.equal(fb.skippedAhead, true, 'a right first try skips ahead');
  e.advanceLesson(NOW + 3000);
  assert.equal(s().stage, 'question', 'the next stage is the next question, not its teach screen');
  assert.equal(s().stepIndex, 1, 'the path skipped ahead to step 2');
  assert.equal(s().skippedSteps, 1);
  const q2 = lesson.steps[1].question;
  e.submitLessonAnswer(wrongAnswerFor(q2), NOW + 4000);
  fb = s().lastFeedback;
  assert.equal(fb.correct, false);
  assert.equal(fb.goBack, true, 'a wrong answer goes back');
  assert.ok(fb.reteach && fb.reteach.length > 5, 'a re-teach explanation is shown');
  e.advanceLesson(NOW + 5000);
  if (s().stage === 'teach') {
    assert.ok(s().lastReminder.length > 5, 'goes back to the explanation with the reminder');
    assert.equal(s().goBackTeach, true);
    e.advanceLesson(NOW + 5500);
    assert.equal(s().stage, 'question');
    assert.ok(s().tries >= 1, 'returns to try again after the explanation');
  } else {
    assert.equal(s().stage, 'question');
    assert.ok(s().retry || s().tries >= 1, 'offers the easier retry question instead');
    assert.ok(s().lastReminder.length > 5, 'the easier step carries the re-teach reminder');
  }
});

test('a topic with repeat mistakes starts the next lesson with its re-teach first', () => {
  const e = fresh();
  const lessonId = 'science-chemistry-moles-gcse';
  e.startLesson({ lessonId: lessonId }, NOW);
  const s = () => e.state.activeSession.lesson;
  e.advanceLesson(NOW + 1000);
  e.submitLessonAnswer('999', NOW + 2000); // wrong 1
  e.advanceLesson(NOW + 3000); // go back to the explanation
  e.advanceLesson(NOW + 3500); // back to the question
  e.submitLessonAnswer('998', NOW + 4000); // wrong 2 on the same topic
  const wrongEv = e.state.planner.evidence.filter(x => x.source === 'lesson' && !x.correct);
  assert.ok(wrongEv.length >= 2, 'both real wrong answers are recorded');
  assert.ok(wrongEv.every(x => x.subject === 'chemistry' && x.topicId === 'chem-calculations'));
  e.endLessonEarly(NOW + 5000);
  assert.throws(() => e.lessonView(NOW + 5500), /No lesson is running/, 'no active lesson before starting again');
  assert.ok(e.state.lessonResume && e.state.lessonResume[lessonId], 'leaving early saves the lesson checkpoint');
  e.state.lessonResume = {};
  e.startLesson({ lessonId: lessonId }, NOW + 6000);
  const view = e.lessonView(NOW + 6000);
  assert.equal(view.stage, 'teach');
  assert.equal(view.reteachFirst, true, 'repeat mistakes trigger the re-teach first');
  assert.equal(view.stageLabel, 'Re-teach first');
  assert.ok(view.reteachReminder && view.reteachReminder.length > 5, 'the re-teach reminder is shown first');
  assert.equal(s().reteachFirst, true);
  assert.equal(s().reteachDone, false);
  e.advanceLesson(NOW + 7000);
  const after = e.lessonView(NOW + 7000);
  assert.equal(after.stage, 'question');
  assert.equal(after.reteachFirst, false);
  assert.equal(after.reteachDone, true);
  // A lesson with no repeat mistakes starts normally, without a fake re-teach.
  const e2 = fresh();
  e2.startLesson({ lessonId: 'english-macbeth-ambition-gcse' }, NOW);
  const v2 = e2.lessonView(NOW);
  assert.equal(v2.reteachFirst, false);
  assert.equal(v2.stageLabel, 'Learn');
});
