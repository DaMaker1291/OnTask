'use strict';
/* Round 34: real Mac faults fixed — adaptive local read wait, one memory gate, Local Network plist text. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const LocalReader = require('../../src/core/local-reader');
const AiMarker = require('../../src/main/ai-marker');
const pack = require('../../scripts/pack');

const ROOT = path.resolve(__dirname, '..', '..');
const CFG = { localRead: true, localModel: 'qwen3.5-2b-q4', localContext: 2048 };
const PROBE = { ollama: true, llama: false, models: [{ name: 'qwen3.5:2b' }], checkedAt: 1 };
const GB = 1024 * 1048576;

/* A fake fetch that streams Ollama /api/chat NDJSON chunks with real delays. */
function streamingFetch(opts) {
  const o = opts || {};
  const calls = [];
  let chatCount = 0;
  const fetchImpl = async function (url, init) {
    const body = init && init.body ? JSON.parse(String(init.body)) : null;
    calls.push({ url: String(url), body: body });
    if (String(url).endsWith('/api/tags')) {
      return { ok: true, status: 200, json: async function () { return { models: o.models || [{ name: 'qwen3.5:2b' }] }; } };
    }
    if (String(url).endsWith('/api/generate')) {
      return { ok: true, status: 200, json: async function () { return { done: true }; } };
    }
    if (String(url).endsWith('/api/chat')) {
      chatCount++;
      if (o.hang) return new Promise(function () {});
      const pieces = o.pieces || [];
      const intervalMs = o.intervalMs == null ? 10 : o.intervalMs;
      const firstDelayMs = o.firstDelayMs || 0;
      let index = 0;
      const encoder = typeof TextEncoder === 'function' ? new TextEncoder() : null;
      const encode = function (s) { return encoder ? encoder.encode(s) : Buffer.from(s, 'utf8'); };
      const reader = {
        read: function () {
          const wait = index === 0 ? firstDelayMs : intervalMs;
          return new Promise(function (resolve) {
            setTimeout(function () {
              if (o.streamForever) {
                resolve({ value: encode('{"message":{"content":"x"},"done":false}\n'), done: false });
                return;
              }
              if (index < pieces.length) {
                const p = pieces[index++];
                resolve({ value: encode('{"message":{"content":' + JSON.stringify(p) + '},"done":false}\n'), done: false });
              } else {
                resolve({ value: encode('{"done":true}\n'), done: true });
              }
            }, wait);
          });
        }
      };
      return { ok: true, status: 200, body: { getReader: function () { return reader; } } };
    }
    return { ok: false, status: 404, json: async function () { return {}; } };
  };
  return { fetchImpl: fetchImpl, calls: calls, chatCalls: function () { return chatCount; } };
}

function holdEventLoop(ms) {
  return setTimeout(function () {}, ms);
}

test('Round 34 fault 1: local read streams tokens, resets the idle wait on progress, and keeps a real upper bound', async () => {
  LocalReader._resetForTests();
  assert.ok(LocalReader.READ_MAX_MS <= 30 * 60 * 1000, 'there is a real upper bound');
  assert.ok(LocalReader.READ_MAX_MS > 120000, 'the upper bound is not the old fixed 120 s cap');
  assert.ok(LocalReader.READ_IDLE_TIMEOUT_MS >= 120000, 'a slow model load can still deliver its first token');

  const reply = '{"text":"P = I² X R","confidence":95,"explanation":"Clear handwritten formula."}';
  const pieces = reply.match(/.{1,8}/g);
  // Idle timeout 70 ms, but a token arrives every 15 ms for longer than 70 ms total.
  const fake = streamingFetch({ pieces: pieces, intervalMs: 15, firstDelayMs: 30 });
  const progress = [];
  const keep = holdEventLoop(1200);
  let res;
  try {
    res = await LocalReader.read({
      image: 'data:image/png;base64,AAAA', subject: 'Physics', title: 'Power', prompt: 'Write the power formula.'
    }, {
      settingsAi: CFG, probe: PROBE, freeBytes: 4 * GB, fetchImpl: fake.fetchImpl,
      idleTimeoutMs: 70, maxReadMs: 4000, progressEveryMs: 10,
      onProgress: function (p) { progress.push(p); }
    });
  } finally {
    clearTimeout(keep);
  }
  assert.equal(res.ok, true, 'streamed read succeeded: ' + (res.reason || ''));
  assert.equal(res.text, 'P = I² X R');
  assert.equal(res.confidence, 95);
  const chat = fake.calls.find(function (c) { return c.url.endsWith('/api/chat'); });
  assert.ok(chat, 'called Ollama chat');
  assert.equal(chat.body.stream, true, 'read streams tokens so the wait adapts to the machine');
  assert.ok(progress.some(function (p) { return p.phase === 'waiting'; }), 'heartbeat progress was sent while the model loaded');
  assert.ok(progress.some(function (p) { return p.phase === 'streaming' && p.chars > 0; }), 'streamed tokens report progress');
  const last = progress.filter(function (p) { return p.phase === 'streaming'; }).pop();
  assert.ok(last.elapsedMs > 70, 'read waited longer than the idle timeout because keys kept making progress');
  assert.equal(progress.filter(function (p) { return p.phase === 'streaming'; }).length >= 5, true, 'multiple token updates arrived');

  // No progress at all: the idle timer stops the wait and falls back plainly to Tesseract.
  LocalReader._resetForTests();
  const hang = streamingFetch({ hang: true });
  const hangKeep = holdEventLoop(1200);
  let slow;
  try {
    slow = await LocalReader.read({ image: 'data:image/png;base64,AAAA' }, {
      settingsAi: CFG, probe: PROBE, freeBytes: 4 * GB, fetchImpl: hang.fetchImpl, idleTimeoutMs: 40, maxReadMs: 4000
    });
  } finally {
    clearTimeout(hangKeep);
  }
  assert.equal(slow.ok, false);
  assert.equal(slow.skipped, 'timeout');
  assert.equal(slow.slowModel, true);
  assert.equal(slow.roughRead, true);
  assert.match(slow.reason, /small model was slow/i);
  assert.match(slow.reason, /Tesseract/i);
  assert.match(slow.fallbackNote, /small model was slow/i);

  // Tokens keep coming forever: the upper bound still stops the read, so it cannot hang forever.
  LocalReader._resetForTests();
  const forever = streamingFetch({ streamForever: true, intervalMs: 10 });
  const keep2 = holdEventLoop(1200);
  let capped;
  try {
    capped = await LocalReader.read({ image: 'data:image/png;base64,AAAA' }, {
      settingsAi: CFG, probe: PROBE, freeBytes: 4 * GB, fetchImpl: forever.fetchImpl, idleTimeoutMs: 200, maxReadMs: 80
    });
  } finally {
    clearTimeout(keep2);
  }
  assert.equal(capped.ok, false);
  assert.equal(capped.skipped, 'timeout');
  assert.equal(capped.slowModel, true);
  assert.equal(capped.slowKind, 'max');
  assert.match(capped.reason, /slow/i);
  assert.match(capped.reason, /Tesseract/i);

  // The plain on-screen note says the small model was slow and the answer was read roughly.
  const note = LocalReader.fallbackNoteFor(slow);
  assert.match(note, /small model was slow/i);
  assert.match(note, /roughly/i);
  assert.match(note, /Tesseract/i);
  assert.match(note, /Check the recognised text/i);
  const actions = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-actions.js'), 'utf8');
  assert.match(actions, /Still reading handwriting/, 'UI has a clear still reading state');
  assert.match(actions, /data-wb-ocr-still/, 'UI marks the still reading state');
  assert.match(actions, /data-wb-ocr-slow/, 'UI shows the plain slow-model fallback note');
  assert.match(actions, /onWhiteboardReadProgress/, 'UI listens for real read progress');
  const preload = fs.readFileSync(path.join(ROOT, 'src', 'preload', 'preload.js'), 'utf8');
  assert.match(preload, /ontask:whiteboard-read-progress/, 'preload forwards read progress');
  const main = fs.readFileSync(path.join(ROOT, 'src', 'main', 'main.js'), 'utf8');
  assert.match(main, /onProgress: sendReadProgress/, 'main sends read progress to the window');
  assert.match(main, /LocalReader\.fallbackNoteFor\(localFail\)/, 'main uses the plain slow fallback note');
});

function vmStatForMb(mb) {
  const pages = Math.round((mb * 1048576) / 16384);
  return [
    'Mach Virtual Memory Statistics: (page size of 16384 bytes)',
    'Pages free:                                1000.',
    'Pages active:                            120000.',
    'Pages inactive:                           ' + Math.max(0, pages - 1000) + '.',
    'Pages speculative:                             0.',
    'Pages throttled:                              0.',
    'Pages wired down:                         30000.',
    'Pages purgeable:                               0.'
  ].join('\n');
}

test('Round 34 fault 2: one memory gate everywhere uses reusable vm_stat memory and needs 3200 MB for qwen3.5:2b', async () => {
  LocalReader._resetForTests();
  const cfg = LocalReader.normalizeConfig(CFG);
  assert.equal(LocalReader.requiredFreeMbFor(cfg), 3200, 'qwen3.5:2b gate requires 3200 MB free to load');
  assert.equal(LocalReader.MODELS.find(function (m) { return m.id === 'qwen3.5-2b-q4'; }).requiredFreeMb, 3200);

  // The real Mac fault: 1207 MB said ready on the badge while 1199 MB said low memory in the Check.
  for (const mb of [1207, 1199]) {
    const st = LocalReader.status(CFG, { platform: 'darwin', freemem: 189 * 1048576, vmStat: vmStatForMb(mb), totalBytes: 8 * GB, probe: PROBE });
    assert.equal(st.freeMb, mb, 'free memory uses the same vm_stat reusable measure');
    assert.equal(st.requiredFreeMb, 3200);
    assert.equal(st.memoryOk, false, mb + ' MB is below the 3200 MB needed to load the model');
    assert.equal(st.available, false, mb + ' MB badge is not ready');
    assert.equal(st.state, 'low-memory');
    assert.match(st.badge, new RegExp(mb + ' MB free, needs 3200 MB'));
    assert.match(st.reason, new RegExp('Low memory: ' + mb + ' MB free'));
    assert.match(st.reason, /needs 3200 MB free to load/i);
    assert.match(st.reason, new RegExp('Free up about ' + (3200 - mb) + ' MB'));
  }

  // Check button uses the exact same gate and reason as the badge.
  const ictx = { platform: 'darwin', vmStat: vmStatForMb(1207), totalBytes: 8 * GB };
  const badge = LocalReader.status(CFG, Object.assign({ probe: PROBE }, ictx));
  const fake = streamingFetch({ pieces: ['{"text":"P = I² X R","confidence":95}'] });
  const check = await LocalReader.testConnection(CFG, Object.assign({ fetchImpl: fake.fetchImpl }, ictx));
  assert.equal(check.ok, false);
  assert.equal(check.available, false);
  assert.equal(check.state, 'low-memory');
  assert.equal(check.reason, badge.reason, 'Check and badge use the same reason string');
  assert.equal(check.badge, badge.badge, 'Check and badge use the same badge text');

  // Reading and marking refuse at 1207 MB before any model call, with the same plain words.
  const callsBefore = fake.calls.length;
  const rd = await LocalReader.read({ image: 'data:image/png;base64,AAAA' }, Object.assign({
    settingsAi: CFG, probe: PROBE, fetchImpl: fake.fetchImpl
  }, ictx));
  assert.equal(rd.ok, false);
  assert.equal(rd.skipped, 'low-memory');
  assert.match(rd.reason, /1207 MB free/);
  assert.match(rd.reason, /needs 3200 MB free to load/i);
  assert.match(rd.reason, /Free up about 1993 MB/i);
  const mk = await LocalReader.mark({
    subject: 'Physics', questionType: 'typed', markingMode: 'full', prompt: 'Power formula', marks: 1,
    expected: 'P = I^2 R', answer: 'P = I^2 X R'
  }, Object.assign({ settingsAi: CFG, probe: PROBE, fetchImpl: fake.fetchImpl }, ictx));
  assert.equal(mk.ok, false);
  assert.equal(mk.skipped, 'low-memory');
  assert.match(mk.reason, /1207 MB free/);
  assert.match(mk.reason, /needs 3200 MB free to load/i);
  assert.equal(fake.chatCalls(), 0, 'no model call starts while the shared gate says low memory');
  assert.equal(fake.calls.length, callsBefore, 'low memory stops before any network request');

  // Same vm_stat measure with enough reusable memory says ready everywhere.
  const okCtx = { platform: 'darwin', vmStat: vmStatForMb(3400), totalBytes: 8 * GB };
  const ready = LocalReader.status(CFG, Object.assign({ probe: PROBE }, okCtx));
  assert.equal(ready.freeMb, 3400);
  assert.equal(ready.memoryOk, true);
  assert.equal(ready.available, true);
  assert.equal(ready.state, 'ready');
  const goodRead = await LocalReader.read({ image: 'data:image/png;base64,AAAA' }, Object.assign({
    settingsAi: CFG, probe: PROBE, fetchImpl: streamingFetch({ pieces: ['{"text":"P = I² X R","confidence":95}'] }).fetchImpl,
    idleTimeoutMs: 500, maxReadMs: 5000
  }, okCtx));
  assert.equal(goodRead.ok, true, 'read runs when reusable memory is enough: ' + (goodRead.reason || ''));
  assert.equal(AiMarker.status(CFG, {}).localReader.requiredFreeMb, 3200, 'AI status exposes the same required MB');
});

test('Round 34 fault 3: macOS bundle Info.plist includes NSLocalNetworkUsageDescription for the Wi-Fi whiteboard', () => {
  const info = pack.MAC_EXTEND_INFO;
  assert.ok(info && typeof info === 'object', 'macOS extendInfo config is exported');
  assert.equal(typeof info.NSLocalNetworkUsageDescription, 'string');
  assert.ok(info.NSLocalNetworkUsageDescription.length > 20, 'permission text is present');
  assert.match(info.NSLocalNetworkUsageDescription, /whiteboard/i);
  assert.match(info.NSLocalNetworkUsageDescription, /Wi-Fi/i);
  assert.match(info.NSLocalNetworkUsageDescription, /local network/i);
  assert.equal(info.CFBundleDisplayName, 'OnTask');
  const src = fs.readFileSync(path.join(ROOT, 'scripts', 'pack.js'), 'utf8');
  assert.match(src, /extendInfo:\s*MAC_EXTEND_INFO/, 'electron packager uses the extendInfo with the Local Network text');
});
