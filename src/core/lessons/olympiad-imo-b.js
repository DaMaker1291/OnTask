/* OnTask built-in lessons: IMO maths olympiad track, part B (geometry, proof and advanced toolkit). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./kit'));
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory(root.OnTaskLessonKit);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (K) {
  'use strict';
  const { typed, numeric, choice, written, lesson } = K;
  return [
    lesson({
      id: 'imo-geo-angles', title: 'Angle chasing and cyclic quadrilaterals', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-geometry', unitTitle: 'Geometry', topicKey: 'angle chasing cyclic quadrilaterals',
      keywords: ['angle chasing', 'cyclic quadrilateral', 'circle geometry', 'angles', 'olympiad geometry', 'subtended arc'],
      estimatedMin: 14,
      summary: 'Use the angle at the centre, equal angles in the same segment and cyclic quadrilateral facts to chase unknown angles in olympiad figures.',
      glossary: [
        { term: 'cyclic quadrilateral', definition: 'A quadrilateral whose four vertices lie on one circle. Its opposite angles add to 180 degrees.' },
        { term: 'subtended arc', definition: 'The arc that lies inside the angle. Angles subtended by the same arc from the same side of the chord are equal.' },
        { term: 'angle at the centre', definition: 'For an arc AB, the angle AOB at the centre is twice any angle ACB on the circumference standing on arc AB.' },
        { term: 'same segment', definition: 'Angles in the same segment are angles at the circumference that stand on the same chord and lie on the same side of it.' },
        { term: 'exterior angle', definition: 'For a cyclic quadrilateral, an exterior angle equals the interior opposite angle.' },
        { term: 'isosceles triangle', definition: 'A triangle with two equal sides has two equal base angles; radii of one circle give isosceles triangles.' }
      ],
      steps: [
        ['Angles standing on the same arc', 'Label points on a circle in order around it. If A, B, C and D lie on a circle, angles standing on the same chord and on the same side of it are equal. In cyclic order ABCD, angle ABD and angle ACD both stand on chord AD on the same side, so they are equal. This one fact unlocks most angle chases.', 'In cyclic quadrilateral ABCD, angle ABD = 35 degrees. Find angle ACD. Both angles stand on chord AD and lie on the same side of AD, so angle ACD = 35 degrees.', numeric('In cyclic quadrilateral ABCD in order, angle BAC = 28 degrees. Find angle BDC in degrees.', 28, { tolerance: 0.01, unit: 'degrees', why: 'Angles BAC and BDC stand on chord BC on the same side, so they are equal: 28 degrees.', reteach: 'Find the chord shared by the two angles. Both vertices A and D lie on the same side of chord BC, so the angles are equal.', hint: 'Both angles look at chord BC.' })],
        ['Cyclic quadrilaterals: opposite angles', 'If all four vertices of a quadrilateral lie on a circle, the quadrilateral is cyclic. Its opposite angles add to 180 degrees because each pair stands on the two arcs between the other two vertices, and those two arcs make the whole circle. So angle A + angle C = 180 degrees and angle B + angle D = 180 degrees.', 'In cyclic quadrilateral PQRS, angle PQR = 115 degrees. Opposite angle PSR = 180 - 115 = 65 degrees.', numeric('In cyclic quadrilateral WXYZ in order, angle WXY = 124 degrees. Find angle WZY in degrees.', 56, { tolerance: 0.01, unit: 'degrees', why: 'Opposite angles of a cyclic quadrilateral add to 180 degrees, so 180 - 124 = 56.', reteach: 'Angles at X and Z are opposite angles. Their sum is 180 degrees.', hint: 'Subtract from 180.' })],
        ['Chasing with radii and isosceles triangles', 'The angle at the centre is twice the angle at the circumference standing on the same arc. Also, all radii of one circle are equal, so joining the centre to two points creates an isosceles triangle. Combine these facts with straight angles and triangle sums to chase angles step by step.', 'O is the centre of a circle. A and B lie on the circle with angle AOB = 130 degrees. Then angle OAB = angle OBA = (180 - 130)/2 = 25 degrees. An angle ACB on the major arc standing on chord AB is half of 130, so 65 degrees.', choice('O is the centre, A, B, C lie on the circle, and angle AOB = 110 degrees. C lies on the major arc AB. What is angle ACB?', ['55 degrees', '110 degrees', '70 degrees', '125 degrees'], 0, 'The angle at the centre on arc AB is 110 degrees, so the angle at C on the major arc is half of it: 55 degrees.', 'Find the angle at the centre on the same arc AB, then halve it for an angle at the circumference on the major arc.', 'The angle at the centre is twice the angle at the circumference.')],
      ],
      recap: ['Angles standing on the same chord on the same side are equal.', 'Opposite angles of a cyclic quadrilateral sum to 180 degrees.', 'The angle at the centre is twice the angle at the circumference on the same arc, and radii make isosceles triangles.'],
      final: numeric('Final check: In cyclic quadrilateral ABCD in order, angle DAB = 92 degrees and angle ABC = 74 degrees. Find angle ADC in degrees.', 88, { tolerance: 0.01, unit: 'degrees', why: 'Angle ABC and angle ADC are opposite angles of the cyclic quadrilateral, so angle ADC = 180 - 74 = 88 degrees. The 92 degree angle belongs to DAB and is not needed.', reteach: 'Opposite angles are ABC and ADC. They add to 180 degrees.', hint: 'Which angle is opposite angle ABC?' })
    }),

    lesson({
      id: 'imo-proof-direct', title: 'Direct proof and proof by contradiction', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-proof', unitTitle: 'Proof technique and problem solving', topicKey: 'direct proof contradiction contrapositive',
      keywords: ['direct proof', 'proof by contradiction', 'contrapositive', 'counterexample', 'olympiad proof', 'logic'],
      estimatedMin: 14,
      summary: 'Write clean direct proofs, use proof by contradiction and contrapositive, and disprove false statements with a counterexample.',
      glossary: [
        { term: 'direct proof', definition: 'Start from the assumptions and definitions and deduce the conclusion by valid logical steps.' },
        { term: 'proof by contradiction', definition: 'Assume the statement is false, derive a contradiction, and conclude the statement is true.' },
        { term: 'contrapositive', definition: 'The statement not Q implies not P is logically equivalent to P implies Q.' },
        { term: 'counterexample', definition: 'One example where the hypothesis holds and the conclusion fails disproves a universal statement.' },
        { term: 'parity', definition: 'Whether an integer is even or odd. Writing n = 2k or n = 2k + 1 turns parity into algebra.' },
        { term: 'irrational', definition: 'A real number that cannot be written as a fraction p/q of integers with q nonzero.' }
      ],
      steps: [
        ['Direct proof with definitions', 'A direct proof starts from the given assumptions, writes them using definitions, and reaches the conclusion by algebra or logic. For statements about integers, write even numbers as 2k and odd numbers as 2k + 1. Every step must follow from what is already known, not from the conclusion you want.', 'Claim: the sum of two odd integers is even. Let the integers be 2m + 1 and 2n + 1. Their sum is 2m + 2n + 2 = 2(m + n + 1), which is even. This proves the claim directly.', choice('Which conclusion follows directly from writing an odd integer as n = 2k + 1 and squaring it?', ['n^2 is odd', 'n^2 is even', 'n^2 is always prime', 'n^2 is negative'], 0, 'n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1, which has the form of an odd integer.', 'Expand the square and try to write it as 2 times an integer plus 1.', 'Square 2k + 1 and group the even terms.')],
        ['Proof by contradiction', 'To prove a statement by contradiction, assume its negation and show that this assumption forces two incompatible facts. The classic example proves that sqrt(2) is irrational: assume sqrt(2) = p/q in lowest terms, square to get p^2 = 2q^2, deduce p is even, write p = 2k, substitute to get q^2 = 2k^2, deduce q is even, and contradict that p/q was in lowest terms.', 'In the proof that sqrt(2) is irrational, p^2 = 2q^2 makes p even. Writing p = 2k gives 4k^2 = 2q^2, so q^2 = 2k^2 and q is even. Thus p and q share factor 2, contradicting lowest terms.', choice('In the standard contradiction proof that sqrt(2) is irrational, which contradiction is reached?', ['p and q are both even, contradicting that p/q is in lowest terms', 'p is odd and q is even', 'sqrt(2) is rational', 'p^2 is negative'], 0, 'Both p and q turn out even, so the fraction was not in lowest terms. That contradiction proves sqrt(2) cannot be rational.', 'Follow the parity of p and q after substituting p = 2k into p^2 = 2q^2.', 'Both p and q become divisible by 2.')],
        ['Contrapositive and counterexamples', 'The contrapositive of P implies Q is not Q implies not P, and the two statements are logically equivalent. Sometimes proving the contrapositive is much easier. To disprove a statement that claims something for all objects, one counterexample is enough. To prove it, examples are never enough: you need a general argument.', 'Claim: if n^2 is even then n is even. Its contrapositive is: if n is odd then n^2 is odd, which we proved directly. So the original claim is true. The claim that n^2 + n + 41 is prime for every positive integer n is false: n = 40 gives 1681 = 41^2.', numeric('Find the smallest positive integer n for which n^2 + n + 41 is not prime.', 40, { tolerance: 0.01, why: 'For n = 40, n^2 + n + 41 = 1600 + 40 + 41 = 1681 = 41^2, which is not prime. For 1 <= n <= 39 the value is prime, so 40 is the smallest.', reteach: 'Try values near 40. Notice that 41^2 = 1681 and check n = 40.', hint: 'Look for a value that makes the expression a perfect square.' })],
      ],
      recap: ['Write definitions as algebra for direct proofs.', 'Proof by contradiction assumes the negation and derives an impossibility.', 'The contrapositive is equivalent to the original statement; one counterexample disproves a universal claim.'],
      final: choice('Final check: If 3n + 2 is odd for an integer n, what can you conclude about n?', ['n is odd', 'n is even', 'n is prime', 'Nothing can be concluded'], 0, 'If 3n + 2 is odd then 3n is odd, so n must be odd. An even n would make 3n + 2 even.', 'Subtract 2 from an odd number to get an odd number, then divide by the odd number 3.', 'Test n even and n odd.')
    }),

    lesson({
      id: 'imo-proof-induction', title: 'Mathematical induction', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-proof', unitTitle: 'Proof technique and problem solving', topicKey: 'mathematical induction',
      keywords: ['induction', 'base case', 'inductive step', 'divisibility', 'sums', 'olympiad proof'],
      estimatedMin: 14,
      summary: 'Prove sum and divisibility statements by induction, including strong induction and recurrences.',
      glossary: [
        { term: 'base case', definition: 'The first value of n for which the statement is checked directly.' },
        { term: 'inductive hypothesis', definition: 'The assumption that the statement is true for n = k, used to prove it for n = k + 1.' },
        { term: 'inductive step', definition: 'The proof that P(k) implies P(k + 1) for every k in the range.' },
        { term: 'strong induction', definition: 'Assume the statement for all values up to k in order to prove it for k + 1.' },
        { term: 'divisibility', definition: 'a divides b when b = ac for some integer c.' },
        { term: 'recurrence', definition: 'A rule that defines each term from earlier terms.' }
      ],
      steps: [
        ['Base case and inductive step', 'Induction proves P(n) for all integers n >= n0 in two parts. First check the base case P(n0). Then assume P(k) for some k >= n0 and prove P(k + 1). The assumption P(k) is the inductive hypothesis. Never skip the base case, and always use the hypothesis somewhere in the step.', 'Claim: 1 + 3 + 5 + ... + (2n - 1) = n^2. Base n = 1: 1 = 1^2. Assume the sum of the first k odd numbers is k^2. Adding the next odd number 2k + 1 gives k^2 + 2k + 1 = (k + 1)^2. So the claim holds for all n >= 1.', numeric('What is the sum of the first 10 odd positive integers?', 100, { tolerance: 0.01, why: 'The sum of the first n odd numbers is n^2, so for n = 10 the sum is 100.', reteach: 'Use the formula proved by induction: the sum of the first n odd numbers is n squared.', hint: 'The sum is n^2.' })],
        ['Induction for divisibility', 'For a divisibility claim, write P(k) as an equation such as f(k) = m * d. In the inductive step, express f(k + 1) in terms of f(k) plus a multiple of d. Then both parts are divisible by d. This is often easier than expanding everything from scratch.', 'Claim: 3^(2n+1) + 2^(n+2) is divisible by 7 for all n >= 1. Base n = 1: 3^3 + 2^3 = 27 + 8 = 35 = 5 * 7. Assume f(k) is divisible by 7. Then f(k+1) = 9 * 3^(2k+1) + 2 * 2^(k+2) = 9 f(k) - 7 * 2^(k+2), which is divisible by 7.', choice('In an induction proof of a divisibility statement, what must the inductive step show?', ['P(k) implies P(k + 1)', 'P(k + 1) implies P(k)', 'P(1) only', 'P(n) for every n at once'], 0, 'Induction proves the chain by showing that assuming P(k) lets you prove P(k + 1).', 'Induction links one case to the next case.', 'Think about the domino effect.')],
        ['Strong induction and recurrences', 'Sometimes P(k + 1) needs more than P(k). In strong induction, assume P(j) for every j from the base up to k, then prove P(k + 1). This is useful for recurrences and factorisation arguments. The Fibonacci numbers F_1 = 1, F_2 = 1, F_{n+2} = F_{n+1} + F_n satisfy sum_{i=1}^n F_i = F_{n+2} - 1.', 'The first six Fibonacci numbers are 1, 1, 2, 3, 5, 8. Their sum is 20, and F_8 - 1 = 21 - 1 = 20, matching the identity.', numeric('Find the sum of the first 6 Fibonacci numbers F_1 to F_6, where F_1 = 1, F_2 = 1 and each next term is the sum of the previous two.', 20, { tolerance: 0.01, why: 'The first six terms are 1, 1, 2, 3, 5, 8. Their sum is 20.', reteach: 'List the terms carefully: 1, 1, 2, 3, 5, 8, then add them.', hint: 'The sixth term is 8.' })],
      ],
      recap: ['Induction needs a base case and a proof that P(k) implies P(k + 1).', 'For divisibility, write f(k + 1) in terms of f(k) plus a multiple of the divisor.', 'Strong induction assumes all earlier cases up to k.'],
      final: numeric('Final check: Find the sum 1 + 2 + 3 + ... + 100.', 5050, { tolerance: 0.01, why: 'The sum of the first n positive integers is n(n + 1)/2. For n = 100 this is 100 * 101 / 2 = 5050.', reteach: 'Pair the first and last terms: 1 + 100 = 101, and there are 50 pairs.', hint: 'Use n(n + 1)/2 with n = 100.' })
    }),

    lesson({
      id: 'imo-proof-extremal', title: 'Extremal principle in proofs', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-proof', unitTitle: 'Proof technique and problem solving', topicKey: 'extremal principle',
      keywords: ['extremal principle', 'minimal counterexample', 'maximum degree', 'Mantel', 'olympiad proof', 'bounding'],
      estimatedMin: 14,
      summary: 'Choose a largest or smallest object to force structure, prove statements by minimal counterexample and apply extremal arguments in graph theory.',
      glossary: [
        { term: 'extremal principle', definition: 'Pick an object in a finite set that is largest or smallest in some measure, then use its extreme property.' },
        { term: 'minimal counterexample', definition: 'Assume a statement fails and choose the smallest positive integer for which it fails, then derive a smaller failure.' },
        { term: 'maximum degree', definition: 'The largest number of edges meeting a single vertex in a graph.' },
        { term: 'triangle-free graph', definition: 'A graph containing no three vertices that are all joined to each other.' },
        { term: 'independent set', definition: 'A set of vertices with no edges between any two of them.' },
        { term: 'Mantel theorem', definition: 'A triangle-free graph on n vertices has at most floor(n^2/4) edges.' }
      ],
      steps: [
        ['Choose an extreme object', 'In a finite problem, an object with an extreme property always exists: the smallest counterexample, the vertex of largest degree, the point furthest to the right, the shortest path. Once chosen, the extreme property gives extra information that an arbitrary object does not have. This is the extremal principle.', 'Among finitely many points in the plane, choose a point P with the largest x-coordinate. Every other point lies on or to the left of the vertical line through P. This can force a boundary or convex-hull argument.', choice('To prove a statement about positive integers by minimal counterexample, what do you assume?', ['The statement is false for some positive integer, and choose the smallest such integer', 'The statement is true for every positive integer', 'There are no counterexamples', 'Choose the largest integer in the set'], 0, 'A minimal counterexample proof starts by assuming a counterexample exists and selecting the smallest one.', 'You want to derive a contradiction from the smallest failure.', 'Assume the statement fails somewhere.')],
        ['Minimal counterexample', 'Suppose a statement about positive integers is false. By well-ordering, there is a smallest positive integer n for which it fails. If you can use the failure at n to build a failure at a smaller positive integer, you contradict minimality. This is the engine behind infinite descent and many divisibility proofs.', 'Claim: every integer n >= 2 has a prime divisor. If not, let n be the smallest counterexample. If n were prime, n would divide itself, contradiction. So n = ab with 1 < a < n. By minimality a has a prime divisor p, and p divides n, contradiction. Hence every n >= 2 has a prime divisor.', numeric('Find the smallest odd composite positive integer greater than 1.', 9, { tolerance: 0.01, why: 'The odd numbers above 1 are 3, 5, 7, 9. The first three are prime and 9 = 3 * 3 is composite, so the smallest is 9.', reteach: 'Check odd numbers in order: 3, 5, 7 are prime; 9 is 3 times 3.', hint: 'Test 3, 5, 7, 9 in order.' })],
        ['Extremal graph theory: Mantel bound', 'Choose a vertex v of maximum degree d in a triangle-free graph on n vertices. Its neighbours form an independent set, because an edge between two neighbours would make a triangle. Every vertex outside v and its neighbours has degree at most d. Counting edges incident to v and edges from the remaining vertices gives at most d(n - d) edges, which is at most n^2/4.', 'For a triangle-free graph on 10 vertices, Mantel theorem gives at most floor(10^2/4) = 25 edges. This is achieved by the complete bipartite graph K_{5,5}.', numeric('What is the largest possible number of edges in a triangle-free graph on 8 vertices?', 16, { tolerance: 0.01, why: 'By Mantel theorem the maximum is floor(8^2/4) = 16, achieved by K_{4,4}.', reteach: 'Use floor(n^2/4) with n = 8.', hint: 'Split the vertices into two equal parts.' })],
      ],
      recap: ['Extreme objects exist in finite sets and carry extra structure.', 'A minimal counterexample lets you derive a smaller counterexample.', 'Mantel theorem bounds triangle-free graphs by floor(n^2/4) edges.'],
      final: numeric('Final check: What is the largest possible number of edges in a triangle-free graph on 6 vertices?', 9, { tolerance: 0.01, why: 'By Mantel theorem the maximum is floor(6^2/4) = 9, achieved by K_{3,3}.', reteach: 'Use floor(n^2/4) with n = 6.', hint: '6 squared is 36; divide by 4.' })
    }),

    lesson({
      id: 'imo-proof-infinite', title: 'Infinite descent', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-proof', unitTitle: 'Proof technique and problem solving', topicKey: 'infinite descent vieta jumping',
      keywords: ['infinite descent', 'vieta jumping', 'minimal solution', 'irrationality', 'olympiad proof', 'diophantine'],
      estimatedMin: 15,
      summary: 'Prove impossibility by descending to smaller positive integer solutions, including irrationality and Vieta jumping.',
      glossary: [
        { term: 'infinite descent', definition: 'Assume a positive integer solution exists, construct a strictly smaller positive integer solution, and repeat to get an impossible infinite decreasing sequence.' },
        { term: 'well-ordering', definition: 'Every nonempty set of positive integers has a smallest element.' },
        { term: 'Diophantine equation', definition: 'An equation whose solutions are required to be integers.' },
        { term: 'Vieta jumping', definition: 'Treat a quadratic in one variable, use the sum and product of roots to replace a root by a smaller positive integer root.' },
        { term: 'descent step', definition: 'The construction that turns a solution into a strictly smaller positive solution.' },
        { term: 'coprime', definition: 'Two integers with greatest common divisor 1.' }
      ],
      steps: [
        ['Why infinite descent works', 'Positive integers cannot decrease forever: any strictly decreasing sequence of positive integers must stop. So if assuming a solution lets you build a strictly smaller positive solution again and again, no solution can exist. This is proof by infinite descent, a close relative of minimal counterexample.', 'To prove sqrt(2) is irrational, suppose p^2 = 2q^2 with positive integers p, q chosen as small as possible. Then p is even, p = 2k, so 4k^2 = 2q^2 and q^2 = 2k^2. Thus q is even too, and (q/2, k) is a smaller positive solution, contradiction.', choice('Why does an infinite descent prove that no positive integer solution exists?', ['A strictly decreasing sequence of positive integers cannot continue forever', 'Because all solutions are negative', 'Because the equation has no real solutions', 'Because induction proves every case'], 0, 'Positive integers have a smallest possible value, so an endless strictly decreasing sequence is impossible.', 'Think about well-ordering: positive integers cannot keep getting smaller forever.', 'What happens to a positive integer that keeps decreasing?')],
        ['Descent in irrationality and geometry', 'The irrationality of sqrt(2) is an infinite descent on the numerator and denominator. In geometry, Fermat used descent on the area of an integer right triangle to prove that no right triangle with integer sides has area a perfect square. The pattern is always the same: from one solution build a smaller one of the same kind.', 'If p^2 = 2q^2, p must be even. Writing p = 2k gives q^2 = 2k^2, so q is even. Dividing both by 2 gives a smaller solution (q/2, k) to the same equation.', numeric('In the descent proof for p^2 = 2q^2, if p = 2k then q^2 = 2k^2. What is the smallest positive integer that can be divided by 2 repeatedly forever?', 1, { tolerance: 0.01, why: 'No positive integer can be divided by 2 repeatedly forever. The smallest positive integer is 1, and 1 is not divisible by 2, so the descent must stop.', reteach: 'A positive integer cannot keep halving and stay a positive integer. The smallest positive integer is 1.', hint: 'Think of the smallest positive integer.' })],
        ['Vieta jumping', 'Vieta jumping applies descent to a quadratic in one variable. For the equation x^2 + y^2 + 1 = 3xy, fix y and view it as a quadratic in x: x^2 - 3yx + (y^2 + 1) = 0. If x is one root, the other root is x\' = 3y - x. The product of the roots is y^2 + 1 > 0, and one can show that for a solution with x >= y > 1, x\' is a positive integer strictly smaller than y, giving descent.', 'For x^2 + y^2 + 1 = 3xy with y = 1, the quadratic in x is x^2 - 3x + 2 = 0, with roots 1 and 2. So (1, 1) and (2, 1) are solutions, and the other root from x = 2 is x\' = 1.', numeric('For x^2 + y^2 + 1 = 3xy with y = 1, the two roots for x are 1 and 2. If x = 2, what is the other root x\' = 3y - x?', 1, { tolerance: 0.01, why: 'x\' = 3(1) - 2 = 1.', reteach: 'Substitute y = 1 and x = 2 into x\' = 3y - x.', hint: '3 times 1 minus 2.' })],
      ],
      recap: ['Infinite descent builds a smaller positive solution from any solution, which is impossible.', 'Well-ordering is the reason descent gives a contradiction.', 'Vieta jumping uses the second root of a quadratic to descend.'],
      final: choice('Final check: In Vieta jumping for x^2 + y^2 + 1 = 3xy, if x >= y > 1 and the new root x\' = 3y - x satisfies 0 < x\' < y, what does this contradict?', ['The minimality of the chosen solution', 'That x is positive', 'That y is an integer', 'That the equation has a solution'], 0, 'Choosing a solution with minimal x + y and finding a smaller positive solution contradicts minimality.', 'Vieta jumping is a descent: a smaller positive solution cannot exist if you chose the smallest one.', 'Think about the smallest solution.')
    }),

    lesson({
      id: 'imo-proof-construct', title: 'Construction and find-all problems', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-proof', unitTitle: 'Proof technique and problem solving', topicKey: 'construction find all problems',
      keywords: ['find all', 'construction', 'existence', 'candidates', 'olympiad proof', 'diophantine'],
      estimatedMin: 14,
      summary: 'Solve find-all problems completely by proving necessary conditions, constructing every candidate and checking there are no others.',
      glossary: [
        { term: 'find-all problem', definition: 'A problem asking for every object satisfying a condition. A complete answer proves no other objects work.' },
        { term: 'necessary condition', definition: 'A property every solution must have, used to narrow the list of candidates.' },
        { term: 'construction', definition: 'An explicit example or recipe showing that a claimed object exists.' },
        { term: 'sufficient condition', definition: 'A condition that guarantees an object works.' },
        { term: 'modular obstruction', definition: 'A congruence that rules out a whole class of possible solutions.' },
        { term: 'candidate check', definition: 'Substituting each remaining candidate back into the original condition.' }
      ],
      steps: [
        ['Necessary conditions narrow the search', 'In a find-all problem, first derive conditions that every solution must satisfy. Modular arithmetic, parity, inequalities and factorisation are common tools. Then test the remaining candidates. A solution is complete only when it both rules out every other case and verifies every candidate it keeps.', 'Find all positive integers n such that n^2 + n + 1 is a power of 3. Modulo 3, n = 0 gives 1, n = 1 gives 0, n = 2 gives 1. So n = 3m + 1. Then n^2 + n + 1 = 3(3m^2 + 3m + 1). If this equals 3^k with k >= 2, the bracket must be divisible by 3, but it is 1 modulo 3. So k = 1 and n = 1.', numeric('Find the only positive integer n such that n^2 + n + 1 is a power of 3.', 1, { tolerance: 0.01, why: 'The modular argument shows n = 3m + 1 and then k = 1, giving n^2 + n + 1 = 3, so n = 1.', reteach: 'Check n = 1: 1 + 1 + 1 = 3. The proof shows no larger n can work.', hint: 'Test n = 1 first.' })],
        ['Constructing an example', 'Existence proofs need a construction: an explicit object, a formula, or a finite procedure that produces the object. In combinatorics, pigeonhole often proves existence without writing the object down. For example, among 2028 numbers 1, 11, 111, ..., two have the same remainder modulo 2027; their difference is a positive multiple of 2027 made only of digits 1 and 0.', 'The repunit with n ones is divisible by 3 exactly when n is a multiple of 3, because the sum of its digits is n. The smallest positive repunit divisible by 3 is 111, which has 3 digits.', numeric('How many digits does the smallest positive repunit (a number made only of digit 1) divisible by 3 have?', 3, { tolerance: 0.01, why: 'A number is divisible by 3 when its digit sum is divisible by 3. A repunit with n ones has digit sum n, so the smallest n > 0 divisible by 3 is 3.', reteach: 'Use the divisibility test for 3 on a number made of n ones.', hint: 'The digit sum is the number of ones.' })],
        ['Factorisation and checking all candidates', 'For equations such as x^2 - y^2 = k, factor as (x - y)(x + y) = k. The two factors must have the same parity because their sum is 2x and their difference is 2y. List factor pairs, solve for x and y, and check each pair in the original equation.', 'Solve x^2 - y^2 = 12 over integers. Factor pairs of 12 with the same parity are (2, 6), (6, 2), (-2, -6), (-6, -2). They give (x, y) = (4, 2), (4, -2), (-4, -2), (-4, 2): four solutions.', numeric('How many integer solutions (x, y) does x^2 - y^2 = 12 have?', 4, { tolerance: 0.01, why: 'Factor pairs of 12 with equal parity are (2, 6), (6, 2), (-2, -6), (-6, -2), giving four ordered pairs (x, y).', reteach: 'List factor pairs of 12 and keep only pairs where both factors are even.', hint: 'Both factors must be even.' })],
      ],
      recap: ['Find-all solutions need both an exclusion proof and a check of every candidate.', 'Constructions prove existence; pigeonhole can prove existence without listing the object.', 'Factorisation and parity often turn Diophantine equations into a finite list.'],
      final: choice('Final check: What must a complete solution to a find-all problem include?', ['A proof that there are no other solutions and a check that every candidate works', 'Only one example', 'Only a proof of impossibility', 'A guess from small cases'], 0, 'A find-all answer is complete only when it lists every solution and proves nothing else can work.', 'Think about both directions: every listed object works, and no other object works.', 'You need both exclusion and verification.')
    }),

    lesson({
      id: 'imo-proof-mixed', title: 'Mixed olympiad problem strategy', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-proof', unitTitle: 'Proof technique and problem solving', topicKey: 'mixed olympiad strategy',
      keywords: ['problem solving', 'strategy', 'small cases', 'invariants', 'colouring', 'olympiad proof'],
      estimatedMin: 15,
      summary: 'Combine small cases, invariants, modular arithmetic and algebra to attack unfamiliar olympiad problems.',
      glossary: [
        { term: 'small cases', definition: 'Testing n = 1, 2, 3 to see a pattern or guess the answer before proving it.' },
        { term: 'invariant', definition: 'A quantity that does not change under any allowed move or operation.' },
        { term: 'monovariant', definition: 'A quantity that always changes in one direction, used to show a process must stop.' },
        { term: 'colouring argument', definition: 'Colour squares or objects so each move covers fixed colour counts, giving an invariant.' },
        { term: 'order argument', definition: 'Use the multiplicative order of an integer modulo a prime to constrain divisibility.' },
        { term: 'extremal bound', definition: 'A maximum or minimum value that a quantity cannot pass.' }
      ],
      steps: [
        ['Start with small cases and a conjecture', 'When a problem looks unfamiliar, test small values by hand. Look for a pattern, but do not trust it until you prove it. Small cases also show which tools might work: parity, modular arithmetic, induction or a construction. Write down what you are trying to prove in one clear sentence.', 'Problem: find all positive integers n such that n divides 2^n - 1. Testing n = 1 works. For n > 1, if a prime p divides n then 2^n = 1 mod p. The order of 2 mod p divides n and p - 1, so it divides gcd(n, p - 1) = 1, forcing 2 = 1 mod p, impossible. Hence n = 1 only.', choice('What is a good first step when a problem asks for all positive integers n with a property?', ['Test small cases and look for a pattern', 'Assume the answer is 1', 'Use a calculator only', 'Skip straight to the final answer'], 0, 'Small cases build intuition and suggest the answer and the proof method.', 'Try n = 1, 2, 3 and see what happens.', 'Start small.')],
        ['Invariants and colouring', 'An invariant is a quantity that stays the same after every allowed move. If the starting position has one value and a target position has a different value, the target is impossible. A classic example is removing two opposite corners from an 8 by 8 chessboard: the removed corners have the same colour, so the remaining board has unequal numbers of black and white squares, while every domino covers one of each.', 'An 8 by 8 board has 32 black and 32 white squares. Removing two opposite corners removes two squares of the same colour, leaving 30 of one colour and 32 of the other, a difference of 2. No domino tiling is possible.', numeric('An 8 by 8 chessboard has 32 black and 32 white squares. Two opposite corners, which have the same colour, are removed. What is the difference between the numbers of the two colours left?', 2, { tolerance: 0.01, why: 'Removing two squares of one colour leaves 30 of that colour and 32 of the other, so the difference is 2.', reteach: 'Subtract 2 from 32 for one colour and compare with 32 for the other.', hint: 'One colour loses two squares.' })],
        ['Mixed algebra and counting', 'Many olympiad problems combine two tools. For example, an equation may reduce to a quadratic after a substitution, and then a counting or parity argument finishes it. Keep track of the domain: real, integer, positive integer or rational. Check every solution in the original equation because squaring or multiplying can introduce false roots.', 'Solve x^2 + 1/x^2 = 3 for real x. Let t = x^2 > 0. Then t + 1/t = 3, so t^2 - 3t + 1 = 0 and t = (3 +/- sqrt(5))/2. Both roots are positive, and each gives two real x values, so there are four real solutions.', numeric('How many real solutions does x^2 + 1/x^2 = 3 have?', 4, { tolerance: 0.01, why: 'Setting t = x^2 gives t^2 - 3t + 1 = 0 with two positive roots. Each positive t gives two real x values, so four solutions in total.', reteach: 'Count the positive roots for t first, then remember each positive t gives two x values.', hint: 'Each positive t gives x = +/- sqrt(t).' })],
      ],
      recap: ['Test small cases to conjecture, then prove the general statement.', 'Invariants rule out impossible targets; colouring is a common source of invariants.', 'Check the domain and verify every candidate in the original equation.'],
      final: choice('Final check: You verify a divisibility claim for n = 1, 2 and 3. What is the best next step?', ['Try a proof by induction using the pattern from the base cases', 'Conclude it is true for all n', 'Stop because three cases are enough', 'Only search for a counterexample'], 0, 'Examples suggest a pattern but do not prove it. Induction can turn the pattern into a proof for all n.', 'Three checks are evidence, not proof. Use induction to cover every n.', 'Think about the domino effect.')
    }),

    lesson({
      id: 'imo-geo-triangles', title: 'Similar triangles and power of a point', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-geometry', unitTitle: 'Geometry', topicKey: 'similar triangles power of a point',
      keywords: ['similar triangles', 'power of a point', 'tangent-secant', 'angle bisector', 'olympiad geometry', 'ratios'],
      estimatedMin: 14,
      summary: 'Prove and use similar triangles, the power of a point theorem, the angle bisector theorem and altitude ratios in circle problems.',
      glossary: [
        { term: 'similar triangles', definition: 'Triangles with equal angles. Corresponding sides are in the same ratio.' },
        { term: 'AA criterion', definition: 'If two angles of one triangle equal two angles of another, the triangles are similar.' },
        { term: 'power of a point', definition: 'For two chords through a point P, PA times PB = PC times PD, with signed lengths for a point inside the circle.' },
        { term: 'tangent-secant theorem', definition: 'If PT is a tangent and PAB is a secant from P, then PT squared = PA times PB.' },
        { term: 'angle bisector theorem', definition: 'In triangle ABC, if AD bisects angle A and meets BC at D, then BD/DC = AB/AC.' },
        { term: 'geometric mean', definition: 'The positive number x with x squared = ab. The altitude to the hypotenuse of a right triangle is the geometric mean of the two hypotenuse segments.' }
      ],
      steps: [
        ['Similar triangles from parallel lines', 'When a line is parallel to one side of a triangle, it cuts the other two sides in the same ratio and creates a smaller triangle similar to the original. Write the correspondence carefully: the vertex shared by both triangles maps to itself, and equal angles map to equal angles. Then form a proportion for the sides.', 'In triangle ABC, D lies on AB and E lies on AC with DE parallel to BC. AD = 2, DB = 3 and DE = 4. Then AB = 5 and triangle ADE is similar to ABC with scale factor 5/2. Hence BC = 4 * 5/2 = 10.', numeric('In triangle ABC, D lies on AB and E lies on AC with DE parallel to BC. AD = 3, DB = 2 and DE = 6. Find BC.', 10, { tolerance: 0.01, why: 'AB = AD + DB = 5. The scale factor from ADE to ABC is AB/AD = 5/3, so BC = 6 * 5/3 = 10.', reteach: 'First add AD and DB to get AB. Then multiply DE by AB/AD.', hint: 'Find AB first, then the scale factor.' })],
        ['Power of a point and tangent-secant', 'Two chords crossing at P inside a circle satisfy PA * PB = PC * PD. From a point P outside a circle, a secant through A and B and a tangent touching at T satisfy PT^2 = PA * PB. These follow from similar triangles made by equal angles in the same segment and the tangent-chord angle.', 'A tangent PT has length 6 from external point P. A secant PAB meets the circle at A then B, with PA = 4. Then PT^2 = PA * PB gives 36 = 4 * PB, so PB = 9.', numeric('From an external point P, a tangent PT has length 8. A secant PAB has PA = 4, where A is nearer to P than B. Find PB.', 16, { tolerance: 0.01, why: 'By the tangent-secant theorem, PT^2 = PA * PB, so 64 = 4 * PB and PB = 16.', reteach: 'Square the tangent length and divide by the nearer secant segment PA.', hint: 'Use PT^2 = PA * PB.' })],
        ['Angle bisector theorem and right-triangle altitudes', 'In triangle ABC, the internal angle bisector from A meets BC at D and divides BC in the ratio AB : AC. In a right triangle with altitude CH to hypotenuse AB, the two smaller triangles are similar to the whole triangle. This gives AC^2 = AH * AB and BC^2 = BH * AB, plus CH^2 = AH * HB.', 'In triangle ABC, AB = 8, AC = 6. The bisector from A meets BC at D. Then BD/DC = 8/6 = 4/3, so if BC = 14, BD = 8 and DC = 6.', numeric('Right triangle ABC has right angle at C, AC = 6 and BC = 8. The altitude from C meets AB at H. Find AH.', 3.6, { tolerance: 0.01, why: 'AB = 10 by Pythagoras. Similar triangles give AC^2 = AH * AB, so 36 = AH * 10 and AH = 3.6.', reteach: 'Find AB with Pythagoras, then use AC squared = AH times AB.', hint: 'First find the hypotenuse AB.' })],
      ],
      recap: ['Parallel lines create similar triangles and equal side ratios.', 'Power of a point gives PA * PB = PC * PD and PT^2 = PA * PB.', 'An angle bisector splits the opposite side in the ratio of the adjacent sides.'],
      final: numeric('Final check: In a right triangle ABC with right angle at C, AC = 9 and BC = 12. The altitude from C meets AB at H. Find CH.', 7.2, { tolerance: 0.02, why: 'AB = 15 by Pythagoras. Area gives CH * AB = AC * BC, so CH = (9 * 12)/15 = 7.2.', reteach: 'Find the hypotenuse AB = 15, then use CH times AB = AC times BC from two area formulas.', hint: 'Equate two expressions for the area of the triangle.' })
    }),

    lesson({
      id: 'imo-geo-circles', title: 'Circle theorems and tangent-chord', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-geometry', unitTitle: 'Geometry', topicKey: 'circle theorems tangent chord',
      keywords: ['circle theorems', 'tangent', 'alternate segment', 'semicircle', 'tangent lengths', 'olympiad geometry'],
      estimatedMin: 14,
      summary: 'Apply tangent-radius, alternate segment, semicircle and equal tangent length theorems in multi-step angle and length problems.',
      glossary: [
        { term: 'tangent', definition: 'A line touching a circle at exactly one point. It is perpendicular to the radius at the point of contact.' },
        { term: 'alternate segment theorem', definition: 'The angle between a tangent and a chord equals the angle in the alternate segment subtended by that chord.' },
        { term: 'angle in a semicircle', definition: 'An angle subtended by a diameter at a point on the circle is 90 degrees.' },
        { term: 'tangent lengths', definition: 'Two tangents drawn from the same external point to a circle have equal length.' },
        { term: 'chord', definition: 'A line segment joining two points on a circle.' },
        { term: 'opposite angles', definition: 'For a cyclic quadrilateral, opposite angles add to 180 degrees.' }
      ],
      steps: [
        ['The alternate segment theorem', 'Draw tangent PT at point A of a circle and chord AB. The angle between the tangent and chord AB equals any angle in the alternate segment standing on AB, that is, angle ACB where C is on the arc opposite the tangent angle. To use it, identify the chord at the point of contact, then find the angle at the circumference on the other side of the chord.', 'Tangent TA touches a circle at A. Chord AB makes angle TAB = 48 degrees with the tangent. Point C lies on the circle on the opposite arc from the tangent angle. Then angle ACB in the alternate segment equals 48 degrees.', numeric('Tangent TAX touches a circle at A. Chord AB makes angle TAB = 37 degrees with the tangent. C lies on the circle on the alternate arc from T. Find angle ACB in degrees.', 37, { tolerance: 0.01, unit: 'degrees', why: 'By the alternate segment theorem, angle ACB equals the angle between tangent TAB and chord AB, so 37 degrees.', reteach: 'The tangent-chord angle equals the angle in the opposite segment standing on the same chord AB.', hint: 'Look at chord AB and the opposite arc.' })],
        ['Semicircles and tangents to a radius', 'A radius drawn to a tangent point is perpendicular to the tangent. An angle subtended by a diameter at any point on the circle is 90 degrees because the angle at the centre is 180 degrees. Joining these with isosceles triangles made by radii lets you find the remaining angles in a triangle or cyclic quadrilateral.', 'PQ is a diameter of a circle and R lies on the circle. Angle PQR = 32 degrees. Then angle QRP = 90 degrees, so angle QPR = 180 - 90 - 32 = 58 degrees.', numeric('PQ is a diameter of a circle and R lies on the circle. Angle QPR = 26 degrees. Find angle PQR in degrees.', 64, { tolerance: 0.01, unit: 'degrees', why: 'Angle PRQ is 90 degrees by the semicircle theorem, so angle PQR = 180 - 90 - 26 = 64 degrees.', reteach: 'The angle at R opposite the diameter is 90 degrees. Use the angles of triangle PQR.', hint: 'Angle PRQ is 90 degrees.' })],
        ['Equal tangent lengths and a right angle', 'Tangents PA and PB from the same external point P are equal in length. Together with the radii OA and OB, which are perpendicular to the tangents, this gives two congruent right triangles OAP and OBP and a kite PAOB. Use Pythagoras in triangle OAP to find a missing tangent length or radius.', 'From external point P, the tangent length to a circle is 7 and OP = 25. Triangle OAP is right-angled at A with OA = r, so r^2 + 7^2 = 25^2, giving r^2 = 576 and r = 24.', numeric('From external point P, a tangent touches a circle of radius 5 at A. OP = 13. Find the tangent length PA.', 12, { tolerance: 0.01, why: 'Triangle OAP is right-angled at A, so PA^2 = OP^2 - OA^2 = 169 - 25 = 144, hence PA = 12.', reteach: 'The radius to the tangent is perpendicular. Use Pythagoras with hypotenuse OP.', hint: 'Use a right triangle with legs r and PA and hypotenuse OP.' })],
      ],
      recap: ['A tangent is perpendicular to the radius at the point of contact.', 'The tangent-chord angle equals the angle in the alternate segment.', 'Angles in a semicircle are 90 degrees and tangents from one external point are equal.'],
      final: numeric('Final check: PA and PB are tangents from P to a circle with centre O. Angle APB = 56 degrees. Find angle AOB in degrees.', 124, { tolerance: 0.01, unit: 'degrees', why: 'OA is perpendicular to PA and OB is perpendicular to PB, so angles OAP and OBP are each 90 degrees. In quadrilateral PAOB, angle AOB = 360 - 90 - 90 - 56 = 124 degrees.', reteach: 'Mark the two right angles where radii meet the tangents, then use the angle sum of quadrilateral PAOB.', hint: 'The quadrilateral has two right angles and angle P of 56 degrees.' })
    }),

    lesson({
      id: 'imo-geo-trig', title: 'Trigonometry, sine and cosine rules', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-geometry', unitTitle: 'Geometry', topicKey: 'sine rule cosine rule area trig',
      keywords: ['sine rule', 'cosine rule', 'area formula', 'circumradius', 'trigonometry', 'olympiad geometry'],
      estimatedMin: 14,
      summary: 'Use the sine rule, cosine rule, area formula and circumradius formula accurately in olympiad triangle problems.',
      glossary: [
        { term: 'sine rule', definition: 'In triangle ABC, a/sin A = b/sin B = c/sin C = 2R, where R is the circumradius.' },
        { term: 'cosine rule', definition: 'a squared = b squared + c squared - 2bc cos A, where A is the angle between sides b and c.' },
        { term: 'circumradius', definition: 'The radius R of the circle through all three vertices of a triangle.' },
        { term: 'included angle', definition: 'The angle between two named sides of a triangle.' },
        { term: 'area formula', definition: 'Area = (1/2) ab sin C for sides a and b with included angle C.' },
        { term: 'exact values', definition: 'sin 30 = 1/2, sin 60 = sqrt(3)/2, cos 60 = 1/2, cos 45 = sqrt(2)/2.' }
      ],
      steps: [
        ['The sine rule', 'Label a triangle ABC with side a opposite angle A, side b opposite B and side c opposite C. The sine rule states a/sin A = b/sin B = c/sin C = 2R, where R is the circumradius. Use it when you know a side and its opposite angle plus one more angle or side. Always keep exact surds until the final numeric answer.', 'In triangle ABC, A = 30 degrees, B = 45 degrees and a = 5 cm. Then b/sin 45 = 5/sin 30, so b = 5 * sin 45/sin 30 = 5 * (sqrt(2)/2)/(1/2) = 5 sqrt(2), about 7.071 cm.', numeric('In triangle ABC, angle A = 30 degrees, angle B = 60 degrees and side a = 4 cm. Find side b in cm, correct to 3 decimal places.', 6.928, { tolerance: 0.01, unit: 'cm', why: 'By the sine rule b/sin B = a/sin A, so b = 4 * sin 60/sin 30 = 4 * (sqrt(3)/2)/(1/2) = 4 sqrt(3) = 6.928 cm.', reteach: 'Pair side b with angle B and side a with angle A. Then b = 4 * sin 60 / sin 30.', hint: 'Use b/sin 60 = 4/sin 30.' })],
        ['The cosine rule', 'The cosine rule handles two sides and their included angle, or all three sides. Write a^2 = b^2 + c^2 - 2bc cos A, where A is the angle opposite a and between sides b and c. If the question asks for a squared, do not take a square root early: keeping the exact square avoids rounding error.', 'In triangle ABC, b = 5, c = 7 and A = 60 degrees. Then a^2 = 25 + 49 - 2 * 5 * 7 * cos 60 = 74 - 35 = 39, so a = sqrt(39) about 6.245.', numeric('In triangle ABC, b = 4 cm, c = 6 cm and the included angle A = 60 degrees. Find the value of a^2 in cm^2.', 28, { tolerance: 0.01, unit: 'cm^2', why: 'By the cosine rule, a^2 = 4^2 + 6^2 - 2 * 4 * 6 * cos 60 = 16 + 36 - 24 = 28.', reteach: 'Substitute into a squared = b squared + c squared minus 2bc cos A, with cos 60 = 1/2.', hint: 'cos 60 degrees = 1/2.' })],
        ['Area and the circumradius', 'The area of a triangle is (1/2) ab sin C, using two sides and the angle between them. Combining this with the sine rule gives R = abc/(4K), where K is the area and R is the circumradius. In olympiad problems these formulas often save a long construction.', 'A triangle has sides 5 and 7 with included angle 60 degrees. Its area is (1/2) * 5 * 7 * sin 60 = 35 sqrt(3)/4, about 15.155 square units.', numeric('A triangle has two sides of length 6 cm and 8 cm with an included angle of 30 degrees. Find its area in cm^2.', 12, { tolerance: 0.01, unit: 'cm^2', why: 'Area = (1/2) * 6 * 8 * sin 30 = 24 * (1/2) = 12 cm^2.', reteach: 'Use one half times the two sides times the sine of the included angle. sin 30 = 1/2.', hint: 'sin 30 degrees = 1/2.' })],
      ],
      recap: ['Sine rule: sides over the sine of the opposite angle are equal and equal 2R.', 'Cosine rule: a^2 = b^2 + c^2 - 2bc cos A.', 'Area = (1/2) ab sin C and R = abc/(4K).'],
      final: numeric('Final check: A triangle has sides 7, 8 and 9. Find the cosine of the angle opposite the side of length 9, correct to 3 decimal places.', 0.286, { tolerance: 0.002, why: 'Using the cosine rule with the side 9 opposite angle C: cos C = (7^2 + 8^2 - 9^2)/(2 * 7 * 8) = (49 + 64 - 81)/112 = 32/112 = 2/7, about 0.286.', reteach: 'Put the side 9 alone on the left: 9^2 = 7^2 + 8^2 - 2 * 7 * 8 * cos C, then solve for cos C.', hint: 'Rearrange the cosine rule to make cos C the subject.' })
    }),

    lesson({
      id: 'imo-geo-coords', title: 'Coordinate geometry and vectors', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-geometry', unitTitle: 'Geometry', topicKey: 'coordinate geometry vectors',
      keywords: ['coordinate geometry', 'vectors', 'dot product', 'midpoint', 'circle equation', 'olympiad geometry', 'area determinant'],
      estimatedMin: 14,
      summary: 'Solve olympiad geometry with coordinates and vectors: distances, circle equations, dot products, perpendicular lines and triangle areas.',
      glossary: [
        { term: 'distance formula', definition: 'The distance between (x1, y1) and (x2, y2) is the square root of (x2 - x1)^2 + (y2 - y1)^2.' },
        { term: 'midpoint', definition: 'The midpoint of two points has coordinates equal to the averages of their x and y coordinates.' },
        { term: 'circle equation', definition: 'x^2 + y^2 + Dx + Ey + F = 0 has centre (-D/2, -E/2) and radius squared D^2/4 + E^2/4 - F.' },
        { term: 'dot product', definition: 'For vectors (a, b) and (c, d), the dot product is ac + bd. It is zero for perpendicular vectors.' },
        { term: 'position vector', definition: 'The vector from the origin to a point, written with the point coordinates.' },
        { term: 'shoelace formula', definition: 'The area of a triangle with one vertex at the origin and other vertices (a, b), (c, d) is |ad - bc|/2.' }
      ],
      steps: [
        ['Distance and midpoint', 'For points A(x1, y1) and B(x2, y2), the midpoint is ((x1+x2)/2, (y1+y2)/2) and AB is the square root of (x2-x1)^2 + (y2-y1)^2. In olympiad problems, translating one vertex to the origin often turns a messy distance into a simple length.', 'The distance between (1, 2) and (7, 10) is the square root of 6^2 + 8^2 = 10. Their midpoint is (4, 6).', numeric('Find the distance between the points (2, -1) and (10, 5).', 10, { tolerance: 0.01, why: 'The differences are 8 and 6, so the distance is the square root of 64 + 36 = 100, which is 10.', reteach: 'Subtract the coordinates, square each difference, add, then take the square root.', hint: 'The differences are 8 and 6.' })],
        ['Circles from a general equation', 'Complete the square on x^2 + y^2 + Dx + Ey + F = 0. Group the x terms and y terms: (x + D/2)^2 + (y + E/2)^2 = D^2/4 + E^2/4 - F. The centre is (-D/2, -E/2) and the right side is the radius squared. If the right side is positive the equation is a real circle.', 'For x^2 + y^2 - 6x + 4y - 12 = 0, completing the square gives (x - 3)^2 + (y + 2)^2 = 25, so the centre is (3, -2) and the radius is 5.', numeric('Find the radius of the circle x^2 + y^2 - 8x + 6y = 0.', 5, { tolerance: 0.01, why: 'Complete the square: (x - 4)^2 + (y + 3)^2 = 16 + 9 = 25, so the radius is 5.', reteach: 'Take half of -8 and half of 6 to complete the square, then add their squares.', hint: 'Centre is (4, -3).' })],
        ['Vectors, dot products and area', 'For vectors u = (a, b) and v = (c, d), the dot product u . v = ac + bd. Vectors are perpendicular exactly when their dot product is zero, and parallel when one is a scalar multiple of the other. The area of triangle OAB with O at the origin, A = (a, b) and B = (c, d) is |ad - bc|/2.', 'Vectors u = (k, 2) and v = (3, -4) are perpendicular when u . v = 3k - 8 = 0, so k = 8/3.', numeric('Vectors u = (k, 2) and v = (3, -4) are perpendicular. Find k.', 2.6667, { tolerance: 0.01, why: 'Perpendicular vectors have dot product zero: 3k + 2 * (-4) = 0, so k = 8/3.', reteach: 'Set the dot product k*3 + 2*(-4) equal to zero and solve.', hint: '3k - 8 = 0.' })],
      ],
      recap: ['Distance uses the Pythagorean theorem and midpoint averages coordinates.', 'Circle centre is (-D/2, -E/2) and radius squared is D^2/4 + E^2/4 - F.', 'Perpendicular vectors have dot product zero; triangle area from the origin is |ad - bc|/2.'],
      final: numeric('Final check: Find the area of the triangle with vertices O(0, 0), A(4, 0) and B(1, 3).', 6, { tolerance: 0.01, why: 'Take OA as the base of length 4. The height of B above the x-axis is 3, so the area is (1/2) * 4 * 3 = 6.', reteach: 'Use base OA on the x-axis and the perpendicular height equal to the y-coordinate of B.', hint: 'Base is 4 and height is 3.' })
    }),

    lesson({
      id: 'imo-geo-complex', title: 'Complex numbers in geometry', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-geometry', unitTitle: 'Geometry', topicKey: 'complex numbers geometry',
      keywords: ['complex numbers', 'geometry', 'rotation', 'modulus', 'conjugate', 'olympiad geometry', 'unit circle'],
      estimatedMin: 15,
      summary: 'Use complex numbers as vectors and rotations to handle perpendicularity, midpoints, equilateral triangles and circle conditions in olympiad geometry.',
      glossary: [
        { term: 'imaginary unit', definition: 'The number i with i squared = -1. Multiplication by i rotates a vector in the plane by 90 degrees anticlockwise.' },
        { term: 'modulus', definition: 'For z = a + bi, |z| = sqrt(a^2 + b^2), the distance from the origin.' },
        { term: 'argument', definition: 'The angle a complex number makes with the positive real axis.' },
        { term: 'complex conjugate', definition: 'For z = a + bi, the conjugate is a - bi and z times its conjugate equals |z|^2.' },
        { term: 'rotation formula', definition: 'Multiplying by cos theta + i sin theta rotates a vector by theta about the origin.' },
        { term: 'perpendicular bisector', definition: 'The set of points z with |z - a| = |z - b| is the perpendicular bisector of segment ab.' }
      ],
      steps: [
        ['Complex arithmetic as plane vectors', 'Represent the point (a, b) by the complex number a + bi. Addition adds vectors. Multiplication by i rotates a vector by 90 degrees anticlockwise because i(a + bi) = -b + ai. Multiplying two complex numbers follows the usual distributive law with i^2 = -1.', 'Compute (2 + 3i)(1 - 2i) = 2 - 4i + 3i - 6i^2 = 2 - i + 6 = 8 - i, so the real part is 8.', numeric('Find the real part of (3 + 2i)(2 - i).', 8, { tolerance: 0.01, why: 'Expand: 6 - 3i + 4i - 2i^2 = 6 + i + 2 = 8 + i. The real part is 8.', reteach: 'Expand all four products and replace i^2 by -1.', hint: 'i^2 = -1.' })],
        ['Modulus, conjugate and circle conditions', 'The modulus |a + bi| is sqrt(a^2 + b^2), the length of the vector. The conjugate of z = a + bi is z-bar = a - bi, and z * z-bar = |z|^2. The equation |z - c| = r describes a circle centred at c of radius r. The equation |z - a| = |z - b| describes the perpendicular bisector of the segment from a to b.', 'For z = 3 + 4i, |z| = 5 and z * z-bar = 25. The equation |z - (1 + 2i)| = 3 is a circle of radius 3 centred at (1, 2).', numeric('Find the modulus of 5 + 12i.', 13, { tolerance: 0.01, why: 'The modulus is the square root of 5^2 + 12^2 = 25 + 144 = 169, which is 13.', reteach: 'Square the real and imaginary parts, add them, then take the square root.', hint: 'Use a 5-12-13 right triangle.' })],
        ['Rotations and geometry', 'Multiplication by a unit complex number rotates without changing length. For example, multiplying by -1 gives a half-turn about the origin, and multiplying by i gives a quarter-turn. To build an equilateral triangle on segment AB, rotate the vector B - A by 60 degrees, whose complex multiplier is 1/2 + i sqrt(3)/2, or by -60 degrees for the other side.', 'On the segment from 0 to 1, rotating 1 by 60 degrees anticlockwise gives 1/2 + i sqrt(3)/2, the third vertex of an equilateral triangle with side length 1. Its imaginary part is sqrt(3)/2 about 0.866.', numeric('A and B are the points 0 and 1 in the complex plane. C is the third vertex of an equilateral triangle ABC lying above the real axis. Find the imaginary part of C correct to 3 decimal places.', 0.866, { tolerance: 0.01, why: 'The third vertex is 1/2 + i sqrt(3)/2, so the imaginary part is sqrt(3)/2 = 0.866 to 3 decimal places.', reteach: 'Rotate the vector from 0 to 1 by 60 degrees: multiply by cos 60 + i sin 60 = 1/2 + i sqrt(3)/2.', hint: 'sin 60 degrees = sqrt(3)/2.' })],
      ],
      recap: ['Complex numbers represent plane vectors; multiplication by i is a 90 degree rotation.', '|z| is distance from the origin and |z - c| = r is a circle.', 'Rotating by a unit complex number gives an isometry useful for equilateral and similar-triangle configurations.'],
      final: numeric('Final check: For z = 2 + i, find the value of |z - 1|^2.', 2, { tolerance: 0.01, why: 'z - 1 = 1 + i, so |z - 1|^2 = 1^2 + 1^2 = 2.', reteach: 'Subtract 1 from the real part to get 1 + i, then square the real and imaginary parts and add.', hint: 'z - 1 = 1 + i.' })
    })
    ,
    lesson({
      id: 'imo-adv-genfunc', title: 'Generating functions', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-advanced', unitTitle: 'Advanced toolkit', topicKey: 'generating functions',
      keywords: ['generating functions', 'coefficient', 'formal power series', 'combinatorics', 'recurrence', 'olympiad maths'],
      estimatedMin: 15,
      summary: 'Encode sequences as formal power series and extract coefficients to count combinations and solve recurrences.',
      glossary: [
        { term: 'generating function', definition: 'A formal power series A(x) = sum a_n x^n whose coefficients encode a sequence a_n.' },
        { term: 'coefficient', definition: 'The number multiplying a power of x in a polynomial or power series.' },
        { term: 'geometric series', definition: '1/(1 - x) = 1 + x + x^2 + ... as a formal power series.' },
        { term: 'binomial theorem', definition: '(1 + x)^n = sum C(n, k) x^k for a nonnegative integer n.' },
        { term: 'formal power series', definition: 'An infinite sum of powers of x where algebra is done coefficient by coefficient without needing convergence.' },
        { term: 'convolution', definition: 'Multiplying series adds indices: the coefficient of x^n in A(x)B(x) is sum a_k b_{n-k}.' }
      ],
      steps: [
        ['Encoding a sequence', 'A generating function turns a sequence a_0, a_1, a_2, ... into a formal power series A(x) = a_0 + a_1 x + a_2 x^2 + ... . The coefficient of x^n records the nth term. For example, 1/(1 - x) = 1 + x + x^2 + ... has every coefficient equal to 1. Multiplying by x shifts a sequence one place to the right.', 'The series 1/(1 - x)^2 = 1 + 2x + 3x^2 + 4x^3 + ... has coefficient n + 1 at x^n. So the coefficient of x^3 is 4.', numeric('What is the coefficient of x^3 in 1/(1 - x)^2?', 4, { tolerance: 0.01, why: 'The expansion is 1 + 2x + 3x^2 + 4x^3 + ..., so the coefficient of x^3 is 4.', reteach: 'Use 1/(1 - x)^2 = sum (n + 1) x^n and put n = 3.', hint: 'The coefficient of x^n is n + 1.' })],
        ['Products and counting choices', 'Multiplying generating functions combines independent choices. The coefficient of x^n in (1 + x)^m counts subsets of size n from m objects, because each factor chooses either 1 or x. More generally, if one factor counts choices of one kind and another factor counts choices of another kind, the product counts pairs of choices with the required total.', 'In (1 + x)^5, the coefficient of x^2 is C(5, 2) = 10, the number of ways to choose 2 objects from 5.', numeric('What is the coefficient of x^3 in (1 + x)^6?', 20, { tolerance: 0.01, why: 'By the binomial theorem the coefficient is C(6, 3) = 6!/(3!3!) = 20.', reteach: 'Use C(6, 3) = (6 * 5 * 4)/(3 * 2 * 1).', hint: 'Choose 3 of the 6 factors to contribute x.' })],
        ['Generating functions for recurrences', 'A linear recurrence can be solved by writing its generating function. For Fibonacci F_0 = 0, F_1 = 1 and F_n = F_{n-1} + F_{n-2}, the generating function is F(x) = x/(1 - x - x^2). Expanding the denominator as a geometric series and collecting coefficients recovers the Fibonacci numbers.', 'The series x/(1 - x - x^2) = x + x^2 + 2x^3 + 3x^4 + 5x^5 + ... . The coefficient of x^4 is 3, which is F_4.', numeric('What is the coefficient of x^4 in x/(1 - x - x^2)?', 3, { tolerance: 0.01, why: 'The expansion is x + x^2 + 2x^3 + 3x^4 + ..., so the coefficient of x^4 is 3.', reteach: 'The coefficients are the Fibonacci numbers with F_0 = 0, F_1 = 1. The x^n coefficient is F_n.', hint: 'List Fibonacci numbers starting 0, 1, 1, 2, 3.' })],
      ],
      recap: ['A generating function stores a sequence as coefficients of a formal power series.', 'Products of generating functions count combined choices; (1 + x)^n gives binomial coefficients.', 'Recurrences such as Fibonacci have rational generating functions.'],
      final: numeric('Final check: What is the coefficient of x^2 in (1 + x + x^2)^3?', 6, { tolerance: 0.01, why: 'To get x^2 from three factors, either choose x^2 from one factor and 1 from the other two (3 ways), or choose x from two factors and 1 from the third (3 ways). Total 6.', reteach: 'Count the ways to pick exponents from three factors that add to 2.', hint: 'Either one x^2 or two x terms.' })
    }),

    lesson({
      id: 'imo-adv-recurrence', title: 'Linear recurrences', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-advanced', unitTitle: 'Advanced toolkit', topicKey: 'linear recurrences',
      keywords: ['linear recurrence', 'characteristic equation', 'closed form', 'repeated root', 'sequences', 'olympiad maths'],
      estimatedMin: 14,
      summary: 'Solve second-order linear recurrences using characteristic roots, initial conditions and the repeated-root form.',
      glossary: [
        { term: 'linear recurrence', definition: 'A sequence rule where each term is a fixed linear combination of earlier terms.' },
        { term: 'characteristic equation', definition: 'For a_n = p a_{n-1} + q a_{n-2}, the quadratic r^2 - p r - q = 0.' },
        { term: 'characteristic root', definition: 'A root of the characteristic equation, used to build the general solution.' },
        { term: 'general solution', definition: 'A formula with constants that describes every sequence satisfying the recurrence.' },
        { term: 'initial conditions', definition: 'The starting values a_0 and a_1 that fix the constants in the general solution.' },
        { term: 'repeated root', definition: 'A double root r of the characteristic equation; the general solution then uses (A + Bn) r^n.' }
      ],
      steps: [
        ['Characteristic equation', 'For a recurrence a_n = p a_{n-1} + q a_{n-2}, try a solution of the form a_n = r^n. Substituting gives r^n = p r^{n-1} + q r^{n-2}, so r^2 - p r - q = 0. Each root r gives a geometric solution r^n, and linear combinations of solutions are also solutions.', 'For a_n = 5a_{n-1} - 6a_{n-2}, the characteristic equation is r^2 - 5r + 6 = 0, with roots r = 2 and r = 3. The general solution is a_n = A * 2^n + B * 3^n.', numeric('For the recurrence a_n = 5a_{n-1} - 6a_{n-2}, the characteristic roots are 2 and 3. What is their sum?', 5, { tolerance: 0.01, why: 'The roots 2 and 3 add to 5, which also equals the coefficient of a_{n-1} in the recurrence.', reteach: 'Add the two roots: 2 + 3.', hint: '2 + 3.' })],
        ['Using initial conditions', 'Once you have the general solution, substitute n = 0 and n = 1 to get two simultaneous equations for the constants A and B. Solve them, then use the closed form to compute any term quickly. Always check the first few terms against the recurrence.', 'For a_n = 5a_{n-1} - 6a_{n-2} with a_0 = 1 and a_1 = 4, write a_n = A * 2^n + B * 3^n. Then A + B = 1 and 2A + 3B = 4. Subtracting twice the first from the second gives B = 2 and A = -1. So a_2 = -4 + 18 = 14.', numeric('A recurrence has a_n = 3a_{n-1} - 2a_{n-2}, with a_0 = 1 and a_1 = 3. Find a_2.', 7, { tolerance: 0.01, why: 'a_2 = 3a_1 - 2a_0 = 3 * 3 - 2 * 1 = 7.', reteach: 'Substitute n = 2 into the recurrence: 3 times a_1 minus 2 times a_0.', hint: '3*3 - 2*1.' })],
        ['Repeated roots', 'If the characteristic equation has a repeated root r, the two solutions r^n and n r^n are independent. The general solution is a_n = (A + Bn) r^n. Use a_0 and a_1 to find A and B. This case appears when the discriminant p^2 + 4q is zero.', 'For a_n = 4a_{n-1} - 4a_{n-2}, the characteristic equation is r^2 - 4r + 4 = (r - 2)^2 = 0, so r = 2 is repeated. With a_0 = 1 and a_1 = 4, write a_n = (A + Bn) 2^n. Then A = 1 and 2(A + B) = 4, so B = 1. Thus a_2 = (1 + 2) * 4 = 12.', numeric('For a_n = 4a_{n-1} - 4a_{n-2} with a_0 = 1 and a_1 = 4, find a_2.', 12, { tolerance: 0.01, why: 'a_2 = 4a_1 - 4a_0 = 4 * 4 - 4 * 1 = 12.', reteach: 'Use the recurrence directly with n = 2.', hint: '4*4 - 4*1.' })],
      ],
      recap: ['The characteristic equation turns a linear recurrence into a quadratic.', 'Initial conditions fix the constants in the general solution.', 'A repeated root r gives the form (A + Bn) r^n.'],
      final: numeric('Final check: A sequence satisfies a_n = a_{n-1} + a_{n-2} with a_0 = 1 and a_1 = 1. Find a_6.', 13, { tolerance: 0.01, why: 'The terms are 1, 1, 2, 3, 5, 8, 13, so a_6 = 13.', reteach: 'Write the sequence term by term, adding the previous two each time.', hint: '1, 1, 2, 3, 5, 8, ...' })
    }),

    lesson({
      id: 'imo-adv-graphs', title: 'Graph theory in olympiads', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-advanced', unitTitle: 'Advanced toolkit', topicKey: 'graph theory olympiad',
      keywords: ['graph theory', 'handshaking lemma', 'trees', 'Euler trail', 'bipartite', 'olympiad maths'],
      estimatedMin: 14,
      summary: 'Use degrees, the handshaking lemma, trees, Euler trails and bipartite graphs in olympiad combinatorics.',
      glossary: [
        { term: 'graph', definition: 'A set of vertices joined by edges. A simple graph has no loops or repeated edges.' },
        { term: 'degree', definition: 'The number of edges meeting a vertex.' },
        { term: 'handshaking lemma', definition: 'The sum of all vertex degrees equals twice the number of edges.' },
        { term: 'tree', definition: 'A connected graph with no cycles. A tree on n vertices has n - 1 edges.' },
        { term: 'Euler trail', definition: 'A walk that uses every edge exactly once. It exists in a connected graph when there are 0 or 2 odd-degree vertices.' },
        { term: 'bipartite graph', definition: 'A graph whose vertices split into two parts with every edge joining the two parts.' }
      ],
      steps: [
        ['Degrees and the handshaking lemma', 'Every edge has two ends, so summing the degrees of all vertices counts every edge twice: sum of degrees = 2E. A useful consequence is that the number of odd-degree vertices is always even. This often proves that some configuration is impossible.', 'A graph has degrees 3, 3, 2, 2, 1, 1. Their sum is 12, so the number of edges is 12/2 = 6. There are four odd-degree vertices, an even number.', numeric('How many edges does the complete graph K_5 have?', 10, { tolerance: 0.01, why: 'Each of the 5 vertices has degree 4, so the degree sum is 20 and the number of edges is 20/2 = 10.', reteach: 'Use the handshaking lemma: sum of degrees is 5 * 4 = 20, then halve it.', hint: 'Each vertex joins to 4 others.' })],
        ['Trees and counting edges', 'A tree is connected and has no cycles. Starting from one vertex, each new vertex needs exactly one new edge to stay connected without making a cycle, so a tree on n vertices has n - 1 edges. The sum of degrees in a tree is therefore 2(n - 1).', 'A tree on 7 vertices has 6 edges and degree sum 12. A path on 7 vertices has degrees 1, 2, 2, 2, 2, 2, 1, which sum to 12.', numeric('How many edges does a tree on 12 vertices have?', 11, { tolerance: 0.01, why: 'A tree on n vertices has n - 1 edges, so 12 - 1 = 11.', reteach: 'Use the formula edges = vertices - 1 for a tree.', hint: 'n - 1.' })],
        ['Euler trails and bipartite graphs', 'A connected graph has an Euler circuit (uses every edge once and returns to the start) exactly when every vertex has even degree. It has an Euler trail (uses every edge once, start and end may differ) exactly when it has exactly two odd-degree vertices, which must be the endpoints. A graph is bipartite exactly when it has no odd cycle.', 'A path on 4 vertices has degrees 1, 2, 2, 1: exactly two odd-degree vertices, so it has an Euler trail from one end to the other but no Euler circuit.', choice('A connected graph has exactly two vertices of odd degree. Which statement is true?', ['It has an Euler trail but no Euler circuit', 'It has an Euler circuit', 'It has no Euler trail', 'It must be a tree'], 0, 'Exactly two odd-degree vertices means an Euler trail exists between them, but an Euler circuit needs all degrees even.', 'Euler circuit needs all even degrees; Euler trail allows exactly two odd endpoints.', 'Compare the conditions for circuit and trail.')],
      ],
      recap: ['The sum of degrees is twice the number of edges, so odd-degree vertices come in pairs.', 'A tree on n vertices has n - 1 edges.', 'Euler circuits need all degrees even; Euler trails need 0 or 2 odd-degree vertices.'],
      final: numeric('Final check: What is the maximum number of edges in a simple graph on 6 vertices?', 15, { tolerance: 0.01, why: 'Every pair of the 6 vertices can be joined, giving C(6, 2) = 6 * 5 / 2 = 15 edges.', reteach: 'Count pairs of vertices: 6 choose 2.', hint: '6 * 5 / 2.' })
    }),

    lesson({
      id: 'imo-adv-games', title: 'Invariants in games and processes', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-advanced', unitTitle: 'Advanced toolkit', topicKey: 'invariants games processes',
      keywords: ['invariant', 'monovariant', 'game', 'parity', 'colouring', 'olympiad maths'],
      estimatedMin: 14,
      summary: 'Use invariants, monovariants and parity to decide which game positions are reachable and whether a process must stop.',
      glossary: [
        { term: 'invariant', definition: 'A quantity that stays unchanged after every legal move.' },
        { term: 'monovariant', definition: 'A quantity that always increases or always decreases with every move.' },
        { term: 'parity', definition: 'Whether a number is even or odd; parity is preserved by adding or removing pairs.' },
        { term: 'reachable position', definition: 'A position that can be obtained from the start by a sequence of legal moves.' },
        { term: 'termination', definition: 'The fact that a process must stop after finitely many moves.' },
        { term: 'gcd', definition: 'The greatest common divisor of two integers, unchanged by replacing (a, b) with (a + b, b).' }
      ],
      steps: [
        ['Find an invariant', 'In a game or process, look for a quantity that every move leaves unchanged. If the start and target have different values of that quantity, the target is unreachable. Common invariants are total sum, parity, colour counts, gcd and residues modulo a number.', 'Start with the numbers 1 to 10 on a board. A move erases two numbers and writes their sum. The total of all numbers on the board never changes, so it stays 55 after any number of moves.', numeric('The numbers 1 to 10 are on a board. Each move replaces two numbers by their sum. What is the total of all numbers on the board after any number of moves?', 55, { tolerance: 0.01, why: 'Replacing two numbers by their sum keeps the total unchanged. The starting total is 1 + 2 + ... + 10 = 55.', reteach: 'The move preserves the total. Add 1 through 10.', hint: 'Use 10 * 11 / 2.' })],
        ['Monovariants and termination', 'A monovariant is a quantity that always moves in one direction, for example always decreases or always increases. If it is bounded below or above and takes integer values, the process must stop. This proves termination even when the game tree is huge.', 'In the Euclidean algorithm, replacing (a, b) with (b, a mod b) strictly decreases the positive remainder until it reaches 0. The decreasing remainder is a monovariant, so the algorithm terminates.', choice('Why does a monovariant help prove that a process must stop?', ['It changes strictly in one direction and cannot do so forever in a bounded finite set', 'It stays constant', 'It can increase and decrease freely', 'It proves the answer is even'], 0, 'A quantity that always moves one way and is bounded cannot change forever, so only finitely many moves are possible.', 'Think of a number that always decreases but cannot go below zero.', 'A bounded quantity cannot keep decreasing.')],
        ['Parity and colouring invariants', 'Parity arguments track whether a count is even or odd. If every move changes a count by an even number, its parity is invariant. Colouring arguments generalise this: colour objects so every move removes or adds fixed colour counts, then compare colour totals.', 'Start with 5 heads-up coins. Each move flips exactly two coins. Flipping two coins changes the number of heads by -2, 0 or +2, so the parity of the number of heads never changes. It starts odd, so it stays odd and can never reach 0 heads.', numeric('Start with 5 heads-up coins. Each move flips exactly two coins. What is the parity of the number of heads after any number of moves (0 for even, 1 for odd)?', 1, { tolerance: 0.01, why: 'Flipping two coins changes the number of heads by an even number, so its parity stays the same as the starting parity: 5 is odd, parity 1.', reteach: 'Flipping two coins changes the heads count by -2, 0 or +2, all even. So parity stays odd.', hint: '5 is odd.' })],
      ],
      recap: ['An invariant is unchanged by every move and can rule out unreachable targets.', 'A bounded monovariant proves a process must stop.', 'Parity and colouring are common invariants in games.'],
      final: choice('Final check: A move replaces (a, b) by (a + b, b) for positive integers a and b. Which quantity is invariant?', ['gcd(a, b)', 'a + b', 'a - b', 'ab'], 0, 'Adding a multiple of b to a does not change gcd(a, b), because any common divisor of a and b also divides a + b and vice versa.', 'Check which quantity stays the same when a is replaced by a + b.', 'Test with (2, 3): gcd is 1 before and after (5, 3).')
    }),

    lesson({
      id: 'imo-adv-geo-advanced', title: 'Homothety and inversion basics', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-advanced', unitTitle: 'Advanced toolkit', topicKey: 'homothety inversion geometry',
      keywords: ['homothety', 'inversion', 'transformation', 'circle geometry', 'olympiad geometry', 'scale factor'],
      estimatedMin: 15,
      summary: 'Use homothety and circle inversion to turn hard olympiad geometry into simpler similar-triangle and circle problems.',
      glossary: [
        { term: 'homothety', definition: 'A transformation with a centre O and scale factor k that maps P to P-prime on line OP with OP-prime = k OP.' },
        { term: 'scale factor', definition: 'The ratio of lengths after a homothety; negative factors give an opposite direction through the centre.' },
        { term: 'inversion', definition: 'A transformation in a circle of radius r mapping P to P-prime on ray OP with OP * OP-prime = r^2.' },
        { term: 'circle of inversion', definition: 'The fixed circle of an inversion; points on it stay fixed.' },
        { term: 'conformal', definition: 'Preserving angles between curves; inversion is conformal but reverses orientation.' },
        { term: 'medial triangle', definition: 'The triangle joining the midpoints of the sides of a triangle.' }
      ],
      steps: [
        ['Homothety', 'A homothety with centre O and scale factor k maps each point P to P-prime on the line OP such that vector OP-prime = k * vector OP. It maps lines to parallel lines, preserves angles and multiplies all lengths by |k|. A negative k places the image on the opposite side of O. Homothety is useful when figures are similar and similarly oriented.', 'A homothety with centre O and scale factor 3 maps a segment of length 4 to a parallel segment of length 12. The medial triangle of ABC is the image of ABC under a homothety centred at the centroid with scale factor -1/2.', numeric('A homothety with scale factor 3 maps a segment of length 4 cm to a new segment. Find the new length in cm.', 12, { tolerance: 0.01, unit: 'cm', why: 'A homothety multiplies every length by the absolute value of the scale factor, so 4 * 3 = 12 cm.', reteach: 'Multiply the length by the scale factor 3.', hint: '4 times 3.' })],
        ['Inversion in a circle', 'Inversion in a circle of radius r centred at O sends a point P (not O) to P-prime on ray OP such that OP * OP-prime = r^2. Points on the circle stay fixed. Inversion swaps the inside and outside of the circle, and it is its own inverse. Distances are not preserved, but angles are preserved.', 'Under inversion in a circle of radius 2, a point P at distance 4 from the centre maps to P-prime with OP-prime = r^2 / OP = 4 / 4 = 1.', numeric('Under inversion in a circle of radius 2, a point P is 4 cm from the centre. Find the distance OP-prime of its image from the centre in cm.', 1, { tolerance: 0.01, unit: 'cm', why: 'OP * OP-prime = r^2, so 4 * OP-prime = 4 and OP-prime = 1 cm.', reteach: 'Use OP times OP-prime equals radius squared.', hint: 'r^2 = 4.' })],
        ['What inversion does to lines and circles', 'Inversion maps a line through the centre to itself, and a line not through the centre to a circle through the centre. A circle through the centre maps to a line not through the centre, and a circle not through the centre maps to another circle. Because angles are preserved, inversion is excellent for tangent and angle problems.', 'A circle passing through the centre O of inversion maps to a straight line that does not pass through O. This is why inversion can turn a problem about tangent circles into a problem about parallel lines.', choice('Under inversion in a circle, a circle that passes through the centre of inversion maps to what?', ['A line not through the centre', 'A circle through the centre', 'A circle with the same radius', 'A single point'], 0, 'A circle through the centre of inversion maps to a line not through the centre.', 'Think about what happens as a point on the circle approaches the centre: its image goes to infinity.', 'The image is unbounded, so it is a line.')],
      ],
      recap: ['Homothety maps figures to similar parallel figures and multiplies lengths by |k|.', 'Inversion satisfies OP * OP-prime = r^2 and swaps inside and outside the circle.', 'Inversion maps circles through the centre to lines and preserves angles.'],
      final: numeric('Final check: Under inversion in a circle of radius 3, a point P is 6 cm from the centre. Find the distance OP-prime of its image from the centre in cm.', 1.5, { tolerance: 0.01, unit: 'cm', why: 'OP * OP-prime = r^2 gives 6 * OP-prime = 9, so OP-prime = 1.5 cm.', reteach: 'Use OP times OP-prime equals radius squared, with r = 3.', hint: '9 divided by 6.' })
    }),

    lesson({
      id: 'imo-adv-mock', title: 'IMO-style mixed problem set', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo',
      unit: 'imo-advanced', unitTitle: 'Advanced toolkit', topicKey: 'imo mixed problem set',
      keywords: ['IMO', 'mixed problems', 'number theory', 'combinatorics', 'inequalities', 'olympiad maths'],
      estimatedMin: 16,
      summary: 'Work through original IMO-style problems combining number theory, combinatorics, inequalities and proof strategy.',
      glossary: [
        { term: 'IMO', definition: 'International Mathematical Olympiad, a two-day proof competition with six problems.' },
        { term: 'pigeonhole principle', definition: 'If n items go into m boxes and n > m, some box contains at least two items.' },
        { term: 'AM-GM', definition: 'For nonnegative reals, the arithmetic mean is at least the geometric mean: (x + y)/2 >= sqrt(xy).' },
        { term: 'extremal problem', definition: 'A problem asking for the largest or smallest possible value of a quantity.' },
        { term: 'construction', definition: 'An explicit example showing a bound can be achieved.' },
        { term: 'multiplicative order', definition: 'The smallest positive k with a^k = 1 modulo m, when gcd(a, m) = 1.' }
      ],
      steps: [
        ['Number theory problem', 'Problem: find all positive integers n such that n divides 2^n - 1. Start with n = 1, which works. For n > 1, take the smallest prime p dividing n. Since 2^n = 1 mod p, the multiplicative order d of 2 modulo p divides n. By Fermat, d also divides p - 1. Because p divides n, gcd(n, p - 1) = 1, so d = 1. That means 2 = 1 mod p, impossible. Hence n = 1 is the only solution.', 'The proof shows that any prime divisor p of n leads to a contradiction, so n has no prime divisor greater than 1. The only positive integer with that property is n = 1.', numeric('Find the only positive integer n such that n divides 2^n - 1.', 1, { tolerance: 0.01, why: 'n = 1 works because 1 divides 1. For n > 1 the order argument gives a contradiction, so 1 is the only solution.', reteach: 'Test n = 1: 2^1 - 1 = 1, and 1 divides 1.', hint: 'Try n = 1 first.' })],
        ['Combinatorics problem', 'Problem: show that among 13 people, two were born in the same month. There are 12 months, so by the pigeonhole principle 13 people into 12 boxes forces a collision. More generally, to guarantee two people share a birth month you need 13 people, and 12 people can avoid a collision by using each month once.', 'With 12 people, one could be born in each month, so no pair is forced. With 13 people, some month contains at least two birthdays.', numeric('What is the smallest number of people that guarantees two share a birth month?', 13, { tolerance: 0.01, why: 'There are 12 months. By pigeonhole, 13 people force two into the same month, while 12 people can occupy 12 different months.', reteach: 'One more than the number of months.', hint: '12 months plus 1.' })],
        ['Inequality and extremal problem', 'Problem: for positive real numbers x and y with xy = 1, find the minimum of x + y. By AM-GM, (x + y)/2 >= sqrt(xy) = 1, so x + y >= 2. Equality holds when x = y = 1. This shows the minimum is 2 and gives the construction that attains it.', 'For xy = 1, AM-GM gives x + y >= 2 sqrt(xy) = 2. At x = y = 1, x + y = 2, so the minimum is exactly 2.', numeric('For positive real numbers x and y with xy = 1, what is the minimum possible value of x + y?', 2, { tolerance: 0.01, why: 'By AM-GM, x + y >= 2 sqrt(xy) = 2, with equality at x = y = 1.', reteach: 'Apply AM-GM to x and y, using xy = 1.', hint: '2 times sqrt(1).' })],
      ],
      recap: ['Number theory problems often combine a smallest prime divisor with multiplicative order.', 'Pigeonhole turns a counting question into a guaranteed collision.', 'Extremal answers need both a bound and an example attaining it.'],
      final: choice('Final check: You have a construction showing a bound is attainable. What else is needed to finish an extremal problem?', ['A proof that no better value is possible', 'Nothing else', 'A second construction', 'A numerical approximation'], 0, 'An extremal solution needs both an upper or lower bound and a construction showing the bound is sharp.', 'A construction proves attainability, not optimality.', 'You need to rule out better values.')
    })

  ];
});
