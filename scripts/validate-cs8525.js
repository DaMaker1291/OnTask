'use strict';
/* Validate the AQA GCSE Computer Science 8525 course (Round 12). */
const Lesson = require('../src/core/lesson');
const Teaching = require('../src/core/teaching');
const raw = require('../src/core/lessons/cs8525-course');

let bad = 0;
const ids = new Set();
const expectedRefs = ['3.1.1', '3.1.2', '3.1.3', '3.1.4',
  '3.2.1', '3.2.2', '3.2.3', '3.2.4', '3.2.5', '3.2.6', '3.2.7', '3.2.8', '3.2.9', '3.2.10', '3.2.11',
  '3.3.1', '3.3.2', '3.3.3', '3.3.4', '3.3.5', '3.3.6', '3.3.7', '3.3.8',
  '3.4.1', '3.4.2', '3.4.3', '3.4.4', '3.4.5',
  '3.5', '3.6.1', '3.6.2.1', '3.6.2.2', '3.6.3', '3.7.1', '3.7.2', '3.8'];
const expectedSections = { algorithms: 15, programming: 30, data: 25, systems: 21, networks: 8, security: 11, databases: 10, ethics: 8 };
const seenRefs = {};
const sections = {};
let rich = 0, withFaded = 0, withCode = 0, withTable = 0, withCSharp = 0;
const cleanList = [];

raw.forEach(function (l) {
  if (ids.has(l.id)) { console.error('duplicate id', l.id); bad++; }
  ids.add(l.id);
  if (!/^cs8525-/.test(l.id)) { console.error('bad id prefix', l.id); bad++; }
  sections[l.section] = (sections[l.section] || 0) + 1;
  if (l.rich) rich++;
  try {
    const clean = Lesson.cleanLesson(l, { source: 'builtin' });
    cleanList.push(clean);
    if (!clean.csCourse || clean.category !== 'computer-science' || clean.subject !== 'Computer Science') throw new Error('missing CS course metadata');
    if (clean.level !== 'GCSE' || clean.levelLabel !== 'GCSE 9-1') throw new Error('wrong level metadata');
    if (clean.examBoard !== 'AQA' || clean.schoolSubject !== 'AQA Computing 8525A' || clean.qualification !== 'AQA GCSE Computer Science 8525') throw new Error('missing exam metadata');
    if (!clean.papersLabel || !/^Paper [12]/.test(clean.papersLabel) || clean.csPaper !== (clean.papersLabel.indexOf('Paper 1') === 0 ? 1 : 2)) throw new Error('bad paper metadata');
    if (!expectedRefs.includes(clean.specPoint)) throw new Error('bad spec ref: ' + clean.specPoint);
    if (!['Foundation', 'Core', 'Stretch'].includes(clean.difficulty)) throw new Error('bad difficulty: ' + clean.difficulty);
    if (clean.section !== l.section || !clean.sectionTitle || clean.unit !== clean.section) throw new Error('bad section metadata');
    if (clean.trial !== true || clean.trialLabel !== 'January trial list') throw new Error('not marked January trial list');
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
      if (!/^cs-/.test(l.misconception || '')) throw new Error('rich lesson needs a CS misconception id');
      if (!Teaching.ruleById(l.misconception)) throw new Error('misconception id not in teaching library: ' + l.misconception);
      if (!qs.some(function (q) { return q.misconceptionId === l.misconception; })) throw new Error('no question carries the misconception id');
      if (!Array.isArray(clean.teachBack) || clean.teachBack.length < 3) throw new Error('rich lesson needs 3+ teachBack points');
      const st = clean.steps[0];
      if (!st.styles || !st.styles.analogy || !st.styles.formal) throw new Error('rich lesson needs analogy and formal styles');
      if (!st.faded || !st.faded.answer) throw new Error('rich lesson needs a faded example');
      withFaded++;
    }
    const text = JSON.stringify(clean);
    if (/```csharp/.test(text)) withCSharp++;
    if (/```/.test(text)) withCode++;
    if (/\| --- \|/.test(text)) withTable++;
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
if (raw.length !== 128) { console.error('Expected 128 lessons, got ' + raw.length); bad++; }
if (rich < 18) { console.error('Expected at least 18 rich lessons, got ' + rich); bad++; }

const PP = require('../src/core/past-papers');
let cov = { total: 0, realLessons: 0, originalOnlyLessons: 0 };
try { cov = PP.coverage(cleanList); } catch (e) { console.error('coverage check failed:', e.message); bad++; }
if (cov.total !== 128 || cov.realLessons !== 128 || cov.originalOnlyLessons !== 0) {
  console.error('Unexpected past-paper coverage (Round 18: all 128 lessons need 8 real questions):', JSON.stringify(cov)); bad++;
}
const realIds = ['cs8525-binary-denary-conversions', 'cs8525-boolean-expressions-circuits', 'cs8525-operating-system-functions', 'cs8525-compilers-interpreters-assemblers', 'cs8525-ram-rom-cache-registers', 'cs8525-comparing-file-units', 'cs8525-cpu-components', 'cs8525-network-protocols-intro', 'cs8525-sql-delete', 'cs8525-cyber-security-fundamentals', 'cs8525-type-conversion-casting', 'cs8525-binary-search'];
realIds.forEach(function (id) {
  const l = cleanList.find(function (x) { return x.id === id; });
  if (!l) { console.error('Missing mapped real-paper lesson', id); bad++; return; }
  const qs = PP.questionsForLesson(l);
  if (qs.length < 8 || !qs.every(function (q) { return q.real; })) { console.error('Mapped lesson does not have 8 real questions', id, qs.length); bad++; }
});
cleanList.forEach(function (l) {
  const qs = PP.questionsForLesson(l);
  if (qs.length < 8 || !qs.every(function (q) { return q.real; })) { console.error('CS lesson does not end with 8 real questions', l.id, qs.length); bad++; }
});

const Planner = require('../src/core/planner');
const csTopics = (Planner.CHECKLISTS['computer-science'] || []).filter(function (t) { return t.cs8525; });
if (csTopics.length !== 8) { console.error('Expected 8 CS 8525 checklist topics, got ' + csTopics.length); bad++; }
csTopics.forEach(function (t) { if (!Planner.validLesson(t.lessonId)) { console.error('CS topic has invalid lesson', t.id, t.lessonId); bad++; } });
if (Planner.WEIGHTS['computer-science'] < 8) { console.error('CS planner weight is too low: ' + Planner.WEIGHTS['computer-science']); bad++; }
const sumWeights = Object.keys(Planner.WEIGHTS).reduce(function (n, k) { return n + Planner.WEIGHTS[k]; }, 0);
if (sumWeights !== 100) { console.error('Planner weights do not sum to 100: ' + sumWeights); bad++; }
const exam = Planner.EXAM_DATES.find(function (e) { return e.subject === 'computer-science'; });
if (!exam || exam.title !== 'Computing 8525A' || exam.y !== 2027 || exam.m !== 0 || exam.d !== 15 || exam.h !== 9) { console.error('CS trial exam date/title is wrong'); bad++; }
const plan = Planner.buildPlan({ now: new Date(2026, 11, 19, 0, 0).getTime() });
const scheduled = plan.blocks.filter(function (b) { return b.subject === 'computer-science' && /^cs8525-/.test(String(b.topicId || '')); });
csTopics.forEach(function (t) {
  const hit = scheduled.filter(function (b) { return b.topicId === t.id; });
  if (!hit.length) { console.error('CS topic not scheduled', t.id); bad++; return; }
  if (!hit.some(function (b) { return b.start < new Date(2027, 0, 15, 9, 0).getTime(); })) { console.error('CS topic not scheduled before trial', t.id); bad++; }
  if (!/AQA GCSE Computer Science 8525 \(school: AQA Computing 8525A\).*Paper 1 \/ Paper 2.*C# examples.*January trial list/.test(hit[0].checklistNote || '')) { console.error('CS checklist note wrong for', t.id, hit[0].checklistNote); bad++; }
});
const sampleLesson = cleanList.find(function (l) { return l.id === 'cs8525-binary-search'; });
const cls = Planner.classifyLesson(sampleLesson);
if (cls.subject !== 'computer-science' || cls.topicId !== 'cs8525-algorithms') { console.error('classifyLesson for CS is wrong', JSON.stringify(cls)); bad++; }
if (Planner.normSubject('AQA Computing 8525A') !== 'computer-science' || Planner.normSubject('Computing 8525A') !== 'computer-science') { console.error('CS aliases missing'); bad++; }

console.log('Lessons:', raw.length, 'Rich:', rich, 'Clean failures:', bad);
console.log('Sections:', JSON.stringify(sections));
console.log('Spec refs covered:', Object.keys(seenRefs).length, '/', expectedRefs.length);
console.log('Difficulty:', raw.reduce(function (a, l) { a[l.difficulty] = (a[l.difficulty] || 0) + 1; return a; }, {}));
console.log('Rich lessons with styled/faded content:', withFaded, '| Lessons with C# code:', withCSharp, '| with code blocks:', withCode, '| with tables:', withTable);
console.log('Real past-paper matches: ' + cov.realLessons + ' / ' + cov.total + ' lessons (Round 18: all have 8 real questions, ' + cov.originalOnlyLessons + ' original-only)');
console.log('Planner CS weight:', Planner.WEIGHTS['computer-science'], '| CS topics:', csTopics.length, '| scheduled CS blocks:', scheduled.length, '| all before trial:', scheduled.every(function (b) { return b.start < new Date(2027, 0, 15, 9, 0).getTime(); }));
if (bad) process.exit(1);
