'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const zlib = require('node:zlib');
const WB = require('../../src/core/whiteboard');
const E = require('../../src/core/engine');
const B = require('../../src/core/lesson-bank');
const L = require('../../src/core/lesson');
const M = require('../../src/core/mock-papers');
const wbServer = require('../../src/main/whiteboard-server');

const NOW = new Date(2026, 11, 18, 9, 0, 0).getTime();

/* Render real ink strokes to a PNG data URL (no external libraries). */
function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length, 0);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td), 0);
  return Buffer.concat([len, td, crc]);
}
function strokesToPngDataUrl(strokes, w, h) {
  w = w || 360; h = h || 200;
  const px = Buffer.alloc(w * h * 3, 255);
  const set = (x, y) => { x = Math.round(x); y = Math.round(y); for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && xx < w && yy >= 0 && yy < h) { const i = (yy * w + xx) * 3; px[i] = 20; px[i + 1] = 35; px[i + 2] = 30; } } };
  strokes.forEach(st => { for (let i = 1; i < st.length; i++) { const [x0, y0] = st[i - 1], [x1, y1] = st[i]; const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); for (let k = 0; k <= steps; k++) set(x0 + (x1 - x0) * k / steps, y0 + (y1 - y0) * k / steps); } });
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * 3 + 1)] = 0; px.copy(raw, y * (w * 3 + 1) + 1, y * w * 3, (y + 1) * w * 3); }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
  return 'data:image/png;base64,' + png.toString('base64');
}
/* A mock handwriting sample: several wavy pen strokes like words on a line. */
function inkSample(seed, lines) {
  const strokes = [];
  const rnd = (n) => ((Math.sin(seed * 999 + n * 77.7) + 1) / 2);
  const rows = lines || 3;
  for (let r = 0; r < rows; r++) {
    for (let word = 0; word < 3; word++) {
      const pts = [];
      const x0 = 20 + word * 105 + rnd(r + word) * 10, y0 = 30 + r * 46;
      for (let i = 0; i < 10; i++) pts.push([x0 + i * 7, y0 + Math.sin(i * 1.7 + seed + r + word) * 8 + (rnd(seed + i) - 0.5) * 8]);
      strokes.push(pts);
    }
  }
  return { image: strokesToPngDataUrl(strokes), strokes: strokes.length, width: 360, height: 200, raw: strokes };
}

const bioLesson = L.cleanLesson(B.getLesson('biology-gas-exchange-six-mark-gcse'), { source: 'builtin' });
const bioQ = bioLesson.finalCheck;
const mathsQ = { type: 'numeric', prompt: 'A force of 20 N acts on a 5 kg mass. Work out the acceleration. Include the unit.', answer: 4, unit: 'm/s²', tolerance: 0.01, why: 'a = F/m = 20/5 = 4 m/s².', reteach: 'Divide force by mass and give the unit.' };
const chemQ = { type: 'written', prompt: 'Describe the test and result for chlorine gas. (2 marks)', minPoints: 2, keyPoints: [
  { label: 'damp litmus paper is bleached white', any: ['bleach', 'white', 'litmus'] },
  { label: 'chlorine is a pale green gas', any: ['green', 'pale green'] }
], model: 'Chlorine bleaches damp litmus paper white. It is a pale green gas.', why: 'Chlorine is a pale green gas that bleaches damp litmus paper white.', reteach: 'Learn the test and the colour: damp litmus bleaches; the gas is pale green.' };
const molesQ = { type: 'numeric', prompt: 'Calculate the number of moles in 8 g of oxygen gas (Mr = 32). Include the unit.', answer: 0.25, unit: 'mol', tolerance: 0.001, why: 'n = m / Mr = 8 / 32 = 0.25 mol.', reteach: 'moles = mass / Mr.' };

const bioFull = 'Millions of alveoli give a large surface area. The alveolus wall is one cell thick so the diffusion distance is short. A dense capillary network surrounds each alveolus. Ventilation brings fresh air and removes stale air. This keeps a steep concentration gradient. Oxygen diffuses into the blood and carbon dioxide diffuses out.';
const bioPartial = 'Alveoli have a large surface area and walls one cell thick, so oxygen diffuses into the blood. Ventilation keeps a steep concentration gradient.';
const bioWrong = 'The lungs are in the thorax and the heart pumps blood around the body.';
const bioTwo = 'Alveoli have a large surface area and walls one cell thick.';
const chemFull = 'Chlorine bleaches damp litmus paper white. It is a pale green gas.';
const chemPartial = 'Chlorine bleaches damp litmus paper.';
const chemWrong = 'It pops with a lighted splint and relights a glowing splint.';

const CASES = [
  { id: 'bio-full-6-mark', subject: 'Biology', title: bioLesson.title, question: bioQ, text: bioFull, ink: inkSample(1), expect: { awarded: 6, total: 6, correct: true, missing: [] } },
  { id: 'bio-partial-6-mark', subject: 'Biology', title: bioLesson.title, question: bioQ, text: bioPartial, ink: inkSample(2), expect: { awarded: 5, total: 6, correct: false, missingIncludes: 'capillary' } },
  { id: 'bio-wrong', subject: 'Biology', title: bioLesson.title, question: bioQ, text: bioWrong, ink: inkSample(3), expect: { awarded: 0, total: 6, correct: false, missingCount: 6 } },
  { id: 'bio-two-points', subject: 'Biology', title: bioLesson.title, question: bioQ, text: bioTwo, ink: inkSample(4), expect: { awarded: 2, total: 6, correct: false, missingCount: 4 } },
  { id: 'maths-working-right', subject: 'Mathematics', title: 'Forces and acceleration working', question: mathsQ, text: 'a = F / m = 20 / 5 = 4 m/s²', ink: inkSample(5), expect: { awarded: 2, total: 2, correct: true, missing: [] } },
  { id: 'maths-wrong-value', subject: 'Mathematics', title: 'Forces and acceleration working', question: mathsQ, text: '5 m/s²', ink: inkSample(6), expect: { awarded: 1, total: 2, correct: false, missingIncludes: 'Correct value' } },
  { id: 'maths-missing-unit', subject: 'Mathematics', title: 'Forces and acceleration working', question: mathsQ, text: '4', ink: inkSample(7), expect: { awarded: 1, total: 2, correct: false, missingIncludes: 'Correct unit' } },
  { id: 'maths-working-unit-caret', subject: 'Mathematics', title: 'Forces and acceleration working', question: mathsQ, text: 'a = 20 / 5 = 4.0 m/s^2', ink: inkSample(8), expect: { awarded: 2, total: 2, correct: true, missing: [] } },
  { id: 'chem-right', subject: 'Chemistry', title: 'Chlorine test', question: chemQ, text: chemFull, ink: inkSample(9), expect: { awarded: 2, total: 2, correct: true, missing: [] } },
  { id: 'chem-partial', subject: 'Chemistry', title: 'Chlorine test', question: chemQ, text: chemPartial, ink: inkSample(10), expect: { awarded: 1, total: 2, correct: false, missingIncludes: 'pale green' } },
  { id: 'chem-wrong', subject: 'Chemistry', title: 'Chlorine test', question: chemQ, text: chemWrong, ink: inkSample(11), expect: { awarded: 0, total: 2, correct: false, missingCount: 2 } },
  { id: 'chem-moles', subject: 'Chemistry', title: 'Moles calculation', question: molesQ, text: 'n = m / Mr = 8 / 32 = 0.25 mol', ink: inkSample(12), expect: { awarded: 2, total: 2, correct: true, missing: [] } }
];

test('whiteboard marking test set: 12 real ink images across 6-mark biology, maths working and short chemistry', () => {
  assert.ok(CASES.length >= 10);
  assert.ok(CASES.some(c => c.expect.total === 6 && c.subject === 'Biology'));
  assert.ok(CASES.filter(c => c.subject === 'Biology').length >= 3);
  assert.ok(CASES.filter(c => c.subject === 'Mathematics').length >= 3);
  assert.ok(CASES.filter(c => c.subject === 'Chemistry').length >= 3);
  CASES.forEach(c => {
    assert.match(c.ink.image, /^data:image\/png;base64,/, c.id + ' has a real PNG ink image');
    assert.ok(c.ink.image.length > 500, c.id + ' image has real ink pixels');
    assert.ok(c.ink.raw.length >= 3 && c.ink.raw[0].length >= 5, c.id + ' is built from pen strokes');
  });
});

test('whiteboard marks right and wrong handwritten answers point by point against the mark scheme, saves in History and never fakes a mark', () => {
  const st = E.migrate(E.createInitialState()); st.meta.onboardingComplete = true; st.meta.studentName = 'sb';
  const eng = new E(st, NOW);
  CASES.forEach((c, idx) => {
    const res = eng.markWhiteboard({ kind: 'lesson', question: c.question, title: c.title, subject: c.subject, answerText: c.text, ink: c.ink, prompt: c.question.prompt, questionRef: 'wb-test-' + c.id }, NOW + idx);
    assert.equal(res.ok, true, c.id + ' marked');
    assert.equal(res.marked, true, c.id + ' marked flag');
    const r = res.record;
    assert.equal(r.awarded, c.expect.awarded, c.id + ' awarded');
    assert.equal(r.total, c.expect.total, c.id + ' total');
    assert.equal(r.correct, c.expect.correct, c.id + ' correct');
    if (c.expect.missing) assert.deepEqual(r.missingPoints, c.expect.missing, c.id + ' missing points');
    if (c.expect.missingIncludes) assert.ok(r.missingPoints.some(m => new RegExp(c.expect.missingIncludes, 'i').test(m)), c.id + ' missing should include ' + c.expect.missingIncludes + ', got ' + r.missingPoints.join('; '));
    if (c.expect.missingCount != null) assert.equal(r.missingPoints.length, c.expect.missingCount, c.id + ' missing count');
    assert.ok(r.summary && r.answer === c.text, c.id + ' has summary and typed answer');
    assert.equal(r.recognition.available === true, false, 'offline handwriting OCR is not claimed');
    assert.equal(r.recognition.automatic, false);
    assert.match(r.recognition.gap, /cannot read handwriting offline/i);
    assert.equal(r.recognition.method, 'typed-fallback');
    assert.ok(r.inked !== true && r.ink && r.ink.provided && r.ink.image.indexOf('data:image/png;base64,') === 0, c.id + ' keeps the ink image');
    if (r.total === 6) {
      assert.equal(r.points.length, 6, '6-mark biology answer has each mark-scheme point');
      r.points.forEach(p => assert.equal(typeof p.earned, 'boolean'));
      assert.equal(r.points.filter(p => p.earned).length, r.awarded);
      if (r.awarded < 6) {
        assert.ok(r.teachMissing && r.teachMissing.length > 0, 'teaches the missing points');
        assert.ok(r.model && r.model.length > 20, 'model answer given for missing points');
        assert.equal(r.retry, true, 'offers the question again');
        assert.ok(r.reteach && r.reteach.length > 10);
      }
    }
  });
  const d = eng.derive(NOW + 20);
  assert.equal(d.whiteboardHistory.length, CASES.length, 'every marked whiteboard answer is saved in History');
  const histIds = d.whiteboardHistory.map(w => w.questionRef);
  CASES.forEach(c => assert.ok(histIds.includes('wb-test-' + c.id), 'history has ' + c.id));
  // Ink alone is never marked or guessed.
  const before = d.whiteboardHistory.length;
  const noTyped = eng.markWhiteboard({ kind: 'lesson', question: bioQ, title: bioLesson.title, ink: inkSample(20) }, NOW + 30);
  assert.equal(noTyped.ok, false);
  assert.equal(noTyped.marked, false);
  assert.equal(noTyped.needsTyped, true);
  assert.match(noTyped.gap, /cannot read handwriting offline/i);
  assert.equal(eng.derive(NOW + 31).whiteboardHistory.length, before, 'an unreadable ink-only answer adds no fake mark to History');
});

test('whiteboard supports proof rubric rows via the mock paper mark scheme', () => {
  const paper = M.getPaper('imo-mock-1');
  const q = paper.questions.find(x => x.kind === 'written');
  assert.ok(q, 'IMO mock has a proof question');
  const res = WB.markTyped({ kind: 'mock', mockQuestion: q, title: 'Mock paper: ' + paper.title, paperId: paper.id, track: 'imo', subject: 'Mathematics', answerText: 'n^2 + n = n(n + 1). One of n and n + 1 is even, so the product is even.', ink: inkSample(30), prompt: q.prompt });
  assert.equal(res.ok, true);
  assert.equal(res.marked, true);
  assert.ok(res.record.points.length >= 2, 'proof is checked row by row against the rubric');
  res.record.points.forEach(p => assert.equal(typeof p.earned, 'boolean'));
  assert.ok(res.record.awarded >= 1);
  assert.ok(res.record.total === q.marks || res.record.total > 0);
});

test('local whiteboard server serves the pen page and accepts only token-tagged ink submissions', async () => {
  let got = null;
  const srv = await wbServer.start({ port: 0, host: '127.0.0.1', onSubmit: p => { got = p; } });
  try {
    assert.match(srv.url, /^http:\/\/127\.0\.0\.1:\d+\/whiteboard\?token=/);
    const html = await (await fetch(srv.url)).text();
    ['Pen', 'Eraser', 'Undo', 'Clear', 'Done', 'pointerdown', '/api/submit'].forEach(word => assert.ok(html.includes(word), 'whiteboard page includes ' + word));
    const bad = await fetch(srv.url.replace(/token=.*/, 'token=wrong'));
    assert.equal(bad.status, 403);
    const ink = inkSample(40);
    const ok = await (await fetch('http://127.0.0.1:' + srv.port + '/api/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: srv.token, session: 's1', image: ink.image, strokes: ink.strokes, width: ink.width, height: ink.height }) })).json();
    assert.equal(ok.ok, true);
    assert.ok(got && got.session === 's1' && got.image.startsWith('data:image/png;base64,') && got.strokes === ink.strokes);
    const badPost = await fetch('http://127.0.0.1:' + srv.port + '/api/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: 'nope', image: 'x' }) });
    assert.equal(badPost.status, 403);
  } finally { await srv.close(); }
});
