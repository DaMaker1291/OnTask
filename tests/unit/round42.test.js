'use strict';
/* Round 42: split column headers at the end of the scheme band, and a taller band box. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const Mode = require('../../src/core/past-paper-mode');
const ROOT = path.resolve(__dirname, '..', '..');

test('Round 42: a column header split over three lines at the end of the band is stripped', () => {
  const page1 = [
    '1(a) State two properties of ionic compounds. (2)',
    '1(b)(ii) Explain your answer fully. (4)',
    'Total 6'
  ].join('\n');
  const page2 = [
    'Question',
    'number',
    'Answer Notes Marks',
    '2(a) Explain why magnesium has a high melting point. (3)'
  ].join('\n');
  const band = Mode.extractMarkSchemeFromPages([page1, page2], '1');
  assert.equal(band.found, true);
  assert.equal(band.text, page1, 'the three-line header is gone and the real lines and Total 6 stay');
  assert.doesNotMatch(band.text, /Question number Answer Notes Marks/i);
  assert.match(band.text, /1\(b\)\(ii\) Explain your answer fully/);
  assert.match(band.text, /Total 6/);
  assert.doesNotMatch(band.text, /2\(a\) Explain why magnesium/);
});

test('Round 42: a column header split over two lines, with a mark number on the Question line, is stripped', () => {
  const page = [
    '1(a) First part of the answer. (1)',
    'Question 1',
    'number Answer Notes Marks'
  ].join('\n');
  const band = Mode.extractMarkSchemeFromPages([page], '1');
  assert.equal(band.found, true);
  assert.equal(band.text, '1(a) First part of the answer. (1)');
  assert.equal(Mode.isColumnHeaderGroup(['Question', 'number', 'Answer Notes Marks']), true);
  assert.equal(Mode.isColumnHeaderGroup(['Question 1', 'number Answer Notes Marks']), true);
});

test('Round 42: a genuine answer line that contains the word answer is kept', () => {
  const page = [
    '1(a) Explain your answer. (2)',
    '1(b) Give a reason for your answer. (4)'
  ].join('\n');
  const band = Mode.extractMarkSchemeFromPages([page], '1');
  assert.equal(band.text, page);
  assert.match(band.text, /Explain your answer/);
  assert.match(band.text, /reason for your answer/);
  assert.equal(Mode.isColumnHeaderLine('1(a) Explain your answer. (2)'), false);
});

test('Round 42: Total 6 is kept when there is no trailing header', () => {
  const page = [
    '1(a) State two properties. (2)',
    '1(b) Explain your answer. (4)',
    'Total 6'
  ].join('\n');
  const band = Mode.extractMarkSchemeFromPages([page], '1');
  assert.equal(band.text, page);
  assert.match(band.text, /Total 6$/);
  assert.equal(Mode.isColumnHeaderGroup(['Total 6']), false);
});

test('Round 42: the band box is taller and can grow to show a whole 6-mark scheme', () => {
  const css = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'styles.css'), 'utf8');
  const rule = css.match(/\.pp-scheme-band\s*\{[^}]*\}/);
  assert.ok(rule, 'the band box rule exists');
  assert.doesNotMatch(rule[0], /max-height:\s*190px\b/, 'the old 190px cap is gone');
  assert.match(rule[0], /max-height:\s*min\(88vh,\s*1140px\)/, 'the band can grow to about 4-6 times the old height');
  assert.match(rule[0], /overflow-y:\s*auto/);
  assert.match(rule[0], /overflow-x:\s*hidden/);
});
