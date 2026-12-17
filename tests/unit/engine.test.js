'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Engine = require('../../src/core/engine');
const srs = require('../../src/core/srs');

const NOW = new Date(2026, 11, 17, 9, 0, 0).getTime();
const MIN = 60000, DAY = 86400000;

function fresh() {
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  return e;
}
function addTeacherTask(e, extra) {
  return e.saveAssignment(Object.assign({ title: 'Essay', subject: 'English', dueAt: NOW + DAY, steps: [{ id: 's1', title: 'Plan', estimateMin: 10 }, { id: 's2', title: 'Write', estimateMin: 20 }], learn: { explanation: 'A short idea.', workedExample: 'A worked example.', practice: 'Try one.' } }, extra || {}), 'teacher', NOW);
}

test('setup stores profile and defaults', () => {
  const e = fresh();
  assert.equal(e.state.meta.onboardingComplete, true);
  assert.equal(e.state.meta.studentName, 'Shaurjesh');
  assert.equal(e.state.meta.className, 'Year 11');
  assert.ok(e.state.settings.blockedSites.includes('youtube.com'));
  assert.ok(e.state.settings.allowedApps.some(a => a.bundleId === 'com.apple.calculator'));
});

test('teacher creates an assignment; student can edit steps and lesson but not the title', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  assert.equal(a.source, 'teacher');
  assert.equal(a.estimateMin, 30);
  e.saveAssignment({ id: a.id, title: 'Hacked title', steps: [{ id: 's1', title: 'Plan', estimateMin: 5 }, { id: 's3', title: 'Check', estimateMin: 15 }], learn: { explanation: 'Mine.' } }, 'student', NOW + 1000);
  const got = e.getAssignment(a.id);
  assert.equal(got.title, 'Essay');
  assert.equal(got.estimateMin, 20);
  assert.equal(got.steps.length, 2);
  assert.equal(got.learn.explanation, 'Mine.');
});

test('a student can add and edit their own task', () => {
  const e = fresh();
  const t = e.saveAssignment({ title: 'Revise physics', subject: 'Physics' }, 'student', NOW);
  assert.equal(t.source, 'self');
  e.saveAssignment({ id: t.id, title: 'Revise physics equations' }, 'student', NOW + 1000);
  assert.equal(e.getAssignment(t.id).title, 'Revise physics equations');
});

test('steps drive progress and estimate', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  e.setStepDone(a.id, 's1', true, NOW + 1000);
  let v = e.taskView(e.getAssignment(a.id), 'Shaurjesh', NOW + 1000);
  assert.equal(v.stepsDoneCount, 1);
  assert.equal(v.stepsTotal, 2);
  assert.equal(v.status, 'in_progress');
  e.setStepDone(a.id, 's2', true, NOW + 2000);
  v = e.taskView(e.getAssignment(a.id), 'Shaurjesh', NOW + 2000);
  assert.equal(v.status, 'in_progress');
  assert.equal(v.stepsDoneCount, 2);
});

test('review again makes a mistake and returns in 10 minutes; good clears it and spaces out', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  const c = e.addCard({ assignmentId: a.id, front: 'Q1', back: 'A1' }, 'teacher', NOW);
  let r = e.reviewCard(c.id, 'again', NOW + 1000, 'Shaurjesh');
  assert.equal(r.progress.mistake, true);
  assert.equal(r.progress.dueAt, NOW + 1000 + 10 * MIN);
  let d = e.derive(NOW + 2000);
  assert.equal(d.mistakes.length, 1);
  r = e.reviewCard(c.id, 'good', NOW + 11 * MIN, 'Shaurjesh');
  assert.equal(r.progress.mistake, false);
  assert.equal(r.progress.stage, 1);
  assert.equal(r.progress.dueAt, NOW + 11 * MIN + DAY);
  d = e.derive(NOW + 12 * MIN);
  assert.equal(d.mistakes.length, 0);
  assert.equal(d.dueCards.length, 0);
});

test('resolveMistake can mark a card fixed or bring it back', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  const c = e.addCard({ assignmentId: a.id, front: 'Q', back: 'A' }, 'teacher', NOW);
  e.reviewCard(c.id, 'again', NOW + 1000, 'Shaurjesh');
  e.resolveMistake(c.id, true, NOW + 2000, 'Shaurjesh');
  assert.equal(e.derive(NOW + 3000).mistakes.length, 0);
  e.resolveMistake(c.id, false, NOW + 4000, 'Shaurjesh');
  assert.equal(e.derive(NOW + 5000).mistakes.length, 1);
});

test('focus session counts on-task and off-task time, leaves and score', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  e.startSession({ assignmentId: a.id, plannedMin: 10, stepId: 's1' }, NOW);
  e.tickSession(NOW + 60 * 1000, { onTask: true, appName: 'OnTask' });
  e.tickSession(NOW + 90 * 1000, { onTask: false, appName: 'Discord', bundleId: 'com.hnc.Discord', kind: 'blocked' });
  const res = e.tickSession(NOW + 120 * 1000, { onTask: true, appName: 'OnTask' });
  assert.equal(res.newEpisode, false);
  const active = e.state.activeSession;
  assert.equal(active.leaveCount, 1);
  assert.equal(active.onTaskSeconds, 90);
  assert.equal(active.offTaskSeconds, 30);
  assert.equal(active.attempts[0].appName, 'Discord');
  e.tickSession(NOW + 10 * MIN, { onTask: true, appName: 'OnTask' });
  assert.equal(active.timeReached, true);
  e.authorizeRecall(NOW + 10 * MIN, 'completed');
  const s = e.finishSession({ recallNote: 'I remember the thesis.', teachBack: 'It is about guilt.' }, NOW + 10 * MIN + 5000);
  assert.equal(s.score, 95);
  assert.equal(s.endReason, 'completed');
  assert.equal(s.recallNote, 'I remember the thesis.');
  assert.equal(e.state.activeSession, null);
});

test('finish requires recall authorization and a recall note', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  e.startSession({ assignmentId: a.id, plannedMin: 5 }, NOW);
  assert.throws(() => e.finishSession({ recallNote: 'x' }, NOW + 1000), /unlock code first/);
  e.authorizeRecall(NOW + 1000, 'early');
  assert.throws(() => e.finishSession({ recallNote: '   ' }, NOW + 2000), /remember/);
  assert.throws(() => e.finishSession({ recallNote: 'One thing.' }, NOW + 2000), /Explain it back/);
  assert.throws(() => e.finishSession({ recallNote: 'One thing.', teachBack: '   ' }, NOW + 2000), /Explain it back/);
});

test('strict early exit sets a wait and cancel returns to focus', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  e.startSession({ assignmentId: a.id, plannedMin: 10, strict: true }, NOW);
  e.tickSession(NOW + 30 * 1000, { onTask: true, appName: 'OnTask' });
  const begun = e.beginEarlyExit(NOW + 30 * 1000);
  assert.equal(begun.strict, true);
  assert.equal(begun.strictUntil, NOW + 30 * 1000 + e.state.settings.strictWaitSeconds * 1000);
  e.cancelEarlyExit();
  assert.equal(e.state.activeSession.strictUntil, null);
  assert.equal(e.state.activeSession.authorizedForRecall, false);
});

test('submission carries focus and recall notes; marking sets feedback and next revision', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  e.startSession({ assignmentId: a.id, plannedMin: 5 }, NOW);
  e.tickSession(NOW + 5 * MIN, { onTask: true, appName: 'OnTask' });
  e.authorizeRecall(NOW + 5 * MIN, 'completed');
  e.finishSession({ recallNote: 'Guilt is shared.', teachBack: 'Everyone is responsible.' }, NOW + 5 * MIN + 1000);
  const sub = e.submitWork({ assignmentId: a.id, text: 'My paragraph.', fileName: 'essay.txt', fileData: Buffer.from('hello').toString('base64') }, NOW + 6 * MIN);
  assert.equal(sub.recallNote, 'Guilt is shared.');
  assert.equal(sub.teachBack, 'Everyone is responsible.');
  assert.equal(sub.fileName, 'essay.txt');
  const revAt = NOW + 3 * DAY;
  e.markSubmission({ submissionId: sub.id, mark: 'needs_work', feedback: 'Add a second quote.', nextStep: 'Write one more PEEL paragraph.', nextRevisionAt: revAt }, NOW + 7 * MIN);
  const v = e.taskView(e.getAssignment(a.id), 'Shaurjesh', NOW + 8 * MIN);
  assert.equal(v.status, 'needs_work');
  assert.equal(v.feedback, 'Add a second quote.');
  assert.equal(v.nextStep, 'Write one more PEEL paragraph.');
  assert.equal(v.nextRevisionAt, revAt);
  assert.equal(v.feedbackAt, NOW + 7 * MIN);
  assert.equal(v.focusMinutes, 5);
});

test('resubmitting keeps earlier feedback in history', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  const sub = e.submitWork({ assignmentId: a.id, text: 'First try' }, NOW);
  e.markSubmission({ submissionId: sub.id, mark: 'needs_work', feedback: 'Needs a quote.', nextStep: 'Add a quote.', nextRevisionAt: NOW + DAY }, NOW + 1000);
  const sub2 = e.submitWork({ assignmentId: a.id, text: 'Second try with a quote.' }, NOW + 2000);
  assert.equal(sub2.mark, null);
  assert.equal(sub2.feedbackHistory.length, 1);
  assert.equal(sub2.feedbackHistory[0].feedback, 'Needs a quote.');
});

test('marking resolves open help requests for that assignment', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  e.addHelpRequest({ assignmentId: a.id, text: 'Stuck on the second quote.' }, NOW);
  const sub = e.submitWork({ assignmentId: a.id, text: 'Done.' }, NOW + 1000);
  e.markSubmission({ submissionId: sub.id, mark: 'done', feedback: 'Good.', nextStep: 'Read it aloud.' }, NOW + 2000);
  assert.ok(e.state.helpRequests.every(h => h.resolvedAt));
});

test('self tasks can be marked done and reopened', () => {
  const e = fresh();
  const t = e.saveAssignment({ title: 'Make a timeline' }, 'student', NOW);
  e.setSelfTaskDone(t.id, true, NOW + 1000);
  assert.equal(e.taskView(e.getAssignment(t.id), 'Shaurjesh', NOW + 1000).status, 'done');
  e.setSelfTaskDone(t.id, false, NOW + 2000);
  assert.equal(e.taskView(e.getAssignment(t.id), 'Shaurjesh', NOW + 2000).status, 'todo');
});

test('blocked site matching covers subdomains and normalises input', () => {
  const h = Engine.helpers;
  assert.equal(h.normalizeSite('https://www.YouTube.com/watch?v=1'), 'youtube.com');
  assert.equal(h.siteMatches('m.youtube.com', ['youtube.com']), true);
  assert.equal(h.siteMatches('notyoutube.com', ['youtube.com']), false);
  assert.equal(h.siteMatches('bbc.co.uk', ['youtube.com']), false);
});

test('derive recommends a start-here task and offers interleaving', () => {
  const e = fresh();
  addTeacherTask(e, { title: 'Due soon', dueAt: NOW + 2 * 3600000, priority: 'high' });
  addTeacherTask(e, { title: 'Due later', dueAt: NOW + 5 * DAY, priority: 'low' });
  const d = e.derive(NOW + 1000);
  assert.equal(d.startHere.title, 'Due soon');
  assert.match(d.startHereReason, /Due/);
  assert.ok(d.interleave);
  assert.ok(d.interleave.text.length > 10);
  assert.equal(d.plan.dueToday.length, 1);
});

test('derive weekly stats count focus minutes and reviews', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  const c = e.addCard({ assignmentId: a.id, front: 'Q', back: 'A' }, 'teacher', NOW);
  e.reviewCard(c.id, 'good', NOW + 1000, 'Shaurjesh');
  e.startSession({ assignmentId: a.id, plannedMin: 5 }, NOW + 2000);
  e.tickSession(NOW + 2000 + 5 * MIN, { onTask: true, appName: 'OnTask' });
  e.authorizeRecall(NOW + 2000 + 5 * MIN, 'completed');
  e.finishSession({ recallNote: 'One thing.', teachBack: 'My own words.' }, NOW + 2000 + 5 * MIN + 1000);
  const d = e.derive(NOW + 2000 + 5 * MIN + 2000);
  assert.equal(d.weekly.thisWeek.sessions, 1);
  assert.equal(Math.round(d.weekly.thisWeek.focusMinutes), 5);
  assert.equal(d.weekly.thisWeek.cardsReviewed, 1);
});

test('class pack export/import updates assignments and cards on another workspace', () => {
  const teacher = fresh();
  const a = addTeacherTask(teacher);
  teacher.addCard({ id: 'c1', assignmentId: a.id, front: 'Q', back: 'A' }, 'teacher', NOW);
  const pack = teacher.exportClassPack(NOW + 1000);
  assert.equal(pack.format, 'ontask-class');
  assert.equal(pack.assignments.length, 1);
  assert.equal(pack.cards.length, 1);
  const student = fresh();
  const summary = student.importClassPack(pack, NOW + 2000);
  assert.equal(summary.assignments, 1);
  assert.equal(summary.cards, 1);
  assert.equal(student.getAssignment(a.id).title, 'Essay');
  assert.equal(student.state.cards.length, 1);
  assert.throws(() => student.importClassPack({ format: 'nope' }, NOW), /not an OnTask class pack/);
});

test('work pack export/import brings submissions, sessions and progress to the teacher', () => {
  const student = fresh();
  const a = addTeacherTask(student);
  student.addCard({ id: 'c1', assignmentId: a.id, front: 'Q', back: 'A' }, 'student', NOW);
  student.startSession({ assignmentId: a.id, plannedMin: 5 }, NOW);
  student.tickSession(NOW + 5 * MIN, { onTask: true, appName: 'OnTask' });
  student.authorizeRecall(NOW + 5 * MIN, 'completed');
  student.finishSession({ recallNote: 'I remember.', teachBack: 'My words.' }, NOW + 5 * MIN + 1000);
  student.submitWork({ assignmentId: a.id, text: 'My answer.' }, NOW + 6 * MIN);
  const work = student.exportWorkPack(NOW + 7 * MIN);
  assert.equal(work.format, 'ontask-work');
  assert.equal(work.sessions.length, 1);
  assert.equal(work.submissions.length, 1);
  const teacher = fresh();
  teacher.importClassPack(student.exportClassPack(NOW + 7 * MIN), NOW + 8 * MIN);
  const summary = teacher.importWorkPack(work, NOW + 9 * MIN);
  assert.equal(summary.sessions, 1);
  assert.equal(summary.submissions, 1);
  assert.equal(teacher.state.submissions[0].text, 'My answer.');
  assert.equal(teacher.state.submissions[0].recallNote, 'I remember.');
  const rows = teacher.derive(NOW + 10 * MIN).teacher.assignments.find(x => x.id === a.id).rows;
  assert.equal(rows.length, 1);
  assert.equal(rows[0].studentName, 'Shaurjesh');
});

test('class pack returns deliver teacher feedback to the student', () => {
  const student = fresh();
  const a = addTeacherTask(student);
  student.submitWork({ assignmentId: a.id, text: 'First draft.' }, NOW);
  const teacher = fresh();
  teacher.importClassPack(student.exportClassPack(NOW + 1000), NOW + 2000);
  teacher.importWorkPack(student.exportWorkPack(NOW + 1000), NOW + 3000);
  const sub = teacher.state.submissions[0];
  teacher.markSubmission({ submissionId: sub.id, mark: 'needs_work', feedback: 'Add evidence.', nextStep: 'Quote the Inspector.', nextRevisionAt: NOW + 2 * DAY }, NOW + 4000);
  const back = teacher.exportClassPack(NOW + 5000);
  assert.equal(back.returns.length, 1);
  const summary = student.importClassPack(back, NOW + 6000);
  assert.equal(summary.returns, 1);
  const v = student.taskView(student.getAssignment(a.id), 'Shaurjesh', NOW + 7000);
  assert.equal(v.status, 'needs_work');
  assert.equal(v.feedback, 'Add evidence.');
  assert.equal(v.nextStep, 'Quote the Inspector.');
  assert.equal(v.nextRevisionAt, NOW + 2 * DAY);
});

test('importing the same pack twice is safe', () => {
  const student = fresh();
  const a = addTeacherTask(student);
  student.startSession({ assignmentId: a.id, plannedMin: 5 }, NOW);
  student.tickSession(NOW + 5 * MIN, { onTask: true, appName: 'OnTask' });
  student.authorizeRecall(NOW + 5 * MIN, 'completed');
  student.finishSession({ recallNote: 'One thing.', teachBack: 'My own words.' }, NOW + 5 * MIN + 1000);
  student.submitWork({ assignmentId: a.id, text: 'Answer.' }, NOW + 6 * MIN);
  const work = student.exportWorkPack(NOW + 7 * MIN);
  const teacher = fresh();
  teacher.importClassPack(student.exportClassPack(NOW + 7 * MIN), NOW + 8 * MIN);
  teacher.importWorkPack(work, NOW + 9 * MIN);
  const second = teacher.importWorkPack(work, NOW + 10 * MIN);
  assert.equal(second.sessions, 0);
  assert.equal(teacher.state.sessions.length, 1);
  assert.equal(teacher.state.submissions.length, 1);
});

test('resumeActiveSession counts time away as off task and flags interruption', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  e.startSession({ assignmentId: a.id, plannedMin: 10 }, NOW);
  e.tickSession(NOW + 30 * 1000, { onTask: true, appName: 'OnTask' });
  e.resumeActiveSession(NOW + 5 * MIN);
  const active = e.state.activeSession;
  assert.equal(active.interrupted, true);
  assert.equal(active.leaveCount, 1);
  assert.ok(active.offTaskSeconds >= 240);
  assert.equal(active.attempts[0].kind, 'interrupted');
});

test('resume after the timer ended requires the unlock code path', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  e.startSession({ assignmentId: a.id, plannedMin: 5 }, NOW);
  e.tickSession(NOW + 30 * 1000, { onTask: true, appName: 'OnTask' });
  e.resumeActiveSession(NOW + 10 * MIN);
  const active = e.state.activeSession;
  assert.equal(active.timeReached, true);
  assert.equal(active.pendingReason, 'completed');
  assert.equal(active.authorizedForRecall, false);
});

test('blocked site attempts are recorded once per 10 seconds', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  e.startSession({ assignmentId: a.id, plannedMin: 5 }, NOW);
  const first = e.recordBlockedSite('www.youtube.com', NOW + 1000);
  assert.equal(first.kind, 'site');
  assert.equal(first.host, 'youtube.com');
  assert.equal(e.recordBlockedSite('youtube.com', NOW + 2000), null);
  assert.ok(e.recordBlockedSite('youtube.com', NOW + 12000));
});

test('re-marking keeps the earlier feedback in history', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  const sub = e.submitWork({ assignmentId: a.id, text: 'My answer.' }, NOW + 1000);
  e.markSubmission({ submissionId: sub.id, mark: 'needs_work', feedback: 'Add a quote.', nextStep: 'Quote the Inspector.', nextRevisionAt: NOW + DAY }, NOW + 2000);
  e.markSubmission({ submissionId: sub.id, mark: 'done', feedback: 'Clear and well chosen.', nextStep: 'Read it aloud once.' }, NOW + 3000);
  const got = e.state.submissions.find(s => s.id === sub.id);
  assert.equal(got.mark, 'done');
  assert.equal(got.feedback, 'Clear and well chosen.');
  assert.equal(got.feedbackHistory.length, 1);
  assert.equal(got.feedbackHistory[0].mark, 'needs_work');
  assert.equal(got.feedbackHistory[0].feedback, 'Add a quote.');
});


test('cards keep a short reason and faded practice can be marked done', () => {
  const e = fresh();
  const a = addTeacherTask(e, { learn: { explanation: 'Idea.', workedExample: 'Worked.', practice: 'Try.', faded: [{ prompt: 'Step 1', hint: 'Hint 1' }, { prompt: 'Step 2', hint: 'Hint 2' }, { prompt: 'Step 3', hint: '' }] } });
  const c = e.addCard({ assignmentId: a.id, front: 'Q', back: 'A', reason: 'Because of the key idea.' }, 'teacher', NOW);
  assert.equal(c.reason, 'Because of the key idea.');
  e.updateCard(c.id, { reason: 'A clearer reason.' }, NOW + 1000);
  assert.equal(e.state.cards.find(x => x.id === c.id).reason, 'A clearer reason.');
  e.setLearnDone(a.id, 'faded', true, NOW + 2000);
  const v = e.taskView(e.getAssignment(a.id), 'Shaurjesh', NOW + 2000);
  assert.ok(v.progress.fadedDoneAt);
  assert.equal(e.getAssignment(a.id).learn.faded.length, 3);
});

test('a session stores warm-up cards and the weekly self-check is saved', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  const c = e.addCard({ assignmentId: a.id, front: 'Q', back: 'A' }, 'teacher', NOW);
  e.startSession({ assignmentId: a.id, plannedMin: 5, warmupCardIds: [c.id] }, NOW);
  e.tickSession(NOW + 5 * MIN, { onTask: true, appName: 'OnTask' });
  e.authorizeRecall(NOW + 5 * MIN, 'completed');
  const s = e.finishSession({ recallNote: 'One thing.', teachBack: 'My words.' }, NOW + 5 * MIN + 1000);
  assert.deepEqual(s.warmupCardIds, [c.id]);
  const d0 = e.derive(NOW + 6 * MIN);
  e.saveWeeklyCheck(d0.weekly.weekStart, 'Phone in another room helped.', NOW + 6 * MIN);
  const d = e.derive(NOW + 7 * MIN);
  assert.equal(d.weekly.weekCheck.note, 'Phone in another room helped.');
  assert.equal(d.weekly.thisWeek.plannedMinutes, 5);
  assert.equal(Math.round(d.weekly.thisWeek.focusMinutes), 5);
});

test('planning shows overbooked days, no-due-date tasks and estimate differences', () => {
  const e = fresh();
  addTeacherTask(e, { title: 'Long one', dueAt: NOW + 3600000, steps: [{ id: 'a1', title: 'A', estimateMin: 60 }] });
  addTeacherTask(e, { title: 'Second one', dueAt: NOW + 3600000, steps: [{ id: 'b1', title: 'B', estimateMin: 40 }] });
  const self = e.saveAssignment({ title: 'Read notes', estimateMin: 15 }, 'student', NOW);
  let d = e.derive(NOW + 1000);
  assert.equal(d.plan.todayLoad.minutes, 100);
  assert.equal(d.plan.todayLoad.overbooked, true);
  assert.ok(d.plan.noDueDate.some(x => x.id === self.id));
  e.startSession({ assignmentId: self.id, plannedMin: 5 }, NOW + 2000);
  e.tickSession(NOW + 2000 + 5 * MIN, { onTask: true, appName: 'OnTask' });
  e.authorizeRecall(NOW + 2000 + 5 * MIN, 'completed');
  e.finishSession({ recallNote: 'One thing.', teachBack: 'My words.' }, NOW + 2000 + 5 * MIN + 1000);
  d = e.derive(NOW + 2000 + 5 * MIN + 2000);
  const v = d.tasks.find(x => x.id === self.id);
  assert.equal(v.estimateDiffMin, -10);
});

test('deleting tasks respects who owns them', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  const self = e.saveAssignment({ title: 'My task' }, 'student', NOW);
  assert.throws(() => e.deleteAssignment(a.id, 'student', NOW + 1000), /Only your own tasks/);
  assert.throws(() => e.deleteAssignment(self.id, 'teacher', NOW + 1000), /Only class assignments/);
  e.deleteAssignment(self.id, 'student', NOW + 2000);
  assert.equal(e.state.assignments.some(x => x.id === self.id), false);
  e.deleteAssignment(a.id, 'teacher', NOW + 3000);
  assert.equal(e.state.assignments.some(x => x.id === a.id), false);
});

test('a fresh teacher workspace can import a student work pack on its own', () => {
  const student = fresh();
  const a = addTeacherTask(student);
  student.addCard({ id: 'tc1', assignmentId: a.id, front: 'Q', back: 'A', reason: 'Why.' }, 'teacher', NOW);
  student.startSession({ assignmentId: a.id, plannedMin: 5 }, NOW);
  student.tickSession(NOW + 5 * MIN, { onTask: true, appName: 'OnTask' });
  student.authorizeRecall(NOW + 5 * MIN, 'completed');
  student.finishSession({ recallNote: 'I remember.', teachBack: 'My words.' }, NOW + 5 * MIN + 1000);
  student.submitWork({ assignmentId: a.id, text: 'My answer.' }, NOW + 6 * MIN);
  const work = student.exportWorkPack(NOW + 7 * MIN);
  const teacher = fresh();
  const summary = teacher.importWorkPack(work, NOW + 8 * MIN);
  assert.equal(summary.assignments, 1);
  assert.equal(summary.cards, 1);
  assert.equal(summary.submissions, 1);
  assert.equal(summary.sessions, 1);
  const d = teacher.derive(NOW + 9 * MIN);
  assert.equal(d.teacher.assignments.length, 1);
  assert.equal(d.teacher.assignments[0].rows.length, 1);
  assert.equal(d.teacher.assignments[0].rows[0].studentName, 'Shaurjesh');
  assert.equal(teacher.state.cards.find(c => c.id === 'tc1').reason, 'Why.');
});


test('a card can be marked still confusing and cleared again', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  e.addCard({ id: 'c1', assignmentId: a.id, front: 'Q', back: 'A', reason: 'Why.' }, 'teacher', NOW);
  e.setCardConfusing('c1', true, NOW + 1000, 'Shaurjesh');
  let d = e.derive(NOW + 2000);
  assert.equal(d.confusingCards.length, 1);
  assert.equal(d.confusingCards[0].assignmentWorkedExample, 'A worked example.');
  assert.equal(d.tasks[0].confusingCount, 1);
  e.setCardConfusing('c1', false, NOW + 3000, 'Shaurjesh');
  d = e.derive(NOW + 4000);
  assert.equal(d.confusingCards.length, 0);
});

test('three wrong answers in a row flag a card for re-teaching', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  e.addCard({ id: 'c1', assignmentId: a.id, front: 'Q', back: 'A', reason: 'Why.' }, 'teacher', NOW);
  e.reviewCard('c1', 'again', NOW + 1000, 'Shaurjesh');
  e.reviewCard('c1', 'again', NOW + 2000, 'Shaurjesh');
  assert.equal(e.derive(NOW + 2500).reteachCards.length, 0);
  e.reviewCard('c1', 'again', NOW + 3000, 'Shaurjesh');
  let d = e.derive(NOW + 3500);
  assert.equal(d.reteachCards.length, 1);
  assert.equal(d.reteachCards[0].progress.wrongStreak, 3);
  assert.equal(d.reteachCards[0].progress.reteach, true);
  assert.equal(d.tasks[0].reteachCount, 1);
  e.resolveReteach('c1', true, NOW + 4000, 'Shaurjesh');
  d = e.derive(NOW + 4500);
  assert.equal(d.reteachCards.length, 0);
  assert.equal(d.cards[0].progress.wrongStreak, 0);
  assert.equal(d.cards[0].progress.reteachDoneAt, NOW + 4000);
});

test('a correct answer resets the wrong streak before three in a row', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  e.addCard({ id: 'c1', assignmentId: a.id, front: 'Q', back: 'A', reason: 'Why.' }, 'teacher', NOW);
  e.reviewCard('c1', 'again', NOW + 1000, 'Shaurjesh');
  e.reviewCard('c1', 'again', NOW + 2000, 'Shaurjesh');
  e.reviewCard('c1', 'good', NOW + 3000, 'Shaurjesh');
  e.reviewCard('c1', 'again', NOW + 4000, 'Shaurjesh');
  const d = e.derive(NOW + 4500);
  assert.equal(d.reteachCards.length, 0);
  assert.equal(d.cards[0].progress.wrongStreak, 1);
});

test('the sample workspace is small, complete and marked as a sample', () => {
  const { buildSample, SAMPLE_CODE } = require('../../src/core/seed');
  const state = buildSample(NOW);
  const e = new Engine(state, NOW);
  const d = e.derive(NOW);
  assert.equal(state.meta.isSample, true);
  assert.equal(state.meta.onboardingComplete, true);
  assert.equal(SAMPLE_CODE, 'SAMPLE-2026');
  assert.equal(d.tasks.length, 3);
  assert.equal(d.cards.length, 4);
  assert.equal(d.dueCards.length, 2);
  assert.equal(state.sessions.length, 1);
  assert.equal(state.submissions.length, 1);
  assert.ok(d.cards.every(c => c.assignmentWorkedExample));
  assert.equal(d.teacher.assignments.length, 2);
});


test('a work pack carries weekly self-checks into a fresh workspace', () => {
  const student = fresh();
  const a = addTeacherTask(student);
  const weekStart = student.derive(NOW).weekly.weekStart;
  student.saveWeeklyCheck(weekStart, 'Phone in another room helped.', NOW + 6 * MIN);
  const work = student.exportWorkPack(NOW + 7 * MIN);
  const teacher = fresh();
  teacher.importWorkPack(work, NOW + 8 * MIN);
  const key = Object.keys(teacher.state.weeklyChecks)[0];
  assert.ok(key);
  assert.equal(teacher.state.weeklyChecks[key].note, 'Phone in another room helped.');
  const newer = teacher.exportWorkPack(NOW + 9 * MIN);
  newer.weeklyChecks[key] = Object.assign({}, newer.weeklyChecks[key], { note: 'Newer note from the student.', savedAt: NOW + 9 * MIN });
  teacher.importWorkPack(newer, NOW + 10 * MIN);
  assert.equal(teacher.state.weeklyChecks[key].note, 'Newer note from the student.');
});

test('class packs keep and update card reasons, reject empty packs and count only changes', () => {
  const teacher = fresh();
  const a = addTeacherTask(teacher);
  teacher.addCard({ id: 'c1', assignmentId: a.id, front: 'Q', back: 'A', reason: 'Because of the key idea.' }, 'teacher', NOW);
  const student = fresh();
  const first = student.importClassPack(teacher.exportClassPack(NOW + 1000), NOW + 2000);
  assert.equal(first.cards, 1);
  assert.equal(student.state.cards[0].reason, 'Because of the key idea.');
  const again = student.importClassPack(teacher.exportClassPack(NOW + 3000), NOW + 4000);
  assert.deepEqual(again, { assignments: 0, cards: 0, returns: 0 });
  teacher.updateCard('c1', { reason: 'A clearer reason.' }, NOW + 5000);
  const changed = student.importClassPack(teacher.exportClassPack(NOW + 6000), NOW + 7000);
  assert.equal(changed.cards, 1);
  assert.equal(student.state.cards[0].reason, 'A clearer reason.');
  assert.throws(() => student.importClassPack({ format: 'ontask-class', version: 1, assignments: [], cards: [], returns: [] }, NOW + 8000), /class pack is empty/);
});

test('teacher students show imported focus stats and help-only students', () => {
  const student = fresh();
  const a = addTeacherTask(student);
  student.startSession({ assignmentId: a.id, plannedMin: 5 }, NOW);
  student.tickSession(NOW + 5 * MIN, { onTask: true, appName: 'OnTask' });
  student.authorizeRecall(NOW + 5 * MIN, 'completed');
  student.finishSession({ recallNote: 'I remember.', teachBack: 'My words.' }, NOW + 5 * MIN + 1000);
  student.submitWork({ assignmentId: a.id, text: 'My answer.' }, NOW + 6 * MIN);
  const work = student.exportWorkPack(NOW + 7 * MIN);
  const teacher = fresh();
  teacher.importClassPack(student.exportClassPack(NOW + 7 * MIN), NOW + 8 * MIN);
  teacher.importWorkPack(work, NOW + 9 * MIN);
  teacher.state.helpRequests.push({ id: 'h_help_only', assignmentId: a.id, studentName: 'Help Only', text: 'Stuck on step 2.', createdAt: NOW + 10 * MIN, resolvedAt: null });
  const d = teacher.derive(NOW + 11 * MIN);
  const sb = d.teacher.students.find(x => x.name === 'Shaurjesh');
  assert.ok(sb);
  assert.equal(sb.sessions, 1);
  assert.equal(Math.round(sb.focusMinutes), 5);
  assert.equal(sb.leaves, 0);
  assert.equal(sb.submitted, 1);
  const help = d.teacher.students.find(x => x.name === 'Help Only');
  assert.ok(help);
  assert.equal(help.sessions, 0);
});

test('re-teach time updates on a new relapse and clears when resolved', () => {
  const e = fresh();
  const a = addTeacherTask(e);
  e.addCard({ id: 'c1', assignmentId: a.id, front: 'Q', back: 'A', reason: 'Why.' }, 'teacher', NOW);
  e.reviewCard('c1', 'again', NOW + 1000, 'Shaurjesh');
  e.reviewCard('c1', 'again', NOW + 2000, 'Shaurjesh');
  e.reviewCard('c1', 'again', NOW + 3000, 'Shaurjesh');
  assert.equal(e.derive(NOW + 3500).cards[0].progress.reteachAt, NOW + 3000);
  e.resolveReteach('c1', true, NOW + 4000, 'Shaurjesh');
  const done = e.derive(NOW + 4500).cards[0].progress;
  assert.equal(done.reteachAt, null);
  assert.equal(done.reteachDoneAt, NOW + 4000);
  e.reviewCard('c1', 'again', NOW + 5000, 'Shaurjesh');
  e.reviewCard('c1', 'again', NOW + 6000, 'Shaurjesh');
  e.reviewCard('c1', 'again', NOW + 7000, 'Shaurjesh');
  assert.equal(e.derive(NOW + 7500).cards[0].progress.reteachAt, NOW + 7000);
  e.resolveReteach('c1', true, NOW + 8000, 'Shaurjesh');
  const doneAgain = e.derive(NOW + 8500).cards[0].progress;
  assert.equal(doneAgain.reteachAt, null);
  assert.equal(doneAgain.reteachDoneAt, NOW + 8000);
});

test('work packs count added weekly self-checks and reject spaced or invalid URLs', () => {
  const e = fresh();
  const h = Engine.helpers;
  assert.equal(h.normalizeUrl('not a url'), '');
  assert.equal(h.normalizeUrl('https://not a url'), '');
  assert.equal(h.normalizeUrl('https://exa mple.com/path'), '');
  assert.equal(h.normalizeUrl('https://example.com/a b'), '');
  assert.equal(h.normalizeUrl('bbc.co.uk/bitesize'), 'https://bbc.co.uk/bitesize');
  const student = fresh();
  const weekStart = student.derive(NOW).weekly.weekStart;
  student.saveWeeklyCheck(weekStart, 'Phone in another room helped.', NOW + 6 * MIN);
  const work = student.exportWorkPack(NOW + 7 * MIN);
  const teacher = fresh();
  const first = teacher.importWorkPack(work, NOW + 8 * MIN);
  assert.equal(first.weeklyChecks, 1);
  const second = teacher.importWorkPack(work, NOW + 9 * MIN);
  assert.equal(second.weeklyChecks, 0);
});
