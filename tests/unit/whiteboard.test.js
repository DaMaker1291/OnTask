'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const WB = require('../../src/core/whiteboard');
const E = require('../../src/core/engine');
const B = require('../../src/core/lesson-bank');
const L = require('../../src/core/lesson');
const M = require('../../src/core/mock-papers');
const ocr = require('../../src/main/ocr');
const inkHandoff = require('../../src/main/ink-handoff');
const wbServer = require('../../src/main/whiteboard-server');
const { CASES, bioQ, mathsQ, chemQ } = require('../helpers/handwriting-samples');
const { wordAccuracy, meanAccuracy } = require('../helpers/ocr-metrics');

const ROOT = path.resolve(__dirname, '..', '..');
const FIX = path.join(ROOT, 'tests', 'fixtures', 'handwriting');
const MANIFEST = JSON.parse(fs.readFileSync(path.join(FIX, 'manifest.json'), 'utf8'));
const NOW = new Date(2026, 11, 18, 9, 0, 0).getTime();

function fixtureInk(id) {
  const buf = fs.readFileSync(path.join(FIX, id + '.png'));
  return { image: 'data:image/png;base64,' + buf.toString('base64'), strokes: 40, width: 1450, height: 600, buf: buf };
}
const bioLesson = L.cleanLesson(B.getLesson('biology-gas-exchange-six-mark-gcse'), { source: 'builtin' });
const molesQ = { type: 'numeric', prompt: 'Calculate the number of moles in 8 g of oxygen gas (Mr = 32). Include the unit.', answer: 0.25, unit: 'mol', tolerance: 0.001, why: 'n = m / Mr = 8 / 32 = 0.25 mol.', reteach: 'moles = mass / Mr.' };
const bioPartial = 'Alveoli have a large surface area and walls one cell thick, so oxygen diffuses into the blood. Ventilation keeps a steep concentration gradient.';

test('offline reader is bundled in vendor/ocr with Tesseract, LSTM core and English traineddata (nothing downloaded at run time)', () => {
  const root = ocr.vendorRoot();
  assert.ok(fs.existsSync(path.join(root, 'tessdata', 'eng.traineddata')), 'English traineddata is committed locally');
  assert.ok(fs.statSync(path.join(root, 'tessdata', 'eng.traineddata')).size > 1000000, 'traineddata is the real file');
  assert.ok(fs.existsSync(path.join(root, 'node_modules', 'tesseract.js', 'src', 'index.js')), 'tesseract.js is vendored');
  assert.ok(fs.existsSync(path.join(root, 'node_modules', 'tesseract.js-core', 'tesseract-core-lstm.wasm')), 'LSTM wasm core is vendored');
  assert.match(WB.recognitionInfo().engine, /tesseract\.js/);
  assert.match(WB.recognitionInfo().engine, /tessdata_best|traineddata/);
  assert.equal(WB.recognitionInfo().available, true);
  assert.equal(WB.recognitionInfo().automatic, true);
  assert.equal(WB.recognitionInfo().reliable, 'needs-check');
  assert.match(fs.readFileSync(path.join(root, 'node_modules', 'tesseract.js', 'src', 'worker-script', 'node', 'getCore.js'), 'utf8'), /require\('tesseract\.js-core\/tesseract-core-lstm'\)/, 'portable LSTM core is selected');
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.ok(pkg.dependencies && pkg.dependencies['tesseract.js'], 'tesseract.js is a real app dependency');
});

test('handwriting fixtures: at least 12 pen-stroke PNGs across neat print, joined-up, tilted, small and crossings-out styles for biology, 3-mark maths and chemistry', () => {
  assert.ok(CASES.length >= 12, 'at least 12 samples');
  assert.equal(CASES.length, 15);
  assert.ok(CASES.length === MANIFEST.samples.length);
  const styles = new Set(CASES.map(c => c.style));
  ['neat', 'joined', 'tilted', 'small', 'crossings'].forEach(st => assert.ok(styles.has(st), 'has ' + st + ' style'));
  assert.ok(CASES.filter(c => c.subject === 'Biology' && c.total === 6).length >= 4, '6-mark biology samples');
  assert.ok(CASES.filter(c => c.subject === 'Mathematics' && c.total === 3).length >= 4, '3-mark maths working samples');
  assert.ok(CASES.some(c => c.subject === 'Mathematics' && /[=/\^]/.test(c.text)), 'maths includes numbers and symbols');
  assert.ok(CASES.filter(c => c.subject === 'Chemistry').length >= 4, 'short chemistry samples');
  CASES.forEach(c => {
    assert.ok(fs.existsSync(path.join(FIX, c.id + '.png')), c.id + ' fixture exists');
    const ink = fixtureInk(c.id);
    assert.equal(ink.buf.slice(0, 8).toString('hex'), '89504e470d0a1a0a', c.id + ' is a real PNG');
    assert.ok(ink.buf.length > 1500, c.id + ' has real ink pixels');
    const meta = MANIFEST.samples.find(s => s.id === c.id);
    assert.equal(meta.style, c.style);
    assert.equal(meta.total, c.total);
    assert.ok(!meta.expected.includes('~~'), 'expected answer drops crossed-out words');
  });
  assert.match(MANIFEST.note, /not a computer font/i);
});

test('real OCR pipeline reads all 15 handwriting samples, marks through the mark scheme and never fakes a mark; edit box text reaches the mark-scheme mark', async () => {
  const st = E.migrate(E.createInitialState()); st.meta.onboardingComplete = true; st.meta.studentName = 'sb';
  const eng = new E(st, NOW);
  const rows = []; let rawAwardedTotal = 0, correctedAwardedTotal = 0, expectedTotal = 0;
  for (let i = 0; i < CASES.length; i++) {
    const c = CASES[i];
    const ink = fixtureInk(c.id);
    const res = await ocr.recognize(ink.image);
    assert.equal(res.ok, true, c.id + ' OCR ok: ' + (res.error || ''));
    assert.match(res.engine, /tesseract\.js/);
    assert.ok(res.confidence >= 0 && res.confidence <= 100, c.id + ' confidence in range');
    assert.ok(res.ms >= 0);
    const recognised = String(res.text || '');
    const expected = MANIFEST.samples.find(s => s.id === c.id).expected;
    const wa = wordAccuracy(expected, recognised);
    const recognition = { rawText: recognised, engine: res.engine, confidence: res.confidence, ms: res.ms, edited: false };
    const base = { kind: 'lesson', question: c.question, title: c.id, subject: c.subject, prompt: c.question.prompt, questionRef: 'ocr-' + c.id, ink: ink };
    const rawMark = WB.markTyped(Object.assign({}, base, { answerText: recognised, recognition: recognition }));
    assert.ok(rawMark.ok, c.id + ' raw OCR text is marked (never made up)');
    assert.equal(rawMark.record.total, c.total);
    assert.ok(rawMark.record.awarded >= 0 && rawMark.record.awarded <= c.total);
    assert.equal(rawMark.record.recognisedText, recognised.trim());
    assert.equal(rawMark.record.ink.image, ink.image, 'ink image is kept');
    assert.equal(rawMark.record.recognition.automatic, true);
    assert.equal(rawMark.record.recognition.edited, false);
    assert.equal(rawMark.record.recognition.method, recognised.trim() ? 'ocr' : 'ink-only');
    assert.match(rawMark.record.recognition.engine, /tesseract\.js/);
    if (recognised.trim()) assert.equal(rawMark.record.answer, recognised.trim());
    rawAwardedTotal += rawMark.record.awarded;

    // Student checks the recognised text and fixes any misread words in the edit box.
    const editedRecognition = Object.assign({}, recognition, { edited: recognised.trim() !== expected, text: expected });
    const editedMark = WB.markTyped(Object.assign({}, base, { answerText: expected, recognition: editedRecognition }));
    assert.equal(editedMark.record.total, c.total, c.id + ' total');
    assert.equal(editedMark.record.awarded, c.target, c.id + ' edited text must reach the mark-scheme mark');
    assert.equal(editedMark.record.correct, c.target === c.total && c.total > 0 && c.target >= (c.question.minPoints || 1), c.id + ' correct flag');
    assert.deepEqual(editedMark.record.missingPoints, editedMark.record.points.filter(p => !p.earned).map(p => p.label), c.id + ' missing points match');
    assert.equal(editedMark.record.recognition.method, editedRecognition.edited ? 'ocr-edited' : 'ocr');
    assert.equal(editedMark.record.recognisedText, recognised.trim(), c.id + ' raw OCR text is saved too');
    if (c.total === 6 && c.target < 6) {
      assert.ok(editedMark.record.missingPoints.length > 0, c.id + ' names missing points');
      assert.ok(editedMark.record.teachMissing && editedMark.record.model && editedMark.record.retry, c.id + ' teaches missing points and offers retry');
    }
    // Save both raw and edited marked answers through the real engine History.
    const savedRaw = eng.markWhiteboard(Object.assign({}, base, { answerText: recognised, recognition: recognition, ink: { image: ink.image, strokes: ink.strokes, width: ink.width, height: ink.height } }), NOW + i * 2);
    assert.equal(savedRaw.record.recognisedText, recognised.trim());
    const savedEdited = eng.markWhiteboard(Object.assign({}, base, { answerText: expected, recognition: editedRecognition, ink: { image: ink.image, strokes: ink.strokes, width: ink.width, height: ink.height } }), NOW + i * 2 + 1);
    assert.equal(savedEdited.record.recognisedText, recognised.trim());
    assert.equal(savedEdited.record.awarded, c.target);
    assert.ok(savedEdited.record.summary, 'feedback saved');
    assert.ok(savedEdited.record.ink && savedEdited.record.ink.image.startsWith('data:image/png;base64,'), 'saved ink PNG');
    correctedAwardedTotal += editedMark.record.awarded; expectedTotal += c.target;
    rows.push({ id: c.id, style: c.style, subject: c.subject, rawMark: rawMark.record.awarded, editedMark: editedMark.record.awarded, total: c.total, target: c.target, wordAccuracyPct: Math.round(wa.accuracy * 1000) / 10, confidence: Math.round(res.confidence), recognised: recognised.replace(/\s+/g, ' ').trim() });
  }
  const mean = meanAccuracy(rows.map(r => r.wordAccuracyPct));
  // Printed table is the honest test report (kept in README as well).
  console.log('\n[handwriting OCR report] (synthetic pen-stroke samples; raw OCR text vs edited text)');
  rows.forEach(r => console.log('  ' + r.id.padEnd(26) + r.style.padEnd(10) + ' word-accuracy ' + String(r.wordAccuracyPct).padStart(5) + '%  raw ' + r.rawMark + '/' + r.total + '  edited ' + r.editedMark + '/' + r.total + '  mark-scheme ' + r.target + '/' + r.total));
  console.log('  mean word accuracy: ' + mean.toFixed(1) + '% | raw OCR total: ' + rawAwardedTotal + '/' + expectedTotal + ' | after edit box: ' + correctedAwardedTotal + '/' + expectedTotal);
  assert.equal(correctedAwardedTotal, expectedTotal, 'after fixing misread words every sample gets its mark-scheme mark');
  assert.ok(mean > 60, 'real reader has useful word accuracy, mean=' + mean.toFixed(1));
  assert.ok(rows.some(r => r.rawMark < r.target), 'raw OCR can underscore: the edit box is needed before marking');
  assert.ok(rows.filter(r => r.style === 'joined' || r.style === 'crossings').every(r => r.wordAccuracyPct < 90), 'joined and crossed-out styles are honestly imperfect');
  const hist = eng.derive(NOW + 100).whiteboardHistory;
  assert.equal(hist.length, CASES.length * 2, 'ink, recognised text, mark and feedback saved for every marked answer');
  assert.ok(hist.every(w => w.ink && w.ink.image && w.recognisedText !== undefined && w.summary !== undefined && w.recognition.engine), 'History record has ink, recognised text, mark and feedback');
});

test('whiteboard marks typed fallback, numeric value and unit, and proof rubric rows; ink alone never gets a fake mark', () => {
  const right = WB.markTyped({ kind: 'lesson', question: bioQ, answerText: 'Alveoli have a large surface area and walls one cell thick. A dense capillary network surrounds them. Ventilation brings fresh air. This keeps a steep concentration gradient. Oxygen diffuses into the blood and carbon dioxide diffuses out.', ink: fixtureInk('bio-neat-full') });
  assert.equal(right.ok, true); assert.equal(right.record.awarded, 6); assert.equal(right.record.total, 6); assert.equal(right.record.recognition.method, 'typed-fallback');
  const partial = WB.markTyped({ kind: 'lesson', question: bioQ, answerText: bioPartial, ink: fixtureInk('bio-neat-full') });
  assert.equal(partial.record.awarded, 5); assert.ok(partial.record.missingPoints.some(m => /capillary/i.test(m))); assert.ok(partial.record.teachMissing && partial.record.model && partial.record.retry);
  const wrong = WB.markTyped({ kind: 'lesson', question: bioQ, answerText: 'The lungs are in the thorax and the heart pumps blood.', ink: fixtureInk('bio-neat-full') });
  assert.equal(wrong.record.awarded, 0); assert.equal(wrong.record.total, 6);
  const molesRight = WB.markTyped({ kind: 'lesson', question: molesQ, answerText: 'n = 8 / 32 = 0.25 mol', ink: fixtureInk('chem-neat-right') });
  assert.equal(molesRight.record.awarded, 2); assert.equal(molesRight.record.total, 2);
  const molesWrongUnit = WB.markTyped({ kind: 'lesson', question: molesQ, answerText: '0.25 g', ink: fixtureInk('chem-neat-right') });
  assert.equal(molesWrongUnit.record.awarded, 1); assert.ok(molesWrongUnit.record.missingPoints.some(m => /unit/i.test(m)));
  const molesWrongValue = WB.markTyped({ kind: 'lesson', question: molesQ, answerText: '0.5 mol', ink: fixtureInk('chem-neat-right') });
  assert.equal(molesWrongValue.record.awarded, 1);
  // Numeric with OCR recognition keeps the OCR metadata.
  const numericOcr = WB.markTyped({ kind: 'lesson', question: molesQ, answerText: '0.25 mol', ink: fixtureInk('chem-neat-right'), recognition: { rawText: '0.25 mol', engine: 'tesseract.js', confidence: 80, edited: false } });
  assert.equal(numericOcr.record.recognition.method, 'ocr'); assert.equal(numericOcr.record.awarded, 2);
  // Ink only (reader returned no text): never a fake mark, History unchanged.
  const st = E.migrate(E.createInitialState()); st.meta.onboardingComplete = true; st.meta.studentName = 'sb';
  const eng = new E(st, NOW);
  const noText = eng.markWhiteboard({ kind: 'lesson', question: bioQ, title: bioLesson.title, ink: fixtureInk('bio-neat-full') }, NOW);
  assert.equal(noText.ok, false); assert.equal(noText.marked, false); assert.equal(noText.needsTyped, true);
  assert.match(noText.gap, /will not guess a mark from ink/i);
  assert.equal(eng.derive(NOW + 1).whiteboardHistory.length, 0, 'unreadable ink adds no fake mark to History');
  // Proof: rubric rows through the mock paper mark scheme.
  const paper = M.getPaper('imo-mock-1');
  const q = paper.questions.find(x => x.kind === 'written');
  assert.ok(q, 'IMO mock has a proof question');
  const proof = WB.markTyped({ kind: 'mock', mockQuestion: q, title: 'Mock paper: ' + paper.title, paperId: paper.id, track: 'imo', subject: 'Mathematics', answerText: 'n^2 + n = n(n + 1). One of n and n + 1 is even, so the product is even.', ink: fixtureInk('maths-neat-right'), prompt: q.prompt, recognition: { rawText: 'n^2 + n = n(n + 1). One of n and n + 1 is even, so the product is even.', engine: 'tesseract.js', confidence: 70, edited: false } });
  assert.equal(proof.ok, true); assert.equal(proof.record.recognition.method, 'ocr');
  assert.ok(proof.record.points.length >= 2, 'proof is checked row by row against the rubric');
  proof.record.points.forEach(p => assert.equal(typeof p.earned, 'boolean'));
  assert.ok(proof.record.awarded >= 1);
  assert.ok(proof.record.total === q.marks || proof.record.total > 0);
});

test('Freebuff handoff saves ink.png, question.md with question and mark scheme, and prompt.txt in one folder', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-handoff-'));
  try {
    const ink = fixtureInk('bio-neat-full');
    const meta = { kind: 'lesson', title: bioLesson.title, subject: 'Biology', questionRef: 'biology-gas-exchange-six-mark-gcse:final', stepLabel: 'Final check', prompt: bioQ.prompt, marks: 6, questionType: 'written', keyPoints: bioQ.keyPoints, model: bioQ.model, why: bioQ.why, reteach: bioQ.reteach };
    const saved = inkHandoff.save({ baseDir: tmp, image: ink.image, meta: meta, recognisedText: 'Alveoli have a large surface area' });
    assert.ok(fs.existsSync(saved.folder), 'folder exists');
    assert.equal(path.dirname(saved.imagePath), saved.folder);
    assert.equal(path.dirname(saved.questionPath), saved.folder);
    assert.equal(path.dirname(saved.promptPath), saved.folder);
    assert.ok(fs.readFileSync(saved.imagePath).equals(ink.buf), 'ink PNG saved byte for byte');
    const qText = fs.readFileSync(saved.questionPath, 'utf8');
    assert.match(qText, /Describe how the structure of the alveoli/);
    assert.match(qText, /Mark scheme/);
    assert.match(qText, /large surface area/);
    assert.match(qText, /capillary network/);
    assert.match(qText, /Model answer:/);
    assert.match(qText, /OnTask OCR draft/);
    const prompt = fs.readFileSync(saved.promptPath, 'utf8');
    assert.match(prompt, /read my handwritten whiteboard answer and mark it point by point/i);
    assert.ok(prompt.includes(saved.folder) && prompt.includes(saved.imagePath) && prompt.includes(saved.questionPath), 'prompt names the folder and both files');
    assert.equal(saved.prompt, prompt);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});

test('local whiteboard server serves the pen page and accepts only token-tagged ink submissions', async () => {
  let got = null;
  const srv = await wbServer.start({ port: 0, host: '127.0.0.1', onSubmit: p => { got = p; } });
  try {
    assert.match(srv.url, /^http:\/\/127\.0\.0\.1:\d+\/whiteboard\?token=/);
    const html = await (await fetch(srv.url)).text();
    ['Pen', 'Eraser', 'Undo', 'Clear', 'Done', 'pointerdown', '/api/submit', 'Tesseract'].forEach(word => assert.ok(html.includes(word), 'whiteboard page includes ' + word));
    const bad = await fetch(srv.url.replace(/token=.*/, 'token=wrong'));
    assert.equal(bad.status, 403);
    const ink = fixtureInk('chem-neat-right');
    const ok = await (await fetch('http://127.0.0.1:' + srv.port + '/api/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: srv.token, session: 's1', image: ink.image, strokes: ink.strokes, width: ink.width, height: ink.height }) })).json();
    assert.equal(ok.ok, true);
    assert.ok(got && got.session === 's1' && got.image.startsWith('data:image/png;base64,') && got.strokes === ink.strokes);
    const badPost = await fetch('http://127.0.0.1:' + srv.port + '/api/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: 'nope', image: 'x' }) });
    assert.equal(badPost.status, 403);
  } finally { await srv.close(); await ocr.closeShared(); }
});
