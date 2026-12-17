'use strict';
/*
 * Round 7 Lesson Lock tests for olympiad lessons: lock mode, Freebuff stays
 * allowed and does not end the lesson, relaunch does not bypass the lock,
 * unlock code ends early, and generated olympiad practice keeps its track.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { OnTaskService } = require('../../src/main/service');
const { TestAdapter } = require('../../src/main/mac-adapter');
const { buildSeed, TEST_CODE } = require('../../src/core/seed');

function tmpDir() { return fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-olympiad-lock-')); }
function makeService(opts) {
  const o = opts || {};
  const calls = { lock: [], guard: [], state: 0 };
  const svc = new OnTaskService({
    dataDir: o.dataDir || tmpDir(), adapter: o.adapter || new TestAdapter(), testMode: true, platform: 'darwin', seedState: o.seedState || buildSeed(Date.now()),
    callbacks: {
      onState: () => { calls.state += 1; }, onTick: () => {},
      onLockMode: (v, opts2) => { calls.lock.push([v, opts2 && opts2.mode ? opts2.mode : 'focus']); },
      onEnsureFront: () => {}, onSetHidden: () => {},
      onGuard: (on, id) => { calls.guard.push([on, id || null]); }
    }
  });
  return { svc, calls };
}
async function settle(svc) { await svc._tickQueue; }
async function startLesson(svc, input) {
  svc.startLesson(input);
  svc._stopTimer();
  await settle(svc);
}

test('starting an IMO lesson locks in lesson mode and keeps track, unit and glossary in the view', async () => {
  const { svc, calls } = makeService();
  await startLesson(svc, { lessonId: 'imo-nt-modular' });
  const snap = svc.getSnapshot();
  assert.equal(snap.flags.phase, 'locked');
  assert.equal(snap.flags.lessonActive, true);
  assert.deepEqual(calls.lock, [[true, 'lesson']]);
  assert.equal(calls.guard[0][0], true);
  const v = snap.activeLesson.view;
  assert.equal(v.track, 'imo');
  assert.equal(v.unitTitle, 'Number theory');
  assert.ok(v.glossary.length >= 3);
  assert.equal(snap.activeLesson.lesson.track, 'imo');
  assert.equal(snap.activeLesson.lesson.steps.length >= 2, true);
});

test('Freebuff stays allowed during an olympiad lesson and opening it does not end the lesson', async () => {
  const { svc } = makeService();
  await startLesson(svc, { lessonId: 'icho-stoich-titration' });
  const before = svc.getSnapshot().activeLesson.sessionId;
  const front = await svc.testSetFront({ name: 'Freebuff', bundleId: 'com.freebuff.app', pid: 9101 });
  assert.equal(front.flags.warning, null, 'Freebuff must not raise a warning');
  assert.equal(svc.windowHidden, false, 'OnTask must not hide for Freebuff');
  const log = await svc.testAdapterLog();
  assert.ok(!log.some(x => x.action === 'terminate' && x.pid === 9101), 'Freebuff must not be terminated');
  const opened = await svc.openAllowedApp('com.freebuff.app');
  assert.equal(opened.ok, true);
  const snap = svc.getSnapshot();
  assert.equal(snap.flags.phase, 'locked');
  assert.equal(snap.flags.lessonActive, true);
  assert.equal(snap.activeLesson.sessionId, before, 'opening Freebuff must not end or restart the lesson');
  assert.equal(snap.activeLesson.view.track, 'icho');
  assert.equal(snap.data.activeSession.leaveCount, 0, 'Freebuff is on task in a lesson');
  await assert.rejects(svc.openAllowedApp('com.apple.Notes'), /only OnTask and Freebuff/);
});

test('relaunch keeps the olympiad lesson lock and the same lesson; closing the app does not unlock it', async () => {
  const { svc } = makeService();
  await startLesson(svc, { lessonId: 'bio-graph-shortest' });
  const dataDir = svc.dataDir;
  const sessionId = svc.getSnapshot().activeLesson.sessionId;
  svc._stopTimer();
  const calls2 = { lock: [], guard: [] };
  const svc2 = new OnTaskService({
    dataDir, adapter: new TestAdapter(), testMode: true, platform: 'darwin', seedState: null,
    callbacks: { onState: () => {}, onTick: () => {}, onCheckFront: () => ({ onTask: true, appName: 'OnTask' }), onLockMode: (v, o) => calls2.lock.push([v, o && o.mode]), onGuard: (on, id) => calls2.guard.push([on, id]) }
  });
  const snap = svc2.start();
  svc2._stopTimer();
  assert.equal(snap.flags.phase, 'locked');
  assert.equal(snap.flags.lessonActive, true);
  assert.equal(snap.flags.requiresCode, false);
  assert.deepEqual(calls2.lock, [[true, 'lesson']]);
  assert.equal(calls2.guard[0][0], true);
  assert.equal(snap.activeLesson.sessionId, sessionId);
  assert.equal(snap.activeLesson.view.track, 'bio');
  assert.equal(snap.activeLesson.lesson.id, 'bio-graph-shortest');
});

test('only the unlock code ends an olympiad lesson early and the history keeps the track', async () => {
  const { svc } = makeService();
  await startLesson(svc, { lessonId: 'imo-alg-amgm' });
  const wrong = svc.verifyUnlockCode('WRONG-CODE-00000000');
  assert.equal(wrong.ok, false);
  assert.equal(svc.getSnapshot().flags.phase, 'locked');
  const ok = svc.verifyUnlockCode(TEST_CODE);
  assert.equal(ok.ok, true);
  svc._stopTimer();
  await settle(svc);
  const snap = svc.getSnapshot();
  assert.equal(snap.flags.phase, 'idle');
  assert.equal(snap.flags.lessonActive, false);
  const rec = snap.data.lessonSessions[snap.data.lessonSessions.length - 1];
  assert.equal(rec.lessonId, 'imo-alg-amgm');
  assert.equal(rec.track, 'imo');
  assert.equal(rec.completed, false);
  assert.equal(rec.endReason, 'unlocked');
});

test('generated IMO and IChO practice runs under the same lesson lock', async () => {
  const { svc, calls } = makeService();
  await startLesson(svc, { topic: 'IMO pigeonhole', level: 'A', generate: true, seed: 3 });
  let snap = svc.getSnapshot();
  assert.equal(snap.flags.phase, 'locked');
  assert.equal(snap.activeLesson.view.track, 'imo');
  assert.equal(snap.activeLesson.view.source, 'generated');
  assert.match(snap.activeLesson.view.title, /IMO practice/);
  assert.deepEqual(calls.lock, [[true, 'lesson']]);
  svc.verifyUnlockCode(TEST_CODE);
  svc._stopTimer();
  await settle(svc);
  await startLesson(svc, { topic: 'IChO Faraday', level: 'A', generate: true, seed: 4 });
  snap = svc.getSnapshot();
  assert.equal(snap.flags.phase, 'locked');
  assert.equal(snap.activeLesson.view.track, 'icho');
  assert.equal(snap.activeLesson.view.source, 'generated');
  assert.match(snap.activeLesson.view.title, /IChO practice/);
  assert.equal(snap.activeLesson.lesson.steps.some(s => s.question.unit === 'g'), true, 'Faraday practice should use grams');
});
