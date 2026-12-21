/* Edexcel IGCSE Mathematics A (4MA1) Higher course data: Algebra and equations (2.1-2.4, 2.6-2.8). */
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
      id: 'algebraic-notation-expressions', sec: 'algebra', sp: '2.1', diff: 'foundation', higherOnly: false,
      title: 'Algebraic notation, vocabulary and collecting like terms',
      summary: 'Use terms, coefficients and constants correctly, and simplify expressions by collecting like terms.',
      teach: 'Algebra uses letters to stand for numbers. A term is a number, a letter or a product of them, such as 5x or -3y^2. The coefficient is the number multiplying the letter, including its sign. A constant term has no letter. Like terms have exactly the same letters and powers, so 4x and -7x are like terms, but 4x and 4x^2 are not. To simplify an expression, add or subtract the coefficients of like terms and keep the letters unchanged. An expression has no equals sign; an equation says two expressions are equal.',
      examples: [
        'Simplify 5x + 3x - 2. The terms 5x and 3x are like terms, so add the coefficients: 5x + 3x = 8x. The constant -2 stays separate. Answer: 8x - 2.',
        'Simplify 4a^2 + 3a - 2a^2 + 7a. Group like terms: 4a^2 - 2a^2 = 2a^2 and 3a + 7a = 10a. Answer: 2a^2 + 10a.',
        'In 7x^2 - 4x + 9, the coefficient of x^2 is 7, the coefficient of x is -4 and the constant term is 9. Keep the minus sign with the term that follows it.'
      ],
      terms: [
        ['term', 'A number, letter or product of numbers and letters, such as 5x or -3y^2.'],
        ['coefficient', 'The number multiplying a letter in a term, including its sign.'],
        ['like terms', 'Terms with exactly the same letters and powers, which can be added or subtracted.'],
        ['constant term', 'A term with no letter, such as the +9 in 7x^2 - 4x + 9.']
      ],
      facts: [
        ['What is the coefficient of x in 7x^2 - 4x + 9?', '-4', 'The term -4x has coefficient -4. Include the minus sign.', 'Look at the number directly in front of x.'],
        ['Simplify 6x + 5x - 3.', '11x-3;11x - 3', '6x + 5x = 11x, and the constant -3 stays separate.', 'Collect only the like terms in x.'],
        ['Simplify 8a - 3a + 4.', '5a+4;5a + 4', '8a - 3a = 5a, so the expression is 5a + 4.', 'Subtract the coefficients of a.'],
        ['Simplify 3y^2 + 2y - y^2 + 5y.', '2y^2+7y;2y^2 + 7y', '3y^2 - y^2 = 2y^2 and 2y + 5y = 7y.', 'Keep y^2 terms and y terms separate.']
      ],
      calcs: [
        ['Evaluate 4x^2 - 2x + 5 when x = 3.', 35, '4(3)^2 - 2(3) + 5 = 36 - 6 + 5 = 35.', 0.001, '35', 'Work out the square first.'],
        ['Evaluate 3(2a + 4) - a when a = 5.', 37, '3(2 x 5 + 4) - 5 = 3(14) - 5 = 42 - 5 = 37.', 0.001, '37', 'Evaluate the bracket before multiplying.']
      ],
      choice: ['Simplify 5p - 2q + 3p + q.', ['8p - q', '8p - 3q', '2p - q', '8p + 3q'], 0, '5p + 3p = 8p and -2q + q = -q, so the answer is 8p - q.', 'Collect p terms and q terms separately.'],
      written: {
        p: 'Explain what like terms are, then simplify 6x^2 + 4x - 2x^2 + 3 - x. Show your working.',
        kp: [
          ['like terms have the same letters and powers', ['same letters', 'same powers', 'same letter', 'exactly the same']],
          ['collects x^2 terms to get 4x^2', ['4x^2', '4x²', '6x^2 - 2x^2']],
          ['collects x terms to get 3x', ['3x', '4x - x']],
          ['gives simplified answer 4x^2 + 3x + 3', ['4x^2+3x+3', '4x^2 + 3x + 3', '4x² + 3x + 3']]
        ],
        min: 3,
        model: 'Like terms have the same letters and powers. 6x^2 - 2x^2 = 4x^2 and 4x - x = 3x, and the constant is +3. The simplified expression is 4x^2 + 3x + 3.',
        w: 'Like terms are grouped: the x^2 terms give 4x^2, the x terms give 3x, and the constant 3 remains.',
        h: 'Underline the x^2 terms, the x terms and the constants in different ways.'
      }
    },
    {
      id: 'writing-formulae-from-context', sec: 'algebra', sp: '2.1', diff: 'core', higherOnly: false,
      title: 'Writing expressions and formulae from words and contexts',
      summary: 'Translate word problems and patterns into algebra, choosing clear variables and writing a formula.',
      teach: 'A variable is a letter that stands for a quantity that can change. A formula is an equation that connects quantities, such as C = 3 + 2n for a cost with a fixed charge of 3 and 2 per item. Read the words carefully: sum means add, difference means subtract, product means multiply and quotient means divide. Use brackets when a whole expression is multiplied or divided, for example 2(n + 5) not 2n + 5. Define each letter you invent before using it.',
      examples: [
        'A taxi charges £3 plus £2 per mile. For m miles the fare is C = 3 + 2m. The fixed £3 is added once and the £2m depends on the number of miles.',
        'A rectangle has width w cm and length 3 cm more than its width, so length = w + 3. Its perimeter is P = 2(w + w + 3) = 2(2w + 3) = 4w + 6 cm.',
        'A number n is doubled and then 5 is added. Doubling gives 2n, and adding 5 gives the expression 2n + 5.'
      ],
      terms: [
        ['variable', 'A letter or symbol that stands for a quantity that can change.'],
        ['formula', 'An equation that connects two or more quantities, such as C = 3 + 2m.'],
        ['expression', 'A combination of numbers, variables and operations with no equals sign.'],
        ['bracket', 'A grouping symbol that shows which part of an expression is treated as one quantity.']
      ],
      facts: [
        ['Write an expression for a number n doubled and then 5 added.', '2n+5;2n + 5;5+2n', 'Doubling n gives 2n; adding 5 gives 2n + 5.', 'Multiply n by 2 first, then add 5.'],
        ['A square has side length s. Write its perimeter.', '4s', 'A square has four equal sides, so the perimeter is s + s + s + s = 4s.', 'Perimeter is the total distance around the shape.'],
        ['A number is x. Write an expression for 3 less than twice the number.', '2x-3;2x - 3', 'Twice the number is 2x, and 3 less means subtract 3.', 'Twice means multiply by 2.'],
        ['If x = 3y - 2, what is x when y = 4?', '10', 'x = 3(4) - 2 = 12 - 2 = 10.', 'Substitute y = 4 into the formula.']
      ],
      calcs: [
        ['A rectangle has width 5 cm and length 3 cm more than its width. Work out its perimeter in cm.', 26, 'Length = 5 + 3 = 8 cm, so perimeter = 2(5 + 8) = 26 cm.', 0.001, '26', 'Find the length first, then add all four sides.'],
        ['Pens cost 80p each. Work out the cost in pounds of 12 pens.', 9.6, '12 x £0.80 = £9.60, which is 9.6 pounds.', 0.001, '£9.60', 'Convert 80p to pounds before multiplying.']
      ],
      choice: ['A book costs £6.50 and postage is £2. Which formula gives the total cost C in pounds for n books?', ['C = 6.5n + 2', 'C = 6.5 + 2n', 'C = 8.5n', 'C = 6.5n - 2'], 0, 'Each book costs 6.5n pounds and postage adds 2 once, so C = 6.5n + 2.', 'The postage is a single fixed charge.'],
      written: {
        p: 'A rectangle has width w cm. Its length is 1 cm more than twice its width. Write a simplified formula for its perimeter P in cm.',
        kp: [
          ['writes length as 2w + 1', ['2w+1', '2w + 1', 'length = 2w + 1']],
          ['uses perimeter = 2(width + length)', ['2(w', '2(w + 2w + 1)', '2 x (w + 2w + 1)', 'sum of all four sides']],
          ['simplifies to P = 6w + 2', ['6w+2', '6w + 2', 'P = 6w + 2']]
        ],
        min: 2,
        model: 'Length = 2w + 1 cm. Perimeter P = 2(w + 2w + 1) = 2(3w + 1) = 6w + 2 cm.',
        w: 'The length is 2w + 1, and the perimeter adds the width and length then doubles.',
        h: 'Write the length first, then use P = 2(width + length).'
      }
    },
    {
      id: 'expanding-triple-brackets', sec: 'algebra', sp: '2.2', diff: 'core', higherOnly: false,
      title: 'Expanding double and triple brackets',
      summary: 'Multiply out single, double and triple brackets accurately, then collect like terms.',
      teach: 'Expanding means multiplying out brackets. For a single bracket, multiply the outside term by every term inside: 3x(2x - 5) = 6x^2 - 15x. For two brackets, multiply every term in the first by every term in the second (FOIL): (x + 4)(x - 3) = x^2 - 3x + 4x - 12 = x^2 + x - 12. For three brackets, expand two of them first, simplify, then multiply the result by the third bracket. Check signs carefully: a negative times a negative is positive.',
      examples: [
        'Expand (x + 4)(x - 3). Multiply: x^2 - 3x + 4x - 12, then collect like terms to get x^2 + x - 12.',
        'Expand (x + 2)(x - 3)(x + 1). First (x + 2)(x - 3) = x^2 - x - 6. Then multiply by (x + 1): x^3 + x^2 - x^2 - x - 6x - 6 = x^3 - 7x - 6.',
        'Expand (2x - 1)(x + 4). Multiply: 2x^2 + 8x - x - 4 = 2x^2 + 7x - 4.'
      ],
      terms: [
        ['expand', 'Multiply out brackets to write an expression as a sum of terms.'],
        ['binomial', 'An expression with two terms, such as x + 4 or 2x - 1.'],
        ['like terms', 'Terms that have exactly the same letters and powers and can be collected.'],
        ['distributive law', 'a(b + c) = ab + ac: multiply the outside term by every term inside the bracket.']
      ],
      facts: [
        ['Expand (x + 5)(x + 2).', 'x^2+7x+10;x²+7x+10', 'x^2 + 2x + 5x + 10 = x^2 + 7x + 10.', 'Multiply every term in the first bracket by every term in the second.'],
        ['Expand (x - 4)^2.', 'x^2-8x+16;x²-8x+16', '(x - 4)(x - 4) = x^2 - 4x - 4x + 16 = x^2 - 8x + 16.', 'Write the square as two identical brackets first.'],
        ['Expand (2x + 1)(x - 3).', '2x^2-5x-3;2x²-5x-3', '2x^2 - 6x + x - 3 = 2x^2 - 5x - 3.', 'Watch the sign on -3 times +1.'],
        ['Expand (x + 1)(x + 2)(x + 3).', 'x^3+6x^2+11x+6;x³+6x²+11x+6', 'First (x + 1)(x + 2) = x^2 + 3x + 2. Multiplying by (x + 3) gives x^3 + 6x^2 + 11x + 6.', 'Expand the first two brackets, then multiply by the third.']
      ],
      calcs: [
        ['Evaluate (x + 3)(x - 2) when x = 4.', 14, '(4 + 3)(4 - 2) = 7 x 2 = 14.', 0.001, '14', 'Substitute x = 4 into each bracket first.'],
        ['Evaluate (x + 1)(x + 2)(x + 3) when x = 2.', 60, '(2 + 1)(2 + 2)(2 + 3) = 3 x 4 x 5 = 60.', 0.001, '60', 'Work out each bracket, then multiply the three values.']
      ],
      choice: ['Expand (x - 3)(x + 5).', ['x^2 + 2x - 15', 'x^2 - 2x - 15', 'x^2 + 8x - 15', 'x^2 - 8x - 15'], 0, 'x^2 + 5x - 3x - 15 = x^2 + 2x - 15.', 'The middle terms are +5x and -3x.'],
      written: {
        p: 'Expand and simplify (2x - 1)(x + 4)(x - 2). Show all your working.',
        kp: [
          ['expands first two brackets to 2x^2 + 7x - 4', ['2x^2 + 7x - 4', '2x^2+7x-4', '2x² + 7x - 4']],
          ['multiplies by (x - 2) to give 2x^3 + 3x^2 - 18x + 8', ['2x^3 + 3x^2 - 18x + 8', '2x^3+3x^2-18x+8', '2x³ + 3x² - 18x + 8']],
          ['collects like terms correctly', ['3x^2', '-18x', '+8', 'collect like terms']]
        ],
        min: 2,
        model: '(2x - 1)(x + 4) = 2x^2 + 8x - x - 4 = 2x^2 + 7x - 4. Then (2x^2 + 7x - 4)(x - 2) = 2x^3 - 4x^2 + 7x^2 - 14x - 4x + 8 = 2x^3 + 3x^2 - 18x + 8.',
        w: 'Expand two brackets first, then multiply every term by each term in the third bracket and collect like terms.',
        h: 'Take (2x - 1)(x + 4) first; you should get three terms before the final expansion.'
      }
    },
    {
      id: 'factorising-harder-quadratics', sec: 'algebra', sp: '2.2', diff: 'core', higherOnly: false,
      title: 'Factorising harder quadratics',
      summary: 'Factorise using a highest common factor, the difference of two squares, and monic or non-monic quadratics.',
      teach: 'Factorising writes an expression as a product of brackets. Always take out the highest common factor (HCF) first: 3x^2 - 12x = 3x(x - 4). A difference of two squares a^2 - b^2 factorises as (a - b)(a + b), so x^2 - 49 = (x - 7)(x + 7). For x^2 + bx + c, find two numbers with product c and sum b. For ax^2 + bx + c with a not 1, split the middle term or use trial and check, then check by expanding.',
      examples: [
        'Factorise 3x^2 - 12x. The HCF of 3x^2 and 12x is 3x, so the answer is 3x(x - 4). Check: 3x(x - 4) = 3x^2 - 12x.',
        'Factorise x^2 - 81. This is a difference of two squares: x^2 - 9^2 = (x - 9)(x + 9).',
        'Factorise 2x^2 + 7x + 3. Look for factors of 2 x 3 = 6 that add to 7: 6 and 1. Split 7x into 6x + x, then 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3).'
      ],
      terms: [
        ['factorise', 'Write an expression as a product of factors, usually brackets.'],
        ['highest common factor', 'The largest expression that divides exactly into every term.'],
        ['difference of two squares', 'a^2 - b^2 = (a - b)(a + b).'],
        ['quadratic expression', 'An expression of the form ax^2 + bx + c with a not zero.']
      ],
      facts: [
        ['Factorise 5x^2 - 20x.', '5x(x-4);5x(x - 4)', 'The HCF is 5x, so 5x^2 - 20x = 5x(x - 4).', 'Take out the highest common factor from both terms.'],
        ['Factorise x^2 - 81.', '(x-9)(x+9);(x+9)(x-9)', 'This is a difference of two squares: x^2 - 9^2 = (x - 9)(x + 9).', '81 is 9 squared.'],
        ['Factorise x^2 + 7x + 12.', '(x+3)(x+4);(x+4)(x+3)', '3 x 4 = 12 and 3 + 4 = 7, so (x + 3)(x + 4).', 'Find two numbers that multiply to 12 and add to 7.'],
        ['Factorise 2x^2 + 5x + 2.', '(2x+1)(x+2);(x+2)(2x+1)', '2x^2 + 4x + x + 2 = 2x(x + 2) + 1(x + 2) = (2x + 1)(x + 2).', 'Split 5x into 4x + x.']
      ],
      calcs: [
        ['Find the positive solution of x^2 - 144 = 0.', 12, 'x^2 = 144, so x = 12 or -12. The positive solution is 12.', 0.001, '12', 'Take the positive square root of 144.'],
        ['Find the greater solution of x^2 + 6x + 8 = 0.', -2, '(x + 4)(x + 2) = 0 gives x = -4 or x = -2. The greater solution is -2.', 0.001, '-2', 'Factorise first; the greater of the two negative roots is closer to zero.']
      ],
      choice: ['Factorise 3x^2 - 11x - 4.', ['(3x + 1)(x - 4)', '(3x - 1)(x + 4)', '(3x + 4)(x - 1)', '(3x - 4)(x + 1)'], 0, '3x^2 - 12x + x - 4 = 3x(x - 4) + 1(x - 4) = (3x + 1)(x - 4).', 'Try factors of 3x^2 and -4, then check the middle term.'],
      written: {
        p: 'Factorise fully 2x^2 - 8. Explain each step.',
        kp: [
          ['takes out the common factor 2', ['2(x^2 - 4)', '2(x² - 4)', 'common factor 2', 'HCF is 2']],
          ['recognises x^2 - 4 as a difference of two squares', ['difference of two squares', '(x - 2)(x + 2)', '(x+2)(x-2)', 'x^2 - 2^2']],
          ['gives final answer 2(x - 2)(x + 2)', ['2(x-2)(x+2)', '2(x - 2)(x + 2)', '2(x+2)(x-2)']]
        ],
        min: 2,
        model: 'Take out the common factor 2: 2x^2 - 8 = 2(x^2 - 4). Inside the bracket x^2 - 4 is a difference of two squares, so it factorises to (x - 2)(x + 2). Final answer: 2(x - 2)(x + 2).',
        w: 'Always take out a common factor first, then factorise the difference of two squares fully.',
        h: 'Start by dividing both terms by 2.'
      }
    },
    {
      id: 'completing-the-square', sec: 'algebra', sp: '2.2', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Completing the square and the vertex of a quadratic',
      summary: 'Rewrite a quadratic in completed-square form and use it to read off the vertex, minimum or maximum value.',
      teach: 'Completing the square rewrites x^2 + bx + c as (x + b/2)^2 + d. Write the bracket (x + b/2)^2, then subtract (b/2)^2 so the expression is unchanged: x^2 + bx + c = (x + b/2)^2 - (b/2)^2 + c. The graph of y = (x + p)^2 + q is the standard parabola shifted p units left and q units up, so its vertex is (-p, q). If the coefficient of x^2 is not 1, first factor it out of the x terms, complete the square inside the bracket and then multiply back. The completed-square form tells you the minimum value q when the bracket is zero, or the maximum if the x^2 coefficient is negative.',
      examples: [
        'Complete the square for x^2 + 6x + 5. Half of 6 is 3, so start with (x + 3)^2. Expand it: (x + 3)(x + 3) = x^2 + 3x + 3x + 9 = x^2 + 6x + 9. The 9 comes from 3^2. Subtract 9 and add 5: (x + 3)^2 - 9 + 5 = (x + 3)^2 - 4. The vertex is (-3, -4).',
        'Complete the square for x^2 - 8x + 11. Half of -8 is -4, so (x - 4)^2 = x^2 - 8x + 16. Subtract 16 and add 11: (x - 4)^2 - 5. The minimum value is -5 when x = 4.',
        'Complete the square for 2x^2 + 12x + 7. Take out 2 from the x terms: 2(x^2 + 6x) + 7 = 2[(x + 3)^2 - 9] + 7 = 2(x + 3)^2 - 18 + 7 = 2(x + 3)^2 - 11. The vertex is (-3, -11).',
        'Solve x^2 + 4x - 1 = 0 by completing the square. x^2 + 4x = 1, so (x + 2)^2 - 4 = 1, giving (x + 2)^2 = 5. Hence x + 2 = ±sqrt(5), so x = -2 ± sqrt(5).'
      ],
      analogy: 'Completing the square is like finding the centre of a square picture: (x + p)^2 is a perfect square centred at x = -p, and the constant q tells you how far the whole graph is lifted or dropped.',
      formal: 'For x^2 + bx + c: halve b to get b/2; write (x + b/2)^2; subtract (b/2)^2 and add c; simplify the constant. Vertex = (-b/2, c - (b/2)^2).',
      faded: {
        prompt: 'Complete the square for x^2 - 12x + 20 and state its minimum value.',
        steps: ['Half of -12 is -6, so start with (x - 6)^2.', '(x - 6)^2 = x^2 - 12x + 36, so subtract 36 and add 20.', 'The constant is 20 - 36 = -16, so the form is (x - 6)^2 - 16.'],
        answer: '(x-6)^2-16', accept: ['(x-6)^2-16', '(x - 6)^2 - 16', '(x-6)²-16'],
        hint: 'Square half of -12 to find the number to subtract.',
        why: 'Half of -12 is -6, and (-6)^2 = 36, so subtract 36 and add 20 to get -16.'
      },
      misconception: 'maths-completing-square',
      reteach: 'Use (x + b/2)^2 - (b/2)^2 + c. Halve b carefully, keep the sign inside the bracket, and subtract the square of that half before adding c.',
      teachBack: [
        'To complete the square on x^2 + bx + c, write (x + b/2)^2 minus (b/2)^2 plus c.',
        'The vertex of y = (x + p)^2 + q is (-p, q).',
        'When the coefficient of x^2 is not 1, factor it out of the x terms before completing the square and multiply it back afterwards.'
      ],
      terms: [
        ['completing the square', 'Rewriting a quadratic as (x + p)^2 + q, or a multiple of that form.'],
        ['vertex', 'The turning point of a parabola, where the curve reaches its minimum or maximum value.'],
        ['minimum value', 'The lowest y-value of a quadratic graph with a positive x^2 coefficient.'],
        ['perfect square', 'An expression such as (x + p)^2 that is the square of a bracket.']
      ],
      facts: [
        ['Write x^2 + 10x + 21 in completed-square form.', '(x+5)^2-4;(x + 5)^2 - 4;(x+5)²-4', 'Half of 10 is 5, so (x + 5)^2 - 25 + 21 = (x + 5)^2 - 4.', 'Halve 10 and subtract 5^2.'],
        ['What is the minimum value of x^2 - 6x + 11?', '2', 'x^2 - 6x + 11 = (x - 3)^2 + 2, so the minimum value is 2 when x = 3.', 'Complete the square first and read the constant.'],
        ['What are the coordinates of the vertex of y = (x - 4)^2 - 9?', '(4,-9);(4, -9)', 'The bracket is zero at x = 4, and then y = -9, so the vertex is (4, -9).', 'Set the bracket equal to zero to find x.'],
        ['Solve (x + 3)^2 = 16.', 'x=1 or x=-7;1,-7;-7,1', 'x + 3 = 4 gives x = 1, and x + 3 = -4 gives x = -7.', 'Take both the positive and negative square roots.']
      ],
      calcs: [
        ['What is the minimum value of x^2 + 8x + 3?', -13, 'x^2 + 8x + 3 = (x + 4)^2 - 16 + 3 = (x + 4)^2 - 13, so the minimum value is -13.', 0.001, '-13', 'Complete the square and read the constant term.'],
        ['Find the greater solution of x^2 - 4x - 12 = 0 by completing the square.', 6, '(x - 2)^2 - 4 - 12 = 0, so (x - 2)^2 = 16, giving x = 6 or x = -2. The greater solution is 6.', 0.001, '6', 'Rewrite as (x - 2)^2 = 16 and take the positive square root for the larger root.']
      ],
      choice: ['Which is x^2 - 10x + 7 in completed-square form?', ['(x - 5)^2 - 18', '(x - 5)^2 - 32', '(x + 5)^2 - 18', '(x - 10)^2 - 93'], 0, 'Half of -10 is -5, and (-5)^2 = 25. So (x - 5)^2 - 25 + 7 = (x - 5)^2 - 18.', 'Halve -10 and subtract the square of the half.'],
      written: {
        p: 'Complete the square for x^2 + 8x + 1 and state the minimum value of the expression.',
        kp: [
          ['writes (x + 4)^2', ['(x + 4)^2', '(x+4)^2', '(x + 4)²']],
          ['subtracts 16 and adds 1 to get (x + 4)^2 - 15', ['(x + 4)^2 - 15', '(x+4)^2-15', '-15']],
          ['states minimum value -15', ['minimum', 'minimum value', '-15', 'when x = -4']]
        ],
        min: 2,
        model: 'Half of 8 is 4, so x^2 + 8x + 1 = (x + 4)^2 - 16 + 1 = (x + 4)^2 - 15. The bracket is never negative, so the minimum value is -15 (when x = -4).',
        w: 'Halve 8, square it, subtract it and add 1. The constant is the minimum value.',
        h: 'Use (x + 4)^2 = x^2 + 8x + 16 and adjust the constant.'
      }
    },
    {
      id: 'algebraic-fractions-simplify', sec: 'algebra', sp: '2.2', diff: 'stretch', higherOnly: true,
      title: 'Simplifying algebraic fractions',
      summary: 'Factorise numerators and denominators so common factors can be cancelled, noting excluded values.',
      teach: 'An algebraic fraction has a letter in the numerator, denominator or both. To simplify, factorise the numerator and denominator fully, then cancel any common factor that appears on both. For example (x^2 - 9)/(x + 3) = (x - 3)(x + 3)/(x + 3) = x - 3, provided x is not -3 because the original denominator would be zero. You can only cancel factors that multiply the whole numerator and denominator, never individual terms added or subtracted. Always check whether a common factor can be taken out first.',
      examples: [
        'Simplify (2x + 6)/2. Factorise the numerator: 2(x + 3)/2 = x + 3.',
        'Simplify (x^2 - 9)/(x + 3). Factorise x^2 - 9 = (x - 3)(x + 3). Cancel the common factor (x + 3): answer x - 3.',
        'Simplify (x^2 + 5x)/(x^2 + 3x). Factorise top and bottom: x(x + 5)/[x(x + 3)]. Cancel x to get (x + 5)/(x + 3), x not 0.'
      ],
      terms: [
        ['algebraic fraction', 'A fraction whose numerator, denominator or both contain letters.'],
        ['cancel', 'Divide a factor from both the numerator and the denominator of a fraction.'],
        ['common factor', 'A factor that divides exactly into every term of an expression.'],
        ['excluded value', 'A value of the variable that makes a denominator zero and must be avoided.']
      ],
      facts: [
        ['Simplify (3x + 9)/3.', 'x+3', '3x + 9 = 3(x + 3), so dividing by 3 gives x + 3.', 'Take out the common factor 3 on top.'],
        ['Simplify (x^2 - 25)/(x - 5).', 'x+5', 'x^2 - 25 = (x - 5)(x + 5); cancel (x - 5) to get x + 5.', 'Factorise the difference of two squares.'],
        ['Simplify (x^2 + 4x)/(2x).', '(x+4)/2;(x + 4)/2', 'x^2 + 4x = x(x + 4), so dividing by 2x gives (x + 4)/2.', 'Take out x from the numerator and cancel it with the x below.'],
        ['Simplify (x^2 + 2x)/(x^2 + 3x).', '(x+2)/(x+3);(x + 2)/(x + 3)', 'Factorise: x(x + 2)/[x(x + 3)]. Cancel x to get (x + 2)/(x + 3).', 'Factorise both numerator and denominator first.']
      ],
      calcs: [
        ['Find the value of (x^2 - 16)/(x - 4) when x = 7.', 11, 'The fraction simplifies to x + 4, so at x = 7 the value is 11.', 0.001, '11', 'Simplify first, then substitute x = 7.'],
        ['Find the value of (2x^2 + 6x)/(2x) when x = 4.', 7, 'Simplify to x + 3, so at x = 4 the value is 7.', 0.001, '7', 'Factorise 2x from the numerator before substituting.']
      ],
      choice: ['Simplify (x^2 - 4x)/(x^2 - 16).', ['x/(x + 4)', '(x - 4)/(x + 4)', 'x/(x - 4)', '1'], 0, 'x^2 - 4x = x(x - 4) and x^2 - 16 = (x - 4)(x + 4). Cancelling (x - 4) gives x/(x + 4).', 'Factorise both parts, then cancel the common bracket.'],
      written: {
        p: 'Simplify (x^2 - 3x)/(x^2 - 9). Show your factorising and state any excluded values of x.',
        kp: [
          ['factorises numerator as x(x - 3)', ['x(x - 3)', 'x(x-3)', 'x(x − 3)']],
          ['factorises denominator as (x - 3)(x + 3)', ['(x - 3)(x + 3)', '(x-3)(x+3)', '(x + 3)(x - 3)']],
          ['cancels to get x/(x + 3)', ['x/(x + 3)', 'x/(x+3)']],
          ['states x is not 3 or -3 (denominator cannot be zero)', ['x ≠ 3', 'x is not 3', 'x ≠ -3', 'x not -3', 'x cannot be 3', 'excluded']]
        ],
        min: 2,
        model: 'x^2 - 3x = x(x - 3) and x^2 - 9 = (x - 3)(x + 3). Cancelling the common factor (x - 3) gives x/(x + 3). The original denominator is zero when x = 3 or x = -3, so x is not 3 or -3.',
        w: 'Factorise both parts, cancel the common bracket, and remember the original denominator cannot be zero.',
        h: 'Take out x on top and use the difference of two squares below.'
      }
    },
    {
      id: 'algebraic-fractions-add-subtract', sec: 'algebra', sp: '2.2', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Adding, subtracting, multiplying and dividing algebraic fractions',
      summary: 'Use common denominators to add or subtract algebraic fractions, and factorise to simplify the result.',
      teach: 'Algebraic fractions follow the same rules as numerical fractions. To add or subtract, first write each fraction with a common denominator, usually the product of the two denominators or their lowest common multiple. Multiply the numerator and denominator of each fraction by the missing factor, combine the numerators over the single denominator, then expand and simplify the numerator. For multiplication, cancel any common factors before multiplying numerators and denominators. For division, multiply by the reciprocal of the second fraction. Always factorise quadratics first so that common factors become visible, and leave the final answer in a single, fully simplified fraction.',
      examples: [
        'Simplify 1/x + 1/(x + 1). The common denominator is x(x + 1). The first fraction becomes (x + 1)/[x(x + 1)] and the second becomes x/[x(x + 1)]. Adding gives (2x + 1)/[x(x + 1)].',
        'Simplify 2/(x - 1) - 1/(x + 2). The common denominator is (x - 1)(x + 2). The numerator is 2(x + 2) - 1(x - 1) = 2x + 4 - x + 1 = x + 5. Answer: (x + 5)/[(x - 1)(x + 2)].',
        'Simplify x/(x + 2) divided by 2x/(x + 3). Multiply by the reciprocal: x/(x + 2) x (x + 3)/(2x) = (x + 3)/(2(x + 2)).',
        'Simplify x^2/(x + 1) - x/(x + 1). Both fractions already share a denominator, so subtract the numerators: (x^2 - x)/(x + 1) = x(x - 1)/(x + 1).'
      ],
      analogy: 'Adding algebraic fractions is like adding fractions with different cake sizes: you must first cut both into the same size pieces (a common denominator) before you can count them together.',
      formal: 'For a/b ± c/d: rewrite as ad/(bd) ± bc/(bd), combine (ad ± bc)/(bd), expand the numerator, then factorise and cancel any common factor with the denominator.',
      faded: {
        prompt: 'Write 1/(x + 1) + 1/(x + 2) as a single simplified fraction.',
        steps: ['The common denominator is (x + 1)(x + 2).', 'Rewrite each fraction: (x + 2)/[(x + 1)(x + 2)] + (x + 1)/[(x + 1)(x + 2)].', 'Add the numerators: (x + 2) + (x + 1) = 2x + 3.'],
        answer: '(2x+3)/((x+1)(x+2))', accept: ['(2x+3)/((x+1)(x+2))', '(2x+3)/((x+2)(x+1))', '(2x + 3)/((x + 1)(x + 2))'],
        hint: 'Multiply each numerator by the denominator of the other fraction.',
        why: 'Each numerator must be multiplied by the other denominator; adding gives 2x + 3 over the common denominator.'
      },
      misconception: 'maths-sign-error',
      reteach: 'Write every fraction over the same denominator first. When subtracting, put brackets around the whole second numerator so every term changes sign correctly.',
      teachBack: [
        'To add or subtract algebraic fractions, rewrite each over a common denominator before combining numerators.',
        'When subtracting, bracket the second numerator to avoid sign mistakes.',
        'To divide by an algebraic fraction, multiply by its reciprocal and cancel common factors.'
      ],
      terms: [
        ['common denominator', 'A single denominator that is a multiple of each denominator being added or subtracted.'],
        ['numerator', 'The top part of a fraction.'],
        ['reciprocal', 'The fraction turned upside down; dividing by a fraction is the same as multiplying by its reciprocal.'],
        ['equivalent fraction', 'A fraction with the same value, obtained by multiplying numerator and denominator by the same factor.']
      ],
      facts: [
        ['Write 1/x + 1/y as a single fraction.', '(x+y)/xy;(y+x)/xy', 'The common denominator is xy, giving y/(xy) + x/(xy) = (x + y)/(xy).', 'Multiply each numerator by the other denominator.'],
        ['Simplify 2/(x + 1) + 3/(x + 1).', '5/(x+1)', 'The denominators are the same, so add numerators: 2 + 3 = 5, giving 5/(x + 1).', 'Add only the numerators when denominators match.'],
        ['Simplify 1/(x - 1) - 1/x.', '1/(x(x-1));1/(x(x - 1))', 'Common denominator x(x - 1): x/[x(x - 1)] - (x - 1)/[x(x - 1)] = 1/[x(x - 1)].', 'Use x(x - 1) as the common denominator and bracket the second numerator.'],
        ['Simplify x/2 + x/3.', '5x/6', 'Common denominator 6: 3x/6 + 2x/6 = 5x/6.', 'Write both fractions over 6.']
      ],
      calcs: [
        ['Find the value of 1/x + 1/y when x = 2 and y = 6. Give your answer as a fraction or decimal.', 0.6666667, '1/2 + 1/6 = 3/6 + 1/6 = 4/6 = 2/3, which is 0.666... .', 0.001, '2/3', 'Use a common denominator of 6.'],
        ['Find the value of x/(x + 1) + 1/(x + 1) when x = 5.', 1, 'The numerator is x + 1 = 6 over denominator x + 1 = 6, so the value is 1.', 0.001, '1', 'Add the numerators first, then substitute x = 5.']
      ],
      choice: ['Simplify 2/(x + 2) + 3/(x - 2).', ['(5x + 2)/((x + 2)(x - 2))', '(5x - 2)/((x + 2)(x - 2))', '(5x + 2)/(x^2 + 4)', '(5x - 2)/(x^2 - 4)'], 0, 'Numerator: 2(x - 2) + 3(x + 2) = 2x - 4 + 3x + 6 = 5x + 2. Denominator: (x + 2)(x - 2).', 'Expand 2(x - 2) + 3(x + 2) carefully.'],
      written: {
        p: 'Simplify 3/(x + 2) - 2/(x - 1) as a single fraction. Show your working.',
        kp: [
          ['uses common denominator (x + 2)(x - 1)', ['(x + 2)(x - 1)', '(x+2)(x-1)', 'common denominator']],
          ['writes numerator 3(x - 1) - 2(x + 2)', ['3(x - 1) - 2(x + 2)', '3(x-1)-2(x+2)', '3x - 3 - 2x - 4']],
          ['simplifies numerator to x - 7', ['x - 7', 'x-7']],
          ['gives final fraction (x - 7)/((x + 2)(x - 1))', ['(x - 7)/((x + 2)(x - 1))', '(x-7)/((x+2)(x-1))', '(x-7)/((x-1)(x+2))']]
        ],
        min: 3,
        model: 'The common denominator is (x + 2)(x - 1). The numerator is 3(x - 1) - 2(x + 2) = 3x - 3 - 2x - 4 = x - 7. So the answer is (x - 7)/((x + 2)(x - 1)).',
        w: 'Rewrite over the common denominator, bracket the second numerator before subtracting, and simplify.',
        h: 'Multiply the first numerator by (x - 1) and the second by (x + 2).'
      }
    },
    {
      id: 'algebraic-proof-identities', sec: 'algebra', sp: '2.2', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Algebraic proof and identities',
      summary: 'Prove identities and number properties by expanding, simplifying and explaining why the result is always true.',
      teach: 'A proof starts from a general expression, not a single example. Use letters for unknown numbers: n for any integer, 2n for an even number, 2n + 1 for an odd number, and n + 1, n + 2 for consecutive integers. Show every algebraic step clearly from one side to the other. For an identity, expand both sides separately until they are identical, then conclude. For a number property, rearrange the expression into the required form, for example 2(2n + 1) for an odd multiple or 8n for a multiple of 8, and state why the form proves the claim. Never prove a general statement by testing a few numbers alone.',
      examples: [
        'Prove (x + 3)^2 - (x - 3)^2 is identical to 12x. Expand: (x^2 + 6x + 9) - (x^2 - 6x + 9) = x^2 + 6x + 9 - x^2 + 6x - 9 = 12x. Both sides are equal for every x, so the identity holds.',
        'Prove the sum of three consecutive integers is a multiple of 3. Let the integers be n, n + 1 and n + 2. Their sum is 3n + 3 = 3(n + 1), which is 3 times an integer, so it is always a multiple of 3.',
        'Prove (2n + 1)^2 - (2n - 1)^2 is divisible by 8. Expand: (4n^2 + 4n + 1) - (4n^2 - 4n + 1) = 8n. Since 8n = 8 x n, the result is always a multiple of 8.',
        'Prove that the product of two consecutive integers is always even. Let the integers be n and n + 1. One of them is even, so n(n + 1) is divisible by 2.'
      ],
      analogy: 'A proof is like a chain of stepping stones: each algebraic line must follow logically from the one before, and the final expression is the bank you reach for every possible starting number.',
      formal: 'Define the general form: n for an integer, 2n for an even integer, 2n + 1 for an odd integer. Expand carefully, simplify, factorise into the required form (for example 4(n + 2) or 2n - 1), and state the conclusion.',
      faded: {
        prompt: 'Prove that (n + 3)^2 - (n + 1)^2 is always a multiple of 4.',
        steps: ['Expand: (n^2 + 6n + 9) - (n^2 + 2n + 1).', 'Simplify: n^2 + 6n + 9 - n^2 - 2n - 1 = 4n + 8.', 'Factorise: 4n + 8 = 4(n + 2).'],
        answer: '4(n+2)', accept: ['4(n+2)', '4(n + 2)', '4n+8'],
        hint: 'Square both brackets, subtract, then take out the common factor 4.',
        why: '4(n + 2) is 4 times an integer, so the expression is always a multiple of 4.'
      },
      misconception: 'maths-sign-error',
      reteach: 'Put brackets around the whole second expression before subtracting so every sign changes. Expand every square as (a + b)^2 = a^2 + 2ab + b^2, not a^2 + b^2.',
      teachBack: [
        'Use n, n + 1 and n + 2 for consecutive integers, and 2n or 2n + 1 for even or odd integers.',
        'Subtract an expression by bracketing it first so every sign inside changes.',
        'Finish a proof by writing the simplified result in the required form and stating why that proves the claim.'
      ],
      terms: [
        ['proof', 'A logical argument showing a statement is true for all allowed values, not just examples.'],
        ['identity', 'An equation that is true for every value of the variable, written with the symbol ≡.'],
        ['consecutive integers', 'Whole numbers that follow one another, such as n, n + 1 and n + 2.'],
        ['counterexample', 'A single value that shows a statement is false.']
      ],
      facts: [
        ['If n is an integer, write an expression for the next even integer after 2n.', '2n+2;2(n+1)', 'Even integers differ by 2, so the next even integer after 2n is 2n + 2.', 'Add 2 to the even integer.'],
        ['Simplify (n + 1)^2 - n^2.', '2n+1;2n + 1', '(n^2 + 2n + 1) - n^2 = 2n + 1.', 'Expand the square fully, then subtract n^2.'],
        ['What expression represents an odd integer?', '2n+1;2n-1', 'An odd integer is one more or one less than an even integer, so 2n + 1 or 2n - 1.', 'Start from an even expression and add or subtract 1.'],
        ['Does n = 2 provide a counterexample to n^2 > 2n? Answer yes or no.', 'yes', 'At n = 2, n^2 = 4 and 2n = 4, so 4 > 4 is false. Yes is a counterexample.', 'Substitute n = 2 into both sides.']
      ],
      calcs: [
        ['Evaluate n^2 + (n + 1)^2 when n = 4.', 41, '4^2 + 5^2 = 16 + 25 = 41.', 0.001, '41', 'Square 4 and 5 separately, then add.'],
        ['Evaluate (n + 2)^2 - (n - 2)^2 when n = 3.', 24, '5^2 - 1^2 = 25 - 1 = 24.', 0.001, '24', 'Substitute n = 3 into each bracket first.']
      ],
      choice: ['Which calculation proves that the sum of two consecutive integers n and n + 1 is always odd?', ['n + (n + 1) = 2n + 1, which is odd', 'n + (n + 1) = 2n, which is even', 'n + (n + 1) = n^2 + 1', 'n + (n + 1) = 2n + 2, which is even'], 0, 'The sum is 2n + 1, one more than an even number, so it is always odd.', 'Add the two expressions and look for the form 2n + 1.'],
      written: {
        p: 'Prove that the difference between the squares of two consecutive odd numbers is a multiple of 8.',
        kp: [
          ['represents consecutive odd numbers as 2n + 1 and 2n - 1', ['2n + 1', '2n - 1', '2n+1', '2n-1']],
          ['squares and subtracts: (2n + 1)^2 - (2n - 1)^2', ['(2n + 1)^2 - (2n - 1)^2', '(2n+1)^2-(2n-1)^2', '4n^2 + 4n + 1', '4n^2 - 4n + 1']],
          ['simplifies to 8n', ['8n']],
          ['states 8n is a multiple of 8, so the difference is divisible by 8', ['multiple of 8', 'divisible by 8', '8 x n', '8(n)']]
        ],
        min: 3,
        model: 'Let the consecutive odd numbers be 2n + 1 and 2n - 1. Their squares are (2n + 1)^2 = 4n^2 + 4n + 1 and (2n - 1)^2 = 4n^2 - 4n + 1. Subtracting gives (4n^2 + 4n + 1) - (4n^2 - 4n + 1) = 8n. Since 8n is 8 times an integer, the difference is always a multiple of 8.',
        w: 'Use 2n + 1 and 2n - 1 for consecutive odd numbers, expand both squares, subtract carefully and factorise to 8n.',
        h: 'Remember (2n + 1)^2 = 4n^2 + 4n + 1 and (2n - 1)^2 = 4n^2 - 4n + 1.'
      }
    },
    {
      id: 'mixed-two-topic-problem-solving', sec: 'algebra', sp: '2.2', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Mixed two-topic problem solving',
      summary: 'Solve multi-step problems by linking algebra with a second topic such as geometry, ratio or percentage change.',
      teach: 'Many Higher tier problems mix two topics in one question. Start by identifying both topics, for example algebra with area, algebra with Pythagoras, or algebra with percentages. Define a variable for the unknown and write every other quantity in terms of it. Translate the geometric or numerical condition into an equation, then solve it using the appropriate method. Keep units consistent, reject impossible solutions such as negative lengths, and finish by answering the question that was asked. Check your answer in the original context. Showing the two stages clearly earns method marks even if the final arithmetic slips.',
      examples: [
        'A rectangle has width x cm and length x + 3 cm. Its area is 40 cm^2. Form and solve an equation. x(x + 3) = 40, so x^2 + 3x - 40 = 0. Factorising gives (x + 8)(x - 5) = 0, so x = 5 or x = -8. A width must be positive, so x = 5 cm.',
        'The angles in a triangle are x, 2x and x + 30 degrees. The angle sum is 180 degrees, so x + 2x + x + 30 = 180. This gives 4x = 150, so x = 37.5. The angles are 37.5, 75 and 67.5 degrees, which add to 180.',
        'A price is increased by 20% and then reduced by 20%. Let the original price be P. After the increase the price is 1.2P; after the decrease it is 0.8 x 1.2P = 0.96P. This is 96% of the original, so the overall change is a 4% decrease.',
        'A right-angled triangle has base x cm, height x + 2 cm and area 24 cm^2. Area gives (1/2)x(x + 2) = 24, so x^2 + 2x - 48 = 0 and (x + 8)(x - 6) = 0. Thus x = 6, height = 8, and the hypotenuse is sqrt(6^2 + 8^2) = 10 cm.'
      ],
      analogy: 'A mixed problem is like cooking a meal with two pans: you must keep both pans going and combine them at the right moment. First name what each topic gives you, then bring the pieces together into one equation.',
      formal: 'Step 1: underline the two topics. Step 2: define a variable and express related quantities in terms of it. Step 3: form the equation from the geometric or numerical fact. Step 4: solve, rejecting invalid solutions. Step 5: substitute back and answer in context with units.',
      faded: {
        prompt: 'A rectangle has width x cm and length x + 3 cm. Its area is 28 cm^2. Form a quadratic equation and find x.',
        steps: ['Area = width x length, so x(x + 3) = 28.', 'Expand and rearrange: x^2 + 3x - 28 = 0.', 'Factorise: (x + 7)(x - 4) = 0, so x = 4 or x = -7.'],
        answer: 'x=4', accept: ['x=4', '4', 'x = 4'],
        hint: 'Write area = width x length, then make the equation equal to zero and factorise.',
        why: 'A width must be positive, so reject x = -7 and keep x = 4.'
      },
      misconception: 'maths-mixed-problem',
      reteach: 'Do not rush to an answer: first name the two topics, write the linking equation for the mixed condition, solve it, then check whether the second topic needs a final step such as Pythagoras or a percentage.',
      teachBack: [
        'Identify the two topics in a mixed problem before writing any algebra.',
        'Define one variable and express all other quantities in terms of it, then form one equation from the linking fact.',
        'Reject impossible solutions such as negative lengths, then substitute back to finish the second topic and include units.'
      ],
      terms: [
        ['form an equation', 'Translate a worded condition into an algebraic equation using a defined variable.'],
        ['constraint', 'A condition or limit on the possible values, such as a length being positive.'],
        ['reject', 'Discard a solution that does not fit the real situation.'],
        ['check', 'Substitute the answer back into the original problem to confirm it works.']
      ],
      facts: [
        ['A rectangle has width x and length x + 4. Its area is 45. What is the positive value of x?', '5', 'x(x + 4) = 45 gives x^2 + 4x - 45 = 0, so (x + 9)(x - 5) = 0. Positive x = 5.', 'Form the area equation and factorise.'],
        ['Two consecutive even numbers have product 48. Write the pair.', '6 and 8;6,8;8 and 6', 'x(x + 2) = 48 gives x^2 + 2x - 48 = 0, so x = 6 and the next is 8.', 'Let the numbers be x and x + 2.'],
        ['Two numbers have sum 10 and product 21. What are the numbers?', '3 and 7;3,7;7 and 3', 'x(10 - x) = 21 gives x^2 - 10x + 21 = 0, so (x - 3)(x - 7) = 0.', 'Let one number be x and the other 10 - x.'],
        ['A triangle has base x and height 2x. Its area is 25. Find the positive value of x.', '5', '(1/2)(x)(2x) = 25 gives x^2 = 25, so x = 5.', 'Use area = 1/2 x base x height.']
      ],
      calcs: [
        ['A rectangle has width 5 cm and perimeter 30 cm. Work out its area in cm^2.', 50, 'Length = 30/2 - 5 = 10 cm, so area = 5 x 10 = 50 cm^2.', 0.001, '50', 'Use the perimeter to find the length first.'],
        ['A number is increased by 25% and the result is 60. What was the original number?', 48, 'Original x 1.25 = 60, so original = 60 / 1.25 = 48.', 0.001, '48', 'Divide by the multiplier 1.25.']
      ],
      choice: ['A rectangle has width w cm and length w + 4 cm. Its perimeter is 32 cm. What is w?', ['6', '7', '8', '14'], 0, '2(w + w + 4) = 32 gives 4w + 8 = 32, so 4w = 24 and w = 6.', 'Write the perimeter as 2(width + length) and solve.'],
      written: {
        p: 'A right-angled triangle has base x cm and height (x + 2) cm. Its area is 24 cm^2. Form a quadratic equation, solve it, and work out the hypotenuse of the triangle.',
        kp: [
          ['forms equation from area: x(x + 2)/2 = 24', ['x(x + 2)', 'x(x+2)', '1/2 x(x + 2)', 'x(x + 2)/2']],
          ['rearranges to x^2 + 2x - 48 = 0 and factorises to (x + 8)(x - 6)', ['x^2 + 2x - 48', 'x^2+2x-48', '(x + 8)(x - 6)', '(x+8)(x-6)']],
          ['chooses positive x = 6 so height = 8', ['x = 6', 'x=6', 'height = 8', 'height 8']],
          ['uses Pythagoras to get hypotenuse 10 cm', ['sqrt(6^2 + 8^2)', '10 cm', '10', '36 + 64']]
        ],
        min: 3,
        model: 'Area = (1/2)x(x + 2) = 24, so x^2 + 2x - 48 = 0. Factorising gives (x + 8)(x - 6) = 0, so x = 6 (reject -8). The base is 6 cm and height 8 cm. By Pythagoras, hypotenuse = sqrt(6^2 + 8^2) = sqrt(100) = 10 cm.',
        w: 'Form the area equation, reject the negative root, then use Pythagoras with the two positive lengths.',
        h: 'Start with 1/2 x base x height = 24, then double both sides before factorising.'
      }
    },
    {
      id: 'substitution-formulae', sec: 'algebra', sp: '2.3', diff: 'foundation', higherOnly: false,
      title: 'Substituting numbers into formulae',
      summary: 'Substitute positive and negative values into formulae and evaluate carefully using the correct order of operations.',
      teach: 'Substitution means replacing letters in a formula with numbers. Put brackets around any negative number you substitute so signs are clear. Follow the order of operations: brackets, indices, multiplication and division, then addition and subtraction. For example, in y = x^2 - 3x with x = -2, write y = (-2)^2 - 3(-2) = 4 + 6 = 10. Keep units if the problem gives them, and re-read the formula to make sure you have not swapped the two variables.',
      examples: [
        'Use v = u + at with u = 3, a = 4 and t = 5. Substitute: v = 3 + 4 x 5 = 3 + 20 = 23.',
        'Use A = 1/2 bh with b = 10 and h = 6. Substitute: A = 1/2 x 10 x 6 = 30.',
        'Evaluate y = x^2 - 3x when x = -2. Substitute with a bracket: y = (-2)^2 - 3(-2) = 4 + 6 = 10.'
      ],
      terms: [
        ['substitute', 'Replace a letter in a formula with a number.'],
        ['formula', 'An equation that shows how two or more quantities are related.'],
        ['variable', 'A letter that represents a quantity or unknown value.'],
        ['order of operations', 'The agreed order for calculations: brackets, indices, multiplication and division, then addition and subtraction.']
      ],
      facts: [
        ['If a = 3 and b = -2, what is a^2 + b?', '7', '3^2 + (-2) = 9 - 2 = 7.', 'Square a first, then add the negative b.'],
        ['If x = 5, what is 2(x + 3)?', '16', '2(5 + 3) = 2 x 8 = 16.', 'Work out the bracket first.'],
        ['If u = 10, a = -2 and t = 4, what is u + at?', '2', '10 + (-2)(4) = 10 - 8 = 2.', 'Multiply a by t before adding u.'],
        ['If b = 8 and h = 5, what is 1/2 bh?', '20', '1/2 x 8 x 5 = 4 x 5 = 20.', 'Multiply the two numbers, then halve.']
      ],
      calcs: [
        ['Use s = (u + v)t / 2 with u = 4, v = 10 and t = 6. Work out s.', 42, 's = (4 + 10) x 6 / 2 = 14 x 6 / 2 = 42.', 0.001, '42', 'Add u and v first, then multiply by t and divide by 2.'],
        ['Use v = u + at with u = 7, a = -3 and t = 2. Work out v.', 1, 'v = 7 + (-3)(2) = 7 - 6 = 1.', 0.001, '1', 'Replace a with -3 and keep the sign in a bracket.']
      ],
      choice: ['If x = -3, what is the value of x^2 + 2x?', ['3', '-15', '-3', '15'], 0, '(-3)^2 + 2(-3) = 9 - 6 = 3.', 'Square -3 first and remember 2 x (-3) = -6.'],
      written: {
        p: 'Substitute x = -4 into 3x^2 - 2x + 1 and explain why the answer is positive. Show your working.',
        kp: [
          ['squares -4 correctly to get 16', ['(-4)^2', '16', '3(16)']],
          ['works out 3x^2 = 48', ['48', '3 x 16']],
          ['works out -2x = +8', ['+8', '-2(-4)', '8']],
          ['adds to get final answer 57', ['57']]
        ],
        min: 3,
        model: '3(-4)^2 - 2(-4) + 1 = 3(16) + 8 + 1 = 48 + 8 + 1 = 57. The square of -4 is positive 16, and -2 times -4 is also positive, so both terms are positive.',
        w: 'Use brackets around -4: (-4)^2 = 16 and -2(-4) = +8.',
        h: 'Write every substituted number in brackets before calculating.'
      }
    },
    {
      id: 'rearranging-formulae', sec: 'algebra', sp: '2.3', diff: 'core', higherOnly: false,
      title: 'Rearranging formulae and changing the subject',
      summary: 'Change the subject of a formula using inverse operations, including formulae with fractions, roots and the subject on both sides.',
      teach: 'The subject of a formula is the letter that stands alone on one side. To change the subject, do the same inverse operation to both sides, working in reverse order of the operations around the new subject. For y = 4x - 5, add 5 then divide by 4 to get x = (y + 5)/4. For a square, take the square root; for a fraction, multiply by the denominator. If the subject appears twice, collect those terms on one side, factorise the subject out, then divide. Remember that a square root has two signs in pure algebra, but in a geometry formula a length must be positive.',
      examples: [
        'Make x the subject of y = 4x - 5. Add 5: y + 5 = 4x. Divide by 4: x = (y + 5)/4.',
        'Make r the subject of C = 2 pi r. Divide both sides by 2 pi: r = C/(2 pi).',
        'Make r the subject of A = pi r^2. Divide by pi: r^2 = A/pi. Take the positive square root: r = sqrt(A/pi).',
        'Make x the subject of y = x/(x + 2). Multiply by (x + 2): y(x + 2) = x. Expand: xy + 2y = x. Collect x terms: 2y = x - xy = x(1 - y). Divide: x = 2y/(1 - y).'
      ],
      terms: [
        ['subject', 'The single variable written alone on one side of a formula.'],
        ['inverse operation', 'The operation that undoes another, such as adding to undo subtracting.'],
        ['rearrange', 'Change the order or subject of a formula while keeping both sides equal.'],
        ['factorise', 'Write an expression as a product of factors; used when the new subject appears twice.']
      ],
      facts: [
        ['Make x the subject of y = x + 7.', 'x=y-7;x = y - 7', 'Subtract 7 from both sides: x = y - 7.', 'Undo adding 7.'],
        ['Make x the subject of y = 3x.', 'x=y/3;x = y/3', 'Divide both sides by 3: x = y/3.', 'Undo multiplying by 3.'],
        ['Make w the subject of P = 2(l + w).', 'w=(P-2l)/2;w = (P - 2l)/2;w=P/2-l;w = P/2 - l', 'Divide by 2: P/2 = l + w. Subtract l: w = P/2 - l.', 'First divide both sides by 2.'],
        ['Make x the subject of y = 1/x.', 'x=1/y;x = 1/y', 'Multiply both sides by x: xy = 1. Divide by y: x = 1/y.', 'Multiply by x first, then divide by y.']
      ],
      calcs: [
        ['If y = 2x + 5 and y = 17, what is x?', 6, '17 = 2x + 5, so 2x = 12 and x = 6.', 0.001, '6', 'Subtract 5, then divide by 2.'],
        ['Use C = 5(F - 32)/9 to convert F = 86 to C.', 30, 'C = 5(86 - 32)/9 = 5 x 54/9 = 30.', 0.001, '30', 'Subtract 32 first, then multiply by 5 and divide by 9.']
      ],
      choice: ['Make x the subject of y = 5(x - 2).', ['x = y/5 + 2', 'x = y/5 - 2', 'x = (y + 2)/5', 'x = 5y + 2'], 0, 'Divide by 5: y/5 = x - 2. Add 2: x = y/5 + 2.', 'Divide by 5 first, then add 2.'],
      written: {
        p: 'Make r the subject of V = pi r^2 h. Show each step.',
        kp: [
          ['divides both sides by pi h', ['V/(pi h)', 'V/(πh)', 'divide by pi h', 'divide by πh', 'V = πr^2h']],
          ['writes r^2 = V/(pi h)', ['r^2 = V/(pi h)', 'r^2 = V/(πh)', 'r² = V/(πh)']],
          ['takes the square root: r = sqrt(V/(pi h))', ['sqrt(V/(pi h))', 'sqrt(V/(πh))', '√(V/(πh))', 'r = sqrt']]
        ],
        min: 2,
        model: 'Divide both sides by pi h: r^2 = V/(pi h). Take the positive square root because r is a radius: r = sqrt(V/(pi h)).',
        w: 'First isolate r^2 by dividing by pi h, then take the square root.',
        h: 'r is squared, so undo the square with a square root at the end.'
      }
    },
    {
      id: 'linear-equations-both-sides', sec: 'algebra', sp: '2.4', diff: 'foundation', higherOnly: false,
      title: 'Solving linear equations with unknowns on both sides',
      summary: 'Solve equations with brackets and variables on both sides by expanding, collecting like terms and dividing.',
      teach: 'A linear equation contains only terms in x or constants, with x to the power 1. First expand any brackets. Then collect all the x terms on one side and all the numbers on the other, remembering to do the same operation to both sides so the equation stays balanced. Finally divide by the coefficient of x. For example, 5x - 3 = 2x + 12 becomes 3x = 15, so x = 5. Always substitute your answer back into the original equation to check both sides are equal.',
      examples: [
        'Solve 5x - 3 = 2x + 12. Subtract 2x: 3x - 3 = 12. Add 3: 3x = 15. Divide by 3: x = 5. Check: left = 22, right = 22.',
        'Solve 3(x - 4) = 2(x + 1). Expand: 3x - 12 = 2x + 2. Subtract 2x: x - 12 = 2. Add 12: x = 14.',
        'Solve 5x + 4 = 3(x + 2). Expand: 5x + 4 = 3x + 6. Subtract 3x: 2x + 4 = 6. Subtract 4: 2x = 2, so x = 1.'
      ],
      terms: [
        ['equation', 'A statement that two expressions are equal.'],
        ['solution', 'A value of the unknown that makes the equation true.'],
        ['inverse operation', 'An operation that undoes another, such as subtracting to undo adding.'],
        ['expand', 'Multiply out brackets by multiplying the outside term by each term inside.']
      ],
      facts: [
        ['Solve 4x + 5 = 2x + 13.', 'x=4;4', 'Subtract 2x: 2x + 5 = 13. Subtract 5: 2x = 8, so x = 4.', 'Collect x terms on the left and numbers on the right.'],
        ['Solve 7x - 2 = 3x + 10.', 'x=3;3', 'Subtract 3x: 4x - 2 = 10. Add 2: 4x = 12, so x = 3.', 'Subtract 3x from both sides first.'],
        ['Solve 2(x + 3) = x + 11.', 'x=5;5', 'Expand: 2x + 6 = x + 11. Subtract x: x + 6 = 11, so x = 5.', 'Expand the bracket before collecting terms.'],
        ['Solve 5x + 4 = 3(x + 2).', 'x=1;1', 'Expand: 5x + 4 = 3x + 6. Subtract 3x: 2x + 4 = 6, so 2x = 2 and x = 1.', 'Expand the right-hand bracket first.']
      ],
      calcs: [
        ['Solve 9x - 4 = 5x + 16.', 5, '4x - 4 = 16, so 4x = 20 and x = 5.', 0.001, '5', 'Subtract 5x, add 4, then divide by 4.'],
        ['Solve 3(2x - 1) = 5x + 8.', 11, 'Expand: 6x - 3 = 5x + 8. Subtract 5x: x - 3 = 8, so x = 11.', 0.001, '11', 'Expand the bracket, then collect x terms on the left.']
      ],
      choice: ['Solve 6x - 7 = 2x + 9.', ['x = 4', 'x = 0.5', 'x = 2', 'x = 16'], 0, 'Subtract 2x: 4x - 7 = 9. Add 7: 4x = 16, so x = 4.', 'Move 2x to the left and -7 to the right.'],
      written: {
        p: 'Solve 4(2x - 1) = 3(x + 5). Show each step and check your answer.',
        kp: [
          ['expands brackets to 8x - 4 = 3x + 15', ['8x - 4 = 3x + 15', '8x-4=3x+15', '8x - 4', '3x + 15']],
          ['collects to 5x = 19', ['5x = 19', '5x=19']],
          ['gives x = 19/5 or 3.8', ['19/5', '3.8', 'x = 3.8']],
          ['checks both sides equal 26.4 (or 132/5)', ['26.4', '132/5', 'check']]
        ],
        min: 2,
        model: 'Expand both brackets: 8x - 4 = 3x + 15. Subtract 3x: 5x - 4 = 15. Add 4: 5x = 19. Divide by 5: x = 19/5 = 3.8. Check: left = 4(2 x 3.8 - 1) = 4(6.6) = 26.4, and right = 3(3.8 + 5) = 3(8.8) = 26.4. Both sides equal 26.4.',
        w: 'Expand both brackets, collect x terms and numbers, then divide by 5.',
        h: 'Left side becomes 8x - 4 and right side becomes 3x + 15.'
      }
    },
    {
      id: 'linear-equations-fractions', sec: 'algebra', sp: '2.4', diff: 'core', higherOnly: false,
      title: 'Solving equations with algebraic fractions and decimals',
      summary: 'Clear denominators by multiplying every term by the lowest common multiple, then solve the resulting linear equation.',
      teach: 'When an equation contains fractions, multiply every term on both sides by a common multiple of the denominators to clear them. For example, x/3 + x/4 = 7 can be multiplied throughout by 12 to give 4x + 3x = 84. When each side is a single fraction, cross-multiplying is a quick way to clear the denominators: a/b = c/d gives ad = bc. If fractions contain expressions such as (x + 1)/2, bracket the whole numerator when multiplying. Decimal coefficients can be cleared by multiplying by 10 or 100 first. Check the solution in the original equation.',
      examples: [
        'Solve x/3 + x/4 = 7. Multiply every term by 12: 4x + 3x = 84. So 7x = 84 and x = 12.',
        'Solve (x + 1)/2 = (2x - 3)/5. Cross-multiply: 5(x + 1) = 2(2x - 3). Expand: 5x + 5 = 4x - 6. Subtract 4x: x + 5 = -6, so x = -11.',
        'Solve 0.2x + 1.5 = 2.3. Subtract 1.5: 0.2x = 0.8. Divide by 0.2: x = 4.'
      ],
      terms: [
        ['lowest common multiple', 'The smallest number that is a multiple of two or more numbers.'],
        ['denominator', 'The bottom number of a fraction.'],
        ['cross-multiply', 'For a/b = c/d, multiply diagonally to get ad = bc.'],
        ['solution', 'The value of the unknown that satisfies the equation.']
      ],
      facts: [
        ['Solve x/2 = 6.', 'x=12;12', 'Multiply both sides by 2: x = 12.', 'Undo dividing by 2.'],
        ['Solve x/3 + 2 = 5.', 'x=9;9', 'Subtract 2: x/3 = 3. Multiply by 3: x = 9.', 'Subtract 2 before multiplying by 3.'],
        ['Solve (x + 1)/2 = 4.', 'x=7;7', 'Multiply by 2: x + 1 = 8, so x = 7.', 'Multiply both sides by 2 first.'],
        ['Solve x/4 - x/5 = 1.', 'x=20;20', 'Multiply by 20: 5x - 4x = 20, so x = 20.', 'Use 20 as the common denominator.']
      ],
      calcs: [
        ['Solve x/3 + x/5 = 8.', 15, 'Multiply by 15: 5x + 3x = 120, so 8x = 120 and x = 15.', 0.001, '15', 'Multiply every term by 15.'],
        ['Solve 0.2x + 1.5 = 2.3.', 4, 'Subtract 1.5: 0.2x = 0.8. Divide by 0.2: x = 4.', 0.001, '4', 'Subtract 1.5 from both sides first.']
      ],
      choice: ['Solve (2x - 1)/3 = (x + 2)/2.', ['x = 8', 'x = 1.6', 'x = 4', 'x = -8'], 0, 'Cross-multiply: 2(2x - 1) = 3(x + 2), so 4x - 2 = 3x + 6 and x = 8.', 'Multiply each numerator by the opposite denominator, not by its own.'],
      written: {
        p: 'Solve x/2 + (x - 1)/3 = 4. Show your working.',
        kp: [
          ['multiplies every term by 6', ['6x/2', '3x', '2(x - 1)', 'multiply by 6']],
          ['forms 3x + 2(x - 1) = 24', ['3x + 2(x - 1) = 24', '3x + 2x - 2 = 24']],
          ['simplifies to 5x = 26', ['5x = 26', '5x=26', '5x - 2 = 24']],
          ['gives x = 26/5 or 5.2', ['26/5', '5.2', 'x = 5.2']]
        ],
        min: 2,
        model: 'Multiply every term by 6: 3x + 2(x - 1) = 24. Expand: 3x + 2x - 2 = 24, so 5x - 2 = 24. Add 2: 5x = 26. Divide by 5: x = 26/5 = 5.2.',
        w: 'Clear the denominators by multiplying the whole equation by 6, then solve the linear equation.',
        h: 'The lowest common multiple of 2 and 3 is 6.'
      }
    },
    {
      id: 'simultaneous-elimination', sec: 'algebra', sp: '2.6', diff: 'core', higherOnly: false,
      title: 'Solving simultaneous linear equations',
      summary: 'Solve pairs of linear equations by elimination or substitution, and check both equations are satisfied.',
      teach: 'Two linear equations with two unknowns can have a single pair of values as their solution. In the elimination method, make the coefficients of one variable the same (or opposites) in both equations, then add or subtract the equations to eliminate that variable. Solve the resulting equation for the remaining variable, then substitute back into one of the original equations to find the other. In the substitution method, rearrange one equation to make a variable the subject and substitute it into the other. Always check your pair of values in both original equations.',
      examples: [
        'Solve 2x + y = 11 and x - y = 1. Adding eliminates y: 3x = 12, so x = 4. Then x - y = 1 gives 4 - y = 1, so y = 3. Check: 2(4) + 3 = 11.',
        'Solve 3x + 2y = 16 and x - y = 2. Rearrange the second equation: x = y + 2. Substitute: 3(y + 2) + 2y = 16, so 5y + 6 = 16, giving y = 2 and x = 4.',
        'Solve 4x + 3y = 26 and 2x - y = 3. The second gives y = 2x - 3. Substitute: 4x + 3(2x - 3) = 26, so 10x - 9 = 26, giving x = 3.5 and y = 4.'
      ],
      terms: [
        ['simultaneous equations', 'Two or more equations that must be solved at the same time with the same values of the variables.'],
        ['eliminate', 'Add or subtract equations to remove one variable.'],
        ['substitute', 'Replace a variable with an equivalent expression or value.'],
        ['coefficient', 'The number multiplying a variable in a term.']
      ],
      facts: [
        ['Solve x + y = 7 and x - y = 1. Write x and y.', 'x=4, y=3;x=4 y=3;4,3', 'Adding gives 2x = 8, so x = 4; then y = 3.', 'Add the equations to eliminate y.'],
        ['If 2x + y = 10 and x = 3, what is y?', '4', '2(3) + y = 10, so y = 4.', 'Substitute x = 3 into the equation.'],
        ['Solve x + 2y = 8 and x - y = 2. Write x and y.', 'x=4, y=2;x=4 y=2;4,2', 'Subtracting gives 3y = 6, so y = 2; then x = 4.', 'Subtract the second equation from the first.'],
        ['If 3x - y = 5 and x = 2, what is y?', '1', '6 - y = 5, so y = 1.', 'Substitute x = 2 and solve for y.']
      ],
      calcs: [
        ['Solve x + y = 12 and x - y = 4. What is x?', 8, 'Adding gives 2x = 16, so x = 8.', 0.001, '8', 'Add the equations to eliminate y.'],
        ['Solve 2x + 3y = 16 and x = 2. What is y?', 4, '4 + 3y = 16, so 3y = 12 and y = 4.', 0.001, '4', 'Substitute x = 2 first.']
      ],
      choice: ['What is the solution of 2x + y = 9 and x - y = 3?', ['x = 4, y = 1', 'x = 3, y = 3', 'x = 2, y = 5', 'x = 6, y = 3'], 0, 'Adding gives 3x = 12, so x = 4; then 4 - y = 3 gives y = 1.', 'Add the two equations to eliminate y.'],
      written: {
        p: 'Solve the simultaneous equations 4x + 3y = 26 and 2x - y = 3. Show your working and check both equations.',
        kp: [
          ['rearranges second equation to y = 2x - 3', ['y = 2x - 3', 'y=2x-3', '2x - y = 3']],
          ['substitutes to get 4x + 3(2x - 3) = 26', ['4x + 3(2x - 3) = 26', '4x+3(2x-3)=26', '10x - 9 = 26', '10x=35']],
          ['finds x = 3.5', ['x = 3.5', 'x=3.5', '3.5', '7/2']],
          ['finds y = 4 and checks', ['y = 4', 'y=4', '4']]
        ],
        min: 3,
        model: 'From 2x - y = 3, y = 2x - 3. Substitute into 4x + 3y = 26: 4x + 3(2x - 3) = 26, so 4x + 6x - 9 = 26, 10x = 35 and x = 3.5. Then y = 2(3.5) - 3 = 4. Check: 4(3.5) + 3(4) = 14 + 12 = 26 and 2(3.5) - 4 = 3.',
        w: 'Make y the subject of the simpler equation, substitute, solve for x, then substitute back for y.',
        h: 'The second equation rearranges easily to y = 2x - 3.'
      }
    },
    {
      id: 'simultaneous-word-problems', sec: 'algebra', sp: '2.6', diff: 'core', higherOnly: false,
      title: 'Forming and solving simultaneous equations from word problems',
      summary: 'Define two variables, translate two conditions into equations and solve the simultaneous system in context.',
      teach: 'Word problems often give two separate pieces of information about two unknown quantities. Define a letter for each unknown, write each piece of information as an equation, and make sure the units match. For example, if 3 coffees and 2 teas cost a total, write 3c + 2t = total. Solve the pair using elimination or substitution, then state the answer in words with the correct units. If a question asks for a combination such as the difference or total, calculate it after finding both variables rather than stopping at the first value.',
      examples: [
        'Three coffees and two teas cost £11. Two coffees and one tea cost £6.50. Let c be coffee and t be tea. From 2c + t = 6.50, t = 6.50 - 2c. Substitute into 3c + 2t = 11: 3c + 13 - 4c = 11, so c = 2 and t = 2.50.',
        'Two adults and three children pay £38. An adult ticket costs £4 more than a child ticket. Let child cost c and adult cost c + 4. Then 2(c + 4) + 3c = 38, so 5c + 8 = 38, c = 6 and the adult ticket is £10.',
        'The sum of two numbers is 20 and their difference is 4. Let the numbers be x and y. Then x + y = 20 and x - y = 4. Adding gives 2x = 24, so x = 12 and y = 8.'
      ],
      terms: [
        ['variable', 'A letter used to represent an unknown quantity.'],
        ['simultaneous equations', 'A pair of equations that must both be true for the same values of the variables.'],
        ['eliminate', 'Remove one variable by adding or subtracting equations.'],
        ['interpret', 'Explain what the algebraic solution means in the original context, with units.']
      ],
      facts: [
        ['Two numbers have sum 15 and difference 3. What are the numbers?', '9 and 6;9,6;6 and 9', 'Adding the two equations gives 2x = 18, so the numbers are 9 and 6.', 'Let the numbers be x and y and add the equations.'],
        ['A pen costs p and a book costs b. p + b = 9 and b = 2p. What is p?', '3', 'Substitute b = 2p: 3p = 9, so p = 3.', 'Replace b with 2p in the first equation.'],
        ['Two numbers sum to 20; one is 4 more than the other. What is the smaller number?', '8', 'x + (x + 4) = 20 gives 2x = 16, so x = 8.', 'Let the smaller number be x and the larger x + 4.'],
        ['Adults cost £8 and children £5. What is the cost of 2 adults and 1 child?', '21;£21', '2 x 8 + 5 = 16 + 5 = 21 pounds.', 'Multiply each price by the number of tickets.']
      ],
      calcs: [
        ['Two adults and three children pay £38. An adult ticket costs £4 more than a child ticket. What is the adult price in pounds?', 10, 'Let child be c and adult c + 4: 2(c + 4) + 3c = 38 gives c = 6, so adult = 10.', 0.001, '10', 'Let the child price be c, then the adult price is c + 4.'],
        ['5 pens and 3 pencils cost 47p. 2 pens and 3 pencils cost 26p. What is the cost of one pen in pence?', 7, 'Subtract: 3 pens cost 21p, so one pen costs 7p.', 0.001, '7', 'Subtracting the equations eliminates the pencils.']
      ],
      choice: ['4 adult tickets and 2 child tickets cost £30. An adult ticket costs £3 more than a child ticket. What is the child ticket price?', ['£3', '£4', '£6', '£9'], 0, 'Let child be c and adult c + 3: 4(c + 3) + 2c = 30 gives 6c + 12 = 30, so c = 3.', 'Write both prices in terms of the child price.'],
      written: {
        p: '3 adult tickets and 2 child tickets cost £29. 2 adult tickets and 3 child tickets cost £26. Find the cost of an adult ticket and a child ticket.',
        kp: [
          ['forms 3A + 2C = 29 and 2A + 3C = 26', ['3A + 2C = 29', '3a + 2c = 29', '2A + 3C = 26', '2a + 3c = 26']],
          ['eliminates one variable, e.g. multiplies to 9A + 6C = 87 and 4A + 6C = 52', ['9A + 6C = 87', '9a + 6c = 87', '4A + 6C = 52', '4a + 6c = 52', 'subtract']],
          ['finds adult ticket £7', ['A = 7', 'a = 7', 'adult = 7', 'adult = £7', '£7']],
          ['finds child ticket £4', ['C = 4', 'c = 4', 'child = 4', 'child = £4', '£4']]
        ],
        min: 3,
        model: 'Let A be the adult price and C the child price. Then 3A + 2C = 29 and 2A + 3C = 26. Multiply the first by 3 and the second by 2: 9A + 6C = 87 and 4A + 6C = 52. Subtracting gives 5A = 35, so A = 7. Then 2(7) + 3C = 26, so 3C = 12 and C = 4. An adult ticket costs £7 and a child ticket costs £4.',
        w: 'Define A and C, form two equations, eliminate C by matching its coefficient, then substitute back.',
        h: 'Multiplying the first equation by 3 and the second by 2 gives matching 6C terms.'
      }
    },
    {
      id: 'simultaneous-linear-quadratic', sec: 'algebra', sp: '2.6', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Simultaneous equations: one linear and one quadratic',
      summary: 'Solve a linear and a quadratic equation simultaneously by substitution, finding both solution pairs.',
      teach: 'When one equation is linear and the other is quadratic, rearrange the linear equation to make one variable the subject, then substitute that expression into the quadratic equation. This produces a quadratic in one variable. Rearrange it to equal zero, factorise or use the quadratic formula, and solve. Substitute each value back into the linear equation to find the matching value of the other variable. A line and a quadratic curve can meet at two points, one point (a tangent) or no real points, so expect zero, one or two pairs. Present each solution as a coordinate pair and check both pairs in the original equations.',
      examples: [
        'Solve y = x + 1 and y = x^2 - 1. Substitute x + 1 = x^2 - 1, so x^2 - x - 2 = 0. Factorising gives (x - 2)(x + 1) = 0, so x = 2 or x = -1. The corresponding y-values are 3 and 0, giving (2, 3) and (-1, 0).',
        'Solve x + y = 5 and xy = 6. Rearrange y = 5 - x. Substitute: x(5 - x) = 6, so x^2 - 5x + 6 = 0 and (x - 2)(x - 3) = 0. Thus x = 2 gives y = 3, and x = 3 gives y = 2. The pairs are (2, 3) and (3, 2).',
        'Solve y = 2x and x^2 + y^2 = 5. Substitute y = 2x: x^2 + 4x^2 = 5, so 5x^2 = 5 and x^2 = 1. Hence x = 1 or x = -1, giving (1, 2) and (-1, -2).',
        'Solve y = x - 2 and y = 4 - x^2. Set x - 2 = 4 - x^2, so x^2 + x - 6 = 0 and (x + 3)(x - 2) = 0. Then x = -3 gives y = -5, and x = 2 gives y = 0. The pairs are (-3, -5) and (2, 0).'
      ],
      analogy: 'Finding simultaneous solutions is like finding where a straight road crosses a curved path: the crossings are the solution pairs, and a line can cross a curve twice, touch it once or miss it completely.',
      formal: 'Make x or y the subject of the linear equation; substitute into the quadratic; expand and rearrange to ax^2 + bx + c = 0; solve; substitute each root back into the linear equation; give the solution pairs.',
      faded: {
        prompt: 'Solve the simultaneous equations y = x + 2 and y = x^2.',
        steps: ['Substitute x + 2 for y: x + 2 = x^2.', 'Rearrange: x^2 - x - 2 = 0, which factorises as (x - 2)(x + 1) = 0.', 'So x = 2 or x = -1. Using y = x + 2 gives y = 4 or y = 1.'],
        answer: '(2,4) and (-1,1)', accept: ['(2,4) and (-1,1)', '(2, 4) and (-1, 1)', 'x=2,y=4 and x=-1,y=1', '(2,4),(-1,1)'],
        hint: 'Set x + 2 equal to x^2, move everything to one side and factorise.',
        why: 'Each x-value is paired with its y-value from the linear equation: x = 2 gives y = 4, and x = -1 gives y = 1.'
      },
      misconception: 'maths-simultaneous-substitute',
      reteach: 'After solving the quadratic, do not stop at the x-values. Substitute each root back into the linear equation to find its matching y-value, and write both pairs together.',
      teachBack: [
        'Rearrange the linear equation to make one variable the subject, then substitute into the quadratic equation.',
        'Solve the resulting quadratic to find both values of the substituted variable.',
        'Substitute each value back into the linear equation to find the matching second variable and give both solution pairs.'
      ],
      terms: [
        ['substitution', 'Replace a variable by an equivalent expression from the other equation.'],
        ['quadratic equation', 'An equation with a squared term, such as ax^2 + bx + c = 0.'],
        ['simultaneous equations', 'Equations that must both be true for the same pair of values.'],
        ['solution pair', 'An ordered pair (x, y) that satisfies both equations.']
      ],
      facts: [
        ['Solve y = x^2 and y = 4. What are the possible values of x?', 'x=2 or x=-2;2,-2;2 or -2', 'x^2 = 4, so x = 2 or x = -2.', 'Set x^2 equal to 4 and take both square roots.'],
        ['Solve x + y = 4 and xy = 3. What are the possible values of x?', '1 and 3;1,3;3,1', 'y = 4 - x, so x(4 - x) = 3, giving x^2 - 4x + 3 = 0 and x = 1 or 3.', 'Substitute y = 4 - x into xy = 3.'],
        ['Solve y = x^2 and y = x. What are the possible values of x?', '0 or 1;0,1', 'x^2 = x gives x^2 - x = 0, so x(x - 1) = 0 and x = 0 or 1.', 'Rearrange x^2 = x to zero and factorise.'],
        ['If x + y = 7 and y = 2x - 2, what is x?', '3', 'x + 2x - 2 = 7 gives 3x = 9, so x = 3.', 'Substitute 2x - 2 for y in the first equation.']
      ],
      calcs: [
        ['The line y = x meets the curve y = x^2 - 3x at x = 0 and another point. What is the positive x-value?', 4, 'x = x^2 - 3x gives x^2 - 4x = 0, so x(x - 4) = 0. The positive value is 4.', 0.001, '4', 'Set x = x^2 - 3x and factorise.'],
        ['The line y = x meets the circle x^2 + y^2 = 8 at two points. What is the positive x-coordinate?', 2, 'Substitute y = x: 2x^2 = 8, so x^2 = 4 and the positive value is 2.', 0.001, '2', 'Replace y with x, then solve x^2 = 4.']
      ],
      choice: ['Which are the solution pairs of y = x + 1 and y = x^2 - 1?', ['(2, 3) and (-1, 0)', '(2, 1) and (-1, -2)', '(3, 2) and (0, -1)', '(2, 3) only'], 0, 'x + 1 = x^2 - 1 gives x^2 - x - 2 = 0, so x = 2 or -1. The pairs are (2, 3) and (-1, 0).', 'Substitute and factorise; do not forget the negative root.'],
      written: {
        p: 'Solve the simultaneous equations y = 2x + 1 and y = x^2 + 2x - 3. Show both solution pairs.',
        kp: [
          ['sets 2x + 1 = x^2 + 2x - 3', ['2x + 1 = x^2 + 2x - 3', 'x^2 - 4 = 0', 'x^2=4']],
          ['solves to x = 2 or x = -2', ['x = 2', 'x = -2', 'x=2', 'x=-2']],
          ['finds y = 5 when x = 2', ['y = 5', 'y=5', '(2, 5)', '(2,5)']],
          ['finds y = -3 when x = -2', ['y = -3', 'y=-3', '(-2, -3)', '(-2,-3)']]
        ],
        min: 3,
        model: 'Set the expressions for y equal: 2x + 1 = x^2 + 2x - 3. Subtract 2x + 1 from both sides: 0 = x^2 - 4, so x^2 = 4 and x = 2 or x = -2. When x = 2, y = 2(2) + 1 = 5. When x = -2, y = 2(-2) + 1 = -3. The solution pairs are (2, 5) and (-2, -3).',
        w: 'Equate the two expressions for y, simplify to x^2 = 4, then substitute each x back into y = 2x + 1.',
        h: 'The 2x terms cancel when you move everything to one side.'
      }
    },
    {
      id: 'quadratic-factorising-solve', sec: 'algebra', sp: '2.7', diff: 'core', higherOnly: false,
      title: 'Solving quadratic equations by factorising',
      summary: 'Rearrange quadratic equations to equal zero, factorise them and use the zero product rule to find both solutions.',
      teach: 'A quadratic equation has the form ax^2 + bx + c = 0. Before factorising, rearrange it so all terms are on one side and zero is on the other. Then factorise the quadratic and use the zero product rule: if two factors multiply to zero, at least one factor must be zero. So (x + 2)(x - 3) = 0 gives x + 2 = 0 or x - 3 = 0, hence x = -2 or x = 3. Never divide both sides by x because x might be zero; instead take x out as a factor so you keep both solutions. Check by substituting each answer back.',
      examples: [
        'Solve x^2 + 5x + 6 = 0. Factorising gives (x + 2)(x + 3) = 0, so x + 2 = 0 or x + 3 = 0. Hence x = -2 or x = -3.',
        'Solve x^2 = 5x. Rearrange: x^2 - 5x = 0. Factorise: x(x - 5) = 0, so x = 0 or x = 5. Do not divide by x, or the solution x = 0 is lost.',
        'Solve 2x^2 - 7x + 3 = 0. Factorising gives (2x - 1)(x - 3) = 0, so 2x - 1 = 0 or x - 3 = 0. Hence x = 1/2 or x = 3.'
      ],
      terms: [
        ['quadratic equation', 'An equation containing a squared term and no higher power, usually arranged as ax^2 + bx + c = 0.'],
        ['zero product rule', 'If the product of two factors is zero, then at least one of the factors is zero.'],
        ['factorise', 'Write an expression as a product of factors, usually brackets.'],
        ['root', 'A solution of an equation, where the expression equals zero.']
      ],
      facts: [
        ['Solve (x - 2)(x + 5) = 0.', 'x=2 or x=-5;2,-5;-5,2', 'Set each factor to zero: x - 2 = 0 gives x = 2, and x + 5 = 0 gives x = -5.', 'Make each bracket equal to zero.'],
        ['Solve x^2 - 9 = 0.', 'x=3 or x=-3;3,-3;-3,3', 'Factorise as (x - 3)(x + 3) = 0, so x = 3 or x = -3.', 'This is a difference of two squares.'],
        ['Solve x^2 + 7x = 0.', 'x=0 or x=-7;0,-7;-7,0', 'Take out x: x(x + 7) = 0, so x = 0 or x = -7.', 'Do not divide by x; factorise it out.'],
        ['Solve x^2 - 4x - 12 = 0.', 'x=6 or x=-2;6,-2;-2,6', 'Factorise as (x - 6)(x + 2) = 0, so x = 6 or x = -2.', 'Find two numbers with product -12 and sum -4.']
      ],
      calcs: [
        ['What is the positive solution of x^2 - 3x - 10 = 0?', 5, '(x - 5)(x + 2) = 0 gives x = 5 or x = -2. The positive solution is 5.', 0.001, '5', 'Factorise and choose the positive root.'],
        ['What is the sum of the solutions of x^2 - 6x + 8 = 0?', 6, '(x - 2)(x - 4) = 0 gives roots 2 and 4, whose sum is 6.', 0.001, '6', 'Find both roots, then add them.']
      ],
      choice: ['Solve x^2 + 2x - 15 = 0.', ['x = -5 or x = 3', 'x = 5 or x = -3', 'x = -5 or x = -3', 'x = 15 or x = -1'], 0, 'Factorising gives (x + 5)(x - 3) = 0, so x = -5 or x = 3.', 'Find two numbers with product -15 and sum 2.'],
      written: {
        p: 'Solve 2x^2 + 5x - 3 = 0. Show your factorising and both solutions.',
        kp: [
          ['factorises to (2x - 1)(x + 3)', ['(2x - 1)(x + 3)', '(2x-1)(x+3)', '(x + 3)(2x - 1)']],
          ['sets each factor to zero', ['2x - 1 = 0', 'x + 3 = 0', 'each factor']],
          ['gives x = 1/2', ['x = 1/2', 'x=1/2', 'x = 0.5', '1/2']],
          ['gives x = -3', ['x = -3', 'x=-3', '-3']]
        ],
        min: 3,
        model: '2x^2 + 5x - 3 = (2x - 1)(x + 3). So 2x - 1 = 0 gives x = 1/2, or x + 3 = 0 gives x = -3. The solutions are x = 1/2 and x = -3.',
        w: 'Factorise into two brackets, set each bracket equal to zero and solve.',
        h: 'Try (2x - 1)(x + 3) and check the middle term: 6x - x = 5x.'
      }
    },
    {
      id: 'quadratic-formula', sec: 'algebra', sp: '2.7', diff: 'core', higherOnly: false, rich: false,
      title: 'The quadratic formula',
      summary: 'Use the quadratic formula to solve quadratic equations, including those that do not factorise, and give exact or rounded answers.',
      teach: 'The quadratic formula solves any quadratic equation in the form ax^2 + bx + c = 0: x = (-b ± sqrt(b^2 - 4ac))/(2a). First rearrange the equation so one side is zero, and identify a, b and c with their signs. Substitute carefully into the formula, evaluate the discriminant b^2 - 4ac first, then simplify the fraction. Give answers to the required degree of accuracy, or in exact surd form if asked. Check each root by substituting back, especially when the signs of b or c are negative.',
      examples: [
        'Solve x^2 + 4x + 1 = 0. Here a = 1, b = 4, c = 1. x = (-4 ± sqrt(4^2 - 4(1)(1)))/(2) = (-4 ± sqrt(12))/2 = -2 ± sqrt(3).',
        'Solve 2x^2 - 7x + 3 = 0. a = 2, b = -7, c = 3. Discriminant = 49 - 4(2)(3) = 25. x = (7 ± 5)/(4), so x = 3 or x = 1/2.',
        'Solve x^2 - 2x - 2 = 0. a = 1, b = -2, c = -2. x = (2 ± sqrt(4 + 8))/2 = (2 ± sqrt(12))/2 = 1 ± sqrt(3).'
      ],
      terms: [
        ['quadratic formula', 'x = (-b ± sqrt(b^2 - 4ac))/(2a), used to solve ax^2 + bx + c = 0.'],
        ['discriminant', 'The expression b^2 - 4ac under the square root in the quadratic formula.'],
        ['coefficient', 'The number multiplying a variable, such as a, b or c in ax^2 + bx + c = 0.'],
        ['root', 'A solution of a quadratic equation.']
      ],
      facts: [
        ['In 2x^2 + 3x - 2 = 0, what is the value of a?', '2', 'The coefficient of x^2 is a = 2.', 'Look at the number multiplying x^2.'],
        ['What is the discriminant of x^2 + 6x + 5?', '16', 'b^2 - 4ac = 6^2 - 4(1)(5) = 36 - 20 = 16.', 'Use b^2 - 4ac with a = 1, b = 6, c = 5.'],
        ['If the discriminant is negative, how many real roots does the quadratic have?', '0;none;no real roots', 'A negative discriminant cannot be square-rooted as a real number, so there are no real roots.', 'A negative value under the square root gives no real roots.'],
        ['In x^2 - 3x + 1 = 0, write the value of b.', '-3', 'The coefficient of x is -3, so b = -3.', 'Include the minus sign.']
      ],
      calcs: [
        ['Use the quadratic formula to solve x^2 - 5x + 6 = 0. What is the larger root?', 3, 'Discriminant = 25 - 24 = 1, so x = (5 ± 1)/2, giving 3 or 2. The larger root is 3.', 0.001, '3', 'Substitute a = 1, b = -5, c = 6.'],
        ['Solve x^2 + 2x - 4 = 0. Give the positive root to 2 decimal places.', 1.24, 'x = (-2 ± sqrt(4 + 16))/2 = (-2 ± sqrt(20))/2. The positive root is 1.236..., which is 1.24 to 2 dp.', 0.01, '1.24', 'Use sqrt(20) approximately 4.472, then divide by 2.']
      ],
      choice: ['What are the solutions of 3x^2 - 2x - 1 = 0?', ['x = 1 or x = -1/3', 'x = 1 or x = -1', 'x = 2 or x = -1/3', 'x = 1/3 or x = -1'], 0, 'Discriminant = 4 + 12 = 16, so x = (2 ± 4)/6, giving x = 1 or x = -1/3.', 'Substitute a = 3, b = -2, c = -1 into the formula.'],
      written: {
        p: 'Solve x^2 - 4x - 1 = 0. Give your answers in exact surd form.',
        kp: [
          ['identifies a = 1, b = -4, c = -1', ['a = 1', 'b = -4', 'c = -1']],
          ['substitutes into x = (4 ± sqrt(16 + 4))/2', ['(4 ± sqrt(20))/2', '(4 ± √20)/2', 'sqrt(20)', '√20']],
          ['simplifies to 2 ± sqrt(5)', ['2 ± sqrt(5)', '2 ± √5', '2+sqrt(5)', '2-sqrt(5)']]
        ],
        min: 2,
        model: 'a = 1, b = -4, c = -1. x = (4 ± sqrt((-4)^2 - 4(1)(-1)))/2 = (4 ± sqrt(20))/2. Since sqrt(20) = 2 sqrt(5), this simplifies to x = 2 ± sqrt(5).',
        w: 'Substitute a = 1, b = -4 and c = -1; the discriminant is 16 + 4 = 20, and sqrt(20)/2 simplifies to sqrt(5).',
        h: 'The formula gives (4 ± sqrt(20))/2; simplify sqrt(20) to 2 sqrt(5).'
      }
    },
    {
      id: 'quadratic-completing-square-solve', sec: 'algebra', sp: '2.7', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Solving quadratic equations by completing the square',
      summary: 'Solve quadratic equations by completing the square, leaving answers in exact surd form where needed.',
      teach: 'Completing the square turns a quadratic equation into the form (x + p)^2 = q, which is easy to solve. First rearrange the equation so the x^2 and x terms are on one side, then complete the square on that side. If the coefficient of x^2 is not 1, divide every term by it first. Add the square that makes the perfect square, keeping the equation balanced on both sides. Then take both positive and negative square roots: if (x + p)^2 = q with q > 0, then x + p = ±sqrt(q), so x = -p ± sqrt(q). If q = 0 there is one repeated root; if q < 0 there are no real roots. Exact surd answers are usually required unless the question asks for decimals.',
      examples: [
        'Solve x^2 + 6x + 2 = 0. Complete the square: (x + 3)^2 - 9 + 2 = 0, so (x + 3)^2 = 7. Hence x + 3 = ±sqrt(7) and x = -3 ± sqrt(7).',
        'Solve x^2 - 8x + 3 = 0. Complete the square: (x - 4)^2 - 16 + 3 = 0, so (x - 4)^2 = 13. Therefore x = 4 ± sqrt(13).',
        'Solve x^2 + 4x - 6 = 0. Half of 4 is 2, so (x + 2)^2 - 4 - 6 = 0 gives (x + 2)^2 = 10. Hence x = -2 ± sqrt(10).',
        'Solve 2x^2 + 8x - 3 = 0. Divide by 2: x^2 + 4x - 1.5 = 0. Complete the square: (x + 2)^2 - 4 - 1.5 = 0, so (x + 2)^2 = 5.5. Thus x = -2 ± sqrt(5.5).'
      ],
      analogy: 'Completing the square is like rebuilding a crooked L-shape into a perfect square room: once the x terms form one neat square, the equation reduces to taking a square root of both sides.',
      formal: 'Rearrange to x^2 + bx = -c (or divide by a first). Add (b/2)^2 to both sides to form (x + b/2)^2 = (b/2)^2 - c. Take both square roots and subtract b/2.',
      faded: {
        prompt: 'Solve x^2 + 8x + 1 = 0 by completing the square. Give exact answers.',
        steps: ['Halve 8 to get 4, so write (x + 4)^2 - 16 + 1 = 0.', 'Simplify: (x + 4)^2 = 15.', 'Take square roots: x + 4 = ±sqrt(15).'],
        answer: 'x=-4+sqrt(15) or x=-4-sqrt(15)', accept: ['x=-4±sqrt(15)', 'x = -4 ± sqrt(15)', '-4+sqrt(15), -4-sqrt(15)', 'x=-4+sqrt(15) or x=-4-sqrt(15)'],
        hint: 'After completing the square, move the constant to the right and take both square roots.',
        why: '(x + 4)^2 = 15 gives x + 4 = ±sqrt(15), so subtract 4 to get the two roots.'
      },
      misconception: 'maths-completing-square',
      reteach: 'Write the perfect square (x + b/2)^2 first, then balance the constant so the equation is still true. When taking the square root of both sides, include both + and - signs.',
      teachBack: [
        'Complete the square first so the equation is in the form (x + p)^2 = q.',
        'When solving (x + p)^2 = q, take both positive and negative square roots if q is positive.',
        'Subtract p from both roots at the end, keeping the exact surd form unless asked to round.'
      ],
      terms: [
        ['completing the square', 'Rewriting a quadratic as a perfect square plus a constant.'],
        ['exact form', 'An answer left as a fraction or surd rather than a rounded decimal.'],
        ['surd', 'An irrational number written as a root, such as sqrt(7).'],
        ['root', 'A solution of an equation.']
      ],
      facts: [
        ['Rewrite x^2 + 6x = 2 in the form (x + a)^2 = b.', '(x+3)^2=11;(x + 3)^2 = 11', 'Half of 6 is 3, so add 9 to both sides: (x + 3)^2 = 11.', 'Ensure the left side is a perfect square; add (6/2)^2 to both sides.'],
        ['Solve (x - 2)^2 = 9.', 'x=5 or x=-1;5,-1;-1,5', 'x - 2 = 3 or x - 2 = -3, giving x = 5 or x = -1.', 'Take both square roots of 9.'],
        ['Write x^2 - 10x + 5 in completed-square form.', '(x-5)^2-20;(x - 5)^2 - 20', 'Half of -10 is -5, and (-5)^2 = 25, so (x - 5)^2 - 25 + 5 = (x - 5)^2 - 20.', 'Subtract 25 after forming (x - 5)^2.'],
        ['Solve x^2 + 2x - 1 = 0 in exact form.', '-1±sqrt(2);-1+sqrt(2), -1-sqrt(2)', '(x + 1)^2 = 2, so x = -1 ± sqrt(2).', 'Complete the square: (x + 1)^2 - 2 = 0.']
      ],
      calcs: [
        ['Solve x^2 + 4x - 1 = 0 by completing the square. Give the positive root to 2 decimal places.', 0.24, '(x + 2)^2 = 5 gives x = -2 + sqrt(5) for the positive root. sqrt(5) = 2.236..., so x = 0.236... = 0.24 to 2 dp.', 0.01, '0.24', 'Complete the square to get (x + 2)^2 = 5.'],
        ['Solve x^2 - 6x + 4 = 0 by completing the square. Give the larger root to 2 decimal places.', 5.24, '(x - 3)^2 = 5 gives x = 3 + sqrt(5) = 5.236..., which is 5.24 to 2 dp.', 0.01, '5.24', 'Complete the square to get (x - 3)^2 = 5.']
      ],
      choice: ['What are the solutions of x^2 + 8x + 5 = 0?', ['x = -4 ± sqrt(11)', 'x = -4 ± sqrt(21)', 'x = 4 ± sqrt(11)', 'x = -8 ± sqrt(11)'], 0, 'Completed square: (x + 4)^2 - 16 + 5 = 0, so (x + 4)^2 = 11 and x = -4 ± sqrt(11).', 'Halve 8 and subtract its square before adding 5.'],
      written: {
        p: 'Solve x^2 - 2x - 4 = 0 by completing the square. Give your answers in exact form.',
        kp: [
          ['completes square to (x - 1)^2 - 5 = 0', ['(x - 1)^2 - 5 = 0', '(x-1)^2-5=0', '(x - 1)^2 = 5', '(x-1)^2=5']],
          ['takes both square roots', ['±sqrt(5)', '±√5', 'sqrt(5)', 'square root of 5']],
          ['gives x = 1 ± sqrt(5)', ['x = 1 ± sqrt(5)', 'x = 1 ± √5', '1+sqrt(5)', '1 - sqrt(5)', '1-sqrt(5)']]
        ],
        min: 2,
        model: 'x^2 - 2x - 4 = 0 gives (x - 1)^2 - 1 - 4 = 0, so (x - 1)^2 = 5. Taking both square roots: x - 1 = ±sqrt(5), so x = 1 ± sqrt(5).',
        w: 'Complete the square with (x - 1)^2, move the constant to the right, then take both square roots.',
        h: 'Half of -2 is -1, and (x - 1)^2 = x^2 - 2x + 1.'
      }
    },
    {
      id: 'quadratic-discriminant', sec: 'algebra', sp: '2.7', diff: 'stretch', higherOnly: true,
      title: 'The discriminant and the nature of roots',
      summary: 'Use b^2 - 4ac to determine how many real roots a quadratic has and to find unknown coefficients.',
      teach: 'For a quadratic ax^2 + bx + c = 0, the discriminant is D = b^2 - 4ac. It tells you how many real roots the equation has. If D > 0 there are two distinct real roots; if D = 0 there is one repeated real root (the graph touches the x-axis); if D < 0 there are no real roots (the graph does not meet the x-axis). To find an unknown coefficient when a root condition is given, form an equation or inequality for D and solve it. For example, a repeated root means b^2 - 4ac = 0. Always identify a, b and c carefully, especially when b or c is negative.',
      examples: [
        'Find the discriminant of x^2 + 5x + 3 = 0. a = 1, b = 5, c = 3, so D = 5^2 - 4(1)(3) = 25 - 12 = 13. Since D > 0, there are two distinct real roots.',
        'Find the discriminant of x^2 - 6x + 9 = 0. D = (-6)^2 - 4(1)(9) = 36 - 36 = 0. Since D = 0, there is one repeated root, x = 3.',
        'Find k so that x^2 + 4x + k = 0 has a repeated root. For a repeated root D = 0: 4^2 - 4(1)(k) = 0, so 16 - 4k = 0 and k = 4.',
        'Show that 2x^2 + x + 3 = 0 has no real roots. D = 1^2 - 4(2)(3) = 1 - 24 = -23. Since D < 0, there are no real roots.'
      ],
      terms: [
        ['discriminant', 'For ax^2 + bx + c = 0, the expression b^2 - 4ac.'],
        ['real roots', 'Solutions of an equation that are real numbers rather than imaginary.'],
        ['repeated root', 'A single root that occurs twice, when the discriminant equals zero.'],
        ['coefficient', 'A number multiplying a variable in an algebraic term.']
      ],
      facts: [
        ['What is the discriminant of x^2 + 3x + 2?', '1', '3^2 - 4(1)(2) = 9 - 8 = 1.', 'Use b^2 - 4ac with a = 1, b = 3, c = 2.'],
        ['If the discriminant of a quadratic is 0, how many real roots does it have?', '1;one repeated root;one repeated real root', 'A zero discriminant gives one repeated real root.', 'The graph just touches the x-axis.'],
        ['What is the discriminant of 2x^2 - x + 3?', '-23', '(-1)^2 - 4(2)(3) = 1 - 24 = -23.', 'Substitute a = 2, b = -1, c = 3.'],
        ['If b^2 - 4ac < 0, how many real roots are there?', '0;none;no real roots', 'A negative discriminant means the square root is not real, so there are no real roots.', 'A negative number under a real square root is impossible.']
      ],
      calcs: [
        ['Find k so that x^2 + 6x + k = 0 has a repeated root.', 9, 'Repeated root means 6^2 - 4k = 0, so 36 = 4k and k = 9.', 0.001, '9', 'Set b^2 - 4ac equal to zero with a = 1, b = 6, c = k.'],
        ['What is the discriminant of 2x^2 + 5x - 1?', 33, '5^2 - 4(2)(-1) = 25 + 8 = 33.', 0.001, '33', 'The constant c is -1, so -4ac becomes +8.']
      ],
      choice: ['Which quadratic has two distinct real roots?', ['x^2 - 4x + 1', 'x^2 - 4x + 4', 'x^2 - 4x + 5', 'x^2 - 4x + 8'], 0, 'For x^2 - 4x + 1, D = 16 - 4 = 12 > 0, so there are two distinct real roots. The next has D = 0 and the last two have D < 0.', 'Calculate b^2 - 4ac for each option.'],
      written: {
        p: 'Show that x^2 + 2x + 5 = 0 has no real roots.',
        kp: [
          ['identifies a = 1, b = 2, c = 5 and finds the discriminant', ['b^2 - 4ac', '2^2 - 4(1)(5)', '4 - 20']],
          ['calculates the discriminant as -16', ['-16']],
          ['states that because the discriminant is less than zero there are no real roots', ['less than zero', 'negative', 'no real roots', '< 0']]
        ],
        min: 2,
        model: 'For x^2 + 2x + 5 = 0, a = 1, b = 2 and c = 5. The discriminant is b^2 - 4ac = 2^2 - 4(1)(5) = 4 - 20 = -16. Since the discriminant is negative (less than zero), the equation has no real roots.',
        w: 'Compute b^2 - 4ac and interpret a negative discriminant as no real roots.',
        h: 'Square 2 to get 4, then subtract 4 x 1 x 5.'
      }
    },
    {
      id: 'linear-inequalities', sec: 'algebra', sp: '2.8', diff: 'core', higherOnly: false,
      title: 'Solving linear inequalities',
      summary: 'Solve linear inequalities, reverse the sign when multiplying or dividing by a negative, and represent solutions on a number line.',
      teach: 'Solve a linear inequality in the same way as a linear equation, doing the same operation to both sides. The one extra rule is that multiplying or dividing both sides by a negative number reverses the inequality sign: -2x > 6 becomes x < -3 after dividing by -2. For a double inequality such as -1 < 2x + 3 ≤ 9, do the same operations to all three parts. Represent the solution on a number line with an open circle for < or > and a filled circle for ≤ or ≥. For integer solutions, list the whole numbers that satisfy the final inequality.',
      examples: [
        'Solve 3x - 5 < 10. Add 5: 3x < 15. Divide by 3: x < 5.',
        'Solve -2x ≥ 8. Divide by -2 and reverse the sign: x ≤ -4.',
        'Solve -1 < 2x + 3 ≤ 9. Subtract 3 from all parts: -4 < 2x ≤ 6. Divide by 2: -2 < x ≤ 3.',
        'Find the largest integer x satisfying 2x + 1 < 10. 2x < 9, so x < 4.5, and the largest integer is 4.'
      ],
      terms: [
        ['inequality', 'A statement comparing two expressions using <, >, ≤ or ≥.'],
        ['reverse the inequality', 'When multiplying or dividing by a negative, swap the direction of the inequality sign.'],
        ['boundary value', 'The endpoint of an inequality solution, where the expression equals the related value.'],
        ['integer solution', 'A whole number that satisfies an inequality.']
      ],
      facts: [
        ['Solve x + 4 > 7.', 'x>3;x > 3', 'Subtract 4 from both sides: x > 3.', 'Subtract 4 from both sides.'],
        ['Solve 3x ≤ 12.', 'x≤4;x <= 4', 'Divide both sides by 3: x ≤ 4.', 'Divide by the positive coefficient 3.'],
        ['Solve -2x < 6.', 'x>-3;x > -3', 'Divide by -2 and reverse the sign: x > -3.', 'Dividing by a negative flips the inequality.'],
        ['What is the smallest integer x satisfying x > 2.5?', '3', 'The integers greater than 2.5 start at 3.', 'Pick the first whole number above 2.5.']
      ],
      calcs: [
        ['What is the largest integer x satisfying 2x + 1 < 10?', 4, '2x < 9, so x < 4.5. The largest integer is 4.', 0.001, '4', 'Solve the inequality first, then choose the largest whole number below 4.5.'],
        ['What is the largest integer x satisfying -2x > 5?', -3, 'Divide by -2 and flip: x < -2.5. The largest integer less than -2.5 is -3.', 0.001, '-3', 'Remember to flip the sign; test -3 and -2.']
      ],
      choice: ['Solve 5 - 2x ≥ 1.', ['x ≤ 2', 'x ≥ 2', 'x ≤ -2', 'x ≥ -2'], 0, 'Subtract 5: -2x ≥ -4. Divide by -2 and flip: x ≤ 2.', 'Divide by -2 and reverse the sign.'],
      written: {
        p: 'Solve -3 < 2x - 1 ≤ 5 and list all the integer values of x that satisfy it.',
        kp: [
          ['adds 1 to all three parts to get -2 < 2x ≤ 6', ['-2 < 2x ≤ 6', '-2 < 2x <= 6', '-2 < 2x', '2x ≤ 6']],
          ['divides by 2 to get -1 < x ≤ 3', ['-1 < x ≤ 3', '-1 < x <= 3', 'x > -1', 'x ≤ 3']],
          ['lists integer values 0, 1, 2, 3', ['0, 1, 2, 3', '0,1,2,3', '0 1 2 3']]
        ],
        min: 2,
        model: 'Add 1 to all three parts: -2 < 2x ≤ 6. Divide by 2: -1 < x ≤ 3. The integer values that satisfy -1 < x ≤ 3 are 0, 1, 2 and 3.',
        w: 'Do the same operation to all three parts, then pick the whole numbers between -1 (not included) and 3 (included).',
        h: 'First add 1 to -3, 2x - 1 and 5.'
      }
    },
    {
      id: 'quadratic-inequalities', sec: 'algebra', sp: '2.8', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Solving quadratic inequalities',
      summary: 'Solve quadratic inequalities by finding critical values, factorising and reading the correct intervals from a sketch.',
      teach: 'To solve a quadratic inequality, first rearrange so one side is zero. Factorise to find the critical values where the quadratic expression equals zero. Sketch the parabola: if the x^2 coefficient is positive, the curve is U-shaped and is above the x-axis outside the two roots and below it between the roots. So for (x - 2)(x - 3) > 0, the solution is x < 2 or x > 3; for (x - 2)(x - 3) < 0, the solution is 2 < x < 3. For a negative x^2 coefficient the curve is upside down, so the inside and outside regions swap. Use ≤ or ≥ when the boundary values are included. Test a value in each interval if you are unsure.',
      examples: [
        'Solve x^2 - 5x + 6 > 0. Factorise: (x - 2)(x - 3) > 0. Critical values 2 and 3. The U-shaped parabola is above the x-axis outside the roots, so x < 2 or x > 3.',
        'Solve x^2 - 4 ≤ 0. Factorise: (x - 2)(x + 2) ≤ 0. Critical values -2 and 2. The curve is below or on the x-axis between the roots, so -2 ≤ x ≤ 2.',
        'Solve x^2 + 3x - 10 ≥ 0. Factorise: (x + 5)(x - 2) ≥ 0. Critical values -5 and 2. The expression is non-negative outside the roots, so x ≤ -5 or x ≥ 2.',
        'Solve 2x^2 < 8. Divide by 2: x^2 < 4. The critical values are -2 and 2, and the curve is below the x-axis between them, so -2 < x < 2.'
      ],
      analogy: 'A quadratic inequality is like asking where a rollercoaster track is above or below ground level: the two crossings with the ground are the critical values, and the shape of the curve tells you whether the answer lies between them or outside them.',
      formal: 'Rearrange to ax^2 + bx + c > 0 (or <, ≤, ≥); factorise to find critical values r and s; for a > 0 use outside intervals for > 0 and inside for < 0; swap if a < 0; include boundary values for ≤ or ≥.',
      faded: {
        prompt: 'Solve x^2 - 3x - 4 < 0.',
        steps: ['Factorise: (x - 4)(x + 1) < 0.', 'Critical values are x = 4 and x = -1.', 'The parabola is U-shaped and below the x-axis between the roots.'],
        answer: '-1<x<4', accept: ['-1<x<4', '-1 < x < 4', 'x>-1 and x<4'],
        hint: 'Find the two roots first, then decide whether the answer is between them or outside them.',
        why: 'For a positive quadratic, the expression is negative between its two roots, so -1 < x < 4.'
      },
      misconception: 'maths-sign-error',
      reteach: 'Factorise and mark the two critical values on a sketch. For a U-shaped parabola, the expression is negative between the roots and positive outside them. Check a test point in your final interval.',
      teachBack: [
        'Rearrange the quadratic inequality to zero and factorise to find the critical values.',
        'For a positive x^2 coefficient, the parabola is below the x-axis between the roots and above it outside the roots.',
        'Use filled boundaries for ≤ or ≥ and open boundaries for < or >, and test a point if unsure.'
      ],
      terms: [
        ['quadratic inequality', 'An inequality containing a squared term, such as x^2 - 5x + 6 > 0.'],
        ['critical value', 'A root of the corresponding quadratic equation, where the expression changes sign.'],
        ['interval', 'A continuous range of values, such as -2 < x < 3.'],
        ['parabola', 'The U-shaped or upside-down U-shaped graph of a quadratic function.']
      ],
      facts: [
        ['Solve x^2 - 9 < 0.', '-3<x<3;-3 < x < 3', '(x - 3)(x + 3) < 0; the positive quadratic is negative between its roots, so -3 < x < 3.', 'The roots are -3 and 3, and the curve is below the axis between them.'],
        ['What are the critical values of x^2 - 4x = 0?', '0 and 4;0,4', 'x(x - 4) = 0 gives x = 0 or x = 4.', 'Solve the related equation.'],
        ['Solve x^2 - 1 ≥ 0.', 'x≤-1 or x≥1;x <= -1 or x >= 1', '(x - 1)(x + 1) ≥ 0; the positive quadratic is non-negative outside the roots, so x ≤ -1 or x ≥ 1.', 'Include the roots because the inequality is ≥.'],
        ['Write -2 < x ≤ 5 in interval notation.', '(-2,5];(-2, 5]', 'The round bracket excludes -2 and the square bracket includes 5.', 'Use a square bracket when the endpoint is included.']
      ],
      calcs: [
        ['What is the largest integer x satisfying x^2 < 20?', 4, '4^2 = 16 < 20 and 5^2 = 25 is not < 20, so the largest integer is 4.', 0.001, '4', 'Test whole numbers near sqrt(20).'],
        ['How many integers satisfy x^2 ≤ 9?', 7, 'The integers are -3, -2, -1, 0, 1, 2, 3: seven integers.', 0.001, '7', 'List the integers from -3 to 3 inclusive.']
      ],
      choice: ['What is the solution of x^2 - 4x + 3 ≤ 0?', ['1 ≤ x ≤ 3', 'x ≤ 1 or x ≥ 3', '-3 ≤ x ≤ -1', 'x < 1 or x > 3'], 0, '(x - 1)(x - 3) ≤ 0. The positive parabola is below or on the x-axis between the roots, so 1 ≤ x ≤ 3.', 'Factorise, find roots 1 and 3, and choose the inside interval for ≤ 0.'],
      written: {
        p: 'Solve x^2 + 2x - 8 > 0. Show your factorising and explain why the solution has two separate parts.',
        kp: [
          ['factorises to (x + 4)(x - 2)', ['(x + 4)(x - 2)', '(x+4)(x-2)', '(x - 2)(x + 4)']],
          ['finds critical values -4 and 2', ['x = -4', 'x = 2', '-4 and 2', '-4, 2']],
          ['gives solution x < -4 or x > 2', ['x < -4 or x > 2', 'x<-4 or x>2', 'x < -4 or x > 2']],
          ['explains the positive parabola is above the axis outside the roots', ['outside', 'above the x-axis', 'positive parabola', 'U-shaped']]
        ],
        min: 3,
        model: 'x^2 + 2x - 8 = (x + 4)(x - 2). The critical values are x = -4 and x = 2. Because the x^2 coefficient is positive, the parabola is U-shaped and is above the x-axis outside the roots. Therefore x < -4 or x > 2.',
        w: 'Factorise, find the critical values, then use the shape of the positive parabola to select the outside intervals.',
        h: 'The middle term is +2x, so the numbers in the brackets are +4 and -2.'
      }
    }
  ];
});
