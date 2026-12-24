'use strict';
/* Round 44: Symbol-font private-use characters become real Unicode before display and marking. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const Mode = require('../../src/core/past-paper-mode');
const Marker = require('../../src/core/past-paper-marker');
const ROOT = path.resolve(__dirname, '..', '..');

const MAP = [
  ['\uF0E0', '→'], ['\uF0AC', '←'], ['\uF0AE', '→'], ['\uF0AD', '↑'], ['\uF0AF', '↓'],
  ['\uF0B1', '±'], ['\uF0B3', '≥'], ['\uF0A3', '≤'], ['\uF0B4', '×'], ['\uF0B8', '÷'],
  ['\uF0B0', '°'], ['\uF0BB', '≈'], ['\uF0B9', '≠'], ['\uF0B7', '•'], ['\uF0D6', '√'],
  ['\uF0B5', '∝'], ['\uF0A5', '∞'], ['\uF0DE', '⇒'], ['\uF0DB', '⇔'], ['\uF0E5', '∑'],
  ['\uF0AB', '↔'], ['\uF0A2', '′'], ['\uF0A4', '⁄'], ['\uF0B2', '″'], ['\uF0B6', '∂'],
  ['\uF0BA', '≡'], ['\uF0BC', '…'], ['\uF0D7', '⋅'], ['\uF0DC', '⇐'], ['\uF0DD', '⇑'], ['\uF0DF', '⇓']
];

test('Round 44: confirmed Symbol-font private-use codes map to real Unicode', () => {
  for (const [pua, real] of MAP) {
    assert.equal(Mode.normalisePrivateUse(pua), real, 'U+' + pua.codePointAt(0).toString(16).toUpperCase());
  }
});

test('Round 44: the mark-scheme band normalises U+F0E0 and other private-use symbols', () => {
  const raw = [
    '1(b)(i) S + O2 \uF0E0 SO2 1',
    'N2 + 3H2 \uF0DB 2NH3',
    'Work: 2 \uF0B4 3 = 6; 6 \uF0B8 2 = 3',
    'Area = 4 cm²; ±0.5 \uF0B0C; \uF0BB 25 \uF0B0C; \uF0A3 30 \uF0B0C; \uF0B3 20 \uF0B0C'
  ].join('\n');
  const band = Mode.extractMarkSchemeFromPages([raw], '1');
  assert.equal(band.found, true);
  assert.match(band.text, /S \+ O2 → SO2/);
  assert.ok(band.text.includes('N2 + 3H2 ⇔ 2NH3'));
  assert.ok(band.text.includes('2 × 3 = 6; 6 ÷ 2 = 3'));
  assert.ok(band.text.includes('±0.5 °C; ≈ 25 °C; ≤ 30 °C; ≥ 20 °C'));
  assert.ok(!/[\uE000-\uF8FF]/.test(band.text), 'no private-use characters reach the band');
  assert.ok(band.lines.every(function (line) { return !/[\uE000-\uF8FF]/.test(line); }));
  const q = Mode.extractQuestionFromPages(['1 S + O2 \uF0E0 SO2 (1 mark)'], '1');
  assert.equal(q.found, true);
  assert.match(q.questionText, /S \+ O2 → SO2/);
});

test('Round 44: unknown private-use characters never become empty or invisible', () => {
  for (const unknown of ['\uE000', '\uF8FF', '\u{F0000}', '\u{100000}']) {
    const out = Mode.normalisePrivateUse(unknown);
    assert.equal(out, '[?]');
    assert.ok(out.length > 0, 'fallback is not empty');
  }
  const band = Mode.extractMarkSchemeFromPages(['1(b)(i) S + O2 \uF0E0 SO2\nUnknown \uF8FF and \uE000 (1)'], '1');
  assert.ok(band.text.includes('Unknown [?] and [?]'));
  assert.ok(!/[\uE000-\uF8FF]/.test(band.text));
  assert.ok(band.text.length > 0);
});

test('Round 44: the strict marker prompt and Groq request use the real Unicode arrow', async () => {
  const rawScheme = '1(b)(i) S + O2 \uF0E0 SO2 1';
  const prompt = Marker.buildStrictExaminerPrompt({
    questionNumber: '1(b)(i)', questionText: 'S + O2 \uF0E0 SO2',
    markSchemeText: rawScheme, markSchemeLines: [rawScheme],
    answer: 'SO2', marksAvailable: 1
  });
  assert.ok(prompt.user.includes('S + O2 → SO2'));
  assert.ok(!/[\uE000-\uF8FF]/.test(prompt.user));
  assert.equal(prompt.temperature, 0);

  let seenBody = null;
  const fetchImpl = async function (url, init) {
    seenBody = JSON.parse(String(init.body));
    const content = JSON.stringify({
      marksAwarded: 1, marksAvailable: 1,
      earned: [{ point: '1(b)(i) S + O2 → SO2', quote: 'SO2', marks: 1 }],
      missed: [], why: []
    });
    return {
      ok: true, status: 200,
      text: async function () { return JSON.stringify({ choices: [{ message: { content: content } }] }); },
      json: async function () { return { choices: [{ message: { content: content } }] }; }
    };
  };
  const res = await Marker.markWithGroq({
    questionNumber: '1(b)(i)', questionText: 'S + O2 \uF0E0 SO2',
    markSchemeText: rawScheme, markSchemeLines: [rawScheme],
    answer: 'SO2', marksAvailable: 1
  }, { settingsAi: { groqAi: true, groqApiKey: 'gsk_round44_test_key_1234567890abcdef' }, fetchImpl: fetchImpl });
  assert.equal(res.ok, true);
  assert.ok(seenBody.messages[1].content.includes('S + O2 → SO2'));
  assert.ok(!/[\uE000-\uF8FF]/.test(seenBody.messages[1].content));
});

test('Round 44: both the band and the result panel call the private-use normaliser', () => {
  const ui = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-pastpapers.js'), 'utf8');
  assert.match(ui, /normalisePrivateUse\(P\.schemeText\)/);
  assert.match(ui, /normalisePrivateUse\(r\.markSchemeText/);
});
