'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { OnTaskService } = require('../../src/main/service');
const { TestAdapter, parentAppFor, parsePidFromLsappinfo } = require('../../src/main/mac-adapter');
const guard = require('../../src/main/guard');
const { buildSeed, TEST_CODE } = require('../../src/core/seed');

function tmpDir() { return fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-service-')); }
function makeService(opts) {
  const o = opts || {};
  const calls = { state: 0, tick: 0, lock: [], front: 0, hidden: [], guard: [] };
  const svc = new OnTaskService({
    dataDir: o.dataDir || tmpDir(), adapter: o.adapter || new TestAdapter(), testMode: true, platform: 'darwin', seedState: o.seedState || null,
    callbacks: {
      onState: () => { calls.state += 1; },
      onTick: () => { calls.tick += 1; },
      onLockMode: (v) => { calls.lock.push(v); },
      onEnsureFront: () => { calls.front += 1; },
      onSetHidden: (v) => { calls.hidden.push(v); },
      onGuard: (on, id) => { calls.guard.push([on, id || null]); }
    }
  });
  return { svc, calls };
}
function seeded() {
  const dataDir = tmpDir();
  const { svc, calls } = makeService({ dataDir, seedState: buildSeed(Date.now()) });
  return { svc, calls, dataDir };
}
async function settle(svc) { await svc._tickQueue; }

test('setup generates a code, checks confirmation and stores only a hash', () => {
  const { svc } = makeService();
  assert.equal(svc.getSnapshot().data.meta.onboardingComplete, false);
  const { code } = svc.createSetupCode();
  assert.match(code, /^[A-Z2-9]{4}(-[A-Z2-9]{4}){4}$/);
  assert.throws(() => svc.completeSetup({ codeConfirm: 'WRONG', studentName: 'Sb' }), /does not match/);
  const snap = svc.completeSetup({ codeConfirm: code.toLowerCase(), studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' });
  assert.equal(snap.data.meta.onboardingComplete, true);
  assert.equal(snap.data.meta.studentName, 'Shaurjesh');
  const raw = fs.readFileSync(svc.statePath, 'utf8');
  assert.ok(!raw.includes(code.replace(/-/g, '')));
  assert.ok(!raw.includes(code));
  assert.ok(raw.includes('codeHash'));
  assert.equal(svc.getSnapshot().data.security, undefined);
  assert.throws(() => svc.createSetupCode(), /already set up/);
});

test('teacher view needs the unlock code and can be locked again', () => {
  const { svc } = seeded();
  assert.equal(svc.getSnapshot().flags.teacherUnlocked, false);
  assert.equal(svc.unlockTeacher('NOPE').ok, false);
  assert.equal(svc.getSnapshot().flags.teacherUnlocked, false);
  assert.equal(svc.unlockTeacher(TEST_CODE).ok, true);
  assert.equal(svc.getSnapshot().flags.teacherUnlocked, true);
  svc.lockTeacher();
  assert.equal(svc.getSnapshot().flags.teacherUnlocked, false);
});

test('changing focus rules needs the code; adding a blocked site does not', () => {
  const { svc } = seeded();
  assert.throws(() => svc.applyRestrictions({ blockedSites: ['example.com'] }, 'WRONG'), /not correct/);
  svc.applyRestrictions({ blockedSites: ['example.com', 'youtube.com'], strictMode: true, strictWaitSeconds: 45 }, TEST_CODE);
  assert.ok(svc.engine.state.settings.blockedSites.includes('example.com'));
  assert.equal(svc.engine.state.settings.strictMode, true);
  assert.equal(svc.engine.state.settings.strictWaitSeconds, 45);
  svc.addBlockedSite('https://www.tiktok.com/@x');
  assert.ok(svc.engine.state.settings.blockedSites.includes('tiktok.com'));
});

test('blocked app is not closed; warning shows and OnTask returns to the front', async () => {
  const { svc, calls } = seeded();
  svc.startSession({ assignmentId: 'task_eng', plannedMin: 25 });
  svc._stopTimer();
  await settle(svc);
  assert.equal(svc.getSnapshot().flags.phase, 'locked');
  assert.deepEqual(calls.lock, [true]);
  assert.deepEqual(calls.guard[0][0], true);
  const snap = await svc.testSetFront({ name: 'Discord', bundleId: 'com.hnc.Discord', pid: 4242 });
  assert.equal(snap.flags.warning.kind, 'blocked');
  assert.match(snap.flags.warning.message, /Discord is blocked in this session\. Go back to OnTask\./);
  const log = await svc.testAdapterLog();
  assert.ok(!log.some(x => x.action === 'terminate'), 'Discord must not be closed');
  assert.ok(log.some(x => x.action === 'focus'));
  assert.equal((await svc.testGetFront()).self, true);
  assert.ok(svc.engine.state.activeSession.leaveCount >= 1);
});

test('a protected system app is not closed, but OnTask comes back', async () => {
  const { svc } = seeded();
  svc.startSession({ assignmentId: 'task_eng', plannedMin: 25 });
  svc._stopTimer();
  await settle(svc);
  const snap = await svc.testSetFront({ name: 'Finder', bundleId: 'com.apple.finder', pid: 77 });
  assert.equal(snap.flags.warning.kind, 'protected');
  const log = await svc.testAdapterLog();
  assert.ok(!log.some(x => x.action === 'terminate' && x.pid === 77));
  assert.ok(log.some(x => x.action === 'focus'));
});

test('an allowed study app stays open and the window hides; returning shows it', async () => {
  const { svc, calls } = seeded();
  svc.startSession({ assignmentId: 'task_eng', plannedMin: 25 });
  svc._stopTimer();
  await settle(svc);
  await svc.testSetFront({ name: 'Notes', bundleId: 'com.apple.Notes', pid: 555 });
  assert.equal(svc.windowHidden, true);
  assert.deepEqual(calls.hidden, [true]);
  assert.equal(svc.getSnapshot().flags.warning, null);
  const log = await svc.testAdapterLog();
  assert.ok(!log.some(x => x.action === 'terminate' && x.pid === 555));
  await svc.testSetFront({ self: true });
  assert.equal(svc.windowHidden, false);
  assert.deepEqual(calls.hidden, [true, false]);
});

test('timer end moves to recall; finishing returns to idle and saves the session', async () => {
  const { svc, calls } = seeded();
  svc.startSession({ assignmentId: 'task_eng', plannedMin: 1 });
  svc._stopTimer();
  await settle(svc);
  const snap = await svc.testAdvance(61);
  assert.equal(snap.flags.phase, 'recall');
  assert.equal(snap.flags.requiresCode, false);
  assert.equal(snap.data.activeSession.authorizedForRecall, true);
  const res = svc.finishSession({ recallNote: 'I remember the Inspector.', teachBack: 'Guilt is shared.' });
  assert.ok(res.sessionId);
  const after = svc.getSnapshot();
  assert.equal(after.flags.phase, 'idle');
  assert.equal(after.data.activeSession, null);
  assert.equal(after.flags.summaryId, res.sessionId);
  assert.deepEqual(calls.lock, [true, false]);
  assert.equal(calls.guard[calls.guard.length - 1][0], false);
  const saved = after.data.sessions.find(s => s.id === res.sessionId);
  assert.equal(saved.recallNote, 'I remember the Inspector.');
  assert.equal(saved.endReason, 'completed');
});

test('early end with the code goes to recall; wrong code keeps focus locked', async () => {
  const { svc } = seeded();
  svc.startSession({ assignmentId: 'task_eng', plannedMin: 25 });
  svc._stopTimer();
  await settle(svc);
  await svc.testAdvance(30);
  assert.equal(svc.verifyUnlockCode('WRONG-CODE').ok, false);
  assert.equal(svc.getSnapshot().flags.phase, 'locked');
  const res = svc.verifyUnlockCode(TEST_CODE);
  assert.equal(res.ok, true);
  assert.equal(res.strict, false);
  assert.equal(svc.getSnapshot().flags.phase, 'recall');
  const done = svc.finishSession({ recallNote: 'Stopped early, but I know one quote.', teachBack: 'I can explain the quote in my own words.' });
  const s = svc.engine.state.sessions.find(x => x.id === done.sessionId);
  assert.equal(s.endReason, 'early');
  assert.ok(s.actualSeconds < 25 * 60);
});

test('strict mode waits after the correct code, and cancel returns to focus', async () => {
  const { svc } = seeded();
  svc.startSession({ assignmentId: 'task_eng', plannedMin: 25, strict: true });
  svc._stopTimer();
  await settle(svc);
  await svc.testAdvance(20);
  const res = svc.verifyUnlockCode(TEST_CODE);
  assert.equal(res.ok, true);
  assert.equal(res.strict, true);
  assert.equal(svc.getSnapshot().flags.phase, 'strictWait');
  assert.ok(svc.getSnapshot().flags.strictUntil > svc.now());
  svc.cancelEarlyExit();
  assert.equal(svc.getSnapshot().flags.phase, 'locked');
  assert.equal(svc.engine.state.activeSession.authorizedForRecall, false);
  const again = svc.verifyUnlockCode(TEST_CODE);
  assert.equal(again.strict, true);
  const snap = await svc.testAdvance(svc.engine.state.settings.strictWaitSeconds + 1);
  assert.equal(snap.flags.phase, 'recall');
  assert.equal(snap.data.activeSession.authorizedReason, 'early');
});

test('a session cannot start twice, and rules cannot change during focus', async () => {
  const { svc } = seeded();
  svc.startSession({ assignmentId: 'task_eng', plannedMin: 10 });
  svc._stopTimer();
  await settle(svc);
  assert.throws(() => svc.startSession({ assignmentId: 'task_math', plannedMin: 10 }), /already running/);
  assert.throws(() => svc.applyRestrictions({ blockedSites: ['x.com'] }, TEST_CODE), /during a focus session/);
  assert.throws(() => svc.addBlockedSite('x.com'), /during a focus session/);
});

test('blocked sites are recorded with a warning and deduplicated', async () => {
  const { svc } = seeded();
  svc.startSession({ assignmentId: 'task_eng', plannedMin: 10 });
  svc._stopTimer();
  await settle(svc);
  assert.equal(svc.recordBlockedSite('www.youtube.com').blocked, true);
  assert.equal(svc.getSnapshot().flags.warning.kind, 'site');
  assert.match(svc.getSnapshot().flags.warning.message, /youtube\.com is blocked/);
  assert.equal(svc.recordBlockedSite('bbc.co.uk').blocked, false);
  const attempts = svc.engine.state.activeSession.attempts.filter(a => a.kind === 'site');
  assert.equal(attempts.length, 1);
});

test('a session that ends while the app is closed needs the code on restart', async () => {
  const dataDir = tmpDir();
  const { svc } = makeService({ dataDir, seedState: buildSeed(Date.now()) });
  svc.startSession({ assignmentId: 'task_eng', plannedMin: 5 });
  svc._stopTimer();
  await settle(svc);
  const active = svc.engine.state.activeSession;
  active.startedAt = svc.now() - 10 * 60 * 1000;
  active.lastTickAt = svc.now() - 10 * 60 * 1000;
  active.plannedEndsAt = svc.now() - 5 * 60 * 1000;
  svc._persist(true);
  const second = makeService({ dataDir });
  second.svc.start();
  const snap = second.svc.getSnapshot();
  assert.equal(snap.flags.phase, 'locked');
  assert.equal(snap.flags.requiresCode, true);
  assert.equal(snap.flags.warning.kind, 'interrupted');
  assert.equal(second.svc.verifyUnlockCode(TEST_CODE).ok, true);
  assert.equal(second.svc.getSnapshot().flags.phase, 'recall');
  assert.equal(second.svc.engine.state.activeSession.authorizedReason, 'completed');
});

test('packs need the right permissions and round-trip through files', async () => {
  const { svc } = seeded();
  assert.throws(() => svc.exportPack('class'), /Teacher view/);
  assert.throws(() => svc.importPack({ format: 'ontask-work' }), /Teacher view/);
  svc.unlockTeacher(TEST_CODE);
  const dir = tmpDir();
  const classPath = path.join(dir, 'class.ontask');
  const workPath = path.join(dir, 'work.ontask');
  const c = await svc.testExportPackTo('class', classPath);
  assert.equal(c.format, 'ontask-class');
  const w = await svc.testExportPackTo('work', workPath);
  assert.equal(w.format, 'ontask-work');
  const back = await svc.testImportPackFrom(classPath);
  assert.equal(back.summary.assignments, 0);
  assert.equal(back.summary.cards, 0);
  assert.equal(back.summary.alreadyImported, true);
  const other = makeService({ dataDir: tmpDir() });
  other.svc.importPack(JSON.parse(fs.readFileSync(classPath, 'utf8')));
  await other.svc.testSetTeacherUnlocked(true);
  const workBack = other.svc.importPack(JSON.parse(fs.readFileSync(workPath, 'utf8')));
  assert.ok(workBack.sessions >= 1);
  assert.ok(workBack.submissions >= 1);
  assert.throws(() => svc.importPack({ format: 'other' }), /not an OnTask pack/);
});

test('state survives a restart and a corrupt file falls back to the backup', async () => {
  const dataDir = tmpDir();
  const { svc } = makeService({ dataDir, seedState: buildSeed(Date.now()) });
  svc.addBlockedSite('example.org');
  svc._persist(true);
  const second = makeService({ dataDir });
  assert.ok(second.svc.engine.state.settings.blockedSites.includes('example.org'));
  fs.writeFileSync(second.svc.statePath, '{not json');
  const third = makeService({ dataDir });
  assert.ok(third.svc.engine.state.meta.onboardingComplete);
  assert.ok(fs.readdirSync(dataDir).some(f => f.includes('corrupt')));
});

test('teacher marking through the service updates the student view', () => {
  const { svc } = seeded();
  svc.unlockTeacher(TEST_CODE);
  const sub = svc.engine.state.submissions.find(s => s.assignmentId === 'task_bio');
  svc.markSubmission({ submissionId: sub.id, mark: 'needs_work', feedback: 'Add a control variable.', nextStep: 'Name one variable kept the same.', nextRevisionAt: svc.now() + 86400000 });
  const task = svc.engine.derive(svc.now()).tasks.find(t => t.id === 'task_bio');
  assert.equal(task.status, 'needs_work');
  assert.equal(task.feedback, 'Add a control variable.');
  assert.equal(task.nextStep, 'Name one variable kept the same.');
  assert.ok(task.nextRevisionAt > svc.now());
  assert.throws(() => svc.markSubmission({ submissionId: sub.id, mark: 'done', feedback: '', nextStep: 'x' }), /feedback/);
});

test('clearWarning removes a Study web site warning but keeps app warnings', () => {
  const { svc } = seeded();
  svc.startSession({ assignmentId: 'task_bio', plannedMin: 10 });
  svc._stopTimer();
  svc.recordBlockedSite('youtube.com');
  assert.equal(svc.warning.kind, 'site');
  svc.clearWarning();
  assert.equal(svc.warning, null);
  svc.warning = { kind: 'app', appName: 'Discord', message: 'Discord is blocked in this session. Go back to OnTask.' };
  svc.clearWarning();
  assert.equal(svc.warning.kind, 'app');
});


test('helper processes map back to their parent app', () => {
  const { svc } = seeded();
  const parent = parentAppFor('com.google.Chrome.helper.renderer', 'Google Chrome Helper (Renderer)');
  assert.equal(parent.bundleId, 'com.google.Chrome');
  assert.equal(parent.name, 'Google Chrome');
  assert.equal(parent.helper, true);
  const byName = parentAppFor('', 'Google Chrome Helper (GPU)');
  assert.equal(byName.bundleId, 'com.google.Chrome');
  assert.equal(byName.helper, true);
  assert.equal(parsePidFromLsappinfo('"pid"=4321 "bundleID"="com.google.Chrome"'), 4321);
  const front = svc._classifyFront({ name: 'Google Chrome Helper (Renderer)', bundleId: 'com.google.Chrome.helper.renderer', pid: 123 });
  assert.equal(front.bundleId, 'com.google.Chrome');
  assert.equal(front.appName, 'Google Chrome');
  assert.equal(front.appKind, 'blocked');
  assert.equal(front.eligibleToClose, true);
});

test('repeated blocked app backs off returning to the front and nothing is closed', async () => {
  const { svc } = seeded();
  svc.startSession({ assignmentId: 'task_eng', plannedMin: 25 });
  svc._stopTimer();
  await settle(svc);
  await svc.testSetFront({ name: 'Discord', bundleId: 'com.hnc.Discord', pid: 5001 });
  let focuses = (await svc.testAdapterLog()).filter(x => x.action === 'focus');
  assert.equal(focuses.length, 1);
  await svc.testSetFront({ name: 'Discord', bundleId: 'com.hnc.Discord', pid: 5002 });
  focuses = (await svc.testAdapterLog()).filter(x => x.action === 'focus');
  assert.equal(focuses.length, 1, 'backoff stops a tug-of-war over the front window');
  assert.ok(svc._focusBackoff['com.hnc.Discord'].nextAt > Date.now());
  svc._focusBackoff['com.hnc.Discord'].nextAt = 0;
  await svc.testSetFront({ name: 'Discord', bundleId: 'com.hnc.Discord', pid: 5003 });
  focuses = (await svc.testAdapterLog()).filter(x => x.action === 'focus');
  assert.equal(focuses.length, 2);
  const kills = (await svc.testAdapterLog()).filter(x => x.action === 'terminate');
  assert.equal(kills.length, 0, 'no running app is killed');
});

test('sleep and wake count time away as off task and bring OnTask back', async () => {
  const { svc, calls } = seeded();
  svc.startSession({ assignmentId: 'task_eng', plannedMin: 25 });
  svc._stopTimer();
  await settle(svc);
  await svc.testAdvance(30);
  const frontBefore = calls.front;
  svc.handleSuspend();
  svc.clockOffset += 5 * 60 * 1000;
  svc.handleResume();
  const active = svc.engine.state.activeSession;
  assert.equal(active.interrupted, true);
  assert.equal(active.leaveCount, 1);
  assert.ok(active.offTaskSeconds >= 240);
  assert.equal(svc.getSnapshot().flags.warning.kind, 'interrupted');
  assert.match(svc.getSnapshot().flags.warning.message, /slept/);
  assert.ok(calls.front > frontBefore);
  assert.equal(svc.getSnapshot().flags.phase, 'locked');
});

test('waking after the timer ended asks for the unlock code', async () => {
  const { svc } = seeded();
  svc.startSession({ assignmentId: 'task_eng', plannedMin: 5 });
  svc._stopTimer();
  await settle(svc);
  await svc.testAdvance(30);
  svc.handleSuspend();
  svc.clockOffset += 10 * 60 * 1000;
  svc.handleResume();
  const snap = svc.getSnapshot();
  assert.equal(snap.flags.requiresCode, true);
  assert.match(snap.flags.warning.message, /unlock code/);
  assert.equal(svc.engine.state.activeSession.timeReached, true);
});

test('guard script backs off and uninstall removes the agent cleanly', () => {
  const script = guard.buildGuardScript({ markerPath: '/tmp/m', appBundlePath: '/Applications/OnTask.app', logPath: '/tmp/l' });
  assert.match(script, /pgrep -x OnTask/);
  assert.match(script, /open -na/);
  assert.match(script, /WAIT=\$\(\(WAIT \* 2\)\)/);
  assert.match(script, /sleep "\$WAIT"/);
  assert.match(script, /while \[ -f "\$MARKER" \]/);
  assert.match(script, /RUN=\$\(\(RUN \+ 1\)\)/);
  assert.match(script, /"\$RUN" -ge 30 \]; then WAIT=1/);
  assert.match(script, /RUN=0/);
  const plist = guard.buildPlist({ label: guard.LABEL, scriptPath: '/tmp/guard.sh', markerPath: '/tmp/marker', logPath: '/tmp/log' });
  assert.match(plist, /PathState/);
  assert.match(plist, /app\.ontask\.guard/);
  const p = guard.pathsFor('/Users/sb', '/Users/sb/Library/Application Support/OnTask', 501);
  assert.equal(p.plistPath, '/Users/sb/Library/LaunchAgents/app.ontask.guard.plist');
  assert.equal(p.markerPath, '/Users/sb/Library/Application Support/OnTask/session-guard.json');
  const res = guard.uninstallGuard({ homeDir: '/tmp/none', dataDir: '/tmp/none-data', uid: 501 });
  assert.equal(res.ok, true);
});

test('a work pack with nothing for this class gives a clear error', () => {
  const { svc } = seeded();
  svc.unlockTeacher(TEST_CODE);
  const empty = { format: 'ontask-work', version: 1, studentName: 'Nobody', assignments: [], submissions: [], sessions: [], cards: [], teacherCards: [], helpRequests: [], progress: {} };
  assert.throws(() => svc.importPack(empty), /no work that matches this class/);
});

test('deleting tasks and saving the weekly check go through the service', () => {
  const { svc } = seeded();
  const self = svc.saveAssignment({ title: 'My own task' }, false);
  svc.deleteAssignment(self.id, false);
  assert.equal(svc.getSnapshot().data.assignments.some(a => a.id === self.id), false);
  assert.throws(() => svc.deleteAssignment('task_eng', false), /Only your own tasks/);
  assert.throws(() => svc.deleteAssignment('task_eng', true), /unlock code/);
  svc.unlockTeacher(TEST_CODE);
  svc.deleteAssignment('task_eng', true);
  assert.equal(svc.getSnapshot().data.assignments.some(a => a.id === 'task_eng'), false);
  const weekStart = svc.getSnapshot().derived.weekly.weekStart;
  svc.saveWeeklyCheck(weekStart, 'I worked better after a walk.');
  assert.equal(svc.getSnapshot().derived.weekly.weekCheck.note, 'I worked better after a walk.');
});


test('re-importing the same work pack reports that it is already up to date', () => {
  const student = seeded();
  const work = student.svc.exportPack('work');
  const { svc: teacher } = makeService();
  const { code } = teacher.createSetupCode();
  teacher.completeSetup({ codeConfirm: code, studentName: 'Ms Patel', className: 'Staff', teacherName: 'Ms Patel' });
  assert.equal(teacher.unlockTeacher(code).ok, true);
  const first = teacher.importPack(work);
  assert.ok(first.assignments >= 1);
  const second = teacher.importPack(work);
  assert.equal(second.alreadyImported, true);
  assert.equal(second.submissions, 0);
});


test('adding a help request broadcasts state so an open Teacher view updates', () => {
  const { svc, calls } = seeded();
  const before = calls.state;
  const res = svc.addHelpRequest({ assignmentId: 'task_eng', text: 'I need help with the second quote.' });
  assert.ok(res.id);
  assert.equal(calls.state, before + 1);
  assert.equal(svc.getSnapshot().derived.teacher.helpRequests[0].text, 'I need help with the second quote.');
});

test('a student can skip setup, try the sample workspace and reset it', () => {
  const { svc, calls } = makeService();
  assert.equal(svc.getSnapshot().data.meta.onboardingComplete, false);
  const res = svc.startSample();
  assert.equal(res.code, 'SAMPLE-2026');
  let snap = svc.getSnapshot();
  assert.equal(snap.data.meta.onboardingComplete, true);
  assert.equal(snap.data.meta.isSample, true);
  assert.equal(snap.derived.tasks.length, 3);
  assert.equal(snap.derived.cards.length, 4);
  assert.equal(svc.unlockTeacher('SAMPLE-2026').ok, true);
  assert.equal(calls.state > 0, true);
  assert.throws(() => svc.startSample(), /already set up/);
  svc.resetSample();
  snap = svc.getSnapshot();
  assert.equal(snap.data.meta.onboardingComplete, false);
  assert.equal(snap.data.meta.isSample, false);
  assert.equal(snap.derived.tasks.length, 0);
  assert.equal(svc.unlockTeacher('SAMPLE-2026').ok, false);
  assert.equal(svc.startSample().code, 'SAMPLE-2026');
});

test('confusing and re-teach actions persist and broadcast', () => {
  const { svc, calls } = seeded();
  const cardId = svc.getSnapshot().derived.cards[0].id;
  const before = calls.state;
  svc.setCardConfusing(cardId, true);
  assert.equal(calls.state, before + 1);
  assert.equal(svc.getSnapshot().derived.confusingCards.length, 1);
  svc.resolveReteach(cardId, true);
  assert.equal(calls.state, before + 2);
  assert.equal(svc.getSnapshot().derived.reteachCards.length, 0);
  const raw = JSON.parse(fs.readFileSync(svc.statePath, 'utf8'));
  const p = Object.values(raw.cardProgress).find(x => x.cardId === cardId);
  assert.equal(p.confusing, true);
  assert.equal(p.reteachDoneAt > 0, true);
});

test('class cards need the unlock code to edit or delete; own cards stay student-owned', () => {
  const { svc } = seeded();
  const teacherCard = svc.engine.state.cards.find(c => c.source === 'teacher' && c.assignmentId === 'task_eng');
  assert.ok(teacherCard);
  assert.throws(() => svc.updateCard(teacherCard.id, { front: 'Changed' }), /unlock code/);
  assert.throws(() => svc.deleteCard(teacherCard.id), /unlock code/);
  assert.throws(() => svc.addCard({ id: teacherCard.id, assignmentId: 'task_eng', front: 'Changed', back: 'Answer' }), /unlock code/);
  assert.throws(() => svc.addCard({ assignmentId: 'task_eng', front: 'Not unlocked', back: 'Answer' }, true), /unlock code/);
  const own = svc.addCard({ assignmentId: 'task_eng', front: 'My card', back: 'My answer' });
  assert.equal(own.source, 'student');
  assert.equal(svc.unlockTeacher(TEST_CODE).ok, true);
  const stillOwn = svc.addCard({ assignmentId: 'task_eng', front: 'Student while unlocked', back: 'Answer' });
  assert.equal(stillOwn.source, 'student');
  const classCard = svc.addCard({ assignmentId: 'task_eng', front: 'Class card', back: 'Class answer', reason: 'Why.' }, true);
  assert.equal(classCard.source, 'teacher');
  assert.throws(() => svc.updateCard(classCard.id, { front: 'Student edit' }, false), /unlock code/);
  assert.throws(() => svc.deleteCard(classCard.id, false), /unlock code/);
  svc.updateCard(classCard.id, { front: 'Teacher edit' }, true);
  assert.equal(svc.engine.getCard(classCard.id).front, 'Teacher edit');
  svc.lockTeacher();
  assert.throws(() => svc.updateCard(classCard.id, { front: 'Nope' }, true), /unlock code/);
  assert.throws(() => svc.deleteCard(classCard.id, true), /unlock code/);
  svc.unlockTeacher(TEST_CODE);
  svc.deleteCard(classCard.id, true);
  assert.equal(svc.engine.state.cards.some(c => c.id === classCard.id), false);
});

test('class packs reject empty files and report when a re-import changes nothing', () => {
  const { svc } = seeded();
  svc.unlockTeacher(TEST_CODE);
  const empty = { format: 'ontask-class', version: 1, assignments: [], cards: [], returns: [] };
  assert.throws(() => svc.importPack(empty), /class pack is empty/);
  const pack = JSON.parse(JSON.stringify(svc.exportPack('class')));
  const back = svc.importPack(pack);
  assert.equal(back.alreadyImported, true);
  assert.equal(back.assignments, 0);
  assert.equal(back.cards, 0);
});

test('a work pack that adds a weekly self-check is imported and counted', () => {
  const student = seeded();
  const weekStart = student.svc.getSnapshot().derived.weekly.weekStart;
  student.svc.saveWeeklyCheck(weekStart, 'Phone in another room helped.');
  const work = student.svc.exportPack('work');
  const { svc: teacher } = makeService();
  const { code } = teacher.createSetupCode();
  teacher.completeSetup({ codeConfirm: code, studentName: 'Ms Patel', className: 'Staff', teacherName: 'Ms Patel' });
  assert.equal(teacher.unlockTeacher(code).ok, true);
  const first = teacher.importPack(work);
  assert.equal(first.weeklyChecks, 1);
  assert.notEqual(first.alreadyImported, true);
  const second = teacher.importPack(work);
  assert.equal(second.weeklyChecks, 0);
  assert.equal(second.alreadyImported, true);
});
