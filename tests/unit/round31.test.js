'use strict';
/* Round 31: Settings card badge must use the same memory measure and reason as the Check button. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const LocalReader = require('../../src/core/local-reader');
const AiMarker = require('../../src/main/ai-marker');
const { OnTaskService } = require('../../src/main/service');
const { TestAdapter } = require('../../src/main/mac-adapter');

const CFG = { localRead: true, localModel: 'qwen3.5-2b-q4', localContext: 2048 };
const PROBE = { ollama: true, llama: false, models: [{ name: 'qwen3.5:2b' }], checkedAt: 1 };
const GB = 1024 * 1048576;

test('Round 31: status uses vm_stat reusable memory when os.freemem is small', () => {
  LocalReader._resetForTests();
  // On an 8 GB Mac, os.freemem() can report 189 MB while vm_stat has plenty of reusable pages.
  const vmStat = [
    'Mach Virtual Memory Statistics: (page size of 16384 bytes)',
    'Pages free:                                1000.',
    'Pages active:                            120000.',
    'Pages inactive:                          150000.',
    'Pages speculative:                        50000.',
    'Pages throttled:                              0.',
    'Pages wired down:                         30000.',
    'Pages purgeable:                          10000.'
  ].join('\n');
  // Reusable pages: free + inactive + speculative + purgeable = 211000 pages.
  const reusableBytes = (1000 + 150000 + 50000 + 10000) * 16384;
  const reusableMb = Math.round(reusableBytes / 1048576);
  assert.equal(reusableMb, 3297);
  assert.ok(reusableMb >= 3200, 'enough reusable memory for qwen3.5:2b to load');
  assert.ok(189 < 3200, 'the old os.freemem number would look too low');

  const st = LocalReader.status(CFG, {
    platform: 'darwin', freemem: 189 * 1048576, vmStat: vmStat,
    totalBytes: 8 * GB, probe: PROBE
  });
  assert.equal(st.available, true, 'large reusable memory makes the local reader available');
  assert.equal(st.memoryOk, true);
  assert.equal(st.freeMb, reusableMb, 'freeMb is the vm_stat reusable measure, not 189 MB');
  assert.notEqual(st.freeMb, 189);
  assert.equal(st.state, 'ready');
  assert.match(st.badge, /Local AI on · Qwen3\.5 2B Q4/);
});

test('Round 31: aiMarker.status does not pass os.freemem as freeBytes', () => {
  LocalReader._resetForTests();
  const realStatus = LocalReader.status;
  let seenOpts = null;
  LocalReader.status = function (settingsAi, opts) {
    seenOpts = opts;
    return realStatus.call(LocalReader, settingsAi, opts);
  };
  try {
    const out = AiMarker.status(CFG);
    assert.ok(out.localReader, 'aiMarker.status returns the local reader status');
    assert.ok(seenOpts === undefined || seenOpts.freeBytes === undefined, 'freeBytes must not be overridden with os.freemem()');
  } finally {
    LocalReader.status = realStatus;
    LocalReader._resetForTests();
  }
});

test('Round 32: test memory hook wins over the macOS vm_stat path, and the vm_stat path still uses its own measure', () => {
  LocalReader._resetForTests();
  const vmStat = [
    'Mach Virtual Memory Statistics: (page size of 16384 bytes)',
    'Pages free:                                1000.',
    'Pages active:                            120000.',
    'Pages inactive:                           60000.',
    'Pages speculative:                        20000.',
    'Pages throttled:                              0.',
    'Pages wired down:                         30000.',
    'Pages purgeable:                           5000.'
  ].join('\n');
  // Real vm_stat path (no test hook): uses the reusable measure, not 189 MB.
  // 1344 MB reusable is still below the 3200 MB qwen3.5:2b needs to load, so the gate is low memory.
  const real = LocalReader.status(CFG, { platform: 'darwin', freemem: 189 * 1048576, vmStat: vmStat, totalBytes: 8 * GB, probe: PROBE });
  assert.equal(real.freeMb, 1344);
  assert.equal(real.memoryOk, false);
  assert.equal(real.available, false);
  assert.equal(real.state, 'low-memory');
  assert.match(real.reason, /needs 3200 MB free to load/i);
  // With enough reusable pages the same vm_stat measure says ready.
  const bigVmStat = vmStat.replace('Pages inactive:                           60000.', 'Pages inactive:                          220000.');
  const ready = LocalReader.status(CFG, { platform: 'darwin', freemem: 189 * 1048576, vmStat: bigVmStat, totalBytes: 8 * GB, probe: PROBE });
  assert.equal(ready.memoryOk, true);
  assert.equal(ready.available, true);
  assert.equal(ready.state, 'ready');
  // Test hook set: the supplied fixture wins even when darwin vm_stat is present.
  LocalReader._setMemoryForTests(function () { return 200 * 1048576; });
  try {
    const hooked = LocalReader.status(CFG, { platform: 'darwin', vmStat: vmStat, totalBytes: 8 * GB, probe: PROBE });
    assert.equal(hooked.freeMb, 200, 'test fixture wins over vm_stat');
    assert.equal(hooked.memoryOk, false);
    assert.equal(hooked.state, 'low-memory');
  } finally {
    LocalReader._setMemoryForTests(null);
  }
});

async function badgeAndCheck(settingsAi, memoryBytes, ollamaOn, models) {
  LocalReader._resetForTests();
  LocalReader._setMemoryForTests(function () { return memoryBytes; });
  const realFetch = global.fetch;
  global.fetch = async function (url) {
    if (String(url).endsWith('/api/tags')) {
      if (!ollamaOn) return { ok: false, status: 404, json: async function () { return {}; } };
      return { ok: true, status: 200, json: async function () { return { models: (models || []).map(function (n) { return { name: n }; }) }; } };
    }
    return { ok: false, status: 404, json: async function () { return {}; } };
  };
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r31-'));
  const svc = new OnTaskService({ dataDir: dir, adapter: new TestAdapter(), testMode: true, platform: 'darwin', callbacks: {} });
  try {
    svc.engine.state.settings.ai = Object.assign({}, svc.engine.state.settings.ai, settingsAi);
    // A saved setting probes once and broadcasts, so the badge and Check see the same probe.
    await LocalReader.probe({ settingsAi: svc.engine.state.settings.ai });
    const badge = svc.getSnapshot().aiStatus.localReader;
    const check = await svc.testLocalReaderConfig({});
    return { badge: badge, check: check };
  } finally {
    global.fetch = realFetch;
    try { svc._stopTimer(); } catch (e) {}
    LocalReader._setMemoryForTests(null);
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test('Round 31: Settings badge status and Check result agree for ready, low memory, model missing and localRead off', async () => {
  // Ready: Ollama is on, model is installed and reusable memory is enough.
  const ready = await badgeAndCheck(CFG, 4 * GB, true, ['qwen3.5:2b']);
  assert.equal(ready.badge.available, true, 'badge says ready');
  assert.equal(ready.badge.state, 'ready');
  assert.match(ready.badge.badge, /Local AI on · Qwen3\.5 2B Q4/);
  assert.equal(ready.check.ok, true, 'Check button says ready');
  assert.equal(ready.check.available, true);
  assert.equal(ready.check.reason, ready.badge.reason, 'badge and Check use the same reason string');
  assert.equal(ready.check.badge, ready.badge.badge, 'badge and Check use the same badge text');

  // Low memory: 200 MB free, needs 3200 MB free to load qwen3.5:2b.
  const low = await badgeAndCheck(CFG, 200 * 1048576, true, ['qwen3.5:2b']);
  assert.equal(low.badge.available, false, 'badge says not available');
  assert.equal(low.badge.state, 'low-memory');
  assert.match(low.badge.badge, /low memory: 200 MB free, needs 3200 MB/i);
  assert.equal(low.check.ok, false, 'Check button says not available');
  assert.equal(low.check.available, false);
  assert.equal(low.check.reason, low.badge.reason, 'low memory reason matches exactly');
  assert.match(low.check.reason, /Low memory: 200 MB free/i);
  assert.match(low.check.reason, /needs 3200 MB free to load/i);
  assert.match(low.check.reason, /Free up about 3000 MB/i);
  assert.equal(low.check.badge, low.badge.badge);

  // Model missing: Ollama is on but qwen3.5:2b is not installed.
  const missing = await badgeAndCheck(CFG, 4 * GB, true, []);
  assert.equal(missing.badge.available, false);
  assert.equal(missing.badge.state, 'model-missing');
  assert.match(missing.badge.badge, /model missing: qwen3\.5:2b/i);
  assert.ok(missing.check.ok === false);
  assert.equal(missing.check.available, false);
  assert.equal(missing.check.reason, missing.badge.reason, 'model missing reason matches exactly');
  assert.match(missing.check.reason, /not installed in Ollama/i);
  assert.match(missing.check.reason, /ollama pull qwen3\.5:2b/i);
  assert.equal(missing.check.badge, missing.badge.badge);

  // Ollama off: no local server found.
  const offServer = await badgeAndCheck(CFG, 4 * GB, false, []);
  assert.equal(offServer.badge.available, false);
  assert.equal(offServer.badge.state, 'ollama-off');
  assert.match(offServer.badge.badge, /Local AI on · Ollama off/i);
  assert.equal(offServer.check.ok, false);
  assert.equal(offServer.check.available, false);
  assert.equal(offServer.check.reason, offServer.badge.reason, 'Ollama off reason matches exactly');
  assert.match(offServer.check.reason, /Ollama and llama\.cpp were not found/i);
  assert.equal(offServer.check.badge, offServer.badge.badge);

  // localRead off.
  const off = await badgeAndCheck({ localRead: false, localModel: 'qwen3.5-2b-q4' }, 4 * GB, true, ['qwen3.5:2b']);
  assert.equal(off.badge.available, false);
  assert.equal(off.badge.state, 'off');
  assert.match(off.badge.badge, /Off · existing reader/i);
  assert.equal(off.check.ok, false);
  assert.equal(off.check.available, false);
  assert.equal(off.check.reason, off.badge.reason, 'off reason matches exactly');
  assert.match(off.check.reason, /is off/i);
  assert.equal(off.check.badge, off.badge.badge);
});
