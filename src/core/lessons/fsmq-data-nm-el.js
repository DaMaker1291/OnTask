/* OCR FSMQ 6993 course data: Numerical methods (NM1-NM9) and Exponentials and logarithms (EL1-EL7). */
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
      id: 'change-of-sign', sec: 'numerical', sp: 'NM1', diff: 'foundation',
      title: 'Change of sign: locating a root',
      summary: 'Use a sign change in f(x) to show that a root of f(x)=0 lies in an interval.',
      teach: 'A root of f(x)=0 is a value of x where the graph crosses or touches the x-axis. If f is continuous on an interval [a, b] and f(a) and f(b) have opposite signs, then the graph must cross the x-axis between a and b, so there is at least one root in that interval. Write the two function values and state the sign change clearly. A sign change does not prove there is only one root, and it cannot detect a root where the graph just touches the axis.',
      examples: [
        'For f(x)=x^3+x-5: Step 1 evaluate f(1)=1+1-5=-3. Step 2 evaluate f(2)=8+2-5=5. Step 3 f(1) is negative and f(2) is positive, so a root lies between 1 and 2.',
        'For f(x)=x^3-4x-1: Step 1 f(2)=8-8-1=-1. Step 2 f(3)=27-12-1=14. Step 3 the signs are opposite, so there is a root between 2 and 3.'
      ],
      terms: [
        ['root', 'A value of x for which f(x)=0.'],
        ['change of sign', 'f(a) and f(b) have opposite signs, which brackets a root between a and b.'],
        ['interval', 'The range of x values between two chosen endpoints, such as [1, 2].'],
        ['continuous', 'A function whose graph has no breaks or jumps on the interval being used.']
      ],
      facts: [
        ['For f(x)=x^3+x-5, what is f(1)?', '-3', 'f(1)=1^3+1-5=1+1-5=-3.', 'Substitute x=1.'],
        ['A root lies between a and b when f(a) and f(b) have what property?', 'opposite signs;different signs;one positive one negative', 'Opposite signs force a crossing of the x-axis for a continuous function.', 'Think about signs, not sizes.'],
        ['What is the value of f(x) at a root of f(x)=0?', '0;zero', 'A root makes the function value zero.', 'By definition of a root.'],
        ['For f(x)=x^3+x-5, f(1.5)=-0.125 and f(1.6)=0.696. Between which two x-values is a root?', '1.5 and 1.6;1.5,1.6;between 1.5 and 1.6', 'The values have opposite signs, so the root is between 1.5 and 1.6.', 'Look at the two x-values tested.']
      ],
      calcs: [
        ['For f(x)=x^3+x-5, calculate f(1).', -3, 'f(1)=1^3+1-5=1+1-5=-3.', 0.001, '-3', 'Substitute x=1 carefully.'],
        ['For f(x)=x^2-5, calculate f(2).', -1, 'f(2)=2^2-5=4-5=-1.', 0.001, '-1', 'Square 2 first.']
      ],
      choice: ['For f(x)=x^3-2x-5, f(2)=-1 and f(3)=16. Which interval must contain a root?', ['[1, 2]', '[2, 3]', '[3, 4]', '[-1, 1]'], 1, 'f(2) is negative and f(3) is positive, so a root lies between 2 and 3.'],
      written: {
        p: 'Explain how a change of sign shows that a root lies in an interval, and state one limitation of the method.',
        kp: [
          ['f(a) and f(b) have opposite signs', ['opposite signs', 'different signs', 'one positive', 'one negative']],
          ['function is continuous', ['continuous', 'no break', 'no jump']],
          ['root lies between a and b', ['between a and b', 'in the interval', 'brackets a root']],
          ['limitation', ['only one root', 'cannot detect', 'touches', 'more than one', 'not prove only']]
        ],
        min: 3,
        model: 'For a continuous function, if f(a) and f(b) have opposite signs, the graph crosses the x-axis, so a root lies between a and b. The method only shows at least one root in the interval; it cannot detect a repeated root where the graph only touches the axis.',
        w: 'State the opposite signs, continuity, the interval containing the root, and a genuine limitation.',
        h: 'Include the words opposite signs and continuous, then think of a graph that touches the x-axis.'
      }
    },
    {
      id: 'locating-roots', sec: 'numerical', sp: 'NM1', diff: 'core',
      title: 'Locating roots by bisection',
      summary: 'Repeated sign checks halve an interval and give a tighter root estimate.',
      teach: 'Bisection improves a root bracket. Find a midpoint m of an interval [a, b] and evaluate f(m). If f(m) has the same sign as f(a), replace a by m; otherwise replace b by m. The root stays inside the new interval, which is half as wide. Repeat until the interval is narrow enough for the required accuracy. Always state the interval endpoints and their function values.',
      examples: [
        'For f(x)=x^3-x-1: Step 1 f(1)=-1 and f(2)=5, so a root is in [1, 2]. Step 2 midpoint 1.5 gives f(1.5)=0.875, positive, so the root is in [1, 1.5]. Step 3 midpoint 1.25 gives f(1.25)=-0.296875, negative, so the root is in [1.25, 1.5].',
        'A root lies in [1.25, 1.5]. Step 1 midpoint is 1.375. Step 2 the interval width is 1.5-1.25=0.25. Step 3 after one bisection the width is at most 0.125.'
      ],
      terms: [
        ['bisection', 'A numerical method that repeatedly tests the midpoint of a root interval.'],
        ['bracket', 'An interval [a, b] that contains a root because f(a) and f(b) have opposite signs.'],
        ['midpoint', 'The value halfway between two endpoints, (a+b)/2.'],
        ['accuracy', 'How close an estimate is to the exact value, often set by an interval width.']
      ],
      facts: [
        ['For f(x)=x^3-x-1, what is f(1.5)?', '0.875', 'f(1.5)=1.5^3-1.5-1=3.375-2.5=0.875.', 'Use 1.5^3=3.375.'],
        ['f(1)=-1 and f(2)=5. What is the midpoint of [1, 2]?', '1.5', 'Midpoint = (1+2)/2 = 1.5.', 'Average the endpoints.'],
        ['f(1)<0 and f(1.5)>0. Which interval contains the root?', '1 to 1.5;1,1.5;[1,1.5]', 'The signs change between 1 and 1.5.', 'Use the two x-values with opposite signs.'],
        ['How does one bisection step change the width of the interval?', 'halves it;half;divides by 2;becomes half', 'The new interval is from an endpoint to the midpoint, so its width is half.', 'Compare width before and after.']
      ],
      calcs: [
        ['For f(x)=x^3-x-1, calculate f(1.25) exactly.', -0.296875, 'f(1.25)=1.953125-1.25-1=-0.296875.', 0.000001, '-0.296875', 'Use 1.25^3=1.953125.'],
        ['For f(x)=x^3-x-1, calculate f(1.4) to 3 decimal places.', 0.344, 'f(1.4)=2.744-1.4-1=0.344.', 0.0005, '0.344', 'Use 1.4^3=2.744.']
      ],
      choice: ['For f(x)=x^3-x-1, f(1)=-1, f(1.5)=0.875 and f(1.25)=-0.296875. Which interval contains the root?', ['[1, 1.25]', '[1.25, 1.5]', '[1.5, 2]', '[1.25, 2]'], 1, 'f(1.25) is negative and f(1.5) is positive, so the root lies in [1.25, 1.5].'],
      written: {
        p: 'Describe how the bisection method uses a change of sign to narrow an interval containing a root.',
        kp: [
          ['evaluate at the midpoint', ['midpoint', 'halfway', 'average of the endpoints', '(a+b)/2']],
          ['keep the half with a sign change', ['opposite signs', 'sign change', 'same sign', 'replace one endpoint']],
          ['interval halves each step', ['half', 'halves', 'narrower', 'width']],
          ['stop when accurate enough', ['accuracy', 'narrow enough', 'required accuracy', 'close enough']]
        ],
        min: 3,
        model: 'Evaluate f at the midpoint of an interval with a sign change. Compare its sign with the endpoints and keep the half whose values still have opposite signs. Each step halves the interval width. Stop when the interval is narrow enough for the required accuracy.',
        w: 'Mention the midpoint, opposite signs, halving the interval and stopping when accurate enough.',
        h: 'Think of a loop: test the midpoint, choose the half with a sign change, repeat.'
      }
    },
    {
      id: 'iteration', sec: 'numerical', sp: 'NM2', diff: 'core',
      title: 'Simple iterative methods',
      summary: 'Rearrange f(x)=0 to x=g(x) and use x_(n+1)=g(x_n) to approach a root.',
      teach: 'To solve f(x)=0 by iteration, rearrange it into the form x=g(x). Choose a starting value x0 and apply the recurrence x_(n+1)=g(x_n) repeatedly. If the values settle towards a limit, that limit is a fixed point satisfying x=g(x), so it is a root of the original equation. A suitable rearrangement often has gradient g\'(x) with magnitude less than 1 near the root. A different rearrangement of the same equation may diverge.',
      examples: [
        'Solve x^2-x-1=0 using x_(n+1)=sqrt(x_n+1). Step 1 take x0=1. Step 2 x1=sqrt(2)=1.414214. Step 3 x2=sqrt(2.414214)=1.553774. Step 4 x3=sqrt(2.553774)=1.598053, approaching the positive root about 1.618.',
        'For the iteration x_(n+1)=sqrt(x_n+1) with x0=1: Step 1 x1=sqrt(2)=1.414 to 3 d.p. Step 2 x2=sqrt(2.414)=1.554 to 3 d.p. Show each value to at least 3 d.p. to avoid rounding drift.'
      ],
      terms: [
        ['iteration', 'Repeated use of a formula x_(n+1)=g(x_n) to get successive approximations.'],
        ['recurrence relation', 'A rule that gives each term from the previous term or terms.'],
        ['convergence', 'The behaviour when successive iterates get closer and closer to a limit.'],
        ['fixed point', 'A value x satisfying x=g(x), so the iteration leaves it unchanged.']
      ],
      facts: [
        ['For x_(n+1)=sqrt(x_n+1) with x0=1, what is x1 to 3 decimal places?', '1.414', 'x1=sqrt(1+1)=sqrt(2)=1.414213... which is 1.414 to 3 d.p.', 'Substitute x0=1.'],
        ['A fixed point of x_(n+1)=g(x_n) satisfies which equation?', 'x=g(x);g(x)=x', 'A fixed point is unchanged by the iteration, so x=g(x).', 'Set the next value equal to the current value.'],
        ['For convergence near a root, what must be true of the magnitude of g\'(x)?', 'less than 1;below 1;<1', 'When |g\'(x)|<1 near the root, the iteration contracts towards the fixed point.', 'Think of a gradient that shrinks distances.'],
        ['For x_(n+1)=sqrt(x_n+1) with x0=1, what is x2 to 3 decimal places?', '1.554', 'x1=1.414214 and x2=sqrt(2.414214)=1.553774, which is 1.554 to 3 d.p.', 'Use the unrounded x1.']
      ],
      calcs: [
        ['For x_(n+1)=sqrt(x_n+1) with x0=2, calculate x1 to 3 decimal places.', 1.732, 'x1=sqrt(3)=1.732050... so x1=1.732 to 3 d.p.', 0.0005, '1.732', 'Square root of 3.'],
        ['For x_(n+1)=sqrt(x_n+1) with x0=1, calculate x2 to 3 decimal places.', 1.554, 'x2=sqrt(1.4142136+1)=sqrt(2.4142136)=1.553774..., so x2=1.554 to 3 d.p.', 0.0005, '1.554', 'Use the unrounded value of x1.']
      ],
      choice: ['If |g\'(x)|>1 near a fixed point of x=g(x), what usually happens to the iteration?', ['It converges faster to the root', 'It moves away from the fixed point', 'It becomes exact after one step', 'It always gives zero'], 1, 'When the magnitude of the gradient exceeds 1, small errors grow, so the iteration typically diverges.'],
      written: {
        p: 'Describe how to use a simple iterative method to solve f(x)=0 and explain what makes an iteration converge.',
        kp: [
          ['rearrange to x=g(x)', ['rearrange', 'x=g(x)', 'g(x)']],
          ['use x_(n+1)=g(x_n) with a starting value', ['starting value', 'x0', 'x_(n+1)', 'repeat', 'substitute']],
          ['convergence needs gradient magnitude less than 1', ['less than 1', 'magnitude', 'gradient', '|g\'(x)|', 'between -1 and 1']],
          ['limit is a fixed point and root', ['fixed point', 'limit', 'root', 'g(x)=x']]
        ],
        min: 3,
        model: 'Rearrange f(x)=0 into x=g(x). Choose a starting value x0 and repeatedly substitute x_(n+1)=g(x_n). If the iterates settle to a limit, that limit is a fixed point x=g(x) and hence a root. Convergence is likely when the magnitude of g\'(x) is less than 1 near the root.',
        w: 'Give the rearrangement, the repeated substitution, the convergence condition and the meaning of the limit.',
        h: 'Start with "rearrange", then "substitute repeatedly", then "gradient near the root".'
      }
    },
    {
      id: 'numerical-failure', sec: 'numerical', sp: 'NM3', diff: 'core',
      title: 'When numerical methods fail',
      summary: 'Recognise sign changes that miss roots and iterations that diverge or leave the domain.',
      teach: 'Numerical methods do not always work. A change-of-sign check fails when the graph only touches the x-axis, as with f(x)=(x-1)^2, because both sides are positive. It can also miss two roots inside the same interval or fail at a discontinuity. Iteration can diverge when the magnitude of g\'(x) is at least 1 near the root, can oscillate, can involve division by zero, or can ask for the square root of a negative number. Always check that the iteration stays defined and settles.',
      examples: [
        'For f(x)=(x-1)^2: Step 1 f(0.9)=0.01 and f(1.1)=0.01. Step 2 both values are positive, so there is no sign change. Step 3 f(1)=0, so x=1 is a root that the sign-change test does not bracket.',
        'For x_(n+1)=2x_n-1 starting at x0=1.1: Step 1 x1=1.2. Step 2 x2=1.4. Step 3 the values move away from the fixed point x=1, so the iteration diverges because the gradient is 2.'
      ],
      terms: [
        ['divergence', 'When successive iterates move away from the value being approached instead of settling.'],
        ['discontinuity', 'A break or jump in a function where the continuity needed for a sign-change argument fails.'],
        ['oscillation', 'When iterates repeatedly jump between values on opposite sides of a root.'],
        ['domain', 'The set of input values for which a function or expression is defined.']
      ],
      facts: [
        ['For f(x)=(x-1)^2, what is f(0.9)?', '0.01', 'f(0.9)=(-0.1)^2=0.01.', 'Subtract 1 first, then square.'],
        ['Why does a change-of-sign test fail to bracket the root x=1 of f(x)=(x-1)^2?', 'no sign change;f never negative;graph touches axis;both sides positive', 'The function is positive on both sides of x=1 and only touches zero, so the values do not have opposite signs.', 'Look at the sign on both sides of 1.'],
        ['Why does x_(n+1)=sqrt(x_n-3) fail when x0=2?', 'square root of negative number;not real;outside domain;negative square root', 'x1=sqrt(2-3)=sqrt(-1), which is not real, so the iteration cannot continue in real numbers.', 'Compute x0-3 first.'],
        ['For x_(n+1)=2x_n-1 with x0=1.1, does the iteration converge to the fixed point 1?', 'no;diverges;moves away', 'The distance from 1 doubles each step, so the iteration diverges.', 'Look at the gradient 2.']
      ],
      calcs: [
        ['For f(x)=(x-1)^2, calculate f(0.9).', 0.01, 'f(0.9)=(0.9-1)^2=(-0.1)^2=0.01.', 0.000001, '0.01', 'Subtract before squaring.'],
        ['For x_(n+1)=2x_n-1 with x0=1.1, calculate x2.', 1.4, 'x1=2(1.1)-1=1.2 and x2=2(1.2)-1=1.4.', 0.001, '1.4', 'Apply the rule twice.']
      ],
      choice: ['Which equation has a root in [-1, 1] that a change-of-sign test on that interval cannot detect?', ['x^2-1=0', 'x^2=0', 'x^3-x=0', 'x-1=0'], 1, 'For x^2=0 the only root is 0, but x^2 is positive on both sides, so there is no sign change across [-1, 1].'],
      written: {
        p: 'Give two different reasons why a numerical method may fail to find a root. Use an example for each reason.',
        kp: [
          ['sign change fails for a touching/even root', ['touches', 'repeated root', 'no sign change', '(x-1)^2', 'x^2']],
          ['iteration diverges or oscillates', ['diverges', 'moves away', 'oscillates', 'gradient', 'greater than 1']],
          ['domain or division by zero can stop iteration', ['square root', 'negative', 'divide by zero', 'division by zero', 'undefined', 'domain']],
          ['clear example or explanation', ['e.g.', 'example', 'for example', 'f(x)=', 'iteration']]
        ],
        min: 3,
        model: 'A sign change fails for a touching root such as f(x)=(x-1)^2, because f is positive on both sides. An iteration can diverge when the magnitude of the gradient is greater than 1, or it can stop if it needs the square root of a negative number or divides by zero.',
        w: 'Name two distinct failure types, explain why each fails and include an example or condition.',
        h: 'Think of the graph touching the x-axis, and of a square root of a negative number or a gradient larger than 1.'
      }
    },
    {
      id: 'chord-gradient', sec: 'numerical', sp: 'NM4', diff: 'foundation',
      title: 'Estimating a tangent gradient with a chord',
      summary: 'Use the gradient between two close points on a curve to estimate the tangent gradient.',
      teach: 'The gradient of a tangent at point P tells you the rate of change of the curve at P. A chord joins two points on the curve. For P(a, f(a)) and Q(b, f(b)), the chord gradient is (f(b)-f(a))/(b-a). As Q moves closer to P, the chord gradient gets closer to the tangent gradient at P. This gives a numerical estimate when the gradient is hard to calculate directly.',
      examples: [
        'For y=x^2 at P(2, 4), use a chord to Q(3, 9). Step 1 gradient=(9-4)/(3-2)=5. Step 2 move Q to (2.5, 6.25): gradient=(6.25-4)/(2.5-2)=4.5. Step 3 move Q to (2.1, 4.41): gradient=(4.41-4)/(2.1-2)=4.1. Step 4 the estimates approach the tangent gradient 4.',
        'For y=x^3 between x=1 and x=1.1: Step 1 y(1)=1 and y(1.1)=1.331. Step 2 chord gradient=(1.331-1)/(1.1-1)=0.331/0.1=3.31. Step 3 this estimates the tangent gradient at x=1.'
      ],
      terms: [
        ['chord', 'A straight line segment joining two points on a curve.'],
        ['tangent', 'A straight line that touches a curve at a point and has the same gradient as the curve there.'],
        ['gradient', 'The slope of a line, measured as change in y divided by change in x.'],
        ['estimate', 'A value close to the true value, found by an approximate method.']
      ],
      facts: [
        ['What is the gradient of the chord between P(a, f(a)) and Q(b, f(b))?', 'change in y divided by change in x;(f(b)-f(a))/(b-a);rise over run', 'Gradient is the change in y divided by the change in x between the two points.', 'Use the usual slope formula.'],
        ['For y=x^2, what is the gradient of the chord from x=2 to x=3?', '5', 'At x=2 y=4 and at x=3 y=9, so gradient=(9-4)/(3-2)=5.', 'Find both y-values first.'],
        ['For y=x^2, what is the gradient of the chord from x=2 to x=2.5?', '4.5', 'At x=2 y=4 and at x=2.5 y=6.25, so gradient=(6.25-4)/(2.5-2)=4.5.', 'Use 2.5^2=6.25.'],
        ['As Q moves closer to P along a curve, what does the chord gradient approach?', 'tangent gradient;gradient of the tangent;gradient at P', 'The limiting position of the chord is the tangent at P.', 'Think of the tangent at P.']
      ],
      calcs: [
        ['For y=x^2, calculate the gradient of the chord from x=2 to x=2.1.', 4.1, 'At x=2 y=4 and at x=2.1 y=4.41, so gradient=(4.41-4)/(2.1-2)=0.41/0.1=4.1.', 0.001, '4.1', 'Use 2.1^2=4.41.'],
        ['For y=x^3, calculate the gradient of the chord from x=1 to x=1.1.', 3.31, 'At x=1 y=1 and at x=1.1 y=1.331, so gradient=(1.331-1)/(1.1-1)=0.331/0.1=3.31.', 0.001, '3.31', 'Use 1.1^3=1.331.']
      ],
      choice: ['For y=x^2 at x=2, which chord should give the best estimate of the tangent gradient?', ['From x=2 to x=4', 'From x=2 to x=3', 'From x=2 to x=2.5', 'From x=2 to x=2.1'], 3, 'The closest second point, x=2.1, gives the chord whose gradient is nearest to the tangent gradient at x=2.'],
      written: {
        p: 'Explain how a chord can be used to estimate the gradient of a tangent to a curve at a point P.',
        kp: [
          ['choose two points on the curve close together', ['two points', 'close', 'near', 'chord']],
          ['use change in y over change in x', ['change in y', 'change in x', 'rise over run', '(f(b)-f(a))/(b-a)']],
          ['move Q closer to P to improve estimate', ['closer', 'nearer', 'approach', 'limit']],
          ['chord approaches tangent', ['tangent', 'tangent gradient', 'same gradient']]
        ],
        min: 3,
        model: 'Choose P(a, f(a)) and a nearby point Q(b, f(b)) on the curve. Calculate the chord gradient as (f(b)-f(a))/(b-a), which is change in y divided by change in x. As Q moves closer to P, the chord approaches the tangent at P, so its gradient gives a better estimate of the tangent gradient.',
        w: 'Mention two close points, the gradient formula, and moving Q closer to P.',
        h: 'Start from the slope formula and think of the chord turning into the tangent.'
      }
    },
    {
      id: 'improving-gradient', sec: 'numerical', sp: 'NM5', diff: 'core',
      title: 'Improving a gradient estimate',
      summary: 'Use a table of chords with smaller step sizes and recognise rounding limits.',
      teach: 'To improve a gradient estimate at a point, use chords with smaller and smaller horizontal steps h. For y=f(x) at x=a, the forward chord gradient is (f(a+h)-f(a))/h. As h gets smaller, the estimates usually settle towards the tangent gradient. However, if h is too small, a calculator may lose accuracy because two nearly equal numbers are subtracted. Choose h small enough to be close but not so small that rounding error dominates.',
      examples: [
        'For y=x^3 at x=2: Step 1 with h=0.1, gradient=(2.1^3-2^3)/0.1=(9.261-8)/0.1=12.61. Step 2 with h=0.01, gradient=(2.01^3-8)/0.01=(8.120601-8)/0.01=12.0601. Step 3 with h=0.001 the estimate is 12.006001, approaching the true gradient 12.',
        'For y=x^2 at x=3: Step 1 h=0.1 gives (3.1^2-9)/0.1=(9.61-9)/0.1=6.1. Step 2 h=0.01 gives (3.01^2-9)/0.01=6.01. Step 3 the estimates approach 6 as h gets smaller.'
      ],
      terms: [
        ['difference quotient', 'The gradient expression (f(a+h)-f(a))/h for a step h.'],
        ['limit', 'The value that a sequence of estimates approaches as h tends to zero.'],
        ['rounding error', 'Inaccuracy that grows when subtracting nearly equal rounded values.'],
        ['step size', 'The horizontal distance h between the two points used in a chord.']
      ],
      facts: [
        ['For y=x^3 at x=2, what chord gradient does h=0.1 give?', '12.61', '(2.1^3-8)/0.1=(9.261-8)/0.1=12.61.', 'Use 2.1^3=9.261.'],
        ['For y=x^3 at x=2, what chord gradient does h=0.01 give to 4 decimal places?', '12.0601', '(2.01^3-8)/0.01=(8.120601-8)/0.01=12.0601.', 'Use 2.01^3=8.120601.'],
        ['As h tends to zero, what value does the chord gradient approach for y=x^3 at x=2?', '12', 'The tangent gradient of y=x^3 is 3x^2, which is 12 when x=2.', 'Differentiate y=x^3 and substitute x=2.'],
        ['Why can a very small h make a numerical gradient estimate less reliable?', 'rounding error;subtracting nearly equal numbers;loss of accuracy;cancellation', 'When h is tiny, f(a+h) and f(a) are almost equal, so subtraction and rounding can dominate.', 'Think about subtracting nearly equal numbers on a calculator.']
      ],
      calcs: [
        ['For y=x^3 at x=1, calculate the chord gradient from x=1 to x=1.1.', 3.31, '(1.1^3-1)/0.1=(1.331-1)/0.1=3.31.', 0.001, '3.31', 'Use 1.1^3=1.331.'],
        ['For y=x^2 at x=3, calculate the chord gradient from x=3 to x=3.01.', 6.01, '(3.01^2-9)/0.01=(9.0601-9)/0.01=6.01.', 0.001, '6.01', 'Use 3.01^2=9.0601.']
      ],
      choice: ['For y=x^3 at x=2, chord estimates are 12.61 (h=0.1), 12.0601 (h=0.01) and 12.006 (h=0.001). Which is the best estimate of the tangent gradient?', ['12.61', '12.0601', '12.006', '12.1'], 2, 'As h gets smaller, the estimates settle towards 12, so 12.006 is the best of these estimates.'],
      written: {
        p: 'Explain how to improve a numerical estimate of the gradient at a point, and why a very small step size can be a problem.',
        kp: [
          ['use smaller values of h', ['smaller', 'small step', 'reduce h', 'closer', 'h gets smaller']],
          ['calculate chord gradients and see them settle', ['table', 'repeat', 'approach', 'limit', 'settle']],
          ['too small h causes rounding/cancellation error', ['rounding', 'cancellation', 'nearly equal', 'loss of accuracy', 'subtract']],
          ['choose sensible balance', ['sensible', 'balance', 'not too small', 'accurate']]
        ],
        min: 3,
        model: 'Repeat the chord calculation with smaller step sizes h and watch the gradients settle towards a limit. This improves the estimate. But if h is too small, f(a+h) and f(a) are nearly equal, so subtraction and rounding error can reduce accuracy; choose a sensible small value of h.',
        w: 'Mention smaller h, repeated calculation, settling to a limit, and rounding error.',
        h: 'Think of a table of h values and of subtracting two nearly equal calculator values.'
      }
    },
    {
      id: 'rectangular-strips', sec: 'numerical', sp: 'NM6', diff: 'core',
      title: 'Area under a curve with rectangular strips',
      summary: 'Estimate an area under a curve by summing rectangles and identify over/under estimates.',
      teach: 'To estimate the area between a curve y=f(x), the x-axis and two x-values, divide the interval into n strips of equal width. For a rectangle on each strip, the width is (b-a)/n and the height is the function value at one edge. Adding the rectangle areas gives an estimate. For an increasing function, left endpoints give an underestimate and right endpoints give an overestimate; for a decreasing function the roles reverse.',
      examples: [
        'Estimate the area under y=x^2 from x=0 to x=2 with 4 strips. Step 1 width=0.5. Step 2 left endpoints 0, 0.5, 1, 1.5 give heights 0, 0.25, 1, 2.25. Step 3 area=0.5(0+0.25+1+2.25)=0.5(3.5)=1.75, an underestimate.',
        'For the same curve and 4 strips, use right endpoints. Step 1 right endpoints 0.5, 1, 1.5, 2 give heights 0.25, 1, 2.25, 4. Step 2 area=0.5(0.25+1+2.25+4)=0.5(7.5)=3.75, an overestimate. The true area is 8/3, about 2.667.'
      ],
      terms: [
        ['strip width', 'The horizontal width of each rectangle, (b-a)/n.'],
        ['left endpoint', 'The x-value at the left edge of a strip, used as the rectangle height.'],
        ['right endpoint', 'The x-value at the right edge of a strip, used as the rectangle height.'],
        ['underestimate', 'An estimate that is lower than the true area.']
      ],
      facts: [
        ['For an interval from 0 to 2 split into 4 strips, what is the strip width?', '0.5', '(2-0)/4=0.5.', 'Divide the total width by 4.'],
        ['For y=x^2 from x=0 to x=1 with 2 strips, what is the left-rectangle estimate?', '0.125', 'Width=0.5; left heights 0 and 0.25; area=0.5(0+0.25)=0.125.', 'Use left endpoints 0 and 0.5.'],
        ['For an increasing function, do left-endpoint rectangles give an overestimate or underestimate?', 'underestimate;under', 'The left height is the lowest value on each strip, so each rectangle lies below the curve.', 'Sketch an increasing curve and left rectangles.'],
        ['How do you choose the height of the rectangle on a strip?', 'function value at an endpoint;f(x) at the edge;left or right endpoint;height at the left or right edge', 'The rectangle height equals f(x) at the chosen left or right endpoint of that strip.', 'You evaluate the function at one edge.']
      ],
      calcs: [
        ['For y=x^2 from x=0 to x=2 with 4 strips, calculate the left-endpoint rectangle estimate.', 1.75, 'Width=0.5; left heights 0,0.25,1,2.25; area=0.5(3.5)=1.75.', 0.001, '1.75', 'Use left endpoints 0,0.5,1,1.5.'],
        ['For y=x^2 from x=0 to x=2 with 4 strips, calculate the right-endpoint rectangle estimate.', 3.75, 'Width=0.5; right heights 0.25,1,2.25,4; area=0.5(7.5)=3.75.', 0.001, '3.75', 'Use right endpoints 0.5,1,1.5,2.']
      ],
      choice: ['For a decreasing function, what type of estimate do right-endpoint rectangles give?', ['Overestimate', 'Underestimate', 'Exact area', 'Cannot be an estimate'], 1, 'For a decreasing function the right endpoint is the lowest point on each strip, so right rectangles lie below the curve and give an underestimate.'],
      written: {
        p: 'Explain how to estimate the area under a curve using rectangles, and when the estimate is an overestimate.',
        kp: [
          ['split interval into equal strips', ['divide', 'strips', 'width', '(b-a)/n', 'equal width']],
          ['height is function value at an endpoint', ['height', 'f(x)', 'endpoint', 'left', 'right']],
          ['sum width times heights', ['sum', 'add', 'width times height', 'total area']],
          ['increasing right / decreasing left gives overestimate', ['increasing', 'decreasing', 'right endpoint', 'overestimate', 'above the curve']]
        ],
        min: 3,
        model: 'Split the interval into equal strips of width (b-a)/n. On each strip use a rectangle whose height is f(x) at the left or right endpoint, then add width times height for all strips. For an increasing curve, right endpoints give an overestimate; for a decreasing curve, left endpoints give an overestimate, because those rectangles lie above the curve.',
        w: 'Cover strip width, height, summing, and one clear overestimate condition.',
        h: 'Sketch an increasing curve: right rectangles stick above it.'
      }
    },
    {
      id: 'trapezium-rule', sec: 'numerical', sp: 'NM7', diff: 'core',
      title: 'The trapezium rule',
      summary: 'Use the trapezium rule with a table of function values to estimate an area under a curve.',
      teach: 'The trapezium rule approximates each strip under a curve by a trapezium. For n equal strips of width h=(b-a)/n, with y-values y0, y1, ..., yn, the area is approximately h/2 [y0 + yn + 2(y1 + y2 + ... + y_(n-1))]. The first and last ordinates are counted once; all the interior ordinates are doubled. The rule is exact for straight lines and is more accurate when h is smaller.',
      examples: [
        'Use the trapezium rule for y=x^2 from x=0 to x=2 with 4 strips. Step 1 h=(2-0)/4=0.5. Step 2 y-values are 0, 0.25, 1, 2.25, 4. Step 3 area=0.5/2 [0+4+2(0.25+1+2.25)] =0.25[4+7]=2.75. The true area is 8/3=2.667 to 3 d.p.',
        'For y=x^2 from 0 to 2 with 8 strips: Step 1 h=0.25. Step 2 interior y-values sum to 0.0625+0.25+0.5625+1+1.5625+2.25+3.0625=8.75. Step 3 area=0.25/2[0+4+2(8.75)] =0.125[21.5]=2.6875.'
      ],
      terms: [
        ['trapezium rule', 'A numerical method approximating the area under a curve with trapezia.'],
        ['ordinate', 'A y-value of the curve at one of the strip boundaries.'],
        ['strip width', 'The value h=(b-a)/n separating consecutive ordinates.'],
        ['h', 'The horizontal distance between consecutive x-values in the trapezium rule.']
      ],
      facts: [
        ['What is the trapezium rule formula for n strips of width h?', 'h/2[y0+yn+2(y1+...+yn-1)];h/2 times y0 plus yn plus twice interior', 'Area is approximately h/2 times [y0 + yn + 2(sum of interior y-values)].', 'First and last once, interior doubled.'],
        ['For the interval 0 to 2 with 4 strips, what is h?', '0.5', 'h=(2-0)/4=0.5.', 'Divide width by number of strips.'],
        ['For y=x^2 from 0 to 1 with 2 strips, what is the trapezium estimate?', '0.375', 'h=0.5; y-values 0, 0.25, 1; area=0.5/2[0+1+2(0.25)]=0.25(1.5)=0.375.', 'Use y0=0, y1=0.25, y2=1.'],
        ['Is the trapezium rule exact for a straight-line graph?', 'yes;exact', 'Every trapezium matches the straight line exactly, so the rule gives the exact area.', 'Think of a trapezium under a straight line.']
      ],
      calcs: [
        ['Use the trapezium rule for y=x^2 from x=0 to x=2 with 4 strips. Calculate the estimate.', 2.75, 'h=0.5; y=0,0.25,1,2.25,4; area=0.5/2[0+4+2(3.5)]=0.25(11)=2.75.', 0.001, '2.75', 'Remember to double the interior y-values.'],
        ['Use the trapezium rule for y=x^2 from x=0 to x=2 with 8 strips. Calculate the estimate.', 2.6875, 'h=0.25; interior y-values sum to 8.75; area=0.25/2[0+4+2(8.75)]=0.125(21.5)=2.6875.', 0.0001, '2.6875', 'Use h=0.25 and sum the seven interior y-values.']
      ],
      choice: ['Using the trapezium rule with 4 strips for y=x^2 on [0,2], which calculation is correct?', ['0.5[0+4+2(0.25+1+2.25)]', '0.25[0+4+2(0.25+1+2.25)]', '0.5/2[0+4+0.25+1+2.25]', '0.25[0+4+0.25+1+2.25]'], 1, 'h=0.5 so h/2=0.25, and the interior values are doubled: 0.25[0+4+2(0.25+1+2.25)].'],
      written: {
        p: 'Write down the trapezium rule and explain how to apply it to a table of y-values.',
        kp: [
          ['formula h/2 times endpoints plus twice interior', ['h/2', 'y0', 'yn', 'twice', 'double', 'interior']],
          ['find h by dividing interval width by n', ['h=(b-a)/n', 'width', 'number of strips', 'divide']],
          ['make a table of y-values at equal x steps', ['table', 'y-values', 'ordinates', 'equal', 'substitute']],
          ['add correctly and state estimate', ['add', 'sum', 'estimate', 'area']]
        ],
        min: 3,
        model: 'Use area ≈ h/2 [y0 + yn + 2(y1 + ... + y_(n-1))], where h=(b-a)/n. Make a table of y-values at equally spaced x-values, double every interior y-value, add the two end values once, multiply by h/2 and state the estimated area.',
        w: 'Include the formula, h, a table of values and the final addition.',
        h: 'Write h/2 outside a bracket; double the middle y-values.'
      }
    },
    {
      id: 'over-under-estimate', sec: 'numerical', sp: 'NM8', diff: 'core',
      title: 'Overestimates and underestimates with trapezia',
      summary: 'Decide whether a trapezium estimate is too high or too low from the curvature of the graph.',
      teach: 'A trapezium uses a straight chord between two points on a curve. If the curve is convex (it bends upwards, so chords lie above it), the trapezium rule gives an overestimate. If the curve is concave (it bends downwards, so chords lie below it), the rule gives an underestimate. For y=x^2, the curve is convex, so the trapezium estimate on [0, 2] is greater than the true area 8/3. You can check the sign of an error by comparing the estimate with the exact area or by sketching the curve.',
      examples: [
        'For y=x^2 on [0,2], the curve bends upwards. Step 1 the chord joining two points lies above the curve. Step 2 each trapezium is bigger than the true strip area. Step 3 the estimate 2.75 is an overestimate of the true area 8/3=2.6667.',
        'For y=sqrt(x) on [0,1], the curve bends downwards. Step 1 a chord lies below the curve. Step 2 with 2 strips, h=0.5, y=0, 0.7071, 1, estimate=0.25[0+1+2(0.7071)]=0.6036 to 4 d.p. Step 3 the true area is 2/3=0.6667, so 0.6036 is an underestimate.'
      ],
      terms: [
        ['convex', 'A curve that bends upwards, so chords between points lie above the curve.'],
        ['concave', 'A curve that bends downwards, so chords between points lie below the curve.'],
        ['overestimate', 'An estimate that is higher than the true value.'],
        ['underestimate', 'An estimate that is lower than the true value.']
      ],
      facts: [
        ['For a convex curve, is the trapezium rule an overestimate or underestimate?', 'overestimate;over', 'Chords lie above a convex curve, so each trapezium is larger than the area under the curve.', 'Think of y=x^2 bending upwards.'],
        ['For a concave curve, is the trapezium rule an overestimate or underestimate?', 'underestimate;under', 'Chords lie below a concave curve, so each trapezium is smaller than the area under the curve.', 'Think of y=sqrt(x) bending downwards.'],
        ['Is y=x^2 convex or concave on [0, 2]?', 'convex;bends upwards', 'y=x^2 curves upwards, so it is convex and chord lines lie above it.', 'Consider the shape of the parabola.'],
        ['For y=x^2 on [0,2], the trapezium estimate with 4 strips is 2.75 and the true area is 8/3. Is 2.75 an overestimate or underestimate?', 'overestimate;over', '2.75 is greater than 8/3=2.6667, so it is an overestimate, as expected for a convex curve.', 'Compare 2.75 with 2.667.']
      ],
      calcs: [
        ['For y=x^2 on [0,2], calculate the trapezium estimate with 4 strips.', 2.75, 'h=0.5; area=0.25[0+4+2(0.25+1+2.25)]=2.75.', 0.001, '2.75', 'Use the rule with h=0.5.'],
        ['For y=x^2 on [0,2], the trapezium estimate with 4 strips is 2.75 and the true area is 8/3. Calculate the overestimate, 2.75-8/3, to 4 decimal places.', 0.0833, '2.75-8/3=2.75-2.666666...=0.083333...=0.0833 to 4 d.p.', 0.00005, '0.0833', 'Subtract 2.666667 from 2.75.']
      ],
      choice: ['For which curve is the trapezium rule guaranteed to give an underestimate?', ['y=x^2 on [0,2]', 'y=x^3 on [0,2]', 'y=sqrt(x) on [0,1]', 'y=2^x on [0,1]'], 2, 'y=sqrt(x) bends downwards (concave), so chords lie below the curve and the trapezium estimate is an underestimate.'],
      written: {
        p: 'Explain how the shape of a curve tells you whether the trapezium rule gives an overestimate or an underestimate.',
        kp: [
          ['trapezium uses chords', ['chord', 'straight line', 'trapezium']],
          ['convex chords above gives overestimate', ['convex', 'bends upwards', 'above the curve', 'overestimate']],
          ['concave chords below gives underestimate', ['concave', 'bends downwards', 'below the curve', 'underestimate']],
          ['example or comparison with true area', ['y=x^2', 'y=sqrt', 'example', 'true area']]
        ],
        min: 3,
        model: 'The trapezium rule joins points with straight chords. For a convex curve that bends upwards, chords lie above the curve, so the estimate is an overestimate; y=x^2 gives 2.75 compared with the true 8/3. For a concave curve that bends downwards, chords lie below the curve, so the estimate is an underestimate, as with y=sqrt(x).',
        w: 'Mention chords, convex/over, concave/under and a supporting example.',
        h: 'Sketch y=x^2 and y=sqrt(x), then draw a chord on each.'
      }
    },
    {
      id: 'improving-trapezium', sec: 'numerical', sp: 'NM8', diff: 'stretch',
      title: 'Improving a trapezium estimate',
      summary: 'Use more strips and extrapolation to improve an estimate of an area.',
      teach: 'For a smooth curve, halving h (doubling the number of strips) usually reduces the trapezium error. Because the trapezium error is approximately proportional to h^2, halving h reduces the error by a factor of about 4. With estimates T_h and T_(h/2), the extrapolated estimate (4T_(h/2)-T_h)/3 often gives a much better value. For y=x^2 on [0,2], T_4=2.75 and T_8=2.6875, so the extrapolated value is (4(2.6875)-2.75)/3=2.6667, very close to 8/3.',
      examples: [
        'For y=x^2 on [0,2]: Step 1 4 strips give T4=2.75. Step 2 8 strips give T8=2.6875. Step 3 the extrapolated estimate is (4T8-T4)/3=(10.75-2.75)/3=8/3=2.6667 to 4 d.p.',
        'For y=x^2 on [0,2], compare errors. Step 1 T4-8/3=0.08333 to 5 d.p. Step 2 T8-8/3=0.02083 to 5 d.p. Step 3 the error fell by a factor of about 4 when h was halved, which is the expected pattern for a smooth curve.'
      ],
      terms: [
        ['extrapolation', 'Using a pattern in successive estimates to calculate a better estimate.'],
        ['number of strips', 'The value n in h=(b-a)/n; doubling n halves h.'],
        ['error', 'The difference between an estimate and the true value.'],
        ['converge', 'To get closer to a limiting value as the method is refined.']
      ],
      facts: [
        ['When the number of strips doubles, what happens to h?', 'halves;half;divides by 2', 'h=(b-a)/n, so doubling n halves h.', 'Use the formula for h.'],
        ['For y=x^2 on [0,2], T4=2.75 and T8=2.6875. Which estimate is closer to the true area?', 'T8;2.6875;8 strips;the 8-strip estimate', 'The true area is 8/3=2.6667, and 2.6875 is closer than 2.75.', 'Compare both with 2.6667.'],
        ['What formula combines T4 and T8 to give an improved estimate?', '(4T8-T4)/3;(4T8 - T4)/3;four times T8 minus T4 all over 3', 'For errors proportional to h^2, extrapolation gives (4T_(h/2)-T_h)/3.', 'Four times the finer estimate minus the coarser one, divided by 3.'],
        ['For y=x^2 on [0,2], what is the exact area?', '8/3;2.6667;2.667', 'The integral of x^2 from 0 to 2 is [x^3/3]_0^2=8/3.', 'Integrate x^2 and substitute limits.']
      ],
      calcs: [
        ['For y=x^2 on [0,2], calculate the trapezium estimate T8 with 8 strips.', 2.6875, 'h=0.25; interior sum=8.75; T8=0.25/2[0+4+2(8.75)]=2.6875.', 0.0001, '2.6875', 'Use 8 strips, h=0.25.'],
        ['For y=x^2 on [0,1], T4=0.34375 and T8=0.3359375. Use (4T8-T4)/3 to calculate the improved estimate to 4 decimal places.', 0.3333, '(4(0.3359375)-0.34375)/3=(1.34375-0.34375)/3=1/3=0.333333..., which is 0.3333 to 4 d.p.', 0.00005, '0.3333', 'Multiply 0.3359375 by 4, subtract 0.34375, then divide by 3.']
      ],
      choice: ['For y=x^2 on [0,2], T4=2.75 and T8=2.6875. What is the extrapolated estimate (4T8-T4)/3?', ['2.75', '2.6875', '2.6667', '2.5'], 2, '(4(2.6875)-2.75)/3=(10.75-2.75)/3=8/3=2.6667 to 4 d.p.'],
      written: {
        p: 'Explain how increasing the number of strips improves a trapezium estimate, and how two estimates can be combined to improve it further.',
        kp: [
          ['more strips means smaller h', ['more strips', 'smaller h', 'halves h', 'doubling n', 'narrower']],
          ['error reduces, about factor 4 when h halves', ['factor of 4', 'quarter', 'four times smaller', 'h^2', 'reduces']],
          ['use formula (4T8-T4)/3', ['(4T8-T4)/3', '4T8', 'extrapolat', 'combine']],
          ['result closer to true area', ['closer', 'better', '8/3', '2.6667', 'improved']]
        ],
        min: 3,
        model: 'Increasing the number of strips makes h smaller, so the trapezia fit the curve better and the error falls; for a smooth curve halving h reduces the error by about a factor of 4. Combining a coarser estimate T4 and a finer estimate T8 with (4T8-T4)/3 extrapolates to a value much closer to the true area, such as 2.6667 for y=x^2 on [0,2].',
        w: 'Mention smaller h, reduced error, the extrapolation formula and the improvement.',
        h: 'Think of T4 and T8 for y=x^2 and the formula with 4T8 minus T4.'
      }
    },
    {
      id: 'numerical-context', sec: 'numerical', sp: 'NM9', diff: 'stretch',
      title: 'Numerical methods in context',
      summary: 'Choose and apply chord, sign-change, iteration and trapezium methods in real modelling problems.',
      teach: 'In context, choose the numerical method that matches the quantity you need. A chord on a displacement-time graph estimates velocity (the gradient). A trapezium rule on a speed-time graph estimates distance travelled (the area). A change of sign or iteration finds a time or input when an equation is satisfied. State units, show the numerical substitution and comment on whether the estimate is realistic.',
      examples: [
        'A particle has displacement s=t^3-3t metres at time t seconds. Step 1 estimate velocity at t=2 using the chord from t=2 to t=2.1. Step 2 s(2)=2 and s(2.1)=2.961. Step 3 velocity ≈ (2.961-2)/(2.1-2)=9.61 m/s. The true velocity at t=2 is ds/dt=3(2)^2-3=9 m/s, so the chord overestimates slightly.',
        'A speed-time graph has v=0.5t^2+1 m/s for 0≤t≤4. Step 1 use 4 strips, h=1, v-values 1, 1.5, 3, 5.5, 9. Step 2 distance ≈ 1/2[1+9+2(1.5+3+5.5)] =0.5[10+20]=15 m. The true distance is 44/3≈14.67 m, so 15 m is a slight overestimate.'
      ],
      terms: [
        ['numerical model', 'A calculation that approximates a real quantity using a numerical method.'],
        ['rate of change', 'How quickly one quantity changes with another, such as velocity from displacement.'],
        ['displacement', 'Distance moved in a specified direction; its gradient with respect to time is velocity.'],
        ['trapezium estimate', 'An approximation to an area, such as distance from a speed-time graph.']
      ],
      facts: [
        ['What does the gradient of a displacement-time graph estimate?', 'velocity;speed;rate of change of displacement', 'Velocity is the rate of change of displacement with time, so a chord gradient estimates it.', 'Displacement divided by time gives speed or velocity.'],
        ['What does the area under a speed-time graph estimate?', 'distance;distance travelled;displacement', 'Speed multiplied by time gives distance, so the area under a speed-time graph estimates distance.', 'Think of speed × time.'],
        ['What numerical method finds a time when a quantity reaches a target value?', 'change of sign;iteration;root finding;bisection', 'Writing target minus current value as f(t)=0 turns the problem into finding a root by change of sign or iteration.', 'Set up an equation equal to zero.'],
        ['For s=t^3-3t, what is s(2.1) to 3 decimal places?', '2.961', 's(2.1)=2.1^3-3(2.1)=9.261-6.3=2.961.', 'Use 2.1^3=9.261.']
      ],
      calcs: [
        ['A particle has displacement s=t^3-3t metres. Use the chord from t=2 to t=2.1 to estimate velocity at t=2 in m/s.', 9.61, 's(2)=2 and s(2.1)=2.961; velocity ≈ (2.961-2)/(2.1-2)=9.61 m/s.', 0.001, '9.61', 'Find s(2) and s(2.1), then divide by 0.1.'],
        ['A speed-time graph has v=0.5t^2+1 m/s for 0≤t≤4. Use the trapezium rule with 4 strips to estimate distance in m.', 15, 'h=1; v=1,1.5,3,5.5,9; distance ≈ 1/2[1+9+2(1.5+3+5.5)]=15 m.', 0.001, '15', 'Use the trapezium rule on the five v-values.']
      ],
      choice: ['Which numerical method is most suitable for estimating instantaneous velocity from a displacement-time graph?', ['Trapezium rule on the graph', 'Gradient of a chord close to the point', 'Change of sign on the graph', 'Sum of rectangular strips'], 1, 'Velocity is the gradient of displacement with time, so a chord gradient close to the point estimates instantaneous velocity.'],
      written: {
        p: 'Describe how numerical methods can be used to estimate velocity and distance from motion graphs, and give one limitation of these estimates.',
        kp: [
          ['chord gradient estimates velocity', ['chord', 'gradient', 'slope', 'displacement-time']],
          ['trapezium area estimates distance', ['trapezium', 'area', 'speed-time', 'distance']],
          ['state units and numerical substitution', ['m/s', 'metres', 'units', 'substitute', 'table']],
          ['estimate is approximate / limit', ['approximate', 'estimate', 'not exact', 'chord', 'curve', 'more strips']]
        ],
        min: 3,
        model: 'A chord close to a point on a displacement-time graph gives an approximate gradient, so it estimates velocity in m/s. A trapezium rule on a speed-time graph approximates the area under the curve, estimating distance in metres. Both are estimates: a chord is only close to the tangent, and trapezia only approximate the curve; more strips usually improve the area estimate.',
        w: 'Mention chord/gradient for velocity, trapezium/area for distance, units and a limitation.',
        h: 'Think gradient for velocity and area for distance; both are approximations.'
      }
    },
    {
      id: 'exponential-graph', sec: 'exponentials', sp: 'EL1', diff: 'foundation',
      title: 'Graphs of exponential functions',
      summary: 'Recognise and sketch y=a^x for a>1 and 0<a<1, including intercepts and asymptotes.',
      teach: 'An exponential function has the variable in the power, such as y=a^x where a>0 and a≠1. Every graph y=a^x passes through (0, 1), because a^0=1. If a>1 the graph rises from left to right and is called growth; if 0<a<1 the graph falls and is called decay. The x-axis y=0 is a horizontal asymptote: the graph gets arbitrarily close to it but never touches it. For y=k a^x, the graph passes through (0, k).',
      examples: [
        'Sketch y=2^x. Step 1 plot (0,1), (1,2), (2,4), (3,8) and (-1,0.5). Step 2 join with a smooth curve that rises faster and faster. Step 3 the graph approaches y=0 as x becomes very negative and has y-intercept 1.',
        'Compare y=3*2^x with y=2^x. Step 1 both pass through the y-axis at k times the original height: (0,1) becomes (0,3). Step 2 every y-value is multiplied by 3, so y=6 at x=1, y=12 at x=2. Step 3 the horizontal asymptote stays y=0.'
      ],
      terms: [
        ['exponential function', 'A function with the variable in the power, such as y=a^x for a>0.'],
        ['asymptote', 'A line that a graph gets arbitrarily close to but does not cross.'],
        ['growth', 'Exponential increase when the base a is greater than 1.'],
        ['decay', 'Exponential decrease when the base a is between 0 and 1.']
      ],
      facts: [
        ['Which point does every graph y=a^x pass through?', '(0,1);0,1;x=0 y=1', 'a^0=1 for every positive base a, so the y-intercept is 1.', 'Substitute x=0.'],
        ['What is the y-intercept of y=5*3^x?', '5;at (0,5);(0,5)', 'At x=0, y=5*3^0=5.', 'Substitute x=0 and use 3^0=1.'],
        ['If 0<a<1, is the graph y=a^x increasing or decreasing?', 'decreasing;decay;falls', 'A base between 0 and 1 makes each increase in x multiply by a factor smaller than 1, so the graph falls.', 'Try a=0.5 and see what happens as x increases.'],
        ['What happens to y=2^x as x becomes very negative?', 'tends to 0;approaches 0;becomes close to 0', '2^x=1/2^(-x), which gets small, so the graph approaches the asymptote y=0.', 'Think of 2^-10 = 1/1024.']
      ],
      calcs: [
        ['Without a calculator, evaluate 2^5.', 32, '2^5=2*2*2*2*2=32.', 0.001, '32', 'Multiply five 2s.'],
        ['Evaluate 3*2^4.', 48, '2^4=16, so 3*16=48.', 0.001, '48', 'Work out 2^4 first.']
      ],
      choice: ['Which function has a decreasing graph as x increases?', ['y=4^x', 'y=(1/3)^x', 'y=2*3^x', 'y=x^3 for x>0'], 1, 'For y=(1/3)^x the base 1/3 lies between 0 and 1, so the graph decreases as x increases.'],
      written: {
        p: 'Describe the key features of the graph of y=a^x for a>1, and how the graph of y=k a^x differs.',
        kp: [
          ['passes through (0,1) for y=a^x', ['(0,1)', 'y-intercept 1', 'crosses at 1']],
          ['increasing for a>1', ['increasing', 'rises', 'growth', 'goes up']],
          ['asymptote y=0', ['asymptote', 'y=0', 'x-axis', 'approaches 0']],
          ['y=k a^x has y-intercept k', ['y-intercept k', '(0,k)', 'multiplied by k', 'vertical stretch factor k']]
        ],
        min: 3,
        model: 'For a>1, y=a^x is an increasing growth curve that passes through (0,1), with the x-axis y=0 as a horizontal asymptote. For y=k a^x every y-value is multiplied by k, so the graph has the same shape and asymptote but passes through (0,k).',
        w: 'Include (0,1), increasing/growth, asymptote y=0 and the effect of k.',
        h: 'Sketch y=2^x and then stretch it vertically to multiply every y-value by k.'
      }
    },
    {
      id: 'exponential-transformations', sec: 'exponentials', sp: 'EL1', diff: 'core',
      title: 'Combining k and a in y=k a^x',
      summary: 'Interpret the initial value k and growth factor a, and evaluate exponential models.',
      teach: 'In y=k a^x, k is the value when x=0 and a is the multiplier for each increase of 1 in x. The graph is a vertical stretch of y=a^x by factor k, with horizontal asymptote y=0. Increasing k moves the graph away from the x-axis (or squashes it if 0<k<1). Changing a changes how quickly the values grow or decay. In models, k is the initial value and a is the one-step growth or decay factor.',
      examples: [
        'For y=3*2^x: Step 1 at x=0 y=3 like y=2^x multiplied by 3. Step 2 at x=1 y=6, x=2 y=12, x=3 y=24. Step 3 each step doubles the previous value, so the multiplier is 2.',
        'For y=2*5^x: Step 1 y(0)=2. Step 2 y(1)=10 and y(2)=50. Step 3 the ratio y(2)/y(1)=5 shows the common multiplier is 5.'
      ],
      terms: [
        ['vertical stretch', 'Scaling every y-value of a graph by the same factor.'],
        ['growth factor', 'The multiplier a in y=k a^x when a>1; each unit step multiplies y by a.'],
        ['y-intercept', 'The point where a graph crosses the y-axis, found by setting x=0.'],
        ['scale factor', 'The constant k by which the graph of y=a^x is stretched vertically.']
      ],
      facts: [
        ['What is the y-intercept of y=k a^x?', 'k;(0,k);at (0,k)', 'At x=0, y=k*a^0=k.', 'Set x=0.'],
        ['For y=4*2^x, what is y when x=3?', '32', 'y=4*2^3=4*8=32.', 'Compute 2^3 first.'],
        ['For y=5*3^x, by what factor does y multiply when x increases by 1?', '3;three', 'Each increase of 1 in x multiplies by the base a=3.', 'Look at the base of the power.'],
        ['Is 2^(x+1) equal to 2*2^x or 2+2^x?', '2*2^x;2 times 2^x', '2^(x+1)=2^x*2^1=2*2^x by the index law.', 'Use a^(m+n)=a^m a^n.']
      ],
      calcs: [
        ['For y=5*2^x, calculate y when x=3.', 40, 'y=5*2^3=5*8=40.', 0.001, '40', 'Work out 2^3=8 first.'],
        ['For y=0.5*4^x, calculate y when x=2.', 8, 'y=0.5*4^2=0.5*16=8.', 0.001, '8', 'Work out 4^2=16 first.']
      ],
      choice: ['How is the graph of y=3*2^x related to the graph of y=2^x?', ['Shifted 3 units up', 'Stretched vertically by factor 3', 'Shifted 3 units right', 'Stretched horizontally by factor 3'], 1, 'Multiplying the whole function by 3 multiplies every y-value by 3, a vertical stretch with factor 3.'],
      written: {
        p: 'Explain the roles of k and a in the exponential model y=k a^x.',
        kp: [
          ['k is initial value and y-intercept', ['initial value', 'y-intercept', 'when x=0', '(0,k)', 'starting value']],
          ['a is multiplier for each unit step', ['multiplier', 'each unit', 'one-step', 'growth factor', 'decay factor', 'base']],
          ['a>1 growth / 0<a<1 decay', ['growth', 'decay', 'greater than 1', 'between 0 and 1']],
          ['k scales graph vertically', ['vertical stretch', 'stretch', 'scale', 'multiply every y']]
        ],
        min: 3,
        model: 'k is the initial value, equal to the y-intercept (0,k), and it stretches the graph vertically. a is the multiplier for each increase of 1 in x. If a>1 the model shows growth; if 0<a<1 it shows decay. Changing k scales every y-value by k.',
        w: 'Cover initial value, multiplier, growth/decay and vertical scaling.',
        h: 'Set x=0 to see k; look at the base a for the repeated multiplier.'
      }
    },
    {
      id: 'log-inverse', sec: 'exponentials', sp: 'EL2', diff: 'foundation',
      title: 'Logarithms as the inverse of exponentials',
      summary: 'Use log_a x = y as the inverse statement of a^y = x and evaluate simple logarithms.',
      teach: 'The logarithm to base a is the inverse of the exponential function: log_a x = y means exactly the same as a^y = x. The base a must be positive and not 1, and x must be positive. Useful values follow straight from the definition: log_a a=1, log_a 1=0, log_a(a^n)=n and log_a(1/a)=-1. To evaluate a logarithm, ask: to what power must I raise the base to get this number?',
      examples: [
        'Evaluate log_2 8. Step 1 ask 2 to what power gives 8? Step 2 because 2^3=8, log_2 8=3.',
        'Evaluate log_3(1/9). Step 1 write 1/9=3^-2. Step 2 since 3^-2=1/9, log_3(1/9)=-2. Check: log_a 1=0 and log_a a=1 are special cases.'
      ],
      terms: [
        ['logarithm', 'The power to which a base must be raised to produce a given number.'],
        ['base', 'The number a in log_a x that is raised to a power.'],
        ['argument', 'The number x inside a logarithm, which must be positive.'],
        ['inverse function', 'A function that reverses another; log_a x reverses a^x.']
      ],
      facts: [
        ['What is log_2 16?', '4', '2^4=16, so log_2 16=4.', 'Ask 2 to what power gives 16.'],
        ['What is log_3 27?', '3', '3^3=27, so log_3 27=3.', 'Ask 3 to what power gives 27.'],
        ['What is log_a 1 for any valid base a?', '0;zero', 'a^0=1 for any nonzero base, so log_a 1=0.', 'What power of a gives 1?'],
        ['What is log_4 2?', '1/2;0.5', '4^(1/2)=2, so log_4 2=1/2.', 'The square root of 4 is 2.']
      ],
      calcs: [
        ['Evaluate log_2 32.', 5, '2^5=32, so log_2 32=5.', 0.001, '5', 'Find the power of 2 that gives 32.'],
        ['Evaluate log_10 0.01.', -2, '0.01=10^-2, so log_10 0.01=-2.', 0.001, '-2', 'Write 0.01 as a power of 10.']
      ],
      choice: ['What is log_3 81?', ['3', '4', '9', '27'], 1, '3^4=81, so log_3 81=4.'],
      written: {
        p: 'Explain the meaning of log_a x and state the values of log_a a, log_a 1 and the restriction on x.',
        kp: [
          ['log_a x is power giving x', ['power', 'exponent', 'a^y=x', 'raise the base']],
          ['log_a a = 1', ['log_a a = 1', 'log_a a=1', 'equals 1', 'a to power 1']],
          ['log_a 1 = 0', ['log_a 1 = 0', 'log_a 1=0', 'equals 0', 'a to power 0']],
          ['x must be positive', ['x positive', 'x>0', 'greater than 0', 'argument positive', 'cannot be zero or negative']]
        ],
        min: 3,
        model: 'log_a x is the power y such that a^y=x, so log_a x is the inverse of a^x. log_a a=1 because a^1=a, and log_a 1=0 because a^0=1. The argument x must be positive, since a positive base raised to any real power is positive.',
        w: 'Give the power definition, both special values and the positivity restriction.',
        h: 'Say "the power of a that gives x"; test a^1 and a^0.'
      }
    },
    {
      id: 'log-laws', sec: 'exponentials', sp: 'EL3', diff: 'core',
      title: 'Laws of logarithms',
      summary: 'Use the product, quotient and power laws to combine and simplify logarithms.',
      teach: 'The laws of logarithms follow from the laws of indices. For positive x, y and base a>0, a≠1: log_a(xy)=log_a x+log_a y; log_a(x/y)=log_a x-log_a y; and log_a(x^n)=n log_a x. Also log_a(1/x)=-log_a x. These laws let you combine several logs into one, split a logarithm into parts, or bring down a power. They only apply when every logarithm has the same base and every argument is positive.',
      examples: [
        'Simplify log_2 8+log_2 4. Step 1 use the product law: log_2(8*4)=log_2 32. Step 2 2^5=32, so the value is 5. Check directly: 3+2=5.',
        'Simplify 2 log_3 4. Step 1 use the power law: log_3(4^2)=log_3 16. Step 2 16=3^? not a simple integer, but the expression is log_3 16. If instead log_3 9^2, then 2 log_3 9=2*2=4.'
      ],
      terms: [
        ['product law', 'log_a(xy)=log_a x+log_a y; logs add when arguments multiply.'],
        ['quotient law', 'log_a(x/y)=log_a x-log_a y; logs subtract when arguments divide.'],
        ['power law', 'log_a(x^n)=n log_a x; a power in the argument comes to the front.'],
        ['logarithmic form', 'An expression written using logs to one base; it is easier to combine with log laws.']
      ],
      facts: [
        ['What is log_2 8+log_2 4?', '5', 'log_2 8=3 and log_2 4=2, so sum=5, also log_2 32.', 'Evaluate each log separately.'],
        ['What is log_10 1000?', '3', '10^3=1000, so log_10 1000=3.', 'Count the zeros in 1000.'],
        ['Complete the law: log_a(x^n)=?', 'n log_a x;nloga x', 'A power inside the log comes to the front as a multiplier.', 'Bring the exponent to the front.'],
        ['What is log_2 16-log_2 2?', '3', 'log_2 16=4 and log_2 2=1, so the difference is 3.', 'Evaluate the two logs and subtract.']
      ],
      calcs: [
        ['Evaluate log_3 27+log_3 9.', 5, 'log_3 27=3 and log_3 9=2, so sum=5.', 0.001, '5', 'Evaluate each log separately.'],
        ['Evaluate log_2(8^4).', 12, 'log_2(8^4)=4 log_2 8=4*3=12.', 0.001, '12', 'Use the power law and log_2 8=3.']
      ],
      choice: ['What is log_2 12-log_2 3?', ['2', '4', '9', 'log_2 9'], 0, 'By the quotient law log_2 12-log_2 3=log_2(12/3)=log_2 4=2.'],
      written: {
        p: 'State the three laws of logarithms and use them to simplify log_2 12-log_2 3.',
        kp: [
          ['product law', ['log_a(xy)', 'add', 'product', 'log_a x + log_a y']],
          ['quotient law', ['log_a(x/y)', 'subtract', 'quotient', 'log_a x - log_a y']],
          ['power law', ['log_a(x^n)', 'n log_a x', 'power', 'bring down']],
          ['simplify to 2', ['log_2 4', '2', '12/3']]
        ],
        min: 3,
        model: 'The laws are log_a(xy)=log_a x+log_a y, log_a(x/y)=log_a x-log_a y and log_a(x^n)=n log_a x. Using the quotient law, log_2 12-log_2 3=log_2(12/3)=log_2 4=2.',
        w: 'Give all three laws correctly and apply the quotient law to get log_2 4=2.',
        h: 'Think add for multiply, subtract for divide, multiply for a power.'
      }
    },
    {
      id: 'log-equations', sec: 'exponentials', sp: 'EL3', diff: 'stretch',
      title: 'Solving equations with logarithms',
      summary: 'Combine logarithms, rewrite in exponential form and reject values outside the domain.',
      teach: 'To solve a log equation, first make sure every log is defined: each argument must be positive. Use log laws to combine logs, then rewrite log_a X = b as X=a^b and solve the resulting equation. Always check each candidate in the original equation. A value that makes an argument zero or negative is not a solution, even if it satisfies the rearranged polynomial equation.',
      examples: [
        'Solve log_2 x+log_2(x-3)=2. Step 1 domain requires x>3. Step 2 combine: log_2[x(x-3)]=2, so x(x-3)=2^2=4. Step 3 x^2-3x-4=0 gives (x-4)(x+1)=0, so x=4 or x=-1. Step 4 reject x=-1 because log_2(x-3)=log_2(-4) is undefined. Only x=4 satisfies x>3.',
        'Solve log_3(2x+1)=2. Step 1 rewrite in exponential form: 2x+1=3^2=9. Step 2 solve 2x=8 so x=4. Step 3 check: 2(4)+1=9>0, so x=4 is valid.'
      ],
      terms: [
        ['extraneous solution', 'A value produced by solving an equation that does not satisfy the original equation.'],
        ['domain', 'The set of values for which an expression is defined; for log_a x, x>0.'],
        ['exponential form', 'The equivalent equation a^b=X for log_a X=b.'],
        ['combine logarithms', 'Use log laws to write a sum or difference of logs as one logarithm.']
      ],
      facts: [
        ['Rewrite log_a x=b in exponential form.', 'x=a^b;x = a^b;a^b', 'The definition of logarithm says log_a x=b means a^b=x.', 'Raise the base to the power b.'],
        ['What restriction must x satisfy for log_2(x-3) to be defined?', 'x>3;x greater than 3;x-3>0', 'The argument x-3 must be positive, so x>3.', 'Set the argument greater than zero.'],
        ['Solve log_3(2x+1)=2.', '4;x=4', '2x+1=3^2=9, so 2x=8 and x=4.', 'Write 2x+1=9.'],
        ['Why is x=-1 rejected in log_2 x+log_2(x-3)=2?', 'log of negative;argument negative;not in domain;x must be positive', 'At x=-1 the arguments x and x-3 are negative or zero, so the logs are undefined.', 'Substitute x=-1 into the original logs.']
      ],
      calcs: [
        ['Solve log_3(2x+1)=2 for x.', 4, '2x+1=3^2=9, so 2x=8 and x=4.', 0.001, '4', 'Rewrite in exponential form first.'],
        ['Solve log_2(x+6)+log_2 x=4 for the valid value of x.', 2, 'Combine: log_2[x(x+6)]=4, so x^2+6x=16 and x^2+6x-16=0. Factor: (x+8)(x-2)=0, so x=-8 or x=2. Reject x=-8 because log_2 x is undefined; x=2 is valid.', 0.001, '2', 'Combine to log_2[x(x+6)]=4, then solve the quadratic.']
      ],
      choice: ['What is the solution set of log_2 x+log_2(x-3)=2?', ['{4, -1}', '{4}', '{4, 1}', '{-1}'], 1, 'x=4 and x=-1 come from x^2-3x-4=0, but x=-1 makes x-3=-4 negative, so only x=4 is valid.'],
      written: {
        p: 'Explain how to solve log_2 x+log_2(x-3)=2 and why one of the algebraic solutions is rejected.',
        kp: [
          ['domain x>3', ['x>3', 'x greater than 3', 'argument positive', 'x-3>0']],
          ['combine logs to log_2(x(x-3))=2', ['log_2', 'combine', 'x(x-3)', 'product law']],
          ['rewrite x(x-3)=4 and solve quadratic', ['x^2-3x-4=0', 'x(x-3)=4', '(x-4)(x+1)=0', 'quadratic']],
          ['reject -1 because log undefined, accept 4', ['reject', 'x=-1', 'undefined', 'negative', 'x=4']]
        ],
        min: 3,
        model: 'The domain needs x>3. Use the product law: log_2[x(x-3)]=2, so x(x-3)=4 and x^2-3x-4=0. Factorising gives (x-4)(x+1)=0, so x=4 or x=-1. Reject x=-1 because log_2 x and log_2(x-3) are undefined for negative arguments; the valid solution is x=4.',
        w: 'Show the domain, combining logs, the quadratic and the rejection of x=-1.',
        h: 'Before solving, note x>3; after solving, check both candidates in the original equation.'
      }
    },
    {
      id: 'reduction-exponential', sec: 'exponentials', sp: 'EL4', diff: 'core',
      title: 'Reducing y=k a^x to linear form',
      summary: 'Convert an exponential model to a straight line using log y and x.',
      teach: 'Starting with y=k a^x, take logarithms of both sides: log y=log k+log a^x=log k+x log a. This is the equation of a straight line Y=m x+c with Y=log y, gradient m=log a and intercept c=log k. Any base of log can be used, but base 10 is convenient on a calculator. So a graph of log y against x is a straight line for an exponential model, and it lets you estimate k and a.',
      examples: [
        'For y=5*2^x, take logarithms base 10: Step 1 log10 y=log10 5+log10(2^x). Step 2 use the power law: log10 y=log10 5+x log10 2. Step 3 this is a straight line with gradient log10 2≈0.3010 and intercept log10 5≈0.6990.',
        'For y=3*4^x: Step 1 log10 y=log10 3+x log10 4. Step 2 at x=0 log10 y=0.4771; at x=1 log10 y=1.0792. Step 3 the difference 0.6021 is log10 4, the gradient.'
      ],
      terms: [
        ['linear form', 'An equation that graphs as a straight line, such as Y=mX+c.'],
        ['log-linear graph', 'A graph with log y on the vertical axis and x on the horizontal axis.'],
        ['gradient', 'The slope of the line, equal to log a for y=k a^x.'],
        ['intercept', 'Where the line crosses the vertical axis, equal to log k for y=k a^x.']
      ],
      facts: [
        ['What linear equation is obtained by taking logs of y=k a^x?', 'log y=log k+x log a;log y = log k + x log a;log y=log k+ x log a', 'log(k a^x)=log k+log(a^x)=log k+x log a.', 'Use the product and power laws.'],
        ['On a graph of log y against x for y=k a^x, what is the gradient?', 'log a;loga;logarithm of a', 'The coefficient of x is log a, so the gradient is log a.', 'Compare with Y=mx+c.'],
        ['On a graph of log y against x for y=k a^x, what is the intercept?', 'log k;logk;logarithm of k', 'The constant term is log k, so the vertical intercept is log k.', 'Look at the constant term.'],
        ['Why is a graph of log y against x a straight line for y=k a^x?', 'log y=log k+x log a;equation is linear;constant gradient;log of power becomes product', 'Taking logs turns the power a^x into a linear term x log a.', 'Use the power law.']
      ],
      calcs: [
        ['For y=2*5^x, a graph of log10 y against x has gradient log10 5. Calculate log10 5 to 4 decimal places.', 0.6990, 'log10 5=0.698970..., which is 0.6990 to 4 d.p.', 0.00005, '0.6990', 'Use a calculator log10 key.'],
        ['For y=k a^x, a graph of log10 y against x has intercept 2. Calculate k.', 100, 'intercept=log10 k=2, so k=10^2=100.', 0.001, '100', 'Undo log10 by raising 10 to the intercept.']
      ],
      choice: ['For y=4*3^x, a graph of log y against x is a straight line. What is its gradient?', ['4', '3', 'log 4', 'log 3'], 3, 'Taking logs gives log y=log 4+x log 3, so the gradient is log 3.'],
      written: {
        p: 'Show how y=k a^x can be written in linear form, and state what the gradient and intercept represent.',
        kp: [
          ['take logs of both sides', ['take logs', 'log y', 'logarithm of both sides']],
          ['log y=log k+x log a', ['log y=log k+x log a', 'log k + x log a', 'log k + x', 'product law', 'power law']],
          ['gradient is log a', ['gradient', 'log a', 'slope']],
          ['intercept is log k', ['intercept', 'log k', 'vertical axis']]
        ],
        min: 3,
        model: 'Take logarithms of both sides of y=k a^x: log y=log k+log(a^x)=log k+x log a. This is Y=m x+c with Y=log y, gradient m=log a and intercept c=log k. So plotting log y against x gives a straight line with gradient log a and intercept log k.',
        w: 'Show the log step, the linear equation, gradient log a and intercept log k.',
        h: 'Use log(xy)=log x+log y and log(a^x)=x log a.'
      }
    },
    {
      id: 'reduction-power', sec: 'exponentials', sp: 'EL4', diff: 'core',
      title: 'Reducing y=k x^n to linear form',
      summary: 'Convert a power law to a straight line using log y against log x.',
      teach: 'For the power law y=k x^n, take logarithms of both sides: log y=log k+log(x^n)=log k+n log x. This is a straight line with Y=log y plotted against X=log x. The gradient is n, the power, and the intercept is log k. Do not plot log y against x for this model: the horizontal axis must also be a logarithm. Compare y=k a^x, where log y is plotted against x and the gradient is log a.',
      examples: [
        'For y=4x^3: Step 1 log10 y=log10 4+3 log10 x. Step 2 on a graph of log10 y against log10 x, the gradient is 3 and the intercept is log10 4≈0.6021. Step 3 double x: y multiplies by 2^3=8.',
        'For y=5x^2 at x=10: Step 1 y=5*100=500. Step 2 log10 500=log10 5+2 log10 10=0.6990+2=2.6990. Step 3 the power n=2 is the gradient on a log-log graph.'
      ],
      terms: [
        ['power law', 'A relationship y=k x^n in which y is proportional to a power of x.'],
        ['log-log graph', 'A graph with log y on the vertical axis and log x on the horizontal axis.'],
        ['gradient', 'The slope of the line, equal to n for a log-log plot of y=k x^n.'],
        ['intercept', 'Where the line crosses the vertical log y axis, equal to log k.']
      ],
      facts: [
        ['What linear equation is obtained by taking logs of y=k x^n?', 'log y=log k+n log x;log y = log k + n log x', 'log(k x^n)=log k+log(x^n)=log k+n log x.', 'Use the power law for log(x^n).'],
        ['On a log-log graph for y=k x^n, what is the gradient?', 'n;the power;exponent', 'The coefficient of log x is n, so the gradient is n.', 'Compare with Y=mX+c.'],
        ['On a log-log graph for y=k x^n, what is the intercept?', 'log k;logk;logarithm of k', 'The constant term is log k, so the vertical intercept is log k.', 'Set log x=0.'],
        ['For y=k x^n, what quantity is plotted on the horizontal axis for a straight-line graph?', 'log x;logarithm of x;logx', 'Both variables need logarithms, so plot log y against log x.', 'It is a log-log graph.']
      ],
      calcs: [
        ['For y=5x^2, calculate log10 y when x=10. Give your answer to 4 decimal places.', 2.6990, 'y=5*10^2=500 and log10 500=2.698970..., which is 2.6990 to 4 d.p.', 0.00005, '2.6990', 'First find y=500, then take log10.'],
        ['A graph of log y against log x for y=k x^n is a straight line with gradient 3.5. State n.', 3.5, 'For y=k x^n, the gradient of log y against log x is n, so n=3.5.', 0.001, '3.5', 'The gradient equals the power.']
      ],
      choice: ['Data that lie on a straight line when log y is plotted against log x are best modelled by which relationship?', ['y=k a^x', 'y=k x^n', 'y=k+x', 'y=k/x^2'], 1, 'A straight log-log graph means log y=log k+n log x, which is y=k x^n.'],
      written: {
        p: 'Show how to put y=k x^n into linear form and explain how to read n and k from the graph.',
        kp: [
          ['take logs', ['take logs', 'log both sides', 'log y']],
          ['log y=log k+n log x', ['log y=log k+n log x', 'log k + n log x', 'n log x']],
          ['plot log y against log x', ['log-log', 'log y against log x', 'plot log x', 'both logarithms']],
          ['gradient n and intercept log k', ['gradient n', 'gradient is n', 'intercept log k', 'n is the gradient', 'k=10']]
        ],
        min: 3,
        model: 'Taking logs of y=k x^n gives log y=log k+n log x. Plot log y against log x to get a straight line. Its gradient is n and its vertical intercept is log k, so k can be found by undoing the logarithm of the intercept.',
        w: 'Give the linear equation, the axes, and what gradient and intercept mean.',
        h: 'Unlike y=k a^x, both sides get logs, so the horizontal axis is log x.'
      }
    },
    {
      id: 'estimating-k-a', sec: 'exponentials', sp: 'EL5', diff: 'stretch',
      title: 'Estimating k and a from a log-linear graph',
      summary: 'Find k and a for y=k a^x from the intercept and gradient of log y against x.',
      teach: 'When a graph of log10 y against x is a straight line, the model is y=k a^x. The intercept c is log10 k, so k=10^c. The gradient m is log10 a, so a=10^m. If the intercept is not on the axis, calculate the gradient from two points on the line, then use one point to find the intercept. Always check your values by substituting a data point.',
      examples: [
        'A line on log10 y against x passes through (0, 0.6990) and (2, 1.3010). Step 1 gradient=(1.3010-0.6990)/2=0.6020/2=0.3010. Step 2 a=10^0.3010≈2.00. Step 3 intercept 0.6990 gives k=10^0.6990≈5.00. The model is y=5*2^x.',
        'A log-linear line has gradient 0.4771 and passes through (1, 1.0792). Step 1 a=10^0.4771≈3.00. Step 2 using Y=log10 k+x log10 a: 1.0792=log10 k+0.4771, so log10 k=0.6021. Step 3 k=10^0.6021≈4.00, so y=4*3^x.'
      ],
      terms: [
        ['log-linear graph', 'A graph of log y against x, which is a straight line for y=k a^x.'],
        ['model', 'An equation such as y=k a^x that describes how y changes with x.'],
        ['base', 'The value a in the exponential model y=k a^x, found from 10^(gradient).'],
        ['intercept', 'The value of log y when x=0; for y=k a^x it equals log k.']
      ],
      facts: [
        ['If a log10 y against x graph has gradient m, what is a?', '10^m;10 to the power m;power of 10', 'gradient m=log10 a, so a=10^m.', 'Undo log10 by raising 10 to the gradient.'],
        ['If a log10 y against x graph has intercept c, what is k?', '10^c;10 to the power c;power of 10', 'intercept c=log10 k, so k=10^c.', 'Undo log10 by raising 10 to the intercept.'],
        ['How do you find the gradient from two points (x1,Y1) and (x2,Y2) on a log-linear graph?', '(Y2-Y1)/(x2-x1);change in Y divided by change in x', 'The gradient is the change in log y divided by the change in x.', 'Use the usual gradient formula on Y and x.'],
        ['A log10 y against x line has intercept 0.6990. What is k to 2 significant figures?', '5;5.0;5.00', 'k=10^0.6990≈5.00.', 'Calculate 10^0.6990.']
      ],
      calcs: [
        ['A log10 y against x line has gradient 0.3010 for y=k a^x. Calculate a to 2 decimal places.', 2, 'a=10^0.3010=1.99986..., so a=2.00 to 2 d.p.', 0.01, '2.00', 'Raise 10 to the gradient.'],
        ['A log10 y against x line for y=k a^x has intercept 0.6990. Calculate k to 2 decimal places.', 5, 'k=10^0.6990=5.000..., so k=5.00 to 2 d.p.', 0.01, '5.00', 'Raise 10 to the intercept.']
      ],
      choice: ['A graph of log10 y against x is a straight line with intercept 0.6990 and gradient 0.3010. Which model fits?', ['y=2*5^x', 'y=5*2^x', 'y=2*5.0x', 'y=0.699*0.301^x'], 1, 'k=10^0.6990≈5 and a=10^0.3010≈2, so y=5*2^x.'],
      written: {
        p: 'Explain how to estimate k and a for y=k a^x from a graph of log10 y against x.',
        kp: [
          ['log y=log k+x log a is a straight line', ['log y=log k+x log a', 'linear form', 'straight line', 'log10']],
          ['gradient equals log a', ['gradient', 'log a', 'm=log a']],
          ['a=10^gradient', ['a=10', '10^m', '10 to the gradient']],
          ['intercept equals log k and k=10^intercept', ['intercept', 'log k', 'k=10', '10^c']]
        ],
        min: 3,
        model: 'For y=k a^x, log10 y=log10 k+x log10 a, so a graph of log10 y against x is straight. Its gradient m equals log10 a, so a=10^m. Its intercept c equals log10 k, so k=10^c. If needed, find the gradient from two points and then use a point to find the intercept.',
        w: 'Link the graph to the linear equation, then undo each log with base 10.',
        h: 'Gradient gives a; intercept gives k; raise 10 to each.'
      }
    },
    {
      id: 'estimating-k-n', sec: 'exponentials', sp: 'EL5', diff: 'stretch',
      title: 'Estimating k and n from a log-log graph',
      summary: 'Find k and n for y=k x^n from the intercept and gradient of log y against log x.',
      teach: 'If a graph of log10 y against log10 x is a straight line, the model is y=k x^n. Its gradient is n, so n is read directly from the slope, using two points if necessary. Its vertical intercept is log10 k, so k=10^intercept. To decide between y=k a^x and y=k x^n, check which graph is straight: log y against x is straight for an exponential model, while log y against log x is straight for a power model.',
      examples: [
        'A log-log line for y=2x^3 passes through (0, 0.3010) and (0.4771, 1.7324). Step 1 these are (log10 1, log10 2) and (log10 3, log10 54). Step 2 gradient=(1.7324-0.3010)/(0.4771-0)=1.4314/0.4771=3.00. Step 3 intercept=0.3010, so k=10^0.3010=2.00. The model is y=2x^3.',
        'A log-log graph has gradient 2.5 and intercept 0.3010. Step 1 n=gradient=2.5. Step 2 k=10^0.3010≈2.00. Step 3 the model is y=2.00 x^2.5. Check: doubling x multiplies y by 2^2.5≈5.66.'
      ],
      terms: [
        ['power model', 'A model of the form y=k x^n, where the variable x is raised to a constant power.'],
        ['log-log graph', 'A plot of log y against log x; straight for a power model.'],
        ['gradient', 'The slope of the log-log line, equal to the power n.'],
        ['intercept', 'The vertical intercept of the log-log line, equal to log k.']
      ],
      facts: [
        ['For y=k x^n, what does the gradient of a log-log graph equal?', 'n;the power;exponent', 'log y=log k+n log x, so the gradient is n.', 'Compare with Y=mX+c.'],
        ['For y=k x^n, how do you find k from a log-log graph?', 'k=10^intercept;10 to the intercept;undo log of intercept', 'intercept=log10 k, so k=10^intercept.', 'Raise 10 to the intercept.'],
        ['How do you calculate the gradient from two points on a log-log graph?', 'change in log y divided by change in log x;(Y2-Y1)/(X2-X1)', 'Use rise over run on the log-log axes, not on the original x and y values.', 'Use log values in the slope formula.'],
        ['How can you tell y=k x^n from y=k a^x using graphs?', 'power gives straight log-log;exponential gives straight log-linear;log-log vs log-linear', 'Power law: log y against log x is straight. Exponential: log y against x is straight.', 'Which horizontal axis is a log?']
      ],
      calcs: [
        ['A log-log graph for y=k x^n has gradient 2.5. State n.', 2.5, 'For a power model the gradient of log y against log x is n, so n=2.5.', 0.001, '2.5', 'The gradient is the power.'],
        ['A log-log graph for y=k x^n has intercept 0.3010. Calculate k to 2 decimal places.', 2, 'k=10^0.3010=1.995..., which is 2.00 to 2 d.p.', 0.01, '2.00', 'Raise 10 to the intercept.']
      ],
      choice: ['Data for two variables give a straight line when log y is plotted against log x, but not when log y is plotted against x. Which model is appropriate?', ['y=k a^x', 'y=k x^n', 'y=k x+c', 'y=k/a^x'], 1, 'A straight log-log graph means log y=log k+n log x, so the data follow the power model y=k x^n.'],
      written: {
        p: 'Explain how to estimate k and n for the model y=k x^n from a log-log graph, and how to distinguish it from an exponential model.',
        kp: [
          ['log y=log k+n log x', ['log y=log k+n log x', 'linear form', 'take logs', 'log k + n log x']],
          ['plot log y against log x', ['log-log', 'log y against log x', 'both logarithms']],
          ['gradient n', ['gradient', 'n is the gradient', 'slope equals n']],
          ['intercept log k so k=10^intercept', ['intercept', 'log k', 'k=10', '10^intercept']],
          ['exponential is straight on log-linear graph', ['log y against x', 'log-linear', 'exponential', 'horizontal axis x']]
        ],
        min: 4,
        model: 'Taking logs of y=k x^n gives log y=log k+n log x, so plot log y against log x. The gradient is n and the vertical intercept is log k, so k=10^intercept. A power model is straight on a log-log graph, whereas an exponential model y=k a^x is straight on a log-linear graph of log y against x.',
        w: 'Include the linear equation, the axes, gradient n, intercept log k and the contrast with exponentials.',
        h: 'Power model: both variables logged. Exponential: only y logged.'
      }
    },
    {
      id: 'solving-a-power-x', sec: 'exponentials', sp: 'EL6', diff: 'core',
      title: 'Solving equations of the form a^x=b',
      summary: 'Use logarithms to solve for an unknown exponent in equations such as 3^x=20.',
      teach: 'To solve a^x=b with a>0, a≠1 and b>0, take logarithms of both sides and use the power law: x log a=log b, so x=log b/log a. You can use logarithms to any base, commonly log10 or natural logs, as long as both logs use the same base. For a more complicated power such as a^(kx+c)=b, take logs, bring the whole exponent down, then solve the resulting linear equation. Check the answer by substitution.',
      examples: [
        'Solve 3^x=20. Step 1 take log10 of both sides: log10(3^x)=log10 20. Step 2 x log10 3=log10 20. Step 3 x=log10 20/log10 3=1.30103/0.47712=2.7268, so x=2.73 to 3 significant figures.',
        'Solve 2^(x+1)=50. Step 1 (x+1)log10 2=log10 50. Step 2 x+1=log10 50/log10 2=1.69897/0.30103=5.6439. Step 3 x=4.6439=4.64 to 3 significant figures. Check 2^5.6439≈50.'
      ],
      terms: [
        ['logarithm', 'The power to which a base must be raised to produce a given number.'],
        ['base', 'The number a in a^x that is raised to the unknown power x.'],
        ['exponent', 'The unknown power x in an equation such as 3^x=20.'],
        ['isolate', 'Rearrange an equation so the unknown is alone on one side.']
      ],
      facts: [
        ['To solve a^x=b, what is x in terms of logarithms?', 'x=log b/log a;(log b)/(log a);log b divided by log a', 'Taking logs gives x log a=log b, so x=log b/log a.', 'Divide log b by log a.'],
        ['Solve 2^x=16.', '4;x=4', '2^4=16, so x=4.', 'Write 16 as a power of 2.'],
        ['Solve 10^x=1000.', '3;x=3', '10^3=1000, so x=3.', 'Count the zeros in 1000.'],
        ['What condition must b satisfy in a^x=b so that a real solution exists?', 'b>0;b positive;greater than 0', 'a^x is always positive for a>0, so b must be positive.', 'A positive base to any real power is positive.']
      ],
      calcs: [
        ['Solve 5^x=60. Give your answer to 3 significant figures.', 2.54, 'x=log10 60/log10 5=1.778151/0.698970=2.543959..., which is 2.54 to 3 s.f.', 0.005, '2.54', 'Take logs and divide log 60 by log 5.'],
        ['Solve 2^(2x)=10. Give your answer to 3 significant figures.', 1.66, '2x=log10 10/log10 2=1/0.301030=3.321928..., so x=1.660964..., which is 1.66 to 3 s.f.', 0.005, '1.66', 'Bring down 2x, solve for 2x, then halve.']
      ],
      choice: ['What is the best first step to solve 3^x=20?', ['Subtract 3 from both sides', 'Take logarithms of both sides', 'Square both sides', 'Divide both sides by x'], 1, 'Taking logs brings the unknown exponent x down using the power law: x log 3=log 20.'],
      written: {
        p: 'Explain how to solve 3^x=20 using logarithms, giving the answer to 3 significant figures.',
        kp: [
          ['take logs of both sides', ['take logs', 'log both sides', 'log(3^x)']],
          ['use power law x log 3 = log 20', ['x log 3=log 20', 'x log 3 = log 20', 'x log10 3', 'log10 20']],
          ['divide to get x', ['x=log 20/log 3', 'divide', 'log 20 / log 3']],
          ['answer 2.73 to 3 significant figures', ['2.73', '2.727', '2.7268']]
        ],
        min: 3,
        model: 'Take logarithms of both sides: log(3^x)=log 20. Use the power law to get x log 3=log 20, so x=log 20/log 3. Using base 10, x=1.30103/0.47712=2.7268, which is 2.73 to 3 significant figures.',
        w: 'Show taking logs, bringing x down, dividing logs and rounding to 3 s.f.',
        h: 'Take log10 of both sides, then use log(a^x)=x log a.'
      }
    },
    {
      id: 'growth-decay', sec: 'exponentials', sp: 'EL7', diff: 'core',
      title: 'Exponential growth and decay',
      summary: 'Build and evaluate growth and decay models using multipliers greater or less than 1.',
      teach: 'Exponential models have the form y=k a^t, where k is the starting value and a is the multiplier for each time step. For growth, a>1: an increase of r% per step gives a=1+r/100. For decay, 0<a<1: a decrease of r% per step gives a=1-r/100. If a quantity halves, a=1/2. Substituting t gives the value at that time. Always interpret k and a in the context of the problem and include suitable units.',
      examples: [
        'A population of 200 grows by 5% per year. Step 1 growth factor=1+0.05=1.05, so P=200*1.05^t. Step 2 after 10 years P=200*1.05^10=200*1.6288946=325.78 to 2 d.p. Step 3 the population is about 326 after 10 years.',
        'A car worth 5000 pounds loses 12% of its value each year. Step 1 decay factor=1-0.12=0.88, so V=5000*0.88^t. Step 2 after 5 years V=5000*0.88^5=5000*0.5277319=2638.66 to 2 d.p. Step 3 the value is about 2639 pounds.'
      ],
      terms: [
        ['growth factor', 'The multiplier a>1 in an exponential growth model; a 5% increase has factor 1.05.'],
        ['decay factor', 'The multiplier 0<a<1 in an exponential decay model; a 12% decrease has factor 0.88.'],
        ['initial value', 'The starting value k in y=k a^t, obtained by setting t=0.'],
        ['half-life', 'The time taken for a quantity to reduce to half its value.']
      ],
      facts: [
        ['What multiplier represents a 5% increase?', '1.05', '100%+5%=105%, so the multiplier is 1.05.', 'Add 0.05 to 1.'],
        ['What multiplier represents a 12% decrease?', '0.88', '100%-12%=88%, so the multiplier is 0.88.', 'Subtract 0.12 from 1.'],
        ['In y=k a^t, what is the initial value at t=0?', 'k', 'At t=0, y=k a^0=k.', 'Substitute t=0.'],
        ['After one half-life, what fraction of the original amount remains?', '1/2;half;0.5', 'By definition one half-life is the time for the amount to halve.', 'The word half-life gives the clue.']
      ],
      calcs: [
        ['A population of 200 grows by 5% per year. Use P=200*1.05^t to calculate the population after 10 years. Give your answer to 2 decimal places.', 325.78, 'P=200*1.05^10=200*1.6288946...=325.7789..., which is 325.78 to 2 d.p.', 0.005, '325.78', 'Raise 1.05 to the power 10, then multiply by 200.'],
        ['A car worth 5000 pounds loses 12% each year. Use V=5000*0.88^t to calculate its value after 5 years. Give your answer to 2 decimal places.', 2638.66, 'V=5000*0.88^5=5000*0.5277319...=2638.6595..., which is 2638.66 to 2 d.p.', 0.005, '2638.66', 'Raise 0.88 to the power 5, then multiply by 5000.']
      ],
      choice: ['A machine worth 800 pounds loses 15% of its value each year. Which model gives its value after t years?', ['V=800*1.15^t', 'V=800*0.85^t', 'V=800-0.15t', 'V=800*0.15^t'], 1, 'A 15% decrease each year multiplies by 1-0.15=0.85, so V=800*0.85^t.'],
      written: {
        p: 'Explain how to build an exponential model for a quantity that changes by a fixed percentage each year, and give the growth and decay multipliers.',
        kp: [
          ['form y=k a^t with k initial value', ['y=k a^t', 'initial value', 'starting value', 'k a^t']],
          ['growth multiplier 1+r/100', ['1+r/100', '1 + r/100', '1.05', 'greater than 1', 'add']],
          ['decay multiplier 1-r/100', ['1-r/100', '1 - r/100', '0.88', 'less than 1', 'subtract']],
          ['substitute t for value and interpret with units', ['substitute', 'power', 'time', 'units', 'interpret']]
        ],
        min: 3,
        model: 'Use y=k a^t, where k is the initial value and a is the multiplier for each time step. For a percentage increase of r%, use a=1+r/100, which is greater than 1. For a decrease of r%, use a=1-r/100, which is between 0 and 1. Substitute the time t, evaluate the power and interpret the result with units.',
        w: 'Give the model form, both multipliers, and the substitution step.',
        h: 'A 5% rise multiplies by 1.05; a 12% fall multiplies by 0.88.'
      }
    },
    {
      id: 'exponential-modelling', sec: 'exponentials', sp: 'EL7', diff: 'stretch',
      title: 'Solving exponential modelling problems',
      summary: 'Find doubling times and other unknown times using logs, and comment on modelling limits.',
      teach: 'For an exponential model y=k a^t, find an unknown time by isolating a^t and taking logarithms: t=log(y/k)/log a. When a quantity doubles, a^t=2; when it halves, a^t=1/2. For a doubling every d hours, the model can be written N=N0*2^(t/d). In context, round time sensibly (for example, up to the next whole year if the question asks for a minimum time) and comment on limitations: a constant percentage rate may not continue forever, and real data may have random variation.',
      examples: [
        'Bacteria start at 500 and double every 3 hours. Step 1 model N=500*2^(t/3). Step 2 set N=8000: 2^(t/3)=16. Step 3 t/3=4 because 2^4=16, so t=12 hours.',
        'An investment of 1000 pounds grows by 8% per year. Step 1 1000*1.08^t=2000 gives 1.08^t=2. Step 2 t=log10 2/log10 1.08=0.30103/0.033424=9.0065. Step 3 after 9 years the value is 1999.00 pounds, just below 2000, so the smallest whole number of years to reach at least 2000 is 10.'
      ],
      terms: [
        ['doubling time', 'The time taken for a quantity to double in an exponential growth model.'],
        ['exponential model', 'An equation y=k a^t describing growth or decay at a constant multiplicative rate.'],
        ['half-life', 'The time taken for a decaying quantity to fall to half its value.'],
        ['limitation', 'A reason why a model may not match real data exactly, such as assuming a constant rate.']
      ],
      facts: [
        ['Bacteria follow N=500*2^(t/3). When N=8000, what is t?', '12;12 hours', '8000/500=16=2^4, so t/3=4 and t=12.', 'Divide 8000 by 500 first.'],
        ['An investment follows V=1000*1.08^t. What is the smallest whole number of years for V to reach at least 2000?', '10;10 years', '1.08^t=2 gives t=9.006 to 3 d.p., so 9 years is not enough; the smallest whole number is 10.', 'Check 1.08^9 and 1.08^10.'],
        ['For y=k a^t with y=2k, what equation determines the doubling time?', 'a^t=2;2', 'When y=2k, k a^t=2k so a^t=2.', 'Divide both sides by k.'],
        ['Give one limitation of a simple exponential growth model.', 'rate may not stay constant;real data vary;cannot grow forever;model ignores limits', 'Real growth rates change, data vary and resources may limit growth, so a constant multiplier may fail over long times.', 'Think about whether a percentage rate stays fixed forever.']
      ],
      calcs: [
        ['Bacteria follow N=500*2^(t/3). Calculate the time t in hours when N=8000.', 12, '8000/500=16; 2^(t/3)=16=2^4, so t/3=4 and t=12 hours.', 0.001, '12', 'Divide by 500, then write 16 as a power of 2.'],
        ['An investment follows V=1000*1.08^t. Find the smallest whole number of years for V to reach at least 2000.', 10, '1.08^t=2 so t=log10 2/log10 1.08=9.0065..., so 9 years is just short and 10 years is the smallest whole number.', 0.001, '10', 'Solve 1.08^t=2 with logs, then round up to a whole year.']
      ],
      choice: ['A colony starts with 300 bacteria and doubles every 5 hours. Which model gives the number N after t hours?', ['N=300*2^(5t)', 'N=300*2^(t/5)', 'N=300*5^(t/2)', 'N=300+2t/5'], 1, 'Doubling every 5 hours means the exponent is t/5, so N=300*2^(t/5).'],
      written: {
        p: 'Explain how logarithms are used to find a time in an exponential growth model, and give one limitation of such a model.',
        kp: [
          ['write equation and isolate the power', ['isolate', 'a^t', 'divide', 'y/k', 'set up']],
          ['take logs and solve for t', ['take logs', 'log', 't=log', 'divide by log']],
          ['round appropriately to context', ['round', 'whole number', 'next whole', 'context', 'years']],
          ['limitation of constant rate model', ['constant rate', 'may not continue', 'real data', 'vary', 'limits', 'resources']]
        ],
        min: 3,
        model: 'Substitute the target value and isolate the power a^t. Take logarithms of both sides, use the power law and divide by log a to find t. Round the time to suit the context, such as up to the next whole year. A limitation is that the model assumes a constant percentage rate, but real growth rates vary and resources may limit growth.',
        w: 'Cover isolating the power, taking logs, rounding in context and one limitation.',
        h: 'Divide by the initial value, take logs, then bring t down.'
      }
    }
  ];
});
