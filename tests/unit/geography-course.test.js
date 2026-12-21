const PP = require('./past-paper-helpers');
'use strict';
/*
 * Round 8: full AQA GCSE Geography (8035) January trial mastery course.
 * Checks 147 lessons across all 27 specification codes, 29 case-study lessons,
 * 15 skills lessons, 29 rich lessons, paper badges, difficulty spread, four
 * key terms and 20 mixed questions per lesson, engine metadata and planner links.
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
const geo = all.filter(function (l) { return l.id.indexOf('geography-course-') === 0; });

const ALL_CODES = [
  '3.1.1.1', '3.1.1.2', '3.1.1.3', '3.1.1.4',
  '3.1.2.1', '3.1.2.2', '3.1.2.3', '3.1.2.4',
  '3.1.3.1', '3.1.3.2', '3.1.3.3', '3.1.3.4',
  '3.2.1', '3.2.2',
  '3.2.3.1', '3.2.3.2', '3.2.3.3', '3.2.3.4',
  '3.3.1', '3.3.2',
  '3.4.1', '3.4.2', '3.4.3', '3.4.4', '3.4.5', '3.4.6', '3.4.7'
];
const CASE_NAMES = [
  ['Chile', /Chile 2010/i], ['Nepal', /Nepal 2015/i], ['Typhoon Haiyan', /Typhoon Haiyan 2013/i],
  ['UK heatwave and drought', /heatwave.*drought.*2022|2022.*heatwave/i], ['Epping Forest', /Epping Forest/i],
  ['Malaysia', /Malaysia/i], ['Thar Desert', /Thar Desert/i], ['Svalbard', /Svalbard/i],
  ['Swanage/Studland', /Swanage.*Studland/i], ['Lyme Regis', /Lyme Regis/i], ['River Tees', /River Tees/i],
  ['Boscastle', /Boscastle/i], ['Lake District', /Lake District/i], ['Lagos', /Lagos/i],
  ['Rio Favela Bairro', /Rio.*Favela Bairro/i], ['London', /London/i], ['Stratford/Olympic Park', /Stratford|Olympic Park/i],
  ['BedZED', /BedZED/i], ['Kenya tourism', /Kenya.*tourism/i], ['Nigeria', /Nigeria/i],
  ['Nissan Sunderland', /Nissan Sunderland/i], ['UK rural change', /rural/i],
  ['Punjab Green Revolution', /Green Revolution/i], ['Nairobi urban farming', /Nairobi/i],
  ['China South-North Water Transfer', /South-North Water Transfer/i], ['Rajasthan johads', /Rajasthan.*johad/i],
  ['North Sea oil and gas', /North Sea/i], ['M-KOPA solar Kenya', /M-KOPA/i]
];

test('Geography course has 147 lessons covering all 27 AQA 8035 spec codes and all three papers', () => {
  assert.ok(geo.length >= 100, 'Geography course needs at least 100 lessons, got ' + geo.length);
  assert.equal(geo.length, 147, 'Geography course has 147 lessons');
  assert.equal(ALL_CODES.length, 27, 'AQA 8035 has 27 spec codes');
  const covered = new Set();
  const papers = { 1: 0, 2: 0, 3: 0 };
  const diff = { Foundation: 0, Core: 0, Stretch: 0 };
  geo.forEach(function (l) {
    assert.equal(l.subject, 'Geography', l.id + ' subject');
    assert.equal(l.category, 'geography', l.id + ' category');
    assert.equal(l.level, 'GCSE', l.id + ' level');
    assert.equal(l.source, 'builtin', l.id + ' source');
    assert.ok(l.paper >= 1 && l.paper <= 3, l.id + ' has a paper');
    assert.equal(l.paperLabel, 'Paper ' + l.paper, l.id + ' paper label');
    assert.match(l.title, new RegExp('^Paper ' + l.paper + ' · '), l.id + ' title marks its paper');
    assert.ok(l.paperTitle && l.paperTitle.length > 5, l.id + ' paper title');
    assert.match(l.specPoint, /^AQA 8035 /, l.id + ' needs an AQA 8035 spec point');
    assert.equal(l.specPoint, 'AQA 8035 ' + l.specCodes.join(', '), l.id + ' specPoint matches specCodes');
    assert.equal(l.spec, l.specPoint, l.id + ' spec copy');
    assert.ok(l.specCodes && l.specCodes.length >= 1, l.id + ' needs specCodes array');
    l.specCodes.forEach(function (c) { covered.add(c); });
    assert.ok(l.section && l.sectionTitle && l.unit && l.unitTitle, l.id + ' needs section metadata');
    assert.equal(l.trial, true, l.id + ' is on the January trial list');
    assert.equal(l.examWindow, 'January trial', l.id + ' examWindow');
    assert.equal(l.trialLabel, 'January trial list', l.id + ' trial label');
    assert.match(l.trialNote, /January trial/i, l.id + ' trial note');
    assert.ok(['Foundation', 'Core', 'Stretch'].includes(l.difficulty), l.id + ' difficulty');
    assert.equal(l.difficultyLabel, l.difficulty, l.id + ' difficulty label');
    assert.equal(typeof l.caseStudy, 'boolean', l.id + ' caseStudy flag');
    assert.equal(typeof l.skills, 'boolean', l.id + ' skills flag');
    assert.equal(typeof l.rich, 'boolean', l.id + ' rich flag');
    if (l.caseStudy) {
      assert.ok(l.caseStudyName, l.id + ' case study needs a name');
      assert.equal(l.caseStudyLabel, 'Case study: ' + l.caseStudyName, l.id + ' case study label');
      assert.equal(l.rich, true, l.id + ' case study is a rich lesson');
    } else {
      assert.equal(l.caseStudyLabel, '', l.id + ' non-case-study label should be empty');
    }
    if (l.skills) assert.equal(l.skillsLabel, 'Geographical skills', l.id + ' skills label');
    else assert.equal(l.skillsLabel, '', l.id + ' non-skills label should be empty');
    papers[l.paper]++;
    diff[l.difficulty]++;
  });
  ALL_CODES.forEach(function (c) { assert.ok(covered.has(c), 'AQA 8035 spec code covered: ' + c); });
  assert.equal(covered.size, 27, 'all 27 spec codes covered');
  assert.deepEqual(papers, { 1: 66, 2: 58, 3: 23 }, 'lesson counts by paper');
  assert.ok(diff.Foundation >= 15 && diff.Core >= 60 && diff.Stretch >= 30, 'difficulty spread: ' + JSON.stringify(diff));
  assert.equal(diff.Foundation + diff.Core + diff.Stretch, 147);
  assert.ok(Bank.CATEGORY_LABELS.geography, 'category label for Geography');
  assert.ok(Bank.SUBJECT_LABELS.indexOf('Geography') >= 0, 'subject label for Geography');
});

test('Geography names every case study clearly and gives each its own rich lesson with location, causes, effects and responses', () => {
  const cases = geo.filter(function (l) { return l.caseStudy; });
  assert.equal(cases.length, 29, '29 case-study lessons');
  const names = cases.map(function (l) { return l.caseStudyName; }).join(' | ');
  const short = cases.map(function (l) { return l.summary + ' ' + l.title + ' ' + (l.keywords || []).join(' '); }).join(' | ');
  CASE_NAMES.forEach(function (pair) {
    assert.match(names + ' | ' + short, pair[1], 'named case study is present: ' + pair[0]);
  });
  cases.forEach(function (l) {
    assert.ok(l.caseStudyName.length >= 6, l.id + ' case study name');
    assert.equal(l.rich, true, l.id + ' case study rich');
    const teach = l.steps[0].teach;
    assert.ok(teach.length >= 450, l.id + ' rich teach needs at least 450 characters, got ' + teach.length);
    assert.match(teach, /Location:/, l.id + ' case study needs Location');
    assert.match(teach, /Causes:/, l.id + ' case study needs Causes');
    assert.match(teach, /Effects:/, l.id + ' case study needs Effects');
    assert.match(teach, /Responses:/, l.id + ' case study needs Responses');
    assert.match(teach, /location/i, l.id + ' teaches location');
    assert.match(teach, /cause/i, l.id + ' teaches causes');
    assert.match(teach, /effect/i, l.id + ' teaches effects');
    assert.match(teach, /response|management|strategy|action/i, l.id + ' teaches responses');
    const examples = new Set(l.steps.map(function (s) { return s.example; }).filter(Boolean));
    assert.ok(examples.size >= 3, l.id + ' rich lesson needs at least 3 worked examples, got ' + examples.size);
  });
  const rich = geo.filter(function (l) { return l.rich; });
  assert.equal(rich.length, 29, '29 rich lessons');
});

test('every Geography lesson has spec reference, teaching, worked examples, 4 key terms, mixed questions including describe/explain/evaluate and data skills', () => {
  geo.forEach(function (l) {
    assert.ok(l.specPoint && /^AQA 8035 /.test(l.specPoint), l.id + ' spec reference');
    assert.equal(l.glossary.length, 4, l.id + ' needs exactly 4 key terms');
    l.glossary.forEach(function (t) { assert.ok(t.term && t.definition, l.id + ' key term and definition'); });
    const qs = l.steps.map(function (s) { return s.question; }).concat([l.finalCheck]);
    assert.equal(qs.length, 20, l.id + ' must have 20 questions to mastery');
    assert.equal(l.minQuestions, 20, l.id + ' minQuestions');
    assert.equal(l.estimatedMin, 30, l.id + ' estimated minutes');
    const types = new Set(qs.map(function (q) { return q.type; }));
    ['typed', 'choice', 'numeric', 'written'].forEach(function (t) { assert.ok(types.has(t), l.id + ' needs question type ' + t); });
    assert.ok(qs.slice(-3).every(function (q) { return q.hard === true; }), l.id + ' last 3 questions are hard');
    const prompts = qs.map(function (q) { return q.prompt.toLowerCase(); }).join(' \n ');
    ['describe', 'explain', 'evaluate'].forEach(function (w) { assert.match(prompts, new RegExp('\\b' + w), l.id + ' needs a question with ' + w); });
    qs.forEach(function (q, i) {
      if (q.type === 'numeric') {
        assert.ok(q.unit && String(q.unit).trim(), l.id + ' numeric question ' + (i + 1) + ' needs a unit');
        assert.ok(Number.isFinite(q.answer), l.id + ' numeric answer finite');
        assert.ok(/^[\x20-\x7E]+$/.test(String(q.unit)), l.id + ' numeric unit is ASCII');
      }
      const shown = Lesson.displayAnswer(q);
      const marked = Lesson.markAnswer(q, shown);
      assert.equal(marked.correct, true, l.id + ' question ' + (i + 1) + ' should mark its own displayed answer right: ' + String(q.prompt).slice(0, 80));
      assert.ok(q.hint, l.id + ' question ' + (i + 1) + ' needs a hint');
    });
    const teach = l.steps[0].teach;
    assert.ok(teach.length >= (l.rich ? 450 : 150), l.id + ' needs full teaching, got ' + teach.length);
    const examples = new Set(l.steps.map(function (s) { return s.example; }).filter(Boolean));
    assert.ok(examples.size >= (l.rich ? 3 : 2), l.id + ' needs worked examples');
    const text = [teach].concat(l.steps.map(function (s) { return s.example; })).concat(qs.map(function (q) { return q.prompt; })).join(' ').toLowerCase();
    assert.match(text, /map|graph|photo|data|table|chart|sketch|satellite|statistic|gis|contour|grid reference|fieldwork|population pyramid|scatter|choropleth/, l.id + ' must include map, graph, photo or data skills');
  });
});

test('Geography skills lessons are marked and cover map, graph, photo, data and fieldwork skills', () => {
  const skills = geo.filter(function (l) { return l.skills; });
  assert.equal(skills.length, 15, '15 skills lessons marked');
  skills.forEach(function (l) {
    assert.equal(l.skillsLabel, 'Geographical skills', l.id + ' skills label');
    assert.equal(l.caseStudy, false, l.id + ' skills lesson is not a case study');
  });
  const byId = {};
  geo.forEach(function (l) { byId[l.id] = l; });
  [['geography-course-map-skills-os-grid-references', /grid reference/i], ['geography-course-map-skills-scale-direction', /scale/i],
    ['geography-course-map-skills-relief-contours', /contour/i], ['geography-course-photograph-field-sketch-skills', /field sketch/i],
    ['geography-course-graph-skills-construct-interpret', /graph/i], ['geography-course-numerical-data-skills', /numerical|calculation/i],
    ['geography-course-statistical-skills-central-spread', /mean|median|mode|range/i],
    ['geography-course-statistical-skills-percentages-scatter', /percentage|scatter/i],
    ['geography-course-qualitative-quantitative-gis', /gis|qualitative|quantitative/i],
    ['geography-course-fieldwork-enquiry-process', /enquiry|hypothesis/i],
    ['geography-course-fieldwork-data-presentation', /presentation|graph|chart/i],
    ['geography-course-issue-evaluation-paper3', /issue evaluation|booklet/i],
    ['geography-course-command-words-9-mark-case-study-questions', /9-mark|9 mark/i]
  ].forEach(function (pair) {
    const l = byId[pair[0]];
    assert.ok(l, 'skills lesson exists: ' + pair[0]);
    const text = [l.title, l.summary, l.steps[0].teach].join(' ');
    assert.match(text, pair[1], pair[0] + ' should cover its skill');
  });
});

test('Geography metadata reaches the engine lesson view and mastery play works with re-teaching', () => {
  const e = freshEngine();
  const snap = e.derive(NOW);
  const chile = snap.lessons.find(function (x) { return x.id === 'geography-course-chile-earthquake-case-study'; });
  assert.ok(chile, 'Chile case study lesson in derived lessons');
  assert.equal(chile.specPoint, 'AQA 8035 3.1.1.2');
  assert.deepEqual(chile.specCodes, ['3.1.1.2']);
  assert.equal(chile.paper, 1);
  assert.equal(chile.paperLabel, 'Paper 1');
  assert.match(chile.paperTitle, /Paper 1/);
  assert.equal(chile.caseStudy, true);
  assert.match(chile.caseStudyName, /Chile 2010/);
  assert.equal(chile.caseStudyLabel, 'Case study: ' + chile.caseStudyName);
  assert.equal(chile.skills, false);
  assert.equal(chile.difficulty, 'Stretch');
  assert.equal(chile.trial, true);
  assert.equal(chile.rich, true);
  e.startLesson({ lessonId: 'geography-course-chile-earthquake-case-study' }, NOW + 1000);
  const view = e.lessonView(NOW + 2000);
  assert.equal(view.lessonId, 'geography-course-chile-earthquake-case-study');
  assert.equal(view.specPoint, 'AQA 8035 3.1.1.2');
  assert.equal(view.paper, 1);
  assert.equal(view.paperLabel, 'Paper 1');
  assert.equal(view.caseStudy, true);
  assert.equal(view.caseStudyLabel, 'Case study: ' + chile.caseStudyName);
  assert.equal(view.trial, true);
  assert.equal(view.questionTotal, 20, 'mastery session has 20 questions');
  const eSkills = freshEngine();
  eSkills.startLesson({ lessonId: 'geography-course-map-skills-os-grid-references' }, NOW + 3000);
  const vSkills = eSkills.lessonView(NOW + 4000);
  assert.equal(vSkills.paper, 3);
  assert.equal(vSkills.paperLabel, 'Paper 3');
  assert.equal(vSkills.skills, true);
  assert.equal(vSkills.skillsLabel, 'Geographical skills');
  assert.equal(vSkills.questionTotal, 20);
  const e2 = freshEngine();
  const played = play(e2, 'geography-course-chile-earthquake-case-study', NOW + 100000, { wrongKeys: ['s0', 's1', 's2', 's3', 's4'] });
  assert.ok(played.record && played.record.completed, 'Geography lesson reaches mastery');
  assert.ok(played.record.totalQuestions >= 20, 'answered at least 20 questions');
  assert.ok(played.record.attempts.filter(function (a) { return !a.correct; }).length >= 5, 'wrong answers were attempted');
  assert.ok(played.record.mastery.credited >= 20, '20 correct answers credited');
  assert.equal(played.record.mastery.queuePending, 0, 'queued skills answered right twice more');
  assert.equal(played.record.mastery.met, true);
});

test('Geography checklist and planner link to the new course and mark paper, case-study, skills and January trial tags', () => {
  const geoTopics = Planner.CHECKLISTS.geography;
  assert.ok(geoTopics.length >= 36, 'Geography checklist has topic entries, got ' + geoTopics.length);
  assert.equal(geoTopics.length, 43, 'Geography checklist has 43 topics');
  geoTopics.forEach(function (t) {
    assert.ok(!t.excluded, t.id + ' is on the January trial list');
    assert.equal(t.trial, true, t.id + ' trial');
    assert.equal(t.examWindow, 'January trial', t.id + ' examWindow');
    assert.ok(t.paper >= 1 && t.paper <= 3, t.id + ' has a paper');
    assert.match(t.title, new RegExp('^Paper ' + t.paper + ' · '), t.id + ' title marks its paper');
    assert.match(t.resource.lessonId, /^geography-course-/, t.id + ' opens a Geography course lesson');
    const l = Bank.getLesson(t.resource.lessonId);
    assert.ok(l, t.id + ' lesson exists');
    assert.equal(l.trial, true, t.id + ' linked lesson is on the January trial list');
    assert.equal(l.paper, t.paper, t.id + ' paper tag matches linked lesson');
    assert.equal(!!t.caseStudy, !!l.caseStudy, t.id + ' case-study tag matches linked lesson');
    assert.equal(!!t.skills, !!l.skills, t.id + ' skills tag matches linked lesson');
    assert.equal(!!t.rich, !!l.rich, t.id + ' rich tag matches linked lesson');
  });
  assert.ok(geoTopics.some(function (t) { return t.paper === 1; }), 'Paper 1 topics');
  assert.ok(geoTopics.some(function (t) { return t.paper === 2; }), 'Paper 2 topics');
  assert.ok(geoTopics.some(function (t) { return t.paper === 3; }), 'Paper 3 topics');
  assert.ok(geoTopics.some(function (t) { return t.caseStudy; }), 'Geography checklist marks case-study topics');
  assert.ok(geoTopics.some(function (t) { return t.skills; }), 'Geography checklist marks skills topics');
  assert.ok(geoTopics.some(function (t) { return t.rich; }), 'Geography checklist marks rich teaching topics');
  const plan = Planner.buildPlan({ now: NOW });
  const geoBlocks = plan.blocks.filter(function (b) { return b.kind === 'exam' && b.subject === 'geography'; });
  assert.ok(geoBlocks.length >= 43, 'Geography blocks scheduled, got ' + geoBlocks.length);
  geoBlocks.forEach(function (b) {
    assert.equal(b.resource.type, 'lesson', b.id);
    assert.match(b.resource.lessonId, /^geography-course-/, 'Geography planner block opens a Geography course lesson: ' + b.id);
    assert.ok(Planner.validLesson(b.resource.lessonId), 'planned Geography lesson exists: ' + b.resource.lessonId);
    assert.match(b.checklistNote, /AQA GCSE Geography 8035/, 'Geography block shows its exam board note');
    assert.match(b.checklistNote, new RegExp('Paper [123]'), 'Geography block shows its paper');
    assert.match(b.checklistNote, /January trial list/, 'Geography block shows January trial list');
  });
  geoTopics.forEach(function (t) { assert.ok(geoBlocks.some(function (b) { return b.topicId === t.id; }), 'Geography checklist topic is scheduled: ' + t.id); });
  const eng = freshEngine();
  const snap = eng.derive(NOW);
  const block = snap.planner.blocks.find(function (b) { return b.kind === 'exam' && b.subject === 'geography' && b.topicId === 'geo-tectonics-chile'; });
  assert.ok(block, 'planner has the Chile case study Geography block');
  eng.startLesson({ lessonId: block.resource.lessonId }, NOW + 1000);
  const v = eng.lessonView(NOW + 2000);
  assert.equal(v.lessonId, 'geography-course-chile-earthquake-case-study');
  assert.equal(v.questionTotal, 20);
  assert.match(v.specPoint, /^AQA 8035 3\.1\.1\.2$/);
  assert.equal(v.paper, 1);
  assert.equal(v.caseStudy, true);
  assert.equal(v.trial, true);
});
