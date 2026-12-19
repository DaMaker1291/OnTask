/* Edexcel IGCSE Mathematics A (4MA1) Higher course data: sequences and functions (3.1-3.2). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else {
    root.OnTaskMaths4ma1Parts = root.OnTaskMaths4ma1Parts || [];
    var list = factory();
    for (var i = 0; i < list.length; i++) root.OnTaskMaths4ma1Parts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'nth-term-linear-sequences', sec: 'sequences', sp: '3.1', diff: 'foundation', higherOnly: false, rich: false,
      title: 'Linear sequences and the nth term',
      summary: 'Continue arithmetic sequences, find the common difference and write the nth term as an expression in n.',
      teach: 'A sequence is an ordered list of numbers that follows a rule. In a linear (arithmetic) sequence the difference between consecutive terms is constant. This common difference is the coefficient of n in the nth term. To find the nth term: first find the common difference d; write dn; then compare dn with the sequence and add or subtract a constant c. Check the rule by substituting n = 1 and n = 2.',
      examples: [
        'Find the nth term of 5, 8, 11, 14, ... Step 1 the common difference is +3, so start with 3n. Step 2 at n = 1, 3n = 3, but the first term is 5, so add 2. The nth term is 3n + 2. Check n = 3: 3 × 3 + 2 = 11.',
        'A sequence has nth term 7n - 4. Work out the 10th term and decide whether 66 is in the sequence. Step 1 substitute n = 10: 7 × 10 - 4 = 66. Step 2 solve 7n - 4 = 66, so 7n = 70 and n = 10. Yes, 66 is the 10th term.',
        'Find the nth term of 12, 9, 6, 3, ... Step 1 the common difference is -3, so start with -3n. Step 2 at n = 1, -3n = -3, but the first term is 12, so add 15. The nth term is -3n + 15 (or 15 - 3n).'
      ],
      terms: [
        ['sequence', 'An ordered list of numbers or terms that follows a rule.'],
        ['common difference', 'The constant amount added to one term to get the next term in an arithmetic sequence.'],
        ['nth term', 'A formula in terms of n that gives the value of the term in position n.'],
        ['term', 'One number or item in a sequence, identified by its position n.']
      ],
      facts: [
        ['Find the nth term of 5, 8, 11, 14, ...', '3n+2;3n + 2', 'The common difference is 3, so 3n gives 3, 6, 9, 12; add 2 to reach 5, 8, 11, 14.', 'Write 3n and compare with the first term.'],
        ['Work out the 20th term of the sequence with nth term 4n - 1.', '79', '4 × 20 - 1 = 80 - 1 = 79.', 'Substitute n = 20.'],
        ['Is 47 a term of the sequence with nth term 3n + 2? Answer yes or no.', 'yes', 'Solve 3n + 2 = 47, so 3n = 45 and n = 15, a whole number.', 'Set the nth term equal to 47 and check n is a whole number.'],
        ['Find the nth term of 2, 9, 16, 23, ...', '7n-5;7n - 5', 'The common difference is 7, so start with 7n. At n = 1, 7n = 7 and the first term is 2, so subtract 5.', 'Subtract 7 from the first term.']
      ],
      calcs: [
        ['A sequence has nth term 6n - 3. Work out the 15th term.', 87, '6 × 15 - 3 = 90 - 3 = 87.', 0.001, '87', 'Substitute n = 15 into 6n - 3.'],
        ['A sequence has nth term 4n + 7. Work out the value of the term in position 13.', 59, '4 × 13 + 7 = 52 + 7 = 59.', 0.001, '59', 'Multiply 4 by 13, then add 7.']
      ],
      choice: ['What is the nth term of the sequence 9, 13, 17, 21, ...?', ['4n + 5', '4n + 9', '5n + 4', 'n + 4'], 0, 'The common difference is 4, so start with 4n. At n = 1, 4 + 5 = 9, so the nth term is 4n + 5.', 'Compare 4n with the first term.'],
      written: {
        p: 'The first four terms of a linear sequence are 4, 11, 18, 25. Find the nth term and use it to work out the 50th term. Show your method.',
        kp: [
          ['identifies the common difference 7', ['common difference', '7', '+7', 'difference is 7']],
          ['writes 7n and subtracts 3', ['7n - 3', '7n-3', 'subtract 3', 'minus 3']],
          ['states the nth term 7n - 3', ['7n - 3', '7n-3']],
          ['works out the 50th term as 347', ['347', '7 × 50 - 3', '7*50-3', '350 - 3']]
        ],
        min: 3,
        model: 'The common difference is 7, so the rule starts with 7n. At n = 1, 7n = 7 and the first term is 4, so subtract 3. The nth term is 7n - 3. The 50th term is 7 × 50 - 3 = 350 - 3 = 347.',
        w: 'The coefficient of n is the common difference; adjust by a constant so the first term is right.',
        h: 'Start with 7n and ask what you add or subtract to get 4 when n = 1.'
      }
    },
    {
      id: 'nth-term-quadratic-sequences', sec: 'sequences', sp: '3.1', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Quadratic sequences and second differences',
      summary: 'Use a constant second difference to find the nth term of a quadratic sequence in the form an² + bn + c.',
      teach: 'In a quadratic sequence the first differences are not constant, but the second differences are. If the second difference is 2a, the nth term contains an². To find the whole rule: calculate the first and second differences to get a; subtract an² from each term; the remainders form a linear sequence bn + c; add the two parts. Always check the rule with the first two or three terms.',
      examples: [
        'Find the nth term of 3, 8, 15, 24, ... Step 1 first differences are 5, 7, 9; second difference is 2, so a = 1 and the rule contains n². Step 2 subtract n² (1, 4, 9, 16) from the terms: 2, 4, 6, 8. Step 3 this is 2n, so the nth term is n² + 2n.',
        'Find the nth term of 5, 13, 25, 41, ... Step 1 differences are 8, 12, 16; second difference 4, so a = 2 and the rule contains 2n². Step 2 subtract 2n² (2, 8, 18, 32): 3, 5, 7, 9. Step 3 this is 2n + 1, so the nth term is 2n² + 2n + 1.',
        'A sequence has nth term n² - 3n + 4. Work out the first three terms. Substitute n = 1: 1 - 3 + 4 = 2. n = 2: 4 - 6 + 4 = 2. n = 3: 9 - 9 + 4 = 4. The sequence starts 2, 2, 4, ...'
      ],
      terms: [
        ['quadratic sequence', 'A sequence whose nth term contains n², so its second differences are constant.'],
        ['first difference', 'The difference between one term and the next term in a sequence.'],
        ['second difference', 'The difference between consecutive first differences; it equals 2a for a quadratic sequence.'],
        ['coefficient a', 'The number multiplying n² in the nth term; half the constant second difference.']
      ],
      facts: [
        ['What is the constant second difference of a quadratic sequence whose nth term has coefficient of n² equal to 3?', '6', 'The second difference is 2a = 2 × 3 = 6.', 'Second difference = 2a.'],
        ['Find the nth term of 1, 5, 11, 19, ...', 'n^2+n-1;n²+n-1', 'First differences are 4, 6, 8 and the second difference is 2, so a = 1. Subtracting n² gives 0, 1, 2, 3, which is n - 1.', 'Subtract n² from each term.'],
        ['Find the nth term of 2, 8, 18, 32, ...', '2n^2;2n²', 'The terms are twice the square numbers 1, 4, 9, 16, so the nth term is 2n².', 'Compare with the square numbers.'],
        ['A sequence has nth term n² + 3n - 2. Work out the first term.', '2', '1² + 3 × 1 - 2 = 1 + 3 - 2 = 2.', 'Substitute n = 1.']
      ],
      calcs: [
        ['A sequence has nth term n² + 4n - 1. Work out the 12th term.', 191, '12² + 4 × 12 - 1 = 144 + 48 - 1 = 191.', 0.001, '191', 'Substitute n = 12 and work out the square first.'],
        ['What is the constant second difference of the sequence with nth term 5n² - 2n + 7?', 10, 'For an² + bn + c the second difference is 2a = 2 × 5 = 10.', 0.001, '10', 'Use 2a.']
      ],
      choice: ['What is the nth term of the sequence 2, 9, 20, 35, ...?', ['2n² + n - 1', '2n² - n + 1', 'n² + 2n - 1', '2n² + 3n - 3'], 0, 'First differences are 7, 11, 15 and the second difference is 4, so a = 2. Subtracting 2n² leaves 0, 1, 2, 3, which is n - 1. The nth term is 2n² + n - 1.', 'Second difference 4 means a = 2; subtract 2n² and find the linear part.'],
      written: {
        p: 'The first four terms of a quadratic sequence are 7, 16, 29, 46. Find the nth term and use it to work out the 10th term.',
        kp: [
          ['finds first differences 9, 13, 17 and second difference 4', ['9, 13, 17', '4', 'second difference', 'first differences']],
          ['uses second difference 4 to get a = 2', ['2n²', '2n^2', 'a = 2', 'a=2']],
          ['subtracts 2n² to get linear part 3n + 2', ['3n + 2', '3n+2', '3n', 'linear part']],
          ['states nth term 2n² + 3n + 2', ['2n² + 3n + 2', '2n^2 + 3n + 2', '2n^2+3n+2', '2n²+3n+2']],
          ['works out the 10th term as 232', ['232', '2 × 100 + 30 + 2', '200 + 30 + 2']]
        ],
        min: 4,
        model: 'The first differences are 9, 13, 17 and the second difference is 4, so a = 2 and the rule contains 2n². Subtracting 2n² (2, 8, 18, 32) from the terms gives 5, 8, 11, 14, which is the linear sequence 3n + 2. So the nth term is 2n² + 3n + 2. The 10th term is 2 × 10² + 3 × 10 + 2 = 200 + 30 + 2 = 232.',
        w: 'The second difference gives a; subtracting an² leaves a linear sequence that gives b and c.',
        h: 'The second difference is 4, so write 2n² first and subtract it from the sequence.'
      }
    },
    {
      id: 'geometric-and-other-sequences', sec: 'sequences', sp: '3.1', diff: 'core', higherOnly: false, rich: false,
      title: 'Geometric, Fibonacci-type and special sequences',
      summary: 'Recognise geometric sequences with a common ratio, Fibonacci-type sequences and other special sequences.',
      teach: 'A geometric sequence is made by multiplying by the same number each time. This number is the common ratio r. The nth term is a × r^(n-1), where a is the first term. A Fibonacci-type sequence adds the previous two terms to get the next. Other special sequences include square numbers (n²), cube numbers (n³), triangular numbers (n(n+1)/2) and powers of 2. Look at differences and ratios to identify the rule.',
      examples: [
        'Find the common ratio and the 6th term of 3, 6, 12, 24, ... Divide consecutive terms: 6 ÷ 3 = 2, 12 ÷ 6 = 2, so r = 2. The 6th term is 3 × 2^(6-1) = 3 × 32 = 96.',
        'Find the next two terms of 3, 5, 8, 13, 21, ... Check differences: 2, 3, 5, 8, not constant. Each term is the sum of the two before it (3 + 5 = 8, 5 + 8 = 13), so the next terms are 13 + 21 = 34 and 21 + 34 = 55.',
        'The nth term of a sequence is 2^(n-1). The first four terms are 2⁰ = 1, 2¹ = 2, 2² = 4 and 2³ = 8. This is a geometric sequence with first term 1 and common ratio 2.'
      ],
      terms: [
        ['geometric sequence', 'A sequence in which each term is found by multiplying the previous term by a fixed common ratio.'],
        ['common ratio', 'The number each term is multiplied by to get the next term in a geometric sequence.'],
        ['Fibonacci-type sequence', 'A sequence where each new term is the sum of the two previous terms.'],
        ['triangular number', 'A term in the sequence 1, 3, 6, 10, 15, ..., given by n(n + 1)/2.']
      ],
      facts: [
        ['What is the common ratio of the geometric sequence 3, 6, 12, 24, ...?', '2', 'Each term is multiplied by 2: 3 × 2 = 6, 6 × 2 = 12.', 'Divide a term by the one before it.'],
        ['What is the next term of the Fibonacci-type sequence 3, 5, 8, 13, ...?', '21', 'Each term is the sum of the previous two: 8 + 13 = 21.', 'Add the last two terms.'],
        ['What is the 5th term of the geometric sequence 2, 6, 18, ...?', '162', 'The common ratio is 3, so the terms are 2, 6, 18, 54, 162.', 'Multiply by 3 each time.'],
        ['Which type of sequence is 1, 4, 9, 16, 25, ...? Answer square, cube or triangular.', 'square', 'These are the square numbers 1², 2², 3², 4², 5².', 'Compare with n².']
      ],
      calcs: [
        ['Work out the 8th term of the geometric sequence 3, 6, 12, ...', 384, 'The nth term is 3 × 2^(n-1), so the 8th term is 3 × 2^7 = 3 × 128 = 384.', 0.001, '384', 'Use a × r^(n-1) with a = 3 and r = 2.'],
        ['Work out the 6th term of the geometric sequence 2, 10, 50, ...', 6250, 'The common ratio is 5, so the 6th term is 2 × 5^5 = 2 × 3125 = 6250.', 0.001, '6250', 'Use a × r^(n-1) with a = 2 and r = 5.']
      ],
      choice: ['What is the nth term of the geometric sequence 4, 12, 36, 108, ...?', ['4 × 3^(n-1)', '4 × 3^n', '3 × 4^(n-1)', '4 × 3^(n+1)'], 0, 'The first term is 4 and the common ratio is 3, so the nth term is a × r^(n-1) = 4 × 3^(n-1). Check n = 3: 4 × 3² = 36.', 'Use a × r^(n-1); check n = 2 gives 12.'],
      written: {
        p: 'Explain the difference between an arithmetic sequence and a geometric sequence. Give one example of each and state the common difference or common ratio.',
        kp: [
          ['arithmetic adds a constant difference', ['add', 'common difference', 'difference', 'plus']],
          ['geometric multiplies by a constant ratio', ['multiply', 'common ratio', 'ratio', 'times']],
          ['correct example of an arithmetic sequence with its difference', ['example', 'arithmetic', 'difference', 'e.g.']],
          ['correct example of a geometric sequence with its ratio', ['example', 'geometric', 'ratio', 'e.g.']]
        ],
        min: 3,
        model: 'An arithmetic sequence adds the same common difference each time, for example 5, 8, 11, 14 has common difference 3. A geometric sequence multiplies by the same common ratio each time, for example 3, 6, 12, 24 has common ratio 2.',
        w: 'Arithmetic uses addition with a common difference; geometric uses multiplication with a common ratio.',
        h: 'Mention add versus multiply, and give one sequence of each type.'
      }
    },
    {
      id: 'arithmetic-series-sum', sec: 'sequences', sp: '3.1', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Sum of an arithmetic series',
      summary: 'Use the nth term and the sum formulae for an arithmetic series to solve structured problems.',
      teach: 'An arithmetic series is the sum of an arithmetic sequence. For first term a, common difference d and n terms: the nth term is a + (n - 1)d, and the sum is Sₙ = n/2 [2a + (n - 1)d]. If the last term l is known, use Sₙ = n/2 (a + l). Always identify a, d and n before substituting, and check whether the series has a negative difference.',
      examples: [
        'Find the sum of the first 20 terms of 3 + 7 + 11 + ... Here a = 3, d = 4 and n = 20. S₂₀ = 20/2 [2 × 3 + 19 × 4] = 10(6 + 76) = 10 × 82 = 820.',
        'Find the sum of the first 15 terms of 5 + 8 + 11 + ... Here a = 5, d = 3 and n = 15. S₁₅ = 15/2 [2 × 5 + 14 × 3] = 7.5(10 + 42) = 7.5 × 52 = 390.',
        'Work out 4 + 7 + 10 + ... + 61. The nth term is 3n + 1; solve 3n + 1 = 61 to get n = 20. S₂₀ = 20/2 (4 + 61) = 10 × 65 = 650.'
      ],
      terms: [
        ['arithmetic series', 'The sum of the terms of an arithmetic sequence.'],
        ['first term a', 'The value of the first term in an arithmetic series.'],
        ['common difference d', 'The fixed amount added to each term in an arithmetic sequence.'],
        ['formula Sₙ', 'The sum of n terms, Sₙ = n/2[2a + (n - 1)d] or n/2(a + l).']
      ],
      facts: [
        ['For an arithmetic series with first term a and common difference d, what is the formula for the sum of the first n terms?', 'n/2(2a+(n-1)d);n/2[2a+(n-1)d];n/2(2a+(n-1)d)', 'Sₙ = n/2[2a + (n - 1)d].', 'It is n/2 times the sum of the first and last terms.'],
        ['Work out the sum of the first 10 terms of 2 + 5 + 8 + ...', '155', 'a = 2, d = 3, n = 10: S₁₀ = 10/2[4 + 9 × 3] = 5 × 31 = 155.', 'Substitute a = 2, d = 3, n = 10.'],
        ['What is the 20th term of the arithmetic sequence 7, 10, 13, ...?', '64', 'a = 7, d = 3: 20th term = 7 + 19 × 3 = 64.', 'Use a + (n - 1)d.'],
        ['How many terms are in the arithmetic series 5 + 9 + 13 + ... + 45?', '11', 'Solve 5 + 4(n - 1) = 45, so 4(n - 1) = 40 and n = 11.', 'Use the nth term formula with last term 45.']
      ],
      calcs: [
        ['Find the sum of the first 12 terms of the arithmetic series 4 + 9 + 14 + ...', 378, 'a = 4, d = 5, n = 12: S₁₂ = 12/2[8 + 11 × 5] = 6 × 63 = 378.', 0.001, '378', 'Use Sₙ = n/2[2a + (n - 1)d].'],
        ['Find the sum of the first 20 even numbers 2 + 4 + 6 + ... + 40.', 420, 'a = 2, l = 40, n = 20: S₂₀ = 20/2(2 + 40) = 10 × 42 = 420.', 0.001, '420', 'Use n/2(a + l) with n = 20.']
      ],
      choice: ['What is the sum of the first 8 terms of the arithmetic series 3 + 7 + 11 + ...?', ['136', '140', '128', '144'], 0, 'a = 3, d = 4, n = 8: S₈ = 8/2[6 + 7 × 4] = 4 × 34 = 136.', 'Substitute a = 3, d = 4, n = 8.'],
      written: {
        p: 'Find the sum of the first 25 terms of the arithmetic series 6 + 10 + 14 + 18 + ... Show your working.',
        kp: [
          ['identifies a = 6, d = 4 and n = 25', ['a = 6', 'd = 4', 'n = 25', '25 terms']],
          ['substitutes into Sₙ = n/2[2a + (n - 1)d]', ['25/2', '2a + (n - 1)d', '2 × 6 + 24 × 4', '2*6+24*4']],
          ['simplifies the bracket to 108', ['108', '12 + 96', '12+96']],
          ['works out the sum 1350', ['1350', '1,350']]
        ],
        min: 3,
        model: 'Here a = 6, d = 4 and n = 25. S₂₅ = 25/2[2 × 6 + (25 - 1) × 4] = 25/2[12 + 96] = 25/2 × 108 = 25 × 54 = 1350.',
        w: 'Identify a and d, substitute into Sₙ = n/2[2a + (n - 1)d], and simplify carefully.',
        h: 'Write down a, d and n first, then use the sum formula.'
      }
    },
    {
      id: 'sequence-problem-solving', sec: 'sequences', sp: '3.1', diff: 'stretch', higherOnly: false, rich: false,
      title: 'Sequence problem solving',
      summary: 'Solve multi-step problems by finding term numbers, missing terms and rules from two given terms.',
      teach: 'Sequence problems often need more than finding the next term. To find which position a value has, set the nth term equal to the value and solve for n; n must be a positive whole number. If two terms of an arithmetic sequence are given, subtract to find the difference in positions and divide to get d, then substitute back to find a. Always answer the question that was asked, for example the position rather than the term.',
      examples: [
        'The nth term of a sequence is 5n - 2. Which term has value 88? Solve 5n - 2 = 88, so 5n = 90 and n = 18. It is the 18th term.',
        'The 5th term of an arithmetic sequence is 17 and the 10th term is 37. Between them are 5 steps, so 5d = 20 and d = 4. The 5th term is a + 4d = 17, so a = 17 - 16 = 1. The nth term is 1 + 4(n - 1) = 4n - 3.',
        'A pattern uses 3 sticks for one shape and adds 2 sticks for each extra shape. The rule is 2n + 1. A shape using 51 sticks has 2n + 1 = 51, so 2n = 50 and n = 25. It is the 25th shape.'
      ],
      terms: [
        ['position', 'The whole-number place n of a term in a sequence, starting at n = 1.'],
        ['arithmetic sequence', 'A sequence with a constant common difference between consecutive terms.'],
        ['linear rule', 'A rule of the form dn + c, where d is the common difference.'],
        ['simultaneous condition', 'Using two facts about terms together to find the first term and common difference.']
      ],
      facts: [
        ['The nth term of a sequence is 5n - 2. Which term has value 88? Give the position n.', '18', 'Solve 5n - 2 = 88: 5n = 90, so n = 18.', 'Set 5n - 2 equal to 88.'],
        ['The 3rd term of an arithmetic sequence is 11 and the 7th term is 27. What is the common difference?', '4', 'From term 3 to term 7 is 4 steps, and 27 - 11 = 16, so 4d = 16 and d = 4.', 'There are four steps between the 3rd and 7th terms.'],
        ['A sequence has nth term 6n + 1. Which term has value 73?', '12', 'Solve 6n + 1 = 73: 6n = 72, so n = 12.', 'Subtract 1, then divide by 6.'],
        ['The first term of an arithmetic sequence is 9 and the common difference is 5. What is the 12th term?', '64', '9 + 11 × 5 = 9 + 55 = 64.', 'Use a + (n - 1)d.']
      ],
      calcs: [
        ['The nth term of a sequence is 7n - 5. Work out the term with value 86.', 13, 'Solve 7n - 5 = 86, so 7n = 91 and n = 13.', 0.001, '13', 'Set 7n - 5 equal to 86.'],
        ['The 2nd term of an arithmetic sequence is 13 and the 9th term is 41. Work out the first term.', 9, 'There are 7 steps from term 2 to term 9, so 7d = 28 and d = 4. The 2nd term is a + d = 13, so a = 9.', 0.001, '9', 'Find d from the gap, then subtract d from the 2nd term.']
      ],
      choice: ['A sequence has nth term 4n + 3. Which statement is true?', ['81 is the 20th term', '81 is the 19th term', '81 is not in the sequence', '81 is the 21st term'], 0, 'Solve 4n + 3 = 81, so 4n = 78 and n = 19.5, not a whole number. Therefore 81 is not in the sequence.', 'Set 4n + 3 = 81 and check whether n is a whole number.'],
      written: {
        p: 'The 4th term of an arithmetic sequence is 19 and the 10th term is 43. Find the first term and the nth term.',
        kp: [
          ['finds the common difference 4', ['4', 'd = 4', 'common difference']],
          ['uses six steps between the 4th and 10th terms', ['6', 'six steps', '43 - 19', '43-19', '24']],
          ['finds the first term 7', ['7', 'a = 7', 'first term']],
          ['states the nth term 4n + 3', ['4n + 3', '4n+3']]
        ],
        min: 3,
        model: 'From the 4th term to the 10th term is 6 steps, so 6d = 43 - 19 = 24 and d = 4. The 4th term is a + 3d = 19, so a + 12 = 19 and a = 7. The nth term is a + (n - 1)d = 7 + 4(n - 1) = 4n + 3.',
        w: 'The difference in positions gives the number of steps; divide the difference in values by the number of steps.',
        h: 'From term 4 to term 10 is 6 steps, and 43 - 19 = 24.'
      }
    },
    {
      id: 'function-notation-domain-range', sec: 'sequences', sp: '3.2', diff: 'core', higherOnly: true, rich: true,
      title: 'Function notation, domain and range',
      summary: 'Use f(x) notation, evaluate functions and identify the domain and range of a function.',
      teach: 'A function is a rule that takes an input and gives exactly one output. We write f(x) = 3x + 2, meaning the output when the input is x. To evaluate f(5), substitute 5 for x. The domain is the set of allowed inputs; the range is the set of outputs that actually occur. For example, f(x) = sqrt(x) has domain x ≥ 0 because a real square root of a negative number does not exist, and its range is f(x) ≥ 0. If the domain is restricted, apply the rule only to those inputs and find the smallest and largest outputs.',
      examples: [
        'For f(x) = 3x - 4, work out f(5). Substitute x = 5: f(5) = 3 × 5 - 4 = 15 - 4 = 11.',
        'For g(x) = x² + 2x, work out g(-3). Substitute x = -3: g(-3) = (-3)² + 2(-3) = 9 - 6 = 3. Be careful: (-3)² is positive.',
        'State the domain of f(x) = 1/(x - 2). The denominator cannot be zero, so x - 2 ≠ 0 and x ≠ 2. The domain is all real numbers except 2.',
        'For f(x) = 2x + 1 with domain 1 ≤ x ≤ 4, find the range. f is increasing, so the minimum output is f(1) = 3 and the maximum is f(4) = 9. The range is 3 ≤ f(x) ≤ 9.'
      ],
      analogy: 'Think of a function as a machine: you put in one input number, the machine follows its rule, and it produces exactly one output. The domain is the list of inputs the machine is allowed to accept, and the range is the list of outputs it actually produces.',
      formal: 'To evaluate a function, substitute the input for every x and simplify using the order of operations. To find the domain, look for forbidden operations: no division by zero and no square root of a negative number. For a restricted domain, evaluate the function at the endpoints and any turning point.',
      faded: {
        prompt: 'Complete the evaluation of g(-2) for g(x) = x² + 3x.',
        steps: ['Substitute x = -2: g(-2) = (-2)² + 3(-2).', 'Work out the square: (-2)² = 4.', 'Work out 3(-2) = -6.', 'So g(-2) = 4 - 6 = ...'],
        answer: '-2', accept: ['-2', '-2'],
        hint: '4 - 6 gives a negative number.', why: 'Substitute carefully and keep the minus sign on the 6.'
      },
      misconception: 'maths-function-inverse',
      reteach: 'Function notation f(x) just names the output; substitute the input in brackets for every x. For domain, remove values that make a denominator zero or a square root negative. For range, substitute the endpoints of the domain.',
      teachBack: ['f(x) means the output of the rule f for input x.', 'Substitute the input for every x and simplify.', 'The domain is allowed inputs; the range is the outputs produced.', 'Watch for division by zero and negative square roots.'],
      terms: [
        ['function', 'A rule that maps each allowed input to exactly one output.'],
        ['domain', 'The set of all allowed input values of a function.'],
        ['range', 'The set of output values produced by a function from its domain.'],
        ['image', 'The output value f(x) produced from an input x.']
      ],
      facts: [
        ['If f(x) = 3x - 4, work out f(5).', '11', 'f(5) = 3 × 5 - 4 = 11.', 'Substitute x = 5.'],
        ['If g(x) = x² + 2x, work out g(3).', '15', 'g(3) = 3² + 2 × 3 = 9 + 6 = 15.', 'Square 3 first, then add 2 × 3.'],
        ['What value is not in the domain of f(x) = 1/(x - 2)?', '2', 'Division by zero is impossible, so x - 2 ≠ 0 and x ≠ 2.', 'Set the denominator equal to zero.'],
        ['If f(x) = 2x + 1 for 1 ≤ x ≤ 4, what is the maximum value in the range?', '9', 'The function increases, so the maximum is f(4) = 2 × 4 + 1 = 9.', 'Substitute the largest allowed input.']
      ],
      calcs: [
        ['For f(x) = 3x - 4, work out f(-2).', -10, 'f(-2) = 3 × (-2) - 4 = -6 - 4 = -10.', 0.001, '-10', 'Multiply 3 by -2, then subtract 4.'],
        ['For g(x) = x² - 5x, work out g(-3).', 24, 'g(-3) = (-3)² - 5(-3) = 9 + 15 = 24.', 0.001, '24', '(-3)² = 9 and -5 × -3 = +15.']
      ],
      choice: ['Which is the domain of f(x) = 1/(x - 3)?', ['All real numbers except x = 3', 'All real numbers except x = -3', 'x ≥ 3', 'x > 3'], 0, 'The denominator x - 3 must not be zero, so x ≠ 3. Every other real number is allowed.', 'Exclude values that make the denominator zero.'],
      written: {
        p: 'For f(x) = 2x + 1 with domain 1 ≤ x ≤ 4, state the range and explain how you found it.',
        kp: [
          ['substitutes x = 1 and x = 4', ['f(1)', 'f(4)', 'x = 1', 'x = 4', '2 × 1 + 1', '2 × 4 + 1', '2*1+1', '2*4+1']],
          ['finds outputs 3 and 9', ['3', '9']],
          ['states range 3 ≤ f(x) ≤ 9', ['3 ≤ f(x) ≤ 9', '3 <= f(x) <= 9', 'between 3 and 9', 'range is 3', '3 to 9']],
          ['explains the function is increasing so endpoints give min and max', ['increasing', 'largest', 'smallest', 'endpoints', 'gradient is positive']]
        ],
        min: 3,
        model: 'Substitute the domain endpoints: f(1) = 2 × 1 + 1 = 3 and f(4) = 2 × 4 + 1 = 9. Because f is increasing, the smallest output is 3 and the largest is 9, so the range is 3 ≤ f(x) ≤ 9.',
        w: 'A linear function with positive gradient is increasing, so evaluate both endpoints of the domain.',
        h: 'Work out f(1) and f(4); the range lies between those two outputs.'
      }
    },
    {
      id: 'composite-functions', sec: 'sequences', sp: '3.2', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Composite functions',
      summary: 'Form and evaluate composite functions fg(x) and gf(x), and explain why the order matters.',
      teach: 'A composite function applies one function and then another. The notation fg(x) means f(g(x)): work out g first, then apply f to the result. The function closest to x acts first. In general fg(x) is not the same as gf(x), because the order of the two rules changes the output. When forming an algebraic expression, replace every x in the outer function with the whole expression for the inner function and simplify. To evaluate a number, work from the inside out.',
      examples: [
        'Let f(x) = x + 3 and g(x) = 2x - 1. Find fg(x). fg(x) = f(g(x)) = f(2x - 1) = (2x - 1) + 3 = 2x + 2.',
        'Using the same functions, find gf(x). gf(x) = g(f(x)) = g(x + 3) = 2(x + 3) - 1 = 2x + 6 - 1 = 2x + 5. Notice fg(x) = 2x + 2 and gf(x) = 2x + 5 are different.',
        'Let f(x) = x² and g(x) = x + 4. Work out fg(3). Inside first: g(3) = 7. Then f(7) = 7² = 49, so fg(3) = 49.',
        'Let f(x) = 3x - 2 and g(x) = x + 5. Solve fg(x) = 10. fg(x) = f(x + 5) = 3(x + 5) - 2 = 3x + 13. Set 3x + 13 = 10, so 3x = -3 and x = -1.'
      ],
      analogy: 'A composite function is like two machines joined in a line. The number enters the first machine, then its output goes straight into the second machine. Reversing the order of the machines usually changes the final product.',
      formal: 'For fg(x), substitute g(x) into f: replace each x in f(x) with the full expression g(x), then expand and simplify. For a numerical value, evaluate the inner function first. For equations, form the simplified expression first, then solve. Always state which function acts first.',
      faded: {
        prompt: 'Complete the expression for fg(x) when f(x) = x + 3 and g(x) = 2x - 1.',
        steps: ['Write fg(x) = f(g(x)).', 'Substitute g(x) = 2x - 1 into f: f(2x - 1) = (2x - 1) + 3.', 'Simplify: 2x - 1 + 3 = ...'],
        answer: '2x+2', accept: ['2x+2', '2x + 2', '2x +2'],
        hint: 'Combine -1 and +3.', why: 'Replace x in the outer function with the whole inner expression.'
      },
      misconception: 'maths-function-inverse',
      reteach: 'fg(x) means apply g first, then f: replace every x in f by the whole expression g(x). Check with a number if you are unsure which function goes first.',
      teachBack: ['fg(x) means f(g(x)), so g acts first.', 'Substitute the whole inner expression for x in the outer function.', 'fg(x) and gf(x) are usually different.', 'For a number, work from the inside out.'],
      terms: [
        ['composite function', 'A function formed by applying one function to the output of another.'],
        ['fg(x)', 'The composite function f(g(x)), where g is applied first and then f.'],
        ['inner function', 'The function applied first in a composite function, written closest to x.'],
        ['outer function', 'The function applied second in a composite function.']
      ],
      facts: [
        ['If f(x) = x + 3 and g(x) = 2x - 1, what is fg(x)?', '2x+2;2x + 2', 'fg(x) = f(2x - 1) = (2x - 1) + 3 = 2x + 2.', 'Substitute g(x) into f.'],
        ['If f(x) = x² and g(x) = x + 1, what is fg(x)?', '(x+1)^2;(x+1)²', 'fg(x) = f(x + 1) = (x + 1)².', 'Replace x in x² by x + 1.'],
        ['If f(x) = x² and g(x) = x + 1, what is gf(x)?', 'x^2+1;x²+1', 'gf(x) = g(x²) = x² + 1.', 'Substitute x² into g(x) = x + 1.'],
        ['If f(x) = x² and g(x) = x + 1, work out fg(3).', '16', 'g(3) = 4, then f(4) = 16.', 'Work out g(3) first.']
      ],
      calcs: [
        ['If f(x) = 2x + 5 and g(x) = x - 1, work out fg(4).', 11, 'g(4) = 3, then f(3) = 2 × 3 + 5 = 11.', 0.001, '11', 'Apply g first: g(4) = 3.'],
        ['If f(x) = 2x + 5 and g(x) = x - 1, work out gf(4).', 12, 'f(4) = 13, then g(13) = 12.', 0.001, '12', 'Apply f first: f(4) = 13.']
      ],
      choice: ['If f(x) = x + 2 and g(x) = 3x, which expression is gf(x)?', ['3x + 6', '3x + 2', 'x + 6', '9x'], 0, 'gf(x) = g(f(x)) = g(x + 2) = 3(x + 2) = 3x + 6.', 'Replace x in g by the whole expression f(x) = x + 2.'],
      written: {
        p: 'Let f(x) = x + 3 and g(x) = 2x - 1. Find fg(x) and gf(x), and explain whether they are the same.',
        kp: [
          ['substitutes g into f to get 2x + 2', ['2x + 2', '2x+2', '(2x - 1) + 3', '(2x-1)+3']],
          ['substitutes f into g to get 2x + 5', ['2x + 5', '2x+5', '2(x + 3) - 1', '2(x+3)-1']],
          ['states that fg(x) and gf(x) are different', ['not the same', 'different', 'not equal', 'fg(x) ≠ gf(x)', 'fg(x) != gf(x)']],
          ['explains order matters because inner function acts first', ['order', 'first', 'inner', 'g first', 'f first']]
        ],
        min: 3,
        model: 'fg(x) = f(g(x)) = f(2x - 1) = (2x - 1) + 3 = 2x + 2. gf(x) = g(f(x)) = g(x + 3) = 2(x + 3) - 1 = 2x + 5. They are different because the order matters: in fg(x), g acts first; in gf(x), f acts first.',
        w: 'The inner function is applied first; substitute its whole expression into the outer function.',
        h: 'Write fg(x) = f(g(x)) and replace x in f with 2x - 1.'
      }
    },
    {
      id: 'inverse-functions', sec: 'sequences', sp: '3.2', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Inverse functions',
      summary: 'Find inverse functions algebraically and understand the notation f⁻¹ and the link with domain and range.',
      teach: 'The inverse function f⁻¹ reverses the rule of f. It is not the reciprocal 1/f(x). To find f⁻¹(x): write y = f(x), swap x and y to make x the subject of the new equation, then replace y by f⁻¹(x). Every step must be reversed in the opposite order. The domain of f⁻¹ is the range of f, and the range of f⁻¹ is the domain of f. A function has an inverse only if each output comes from exactly one input; for example x² needs a restricted domain such as x ≥ 0 before its inverse sqrt(x) is a function.',
      examples: [
        'Find the inverse of f(x) = 3x + 2. Write y = 3x + 2, swap x and y: x = 3y + 2. Solve for y: 3y = x - 2, so y = (x - 2)/3. Therefore f⁻¹(x) = (x - 2)/3.',
        'Find the inverse of f(x) = (x + 5)/2. Let y = (x + 5)/2. Swap: x = (y + 5)/2, so 2x = y + 5 and y = 2x - 5. Thus f⁻¹(x) = 2x - 5.',
        'The function f(x) = x² has domain x ≥ 0. Its inverse is f⁻¹(x) = sqrt(x). The domain of f is x ≥ 0 and its range is f(x) ≥ 0, so the domain and range of f⁻¹ are both x ≥ 0.',
        'Check that f(x) = 4x - 1 and g(x) = (x + 1)/4 are inverses. f(g(x)) = 4((x + 1)/4) - 1 = (x + 1) - 1 = x, and g(f(x)) = ((4x - 1) + 1)/4 = x. Since both compositions give x, they are inverses.'
      ],
      analogy: 'An inverse function is like a sequence of reversing instructions. If f says “multiply by 3, then add 2”, the inverse must undo the +2 first and then undo the ×3. The order reverses, just like taking off shoes and socks.',
      formal: 'Write y = f(x), swap x and y, make y the subject, then replace y with f⁻¹(x). To check, show f(f⁻¹(x)) = x and f⁻¹(f(x)) = x. Remember f⁻¹(x) is not 1/f(x). Domain and range swap between a function and its inverse.',
      faded: {
        prompt: 'Complete the inverse of f(x) = 4x - 1.',
        steps: ['Write y = 4x - 1 and swap x and y: x = 4y - 1.', 'Add 1 to both sides: x + 1 = 4y.', 'Divide both sides by 4: y = ...'],
        answer: '(x+1)/4', accept: ['(x+1)/4', '(x + 1)/4', 'x/4+1/4', '1/4x+1/4'],
        hint: 'Divide the whole of x + 1 by 4, not just x.', why: 'Undo the operations in reverse order: add 1, then divide by 4.'
      },
      misconception: 'maths-function-inverse',
      reteach: 'To find f⁻¹(x), swap x and y in y = f(x) and rearrange to make y the subject. f⁻¹ is the inverse rule, not 1/f(x). Check by composing f and f⁻¹ to get x.',
      teachBack: ['f⁻¹ reverses the function f and is not 1/f(x).', 'Swap x and y, then rearrange for y.', 'The domain and range swap between f and f⁻¹.', 'Check by showing f(f⁻¹(x)) = x.'],
      terms: [
        ['inverse function', 'The function f⁻¹ that reverses f, so f(f⁻¹(x)) = x and f⁻¹(f(x)) = x.'],
        ['f⁻¹(x)', 'The notation for the inverse function of f; it is not the reciprocal 1/f(x).'],
        ['one-to-one', 'A function where each output comes from exactly one input, so an inverse function exists.'],
        ['restricted domain', 'A limited set of allowed inputs used to make a function one-to-one, such as x ≥ 0 for x².']
      ],
      facts: [
        ['What is the inverse of f(x) = 4x - 1?', '(x+1)/4;(x + 1)/4', 'Swap x and y: x = 4y - 1, so y = (x + 1)/4.', 'Swap x and y, then make y the subject.'],
        ['If f(x) = 2x + 3, work out f⁻¹(11).', '4', 'Solve 2x + 3 = 11: 2x = 8 and x = 4, so f⁻¹(11) = 4.', 'Set the function equal to 11 and solve for x.'],
        ['What is the inverse of f(x) = x/3 + 2?', '3x-6;3(x-2)', 'Let y = x/3 + 2. Swap: x = y/3 + 2, then x - 2 = y/3 and y = 3(x - 2) = 3x - 6.', 'Subtract 2, then multiply by 3.'],
        ['Is f⁻¹(x) the same as 1/f(x)? Answer yes or no.', 'no', 'f⁻¹ is the inverse function; 1/f(x) is the reciprocal and is generally different.', 'Inverse means undo, not reciprocal.']
      ],
      calcs: [
        ['f(x) = 5x - 7. Work out f⁻¹(18).', 5, 'Solve 5x - 7 = 18, so 5x = 25 and x = 5.', 0.001, '5', 'Set 5x - 7 = 18 and solve.'],
        ['g(x) = (x - 3)/4. Work out g⁻¹(2).', 11, 'Solve (x - 3)/4 = 2, so x - 3 = 8 and x = 11.', 0.001, '11', 'Multiply by 4, then add 3.']
      ],
      choice: ['For f(x) = x² with domain x ≥ 0, what is f⁻¹(x)?', ['sqrt(x)', 'x²', '1/x²', 'x/2'], 0, 'Squaring and square rooting undo each other on non-negative values, so f⁻¹(x) = sqrt(x).', 'Inverse of squaring is square rooting; domain x ≥ 0 keeps it one-to-one.'],
      written: {
        p: 'Find the inverse function of f(x) = 3x - 5 and show that f(f⁻¹(x)) = x.',
        kp: [
          ['starts with y = 3x - 5 and swaps x and y', ['y = 3x - 5', 'swap', 'x = 3y - 5', 'x=3y-5']],
          ['rearranges to f⁻¹(x) = (x + 5)/3', ['(x + 5)/3', '(x+5)/3', 'x/3', 'f⁻¹(x) = (x+5)/3', 'f^-1(x) = (x+5)/3']],
          ['substitutes f⁻¹ into f', ['3((x + 5)/3) - 5', '3(x+5)/3 - 5', '3 × (x + 5)/3 - 5', '3((x+5)/3)-5']],
          ['simplifies to x', ['x', '= x', 'x + 5 - 5 = x']]
        ],
        min: 3,
        model: 'Write y = 3x - 5. Swap x and y: x = 3y - 5. Add 5: x + 5 = 3y. Divide by 3: y = (x + 5)/3, so f⁻¹(x) = (x + 5)/3. Check: f(f⁻¹(x)) = 3((x + 5)/3) - 5 = (x + 5) - 5 = x.',
        w: 'Swap x and y, rearrange for y, then check by composing the two functions.',
        h: 'Start with y = 3x - 5 and swap the letters x and y.'
      }
    },
    {
      id: 'functions-problem-solving', sec: 'sequences', sp: '3.2', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Functions problem solving',
      summary: 'Solve equations and contextual problems involving function notation, composite functions and inverse values.',
      teach: 'Function problems often ask you to work backwards or combine functions with equations. If f(x) = k, substitute the rule for f(x) and solve for x. For fg(x) = k, form the composite expression first or work from the inside out. For f⁻¹(k), solve f(x) = k. When a function models a context, state what the input and output represent and check that the answer makes sense in the context.',
      examples: [
        'If f(x) = 5x - 2, solve f(x) = 23. Substitute: 5x - 2 = 23, so 5x = 25 and x = 5.',
        'If f(x) = x + 4 and g(x) = 3x, solve fg(x) = 21. fg(x) = f(3x) = 3x + 4. So 3x + 4 = 21, 3x = 17, x = 17/3.',
        'A function gives the cost C(n) = 12n + 25 pounds for n tickets plus a booking fee. Find C(7). C(7) = 12 × 7 + 25 = 84 + 25 = 109 pounds.'
      ],
      terms: [
        ['function', 'A rule mapping each allowed input to exactly one output.'],
        ['composite function', 'A function formed by applying one function to the output of another.'],
        ['inverse function', 'The function that reverses another function.'],
        ['solve f(x) = k', 'Set the expression for f(x) equal to k and find the input x.']
      ],
      facts: [
        ['If f(x) = 2x + 1, solve f(x) = 13.', '6', '2x + 1 = 13, so 2x = 12 and x = 6.', 'Set 2x + 1 equal to 13.'],
        ['If f(x) = x² - 4, find the positive solution of f(x) = 0.', '2', 'x² - 4 = 0 gives x² = 4, so x = 2 or -2; the positive solution is 2.', 'Factorise x² - 4 or take square roots.'],
        ['If h(x) = 3x - 2, work out h(h(2)).', '10', 'h(2) = 4, then h(4) = 12 - 2 = 10.', 'Work out the inner function first.'],
        ['If f(x) = 4x - 1, what is f⁻¹(15)?', '4', 'Solve 4x - 1 = 15, so 4x = 16 and x = 4.', 'Set the function equal to 15.']
      ],
      calcs: [
        ['For f(x) = 4x - 5, solve f(x) = 27.', 8, '4x - 5 = 27, so 4x = 32 and x = 8.', 0.001, '8', 'Add 5, then divide by 4.'],
        ['For g(x) = x² + 2x, work out g(5).', 35, '5² + 2 × 5 = 25 + 10 = 35.', 0.001, '35', 'Square 5, then add 2 × 5.']
      ],
      choice: ['If f(x) = 3x - 2 and f(a) = 16, what is a?', ['6', '14/3', '18', '5'], 0, 'Solve 3a - 2 = 16: 3a = 18, so a = 6.', 'Substitute a for x and solve 3a - 2 = 16.'],
      written: {
        p: 'If f(x) = 2x + 3 and g(x) = x - 1, solve fg(x) = 13.',
        kp: [
          ['forms fg(x) = 2(x - 1) + 3', ['2(x - 1) + 3', '2(x-1)+3', '2x - 2 + 3', '2x+1', '2x + 1']],
          ['simplifies fg(x) to 2x + 1', ['2x + 1', '2x+1']],
          ['sets up and solves 2x + 1 = 13', ['2x + 1 = 13', '2x+1=13', '2x = 12', '2x=12']],
          ['states x = 6', ['x = 6', 'x=6', '6']]
        ],
        min: 3,
        model: 'fg(x) = f(g(x)) = f(x - 1) = 2(x - 1) + 3 = 2x + 1. Set 2x + 1 = 13, so 2x = 12 and x = 6.',
        w: 'Form the composite expression first, then solve the resulting linear equation.',
        h: 'Replace x in f(x) by the whole expression g(x) = x - 1.'
      }
    }
  ];
});
