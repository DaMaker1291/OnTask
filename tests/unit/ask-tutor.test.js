'use strict';
/*
 * Offline Ask tutor tests: at least 30 questions per olympiad track, checking
 * relevant answers, worked examples, hints that do not leak marked answers,
 * and the honest "cannot answer" path that offers Freebuff or a named step.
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

const IMO_QUESTIONS = [
  ['imo-nt-divisibility', 'What is the division algorithm?', /unique q and r|remainder|quotient/i],
  ['imo-nt-divisibility', 'What does divisibility mean?', /divides/i],
  ['imo-nt-divisibility', 'What is a prime?', /divisors/i],
  ['imo-nt-divisibility', "What is Euclid's lemma?", /prime p divides|divides/i],
  ['imo-nt-divisibility', 'What is the fundamental theorem of arithmetic?', /prime factorisation/i],
  ['imo-nt-gcd-lcm', 'What is the greatest common divisor?', /largest positive integer/i],
  ['imo-nt-gcd-lcm', 'What does coprime mean?', /gcd is 1/i],
  ['imo-nt-gcd-lcm', 'What is the Euclidean algorithm?', /remainder/i],
  ['imo-nt-gcd-lcm', "What is Bézout's identity?", /ax \+ by/i],
  ['imo-nt-gcd-lcm', 'What is the least common multiple?', /smallest positive integer/i],
  ['imo-nt-modular', 'What is a congruence?', /divides a/i],
  ['imo-nt-modular', 'What is a residue class?', /congruent/i],
  ['imo-nt-modular', 'What is a modular inverse?', /inverse|ab ≡ 1/i],
  ['imo-nt-modular', "What is Fermat's little theorem?", /prime p/i],
  ['imo-nt-congruences', 'What is a linear congruence?', /ax ≡ b/i],
  ['imo-nt-congruences', 'What is the Chinese Remainder Theorem?', /pairwise coprime|unique/i],
  ['imo-nt-fermat-euler', "What is Euler's totient function?", /counts integers/i],
  ['imo-nt-fermat-euler', "What is Euler's theorem?", /φ\(n\)|a\^φ/i],
  ['imo-nt-fermat-euler', "What is Wilson's theorem?", /\(p − 1\)!|−1/i],
  ['imo-nt-valuation', 'What is p-adic valuation?', /exponent of the prime/i],
  ['imo-nt-valuation', "What is Legendre's formula?", /floor/i],
  ['imo-alg-quadratics', "What are Vieta's formulas?", /r \+ s|roots/i],
  ['imo-alg-quadratics', 'What is the discriminant?', /b² − 4ac|b\^2/i],
  ['imo-alg-polynomials', 'What is the remainder theorem?', /P\(a\)/i],
  ['imo-alg-polynomials', 'What is the factor theorem?', /P\(a\) = 0/i],
  ['imo-alg-amgm', 'What is the AM-GM inequality?', /arithmetic mean|geometric mean/i],
  ['imo-comb-pigeonhole', 'What is the pigeonhole principle?', /boxes|pigeons/i],
  ['imo-comb-invariants', 'What is an invariant?', /unchanged|does not change/i],
  ['imo-geo-angles', 'What is a cyclic quadrilateral?', /circle/i],
  ['imo-proof-induction', 'What is mathematical induction?', /base case|inductive/i],
  ['imo-nt-modular', 'Why does AM-GM work?', /arithmetic mean|geometric mean/i],
  ['imo-comb-pigeonhole', 'Why is the pigeonhole principle true?', /boxes|pigeons/i],
  ['imo-proof-infinite', 'What is infinite descent?', /smaller|descent/i],
  ['imo-adv-genfunc', 'What is a generating function?', /coefficient|series/i],
  ['imo-adv-graphs', 'What is a graph?', /vertices|edges/i]
];

const ICHO_QUESTIONS = [
  ['icho-stoich-moles', 'What is a mole?', /6\.022|amount of substance/i],
  ['icho-stoich-moles', 'What is molar mass?', /mass of one mole/i],
  ['icho-stoich-moles', 'What is the Avogadro constant?', /6\.022/i],
  ['icho-stoich-formula', 'What is an empirical formula?', /simplest whole-number/i],
  ['icho-stoich-formula', 'What is a molecular formula?', /actual number/i],
  ['icho-stoich-formula', 'What is percentage composition?', /percentage of the total mass/i],
  ['icho-stoich-gas', 'What is an ideal gas?', /negligible volume/i],
  ['icho-stoich-gas', 'What is the ideal gas equation?', /PV = nRT/i],
  ['icho-stoich-gas', 'What is a limiting reagent?', /used up first/i],
  ['icho-stoich-solutions', 'What is concentration?', /moles per cubic decimetre|solute/i],
  ['icho-stoich-solutions', 'What is dilution?', /adding solvent|lower concentration/i],
  ['icho-stoich-titration', 'What is a titration?', /volumetric|known concentration/i],
  ['icho-stoich-titration', 'What is the equivalence point?', /exactly match|stoichiometric/i],
  ['icho-stoich-titration', 'What is a back titration?', /excess reagent/i],
  ['icho-stoich-redox', 'What is oxidation?', /loss of electrons/i],
  ['icho-stoich-redox', 'What is reduction?', /gain of electrons/i],
  ['icho-stoich-redox', 'What is disproportionation?', /both oxidised and reduced/i],
  ['icho-thermo-calorimetry', 'What is calorimetry?', /heat energy|measuring heat/i],
  ['icho-thermo-calorimetry', 'What does exothermic mean?', /releases heat|negative/i],
  ['icho-thermo-hess', "What is Hess's law?", /independent of the route|independent/i],
  ['icho-thermo-bond', 'What is bond enthalpy?', /one mole of a given bond/i],
  ['icho-thermo-entropy', 'What is entropy?', /dispersal of energy|number of ways/i],
  ['icho-thermo-gibbs', 'What is Gibbs free energy?', /G = H - TS|H - TS/i],
  ['icho-thermo-temp', "What is Le Chatelier's principle?", /shifts to oppose/i],
  ['icho-eq-kc', 'What is Kc?', /equilibrium concentrations/i],
  ['icho-eq-ice', 'What is an ICE table?', /Initial, Change and Equilibrium/i],
  ['icho-kin-arrhenius', 'What is the Arrhenius equation?', /activation energy|rate constant/i],
  ['icho-kin-first-order', 'What is a first-order reaction?', /rate is proportional|k\[A\]|half-life/i],
  ['icho-org-alkenes', 'What is electrophilic addition?', /electrophile|electron/i],
  ['icho-org-haloalkanes', 'What is nucleophilic substitution?', /nucleophile|leaving group/i],
  ['icho-org-haloalkanes', 'What is the SN2 mechanism?', /one-step concerted/i],
  ['icho-org-alkenes', "What is Markovnikov's rule?", /hydrogen|more substituted/i],
  ['icho-org-carbonyls', "What is Tollens' reagent?", /ammoniacal silver nitrate|aldehydes/i],
  ['icho-org-acids', 'What is esterification?', /carboxylic acid|alcohol|reversible/i],
  ['icho-org-aromatics', 'What is a delocalised pi system?', /pi electrons|six carbon/i],
  ['icho-org-synthesis', 'What is a Grignard reagent?', /organomagnesium/i],
  ['icho-thermo-entropy', 'Why does entropy increase?', /dispersal|more ways|microstates/i],
  ['icho-kin-first-order', 'Why is half-life constant for a first-order reaction?', /first-order|ln 2|half-life/i],
  ['icho-eq-kc', 'Why use equilibrium concentrations in Kc?', /equilibrium|Kc/i],
  ['icho-stoich-titration', 'Why is the equivalence point important?', /exactly match|stoichiometric/i]
];

const BIO_QUESTIONS = [
  ['bio-prog-python-io', 'What does input() do?', /reads one line/i],
  ['bio-prog-python-io', 'What does int() do?', /converts a string/i],
  ['bio-prog-python-io', 'What does print() do?', /standard output/i],
  ['bio-prog-python-io', 'What does split() do?', /breaks a string/i],
  ['bio-prog-python-io', 'What does map() do?', /applies a function/i],
  ['bio-prog-python-control', 'What is a for loop?', /repeats a block/i],
  ['bio-prog-python-control', 'What is a while loop?', /while its condition/i],
  ['bio-prog-python-control', 'What is modulo?', /remainder/i],
  ['bio-prog-python-functions', 'What is a function?', /named block of code/i],
  ['bio-prog-python-functions', 'What is a parameter?', /name in a function definition/i],
  ['bio-prog-python-functions', 'What is a list?', /ordered, changeable/i],
  ['bio-prog-python-functions', 'What is a slice?', /substring or sublist/i],
  ['bio-prog-cpp-io', 'What is cin?', /standard input stream/i],
  ['bio-prog-cpp-io', 'What is cout?', /standard output stream/i],
  ['bio-prog-cpp-io', 'What is long long?', /64 bits|64-bit/i],
  ['bio-prog-cpp-control', 'What is a vector?', /resizable/i],
  ['bio-prog-integers', 'What is arbitrary precision?', /grow beyond machine limits/i],
  ['bio-alg-complexity', 'What is Big-O?', /how running time grows/i],
  ['bio-alg-binary', 'What is binary search?', /sorted array|middle/i],
  ['bio-alg-binary', 'What are two pointers?', /two indices/i],
  ['bio-alg-sorting', 'What is merge sort?', /splits the array in half/i],
  ['bio-alg-prefix', 'What is a prefix sum?', /sum of the first i/i],
  ['bio-alg-bit', 'What is a bitmask?', /bits represent a set/i],
  ['bio-ds-stacks-queues', 'What is a stack?', /last-in first-out|LIFO/i],
  ['bio-ds-stacks-queues', 'What is a queue?', /first-in first-out|FIFO/i],
  ['bio-ds-hashing', 'What is a hash map?', /mapping keys to values/i],
  ['bio-ds-heaps', 'What is a heap?', /complete binary tree/i],
  ['bio-ds-trees', 'What is a binary tree?', /at most two children/i],
  ['bio-ds-dsu', 'What is disjoint set union?', /partition of items/i],
  ['bio-greedy-intervals', 'What is a greedy algorithm?', /looks best|best at each step|greedy/i],
  ['bio-dp-intro', 'What is dynamic programming?', /subproblems|memoisation/i],
  ['bio-graph-shortest', "What is Dijkstra's algorithm?", /shortest-path|shortest path/i],
  ['bio-graph-mst', 'What is a spanning tree?', /connects all vertices/i],
  ['bio-graph-trees-lca', 'What is LCA?', /lowest common ancestor/i],
  ['bio-prob-strings', 'What is a palindrome?', /reads the same/i],
  ['bio-prob-ioi', 'What is a subtask?', /group of test cases/i],
  ['bio-prob-mock', "What is Kadane's algorithm?", /maximum subarray|linear-time/i],
  ['bio-graph-shortest', 'Why must edge weights be non-negative for Dijkstra?', /negative|settled/i],
  ['bio-ds-heaps', 'Why use a priority queue in Dijkstra?', /smallest|priority queue|Dijkstra/i],
  ['bio-dp-intro', 'Why use dynamic programming?', /subproblems|overlap|memoisation/i]
];

function runQuestionSet(track, list) {
  assert.ok(list.length >= 30, track + ' needs at least 30 questions, got ' + list.length);
  let withExample = 0;
  for (const [lessonId, q, expect] of list) {
    const r = askOn(lessonId, q);
    assert.equal(r.ok, true, track + ' should answer: ' + q + ' -> ' + JSON.stringify(r).slice(0, 200));
    assert.equal(r.canAnswer, true, q);
    assert.ok(['definition', 'explanation', 'why', 'how'].includes(r.kind), q + ' kind ' + r.kind);
    assert.match(r.answer, expect, track + ' answer for "' + q + '" should match ' + expect + ', got: ' + r.answer);
    assert.ok(r.title && r.title.length > 1, q + ' needs a title');
    assert.ok(['glossary', 'knowledge-base', 'lesson'].includes(r.source), q + ' source ' + r.source);
    if (r.example) withExample += 1;
  }
  assert.ok(withExample >= 25, track + ' should show worked examples for most answers, got ' + withExample);
}

test('IMO Ask tutor answers at least 30 questions with relevant answers and worked examples', () => {
  runQuestionSet('imo', IMO_QUESTIONS);
});
test('IChO Ask tutor answers at least 30 questions with relevant answers and worked examples', () => {
  runQuestionSet('icho', ICHO_QUESTIONS);
});
test('BIO Ask tutor answers at least 30 questions with relevant answers and worked examples', () => {
  runQuestionSet('bio', BIO_QUESTIONS);
});

test('Ask tutor explains why questions from lesson text and the knowledge base', () => {
  const r1 = askOn('imo-alg-amgm', 'Why does AM-GM work?');
  assert.equal(r1.ok, true);
  assert.equal(r1.kind, 'why');
  assert.match(r1.answer, /arithmetic mean|geometric mean/i);
  assert.ok(r1.example.length > 10, 'why answer should include a worked example');
  const r2 = askOn('icho-thermo-entropy', 'Why does entropy increase?');
  assert.equal(r2.ok, true);
  assert.match(r2.answer, /dispersal|ways|microstate/i);
  assert.ok(r2.example.length > 5);
  const r3 = askOn('bio-graph-shortest', 'Why must edge weights be non-negative?');
  assert.equal(r3.ok, true);
  assert.match(r3.answer, /negative|settled/i);
  assert.ok(r3.example.length > 5);
});

test('Ask tutor hints never reveal the marked answer, for steps and the final check', () => {
  for (const lessonId of ['imo-nt-modular', 'icho-stoich-titration', 'bio-graph-shortest']) {
    const lesson = LESSONS[lessonId];
    const q = lesson.steps[0].question;
    const answer = Lesson.displayAnswer(q);
    for (const query of ['Give me a hint', 'What is the answer to this question?', 'I am stuck, help me']) {
      const r = askOn(lessonId, query, { stage: 'question', stepIndex: 0 });
      assert.equal(r.ok, true, query);
      assert.equal(r.kind, 'hint', query + ' should be a hint');
      assert.ok(r.hint && r.hint.length > 5, 'hint text needed');
      assert.ok(r.answer.length > 5);
      const na = Lesson.normalizeText(answer);
      assert.ok(!Lesson.normalizeText(r.answer).includes(na), lessonId + ' hint leaked answer: ' + r.answer);
      assert.ok(!Lesson.normalizeText(r.hint).includes(na), lessonId + ' hint field leaked answer: ' + r.hint);
      if (q.type === 'choice') assert.ok(!Lesson.normalizeText(r.answer).includes(Lesson.normalizeText(q.options[q.answer])), 'hint leaked choice');
    }
    const fq = lesson.finalCheck;
    const fr = askOn(lessonId, 'Give me a hint', { stage: 'final', stepIndex: lesson.steps.length - 1 });
    assert.equal(fr.kind, 'hint');
    assert.ok(!Lesson.normalizeText(fr.answer).includes(Lesson.normalizeText(Lesson.displayAnswer(fq))), lessonId + ' final hint leaked answer');
  }
});

test('Ask tutor says clearly when it cannot answer and offers Freebuff or a named step', () => {
  const unrelated = ['What is the capital of France?', 'Who won the 1966 World Cup?', 'How do I bake sourdough bread?'];
  for (const lessonId of ['imo-nt-modular', 'icho-stoich-titration', 'bio-graph-shortest']) {
    for (const q of unrelated) {
      const r = askOn(lessonId, q, { stage: 'teach', stepIndex: 0 });
      assert.equal(r.ok, false, lessonId + ' should not answer: ' + q);
      assert.equal(r.canAnswer, false);
      assert.equal(r.kind, 'unsupported');
      assert.match(r.answer, /cannot answer/i);
      assert.match(r.answer, /Freebuff/i);
      assert.match(r.answer, /re-read step \d+/i);
      assert.ok(Array.isArray(r.suggestions) && r.suggestions.some(s => s.type === 'freebuff'), 'needs Freebuff suggestion');
      assert.ok(r.suggestions.some(s => s.type === 'step' && /step \d+/.test(s.label)), 'needs named step suggestion');
    }
  }
});

test('Ask tutor handles empty questions and missing lessons without throwing', () => {
  const empty = askOn('imo-nt-modular', '   ');
  assert.equal(empty.ok, false);
  assert.equal(empty.kind, 'empty');
  const none = Tutor.ask('What is a prime?', null, {});
  assert.equal(none.ok, false);
  assert.equal(none.kind, 'unsupported');
  assert.ok(Tutor.KB_COUNT >= 50, 'knowledge base should have at least 50 entries, got ' + Tutor.KB_COUNT);
});
