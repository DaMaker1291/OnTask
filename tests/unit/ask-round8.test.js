'use strict';
/*
 * Round 8 Ask tutor phrasing tests: at least 20 extra varied questions per
 * track (synonyms, why, how do I start, show another way, student typos), plus
 * checks that the hint path still never reveals a marked answer.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Tutor = require('../../src/core/ask-tutor');
const Bank = require('../../src/core/lesson-bank');
const Lesson = require('../../src/core/lesson');

const LESSONS = {};
for (const raw of Bank.allLessons()) {
  const l = Lesson.cleanLesson(raw, { source: 'builtin' });
  if (l.track) LESSONS[l.id] = l;
}
function askOn(lessonId, q, ctx) {
  const lesson = LESSONS[lessonId];
  assert.ok(lesson, 'missing lesson ' + lessonId);
  return Tutor.ask(q, lesson, ctx || { stage: 'teach', stepIndex: 0 });
}

const IMO = [
  ['imo-nt-modular', 'What is a congruence in simple terms?', 'definition'],
  ['imo-nt-modular', 'Explain modular inverse simply', 'definition'],
  ['imo-alg-amgm', 'What is the AM-GM inequality in plain words?', 'definition'],
  ['imo-comb-pigeonhole', "What's the pigeonhole principle in simple words?", 'definition'],
  ['imo-geo-angles', 'Tell me about cyclic quadrilaterals', 'explanation'],
  ['imo-nt-modular', 'Why is Fermat’s little theorem true?', 'why'],
  ['imo-alg-amgm', 'Why does AM-GM work?', 'why'],
  ['imo-comb-pigeonhole', 'Why is the pigeonhole principle true?', 'why'],
  ['imo-proof-induction', 'Why does induction work?', 'why'],
  ['imo-geo-angles', 'Why are opposite angles in a cyclic quadrilateral supplementary?', 'why'],
  ['imo-nt-modular', 'How do I start a modular arithmetic question?', 'hint'],
  ['imo-alg-quadratics', 'How do I begin this step?', 'hint'],
  ['imo-comb-invariants', 'I am stuck, give me a clue', 'hint'],
  ['imo-nt-divisibility', 'How should I approach this question?', 'hint'],
  ['imo-proof-induction', 'What is the next step?', 'hint'],
  ['imo-nt-modular', 'Show me another way to solve this', 'alternative'],
  ['imo-alg-amgm', 'Show me another way', 'alternative'],
  ['imo-geo-angles', 'Is there a different method?', 'alternative'],
  ['imo-comb-pigeonhole', 'Can you explain it differently?', 'alternative'],
  ['imo-nt-modular', 'What is a modualr inverse?', 'definition'],
  ['imo-comb-pigeonhole', 'whats the pigenhole principle?', 'definition'],
  ['imo-alg-quadratics', 'What is a discriminnt?', 'definition'],
  ['imo-alg-amgm', 'Give me the answer to this question', 'hint'],
  ['imo-proof-infinite', 'What is infinite descent in simple terms?', 'definition']
];

const ICHO = [
  ['icho-stoich-moles', 'What is a mole in simple words?', 'definition'],
  ['icho-stoich-moles', 'Explain molar mass simply', 'definition'],
  ['icho-stoich-solutions', 'What is meant by concentration?', 'definition'],
  ['icho-thermo-hess', 'Why is Hess’s law true?', 'why'],
  ['icho-thermo-entropy', 'Why does entropy increase?', 'why'],
  ['icho-thermo-gibbs', 'Why is a reaction with negative Gibbs free energy feasible?', 'why'],
  ['icho-stoich-titration', 'How do I start a titration calculation?', 'hint'],
  ['icho-eq-kc', 'How do I begin this question?', 'hint'],
  ['icho-kin-first-order', 'I don’t know where to start', 'hint'],
  ['icho-org-alkenes', 'Give me a hint', 'hint'],
  ['icho-thermo-bond', 'What is the first step?', 'hint'],
  ['icho-thermo-calorimetry', 'What is the next step?', 'hint'],
  ['icho-eq-ice', 'Show me another way', 'alternative'],
  ['icho-stoich-redox', 'Another method for this?', 'alternative'],
  ['icho-org-haloalkanes', 'Explain it differently', 'alternative'],
  ['icho-stoich-titration', 'What is a titratoin?', 'definition'],
  ['icho-thermo-bond', 'What is bond enthalpi?', 'definition'],
  ['icho-org-alkenes', 'Explain eletrophilic addition', 'definition'],
  ['icho-eq-ice', 'whats an ICE tabel?', 'definition'],
  ['icho-kin-arrhenius', 'What is the Arrhenus equation?', 'definition'],
  ['icho-stoich-gas', 'Tell me about limiting reagents', 'definition'],
  ['icho-stoich-titration', 'What is the equivalence point in plain words?', 'definition'],
  ['icho-stoich-titration', 'Why does a back titration work?', 'why'],
  ['icho-thermo-calorimetry', 'What is an exothermic reaction in simple terms?', 'definition']
];

const BIO = [
  ['bio-ds-stacks-queues', 'What is a stack in simple words?', 'definition'],
  ['bio-ds-stacks-queues', 'Explain a queue simply', 'definition'],
  ['bio-ds-hashing', 'What is meant by a hash map?', 'definition'],
  ['bio-ds-heaps', 'Why use a priority queue?', 'why'],
  ['bio-alg-binary', 'Why does binary search need a sorted array?', 'why'],
  ['bio-dp-intro', 'Why is dynamic programming useful?', 'why'],
  ['bio-graph-shortest', 'Why must edge weights be non-negative for Dijkstra?', 'why'],
  ['bio-graph-shortest', 'How do I start a graph question?', 'hint'],
  ['bio-dp-intro', 'How do I begin this DP problem?', 'hint'],
  ['bio-ds-trees', 'I am stuck', 'hint'],
  ['bio-greedy-intervals', 'give me a clue', 'hint'],
  ['bio-alg-sorting', 'What is the first step?', 'hint'],
  ['bio-graph-mst', 'What is the next step?', 'hint'],
  ['bio-ds-dsu', 'Show me another way', 'alternative'],
  ['bio-prob-strings', 'Is there a different method?', 'alternative'],
  ['bio-prob-ioi', 'Can you explain it differently?', 'alternative'],
  ['bio-ds-stacks-queues', 'What is a stakc?', 'definition'],
  ['bio-graph-shortest', 'What is Dyjkstra’s algorithm?', 'definition'],
  ['bio-alg-prefix', 'explain preffix sum', 'definition'],
  ['bio-prob-strings', 'whats a palindrom?', 'definition'],
  ['bio-graph-shortest', 'What is a priorty queue?', 'definition'],
  ['bio-alg-bit', 'What is a bitmaks?', 'definition'],
  ['bio-graph-mst', 'What is a spaning tree?', 'definition'],
  ['bio-prog-integers', 'Give me the answer to this question', 'hint']
];

function runSet(track, list) {
  assert.ok(list.length >= 20, track + ' needs at least 20 Round 8 questions');
  for (const [lessonId, q, wantKind] of list) {
    const r = askOn(lessonId, q);
    assert.equal(r.ok, true, track + ' should answer: ' + q + ' -> ' + JSON.stringify(r).slice(0, 260));
    assert.equal(r.canAnswer, true, q);
    assert.equal(r.kind, wantKind, track + ' "' + q + '" kind was ' + r.kind);
    assert.ok(r.title && r.title.length > 1, q + ' title');
    assert.ok(r.answer && r.answer.length > 5, q + ' answer');
    if (wantKind === 'hint') assert.ok(r.hint && r.hint.length > 3, q + ' hint field');
  }
  const counts = { alternative: 0, hint: 0, why: 0 };
  list.forEach(x => { if (counts[x[2]] != null) counts[x[2]] += 1; });
  assert.ok(counts.alternative >= 3, track + ' needs show-another-way cases');
  assert.ok(counts.hint >= 4, track + ' needs how-to-start/hint cases');
  assert.ok(counts.why >= 3, track + ' needs why cases');
}

test('Round 8 Ask phrasing: IMO extra varied questions', () => { runSet('imo', IMO); });
test('Round 8 Ask phrasing: IChO extra varied questions', () => { runSet('icho', ICHO); });
test('Round 8 Ask phrasing: BIO extra varied questions', () => { runSet('bio', BIO); });

test('Round 8 Ask phrasings still never reveal the marked answer', () => {
  for (const lessonId of ['imo-nt-modular', 'icho-stoich-titration', 'bio-graph-shortest', 'bio-ds-hashing']) {
    const lesson = LESSONS[lessonId];
    const q = lesson.steps[0].question;
    const na = Lesson.normalizeText(Lesson.displayAnswer(q));
    for (const query of ['How do I start?', 'Why does this work?', 'Show me another way', 'What is the answer to this question?']) {
      const r = askOn(lesson.id, query, { stage: 'question', stepIndex: 0 });
      assert.ok(r.ok, query + ' should get a response');
      if (r.kind === 'hint') {
        assert.ok(!Lesson.normalizeText(r.answer).includes(na), lessonId + ' hint answer leaked the answer for ' + query);
        if (r.hint) assert.ok(!Lesson.normalizeText(r.hint).includes(na), lessonId + ' hint field leaked the answer');
      }
    }
  }
});

test('Round 8 Ask typo correction and synonym helpers are exported', () => {
  assert.equal(typeof Tutor.correctQuery, 'function');
  assert.equal(typeof Tutor.editDist, 'function');
  const lesson = LESSONS['imo-comb-pigeonhole'];
  assert.match(Tutor.correctQuery('pigenhole principle', lesson), /pigeonhole/);
  assert.ok(Tutor.editDist('modualr', 'modular') <= 2);
  const alt = askOn('imo-alg-amgm', 'show me another way');
  assert.equal(alt.kind, 'alternative');
  assert.ok(alt.answer && alt.answer.length > 10);
});
