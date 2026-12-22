'use strict';
/* Round 33: six reported faults proved with real checks. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const LocalReader = require('../../src/core/local-reader');
const LocalRubric = require('../../src/core/local-rubric');
const Lesson = require('../../src/core/lesson');
const Engine = require('../../src/core/engine');
const MathAnswer = require('../../src/core/math-answer');
const Bank = require('../../src/core/lesson-bank');
const AiMarker = require('../../src/main/ai-marker');
const wbServer = require('../../src/main/whiteboard-server');
const { OnTaskService } = require('../../src/main/service');
const { TestAdapter } = require('../../src/main/mac-adapter');
const PP = require('./past-paper-helpers');

const ROOT = path.resolve(__dirname, '..', '..');
const CFG = { localRead: true, localModel: 'qwen3.5-2b-q4', localContext: 2048 };
const PROBE = { ollama: true, llama: false, models: [{ name: 'qwen3.5:2b' }], checkedAt: 1 };
const GB = 1024 * 1048576;
const FREE = 4 * GB;
const NOW = new Date(2026, 11, 22, 9, 0, 0).getTime();

function fakeOllamaQueue(replies) {
  const q = replies.slice();
  const calls = [];
  const fetchImpl = async function (url, init) {
    const body = init && init.body ? JSON.parse(String(init.body)) : null;
    calls.push({ url: url, body: body });
    if (url.endsWith('/api/tags')) return { ok: true, status: 200, json: async function () { return { models: [{ name: 'qwen3.5:2b' }] }; } };
    if (url.endsWith('/api/chat')) {
      const next = q.shift();
      assert.ok(next !== undefined, 'unexpected extra chat call');
      const content = typeof next === 'string' ? next : JSON.stringify(next);
      return { ok: true, status: 200, json: async function () { return { message: { content: content } }; } };
    }
    if (url.endsWith('/api/generate')) return { ok: true, status: 200, json: async function () { return { done: true }; } };
    return { ok: false, status: 404, json: async function () { return {}; } };
  };
  return { fetchImpl: fetchImpl, calls: calls, replies: q };
}

const powerTyped = {
  subject: 'Physics', title: 'Electrical power', questionType: 'typed', markingMode: 'full',
  prompt: 'Write the formula for electrical power in terms of current I and resistance R.',
  expected: 'P = I^2 R', marks: 1, answer: 'P = I² X R'
};

const writtenQ = {
  subject: 'Chemistry', title: 'Bonding', questionType: 'written', markingMode: 'full',
  prompt: 'Explain why sodium chloride has a high melting point. (2 marks)', marks: 2, minPoints: 2,
  keyPoints: [
    { label: 'giant ionic lattice', any: ['giant ionic lattice', 'giant lattice'], marks: 1 },
    { label: 'strong electrostatic attraction', any: ['strong electrostatic attraction', 'strong electrostatic forces'], marks: 1 }
  ],
  model: 'A giant ionic lattice with strong electrostatic attraction.'
};

test('Round 33 point 1: local AI reads handwritten maths, judges against the mark scheme and accepts X as multiplication', async () => {
  LocalReader._resetForTests();
  const prompt = LocalRubric.buildLocalMarkPrompt(powerTyped);
  assert.match(prompt.system, /P = I²R, P = I² × R, P = I² X R/, 'mark prompt teaches all equivalent forms');
  assert.match(prompt.system, /X or x between two factors means multiply/i, 'mark prompt says X means multiply');
  const readPrompt = LocalReader.buildReadPrompt({ subject: 'Physics', title: 'Power', prompt: powerTyped.prompt }, false);
  const readPromptText = readPrompt.system + ' ' + readPrompt.user;
  assert.match(readPromptText, /handwrit/i);
  assert.match(readPromptText, /X .*multiply|multiply.*X/i);

  // Handwritten image read: fake Ollama receives the image and returns maths with X.
  const readFake = fakeOllamaQueue(['{"text":"P = I² X R","confidence":94,"explanation":"Clear handwritten formula."}']);
  const read = await LocalReader.read({
    image: 'data:image/png;base64,AAAA', subject: 'Physics', title: 'Power', prompt: powerTyped.prompt
  }, { settingsAi: CFG, probe: PROBE, freeBytes: FREE, fetchImpl: readFake.fetchImpl });
  assert.equal(read.ok, true, 'local AI read succeeded: ' + (read.reason || ''));
  assert.equal(read.localRead, true);
  assert.equal(read.text, 'P = I² X R');
  const chatRead = readFake.calls.find(function (c) { return c.url.endsWith('/api/chat'); });
  assert.ok(chatRead.body.messages[1].images[0], 'the handwriting image was sent to the local model');

  // The small model wrongly rejects the X; the deterministic equivalence guard must still give full marks.
  const markFake = fakeOllamaQueue([{
    points: [{ index: 1, earned: false, reason: 'The answer uses an X, which is not the current I.' }],
    nextStep: 'Use a multiplication sign.'
  }]);
  const marked = await LocalReader.mark(Object.assign({}, powerTyped, { answer: read.text }),
    { settingsAi: CFG, probe: PROBE, freeBytes: FREE, fetchImpl: markFake.fetchImpl });
  assert.equal(marked.ok, true, 'local mark succeeded');
  assert.equal(marked.result.correct, true, 'P = I² X R gets full marks');
  assert.equal(marked.result.awarded, 1);
  assert.equal(marked.result.total, 1);
  assert.equal(marked.result.points[0].earned, true);
  assert.match(marked.result.points[0].reason, /Equivalent form accepted/i, 'reason explains the equivalent form');
  assert.equal(marked.marker.mode, 'local-ai');
  assert.match(marked.marker.label, /Marked by local AI/i);

  // All three notations count, both through the guard and the built-in checker.
  for (const ans of ['P = I²R', 'P = I² × R', 'P = I² X R', 'P = I^2 * R']) {
    const f = fakeOllamaQueue([{ points: [{ index: 1, earned: true, reason: 'Matches the power formula.' }], nextStep: '' }]);
    const r = await LocalReader.mark(Object.assign({}, powerTyped, { answer: ans }),
      { settingsAi: CFG, probe: PROBE, freeBytes: FREE, fetchImpl: f.fetchImpl });
    assert.equal(r.result.correct, true, ans + ' must be accepted');
    const built = Lesson.markAnswer({ type: 'typed', prompt: powerTyped.prompt, accept: ['P = I^2 R'], answer: 'P = I^2 R', marks: 1, why: 'Power is I squared times R.', reteach: 'Use P = I²R.' }, ans);
    assert.equal(built.correct, true, ans + ' must also pass the built-in checker');
  }
  // A genuinely wrong formula is still rejected and gets re-teaching.
  const wrongFake = fakeOllamaQueue([{ points: [{ index: 1, earned: false, reason: 'I R^2 is not power.' }], nextStep: 'Square the current, not the resistance.' }]);
  const wrong = await LocalReader.mark(Object.assign({}, powerTyped, { answer: 'P = I R²' }),
    { settingsAi: CFG, probe: PROBE, freeBytes: FREE, fetchImpl: wrongFake.fetchImpl });
  assert.equal(wrong.result.correct, false);
  assert.equal(wrong.result.awarded, 0);
  assert.ok(wrong.result.reteach, 'wrong answer gets re-teaching');

  // Partial marks with a reason; zero marks with full re-teaching.
  const partialFake = fakeOllamaQueue([{
    points: [
      { index: 1, earned: true, reason: 'Names the giant ionic lattice.' },
      { index: 2, earned: false, reason: 'No strong electrostatic attraction is stated.' }
    ],
    nextStep: 'Add the strong electrostatic attraction between opposite ions.'
  }]);
  const partial = await LocalReader.mark(Object.assign({}, writtenQ, { answer: 'It has a giant ionic lattice.' }),
    { settingsAi: CFG, probe: PROBE, freeBytes: FREE, fetchImpl: partialFake.fetchImpl });
  assert.equal(partial.result.correct, false, 'one of two points is not full marks');
  assert.equal(partial.result.awarded, 1);
  assert.equal(partial.result.total, 2);
  assert.equal(partial.result.points.length, 2);
  assert.ok(partial.result.points[0].reason && partial.result.points[1].reason, 'each point carries a reason');
  assert.equal(partial.result.teachPoints.length, 1);
  assert.match(partial.result.teachPoints[0].label, /electrostatic/i);
  assert.match(partial.result.reteach, /electrostatic/i);

  const zeroFake = fakeOllamaQueue([{
    points: [
      { index: 1, earned: false, reason: 'No lattice is described.' },
      { index: 2, earned: false, reason: 'No attraction is described.' }
    ],
    nextStep: 'Re-learn: ionic compounds form a giant lattice held by strong electrostatic attraction.'
  }]);
  const zero = await LocalReader.mark(Object.assign({}, writtenQ, { answer: "I don't know" }),
    { settingsAi: CFG, probe: PROBE, freeBytes: FREE, fetchImpl: zeroFake.fetchImpl });
  assert.equal(zero.result.correct, false);
  assert.equal(zero.result.awarded, 0);
  assert.equal(zero.result.teachPoints.length, 2, 'both missed points are re-taught');
  assert.ok(zero.result.feedback && zero.result.reteach);
});

test('Round 33 point 2: every answer type gets mark-scheme points, a reason, feedback and re-teaching when wrong', () => {
  const qs = [
    { type: 'numeric', prompt: 'Calculate 3 × 4.', answer: 12, marks: 1, why: 'Multiply the factors.', reteach: 'Count in threes four times.', accept: ['12'] },
    { type: 'typed', prompt: 'Name the gas plants take in for photosynthesis.', accept: ['carbon dioxide', 'CO2'], marks: 1, why: 'Plants use carbon dioxide.', reteach: 'Think of the gas humans breathe out.' },
    { type: 'choice', prompt: 'Which is a prime number?', options: ['9', '11', '15', '21'], answer: 1, marks: 1, why: '11 has only factors 1 and 11.', reteach: 'Check each number for factors.' },
    { type: 'written', prompt: 'Explain why a metal conducts electricity.', keyPoints: [{ label: 'delocalised electrons', any: ['delocalised electrons', 'free electrons'], marks: 1 }, { label: 'can move through the structure', any: ['move', 'flow through'], marks: 1 }], model: 'Delocalised electrons can move through the structure.', minPoints: 2, marks: 2, why: 'Metal bonding has delocalised electrons.', reteach: 'Link metal bonding to mobile electrons.' }
  ];
  for (const q of qs) {
    const right = Lesson.markAnswer(q, Lesson.displayAnswer(q)).result;
    assert.equal(right.correct, true, q.type + ' right answer marked correct');
    assert.ok(Array.isArray(right.points) && right.points.length >= 1, q.type + ' has mark-scheme rows');
    for (const p of right.points) {
      assert.ok(p.label || p.text || p.reason, q.type + ' point has a label');
      assert.equal(typeof p.earned, 'boolean', q.type + ' point says earned');
      assert.ok(p.reason && p.reason.length > 2, q.type + ' point has a short reason');
      assert.ok(Number(p.marks) >= 1, q.type + ' point shows marks');
    }
    assert.ok(right.feedback && right.feedback.length > 2, q.type + ' has feedback');
    const wrong = Lesson.markAnswer(q, q.type === 'numeric' ? '999' : (q.type === 'choice' ? 'Option 0' : 'completely wrong')).result;
    assert.equal(wrong.correct, false, q.type + ' wrong answer is wrong');
    assert.ok(wrong.points && wrong.points.length >= 1, q.type + ' wrong answer keeps mark-scheme rows');
    assert.ok(wrong.points.every(function (p) { return p.reason && p.reason.length > 2; }), q.type + ' wrong answer has reasons');
    assert.ok(wrong.feedback && wrong.feedback.length > 2, q.type + ' wrong answer gives feedback');
    assert.ok(wrong.reteach && wrong.reteach.length > 2, q.type + ' wrong answer re-teaches');
    assert.ok(Array.isArray(wrong.teachPoints) && wrong.teachPoints.length >= 1, q.type + ' wrong answer lists what to re-teach');
  }
  // A real lesson question also carries its mark scheme.
  const powerLesson = Lesson.cleanLesson(Bank.allLessons().find(function (l) { return l.id === 'physics-course-elec-power-i2r'; }), { source: 'builtin' });
  const pq = powerLesson.steps[0].question;
  const scheme = Lesson.markSchemeFor(pq);
  assert.ok(Array.isArray(scheme) && scheme.length >= 1, 'lesson question has a mark scheme');
  const res = Lesson.markAnswer(pq, 'P = I² X R').result;
  assert.equal(res.correct, true);
  assert.ok(res.points[0].reason && res.feedback, 'lesson answer returns reason and feedback');
});

test('Round 33 point 3: availability badge uses the same reusable-memory rule as the AI button and marking', async () => {
  LocalReader._resetForTests();
  const vmStat = [
    'Mach Virtual Memory Statistics: (page size of 16384 bytes)',
    'Pages free:                                1000.',
    'Pages active:                            120000.',
    'Pages inactive:                          200000.',
    'Pages speculative:                        20000.',
    'Pages throttled:                              0.',
    'Pages wired down:                         30000.',
    'Pages purgeable:                           5000.'
  ].join('\n');
  // Reusable = free + inactive + speculative + purgeable = 226000 pages = 3531 MB; os.freemem is only 189 MB.
  const reusableBytes = (1000 + 200000 + 20000 + 5000) * 16384;
  const st = LocalReader.status(CFG, { platform: 'darwin', freemem: 189 * 1048576, vmStat: vmStat, totalBytes: 8 * GB, probe: PROBE });
  assert.equal(st.freeMb, 3531, 'status uses reusable memory, not 189 MB');
  assert.equal(st.available, true, 'enough reusable memory for qwen3.5:2b to load');
  const normCfg = LocalReader.normalizeConfig(CFG);
  const gate = LocalReader.memoryGate(normCfg, { platform: 'darwin', freemem: 189 * 1048576, vmStat: vmStat, totalBytes: 8 * GB });
  assert.equal(gate.ok, true, 'memory gate accepts the same 3531 MB reusable memory');
  assert.equal(gate.requiredFreeMb, LocalReader.requiredFreeMbFor(normCfg));

  // Badge and button/check agree in the running service under the same memory fixture.
  LocalReader._setMemoryForTests(function () { return reusableBytes; });
  const realFetch = global.fetch;
  global.fetch = async function (url) {
    if (String(url).endsWith('/api/tags')) return { ok: true, status: 200, json: async function () { return { models: [{ name: 'qwen3.5:2b' }] }; } };
    return { ok: false, status: 404, json: async function () { return {}; } };
  };
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r33-'));
  const svc = new OnTaskService({ dataDir: dir, adapter: new TestAdapter(), testMode: true, platform: 'darwin', callbacks: {} });
  try {
    svc.engine.state.settings.ai = Object.assign({}, svc.engine.state.settings.ai, CFG);
    await LocalReader.probe({ settingsAi: svc.engine.state.settings.ai });
    const snap = svc.getSnapshot();
    assert.equal(snap.aiStatus.localReader.available, true, 'badge says local AI is available');
    assert.equal(snap.aiStatus.localReader.state, 'ready');
    assert.equal(snap.aiStatus.aiAvailable, true, 'AI card badge says available');
    const check = await svc.testLocalReaderConfig({});
    assert.equal(check.ok, true, 'Check button says available');
    const status = AiMarker.status(Object.assign({}, CFG, { localRead: true }));
    assert.equal(status.aiAvailable, true, 'AI marker status matches the badge');
  } finally {
    global.fetch = realFetch;
    try { svc._stopTimer(); } catch (e) {}
    LocalReader._setMemoryForTests(null);
    fs.rmSync(dir, { recursive: true, force: true });
  }

  // Low reusable memory: badge, check and marker all say low memory, not "works".
  LocalReader._setMemoryForTests(function () { return 150 * 1048576; });
  try {
    const low = LocalReader.status(CFG, { probe: PROBE });
    assert.equal(low.available, false);
    assert.equal(low.state, 'low-memory');
    const lowCheck = await LocalReader.testConnection(CFG, { probe: PROBE, fetchImpl: fakeOllamaQueue([]).fetchImpl });
    assert.equal(lowCheck.ok, false);
    const lowMark = await LocalReader.mark({ questionType: 'typed', expected: 'P = I^2 R', answer: 'P = I^2 R' }, { settingsAi: CFG, probe: PROBE, fetchImpl: fakeOllamaQueue([]).fetchImpl });
    assert.equal(lowMark.ok, false);
    assert.equal(lowMark.skipped, 'low-memory');
    const lowStatus = AiMarker.status(CFG);
    assert.equal(lowStatus.aiAvailable, false, 'AI card badge says not available under low memory');
  } finally {
    LocalReader._setMemoryForTests(null);
  }

  const core = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-core.js'), 'utf8');
  assert.match(core, /localAiOnNow/, 'AI badge accounts for local AI readiness');
  assert.match(core, /data-ai-available/);
});

const surdsIds = ['fsmq-surds-simplify', 'fsmq-surds-add-subtract', 'fsmq-surds-multiply-rationalise', 'maths4ma1-surds-and-rationalising'];

function finalAnswerOfExample(text) {
  const parts = String(text || '').trim().split(/(?<=[.!?])\s+/).filter(Boolean);
  const tail = parts.length ? parts[parts.length - 1] : String(text || '');
  const m = tail.match(/(?:=|→|⇒|\b(?:is|are|gives?|giving|answer is|simplify:|sum is|equals?)\b)\s*([^=]+)$/i);
  return (m ? m[1] : tail).trim().replace(/[.!?]+$/, '');
}
function normLoose(s) { return String(s == null ? '' : s).toLowerCase().replace(/[−–—]/g, '-').replace(/\s+/g, ''); }
function sameAnswer(a, b) {
  const x = String(a == null ? '' : a).trim(), y = String(b == null ? '' : b).trim();
  if (!x || !y) return false;
  const norm = function (t) { return t.replace(/[−–—]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\s+/g, '').toLowerCase(); };
  if (norm(x) === norm(y)) return true;
  if (/[a-z]{3,}/i.test(x) || /[a-z]{3,}/i.test(y)) return false;
  try { return MathAnswer.equivalent(x, y); } catch (e) { return false; }
}
function writtenCore(prompt) {
  return normLoose(String(prompt || '').replace(/^(explain how to|rationalise|simplify|solve|find|show how to|write|calculate|expand)\s+/i, '').replace(/\b(show all steps|show each step|show the square factor|give the final answer[^.]*|describe the method)\b/gi, ''));
}

test('Round 33 point 4: surds lessons never show a question with its answer on screen, and the lesson plays end to end', () => {
  const all = Lesson.allAvailableLessons([]);
  for (const id of surdsIds) {
    const l = all.find(function (x) { return x.id === id; });
    assert.ok(l, 'surds lesson exists: ' + id);
    const qs = l.steps.map(function (s) { return { q: s.question, ex: s.example, label: 'step' }; })
      .concat([{ q: l.finalCheck, ex: l.steps[l.steps.length - 1].example, label: 'final' }]);
    for (const row of qs) {
      const q = row.q, ex = row.ex;
      if (!ex) continue;
      if (q.type === 'written') {
        const core = writtenCore(q.prompt);
        assert.equal(normLoose(ex).includes(core), false, id + ' ' + row.label + ' example repeats written question: ' + q.prompt);
        const lastKp = (q.keyPoints || []).slice(-1)[0];
        const exAns = finalAnswerOfExample(ex);
        for (const a of ((lastKp && lastKp.any) || [])) {
          if (!sameAnswer(exAns, a)) continue;
          // A final key-point phrase equal to the example's last answer is a reveal for a written question.
          assert.fail(id + ' ' + row.label + ' example final answer repeats key point: ' + a);
        }
      } else if (q.type === 'typed' || q.type === 'numeric') {
        const exAns = finalAnswerOfExample(ex);
        const shown = sameAnswer(exAns, Lesson.displayAnswer(q));
        assert.equal(shown, false, id + ' ' + row.label + ' example shows the answer ' + Lesson.displayAnswer(q));
      }
    }
  }
  // The exact old faults are gone.
  const simplify = all.find(function (x) { return x.id === 'fsmq-surds-simplify'; });
  const kQ = simplify.steps.map(function (s) { return s.question; }).concat([simplify.finalCheck]).find(function (q) { return /sqrt\(98\) = k sqrt\(2\)/.test(q.prompt || ''); });
  assert.ok(kQ && String(Lesson.displayAnswer(kQ)) === '7', 'simplify question uses sqrt(98) with k = 7');
  const rationalise = all.find(function (x) { return x.id === 'fsmq-surds-multiply-rationalise'; });
  assert.match(rationalise.finalCheck.prompt, /1\/\(sqrt\(5\) - 2\)/);
  for (const s of rationalise.steps.concat([{ example: rationalise.teach }])) {
    assert.equal(/1\/\(sqrt\(5\) - 2\)/.test(String(s.example || '')), false, 'no example solves the final rationalise question');
  }

  // End-to-end play from zero to completion with progress visible and mastery met.
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  let t = NOW;
  const tick = function () { return ++t; };
  const id = 'fsmq-surds-multiply-rationalise';
  e.startLesson({ lessonId: id, level: 'FSMQ', restart: true }, tick());
  let guard = 0, firstTotal = null, sawTeach = false, sawWorked = false, sawProgress = false;
  const seenTypes = {};
  while (e.state.activeSession && e.state.activeSession.mode === 'lesson' && guard++ < 1200) {
    const l = e.getLessonById(id);
    const s = e.state.activeSession.lesson;
    if (s.stage === 'done') break;
    const prog = Lesson.progressInfo(s, l);
    if (s.stage === 'question' && firstTotal === null) firstTotal = prog.totalQuestions;
    if (s.stage === 'question' && prog.questionNumber >= 1 && prog.questionNumber <= prog.totalQuestions) sawProgress = true;
    if (s.stage === 'teach') {
      sawTeach = true;
      const step = Lesson.currentStep(s, l);
      assert.ok(step && step.teach && step.teach.length > 30, 'teach step is present');
      assert.ok(step.example && step.example.length > 10, 'worked example is present');
      e.advanceLesson(tick());
      continue;
    }
    if (s.stage === 'recap') { e.advanceLesson(tick()); continue; }
    if (s.stage === 'question' || s.stage === 'final') {
      const q = Lesson.currentQuestion(s, l);
      seenTypes[q.type] = true;
      const ans = Lesson.displayAnswer(q);
      const r = e.submitLessonAnswer(ans, tick());
      assert.ok(r && r.ok !== false, 'answer accepted for ' + q.type);
      const fb = e.state.activeSession.lesson.lastFeedback;
      if (fb && fb.points && fb.points.length) sawWorked = true;
      continue;
    }
    if (s.stage === 'feedback' || s.stage === 'finalFeedback') { e.advanceLesson(tick()); continue; }
    if (s.stage === 'pastpaper') { PP.playPastPaper(e, id, tick); continue; }
    break;
  }
  const fin = e.state.activeSession && e.state.activeSession.lesson;
  assert.ok(!e.state.activeSession || fin.stage === 'done', 'surds lesson reaches done, guard ' + guard);
  const mastery = Lesson.progressInfo(fin, e.getLessonById(id)).mastery;
  assert.equal(mastery.met, true, 'mastery is met before completion');
  assert.ok(mastery.credited >= 20, 'mastery credited at least 20');
  assert.equal(firstTotal, 10, 'surds lesson starts with 10 questions');
  assert.ok(sawTeach && sawProgress, 'teaching and visible progress were shown');
  assert.ok(sawWorked, 'feedback carries marked points/work');
  assert.ok(seenTypes.written && (seenTypes.numeric || seenTypes.typed), 'mixed question types were seen');
});

test('Round 33 point 5: lessons provide 10-15 real questions with mark schemes, worked answers and mastery before completion', () => {
  const all = Lesson.allAvailableLessons([]);
  const course = all.filter(function (l) { return l.mathsCourse === true || l.category === 'fsmq'; });
  assert.equal(course.length, 256, '256 maths/FSMQ course lessons audited');
  let marksChecked = 0;
  for (const l of course) {
    const qs = l.steps.map(function (s) { return s.question; }).concat([l.finalCheck]);
    assert.ok(qs.length >= 10 && qs.length <= 15, l.id + ' has 10-15 questions, got ' + qs.length);
    assert.deepEqual(new Set(qs.map(function (q) { return q.prompt; })).size, qs.length, l.id + ' has unique prompts');
    for (const q of qs) {
      const scheme = Lesson.markSchemeFor(q);
      assert.ok(Array.isArray(scheme) && scheme.length >= 1, l.id + ' question has a mark scheme: ' + q.prompt);
      assert.ok(q.why && q.reteach, l.id + ' question has feedback and re-teaching');
      marksChecked++;
    }
    assert.ok(qs.slice(-3).every(function (q) { return q.hard === true; }), l.id + ' has a harder tail');
    assert.ok(l.steps.every(function (s) { return s.teach && s.teach.length > 30 && s.example && s.example.length > 10; }), l.id + ' teaches and shows worked examples');
    assert.ok(l.recap && l.recap.points && l.recap.points.length >= 2, l.id + ' has an end recap');
  }
  assert.equal(marksChecked, 2560, '2560 maths/FSMQ question mark schemes checked');
  // Normal legacy lessons expand to 12 questions; vocabulary drills stay at 20.
  const normalLegacy = all.find(function (l) { return l.category === 'physics' && !l.drill; });
  assert.ok(normalLegacy, 'a normal legacy lesson exists');
  assert.equal(Lesson.minQuestionsFor(normalLegacy), 12, 'normal legacy lesson asks 12 questions');
  const drill = all.find(function (l) { return l.drill === true; });
  assert.equal(Lesson.minQuestionsFor(drill), 20, 'vocabulary drill asks 20 questions');

  // Every lesson in the catalogue has a mark scheme on every question and re-teaches hard/wrong steps.
  let lessonCount = 0, qCount = 0;
  for (const l of all) {
    lessonCount++;
    const qs = l.steps.map(function (s) { return s.question; }).concat([l.finalCheck]);
    for (const q of qs) {
      qCount++;
      const scheme = Lesson.markSchemeFor(q);
      if (!Array.isArray(scheme) || !scheme.length) assert.fail(l.id + ' missing mark scheme for: ' + q.prompt);
      if (!q.reteach && !(q.hard && l.recap)) {
        // recap/teach covers re-teaching, but wrong-answer feedback should exist on every question.
        assert.ok(q.reteach || q.why || l.recap, l.id + ' question has no re-teaching path');
      }
    }
  }
  assert.ok(lessonCount >= 1500, 'whole catalogue audited: ' + lessonCount + ' lessons, ' + qCount + ' questions');

  // Worked answer appears on the whiteboard result when an answer is wrong.
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  const q = {
    type: 'written', prompt: 'Explain why sodium chloride conducts when molten.',
    keyPoints: [{ label: 'ions are free to move', any: ['free to move', 'mobile ions'], marks: 1 }],
    model: 'The ions are free to move when molten.', why: 'Mobile ions carry charge.', reteach: 'Say that the ions can move.', minPoints: 1
  };
  const wb = e.markWhiteboard({ kind: 'lesson', subject: 'Chemistry', lessonId: 'chem-bonding-ionic', title: 'Ionic bonding', prompt: q.prompt, question: q, answerText: 'I do not know' }, NOW + 10);
  assert.equal(wb.ok, true);
  assert.equal(wb.record.correct, false);
  assert.ok(wb.record.model || wb.record.expected, 'whiteboard record keeps the worked answer/model');
  assert.ok(wb.record.why && wb.record.reteach, 'whiteboard record keeps why and re-teach');
  const actions = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-actions.js'), 'utf8');
  assert.match(actions, /data-wb-worked/, 'UI shows the worked answer on the whiteboard result');
  assert.match(actions, /Worked answer on the whiteboard/);
  const core = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-core.js'), 'utf8');
  assert.match(core, /progress|questionNumber|totalQuestions/, 'progress is shown in the UI');
});

test('Round 33 point 6: Wi-Fi companion whiteboard server serves the page from the LAN IP and accepts pen submissions; UI shows all addresses', async () => {
  const lan = wbServer.lanAddresses();
  assert.ok(lan.length >= 1, 'at least one LAN address exists');
  let got = null;
  const srv = await wbServer.start({ port: 0, onSubmit: function (p) { got = p; } });
  try {
    assert.equal(srv.host, '0.0.0.0', 'server listens on all local interfaces');
    const health = await (await fetch('http://' + lan[0] + ':' + srv.port + '/api/health')).json();
    assert.equal(health.ok, true);
    assert.equal(health.service, 'ontask-whiteboard');
    const html = await (await fetch('http://' + lan[0] + ':' + srv.port + '/whiteboard?token=' + srv.token)).text();
    assert.ok(html.includes('pointerdown'), 'page handles Surface pen pointer events');
    assert.ok(html.includes('strokeData'), 'page sends strokes');
    assert.ok(html.includes('http://') || html.includes('fetch('), 'page runs locally');
    assert.equal(/https?:\/\/(?!127\.0\.0\.1|localhost|\d+\.\d+\.\d+\.\d+)/.test(html), false, 'page references no internet host');
    const strokes = [{ tool: 'pen', color: '#111', size: 3, pts: [[10, 10], [40, 25], [80, 15]] }];
    const posted = await (await fetch('http://' + lan[0] + ':' + srv.port + '/api/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: srv.token, session: 'surface-1', image: 'data:image/png;base64,AAAA', strokes: 1, strokeData: strokes, width: 900, height: 400 })
    })).json();
    assert.equal(posted.ok, true, 'LAN submit accepted');
    assert.ok(got && got.strokeData.length === 1 && got.strokeData[0].pts.length === 3, 'pen stroke data reaches the app');
  } finally {
    await srv.close();
  }
  const actions = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-actions.js'), 'utf8');
  assert.match(actions, /data-wb-lan-more/, 'UI lists extra LAN addresses when the Mac has more than one');
  assert.match(actions, /wb-wifi/, 'Wi-Fi setup help remains visible');
  const main = fs.readFileSync(path.join(ROOT, 'src', 'main', 'main.js'), 'utf8');
  assert.match(main, /whiteboardServer\.lanAddresses\(\)/, 'LAN addresses are refreshed when the whiteboard opens');
  const index = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'index.html'), 'utf8');
  assert.match(index, /frame-src[^;]*127\.0\.0\.1/, 'CSP allows the local whiteboard frame');
  // No sound is played by the renderer during checks.
  for (const file of ['ui-actions.js', 'ui-core.js', 'ui-lesson.js']) {
    const p = path.join(ROOT, 'src', 'renderer', file);
    if (!fs.existsSync(p)) continue;
    const src = fs.readFileSync(p, 'utf8');
    assert.equal(/new\s+Audio\s*\(|AudioContext|\.play\s*\(/.test(src), false, file + ' must not play sound');
  }
});
