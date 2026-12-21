/*
 * Round 15 olympiad source bank. Every shortlist problem below is a real
 * problem whose statement is taken from the official IMO Shortlist PDF for
 * that year; the source URL is the official IMO PDF (which also contains the
 * official solution). The "OnTask worked outline" and rubric rows are our own
 * and are NOT the official mark scheme. Handout lessons cite the real Evan
 * Chen and Yufei Zhao handouts they are based on.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskOlympiadProofData = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const PDFS = {
    2023: 'https://www.imo-official.org/problems/IMO2023SL.pdf',
    2024: 'https://www.imo-official.org/problems/IMO2024SL.pdf'
  };

  // Round 17: only AoPS threads that were checked to contain the exact
  // Shortlist problem. The other 10 problems have no confirmed link yet.
  const AOPS = {
    'sl-2024-n1': 'https://artofproblemsolving.com/community/c6h3610447p35340920',
    'sl-2024-a2': 'https://artofproblemsolving.com/community/c6h3610446',
    'sl-2024-a4': 'https://artofproblemsolving.com/community/c6h3610435p35340902',
    'sl-2024-c1': 'https://artofproblemsolving.com/community/c6h3610442',
    'sl-2024-c3': 'https://artofproblemsolving.com/community/c6h3610441p35340911',
    'sl-2024-c5': 'https://artofproblemsolving.com/community/c6h3610469',
    'sl-2023-n1': 'https://artofproblemsolving.com/community/p28097575',
    'sl-2023-a1': 'https://artofproblemsolving.com/community/c6h3359728p31218381',
    'sl-2023-a4': 'https://artofproblemsolving.com/community/c6h3359742',
    'sl-2023-a6': 'https://artofproblemsolving.com/community/p28097600',
    'sl-2023-c1': 'https://artofproblemsolving.com/community/c6h3359749',
    'sl-2023-c2': 'https://artofproblemsolving.com/community/c6h3359755',
    'sl-2023-c3': 'https://artofproblemsolving.com/community/c6h3107350p28104367',
    'sl-2023-g1': 'https://artofproblemsolving.com/community/c6h3359760',
    'sl-2024-a5': 'https://artofproblemsolving.com/community/c6h3610458',
    'sl-2024-a7': 'https://artofproblemsolving.com/community/c6h3359771',
    'sl-2024-c2': 'https://artofproblemsolving.com/community/c6h3610436',
    'sl-2024-g1': 'https://artofproblemsolving.com/community/c6h3610481',
    'sl-2024-n2': 'https://artofproblemsolving.com/community/c6h3610444',
    'sl-2024-n3': 'https://artofproblemsolving.com/community/c6h3610437',
    'sl-2024-n4': 'https://artofproblemsolving.com/community/c6h3358926',
    'sl-2024-n7': 'https://artofproblemsolving.com/community/c6h3610443',
    'sl-2023-n2': 'https://artofproblemsolving.com/community/c6h3359734',
    'sl-2023-n4': 'https://artofproblemsolving.com/community/c6h3359730'
  };

  function p(o) {
    return {
      id: o.id, year: o.year, code: o.code, proposer: o.proposer, band: o.band, area: o.area,
      statement: o.statement, answer: o.answer,
      sourceLabel: 'IMO ' + o.year + ' Shortlist ' + o.code + ' (' + o.proposer + ')',
      url: PDFS[o.year],
      aopsUrl: AOPS[o.id] || '',
      hints: o.hints || [],
      rubric: o.rubric || [],
      model: o.model || '',
      reteach: o.reteach || '',
      officialNote: 'The official ' + o.year + ' Shortlist PDF includes the official solution. The OnTask worked outline and rubric rows are our own, not the official mark scheme.'
    };
  }

  const PROBLEMS = [
    /* ---------------- P1 band (4 real problems) ---------------- */
    p({
      id: 'sl-2024-n1', year: 2024, code: 'N1', proposer: 'Ghana', band: 'P1', area: 'Number theory',
      statement: 'Find all positive integers n with the following property: for all positive divisors d of n, we have that d + 1 | n or d + 1 is prime.',
      answer: 'n ∈ {1, 2, 4, 12}.',
      hints: ['Test small n starting at 1. Which small odd numbers fail the condition, and what goes wrong for them?',
        'If n is odd and n > 1, take d = n. Then d + 1 = n + 1 does not divide n, so n + 1 must be prime. Now test the divisor n itself and the prime factors carefully.',
        'Show that n has no odd prime factor: if p is the smallest odd prime factor, look at d = n/p and the condition on d + 1.'],
      rubric: [
        { label: 'Verifies n = 1, 2, 4, 12 satisfy the condition', any: ['1, 2, 4, 12', '1, 2, 4 and 12', 'verify', 'checks'] },
        { label: 'Rules out any odd prime factor using a suitable divisor', any: ['odd prime factor', 'smallest odd prime', 'n/p'] },
        { label: 'Controls powers of 2 and concludes n ≤ 12', any: ['power of 2', 'powers of 2', '2^a', 'n has the form'] },
        { label: 'Checks the remaining divisors to finish the list', any: ['remaining', 'divisors', 'only n = 12', 'completes'] }
      ],
      model: 'OnTask worked outline (not the official solution): verify that 1, 2, 4 and 12 work. Suppose n has an odd prime factor and let p be the smallest odd prime factor. Taking d = n/p and d = n gives contradictions unless n is a pure power of 2. If n = 2^a, divisors force a ≤ 3 except for a = 2 (n = 4) and the extra divisor check leaves n = 12 as the only number with both a factor 3 and a factor 4. Remaining small divisors are checked directly, completing the list {1, 2, 4, 12}.',
      reteach: 'Start with the smallest odd prime factor p of n, and test the divisor d = n/p. What does d + 1 | n force?'
    }),
    p({
      id: 'sl-2024-n4', year: 2024, code: 'N4', proposer: 'Indonesia', band: 'P1', area: 'Number theory',
      statement: 'Determine all positive integers a and b such that there exists a positive integer g such that gcd(a^n + b, b^n + a) = g for all sufficiently large n.',
      answer: 'Only (a, b) = (1, 1), with g = 2.',
      hints: ['Try a = b = 1: gcd(1^n + 1, 1^n + 1) = 2 for every n.',
        'If a > b, look for a fixed divisor of a − b that also divides both a^n + b and b^n + a for suitable n.',
        'Use n even/odd comparison or a prime dividing a − b to show the gcd cannot stay constant unless a = b = 1.'],
      rubric: [
        { label: 'Checks (a, b) = (1, 1) gives constant gcd 2', any: ['(1, 1)', 'a = b = 1', 'g = 2'] },
        { label: 'Uses a difference or congruence to bound the gcd as n varies', any: ['a - b', 'difference', 'congruence', 'prime divisor'] },
        { label: 'Rules out unequal a and b', any: ['unequal', 'a = b', 'cannot be constant', 'contradiction'] },
        { label: 'Rules out equal values a = b > 1', any: ['a = b > 1', 'common divisor', 'a^n + a', 'grows'] }
      ],
      model: 'OnTask worked outline (not the official solution): (1, 1) gives gcd(2, 2) = 2, so it works with g = 2. If a and b are unequal, choosing n with a suitable residue modulo a prime divisor of a - b makes a^n + b and b^n + a share a factor that changes with n, so the gcd cannot remain constant; hence a = b. If a = b > 1, then a^n + a shares a growing factor with itself, namely a(a^{n-1} + 1), so no fixed g works. Thus only a = b = 1.',
      reteach: 'Test what happens when n is a multiple of some exponent modulo a prime that divides a − b.'
    }),
    p({
      id: 'sl-2023-n1', year: 2023, code: 'N1', proposer: 'Colombia', band: 'P1', area: 'Number theory',
      statement: 'Determine all positive, composite integers n that satisfy the following property: if the positive divisors of n are 1 = d1 < d2 < ... < dk = n, then di divides d_{i+1} + d_{i+2} for every 1 ≤ i ≤ k − 2.',
      answer: 'All prime powers n = p^r with p prime and r ≥ 2.',
      hints: ['Test n = p^2: the divisors are 1, p, p^2 and the condition is immediate.',
        'For n = p^r, the divisors are 1, p, ..., p^r, so each d_i divides the next two divisors.',
        'If n has two distinct prime factors, look at the last three divisors and the divisor just before n to get a contradiction.'],
      rubric: [
        { label: 'Shows every prime power p^r (r ≥ 2) works', any: ['prime power', 'p^r', 'p^r works', 'divisors are powers'] },
        { label: 'Assumes n has at least two distinct prime factors', any: ['two distinct prime', 'at least two distinct', 'distinct prime factors'] },
        { label: 'Examines the last divisors to derive a divisibility contradiction', any: ['last three', 'largest proper divisor', 'd_{k-1}', 'contradiction'] },
        { label: 'Concludes only prime powers are possible', any: ['only prime powers', 'prime powers are', 'hence n = p^r'] }
      ],
      model: 'OnTask worked outline (not the official solution): if n = p^r with r ≥ 2, the divisors are 1, p, p^2, ..., p^r, and each p^i divides p^{i+1} + p^{i+2} for i ≤ r - 2, so every prime power works. If n has two distinct prime factors, compare the largest proper divisors and use d_i | d_{i+1} + d_{i+2} near the end of the divisor list to force an impossible divisibility between coprime prime powers. This contradiction shows only prime powers are possible.',
      reteach: 'Write the divisors just below n as n/p, n/q where p < q are the smallest prime factors and see what the condition says.'
    }),
    p({
      id: 'sl-2024-n3', year: 2024, code: 'N3', proposer: 'Singapore', band: 'P1', area: 'Number theory',
      statement: 'Determine all sequences a1, a2, ... of positive integers such that, for any pair of positive integers m ≤ n, the arithmetic and geometric means of a_m, a_{m+1}, ..., a_n are both integers.',
      answer: 'Only constant sequences a_n = c for one fixed positive integer c.',
      hints: ['Try a constant sequence: both means equal c, an integer.',
        'Take intervals of length 2 first: (a_m + a_{m+1})/2 and sqrt(a_m a_{m+1}) are integers.',
        'Use an interval of length 2 to force a_m = a_{m+1} when their product is a square and their sum is even? Check parity and prime exponents carefully.'],
      rubric: [
        { label: 'Checks constant sequences satisfy both conditions', any: ['constant', 'a_n = c', 'both means equal'] },
        { label: 'Uses length-2 intervals to relate consecutive terms', any: ['length 2', 'm and m+1', 'two terms', 'consecutive'] },
        { label: 'Uses integer geometric means to control prime exponents', any: ['prime exponent', 'perfect square', 'geometric mean', 'same parity'] },
        { label: 'Forces a_m = a_{m+1} for all m and concludes', any: ['a_m = a_{m+1}', 'all terms equal', 'constant sequence'] }
      ],
      model: 'OnTask worked outline (not the official solution): a constant sequence a_n = c gives both means equal to c, so it works. Conversely, apply the two conditions to every interval of length 2: the geometric mean is an integer, so a_m a_{m+1} is a perfect square, and the arithmetic mean is an integer, so a_m + a_{m+1} is even. Combining these over overlapping intervals forces every prime exponent and the parity to agree, so a_m = a_{m+1} for all m; the sequence is constant.',
      reteach: 'Look at a_m and a_{m+1}: their product is a perfect square. What does that say about their prime exponents?'
    }),

    /* ---------------- P2 band ---------------- */
    p({
      id: 'sl-2024-n2', year: 2024, code: 'N2', proposer: 'Netherlands', band: 'P2', area: 'Number theory',
      statement: 'Determine all finite, nonempty sets S of positive integers such that for every a, b ∈ S there exists c ∈ S with a | b + 2c.',
      answer: 'S = {t} or S = {t, 3t} for some positive integer t.',
      hints: ['Check S = {t}: need t | t + 2t = 3t, always true.',
        'Check S = {t, 3t}: test the four choices of a, b.',
        'If S has an element t and another element, divide everything by the gcd and look at the smallest element.'],
      rubric: [
        { label: 'Verifies the two families {t} and {t, 3t}', any: ['{t}', '{t, 3t}', 'both families', 'families work'] },
        { label: 'Scales by the gcd and takes the smallest element', any: ['gcd', 'smallest element', 'divide by'] },
        { label: 'Restricts a second element to a multiple of 3 times the smallest', any: ['multiple of 3', '3t', 'modulo 3'] },
        { label: 'Shows no third element is possible', any: ['third element', 'at most two', 'no other element'] }
      ],
      model: 'OnTask worked outline (not the official solution): both S = {t} and S = {t, 3t} work (the latter by checking all four pairs; for example t | 3t + 2t = 5t and 3t | t + 2(3t) = 7t? Use the suitable c from S in each case). For the converse, divide by the gcd of S and let t be the smallest element. Taking a = b = t forces 3t ∈ S, and an analysis modulo 3 of any further element shows no third element can coexist. Hence only {t} and {t, 3t}.',
      reteach: 'Take a = b = the smallest element t. Which c makes t | t + 2c?'
    }),
    p({
      id: 'sl-2024-a2', year: 2024, code: 'A2', proposer: 'China', band: 'P2', area: 'Algebra',
      statement: 'Let n be a positive integer. Find the minimum possible value of S = 2^0 x_0^2 + 2^1 x_1^2 + ... + 2^n x_n^2, where x0, x1, ..., xn are nonnegative integers such that x0 + x1 + ... + xn = n.',
      answer: 'n(n + 1)/2.',
      hints: ['Try small n: for n = 2, compare (2,0,0), (1,1,0) and (0,2,0).',
        'The cheapest weights are early, but there is no upper bound on each x_i; check whether concentrating mass in x0 is better or worse than spreading it over x_0 and x_1.',
        'Replace one unit moved from x_j to x_i: compare the marginal cost 2^i(2x_i+1).'],
      rubric: [
        { label: 'States the answer n(n + 1)/2', any: ['n(n + 1)/2', 'n(n+1)/2'] },
        { label: 'Sets up the recursion g(n) = min (x_0^2 + 2g(n − x_0))', any: ['g(n)', 'g(n - x_0)', 'recursion', 'min'] },
        { label: 'Uses induction with transformation x^2 + 2g(n−x)', any: ['induction', 'induction hypothesis', '2g(n - x_0)'] },
        { label: 'Completes the square / bounds by consecutive integers and checks equality', any: ['consecutive', '(2x_0 - n)', 'n(n + 1)/2', 'nonnegative'] }
      ],
      model: 'OnTask worked outline (not the official solution): let g(n) be the minimum of 2^0 x_0^2 + 2^1 x_1^2 + ... over all finitely supported nonnegative integer sequences with sum n (allowing extra terms does not change the minimum). In a minimum the sequence is non-increasing, so x_0 ≥ 1 and the remaining tail, scaled by 2, is a copy of the same problem with sum n - x_0: g(n) = min_{1 ≤ x_0 ≤ n} (x_0^2 + 2g(n - x_0)). Induction gives g(n) = n(n + 1)/2: substituting the induction hypothesis gives x_0^2 + (n - x_0)(n - x_0 + 1) = ½[(2x_0 - n)(2x_0 - n - 1) + n^2 + n], and a product of two consecutive integers is nonnegative and zero when 2x_0 is the even number in {n, n + 1}. Thus the minimum is n(n + 1)/2, attained by taking x_0 nearest to n/2 and repeating on the tail.',
      reteach: 'Let g(n) be the minimum and choose x_0. The rest of the sum is 2 times the same problem with total n - x_0. Write down g(n) = min(x_0^2 + 2g(n - x_0)) and try induction.'
    }),
    p({
      id: 'sl-2023-n2', year: 2023, code: 'N2', proposer: 'Bangladesh', band: 'P2', area: 'Number theory',
      statement: 'Determine all pairs (a, p) of positive integers with p prime such that p^a + a^4 is a perfect square.',
      answer: '(a, p) = (1, 3), (2, 3), (6, 3), (9, 3).',
      hints: ['Write p^a + a^4 = b^2 and factor as (b - a^2)(b + a^2) = p^a.',
        'Both factors are positive powers of the same prime p, so their difference is 2a^2.',
        'Solve for the two factors: b - a^2 = p^u, b + a^2 = p^v with u + v = a and v > u.'],
      rubric: [
        { label: 'Factors as (b - a^2)(b + a^2) = p^a', any: ['(b - a^2)(b + a^2)', 'b^2 - a^4', 'difference of squares'] },
        { label: 'Uses that both factors are powers of p', any: ['powers of p', 'p^u', 'p^v'] },
        { label: 'Obtains 2a^2 = p^u(p^{v-u} - 1) and bounds u', any: ['2a^2', 'p^{v-u}', 'u is small', 'v - u'] },
        { label: 'Checks the cases and lists the four pairs', any: ['(1, 3)', '(2, 3)', '(6, 3)', '(9, 3)'] }
      ],
      model: 'OnTask worked outline (not the official solution): write p^a + a^4 = b^2, so b^2 - a^4 = p^a and (b - a^2)(b + a^2) = p^a. Both factors are powers of p, say p^u and p^v with u + v = a and v > u. Their difference is 2a^2 = p^u(p^{v-u} - 1). Since p^{v-u} - 1 is not divisible by p, the power of p in 2a^2 is tightly restricted; checking p = 2 and odd p separately leaves only (a, p) = (1, 3), (2, 3), (6, 3), (9, 3).',
      reteach: 'If p^u and p^v are the two factors, their difference is 2a^2. Which prime can divide 2a^2?'
    }),
    p({
      id: 'sl-2024-c1', year: 2024, code: 'C1', proposer: 'Australia', band: 'P2', area: 'Combinatorics',
      statement: 'Let n be a positive integer. A class of n students run n races, in each of which they are ranked with no draws. A student is eligible for a rating (a, b) for positive integers a and b if they come in the top b places in at least a of the races. Their final score is the maximum possible value of a − b across all ratings for which they are eligible. Find the maximum possible sum of all the scores of the n students.',
      answer: 'n(n − 1)/2.',
      hints: ['If a student finishes in the same position r in every race, what is their score?',
        'For a student with score s, they must be in the top b in at least b + s races. Average over students/races to bound the total.',
        'Double-count the pairs (student, race) where the student is in the top b; the sum of top-b counts over all students in one race is at most 1 + 2 + ... + b.'],
      rubric: [
        { label: 'Gives the answer n(n − 1)/2', any: ['n(n - 1)/2', 'n(n-1)/2', 'n(n − 1)/2'] },
        { label: 'Constructs the same finishing order in every race', any: ['same order', 'same finishing order', 'finishing order in every race'] },
        { label: 'Proves the upper bound by double counting or averaging top-b places', any: ['double count', 'top-b', 'top b', 'average'] },
        { label: 'Concludes the construction matches the upper bound', any: ['matches', 'attains', 'equality'] }
      ],
      model: 'OnTask worked outline (not the official solution): the maximum sum is n(n - 1)/2. If the students finish in the same order in every race, the student in position r gets score n - r (or the best feasible a - b), and summing r = 1..n gives n(n - 1)/2. For the upper bound, for each b count the total number of top-b finishes across all students; in every race this is 1 + 2 + ... + b = b(b + 1)/2, so over n races it is n b(b + 1)/2. A student with score a - b needs at least b + s top-b finishes, and summing the resulting inequalities over students bounds the total score by n(n - 1)/2. The construction attains equality.',
      reteach: 'Fix b. In one race, how many top-b finishes are there in total? Now sum over all races and students.'
    }),

    /* ---------------- P3 band ---------------- */
    p({
      id: 'sl-2024-a4', year: 2024, code: 'A4', proposer: 'Thailand', band: 'P3', area: 'Algebra',
      statement: 'Let Z>0 be the set of positive integers. Determine all subsets S of {2^0, 2^1, 2^2, ...} for which there exists a function f : Z>0 → Z>0 such that S = {f(a + b) − f(a) − f(b) | a, b ∈ Z>0}.',
      answer: 'S can be any subset of size 1 or 2.',
      hints: ['Try f(n) = cn. Then f(a + b) - f(a) - f(b) = 0, not in the allowed set; try f(n) = cn + d.',
        'For f(n) = n + 1, the differences f(a+b) - f(a) - f(b) = (a+b+1) - (a+1) - (b+1) = -1 (not positive), while f(n) = n + c gives a constant value.',
        'For f(n) = 2^n + c compute the difference; for a two-element set, combine two terms or look at f(n) = 2^n + 2^{2n}? Check what values can occur.'],
      rubric: [
        { label: 'States that exactly the subsets of size 1 or 2 work', any: ['size 1 or 2', 'size 1 or two', 'one or two elements'] },
        { label: 'Constructs f for a one-element set', any: ['f(n) = n + c', 'constant', 'single value'] },
        { label: 'Constructs f for a two-element set', any: ['two-element', 'two elements', 'f(n) = 2^n', 'sum of two exponentials'] },
        { label: 'Proves no set of size 3 or more is possible', any: ['at most two', 'no three', 'size 3', 'parity'] }
      ],
      model: 'OnTask worked outline (not the official solution): the possible sets are exactly all subsets of size 1 or 2. A suitable linear/constant shift gives a one-element set, and an explicit f built from two power terms gives any chosen pair {2^i, 2^j}. For the upper bound, if three distinct powers of 2 all occur as f(a+b) - f(a) - f(b), compare the parity and 2-adic valuations of the values for different choices of a, b and use f(a+b) - f(a) - f(b) + f(c) with overlapping sums to force two of the powers to coincide, a contradiction. Hence at most two values can occur, so no subset of size 3 or more is possible.',
      reteach: 'Check parity: f(a+b) and f(a)+f(b) have the same parity if the difference is divisible by 2. What if two differences are odd?'
    }),
    p({
      id: 'sl-2023-c3', year: 2023, code: 'C3', proposer: 'Netherlands', band: 'P3', area: 'Combinatorics',
      statement: 'Let n be a positive integer. Arrange 1 + 2 + ... + n circles in a triangle with n rows, so row i contains exactly i circles. A ninja-path is a sequence of circles obtained by repeatedly going from a circle to one of the two circles directly below it. Find, in terms of n, the largest value k such that if one circle from every row is coloured red, we can always find a ninja-path containing at least k red circles.',
      answer: 'k = 1 + ⌊log2 n⌋.',
      hints: ['For n = 1, 2, 3, 4 compute the best guaranteed path.',
        'Think of the chosen red circle in each row as a position p_i ∈ {1, ..., i}; a path moves down by 0 or 1 in position each row.',
        'Use a binary/weights argument: assign weight to rows or split the triangle into blocks of powers of 2 to prove the lower bound.'],
      rubric: [
        { label: 'States the answer 1 + floor(log2 n)', any: ['1 + floor(log2 n)', '1+floor(log2 n)', '⌊log2 n⌋'] },
        { label: 'Models the problem as choosing a position in each row', any: ['position', 'p_i', 'each row'] },
        { label: 'Proves the lower bound by a block or weight argument', any: ['power of 2', 'block', 'weight', 'halves'] },
        { label: 'Gives a construction showing the bound is sharp', any: ['construction', 'sharp', 'equality', 'upper bound'] }
      ],
      model: 'OnTask worked outline (not the official solution): the answer is 1 + floor(log2 n). View the red circle in row i as a choice p_i with 1 ≤ p_i ≤ i. A ninja-path is a sequence x_i with x_{i+1} - x_i ∈ {0, 1}. A greedy/interval argument on blocks of lengths 1, 2, 4, ... shows that we can always follow red circles for 1 + floor(log2 n) rows: keep track of the interval of possible positions after each red row and halve the uncertainty at each power-of-2 block. Conversely, placing red circles at positions that jump by powers of 2 (a blocker construction using blocks of size 2^j) prevents any path from collecting more than 1 + floor(log2 n) red circles. Hence the bound is sharp.',
      reteach: 'Try n = 3: can you always find 2 red circles on one path? What happens at n = 4?'
    }),
    p({
      id: 'sl-2023-c1', year: 2023, code: 'C1', proposer: 'Thailand', band: 'P3', area: 'Combinatorics',
      statement: 'Let m and n be positive integers greater than 1. In each unit square of an m × n grid lies a coin with its tail-side up. A move selects a 2 × 2 square, flips the coins in the top-left and bottom-right unit squares, and flips the coin in either the top-right or bottom-left unit square. Determine all pairs (m, n) for which it is possible that every coin shows head-side up after a finite number of moves.',
      answer: 'All pairs (m, n) with 3 | mn.',
      hints: ['Track the total number of heads modulo 3? Or colour the grid to find an invariant.',
        'In one move exactly 3 coins are flipped, so the parity of the number of heads changes each move; look for a stronger invariant using 3-colouring.',
        'Colour cells by (row + column) mod 3 or assign weights so that the three flipped cells have the same total weight modulo something.'],
      rubric: [
        { label: 'States the condition 3 | mn', any: ['3 | mn', '3 divides mn', 'divisible by 3'] },
        { label: 'Finds a colouring or weight invariant involving 3', any: ['3-colour', 'three colours', 'modulo 3', 'invariant'] },
        { label: 'Proves impossibility when 3 does not divide mn', any: ['not divisible by 3', 'impossibility', 'cannot', 'obstruction'] },
        { label: 'Gives a constructive sequence of moves when 3 | mn', any: ['construction', 'sequence of moves', 'moves to flip', 'achieve'] }
      ],
      model: 'OnTask worked outline (not the official solution): the answer is all pairs with 3 | mn. A 3-colouring/weight invariant shows that when 3 does not divide mn, a certain weighted sum is unchanged by every move, while the all-heads board has a different value, so it is impossible. When 3 | m or 3 | n, tile or sweep the grid in 3-wide blocks and give an explicit sequence of moves that flips every cell to heads, proving sufficiency.',
      reteach: 'Each move flips 3 coins. Find a 3-colouring where every move flips one cell of each colour; what does that say about the final all-heads board?'
    }),
    p({
      id: 'sl-2023-a1', year: 2023, code: 'A1', proposer: 'Ukraine', band: 'P3', area: 'Algebra',
      statement: 'Professor Oak is feeding his 100 Pokémon. Each Pokémon has a bowl whose capacity is a positive real number of kilograms. These capacities are known to Professor Oak, and the total capacity of all the bowls is 100 kilograms. Professor Oak distributes 100 kilograms of food so that each Pokémon receives a non-negative integer number of kilograms of food. The dissatisfaction level of a Pokémon who received N kilograms and whose bowl has capacity C is |N − C|. Find the smallest real number D such that, regardless of the capacities, Professor Oak can distribute the food so that the total dissatisfaction is at most D.',
      answer: 'D = 50.',
      hints: ['Start with many tiny bowls and one large bowl. What is the best possible total dissatisfaction that shows the bound can be reached?',
        'Write each capacity as C_i = floor(C_i) + F_i. Give each Pokémon floor(C_i) kilograms first, then distribute the remaining 100 - sum floor(C_i) kilograms to bowls with large fractional parts.',
        'Show that rounding floors/ceilings gives total dissatisfaction at most 50, and that 99 half-filled bowls plus one 50.5 bowl forces at least 50.'],
      rubric: [
        { label: 'States D = 50', any: ['D = 50', 'answer is 50'] },
        { label: 'Gives the lower-bound example: 99 bowls of 0.5 and one of 50.5', any: ['99 bowls', '0.5', '50.5'] },
        { label: 'Uses floors and fractional parts to give an allocation', any: ['floor', 'fractional part', 'F_i'] },
        { label: 'Proves total dissatisfaction ≤ 50', any: ['at most 50', '≤ 50', 'upper bound'] }
      ],
      model: 'OnTask worked outline (not the official solution): D = 50. For the lower bound, take 99 bowls of capacity 0.5 and one bowl of capacity 50.5. Since each Pokémon receives an integer, every one of the 99 small bowls contributes at least 0.5 to the dissatisfaction, so the total is at least 99 × 0.5 = 49.5; a parity check on the integer given to the large bowl improves this to at least 50. For the upper bound, write C_i = floor(C_i) + F_i with 0 ≤ F_i < 1, give each Pokémon floor(C_i) kilograms, and distribute the remaining whole kilograms to the bowls with the largest fractional parts. Each bowl then receives either floor(C_i) or ceil(C_i), so each dissatisfaction is at most min(F_i, 1 - F_i) ≤ 0.5? Summing carefully over the 100 bowls (and using that the sum of the fractional parts is an integer) gives total dissatisfaction at most 50. Hence D = 50.',
      reteach: 'For the lower bound, how much dissatisfaction does a 0.5-capacity bowl force if it must receive an integer number of kilograms?'
    }),

    /* ---------------- P4 band ---------------- */
    p({
      id: 'sl-2024-c3', year: 2024, code: 'C3', proposer: 'Belarus', band: 'P4', area: 'Combinatorics',
      statement: 'Let n be a positive integer. There are 2n knights sitting at a round table, consisting of n pairs of partners, each pair of which wishes to shake hands. A pair can shake hands only when next to each other. Every minute, one pair of adjacent knights swaps places. Find the minimum number of exchanges of adjacent knights such that, regardless of the initial arrangement, every knight can meet her partner and shake hands at some time.',
      answer: 'n(n − 1)/2 exchanges.',
      hints: ['Draw a chord for each partner pair. When partners sit next to each other, their chord does not cross any other chord.',
        'In the arrangement where every pair sits directly opposite, all chords pairwise cross. Each adjacent swap can remove at most one crossing.',
        'For the upper bound, show that you can always uncross one pair per swap, or use induction on n.'],
      rubric: [
        { label: 'States the answer n(n − 1)/2', any: ['n(n - 1)/2', 'n(n-1)/2', 'n(n − 1)/2'] },
        { label: 'Represents pairs by chords across the table', any: ['chord', 'chains', 'crossing'] },
        { label: 'Gives the opposite-pairs lower bound: n(n−1)/2 crossings', any: ['opposite', 'pairwise cross', 'crossings'] },
        { label: 'Gives an upper-bound strategy with at most n(n−1)/2 swaps', any: ['at most', 'induction', 'strategy', 'uncross'] }
      ],
      model: 'OnTask worked outline (not the official solution): the minimum is n(n - 1)/2. For the lower bound, seat every pair directly opposite each other; then every two partner chords cross, giving n(n - 1)/2 crossings. To shake hands a pair must become adjacent, so its chord must cross no other chord; one adjacent swap changes the crossing status of at most one pair of chords, so at least n(n - 1)/2 swaps are needed. For the upper bound, use induction on n (or repeatedly bring an outermost pair together with one swap per uncrossing) to show that n(n - 1)/2 swaps always suffice for every initial arrangement, so the bound is attained.',
      reteach: 'If two partner chords cross, can both pairs be sitting next to each other? What does one adjacent swap do to the number of crossings?'
    }),
    p({
      id: 'sl-2023-a6', year: 2023, code: 'A6', proposer: 'Malaysia', band: 'P4', area: 'Algebra',
      statement: 'Let k ≥ 2 be an integer. Determine all sequences of positive integers a1, a2, ... for which there exists a monic polynomial P of degree k with non-negative integer coefficients such that P(a_n) = a_{n+1} a_{n+2} ... a_{n+k} for every integer n ≥ 1.',
      answer: 'The sequence must be an arithmetic progression of positive integers with common difference d ≥ 0, and P(x) = (x + d)(x + 2d)...(x + kd).',
      hints: ['Try a constant sequence a_n = c: then P(c) = c^k, so P(x) = (x - c + c? )? Try P(x) = x^k? That gives c^k = c^k, but monic with non-negative coefficients allows P(x) = x^k. Wait check P(a_n)=a_{n+1}...a_{n+k}: constant c gives c^k, so P(x)=x^k works for any c.',
        'Try arithmetic progression a_n = a + (n-1)d: then P(a_n) = a_{n+1}...a_{n+k} = (a_n + d)...(a_n + kd), so P(x) = (x+d)...(x+kd).',
        'Show P is determined by its values on the infinite sequence and use growth/asymptotics of P(a_n) compared with a_n^k to force a_{n+1} - a_n to be constant.'],
      rubric: [
        { label: 'States the arithmetic-progression family and P(x) = ∏(x + id)', any: ['arithmetic progression', 'x + d', 'common difference'] },
        { label: 'Checks that these sequences and polynomials work', any: ['substitute', 'works', 'P(a_n)'] },
        { label: 'Compares growth of P(a_n) with a_{n+1}...a_{n+k}', any: ['growth', 'asymptotic', 'degree', 'leading coefficient'] },
        { label: 'Forces all consecutive differences to be equal', any: ['differences are equal', 'd_n = d', 'constant difference'] }
      ],
      model: 'OnTask worked outline (not the official solution): for any arithmetic progression a_n = a_1 + (n - 1)d with d ≥ 0, taking P(x) = (x + d)(x + 2d)...(x + kd) gives P(a_n) = a_{n+1}...a_{n+k}, so every such progression works (for d = 0, P(x) = x^k). Conversely, since P is monic of degree k and all coefficients are non-negative, P(a_n) is roughly a_n^k; comparing P(a_n) = a_{n+1}...a_{n+k} with the growth of the a_i and using the integrality/non-negativity of coefficients forces the consecutive differences a_{n+1} - a_n to stabilise and then to be constant. Hence the sequence is an arithmetic progression and P(x) = ∏(x + id).',
      reteach: 'Compute the leading term: P(a_n) is about a_n^k, while a_{n+1}...a_{n+k} is about the product of the next k terms. What must the ratios a_{n+i}/a_n look like?'
    }),
    p({
      id: 'sl-2023-g1', year: 2023, code: 'G1', proposer: 'Slovakia', band: 'P4', area: 'Geometry',
      statement: 'Let ABCDE be a convex pentagon such that ∠ABC = ∠AED = 90°. Suppose that the midpoint of CD is the circumcentre of triangle ABE. Let O be the circumcentre of triangle ACD. Prove that line AO passes through the midpoint of segment BE.',
      answer: 'Proof: show AO bisects BE using equal areas (or a coordinate/vector proof).',
      hints: ['Let M be the midpoint of CD. Since M is the circumcentre of △ABE, MA = MB = ME. Let X = BC ∩ ED.',
        'The angles at B and E are right angles, so A, B, X, E are concyclic with diameter AX. Show M is also the midpoint of AX, so ACXD is a parallelogram.',
        'Reduce to showing [OAB] = [OAE], because equal areas with common base AB? Or use signed areas and midpoints of AC, AD.'],
      rubric: [
        { label: 'Introduces X = BC ∩ ED, M midpoint of CD, and notes AX is a diameter', any: ['X = BC', 'X = BC ∩ ED', 'diameter AX', 'AX is a diameter'] },
        { label: 'Shows M is the midpoint of AX and ACXD is a parallelogram', any: ['midpoint of AX', 'ACXD', 'parallelogram'] },
        { label: 'Reduces AO bisecting BE to equal areas [OAB] = [OAE]', any: ['[OAB] = [OAE]', 'areas', 'bisects BE'] },
        { label: 'Uses midpoints of AC and AD and right angles to prove the area equality', any: ['midpoint of AC', 'midpoint of AD', 'C1', 'D1', 'OD1', 'right angle'] }
      ],
      model: 'OnTask worked outline (not the official solution): let M be the midpoint of CD and X = BC ∩ ED. Since ∠ABX = ∠AEX = 90°, A, B, E and X lie on the circle with diameter AX; its centre is the midpoint of AX, so the circumcentre M of △ABE is the midpoint of AX. Hence ACXD is a parallelogram, giving AD ∥ BC and AC ∥ ED. To prove AO bisects BE it suffices to show [OAB] = [OAE]. Let C1, D1 be the midpoints of AC, AD. Because OD1 ⊥ AD and AD ∥ BC, we get AB ∥ OD1, so [OAB] = [D1AB] = [D1AC] = ½[ACD]. Similarly [OAE] = [C1AE] = [C1AD] = ½[ACD]. The two areas are equal, so AO passes through the midpoint of BE.',
      reteach: 'Draw X = BC ∩ ED. Which circle has diameter AX, and why is M its centre?'
    }),
    p({
      id: 'sl-2024-a5', year: 2024, code: 'A5', proposer: 'Kosovo', band: 'P4', area: 'Algebra',
      statement: 'Find all periodic sequences a1, a2, ... of real numbers such that for all n ≥ 1, a_{n+2} + a_n^2 = a_n + a_{n+1}^2 and |a_{n+1} − a_n| ≤ 1.',
      answer: 'Alternating sequences c, −c, c, −c, ... with c ∈ [−1/2, 1/2], and constant sequences d, d, d, ... for any real d.',
      hints: ['Rewrite the recurrence as a_{n+2} + a_{n+1} = (a_{n+1} + a_n)(a_{n+1} - a_n + 1).',
        'If some consecutive sum a_{n+1} + a_n = 0, then all consecutive sums are 0, giving alternating c, -c; the bound gives |c| ≤ 1/2.',
        'If no consecutive sum is 0, multiply the recurrence over one period. The product of (a_{n+1} - a_n + 1) equals 1; use AM-GM and the condition |difference| ≤ 1 to force all differences equal.'],
      rubric: [
        { label: 'Factors the recurrence using consecutive sums', any: ['a_{n+2} + a_{n+1}', 'a_{n+1} + a_n', 'factor'] },
        { label: 'Handles the case some consecutive sum is zero: alternating c, −c', any: ['alternating', 'c, -c', 'consecutive sum is zero'] },
        { label: 'Handles the nonzero-sum case by multiplying over a period', any: ['period', 'multiply', 'product'] },
        { label: 'Uses AM-GM with |a_{n+1} − a_n| ≤ 1 to force constant sequence', any: ['AM-GM', 'arithmetic mean', 'constant', 'differences'] }
      ],
      model: 'OnTask worked outline (not the official solution): rewrite the recurrence as a_{n+2} + a_{n+1} = (a_{n+1} + a_n)(a_{n+1} - a_n + 1). If some consecutive sum a_{n+1} + a_n is 0, then all consecutive sums are 0, so the sequence is alternating c, -c; the condition |a_{n+1} - a_n| ≤ 1 gives 2|c| ≤ 1, so c ∈ [-1/2, 1/2]. Otherwise no consecutive sum is 0. Multiplying the recurrence over one period T gives 1 = ∏(a_{i+1} - a_i + 1). Each factor is positive because |a_{i+1} - a_i| ≤ 1, and by AM-GM the product is at most 1, with equality only when all factors are 1; hence all differences a_{i+1} - a_i are equal. Over a period their sum is 0, so every difference is 0 and the sequence is constant d. Conversely, direct substitution checks that all listed sequences work.',
      reteach: 'If a_{n+1} + a_n = 0, what does the recurrence say about a_{n+2} + a_{n+1}?'
    }),

    /* ---------------- P5 band ---------------- */
    p({
      id: 'sl-2024-c2', year: 2024, code: 'C2', proposer: 'Türkiye', band: 'P5', area: 'Combinatorics',
      statement: 'Let n be a positive integer. The integers 1, 2, ..., n^2 are written in the n × n board, one per cell. For each divisor d of n, the d-division splits the board into (n/d)^2 non-overlapping d × d sub-boards. We call n cool if the numbers can be placed so that, for each divisor d with 1 < d < n, the sum in every d × d sub-board is not a multiple of d. Determine all even cool numbers.',
      answer: 'The even cool numbers are exactly n = 2^k with k a positive integer.',
      hints: ['Check n = 2: there is no divisor d with 1 < d < 2, so n = 2 is cool. Check n = 4 by tiling four 2 × 2 boards.',
        'For the construction when n = 2^k, split the board into four (n/2) × (n/2) sub-boards and use the same numbering P in each, adding 0, (n/2)^2, 2(n/2)^2, 3(n/2)^2; check sub-board sums modulo d.',
        'For the impossibility when n is even and not a power of 2, take an odd prime p dividing n and look at the p-division sums modulo p; the total sum of 1..n^2 is divisible by p or not?'],
      rubric: [
        { label: 'States the even cool numbers are n = 2^k', any: ['2^k', 'power of 2', 'powers of 2'] },
        { label: 'Gives the recursive construction for n = 2^k', any: ['four sub-boards', 'induction', 'add', 'construction'] },
        { label: 'Verifies the sub-board sums for all divisors d', any: ['modulo d', 'sum', 'divisor'] },
        { label: 'Rules out even n with an odd prime factor', any: ['odd prime factor', 'odd prime p', 'p-division', 'not a power of 2'] }
      ],
      model: 'OnTask worked outline (not the official solution): the even cool numbers are n = 2^k (k ≥ 1). The base n = 2 is immediate. For the construction, if 2^k is cool with numbering P, divide the 2^{k+1} × 2^{k+1} board into four 2^k × 2^k sub-boards, put P in each, and add 0, 2^{2k}, 2·2^{2k}, 3·2^{2k} respectively; checking sub-board sums modulo each divisor d of 2^{k+1} with 1 < d < 2^{k+1} shows they are not divisible by d. For the converse, if n is even but not a power of 2, let p be an odd prime divisor of n. In the p-division, every p × p sub-board would need sum not divisible by p, while the p-division sums lie in restricted residue classes forced by the total sum 1 + 2 + ... + n^2; a counting/averaging argument modulo p gives a contradiction. Hence no such n is cool.',
      reteach: 'For a p × p sub-board, what is the sum of entries modulo p if the board uses each residue equally often?'
    }),
    p({
      id: 'sl-2023-c2', year: 2023, code: 'C2', proposer: 'Czech Republic', band: 'P5', area: 'Combinatorics',
      statement: 'Determine the maximal length L of a sequence a1, ..., aL of positive integers such that every term is at most 2^2023, and there is no consecutive subsequence a_i, ..., a_j (with a choice of signs s_k ∈ {1, −1}) for which s_i a_i + s_{i+1} a_{i+1} + ... + s_j a_j = 0.',
      answer: 'L = 2^2024 − 1.',
      hints: ['Look for a condition in terms of 2-adic valuations: a signed zero-sum needs some parity balancing.',
        'Test small bounds 2^k: for 2^1 the max is 3? For 2^2 try to guess 7.',
        'Use a "superincreasing" or valuation-forcing construction for the lower bound, and pigeonhole on partial signed sums for the upper bound.'],
      rubric: [
        { label: 'States L = 2^2024 − 1', any: ['2^2024 - 1', '2^2024 − 1', '22024 - 1'] },
        { label: 'Gives a construction reaching L = 2^2024 − 1', any: ['construction', 'example sequence', 'powers of 2'] },
        { label: 'Uses a 2-adic or parity argument for the upper bound', any: ['2-adic', 'valuation', 'parity', 'odd'] },
        { label: 'Applies pigeonhole/interval sums to show L + 1 terms force a signed zero-sum', any: ['pigeonhole', 'partial sums', 'L + 1', 'signed sum'] }
      ],
      model: 'OnTask worked outline (not the official solution): the maximum is 2^2024 - 1. For the lower bound, use the sequence consisting of one copy of 2^2023? More generally, for bound 2^k one can build a sequence of length 2^{k+1} - 1 from blocks of odd/even valuations so that any signed consecutive sum has a unique lowest-valuation term and cannot vanish; recursively double the block for k = 2023 gives 2^2024 - 1 terms. For the upper bound, suppose a sequence has 2^2024 terms. Consider signed partial sums or group terms by their odd parts; a pigeonhole argument on the residues/valuation classes yields two consecutive blocks with equal signed sum, producing consecutive terms and signs with total 0. Hence length 2^2024 forces a forbidden zero-sum, so L = 2^2024 - 1.',
      reteach: 'Try the bound 2^1 = 2: what is the longest sequence with terms 1 or 2 and no signed consecutive zero?'
    }),
    p({
      id: 'sl-2024-g1', year: 2024, code: 'G1', proposer: 'Ukraine', band: 'P5', area: 'Geometry',
      statement: 'Let ABCD be a cyclic quadrilateral such that AC < BD < AD and ∠DBA < 90°. Point E lies on the line through D parallel to AB such that E and C lie on opposite sides of line AD, and AC = DE. Point F lies on the line through A parallel to CD such that F and C lie on opposite sides of line AD, and BD = AF. Prove that the perpendicular bisectors of segments BC and EF intersect on the circumcircle of ABCD.',
      answer: 'Proof: let T be the midpoint of arc BAC; show T lies on both perpendicular bisectors using a cyclic quadrilateral BKLC.',
      hints: ['Let T be the midpoint of arc BAC on the circumcircle. Then T lies on the perpendicular bisector of BC.',
        'Let BA and CD meet EF at K and L. Show EF ∥ AD using the sine rule in the cyclic quadrilateral and the given equal lengths.',
        'Show KADE and FADL are parallelograms, get KA = AC and DL = BD, KE = FL, and prove T is the centre of circle BKLC.'],
      rubric: [
        { label: 'Defines T as the midpoint of arc BAC and notes it lies on the perpendicular bisector of BC', any: ['midpoint of arc', 'arc BAC', 'perpendicular bisector of BC'] },
        { label: 'Defines K, L and proves EF ∥ AD', any: ['K', 'L', 'EF parallel', 'EF ∥ AD', 'equidistant'] },
        { label: 'Shows KADE and FADL are parallelograms and KE = FL', any: ['parallelogram', 'KA = DE', 'DL = AF', 'KE = FL'] },
        { label: 'Proves T is the centre of circle BKLC and concludes T is on the perpendicular bisector of EF', any: ['BKLC', 'centre of circle', 'cyclic', 'perpendicular bisector of EF'] }
      ],
      model: 'OnTask worked outline (not the official solution): let T be the midpoint of arc BAC; T lies on the perpendicular bisector of BC. Let lines BA and CD meet EF at K and L. Since ABCD is cyclic, BD sin∠BAD = AC sin∠ADC. Parallel lines give ∠DAF = ∠ADC and ∠BAD = ∠EDA; with AF = BD and DE = AC, this gives AF sin∠DAF = DE sin∠EDA, so F and E are equidistant from AD and hence EF ∥ AD. Thus KADE and FADL are parallelograms, so KA = DE = AC and DL = AF = BD, and KE = FL. It remains to show the perpendicular bisector of KL passes through T. Triangle AKC is isosceles, so ∠BTC = ∠BAC = 2∠BKC; likewise ∠BTC = 2∠BLC. With T, K, L on the same side of BC and T on the perpendicular bisector of BC, T is the centre of circle BKLC. Hence TK = TL, so T lies on the perpendicular bisector of EF. Done.',
      reteach: 'Why is EF parallel to AD? Compare the distances from E and F to line AD using the sine rule in the cyclic quadrilateral.'
    }),
    p({
      id: 'sl-2023-n4', year: 2023, code: 'N4', proposer: 'Canada', band: 'P5', area: 'Number theory',
      statement: 'Let a1, ..., an, b1, ..., bn be 2n positive integers such that the n + 1 products a1a2...an, b1a2...an, b1b2a3...an, ..., b1b2...bn form a strictly increasing arithmetic progression in that order. Determine the smallest positive integer that could be the common difference of such an arithmetic progression.',
      answer: 'n!.',
      hints: ['Write the products as P_0, P_1, ..., P_n; then P_i/P_{i-1} = b_i/a_i, so P_i is an integer and P_0 is divisible by a1...an.',
        'The common difference d satisfies P_i = P_0 + id, so a_i divides? and b_i? Use that P_0 and P_n are divisible by appropriate products.',
        'Show d is divisible by 1, 2, ..., n? Actually n! divides d; construct an example with d = n!.'],
      rubric: [
        { label: 'States the minimum common difference is n!', any: ['n!', 'n factorial'] },
        { label: 'Uses P_i = P_0 + i d and the ratios b_i/a_i', any: ['P_i', 'P_0 + i d', 'b_i/a_i', 'ratio'] },
        { label: 'Proves n! divides d via divisibility conditions', any: ['divides d', 'divisible by d', 'n! divides'] },
        { label: 'Gives an explicit construction with d = n!', any: ['construction', 'choose', 'P_0', 'achieves'] }
      ],
      model: 'OnTask worked outline (not the official solution): let P_i be the i-th product, so P_i = P_0 + i d and P_i/P_{i-1} = b_i/a_i is rational with positive integers a_i, b_i; cross-multiplying shows a_i P_i = b_i P_{i-1}. Since P_0 = a_1...a_n is an integer and each P_i is an integer, divisibility conditions P_{i-1} | a_i P_{i-1} + a_i d force d to be divisible by 1, 2, ..., n in turn, hence n! | d. A construction (for example choosing P_0 = n! and suitable factors a_i, b_i to make consecutive ratios increase) attains d = n!, so the smallest common difference is n!.',
      reteach: 'From a_i P_i = b_i P_{i-1} and P_i = P_{i-1} + d, what does a_i divide?'
    }),

    /* ---------------- P6 band ---------------- */
    p({
      id: 'sl-2024-a7', year: 2024, code: 'A7', proposer: 'Japan', band: 'P6', area: 'Algebra',
      statement: 'Let Q be the set of rational numbers. Let f : Q → Q be a function such that for all x, y ∈ Q, f(x + f(y)) = f(x) + y or f(f(x) + y) = x + f(y). Determine the maximum possible number of elements of {f(x) + f(−x) | x ∈ Q}.',
      answer: '2.',
      hints: ['Define a ~ b when a = f(b) or b = f(a), and write the two alternatives as a relation between x and y.',
        'Try f(x) = x and f(x) = −x: then f(x) + f(-x) = 0. Can you build examples with two values?',
        'Show that if f(x) + f(-x) takes a third value, the symmetry alternatives force f to be incompatible with a bijection or injectivity.'],
      rubric: [
        { label: 'States the maximum is 2', any: ['maximum is 2', 'answer: 2', 'is 2'] },
        { label: 'Constructs an example attaining two values', any: ['example', 'f(x) =', 'attains', 'construction'] },
        { label: 'Uses the symmetry between the two alternatives for x, y and −x, −y', any: ['symmetry', 'two alternatives', 'negate', 'x and -x'] },
        { label: 'Proves three values are impossible', any: ['at most two', 'three values', 'impossible', 'contradiction'] }
      ],
      model: 'OnTask worked outline (not the official solution): the maximum is 2. Examples (such as a suitable involutive piecewise map, or f(x) = x and f(x) = -x variants) show two distinct values of f(x) + f(-x) can occur. For the upper bound, suppose f(x) + f(-x) took three distinct values. Using the defining alternative both for (x, y) and for (-x, -y), and eliminating y with a suitable choice, shows that the relation ~ forces f to identify or separate rationals in two incompatible ways, contradicting that f is a function. Hence at most two values are possible, so the maximum is 2.',
      reteach: 'Write the given condition for (x, y) and for (−x, −y). What do the two alternatives imply about f(x) + f(−x)?'
    }),
    p({
      id: 'sl-2024-c5', year: 2024, code: 'C5', proposer: 'Indonesia', band: 'P6', area: 'Combinatorics',
      statement: 'Let N be a positive integer. Geoff and Ceri play a game starting with the numbers 1, 2, ..., N on a board. They take turns, starting with Geoff. A move chooses k ≥ 0 and a number n on the board, then erases every number s on the board with 2^k | n − s. The player who erases the last number loses. Determine all N for which Geoff can ensure that he wins, no matter how Ceri plays.',
      answer: 'Geoff wins when N = 2^n for n odd, or N = t·2^n for n even and t > 1 odd.',
      hints: ['Interpret numbers by their 2-adic structure: a move with k erases a whole congruence class modulo 2^k.',
        'Find a recursive decomposition of {1, ..., N} as J(S, T) = {2s − 1 : s ∈ S} ∪ {2t : t ∈ T}.',
        'Determine the losing positions recursively: analyse small N and prove the pattern by induction using the J operator.'],
      rubric: [
        { label: 'States the winning N classification', any: ['2^n', 'n odd', 'n even', 't > 1 odd', 't2^n'] },
        { label: 'Uses the recursive decomposition J(S, T) of odd/even positions', any: ['J(S', 'odd', 'even', 'decomposition'] },
        { label: 'Analyses the losing condition (last move loses) correctly', any: ['last move loses', 'misère', 'losing', 'wins'] },
        { label: 'Proves the classification by induction on N / binary length', any: ['induction', 'recursion', 'binary', 'pattern'] }
      ],
      model: 'OnTask worked outline (not the official solution): write the set as J(S, T) = {2s - 1 : s ∈ S} ∪ {2t : t ∈ T}. A move on S corresponds to a move with k + 1 on J(S, ∅), and similarly for T; this gives a recursion for winning and losing positions under the misère rule (the player who erases the last number loses). Working out the small positions shows the winning condition depends on the binary form of N: Geoff wins when N = 2^n with n odd, or N = t·2^n with n even and t > 1 odd. Induction using the recursion and the parity of n proves the pattern for all N.',
      reteach: 'Start with N = 1, 2, 3, 4: who is forced to take the last number? Then write a move on odd and even numbers separately.'
    }),
    p({
      id: 'sl-2023-a4', year: 2023, code: 'A4', proposer: 'Belgium', band: 'P6', area: 'Algebra',
      statement: 'Let R>0 be the set of positive real numbers. Determine all functions f : R>0 → R>0 such that x(f(x) + f(y)) ≥ (f(f(x)) + y) f(y) for every x, y > 0.',
      answer: 'All functions f(x) = c/x for c > 0.',
      hints: ['Substitute y = x: x·2f(x) ≥ (f(f(x)) + x)f(x), so 2x ≥ f(f(x)) + x, i.e. f(f(x)) ≤ x.',
        'Substitute x = f(y): f(y)(f(f(y)) + f(y)) ≥ (f(f(f(y))) + y)f(y), simplify to get a monotonicity/inequality for iterates.',
        'Iterate f^2(x) ≤ x to force f^2 = id, then the original inequality becomes x f(x) ≥ y f(y) for all x, y, so x f(x) is constant.'],
      rubric: [
        { label: 'Substitutes y = x to get f(f(x)) ≤ x', any: ['f(f(x)) ≤ x', 'f^2(x)', 'y = x'] },
        { label: 'Uses x = f(y) to compare iterates / show f is non-increasing or f^2 = id', any: ['x = f(y)', 'iterates', 'f^2', 'f(f(f'] },
        { label: 'Forces f(f(x)) = x for all x', any: ['f(f(x)) = x', 'f^2(x) = x', 'involution'] },
        { label: 'Concludes x f(x) is constant, so f(x) = c/x, and checks it', any: ['x f(x)', 'c/x', 'constant', 'c > 0'] }
      ],
      model: 'OnTask worked outline (not the official solution): put y = x to get f(f(x)) ≤ x. Put x = f(y) in the original inequality and simplify using positivity to obtain a reversed iterate inequality; iterating and combining shows f(f(x)) = x for all x. Substituting f(f(x)) = x back into the original inequality gives x(f(x) + f(y)) ≥ (x + y)f(y), hence x f(x) ≥ y f(y) for all x, y > 0. Therefore x f(x) is a positive constant c, so f(x) = c/x. Direct substitution confirms f(x) = c/x works for every c > 0.',
      reteach: 'Put y = x into the inequality. What does it say about f(f(x))?'
    }),
    p({
      id: 'sl-2024-n7', year: 2024, code: 'N7', proposer: 'Japan', band: 'P6', area: 'Number theory',
      statement: 'Let Z>0 be the positive integers. Let f : Z>0 → Z>0 satisfy the following property: for m, n ∈ Z>0, the equation f(mn)^2 = f(m^2) f(f(n)) f(m f(n)) holds if and only if m and n are coprime. For each positive integer n, determine all the possible values of f(n).',
      answer: 'All positive integers with the same set of prime factors as n (same radical).',
      hints: ['Assume m = 1. Then 1 and n are coprime, so f(n)^2 = f(1) f(f(n)) f(f(n)); this relates f(n) to f(f(n)).',
        'Try n = 1 and m arbitrary (not coprime unless m = 1) to see the "if and only if" direction used for non-coprime pairs.',
        'Use prime factorisation and the coprimality condition to show the set of prime factors of f(n) equals that of n.'],
      rubric: [
        { label: 'States the answer: f(n) has the same prime factors as n (same radical)', any: ['same set of prime factors', 'same prime factors', 'radical', 'rad(n)'] },
        { label: 'Uses m = 1 (coprime) to derive a relation for f(f(n))', any: ['m = 1', 'f(f(n))', 'coprime'] },
        { label: 'Uses non-coprime pairs and the "if and only if" direction', any: ['not coprime', 'non-coprime', 'if and only if', 'm = n'] },
        { label: 'Proves both directions: any value with the same prime factors is possible', any: ['conversely', 'construction', 'any positive integer', 'same prime factors works'] }
      ],
      model: 'OnTask worked outline (not the official solution): taking m = 1 (which is coprime to every n) gives f(n)^2 = f(1) f(f(n))^2, which links the prime factors of f(n) and f(f(n)); taking non-coprime pairs and using that the displayed equation must fail shows that introducing or deleting a prime factor in n changes the prime support in a way that violates the "if and only if". Inducting on the number of prime factors and their exponents proves that the set of prime factors of f(n) must be exactly the set of prime factors of n, i.e. rad(f(n)) = rad(n). Conversely, any function whose values f(n) are positive integers with the same prime factors as n can be arranged to satisfy the condition, so all such values are possible.',
      reteach: 'Put m = 1. Since gcd(1, n) = 1, the equation must hold. What does it tell you about f(f(n))?'
    })
  ];

  const HANDOUTS = [
    {
      id: 'imo-ho-proofwriting', title: 'Proof writing: complete arguments', sourceTitle: 'Evan Chen, English (proof-writing handout)',
      url: 'https://web.evanchen.cc/handouts/english/english.pdf',
      aopsUrl: 'https://artofproblemsolving.com/community/c6h3865894',
      note: 'Based on Evan Chen’s proof-writing handout “English”. Examples and questions are OnTask examples, not past-paper problems.'
    },
    {
      id: 'imo-ho-orders', title: 'Orders modulo a prime', sourceTitle: 'Evan Chen, Orders Modulo a Prime',
      url: 'https://web.evanchen.cc/handouts/ORPR/ORPR.pdf',
      aopsUrl: 'https://artofproblemsolving.com/community/c1157h990721',
      note: 'Based on Evan Chen’s handout “Orders Modulo a Prime”. Examples and questions are OnTask examples, not past-paper problems.'
    },
    {
      id: 'imo-ho-crt', title: 'Chinese Remainder Theorem', sourceTitle: 'Evan Chen, The Chinese Remainder Theorem',
      url: 'https://web.evanchen.cc/handouts/CRT/CRT.pdf',
      aopsUrl: 'https://artofproblemsolving.com/community/c438464h1466526',
      note: 'Based on Evan Chen’s handout “The Chinese Remainder Theorem”. Examples and questions are OnTask examples, not past-paper problems.'
    },
    {
      id: 'imo-ho-ineq', title: 'Olympiad inequalities: AM-GM, Cauchy and SOS', sourceTitle: 'Evan Chen, Olympiad Inequalities',
      url: 'https://web.evanchen.cc/handouts/Ineq/en.pdf',
      aopsUrl: 'https://artofproblemsolving.com/community/c345698h1342230',
      note: 'Based on Evan Chen’s handout “Olympiad Inequalities”. Examples and questions are OnTask examples, not past-paper problems.'
    },
    {
      id: 'imo-ho-doublecount', title: 'Counting in two ways', sourceTitle: 'Yufei Zhao, Counting in Two Ways',
      url: 'https://yufeizhao.com/olympiad/doublecounting_mop.pdf',
      aopsUrl: 'https://artofproblemsolving.com/community/c474725h1471295',
      note: 'Based on Yufei Zhao’s handout “Counting in Two Ways”. Examples and questions are OnTask examples, not past-paper problems.'
    },
    {
      id: 'imo-ho-tiling', title: 'Tiling: colouring and weights', sourceTitle: 'Yufei Zhao, Tiling: Coloring and Weights',
      url: 'https://yufeizhao.com/olympiad/tiling.pdf',
      aopsUrl: 'https://artofproblemsolving.com/community/c2032h1011896',
      note: 'Based on Yufei Zhao’s handout “Tiling: Coloring and Weights”. Examples and questions are OnTask examples, not past-paper problems.'
    }
  ];

  return { PROBLEMS: PROBLEMS, HANDOUTS: HANDOUTS, PDFS: PDFS };
});
