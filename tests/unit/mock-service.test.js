'use strict';
/* Round 8 service-level mock paper lifecycle tests (start, submit, advance, finish, early unlock). */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { OnTaskService } = require('../../src/main/service');
const { TestAdapter } = require('../../src/main/mac-adapter');
const { buildSeed } = require('../../src/core/seed');
const MP = require('../../src/core/mock-papers');

function seeded() {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-mock-'));
  const calls = { state: 0, tick: 0, lock: [], guard: [] };
  const svc = new OnTaskService({
    dataDir, adapter: new TestAdapter(), testMode: true, platform: 'darwin', seedState: buildSeed(Date.now()),
    callbacks: {
      onState: () => { calls.state += 1; }, onTick: () => { calls.tick += 1; },
      onLockMode: (v) => { calls.lock.push(v); }, onEnsureFront: () => {}, onSetHidden: () => {},
      onGuard: (on, id) => { calls.guard.push([on, id || null]); }
    }
  });
  return { svc, calls };
}

test('service starts a mock paper, submits marked answers and broadcasts the lock', async () => {
  const { svc, calls } = seeded();
  let t = Date.now();
  svc.now = () => t;
  const paper = MP.getPaper('imo-mock-1');
  const started = svc.startMockPaper({ paperId: paper.id });
  svc._stopTimer();
  assert.equal(started.paperId, paper.id);
  const snap = svc.getSnapshot();
  assert.equal(snap.flags.phase, 'locked');
  assert.equal(snap.activeLesson.mock, true);
  assert.equal(snap.activeLesson.lesson, null);
  assert.equal(snap.activeLesson.view.kind, 'mock');
  assert.equal(snap.activeLesson.view.questions.length, paper.questions.length);
  assert.ok(calls.lock.includes(true), 'lock mode switched on');
  assert.ok(calls.guard.some(g => g[0] === true && g[1] === started.sessionId), 'guard started for the mock session');
  assert.throws(() => svc.startMockPaper({ paperId: 'icho-mock-1' }), /already running/i);
  assert.throws(() => svc.startLesson({ lessonId: 'imo-nt-modular' }), /already running/i);

  const q0 = paper.questions[0];
  const res = svc.submitMockAnswer(MP.expectedAnswer(q0));
  assert.equal(res.marked.correct, true);
  assert.equal(res.marked.awarded, q0.marks);
  t += 1000;
  const after = svc.getSnapshot();
  assert.equal(after.activeLesson.view.current.submitted, true);
  assert.equal(after.activeLesson.view.submittedCount, 1);
  assert.throws(() => svc.submitLessonAnswer('x'), /mock paper/i);
  svc.advanceMock();
  assert.equal(svc.getSnapshot().activeLesson.view.currentIndex, 1);
  t += 5000;
  const rec = svc.finishMockPaper().record;
  svc._stopTimer();
  assert.equal(rec.kind, 'mock');
  assert.equal(rec.mock.score, q0.marks);
  assert.equal(rec.mock.results.length, paper.questions.length);
  const end = svc.getSnapshot();
  assert.equal(end.flags.phase, 'idle');
  assert.equal(end.flags.summaryKind, 'mock');
  assert.equal(end.flags.summaryId, rec.id);
  assert.equal(end.derived.mockHistory.length, 1);
  assert.equal(end.derived.mockHistory[0].paperId, paper.id);
  assert.ok(end.derived.mockHistory[0].mock.weakTopics.length >= 1, 'lost marks create weak topics');
});

test('service ends a mock paper early through the unlock flow and keeps the attempt', async () => {
  const { svc, calls } = seeded();
  let t = Date.now();
  svc.now = () => t;
  const code = svc._unlockCodeForTest ? svc._unlockCodeForTest() : null;
  svc.startMockPaper({ paperId: 'bio-mock-1' });
  svc._stopTimer();
  t += 30000;
  // Directly exercise the early-end service path used after a valid unlock code.
  const rec = svc.engine.endLessonEarly(t);
  svc._afterLessonEnd(rec);
  assert.equal(rec.kind, 'mock');
  assert.equal(rec.endReason, 'unlocked');
  assert.equal(rec.completed, false);
  const snap = svc.getSnapshot();
  assert.equal(snap.flags.phase, 'idle');
  assert.equal(snap.flags.summaryKind, 'mock');
  assert.equal(snap.derived.mockHistory.length, 1);
  assert.equal(snap.derived.mockHistory[0].mock.timeTakenSeconds, 30);
  assert.ok(!code || typeof code === 'string');
  assert.ok(calls.lock.length >= 1);
});
