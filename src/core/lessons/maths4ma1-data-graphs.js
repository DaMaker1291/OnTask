/* Edexcel IGCSE Mathematics A (4MA1) Higher course data: graphs (3.3). */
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
      id: 'straight-line-graphs-gradient-intercept', sec: 'graphs', sp: '3.3', diff: 'foundation', higherOnly: false, rich: false,
      title: 'Straight-line graphs: gradient and y-intercept',
      summary: 'Recognise y = mx + c, find the gradient and y-intercept from an equation and plot straight-line graphs.',
      teach: 'The equation of a straight line is usually written y = mx + c. The number m is the gradient: it measures how steep the line is, and positive gradients rise from left to right while negative gradients fall. The number c is the y-intercept, the y-value where the line crosses the y-axis at (0, c). To plot a line, make a table of values with three x-values, plot the points accurately and join them with a ruler. Gradient = change in y ÷ change in x.',
      examples: [
        'Find the gradient and y-intercept of y = 3x - 2. Compare with y = mx + c: gradient m = 3 and y-intercept c = -2, so the line crosses the y-axis at (0, -2).',
        'Find the gradient of the line through (1, 2) and (4, 11). Change in y = 11 - 2 = 9. Change in x = 4 - 1 = 3. Gradient = 9/3 = 3.',
        'Find the equation of a line with gradient 4 and y-intercept 1. Substitute m = 4 and c = 1 into y = mx + c to get y = 4x + 1.'
      ],
      terms: [
        ['gradient', 'The steepness of a line: change in y divided by change in x.'],
        ['y-intercept', 'The value of y where a graph crosses the y-axis, at the point (0, c).'],
        ['straight-line graph', 'A graph whose points lie on a straight line, with equation y = mx + c.'],
        ['origin', 'The point (0, 0) where the x-axis and y-axis meet.']
      ],
      facts: [
        ['What is the gradient of the line y = 3x - 2?', '3', 'In y = mx + c the gradient is the coefficient of x, which is 3.', 'Compare with y = mx + c.'],
        ['What is the y-intercept of the line y = 3x - 2?', '-2', 'The y-intercept is c = -2, at the point (0, -2).', 'Look at the constant term.'],
        ['What is the gradient of the line through (1, 2) and (4, 11)?', '3', '(11 - 2)/(4 - 1) = 9/3 = 3.', 'Use change in y divided by change in x.'],
        ['What is the equation of the line with gradient 4 and y-intercept 1?', 'y=4x+1;y = 4x + 1', 'Substitute m = 4 and c = 1 into y = mx + c.', 'Use y = mx + c.']
      ],
      calcs: [
        ['For the line y = 5x - 3, work out the value of y when x = 4.', 17, 'y = 5 × 4 - 3 = 20 - 3 = 17.', 0.001, '17', 'Substitute x = 4.'],
        ['Work out the gradient of the line passing through (2, 1) and (6, 13).', 3, '(13 - 1)/(6 - 2) = 12/4 = 3.', 0.001, '3', 'Divide the change in y by the change in x.']
      ],
      choice: ['What is the gradient of the line y = -2x + 7?', ['-2', '2', '7', '-7'], 0, 'The gradient is the coefficient of x in y = mx + c, so it is -2.', 'The number multiplying x is the gradient, including its sign.'],
      written: {
        p: 'A straight line has equation y = 3x - 4. State its gradient and y-intercept and explain how you would plot it.',
        kp: [
          ['states gradient 3', ['gradient 3', 'gradient is 3', 'm = 3', '3']],
          ['states y-intercept -4 or (0, -4)', ['-4', '(0, -4)', '(0,-4)', 'y-intercept is -4']],
          ['explains making a table of values or using intercept and gradient', ['table of values', 'substitute', 'two points', 'intercept', 'plot']],
          ['explains plotting points and joining with a straight line', ['plot', 'straight line', 'ruler', 'join']]
        ],
        min: 3,
        model: 'The gradient is 3 and the y-intercept is -4, so the line crosses the y-axis at (0, -4). Make a table of values for three x-values, substitute each into y = 3x - 4, plot the points and join them with a ruler.',
        w: 'Identify m and c from y = mx + c; plot at least two accurate points and join with a straight line.',
        h: 'Compare y = 3x - 4 with y = mx + c and choose two convenient x-values.'
      }
    },
    {
      id: 'gradient-parallel-perpendicular-lines', sec: 'graphs', sp: '3.3', diff: 'core', higherOnly: false, rich: false,
      title: 'Parallel and perpendicular lines',
      summary: 'Use the gradient formula and the rules for parallel and perpendicular gradients to solve line problems.',
      teach: 'For two points (x₁, y₁) and (x₂, y₂), gradient m = (y₂ - y₁)/(x₂ - x₁). Parallel lines have the same gradient. Perpendicular lines meet at 90° and their gradients multiply to -1: if one gradient is m, the perpendicular gradient is -1/m (the negative reciprocal). A horizontal line has gradient 0; a vertical line has undefined gradient. To find a perpendicular line, first find the negative reciprocal of the given gradient, then use a point on the new line.',
      examples: [
        'Find the gradient of the line through (2, 5) and (6, 13). m = (13 - 5)/(6 - 2) = 8/4 = 2.',
        'A line has gradient 3. A perpendicular line has gradient -1/3 because 3 × (-1/3) = -1.',
        'Find the equation of the line through (4, 3) perpendicular to y = 2x + 1. The original gradient is 2, so the perpendicular gradient is -1/2. Using y - y₁ = m(x - x₁): y - 3 = -1/2(x - 4), so y = -1/2 x + 5.'
      ],
      terms: [
        ['parallel lines', 'Lines in the same plane that never meet; they have equal gradients.'],
        ['perpendicular lines', 'Lines that meet at a right angle; their gradients multiply to -1.'],
        ['negative reciprocal', 'The gradient -1/m of a line perpendicular to a line with gradient m.'],
        ['gradient formula', 'm = (y₂ - y₁)/(x₂ - x₁) for the gradient between two points.']
      ],
      facts: [
        ['Find the gradient of the line through (2, 5) and (6, 13).', '2', '(13 - 5)/(6 - 2) = 8/4 = 2.', 'Use the gradient formula.'],
        ['What is the gradient of a line perpendicular to a line with gradient 3?', '-1/3', 'The negative reciprocal of 3 is -1/3.', 'Flip the fraction and change the sign.'],
        ['What is the gradient of a line parallel to y = -2x + 5?', '-2', 'Parallel lines have equal gradients, so the gradient is -2.', 'Parallel means same gradient.'],
        ['A line has gradient 1/2. What is the gradient of a perpendicular line?', '-2', 'The negative reciprocal of 1/2 is -2.', 'Flip 1/2 to 2 and change the sign.']
      ],
      calcs: [
        ['Find the gradient of the line passing through (3, 7) and (8, 27).', 4, '(27 - 7)/(8 - 3) = 20/5 = 4.', 0.001, '4', 'Use (y₂ - y₁)/(x₂ - x₁).'],
        ['A line has gradient -1/4. Work out the gradient of a line perpendicular to it.', 4, 'The negative reciprocal of -1/4 is 4, since -1/4 × 4 = -1.', 0.001, '4', 'Flip the fraction and change the sign.']
      ],
      choice: ['Which line is perpendicular to y = (2/3)x + 1?', ['y = -(3/2)x + 4', 'y = (2/3)x - 4', 'y = (3/2)x + 1', 'y = -(2/3)x + 2'], 0, 'The negative reciprocal of 2/3 is -3/2, so the perpendicular line has gradient -3/2.', 'Perpendicular gradients multiply to -1.'],
      written: {
        p: 'Find the equation of the line through (2, 7) that is perpendicular to the line y = 2x + 1.',
        kp: [
          ['identifies the original gradient 2', ['gradient 2', 'gradient is 2', 'm = 2', '2']],
          ['finds perpendicular gradient -1/2', ['-1/2', '-0.5', 'negative reciprocal']],
          ['substitutes the point into y - y₁ = m(x - x₁) or y = mx + c', ['y - 7', 'y-7', '7 = -1/2', '7 = -0.5', 'y = -1/2x + c', 'y=-1/2x+c']],
          ['states equation y = -1/2 x + 8', ['y = -1/2x + 8', 'y = -1/2 x + 8', 'y=-1/2x+8', 'y = -0.5x + 8', 'y=-0.5x+8']]
        ],
        min: 3,
        model: 'The original gradient is 2, so the perpendicular gradient is -1/2. Using y - 7 = -1/2(x - 2): y - 7 = -1/2 x + 1, so y = -1/2 x + 8.',
        w: 'Find the negative reciprocal gradient first, then substitute the given point into the line equation.',
        h: 'The perpendicular gradient is -1/2; substitute x = 2, y = 7 into y = -1/2 x + c.'
      }
    },
    {
      id: 'line-equations-from-coordinates', sec: 'graphs', sp: '3.3', diff: 'core', higherOnly: false, rich: false,
      title: 'Finding the equation of a line from coordinates',
      summary: 'Find the equation of a straight line from two points or from one point and a gradient.',
      teach: 'Every non-vertical straight line can be written as y = mx + c. If you know two points, first find the gradient m = (y₂ - y₁)/(x₂ - x₁). Then substitute the coordinates of either point into y = mx + c to find c. Alternatively use y - y₁ = m(x - x₁). Horizontal lines have equation y = k; vertical lines have equation x = k. Always check your equation with both points if two were given.',
      examples: [
        'Find the equation of the line through (0, 3) and (4, 11). Gradient m = (11 - 3)/(4 - 0) = 2. The y-intercept is 3, so y = 2x + 3. Check at x = 4: y = 8 + 3 = 11.',
        'Find the equation of the line through (2, 5) with gradient 3. Use y = mx + c: 5 = 3 × 2 + c, so 5 = 6 + c and c = -1. The equation is y = 3x - 1.',
        'Find the equation of the vertical line through (2, 7). Every point on a vertical line has x = 2, so the equation is x = 2.'
      ],
      terms: [
        ['y = mx + c', 'The gradient-intercept form of a straight line, where m is the gradient and c is the y-intercept.'],
        ['point-gradient form', 'y - y₁ = m(x - x₁), used to find a line from one point and its gradient.'],
        ['vertical line', 'A line with equation x = k; its gradient is undefined.'],
        ['horizontal line', 'A line with equation y = k; its gradient is 0.']
      ],
      facts: [
        ['What is the equation of the line through (0, 3) and (4, 11)?', 'y=2x+3;y = 2x + 3', 'Gradient = (11 - 3)/(4 - 0) = 2 and y-intercept is 3, so y = 2x + 3.', 'Find the gradient, then read the y-intercept.'],
        ['What is the gradient of the line through (-1, 4) and (3, -4)?', '-2', 'm = (-4 - 4)/(3 - (-1)) = -8/4 = -2.', 'Use the gradient formula carefully with negative coordinates.'],
        ['What is the equation of the line through (2, 5) with gradient 3?', 'y=3x-1;y = 3x - 1', '5 = 3 × 2 + c gives c = -1, so y = 3x - 1.', 'Substitute (2, 5) into y = 3x + c.'],
        ['What is the equation of the horizontal line through (2, 7)?', 'y=7;y = 7', 'A horizontal line has constant y-value 7.', 'All points on a horizontal line share the same y-coordinate.']
      ],
      calcs: [
        ['The line y = 3x + 2 passes through a point with x = -1. Work out its y-coordinate.', -1, 'y = 3 × (-1) + 2 = -3 + 2 = -1.', 0.001, '-1', 'Substitute x = -1.'],
        ['Find the gradient of the line through (1, 4) and (5, 16).', 3, '(16 - 4)/(5 - 1) = 12/4 = 3.', 0.001, '3', 'Use the gradient formula.']
      ],
      choice: ['What is the equation of the line through (2, 1) and (4, 7)?', ['y = 3x - 5', 'y = 3x + 1', 'y = 2x - 3', 'y = 1/3x + 1/3'], 0, 'Gradient = (7 - 1)/(4 - 2) = 3. Substitute (2, 1): 1 = 6 + c, so c = -5. The equation is y = 3x - 5.', 'Find the gradient, then substitute a point to find c.'],
      written: {
        p: 'Find the equation of the straight line passing through (3, 5) and (7, 17). Show your working.',
        kp: [
          ['finds the gradient 3', ['gradient', 'm = 3', 'm=3', '(17 - 5)/(7 - 3)', '(17-5)/(7-3)', '12/4']],
          ['substitutes a point into y = mx + c', ['5 = 3 × 3 + c', '5 = 9 + c', '5=9+c', '17 = 3 × 7 + c', '17 = 21 + c', '5 = 3(3) + c']],
          ['finds c = -4', ['c = -4', 'c=-4', '-4']],
          ['states equation y = 3x - 4', ['y = 3x - 4', 'y=3x-4', 'y = 3x -4']]
        ],
        min: 3,
        model: 'The gradient is (17 - 5)/(7 - 3) = 12/4 = 3. Substitute (3, 5) into y = 3x + c: 5 = 9 + c, so c = -4. The equation is y = 3x - 4.',
        w: 'Find the gradient first, then substitute one point to solve for the y-intercept c.',
        h: 'Use m = (17 - 5)/(7 - 3), then use y = mx + c with x = 3 and y = 5.'
      }
    },
    {
      id: 'quadratic-graphs-parabolas', sec: 'graphs', sp: '3.3', diff: 'core', higherOnly: false, rich: false,
      title: 'Quadratic graphs and parabolas',
      summary: 'Recognise and interpret parabolic graphs, including roots, y-intercept, vertex and axis of symmetry.',
      teach: 'The graph of y = ax² + bx + c is a parabola. If a is positive it opens upwards (a minimum); if a is negative it opens downwards (a maximum). The y-intercept is c, at (0, c). The roots (x-intercepts) are the solutions of ax² + bx + c = 0. The vertex lies on the axis of symmetry x = -b/(2a), halfway between the roots. In completed-square form y = a(x - h)² + k, the vertex is (h, k).',
      examples: [
        'Find the y-intercept and roots of y = x² - 5x + 6. The y-intercept is c = 6, at (0, 6). Factorise: (x - 2)(x - 3) = 0 gives roots x = 2 and x = 3.',
        'For y = (x - 3)² - 4, identify the vertex and axis of symmetry. The vertex is (3, -4) and the axis of symmetry is x = 3. The minimum value is y = -4.',
        'For y = x² - 4x + 1, find the axis of symmetry and vertex. x = -b/(2a) = 4/2 = 2. At x = 2, y = 4 - 8 + 1 = -3, so the vertex is (2, -3).'
      ],
      terms: [
        ['parabola', 'The U-shaped curve of a quadratic graph y = ax² + bx + c.'],
        ['vertex', 'The turning point of a parabola: the minimum or maximum point.'],
        ['roots', 'The x-values where a graph crosses the x-axis (where y = 0).'],
        ['axis of symmetry', 'The vertical line x = -b/(2a) through the vertex of a parabola.']
      ],
      facts: [
        ['Does the graph of y = x² - 4x + 3 open upwards or downwards?', 'upwards;up', 'The coefficient of x² is positive (1), so the parabola opens upwards.', 'Look at the sign of the x² coefficient.'],
        ['What is the y-intercept of y = x² - 4x + 3?', '3', 'The y-intercept is the constant term c = 3.', 'Substitute x = 0.'],
        ['What are the roots of y = (x - 2)(x + 5)? Give both values separated by a comma.', '2,-5;-5,2', 'Set each factor equal to zero: x - 2 = 0 gives x = 2; x + 5 = 0 gives x = -5.', 'Set y = 0 and solve each bracket.'],
        ['What is the vertex of y = (x - 3)² - 4?', '(3,-4);(3, -4)', 'In y = (x - h)² + k the vertex is (h, k) = (3, -4).', 'Read h and k from completed-square form.']
      ],
      calcs: [
        ['For y = x² - 5x + 6, work out y when x = 2.', 0, '2² - 5 × 2 + 6 = 4 - 10 + 6 = 0.', 0.001, '0', 'Substitute x = 2.'],
        ['For y = (x + 1)² + 2, work out the minimum y-value.', 2, 'The square term (x + 1)² is at least 0, so the minimum is 0 + 2 = 2 at x = -1.', 0.001, '2', 'The vertex is (-1, 2).']
      ],
      choice: ['What are the roots of y = x² - 5x + 6?', ['x = 2 and x = 3', 'x = -2 and x = -3', 'x = 1 and x = 6', 'x = 0 and x = 5'], 0, 'Factorise x² - 5x + 6 = (x - 2)(x - 3). Setting y = 0 gives x = 2 or x = 3.', 'Factorise the quadratic and set each bracket to zero.'],
      written: {
        p: 'The curve y = x² - 6x + 5 has a minimum point. Find its roots, y-intercept and vertex, and state the line of symmetry.',
        kp: [
          ['finds roots x = 1 and x = 5', ['x = 1', 'x = 5', '1 and 5', '(1, 0)', '(5, 0)']],
          ['states y-intercept 5', ['5', '(0, 5)', '(0,5)']],
          ['finds axis of symmetry x = 3', ['x = 3', 'x=3', 'symmetry']],
          ['finds vertex (3, -4)', ['(3, -4)', '(3,-4)', 'minimum is -4', '-4']]
        ],
        min: 3,
        model: 'Factorise x² - 6x + 5 = (x - 1)(x - 5), so the roots are x = 1 and x = 5. The y-intercept is 5, at (0, 5). The line of symmetry is x = 3, halfway between the roots. At x = 3, y = 9 - 18 + 5 = -4, so the vertex is (3, -4).',
        w: 'Roots come from factorising; the vertex lies on the axis x = -b/(2a) = 3.',
        h: 'Factorise x² - 6x + 5, then substitute x = 3 to find the vertex y-value.'
      }
    },
    {
      id: 'cubic-reciprocal-graphs', sec: 'graphs', sp: '3.3', diff: 'stretch', higherOnly: false, rich: false,
      title: 'Cubic and reciprocal graphs',
      summary: 'Recognise, sketch and interpret cubic graphs and reciprocal graphs, including asymptotes.',
      teach: 'A cubic graph has an equation with an x³ term, such as y = x³ or y = x³ - 4x. It can have up to three roots, two turning points and an S-shape or a sideways S-shape. The reciprocal graph y = 1/x has two branches in opposite quadrants and never touches the axes: x = 0 is a vertical asymptote and y = 0 is a horizontal asymptote. The reciprocal is undefined at x = 0. Sketch key features such as intercepts, turning points and asymptotes.',
      examples: [
        'Sketch y = 1/x for x ≠ 0. Make a table: x = 1 gives y = 1; x = 2 gives 0.5; x = -1 gives -1. As x gets large, y approaches 0; as x approaches 0, the branches approach the y-axis.',
        'For y = x³ - x, find the roots. Factorise: x(x² - 1) = x(x - 1)(x + 1) = 0, so x = 0, x = 1 or x = -1. The curve crosses the x-axis three times.',
        'The graph of y = x³ + 2 is the graph of y = x³ shifted up by 2. It crosses the y-axis at (0, 2) and has only one real root, at x = -∛2.'
      ],
      terms: [
        ['cubic graph', 'The graph of a function whose highest power of x is x³.'],
        ['reciprocal graph', 'The graph of y = k/x, consisting of two branches with asymptotes x = 0 and y = 0.'],
        ['asymptote', 'A line that a curve approaches closely but never touches.'],
        ['turning point', 'A point where a curve changes direction, forming a local maximum or minimum.']
      ],
      facts: [
        ['At which x-value is y = 1/x undefined?', '0', 'Division by zero is undefined, so x = 0 is excluded and is the vertical asymptote.', 'The denominator cannot be zero.'],
        ['What is the horizontal asymptote of y = 1/x?', 'y=0;y = 0', 'As x becomes very large positive or negative, 1/x approaches 0, so y = 0 is the horizontal asymptote.', 'What value does y approach as x gets very large?'],
        ['How many real roots does y = x³ - x have?', '3', 'x³ - x = x(x - 1)(x + 1) = 0 gives three distinct roots: -1, 0 and 1.', 'Factorise x³ - x fully.'],
        ['What is the y-intercept of y = x³ - 2x + 5?', '5', 'Substitute x = 0: y = 5.', 'Set x = 0.']
      ],
      calcs: [
        ['For y = 1/x, work out y when x = 0.25.', 4, '1 ÷ 0.25 = 4.', 0.001, '4', 'Divide 1 by 0.25.'],
        ['For y = x³ - 2x, work out y when x = 2.', 4, '2³ - 2 × 2 = 8 - 4 = 4.', 0.001, '4', 'Substitute x = 2.']
      ],
      choice: ['Which graph has a vertical asymptote at x = 0?', ['y = 1/x', 'y = x³', 'y = x² + 1', 'y = 2x + 1'], 0, 'y = 1/x is undefined at x = 0 and approaches the y-axis as x approaches 0, so x = 0 is a vertical asymptote.', 'Look for division by x, which is undefined at x = 0.'],
      written: {
        p: 'Explain how the graph of y = 1/x differs from the graph of y = x³. Mention roots, shape and asymptotes.',
        kp: [
          ['reciprocal has two branches in opposite quadrants', ['two branches', 'opposite quadrants', 'asymptote', 'never touches']],
          ['reciprocal has asymptotes x = 0 and y = 0', ['x = 0', 'y = 0', 'x=0', 'y=0', 'asymptotes']],
          ['cubic has an S-shape or sideways S-shape and one turning point for y = x³', ['s-shape', 's shape', 'sideways', 'turning point', 'continuous']],
          ['cubic y = x³ has one root at x = 0 and passes through origin', ['root', 'origin', 'x = 0', 'x=0', '(0, 0)', '(0,0)']]
        ],
        min: 3,
        model: 'The reciprocal graph y = 1/x has two separate branches in opposite quadrants, never touches the axes, and has asymptotes x = 0 and y = 0. The cubic y = x³ is a continuous S-shaped curve passing through the origin with one root at x = 0 and a turning point where the curve flattens.',
        w: 'Compare continuity, number of branches, roots and asymptotes.',
        h: 'Mention the two branches and axes asymptotes for 1/x, and the S-shape and root for x³.'
      }
    },
    {
      id: 'trig-graphs-sin-cos-tan', sec: 'graphs', sp: '3.3', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Trigonometric graphs: sine, cosine and tangent',
      summary: 'Recognise and sketch the graphs of sin x, cos x and tan x, including period, amplitude and key values.',
      teach: 'The graphs of y = sin x and y = cos x are waves. For y = sin x in degrees: it starts at (0, 0), reaches 1 at 90°, returns to 0 at 180°, reaches -1 at 270° and completes one cycle at 360°. Its maximum is 1, minimum -1, amplitude 1 and period 360°. The graph of y = cos x starts at (0, 1) and is the sine wave shifted left by 90°; it also has period 360° and amplitude 1. The graph of y = tan x has period 180° and repeats with vertical asymptotes at x = 90°, 270°, ... where tan is undefined. Learn the key exact values: sin 30° = cos 60° = 1/2, sin 45° = cos 45° = 1/√2, sin 60° = cos 30° = √3/2, tan 45° = 1.',
      examples: [
        'Sketch y = sin x for 0° ≤ x ≤ 360°. Plot key points (0, 0), (90, 1), (180, 0), (270, -1), (360, 0) and join with a smooth wave. The period is 360° and the amplitude is 1.',
        'For y = 3 cos x, state the amplitude and period. The multiplier 3 stretches the graph vertically, so the amplitude is 3 and the range is -3 ≤ y ≤ 3. The period is unchanged at 360°.',
        'For y = tan x, explain what happens at x = 90°. tan 90° = sin 90°/cos 90° = 1/0, which is undefined, so there is a vertical asymptote at x = 90°. The graph repeats every 180°.'
      ],
      terms: [
        ['amplitude', 'Half the difference between the maximum and minimum y-values of a periodic graph.'],
        ['period', 'The smallest interval over which a repeating graph completes one full cycle.'],
        ['asymptote', 'A line that a curve approaches but does not meet, such as x = 90° for y = tan x.'],
        ['exact value', 'A trigonometric value written as a surd or fraction, such as sin 60° = √3/2.']
      ],
      facts: [
        ['What is the value of sin 30°?', '1/2;0.5', 'sin 30° = 1/2.', 'Use the exact values for 30°, 45°, 60°.'],
        ['What is the period of y = sin x in degrees?', '360', 'The sine wave repeats every 360°.', 'One full cycle of sine is 360°.'],
        ['At which angle between 0° and 180° is tan x undefined?', '90', 'cos 90° = 0, so tan 90° = 1/0 is undefined.', 'tan x = sin x / cos x; find where cos x = 0.'],
        ['What is the maximum value of y = 2 sin x?', '2', 'sin x has maximum 1, so 2 sin x has maximum 2.', 'Multiply the amplitude by 2.']
      ],
      calcs: [
        ['Work out the value of 3 sin 90°.', 3, 'sin 90° = 1, so 3 × 1 = 3.', 0.001, '3', 'Use sin 90° = 1.'],
        ['Work out the value of tan 45°.', 1, 'tan 45° = 1.', 0.001, '1', 'Use the exact value tan 45° = 1.']
      ],
      choice: ['What is the period of the graph y = tan x in degrees?', ['180°', '360°', '90°', '270°'], 0, 'The tangent graph repeats every 180°.', 'Tangent repeats twice as often as sine and cosine.'],
      written: {
        p: 'Describe the graph of y = sin x for 0° ≤ x ≤ 360°. Include its key points, period and maximum and minimum values.',
        kp: [
          ['starts at (0, 0) and ends at (360, 0)', ['(0, 0)', '(0,0)', 'starts at 0', '360']],
          ['maximum 1 at 90° and minimum -1 at 270°', ['90', '270', 'maximum 1', 'minimum -1', 'maximum of 1', 'minimum of -1']],
          ['crosses 0 at 180°', ['180']],
          ['states period 360° and amplitude 1', ['period', '360', 'amplitude', '1']]
        ],
        min: 3,
        model: 'The graph of y = sin x starts at (0, 0), rises to a maximum of 1 at 90°, crosses 0 at 180°, falls to a minimum of -1 at 270° and returns to 0 at 360°. It has period 360° and amplitude 1.',
        w: 'Use the five key points and state period and amplitude.',
        h: 'List the coordinates at 0°, 90°, 180°, 270°, 360°.'
      }
    },
    {
      id: 'graph-transformations', sec: 'graphs', sp: '3.3', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Graph transformations',
      summary: 'Apply and describe translations, reflections and stretches of the graph of y = f(x).',
      teach: 'Graph transformations describe how changing a function changes its graph. For translations: y = f(x) + a moves the graph up by a; y = f(x - a) moves it right by a (the opposite of what you might expect); y = f(x + a) moves it left by a. For reflections: y = -f(x) reflects in the x-axis; y = f(-x) reflects in the y-axis. For stretches: y = af(x) stretches vertically by scale factor a; y = f(kx) stretches horizontally by scale factor 1/k. The transformation acts on x only when it is inside f, and inside changes work in the opposite direction to the intuitive sign.',
      examples: [
        'Describe the transformation from y = f(x) to y = f(x) + 3. Every y-coordinate increases by 3, so the graph moves up by 3. As a column vector this is a translation by (0, 3).',
        'Describe y = f(x - 4). The subtraction is inside the bracket with x, so the graph moves right by 4, not left. The translation vector is (4, 0).',
        'The graph of y = f(x) is reflected in the x-axis. The new equation is y = -f(x), because every y-coordinate changes sign while x stays the same.',
        'A graph is transformed to y = f(2x). This is a horizontal stretch by scale factor 1/2: every x-coordinate is halved. For example a point (6, 5) maps to (3, 5).'
      ],
      analogy: 'Think of the graph as a picture printed on a sheet of rubber. Adding a number outside the function slides the whole sheet up or down; adding or subtracting inside moves it left or right in the opposite direction. A minus outside flips the sheet over the x-axis, while a minus inside flips it over the y-axis.',
      formal: 'Translations: f(x) + a is a shift (0, a); f(x - a) is a shift (a, 0). Reflections: -f(x) flips in the x-axis; f(-x) flips in the y-axis. Stretches: af(x) multiplies y-coordinates by a; f(kx) multiplies x-coordinates by 1/k. Describe the effect on coordinates first, then check with one or two key points.',
      faded: {
        prompt: 'Complete the description of the translation from y = f(x) to y = f(x - 3) + 2.',
        steps: ['Inside the bracket, x - 3 moves the graph right by 3.', 'Outside the bracket, +2 moves the graph up by 2.', 'The translation vector is ...'],
        answer: '(3, 2);3,2', accept: ['(3, 2)', '(3,2)', '3 right and 2 up', 'right 3, up 2'],
        hint: 'Inside changes act in the opposite direction to the sign.', why: 'f(x - 3) shifts right 3; adding 2 shifts up 2.'
      },
      misconception: 'maths-sign-error',
      reteach: 'Remember: changes inside f act on x and do the opposite of the expected direction, while changes outside act on y in the normal direction. For f(x - a), shift right by a; for f(x) + a, shift up by a.',
      teachBack: ['f(x) + a translates the graph up by a.', 'f(x - a) translates the graph right by a.', 'y = -f(x) reflects in the x-axis and y = f(-x) reflects in the y-axis.', 'af(x) stretches vertically by a; f(kx) stretches horizontally by 1/k.'],
      terms: [
        ['translation', 'A slide of a graph that changes position without changing shape or size.'],
        ['reflection', 'A flip of a graph across a line such as the x-axis or y-axis.'],
        ['vertical stretch', 'A transformation y = af(x) that multiplies every y-coordinate by a.'],
        ['horizontal stretch', 'A transformation y = f(kx) that multiplies every x-coordinate by 1/k.']
      ],
      facts: [
        ['What is the equation of y = x² after it is translated up by 3?', 'y=x^2+3;y = x² + 3;x^2+3', 'Adding 3 outside the function increases every y-coordinate by 3, giving y = x² + 3.', 'Add 3 to the whole expression.'],
        ['The graph of y = f(x) is translated right by 2. What is the new equation?', 'y=f(x-2);f(x-2)', 'Replacing x by x - 2 moves the graph right by 2.', 'Inside the bracket it is x - 2.'],
        ['What transformation maps y = f(x) to y = -f(x)?', 'reflection in the x-axis;reflection in x-axis;reflect in the x-axis', 'The minus outside negates every y-coordinate, which is a reflection in the x-axis.', 'A minus outside affects y values.'],
        ['What transformation maps y = f(x) to y = f(x + 4)?', 'translation left 4;left 4;shift left 4', 'Replacing x by x + 4 moves the graph left by 4, a transformation opposite to the sign inside.', 'Inside changes move in the opposite direction.']
      ],
      calcs: [
        ['If f(x) = x² and g(x) = f(x - 3) + 2, work out g(5).', 6, 'g(5) = f(5 - 3) + 2 = f(2) + 2 = 4 + 2 = 6.', 0.001, '6', 'Substitute x = 5 into (x - 3)² + 2.'],
        ['If f(x) = 2x + 1 and g(x) = f(-x), work out g(3).', -5, 'g(3) = f(-3) = 2 × (-3) + 1 = -6 + 1 = -5.', 0.001, '-5', 'Replace x by -3 in f(x).']
      ],
      choice: ['The graph of y = f(x) is mapped to y = f(x - 3) + 2. Which translation describes this?', ['Translation by vector (3, 2)', 'Translation by vector (-3, 2)', 'Translation by vector (3, -2)', 'Translation by vector (-3, -2)'], 0, 'x - 3 inside moves the graph right by 3; +2 outside moves it up by 2. The translation vector is (3, 2).', 'Inside x - a means right by a; outside +b means up by b.'],
      written: {
        p: 'Describe fully the transformations that map y = x² to y = (x + 2)² - 5, and state the coordinates of the new vertex.',
        kp: [
          ['translation left 2', ['left 2', 'left by 2', '(-2, 0)', 'x + 2', 'minus 2']],
          ['translation down 5', ['down 5', 'down by 5', '(0, -5)', '-5']],
          ['gives combined translation (-2, -5)', ['(-2, -5)', '(-2,-5)', 'left 2 and down 5']],
          ['states new vertex (-2, -5)', ['(-2, -5)', '(-2,-5)', 'vertex']]
        ],
        min: 3,
        model: 'The graph moves left by 2 because x is replaced by x + 2, and down by 5 because 5 is subtracted outside. The combined translation vector is (-2, -5). The original vertex (0, 0) maps to (-2, -5).',
        w: 'Inside the bracket x + 2 shifts left 2; outside -5 shifts down 5.',
        h: 'The vertex of y = x² is (0, 0); apply both shifts to find the new vertex.'
      }
    },
    {
      id: 'drawing-graphs-from-tables', sec: 'graphs', sp: '3.3', diff: 'foundation', higherOnly: false, rich: false,
      title: 'Drawing graphs from tables of values',
      summary: 'Complete tables of values, choose suitable scales and plot straight-line and quadratic curves accurately.',
      teach: 'To draw a graph, choose suitable x-values, substitute them into the equation to complete a table of values, plot each coordinate accurately and join the points. For a straight line, join with a ruler. For a quadratic or other curve, join with a smooth curve, not straight segments. Choose a scale that uses most of the grid and allows the graph to be read easily. Label both axes.',
      examples: [
        'Complete the table for y = 2x + 1 for x = -1, 0, 1, 2. The values are y = -1, 1, 3, 5. Plot (-1, -1), (0, 1), (1, 3), (2, 5) and join with a ruler.',
        'Draw y = x² - 2x for -1 ≤ x ≤ 3. Values: x = -1 gives 3; x = 0 gives 0; x = 1 gives -1; x = 2 gives 0; x = 3 gives 3. Plot the points and join with a smooth U-shaped curve.',
        'For y = 3x - 2 at x = 4, y = 3 × 4 - 2 = 10. This point can be added to the table before plotting.'
      ],
      terms: [
        ['table of values', 'A table listing x-values and the corresponding y-values calculated from an equation.'],
        ['smooth curve', 'A curve drawn continuously through plotted points, without sharp corners, for a nonlinear graph.'],
        ['scale', 'The number of units represented by each square on an axis.'],
        ['axes', 'The horizontal x-axis and vertical y-axis on a coordinate grid.']
      ],
      facts: [
        ['Complete the table for y = 3x - 2 at x = 4.', '10', '3 × 4 - 2 = 10.', 'Substitute x = 4.'],
        ['Complete the table for y = x² + 1 at x = -2.', '5', '(-2)² + 1 = 4 + 1 = 5.', 'Square -2 first.'],
        ['At what point does y = 2x - 3 cross the y-axis?', '(0,-3);0,-3', 'When x = 0, y = -3, so the line crosses at (0, -3).', 'Set x = 0.'],
        ['For y = x², what is y when x = -3?', '9', '(-3)² = 9.', 'A negative number squared is positive.']
      ],
      calcs: [
        ['For y = 2x² - 1, work out y when x = 3.', 17, '2 × 3² - 1 = 2 × 9 - 1 = 17.', 0.001, '17', 'Square 3 before multiplying by 2.'],
        ['For y = x² - 3x, work out y when x = 5.', 10, '5² - 3 × 5 = 25 - 15 = 10.', 0.001, '10', 'Substitute x = 5.']
      ],
      choice: ['Which graph should be drawn by joining the plotted points with a smooth curve rather than a ruler?', ['y = x² - 3x', 'y = 2x + 1', 'y = -3x + 2', 'y = 0.5x'], 0, 'y = x² - 3x is quadratic, so its graph is a smooth curve. The other equations are linear.', 'Linear graphs are straight; quadratic graphs are curved.'],
      written: {
        p: 'Describe how to draw the graph of y = x² - 2x for -1 ≤ x ≤ 3 from a table of values.',
        kp: [
          ['chooses x-values -1, 0, 1, 2, 3', ['-1', '0', '1', '2', '3']],
          ['calculates values 3, 0, -1, 0, 3', ['3, 0, -1, 0, 3', 'values 3', '-1', '0']],
          ['plots points accurately on a suitable grid', ['plot', 'points', 'coordinates', 'grid']],
          ['joins with a smooth curve', ['smooth curve', 'curve', 'not straight', 'u-shape', 'u shape']]
        ],
        min: 3,
        model: 'Substitute x = -1, 0, 1, 2, 3 into y = x² - 2x to get y = 3, 0, -1, 0, 3. Plot the points (-1, 3), (0, 0), (1, -1), (2, 0), (3, 3) accurately on a suitable grid, then join them with a smooth U-shaped curve.',
        w: 'Complete the table, plot each coordinate, then join a quadratic with a smooth curve.',
        h: 'Substitute each x-value into x² - 2x, then plot the five points.'
      }
    },
    {
      id: 'simultaneous-equations-graphically', sec: 'graphs', sp: '3.3', diff: 'core', higherOnly: false, rich: false,
      title: 'Simultaneous equations on a graph',
      summary: 'Solve simultaneous linear and linear-quadratic equations by finding points of intersection on a graph.',
      teach: 'The solution of two simultaneous equations is the point where their graphs intersect. For two straight lines there is one solution if the lines are not parallel. For a straight line and a quadratic curve there can be two intersection points, one tangent point (one repeated solution) or no intersection (no real solution). Read both coordinates of each intersection point and check them in both original equations. The x-coordinate is the x-value and the y-coordinate is the y-value of the solution.',
      examples: [
        'Solve y = x + 1 and y = 3x - 3 graphically. The line y = x + 1 has intercept 1 and gradient 1; y = 3x - 3 has intercept -3 and gradient 3. They intersect at (2, 3), so x = 2 and y = 3.',
        'Solve y = x² and y = 4 graphically. The horizontal line y = 4 crosses the parabola y = x² at (-2, 4) and (2, 4), so the solutions are x = -2, y = 4 and x = 2, y = 4.',
        'If the graphs of y = x² + 1 and y = x do not intersect, the simultaneous equations have no real solutions because x² + 1 = x would give x² - x + 1 = 0 with negative discriminant.'
      ],
      terms: [
        ['simultaneous equations', 'Two or more equations that must be true at the same time.'],
        ['point of intersection', 'A point that lies on both graphs; its coordinates solve both equations.'],
        ['linear-quadratic system', 'A pair of equations consisting of a straight line and a quadratic curve.'],
        ['no real solution', 'A case where the graphs do not intersect, so the equations have no real number solution.']
      ],
      facts: [
        ['Two non-parallel straight lines are drawn on the same axes. How many intersection points are there?', '1;one', 'Two non-parallel straight lines cross at exactly one point.', 'Non-parallel lines meet once.'],
        ['The graphs of y = x + 1 and y = 3x - 3 intersect at (2, 3). What is the solution for x?', '2', 'The x-coordinate of the intersection point is the x-value of the solution.', 'Read the x-coordinate.'],
        ['How many intersection points can a line and a parabola have at most?', '2;two', 'A line can cross a parabola at up to two points.', 'Think of a line cutting a U-shaped curve.'],
        ['If the graphs of two simultaneous equations do not intersect, how many real solutions are there?', '0;none;no real solutions', 'A solution is an intersection point, so no intersection means no real solutions.', 'Solutions correspond to intersection points.']
      ],
      calcs: [
        ['The lines y = 2x + 1 and y = x + 4 intersect at x = 3. Work out the y-value at the intersection.', 7, 'Substitute x = 3 into either equation: y = 3 + 4 = 7.', 0.001, '7', 'Substitute x = 3 into y = x + 4.'],
        ['The curve y = x² - 2x crosses the line y = 3 at x = 3 and x = -1. Work out the positive x-coordinate.', 3, 'The positive intersection has x = 3.', 0.001, '3', 'Choose the positive value.']
      ],
      choice: ['The graphs of y = x² - 2x and y = 3 intersect at two points. What are their x-coordinates?', ['x = 3 and x = -1', 'x = 3 and x = 1', 'x = -3 and x = 1', 'x = 0 and x = 2'], 0, 'Solve x² - 2x = 3, so x² - 2x - 3 = 0 and (x - 3)(x + 1) = 0, giving x = 3 or x = -1.', 'Set the two expressions equal and factorise.'],
      written: {
        p: 'Explain how a graph can be used to solve the simultaneous equations y = x² - 2x and y = 3, and find the solutions.',
        kp: [
          ['draw both graphs on the same axes', ['same axes', 'draw', 'plot', 'graph']],
          ['solutions are the points of intersection', ['intersection', 'intersect', 'cross', 'where they meet']],
          ['sets x² - 2x = 3 and rearranges to x² - 2x - 3 = 0', ['x² - 2x = 3', 'x^2 - 2x = 3', 'x² - 2x - 3 = 0', 'x^2 - 2x - 3 = 0']],
          ['finds x = 3 and x = -1 with y = 3', ['x = 3', 'x = -1', '(3, 3)', '(-1, 3)', '3 and -1']]
        ],
        min: 3,
        model: 'Draw y = x² - 2x and the horizontal line y = 3 on the same axes. The solutions are the x-coordinates where the graphs intersect. Setting x² - 2x = 3 gives x² - 2x - 3 = 0, so (x - 3)(x + 1) = 0 and x = 3 or x = -1. The points of intersection are (3, 3) and (-1, 3).',
        w: 'Intersections of the two graphs give the simultaneous solutions; check by solving the resulting quadratic.',
        h: 'Set x² - 2x equal to 3 and factorise x² - 2x - 3.'
      }
    },
    {
      id: 'solving-equations-graphically', sec: 'graphs', sp: '3.3', diff: 'stretch', higherOnly: false, rich: false,
      title: 'Solving equations graphically and by iteration',
      summary: 'Use graphs to locate roots, use sign changes to find intervals and carry out a simple iteration.',
      teach: 'A root of an equation f(x) = 0 is where the graph y = f(x) crosses the x-axis. If f(a) and f(b) have opposite signs (one positive, one negative), and f is continuous, then a root lies between a and b. This is called a sign change. To estimate a root, evaluate f(x) at points in the interval and narrow it down; for a root to 1 decimal place, find consecutive 0.1 values where the sign changes. Iteration uses a rearrangement x = g(x) and repeats x_{n+1} = g(x_n) to get closer to a root.',
      examples: [
        'The graph of y = x³ - 2x - 5 crosses the x-axis between x = 2 and x = 3. Check f(2) = 8 - 4 - 5 = -1 and f(3) = 27 - 6 - 5 = 16. There is a sign change, so a root lies between 2 and 3.',
        'Use iteration x_{n+1} = (x_n + 5)/3 starting with x₀ = 4. x₁ = (4 + 5)/3 = 3.0; x₂ = (3 + 5)/3 = 2.667 (to 3 d.p.). Each step gives a closer approximation.',
        'To solve x² - 3x - 1 = 0 graphically, draw y = x² - 3x - 1 and read where the curve crosses y = 0. The roots are approximately x = -0.3 and x = 3.3.'
      ],
      terms: [
        ['root', 'A value of x where a function equals zero, shown by an x-axis crossing on its graph.'],
        ['sign change', 'When f(a) and f(b) have opposite signs, showing a root lies between a and b.'],
        ['iteration', 'Repeatedly applying a formula x_{n+1} = g(x_n) to approach a solution.'],
        ['trial and improvement', 'Evaluating a function at closer values to narrow down a root.']
      ],
      facts: [
        ['A graph of y = f(x) crosses the x-axis at x = 2. What is the root of f(x) = 0?', '2', 'An x-axis crossing has y = 0, so x = 2 is a root.', 'Roots are x-axis crossings.'],
        ['If f(1) = -2 and f(2) = 3, between which two integers is there a root?', '1 and 2;1,2;between 1 and 2', 'There is a sign change between x = 1 and x = 2, so a root lies between them.', 'Look for opposite signs.'],
        ['For f(x) = x³ - 2x - 5, what is f(2)?', '-1', '2³ - 2 × 2 - 5 = 8 - 4 - 5 = -1.', 'Substitute x = 2.'],
        ['Using x_{n+1} = (x_n + 5)/3 with x₀ = 1, what is x₁?', '2', 'x₁ = (1 + 5)/3 = 6/3 = 2.', 'Substitute x₀ = 1 into the iteration formula.']
      ],
      calcs: [
        ['For f(x) = x³ - 2x - 5, work out f(3).', 16, '3³ - 2 × 3 - 5 = 27 - 6 - 5 = 16.', 0.001, '16', 'Substitute x = 3.'],
        ['Using the iteration x_{n+1} = (x_n + 5)/3 with x₀ = 4, work out x₁.', 3, '(4 + 5)/3 = 9/3 = 3.', 0.001, '3', 'Substitute x₀ = 4.']
      ],
      choice: ['The graph of y = f(x) has f(2) = -1 and f(3) = 4. What can you conclude?', ['A root lies between x = 2 and x = 3', 'The only root is x = 2.5', 'There is no root near these values', 'The root is exactly x = 2'], 0, 'f(2) and f(3) have opposite signs, so by continuity a root lies between 2 and 3.', 'Opposite signs on a continuous graph mean a sign change.'],
      written: {
        p: 'Show that the equation x³ - 2x - 5 = 0 has a root between x = 2 and x = 3, and describe how to narrow down the root.',
        kp: [
          ['evaluates f(2) = -1', ['f(2) = -1', 'f(2)=-1', '-1']],
          ['evaluates f(3) = 16', ['f(3) = 16', 'f(3)=16', '16']],
          ['explains sign change means a root between 2 and 3', ['sign change', 'opposite signs', 'changes sign', 'between 2 and 3']],
          ['describes evaluating at closer x-values or interval bisection to narrow root', ['closer', 'evaluate', 'trial', 'narrow', 'interval', '0.1', 'bisection']]
        ],
        min: 3,
        model: 'f(2) = 2³ - 2 × 2 - 5 = 8 - 4 - 5 = -1 and f(3) = 3³ - 2 × 3 - 5 = 27 - 6 - 5 = 16. Since f(2) is negative and f(3) is positive, there is a sign change, so a root lies between x = 2 and x = 3. Evaluate f(x) at closer values such as 2.1, 2.2 and keep narrowing the interval containing the sign change.',
        w: 'Substitute both endpoints; opposite signs confirm a root, then trial closer values.',
        h: 'Work out f(2) and f(3), then comment on their signs.'
      }
    },
    {
      id: 'distance-velocity-time-graphs', sec: 'graphs', sp: '3.3', diff: 'core', higherOnly: false, rich: false,
      title: 'Distance-time and velocity-time graphs',
      summary: 'Interpret gradients and areas under motion graphs for distance, speed, velocity and acceleration.',
      teach: 'On a distance-time graph: the gradient is speed; a horizontal line means stationary; a steeper line means faster speed. On a velocity-time graph: the gradient is acceleration; a horizontal line means constant velocity; the area between the graph and the time axis is the distance travelled. For a triangle use 1/2 × base × height; for a trapezium use 1/2(a + b)h. Below the time axis, velocity is negative (opposite direction), and the area represents distance in that direction.',
      examples: [
        'A distance-time graph is a straight line from (0, 0) to (20, 100), with distance in metres and time in seconds. Speed = gradient = 100/20 = 5 m/s.',
        'A velocity-time graph rises from (0, 0) to (10, 20). The gradient is acceleration = 20/10 = 2 m/s². The distance is the area of the triangle = 1/2 × 10 × 20 = 100 m.',
        'A car travels at a constant 12 m/s for 15 s. The velocity-time graph is a horizontal line at v = 12. Distance = area of rectangle = 12 × 15 = 180 m.'
      ],
      terms: [
        ['distance-time graph', 'A graph of distance against time; its gradient represents speed.'],
        ['velocity-time graph', 'A graph of velocity against time; its gradient is acceleration and area is distance.'],
        ['acceleration', 'The rate of change of velocity, equal to the gradient of a velocity-time graph.'],
        ['area under graph', 'On a velocity-time graph, the area between the line and the time axis equals distance travelled.']
      ],
      facts: [
        ['On a distance-time graph, what does the gradient represent?', 'speed', 'The gradient is change in distance divided by change in time, which is speed.', 'Distance divided by time.'],
        ['On a velocity-time graph, what does the area under the graph represent?', 'distance', 'Area = average velocity × time, which gives distance travelled.', 'Velocity multiplied by time.'],
        ['What does a horizontal line on a velocity-time graph show?', 'constant velocity;constant speed;constant velocity or speed', 'Zero gradient means zero acceleration, so velocity is constant.', 'Gradient is acceleration; zero gradient means no acceleration.'],
        ['On a velocity-time graph, what does the gradient represent?', 'acceleration', 'The gradient is change in velocity divided by time, which is acceleration.', 'Change in velocity divided by time.']
      ],
      calcs: [
        ['A velocity-time graph rises from (0, 0) to (10, 20). Work out the distance travelled from the area under the graph.', 100, 'Triangle area = 1/2 × 10 × 20 = 100 m.', 0.001, '100', 'Use 1/2 × base × height.'],
        ['A car travels at a constant 12 m/s for 15 s. Work out the distance travelled.', 180, 'Distance = 12 × 15 = 180 m.', 0.001, '180', 'Use the area of the rectangle: speed × time.']
      ],
      choice: ['A distance-time graph rises from (0, 0) to (20, 100), with distance in metres. What is the speed?', ['5 m/s', '20 m/s', '100 m/s', '0.2 m/s'], 0, 'Speed = gradient = 100/20 = 5 m/s.', 'Divide the change in distance by the change in time.'],
      written: {
        p: 'A velocity-time graph shows a car accelerating from 0 to 20 m/s in 10 s, then travelling at 20 m/s for 15 s, then braking to rest in 5 s. Explain how to find the total distance and work it out.',
        kp: [
          ['explains distance is area under the graph', ['area', 'under the graph', 'under graph', 'trapezium', 'triangle']],
          ['finds acceleration phase area 100 m', ['100', '1/2 × 10 × 20', '0.5 × 10 × 20', 'half × 10 × 20']],
          ['finds constant speed area 300 m', ['300', '20 × 15', '20*15']],
          ['finds braking phase area 50 m and total 450 m', ['50', '450']]
        ],
        min: 3,
        model: 'Distance is the area under the velocity-time graph. Acceleration phase: triangle area = 1/2 × 10 × 20 = 100 m. Constant speed: rectangle area = 20 × 15 = 300 m. Braking: triangle area = 1/2 × 5 × 20 = 50 m. Total distance = 100 + 300 + 50 = 450 m.',
        w: 'Split the area into a triangle, rectangle and triangle, then add the three areas.',
        h: 'Use 1/2 × base × height for the two triangles and base × height for the rectangle.'
      }
    },
    {
      id: 'graph-problem-solving-contexts', sec: 'graphs', sp: '3.3', diff: 'stretch', higherOnly: false, rich: false,
      title: 'Using graphs to solve problems in context',
      summary: 'Model real situations with linear and nonlinear graphs, interpret intersections and explain what gradients and intercepts mean.',
      teach: 'Graphs model real situations by linking two quantities. For a line y = mx + c, the y-intercept c is often a fixed charge or starting value and the gradient m is the rate of change per unit. Two situations are equal where their graphs intersect. The gradient of a graph tells you how fast the output changes as the input increases. When interpreting a model, state the units and check whether the domain makes sense, for example time cannot be negative. Compare models by comparing their starting values and rates.',
      examples: [
        'A taxi scheme charges C = 20 + 0.5m pounds for m miles. The fixed charge is £20 (the intercept) and the rate is £0.50 per mile (the gradient). For 30 miles, C = 20 + 0.5 × 30 = £35.',
        'Two gyms charge A = 10 + 1.5m and B = 20 + 0.5m for m visits. They cost the same when 10 + 1.5m = 20 + 0.5m, so m = 10 visits; both cost £25. On the graph this is the intersection point (10, 25).',
        'A car worth £12,000 loses 20% of its value each year. Its value after t years is V = 12000 × 0.8^t. After 2 years V = 12000 × 0.64 = £7,680. The graph curves downwards because the decay is multiplicative.'
      ],
      terms: [
        ['model', 'A mathematical equation or graph that represents a real-world situation.'],
        ['rate of change', 'How much one quantity changes for each unit increase in another; the gradient of a graph.'],
        ['fixed charge', 'A starting cost that does not depend on the number of units; the y-intercept of a cost graph.'],
        ['break-even point', 'The point where two cost or revenue graphs intersect, so the values are equal.']
      ],
      facts: [
        ['A cost model is C = 20 + 5n. What does the 20 represent?', 'fixed charge;fixed cost;the fixed charge', 'The constant 20 is the cost when n = 0, so it is a fixed charge.', 'It is the y-intercept when n = 0.'],
        ['A cost model is C = 20 + 5n. What does the gradient 5 represent?', 'cost per unit;rate;cost for each item', 'Each extra unit increases cost by 5, so 5 is the cost per unit.', 'The gradient is the rate per unit.'],
        ['Two cost graphs intersect at (10, 25). What does this mean?', 'same cost at 10 units;equal cost at 10;both cost 25 at 10 units', 'At 10 units both plans cost the same, namely 25.', 'Intersection means equal values.'],
        ['For V = 12000(0.8)^t, what is V after one year?', '9600', 'V = 12000 × 0.8 = 9600.', 'Substitute t = 1.']
      ],
      calcs: [
        ['A plan costs C = 10 + 5n pounds for n hours. Work out the cost for 7 hours.', 45, 'C = 10 + 5 × 7 = 10 + 35 = 45.', 0.001, '45', 'Substitute n = 7.'],
        ['Plan A costs 20 + 0.5m and Plan B costs 10 + 1.5m. How many miles m make the costs equal?', 10, '20 + 0.5m = 10 + 1.5m gives 10 = m.', 0.001, '10', 'Set the two equations equal and solve.']
      ],
      choice: ['Two rival plans are modelled by intersecting straight-line graphs. What does the intersection represent?', ['The point where both plans give the same value', 'The maximum value of each plan', 'The starting value of the cheaper plan', 'The point where both plans cost zero'], 0, 'An intersection means the two expressions are equal at that input value.', 'At an intersection both models give the same output.'],
      written: {
        p: 'A taxi firm charges £20 plus £0.50 per mile. Another charges £10 plus £1.50 per mile. Find the number of miles for which both firms charge the same and the cost at that point. Explain what the intercepts and gradients mean.',
        kp: [
          ['writes equations C = 20 + 0.5m and C = 10 + 1.5m', ['20 + 0.5m', '20+0.5m', '10 + 1.5m', '10+1.5m']],
          ['equates and solves m = 10', ['m = 10', 'm=10', '10 miles', '20 + 0.5m = 10 + 1.5m']],
          ['finds equal cost £25', ['25', '£25']],
          ['explains intercept is fixed charge and gradient is cost per mile', ['fixed charge', 'fixed cost', 'intercept', 'gradient', 'per mile', 'rate']]
        ],
        min: 3,
        model: 'The models are C = 20 + 0.5m and C = 10 + 1.5m. Set them equal: 20 + 0.5m = 10 + 1.5m, so 10 = m. At m = 10 miles, C = 20 + 5 = £25. The y-intercepts £20 and £10 are fixed charges, and the gradients £0.50 and £1.50 per mile are the cost per mile.',
        w: 'Equate the two linear models to find the intersection, then interpret intercept and gradient in context.',
        h: 'Solve 20 + 0.5m = 10 + 1.5m, then substitute m into either formula.'
      }
    }
  ];
});
