'use strict';
/* Round 48: a question and its parts keep their real path across page breaks. */
const test = require('node:test');
const assert = require('node:assert/strict');
const Mode = require('../../src/core/past-paper-mode');

function page(lines) { return lines.join('\n'); }
function labels(res) { return (res.parts || []).map(function (p) { return p.label; }); }
function part(res, label) { return (res.parts || []).find(function (p) { return p.label === label; }); }

const Q1_PAGES = [
  page([
    '*P10048A0101*',
    'Turn over',
    '1 A student investigates plants.',
    '(a) State one reason for watering the plant.',
    '(1)',
    '................................................................................',
    '(b) Describe how to measure the height.',
    '(2)',
    '................................................................................'
  ]),
  page([
    '*P10048A0202*',
    'DO NOT WRITE IN THIS AREA',
    '2',
    'Turn over',
    'SECTION B',
    'Answer all questions.',
    '(c) Explain why the plant wilts.',
    '(3)',
    '................................................................................',
    '(d) Give one conclusion.',
    '(2)',
    '(Total for Question 1 = 8 marks)'
  ])
];
const MS1_PAGES = [
  page([
    'Question',
    'number Answer Notes Marks',
    '1 (a) water (1)',
    '(b) ruler (2)'
  ]),
  page([
    'Page 2',
    'Turn over',
    'Question',
    'number Answer Notes Marks',
    '(c) loss of water (3)',
    '(d) plant needs water (2)',
    '(Total for Question 1 = 8 marks)',
    '2 (a) next question (1)'
  ])
];

test('Round 48: letter part after a page break keeps question 1 and its own scheme page', () => {
  const res = Mode.extractQuestionPartsFromPages(Q1_PAGES, '1');
  assert.equal(res.found, true);
  assert.deepEqual(labels(res), ['1(a)', '1(b)', '1(c)', '1(d)']);
  assert.deepEqual(res.parts.map(function (p) { return p.marksAvailable; }), [1, 2, 3, 2]);
  const c = part(res, '1(c)');
  const d = part(res, '1(d)');
  assert.equal(c.startPageIndex, 1, '1(c) starts on the next page');
  assert.match(c.questionText, /Explain why the plant wilts/);
  assert.doesNotMatch(c.questionText, /Give one conclusion|SECTION B|Answer all questions|DO NOT WRITE/);
  assert.equal(d.startPageIndex, 1);
  assert.match(d.questionText, /Give one conclusion/);
  const msC = Mode.extractMarkSchemeFromPages(MS1_PAGES, '1(c)');
  const msD = Mode.extractMarkSchemeFromPages(MS1_PAGES, '1(d)');
  assert.equal(msC.found, true);
  assert.equal(msC.pageIndex, 1, '1(c) uses mark scheme page 2');
  assert.match(msC.text, /loss of water/);
  assert.doesNotMatch(msC.text, /ruler|plant needs water/);
  assert.equal(msD.pageIndex, 1);
  assert.match(msD.text, /plant needs water/);
});

const Q2_PAGES = [
  page([
    '*P10048A0101*',
    '2 A student measures temperature.',
    '(a) The table shows the results.',
    '(i) Plot the points.',
    '(1)',
    '................................................................................'
  ]),
  page([
    '*P10048A0202*',
    'DO NOT WRITE IN THIS AREA',
    '2',
    'Turn over',
    'SECTION B',
    'Answer all questions.',
    'ii) Draw the line of best fit.',
    '(2)',
    '................................................................................',
    '(b) State one improvement.',
    '(1)',
    '(Total for Question 2 = 5 marks)'
  ])
];
const MS2_PAGES = [
  page([
    'Question',
    'number Answer Notes Marks',
    '2 (a) (i) points plotted (1)'
  ]),
  page([
    'Page 2 Turn over',
    'Question',
    'number Answer Notes Marks',
    '(ii) line through points (2)',
    '(b) improvement (1)',
    '(Total for Question 2 = 5 marks)',
    '3 (a) next question (1)'
  ])
];

test('Round 48: roman part ii) on the next page stays under 2(a) and gets its scheme page', () => {
  const res = Mode.extractQuestionPartsFromPages(Q2_PAGES, '2');
  assert.equal(res.found, true);
  assert.deepEqual(labels(res), ['2(a)(i)', '2(a)(ii)', '2(b)']);
  assert.deepEqual(res.parts.map(function (p) { return p.marksAvailable; }), [1, 2, 1]);
  const ii = part(res, '2(a)(ii)');
  assert.equal(ii.startPageIndex, 1, '2(a)(ii) starts on the next page');
  assert.match(ii.questionText, /line of best fit/);
  assert.doesNotMatch(ii.questionText, /Plot the points|State one improvement/);
  const msII = Mode.extractMarkSchemeFromPages(MS2_PAGES, '2(a)(ii)');
  assert.equal(msII.found, true);
  assert.equal(msII.pageIndex, 1, '2(a)(ii) uses mark scheme page 2');
  assert.match(msII.text, /line through points/);
  assert.doesNotMatch(msII.text, /points plotted|improvement/);
  const msB = Mode.extractMarkSchemeFromPages(MS2_PAGES, '2(b)');
  assert.equal(msB.pageIndex, 1);
  assert.match(msB.text, /improvement/);
});

const Q3_PAGES = [
  page([
    '*P10048A0101*',
    '3 A student studies food.',
    '(a) Name one food group.',
    '(1)',
    '(b) Give one example.',
    '(1)',
    '(c) The table shows food tests.'
  ]),
  page([
    '*P10048A0202*',
    'DO NOT WRITE IN THIS AREA',
    '2',
    'Turn over',
    'SECTION B',
    'Answer all questions.',
    'c)(i) Complete the table.',
    '(1)',
    'ii) Explain the result.',
    '(2)',
    '(d) State one conclusion.',
    '(1)',
    '(Total for Question 3 = 6 marks)'
  ])
];
const MS3_PAGES = [
  page([
    'Question',
    'number Answer Notes Marks',
    '3 (a) food group (1)',
    '(b) example (1)'
  ]),
  page([
    'Page 2',
    'Turn over',
    'Question',
    'number Answer Notes Marks',
    '(c) (i) table filled (1)',
    '(ii) result explained (2)',
    '(d) conclusion (1)',
    '(Total for Question 3 = 6 marks)',
    '4 (a) next question (1)'
  ])
];

test('Round 48: c)(i) and ii) page-break starts keep the nested 3(c)(i) and 3(c)(ii) path', () => {
  const res = Mode.extractQuestionPartsFromPages(Q3_PAGES, '3');
  assert.equal(res.found, true);
  assert.deepEqual(labels(res), ['3(a)', '3(b)', '3(c)(i)', '3(c)(ii)', '3(d)']);
  assert.deepEqual(res.parts.map(function (p) { return p.marksAvailable; }), [1, 1, 1, 2, 1]);
  const ci = part(res, '3(c)(i)');
  const cii = part(res, '3(c)(ii)');
  assert.equal(ci.startPageIndex, 1);
  assert.equal(cii.startPageIndex, 1);
  assert.match(ci.questionText, /Complete the table/);
  assert.doesNotMatch(ci.questionText, /Explain the result|State one conclusion/);
  assert.match(cii.questionText, /Explain the result/);
  assert.doesNotMatch(cii.questionText, /Complete the table|State one conclusion/);
  const msCi = Mode.extractMarkSchemeFromPages(MS3_PAGES, '3(c)(i)');
  const msCii = Mode.extractMarkSchemeFromPages(MS3_PAGES, '3(c)(ii)');
  assert.equal(msCi.found, true);
  assert.equal(msCi.pageIndex, 1);
  assert.match(msCi.text, /table filled/);
  assert.doesNotMatch(msCi.text, /result explained|lesson/);
  assert.equal(msCii.found, true);
  assert.equal(msCii.pageIndex, 1);
  assert.match(msCii.text, /result explained/);
  assert.doesNotMatch(msCii.text, /table filled/);
  assert.equal(Mode.extractMarkSchemeFromPages(MS3_PAGES, '3(d)').pageIndex, 1);
});

const Q4_PAGES = [
  page([
    '*P10048A0101*',
    '4 A student reads a passage.',
    '(a) Read the passage below.'
  ]),
  page([
    '*P10048A0202*',
    'DO NOT WRITE IN THIS AREA',
    '2',
    'Turn over',
    'SECTION B',
    'Answer all questions.',
    'i) Describe the first stage.',
    '(1)',
    'ii) Explain the second stage.',
    '(2)',
    '(b) Give one example.',
    '(1)',
    '(Total for Question 4 = 4 marks)'
  ])
];
const MS4_PAGES = [
  page([
    'Question',
    'number Answer Notes Marks',
    '4 (a) (i) describe (1)'
  ]),
  page([
    'Page 2 Turn over',
    'Question',
    'number Answer Notes Marks',
    '(ii) explain (2)',
    '(b) example (1)',
    '(Total for Question 4 = 4 marks)',
    '5 (a) next question (1)'
  ])
];

test('Round 48: bare i) on a new page attaches to 4(a), not to a new question', () => {
  const res = Mode.extractQuestionPartsFromPages(Q4_PAGES, '4');
  assert.equal(res.found, true);
  assert.deepEqual(labels(res), ['4(a)(i)', '4(a)(ii)', '4(b)']);
  assert.deepEqual(res.parts.map(function (p) { return p.marksAvailable; }), [1, 2, 1]);
  const ai = part(res, '4(a)(i)');
  const aii = part(res, '4(a)(ii)');
  assert.equal(ai.startPageIndex, 1);
  assert.equal(ai.endPageIndex, 1);
  assert.match(ai.questionText, /first stage/);
  assert.doesNotMatch(ai.questionText, /second stage|Give one example/);
  assert.match(aii.questionText, /second stage/);
  const msAii = Mode.extractMarkSchemeFromPages(MS4_PAGES, '4(a)(ii)');
  assert.equal(msAii.found, true);
  assert.equal(msAii.pageIndex, 1);
  assert.match(msAii.text, /explain/);
  assert.doesNotMatch(msAii.text, /describe|example/);
});

const Q5_PAGES = [
  page([
    '*P10048A0101*',
    '5 A student investigates rates.',
    '(a) Read the information below.',
    'The text starts here and continues'
  ]),
  page([
    '*P10048A0202*',
    'DO NOT WRITE IN THIS AREA',
    '2',
    'Turn over',
    'SECTION B',
    'Answer all questions.',
    'onto this page with more detail.',
    '(1)',
    '(b) Calculate the value.',
    '(2)',
    '(Total for Question 5 = 3 marks)'
  ])
];
const MS5_PAGES = [
  page([
    'Question',
    'number Answer Notes Marks',
    '5 (a) read the information (1)'
  ]),
  page([
    'Page 2 Turn over',
    'Question',
    'number Answer Notes Marks',
    '(b) calculate the value (2)',
    '(Total for Question 5 = 3 marks)',
    '6 (a) next question (1)'
  ])
];

test('Round 48: a part that continues mid-page across a page break keeps its text and scheme page', () => {
  const res = Mode.extractQuestionPartsFromPages(Q5_PAGES, '5');
  assert.equal(res.found, true);
  assert.deepEqual(labels(res), ['5(a)', '5(b)']);
  assert.deepEqual(res.parts.map(function (p) { return p.marksAvailable; }), [1, 2]);
  const a = part(res, '5(a)');
  const b = part(res, '5(b)');
  assert.equal(a.startPageIndex, 0, '5(a) starts on page 1');
  assert.equal(a.endPageIndex, 1, '5(a) continues onto page 2');
  assert.match(a.questionText, /starts here and continues/);
  assert.match(a.questionText, /onto this page with more detail/);
  assert.doesNotMatch(a.questionText, /Calculate the value/);
  assert.equal(b.startPageIndex, 1);
  assert.equal(b.endPageIndex, 1);
  assert.match(b.questionText, /Calculate the value/);
  assert.doesNotMatch(b.questionText, /starts here and continues|onto this page/);
  const msA = Mode.extractMarkSchemeFromPages(MS5_PAGES, '5(a)');
  const msB = Mode.extractMarkSchemeFromPages(MS5_PAGES, '5(b)');
  assert.equal(msA.found, true);
  assert.equal(msA.pageIndex, 0, '5(a) uses mark scheme page 1');
  assert.match(msA.text, /read the information/);
  assert.equal(msB.found, true);
  assert.equal(msB.pageIndex, 1, '5(b) uses mark scheme page 2');
  assert.match(msB.text, /calculate the value/);
  assert.doesNotMatch(msB.text, /read the information/);
});
