/* OCR FSMQ 6993 course data: Algebra part A (AL1-AL5 plus functions and proof). */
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
      id: 'algebra-notation', sec: 'algebra', sp: 'AL1', diff: 'foundation',
      title: 'Algebraic vocabulary and notation',
      summary: 'Use the correct words for terms, coefficients, expressions, equations and identities, and evaluate f(x).',
      teach: 'Algebra uses letters to stand for numbers. A term is a product of numbers and letters, such as 5x^2. The coefficient is the number in front of a letter, including its sign: in 7x^2 - 4x + 9 the coefficient of x is -4. An expression has no equals sign (3x + 2). An equation is true only for particular values (3x + 2 = 11), while an identity is true for every value and uses the symbol ≡ (2(x + 1) ≡ 2x + 2). The notation f(x) means the value of the rule f at input x.',
      examples: [
        'In 7x^2 - 4x + 9: Step 1 read the number in front of each power of x. Step 2 the coefficient of x^2 is 7, the coefficient of x is -4 and the constant term is 9. Keep the minus sign with the term.',
        'Classify 4x + 5 = 17 and 4(x + 5) = 4x + 20. Step 1 simplify each side. Step 2 the first is true only for x = 3, so it is an equation. Step 3 the second is true for every x, so write 4(x + 5) ≡ 4x + 20 as an identity.'
      ],
      terms: [
        ['coefficient', 'The number multiplying a letter in a term, including its sign.'],
        ['constant term', 'A term with no letter, such as +9 in 7x^2 - 4x + 9.'],
        ['identity', 'An equation that is true for every value of the variable, written with ≡.'],
        ['expression', 'A combination of numbers, letters and operations with no equals sign.']
      ],
      facts: [
        ['What is the coefficient of x in 9x^2 - 6x + 1?', '-6', 'The term -6x has coefficient -6. Include the minus sign.', 'Look at the number in front of x.'],
        ['Which word describes 5x + 2: expression, equation or identity?', 'expression;an expression', 'It has no equals sign, so it is an expression.', 'An equation needs an equals sign.'],
        ['Which word describes a statement that is true for every value of x: coefficient, identity or expression?', 'identity;an identity', 'An identity is true for every value of x and can be written with the symbol ≡.', 'The word means always equal.'],
        ['If f(x) = 2x + 3, what is f(4)?', '11', 'f(4) = 2 × 4 + 3 = 11.', 'Substitute x = 4 into the rule.']
      ],
      calcs: [
        ['For the expression 4x^2 + 3x - 7, calculate its value when x = 2.', 15, '4(2)^2 + 3(2) - 7 = 16 + 6 - 7 = 15.', 0.001, '15', 'Substitute x = 2 and work out the power first.'],
        ['If g(x) = x^2 - 5x, calculate g(6).', 6, 'g(6) = 6^2 - 5(6) = 36 - 30 = 6.', 0.001, '6', 'Square first, then subtract 5 × 6.']
      ],
      choice: ['Which statement is an identity?', ['3x + 1 = 7', '2(x + 3) ≡ 2x + 6', 'x^2 = 9', '5x = 10'], 1, '2(x + 3) expands to 2x + 6 for every x, so it is an identity. The others are true only for particular values.'],
      written: {
        p: 'Explain the difference between an equation and an identity. Give one example of each.',
        kp: [
          ['equation is true only for some values', ['equation', 'some values', 'particular values', 'solve', 'only when']],
          ['identity is true for all values', ['identity', 'every value', 'all values', 'always true']],
          ['correct example of each', ['e.g.', 'example', '3x + 1 = 7', '2(x + 3)']]
        ],
        min: 2,
        model: 'An equation is true only for particular values: x + 2 = 5 is true only when x = 3. An identity is true for every value: 2(x + 3) ≡ 2x + 6.',
        w: 'An equation is solved for particular values; an identity is always true.',
        h: 'Use the words "some values" and "all values", then give one example of each.'
      }
    }
    ,
    {
      id: 'index-laws-multiply-divide', sec: 'algebra', sp: 'AL1', diff: 'foundation',
      title: 'Index laws: multiply, divide and powers of powers',
      summary: 'Apply the product, quotient and power laws to simplify terms and numbers with indices.',
      teach: 'An index tells you how many times a base is multiplied by itself: x^4 = x × x × x × x. When you multiply powers of the same base, add the indices: a^m × a^n = a^(m+n). When you divide, subtract: a^m ÷ a^n = a^(m-n). A power of a power multiplies the indices: (a^m)^n = a^(mn). A number in front of the term multiplies normally, so 3x^4 × 2x^5 = 6x^9.',
      examples: [
        'Simplify 3x^4 × 2x^5. Step 1 multiply the coefficients: 3 × 2 = 6. Step 2 add the indices of x: 4 + 5 = 9. The answer is 6x^9.',
        'Simplify 20x^7 ÷ 4x^3. Step 1 divide the coefficients: 20 ÷ 4 = 5. Step 2 subtract the indices: 7 - 3 = 4. The answer is 5x^4.',
        'Simplify (2x^3)^4. Step 1 raise each factor to the power 4: 2^4 = 16 and (x^3)^4 = x^12. The answer is 16x^12.'
      ],
      terms: [
        ['index', 'The power of a base, such as the 5 in x^5, showing how many factors are multiplied.'],
        ['product law', 'a^m × a^n = a^(m+n): add the indices when multiplying powers of the same base.'],
        ['quotient law', 'a^m ÷ a^n = a^(m-n): subtract the indices when dividing powers of the same base.'],
        ['power of a power', '(a^m)^n = a^(mn): multiply the indices when a power is raised to another power.']
      ],
      facts: [
        ['Simplify x^5 × x^3.', 'x^8', 'Add the indices: 5 + 3 = 8, so x^5 × x^3 = x^8.', 'Same base, add the indices.'],
        ['Simplify x^9 ÷ x^4.', 'x^5', 'Subtract the indices: 9 - 4 = 5, so x^9 ÷ x^4 = x^5.', 'Same base, subtract the indices.'],
        ['Simplify (x^2)^3.', 'x^6', 'Multiply the indices: 2 × 3 = 6, so (x^2)^3 = x^6.', 'A power of a power multiplies the indices.'],
        ['Simplify 4x^3 × 3x^2.', '12x^5', 'Multiply coefficients 4 × 3 = 12 and add indices 3 + 2 = 5, giving 12x^5.', 'Do the numbers and the powers separately.']
      ],
      calcs: [
        ['Calculate the value of 3^4 × 3^2 ÷ 3^3.', 27, 'Add and subtract indices: 3^(4 + 2 - 3) = 3^3 = 27.', 0.001, '27', 'Use the index laws first, then evaluate 3^3.'],
        ['Calculate the value of 5^6 ÷ 5^4.', 25, 'Subtract the indices: 5^(6 - 4) = 5^2 = 25.', 0.001, '25', 'Dividing powers of 5 subtracts the indices.']
      ],
      choice: ['Simplify 6x^5 ÷ 2x^2.', ['3x^3', '3x^7', '4x^3', '12x^3'], 0, 'Divide 6 by 2 to get 3 and subtract indices 5 - 2 = 3, giving 3x^3.'],
      written: {
        p: 'Explain the product law, quotient law and power law for indices. Give a short example of each.',
        kp: [
          ['product law adds indices', ['add the indices', 'multiply powers', 'a^m x a^n', 'a^m × a^n', 'product law']],
          ['quotient law subtracts indices', ['subtract the indices', 'divide powers', 'a^m / a^n', 'a^m ÷ a^n', 'quotient law']],
          ['power law multiplies indices', ['multiply the indices', 'power of a power', '(a^m)^n', '(x^2)^3']],
          ['a correct example for each law', ['x^5 x x^3', 'x^5 × x^3', 'x^9', 'x^6']]
        ],
        min: 3,
        model: 'The product law adds indices: x^5 × x^3 = x^8. The quotient law subtracts indices: x^9 ÷ x^4 = x^5. The power law multiplies indices: (x^2)^3 = x^6.',
        w: 'Multiplying powers of the same base adds indices; dividing subtracts; a power of a power multiplies.',
        h: 'Write each law as a formula and test it with a small power of x.'
      }
    },
    {
      id: 'index-laws-powers-negative-zero', sec: 'algebra', sp: 'AL1', diff: 'core',
      title: 'Zero, negative and fractional indices',
      summary: 'Use a^0 = 1, negative indices as reciprocals and fractional indices as roots.',
      teach: 'For any non-zero number a, a^0 = 1. A negative index means a reciprocal: a^(-n) = 1/a^n, so 2^(-3) = 1/8 and (2/3)^(-2) = (3/2)^2 = 9/4. A fractional index means a root: a^(1/2) = sqrt(a) and a^(1/3) = cube root of a. More generally a^(m/n) means the nth root of a raised to the power m, so 27^(2/3) = (cube root of 27)^2 = 3^2 = 9.',
      examples: [
        'Evaluate 5^(-2) + 4^0. Step 1 write 5^(-2) = 1/5^2 = 1/25. Step 2 use 4^0 = 1. Step 3 add: 1/25 + 1 = 26/25 = 1.04.',
        'Evaluate 16^(3/4). Step 1 find the fourth root of 16: 2. Step 2 cube it: 2^3 = 8. So 16^(3/4) = 8.',
        'Simplify (2/3)^(-2). Step 1 flip the fraction because of the negative index: (3/2)^2. Step 2 square top and bottom: 9/4.'
      ],
      terms: [
        ['zero index', 'For any non-zero a, a^0 = 1.'],
        ['negative index', 'a^(-n) = 1/a^n: a negative power means the reciprocal raised to n.'],
        ['fractional index', 'a^(m/n) is the nth root of a raised to the power m.'],
        ['reciprocal', 'The multiplicative inverse of a number; the reciprocal of a/b is b/a.']
      ],
      facts: [
        ['What is the value of 7^0?', '1', 'Any non-zero number to the power 0 equals 1.', 'Use the zero index rule.'],
        ['Write 2^(-3) as a fraction.', '1/8', '2^(-3) = 1/2^3 = 1/8.', 'A negative index gives a reciprocal.'],
        ['What is the value of 9^(1/2)?', '3', 'A power of 1/2 means the positive square root, so 9^(1/2) = 3.', 'The power 1/2 is a square root.'],
        ['What is the value of 27^(2/3)?', '9', 'The cube root of 27 is 3, and 3^2 = 9.', 'Take the cube root first, then square.']
      ],
      calcs: [
        ['Evaluate 5^(-2) + 4^0. Give your answer as a decimal.', 1.04, '5^(-2) = 1/25 = 0.04 and 4^0 = 1, so the total is 1.04.', 0.0001, '1.04', 'Work out each power separately before adding.'],
        ['Evaluate 8^(2/3).', 4, 'The cube root of 8 is 2, then 2^2 = 4.', 0.001, '4', 'Take the cube root first.']
      ],
      choice: ['Which value is equal to (2/3)^(-2)?', ['4/9', '9/4', '-4/9', '-9/4'], 1, 'A negative index flips the fraction: (3/2)^2 = 9/4.'],
      written: {
        p: 'Explain what a zero index, a negative index and a fractional index mean. Include one example of each.',
        kp: [
          ['a^0 equals 1', ['a^0 = 1', 'to the power 0', 'power zero', 'equals 1', '7^0']],
          ['negative index means reciprocal', ['reciprocal', '1/a^n', '1 divided by', 'flip', '2^-3', '5^-2']],
          ['fractional index means a root', ['root', 'sqrt', 'square root', 'cube root', '1/2', '1/3', '27^(2/3)']],
          ['correct examples', ['1/8', '1.04', '9/4', '9', '8', 'example']]
        ],
        min: 3,
        model: 'A zero index gives 1: 7^0 = 1. A negative index means a reciprocal: 2^(-3) = 1/2^3 = 1/8. A fractional index means a root: 9^(1/2) = 3 and 27^(2/3) = 9.',
        w: 'Zero gives 1, a negative index flips to a reciprocal, and a fractional index takes a root.',
        h: 'Use a^0, a^(-n) and a^(1/2) in your answer.'
      }
    },
    {
      id: 'expanding-brackets', sec: 'algebra', sp: 'AL3', diff: 'foundation',
      title: 'Expanding single and double brackets',
      summary: 'Multiply out brackets, including two binomials, and collect like terms accurately.',
      teach: 'Expanding means multiplying every term inside a bracket by the term outside. For a single bracket, multiply the outside term by each term inside: 3x(2x - 5) = 6x^2 - 15x. For two brackets, multiply every term in the first bracket by every term in the second. A useful order is First, Outer, Inner, Last (FOIL). Then collect like terms: (x + 4)(x - 3) = x^2 - 3x + 4x - 12 = x^2 + x - 12. Watch signs: minus times minus gives plus.',
      examples: [
        'Expand (x + 5)(x + 2). Step 1 multiply First: x × x = x^2. Step 2 Outer and Inner: 2x + 5x = 7x. Step 3 Last: 5 × 2 = 10. The result is x^2 + 7x + 10.',
        'Expand (x - 4)^2. Step 1 write it as (x - 4)(x - 4). Step 2 multiply out: x^2 - 4x - 4x + 16. Step 3 collect like terms: x^2 - 8x + 16.',
        'Expand 2x(3x - 5) + 4(x - 1). Step 1 expand each bracket: 6x^2 - 10x + 4x - 4. Step 2 collect like terms: 6x^2 - 6x - 4.'
      ],
      terms: [
        ['expand', 'Multiply out brackets to write an expression as a sum of terms.'],
        ['binomial', 'An expression with two terms, such as x + 5 or 2x - 1.'],
        ['like terms', 'Terms with exactly the same letters and powers, which can be added or subtracted.'],
        ['distributive law', 'a(b + c) = ab + ac: multiply the outside term by each term inside.']
      ],
      facts: [
        ['Expand 4x(x - 3).', '4x^2-12x', 'Multiply 4x by x and by -3: 4x^2 - 12x.', 'Multiply the outside term by both terms inside.'],
        ['Expand (x + 5)(x + 2).', 'x^2+7x+10', 'x^2 + 2x + 5x + 10 = x^2 + 7x + 10.', 'Use FOIL and collect like terms.'],
        ['Expand (x - 4)^2.', 'x^2-8x+16', '(x - 4)(x - 4) = x^2 - 4x - 4x + 16 = x^2 - 8x + 16.', 'Multiply both brackets fully.'],
        ['Expand (x + 3)(x - 3).', 'x^2-9', 'x^2 - 3x + 3x - 9 = x^2 - 9.', 'The middle terms cancel.']
      ],
      calcs: [
        ['Evaluate (x + 4)(x - 2) when x = 3.', 7, '(3 + 4)(3 - 2) = 7 × 1 = 7.', 0.001, '7', 'Substitute x = 3 into each bracket first.'],
        ['Evaluate (2x + 1)(x + 5) when x = 2.', 35, '(2 × 2 + 1)(2 + 5) = 5 × 7 = 35.', 0.001, '35', 'Work out each bracket, then multiply.']
      ],
      choice: ['Expand (2x - 3)(x + 4).', ['2x^2 + 5x - 12', '2x^2 - 5x - 12', '2x^2 + 11x - 12', '2x^2 + 5x + 12'], 0, '2x × x = 2x^2, 2x × 4 = 8x, -3 × x = -3x, -3 × 4 = -12. Collect to get 2x^2 + 5x - 12.'],
      written: {
        p: 'Explain how to expand (x + 3)(x - 5). Show every term and the final simplified answer.',
        kp: [
          ['multiply every term in first bracket by every term in second', ['foil', 'every term', 'each term', 'x × x', 'x^2', '2 terms']],
          ['four products shown', ['x^2', '-5x', '+3x', '-15']],
          ['collect like terms to final answer', ['x^2 - 2x - 15', '-2x', 'collect']]
        ],
        min: 2,
        model: 'Multiply every term in the first bracket by every term in the second: x^2 - 5x + 3x - 15. Then collect like terms: x^2 - 2x - 15.',
        w: 'There are four products and the middle terms -5x and +3x combine to -2x.',
        h: 'Use FOIL: First, Outer, Inner, Last.'
      }
    },
    {
      id: 'factorising-common-difference-squares', sec: 'algebra', sp: 'AL4', diff: 'foundation',
      title: 'Factorising: common factors and difference of two squares',
      summary: 'Take out the highest common factor and factorise expressions of the form a^2 - b^2.',
      teach: 'Factorising writes an expression as a product. First look for a highest common factor (HCF) in every term: 6x^2 + 9x = 3x(2x + 3). Check by expanding back. A difference of two squares has the form a^2 - b^2 and factorises as (a - b)(a + b). For example x^2 - 25 = (x - 5)(x + 5) and 4x^2 - 9y^2 = (2x - 3y)(2x + 3y). Always take out any common factor first.',
      examples: [
        'Factorise 8x^3 - 12x^2. Step 1 find the HCF of 8 and 12: 4. Step 2 find the highest common power of x: x^2. Step 3 write 4x^2(2x - 3) and check by expanding.',
        'Factorise x^2 - 49. Step 1 write each term as a square: (x)^2 - (7)^2. Step 2 use a^2 - b^2 = (a - b)(a + b). The answer is (x - 7)(x + 7).',
        'Factorise 2x^2 - 18 fully. Step 1 take out the common factor 2: 2(x^2 - 9). Step 2 factorise the difference of squares: 2(x - 3)(x + 3).'
      ],
      terms: [
        ['factorise', 'Write an expression as a product of factors, the reverse of expanding.'],
        ['highest common factor', 'The largest factor that divides every term exactly; take it outside the bracket.'],
        ['difference of two squares', 'a^2 - b^2 = (a - b)(a + b).'],
        ['fully factorised', 'All common factors have been removed and no factor can be broken down further.']
      ],
      facts: [
        ['Factorise 5x^2 + 10x.', '5x(x+2)', 'The HCF is 5x, so 5x(x + 2).', 'Take 5x outside the bracket.'],
        ['Factorise x^2 - 16.', '(x-4)(x+4);(x+4)(x-4)', 'x^2 - 16 = (x - 4)(x + 4).', 'Write 16 as 4^2.'],
        ['Factorise 9x^2 - 1.', '(3x-1)(3x+1);(3x+1)(3x-1)', '9x^2 - 1 = (3x)^2 - 1^2 = (3x - 1)(3x + 1).', 'Both 9x^2 and 1 are squares.'],
        ['Factorise 8x^3 - 12x^2.', '4x^2(2x-3)', 'The HCF is 4x^2, leaving 2x - 3 inside the bracket.', 'Take out the largest common number and power of x.']
      ],
      calcs: [
        ['The positive solution of x^2 - 49 = 0 is x = k. Find k.', 7, 'x^2 - 49 = (x - 7)(x + 7), so x = 7 or x = -7. The positive value is 7.', 0.001, '7', 'Factorise the difference of two squares.'],
        ['x^2 - 81 factorises as (x - k)(x + k). Find the positive value of k.', 9, '81 = 9^2, so x^2 - 81 = (x - 9)(x + 9) and k = 9.', 0.001, '9', 'What number squared gives 81?']
      ],
      choice: ['Factorise 3x^2 - 12x fully.', ['3x(x - 4)', '3x(x - 12)', '3(x^2 - 4x)', 'x(3x - 12)'], 0, 'The HCF of 3x^2 and 12x is 3x, giving 3x(x - 4).'],
      written: {
        p: 'Explain how to factorise 2x^2 - 72 fully. Show each step.',
        kp: [
          ['take out common factor 2', ['2(', 'common factor', 'hcf', 'divide by 2']],
          ['recognise difference of squares', ['difference of two squares', 'a^2 - b^2', 'x^2 - 36', '36 = 6^2']],
          ['final answer 2(x-6)(x+6)', ['2(x-6)(x+6)', '2(x - 6)(x + 6)', '2(x+6)(x-6)']]
        ],
        min: 2,
        model: 'First take out the common factor 2: 2(x^2 - 36). Then use the difference of two squares on x^2 - 36 = (x - 6)(x + 6). The fully factorised answer is 2(x - 6)(x + 6).',
        w: 'Take out 2 first, then factorise x^2 - 36 as a difference of two squares.',
        h: 'Look for a common factor before using a^2 - b^2.'
      }
    },
    {
      id: 'factorising-monic-quadratics', sec: 'algebra', sp: 'AL4', diff: 'foundation',
      title: 'Factorising monic quadratics: x^2 + bx + c',
      summary: 'Factorise quadratic expressions with coefficient 1 on x^2 using a factor pair of c.',
      teach: 'A monic quadratic has the form x^2 + bx + c, with 1 in front of x^2. To factorise it as (x + p)(x + q), find two numbers p and q such that p + q = b and p × q = c. If c is positive, p and q have the same sign; if c is negative, they have opposite signs. Check your answer by expanding the brackets. To solve (x + p)(x + q) = 0, use the zero product property: at least one bracket must be zero.',
      examples: [
        'Factorise x^2 + 7x + 12. Step 1 list factor pairs of 12: 1×12, 2×6, 3×4. Step 2 find the pair adding to 7: 3 and 4. Step 3 write (x + 3)(x + 4). Check: x^2 + 4x + 3x + 12 = x^2 + 7x + 12.',
        'Factorise x^2 - 5x + 6. Step 1 the factors of +6 must both be negative because the sum is -5. Step 2 choose -2 and -3: sum -5, product +6. Step 3 write (x - 2)(x - 3).',
        'Solve x^2 + 2x - 15 = 0. Step 1 factorise: (x + 5)(x - 3) = 0 because 5 + (-3) = 2 and 5 × (-3) = -15. Step 2 set each bracket to zero: x + 5 = 0 or x - 3 = 0. Step 3 the solutions are x = -5 or x = 3.'
      ],
      terms: [
        ['monic quadratic', 'A quadratic expression in which the coefficient of x^2 is 1.'],
        ['factor pair', 'Two numbers that multiply to give a chosen product, such as 3 and 4 for 12.'],
        ['root', 'A value of x that makes an expression or equation equal to zero.'],
        ['zero product property', 'If AB = 0 then A = 0 or B = 0, which lets you solve a factorised equation.']
      ],
      facts: [
        ['Factorise x^2 + 8x + 15.', '(x+3)(x+5)', '3 + 5 = 8 and 3 × 5 = 15, so the factors are (x + 3)(x + 5).', 'Find a factor pair of 15 adding to 8.'],
        ['Factorise x^2 - 7x + 10.', '(x-2)(x-5)', '(-2) + (-5) = -7 and (-2) × (-5) = 10, giving (x - 2)(x - 5).', 'Both numbers must be negative.'],
        ['Factorise x^2 - 3x - 10.', '(x-5)(x+2);(x+2)(x-5)', '(-5) + 2 = -3 and (-5) × 2 = -10, so the factors are (x - 5)(x + 2).', 'The signs are opposite because the constant is negative.'],
        ['Which pair of numbers has product -10 and sum 3?', '5 and -2;5,-2;-2 and 5;-2,5', '5 × (-2) = -10 and 5 + (-2) = 3, so the pair is 5 and -2.', 'Look for signs that give a positive sum and negative product.']
      ],
      calcs: [
        ['Solve x^2 - 5x - 14 = 0. Give the positive root.', 7, 'x^2 - 5x - 14 = (x - 7)(x + 2), so x = 7 or x = -2. The positive root is 7.', 0.001, '7', 'Factorise: find two numbers with sum -5 and product -14.'],
        ['The roots of x^2 - 9x + 20 = 0 are r and s. Calculate r + s.', 9, 'x^2 - 9x + 20 = (x - 4)(x - 5), so the roots are 4 and 5 and their sum is 9.', 0.001, '9', 'Factorise first, then add the two roots.']
      ],
      choice: ['Factorise x^2 + 2x - 24.', ['(x + 6)(x - 4)', '(x - 6)(x + 4)', '(x + 12)(x - 2)', '(x - 12)(x + 2)'], 0, '6 + (-4) = 2 and 6 × (-4) = -24, so the factors are (x + 6)(x - 4).'],
      written: {
        p: 'Explain how to factorise x^2 - 7x + 12 and solve x^2 - 7x + 12 = 0.',
        kp: [
          ['find two numbers with product 12 and sum -7', ['product 12', 'sum -7', 'factor pair', '-3 and -4', '(-3) + (-4)']],
          ['write the factorised form', ['(x - 3)(x - 4)', '(x - 4)(x - 3)']],
          ['set each bracket to zero and give both roots', ['x = 3', 'x = 4', '3 or 4', '3 and 4']]
        ],
        min: 2,
        model: 'Find two numbers with product 12 and sum -7: they are -3 and -4. So x^2 - 7x + 12 = (x - 3)(x - 4). Setting each bracket to zero gives x = 3 or x = 4.',
        w: 'The numbers must be -3 and -4, giving (x - 3)(x - 4) and roots 3 and 4.',
        h: 'List factor pairs of 12 and check which pair adds to -7.'
      }
    },
    {
      id: 'factorising-harder-quadratics', sec: 'algebra', sp: 'AL4', diff: 'core',
      title: 'Factorising non-monic quadratics: ax^2 + bx + c',
      summary: 'Factorise quadratics with a coefficient of x^2 greater than 1 using the ac method and grouping.',
      teach: 'For ax^2 + bx + c with a ≠ 1, use the ac method. Find two numbers that multiply to ac and add to b. Split the middle term bx using those numbers, then factorise in pairs. For example, for 2x^2 + 7x + 3, ac = 6 and the numbers 6 and 1 add to 7. Write 2x^2 + 6x + x + 3, then factor by grouping: 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3). Always expand mentally to check the middle term and signs.',
      examples: [
        'Factorise 6x^2 - x - 2. Step 1 ac = 6 × (-2) = -12. Step 2 numbers multiplying to -12 and adding to -1 are -4 and 3. Step 3 split: 6x^2 - 4x + 3x - 2 = 2x(3x - 2) + 1(3x - 2) = (3x - 2)(2x + 1).',
        'Factorise 3x^2 - 11x + 6. Step 1 ac = 18. Step 2 numbers with product 18 and sum -11 are -2 and -9. Step 3 3x^2 - 9x - 2x + 6 = 3x(x - 3) - 2(x - 3) = (3x - 2)(x - 3).',
        'Solve 5x^2 + 13x - 6 = 0. Step 1 ac = -30, and numbers adding to 13 are 15 and -2. Step 2 5x^2 + 15x - 2x - 6 = 5x(x + 3) - 2(x + 3) = (5x - 2)(x + 3). Step 3 the roots are x = 2/5 or x = -3.'
      ],
      terms: [
        ['non-monic quadratic', 'A quadratic ax^2 + bx + c where a is not 1.'],
        ['ac method', 'Find two numbers multiplying to ac and adding to b, then split the middle term.'],
        ['factor by grouping', 'Factorise pairs of terms to reveal a common bracket, then take out that bracket.'],
        ['coefficient', 'The number multiplying a power of x; in ax^2 + bx + c it is a for x^2 and b for x.']
      ],
      facts: [
        ['Factorise 3x^2 + 7x + 2.', '(3x+1)(x+2)', 'ac = 6; the numbers 6 and 1 add to 7. Grouping gives (3x + 1)(x + 2).', 'Split 7x as 6x + x.'],
        ['Factorise 2x^2 - 5x - 3.', '(2x+1)(x-3)', 'ac = -6; the numbers -6 and 1 add to -5. Grouping gives (2x + 1)(x - 3).', 'Split -5x as -6x + x.'],
        ['Factorise 5x^2 + 13x - 6.', '(5x-2)(x+3)', 'ac = -30; the numbers 15 and -2 add to 13. Grouping gives (5x - 2)(x + 3).', 'Find the pair with product -30 and sum 13.'],
        ['Factorise 4x^2 - 4x - 3.', '(2x-3)(2x+1)', 'ac = -12; the numbers -6 and 2 add to -4. Grouping gives (2x - 3)(2x + 1).', 'Split -4x as -6x + 2x.']
      ],
      calcs: [
        ['Solve 2x^2 - 7x + 3 = 0. Give the larger root.', 3, '2x^2 - 7x + 3 = (2x - 1)(x - 3), so x = 0.5 or x = 3. The larger root is 3.', 0.001, '3', 'Factorise first; the roots are 1/2 and 3.'],
        ['Solve 2x^2 - 9x + 4 = 0. Give the positive root greater than 1.', 4, '(2x - 1)(x - 4) = 0, so x = 0.5 or x = 4. The root greater than 1 is 4.', 0.001, '4', 'ac = 8; find a pair with product 8 and sum -9.']
      ],
      choice: ['Factorise 6x^2 + 11x - 10.', ['(2x + 5)(3x - 2)', '(2x - 5)(3x + 2)', '(6x - 5)(x + 2)', '(3x + 5)(2x - 2)'], 0, '(2x + 5)(3x - 2) expands to 6x^2 - 4x + 15x - 10 = 6x^2 + 11x - 10.'],
      written: {
        p: 'Explain how to factorise 2x^2 + 7x + 3 using the ac method. Show the grouping steps and the final answer.',
        kp: [
          ['ac = 6 and find numbers 6 and 1 adding to 7', ['ac = 6', '6 and 1', 'add to 7', 'product 6']],
          ['split middle term and group', ['2x^2 + 6x + x + 3', '2x(x + 3) + 1(x + 3)', 'split 7x', 'grouping']],
          ['final factorised answer', ['(2x + 1)(x + 3)', '(x + 3)(2x + 1)']]
        ],
        min: 2,
        model: 'Here ac = 2 × 3 = 6. The numbers 6 and 1 multiply to 6 and add to 7, so split 7x as 6x + x: 2x^2 + 6x + x + 3. Group to get 2x(x + 3) + 1(x + 3), which gives (2x + 1)(x + 3).',
        w: 'Find the factor pair of ac, split the middle term, then take out the common bracket.',
        h: 'Start with ac = 6 and look for a pair adding to 7.'
      }
    },
    {
      id: 'quadratic-formula', sec: 'algebra', sp: 'AL6', diff: 'core',
      title: 'Solving quadratics with the quadratic formula',
      summary: 'Use x = (-b ± sqrt(b^2 - 4ac))/(2a) when a quadratic does not factorise easily.',
      teach: 'Every quadratic equation in the form ax^2 + bx + c = 0 can be solved with the quadratic formula: x = (-b ± sqrt(b^2 - 4ac)) / (2a). First rearrange the equation so one side is zero and identify a, b and c carefully, including signs. The ± sign gives two roots. If b is negative, then -b is positive. Substitute one step at a time and keep exact surds unless a decimal is requested.',
      examples: [
        'Solve x^2 - 4x - 3 = 0. Step 1 a = 1, b = -4, c = -3. Step 2 b^2 - 4ac = 16 + 12 = 28. Step 3 x = (4 ± sqrt(28))/2 = (4 ± 2sqrt(7))/2 = 2 ± sqrt(7), so x ≈ 4.646 or -0.646.',
        'Solve 2x^2 + 5x - 3 = 0. Step 1 a = 2, b = 5, c = -3. Step 2 discriminant = 25 - 4(2)(-3) = 25 + 24 = 49. Step 3 x = (-5 ± 7)/4, giving x = 1/2 or x = -3.',
        'Solve x^2 - 6x + 2 = 0. Step 1 a = 1, b = -6, c = 2. Step 2 discriminant = 36 - 8 = 28. Step 3 x = (6 ± sqrt(28))/2 = 3 ± sqrt(7), so x ≈ 5.646 or 0.354.'
      ],
      terms: [
        ['quadratic formula', 'The rule x = (-b ± sqrt(b^2 - 4ac))/(2a) for solving ax^2 + bx + c = 0.'],
        ['standard form', 'The arrangement ax^2 + bx + c = 0 with zero on one side.'],
        ['discriminant', 'The expression b^2 - 4ac under the square root in the quadratic formula.'],
        ['irrational root', 'A root that cannot be written as a simple fraction, often involving a surd such as sqrt(7).']
      ],
      facts: [
        ['In the quadratic formula, what expression is under the square root?', 'b^2-4ac', 'The discriminant b^2 - 4ac sits under the square root.', 'It uses a, b and c.'],
        ['For 2x^2 - 3x - 7 = 0, what is the value of c?', '-7', 'The constant term is -7.', 'It is the term without an x.'],
        ['What is the discriminant of x^2 - 6x + 2 = 0?', '28', 'b^2 - 4ac = (-6)^2 - 4(1)(2) = 36 - 8 = 28.', 'Square -6 and subtract 8.'],
        ['How many real roots does a quadratic have if its discriminant is -5?', '0;none;no real roots', 'A negative discriminant means the square root is not real, so there are no real roots.', 'A negative number has no real square root.']
      ],
      calcs: [
        ['Solve x^2 - 6x + 5 = 0. Give the larger root.', 5, 'x^2 - 6x + 5 = (x - 1)(x - 5), so the roots are 1 and 5. The larger root is 5.', 0.001, '5', 'Factorising is quicker here, or use the formula.'],
        ['Solve 2x^2 + x - 6 = 0. Give the positive root.', 1.5, '2x^2 + x - 6 = (2x - 3)(x + 2), so x = 1.5 or x = -2. The positive root is 1.5.', 0.001, '1.5', 'Factorise or substitute a = 2, b = 1, c = -6.']
      ],
      choice: ['What are the exact roots of x^2 - 2x - 4 = 0?', ['1 ± sqrt(5)', '2 ± sqrt(5)', '1 ± sqrt(3)', '-1 ± sqrt(5)'], 0, 'a = 1, b = -2, c = -4 gives discriminant 4 + 16 = 20. So x = (2 ± sqrt(20))/2 = 1 ± sqrt(5).'],
      written: {
        p: 'Use the quadratic formula to solve x^2 - 4x - 1 = 0. Give the exact solutions.',
        kp: [
          ['identify a = 1, b = -4, c = -1', ['a = 1', 'b = -4', 'c = -1']],
          ['calculate discriminant 20', ['b^2 - 4ac', '16 + 4', '20']],
          ['substitute into formula and simplify', ['(4 ± sqrt(20))/2', '2 ± sqrt(5)', 'sqrt(20)', '2sqrt(5)']],
          ['state both exact roots', ['2 ± sqrt(5)', '2 + sqrt(5)', '2 - sqrt(5)']]
        ],
        min: 3,
        model: 'Here a = 1, b = -4 and c = -1. The discriminant is b^2 - 4ac = 16 - 4(1)(-1) = 20. So x = (4 ± sqrt(20))/2 = (4 ± 2sqrt(5))/2 = 2 ± sqrt(5).',
        w: 'Substitute into the formula, simplify sqrt(20) = 2sqrt(5) and divide by 2.',
        h: 'Write down a, b and c first, then find b^2 - 4ac.'
      }
    },
    {
      id: 'discriminant', sec: 'algebra', sp: 'AL6', diff: 'core',
      title: 'The discriminant and the number of real roots',
      summary: 'Use D = b^2 - 4ac to decide whether a quadratic has two, one or no real roots.',
      teach: 'For the quadratic equation ax^2 + bx + c = 0, the discriminant is D = b^2 - 4ac. It tells you how many real roots there are without solving the equation. If D > 0 there are two distinct real roots. If D = 0 there is one repeated real root and the curve touches the x-axis. If D < 0 there are no real roots and the curve never meets the x-axis. If D is a perfect square, the roots are rational. The discriminant is also useful for finding unknown coefficients.',
      examples: [
        'Find the number of real roots of x^2 - 5x + 6 = 0. Step 1 a = 1, b = -5, c = 6. Step 2 D = (-5)^2 - 4(1)(6) = 25 - 24 = 1. Step 3 D > 0 gives two distinct real roots; in fact they are 2 and 3.',
        'Show that x^2 + 4x + 5 = 0 has no real roots. Step 1 a = 1, b = 4, c = 5. Step 2 D = 16 - 20 = -4. Step 3 D < 0, so there are no real roots.',
        'Find k so that x^2 + 6x + k = 0 has a repeated root. Step 1 D = 36 - 4k. Step 2 a repeated root needs D = 0, so 36 - 4k = 0. Step 3 4k = 36 and k = 9.'
      ],
      terms: [
        ['discriminant', 'The value b^2 - 4ac, which shows how many real roots a quadratic equation has.'],
        ['distinct roots', 'Two different values of x that solve an equation.'],
        ['repeated root', 'A single root that occurs twice; this happens when the discriminant is zero.'],
        ['real roots', 'Solutions that are real numbers, not imaginary or undefined.']
      ],
      facts: [
        ['Find the discriminant of x^2 + 4x + 1 = 0.', '12', 'D = 4^2 - 4(1)(1) = 16 - 4 = 12.', 'Use b^2 - 4ac with b = 4, c = 1.'],
        ['If the discriminant is 0, how many distinct real roots are there?', '1;one;one repeated root', 'D = 0 gives one repeated real root.', 'The two roots coincide.'],
        ['If the discriminant is negative, how many real roots are there?', '0;none;no real roots', 'A negative discriminant gives no real roots.', 'You cannot take a real square root of a negative number.'],
        ['Find k so that x^2 + 6x + k = 0 has a repeated root.', '9', 'D = 36 - 4k = 0, so k = 9.', 'Set the discriminant equal to zero.']
      ],
      calcs: [
        ['Find the discriminant of 2x^2 - 3x - 4 = 0.', 41, 'D = (-3)^2 - 4(2)(-4) = 9 + 32 = 41.', 0.001, '41', 'b = -3 and c = -4, so subtract a negative.'],
        ['The equation x^2 + kx + 9 = 0 has a repeated root. Find the positive value of k.', 6, 'D = k^2 - 4(1)(9) = k^2 - 36. Set this to zero: k^2 = 36, so k = 6 or -6. The positive value is 6.', 0.001, '6', 'Set k^2 - 36 = 0 and take the positive root.']
      ],
      choice: ['A quadratic equation has discriminant 16. What can you conclude?', ['It has two distinct real roots', 'It has one repeated root', 'It has no real roots', 'It has exactly one real root'], 0, 'The discriminant is positive, so there are two distinct real roots.'],
      written: {
        p: 'The equation x^2 + 10x + k = 0 has a repeated root. Find k and explain your reasoning.',
        kp: [
          ['write discriminant b^2 - 4ac', ['b^2 - 4ac', '100 - 4k', '10^2 - 4k']],
          ['set discriminant equal to zero for a repeated root', ['d = 0', 'discriminant = 0', 'equal to zero', 'repeated root']],
          ['solve 100 - 4k = 0 to get k = 25', ['k = 25', '25']]
        ],
        min: 2,
        model: 'Here D = b^2 - 4ac = 10^2 - 4(1)(k) = 100 - 4k. A repeated root needs D = 0, so 100 - 4k = 0, giving k = 25.',
        w: 'Set the discriminant b^2 - 4ac equal to zero and solve for k.',
        h: 'Write D = 100 - 4k, then set it equal to 0.'
      }
    },
    {
      id: 'completing-square-form', sec: 'algebra', sp: 'AL5', diff: 'core',
      title: 'Completing the square: writing ax^2 + bx + c in vertex form',
      summary: 'Rewrite a quadratic as a(x + p)^2 + q and use it to read off the minimum value.',
      teach: 'Completing the square rewrites a quadratic in the form a(x + p)^2 + q. For a monic quadratic x^2 + bx + c, take half of b, write (x + b/2)^2, then subtract (b/2)^2 and add c. So x^2 + bx + c = (x + b/2)^2 + c - (b/2)^2. If a is not 1, first factor a out of the x terms: ax^2 + bx + c = a[(x + b/(2a))^2 - (b/(2a))^2] + c. The completed-square form shows the vertex (-p, q) and the minimum or maximum value q.',
      examples: [
        'Write x^2 + 6x + 1 in the form (x + p)^2 + q. Step 1 half of 6 is 3, so start (x + 3)^2 = x^2 + 6x + 9. Step 2 to get +1, subtract 8: (x + 3)^2 - 8. So p = 3 and q = -8.',
        'Write x^2 - 8x + 5 in completed-square form. Step 1 half of -8 is -4, and (x - 4)^2 = x^2 - 8x + 16. Step 2 subtract 11 to get +5: (x - 4)^2 - 11.',
        'Write 2x^2 + 12x + 7 in the form a(x + p)^2 + q. Step 1 factor out 2 from the x terms: 2(x^2 + 6x) + 7. Step 2 complete the square inside: x^2 + 6x = (x + 3)^2 - 9. Step 3 substitute: 2[(x + 3)^2 - 9] + 7 = 2(x + 3)^2 - 11.'
      ],
      terms: [
        ['completing the square', 'Rewriting a quadratic as a(x + p)^2 + q, called vertex form.'],
        ['vertex form', 'The completed-square form a(x + p)^2 + q, which shows the turning point and minimum or maximum value.'],
        ['minimum value', 'The lowest value of a quadratic expression; it is q when a > 0 in a(x + p)^2 + q.'],
        ['perfect square', 'An expression of the form (x + p)^2, which expands to x^2 + 2px + p^2.']
      ],
      facts: [
        ['Write x^2 + 10x in completed-square form.', '(x+5)^2-25', 'Half of 10 is 5, so (x + 5)^2 - 25.', 'Subtract the square of half the coefficient.'],
        ['Write x^2 - 4x in completed-square form.', '(x-2)^2-4', 'Half of -4 is -2, so (x - 2)^2 - 4.', 'Use (x - 2)^2 and subtract 4.'],
        ['In x^2 + 8x + 3 = (x + p)^2 + q, what is p?', '4', 'Half of 8 is 4, so p = 4.', 'p is half the coefficient of x.'],
        ['What is the minimum value of (x - 3)^2 + 2?', '2', 'The square is always at least 0, so the minimum is 0 + 2 = 2.', 'The square term is smallest when it equals zero.']
      ],
      calcs: [
        ['For x^2 + 12x + 20 = (x + 6)^2 + b, find b.', -16, '(x + 6)^2 = x^2 + 12x + 36, so b = 20 - 36 = -16.', 0.001, '-16', 'Expand (x + 6)^2 and compare constants.'],
        ['Find the minimum value of x^2 - 6x + 11.', 2, 'x^2 - 6x + 11 = (x - 3)^2 - 9 + 11 = (x - 3)^2 + 2. The minimum is 2.', 0.001, '2', 'Complete the square first.']
      ],
      choice: ['Which is x^2 - 2x + 5 written in completed-square form?', ['(x - 1)^2 + 4', '(x - 1)^2 + 5', '(x - 2)^2 + 1', '(x + 1)^2 + 4'], 0, 'Half of -2 is -1, and (x - 1)^2 = x^2 - 2x + 1. Add 4 to reach +5, giving (x - 1)^2 + 4.'],
      written: {
        p: 'Write x^2 - 8x + 5 in the form (x + p)^2 + q. Show your steps and state the minimum value.',
        kp: [
          ['half coefficient gives (x - 4)^2', ['half of -8', '(x - 4)^2', 'x - 4']],
          ['expand and adjust constant by -11', ['- 16', '-16', '+ 5', 'subtract 11', '- 11', '-11']],
          ['final form and minimum value', ['(x - 4)^2 - 11', 'minimum is -11', 'minimum value -11']]
        ],
        min: 2,
        model: 'Half of -8 is -4, so (x - 4)^2 = x^2 - 8x + 16. To get +5 we subtract 11, giving (x - 4)^2 - 11. The minimum value is -11 when x = 4.',
        w: 'Use (x - 4)^2 and subtract 16, then add 5 to get -11.',
        h: 'Start with (x - 4)^2, which gives +16, then adjust.'
      }
    },
    {
      id: 'completing-square-solve', sec: 'algebra', sp: 'AL5', diff: 'stretch',
      title: 'Solving quadratic equations by completing the square',
      summary: 'Complete the square, isolate the squared bracket and solve exactly using ± sqrt.',
      teach: 'Completing the square can solve any quadratic, even when it does not factorise. First rewrite the equation in completed-square form a(x + p)^2 + q = 0. Move q to the other side, divide by a, then take the square root of both sides. Remember the ± sign because a square can come from a positive or a negative number. Finally subtract p. This method also gives the turning point and exact surd solutions.',
      examples: [
        'Solve x^2 + 4x + 1 = 0. Step 1 complete the square: (x + 2)^2 - 4 + 1 = 0, so (x + 2)^2 = 3. Step 2 take square roots: x + 2 = ± sqrt(3). Step 3 x = -2 ± sqrt(3), so x ≈ -0.268 or -3.732.',
        'Solve x^2 - 6x + 2 = 0. Step 1 (x - 3)^2 - 9 + 2 = 0, so (x - 3)^2 = 7. Step 2 x - 3 = ± sqrt(7). Step 3 x = 3 ± sqrt(7), so x ≈ 5.646 or 0.354.',
        'Solve 2x^2 + 8x + 3 = 0. Step 1 2(x^2 + 4x) + 3 = 0, so 2[(x + 2)^2 - 4] + 3 = 0 and 2(x + 2)^2 - 5 = 0. Step 2 (x + 2)^2 = 2.5. Step 3 x = -2 ± sqrt(2.5), so x ≈ -0.419 or -3.581.'
      ],
      terms: [
        ['square root method', 'After isolating (x + p)^2 = k, take ± sqrt(k) on both sides.'],
        ['turning point', 'The vertex of a quadratic graph; for y = a(x + p)^2 + q it is (-p, q).'],
        ['exact solution', 'A solution written with fractions and surds rather than a rounded decimal.'],
        ['isolate the square', 'Rearrange so the squared bracket is alone on one side before taking square roots.']
      ],
      facts: [
        ['Solve (x - 2)^2 = 9. Give the positive solution.', '5', 'x - 2 = 3 or x - 2 = -3, so x = 5 or x = -1. The positive solution is 5.', 'Take both square roots.'],
        ['Write x^2 + 2x - 5 in completed-square form.', '(x+1)^2-6', 'Half of 2 is 1, so (x + 1)^2 - 1 - 5 = (x + 1)^2 - 6.', 'Use (x + 1)^2 and subtract 1.'],
        ['What is the x-coordinate of the turning point of y = (x - 4)^2 - 3?', '4', 'The turning point is at (4, -3), so the x-coordinate is 4.', 'The bracket is zero when x = 4.'],
        ['What is the minimum value of x^2 + 10x + 30?', '5', 'x^2 + 10x + 30 = (x + 5)^2 + 5, so the minimum is 5.', 'Complete the square and read the constant q.']
      ],
      calcs: [
        ['Solve x^2 - 4x - 1 = 0. Give the larger root correct to 2 decimal places.', 4.24, 'Completing the square gives (x - 2)^2 = 5, so x = 2 ± sqrt(5). The larger root is 2 + sqrt(5) = 4.236..., which is 4.24 to 2 d.p.', 0.005, '4.24', 'Complete the square to get (x - 2)^2 = 5.'],
        ['Find the x-coordinate of the turning point of y = 2x^2 + 12x + 5.', -3, 'y = 2(x^2 + 6x) + 5 = 2[(x + 3)^2 - 9] + 5 = 2(x + 3)^2 - 13. The turning point is (-3, -13), so x = -3.', 0.001, '-3', 'Complete the square inside the bracket.']
      ],
      choice: ['Solve (x + 3)^2 = 16.', ['x = 1 or x = -7', 'x = 13 or x = -19', 'x = 1 or x = 7', 'x = -1 or x = 7'], 0, 'Take square roots: x + 3 = 4 or x + 3 = -4. So x = 1 or x = -7.'],
      written: {
        p: 'Solve x^2 + 6x + 2 = 0 by completing the square. Give exact solutions.',
        kp: [
          ['complete the square to (x + 3)^2 - 7', ['(x + 3)^2', 'x^2 + 6x + 9', '- 9 + 2', '-7', '- 7']],
          ['isolate square and take positive and negative roots', ['(x + 3)^2 = 7', 'x + 3 = ± sqrt(7)', 'x + 3 = sqrt(7)', '±']],
          ['subtract 3 for both exact solutions', ['-3 + sqrt(7)', '-3 - sqrt(7)', '-3 ± sqrt(7)']]
        ],
        min: 2,
        model: 'Complete the square: x^2 + 6x + 2 = (x + 3)^2 - 9 + 2 = (x + 3)^2 - 7. So (x + 3)^2 = 7, giving x + 3 = ± sqrt(7). The exact solutions are x = -3 + sqrt(7) and x = -3 - sqrt(7).',
        w: 'Write (x + 3)^2 - 7 = 0, take ± sqrt(7), then subtract 3.',
        h: 'Half of 6 is 3, and (x + 3)^2 contributes 9.'
      }
    },
    {
      id: 'surds-simplify', sec: 'algebra', sp: 'AL2', diff: 'foundation',
      title: 'Simplifying surds',
      summary: 'Write square roots in simplest surd form by finding the largest square factor.',
      teach: 'A surd is a square root that cannot be simplified to a rational number, such as sqrt(2) or sqrt(3). To simplify sqrt(n), look for the largest square factor of n. Use sqrt(ab) = sqrt(a) × sqrt(b). For example sqrt(48) = sqrt(16 × 3) = sqrt(16) × sqrt(3) = 4sqrt(3). Also sqrt(a/b) = sqrt(a)/sqrt(b). A surd is in simplest form when no square factor greater than 1 remains inside the root.',
      examples: [
        'Simplify sqrt(75). Step 1 find the largest square factor of 75: 25 × 3. Step 2 split the root: sqrt(25 × 3) = sqrt(25) × sqrt(3). Step 3 simplify: 5sqrt(3).',
        'Simplify sqrt(72). Step 1 72 = 36 × 2. Step 2 sqrt(72) = sqrt(36) × sqrt(2). Step 3 6sqrt(2).',
        'Simplify sqrt(200). Step 1 200 = 100 × 2. Step 2 sqrt(200) = sqrt(100) × sqrt(2) = 10sqrt(2).'
      ],
      terms: [
        ['surd', 'A square root of a number that is not a perfect square, left in root form such as sqrt(5).'],
        ['square factor', 'A factor of a number that is a perfect square, such as 25 in 75.'],
        ['simplest surd form', 'A surd with no square factor greater than 1 inside the root and no fraction inside it.'],
        ['rational number', 'A number that can be written as a fraction of two integers; surds are irrational.']
      ],
      facts: [
        ['Simplify sqrt(50).', '5sqrt2;5sqrt(2)', '50 = 25 × 2, so sqrt(50) = 5sqrt(2).', 'Look for the largest square factor of 50.'],
        ['sqrt(12) = k sqrt(3). Find k.', '2', '12 = 4 × 3, so sqrt(12) = 2sqrt(3).', '4 is the square factor.'],
        ['Calculate sqrt(3) × sqrt(3).', '3', 'sqrt(3) × sqrt(3) = sqrt(9) = 3.', 'The square and square root cancel.'],
        ['Simplify sqrt(8) × sqrt(2).', '4', 'sqrt(8) × sqrt(2) = sqrt(16) = 4.', 'Multiply under one root.']
      ],
      calcs: [
        ['sqrt(72) = k sqrt(2). Find the positive value of k.', 6, '72 = 36 × 2, so sqrt(72) = sqrt(36) × sqrt(2) = 6sqrt(2). Thus k = 6.', 0.001, '6', 'Find the largest square factor of 72.'],
        ['sqrt(180) = k sqrt(5). Find the positive value of k.', 6, '180 = 36 × 5, so sqrt(180) = 6sqrt(5). Thus k = 6.', 0.001, '6', '180 = 36 × 5.']
      ],
      choice: ['Simplify sqrt(32).', ['4sqrt(2)', '2sqrt(8)', '8sqrt(2)', '16sqrt(2)'], 0, '32 = 16 × 2, so sqrt(32) = 4sqrt(2). 2sqrt(8) is not fully simplified.'],
      written: {
        p: 'Explain how to simplify sqrt(48). Give the final answer and show the square factor.',
        kp: [
          ['find square factor 16 in 48', ['16 × 3', '16 x 3', 'square factor', '48 = 16']],
          ['split root as sqrt(16) times sqrt(3)', ['sqrt(16)', 'sqrt(16 × 3)', 'sqrt(16) × sqrt(3)', 'sqrt(16) x sqrt(3)']],
          ['final answer 4sqrt(3)', ['4sqrt(3)', '4 sqrt(3)', '4sqrt3']]
        ],
        min: 2,
        model: 'Write 48 as 16 × 3, where 16 is the largest square factor. Then sqrt(48) = sqrt(16 × 3) = sqrt(16) × sqrt(3) = 4sqrt(3).',
        w: 'Split the root using 48 = 16 × 3, then take the square root of 16.',
        h: 'Which largest perfect square divides 48?'
      }
    },
    {
      id: 'surds-add-subtract', sec: 'algebra', sp: 'AL2', diff: 'core',
      title: 'Adding, subtracting and expanding surds',
      summary: 'Simplify surds first, then add or subtract like surds and expand products.',
      teach: 'You can add or subtract surds only when they are like surds, meaning they have the same number inside the root. Simplify each surd first, then add the coefficients: 3sqrt(2) + 5sqrt(2) = 8sqrt(2). For example sqrt(12) + sqrt(27) = 2sqrt(3) + 3sqrt(3) = 5sqrt(3). To multiply surds, use sqrt(a) × sqrt(b) = sqrt(ab), and expand brackets in the same way as algebra: (sqrt(5) + 1)(sqrt(5) - 1) = 5 - 1 = 4.',
      examples: [
        'Simplify sqrt(50) - sqrt(8). Step 1 simplify each surd: 5sqrt(2) - 2sqrt(2). Step 2 subtract the coefficients: (5 - 2)sqrt(2) = 3sqrt(2).',
        'Simplify sqrt(12) + sqrt(27). Step 1 sqrt(12) = 2sqrt(3) and sqrt(27) = 3sqrt(3). Step 2 add: (2 + 3)sqrt(3) = 5sqrt(3).',
        'Expand (sqrt(7) + 2)(sqrt(7) - 3). Step 1 multiply each pair: 7 - 3sqrt(7) + 2sqrt(7) - 6. Step 2 collect like terms: 1 - sqrt(7).'
      ],
      terms: [
        ['like surds', 'Surds with the same number inside the root, such as 2sqrt(3) and 5sqrt(3), which can be added.'],
        ['coefficient of a surd', 'The number multiplying the surd, such as 5 in 5sqrt(2).'],
        ['expand surds', 'Multiply out brackets containing surds using the distributive law, then simplify.'],
        ['rationalising term', 'The process of removing a surd from a denominator, often by multiplying by a conjugate.']
      ],
      facts: [
        ['Simplify 4sqrt(3) + 2sqrt(3).', '6sqrt3;6sqrt(3)', 'Add the coefficients 4 + 2 = 6, so 6sqrt(3).', 'These are like surds.'],
        ['Simplify sqrt(8) + sqrt(18).', '5sqrt2;5sqrt(2)', 'sqrt(8) = 2sqrt(2) and sqrt(18) = 3sqrt(2), so the sum is 5sqrt(2).', 'Simplify both surds first.'],
        ['Simplify sqrt(20) + sqrt(45).', '5sqrt5;5sqrt(5)', 'sqrt(20) = 2sqrt(5) and sqrt(45) = 3sqrt(5), giving 5sqrt(5).', 'Use 20 = 4 × 5 and 45 = 9 × 5.'],
        ['Expand (sqrt(5) + 1)(sqrt(5) - 1).', '4', 'This is a difference of two squares: (sqrt(5))^2 - 1^2 = 5 - 1 = 4.', 'The middle terms cancel.']
      ],
      calcs: [
        ['sqrt(75) + sqrt(12) = k sqrt(3). Find k.', 7, 'sqrt(75) = 5sqrt(3) and sqrt(12) = 2sqrt(3), so the sum is 7sqrt(3) and k = 7.', 0.001, '7', 'Simplify each surd to a multiple of sqrt(3).'],
        ['sqrt(98) - sqrt(32) = k sqrt(2). Find k.', 3, 'sqrt(98) = 7sqrt(2) and sqrt(32) = 4sqrt(2), so the difference is 3sqrt(2) and k = 3.', 0.001, '3', '98 = 49 × 2 and 32 = 16 × 2.']
      ],
      choice: ['Simplify sqrt(18) + sqrt(8).', ['5sqrt(2)', '6sqrt(2)', '5sqrt(5)', '13sqrt(2)'], 0, 'sqrt(18) = 3sqrt(2) and sqrt(8) = 2sqrt(2), so the sum is 5sqrt(2).'],
      written: {
        p: 'Explain how to simplify sqrt(12) + sqrt(27). Show the simplified surds and the final sum.',
        kp: [
          ['simplify sqrt(12) to 2sqrt(3)', ['sqrt(12) = 2sqrt(3)', '2sqrt(3)', '2sqrt3']],
          ['simplify sqrt(27) to 3sqrt(3)', ['sqrt(27) = 3sqrt(3)', '3sqrt(3)', '3sqrt3']],
          ['add coefficients for 5sqrt(3)', ['5sqrt(3)', '5sqrt3', '5 sqrt(3)', '(2 + 3)']]
        ],
        min: 2,
        model: 'First simplify each surd: sqrt(12) = sqrt(4 × 3) = 2sqrt(3) and sqrt(27) = sqrt(9 × 3) = 3sqrt(3). They are like surds, so add the coefficients: 2sqrt(3) + 3sqrt(3) = 5sqrt(3).',
        w: 'Simplify both surds first, then add their coefficients.',
        h: 'Write 12 as 4 × 3 and 27 as 9 × 3.'
      }
    },
    {
      id: 'surds-multiply-rationalise', sec: 'algebra', sp: 'AL2', diff: 'stretch',
      title: 'Multiplying surds and rationalising denominators',
      summary: 'Expand products of surds and remove surds from denominators using conjugates.',
      teach: 'To multiply expressions with surds, expand as usual and use (sqrt(a))^2 = a. To rationalise a denominator means to rewrite a fraction so no surd remains on the bottom. For a single surd such as 12/sqrt(3), multiply top and bottom by sqrt(3): 12sqrt(3)/3 = 4sqrt(3). For a denominator of the form a + sqrt(b) or sqrt(b) - a, multiply top and bottom by its conjugate with the opposite sign, because (a + sqrt(b))(a - sqrt(b)) = a^2 - b.',
      examples: [
        'Expand (3 + sqrt(2))^2. Step 1 write (3 + sqrt(2))(3 + sqrt(2)). Step 2 expand: 9 + 3sqrt(2) + 3sqrt(2) + 2. Step 3 collect: 11 + 6sqrt(2).',
        'Rationalise 1/(sqrt(5) - 2). Step 1 multiply top and bottom by the conjugate sqrt(5) + 2. Step 2 denominator: (sqrt(5))^2 - 2^2 = 5 - 4 = 1. Step 3 the fraction becomes (sqrt(5) + 2)/1 = sqrt(5) + 2.',
        'Simplify (sqrt(7) + sqrt(3))^2. Step 1 expand: 7 + 2sqrt(21) + 3. Step 2 collect: 10 + 2sqrt(21).'
      ],
      terms: [
        ['rationalise the denominator', 'Rewrite a fraction to remove any surd from its denominator.'],
        ['conjugate', 'The expression with the sign between two terms changed, such as sqrt(5) - 2 for sqrt(5) + 2.'],
        ['difference of two squares', '(a + b)(a - b) = a^2 - b^2, used to eliminate a surd denominator.'],
        ['expand a product', 'Multiply every term in the first bracket by every term in the second.']
      ],
      facts: [
        ['Rationalise 1/sqrt(2).', 'sqrt2/2;sqrt(2)/2;1/sqrt2 * sqrt2/sqrt2', 'Multiply top and bottom by sqrt(2): sqrt(2)/2.', 'Multiply by sqrt(2)/sqrt(2).'],
        ['What is the conjugate of sqrt(5) + 2?', 'sqrt5-2;sqrt(5)-2', 'Change the sign between the terms: sqrt(5) - 2.', 'Flip the + to a minus.'],
        ['Rationalise 1/(sqrt(3) - 1).', '(sqrt3+1)/2;(sqrt(3)+1)/2', 'Multiply by (sqrt(3) + 1): denominator 3 - 1 = 2, so (sqrt(3) + 1)/2.', 'Use conjugate sqrt(3) + 1.'],
        ['Calculate (sqrt(6))^2.', '6', 'Squaring a square root gives the number inside: 6.', 'The square and root cancel.']
      ],
      calcs: [
        ['12/sqrt(3) = k sqrt(3). Find k.', 4, 'Multiply top and bottom by sqrt(3): 12sqrt(3)/3 = 4sqrt(3), so k = 4.', 0.001, '4', 'Multiply by sqrt(3)/sqrt(3).'],
        ['8/(sqrt(5) - 1) = k(sqrt(5) + 1). Find k.', 2, 'Multiply top and bottom by sqrt(5) + 1: denominator 5 - 1 = 4, so 8(sqrt(5) + 1)/4 = 2(sqrt(5) + 1). Thus k = 2.', 0.001, '2', 'The conjugate is sqrt(5) + 1.']
      ],
      choice: ['Rationalise 6/sqrt(3).', ['2sqrt(3)', '3sqrt(2)', '2sqrt(2)', '6sqrt(3)'], 0, 'Multiply top and bottom by sqrt(3): 6sqrt(3)/3 = 2sqrt(3).'],
      written: {
        p: 'Rationalise 1/(sqrt(5) - 2). Explain why you multiply by the conjugate and give the final answer.',
        kp: [
          ['multiply top and bottom by conjugate sqrt(5) + 2', ['sqrt(5) + 2', 'conjugate', 'opposite sign', 'multiply top and bottom']],
          ['denominator becomes 5 - 4 = 1', ['5 - 4', '5 - 2^2', '= 1', 'difference of two squares']],
          ['final answer sqrt(5) + 2', ['sqrt(5) + 2', 'sqrt5 + 2', '2 + sqrt(5)']]
        ],
        min: 2,
        model: 'Multiply top and bottom by the conjugate sqrt(5) + 2. The denominator becomes (sqrt(5) - 2)(sqrt(5) + 2) = 5 - 4 = 1, so the fraction is (sqrt(5) + 2)/1 = sqrt(5) + 2.',
        w: 'The conjugate makes the denominator a difference of squares, 5 - 4 = 1.',
        h: 'Use (sqrt(5) - 2)(sqrt(5) + 2) = 5 - 4.'
      }
    },
    {
      id: 'algebraic-fractions-simplify', sec: 'algebra', sp: 'AL2', diff: 'foundation',
      title: 'Simplifying algebraic fractions',
      summary: 'Factorise the numerator and denominator, then cancel common factors.',
      teach: 'An algebraic fraction has letters in the numerator, denominator or both. To simplify, factorise the numerator and denominator completely, then divide top and bottom by common factors. For example (x^2 - 9)/(x + 3) = (x - 3)(x + 3)/(x + 3) = x - 3, provided x ≠ -3. You can cancel only a factor that multiplies the whole top and bottom, never a term added inside a sum. Numbers and powers can also be cancelled: 12x^5/(4x^2) = 3x^3.',
      examples: [
        'Simplify (x^2 + 5x)/(x^2 + 3x). Step 1 factorise top and bottom: x(x + 5) and x(x + 3). Step 2 cancel the common factor x. Step 3 the answer is (x + 5)/(x + 3), with x ≠ 0 and x ≠ -3.',
        'Simplify (x^2 - 16)/(x - 4). Step 1 factorise the numerator: (x - 4)(x + 4). Step 2 cancel (x - 4). Step 3 the answer is x + 4, provided x ≠ 4.',
        'Simplify 15x^4/(5x). Step 1 divide coefficients 15 ÷ 5 = 3. Step 2 subtract indices 4 - 1 = 3. The answer is 3x^3.'
      ],
      terms: [
        ['algebraic fraction', 'A fraction whose numerator or denominator contains letters or algebraic expressions.'],
        ['cancel', 'Divide the numerator and denominator by a common factor.'],
        ['excluded value', 'A value of x that makes a denominator zero and must be excluded from the domain.'],
        ['common factor', 'A factor that divides every term of an expression exactly, such as x in x^2 + 3x.']
      ],
      facts: [
        ['Simplify (x^2 - 4)/(x + 2), where x is not -2.', 'x-2', 'Factorise x^2 - 4 = (x - 2)(x + 2), then cancel x + 2 to get x - 2.', 'Factorise the difference of two squares.'],
        ['Simplify (x^2 + 3x)/x, where x is not 0.', 'x+3', 'Factorise the numerator as x(x + 3), then cancel x.', 'Take out the common factor x.'],
        ['Simplify 12x^5/(4x^2).', '3x^3', 'Divide 12 by 4 to get 3 and subtract indices 5 - 2 = 3.', 'Divide numbers and subtract indices.'],
        ['For which value of x is 5/(x - 3) undefined?', '3', 'The denominator x - 3 is zero when x = 3.', 'Set the denominator equal to zero.']
      ],
      calcs: [
        ['For x not equal to -5, (x^2 - 25)/(x + 5) simplifies to x - 5. Calculate its value when x = 8.', 3, '(x^2 - 25)/(x + 5) = x - 5 for x ≠ -5. At x = 8 this equals 8 - 5 = 3.', 0.001, '3', 'Simplify first, then substitute.'],
        ['For x not equal to 4, (x^2 - 16)/(x - 4) = 0. Find x.', -4, 'The fraction simplifies to x + 4 for x ≠ 4. Setting x + 4 = 0 gives x = -4.', 0.001, '-4', 'Simplify to x + 4, then solve.']
      ],
      choice: ['Simplify (x^2 - 2x)/(x^2 - 4), where x is not 0, 2 or -2.', ['x/(x + 2)', 'x/(x - 2)', '(x - 2)/(x + 2)', '1/(x + 2)'], 0, 'Factorise: x(x - 2)/((x - 2)(x + 2)). Cancel x - 2 to get x/(x + 2).'],
      written: {
        p: 'Explain how to simplify (x^2 + 5x)/(x^2 + 3x). Include any excluded values of x.',
        kp: [
          ['factorise numerator and denominator', ['x(x + 5)', 'x(x + 3)', 'factorise', 'common factor x']],
          ['cancel the common factor x', ['cancel x', 'cancel the x', 'divide by x']],
          ['final simplified fraction', ['(x + 5)/(x + 3)', 'x + 5 over x + 3']],
          ['excluded values x = 0 and x = -3', ['x = 0', 'x = -3', 'not 0', 'not -3', 'undefined']]
        ],
        min: 3,
        model: 'Factorise top and bottom: x(x + 5) divided by x(x + 3). Cancel the common factor x to get (x + 5)/(x + 3). The original fraction is undefined when x = 0 or x = -3, so state x is not 0 or -3.',
        w: 'Factorise both parts, cancel x, and exclude values that make a denominator zero.',
        h: 'Take out x from both numerator and denominator.'
      }
    },
    {
      id: 'algebraic-fractions-add', sec: 'algebra', sp: 'AL2', diff: 'stretch',
      title: 'Adding, subtracting, multiplying and dividing algebraic fractions',
      summary: 'Use common denominators to add or subtract algebraic fractions, and cancel factors when multiplying or dividing.',
      teach: 'To add or subtract algebraic fractions, first factorise the denominators and find a common denominator. Rewrite each fraction over the common denominator, combine the numerators, and simplify. For example 1/x + 1/(x + 1) = (x + 1 + x)/(x(x + 1)) = (2x + 1)/(x(x + 1)). To multiply, cancel common factors before multiplying. To divide by a fraction, multiply by its reciprocal. Always state excluded values that make a denominator zero.',
      examples: [
        'Simplify 3/(x - 2) - 2/(x + 1). Step 1 the common denominator is (x - 2)(x + 1). Step 2 write 3(x + 1) - 2(x - 2) over it. Step 3 simplify the numerator: 3x + 3 - 2x + 4 = x + 7. The answer is (x + 7)/((x - 2)(x + 1)).',
        'Simplify 1/x + 1/(x + 1). Step 1 multiply the first fraction by (x + 1)/(x + 1) and the second by x/x. Step 2 combine: (x + 1 + x)/(x(x + 1)). Step 3 the answer is (2x + 1)/(x(x + 1)), with x not 0 or -1.',
        'Simplify (x^2 - 1)/(x + 2) ÷ (x - 1)/(x + 2). Step 1 multiply by the reciprocal: (x^2 - 1)/(x + 2) × (x + 2)/(x - 1). Step 2 factorise x^2 - 1 = (x - 1)(x + 1) and cancel (x - 1) and (x + 2). Step 3 the answer is x + 1.'
      ],
      terms: [
        ['common denominator', 'A single denominator that is a multiple of each separate denominator in a sum or difference.'],
        ['numerator', 'The top part of a fraction.'],
        ['reciprocal', 'The fraction turned upside down; dividing by a fraction is multiplying by its reciprocal.'],
        ['equivalent fraction', 'A fraction with the same value, made by multiplying top and bottom by the same expression.']
      ],
      facts: [
        ['Simplify 1/x + 1/y.', '(x+y)/(xy);(y+x)/(xy)', 'The common denominator is xy, giving y/(xy) + x/(xy) = (x + y)/(xy).', 'Multiply the first by y/y and the second by x/x.'],
        ['Simplify 2/(x + 1) + 3/(x + 1).', '5/(x+1)', 'The denominators are the same, so add the numerators to get 5/(x + 1).', 'Add only the numerators.'],
        ['Simplify (x^2 - 1)/(x - 1), where x is not 1.', 'x+1', 'Factorise x^2 - 1 = (x - 1)(x + 1), then cancel x - 1.', 'Factorise the difference of two squares.'],
        ['Simplify 1/(x - 2) - 1/(x + 2).', '4/(x^2-4)', 'Common denominator (x - 2)(x + 2), numerator (x + 2) - (x - 2) = 4, so 4/(x^2 - 4).', 'Subtract the whole numerators carefully.']
      ],
      calcs: [
        ['Calculate 1/(x - 1) + 2/(x + 1) when x = 3.', 1, 'At x = 3: 1/(3 - 1) + 2/(3 + 1) = 1/2 + 2/4 = 0.5 + 0.5 = 1.', 0.001, '1', 'Substitute x = 3 and work out each fraction.'],
        ['Solve 3/(x + 1) = 1 for x.', 2, 'Multiply both sides by (x + 1): 3 = x + 1, so x = 2. Check: 3/(2 + 1) = 1.', 0.001, '2', 'Multiply both sides by x + 1.']
      ],
      choice: ['Simplify 1/(x + 1) + 1/(x - 1).', ['2x/(x^2 - 1)', '2/(x^2 - 1)', '2x/(x^2 + 1)', '1/(x^2 - 1)'], 0, 'Common denominator is (x + 1)(x - 1) = x^2 - 1. The numerator is (x - 1) + (x + 1) = 2x.'],
      written: {
        p: 'Simplify 2/(x + 1) + 3/(x - 1). Show the common denominator and the simplified numerator.',
        kp: [
          ['common denominator (x + 1)(x - 1)', ['(x + 1)(x - 1)', 'x^2 - 1', 'common denominator']],
          ['multiply numerators correctly', ['2(x - 1)', '3(x + 1)', '2x - 2', '3x + 3']],
          ['combine to numerator 5x + 1', ['5x + 1', '2x - 2 + 3x + 3']],
          ['final fraction (5x + 1)/(x^2 - 1)', ['(5x + 1)/(x^2 - 1)', '(5x+1)/(x^2-1)']]
        ],
        min: 3,
        model: 'Use the common denominator (x + 1)(x - 1) = x^2 - 1. The numerator is 2(x - 1) + 3(x + 1) = 2x - 2 + 3x + 3 = 5x + 1. So the result is (5x + 1)/(x^2 - 1).',
        w: 'Multiply each numerator by the other denominator, then combine like terms.',
        h: 'The common denominator is (x + 1)(x - 1).'
      }
    },
    {
      id: 'polynomials-add-subtract-multiply', sec: 'algebra', sp: 'AL3', diff: 'foundation',
      title: 'Polynomials: adding, subtracting and multiplying',
      summary: 'Collect like terms and multiply polynomials, including a binomial times a quadratic.',
      teach: 'A polynomial is a sum of terms of the form ax^n where n is a non-negative integer. The degree is the highest power of x. To add or subtract polynomials, collect like terms; when subtracting a bracket, change the sign of every term inside it. To multiply, multiply every term in the first polynomial by every term in the second, then collect like terms. For example (x + 2)(x^2 - 3x + 1) = x^3 - 3x^2 + x + 2x^2 - 6x + 2 = x^3 - x^2 - 5x + 2.',
      examples: [
        'Simplify (3x^3 - 2x + 5) + (x^3 + 4x^2 - 1). Step 1 group like terms: 3x^3 + x^3 = 4x^3, + 4x^2, - 2x, and 5 - 1 = 4. Step 2 write 4x^3 + 4x^2 - 2x + 4.',
        'Subtract (2x^2 - x + 4) from (x^2 + 3x). Step 1 write (x^2 + 3x) - (2x^2 - x + 4). Step 2 change signs inside: x^2 + 3x - 2x^2 + x - 4. Step 3 collect: -x^2 + 4x - 4.',
        'Expand 2x(x^2 - 3x + 1). Step 1 multiply 2x by every term: 2x^3 - 6x^2 + 2x. Step 2 check the signs; +2x × +1 = +2x.'
      ],
      terms: [
        ['polynomial', 'A sum of terms of the form ax^n with non-negative whole-number powers.'],
        ['degree', 'The highest power of x in a polynomial, such as 3 in 4x^3 - 2x + 1.'],
        ['descending order', 'Writing terms from the highest power of x down to the constant.'],
        ['like terms', 'Terms with the same power of x, which can be combined by adding their coefficients.']
      ],
      facts: [
        ['What is the degree of 4x^3 - 2x + 1?', '3', 'The highest power of x is 3, so the degree is 3.', 'Look for the largest index of x.'],
        ['Simplify (2x^2 + 3x) + (x^2 - 5x).', '3x^2-2x', 'Collect like terms: 2x^2 + x^2 = 3x^2 and 3x - 5x = -2x.', 'Add coefficients of matching powers.'],
        ['Expand 3x(x^2 - 4).', '3x^3-12x', 'Multiply 3x by x^2 and by -4: 3x^3 - 12x.', 'Multiply the outside term by both terms.'],
        ['Simplify (3x^2 + 5x) - (x^2 + 2x).', '2x^2+3x', 'Subtract like terms: 3x^2 - x^2 = 2x^2 and 5x - 2x = 3x.', 'Change signs of the second bracket.']
      ],
      calcs: [
        ['P(x) = x^3 - 2x + 4. Calculate P(2).', 8, 'P(2) = 2^3 - 2(2) + 4 = 8 - 4 + 4 = 8.', 0.001, '8', 'Substitute x = 2.'],
        ['Q(x) = x^3 - 3x^2 + 2x. Calculate Q(3).', 6, 'Q(3) = 27 - 3(9) + 2(3) = 27 - 27 + 6 = 6.', 0.001, '6', 'Evaluate each power first.']
      ],
      choice: ['Expand (x + 1)(x^2 + 2x + 3).', ['x^3 + 3x^2 + 5x + 3', 'x^3 + 2x^2 + 5x + 3', 'x^3 + 3x^2 + 6x + 3', 'x^3 + 3x^2 + 5x + 2'], 0, 'Multiply x by each term and add 1 times each term: x^3 + 2x^2 + 3x + x^2 + 2x + 3 = x^3 + 3x^2 + 5x + 3.'],
      written: {
        p: 'Expand (x - 2)(x^2 + 3x - 1) and simplify the result. Show every product.',
        kp: [
          ['multiply x by every term in the quadratic', ['x^3', '3x^2', '-x']],
          ['multiply -2 by every term in the quadratic', ['-2x^2', '-6x', '+2']],
          ['collect like terms', ['x^3 + x^2 - 7x + 2', '-7x']]
        ],
        min: 2,
        model: 'Multiply x by every term: x^3 + 3x^2 - x. Multiply -2 by every term: -2x^2 - 6x + 2. Collect like terms: x^3 + x^2 - 7x + 2.',
        w: 'There are six products; collect x^2, x and constant terms carefully.',
        h: 'Multiply x first, then multiply -2, then collect like terms.'
      }
    },
    {
      id: 'polynomial-division', sec: 'algebra', sp: 'AL3', diff: 'core',
      title: 'Polynomial long division and the remainder',
      summary: 'Divide a polynomial by a linear expression to find a quotient and a remainder.',
      teach: 'Polynomial long division is like number long division. Write the dividend in descending powers of x, including zero coefficients for missing powers. Divide the first term of the dividend by the first term of the divisor to get the next quotient term. Multiply the divisor by that term, subtract, then bring down the next term. Repeat until the degree of what remains is less than the degree of the divisor. The result is dividend = divisor × quotient + remainder. For a linear divisor x - a, the remainder is P(a).',
      examples: [
        'Divide x^3 - 2x^2 - 5x + 6 by x - 2. Step 1 x^3 ÷ x = x^2; multiply x^2(x - 2) = x^3 - 2x^2 and subtract to get 0. Step 2 bring down -5x + 6; divide -5x by x to get -5; multiply -5(x - 2) = -5x + 10 and subtract to get -4. Step 3 quotient x^2 - 5, remainder -4.',
        'Divide 2x^3 + 3x^2 - 8x + 3 by x + 1. Step 1 2x^3 ÷ x = 2x^2; subtract 2x^2(x + 1) = 2x^3 + 2x^2 to leave x^2. Step 2 bring down -8x + 3; x^2 ÷ x = x; subtract x(x + 1) = x^2 + x to leave -9x + 3. Step 3 -9x ÷ x = -9; subtract -9(x + 1) = -9x - 9 to leave 12. Quotient 2x^2 + x - 9, remainder 12.',
        'Divide x^3 - 8 by x - 2. Write x^3 + 0x^2 + 0x - 8. The division gives x^2 + 2x + 4 with remainder 0, because (x - 2)(x^2 + 2x + 4) = x^3 - 8.'
      ],
      terms: [
        ['quotient', 'The result of a division, not including the remainder.'],
        ['remainder', 'What is left after dividing; for P(x) divided by x - a it equals P(a).'],
        ['divisor', 'The expression you divide by, such as x - 2.'],
        ['long division', 'The written method that repeatedly divides, multiplies, subtracts and brings down the next term.']
      ],
      facts: [
        ['Divide x^2 + 5x + 6 by x + 2.', 'x+3', '(x + 2)(x + 3) = x^2 + 5x + 6, so the quotient is x + 3.', 'Factorise the quadratic.'],
        ['Find the remainder when x^2 + 3x + 5 is divided by x + 1.', '3', 'The remainder is P(-1) = 1 - 3 + 5 = 3.', 'Use the remainder theorem with x = -1.'],
        ['Divide x^3 - 8 by x - 2.', 'x^2+2x+4', 'x^3 - 8 = (x - 2)(x^2 + 2x + 4), so the quotient is x^2 + 2x + 4.', 'Use the difference of two cubes.'],
        ['Divide x^2 - 9 by x - 3.', 'x+3', 'x^2 - 9 = (x - 3)(x + 3), so the quotient is x + 3.', 'Factorise the difference of two squares.']
      ],
      calcs: [
        ['P(x) = x^3 + 2x^2 - 5x + 1. Find the remainder when P(x) is divided by x - 1.', -1, 'The remainder is P(1) = 1 + 2 - 5 + 1 = -1.', 0.001, '-1', 'Substitute x = 1.'],
        ['Find the remainder when x^3 - 4x + 2 is divided by x - 2.', 2, 'P(2) = 8 - 8 + 2 = 2.', 0.001, '2', 'Use P(2).']
      ],
      choice: ['Find the remainder when x^3 + 2x^2 - x + 4 is divided by x + 2.', ['6', '-6', '2', '10'], 0, 'The remainder is P(-2) = (-2)^3 + 2(-2)^2 - (-2) + 4 = -8 + 8 + 2 + 4 = 6.'],
      written: {
        p: 'Divide x^3 - 3x^2 + 4x - 2 by x - 2. State the quotient and the remainder.',
        kp: [
          ['quotient starts x^2', ['x^2', 'x^2 - x', 'first term x^2']],
          ['quotient x^2 - x + 2', ['x^2 - x + 2', 'x^2-x+2', '-x', '+ 2']],
          ['remainder 2', ['remainder 2', 'r = 2', 'remainder is 2']]
        ],
        min: 2,
        model: 'Dividing x^3 - 3x^2 + 4x - 2 by x - 2 gives quotient x^2 - x + 2 and remainder 2. Check: (x - 2)(x^2 - x + 2) + 2 = x^3 - 3x^2 + 4x - 2.',
        w: 'Use long division; the final subtraction leaves remainder 2.',
        h: 'Start with x^3 ÷ x = x^2, then multiply and subtract.'
      }
    },
    {
      id: 'factor-theorem', sec: 'algebra', sp: 'AL4', diff: 'core',
      title: 'The factor theorem and remainder theorem',
      summary: 'Test whether x - a is a factor by evaluating P(a), and use the remainder theorem.',
      teach: 'The factor theorem says that x - a is a factor of a polynomial P(x) if and only if P(a) = 0. So to test a factor, substitute the value that makes it zero. For x - 4, substitute x = 4; for x + 3, substitute x = -3. More generally, the remainder when P(x) is divided by x - a is P(a). Once you find one factor, divide to get a quadratic quotient and factorise it. This lets you factorise cubics and find unknown coefficients.',
      examples: [
        'Show that x - 2 is a factor of P(x) = x^3 - 4x^2 + x + 6. Step 1 substitute x = 2: P(2) = 8 - 16 + 2 + 6 = 0. Step 2 by the factor theorem, x - 2 is a factor. Step 3 divide to get x^2 - 2x - 3, which factorises as (x - 3)(x + 1).',
        'Test x + 1 for P(x) = 2x^3 + 3x^2 - 11x - 6. Step 1 substitute x = -1: P(-1) = -2 + 3 + 11 - 6 = 6, not zero. Step 2 x + 1 is not a factor. Step 3 P(2) = 16 + 12 - 22 - 6 = 0, so x - 2 is a factor.',
        'Find a so that x - 2 is a factor of x^3 + ax^2 - 4x + 4. Step 1 P(2) = 8 + 4a - 8 + 4 = 4a + 4. Step 2 set P(2) = 0: 4a + 4 = 0. Step 3 a = -1.'
      ],
      terms: [
        ['factor theorem', 'x - a is a factor of P(x) if and only if P(a) = 0.'],
        ['remainder theorem', 'When P(x) is divided by x - a, the remainder equals P(a).'],
        ['root', 'A value a where P(a) = 0, corresponding to the factor x - a.'],
        ['factor', 'An expression that divides another expression exactly, leaving zero remainder.']
      ],
      facts: [
        ['If P(a) = 0, which linear factor does P(x) have?', 'x-a', 'The factor theorem says x - a is a factor when P(a) = 0.', 'Reverse the sign of a in x - a.'],
        ['Is x - 1 a factor of x^3 - 3x^2 + x + 1?', 'yes;0', 'P(1) = 1 - 3 + 1 + 1 = 0, so yes, x - 1 is a factor.', 'Evaluate P(1).'],
        ['If x + 3 is a factor of P(x), what is P(-3)?', '0;zero', 'x + 3 is zero when x = -3, so the factor theorem gives P(-3) = 0.', 'Substitute the value that makes the factor zero.'],
        ['For P(x) = x^3 + 2x^2 - 5x - 6, what is P(2)?', '0;zero', 'P(2) = 8 + 8 - 10 - 6 = 0.', 'Evaluate each term at x = 2.']
      ],
      calcs: [
        ['P(x) = x^3 + ax^2 - 4x + 4. If x - 2 is a factor, find a.', -1, 'P(2) = 8 + 4a - 8 + 4 = 4a + 4. Set this to 0: 4a = -4, so a = -1.', 0.001, '-1', 'Set P(2) equal to zero.'],
        ['Find the remainder when P(x) = 2x^3 - x^2 + 3x - 5 is divided by x - 1.', -1, 'The remainder is P(1) = 2 - 1 + 3 - 5 = -1.', 0.001, '-1', 'Use P(1).']
      ],
      choice: ['Which of these is a factor of x^3 - 4x^2 + x + 6?', ['x - 2', 'x + 2', 'x - 1', 'x + 3'], 0, 'P(2) = 8 - 16 + 2 + 6 = 0, so x - 2 is a factor. The other options do not give zero.'],
      written: {
        p: 'Show that x - 2 is a factor of x^3 - 4x^2 + x + 6, and factorise the cubic fully.',
        kp: [
          ['evaluate P(2) and get zero', ['p(2)', '8 - 16 + 2 + 6', '= 0', 'zero']],
          ['divide to get quadratic quotient x^2 - 2x - 3', ['x^2 - 2x - 3', 'x^2-2x-3', 'quotient']],
          ['factorise quadratic and give full answer', ['(x - 3)(x + 1)', '(x + 1)(x - 3)', '(x - 2)(x - 3)(x + 1)', '(x - 2)(x + 1)(x - 3)']]
        ],
        min: 2,
        model: 'P(2) = 8 - 16 + 2 + 6 = 0, so by the factor theorem x - 2 is a factor. Dividing gives x^2 - 2x - 3 = (x - 3)(x + 1). So the full factorisation is (x - 2)(x - 3)(x + 1).',
        w: 'Show P(2) = 0, then divide by x - 2 and factorise the quadratic.',
        h: 'Substitute x = 2 first, then use long division.'
      }
    },
    {
      id: 'cubic-factorising', sec: 'algebra', sp: 'AL4', diff: 'stretch',
      title: 'Factorising and solving cubic equations',
      summary: 'Use the factor theorem, division and quadratic factorising to solve cubic equations.',
      teach: 'To factorise a cubic, first use the factor theorem to find a value a with P(a) = 0, usually by testing factors of the constant term. Then x - a is a factor. Divide the cubic by x - a to get a quadratic quotient, and factorise that quadratic. A cubic with a repeated root has a squared linear factor. To solve a cubic equation, factorise completely and set each factor to zero. Always check each root by substitution.',
      examples: [
        'Factorise x^3 - 6x^2 + 11x - 6. Step 1 test x = 1: 1 - 6 + 11 - 6 = 0, so x - 1 is a factor. Step 2 divide by x - 1 to get x^2 - 5x + 6. Step 3 factorise x^2 - 5x + 6 = (x - 2)(x - 3). The full factorisation is (x - 1)(x - 2)(x - 3).',
        'Factorise x^3 + 2x^2 - x - 2. Step 1 test x = 1: 1 + 2 - 1 - 2 = 0, so x - 1 is a factor. Step 2 divide to get x^2 + 3x + 2. Step 3 factorise to (x + 1)(x + 2). The answer is (x - 1)(x + 1)(x + 2).',
        'Solve x^3 - 2x^2 - 5x + 6 = 0. Step 1 test x = 1: 1 - 2 - 5 + 6 = 0, so x - 1 is a factor. Step 2 divide to get x^2 - x - 6 = (x - 3)(x + 2). Step 3 set each factor to zero: x = 1, x = 3 or x = -2.'
      ],
      terms: [
        ['cubic polynomial', 'A polynomial of degree 3, such as ax^3 + bx^2 + cx + d.'],
        ['repeated factor', 'A factor that appears more than once, such as (x - 2)^2; it gives a repeated root.'],
        ['root of an equation', 'A value of x that makes the equation true; for P(x) = 0 it makes P(x) zero.'],
        ['factor theorem', 'x - a is a factor of P(x) exactly when P(a) = 0.']
      ],
      facts: [
        ['Factorise x^3 - 4x fully.', 'x(x-2)(x+2);x(x+2)(x-2)', 'Take out x: x(x^2 - 4) = x(x - 2)(x + 2).', 'Take out x, then use difference of squares.'],
        ['Factorise x^3 + 4x^2 + 4x fully.', 'x(x+2)^2;x(x+2)(x+2)', 'Take out x: x(x^2 + 4x + 4) = x(x + 2)^2.', 'The quadratic is a perfect square.'],
        ['The roots of a cubic are -2, 1 and 3. Which positive root is smaller than 3?', '1', 'The positive roots are 1 and 3, so 1 is the smaller positive root.', 'List the positive roots only.'],
        ['Factorise x^3 - 2x^2 - x + 2 given that x = 1 is a root.', '(x-1)(x-2)(x+1);(x-1)(x+1)(x-2)', 'Divide by x - 1 to get x^2 - x - 2 = (x - 2)(x + 1). Full answer (x - 1)(x - 2)(x + 1).', 'Divide first, then factorise the quadratic.']
      ],
      calcs: [
        ['Solve x^3 - 6x^2 + 11x - 6 = 0. Calculate the sum of the three roots.', 6, 'The roots are 1, 2 and 3, so the sum is 1 + 2 + 3 = 6.', 0.001, '6', 'Factorise fully first.'],
        ['Solve x^3 + 2x^2 - 5x - 6 = 0. Give the largest root.', 2, 'x = 2 gives 8 + 8 - 10 - 6 = 0, and the factors are (x - 2)(x + 1)(x + 3), so the roots are 2, -1 and -3. The largest is 2.', 0.001, '2', 'Test factors of -6 such as x = 2.']
      ],
      choice: ['Factorise x^3 - 3x^2 - 4x + 12 fully.', ['(x - 2)(x - 3)(x + 2)', '(x + 2)(x + 2)(x - 3)', '(x - 2)(x + 2)(x + 3)', '(x - 2)(x - 3)(x - 2)'], 0, 'Testing gives roots 2, 3 and -2, so the factors are (x - 2)(x - 3)(x + 2). Expanding confirms x^3 - 3x^2 - 4x + 12.'],
      written: {
        p: 'Solve x^3 - 4x^2 + x + 6 = 0 by factorising. Show how you find the factors and state all roots.',
        kp: [
          ['find a root using the factor theorem', ['p(-1) = 0', 'p(2) = 0', 'x = -1', 'x = 2', 'factor theorem', '0']],
          ['divide to get the quadratic factor', ['x^2 - 5x + 6', 'x^2-5x+6', 'quotient']],
          ['factorise and state all three roots', ['-1', '2', '3', '(x + 1)(x - 2)(x - 3)', '(x - 2)(x + 1)(x - 3)']]
        ],
        min: 3,
        model: 'Test x = -1: P(-1) = -1 - 4 - 1 + 6 = 0, so x + 1 is a factor. Dividing by x + 1 gives x^2 - 5x + 6 = (x - 2)(x - 3). So x^3 - 4x^2 + x + 6 = (x + 1)(x - 2)(x - 3), and the roots are x = -1, x = 2 and x = 3.',
        w: 'Find one zero, divide to get a quadratic, factorise it, then read off all three roots.',
        h: 'Try x = -1, x = 2 and x = 3 in P(x).'
      }
    },
    {
      id: 'function-notation', sec: 'algebra', sp: 'AL1', diff: 'core',
      title: 'Function notation, inputs and domain',
      summary: 'Evaluate functions written as f(x), substitute expressions, and identify excluded domain values.',
      teach: 'A function is a rule that maps each allowed input to exactly one output. We write f(x) = 3x - 2, where x is the input. To find f(5), substitute 5 for every x. To find f(a + 1), substitute the whole expression a + 1 for x and simplify. The domain is the set of allowed inputs. A fraction is undefined when its denominator is zero, and a square root is not real when its input is negative, so these conditions restrict the domain.',
      examples: [
        'For f(x) = 3x - 2, find f(5) and f(a + 1). Step 1 f(5) = 3(5) - 2 = 15 - 2 = 13. Step 2 replace x by a + 1: f(a + 1) = 3(a + 1) - 2 = 3a + 3 - 2 = 3a + 1.',
        'For g(x) = 1/(x - 2), find g(0) and the value of x not allowed. Step 1 g(0) = 1/(0 - 2) = -1/2. Step 2 the denominator is zero when x = 2, so the domain is x not equal to 2.',
        'For h(x) = x^2 - 1, find h(3) and h(-2). Step 1 h(3) = 3^2 - 1 = 8. Step 2 h(-2) = (-2)^2 - 1 = 4 - 1 = 3. Note that the negative input still gives a positive square.'
      ],
      terms: [
        ['function', 'A rule that assigns each allowed input exactly one output, often written f(x).'],
        ['domain', 'The set of all input values for which a function is defined.'],
        ['range', 'The set of all possible output values of a function.'],
        ['input', 'The value or expression substituted into a function, shown by the x in f(x).']
      ],
      facts: [
        ['If f(x) = 5x - 1, what is f(3)?', '14', 'f(3) = 5(3) - 1 = 15 - 1 = 14.', 'Substitute x = 3.'],
        ['If g(x) = x^2 + 2, what is g(-4)?', '18', 'g(-4) = (-4)^2 + 2 = 16 + 2 = 18.', 'Square -4 first.'],
        ['For h(x) = 1/(x - 5), which value of x is not allowed?', '5', 'The denominator x - 5 is zero when x = 5.', 'Set the denominator to zero.'],
        ['If f(x) = 2x, what is f(a)?', '2a', 'Substitute a for x: f(a) = 2a.', 'Replace x with a.']
      ],
      calcs: [
        ['f(x) = 3x^2 - 4. Calculate f(3).', 23, 'f(3) = 3(3^2) - 4 = 3(9) - 4 = 27 - 4 = 23.', 0.001, '23', 'Square 3 before multiplying by 3.'],
        ['g(x) = 2x - 7. Solve g(x) = 15.', 11, '2x - 7 = 15, so 2x = 22 and x = 11.', 0.001, '11', 'Set the rule equal to 15 and solve.']
      ],
      choice: ['What is the domain of f(x) = sqrt(x - 3)?', ['x >= 3', 'x > 3', 'x <= 3', 'all real x'], 0, 'The expression under the square root must be non-negative: x - 3 >= 0, so x >= 3.'],
      written: {
        p: 'For f(x) = 2x + 1, find f(4) and f(a + 1). Show your working.',
        kp: [
          ['substitute 4 to get f(4) = 9', ['f(4) = 9', '2(4) + 1', '9']],
          ['substitute a + 1 for x', ['2(a + 1) + 1', '2(a+1)+1', 'replace x by a + 1']],
          ['simplify to 2a + 3', ['2a + 3', '2a+3', '2a + 2 + 1']]
        ],
        min: 2,
        model: 'f(4) = 2(4) + 1 = 9. For f(a + 1), replace x by a + 1: 2(a + 1) + 1 = 2a + 2 + 1 = 2a + 3.',
        w: 'Substitute the whole expression a + 1 into the rule and expand.',
        h: 'Use brackets around a + 1 when you substitute.'
      }
    },
    {
      id: 'proof-identities', sec: 'algebra', sp: 'AL3', diff: 'stretch',
      title: 'Proving algebraic identities',
      summary: 'Prove identities by expanding and simplifying one side to match the other, or by showing the difference is zero.',
      teach: 'An identity is true for every value of the variable. To prove an identity, start with one side (usually the more complicated side), expand or simplify it algebraically, and show it becomes exactly the other side. Do not assume the two sides are equal and work on both sides at once. Another valid method is to subtract one side from the other and show the result simplifies to zero. For expressions involving squares, expand carefully using (a + b)^2 = a^2 + 2ab + b^2.',
      examples: [
        'Prove that (x + 3)^2 - (x - 3)^2 = 12x. Step 1 expand each square: (x^2 + 6x + 9) - (x^2 - 6x + 9). Step 2 subtract term by term: x^2 + 6x + 9 - x^2 + 6x - 9. Step 3 simplify to 12x, which is the right-hand side.',
        'Prove that (a + b)^2 - (a - b)^2 = 4ab. Step 1 expand: (a^2 + 2ab + b^2) - (a^2 - 2ab + b^2). Step 2 remove brackets and collect: 2ab + 2ab = 4ab.',
        'Prove that (x - 1)(x + 3) - (x + 1)^2 = -4. Step 1 expand both parts: (x^2 + 2x - 3) - (x^2 + 2x + 1). Step 2 simplify: x^2 + 2x - 3 - x^2 - 2x - 1 = -4.'
      ],
      terms: [
        ['identity', 'An equation that is true for every value of the variable, shown with the symbol ≡.'],
        ['left-hand side', 'The expression on the left of the equals or identity sign, abbreviated LHS.'],
        ['right-hand side', 'The expression on the right of the equals or identity sign, abbreviated RHS.'],
        ['counterexample', 'A single value that makes a statement false, proving it is not an identity.']
      ],
      facts: [
        ['Expand (x + 3)^2.', 'x^2+6x+9', '(x + 3)^2 = x^2 + 2(3x) + 9 = x^2 + 6x + 9.', 'Use x^2 + 2ab + b^2.'],
        ['Simplify (x + 1)^2 - (x - 1)^2.', '4x', '(x^2 + 2x + 1) - (x^2 - 2x + 1) = 4x.', 'Expand both squares and subtract.'],
        ['Is x^2 + 1 = (x + 1)^2 an identity? Answer yes or no.', 'no', 'Expanding gives (x + 1)^2 = x^2 + 2x + 1, which equals x^2 + 1 only when 2x = 0.', 'Test x = 1 on both sides.'],
        ['What counterexample disproves the claim that x^2 = 4 implies x = 2?', '-2', '(-2)^2 = 4 too, but -2 is not 2.', 'Find another square root of 4.']
      ],
      calcs: [
        ['For all x, (x + 5)^2 - (x - 5)^2 = kx. Find the value of k.', 20, '(x^2 + 10x + 25) - (x^2 - 10x + 25) = 20x, so k = 20.', 0.001, '20', 'Expand each square carefully and subtract.'],
        ['For all x, (2x + 1)^2 - (2x - 1)^2 = kx. Find the value of k.', 8, '(4x^2 + 4x + 1) - (4x^2 - 4x + 1) = 8x, so k = 8.', 0.001, '8', 'Expand both squares and collect the x terms.']
      ],
      choice: ['Which statement is an identity?', ['(x + 2)^2 = x^2 + 4', '(x + 2)(x - 2) = x^2 - 4', 'x^2 - 4 = (x - 2)^2', '(x + 2)(x - 2) = x^2 + 4'], 1, '(x + 2)(x - 2) is a difference of two squares and expands to x^2 - 4 for every x.'],
      written: {
        p: 'Prove that (x + 3)^2 - (x - 3)^2 = 12x for all x. Show each stage of your proof.',
        kp: [
          ['expand both squares correctly', ['x^2 + 6x + 9', 'x^2 - 6x + 9', 'expand both']],
          ['subtract term by term with signs', ['x^2 + 6x + 9 - x^2 + 6x - 9', 'minus (x^2 - 6x + 9)', '+ 6x', 'cancel x^2']],
          ['simplify to the right-hand side 12x', ['12x', 'equals rhs', 'right-hand side']]
        ],
        min: 2,
        model: 'Expand each square: (x + 3)^2 - (x - 3)^2 = (x^2 + 6x + 9) - (x^2 - 6x + 9). Remove brackets carefully: x^2 + 6x + 9 - x^2 + 6x - 9. The x^2 and 9 terms cancel, leaving 12x, which equals the right-hand side.',
        w: 'Expand both squares, subtract with brackets, then cancel matching terms.',
        h: 'Remember that subtracting (x^2 - 6x + 9) changes the signs to -x^2 + 6x - 9.'
      }
    },
    {
      id: 'proof-reasoning', sec: 'algebra', sp: 'AL1', diff: 'stretch',
      title: 'Algebraic proof and mathematical reasoning',
      summary: 'Use general algebraic forms, parity, consecutive integers and counterexamples to prove or disprove statements.',
      teach: 'A proof starts from definitions and uses valid logical steps to reach the result. For statements about all integers, use a general letter: an even number is 2n and an odd number is 2n + 1. Two consecutive integers are n and n + 1; two consecutive odd numbers are 2n + 1 and 2n + 3. Factorise or complete the square to show a pattern holds for every value. To disprove a universal statement, one counterexample is enough. Show every simplification so the argument can be checked.',
      examples: [
        'Prove that the sum of two odd numbers is even. Step 1 let the odd numbers be 2m + 1 and 2n + 1. Step 2 add: 2m + 1 + 2n + 1 = 2m + 2n + 2. Step 3 factorise: 2(m + n + 1), which is a multiple of 2, so it is even.',
        'Prove that n^2 + n is even for every integer n. Step 1 factorise: n^2 + n = n(n + 1). Step 2 the factors are consecutive integers, so one of them is even. Step 3 the product of an even number and an integer is even.',
        'Prove that x^2 - 6x + 11 is positive for every real x. Step 1 complete the square: x^2 - 6x + 11 = (x - 3)^2 + 2. Step 2 (x - 3)^2 is at least 0. Step 3 adding 2 gives at least 2, which is greater than 0.'
      ],
      terms: [
        ['conjecture', 'A statement that appears to be true, which may then be proved or disproved.'],
        ['counterexample', 'A single example that shows a universal statement is false.'],
        ['deduction', 'A logical step that follows from earlier facts or definitions.'],
        ['parity', 'Whether an integer is even or odd.']
      ],
      facts: [
        ['Write the general form of an even integer using n.', '2n', 'An even integer is a multiple of 2, so write 2n.', 'Multiply n by 2.'],
        ['Write the general form of an odd integer using n.', '2n+1', 'An odd integer is one more than an even integer, so 2n + 1.', 'Add 1 to an even number.'],
        ['What is one example that disproves a universal statement called?', 'counterexample', 'A single counterexample is enough to disprove a statement about all cases.', 'It starts with counter.'],
        ['For an integer n, is n(n + 1) always even, odd or sometimes even?', 'even;always even', 'n and n + 1 are consecutive, so one is even and their product is always even.', 'One of two consecutive integers is even.']
      ],
      calcs: [
        ['What is the remainder when 7^2 is divided by 8?', 1, '7^2 = 49 and 48 is divisible by 8, so the remainder is 1.', 0.001, '1', 'Any odd square is 1 more than a multiple of 8.'],
        ['What is the remainder when 5^3 - 5 is divided by 6?', 0, '5^3 - 5 = 125 - 5 = 120, and 120 ÷ 6 = 20 exactly, so the remainder is 0.', 0.001, '0', 'n^3 - n is always divisible by 6.']
      ],
      choice: ['Which argument proves that n^2 + n is even for every integer n?', ['n^2 + n = n(n + 1), and one of two consecutive integers is even', 'Test n = 1, 2 and 3 and see that all give even answers', 'n^2 is always even', 'n + 1 is always even'], 0, 'Factorising as n(n + 1) shows the product of two consecutive integers, one of which must be even. Testing examples alone is not a proof.'],
      written: {
        p: 'Prove that the sum of two consecutive odd numbers is always divisible by 4. Use general algebraic forms.',
        kp: [
          ['let consecutive odd numbers be 2n + 1 and 2n + 3', ['2n + 1', '2n + 3', 'consecutive odd']],
          ['add to get 4n + 4', ['4n + 4', 'sum = 4n + 4', '2n + 1 + 2n + 3']],
          ['factorise as 4(n + 1) and conclude divisible by 4', ['4(n + 1)', 'multiple of 4', 'divisible by 4']]
        ],
        min: 2,
        model: 'Let the consecutive odd numbers be 2n + 1 and 2n + 3. Their sum is (2n + 1) + (2n + 3) = 4n + 4 = 4(n + 1). This is 4 times an integer, so the sum is always divisible by 4.',
        w: 'Use 2n + 1 and 2n + 3, add them, then factor out 4.',
        h: 'Two consecutive odd numbers differ by 2, so use 2n + 1 and 2n + 3.'
      }
    }
  ];
});
