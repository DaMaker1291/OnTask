'use strict';
/* Round 27: algebra-equivalent formula marking and the small local reader. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const MathAnswer = require('../../src/core/math-answer');
const Lesson = require('../../src/core/lesson');
const Engine = require('../../src/core/engine');
const Bank = require('../../src/core/lesson-bank');
const LocalReader = require('../../src/core/local-reader');
const { OnTaskService } = require('../../src/main/service');

const NOW = 1700000000000;
const powerLesson = Lesson.cleanLesson(
  Bank.allLessons().find(function (l) { return l.id === 'physics-course-elec-power-i2r'; }),
  { source: 'builtin' }
);
const powerQuestion = powerLesson.steps[0].question;

const FORMULAS = [
  // Physics
  { subject: 'Physics', expected: 'P = I^2 R', accepted: ['P = I^2 × R', 'P = I^2 * R', 'P = I²R', 'P = I^2 X R', 'P = I x I x R', 'P = R I^2', 'P = I^2 R W', 'P = R I² watts'], rejected: ['P = I R^2', 'P = I^2 / R', 'P = I^2 + R'] },
  { subject: 'Physics', expected: 'V = IR', accepted: ['V = RI', 'V = I R', 'V = I×R', 'V = R I', 'V = I · R'], rejected: ['V = I/R', 'V = I + R', 'V = R^2 I'] },
  { subject: 'Physics', expected: 'E = IVt', accepted: ['E = VIt', 'E = I V t', 'E = tVI', 'E = V x I x t'], rejected: ['E = IV/t', 'E = IV + t'] },
  { subject: 'Physics', expected: 'Q = It', accepted: ['Q = tI', 'Q = I t', 'Q = t × I'], rejected: ['Q = I/t', 'Q = I + t'] },
  { subject: 'Physics', expected: 'v = f lambda', accepted: ['v = lambda f', 'v = f × lambda', 'v = f λ', 'v = λ f'], rejected: ['v = f/lambda', 'v = f + lambda'] },
  { subject: 'Physics', expected: 'F = ma', accepted: ['F = am', 'F = m × a', 'F = a m'], rejected: ['F = m/a', 'F = m + a', 'F = m a^2'] },
  { subject: 'Physics', expected: 'P = IV', accepted: ['P = VI', 'P = V I', 'P = V × I'], rejected: ['P = V/I', 'P = V + I'] },
  { subject: 'Physics', expected: 'P = V^2 / R', accepted: ['P = V² ÷ R', 'P = (V^2)/R'], rejected: ['P = V / R^2', 'P = V^2 R'] },
  // Chemistry
  { subject: 'Chemistry', expected: 'n = m / Mr', accepted: ['n = m ÷ Mr', 'n = m/Mr'], rejected: ['n = m × Mr', 'n = m + Mr'] },
  { subject: 'Chemistry', expected: 'm = n Mr', accepted: ['m = Mr n', 'm = n × Mr', 'm = Mr × n'], rejected: ['m = n/Mr', 'm = n + Mr'] },
  { subject: 'Chemistry', expected: 'c = n / V', accepted: ['c = n ÷ V'], rejected: ['c = n V', 'c = n + V'] },
  { subject: 'Chemistry', expected: 'Y = 100 a / t', accepted: ['Y = 100 × a / t', 'Y = (100 a) / t'], rejected: ['Y = 100 t / a'] },
  // Maths
  { subject: 'Maths', expected: 'a^2 + b^2 = c^2', accepted: ['b^2 + a^2 = c^2', 'c^2 = a^2 + b^2'], rejected: ['a^2 - b^2 = c^2'] },
  { subject: 'Maths', expected: 'y = mx + c', accepted: ['y = c + mx', 'c + mx = y'], rejected: ['y = mx - c'] },
  { subject: 'Maths', expected: 'A = pi r^2', accepted: ['A = r^2 pi', 'A = pi × r²'], rejected: ['A = 2 pi r'] },
  { subject: 'Maths', expected: 'x = 2y + 1', accepted: ['2y + 1 = x', 'x = 1 + 2y'], rejected: ['x = 2y - 1'] },
  { subject: 'Maths', expected: 'sin^2 theta + cos^2 theta = 1', accepted: ['cos^2 theta + sin^2 theta = 1', 'sin(theta)^2 + cos(theta)^2 = 1'], rejected: ['sin^2 theta - cos^2 theta = 1'] },
  // FSMQ Additional Maths
  { subject: 'FSMQ', expected: 'u = a + (n - 1)d', accepted: ['u = a + d(n - 1)', 'u = (n - 1)d + a'], rejected: ['u = a + nd'] },
  { subject: 'FSMQ', expected: 'v = u + at', accepted: ['v = u + ta', 'u + at = v'], rejected: ['v = u + a/t'] },
  { subject: 'FSMQ', expected: 'A = P(1 + r)^n', accepted: ['A = (1 + r)^n P', 'A = P (1 + r)^n'], rejected: ['A = P(1 + nr)'] },
  // Design & Technology
  { subject: 'DT', expected: 'R = V / I', accepted: ['R = V ÷ I'], rejected: ['R = V × I', 'R = V - I'] },
  { subject: 'DT', expected: 'I = V / R', accepted: ['I = V ÷ R'], rejected: ['I = V R', 'I = V + R'] },
  { subject: 'DT', expected: 'A = l × w', accepted: ['A = w l', 'A = l w'], rejected: ['A = l + w'] },
  { subject: 'DT', expected: 'V = l × w × h', accepted: ['V = w h l', 'V = h × l × w'], rejected: ['V = l + w + h'] }
];

test('Round 27 formula table: algebraically equivalent forms accepted and wrong forms rejected across subjects', () => {
  assert.ok(FORMULAS.length >= 15, 'table covers at least 15 formulas');
  const subjects = new Set(FORMULAS.map(function (f) { return f.subject; }));
  ['Physics', 'Chemistry', 'Maths', 'FSMQ', 'DT'].forEach(function (s) { assert.ok(subjects.has(s), 'table includes ' + s); });
  for (const row of FORMULAS) {
    assert.ok(MathAnswer.equivalent(row.expected, row.expected), row.subject + ': ' + row.expected + ' accepts itself');
    for (const a of row.accepted) {
      assert.equal(MathAnswer.equivalent(a, row.expected), true, row.subject + ': should accept ' + a + ' for ' + row.expected);
      const q = { type: 'typed', prompt: 'Write the formula', accept: [row.expected], answer: row.expected, why: 'Use the mark-scheme formula.', reteach: 'Check the formula.' };
      assert.equal(Lesson.markAnswer(q, a).correct, true, row.subject + ': Lesson.markAnswer should accept ' + a);
    }
    for (const a of row.rejected) {
      assert.equal(MathAnswer.equivalent(a, row.expected), false, row.subject + ': should reject ' + a + ' for ' + row.expected);
      const q = { type: 'typed', prompt: 'Write the formula', accept: [row.expected], answer: row.expected, why: 'Use the mark-scheme formula.', reteach: 'Check the formula.' };
      const marked = Lesson.markAnswer(q, a);
      assert.equal(marked.correct, false, row.subject + ': Lesson.markAnswer should reject ' + a);
      assert.match(marked.result.why, /not algebraically the same/i, row.subject + ': feedback explains why ' + a + ' is wrong');
      assert.match(marked.result.why, /correct relationship is/i, row.subject + ': feedback gives the correct relationship');
    }
  }
});

test('Round 27 power lesson: P = I^2 X R is marked right and wrong forms still say why', () => {
  for (const form of ['P = I^2 R', 'P = I^2 × R', 'P = I^2 * R', 'P = I²R', 'P = I^2 X R', 'P = I x I x R', 'P = R I^2', 'P = I^2 R (W)', 'P = I^2 \\times R']) {
    const marked = Lesson.markAnswer(powerQuestion, form);
    assert.equal(marked.correct, true, 'power lesson accepts ' + form);
  }
  for (const wrong of ['P = I R^2', 'P = I^2 / R', 'P = I^2 + R']) {
    const marked = Lesson.markAnswer(powerQuestion, wrong);
    assert.equal(marked.correct, false, 'power lesson rejects ' + wrong);
    assert.match(marked.result.why, /Power = current squared x resistance/i);
    assert.match(marked.result.why, /not algebraically the same/i, 'feedback says why ' + wrong + ' is wrong');
  }
  assert.equal(MathAnswer.equivalent('E = mc^3', 'E = mc^2'), false, 'constant error E = mc^3 still wrong');
  assert.equal(MathAnswer.equivalent('E = 2mc^2', 'E = mc^2'), false, 'scaled E = 2mc^2 still wrong');
  assert.equal(MathAnswer.equivalent('E = c^2 m', 'E = mc^2'), true, 'commuted E = c^2 m accepted');
  assert.equal(MathAnswer.equivalent('\\frac{V^2}{R}', 'V^2 / R'), true, 'LaTeX fractions use the same logic');
  assert.equal(MathAnswer.equivalent('P = \\frac{I^2}{R}', 'P = I^2 R'), false, 'LaTeX wrong division rejected');
});

test('Round 27 whiteboard/handwritten path and typed maths box use the same equivalence logic', () => {
  const eng = new Engine(null, NOW);
  const right = eng.markWhiteboard({
    kind: 'lesson', subject: 'Physics', title: powerLesson.title, prompt: powerQuestion.prompt,
    question: powerQuestion, answerText: 'P = I^2 X R', ink: { image: 'data:image/png;base64,AAAA', strokes: 2, width: 200, height: 100 }
  }, NOW + 1000);
  assert.equal(right.ok, true);
  assert.equal(right.record.correct, true, 'handwritten/whiteboard power answer marked right');
  assert.match(right.record.why || '', /current squared x resistance/i, 'whiteboard keeps the mark-scheme explanation');
  const latex = eng.markWhiteboard({
    kind: 'lesson', subject: 'Physics', title: powerLesson.title, prompt: powerQuestion.prompt,
    question: powerQuestion, answerText: 'P = I^{2} \\times R (W)'
  }, NOW + 2000);
  assert.equal(latex.record.correct, true, 'typed maths LaTeX box uses same equivalence');
  const wrong = eng.markWhiteboard({
    kind: 'lesson', subject: 'Physics', title: powerLesson.title, prompt: powerQuestion.prompt,
    question: powerQuestion, answerText: 'P = I R^2'
  }, NOW + 3000);
  assert.equal(wrong.record.correct, false, 'whiteboard keeps wrong forms wrong');
});

function fakeOllama(opts) {
  const o = opts || {};
  const calls = [];
  let release = null;
  const gate = o.delay ? new Promise(function (r) { release = r; }) : null;
  const fetchImpl = async function (url, init) {
    const body = init && init.body ? JSON.parse(String(init.body)) : null;
    calls.push({ url: url, method: (init && init.method) || 'GET', body: body });
    if (url.endsWith('/api/tags')) {
      return { ok: true, status: 200, json: async function () { return { models: o.models || [{ name: 'qwen3.5:2b' }] }; } };
    }
    if (url.endsWith('/api/chat')) {
      if (gate) await gate;
      return { ok: true, status: 200, json: async function () { return { message: { content: JSON.stringify(o.reply || { text: 'P = I^2 X R', latex: 'P = I^{2} R', confidence: 91, unsure: false, explanation: 'I read power equals current squared times resistance.' }) } }; } };
    }
    if (url.endsWith('/api/generate')) {
      return { ok: true, status: 200, json: async function () { return { done: true }; } };
    }
    return { ok: false, status: 404, json: async function () { return {}; } };
  };
  return { fetchImpl: fetchImpl, calls: calls, release: function () { if (release) release(); } };
}

test('Round 27 local reader models and hard size guards', () => {
  assert.equal(LocalReader.DEFAULT_MODEL_ID, 'qwen3.5-2b-q4');
  assert.equal(LocalReader.MODELS.length, 3);
  const ids = LocalReader.MODELS.map(function (m) { return m.id; });
  assert.deepEqual(ids, ['qwen3.5-2b-q4', 'qwen3.5-4b-q4', 'llama3.2-3b-q4']);
  assert.equal(LocalReader.MODELS[0].approxMb, 1200);
  for (const bad of ['qwen2.5:7b', 'llama3.2:8b', 'mistral:7b', 'qwen3.5:14b', 'llama3:70b']) {
    const c = LocalReader.normalizeConfig({ localRead: true, localModel: bad });
    assert.equal(c.modelId, 'qwen3.5-2b-q4', 'never allows ' + bad);
    assert.equal(c.rejectedModel, true, bad + ' flagged as too big');
    assert.equal(LocalReader.isAllowedModel(bad), false);
  }
  assert.equal(LocalReader.normalizeConfig({ localRead: true, localModel: 'qwen3.5-4b-q4' }).modelId, 'qwen3.5-4b-q4');
  assert.equal(LocalReader.normalizeConfig({ localRead: true, localModel: 'llama3.2-3b-q4' }).modelId, 'llama3.2-3b-q4');
  assert.equal(LocalReader.clampContext(1), 2048);
  assert.equal(LocalReader.clampContext(2048), 2048);
  assert.equal(LocalReader.clampContext(4096), 4096);
  assert.equal(LocalReader.clampContext(99999), 4096);
  assert.equal(LocalReader.clampContext('nonsense'), 2048);
  const ctx = LocalReader.normalizeConfig({ localRead: true, localContext: 8000 });
  assert.ok(ctx.context >= 2048 && ctx.context <= 4096);
});

test('Round 27 local reader guards: low memory stops before network, one request at a time drops without stacking', async () => {
  LocalReader._resetForTests();
  const probe = { ollama: true, llama: false, models: [{ name: 'qwen3.5:2b' }], checkedAt: Date.now() };
  const cfg = { localRead: true, localModel: 'qwen3.5-2b-q4', localContext: 2048 };
  const low = fakeOllama();
  const lowRes = await LocalReader.read({ image: 'data:image/png;base64,AAAA' }, { settingsAi: cfg, probe: probe, freeBytes: 200 * 1048576, fetchImpl: low.fetchImpl });
  assert.equal(lowRes.ok, false);
  assert.equal(lowRes.skipped, 'low-memory');
  assert.match(lowRes.reason, /Low memory/i);
  assert.equal(low.calls.length, 0, 'low memory stops before any network request');
  assert.match(lowRes.fallbackNote, /existing offline reader/i);

  LocalReader._resetForTests();
  const fake = fakeOllama({ delay: true });
  const first = LocalReader.read({ image: 'data:image/png;base64,AAAA' }, { settingsAi: cfg, probe: probe, freeBytes: 4 * 1024 * 1048576, fetchImpl: fake.fetchImpl });
  await new Promise(function (r) { setTimeout(r, 15); });
  const second = await LocalReader.read({ image: 'data:image/png;base64,AAAA' }, { settingsAi: cfg, probe: probe, freeBytes: 4 * 1024 * 1048576, fetchImpl: fake.fetchImpl });
  assert.equal(second.ok, false);
  assert.equal(second.skipped, 'busy');
  assert.match(second.reason, /already reading one answer/i);
  assert.match(second.reason, /dropped/i);
  assert.match(second.reason, /instead of stacking/i);
  fake.release();
  const firstRes = await first;
  assert.equal(firstRes.ok, true);
  assert.equal(fake.calls.filter(function (c) { return c.url.endsWith('/api/chat'); }).length, 1, 'second request did not start another model call');
});

test('Round 27 local reader uses Ollama default, limits context, explains only and unloads after each read', async () => {
  LocalReader._resetForTests();
  const fake = fakeOllama();
  const cfg = { localRead: true, localModel: 'qwen3.5-2b-q4', localContext: 9999 };
  const probe = await LocalReader.probe({ settingsAi: cfg, fetchImpl: fake.fetchImpl });
  assert.equal(probe.ollama, true);
  const res = await LocalReader.read({
    image: 'data:image/png;base64,AAAA', subject: 'Physics', title: 'Electrical power', prompt: 'Write the power equation', strokeSummary: '3 pen strokes'
  }, { settingsAi: cfg, probe: probe, freeBytes: 4 * 1024 * 1048576, fetchImpl: fake.fetchImpl });
  assert.equal(res.ok, true);
  assert.equal(res.engineKind, 'local-ai');
  assert.equal(res.readBy, 'local-ai');
  assert.equal(res.text, 'P = I^2 X R');
  assert.equal(res.markedBy, 'rules', 'local reader never decides a mark');
  assert.equal(res.awarded, undefined);
  assert.match(res.label, /Read by local AI/);
  assert.match(res.explanation, /resistance/i);
  const chat = fake.calls.find(function (c) { return c.url.endsWith('/api/chat'); });
  assert.ok(chat, 'called Ollama chat');
  assert.equal(chat.body.model, 'qwen3.5:2b');
  assert.equal(chat.body.stream, true, 'reading streams tokens so the wait can adapt to progress on a slow Mac');
  assert.equal(chat.body.keep_alive, 0);
  assert.ok(chat.body.options.num_ctx >= 2048 && chat.body.options.num_ctx <= 4096, 'context clamped to 2048-4096');
  assert.equal(chat.body.options.num_ctx, 4096);
  assert.match(chat.body.messages[0].content, /Do not solve/i);
  assert.match(chat.body.messages[0].content, /do not award marks/i);
  assert.ok(Array.isArray(chat.body.messages[1].images) && chat.body.messages[1].images[0] === 'AAAA');
  const unload = fake.calls.find(function (c) { return c.url.endsWith('/api/generate'); });
  assert.ok(unload, 'explicitly unloaded the model after reading');
  assert.equal(unload.body.model, 'qwen3.5:2b');
  assert.equal(unload.body.keep_alive, 0);
  assert.equal(fake.calls.some(function (c) { return /\/api\/pull/.test(c.url); }), false, 'never pulls a model automatically');
  // Same guards for typed maths into clean text or LaTeX.
  const typed = await LocalReader.readTyped('p = i^2 x r', { subject: 'Physics' }, { settingsAi: cfg, probe: probe, freeBytes: 4 * 1024 * 1048576, fetchImpl: fake.fetchImpl });
  assert.equal(typed.ok, true);
  assert.equal(typed.text, 'P = I^2 X R');
  const typedChats = fake.calls.filter(function (c) { return c.url.endsWith('/api/chat'); });
  assert.equal(typedChats.length, 2);
  assert.equal(typedChats[1].body.messages[1].images, undefined, 'typed maths sends no image');
  assert.match(typedChats[1].body.messages[1].content, /typed maths/i);
});

test('Round 27 local reader falls back to llama.cpp then bundled reader, and missing model never crashes or pulls', async () => {
  LocalReader._resetForTests();
  const cfg = { localRead: true, localModel: 'qwen3.5-2b-q4' };
  const calls = [];
  const llamaFetch = async function (url, init) {
    calls.push({ url: url, body: init && init.body ? JSON.parse(String(init.body)) : null });
    if (url.endsWith('/v1/chat/completions')) {
      return { ok: true, status: 200, json: async function () { return { choices: [{ message: { content: JSON.stringify({ text: 'V = IR', confidence: 88, explanation: 'I read V equals I R.' }) } }] }; } };
    }
    return { ok: false, status: 404, json: async function () { return {}; } };
  };
  const llama = await LocalReader.read({ image: 'data:image/png;base64,AAAA' }, { settingsAi: cfg, probe: { ollama: false, llama: true }, freeBytes: 4 * 1024 * 1048576, fetchImpl: llamaFetch });
  assert.equal(llama.ok, true);
  assert.equal(llama.backend, 'llama.cpp');
  assert.equal(llama.text, 'V = IR');
  const lc = calls.find(function (c) { return c.url.endsWith('/v1/chat/completions'); });
  assert.ok(lc && lc.body.n_ctx >= 2048 && lc.body.n_ctx <= 4096, 'llama.cpp context guarded');

  LocalReader._resetForTests();
  const bundled = await LocalReader.read({ image: 'data:image/png;base64,AAAA' }, { settingsAi: cfg, probe: { ollama: false, llama: false }, freeBytes: 4 * 1024 * 1048576, fetchImpl: llamaFetch });
  assert.equal(bundled.ok, false);
  assert.equal(bundled.skipped, 'bundled');
  assert.match(bundled.reason, /Ollama and llama\.cpp were not found/i);
  assert.match(bundled.fallbackNote, /existing offline reader/i);

  LocalReader._resetForTests();
  const missingFake = fakeOllama({ models: [] });
  const missing = await LocalReader.read({ image: 'data:image/png;base64,AAAA' }, { settingsAi: cfg, probe: { ollama: true, llama: false, models: [] }, freeBytes: 4 * 1024 * 1048576, fetchImpl: missingFake.fetchImpl });
  assert.equal(missing.ok, false);
  assert.equal(missing.skipped, 'model-missing');
  assert.match(missing.reason, /ollama pull qwen3\.5:2b/);
  assert.match(missing.reason, /did not download it automatically/i);
  assert.equal(missingFake.calls.some(function (c) { return /\/api\/pull/.test(c.url); }), false, 'missing model is not auto-pulled');
  assert.equal(missingFake.calls.length, 0, 'missing model returns before trying to load it');

  const big = await LocalReader.read({ image: 'data:image/png;base64,AAAA' }, { settingsAi: { localRead: true, localModel: 'qwen2.5:7b' }, probe: { ollama: true, llama: false, models: [{ name: 'qwen2.5:7b' }] }, freeBytes: 4 * 1024 * 1048576, fetchImpl: missingFake.fetchImpl });
  assert.equal(big.ok, false);
  assert.equal(big.skipped, 'model-too-big');
  assert.match(big.reason, /too big/i);
});

test('Round 27 local reader settings persist, report free memory and plain label, and keep marks rule-based', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r27-'));
  let svc = null;
  const realProbe = LocalReader.probe;
  const realReadTyped = LocalReader.readTyped;
  try {
    svc = new OnTaskService({ dataDir: dir, adapter: { getFrontmostApp: async function () { return null; }, terminateApp: function () {}, focusOnTask: function () {}, listRunningApps: async function () { return []; } }, testMode: true });
    LocalReader.probe = async function () { return { checkedAt: Date.now(), ollama: false, llama: false, models: [] }; };
    let st = await svc.saveLocalReaderConfig({ localRead: true, localModel: 'qwen2.5:7b', localContext: 99999 });
    assert.equal(svc.engine.state.settings.ai.localRead, true);
    assert.equal(svc.engine.state.settings.ai.localModel, 'qwen3.5-2b-q4', 'saved settings cannot store a 7B+ model');
    assert.equal(svc.engine.state.settings.ai.localContext, 4096, 'saved context is clamped to 4096');
    const snap = svc.getSnapshot();
    assert.ok(snap.aiStatus.localReader, 'snapshot exposes local reader status');
    assert.equal(snap.aiStatus.localReader.enabled, true);
    assert.ok(snap.aiStatus.localReader.freeMb > 0, 'free memory shown');
    assert.ok(snap.aiStatus.localReader.requiredFreeMb >= 1200);
    assert.equal(snap.aiStatus.localReader.available, false);
    assert.match(snap.aiStatus.localReader.reason, /existing offline reader/i);
    assert.match(snap.aiStatus.localReader.smallModelNote, /small model makes more mistakes/i);

    // A local read cleans typed maths, but Lesson.markAnswer still decides the mark.
    LocalReader.readTyped = async function () {
      return { ok: true, text: 'P = I^2 R', confidence: 96, unsure: false, explanation: 'I read power equals current squared times resistance.', label: 'Read by local AI · Qwen3.5 2B Q4', engine: 'Local AI reader (Qwen3.5 2B Q4 via Ollama)', markedBy: 'rules' };
    };
    svc.startLesson({ lessonId: 'physics-course-elec-power-i2r', level: 'GCSE', restart: true });
    let guard = 0;
    while (svc.engine.state.activeSession.lesson.stage !== 'question' && guard++ < 8) svc.advanceLesson();
    assert.equal(svc.engine.state.activeSession.lesson.stage, 'question');
    const marked = await svc.markWhiteboard({ answerText: 'p = i^2 x r' });
    assert.equal(marked.ok, true);
    assert.equal(marked.record.correct, true, 'cleaned equivalent formula is marked right by rules');
    assert.equal(marked.record.localReader.read, true);
    assert.equal(marked.record.localReader.label, 'Read by local AI · Qwen3.5 2B Q4');
    assert.ok(!(marked.record.marker && marked.record.marker.mode === 'ai'), 'local reader did not mark by AI');
    assert.match(marked.record.why || '', /current squared x resistance/i, 'mark-scheme explanation is still shown');

    // If the reader returns something wrong, rules still reject it: the model never decides marks.
    LocalReader.readTyped = async function () {
      return { ok: true, text: 'P = I R^2', confidence: 96, unsure: false, explanation: 'I read P equals I R squared.', label: 'Read by local AI · Qwen3.5 2B Q4', engine: 'Local AI reader' };
    };
    const wrong = await svc.markWhiteboard({ answerText: 'P = I R^2' });
    assert.equal(wrong.record.correct, false, 'rules reject wrong formula even when read by local AI');
    assert.equal(wrong.record.localReader.read, true);
    assert.ok(svc.engine.state.settings.ai.localRead !== undefined);
  } finally {
    LocalReader.probe = realProbe;
    LocalReader.readTyped = realReadTyped;
    if (svc) { try { svc._stopTimer(); } catch (e) {} }
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('Round 27 playtest check: English Language evaluating-texts Ask tutor explains from the start and local settings migrate safely', () => {
  const AskTutor = require('../../src/core/ask-tutor');
  const lesson = Lesson.cleanLesson(Bank.allLessons().find(function (l) { return l.id === 'english-language-course-evaluating-texts'; }), { source: 'builtin' });
  const ans = AskTutor.ask('I do not understand this at all, please explain from the start', lesson, { stage: 'teach', stepIndex: 0 });
  assert.equal(ans.ok, true, 'Ask tutor answers on the evaluating-texts lesson');
  assert.equal(ans.kind, 'explanation');
  assert.match(ans.answer, /We are on step 1/i);
  const eng = new Engine({ schema: 1, settings: { ai: { provider: '', model: '' } } }, NOW);
  assert.equal(eng.state.settings.ai.localRead, false, 'old settings default local reader off');
  assert.equal(eng.state.settings.ai.localModel, 'qwen3.5-2b-q4');
  assert.equal(eng.state.settings.ai.localContext, 2048);
  eng.updatePreferences({ ai: { localRead: true, localModel: 'qwen2.5:7b', localContext: 99999 } }, NOW + 1);
  assert.equal(eng.state.settings.ai.localModel, 'qwen3.5-2b-q4', 'preferences reject a 7B+ local model');
  assert.equal(eng.state.settings.ai.localContext, 4096, 'preferences clamp local context');
});
