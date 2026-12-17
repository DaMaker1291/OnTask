/*
 * OnTask olympiad practice generators. Fresh IMO-style maths and IChO-style
 * chemistry problems with worked steps, units, tolerance and hints. No network.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./gen-util'));
  else root.OnTaskOlympiadGen = factory(root.OnTaskGenUtil);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (U) {
  'use strict';
  const { int, pick, gcd, round, num, makeLesson } = U;
  const NOTE = 'Generated olympiad-style practice with fresh numbers. Work through the method and check rounding or notation with your teacher, textbook or Freebuff.';
  function K_typed(prompt, accept, why, reteach, hint) {
    return { type: 'typed', prompt: prompt, accept: Array.isArray(accept) ? accept : [accept], why: why || '', reteach: reteach || '', hint: hint || '' };
  }

  function powmod(a, e, m) { let r = 1; a = a % m; while (e > 0) { if (e & 1) r = (r * a) % m; a = (a * a) % m; e = Math.floor(e / 2); } return r; }
  function invmod(a, m) { for (let x = 1; x < m; x++) if ((a * x) % m === 1) return x; return 0; }
  function comb(n, k) { if (k < 0 || k > n) return 0; k = Math.min(k, n - k); let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
  function lcm(a, b) { return a / gcd(a, b) * b; }

  const IMO = [
    {
      key: 'modular-power', title: 'Modular exponentiation', keywords: ['modular exponentiation', 'modular arithmetic', 'power mod', 'fermat', 'imo number theory'],
      build: function (rng, ctx) {
        const m = pick(rng, [7, 11, 13, 17, 19]); const a = int(rng, 2, m - 1); const e = int(rng, 9, 40);
        const ans = powmod(a, e, m); const e1 = Math.floor(e / 2), e2 = e - e1;
        const p1 = powmod(a, e1, m), p2 = powmod(a, e2, m);
        const steps = [
          { title: 'Repeated squaring', teach: 'To find a^e mod m, write e in binary and repeatedly square the base modulo m. Each squaring doubles the exponent, so the work is O(log e) multiplications instead of e.', example: 'For 2^10 mod 7: 2^2 ≡ 4, 2^4 ≡ 2, 2^8 ≡ 4 (mod 7), so 2^10 = 2^8 × 2^2 ≡ 4 × 4 = 16 ≡ 2 (mod 7).', question: num('Work out ' + a + '^' + e + ' mod ' + m + '. Give the remainder from 0 to ' + (m - 1) + '.', ans, { tolerance: 0, why: 'Repeated squaring gives ' + a + '^' + e + ' ≡ ' + ans + ' (mod ' + m + ').', reteach: 'Split the exponent into powers of two, square modulo ' + m + ' at each step, then multiply the needed residues modulo ' + m + '.', hint: 'Write ' + e + ' as a sum of powers of two and square modulo ' + m + '.' }) },
          { title: 'Check with a factor split', teach: 'A second route splits the exponent: a^e = a^' + e1 + ' × a^' + e2 + '. Reducing each factor modulo m first keeps the numbers small and gives a useful check.', example: a + '^' + e1 + ' ≡ ' + p1 + ' and ' + a + '^' + e2 + ' ≡ ' + p2 + ' (mod ' + m + '), so the product is ' + p1 + ' × ' + p2 + ' ≡ ' + ans + ' (mod ' + m + ').', question: num('Using the split ' + e + ' = ' + e1 + ' + ' + e2 + ', what is ' + a + '^' + e1 + ' mod ' + m + '?', p1, { tolerance: 0, why: a + '^' + e1 + ' ≡ ' + p1 + ' (mod ' + m + ').', reteach: 'Use repeated squaring for the smaller exponent ' + e1 + ' and reduce modulo ' + m + '.', hint: 'Halve ' + e1 + ' repeatedly and square modulo ' + m + '.' }) }
        ];
        return makeLesson({ title: 'IMO practice: modular exponentiation', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo', unitTitle: 'Random olympiad practice', generator: 'olympiad-imo:modular-power', accuracyNote: NOTE, keywords: ['imo', 'olympiad', 'modular arithmetic', ctx.topicLabel.toLowerCase()], summary: 'Find large powers modulo m with repeated squaring and a factor-split check.', glossary: [{ term: 'modular exponentiation', definition: 'Computing a^e mod m efficiently by repeated squaring.' }, { term: 'residue', definition: 'The remainder left after division by the modulus.' }], steps: steps, recap: ['Write the exponent in binary and square modulo m.', 'Multiply the residues for the powers of two that appear.', 'A factor split gives an independent check.'], final: num('Final check: what is ' + a + '^' + (e + 1) + ' mod ' + m + '?', powmod(a, e + 1, m), { tolerance: 0, why: 'Multiply the previous residue ' + ans + ' by ' + a + ' modulo ' + m + ' to get ' + powmod(a, e + 1, m) + '.', reteach: 'Use ' + a + '^' + (e + 1) + ' = ' + a + '^' + e + ' × ' + a + ' and reduce modulo ' + m + '.', hint: 'Multiply the answer to the first step by ' + a + ' and reduce modulo ' + m + '.' }) });
      }
    },
    {
      key: 'linear-congruence', title: 'Linear congruences', keywords: ['linear congruence', 'modular inverse', 'congruence', 'modular arithmetic', 'imo number theory'],
      build: function (rng, ctx) {
        const m = pick(rng, [7, 11, 13, 17, 19]); let a = int(rng, 2, m - 1); while (gcd(a, m) !== 1) a = int(rng, 2, m - 1); const b = int(rng, 1, m - 1); const inv = invmod(a, m); const x = (b * inv) % m;
        const steps = [
          { title: 'Multiply by the modular inverse', teach: 'If gcd(a, m) = 1, then a has a modular inverse a⁻¹ with a·a⁻¹ ≡ 1 (mod m). Multiplying ax ≡ b (mod m) by a⁻¹ gives x ≡ b·a⁻¹ (mod m).', example: 'Solve 3x ≡ 5 (mod 7). Since 3×5 = 15 ≡ 1, the inverse of 3 is 5. Then x ≡ 5×5 = 25 ≡ 4 (mod 7).', question: num('Find the inverse of ' + a + ' modulo ' + m + '. Give a number from 1 to ' + (m - 1) + '.', inv, { tolerance: 0, why: a + ' × ' + inv + ' = ' + (a * inv) + ' ≡ 1 (mod ' + m + ').', reteach: 'Test multiples of ' + a + ' modulo ' + m + ' until the remainder is 1.', hint: 'Look for a multiple of ' + a + ' that is one more than a multiple of ' + m + '.' }) },
          { title: 'Solve the congruence', teach: 'Once you have the inverse, multiply both sides by it. The solution is unique modulo m when gcd(a, m) = 1.', example: 'For ' + a + 'x ≡ ' + b + ' (mod ' + m + '), multiply by ' + inv + ': x ≡ ' + b + '×' + inv + ' ≡ ' + x + ' (mod ' + m + ').', question: num('Solve ' + a + 'x ≡ ' + b + ' (mod ' + m + '). Give the smallest non-negative solution.', x, { tolerance: 0, why: 'x ≡ ' + b + ' × ' + inv + ' ≡ ' + x + ' (mod ' + m + ').', reteach: 'Multiply ' + b + ' by the inverse ' + inv + ' and take the remainder modulo ' + m + '.', hint: 'Use the inverse from the previous step.' }) }
        ];
        return makeLesson({ title: 'IMO practice: linear congruences', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo', unitTitle: 'Random olympiad practice', generator: 'olympiad-imo:linear-congruence', accuracyNote: NOTE, keywords: ['imo', 'olympiad', 'linear congruence', 'modular inverse', ctx.topicLabel.toLowerCase()], summary: 'Solve ax ≡ b (mod m) by finding a modular inverse.', glossary: [{ term: 'modular inverse', definition: 'A number a⁻¹ with a·a⁻¹ ≡ 1 (mod m), which exists when gcd(a, m) = 1.' }], steps: steps, recap: ['A modular inverse exists when gcd(a, m) = 1.', 'Multiply both sides of the congruence by the inverse.', 'Reduce the result modulo m to the smallest non-negative solution.'], final: num('Final check: solve ' + a + 'x ≡ ' + ((b + 1) % m || 1) + ' (mod ' + m + '). Give the smallest non-negative solution.', (((b + 1) % m || 1) * inv) % m, { tolerance: 0, why: 'Multiply the right side by ' + inv + ' and reduce modulo ' + m + '.', reteach: 'Use x ≡ b × ' + inv + ' (mod ' + m + ') with the new right side.', hint: 'Use the same inverse ' + inv + '.' }) });
      }
    },
    {
      key: 'gcd-bezout', title: 'GCD and LCM', keywords: ['gcd', 'lcm', 'euclidean algorithm', 'bezout', 'imo number theory'],
      build: function (rng, ctx) {
        const a = int(rng, 24, 180), b = int(rng, 18, 150); const g = gcd(a, b); const l = lcm(a, b);
        const steps = [
          { title: 'Euclidean algorithm', teach: 'The Euclidean algorithm replaces (a, b) by (b, a mod b) until the remainder is 0. The last non-zero remainder is gcd(a, b).', example: 'gcd(84, 36): 84 = 2×36 + 12, 36 = 3×12 + 0, so gcd(84, 36) = 12.', question: num('Find gcd(' + a + ', ' + b + ').', g, { tolerance: 0, why: 'The Euclidean algorithm ends at gcd(' + a + ', ' + b + ') = ' + g + '.', reteach: 'Divide the larger number by the smaller, then replace the pair by the divisor and remainder until the remainder is 0.', hint: 'Write ' + a + ' = q×' + b + ' + r and continue with (' + b + ', r).' }) },
          { title: 'LCM from the GCD', teach: 'For positive integers, gcd(a, b) × lcm(a, b) = a × b. This gives the LCM quickly once the GCD is known.', example: 'gcd(84, 36) = 12, so lcm(84, 36) = 84×36/12 = 252.', question: num('Find lcm(' + a + ', ' + b + ').', l, { tolerance: 0, why: 'lcm(' + a + ', ' + b + ') = ' + a + '×' + b + '/' + g + ' = ' + l + '.', reteach: 'Multiply the two numbers and divide by their GCD ' + g + '.', hint: 'Use a×b ÷ gcd(a, b).' }) }
        ];
        return makeLesson({ title: 'IMO practice: GCD and LCM', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo', unitTitle: 'Random olympiad practice', generator: 'olympiad-imo:gcd-bezout', accuracyNote: NOTE, keywords: ['imo', 'olympiad', 'gcd', 'lcm', 'euclidean algorithm', ctx.topicLabel.toLowerCase()], summary: 'Use the Euclidean algorithm and gcd(a,b)·lcm(a,b) = ab.', glossary: [{ term: 'Euclidean algorithm', definition: 'Repeatedly replace (a,b) by (b, a mod b) to find gcd(a,b).' }], steps: steps, recap: ['The Euclidean algorithm finds the GCD using remainders.', 'gcd(a,b) × lcm(a,b) = a × b for positive integers.'], final: num('Final check: what is gcd(' + (a + b) + ', ' + b + ')?', gcd(a + b, b), { tolerance: 0, why: 'gcd(a + b, b) = gcd(a, b) = ' + g + '.', reteach: 'Use gcd(a + b, b) = gcd(a, b).', hint: 'Subtracting a multiple of b does not change the GCD.' }) });
      }
    },
    {
      key: 'amgm-min', title: 'AM-GM minimum', keywords: ['am-gm', 'am gm', 'inequality', 'minimum', 'imo algebra'],
      build: function (rng, ctx) {
        const k = pick(rng, [4, 9, 16, 25, 36, 49]); const root = Math.sqrt(k); const ans = 2 * root;
        const steps = [
          { title: 'Apply AM-GM', teach: 'For positive x, the two terms x and k/x have constant product k. AM-GM says x + k/x ≥ 2√(x·k/x) = 2√k, with equality when x = k/x.', example: 'For x > 0, x + 9/x ≥ 2√9 = 6. Equality holds at x = 3 because 3 + 9/3 = 6.', question: num('Find the minimum value of x + ' + k + '/x for x > 0.', ans, { tolerance: 0.001, why: 'AM-GM gives x + ' + k + '/x ≥ 2√' + k + ' = ' + ans + ', with equality at x = ' + root + '.', reteach: 'The product of the two terms is ' + k + ', so the minimum is 2√' + k + '.', hint: 'Use a + b ≥ 2√(ab) with a = x and b = ' + k + '/x.' }) },
          { title: 'Find the equality point', teach: 'Equality in AM-GM holds when the two terms are equal. Setting x = k/x gives x² = k, so x = √k for positive x.', example: 'For x + 16/x, equality needs x = 16/x, so x² = 16 and x = 4.', question: num('At what positive value of x does x + ' + k + '/x reach its minimum?', root, { tolerance: 0.001, why: 'Equality needs x = ' + k + '/x, so x² = ' + k + ' and x = ' + root + '.', reteach: 'Set the two terms equal: x = ' + k + '/x, then solve x² = ' + k + '.', hint: 'Equality in AM-GM happens when the two terms are equal.' }) }
        ];
        return makeLesson({ title: 'IMO practice: AM-GM minimum', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo', unitTitle: 'Random olympiad practice', generator: 'olympiad-imo:amgm-min', accuracyNote: NOTE, keywords: ['imo', 'olympiad', 'am-gm', 'inequality', ctx.topicLabel.toLowerCase()], summary: 'Minimise x + k/x with AM-GM and find the equality point.', glossary: [{ term: 'AM-GM', definition: 'For non-negative a and b, (a+b)/2 ≥ √(ab), with equality when a = b.' }], steps: steps, recap: ['AM-GM bounds a sum by the square root of the product.', 'Equality holds when the terms are equal.'], final: num('Final check: find the minimum of x + ' + (k * 4) + '/x for x > 0.', 4 * root, { tolerance: 0.001, why: '2√' + (k * 4) + ' = 2×' + (2 * root) + ' = ' + (4 * root) + '.', reteach: 'Use 2√(k×4) = 2×2√k.', hint: 'Take the square root of ' + (k * 4) + ' and double it.' }) });
      }
    },
    {
      key: 'counting-paths', title: 'Counting lattice paths', keywords: ['counting', 'lattice paths', 'combinations', 'binomial', 'imo combinatorics'],
      build: function (rng, ctx) {
        const a = int(rng, 3, 8), b = int(rng, 2, 6); const n = a + b; const ans = comb(n, a);
        const steps = [
          { title: 'Encode a path as a word', teach: 'A shortest path on a grid from (0,0) to (a,b) uses exactly a right steps and b up steps. Each path is a word with a R letters and b U letters.', example: 'From (0,0) to (3,2), a path has 3 R and 2 U moves, for example R R U R U.', question: num('How many moves are in a shortest path from (0,0) to (' + a + ',' + b + ')?', n, { tolerance: 0, why: 'The path needs ' + a + ' right moves and ' + b + ' up moves, so ' + n + ' moves in total.', reteach: 'Add the two coordinate changes: ' + a + ' + ' + b + '.', hint: 'Add the horizontal and vertical distances.' }) },
          { title: 'Choose positions for the right moves', teach: 'Choose which a of the n positions are R moves; the rest are U. The number of paths is C(n, a) = n!/(a!b!).', example: 'From (0,0) to (3,2): C(5,3) = 10 paths.', question: num('How many shortest paths go from (0,0) to (' + a + ',' + b + ')?', ans, { tolerance: 0, why: 'Choose ' + a + ' right moves from ' + n + ' positions: C(' + n + ',' + a + ') = ' + ans + '.', reteach: 'Use C(' + n + ',' + a + ') = ' + n + '! / (' + a + '! × ' + b + '!).', hint: 'Choose the positions of the ' + a + ' right moves among ' + n + ' moves.' }) }
        ];
        return makeLesson({ title: 'IMO practice: counting lattice paths', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo', unitTitle: 'Random olympiad practice', generator: 'olympiad-imo:counting-paths', accuracyNote: NOTE, keywords: ['imo', 'olympiad', 'counting', 'combinations', 'lattice paths', ctx.topicLabel.toLowerCase()], summary: 'Count shortest grid paths by encoding them as words and using binomial coefficients.', glossary: [{ term: 'binomial coefficient', definition: 'C(n,k) counts ways to choose k positions from n; C(n,k) = n!/(k!(n−k)!).' }], steps: steps, recap: ['A shortest grid path is a word of R and U moves.', 'The count is C(a+b, a).'], final: num('Final check: how many shortest paths go from (0,0) to (' + (a + 1) + ',' + b + ')?', comb(n + 1, a + 1), { tolerance: 0, why: 'C(' + (n + 1) + ',' + (a + 1) + ') = ' + comb(n + 1, a + 1) + '.', reteach: 'Use C(' + (n + 1) + ',' + (a + 1) + ') with the new total moves.', hint: 'There are now ' + (n + 1) + ' moves; choose ' + (a + 1) + ' right moves.' }) });
      }
    },
    {
      key: 'pigeonhole', title: 'Pigeonhole bound', keywords: ['pigeonhole', 'pigeonhole principle', 'minimum', 'imo combinatorics'],
      build: function (rng, ctx) {
        const boxes = int(rng, 4, 12), k = int(rng, 2, 5); const ans = boxes * (k - 1) + 1;
        const steps = [
          { title: 'Worst case without a match', teach: 'To avoid k objects in one box, each of the n boxes can hold at most k − 1 objects. That allows at most n(k − 1) objects in total.', example: 'With 7 boxes and k = 3, you can place at most 7×2 = 14 objects without any box having 3.', question: num('There are ' + boxes + ' boxes. What is the largest number of objects you can place so that no box has ' + k + ' objects?', boxes * (k - 1), { tolerance: 0, why: 'Each box can hold at most ' + (k - 1) + ' objects, so ' + boxes + '×' + (k - 1) + ' = ' + (boxes * (k - 1)) + '.', reteach: 'Put ' + (k - 1) + ' objects in every one of the ' + boxes + ' boxes.', hint: 'Give every box one fewer than ' + k + ' objects.' }) },
          { title: 'One more forces a box', teach: 'Adding one more object must go into some box, pushing that box to k objects. So n(k − 1) + 1 objects guarantee k in one box.', example: 'With 7 boxes and k = 3, 15 objects guarantee that some box has at least 3.', question: num('What is the smallest number of objects that guarantees some box has at least ' + k + ' objects when there are ' + boxes + ' boxes?', ans, { tolerance: 0, why: boxes + '×' + (k - 1) + ' + 1 = ' + ans + '.', reteach: 'Take the largest safe total and add 1.', hint: 'Add 1 to the largest safe total.' }) }
        ];
        return makeLesson({ title: 'IMO practice: pigeonhole bound', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo', unitTitle: 'Random olympiad practice', generator: 'olympiad-imo:pigeonhole', accuracyNote: NOTE, keywords: ['imo', 'olympiad', 'pigeonhole', 'combinatorics', ctx.topicLabel.toLowerCase()], summary: 'Find the threshold that forces k objects into one of n boxes.', glossary: [{ term: 'pigeonhole principle', definition: 'If more than n(k−1) objects go into n boxes, some box contains at least k objects.' }], steps: steps, recap: ['The largest safe total is n(k − 1).', 'Adding one more object forces k in some box.'], final: num('Final check: with ' + (boxes + 2) + ' boxes, what is the smallest number of objects that guarantees at least ' + k + ' in one box?', (boxes + 2) * (k - 1) + 1, { tolerance: 0, why: '(' + (boxes + 2) + ')×' + (k - 1) + ' + 1 = ' + ((boxes + 2) * (k - 1) + 1) + '.', reteach: 'Use n(k − 1) + 1 with n = ' + (boxes + 2) + '.', hint: 'Multiply ' + (boxes + 2) + ' by ' + (k - 1) + ' and add 1.' }) });
      }
    },
    {
      key: 'vieta-symmetric', title: 'Vieta symmetric sums', keywords: ['vieta', 'quadratic', 'roots', 'symmetric sums', 'imo algebra'],
      build: function (rng, ctx) {
        const r1 = int(rng, 1, 9), r2 = int(rng, 1, 9); const sum = r1 + r2, prod = r1 * r2; const ans = sum * sum - 2 * prod;
        const steps = [
          { title: 'Read the roots from Vieta', teach: 'For x² − Sx + P = 0, Vieta gives α + β = S and αβ = P without solving the quadratic.', example: 'For x² − 7x + 10 = 0, α + β = 7 and αβ = 10.', question: num('For x² − ' + sum + 'x + ' + prod + ' = 0, what is the sum of the roots α + β?', sum, { tolerance: 0, why: 'Vieta gives α + β = −(−' + sum + ')/1 = ' + sum + '.', reteach: 'For x² + bx + c = 0, the sum of roots is −b.', hint: 'Compare with x² − Sx + P = 0.' }) },
          { title: 'Build symmetric expressions', teach: 'Any symmetric expression in α and β can be written using S = α + β and P = αβ. In particular α² + β² = S² − 2P.', example: 'If α + β = 7 and αβ = 10, then α² + β² = 7² − 2×10 = 29.', question: num('For the same quadratic, find α² + β².', ans, { tolerance: 0, why: 'α² + β² = (α + β)² − 2αβ = ' + sum + '² − 2×' + prod + ' = ' + ans + '.', reteach: 'Square the sum and subtract twice the product.', hint: 'Use (α + β)² − 2αβ.' }) }
        ];
        return makeLesson({ title: 'IMO practice: Vieta symmetric sums', subject: 'Mathematics', category: 'maths', level: 'A', track: 'imo', unitTitle: 'Random olympiad practice', generator: 'olympiad-imo:vieta-symmetric', accuracyNote: NOTE, keywords: ['imo', 'olympiad', 'vieta', 'quadratic', 'symmetric sums', ctx.topicLabel.toLowerCase()], summary: 'Use Vieta to evaluate symmetric expressions in the roots of a quadratic.', glossary: [{ term: 'Vieta formulas', definition: 'For ax² + bx + c = 0, α + β = −b/a and αβ = c/a.' }], steps: steps, recap: ['Vieta gives the sum and product of roots directly.', 'α² + β² = (α + β)² − 2αβ.'], final: num('Final check: for x² − ' + sum + 'x + ' + prod + ' = 0, find (α − β)².', sum * sum - 4 * prod, { tolerance: 0, why: '(α − β)² = (α + β)² − 4αβ = ' + sum + '² − 4×' + prod + ' = ' + (sum * sum - 4 * prod) + '.', reteach: 'Use (α − β)² = S² − 4P.', hint: 'Subtract four times the product from the square of the sum.' }) });
      }
    }
  ];

  const ICHO = [
    {
      key: 'titration', title: 'Acid-base titration', keywords: ['titration', 'acid base', 'concentration', 'moles', 'icho stoichiometry'],
      build: function (rng, ctx) {
        const cAcid = pick(rng, [0.05, 0.1, 0.12, 0.2]); const vAcid = pick(rng, [20, 25, 30]); const vBase = pick(rng, [15, 20, 25]); const nAcid = cAcid * vAcid / 1000; const cBase = nAcid / (vBase / 1000);
        const steps = [
          { title: 'Moles of the standard solution', teach: 'Convert volume from cm³ to dm³ by dividing by 1000. Then n = c × V. In a 1:1 acid-base reaction, the mole ratio is 1:1.', example: '25.0 cm³ of 0.100 mol dm⁻³ HCl contains 0.100 × 0.0250 = 0.00250 mol HCl.', question: num('Calculate the moles of acid in ' + vAcid + ' cm³ of ' + cAcid + ' mol dm⁻³ acid.', nAcid, { tolerance: 0.00001, unit: 'mol', why: 'n = cV = ' + cAcid + ' × ' + (vAcid / 1000) + ' = ' + nAcid + ' mol.', reteach: 'Divide ' + vAcid + ' cm³ by 1000 to get dm³, then multiply by ' + cAcid + ' mol dm⁻³.', hint: 'Convert cm³ to dm³ first.' }) },
          { title: 'Use the mole ratio', teach: 'For a 1:1 reaction, moles of base equal moles of acid. Then concentration of base = moles ÷ volume of base in dm³.', example: 'If 0.00250 mol acid reacts with 20.0 cm³ base, [base] = 0.00250 ÷ 0.0200 = 0.125 mol dm⁻³.', question: num('The acid reacts 1:1 with ' + vBase + ' cm³ of base. Find the concentration of the base in mol dm⁻³.', cBase, { tolerance: 0.001, unit: 'mol dm^-3', why: 'n(base) = ' + nAcid + ' mol; [base] = ' + nAcid + ' ÷ ' + (vBase / 1000) + ' = ' + round(cBase, 4) + ' mol dm⁻³.', reteach: 'Use the same moles of acid, divide by the base volume in dm³.', hint: 'Concentration = moles ÷ volume in dm³.' }) }
        ];
        return makeLesson({ title: 'IChO practice: acid-base titration', subject: 'Chemistry', category: 'chemistry', level: 'A', track: 'icho', unitTitle: 'Random olympiad practice', generator: 'olympiad-icho:titration', accuracyNote: NOTE, keywords: ['icho', 'olympiad', 'titration', 'concentration', ctx.topicLabel.toLowerCase()], summary: 'Calculate an unknown base concentration from a 1:1 acid-base titration.', glossary: [{ term: 'titration', definition: 'A volumetric method to find concentration using a reaction of known stoichiometry.' }, { term: 'mole ratio', definition: 'The ratio of amounts in a balanced equation.' }], steps: steps, recap: ['Convert cm³ to dm³ before using n = cV.', 'Use the balanced equation mole ratio.', 'Concentration = moles ÷ volume in dm³.'], final: num('Final check: what volume of the same base in cm³ would neutralise ' + (vAcid + 5) + ' cm³ of the same acid?', round((nAcid * ((vAcid + 5) / vAcid)) / cBase * 1000, 2), { tolerance: 0.1, unit: 'cm^3', why: 'Moles of acid scale by ' + ((vAcid + 5) / vAcid) + '; divide by the base concentration and convert to cm³.', reteach: 'Find the new moles of acid, divide by ' + round(cBase, 4) + ' mol dm⁻³, then multiply by 1000.', hint: 'Scale the acid moles, then use V = n/c.' }) });
      }
    },
    {
      key: 'ideal-gas', title: 'Ideal gas equation', keywords: ['ideal gas', 'pv=nrt', 'gas laws', 'moles', 'icho physical'],
      build: function (rng, ctx) {
        const n = pick(rng, [0.25, 0.5, 1, 1.5, 2]); const T = pick(rng, [273, 298, 300, 350]); const pKpa = pick(rng, [100, 120, 150, 200]); const V = n * 8.314 * T / (pKpa * 1000) * 1000; // dm3
        const steps = [
          { title: 'Convert to SI units', teach: 'Use p in Pa, V in m³, n in mol and T in K. R = 8.314 J mol⁻¹ K⁻¹. Convert kPa to Pa (×1000) and °C to K (+273.15).', example: '100 kPa = 100000 Pa and 25 °C = 298.15 K.', question: num('Convert ' + pKpa + ' kPa to Pa.', pKpa * 1000, { tolerance: 0, unit: 'Pa', why: '1 kPa = 1000 Pa, so ' + pKpa + ' kPa = ' + (pKpa * 1000) + ' Pa.', reteach: 'Multiply by 1000.', hint: 'kilo means 1000.' }) },
          { title: 'Rearrange pV = nRT', teach: 'For volume, V = nRT/p. The result is in m³; multiply by 1000 to convert to dm³.', example: '1 mol at 298 K and 100000 Pa: V = 1×8.314×298/100000 = 0.0248 m³ = 24.8 dm³.', question: num('Find the volume in dm³ of ' + n + ' mol of gas at ' + T + ' K and ' + pKpa + ' kPa.', round(V, 2), { tolerance: 0.1, unit: 'dm^3', why: 'V = nRT/p = ' + n + '×8.314×' + T + '/' + (pKpa * 1000) + ' m³ = ' + round(V / 1000, 5) + ' m³ = ' + round(V, 2) + ' dm³.', reteach: 'Use V = nRT/p with p in Pa, then multiply by 1000 for dm³.', hint: 'Use R = 8.314 and p in Pa.' }) }
        ];
        return makeLesson({ title: 'IChO practice: ideal gas equation', subject: 'Chemistry', category: 'chemistry', level: 'A', track: 'icho', unitTitle: 'Random olympiad practice', generator: 'olympiad-icho:ideal-gas', accuracyNote: NOTE, keywords: ['icho', 'olympiad', 'ideal gas', 'pv=nrt', ctx.topicLabel.toLowerCase()], summary: 'Use pV = nRT with correct units to find a gas volume.', glossary: [{ term: 'ideal gas equation', definition: 'pV = nRT with p in Pa, V in m³, T in K and R = 8.314 J mol⁻¹ K⁻¹.' }], steps: steps, recap: ['Convert kPa to Pa and °C to K.', 'V = nRT/p gives m³; multiply by 1000 for dm³.'], final: num('Final check: how many moles are in ' + round(V, 1) + ' dm³ at ' + T + ' K and ' + pKpa + ' kPa?', n, { tolerance: 0.01, unit: 'mol', why: 'n = pV/RT with V in m³ gives ' + n + ' mol.', reteach: 'Convert dm³ to m³, then use n = pV/RT.', hint: 'Rearrange pV = nRT for n.' }) });
      }
    },
    {
      key: 'calorimetry', title: 'Calorimetry', keywords: ['calorimetry', 'enthalpy', 'q=mc delta t', 'specific heat capacity', 'icho thermo'],
      build: function (rng, ctx) {
        const m = pick(rng, [50, 100, 150, 200]); const dT = pick(rng, [4, 6, 8, 10, 12]); const qJ = m * 4.18 * dT; const qKj = qJ / 1000;
        const steps = [
          { title: 'Use q = mcΔT', teach: 'Heat absorbed by a solution is q = m c ΔT. For dilute aqueous solutions, c = 4.18 J g⁻¹ K⁻¹ and m is the mass of solution in grams.', example: '50.0 g of water rises by 6.0 °C: q = 50.0×4.18×6.0 = 1254 J.', question: num('Calculate the heat absorbed in joules when ' + m + ' g of solution rises by ' + dT + ' °C. Use c = 4.18 J g⁻¹ K⁻¹.', qJ, { tolerance: 1, unit: 'J', why: 'q = mcΔT = ' + m + '×4.18×' + dT + ' = ' + qJ + ' J.', reteach: 'Multiply mass × 4.18 × temperature change.', hint: 'q = m × c × ΔT.' }) },
          { title: 'Convert to kJ and sign', teach: 'Divide by 1000 to convert J to kJ. If the solution gets hotter, the reaction released heat, so ΔH is negative.', example: '1254 J = 1.254 kJ released, so ΔH = −1.25 kJ for that amount.', question: num('Convert ' + qJ + ' J to kJ.', round(qKj, 3), { tolerance: 0.002, unit: 'kJ', why: qJ + ' J ÷ 1000 = ' + round(qKj, 3) + ' kJ.', reteach: 'Divide joules by 1000.', hint: '1 kJ = 1000 J.' }) }
        ];
        return makeLesson({ title: 'IChO practice: calorimetry', subject: 'Chemistry', category: 'chemistry', level: 'A', track: 'icho', unitTitle: 'Random olympiad practice', generator: 'olympiad-icho:calorimetry', accuracyNote: NOTE, keywords: ['icho', 'olympiad', 'calorimetry', 'enthalpy', ctx.topicLabel.toLowerCase()], summary: 'Calculate heat energy with q = mcΔT and convert to kJ.', glossary: [{ term: 'calorimetry', definition: 'Measuring heat change using q = mcΔT.' }, { term: 'specific heat capacity', definition: 'Energy needed to raise 1 g of a substance by 1 K; water is 4.18 J g⁻¹ K⁻¹.' }], steps: steps, recap: ['q = mcΔT with m in grams and c = 4.18 J g⁻¹ K⁻¹ for water.', 'Divide by 1000 for kJ; exothermic reactions have negative ΔH.'], final: num('Final check: if the same ' + m + ' g of solution cools by ' + dT + ' °C, what is the magnitude of the heat change in kJ?', round(qKj, 3), { tolerance: 0.002, unit: 'kJ', why: 'The magnitude is the same: ' + round(qKj, 3) + ' kJ.', reteach: 'Use q = mcΔT with the same temperature change size.', hint: 'Cooling releases the same amount of heat.' }) });
      }
    },
    {
      key: 'first-order', title: 'First-order half-life', keywords: ['first order', 'half-life', 'kinetics', 'integrated rate law', 'icho kinetics'],
      build: function (rng, ctx) {
        const k = pick(rng, [0.01, 0.02, 0.05, 0.1]); const tHalf = Math.LN2 / k; const n = int(rng, 2, 5); const c0 = pick(rng, [0.8, 1.0, 1.2, 2.0]); const c = c0 / Math.pow(2, n);
        const steps = [
          { title: 'Half-life for first order', teach: 'For a first-order reaction, t½ = ln 2 / k. The half-life is constant and does not depend on concentration.', example: 'If k = 0.020 s⁻¹, t½ = 0.693/0.020 = 34.7 s.', question: num('A first-order reaction has k = ' + k + ' s⁻¹. Find its half-life in seconds.', round(tHalf, 2), { tolerance: 0.05, unit: 's', why: 't½ = ln 2 / k = 0.6931/' + k + ' = ' + round(tHalf, 2) + ' s.', reteach: 'Divide ln 2 (0.693) by the rate constant ' + k + '.', hint: 'Use t½ = ln 2 / k.' }) },
          { title: 'Concentration after n half-lives', teach: 'Each half-life halves the concentration: [A] = [A]₀ / 2ⁿ after n half-lives.', example: 'Starting at 1.00 mol dm⁻³, after 3 half-lives [A] = 1.00/8 = 0.125 mol dm⁻³.', question: num('Starting with ' + c0 + ' mol dm⁻³, what is the concentration after ' + n + ' half-lives?', c, { tolerance: 0.001, unit: 'mol dm^-3', why: 'Divide by 2^' + n + ' = ' + Math.pow(2, n) + ': ' + c0 + '/' + Math.pow(2, n) + ' = ' + c + ' mol dm⁻³.', reteach: 'Halve the concentration ' + n + ' times.', hint: 'Divide by 2 raised to the number of half-lives.' }) }
        ];
        return makeLesson({ title: 'IChO practice: first-order half-life', subject: 'Chemistry', category: 'chemistry', level: 'A', track: 'icho', unitTitle: 'Random olympiad practice', generator: 'olympiad-icho:first-order', accuracyNote: NOTE, keywords: ['icho', 'olympiad', 'first order', 'half-life', 'kinetics', ctx.topicLabel.toLowerCase()], summary: 'Use the first-order half-life and repeated halving.', glossary: [{ term: 'first-order reaction', definition: 'A reaction with rate = k[A]; its half-life is ln 2 / k.' }], steps: steps, recap: ['t½ = ln 2 / k for first-order kinetics.', 'After n half-lives, concentration is divided by 2ⁿ.'], final: num('Final check: how many seconds until the concentration falls to one eighth of its initial value?', round(3 * tHalf, 2), { tolerance: 0.1, unit: 's', why: 'One eighth needs 3 half-lives: 3 × ' + round(tHalf, 2) + ' = ' + round(3 * tHalf, 2) + ' s.', reteach: 'One eighth is 1/2³, so multiply the half-life by 3.', hint: 'How many halvings give one eighth?' }) });
      }
    },
    {
      key: 'equilibrium-kc', title: 'Equilibrium constant', keywords: ['equilibrium', 'kc', 'equilibrium constant', 'ice table', 'icho equilibrium'],
      build: function (rng, ctx) {
        const c0 = pick(rng, [0.5, 1.0, 1.5, 2.0]); const x = pick(rng, [0.1, 0.2, 0.25, 0.4]); const aEq = c0 - x; const bEq = 2 * x; const kc = (bEq * bEq) / aEq;
        const steps = [
          { title: 'Set up the equilibrium amounts', teach: 'For A ⇌ 2B, if x mol dm⁻³ of A reacts, then [A] = c₀ − x and [B] = 2x because 2 mol B form per mol A.', example: 'Starting with 1.0 mol dm⁻³ A and reacting 0.2 mol dm⁻³ gives [A] = 0.8 and [B] = 0.4 mol dm⁻³.', question: num('For A ⇌ 2B, initial [A] = ' + c0 + ' mol dm⁻³ and ' + x + ' mol dm⁻³ reacts. What is [B] at equilibrium?', bEq, { tolerance: 0.001, unit: 'mol dm^-3', why: '[B] = 2x = 2×' + x + ' = ' + bEq + ' mol dm⁻³.', reteach: 'Multiply the reacted amount by the stoichiometric coefficient 2.', hint: 'Two moles of B form for every mole of A that reacts.' }) },
          { title: 'Substitute into Kc', teach: 'Kc = [B]²/[A] for A ⇌ 2B. Use equilibrium concentrations only.', example: '[A] = 0.8 and [B] = 0.4 gives Kc = 0.4²/0.8 = 0.20.', question: num('Using [A] = ' + aEq + ' and [B] = ' + bEq + ' mol dm⁻³, calculate Kc for A ⇌ 2B.', round(kc, 4), { tolerance: 0.005, why: 'Kc = [B]²/[A] = ' + bEq + '²/' + aEq + ' = ' + round(kc, 4) + '.', reteach: 'Square [B] and divide by [A].', hint: 'Kc = [B]² / [A].' }) }
        ];
        return makeLesson({ title: 'IChO practice: equilibrium constant', subject: 'Chemistry', category: 'chemistry', level: 'A', track: 'icho', unitTitle: 'Random olympiad practice', generator: 'olympiad-icho:equilibrium-kc', accuracyNote: NOTE, keywords: ['icho', 'olympiad', 'equilibrium', 'kc', 'ice table', ctx.topicLabel.toLowerCase()], summary: 'Use an ICE table and the Kc expression for A ⇌ 2B.', glossary: [{ term: 'Kc', definition: 'The equilibrium constant from equilibrium concentrations, each raised to its stoichiometric coefficient.' }], steps: steps, recap: ['Use equilibrium concentrations, not initial ones.', 'For A ⇌ 2B, Kc = [B]²/[A].'], final: num('Final check: for the same equilibrium, what is [A] at equilibrium in mol dm⁻³?', aEq, { tolerance: 0.001, unit: 'mol dm^-3', why: '[A] = c₀ − x = ' + c0 + ' − ' + x + ' = ' + aEq + ' mol dm⁻³.', reteach: 'Subtract the reacted amount from the initial concentration.', hint: 'Initial A minus the amount that reacted.' }) });
      }
    },
    {
      key: 'faraday', title: 'Electrolysis and Faraday', keywords: ['faraday', 'electrolysis', 'electrochemistry', 'charge', 'icho electrochemistry'],
      build: function (rng, ctx) {
        const I = pick(rng, [0.5, 1.0, 1.5, 2.0]); const t = pick(rng, [600, 900, 1200, 1800]); const Q = I * t; const nE = Q / 96485; const z = pick(rng, [1, 2]); const M = z === 2 ? 63.55 : 108; const mass = nE / z * M;
        const steps = [
          { title: 'Charge passed', teach: 'Charge Q = I × t, with I in amperes and t in seconds. One mole of electrons carries F = 96485 C.', example: 'A current of 1.0 A for 600 s passes Q = 600 C, which is 600/96485 = 0.00622 mol electrons.', question: num('A current of ' + I + ' A flows for ' + t + ' s. Calculate the charge Q in coulombs.', Q, { tolerance: 0.1, unit: 'C', why: 'Q = It = ' + I + '×' + t + ' = ' + Q + ' C.', reteach: 'Multiply current in amps by time in seconds.', hint: 'Q = I × t.' }) },
          { title: 'Moles of electrons and metal', teach: 'Moles of electrons = Q/F. The electrode equation tells how many electrons make one mole of metal: M^z+ + z e⁻ → M. Then mass = (moles electrons / z) × molar mass.', example: 'For Cu²⁺ + 2e⁻ → Cu, 2 mol electrons deposit 1 mol Cu (63.55 g).', question: num('Using Q = ' + Q + ' C, find the mass of ' + (z === 2 ? 'copper (M = 63.55, z = 2)' : 'silver (M = 108, z = 1)') + ' deposited in grams.', round(mass, 3), { tolerance: 0.02, unit: 'g', why: 'n(e⁻) = ' + Q + '/96485 = ' + round(nE, 5) + ' mol; n(metal) = n(e⁻)/' + z + '; mass = n(metal)×' + M + ' = ' + round(mass, 3) + ' g.', reteach: 'Divide Q by 96485, divide by ' + z + ' electrons per metal ion, then multiply by ' + M + ' g mol⁻¹.', hint: 'Use n(e⁻) = Q/F, then divide by ' + z + '.' }) }
        ];
        return makeLesson({ title: 'IChO practice: electrolysis and Faraday', subject: 'Chemistry', category: 'chemistry', level: 'A', track: 'icho', unitTitle: 'Random olympiad practice', generator: 'olympiad-icho:faraday', accuracyNote: NOTE, keywords: ['icho', 'olympiad', 'faraday', 'electrolysis', ctx.topicLabel.toLowerCase()], summary: 'Use Q = It and Faraday\'s constant to find the mass deposited.', glossary: [{ term: 'Faraday constant', definition: 'The charge on one mole of electrons, 96485 C mol⁻¹.' }], steps: steps, recap: ['Q = I × t in coulombs.', 'Moles of electrons = Q / 96485.', 'Divide by electrons per ion, then multiply by molar mass.'], final: num('Final check: how many coulombs are needed to deposit 1.00 mol of ' + (z === 2 ? 'copper' : 'silver') + '?', z * 96485, { tolerance: 1, unit: 'C', why: '1 mol of metal needs ' + z + ' mol electrons, so ' + z + '×96485 = ' + (z * 96485) + ' C.', reteach: 'Multiply the number of electrons per ion by 96485.', hint: 'Use z × F.' }) });
      }
    },
    {
      key: 'buffer-ph', title: 'Buffer pH', keywords: ['buffer', 'henderson hasselbalch', 'ph', 'pka', 'icho acid base'],
      build: function (rng, ctx) {
        const pKa = pick(rng, [4.76, 3.75, 9.25, 7.2]); const ratio = pick(rng, [1, 10, 0.1, 2]); const pH = pKa + Math.log10(ratio);
        const steps = [
          { title: 'Henderson-Hasselbalch', teach: 'For a buffer of weak acid HA and its conjugate base A⁻, pH = pKa + log₁₀([A⁻]/[HA]).', example: 'Equal concentrations give log₁₀(1) = 0, so pH = pKa.', question: num('A buffer has pKa = ' + pKa + ' and [A⁻]/[HA] = ' + ratio + '. Calculate its pH.', round(pH, 2), { tolerance: 0.02, why: 'pH = ' + pKa + ' + log₁₀(' + ratio + ') = ' + round(pH, 2) + '.', reteach: 'Take log base 10 of the ratio and add it to pKa.', hint: 'Use pH = pKa + log([A⁻]/[HA]).' }) },
          { title: 'Direction of pH change', teach: 'Increasing the conjugate base ratio raises the pH; adding strong acid converts some A⁻ to HA and lowers the ratio.', example: 'If the ratio rises from 1 to 10, pH rises by log₁₀(10) = 1 unit.', question: num('If the ratio [A⁻]/[HA] increases from ' + ratio + ' to ' + (ratio * 10) + ', by how many pH units does the buffer pH rise?', 1, { tolerance: 0.01, why: 'The ratio is multiplied by 10, so log₁₀ increases by 1.', reteach: 'A tenfold increase in the ratio adds log₁₀(10) = 1 to pH.', hint: 'Compare log₁₀ of the new and old ratios.' }) }
        ];
        return makeLesson({ title: 'IChO practice: buffer pH', subject: 'Chemistry', category: 'chemistry', level: 'A', track: 'icho', unitTitle: 'Random olympiad practice', generator: 'olympiad-icho:buffer-ph', accuracyNote: NOTE, keywords: ['icho', 'olympiad', 'buffer', 'ph', 'henderson-hasselbalch', ctx.topicLabel.toLowerCase()], summary: 'Use Henderson-Hasselbalch to calculate buffer pH and pH shifts.', glossary: [{ term: 'buffer', definition: 'A weak acid and its conjugate base that resists pH change.' }, { term: 'Henderson-Hasselbalch', definition: 'pH = pKa + log([A⁻]/[HA]).' }], steps: steps, recap: ['pH = pKa + log([A⁻]/[HA]).', 'A tenfold ratio change shifts pH by 1 unit.'], final: num('Final check: what is the pH when [A⁻]/[HA] = ' + (ratio * 100) + ' for pKa = ' + pKa + '?', round(pKa + Math.log10(ratio * 100), 2), { tolerance: 0.03, why: 'pH = ' + pKa + ' + log₁₀(' + (ratio * 100) + ') = ' + round(pKa + Math.log10(ratio * 100), 2) + '.', reteach: 'Add log₁₀ of the new ratio to pKa.', hint: 'Use pH = pKa + log₁₀(ratio).' }) });
      }
    }
  ];

  const BIO = [
    {
      key: 'number-bases', title: 'Number bases', keywords: ['number base', 'number bases', 'binary', 'hexadecimal', 'base 2', 'base 16', 'denary', 'bio number bases'],
      build: function (rng, ctx) {
        const n = int(rng, 20, 250); const bin = n.toString(2); const hex = n.toString(16).toUpperCase();
        const steps = [
          { title: 'Decimal to binary', teach: 'To convert a decimal integer to binary, divide by 2 repeatedly and record the remainders from the bottom up. Each remainder is one bit, and the last remainder is the most significant bit.', example: '13 = 2×6 + 1, 6 = 2×3 + 0, 3 = 2×1 + 1, 1 = 2×0 + 1, so 13 is 1101 in binary.', question: K_typed('Write ' + n + ' in binary.', [bin], n + ' in binary is ' + bin + '.', 'Divide ' + n + ' by 2 repeatedly and read the remainders from last to first.', 'Start with ' + n + ' ÷ 2 and note the remainder.') },
          { title: 'Decimal to hexadecimal', teach: 'Hexadecimal uses sixteen digits: 0–9 and A–F for 10–15. Convert from binary by grouping bits in fours from the right, or divide the decimal number by 16 and read quotient and remainder.', example: '255 = 15×16 + 15, and 15 is F, so 255 is FF in hexadecimal.', question: K_typed('Write ' + n + ' in hexadecimal (no 0x prefix).', [hex, hex.toLowerCase()], n + ' is ' + hex + ' in hexadecimal.', 'Convert to binary, group the bits in fours from the right, then write each group as a hex digit.', 'What is ' + n + ' divided by 16, and what is the remainder?') }
        ];
        const next = n + 1;
        return makeLesson({ title: 'BIO practice: number bases', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio', unitTitle: 'Random BIO practice', generator: 'olympiad-bio:number-bases', accuracyNote: NOTE, keywords: ['bio', 'olympiad', 'number bases', 'binary', 'hexadecimal', ctx.topicLabel.toLowerCase()], summary: 'Convert decimal integers to binary and hexadecimal.', glossary: [{ term: 'binary', definition: 'Base 2, using only the digits 0 and 1.' }, { term: 'hexadecimal', definition: 'Base 16, using digits 0–9 and A–F.' }], steps: steps, recap: ['Divide by 2 repeatedly; read remainders bottom up for binary.', 'Four binary bits make one hexadecimal digit.'], final: K_typed('Final check: write ' + next + ' in binary.', [next.toString(2)], next + ' is ' + next.toString(2) + ' in binary.', 'Add 1 to the binary form of ' + n + ' and carry when a bit is already 1.', 'Rewrite ' + n + ' in binary first, then add one.') });
      }
    },
    {
      key: 'modular-power', title: 'Modular exponentiation', keywords: ['modular arithmetic', 'modular exponent', 'power mod', 'mod', 'bio modular'],
      build: function (rng, ctx) {
        const m = pick(rng, [7, 11, 13, 17]); const a = int(rng, 2, m - 1); const e = int(rng, 5, 25); const a2 = (a * a) % m; const ans = powmod(a, e, m); const ans2 = powmod(a, e + 1, m);
        const steps = [
          { title: 'Square modulo m', teach: 'To compute a large power modulo m, use repeated squaring: a^2 mod m, then a^4 = (a^2)^2 mod m, and so on. Keep every intermediate result reduced modulo m.', example: 'For 3^5 mod 7: 3^2 = 9 ≡ 2, 3^4 ≡ 4, so 3^5 = 3^4 × 3 ≡ 4 × 3 = 12 ≡ 5 (mod 7).', question: num('Compute ' + a + '^2 mod ' + m + '.', a2, { tolerance: 0, why: a + '^2 = ' + (a * a) + ' ≡ ' + a2 + ' (mod ' + m + ').', reteach: 'Square ' + a + ' then take the remainder modulo ' + m + '.', hint: 'Work out ' + a + ' × ' + a + ' first.' }) },
          { title: 'Build the exponent from powers of two', teach: 'Write e in binary and multiply the matching squared powers modulo m. This takes O(log e) multiplications instead of e.', example: '3^5: 5 = 4 + 1, so 3^5 = 3^4 × 3^1 ≡ 4 × 3 = 5 (mod 7).', question: num('Compute ' + a + '^' + e + ' mod ' + m + '. Give a remainder from 0 to ' + (m - 1) + '.', ans, { tolerance: 0, why: 'Repeated squaring gives ' + a + '^' + e + ' ≡ ' + ans + ' (mod ' + m + ').', reteach: 'Write ' + e + ' as a sum of powers of 2 and multiply the matching residues modulo ' + m + '.', hint: 'What is ' + e + ' in binary?' }) }
        ];
        return makeLesson({ title: 'BIO practice: modular exponentiation', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio', unitTitle: 'Random BIO practice', generator: 'olympiad-bio:modular-power', accuracyNote: NOTE, keywords: ['bio', 'olympiad', 'modular arithmetic', 'repeated squaring', ctx.topicLabel.toLowerCase()], summary: 'Compute large powers modulo m with repeated squaring.', glossary: [{ term: 'modular exponentiation', definition: 'Computing a^e mod m efficiently by repeated squaring.' }, { term: 'repeated squaring', definition: 'Squaring a residue to double its exponent modulo m.' }], steps: steps, recap: ['Reduce after every squaring step.', 'Split the exponent into powers of two.'], final: num('Final check: compute ' + a + '^' + (e + 1) + ' mod ' + m + '.', ans2, { tolerance: 0, why: 'Multiply the previous residue ' + ans + ' by ' + a + ' modulo ' + m + ' to get ' + ans2 + '.', reteach: 'Use ' + a + '^' + (e + 1) + ' = ' + a + '^' + e + ' × ' + a + ' and reduce modulo ' + m + '.', hint: 'Multiply your last answer by ' + a + ' and reduce mod ' + m + '.' }) });
      }
    },
    {
      key: 'greedy-intervals', title: 'Greedy interval scheduling', keywords: ['greedy', 'interval', 'intervals', 'scheduling', 'activity selection', 'bio greedy'],
      build: function (rng, ctx) {
        const ivs = []; for (let i = 0; i < 4; i++) { const s = int(rng, 0, 11); const len = int(rng, 1, 3); ivs.push([s, s + len]); }
        const sorted = ivs.slice().sort(function (x, y) { return x[1] - y[1] || x[0] - y[0]; });
        let count = 0, lastEnd = -Infinity; sorted.forEach(function (x) { if (x[0] > lastEnd) { count++; lastEnd = x[1]; } });
        const extra = [int(rng, 0, 11), 0]; extra[1] = extra[0] + int(rng, 1, 3); const all2 = ivs.concat([extra]);
        const s2 = all2.slice().sort(function (x, y) { return x[1] - y[1] || x[0] - y[0]; }); let c2 = 0, le = -Infinity; s2.forEach(function (x) { if (x[0] > le) { c2++; le = x[1]; } });
        const txt = function (arr) { return arr.map(function (x) { return '[' + x[0] + ', ' + x[1] + ']'; }).join(', '); };
        const steps = [
          { title: 'Earliest finish wins', teach: 'For interval scheduling, greedily choose the compatible interval that finishes earliest. This leaves the most room for later intervals, so one pass after sorting by finish time is optimal.', example: 'For [1, 4], [3, 5], [6, 8], [7, 9]: sort by finish time and pick [1, 4], then [6, 8], giving 2 intervals.', question: num('Intervals: ' + txt(ivs) + '. Two intervals conflict if they share any point. What is the maximum number of non-conflicting intervals?', count, { tolerance: 0, why: 'Sorting by finishing time and taking each compatible interval gives ' + count + ' intervals.', reteach: 'Sort by finish time, pick the first, then take the next interval whose start is after the last finish.', hint: 'Which interval finishes first?' }) },
          { title: 'A second greedy pass', teach: 'Greedy works because after choosing the earliest-finishing interval, any optimal solution can swap its first interval for this one without losing compatibility.', example: 'Whenever a new interval starts after the last chosen finish, selecting it never hurts later choices.', question: num('Add ' + '[' + extra[0] + ', ' + extra[1] + ']' + '. Intervals: ' + txt(all2) + '. What is the maximum number of non-conflicting intervals now?', c2, { tolerance: 0, why: 'The earliest-finish greedy pass on the five intervals chooses ' + c2 + ' intervals.', reteach: 'Sort all five intervals by finish time and count the compatible choices.', hint: 'Repeat the same earliest-finish pass.' }) }
        ];
        return makeLesson({ title: 'BIO practice: greedy interval scheduling', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio', unitTitle: 'Random BIO practice', generator: 'olympiad-bio:greedy-intervals', accuracyNote: NOTE, keywords: ['bio', 'olympiad', 'greedy', 'intervals', 'scheduling', ctx.topicLabel.toLowerCase()], summary: 'Use earliest-finish greedy to find the largest set of non-overlapping intervals.', glossary: [{ term: 'greedy algorithm', definition: 'An algorithm that makes the locally best choice at each step and never undoes it.' }, { term: 'interval scheduling', definition: 'Choosing the largest set of intervals that do not overlap.' }], steps: steps, recap: ['Sort intervals by finishing time.', 'Take an interval whenever it starts after the last finish.'], final: num('Final check: if all intervals started at 0, what is the largest number of pairwise non-conflicting intervals?', 1, { tolerance: 0, why: 'If every interval starts at 0, all of them share the point 0, so at most one can be chosen.', reteach: 'All intervals overlap at 0, so choose just one.', hint: 'Do the intervals share any point?' }) });
      }
    },
    {
      key: 'graph-bfs', title: 'Graph search and BFS', keywords: ['graph', 'bfs', 'breadth first', 'shortest path', 'tree', 'bio graph'],
      build: function (rng, ctx) {
        const n = int(rng, 5, 7); const parent = [-1]; const edges = []; for (let i = 1; i < n; i++) { const p = int(rng, 0, i - 1); parent.push(p); edges.push([p, i]); }
        const adj = Array.from({ length: n }, function () { return []; }); edges.forEach(function (e) { adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); }); adj.forEach(function (a) { a.sort(function (x, y) { return x - y; }); });
        const order = [], dist = Array(n).fill(-1); const q = [0]; dist[0] = 0; while (q.length) { const v = q.shift(); order.push(v); adj[v].forEach(function (w) { if (dist[w] < 0) { dist[w] = dist[v] + 1; q.push(w); } }); }
        const target = n - 1; const edgeTxt = edges.map(function (e) { return e[0] + '-' + e[1]; }).join(', ');
        const steps = [
          { title: 'Trees and edges', teach: 'A tree is a connected graph with no cycles. Adding each new vertex with exactly one edge to an earlier vertex always builds a tree, and a tree with n vertices has n − 1 edges.', example: 'A tree on 5 vertices has 4 edges. Removing any edge disconnects it, and adding any edge creates a cycle.', question: num('A tree has ' + n + ' vertices. How many edges does it have?', n - 1, { tolerance: 0, why: 'A tree with n vertices has n − 1 edges: ' + n + ' − 1 = ' + (n - 1) + '.', reteach: 'Every vertex except the root has exactly one parent edge.', hint: 'Use edges = vertices − 1.' }) },
          { title: 'Breadth-first search', teach: 'BFS starts at the source, visits all vertices at distance 1, then distance 2, and so on, using a queue. The first time a vertex is discovered gives its shortest-path distance in edges.', example: 'In a path 0-1-2-3, BFS from 0 discovers distances 0, 1, 2, 3 in order.', question: num('Tree edges: ' + edgeTxt + '. What is the BFS distance from vertex 0 to vertex ' + target + '?', dist[target], { tolerance: 0, why: 'BFS from 0 reaches vertex ' + target + ' at distance ' + dist[target] + '.', reteach: 'Trace the queue from 0 and count the levels until you reach ' + target + '.', hint: 'Find the unique path from 0 to ' + target + ' and count its edges.' }) }
        ];
        return makeLesson({ title: 'BIO practice: graph BFS', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio', unitTitle: 'Random BIO practice', generator: 'olympiad-bio:graph-bfs', accuracyNote: NOTE, keywords: ['bio', 'olympiad', 'graph', 'bfs', 'breadth first', ctx.topicLabel.toLowerCase()], summary: 'Count tree edges and trace BFS distances from vertex 0.', glossary: [{ term: 'BFS', definition: 'Breadth-first search: explore vertices level by level with a queue.' }, { term: 'tree', definition: 'A connected graph with no cycles; n vertices and n − 1 edges.' }], steps: steps, recap: ['A tree on n vertices has n − 1 edges.', 'BFS discovers vertices in order of fewest edges from the start.'], final: num('Final check: in the same tree, how many vertices are at distance 1 from vertex 0?', adj[0].length, { tolerance: 0, why: 'Vertex 0 has ' + adj[0].length + ' neighbours, all at distance 1.', reteach: 'Count the edges leaving vertex 0.', hint: 'Count the neighbours of vertex 0.' }) });
      }
    },
    {
      key: 'binary-bigint', title: 'Binary and big integers', keywords: ['big integer', 'big integers', 'bigint', 'big integer arithmetic', 'binary addition', 'bit', 'overflow', 'bio big integer', 'bio big integers'],
      build: function (rng, ctx) {
        const a = int(rng, 120, 899), b = int(rng, 120, 899); const sum = a + b; const bits = Math.ceil(Math.log2(sum + 1)); const bin = sum.toString(2);
        const steps = [
          { title: 'Column addition and carries', teach: 'To add big integers, add digits from right to left and carry when a column is 10 or more. The same rule works for any base; in binary a carry happens when a column total reaches 2.', example: 'Add 478 + 365: units 8+5=13 write 3 carry 1; tens 7+6+1=14 write 4 carry 1; hundreds 4+3+1=8, so the sum is 843.', question: num('Add ' + a + ' + ' + b + '.', sum, { tolerance: 0, why: a + ' + ' + b + ' = ' + sum + '.', reteach: 'Add from right to left and carry whenever a column is 10 or more.', hint: 'Add the units, tens and hundreds digits separately.' }) },
          { title: 'Storing an integer in bits', teach: 'A non-negative integer N needs floor(log2 N) + 1 bits, which is the number of binary digits in N. For example, 8 = 1000 in binary needs 4 bits.', example: '13 in binary is 1101, 4 bits; 2^4 = 16, so all numbers 8 to 15 fit in 4 bits.', question: num('How many bits are needed to store ' + sum + ' in binary?', bits, { tolerance: 0, why: sum + ' in binary is ' + bin + ', which has ' + bits + ' bits.', reteach: 'Write the number in binary and count the digits.', hint: 'Find the largest power of 2 not greater than ' + sum + '.' }) }
        ];
        return makeLesson({ title: 'BIO practice: binary and big integers', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio', unitTitle: 'Random BIO practice', generator: 'olympiad-bio:binary-bigint', accuracyNote: NOTE, keywords: ['bio', 'olympiad', 'big integers', 'binary', 'carry', ctx.topicLabel.toLowerCase()], summary: 'Add integers with carries and count the bits needed to store a sum.', glossary: [{ term: 'big integer', definition: 'An integer too large for a fixed machine word, stored as digits and added column by column.' }, { term: 'carry', definition: 'The extra 1 passed to the next column when a digit sum reaches the base.' }], steps: steps, recap: ['Add right to left with a carry when the column reaches the base.', 'The bit length is the number of binary digits.'], final: K_typed('Final check: write ' + sum + ' in binary.', [bin], sum + ' in binary is ' + bin + '.', 'Convert ' + sum + ' by repeated division by 2, or convert both numbers to binary and add with carries.', 'Compare with the powers of 2: 128, 64, 32, 16, 8, 4, 2, 1.') });
      }
    },
    {
      key: 'complexity-growth', title: 'Complexity estimation', keywords: ['complexity', 'big o', 'time complexity', 'growth', 'operations', 'binary search', 'bio complexity'],
      build: function (rng, ctx) {
        const c = pick(rng, [2, 3]); const p = pick(rng, [2, 3]); const baseOps = pick(rng, [100, 200, 400]); const opsLarge = baseOps * Math.pow(p, c); const linear = baseOps * p;
        const steps = [
          { title: 'How running time grows', teach: 'Big-O ignores constants and describes how the number of operations grows with n. If n is multiplied by p, an O(n) algorithm multiplies its work by p, while an O(n²) algorithm multiplies its work by p².', example: 'If an O(n²) program takes 100 operations at n = 100, then at n = 300 (three times larger) it takes about 100 × 3² = 900 operations.', question: num('An O(n) algorithm performs ' + baseOps + ' operations for n = 100. About how many operations for n = ' + (100 * p) + '?', linear, { tolerance: 1, why: 'n is multiplied by ' + p + ', so the work is ' + baseOps + ' × ' + p + ' = ' + linear + ' operations.', reteach: 'Multiply the work by the same factor as n for a linear algorithm.', hint: 'How many times larger is the new n?' }) },
          { title: 'Quadratic growth', teach: 'For O(n²), multiplying n by p multiplies the work by p². This is why algorithms with nested loops over the input become slow for large inputs.', example: 'An O(n²) algorithm taking 100 operations at n = 100 takes about 100 × 4 = 400 operations at n = 200.', question: num('An O(n^' + c + ') algorithm performs ' + baseOps + ' operations for n = 100. About how many operations for n = ' + (100 * p) + '?', opsLarge, { tolerance: 2, why: 'n is multiplied by ' + p + ', so the work is ' + baseOps + ' × ' + p + '^' + c + ' = ' + opsLarge + ' operations.', reteach: 'Multiply the work by the factor p raised to the power ' + c + '.', hint: 'Raise the scale factor to the power in the Big-O.' }) }
        ];
        return makeLesson({ title: 'BIO practice: complexity estimation', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio', unitTitle: 'Random BIO practice', generator: 'olympiad-bio:complexity-growth', accuracyNote: NOTE, keywords: ['bio', 'olympiad', 'complexity', 'big o', 'growth', ctx.topicLabel.toLowerCase()], summary: 'Estimate how operation counts scale for linear and polynomial algorithms.', glossary: [{ term: 'Big-O', definition: 'A description of how running time grows with input size, ignoring constants.' }, { term: 'quadratic', definition: 'O(n²) growth: doubling n multiplies the work by about four.' }], steps: steps, recap: ['O(n) scales by the same factor as n.', 'O(n^k) scales by the input factor raised to the power k.'], final: num('Final check: an O(n^' + c + ') algorithm takes 50 operations at n = 10. About how many at n = 30?', 50 * Math.pow(3, c), { tolerance: 2, why: 'n is 3 times larger, so the work is 50 × 3^' + c + ' = ' + (50 * Math.pow(3, c)) + ' operations.', reteach: 'Multiply 50 by 3^' + c + '.', hint: 'The scale factor for n is 3.' }) });
      }
    }
  ];

  function familiesFor(track) { return track === 'imo' ? IMO : track === 'icho' ? ICHO : track === 'bio' ? BIO : []; }
  function allFamilies() { return IMO.concat(ICHO, BIO); }
  function matchFamily(track, query) {
    const q = ' ' + String(query || '').toLowerCase().replace(/[^a-z0-9+\s-]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
    let best = null;
    familiesFor(track).forEach(function (f) {
      let score = 0;
      (f.keywords || []).forEach(function (kw) {
        const k = ' ' + String(kw).toLowerCase() + ' ';
        if (q.indexOf(k) >= 0) score = Math.max(score, kw.length);
      });
      if (score > 0 && (!best || score > best.score)) best = { family: f, score: score };
    });
    return best ? best.family : null;
  }
  function generate(track, key, opts) {
    const o = opts || {};
    const list = familiesFor(track);
    const fam = list.find(function (f) { return f.key === key; }) || list[0];
    if (!fam) throw new Error('No olympiad generator for that track.');
    const seed = (Number(o.seed) >>> 0) || 1;
    const rng = U.makeRng(seed);
    const ctx = { topic: String(o.topic || ''), topicLabel: String(o.topicLabel || fam.title), level: o.level || 'A' };
    const raw = fam.build(rng, ctx);
    raw.source = 'generated';
    raw.track = track;
    raw.level = 'A';
    raw.generator = 'olympiad-' + track + ':' + fam.key;
    raw.accuracyNote = raw.accuracyNote || NOTE;
    raw.keywords = (raw.keywords || []).concat(['olympiad', track === 'imo' ? 'imo' : track === 'icho' ? 'icho' : 'bio']);
    return raw;
  }
  return { IMO_FAMILIES: IMO, ICHO_FAMILIES: ICHO, BIO_FAMILIES: BIO, familiesFor: familiesFor, allFamilies: allFamilies, matchFamily: matchFamily, generate: generate, NOTE: NOTE };
});
