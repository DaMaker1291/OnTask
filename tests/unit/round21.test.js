'use strict';
/* Round 21: real pen-stroke path end to end and stronger marking spread. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { layout } = require('../helpers/handwriting');
const wbServer = require('../../src/main/whiteboard-server');
const ocr = require('../../src/main/ocr');
const MathAnswer = require('../../src/core/math-answer');
const Lesson = require('../../src/core/lesson');
const WB = require('../../src/core/whiteboard');
const MP = require('../../src/core/mock-papers');
const PP = require('../../src/core/past-papers');
const { bioQ } = require('../helpers/handwriting-samples');
const ROOT = path.resolve(__dirname, '..', '..');

function strokesFor(text, maxWidth) {
  const lay = layout(text, { scale: 1.0, maxWidth: maxWidth || 900, marginX: 20, marginY: 40, pen: 4.5 });
  const out = [];
  lay.place.forEach(function (p) { p.strokes.forEach(function (st) { out.push(st); }); });
  return out;
}

function openPage(fetchImpl) {
  const script = wbServer.PAGE.match(/<script>([\s\S]*?)<\/script>/)[1];
  const elements = {};
  const canvasListeners = {};
  const windowListeners = {};
  const calls = [];
  function element(id) {
    if (!elements[id]) {
      elements[id] = {
        id: id, disabled: false, textContent: '', innerHTML: '', classList: { add() {}, remove() {} },
        addEventListener(type, fn) { if (id === 'board') canvasListeners[type] = fn; },
        getBoundingClientRect() { return { left: 0, top: 0, width: 400, height: 300 }; },
        getContext() { return new Proxy({}, { get() { return function () {}; }, set() { return true; } }); },
        toDataURL() { return 'data:image/png;base64,AAAA'; },
        setPointerCapture() {}
      };
    }
    return elements[id];
  }
  const sandbox = {
    URLSearchParams: URLSearchParams,
    location: { search: '?token=t&session=surface-s1&prompt=Test' },
    devicePixelRatio: 1,
    document: { getElementById: element },
    window: { addEventListener(type, fn) { windowListeners[type] = fn; } },
    fetch(url, opts) {
      const body = JSON.parse(opts.body);
      calls.push({ url: url, body: body });
      return fetchImpl(body, calls.length).then(function (json) { return { json: async function () { return json; } }; });
    }
  };
  vm.runInNewContext(script, sandbox, { filename: 'whiteboard-page.js' });
  function gesture(points, opts) {
    const o = opts || {};
    const pointerType = o.pointerType || 'pen';
    const pressure = o.pressure == null ? 0.62 : o.pressure;
    let down = false;
    function ev(x, y, p) {
      return { clientX: x, clientY: y, pointerId: 1, pointerType: pointerType, pressure: p, preventDefault() {}, getCoalescedEvents() { return []; } };
    }
    const first = ev(points[0][0], points[0][1], pressure);
    canvasListeners.pointerdown(first);
    down = true;
    // Give the page coalesced events for fast pen moves, like a real high-rate stylus.
    const rest = points.slice(1);
    for (let i = 0; i < rest.length; i += 3) {
      const chunk = rest.slice(i, i + 3);
      const list = chunk.map(function (pt, j) { return ev(pt[0], pt[1], Math.round((pressure - j * 0.04) * 1000) / 1000); });
      const main = list[list.length - 1];
      canvasListeners.pointermove({
        clientX: main.clientX, clientY: main.clientY, pointerId: 1, pointerType: pointerType, pressure: main.pressure,
        preventDefault() {},
        getCoalescedEvents() { return list; }
      });
    }
    if (down) canvasListeners.pointerup({ pointerId: 1, pointerType: pointerType, preventDefault() {} });
  }
  async function pressDone() {
    const btn = element('done');
    assert.equal(btn.disabled, false, 'Done is enabled before the press');
    await btn.onclick.call(btn);
  }
  return { element, gesture, pressDone, calls, windowListeners };
}

test('real pen/stylus and touch strokes with pressure and coalesced events go through the whiteboard page, server and recogniser to text', async () => {
  let got = null;
  const srv = await wbServer.start({ port: 0, host: '127.0.0.1', onSubmit: function (p) { got = p; } });
  try {
    const page = openPage(function (body) {
      return fetch('http://127.0.0.1:' + srv.port + '/api/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.assign({}, body, { token: srv.token }))
      }).then(function (r) { return r.json(); });
    });
    // Write "15" with a pen, using coalesced move events and real pressure values.
    const fifteen = strokesFor('15', 400);
    assert.ok(fifteen.length >= 2, '15 has several real pen strokes');
    fifteen.forEach(function (st) {
      const widened = st.map(function (pt, i) { return [pt[0] + 30, pt[1] + 40, i === 0 ? 0.5 : 0.8]; });
      page.gesture(widened, { pointerType: 'pen', pressure: 0.72 });
    });
    await page.pressDone();
    await new Promise(function (r) { setTimeout(r, 20); });
    assert.ok(got, 'server received the pen submission');
    assert.equal(got.session, 'surface-s1');
    assert.ok(got.strokeData.length >= fifteen.length, 'all pen strokes stored');
    assert.ok(got.strokeData.every(function (s) { return s.pointerType === 'pen'; }), 'pen pointer type is stored');
    assert.ok(got.strokeData.some(function (s) { return s.pts.some(function (p) { return p.length >= 3 && p[2] > 0; }); }), 'pressure is stored on real points');
    assert.ok(got.strokeData.some(function (s) { return s.coalesced > 0; }), 'coalesced move points were captured');
    const fastPoints = got.strokeData.reduce(function (n, s) { return n + s.pts.length; }, 0);
    assert.ok(fastPoints >= fifteen.reduce(function (n, st) { return n + st.length; }, 0), 'fast strokes did not drop points');
    const readPen = await ocr.recognize({ image: got.image, strokes: got.strokeData, maths: true });
    assert.equal(readPen.ok, true, 'pen strokes are read back as text: ' + (readPen.reason || ''));
    assert.equal(readPen.text.replace(/\s+/g, ''), '15');
    assert.equal(readPen.engineKind, 'pen-strokes');

    // Clear and write "7" with a finger (touch pointer type), then press Done again.
    page.element('clear').onclick();
    const seven = strokesFor('7', 400);
    seven.forEach(function (st) {
      const widened = st.map(function (pt, i) { return [pt[0] + 50, pt[1] + 60, i === 0 ? 0.2 : 0.3]; });
      page.gesture(widened, { pointerType: 'touch', pressure: 0.25 });
    });
    await page.pressDone();
    await new Promise(function (r) { setTimeout(r, 20); });
    assert.ok(got.strokeData.length >= seven.length);
    assert.ok(got.strokeData.every(function (s) { return s.pointerType === 'touch'; }), 'touch pointer type is stored');
    assert.ok(got.strokeData.some(function (s) { return s.pts.some(function (p) { return p.length >= 3 && p[2] > 0; }); }), 'touch pressure is stored');
    assert.match(page.element('status').innerHTML, /Ink and pen strokes saved/);
    const readTouch = await ocr.recognize({ image: got.image, strokes: got.strokeData, maths: true });
    assert.equal(readTouch.ok, true, 'touch stroke is read back as text: ' + (readTouch.reason || ''));
    assert.equal(readTouch.text.replace(/\s+/g, ''), '7');
  } finally {
    await srv.close();
    await ocr.closeShared();
  }
});

test('whiteboard page refuses to submit a blank board so nothing silently returns empty text', async () => {
  const page = openPage(async function () { return { ok: true, strokes: 0 }; });
  await page.pressDone();
  assert.equal(page.calls.length, 0, 'blank board is not sent');
  assert.match(page.element('status').textContent, /Write an answer with the pen first/i);
  assert.equal(page.element('done').disabled, false);
  assert.equal(page.element('done').textContent, 'Done');
});

test('marking spread: correct, partial, wrong, negated and unsure answers, targeted re-teach, LaTeX maths and messy OCR are honest', async () => {
  // Correct and partial written answers against a real mark scheme.
  const full = 'Alveoli have a large surface area and walls one cell thick. A dense capillary network surrounds them. Ventilation brings fresh air. This keeps a steep concentration gradient. Oxygen diffuses into the blood and carbon dioxide diffuses out.';
  const right = Lesson.markAnswer(bioQ, full);
  assert.equal(right.correct, true);
  assert.equal(right.result.pointsHit.length, 6);
  assert.equal(right.result.pointsMissed.length, 0);
  assert.equal(right.result.awardedMarks, 6);
  const partialText = 'Alveoli have a large surface area and walls one cell thick, so oxygen diffuses into the blood. Ventilation keeps a steep concentration gradient.';
  const partial = Lesson.markAnswer(bioQ, partialText);
  assert.equal(partial.correct, false);
  assert.equal(partial.result.pointsHit.length, 5);
  assert.ok(partial.result.pointsMissed.some(function (x) { return /capillary/i.test(x); }));
  assert.equal(partial.result.teachPoints.length, 1, 'one targeted re-teach for one missed point');
  assert.match(partial.result.teachPoints[0].tip, /capillar/i, 're-teach names the missing idea: ' + JSON.stringify(partial.result.teachPoints[0]));
  const wrong = Lesson.markAnswer(bioQ, 'The lungs are in the thorax and the heart pumps blood around the body.');
  assert.equal(wrong.correct, false);
  assert.equal(wrong.result.pointsHit.length, 0);
  assert.equal(wrong.result.awardedMarks, 0);
  const negated = Lesson.markAnswer(bioQ, 'Alveoli do not have a large surface area and the wall is not one cell thick. There is no capillary network and ventilation does not keep a concentration gradient. Oxygen does not diffuse into the blood.');
  assert.equal(negated.result.pointsHit.length, 0, 'negated key points earn no marks');
  const unsure = Lesson.markAnswer(bioQ, 'I am not sure, maybe alveoli have a large surface area.');
  assert.equal(unsure.result.markingUnsure, true);
  assert.match(unsure.result.markingNote, /not sure/i);
  assert.equal(unsure.result.pointsHit.length, 0, 'hedged wording does not earn a mark');
  assert.equal(unsure.result.teachPoints.length, 6, 'each missing point has its own re-teach');

  // Real past-paper maths method marks: full model, partial method, wrong answer.
  const pq = PP.ALL_QUESTIONS.find(function (q) { return q.id === 'edexcel-4ma1-jan2020-1h-q5'; });
  assert.ok(pq, 'real Edexcel ratio question exists');
  const pqFull = WB.markTyped({ kind: 'pastpaper', pastPaperQuestion: PP.markQuestion(pq), answerText: pq.model });
  assert.equal(pqFull.record.awarded, 6);
  assert.equal(pqFull.record.total, 6);
  assert.equal(pqFull.record.missingPoints.length, 0);
  const methodOnly = WB.markTyped({ kind: 'pastpaper', pastPaperQuestion: PP.markQuestion(pq), answerText: '120 / (3 + 5) = 15, so there are 45 girls and 75 boys. 30 girls sail and 27 boys sail.' });
  assert.ok(methodOnly.record.awarded > 0 && methodOnly.record.awarded < 6, 'method marks are partial, not all or nothing: ' + methodOnly.record.awarded);
  assert.ok(methodOnly.record.teachPoints.length === methodOnly.record.missingPoints.length, 'each missing point has a re-teach');
  assert.ok(methodOnly.record.teachPoints.every(function (t) { return t.label && t.tip; }));
  const pqWrong = WB.markTyped({ kind: 'pastpaper', pastPaperQuestion: PP.markQuestion(pq), answerText: 'I do not know how to do this question.' });
  assert.equal(pqWrong.record.awarded, 0, 'wrong answer earns no invented marks');
  assert.equal(pqWrong.record.total, 6);

  // Written mock proof: negation-aware marking and targeted re-teach.
  const mq = MP.getPaper('imo-mock-1').questions.find(function (q) { return q.kind === 'written'; });
  const mRight = MP.markQuestion(mq, mq.model);
  assert.equal(mRight.awarded, 4);
  assert.equal(mRight.correct, true);
  const mNeg = MP.markQuestion(mq, 'I did not factorise n^2+n as n(n+1). It is not true that one of n and n+1 is even and the product is not even.');
  assert.equal(mNeg.awarded, 0, 'negated mock proof earns no marks');
  assert.equal(mNeg.teachPoints.length, 4);
  assert.ok(mNeg.teachPoints.every(function (t) { return t.label && t.tip; }));

  // LaTeX and equivalent forms stay accepted; wrong forms are rejected.
  assert.equal(MathAnswer.equivalent('3\\sqrt{2}', '\\sqrt{18}'), true);
  assert.equal(MathAnswer.equivalent('\\frac{5}{6}', '5/6'), true);
  assert.equal(MathAnswer.equivalent('3\\sqrt{2}', '2\\sqrt{3}'), false);
  const typedQ = Lesson.normalizeQuestion({ type: 'typed', prompt: 'Simplify sqrt(18).', accept: ['3\\sqrt{2}'] });
  assert.equal(Lesson.markAnswer(typedQ, '\\sqrt{18}').correct, true);
  assert.equal(Lesson.markAnswer(typedQ, '2\\sqrt{3}').correct, false);
  const numQ = Lesson.normalizeQuestion({ type: 'numeric', prompt: 'Work out sqrt(18) to 2 d.p.', answer: Math.sqrt(18), tolerance: 0.01 });
  assert.equal(Lesson.markAnswer(numQ, '3\\sqrt{2}').correct, true);
  const wbLatex = WB.markTyped({ kind: 'lesson', question: numQ, answerText: '3\\sqrt{2}' });
  assert.equal(wbLatex.ok, true);
  assert.equal(wbLatex.record.awarded, 1, 'whiteboard LaTeX maths is marked correct');

  // Messy handwriting / low OCR confidence: marked only from recognised text, says it is unsure, and edit fixes it.
  const messy = 'Alveoll have a large surface area and walls one cell thick. A dense caplllary network surrounds them.';
  const messyMark = WB.markTyped({ kind: 'lesson', question: bioQ, answerText: messy, recognition: { rawText: messy, engine: 'tesseract.js', confidence: 38, edited: false } });
  assert.ok(messyMark.ok && messyMark.record.awarded > 0 && messyMark.record.awarded < 4, 'messy text gets only the points actually readable: ' + messyMark.record.awarded);
  assert.equal(messyMark.record.markingUnsure, true);
  assert.match(messyMark.record.markingNote, /confidence 38%/i);
  const fixedText = 'Alveoli have a large surface area and walls one cell thick. A dense capillary network surrounds them.';
  const fixed = WB.markTyped({ kind: 'lesson', question: bioQ, answerText: fixedText, recognition: { rawText: messy, engine: 'tesseract.js', confidence: 38, edited: true, text: fixedText } });
  assert.equal(fixed.record.awarded, 3, 'edited correct text earns the 3 model points');
  assert.equal(fixed.record.recognition.method, 'ocr-edited');
  assert.ok(fixed.record.teachPoints.length >= 3);
  const empty = WB.markTyped({ kind: 'lesson', question: bioQ, answerText: '', ink: { image: 'data:image/png;base64,AAAA', strokes: 2, width: 400, height: 300 } });
  assert.equal(empty.ok, false);
  assert.equal(empty.needsTyped, true);
  assert.match(empty.gap, /will not guess a mark from ink/i);
});

test('real browser page and app wiring keep pen capture, unsure correction and the maths answer box', () => {
  const html = wbServer.PAGE;
  ['pointerdown', 'pointermove', 'pressure', 'getCoalescedEvents', 'pointerType', 'touch', 'pen', 'pointerup', 'pointercancel'].forEach(function (s) {
    assert.ok(html.includes(s), 'whiteboard page includes ' + s);
  });
  const actions = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-actions.js'), 'utf8');
  assert.ok(actions.includes('data-wb-ocr-status="unsure"'), 'unsure OCR shows a clear panel');
  assert.ok(actions.includes('data-wb-mark-unsure'), 'unsure marking note is shown');
  assert.ok(actions.includes('data-teach-points'), 'targeted re-teach is shown on typed feedback');
  assert.ok(actions.includes('mathAnswerBoxHtml') && actions.includes('data-math-preview'), 'LaTeX answer box and preview stay wired');
});
