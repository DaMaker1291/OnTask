/*
 * OnTask Round 8 IMO mock papers. Original IMO-style training papers written
 * for this app (not copied past papers). Objective parts are marked exactly;
 * proof parts use a key-point mark scheme.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskMockData = (root.OnTaskMockData || []).concat(factory());
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'imo-mock-1', track: 'imo', title: 'Number theory and algebra', paperCode: 'IMO Mock Paper 1',
      format: 'IMO-style training paper · 5 problems · short answers and proofs', durationMin: 60, date: '2027-01-09',
      instructions: 'Show full working for proof questions. Short answers need an exact value. Submit each answer before you move on.',
      questions: [
        {
          id: 'imo-m1-q1', kind: 'objective', marks: 3, topic: 'imo-number-theory', topicTitle: 'Number theory', lessonId: 'imo-nt-modular',
          question: { type: 'numeric', prompt: 'Find the smallest non-negative integer x with 7x ≡ 3 (mod 11).', answer: 2, tolerance: 0, unit: '', display: '2', why: 'The inverse of 7 modulo 11 is 8 because 7 × 8 = 56 ≡ 1 (mod 11). Multiply by 8: x ≡ 3 × 8 = 24 ≡ 2 (mod 11).', reteach: 'Find the inverse of 7 modulo 11, then multiply both sides by it.', hint: 'What number times 7 gives remainder 1 modulo 11?' }
        },
        {
          id: 'imo-m1-q2', kind: 'objective', marks: 3, topic: 'imo-number-theory', topicTitle: 'Number theory', lessonId: 'imo-nt-fermat-euler',
          question: { type: 'numeric', prompt: 'Find the remainder when 3^2027 is divided by 7.', answer: 5, tolerance: 0, unit: '', display: '5', why: 'By Fermat’s little theorem, 3^6 ≡ 1 (mod 7). Since 2027 = 6 × 337 + 5, 3^2027 ≡ 3^5 = 243 ≡ 5 (mod 7).', reteach: 'Reduce the exponent modulo 6 because 3^6 ≡ 1 (mod 7).', hint: 'First find the order of 3 modulo 7.' }
        },
        {
          id: 'imo-m1-q3', kind: 'objective', marks: 3, topic: 'imo-algebra', topicTitle: 'Algebra and inequalities', lessonId: 'imo-alg-quadratics',
          question: { type: 'numeric', prompt: 'The quadratic x² − 8x + 13 = 0 has roots α and β. Find α² + β².', answer: 38, tolerance: 0, unit: '', display: '38', why: 'Vieta gives α + β = 8 and αβ = 13. So α² + β² = (α + β)² − 2αβ = 64 − 26 = 38.', reteach: 'Use α² + β² = (α + β)² − 2αβ.', hint: 'You do not need to solve for α and β.' }
        },
        {
          id: 'imo-m1-q4', kind: 'written', marks: 4, topic: 'imo-number-theory', topicTitle: 'Number theory', lessonId: 'imo-nt-divisibility',
          prompt: 'Prove that for every integer n, the number n² + n is even.',
          keyPoints: [
            { label: 'Factorises n² + n as n(n + 1)', any: ['n\\s*\\(\\s*n\\s*\\+\\s*1\\s*\\)', 'n\\s*\\*\\s*\\(\\s*n\\s*\\+\\s*1', 'factoris\\w*\\s+n\\^?2\\s*\\+\\s*n'], marks: 1 },
            { label: 'States that one of n and n + 1 is even', any: ['one of\\s+(n|them|the two|these).{0,30}even', 'either n or n\\s*\\+\\s*1.{0,20}even', 'consecutive integers?.{0,30}one.{0,10}even', 'n and n\\s*\\+\\s*1.{0,25}one.{0,10}even'], marks: 1 },
            { label: 'Product of an even number and an integer is even', any: ['product.{0,40}even', 'even.{0,30}times.{0,20}integer', '2 divides.{0,30}n\\s*\\(', 'multiple of 2'], marks: 1 },
            { label: 'Checks parity cases: n even or n odd', any: ['if n is even.{0,80}(n\\s*\\+\\s*1|odd)', 'cases?.{0,20}(n even|even and odd|parity)', 'n is odd.{0,40}n\\s*\\+\\s*1.{0,15}even', 'both cases'], marks: 1 }
          ],
          model: 'Factorise n² + n = n(n + 1). The integers n and n + 1 are consecutive, so one of them is even. The product of an even integer and an integer is even, so n(n + 1) is divisible by 2. Equivalently check the two parity cases: if n is even then n² + n is even; if n is odd then n + 1 is even, so n(n + 1) is even.',
          why: 'The product of consecutive integers always contains an even factor.',
          reteach: 'Write n² + n as n(n + 1) and compare the parities of the two factors.',
          hint: 'Factorise the expression first. What can you say about two consecutive integers?'
        },
        {
          id: 'imo-m1-q5', kind: 'written', marks: 5, topic: 'imo-algebra', topicTitle: 'Algebra and inequalities', lessonId: 'imo-alg-amgm',
          prompt: 'Let x, y and z be positive real numbers with xyz = 1. Prove that x + y + z ≥ 3.',
          keyPoints: [
            { label: 'Applies AM-GM to the three positive terms', any: ['am.?gm', 'arithmetic mean.{0,30}geometric mean', 'x\\s*\\+\\s*y\\s*\\+\\s*z\\s*\\/\\s*3'], marks: 1 },
            { label: 'Uses the product xyz = 1', any: ['xyz\\s*=\\s*1', 'product.{0,20}(is|equals)\\s*1', 'cube root.{0,20}1'], marks: 1 },
            { label: 'Writes (x + y + z)/3 ≥ cube root of xyz', any: ['cube root', '\\(\\s*xyz\\s*\\)\\s*\\^?\\s*\\(?\\s*1\\s*\\/\\s*3', '\\^\\s*\\(?\\s*1\\s*\\/\\s*3\\s*\\)?', 'geometric mean.{0,30}(xyz|1)'], marks: 1 },
            { label: 'Concludes x + y + z ≥ 3', any: ['(≥|>=|greater than or equal to|at least)\\s*3', 'x\\s*\\+\\s*y\\s*\\+\\s*z\\s*(≥|>=)\\s*3'], marks: 1 },
            { label: 'Notes equality when x = y = z = 1', any: ['x\\s*=\\s*y\\s*=\\s*z\\s*=\\s*1', 'all three (terms )?(are )?equal', 'equality.{0,30}x\\s*=\\s*y\\s*=\\s*z', 'x = y = z'], marks: 1 }
          ],
          model: 'All three terms are positive, so AM-GM gives (x + y + z)/3 ≥ cube root of xyz. Since xyz = 1, cube root of xyz = 1. Hence (x + y + z)/3 ≥ 1, so x + y + z ≥ 3. Equality holds when x = y = z = 1.',
          why: 'AM-GM bounds the arithmetic mean below by the geometric mean, and here the geometric mean is 1.',
          reteach: 'Apply AM-GM to x, y and z. Their product is 1, so the cube root is 1.',
          hint: 'What is the product of the three terms, and what is its cube root?'
        }
      ]
    },
    {
      id: 'imo-mock-2', track: 'imo', title: 'Combinatorics and geometry', paperCode: 'IMO Mock Paper 2',
      format: 'IMO-style training paper · 5 problems · short answers and proofs', durationMin: 60, date: '2027-02-13',
      instructions: 'Show full working for proof questions. Short answers need an exact value. Submit each answer before you move on.',
      questions: [
        {
          id: 'imo-m2-q1', kind: 'objective', marks: 3, topic: 'imo-combinatorics', topicTitle: 'Combinatorics', lessonId: 'imo-comb-counting',
          question: { type: 'numeric', prompt: 'How many positive divisors does 360 have?', answer: 24, tolerance: 0, unit: '', display: '24', why: '360 = 2³ × 3² × 5¹, so the divisor count is (3 + 1)(2 + 1)(1 + 1) = 4 × 3 × 2 = 24.', reteach: 'Write 360 as a product of prime powers, then add 1 to each exponent and multiply.', hint: 'Start with 360 = 36 × 10 = 2³ × 3² × 5.' }
        },
        {
          id: 'imo-m2-q2', kind: 'objective', marks: 3, topic: 'imo-combinatorics', topicTitle: 'Combinatorics', lessonId: 'imo-comb-pigeonhole',
          question: { type: 'numeric', prompt: 'What is the smallest number of people that guarantees at least 3 people share a birth month?', answer: 25, tolerance: 0, unit: '', display: '25', why: 'Twelve months can hold at most 2 people each without any month having 3, which is 24 people. One more person forces a third in some month, so 2 × 12 + 1 = 25.', reteach: 'Find the largest safe number: two people in every one of the 12 months, then add 1.', hint: 'Use 12 boxes and at most 2 people per box.' }
        },
        {
          id: 'imo-m2-q3', kind: 'objective', marks: 3, topic: 'imo-geometry', topicTitle: 'Geometry', lessonId: 'imo-geo-angles',
          question: { type: 'numeric', prompt: 'In a cyclic quadrilateral ABCD, angle ABC = 74°. Find angle ADC in degrees.', answer: 106, tolerance: 0, unit: '', display: '106', why: 'Opposite angles of a cyclic quadrilateral add to 180°, so angle ADC = 180° − 74° = 106°.', reteach: 'Use the circle theorem: opposite angles in a cyclic quadrilateral are supplementary.', hint: 'What do opposite angles in a cyclic quadrilateral add up to?' }
        },
        {
          id: 'imo-m2-q4', kind: 'written', marks: 4, topic: 'imo-combinatorics', topicTitle: 'Combinatorics', lessonId: 'imo-comb-pigeonhole',
          prompt: 'Prove that among any 5 integers, there are two whose difference is divisible by 4.',
          keyPoints: [
            { label: 'Divides each integer by 4 and considers remainders 0, 1, 2, 3', any: ['remainders?\\s+(when|on|upon)\\s+divid\\w+\\s+by\\s+4', 'remainders?\\s+(0|zero)[,\\s]+1[,\\s]+2[,\\s]+3', 'mod(ulo)?\\s*4', 'divid\\w+\\s+(each|every|any).{0,20}\\sby\\s*4'], marks: 1 },
            { label: 'Uses that 5 integers go into only 4 remainder classes', any: ['pigeonhole', '5.{0,25}4.{0,30}(remainder|class|box)', 'five.{0,30}four.{0,30}(remainder|class)', 'only four (possible )?(remainders|residue)', 'two.{0,30}same (remainder|residue)'], marks: 1 },
            { label: 'Two integers a and b have the same remainder', any: ['same (remainder|residue)', 'equal remainders?', 'a\\s*[−-]\\s*b\\s*=\\s*4', 'a = 4q'], marks: 1 },
            { label: 'Concludes 4 divides their difference', any: ['4\\s+divides.{0,20}difference', 'difference.{0,30}(divisible by|multiple of)\\s*4', 'multiple of 4', 'a\\s*[−-]\\s*b\\s*=\\s*4'], marks: 1 }
          ],
          model: 'Divide each of the 5 integers by 4. The remainder is 0, 1, 2 or 3, so there are only four possible remainder classes. By the pigeonhole principle, two of the five integers, say a and b, leave the same remainder. Then a = 4q + r and b = 4s + r, so a − b = 4(q − s). Therefore 4 divides a − b, so their difference is divisible by 4.',
          why: 'Five objects in four boxes force a collision, and equal remainders modulo 4 mean the difference is a multiple of 4.',
          reteach: 'Write each integer as 4q + r with r in {0, 1, 2, 3}. With 5 integers, two have the same r.',
          hint: 'How many possible remainders are there when you divide by 4?'
        },
        {
          id: 'imo-m2-q5', kind: 'written', marks: 4, topic: 'imo-geometry', topicTitle: 'Geometry', lessonId: 'imo-geo-triangles',
          prompt: 'In triangle ABC, AB = AC. The point D lies on the side BC. Prove that angle ABD = angle ACD.',
          keyPoints: [
            { label: 'AB = AC makes triangle ABC isosceles, so base angles are equal', any: ['isosceles', 'base angles.{0,25}(equal|same)', 'angle ABC\\s*=\\s*angle ACB', '∠ABC\\s*=\\s*∠ACB'], marks: 1 },
            { label: 'D lies on BC so angle ABD = angle ABC', any: ['D lies on (the )?(side )?BC', 'angle ABD\\s*=\\s*angle ABC', '∠ABD\\s*=\\s*∠ABC', 'BD.{0,20}same (line|ray)', 'D.{0,20}on BC'], marks: 1 },
            { label: 'Similarly angle ACD = angle ACB', any: ['angle ACD\\s*=\\s*angle ACB', '∠ACD\\s*=\\s*∠ACB', 'CD.{0,20}same (line|ray)', 'same reasoning.{0,30}ACD'], marks: 1 },
            { label: 'Combines the equal angles to conclude angle ABD = angle ACD', any: ['angle ABD\\s*=\\s*angle ACD', '∠ABD\\s*=\\s*∠ACD', 'both equal.{0,30}angle', 'therefore.{0,40}equal'], marks: 1 }
          ],
          model: 'Because AB = AC, triangle ABC is isosceles and its base angles are equal: angle ABC = angle ACB. The point D lies on BC, so the ray BD is the same as the ray BC and angle ABD = angle ABC. Similarly the ray CD is the same as CB, so angle ACD = angle ACB. Hence angle ABD = angle ACD.',
          why: 'The two small angles are the base angles of the same isosceles triangle.',
          reteach: 'First show angle ABC = angle ACB, then note D on BC does not change either angle.',
          hint: 'What does AB = AC tell you about the angles at B and C?'
        }
      ]
    },
    {
      id: 'imo-mock-3', track: 'imo', title: 'Number theory and proof', paperCode: 'IMO Mock Paper 3',
      format: 'IMO-style training paper · 5 problems · short answers and proofs', durationMin: 60, date: '2027-03-13',
      instructions: 'Show full working for proof questions. Short answers need an exact value. Submit each answer before you move on.',
      questions: [
        {
          id: 'imo-m3-q1', kind: 'objective', marks: 3, topic: 'imo-number-theory', topicTitle: 'Number theory', lessonId: 'imo-nt-gcd-lcm',
          question: { type: 'numeric', prompt: 'Find gcd(1071, 462).', answer: 21, tolerance: 0, unit: '', display: '21', why: '1071 = 2 × 462 + 147; 462 = 3 × 147 + 21; 147 = 7 × 21 + 0. The last non-zero remainder is 21.', reteach: 'Run the Euclidean algorithm: replace the pair by the divisor and the remainder.', hint: 'First divide 1071 by 462 and find the remainder.' }
        },
        {
          id: 'imo-m3-q2', kind: 'objective', marks: 3, topic: 'imo-algebra', topicTitle: 'Algebra and inequalities', lessonId: 'imo-alg-amgm',
          question: { type: 'numeric', prompt: 'Find the minimum value of x + 36/x for positive real x.', answer: 12, tolerance: 0, unit: '', display: '12', why: 'By AM-GM, x + 36/x ≥ 2√(x × 36/x) = 2√36 = 12, with equality when x = 6.', reteach: 'The product of the two terms is 36, so the minimum is 2√36.', hint: 'Use a + b ≥ 2√(ab) with a = x and b = 36/x.' }
        },
        {
          id: 'imo-m3-q3', kind: 'objective', marks: 3, topic: 'imo-proof', topicTitle: 'Proof technique and problem solving', lessonId: 'imo-proof-induction',
          question: { type: 'numeric', prompt: 'What is the sum of the first 20 positive odd numbers?', answer: 400, tolerance: 0, unit: '', display: '400', why: 'The sum of the first n odd numbers is n². For n = 20 this is 20² = 400.', reteach: 'Pair the odd numbers or use 1 + 3 + … + (2n − 1) = n².', hint: 'Try small cases: 1 = 1², 1 + 3 = 2², 1 + 3 + 5 = 3².' }
        },
        {
          id: 'imo-m3-q4', kind: 'written', marks: 4, topic: 'imo-number-theory', topicTitle: 'Number theory', lessonId: 'imo-nt-valuation',
          prompt: 'Prove that for every positive integer n, 6^n − 1 is divisible by 5.',
          keyPoints: [
            { label: 'Notes 6 ≡ 1 (mod 5)', any: ['6\\s*(≡|=)\\s*1.{0,20}(mod\\s*5|modulo\\s*5)', 'mod(ulo)?\\s*5.{0,25}6\\s*(≡|=)\\s*1', '6\\s*(≡|=)\\s*1', '6\\s*=\\s*5\\s*\\+\\s*1'], marks: 1 },
            { label: 'Raises to the power n: 6^n ≡ 1^n ≡ 1 (mod 5)', any: ['6\\^?\\{?n\\}?\\s*(≡|=)', '1\\^?\\{?n\\}?', '1 to the power', 'power.{0,20}1.{0,20}(is|equals|≡)\\s*1'], marks: 1 },
            { label: 'Subtracts 1 to get 6^n − 1 ≡ 0 (mod 5)', any: ['6\\^?\\{?n\\}?\\s*[−-]\\s*1\\s*(≡|=)?\\s*0', 'minus 1.{0,30}(≡|equals?|is)\\s*0', '≡\\s*0.{0,15}mod\\s*5', 'difference.{0,20}0\\s*mod'], marks: 1 },
            { label: 'Concludes 5 divides 6^n − 1', any: ['5\\s+divides', 'divisible by\\s+5', 'multiple of\\s+5'], marks: 1 }
          ],
          model: 'Modulo 5, 6 ≡ 1. Raising both sides to the positive integer power n gives 6^n ≡ 1^n ≡ 1 (mod 5). Subtracting 1 gives 6^n − 1 ≡ 0 (mod 5). Therefore 5 divides 6^n − 1 for every positive integer n.',
          why: 'A number congruent to 1 stays congruent to 1 under any positive power.',
          reteach: 'Write 6 as 5 + 1 and expand (5 + 1)^n modulo 5, or use 6 ≡ 1 (mod 5).',
          hint: 'What is 6 modulo 5? What happens when you raise 1 to the power n?'
        },
        {
          id: 'imo-m3-q5', kind: 'written', marks: 5, topic: 'imo-proof', topicTitle: 'Proof technique and problem solving', lessonId: 'imo-proof-infinite',
          prompt: 'Prove that the square root of 2 is irrational.',
          keyPoints: [
            { label: 'Assumes √2 = p/q with integers p, q and gcd(p, q) = 1', any: ['p\\s*\\/\\s*q', 'p over q', 'assume.{0,20}rational', 'coprime', 'lowest terms'], marks: 1 },
            { label: 'Squares to get p² = 2q²', any: ['p\\s*\\^?\\s*2\\s*=\\s*2\\s*q\\s*\\^?\\s*2', 'p²\\s*=\\s*2q²', 'p\\^2\\s*=\\s*2\\s*q\\^2'], marks: 1 },
            { label: 'p² is even, so p is even', any: ['p\\s*\\^?\\s*2.{0,20}even.{0,30}p.{0,20}even', 'p is even', 'p\\s*=\\s*2\\s*[kr]', 'if p\\^?2 is even'], marks: 1 },
            { label: 'Substitutes p = 2k to get q² = 2k², so q is even', any: ['q is even', 'q\\s*\\^?\\s*2\\s*=\\s*2\\s*[kr]\\s*\\^?\\s*2', 'q²\\s*=\\s*2', 'q\\s*=\\s*2\\s*[ms]', 'same argument.{0,20}q'], marks: 1 },
            { label: 'Contradicts p and q being coprime / lowest terms', any: ['contradict', 'coprime', 'lowest terms', 'common factor\\s*2', 'both divisible by 2'], marks: 1 }
          ],
          model: 'Assume for contradiction that √2 is rational, so √2 = p/q where p and q are integers with gcd(p, q) = 1. Squaring gives p² = 2q². Thus p² is even, so p is even; write p = 2k. Substituting gives 4k² = 2q², so q² = 2k². Hence q² is even and q is even. Now p and q are both divisible by 2, contradicting gcd(p, q) = 1. Therefore √2 is irrational.',
          why: 'Equal remainders modulo 4 are impossible for p² and 2q² when p and q are coprime.',
          reteach: 'Assume p/q is in lowest terms, square, and show both p and q must be even.',
          hint: 'If p² is even, why must p be even? Then what happens to q?'
        }
      ]
    },
    {
      id: 'imo-mock-4', track: 'imo', title: 'Mixed olympiad challenge', paperCode: 'IMO Mock Paper 4',
      format: 'IMO-style training paper · 5 problems · short answers and proofs', durationMin: 60, date: '2027-04-17',
      instructions: 'Show full working for proof questions. Short answers need an exact value. Submit each answer before you move on.',
      questions: [
        {
          id: 'imo-m4-q1', kind: 'objective', marks: 4, topic: 'imo-combinatorics', topicTitle: 'Combinatorics', lessonId: 'imo-comb-invariants',
          question: { type: 'typed', prompt: 'A 3 × 3 board starts with all 9 squares white. A move flips the colour of every square in a chosen 2 × 2 sub-square. Can all 9 squares become black? Answer yes or no.', accept: ['no'], why: 'Each move flips 4 squares, so the parity of the number of black squares never changes. It starts at 0 (even) and 9 black squares is odd, so it is impossible.', reteach: 'Track the parity of the number of black squares. A move flips 4 squares, which changes the count by an even number.', hint: 'What happens to the parity of the number of black squares after one move?' }
        },
        {
          id: 'imo-m4-q2', kind: 'objective', marks: 3, topic: 'imo-number-theory', topicTitle: 'Number theory', lessonId: 'imo-nt-modular',
          question: { type: 'numeric', prompt: 'Find the last two digits of 7^2027. Give the two-digit remainder.', answer: 43, tolerance: 0, unit: '', display: '43', why: 'Modulo 100, 7^2 = 49, 7^3 = 343 ≡ 43, 7^4 = 2401 ≡ 1. Since 2027 = 4 × 506 + 3, 7^2027 ≡ 7^3 ≡ 43 (mod 100).', reteach: 'Work modulo 100 and find the cycle of powers of 7.', hint: 'Compute 7^4 modulo 100 first.' }
        },
        {
          id: 'imo-m4-q3', kind: 'objective', marks: 3, topic: 'imo-geometry', topicTitle: 'Geometry', lessonId: 'imo-geo-trig',
          question: { type: 'numeric', prompt: 'In triangle ABC, AB = 5, AC = 7 and angle A = 60°. Find BC².', answer: 39, tolerance: 0, unit: '', display: '39', why: 'By the cosine rule, BC² = 5² + 7² − 2 × 5 × 7 × cos 60° = 25 + 49 − 35 = 39.', reteach: 'Use a² = b² + c² − 2bc cos A with b = 5, c = 7 and cos 60° = 1/2.', hint: 'Which side is opposite angle A, and what is cos 60°?' }
        },
        {
          id: 'imo-m4-q4', kind: 'written', marks: 4, topic: 'imo-algebra', topicTitle: 'Algebra and inequalities', lessonId: 'imo-alg-substitution',
          prompt: 'For positive real numbers a and b, prove that (a + b)(1/a + 1/b) ≥ 4.',
          keyPoints: [
            { label: 'Expands the product to 2 + a/b + b/a', any: ['2\\s*\\+\\s*a\\s*\\/\\s*b\\s*\\+\\s*b\\s*\\/\\s*a', 'a\\/b\\s*\\+\\s*b\\/a\\s*\\+\\s*2', 'expand.{0,30}2\\s*\\+'], marks: 1 },
            { label: 'Applies AM-GM: a/b + b/a ≥ 2', any: ['am.?gm', 'a\\/b\\s*\\+\\s*b\\/a\\s*(≥|>=)\\s*2', '(a\\/b)(b\\/a).{0,20}1', 'sum.{0,25}at least\\s*2'], marks: 1 },
            { label: 'Adds 2 to reach the bound 4', any: ['(≥|>=|at least|greater than or equal to)\\s*4', '2\\s*\\+\\s*2\\s*=\\s*4', 'add(ing)?\\s*2'], marks: 1 },
            { label: 'Notes equality when a = b', any: ['a\\s*=\\s*b', 'equality.{0,20}a\\s*=\\s*b', 'terms? (are )?equal'], marks: 1 }
          ],
          model: 'Expand: (a + b)(1/a + 1/b) = 1 + a/b + b/a + 1 = 2 + a/b + b/a. Since a/b and b/a are positive and have product 1, AM-GM gives a/b + b/a ≥ 2√((a/b)(b/a)) = 2. Hence the product is at least 2 + 2 = 4. Equality holds when a/b = b/a, that is a = b.',
          why: 'After expanding, the two middle terms are reciprocals with constant product 1.',
          reteach: 'Multiply out the brackets, then apply AM-GM to a/b and b/a.',
          hint: 'Multiply out first. What is the product of a/b and b/a?'
        },
        {
          id: 'imo-m4-q5', kind: 'written', marks: 5, topic: 'imo-combinatorics', topicTitle: 'Combinatorics', lessonId: 'imo-comb-extremal',
          prompt: 'Prove that among any 5 integers, some three have a sum divisible by 3.',
          keyPoints: [
            { label: 'Considers each integer modulo 3 (residues 0, 1, 2)', any: ['mod(ulo)?\\s*3', 'residues?\\s*(mod(ulo)?\\s*3)?\\s*(are|in)?\\s*0[,\\s]+1[,\\s]+2', 'remainders?\\s+(0|zero)[,\\s]+1[,\\s]+2', 'three (remainder )?classes'], marks: 1 },
            { label: 'Case 1: three integers have the same residue, their sum is divisible by 3', any: ['three.{0,30}same (residue|remainder|class)', 'same (residue|remainder).{0,30}three', 'case 1.{0,80}three', 'all three (have the )?same'], marks: 1 },
            { label: 'Otherwise each residue appears at most twice', any: ['at most (twice|2)', 'no (residue|remainder|class).{0,20}more than (2|two|twice)', 'otherwise.{0,60}(at most|two)'], marks: 1 },
            { label: 'With 5 integers, all three residue classes must appear (distribution 2, 2, 1)', any: ['all three (residue|remainder|class)', 'each (residue|remainder|class).{0,20}(appears|occurs|present)', '2,?\\s*2,?\\s*1', 'two in two classes'], marks: 1 },
            { label: 'One from each class sums to 0 + 1 + 2 ≡ 0 (mod 3)', any: ['0\\s*\\+\\s*1\\s*\\+\\s*2', 'one from each', 'one of each.{0,25}(class|residue|remainder)', 'sum.{0,25}(≡|is congruent to)\\s*0'], marks: 1 }
          ],
          model: 'Reduce each of the 5 integers modulo 3, giving residues 0, 1 or 2. If three integers have the same residue r, their sum is congruent to 3r ≡ 0 (mod 3) and we are done. Otherwise every residue class contains at most two of the integers. With 5 integers and only three classes, all three classes must appear (the counts are 2, 2 and 1). Choose one integer from each class; its residues are 0, 1 and 2, whose sum is 0 + 1 + 2 = 3 ≡ 0 (mod 3). Hence some three of the integers have a sum divisible by 3.',
          why: 'Either three share a residue, or all three residues appear and 0 + 1 + 2 is divisible by 3.',
          reteach: 'Split into two cases: three of the same residue, or no residue appearing three times.',
          hint: 'Sort the five integers by their remainder modulo 3. Which distributions of five items into three classes are possible?'
        }
      ]
    }
  ];
});
