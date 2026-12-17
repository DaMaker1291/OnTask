'use strict';
/*
 * Lesson Lock tests: whole-Mac allowlist (Freebuff only in addition to OnTask),
 * blocked / protected apps, helpers, unlock code, strict wait, timer never
 * unlocks a lesson, relaunch guard and resume, sweep helpers, shortcut blocking
 * and lsappinfo parsing.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { OnTaskService } = require('../../src/main/service');
const { TestAdapter, parseLsappinfoList, parentAppFor } = require('../../src/main/mac-adapter');
const { shouldBlockShortcut, BLOCKED_KEYS } = require('../../src/main/shortcuts');
const { buildSeed, TEST_CODE } = require('../../src/core/seed');

function tmpDir() { return fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-lesson-lock-')); }
function makeService(opts) {
  const o = opts || {};
  const calls = { state: 0, tick: 0, lock: [], front: 0, hidden: [], guard: [] };
  const svc = new OnTaskService({
    dataDir: o.dataDir || tmpDir(), adapter: o.adapter || new TestAdapter(), testMode: true, platform: 'darwin', seedState: o.seedState || buildSeed(Date.now()),
    callbacks: {
      onState: () => { calls.state += 1; },
      onTick: () => { calls.tick += 1; },
      onLockMode: (v, opts2) => { calls.lock.push([v, opts2 && opts2.mode ? opts2.mode : 'focus']); },
      onEnsureFront: () => { calls.front += 1; },
      onSetHidden: (v) => { calls.hidden.push(v); },
      onGuard: (on, id) => { calls.guard.push([on, id || null]); }
    }
  });
  return { svc, calls };
}
async function settle(svc) { await svc._tickQueue; }
async function startLesson(svc, input) {
  svc.startLesson(input || { topic: 'GCSE chemistry moles' });
  svc._stopTimer();
  await settle(svc);
}

test('lesson start locks the Mac in lesson mode and allows Freebuff in front without hiding or closing it', async () => {
  const { svc, calls } = makeService();
  const seed = svc.getSnapshot();
  const res = svc.startLesson({ topic: 'GCSE chemistry moles', level: 'GCSE' });
  svc._stopTimer();
  await settle(svc);
  assert.equal(res.lessonId, 'science-chemistry-moles-gcse');
  assert.equal(svc.getSnapshot().flags.phase, 'locked');
  assert.equal(svc.getSnapshot().flags.lessonActive, true);
  assert.deepEqual(calls.lock, [[true, 'lesson']]);
  assert.deepEqual(calls.guard[0][0], true);
  assert.equal(svc.getSnapshot().activeLesson.lesson.title.length > 3, true);
  const snap = await svc.testSetFront({ name: 'Freebuff', bundleId: 'com.freebuff.app', pid: 7001 });
  assert.equal(snap.flags.warning, null, 'Freebuff must not raise a warning');
  assert.equal(svc.windowHidden, false, 'OnTask must not hide for Freebuff');
  const log = await svc.testAdapterLog();
  assert.ok(!log.some(x => x.action === 'terminate' && x.pid === 7001), 'Freebuff must not be terminated');
  assert.ok(!log.some(x => x.action === 'hide'), 'Freebuff must not hide the lesson window');
  assert.equal(svc.getSnapshot().data.activeSession.lastFrontOnTask, true);
  assert.ok(svc.getSnapshot().data.activeSession.onTaskSeconds >= 0);
  assert.equal(svc.getSnapshot().data.activeSession.leaveCount, 0, 'Freebuff is on task in a lesson');
  assert.equal(seed.flags.lessonActive, false);
});

test('Freebuff helpers and alternate bundle ids are treated as Freebuff; other helpers stay blocked', async () => {
  const { svc } = makeService();
  await startLesson(svc);
  await svc.testSetFront({ name: 'Freebuff Helper', bundleId: 'com.freebuff.app.helper', pid: 7010, helper: true });
  assert.equal(svc.getSnapshot().flags.warning, null);
  let log = await svc.testAdapterLog();
  assert.ok(!log.some(x => x.action === 'terminate' && x.pid === 7010));
  await svc.testSetFront({ name: 'Freebuff', bundleId: 'com.freebuff.desktop', pid: 7011 });
  assert.equal(svc.getSnapshot().flags.warning, null);
  await svc.testSetFront({ name: 'Google Chrome Helper', bundleId: 'com.google.Chrome.helper', pid: 7012, helper: true });
  let snap = svc.getSnapshot();
  assert.equal(snap.flags.warning.kind, 'blocked');
  assert.match(snap.flags.warning.message, /blocked during this lesson/);
  log = await svc.testAdapterLog();
  assert.ok(log.some(x => x.action === 'terminate' && x.pid === 7012), 'Chrome helper should be closed in a lesson');
  assert.ok(log.some(x => x.action === 'focus'), 'OnTask should return to the front');
});

test('every other app is blocked during a lesson, including study apps allowed in focus', async () => {
  const { svc } = makeService();
  await startLesson(svc);
  for (const app of [
    { name: 'Notes', bundleId: 'com.apple.Notes', pid: 7101 },
    { name: 'Calculator', bundleId: 'com.apple.calculator', pid: 7102 },
    { name: 'Safari', bundleId: 'com.apple.Safari', pid: 7103 },
    { name: 'Discord', bundleId: 'com.hnc.Discord', pid: 7104 }
  ]) {
    await svc.testSetFront({ self: true });
    const snap = await svc.testSetFront(app);
    assert.equal(snap.flags.warning.kind, 'blocked', app.name + ' should raise blocked warning');
    assert.match(snap.flags.warning.message, new RegExp(app.name + ' is blocked during this lesson'));
    const log = await svc.testAdapterLog();
    assert.ok(log.some(x => x.action === 'terminate' && x.pid === app.pid), app.name + ' should be closed');
    assert.ok(log.some(x => x.action === 'focus'), 'OnTask should come back to the front after ' + app.name);
  }
  const log = await svc.testAdapterLog();
  for (const pid of [7101, 7102, 7103, 7104]) assert.ok(log.some(x => x.action === 'terminate' && x.pid === pid), 'pid ' + pid + ' should be closed');
  // Free focus still lets Notes stay open, proving the lesson rule is stricter
  svc.verifyUnlockCode(TEST_CODE);
  await settle(svc);
  svc.startSession({ assignmentId: 'task_eng', plannedMin: 25 });
  svc._stopTimer();
  await settle(svc);
  await svc.testSetFront({ name: 'Notes', bundleId: 'com.apple.Notes', pid: 7200 });
  assert.equal(svc.getSnapshot().flags.warning, null);
  assert.equal(svc.windowHidden, true);
});

test('protected system apps still come back to the front and are never closed; unusual names are blocked', async () => {
  const { svc, calls } = makeService();
  await startLesson(svc);
  const snap = await svc.testSetFront({ name: 'Finder', bundleId: 'com.apple.finder', pid: 7300 });
  assert.equal(snap.flags.warning.kind, 'protected');
  const log = await svc.testAdapterLog();
  assert.ok(!log.some(x => x.action === 'terminate' && x.pid === 7300), 'Finder must not be terminated');
  assert.ok(log.some(x => x.action === 'focus') || calls.front > 0, 'OnTask must take the screen back');
  await svc.testSetFront({ self: true });
  await svc.testSetFront({ name: 'Some Random App', bundleId: 'com.example.random', pid: 7301 });
  assert.equal(svc.getSnapshot().flags.warning.kind, 'blocked');
  assert.ok((await svc.testAdapterLog()).some(x => x.action === 'terminate' && x.pid === 7301), 'unknown apps close in a lesson');
});

test('only the salted unlock code ends a lesson early; wrong code keeps the lock and saves the record', async () => {
  const { svc, calls } = makeService();
  await startLesson(svc, { lessonId: 'maths-fractions-gcse' });
  await svc.testAdvance(5);
  assert.equal(svc.verifyUnlockCode('WRONG-CODE-0000').ok, false);
  assert.equal(svc.getSnapshot().flags.phase, 'locked');
  assert.equal(svc.getSnapshot().flags.lessonActive, true);
  const res = svc.verifyUnlockCode(TEST_CODE);
  assert.equal(res.ok, true);
  assert.equal(res.lessonEnded, true);
  assert.equal(res.strict, false);
  const snap = svc.getSnapshot();
  assert.equal(snap.flags.phase, 'idle');
  assert.equal(snap.flags.summaryKind, 'lesson');
  assert.equal(snap.flags.lessonActive, false);
  assert.equal(snap.data.lessonSessions.length, 1);
  assert.equal(snap.data.lessonSessions[0].lessonId, 'maths-fractions-gcse');
  assert.equal(snap.data.lessonSessions[0].endReason, 'unlocked');
  assert.equal(snap.data.lessonSessions[0].completed, false);
  assert.deepEqual(calls.lock[calls.lock.length - 1], [false, 'lesson']);
  assert.equal(calls.guard[calls.guard.length - 1][0], false);
  // No active lesson: unlock code is not a way in, and no leftover window warning
  assert.equal(svc.getSnapshot().activeLesson, null);
});

test('strict wait applies to lessons too and ends the lesson when the wait finishes', async () => {
  const { svc } = makeService();
  await startLesson(svc, { topic: 'fractions', level: 'GCSE' });
  svc.engine.state.activeSession.strict = true;
  const res = svc.verifyUnlockCode(TEST_CODE);
  assert.equal(res.ok, true);
  assert.equal(res.strict, true);
  assert.equal(svc.getSnapshot().flags.phase, 'strictWait');
  assert.equal(svc.getSnapshot().flags.lessonActive, true);
  await svc.testAdvance(10);
  assert.equal(svc.getSnapshot().flags.phase, 'strictWait', 'lesson stays locked during the wait');
  await svc.testAdvance(120);
  const snap = svc.getSnapshot();
  assert.equal(snap.flags.phase, 'idle');
  assert.equal(snap.data.lessonSessions.length, 1);
  assert.equal(snap.data.lessonSessions[0].endReason, 'unlocked');
  // Cancel returns to the lesson
  await startLesson(svc, { topic: 'fractions', level: 'GCSE' });
  svc.engine.state.activeSession.strict = true;
  svc.verifyUnlockCode(TEST_CODE);
  assert.equal(svc.getSnapshot().flags.phase, 'strictWait');
  svc.cancelEarlyExit();
  assert.equal(svc.getSnapshot().flags.phase, 'locked');
  assert.equal(svc.getSnapshot().flags.lessonActive, true);
});

test('a lesson timer never runs out and never asks for a code; time away counts as off task', async () => {
  const { svc } = makeService();
  await startLesson(svc, { topic: 'Spanish preterite' });
  const planned = svc.engine.state.activeSession.plannedMin;
  assert.ok(planned >= 3);
  await svc.testAdvance(planned * 60 + 300);
  let snap = svc.getSnapshot();
  assert.equal(snap.flags.phase, 'locked', 'lesson must stay locked after its estimated time');
  assert.equal(snap.flags.requiresCode, false);
  assert.equal(svc.engine.state.activeSession.timeReached, false);
  assert.equal(svc.engine.state.activeSession.authorizedForRecall, false);
  assert.equal(snap.flags.lessonActive, true);
  // Off-task while OnTask is not running becomes an interrupted warning, still locked
  const dataDir = svc.dataDir;
  svc._stopTimer();
  const data = JSON.parse(fs.readFileSync(svc.statePath, 'utf8'));
  assert.ok(data.activeSession && data.activeSession.mode === 'lesson');
  const svc2 = new OnTaskService({ dataDir, adapter: new TestAdapter(), testMode: true, platform: 'darwin', seedState: null, callbacks: { onLockMode: () => {}, onGuard: () => {}, onState: () => {}, onTick: () => {} } });
  svc2.clockOffset = 10 * 60 * 1000;
  const snap2 = svc2.start();
  svc2._stopTimer();
  assert.equal(snap2.flags.phase, 'locked');
  assert.equal(snap2.flags.lessonActive, true);
  assert.equal(snap2.flags.warning.kind, 'interrupted');
  assert.match(snap2.flags.warning.message, /lesson/i);
  assert.equal(svc2.engine.state.activeSession.interrupted, true);
  assert.equal(svc2.engine.state.activeSession.timeReached, false);
  assert.equal(svc2.engine.state.activeSession.leaveCount, 1, 'time away is counted as a leave');
});

test('relaunch keeps the lesson lock and guard active; closing the app does not unlock it', async () => {
  const { svc, calls } = makeService();
  await startLesson(svc, { topic: 'Python loops' });
  const dataDir = svc.dataDir;
  svc._stopTimer();
  const calls2 = { lock: [], guard: [] };
  const svc2 = new OnTaskService({ dataDir, adapter: new TestAdapter(), testMode: true, platform: 'darwin', seedState: null, callbacks: { onState: () => {}, onTick: () => {}, onCheckFront: () => ({ onTask: true, appName: 'OnTask' }), onLockMode: (v, o) => calls2.lock.push([v, o && o.mode]), onGuard: (on, id) => calls2.guard.push([on, id]) } });
  const snap = svc2.start();
  svc2._stopTimer();
  assert.equal(snap.flags.phase, 'locked');
  assert.equal(snap.flags.lessonActive, true);
  assert.equal(snap.flags.requiresCode, false);
  assert.deepEqual(calls2.lock, [[true, 'lesson']]);
  assert.deepEqual(calls2.guard[0][0], true);
  assert.ok(calls.guard[0][0]);
});

test('lesson sweep closes other foreground apps but skips OnTask and Freebuff', async () => {
  const adapter = new TestAdapter();
  const other = [{ name: 'Discord', bundleId: 'com.hnc.Discord', pid: 8001 }, { name: 'Freebuff', bundleId: 'com.freebuff.app', pid: 8002 }, { name: 'Notes', bundleId: 'com.apple.Notes', pid: 8003 }, { name: 'Finder', bundleId: 'com.apple.finder', pid: 8004 }, { name: 'OnTask', bundleId: 'com.ontask.app', pid: 8005 }];
  const svc = new OnTaskService({ dataDir: tmpDir(), adapter, testMode: true, platform: 'darwin', seedState: buildSeed(Date.now()), callbacks: { onState: () => {}, onTick: () => {}, onLockMode: () => {}, onGuard: () => {} } });
  svc._stopTimer();
  svc.startLesson({ topic: 'fractions' });
  svc._stopTimer();
  await settle(svc);
  // TestAdapter is marked _ontaskTest so automatic sweep is skipped; call the sweep with a real-looking adapter method
  adapter.listRunningApps = async () => other;
  await svc._queueSweepLessonApps();
  const log = await svc.testAdapterLog();
  assert.ok(log.some(x => x.action === 'terminate' && x.pid === 8001), 'Discord closes');
  assert.ok(log.some(x => x.action === 'terminate' && x.pid === 8003), 'Notes closes in a lesson');
  assert.ok(!log.some(x => x.action === 'terminate' && x.pid === 8002), 'Freebuff stays open');
  assert.ok(!log.some(x => x.action === 'terminate' && x.pid === 8004), 'Finder is protected');
  assert.ok(!log.some(x => x.action === 'terminate' && x.pid === 8005), 'OnTask never closes itself');
});

test('lesson lock resume via service guard blocks startLesson while a lesson or focus session is active', async () => {
  const { svc } = makeService();
  await startLesson(svc);
  assert.throws(() => svc.startLesson({ topic: 'fractions' }), /already running/);
  assert.throws(() => svc.startSession({ assignmentId: 'task_eng', plannedMin: 5 }), /already running/);
  await assert.rejects(svc.openAllowedApp('com.apple.Notes'), /only OnTask and Freebuff/);
  const free = await svc.openAllowedApp('com.freebuff.app');
  assert.equal(free.ok, true);
  const log = await svc.testAdapterLog();
  assert.ok(log.some(x => x.action === 'open' && x.bundleId === 'com.freebuff.app'), 'Freebuff can be opened from a lesson');
  // Class pack lessons can be saved only with teacher unlocked
  assert.throws(() => svc.saveLesson({ title: 'x' }), /unlock code/);
  assert.equal(svc.unlockTeacher(TEST_CODE).ok, true);
  const saved = svc.saveLesson({ title: 'Teacher lesson', subject: 'Maths', level: 'GCSE', recap: { points: ['A point.', 'Another point.'] }, steps: [{ title: 'One', teach: 'Teach the idea clearly here.', example: 'Example here.', question: { type: 'choice', prompt: 'Pick one', options: ['Yes', 'No'], answer: 0, why: 'Because.', reteach: 'Try again simply.' } }], finalCheck: { type: 'typed', prompt: 'Say yes', accept: ['yes'], why: 'Yes.', reteach: 'Just say yes.' } });
  assert.ok(saved.id);
  assert.ok(svc.getSnapshot().derived.lessons.some(l => l.id === saved.id && l.source === 'teacher'));
});

test('shortcut guard blocks Cmd+Q/H/M/W/N/Tab/backtick, Cmd+Option+Esc and F11 only while locked', () => {
  const mac = (key, extra) => Object.assign({ key: key, meta: true, control: false, alt: false, shift: false, type: 'keyDown' }, extra || {});
  for (const k of BLOCKED_KEYS) assert.equal(shouldBlockShortcut(mac(k), true, true), true, 'Cmd+' + k + ' should be blocked while locked');
  assert.equal(shouldBlockShortcut(mac('q'), false, true), false, 'Cmd+Q works when not locked');
  assert.equal(shouldBlockShortcut(mac('q', { meta: false, alt: true, shift: true }), true, true), false, 'Cmd+Shift+Option only check');
  assert.equal(shouldBlockShortcut(mac('Escape', { alt: true }), true, true), true, 'Cmd+Option+Esc is swallowed while locked');
  assert.equal(shouldBlockShortcut(mac('c'), true, true), false, 'Cmd+C still copies text in an answer');
  assert.equal(shouldBlockShortcut(mac('v'), true, true), false, 'Cmd+V still pastes text');
  assert.equal(shouldBlockShortcut({ key: 'a', type: 'keyDown' }, true, true), false, 'plain typing is allowed');
  assert.equal(shouldBlockShortcut({ key: 'q', meta: true, type: 'keyUp' }, true, true), false, 'keyUp is ignored');
  assert.equal(shouldBlockShortcut({ key: 'F11', type: 'keyDown' }, true, false), true, 'F11 blocked on Linux/Windows lock');
  assert.equal(shouldBlockShortcut({ key: 'q', meta: true, control: true, type: 'keyDown' }, true, false), true, 'Ctrl+Q blocked on Linux lock');
  assert.equal(shouldBlockShortcut(null, true, true), false);
});

test('lsappinfo list parser returns only foreground apps and maps helpers and Freebuff', () => {
  const sample = [
    '    1) "OnTask" ASN:0x0-0x4c04c:',
    '        type="Foreground"',
    '        pid = 101',
    '        bundleID="com.ontask.app"',
    '    2) "Freebuff" ASN:0x0-0x4c04d:',
    '        type="Foreground"',
    '        pid = 202',
    '        bundleID="com.freebuff.app"',
    '    3) "Freebuff Helper" ASN:0x0-0x4c04e:',
    '        type="Foreground"',
    '        pid = 203',
    '        bundleID="com.freebuff.app.helper"',
    '    4) "Google Chrome Helper" ASN:0x0-0x4c04f:',
    '        type="Foreground"',
    '        pid = 204',
    '        bundleID="com.google.Chrome.helper"',
    '    5) "Dock" ASN:0x0-0x4c050:',
    '        type="UIElement"',
    '        pid = 205',
    '        bundleID="com.apple.dock"',
    '    6) "Spotlight" ASN:0x0-0x4c051:',
    '        type="BackgroundOnly"',
    '        pid = 206',
    '        bundleID="com.apple.Spotlight"',
    '    7) "Finder" ASN:0x0-0x4c052:',
    '        type="Foreground"',
    '        pid = 207',
    '        bundleID="com.apple.finder"',
    '    8) "Broken block without pid"'
  ].join('\n');
  const apps = parseLsappinfoList(sample);
  const names = apps.map(a => a.name);
  assert.ok(names.includes('OnTask'));
  assert.ok(names.includes('Freebuff'));
  assert.equal(names.filter(n => n === 'Freebuff').length, 2, 'helper maps to Freebuff');
  assert.ok(names.includes('Google Chrome'), 'Chrome helper maps to Chrome');
  assert.ok(names.includes('Finder'));
  assert.ok(!names.includes('Dock'), 'UIElement apps are excluded');
  assert.ok(!names.includes('Spotlight'), 'BackgroundOnly apps are excluded');
  assert.equal(names.length, 5, 'got ' + JSON.stringify(apps));
  const chrome = apps.find(a => a.pid === 204);
  assert.equal(chrome.bundleId, 'com.google.Chrome');
  assert.equal(chrome.helper, true);
  const fbHelper = apps.find(a => a.pid === 203);
  assert.equal(fbHelper.bundleId, 'com.freebuff.app');
  assert.equal(fbHelper.name, 'Freebuff');
  assert.deepEqual(parseLsappinfoList(''), []);
  assert.deepEqual(parseLsappinfoList(null), []);
  assert.equal(parentAppFor('com.freebuff.app.helper', 'Freebuff Helper').bundleId, 'com.freebuff.app');
});
