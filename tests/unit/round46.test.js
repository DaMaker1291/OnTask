'use strict';
/* Round 46: split paper questions into their real parts, and skip drawing-only parts. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const Mode = require('../../src/core/past-paper-mode');
const ROOT = path.resolve(__dirname, '..', '..');

const PAPER = [
  '1 A student investigates ionic compounds and group 1 metals.',
  '1(a)(i) State two properties of ionic compounds. (2 marks)',
  '1(a)(ii) Explain why magnesium has a high melting point. (3 marks)',
  '1(b) Draw the apparatus for the reaction between sodium and chlorine. (2 marks)',
  '1(c) Describe the trend in reactivity down group 1. (4 marks)',
  '2(a) Complete the diagram by labelling the parts of the cell. (3 marks)',
  '2(b) A student plots the points on a graph. Explain what the graph shows. (2 marks)',
  '3 Explain why chlorine is a gas at room temperature. (3 marks)'
].join('\n');

const SCHEME = [
  '1(a)(i) State two properties of ionic compounds',
  '• high melting point (1)',
  '• conducts electricity when molten (1)',
  '1(a)(ii) Explain why magnesium has a high melting point',
  '• giant ionic lattice (1)',
  '• strong electrostatic attraction (1)',
  '• much energy needed to break bonds (1)',
  '1(b) Draw the apparatus for the reaction',
  '• labelled apparatus with gas jar (2)',
  '1(c) Describe the trend in reactivity down group 1',
  '• reactivity increases down the group (2)',
  '• outer electron is further from the nucleus (2)',
  'Total 11',
  '2(a) Complete the diagram by labelling the parts of the cell',
  '• labelled cell (3)',
  '2(b) A student plots the points on a graph. Explain what the graph shows',
  '• line of best fit (1)',
  '• describes trend (1)',
  '3 Explain why chlorine is a gas at room temperature',
  '• weak intermolecular forces (2)',
  '• low boiling point (1)'
].join('\n');

test('Round 46: fixture paper splits 1(a)(i), 1(a)(ii), 1(b), 1(c) with marks per part and the drawing part skipped', () => {
  const res = Mode.extractQuestionPartsFromPages([PAPER], '1');
  assert.equal(res.found, true);
  assert.deepEqual(res.parts.map(function (p) { return p.label; }), ['1(a)(i)', '1(a)(ii)', '1(b)', '1(c)']);
  assert.deepEqual(res.parts.map(function (p) { return p.marksAvailable; }), [2, 3, 2, 4]);
  const byLabel = {};
  res.parts.forEach(function (p) { byLabel[p.label] = p; });
  assert.match(byLabel['1(a)(i)'].questionText, /State two properties of ionic compounds/);
  assert.match(byLabel['1(a)(ii)'].questionText, /Explain why magnesium has a high melting point/);
  assert.match(byLabel['1(c)'].questionText, /Describe the trend in reactivity/);
  assert.doesNotMatch(byLabel['1(a)(i)'].questionText, /magnesium/);
  assert.equal(byLabel['1(a)(i)'].skipped, false);
  assert.equal(byLabel['1(a)(ii)'].skipped, false);
  assert.equal(byLabel['1(c)'].skipped, false);
  assert.equal(byLabel['1(b)'].skipped, true, 'draw the apparatus is skipped');
  assert.equal(byLabel['1(b)'].skipReason, 'Needs a drawing, so it is skipped.');
  assert.equal(Mode.DRAWING_SKIP_REASON, 'Needs a drawing, so it is skipped.');
  assert.equal(res.skippedParts.length, 1);
  assert.equal(res.skippedParts[0].label, '1(b)');
});

test('Round 46: each part gets only its own mark-scheme band and its own marks', () => {
  const a1 = Mode.extractMarkSchemeFromPages([SCHEME], '1(a)(i)');
  assert.equal(a1.found, true);
  assert.match(a1.text, /high melting point \(1\)/);
  assert.doesNotMatch(a1.text, /1\(a\)\(ii\)/);
  assert.doesNotMatch(a1.text, /1\(b\)/);
  assert.equal(a1.marksAvailableFromScheme, 2);

  const a2 = Mode.extractMarkSchemeFromPages([SCHEME], '1(a)(ii)');
  assert.equal(a2.found, true);
  assert.match(a2.text, /giant ionic lattice \(1\)/);
  assert.doesNotMatch(a2.text, /1\(a\)\(i\) State two properties/);
  assert.doesNotMatch(a2.text, /1\(c\)/);
  assert.equal(a2.marksAvailableFromScheme, 3);

  const c = Mode.extractMarkSchemeFromPages([SCHEME], '1(c)');
  assert.equal(c.found, true);
  assert.match(c.text, /reactivity increases down the group \(2\)/);
  assert.doesNotMatch(c.text, /Total 11/);
  assert.doesNotMatch(c.text, /2\(a\)/);
  assert.equal(c.marksAvailableFromScheme, 4);

  const whole = Mode.extractMarkSchemeFromPages([SCHEME], '1');
  assert.match(whole.text, /1\(a\)\(i\)/);
  assert.match(whole.text, /1\(a\)\(ii\)/);
  assert.match(whole.text, /1\(c\)/);
  assert.match(whole.text, /Total 11/);
});

test('Round 46: question labels are parsed as printed and a question with no letter parts stays one question', () => {
  assert.equal(Mode.parseQuestionLabel('2(c)(ii)').label, '2(c)(ii)');
  assert.equal(Mode.parseQuestionLabel('1(a)(i)').label, '1(a)(i)');
  assert.equal(Mode.parseQuestionLabel('1 (b)').label, '1(b)');
  assert.equal(Mode.isPartDescendant('1(a)(ii)', '1(a)'), true);
  assert.equal(Mode.isPartDescendant('1(b)', '1(a)'), false);
  assert.equal(Mode.isPartDescendant('2(c)(ii)', '2(c)'), true);

  const plain = Mode.extractQuestionPartsFromPages([PAPER], '3');
  assert.equal(plain.found, true);
  assert.equal(plain.parts.length, 1, 'no letter parts means one question');
  assert.equal(plain.parts[0].label, '3');
  assert.equal(plain.parts[0].marksAvailable, 3);
  assert.equal(plain.parts[0].skipped, false);
  assert.match(plain.parts[0].questionText, /chlorine is a gas/);
});

test('Round 46: drawing detection skips real drawing tasks and keeps written questions', () => {
  const drawing = [
    'Draw a graph of the results. (3 marks)',
    'Plot the points on the axes and draw a line of best fit. (2 marks)',
    'Sketch the shape of the molecule. (1 mark)',
    'Complete the diagram by adding the missing labels. (2 marks)',
    'Draw the apparatus used in the experiment. (3 marks)',
    'Label the diagram of the heart. (2 marks)',
    'Draw a circuit to show the components. (2 marks)',
    'Use the grid below to draw the graph. (2 marks)',
    'On the grid below, plot the points from the table. (2 marks)'
  ];
  drawing.forEach(function (text) { assert.equal(Mode.needsDrawing(text), true, 'should skip: ' + text); });

  const written = [
    'State two properties of ionic compounds. (2 marks)',
    'Explain why magnesium has a high melting point. (3 marks)',
    'Use the graph to find the value of x. (2 marks)',
    'The graph shows the temperature of a solid over time. Describe the trend. (3 marks)',
    'A student plots the points on a graph. Explain what the graph shows. (2 marks)',
    'Calculate the gradient of the line. (2 marks)',
    'Describe how the apparatus is used to collect the gas. (3 marks)',
    'Complete the table to show the results. (2 marks)',
    'Describe how to draw a graph of these results. (3 marks)'
  ];
  written.forEach(function (text) { assert.equal(Mode.needsDrawing(text), false, 'should keep: ' + text); });

  const q2 = Mode.extractQuestionPartsFromPages([PAPER], '2');
  assert.equal(q2.found, true);
  assert.deepEqual(q2.parts.map(function (p) { return p.label; }), ['2(a)', '2(b)']);
  assert.equal(q2.parts[0].skipped, true, 'complete the diagram is skipped');
  assert.equal(q2.parts[0].skipReason, 'Needs a drawing, so it is skipped.');
  assert.equal(q2.parts[1].skipped, false, 'a written explanation that mentions a graph is kept');
  assert.equal(q2.parts[1].marksAvailable, 2);
});

test('Round 46: UI has one answer card per part, skipped reason, and no scheme before marking', () => {
  const ui = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-pastpapers.js'), 'utf8');
  assert.match(ui, /PastPaperMode\.extractQuestionPartsFromPages/);
  assert.match(ui, /function partCardHtml/);
  assert.match(ui, /data-pp-part/);
  assert.match(ui, /pp-part-card/);
  assert.match(ui, /ppPartAnswer/);
  assert.match(ui, /ppMarkPart/);
  assert.match(ui, /part\.skipped/);
  assert.match(ui, /part\.skipReason \|\| PastPaperMode\.DRAWING_SKIP_REASON/);
  assert.match(ui, /A drawing part is never sent for marking/);
  assert.match(ui, /Mark scheme appears after you mark this part\./);
  assert.match(ui, /Highlighted on the page/);
  assert.match(ui, /highlightQuestionPart/);
  const workStart = ui.indexOf('function partCardHtml');
  const workEnd = ui.indexOf('function scanSummaryHtml');
  const work = ui.slice(workStart, workEnd);
  assert.doesNotMatch(work, /esc\(part\.schemeText|normalisePrivateUse\(part\.schemeText|esc\(P\.schemeText/, 'part cards never render scheme text before marking');
  assert.doesNotMatch(work, /markSchemeText/, 'part cards never render scheme text before marking');
});
