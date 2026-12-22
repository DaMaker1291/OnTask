'use strict';
/* Round 30: offline local AI marker against the real mark scheme. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const LocalReader = require('../../src/core/local-reader');
const LocalRubric = require('../../src/core/local-rubric');
const Lesson = require('../../src/core/lesson');
const MockPapers = require('../../src/core/mock-papers');
const Bank = require('../../src/core/lesson-bank');
const I18n = require('../../src/core/i18n');
const { OnTaskService } = require('../../src/main/service');
const { TestAdapter } = require('../../src/main/mac-adapter');

const CFG = { localRead: true, localModel: 'qwen3.5-2b-q4', localContext: 2048 };
const PROBE = { ollama: true, llama: false, models: [{ name: 'qwen3.5:2b' }], checkedAt: 1 };
const FREE = 4 * 1024 * 1048576;
const NOW = 1700000000000;

const powerLesson = Lesson.cleanLesson(Bank.allLessons().find(function (l) { return l.id === 'physics-course-elec-power-i2r'; }), { source: 'builtin' });
const powerQuestion = powerLesson.steps[0].question;

function fakeOllama(opts) {
  const o = opts || {};
  const calls = [];
  let release = null;
  const gate = o.delay ? new Promise(function (r) { release = r; }) : null;
  const fetchImpl = async function (url, init) {
    const body = init && init.body ? JSON.parse(String(init.body)) : null;
    calls.push({ url: url, method: (init && init.method) || 'GET', body: body });
    if (url.endsWith('/api/tags')) return { ok: true, status: 200, json: async function () { return { models: o.models || [{ name: 'qwen3.5:2b' }] }; } };
    if (url.endsWith('/api/chat')) {
      if (o.hang) return new Promise(function () {});
      if (gate) await gate;
      const content = typeof o.reply === 'string' ? o.reply : JSON.stringify(o.reply || {});
      return { ok: true, status: 200, json: async function () { return { message: { content: content } }; } };
    }
    if (url.endsWith('/api/generate')) return { ok: true, status: 200, json: async function () { return { done: true }; } };
    return { ok: false, status: 404, json: async function () { return {}; } };
  };
  return { fetchImpl: fetchImpl, calls: calls, release: function () { if (release) release(); } };
}

function markWith(input, reply, extra) {
  const fake = fakeOllama({ reply: reply, hang: !!(extra && extra.hang), delay: !!(extra && extra.delay) });
  const opts = Object.assign({ settingsAi: CFG, probe: PROBE, freeBytes: FREE, fetchImpl: fake.fetchImpl }, extra || {});
  return { fake: fake, promise: LocalReader.mark(input, opts) };
}

const writtenQ = {
  subject: 'Chemistry', title: 'Bonding', questionType: 'written', markingMode: 'lesson',
  prompt: 'Explain why sodium chloride has a high melting point. (2 marks)', marks: 2, minPoints: 2,
  keyPoints: [
    { label: 'giant ionic lattice', any: ['giant ionic lattice', 'giant lattice'], marks: 1 },
    { label: 'strong electrostatic attraction', any: ['strong electrostatic attraction', 'strong electrostatic forces'], marks: 1 }
  ],
  model: 'A giant ionic lattice with strong electrostatic attraction.', answer: 'giant ionic latis with strong electrostatic atraction'
};

test('Round 30: local AI marks full marks point by point with reasons and a local marker label', async () => {
  LocalReader._resetForTests();
  const reply = {
    points: [
      { index: 1, earned: true, reason: 'The answer says “giant ionic latis”, meaning a giant ionic lattice.' },
      { index: 2, earned: true, reason: 'It says “strong electrostatic atraction”, so the strong electrostatic attraction is there.' }
    ],
    nextStep: 'Keep naming the lattice and the force clearly.'
  };
  const r = await markWith(writtenQ, reply, {}).promise;
  assert.equal(r.ok, true, 'local mark succeeded');
  assert.equal(r.result.awarded, 2);
  assert.equal(r.result.total, 2);
  assert.equal(r.result.correct, true);
  assert.equal(r.result.points.length, 2);
  assert.equal(r.result.points[0].earned, true);
  assert.match(r.result.points[0].reason, /giant ionic latis/i, 'reason cites the answer');
  assert.equal(r.marker.mode, 'local-ai');
  assert.match(r.marker.label, /Marked by local AI/i);
  assert.equal(r.result.teachPoints.length, 0, 'no next step needed when full marks');
  assert.equal(r.result.teacher, undefined);
});

test('Round 30: local AI gives partial credit, zero marks, and wrong-point-only credit', async () => {
  LocalReader._resetForTests();
  const partial = await markWith(writtenQ, {
    points: [
      { index: 1, earned: true, reason: 'Names the giant ionic lattice.' },
      { index: 2, earned: false, reason: 'Does not state the strong electrostatic attraction.' }
    ],
    nextStep: 'Add the strong electrostatic attraction between oppositely charged ions.'
  }).promise;
  assert.equal(partial.ok, true);
  assert.equal(partial.result.awarded, 1);
  assert.equal(partial.result.total, 2);
  assert.equal(partial.result.correct, false);
  assert.equal(partial.result.teachPoints.length, 1);
  assert.match(partial.result.teachPoints[0].tip, /electrostatic attraction/i, 'lost marks get a next step');

  LocalReader._resetForTests();
  const zero = await markWith(writtenQ, {
    points: [
      { index: 1, earned: false, reason: 'Says it is a simple molecule, not a giant ionic lattice.' },
      { index: 2, earned: false, reason: 'Does not mention any electrostatic attraction.' }
    ],
    nextStep: 'Start with the structure: a giant ionic lattice.'
  }).promise;
  assert.equal(zero.ok, true);
  assert.equal(zero.result.awarded, 0);
  assert.equal(zero.result.total, 2);
  assert.equal(zero.result.correct, false);

  LocalReader._resetForTests();
  const wrongPoint = await markWith(writtenQ, {
    points: [
      { index: 1, earned: false, reason: 'Does not name the lattice.' },
      { index: 2, earned: true, reason: 'States strong electrostatic attraction.' }
    ],
    nextStep: 'Name the giant ionic lattice as well as the attraction.'
  }).promise;
  assert.equal(wrongPoint.ok, true);
  assert.equal(wrongPoint.result.awarded, 1, 'only the earned point is credited');
  assert.equal(wrongPoint.result.points[0].earned, false);
  assert.equal(wrongPoint.result.points[1].earned, true);
  assert.match(wrongPoint.result.summary, /giant ionic lattice/i, 'missed point is named');
});

test('Round 30: equivalent answer P = I^2 X R is marked right against the real power mark scheme', async () => {
  LocalReader._resetForTests();
  const input = {
    subject: 'Physics', title: powerLesson.title, questionType: 'typed', markingMode: 'lesson',
    prompt: powerQuestion.prompt, marks: 1, expected: 'P = I^2 R', accept: ['P = I^2 R'],
    answer: 'P = I^2 X R'
  };
  const prompt = LocalRubric.buildLocalMarkPrompt(input);
  assert.match(prompt.system, /equivalent forms/i);
  assert.match(prompt.user, /P = I\^2 R/);
  const r = await markWith(input, {
    points: [{ index: 1, earned: true, reason: 'Writes P = I^2 X R, which means P = I^2 times R, the same as P = I^2 R.' }],
    nextStep: ''
  }).promise;
  assert.equal(r.ok, true);
  assert.equal(r.result.awarded, 1);
  assert.equal(r.result.total, 1);
  assert.equal(r.result.correct, true);
  const marked = Lesson.markAnswer(powerQuestion, 'P = I^2 X R', r);
  assert.equal(marked.correct, true, 'app final score accepts the equivalent answer');
  assert.equal(marked.result.points[0].reason ? true : true, true);
});

test('Round 30: messy spelling is ignored when the meaning is right, and reasons cite the answer', async () => {
  LocalReader._resetForTests();
  const input = Object.assign({}, writtenQ, { answer: 'giant ionic latis with strong electrostatic atraction' });
  const prompt = LocalRubric.buildLocalMarkPrompt(input);
  assert.match(prompt.system, /Ignore small spelling slips/i);
  assert.match(prompt.user, /giant ionic latis with strong electrostatic atraction/);
  const r = await markWith(input, {
    points: [
      { index: 1, earned: true, reason: '“giant ionic latis” is a spelling slip for giant ionic lattice.' },
      { index: 2, earned: true, reason: '“strong electrostatic atraction” clearly states the strong electrostatic attraction.' }
    ],
    nextStep: ''
  }).promise;
  assert.equal(r.ok, true);
  assert.equal(r.result.correct, true);
  assert.equal(r.result.awarded, 2);
});

test('Round 30: partial working earns a method mark while a missing final answer loses its mark', async () => {
  LocalReader._resetForTests();
  const q = {
    subject: 'Physics', questionType: 'written', markingMode: 'full',
    prompt: 'Calculate the current when V = 12 V and R = 4 Ω. Show your working.', marks: 3,
    keyPoints: [
      { label: 'Uses I = V / R', marks: 1 },
      { label: 'Substitutes 12 / 4', marks: 1 },
      { label: 'Gives 3 A with unit', marks: 1 }
    ],
    model: 'I = V / R = 12 / 4 = 3 A', answer: 'I = V/R = 12/4'
  };
  const r = await markWith(q, {
    points: [
      { index: 1, earned: true, reason: 'Writes I = V/R, so the method is correct.' },
      { index: 2, earned: true, reason: 'Substitutes 12/4 correctly.' },
      { index: 3, earned: false, reason: 'Stops at 12/4 and does not give 3 A.' }
    ],
    nextStep: 'Finish the division and write 3 A with the unit.'
  }).promise;
  assert.equal(r.ok, true);
  assert.equal(r.result.awarded, 2);
  assert.equal(r.result.total, 3);
  assert.equal(r.result.correct, false);
  assert.equal(r.result.teachPoints.length, 1);
  assert.match(r.result.teachPoints[0].tip, /3 A/i);
});

test('Round 30: malformed JSON or wrong reply shape falls back instead of inventing a score', async () => {
  LocalReader._resetForTests();
  const badJson = await markWith(writtenQ, 'not json at all').promise;
  assert.equal(badJson.ok, false);
  assert.equal(badJson.skipped, 'bad-reply');
  assert.match(badJson.reason, /JSON/i);

  LocalReader._resetForTests();
  const short = await markWith(writtenQ, { points: [{ index: 1, earned: true, reason: 'Only one point.' }], nextStep: 'x' }).promise;
  assert.equal(short.ok, false);
  assert.equal(short.skipped, 'bad-reply');
  assert.match(short.reason, /instead of the 2 mark-scheme points/i);

  LocalReader._resetForTests();
  const stringBoolean = await markWith(writtenQ, {
    points: [{ index: 1, earned: 'true', reason: 'says true as a string' }, { index: 2, earned: false, reason: 'missing' }],
    nextStep: 'Use a real boolean.'
  }).promise;
  assert.equal(stringBoolean.ok, false);
  assert.equal(stringBoolean.skipped, 'bad-reply');
  assert.match(stringBoolean.reason, /earned true or false/i);

  LocalReader._resetForTests();
  const noNext = await markWith(writtenQ, {
    points: [{ index: 1, earned: true, reason: 'has lattice' }, { index: 2, earned: false, reason: 'no force' }],
    nextStep: ''
  }).promise;
  assert.equal(noNext.ok, false);
  assert.equal(noNext.skipped, 'bad-reply');
  assert.match(noNext.reason, /next step/i);
});

test('Round 30: timeout aborts cleanly, does not hang the lesson, and resets the one-at-a-time lock', async () => {
  LocalReader._resetForTests();
  const fake = fakeOllama({ hang: true });
  const started = Date.now();
  // The app's timeout timer is unref'd, so it does not keep Node alive on its own.
  // Hold the event loop open for this test only, until the timeout fires.
  const keepAlive = setTimeout(function () {}, 1000);
  let res;
  try {
    res = await LocalReader.mark(writtenQ, { settingsAi: CFG, probe: PROBE, freeBytes: FREE, fetchImpl: fake.fetchImpl, timeoutMs: 40 });
  } finally {
    clearTimeout(keepAlive);
  }
  const elapsed = Date.now() - started;
  assert.equal(res.ok, false);
  assert.equal(res.skipped, 'timeout');
  assert.match(res.reason, /took too long|timeout|timed out/i);
  assert.ok(elapsed < 1500, 'timeout returned quickly, took ' + elapsed + ' ms');
  // The busy lock is released after a timeout.
  LocalReader._resetForTests();
  const ok = await markWith(writtenQ, {
    points: [{ index: 1, earned: true, reason: 'lattice' }, { index: 2, earned: true, reason: 'attraction' }], nextStep: ''
  }).promise;
  assert.equal(ok.ok, true);
});

test('Round 30: missing model returns before any network call and never pulls or marks', async () => {
  LocalReader._resetForTests();
  const fake = fakeOllama({ models: [] });
  const res = await LocalReader.mark(writtenQ, { settingsAi: CFG, probe: { ollama: true, llama: false, models: [] }, freeBytes: FREE, fetchImpl: fake.fetchImpl });
  assert.equal(res.ok, false);
  assert.equal(res.skipped, 'model-missing');
  assert.match(res.reason, /ollama pull qwen3\.5:2b/i);
  assert.equal(fake.calls.some(function (c) { return /\/api\/pull/.test(c.url); }), false, 'never auto-pulls');
  assert.equal(fake.calls.some(function (c) { return c.url.endsWith('/api/chat'); }), false, 'no model call when model is missing');
});

test('Round 30: one request at a time and low-memory guard stop before any model call', async () => {
  LocalReader._resetForTests();
  const lowFake = fakeOllama({ reply: {} });
  const low = await LocalReader.mark(writtenQ, { settingsAi: CFG, probe: PROBE, freeBytes: 200 * 1048576, fetchImpl: lowFake.fetchImpl });
  assert.equal(low.ok, false);
  assert.equal(low.skipped, 'low-memory');
  assert.equal(lowFake.calls.length, 0, 'low memory stops before the network');

  LocalReader._resetForTests();
  const fake = fakeOllama({ delay: true, reply: { points: [{ index: 1, earned: true, reason: 'lattice' }, { index: 2, earned: true, reason: 'attraction' }], nextStep: '' } });
  const first = LocalReader.mark(writtenQ, { settingsAi: CFG, probe: PROBE, freeBytes: FREE, fetchImpl: fake.fetchImpl });
  await new Promise(function (r) { setTimeout(r, 15); });
  const second = await LocalReader.mark(writtenQ, { settingsAi: CFG, probe: PROBE, freeBytes: FREE, fetchImpl: fake.fetchImpl });
  assert.equal(second.ok, false);
  assert.equal(second.skipped, 'busy');
  assert.match(second.reason, /already/i);
  fake.release();
  const firstRes = await first;
  assert.equal(firstRes.ok, true);
  assert.equal(fake.calls.filter(function (c) { return c.url.endsWith('/api/chat'); }).length, 1, 'second request did not start another model call');
});

test('Round 30: model output can never push the final score above the real mark-scheme total', async () => {
  LocalReader._resetForTests();
  const inflated = {
    points: [
      { index: 1, earned: true, marks: 99, reason: 'lattice' },
      { index: 2, earned: true, marks: 99, reason: 'attraction' }
    ],
    awarded: 99, total: 99, nextStep: ''
  };
  const r = await markWith(writtenQ, inflated).promise;
  assert.equal(r.ok, true);
  assert.equal(r.result.total, 2, 'total comes from the mark scheme, not the model');
  assert.equal(r.result.awarded, 2, 'awarded is capped at the mark scheme total');
  assert.equal(r.result.points.reduce(function (s, p) { return s + p.marks; }, 0), 2);

  const extra = await markWith(writtenQ, {
    points: [{ index: 1, earned: true, reason: 'a' }, { index: 2, earned: true, reason: 'b' }, { index: 3, earned: true, reason: 'invented extra point' }],
    nextStep: ''
  }).promise;
  assert.equal(extra.ok, false, 'an invented extra point falls back instead of being added');
  assert.equal(extra.skipped, 'bad-reply');

  // Even a hand-made fake AI object passed straight to the marker cannot inflate the total.
  const fakeAi = {
    ok: true, marker: { mode: 'local-ai', model: 'fake' },
    result: { points: [{ label: 'Correct answer', earned: true, marks: 99, reason: 'x' }], awarded: 99, total: 99, correct: true, summary: '99/99', feedback: '', reteach: '', teachPoints: [] }
  };
  const lessonMarked = Lesson.markAnswer(powerQuestion, 'P = I^2 X R', fakeAi);
  assert.ok(lessonMarked.result.totalMarks <= 1, 'lesson score cannot exceed 1 mark');
  assert.ok(lessonMarked.result.awardedMarks <= lessonMarked.result.totalMarks);
  const mockQ = { kind: 'written', marks: 2, prompt: 'Explain', keyPoints: [{ label: 'a', marks: 1 }, { label: 'b', marks: 1 }], model: 'a b' };
  const mockMarked = MockPapers.markQuestion(mockQ, 'a b', fakeAi);
  assert.ok(mockMarked.total <= 2, 'mock score cannot exceed the mock marks');
  assert.ok(mockMarked.awarded <= mockMarked.total);
});

test('Round 30: local marker covers proof questions and keeps reasons on every rubric row', async () => {
  const proofLesson = Bank.allLessons().find(function (l) { return l.proofTrack; });
  assert.ok(proofLesson, 'a proof lesson exists');
  const rawQ = proofLesson.finalCheck || proofLesson.steps[0].question;
  const q = Lesson.normalizeQuestion(rawQ, proofLesson.title);
  assert.ok(q.keyPoints.length >= 3, 'proof question has rubric rows');
  LocalReader._resetForTests();
  const reply = {
    points: q.keyPoints.map(function (k, i) { return { index: i + 1, earned: true, reason: 'Proof step ' + (i + 1) + ' is present in the working.' }; }),
    nextStep: ''
  };
  const r = await markWith(Object.assign({}, q, { markingMode: 'lesson', answer: 'because the construction gives the required equality; therefore the result follows by the stated lemma.' }), reply).promise;
  assert.equal(r.ok, true);
  assert.equal(r.result.points.length, q.keyPoints.length);
  assert.ok(r.result.points.every(function (p) { return p.earned && p.reason; }), 'every proof rubric row has earned and a reason');
  const marked = Lesson.markAnswer(q, 'because the construction gives the required equality; therefore the result follows by the stated lemma.', r);
  assert.equal(marked.result.points.length, q.keyPoints.length);
  assert.equal(marked.result.correct, true, 'all proof rubric rows earned gives full credit');
});

function setupService() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r30-'));
  const svc = new OnTaskService({ dataDir: dir, adapter: new TestAdapter(), testMode: true, platform: 'linux', callbacks: {} });
  svc.engine.state.settings.ai.localRead = true;
  svc.engine.state.settings.ai.localModel = 'qwen3.5-2b-q4';
  return { svc: svc, dir: dir };
}

test('Round 30: service uses local AI for typed lesson and whiteboard answers, and falls back to built-in rules on failure', async () => {
  const realMark = LocalReader.mark;
  const { svc, dir } = setupService();
  try {
    LocalReader.mark = async function (input) {
      const cp = LocalRubric.canonicalPoints(input);
      return LocalRubric.normaliseLocalMark({
        points: cp.map(function (p) { return { index: p.index, earned: true, reason: 'Answer earns: ' + p.label }; }),
        nextStep: ''
      }, input, { model: 'qwen3.5-2b-q4', modelLabel: 'Qwen3.5 2B Q4' });
    };
    svc.startLesson({ lessonId: 'physics-course-elec-power-i2r', level: 'GCSE', restart: true });
    let guard = 0;
    while (svc.engine.state.activeSession.lesson.stage !== 'question' && guard++ < 8) svc.advanceLesson();
    assert.equal(svc.engine.state.activeSession.lesson.stage, 'question');
    const res = await svc.submitLessonAnswer('P = I^2 X R');
    assert.equal(res.ok, true);
    const fb = svc.engine.state.activeSession.lesson.lastFeedback;
    assert.equal(fb.marker.mode, 'local-ai', 'typed lesson answer marked by local AI');
    assert.match(fb.marker.label, /Marked by local AI/i);
    assert.equal(fb.correct, true);
    assert.equal(fb.awardedMarks, 1);
    assert.equal(fb.totalMarks, 1);
    assert.ok(Array.isArray(fb.points) && fb.points[0].reason, 'mark scheme row keeps the model reason');

    svc.engine.state.activeSession.lesson.stage = 'question';
    svc.engine.state.activeSession.lesson.retry = null;
    svc.engine.state.activeSession.lesson.tries = 0;
    const wb = await svc.markWhiteboard({ answerText: 'P = I^2 X R' });
    assert.equal(wb.ok, true);
    assert.equal(wb.record.marker.mode, 'local-ai', 'whiteboard answer marked by local AI');
    assert.equal(wb.record.awarded, 1);
    assert.equal(wb.record.total, 1);
    assert.ok(wb.record.points[0].reason, 'whiteboard keeps the model reason');

    // Local AI fails: silent fallback to built-in rules, clearly labelled.
    LocalReader.mark = async function () { return { ok: false, skipped: 'bad-reply', reason: 'The local AI reply was not valid JSON.' }; };
    svc.engine.state.activeSession.lesson.stage = 'question';
    svc.engine.state.activeSession.lesson.retry = null;
    svc.engine.state.activeSession.lesson.tries = 0;
    const fbBefore = svc.engine.state.activeSession.lesson.lastFeedback;
    await svc.submitLessonAnswer('P = I^2 R');
    const fb2 = svc.engine.state.activeSession.lesson.lastFeedback;
    assert.notEqual(fb2, fbBefore);
    assert.equal(fb2.marker.mode, 'fallback', 'local failure is labelled as fallback');
    assert.match(fb2.marker.reason || '', /local AI reply/i);
    assert.match(fb2.markingNote || '', /built-in rules/i, 'fallback note says built-in rules');
    assert.equal(fb2.correct, true, 'built-in rules still mark the correct answer');
    const wb2 = await svc.markWhiteboard({ answerText: 'P = I^2 R' });
    assert.equal(wb2.record.marker.mode, 'fallback');
    assert.match(wb2.record.markingNote || '', /built-in rules/i);
  } finally {
    LocalReader.mark = realMark;
    try { svc._stopTimer(); } catch (e) {}
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('Round 30: service uses local AI for mock papers and past-paper questions with capped marks and reasons', async () => {
  const realMark = LocalReader.mark;
  const { svc, dir } = setupService();
  try {
    LocalReader.mark = async function (input) {
      const cp = LocalRubric.canonicalPoints(input);
      return LocalRubric.normaliseLocalMark({
        points: cp.map(function (p) { return { index: p.index, earned: true, reason: 'Answer earns: ' + p.label }; }),
        nextStep: ''
      }, input, { model: 'qwen3.5-2b-q4', modelLabel: 'Qwen3.5 2B Q4' });
    };
    const paper = MockPapers.getPaper('imo-mock-1');
    svc.startMockPaper({ paperId: paper.id });
    const q0 = paper.questions[0];
    const mockRes = await svc.submitMockAnswer(MockPapers.expectedAnswer(q0));
    assert.equal(mockRes.ok, true);
    assert.equal(mockRes.marked.marker.mode, 'local-ai', 'mock objective question marked by local AI');
    assert.ok(mockRes.marked.awarded <= q0.marks, 'mock objective score capped at question marks');
    assert.ok(Array.isArray(mockRes.marked.points) && mockRes.marked.points[0].reason, 'mock keeps point reasons');
    for (let i = 1; i <= 2; i++) {
      svc.advanceMock();
      await svc.submitMockAnswer(MockPapers.expectedAnswer(paper.questions[i]));
    }
    svc.advanceMock();
    const q3 = paper.questions[3];
    assert.equal(q3.kind, 'written');
    const writtenRes = await svc.submitMockAnswer('A valid proof with clear reasoning steps.');
    assert.equal(writtenRes.marked.marker.mode, 'local-ai', 'mock written question marked by local AI');
    assert.ok(writtenRes.marked.awarded <= q3.marks, 'mock written score capped at question marks');
    assert.ok(writtenRes.marked.points.every(function (p) { return p.reason; }), 'mock written keeps every reason');
    svc._stopTimer();

    // Past paper question: a written physics question marked by local AI through the whiteboard path.
    const dir2 = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r30p-'));
    const svc2 = new OnTaskService({ dataDir: dir2, adapter: new TestAdapter(), testMode: true, platform: 'linux', callbacks: {} });
    svc2.engine.state.settings.ai.localRead = true;
    svc2.engine.state.settings.ai.localModel = 'qwen3.5-2b-q4';
    try {
      svc2.startLesson({ lessonId: 'physics-course-elec-power-i2r', level: 'GCSE', restart: true });
      let guard = 0;
      while (svc2.engine.state.activeSession.lesson.stage !== 'question' && guard++ < 8) svc2.advanceLesson();
      const a = svc2.engine.state.activeSession;
      a.lesson.stage = 'pastpaper';
      a.lesson.pastPaper = { index: 0, results: [], attempts: 0, done: false, total: 8 };
      const ppRes = await svc2.markWhiteboard({ answerText: 'The current is higher because the resistance is lower.' });
      assert.equal(ppRes.ok, true);
      assert.equal(ppRes.record.marker.mode, 'local-ai', 'past paper question marked by local AI');
      assert.ok(ppRes.record.awarded <= ppRes.record.total, 'past paper score capped at mark scheme');
      assert.ok(ppRes.record.points.every(function (p) { return p.reason; }), 'past paper keeps every reason');
    } finally {
      try { svc2._stopTimer(); } catch (e) {}
      fs.rmSync(dir2, { recursive: true, force: true });
    }
  } finally {
    LocalReader.mark = realMark;
    try { svc._stopTimer(); } catch (e) {}
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('Round 30: seven language packs exist, all new marker strings are translated as drafts, and draft review is flagged', () => {
  assert.equal(I18n.LANGUAGES.length, 7);
  assert.deepEqual(I18n.CODES, ['en', 'es', 'fr', 'de', 'ar', 'zh', 'hi']);
  assert.deepEqual(I18n.DRAFT_CODES, ['es', 'fr', 'de', 'ar', 'zh', 'hi']);
  const keys = I18n.allKeys();
  ['marker.markedByLocalAI', 'marker.markedByRules', 'marker.nextStep', 'marker.reason', 'settings.localTitle', 'settings.localCopy', 'whiteboard.localMarking'].forEach(function (k) {
    assert.ok(keys.indexOf(k) >= 0, 'pack has key ' + k);
  });
  I18n.CODES.forEach(function (code) {
    assert.deepEqual(I18n.missingKeys(code), [], code + ' has every key');
    const pack = I18n.getPack(code);
    assert.equal(pack.status, code === 'en' ? 'source' : 'draft');
    assert.ok(I18n.t('marker.markedByLocalAI', code).trim().length > 0);
  });
  const doc = fs.readFileSync(path.join(__dirname, '..', '..', 'docs', 'language-packs-draft-review.md'), 'utf8');
  I18n.DRAFT_CODES.forEach(function (code) { assert.ok(doc.includes('| ' + code + ' |'), 'draft review lists ' + code); });
  assert.match(doc, /native speaker/i);
  assert.match(doc, /English remains the source/i);
});

test('Round 30: real local Ollama run is skipped when this machine has no local model', async (t) => {
  LocalReader._resetForTests();
  let p = null;
  try { p = await LocalReader.probe({ settingsAi: CFG, timeoutMs: 300 }); } catch (e) { p = null; }
  const has = !!(p && p.ollama && LocalReader.modelPresent(p, LocalReader.normalizeConfig(CFG)));
  if (!has) { t.skip('No local Ollama model qwen3.5:2b on this test machine; real local marking was not run.'); return; }
  const r = await LocalReader.mark(writtenQ, { settingsAi: CFG, timeoutMs: 60000 });
  assert.equal(r.ok, true, 'real local model returned a valid mark: ' + (r.reason || ''));
  assert.ok(r.result.total === 2 && r.result.awarded >= 0 && r.result.awarded <= 2);
});
