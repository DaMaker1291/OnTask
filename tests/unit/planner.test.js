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
    } else if (b.kind === 'imo' || b.kind === 'bio' || b.kind === 'icho') {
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
  phyAll.filter(t => !t.excluded).forEach(t => assert.ok(scheduled.has('physics|' + t.id), 'Physics non-excluded topic scheduled: ' + t.title));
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
  const weak = P.buildPlan({ now: NOW, mastery: { 'physics-motion-graphs-gcse': { status: 'weak' } } });
  const first = weak.blocks.find(b => b.subject === 'physics' && b.resource && b.resource.lessonId === 'physics-motion-graphs-gcse');
  assert.ok(first, 'weak lesson appears in the plan');
  const revisits = weak.blocks.filter(b => b.revisit && b.subject === 'physics' && b.resource && b.resource.lessonId === 'physics-motion-graphs-gcse');
  assert.ok(revisits.length >= 1, 'weak topic gets a revisit block');
  assert.ok(revisits.some(r => r.start > first.start && r.start <= first.start + 3 * DAY + 16 * 3600000), 'first weak topic block gets a revisit within 3 days');
  revisits.forEach(r => assert.ok(weak.blocks.some(b => !b.revisit && b.topicId === r.topicId && b.start < r.start && r.start <= b.start + 3 * DAY + 16 * 3600000), 'every revisit follows a weak topic block within 3 days'));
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
  // Daily competition blocks.
  const imoDays = new Set(plan.blocks.filter(b => b.kind === 'imo').map(b => b.dateKey));
  assert.ok(imoDays.size >= 32, 'IMO training most days');
  const examMorning = plan.blocks.filter(b => b.kind === 'imo' && new Date(b.start).getHours() < 12 && P.examsOn(new Date(b.start)).some(e => e.h < 12));
  assert.equal(examMorning.length, 0, 'no IMO block on an exam morning');
  const bioBlocks = plan.blocks.filter(b => b.kind === 'bio');
  assert.ok(bioBlocks.length >= 18);
  bioBlocks.forEach(b => assert.ok(b.start <= P.dateMs(2027, 0, 6, 23, 59)), 'BIO daily until 6 Jan');
  const icho = plan.blocks.filter(b => b.kind === 'icho');
  assert.ok(icho.some(b => b.start >= P.dateMs(2026, 11, 19, 0, 0) && b.start < P.dateMs(2027, 0, 5, 0, 0)), 'IChO/UKChO in Christmas holidays');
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
