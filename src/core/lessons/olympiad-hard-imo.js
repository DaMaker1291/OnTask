/* OnTask Round 8 hard layer: IMO hard problem set for each of the 6 units. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./kit'));
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory(root.OnTaskLessonKit);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (K) {
  'use strict';
  const { typed, numeric, lesson } = K;
  const BASE = { subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo' };
  function L(spec) { return lesson(Object.assign({}, BASE, spec)); }
  return [
    L({
      id: 'imo-hard-number-theory', title: 'Hard problem set: number theory', unit: 'imo-number-theory', unitTitle: 'Number theory', estimatedMin: 20,
      topicKey: 'imo hard number theory valuation lte order modulo', keywords: ['imo', 'hard', 'number theory', 'lte', 'valuation', 'order modulo', 'olympiad'],
      summary: 'Harder number theory: lifting the exponent, multiplicative order and powers modulo a prime.',
      glossary: [{ term: 'LTE', definition: 'Lifting the exponent: for odd prime p dividing a − b, v_p(a^n − b^n) = v_p(a − b) + v_p(n) when p does not divide ab.' }, { term: 'Multiplicative order', definition: 'The smallest k > 0 with a^k ≡ 1 (mod m), when gcd(a, m) = 1.' }, { term: 'Valuation', definition: 'v_p(n) is the exponent of p in the prime factorisation of n.' }],
      steps: [
        ['Lifting the exponent', 'For an odd prime p with p | a − b and p ∤ ab, LTE gives v_p(a^n − b^n) = v_p(a − b) + v_p(n). It turns a divisibility-by-powers question into simple bookkeeping of valuations.', 'For 5^6 − 2^6 modulo powers of 3: v_3(5 − 2) = v_3(3) = 1 and v_3(6) = 1, so v_3(5^6 − 2^6) = 1 + 1 = 2. Thus 9 divides it but 27 does not.', numeric('Use LTE to find v_3(5^6 − 2^6).', 2, { tolerance: 0, why: 'v_3(5 − 2) + v_3(6) = 1 + 1 = 2.', reteach: 'Apply v_p(a^n − b^n) = v_p(a − b) + v_p(n) with p = 3, a = 5, b = 2, n = 6.', hint: 'What is v_3(5 − 2), and what is v_3(6)?' })],
        ['Multiplicative order', 'The order of a modulo m is the smallest positive k with a^k ≡ 1 (mod m). Once you know the order, reduce any large exponent modulo that order.', 'Modulo 7, 2^1 = 2, 2^2 = 4, 2^3 = 8 ≡ 1, so the order of 2 modulo 7 is 3.', numeric('What is the smallest positive n with 2^n ≡ 1 (mod 7)?', 3, { tolerance: 0, why: '2^3 = 8 ≡ 1 (mod 7), and no smaller positive power works.', reteach: 'Compute 2, 2², 2³ modulo 7 until you reach 1.', hint: 'List the powers of 2 modulo 7 in order.' })]
      ],
      recap: ['LTE adds valuations: v_p(a^n − b^n) = v_p(a − b) + v_p(n).', 'Reduce exponents modulo the multiplicative order.'],
      final: numeric('Final check: find the remainder when 2^100 is divided by 7.', 2, { tolerance: 0, why: '2^3 ≡ 1 (mod 7), and 100 = 3 × 33 + 1, so 2^100 ≡ 2^1 = 2 (mod 7).', reteach: 'Reduce 100 modulo the order 3, then compute the remaining small power.', hint: 'What is 100 modulo 3?' })
    }),
    L({
      id: 'imo-hard-algebra', title: 'Hard problem set: algebra', unit: 'imo-algebra', unitTitle: 'Algebra and inequalities', estimatedMin: 20,
      topicKey: 'imo hard algebra cauchy schwarz symmetric inequalities', keywords: ['imo', 'hard', 'algebra', 'cauchy schwarz', 'inequality', 'symmetric', 'olympiad'],
      summary: 'Harder inequalities: Cauchy–Schwarz, symmetry and equality cases.',
      glossary: [{ term: 'Cauchy–Schwarz', definition: '(Σaᵢ²)(Σbᵢ²) ≥ (Σaᵢbᵢ)², with equality when the sequences are proportional.' }, { term: 'Equality case', definition: 'The value of the variables where an inequality becomes an equality; it often guides the proof.' }, { term: 'Symmetric expression', definition: 'An expression unchanged when any two variables are swapped.' }],
      steps: [
        ['Cauchy–Schwarz bound', 'For real x and y, (x + y)² ≤ (x² + y²)(1² + 1²) = 2(x² + y²). So if x + y is fixed, x² + y² is smallest when x = y.', 'If x + y = 10, then x² + y² ≥ (10)²/2 = 50, with equality at x = y = 5.', numeric('For real x and y with x + y = 10, find the minimum value of x² + y².', 50, { tolerance: 0, why: 'Cauchy–Schwarz gives 100 = (x + y)² ≤ 2(x² + y²), so x² + y² ≥ 50, attained at x = y = 5.', reteach: 'Use (x + y)² ≤ 2(x² + y²) and divide by 2.', hint: 'Apply Cauchy–Schwarz to (x, y) and (1, 1).' })],
        ['Symmetry and equality', 'In a symmetric problem, test the case where all variables are equal. If it gives a clean bound, try to prove it with AM-GM or Cauchy–Schwarz.', 'For positive a and b with a + b = 1, the expression (a + 1/a)(b + 1/b) is smallest at a = b = 1/2. Then each bracket is 0.5 + 2 = 2.5, so the product is 6.25.', numeric('For positive a and b with a + b = 1, find the minimum value of (a + 1/a)(b + 1/b).', 6.25, { tolerance: 0.01, why: 'At a = b = 1/2 each factor is 2.5 and the product is 6.25; expanding and using ab ≤ 1/4 shows this is the minimum.', reteach: 'By symmetry try a = b = 1/2: each bracket is 0.5 + 2 = 2.5.', hint: 'What happens when a = b?' })]
      ],
      recap: ['Cauchy–Schwarz bounds sums of squares by the square of a sum.', 'Symmetry suggests checking the equal-variables case first.'],
      final: numeric('Final check: for positive x and y with xy = 9, find the minimum value of (x + y)².', 36, { tolerance: 0.01, why: 'AM-GM gives x + y ≥ 2√9 = 6, with equality at x = y = 3, so (x + y)² ≥ 36.', reteach: 'Minimise x + y with AM-GM, then square.', hint: 'What is the smallest possible value of x + y?' })
    }),
    L({
      id: 'imo-hard-combinatorics', title: 'Hard problem set: combinatorics', unit: 'imo-combinatorics', unitTitle: 'Combinatorics', estimatedMin: 20,
      topicKey: 'imo hard combinatorics double counting invariants subsets', keywords: ['imo', 'hard', 'combinatorics', 'double counting', 'handshakes', 'subsets', 'olympiad'],
      summary: 'Harder counting and invariants: double counting, colour parity and counting subsets.',
      glossary: [{ term: 'Double counting', definition: 'Counting the same collection of objects in two different ways and equating the two totals.' }, { term: 'Handshake lemma', definition: 'The sum of all vertex degrees in a graph is twice the number of edges.' }, { term: 'Parity invariant', definition: 'A quantity that stays even or stays odd after every allowed move.' }],
      steps: [
        ['Double counting handshakes', 'If every pair of people shakes hands once, double count ordered pairs (person, other person). Each of the n people shakes n − 1 hands, giving n(n − 1) ordered counts; each handshake was counted twice, so there are n(n − 1)/2 handshakes.', 'With 5 people: 5 × 4 / 2 = 10 handshakes.', numeric('In a group of 10 people, everyone shakes hands once with everyone else. How many handshakes are there?', 45, { tolerance: 0, why: 'C(10, 2) = 10 × 9 / 2 = 45.', reteach: 'Choose 2 people out of 10: C(10, 2) = 45.', hint: 'Count ordered pairs and divide by 2.' })],
        ['Colour parity', 'A 3 × 3 board starts all white and a move flips every square in a 2 × 2 block. Each move flips 4 squares, so the parity of the number of black squares never changes.', 'Starting from 0 black squares (even), every reachable position has an even number of black squares. So 9 black squares (odd) is impossible.', typed('Can an all-white 3 × 3 board become all black using only 2 × 2 flips? Answer yes or no.', ['no'], 'No. Every move flips 4 squares, so the parity of the number of black squares stays even; 9 is odd.', 'Track the parity of the number of black squares.', 'How many squares does one move flip?')]
      ],
      recap: ['Count the same objects in two ways to find a total.', 'Check parity invariants before trying to construct a sequence of moves.'],
      final: numeric('Final check: how many subsets of {1, 2, …, 10} have an odd number of elements?', 512, { tolerance: 0, why: 'Pair each subset S with S ∪ {1} if 1 is not in S, or S \\ {1} if it is. Exactly one of each pair has odd size, so half of 2^10 = 1024 subsets are odd: 512.', reteach: 'Pair subsets with their toggle of element 1; each pair has one odd-sized subset.', hint: 'How many subsets are there in total? Pair them by toggling the first element.' })
    }),
    L({
      id: 'imo-hard-geometry', title: 'Hard problem set: geometry', unit: 'imo-geometry', unitTitle: 'Geometry', estimatedMin: 18,
      topicKey: 'imo hard geometry angle chasing power of a point cyclic quadrilateral', keywords: ['imo', 'hard', 'geometry', 'angle chasing', 'power of a point', 'cyclic quadrilateral', 'olympiad'],
      summary: 'Harder angle chasing and circle theorems: isosceles triangles, intersecting chords and cyclic quadrilaterals.',
      glossary: [{ term: 'Isosceles triangle', definition: 'A triangle with two equal sides; the angles opposite those sides are equal.' }, { term: 'Power of a point', definition: 'For chords AB and CD meeting at P inside a circle, PA·PB = PC·PD.' }, { term: 'Cyclic quadrilateral', definition: 'A quadrilateral whose vertices lie on a circle; opposite angles add to 180°.' }],
      steps: [
        ['Base angles of an isosceles triangle', 'If AB = AC in triangle ABC, the angles at B and C are equal. The angles in a triangle add to 180°, so each base angle is (180° − angle A)/2.', 'If angle A = 40°, each base angle is (180° − 40°)/2 = 70°.', numeric('In triangle ABC, AB = AC and angle A = 40°. Find angle ABC in degrees.', 70, { tolerance: 0, why: 'Base angles are equal, so angle ABC = (180° − 40°)/2 = 70°.', reteach: 'Subtract 40° from 180° and halve the result.', hint: 'The two base angles are equal and add to 140°.' })],
        ['Intersecting chords', 'When two chords AB and CD meet at P inside a circle, PA·PB = PC·PD. This is the intersecting chords form of the power of a point.', 'If PA = 2, PB = 6 and PC = 3, then PD = (2 × 6)/3 = 4.', numeric('Chords AB and CD meet at P inside a circle. PA = 3, PB = 8 and PC = 4. Find PD.', 6, { tolerance: 0, why: 'PA·PB = PC·PD, so 3 × 8 = 4 × PD and PD = 6.', reteach: 'Set PA × PB equal to PC × PD and divide by PC.', hint: 'What is PA × PB?' })]
      ],
      recap: ['Equal sides in a triangle give equal opposite angles.', 'Intersecting chords: PA·PB = PC·PD.'],
      final: numeric('Final check: in cyclic quadrilateral ABCD, angle A = 95°. Find angle C in degrees.', 85, { tolerance: 0, why: 'Opposite angles in a cyclic quadrilateral add to 180°, so angle C = 180° − 95° = 85°.', reteach: 'Use opposite angles sum to 180°.', hint: 'Which angle is opposite angle A?' })
    }),
    L({
      id: 'imo-hard-proof', title: 'Hard problem set: proof technique', unit: 'imo-proof', unitTitle: 'Proof technique and problem solving', estimatedMin: 20,
      topicKey: 'imo hard proof induction telescoping descent divisibility', keywords: ['imo', 'hard', 'proof', 'induction', 'telescoping', 'descent', 'olympiad'],
      summary: 'Harder proof problems: telescoping factorial sums, smallest counterexamples and modular divisibility counts.',
      glossary: [{ term: 'Telescoping sum', definition: 'A sum whose terms cancel in pairs, leaving only the first and last parts.' }, { term: 'Extremal counterexample', definition: 'The smallest or largest object that fails a claim; its minimality often forces a contradiction.' }, { term: 'Residue class', definition: 'The set of integers with the same remainder modulo a fixed number.' }],
      steps: [
        ['Induction and telescoping', 'The identity 1·1! + 2·2! + … + n·n! = (n + 1)! − 1 follows by induction because k·k! = (k + 1 − 1)k! = (k + 1)! − k!, so the sum telescopes.', 'For n = 3: 1·1! + 2·2! + 3·3! = 1 + 4 + 18 = 23 = 4! − 1 = 24 − 1.', numeric('Compute 1·1! + 2·2! + 3·3! + 4·4!.', 119, { tolerance: 0, why: 'By the telescoping identity the sum is 5! − 1 = 120 − 1 = 119.', reteach: 'Use k·k! = (k + 1)! − k! and add the terms from k = 1 to 4.', hint: 'Does the sum equal (n + 1)! − 1?' })],
        ['Minimal counterexample', 'To show a polynomial or claim first fails at some value, test small cases systematically. A minimal failing value often has a factor that gives a smaller failure, which is impossible.', 'The polynomial n² − n + 41 is prime for n = 1, 2, …, 40, but at n = 41 it equals 41² = 1681, which is composite.', numeric('What is the smallest positive integer n for which n² − n + 41 is composite?', 41, { tolerance: 0, why: 'At n = 41, n² − n + 41 = 1681 = 41², which is composite. The values for 1 ≤ n ≤ 40 are prime.', reteach: 'Factorise n² − n + 41 at n = 41: it becomes 41².', hint: 'What happens when n = 41?' })]
      ],
      recap: ['Use k·k! = (k + 1)! − k! to telescope factorial sums.', 'Test small cases and look for a structured counterexample.'],
      final: numeric('Final check: for how many positive integers n ≤ 100 is n² + n divisible by 6?', 66, { tolerance: 0, why: 'n(n + 1) is always even. It is divisible by 3 unless n ≡ 1 (mod 3). Among 1…100, 33 multiples of 3 and 33 numbers congruent to 2 mod 3 work, giving 66.', reteach: 'Check 2 separately (always divides n(n+1)) and count n not congruent to 1 modulo 3.', hint: 'Which residue classes modulo 3 make n(n + 1) divisible by 3?' })
    }),
    L({
      id: 'imo-hard-advanced', title: 'Hard problem set: advanced toolkit', unit: 'imo-advanced', unitTitle: 'Advanced toolkit', estimatedMin: 20,
      topicKey: 'imo hard advanced functional equations recurrences generating functions', keywords: ['imo', 'hard', 'advanced', 'functional equation', 'recurrence', 'generating function', 'olympiad'],
      summary: 'Harder toolkit problems: Cauchy-style functional equations, linear recurrences and generating-function coefficients.',
      glossary: [{ term: 'Additive function', definition: 'A function with f(x + y) = f(x) + f(y) for all allowed x and y.' }, { term: 'Recurrence', definition: 'A rule that gives each term from earlier terms, such as a(n+1) = 2a(n) + 1.' }, { term: 'Coefficient extraction', definition: 'Finding the coefficient of x^k in a product of polynomials or power series.' }],
      steps: [
        ['Functional equations', 'If f(x + y) = f(x) + f(y) for all real x, y, then f(nx) = nf(x) for every positive integer n. In particular f(n) = n f(1).', 'If f(x + y) = f(x) + f(y) and f(1) = 3, then f(4) = 4 × 3 = 12.', numeric('A function satisfies f(x + y) = f(x) + f(y) for all real x, y and f(1) = 3. Find f(20).', 60, { tolerance: 0, why: 'f(20) = 20 f(1) = 20 × 3 = 60.', reteach: 'Use f(n) = n f(1) with n = 20.', hint: 'What is f(2)? f(3)? Can you see the pattern?' })],
        ['Linear recurrence', 'For a recurrence a(n+1) = 2a(n) + 1, add 1 to both sides: a(n+1) + 1 = 2(a(n) + 1). So a(n) + 1 doubles at each step, giving a(n) + 1 = 2^(n−1)(a(1) + 1).', 'With a(1) = 1: a(2) = 3, a(3) = 7, a(4) = 15; in general a(n) = 2^n − 1.', numeric('A sequence has a(1) = 1 and a(n+1) = 2a(n) + 1. Find a(6).', 63, { tolerance: 0, why: 'The closed form is a(n) = 2^n − 1, so a(6) = 64 − 1 = 63.', reteach: 'Add 1 to each term: 2, 4, 8, … so a(6) + 1 = 64.', hint: 'Write the first few terms: 1, 3, 7, 15, …' })]
      ],
      recap: ['Additive functions satisfy f(nx) = n f(x).', 'Shift a recurrence to a geometric one, or use a closed form.'],
      final: numeric('Final check: find the coefficient of x² in (1 + x + x²)^4.', 10, { tolerance: 0, why: 'Choosing the x² term from one factor gives 4 ways; choosing x from two factors gives C(4, 2) = 6 ways. Total 4 + 6 = 10.', reteach: 'Either take x² from exactly one bracket (4 ways) or x from two brackets (C(4, 2) = 6 ways).', hint: 'In how many ways can the exponents add to 2?' })
    })
  ];
});
