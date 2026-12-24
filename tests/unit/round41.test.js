'use strict';
/* Round 41: tolerant missed-point wording with one retry, and column header stripping from scheme bands. */
const test = require('node:test');
const assert = require('node:assert/strict');

const Mode = require('../../src/core/past-paper-mode');
const Marker = require('../../src/core/past-paper-marker');

const KEY = 'gsk_round41_secret_key_1234567890abcdef';
const SCHEME = '1(a) State two properties of ionic compounds.\n• high melting point (1)\n• conducts electricity when molten (1)';
const MARK_INPUT = {
  questionNumber: '1(a)',
  questionText: '1(a) State two properties of ionic compounds. (2 marks)',
  markSchemeText: SCHEME,
  answer: 'They have a high melting point. They conduct electricity when solid.',
  marksAvailable: 2
};
function missedResponse(point) {
  return {
    marksAwarded: 1, marksAvailable: 2,
    earned: [{ point: 'high melting point', quote: 'high melting point', marks: 1 }],
    missed: [{ point: point, quote: 'conduct when solid', why: 'The answer says solid, not molten.' }],
    why: ['The answer says solid, not molten.']
  };
}
function reply(content) {
  return {
    ok: true, status: 200,
    text: async function () { return JSON.stringify(content); },
    json: async function () { return content; }
  };
}
function fakeSequence(contents) {
  const calls = [];
  let index = 0;
  const fetchImpl = async function (url, init) {
    const body = init && init.body ? JSON.parse(String(init.body)) : null;
    calls.push({ url: String(url), method: (init && init.method) || 'GET', body: body });
    const content = contents[Math.min(index, contents.length - 1)];
    index += 1;
    return reply({ choices: [{ message: { content: JSON.stringify(content) } }] });
  };
  return { fetchImpl: fetchImpl, calls: calls };
}

test('Round 41: paraphrased, recased, punctuated and formula-form missed points are accepted', () => {
  const opts = { marksAvailable: 2, markSchemeText: SCHEME };
  const paraphrase = Marker.parseStrictMarkJson(JSON.stringify(missedResponse('conducts electricity in the liquid state')), opts);
  assert.equal(paraphrase.ok, true, paraphrase.message);
  const extraWords = Marker.parseStrictMarkJson(JSON.stringify(missedResponse('conducts electricity when molten in solution')), opts);
  assert.equal(extraWords.ok, true, extraWords.message);
  const recased = Marker.parseStrictMarkJson(JSON.stringify(missedResponse('HIGH   MELTING-POINT')), opts);
  assert.equal(recased.ok, true, recased.message);
  const punctuated = Marker.parseStrictMarkJson(JSON.stringify(missedResponse('Conducts, electricity — when molten!')), opts);
  assert.equal(punctuated.ok, true, punctuated.message);

  const formulaScheme = '1(a) Calculate the power.\n• P = I²R (1)';
  const formulaOpts = { marksAvailable: 1, markSchemeText: formulaScheme };
  const formula = Marker.parseStrictMarkJson(JSON.stringify({
    marksAwarded: 0, marksAvailable: 1, earned: [],
    missed: [{ point: 'P = I^2 R', quote: 'P = 12', why: 'The answer is missing.' }],
    why: ['The answer is missing.']
  }), formulaOpts);
  assert.equal(formula.ok, true, formula.message);
  const reordered = Marker.parseStrictMarkJson(JSON.stringify({
    marksAwarded: 0, marksAvailable: 1, earned: [],
    missed: [{ point: 'P = R I²', quote: '', why: 'The answer is missing.' }],
    why: ['The answer is missing.']
  }), formulaOpts);
  assert.equal(reordered.ok, true, reordered.message);
});

test('Round 41: genuinely invented missed and earned points are still rejected', () => {
  const opts = { marksAvailable: 2, markSchemeText: SCHEME };
  const inventedMissed = Marker.parseStrictMarkJson(JSON.stringify(missedResponse('made up quantum reason')), opts);
  assert.equal(inventedMissed.ok, false);
  assert.equal(inventedMissed.errorState, 'unclear');
  assert.match(inventedMissed.message, /missed point that is not in the real mark scheme/);
  assert.equal(inventedMissed.mark, undefined);
  const weakOverlap = Marker.parseStrictMarkJson(JSON.stringify(missedResponse('purple melting banana')), opts);
  assert.equal(weakOverlap.ok, false, 'one shared key word is not enough');

  const inventedEarned = Marker.parseStrictMarkJson(JSON.stringify({
    marksAwarded: 1, marksAvailable: 2,
    earned: [{ point: 'made up quantum reason', quote: 'made up', marks: 1 }],
    missed: [{ point: 'conducts electricity when molten', quote: '', why: 'Missing.' }],
    why: ['Missing.']
  }), opts);
  assert.equal(inventedEarned.ok, false);
  assert.equal(inventedEarned.mark, undefined);
});

test('Round 41: one retry is attempted before a missed-point error is shown', async () => {
  const settingsAi = { groqAi: true, groqApiKey: KEY };
  const firstBadThenGood = fakeSequence([missedResponse('made up quantum reason'), missedResponse('conducts electricity in the liquid state')]);
  const ok = await Marker.markWithGroq(MARK_INPUT, { settingsAi: settingsAi, fetchImpl: firstBadThenGood.fetchImpl });
  assert.equal(ok.ok, true, ok.message);
  assert.equal(ok.mark.marksAwarded, 1);
  assert.equal(firstBadThenGood.calls.length, 2, 'one retry after the first missed-point rejection');
  assert.equal(firstBadThenGood.calls[0].body.max_tokens, 2048);
  assert.equal(firstBadThenGood.calls[1].body.max_tokens, 4096);
  assert.ok(!/RETRY:/.test(firstBadThenGood.calls[0].body.messages[0].content));
  assert.match(firstBadThenGood.calls[1].body.messages[0].content, /RETRY: Use the scheme wording exactly/);

  const bothBad = fakeSequence([missedResponse('made up quantum reason'), missedResponse('another invented point')]);
  const bad = await Marker.markWithGroq(MARK_INPUT, { settingsAi: settingsAi, fetchImpl: bothBad.fetchImpl });
  assert.equal(bad.ok, false);
  assert.equal(bad.errorState, 'unclear');
  assert.match(bad.message, /missed point that is not in the real mark scheme/);
  assert.equal(bad.mark, undefined);
  assert.equal(bothBad.calls.length, 2, 'only one retry, then the honest error');
  assert.equal(bothBad.calls[1].body.max_tokens, 4096);
});

test('Round 41: scheme band strips repeated column headers at a page break and keeps parts and marks', () => {
  const page1 = [
    '1(a) State two properties of ionic compounds.',
    '(1) high melting point',
    '1(b)(i) Explain one use of sodium chloride.',
    '(1)',
    '1(b)(ii) Explain why sodium chloride conducts when molten.',
    '(2)'
  ].join('\n');
  const page2 = [
    'Question number Answer Notes Marks',
    '2(a) Explain why magnesium has a high melting point.',
    '(3)'
  ].join('\n');
  const band = Mode.extractMarkSchemeFromPages([page1, page2], '1');
  assert.equal(band.found, true);
  assert.equal(band.text, page1, 'the header is stripped and the official wording and marks are unchanged');
  assert.doesNotMatch(band.text, /Question number Answer Notes Marks/i);
  assert.match(band.text, /1\(b\)\(ii\) Explain why sodium chloride conducts when molten/);
  assert.match(band.text, /\(2\)/);
  assert.doesNotMatch(band.text, /2\(a\) Explain why magnesium/);

  const repeated = Mode.extractMarkSchemeFromPages([
    '1(a) First part',
    'Question number Answer Notes Marks',
    '1(b)(ii) Second part',
    '(2)',
    '2 Next question'
  ].join('\n'), '1');
  assert.equal(repeated.text, '1(a) First part\n1(b)(ii) Second part\n(2)');
  assert.equal(Mode.isColumnHeaderLine('Question number Answer Notes Marks'), true);
  assert.equal(Mode.isColumnHeaderLine('(2)'), false);
});
