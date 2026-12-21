'use strict';
/* Round 19: pen-stroke maths reading, equivalent maths marking, surds lesson flow,
 * LAN whiteboard server reachability and the LaTeX maths answer box. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { layout } = require('../helpers/handwriting');
const MathStrokes = require('../../src/core/math-strokes');
const MathAnswer = require('../../src/core/math-answer');
const Lesson = require('../../src/core/lesson');
const Engine = require('../../src/core/engine');
const ocr = require('../../src/main/ocr');
const wbServer = require('../../src/main/whiteboard-server');

const ROOT = path.resolve(__dirname, '..', '..');
const NOW = new Date(2026, 11, 20, 9, 0, 0).getTime();

function strokesFor(text) {
  const lay = layout(text, { scale: 1.0, maxWidth: 900, marginX: 20, marginY: 40, pen: 4.5 });
  const out = [];
  lay.place.forEach(function (p) { p.strokes.forEach(function (st) { out.push({ tool: 'pen', pts: st }); }); });
  return out;
}
function freshEngine() {
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  return e;
}

test('pen-stroke reader reads real drawn maths marks (not typed text): 7.5, 0.5, 3+4 and x=2, through ocr.recognize with no Tesseract fallback', async () => {
  for (const [drawn, expected] of [['7.5', '7.5'], ['0.5', '0.5'], ['3+4', '3+4'], ['x=2', 'x=2']]) {
    const strokes = strokesFor(drawn);
    assert.ok(strokes.length >= 4, drawn + ' uses real pointer strokes');
    const direct = MathStrokes.recognize(strokes, {});
    assert.equal(direct.ok, true, drawn + ' read directly: ' + (direct.reason || ''));
    assert.equal(direct.text.replace(/\s+/g, ''), expected, drawn + ' read from pen strokes');
    const res = await ocr.recognize({ image: null, strokes: strokes, maths: true });
    assert.equal(res.ok, true, drawn + ' ocr path');
    assert.equal(res.engineKind, 'pen-strokes');
    assert.equal(res.readBy, 'pen-strokes');
    assert.equal(res.text.replace(/\s+/g, ''), expected);
  }
});

test('pen-stroke reader says plainly when it is unsure and never guesses a mark', async () => {
  const strokes = strokesFor('1/2');
  const r = MathStrokes.recognize(strokes, {});
  assert.equal(r.ok, false);
  assert.equal(r.unsure, true);
  assert.equal(r.text, '');
  assert.match(r.reason, /not sure/i);
  const res = await ocr.recognize({ image: null, strokes: strokes, maths: true });
  assert.equal(res.ok, false);
  assert.equal(res.unsure, true);
  assert.equal(res.text, '');
  assert.equal(res.engineKind, 'pen-strokes');
  assert.match(res.reason, /not sure/i);
});

test('maths marking treats equivalent LaTeX and Unicode forms as the same answer for typed and whiteboard answers', () => {
  const equivalent = [
    ['3\\sqrt{2}', '\\sqrt{18}'], ['5/6', '\\frac{5}{6}'], ['x<-3', '-3>x'], ['x>3', '3<x'],
    ['2x+3=11', 'x=4'], ['2(x+1)', '2x+2'], ['x^2+2x+1', '(x+1)^2'], ['1/2+1/3', '5/6']
  ];
  equivalent.forEach(function (pair) {
    assert.equal(MathAnswer.equivalent(pair[0], pair[1]), true, pair[0] + ' = ' + pair[1]);
    assert.equal(MathAnswer.equivalent(pair[1], pair[0]), true, pair[1] + ' = ' + pair[0]);
  });
  assert.equal(MathAnswer.equivalent('3\\sqrt{2}', '2\\sqrt{3}'), false);
  const q = Lesson.normalizeQuestion({ type: 'typed', prompt: 'Write sqrt(18) in the form a sqrt(b).', accept: ['3\\sqrt{2}'] });
  assert.equal(Lesson.markAnswer(q, '\\sqrt{18}', {}).correct, true, 'equivalent surd accepted');
  const nq = Lesson.normalizeQuestion({ type: 'numeric', prompt: 'Work out sqrt(18) to 2 d.p.', answer: Math.sqrt(18), tolerance: 0.01 });
  assert.equal(Lesson.markAnswer(nq, '3\\sqrt{2}', {}).correct, true, 'typed surd equals numeric value');
});

test('surds lesson flow: every step asks and waits, worked example does not give the question answer, difficulty rises and lesson stops at mastery after 10 questions', () => {
  const l = Lesson.allAvailableLessons([]).find(function (x) { return x.id === 'maths4ma1-surds-and-rationalising'; });
  assert.ok(l, 'surds lesson exists');
  assert.equal(l.steps.length, 9);
  assert.equal(l.finalCheck ? 1 : 0, 1);
  assert.equal(l.minQuestions, 10, 'target equals steps + final, no padding');
  const qs = l.steps.map(function (s) { return s.question; }).concat([l.finalCheck]);
  assert.equal(qs.length, 10);
  assert.equal(new Set(qs.map(function (q) { return q.prompt; })).size, 10, 'no repeated prompts');
  l.steps.forEach(function (s, i) {
    assert.ok(s.teach && s.example, 'step ' + (i + 1) + ' teaches and shows a worked example');
    assert.ok(s.question && s.question.prompt && s.question.reteach, 'step ' + (i + 1) + ' asks a question with re-teaching');
    if (s.example.indexOf('?') >= 0) assert.ok(!/=\s*[^?]\s*[.!]?\s*$/.test(s.example), 'colliding worked example answer is faded');
  });
  qs.slice(-3).forEach(function (q) { assert.equal(q.hard, true, 'last 3 questions are harder'); });
  assert.ok(Array.isArray(l.recap.points) && l.recap.points.length >= 2, 'teach-back recap at the end');
  const e = freshEngine();
  e.startLesson({ lessonId: l.id }, NOW + 1000);
  assert.equal(e.lessonView(NOW + 2000).questionTotal, 10);
  let t = NOW + 3000;
  const tick = function () { t += 1000; return t; };
  let guard = 0;
  while (e.state.activeSession && e.state.activeSession.lesson.stage !== 'done' && guard++ < 400) {
    const s = e.state.activeSession.lesson;
    if (s.stage === 'teach') { e.advanceLesson(tick()); continue; }
    if (s.stage === 'recap' || s.stage === 'pastpaper') {
      if (s.stage === 'pastpaper') { const PP = require('./past-paper-helpers'); PP.playPastPaper(e, l.id, tick); continue; }
      e.advanceLesson(tick()); continue;
    }
    if (s.stage === 'question' || s.stage === 'final') {
      const q = Lesson.currentQuestion(s, l);
      e.submitLessonAnswer(Lesson.displayAnswer(q), tick()); continue;
    }
    if (s.stage === 'feedback' || s.stage === 'finalFeedback') { e.advanceLesson(tick()); continue; }
    break;
  }
  const rec = e.finishLesson(tick());
  assert.equal(rec.completed, true);
  assert.ok(rec.totalQuestions >= 20, 'mastery needs 20 correct answers');
  assert.equal(rec.firstTryCorrect, rec.totalQuestions);
  assert.ok(rec.mastery.credited >= 20);
  assert.equal(rec.mastery.met, true);
});

test('whiteboard server listens on 0.0.0.0, serves /api/health and the whiteboard page from the LAN IP, and accepts real pen stroke data', async () => {
  const lan = wbServer.lanAddresses();
  assert.ok(lan.length >= 1, 'expected at least one LAN address in this environment');
  let got = null;
  const srv = await wbServer.start({ port: 0, onSubmit: function (p) { got = p; } });
  try {
    assert.equal(srv.host, '0.0.0.0');
    assert.ok(srv.lanUrls.length >= 1, 'LAN URL is produced for the Surface');
    assert.match(srv.lanUrls[0], /^http:\/\/\d+\.\d+\.\d+\.\d+:\d+\/whiteboard\?token=/);
    const health = await fetch('http://' + lan[0] + ':' + srv.port + '/api/health');
    assert.equal(health.status, 200);
    const hj = await health.json();
    assert.equal(hj.ok, true);
    assert.equal(hj.service, 'ontask-whiteboard');
    const page = await fetch('http://' + lan[0] + ':' + srv.port + '/whiteboard?token=' + srv.token);
    assert.equal(page.status, 200);
    const html = await page.text();
    assert.ok(html.includes('pointerdown'), 'page uses Surface pen pointer events');
    assert.ok(html.includes('strokeData'), 'page sends real pen strokes');
    const denied = await fetch('http://' + lan[0] + ':' + srv.port + '/whiteboard?token=wrong');
    assert.equal(denied.status, 403);
    const strokes = strokesFor('7.5');
    const posted = await (await fetch('http://' + lan[0] + ':' + srv.port + '/api/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: srv.token, session: 'surface-1', image: 'data:image/png;base64,AAAA', strokes: strokes.length, strokeData: strokes, width: 900, height: 400 })
    })).json();
    assert.equal(posted.ok, true);
    assert.equal(posted.strokes, strokes.length);
    assert.ok(got && got.strokeData.length === strokes.length && got.strokeData[0].tool === 'pen', 'real stroke points survive the server');
    const read = await ocr.recognize({ image: got.image, strokes: got.strokeData, maths: true });
    assert.equal(read.ok, true);
    assert.equal(read.text, '7.5');
  } finally {
    await srv.close();
  }
});

test('maths answer box: LaTeX script and palette wiring exist in the renderer, live preview element is rendered, and no UI plays sound', () => {
  const actions = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-actions.js'), 'utf8');
  const html = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'styles.css'), 'utf8');
  assert.ok(html.indexOf('math-answer.js') > 0 && html.indexOf('math-answer.js') < html.indexOf('lesson.js'), 'math-answer loads before lesson');
  ['mathToolbarHtml', 'updateMathPreview', 'mathAnswerBoxHtml', 'data-math-preview', 'data-action="mathInsert"', 'data-input="mathAnswer"'].forEach(function (s) {
    assert.ok(actions.includes(s), 'ui-actions includes ' + s);
  });
  assert.ok(css.includes('.math-toolbar') && css.includes('.math-preview') && css.includes('.math-key'), 'maths box has palette/preview styles');
  assert.ok(actions.includes('whiteboardIsMaths') && actions.includes('maths: whiteboardIsMaths(payload)'), 'whiteboard marks maths questions for stroke reading');
  assert.ok(!/new\\s+Audio\\b|AudioContext|webkitAudioContext|\\.play\\(\\s*\\)/i.test(actions), 'renderer does not play sound');
});
