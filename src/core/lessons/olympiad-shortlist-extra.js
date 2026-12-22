/* Round 29 olympiad lesson bank: 12 more real IMO Shortlist problems (2020–2022).
 * Statements come from the official IMO Shortlist PDFs. The OnTask worked outlines
 * and rubric rows are our own, not official mark schemes. Hints are hints only and
 * never state the final answer. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./kit'));
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory(root.OnTaskLessonKit);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (K) {
  'use strict';
  const { written, lesson } = K;

  const PDFS = {
    2020: 'https://www.imo-official.org/problems/IMO2020SL.pdf',
    2021: 'https://www.imo-official.org/problems/IMO2021SL.pdf',
    2022: 'https://www.imo-official.org/problems/IMO2022SL.pdf'
  };

  function p(o) {
    return {
      id: o.id, year: o.year, code: o.code, proposer: o.proposer, area: o.area,
      statement: o.statement, answer: o.answer,
      sourceLabel: 'IMO ' + o.year + ' Shortlist ' + o.code + ' (' + o.proposer + ')',
      url: PDFS[o.year],
      hints: o.hints || [],
      rubric: o.rubric || [],
      model: o.model || '',
      reteach: o.reteach || '',
      officialNote: 'The official ' + o.year + ' Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.'
    };
  }

  const PROBLEMS = [
    /* ---------------- ALGEBRA (3) ---------------- */
    p({
      id: 'sl20-a3', year: 2020, code: 'A3', proposer: 'Israel', area: 'Algebra',
      statement: 'Suppose that a, b, c, d are positive real numbers satisfying (a + c)(b + d) = ac + bd. Find the smallest possible value of S = a/b + b/c + c/d + d/a.',
      answer: '8',
      hints: ['Group the four fractions as (a/b + c/d) and (b/c + d/a), then try AM-GM on each pair.',
        'Multiply the two pair bounds and compare the product with (a + c)(b + d); the given condition links that product to ac + bd.',
        'Use (a + c)(b + d) ≥ 4√(abcd) to lower-bound √(ac/bd) + √(bd/ac), then check when equality can hold.'],
      rubric: [
        { label: 'Applies AM-GM to the paired fractions a/b + c/d and b/c + d/a', any: ['a/b + c/d', 'AM-GM', 'AM–GM', 'a/b + c/d ≥'] },
        { label: 'Uses the condition (a + c)(b + d) = ac + bd and AM-GM to bound the product', any: ['(a + c)(b + d)', '(a+c)(b+d)', 'ac + bd', '4√(abcd)'] },
        { label: 'Gets the lower bound 8 and shows equality is possible', any: ['smallest value is 8', 'lower bound is 8', 'attains 8', 'equality is attainable', 'a/b = 2 ±'] }
      ],
      model: 'OnTask worked outline (not the official solution): Write S = (a/b + c/d) + (b/c + d/a). By AM-GM, a/b + c/d ≥ 2√(ac/bd) and b/c + d/a ≥ 2√(bd/ac), so S ≥ 2(√(ac/bd) + √(bd/ac)) = 2(ac + bd)/√(abcd). Because (a + c)(b + d) = ac + bd and (a + c)(b + d) ≥ 4√(abcd), we get ac + bd ≥ 4√(abcd). Therefore S ≥ 2 · 4 = 8, so the lower bound is 8. Equality is attainable when a = c, b = d and a/b = 2 ± √3, which satisfies the given condition and gives S = 8. Hence the smallest value is 8.',
      reteach: 'Start from the pairing (a/b + c/d) and (b/c + d/a). Apply AM-GM to each pair, then use (a + c)(b + d) ≥ 4√(abcd) together with the condition.'
    }),
    p({
      id: 'sl21-a2', year: 2021, code: 'A2', proposer: 'Not listed in the official PDF', area: 'Algebra',
      statement: 'For every integer n ≥ 1, consider the n × n table whose entry in row i and column j is floor(ij/(n + 1)), for 1 ≤ i, j ≤ n. Determine all integers n ≥ 1 for which the sum of the n² entries in the table is equal to (1/4)n²(n − 1).',
      answer: 'All integers n ≥ 1 such that n + 1 is prime.',
      hints: ['Pair the entry floor(ij/(n+1)) with the reflected entry floor((n+1−i)j/(n+1)); notice their arguments add to the integer j.',
        'For real x and y with x + y an integer, floor(x) + floor(y) ≥ x + y − 1, with equality exactly when neither x nor y is an integer.',
        'The required sum is the equality case of that bound. Ask when (n + 1) can divide a product ij with 1 ≤ i, j ≤ n.'],
      rubric: [
        { label: 'Pairs entries using row n+1−i and sums the floor bound', any: ['(n+1−i)j/(n+1)', 'n+1−i', 'reflected', 'floor(x) + floor(y) ≥ x + y − 1'] },
        { label: 'Gets 2S ≥ n²(n−1)/2 and identifies the equality condition', any: ['2S ≥ n²(n−1)/2', 'n²(n−1)/4', 'neither x nor y', 'no value ij/(n+1) is an integer'] },
        { label: 'Shows composite n+1 gives strict inequality and prime n+1 gives equality', any: ['n + 1 is composite', 'n + 1 is prime', 'strict inequality', 'composite', 'prime'] }
      ],
      model: 'OnTask worked outline (not the official solution): Pair floor(ij/(n+1)) with floor((n+1−i)j/(n+1)). Their arguments add to the integer j. For real x, y with x + y = j, we have floor(x) + floor(y) ≥ x + y − 1 = j − 1, with equality exactly when neither x nor y is an integer. Summing over all i and j gives 2S ≥ n²(n−1)/2, so S ≥ n²(n−1)/4. Equality holds exactly when no value ij/(n+1) is an integer for 1 ≤ i, j ≤ n. If n + 1 is composite, write n + 1 = uv with 2 ≤ u, v ≤ n; then i = u, j = v makes uv/(n+1) = 1, so strict inequality holds. If n + 1 is prime, then n + 1 cannot divide ij with 1 ≤ i, j ≤ n, so equality holds. Therefore the required n are exactly those for which n + 1 is prime.',
      reteach: 'Pair row i with row n+1−i. Use floor(x) + floor(y) ≥ x + y − 1 for arguments summing to j, then decide when equality can hold.'
    }),
    p({
      id: 'sl22-a1', year: 2022, code: 'A1', proposer: 'Nigeria', area: 'Algebra',
      statement: 'Let (a_n)_{n≥1} be a sequence of positive real numbers such that (a_{n+1})² + a_n a_{n+2} ≤ a_n + a_{n+2} for all positive integers n. Show that a_{2022} ≤ 1.',
      answer: 'Proof: a_{2022} ≤ 1.',
      hints: ['Move the terms to rewrite the hypothesis as (a_{n+1})² − 1 ≤ (1 − a_n)(a_{n+2} − 1).',
        'Suppose two consecutive terms after a_1 and a_2 are both greater than 1; compare (a_{n+1})² − 1 with (a_{n+2})² − 1 and with the same inequality at n + 1.',
        'Look at the inequality at n = 2021 and use positivity to see what happens if a_{2022} > 1.'],
      rubric: [
        { label: 'Rearranges to (a_{n+1})²−1 ≤ (1−a_n)(a_{n+2}−1)', any: ['(a_{n+1})² − 1', '(a_{n+1})^2 - 1', '(1 − a_n)', '(1 - a_n)'] },
        { label: 'Shows two consecutive terms greater than 1 give a contradiction', any: ['two consecutive terms', 'contradiction', '(a_{n+2})² − 1', '(a_{n+2})^2 - 1'] },
        { label: 'Rules out a_{2022} > 1 using the neighbours and positivity', any: ['a_{2022} > 1', 'a_2022 > 1', 'a_2021 ≤ 1', 'a_{2021} ≤ 1'] }
      ],
      model: 'OnTask worked outline (not the official solution): Rearranging gives (a_{n+1})² − 1 ≤ (1 − a_n)(a_{n+2} − 1). Suppose two consecutive terms a_{n+1} and a_{n+2} are both greater than 1. Then the right side is positive, so 1 − a_n > 0, and (a_{n+1})² − 1 < (a_{n+2} + 1)(a_{n+2} − 1) = (a_{n+2})² − 1. Applying the inequality at n + 1 and using a_{n+1} > 1 gives (a_{n+2})² − 1 < (a_{n+1})² − 1, a contradiction. Therefore no two consecutive terms after a_1, a_2 can both exceed 1. If a_{2022} > 1, then a_{2021} ≤ 1 and a_{2023} ≤ 1; since all terms are positive, the rewritten inequality gives 0 < (a_{2022})² − 1 ≤ (1 − a_{2021})(a_{2023} − 1) ≤ 0, a contradiction. Hence a_{2022} ≤ 1.',
      reteach: 'Rewrite the inequality with 1 on each side. Test what happens if two consecutive terms after the first pair are both above 1.'
    }),

    /* ---------------- COMBINATORICS (3) ---------------- */
    p({
      id: 'sl20-c1', year: 2020, code: 'C1', proposer: 'United Kingdom', area: 'Combinatorics',
      statement: 'Let n be a positive integer. Find the number of permutations a_1, a_2, ..., a_n of the sequence 1, 2, ..., n satisfying a_1 ≤ 2a_2 ≤ 3a_3 ≤ ... ≤ n a_n. (Give the answer using Fibonacci numbers F_k with F_1 = F_2 = 1.)',
      answer: 'F_{n+1}, where F_1 = F_2 = 1.',
      hints: ['Find where the largest entry n can sit in a valid permutation. Test n = 1, 2, 3 to spot a pattern.',
        'Show that either a_n = n, or a_{n−1} = n and a_n = n−1. If n appeared earlier than position n−1, too many large entries would be forced after it.',
        'Delete the last one or two positions and compare the two resulting families with P_{n−1} and P_{n−2}.'],
      rubric: [
        { label: 'Proves n is last or is in position n−1 with n−1 last', any: ['a_n = n', 'a_{n−1} = n', 'position n−1', 'position n − 1', 'a_n = n−1', 'a_n = n − 1'] },
        { label: 'Splits into two cases and gets the recurrence P_n = P_{n−1} + P_{n−2}', any: ['P_n = P_{n−1} + P_{n−2}', 'P_n = P_{n-1} + P_{n-2}', 'P_{n−1}', 'P_{n−2}', 'recurrence'] },
        { label: 'Checks the base cases and concludes the Fibonacci answer', any: ['P_1 = 1', 'P_2 = 2', 'F_{n+1}', 'Fibonacci'] }
      ],
      model: 'OnTask worked outline (not the official solution): Let P_n be the number of valid permutations. Directly P_1 = 1 and P_2 = 2. For n ≥ 3 let a_k = n. If k ≤ n−2, then for each i with k < i < n the inequality k n ≤ i a_i gives a_i > k, and the final inequality also gives a_n > k. That forces n−k+1 distinct entries greater than k among only n−k possible values, a contradiction. Hence either k = n, so a_n = n, or k = n−1, and then the last inequality forces a_n = n−1. In the first case the first n−1 entries form any valid permutation, giving P_{n−1}; in the second case the first n−2 entries form a valid permutation, giving P_{n−2}. Therefore P_n = P_{n−1} + P_{n−2} with P_1 = 1, P_2 = 2, so P_n = F_{n+1}.',
      reteach: 'Look at the position of n. Test small n, then show n must be last or just before the last entry and get a recurrence.'
    }),
    p({
      id: 'sl21-c1', year: 2021, code: 'C1', proposer: 'Not listed in the official PDF', area: 'Combinatorics',
      statement: 'Let S be an infinite set of positive integers such that there exist four pairwise distinct a, b, c, d in S with gcd(a, b) ≠ gcd(c, d). Prove that there exist three pairwise distinct x, y, z in S such that gcd(x, y) = gcd(y, z) ≠ gcd(z, x).',
      answer: 'Proof: such three distinct elements x, y, z always exist.',
      hints: ['Find an element of S whose gcds with other elements of S take at least two different values.',
        'An integer has only finitely many divisors, so infinitely many elements of S share the same gcd with that element. Choose one element with a different gcd.',
        'Among the infinitely many elements sharing a gcd with the first element, pick two with the same gcd with the third element and compare the three pairwise gcds.'],
      rubric: [
        { label: 'Finds an element alpha and an infinite subset B with constant gcd d to alpha', any: ['infinite subset', 'infinitely many', 'gcd(alpha, beta) = d', 'finitely many divisors'] },
        { label: 'Chooses gamma with gcd(alpha, gamma) ≠ d and two elements with equal gcd to gamma', any: ['gamma', 'gamma in S', 'gcd(alpha, gamma)', 'beta1, beta2', 'equal gcd'] },
        { label: 'Splits into d = d1 and d ≠ d1 to get three distinct elements with two equal gcds and one different', any: ['d = d1', 'd ≠ d1', 'd is not d1', 'three pairwise distinct', 'one different gcd'] }
      ],
      model: 'OnTask worked outline (not the official solution): From the hypothesis choose alpha in S whose gcds with other elements of S take at least two distinct values. Since alpha has finitely many divisors, one value d occurs for an infinite subset B of S: gcd(alpha, beta) = d for infinitely many beta. Choose gamma in S with gcd(alpha, gamma) ≠ d. The infinitely many beta in B have only finitely many possible values of gcd(beta, gamma), so pick two distinct beta1, beta2 in B with gcd(beta1, gamma) = gcd(beta2, gamma) = d1. If d = d1, then alpha, beta1 and gamma have gcd(alpha, beta1) = gcd(beta1, gamma) = d and gcd(alpha, gamma) ≠ d. If d is not d1, then beta1, beta2 together with one of alpha or gamma give two equal gcds and one different gcd: either gcd(beta1, beta2) ≠ d gives beta1, beta2, alpha, or gcd(beta1, beta2) ≠ d1 gives beta1, beta2, gamma. Therefore the required three pairwise distinct elements exist.',
      reteach: 'Pick an element with two different gcd values, use pigeonhole on its finitely many divisors, then compare two elements that have the same gcd with a third.'
    }),
    p({
      id: 'sl22-c1', year: 2022, code: 'C1', proposer: 'Czech Republic', area: 'Combinatorics',
      statement: 'A ±1-sequence is a sequence of 2022 numbers a_1, ..., a_2022, each equal to +1 or −1. Determine the largest C so that, for any ±1-sequence, there exists an integer k and indices 1 ≤ t_1 < ... < t_k ≤ 2022 so that t_{i+1} − t_i ≤ 2 for all i, and |sum_{i=1}^k a_{t_i}| ≥ C.',
      answer: 'C = 506.',
      hints: ['First prove a lower bound: choose the sign that appears at least 1011 times and build a subsequence with gaps at most 2 that includes all those terms.',
        'Whenever you skip a term, the following term must be included to keep gaps at most 2. Count how many opposite signs can be forced into the subsequence.',
        'For sharpness, make a sequence of alternating blocks of pairs and show any admissible subsequence has absolute sum at most your lower bound.'],
      rubric: [
        { label: 'Chooses the majority sign and builds an admissible subsequence including all its terms', any: ['majority', '1011', 'all +1', 'all −1', 'gaps at most 2'] },
        { label: 'Bounds opposite signs at 505 and obtains lower bound 506', any: ['505', '506', 'at least 506'] },
        { label: 'Proves an upper bound with a block sequence so C ≤ 506', any: ['block', 'upper bound', 'C ≤ 506', 'C = 506', 'at most 506'] }
      ],
      model: 'OnTask worked outline (not the official solution): Without loss of generality at least 1011 terms equal +1. Build a subsequence from left to right that includes every +1 and, after a skipped term, includes the next term so gaps stay at most 2. Every included −1 is paired with a skipped −1 immediately before it, so at most floor(1011/2) = 505 minus ones can be included. Hence the sum is at least 1011 − 505 = 506. For sharpness consider 1012 blocks: the end blocks contain one −1 and one +1, and the 1010 interior blocks alternate pairs (+1, +1) and (−1, −1). Any admissible subsequence that takes terms from k positive blocks must include at least one −1 from each of the k−1 negative blocks between them, and each positive block contributes at most 2, so its sum is at most 2k − (k−1) = k + 1; when k = 506 one end block contributes only 1, giving at most 506, and for k < 506 the sum is smaller. Thus no admissible subsequence exceeds 506 in absolute value. Combined with the lower bound, C = 506.',
      reteach: 'Take the majority sign. Include all of its terms and only include an opposite sign when the gap rule forces it; count forced opposite signs.'
    }),

    /* ---------------- GEOMETRY (3) ---------------- */
    p({
      id: 'sl20-g1', year: 2020, code: 'G1', proposer: 'Luxembourg', area: 'Geometry',
      statement: 'Let ABC be an isosceles triangle with BC = CA, and let D be a point inside side AB such that AD < DB. Let P and Q be points inside sides BC and CA, respectively, such that ∠DPB = ∠DQA = 90°. Let the perpendicular bisector of PQ meet segment CQ at E, and let the circumcircles of triangles ABC and CPQ meet again at F, different from C. Suppose that P, E, F are collinear. Prove that ∠ACB = 90°.',
      answer: 'Proof: ∠ACB = 90°.',
      hints: ['Use the right angles at P and Q to find a circle through C, D, P, Q with CD as diameter.',
        'The perpendicular bisector of PQ is an axis of symmetry of circle CPQ; use P, E, F collinear to see that it also relates C and F.',
        'Let M be the midpoint of AB. Show both M and the circumcentre O of ABC lie on that perpendicular bisector, so O = M.'],
      rubric: [
        { label: 'Shows C, D, P, Q are concyclic with CD as diameter', any: ['CD is a diameter', 'CD as diameter', 'concyclic', 'passes through D'] },
        { label: 'Uses reflection in the perpendicular bisector of PQ to link C and F', any: ['C and F', 'symmetric', 'perpendicular bisector of PQ', 'reflection'] },
        { label: 'Shows both M and the circumcentre O lie on that line, so M = O', any: ['midpoint M', 'midpoint of AB', 'circumcentre', 'M = O'] },
        { label: 'Concludes ∠ACB = 90°', any: ['∠ACB = 90', 'ACB = 90', '90°', 'right angle'] }
      ],
      model: 'OnTask worked outline (not the official solution): Since ∠DPB = ∠DQA = 90°, the points C, D, P, Q lie on a circle with CD as diameter. Let ℓ be the perpendicular bisector of PQ. Reflection in ℓ is a symmetry of the circle through C, D, P, Q and swaps chords CQ and FP; because P, E, F are collinear with E on ℓ, this reflection swaps C and F. Therefore ℓ is the perpendicular bisector of CF. Let M be the midpoint of AB. Because AC = BC, both M and the circumcentre O of ABC lie on the perpendicular bisector of AB, and CM is perpendicular to AB; thus O and M lie on CM. The circle CDPQ also contains M since CM is perpendicular to DM, and ∠ACM = ∠BCM gives chords MP = MQ; therefore ℓ passes through M. Both O and M lie on ℓ and on CM, so M = O. The circumcentre of ABC is the midpoint of AB, so AB is a diameter and ∠ACB = 90°.',
      reteach: 'Find the circle with CD as diameter. Then use the perpendicular bisector of PQ as a symmetry axis and locate both the midpoint of AB and the circumcentre of ABC on it.'
    }),
    p({
      id: 'sl21-g1', year: 2021, code: 'G1', proposer: 'Not listed in the official PDF', area: 'Geometry',
      statement: 'Let ABCD be a parallelogram such that AC = BC. A point P is chosen on the extension of segment AB beyond B. The circumcircle of triangle ACD meets the segment PD again at Q, and the circumcircle of triangle APQ meets the segment PC again at R. Prove that the lines CD, AQ and BR are concurrent.',
      answer: 'Proof: CD, AQ and BR are concurrent.',
      hints: ['Use AC = BC = AD and AB ∥ CD to chase angles between triangle ABC, triangle ACD and the cyclic quadrilaterals.',
        'Show that A, B, C, R are concyclic using the circles APRQ and AQCD.',
        'Let X be the intersection of AQ with CD. Prove C, Q, R, X are concyclic, then chase angles to show B, R, X are collinear.'],
      rubric: [
        { label: 'Shows A, B, C, R are concyclic by angle chase', any: ['A, B, C, R', 'A,B,C,R', 'cyclic', '∠CRA'] },
        { label: 'Defines X = AQ ∩ CD and shows C, Q, R, X are concyclic', any: ['X = AQ', 'AQ ∩ CD', 'AQ ∩', 'C, Q, R, X', 'C,Q,R,X'] },
        { label: 'Angle chase proves B, R, X are collinear, so CD, AQ, BR are concurrent', any: ['B, R, X', 'B,R,X', 'collinear', 'concurrent'] }
      ],
      model: 'OnTask worked outline (not the official solution): Because AC = BC = AD, triangle ABC is isosceles and ∠ABC = ∠BAC; also AB ∥ CD gives ∠BAC = ∠ACD = ∠ADC, so these angles are equal. Since APRQ and AQCD are cyclic, ∠CRA = 180° − ∠ARP = 180° − ∠AQP = ∠DQA = ∠DCA = ∠CBA; therefore A, B, C, R lie on a circle. Let X be the intersection of AQ with CD. From the circle APRQ, ∠RQX = 180° − ∠AQR = ∠RPA = ∠RCX because AB ∥ CD; hence C, Q, R, X are concyclic. Using the circles CQRX and ABCR, ∠XRC = ∠XQC = 180° − ∠CQA = ∠ADC = ∠BAC = 180° − ∠CRB, so ∠XRC + ∠CRB = 180°. Therefore X, R, B are collinear, and since X lies on AQ and CD, the lines CD, AQ and BR are concurrent at X.',
      reteach: 'Start with the equal angles from AC = BC = AD. Find the cyclic quadrilateral A, B, C, R, then let X = AQ ∩ CD and show X, R, B are collinear.'
    }),
    p({
      id: 'sl22-g2', year: 2022, code: 'G2', proposer: 'Netherlands', area: 'Geometry',
      statement: 'In the acute-angled triangle ABC, the point F is the foot of the altitude from A, and P is a point on the segment AF. The lines through P parallel to AC and AB meet BC at D and E, respectively. Points X ≠ A and Y ≠ A lie on the circles ABD and ACE, respectively, such that DA = DX and EA = EY. Prove that B, C, X and Y are concyclic.',
      answer: 'Proof: B, C, X and Y are concyclic.',
      hints: ['Let A′ be the intersection of BX and CY. Show that A′ is the reflection of A in line BC of the triangle, so A, F, A′ are collinear.',
        'From DA = DX and EA = EY, show BX and CY are the reflections of BA and CA in BC, using the circles ABD and ACE.',
        'Use the parallels PD ∥ AC and PE ∥ AB to get equal ratios and show F has equal powers with respect to circles ABDX and ACEY; then apply power of a point at A′.'],
      rubric: [
        { label: 'Shows BX and CY are reflections of BA and CA in BC, so A′ is the reflection of A', any: ['reflection of A', 'reflection', 'A′', "A'", 'reflection of BA'] },
        { label: 'Uses the parallels to show F has equal powers with respect to circles ABDX and ACEY', any: ['FD · FB = FE · FC', 'FD*FB', 'FD/FC', 'equal powers'] },
        { label: 'Applies power of a point at A′ to conclude B, C, X, Y are concyclic', any: ['power of a point', 'A′B · A′X', "A'B · A'X", 'concyclic'] }
      ],
      model: "OnTask worked outline (not the official solution): Let A′ be the intersection of BX and CY. From DA = DX in the circle ABDX, point D bisects an arc AX, so BC is the internal or external angle bisector at B; therefore BX is the reflection of BA in BC. Similarly, CY is the reflection of CA in BC, and because A, F, A′ are collinear perpendicular to BC, A′ is the reflection of A in BC. Since PD ∥ AC and PE ∥ AB, the ratios FD/FC = FP/FA = FE/FB give FD · FB = FE · FC, so F has equal powers with respect to circles ABDX and ACEY; hence F lies on their radical axis and A′ also lies on that radical axis. Thus power of a point at A′ gives A′B · A′X = A′C · A′Y, which means A′ lies on the radical axis of the circle through B, C, X and the circle through B, C, Y; therefore B, C, X, Y are concyclic.",
      reteach: 'Reflect A in BC to A′. Show BX and CY are the reflected lines, so A′ lies on both; then use the parallels through P to show F has equal powers for the two circles.'
    }),

    /* ---------------- NUMBER THEORY (3) ---------------- */
    p({
      id: 'sl21-n1', year: 2021, code: 'N1', proposer: 'Not listed in the official PDF', area: 'Number theory',
      statement: 'Determine all integers n ≥ 1 for which there exists a pair of positive integers (a, b) such that no cube of a prime divides a² + b + 3 and (ab + 3b + 8)/(a² + b + 3) = n.',
      answer: 'Only n = 2.',
      hints: ['Let D = a² + b + 3. Rewrite the numerator modulo D; use b ≡ −a² − 3 to simplify it.',
        'The cube-free condition on D means that if D divides a cube (a + 1)³, then D divides (a + 1)².',
        'Compare 0 < (a + 1)² with 2D to force D = (a + 1)², then find b and n.'],
      rubric: [
        { label: 'Shows the numerator is congruent to −(a + 1)³ modulo D', any: ['(a + 1)³', '(a + 1)^3', '−(a + 1)', '-(a + 1)', 'modulo'] },
        { label: 'Uses the cube-free condition to get D divides (a + 1)²', any: ['cube-free', 'no prime cube', 'divides (a + 1)²', 'divides (a + 1)^2'] },
        { label: 'Forces (a + 1)² = D, b = 2(a − 1), and n = 2, with a valid example', any: ['b = 2(a − 1)', 'b = 2(a - 1)', 'n = 2', '(a + 1)² ='] }
      ],
      model: 'OnTask worked outline (not the official solution): Let D = a² + b + 3. Modulo D we have b ≡ −a² − 3, so ab + 3b + 8 ≡ −a³ − 3a² − 3a − 1 = −(a + 1)³. Since no prime cube divides D, if D divides (a + 1)³ then D divides (a + 1)². Because b is positive, 0 < (a + 1)² < 2D, so D must equal (a + 1)². Expanding gives a² + 2a + 1 = a² + b + 3, hence b = 2(a − 1), and then the fraction equals 2 for every a > 1. Therefore the only possible integer is n = 2; choosing a = 2 and b = 2 gives D = 9, which has no prime cube divisor, and n = 2.',
      reteach: 'Work modulo a² + b + 3 and rewrite the numerator as a cube. Use the condition that no prime cube divides the denominator.'
    }),
    p({
      id: 'sl22-n1', year: 2022, code: 'N1', proposer: 'Cyprus', area: 'Number theory',
      statement: 'A number is called Norwegian if it has three distinct positive divisors whose sum is equal to 2022. Determine the smallest Norwegian number. (The total number of positive divisors of a Norwegian number is allowed to be larger than 3.)',
      answer: '1344',
      hints: ['Look for a small number N with three divisors N/a < N/b < N/c summing to 2022; start by testing tiny values of a.',
        'Suppose a smaller N works, write the divisors as N/a, N/b, N/c with a < b < c, and use 2022 = N(1/a + 1/b + 1/c) to bound 1/a + 1/b + 1/c from below.',
        'Show a must be 1 and b < 4, then test b = 2 and b = 3; use divisibility by primes to rule out the remaining small cases.'],
      rubric: [
        { label: 'Gives a valid triple of distinct divisors summing to 2022 for 1344', any: ['6, 672', '6 + 672', '1344', '2022'] },
        { label: 'Assumes N < 1344 and derives a = 1 and b < 4', any: ['a = 1', 'b < 4', '1/a + 1/b', '337/224'] },
        { label: 'Rules out the remaining cases using divisibility by primes', any: ['b = 3', 'b = 2', 'divides', 'divisibility', 'prime', 'contradiction'] }
      ],
      model: 'OnTask worked outline (not the official solution): Observe that 6, 672 and 1344 are distinct divisors of 1344 and 6 + 672 + 1344 = 2022, so 1344 is Norwegian. Suppose for contradiction that N < 1344 is Norwegian, and write three such divisors as N/a, N/b, N/c with a < b < c. Then 2022 = N(1/a + 1/b + 1/c) < 1344(1/a + 1/b + 1/c), so 1/a + 1/b + 1/c > 2022/1344 = 337/224 > 3/2. If a ≥ 2 then 1/a + 1/b + 1/c ≤ 1/2 + 1/3 + 1/4 = 13/12 < 3/2, so a = 1. Similarly b < 4; hence b = 2 or b = 3. For b = 3 the bound forces c = 4 or 5, but then 2022 = N(19/12) or N(23/15), impossible since 19 and 23 do not divide 2022. For b = 2, the relation (3c + 2)N = 4044c and coprimality force 3c + 2 to divide 8088; checking these cases gives no N < 1344. Therefore no smaller Norwegian number exists and the smallest is 1344.',
      reteach: 'Write the three divisors as N/a, N/b, N/c with a < b < c. Bound the reciprocal sum above 3/2 to restrict a and b, then use prime divisibility.'
    }),
    p({
      id: 'sl22-n4', year: 2022, code: 'N4', proposer: 'Belgium', area: 'Number theory',
      statement: 'Find all triples of positive integers (a, b, p) with p prime and a^p = b! + p.',
      answer: '(a, b, p) = (2, 2, 2) and (3, 4, 3).',
      hints: ['Check the small primes p = 2, 3 and 5 first, then split into the cases a < p, a = p and a > p.',
        'For a < p compare divisibility of a^p − p = b! by a and compare sizes; for a > p use divisibility by p and p² to bound b.',
        'In the case a = p, check p = 2 and p = 3 directly; for larger p compare the power of 2 dividing b! with the power of 2 dividing p^p − p.'],
      rubric: [
        { label: 'Rules out a < p and a > p using divisibility and size arguments', any: ['a < p', 'a > p', 'divisibility', 'contradiction'] },
        { label: 'Handles a = p and finds the two small solutions', any: ['a = p', '(2, 2, 2)', '(3, 4, 3)', 'p = 2', 'p = 3'] },
        { label: 'Shows no solution for p ≥ 5 using 2-adic valuation/LTE', any: ['p ≥ 5', 'p >= 5', 'power of 2', 'v2', 'LTE', '2-adic'] }
      ],
      model: 'OnTask worked outline (not the official solution): Clearly a > 1. If a < p, then a divides a^p − p = b! when a ≤ b, forcing a | p, impossible; if a > b then b! ≤ a! < a^p − p, also impossible. If a > p, then b! = a^p − p > p^p − p ≥ p!, so b > p; hence p divides a^p, so p divides a and a^p − p = b! is divisible by p² unless b < 2p. Writing a = pk with k < p gives k | p, impossible, while a ≥ p² makes a^p too large compared with (2p − 1)! + p. Thus a > p is impossible. Therefore a = p, so b! = p^p − p. For p = 2 this gives b! = 2, so (a, b, p) = (2, 2, 2); for p = 3, b! = 24, so (a, b, p) = (3, 4, 3). For p ≥ 5, b! = p(p^{p−1} − 1) > p! forces b ≥ p + 1; the official solution compares the power of 2 dividing b! with the 2-adic valuation of p^p − p (using LTE) and gets a contradiction. Hence the only triples are (2, 2, 2) and (3, 4, 3).',
      reteach: 'Split by whether a is less than, equal to or greater than p. Compare divisibility of a^p − p = b! and then check small p directly.'
    })
  ];

  const GROUPS = [
    {
      id: 'imo-sl-extra-algebra', title: 'Extra IMO Shortlist algebra (2020–2022)', band: 'EXTRA-ALG',
      areaLabel: 'Algebra',
      summary: 'Three more real IMO Shortlist algebra problems from 2020–2022: an AM-GM minimum with a constraint, a floor-sum table classification and a positive-sequence inequality.',
      codes: ['sl20-a3', 'sl21-a2', 'sl22-a1']
    },
    {
      id: 'imo-sl-extra-combinatorics', title: 'Extra IMO Shortlist combinatorics (2020–2022)', band: 'EXTRA-C',
      areaLabel: 'Combinatorics',
      summary: 'Three more real IMO Shortlist combinatorics problems from 2020–2022: a permutation inequality count, a gcd-colouring argument and a ±1 subsequence bound.',
      codes: ['sl20-c1', 'sl21-c1', 'sl22-c1']
    },
    {
      id: 'imo-sl-extra-geometry', title: 'Extra IMO Shortlist geometry (2020–2022)', band: 'EXTRA-G',
      areaLabel: 'Geometry',
      summary: 'Three more real IMO Shortlist geometry problems from 2020–2022: a right-angle consequence of a symmetric circle configuration, a parallelogram concurrency and a reflected-point concyclic proof.',
      codes: ['sl20-g1', 'sl21-g1', 'sl22-g2']
    },
    {
      id: 'imo-sl-extra-number-theory', title: 'Extra IMO Shortlist number theory (2020–2022)', band: 'EXTRA-N',
      areaLabel: 'Number theory',
      summary: 'Three more real IMO Shortlist number theory problems from 2020–2022: a cube-free denominator equation, the smallest Norwegian number and a prime-power/factorial Diophantine equation.',
      codes: ['sl21-n1', 'sl22-n1', 'sl22-n4']
    }
  ];

  function byId(id) { return PROBLEMS.find(function (x) { return x.id === id; }); }

  function proofQuestion(pb) {
    const prompt = 'Source: ' + pb.sourceLabel + ' — official statement and official solution: ' + pb.url + '\n\n' +
      pb.statement + '\n\nProof cycle: try this for 40–60% of your time before asking for any help. Write the full proof on the whiteboard. The rubric rows below are OnTask’s own, not the official mark scheme.';
    const q = written(prompt, pb.rubric, 2, pb.model, pb.model, pb.reteach, pb.hints[0] || 'Start by writing the definitions and testing a small case.');
    q.requiresReasoning = true;
    q.logicMinWords = 12;
    return q;
  }

  function proofStep(pb) {
    return {
      title: pb.sourceLabel + ' · ' + pb.area,
      teach: 'Proof cycle. Spend 40–60% of this problem’s time trying it before opening a hint: write down definitions, test a small case, and look for a structural relation. When ready, write the complete proof on the whiteboard. OnTask marks it against the written rubric below; missed rubric rows are saved and shown again later. Source: ' + pb.sourceLabel + ' (' + pb.url + '). The linked official PDF includes the official solution; the OnTask worked outline is our own, not the official solution.',
      example: 'Source record: ' + pb.sourceLabel + ' · proposer: ' + pb.proposer + ' · official PDF: ' + pb.url + ' · ' + pb.officialNote,
      question: proofQuestion(pb)
    };
  }

  const lessons = GROUPS.map(function (g) {
    const list = g.codes.map(byId);
    const steps = list.slice(0, 2).map(proofStep);
    return lesson({
      id: g.id, title: g.title, subject: 'Mathematics', category: 'maths', level: 'A',
      track: 'imo', unit: 'imo-shortlist-extra', unitTitle: 'Extra real IMO Shortlist bank (2020–2022)',
      topicKey: 'imo shortlist extra ' + g.areaLabel.toLowerCase() + ' real problems proof cycle',
      keywords: ['imo', 'shortlist', 'extra', g.areaLabel.toLowerCase(), 'proof', 'real problem', 'whiteboard', 'rubric', '2020', '2021', '2022'],
      estimatedMin: 90, minQuestions: 3, proofTrack: true, proofBand: g.band, sourceOnly: true,
      summary: g.summary + ' Real sourced statements from the official 2020–2022 IMO Shortlist PDFs, a full-proof whiteboard cycle and an OnTask rubric.',
      sourceNote: '3 real IMO Shortlist problems from the official 2020–2022 Shortlist PDFs (imo-official.org). Statements are official; OnTask worked outlines and rubrics are ours, not official mark schemes.',
      sourceUrl: list[list.length - 1].url,
      practicePrefix: '',
      glossary: [
        { term: 'IMO Shortlist', definition: 'The list of problems proposed for the International Mathematical Olympiad; official PDFs are published by the IMO after the next Olympiad.' },
        { term: 'Extra bank', definition: 'An OnTask grouping of more real Shortlist problems from 2020–2022, separate from the original P1–P6 bank.' },
        { term: 'Rubric row', definition: 'One proof milestone OnTask checks in your written answer. Missed rows are saved for spaced review.' },
        { term: 'Whiteboard proof', definition: 'A full written solution submitted on the lesson whiteboard and marked point by point against the rubric.' }
      ],
      steps: steps,
      recap: ['Real source: every problem is labelled with its IMO Shortlist year, code, proposer and official PDF link.',
        'Hints are hints only; the worked outline is OnTask-owned and appears only after your attempt.',
        'Proof cycle: try 40–60% before help; full whiteboard proof; missed rubric rows return later.'],
      final: proofQuestion(list[list.length - 1])
    });
  });
  lessons.PROBLEMS = PROBLEMS;
  lessons.GROUPS = GROUPS;
  return lessons;
});
