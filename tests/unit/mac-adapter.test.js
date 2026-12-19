'use strict';
/*
 * Round 13: macOS lsappinfo key=value parsing and front-app classification.
 * Real macOS output is `"LSDisplayName"="Preview"` / `"CFBundleIdentifier"="com.apple.Preview"`,
 * not a bare value. Allowed study apps and protected system apps must never be closed.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { OnTaskService } = require('../../src/main/service');
const { TestAdapter, parseLsappinfo, parseLsName, parseLsBundleId, parsePidFromLsappinfo, parseLsappinfoList, parentAppFor } = require('../../src/main/mac-adapter');
const { buildSeed } = require('../../src/core/seed');

function tmpDir() { return fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-mac-adapter-')); }
function makeService() {
  const svc = new OnTaskService({
    dataDir: tmpDir(), adapter: new TestAdapter(), testMode: true, platform: 'darwin', seedState: buildSeed(Date.now()),
    callbacks: { onState: () => {}, onTick: () => {}, onLockMode: () => {}, onEnsureFront: () => {}, onSetHidden: () => {}, onGuard: () => {} }
  });
  return svc;
}
async function settle(svc) { await svc._tickQueue; }
async function startFocus(svc) {
  svc.startSession({ assignmentId: 'task_eng', plannedMin: 25 });
  svc._stopTimer();
  await settle(svc);
}
async function startLesson(svc) {
  svc.startLesson({ topic: 'GCSE chemistry moles', level: 'GCSE' });
  svc._stopTimer();
  await settle(svc);
}

test('lsappinfo -only name output parses LSDisplayName, CFBundleName and key=value quotes', function () {
  const preview = parseLsappinfo('"LSDisplayName"="Preview"', 'Preview');
  assert.equal(preview.name, 'Preview', 'LSDisplayName is the app name');
  assert.equal(parseLsName('"LSDisplayName"="loginwindow"'), 'loginwindow', 'loginwindow is not kept with quotes or key');
  assert.equal(parseLsName('"CFBundleName"="TextEdit"'), 'TextEdit', 'CFBundleName fallback');
  assert.equal(parseLsName('"name"="Notes"'), 'Notes', 'legacy name key still works');
  assert.equal(parseLsName('Preview'), '', 'a bare value is not accepted as a key=value pair');
  assert.equal(parseLsBundleId('"CFBundleIdentifier"="com.apple.Preview"'), 'com.apple.Preview', 'CFBundleIdentifier is the bundle id');
  assert.equal(parseLsBundleId('"bundleID"="com.apple.Notes"'), 'com.apple.Notes', 'legacy bundleID still works');
  assert.equal(parsePidFromLsappinfo('"pid"=4321'), 4321);
});

test('lsappinfo -all output parses name, bundle id and pid together', function () {
  const info = parseLsappinfo([
    'ASN:0x0-0x4c040:',
    '    "LSDisplayName"="Preview"',
    '    "CFBundleName"="Preview"',
    '    "CFBundleIdentifier"="com.apple.Preview"',
    '    "pid"=4321'
  ].join('\n'), 'ASN:0x0-0x4c040:');
  assert.equal(info.name, 'Preview');
  assert.equal(info.bundleId, 'com.apple.Preview');
  assert.equal(info.pid, 4321);
  const login = parseLsappinfo('"LSDisplayName"="loginwindow"', 'loginwindow');
  assert.equal(login.name, 'loginwindow');
  assert.equal(login.bundleId, '');
});

test('allowed study apps in focus stay open and are never treated as unknown apps to close', async function () {
  const svc = makeService();
  await startFocus(svc);
  for (const app of [
    { name: 'Notes', bundleId: 'com.apple.Notes', pid: 8101 },
    { name: 'Preview', bundleId: 'com.apple.Preview', pid: 8102 },
    { name: 'TextEdit', bundleId: 'com.apple.TextEdit', pid: 8103 },
    { name: 'Calculator', bundleId: 'com.apple.calculator', pid: 8104 },
    { name: 'Dictionary', bundleId: 'com.apple.Dictionary', pid: 8105 }
  ]) {
    const snap = await svc.testSetFront(app);
    assert.equal(snap.flags.warning, null, app.name + ' is an allowed study app in focus');
    const log = await svc.testAdapterLog();
    assert.ok(!log.some(x => x.action === 'terminate' && x.pid === app.pid), app.name + ' must not be closed');
  }
});

test('protected system apps are never closed in focus or lesson lock, including loginwindow and Finder', async function () {
  const svc = makeService();
  await startFocus(svc);
  for (const app of [
    { name: 'loginwindow', bundleId: 'com.apple.loginwindow', pid: 8201 },
    { name: 'Finder', bundleId: 'com.apple.finder', pid: 8202 },
    { name: 'Dock', bundleId: 'com.apple.dock', pid: 8203 }
  ]) {
    const snap = await svc.testSetFront(app);
    assert.equal(snap.flags.warning.kind, 'protected', app.name + ' is protected in focus');
    let log = await svc.testAdapterLog();
    assert.ok(!log.some(x => x.action === 'terminate' && x.pid === app.pid), app.name + ' must not be closed in focus');
  }
  const lessonSvc = makeService();
  await startLesson(lessonSvc);
  for (const app of [
    { name: 'loginwindow', bundleId: 'com.apple.loginwindow', pid: 8211 },
    { name: 'Finder', bundleId: 'com.apple.finder', pid: 8212 }
  ]) {
    await lessonSvc.testSetFront({ self: true });
    const snap = await lessonSvc.testSetFront(app);
    assert.equal(snap.flags.warning.kind, 'protected', app.name + ' is protected in lesson');
    assert.match(snap.flags.warning.message, new RegExp(app.name + ' is a system app'));
    const log = await lessonSvc.testAdapterLog();
    assert.ok(!log.some(x => x.action === 'terminate' && x.pid === app.pid), app.name + ' must not be closed in lesson');
  }
});

test('parseLsappinfoList handles CFBundleIdentifier and foreground-only filtering', function () {
  const sample = [
    '    1) "Notes" ASN:0x0-0x1:',
    '        type="Foreground"',
    '        pid = 9001',
    '        CFBundleIdentifier="com.apple.Notes"',
    '    2) "Dock" ASN:0x0-0x2:',
    '        type="UIElement"',
    '        pid = 9002',
    '        bundleID="com.apple.dock"'
  ].join('\n');
  const apps = parseLsappinfoList(sample);
  assert.equal(apps.length, 1);
  assert.equal(apps[0].name, 'Notes');
  assert.equal(apps[0].bundleId, 'com.apple.Notes');
  assert.equal(parentAppFor('com.apple.Preview', 'Preview').name, 'Preview');
});
