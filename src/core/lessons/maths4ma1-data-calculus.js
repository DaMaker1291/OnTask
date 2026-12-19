/* Edexcel IGCSE Mathematics A (4MA1) Higher course data: calculus (3.4). */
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
      id: 'differentiation-powers', sec: 'calculus', sp: '3.4', diff: 'foundation', higherOnly: true, rich: true,
      title: 'Differentiating powers of x',
      summary: 'Use the power rule to differentiate y = ax^n and understand dy/dx as the gradient function.',
      teach: 'Differentiation finds the gradient function, written dy/dx, which gives the gradient of the curve at any point. For a power term y = ax^n, multiply the coefficient by the power and reduce the power by 1: dy/dx = anx^(n-1). For example, y = x^3 differentiates to 3x^2, and y = 5x^4 differentiates to 20x^3. A constant term has zero gradient, so it disappears when you differentiate. The gradient function is itself a formula: substitute an x-value into dy/dx to find the exact gradient of the curve at that point. Always check that the power went down by one and that the old power moved to the front.',
      examples: [
        'Differentiate y = x^3. Step 1 bring the power 3 to the front: 3x. Step 2 reduce the power by 1: the answer is dy/dx = 3x^2.',
        'Differentiate y = 5x^4. Multiply 5 by 4 to get 20 and reduce x^4 to x^3, so dy/dx = 20x^3.',
        'Differentiate y = 7x^2 + 3. The power rule gives 14x, and the constant 3 differentiates to 0, so dy/dx = 14x.',
        'For y = 2x^3, dy/dx = 6x^2. At x = 2 the gradient is 6 × 2^2 = 24.'
      ],
      analogy: 'Think of the power as a label on a lift: it moves down one floor, while a copy of its number stays at the front as the multiplier.',
      formal: 'Power rule: if y = ax^n then dy/dx = anx^(n-1). Constants differentiate to 0. Evaluate the gradient at a point by substituting x into dy/dx.',
      faded: {
        prompt: 'Complete the last step: differentiate y = 7x^4.',
        steps: ['Use the power rule: multiply the coefficient by the power and reduce the power by 1.', 'dy/dx = 7 × 4 × x^3', 'dy/dx = 28x^3'],
        answer: '28x^3', accept: ['28x^3', '28x³', '\\frac{d}{dx}(7x^4)=28x^3'],
        hint: '7 × 4 = 28 and x^4 becomes x^3.', why: 'The old power 4 multiplies 7 and the new power is 4 - 1 = 3.'
      },
      misconception: 'maths-calculus-power',
      reteach: 'Use the power rule carefully: copy the power to the front, multiply the coefficient, then lower the power by exactly one. For 7x^4: 7 × 4 = 28 and x^4 becomes x^3.',
      teachBack: [
        'To differentiate ax^n, multiply by the power n and reduce the power by 1.',
        'A constant term differentiates to zero.',
        'dy/dx is the gradient function, so substituting x gives the gradient at that point.'
      ],
      terms: [
        ['derivative', 'The gradient function of a curve, written dy/dx.'],
        ['gradient function', 'A formula that gives the gradient of a curve for any value of x.'],
        ['power rule', 'If y = ax^n then dy/dx = anx^(n-1).'],
        ['dy/dx', 'The notation for the derivative of y with respect to x.']
      ],
      facts: [
        ['Differentiate y = x^5.', '5x^4', 'Bring the power 5 to the front and reduce the power by 1: dy/dx = 5x^4.', 'Multiply by 5 and lower the power.'],
        ['Differentiate y = 6x^3.', '18x^2', '6 × 3 = 18 and x^3 becomes x^2, so dy/dx = 18x^2.', '6 × 3 = 18.'],
        ['Differentiate y = 4x.', '4', '4x is 4x^1, so the derivative is 4 × 1 × x^0 = 4.', 'x is x^1 and x^0 = 1.'],
        ['Differentiate y = 7.', '0', 'The gradient of a horizontal constant line is zero.', 'A constant has no x term.']
      ],
      calcs: [
        ['For y = 3x^4, find the gradient at x = 2.', 96, 'dy/dx = 12x^3, so at x = 2 the gradient is 12 × 8 = 96.', 0.001, '96', 'Differentiate first, then substitute x = 2.'],
        ['For y = 2x^3 - 4x, find the gradient at x = 3.', 50, 'dy/dx = 6x^2 - 4, so at x = 3 the gradient is 6 × 9 - 4 = 50.', 0.001, '50', 'Differentiate each term, then use x = 3.']
      ],
      choice: ['Differentiate y = 5x^3.', ['15x^2', '5x^2', '15x^4', '3x^2'], 0, 'Multiply the coefficient 5 by the power 3 to get 15, and reduce x^3 to x^2.', '5 × 3 = 15 and the power drops by 1.'],
      written: {
        p: 'Differentiate y = 4x^3 and find the gradient of the curve at x = 2.',
        kp: [
          ['uses the power rule to get 12x²', ['12x^2', '12x²', '4 × 3', '4 x 3']],
          ['substitutes x = 2 into the derivative', ['12 × 2²', '12 × 4', '12*4', 'substitute x = 2', '12(2)^2', '12 × 2^2']],
          ['gradient is 48', ['48']]
        ],
        min: 3,
        model: 'Using the power rule, y = 4x^3 gives dy/dx = 12x^2. At x = 2, the gradient is 12 × 2² = 12 × 4 = 48.',
        w: 'The derivative is 12x²; substituting x = 2 gives 12 × 4 = 48.',
        h: 'Differentiate first to get 12x², then substitute x = 2.'
      }
    },
    {
      id: 'differentiation-polynomials', sec: 'calculus', sp: '3.4', diff: 'core', higherOnly: true, rich: false,
      title: 'Differentiating polynomials',
      summary: 'Differentiate sums and differences of power terms and evaluate the gradient at a point.',
      teach: 'Differentiate a polynomial term by term. For y = 3x^3 - 4x^2 + 7x - 2, differentiate each term separately: 3x^3 gives 9x^2, -4x^2 gives -8x, 7x gives 7 and -2 gives 0, so dy/dx = 9x^2 - 8x + 7. Keep the sign of each term with the term. To find the gradient at a point, substitute the x-value into the derivative after differentiating.',
      examples: [
        'Differentiate y = x^2 + 3x term by term: x^2 gives 2x and 3x gives 3, so dy/dx = 2x + 3.',
        'Differentiate y = 4x^3 - 2x^2: dy/dx = 12x^2 - 4x.',
        'For y = 3x^3 - 4x^2 + 7x - 2, dy/dx = 9x^2 - 8x + 7, so at x = 1 the gradient is 8.'
      ],
      terms: [
        ['derivative', 'The result of differentiating a function; the gradient function.'],
        ['term-by-term', 'Differentiate each term of a sum or difference separately.'],
        ['gradient at a point', 'The value of dy/dx after substituting a particular x-value.'],
        ['polynomial', 'An expression made from power terms with whole-number non-negative powers, such as 3x^3 - 2x + 1.']
      ],
      facts: [
        ['Differentiate y = x^2 + 3x.', '2x+3', 'The derivative of x^2 is 2x and of 3x is 3, so dy/dx = 2x + 3.', 'Differentiate each term.'],
        ['Differentiate y = 4x^3 - 2x^2.', '12x^2-4x', '4x^3 gives 12x^2 and -2x^2 gives -4x, so dy/dx = 12x^2 - 4x.', 'Keep the minus sign on the second term.'],
        ['For y = x^2 + 6x, find the gradient at x = -1.', '4', 'dy/dx = 2x + 6, so at x = -1 the gradient is -2 + 6 = 4.', 'Substitute x = -1 into 2x + 6.'],
        ['For y = 5x^3 + 2x, find the gradient at x = 1.', '17', 'dy/dx = 15x^2 + 2, so at x = 1 the gradient is 15 + 2 = 17.', 'Differentiate then substitute x = 1.']
      ],
      calcs: [
        ['For y = 2x^3 - 5x^2 + 4x, find the gradient at x = 2.', 8, 'dy/dx = 6x^2 - 10x + 4, so at x = 2: 24 - 20 + 4 = 8.', 0.001, '8', 'Differentiate term by term first.'],
        ['For y = x^4 - 3x, find the gradient at x = 1.', 1, 'dy/dx = 4x^3 - 3, so at x = 1: 4 - 3 = 1.', 0.001, '1', 'The derivative of x^4 is 4x^3.']
      ],
      choice: ['Differentiate y = 3x^2 - 8x + 5.', ['6x - 8', '6x^2 - 8', '3x - 8', '6x - 8 + 5'], 0, '3x^2 gives 6x, -8x gives -8 and the constant 5 gives 0, so dy/dx = 6x - 8.', 'Differentiate each term and drop the constant.'],
      written: {
        p: 'Differentiate y = 3x^3 - 4x^2 + 7x - 2 and find the gradient at x = 1.',
        kp: [
          ['derivative is 9x² - 8x + 7', ['9x^2 - 8x + 7', '9x² - 8x + 7', '9x^2-8x+7', '9x²-8x+7']],
          ['substitutes x = 1', ['9 - 8 + 7', 'substitute x = 1', 'x = 1', '9(1)^2']],
          ['gradient is 8', ['8']]
        ],
        min: 2,
        model: 'Differentiating term by term gives dy/dx = 9x^2 - 8x + 7. At x = 1 the gradient is 9 - 8 + 7 = 8.',
        w: 'Each power term is differentiated separately; the constant disappears and substituting x = 1 gives 8.',
        h: 'Differentiate term by term, then put x = 1 into your derivative.'
      }
    },
    {
      id: 'tangents-and-normals', sec: 'calculus', sp: '3.4', diff: 'core', higherOnly: true, rich: true,
      title: 'Equations of tangents and normals',
      summary: 'Find the gradient and equation of the tangent and normal to a curve at a given point.',
      teach: 'A tangent touches a curve at a point and has the same gradient as the curve there. Differentiate to find dy/dx, substitute the x-coordinate to get the tangent gradient m, then use y - y1 = m(x - x1) with the point of tangency. A normal is perpendicular to the tangent at the same point, so its gradient is the negative reciprocal -1/m. Use the same point with the normal gradient in y - y1 = m(x - x1). If the tangent gradient is 3, the normal gradient is -1/3; if the tangent is horizontal, the normal is vertical and its equation is x = a.',
      examples: [
        'Find the tangent to y = x^2 at (3, 9). dy/dx = 2x, so at x = 3 the gradient is 6. The tangent is y - 9 = 6(x - 3), or y = 6x - 9.',
        'Find the normal to y = x^2 at (3, 9). The normal gradient is -1/6, so y - 9 = -1/6(x - 3).',
        'For y = x^3 - 2x at x = 2, the point is (2, 4) and dy/dx = 3x^2 - 2 gives gradient 10. The tangent is y - 4 = 10(x - 2), or y = 10x - 16.',
        'For the same curve y = x^3 - 2x at x = 2, the normal gradient is -1/10, so the normal is y - 4 = -1/10(x - 2).'
      ],
      analogy: 'A tangent is a ramp just kissing a hill at one point; the normal is a path leaving that ramp at a right angle, so its slope is the negative reciprocal.',
      formal: '1 Differentiate to get dy/dx. 2 Substitute the x-coordinate for the tangent gradient m. 3 Find the y-coordinate from the curve. 4 Use y - y1 = m(x - x1). 5 For the normal use gradient -1/m at the same point.',
      faded: {
        prompt: 'Complete the last step: find the gradient of the normal to y = x^3 at x = 1.',
        steps: ['Differentiate: dy/dx = 3x^2.', 'At x = 1 the tangent gradient is 3 × 1^2 = 3.', 'The normal gradient is the negative reciprocal: -1 ÷ 3 = -1/3.'],
        answer: '-1/3', accept: ['-1/3', '-0.333', '-1/3'],
        hint: 'Flip 3 to 1/3 and make it negative.', why: 'Perpendicular gradients multiply to -1, so the normal gradient is -1/3.'
      },
      misconception: 'maths-calculus-power',
      reteach: 'Find the point on the curve, differentiate to get the tangent gradient, then use m = -1/(tangent gradient) for the normal. Put the point and gradient into y - y1 = m(x - x1).',
      teachBack: [
        'The tangent gradient at a point equals dy/dx evaluated at that x-value.',
        'The normal is perpendicular to the tangent, so its gradient is the negative reciprocal.',
        'A tangent or normal equation uses y - y1 = m(x - x1) with the point on the curve.'
      ],
      terms: [
        ['tangent', 'A straight line touching a curve at one point with the same gradient as the curve there.'],
        ['normal', 'A straight line perpendicular to the tangent at the point of tangency.'],
        ['point of tangency', 'The point where the tangent or normal touches the curve.'],
        ['perpendicular gradient', 'The negative reciprocal of a gradient m, written -1/m; the two gradients multiply to -1.']
      ],
      facts: [
        ['What is the gradient of the tangent to y = x^2 at x = 4?', '8', 'dy/dx = 2x, so at x = 4 the gradient is 8.', 'Differentiate and substitute x = 4.'],
        ['A tangent has gradient 2. What is the gradient of the normal?', '-1/2;-0.5', 'The normal gradient is the negative reciprocal of 2, which is -1/2.', 'Flip 2 and make it negative.'],
        ['What is the gradient of y = x^2 at the point (2, 4)?', '4', 'dy/dx = 2x, so at x = 2 the gradient is 4.', 'Use the x-coordinate 2.'],
        ['A tangent has gradient 3. What is the gradient of the normal?', '-1/3', 'The negative reciprocal of 3 is -1/3.', 'Flip 3 and make it negative.']
      ],
      calcs: [
        ['For y = x^2 - 3x, find the gradient of the tangent at x = 5.', 7, 'dy/dx = 2x - 3, so at x = 5 the gradient is 10 - 3 = 7.', 0.001, '7', 'Differentiate then substitute x = 5.'],
        ['For y = x^2 + 2x, find the gradient of the normal at x = 1.', -0.25, 'dy/dx = 2x + 2, so the tangent gradient at x = 1 is 4. The normal gradient is -1/4 = -0.25.', 0.001, '-0.25', 'First find the tangent gradient at x = 1.']
      ],
      choice: ['What is the equation of the tangent to y = x^2 at the point (2, 4)?', ['y = 4x - 4', 'y = 4x + 4', 'y = -1/4x + 9/2', 'y = 2x'], 0, 'dy/dx = 2x gives gradient 4 at x = 2. Using y - 4 = 4(x - 2) gives y = 4x - 4.', 'Find the gradient at x = 2, then use y - y1 = m(x - x1).'],
      written: {
        p: 'Find the equation of the normal to y = x^2 + 1 at x = 2. Give your equation in the form y = mx + c.',
        kp: [
          ['tangent gradient is 4', ['2x', 'gradient 4', 'tangent gradient = 4', 'm = 4', '4']],
          ['normal gradient is -1/4', ['-1/4', '-0.25', 'negative reciprocal']],
          ['point is (2, 5)', ['(2, 5)', '(2,5)', 'x = 2', 'y = 5']],
          ['equation y = -1/4x + 11/2 or equivalent', ['y = -1/4x + 11/2', 'y=-1/4x+11/2', 'y = -x/4 + 11/2', 'y = -0.25x + 5.5', 'y=-0.25x+5.5', 'x + 4y = 22']]
        ],
        min: 3,
        model: 'For y = x^2 + 1, dy/dx = 2x, so the tangent gradient at x = 2 is 4 and the point is (2, 5). The normal gradient is -1/4. Using y - 5 = -1/4(x - 2) gives y = -1/4x + 11/2 (or x + 4y = 22).',
        w: 'The tangent gradient is 4, the normal gradient is -1/4, and the normal passes through (2, 5).',
        h: 'Find the point and tangent gradient first, then use the negative reciprocal.'
      }
    },
    {
      id: 'stationary-points', sec: 'calculus', sp: '3.4', diff: 'core', higherOnly: true, rich: true,
      title: 'Stationary points and the second derivative',
      summary: 'Find stationary points by solving dy/dx = 0 and classify them using the second derivative.',
      teach: 'A stationary point is a point where the gradient of a curve is zero, so solve dy/dx = 0. Substitute each x-value back into the original equation to find the y-coordinate. To classify the point, find the second derivative d²y/dx² by differentiating dy/dx again. If d²y/dx² is positive at the point, the curve is a minimum; if it is negative, the curve is a maximum. If the second derivative is zero, use a gradient test on either side of the point instead.',
      examples: [
        'Find the stationary point of y = x^2 - 6x + 5. dy/dx = 2x - 6 = 0 gives x = 3. Then y = 9 - 18 + 5 = -4, so the stationary point is (3, -4). Since d²y/dx² = 2 > 0, it is a minimum.',
        'For y = x^3 - 3x^2, dy/dx = 3x^2 - 6x = 3x(x - 2), so x = 0 or x = 2. The points are (0, 0) and (2, -4). d²y/dx² = 6x - 6, which is -6 at x = 0 (maximum) and 6 at x = 2 (minimum).',
        'For y = 12x - x^3, dy/dx = 12 - 3x^2 = 0 gives x^2 = 4, so x = 2 or x = -2. The stationary points are (2, 16) and (-2, -16).',
        'For y = x^3, dy/dx = 3x^2 = 0 gives x = 0, but the gradient is positive on both sides, so (0, 0) is a point of inflection rather than a maximum or minimum.'
      ],
      analogy: 'A stationary point is the top or bottom of a rollercoaster where the track is momentarily flat; the second derivative tells you whether the track curves upward like a cup or downward like a cap.',
      formal: '1 Differentiate y to get dy/dx. 2 Solve dy/dx = 0 for x. 3 Substitute each x into y to get the stationary point. 4 Differentiate again to get d²y/dx². 5 Positive means minimum, negative means maximum; zero needs a gradient check.',
      faded: {
        prompt: 'Complete the last step: classify the stationary point of y = x^2 - 10x + 1.',
        steps: ['dy/dx = 2x - 10.', 'Set 2x - 10 = 0, so x = 5.', 'd²y/dx² = 2, which is positive, so the stationary point is a minimum.'],
        answer: 'minimum', accept: ['minimum', 'min', 'local minimum'],
        hint: 'A positive second derivative means the curve curves upward.', why: 'The second derivative is 2 > 0, so the stationary point at x = 5 is a minimum.'
      },
      misconception: 'maths-calculus-power',
      reteach: 'Solve dy/dx = 0 for x, then substitute into the original equation for y. Differentiate dy/dx again: positive second derivative gives a minimum, negative gives a maximum.',
      teachBack: [
        'Stationary points occur where dy/dx = 0.',
        'Substitute the x-value into the original curve to find the y-coordinate.',
        'Positive second derivative means minimum; negative means maximum; zero needs a gradient check.'
      ],
      terms: [
        ['stationary point', 'A point on a curve where the gradient is zero.'],
        ['maximum', 'A stationary point where the curve is higher than the points on both sides; second derivative is negative.'],
        ['minimum', 'A stationary point where the curve is lower than the points on both sides; second derivative is positive.'],
        ['second derivative', 'The derivative of dy/dx, written d²y/dx², which describes how the gradient is changing.']
      ],
      facts: [
        ['Find the x-coordinate of the stationary point of y = x^2 - 4x.', '2', 'dy/dx = 2x - 4 = 0 gives x = 2.', 'Differentiate and set equal to zero.'],
        ['For y = x^3 - 3x, what are the two x-values of the stationary points?', '1 and -1;x=1 and x=-1;-1 and 1', 'dy/dx = 3x^2 - 3 = 0 gives x^2 = 1, so x = 1 or x = -1.', 'Solve 3x^2 - 3 = 0.'],
        ['For y = x^2 - 2x + 3, what is the y-coordinate of the stationary point?', '2', 'dy/dx = 2x - 2 = 0 gives x = 1, and y = 1 - 2 + 3 = 2.', 'Substitute the x-value back into y.'],
        ['What is the second derivative of y = x^4?', '12x^2', 'dy/dx = 4x^3, so d²y/dx² = 12x^2.', 'Differentiate 4x^3 again.']
      ],
      calcs: [
        ['For y = x^3 - 6x^2, find the positive x-coordinate of the stationary point.', 4, 'dy/dx = 3x^2 - 12x = 3x(x - 4) = 0, so x = 0 or x = 4; the positive value is 4.', 0.001, '4', 'Factorise 3x^2 - 12x.'],
        ['For y = x^2 - 8x + 3, find the minimum value of y.', -13, 'dy/dx = 2x - 8 = 0 gives x = 4. Then y = 4^2 - 8(4) + 3 = 16 - 32 + 3 = -13.', 0.001, '-13', 'Find x first, then substitute into y.']
      ],
      choice: ['The curve y = x^3 - 3x^2 has a stationary point at x = 2. What type of point is it?', ['Minimum', 'Maximum', 'Point of inflection', 'It is not stationary'], 0, 'd²y/dx² = 6x - 6; at x = 2 this is 12 - 6 = 6 > 0, so the point is a minimum.', 'Use the second derivative at x = 2.'],
      written: {
        p: 'Find the coordinates and type of each stationary point on y = x^3 - 3x^2.',
        kp: [
          ['solves dy/dx = 3x² - 6x = 0 to get x = 0 and x = 2', ['3x^2 - 6x', '3x² - 6x', 'x = 0', 'x = 2', '3x(x - 2)']],
          ['finds points (0, 0) and (2, -4)', ['(0, 0)', '(0,0)', '(2, -4)', '(2,-4)', '-4']],
          ['second derivative 6x - 6 is negative at x = 0 so maximum', ['6x - 6', '6x-6', 'maximum', 'max']],
          ['second derivative is positive at x = 2 so (2, -4) is a minimum', ['minimum', 'min', 'positive', '6']]
        ],
        min: 3,
        model: 'dy/dx = 3x^2 - 6x = 3x(x - 2), so x = 0 or x = 2. The points are (0, 0) and (2, -4). d²y/dx² = 6x - 6. At x = 0 this is -6 < 0, so (0, 0) is a maximum. At x = 2 this is 6 > 0, so (2, -4) is a minimum.',
        w: 'Set 3x² - 6x = 0, substitute to find y, then test d²y/dx² = 6x - 6 at each x-value.',
        h: 'Factorise the derivative, find y-values, then use the sign of the second derivative.'
      }
    },
    {
      id: 'maxima-minima-problems', sec: 'calculus', sp: '3.4', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Maxima and minima problems',
      summary: 'Set up and solve applied optimisation problems using differentiation and the second derivative.',
      teach: 'Many real problems ask for the largest area, smallest cost or maximum volume. First write a formula for the quantity to be optimised in terms of one variable, using any constraint such as a fixed perimeter to eliminate the other variable. Expand and simplify, then differentiate and solve dy/dx = 0. Substitute the x-value back into the formula to find the maximum or minimum value. Check whether the stationary point is a maximum or minimum using the second derivative or by considering the shape of the expression, and check that the answer makes sense in context.',
      examples: [
        'A rectangle has perimeter 24 cm. Let the width be x, so the length is 12 - x and area A = x(12 - x) = 12x - x^2. dA/dx = 12 - 2x = 0 gives x = 6, so the rectangle is a 6 cm square with maximum area 36 cm².',
        'A closed cuboid? Use a simpler constraint: two numbers have sum 10. Their product P = x(10 - x) = 10x - x^2; dP/dx = 10 - 2x = 0 gives x = 5, so both numbers are 5 and the maximum product is 25.',
        'A rectangular pen is made against a wall using 20 m of fencing for the other three sides. If the two equal sides are x, the side along the wall is 20 - 2x, so A = x(20 - 2x) = 20x - 2x^2. dA/dx = 20 - 4x = 0 gives x = 5, maximum area 50 m².',
        'For a rectangle with perimeter 40 cm, A = x(20 - x), so dA/dx = 20 - 2x = 0 gives x = 10 and maximum area 100 cm².'
      ],
      analogy: 'Optimisation is like tuning a radio: you adjust one dial until the signal is strongest, and calculus finds the exact dial setting where the change momentarily stops.',
      formal: '1 Write the quantity as a formula in one variable. 2 Expand. 3 Differentiate and solve derivative = 0. 4 Substitute back for the optimum value. 5 Justify maximum or minimum using the second derivative or shape, and give units.',
      faded: {
        prompt: 'Complete the last step: find the maximum product of two numbers with sum 8.',
        steps: ['Let the numbers be x and 8 - x, so P = x(8 - x) = 8x - x^2.', 'dP/dx = 8 - 2x = 0, so x = 4 and the other number is 4.', 'The maximum product is 4 × 4 = 16.'],
        answer: '16', accept: ['16', '16'],
        hint: 'Multiply 4 by 4.', why: 'The two numbers are equal at the maximum, so the product is 4 × 4 = 16.'
      },
      misconception: 'maths-calculus-power',
      reteach: 'Write a single-variable formula using the constraint, differentiate, set the derivative to zero, then substitute back for the maximum or minimum value. Check units and whether the point is a maximum or minimum.',
      teachBack: [
        'Use the constraint to write the quantity to optimise in terms of one variable.',
        'Set the derivative equal to zero to locate the optimum.',
        'Substitute the x-value back into the formula, check the type of stationary point and include units.'
      ],
      terms: [
        ['optimisation', 'Finding the maximum or minimum value of a quantity, often subject to a constraint.'],
        ['constraint', 'A fixed condition such as a fixed perimeter or total length that links the variables.'],
        ['maximum value', 'The greatest value the quantity can take; the second derivative is negative there.'],
        ['minimum value', 'The least value the quantity can take; the second derivative is positive there.']
      ],
      facts: [
        ['Two numbers add to 12. What is their maximum possible product?', '36', 'For a fixed sum the product is greatest when the numbers are equal: 6 × 6 = 36.', 'Make the numbers equal.'],
        ['A rectangle has perimeter 20 cm. What is its maximum possible area?', '25 cm^2;25 cm²;25', 'The maximum area is a square of side 20 ÷ 4 = 5 cm, with area 25 cm².', 'A square gives the largest area for a given perimeter.'],
        ['For y = x + 36/x, find the positive value of x that makes y a minimum.', '6', 'dy/dx = 1 - 36/x^2 = 0 gives x^2 = 36, so x = 6.', 'Set 1 - 36/x² = 0.'],
        ['The area of a rectangle is x(10 - x). At what value of x is the area a maximum?', '5', 'A = 10x - x^2, so dA/dx = 10 - 2x = 0 gives x = 5.', 'Differentiate and set to zero.']
      ],
      calcs: [
        ['A rectangle has perimeter 40 cm. Find its maximum possible area in cm².', 100, 'Let sides be x and 20 - x, so A = 20x - x^2. dA/dx = 20 - 2x = 0 gives x = 10, so maximum area = 10 × 10 = 100 cm².', 0.001, '100', 'The optimal rectangle is a square of side 10 cm.'],
        ['For y = 4x + 25/x (x > 0), find the minimum value of y.', 20, 'dy/dx = 4 - 25/x^2 = 0 gives x^2 = 25/4, so x = 2.5. Then y = 4(2.5) + 25/2.5 = 10 + 10 = 20.', 0.001, '20', 'Solve 4 - 25/x² = 0 first.']
      ],
      choice: ['A rectangular pen is formed against a wall using 20 m of fencing for three sides. Which area formula should be maximised if the two equal sides are x metres?', ['A = x(20 - 2x)', 'A = x(20 - x)', 'A = x(10 - 2x)', 'A = 20x'], 0, 'The fencing covers two sides of length x and one side of length 20 - 2x, so the area is x(20 - 2x).', 'Only three sides use fencing.'],
      written: {
        p: 'A rectangular enclosure is built against a wall using exactly 36 m of fencing for the other three sides. The two sides perpendicular to the wall each have length x metres. Show that the area is A = x(36 - 2x), and find the maximum area.',
        kp: [
          ['third side is 36 - 2x', ['36 - 2x', '36 − 2x', '36-2x']],
          ['area formula A = x(36 - 2x) = 36x - 2x²', ['x(36 - 2x)', '36x - 2x^2', '36x - 2x²', '36x-2x²']],
          ['sets dA/dx = 36 - 4x = 0 to get x = 9', ['36 - 4x', '36-4x', 'x = 9', 'x=9']],
          ['maximum area is 162 m²', ['162', '9 × 18', '9 x 18']]
        ],
        min: 3,
        model: 'The fencing forms two sides of length x and one side of length 36 - 2x, so A = x(36 - 2x) = 36x - 2x^2. Then dA/dx = 36 - 4x = 0 gives x = 9. The third side is 36 - 18 = 18 m, so the maximum area is 9 × 18 = 162 m².',
        w: 'Substitute x = 9 into A = x(36 - 2x): 9 × 18 = 162 m².',
        h: 'Differentiate A = 36x - 2x², solve dA/dx = 0, then find the area.'
      }
    },
    {
      id: 'rates-of-change', sec: 'calculus', sp: '3.4', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Rates of change',
      summary: 'Interpret dy/dx as a rate of change, use units and decide when a quantity is increasing or decreasing.',
      teach: 'The derivative dy/dx measures how fast y changes as x changes. If y is a volume and x is time, dy/dx is the rate of change of volume with respect to time, with units such as cm³ per second. If dy/dx is positive at a point the quantity is increasing; if negative it is decreasing; if zero it is momentarily not changing. Substitute the given value into the derivative to find the rate at that instant, and always state the units.',
      examples: [
        'The volume of a cube of side x cm is V = x^3. Then dV/dx = 3x^2, so when x = 4 cm the volume increases at 3 × 16 = 48 cm³ per cm of side length.',
        'A balloon radius r cm has area A = 4πr² (use surface area model). Then dA/dr = 8πr; at r = 3 cm, dA/dr = 24π ≈ 75.4 cm² per cm.',
        'The temperature T °C after t minutes is T = 80 - 2t^2. Then dT/dt = -4t, so at t = 3 minutes it is changing at -12 °C per minute (cooling).'
      ],
      terms: [
        ['rate of change', 'How one quantity changes with respect to another, given by a derivative.'],
        ['derivative', 'The instantaneous rate of change of y with respect to x, written dy/dx.'],
        ['increasing function', 'A function whose gradient is positive, so its value rises as x increases.'],
        ['decreasing function', 'A function whose gradient is negative, so its value falls as x increases.']
      ],
      facts: [
        ['If y = x^2, what is the rate of change dy/dx at x = 5?', '10', 'dy/dx = 2x, so at x = 5 the rate is 10.', 'Differentiate and substitute x = 5.'],
        ['If s = t^3, what is ds/dt at t = 2?', '12', 'ds/dt = 3t^2, so at t = 2 it is 3 × 4 = 12.', 'Differentiate t^3.'],
        ['If a quantity has a negative derivative at a point, is it increasing or decreasing there?', 'decreasing', 'A negative gradient means the quantity is falling as the variable increases.', 'Negative gradient means falling.'],
        ['The volume of a sphere is V = 4/3 πr^3. What is dV/dr?', '4πr^2', 'Differentiate 4/3 πr^3: 4/3 × 3 = 4, so dV/dr = 4πr^2.', 'Multiply by 3 and reduce the power to 2.']
      ],
      calcs: [
        ['The volume of a cube is V = x^3 cm³. Find dV/dx when x = 4.', 48, 'dV/dx = 3x^2, so at x = 4: 3 × 16 = 48.', 0.001, '48', 'Differentiate x^3 and substitute x = 4.'],
        ['The area of a circle is A = πr². Find dA/dr when r = 3, correct to 2 decimal places.', 18.85, 'dA/dr = 2πr, so at r = 3: 6π = 18.849... = 18.85.', 0.01, '18.85', 'Differentiate πr² to get 2πr.']
      ],
      choice: ['P pounds is a cost and t is time in years. What are the units of dP/dt?', ['Pounds per year', 'Years per pound', 'Pounds', 'Years'], 0, 'dP/dt is the change in P per unit change in t, so its units are pounds per year.', 'The units are y-units per x-unit.'],
      written: {
        p: 'A quantity y changes with time t according to y = t^3 - 6t^2 + 9t. Find dy/dt and explain what a negative value of dy/dt means in this context.',
        kp: [
          ['dy/dt = 3t² - 12t + 9', ['3t^2 - 12t + 9', '3t² - 12t + 9', '3t^2-12t+9']],
          ['negative means y is decreasing as t increases', ['decreasing', 'falling', 'going down', 'reducing']],
          ['the rate is the change in y per unit time', ['per unit time', 'rate of change', 'units of t', 'each unit of time', 'per unit']]
        ],
        min: 2,
        model: 'dy/dt = 3t^2 - 12t + 9. A negative value means y is decreasing as time t increases, at a rate measured in units of y per unit of time.',
        w: 'Differentiate term by term and interpret the sign as the direction of change.',
        h: 'Differentiate t^3, -6t^2 and 9t separately.'
      }
    },
    {
      id: 'differentiation-kinematics', sec: 'calculus', sp: '3.4', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Differentiation in kinematics',
      summary: 'Use differentiation to find velocity from displacement and acceleration from velocity.',
      teach: 'For motion in a straight line, displacement s is a function of time t. Velocity is the rate of change of displacement, v = ds/dt. Acceleration is the rate of change of velocity, a = dv/dt = d²s/dt². Differentiate the displacement equation to get velocity, then differentiate again for acceleration. Velocity is zero at turning points of displacement, and acceleration tells whether the velocity is increasing or decreasing.',
      examples: [
        's = t^3 - 6t^2 + 9t. Then v = ds/dt = 3t^2 - 12t + 9 and a = dv/dt = 6t - 12.',
        'At t = 2: v = 3(4) - 24 + 9 = -3 and a = 12 - 12 = 0.',
        'For s = 20t - 5t^2, v = 20 - 10t. Velocity is zero when 20 - 10t = 0, so t = 2, and the acceleration is a = -10.'
      ],
      terms: [
        ['displacement', 'The position of an object measured from a fixed point, often denoted s.'],
        ['velocity', 'The rate of change of displacement with respect to time, v = ds/dt.'],
        ['acceleration', 'The rate of change of velocity with respect to time, a = dv/dt = d²s/dt².'],
        ['kinematics', 'The study of motion using displacement, velocity and acceleration.']
      ],
      facts: [
        ['If s = t^2, what is the velocity v?', '2t', 'Velocity is ds/dt = 2t.', 'Differentiate s with respect to t.'],
        ['If s = t^3, what is the acceleration a?', '6t', 'v = 3t^2 and a = dv/dt = 6t.', 'Differentiate twice.'],
        ['At the maximum height of a projectile, what is its velocity?', '0', 'At maximum height the displacement stops increasing momentarily, so ds/dt = 0.', 'The vertical velocity is momentarily zero.'],
        ['If s = 4t - t^2, what is v at t = 1?', '2', 'v = 4 - 2t, so at t = 1 v = 2.', 'Differentiate then substitute t = 1.']
      ],
      calcs: [
        ['A particle has displacement s = t^3 - 3t^2 for t ≥ 0. Find its velocity at t = 2.', 0, 'v = ds/dt = 3t^2 - 6t, so at t = 2: 12 - 12 = 0.', 0.001, '0', 'Differentiate once and substitute t = 2.'],
        ['For s = t^3 - 3t^2, find the acceleration at t = 2.', 6, 'v = 3t^2 - 6t, so a = 6t - 6; at t = 2 this is 12 - 6 = 6.', 0.001, '6', 'Differentiate twice to get acceleration.']
      ],
      choice: ['A particle has displacement s = t^3 - 6t^2. What is its acceleration?', ['6t - 12', '3t^2 - 12t', '6t', '3t - 12'], 0, 'v = ds/dt = 3t^2 - 12t, then a = dv/dt = 6t - 12.', 'Differentiate twice.'],
      written: {
        p: 'A particle moves with displacement s = t^3 - 3t^2 + 2 metres after t seconds. Find the times when the velocity is zero and the acceleration at each of those times.',
        kp: [
          ['v = 3t² - 6t', ['3t^2 - 6t', '3t² - 6t', '3t^2-6t', '3t²-6t']],
          ['solves 3t² - 6t = 0 to get t = 0 and t = 2', ['t = 0', 't=0', 't = 2', 't=2', '3t(t - 2)']],
          ['a = 6t - 6', ['6t - 6', '6t-6']],
          ['accelerations are -6 at t = 0 and 6 at t = 2', ['-6', '6']]
        ],
        min: 3,
        model: 'v = ds/dt = 3t^2 - 6t = 3t(t - 2), so v = 0 when t = 0 or t = 2. Acceleration a = dv/dt = 6t - 6, so a = -6 m/s² at t = 0 and a = 6 m/s² at t = 2.',
        w: 'Differentiate once for velocity and solve v = 0; differentiate again for acceleration and substitute each time.',
        h: 'Factorise v = 3t² - 6t, then use a = 6t - 6.'
      }
    },
    {
      id: 'calculus-curve-sketching', sec: 'calculus', sp: '3.4', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Using calculus to sketch curves',
      summary: 'Use derivatives, stationary points and intercepts to sketch and describe polynomial curves.',
      teach: 'Calculus helps you sketch a curve accurately. Find where the curve crosses the y-axis by setting x = 0, and find x-intercepts by solving y = 0 where possible. Solve dy/dx = 0 to locate turning points and classify each as a maximum or minimum. The sign of dy/dx tells you where the curve is increasing (positive) or decreasing (negative). Combine these features with the general shape of the polynomial to draw a smooth curve through the key points.',
      examples: [
        'For y = x^3 - 3x, dy/dx = 3x^2 - 3 = 0 gives x = ±1. The points are (-1, 2) and (1, -2); the curve crosses the x-axis at x = 0, ±√3.',
        'For y = x^2 - 4x + 3 = (x - 1)(x - 3), the curve crosses the x-axis at x = 1 and x = 3, has y-intercept 3 and minimum at (2, -1).',
        'For y = x^3 - 3x^2 = x^2(x - 3), stationary points are at x = 0 (maximum, y = 0) and x = 2 (minimum, y = -4); the curve touches the x-axis at 0 and crosses at 3.'
      ],
      terms: [
        ['turning point', 'A stationary point where a curve changes from increasing to decreasing (maximum) or vice versa (minimum).'],
        ['increasing', 'A section of a curve where dy/dx > 0 and y rises as x increases.'],
        ['decreasing', 'A section of a curve where dy/dx < 0 and y falls as x increases.'],
        ['curve sketching', 'Drawing a curve using key features such as intercepts, turning points and trend.']
      ],
      facts: [
        ['If dy/dx > 0 on an interval, is the curve increasing or decreasing?', 'increasing', 'A positive gradient means y rises as x increases.', 'Positive gradient means going up from left to right.'],
        ['What is the stationary point of y = -x^2?', '(0, 0);0,0', 'dy/dx = -2x = 0 gives x = 0 and y = 0; it is a maximum.', 'Differentiate -x² and set to zero.'],
        ['Where does y = x^2 - 4x + 3 cross the y-axis?', '(0, 3);y = 3;(0,3)', 'Set x = 0 to get y = 3, so the y-intercept is (0, 3).', 'Substitute x = 0.'],
        ['Find the x-values of the stationary points of y = x^3 - 3x.', '1 and -1;-1 and 1', 'dy/dx = 3x^2 - 3 = 0 gives x^2 = 1, so x = ±1.', 'Solve 3x² - 3 = 0.']
      ],
      calcs: [
        ['For y = x^3 - 6x^2 + 9x, find the larger x-coordinate of the stationary points.', 3, 'dy/dx = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0, so x = 1 or x = 3; the larger is 3.', 0.001, '3', 'Factorise 3x² - 12x + 9.'],
        ['For y = x^3 - 3x, find the y-coordinate of the local minimum.', -2, 'dy/dx = 3x^2 - 3 = 0 gives x = 1 or -1; at x = 1, y = 1 - 3 = -2.', 0.001, '-2', 'At x = 1 the curve has its local minimum.']
      ],
      choice: ['Which set gives the x-coordinates of the stationary points of y = x^3 + 3x^2?', ['x = -2 and x = 0', 'x = 0 and x = 3', 'x = 2 and x = 0', 'x = -3 and x = 0'], 0, 'dy/dx = 3x^2 + 6x = 3x(x + 2) = 0, so x = -2 or x = 0.', 'Differentiate and factorise 3x² + 6x.'],
      written: {
        p: 'Use calculus to describe the key features of the curve y = x^3 - 3x^2 and sketch its shape. Include the stationary points and their types.',
        kp: [
          ['dy/dx = 3x² - 6x = 0 gives x = 0 and x = 2', ['3x^2 - 6x', '3x² - 6x', 'x = 0', 'x = 2', '3x(x - 2)']],
          ['stationary points are (0, 0) and (2, -4)', ['(0, 0)', '(0,0)', '(2, -4)', '(2,-4)', '-4']],
          ['(0, 0) is a maximum and (2, -4) is a minimum', ['maximum', 'max', 'minimum', 'min']],
          ['curve touches x-axis at 0 and crosses at 3, with positive cubic shape', ['x^2(x - 3)', 'touches', 'crosses at 3', 'x = 3', 'positive cubic']]
        ],
        min: 3,
        model: 'dy/dx = 3x^2 - 6x = 3x(x - 2), so stationary points occur at x = 0 and x = 2. The points are (0, 0) and (2, -4). The second derivative 6x - 6 is negative at x = 0, so (0, 0) is a maximum, and positive at x = 2, so (2, -4) is a minimum. Since y = x^2(x - 3), the curve touches the x-axis at 0 and crosses at 3, rising to +∞ as x increases.',
        w: 'Use the derivative for turning points, the second derivative for their types, and the factorised form for intercepts.',
        h: 'Factorise the derivative and the original expression.'
      }
    },
    {
      id: 'calculus-problem-solving', sec: 'calculus', sp: '3.4', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Calculus problem solving',
      summary: 'Combine differentiation with geometry, algebra and rates to solve multi-step reasoning problems.',
      teach: 'Exam questions often mix calculus with another topic. Read the problem carefully and identify the quantity to be found. Draw a diagram or set up variables, use geometry or algebra to write a formula, then differentiate. If the question asks for a gradient, tangent, normal, stationary point, maximum or minimum, choose the matching calculus tool. If a context gives units or a constraint, carry them through and check the answer is sensible. For a proof or justification, show the differentiation explicitly and explain why the stationary point is the required maximum or minimum.',
      examples: [
        'Find the gradient of y = x^3 - 2x at x = 2: dy/dx = 3x^2 - 2, so the gradient is 3(4) - 2 = 10.',
        'A curve has y = x^2 - 4x + 1. Its tangent at x = 3 has gradient 2x - 4 = 2 and passes through (3, -2), so the tangent is y = 2x - 8; the normal gradient is -1/2.',
        'Find the minimum value of y = x^3 - 12x + 5 for x > 0: dy/dx = 3x^2 - 12 = 0 gives x = 2; y = 8 - 24 + 5 = -11.',
        'A rectangle has perimeter 28 cm. With sides x and 14 - x, area A = 14x - x^2, so dA/dx = 14 - 2x = 0 gives x = 7 and maximum area 49 cm².'
      ],
      analogy: 'A calculus problem is like a detective case: identify what you want, gather the formula and the constraint, then use the derivative as your key clue to the exact point where something is largest, smallest, steepest or stationary.',
      formal: '1 Identify the target (gradient, tangent, normal, stationary point, optimum or rate). 2 Build the formula from the geometry or context. 3 Differentiate. 4 Solve the equation or evaluate at the given point. 5 Check the type of point, units and reasonableness.',
      faded: {
        prompt: 'Complete the last step: a rectangle has perimeter 20 cm. Its area is A = x(10 - x). Find the maximum area.',
        steps: ['Expand: A = 10x - x^2.', 'Differentiate and solve: dA/dx = 10 - 2x = 0, so x = 5.', 'The other side is 10 - 5 = 5 cm, so the maximum area is 5 × 5 = 25 cm².'],
        answer: '25', accept: ['25', '25 cm^2', '25 cm²'],
        hint: 'Substitute x = 5 into A = x(10 - x).', why: 'The maximum area is a 5 cm by 5 cm square, giving 25 cm².'
      },
      misconception: 'maths-mixed-problem',
      reteach: 'Break a mixed calculus problem into two stages: first get a formula for the quantity using the geometry or algebra, then apply the correct calculus step (gradient, tangent, stationary point or optimum). Write down what each symbol means and keep units.',
      teachBack: [
        'Identify the target quantity and build a formula from the geometry or context before differentiating.',
        'Use dy/dx for gradients and rates, and solve dy/dx = 0 for stationary points and optima.',
        'Check the type of stationary point and whether the final answer makes sense with units.'
      ],
      terms: [
        ['optimisation', 'Finding and justifying a maximum or minimum value in a context.'],
        ['stationary point', 'A point where dy/dx = 0, found by solving the derivative equation.'],
        ['tangent', 'A line touching a curve at a point with gradient equal to dy/dx there.'],
        ['rate of change', 'The derivative interpreted as change in one quantity per unit change in another.']
      ],
      facts: [
        ['Find the gradient of y = x^3 - 2x at x = 2.', '10', 'dy/dx = 3x^2 - 2, so at x = 2: 12 - 2 = 10.', 'Differentiate and substitute x = 2.'],
        ['What is the gradient of the tangent to y = x^2 at x = 5?', '10', 'dy/dx = 2x, so at x = 5 the gradient is 10.', 'Use dy/dx = 2x.'],
        ['Find the x-coordinate of the stationary point of y = x^2 - 10x + 7.', '5', 'dy/dx = 2x - 10 = 0 gives x = 5.', 'Set 2x - 10 = 0.'],
        ['For y = 12x - x^2, at what x is y a maximum?', '6', 'dy/dx = 12 - 2x = 0 gives x = 6.', 'Differentiate and set to zero.']
      ],
      calcs: [
        ['For y = x^3 - 12x + 5, find the positive x-coordinate of the stationary point.', 2, 'dy/dx = 3x^2 - 12 = 0 gives x^2 = 4, so the positive value is x = 2.', 0.001, '2', 'Solve 3x² - 12 = 0.'],
        ['For y = x^3 - 12x + 5, find the value of y at the positive stationary point.', -11, 'At x = 2, y = 2^3 - 12(2) + 5 = 8 - 24 + 5 = -11.', 0.001, '-11', 'Substitute x = 2 into the original equation.']
      ],
      choice: ['The tangent to y = x^2 - 4x + 1 at x = 3 has which gradient?', ['2', '6', '-2', '10'], 0, 'dy/dx = 2x - 4; at x = 3 this gives 6 - 4 = 2.', 'Differentiate, then substitute x = 3.'],
      written: {
        p: 'A rectangular pen is built against a wall using 20 m of fencing for the other three sides. The two sides perpendicular to the wall each have length x metres. Use calculus to find the value of x that gives the maximum area, and find that maximum area.',
        kp: [
          ['writes area A = x(20 - 2x) = 20x - 2x²', ['x(20 - 2x)', '20x - 2x^2', '20x - 2x²', '20x-2x²']],
          ['differentiates to dA/dx = 20 - 4x', ['20 - 4x', '20-4x', 'dA/dx = 20 - 4x']],
          ['solves dA/dx = 0 to get x = 5', ['x = 5', 'x=5', '20 = 4x']],
          ['maximum area is 50 m²', ['50', '50 m', '5 × 10', '5 x 10']]
        ],
        min: 3,
        model: 'The side along the wall is 20 - 2x metres, so A = x(20 - 2x) = 20x - 2x^2. Differentiating gives dA/dx = 20 - 4x. Setting this to zero gives 20 - 4x = 0, so x = 5. The other side is 20 - 10 = 10 m and the maximum area is 5 × 10 = 50 m². Since d²A/dx² = -4 < 0, this is a maximum.',
        w: 'Build the area formula from the fencing constraint, differentiate, solve for x and substitute back to get 50 m².',
        h: 'Only three sides are fenced: two of length x and one of length 20 - 2x.'
      }
    }
  ];
});
