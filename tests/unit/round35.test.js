'use strict';
/*
 * Round 35: Lesson Lock blocks other apps but never closes them.
 * No sweep at lesson start, resume or mock start. No SIGTERM/SIGKILL from any session path.
 * A blocked or off-task app that comes to the front gets a warning and OnTask returns to the front.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { OnTaskService } = require('../../src/main/service');
const { TestAdapter } = require('../../src/main/mac-adapter');
const { buildSeed, TEST_CODE } = require('../../src/core/seed');

function tmpDir() { return fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-round35-')); }
function seeded(dataDir) {
  const adapter = new TestAdapter();
  const svc = new OnTaskService({
    dataDir: dataDir || tmpDir(), adapter, testMode: true, platform: 'darwin', seedState: dataDir ? null : buildSeed(Date.now()),
    callbacks: { onState: () => {}, onTick: () => {}, onLockMode: () => {}, onGuard: () => {}, onSetHidden: () => {}, onEnsureFront: () => {} }
  });
  return { svc, adapter };
}
async function settle(svc) { await svc._tickQueue; }

test('Round 35: blocked and off-task apps get a warning and OnTask returns to the front; nothing is closed', async () => {
  const { svc } = seeded();
  svc.startLesson({ topic: 'fractions', level: 'GCSE' });
  svc._stopTimer();
  await settle(svc);

  const lessonSnap = await svc.testSetFront({ name: 'Google Chrome', bundleId: 'com.google.Chrome', pid: 8101 });
  assert.equal(lessonSnap.flags.warning.kind, 'blocked');
  assert.equal(lessonSnap.flags.warning.message, 'Google Chrome is blocked during this lesson. Go back to OnTask.');
  assert.doesNotMatch(lessonSnap.flags.warning.message, /closed/i);
  let log = await svc.testAdapterLog();
  assert.ok(!log.some(x => x.action === 'terminate'), 'Chrome is not closed in a lesson');
  assert.ok(log.some(x => x.action === 'focus'), 'OnTask returns to the front at once');
  assert.equal((await svc.testGetFront()).self, true);

  svc.verifyUnlockCode(TEST_CODE);
  await settle(svc);
  svc.startSession({ assignmentId: 'task_eng', plannedMin: 25 });
  svc._stopTimer();
  await settle(svc);

  const blockedSnap = await svc.testSetFront({ name: 'Discord', bundleId: 'com.hnc.Discord', pid: 8102 });
  assert.equal(blockedSnap.flags.warning.kind, 'blocked');
  assert.equal(blockedSnap.flags.warning.message, 'Discord is blocked in this session. Go back to OnTask.');
  assert.doesNotMatch(blockedSnap.flags.warning.message, /closed/i);
  log = await svc.testAdapterLog();
  assert.ok(log.some(x => x.action === 'focus'));
  assert.ok(!log.some(x => x.action === 'terminate' && x.pid === 8102), 'Discord is not closed in a session');
  assert.equal((await svc.testGetFront()).self, true);

  const otherSnap = await svc.testSetFront({ name: 'Random App', bundleId: 'com.example.random', pid: 8103 });
  assert.equal(otherSnap.flags.warning.message, 'Random App is not a study app. Go back to OnTask.');
  log = await svc.testAdapterLog();
  assert.ok(!log.some(x => x.action === 'terminate'), 'no app is closed in a session');
});

test('Round 35: lesson start, lesson resume and mock start do not list or terminate running apps', async () => {
  const dataDir = tmpDir();
  const { svc, adapter } = seeded();
  svc.dataDir = dataDir;
  svc.statePath = path.join(dataDir, 'state.json');
  svc.backupPath = path.join(dataDir, 'state.bak.json');
  const running = [
    { name: 'Google Chrome', bundleId: 'com.google.Chrome', pid: 8201 },
    { name: 'Discord', bundleId: 'com.hnc.Discord', pid: 8202 },
    { name: 'Notes', bundleId: 'com.apple.Notes', pid: 8203 }
  ];
  let listed = 0;
  let terminated = 0;
  adapter.listRunningApps = async () => { listed += 1; return running; };
  adapter.terminateApp = () => { terminated += 1; return true; };

  svc.startLesson({ topic: 'fractions', level: 'GCSE' });
  svc._stopTimer();
  await settle(svc);
  assert.equal(listed, 0, 'lesson start must not sweep running apps');
  assert.equal(terminated, 0, 'lesson start must not terminate any app');

  // Relaunch and resume the saved lesson.
  const adapter2 = new TestAdapter();
  let listed2 = 0;
  let terminated2 = 0;
  adapter2.listRunningApps = async () => { listed2 += 1; return running; };
  adapter2.terminateApp = () => { terminated2 += 1; return true; };
  const resumed = new OnTaskService({
    dataDir, adapter: adapter2, testMode: true, platform: 'darwin', seedState: null,
    callbacks: { onState: () => {}, onTick: () => {}, onLockMode: () => {}, onGuard: () => {}, onSetHidden: () => {}, onEnsureFront: () => {} }
  });
  resumed.start();
  resumed._stopTimer();
  await settle(resumed);
  assert.equal(listed2, 0, 'lesson resume must not sweep running apps');
  assert.equal(terminated2, 0, 'lesson resume must not terminate any app');

  // Mock paper start.
  const { svc: mockSvc, adapter: mockAdapter } = seeded();
  let listed3 = 0;
  let terminated3 = 0;
  mockAdapter.listRunningApps = async () => { listed3 += 1; return running; };
  mockAdapter.terminateApp = () => { terminated3 += 1; return true; };
  mockSvc.startMockPaper({ paperId: 'imo-mock-1' });
  mockSvc._stopTimer();
  await settle(mockSvc);
  assert.equal(listed3, 0, 'mock start must not sweep running apps');
  assert.equal(terminated3, 0, 'mock start must not terminate any app');
});

test('Round 35: no session code path sends SIGTERM or SIGKILL; unlock closes nothing', async () => {
  const src = fs.readFileSync(path.join(__dirname, '../../src/main/service.js'), 'utf8');
  assert.ok(!/terminateApp/.test(src), 'service must not call terminateApp');
  assert.ok(!/SIGTERM|SIGKILL/.test(src), 'service must not send SIGTERM or SIGKILL');
  assert.ok(!/_closeWithBackoff|_queueSweepLessonApps/.test(src), 'no close sweep remains');
  assert.ok(!/listRunningApps/.test(src), 'service must not list running apps to close them');

  const { svc } = seeded();
  svc.startLesson({ topic: 'fractions', level: 'GCSE' });
  svc._stopTimer();
  await settle(svc);
  const end = svc.verifyUnlockCode(TEST_CODE);
  assert.equal(end.ok, true);
  await settle(svc);
  const log = await svc.testAdapterLog();
  assert.ok(!log.some(x => x.action === 'terminate'), 'unlock closes no app');
});
