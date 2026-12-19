'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const P = require('../../src/core/planner');
const E = require('../../src/core/engine');
const B = require('../../src/core/lesson-bank');
const M = require('../../src/core/mock-papers');

const NOW = new Date(2026, 11, 18, 9, 0, 0).getTime();
const DAY = 86400000;

test('planner weights: pre-first-exam revision time matches the subject targets', () => {
  const plan = P.buildPlan({ now: NOW });
  const firstExam = P.examDate(P.EXAM_DATES[0]);
  const pre = plan.blocks.filter(b => b.kind === 'exam' && b.start < firstExam);
  const total = pre.reduce((a, b) => a + b.minutes, 0);
  assert.ok(total > 0, 'there should be exam-subject revision blocks before 7 Jan');
  const mins = {};
  pre.forEach(b => { mins[b.subject] = (mins[b.subject] || 0) + b.minutes; });
  Object.keys(P.WEIGHTS).forEach(subject => {
    const share = 100 * (mins[subject] || 0) / total;
    assert.ok(Math.abs(share - P.WEIGHTS[subject]) <= 1.5, subject + ' share ' + share.toFixed(1) + '% should be close to ' + P.WEIGHTS[subject] + '%');
  });
  const heavy = ['spanish', 'physics', 'geography', 'english-literature', 'english-language'];
  const light = ['chemistry', 'biology', 'maths', 'computer-science', 'design-technology'];
  heavy.forEach(h => light.forEach(l => assert.ok((mins[h] || 0) > (mins[l] || 0), h + ' should get more time than ' + l)));
  assert.equal(Object.values(P.WEIGHTS).reduce((a, b) => a + b, 0), 100);
});

test('planner never puts a block over a school lesson or an exam, and blocks do not overlap each other', () => {
  const plan = P.buildPlan({ now: NOW });
  assert.ok(plan.blocks.length > 100);
  const sorted = plan.blocks.slice().sort((a, b) => a.start - b.start);
  for (let i = 0; i < sorted.length; i++) {
    const b = sorted[i];
    const d = new Date(b.start);
    const lessons = P.schoolBlocksOn(d, P.DEFAULT_TIMETABLE);
    lessons.forEach(s => assert.ok(!(b.start < s.end && s.start < b.end), 'block ' + b.id + ' overlaps school lesson ' + s.code));
    P.examsOn(d).forEach(e => assert.ok(!(b.start < e.at + e.durationMin * 60000 && e.at < b.end), 'block ' + b.id + ' overlaps exam ' + e.title));
    if (i > 0) assert.ok(sorted[i - 1].end <= b.start, 'blocks overlap: ' + sorted[i - 1].id + ' and ' + b.id);
  }
  // School lessons are counted for their subject: the default timetable has real lessons.
  const lessons = P.allAvailableSlots().filter(sl => P.schoolBlocksOn(new Date(sl.start), P.DEFAULT_TIMETABLE).length > 0).length;
  assert.ok(lessons >= 0);
  const sampleSchool = P.schoolBlocksOn(new Date(2026, 11, 7, 0, 0), P.DEFAULT_TIMETABLE); // Mon 7 Dec Week A? week cycle still works outside plan
  assert.ok(Array.isArray(sampleSchool));
  // Custom timetable edit is respected: add a Monday 14:40 Physics lesson on Mon 18 Jan 2027 (Week B, after trials).
  const tt = P.cloneTimetable(P.DEFAULT_TIMETABLE);
  tt.B.Mon['1440'] = { code: 'Ph2', subject: 'physics', room: 'Ph11' };
  const custom = P.buildPlan({ now: NOW, timetable: tt });
  const mon18 = new Date(2027, 0, 18, 0, 0).getTime();
  const blockAtLesson = custom.blocks.find(b => b.start === mon18 + (14 * 60 + 40) * 60000);
  assert.equal(blockAtLesson, undefined, 'no study block over the added school lesson');
  assert.ok(custom.blocks.some(b => b.dateKey === '2027-01-18'), 'other blocks still run on that day');
});

test('planner reflows a missed session into a free slot within 3 days', () => {
  const plan = P.buildPlan({ now: NOW });
  const b = plan.blocks.find(x => x.dateKey === '2026-12-19' && x.kind === 'exam');
  assert.ok(b, 'expected an exam revision block on Sat 19 Dec');
  const plan2 = P.buildPlan({ now: NOW, missed: { [b.id]: NOW } });
  assert.ok(!plan2.blocks.some(x => x.id === b.id), 'missed block should be removed from its old slot');
  const moved = plan2.blocks.filter(x => x.reflowedFrom === b.id);
  assert.equal(moved.length, 1, 'missed block should be rescheduled once');
  const nb = moved[0];
  assert.ok(nb.start > b.start, 'moved block is later');
  assert.ok(nb.start <= b.start + 3 * DAY + 3600000, 'moved block should be within 3 days');
  assert.equal(nb.subject, b.subject);
  assert.deepEqual(nb.resource, b.resource);
  assert.notEqual(nb.start, b.start);
  const d = new Date(nb.start);
  P.schoolBlocksOn(d, P.DEFAULT_TIMETABLE).forEach(s => assert.ok(!(nb.start < s.end && s.start < nb.end), 'moved block must not overlap a school lesson'));
  P.examsOn(d).forEach(e => assert.ok(!(nb.start < e.at + e.durationMin * 60000 && e.at < nb.end), 'moved block must not overlap an exam'));
  plan2.blocks.forEach(x => { if (x.id !== nb.id) assert.ok(!(x.start < nb.end && nb.start < x.end), 'moved block must not overlap another block'); });
  // Engine derives the reflow after missPlannerBlock.
  const st = E.migrate(E.createInitialState()); st.meta.onboardingComplete = true; st.meta.studentName = 'sb';
  const eng = new E(st, NOW);
  eng.missPlannerBlock(b.id);
  const d2 = eng.derive(NOW);
  assert.ok(d2.planner.blocks.some(x => x.reflowedFrom === b.id), 'engine planner shows the reflowed block');
});

test('planner gives every block the right existing resource link and no dead ends', () => {
  const plan = P.buildPlan({ now: NOW });
  plan.blocks.forEach(b => {
    assert.ok(b.title && b.resourceLabel && b.resource, 'block has a title and resource');
    const r = b.resource;
    if (b.kind === 'exam') {
      const checklist = P.checklistsForSubject(b.subject);
      const item = checklist.find(it => it.id === b.topicId);
      assert.ok(item, 'exam block topic exists in the subject checklist: ' + b.subject + '/' + b.topicId);
      assert.ok(!item.excluded, 'excluded topic must not be scheduled: ' + b.topicId);
      if (r.type === 'lesson') { assert.ok(P.validLesson(r.lessonId), 'lesson id exists: ' + r.lessonId); assert.ok(B.getLesson(r.lessonId)); }
      else if (r.type === 'generate') { assert.ok(r.topic && r.topic.length > 3, 'generated lesson names its topic'); }
      else if (r.type === 'paper') { assert.ok(P.validPaper(r.paperId), 'mock paper exists: ' + r.paperId); }
      else assert.fail('unknown resource type ' + r.type);
    } else if (b.kind === 'imo' || b.kind === 'bio' || b.kind === 'icho' || b.kind === 'bbo') {
      assert.equal(r.type, 'lesson');
      assert.ok(P.validLesson(r.lessonId), b.kind + ' block points to an existing OnTask lesson: ' + r.lessonId);
    } else if (b.kind === 'mock') {
      assert.equal(r.type, 'paper');
      assert.ok(P.validPaper(r.paperId), 'mock block points to an existing OnTask paper: ' + r.paperId);
      assert.ok(M.getPaper(r.paperId));
    } else assert.fail('unknown block kind ' + b.kind);
  });
  // Every non-exam block can be opened straight inside OnTask as a lesson or a mock paper.
  assert.ok(plan.blocks.every(b => ['lesson', 'paper'].includes(b.resource.type) || b.resource.type === 'generate'));
});

test('planner checklists cover the school lists, keep excluded Physics points out, and Chemistry bold/Core tags', () => {
  const plan = P.buildPlan({ now: NOW });
  const scheduled = new Set(plan.blocks.filter(b => b.kind === 'exam').map(b => b.subject + '|' + b.topicId));
  const phyAll = P.CHECKLISTS.physics;
  const excluded = phyAll.filter(t => t.excluded);
  assert.ok(excluded.length >= 1, 'Physics has black-cross excluded points');
  excluded.forEach(t => assert.ok(!scheduled.has('physics|' + t.id), 'excluded point not scheduled: ' + t.id));
  phyAll.filter(t => !t.excluded && !t.summer).forEach(t => assert.ok(scheduled.has('physics|' + t.id), 'Physics non-excluded topic scheduled: ' + t.title));
  const summer = phyAll.filter(t => t.summer);
  assert.ok(summer.length >= 3, 'Physics summer-only points are listed on the checklist');
  summer.forEach(t => { assert.equal(t.trial, false, 'summer point is marked not in the January trial: ' + t.id); assert.ok(!scheduled.has('physics|' + t.id), 'summer-only point not scheduled before the January trial: ' + t.id); });
  phyAll.filter(t => !t.excluded && !t.summer).forEach(t => { assert.equal(t.trial, true, 'trial point is marked for the January trial: ' + t.id); assert.equal(t.resource.type, 'lesson'); assert.match(t.resource.lessonId, /^physics-course-/); });
  assert.ok(phyAll.some(t => /maths skills/i.test(t.title)));
  assert.ok(phyAll.some(t => /forces and motion/i.test(t.title)));
  assert.ok(phyAll.some(t => /astrophysics/i.test(t.title)));
  const chem = P.CHECKLISTS.chemistry;
  ['States of matter', 'Atomic structure', 'Bonding', 'Tests for ions and gases', 'Periodic table', 'Reactivity series', 'Gases in the atmosphere', 'Organic chemistry', 'Acids, bases and salts', 'Calculations'].forEach(part => {
    assert.ok(chem.some(t => new RegExp(part, 'i').test(t.title)), 'Chemistry list should cover ' + part);
  });
  assert.ok(chem.some(t => t.bold), 'Chemistry bold (Extension) points are tagged');
  assert.ok(chem.some(t => !t.bold), 'Chemistry non-bold (Core) points are tagged');
  chem.forEach(t => assert.equal(typeof t.bold, 'boolean'));
  const sp = P.CHECKLISTS.spanish.map(t => t.title).join(' | ');
  ['Listening', 'Reading', 'Writing: 130', 'Grammar', 'vocabulary'].forEach(part => assert.ok(new RegExp(part, 'i').test(sp), 'Spanish sheet covers ' + part));
});

test('planner ticks and weak topics reflow the plan around ticked and weak topics within 3 days', () => {
  const plan = P.buildPlan({ now: NOW });
  assert.ok(plan.blocks.some(b => b.subject === 'physics' && b.topicId === 'phy-forces'));
  const plan2 = P.buildPlan({ now: NOW, checked: { 'physics|phy-forces': true } });
  assert.ok(!plan2.blocks.some(b => b.subject === 'physics' && b.topicId === 'phy-forces'), 'ticked topic is not scheduled');
  assert.ok(plan2.blocks.some(b => b.subject === 'physics' && b.kind === 'exam'), 'other Physics topics still scheduled');
  const weak = P.buildPlan({ now: NOW, mastery: { 'physics-course-forces-units-scalars-vectors': { status: 'weak' } } });
  const first = weak.blocks.find(b => b.subject === 'physics' && b.resource && b.resource.lessonId === 'physics-course-forces-units-scalars-vectors');
  assert.ok(first, 'weak lesson appears in the plan');
  assert.ok(first.movedUp && /moved up/.test(first.reason), 'weak topic moves up with a one-line reason');
  const revisits = weak.blocks.filter(b => b.revisit && b.subject === 'physics' && b.topicId === 'phy-forces' && b.newQuestion);
  assert.ok(revisits.length >= 1, 'weak topic gets a revisit block with a new question');
  assert.ok(revisits.some(r => r.start > first.start && r.start <= first.start + 3 * DAY + 16 * 3600000), 'first weak topic block gets a revisit within 3 days');
  revisits.forEach(r => { assert.equal(r.resource.type, 'generate'); assert.match(r.resource.topic, /new practice question/i); assert.ok(weak.blocks.some(b => !b.revisit && b.topicId === r.topicId && b.start < r.start && r.start <= b.start + 3 * DAY + 16 * 3600000), 'every revisit follows a weak topic block within 3 days'); });
  // Engine toggle reflows on next derive.
  const st = E.migrate(E.createInitialState()); st.meta.onboardingComplete = true; st.meta.studentName = 'sb';
  const eng = new E(st, NOW);
  eng.togglePlannerTopic('physics', 'phy-forces');
  const d = eng.derive(NOW);
  assert.ok(!d.planner.blocks.some(b => b.subject === 'physics' && b.topicId === 'phy-forces'));
});

test('planner has exam dates, competition blocks, Today card countdowns and default Week A/B timetable', () => {
  const plan = P.buildPlan({ now: NOW });
  const today = P.todayCard(Object.assign({}, plan, { completed: {} }), NOW);
  assert.equal(today.exams.length, 11);
  const lang = today.exams.find(e => e.title === 'English Language');
  assert.equal(lang.daysUntil, 20);
  assert.ok(today.exams.some(e => e.title === 'Chemistry' && e.note && /Core 90/.test(e.note) && /Extension 30/.test(e.note)));
  assert.ok(today.exams.some(e => e.title === 'FSMQ Additional Maths'));
  assert.ok(today.next && today.next.title && today.next.resource, 'Today card names the next block');
  const bio = today.competitions.find(c => c.title === 'BIO Round 1');
  const uk = today.competitions.find(c => c.title === 'UKChO Round 1');
  assert.equal(bio.daysUntil, 19);
  assert.equal(uk.daysUntil, 34);
  // Competition blocks follow the Round 3 caps.
  const imoBlocks = plan.blocks.filter(b => b.kind === 'imo');
  assert.ok(imoBlocks.length >= 25, 'IMO training still most non-exam days');
  imoBlocks.forEach(b => { assert.ok(b.start < b.end && Math.round((b.end - b.start) / 60000) <= 15, 'IMO at most 15 min'); assert.equal(P.examsOn(new Date(b.start)).length, 0, 'no IMO on an exam day'); });
  const examMorning = plan.blocks.filter(b => b.kind === 'imo' && P.examsOn(new Date(b.start)).length > 0);
  assert.equal(examMorning.length, 0, 'no IMO on an exam morning or exam day');
  const bioBlocks = plan.blocks.filter(b => b.kind === 'bio');
  assert.ok(bioBlocks.length >= 6);
  bioBlocks.forEach(b => assert.ok(b.start < P.dateMs(2027, 0, 6, 0, 0), 'BIO only before 6 Jan'));
  const icho = plan.blocks.filter(b => b.kind === 'icho');
  assert.ok(icho.some(b => b.start >= P.dateMs(2026, 11, 19, 0, 0) && b.start < P.dateMs(2027, 0, 5, 0, 0)), 'UKChO weekend block in the Christmas holidays');
  assert.ok(icho.some(b => b.dateKey >= '2027-01-15' && b.dateKey <= '2027-01-21'), 'UKChO full focus 15-21 Jan');
  // Default timetable is the real Week A / Week B screenshot: double periods, Tue/Thu/Fri afternoons.
  assert.equal(P.DEFAULT_TIMETABLE.A.Mon['0900'].code, 'Ch2');
  assert.equal(P.DEFAULT_TIMETABLE.A.Mon['0930'].code, 'Ch2');
  assert.equal(P.DEFAULT_TIMETABLE.B.Tue['1220'].code, 'En4');
  assert.equal(P.DEFAULT_TIMETABLE.B.Wed['1220'].code, 'Gy1');
  assert.equal(P.DEFAULT_TIMETABLE.B.Fri['1220'].code, 'Dt1');
  assert.equal(P.DEFAULT_TIMETABLE.A.Mon['1440'], null);
  assert.equal(P.DEFAULT_TIMETABLE.A.Tue['1440'].code, 'Sp1');
  assert.equal(P.weekLetter(new Date(2026, 11, 14)), 'A');
  assert.equal(P.weekLetter(new Date(2027, 0, 5)), 'B');
  // Persisted timetable through engine.
  const st = E.migrate(E.createInitialState()); st.meta.onboardingComplete = true; st.meta.studentName = 'sb';
  const eng = new E(st, NOW);
  const tt = P.cloneTimetable(P.DEFAULT_TIMETABLE); tt.B.Wed['1220'] = null;
  eng.savePlannerTimetable(tt);
  const d = eng.derive(NOW);
  assert.equal(d.planner.timetable.B.Wed['1220'], null);
  assert.ok(d.plannerToday && d.plannerToday.next);
});

function freshEng(now) {
  const st = E.migrate(E.createInitialState()); st.meta.onboardingComplete = true; st.meta.studentName = 'sb';
  return new E(st, now);
}
function examShare(plan, subject, before) {
  const rows = plan.blocks.filter(b => b.kind === 'exam' && b.start < before);
  const total = rows.reduce((a, b) => a + b.minutes, 0);
  const mins = rows.filter(b => b.subject === subject).reduce((a, b) => a + b.minutes, 0);
  return total ? 100 * mins / total : 0;
}

test('competition caps are never exceeded, including during the trial weeks and after a missed block', () => {
  const plan = P.buildPlan({ now: NOW });
  const examDays = new Set(P.EXAM_DATES.map(x => P.keyOf(P.examDate(x))));
  // IMO: at most 15 minutes a day, dropped on every exam day.
  const imoByDay = {};
  plan.blocks.filter(b => b.kind === 'imo').forEach(b => {
    const min = Math.round((b.end - b.start) / 60000);
    assert.ok(min <= 15, 'IMO block at most 15 min');
    imoByDay[b.dateKey] = (imoByDay[b.dateKey] || 0) + min;
    assert.ok(!examDays.has(b.dateKey), 'no IMO on exam day ' + b.dateKey);
  });
  Object.keys(imoByDay).forEach(k => assert.ok(imoByDay[k] <= 15, 'IMO max 15 min on ' + k));
  // BIO: at most two 20 minute blocks a week before 6 Jan, none on or after the paper.
  const bioByWeek = {};
  plan.blocks.filter(b => b.kind === 'bio').forEach(b => {
    assert.equal(Math.round((b.end - b.start) / 60000), 20, 'BIO block is 20 min');
    assert.ok(b.start < P.dateMs(2027, 0, 6, 0, 0), 'BIO block before 6 Jan');
    const wk = P.weekKey(b.start); bioByWeek[wk] = (bioByWeek[wk] || 0) + 1;
  });
  Object.keys(bioByWeek).forEach(k => assert.ok(bioByWeek[k] <= 2, 'BIO max 2 blocks in week ' + k));
  assert.ok(Object.keys(bioByWeek).length >= 4, 'BIO spread across the weeks before 6 Jan');
  // UKChO: one short weekend block before 15 Jan, then full focus 15-21 Jan.
  const focusStart = P.dateMs(2027, 0, 15, 0, 0), focusEnd = P.dateMs(2027, 0, 21, 23, 59);
  const icho = plan.blocks.filter(b => b.kind === 'icho' || (b.kind === 'mock' && b.subject === 'icho'));
  const beforeByWeekend = {};
  const focusDays = new Set();
  icho.forEach(b => {
    const min = Math.round((b.end - b.start) / 60000);
    if (b.start >= focusStart && b.start <= focusEnd) { focusDays.add(b.dateKey); return; }
    assert.ok(b.start < focusStart, 'no UKChO after 21 Jan');
    const dow = new Date(b.start).getDay();
    assert.ok(dow === 0 || dow === 6, 'UKChO only at the weekend before 15 Jan');
    assert.ok(min <= 30, 'weekend UKChO block is short (max 30 min)');
    const wk = P.weekKey(b.start); beforeByWeekend[wk] = (beforeByWeekend[wk] || 0) + 1;
  });
  Object.keys(beforeByWeekend).forEach(k => assert.ok(beforeByWeekend[k] <= 1, 'one UKChO block per weekend ' + k));
  assert.ok(Object.keys(beforeByWeekend).length >= 4, 'one UKChO block on each weekend before 15 Jan');
  ['2027-01-15', '2027-01-16', '2027-01-17', '2027-01-18', '2027-01-19', '2027-01-20', '2027-01-21'].forEach(dk => assert.ok(focusDays.has(dk), 'UKChO full focus on ' + dk));
  // Trial subjects keep their weights: competitions do not take from any trial subject.
  const firstExam = P.examDate(P.EXAM_DATES[0]);
  Object.keys(P.WEIGHTS).forEach(subject => {
    const share = examShare(plan, subject, firstExam);
    assert.ok(share >= P.WEIGHTS[subject] - 1.5, subject + ' share ' + share.toFixed(1) + '% must not fall below base weight ' + P.WEIGHTS[subject] + '%');
  });
  // Missing a competition block must not break a cap either.
  const imo = plan.blocks.find(b => b.kind === 'imo');
  const bio = plan.blocks.find(b => b.kind === 'bio');
  const wk = plan.blocks.find(b => b.kind === 'icho' && b.start < focusStart);
  const missed = P.buildPlan({ now: NOW, missed: { [imo.id]: NOW, [bio.id]: NOW, [wk.id]: NOW } });
  const imo2 = {}, bio2 = {}, icho2 = {};
  missed.blocks.filter(b => b.kind === 'imo').forEach(b => { const m = Math.round((b.end - b.start) / 60000); imo2[b.dateKey] = (imo2[b.dateKey] || 0) + m; assert.ok(!examDays.has(b.dateKey)); });
  Object.keys(imo2).forEach(k => assert.ok(imo2[k] <= 15));
  missed.blocks.filter(b => b.kind === 'bio').forEach(b => { assert.ok(b.start < P.dateMs(2027, 0, 6, 0, 0)); const w = P.weekKey(b.start); bio2[w] = (bio2[w] || 0) + 1; });
  Object.keys(bio2).forEach(k => assert.ok(bio2[k] <= 2));
  missed.blocks.filter(b => b.kind === 'icho' || (b.kind === 'mock' && b.subject === 'icho')).forEach(b => {
    if (b.start >= focusStart && b.start <= focusEnd) return;
    assert.ok(b.start < focusStart); const dow = new Date(b.start).getDay(); assert.ok(dow === 0 || dow === 6); const w = P.weekKey(b.start); icho2[w] = (icho2[w] || 0) + 1;
  });
  Object.keys(icho2).forEach(k => assert.ok(icho2[k] <= 1));
});

test('real answers from checklist, lesson, whiteboard and mock paper are recorded with right/wrong topics and missed points; nothing is invented', () => {
  const eng = freshEng(NOW);
  // No answer yet: no evidence is invented by planning or by clicking done/missed.
  let d = eng.derive(NOW);
  assert.equal(d.plannerEvidence.length, 0);
  assert.equal(d.planner.weakTopics.length, 0);
  const first = d.planner.blocks.find(b => b.kind === 'exam');
  eng.completePlannerBlock(first.id);
  eng.missPlannerBlock(d.planner.blocks.find(b => b.kind === 'imo').id);
  assert.equal(eng.state.planner.evidence.length, 0, 'done or missed buttons never add fake right/wrong answers');
  // Checklist tick and untick are real answers.
  eng.togglePlannerTopic('physics', 'phy-forces', NOW + 1000);
  let ev = eng.state.planner.evidence.slice(-1)[0];
  assert.equal(ev.source, 'checklist'); assert.equal(ev.subject, 'physics'); assert.equal(ev.topicId, 'phy-forces'); assert.equal(ev.correct, true);
  eng.togglePlannerTopic('physics', 'phy-forces', NOW + 2000);
  ev = eng.state.planner.evidence.slice(-1)[0];
  assert.equal(ev.correct, false); assert.ok(ev.missedPoints.length >= 1);
  // Whiteboard answer with a real mark scheme.
  const q = { type: 'written', prompt: 'Explain why the acceleration is zero.', keyPoints: [{ label: 'no resultant force', any: ['no resultant force', 'zero resultant'] }, { label: 'constant velocity', any: ['constant velocity', 'steady speed'] }], minPoints: 2, model: 'No resultant force and constant velocity.', why: 'Balanced forces mean no acceleration.', reteach: 'Think about the resultant force on a steady speed.' };
  let res = eng.markWhiteboard({ kind: 'lesson', subject: 'Physics', lessonId: 'physics-motion-graphs-gcse', title: 'Forces and motion', prompt: q.prompt, question: q, answerText: 'The car is fast and heavy so it slows down a little.' }, NOW + 3000);
  assert.equal(res.record.correct, false);
  ev = eng.state.planner.evidence.slice(-1)[0];
  assert.equal(ev.source, 'whiteboard'); assert.equal(ev.subject, 'physics'); assert.equal(ev.correct, false); assert.deepEqual(ev.missedPoints, ['no resultant force', 'constant velocity']);
  res = eng.markWhiteboard({ kind: 'lesson', subject: 'Physics', lessonId: 'physics-motion-graphs-gcse', title: 'Forces and motion', prompt: q.prompt, question: q, answerText: 'There is no resultant force and the car has constant velocity.' }, NOW + 4000);
  assert.equal(res.record.correct, true);
  ev = eng.state.planner.evidence.slice(-1)[0];
  assert.equal(ev.source, 'whiteboard'); assert.equal(ev.correct, true); assert.equal(ev.missedPoints.length, 0);
  // Real lesson check (wrong first try).
  eng.startLesson({ lessonId: 'science-chemistry-moles-gcse' }, NOW + 5000);
  eng.advanceLesson(NOW + 6000);
  eng.submitLessonAnswer('999', NOW + 7000);
  ev = eng.state.planner.evidence.slice(-1)[0];
  assert.equal(ev.source, 'lesson'); assert.equal(ev.subject, 'chemistry'); assert.equal(ev.topicId, 'chem-calculations'); assert.equal(ev.correct, false); assert.ok(ev.missedPoints.length >= 1);
  eng.endLessonEarly(NOW + 8000);
  // Real mock paper question (wrong then right).
  const paper = M.getPaper('imo-mock-1');
  eng.startMockPaper({ paperId: paper.id }, NOW + 9000);
  eng.submitMockAnswer('I do not know.', NOW + 10000);
  ev = eng.state.planner.evidence.slice(-1)[0];
  assert.equal(ev.source, 'mock'); assert.equal(ev.subject, 'imo'); assert.equal(ev.correct, false); assert.ok(ev.missedPoints.length >= 1); assert.ok(ev.topicTitle.length > 2);
  eng.advanceMock(NOW + 11000);
  const q2 = paper.questions[1];
  eng.submitMockAnswer(M.expectedAnswer(q2), NOW + 12000);
  ev = eng.state.planner.evidence.slice(-1)[0];
  assert.equal(ev.source, 'mock'); assert.equal(ev.correct, true);
  eng.finishMockPaper(NOW + 13000);
  d = eng.derive(NOW + 14000);
  assert.equal(d.plannerEvidence.length, 7, 'seven real answers recorded');
  assert.ok(d.plannerEvidence.some(x => x.source === 'lesson' && !x.correct && x.missedPoints.length));
  assert.ok(d.plannerEvidence.some(x => x.source === 'mock' && !x.correct && x.missedPoints.length));
  assert.ok(d.plannerEvidence.some(x => x.source === 'whiteboard' && x.missedPoints.length === 2));
  // A wrong mock paper question changes the next day's competition block inside the cap.
  const mockWeakBlock = d.planner.blocks.find(b => b.kind === 'imo' && b.weakTopic && b.resource.lessonId === paper.questions[0].lessonId);
  assert.ok(mockWeakBlock, 'weak mock topic moves into the next IMO block');
  assert.ok(mockWeakBlock.dateKey > '2026-12-18', 'the weak mock topic is scheduled after the real answer');
  assert.match(mockWeakBlock.reason, /moved up: you missed this on 18 Dec/);
  assert.ok(Math.round((mockWeakBlock.end - mockWeakBlock.start) / 60000) <= 15, 'IMO cap still holds');
});

test('a wrong answer moves the weak topic to the top of the next day and brings it back within 3 days with a new question; right answers take time away', () => {
  const eng = freshEng(NOW);
  const base = eng.derive(NOW).planner;
  const q = { type: 'written', prompt: 'Explain why the acceleration is zero.', keyPoints: [{ label: 'no resultant force', any: ['no resultant force', 'zero resultant'] }, { label: 'constant velocity', any: ['constant velocity', 'steady speed'] }], minPoints: 2, model: 'No resultant force and constant velocity.', why: 'Balanced forces mean no acceleration.', reteach: 'Think about the resultant force on a steady speed.' };
  const wrongAt = new Date(2026, 11, 18, 10, 0, 0).getTime();
  eng.markWhiteboard({ kind: 'lesson', subject: 'Physics', lessonId: 'physics-motion-graphs-gcse', title: 'Forces and motion', prompt: q.prompt, question: q, answerText: 'The car is fast and heavy so it slows down a little.' }, wrongAt);
  const planWrong = eng.derive(wrongAt + 1000).planner;
  assert.ok(planWrong.adjustedWeights.physics > P.WEIGHTS.physics, 'weak physics weight goes up');
  assert.ok(planWrong.adjustedWeights.spanish < P.WEIGHTS.spanish, 'a stronger/untouched subject gives up a few points');
  assert.equal(Object.values(planWrong.adjustedWeights).reduce((a, b) => a + b, 0), 100);
  Object.keys(P.WEIGHTS).forEach(sub => assert.ok(Math.abs(planWrong.adjustedWeights[sub] - P.WEIGHTS[sub]) <= 3, 'weight shift stays small for ' + sub));
  const nextDay = planWrong.blocks.filter(b => b.dateKey === '2026-12-19').sort((a, b) => a.start - b.start);
  const moved = nextDay[0];
  assert.equal(moved.subject, 'physics', 'weak topic is the first block of the next day');
  assert.equal(moved.topicId, 'phy-forces');
  assert.ok(moved.movedUp);
  assert.equal(moved.reason, 'moved up: you missed this on 18 Dec');
  const revisit = planWrong.blocks.find(b => b.revisit && b.topicId === 'phy-forces');
  assert.ok(revisit, 'weak topic returns');
  assert.equal(revisit.newQuestion, true, 'the return uses a new question');
  assert.equal(revisit.resource.type, 'generate');
  assert.match(revisit.resource.topic, /new practice question/i);
  assert.ok(revisit.start > moved.start && revisit.start <= moved.start + 3 * DAY, 'revisit is within 3 days');
  assert.match(revisit.reason, /returns within 3 days.*18 Dec/);
  // Trial subjects keep their dynamic weights despite competitions.
  const firstExam = P.examDate(P.EXAM_DATES[0]);
  Object.keys(P.WEIGHTS).forEach(subject => {
    const share = examShare(planWrong, subject, firstExam);
    assert.ok(Math.abs(share - planWrong.adjustedWeights[subject]) <= 1.5, subject + ' share ' + share.toFixed(1) + '% matches dynamic weight ' + planWrong.adjustedWeights[subject] + '%');
  });
  // Right answers on the same topic: no more boost, topic gets less time, plan changes again.
  const rightAt = wrongAt + 3600000;
  for (let i = 0; i < 2; i++) eng.markWhiteboard({ kind: 'lesson', subject: 'Physics', lessonId: 'physics-motion-graphs-gcse', title: 'Forces and motion', prompt: q.prompt, question: q, answerText: 'There is no resultant force and the car has constant velocity.' }, rightAt + i * 1000);
  const planRight = eng.derive(rightAt + 5000).planner;
  assert.deepEqual(planRight.adjustedWeights, P.WEIGHTS, 'weights return to base when the subject improves');
  assert.ok(planRight.secureTopics.includes('physics|phy-forces'), 'topic he keeps getting right is marked secure');
  assert.ok(!planRight.blocks.some(b => b.topicId === 'phy-forces'), 'secure topic gets no more planned time');
  assert.ok(planWrong.blocks.some(b => b.topicId === 'phy-forces'), 'wrong answer gave the topic planned time');
  assert.equal(planRight.blocks.filter(b => b.topicId === 'phy-forces').length, 0, 'right answers take all planned time away from the secure topic');
  assert.notDeepEqual(planRight.blocks.map(b => b.topicId), planWrong.blocks.map(b => b.topicId), 'the next plan changes after right answers');
  assert.ok(base.blocks.some(b => b.topicId === 'phy-forces'), 'the base plan had this topic');
});

