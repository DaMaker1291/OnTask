'use strict';
/* Round 47: real-paper fixes from the iMac papers folder. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const Mode = require('../../src/core/past-paper-mode');
const ROOT = path.resolve(__dirname, '..', '..');

// Real Jan 2021 Chemistry 2CR page 3: tail labels under (a), a drawing part
// (b), and a whole-question total line at the bottom of 1(c).
const Q_2CR = [
  '1 Substances can exist as solids, liquids or gases.',
  '(a) (i) Give the change of state that occurs when a substance melts.',
  '(1)',
  '....................................................................................................................................................................................................................',
  '(ii) Complete the word equation for the sublimation of iodine.',
  'iodine (s) → iodine (...........)',
  '(1)',
  '....................................................................................................................................................................................................................',
  '(b) The circle in the diagram represents a particle.',
  'Complete the diagram to show the arrangement of particles in a gas.',
  '(1)',
  '(c) The table lists some statements about particles.',
  'Place ticks (\uF0FC) in boxes to show which two statements are correct for',
  'water particles.',
  '(2)',
  '(Total for Question 1 = 5 marks)'
].join('\n');

// Real Jan 2021 Chemistry 2CR mark scheme page 4: full label once, then tails.
const MS_2CR = [
  'Question',
  'number Answer Notes Marks',
  '1 (a) (i) (from) solid to liquid 1',
  '(ii) iodine (s) → iodine (g )',
  '1',
  '(b) (diagram showing) particles well spread out with',
  'none touching',
  '1',
  '(c)',
  'Statement Tick',
  'the particles only vibrate',
  'the particles do not move',
  'the particles have no gaps between',
  'them',
  'the particles move randomly \uF0FC',
  'the particles have more energy than',
  'in ice',
  '\uF0FC',
  'the particles have a regular',
  'arrangement',
  '2',
  'tick in 4th box (1)',
  'tick in 5th box (1)',
  'if more than two ticks deduct 1 mark for each',
  'incorrect tick',
  '(Total for Question 1 = 5)',
  '2 (a) (i) First part of question 2 (1)'
].join('\n');

// Real Jan 2020 Core Paper page 3 and mark scheme page 4: (i), (ii), (iii),
// (iv) are roman numerals under (a), and (b) has (i), (ii).
const Q_2020 = [
  '1 This question is about gases in the atmosphere.',
  '(a) The box gives the names of some gases in the atmosphere.',
  'argon carbon dioxide helium nitrogen oxygen',
  'Choose gases from the box to answer these questions.',
  'Each gas may be used once, more than once or not at all.',
  '(i) Identify a noble gas.',
  '(1)',
  '.....................................................................................................................................................................................................................................................................................',
  '(ii) Identify a gas that makes up about 78% of the atmosphere.',
  '(1)',
  '.....................................................................................................................................................................................................................................................................................',
  '(iii) Identify a greenhouse gas.',
  '(1)',
  '.....................................................................................................................................................................................................................................................................................',
  '(iv) Identify a gas produced by the thermal decomposition of calcium carbonate.',
  '(1)',
  '.....................................................................................................................................................................................................................................................................................',
  '(b) Sulfur reacts with oxygen to produce sulfur dioxide gas.',
  '(i) Write a chemical equation for this reaction.',
  '(1)',
  '.....................................................................................................................................................................................................................................................................................',
  '(ii) State an environmental problem caused when sulfur dioxide gas dissolves in',
  'water in the atmosphere.',
  '(1)',
  '.....................................................................................................................................................................................................................................................................................',
  '(Total for Question 1 = 6 marks)'
].join('\n');

const MS_2020 = [
  'Question',
  'number Answer Notes Marks',
  '1 (a) (i) argon / helium ACCEPT Ar / He 1',
  '(ii) nitrogen ACCEPT N2 1',
  '(iii) carbon dioxide ACCEPT CO2 1',
  '(iv) carbon dioxide ACCEPT CO2 1',
  '(b) (i) S + O2 \uF0E0 SO2 1',
  '(ii) acid rain ACCEPT an adverse',
  'effect of acid rain',
  'e.g. kills fish, damages',
  'plants, corrodes',
  'limestone/marble',
  'buildings/statues etc.',
  '1',
  'IGNORE toxic/pollutant',
  'Total 6',
  '2 (a) (i) First part of question 2 (1)'
].join('\n');

test('Round 47: 2CR tail-only scheme tree gives every part its own band and the total line is never part marks', () => {
  const res = Mode.extractQuestionPartsFromPages([Q_2CR], '1');
  assert.equal(res.found, true);
  assert.deepEqual(res.parts.map(function (p) { return p.label; }), ['1(a)(i)', '1(a)(ii)', '1(b)', '1(c)']);
  assert.deepEqual(res.parts.map(function (p) { return p.marksAvailable; }), [1, 1, 1, 2], '1(c) is 2 marks, not the total line 5');
  assert.deepEqual(res.parts.map(function (p) { return p.skipped; }), [false, false, true, false]);
  assert.equal(res.parts[2].skipReason, 'Needs a drawing, so it is skipped.');
  assert.match(res.parts[0].questionText, /Give the change of state/);
  assert.match(res.parts[0].questionText, /melts/);
  assert.match(res.parts[1].questionText, /sublimation of iodine/);
  assert.doesNotMatch(res.parts[1].questionText, /change of state/);
  assert.match(res.parts[3].questionText, /Place ticks \(✓\) in boxes/, 'U+F0FC becomes a real tick');
  assert.match(res.parts[3].questionText, /water particles/);
  assert.doesNotMatch(res.parts[3].questionText, /Total for Question 1/, 'the total line is not part of 1(c)');
  assert.equal(Mode.isTotalLine('(Total for Question 1 = 5 marks)'), true);
  assert.equal(Mode.isTotalLine('Total 6'), true);
  assert.equal(Mode.isTotalLine('Total for Question 5 = 13'), true);
  assert.equal(Mode.isTotalLine('The total is 5 marks for this part.'), false);

  const a1 = Mode.extractMarkSchemeFromPages([MS_2CR], '1(a)(i)');
  assert.equal(a1.found, true, 'first part has a scheme band');
  assert.match(a1.text, /1 \(a\) \(i\) \(from\) solid to liquid 1/);
  assert.doesNotMatch(a1.text, /\(ii\) iodine/);
  assert.doesNotMatch(a1.text, /\(b\)/);
  assert.equal(a1.marksAvailableFromScheme, null);

  const a2 = Mode.extractMarkSchemeFromPages([MS_2CR], '1(a)(ii)');
  assert.equal(a2.found, true, 'a tail-only (ii) band is found under 1(a)');
  assert.match(a2.text, /\(ii\) iodine \(s\) → iodine \(g \)/);
  assert.doesNotMatch(a2.text, /solid to liquid/);
  assert.doesNotMatch(a2.text, /\(b\)/);

  const b = Mode.extractMarkSchemeFromPages([MS_2CR], '1(b)');
  assert.equal(b.found, true, 'a tail-only (b) band starts part b');
  assert.match(b.text, /\(b\) \(diagram showing\) particles well spread out/);
  assert.doesNotMatch(b.text, /\(c\)/);
  assert.doesNotMatch(b.text, /tick in 4th box/);

  const c = Mode.extractMarkSchemeFromPages([MS_2CR], '1(c)');
  assert.equal(c.found, true, 'a tail-only (c) band starts part c');
  assert.match(c.text, /\(c\)/);
  assert.match(c.text, /tick in 4th box \(1\)/);
  assert.match(c.text, /tick in 5th box \(1\)/);
  assert.match(c.text, /the particles move randomly ✓/);
  assert.doesNotMatch(c.text, /Total for Question 1/, 'total line excluded from the part scheme');
  assert.doesNotMatch(c.text, /2 \(a\)/, 'question 2 does not leak into question 1');
  assert.equal(c.marksAvailableFromScheme, 2, 'part scheme marks come from the two tick points, not 5');

  const whole = Mode.extractMarkSchemeFromPages([MS_2CR], '1');
  assert.equal(whole.found, true);
  assert.match(whole.text, /1 \(a\) \(i\)/);
  assert.match(whole.text, /\(ii\) iodine/);
  assert.match(whole.text, /Total for Question 1 = 5/);

  const partOnly = Mode.extractQuestionFromPages([Q_2CR], '1(a)(ii)');
  assert.equal(partOnly.found, true);
  assert.equal(partOnly.marksAvailable, 1);
  assert.match(partOnly.questionText, /sublimation of iodine/);
  assert.doesNotMatch(partOnly.questionText, /change of state/);
});

test('Round 47: 2020 Core roman numerals stay under 1(a) and never become letter i parts', () => {
  const res = Mode.extractQuestionPartsFromPages([Q_2020], '1');
  assert.equal(res.found, true);
  assert.deepEqual(res.parts.map(function (p) { return p.label; }),
    ['1(a)(i)', '1(a)(ii)', '1(a)(iii)', '1(a)(iv)', '1(b)(i)', '1(b)(ii)']);
  assert.ok(!res.parts.some(function (p) { return p.label === '1(a)' || p.label === '1(i)' || p.label === '1(i)(ii)'; }));
  assert.deepEqual(res.parts.map(function (p) { return p.marksAvailable; }), [1, 1, 1, 1, 1, 1]);
  assert.ok(res.parts.every(function (p) { return p.skipped === false; }), 'all these parts are written');
  const byLabel = {};
  res.parts.forEach(function (p) { byLabel[p.label] = p; });
  assert.match(byLabel['1(a)(i)'].questionText, /Identify a noble gas/);
  assert.doesNotMatch(byLabel['1(a)(i)'].questionText, /78%/);
  assert.match(byLabel['1(a)(iv)'].questionText, /thermal decomposition of calcium carbonate/);
  assert.match(byLabel['1(b)(i)'].questionText, /Write a chemical equation/);
  assert.match(byLabel['1(b)(ii)'].questionText, /environmental problem/);
  assert.doesNotMatch(byLabel['1(b)(ii)'].questionText, /Total for Question 1/, 'last part does not take the total line as marks');
  assert.equal(Mode.parseQuestionLabel('1(i)').roman, 'i');
  assert.equal(Mode.parseQuestionLabel('1(i)').letter, '');
  assert.equal(Mode.parseQuestionLabel('1(a)(i)').letter, 'a');
  assert.equal(Mode.parseQuestionLabel('1(a)(iv)').label, '1(a)(iv)');

  const expected = {
    '1(a)(i)': /argon \/ helium/,
    '1(a)(ii)': /\(ii\) nitrogen/,
    '1(a)(iii)': /\(iii\) carbon dioxide/,
    '1(a)(iv)': /\(iv\) carbon dioxide/,
    '1(b)(i)': /\(b\) \(i\) S \+ O2 → SO2/,
    '1(b)(ii)': /\(ii\) acid rain/
  };
  Object.keys(expected).forEach(function (label) {
    const s = Mode.extractMarkSchemeFromPages([MS_2020], label);
    assert.equal(s.found, true, label + ' scheme found');
    assert.match(s.text, expected[label]);
    assert.doesNotMatch(s.text, /2 \(a\)/, label + ' stops before question 2');
  });
  const a1 = Mode.extractMarkSchemeFromPages([MS_2020], '1(a)(i)');
  assert.doesNotMatch(a1.text, /nitrogen/);
  const a2 = Mode.extractMarkSchemeFromPages([MS_2020], '1(a)(ii)');
  assert.doesNotMatch(a2.text, /argon \/ helium/);
  const b2 = Mode.extractMarkSchemeFromPages([MS_2020], '1(b)(ii)');
  assert.match(b2.text, /IGNORE toxic\/pollutant/);
  assert.doesNotMatch(b2.text, /Total 6/, 'scheme total line is not in the last part band');
  assert.doesNotMatch(b2.text, /S \+ O2/);
});

test('Round 47: a marked part keeps its badge and view-result button after going back', () => {
  const ui = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-pastpapers.js'), 'utf8');
  assert.match(ui, /live\.result = result/, 'markPart attaches the result to the current part object after the request');
  assert.match(ui, /live = livePart\(\)/, 'markPart reacquires the live part after awaiting the mark');
  const cardStart = ui.indexOf('function partCardHtml');
  const cardEnd = ui.indexOf('function updateActivePartDom');
  const card = ui.slice(cardStart, cardEnd);
  assert.match(card, /result \? '<span class="badge is-done">Marked '/, 'a marked part shows its Marked badge');
  assert.match(card, /data-action="ppViewPartResult"/, 'a marked part keeps its View result and mark scheme button');
  const backStart = ui.indexOf('ppBackToPaper()');
  const backEnd = ui.indexOf('ppViewAttempt(btn)');
  const back = ui.slice(backStart, backEnd);
  assert.doesNotMatch(back, /part\.result\s*=\s*null|p\.result\s*=\s*null|\.forEach\([^)]*result\s*=\s*null/, 'going back must not clear a part result');
  const viewStart = ui.indexOf('ppViewPartResult(btn)');
  const viewEnd = ui.indexOf('ppSchemePrev()');
  const view = ui.slice(viewStart, viewEnd);
  assert.match(view, /P\.result = part\.result/, 'the part result button reopens the result');
  assert.match(view, /P\.schemeViewPage = Math\.max\(1, Number\(part\.result\.schemePage\) \|\| 1\)/, 'the part result button reopens the scheme page');
});

test('Round 47: private-use table covers the real tick, arrow, delta, equilibrium, bullets and Edexcel font conflicts', () => {
  const expected = [
    ['\uF0FC', '✓'], ['\uF022', '→'], ['\uF044', 'Δ'], ['\uF072', 'Δ'],
    ['\uF083', '⇌'], ['\uF097', '•'], ['\uF09F', '•'], ['\uF0EE', '✸'],
    ['\uF8E7', '—'], ['\uF0B0', '°'], ['\uF0B4', '×'], ['\uF0B8', '÷'],
    ['\uF0E0', '→'], ['\uF0B7', '•'], ['\uF0D0', '∠'], ['\uF098', '○']
  ];
  expected.forEach(function (pair) {
    assert.equal(Mode.normalisePrivateUse(pair[0]), pair[1], 'U+' + pair[0].codePointAt(0).toString(16).toUpperCase());
  });
  assert.ok(!/[\uE000-\uF8FF]/.test(Mode.normalisePrivateUse('\uF022\uF044\uF072\uF083\uF097\uF09F\uF0A2\uF0B0\uF0B4\uF0B8\uF0EE\uF0FC\uF8E7')));

  // The same private-use code means different glyphs in different fonts.
  assert.equal(Mode.normalisePrivateUse('\uF0A2', 'Wingdings2'), '■');
  assert.equal(Mode.normalisePrivateUse('\uF0A2', 'SymbolMT'), '′');
  assert.equal(Mode.normalisePrivateUse('\uF022', 'Wingdings3'), '→');
  assert.equal(Mode.normalisePrivateUse('\uF022', 'SymbolMT'), '∀');
  assert.equal(Mode.normalisePrivateUse('\uF072', 'Wingdings3'), 'Δ');
  assert.equal(Mode.normalisePrivateUse('\uF072', 'SymbolMT'), 'ρ');
  assert.equal(Mode.normalisePrivateUse('\uF0FC', 'ABCDEF+Wingdings-Regular'), '✓');
  assert.equal(Mode.normalisePrivateUse('\uF098', 'Wingdings2'), '○');
  assert.equal(Mode.normalisePrivateUse('\uF0E0', 'Wingdings-Regular'), '→');
  assert.equal(Mode.normalisePrivateUse('\uF083', 'EuclidExtra'), '⇌');
  assert.equal(Mode.normalisePrivateUse('\uF084', 'EuclidMathTwo'), '≤');
  assert.equal(Mode.normalisePrivateUse('\uF085', 'EuclidMathTwo'), '≥');
  assert.equal(Mode.normalisePrivateUse('\uF061', 'MT-Extra'), '↦');

  const ui = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-pastpapers.js'), 'utf8');
  assert.match(ui, /normalisePrivateUse\(text, fontNames\[fn\]\)/, 'page text normalises private-use codes with the real font name');
  assert.match(ui, /getOperatorList\(\)/, 'the font names are resolved before normalising page text');
});
