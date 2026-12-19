/* OnTask olympiad lesson bank: lessons based on real Evan Chen and Yufei Zhao handouts. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./kit'), require('../olympiad-proof-data'));
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory(root.OnTaskLessonKit, root.OnTaskOlympiadProofData);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (K, Data) {
  'use strict';
  const { typed, numeric, choice, written, lesson } = K;
  const META = {};
  Data.HANDOUTS.forEach(function (h) { META[h.id] = h; });
  function src(id) { return META[id] || { sourceTitle: 'handout', url: '', note: '' }; }
  function srcNote(id) { const h = src(id); return (h.note || '') + (h.aopsUrl ? ' AoPS community thread: ' + h.aopsUrl : ''); }
  function qp(id, text) { return 'OnTask handout-based example (not a past-paper question): ' + text; }

  const list = [];

  /* 1. Proof writing — Evan Chen, English */
  list.push(lesson({
    id: 'imo-ho-proofwriting', title: 'Proof writing: complete arguments (Evan Chen handout)', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo', unit: 'imo-handouts', unitTitle: 'Real handout lessons (Evan Chen, Yufei Zhao)',
    topicKey: 'imo proof writing complete arguments structure counterexample quantifiers', keywords: ['imo', 'proof writing', 'evan chen', 'handout', 'logic', 'counterexample', 'quantifier'], estimatedMin: 25,
    summary: 'Use Evan Chen’s proof-writing handout to check what a complete olympiad proof needs: clear claim, hypotheses, every case, and a conclusion that answers the question.',
    sourceNote: srcNote('imo-ho-proofwriting'), sourceUrl: src('imo-ho-proofwriting').url, handoutSource: src('imo-ho-proofwriting').sourceTitle,
    practicePrefix: 'OnTask handout-based practice (not a past-paper question): ',
    glossary: [
      { term: 'Claim', definition: 'The precise statement you are proving, including all hypotheses and a clear quantifier (for all, there exists).' },
      { term: 'Counterexample', definition: 'One valid case that makes a claimed universal statement false.' },
      { term: 'WLOG', definition: 'Without loss of generality: a symmetry lets you assume an extra condition, provided you say which symmetry you used.' },
      { term: 'Converse', definition: 'The statement with hypothesis and conclusion swapped; it needs its own proof.' }
    ],
    steps: [
      {
        title: 'Start with the claim and its quantifiers',
        teach: 'A proof is an argument for one precise claim. Before writing algebra, write the claim with its quantifiers: “for every n ≥ 1, there exists …”. Check what is given, what must be shown, and whether the converse is also being asked. In olympiad work, “determine all” means prove both that every listed object works and that nothing else works.',
        example: 'Claim: “For all integers n, n² + n is even.” Given: n is an integer. To show: n² + n = 2k for some integer k. A complete proof splits into the two cases n even and n odd.',
        question: choice(qp('imo-ho-proofwriting', 'A problem asks “determine all positive integers n such that 2n + 1 is a square”. What must a complete answer include?'), ['Only one example that works', 'A proof that every listed n works and that no other n works', 'A proof that no n works'], 1, '“Determine all” asks for both directions: sufficiency of each listed value and necessity (no others).', 'Write down the two jobs hidden in “determine all”.', 'Do you need to prove that your list works? Do you also need to exclude everything else?')
      },
      {
        title: 'Every case and every quantifier',
        teach: 'One counterexample disproves a universal claim; one example never proves it. If a claim says “for all”, test small cases and look for a general reason. If it says “there exists”, you must produce an object or prove existence non-constructively. When you split into cases, check the cases cover every possibility and do not silently assume an ordering: if you say WLOG a ≥ b, name the symmetry that allows it.',
        example: 'To disprove “n² + n + 41 is prime for every n ≥ 0”, one counterexample is enough: at n = 41 the value is 41² + 41 + 41 = 41 × 43, not prime. To prove “n² + n is divisible by 2”, a two-case proof (n even, n odd) covers all integers.',
        question: choice(qp('imo-ho-proofwriting', 'To disprove the statement “every prime p is odd”, what is needed?'), ['Check several primes and find them odd', 'One prime that is not odd, namely p = 2', 'Prove the converse for odd primes'], 1, 'A universal statement is disproved by a single counterexample. Since 2 is prime and even, one counterexample kills the claim.', 'A universal claim says “every”. How many exceptions do you need to refute it?', 'Is 2 prime? Is 2 odd?')
      },
      {
        title: 'Finish with the exact conclusion and check the logic',
        teach: 'End by stating exactly what was asked, not a stronger or weaker claim. Check each implication: does step i really follow from the previous lines, or are you using the converse by mistake? Highlight where each hypothesis is used. If you cannot use a hypothesis, either your proof is incomplete or it works more generally; both are worth noticing.',
        example: 'If the question asks “find all x > 0 with x + 1/x = 2”, the proof x + 1/x − 2 = (x − 1)²/x = 0 forces x = 1, and checking x = 1 > 0 confirms it. The check x > 0 matters: the algebra also gives x = 1 only, but stating the domain closes the argument.',
        question: written(qp('imo-ho-proofwriting', 'Rewrite this flawed line as a complete implication: “x² = x, so x = 1.”'), [{ label: 'Factors x² − x = x(x − 1) = 0', any: ['x(x - 1)', 'x(x−1)', 'factor'] }, { label: 'Splits into x = 0 or x = 1', any: ['x = 0', 'x = 0 or x = 1', 'two cases'] }, { label: 'Checks both values against the domain/claim', any: ['check', 'both values', 'x = 0 and x = 1'] }], 2, 'x² = x gives x(x − 1) = 0, so the complete conclusion is x = 0 or x = 1. If the domain is x > 0, only x = 1 remains. State both the factor step and the domain check.', 'Move everything to one side and factor; do not divide by x unless you know x ≠ 0.', 'What happens if x = 0? Can you divide by x without checking?', 'Factor x² − x first.')
      }
    ],
    recap: ['“Determine all” needs both sufficiency and necessity.', 'Universal claims are refuted by one counterexample; existential claims need construction or proof.', 'Say why WLOG applies, cover every case, and finish with the exact conclusion.'],
    final: choice(qp('imo-ho-proofwriting', 'In an olympiad proof you write “WLOG a ≥ b” for positive reals a, b. Which condition makes this valid?'), ['Always valid, because names do not matter', 'The statement is symmetric in a and b, so swapping them does not change the problem', 'Only when a = b'], 1, 'WLOG is valid when the claim and hypotheses are unchanged by the swap a ↔ b; then proving the a ≥ b case covers the other ordering.', 'What happens to the statement if you swap the two variables?', 'Does the problem treat a and b the same way?')
  }));

  /* 2. Orders modulo a prime — Evan Chen */
  list.push(lesson({
    id: 'imo-ho-orders', title: 'Orders modulo a prime (Evan Chen handout)', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo', unit: 'imo-handouts', unitTitle: 'Real handout lessons (Evan Chen, Yufei Zhao)',
    topicKey: 'imo orders modulo prime multiplicative order primitive root', keywords: ['imo', 'number theory', 'order', 'modulo prime', 'evan chen', 'handout', 'fermat'], estimatedMin: 25,
    summary: 'Use Evan Chen’s Orders Modulo a Prime handout to compute multiplicative orders, prove divisibility relations and handle large exponents.',
    sourceNote: srcNote('imo-ho-orders'), sourceUrl: src('imo-ho-orders').url, handoutSource: src('imo-ho-orders').sourceTitle,
    practicePrefix: 'OnTask handout-based practice (not a past-paper question): ',
    glossary: [
      { term: 'Multiplicative order', definition: 'For a prime p not dividing a, ord_p(a) is the smallest positive k with a^k ≡ 1 (mod p).' },
      { term: 'Fermat’s little theorem', definition: 'If p is prime and p does not divide a, then a^(p−1) ≡ 1 (mod p).' },
      { term: 'Order divides p − 1', definition: 'The order of any nonzero residue modulo p is a divisor of p − 1.' },
      { term: 'Order criterion', definition: 'a^k ≡ 1 (mod p) exactly when ord_p(a) divides k.' }
    ],
    steps: [
      {
        title: 'Definition and the divisor property',
        teach: 'For a prime p and a not divisible by p, ord_p(a) is the least k ≥ 1 with a^k ≡ 1 (mod p). By Fermat’s little theorem a^(p−1) ≡ 1, and a division-with-remainder argument shows ord_p(a) divides p − 1. More generally, a^k ≡ 1 (mod p) if and only if ord_p(a) divides k: this is the single most useful fact in order problems.',
        example: 'Modulo 7: 2^1 = 2, 2^2 = 4, 2^3 = 8 ≡ 1, so ord_7(2) = 3. Indeed 3 divides 6 = 7 − 1, and 2^6 ≡ 1 because 3 | 6.',
        question: numeric(qp('imo-ho-orders', 'What is ord_7(3)? (Enter a positive integer.)'), 6, { tolerance: 0, why: '3^1 = 3, 3^2 = 2, 3^3 = 6, 3^4 = 4, 3^5 = 5, 3^6 = 1 (mod 7), and no smaller positive power is 1. So ord_7(3) = 6.', reteach: 'Compute powers of 3 modulo 7 one at a time until you first reach 1.', hint: 'Start with 3^1 ≡ 3 and keep multiplying by 3 mod 7.' })
      },
      {
        title: 'Computing orders and reducing exponents',
        teach: 'To compute an order modulo a prime p, factor p − 1 and test its prime divisors: if a^((p−1)/q) ≠ 1 for every prime q | p − 1 then ord_p(a) = p − 1. Once you know the order d, reduce any exponent modulo d: a^k ≡ a^(k mod d) (mod p). This avoids huge calculations.',
        example: 'Modulo 11, 2^10 ≡ 1. Test prime divisors of 10: 2^5 = 32 ≡ 10 ≠ 1, 2^2 = 4 ≠ 1, so ord_11(2) = 10. Hence 2^100 = (2^10)^10 ≡ 1 (mod 11).',
        question: choice(qp('imo-ho-orders', 'Given ord_13(2) = 12, what is 2^100 modulo 13?'), ['1', '2', '3', '8'], 2, '100 = 8 × 12 + 4, so 2^100 ≡ 2^4 = 16 ≡ 3 (mod 13).', 'Reduce the exponent 100 modulo the order 12 first.', 'What is the remainder when 100 is divided by 12?')
      },
      {
        title: 'Order arguments in olympiad proofs',
        teach: 'Orders turn divisibility conditions into statements about integers dividing each other. If a problem gives a^k ≡ 1 and a^m ≡ 1, then ord(a) divides both k and m, so it divides gcd(k, m). Conversely, to show a^k ≠ 1 it suffices to find a prime q dividing ord(a) and show a^(k/q) ≠ 1. Orders also control repeated powers: ord_p(a^r) = ord_p(a) / gcd(ord_p(a), r).',
        example: 'If ord_p(a) = 12 and a^m ≡ 1 (mod p), then 12 | m. Also a^8 has order 12 / gcd(12, 8) = 12/4 = 3, because (a^8)^3 = a^24 = (a^12)^2 ≡ 1 and a^8 ≠ 1.',
        question: typed(qp('imo-ho-orders', 'Suppose ord_p(a) = 12 and a^m ≡ 1 (mod p) with 10 ≤ m ≤ 15. Which value of m is possible? Enter the integer.'), ['12'], '12 | m, and in the range 10 ≤ m ≤ 15 the only multiple of 12 is m = 12.', 'Use the order criterion: a^m ≡ 1 iff ord_p(a) divides m.', 'List the multiples of 12 between 10 and 15.')
      }
    ],
    recap: ['a^k ≡ 1 mod p iff ord_p(a) | k.', 'ord_p(a) divides p − 1; test prime divisors of p − 1 to compute it.', 'Reduce exponents modulo the order, and use gcd to control repeated powers.'],
    final: numeric(qp('imo-ho-orders', 'Let p = 17. Your friend claims ord_17(2) = 8. Check 2^8 modulo 17 and enter the remainder.'), 1, { tolerance: 0, why: '2^4 = 16 ≡ −1 (mod 17), so 2^8 ≡ 1 (mod 17). Thus 8 is a multiple of the order; in fact ord_17(2) = 8. The remainder is 1.', reteach: 'Compute 2^4 modulo 17 first, then square it.', hint: '2^4 = 16 ≡ −1 (mod 17). What is (−1)^2?' })
  }));

  /* 3. CRT — Evan Chen */
  list.push(lesson({
    id: 'imo-ho-crt', title: 'Chinese Remainder Theorem (Evan Chen handout)', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo', unit: 'imo-handouts', unitTitle: 'Real handout lessons (Evan Chen, Yufei Zhao)',
    topicKey: 'imo chinese remainder theorem crt coprime moduli congruences', keywords: ['imo', 'number theory', 'crt', 'chinese remainder theorem', 'evan chen', 'handout', 'congruence'], estimatedMin: 25,
    summary: 'Use Evan Chen’s CRT handout to combine congruences with coprime moduli, construct residue classes and recognise when no solution exists.',
    sourceNote: srcNote('imo-ho-crt'), sourceUrl: src('imo-ho-crt').url, handoutSource: src('imo-ho-crt').sourceTitle,
    practicePrefix: 'OnTask handout-based practice (not a past-paper question): ',
    glossary: [
      { term: 'Coprime moduli', definition: 'Integers m, n are coprime when gcd(m, n) = 1.' },
      { term: 'CRT', definition: 'If m1, ..., mk are pairwise coprime, the system x ≡ a_i (mod m_i) has exactly one solution modulo the product m1...mk.' },
      { term: 'Pairwise coprime', definition: 'Every pair among the moduli has gcd 1.' },
      { term: 'Non-coprime compatibility', definition: 'x ≡ a (mod m) and x ≡ b (mod n) can be solved together iff a ≡ b (mod gcd(m, n)).' }
    ],
    steps: [
      {
        title: 'Combining two congruences',
        teach: 'The Chinese Remainder Theorem says: if gcd(m, n) = 1 and x ≡ a (mod m), x ≡ b (mod n), then there is a unique solution modulo mn. To find it, write x = a + mt and solve a + mt ≡ b (mod n), i.e. mt ≡ b − a (mod n); divide by gcd and invert t’s coefficient modulo n.',
        example: 'Solve x ≡ 3 (mod 5), x ≡ 4 (mod 7). Write x = 3 + 5t; then 3 + 5t ≡ 4 (mod 7), so 5t ≡ 1 (mod 7). Since 5 × 3 = 15 ≡ 1, t ≡ 3 (mod 7), giving x = 3 + 15 = 18, i.e. x ≡ 18 (mod 35). Check: 18 mod 5 = 3 and 18 mod 7 = 4.',
        question: numeric(qp('imo-ho-crt', 'Solve x ≡ 2 (mod 3) and x ≡ 3 (mod 5). Enter the smallest positive solution x.'), 8, { tolerance: 0, why: 'Write x = 2 + 3t. Then 2 + 3t ≡ 3 (mod 5), so 3t ≡ 1 (mod 5). Since 3 × 2 = 6 ≡ 1, t ≡ 2 (mod 5). Thus x = 2 + 6 = 8, and 8 ≡ 2 (mod 3), 8 ≡ 3 (mod 5).', reteach: 'List numbers congruent to 2 mod 3: 2, 5, 8, 11, ... and test each modulo 5 for remainder 3.', hint: 'Start at 2 and add 3 until you reach a number that is 3 mod 5.' })
      },
      {
        title: 'Many moduli and the non-coprime obstruction',
        teach: 'CRT works for several pairwise coprime moduli by combining them one at a time, or directly with the formula x = Σ a_i M_i y_i where M_i = M/m_i and y_i is the inverse of M_i modulo m_i. When moduli are not coprime, a solution exists exactly when all pairs agree modulo their gcd.',
        example: 'x ≡ 1 (mod 2), x ≡ 2 (mod 3), x ≡ 3 (mod 5). The answer is 23 mod 30: 23 ≡ 1 (mod 2), 2 (mod 3), 3 (mod 5). If instead x ≡ 1 (mod 4) and x ≡ 2 (mod 6), then mod gcd(4, 6) = 2 we need 1 ≡ 2 (mod 2), false, so there is no solution.',
        question: choice(qp('imo-ho-crt', 'Which system has NO integer solution?'), ['x ≡ 0 (mod 2), x ≡ 0 (mod 3)', 'x ≡ 1 (mod 4), x ≡ 2 (mod 6)', 'x ≡ 2 (mod 5), x ≡ 3 (mod 7)'], 1, 'For moduli 4 and 6, gcd is 2. Compatibility requires 1 ≡ 2 (mod 2), which is false. The other systems use coprime moduli or agree mod gcd.', 'For non-coprime moduli m, n, check whether the two residues agree modulo gcd(m, n).', 'Compare 1 mod 2 with 2 mod 2 in the second system.')
      },
      {
        title: 'Why CRT is useful in proofs',
        teach: 'CRT lets you build an integer with different prescribed residues at different primes. This proves existence results: to make a number divisible by things or avoid residues, set the conditions separately modulo pairwise coprime primes, then combine them. It also converts work modulo a composite number into independent work modulo its prime power factors.',
        example: 'To build n satisfying n ≡ 1 (mod 3) and n ≡ 2 (mod 5), CRT gives n ≡ 7 (mod 15) (indeed 7 ≡ 1 mod 3 and 7 ≡ 2 mod 5). To build n divisible by 2, 3 and 5 but not by 7, combine n ≡ 0 modulo 2, 3, 5 with n ≡ 1 modulo 7; CRT gives one class modulo 210.',
        question: typed(qp('imo-ho-crt', 'Find the smallest positive integer n with n ≡ 0 (mod 3), n ≡ 0 (mod 5) and n ≡ 1 (mod 7). Enter the integer.'), ['15'], 'n must be a multiple of 15. Multiples of 15 modulo 7 are 1, 1? 15 ≡ 1 (mod 7), so n = 15 already satisfies n ≡ 1 (mod 7). Thus the smallest positive n is 15.', 'n ≡ 0 mod 3 and mod 5 means n is a multiple of 15; check 15 modulo 7.', 'What is 15 modulo 7?')
      }
    ],
    recap: ['CRT: coprime moduli combine uniquely modulo their product.', 'To solve, substitute x = a + mt and invert m modulo n.', 'Non-coprime systems require compatibility modulo the pairwise gcds.'],
    final: numeric(qp('imo-ho-crt', 'Solve x ≡ 1 (mod 3) and x ≡ 2 (mod 4). Enter the smallest positive solution.'), 10, { tolerance: 0, why: 'Write x = 1 + 3t. Then 1 + 3t ≡ 2 (mod 4), so 3t ≡ 1 (mod 4). Since 3 × 3 = 9 ≡ 1, t ≡ 3 (mod 4), giving x = 1 + 9 = 10. Check: 10 ≡ 1 (mod 3) and 10 ≡ 2 (mod 4).', reteach: 'List numbers congruent to 1 mod 3: 1, 4, 7, 10, ... and test each modulo 4 for remainder 2.', hint: '1 + 3t ≡ 2 (mod 4) gives 3t ≡ 1 (mod 4).' })
  }));

  /* 4. Inequalities — Evan Chen */
  list.push(lesson({
    id: 'imo-ho-ineq', title: 'Olympiad inequalities: AM-GM, Cauchy and SOS (Evan Chen handout)', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo', unit: 'imo-handouts', unitTitle: 'Real handout lessons (Evan Chen, Yufei Zhao)',
    topicKey: 'imo inequalities amgm cauchy schwarz sos evan chen handout', keywords: ['imo', 'inequalities', 'am-gm', 'cauchy', 'evan chen', 'handout', 'sos'], estimatedMin: 25,
    summary: 'Use Evan Chen’s Olympiad Inequalities handout to pick the right inequality, check equality cases and prove polynomial inequalities via SOS.',
    sourceNote: srcNote('imo-ho-ineq'), sourceUrl: src('imo-ho-ineq').url, handoutSource: src('imo-ho-ineq').sourceTitle,
    practicePrefix: 'OnTask handout-based practice (not a past-paper question): ',
    glossary: [
      { term: 'AM-GM', definition: 'For nonnegative reals, the arithmetic mean is at least the geometric mean; equality iff all terms are equal.' },
      { term: 'Cauchy–Schwarz', definition: 'For real a_i, b_i, (Σ a_i b_i)² ≤ (Σ a_i²)(Σ b_i²).' },
      { term: 'SOS', definition: 'Sum of squares: rewrite a symmetric inequality as a sum of nonnegative squares (often weighted squares of differences).' },
      { term: 'Equality case', definition: 'The configuration where equality holds; checking it rules out wrong inequalities and guides substitutions.' }
    ],
    steps: [
      {
        title: 'AM-GM and equality cases',
        teach: 'AM-GM says (x1 + ... + xn)/n ≥ (x1...xn)^(1/n) for nonnegative reals, with equality exactly when all xi are equal. More generally, for positive weights or for products, split terms so the equality case matches the problem’s equality case. Before applying AM-GM, ask: what are the variables, are they nonnegative, and when is equality?',
        example: 'For x > 0, x + 1/x ≥ 2 by AM-GM on x and 1/x: (x + 1/x)/2 ≥ sqrt(x · 1/x) = 1. Equality occurs exactly at x = 1.',
        question: numeric(qp('imo-ho-ineq', 'Find the minimum value of x + 4/x for x > 0.'), 4, { tolerance: 0, why: 'By AM-GM, x + 4/x ≥ 2 sqrt(x · 4/x) = 4, with equality when x = 4/x, i.e. x = 2. So the minimum is 4.', reteach: 'Apply AM-GM to x and 4/x, then check when the two terms are equal.', hint: 'What is the product of x and 4/x?' })
      },
      {
        title: 'Cauchy–Schwarz and choosing terms',
        teach: 'Cauchy–Schwarz (Σ a_i b_i)² ≤ (Σ a_i²)(Σ b_i²) is useful when you see a square of a sum or a sum of fractions. To bound a sum of fractions Σ x_i²/y_i, use the Engel form Σ x_i²/y_i ≥ (Σ x_i)² / Σ y_i (for y_i > 0). Choosing which terms to call a_i and b_i is the skill; equality often requires a_i/b_i constant.',
        example: 'For positive a, b, c: 1/a + 1/b + 1/c ≥ 9/(a + b + c). Take x_i = 1 and y_i = a, b, c in Engel form: Σ 1/a ≥ (1 + 1 + 1)²/(a + b + c). Equality when a = b = c.',
        question: choice(qp('imo-ho-ineq', 'For positive x, y, which lower bound does Cauchy/Engel give for x²/y + y²/x?'), ['x + y', '2sqrt(xy)', 'xy'], 0, 'By Engel: x²/y + y²/x ≥ (x + y)²/(y + x) = x + y, with equality when x = y.', 'Write each numerator as a square and apply Σ x_i²/y_i ≥ (Σ x_i)²/Σ y_i.', 'Take x_1 = x, x_2 = y and denominators y, x.')
      },
      {
        title: 'SOS: turning a proof into squares',
        teach: 'For polynomial inequalities in symmetric variables, SOS rewrites the difference LHS − RHS − (nonnegative factor) as a sum of squares, for example using (a − b)², (b − c)², (c − a)². For three variables, symmetric quadratics can be written as a weighted sum of these squares; proving the weights are nonnegative proves the inequality and reveals the equality case.',
        example: 'a² + b² + c² − ab − bc − ca = ½[(a − b)² + (b − c)² + (c − a)²] ≥ 0. Equality iff a = b = c. This is the SOS proof that a² + b² + c² ≥ ab + bc + ca.',
        question: typed(qp('imo-ho-ineq', 'For which equality condition does a² + b² + c² = ab + bc + ca hold for real a, b, c? Enter the condition in words.'), ['a = b = c', 'all equal', 'a=b=c', 'all variables equal'], 'The SOS identity gives ½[(a − b)² + (b − c)² + (c − a)²] = 0, so all three squares vanish and a = b = c.', 'Each square in the SOS identity must be zero.', 'When is (a − b)² = 0?')
      }
    ],
    recap: ['AM-GM needs nonnegative terms; equality is the guide to splitting terms.', 'Engel/Cauchy bounds sums of fractions by a square over a sum.', 'SOS proves polynomial inequalities by nonnegative squares and shows equality.'],
    final: numeric(qp('imo-ho-ineq', 'For positive a, b with ab = 1, find the minimum value of a + b.'), 2, { tolerance: 0, why: 'By AM-GM, a + b ≥ 2 sqrt(ab) = 2, with equality at a = b = 1.', reteach: 'Apply AM-GM to a and b using the known product ab = 1.', hint: 'What is sqrt(ab)?' })
  }));

  /* 5. Counting in two ways — Yufei Zhao */
  list.push(lesson({
    id: 'imo-ho-doublecount', title: 'Counting in two ways (Yufei Zhao handout)', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo', unit: 'imo-handouts', unitTitle: 'Real handout lessons (Evan Chen, Yufei Zhao)',
    topicKey: 'imo double counting two ways combinatorics bijection yufei zhao handout', keywords: ['imo', 'combinatorics', 'double counting', 'two ways', 'yufei zhao', 'handout'], estimatedMin: 25,
    summary: 'Use Yufei Zhao’s Counting in Two Ways handout to choose the right objects to count, compare two counts and turn them into identities or bounds.',
    sourceNote: srcNote('imo-ho-doublecount'), sourceUrl: src('imo-ho-doublecount').url, handoutSource: src('imo-ho-doublecount').sourceTitle,
    practicePrefix: 'OnTask handout-based practice (not a past-paper question): ',
    glossary: [
      { term: 'Double counting', definition: 'Counting the same set of pairs or incidences in two different ways to equate two expressions.' },
      { term: 'Incidence', definition: 'A flag (point–line, vertex–edge, student–club) counted by summing over one side or the other.' },
      { term: 'Overcounting', definition: 'Counting a configuration once for each of its k representations and dividing by k.' },
      { term: 'Handshake lemma', definition: 'The sum of degrees in a graph is twice the number of edges.' }
    ],
    steps: [
      {
        title: 'Count the same thing in two orders',
        teach: 'Double counting starts by defining a set of ordered pairs or triples and counting it in two ways: first by summing over the first coordinate, then by summing over the second. If the two counts describe the same objects, they are equal. To prove an inequality, one ordering may be easy to bound while the other gives a useful lower bound.',
        example: 'In a group of n people, the number of handshakes between pairs is C(n, 2). Count by choosing the first person (n choices) and then the second (n − 1 choices); this counts every handshake twice, so n(n − 1)/2 = C(n, 2).',
        question: numeric(qp('imo-ho-doublecount', 'A tournament has n players and every pair plays once. If n = 10 and we double count ordered pairs of players, we get n(n − 1). What is the number of games n(n − 1)/2?'), 45, { tolerance: 0, why: 'Every game is an unordered pair, while n(n − 1) counts ordered pairs (player 1, player 2). Divide by 2: 10 × 9 / 2 = 45.', reteach: 'Compute 10 × 9 first, then halve it because each game was counted twice.', hint: 'Each game is counted as (A, B) and (B, A).' })
      },
      {
        title: 'Sums over rows and columns',
        teach: 'When a problem has a table, matrix or bipartite incidence, count by rows and by columns. This gives identities such as Σ_i (row sums) = Σ_j (column sums), or bounds by averaging. If every row has the same sum, the total gives the number of rows directly; if a row is bounded, the double count gives an existence statement.',
        example: 'A 5 × 5 grid contains numbers so every row sums to 15. Then the total of all entries is 5 × 15 = 75, so the columns (5 of them) have average sum 15; at least one column has sum at least 15 and at least one at most 15.',
        question: numeric(qp('imo-ho-doublecount', 'A 4 × 6 array has each of its 4 rows summing to 12. What is the total of all entries?'), 48, { tolerance: 0, why: 'Adding the four row sums counts every entry once: 4 × 12 = 48.', reteach: 'The sum of all entries equals the number of rows times the common row sum.', hint: 'Add 12 four times.' })
      },
      {
        title: 'Overcounting with symmetry',
        teach: 'Sometimes counting every object multiple times is easier: count all k-tuples or ordered choices, then divide by the number of times each object is counted. Make sure the overcounting factor is constant. This is the standard way to count subsets, cyclic arrangements, or to prove existence by the pigeonhole principle: if you count more objects than boxes, some box gets at least two.',
        example: 'Choose a committee of 3 from 10 people. Count ordered triples: 10 × 9 × 8; each committee is counted 3! = 6 times, so there are 720/6 = 120 committees.',
        question: choice(qp('imo-ho-doublecount', 'You count ordered triples of distinct people from 8 people: 8 × 7 × 6. Each unordered triple is counted how many times?'), ['3', '6', '8'], 1, 'An unordered triple of 3 people has 3! = 6 orderings, so the ordered count overcounts each triple by 6.', 'How many ways can you order three distinct people?', 'What is 3! ?')
      }
    ],
    recap: ['Define the set of pairs/incidences and count it twice in two orders.', 'Row sums equal column sums; averages give existence results.', 'When overcounting, divide by a constant symmetry factor and check it.'],
    final: numeric(qp('imo-ho-doublecount', 'In a graph every vertex has degree 4 and there are 12 edges. How many vertices are there?'), 6, { tolerance: 0, why: 'By the handshake lemma, the sum of all degrees is twice the number of edges: 2 × 12 = 24. With 4V = 24, there are V = 6 vertices.', reteach: 'Handshake lemma: sum of degrees = 2 × number of edges.', hint: 'For 12 edges, 2 × 12 = 24; divide by degree 4.' })
  }));

  /* 6. Tiling — Yufei Zhao */
  list.push(lesson({
    id: 'imo-ho-tiling', title: 'Tiling: colouring and weights (Yufei Zhao handout)', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo', unit: 'imo-handouts', unitTitle: 'Real handout lessons (Evan Chen, Yufei Zhao)',
    topicKey: 'imo tiling colouring weights invariants yufei zhao handout', keywords: ['imo', 'combinatorics', 'tiling', 'colouring', 'weights', 'invariant', 'yufei zhao', 'handout'], estimatedMin: 25,
    summary: 'Use Yufei Zhao’s Tiling: Coloring and Weights handout to prove impossibility with colouring invariants and construct tilings with signed weights.',
    sourceNote: srcNote('imo-ho-tiling'), sourceUrl: src('imo-ho-tiling').url, handoutSource: src('imo-ho-tiling').sourceTitle,
    practicePrefix: 'OnTask handout-based practice (not a past-paper question): ',
    glossary: [
      { term: 'Colouring invariant', definition: 'A colouring or weighting whose value is preserved (or changes predictably) under each tile, giving an obstruction.' },
      { term: 'Weighting', definition: 'Assigning numbers to cells so the total weight under two tilings must differ; often uses +1 and −1 or powers.' },
      { term: 'Tromino', definition: 'A tile made of three unit squares.' },
      { term: 'Domino', definition: 'A 1 × 2 or 2 × 1 tile covering two adjacent squares.' }
    ],
    steps: [
      {
        title: 'Chessboard colouring',
        teach: 'Colour cells black and white like a chessboard. Every 1 × 2 domino covers one black and one white cell, so a region tiled by dominoes must have equal numbers of black and white cells. More general colourings work for other tile shapes: choose a periodic colouring in which every tile covers prescribed colours, then compare totals.',
        example: 'A 2 × 3 rectangle has 3 black and 3 white cells. A 3 × 3 board has 5 black cells (corners and centre) and 4 white cells (edge middles). Remove a white edge-middle cell: 5 black and 3 white remain, so domino tiling is impossible. Remove a black corner instead: 4 and 4 remain, so chessboard colouring gives no obstruction.',
        question: numeric(qp('imo-ho-tiling', 'A 4 × 4 board has 8 black and 8 white cells. Remove one black cell and one white cell. What is the difference between the numbers of remaining black and white cells?'), 0, { tolerance: 0, why: 'Removing one of each colour keeps the numbers equal: 7 black and 7 white, difference 0.', reteach: 'Start with 8 black and 8 white; remove one from each count.', hint: '8 − 1 and 8 − 1.' })
      },
      {
        title: 'Weightings for stronger obstructions',
        teach: 'Colourings are a special case of weights. Assign each cell a number; compute the total weight of a region. If every allowed tile has total weight 0 (or a multiple of k), the region’s total weight must have the same property. When simple colourings fail, use weights that vary with row/column, such as alternating +1 and −1, or weights 1, 2, 4 scaled periodically.',
        example: 'On a 1 × n strip, colour positions A, B, C repeating. Every 1 × 3 tile covers one A, one B and one C. A 1 × 4 strip has colour counts 2, 1, 1, so it cannot be tiled by 1 × 3 tiles because the three colour counts are unequal.',
        question: choice(qp('imo-ho-tiling', 'Each L-tromino covers three cells of an L shape. On a chessboard colouring, what colour pattern can an L-tromino cover?'), ['Always 3 black', 'Either 2 black + 1 white, or 1 black + 2 white', 'Always 1 black + 2 white'], 1, 'An L-tromino consists of a 2 × 2 square missing one cell: among the four cells of a 2 × 2 square there are 2 black and 2 white, so removing one cell leaves either 2 black/1 white or 1 black/2 white.', 'Place an L-tromino inside a 2 × 2 chessboard square and look at its colours.', 'How many black and white cells are in a 2 × 2 block?')
      },
      {
        title: 'From obstruction to construction',
        teach: 'A weighting proves impossibility when the region’s total weight cannot be made from tile weights. For construction, you must give an explicit tiling or a clear recursive procedure, and prove it covers every cell exactly once. Do not stop at “it seems possible”: draw the pattern or describe how to extend it from smaller cases.',
        example: 'A 2 × n rectangle can always be tiled by n vertical dominoes, one covering each 2 × 1 column. Check that the tile dimensions match and no cell is covered twice.',
        question: written(qp('imo-ho-tiling', 'A 2 × n board is to be tiled with 2 × 1 dominoes. Describe a tiling and state for which n it works.'), [{ label: 'Uses vertical dominoes in each column', any: ['vertical', 'each column', 'column'] }, { label: 'Works for every positive integer n', any: ['every n', 'all n', 'any n', 'every positive'] }, { label: 'Mentions alternative horizontal pairs if n is even', any: ['horizontal', 'if n is even', 'pair of columns'] }], 2, 'Place one vertical domino in each of the n columns; this tiles the 2 × n board for every positive integer n. (If n is even, one may also pair adjacent columns and use horizontal dominoes.)', 'Look at each 2 × 1 column: it is exactly one vertical domino.', 'Can a vertical domino cover a whole column? How many columns are there?', 'Try n = 1, 2, 3.')
      }
    ],
    recap: ['Colourings prove domino/tromino obstructions when every tile has a fixed colour balance.', 'Weights generalise colourings and can give divisibility or parity invariants.', 'A complete tiling proof gives an explicit construction and checks coverage.'],
    final: choice(qp('imo-ho-tiling', 'A 3 × 3 board has 5 black and 4 white cells. Remove one white edge-middle cell. Can the remaining 8 cells be tiled by 1 × 2 dominoes?'), ['No — 5 black and 3 white remain, and every domino covers one of each colour', 'Yes — 8 cells is an even number', 'Yes — every region with equal area can be tiled by dominoes'], 0, 'After removing a white cell, 5 black and 3 white cells remain. Each domino covers one black and one white cell, so 3 white cells can cover only 3 dominoes (6 cells), leaving black cells uncovered. Hence tiling is impossible.', 'Count black and white cells after removing the cell; each domino covers one of each.', 'A domino always covers one black and one white cell. Are there enough white cells left to pair with all 5 black cells?')
  }));

  return list;
});
