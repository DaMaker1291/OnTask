'use strict';
/*
 * Tests for the Windows adapter. They run on any system because the PowerShell probe
 * is replaced with a fake runner that returns the same JSON the real script prints.
 */
const test = require('node:test');
const assert = require('node:assert');
const Engine = require('../../src/core/engine');
const {
  WindowsAdapter, WIN_EXE_TABLE, WIN_OPEN_TARGETS, PROTECTED_WIN_BUNDLE,
  mapExeToApp, normalizeExe, isSystemExe, parseProbeJson, parseProbeList, probeToApp
} = require('../../src/main/win-adapter');

test('normalizeExe drops .exe and ignores case', () => {
  assert.strictEqual(normalizeExe('Chrome.EXE'), 'chrome');
  assert.strictEqual(normalizeExe('  msedge '), 'msedge');
  assert.strictEqual(normalizeExe(''), '');
});

test('mapExeToApp maps known Windows apps to catalog bundle ids', () => {
  assert.deepStrictEqual(mapExeToApp('chrome'), { bundleId: 'com.google.Chrome', name: 'Google Chrome', exe: 'chrome' });
  assert.deepStrictEqual(mapExeToApp('WINWORD.EXE'), { bundleId: 'com.microsoft.Word', name: 'Microsoft Word', exe: 'winword' });
  assert.deepStrictEqual(mapExeToApp('Discord'), { bundleId: 'com.hnc.Discord', name: 'Discord', exe: 'discord' });
  assert.deepStrictEqual(mapExeToApp('Freebuff'), { bundleId: 'com.freebuff.app', name: 'Freebuff', exe: 'freebuff' });
});

test('every mapped bundle id exists in the app catalog', () => {
  const ids = new Set((Engine.CATALOG || []).map((a) => a.bundleId));
  Object.keys(WIN_EXE_TABLE).forEach((exe) => {
    const hit = WIN_EXE_TABLE[exe];
    if (isSystemExe(exe) || hit.bundleId === 'com.ontask.app') return;
    assert.ok(ids.has(hit.bundleId), exe + ' maps to unknown bundle id ' + hit.bundleId);
  });
});

test('system Windows processes are protected and never closed', () => {
  const protectedIds = new Set((Engine.helpers && Engine.helpers.PROTECTED_BUNDLE_IDS) || []);
  ['explorer', 'ShellExperienceHost', 'StartMenuExperienceHost', 'SearchHost', 'LockApp', 'TextInputHost', 'ApplicationFrameHost', 'SystemSettings', 'Taskmgr'].forEach((exe) => {
    assert.ok(isSystemExe(exe), exe + ' should be a system exe');
    const app = mapExeToApp(exe);
    assert.ok(protectedIds.has(app.bundleId), app.name + ' should carry a protected bundle id');
    assert.strictEqual(app.bundleId, PROTECTED_WIN_BUNDLE);
    assert.ok(app.name.length > 0);
  });
});

test('unknown apps get a stable Windows bundle id and a clean name', () => {
  assert.deepStrictEqual(mapExeToApp('SomeGame'), { bundleId: 'com.ontask.win.somegame', name: 'SomeGame', exe: 'somegame' });
  assert.strictEqual(mapExeToApp('').name, 'Another app');
});

test('probe JSON parsing accepts one object, an array and junk', () => {
  assert.deepStrictEqual(parseProbeJson('{"pid":12,"exe":"chrome","title":"x"}'), { pid: 12, exe: 'chrome', title: 'x' });
  assert.deepStrictEqual(parseProbeJson('[{"pid":1,"exe":"a","title":""}]'), [{ pid: 1, exe: 'a', title: '' }]);
  assert.strictEqual(parseProbeJson('not json'), null);
  assert.strictEqual(parseProbeList('{"pid":5,"exe":"chrome","title":""}').length, 1);
  assert.deepStrictEqual(parseProbeList('[]'), []);
  assert.deepStrictEqual(parseProbeList(''), []);
});

test('probeToApp marks OnTask itself as self and keeps the pid', () => {
  const me = probeToApp({ pid: 4242, exe: 'OnTask', title: 'OnTask' }, 4242);
  assert.strictEqual(me.self, true);
  assert.strictEqual(me.bundleId, 'com.ontask.app');
  const chrome = probeToApp({ pid: 100, exe: 'chrome', title: 'New Tab' }, 4242);
  assert.strictEqual(chrome.self, false);
  assert.strictEqual(chrome.pid, 100);
  assert.strictEqual(chrome.name, 'Google Chrome');
  assert.strictEqual(probeToApp(null, 1), null);
});

test('getFrontmostApp reads the probe output', async () => {
  const calls = [];
  const fakeRun = async (file, args) => {
    calls.push({ file, args });
    return '{"pid":777,"exe":"Discord","title":"Discord"}';
  };
  const a = new WindowsAdapter({ selfPid: 1, run: fakeRun });
  const front = await a.getFrontmostApp();
  assert.strictEqual(front.name, 'Discord');
  assert.strictEqual(front.bundleId, 'com.hnc.Discord');
  assert.strictEqual(front.pid, 777);
  assert.strictEqual(calls[0].args.some((x) => x.endsWith('win-probe.ps1')), true);
  assert.strictEqual(calls[0].args.includes('front'), true);
});

test('getFrontmostApp returns null when the probe fails so the student is not punished', async () => {
  const a = new WindowsAdapter({ selfPid: 1, run: async () => { throw new Error('no powershell'); } });
  assert.strictEqual(await a.getFrontmostApp(), null);
});

test('listRunningApps returns windowed processes only, once per pid', async () => {
  const fakeRun = async () => JSON.stringify([
    { pid: 10, exe: 'explorer', title: 'Desktop' },
    { pid: 11, exe: 'chrome', title: 'Tab' },
    { pid: 11, exe: 'chrome', title: 'Tab 2' },
    { pid: 99, exe: 'OnTask', title: 'OnTask' }
  ]);
  const a = new WindowsAdapter({ selfPid: 99, run: fakeRun });
  const apps = await a.listRunningApps();
  assert.strictEqual(apps.length, 3);
  assert.strictEqual(apps.find((x) => x.pid === 99).self, true);
  assert.strictEqual(apps.find((x) => x.pid === 10).name, 'Windows Explorer');
});

test('terminateApp refuses itself, low pids and OnTask, and closes another app', () => {
  const killed = [];
  const realKill = process.kill;
  process.kill = (pid) => { killed.push(pid); return true; };
  try {
    const a = new WindowsAdapter({ selfPid: 500, run: async () => '[]' });
    assert.strictEqual(a.terminateApp(500, '', 'x'), false);
    assert.strictEqual(a.terminateApp(4, '', 'x'), false);
    assert.strictEqual(a.terminateApp(700, 'com.ontask.app', 'OnTask'), false);
    assert.strictEqual(a.terminateApp(701, 'com.hnc.Discord', 'Discord'), true);
    assert.deepStrictEqual(killed, [701]);
  } finally { process.kill = realKill; }
});

test('openApp starts the study apps that exist on Windows and refuses the rest', async () => {
  const cmds = [];
  const a = new WindowsAdapter({ run: async (file, args) => { cmds.push(args[args.length - 1]); return ''; } });
  for (const id of Object.keys(WIN_OPEN_TARGETS)) {
    const res = await a.openApp(id);
    assert.strictEqual(res.ok, true, id);
  }
  assert.ok(cmds.some((c) => c.includes("'calc'")));
  assert.ok(cmds.some((c) => c.includes("'winword'")));
  const no = await a.openApp('com.apple.Dictionary');
  assert.strictEqual(no.ok, false);
  assert.ok(no.error.length > 0);
});
