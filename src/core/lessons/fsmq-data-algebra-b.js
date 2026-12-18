/* OCR FSMQ 6993 course data: Algebra part B (AL6-AL11, simultaneous equations, inequalities, recurrence and sequences). */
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
      id: 'simultaneous-linear-elimination', sec: 'algebra', sp: 'AL6', diff: 'foundation',
      title: 'Simultaneous linear equations by elimination',
      summary: 'Solve two linear equations by adding or subtracting them to remove one unknown.',
      teach: 'A pair of simultaneous equations is solved by finding values that satisfy both equations at once. In the elimination method, make the coefficients of one letter the same (or opposites), then add or subtract the equations to remove that letter. Solve the resulting equation, substitute back into one original equation to find the other letter, and check both values in both equations.',
      examples: [
        'Solve 2x + y = 11 and 3x - y = 9. Step 1 add the equations because +y and -y cancel: 5x = 20, so x = 4. Step 2 substitute into 2x + y = 11: 8 + y = 11, so y = 3. Step 3 check 3(4) - 3 = 9.',
        'Solve 4x + 3y = 18 and 2x - 3y = 6. Step 1 add: 6x = 24, so x = 4. Step 2 use 2x - 3y = 6: 8 - 3y = 6, so 3y = 2 and y = 2/3. Step 3 check 4(4) + 3(2/3) = 18.'
      ],
      terms: [
        ['simultaneous equations', 'Two or more equations that must be satisfied by the same values of the variables.'],
        ['elimination', 'A method that adds or subtracts equations to remove one variable.'],
        ['solution', 'The pair of values that makes both equations true at the same time.'],
        ['coefficient', 'The number multiplying a letter in a term, such as 3 in 3x.']
      ],
      facts: [
        ['Adding 4x + y = 13 and 2x - y = 5 gives 6x = 18. What is x?', '3', 'Divide both sides by 6: x = 3.', 'Divide 18 by 6.'],
        ['To eliminate x from 2x + 3y = 12 and 2x - y = 4, should you add or subtract the equations?', 'subtract;subtract the equations;subtract second from first', 'The x coefficients are both 2, so subtract to get 4y = 8.', 'Same sign means subtract.'],
        ['If x = 3 and x + y = 10, what is y?', '7', 'Substitute x = 3: 3 + y = 10, so y = 7.', 'Subtract 3 from 10.'],
        ['A solution of two simultaneous equations must satisfy how many of the equations?', 'both;both equations;two;2', 'It must make both equations true at the same time.', 'Think about the word simultaneous.']
      ],
      calcs: [
        ['Solve 5x + 2y = 26 and 5x - y = 17. Give the value of x.', 4, 'Subtract: 3y = 9, so y = 3. Then 5x - 3 = 17, so 5x = 20 and x = 4.', 0.001, '4', 'Subtracting removes x and leaves 3y.'],
        ['Solve 2x + 3y = 21 and 2x + y = 11. Give the value of y.', 5, 'Subtract: 2y = 10, so y = 5. Then 2x + 5 = 11, so x = 3.', 0.001, '5', 'Subtracting removes x and leaves 2y.']
      ],
      choice: ['What is the best first step to solve 3x + 4y = 22 and 5x - 4y = 10 by elimination?', ['Add the equations to eliminate y', 'Subtract the equations to eliminate x', 'Multiply the first equation by 5', 'Set x = 0'], 0, 'The y coefficients +4 and -4 are opposites, so adding removes y and gives 8x = 32.'],
      written: {
        p: 'Explain how to solve 2x + 3y = 13 and 4x - 3y = 17 by elimination.',
        kp: [
          ['add the equations to eliminate y', ['add', 'eliminate y', 'add the equations']],
          ['6x = 30 so x = 5', ['6x = 30', 'x = 5', 'x=5']],
          ['substitute to get y = 1', ['y = 1', 'y=1', 'substitute', '3y = 3']],
          ['check in both equations', ['check', 'both equations', '4(5) - 3(1) = 17']]
        ],
        min: 3,
        model: 'Add the equations because +3y and -3y cancel, giving 6x = 30 so x = 5. Substitute into 2x + 3y = 13: 10 + 3y = 13, so y = 1. Check both equations: 2(5) + 3(1) = 13 and 4(5) - 3(1) = 17.',
        w: 'Add to eliminate y, solve for x, substitute back for y, then check both equations.',
        h: 'Look at the +3y and -3y terms first.'
      }
    },
    {
      id: 'simultaneous-linear-substitution', sec: 'algebra', sp: 'AL6', diff: 'foundation',
      title: 'Simultaneous linear equations by substitution',
      summary: 'Rearrange one equation to make a letter the subject and substitute it into the other.',
      teach: 'The substitution method is useful when one equation already gives a letter, or is easy to rearrange, such as y = 3x - 2 or x = 2y + 1. Substitute the whole expression for that letter into the other equation. This gives one equation in one unknown. Solve it, then substitute back into the rearranged equation to find the second unknown.',
      examples: [
        'Solve y = 2x + 1 and 3x + y = 11. Step 1 substitute 2x + 1 for y: 3x + 2x + 1 = 11. Step 2 solve 5x = 10, so x = 2. Step 3 use y = 2x + 1: y = 5. Check 3(2) + 5 = 11.',
        'Solve x = 2y - 1 and 3x + 2y = 13. Step 1 substitute 2y - 1 for x: 3(2y - 1) + 2y = 13. Step 2 expand: 6y - 3 + 2y = 13, so 8y = 16 and y = 2. Step 3 x = 2(2) - 1 = 3.'
      ],
      terms: [
        ['substitution', 'Replacing a letter by an equivalent expression in another equation.'],
        ['subject', 'The single letter on its own side of a rearranged formula.'],
        ['rearrange', 'Change the form of an equation to make a chosen letter the subject.'],
        ['back-substitution', 'Putting a found value back into an earlier equation to find the other variable.']
      ],
      facts: [
        ['If y = 3x - 2, what does 2x + y become after substituting for y?', '5x - 2;5x-2', '2x + (3x - 2) = 5x - 2.', 'Collect the x terms and keep the -2.'],
        ['Make x the subject of 2x + y = 7.', 'x = (7 - y)/2;x=(7-y)/2;(7-y)/2', 'Subtract y, then divide both sides by 2.', 'First subtract y from both sides.'],
        ['If x = 4y and x + y = 15, what is y?', '3', '4y + y = 15, so 5y = 15 and y = 3.', 'Substitute 4y for x.'],
        ['If y = 2x + 1, which expression replaces y in 5x - y = 14?', '2x + 1;2x+1', 'Substitution replaces y with the whole expression 2x + 1.', 'Use the right-hand side of y = 2x + 1, including brackets.']
      ],
      calcs: [
        ['Solve y = 3x - 4 and 2x + y = 11. Give the value of x.', 3, 'Substitute: 2x + 3x - 4 = 11, so 5x = 15 and x = 3. Then y = 5.', 0.001, '3', 'Replace y by 3x - 4 in the second equation.'],
        ['Solve x = y + 4 and 2x + 3y = 33. Give the value of x.', 9, 'Substitute: 2(y + 4) + 3y = 33, so 5y + 8 = 33, y = 5. Then x = 5 + 4 = 9.', 0.001, '9', 'Replace x by y + 4 and expand the bracket.']
      ],
      choice: ['Which is the best first step to solve y = 2x - 5 and 3x + 2y = 18 by substitution?', ['Substitute 2x - 5 for y in 3x + 2y = 18', 'Add the two equations directly', 'Set x = 0 in the first equation', 'Divide 3x + 2y = 18 by 2'], 0, 'The first equation already gives y in terms of x, so replace y by 2x - 5 in the second equation.'],
      written: {
        p: 'Use substitution to solve x = 2y + 1 and 3x - 4y = 11. Show each step.',
        kp: [
          ['substitute 2y + 1 for x', ['substitute', '2y + 1', '2y+1']],
          ['expand to 6y + 3 - 4y = 11', ['6y + 3', '6y+3', '2y + 3 = 11', '2y+3=11']],
          ['solve y = 4', ['y = 4', 'y=4']],
          ['find x = 9', ['x = 9', 'x=9']]
        ],
        min: 3,
        model: 'Substitute 2y + 1 for x in 3x - 4y = 11: 3(2y + 1) - 4y = 11. Expand to get 6y + 3 - 4y = 11, so 2y + 3 = 11 and y = 4. Then x = 2(4) + 1 = 9.',
        w: 'Substitute the full expression for x, expand carefully, solve for y, then find x.',
        h: 'Put brackets around 2y + 1 when you substitute it.'
      }
    },
    {
      id: 'simultaneous-linear-quadratic', sec: 'algebra', sp: 'AL6', diff: 'core',
      title: 'Simultaneous equations: one linear and one quadratic',
      summary: 'Substitute a linear equation into a quadratic equation and solve for both pairs of solutions.',
      teach: 'When one equation is linear and the other is quadratic (including a circle), rearrange the linear equation to make one letter the subject, then substitute that expression into the quadratic equation. Solve the resulting quadratic. Each root gives a corresponding value of the other letter, so a line and a curve can meet in up to two points. Always pair each x-value with its own y-value and check.',
      examples: [
        'Solve y = x + 1 and x^2 + y^2 = 25. Step 1 substitute: x^2 + (x + 1)^2 = 25. Step 2 expand: 2x^2 + 2x + 1 = 25, so x^2 + x - 12 = 0. Step 3 factor: (x + 4)(x - 3) = 0, so x = -4 or 3. Step 4 y = -3 or 4. Solutions: (-4, -3) and (3, 4).',
        'Solve y = 2x and x^2 + y^2 = 20. Step 1 substitute: x^2 + (2x)^2 = 20. Step 2 5x^2 = 20, so x^2 = 4 and x = 2 or -2. Step 3 y = 4 or -4. Solutions: (2, 4) and (-2, -4).'
      ],
      terms: [
        ['linear equation', 'An equation in which every variable has power 1, whose graph is a straight line.'],
        ['quadratic equation', 'An equation containing a variable squared, such as x^2 + x - 12 = 0.'],
        ['substitution', 'Replacing one letter by an equivalent expression from the other equation.'],
        ['intersection', 'A point where two graphs meet; its coordinates satisfy both equations.']
      ],
      facts: [
        ['At most how many pairs of solutions can a straight line and a quadratic curve have?', '2;two', 'Substitution gives a quadratic equation, which has at most two real roots.', 'Think about solving a quadratic equation.'],
        ['If y = x + 2 and x^2 + y^2 = 10, which quadratic in x results after expanding and simplifying?', 'x^2 + 2x - 3 = 0;x^2+2x-3=0', 'x^2 + (x + 2)^2 = 10 gives 2x^2 + 4x + 4 = 10, so x^2 + 2x - 3 = 0 after dividing by 2.', 'Expand (x + 2)^2 and collect terms.'],
        ['If y = 3x and x^2 + y^2 = 40, what equation in x results?', 'x^2 = 4;x^2=4;10x^2 = 40;10x^2=40', 'x^2 + 9x^2 = 40, so 10x^2 = 40 and x^2 = 4.', 'Square 3x to get 9x^2.'],
        ['A solution pair of simultaneous equations must satisfy what?', 'both equations;both', 'The pair must make both the linear and the quadratic equation true.', 'Simultaneous means at the same time.']
      ],
      calcs: [
        ['Solve y = x + 2 and x^2 + y^2 = 10. Give the larger x-value.', 1, 'Substitute: x^2 + (x + 2)^2 = 10, so 2x^2 + 4x - 6 = 0 and x^2 + 2x - 3 = 0. Factor (x + 3)(x - 1) = 0, so x = -3 or 1. The larger value is 1.', 0.001, '1', 'Form and factor x^2 + 2x - 3 = 0.'],
        ['Solve y = x - 3 and x^2 + y^2 = 17. Give the positive x-value.', 4, 'Substitute: x^2 + (x - 3)^2 = 17, so 2x^2 - 6x - 8 = 0 and x^2 - 3x - 4 = 0. Factor (x - 4)(x + 1) = 0, so x = 4 or -1. The positive value is 4.', 0.001, '4', 'Expand (x - 3)^2, simplify and factor.']
      ],
      choice: ['Substituting y = 2x into x^2 + y^2 = 20 gives 5x^2 = 20. What are the x-values of the solutions?', ['x = 2 and x = -2', 'x = 4 and x = -4', 'x = 2 only', 'There are no real solutions'], 0, '5x^2 = 20 gives x^2 = 4, so x = 2 or x = -2. The matching y-values are 4 and -4.', 'Divide 20 by 5 first.'],
      written: {
        p: 'Solve y = x + 1 and x^2 + y^2 = 25. Give both coordinate pairs and show your working.',
        kp: [
          ['substitute x + 1 for y', ['substitute', 'x + 1', 'x+1', '(x + 1)^2']],
          ['form x^2 + x - 12 = 0', ['x^2 + x - 12 = 0', 'x^2+x-12=0', '2x^2 + 2x - 24 = 0']],
          ['solve x = 3 or x = -4', ['x = 3', 'x = -4', '3 and -4', '3 and -4']],
          ['give pairs (3, 4) and (-4, -3)', ['(3, 4)', '(3,4)', '(-4, -3)', '(-4,-3)']]
        ],
        min: 3,
        model: 'Substitute y = x + 1 into x^2 + y^2 = 25: x^2 + (x + 1)^2 = 25. This expands to 2x^2 + 2x - 24 = 0, so x^2 + x - 12 = 0. Factor (x - 3)(x + 4) = 0 to get x = 3 or x = -4. Then y = 4 or y = -3. The pairs are (3, 4) and (-4, -3).',
        w: 'Substitute, expand, solve the quadratic, then find the matching y for each x.',
        h: 'Start by replacing y with x + 1 in the circle equation.'
      }
    },
    {
      id: 'equations-from-context', sec: 'algebra', sp: 'AL6', diff: 'core',
      title: 'Setting up equations from context',
      summary: 'Translate a word problem into an equation, solve it and reject answers that do not fit the context.',
      teach: 'To solve a word problem, first choose a letter for the unknown and state clearly what it represents. Translate each condition into an equation. For a product or an area you often get a quadratic, so rearrange it to equal zero and solve by factorising or the formula. Finally check each answer against the real situation: lengths, counts and probabilities may need to be positive or whole numbers, so reject any invalid solution.',
      examples: [
        'A rectangle has width w and length w + 3. Its area is 54. Step 1 write w(w + 3) = 54. Step 2 expand and rearrange: w^2 + 3w - 54 = 0. Step 3 factor: (w + 9)(w - 6) = 0, so w = 6 or -9. Step 4 reject -9 because a width cannot be negative, so width = 6 and length = 9.',
        'Two numbers have sum 11 and product 24. Step 1 let the numbers be x and 11 - x. Step 2 x(11 - x) = 24, so x^2 - 11x + 24 = 0. Step 3 (x - 3)(x - 8) = 0, so the numbers are 3 and 8.'
      ],
      terms: [
        ['unknown', 'A quantity represented by a letter whose value the problem asks you to find.'],
        ['constraint', 'A condition from the problem that the unknown values must satisfy.'],
        ['model', 'An equation or expression that represents a real situation mathematically.'],
        ['valid solution', 'A solution that satisfies the equation and also makes sense in the problem context.']
      ],
      facts: [
        ['A rectangle has width w and length w + 4. Write an expression for its area.', 'w(w + 4);w(w+4);w^2 + 4w;w^2+4w', 'Area = width * length = w(w + 4).', 'Multiply width by length.'],
        ['Two consecutive integers are n and n + 1. Their product is 56. Write an equation.', 'n(n + 1) = 56;n(n+1)=56;n^2 + n - 56 = 0;n^2+n-56=0', 'The product is n(n + 1), so n(n + 1) = 56.', 'Multiply the two expressions and set equal to 56.'],
        ['A negative value for a length should be handled how?', 'rejected;discarded;ignored;not valid', 'A length must be positive, so a negative root is rejected.', 'Can a real length be negative?'],
        ['If a number is x, write an expression for three more than twice the number.', '2x + 3;2x+3', 'Twice the number is 2x, then add 3.', 'Start with 2x.']
      ],
      calcs: [
        ['A rectangle has width w and length w + 3. Its area is 54. Calculate its width.', 6, 'w(w + 3) = 54 gives w^2 + 3w - 54 = 0, so (w + 9)(w - 6) = 0. Reject w = -9, leaving width = 6.', 0.001, '6', 'Form w^2 + 3w - 54 = 0 and factor.'],
        ['Two consecutive positive integers have product 72. Calculate the smaller integer.', 8, 'n(n + 1) = 72 gives n^2 + n - 72 = 0, so (n + 9)(n - 8) = 0. Reject -9, so the smaller integer is 8.', 0.001, '8', 'Solve n^2 + n - 72 = 0.']
      ],
      choice: ['The sum of a number x and its square is 30. Which equation represents this?', ['x + x^2 = 30', 'x + x = 30', 'x^2 = 30', '2x + 1 = 30'], 0, 'The number is x and its square is x^2, so x + x^2 = 30.'],
      written: {
        p: 'A rectangle is 2 m longer than it is wide and has area 48 m^2. Set up an equation, solve it and state both dimensions.',
        kp: [
          ['let width be w and length w + 2', ['let width', 'width w', 'w and w + 2', 'w(w + 2)']],
          ['equation w(w + 2) = 48', ['w(w + 2) = 48', 'w(w+2)=48', 'w^2 + 2w - 48 = 0']],
          ['solve w = 6 (reject -8)', ['w = 6', 'w=6', 'reject -8', '6 m']],
          ['state dimensions 6 m by 8 m', ['6 m by 8 m', '6 by 8', '6 and 8', '8 m']]
        ],
        min: 3,
        model: 'Let the width be w metres, so the length is w + 2 metres. Then w(w + 2) = 48, giving w^2 + 2w - 48 = 0. Factor: (w + 8)(w - 6) = 0, so w = 6 or -8. Reject -8 because a width is positive. The width is 6 m and the length is 8 m.',
        w: 'Form the area equation, solve the quadratic and reject the negative width.',
        h: 'Write the length as w + 2 and multiply by w.'
      }
    },
    {
      id: 'linear-inequalities', sec: 'algebra', sp: 'AL7', diff: 'foundation',
      title: 'Solving linear inequalities',
      summary: 'Solve linear inequalities, keeping the sign correct and showing the solution on a number line.',
      teach: 'A linear inequality is solved like a linear equation: do the same operation to both sides. The one extra rule is that multiplying or dividing both sides by a negative number reverses the inequality sign. Write the solution as an inequality, such as x < 5, and show it on a number line with an open circle for < or > and a closed circle for <= or >=.',
      examples: [
        'Solve 3x - 5 < 10. Step 1 add 5 to both sides: 3x < 15. Step 2 divide by 3 (positive, so the sign stays): x < 5. Step 3 show an open circle at 5 with an arrow to the left.',
        'Solve -2x + 1 >= 9. Step 1 subtract 1: -2x >= 8. Step 2 divide by -2 and reverse the sign: x <= -4. Step 3 show a closed circle at -4 with an arrow to the left.'
      ],
      terms: [
        ['inequality', 'A statement that one quantity is less than, greater than, or equal to another.'],
        ['solution set', 'The set of all values of the variable that make an inequality true.'],
        ['number line', 'A line on which values are marked in order to show a solution set.'],
        ['endpoint', 'The boundary value of an inequality, shown with an open or closed circle.']
      ],
      facts: [
        ['Solve x + 4 > 9.', 'x > 5;x>5', 'Subtract 4 from both sides to get x > 5.', 'Subtract 4 from 9.'],
        ['What happens to an inequality sign when both sides are multiplied by -2?', 'reverses;flips;changes direction;turns round', 'Multiplying or dividing by a negative number reverses the inequality sign.', 'Think of -2x >= 8.'],
        ['Solve -3x <= 12.', 'x >= -4;x>=-4', 'Divide by -3 and reverse the sign: x >= -4.', 'Divide by -3 and flip the sign.'],
        ['Is x = 5 a solution of 2x - 1 < 9?', 'no;not a solution;false', '2(5) - 1 = 9, and 9 < 9 is false, so x = 5 is not a solution.', 'Substitute x = 5 and compare 9 < 9.']
      ],
      calcs: [
        ['Solve 4x - 7 <= 17. What is the greatest integer value of x?', 6, 'Add 7: 4x <= 24, so x <= 6. The greatest integer is 6.', 0.001, '6', 'Solve the inequality first, then choose the largest integer allowed.'],
        ['Solve 5 - 2x > -3. What is the greatest integer value of x?', 3, 'Subtract 5: -2x > -8. Divide by -2 and reverse: x < 4. The greatest integer less than 4 is 3.', 0.001, '3', 'Divide by a negative and reverse the sign; x < 4.']
      ],
      choice: ['Which operation keeps the inequality sign the same?', ['Add 5 to both sides', 'Multiply both sides by -1', 'Divide both sides by -2', 'Multiply both sides by -3'], 0, 'Adding the same number to both sides keeps the order the same. Multiplying or dividing by a negative reverses the sign.'],
      written: {
        p: 'Solve -2x + 7 >= 1. Show the solution and describe how it is drawn on a number line.',
        kp: [
          ['subtract 7 to get -2x >= -6', ['-2x >= -6', '-2x>=-6', 'subtract 7']],
          ['divide by -2 and reverse the sign', ['reverse', 'flip', 'x <= 3', 'x<=3']],
          ['solution x <= 3', ['x <= 3', 'x<=3']],
          ['closed circle at 3 and arrow to the left', ['closed circle', 'solid circle', 'left', 'shade to the left']]
        ],
        min: 3,
        model: 'Subtract 7 from both sides: -2x >= -6. Divide by -2 and reverse the sign: x <= 3. Draw a closed circle at 3 and shade or arrow to the left.',
        w: 'Remember to reverse the sign when dividing by -2, and use a closed circle for <=.',
        h: 'Subtract 7 first, then divide by -2.'
      }
    },
    {
      id: 'quadratic-inequalities', sec: 'algebra', sp: 'AL8', diff: 'core',
      title: 'Solving quadratic inequalities',
      summary: 'Use the roots and the shape of a parabola to solve inequalities such as x^2 - 5x + 6 < 0.',
      teach: 'To solve a quadratic inequality, first rearrange it so one side is zero. Solve the matching quadratic equation to find the critical values. If the quadratic has a positive x^2 coefficient, its graph is a U-shaped parabola: the expression is negative between the roots and positive outside the roots. Use a solid endpoint for <= or >=, and an open endpoint for < or >. A quick sketch or sign table prevents mistakes.',
      examples: [
        'Solve x^2 - 5x + 6 < 0. Step 1 factor: (x - 2)(x - 3) < 0. Step 2 critical values are 2 and 3. Step 3 the parabola opens upwards and is below the x-axis between the roots, so 2 < x < 3.',
        'Solve x^2 >= 9. Step 1 rearrange x^2 - 9 >= 0. Step 2 factor: (x - 3)(x + 3) >= 0. Step 3 critical values -3 and 3; the parabola is above or on the axis outside the roots, so x <= -3 or x >= 3.'
      ],
      terms: [
        ['quadratic inequality', 'An inequality containing a term in x^2, such as x^2 - 4 < 0.'],
        ['critical values', 'The roots of the matching equation where the expression equals zero.'],
        ['parabola', 'The U-shaped graph of a quadratic function.'],
        ['interval', 'The set of values between or outside two boundary values.']
      ],
      facts: [
        ['What are the critical values for x^2 - 5x + 6 = 0?', '2 and 3;2, 3;2,3', 'Factor (x - 2)(x - 3) = 0, so x = 2 or 3.', 'Factor the quadratic.'],
        ['For x^2 - 4 < 0, what is the solution interval?', '-2 < x < 2;-2<x<2', 'Roots are -2 and 2; the parabola is below the axis between them.', 'Inside the roots.'],
        ['For x^2 - 9 > 0, are the solutions between the roots or outside them?', 'outside;outside the roots;x < -3 or x > 3', 'The parabola is above the axis outside -3 and 3.', 'The x^2 coefficient is positive.'],
        ['What is the repeated root of x^2 - 4x + 4 = 0?', '2;x = 2', 'x^2 - 4x + 4 = (x - 2)^2, so x = 2 is a repeated root.', 'Write it as (x - 2)^2.']
      ],
      calcs: [
        ['Solve x^2 - 5x + 4 <= 0. What is the largest integer solution?', 4, 'Factor (x - 1)(x - 4) <= 0. The parabola is below or on the axis between 1 and 4, so 1 <= x <= 4. The largest integer is 4.', 0.001, '4', 'Factor and include the endpoints because of <=.'],
        ['Solve x^2 - 3x - 10 < 0. How many integers satisfy the inequality?', 6, 'Factor (x - 5)(x + 2) < 0, so -2 < x < 5. The integers are -1, 0, 1, 2, 3, 4, which is 6 values.', 0.001, '6', 'List the integers strictly between -2 and 5.']
      ],
      choice: ['What is the solution of (x - 1)(x + 4) > 0?', ['x < -4 or x > 1', '-4 < x < 1', 'x < 1 or x > 4', '-1 < x < 4'], 0, 'The roots are -4 and 1 and the parabola opens upwards, so it is above zero outside the roots: x < -4 or x > 1.'],
      written: {
        p: 'Solve x^2 - 2x - 8 >= 0. Explain how the roots and the shape of the graph give the answer.',
        kp: [
          ['factor (x - 4)(x + 2)', ['(x - 4)(x + 2)', '(x+2)(x-4)', 'x = 4', 'x = -2']],
          ['critical values -2 and 4', ['-2 and 4', '-2, 4', 'x = -2', 'x = 4']],
          ['parabola opens upwards', ['opens upwards', 'positive x^2', 'U-shaped', 'outside']],
          ['solution x <= -2 or x >= 4', ['x <= -2', 'x>=4', 'x >= 4', 'less than or equal to -2']]
        ],
        min: 3,
        model: 'Factor x^2 - 2x - 8 = (x - 4)(x + 2), so the critical values are -2 and 4. The x^2 coefficient is positive, so the parabola opens upwards and is above or on the axis outside the roots. Therefore x <= -2 or x >= 4.',
        w: 'Factor, find the roots, then use the upward parabola to choose the outside regions.',
        h: 'Use a sketch of a U-shaped parabola crossing at -2 and 4.'
      }
    },
    {
      id: 'inequalities-two-variables', sec: 'algebra', sp: 'AL9', diff: 'core',
      title: 'Linear inequalities in two variables',
      summary: 'Draw boundary lines, test a point and shade the region that satisfies every inequality.',
      teach: 'A linear inequality in two variables, such as y <= 2x + 1, describes a half-plane. First draw the boundary line by replacing the inequality with an equals sign. Use a solid line for <= or >= and a dashed line for < or >. Then test a point not on the line, often (0, 0), to decide which side to shade. For several inequalities, the feasible region is the overlap of all their shaded half-planes.',
      examples: [
        'Show y >= 2x - 1. Step 1 draw the solid line y = 2x - 1 because of >=. Step 2 test (0, 0): 0 >= -1 is true. Step 3 shade the side containing the origin.',
        'Show x + y < 6. Step 1 draw the dashed line x + y = 6. Step 2 test (0, 0): 0 < 6 is true. Step 3 shade the side containing the origin, below and to the left of the line.'
      ],
      terms: [
        ['half-plane', 'The region on one side of a straight boundary line.'],
        ['boundary line', 'The line drawn by replacing the inequality sign with an equals sign.'],
        ['test point', 'A point used to check which side of a boundary line satisfies an inequality.'],
        ['feasible region', 'The region that satisfies all the inequalities in a problem at the same time.']
      ],
      facts: [
        ['For y >= 2x + 1, should the boundary line be solid or dashed?', 'solid', 'The >= sign includes equality, so the line is solid.', 'Does the inequality include the boundary?'],
        ['Which point is usually easiest to test for an inequality in x and y?', 'origin;(0,0);the origin', 'The origin (0, 0) makes substitution simple.', 'It has two zeros.'],
        ['For x > 3, which side of the line x = 3 is shaded?', 'right;to the right;x greater than 3', 'Values with x > 3 lie to the right of the vertical line x = 3.', 'Larger x values are to the right.'],
        ['A feasible region satisfies what?', 'all inequalities;every inequality;all of them', 'It is the overlap of all the half-planes.', 'Think of all the conditions together.']
      ],
      calcs: [
        ['A region is defined by x + y <= 6, x >= 0 and y >= 0. What is the maximum possible value of x?', 6, 'With y >= 0, the largest x occurs when y = 0, giving x <= 6. So the maximum x is 6.', 0.001, '6', 'Set y = 0 in x + y <= 6.'],
        ['A region is defined by x + y <= 10, x >= 2 and y >= 3. What is the minimum possible value of x + y?', 5, 'The smallest x is 2 and the smallest y is 3, so the minimum of x + y is 2 + 3 = 5, which satisfies x + y <= 10.', 0.001, '5', 'Use the smallest allowed x and y.']
      ],
      choice: ['Which point satisfies both y >= x and y <= 2?', ['(1, 2)', '(0, 1)', '(2, 1)', '(1, 3)'], 0, 'For (1, 2), y = 2 is at least x = 1 and y = 2 is at most 2. Each other point fails one inequality.'],
      written: {
        p: 'Describe how to illustrate the inequality y > 2x - 1 on a coordinate grid.',
        kp: [
          ['draw dashed boundary y = 2x - 1', ['dashed', 'broken line', 'y = 2x - 1', 'y=2x-1']],
          ['test a point such as (0, 0)', ['test', '(0, 0)', '(0,0)', 'origin']],
          ['0 > -1 is true so shade side with origin', ['0 > -1', 'true', 'containing the origin', 'side of the origin']],
          ['dashed because strict inequality', ['strict', 'not included', 'dashed', 'broken']]
        ],
        min: 3,
        model: 'Draw the boundary line y = 2x - 1 as a dashed line because the inequality is strict. Test (0, 0): 0 > 2(0) - 1 means 0 > -1, which is true. Shade the half-plane on the side that contains the origin, not including the boundary line.',
        w: 'Use a dashed line because equality is not allowed, then test (0, 0) to choose the side.',
        h: 'Replace > with = to draw the line, then test the origin.'
      }
    },
    {
      id: 'recurrence-notation', sec: 'algebra', sp: 'AL10', diff: 'foundation',
      title: 'Recurrence relations and sequences',
      summary: 'Use notation such as u_{n+1} = 2u_n + 1 to generate terms of a sequence.',
      teach: 'A recurrence relation defines each term from the previous term, using notation such as u_{n+1} = 2u_n + 1. It must come with an initial term, such as u_1 = 3. To generate terms, substitute the current term into the rule to get the next term. The letter u is just a name for the sequence; x_n or a_n may be used instead.',
      examples: [
        'Generate terms from u_{n+1} = 2u_n + 1 with u_1 = 3. Step 1 u_2 = 2(3) + 1 = 7. Step 2 u_3 = 2(7) + 1 = 15. Step 3 u_4 = 2(15) + 1 = 31. The sequence starts 3, 7, 15, 31.',
        'Generate terms from u_{n+1} = u_n + 5 with u_1 = 2. Step 1 u_2 = 2 + 5 = 7. Step 2 u_3 = 7 + 5 = 12. Step 3 u_4 = 12 + 5 = 17. This is an arithmetic sequence with common difference 5.'
      ],
      terms: [
        ['recurrence relation', 'A rule that defines each term of a sequence using one or more previous terms.'],
        ['initial term', 'The starting value of a sequence, often written u_1.'],
        ['sequence', 'An ordered list of numbers that follows a rule.'],
        ['term', 'One value in a sequence, identified by its position such as u_4.']
      ],
      facts: [
        ['If u_{n+1} = u_n + 4 and u_1 = 3, what is u_2?', '7', 'u_2 = u_1 + 4 = 3 + 4 = 7.', 'Add 4 to the first term.'],
        ['In u_{n+1} = 3u_n - 2, what happens to each term to get the next?', 'multiply by 3 then subtract 2;times 3 minus 2;3u_n - 2', 'The rule multiplies the previous term by 3 and then subtracts 2.', 'Read the rule from right to left in words.'],
        ['If u_1 = 5 and u_{n+1} = 2u_n, what is u_3?', '20', 'u_2 = 10 and u_3 = 20.', 'Double twice.'],
        ['What is the starting value u_1 called?', 'initial term;first term;seed', 'u_1 is the first or initial term of the sequence.', 'It is the first value.']
      ],
      calcs: [
        ['A sequence has u_1 = 4 and u_{n+1} = 3u_n - 5. Calculate u_3.', 16, 'u_2 = 3(4) - 5 = 7. Then u_3 = 3(7) - 5 = 16.', 0.001, '16', 'Find u_2 first, then apply the rule again.'],
        ['A sequence has u_1 = 2 and u_{n+1} = u_n^2 + 1. Calculate u_3.', 26, 'u_2 = 2^2 + 1 = 5. Then u_3 = 5^2 + 1 = 26.', 0.001, '26', 'Square the previous term, then add 1.']
      ],
      choice: ['Which recurrence with u_1 = 3 gives 3, 6, 12, 24, ...?', ['u_{n+1} = 2u_n', 'u_{n+1} = u_n + 3', 'u_{n+1} = 2u_n + 3', 'u_{n+1} = 3u_n'], 0, 'Each term is double the previous term, so u_{n+1} = 2u_n and 3, 6, 12, 24 follow.'],
      written: {
        p: 'Explain how to generate the first four terms of the sequence u_{n+1} = 2u_n + 3 with u_1 = 1.',
        kp: [
          ['start with u_1 = 1', ['u_1 = 1', 'u1 = 1', 'first term 1']],
          ['u_2 = 5', ['u_2 = 5', '5']],
          ['u_3 = 13', ['u_3 = 13', '13']],
          ['u_4 = 29', ['u_4 = 29', '29']],
          ['substitute previous term each time', ['substitute', 'previous', 'double', '2u_n + 3']]
        ],
        min: 3,
        model: 'Start with u_1 = 1. Substitute the previous term each time into 2u_n + 3: u_2 = 2(1) + 3 = 5, u_3 = 2(5) + 3 = 13 and u_4 = 2(13) + 3 = 29. The first four terms are 1, 5, 13, 29.',
        w: 'Start with u_1 and apply the rule repeatedly, using the term just found.',
        h: 'For u_2, replace u_n by 1 in 2u_n + 3.'
      }
    },
    {
      id: 'recurrence-modelling', sec: 'algebra', sp: 'AL11', diff: 'core',
      title: 'Recurrence relations in modelling',
      summary: 'Build recurrence models for savings, compound interest, depreciation and populations.',
      teach: 'Recurrence relations model quantities that change step by step. If a quantity grows by a fixed amount each step, use u_{n+1} = u_n + d. If it grows by a percentage, multiply by a growth factor such as 1.05 for 5%. If it loses value by a percentage, multiply by a factor below 1, such as 0.85 for a 15% loss. State the initial value u_0 or u_1 clearly and say what one step represents.',
      examples: [
        '£500 is invested at 3% compound interest per year. Step 1 the yearly multiplier is 1.03. Step 2 write A_{n+1} = 1.03A_n with A_0 = 500. Step 3 after 2 years A_2 = 500 * 1.03^2 = 530.45, so the value is £530.45.',
        'A car worth £12000 loses 15% of its value each year. Step 1 the multiplier is 1 - 0.15 = 0.85. Step 2 write V_{n+1} = 0.85V_n with V_0 = 12000. Step 3 after 2 years V_2 = 12000 * 0.85^2 = 8670, so the value is £8670.'
      ],
      terms: [
        ['recurrence model', 'A rule that describes how a real quantity changes from one step to the next.'],
        ['compound interest', 'Interest added to both the original amount and previous interest.'],
        ['depreciation', 'A decrease in the value of an item over time.'],
        ['growth factor', 'The multiplier applied in one step, such as 1.05 for a 5% increase.']
      ],
      facts: [
        ['A savings account starts at £500 and grows by 4% each year. Write the recurrence for the amount A_n.', 'A_{n+1} = 1.04A_n;A_{n+1}=1.04A_n;S_{n+1} = 1.04S_n;S_{n+1}=1.04S_n', 'A 4% increase multiplies by 1.04, so A_{n+1} = 1.04A_n.', 'Use a multiplier for a 4% increase.'],
        ['A car worth £9000 loses 10% of its value each year. What multiplier is used each year?', '0.9;0.90', '100% - 10% = 90%, and 90% is the multiplier 0.9.', 'It keeps 90% of its value.'],
        ['A population P_n increases by 300 each year. Write the recurrence.', 'P_{n+1} = P_n + 300;P_{n+1}=P_n+300', 'A fixed increase of 300 adds 300 each year.', 'Add 300 to the previous population.'],
        ['If a quantity grows by 25% each year, what multiplier is used?', '1.25;5/4', '100% + 25% = 125%, whose multiplier is 1.25.', 'Add 0.25 to 1.']
      ],
      calcs: [
        ['£400 is invested at 5% compound interest per year with A_{n+1} = 1.05A_n. Calculate the value after 2 years in pounds.', 441, 'A_2 = 400 * 1.05^2 = 400 * 1.1025 = 441. The value is £441.', 0.001, '441', 'Multiply by 1.05 twice.'],
        ['A car worth £8000 depreciates by 10% each year. Calculate its value after 2 years in pounds.', 6480, 'The multiplier is 0.9, so V_2 = 8000 * 0.9^2 = 8000 * 0.81 = 6480. The value is £6480.', 0.001, '6480', 'Use multiplier 0.9 twice.']
      ],
      choice: ['Which recurrence models a quantity that halves each year, starting at 80?', ['u_{n+1} = 0.5u_n, u_0 = 80', 'u_{n+1} = u_n - 0.5, u_0 = 80', 'u_{n+1} = 2u_n, u_0 = 80', 'u_{n+1} = 0.5u_n + 80, u_0 = 80'], 0, 'Halving means multiplying by 0.5, so u_{n+1} = 0.5u_n with start 80.'],
      written: {
        p: 'A phone costs £600 and loses 20% of its value each year. Write a recurrence model and find its value after 2 years.',
        kp: [
          ['multiplier is 0.8', ['0.8', '80%']],
          ['recurrence V_{n+1} = 0.8V_n with V_0 = 600', ['V_{n+1} = 0.8V_n', 'V_{n+1}=0.8V_n', 'u_{n+1} = 0.8u_n', 'V_0 = 600']],
          ['after 1 year £480', ['480']],
          ['after 2 years £384', ['384']]
        ],
        min: 3,
        model: 'A 20% loss leaves 80%, so the multiplier is 0.8. Write V_{n+1} = 0.8V_n with V_0 = 600. After 1 year V_1 = 0.8 * 600 = £480. After 2 years V_2 = 0.8 * 480 = £384.',
        w: 'Use a multiplier of 0.8 and apply it twice, once for each year.',
        h: 'A 20% fall means the phone keeps 80% of its value.'
      }
    },
    {
      id: 'arithmetic-sequences', sec: 'algebra', sp: 'AL10', diff: 'core',
      title: 'Arithmetic sequences and the nth term',
      summary: 'Find the common difference and use a + (n - 1)d to find any term of an arithmetic sequence.',
      teach: 'An arithmetic sequence adds the same amount each time. That amount is the common difference d, and the first term is a. The nth term is a + (n - 1)d, because you add d exactly n - 1 times after the first term. The recurrence is u_{n+1} = u_n + d. A negative d gives a decreasing sequence.',
      examples: [
        'Find the 20th term of 5, 9, 13, ... Step 1 a = 5 and d = 4. Step 2 use a + (n - 1)d with n = 20: 5 + 19 * 4. Step 3 5 + 76 = 81. The 20th term is 81.',
        'Find how many terms of 7, 4, 1, ... are needed to reach -23. Step 1 a = 7 and d = -3. Step 2 solve 7 + (n - 1)(-3) = -23. Step 3 (n - 1)(-3) = -30, so n - 1 = 10 and n = 11. It is the 11th term.'
      ],
      terms: [
        ['arithmetic sequence', 'A sequence in which consecutive terms differ by a constant amount.'],
        ['common difference', 'The fixed amount added to each term to get the next term, usually written d.'],
        ['first term', 'The starting value of a sequence, usually written a.'],
        ['nth term', 'A formula that gives the value of the term in position n.']
      ],
      facts: [
        ['What is the common difference of 5, 9, 13, 17?', '4', '9 - 5 = 4, 13 - 9 = 4, so d = 4.', 'Subtract one term from the next.'],
        ['For an arithmetic sequence with first term a and common difference d, write the nth term.', 'a + (n - 1)d;a+(n-1)d;a+(n-1)*d', 'You add d exactly n - 1 times after the first term a.', 'Use n - 1, not n.'],
        ['What is the 10th term of 3, 7, 11, ...?', '39', 'a = 3, d = 4, so 3 + 9 * 4 = 39.', 'Use a + 9d.'],
        ['If an arithmetic sequence has a = 10 and d = -2, what is the 4th term?', '4', '10 + 3(-2) = 10 - 6 = 4.', 'Subtract 2 three times.']
      ],
      calcs: [
        ['Find the 15th term of the arithmetic sequence 7, 12, 17, ...', 77, 'a = 7 and d = 5, so the 15th term is 7 + 14 * 5 = 7 + 70 = 77.', 0.001, '77', 'Use a + 14d.'],
        ['An arithmetic sequence starts 100, 94, 88, ... What is the first term number that is negative?', 18, 'The nth term is 100 + (n - 1)(-6) = 106 - 6n. For n = 17 it is 4; for n = 18 it is -2. So the first negative term is the 18th.', 0.001, '18', 'Find when 100 - 6(n - 1) becomes less than 0.']
      ],
      choice: ['Which sequence is arithmetic?', ['4, 7, 10, 13', '2, 4, 8, 16', '1, 4, 9, 16', '3, 6, 12, 24'], 0, '4, 7, 10, 13 adds 3 each time, so it has a common difference. The others do not add a constant amount.'],
      written: {
        p: 'The nth term of an arithmetic sequence is 4n + 1. Explain how to find the first term, the common difference and the 20th term.',
        kp: [
          ['first term from n = 1 is 5', ['5', 'n = 1', '4(1) + 1']],
          ['common difference is 4', ['4', 'coefficient of n', 'difference 4']],
          ['20th term is 81', ['81', '4(20) + 1']],
          ['explain using the nth term formula', ['substitute', '4n + 1', 'arithmetic']]
        ],
        min: 2,
        model: 'Substitute n = 1: the first term is 4(1) + 1 = 5. The coefficient of n is the common difference, so d = 4. For the 20th term substitute n = 20: 4(20) + 1 = 81.',
        w: 'The first term uses n = 1, the coefficient of n is the common difference, and the 20th term uses n = 20.',
        h: 'Put n = 1 and n = 2 into 4n + 1 to see the difference.'
      }
    },
    {
      id: 'arithmetic-series', sec: 'algebra', sp: 'AL10', diff: 'core', beyond: true,
      beyondNote: 'Beyond 6993 · optional enrichment',
      title: 'Sum of an arithmetic series',
      summary: 'Use S_n = n/2(a + l) or S_n = n/2(2a + (n - 1)d) to add the terms of an arithmetic series.',
      teach: 'An arithmetic series is the sum of an arithmetic sequence. If there are n terms, the first term is a and the last term is l, the sum is S_n = n/2(a + l). Equally, using the common difference d, S_n = n/2(2a + (n - 1)d). The formula works because the terms pair up to the same total. When the last term is not given, first use the nth term to find n.',
      examples: [
        'Find 3 + 7 + 11 + ... + 39. Step 1 a = 3, d = 4 and l = 39. Step 2 find n: 3 + (n - 1)4 = 39 gives n = 10. Step 3 S_10 = 10/2(3 + 39) = 5 * 42 = 210.',
        'Find the sum of the first 20 terms of 5, 8, 11, ... Step 1 a = 5, d = 3 and n = 20. Step 2 S_20 = 20/2(2 * 5 + 19 * 3) = 10(10 + 57). Step 3 S_20 = 10 * 67 = 670.'
      ],
      terms: [
        ['arithmetic series', 'The sum of the terms of an arithmetic sequence.'],
        ['sum to n terms', 'The total of the first n terms of a series, written S_n.'],
        ['last term', 'The final term included in a finite series, often written l.'],
        ['sigma notation', 'A compact notation using the Greek capital sigma to mean a sum.']
      ],
      facts: [
        ['Write the formula for the sum of the first n terms of an arithmetic series with first term a and last term l.', 'S_n = n/2(a + l);S_n=n/2(a+l);n/2(a+l)', 'Pair the first and last terms: S_n = n/2(a + l).', 'It is the number of terms over 2 times the sum of the first and last.'],
        ['For an arithmetic series with a = 2, d = 3 and last term 29, how many terms are there?', '10', '2 + (n - 1)3 = 29 gives 3(n - 1) = 27, so n = 10.', 'Solve the nth term equation.'],
        ['What is the sum of 1 + 2 + ... + 10?', '55', '10/2(1 + 10) = 5 * 11 = 55.', 'Use n/2(a + l).'],
        ['What is the sum of 4 + 8 + 12 + 16?', '40', 'There are 4 terms: 4/2(4 + 16) = 2 * 20 = 40.', 'Use a = 4, l = 16, n = 4.']
      ],
      calcs: [
        ['Calculate the sum of the first 12 terms of 4, 7, 10, ...', 246, 'a = 4, d = 3, n = 12. S_12 = 12/2(2 * 4 + 11 * 3) = 6(8 + 33) = 6 * 41 = 246.', 0.001, '246', 'Use S_n = n/2(2a + (n - 1)d).'],
        ['Calculate the sum of 6 + 10 + 14 + ... + 42.', 240, 'a = 6, d = 4 and l = 42. Find n: 6 + (n - 1)4 = 42 gives n = 10. S_10 = 10/2(6 + 42) = 5 * 48 = 240.', 0.001, '240', 'First find the number of terms, then use n/2(a + l).']
      ],
      choice: ['What is the sum of the first 10 odd numbers 1 + 3 + 5 + ... + 19?', ['100', '90', '110', '81'], 0, 'a = 1, l = 19 and n = 10, so S_10 = 10/2(1 + 19) = 5 * 20 = 100.'],
      written: {
        p: 'An arithmetic series has first term 7, common difference 5 and 12 terms. Find its sum, showing the formula and substitution.',
        kp: [
          ['identify a = 7, d = 5, n = 12', ['a = 7', 'd = 5', 'n = 12', '7, 5']],
          ['last term is 62', ['62', '7 + 11 * 5']],
          ['use S_n = n/2(a + l)', ['S_n = n/2', 'S_12 = 12/2', '12/2(7 + 62)', 'n/2']],
          ['sum is 414', ['414']]
        ],
        min: 2,
        model: 'Here a = 7, d = 5 and n = 12. The last term is l = 7 + 11 * 5 = 62. Using S_n = n/2(a + l), S_12 = 12/2(7 + 62) = 6 * 69 = 414.',
        w: 'Find the 12th term first, then substitute into S_n = n/2(a + l).',
        h: 'The 12th term is 7 + 11 * 5.'
      }
    },
    {
      id: 'geometric-sequences', sec: 'algebra', sp: 'AL10', diff: 'core',
      title: 'Geometric sequences and the nth term',
      summary: 'Find the common ratio and use ar^(n - 1) to find any term of a geometric sequence.',
      teach: 'A geometric sequence multiplies by the same factor each time. That factor is the common ratio r, found by dividing any term by the previous term. With first term a, the nth term is ar^(n - 1), because you multiply by r exactly n - 1 times after the first term. The recurrence is u_{n+1} = r u_n. If r is negative, the signs alternate; if 0 < r < 1, the terms decrease towards zero.',
      examples: [
        'Find the 8th term of 3, 6, 12, 24, ... Step 1 a = 3 and r = 6/3 = 2. Step 2 use ar^(n - 1) with n = 8: 3 * 2^7. Step 3 3 * 128 = 384.',
        'Find the 6th term of 80, 40, 20, ... Step 1 a = 80 and r = 40/80 = 0.5. Step 2 80 * 0.5^5 = 80 / 32. Step 3 the 6th term is 2.5.'
      ],
      terms: [
        ['geometric sequence', 'A sequence in which each term is found by multiplying the previous term by a fixed ratio.'],
        ['common ratio', 'The fixed multiplier between consecutive terms, usually written r.'],
        ['nth term', 'A formula that gives the value of the term in position n.'],
        ['alternating sequence', 'A sequence whose signs alternate because its common ratio is negative.']
      ],
      facts: [
        ['What is the common ratio of 5, 15, 45, 135?', '3', '15/5 = 3 and 45/15 = 3, so r = 3.', 'Divide a term by the previous term.'],
        ['For a geometric sequence with first term a and common ratio r, write the nth term.', 'a r^(n-1);ar^(n-1);a*r^(n-1)', 'Multiply by r exactly n - 1 times after the first term.', 'Use n - 1 as the power.'],
        ['What is the 4th term of 2, 10, 50, ...?', '250', 'a = 2, r = 5, so 2 * 5^3 = 2 * 125 = 250.', 'Multiply by 5 three times.'],
        ['If a geometric sequence has a = 3 and r = -2, what is the 3rd term?', '12', '3 * (-2)^2 = 3 * 4 = 12.', 'Square -2 first.']
      ],
      calcs: [
        ['Find the 6th term of the geometric sequence 4, 12, 36, ...', 972, 'a = 4 and r = 3, so the 6th term is 4 * 3^5 = 4 * 243 = 972.', 0.001, '972', 'Use 4 * 3^5.'],
        ['The 3rd term of a geometric sequence is 12 and the 5th term is 48. Find the 7th term.', 192, 'The ratio between terms two apart is 48/12 = 4 = r^2, so r = 2 or r = -2. In either case the 7th term is 48 * r^2 = 48 * 4 = 192.', 0.001, '192', 'Going from the 5th to the 7th term multiplies by r^2 = 4.']
      ],
      choice: ['Which sequence has common ratio 1/2?', ['64, 32, 16, 8', '64, 32, 0, -32', '1, 3, 9, 27', '10, 20, 40, 80'], 0, 'Each term in 64, 32, 16, 8 is half the previous term, so r = 1/2.'],
      written: {
        p: 'Explain how to find the 5th term of the geometric sequence 3, 6, 12, ...',
        kp: [
          ['first term is 3 and common ratio is 2', ['first term 3', 'a = 3', 'ratio 2', 'r = 2']],
          ['use ar^(n - 1)', ['ar^(n - 1)', 'ar^(n-1)', '3 * 2^4', '3*2^4']],
          ['calculate 3 * 16 = 48', ['48']]
        ],
        min: 2,
        model: 'The first term is a = 3 and the common ratio is r = 6/3 = 2. For the 5th term use ar^(n - 1): 3 * 2^(5 - 1) = 3 * 2^4 = 3 * 16 = 48.',
        w: 'Find a and r, then substitute n = 5 into ar^(n - 1).',
        h: 'The ratio is 2 and n - 1 = 4.'
      }
    },
    {
      id: 'geometric-series', sec: 'algebra', sp: 'AL10', diff: 'core', beyond: true,
      beyondNote: 'Beyond 6993 · optional enrichment',
      title: 'Sum of a geometric series',
      summary: 'Use S_n = a(1 - r^n)/(1 - r) to add the first n terms of a geometric series.',
      teach: 'A geometric series is the sum of the terms of a geometric sequence. For first term a and common ratio r with r not equal to 1, the sum of the first n terms is S_n = a(1 - r^n)/(1 - r). The equivalent form S_n = a(r^n - 1)/(r - 1) avoids negatives when r > 1. Count the number of terms carefully, then substitute a, r and n.',
      examples: [
        'Find 2 + 6 + 18 + 54 + 162. Step 1 a = 2, r = 3 and n = 5. Step 2 S_5 = 2(3^5 - 1)/(3 - 1). Step 3 S_5 = 2(243 - 1)/2 = 242.',
        'Find the sum of the first 4 terms of 100 + 50 + 25 + 12.5. Step 1 a = 100, r = 0.5 and n = 4. Step 2 S_4 = 100(1 - 0.5^4)/(1 - 0.5). Step 3 S_4 = 100 * 0.9375 / 0.5 = 187.5.'
      ],
      terms: [
        ['geometric series', 'The sum of the terms of a geometric sequence.'],
        ['sum formula', 'A formula that gives the total of the first n terms without adding every term.'],
        ['common ratio', 'The fixed multiplier between consecutive terms of a geometric sequence.'],
        ['number of terms', 'How many terms are being added in a finite series.']
      ],
      facts: [
        ['Write the sum of the first n terms of a geometric series with first term a and common ratio r when r is not 1.', 'S_n = a(1 - r^n)/(1 - r);S_n=a(1-r^n)/(1-r);a(1-r^n)/(1-r);a(r^n - 1)/(r - 1)', 'The standard formula is S_n = a(1 - r^n)/(1 - r), valid for r not equal to 1.', 'Numerator has 1 - r^n and denominator 1 - r.'],
        ['What is the sum of 1 + 2 + 4 + 8 + 16?', '31', 'a = 1, r = 2, n = 5, so 1(32 - 1)/(2 - 1) = 31.', 'Add the five terms or use the formula.'],
        ['For a geometric series with r = 2 and n = 4, what is r^n?', '16', '2^4 = 16.', 'Multiply 2 by itself four times.'],
        ['What is the sum of 3 + 3 + 3 + 3?', '12', 'The ratio is 1, so the formula is not used; simply add four 3s to get 12.', 'When r = 1, just add equal terms.']
      ],
      calcs: [
        ['Calculate the sum of the first 5 terms of 3, 6, 12, 24, ...', 93, 'a = 3, r = 2 and n = 5. S_5 = 3(2^5 - 1)/(2 - 1) = 3(32 - 1) = 93.', 0.001, '93', 'Use 3(32 - 1)/(2 - 1).'],
        ['Calculate the sum of the first 6 terms of 160, 80, 40, ...', 315, 'a = 160, r = 0.5 and n = 6. S_6 = 160(1 - 0.5^6)/(1 - 0.5) = 160(63/64)/0.5 = 315.', 0.001, '315', 'Use 160(1 - (1/2)^6)/(1/2).']
      ],
      choice: ['What is the sum of the geometric series 1 + 3 + 9 + 27 + 81?', ['121', '120', '243', '81'], 0, 'Adding gives 1 + 3 + 9 + 27 + 81 = 121. The formula also gives (3^5 - 1)/(3 - 1) = 242/2 = 121.'],
      written: {
        p: 'A geometric series has first term 5, common ratio 3 and 4 terms. Find its sum and show the formula.',
        kp: [
          ['identify a = 5, r = 3, n = 4', ['a = 5', 'r = 3', 'n = 4', '5, 3']],
          ['substitute into a(r^n - 1)/(r - 1)', ['(3^4 - 1)', '3^4 - 1', 'r^n - 1', 'S_4']],
          ['sum is 200', ['200']]
        ],
        min: 2,
        model: 'Here a = 5, r = 3 and n = 4. Using S_n = a(r^n - 1)/(r - 1): S_4 = 5(3^4 - 1)/(3 - 1) = 5(81 - 1)/2 = 5 * 40 = 200.',
        w: 'Substitute a = 5, r = 3 and n = 4 into the geometric sum formula.',
        h: '3^4 = 81, so the bracket is 80.'
      }
    },
    {
      id: 'limiting-sum', sec: 'algebra', sp: 'AL10', diff: 'stretch', beyond: true,
      beyondNote: 'Beyond 6993 · optional enrichment',
      title: 'Limiting sum of a geometric series',
      summary: 'Decide when an infinite geometric series converges and use S = a/(1 - r).',
      teach: 'An infinite geometric series has a limiting sum only when the common ratio satisfies -1 < r < 1, that is |r| < 1. As n grows, r^n becomes negligible, so the sum of the first n terms tends to S = a/(1 - r). If |r| >= 1, the terms do not shrink to zero and the series diverges, so it has no finite limiting sum. Negative ratios between -1 and 0 still converge and the sum can be smaller than a.',
      examples: [
        'Find the limiting sum of 8 + 4 + 2 + 1 + ... Step 1 a = 8 and r = 0.5. Step 2 check |r| < 1, so the sum exists. Step 3 S = 8/(1 - 0.5) = 8/0.5 = 16.',
        'Find the limiting sum of 12 - 6 + 3 - 1.5 + ... Step 1 a = 12 and r = -0.5. Step 2 |r| = 0.5 < 1, so it converges. Step 3 S = 12/(1 - (-0.5)) = 12/1.5 = 8.'
      ],
      terms: [
        ['limiting sum', 'The finite total that an infinite convergent series approaches as the number of terms increases.'],
        ['convergence', 'When the partial sums of an infinite series approach a finite value.'],
        ['divergence', 'When an infinite series does not settle to a finite total.'],
        ['common ratio', 'The fixed multiplier between consecutive terms of a geometric sequence.']
      ],
      facts: [
        ['For which values of the common ratio r does a geometric series have a limiting sum?', '-1 < r < 1;|r| < 1;between -1 and 1', 'The terms must shrink to zero, which happens when |r| < 1.', 'The size of r must be less than 1.'],
        ['Write the limiting sum formula for first term a and common ratio r.', 'a/(1 - r);a/(1-r);S = a/(1-r)', 'The limiting sum is S = a/(1 - r) for |r| < 1.', 'Denominator is 1 - r.'],
        ['What is the limiting sum of 1 + 1/2 + 1/4 + ...?', '2', 'a = 1 and r = 1/2, so S = 1/(1 - 1/2) = 2.', 'Use a/(1 - r).'],
        ['Does 2 + 4 + 8 + ... have a limiting sum?', 'no;none;does not exist;diverges', 'Here r = 2, so |r| > 1 and the series diverges.', 'Each term is larger than the last.']
      ],
      calcs: [
        ['A geometric series has first term 18 and common ratio 1/3. Calculate its limiting sum.', 27, 'S = a/(1 - r) = 18/(1 - 1/3) = 18/(2/3) = 27.', 0.001, '27', 'Divide 18 by 2/3.'],
        ['A geometric series has first term 24 and common ratio 1/4. Calculate its limiting sum.', 32, 'S = a/(1 - r) = 24/(1 - 1/4) = 24/(3/4) = 32.', 0.001, '32', 'Divide 24 by 3/4.']
      ],
      choice: ['Which series has a limiting sum?', ['10 + 5 + 2.5 + ...', '2 + 6 + 18 + ...', '1 - 2 + 4 - 8 + ...', '4 + 5 + 6 + ...'], 0, '10 + 5 + 2.5 + ... is geometric with r = 0.5, so |r| < 1 and it converges. The others grow without bound.'],
      written: {
        p: 'A geometric series has first term 30 and common ratio 2/3. Explain why it has a limiting sum and calculate it.',
        kp: [
          ['|r| < 1 because 2/3 < 1', ['2/3 < 1', '|r| < 1', 'less than 1', 'between -1 and 1']],
          ['use S = a/(1 - r)', ['a/(1 - r)', '30/(1 - 2/3)', '30/(1/3)']],
          ['limiting sum is 90', ['90']]
        ],
        min: 2,
        model: 'The common ratio is r = 2/3, and |2/3| < 1, so the series converges and has a limiting sum. S = a/(1 - r) = 30/(1 - 2/3) = 30/(1/3) = 90.',
        w: 'Check |r| < 1, then divide the first term by 1 - r.',
        h: '1 - 2/3 = 1/3.'
      }
    }
  ];
});
