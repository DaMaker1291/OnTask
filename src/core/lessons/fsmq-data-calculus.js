/* OCR FSMQ 6993 course data: Calculus (CA1-CA15). */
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
      id: 'differentiation-first-principles', sec: 'calculus', sp: 'CA2', diff: 'stretch', beyond: true,
      beyondNote: 'Beyond 6993 · optional enrichment',
      title: 'Differentiation from first principles',
      summary: 'Build the derivative of a function as the limit of chord gradients, and use it to differentiate x^2.',
      teach: 'The gradient of the chord between (x, f(x)) and (x + h, f(x + h)) is [f(x + h) - f(x)] / h. As h gets close to 0, the chord turns towards the tangent at x, so the tangent gradient is the limit of this expression as h tends to 0. This limit is the derivative f prime of x, written dy/dx. For f(x) = x^2, expand (x + h)^2 - x^2 = 2xh + h^2, divide by h to get 2x + h for h not 0, and let h tend to 0 to obtain 2x.',
      examples: [
        'Differentiate f(x) = x^2 from first principles. Step 1 form [f(x + h) - f(x)] / h = [(x + h)^2 - x^2] / h. Step 2 expand: (x^2 + 2xh + h^2 - x^2) / h = (2xh + h^2) / h. Step 3 cancel h: 2x + h. Step 4 let h tend to 0: the limit is 2x, so dy/dx = 2x.',
        'Find the tangent gradient to y = x^2 at x = 3 using first principles. Step 1 the chord gradient simplifies to 2x + h. Step 2 at x = 3 this is 6 + h. Step 3 as h tends to 0, 6 + h tends to 6. The tangent gradient is 6.'
      ],
      terms: [
        ['chord', 'A straight line segment joining two points on a curve.'],
        ['limit', 'The value a quantity approaches as a variable gets closer and closer to a target value.'],
        ['derivative', 'The gradient of the tangent to a curve at a point, also called the gradient function.'],
        ['tangent', 'A straight line that touches a curve at one point and has the same gradient as the curve there.']
      ],
      facts: [
        ['In first principles differentiation, which increment tends to zero to give the tangent gradient?', 'h', 'The chord uses a step h; letting h tend to 0 moves the chord onto the tangent.', 'It is the small run added to x.'],
        ['For f(x) = x^2, simplify [f(x + h) - f(x)] / h for h not equal to 0.', '2x+h;h+2x', '(x + h)^2 - x^2 = 2xh + h^2; dividing by h gives 2x + h.', 'Expand the bracket, then divide each term by h.'],
        ['For f(x) = x^2, what is the derivative at x = 3?', '6', 'The derivative is 2x, so at x = 3 it is 6.', 'Differentiate first, then substitute x = 3.'],
        ['The gradient of a chord tends to which gradient as h tends to 0?', 'tangent gradient;gradient of tangent;tangent;derivative', 'The chord approaches the tangent, so its gradient approaches the tangent gradient.', 'Picture the second point sliding towards the first.']
      ],
      calcs: [
        ['For f(x) = x^2, the chord gradient between x and x + h is 2x + h. Calculate this chord gradient when x = 4 and h = 0.5.', 8.5, '2x + h = 2(4) + 0.5 = 8 + 0.5 = 8.5.', 0.001, '8.5', 'Substitute x = 4 and h = 0.5 into 2x + h.'],
        ['For f(x) = x^2, use first principles to find the tangent gradient at x = 5.', 10, 'The chord gradient is 2x + h. At x = 5 this is 10 + h, which tends to 10 as h tends to 0.', 0.001, '10', 'Let h tend to 0 in 2x + h, then put x = 5.']
      ],
      choice: ['Which expression is the first step when differentiating f(x) = x^2 from first principles?', ['[f(x + h) - f(x)] / h', 'f(x + h) + f(x)', '[f(x) - f(0)] / x', 'x^2'], 0, 'First principles starts with the chord gradient [f(x + h) - f(x)] / h.', 'Write the change in y divided by the change in x.'],
      written: {
        p: 'Explain how first principles leads to the derivative of f(x) = x^2. Include the key algebraic steps.',
        kp: [
          ['forms chord gradient [f(x+h)-f(x)]/h', ['chord', 'f(x + h) - f(x)', 'f(x+h)-f(x)', 'over h', 'divided by h']],
          ['expands and cancels h to get 2x+h', ['2x + h', '2xh + h^2', 'cancel h', 'expand']],
          ['lets h tend to 0 to get 2x', ['h tends to 0', 'h -> 0', 'limit', '2x']]
        ],
        min: 3,
        model: 'Form the chord gradient [f(x + h) - f(x)] / h = [(x + h)^2 - x^2] / h. Expand to get (2xh + h^2) / h and cancel h to leave 2x + h. Let h tend to 0; the limit is 2x, so the derivative is 2x.',
        w: 'Start with the chord gradient, simplify it to 2x + h, then take the limit as h tends to 0.',
        h: 'Use the three stages: chord, simplify, limit.'
      }
    },
    {
      id: 'differentiate-powers', sec: 'calculus', sp: 'CA1', diff: 'foundation',
      title: 'Differentiating powers of x',
      summary: 'Use the power rule to differentiate terms of the form kx^n for a positive integer or zero.',
      teach: 'To differentiate y = kx^n, multiply the coefficient k by the power n and subtract 1 from the power. In symbols, if y = kx^n then dy/dx = knx^(n-1). For example, y = 4x^5 gives dy/dx = 20x^4. A constant term, such as 7, has derivative 0 because its graph is horizontal. To find the gradient at a particular point, differentiate first and then substitute the x-value.',
      examples: [
        'Differentiate y = x^4. Step 1 bring the power 4 down in front and subtract 1 from the power: 4x^(4-1) = 4x^3. Step 2 at x = 2 the gradient is 4(2)^3 = 32.',
        'Differentiate y = 5x^3. Step 1 multiply 5 by the power 3 to get 15. Step 2 subtract 1 from the power to get x^2. So dy/dx = 15x^2.'
      ],
      terms: [
        ['derivative', 'The gradient function of a curve, giving the gradient at each value of x.'],
        ['power rule', 'The rule that kx^n differentiates to knx^(n-1).'],
        ['constant', 'A term with no variable, such as 7; its derivative is 0.'],
        ['gradient function', 'An expression such as dy/dx that gives the gradient of a curve at any x.']
      ],
      facts: [
        ['Differentiate y = x^6 with respect to x.', '6x^5', 'Multiply by the power 6 and reduce the power to 5: dy/dx = 6x^5.', 'Power rule: n x^(n-1).'],
        ['Differentiate y = 5x^3 with respect to x.', '15x^2', '5 times 3 is 15; the power drops from 3 to 2.', 'Multiply the coefficient by 3.'],
        ['What is the derivative of the constant y = 11?', '0', 'A constant has zero gradient, so its derivative is 0.', 'A horizontal line has gradient 0.'],
        ['For y = x^5, what is the gradient when x = 2?', '80', 'dy/dx = 5x^4, so at x = 2 the gradient is 5 times 16 = 80.', 'Differentiate first, then substitute x = 2.']
      ],
      calcs: [
        ['Find the gradient of y = 2x^4 at x = 3.', 216, 'dy/dx = 8x^3. At x = 3 this is 8 times 27 = 216.', 0.001, '216', 'Differentiate to get 8x^3, then substitute x = 3.'],
        ['Find the gradient of y = x^3 + 4x at x = 2.', 16, 'dy/dx = 3x^2 + 4. At x = 2 this is 3(4) + 4 = 16.', 0.001, '16', 'Differentiate each term, then substitute x = 2.']
      ],
      choice: ['What is the derivative of y = 7x^4?', ['28x^3', '7x^3', '28x^4', '4x^3'], 0, 'Multiply the coefficient 7 by the power 4 and reduce the power to 3: 28x^3.', 'Multiply by the power and subtract 1 from it.'],
      written: {
        p: 'Explain the power rule for differentiating y = kx^n, and state the derivative of a constant. Give one example.',
        kp: [
          ['multiply the coefficient by the power', ['multiply', 'coefficient', 'times the power', 'kn']],
          ['subtract 1 from the power', ['subtract 1', 'reduce the power', 'n-1', 'minus 1']],
          ['derivative of a constant is 0', ['constant', '0', 'zero']],
          ['correct example', ['example', 'e.g.', 'x^', '4x']]
        ],
        min: 3,
        model: 'For y = kx^n, multiply the coefficient by the power n and subtract 1 from the power: dy/dx = knx^(n-1). The derivative of a constant is 0. For example, y = 5x^3 differentiates to 15x^2.',
        w: 'State the multiply-and-subtract rule, mention the constant case and show a correct example.',
        h: 'Say what happens to the number in front and what happens to the power.'
      }
    },
    {
      id: 'differentiate-sums', sec: 'calculus', sp: 'CA1', diff: 'foundation',
      title: 'Differentiating sums and differences',
      summary: 'Differentiate a polynomial term by term, including negative coefficients and constant terms.',
      teach: 'Differentiate a sum or difference one term at a time. If y = ax^m + bx^n + c, then dy/dx = amx^(m-1) + bnx^(n-1), and the constant c differentiates to 0. Keep the plus or minus sign with each term, and multiply the coefficient by its own power before reducing that power by 1. A polynomial can be differentiated as it stands when it is written as a sum of powers.',
      examples: [
        'Differentiate y = 3x^4 - 2x^2 + 7x - 5. Step 1 differentiate each term: 12x^3, -4x, 7 and 0. Step 2 combine: dy/dx = 12x^3 - 4x + 7.',
        'Differentiate y = 5x^3 - x^2 + 8. Step 1 the terms give 15x^2, -2x and 0. Step 2 so dy/dx = 15x^2 - 2x. At x = 2 the gradient is 60 - 4 = 56.'
      ],
      terms: [
        ['polynomial', 'A sum of terms that are multiples of non-negative whole-number powers of x.'],
        ['sum rule', 'The rule that the derivative of a sum is the sum of the derivatives of its terms.'],
        ['term', 'A part of an expression separated by plus or minus signs, such as -2x^2.'],
        ['coefficient', 'The number multiplying a power of x in a term, including its sign.']
      ],
      facts: [
        ['Differentiate y = 4x^3 - 2x + 9 with respect to x.', '12x^2-2', 'The terms differentiate to 12x^2, -2 and 0, giving 12x^2 - 2.', 'Differentiate each term separately.'],
        ['Differentiate y = 2x^5 + 3x^2 with respect to x.', '10x^4+6x', '2x^5 gives 10x^4 and 3x^2 gives 6x.', 'Use the power rule on each term.'],
        ['If y = 6x^2 - 5x, what is dy/dx?', '12x-5', '6x^2 gives 12x and -5x gives -5.', 'The derivative of -5x is -5.'],
        ['What is the derivative of y = x^2 - 8x + 15?', '2x-8', 'x^2 gives 2x, -8x gives -8 and 15 gives 0.', 'The constant disappears.']
      ],
      calcs: [
        ['For y = 3x^3 - 2x^2 + x, calculate dy/dx when x = 2.', 29, 'dy/dx = 9x^2 - 4x + 1. At x = 2 this is 36 - 8 + 1 = 29.', 0.001, '29', 'Differentiate term by term, then put x = 2.'],
        ['For y = 5x^2 - 6x, calculate dy/dx when x = 3.', 24, 'dy/dx = 10x - 6. At x = 3 this is 30 - 6 = 24.', 0.001, '24', 'Differentiate to get 10x - 6, then substitute x = 3.']
      ],
      choice: ['What is the derivative of y = 4x^3 - 3x^2 + 5x?', ['12x^2 - 6x + 5', '12x^2 - 6x', '4x^2 - 3x + 5', '12x^3 - 6x^2 + 5x'], 0, '4x^3 gives 12x^2, -3x^2 gives -6x, and 5x gives 5, so dy/dx = 12x^2 - 6x + 5.', 'Differentiate each of the three terms and keep the signs.'],
      written: {
        p: 'Explain how to differentiate a sum of power terms. Give a worked example.',
        kp: [
          ['differentiate term by term', ['term by term', 'each term', 'separately', 'sum of the derivatives']],
          ['multiply by the power and reduce it by 1', ['multiply', 'power', 'subtract 1', 'reduce', 'n-1']],
          ['constant differentiates to 0', ['constant', 'zero', '0']],
          ['correct worked example', ['example', 'e.g.', 'x^', 'dy/dx']]
        ],
        min: 3,
        model: 'Differentiate each term separately using the power rule: multiply by the power and reduce the power by 1. The derivative of a constant is 0. For example, y = 3x^4 - 2x^2 + 7x - 5 gives dy/dx = 12x^3 - 4x + 7.',
        w: 'Use the term-by-term rule, state the power rule, mention the constant and give a correct example.',
        h: 'Write one line for each term.'
      }
    },
    {
      id: 'gradient-rate-of-change', sec: 'calculus', sp: 'CA2', diff: 'foundation',
      title: 'Gradient function and rate of change',
      summary: 'Interpret dy/dx as the gradient of a curve and as the rate of change of y with respect to x.',
      teach: 'The derivative dy/dx is also called the gradient function. At a value of x it gives the gradient of the curve at that point. It also gives the instantaneous rate of change of y with respect to x: how fast y is changing when x changes. To find it at a given x, differentiate first and then substitute the x-value into the derivative. The notation f prime of x means the same as dy/dx for y = f(x).',
      examples: [
        'For y = x^2 + 3x, find the gradient at x = 2 and the rate of change at x = 2. Step 1 differentiate: dy/dx = 2x + 3. Step 2 substitute x = 2: 2(2) + 3 = 7. Both the gradient and the rate of change are 7.',
        'The volume of a cube with side x has V = x^3. Step 1 dV/dx = 3x^2. Step 2 at x = 4 the rate of change is 3(4)^2 = 48. This tells you how fast V changes as x changes near 4.'
      ],
      terms: [
        ['rate of change', 'How quickly one quantity changes with respect to another, given by a derivative.'],
        ['gradient function', 'The derivative dy/dx, which gives the gradient at every point of a curve.'],
        ['instantaneous rate', 'The rate of change at one exact value, found from the derivative rather than a chord.'],
        ['functional notation', 'Writing a derivative as f prime of x for y = f(x).']
      ],
      facts: [
        ['What does dy/dx measure at a point on a curve?', 'gradient;rate of change;gradient of curve', 'dy/dx gives the gradient of the curve and the rate of change of y with respect to x.', 'Think slope and how fast y changes.'],
        ['If y = x^2 + 3x, what is dy/dx at x = 2?', '7', 'dy/dx = 2x + 3, so at x = 2 it is 7.', 'Differentiate, then substitute x = 2.'],
        ['If V = 4x^3, what is dV/dx when x = 2?', '48', 'dV/dx = 12x^2, so at x = 2 it is 12 times 4 = 48.', 'Differentiate V first.'],
        ['Which notation also means the derivative of y = f(x)?', "f'(x);f prime of x;dy/dx", 'f prime of x and dy/dx both name the derivative of f(x).', 'It is the gradient function.']
      ],
      calcs: [
        ['Find the gradient of y = x^2 + 5x at x = 4.', 13, 'dy/dx = 2x + 5. At x = 4 this is 8 + 5 = 13.', 0.001, '13', 'Differentiate and substitute x = 4.'],
        ['Given y = 2x^3 - x, calculate the rate of change of y with respect to x at x = 3.', 53, 'dy/dx = 6x^2 - 1. At x = 3 this is 6(9) - 1 = 53.', 0.001, '53', 'Differentiate to get 6x^2 - 1, then put x = 3.']
      ],
      choice: ['For y = x^2 - 4x, what is the gradient at x = 5?', ['6', '10', '1', '21'], 0, 'dy/dx = 2x - 4, so at x = 5 the gradient is 10 - 4 = 6.', 'Differentiate x^2 - 4x to get 2x - 4.'],
      written: {
        p: 'Explain what the gradient function tells you, and how to find the rate of change at a particular value of x.',
        kp: [
          ['gradient of curve at a point', ['gradient', 'slope', 'tangent']],
          ['rate of change of y with respect to x', ['rate of change', 'how fast', 'change in y']],
          ['differentiate then substitute x', ['differentiate', 'substitute', 'put x', 'derivative']]
        ],
        min: 2,
        model: 'The gradient function gives the gradient of the curve at each point and the rate of change of y with respect to x. Differentiate to find dy/dx, then substitute the required x-value. For example, y = x^2 + 3x gives dy/dx = 2x + 3, so at x = 2 the rate of change is 7.',
        w: 'Mention both the gradient and the rate of change, then describe differentiating and substituting.',
        h: 'Two meanings: slope and speed of change. Then differentiate and substitute.'
      }
    },
    {
      id: 'tangent-gradient', sec: 'calculus', sp: 'CA3', diff: 'core',
      title: 'The gradient of a tangent',
      summary: 'Find the gradient of the tangent to a curve at a point by evaluating the derivative there.',
      teach: 'The tangent to a curve at a point is a straight line that touches the curve there and has the same gradient as the curve. Because dy/dx gives the curve gradient at x, the tangent gradient at a point is the value of dy/dx at that x-coordinate. Differentiate the equation of the curve, substitute the x-coordinate of the point, and that number is the tangent gradient. You do not need the y-coordinate to find the gradient.',
      examples: [
        'Find the gradient of the tangent to y = x^3 - 2x at the point where x = 2. Step 1 differentiate: dy/dx = 3x^2 - 2. Step 2 substitute x = 2: 3(4) - 2 = 10. The tangent gradient is 10. The point is (2, 4).',
        'For y = 3x^2 - 4x + 1 at x = -1: Step 1 differentiate: dy/dx = 6x - 4. Step 2 substitute x = -1: -6 - 4 = -10. Step 3 the y-coordinate is 3(1) + 4 + 1 = 8, so the point is (-1, 8) and the tangent gradient is -10.'
      ],
      terms: [
        ['tangent', 'A straight line touching a curve at a point with the same gradient as the curve there.'],
        ['point of contact', 'The point where a tangent touches the curve.'],
        ['gradient', 'The steepness of a line, measured as change in y divided by change in x.'],
        ['derivative', 'The gradient function dy/dx evaluated from the equation of the curve.']
      ],
      facts: [
        ['What is the gradient of the tangent to y = x^2 at the point (3, 9)?', '6', 'dy/dx = 2x, so at x = 3 the tangent gradient is 6.', 'Use the x-coordinate only.'],
        ['For y = x^3, what is the tangent gradient at x = 2?', '12', 'dy/dx = 3x^2, so at x = 2 the gradient is 12.', 'Differentiate x^3 to get 3x^2.'],
        ['If dy/dx = 4x - 3, what is the tangent gradient at x = 5?', '17', '4(5) - 3 = 17.', 'Substitute x = 5 into the derivative.'],
        ['The tangent to a curve at a point has the same what as the curve at that point?', 'gradient;slope', 'A tangent touches the curve with the same gradient as the curve at that point.', 'It is the slope of the curve there.']
      ],
      calcs: [
        ['Find the gradient of the tangent to y = 2x^2 + 3x at x = 4.', 19, 'dy/dx = 4x + 3. At x = 4 this is 16 + 3 = 19.', 0.001, '19', 'Differentiate then substitute x = 4.'],
        ['Find the gradient of the tangent to y = x^3 - 4x at x = 2.', 8, 'dy/dx = 3x^2 - 4. At x = 2 this is 12 - 4 = 8.', 0.001, '8', 'Differentiate, then put x = 2.']
      ],
      choice: ['What is the gradient of the tangent to y = x^2 - 6x at x = 2?', ['-2', '2', '-4', '4'], 0, 'dy/dx = 2x - 6, so at x = 2 the gradient is 4 - 6 = -2.', 'Differentiate to get 2x - 6, then substitute x = 2.'],
      written: {
        p: 'Explain how to find the gradient of the tangent to a curve at a given point.',
        kp: [
          ['differentiate the curve equation', ['differentiate', 'find dy/dx', 'derivative', 'gradient function']],
          ['substitute the x-coordinate', ['substitute', 'put x', 'insert', 'x-coordinate']],
          ['tangent gradient equals curve gradient at that point', ['same gradient', 'tangent gradient', 'curve gradient', 'equal']]
        ],
        min: 2,
        model: 'The tangent has the same gradient as the curve at the point. Differentiate the curve to get dy/dx, then substitute the x-coordinate of the point. The result is the tangent gradient.',
        w: 'Differentiate, substitute x, and explain that the tangent gradient equals the curve gradient there.',
        h: 'No need for the y-coordinate: differentiate, then use x.'
      }
    },
    {
      id: 'tangent-equation', sec: 'calculus', sp: 'CA4', diff: 'core',
      title: 'The equation of a tangent',
      summary: 'Find the equation of the tangent to a curve at a point using its gradient and point of contact.',
      teach: 'To find the equation of a tangent at x = a: first substitute x = a into the curve to find the y-coordinate b, so the point of contact is (a, b). Then differentiate and substitute x = a to find the tangent gradient m. Finally use the point-slope form y - b = m(x - a), and simplify to y = mx + c if needed. A common mistake is to use the derivative as the y-coordinate; the point must lie on the original curve.',
      examples: [
        'Find the tangent to y = x^2 - 4x + 5 at x = 3. Step 1 y = 9 - 12 + 5 = 2, so the point is (3, 2). Step 2 dy/dx = 2x - 4, so m = 6 - 4 = 2. Step 3 y - 2 = 2(x - 3), which simplifies to y = 2x - 4.',
        'Find the tangent to y = x^3 - 2x at x = 1. Step 1 y = 1 - 2 = -1, point (1, -1). Step 2 dy/dx = 3x^2 - 2, so m = 1. Step 3 y + 1 = 1(x - 1), which simplifies to y = x - 2.'
      ],
      terms: [
        ['tangent', 'A straight line touching a curve at a point with the same gradient as the curve there.'],
        ['point-slope form', 'The equation y - b = m(x - a) of a line through (a, b) with gradient m.'],
        ['gradient', 'The slope m of a straight line.'],
        ['y-intercept', 'The value of y where a line crosses the y-axis, equal to c in y = mx + c.']
      ],
      facts: [
        ['What is the gradient of the tangent to y = x^2 at (2, 4)?', '4', 'dy/dx = 2x, so at x = 2 the gradient is 4.', 'Differentiate and use x = 2.'],
        ['State the point-slope form for a line with gradient m through (a, b).', 'y-b=m(x-a);y - b = m(x - a)', 'The point-slope form is y - b = m(x - a).', 'Use the point and the gradient.'],
        ['For y = x^3 at x = 1, what is the y-coordinate of the point of contact?', '1', 'y = 1^3 = 1.', 'Substitute x = 1 into the curve, not the derivative.'],
        ['For y = x^2, what is the tangent at x = 2 in the form y = mx + c?', 'y=4x-4;4x-4', 'At x = 2, y = 4 and m = 4. y - 4 = 4(x - 2) gives y = 4x - 4.', 'Find the point, gradient, then simplify.']
      ],
      calcs: [
        ['Find the y-intercept of the tangent to y = x^2 - 2x at x = 3.', -9, 'At x = 3, y = 9 - 6 = 3. dy/dx = 2x - 2, so m = 4. y - 3 = 4(x - 3) gives y = 4x - 9, so the y-intercept is -9.', 0.001, '-9', 'Find the point, gradient and tangent equation; read off c.'],
        ['Find the gradient of the tangent to y = x^3 - 3x^2 + 2 at x = 2.', 0, 'dy/dx = 3x^2 - 6x. At x = 2 this is 12 - 12 = 0, so the tangent is horizontal.', 0.001, '0', 'Differentiate and substitute x = 2.']
      ],
      choice: ['Which is the equation of the tangent to y = x^2 at (3, 9)?', ['y = 6x - 9', 'y = 6x + 9', 'y = 3x - 9', 'y = 9x - 18'], 0, 'dy/dx = 2x, so m = 6 at x = 3. y - 9 = 6(x - 3) simplifies to y = 6x - 9.', 'Use m = 6 and the point (3, 9).'],
      written: {
        p: 'Describe the steps to find the equation of the tangent to a curve at a given x-value.',
        kp: [
          ['substitute x into curve to find point', ['substitute', 'y-coordinate', 'point of contact', 'original curve']],
          ['differentiate and substitute x to find gradient', ['differentiate', 'gradient', 'dy/dx', 'm =']],
          ['use y - b = m(x - a) and simplify', ['y - b', 'point-slope', 'y - y1', 'simplify', 'y = mx + c']]
        ],
        min: 3,
        model: 'Substitute x into the original curve to find the y-coordinate, giving the point (a, b). Differentiate and substitute x = a to find the tangent gradient m. Then use y - b = m(x - a) and simplify.',
        w: 'Find the point on the curve, find the gradient from dy/dx, then use the point-slope form.',
        h: 'Three steps: point, gradient, equation.'
      }
    },
    {
      id: 'normal-equation', sec: 'calculus', sp: 'CA4', diff: 'core',
      title: 'The equation of a normal',
      summary: 'Use the negative reciprocal of the tangent gradient to find the equation of the normal.',
      teach: 'The normal to a curve at a point is the line through that point perpendicular to the tangent. If the tangent gradient is m, the normal gradient is -1/m, provided m is not 0. Perpendicular gradients multiply to -1. Find the point and tangent gradient as usual, take the negative reciprocal, then use y - b = m_normal(x - a). If the tangent is horizontal (m = 0), the normal is vertical with equation x = a.',
      examples: [
        'Find the normal to y = x^2 at (2, 4). Step 1 dy/dx = 2x, so the tangent gradient is 4. Step 2 the normal gradient is -1/4. Step 3 y - 4 = -1/4(x - 2), so 4y - 16 = -x + 2, or x + 4y - 18 = 0.',
        'Find the normal to y = x^3 - 3x at x = 2. Step 1 y = 8 - 6 = 2, point (2, 2). Step 2 dy/dx = 3x^2 - 3, so m = 9. Step 3 normal gradient is -1/9. Step 4 y - 2 = -1/9(x - 2), so x + 9y - 20 = 0.'
      ],
      terms: [
        ['normal', 'A straight line through a point on a curve that is perpendicular to the tangent there.'],
        ['perpendicular', 'Meeting at a right angle; for gradients m1 and m2, m1 times m2 = -1.'],
        ['negative reciprocal', 'The value -1/m, which is the gradient of a line perpendicular to gradient m.'],
        ['tangent', 'A straight line touching a curve with the same gradient as the curve at that point.']
      ],
      facts: [
        ['What is the product of the gradients of two perpendicular lines?', '-1', 'Perpendicular gradients multiply to -1.', 'They are negative reciprocals.'],
        ['If a tangent has gradient 5, what is the normal gradient?', '-1/5', 'The negative reciprocal of 5 is -1/5.', 'Flip it and change the sign.'],
        ['If a tangent has gradient -2/3, what is the normal gradient?', '3/2', 'The negative reciprocal of -2/3 is 3/2.', 'Flip and change the sign.'],
        ['For y = x^2 at (3, 9), what is the gradient of the normal?', '-1/6', 'Tangent gradient is 2(3) = 6, so normal gradient is -1/6.', 'Find the tangent gradient first.']
      ],
      calcs: [
        ['For y = x^2 + 1 at x = 2, find the gradient of the normal. Give your answer as a decimal.', -0.25, 'Tangent gradient is dy/dx = 2x = 4 at x = 2. Normal gradient = -1/4 = -0.25.', 0.001, '-0.25', 'Find the tangent gradient, then take -1 over it.'],
        ['For y = x^3 at x = 1, find the gradient of the normal. You may type a fraction.', -1 / 3, 'Tangent gradient is 3x^2 = 3. Normal gradient = -1/3.', 0.0001, '-1/3', 'Differentiate, then take the negative reciprocal.']
      ],
      choice: ['Which is the equation of the normal to y = x^2 at (1, 1)?', ['x + 2y - 3 = 0', 'x - 2y + 1 = 0', '2x + y - 3 = 0', 'y = 2x - 1'], 0, 'Tangent gradient is 2, so the normal gradient is -1/2. y - 1 = -1/2(x - 1) gives x + 2y - 3 = 0.', 'Perpendicular gradient is -1/2 through (1, 1).'],
      written: {
        p: 'Explain how to find the equation of the normal to a curve at a point.',
        kp: [
          ['find point and tangent gradient', ['tangent gradient', 'point', 'differentiate', 'dy/dx']],
          ['normal gradient is negative reciprocal', ['negative reciprocal', '-1/m', 'perpendicular', 'multiply to -1']],
          ['use point-slope form', ['y - b', 'point-slope', 'through the point', 'y - y1']]
        ],
        min: 3,
        model: 'Find the point on the curve and the tangent gradient m from dy/dx. The normal is perpendicular to the tangent, so its gradient is -1/m. Then use y - b = m_normal(x - a) through the point.',
        w: 'Tangent gradient, negative reciprocal, then the line equation through the point.',
        h: 'The normal gradient is -1 divided by the tangent gradient.'
      }
    },
    {
      id: 'stationary-points', sec: 'calculus', sp: 'CA5', diff: 'core',
      title: 'Finding stationary points',
      summary: 'Solve dy/dx = 0 to find the x-coordinates of stationary points, then substitute into the curve for y.',
      teach: 'A stationary point is a point on a curve where the gradient is zero, so the tangent is horizontal. To find stationary points, differentiate the curve, set dy/dx = 0 and solve for x. Then substitute each x-value into the original equation of the curve, not into the derivative, to find the y-coordinate. Write each answer as a coordinate pair. A cubic can have two stationary points; a quadratic has one.',
      examples: [
        'Find the stationary point of y = x^2 - 6x + 5. Step 1 dy/dx = 2x - 6. Step 2 set 2x - 6 = 0, so x = 3. Step 3 substitute x = 3 into y: 9 - 18 + 5 = -4. The stationary point is (3, -4).',
        'Find the stationary points of y = x^3 - 3x^2. Step 1 dy/dx = 3x^2 - 6x = 3x(x - 2). Step 2 set 3x(x - 2) = 0, so x = 0 or x = 2. Step 3 y(0) = 0 and y(2) = 8 - 12 = -4. The points are (0, 0) and (2, -4).'
      ],
      terms: [
        ['stationary point', 'A point on a curve where the gradient is zero.'],
        ['turning point', 'A stationary point where the curve changes from rising to falling, or falling to rising.'],
        ['horizontal tangent', 'A tangent with gradient 0, found at a stationary point.'],
        ['derivative', 'The gradient function dy/dx, which is set equal to 0 at stationary points.']
      ],
      facts: [
        ['What is the gradient at a stationary point?', '0;zero', 'A stationary point has gradient 0.', 'The tangent is horizontal.'],
        ['For y = x^2 - 4x + 1, at what x is the stationary point?', '2', 'dy/dx = 2x - 4; setting it to 0 gives x = 2.', 'Solve 2x - 4 = 0.'],
        ['For y = x^3 - 3x, find the positive x-coordinate of a stationary point.', '1', 'dy/dx = 3x^2 - 3 = 0, so x^2 = 1 and the positive root is x = 1.', 'Solve 3x^2 - 3 = 0.'],
        ['For y = x^2 - 2x, what is the y-coordinate of the stationary point?', '-1', 'The stationary point is at x = 1, and y = 1 - 2 = -1.', 'Find x first, then use the curve.']
      ],
      calcs: [
        ['Find the x-coordinate of the stationary point of y = 2x^2 - 12x + 7.', 3, 'dy/dx = 4x - 12. Set 4x - 12 = 0 to get x = 3.', 0.001, '3', 'Differentiate, set the derivative to 0 and solve.'],
        ['Find the y-coordinate of the stationary point of y = x^2 - 8x + 10.', -6, 'dy/dx = 2x - 8 = 0 gives x = 4. Then y = 16 - 32 + 10 = -6.', 0.001, '-6', 'Find x from dy/dx = 0, then substitute x into y.']
      ],
      choice: ['What is the stationary point of y = x^3 - 12x with x > 0?', ['(2, -16)', '(2, 16)', '(-2, 16)', '(3, -9)'], 0, 'dy/dx = 3x^2 - 12 = 0 gives x^2 = 4, so x = 2 for x > 0. Then y = 8 - 24 = -16, giving (2, -16).', 'Solve 3x^2 - 12 = 0, then substitute into y.'],
      written: {
        p: 'Explain how to find the coordinates of a stationary point on a curve.',
        kp: [
          ['set derivative equal to zero', ['dy/dx = 0', 'gradient zero', 'set derivative', 'derivative equal to 0']],
          ['solve for x', ['solve', 'x =', 'x-coordinate', 'factorise']],
          ['substitute into original curve for y', ['original', 'substitute', 'y-coordinate', 'into y']]
        ],
        min: 3,
        model: 'Differentiate the curve and set dy/dx = 0. Solve for x. Substitute each x-value into the original equation of the curve to find y, then write the stationary point as (x, y).',
        w: 'Set the derivative to 0, solve for x, then use the original curve for y.',
        h: 'Do not substitute x into the derivative to get the y-coordinate.'
      }
    },
    {
      id: 'nature-stationary-points', sec: 'calculus', sp: 'CA6', diff: 'core',
      title: 'Classifying stationary points',
      summary: 'Use the second derivative or a gradient sign check to decide if a stationary point is a maximum, minimum or neither.',
      teach: 'At a stationary point, check how the gradient changes. The second derivative is the derivative of dy/dx, written d2y/dx2. If d2y/dx2 > 0, the curve is concave up, so the point is a local minimum. If d2y/dx2 < 0, the curve is concave down, so the point is a local maximum. If d2y/dx2 = 0, the test is inconclusive: check the sign of dy/dx just before and just after the point. If the gradient has the same sign on both sides, it is a point of inflection, not a maximum or minimum.',
      examples: [
        'Classify the stationary points of y = x^3 - 3x. Step 1 dy/dx = 3x^2 - 3 = 0 gives x = -1 or x = 1. Step 2 d2y/dx2 = 6x. At x = 1, 6 > 0, so (1, -2) is a minimum. At x = -1, -6 < 0, so (-1, 2) is a maximum.',
        'Test y = x^3 at x = 0. Step 1 dy/dx = 3x^2, which is 0 at x = 0. Step 2 d2y/dx2 = 6x, which is also 0 at x = 0, so the test is inconclusive. Step 3 dy/dx = 3x^2 is positive on both sides of 0, so the gradient does not change sign. The origin is a point of inflection, not a turning point.'
      ],
      terms: [
        ['second derivative', 'The derivative of dy/dx, written d2y/dx2, which measures how the gradient is changing.'],
        ['local minimum', 'A stationary point where the curve is at its lowest nearby and the second derivative is positive.'],
        ['local maximum', 'A stationary point where the curve is at its highest nearby and the second derivative is negative.'],
        ['point of inflection', 'A point where the curve changes concavity; a stationary point of inflection has gradient 0 but does not change sign.']
      ],
      facts: [
        ['If d2y/dx2 > 0 at a stationary point, what type of point is it?', 'minimum;local minimum', 'Positive second derivative means concave up, so it is a local minimum.', 'Curve bends upwards like a cup.'],
        ['If d2y/dx2 < 0 at a stationary point, what type of point is it?', 'maximum;local maximum', 'Negative second derivative means concave down, so it is a local maximum.', 'Curve bends downwards like a cap.'],
        ['For y = x^3 - 3x, what is d2y/dx2?', '6x', 'dy/dx = 3x^2 - 3, so differentiating again gives 6x.', 'Differentiate dy/dx.'],
        ['If d2y/dx2 = 0 at a stationary point, what must you do?', 'check gradient signs either side;test either side;first derivative test;inconclusive', 'The second derivative test fails when d2y/dx2 = 0, so check the sign of dy/dx on both sides.', 'Test just before and just after the point.']
      ],
      calcs: [
        ['For y = x^3 - 6x^2, calculate d2y/dx2 at x = 4.', 12, 'dy/dx = 3x^2 - 12x, so d2y/dx2 = 6x - 12. At x = 4 this is 24 - 12 = 12.', 0.001, '12', 'Differentiate twice, then substitute x = 4.'],
        ['For y = 2x^3 - 3x^2, calculate d2y/dx2 at x = 0.', -6, 'dy/dx = 6x^2 - 6x, so d2y/dx2 = 12x - 6. At x = 0 this is -6.', 0.001, '-6', 'Differentiate twice and put x = 0.']
      ],
      choice: ['For y = x^2 - 4x, what is the nature of the stationary point at x = 2?', ['Local minimum', 'Local maximum', 'Point of inflection', 'Not a stationary point'], 0, 'dy/dx = 2x - 4 = 0 at x = 2. d2y/dx2 = 2 > 0, so it is a local minimum.', 'Check the sign of the second derivative.'],
      written: {
        p: 'Explain how the second derivative test decides the nature of a stationary point, including the case when the test gives 0.',
        kp: [
          ['positive second derivative gives minimum', ['positive', '> 0', 'minimum', 'concave up']],
          ['negative second derivative gives maximum', ['negative', '< 0', 'maximum', 'concave down']],
          ['zero is inconclusive; check gradient signs either side', ['zero', 'inconclusive', 'either side', 'sign', 'inflection']]
        ],
        min: 3,
        model: 'At a stationary point, if d2y/dx2 > 0 the point is a local minimum, and if d2y/dx2 < 0 it is a local maximum. If d2y/dx2 = 0 the test is inconclusive, so check the sign of dy/dx just before and after the point.',
        w: 'Give the sign rule for max and min, then say what to do when the second derivative is zero.',
        h: 'Positive means cup up (minimum); negative means cap down (maximum).'
      }
    },
    {
      id: 'curve-sketching', sec: 'calculus', sp: 'CA7', diff: 'core',
      title: 'Sketching curves using calculus',
      summary: 'Sketch a polynomial curve by finding intercepts, stationary points, their nature and end behaviour.',
      teach: 'A sketch shows the main shape and key features of a curve; it need not be plotted point by point. For a polynomial, find where it crosses the axes (put x = 0 for the y-intercept and solve y = 0 for x-intercepts). Differentiate, set dy/dx = 0 and solve to find stationary points, then use the second derivative to decide which are maxima and minima. Finally use the leading term to decide how the curve behaves for large positive and large negative x, and join the features smoothly.',
      examples: [
        'Sketch y = x^3 - 3x. Step 1 y-intercept is 0 when x = 0. Step 2 x-intercepts solve x(x^2 - 3) = 0, giving x = 0 and x = plus or minus root 3. Step 3 dy/dx = 3x^2 - 3 = 0 gives x = -1 and x = 1; the points are (-1, 2) and (1, -2). Step 4 d2y/dx2 = 6x, so (-1, 2) is a maximum and (1, -2) is a minimum. Step 5 the cubic rises for large positive x and falls for large negative x.',
        'Sketch y = x^2 - 4x. Step 1 y = x(x - 4), so the x-intercepts are 0 and 4 and the y-intercept is 0. Step 2 dy/dx = 2x - 4 = 0 gives x = 2, and y(2) = 4 - 8 = -4, so the minimum is (2, -4). Step 3 the parabola opens upwards and is symmetric about x = 2.'
      ],
      terms: [
        ['sketch', 'A diagram showing the main shape and key features of a curve, not necessarily to scale.'],
        ['intercept', 'A point where a curve crosses an axis; find y-axis crossing with x = 0 and x-axis crossings with y = 0.'],
        ['turning point', 'A stationary point where the curve changes between increasing and decreasing.'],
        ['end behaviour', 'How a curve behaves for very large positive and very large negative x.']
      ],
      facts: [
        ['Where does a curve cross the y-axis?', 'where x=0;x=0;set x=0', 'At the y-axis, x = 0; substitute x = 0 to find y.', 'What is x on the y-axis?'],
        ['To find the x-intercepts of y = f(x), which equation do you solve?', 'f(x)=0;y=0', 'The curve meets the x-axis where y = 0, so solve f(x) = 0.', 'What is y on the x-axis?'],
        ['For y = x^3 - 3x, what are the y-coordinates of the stationary points?', '2 and -2;-2 and 2', 'The stationary points are (-1, 2) and (1, -2), so the y-coordinates are 2 and -2.', 'Find x from dy/dx = 0, then substitute into y.'],
        ['What does a positive leading coefficient of a cubic tell you about its ends?', 'rises to right and falls to left;up right down left;increases on right;falls on left and rises on right', 'For large positive x the cubic goes up, and for large negative x it goes down.', 'Check x^3 for very large positive and negative x.']
      ],
      calcs: [
        ['For y = x^3 - 3x^2, find the positive x-coordinate of a stationary point.', 2, 'dy/dx = 3x^2 - 6x = 3x(x - 2). The stationary points are at x = 0 and x = 2, so the positive one is x = 2.', 0.001, '2', 'Differentiate, factorise and solve dy/dx = 0.'],
        ['For y = 2x^3 - 6x^2 + 1, find the y-coordinate of the stationary point at x = 2.', -7, 'y = 2(8) - 6(4) + 1 = 16 - 24 + 1 = -7.', 0.001, '-7', 'Substitute x = 2 into the original cubic.']
      ],
      choice: ['For y = x^3 - 3x, which statement about the stationary points is correct?', ['Maximum at (-1, 2) and minimum at (1, -2)', 'Minimum at (-1, 2) and maximum at (1, -2)', 'Maximum at (1, -2) and minimum at (-1, 2)', 'There are no stationary points'], 0, 'Stationary points are at x = -1 and x = 1. d2y/dx2 = 6x is negative at x = -1, so (-1, 2) is a maximum; it is positive at x = 1, so (1, -2) is a minimum.', 'Classify each stationary point with d2y/dx2 = 6x.'],
      written: {
        p: 'Describe how to sketch the curve y = x^3 - 3x, including its main features.',
        kp: [
          ['find intercepts', ['intercept', 'x = 0', 'y = 0', 'crosses']],
          ['find stationary points and classify them', ['stationary', 'maximum', 'minimum', 'turning point', 'differentiate']],
          ['state end behaviour or overall shape', ['end behaviour', 'rises', 'falls', 'shape', 'large x']]
        ],
        min: 3,
        model: 'The y-intercept is 0 and x-intercepts are x = 0 and x = plus or minus root 3. Differentiate to get 3x^2 - 3 = 0, giving stationary points (-1, 2) and (1, -2). The second derivative 6x shows (-1, 2) is a maximum and (1, -2) is a minimum. The cubic falls to the left and rises to the right.',
        w: 'Mention the intercepts, both stationary points with their nature, and the end behaviour of the cubic.',
        h: 'Axes crossings first, then turning points, then the ends of the curve.'
      }
    },
    {
      id: 'optimisation-intro', sec: 'calculus', sp: 'CA5', diff: 'core',
      title: 'Introduction to optimisation',
      summary: 'Use differentiation to find the value of a variable that maximises or minimises a quantity.',
      teach: 'Optimisation means finding the greatest or least possible value of a quantity such as area, volume or cost. Write the quantity as a function of one variable, often using a constraint such as a fixed perimeter to eliminate a second variable. Differentiate, set the derivative to 0 and solve for the variable. Then check that the stationary point gives the required maximum or minimum, using the second derivative or the shape of the function. Always answer the question that was asked.',
      examples: [
        'A rectangle has perimeter 20 cm. Let one side be x cm; the other is 10 - x cm. Step 1 area A = x(10 - x) = 10x - x^2. Step 2 dA/dx = 10 - 2x = 0 gives x = 5. Step 3 d2A/dx2 = -2 < 0, so this is a maximum. The maximum area is 5 times 5 = 25 cm^2.',
        'Two numbers add to 12. Let them be x and 12 - x. Step 1 product P = x(12 - x) = 12x - x^2. Step 2 dP/dx = 12 - 2x = 0 gives x = 6. Step 3 P = 6 times 6 = 36, and P = (12 - x)x is a downward parabola, so this is a maximum.'
      ],
      terms: [
        ['optimisation', 'Finding the maximum or minimum value of a quantity using differentiation.'],
        ['constraint', 'A fixed condition, such as a perimeter, that links the variables in an optimisation problem.'],
        ['objective quantity', 'The quantity to be maximised or minimised, such as area, volume or profit.'],
        ['maximum', 'The greatest value of the objective quantity over the allowed values.']
      ],
      facts: [
        ['In optimisation, which equation gives candidate values of the variable?', 'derivative = 0;dy/dx = 0;dA/dx = 0;f prime = 0', 'A maximum or minimum usually occurs where the derivative is zero.', 'Set the gradient function to 0.'],
        ['A rectangle has perimeter 24 cm. If one side is x cm, write the other side.', '12-x', 'The two sides add to half the perimeter: 24 / 2 = 12, so the other side is 12 - x.', 'Halve the perimeter first.'],
        ['For A = x(12 - x), what is dA/dx?', '12-2x', 'A = 12x - x^2, so dA/dx = 12 - 2x.', 'Expand the bracket before differentiating.'],
        ['For A = 10x - x^2, what value of x maximises A?', '5', 'dA/dx = 10 - 2x = 0 gives x = 5.', 'Solve 10 - 2x = 0.']
      ],
      calcs: [
        ['A rectangle has perimeter 28 cm. Its sides are x cm and (14 - x) cm. Find the value of x that maximises its area.', 7, 'A = x(14 - x) = 14x - x^2. dA/dx = 14 - 2x = 0 gives x = 7.', 0.001, '7', 'Half the perimeter is 14. Expand A, differentiate and solve.'],
        ['A rectangle has perimeter 36 cm. Its sides are x cm and (18 - x) cm. Find its maximum area in cm^2.', 81, 'A = x(18 - x) = 18x - x^2. dA/dx = 18 - 2x = 0 gives x = 9. Maximum area = 9 times 9 = 81 cm^2.', 0.001, '81', 'Find the best x first, then multiply the two side lengths.']
      ],
      choice: ['A = x(20 - x). Which value of x maximises A?', ['10', '5', '20', '0'], 0, 'A = 20x - x^2, so dA/dx = 20 - 2x = 0 gives x = 10.', 'Expand, differentiate and solve dA/dx = 0.'],
      written: {
        p: 'A rectangle has perimeter 20 cm. Explain how to use differentiation to find the dimensions that maximise its area.',
        kp: [
          ['use constraint to write other side 10-x', ['10 - x', 'half the perimeter', 'constraint', 'other side']],
          ['write area as x(10-x) or 10x-x^2', ['x(10 - x)', '10x - x^2', 'area', 'A =']],
          ['differentiate and set derivative to zero', ['differentiate', '10 - 2x', 'dA/dx = 0', 'derivative']],
          ['solve x=5 and check or state maximum', ['x = 5', 'maximum', 'second derivative', '-2']]
        ],
        min: 3,
        model: 'If one side is x cm, the other is 10 - x cm, so A = x(10 - x) = 10x - x^2. Differentiate: dA/dx = 10 - 2x. Set dA/dx = 0 to get x = 5. Since d2A/dx2 = -2 < 0 this is a maximum, giving a 5 cm by 5 cm square with area 25 cm^2.',
        w: 'Show the constraint, form the area, differentiate, set to zero and confirm the maximum.',
        h: 'Use half the perimeter to write the second side, then optimise A.'
      }
    },
    {
      id: 'optimisation-context', sec: 'calculus', sp: 'CA6', diff: 'stretch',
      title: 'Optimisation in context',
      summary: 'Solve a multi-step optimisation problem with a restricted domain and justify the maximum or minimum.',
      teach: 'In a context problem, first write a formula for the objective quantity and state the allowed values of the variable. Differentiate, solve dy/dx = 0, and reject any solution outside the allowed interval. Check whether each remaining stationary point is a maximum or minimum using the second derivative or a sign check. Also compare with the ends of the interval if the question allows them. Finally give the answer in the context with its units.',
      examples: [
        'An open box is made from a 12 cm square of card by cutting squares of side x cm from each corner. Step 1 the base is (12 - 2x) cm square, so V = x(12 - 2x)^2 = 144x - 48x^2 + 4x^3, with 0 < x < 6. Step 2 dV/dx = 144 - 96x + 12x^2 = 12(x - 2)(x - 6). Step 3 x = 6 is outside the open interval and gives volume 0; x = 2 is inside. Step 4 d2V/dx2 = -96 + 24x, which is -48 at x = 2, so x = 2 gives the maximum volume 2(8)^2 = 128 cm^3.',
        'A fence against a wall uses 40 m of fencing for three sides. If the two equal sides are x m, the third is 40 - 2x m. Step 1 area A = x(40 - 2x) = 40x - 2x^2, with 0 < x < 20. Step 2 dA/dx = 40 - 4x = 0 gives x = 10. Step 3 d2A/dx2 = -4 < 0, so this is a maximum; the area is 10 times 20 = 200 m^2.'
      ],
      terms: [
        ['constraint', 'A condition that restricts the variables, such as a fixed area, volume or length of material.'],
        ['domain', 'The set of values the variable is allowed to take in the problem.'],
        ['second derivative test', 'A check using d2y/dx2: negative means a maximum, positive means a minimum.'],
        ['optimum', 'The best value, either a maximum or a minimum, within the allowed domain.']
      ],
      facts: [
        ['An open box is made by cutting squares of side x cm from a 12 cm square. Write the side of the base.', '12-2x', 'Two corners of side x are cut from each edge, so the base side is 12 - 2x.', 'Subtract two corner lengths from 12.'],
        ['For V = x(12 - 2x)^2, what is dV/dx?', '144-96x+12x^2;12x^2-96x+144', 'Expanding gives V = 144x - 48x^2 + 4x^3, so dV/dx = 144 - 96x + 12x^2.', 'Expand first, then differentiate.'],
        ['In the 12 cm open-box problem, why must 0 < x < 6?', 'base side must be positive;12-2x>0;cannot cut more than half;base positive', 'The base side 12 - 2x must be positive, so x < 6, and x > 0 for a real cut.', 'The base length cannot be zero or negative.'],
        ['If d2V/dx2 < 0 at a stationary point, is it a maximum or minimum?', 'maximum;max', 'A negative second derivative means the curve bends down, so the point is a maximum.', 'Concave down means a peak.']
      ],
      calcs: [
        ['For V = x(12 - 2x)^2, calculate V when x = 2.', 128, '12 - 2(2) = 8, so V = 2 times 8^2 = 2 times 64 = 128.', 0.001, '128', 'Find the base side when x = 2, then multiply by x.'],
        ['A fence uses 2x + y = 40 m, and the enclosed area is A = x(40 - 2x). Calculate the maximum area in m^2.', 200, 'A = 40x - 2x^2, so dA/dx = 40 - 4x = 0 gives x = 10. Then y = 20 and A = 10 times 20 = 200 m^2.', 0.001, '200', 'Maximise A, then use A = x(40 - 2x).']
      ],
      choice: ['For the open box V = x(12 - 2x)^2 with 0 < x < 6, which value of x gives the maximum volume?', ['x = 2', 'x = 6', 'x = 3', 'x = 4'], 0, 'dV/dx = 12(x - 2)(x - 6). Only x = 2 lies inside 0 < x < 6, and d2V/dx2 = -48 there, so x = 2 gives the maximum.', 'Solve dV/dx = 0 and reject x = 6.'],
      written: {
        p: 'Explain how to find the maximum volume of the open box made from a 12 cm square of card by cutting squares of side x cm from the corners.',
        kp: [
          ['volume formula and domain', ['V = x(12 - 2x)^2', '12 - 2x', '0 < x < 6', 'domain']],
          ['differentiate and solve dV/dx = 0', ['dV/dx', '144 - 96x + 12x^2', 'x = 2', 'factorise']],
          ['check maximum and state volume', ['second derivative', 'maximum', '128', '-48']]
        ],
        min: 3,
        model: 'The base is a square of side 12 - 2x, so V = x(12 - 2x)^2 with 0 < x < 6. Differentiate: dV/dx = 144 - 96x + 12x^2 = 12(x - 2)(x - 6). Inside the domain only x = 2 works. Since d2V/dx2 = -48 at x = 2, this is a maximum, and V = 2(8)^2 = 128 cm^3.',
        w: 'Show the volume, domain, derivative, valid root and check for a maximum.',
        h: 'Write V, state 0 < x < 6, solve dV/dx = 0 and reject x = 6.'
      }
    },
    {
      id: 'integrate-powers', sec: 'calculus', sp: 'CA8', diff: 'foundation',
      title: 'Integrating powers of x',
      summary: 'Use the power rule for integration on terms kx^n and remember the constant of integration.',
      teach: 'Integration reverses differentiation. To integrate kx^n, increase the power by 1 and divide by the new power, then add the constant of integration c. In symbols, the integral of kx^n with respect to x is kx^(n+1)/(n+1) + c. For n = 0 the integral of a constant k is kx + c. Always add c for an indefinite integral and check by differentiating your answer, which should return the original expression.',
      examples: [
        'Integrate x^3 with respect to x. Step 1 raise the power from 3 to 4. Step 2 divide by 4. Step 3 add c: x^4/4 + c. Check: differentiating x^4/4 + c gives x^3.',
        'Integrate 6x^2 with respect to x. Step 1 6x^2 goes to 6x^3/3. Step 2 simplify 6/3 to 2: 2x^3 + c. Check: d/dx(2x^3 + c) = 6x^2.'
      ],
      terms: [
        ['indefinite integral', 'An integral without limits, giving a family of functions and including + c.'],
        ['constant of integration', 'The arbitrary constant c added to every indefinite integral.'],
        ['integrand', 'The function being integrated, such as 6x^2 in the integral of 6x^2 dx.'],
        ['power rule for integration', 'The rule that kx^n integrates to kx^(n+1)/(n+1) + c for n not equal to -1.']
      ],
      facts: [
        ['Integrate x^2 with respect to x.', 'x^3/3+c;x^3/3 + c', 'Raise the power to 3 and divide by 3, then add c: x^3/3 + c.', 'Increase the power and divide by the new power.'],
        ['Integrate 4x^3 dx.', 'x^4+c;x^4 + c', '4x^3 integrates to 4x^4/4 + c = x^4 + c.', '4 divided by 4 is 1.'],
        ['Integrate 7 dx.', '7x+c;7x + c', 'A constant integrates to that constant times x, plus c.', 'The power of x is 0, so the new power is 1.'],
        ['What must be added to every indefinite integral?', '+c;c;constant of integration', 'Indefinite integrals include the constant of integration c because many functions have the same derivative.', 'It accounts for a constant term.']
      ],
      calcs: [
        ['For F(x) = the integral of 3x^2 dx, with F(0) = 0, calculate F(2).', 8, 'The integral is x^3 + c. F(0) = 0 gives c = 0, so F(x) = x^3 and F(2) = 8.', 0.001, '8', 'Integrate, use F(0) = 0 to find c, then substitute x = 2.'],
        ['Given F(x) = x^2 + c and F(3) = 11, find c.', 2, 'F(3) = 9 + c = 11, so c = 2.', 0.001, '2', 'Substitute x = 3 and solve for c.']
      ],
      choice: ['What is the integral of 6x^2 with respect to x?', ['2x^3 + c', '3x^3 + c', '12x + c', '2x^2 + c'], 0, 'Raise the power to 3, divide 6 by 3 to get 2, and add c: 2x^3 + c.', 'Increase the power by 1 and divide by the new power.'],
      written: {
        p: 'Explain the power rule for integration, including why + c is needed, and give an example.',
        kp: [
          ['increase the power by 1 and divide by the new power', ['increase the power', 'add 1', 'divide by the new power', 'n+1']],
          ['add constant of integration c', ['+ c', 'constant of integration', 'constant']],
          ['correct example and check by differentiating', ['example', 'e.g.', 'x^', 'differentiate']]
        ],
        min: 3,
        model: 'To integrate kx^n, add 1 to the power and divide by the new power, then add the constant of integration c. For example, the integral of 6x^2 is 2x^3 + c; differentiating 2x^3 + c returns 6x^2.',
        w: 'State the power rule, explain + c and show an example that checks by differentiation.',
        h: 'Undo the differentiation rule: add 1, divide by the new power, add c.'
      }
    },
    {
      id: 'reverse-differentiation-constant', sec: 'calculus', sp: 'CA9', diff: 'core',
      title: 'Finding the constant of integration',
      summary: 'Use integration and a given point to recover the equation of a curve from its gradient function.',
      teach: 'Because integration reverses differentiation, a gradient function dy/dx can be integrated to find the family of curves y = F(x) + c. A single point on the curve gives a boundary condition that fixes the value of c. Integrate, write y = F(x) + c, substitute the coordinates of the point, solve for c, then write the final equation with c included. Always use the original point, not the gradient, to find c.',
      examples: [
        'A curve has dy/dx = 2x and passes through (3, 10). Step 1 integrate: y = x^2 + c. Step 2 substitute x = 3, y = 10: 9 + c = 10, so c = 1. Step 3 the curve is y = x^2 + 1.',
        'A curve has gradient function 3x^2 - 4x + 1 and passes through (2, 5). Step 1 integrate: y = x^3 - 2x^2 + x + c. Step 2 at (2, 5): 8 - 8 + 2 + c = 5, so 2 + c = 5 and c = 3. Step 3 y = x^3 - 2x^2 + x + 3.'
      ],
      terms: [
        ['antiderivative', 'A function whose derivative is the given function; the result of integrating.'],
        ['constant of integration', 'The constant c in an indefinite integral, fixed by a point on the curve.'],
        ['boundary condition', 'A known point on a curve used to find the value of the constant of integration.'],
        ['gradient function', 'An expression for dy/dx that can be integrated to recover y.']
      ],
      facts: [
        ['If dy/dx = 2x, what is the general form of y?', 'x^2+c;y=x^2+c', 'Integrating 2x gives x^2 + c.', 'Integrate and add c.'],
        ['If dy/dx = 4x + 1, what is the general form of y?', '2x^2+x+c;y=2x^2+x+c', 'Integrate term by term: 2x^2 + x + c.', 'Integrate each term and add c.'],
        ['A curve has dy/dx = 6x and passes through (0, 5). What is c?', '5', 'Integrating gives y = 3x^2 + c. At x = 0, y = c = 5.', 'Substitute the point after integrating.'],
        ['If y = x^3 + c and y = 10 when x = 2, find c.', '2', '8 + c = 10, so c = 2.', 'Substitute x = 2 and y = 10.']
      ],
      calcs: [
        ['A curve has dy/dx = 2x and passes through (3, 11). Find c in y = x^2 + c.', 2, 'At x = 3, y = 9 + c = 11, so c = 2.', 0.001, '2', 'Substitute (3, 11) into y = x^2 + c.'],
        ['A curve has dy/dx = 3x^2 and passes through (2, 9). Find the y-value when x = 1.', 2, 'Integrate: y = x^3 + c. At (2, 9), 8 + c = 9 so c = 1. Thus y = x^3 + 1 and at x = 1, y = 2.', 0.001, '2', 'Find c first, then evaluate y at x = 1.']
      ],
      choice: ['A curve has dy/dx = 4x - 1 and passes through (1, 3). What is its equation?', ['y = 2x^2 - x + 2', 'y = 2x^2 - x', 'y = 2x^2 - x + 3', 'y = 4x^2 - x + 1'], 0, 'Integrating gives y = 2x^2 - x + c. At (1, 3): 2 - 1 + c = 3, so c = 2, giving y = 2x^2 - x + 2.', 'Integrate, then substitute (1, 3) to find c.'],
      written: {
        p: 'Explain how to find the equation of a curve when you are given its gradient function and one point on the curve.',
        kp: [
          ['integrate the gradient function', ['integrate', 'antiderivative', 'reverse differentiation']],
          ['add the constant c', ['+ c', 'constant of integration', 'constant c']],
          ['substitute the point to find c', ['substitute', 'point', 'solve for c', 'coordinates']],
          ['write the final equation', ['final equation', 'write y', 'y =']]
        ],
        min: 3,
        model: 'Integrate the gradient function to get y = F(x) + c. Substitute the x and y coordinates of the given point and solve for c. Then write the final equation with that value of c.',
        w: 'Integrate, add c, use the point to find c, then write the equation.',
        h: 'The point fixes the constant after you integrate.'
      }
    },
    {
      id: 'indefinite-vs-definite', sec: 'calculus', sp: 'CA10', diff: 'foundation',
      title: 'Indefinite and definite integrals',
      summary: 'Tell the difference between an indefinite integral with + c and a definite integral evaluated between limits.',
      teach: 'An indefinite integral has no limits of integration. It represents a whole family of functions that differ only by a constant, so the answer includes + c; for example the integral of 2x dx is x^2 + c. A definite integral has a lower limit a and an upper limit b, written with a and b on the integral sign. It gives a single number found from F(b) - F(a), where F is any antiderivative. The + c cancels in the subtraction, so a definite integral does not need + c in its final value.',
      examples: [
        'Evaluate the definite integral of 2x from x = 1 to x = 3. Step 1 integrate: F(x) = x^2. Step 2 evaluate at the limits: F(3) - F(1) = 9 - 1 = 8. The definite integral is 8.',
        'Evaluate the definite integral of 3x^2 from x = 0 to x = 2. Step 1 integrate: F(x) = x^3. Step 2 F(2) - F(0) = 8 - 0 = 8. The definite integral is 8, with no + c in the final answer.'
      ],
      terms: [
        ['definite integral', 'An integral with lower and upper limits that gives a single number.'],
        ['indefinite integral', 'An integral without limits that gives a family of functions including + c.'],
        ['limits of integration', 'The lower value a and upper value b on a definite integral.'],
        ['constant of integration', 'The arbitrary constant c in an indefinite integral; it cancels in a definite integral.']
      ],
      facts: [
        ['Which type of integral has limits a and b?', 'definite;definite integral', 'A definite integral has lower and upper limits.', 'Think of a fixed interval.'],
        ['Which type of integral includes + c in its answer?', 'indefinite;indefinite integral', 'An indefinite integral represents a family of curves and includes + c.', 'It has no limits.'],
        ['Evaluate the definite integral of 3x^2 from x = 0 to x = 2.', '8', 'The antiderivative is x^3. F(2) - F(0) = 8 - 0 = 8.', 'Integrate to x^3, then substitute the limits.'],
        ['Evaluate the definite integral of 2x from x = 1 to x = 2.', '3', 'The antiderivative is x^2. F(2) - F(1) = 4 - 1 = 3.', 'Integrate to x^2 and subtract.']
      ],
      calcs: [
        ['Evaluate the definite integral of 2x from x = 0 to x = 4.', 16, 'The antiderivative is x^2. F(4) - F(0) = 16 - 0 = 16.', 0.001, '16', 'Integrate to x^2, then use upper minus lower.'],
        ['Evaluate the definite integral of 4x^3 from x = 1 to x = 2.', 15, 'The antiderivative is x^4. F(2) - F(1) = 16 - 1 = 15.', 0.001, '15', 'Integrate to x^4, then substitute 2 and 1.']
      ],
      choice: ['Which statement about a definite integral is true?', ['It gives a number and the + c cancels.', 'Its answer always contains + c.', 'It gives a family of curves.', 'It has no limits.'], 0, 'A definite integral is evaluated as F(b) - F(a), so the constant cancels and the answer is a number.', 'Definite means limits are given.'],
      written: {
        p: 'Explain the difference between an indefinite integral and a definite integral.',
        kp: [
          ['indefinite has no limits and includes + c', ['indefinite', 'no limits', '+ c', 'family']],
          ['definite has limits and gives a number', ['definite', 'limits', 'number', 'value']],
          ['definite evaluated as F(b)-F(a) and c cancels', ['F(b) - F(a)', 'F(b)-F(a)', 'upper minus lower', 'cancels']]
        ],
        min: 2,
        model: 'An indefinite integral has no limits and gives a family of functions, so it includes + c. A definite integral has limits a and b and gives a single number F(b) - F(a); the constant cancels.',
        w: 'Contrast limits and + c, and state how a definite integral is evaluated.',
        h: 'Indefinite: + c. Definite: limits and one number.'
      }
    },
    {
      id: 'definite-integrals', sec: 'calculus', sp: 'CA11', diff: 'foundation',
      title: 'Evaluating definite integrals',
      summary: 'Integrate polynomials and evaluate them between two limits using F(b) - F(a).',
      teach: 'To evaluate a definite integral, first find an antiderivative F(x) by integrating term by term. Then substitute the upper limit b and subtract the value at the lower limit a: F(b) - F(a). Keep brackets when the expression has several terms or negative values. A definite integral can be negative if the curve lies below the x-axis, or if the upper limit is smaller than the lower limit. The final answer is a number, not a function, and has no + c.',
      examples: [
        'Evaluate the definite integral of (2x + 1) from x = 1 to x = 3. Step 1 integrate: F(x) = x^2 + x. Step 2 F(3) = 9 + 3 = 12 and F(1) = 1 + 1 = 2. Step 3 F(3) - F(1) = 12 - 2 = 10.',
        'Evaluate the definite integral of (3x^2 - 2x) from x = 0 to x = 2. Step 1 F(x) = x^3 - x^2. Step 2 F(2) = 8 - 4 = 4 and F(0) = 0. Step 3 the integral is 4 - 0 = 4.'
      ],
      terms: [
        ['limits', 'The lower and upper values between which a definite integral is evaluated.'],
        ['integrand', 'The function inside the integral sign that is being integrated.'],
        ['antiderivative', 'A function F whose derivative is the integrand.'],
        ['definite integral', 'The number F(b) - F(a) obtained by integrating between limits a and b.']
      ],
      facts: [
        ['Which expression evaluates a definite integral from a to b?', 'F(b)-F(a);F(b) - F(a);upper minus lower', 'Substitute the upper limit, then subtract the value at the lower limit.', 'Upper value minus lower value.'],
        ['Evaluate the integral of 2x from x = 0 to x = 1.', '1', 'F(x) = x^2. F(1) - F(0) = 1 - 0 = 1.', 'Integrate to x^2 and substitute.'],
        ['Evaluate the integral of 3x^2 from x = 1 to x = 2.', '7', 'F(x) = x^3. F(2) - F(1) = 8 - 1 = 7.', 'Integrate to x^3, then subtract.'],
        ['What is the integral of any function from x = 2 to x = 2?', '0;zero', 'The limits are equal, so F(2) - F(2) = 0.', 'Subtract the same value from itself.']
      ],
      calcs: [
        ['Evaluate the integral of (2x + 1) from x = 1 to x = 3.', 10, 'F(x) = x^2 + x. F(3) - F(1) = (9 + 3) - (1 + 1) = 12 - 2 = 10.', 0.001, '10', 'Integrate to x^2 + x, then substitute 3 and 1.'],
        ['Evaluate the integral of (3x^2 - 2x) from x = 0 to x = 2.', 4, 'F(x) = x^3 - x^2. F(2) - F(0) = (8 - 4) - 0 = 4.', 0.001, '4', 'Integrate term by term, then substitute 2 and 0.']
      ],
      choice: ['Evaluate the integral of (4x^3 + 3x^2) from x = 0 to x = 1.', ['2', '1', '7', '0'], 0, 'F(x) = x^4 + x^3. F(1) - F(0) = (1 + 1) - 0 = 2.', 'Integrate to x^4 + x^3.'],
      written: {
        p: 'Explain the steps for evaluating a definite integral of a polynomial between limits a and b.',
        kp: [
          ['integrate term by term to get F(x)', ['integrate', 'antiderivative', 'F(x)', 'term by term']],
          ['substitute upper then lower limit', ['upper', 'lower', 'substitute', 'limits']],
          ['subtract F(b)-F(a) and give a number with no + c', ['F(b) - F(a)', 'subtract', 'number', 'no + c', 'cancels']]
        ],
        min: 3,
        model: 'Integrate the polynomial term by term to get F(x). Substitute the upper limit b and the lower limit a, then subtract: F(b) - F(a). The answer is a single number and there is no + c.',
        w: 'Integrate, substitute the limits, subtract, and state that the result is a number.',
        h: 'Same pattern for every definite integral: F(b) - F(a).'
      }
    },
    {
      id: 'area-under-curve', sec: 'calculus', sp: 'CA12', diff: 'core',
      title: 'Area under a curve',
      summary: 'Use a definite integral to find the area between a curve, the x-axis and two vertical lines.',
      teach: 'When y is positive between x = a and x = b, the area between the curve, the x-axis and the vertical lines x = a and x = b is the definite integral of y with respect to x from a to b. If the curve is given as y = f(x), the area is the integral of f(x) dx between those limits. Integrate, substitute the upper limit and subtract the value at the lower limit. The result is a positive area when the curve is above the x-axis.',
      examples: [
        'Find the area under y = x^2 between x = 0 and x = 3. Step 1 integrate: F(x) = x^3/3. Step 2 evaluate: F(3) - F(0) = 27/3 - 0 = 9. The area is 9 square units.',
        'Find the area under y = 4x - x^2 between x = 0 and x = 2. Step 1 check the curve is above the x-axis on this interval. Step 2 integrate: F(x) = 2x^2 - x^3/3. Step 3 F(2) - F(0) = (8 - 8/3) - 0 = 16/3. The area is 16/3 square units.'
      ],
      terms: [
        ['area under a curve', 'The region between a curve, the x-axis and two vertical boundary lines.'],
        ['definite integral', 'An integral between two limits that gives the signed area under a curve.'],
        ['ordinate', 'A vertical boundary line at a given x-value, such as x = a or x = b.'],
        ['x-axis', 'The horizontal axis y = 0, used as a boundary when finding the area under a curve.']
      ],
      facts: [
        ['What does the integral of y dx from a to b give when y is above the x-axis?', 'area under curve;area between curve and x-axis;area', 'The definite integral gives the area between the curve, the x-axis and the lines x = a and x = b.', 'Think of adding up thin strips.'],
        ['Find the area under y = x^2 from x = 0 to x = 3.', '9', 'Integrate to x^3/3. At x = 3 this is 27/3 = 9 and at x = 0 it is 0, so the area is 9.', 'Integrate x^2 to x^3/3.'],
        ['Find the area under y = 2x from x = 0 to x = 4.', '16', 'Integrate to x^2; from 0 to 4 gives 16 - 0 = 16.', 'Integrate 2x to x^2.'],
        ['Find the area under y = x^2 from x = 0 to x = 1.', '1/3', 'Integrate to x^3/3; from 0 to 1 gives 1/3.', 'Substitute 1 into x^3/3.']
      ],
      calcs: [
        ['Find the area under y = x^2 from x = 1 to x = 3. Give your answer as a fraction.', 26 / 3, 'Integrate to x^3/3. F(3) - F(1) = 27/3 - 1/3 = 26/3.', 0.001, '26/3', 'Evaluate x^3/3 at 3 and at 1, then subtract.'],
        ['Find the area under y = 4x - x^2 from x = 0 to x = 2. Give your answer as a fraction.', 16 / 3, 'Integrate to 2x^2 - x^3/3. F(2) - F(0) = 8 - 8/3 = 16/3.', 0.001, '16/3', 'Integrate term by term, then substitute 2 and 0.']
      ],
      choice: ['What is the area under y = x from x = 0 to x = 4?', ['8', '4', '16', '2'], 0, 'Integrate x to x^2/2. F(4) - F(0) = 16/2 - 0 = 8.', 'Integrate x to x^2/2 and evaluate from 0 to 4.'],
      written: {
        p: 'Explain how to find the area between the curve y = f(x), the x-axis and the lines x = a and x = b when the curve is above the x-axis.',
        kp: [
          ['check curve is above x-axis or use positive area', ['above', 'positive', 'x-axis']],
          ['integrate f(x) to get F(x)', ['integrate', 'antiderivative', 'F(x)']],
          ['evaluate F(b)-F(a)', ['F(b) - F(a)', 'F(b)-F(a)', 'upper', 'lower', 'subtract']],
          ['state area with square units', ['square units', 'units^2', 'area']]
        ],
        min: 3,
        model: 'Check that y is above the x-axis on the interval. Integrate f(x) to get F(x), then evaluate F(b) - F(a). The result is the area in square units.',
        w: 'Mention the positive curve, the definite integral and F(b) - F(a).',
        h: 'Area = integral from a to b of y dx.'
      }
    },
    {
      id: 'area-curve-crosses-axis', sec: 'calculus', sp: 'CA12', diff: 'stretch',
      title: 'Area when a curve crosses the x-axis',
      summary: 'Split the integral at x-intercepts and add the positive areas when a curve goes below the x-axis.',
      teach: 'A definite integral gives signed area: parts above the x-axis count positive and parts below count negative. If a curve crosses the x-axis between the limits, first solve y = 0 to find the crossing points. Integrate each section separately between consecutive roots. For geometric area, take the positive value of each section, or integrate the negative of the function on sections below the axis, then add the separate areas. Do not just integrate across a crossing if you want total area.',
      examples: [
        'Find the total area between y = x^2 - 4 and the x-axis from x = -2 to x = 2. Step 1 the curve is below the axis between -2 and 2. Step 2 F(x) = x^3/3 - 4x. Step 3 F(2) - F(-2) = (8/3 - 8) - (-8/3 + 8) = -16/3 - 16/3 = -32/3. Step 4 the geometric area is 32/3 square units.',
        'Find the total area between y = x^2 - 2x and the x-axis from x = 0 to x = 3. Step 1 y = x(x - 2), so the curve crosses at x = 2. Step 2 from 0 to 2: F(2) - F(0) = (8/3 - 4) - 0 = -4/3, so the area is 4/3. Step 3 from 2 to 3: F(3) - F(2) = (9 - 9) - (-4/3) = 4/3. Step 4 total area = 4/3 + 4/3 = 8/3 square units.'
      ],
      terms: [
        ['signed area', 'The value of a definite integral, positive above the x-axis and negative below it.'],
        ['root', 'A value of x where the curve crosses the x-axis, so y = 0 there.'],
        ['geometric area', 'The actual size of a region, always taken as positive.'],
        ['modulus', 'The positive size of a number or integral, ignoring its sign.']
      ],
      facts: [
        ['What does a definite integral give if part of the curve is below the x-axis?', 'signed area;signed;negative for below;difference', 'The integral gives signed area, so parts below the x-axis contribute negative amounts.', 'Above is positive, below is negative.'],
        ['Where does y = x^2 - 4 cross the x-axis?', 'x=-2 and x=2;-2,2;-2 and 2', 'Solve x^2 - 4 = 0 to get x = -2 and x = 2.', 'Factorise x^2 - 4 as a difference of squares.'],
        ['If a region below the x-axis has integral -4, what is its geometric area?', '4', 'Area is positive, so take the modulus of -4, giving 4.', 'Ignore the minus sign for area.'],
        ['To find total area when a curve crosses the x-axis, what should you do?', 'split at the roots;integrate each part;add positive areas;take modulus', 'Find the roots, integrate each section separately and add the positive areas.', 'Do not integrate across a crossing in one go.']
      ],
      calcs: [
        ['Find the total area between y = x^2 - 4 and the x-axis from x = -2 to x = 2. Give your answer as a fraction.', 32 / 3, 'The curve is below the axis. Integral from -2 to 2 is -32/3, so the geometric area is 32/3.', 0.001, '32/3', 'Integrate x^2 - 4, evaluate, then make the area positive.'],
        ['Find the total area between y = x^2 - 2x and the x-axis from x = 0 to x = 3. Give your answer as a fraction.', 8 / 3, 'Roots are x = 0 and x = 2. Area from 0 to 2 is 4/3 and from 2 to 3 is 4/3, giving 8/3 in total.', 0.001, '8/3', 'Split the integral at x = 2 and add the positive areas.']
      ],
      choice: ['What is the value of the integral of (x^2 - 1) from x = -1 to x = 1?', ['-4/3', '4/3', '0', '2/3'], 0, 'F(x) = x^3/3 - x. F(1) - F(-1) = (1/3 - 1) - (-1/3 + 1) = -2/3 - 2/3 = -4/3. The signed integral is negative because the curve is below the axis.', 'Integrate to x^3/3 - x and substitute the limits carefully.'],
      written: {
        p: 'Explain why a definite integral may not give the total geometric area when a curve crosses the x-axis, and how to fix this.',
        kp: [
          ['integral gives signed area', ['signed', 'negative below', 'positive above', 'subtract']],
          ['find roots and split the interval', ['root', 'crossing', 'split', 'separate']],
          ['take positive value or modulus of each part and add', ['positive', 'modulus', 'absolute', 'add']]
        ],
        min: 2,
        model: 'A definite integral gives signed area: parts below the x-axis count as negative. Find where the curve crosses the x-axis, split the integral at those roots, then take the positive value of each part and add them to get total area.',
        w: 'Mention signed area, splitting at roots and adding positive areas.',
        h: 'Above adds, below subtracts; split first for total area.'
      }
    },
    {
      id: 'area-between-curves', sec: 'calculus', sp: 'CA13', diff: 'stretch',
      title: 'Area between two curves',
      summary: 'Find the area between two curves by integrating the upper curve minus the lower curve between their intersections.',
      teach: 'If the curve y = f(x) is above y = g(x) between x = a and x = b, the area between them is the integral of f(x) - g(x) with respect to x from a to b. If the limits are not given, solve f(x) = g(x) to find the intersection x-values and use those as the limits. Decide which curve is upper on the interval, and if they cross inside the interval, split the integral there and add the areas.',
      examples: [
        'Find the area between y = x and y = x^2. Step 1 solve x = x^2 to get x = 0 or x = 1. Step 2 between 0 and 1, x is above x^2, so integrate x - x^2. Step 3 F(x) = x^2/2 - x^3/3. F(1) - F(0) = 1/2 - 1/3 = 1/6. The area is 1/6 square units.',
        'Find the area between y = 4 and y = x^2. Step 1 solve x^2 = 4 to get x = -2 and x = 2. Step 2 4 is above x^2 between these limits. Step 3 F(x) = 4x - x^3/3. F(2) - F(-2) = (8 - 8/3) - (-8 + 8/3) = 16/3 + 16/3 = 32/3. The area is 32/3 square units.'
      ],
      terms: [
        ['area between curves', 'The region enclosed by two curves, found by integrating upper curve minus lower curve.'],
        ['intersection', 'A point where two curves meet, found by solving their equations simultaneously.'],
        ['upper curve', 'The curve with the greater y-value on the interval; it is integrated first.'],
        ['lower curve', 'The curve with the smaller y-value on the interval; it is subtracted.']
      ],
      facts: [
        ['How do you find the limits for the area between two curves if they are not given?', 'solve f(x)=g(x);find intersections;where curves meet;intersection', 'Set the two equations equal to find the x-coordinates of their intersections.', 'Solve the simultaneous equations.'],
        ['In the integral for area between curves, which curve is subtracted?', 'lower curve;the lower one;g(x)', 'Integrate upper curve minus lower curve so the area comes out positive.', 'Top minus bottom.'],
        ['Where do y = x^2 and y = x meet?', 'x=0 and x=1;0 and 1;0,1', 'Solve x^2 = x to get x(x - 1) = 0, so x = 0 and x = 1.', 'Set x^2 = x and factorise.'],
        ['What is the area between y = x and y = x^2 from x = 0 to x = 1?', '1/6', 'Integrate x - x^2 from 0 to 1: [x^2/2 - x^3/3] = 1/2 - 1/3 = 1/6.', 'Integrate the difference x - x^2.']
      ],
      calcs: [
        ['Find the area between y = x^2 and y = x from x = 0 to x = 1. Give your answer as a fraction.', 1 / 6, 'x is above x^2 on 0 < x < 1. Integrate x - x^2: F(x) = x^2/2 - x^3/3. F(1) - F(0) = 1/2 - 1/3 = 1/6.', 0.001, '1/6', 'Integrate x - x^2 and substitute 1 and 0.'],
        ['Find the area between y = x^2 and y = 4 from x = -2 to x = 2. Give your answer as a fraction.', 32 / 3, 'The line y = 4 is above y = x^2 on this interval. Integrate 4 - x^2: F(x) = 4x - x^3/3. F(2) - F(-2) = 16/3 - (-16/3) = 32/3.', 0.001, '32/3', 'Integrate 4 - x^2 and evaluate from -2 to 2.']
      ],
      choice: ['Which integral gives the area between y = x^2 and y = 2x from x = 0 to x = 2?', ['Integral from 0 to 2 of (2x - x^2) dx', 'Integral from 0 to 2 of (x^2 - 2x) dx', 'Integral from 0 to 2 of (2x + x^2) dx', 'Integral from 0 to 2 of (x^2) dx'], 0, 'Between 0 and 2, 2x is above x^2, so integrate 2x - x^2 from 0 to 2.', 'Upper curve minus lower curve.'],
      written: {
        p: 'Explain how to find the area between two curves y = f(x) and y = g(x).',
        kp: [
          ['find intersections for limits if needed', ['intersection', 'f(x) = g(x)', 'solve', 'limits']],
          ['identify upper and lower curves', ['upper', 'lower', 'above', 'top minus bottom']],
          ['integrate upper minus lower between limits', ['f(x) - g(x)', 'subtract', 'integrate', 'difference']]
        ],
        min: 3,
        model: 'Solve f(x) = g(x) to find the intersection limits if they are not given. On the interval, integrate the upper curve minus the lower curve between those limits. If the curves cross inside the interval, split and add the positive areas.',
        w: 'Mention intersections, upper minus lower and the definite integral.',
        h: 'Area = integral of (top - bottom) between intersections.'
      }
    },
    {
      id: 'kinematics-variable-differentiation', sec: 'calculus', sp: 'CA14', diff: 'core',
      title: 'Kinematics: differentiating displacement',
      summary: 'Use ds/dt for velocity and d2s/dt2 for acceleration when a particle moves with variable acceleration.',
      teach: 'For a particle moving along a straight line with displacement s(t) at time t, velocity is the rate of change of displacement: v = ds/dt. Acceleration is the rate of change of velocity: a = dv/dt = d2s/dt2. Differentiate the displacement equation to get velocity, and differentiate again to get acceleration. Substitute the given value of t after differentiating. Negative velocity means motion in the opposite direction; zero velocity means the particle is instantaneously at rest.',
      examples: [
        'A particle has displacement s = t^3 - 6t^2 + 9t metres after t seconds. Step 1 differentiate: v = ds/dt = 3t^2 - 12t + 9. Step 2 at t = 2, v = 12 - 24 + 9 = -3 m/s. Step 3 differentiate again: a = dv/dt = 6t - 12, so at t = 2, a = 12 - 12 = 0 m/s^2.',
        'A particle has s = 2t^2 + 5t metres. Step 1 v = ds/dt = 4t + 5 m/s. Step 2 at t = 3, v = 12 + 5 = 17 m/s. Step 3 a = dv/dt = 4 m/s^2, which is constant.'
      ],
      terms: [
        ['displacement', 'The position of a particle relative to a fixed origin, often denoted s(t).'],
        ['velocity', 'The rate of change of displacement with respect to time, v = ds/dt.'],
        ['acceleration', 'The rate of change of velocity with respect to time, a = dv/dt = d2s/dt2.'],
        ['variable acceleration', 'Motion in which acceleration changes with time, so calculus is needed.']
      ],
      facts: [
        ['If s = t^3, what is v = ds/dt?', '3t^2', 'Differentiate t^3 to get 3t^2.', 'Differentiate s with respect to t.'],
        ['If v = 4t + 5, what is acceleration dv/dt?', '4', 'The derivative of 4t + 5 with respect to t is 4.', 'Differentiate v.'],
        ['If s = t^3 - 3t^2, find v at t = 2.', '0', 'v = 3t^2 - 6t, so at t = 2, v = 12 - 12 = 0.', 'Differentiate, then substitute t = 2.'],
        ['Acceleration is the derivative of which quantity with respect to time?', 'velocity;v', 'Acceleration is the rate of change of velocity: a = dv/dt.', 'It is the next step after displacement.']
      ],
      calcs: [
        ['A particle has displacement s = t^3 - 6t^2 + 9t. Find its velocity at t = 2.', -3, 'v = ds/dt = 3t^2 - 12t + 9. At t = 2 this is 12 - 24 + 9 = -3.', 0.001, '-3', 'Differentiate s, then substitute t = 2.'],
        ['A particle has displacement s = 2t^3 - 5t^2. Find its acceleration at t = 3.', 26, 'v = 6t^2 - 10t, so a = dv/dt = 12t - 10. At t = 3 this is 36 - 10 = 26.', 0.001, '26', 'Differentiate twice, then substitute t = 3.']
      ],
      choice: ['A particle has s = t^2 - 4t + 1. What is its velocity at t = 3?', ['2', '-2', '3', '6'], 0, 'v = ds/dt = 2t - 4. At t = 3 this is 6 - 4 = 2.', 'Differentiate s to get v = 2t - 4.'],
      written: {
        p: 'Explain how to find velocity and acceleration from a displacement equation s(t).',
        kp: [
          ['velocity is ds/dt', ['ds/dt', 'differentiate displacement', 'rate of change of displacement']],
          ['acceleration is dv/dt or d2s/dt2', ['dv/dt', 'd2s/dt2', 'differentiate velocity', 'second derivative']],
          ['substitute the time after differentiating', ['substitute', 'time', 't =', 'after differentiating']]
        ],
        min: 3,
        model: 'Velocity is the derivative of displacement with respect to time, v = ds/dt. Acceleration is the derivative of velocity, a = dv/dt = d2s/dt2. Differentiate first, then substitute the given time.',
        w: 'State both derivatives and say to substitute time after differentiating.',
        h: 's -> v -> a by differentiating each time.'
      }
    },
    {
      id: 'kinematics-variable-integration', sec: 'calculus', sp: 'CA14', diff: 'core',
      title: 'Kinematics: integrating acceleration',
      summary: 'Find velocity and displacement by integrating acceleration or velocity and using initial conditions.',
      teach: 'Integration reverses differentiation in kinematics. Velocity is the integral of acceleration with respect to time: v = the integral of a dt + c. Displacement is the integral of velocity: s = the integral of v dt + c. Each integration brings a constant of integration. Use an initial condition, such as v = u when t = 0 or s = s0 when t = 0, to find each constant. Do not forget to add c before substituting the initial condition.',
      examples: [
        'A particle has acceleration a = 6t m/s^2, with velocity 2 m/s at t = 0. Step 1 integrate: v = 3t^2 + c. Step 2 use v(0) = 2, so c = 2 and v = 3t^2 + 2. Step 3 integrate again: s = t^3 + 2t + k. If s(0) = 0, k = 0 and s = t^3 + 2t.',
        'A particle has velocity v = 4t + 1 m/s and displacement 5 m at t = 0. Step 1 integrate: s = 2t^2 + t + c. Step 2 s(0) = 5 gives c = 5, so s = 2t^2 + t + 5. Step 3 at t = 3, s = 18 + 3 + 5 = 26 m.'
      ],
      terms: [
        ['initial velocity', 'The velocity of a particle at time t = 0, used to find the constant after integrating acceleration.'],
        ['initial displacement', 'The displacement of a particle at time t = 0, used to find the constant after integrating velocity.'],
        ['constant of integration', 'A constant added after integrating; fixed by an initial condition.'],
        ['integrate', 'Find the function whose derivative is the given rate of change.']
      ],
      facts: [
        ['If a = 6t and v(0) = 0, what is v?', '3t^2', 'Integrate 6t to get 3t^2 + c; v(0) = 0 gives c = 0.', 'Integrate and use v(0) = 0.'],
        ['If v = 4t + 1 and s(0) = 0, what is s?', '2t^2+t', 'Integrate 4t + 1 to get 2t^2 + t + c; s(0) = 0 gives c = 0.', 'Integrate and use s(0) = 0.'],
        ['If a = 2t and v = 3 when t = 0, what is v when t = 2?', '7', 'v = t^2 + 3, so at t = 2, v = 4 + 3 = 7.', 'Integrate a, use v(0) = 3, then substitute t = 2.'],
        ['To find displacement from velocity, which operation do you use?', 'integrate;integration;integrate with respect to time', 'Displacement is the integral of velocity with respect to time.', 'It is the reverse of differentiating displacement.']
      ],
      calcs: [
        ['A particle has acceleration a = 6t m/s^2 and initial velocity v(0) = 2 m/s. Find its velocity at t = 3 s.', 29, 'v = 3t^2 + c. v(0) = 2 gives c = 2, so v = 3t^2 + 2. At t = 3, v = 27 + 2 = 29 m/s.', 0.001, '29', 'Integrate, use v(0) = 2, then substitute t = 3.'],
        ['A particle has velocity v = 4t + 1 m/s and initial displacement s(0) = 5 m. Find its displacement at t = 3 s.', 26, 's = 2t^2 + t + c. s(0) = 5 gives c = 5, so s = 2t^2 + t + 5. At t = 3, s = 18 + 3 + 5 = 26 m.', 0.001, '26', 'Integrate v, use s(0) = 5, then substitute t = 3.']
      ],
      choice: ['A particle has acceleration a = 4t m/s^2 and v(0) = 1 m/s. Which expression gives its velocity?', ['v = 2t^2 + 1', 'v = 2t^2', 'v = 4t^2 + 1', 'v = t^2 + 1'], 0, 'Integrating 4t gives 2t^2 + c, and v(0) = 1 gives c = 1, so v = 2t^2 + 1.', 'Integrate 4t and use the initial velocity.'],
      written: {
        p: 'Explain how to find velocity and displacement by integration, including the role of initial conditions.',
        kp: [
          ['velocity from integrating acceleration', ['v = integral', 'integrate acceleration', 'a dt', 'velocity']],
          ['displacement from integrating velocity', ['s = integral', 'integrate velocity', 'v dt', 'displacement']],
          ['add c and use initial conditions', ['+ c', 'constant', 'initial condition', 'v(0)', 's(0)']]
        ],
        min: 3,
        model: 'Integrate acceleration to get velocity, add a constant and use the initial velocity to find it. Then integrate velocity to get displacement, add a constant and use the initial displacement. For example, a = 6t and v(0) = 2 gives v = 3t^2 + 2.',
        w: 'Mention both integrals, the constant at each stage and using initial conditions.',
        h: 'Each integration adds c; each initial condition fixes one c.'
      }
    },
    {
      id: 'constant-acceleration', sec: 'calculus', sp: 'CA15', diff: 'foundation',
      title: 'Constant acceleration formulae',
      summary: 'Recognise uniform acceleration and use the constant acceleration formulae as a special case of calculus.',
      teach: 'When acceleration is constant, the kinematics equations simplify to the constant acceleration formulae, often called suvat: v = u + at, s = ut + (1/2)at^2, v^2 = u^2 + 2as, and s = (u + v)t/2. Here u is initial velocity, v is final velocity, a is constant acceleration, s is displacement and t is time. Calculus still applies: for constant a, v is linear in t and s is quadratic in t. Choose the formula containing the three known quantities and the one unknown you want.',
      examples: [
        'A car starts at u = 5 m/s and accelerates at a constant 3 m/s^2 for 4 s. Step 1 use v = u + at = 5 + 3(4) = 17 m/s. Step 2 use s = ut + (1/2)at^2 = 5(4) + 0.5(3)(16) = 20 + 24 = 44 m.',
        'A van speeds up from u = 12 m/s to v = 20 m/s in 4 s. Step 1 acceleration a = (v - u)/t = 8/4 = 2 m/s^2. Step 2 displacement s = (u + v)t/2 = (12 + 20)(4)/2 = 32 times 2 = 64 m.'
      ],
      terms: [
        ['uniform acceleration', 'Motion with a constant acceleration, to which the suvat formulae apply.'],
        ['initial velocity', 'The velocity u at the start of the motion.'],
        ['displacement', 'The change in position s along a straight line, with direction sign.'],
        ['suvat', 'The five symbols s, u, v, a and t used in the constant acceleration formulae.']
      ],
      facts: [
        ['For constant acceleration, write v in terms of u, a and t.', 'v=u+at', 'Final velocity equals initial velocity plus acceleration times time.', 'The rate of change of velocity is constant.'],
        ['For constant acceleration, write s in terms of u, a and t.', 's=ut+1/2at^2;s=ut+0.5at^2', 'Displacement is initial velocity times time plus half acceleration times time squared.', 'Use the formula with u, a and t.'],
        ['Which quantity is constant in the constant acceleration formulae?', 'acceleration;a', 'The formulae only apply when acceleration a is constant.', 'It is the rate of change of velocity.'],
        ['If u = 3, a = 2 and t = 5, find v.', '13', 'v = u + at = 3 + 2(5) = 13.', 'Use v = u + at.']
      ],
      calcs: [
        ['A particle has u = 5 m/s, a = 3 m/s^2 and t = 4 s. Find its displacement s in m.', 44, 's = ut + (1/2)at^2 = 5(4) + 0.5(3)(4^2) = 20 + 24 = 44 m.', 0.001, '44', 'Use s = ut + 1/2 at^2.'],
        ['A particle has u = 12 m/s, v = 20 m/s and t = 4 s. Find its displacement s in m.', 64, 's = (u + v)t/2 = (12 + 20)(4)/2 = 64 m.', 0.001, '64', 'Use the average velocity formula s = (u + v)t/2.']
      ],
      choice: ['A car has u = 8 m/s, a = 2 m/s^2 and t = 3 s. Find v.', ['14', '10', '26', '11'], 0, 'v = u + at = 8 + 2(3) = 14 m/s.', 'Use v = u + at.'],
      written: {
        p: 'Explain when the constant acceleration formulae can be used and how they relate to calculus.',
        kp: [
          ['constant acceleration', ['constant acceleration', 'acceleration is constant', 'uniform acceleration', 'a is constant']],
          ['variable acceleration needs calculus', ['variable', 'calculus', 'differentiate', 'integrate']],
          ['constant acceleration is a special case with linear v and quadratic s', ['special case', 'v = u + at', 's = ut', 'linear', 'quadratic']]
        ],
        min: 2,
        model: 'The constant acceleration formulae apply only when a is constant, for example v = u + at and s = ut + (1/2)at^2. With calculus, constant acceleration is a special case because v = ds/dt is linear in t and s is quadratic, while variable acceleration needs differentiation or integration.',
        w: 'Say acceleration must be constant, mention calculus for variable acceleration and link to v = u + at.',
        h: 'Constant a makes ds/dt linear and s quadratic.'
      }
    },
    {
      id: 'kinematics-context', sec: 'calculus', sp: 'CA15', diff: 'stretch',
      title: 'Kinematics in context: rest and turning points',
      summary: 'Interpret displacement, velocity and distance travelled, including when a particle is at rest or changes direction.',
      teach: 'Velocity is ds/dt. A particle is instantaneously at rest when v = 0. A change of direction happens when v changes sign. Displacement is the final position minus the initial position, while total distance travelled is the sum of the distances moved in each part of the motion: split the time at any turning point and add the absolute changes in displacement. Average velocity is total displacement divided by time; average speed is total distance divided by time. They can differ if the particle reverses.',
      examples: [
        'A particle has s = t^2 - 6t + 8 metres for 0 <= t <= 5. Step 1 v = 2t - 6, so v = 0 at t = 3. Step 2 s(0) = 8, s(3) = 9 - 18 + 8 = -1 and s(5) = 25 - 30 + 8 = 3. Step 3 displacement = s(5) - s(0) = 3 - 8 = -5 m. Step 4 distance = distance from 8 to -1 plus from -1 to 3 = 9 + 4 = 13 m. Average speed = 13/5 = 2.6 m/s.',
        'A particle has v = 3t^2 - 12t + 9 = 3(t - 1)(t - 3). Step 1 v = 0 at t = 1 and t = 3. Step 2 v is positive before t = 1, negative between 1 and 3, and positive after t = 3, so the particle reverses at both times.'
      ],
      terms: [
        ['instantaneously at rest', 'A moment when velocity is zero, even if the particle is about to change direction.'],
        ['turning point', 'A time when the velocity changes sign and the particle reverses direction.'],
        ['average velocity', 'Total displacement divided by total time.'],
        ['average speed', 'Total distance travelled divided by total time; it is never negative.']
      ],
      facts: [
        ['A particle is instantaneously at rest when which quantity is zero?', 'velocity;v', 'At rest means v = ds/dt = 0 at that instant.', 'It is the rate of change of displacement.'],
        ['If s = t^2 - 6t + 8, find t when velocity is zero.', '3', 'v = ds/dt = 2t - 6 = 0 gives t = 3.', 'Differentiate s and set it to 0.'],
        ['How is average velocity calculated?', 'displacement/time;total displacement divided by time;s/T', 'Average velocity is total displacement divided by total time.', 'Use displacement, not distance.'],
        ['If a particle reverses, how do you find total distance travelled?', 'add distances for each part;sum distances;total distance;add absolute changes', 'Split the motion at the turning point and add the distances for each part.', 'Do not just subtract final and initial positions.']
      ],
      calcs: [
        ['A particle has s = t^2 - 6t + 8 for 0 <= t <= 5. Find the total distance travelled in m.', 13, 'v = 2t - 6, so it turns at t = 3. s(0) = 8, s(3) = -1 and s(5) = 3. Distance = |−1 − 8| + |3 − (−1)| = 9 + 4 = 13 m.', 0.001, '13', 'Find the turning time, evaluate s at 0, 3 and 5, then add the distances.'],
        ['For s = t^2 - 4t + 5 on 0 <= t <= 4, find the average speed in m/s.', 2, 'v = 2t - 4, so it turns at t = 2. s(0) = 5, s(2) = 1 and s(4) = 5, so distance = |1 - 5| + |5 - 1| = 8 m. Average speed = 8/4 = 2 m/s.', 0.001, '2', 'Use total distance divided by total time.']
      ],
      choice: ['A particle has v = 3t^2 - 12t + 9. At which times is it instantaneously at rest?', ['t = 1 and t = 3', 't = 0 and t = 3', 't = -1 and t = -3', 't = 3 only'], 0, '3t^2 - 12t + 9 = 3(t - 1)(t - 3) = 0, so v = 0 at t = 1 and t = 3.', 'Factorise 3t^2 - 12t + 9 = 3(t - 1)(t - 3).'],
      written: {
        p: 'Explain the difference between displacement and distance travelled for a particle that reverses direction, and how to find when it is at rest.',
        kp: [
          ['at rest when v = ds/dt = 0', ['v = 0', 'velocity is zero', 'ds/dt = 0', 'at rest']],
          ['turning point when velocity changes sign', ['sign', 'changes sign', 'reverses', 'turning point']],
          ['distance adds the positive parts; displacement is final minus initial', ['add', 'distance', 'displacement', 'final', 'initial', 'absolute']]
        ],
        min: 3,
        model: 'The particle is at rest when v = ds/dt = 0. It turns when velocity changes sign. Displacement is final position minus initial position, while total distance is found by splitting at the turning point and adding the distances moved in each part.',
        w: 'State v = 0, mention sign change for turning, and contrast distance with displacement.',
        h: 'At rest: v = 0. Turning: sign of v changes. Distance adds parts.'
      }
    }
  ];
});
