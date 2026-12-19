'use strict';
/* Validate the AQA GCSE Design and Technology 8552/8555 course (Round 13). */
const Lesson = require('../src/core/lesson');
const Teaching = require('../src/core/teaching');
const raw = require('../src/core/lessons/dt8552-course');

let bad = 0;
const ids = new Set();
const expectedRefs = ['3.1.1', '3.1.2', '3.1.3', '3.1.4', '3.1.5', '3.1.6',
  '3.2.1', '3.2.2', '3.2.3', '3.2.4', '3.2.5', '3.2.6', '3.2.7', '3.2.8', '3.2.9', '3.2.10',
  '3.3.1', '3.3.2', '3.3.3', '3.3.4', '3.3.5', '3.3.6', '3.3.7', '3.3.8', '3.3.9', '3.3.10', '3.3.11', '3.3.12',
  'NEA'];
const expectedSections = { core: 28, specialist: 36, designing: 36, nea: 12 };
const seenRefs = {};
const sections = {};
let rich = 0, withFaded = 0, neaRobotMentions = 0;
const cleanList = [];

raw.forEach(function (l) {
  if (ids.has(l.id)) { console.error('duplicate id', l.id); bad++; }
  ids.add(l.id);
  if (!/^dt8552-/.test(l.id)) { console.error('bad id prefix', l.id); bad++; }
  sections[l.section] = (sections[l.section] || 0) + 1;
  if (l.rich) rich++;
  try {
    const clean = Lesson.cleanLesson(l, { source: 'builtin' });
    cleanList.push(clean);
    if (!clean.dtCourse || clean.category !== 'design-technology' || clean.subject !== 'Design and Technology') throw new Error('missing DT course metadata');
    if (clean.level !== 'GCSE' || clean.levelLabel !== 'GCSE 9-1') throw new Error('wrong level metadata');
    if (clean.examBoard !== 'AQA' || clean.schoolSubject !== 'AQA Design and Technology 8552/8555' || clean.qualification !== 'AQA GCSE Design and Technology 8552') throw new Error('missing exam metadata');
    if (!clean.papersLabel || !/^(Paper 1 · 8552|NEA · 8552)$/.test(clean.papersLabel)) throw new Error('bad papers label: ' + clean.papersLabel);
    if (clean.dtPaper !== (clean.papersLabel.indexOf('NEA') === 0 ? 2 : 1)) throw new Error('paper number does not match label');
    if (!expectedRefs.includes(clean.specPoint)) throw new Error('bad spec ref: ' + clean.specPoint);
    if (!['Foundation', 'Core', 'Stretch'].includes(clean.difficulty)) throw new Error('bad difficulty: ' + clean.difficulty);
    if (clean.section !== l.section || !clean.sectionTitle || clean.unit !== clean.section) throw new Error('bad section metadata');
    if (clean.trial !== true || clean.trialLabel !== 'January trial list') throw new Error('not marked January trial list');
    if (!/14 Jan 2027/.test(clean.trialNote || '')) throw new Error('trial note lacks Thu 14 Jan 2027');
    if (clean.steps.length !== 19 || !clean.finalCheck) throw new Error('not 19 steps plus final check');
    const qs = clean.steps.map(function (s) { return s.question; }).concat([clean.finalCheck]);
    if (qs.length !== 20) throw new Error('not 20 questions');
    const types = new Set(qs.map(function (q) { return q.type; }));
    ['typed', 'choice', 'numeric', 'written'].forEach(function (t) { if (!types.has(t)) throw new Error('missing question type ' + t); });
    qs.forEach(function (q, i) {
      const shown = Lesson.displayAnswer(q);
      const mark = Lesson.markAnswer(q, shown);
      if (!mark.correct) throw new Error('q' + (i + 1) + ' does not mark its own answer: ' + q.prompt + ' -> ' + shown);
    });
    if (clean.rich) {
      if (!/^dt-/.test(l.misconception || '')) throw new Error('rich lesson needs a DT misconception id');
      if (!Teaching.ruleById(l.misconception)) throw new Error('misconception id not in teaching library: ' + l.misconception);
      if (!qs.some(function (q) { return q.misconceptionId === l.misconception; })) throw new Error('no question carries the misconception id');
      if (!Array.isArray(clean.teachBack) || clean.teachBack.length < 3) throw new Error('rich lesson needs 3+ teachBack points');
      const st = clean.steps[0];
      if (!st.styles || !st.styles.analogy || !st.styles.formal) throw new Error('rich lesson needs analogy and formal styles');
      if (!st.faded || !st.faded.answer) throw new Error('rich lesson needs a faded example');
      if (new Set(clean.steps.map(function (x) { return x.example; })).size < 2) throw new Error('rich lesson needs 2+ worked examples');
      withFaded++;
    }
    if (clean.section === 'nea') {
      if (!/robot|ball/i.test(JSON.stringify(clean))) throw new Error('NEA lesson lacks robot/ball context');
      neaRobotMentions++;
    }
    const blob = JSON.stringify(clean);
    if (!/robot|ball|product|material|design/i.test(blob)) throw new Error('lesson lacks design and technology context');
    seenRefs[clean.specPoint] = (seenRefs[clean.specPoint] || 0) + 1;
  } catch (e) {
    bad++;
    console.error('FAIL', l.id, e.message);
  }
});

const missing = expectedRefs.filter(function (r) { return !seenRefs[r]; });
const extra = Object.keys(seenRefs).filter(function (r) { return !expectedRefs.includes(r); });
if (missing.length) { console.error('Missing spec refs:', missing.join(', ')); bad++; }
if (extra.length) { console.error('Unexpected spec refs:', extra.join(', ')); bad++; }
Object.keys(expectedSections).forEach(function (sec) {
  if ((sections[sec] || 0) !== expectedSections[sec]) { console.error('Section count mismatch for ' + sec + ': ' + sections[sec] + ' expected ' + expectedSections[sec]); bad++; }
});
if (raw.length < 100) { console.error('Expected 100+ lessons, got ' + raw.length); bad++; }
if (raw.length !== 112) { console.error('Expected 112 lessons, got ' + raw.length); bad++; }
if (rich !== 16) { console.error('Expected 16 rich lessons, got ' + rich); bad++; }
if (neaRobotMentions !== 12) { console.error('Expected 12 NEA robot lessons, got ' + neaRobotMentions); bad++; }

const PP = require('../src/core/past-papers');
let cov = { total: 0, realLessons: 0, originalOnlyLessons: 0 };
try { cov = PP.coverage(cleanList); } catch (e) { console.error('coverage check failed:', e.message); bad++; }
if (cov.total !== 112 || cov.realLessons !== 112 || cov.originalOnlyLessons !== 0) {
  console.error('Unexpected past-paper coverage (Round 18: all 112 lessons need 8 real AQA 8552 questions):', JSON.stringify(cov)); bad++;
}
cleanList.forEach(function (l) {
  const qs = PP.questionsForLesson(l);
  if (qs.length < 8) { console.error('Not enough past-paper questions for', l.id, qs.length); bad++; return; }
  if (!qs.every(function (q) { return q.real; })) { console.error('DT lesson has an original question', l.id); bad++; }
  qs.forEach(function (q) {
    if (q.board !== 'AQA' || q.code !== '8552') { console.error('DT question is not AQA 8552', l.id, q.id, q.board, q.code); bad++; }
    if (!q.url || !q.markSchemeUrl || !q.questionRef || !q.year) { console.error('DT question lacks source details', l.id, q.id); bad++; }
  });
});

const Planner = require('../src/core/planner');
const dtTopics = (Planner.CHECKLISTS['design-technology'] || []).filter(function (t) { return t.dt8552; });
if (dtTopics.length !== 9) { console.error('Expected 9 DT 8552 checklist topics, got ' + dtTopics.length); bad++; }
dtTopics.forEach(function (t) {
  if (!Planner.validLesson(t.lessonId)) { console.error('DT topic has invalid lesson', t.id, t.lessonId); bad++; }
  if (!t.section || !Array.isArray(t.refs) || !t.refs.length) { console.error('DT topic missing section/refs', t.id); bad++; }
});
Planner.CHECKLISTS['design-technology'].forEach(function (t) { if (!Planner.validLesson(t.lessonId) && t.resource && t.resource.type === 'lesson') { console.error('DT checklist topic has dead lesson', t.id, t.lessonId); bad++; } });
if (Planner.WEIGHTS['design-technology'] !== 8) { console.error('DT planner weight should be 8, got ' + Planner.WEIGHTS['design-technology']); bad++; }
const sumWeights = Object.keys(Planner.WEIGHTS).reduce(function (n, k) { return n + Planner.WEIGHTS[k]; }, 0);
if (sumWeights !== 100) { console.error('Planner weights do not sum to 100: ' + sumWeights); bad++; }
const exam = Planner.EXAM_DATES.find(function (e) { return e.subject === 'design-technology'; });
if (!exam || exam.title !== 'DT 8552' || exam.y !== 2027 || exam.m !== 0 || exam.d !== 14 || exam.h !== 13 || exam.min !== 30) { console.error('DT trial exam date/time/title is wrong', JSON.stringify(exam)); bad++; }
const plan = Planner.buildPlan({ now: new Date(2026, 11, 19, 0, 0).getTime() });
const scheduled = plan.blocks.filter(function (b) { return b.subject === 'design-technology' && /^dt8552-/.test(String(b.topicId || '')); });
dtTopics.forEach(function (t) {
  const hit = scheduled.filter(function (b) { return b.topicId === t.id; });
  if (!hit.length) { console.error('DT topic not scheduled', t.id); bad++; return; }
  if (!hit.some(function (b) { return b.start < new Date(2027, 0, 14, 13, 30).getTime(); })) { console.error('DT topic not scheduled before trial', t.id); bad++; }
  if (!/AQA GCSE Design and Technology 8552\/8555.*Paper 1 written paper \+ NEA.*January trial list.*Thu 14 Jan 2027 13:30/.test(hit[0].checklistNote || '')) { console.error('DT checklist note wrong for', t.id, hit[0].checklistNote); bad++; }
});
['types-of-forces', 'tolerances', 'six-rs', 'one-off-batch', 'robot-testing-and-evaluation'].forEach(function (slug) {
  const l = cleanList.find(function (x) { return x.id === 'dt8552-' + slug; });
  if (!l) { console.error('Missing sample DT lesson', slug); bad++; return; }
  const cls = Planner.classifyLesson(l);
  if (cls.subject !== 'design-technology' || !/^dt8552-/.test(cls.topicId || '')) { console.error('classifyLesson for DT is wrong', slug, JSON.stringify(cls)); bad++; }
});
if (Planner.normSubject('AQA Design and Technology 8552/8555') !== 'design-technology' || Planner.normSubject('GCSE Design and Technology') !== 'design-technology' || Planner.normSubject('8552') !== 'design-technology' || Planner.normSubject('DT 8552') !== 'design-technology') { console.error('DT aliases missing'); bad++; }

console.log('DT 8552 lessons:', raw.length, '| Rich:', rich, '| Clean failures:', bad);
console.log('Sections:', JSON.stringify(sections));
console.log('Spec refs covered:', Object.keys(seenRefs).length, '/', expectedRefs.length);
console.log('Difficulty:', raw.reduce(function (a, l) { a[l.difficulty] = (a[l.difficulty] || 0) + 1; return a; }, {}));
console.log('Rich lessons with styled/faded content:', withFaded, '| NEA lessons with robot context:', neaRobotMentions);
console.log('Real past-paper matches: ' + cov.realLessons + ' / ' + cov.total + ' lessons (Round 18: all have 8 real AQA 8552 questions, ' + cov.originalOnlyLessons + ' original-only)');
console.log('Planner DT weight:', Planner.WEIGHTS['design-technology'], '| DT topics:', dtTopics.length, '| scheduled DT blocks:', scheduled.length, '| all before trial:', scheduled.every(function (b) { return b.start < new Date(2027, 0, 14, 13, 30).getTime(); }));
if (bad) process.exit(1);
