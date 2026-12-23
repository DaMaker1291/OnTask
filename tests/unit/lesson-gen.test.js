const PP = require('./past-paper-helpers');
'use strict';
/*
 * Round 6 Lesson Lock coverage: the 150+ offline lesson bank, procedural
 * maths/science generators, curated topic cards, study-frame fallback,
 * honest accuracy notes, generated/imported lessons through the engine,
 * import validation, persistence and lock behaviour for generated lessons.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const Engine = require('../../src/core/engine');
const Lesson = require('../../src/core/lesson');
const Bank = require('../../src/core/lesson-bank');
const LessonGen = require('../../src/core/lesson-gen');
const { OnTaskService } = require('../../src/main/service');
const { TestAdapter } = require('../../src/main/mac-adapter');
const { buildSeed, TEST_CODE } = require('../../src/core/seed');

const NOW = new Date(2026, 11, 17, 9, 0, 0).getTime();
const MIN = 60000;

function fresh() {
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  return e;
}
function tmpDir() { return fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-lesson-gen-')); }
function allQuestions(lesson) {
  return lesson.steps.map(function (s) { return s.question; }).concat([lesson.finalCheck]);
}
function wrongAnswerFor(q) {
  q = Lesson.normalizeQuestion(q);
  if (q.type === 'choice') return 'zzz wrong choice';
  if (q.type === 'numeric') { const a = Number.isFinite(q.answer) ? q.answer : 0; const tol = Number(q.tolerance) || 0; return String(Math.abs(a) > 1e6 ? a * 1.5 + 12345 : a + Math.max(987654, tol * 10 + 1)); }
  if (q.type === 'typed') return 'zzz completely wrong';
  return 'idk';
}
function playLesson(e, lesson, startAt) {
  const times = { t: startAt || NOW };
  const tick = function () { times.t += 1000; return times.t; };
  e.startLesson({ lessonId: lesson.id }, tick());
  let guard = 0;
  while (e.state.activeSession && e.state.activeSession.mode === 'lesson' && guard++ < 500) {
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

test('Round 6 bank: at least 150 lessons across 18 subjects and all 3 levels', () => {
  const all = Bank.allLessons();
  assert.ok(all.length >= 150, 'expected at least 150 built-in lessons, got ' + all.length);
  const subjects = new Set(); const levels = new Set(); const ids = new Set();
  for (const raw of all) {
    const l = Lesson.cleanLesson(raw, { source: 'builtin' });
    assert.ok(l.id && !ids.has(l.id), 'duplicate or missing id: ' + l.id);
    ids.add(l.id); subjects.add(l.subject); levels.add(l.level);
    assert.ok(l.steps.length >= 2, l.id + ' needs at least 2 teaching steps');
    assert.ok(l.recap && l.recap.points.length >= 2, l.id + ' needs a recap');
    assert.ok(l.finalCheck && l.finalCheck.prompt, l.id + ' needs a final check');
    assert.ok(l.summary && l.summary.length > 10, l.id + ' needs a summary');
  }
  assert.ok(subjects.size >= 18, 'expected 18 subjects, got ' + subjects.size + ': ' + [...subjects].join(', '));
  for (const lv of ['KS3', 'GCSE', 'A']) assert.ok(levels.has(lv), 'missing level ' + lv);
  for (const subject of ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English Language', 'English Literature', 'History', 'Geography', 'Computer Science', 'Spanish', 'French', 'Religious Studies', 'Economics', 'Business Studies', 'Psychology', 'Sociology', 'Music', 'Art']) {
    assert.ok(subjects.has(subject), 'missing subject ' + subject);
  }
});

test('every bank lesson: all marked answers are correct, wrong answers do not mark correct, and the lesson runs to completion through the engine', () => {
  const e = fresh();
  const all = Bank.allLessons().map(function (raw) { return Lesson.cleanLesson(raw, { source: 'builtin' }); });
  let t = NOW;
  for (const lesson of all) {
    for (const q of allQuestions(lesson)) {
      const correct = Lesson.displayAnswer(q);
      const marked = Lesson.markAnswer(q, correct);
      assert.equal(marked.correct, true, lesson.id + ' mark scheme rejected its own answer "' + correct + '" for: ' + q.prompt);
      const wrong = Lesson.markAnswer(q, wrongAnswerFor(q));
      assert.equal(wrong.correct, false, lesson.id + ' marked a wrong answer as correct for: ' + q.prompt);
    }
    const rec = playLesson(e, lesson, t);
    t += 20 * MIN;
    const totalQ = lesson.steps.length + 1;
    assert.ok(rec && rec.completed, lesson.id + ' did not complete through the engine');
    assert.equal(rec.firstTryCorrect, rec.questionsCompleted, lesson.id + ' should mark every worked answer right first try');
    assert.ok(rec.totalQuestions >= totalQ, lesson.id + ' question count');
    assert.ok(rec.totalQuestions >= 20, lesson.id + ' needs 20 correct answers for mastery, got ' + rec.totalQuestions);
    assert.ok(rec.mastery.credited >= 20, lesson.id + ' mastery credited');
    assert.equal(rec.mastery.met, true, lesson.id + ' mastery met');
  }
});

test('generated lessons cover at least 10 topics per subject (180 topics), mark every answer and run through the engine', () => {
  const TOPICS = {
    maths: ['fractions', 'percentages', 'linear equations', 'quadratics', 'sequences', 'probability', 'averages', 'pythagoras', 'trigonometry', 'standard form'],
    physics: ['ohms law', 'speed', 'force mass acceleration', 'kinetic energy', 'waves', 'density', 'half-life', 'momentum', 'electrical power', 'moments'],
    chemistry: ['moles', 'concentration', 'avogadro constant', 'rates of reaction', 'gas volume', 'percentage yield', 'atom economy', 'dilution', 'pH', 'percentage composition'],
    biology: ['magnification', 'punnett squares', 'surface area to volume ratio', 'quadrats', 'cardiac output', 'enzyme rate', 'percentage change', 'energy transfer', 'water potential', 'bacterial growth'],
    'english-language': ['English language spoken language', 'English language creative writing', 'English language language and power', 'English language persuasive writing', 'English language newspaper articles', 'English language summary writing', 'English language descriptive writing', 'English language speech writing', 'English language grammar', 'English language punctuation'],
    'english-literature': ['English literature Jekyll and Hyde', 'English literature Macbeth ambition', 'English literature poetry comparison', 'English literature An Inspector Calls', 'English literature Of Mice and Men', 'English literature A Christmas Carol', 'English literature Romeo and Juliet', 'English literature power and conflict poetry', 'English literature unseen poetry', 'English literature Animal Farm'],
    history: ['the causes of World War One', 'Cuban Missile Crisis', 'the Norman Conquest', 'the Tudors', 'the Cold War', 'the Holocaust', 'the Industrial Revolution', 'the English Civil War', 'the Russian Revolution', 'the Vietnam War'],
    geography: ['rivers', 'coasts', 'tectonic hazards', 'climate change', 'water security', 'urbanisation', 'development gap', 'glaciation', 'ecosystems', 'migration'],
    'computer-science': ['Python loops', 'Boolean logic', 'binary search', 'networks', 'cyber security', 'data representation', 'sorting algorithms', 'databases', 'computer memory', 'encryption'],
    spanish: ['Spanish preterite', 'Spanish present tense', 'Spanish future tense', 'Spanish family', 'Spanish food', 'Spanish school', 'Spanish holidays', 'Spanish weather', 'Spanish opinions', 'Spanish comparatives'],
    french: ['French preterite', 'French present tense', 'French future tense', 'French family', 'French food', 'French school', 'French holidays', 'French weather', 'French opinions', 'French comparatives'],
    'religious-studies': ['Sikh beliefs', 'Christian beliefs', 'Islamic beliefs', 'Hindu beliefs', 'Jewish beliefs', 'Buddhist beliefs', 'arguments for God', 'problem of evil', 'life after death', 'religious festivals'],
    economics: ['supply and demand', 'market failure', 'inflation', 'unemployment', 'interest rates', 'GDP', 'productivity', 'trade', 'taxation', 'monopoly'],
    business: ['motivation', 'marketing mix', 'cash flow', 'break-even', 'business ownership', 'customer service', 'recruitment', 'swot analysis', 'product life cycle', 'profit'],
    psychology: ['memory', 'social learning theory', 'conformity', 'obedience', 'attachment', 'research methods', 'brain and behaviour', 'learning theory', 'depression', 'sleep'],
    sociology: ['sociology of education', 'crime and deviance', 'sociology of family', 'social class', 'media moral panics', 'sociology of gender', 'ethnicity', 'sociology research methods', 'sociology beliefs', 'sociology poverty'],
    music: ['Baroque music', 'rhythm', 'melody', 'harmony', 'texture', 'form', 'dynamics', 'instruments', 'blues music', 'film music'],
    art: ['Pop Art', 'colour theory', 'tone in art', 'art composition', 'perspective drawing', 'texture in art', 'portrait drawing', 'still life', 'printmaking', 'art movements']
  };
  assert.equal(Object.keys(TOPICS).length, 18);
  const e = fresh();
  let t = NOW + 1000 * MIN;
  let total = 0; const kinds = new Set(); const subjectsSeen = new Set();
  for (const [subject, topics] of Object.entries(TOPICS)) {
    assert.ok(topics.length >= 10, subject + ' needs at least 10 topics');
    for (let i = 0; i < topics.length; i++) {
      const topic = topics[i];
      const plan = LessonGen.plan(topic, 'GCSE');
      assert.equal(plan.ok, true, topic + ' plan failed');
      assert.equal(plan.subjectKey, subject, topic + ' detected as ' + plan.subjectKey + ' instead of ' + subject);
      assert.ok(['procedural', 'card', 'study-frame', 'generic'].includes(plan.kind), topic + ' bad kind ' + plan.kind);
      if (plan.kind === 'procedural' || plan.kind === 'card') assert.equal(plan.matching, true, topic + ' should match a dedicated generator or card');
      if (plan.kind !== 'procedural') assert.ok(plan.accuracyNote && plan.accuracyNote.length > 20, topic + ' needs an honest accuracy note');
      const raw = LessonGen.generateLesson(topic, 'GCSE', { seed: 1000 + total * 37, now: t + total * 1000 });
      assert.equal(raw.source, 'generated', topic + ' should have generated source');
      assert.equal(raw.subject, plan.subject, topic + ' subject');
      assert.equal(raw.level, 'GCSE', topic + ' level');
      assert.ok(raw.generator, topic + ' should record its generator');
      if (plan.kind !== 'procedural') assert.ok(raw.accuracyNote && raw.accuracyNote.length > 20, topic + ' generated lesson needs accuracyNote');
      const clean = Lesson.cleanLesson(raw, { source: 'generated' });
      assert.equal(clean.source, 'generated', topic + ' clean source');
      assert.ok(clean.steps.length >= 2 && clean.finalCheck, topic + ' generated lesson structure');
      for (const q of allQuestions(clean)) {
        const correct = Lesson.displayAnswer(q);
        const marked = Lesson.markAnswer(q, correct);
        assert.equal(marked.correct, true, topic + ' mark scheme rejected "' + correct + '" for ' + q.prompt);
        assert.equal(Lesson.markAnswer(q, wrongAnswerFor(q)).correct, false, topic + ' marked wrong answer correct');
      }
      e.state.customLessons.push(clean);
      const rec = playLesson(e, clean, t + (total + 1) * 100000);
      assert.ok(rec && rec.completed, topic + ' generated lesson did not complete');
      assert.equal(rec.firstTryCorrect, rec.questionsCompleted, topic + ' generated lesson answer marking');
      assert.ok(rec.totalQuestions >= 20 && rec.mastery.credited >= 20, topic + ' generated lesson reaches 20 correct answers');
      total++; kinds.add(plan.kind); subjectsSeen.add(plan.subjectKey);
    }
  }
  assert.ok(total >= 180, 'expected at least 180 generated lessons, got ' + total);
  assert.equal(subjectsSeen.size, 18);
  assert.ok(kinds.has('procedural'), 'expected procedural lessons');
  assert.ok(kinds.has('card'), 'expected curated card lessons');
  assert.ok(kinds.has('study-frame'), 'expected study-frame lessons');
});

test('procedural generators make fresh random examples for different seeds, are deterministic for the same seed, and use level from the query', () => {
  const a1 = LessonGen.generateLesson('fractions', 'GCSE', { seed: 12345 });
  const a2 = LessonGen.generateLesson('fractions', 'GCSE', { seed: 12345 });
  const b = LessonGen.generateLesson('fractions', 'GCSE', { seed: 54321 });
  assert.deepEqual(a1.steps.map(function (s) { return s.question.answer; }), a2.steps.map(function (s) { return s.question.answer; }));
  assert.deepEqual(a1.finalCheck.answer, a2.finalCheck.answer);
  const sig = function (l) { return JSON.stringify(l.steps.map(function (s) { return [s.question.prompt, s.question.answer]; })) + '|' + l.finalCheck.answer; };
  assert.notEqual(sig(a1), sig(b), 'different seeds should give different numbers');
  for (const topic of ['fractions', 'percentages', 'moles', 'ohms law', 'magnification', 'quadratics']) {
    const p = LessonGen.plan('A level ' + topic, 'GCSE');
    assert.equal(p.level, 'A', 'explicit A level in query should win: ' + topic);
    const l = LessonGen.generateLesson('A level ' + topic, 'GCSE', { seed: 777 });
    assert.equal(l.level, 'A', topic + ' generated level');
  }
});

test('curated cards, study-frame fallback and generic fallback are labelled honestly', () => {
  for (const topic of ['Cuban Missile Crisis', 'water security', 'Sikh beliefs', 'market failure', 'Baroque music', 'Pop Art', 'Boolean logic', 'spoken language', 'Jekyll and Hyde', 'social learning theory', 'media moral panics', 'motivation']) {
    const p = LessonGen.plan(topic, 'GCSE');
    assert.equal(p.kind, 'card', topic + ' should map to a curated card, got ' + p.kind + ' (' + p.subjectKey + ')');
    assert.match(p.accuracyNote, /curated topic card/i, topic + ' card note');
    const l = LessonGen.generateLesson(topic, 'GCSE', { seed: 5 });
    assert.match(l.accuracyNote, /curated topic card/i, topic + ' generated card note');
  }
  const frame = LessonGen.plan('the causes of World War One', 'GCSE');
  assert.equal(frame.kind, 'study-frame');
  assert.match(frame.accuracyNote, /No curated facts|Check specific facts/i);
  const frameLesson = LessonGen.generateLesson('the causes of World War One', 'GCSE', { seed: 8 });
  assert.match(frameLesson.accuracyNote, /No curated facts|Check specific facts/i);
  assert.match(frameLesson.summary + ' ' + frameLesson.steps.map(function (s) { return s.teach; }).join(' '), /World War One|source|evidence|argument/i);
  const bmo = LessonGen.plan('BMO1 number theory', 'A');
  assert.equal(bmo.subjectKey, 'maths');
  assert.equal(bmo.kind, 'olympiad', 'BMO1 number theory should use the IMO olympiad generator');
  assert.match(bmo.generator, /^olympiad-imo:/);
  assert.match(bmo.accuracyNote, /Generated olympiad-style practice/i);
  assert.equal(bmo.level, 'A');
  const unrec = LessonGen.plan('how do vaccines work', 'GCSE');
  assert.equal(unrec.subjectKey, 'biology');
  assert.equal(unrec.kind, 'generic');
  assert.match(unrec.accuracyNote, /No dedicated Biology generator/i);
  const unknown = LessonGen.plan('underwater basket weaving', 'GCSE');
  assert.equal(unknown.kind, 'study-frame');
  assert.match(unknown.accuracyNote, /No subject or curated facts/i);
  for (const topic of ['BMO1 number theory', 'underwater basket weaving', 'how do vaccines work']) {
    const l = LessonGen.generateLesson(topic, 'GCSE', { seed: 42 });
    for (const q of allQuestions(l)) assert.equal(Lesson.markAnswer(q, Lesson.displayAnswer(q)).correct, true, topic + ' fallback answer');
  }
});

test('importLesson accepts a single lesson or ontask-lesson JSON, validates it, never overwrites built-ins, and imported/generated lessons persist across reload', () => {
  const e = fresh();
  const raw = {
    title: 'The Battle of Hastings', subject: 'History', level: 'GCSE', category: 'history',
    summary: 'Why William of Normandy won in 1066.', keywords: ['hastings', '1066'],
    steps: [{
      title: 'The succession crisis', teach: 'In 1066 Edward the Confessor died without a clear heir, so several rivals claimed the English throne.',
      example: 'Harold Godwinson was crowned quickly, but William of Normandy claimed Edward had promised him the crown.',
      question: { type: 'typed', prompt: 'In which year was the Battle of Hastings?', answer: '1066', why: 'William defeated Harold in October 1066.', reteach: 'The battle happened in 1066, the same year Edward died.' }
    }],
    recap: { points: ['Edward died without a clear heir in 1066.', 'William of Normandy won at Hastings.'] },
    finalCheck: { type: 'choice', prompt: 'Who won the Battle of Hastings?', options: ['Harold Godwinson', 'William of Normandy', 'Harald Hardrada'], answer: 1, why: 'William of Normandy won and became king.', reteach: 'Harold was killed; the Norman duke won.' }
  };
  const l1 = e.importLesson(raw, NOW);
  assert.equal(l1.source, 'imported');
  assert.ok(l1.id);
  const wrapped = e.importLesson({ format: 'ontask-lesson', lesson: Object.assign({}, raw, { title: 'Hastings again', id: l1.id }) }, NOW);
  assert.equal(wrapped.source, 'imported');
  assert.notEqual(wrapped.id, l1.id, 'duplicate id should be replaced');
  const builtinId = Bank.allLessons()[0].id;
  const protectedLesson = e.importLesson(Object.assign({}, raw, { id: builtinId, title: 'Trying to overwrite built-in' }), NOW);
  assert.notEqual(protectedLesson.id, builtinId, 'import must never overwrite a built-in lesson');
  assert.equal(e.getLessonById(builtinId).source, 'builtin');
  assert.throws(function () { e.importLesson(null, NOW); }, /not an OnTask lesson/i);
  assert.throws(function () { e.importLesson([], NOW); }, /not an OnTask lesson/i);
  assert.throws(function () { e.importLesson({ title: 'Empty', steps: [] }, NOW); }, /at least one teaching step/i);
  assert.throws(function () { e.importLesson({ title: 'Bad question', steps: [{ title: 'x', teach: 'Long enough teaching text here to pass cleaning.', example: 'An example.', question: { type: 'numeric', prompt: 'What?', answer: 'not a number', why: 'Because.', reteach: 'Try again.' } }] }, NOW); }, /number/i);
  // Imported lesson plays through the engine
  for (const q of allQuestions(l1)) assert.equal(Lesson.markAnswer(q, Lesson.displayAnswer(q)).correct, true);
  const rec = playLesson(e, l1, NOW + MIN);
  assert.equal(rec.completed, true);
  // Persist and reload: source must survive as imported/generated, not become a teacher lesson
  e.saveLesson({ title: 'Teacher saved generated', subject: 'Maths', level: 'GCSE', category: 'maths', summary: 'A teacher-made lesson on fractions.', keywords: ['fractions'], steps: [raw.steps[0]], recap: raw.recap, finalCheck: raw.finalCheck }, 'teacher', NOW + 2 * MIN);
  const gen = LessonGen.generateLesson('fractions', 'GCSE', { seed: 99, now: NOW + 3 * MIN });
  e.state.customLessons.push(gen);
  const reloaded = new Engine(e.state, NOW + 4 * MIN);
  const imp = reloaded.getLessonById(l1.id);
  assert.ok(imp && imp.source === 'imported', 'imported source preserved after reload');
  const reloadedGen = reloaded.getLessonById(gen.id);
  assert.ok(reloadedGen && reloadedGen.source === 'generated', 'generated source preserved after reload');
  assert.equal(reloadedGen.generator, gen.generator);
  assert.equal(reloadedGen.accuracyNote, gen.accuracyNote);
  assert.equal(reloaded.getLessonById(builtinId).source, 'builtin');
});

test('service: generated lesson starts locked, Freebuff stays allowed, relaunch keeps it, wrong code keeps it and the unlock code ends it', async () => {
  const adapter = new TestAdapter();
  const dataDir = tmpDir();
  const svc = new OnTaskService({ dataDir, adapter, testMode: true, platform: 'darwin', seedState: buildSeed(Date.now()), callbacks: { onState: function () {}, onTick: function () {}, onLockMode: function () {}, onGuard: function () {} } });
  svc._stopTimer();
  let r = null;
  assert.throws(function () { r = svc.startLesson({ topic: '', generate: true }); }, /Type a topic first/i);
  const res = svc.startLesson({ topic: 'fractions', level: 'GCSE', generate: true });
  svc._stopTimer();
  await svc._tickQueue;
  assert.equal(r, null);
  const lesson = svc.engine.getLessonById(res.lessonId);
  assert.equal(lesson.source, 'generated');
  assert.equal(svc.engine.state.customLessons.filter(function (l) { return l.id === res.lessonId; }).length, 1);
  let snap = svc.getSnapshot();
  assert.equal(snap.flags.phase, 'locked');
  assert.equal(snap.flags.lessonActive, true);
  assert.equal(snap.activeLesson.view.source, 'generated');
  assert.match(snap.activeLesson.view.generator, /^maths:/);
  // Other apps stay open in the background while a generated lesson runs
  const other = [{ name: 'Discord', bundleId: 'com.hnc.Discord', pid: 9001 }, { name: 'Freebuff', bundleId: 'com.freebuff.app', pid: 9002 }, { name: 'Notes', bundleId: 'com.apple.Notes', pid: 9003 }];
  let listed = 0;
  adapter.listRunningApps = async function () { listed += 1; return other; };
  await svc.testSetFront({ name: 'Discord', bundleId: 'com.hnc.Discord', pid: 9001 });
  const log = await svc.testAdapterLog();
  assert.equal(listed, 0, 'no background sweep of running apps');
  assert.ok(!log.some(function (x) { return x.action === 'terminate'; }), 'other apps stay open during generated lesson');
  assert.ok(log.some(function (x) { return x.action === 'focus'; }), 'OnTask returns to the front');
  assert.match(svc.getSnapshot().flags.warning.message, /Discord is blocked during this lesson\. Go back to OnTask\./);
  // Still running after planned time and after Freebuff focus change
  await svc.testAdvance(20 * 60);
  assert.equal(svc.getSnapshot().flags.phase, 'locked');
  await svc.testSetFront('Freebuff');
  assert.equal(svc.getSnapshot().flags.phase, 'locked', 'opening Freebuff does not end the lesson');
  assert.equal(svc.getSnapshot().flags.lessonActive, true);
  // Relaunch during the generated lesson keeps the same lesson and the lock
  svc._stopTimer();
  const svc2 = new OnTaskService({ dataDir, adapter: new TestAdapter(), testMode: true, platform: 'darwin', seedState: null, callbacks: { onState: function () {}, onTick: function () {}, onCheckFront: function () { return { onTask: true, appName: 'OnTask' }; }, onLockMode: function () {}, onGuard: function () {} } });
  const snap2 = svc2.start();
  svc2._stopTimer();
  assert.equal(snap2.flags.phase, 'locked');
  assert.equal(snap2.flags.lessonActive, true);
  assert.equal(snap2.activeLesson.lesson.id, res.lessonId);
  assert.equal(snap2.activeLesson.lesson.source, 'generated');
  assert.equal(svc2.engine.getLessonById(res.lessonId).source, 'generated', 'generated lesson available after relaunch');
  assert.equal(svc2.verifyUnlockCode('WRONG-CODE-0000').ok, false);
  assert.equal(svc2.getSnapshot().flags.phase, 'locked');
  const end = svc2.verifyUnlockCode(TEST_CODE);
  assert.equal(end.ok, true);
  assert.equal(end.lessonEnded, true);
  const snapEnd = svc2.getSnapshot();
  assert.equal(snapEnd.flags.lessonActive, false);
  assert.equal(snapEnd.data.lessonSessions[0].lessonId, res.lessonId);
  assert.equal(snapEnd.data.lessonSessions[0].endReason, 'unlocked');
});

test('service: importing a lesson JSON adds it to lessons, blocks import during a lesson, and rejects invalid files', async () => {
  const svc = new OnTaskService({ dataDir: tmpDir(), adapter: new TestAdapter(), testMode: true, platform: 'darwin', seedState: buildSeed(Date.now()), callbacks: { onState: function () {}, onTick: function () {}, onLockMode: function () {}, onGuard: function () {} } });
  svc._stopTimer();
  const file = path.join(svc.dataDir, 'lesson.json');
  const importedLesson = {
    title: 'Imported Fractions', subject: 'Mathematics', level: 'KS3', category: 'maths',
    summary: 'Imported fractions lesson for testing.', keywords: ['fractions'],
    steps: [{
      title: 'Same denominator',
      teach: 'When two fractions have the same denominator, add the numerators and keep the denominator the same.',
      example: '1/5 + 2/5 = 3/5.',
      question: { type: 'numeric', prompt: 'Work out 1/5 + 2/5. Give your answer as a fraction.', answer: 0.6, tolerance: 0.001, display: '3/5', why: 'Add the numerators: 1 + 2 = 3, so 3/5.', reteach: 'Keep the bottom number the same and add the top numbers.' }
    }],
    recap: { points: ['Add numerators when denominators match.', 'Keep the denominator the same.'] },
    finalCheck: { type: 'choice', prompt: 'What is 1/4 + 2/4?', options: ['3/8', '3/4', '2/6'], answer: 1, why: '1/4 + 2/4 = 3/4.', reteach: 'The denominator stays 4; add 1 + 2.' }
  };
  fs.writeFileSync(file, JSON.stringify({ format: 'ontask-lesson', lesson: importedLesson }));
  const res = await svc.testImportLessonFrom(file);
  assert.ok(res.lesson && res.lesson.lessonId);
  const derived = svc.engine.derive(svc.now()).lessons.find(function (l) { return l.id === res.lesson.lessonId; });
  assert.ok(derived, 'imported lesson listed in derived lessons');
  assert.equal(derived.source, 'imported');
  assert.equal(derived.levelLabel, 'KS3');
  const badFile = path.join(svc.dataDir, 'bad.json');
  fs.writeFileSync(badFile, '{ not json');
  await assert.rejects(function () { return svc.testImportLessonFrom(badFile); }, /not valid JSON/i);
  const badLesson = path.join(svc.dataDir, 'badlesson.json');
  fs.writeFileSync(badLesson, JSON.stringify({ format: 'ontask-class', assignments: [] }));
  await assert.rejects(function () { return svc.testImportLessonFrom(badLesson); }, /title|teaching step/i);
  // Import is blocked while a lesson is running
  svc.startLesson({ lessonId: res.lesson.lessonId });
  svc._stopTimer();
  await svc._tickQueue;
  assert.throws(function () { svc.importLesson({ title: 'x', steps: [] }); }, /before importing/i);
  svc.verifyUnlockCode(TEST_CODE);
  svc._stopTimer();
  assert.equal(svc.getSnapshot().flags.phase, 'idle');
});
