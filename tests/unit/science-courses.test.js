const PP = require('./past-paper-helpers');
'use strict';
/*
 * Round 5: full GCSE Physics (Edexcel iGCSE 4PH1, 107 lessons) and
 * Chemistry (Edexcel iGCSE 4CH1, 114 lessons) mastery courses.
 * Checks course size, metadata (spec points, January trial vs summer,
 * Core non-bold vs Extension bold), teaching and worked examples, mixed
 * question types with units, marking of every question, 20-question
 * mastery sessions with new questions on missed points, and planner /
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
const physicsCourse = all.filter(function (l) { return l.id.indexOf('physics-course-') === 0; });
const chemistryCourse = all.filter(function (l) { return l.id.indexOf('chemistry-course-') === 0; });

test('courses have at least 100 lessons each, registered in the bank with clean metadata', () => {
  assert.ok(physicsCourse.length >= 100, 'Physics course needs at least 100 lessons, got ' + physicsCourse.length);
  assert.ok(chemistryCourse.length >= 100, 'Chemistry course needs at least 100 lessons, got ' + chemistryCourse.length);
  assert.equal(physicsCourse.length, 107);
  assert.equal(chemistryCourse.length, 114);
  physicsCourse.forEach(function (l) {
    assert.equal(l.subject, 'Physics'); assert.equal(l.category, 'physics'); assert.equal(l.level, 'GCSE'); assert.equal(l.source, 'builtin');
    assert.match(l.specPoint, /^4PH1 /, l.id + ' needs a 4PH1 spec point');
    assert.ok(l.spec === l.specPoint, l.id + ' spec copy');
    assert.ok(l.section && l.sectionTitle, l.id + ' needs section metadata');
    assert.equal(typeof l.trial, 'boolean', l.id + ' needs trial boolean');
    assert.equal(l.trial, l.examWindow === 'January trial', l.id + ' examWindow consistent with trial');
    if (l.trial) {
      assert.match(l.trialLabel, /January trial/i, l.id + ' trial label');
      assert.match(l.trialNote, /January trial/i, l.id + ' trial note');
    } else {
      assert.match(l.trialLabel, /Summer exams/i, l.id + ' summer label');
      assert.match(l.trialNote, /Summer|not in the January trial/i, l.id + ' summer note');
    }
  });
  chemistryCourse.forEach(function (l) {
    assert.equal(l.subject, 'Chemistry'); assert.equal(l.category, 'chemistry'); assert.equal(l.level, 'GCSE'); assert.equal(l.source, 'builtin');
    assert.match(l.specPoint, /^4CH1 /, l.id + ' needs a 4CH1 spec point');
    assert.ok(l.tier === 'Core' || l.tier === 'Extension', l.id + ' needs Core/Extension tier');
    assert.equal(l.bold, l.tier === 'Extension', l.id + ' bold flag matches Extension');
    assert.equal(l.core, l.tier === 'Core', l.id + ' core flag matches Core');
    assert.equal(l.extension, l.tier === 'Extension', l.id + ' extension flag');
    assert.equal(l.tierLabel, l.tier === 'Extension' ? 'Extension (bold)' : 'Core (non-bold)', l.id + ' tier label');
  });
  const core = chemistryCourse.filter(function (l) { return l.tier === 'Core'; });
  const ext = chemistryCourse.filter(function (l) { return l.tier === 'Extension'; });
  assert.ok(core.length >= 60, 'enough Core (non-bold) lessons, got ' + core.length);
  assert.ok(ext.length >= 20, 'enough Extension (bold) lessons, got ' + ext.length);
  // Clean metadata survives the lesson cleaner and reaches the engine lesson map.
  const e = freshEngine();
  const snap = e.derive(NOW);
  const pSummer = snap.lessons.find(function (x) { return x.id === 'physics-course-slg-specific-heat-capacity'; });
  assert.ok(pSummer, 'summer Physics lesson in derived lessons');
  assert.equal(pSummer.trial, false); assert.equal(pSummer.specPoint, '4PH1 5.12P');
  assert.match(pSummer.trialLabel, /Summer exams/);
  const cExt = snap.lessons.find(function (x) { return x.id === 'chemistry-course-organic-alcohols'; });
  assert.ok(cExt, 'Extension Chemistry lesson in derived lessons');
  assert.equal(cExt.tier, 'Extension'); assert.equal(cExt.tierLabel, 'Extension (bold)'); assert.equal(cExt.bold, true); assert.equal(cExt.core, false);
  assert.match(cExt.specPoint, /^4CH1 /);
});

test('Physics covers all 4PH1 sections and marks January trial lessons apart from summer-only points', () => {
  const sections = {};
  physicsCourse.forEach(function (l) { sections[l.section] = (sections[l.section] || 0) + 1; });
  ['forces', 'electricity', 'waves', 'energy', 'solids', 'magnetism', 'radioactivity', 'astrophysics', 'maths'].forEach(function (sec) {
    assert.ok((sections[sec] || 0) >= 5, 'Physics section ' + sec + ' needs lessons, got ' + (sections[sec] || 0));
  });
  const spec = physicsCourse.map(function (l) { return l.specPoint; }).join(' | ');
  ['4PH1 1.', '4PH1 2.', '4PH1 3.', '4PH1 4.', '4PH1 5.', '4PH1 6.', '4PH1 7.', '4PH1 8.', 'Appendix 4'].forEach(function (prefix) {
    assert.ok(spec.indexOf(prefix) >= 0, 'spec points should cover ' + prefix);
  });
  const hay = physicsCourse.map(function (l) { return [l.title, l.summary, (l.keywords || []).join(' '), l.unitTitle].join(' '); }).join(' \n ').toLowerCase();
  [[/forces?\b/, 'forces'], [/moment/, 'moments'], [/energy/, 'energy'], [/solid|liquid|gas|density|pressure/, 'solids liquids and gases'], [/magnet|electromagnet/, 'magnetism and electromagnetism'], [/radioactiv|alpha|beta|gamma|half-life|decay/, 'radioactivity and particles'], [/universe|star|orbit|hubble|redshift|big bang/, 'astrophysics'], [/standard form|significant|rearrang|gradient|trigonometry|prefix|area under/, 'maths skills']].forEach(function (pair) {
    assert.match(hay, pair[0], 'Physics course should cover ' + pair[1]);
  });
  const trial = physicsCourse.filter(function (l) { return l.trial === true; });
  const summer = physicsCourse.filter(function (l) { return l.trial === false; });
  assert.ok(trial.length >= 100, 'at least 100 lessons in the January trial list, got ' + trial.length);
  assert.equal(summer.length, 6, 'specific heat capacity, gas law equations and transformers are the summer-only lessons');
  summer.forEach(function (l) {
    assert.match(l.id + ' ' + l.title + ' ' + (l.keywords || []).join(' '), /specific-heat|specific heat|gas-law|gas law|transform|transmission/i, l.id + ' is a summer-only point');
    assert.match(l.trialLabel, /Summer exams/i);
  });
  const forbidden = /specific heat capacity|\bgas law|\btransformers?\b|\bstep-(up|down)\b|\bprimary coil\b|\bsecondary coil\b|\bturns ratio\b|p1\s*v1|p2\s*v2|p1\s*\/\s*t1|p2\s*\/\s*t2|q\s*=\s*m\s*c|boyle|charles/i;
  trial.forEach(function (l) {
    const text = JSON.stringify(l);
    assert.ok(!forbidden.test(text), l.id + ' is marked January trial but teaches or tests an excluded summer-only point: ' + (text.match(forbidden) || [''])[0]);
  });
});

test('Chemistry covers every January trial part with Core and Extension lessons', () => {
  const spec = chemistryCourse.map(function (l) { return l.specPoint; }).join(' | ');
  ['4CH1 1.', '4CH1 2.', '4CH1 3.', '4CH1 4.'].forEach(function (prefix) { assert.ok(spec.indexOf(prefix) >= 0, 'spec points should cover ' + prefix); });
  const hay = chemistryCourse.map(function (l) { return [l.title, l.summary, (l.keywords || []).join(' '), l.unitTitle].join(' '); }).join(' \n ').toLowerCase();
  [
    [/states of matter|kinetic theory/, 'states and kinetic theory'],
    [/atomic structure|subatomic|isotope|electron configuration/, 'atomic structure'],
    [/formulae|word equations|balancing|ionic equations/, 'formulae and equations'],
    [/ionic bond|covalent bond|dot-and-cross/, 'ionic and covalent bonding'],
    [/tests? for (ions|gases|cations|anions)|flame test|identifying unknown salts/, 'tests for ions and gases'],
    [/periodic table/, 'periodic table'],
    [/group 1|alkali metal/, 'Group 1'],
    [/group 7|halogen/, 'Group 7'],
    [/reactivity series|displacement/, 'reactivity series'],
    [/atmosphere|air\b|carbon dioxide|greenhouse/, 'gases in the atmosphere'],
    [/crude oil|fractional distillation/, 'crude oil'],
    [/alkane/, 'alkanes'],
    [/alkene/, 'alkenes'],
    [/polymer/, 'polymers'],
    [/structure and bonding|giant covalent|metallic bond/, 'structure and bonding'],
    [/acid|base|salt|neutralis|titration|pH/, 'acids bases and salts'],
    [/mole|calculations|mass|yield|concentration|empirical/, 'calculations']
  ].forEach(function (pair) { assert.match(hay, pair[0], 'Chemistry course should cover ' + pair[1]); });
  const core = chemistryCourse.filter(function (l) { return l.tier === 'Core' && l.bold === false; });
  const ext = chemistryCourse.filter(function (l) { return l.tier === 'Extension' && l.bold === true; });
  assert.ok(core.some(function (l) { return /states-particles/.test(l.id); }), 'Core lesson example');
  assert.ok(ext.some(function (l) { return /bonding-metallic|formulae-concentration|organic-alcohols/.test(l.id); }), 'Extension lesson examples');
});

test('every course lesson is a full mastery session: teaching, worked examples, 20 mixed questions, harder tail, valid units and marking', () => {
  let count = 0;
  [['physics', physicsCourse], ['chemistry', chemistryCourse]].forEach(function (pair) {
    const subject = pair[0];
    pair[1].forEach(function (l) {
      count++;
      assert.equal(l.minQuestions, 20, l.id + ' minQuestions 20');
      assert.equal(l.drill, true, l.id + ' drill flag');
      assert.ok(l.estimatedMin >= 20 && l.estimatedMin <= 30, l.id + ' estimated 20-30 min');
      assert.ok(Array.isArray(l.steps) && l.steps.length === 19, l.id + ' has 19 teaching/question steps');
      assert.ok(l.finalCheck, l.id + ' has a final check');
      const qs = l.steps.map(function (s) { return s.question; }).concat([l.finalCheck]);
      assert.equal(qs.length, 20, l.id + ' has exactly 20 questions');
      const types = new Set(qs.map(function (q) { return q.type; }));
      ['typed', 'choice', 'numeric', 'written'].forEach(function (t) { assert.ok(types.has(t), l.id + ' needs a ' + t + ' question'); });
      l.steps.forEach(function (s) {
        assert.ok(s.title && s.title.length > 2, l.id + ' step title');
        assert.ok(s.teach && s.teach.length > 20, l.id + ' step needs real teaching');
        assert.ok(s.example && s.example.length > 5, l.id + ' step needs a worked example');
      });
      assert.ok(qs.slice(-3).every(function (q) { return q.hard === true; }), l.id + ' last 3 questions must be harder');
      assert.equal(new Set(qs.map(function (q) { return q.prompt; })).size, 20, l.id + ' has 20 distinct prompts');
      qs.forEach(function (q, i) {
        assert.ok(q.prompt && q.why && q.reteach, l.id + ' q' + (i + 1) + ' needs question and feedback');
        if (q.type === 'numeric') {
          assert.ok(Number.isFinite(q.answer), l.id + ' numeric answer finite: ' + q.prompt);
          assert.ok(typeof q.unit === 'string' && q.unit.trim().length > 0, l.id + ' numeric needs a unit: ' + q.prompt);
        }
        if (q.type === 'choice') assert.ok(q.options.length >= 2 && q.answer >= 0 && q.answer < q.options.length, l.id + ' choice options/answer');
        if (q.type === 'typed') assert.ok(q.accept.length >= 1, l.id + ' typed answer');
        if (q.type === 'written') assert.ok(q.keyPoints.length >= 1 && q.model, l.id + ' written key points');
        const mark = Lesson.markAnswer(q, Lesson.displayAnswer(q));
        assert.equal(mark.correct, true, l.id + ' q' + (i + 1) + ' (' + q.type + ', ' + subject + ') correct answer must mark right: ' + q.prompt + ' -> ' + Lesson.displayAnswer(q));
      });
    });
  });
  assert.equal(count, physicsCourse.length + chemistryCourse.length);
});

test('all course lessons are in the bank with unique IDs and spec-point coverage on every lesson', () => {
  const ids = new Set();
  all.forEach(function (l) { assert.ok(!ids.has(l.id), 'duplicate lesson id ' + l.id); ids.add(l.id); });
  [physicsCourse, chemistryCourse].forEach(function (list) {
    list.forEach(function (l) { assert.ok(l.specPoint && l.specPoint.length >= 5, l.id + ' spec point on lesson'); assert.ok(Bank.getLesson(l.id), 'bank returns ' + l.id); });
  });
});

test('Physics and Chemistry mastery sessions: all right finishes at 20; misses add new questions until 80% and last 3 right', () => {
  // All right: 20 questions, no extension.
  let e = freshEngine();
  const p = play(e, 'physics-course-forces-units-scalars-vectors', NOW, {});
  assert.ok(p.record, 'Physics lesson should finish');
  assert.equal(p.record.completed, true);
  assert.equal(p.record.totalQuestions, 20, 'Physics lesson finishes at 20 of 20');
  assert.equal(p.record.firstTryCorrect, 20);
  assert.equal(p.record.mastery.credited, 20);
  assert.equal(p.record.mastery.queuePending, 0);
  assert.equal(p.record.mastery.met, true);
  assert.equal(p.seenExt.length, 0, 'no extra questions when mastery is met at 20');

  // Chemistry summer-extension lesson: misses extend with new questions from the missed points.
  e = freshEngine();
  const c = play(e, 'chemistry-course-organic-alcohols', NOW, { wrongKeys: ['s0', 's1', 's2', 's3', 's4'] });
  assert.ok(c.record, 'Chemistry lesson should finish after mastery');
  assert.equal(c.record.completed, true);
  assert.ok(c.record.totalQuestions >= 20, 'answered at least 20 questions');
  assert.ok(c.record.attempts.filter(function (a) { return !a.correct; }).length >= 5, 'wrong answers were attempted');
  assert.ok(c.record.mastery.credited >= 20, '20 correct answers credited');
  assert.equal(c.record.mastery.queuePending, 0, 'queued skills answered right twice more');
  assert.equal(c.record.mastery.met, true);
  assert.equal(c.record.questionsCompleted, c.record.totalQuestions);

  // Last 3 right rule on a Physics summer lesson: wrong final means it must continue.
  e = freshEngine();
  const s = play(e, 'physics-course-slg-specific-heat-capacity', NOW, { wrongKeys: ['f0'] });
  assert.ok(s.record, 'summer Physics lesson should finish after mastery');
  assert.equal(s.record.completed, true);
  assert.ok(s.record.totalQuestions >= 20, 'answered at least 20 questions');
  assert.ok(s.record.attempts.filter(function (a) { return !a.correct; }).length >= 1, 'wrong final check was attempted');
  assert.ok(s.record.mastery.credited >= 20, '20 correct answers credited');
  assert.equal(s.record.mastery.queuePending, 0, 'queued final skill answered right twice more');
  assert.equal(s.record.mastery.met, true);
});

test('planner and topic checklists link Physics and Chemistry to the new courses', () => {
  const phy = Planner.CHECKLISTS.physics;
  const chem = Planner.CHECKLISTS.chemistry;
  phy.filter(function (t) { return !t.excluded; }).forEach(function (t) {
    assert.equal(t.resource.type, 'lesson', t.id + ' opens a lesson');
    assert.match(t.resource.lessonId, /^physics-course-/, t.id + ' opens a new Physics course lesson');
    assert.ok(Bank.getLesson(t.resource.lessonId), 'valid Physics lesson ' + t.resource.lessonId);
    if (t.summer) { assert.equal(t.trial, false); assert.match(t.trialLabel, /Summer exams/i); }
    else { assert.equal(t.trial, true); assert.match(t.trialLabel, /January trial/i); }
  });
  chem.forEach(function (t) {
    assert.equal(t.resource.type, 'lesson', t.id + ' opens a lesson');
    assert.match(t.resource.lessonId, /^chemistry-course-/, t.id + ' opens a new Chemistry course lesson');
    assert.ok(Bank.getLesson(t.resource.lessonId), 'valid Chemistry lesson ' + t.resource.lessonId);
    assert.equal(typeof t.bold, 'boolean');
    assert.equal(t.bold, t.tier === 'Extension');
    assert.equal(t.tierLabel, t.bold ? 'Extension (bold)' : 'Core (non-bold)');
    if (t.bold) assert.equal(t.core, false, 'Extension topic is not Core-only');
  });
  assert.ok(chem.some(function (t) { return t.bold && t.core === false; }), 'Chemistry checklist includes Extension (bold) topics');
  assert.ok(chem.some(function (t) { return !t.bold && t.core === true; }), 'Chemistry checklist includes Core (non-bold) topics');
  ['phy-forces', 'phy-energy', 'phy-electricity', 'phy-solids', 'phy-waves', 'phy-radioactivity', 'phy-astrophysics', 'phy-maths-skills'].forEach(function (id) {
    assert.ok(phy.some(function (t) { return t.id === id && !t.summer && !t.excluded; }), 'Physics trial checklist topic ' + id);
  });
  const summer = phy.filter(function (t) { return t.summer; });
  assert.ok(summer.length >= 3, 'summer-only points are on the checklist');
  assert.ok(summer.some(function (t) { return t.resource.lessonId === 'physics-course-slg-specific-heat-capacity'; }));
  assert.ok(summer.some(function (t) { return t.resource.lessonId === 'physics-course-slg-gas-law-pressure-temperature'; }));
  assert.ok(summer.some(function (t) { return t.resource.lessonId === 'physics-course-mag-transformers'; }));
  assert.ok(phy.some(function (t) { return t.excluded && t.id === 'phy-excluded-black-body'; }), 'excluded black-body point stays excluded');
  assert.ok(phy.some(function (t) { return t.excluded && t.id === 'phy-excluded-fission-detail'; }), 'excluded fission point stays excluded');

  // Planned blocks open new course lessons, and summer-only points are not before the January trial.
  const plan = Planner.buildPlan({ now: NOW });
  const scheduled = new Set(plan.blocks.filter(function (b) { return b.kind === 'exam'; }).map(function (b) { return b.subject + '|' + b.topicId; }));
  const pyBlocks = plan.blocks.filter(function (b) { return b.kind === 'exam' && b.subject === 'physics'; });
  const chBlocks = plan.blocks.filter(function (b) { return b.kind === 'exam' && b.subject === 'chemistry'; });
  assert.ok(pyBlocks.length >= 10, 'Physics blocks scheduled, got ' + pyBlocks.length);
  assert.ok(chBlocks.length >= 10, 'Chemistry blocks scheduled, got ' + chBlocks.length);
  pyBlocks.forEach(function (b) {
    assert.equal(b.resource.type, 'lesson', b.id);
    assert.match(b.resource.lessonId, /^physics-course-/, 'Physics planner block opens a new lesson: ' + b.id);
    assert.ok(!/^phy-summer-/.test(b.topicId || ''), 'summer-only Physics topic is not scheduled before the January trial');
  });
  chBlocks.forEach(function (b) {
    assert.equal(b.resource.type, 'lesson', b.id);
    assert.match(b.resource.lessonId, /^chemistry-course-/, 'Chemistry planner block opens a new lesson: ' + b.id);
  });
  assert.ok(pyBlocks.some(function (b) { return b.topicId === 'phy-forces' && b.resource.lessonId === 'physics-course-forces-units-scalars-vectors'; }));
  assert.ok(chBlocks.some(function (b) { return b.topicId === 'chem-calculations' && b.resource.lessonId === 'chemistry-course-formulae-moles'; }));
  phy.filter(function (t) { return !t.excluded && !t.summer; }).forEach(function (t) {
    assert.ok(scheduled.has('physics|' + t.id), 'Physics January trial topic is scheduled: ' + t.title);
  });
  summer.forEach(function (t) { assert.ok(!scheduled.has('physics|' + t.id), 'summer topic not scheduled: ' + t.id); });
  // No dead planner links across both subjects.
  plan.blocks.forEach(function (b) {
    if (b.kind === 'exam' && (b.subject === 'physics' || b.subject === 'chemistry')) {
      assert.ok(Planner.validLesson(b.resource.lessonId), 'planned lesson exists: ' + b.resource.lessonId);
      assert.ok(Lesson.cleanLesson(Bank.getLesson(b.resource.lessonId), { source: 'builtin' }).steps.length >= 12);
    }
  });

  // Starting a Physics block and a Chemistry block from the planner goes straight into a course mastery session with tags.
  const eng = freshEngine();
  const snap = eng.derive(NOW);
  const firstPy = snap.planner.blocks.find(function (b) { return b.kind === 'exam' && b.subject === 'physics' && /^physics-course-/.test(b.resource.lessonId || ''); });
  assert.ok(firstPy, 'planner has a Physics course block');
  eng.startLesson({ lessonId: firstPy.resource.lessonId }, NOW + 1000);
  const pv = eng.lessonView(NOW + 2000);
  assert.equal(pv.lessonId, firstPy.resource.lessonId);
  assert.match(pv.specPoint, /^4PH1 /);
  assert.equal(pv.trial, true);
  assert.match(pv.trialLabel, /January trial/i);
  assert.equal(pv.questionTotal, 20, 'planner Physics block opens a 20-question mastery session');
  const eng2 = freshEngine();
  const snap2 = eng2.derive(NOW);
  const firstCh = snap2.planner.blocks.find(function (b) { return b.kind === 'exam' && b.subject === 'chemistry' && /^chemistry-course-/.test(b.resource.lessonId || ''); });
  assert.ok(firstCh, 'planner has a Chemistry course block');
  eng2.startLesson({ lessonId: firstCh.resource.lessonId }, NOW + 1000);
  const cv = eng2.lessonView(NOW + 2000);
  assert.equal(cv.lessonId, firstCh.resource.lessonId);
  assert.match(cv.specPoint, /^4CH1 /);
  assert.ok(cv.tier === 'Core' || cv.tier === 'Extension');
  assert.equal(cv.tierLabel, cv.tier === 'Extension' ? 'Extension (bold)' : 'Core (non-bold)');
  assert.equal(cv.questionTotal, 20, 'planner Chemistry block opens a 20-question mastery session');
});
