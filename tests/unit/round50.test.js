'use strict';
/* Round 50: scanned trial layout cleanup, duplicate part merge, own-bracket marks and OCR confidence. */
const test = require('node:test');
const assert = require('node:assert/strict');
const Mode = require('../../src/core/past-paper-mode');
const Ocr = require('../../src/main/ocr');
const fx = require('../fixtures/round50/trial-pages.json');

test('Round 50: reconstructed trial finds Q1 and Q3, drops duplicate parts, reads own brackets and stops Q2 before Q3', () => {
  const q1 = Mode.extractQuestionPartsFromPages(fx.pages, '1');
  assert.equal(q1.found, true, 'Q1 must be found after the bare 1 on page 2');
  assert.equal(q1.parts.length, 1);
  assert.equal(q1.parts[0].label, '1');
  assert.equal(q1.parts[0].marksAvailable, 2, 'Q1 keeps its own (2) mark');
  assert.match(q1.parts[0].questionText, /The diagram shows a plant cell\./);
  assert.match(q1.parts[0].questionText, /Name the part labelled X\. \(2\)/);
  assert.equal(q1.stoppedAtNextQuestion, true);

  const q2 = Mode.extractQuestionPartsFromPages(fx.pages, '2');
  assert.equal(q2.found, true);
  assert.deepEqual(q2.parts.map(function (p) { return p.label; }), ['2(a)(i)', '2(a)(ii)', '2(a)(iii)', '2(b)']);
  assert.equal(new Set(q2.parts.map(function (p) { return p.label; })).size, q2.parts.length, 'no duplicate part labels');
  assert.deepEqual(q2.parts.map(function (p) { return p.marksAvailable; }), [1, 2, 3, 4]);
  assert.match(q2.parts[0].questionText, /State what is meant by osmosis/);
  assert.doesNotMatch(q2.parts[0].questionText, /The graph shows|\(5\)/);
  assert.match(q2.parts[2].questionText, /Explain the change in mass of the potato/);
  assert.match(q2.parts[3].questionText, /Explain why the potato lost mass/);
  assert.doesNotMatch(q2.questionText, /The graph shows|\(5\)/, 'Q3 content and mark 5 must not bleed into Q2');
  assert.equal(q2.stoppedAtNextQuestion, true);
  q2.parts.forEach(function (p) {
    assert.match(p.questionText, /A student investigated osmosis in potato cells\./, p.label + ' keeps the question stem');
  });

  const q3 = Mode.extractQuestionPartsFromPages(fx.pages, '3');
  assert.equal(q3.found, true, 'Q3 must be found after the bare 3 on page 3');
  assert.equal(q3.parts.length, 1);
  assert.equal(q3.parts[0].label, '3');
  assert.equal(q3.parts[0].marksAvailable, 5);
  assert.match(q3.parts[0].questionText, /The graph shows the results\./);
});

test('Round 50: reconstructed trial mark schemes map to the right parts and marks', () => {
  const expected = {
    '1': { part: '1', marks: 2, match: /cell wall/ },
    '2(a)(i)': { part: '2(a)(i)', marks: 1, match: /partially permeable membrane/ },
    '2(a)(ii)': { part: '2(a)(ii)', marks: 2, match: /measure mass before and after/ },
    '2(a)(iii)': { part: '2(a)(iii)', marks: 3, match: /water enters by osmosis/ },
    '2(b)': { part: '2(b)', marks: 4, match: /water leaves by osmosis/ },
    '3': { part: '3', marks: 5, match: /upward trend/ }
  };
  Object.keys(expected).forEach(function (label) {
    const s = Mode.extractMarkSchemeFromPages(fx.schemePages, label);
    assert.equal(s.found, true, label + ' scheme band found');
    assert.match(s.text, expected[label].match);
  });
  assert.equal(Mode.countSchemeMarks([fx.schemePages[0].split('\n')[3]]), 2);
});

test('Round 50: marks come from the part own bracket before a stray later standalone mark', () => {
  const pages = [
    '1 A question.\n' +
    '(a) Part one gets its own mark. (3)\n' +
    '(2)\n' +
    '(b) Part two has its mark under the question.\n' +
    '(1)\n' +
    '(2 marks)'
  ];
  const r = Mode.extractQuestionPartsFromPages(pages, '1');
  assert.equal(r.found, true);
  assert.deepEqual(r.parts.map(function (p) { return p.label; }), ['1(a)', '1(b)']);
  assert.deepEqual(r.parts.map(function (p) { return p.marksAvailable; }), [3, 1]);
  assert.doesNotMatch(r.parts[0].questionText, /\(2\)\s*$/, 'stray standalone mark is not in part text');
});

test('Round 50: OCR layout sorts blocks into reading order and strips headers and margin numbers', () => {
  function line(words, y, x0, h) {
    const ws = words.map(function (w, i) {
      const text = String(w.t);
      const x = w.x != null ? w.x : x0 + i * 90;
      return { text: text, confidence: w.c != null ? w.c : 94, bbox: { x0: x, y0: y, x1: x + text.length * 10, y1: y + h } };
    });
    return {
      bbox: { x0: ws[0].bbox.x0, y0: y, x1: ws[ws.length - 1].bbox.x1, y1: y + h },
      words: ws,
      text: words.map(function (w) { return w.t; }).join(' ')
    };
  }
  const header = line([{ t: 'Do', x: 50 }, { t: 'not', x: 95 }, { t: 'write', x: 150 }, { t: 'outside', x: 225 }, { t: 'the', x: 310 }, { t: 'box', x: 355 }], 30, 50, 20);
  const pageNoTop = line([{ t: '2', x: 1180, c: 91 }], 28, 1180, 20);
  const q1 = line([{ t: '1', x: 52, c: 96, bold: true }], 170, 52, 30);
  const stem = line([{ t: 'The', x: 52 }, { t: 'diagram', x: 100 }, { t: 'shows', x: 190 }, { t: 'a', x: 255 }, { t: 'plant', x: 275 }, { t: 'cell.', x: 340 }], 240, 52, 28);
  const part = line([{ t: '(a)', x: 52 }, { t: 'Name', x: 100 }, { t: 'the', x: 170 }, { t: 'part', x: 220 }, { t: 'labelled', x: 280 }, { t: 'X.', x: 370 }], 320, 52, 28);
  const marginDigit = line([{ t: '3', x: 1182, c: 88 }], 322, 1182, 28);
  const mark = line([{ t: '(1)', x: 1040, c: 93 }], 370, 1040, 24);
  const dup = line([{ t: '(a)', x: 52 }, { t: 'Name', x: 100 }, { t: 'the', x: 170 }, { t: 'part', x: 220 }, { t: 'labelled', x: 280 }, { t: 'X.', x: 370 }], 321, 52, 28);
  const q2 = line([{ t: '2', x: 52, c: 96 }, { t: 'A', x: 95 }, { t: 'student', x: 125 }, { t: 'investigated', x: 220 }, { t: 'osmosis', x: 365 }, { t: 'in', x: 450 }, { t: 'potato', x: 480 }, { t: 'cells.', x: 565 }], 450, 52, 28);
  // Put the blocks in a deliberately scrambled order, like Tesseract block columns.
  const data = {
    confidence: 94,
    text: 'raw unsorted',
    blocks: [
      { paragraphs: [{ lines: [q2, part, dup] }] },
      { paragraphs: [{ lines: [mark, marginDigit, header] }] },
      { paragraphs: [{ lines: [stem, pageNoTop, q1] }] }
    ]
  };
  const layout = Ocr.layoutPaperText(data, { width: 1240, height: 1754, page: 2 });
  assert.deepEqual(layout.lines, [
    '1',
    'The diagram shows a plant cell.',
    '(a) Name the part labelled X.',
    '(1)',
    '2 A student investigated osmosis in potato cells.'
  ]);
  assert.doesNotMatch(layout.text, /Do not write outside the box/);
  assert.doesNotMatch(layout.text, /(^|\n)2(\n|$)/, 'top page number 2 is dropped');
  assert.ok(layout.confidence >= 80);
  const parsed = Mode.extractQuestionPartsFromPages([layout.text], '1');
  assert.equal(parsed.found, true);
  assert.equal(parsed.parts[0].marksAvailable, 1);
});

test('Round 50: OCR uncertainty is detected from low confidence and garbled text', () => {
  assert.equal(Ocr.isPaperTextUnsure('1 The diagram shows a plant cell. (2)', 94), false);
  assert.equal(Ocr.isPaperTextUnsure('1 The diagram shows a plant cell. (2)', 48), true);
  assert.equal(Ocr.isPaperTextUnsure('~|~ xyz!! qqqq ~~~~ |~~', 85), true);
  assert.equal(Ocr.isPaperTextUnsure('', 90), true);
});
