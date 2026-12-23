'use strict';
/* Round 36: Groq cloud AI marking first, honest fallback, key secrecy, Settings. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const Groq = require('../../src/core/groq-marker');
const LocalReader = require('../../src/core/local-reader');
const Lesson = require('../../src/core/lesson');
const Engine = require('../../src/core/engine');
const Bank = require('../../src/core/lesson-bank');
const { OnTaskService } = require('../../src/main/service');
const { TestAdapter } = require('../../src/main/mac-adapter');

const ROOT = path.resolve(__dirname, '..', '..');
const KEY = 'gsk_test_secret_key_1234567890abcdef';
const GROQ_CFG = { groqAi: true, groqApiKey: KEY };
const POWER_LESSON = 'physics-course-elec-power-i2r';

function groqReply(content, status) {
  return {
    ok: (status || 200) >= 200 && (status || 200) < 300,
    status: status || 200,
    text: async function () { return typeof content === 'string' ? content : JSON.stringify(content); },
    json: async function () { return typeof content === 'string' ? JSON.parse(content) : content; }
  };
}

function fakeGroq(opts) {
  const o = opts || {};
  const calls = [];
  let chatCount = 0;
  const fetchImpl = async function (url, init) {
    const headers = (init && init.headers) || {};
    const body = init && init.body ? JSON.parse(String(init.body)) : null;
    calls.push({ url: String(url), method: (init && init.method) || 'GET', headers: headers, body: body });
    const u = String(url);
    if (o.hang && u.endsWith('/chat/completions')) return new Promise(function () {});
    if (o.offline) { const e = new TypeError('fetch failed'); e.code = 'ENOTFOUND'; throw e; }
    if (u === 'https://api.groq.com/openai/v1/models') {
      if (o.modelsStatus && o.modelsStatus !== 200) return groqReply({ error: { message: o.modelsError || 'Invalid API Key' } }, o.modelsStatus);
      return groqReply({ data: o.models || [{ id: 'openai/gpt-oss-120b' }] });
    }
    if (u === 'https://api.groq.com/openai/v1/chat/completions') {
      chatCount += 1;
      if (o.status && o.status !== 200) return groqReply({ error: { message: o.errorMessage || 'Bad request' } }, o.status);
      if (o.malformed) return groqReply({ choices: [{ message: { content: 'not json at all' } }] });
      if (o.empty) return groqReply({ choices: [{ message: { content: '' } }] });
      const content = typeof o.content === 'string' ? o.content : JSON.stringify(o.content || {});
      return groqReply({ choices: [{ message: { content: content } }] });
    }
    return { ok: false, status: 404, text: async function () { return '{}'; }, json: async function () { return {}; } };
  };
  return { fetchImpl: fetchImpl, calls: calls, chatCalls: function () { return chatCount; } };
}

const writtenQ = {
  subject: 'Chemistry', title: 'Bonding', questionType: 'written', markingMode: 'lesson',
  prompt: 'Explain why sodium chloride has a high melting point. (2 marks)', marks: 2, minPoints: 2,
  keyPoints: [
    { label: 'giant ionic lattice', any: ['giant ionic lattice', 'giant lattice'], marks: 1 },
    { label: 'strong electrostatic attraction', any: ['strong electrostatic attraction', 'strong electrostatic forces'], marks: 1 }
  ],
  model: 'A giant ionic lattice with strong electrostatic attraction.',
  answer: 'giant ionic lattice with strong electrostatic attraction'
};

const powerQ = {
  subject: 'Physics', title: 'Electrical power', questionType: 'typed', markingMode: 'full',
  prompt: 'Write the formula for electrical power in terms of current I and resistance R.',
  expected: 'P = I^2 R', accept: ['P = I^2 R'], marks: 1, answer: 'P = I² X R'
};

test('Round 36: Groq model, fixed address and 15 second timeout are set, and the prompt teaches equivalence', () => {
  assert.equal(Groq.GROQ_MODEL, 'openai/gpt-oss-120b');
  assert.equal(Groq.GROQ_BASE_URL, 'https://api.groq.com/openai/v1');
  assert.equal(Groq.GROQ_TIMEOUT_MS, 15000);
  const prompt = Groq.buildGroqMarkPrompt(Object.assign({}, powerQ, { keyPoints: undefined }));
  assert.match(prompt.system, /only the mark-scheme points/i, 'prompt says to use only mark-scheme points');
  assert.match(prompt.system, /equivalent forms and units/i, 'prompt says accept equivalent forms and units');
  assert.match(prompt.system, /P = I\^2 X R/);
  assert.match(prompt.system, /P = I²R/);
  assert.match(prompt.system, /P = I\^2 R/);
  const written = Groq.buildGroqMarkPrompt(writtenQ);
  assert.match(written.user, /giant ionic lattice/);
  assert.match(written.user, /strong electrostatic attraction/);
  assert.match(written.user, /giant ionic lattice with strong electrostatic attraction/);
  assert.match(written.system, /"points"/);
  assert.match(written.system, /"feedback"/);
  assert.match(written.system, /"earned"/);
  assert.match(written.system, /awarded/);
});

test('Round 36: Groq marks each point with the required JSON shape and sends only to api.groq.com', async () => {
  Groq._resetForTests();
  const fake = fakeGroq({
    content: {
      points: [
        { index: 1, earned: true, reason: 'Names the giant ionic lattice.' },
        { index: 2, earned: false, reason: 'Does not state the strong electrostatic attraction.' }
      ],
      awarded: 1, total: 2,
      feedback: 'You named the lattice but missed the strong electrostatic attraction.',
      nextStep: 'Add the strong electrostatic attraction between oppositely charged ions.'
    }
  });
  const r = await Groq.mark(writtenQ, { settingsAi: GROQ_CFG, fetchImpl: fake.fetchImpl });
  assert.equal(r.ok, true, 'Groq mark succeeded: ' + (r.reason || ''));
  assert.equal(r.result.awarded, 1);
  assert.equal(r.result.total, 2);
  assert.equal(r.result.correct, false);
  assert.equal(r.result.points.length, 2);
  assert.equal(r.result.points[0].earned, true);
  assert.equal(r.result.points[1].earned, false);
  assert.match(r.result.points[0].reason, /lattice/i);
  assert.match(r.result.feedback, /electrostatic attraction/i, 'short feedback sentence is kept');
  assert.equal(r.marker.mode, 'ai');
  assert.equal(r.marker.provider, 'groq');
  assert.equal(r.marker.model, 'openai/gpt-oss-120b');
  assert.match(r.marker.label, /Marked by Groq AI/);
  assert.ok(r.result.teachPoints.length >= 1, 'missed point gets a re-teach tip');

  const call = fake.calls[0];
  assert.equal(call.url, 'https://api.groq.com/openai/v1/chat/completions');
  assert.equal(call.method, 'POST');
  assert.equal(call.headers.Authorization, 'Bearer ' + KEY);
  assert.equal(call.body.model, 'openai/gpt-oss-120b');
  assert.equal(call.body.response_format.type, 'json_object');
  const userMsg = call.body.messages.find(function (m) { return m.role === 'user'; }).content;
  assert.match(userMsg, /giant ionic lattice with strong electrostatic attraction/);
  assert.match(userMsg, /Mark scheme points/);
  // The app still calculates the score from the mark scheme, not the model total.
  assert.equal(r.result.total, 2);
});

test('Round 36: Groq timeout (15 s default, short in test) falls back honestly and does not hang', async () => {
  Groq._resetForTests();
  const fake = fakeGroq({ hang: true });
  const started = Date.now();
  const r = await Groq.mark(writtenQ, { settingsAi: GROQ_CFG, fetchImpl: fake.fetchImpl, timeoutMs: 40 });
  const elapsed = Date.now() - started;
  assert.equal(r.ok, false);
  assert.equal(r.skipped, 'timeout');
  assert.match(r.reason, /took too long|timeout|timed out/i);
  assert.equal(r.provider, 'groq');
  assert.ok(elapsed < 1500, 'timeout returned quickly, took ' + elapsed + ' ms');
  // The one-at-a-time lock is released after a timeout.
  const okFake = fakeGroq({
    content: {
      points: [
        { index: 1, earned: true, reason: 'giant ionic lattice' },
        { index: 2, earned: true, reason: 'strong electrostatic attraction' }
      ],
      awarded: 2, total: 2, feedback: 'All points made.', nextStep: ''
    }
  });
  const after = await Groq.mark(writtenQ, { settingsAi: GROQ_CFG, fetchImpl: okFake.fetchImpl });
  assert.equal(after.ok, true, 'Groq works again after a timeout');
});

test('Round 36: bad key, malformed JSON and offline return clear errors without the key, and set the badge state', async () => {
  Groq._resetForTests();
  // Bad key: Groq says Invalid API Key and even echoes the key in the error body.
  const badKey = fakeGroq({ status: 401, errorMessage: 'Invalid API Key: ' + KEY });
  const bad = await Groq.mark(writtenQ, { settingsAi: GROQ_CFG, fetchImpl: badKey.fetchImpl });
  assert.equal(bad.ok, false);
  assert.equal(bad.skipped, 'bad-key');
  assert.match(bad.reason, /HTTP 401/);
  assert.match(bad.reason, /Invalid API Key/);
  assert.equal(bad.reason.includes(KEY), false, 'key never appears in the error reason');
  assert.equal(JSON.stringify(bad).includes(KEY), false, 'key never appears anywhere in the result');
  const badStatus = Groq.status(GROQ_CFG);
  assert.equal(badStatus.state, 'error');
  assert.match(badStatus.badge, /Groq AI on · error/);
  assert.equal(JSON.stringify(badStatus).includes(KEY), false, 'key never appears in the badge status');

  // Malformed JSON.
  Groq._resetForTests();
  const malformed = await Groq.mark(writtenQ, { settingsAi: GROQ_CFG, fetchImpl: fakeGroq({ malformed: true }).fetchImpl });
  assert.equal(malformed.ok, false);
  assert.equal(malformed.skipped, 'bad-reply');
  assert.match(malformed.reason, /JSON/i);

  // Empty reply.
  Groq._resetForTests();
  const empty = await Groq.mark(writtenQ, { settingsAi: GROQ_CFG, fetchImpl: fakeGroq({ empty: true }).fetchImpl });
  assert.equal(empty.ok, false);
  assert.equal(empty.skipped, 'bad-reply');

  // Offline.
  Groq._resetForTests();
  const offline = await Groq.mark(writtenQ, { settingsAi: GROQ_CFG, fetchImpl: fakeGroq({ offline: true }).fetchImpl });
  assert.equal(offline.ok, false);
  assert.equal(offline.skipped, 'offline');
  assert.match(offline.reason, /could not be reached|no internet/i);
  const offlineStatus = Groq.status(GROQ_CFG);
  assert.equal(offlineStatus.state, 'offline');
  assert.match(offlineStatus.badge, /Groq AI on · offline/);
  assert.equal(JSON.stringify(offline).includes(KEY), false);
});

test('Round 36: Check key calls GET /models with the key and reports ok or the exact error; badge shows no key and ready', async () => {
  Groq._resetForTests();
  const noKeyStatus = Groq.status({ groqAi: true, groqApiKey: '' });
  assert.equal(noKeyStatus.state, 'no-key');
  assert.match(noKeyStatus.badge, /Groq AI on · no key/);
  const noKeyCheck = await Groq.checkKey({ groqAi: true, groqApiKey: '' }, { fetchImpl: fakeGroq({}).fetchImpl });
  assert.equal(noKeyCheck.ok, false);
  assert.equal(noKeyCheck.state, 'no-key');
  assert.match(noKeyCheck.reason, /No Groq API key/i);

  const offStatus = Groq.status({ groqAi: false, groqApiKey: KEY });
  assert.equal(offStatus.state, 'off');
  assert.match(offStatus.badge, /Groq AI off/);

  // Fake response with the key header recorded, GET /models.
  const okFake = fakeGroq({});
  const ok = await Groq.checkKey(GROQ_CFG, { fetchImpl: okFake.fetchImpl });
  assert.equal(ok.ok, true);
  assert.equal(ok.state, 'ready');
  assert.match(ok.reason, /Groq key works/);
  assert.equal(okFake.calls[0].url, 'https://api.groq.com/openai/v1/models');
  assert.equal(okFake.calls[0].method, 'GET');
  assert.equal(okFake.calls[0].headers.Authorization, 'Bearer ' + KEY);
  assert.equal(JSON.stringify(ok).includes(KEY), false, 'check result never echoes the key');
  const readyStatus = Groq.status(GROQ_CFG);
  assert.equal(readyStatus.state, 'ready');
  assert.equal(readyStatus.available, true);
  assert.match(readyStatus.badge, /Groq AI on · ready · openai\/gpt-oss-120b/);
  assert.equal(JSON.stringify(readyStatus).includes(KEY), false);

  // Exact server error is reported, with the key redacted.
  Groq._resetForTests();
  const badFake = fakeGroq({ modelsStatus: 401, modelsError: 'Invalid API Key for ' + KEY });
  const bad = await Groq.checkKey(GROQ_CFG, { fetchImpl: badFake.fetchImpl });
  assert.equal(bad.ok, false);
  assert.equal(bad.state, 'error');
  assert.match(bad.reason, /HTTP 401/);
  assert.match(bad.reason, /Invalid API Key/);
  assert.equal(bad.reason.includes(KEY), false);
  assert.equal(JSON.stringify(bad).includes(KEY), false);

  // Offline Check key says offline.
  Groq._resetForTests();
  const net = await Groq.checkKey(GROQ_CFG, { fetchImpl: fakeGroq({ offline: true }).fetchImpl });
  assert.equal(net.ok, false);
  assert.equal(net.state, 'offline');
  assert.equal(JSON.stringify(net).includes(KEY), false);
});

test('Round 36: the key never appears in logs, error text, renderer snapshots or exported source; it lives in local state.json', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r36-key-'));
  const logs = [];
  const orig = { log: console.log, error: console.error, warn: console.warn, info: console.info };
  console.log = function () { logs.push(Array.prototype.join.call(arguments, ' ')); };
  console.error = function () { logs.push(Array.prototype.join.call(arguments, ' ')); };
  console.warn = function () { logs.push(Array.prototype.join.call(arguments, ' ')); };
  console.info = function () { logs.push(Array.prototype.join.call(arguments, ' ')); };
  let svc = null;
  try {
    svc = new OnTaskService({ dataDir: dir, adapter: new TestAdapter(), testMode: true, platform: 'linux', callbacks: {} });
    const st = svc.saveGroqConfig({ groqAi: true, groqApiKey: KEY });
    assert.equal(st.groq.enabled, true);
    assert.equal(st.groq.hasKey, true);
    assert.equal(JSON.stringify(st).includes(KEY), false, 'status does not echo the key');
    const snap = svc.getSnapshot();
    assert.equal(JSON.stringify(snap).includes(KEY), false, 'snapshot sent to the window never contains the key');
    assert.equal(snap.data.settings.ai.groqApiKey, undefined, 'groqApiKey is removed from window data');
    // Stored only in the app's local user settings file.
    const file = fs.readFileSync(path.join(dir, 'state.json'), 'utf8');
    assert.ok(file.includes(KEY), 'the key is stored in local state.json');
    assert.equal(logs.join('\n').includes(KEY), false, 'the key is never logged');
    // Source code has no hardcoded key.
    const src = fs.readFileSync(path.join(ROOT, 'src', 'core', 'groq-marker.js'), 'utf8');
    assert.equal(src.includes('gsk_test_secret'), false);
    assert.match(src, /api\.groq\.com/);
    assert.equal(/console\.(log|error|warn|info)\(/.test(src), false, 'groq-marker does not log');
  } finally {
    console.log = orig.log; console.error = orig.error; console.warn = orig.warn; console.info = orig.info;
    if (svc) { try { svc._stopTimer(); } catch (e) {} }
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

function setupService(cfg) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r36-svc-'));
  const svc = new OnTaskService({ dataDir: dir, adapter: new TestAdapter(), testMode: true, platform: 'linux', callbacks: {} });
  svc.engine.state.settings.ai = Object.assign({}, svc.engine.state.settings.ai, cfg || {});
  return { svc: svc, dir: dir };
}

function openPowerLesson(svc) {
  svc.startLesson({ lessonId: POWER_LESSON, level: 'GCSE', restart: true });
  let guard = 0;
  while (svc.engine.state.activeSession.lesson.stage !== 'question' && guard++ < 8) svc.advanceLesson();
  return svc.engine.state.activeSession.lesson.stage === 'question';
}

function powerReply() {
  return {
    points: [{ index: 1, earned: true, reason: 'Writes P = I² X R, which means P = I² times R, the same as P = I^2 R.' }],
    awarded: 1, total: 1, feedback: 'Correct power formula.', nextStep: ''
  };
}

test('Round 36: Groq is tried before local AI and built-in rules, and fallback is labelled honestly', async () => {
  const realMark = LocalReader.mark;
  const realFetch = global.fetch;
  const order = [];
  const { svc, dir } = setupService({ groqAi: true, groqApiKey: KEY, localRead: true, localModel: 'qwen3.5-2b-q4' });
  try {
    // 1. Groq works: local AI must not be called.
    assert.ok(openPowerLesson(svc));
    const okFake = fakeGroq({ content: powerReply() });
    global.fetch = async function (url, init) { order.push('groq'); return okFake.fetchImpl(url, init); };
    LocalReader.mark = async function (input) {
      order.push('local');
      const cp = require('../../src/core/local-rubric').canonicalPoints(input);
      return require('../../src/core/local-rubric').normaliseLocalMark({
        points: cp.map(function (p) { return { index: p.index, earned: true, reason: 'Local: ' + p.label }; }),
        nextStep: ''
      }, input, { model: 'qwen3.5-2b-q4', modelLabel: 'Qwen3.5 2B Q4' });
    };
    const resGroq = await svc.submitLessonAnswer('P = I² X R');
    assert.equal(resGroq.ai, 'groq', 'Groq marked first');
    assert.deepEqual(order, ['groq'], 'local AI was not called when Groq answered');
    let fb = svc.engine.state.activeSession.lesson.lastFeedback;
    assert.equal(fb.marker.mode, 'ai');
    assert.equal(fb.marker.provider, 'groq');
    assert.equal(fb.marker.model, 'openai/gpt-oss-120b');
    assert.match(fb.marker.label, /Marked by Groq AI/);
    assert.equal(fb.correct, true);
    assert.equal(fb.awardedMarks, 1);
    assert.equal(okFake.calls[0].headers.Authorization, 'Bearer ' + KEY);

    // 2. Groq fails, local AI answers: fallback to local AI is noted honestly.
    svc.engine.state.activeSession.lesson.stage = 'question';
    svc.engine.state.activeSession.lesson.retry = null;
    svc.engine.state.activeSession.lesson.tries = 0;
    order.length = 0;
    const failFake = fakeGroq({ status: 500, errorMessage: 'Internal error' });
    global.fetch = async function (url, init) { order.push('groq'); return failFake.fetchImpl(url, init); };
    const resLocal = await svc.submitLessonAnswer('P = I² X R');
    assert.equal(resLocal.ai, 'local-ai', 'local AI marked after Groq failed');
    assert.deepEqual(order, ['groq', 'local'], 'Groq was tried before local AI');
    fb = svc.engine.state.activeSession.lesson.lastFeedback;
    assert.equal(fb.marker.mode, 'local-ai');
    assert.match(fb.marker.fallbackNote || '', /Groq did not answer/i);
    assert.match(fb.marker.fallbackNote || '', /Marked by local AI instead/i);
    assert.equal(JSON.stringify(fb).includes(KEY), false);

    // 3. Groq fails and local AI fails: built-in rules, labelled as fallback, never as AI.
    svc.engine.state.activeSession.lesson.stage = 'question';
    svc.engine.state.activeSession.lesson.retry = null;
    svc.engine.state.activeSession.lesson.tries = 0;
    order.length = 0;
    const offlineFake = fakeGroq({ offline: true });
    global.fetch = async function (url, init) { order.push('groq'); return offlineFake.fetchImpl(url, init); };
    LocalReader.mark = async function () { order.push('local'); return { ok: false, skipped: 'disabled', provider: 'local', reason: 'Local AI marking is off.' }; };
    const resFb = await svc.submitLessonAnswer('P = I² X R');
    assert.equal(resFb.ai, 'fallback');
    assert.deepEqual(order, ['groq', 'local'], 'Groq then local AI then built-in rules');
    fb = svc.engine.state.activeSession.lesson.lastFeedback;
    assert.equal(fb.marker.mode, 'fallback', 'built-in fallback is never shown as an AI mark');
    assert.equal(fb.marker.provider, 'groq');
    assert.match(fb.markingNote || '', /Groq did not answer, marked by the built-in rules/i);
    assert.match(fb.markingNote || '', /could not be reached|no internet/i);
    assert.equal(fb.correct, true, 'built-in rules still mark the correct answer');
    assert.equal(JSON.stringify(fb).includes(KEY), false, 'no key in the feedback record');

    // 4. Whiteboard path with OCR text uses Groq too.
    svc.engine.state.activeSession.lesson.stage = 'question';
    svc.engine.state.activeSession.lesson.retry = null;
    svc.engine.state.activeSession.lesson.tries = 0;
    const wbFake = fakeGroq({ content: powerReply() });
    global.fetch = async function (url, init) { order.push('groq'); return wbFake.fetchImpl(url, init); };
    const wb = await svc.markWhiteboard({ answerText: 'P = I² X R' });
    assert.equal(wb.ok, true);
    assert.equal(wb.record.marker.mode, 'ai');
    assert.equal(wb.record.marker.provider, 'groq');
    assert.equal(wb.record.awarded, 1);
    assert.equal(wb.record.total, 1);
  } finally {
    LocalReader.mark = realMark;
    global.fetch = realFetch;
    try { svc._stopTimer(); } catch (e) {}
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('Round 36: Groq failure on a whiteboard answer falls back to built-in rules with an honest label, and Check key service call works', async () => {
  const realFetch = global.fetch;
  const { svc, dir } = setupService({ groqAi: true, groqApiKey: KEY, localRead: false });
  try {
    // Service save + Check key through GET /models.
    const checkFake = fakeGroq({});
    global.fetch = async function (url, init) { return checkFake.fetchImpl(url, init); };
    svc.saveGroqConfig({ groqAi: true, groqApiKey: KEY });
    const check = await svc.testGroqKey({});
    assert.equal(check.ok, true);
    assert.equal(check.state, 'ready');
    assert.equal(checkFake.calls[0].url, 'https://api.groq.com/openai/v1/models');
    assert.equal(svc.getSnapshot().aiStatus.groq.state, 'ready');
    assert.equal(JSON.stringify(svc.getSnapshot()).includes(KEY), false);

    // Mark with Groq offline: built-in rules with the honest Groq fallback note.
    assert.ok(openPowerLesson(svc));
    const off = fakeGroq({ offline: true });
    global.fetch = async function (url, init) { return off.fetchImpl(url, init); };
    const wb = await svc.markWhiteboard({ answerText: 'P = I^2 R' });
    assert.equal(wb.ok, true);
    assert.equal(wb.record.marker.mode, 'fallback');
    assert.equal(wb.record.marker.provider, 'groq');
    assert.match(wb.record.markingNote || '', /Groq did not answer, marked by the built-in rules/i);
    assert.equal(JSON.stringify(wb.record).includes(KEY), false);
    assert.equal(svc.getSnapshot().aiStatus.groq.state, 'offline');
  } finally {
    global.fetch = realFetch;
    try { svc._stopTimer(); } catch (e) {}
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('Round 36: Settings has a masked Groq API key field, Save button, Use switch and Check key button wired to GET /models', () => {
  const core = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-core.js'), 'utf8');
  const actions = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-actions.js'), 'utf8');
  const preload = fs.readFileSync(path.join(ROOT, 'src', 'preload', 'preload.js'), 'utf8');
  const service = fs.readFileSync(path.join(ROOT, 'src', 'main', 'service.js'), 'utf8');

  assert.match(core, /data-groq-card/);
  assert.match(core, /data-form="groqSettings"/);
  assert.match(core, /id="groq-api-key"[^>]*name="groqApiKey"[^>]*type="password"[^>]*autocomplete="off"/);
  assert.match(core, /Groq API key/);
  assert.match(core, /name="enabled"[^>]*>\s*<span><strong>Use Groq AI marking<\/strong>/, 'Use Groq AI marking switch exists');
  assert.match(core, /Save Groq settings/);
  assert.match(core, /data-action="testGroqKey"[\s\S]{0,80}Check key/, 'Check key button exists');
  assert.match(core, /data-groq-badge/);
  assert.match(core, /groqState/);
  assert.match(core, /data-groq-test-result/);

  assert.match(actions, /async testGroqKey\(btn\)/);
  assert.match(actions, /api\.testGroqKey\(\{ groqAi: enabled, groqApiKey: key \}\)/);
  assert.match(actions, /async groqSettings\(form\)/);
  assert.match(actions, /api\.saveGroqConfig\(patch\)/);
  assert.match(actions, /async clearGroqKey\(\)/);

  assert.match(preload, /'saveGroqConfig', 'testGroqKey'/);
  assert.match(service, /saveGroqConfig\(patch\)/);
  assert.match(service, /async testGroqKey\(patch\)/);
  assert.match(service, /Groq\.checkKey\(candidate/);

  const groq = fs.readFileSync(path.join(ROOT, 'src', 'core', 'groq-marker.js'), 'utf8');
  assert.match(groq, /GROQ_BASE_URL \+ '\/models'/);
  assert.match(groq, /GROQ_BASE_URL \+ '\/chat\/completions'/);
  assert.match(groq, /Authorization: 'Bearer ' \+ /);
  assert.match(groq, /https:\/\/api\.groq\.com\/openai\/v1/, 'address fixed to api.groq.com');
  assert.match(groq, /openai\/gpt-oss-120b/);
});

test('Round 36: engine keeps the Groq switch and key locally and removes the key from window data', () => {
  const eng = new Engine(null, 1700000000000);
  assert.equal(eng.state.settings.ai.groqAi, false);
  assert.equal(eng.state.settings.ai.groqApiKey, '');
  eng.updatePreferences({ ai: { groqAi: true, groqApiKey: KEY } }, 1700000001000);
  assert.equal(eng.state.settings.ai.groqAi, true);
  assert.equal(eng.state.settings.ai.groqApiKey, KEY);
  eng.updatePreferences({ ai: { clearGroqKey: true } }, 1700000002000);
  assert.equal(eng.state.settings.ai.groqApiKey, '');
  const migrated = new Engine({ schema: 1, settings: { ai: { groqAi: true, groqApiKey: KEY } } }, 1700000003000);
  assert.equal(migrated.state.settings.ai.groqAi, true);
  assert.equal(migrated.state.settings.ai.groqApiKey, KEY);
});
