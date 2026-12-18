/* OCR FSMQ 6993 course data: Enumeration (EN1-EN6) plus optional beyond-6993 data lessons. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else {
    root.OnTaskFsmqParts = root.OnTaskFsmqParts || [];
    var list = factory();
    for (var i = 0; i < list.length; i++) root.OnTaskFsmqParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'binomial-expansion', sec: 'enumeration', sp: 'EN1', diff: 'foundation',
      title: 'Binomial expansion using Pascal\'s triangle',
      summary: 'Expand (a + b)^n for a positive integer n using the binomial coefficients.',
      teach: 'A binomial is an expression with two terms, such as a + b. To expand (a + b)^n for a positive integer n, use the binomial coefficients from row n of Pascal\'s triangle. For n = 3 the coefficients are 1, 3, 3, 1, giving (a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3. The powers of a count down from n to 0 while the powers of b count up from 0 to n. Every term has total degree n. If the bracket is (a - b)^n, the signs alternate: +, -, +, - and so on.',
      examples: [
        'Expand (2 + x)^3. Step 1 write row 3 of Pascal\'s triangle: 1, 3, 3, 1. Step 2 use powers 2^3, 2^2, 2^1, 2^0 with x^0, x^1, x^2, x^3. Step 3 the terms are 8 + 3(4)x + 3(2)x^2 + x^3 = 8 + 12x + 6x^2 + x^3.',
        'Expand (1 - x)^4. Step 1 row 4 gives 1, 4, 6, 4, 1. Step 2 powers of (-x) alternate in sign. Step 3 the expansion is 1 - 4x + 6x^2 - 4x^3 + x^4.'
      ],
      terms: [
        ['binomial', 'An expression with two terms, such as a + b or 3 - 2x.'],
        ['binomial coefficients', 'The numbers in a row of Pascal\'s triangle that multiply the terms of a binomial expansion.'],
        ['expansion', 'The result of multiplying out a bracket such as (a + b)^n.'],
        ['degree', 'The highest power of the variable in a polynomial or term.']
      ],
      facts: [
        ['What is the coefficient of x^2 in the expansion of (1 + x)^3?', '3', 'Row 3 of Pascal\'s triangle is 1, 3, 3, 1, so the coefficient of x^2 is 3.', 'Look at row 3: 1, 3, 3, 1.'],
        ['How many terms are in the expansion of (a + b)^n for a positive integer n?', 'n + 1;n+1', 'The powers of b run from 0 to n, which gives n + 1 terms.', 'Count from b^0 to b^n.'],
        ['What is the first term of the expansion of (2 + x)^5?', '32', 'The first term is 2^5 = 32.', 'Use a^n with a = 2 and n = 5.'],
        ['What is the coefficient of x in the expansion of (1 + x)^5?', '5', 'Row 5 begins 1, 5, 10, so the x coefficient is 5.', 'Use nC1 = n.']
      ],
      calcs: [
        ['In the expansion of (1 + x)^4, calculate the coefficient of x^2.', 6, 'Row 4 is 1, 4, 6, 4, 1, so the coefficient of x^2 is 6.', 0.001, '6', 'Use row 4 of Pascal\'s triangle.'],
        ['In the expansion of (2 + x)^4, calculate the coefficient of x^2.', 24, 'The x^2 term is 4C2 * 2^2 * x^2 = 6 * 4 x^2 = 24x^2, so the coefficient is 24.', 0.001, '24', 'Use 4C2 = 6 and multiply by 2^2.']
      ],
      choice: ['What is the expansion of (3 - x)^2?', ['9 - 6x + x^2', '9 + 6x + x^2', '9 - 3x + x^2', '6 - 6x + x^2'], 0, '(3 - x)^2 = 3^2 - 2(3)(x) + x^2 = 9 - 6x + x^2.'],
      written: {
        p: 'Explain how to expand (a + b)^3 using binomial coefficients. Include the coefficients and the pattern of powers.',
        kp: [
          ['uses coefficients 1, 3, 3, 1', ['1, 3, 3, 1', '1 3 3 1', '1,3,3,1', 'pascal']],
          ['powers of a count down and powers of b count up', ['powers of a', 'count down', 'decrease', 'powers of b', 'count up', 'increase']],
          ['four terms with total degree 3', ['four terms', 'degree 3', 'a^3', 'a^3 + 3a^2b']]
        ],
        min: 2,
        model: 'Use the coefficients 1, 3, 3, 1 from row 3 of Pascal\'s triangle. The powers of a count down from 3 to 0 while the powers of b count up from 0 to 3: (a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3. There are four terms, each of total degree 3.',
        w: 'Row 3 gives 1, 3, 3, 1; powers of a decrease and powers of b increase: a^3 + 3a^2b + 3ab^2 + b^3.',
        h: 'Start with a^3 and end with b^3, then place the four coefficients in front.'
      }
    },
    {
      id: 'binomial-coefficients', sec: 'enumeration', sp: 'EN1', diff: 'core',
      title: 'Binomial coefficients and nCr',
      summary: 'Use nCr notation and Pascal\'s triangle to find binomial coefficients and expand brackets with coefficients.',
      teach: 'The binomial coefficient nCr counts the number of ways to choose r objects from n when order does not matter. Its formula is nCr = n! / (r! (n - r)!). The coefficients in the expansion of (a + b)^n are nC0, nC1, ..., nCn. By symmetry nCr = nC(n - r), and nC0 = nCn = 1. For a bracket such as (1 + 2x)^n, the term in x^r is nCr * 1^(n - r) * (2x)^r, so remember to raise the whole term 2x to the power r.',
      examples: [
        'Expand (1 + 2x)^4. Step 1 row 4 gives coefficients 1, 4, 6, 4, 1. Step 2 the terms in (2x)^r are 1, 2x, 4x^2, 8x^3, 16x^4. Step 3 multiply: 1 + 8x + 24x^2 + 32x^3 + 16x^4.',
        'Expand (2x - 3)^3. Step 1 use coefficients 1, 3, 3, 1 with a = 2x and b = -3. Step 2 the terms are (2x)^3 + 3(2x)^2(-3) + 3(2x)(-3)^2 + (-3)^3. Step 3 simplify to 8x^3 - 36x^2 + 54x - 27.'
      ],
      terms: [
        ['nCr', 'The number of unordered selections of r objects from n distinct objects, equal to n! / (r! (n - r)!).'],
        ['Pascal\'s triangle', 'A triangular array of binomial coefficients where each entry is the sum of the two above it.'],
        ['symmetry of binomial coefficients', 'The property nCr = nC(n - r), so row entries read the same forwards and backwards.'],
        ['factorial', 'The product of all positive integers up to n, written n!, with 0! = 1.']
      ],
      facts: [
        ['What is the value of 5C2?', '10', '5C2 = 5! / (2! 3!) = (5 * 4) / 2 = 10.', 'Cancel 3! from 5!.'],
        ['What is the value of 6C2?', '15', '6C2 = 6! / (2! 4!) = (6 * 5) / 2 = 15.', 'Use n(n - 1) / 2 for nC2.'],
        ['What is nC0 for any positive integer n?', '1', 'There is exactly one way to choose no objects: nC0 = 1.', 'Choosing nothing has one possibility.'],
        ['Complete the symmetry rule: 8C3 = 8C___.', '5', 'nCr = nC(n - r), so 8C3 = 8C5.', 'Subtract 3 from 8.']
      ],
      calcs: [
        ['Calculate the coefficient of x^2 in the expansion of (1 + 3x)^4.', 54, 'The x^2 term is 4C2 * (3x)^2 = 6 * 9x^2 = 54x^2, so the coefficient is 54.', 0.001, '54', 'Use 4C2 = 6 and square 3.'],
        ['Calculate the coefficient of x in the expansion of (2 + 5x)^3.', 60, 'The x term is 3C1 * 2^2 * (5x) = 3 * 4 * 5x = 60x, so the coefficient is 60.', 0.001, '60', 'Use 3C1 = 3, 2^2 = 4 and 5x.']
      ],
      choice: ['What is the coefficient of x^2 in the expansion of (1 - x)^5?', ['-10', '10', '-5', '5'], 1, 'The x^2 term is 5C2 * (-x)^2 = 10x^2, so the coefficient is +10.'],
      written: {
        p: 'Explain how to find the coefficient of x^3 in (1 + 2x)^5 using nCr. Give the final value.',
        kp: [
          ['choose r = 3 or use nCr with r = 3', ['r = 3', 'r=3', '5c3', '5C3', 'choose 3']],
          ['use 5C3 = 10', ['5c3 = 10', '5C3 = 10', '10']],
          ['raise 2x to the power 3 to get 8', ['2^3', '8x^3', '8']],
          ['multiply to get 80', ['80']]
        ],
        min: 2,
        model: 'The x^3 term comes from choosing the 2x term 3 times, so r = 3. Its coefficient is 5C3 * 2^3 = 10 * 8 = 80.',
        w: 'Use 5C3 = 10 and multiply by 2^3 = 8 to get 80.',
        h: 'Write the general term 5Cr * 1^(5-r) * (2x)^r, then set r = 3.'
      }
    },
    {
      id: 'binomial-finding-terms', sec: 'enumeration', sp: 'EN1', diff: 'stretch',
      title: 'Finding a particular term in a binomial expansion',
      summary: 'Use the general term to find a specific coefficient or term without expanding the whole bracket.',
      teach: 'In the expansion of (a + b)^n, the term containing b^r is nCr * a^(n - r) * b^r. This general term lets you find one coefficient directly. Decide which power of x you need, set the power of x in b^r equal to that value to find r, then substitute r into the general term. Keep any minus sign inside b: if b = -2x and r is odd, the term is negative. The constant term has power x^0.',
      examples: [
        'Find the coefficient of x^3 in (1 + 2x)^5. Step 1 the general term is 5Cr * (2x)^r. Step 2 we need x^3, so r = 3. Step 3 evaluate 5C3 * 2^3 = 10 * 8 = 80.',
        'Find the coefficient of x^2 in (3 - 2x)^5. Step 1 the general term is 5Cr * 3^(5-r) * (-2x)^r. Step 2 r = 2. Step 3 5C2 * 3^3 * (-2)^2 = 10 * 27 * 4 = 1080, which is positive.'
      ],
      terms: [
        ['general term', 'The expression nCr a^(n - r) b^r that gives the term containing b^r in (a + b)^n.'],
        ['constant term', 'The term with no x, corresponding to r = 0 when the second term carries the x.'],
        ['ascending powers', 'Writing a polynomial with the lowest power of x first and the highest power last.'],
        ['coefficient', 'The numerical factor multiplying a power of x in a term.']
      ],
      facts: [
        ['In (a + b)^n, which nCr multiplies the term containing b^r?', 'nCr;nCr', 'The term is nCr a^(n - r) b^r.'],
        ['What is the constant term in the expansion of (2 + x)^5?', '32', 'Set x^0, so r = 0: 5C0 * 2^5 = 32.', 'The constant term is the term without x.'],
        ['What is the coefficient of x^2 in (1 + x)^4?', '6', 'The term is 4C2 * x^2 = 6x^2.', 'Use row 4: 1, 4, 6, 4, 1.'],
        ['For which r is the term in x^3 in (2 + x)^5?', '3', 'The power of x equals r here, so r = 3.', 'Match the power of x to r.']
      ],
      calcs: [
        ['Find the coefficient of x^2 in (2 + x)^5.', 80, 'r = 2, so the coefficient is 5C2 * 2^3 = 10 * 8 = 80.', 0.001, '80', 'Use 5C2 = 10 and 2^3 = 8.'],
        ['Find the coefficient of x^3 in (1 - 2x)^5.', -80, 'r = 3, so the coefficient is 5C3 * (-2)^3 = 10 * (-8) = -80.', 0.001, '-80', 'Cube -2, including the minus sign.']
      ],
      choice: ['What is the term in x^3 in the expansion of (2 + x)^4?', ['8x^3', '4x^3', '16x^3', '32x^3'], 0, 'The x^3 term is 4C3 * 2^1 * x^3 = 4 * 2 x^3 = 8x^3.'],
      written: {
        p: 'Explain how to find the coefficient of x^2 in (1 + 3x)^6 without expanding every term. Give the answer.',
        kp: [
          ['choose r = 2 in the general term', ['r = 2', 'r=2', 'choose 2', '6c2']],
          ['use 6C2 = 15', ['15']],
          ['multiply by 3^2 = 9', ['3^2', '9']],
          ['answer 135', ['135']]
        ],
        min: 2,
        model: 'Use the general term 6Cr * (3x)^r. For x^2 choose r = 2, giving 6C2 * 3^2 = 15 * 9 = 135. So the coefficient is 135.',
        w: 'Use r = 2, 6C2 = 15 and 3^2 = 9; 15 * 9 = 135.',
        h: 'The general term is 6Cr * 1^(6-r) * (3x)^r.'
      }
    },
    {
      id: 'product-rule', sec: 'enumeration', sp: 'EN3', diff: 'foundation',
      title: 'The product rule for counting',
      summary: 'Count outcomes of combined independent choices by multiplying the numbers of options at each stage.',
      teach: 'The product rule says that if one choice can be made in m ways and a second, independent choice can be made in n ways, then together they can be made in m * n ways. If the same choice is repeated, multiply repeatedly: for example, n independent choices with k options each give k^n outcomes. Multiplication counts combinations of stages; addition is used when adding disjoint alternatives instead.',
      examples: [
        'A cafe offers 4 sandwiches and 3 drinks. Step 1 choosing a sandwich has 4 options. Step 2 choosing a drink has 3 options. Step 3 the product rule gives 4 * 3 = 12 different lunch combinations.',
        'A code has 3 digits, each from 0 to 9, and repetition is allowed. Step 1 each digit has 10 choices. Step 2 the choices are independent, so the number of codes is 10 * 10 * 10 = 10^3 = 1000.'
      ],
      terms: [
        ['product rule', 'If one choice has m outcomes and an independent choice has n outcomes, together they have m * n outcomes.'],
        ['independent choices', 'Choices where the result of one does not change the number of options for another.'],
        ['outcome', 'A possible result of an experiment or choice.'],
        ['systematic list', 'An organised list that is used to check all outcomes have been counted once.']
      ],
      facts: [
        ['If there are 5 shirts and 4 pairs of trousers, how many outfits are possible?', '20', '5 * 4 = 20 outfits.', 'Multiply the numbers of choices.'],
        ['How many outcomes are there when two fair dice are rolled?', '36', 'Each die has 6 outcomes, so 6 * 6 = 36.', 'Use 6 * 6.'],
        ['How many outcomes are there when a fair coin is tossed 4 times?', '16', 'Each toss has 2 outcomes, so 2^4 = 16.', 'Use 2^4.'],
        ['A 3-letter code uses letters A to Z with repetition allowed. How many codes are possible?', '17576', 'Each position has 26 choices, so 26^3 = 17576.', 'Calculate 26^3.']
      ],
      calcs: [
        ['A meal deal has a choice of 6 sandwiches and 5 drinks. Calculate the number of different meal deals.', 30, '6 * 5 = 30 meal deals.', 0.001, '30', 'Multiply the two numbers of choices.'],
        ['A 4-digit PIN uses digits 0 to 9 and repetition is allowed. Calculate the number of possible PINs.', 10000, 'Each of the 4 digits has 10 choices, so 10^4 = 10000 PINs.', 0.001, '10000', 'Use 10 * 10 * 10 * 10.']
      ],
      choice: ['A coin is tossed 3 times. How many possible sequences of heads and tails are there?', ['8', '6', '9', '3'], 0, 'Each toss has 2 outcomes, so there are 2^3 = 8 sequences.'],
      written: {
        p: 'Explain when to multiply and when to add in counting problems, and give a short example of each.',
        kp: [
          ['multiply for independent stages or combined choices', ['multiply', 'product', 'independent']],
          ['add for alternative disjoint cases', ['add', 'sum', 'alternative', 'either', 'cases']],
          ['correct example of multiplication', ['e.g.', 'example', 'coin', 'outfit', 'sandwich']]
        ],
        min: 2,
        model: 'Multiply when choices happen together, for example 4 sandwiches and 3 drinks give 4 * 3 = 12 meals. Add when counting disjoint alternatives, for example 3 ways to go by bus or 2 ways by train gives 3 + 2 = 5 ways.',
        w: 'Multiply for independent combined choices; add for separate alternatives.',
        h: 'Think of the AND rule (multiply) and the OR rule (add for disjoint cases).'
      }
    },
    {
      id: 'factorial-notation', sec: 'enumeration', sp: 'EN3', diff: 'foundation',
      title: 'Factorial notation and arranging objects',
      summary: 'Write and evaluate factorials and count arrangements of distinct objects in a line.',
      teach: 'For a positive integer n, n! means n * (n - 1) * (n - 2) * ... * 2 * 1. For example, 5! = 5 * 4 * 3 * 2 * 1 = 120. We define 0! = 1 because there is one way to arrange no objects. The number of different ways to arrange n distinct objects in a line is n!. When calculating a quotient of factorials, cancel common factors before multiplying.',
      examples: [
        'Evaluate 6!. Step 1 write the product 6 * 5 * 4 * 3 * 2 * 1. Step 2 multiply in pairs: 6 * 5 = 30, 4 * 3 * 2 * 1 = 24. Step 3 30 * 24 = 720.',
        'Simplify 7! / 5!. Step 1 write 7! as 7 * 6 * 5!. Step 2 cancel 5!: 7 * 6 = 42. Step 3 no further factors are needed.'
      ],
      terms: [
        ['factorial', 'The product of all positive integers from n down to 1, written n!.'],
        ['arrangement', 'An ordered placing of objects, where a different order counts as a different arrangement.'],
        ['0!', 'Defined as 1, the number of ways to arrange no objects.'],
        ['cancelling factorials', 'Dividing factorials by writing the larger one as a product of the smaller factorial and the remaining factors.']
      ],
      facts: [
        ['What is the value of 0!?', '1', 'By definition 0! = 1.', 'There is one empty arrangement.'],
        ['What is the value of 4!?', '24', '4! = 4 * 3 * 2 * 1 = 24.', 'Multiply 4 by 3 by 2 by 1.'],
        ['Work out 6! / 4!.', '30', '6! / 4! = 6 * 5 = 30.', 'Write 6! as 6 * 5 * 4!.'],
        ['In how many ways can 4 different books be arranged on a shelf?', '24', 'The number of arrangements is 4! = 24.', 'Use 4!.']
      ],
      calcs: [
        ['Calculate the value of 7! / 5!.', 42, '7! / 5! = 7 * 6 = 42.', 0.001, '42', 'Cancel 5! from 7! = 7 * 6 * 5!.'],
        ['Calculate the number of ways to arrange 6 distinct paintings in a row.', 720, 'The number of arrangements is 6! = 6 * 5 * 4 * 3 * 2 * 1 = 720.', 0.001, '720', 'Use 6! = 720.']
      ],
      choice: ['A club has 5 members and wants to arrange all 5 in a row for a photo. How many arrangements are possible?', ['120', '25', '20', '625'], 0, 'All 5 are distinct, so the number of arrangements is 5! = 120.'],
      written: {
        p: 'Explain what n! means, why 0! = 1, and why n! counts arrangements of n distinct objects.',
        kp: [
          ['n! is product n down to 1', ['n * (n - 1)', 'product', 'down to 1', 'n! = n']],
          ['0! = 1 because one empty arrangement', ['0! = 1', 'empty arrangement', 'one way to arrange nothing', 'one way']],
          ['first object has n choices, next n - 1, and so on', ['n choices', 'n - 1', 'multiply', 'decrease']]
        ],
        min: 2,
        model: 'n! is the product n * (n - 1) * ... * 2 * 1. By definition 0! = 1 because there is one way to arrange no objects. For n distinct objects, the first position has n choices, the next has n - 1 choices, and so on, so the product n! counts all arrangements.',
        w: 'n! multiplies n down to 1; 0! = 1 by the empty arrangement; each position has one fewer choice.',
        h: 'Think about choosing the first object, then the second, and so on.'
      }
    },
    {
      id: 'permutations-npr', sec: 'enumeration', sp: 'EN4', diff: 'core',
      title: 'Permutations and nPr',
      summary: 'Count ordered selections without replacement using nPr = n! / (n - r)!.',
      teach: 'A permutation is an ordered selection of objects without replacement. The number of ways to choose r objects from n distinct objects and put them in order is nPr = n! / (n - r)!. For the first position there are n choices, then n - 1 choices for the second, and so on for r positions. Order matters: choosing Asha then Ben for two different prizes is different from choosing Ben then Asha. Also nPn = n! and nP1 = n.',
      examples: [
        'In a race of 10 runners, how many ways can gold and silver be awarded? Step 1 order matters, so use 10P2. Step 2 10P2 = 10 * 9 = 90. Step 3 there are 90 possible ordered first and second places.',
        'Evaluate 7P3. Step 1 write the first 3 factors of 7!: 7 * 6 * 5. Step 2 calculate 7 * 6 = 42, then 42 * 5 = 210. Step 3 7P3 = 210.'
      ],
      terms: [
        ['permutation', 'An ordered selection of objects without replacement.'],
        ['nPr', 'The number of ordered selections of r objects from n distinct objects, equal to n! / (n - r)!.'],
        ['without replacement', 'Objects are chosen and not put back, so each choice removes one available object.'],
        ['ordered selection', 'A selection where a different order counts as a different result.']
      ],
      facts: [
        ['What is the value of 5P2?', '20', '5P2 = 5 * 4 = 20.', 'Multiply 5 by 4.'],
        ['What is the value of 8P3?', '336', '8P3 = 8 * 7 * 6 = 336.', 'Multiply 8, 7 and 6.'],
        ['What is nP1 for a positive integer n?', 'n', 'nP1 = n! / (n - 1)! = n.', 'Choosing one ordered object gives n choices.'],
        ['What is nPn?', 'n!', 'Choosing all n objects in order gives n! arrangements.', 'This is arranging all objects.']
      ],
      calcs: [
        ['Calculate the value of 9P2.', 72, '9P2 = 9 * 8 = 72.', 0.001, '72', 'Multiply 9 by 8.'],
        ['Calculate the value of 6P4.', 360, '6P4 = 6 * 5 * 4 * 3 = 360.', 0.001, '360', 'Write four decreasing factors starting at 6.']
      ],
      choice: ['Seven runners compete. How many different orders are there for first and second place?', ['42', '21', '14', '49'], 0, 'Order matters and there is no replacement, so 7P2 = 7 * 6 = 42.'],
      written: {
        p: 'Explain why a permutation is used when order matters, and calculate 8P2.',
        kp: [
          ['order matters', ['order matters', 'ordered', 'different order']],
          ['without replacement', ['without replacement', 'no replacement', 'then one fewer']],
          ['formula nPr = n! / (n - r)!', ['npr', 'n! / (n - r)!', 'n!/(n-r)!']],
          ['8P2 = 56', ['56']]
        ],
        min: 2,
        model: 'A permutation counts ordered selections without replacement, because the first position has 8 choices and the second has 7. Using 8P2 = 8! / 6! = 8 * 7 = 56.',
        w: 'Order matters, so use 8P2 = 8 * 7 = 56.',
        h: 'Start with 8 choices, then 7 choices remain.'
      }
    },
    {
      id: 'permutations-restrictions', sec: 'enumeration', sp: 'EN4', diff: 'stretch',
      title: 'Permutations with restrictions',
      summary: 'Count arrangements when objects must be together, apart, fixed or repeated using blocks and complements.',
      teach: 'Restrictions in arrangement problems can often be handled by treating objects that must be together as one block, then multiplying by the number of orders inside the block. If objects must be apart, count all arrangements and subtract those where they are together. For n objects containing repeated letters, divide n! by the factorials of the repeat counts: for example, the letters of LEVEL have 2 Ls and 2 Es, so there are 6! / (2! 2!) = 180 arrangements.',
      examples: [
        'Five people including Asha and Ben stand in a line with Asha and Ben together. Step 1 treat them as one block: the block plus the other 3 people gives 4 units, so 4! = 24 orders. Step 2 Asha and Ben can swap inside the block in 2 ways. Step 3 total = 2 * 24 = 48.',
        'The same five people stand with Asha and Ben apart. Step 1 total arrangements = 5! = 120. Step 2 together = 48. Step 3 apart = 120 - 48 = 72.'
      ],
      terms: [
        ['block method', 'Treating items that must stay together as a single unit when counting arrangements.'],
        ['complement', 'Counting the arrangements that break a condition and subtracting from the total.'],
        ['identical items', 'Repeated letters or objects whose swaps do not create a new arrangement.'],
        ['restriction', 'An extra condition on an arrangement, such as two items being adjacent.']
      ],
      facts: [
        ['How many ways can 5 people stand in a line?', '120', '5! = 120.', 'Use 5!.'],
        ['How many ways can 4 people stand in a line with a particular person first?', '6', 'Fix that person first; the other 3 can be arranged in 3! = 6 ways.', 'Arrange the remaining 3 people.'],
        ['If two particular people must be together in a line of 4, how many arrangements are there?', '12', 'Treat them as a block: 3! orders of units times 2 inside = 12.', '3 units give 3!, then 2 internal orders.'],
        ['How many arrangements of the letters of LEVEL are there?', '180', 'There are 6 letters with 2 Ls and 2 Es: 6! / (2! 2!) = 180.', 'Divide 6! by 2! and 2!.']
      ],
      calcs: [
        ['Five people stand in a line with two particular people together. Calculate the number of arrangements.', 48, 'Treat the pair as a block with 3 others: 4! = 24 unit orders, times 2 orders inside the block = 48.', 0.001, '48', 'Use 4! * 2.'],
        ['Five people stand in a line with two particular people apart. Calculate the number of arrangements.', 72, 'Total arrangements 5! = 120. Together arrangements = 2 * 4! = 48. Apart = 120 - 48 = 72.', 0.001, '72', 'Total minus together.']
      ],
      choice: ['How many distinct arrangements are there of the letters in LEVEL?', ['180', '120', '360', '60'], 0, 'LEVEL has 2 Ls and 2 Es, so 6! / (2! 2!) = 720 / 4 = 180 distinct arrangements.'],
      written: {
        p: 'Explain how to count arrangements of 6 people in a line when two particular people must be together.',
        kp: [
          ['treat the pair as one block, giving 5 units', ['block', 'one unit', '5 units', 'treat them as one']],
          ['arrange 5 units in 5! ways', ['5!', '120']],
          ['multiply by 2 for the two orders inside the block', ['multiply by 2', '* 2', '2!', 'either order', 'swap']],
          ['answer 240', ['240']]
        ],
        min: 3,
        model: 'Treat the two people as one block, so there are 5 units to arrange: 5! = 120 ways. The two people inside the block can be ordered in 2 ways, so the total is 2 * 120 = 240 arrangements.',
        w: 'Make one block, arrange the 5 units in 5! ways, then multiply by 2 for the internal order.',
        h: 'Count units: the block is one unit plus the other four people.'
      }
    },
    {
      id: 'combinations-ncr', sec: 'enumeration', sp: 'EN5', diff: 'core',
      title: 'Combinations and nCr',
      summary: 'Count unordered selections without replacement using nCr = n! / (r! (n - r)!).',
      teach: 'A combination is an unordered selection of objects without replacement. Choosing r objects from n distinct objects is written nCr and equals n! / (r! (n - r)!). The extra r! divides out the r! different orders of the same chosen group. For example, 10C2 = 45 because there are 10P2 = 90 ordered pairs and each unordered pair is counted twice. Remember nCr = nC(n - r).',
      examples: [
        'Choose 2 students from 10 to form a committee. Step 1 order does not matter, so use 10C2. Step 2 10C2 = (10 * 9) / 2 = 45. Step 3 there are 45 possible committees.',
        'Evaluate 6C3. Step 1 6C3 = 6! / (3! 3!). Step 2 cancel 3! from 6! = 6 * 5 * 4 / (3 * 2 * 1). Step 3 120 / 6 = 20.'
      ],
      terms: [
        ['combination', 'An unordered selection of objects without replacement.'],
        ['nCr', 'The number of unordered selections of r objects from n distinct objects, equal to n! / (r! (n - r)!).'],
        ['unordered selection', 'A selection where a different order of the same objects is not a new result.'],
        ['committee problem', 'A typical combination context where only which people are chosen matters, not their order.']
      ],
      facts: [
        ['What is the value of 6C2?', '15', '6C2 = (6 * 5) / 2 = 15.', 'Divide 6 * 5 by 2.'],
        ['What is the value of 7C3?', '35', '7C3 = 7! / (3! 4!) = (7 * 6 * 5) / 6 = 35.', 'Use (7 * 6 * 5) / (3 * 2 * 1).'],
        ['What is nC0?', '1', 'There is one way to choose no objects.', 'Choosing none is one selection.'],
        ['What is nCn?', '1', 'There is one way to choose all n objects.', 'Choosing all objects is one selection.']
      ],
      calcs: [
        ['Calculate the value of 9C2.', 36, '9C2 = (9 * 8) / 2 = 36.', 0.001, '36', 'Divide 9 * 8 by 2.'],
        ['Calculate the value of 10C3.', 120, '10C3 = (10 * 9 * 8) / (3 * 2 * 1) = 720 / 6 = 120.', 0.001, '120', 'Use (10 * 9 * 8) / 6.']
      ],
      choice: ['From 6 people, how many ways are there to choose a team of 2?', ['15', '30', '12', '36'], 0, 'Order does not matter, so 6C2 = (6 * 5) / 2 = 15.'],
      written: {
        p: 'Explain the difference between a permutation and a combination, and calculate 7C2.',
        kp: [
          ['permutation is ordered', ['permutation', 'ordered', 'order matters']],
          ['combination is unordered', ['combination', 'unordered', 'order does not matter', 'order does not']],
          ['7C2 = 7! / (2! 5!)', ['7c2', '7! /', '7 * 6 / 2', '21']],
          ['answer 21', ['21']]
        ],
        min: 2,
        model: 'A permutation is ordered, so different orders count separately. A combination is unordered, so only the group chosen matters. 7C2 = 7! / (2! 5!) = (7 * 6) / 2 = 21.',
        w: 'Permutations care about order; combinations do not. 7C2 = 21.',
        h: 'Start with 7 * 6, then divide by 2 to remove order.'
      }
    },
    {
      id: 'combinations-selection', sec: 'enumeration', sp: 'EN5', diff: 'stretch',
      title: 'Selections from groups and "at least one"',
      summary: 'Use combinations with separate groups, multiplying choices and using complements for at least-one conditions.',
      teach: 'When a selection is made from separate groups, choose from each group with nCr and multiply the results. For example, choosing 2 boys from 5 and 1 girl from 4 gives 5C2 * 4C1. If a condition says "at least one" of a type, it is usually quicker to subtract the selection with none of that type from the total. For example, choosing 3 people from 5 boys and 3 girls with at least one girl gives 8C3 - 5C3.',
      examples: [
        'From 5 boys and 4 girls choose 3 students with exactly 2 boys and 1 girl. Step 1 choose 2 boys in 5C2 = 10 ways. Step 2 choose 1 girl in 4C1 = 4 ways. Step 3 multiply: 10 * 4 = 40 selections.',
        'From 4 boys and 3 girls choose 3 students with at least one girl. Step 1 total selections = 7C3 = 35. Step 2 all-boy selections = 4C3 = 4. Step 3 at least one girl = 35 - 4 = 31.'
      ],
      terms: [
        ['combined selections', 'Choices made from two or more separate groups, where the group counts multiply.'],
        ['at least one', 'A condition requiring one or more objects of a particular type.'],
        ['complement method', 'Subtracting the unwanted selections from the total number of selections.'],
        ['case split', 'Breaking a selection into separate non-overlapping cases and adding their counts.']
      ],
      facts: [
        ['To choose 2 boys from 6 and 1 girl from 5, what do you calculate?', '75;6C2 * 5C1;6C2 times 5C1;15 * 5', 'Choose from each group and multiply: 6C2 * 5C1 = 15 * 5 = 75.', 'Multiply the two combination counts.'],
        ['How many ways are there to choose 3 students from 8?', '56', '8C3 = 56.', 'Use (8 * 7 * 6) / 6.'],
        ['How many ways are there to choose 2 from 7?', '21', '7C2 = (7 * 6) / 2 = 21.', 'Divide 42 by 2.'],
        ['If there are 3 boys and 3 girls, how many all-boy teams of 2 are possible?', '3', '3C2 = 3.', 'Choose 2 from 3.']
      ],
      calcs: [
        ['From 4 boys and 5 girls, calculate the number of ways to choose 2 boys and 1 girl.', 30, '4C2 * 5C1 = 6 * 5 = 30.', 0.001, '30', 'Use 4C2 = 6 and 5C1 = 5.'],
        ['From 5 boys and 3 girls, calculate the number of ways to choose 3 students with at least one girl.', 46, 'Total 8C3 = 56; all-boy choices 5C3 = 10; at least one girl = 56 - 10 = 46.', 0.001, '46', 'Total minus all-boy selections.']
      ],
      choice: ['From 5 girls and 3 boys, how many ways can 2 girls and 1 boy be chosen?', ['30', '15', '60', '10'], 0, '5C2 * 3C1 = 10 * 3 = 30.'],
      written: {
        p: 'Explain how to count selections of 3 people from 4 boys and 4 girls that include at least one girl.',
        kp: [
          ['total selections 8C3 = 56', ['8c3', '56', 'total']],
          ['subtract all-boy selections 4C3 = 4', ['4c3', 'all-boy', 'all boys', '4']],
          ['answer 52', ['52']],
          ['at least one uses complement', ['complement', 'subtract', 'minus', 'total minus']]
        ],
        min: 3,
        model: 'Use the complement: there are 8C3 = 56 total selections of 3 from 8. The all-boy selections number 4C3 = 4. Subtract to get 56 - 4 = 52 selections with at least one girl.',
        w: 'Total 8C3 = 56 minus all-boy 4C3 = 4 gives 52.',
        h: 'Count all selections, then remove the ones with no girls.'
      }
    },
    {
      id: 'tree-diagrams', sec: 'enumeration', sp: 'EN2', diff: 'foundation',
      title: 'Tree diagrams for successive events',
      summary: 'Use tree diagrams to enumerate outcomes, multiplying along branches and adding across branches.',
      teach: 'A tree diagram shows successive events as branches. Multiply probabilities along a path to find the probability of that outcome. If several paths satisfy the event, add their probabilities because the paths are mutually exclusive. At every set of branches the probabilities add to 1. With no replacement, the denominator and numerator change after the first pick: if a bag has 3 red and 2 blue counters, after a red is removed there are 2 red and 2 blue left.',
      examples: [
        'A bag has 3 red and 2 blue counters. Two are picked without replacement. Step 1 P(first red) = 3/5, then P(second red) = 2/4. Step 2 P(RR) = 3/5 * 2/4 = 6/20 = 3/10. Step 3 P(one red and one blue) = P(RB) + P(BR) = 3/5 * 2/4 + 2/5 * 3/4 = 3/10 + 3/10 = 3/5.',
        'A fair coin is tossed twice. Step 1 each path has probability 1/2 * 1/2 = 1/4. Step 2 exactly one head comes from the paths HT and TH, which are mutually exclusive. Step 3 P(exactly one head) = 1/4 + 1/4 = 1/2.'
      ],
      terms: [
        ['tree diagram', 'A diagram with branches for successive events, used to list outcomes and their probabilities.'],
        ['branch', 'One possible result at a stage of a tree diagram, labelled with its probability.'],
        ['without replacement', 'An experiment where an item is not returned, so later probabilities change.'],
        ['mutually exclusive paths', 'Different branches or paths that cannot happen together, so their probabilities can be added.']
      ],
      facts: [
        ['On a tree diagram, how do you find the probability of one complete path?', 'multiply along the branches;multiply;product', 'Multiply the probabilities along the branches.'],
        ['What must the probabilities on all branches from one point add up to?', '1;one', 'The total probability of all possible next outcomes is 1.'],
        ['A bag has 5 counters and 1 is removed. How many counters remain?', '4', '5 - 1 = 4 counters remain.'],
        ['Two fair coins are tossed. What is the probability of two heads?', '1/4;0.25', 'P(HH) = 1/2 * 1/2 = 1/4.', 'Multiply 1/2 by 1/2.']
      ],
      calcs: [
        ['Two fair coins are tossed. Calculate the probability of two heads.', 0.25, 'P(HH) = 1/2 * 1/2 = 1/4 = 0.25.', 0.001, '0.25', 'Multiply 1/2 by 1/2.'],
        ['A bag has 2 red and 3 blue counters. Two are picked without replacement. Calculate the probability that both are red.', 0.1, 'P(RR) = 2/5 * 1/4 = 2/20 = 0.1.', 0.001, '0.1', 'After one red is removed, 1 red remains out of 4.']
      ],
      choice: ['A bag has 4 red and 2 blue counters. Two are taken without replacement. Which expression gives P(one red and one blue)?', ['(4/6)(2/5) + (2/6)(4/5)', '(4/6)(4/6) + (2/6)(2/6)', '(4/6)(2/6)', '(4/6)(3/5) + (2/6)(1/5)'], 0, 'The paths RB and BR each use one fewer counter on the second pick, giving (4/6)(2/5) + (2/6)(4/5).'],
      written: {
        p: 'A bag has 4 red and 2 blue counters. Two counters are picked without replacement. Explain how a tree diagram finds P(one red and one blue), and give the answer.',
        kp: [
          ['two orders RB and BR', ['two orders', 'rb', 'br', 'both orders', 'either order']],
          ['first pick probabilities 4/6 and 2/6', ['4/6', '2/6']],
          ['second pick uses 5 counters remaining', ['5', 'denominator 5', 'without replacement', 'one fewer']],
          ['answer 8/15 or 0.533', ['8/15', '0.533', '0.5333', '16/30']]
        ],
        min: 3,
        model: 'Use two paths: red then blue and blue then red. P(RB) = (4/6)(2/5) and P(BR) = (2/6)(4/5). Each gives 8/30, so P(one red and one blue) = 16/30 = 8/15 (about 0.533).',
        w: 'Multiply along RB and BR using 5 counters on the second pick, then add: 8/30 + 8/30 = 16/30 = 8/15.',
        h: 'There are two possible orders, red-blue and blue-red. The second pick is from 5 counters.'
      }
    },
    {
      id: 'two-way-tables', sec: 'enumeration', sp: 'EN2', diff: 'foundation',
      title: 'Two-way tables and conditional probability',
      summary: 'Read joint, marginal and conditional probabilities from a two-way table.',
      teach: 'A two-way table classifies data by two categories. The grand total is the denominator for an overall probability. A row or column total is the denominator for a conditional probability, such as P(walks | boy), which restricts attention to boys only. Joint probability such as P(boy and walks) uses the cell count over the grand total. Always check that the denominator matches the condition after the word "given".',
      examples: [
        'A class of 30 has 12 boys and 18 girls. 7 boys and 5 girls walk to school. Step 1 P(walks) = (7 + 5) / 30 = 12/30 = 2/5. Step 2 P(walks | boy) = 7/12, because only the 12 boys are considered. Step 3 P(girl | walks) = 5/12.',
        'Using the same table, find P(boy and walks). Step 1 the relevant cell is 7 boys who walk. Step 2 divide by the grand total 30: 7/30. Step 3 P(boy or walks) = (12 + 12 - 7)/30 = 17/30.'
      ],
      terms: [
        ['two-way table', 'A table that classifies data by two categories, with row and column totals.'],
        ['joint frequency', 'The count in a single cell where two categories overlap.'],
        ['conditional probability', 'The probability of an event given that another event has already happened.'],
        ['marginal total', 'A row or column total in a two-way table.']
      ],
      facts: [
        ['In a two-way table, what is the denominator for an overall probability?', 'grand total;total;the grand total', 'Use the grand total number of items.'],
        ['What is the denominator for P(walks | boy)?', 'number of boys;total boys;boys', 'The condition restricts the group to boys.'],
        ['If 12 out of 30 students walk, what is P(walks)?', '2/5;12/30;0.4', '12/30 simplifies to 2/5.', 'Divide 12 by 30.'],
        ['What does "given" signal in a probability question?', 'conditional probability;a condition;restrict the group', 'It restricts the sample space to the given condition.']
      ],
      calcs: [
        ['In a class of 30, 12 students walk to school. Calculate P(walks) as a decimal.', 0.4, 'P(walks) = 12/30 = 0.4.', 0.001, '0.4', 'Divide 12 by 30.'],
        ['In a class of 30, 7 of the 12 boys walk. Calculate P(walks | boy) to 3 significant figures.', 0.583, 'P(walks | boy) = 7/12 = 0.58333..., which is 0.583 to 3 significant figures.', 0.0005, '0.583', 'Use 7 out of the 12 boys.']
      ],
      choice: ['Using the table where 7 boys and 5 girls walk out of 30 students, what is P(girl | walks)?', ['5/12', '5/18', '5/30', '12/30'], 0, 'Of the 12 students who walk, 5 are girls, so P(girl | walks) = 5/12.'],
      written: {
        p: 'Explain how to find P(walks | girl) from a two-way table, using a table where 5 of the 18 girls walk.',
        kp: [
          ['restrict to girls only', ['girls only', 'restrict', 'condition', 'given']],
          ['denominator is 18 girls', ['18']],
          ['numerator is 5 girls who walk', ['5']],
          ['answer 5/18', ['5/18', '0.278']]
        ],
        min: 2,
        model: 'The condition "girl" restricts the group to the 18 girls. Of these, 5 walk, so P(walks | girl) = 5/18 (about 0.278).',
        w: 'Use only the 18 girls as the denominator, with 5 who walk: 5/18.',
        h: 'After the word "given", the denominator is the total number of girls, not the whole class.'
      }
    },
    {
      id: 'venn-diagrams', sec: 'enumeration', sp: 'EN2', diff: 'core',
      title: 'Venn diagrams and the addition rule',
      summary: 'Use Venn diagrams to find probabilities of unions, intersections and complements.',
      teach: 'A Venn diagram shows sets inside a universal set. The intersection A ∩ B is the overlap, the union A ∪ B is everything in at least one set, and the complement A\' is everything outside A. The addition rule is P(A ∪ B) = P(A) + P(B) - P(A ∩ B), subtracting the overlap because it was counted twice. For counts, calculate the number in each region first, then divide by the total. "Neither" means outside both sets.',
      examples: [
        'In a group of 40, 18 play football, 14 play tennis and 6 play both. Step 1 football only = 18 - 6 = 12; tennis only = 14 - 6 = 8. Step 2 union = 12 + 6 + 8 = 26. Step 3 neither = 40 - 26 = 14, so P(neither) = 14/40 = 7/20.',
        'For the same group, P(F ∪ T) = 26/40 = 13/20. Using the rule directly: 18/40 + 14/40 - 6/40 = 26/40 = 13/20.'
      ],
      terms: [
        ['universal set', 'The set of all items being considered, shown by the rectangle in a Venn diagram.'],
        ['intersection', 'The set of items in both A and B, written A ∩ B.'],
        ['union', 'The set of items in A or B or both, written A ∪ B.'],
        ['complement', 'The set of items not in A, written A\'.']
      ],
      facts: [
        ['What is P(A or B) equal to in terms of P(A), P(B) and P(A and B)?', 'P(A) + P(B) - P(A and B);P(A)+P(B)-P(A and B)', 'Subtract the overlap because it is counted twice.'],
        ['What does A intersection B mean?', 'in both A and B;both;intersection', 'The intersection is the overlap.'],
        ['What is P(not A) in terms of P(A)?', '1 - P(A);1-P(A)', 'The probabilities of A and not A add to 1.'],
        ['If P(A) = 0.4, what is P(not A)?', '0.6', '1 - 0.4 = 0.6.', 'Use 1 - 0.4.']
      ],
      calcs: [
        ['P(A) = 0.4, P(B) = 0.5 and P(A ∩ B) = 0.1. Calculate P(A ∪ B).', 0.8, 'P(A ∪ B) = 0.4 + 0.5 - 0.1 = 0.8.', 0.001, '0.8', 'Add and subtract the overlap.'],
        ['In a group of 50, 25 like A, 20 like B and 10 like both. Calculate the probability that a person likes neither.', 0.3, 'At least one of A or B = 25 + 20 - 10 = 35. Neither = 50 - 35 = 15, so P(neither) = 15/50 = 0.3.', 0.001, '0.3', 'Find the union count, subtract from 50, then divide by 50.']
      ],
      choice: ['Events A and B are mutually exclusive. What is P(A ∩ B)?', ['0', '1', 'P(A) + P(B)', 'P(A)P(B)'], 0, 'Mutually exclusive events cannot both happen, so their intersection has probability 0.'],
      written: {
        p: 'In a group of 30, 18 like A, 12 like B and 5 like both. Explain how to find P(neither) using a Venn diagram.',
        kp: [
          ['find the union 18 + 12 - 5 = 25', ['25', '18 + 12 - 5', 'union']],
          ['neither count = 30 - 25 = 5', ['5', '30 - 25', 'neither']],
          ['divide by 30', ['30', 'divide']],
          ['answer 1/6 or 0.167', ['1/6', '0.167', '5/30']]
        ],
        min: 2,
        model: 'Use A ∪ B = 18 + 12 - 5 = 25 people who like at least one. Neither = 30 - 25 = 5 people. So P(neither) = 5/30 = 1/6 (about 0.167).',
        w: 'Union = 25, neither = 5, so P(neither) = 5/30 = 1/6.',
        h: 'Subtract the overlap from the sum, then subtract the union from 30.'
      }
    },
    {
      id: 'binomial-distribution', sec: 'enumeration', sp: 'EN2', diff: 'core',
      title: 'The binomial distribution B(n, p)',
      summary: 'Recognise binomial conditions and calculate probabilities and the mean for X ~ B(n, p).',
      teach: 'A random variable X has a binomial distribution B(n, p) when there is a fixed number n of independent trials, each trial has two outcomes (success or failure), and the probability p of success is the same in every trial. The number of successes X has P(X = x) = nCx * p^x * (1 - p)^(n - x) for x = 0, 1, ..., n. The mean number of successes is np. Common examples are counting sixes in repeated dice rolls or heads in coin tosses.',
      examples: [
        'X ~ B(5, 0.2). Find P(X = 2). Step 1 nCx = 5C2 = 10. Step 2 p^2 = 0.2^2 = 0.04 and (1 - p)^3 = 0.8^3 = 0.512. Step 3 P(X = 2) = 10 * 0.04 * 0.512 = 0.2048.',
        'For X ~ B(20, 0.3), find the mean. Step 1 the mean of a binomial distribution is np. Step 2 20 * 0.3 = 6. Step 3 on average there are 6 successes.'
      ],
      terms: [
        ['binomial distribution', 'The distribution of the number of successes in n independent trials with constant success probability p.'],
        ['trial', 'One repeated action with two possible outcomes, success or failure.'],
        ['success', 'The outcome being counted in a binomial trial.'],
        ['independent trials', 'Trials where the result of one does not affect the probabilities in another.']
      ],
      facts: [
        ['What are the three conditions for a binomial distribution?', 'fixed number of trials, two outcomes, independent trials, constant probability;fixed n, two outcomes, independent;fixed number, two outcomes, independent', 'Fixed n, two outcomes, independent trials with constant p.'],
        ['How is the binomial distribution B(n, p) described in words?', 'binomial distribution with n trials and probability p;binomial;X is binomial', 'X is the number of successes in n trials with success probability p.'],
        ['What is the formula for P(X = x) in B(n, p)?', 'nCx p^x (1-p)^(n-x);nCr p^r (1-p)^(n-r);nCx p^x q^(n-x)', 'Multiply nCx, p^x and (1 - p)^(n - x).'],
        ['What is the mean of B(n, p)?', 'np', 'The mean number of successes is np.']
      ],
      calcs: [
        ['X ~ B(20, 0.3). Calculate the mean of X.', 6, 'Mean = np = 20 * 0.3 = 6.', 0.001, '6', 'Use np.'],
        ['X ~ B(4, 0.5). Calculate P(X = 2).', 0.375, 'P(X = 2) = 4C2 * 0.5^2 * 0.5^2 = 6 * 0.0625 = 0.375.', 0.001, '0.375', 'Use 4C2 = 6 and 0.5^4.']
      ],
      choice: ['Which situation is modelled by a binomial distribution?', ['Counting sixes in 10 independent rolls of a fair die', 'Counting red cards drawn without replacement from a deck', 'Measuring the heights of 10 students', 'Counting the number of different outcomes in one roll of a die'], 0, 'Ten independent die rolls, each with two outcomes (six or not six) and constant p = 1/6, give a binomial distribution.'],
      written: {
        p: 'State the conditions for a binomial distribution and explain why rolling a fair die 12 times and counting sixes fits them.',
        kp: [
          ['fixed number of trials 12', ['fixed number', '12 trials', 'n = 12', 'n=12']],
          ['two outcomes six or not six', ['two outcomes', 'six or not', 'success or failure']],
          ['independent trials', ['independent']],
          ['constant probability 1/6', ['constant probability', 'same probability', '1/6']]
        ],
        min: 3,
        model: 'There are a fixed number of 12 trials. Each roll has two outcomes, six or not six. The rolls are independent and the probability of a six is always 1/6, so the number of sixes is binomial B(12, 1/6).',
        w: 'Fixed 12 trials, two outcomes, independence and constant p = 1/6.',
        h: 'Check fixed n, two outcomes, independence and constant probability.'
      }
    },
    {
      id: 'probability-basics', sec: 'enumeration', sp: 'EN6', diff: 'foundation',
      title: 'Probability basics, complements and independence',
      summary: 'Use the probability scale, complements, equally likely outcomes and independent events.',
      teach: 'Probability measures how likely an event is on a scale from 0 (impossible) to 1 (certain). For equally likely outcomes, P(event) = number of favourable outcomes / total number of outcomes. The complement rule is P(not A) = 1 - P(A). Two events are independent if one does not affect the other; then P(A and B) = P(A) * P(B). Mutually exclusive events cannot both happen, so P(A and B) = 0 and P(A or B) = P(A) + P(B).',
      examples: [
        'A fair die is rolled. Step 1 P(even) = 3/6 = 1/2 because there are three even numbers: 2, 4 and 6. Step 2 P(not even) = 1 - 1/2 = 1/2. Step 3 P(greater than 4) = 2/6 = 1/3 for 5 and 6.',
        'Two independent events have P(A) = 0.3 and P(B) = 0.4. Step 1 P(A and B) = 0.3 * 0.4 = 0.12. Step 2 P(A or B), since they are independent and not mutually exclusive, is not just the sum; here only the "and" rule is needed.'
      ],
      terms: [
        ['sample space', 'The set of all possible outcomes of an experiment.'],
        ['mutually exclusive events', 'Events that cannot happen at the same time, so their intersection has probability 0.'],
        ['independent events', 'Events where the outcome of one does not change the probability of the other.'],
        ['complement', 'The event that A does not happen, with P(A\') = 1 - P(A).']
      ],
      facts: [
        ['What is the range of possible probabilities?', '0 to 1;between 0 and 1;0-1', 'Probabilities lie from 0 to 1 inclusive.'],
        ['Write P(not A) in terms of P(A).', '1 - P(A);1-P(A)', 'The complement rule: P(not A) = 1 - P(A).'],
        ['A fair die is rolled. What is P(greater than 4)?', '1/3;2/6', 'The favourable outcomes are 5 and 6, so 2/6 = 1/3.', 'Count outcomes 5 and 6 out of 6.'],
        ['Independent events A and B have P(A) = 0.5 and P(B) = 0.2. What is P(A and B)?', '0.1', '0.5 * 0.2 = 0.1.', 'Multiply the probabilities.']
      ],
      calcs: [
        ['A fair die is rolled once. Calculate the probability of getting an even number.', 0.5, 'There are 3 even numbers out of 6: 3/6 = 0.5.', 0.001, '0.5', 'Count 2, 4 and 6 out of 6.'],
        ['Two fair coins are tossed. Calculate the probability of getting at least one head.', 0.75, 'P(no heads) = P(TT) = 1/2 * 1/2 = 0.25. P(at least one head) = 1 - 0.25 = 0.75.', 0.001, '0.75', 'Use the complement: 1 - P(two tails).']
      ],
      choice: ['Which pair of events is mutually exclusive?', ['Rolling an even number and rolling an odd number on one die', 'Rolling a 1 and rolling an odd number on one die', 'Getting heads on one coin and tails on another coin', 'Rain today and rain tomorrow'], 0, 'A single roll cannot be both even and odd, so the events cannot happen together.'],
      written: {
        p: 'Explain the difference between mutually exclusive events and independent events, with one example of each.',
        kp: [
          ['mutually exclusive means cannot both happen', ['cannot both happen', 'cannot happen together', 'no overlap', 'disjoint']],
          ['independent means one does not affect the other', ['does not affect', 'no effect', 'independent']],
          ['example of mutually exclusive', ['e.g.', 'example', 'even', 'odd', 'coin']],
          ['example of independent', ['e.g.', 'example', 'two coins', 'die', 'spinner']]
        ],
        min: 2,
        model: 'Mutually exclusive events cannot both happen at the same time, for example rolling an even number and rolling an odd number on one die. Independent events do not affect each other\'s probability, for example getting heads on two separate coin tosses.',
        w: 'Mutually exclusive means no overlap; independent means no effect on each other.',
        h: 'One is about overlapping outcomes; the other is about whether one event changes the other\'s probability.'
      }
    },
    {
      id: 'probability-combined', sec: 'enumeration', sp: 'EN6', diff: 'core',
      title: 'Combined events, without replacement and "at least one"',
      summary: 'Find probabilities for combined events using sample spaces, the addition rule and complements.',
      teach: 'For two combined events, list or count the outcomes in the sample space, or use P(A or B) = P(A) + P(B) - P(A and B). When drawing without replacement, the second probability uses the reduced total and reduced count. For "at least one", find the probability of none and subtract from 1: P(at least one) = 1 - P(none). For independent events P(A and B) = P(A) * P(B).',
      examples: [
        'Two fair dice are rolled. Step 1 the sample space has 6 * 6 = 36 outcomes. Step 2 the outcomes with sum 7 are (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 outcomes. Step 3 P(sum = 7) = 6/36 = 1/6.',
        'A bag has 3 red and 2 blue counters. Two are taken with replacement. Step 1 P(both red) = 3/5 * 3/5 = 9/25. Step 2 with replacement the bag is unchanged after the first pick.'
      ],
      terms: [
        ['addition rule', 'P(A or B) = P(A) + P(B) - P(A and B).'],
        ['with replacement', 'An item is returned after being chosen, so the total and probabilities stay the same.'],
        ['without replacement', 'An item is not returned, so the total and counts decrease for the next choice.'],
        ['at least one', 'One or more occurrences, found easily as 1 - P(none).']
      ],
      facts: [
        ['What is P(at least one A) in terms of P(no A)?', '1 - P(no A);1 - P(none);1-P(no A)', 'Use the complement: 1 minus the probability of none.'],
        ['How many outcomes are there when two fair dice are rolled?', '36', '6 * 6 = 36 outcomes.'],
        ['How many outcomes give a sum of 7 with two dice?', '6', 'There are 6 ordered pairs: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1).'],
        ['Two events A and B are independent with P(A) = 0.3 and P(B) = 0.4. What is P(A and B)?', '0.12', '0.3 * 0.4 = 0.12.', 'Multiply.']
      ],
      calcs: [
        ['A bag has 3 red and 2 blue counters. A counter is picked and replaced, then another is picked. Calculate P(both red).', 0.36, 'P(red) = 3/5 each time with replacement, so P(RR) = 3/5 * 3/5 = 9/25 = 0.36.', 0.001, '0.36', 'The probability stays 3/5 on each pick.'],
        ['A fair coin is tossed 3 times. Calculate P(at least one head).', 0.875, 'P(no heads) = P(TTT) = (1/2)^3 = 1/8 = 0.125. P(at least one head) = 1 - 0.125 = 0.875.', 0.001, '0.875', 'Find P(three tails), then subtract from 1.']
      ],
      choice: ['Two fair dice are rolled. How many outcomes give a sum of 7?', ['6', '5', '7', '36'], 0, 'The six outcomes are (1,6), (2,5), (3,4), (4,3), (5,2) and (6,1).'],
      written: {
        p: 'Explain how to find the probability of getting at least one six when two fair dice are rolled.',
        kp: [
          ['use complement 1 minus P(no six)', ['complement', '1 -', 'minus', 'exclude']],
          ['P(no six) = (5/6)^2 = 25/36', ['25/36', '(5/6)^2', '25/36']],
          ['answer 11/36', ['11/36', '0.306']]
        ],
        min: 2,
        model: 'Use the complement: P(no six) = (5/6) * (5/6) = 25/36. Therefore P(at least one six) = 1 - 25/36 = 11/36 (about 0.306).',
        w: 'P(no six) = 25/36, so P(at least one six) = 1 - 25/36 = 11/36.',
        h: 'It is easier to count the case with no sixes and subtract from 1.'
      }
    },
    {
      id: 'binomial-probability', sec: 'enumeration', sp: 'EN6', diff: 'stretch',
      title: 'Binomial probabilities, "at least" and "at most"',
      summary: 'Evaluate binomial probabilities and use complements for "at least" and sums for "at most".',
      teach: 'For X ~ B(n, p), P(X = x) = nCx * p^x * (1 - p)^(n - x). For "at least k", either add P(X = k) + ... + P(X = n) or use the complement 1 - P(X <= k - 1). For "at most k", add P(X = 0) + ... + P(X = k). Always write the distribution and the event clearly, and keep enough decimal places until the final answer. For X ~ B(4, 0.2), P(at least one) = 1 - P(X = 0) = 1 - 0.8^4.',
      examples: [
        'X ~ B(5, 0.3). Find P(X = 3). Step 1 5C3 = 10. Step 2 p^3 = 0.3^3 = 0.027 and (1 - p)^2 = 0.7^2 = 0.49. Step 3 P(X = 3) = 10 * 0.027 * 0.49 = 0.1323.',
        'X ~ B(4, 0.2). Find P(at least one success). Step 1 P(X = 0) = 0.8^4 = 0.4096. Step 2 P(at least one) = 1 - 0.4096 = 0.5904.'
      ],
      terms: [
        ['at least k', 'An event with k or more successes, often found using 1 - P(fewer than k).'],
        ['at most k', 'An event with k or fewer successes, found by adding the probabilities from 0 to k.'],
        ['binomial probability', 'The probability of exactly x successes in n independent trials with constant p.'],
        ['complement event', 'The opposite event, whose probability is 1 minus the probability of the original event.']
      ],
      facts: [
        ['What is P(X = 0) for X ~ B(n, p)?', '(1 - p)^n;(1-p)^n;q^n', 'No successes means all n trials fail: (1 - p)^n.'],
        ['What is P(X = n) for X ~ B(n, p)?', 'p^n', 'All n trials succeed: p^n.'],
        ['What is P(X <= 1)?', 'P(X = 0) + P(X = 1);P(0) + P(1)', 'At most 1 means 0 or 1 successes, so add the two probabilities.'],
        ['What do all the probabilities P(X = 0) to P(X = n) add up to?', '1', 'The binomial distribution is a complete probability distribution.', 'The total probability is 1.']
      ],
      calcs: [
        ['X ~ B(5, 0.3). Calculate P(X = 3).', 0.1323, 'P(X = 3) = 5C3 * 0.3^3 * 0.7^2 = 10 * 0.027 * 0.49 = 0.1323.', 0.0001, '0.1323', 'Use 5C3 = 10, 0.3^3 and 0.7^2.'],
        ['X ~ B(4, 0.2). Calculate P(X >= 1).', 0.5904, 'P(X = 0) = 0.8^4 = 0.4096. So P(X >= 1) = 1 - 0.4096 = 0.5904.', 0.0001, '0.5904', 'Use the complement 1 - P(X = 0).']
      ],
      choice: ['X ~ B(3, 1/6). Which expression gives P(X >= 1)?', ['1 - (5/6)^3', '(1/6)^3', '3(1/6)(5/6)^2', '1 - (1/6)^3'], 0, 'P(X >= 1) = 1 - P(X = 0) = 1 - (5/6)^3.'],
      written: {
        p: 'A fair coin is tossed 4 times. Find the probability of exactly 2 heads and the probability of at least one head. Explain your method.',
        kp: [
          ['binomial with n = 4, p = 1/2', ['n = 4', 'n=4', 'p = 1/2', 'p=1/2', 'binomial']],
          ['P(exactly 2) = 4C2 (1/2)^4 = 6/16 = 3/8', ['6/16', '3/8', '0.375', '4c2']],
          ['P(no heads) = (1/2)^4 = 1/16', ['1/16', '0.0625', 'no heads']],
          ['P(at least one) = 15/16 or 0.9375', ['15/16', '0.9375', '15/16']]
        ],
        min: 3,
        model: 'Use X ~ B(4, 1/2). P(X = 2) = 4C2 * (1/2)^4 = 6/16 = 3/8 = 0.375. For at least one head, use the complement: P(no heads) = (1/2)^4 = 1/16, so P(at least one head) = 1 - 1/16 = 15/16 = 0.9375.',
        w: 'P(exactly 2) = 6/16 = 3/8. P(at least one) = 1 - 1/16 = 15/16.',
        h: 'Use 4C2 * (1/2)^4 for exactly 2; use 1 - P(0 heads) for at least one.'
      }
    },
    {
      id: 'data-sampling', sec: 'enumeration', sp: 'EN6', diff: 'core', beyond: true, beyondNote: 'Beyond 6993 · optional enrichment',
      title: 'Sampling methods and bias (Beyond 6993)',
      summary: 'Optional enrichment: compare census and sample, random, systematic and stratified sampling, and bias.',
      teach: 'Optional enrichment beyond the 6993 content: the 6993 specification includes probability and the binomial distribution, but not sampling methods. A population is the whole group being studied; a census collects data from every member. A sample studies part of the population because a census can be slow or costly. A simple random sample gives every member an equal chance. A systematic sample takes every kth member from an ordered list. A stratified sample takes a sample from each group in proportion to group size. A biased sample does not represent the population, for example surveying only gym members about exercise.',
      examples: [
        'A school has 300 students: 180 boys and 120 girls. A stratified sample of 60 is needed. Step 1 sampling fraction = 60 / 300 = 0.2. Step 2 boys: 180 * 0.2 = 36. Step 3 girls: 120 * 0.2 = 24, and 36 + 24 = 60.',
        'A list has 200 names and a systematic sample of 20 is needed. Step 1 200 / 20 = 10, so take every 10th name. Step 2 choose a random starting point from 1 to 10, then continue every 10th name.'
      ],
      terms: [
        ['population', 'The whole group of items or people being studied.'],
        ['census', 'A survey that collects data from every member of the population.'],
        ['stratified sample', 'A sample taken from groups in proportion to each group\'s size in the population.'],
        ['bias', 'A systematic error that makes a sample unrepresentative of the population.']
      ],
      facts: [
        ['Which sample gives every population member an equal chance of selection?', 'simple random sample;random sample', 'A simple random sample gives every member an equal chance.'],
        ['What is a census?', 'data from every member;whole population;every member of the population', 'A census measures every member of the population.'],
        ['Why might a sample be preferred to a census?', 'quicker and cheaper;faster;cheaper;less time', 'A sample is often quicker, cheaper and easier than a census.'],
        ['A survey about exercise is done only at a gym. What problem is likely?', 'bias;biased sample;not representative', 'Gym members may not represent the whole population, so the sample is biased.']
      ],
      calcs: [
        ['A population of 200 has 120 boys and 80 girls. A stratified sample of 40 is chosen. Calculate the number of boys in the sample.', 24, 'Sampling fraction = 40 / 200 = 0.2. Boys: 120 * 0.2 = 24.', 0.001, '24', 'Find the fraction 40/200, then multiply by 120.'],
        ['A population of 100 has 60 red and 40 blue items. A stratified sample of 20 is chosen. Calculate the number of red items in the sample.', 12, 'Sampling fraction = 20 / 100 = 0.2. Red: 60 * 0.2 = 12.', 0.001, '12', 'Use 0.2 of 60.']
      ],
      choice: ['Which method is most likely to produce a biased sample?', ['Asking only members of a running club about how often they exercise', 'Choosing names by a random number generator', 'Taking every 10th name from a full school list', 'Taking a stratified sample by year group'], 0, 'Running club members are likely to exercise more than the general population, so this sample is biased.'],
      written: {
        p: 'A school has 120 girls and 80 boys. Explain how to take a stratified sample of 50 students and give the numbers from each group.',
        kp: [
          ['sampling fraction 50/200 = 1/4', ['50/200', '1/4', '0.25', 'fraction']],
          ['girls 120 * 1/4 = 30', ['30', '120 * 1/4', '120 * 0.25']],
          ['boys 80 * 1/4 = 20', ['20', '80 * 1/4', '80 * 0.25']],
          ['sample proportionally from each group', ['proportion', 'stratified', 'each group']]
        ],
        min: 2,
        model: 'Use the sampling fraction 50 / 200 = 1/4. Select 120 * 1/4 = 30 girls and 80 * 1/4 = 20 boys, giving 50 students in proportion to each group.',
        w: 'Take 1/4 of each group: 30 girls and 20 boys.',
        h: 'First divide the sample size by the population size.'
      }
    },
    {
      id: 'hypothesis-testing-basics', sec: 'enumeration', sp: 'EN2', diff: 'stretch', beyond: true, beyondNote: 'Beyond 6993 · optional enrichment',
      title: 'Hypothesis testing basics with the binomial distribution (Beyond 6993)',
      summary: 'Optional enrichment: set up a binomial hypothesis test, find a p-value and reach a conclusion at a significance level.',
      teach: 'Optional enrichment beyond the 6993 content: the 6993 specification includes the binomial distribution but not formal hypothesis testing. A hypothesis test starts with a null hypothesis H0 (the default claim) and an alternative hypothesis H1 (what we suspect). Choose a significance level, often 5% or 0.05. Assuming H0, calculate the probability of getting the observed result or a more extreme one; this is the p-value. If the p-value is less than the significance level, reject H0 in favour of H1. Otherwise do not reject H0. Always write the conclusion in the context of the question.',
      examples: [
        'A coin is tossed 8 times and gives 7 heads. Test whether it is biased towards heads at the 5% level. Step 1 H0: p = 0.5, H1: p > 0.5. Step 2 under H0, P(X >= 7) for B(8, 0.5) = (8 + 1)/256 = 9/256 = 0.0352. Step 3 0.0352 < 0.05, so reject H0. There is evidence the coin is biased towards heads.',
        'For the same test, the critical region at the 5% level is the largest values whose total probability is at most 0.05. Step 1 P(X >= 7) = 9/256 = 0.0352 <= 0.05. Step 2 P(X >= 6) = (28 + 8 + 1)/256 = 37/256 = 0.1445 > 0.05. Step 3 the critical region is X >= 7.'
      ],
      terms: [
        ['null hypothesis', 'The default claim, often that there is no effect or the probability has a stated value.'],
        ['alternative hypothesis', 'The claim being tested, such as the probability being greater than the null value.'],
        ['significance level', 'The threshold probability, often 0.05, used to decide whether to reject the null hypothesis.'],
        ['p-value', 'The probability, assuming the null hypothesis, of the observed result or a more extreme result.']
      ],
      facts: [
        ['What does the null hypothesis usually assume?', 'no effect;the default;no difference;the stated probability', 'H0 is the default or no-effect claim.'],
        ['What does a significance level of 5% mean as a decimal?', '0.05', '5% = 0.05.'],
        ['If the p-value is less than the significance level, what do you do?', 'reject the null hypothesis;reject H0;reject the null', 'A small p-value gives evidence against H0, so reject it.'],
        ['What is a one-tailed test?', 'a test in one direction;tests one direction;one direction;greater than or less than', 'A one-tailed test looks for an effect in one specified direction.']
      ],
      calcs: [
        ['For X ~ B(8, 0.5), calculate P(X >= 7). Give your answer to 3 significant figures.', 0.0352, 'P(X >= 7) = P(X = 7) + P(X = 8) = (8 + 1)/256 = 9/256 = 0.03515625, so 0.0352 to 3 significant figures.', 0.00005, '0.0352', 'Use 8C7 + 8C8 over 256.'],
        ['For X ~ B(8, 0.5), calculate P(X = 8). Give your answer to 3 significant figures.', 0.00391, 'P(X = 8) = 8C8 * 0.5^8 = 1/256 = 0.00390625, so 0.00391 to 3 significant figures.', 0.000005, '0.00391', 'Use (1/2)^8.']
      ],
      choice: ['A hypothesis test gives a p-value of 0.03 at the 5% significance level. What is the correct conclusion?', ['Reject the null hypothesis', 'Do not reject the null hypothesis', 'Prove the alternative hypothesis is certain', 'The null hypothesis is definitely true'], 0, 'Since 0.03 < 0.05, there is evidence against H0, so reject the null hypothesis. This is not proof.'],
      written: {
        p: 'A fair coin is suspected of being biased towards heads. It is tossed 10 times and gives 8 heads. Explain how to test this at the 5% significance level, using H0: p = 0.5 and H1: p > 0.5.',
        kp: [
          ['binomial B(10, 0.5) and X >= 8', ['b(10, 0.5)', '10 trials', 'x >= 8', '8 or more']],
          ['P(X >= 8) = 56/1024 = 0.0547', ['56/1024', '0.0547', '0.0546875', '56']],
          ['compare with 0.05 and do not reject H0', ['do not reject', 'not reject', 'fail to reject', 'greater than 0.05']],
          ['conclusion in context: not enough evidence of bias', ['not enough evidence', 'no significant evidence', 'insufficient evidence', 'no evidence of bias']]
        ],
        min: 3,
        model: 'Assume H0: p = 0.5, so X ~ B(10, 0.5). For 8 or more heads, P(X >= 8) = (10C8 + 10C9 + 10C10)/1024 = 56/1024 = 0.0547. Since 0.0547 > 0.05, do not reject H0. There is not enough evidence at the 5% level that the coin is biased towards heads.',
        w: 'P(X >= 8) = 56/1024 = 0.0547 > 0.05, so do not reject H0; not enough evidence of bias towards heads.',
        h: 'Work out P(X >= 8) = P(8) + P(9) + P(10) with n = 10 and p = 0.5, then compare with 0.05.'
      }
    }
  ];
});
