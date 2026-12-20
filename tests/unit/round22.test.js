'use strict';
/*
 * Round 22: real AI marking and AI handwriting reading.
 * These tests use a local fake model HTTP server so they run offline. The real
 * model check is scripts/ai-marking-eval.js (see docs/ai-marking-check.md).
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const AiMarking = require('../../src/core/ai-marking');
const aiMarker = require('../../src/main/ai-marker');
const Engine = require('../../src/core/engine');
const { OnTaskService } = require('../../src/main/service');
const { TestAdapter } = require('../../src/main/mac-adapter');

function startFake(handler) {
  const requests = [];
  const server = http.createServer((req, res) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      let body = null;
      try { body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch (e) { body = null; }
      requests.push({ url: req.url, headers: req.headers, body });
      const out = handler(req, body, requests.length);
      const status = out.status || 200;
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(out.json !== undefined ? out.json : { results: [] }));
    });
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => {
    resolve({
      port: server.address().port, baseUrl: 'http://127.0.0.1:' + server.address().port + '/v1',
      requests: requests, close: () => new Promise((r) => server.close(() => r()))
    });
  }));
}

function openAiReply(content) {
  return { json: { choices: [{ message: { role: 'assistant', content: content } }] } };
}
function userText(body) {
  const m = body && Array.isArray(body.messages) ? body.messages.find((x) => x.role === 'user') : null;
  if (!m) return '';
  if (typeof m.content === 'string') return m.content;
  if (Array.isArray(m.content)) return m.content.filter((c) => c.type === 'text').map((c) => c.text).join('\n');
  return '';
}
function studentAnswer(prompt) {
  const m = prompt.match(/Student answer \(verbatim\):\s*"""([\s\S]*?)"""/);
  return m ? m[1] : '';
}
function labelsFromPrompt(prompt) {
  const sec = prompt.split('Mark scheme points')[1] || '';
  const out = [];
  sec.split('\n').forEach((line) => {
    const m = line.match(/^\d+\.\s+(.+?)\s+\[\d+ marks?\]\s*$/);
    if (m) out.push(m[1]);
  });
  return out;
}

test('AI prompt and parser: mark scheme points, honesty on unsure, handwriting JSON', async () => {
  const meta = {
    subject: 'Mathematics', title: 'Quadratic', questionType: 'written', prompt: 'Solve x^2 = 9', marks: 2,
    keyPoints: [{ label: 'x = 3', marks: 1 }, { label: 'x = -3', marks: 1 }], markingMode: 'full'
  };
  const prompt = AiMarking.buildMarkPrompt(Object.assign({}, meta, { answer: 'x = 3 or -3' }));
  assert.match(prompt.user, /x = 3 \[1 mark\]/);
  assert.match(prompt.user, /x = -3 \[1 mark\]/);
  assert.match(prompt.system, /Return ONLY valid JSON/i);
  const raw = AiMarking.parseModelJson('```json\n{"points":[{"label":"x = 3","earned":true},{"label":"x = -3","earned":true}],"correct":true,"summary":"Full marks."}\n```');
  const norm = AiMarking.normaliseMark(raw, meta, { provider: 'openai', model: 'test-model' });
  assert.equal(norm.ok, true);
  assert.equal(norm.result.awarded, 2);
  assert.equal(norm.result.total, 2);
  assert.equal(norm.result.correct, true);
  assert.equal(norm.marker.mode, 'ai');
  const half = AiMarking.normaliseMark({ points: [{ label: 'x = 3', earned: true }, { label: 'x = -3', earned: false, reason: 'Missing the negative root.' }], feedback: 'You found one root only.', reteach: 'A square has two roots.' }, meta, { provider: 'ollama', model: 'qwen' });
  assert.equal(half.result.awarded, 1);
  assert.equal(half.result.correct, false);
  assert.equal(half.result.teachPoints.length, 1);
  assert.equal(half.result.teachPoints[0].label, 'x = -3');
  const unsure = AiMarking.normaliseMark({ points: [{ label: 'x = 3', earned: false }, { label: 'x = -3', earned: false }], unsure: true, unsureReason: 'Writing is unclear.' }, meta, { provider: 'ollama', model: 'qwen' });
  assert.equal(unsure.result.unsure, true);
  assert.equal(unsure.result.correct, false);
  assert.match(unsure.result.summary, /not sure/i);
  const hand = AiMarking.normaliseHandwriting({ text: 'x^2 + 5x = 0', confidence: 92, unsure: false }, { provider: 'ollama', model: 'qwen2.5vl:3b' });
  assert.equal(hand.ok, true);
  assert.equal(hand.text, 'x^2 + 5x = 0');
  assert.equal(hand.engineKind, 'ai-vision');
  const bad = AiMarking.normaliseHandwriting({ text: 'x^2 + ?x', confidence: 35, unsure: true, reason: 'A symbol is unclear.' }, { provider: 'ollama', model: 'qwen2.5vl:3b' });
  assert.equal(bad.ok, false);
  assert.equal(bad.unsure, true);
  assert.match(bad.reason, /could not read your handwriting with confidence/i);
});

test('AI marker sends the real answer and mark scheme over HTTP, marks per point, and reports failure honestly', async () => {
  const fake = await startFake((req, body) => {
    const prompt = userText(body);
    const answer = studentAnswer(prompt);
    const labels = labelsFromPrompt(prompt);
    const earned = /full/.test(answer) ? labels.length : /part/.test(answer) ? 1 : 0;
    return openAiReply(JSON.stringify({
      points: labels.map((label, i) => ({ label, earned: i < earned, reason: i < earned ? 'Present.' : 'Not stated.' })),
      summary: earned === labels.length ? 'Full marks.' : earned ? 'Partly correct.' : 'Not correct.',
      feedback: earned === labels.length ? 'All points made.' : 'Some points are missing.', reteach: 'Cover each point explicitly.',
      teachPoints: labels.slice(earned).map((label) => ({ label, tip: 'State: ' + label })), unsure: false
    }));
  });
  try {
    const settingsAi = { provider: 'compatible', baseUrl: fake.baseUrl, model: 'fake-model' };
    const input = {
      subject: 'Chemistry', title: 'Bonding', questionType: 'written', markingMode: 'full', prompt: 'Explain why sodium chloride has a high melting point.', marks: 2,
      keyPoints: [{ label: 'giant ionic lattice', marks: 1 }, { label: 'strong electrostatic attraction', marks: 1 }],
      model: 'A giant ionic lattice with strong electrostatic attraction.'
    };
    const full = await aiMarker.mark(Object.assign({}, input, { answer: 'full: giant ionic lattice and strong electrostatic attraction' }), { settingsAi, env: {} });
    assert.equal(full.ok, true);
    assert.equal(full.result.awarded, 2);
    assert.equal(full.result.correct, true);
    assert.equal(full.marker.mode, 'ai');
    assert.equal(fake.requests[0].url, '/v1/chat/completions');
    assert.equal(fake.requests[0].body.model, 'fake-model');
    assert.match(userText(fake.requests[0].body), /full: giant ionic lattice/);
    const part = await aiMarker.mark(Object.assign({}, input, { answer: 'part: it is a giant ionic lattice' }), { settingsAi, env: {} });
    assert.equal(part.ok, true);
    assert.equal(part.result.awarded, 1);
    assert.equal(part.result.correct, false);
    assert.equal(part.result.teachPoints[0].label, 'strong electrostatic attraction');
    const wrong = await aiMarker.mark(Object.assign({}, input, { answer: 'wrong: it is a simple molecule' }), { settingsAi, env: {} });
    assert.equal(wrong.ok, true);
    assert.equal(wrong.result.awarded, 0);
    assert.equal(wrong.result.correct, false);
    // API failure returns ok:false with a clear reason, never a fake AI mark.
    const broken = await aiMarker.mark(Object.assign({}, input, { answer: 'full answer' }), { settingsAi: { provider: 'compatible', baseUrl: 'http://127.0.0.1:1/v1', model: 'x', timeoutMs: 2000 }, env: {} });
    assert.equal(broken.ok, false);
    assert.equal(broken.configured, true);
    assert.match(broken.reason, /Could not connect|connect/i);
  } finally { await fake.close(); }
});

test('AI handwriting reader sends the ink image, accepts confident text and warns on low confidence', async () => {
  const fake = await startFake((req, body) => {
    const content = body.messages[body.messages.length - 1].content;
    assert.equal(Array.isArray(content), true);
    assert.ok(JSON.stringify(content).includes('data:image/png;base64,'));
    const prompt = userText(body);
    if (/UNREADABLE/.test(prompt)) return openAiReply(JSON.stringify({ text: '', confidence: 20, unsure: true, reason: 'The marks are too faint.' }));
    return openAiReply(JSON.stringify({ text: '2H2 + O2 -> 2H2O', confidence: 91, unsure: false, reason: '' }));
  });
  try {
    const settingsAi = { provider: 'compatible', baseUrl: fake.baseUrl, model: 'text-model', visionModel: 'vision-model' };
    const img = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
    const read = await aiMarker.readHandwriting({ image: img, subject: 'Chemistry', prompt: 'Balance the equation.' }, { settingsAi, env: {} });
    assert.equal(read.ok, true);
    assert.equal(read.text, '2H2 + O2 -> 2H2O');
    assert.equal(read.engineKind, 'ai-vision');
    assert.equal(fake.requests[0].body.model, 'vision-model');
    const bad = await aiMarker.readHandwriting({ image: img, subject: 'Chemistry', prompt: 'UNREADABLE board' }, { settingsAi, env: {} });
    assert.equal(bad.ok, false);
    assert.equal(bad.unsure, true);
    assert.match(bad.reason, /could not read your handwriting with confidence/i);
  } finally { await fake.close(); }
});

test('service marks typed lesson answers with the AI model, labels fallback when AI fails, and never leaks the key', async () => {
  const fake = await startFake((req, body) => {
    const prompt = userText(body);
    const answer = studentAnswer(prompt);
    const labels = labelsFromPrompt(prompt);
    const earned = /full/.test(answer) ? labels.length : 0;
    return openAiReply(JSON.stringify({
      points: labels.map((label, i) => ({ label, earned: i < earned, reason: i < earned ? 'Present.' : 'Missing.' })),
      summary: i_s(earned, labels.length), feedback: earned ? 'Well done.' : 'This does not answer the question.', reteach: 'State the key idea clearly.',
      teachPoints: labels.slice(earned).map((label) => ({ label, tip: 'Say: ' + label })), unsure: false
    }));
  });
  function i_s(a, b) { return a === b ? 'Full marks.' : a ? 'Partly correct.' : 'Not correct.'; }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r22-'));
  let svc = null;
  try {
    svc = new OnTaskService({ dataDir: dir, adapter: new TestAdapter(), testMode: true, platform: 'linux', callbacks: {} });
    svc.engine.completeSetup({ studentName: 'sb', className: '11B' }, Date.now());
    // An OpenAI key saved in settings must not appear in the public snapshot.
    svc.saveAiConfig({ provider: 'compatible', baseUrl: fake.baseUrl, model: 'fake-model', apiKey: 'sk-secret-test-key' });
    const snap = svc.getSnapshot();
    assert.equal(snap.aiStatus.configured, true);
    assert.equal(snap.aiStatus.hasKey, true);
    assert.equal(JSON.stringify(snap.data).includes('sk-secret-test-key'), false, 'API key is not sent to the renderer');
    // A controlled class lesson with a written first question.
    svc.flags.teacherUnlocked = true;
    const saved = svc.saveLesson({
      title: 'Bonding written test', subject: 'Chemistry', level: 'GCSE',
      steps: [{
        title: 'Ionic bonding', teach: 'Sodium chloride is a giant ionic lattice.', example: 'Explain the high melting point.',
        question: {
          type: 'written', prompt: 'Explain why sodium chloride has a high melting point. (2 marks)',
          keyPoints: [{ label: 'giant ionic lattice', any: ['giant ionic lattice'], marks: 1 }, { label: 'strong electrostatic attraction', any: ['strong electrostatic'], marks: 1 }],
          minPoints: 2, model: 'Giant ionic lattice with strong electrostatic attraction.', why: 'Both points are needed.', reteach: 'Name the structure and the force.'
        }
      }],
      finalCheck: {
        type: 'written', prompt: 'Explain why sodium chloride has a high melting point. (2 marks)',
        keyPoints: [{ label: 'giant ionic lattice', any: ['giant ionic lattice'], marks: 1 }, { label: 'strong electrostatic attraction', any: ['strong electrostatic'], marks: 1 }],
        minPoints: 2, model: 'Giant ionic lattice with strong electrostatic attraction.', why: 'Both points are needed.', reteach: 'Name the structure and the force.'
      },
      recap: { points: ['Ionic lattices have strong attraction.'] }
    });
    svc.flags.teacherUnlocked = false;
    svc.startLesson({ lessonId: saved.id });
    svc.advanceLesson();
    const qMeta = svc.engine.whiteboardQuestionMeta();
    assert.ok(qMeta && qMeta.questionType === 'written', 'found a written lesson question');
    const markerBefore = fake.requests.length;
    await svc.submitLessonAnswer('full: ' + qMeta.keyPoints.map((k) => k.label).join('; '));
    assert.equal(fake.requests.length, markerBefore + 1, 'the lesson answer went to the AI model');
    const fb = svc.engine.state.activeSession.lesson.lastFeedback;
    assert.equal(fb.marker.mode, 'ai');
    assert.equal(fb.marker.provider, 'compatible');
    assert.equal(fb.pointsMissed.length, 0);
    assert.equal(fb.correct, true);
    // Wrong answer gets zero points and targeted re-teach, not invented marks.
    svc.engine.state.activeSession.lesson.lastFeedback = null;
    svc.engine.state.activeSession.lesson.stage = 'question';
    svc.engine.state.activeSession.lesson.retry = null;
    svc.engine.state.activeSession.lesson.tries = 0;
    await svc.submitLessonAnswer('This is a wrong answer with no chemistry.');
    const fb2 = svc.engine.state.activeSession.lesson.lastFeedback;
    assert.equal(fb2.marker.mode, 'ai');
    assert.equal(fb2.correct, false);
    assert.ok(fb2.pointsMissed.length >= 1);
    assert.ok(fb2.teachPoints.length >= 1);
    // AI server fails: deterministic fallback is used and clearly labelled.
    const savedBase = svc.engine.state.settings.ai.baseUrl;
    svc.engine.state.settings.ai.baseUrl = 'http://127.0.0.1:1/v1';
    svc.engine.state.settings.ai.timeoutMs = 1500;
    svc.engine.state.activeSession.lesson.stage = 'question';
    svc.engine.state.activeSession.lesson.retry = null;
    svc.engine.state.activeSession.lesson.tries = 0;
    await svc.submitLessonAnswer('fallback answer that only matches the rules');
    const fb3 = svc.engine.state.activeSession.lesson.lastFeedback;
    assert.equal(fb3.marker.mode, 'fallback');
    assert.match(fb3.markingNote, /Offline fallback used/);
    svc.engine.state.settings.ai.baseUrl = savedBase;
    // Whiteboard answer through the same service also uses AI and labels it.
    svc.engine.state.activeSession.lesson.stage = 'question';
    svc.engine.state.activeSession.lesson.retry = null;
    svc.engine.state.activeSession.lesson.tries = 0;
    const qMeta2 = svc.engine.whiteboardQuestionMeta();
    const wb = await svc.markWhiteboard({ answerText: 'full: ' + qMeta2.keyPoints.map((k) => k.label).join('; '), ink: null, recognition: null });
    assert.equal(wb.ok, true);
    assert.equal(wb.record.marker.mode, 'ai');
    assert.equal(wb.record.correct, true);
    assert.equal(wb.record.missingPoints.length, 0);
  } finally {
    if (svc) { try { svc._stopTimer(); } catch (e) {} }
    fs.rmSync(dir, { recursive: true, force: true });
    await fake.close();
  }
});
