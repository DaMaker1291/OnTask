const PP = require('./past-paper-helpers');
'use strict';
/*
 * Round 7: full Edexcel IGCSE Biology (4BI1) January trial mastery course.
 * Checks 126 lessons, all 147 statements on the school trial list, 32 Triple
 * Award only (B) statements, all 14 core practicals, spec/difficulty/trial
 * metadata, rich teaching for the hard topics, four key terms and 20 mixed
 * questions per lesson, marking, mastery play, and planner/checklist links.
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
const bio = all.filter(function (l) { return l.id.indexOf('biology-course-') === 0; });

const ALL_CODES = [];
['1.1', '1.2', '1.3', '1.4'].forEach(function (c) { ALL_CODES.push(c); });
for (let n = 1; n <= 69; n++) ALL_CODES.push('2.' + n + ([5, 6, 14, 33, 40, 41, 42, 43, 44, 45, 55, 56, 57, 58, 63, 64].includes(n) ? 'B' : ''));
for (let n = 1; n <= 39; n++) ALL_CODES.push('3.' + n + ([10, 16, 17, 18, 21, 35, 36, 37].includes(n) ? 'B' : ''));
for (let n = 1; n <= 18; n++) ALL_CODES.push('4.' + n + ([3, 4, 11, 18].includes(n) ? 'B' : ''));
for (let n = 1; n <= 14; n++) ALL_CODES.push('5.' + n + (n === 9 ? 'B' : ''));
[17, 18, 19].forEach(function (n) { ALL_CODES.push('5.' + n + 'B'); });
const PRACTICAL_CODES = ['2.9', '2.12', '2.14B', '2.17', '2.23', '2.33B', '2.39', '2.45B', '2.50', '2.58B', '3.5', '4.2', '4.4B', '5.6'];
const RICH_IDS = [
  'biology-course-exchange-surfaces-sav',
  'biology-course-photosynthesis-limiting-factors',
  'biology-course-leaf-structure-gas-exchange',
  'biology-course-mineral-ions',
  'biology-course-photosynthesis-practical',
  'biology-course-bile-liver-gallbladder',
  'biology-course-leaf-gas-exchange',
  'biology-course-net-gas-exchange-day-night',
  'biology-course-hydrogencarbonate-practical',
  'biology-course-xylem-phloem',
  'biology-course-transpiration-factors',
  'biology-course-potometer-practical',
  'biology-course-insect-wind-pollination',
  'biology-course-pollen-tube-fertilisation',
  'biology-course-menstrual-hormones-fsh-lh',
  'biology-course-protein-synthesis',
  'biology-course-ten-percent-rule',
  'biology-course-nitrogen-cycle',
  'biology-course-eutrophication',
  'biology-course-deforestation',
  'biology-course-glasshouses',
  'biology-course-industrial-fermenter',
  'biology-course-genetic-engineering-insulin',
  'biology-course-micropropagation-process'
];

test('Biology course has 126 lessons, all 147 school-trial statements, 32 B statements and 14 core practicals', () => {
  assert.ok(bio.length >= 100, 'Biology course needs at least 100 lessons, got ' + bio.length);
  assert.equal(bio.length, 126, 'Biology course has 126 lessons');
  assert.equal(ALL_CODES.length, 147, 'school trial list has 147 statements');
  assert.equal(ALL_CODES.filter(function (c) { return /B$/.test(c); }).length, 32, '32 Triple Award only (B) statements');
  const covered = new Set();
  bio.forEach(function (l) {
    assert.equal(l.subject, 'Biology', l.id + ' subject');
    assert.equal(l.category, 'biology', l.id + ' category');
    assert.equal(l.level, 'GCSE', l.id + ' level');
    assert.equal(l.source, 'builtin', l.id + ' source');
    assert.match(l.specPoint, /^4BI1 /, l.id + ' needs a 4BI1 spec point');
    assert.equal(l.specPoint, '4BI1 ' + l.specCodes.join(', '), l.id + ' specPoint matches specCodes');
    assert.equal(l.spec, l.specPoint, l.id + ' spec copy');
    assert.ok(l.specCodes && l.specCodes.length >= 1, l.id + ' needs specCodes array');
    l.specCodes.forEach(function (c) { covered.add(c); });
    assert.ok(l.section && l.sectionTitle && l.unit, l.id + ' needs section metadata');
    assert.equal(l.trial, true, l.id + ' is on the January trial list');
    assert.equal(l.examWindow, 'January trial', l.id + ' examWindow');
    assert.equal(l.trialLabel, 'January trial list', l.id + ' trial label');
    assert.match(l.trialNote, /January trial/i, l.id + ' trial note');
    assert.ok(['Foundation', 'Core', 'Stretch'].includes(l.difficulty), l.id + ' difficulty');
    assert.equal(l.difficultyLabel, l.difficulty, l.id + ' difficulty label');
    assert.equal(typeof l.triple, 'boolean', l.id + ' triple flag');
    assert.equal(typeof l.practical, 'boolean', l.id + ' practical flag');
    assert.equal(typeof l.rich, 'boolean', l.id + ' rich flag');
    const hasB = l.specCodes.some(function (c) { return /B$/.test(c); });
    assert.equal(l.triple, hasB, l.id + ' triple flag must equal presence of a B code');
    if (hasB) {
      assert.ok(l.specCodes.every(function (c) { return /B$/.test(c); }), l.id + ' must not mix B and non-B codes');
      assert.equal(l.tripleLabel, 'Triple Award only (B)', l.id + ' triple label');
    } else {
      assert.equal(l.tripleLabel, '', l.id + ' non-triple label should be empty');
    }
    if (l.practical) assert.equal(l.practicalLabel, 'Core practical', l.id + ' practical label');
    else assert.equal(l.practicalLabel, '', l.id + ' non-practical label should be empty');
  });
  ALL_CODES.forEach(function (c) { assert.ok(covered.has(c), '4BI1 statement covered: ' + c); });
  assert.equal(covered.size, 147, 'only the 147 school trial statements are covered (no 2.70-2.95B, 5.15, 5.16 or 5.20B)');
  ['2.70B', '2.71B', '2.95B', '5.15', '5.16', '5.20B'].forEach(function (c) { assert.ok(!covered.has(c), 'not on the school list: ' + c); });
  const tripleLessons = bio.filter(function (l) { return l.triple; });
  assert.equal(tripleLessons.length, 28, '32 B statements are taught in 28 triple-only lessons');
  const tripleCodes = new Set();
  tripleLessons.forEach(function (l) { l.specCodes.forEach(function (c) { tripleCodes.add(c); }); });
  assert.equal(tripleCodes.size, 32, 'all 32 Triple Award only (B) statements are in triple lessons');
  const practicalLessons = bio.filter(function (l) { return l.practical; });
  assert.equal(practicalLessons.length, 14, 'all 14 core practicals have their own practical lesson');
  PRACTICAL_CODES.forEach(function (c) {
    assert.ok(practicalLessons.some(function (l) { return l.specCodes.indexOf(c) >= 0; }), 'core practical lesson present: ' + c);
  });
  practicalLessons.forEach(function (l) {
    assert.ok(l.specCodes.some(function (c) { return PRACTICAL_CODES.indexOf(c) >= 0; }), l.id + ' practical code is on the core practical list');
    const text = [l.title, l.summary, l.steps[0].teach, l.steps[0].example].join(' ').toLowerCase();
    assert.match(text, /method|variable|results|table|graph|exam question/, l.id + ' practical covers method, variables, results and exam questions');
  });
  const byDiff = { Foundation: 0, Core: 0, Stretch: 0 };
  bio.forEach(function (l) { byDiff[l.difficulty]++; });
  assert.ok(byDiff.Foundation >= 8 && byDiff.Core >= 60 && byDiff.Stretch >= 35, 'difficulty spread: ' + JSON.stringify(byDiff));
  assert.equal(byDiff.Foundation + byDiff.Core + byDiff.Stretch, 126);
  assert.ok(Bank.CATEGORY_LABELS.biology, 'category label for Biology');
  assert.ok(Bank.SUBJECT_LABELS.indexOf('Biology') >= 0, 'subject label for Biology');
});

test('Biology hard topics have rich teaching and worked examples', () => {
  const rich = bio.filter(function (l) { return l.rich; });
  assert.equal(rich.length, 24, '24 rich teaching lessons for sb hardest topics');
  assert.deepEqual(rich.map(function (l) { return l.id; }).sort(), RICH_IDS.slice().sort());
  rich.forEach(function (l) {
    assert.ok(l.steps[0].teach.length >= 380, l.id + ' rich teach needs at least 380 characters, got ' + l.steps[0].teach.length);
    const examples = new Set(l.steps.map(function (s) { return s.example; }));
    assert.ok(examples.size >= 3, l.id + ' rich lesson needs at least 3 worked examples, got ' + examples.size);
  });
  const hay = bio.map(function (l) { return [l.id, l.title, l.summary, (l.keywords || []).join(' '), l.steps[0].teach].join(' '); }).join('\n').toLowerCase();
  [
    ['magnesium', /magnesium/], ['nitrate makes amino acids', /nitrate/], ['bile is not an enzyme', /not an enzyme/],
    ['emulsifies fat', /emulsif/], ['surface area to volume ratio', /surface area to volume/], ['compensation point', /compensation point/],
    ['hydrogencarbonate indicator', /hydrogencarbonate/], ['10% energy rule', /10%/], ['potometer', /potometer/],
    ['pollen tube', /pollen tube/], ['nitrogen cycle', /nitrogen cycle|nitrogen-fixing|nitrification/], ['eutrophication', /eutrophication/],
    ['deforestation', /deforestation/], ['protein synthesis', /protein synthesis/], ['micropropagation', /micropropagation/],
    ['fermenter', /fermenter/], ['insulin genetic engineering', /insulin/], ['glasshouses', /glasshouse/]
  ].forEach(function (pair) { assert.match(hay, pair[1], 'Biology course should explain ' + pair[0]); });
});

test('every Biology lesson has 4 key terms, mixed question types, units and an answer that marks itself right', () => {
  bio.forEach(function (l) {
    assert.equal(l.glossary.length, 4, l.id + ' needs exactly 4 key terms');
    l.glossary.forEach(function (t) { assert.ok(t.term && t.definition, l.id + ' key term and definition'); });
    const qs = l.steps.map(function (s) { return s.question; }).concat([l.finalCheck]);
    assert.equal(qs.length, 20, l.id + ' must have 20 questions to mastery');
    assert.equal(l.minQuestions, 20, l.id + ' minQuestions');
    assert.equal(l.estimatedMin, 30, l.id + ' estimated minutes');
    const types = new Set(qs.map(function (q) { return q.type; }));
    ['typed', 'choice', 'numeric', 'written'].forEach(function (t) { assert.ok(types.has(t), l.id + ' needs question type ' + t); });
    assert.ok(qs.slice(-3).every(function (q) { return q.hard === true; }), l.id + ' last 3 questions are hard');
    qs.forEach(function (q, i) {
      if (q.type === 'numeric') {
        assert.ok(q.unit && String(q.unit).trim(), l.id + ' numeric question ' + (i + 1) + ' needs a unit');
        assert.ok(Number.isFinite(q.answer), l.id + ' numeric answer finite');
      }
      const shown = Lesson.displayAnswer(q);
      const marked = Lesson.markAnswer(q, shown);
      assert.equal(marked.correct, true, l.id + ' question ' + (i + 1) + ' should mark its own displayed answer right: ' + seen(q.prompt));
      assert.ok(q.hint, l.id + ' question ' + (i + 1) + ' needs a hint');
    });
    const teach = l.steps[0].teach;
    assert.ok(teach.length >= 120, l.id + ' needs full teaching');
    const examples = new Set(l.steps.map(function (s) { return s.example; }).filter(Boolean));
    assert.ok(examples.size >= (l.rich ? 3 : 2), l.id + ' needs worked examples');
  });
  function seen(s) { return String(s || '').slice(0, 80); }
});

test('Biology metadata reaches the engine lesson view and mastery play works with re-teaching', () => {
  const e = freshEngine();
  const snap = e.derive(NOW);
  const hyd = snap.lessons.find(function (x) { return x.id === 'biology-course-hydrogencarbonate-practical'; });
  assert.ok(hyd, 'Biology practical lesson in derived lessons');
  assert.equal(hyd.specPoint, '4BI1 2.45B');
  assert.deepEqual(hyd.specCodes, ['2.45B']);
  assert.equal(hyd.difficulty, 'Stretch');
  assert.equal(hyd.trial, true);
  assert.equal(hyd.triple, true);
  assert.equal(hyd.tripleLabel, 'Triple Award only (B)');
  assert.equal(hyd.practical, true);
  assert.equal(hyd.practicalLabel, 'Core practical');
  assert.equal(hyd.rich, true);
  e.startLesson({ lessonId: 'biology-course-hydrogencarbonate-practical' }, NOW + 1000);
  const view = e.lessonView(NOW + 2000);
  assert.equal(view.lessonId, 'biology-course-hydrogencarbonate-practical');
  assert.equal(view.specPoint, '4BI1 2.45B');
  assert.equal(view.triple, true);
  assert.equal(view.tripleLabel, 'Triple Award only (B)');
  assert.equal(view.practical, true);
  assert.equal(view.practicalLabel, 'Core practical');
  assert.equal(view.rich, true);
  assert.equal(view.questionTotal, 20, 'mastery session has 20 questions');
  const e2 = freshEngine();
  const played = play(e2, 'biology-course-bile-liver-gallbladder', NOW + 100000, { wrongKeys: ['s0', 's1', 's2', 's3', 's4'] });
  assert.ok(played.record && played.record.completed, 'Biology lesson reaches mastery');
  assert.ok(played.record.totalQuestions >= 20, 'answered at least 20 questions');
  assert.ok(played.record.attempts.filter(function (a) { return !a.correct; }).length >= 5, 'wrong answers were attempted');
  assert.ok(played.record.mastery.credited >= 20, '20 correct answers credited');
  assert.equal(played.record.mastery.queuePending, 0, 'queued skills answered right twice more');
  assert.equal(played.record.mastery.met, true);
});

test('Biology checklist and planner link to the new course and mark trial, Triple Award and core practical tags', () => {
  const bioTopics = Planner.CHECKLISTS.biology;
  assert.ok(bioTopics.length >= 20, 'Biology checklist has topic entries, got ' + bioTopics.length);
  const byId = {};
  bioTopics.forEach(function (t) {
    assert.ok(!t.excluded, t.id + ' is on the January trial list');
    assert.equal(t.trial, true, t.id + ' trial');
    assert.equal(t.examWindow, 'January trial', t.id + ' examWindow');
    assert.match(t.resource.lessonId, /^biology-course-/, t.id + ' opens a Biology course lesson');
    const l = Bank.getLesson(t.resource.lessonId);
    assert.ok(l, t.id + ' lesson exists');
    assert.equal(l.trial, true, t.id + ' linked lesson is on the January trial list');
    assert.equal(!!t.triple, !!l.triple, t.id + ' Triple Award tag matches linked lesson');
    assert.equal(!!t.practical, !!l.practical, t.id + ' Core practical tag matches linked lesson');
    assert.equal(!!t.rich, !!l.rich, t.id + ' Rich teaching tag matches linked lesson');
    byId[t.id] = t;
  });
  assert.ok(bioTopics.some(function (t) { return t.triple; }), 'Biology checklist marks Triple Award only (B) topics');
  assert.ok(bioTopics.some(function (t) { return t.practical; }), 'Biology checklist marks Core practical topics');
  assert.ok(bioTopics.some(function (t) { return t.rich; }), 'Biology checklist marks rich teaching topics');
  const plan = Planner.buildPlan({ now: NOW });
  const bioBlocks = plan.blocks.filter(function (b) { return b.kind === 'exam' && b.subject === 'biology'; });
  assert.ok(bioBlocks.length >= 20, 'Biology blocks scheduled, got ' + bioBlocks.length);
  bioBlocks.forEach(function (b) {
    assert.equal(b.resource.type, 'lesson', b.id);
    assert.match(b.resource.lessonId, /^biology-course-/, 'Biology planner block opens a Biology course lesson: ' + b.id);
    assert.ok(Planner.validLesson(b.resource.lessonId), 'planned Biology lesson exists: ' + b.resource.lessonId);
    assert.match(b.checklistNote, /Edexcel IGCSE Biology 4BI1/, 'Biology block shows its exam board note');
    assert.match(b.checklistNote, /January trial list/, 'Biology block shows January trial list');
  });
  bioTopics.forEach(function (t) { assert.ok(bioBlocks.some(function (b) { return b.topicId === t.id; }), 'Biology checklist topic is scheduled: ' + t.id); });
  // Starting a Biology planner block goes straight into a 20-question mastery lesson with its badges.
  const eng = freshEngine();
  const snap = eng.derive(NOW);
  const block = snap.planner.blocks.find(function (b) { return b.kind === 'exam' && b.subject === 'biology' && b.topicId === 'bio-plant-gas-exchange'; });
  assert.ok(block, 'planner has the hydrogencarbonate practical Biology block');
  eng.startLesson({ lessonId: block.resource.lessonId }, NOW + 1000);
  const v = eng.lessonView(NOW + 2000);
  assert.equal(v.lessonId, 'biology-course-hydrogencarbonate-practical');
  assert.equal(v.questionTotal, 20);
  assert.match(v.specPoint, /^4BI1 2\.45B$/);
  assert.equal(v.triple, true);
  assert.equal(v.practical, true);
  assert.equal(v.trial, true);
});
