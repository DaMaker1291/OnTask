'use strict';
/*
 * Round 49: real past-paper detection, numbering and mark-scheme mapping.
 *
 * Fixtures in tests/fixtures/round49/real-papers.json are real page text from
 * the Drive papers used to reproduce Shaurjesh's report:
 *   - AQA 8035 Geography 2023 Paper 1 and Paper 2 (question paper + scheme)
 *   - Edexcel 4CH1 January 2023 1C, 1CR, 2C and 2CR (question paper + scheme)
 *   - Save My Exams 4BI1 Biology mock sets A/B/C Paper 1B/2B
 *   - Save My Exams 4PH1 Physics mock set A Paper 1P/2P
 * BEFORE counts and labels were measured with the Round 48 parser from
 * 5b78875 on the same text (and raw content-stream order for bio-A-1B page 2).
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Mode = require('../../src/core/past-paper-mode');
const fx = require('../fixtures/round49/real-papers.json');

function labels(res) { return (res.parts || []).map(function (p) { return p.label; }); }
function marks(res) { return (res.parts || []).map(function (p) { return p.marksAvailable; }); }
function displays(res) { return (res.parts || []).map(function (p) { return p.displayLabel; }); }
function schemePages(ms, res) {
  return (res.parts || []).map(function (p) {
    const r = Mode.extractMarkSchemeFromPages(ms, p.questionNumber);
    return r.found ? r.pageIndex + 1 : 0;
  });
}
function countPaper(pages) {
  let questions = 0;
  let parts = 0;
  const seen = new Set();
  for (let q = 1; q <= 13; q += 1) {
    const r = Mode.extractQuestionPartsFromPages(pages, String(q));
    if (!r.found) continue;
    questions += 1;
    parts += (r.parts || []).length;
    (r.parts || []).forEach(function (p) { seen.add(p.label); });
  }
  return { questions: questions, parts: parts, uniqueLabels: seen.size };
}
function section(pages, q) {
  const r = Mode.extractQuestionPartsFromPages(pages, String(q));
  assert.equal(r.found, true, 'question ' + q + ' must be found');
  return r;
}

test('Round 49: raw Save My Exams content-stream order gives mixed parts; visual order and marks are exact', () => {
  // Emulate the old getPageText: concat items in content-stream order, newline on y change.
  const items = fx.bioA1BPage2Items.map(function (a) {
    return { transform: [1, 0, 0, 1, a[0], a[1]], width: a[2], height: a[3], str: a[4] };
  });
  let raw = '';
  let lastY = null;
  items.forEach(function (it) {
    const y = it.transform[5];
    if (lastY !== null && Math.abs(y - lastY) > 2.2) raw += '\n';
    raw += it.str;
    lastY = y;
  });
  const before = Mode.extractQuestionPartsFromPages([raw], '1');
  assert.equal(before.found, true);
  // Round 50 drops duplicate part labels even in raw content-stream order; the
  // visual-order check below still fixes the mixed stems and marks.
  assert.equal(before.parts.length, 4, 'raw order keeps one card per part label');
  assert.deepEqual(labels(before), ['1(a)', '1(b)', '1(b)(i)', '1(b)(ii)']);
  assert.deepEqual(marks(before), [2, 2, 1, 1]);
  assert.equal(new Set(labels(before)).size, labels(before).length, 'no duplicate part labels');
  assert.ok(!/When growing millet/.test(before.parts[0].questionText), 'raw order still mixes the stem in the wrong place');

  const sorted = Mode.pageTextFromItems(items);
  assert.match(sorted.split('\n')[0], /^1\s+\(a\)\s+When growing millet/);
  assert.ok(sorted.indexOf('When growing millet') < sorted.indexOf('(2 marks)'));
  const afterPage = Mode.extractQuestionPartsFromPages([sorted], '1');
  assert.equal(afterPage.found, true);
  assert.equal(afterPage.parts.length, 4, 'after fix: four real parts on this page');
  assert.deepEqual(labels(afterPage), ['1(a)(i)', '1(a)(ii)', '1(b)(i)', '1(b)(ii)']);
  assert.deepEqual(marks(afterPage), [1, 1, 1, 1]);
  assert.deepEqual(displays(afterPage), ['(a)(i)', '(a)(ii)', '(b)(i)', '(b)(ii)']);
  const ai = afterPage.parts[0];
  assert.match(ai.questionText, /When growing millet/);
  assert.match(ai.questionText, /Complete the following sentence/);
  assert.doesNotMatch(ai.questionText, /Suggest another characteristic/);

  // Full real Save My Exams paper: the same question has 5 parts with exact marks.
  const full = section(fx.bio.A1B, '1');
  assert.deepEqual(labels(full), ['1(a)(i)', '1(a)(ii)', '1(b)(i)', '1(b)(ii)', '1(c)']);
  assert.deepEqual(marks(full), [1, 1, 1, 1, 1]);
  assert.deepEqual(displays(full), ['(a)(i)', '(a)(ii)', '(b)(i)', '(b)(ii)', '(c)']);
});

test('Round 49: AQA 8035 Paper 1 counts, labels, marks and scheme pages are exact', () => {
  const beforeCounts = { questions: 5, parts: 38 };
  const after = countPaper(fx.geoP1.qp);
  assert.deepEqual(after, { questions: 5, parts: 38, uniqueLabels: 38 }, 'after fix: every part label is unique');
  assert.deepEqual({ questions: beforeCounts.questions, parts: beforeCounts.parts }, { questions: after.questions, parts: after.parts });

  const q1 = section(fx.geoP1.qp, '1');
  assert.deepEqual(labels(q1), ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9', '1.10', '1.11']);
  assert.deepEqual(displays(q1), ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9', '1.10', '1.11']);
  assert.deepEqual(marks(q1), [1, 1, 1, 4, 3, 1, 1, 1, 2, 6, 9]);
  assert.deepEqual(schemePages(fx.geoP1.ms, q1), [5, 5, 5, 5, 7, 7, 7, 7, 7, 9, 12]);
  assert.match(q1.parts[9].questionText, /To what extent can protection and prediction strategies reduce/);
  assert.doesNotMatch(q1.parts[9].questionText, /Suggest how the processes taking place/);
  const ms110 = Mode.extractMarkSchemeFromPages(fx.geoP1.ms, '1.10');
  assert.equal(ms110.found, true);
  assert.equal(ms110.pageIndex + 1, 9);
  assert.match(ms110.text, /To what extent can protection and prediction/);
  assert.doesNotMatch(ms110.text, /Outline one reason why the number of deaths/);
  const ms111 = Mode.extractMarkSchemeFromPages(fx.geoP1.ms, '1.11');
  assert.equal(ms111.pageIndex + 1, 12);
  assert.match(ms111.text, /Suggest how the processes taking place/);
  assert.doesNotMatch(ms111.text, /To what extent can protection/);

  // Before fix the spaced label 0 1 . 1 0 was read as 1.1, duplicating 1.1 three times.
  const beforeQ1 = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9', '1.1', '1.1'];
  assert.notDeepEqual(labels(q1), beforeQ1);
  assert.equal(new Set(labels(q1)).size, labels(q1).length);

  const q2 = section(fx.geoP1.qp, '2');
  assert.deepEqual(labels(q2), ['2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7', '2.8', '2.9', '2.10']);
  assert.deepEqual(marks(q2), [1, 1, 1, 2, 2, 1, 1, 1, 6, 9]);
  assert.deepEqual(schemePages(fx.geoP1.ms, q2), [15, 15, 15, 15, 17, 17, 17, 17, 18, 20]);
  const wholeStarts = ['1', '2', '3', '4', '5'].map(function (q) {
    const r = Mode.extractMarkSchemeFromPages(fx.geoP1.ms, q);
    return r.found ? r.pageIndex + 1 : 0;
  });
  assert.deepEqual(wholeStarts, [5, 15, 24, 31, 35], 'whole-question schemes start at the real question row, not a level descriptor');
  for (let q = 1; q <= 5; q += 1) {
    section(fx.geoP1.qp, String(q)).parts.forEach(function (p) {
      assert.ok(p.marksAvailable, p.label + ' has real marks');
      assert.equal(Mode.extractMarkSchemeFromPages(fx.geoP1.ms, p.label).found, true, p.label + ' has a scheme band');
    });
  }
});

test('Round 49: AQA 8035 Paper 2 counts, labels, marks and scheme pages are exact', () => {
  const after = countPaper(fx.geoP2.qp);
  assert.deepEqual(after, { questions: 6, parts: 35, uniqueLabels: 35 });
  // Before fix on the same text Q1 marks were read as [2, 3, 1, 4, 5, 7].
  const beforeQ1Marks = [2, 3, 1, 4, 5, 7];
  const q1 = section(fx.geoP2.qp, '1');
  assert.deepEqual(labels(q1), ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6']);
  assert.deepEqual(marks(q1), [1, 2, 1, 1, 2, 6]);
  assert.notDeepEqual(marks(q1), beforeQ1Marks);
  assert.deepEqual(schemePages(fx.geoP2.ms, q1), [5, 5, 6, 6, 7, 7]);
  assert.match(Mode.extractMarkSchemeFromPages(fx.geoP2.ms, '1.3').text, /^0?1\s*3\b|01 3/);
  const wholeStarts = ['1', '2', '3', '4', '5', '6'].map(function (q) {
    const r = Mode.extractMarkSchemeFromPages(fx.geoP2.ms, q);
    return r.found ? r.pageIndex + 1 : 0;
  });
  assert.deepEqual(wholeStarts, [5, 15, 24, 28, 32, 36]);
  for (let q = 1; q <= 6; q += 1) {
    section(fx.geoP2.qp, String(q)).parts.forEach(function (p) {
      assert.ok(p.marksAvailable, p.label + ' has real marks');
      assert.equal(Mode.extractMarkSchemeFromPages(fx.geoP2.ms, p.label).found, true, p.label + ' has a scheme band');
    });
  }
});

test('Round 49: Edexcel 4CH1 January 2023 counts are fixed and every part maps to its scheme page', () => {
  const expected = {
    chem1c: { questions: 12, parts: 55, beforeParts: 55 },
    chem1cr: { questions: 10, parts: 57, beforeParts: 45 },
    chem2c: { questions: 7, parts: 37, beforeParts: 30 },
    chem2cr: { questions: 8, parts: 40, beforeParts: 33 }
  };
  Object.keys(expected).forEach(function (key) {
    const want = expected[key];
    const got = countPaper(fx[key].qp);
    assert.equal(got.questions, want.questions, key + ' question count');
    assert.equal(got.parts, want.parts, key + ' part count');
    assert.equal(got.uniqueLabels, want.parts, key + ' labels are unique');
    if (want.beforeParts !== want.parts) assert.notEqual(got.parts, want.beforeParts, key + ' differs from Round 48 count');
    for (let q = 1; q <= want.questions; q += 1) {
      section(fx[key].qp, String(q)).parts.forEach(function (p) {
        assert.ok(p.marksAvailable, key + ' ' + p.label + ' has marks');
        const ms = Mode.extractMarkSchemeFromPages(fx[key].ms, p.label);
        assert.equal(ms.found, true, key + ' ' + p.label + ' has a scheme band');
        assert.ok(ms.text.length > 0, key + ' ' + p.label + ' has scheme text');
      });
    }
  });

  const q1 = section(fx.chem1c.qp, '1');
  assert.deepEqual(labels(q1), ['1(a)(i)', '1(a)(ii)', '1(b)', '1(c)']);
  assert.deepEqual(marks(q1), [1, 1, 2, 2]);
  assert.deepEqual(displays(q1), ['(a)(i)', '(a)(ii)', '(b)', '(c)']);
  assert.deepEqual(schemePages(fx.chem1c.ms, q1), [4, 4, 4, 4]);
  const q12 = section(fx.chem1c.qp, '12');
  assert.deepEqual(labels(q12), ['12(c)(i)', '12(c)(ii)', '12(c)(iii)']);
  assert.deepEqual(marks(q12), [1, 2, 2]);
  assert.deepEqual(schemePages(fx.chem1c.ms, q12), [16, 16, 16]);
  assert.match(Mode.extractMarkSchemeFromPages(fx.chem1c.ms, '12(c)(iii)').text, /moles of water = 0\.02 x 5/);

  const q2cr = section(fx.chem2cr.qp, '2');
  assert.deepEqual(labels(q2cr), ['2(a)', '2(b)(i)', '2(b)(ii)']);
  assert.deepEqual(marks(q2cr), [1, 2, 2]);
  assert.deepEqual(schemePages(fx.chem2cr.ms, q2cr), [4, 4, 4]);
  const q3cr = section(fx.chem2cr.qp, '3');
  assert.deepEqual(labels(q3cr), ['3(a)', '3(b)(i)', '3(b)(ii)', '3(b)(iii)']);
  assert.deepEqual(marks(q3cr), [3, 2, 3, 1]);
  assert.deepEqual(schemePages(fx.chem2cr.ms, q3cr), [5, 5, 5, 5]);
  assert.match(Mode.extractMarkSchemeFromPages(fx.chem2cr.ms, '3(b)(iii)').text, /acid rain/);
  assert.doesNotMatch(Mode.extractMarkSchemeFromPages(fx.chem2cr.ms, '3(b)(iii)').text, /solubility/);

  const q10cr = section(fx.chem1cr.qp, '10');
  assert.deepEqual(labels(q10cr), ['10(a)', '10(b)', '10(c)(i)', '10(c)(ii)', '10(d)', '10(e)']);
  assert.deepEqual(marks(q10cr), [2, 2, 2, 4, 3, 2]);
  assert.deepEqual(schemePages(fx.chem1cr.ms, q10cr), [13, 13, 13, 13, 13, 14]);
  const q1c = section(fx.chem2c.qp, '1');
  assert.deepEqual(labels(q1c), ['1(a)', '1(b)(i)', '1(b)(ii)', '1(b)(iii)']);
  assert.deepEqual(marks(q1c), [3, 1, 1, 2]);
  assert.deepEqual(schemePages(fx.chem2c.ms, q1c), [4, 4, 4, 4]);
});

test('Round 49: Save My Exams Biology 6 mocks and Physics 2 mocks keep counts and honest marks', () => {
  const before = { A1B: 56, A2B: 27, B1B: 42, B2B: 32, C1B: 45, C2B: 29 };
  const after = { A1B: 55, A2B: 27, B1B: 42, B2B: 32, C1B: 45, C2B: 29 };
  const questions = { A1B: 12, A2B: 6, B1B: 11, B2B: 6, C1B: 10, C2B: 6 };
  Object.keys(after).forEach(function (key) {
    const got = countPaper(fx.bio[key]);
    assert.equal(got.questions, questions[key], 'Biology ' + key + ' question count');
    assert.equal(got.parts, after[key], 'Biology ' + key + ' part count');
    assert.equal(got.uniqueLabels, got.parts, 'Biology ' + key + ' labels are unique');
    if (key === 'A1B') assert.notEqual(got.parts, before.A1B, 'Biology A1B parent heading is no longer a duplicate card');
  });
  assert.deepEqual(countPaper(fx.phys.A1P), { questions: 10, parts: 59, uniqueLabels: 59 });
  assert.deepEqual(countPaper(fx.phys.A2P), { questions: 8, parts: 30, uniqueLabels: 30 });

  // A mock paper that prints only one total for 1(a) must not give that total to 1(a)(ii) or 3(b)(iii).
  const q1c = section(fx.bio.C1B, '1');
  assert.deepEqual(labels(q1c), ['1(a)(i)', '1(a)(ii)', '1(b)', '1(c)', '1(d)']);
  assert.deepEqual(marks(q1c), [null, null, 2, 2, 4], '1(a) parent total is not guessed onto a subpart');
  const q3c = section(fx.bio.C1B, '3');
  assert.deepEqual(labels(q3c), ['3(a)', '3(b)(i)', '3(b)(ii)', '3(b)(iii)', '3(c)', '3(d)', '3(e)']);
  assert.deepEqual(marks(q3c), [1, null, null, null, 3, 2, 3], '3(b) total of 4 is not assigned to 3(b)(iii)');
  const q4c = section(fx.bio.C1B, '4');
  assert.deepEqual(marks(q4c), [null, null, null, null, null, 3, 4]);
  assert.ok(q3c.parts[3].questionText.indexOf('State two variables') >= 0);
  assert.doesNotMatch(q3c.parts[3].questionText, /Describe the effect of temperature/);

  // Physics mock Q1 prints [1]/[2] for subparts and (2 marks)/(3 marks) for parents.
  const p1 = section(fx.phys.A1P, '1');
  assert.deepEqual(labels(p1), ['1(a)', '1(b)(i)', '1(b)(ii)', '1(c)']);
  assert.deepEqual(marks(p1), [2, 1, 2, 3]);
  assert.deepEqual(displays(p1), ['(a)', '(b)(i)', '(b)(ii)', '(c)']);
  const p2 = section(fx.phys.A1P, '2');
  assert.deepEqual(labels(p2), ['2(a)', '2(b)', '2(c)', '2(d)', '2(e)']);
  assert.deepEqual(marks(p2), [1, 1, 1, 1, 2]);
});

test('Round 49: visible part labels match the paper while canonical labels stay stable', () => {
  assert.equal(Mode.displayLabelForPart('1(a)(i)'), '(a)(i)');
  assert.equal(Mode.displayLabelForPart('1(a)(ii)'), '(a)(ii)');
  assert.equal(Mode.displayLabelForPart('2(b)'), '(b)');
  assert.equal(Mode.displayLabelForPart('1.10'), '1.10');
  assert.equal(Mode.displayLabelForPart('3'), '3');
  const q1 = section(fx.bio.A1B, '1');
  assert.deepEqual(labels(q1), ['1(a)(i)', '1(a)(ii)', '1(b)(i)', '1(b)(ii)', '1(c)']);
  assert.deepEqual(displays(q1), ['(a)(i)', '(a)(ii)', '(b)(i)', '(b)(ii)', '(c)']);
});
