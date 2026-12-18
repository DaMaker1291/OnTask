/* OCR FSMQ 6993 course data: Coordinate geometry (CG1-CG8), 2D only. */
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
      id: 'distance-between-points', sec: 'coordinate', sp: 'CG1', diff: 'foundation',
      title: 'Distance between two points',
      summary: 'Use the distance formula, from Pythagoras, to find the length of a line segment between two coordinates.',
      teach: 'For two points A(x1, y1) and B(x2, y2), the distance AB is the hypotenuse of a right-angled triangle. The horizontal side has length x2 - x1 and the vertical side has length y2 - y1. By Pythagoras, AB = sqrt((x2 - x1)^2 + (y2 - y1)^2). Square each difference, add, then take the square root. The answer is a length, so it is never negative.',
      examples: [
        'Find the distance between (1, 2) and (4, 6). Step 1 subtract: 4 - 1 = 3 and 6 - 2 = 4. Step 2 square: 3^2 = 9 and 4^2 = 16. Step 3 add: 9 + 16 = 25. Step 4 take the square root: sqrt(25) = 5.',
        'Find the distance between (0, -1) and (5, 7). Step 1 differences are 5 and 8. Step 2 squares are 25 and 64. Step 3 sum is 89. Step 4 distance = sqrt(89) = 9.43 to 3 significant figures.'
      ],
      terms: [
        ['distance formula', 'AB = sqrt((x2 - x1)^2 + (y2 - y1)^2) for points A(x1, y1) and B(x2, y2).'],
        ['hypotenuse', 'The longest side of a right-angled triangle, opposite the right angle.'],
        ['line segment', 'The straight part of a line between two endpoints.'],
        ['coordinates', 'An ordered pair (x, y) that gives the position of a point.']
      ],
      facts: [
        ['What is the distance between (0, 0) and (3, 4)?', '5', 'sqrt(3^2 + 4^2) = sqrt(25) = 5.', 'Use a 3-4-5 triangle.'],
        ['What is the distance between (2, 5) and (9, 5)?', '7', 'The y-values are equal, so the distance is 9 - 2 = 7.', 'The segment is horizontal.'],
        ['In the distance formula, do you add or subtract the squares of the differences?', 'add;you add them;add the squares', 'Pythagoras adds the two squared sides: (x2-x1)^2 + (y2-y1)^2.', 'The hypotenuse squared is the sum of the two squares.'],
        ['What is the distance between (1, 1) and (4, 5)?', '5', 'Differences are 3 and 4, so distance = sqrt(9 + 16) = 5.', 'Differences are 3 and 4.']
      ],
      calcs: [
        ['Find the distance between (2, 3) and (8, 11).', 10, 'Differences: 8 - 2 = 6 and 11 - 3 = 8. Distance = sqrt(6^2 + 8^2) = sqrt(36 + 64) = sqrt(100) = 10.', 0.001, '10', 'Differences 6 and 8 form a 6-8-10 triangle.'],
        ['Find the distance between (-2, 3) and (3, 15).', 13, 'Differences: 3 - (-2) = 5 and 15 - 3 = 12. Distance = sqrt(5^2 + 12^2) = sqrt(25 + 144) = sqrt(169) = 13.', 0.001, '13', 'Differences are 5 and 12; 5-12-13 is a Pythagorean triple.']
      ],
      choice: ['Which point is 5 units from (1, 2)?', ['(4, 6)', '(4, 5)', '(5, 2)', '(2, 7)'], 0, 'For (4, 6), differences are 3 and 4, so distance = sqrt(9 + 16) = 5. The others give sqrt(18), 4 and sqrt(26).'],
      written: {
        p: 'Explain how to find the distance between A(1, 2) and B(7, 10), and calculate the distance.',
        kp: [
          ['use differences and Pythagoras', ['pythagoras', 'difference', 'x2 - x1', 'right-angled', 'right angled']],
          ['square and add the differences', ['square', '6^2', '36', '64', 'add']],
          ['answer 10', ['10']]
        ],
        min: 2,
        model: 'Find the horizontal difference 7 - 1 = 6 and vertical difference 10 - 2 = 8. By Pythagoras, AB^2 = 6^2 + 8^2 = 36 + 64 = 100, so AB = 10.',
        w: 'Subtract the coordinates, square, add and take the square root.',
        h: 'The differences are 6 and 8.'
      }
    },
    {
      id: 'midpoint', sec: 'coordinate', sp: 'CG2', diff: 'foundation',
      title: 'Midpoint of a line segment',
      summary: 'Find the midpoint of two points by averaging their x-coordinates and their y-coordinates.',
      teach: 'The midpoint M of A(x1, y1) and B(x2, y2) is exactly halfway along the line segment. Its coordinates are the averages of the endpoint coordinates: M = ((x1 + x2)/2, (y1 + y2)/2). Add the x-values and halve, then add the y-values and halve. The midpoint is the same whichever endpoint you call first.',
      examples: [
        'Find the midpoint of (2, 4) and (8, 10). Step 1 add x-values: 2 + 8 = 10; halve: 5. Step 2 add y-values: 4 + 10 = 14; halve: 7. Step 3 midpoint = (5, 7).',
        'Find the midpoint of (-3, 5) and (7, -1). Step 1 x-coordinate = (-3 + 7)/2 = 2. Step 2 y-coordinate = (5 + -1)/2 = 2. Step 3 midpoint = (2, 2).'
      ],
      terms: [
        ['midpoint', 'The point exactly halfway along a line segment.'],
        ['average', 'The sum of values divided by the number of values.'],
        ['endpoint', 'One of the two points at the ends of a line segment.'],
        ['x-coordinate', 'The first number in a coordinate pair, giving horizontal position.']
      ],
      facts: [
        ['What is the midpoint of (0, 0) and (6, 8)?', '(3,4);3,4', 'Average the coordinates: (6/2, 8/2) = (3, 4).', 'Halve each coordinate.'],
        ['What is the x-coordinate of the midpoint of (2, 4) and (8, 10)?', '5', '(2 + 8)/2 = 5.', 'Add the x-values and divide by 2.'],
        ['What is the midpoint of (-2, 6) and (4, 2)?', '(1,4);1,4', 'x = (-2 + 4)/2 = 1 and y = (6 + 2)/2 = 4.', 'Average each coordinate separately.'],
        ['The midpoint of AB is (5, 2) and A is (1, 4). What is B?', '(9,0);9,0', 'If M is the midpoint, B = 2M - A = (10 - 1, 4 - 4) = (9, 0).', 'Double the midpoint and subtract A.']
      ],
      calcs: [
        ['Find the x-coordinate of the midpoint of (-4, 3) and (10, -5).', 3, 'x = (-4 + 10)/2 = 6/2 = 3.', 0.001, '3', 'Add the x-values and halve.'],
        ['Find the y-coordinate of the midpoint of (2, 7) and (8, -9).', -1, 'y = (7 + -9)/2 = -2/2 = -1.', 0.001, '-1', 'Add the y-values, keeping the signs, then halve.']
      ],
      choice: ['What is the midpoint of (1, 3) and (7, 9)?', ['(4, 6)', '(3, 3)', '(8, 12)', '(4, 3)'], 0, 'Average the coordinates: ((1+7)/2, (3+9)/2) = (4, 6).'],
      written: {
        p: 'Find the midpoint of (2, 5) and (10, -1). Show your method.',
        kp: [
          ['average the x-coordinates', ['x-coordinate', 'add x', 'x values', '(2 + 10)/2', '6']],
          ['average the y-coordinates', ['y-coordinate', 'add y', 'y values', '(5 + -1)/2', '2']],
          ['midpoint (6, 2)', ['(6, 2)', '(6,2)']]
        ],
        min: 2,
        model: 'x-coordinate = (2 + 10)/2 = 6 and y-coordinate = (5 + -1)/2 = 2, so the midpoint is (6, 2).',
        w: 'The midpoint is the average of the endpoints in each coordinate.',
        h: 'Add the x-values and divide by 2, then do the same for y.'
      }
    },
    {
      id: 'gradient', sec: 'coordinate', sp: 'CG5', diff: 'foundation',
      title: 'Gradient of a line',
      summary: 'Calculate the gradient of a straight line from two points using rise over run.',
      teach: 'The gradient of a straight line measures its steepness. For two points (x1, y1) and (x2, y2), gradient m = (y2 - y1)/(x2 - x1): the change in y divided by the change in x. A line rising left to right has positive gradient, a falling line has negative gradient, a horizontal line has gradient 0, and a vertical line has undefined gradient.',
      examples: [
        'Find the gradient through (2, 3) and (6, 11). Step 1 change in y = 11 - 3 = 8. Step 2 change in x = 6 - 2 = 4. Step 3 gradient = 8/4 = 2.',
        'Find the gradient through (0, 5) and (3, 2). Step 1 change in y = 2 - 5 = -3. Step 2 change in x = 3 - 0 = 3. Step 3 gradient = -3/3 = -1.'
      ],
      terms: [
        ['gradient', 'The steepness of a line: change in y divided by change in x.'],
        ['rise', 'The vertical change between two points.'],
        ['run', 'The horizontal change between two points.'],
        ['horizontal line', 'A straight line with gradient 0.']
      ],
      facts: [
        ['What is the gradient of the line through (0, 0) and (4, 8)?', '2', '(8 - 0)/(4 - 0) = 8/4 = 2.', 'Divide change in y by change in x.'],
        ['What is the gradient of a horizontal line?', '0;zero', 'There is no change in y, so gradient = 0.', 'Rise is zero.'],
        ['What is the gradient of the line through (2, 1) and (5, 7)?', '2', '(7 - 1)/(5 - 2) = 6/3 = 2.', 'Change in y is 6, change in x is 3.'],
        ['What is the gradient of a vertical line?', 'undefined;no gradient;infinite', 'The change in x is zero, so division by zero gives an undefined gradient.', 'Run is zero.']
      ],
      calcs: [
        ['Find the gradient of the line through (-2, 1) and (4, 13).', 2, 'm = (13 - 1)/(4 - (-2)) = 12/6 = 2.', 0.001, '2', 'The change in x is 4 - (-2) = 6.'],
        ['Find the gradient of the line through (3, 9) and (7, 1).', -2, 'm = (1 - 9)/(7 - 3) = -8/4 = -2.', 0.001, '-2', 'The line falls, so expect a negative gradient.']
      ],
      choice: ['What is the gradient of the line through (-1, 4) and (3, -4)?', ['-2', '2', '-1/2', '0'], 0, 'm = (-4 - 4)/(3 - (-1)) = -8/4 = -2.'],
      written: {
        p: 'Explain how to calculate the gradient of a line from two points, then find the gradient through (1, 5) and (5, -3).',
        kp: [
          ['change in y divided by change in x', ['change in y', 'change in x', 'rise', 'run', 'y2 - y1']],
          ['substitute the coordinates', ['(5 - 1)', '(-3 - 5)', '-8', '4']],
          ['gradient -2', ['-2']]
        ],
        min: 2,
        model: 'Gradient = change in y / change in x = (-3 - 5)/(5 - 1) = -8/4 = -2.',
        w: 'Use rise over run and keep the signs.',
        h: 'The change in y is -8 and the change in x is 4.'
      }
    },
    {
      id: 'equation-of-a-line', sec: 'coordinate', sp: 'CG5', diff: 'foundation',
      title: 'Equation of a straight line',
      summary: 'Find and use y = mx + c and the point-gradient form of a straight line.',
      teach: 'A straight line has equation y = mx + c, where m is the gradient and c is the y-intercept. If you know the gradient m and a point (x1, y1), use y - y1 = m(x - x1), then rearrange to y = mx + c. The y-intercept is where x = 0. The x-intercept is where y = 0. Parallel lines have the same gradient.',
      examples: [
        'Write the equation of the line with gradient 3 and y-intercept -2. Step 1 substitute m = 3 and c = -2 into y = mx + c. Step 2 y = 3x - 2.',
        'Find the equation through (2, 1) and (4, 7). Step 1 gradient m = (7 - 1)/(4 - 2) = 3. Step 2 use (2, 1): 1 = 3(2) + c, so c = -5. Step 3 y = 3x - 5.'
      ],
      terms: [
        ['gradient-intercept form', 'The equation of a line written as y = mx + c.'],
        ['y-intercept', 'The value of y where a line crosses the y-axis (x = 0).'],
        ['point-gradient form', 'The equation y - y1 = m(x - x1) for a line through (x1, y1) with gradient m.'],
        ['x-intercept', 'The value of x where a line crosses the x-axis (y = 0).']
      ],
      facts: [
        ['What is the y-intercept of y = 4x - 7?', '-7', 'The constant term c is -7.', 'Compare with y = mx + c.'],
        ['What is the gradient of y = 5 - 2x?', '-2', 'The coefficient of x is -2, so m = -2.', 'Rewrite as y = -2x + 5.'],
        ['Write the equation of the line with gradient 2 and y-intercept 3.', 'y = 2x + 3;y=2x+3;2x+3', 'Substitute m = 2 and c = 3 into y = mx + c.', 'Use y = mx + c.'],
        ['What is the x-intercept of y = 2x - 6?', '3', 'Set y = 0: 2x - 6 = 0, so x = 3.', 'Put y = 0 and solve for x.']
      ],
      calcs: [
        ['A line passes through (1, 2) and (3, 8). Find its y-intercept.', -1, 'Gradient m = (8 - 2)/(3 - 1) = 3. Using (1, 2): 2 = 3(1) + c, so c = -1.', 0.001, '-1', 'Find the gradient first.'],
        ['A line has gradient -3 and passes through (2, 5). Find its y-intercept.', 11, 'Use y = mx + c: 5 = -3(2) + c, so 5 = -6 + c and c = 11.', 0.001, '11', 'Substitute x = 2 and y = 5, then solve for c.']
      ],
      choice: ['Which is the equation of the line with gradient -2 and y-intercept 4?', ['y = -2x + 4', 'y = 4x - 2', 'y = 2x - 4', 'y = -4x + 2'], 0, 'In y = mx + c, m = -2 and c = 4, giving y = -2x + 4.'],
      written: {
        p: 'Find the equation of the line through (1, 3) and (4, 9). Show each step.',
        kp: [
          ['calculate gradient 2', ['gradient', 'm = 2', 'm=2', '(9 - 3)/(4 - 1)']],
          ['substitute a point to find c = 1', ['c = 1', 'c=1', 'y-intercept', '3 = 2(1) + c']],
          ['equation y = 2x + 1', ['y = 2x + 1', 'y=2x+1']]
        ],
        min: 2,
        model: 'Gradient = (9 - 3)/(4 - 1) = 2. Use (1, 3): 3 = 2(1) + c, so c = 1. The equation is y = 2x + 1.',
        w: 'Find the gradient, then use a point to find the y-intercept.',
        h: 'The gradient is 2 and the line passes through (1, 3).'
      }
    },
    {
      id: 'parallel-perpendicular-lines', sec: 'coordinate', sp: 'CG5', diff: 'core',
      title: 'Parallel and perpendicular lines',
      summary: 'Use equal gradients for parallel lines and negative reciprocal gradients for perpendicular lines.',
      teach: 'Parallel lines have the same gradient: if y = 3x + 1 is parallel to another line, that line also has gradient 3. Perpendicular lines meet at 90 degrees and their gradients multiply to -1: m1 × m2 = -1. So the perpendicular gradient is the negative reciprocal, -1/m. For m = 2 the perpendicular gradient is -1/2; for m = -3/4 it is 4/3.',
      examples: [
        'Find the line through (3, 4) parallel to y = 2x + 1. Step 1 parallel means gradient 2. Step 2 4 = 2(3) + c, so c = -2. Step 3 y = 2x - 2.',
        'Find the line through (4, 0) perpendicular to y = 2x + 1. Step 1 perpendicular gradient = -1/2. Step 2 0 = (-1/2)(4) + c, so c = 2. Step 3 y = -0.5x + 2.'
      ],
      terms: [
        ['parallel lines', 'Lines in the same plane that never meet; they have equal gradients.'],
        ['perpendicular lines', 'Lines that meet at 90 degrees; their gradients multiply to -1.'],
        ['negative reciprocal', 'The gradient -1/m, perpendicular to a line with gradient m.'],
        ['normal line', 'A line perpendicular to a curve or another line at a point.']
      ],
      facts: [
        ['Are y = 3x + 1 and y = 3x - 4 parallel or perpendicular?', 'parallel', 'Both lines have gradient 3, so they are parallel.', 'Compare the gradients.'],
        ['What is the gradient of a line perpendicular to a line with gradient 2?', '-1/2;-0.5', 'The negative reciprocal of 2 is -1/2.', 'Use -1/m.'],
        ['What is the product of the gradients of two perpendicular lines?', '-1', 'Perpendicular gradients multiply to -1.', 'm1 × m2 = -1.'],
        ['What is the gradient of a line parallel to y = -4x + 7?', '-4', 'Parallel lines have the same gradient, -4.', 'Look at the coefficient of x.']
      ],
      calcs: [
        ['Find the gradient of a line perpendicular to y = 4x - 1.', -0.25, 'The given gradient is 4, so the perpendicular gradient is -1/4 = -0.25.', 0.001, '-0.25', 'Take the negative reciprocal of 4.'],
        ['A line is perpendicular to y = 2x + 3 and passes through (4, 1). Find its y-intercept.', 3, 'Perpendicular gradient = -1/2. Substitute: 1 = (-1/2)(4) + c = -2 + c, so c = 3.', 0.001, '3', 'Use gradient -0.5 and the point (4, 1).']
      ],
      choice: ['Which line is perpendicular to y = 3x + 2?', ['y = -1/3 x + 5', 'y = 3x + 5', 'y = 1/3 x + 1', 'y = -3x + 2'], 0, 'The negative reciprocal of 3 is -1/3, so y = -1/3 x + 5 is perpendicular.'],
      written: {
        p: 'Find the equation of the line through (6, 1) perpendicular to y = 2x + 5. Explain each step.',
        kp: [
          ['perpendicular gradient -1/2', ['perpendicular', 'negative reciprocal', '-1/2', '-0.5']],
          ['substitute point (6, 1)', ['1 = -1/2(6) + c', '1 = -3 + c', 'c = 4']],
          ['equation y = -1/2 x + 4', ['y = -1/2 x + 4', 'y = -0.5x + 4', 'y=-0.5x+4', 'y=-1/2x+4']]
        ],
        min: 2,
        model: 'The perpendicular gradient is the negative reciprocal of 2, which is -1/2. Substituting (6, 1): 1 = -1/2(6) + c, so 1 = -3 + c and c = 4. The equation is y = -1/2 x + 4.',
        w: 'Perpendicular gradients multiply to -1, then use the point to find c.',
        h: 'The new gradient is -0.5. Substitute x = 6 and y = 1.'
      }
    },
    {
      id: 'circle-equation', sec: 'coordinate', sp: 'CG3', diff: 'foundation',
      title: 'Equation of a circle',
      summary: 'Write and read the equation (x - a)^2 + (y - b)^2 = r^2 for a circle with centre (a, b) and radius r.',
      teach: 'A circle with centre (a, b) and radius r has equation (x - a)^2 + (y - b)^2 = r^2. This comes from Pythagoras: the distance from (a, b) to any point (x, y) on the circle is r. The right-hand side is r^2, not r. A circle centred at the origin has equation x^2 + y^2 = r^2. Read the centre from the brackets with opposite signs: (x - 3)^2 gives centre x-coordinate 3, while (y + 2)^2 = (y - (-2))^2 gives centre y-coordinate -2.',
      examples: [
        'Write the equation of the circle with centre (3, -2) and radius 5. Step 1 substitute a = 3, b = -2 into (x - a)^2 + (y - b)^2. Step 2 (x - 3)^2 + (y + 2)^2 = r^2. Step 3 r^2 = 5^2 = 25, so (x - 3)^2 + (y + 2)^2 = 25.',
        'Find the centre and radius of x^2 + y^2 = 16. Step 1 write as (x - 0)^2 + (y - 0)^2 = 16. Step 2 centre (0, 0). Step 3 r^2 = 16, so r = 4.'
      ],
      terms: [
        ['circle equation', 'A circle with centre (a, b) and radius r has equation (x - a)^2 + (y - b)^2 = r^2.'],
        ['centre', 'The fixed point at the middle of a circle.'],
        ['radius', 'The distance from the centre of a circle to any point on its circumference.'],
        ['origin', 'The point (0, 0) where the coordinate axes meet.']
      ],
      facts: [
        ['What is the centre of the circle (x - 4)^2 + (y + 1)^2 = 9?', '(4,-1);4,-1', 'Compare with (x - a)^2 + (y - b)^2: a = 4 and b = -1.', 'Change the sign in each bracket.'],
        ['What is the radius of the circle (x - 4)^2 + (y + 1)^2 = 9?', '3', 'r^2 = 9, so r = 3.', 'Take the positive square root of 9.'],
        ['What is the equation of the circle with centre (0, 0) and radius 5?', 'x^2 + y^2 = 25;x^2+y^2=25', 'Centre (0,0) gives x^2 + y^2 = r^2 = 25.', 'Use x^2 + y^2 = r^2.'],
        ['What is the radius of the circle (x - 1)^2 + (y - 2)^2 = 36?', '6', 'r^2 = 36, so r = 6.', 'Square root of 36.']
      ],
      calcs: [
        ['A circle has centre (2, 3) and passes through (6, 6). Find r^2, the square of its radius.', 25, 'Radius squared = (6 - 2)^2 + (6 - 3)^2 = 4^2 + 3^2 = 16 + 9 = 25.', 0.001, '25', 'Use the distance formula from centre to point, without taking the square root.'],
        ['Find the radius of the circle (x + 2)^2 + (y - 5)^2 = 49.', 7, 'r^2 = 49, so r = sqrt(49) = 7.', 0.001, '7', 'The number on the right is r squared.']
      ],
      choice: ['Which is the equation of the circle with centre (-1, 4) and radius 3?', ['(x + 1)^2 + (y - 4)^2 = 9', '(x - 1)^2 + (y + 4)^2 = 9', '(x + 1)^2 + (y - 4)^2 = 3', '(x - 1)^2 + (y - 4)^2 = 9'], 0, 'Subtract the centre coordinates: (x - (-1))^2 + (y - 4)^2 = 3^2, so (x + 1)^2 + (y - 4)^2 = 9.'],
      written: {
        p: 'Write the equation of the circle with centre (2, -3) and radius 4. Explain how the signs and the right-hand side are found.',
        kp: [
          ['brackets use x - a and y - b', ['(x - 2)^2', '(y + 3)^2', 'x - 2', 'y + 3']],
          ['right-hand side is r^2 = 16', ['r^2', '16', '4^2']],
          ['full equation', ['(x - 2)^2 + (y + 3)^2 = 16', '(x-2)^2+(y+3)^2=16']]
        ],
        min: 2,
        model: 'Use (x - a)^2 + (y - b)^2 = r^2 with a = 2 and b = -3: (x - 2)^2 + (y + 3)^2 = 4^2, so (x - 2)^2 + (y + 3)^2 = 16.',
        w: 'Subtract the centre coordinates inside the brackets and square the radius on the right.',
        h: 'y - (-3) becomes y + 3, and 4 squared is 16.'
      }
    },
    {
      id: 'circle-completing-square', sec: 'coordinate', sp: 'CG3', diff: 'core',
      title: 'Circle equations by completing the square',
      summary: 'Rewrite a general circle equation in completed-square form to find its centre and radius.',
      teach: 'A circle may be given in expanded form, such as x^2 + y^2 - 6x + 8y + 11 = 0. Complete the square separately for x and y: group x terms as (x - 3)^2 - 9 and y terms as (y + 4)^2 - 16. Then move the constant to the right to reach (x - a)^2 + (y - b)^2 = r^2. Read off the centre (a, b) and radius r. If the right-hand side is negative there is no real circle.',
      examples: [
        'Find the centre and radius of x^2 + y^2 - 6x + 8y + 11 = 0. Step 1 (x - 3)^2 - 9 + (y + 4)^2 - 16 + 11 = 0. Step 2 (x - 3)^2 + (y + 4)^2 = 14. Step 3 centre (3, -4), radius sqrt(14).',
        'Find the centre and radius of x^2 + y^2 + 4x - 2y - 4 = 0. Step 1 (x + 2)^2 - 4 + (y - 1)^2 - 1 - 4 = 0. Step 2 (x + 2)^2 + (y - 1)^2 = 9. Step 3 centre (-2, 1), radius 3.'
      ],
      terms: [
        ['completing the square', 'Rewriting a quadratic such as x^2 + bx as (x + b/2)^2 - (b/2)^2.'],
        ['general form', 'An expanded circle equation such as x^2 + y^2 + 2gx + 2fy + c = 0.'],
        ['radius squared', 'The number on the right of (x - a)^2 + (y - b)^2 = r^2.'],
        ['centre', 'The point (a, b) at the middle of a circle.']
      ],
      facts: [
        ['What is the centre of x^2 + y^2 - 10x + 4y = 0?', '(5,-2);5,-2', 'Complete the square: (x - 5)^2 - 25 + (y + 2)^2 - 4 = 0, so centre (5, -2).', 'Halve -10 and 4, then change sign.'],
        ['What is the radius squared of x^2 + y^2 + 6x - 8y = 0?', '25', '(x + 3)^2 + (y - 4)^2 = 9 + 16 = 25.', 'Move 9 + 16 to the right.'],
        ['What is the radius of x^2 + y^2 - 4x = 0?', '2', '(x - 2)^2 + y^2 = 4, so r = 2.', 'Complete the square in x.'],
        ['What is the centre of x^2 + y^2 + 2x - 6y + 1 = 0?', '(-1,3);-1,3', '(x + 1)^2 - 1 + (y - 3)^2 - 9 + 1 = 0, so centre (-1, 3).', 'Halve 2 and -6, then change sign.']
      ],
      calcs: [
        ['Find the radius of x^2 + y^2 - 8x + 2y + 8 = 0.', 3, '(x - 4)^2 - 16 + (y + 1)^2 - 1 + 8 = 0 gives (x - 4)^2 + (y + 1)^2 = 9, so r = 3.', 0.001, '3', 'Complete the square, then take the square root of the right-hand side.'],
        ['Find r^2 for the circle x^2 + y^2 + 12x - 6y = 0.', 45, '(x + 6)^2 - 36 + (y - 3)^2 - 9 = 0 gives (x + 6)^2 + (y - 3)^2 = 45, so r^2 = 45.', 0.001, '45', 'Move 36 + 9 to the right.']
      ],
      choice: ['What is the centre of x^2 + y^2 - 4x + 6y - 12 = 0?', ['(2, -3)', '(-2, 3)', '(4, -6)', '(-4, 6)'], 0, 'Completing the square gives (x - 2)^2 + (y + 3)^2 = 25, so the centre is (2, -3).'],
      written: {
        p: 'Complete the square to find the centre and radius of x^2 + y^2 - 6x + 2y - 6 = 0.',
        kp: [
          ['complete square in x', ['(x - 3)^2', 'x^2 - 6x', '-9', '9']],
          ['complete square in y', ['(y + 1)^2', 'y^2 + 2y', '-1', '1']],
          ['centre (3, -1) and radius 4', ['(3, -1)', '(3,-1)', 'radius 4', 'r = 4', 'r=4', '= 16']]
        ],
        min: 2,
        model: '(x - 3)^2 - 9 + (y + 1)^2 - 1 - 6 = 0, so (x - 3)^2 + (y + 1)^2 = 16. The centre is (3, -1) and the radius is 4.',
        w: 'Complete the square in both variables and move constants to the right.',
        h: 'The squared radius is 16.'
      }
    },
    {
      id: 'circle-diameter-tangent', sec: 'coordinate', sp: 'CG5', diff: 'stretch',
      title: 'Circles, diameters and tangents',
      summary: 'Use a diameter to find a circle equation and use perpendicular gradients for a tangent.',
      teach: 'If AB is a diameter of a circle, the centre is the midpoint of AB and the radius is half the length AB. At any point on a circle, the tangent is perpendicular to the radius drawn to that point. So find the gradient of the radius, then take its negative reciprocal to get the tangent gradient. Use the point on the circle with the point-gradient form to finish the tangent equation.',
      examples: [
        'A(1, 1) and B(5, 7) are ends of a diameter. Step 1 centre = midpoint = ((1+5)/2, (1+7)/2) = (3, 4). Step 2 diameter squared = (5-1)^2 + (7-1)^2 = 16 + 36 = 52. Step 3 radius squared = 52/4 = 13. Step 4 equation (x - 3)^2 + (y - 4)^2 = 13.',
        'Find the tangent at (2, 3) to the circle with centre (5, 7). Step 1 radius gradient = (7 - 3)/(5 - 2) = 4/3. Step 2 tangent gradient = -3/4. Step 3 y - 3 = -3/4(x - 2), so 3x + 4y = 18.'
      ],
      terms: [
        ['diameter', 'A chord through the centre of a circle; its length is twice the radius.'],
        ['tangent', 'A straight line that touches a curve at exactly one point.'],
        ['perpendicular', 'Meeting at 90 degrees.'],
        ['radius', 'The distance from the centre to a point on the circle.']
      ],
      facts: [
        ['What is the centre of the circle with diameter endpoints (2, 1) and (8, 5)?', '(5,3);5,3', 'The centre is the midpoint: ((2+8)/2, (1+5)/2) = (5, 3).', 'Average the endpoints.'],
        ['A diameter has length 10. What is the radius?', '5', 'Radius = diameter / 2 = 10 / 2 = 5.', 'Halve the diameter.'],
        ['What is the angle between a tangent and the radius at the point of contact?', '90;90 degrees;right angle', 'A tangent is perpendicular to the radius at the point of contact.', 'Tangents meet radii at a right angle.'],
        ['A(0, 0) and B(6, 8) are endpoints of a diameter. What is the radius?', '5', 'Diameter = sqrt(6^2 + 8^2) = 10, so radius = 5.', 'First find the diameter, then halve it.']
      ],
      calcs: [
        ['A(1, 2) and B(7, 10) are endpoints of a diameter. Find the radius of the circle.', 5, 'Diameter = sqrt((7-1)^2 + (10-2)^2) = sqrt(36 + 64) = 10, so radius = 5.', 0.001, '5', 'Find the diameter using the distance formula, then halve.'],
        ['For the circle centred at (0, 0), find the gradient of the tangent at the point (3, 4).', -0.75, 'Radius gradient = 4/3. Tangent gradient = negative reciprocal = -3/4 = -0.75.', 0.001, '-0.75', 'The radius to (3,4) has gradient 4/3; take its negative reciprocal.']
      ],
      choice: ['A circle has centre C and a tangent touches it at P. Which statement is always true?', ['CP is perpendicular to the tangent', 'CP is parallel to the tangent', 'CP is equal to the tangent length', 'The tangent passes through C'], 0, 'The radius to the point of contact is perpendicular to the tangent.'],
      written: {
        p: 'A and B are the endpoints (1, 1) and (7, 9) of a diameter of a circle. Find the centre, radius and the gradient of the tangent at A.',
        kp: [
          ['centre is midpoint (4, 5)', ['(4, 5)', '(4,5)', 'midpoint', '4']],
          ['diameter 10 and radius 5', ['diameter', '10', 'radius 5', 'r = 5']],
          ['tangent gradient at A is -3/4', ['-3/4', '-0.75', 'negative reciprocal', 'perpendicular']]
        ],
        min: 2,
        model: 'The centre is the midpoint (4, 5). AB = sqrt(6^2 + 8^2) = 10, so the radius is 5. The radius from (4, 5) to A(1, 1) has gradient 4/3, so the tangent at A has gradient -3/4.',
        w: 'Use midpoint and distance for the circle, then the negative reciprocal for the tangent.',
        h: 'The radius CA has gradient 4/3.'
      }
    },
    {
      id: 'linear-inequalities-context', sec: 'coordinate', sp: 'CG6', diff: 'foundation',
      title: 'Linear inequalities from real situations',
      summary: 'Translate words and budgets into linear inequalities, including non-negativity constraints.',
      teach: 'A linear inequality compares two linear expressions, using <, <=, > or >=. In a real situation, identify the variables, then turn each limit into an inequality. "At most" means <=, "at least" means >=, and quantities such as time or number of items usually cannot be negative, giving x >= 0 and y >= 0. Keep the units consistent before writing the inequality.',
      examples: [
        'A student buys x notebooks and y pens, with at most 12 items in total. Step 1 total is x + y. Step 2 "at most 12" means <= 12. Step 3 x + y <= 12, with x >= 0 and y >= 0.',
        'A shop makes a profit of £3 on x small cakes and £2 on y large cakes and wants profit at least £30. Step 1 profit = 3x + 2y. Step 2 "at least 30" means >= 30. Step 3 3x + 2y >= 30.'
      ],
      terms: [
        ['inequality', 'A statement that one expression is less than, greater than, or equal to another.'],
        ['constraint', 'A condition expressed as an equation or inequality that limits the possible values.'],
        ['boundary line', 'The line x = a or y = b that separates allowed from not allowed points.'],
        ['non-negativity', 'The constraints x >= 0 and y >= 0 for a real quantity.']
      ],
      facts: [
        ['Which inequality means "at most 15"?', 'x <= 15;<= 15;less than or equal to 15', '"At most" includes 15 and means less than or equal to.', 'At most allows the value itself.'],
        ['Which inequality means "at least 8"?', 'x >= 8;>= 8;greater than or equal to 8', '"At least" includes 8 and means greater than or equal to.', 'At least allows the value itself.'],
        ['A number of hours h cannot be negative. Write the inequality.', 'h >= 0;h>=0', 'Non-negativity gives h >= 0.', 'Hours are zero or more.'],
        ['Does (0, 0) satisfy x + y <= 5?', 'yes', '0 + 0 = 0 <= 5, so (0, 0) satisfies it.', 'Substitute both values.']
      ],
      calcs: [
        ['If x <= 4 and y <= 3, what is the largest possible value of x + y?', 7, 'Largest x is 4 and largest y is 3, so largest x + y = 4 + 3 = 7.', 0.001, '7', 'Take the largest allowed value of each variable.'],
        ['A budget gives 5x + 2y <= 30. When x = 4, what is the largest possible value of y?', 5, '5(4) + 2y <= 30 gives 20 + 2y <= 30, so 2y <= 10 and y <= 5.', 0.001, '5', 'Substitute x = 4 and solve the inequality.']
      ],
      choice: ['A coach has y adults and x children. There must be at least 3 times as many children as adults. Which inequality models this?', ['x >= 3y', 'y >= 3x', 'x + y >= 3', 'x <= 3y'], 0, 'Children x must be at least 3 times adults y, so x >= 3y.'],
      written: {
        p: 'A student buys x pens at £2 each and y books at £5 each. The budget is £40. Write the inequality and the non-negativity constraints.',
        kp: [
          ['cost inequality 2x + 5y <= 40', ['2x + 5y <= 40', '2x+5y<=40', '2x + 5y', '40']],
          ['x >= 0', ['x >= 0', 'x>=0']],
          ['y >= 0', ['y >= 0', 'y>=0']]
        ],
        min: 2,
        model: 'The total cost is 2x + 5y, so 2x + 5y <= 40. The numbers of pens and books cannot be negative, so x >= 0 and y >= 0.',
        w: 'Multiply each quantity by its price, add and compare with the budget.',
        h: 'Cost = 2x + 5y; use <= for a budget.'
      }
    },
    {
      id: 'feasible-region', sec: 'coordinate', sp: 'CG7', diff: 'core',
      title: 'Feasible regions and vertices',
      summary: 'Draw linear inequalities on axes, identify the feasible region and find its corner vertices.',
      teach: 'To graph linear inequalities, draw the boundary line of each inequality. Use a solid line for <= or >= and a dashed line for < or >. Test a point not on the line: if it satisfies the inequality, shade that side. The feasible region is the set of points satisfying every inequality. It is a polygon; its corners, called vertices, are where boundary lines cross and are usually found by solving simultaneous equations.',
      examples: [
        'For x >= 0, y >= 0 and x + y <= 6: Step 1 draw the axes and the line x + y = 6 solid. Step 2 test (0, 0): 0 <= 6 is true, so shade the side containing the origin. Step 3 the feasible triangle has vertices (0, 0), (6, 0) and (0, 6).',
        'For x >= 1, y >= 2 and x + y <= 8: Step 1 boundaries x = 1, y = 2 and x + y = 8 are solid. Step 2 feasible region is the triangle between them. Step 3 vertices: (1, 2), (1, 7) and (6, 2).'
      ],
      terms: [
        ['feasible region', 'The set of points that satisfy all the inequalities in a problem.'],
        ['vertex', 'A corner point where two boundary lines of the feasible region meet.'],
        ['boundary line', 'The line drawn for the equality part of an inequality.'],
        ['test point', 'A point used to check which side of a boundary line satisfies an inequality.']
      ],
      facts: [
        ['Which point satisfies x + y <= 6?', '(1, 4);1,4', '1 + 4 = 5 <= 6, so (1, 4) satisfies the inequality.', 'Substitute and check the sum.'],
        ['Is the boundary x + y <= 6 drawn as a solid or dashed line?', 'solid;solid line', 'The inequality includes equality, so the boundary is solid.', '<= includes the line itself.'],
        ['How many vertices does a triangle have?', '3;three', 'A triangle has 3 corner vertices.', 'Count the corners.'],
        ['Does (0, 0) satisfy x + y >= 4?', 'no', '0 + 0 = 0 is not >= 4, so no.', 'Substitute (0, 0).']
      ],
      calcs: [
        ['In the feasible region x >= 0, y >= 1, x + y <= 7, what is the largest possible value of x?', 6, 'With y at least 1, x <= 7 - y <= 6. The maximum x is 6, at (6, 1).', 0.001, '6', 'Use y = 1 on the boundary x + y = 7.'],
        ['The feasible region satisfies y <= x and x + y <= 8 with x, y >= 0. Find the x-coordinate of the vertex where y = x meets x + y = 8.', 4, 'Substitute y = x: x + x = 8, so 2x = 8 and x = 4.', 0.001, '4', 'Replace y by x in x + y = 8.']
      ],
      choice: ['Which point satisfies x >= 1, y >= 0 and x + y <= 5?', ['(1, 4)', '(0, 4)', '(2, 4)', '(4, 2)'], 0, 'For (1, 4), x >= 1 and y >= 0, and x + y = 5 <= 5. The other points fail at least one inequality.'],
      written: {
        p: 'Describe how to find the feasible region for x + y <= 6, x >= 0 and y >= 0, and list its vertices.',
        kp: [
          ['draw solid boundary lines and shade the correct side', ['boundary', 'solid line', 'shade', 'test point', 'origin']],
          ['include axes constraints x >= 0 and y >= 0', ['x >= 0', 'y >= 0', 'first quadrant', 'axes']],
          ['vertices (0, 0), (6, 0), (0, 6)', ['(0, 0)', '(6, 0)', '(0, 6)', '(6,0)', '(0,6)']]
        ],
        min: 2,
        model: 'Draw x + y = 6 as a solid line and test (0, 0), which satisfies the inequality, so shade the side containing it. Keep x >= 0 and y >= 0. The feasible region is the triangle with vertices (0, 0), (6, 0) and (0, 6).',
        w: 'Use solid boundaries, test the origin and keep only the first quadrant.',
        h: 'The intercepts of x + y = 6 are (6, 0) and (0, 6).'
      }
    },
    {
      id: 'objective-function', sec: 'coordinate', sp: 'CG8', diff: 'core',
      title: 'Objective functions in linear programming',
      summary: 'Write the objective function for a 2D linear programming problem and evaluate it at vertices.',
      teach: 'In linear programming, the objective function is the quantity to maximise or minimise, such as profit P = ax + by. It is linear in the variables. For a feasible polygon, the maximum and minimum of a linear objective occur at vertices (or along a whole edge when two vertices tie). To solve, find the feasible region, list all its vertices, substitute each vertex into P = ax + by, and pick the largest or smallest value as required.',
      examples: [
        'Maximise P = 3x + 2y over the feasible region with vertices (0, 0), (5, 0) and (0, 4). Step 1 evaluate: (0,0) gives 0, (5,0) gives 15, (0,4) gives 8. Step 2 the maximum is 15 at (5, 0).',
        'Minimise C = 4x + 7y at vertices (0, 0), (6, 0), (2, 5) and (0, 4). Step 1 values are 0, 24, 43 and 28. Step 2 the minimum is 0 at (0, 0).'
      ],
      terms: [
        ['objective function', 'The linear expression to be maximised or minimised, such as P = ax + by.'],
        ['maximise', 'Find the largest possible value of the objective function.'],
        ['minimise', 'Find the smallest possible value of the objective function.'],
        ['linear programming', 'Optimising a linear objective function subject to linear inequalities.']
      ],
      facts: [
        ['What is the objective function if profit is £4 per x and £6 per y?', 'P = 4x + 6y;P=4x+6y;4x+6y', 'Profit is 4x + 6y, so P = 4x + 6y.', 'Multiply each quantity by its profit and add.'],
        ['In P = 4x + 7y, what is the coefficient of y?', '7', 'The coefficient of y is 7.', 'Look at the number multiplying y.'],
        ['Where does a linear objective function reach its maximum on a bounded feasible polygon?', 'at a vertex;vertices;corner point;corner', 'A linear objective is maximised at a vertex of the feasible region (or along an edge with equal values).', 'Check the corners.'],
        ['If P = 2x + 3y and (x, y) = (4, 5), what is P?', '23', 'P = 2(4) + 3(5) = 8 + 15 = 23.', 'Substitute x = 4 and y = 5.']
      ],
      calcs: [
        ['Calculate P = 5x + 3y when x = 4 and y = 2.', 26, 'P = 5(4) + 3(2) = 20 + 6 = 26.', 0.001, '26', 'Multiply first, then add.'],
        ['Calculate P = 7x + 2y when x = 3 and y = 6.', 33, 'P = 7(3) + 2(6) = 21 + 12 = 33.', 0.001, '33', 'Substitute and evaluate each term.']
      ],
      choice: ['Which objective function gives profit £5 for each x and £2 for each y?', ['P = 5x + 2y', 'P = 2x + 5y', 'P = 7xy', 'P = 5x - 2y'], 0, 'Profit is £5 times x plus £2 times y, so P = 5x + 2y.'],
      written: {
        p: 'A linear programming problem has feasible region with vertices (0, 0), (6, 0), (4, 4) and (0, 3). Maximise P = 5x + 4y. Explain why checking the vertices is enough.',
        kp: [
          ['linear objective reaches max at a vertex', ['linear', 'vertex', 'vertices', 'corner', 'edge']],
          ['evaluate all vertices', ['(6, 0)', '(4, 4)', '(0, 3)', '30', '36', '12']],
          ['maximum P = 36 at (4, 4)', ['36', '(4, 4)', '(4,4)']]
        ],
        min: 2,
        model: 'Because P is linear, its maximum on the feasible polygon is at a vertex. Values are: (0,0) gives 0, (6,0) gives 30, (4,4) gives 20 + 16 = 36, and (0,3) gives 12. The maximum is P = 36 at (4, 4).',
        w: 'Evaluate P at every vertex and choose the largest value.',
        h: 'Check (4, 4): 5 × 4 + 4 × 4 = 36.'
      }
    },
    {
      id: 'linear-programming-solve', sec: 'coordinate', sp: 'CG7', diff: 'stretch',
      title: 'Solving 2D linear programming problems',
      summary: 'Formulate constraints, find the feasible vertices and optimise the objective function in a context.',
      teach: 'To solve a linear programming problem: (1) define the variables, (2) write each restriction as an inequality, including x >= 0 and y >= 0, (3) draw the boundary lines and identify the feasible region, (4) find every vertex by reading intercepts or solving simultaneous equations, (5) evaluate the objective function at each vertex and state the answer in context. Always check that the final point satisfies every constraint.',
      examples: [
        'A workshop makes x chairs and y tables with x + y <= 10, x <= 6, y <= 8, x, y >= 0, and profit P = 30x + 20y. Step 1 vertices: (0,0), (6,0), (6,4), (2,8), (0,8). Step 2 P values: 0, 180, 260, 220, 160. Step 3 maximum profit £260 at x = 6, y = 4.',
        'For x >= 0, y >= 0, x + y <= 9 and y <= 2x, the boundary y = 2x meets x + y = 9 at 3x = 9, so x = 3 and y = 6. The vertices are (0, 0), (9, 0) and (3, 6).'
      ],
      terms: [
        ['constraints', 'The inequalities that restrict the possible values of the variables.'],
        ['feasible region', 'All points satisfying every constraint in a linear programming problem.'],
        ['vertex', 'A corner of the feasible region where two constraints meet.'],
        ['objective function', 'The linear expression to maximise or minimise.']
      ],
      facts: [
        ['Why are x >= 0 and y >= 0 usually included when x and y are quantities of items?', 'quantities cannot be negative;non-negative;can not be negative;cannot have negative items', 'You cannot make or buy a negative number of items, so x and y are at least 0.', 'Counts of items cannot be below zero.'],
        ['If constraints are x + y <= 10, x <= 6 and y <= 8, which vertex is where x = 6 meets x + y = 10?', '(6, 4);6,4', 'When x = 6, 6 + y = 10 gives y = 4, so (6, 4).', 'Substitute x = 6 into x + y = 10.'],
        ['In a linear programming problem, what should you do after finding all vertices?', 'evaluate the objective function at each vertex;substitute each vertex;check each vertex', 'Substitute each vertex into the objective function and compare the values.', 'The objective decides which corner is best.'],
        ['For a constraint x + y <= 10, does the point (7, 5) satisfy it?', 'no', '7 + 5 = 12, which is greater than 10, so no.', 'Add the coordinates.']
      ],
      calcs: [
        ['A feasible region has constraints x >= 0, y >= 0, x + y <= 10 and y <= 4. Find the maximum value of P = 5x + 2y.', 50, 'Vertices are (0,0), (10,0), (6,4) and (0,4). Values: 0, 50, 38, 8. Maximum = 50 at (10, 0).', 0.001, '50', 'List vertices on y = 4 and on x + y = 10.'],
        ['A feasible region has constraints x >= 0, y >= 0, x + y <= 12, x <= 8 and y <= 7. Find the maximum value of P = 4x + 3y.', 44, 'Vertices are (0,0), (8,0), (8,4), (5,7), (0,7). Values: 0, 32, 44, 41, 21. Maximum = 44 at (8, 4).', 0.001, '44', 'Find the corner where x = 8 meets x + y = 12.']
      ],
      choice: ['Maximise P = 2x + y subject to x >= 0, y >= 0 and x + y <= 6. What is the maximum value?', ['12', '6', '0', '18'], 0, 'Vertices are (0, 0), (6, 0) and (0, 6). P values are 0, 12 and 6, so the maximum is 12.'],
      written: {
        p: 'A cafe makes x sandwiches and y wraps. It can make at most 8 items in total, at most 5 sandwiches and at most 4 wraps. Profit is P = 4x + 3y. Write the constraints, find the vertices and find the maximum profit.',
        kp: [
          ['constraints x + y <= 8, x <= 5, y <= 4, x >= 0, y >= 0', ['x + y <= 8', 'x <= 5', 'y <= 4', 'x >= 0', 'y >= 0']],
          ['vertices (0,0), (5,0), (5,3), (4,4), (0,4)', ['(5, 3)', '(5,3)', '(4, 4)', '(4,4)', 'vertices']],
          ['maximum P = 29 at (5, 3)', ['29', '(5, 3)', '(5,3)', 'profit 29', '£29']]
        ],
        min: 2,
        model: 'Constraints: x + y <= 8, x <= 5, y <= 4, x >= 0, y >= 0. Vertices: (0,0), (5,0), (5,3), (4,4), (0,4). P values: 0, 20, 29, 28, 12. The maximum profit is £29 at (5, 3).',
        w: 'Write all constraints, check each corner and choose the largest P.',
        h: 'The corner (5, 3) uses all 8 items and gives P = 20 + 9 = 29.'
      }
    },
    {
      id: 'graphs-linear-quadratic', sec: 'coordinate', sp: 'CG4', diff: 'foundation',
      title: 'Sketching linear and polynomial graphs',
      summary: 'Sketch straight lines, quadratics and simple cubics using intercepts, roots, shape and turning points.',
      teach: 'To sketch a graph, show its main features. A straight line y = mx + c needs its gradient and intercepts. A quadratic y = ax^2 + bx + c is a parabola: it opens upwards if a > 0 and downwards if a < 0. Find roots by setting y = 0, the y-intercept by setting x = 0, and the turning point by symmetry or completing the square. A cubic with positive x^3 coefficient rises to the right and can have two turning points.',
      examples: [
        'Sketch y = 2x - 5. Step 1 gradient 2, so the line rises. Step 2 at x = 0, y = -5: y-intercept (0, -5). Step 3 set y = 0: 2x - 5 = 0 gives x = 2.5: x-intercept (2.5, 0). Step 4 draw a straight line through these points.',
        'Sketch y = x^2 - 4x + 3. Step 1 a = 1 > 0 so the parabola opens upwards. Step 2 y = (x - 1)(x - 3), so roots at x = 1 and x = 3. Step 3 y-intercept (0, 3). Step 4 vertex at x = 2, y = 4 - 8 + 3 = -1, so (2, -1).'
      ],
      terms: [
        ['parabola', 'The U-shaped graph of a quadratic function y = ax^2 + bx + c.'],
        ['root', 'A value of x where the graph crosses the x-axis (y = 0).'],
        ['turning point', 'A point where a graph changes direction, such as the vertex of a parabola.'],
        ['y-intercept', 'The point where a graph crosses the y-axis.']
      ],
      facts: [
        ['Where does y = 3x - 2 cross the y-axis?', '(0, -2);(0,-2);-2', 'Set x = 0: y = -2, so the intercept is (0, -2).', 'Put x = 0.'],
        ['What are the roots of y = x^2 - 9?', '3 and -3;-3 and 3;x = 3 and x = -3;3,-3', 'Set y = 0: x^2 = 9, so x = 3 or x = -3.', 'Factorise as (x - 3)(x + 3).'],
        ['What is the turning point of y = (x - 2)^2 + 1?', '(2, 1);(2,1)', 'The square is zero at x = 2, giving y = 1; the parabola opens upwards, so (2, 1) is the minimum.', 'Set the squared bracket to zero.'],
        ['Does y = -x^2 open upwards or downwards?', 'downwards;down', 'The coefficient of x^2 is negative, so the parabola opens downwards.', 'The sign of the x^2 coefficient tells you.'],
      ],
      calcs: [
        ['Find the value of y = x^2 - 6x + 5 when x = 2.', -3, 'y = 2^2 - 6(2) + 5 = 4 - 12 + 5 = -3.', 0.001, '-3', 'Substitute x = 2 and work out squares first.'],
        ['Find the value of y = 2x^2 - 3x + 1 when x = 4.', 21, 'y = 2(4)^2 - 3(4) + 1 = 32 - 12 + 1 = 21.', 0.001, '21', 'Substitute x = 4 carefully.']
      ],
      choice: ['What is the turning point of y = (x - 3)^2 - 4?', ['(3, -4)', '(-3, -4)', '(3, 4)', '(-3, 4)'], 0, 'The squared term is zero at x = 3, giving y = -4; the parabola opens upwards, so the turning point is (3, -4).'],
      written: {
        p: 'Sketch y = x^2 - 4x + 3. State the roots, y-intercept, turning point and shape.',
        kp: [
          ['factorise to find roots x = 1 and x = 3', ['(x - 1)(x - 3)', 'x = 1', 'x = 3', 'roots 1 and 3']],
          ['y-intercept (0, 3)', ['(0, 3)', '(0,3)', 'y-intercept 3']],
          ['turning point (2, -1) and opens upwards', ['(2, -1)', '(2,-1)', 'minimum', 'upwards', 'opens up']]
        ],
        min: 2,
        model: 'y = (x - 1)(x - 3), so the roots are x = 1 and x = 3. The y-intercept is (0, 3). By completing the square, y = (x - 2)^2 - 1, so the turning point is the minimum (2, -1). The parabola opens upwards.',
        w: 'Factorise for roots and use symmetry or completing the square for the vertex.',
        h: 'The vertex lies halfway between the roots, at x = 2.'
      }
    },
    {
      id: 'graphs-trig-exponential', sec: 'coordinate', sp: 'CG4', diff: 'core',
      title: 'Sketching trigonometric and exponential graphs',
      summary: 'Recognise the shapes of sin, cos, tan and a^x graphs, including amplitude, period and asymptotes.',
      teach: 'The graphs of y = sin x and y = cos x repeat every 360 degrees and stay between -1 and 1. Multiplying by A gives amplitude A, so y = 3 sin x stays between -3 and 3. The graph of y = tan x repeats every 180 degrees and has vertical asymptotes where cos x = 0, at 90, 270, and so on. An exponential graph y = a^x with a > 1 always has y > 0, passes through (0, 1), starts close to the x-axis for negative x and rises faster as x increases.',
      examples: [
        'Sketch y = 3 cos x for 0 <= x <= 360 degrees. Step 1 cos x starts at 1 when x = 0, so y starts at 3. Step 2 it reaches 0 at 90 degrees, -3 at 180 degrees, 0 at 270 degrees and 3 at 360 degrees. Step 3 draw a smooth wave with maximum 3 and minimum -3.',
        'Sketch y = 2^x. Step 1 at x = 0, y = 1, so it passes through (0, 1). Step 2 at x = 3, y = 8; at x = -1, y = 1/2. Step 3 y is always positive and the graph climbs steeply to the right, with the negative x-axis as an asymptote.'
      ],
      terms: [
        ['amplitude', 'Half the distance between the maximum and minimum values of a sine or cosine graph.'],
        ['period', 'The horizontal length of one complete repeating cycle of a graph.'],
        ['asymptote', 'A line that a graph approaches but does not cross or reach.'],
        ['exponential graph', 'The graph of y = a^x for a > 0, which has y > 0 and passes through (0, 1).']
      ],
      facts: [
        ['What is the period of y = sin x in degrees?', '360;360 degrees', 'sin x repeats every 360 degrees.', 'One full wave.'],
        ['What is the range of y = cos x?', '-1 to 1;between -1 and 1;[-1,1]', 'cos x takes every value from -1 to 1 inclusive.', 'Maximum 1, minimum -1.'],
        ['Does y = 2^x ever equal 0?', 'no;never', '2^x is always positive, so it never equals 0.', 'Powers of 2 stay positive.'],
        ['At what y-value does y = 4^x cross the y-axis?', '1', 'When x = 0, y = 4^0 = 1.', 'Any positive number to the power 0 is 1.']
      ],
      calcs: [
        ['Find the value of y = 3 × 2^x when x = 4.', 48, 'y = 3 × 2^4 = 3 × 16 = 48.', 0.001, '48', 'Work out 2^4 first.'],
        ['Find the value of y = 2 sin x when x = 30 degrees.', 1, 'sin 30 degrees = 0.5, so y = 2 × 0.5 = 1.', 0.001, '1', 'Use sin 30 = 0.5.']
      ],
      choice: ['At which value of x does y = tan x have a vertical asymptote?', ['90 degrees', '0 degrees', '45 degrees', '180 degrees'], 0, 'tan x = sin x / cos x, and cos 90 degrees = 0, so tan x is undefined at 90 degrees.'],
      written: {
        p: 'Compare the graphs of y = sin x and y = 2^x. Mention periodicity, range and behaviour as x increases.',
        kp: [
          ['sin x is periodic and repeats every 360 degrees', ['period', 'repeats', '360', 'wave', 'oscillates']],
          ['sin x has range -1 to 1', ['-1 to 1', 'between -1 and 1', 'amplitude 1', 'range']],
          ['2^x is always positive, passes through (0, 1) and grows quickly', ['always positive', 'y > 0', '(0, 1)', '(0,1)', 'grows', 'increases']]
        ],
        min: 2,
        model: 'y = sin x is a periodic wave that repeats every 360 degrees and stays between -1 and 1. y = 2^x is always positive, passes through (0, 1), and increases rapidly as x grows.',
        w: 'Describe the shape, range and long-term behaviour of each graph.',
        h: 'sin x oscillates; 2^x only grows.'
      }
    }
  ];
});
