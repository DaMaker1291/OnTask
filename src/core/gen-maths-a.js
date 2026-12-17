/* Procedural maths generators, part A: number, algebra, sequences, probability and statistics. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./gen-util'));
  else root.OnTaskGenMathsA = factory(root.OnTaskGenUtil);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (U) {
  'use strict';
  const make = U.makeLesson, num = U.num;
  const MATH_NOTE = 'Generated maths practice with new numbers each time. Step-by-step workings show the method. If this topic is outside the named generator, check the exact method with your textbook or Freebuff.';
  return [
    {
      key: 'arithmetic', title: 'Order of operations (BIDMAS) practice', keywords: ['bidmas', 'bodmas', 'order of operations', 'arithmetic', 'addition', 'subtraction', 'multiplication', 'division', 'negative numbers', 'integers', 'place value'],
      build: function (rng, ctx) {
        const a = U.int(rng, 2, 9), b = U.int(rng, 2, 9), c = U.int(rng, 2, 9), d = U.int(rng, 2, 8);
        const s1 = a + b * c, s2 = (a + b) * c, s3 = d + a * b, f = a + b * (c + d);
        return make({
          title: 'Order of operations with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:arithmetic', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'arithmetic', 'bidmas', ctx.topicLabel.toLowerCase()], summary: 'Practise BIDMAS with worked steps and fresh numbers.',
          steps: [
            { title: 'Multiplication before addition', teach: 'BIDMAS says brackets first, then indices, then division and multiplication, then addition and subtraction. Multiplication is done before addition even if it comes later in the line.', example: a + ' + ' + b + ' × ' + c + ' = ' + a + ' + ' + (b * c) + ' = ' + s1, question: num('Work out ' + a + ' + ' + b + ' × ' + c + '.', s1, { why: 'Multiply first: ' + b + ' × ' + c + ' = ' + (b * c) + '. Then ' + a + ' + ' + (b * c) + ' = ' + s1 + '.', reteach: 'Do the multiplication before the addition: ' + b + ' × ' + c + ' = ' + (b * c) + ', then add ' + a + '.', hint: 'Do the multiplication first.' }) },
            { title: 'Brackets come first', teach: 'Work out the value inside brackets before anything outside. Then multiply the result.', example: '(' + a + ' + ' + b + ') × ' + c + ' = ' + (a + b) + ' × ' + c + ' = ' + s2, question: num('Work out (' + a + ' + ' + b + ') × ' + c + '.', s2, { why: 'Brackets first: ' + a + ' + ' + b + ' = ' + (a + b) + '. Then ' + (a + b) + ' × ' + c + ' = ' + s2 + '.', reteach: 'Add inside the brackets first to get ' + (a + b) + ', then multiply by ' + c + '.', hint: 'Add inside the brackets first.' }) },
            { title: 'Division and multiplication together', teach: 'Division and multiplication have equal priority, so work left to right. Finish with any addition or subtraction.', example: (d * a) + ' ÷ ' + a + ' + ' + b + ' × ' + c + ' = ' + d + ' + ' + (b * c) + ' = ' + s3, question: num('Work out ' + (d * a) + ' ÷ ' + a + ' + ' + b + ' × ' + c + '.', s3, { why: 'Do ' + (d * a) + ' ÷ ' + a + ' = ' + d + ' and ' + b + ' × ' + c + ' = ' + (b * c) + ' first. Then ' + d + ' + ' + (b * c) + ' = ' + s3 + '.', reteach: 'Divide and multiply before adding: ' + (d * a) + ' ÷ ' + a + ' = ' + d + ', and ' + b + ' × ' + c + ' = ' + (b * c) + '.', hint: 'Do division and multiplication before addition.' }) }
          ],
          recap: ['Brackets first, then indices, then × and ÷, then + and −.', 'Multiplication and division are done before addition and subtraction.', 'Work left to right when operations have equal priority.'],
          final: num('Final check: work out ' + a + ' + ' + b + ' × (' + c + ' + ' + d + ').', f, { why: 'Brackets: ' + c + ' + ' + d + ' = ' + (c + d) + '. Multiply: ' + b + ' × ' + (c + d) + ' = ' + (b * (c + d)) + '. Add ' + a + ' to get ' + f + '.', reteach: 'Do the bracket first, then multiply by ' + b + ', then add ' + a + '.', hint: 'Brackets, multiply, then add.' })
        });
      }
    },
    {
      key: 'fractions', title: 'Fraction calculations practice', keywords: ['fraction', 'fractions', 'common denominator', 'adding fractions', 'subtracting fractions', 'multiplying fractions', 'simplify fractions'],
      build: function (rng, ctx) {
        const b = U.int(rng, 2, 9), d = U.int(rng, 2, 9), a = U.int(rng, 1, b - 1), c = U.int(rng, 1, d - 1);
        const add = U.fraction(a * d + c * b, b * d);
        let s = U.int(rng, 2, 9), t = U.int(rng, 2, 9), n = U.int(rng, 1, s - 1), m = U.int(rng, 1, t - 1);
        if (n * t < m * s) { const tmp = [n, s, m, t]; n = tmp[2]; s = tmp[3]; m = tmp[0]; t = tmp[1]; }
        const sub = U.fraction(n * t - m * s, s * t);
        const mul = U.fraction(a * c, b * d);
        const fa = U.int(rng, 1, 5), fb = U.int(rng, 2, 7), fc = U.int(rng, 1, 5), fd = U.int(rng, 2, 7);
        const fans = U.fraction(fa * fd + fc * fb, fb * fd);
        return make({
          title: 'Fractions with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:fractions', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'fractions', ctx.topicLabel.toLowerCase()], summary: 'Add, subtract and multiply fractions using a common denominator and simplify.',
          steps: [
            { title: 'Adding fractions', teach: 'To add fractions, make the denominators the same. Multiply the top and bottom of each fraction by the same number, then add the numerators and simplify.', example: a + '/' + b + ' + ' + c + '/' + d + ' = ' + (a * d) + '/' + (b * d) + ' + ' + (c * b) + '/' + (b * d) + ' = ' + add.text, question: num('Work out ' + a + '/' + b + ' + ' + c + '/' + d + '. Give your answer as a fraction in its simplest form.', add.value, { tolerance: 0.001, display: add.text, why: 'Use ' + (b * d) + ' as a common denominator: ' + a + '/' + b + ' = ' + (a * d) + '/' + (b * d) + ' and ' + c + '/' + d + ' = ' + (c * b) + '/' + (b * d) + '. Add to get ' + (a * d + c * b) + '/' + (b * d) + ' = ' + add.text + '.', reteach: 'Multiply the bottom numbers to get ' + (b * d) + '. Turn both fractions into ' + (b * d) + 'ths, add the top numbers, then simplify.', hint: 'Use ' + (b * d) + ' as the common denominator.' }) },
            { title: 'Subtracting fractions', teach: 'Subtract fractions in the same way: make a common denominator, subtract the numerators, then simplify the answer.', example: n + '/' + s + ' − ' + m + '/' + t + ' = ' + (n * t) + '/' + (s * t) + ' − ' + (m * s) + '/' + (s * t) + ' = ' + sub.text, question: num('Work out ' + n + '/' + s + ' − ' + m + '/' + t + '. Give your answer as a fraction in its simplest form.', sub.value, { tolerance: 0.001, display: sub.text, why: 'Common denominator ' + (s * t) + ': ' + n + '/' + s + ' = ' + (n * t) + '/' + (s * t) + ' and ' + m + '/' + t + ' = ' + (m * s) + '/' + (s * t) + '. Subtract: ' + (n * t - m * s) + '/' + (s * t) + ' = ' + sub.text + '.', reteach: 'Make both denominators ' + (s * t) + ', subtract the second top number from the first, then simplify.', hint: 'Use ' + (s * t) + ' as the common denominator.' }) },
            { title: 'Multiplying fractions', teach: 'To multiply fractions, multiply the numerators together and multiply the denominators together. Simplify the result if possible.', example: a + '/' + b + ' × ' + c + '/' + d + ' = ' + (a * c) + '/' + (b * d) + ' = ' + mul.text, question: num('Work out ' + a + '/' + b + ' × ' + c + '/' + d + '. Give your answer as a fraction in its simplest form.', mul.value, { tolerance: 0.001, display: mul.text, why: 'Multiply tops: ' + a + ' × ' + c + ' = ' + (a * c) + '. Multiply bottoms: ' + b + ' × ' + d + ' = ' + (b * d) + '. This simplifies to ' + mul.text + '.', reteach: 'Multiply straight across: ' + a + ' × ' + c + ' on top and ' + b + ' × ' + d + ' on the bottom, then divide both by their highest common factor.', hint: 'Multiply the top numbers and the bottom numbers.' }) }
          ],
          recap: ['Make denominators the same before adding or subtracting fractions.', 'Multiply numerators together and denominators together when multiplying.', 'Always simplify by dividing top and bottom by their highest common factor.'],
          final: num('Final check: work out ' + fa + '/' + fb + ' + ' + fc + '/' + fd + '. Give your answer as a fraction in its simplest form.', fans.value, { tolerance: 0.001, display: fans.text, why: 'Common denominator ' + (fb * fd) + ': ' + (fa * fd) + '/' + (fb * fd) + ' + ' + (fc * fb) + '/' + (fb * fd) + ' = ' + (fa * fd + fc * fb) + '/' + (fb * fd) + ' = ' + fans.text + '.', reteach: 'Use ' + (fb * fd) + ' as the common denominator, add the top numbers, and simplify.', hint: 'Make the denominators the same first.' })
        });
      }
    },
    {
      key: 'percentages', title: 'Percentage calculations practice', keywords: ['percentage', 'percentages', 'percent', 'discount', 'percentage increase', 'percentage decrease'],
      build: function (rng, ctx) {
        const p = U.pick(rng, [5, 10, 12, 15, 20, 25, 30, 35, 40]), n = U.int(rng, 3, 24) * 5;
        const part = U.round(n * p / 100, 2), inc = U.round(n * (1 + p / 100), 2), dec = U.round(n * (1 - p / 100), 2);
        const p2 = U.pick(rng, [10, 15, 20, 25, 30]), n2 = U.int(rng, 4, 30) * 5, f = U.round(n2 * p2 / 100, 2);
        return make({
          title: 'Percentages with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:percentages', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'percentages', ctx.topicLabel.toLowerCase()], summary: 'Find a percentage, increase and decrease by a percentage, with new numbers.',
          steps: [
            { title: 'Find a percentage of an amount', teach: 'To find p% of an amount, divide the amount by 100 to find 1%, then multiply by p. For a quick method, turn p% into a decimal and multiply.', example: p + '% of ' + n + ' = 0.' + (p < 10 ? '0' + p : p) + ' × ' + n + ' = ' + part, question: num('Work out ' + p + '% of ' + n + '.', part, { tolerance: 0.01, why: p + '% = ' + (p / 100) + ', and ' + (p / 100) + ' × ' + n + ' = ' + part + '.', reteach: 'Find 1% by dividing ' + n + ' by 100, then multiply by ' + p + '.', hint: 'Divide by 100 first, then multiply by ' + p + '.' }) },
            { title: 'Percentage increase', teach: 'For an increase of p%, find p% of the amount and add it on. Or multiply by the multiplier 1 + p/100.', example: 'Increase ' + n + ' by ' + p + '%: ' + n + ' × ' + U.round(1 + p / 100, 2) + ' = ' + inc, question: num('Increase ' + n + ' by ' + p + '%.', inc, { tolerance: 0.01, why: 'Multiplier = 1 + ' + p + '/100 = ' + U.round(1 + p / 100, 2) + '. ' + n + ' × ' + U.round(1 + p / 100, 2) + ' = ' + inc + '.', reteach: 'Find ' + p + '% of ' + n + ' (' + part + ') and add it to ' + n + '.', hint: 'Find the percentage and add it on.' }) },
            { title: 'Percentage decrease', teach: 'For a decrease of p%, subtract p% of the amount. Or multiply by the multiplier 1 − p/100.', example: 'Decrease ' + n + ' by ' + p + '%: ' + n + ' × ' + U.round(1 - p / 100, 2) + ' = ' + dec, question: num('Decrease ' + n + ' by ' + p + '%.', dec, { tolerance: 0.01, why: 'Multiplier = 1 − ' + p + '/100 = ' + U.round(1 - p / 100, 2) + '. ' + n + ' × ' + U.round(1 - p / 100, 2) + ' = ' + dec + '.', reteach: 'Find ' + p + '% of ' + n + ' (' + part + ') and subtract it from ' + n + '.', hint: 'Find the percentage and take it away.' }) }
          ],
          recap: ['p% means p ÷ 100.', 'To increase by p%, multiply by 1 + p/100.', 'To decrease by p%, multiply by 1 − p/100.'],
          final: num('Final check: a jacket costs £' + n2 + '. It is reduced by ' + p2 + '%. Work out the new price in pounds.', U.round(n2 - n2 * p2 / 100, 2), { tolerance: 0.01, why: 'Multiplier = 1 − ' + p2 + '/100 = ' + U.round(1 - p2 / 100, 2) + '. £' + n2 + ' × ' + U.round(1 - p2 / 100, 2) + ' = £' + U.round(n2 - n2 * p2 / 100, 2) + '.', reteach: 'Find ' + p2 + '% of £' + n2 + ' and subtract it from £' + n2 + '.', hint: 'Work out the discount first, then subtract it.' })
        });
      }
    },
    {
      key: 'ratio', title: 'Ratio and sharing practice', keywords: ['ratio', 'ratios', 'share in a ratio', 'proportion', 'direct proportion'],
      build: function (rng, ctx) {
        let a = U.int(rng, 2, 5), b = U.int(rng, a + 1, 8), k = U.int(rng, 2, 9);
        const total = (a + b) * k, larger = b * k, smaller = a * k;
        const a2 = U.int(rng, 1, 4), b2 = U.int(rng, 2, 7), k2 = U.int(rng, 2, 6), total2 = (a2 + b2) * k2;
        return make({
          title: 'Ratio with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:ratio', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'ratio', ctx.topicLabel.toLowerCase()], summary: 'Share amounts in a ratio and use equivalent ratios with fresh numbers.',
          steps: [
            { title: 'Find the value of one part', teach: 'To share an amount in the ratio a : b, add the ratio parts to find the total number of parts. Divide the amount by the total parts to find one part, then multiply by each ratio number.', example: 'Share ' + total + ' in the ratio ' + a + ' : ' + b + '. Total parts = ' + (a + b) + '. One part = ' + total + ' ÷ ' + (a + b) + ' = ' + k + '.', question: num('Share ' + total + ' in the ratio ' + a + ' : ' + b + '. What is the larger share?', larger, { why: 'Total parts = ' + a + ' + ' + b + ' = ' + (a + b) + '. One part = ' + total + ' ÷ ' + (a + b) + ' = ' + k + '. The larger share is ' + b + ' × ' + k + ' = ' + larger + '.', reteach: 'Add the ratio numbers to get ' + (a + b) + ' parts. Divide ' + total + ' by ' + (a + b) + ' to get one part (' + k + '), then multiply by ' + b + '.', hint: 'Find one part first.' }) },
            { title: 'Use the ratio to find a missing amount', teach: 'When you know one part of a ratio, find the value of one ratio unit and multiply for the other part.', example: 'A recipe uses flour : sugar in the ratio ' + a + ' : ' + b + '. If ' + (a * k) + ' g of flour is used, one unit = ' + k + ' g, so sugar = ' + b + ' × ' + k + ' = ' + larger + ' g.', question: num('A recipe uses flour : sugar in the ratio ' + a + ' : ' + b + '. If ' + (a * k) + ' g of flour is used, how many grams of sugar are needed?', larger, { unit: 'g', why: 'Flour is ' + a + ' parts, so one part = ' + (a * k) + ' ÷ ' + a + ' = ' + k + ' g. Sugar is ' + b + ' parts = ' + b + ' × ' + k + ' = ' + larger + ' g.', reteach: 'Divide the flour amount by ' + a + ' to find one part, then multiply by ' + b + '.', hint: 'Find one part from the flour amount.' }) },
            { title: 'Equivalent ratios', teach: 'Multiply or divide every number in a ratio by the same value to get an equivalent ratio. Simplify by dividing by the highest common factor.', example: 'Ratio ' + (a * 3) + ' : ' + (b * 3) + ' simplifies to ' + a + ' : ' + b + ' by dividing both parts by 3.', question: num('In a class the ratio of girls to boys is ' + a2 + ' : ' + b2 + '. There are ' + total2 + ' students. How many are girls?', a2 * k2, { why: 'Total parts = ' + a2 + ' + ' + b2 + ' = ' + (a2 + b2) + '. One part = ' + total2 + ' ÷ ' + (a2 + b2) + ' = ' + k2 + '. Girls = ' + a2 + ' × ' + k2 + ' = ' + (a2 * k2) + '.', reteach: 'Add the ratio parts, divide the total students by that, then multiply by ' + a2 + '.', hint: 'Divide by the total number of parts.' }) }
          ],
          recap: ['Add the ratio parts to find the total number of parts.', 'Divide the amount by the total parts to find one part.', 'Multiply one part by each ratio number to get the shares.'],
          final: num('Final check: share ' + total2 + ' in the ratio ' + a2 + ' : ' + b2 + '. What is the larger share?', b2 * k2, { why: 'Total parts = ' + (a2 + b2) + '. One part = ' + total2 + ' ÷ ' + (a2 + b2) + ' = ' + k2 + '. Larger share = ' + b2 + ' × ' + k2 + ' = ' + (b2 * k2) + '.', reteach: 'Add the ratio numbers, divide the total by the number of parts, then multiply by ' + b2 + '.', hint: 'One part = total ÷ total parts.' })
        });
      }
    },
    {
      key: 'linear', title: 'Solving linear equations practice', keywords: ['linear equation', 'linear equations', 'solve for x', 'solve equations', 'algebra', 'equations', 'collecting terms', 'expanding brackets'],
      build: function (rng, ctx) {
        const a = U.int(rng, 2, 9), x = U.int(rng, 2, 12), b = U.int(rng, 1, 15), c1 = a * x + b, c2 = a * x - b;
        const c = U.int(rng, 2, 7), c3 = a * (x + c), x2 = U.int(rng, 2, 9), a2 = U.int(rng, 4, 8), cA = U.int(rng, 1, a2 - 1), b2 = U.int(rng, 2, 12), d2 = (a2 - cA) * x2 + b2;
        return make({
          title: 'Equations with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:linear', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'equations', 'algebra', ctx.topicLabel.toLowerCase()], summary: 'Solve one-step and two-step linear equations and equations with x on both sides.',
          steps: [
            { title: 'Two-step equations', teach: 'To solve an equation, do the same operation to both sides to keep it balanced. Undo the addition or subtraction first, then divide by the number multiplying x.', example: a + 'x + ' + b + ' = ' + c1 + ' → ' + a + 'x = ' + (c1 - b) + ' → x = ' + x, question: num('Solve ' + a + 'x + ' + b + ' = ' + c1 + '.', x, { why: 'Subtract ' + b + ' from both sides: ' + a + 'x = ' + (c1 - b) + '. Divide by ' + a + ': x = ' + x + '.', reteach: 'First take ' + b + ' away from both sides, then divide both sides by ' + a + '.', hint: 'Undo the +' + b + ' first.' }) },
            { title: 'Equations with a subtraction', teach: 'If the equation has a subtraction, add the same amount to both sides to undo it. Then divide by the coefficient of x.', example: a + 'x − ' + b + ' = ' + c2 + ' → ' + a + 'x = ' + (c2 + b) + ' → x = ' + x, question: num('Solve ' + a + 'x − ' + b + ' = ' + c2 + '.', x, { why: 'Add ' + b + ' to both sides: ' + a + 'x = ' + (c2 + b) + '. Divide by ' + a + ': x = ' + x + '.', reteach: 'Add ' + b + ' to both sides first, then divide by ' + a + '.', hint: 'Undo the −' + b + ' by adding.' }) },
            { title: 'Brackets in equations', teach: 'When an equation has brackets, you can divide both sides by the number outside the bracket first, or expand the bracket. Then solve as usual.', example: a + '(x + ' + c + ') = ' + c3 + ' → x + ' + c + ' = ' + (x + c) + ' → x = ' + x, question: num('Solve ' + a + '(x + ' + c + ') = ' + c3 + '.', x, { why: 'Divide both sides by ' + a + ': x + ' + c + ' = ' + (x + c) + '. Subtract ' + c + ': x = ' + x + '.', reteach: 'Divide both sides by ' + a + ' to remove the bracket, then subtract ' + c + '.', hint: 'Divide both sides by ' + a + ' first.' }) }
          ],
          recap: ['Keep the equation balanced by doing the same thing to both sides.', 'Undo + or − first, then undo × or ÷.', 'Divide or expand brackets before solving.'],
          final: num('Final check: solve ' + a2 + 'x + ' + b2 + ' = ' + cA + 'x + ' + d2 + '.', x2, { why: 'Subtract ' + cA + 'x from both sides: ' + (a2 - cA) + 'x + ' + b2 + ' = ' + d2 + '. Subtract ' + b2 + ': ' + (a2 - cA) + 'x = ' + (d2 - b2) + '. Divide by ' + (a2 - cA) + ': x = ' + x2 + '.', reteach: 'Collect the x terms on the left by subtracting ' + cA + 'x, then subtract ' + b2 + ' and divide.', hint: 'Get all the x terms on one side first.' })
        });
      }
    },
    {
      key: 'quadratics', title: 'Quadratic expressions practice', keywords: ['quadratic', 'quadratics', 'expand brackets', 'double brackets', 'factorise', 'factorize', 'solving quadratics'],
      build: function (rng, ctx) {
        const p = U.int(rng, 1, 9), q = U.int(rng, 2, 9), s = p + q, prod = p * q;
        const a = U.int(rng, 2, 6), b = U.int(rng, 2, 9), c = U.int(rng, 2, 9), k = U.int(rng, 2, 6);
        const val = k * k + (b - c) * k + b * c;
        return make({
          title: 'Quadratics with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:quadratics', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'quadratics', ctx.topicLabel.toLowerCase()], summary: 'Expand double brackets, solve factorised quadratics and evaluate quadratic expressions.',
          steps: [
            { title: 'Expanding double brackets', teach: 'Use FOIL to expand (x + a)(x + b): First x², Outer bx, Inner ax, Last ab. The x coefficient is a + b and the constant is ab.', example: '(x + ' + p + ')(x + ' + q + ') = x² + ' + s + 'x + ' + prod, question: num('Expand (x + ' + p + ')(x + ' + q + '). What is the coefficient of x?', s, { why: 'The x terms are ' + q + 'x + ' + p + 'x = ' + s + 'x, so the coefficient is ' + s + '.', reteach: 'Multiply the outside and inside terms: ' + q + 'x + ' + p + 'x = ' + s + 'x.', hint: 'Add the two numbers inside the brackets.' }) },
            { title: 'Solving factorised quadratics', teach: 'If (x − p)(x − q) = 0, then either x − p = 0 or x − q = 0, so x = p or x = q. Set each bracket equal to zero.', example: '(x − ' + p + ')(x − ' + q + ') = 0 has solutions x = ' + p + ' and x = ' + q + '.', question: num('Solve (x − ' + p + ')(x − ' + q + ') = 0. Give the larger solution.', Math.max(p, q), { why: 'Each bracket can equal zero: x − ' + p + ' = 0 gives x = ' + p + ', and x − ' + q + ' = 0 gives x = ' + q + '. The larger is ' + Math.max(p, q) + '.', reteach: 'Set x − ' + p + ' = 0 and x − ' + q + ' = 0, then pick the larger answer.', hint: 'Make each bracket equal zero.' }) },
            { title: 'Substituting into a quadratic', teach: 'To evaluate a quadratic expression, substitute the value of x, calculate powers before multiplying, then add or subtract in order.', example: 'For x² + ' + (b - c) + 'x + ' + (b * c) + ' at x = ' + k + ': ' + k * k + ' + ' + (b - c) * k + ' + ' + (b * c) + ' = ' + val, question: num('For y = x² + ' + (b - c) + 'x + ' + (b * c) + ', find y when x = ' + k + '.', val, { why: 'x² = ' + k + '² = ' + (k * k) + '. Then ' + (b - c) + ' × ' + k + ' = ' + ((b - c) * k) + '. So y = ' + (k * k) + ' + ' + ((b - c) * k) + ' + ' + (b * c) + ' = ' + val + '.', reteach: 'Square ' + k + ', multiply ' + k + ' by ' + (b - c) + ', then add ' + (b * c) + '.', hint: 'Work out x² first.' }) }
          ],
          recap: ['(x + a)(x + b) expands to x² + (a + b)x + ab.', 'A factorised quadratic equals zero when either bracket equals zero.', 'Substitute carefully and calculate powers before multiplying.'],
          final: num('Final check: solve x² − ' + s + 'x + ' + prod + ' = 0. Give the smaller solution.', Math.min(p, q), { why: 'Factorise: (x − ' + p + ')(x − ' + q + ') = 0, so x = ' + p + ' or x = ' + q + '. The smaller is ' + Math.min(p, q) + '.', reteach: 'Find two numbers that multiply to ' + prod + ' and add to ' + s + '. They are ' + p + ' and ' + q + ', giving the two solutions.', hint: 'Look for two numbers that multiply to ' + prod + ' and add to ' + s + '.' })
        });
      }
    },
    {
      key: 'sequences', title: 'Sequences and nth term practice', keywords: ['sequence', 'sequences', 'nth term', 'arithmetic sequence', 'common difference'],
      build: function (rng, ctx) {
        const a = U.int(rng, 1, 9), d = U.int(rng, 2, 9), n = U.int(rng, 10, 25);
        const terms = [a, a + d, a + 2 * d];
        return make({
          title: 'Sequences with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:sequences', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'sequences', ctx.topicLabel.toLowerCase()], summary: 'Find terms of arithmetic sequences and use the nth term rule.',
          steps: [
            { title: 'Next term of an arithmetic sequence', teach: 'An arithmetic sequence adds the same amount each time. That amount is the common difference. Add it to the last term to find the next term.', example: terms.join(', ') + ', ... has common difference ' + d + ', so the next term is ' + terms[2] + ' + ' + d + ' = ' + (a + 3 * d) + '.', question: num('Here is a sequence: ' + terms.join(', ') + ', ... What is the next term?', a + 3 * d, { why: 'The common difference is ' + d + '. Add ' + d + ' to ' + terms[2] + ' to get ' + (a + 3 * d) + '.', reteach: 'Find the difference between consecutive terms (' + d + '), then add it to the last term.', hint: 'What do you add each time?' }) },
            { title: 'Using the nth term', teach: 'The nth term of an arithmetic sequence is a + (n − 1)d, where a is the first term and d is the common difference.', example: 'First term ' + a + ', common difference ' + d + ': 10th term = ' + a + ' + 9 × ' + d + ' = ' + (a + 9 * d) + '.', question: num('A sequence starts at ' + a + ' and has common difference ' + d + '. What is the 10th term?', a + 9 * d, { why: '10th term = ' + a + ' + (10 − 1) × ' + d + ' = ' + a + ' + ' + (9 * d) + ' = ' + (a + 9 * d) + '.', reteach: 'To reach the 10th term, add the common difference 9 times to the first term.', hint: 'Add the difference 9 times.' }) },
            { title: 'Finding a later term', teach: 'Use nth term = first term + (n − 1) × common difference. Be careful to subtract 1 from n before multiplying.', example: 'For this sequence, the 15th term is ' + a + ' + 14 × ' + d + ' = ' + (a + 14 * d) + '.', question: num('A sequence has first term ' + a + ' and common difference ' + d + '. What is the 15th term?', a + 14 * d, { why: '15th term = ' + a + ' + 14 × ' + d + ' = ' + (a + 14 * d) + '.', reteach: 'There are 14 steps from the 1st term to the 15th term, so add 14 × ' + d + ' to ' + a + '.', hint: 'Use n − 1 = 14.' }) }
          ],
          recap: ['An arithmetic sequence has a constant common difference.', 'nth term = first term + (n − 1) × common difference.', 'Subtract 1 from n before multiplying by the common difference.'],
          final: num('Final check: a sequence starts at ' + a + ' with common difference ' + d + '. What is the ' + n + 'th term?', a + (n - 1) * d, { why: n + 'th term = ' + a + ' + ' + (n - 1) + ' × ' + d + ' = ' + (a + (n - 1) * d) + '.', reteach: 'Multiply the difference ' + d + ' by ' + (n - 1) + ' and add the first term ' + a + '.', hint: 'Use ' + a + ' + ' + (n - 1) + ' × ' + d + '.' })
        });
      }
    },
    {
      key: 'probability', title: 'Probability practice', keywords: ['probability', 'probabilities', 'chance', 'dice', 'single die', 'spinner'],
      build: function (rng, ctx) {
        const events = [{ l: 'an even number', f: 3 }, { l: 'a number greater than 4', f: 2 }, { l: 'a number less than 3', f: 2 }, { l: 'a prime number', f: 3 }, { l: 'an odd number', f: 3 }, { l: 'a multiple of 3', f: 2 }, { l: 'a number less than 5', f: 4 }];
        const e1 = U.pick(rng, events); let e2 = U.pick(rng, events); while (e2.l === e1.l) e2 = U.pick(rng, events); let e3 = U.pick(rng, events); while (e3.l === e1.l || e3.l === e2.l) e3 = U.pick(rng, events);
        const e4 = U.pick(rng, events);
        const fr = function (f) { return U.fraction(f, 6); };
        const q = function (e) { const f = fr(e.f); return { f: f, prompt: 'A fair six-sided die is rolled once. What is the probability of rolling ' + e.l + '? Give your answer as a fraction in its simplest form.', answer: f.value, display: f.text }; };
        const q1 = q(e1), q2 = q(e2), q3 = q(e3), q4 = q(e4);
        return make({
          title: 'Probability with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:probability', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'probability', ctx.topicLabel.toLowerCase()], summary: 'Find probabilities as simplified fractions with fresh die questions.',
          steps: [
            { title: 'Probability as a fraction', teach: 'Probability = number of favourable outcomes ÷ total number of equally likely outcomes. For a fair die there are 6 outcomes. Simplify the fraction.', example: 'P(even) = 3/6 = 1/2 because 2, 4 and 6 are even.', question: num(q1.prompt, q1.answer, { tolerance: 0.001, display: q1.display, why: 'There are ' + e1.f + ' favourable outcomes out of 6, so the probability is ' + e1.f + '/6 = ' + q1.display + '.', reteach: 'Count the outcomes that fit (' + e1.f + ') and divide by the 6 possible outcomes, then simplify.', hint: 'Favourable outcomes ÷ 6.' }) },
            { title: 'Events that fit the description', teach: 'List the outcomes carefully before counting. Check edge words such as "greater than" (not including) and "less than".', example: 'P(less than 3) = 2/6 = 1/3 because the outcomes are 1 and 2.', question: num(q2.prompt, q2.answer, { tolerance: 0.001, display: q2.display, why: 'There are ' + e2.f + ' favourable outcomes out of 6, so the probability is ' + e2.f + '/6 = ' + q2.display + '.', reteach: 'List the numbers on a die that match "' + e2.l + '". Count them, write the count over 6 and simplify.', hint: 'List the matching numbers first.' }) },
            { title: 'Simplifying probabilities', teach: 'Always simplify a probability fraction by dividing the numerator and denominator by their highest common factor. A probability is always between 0 and 1.', example: 'P(multiple of 3) = 2/6 = 1/3 because 3 and 6 are multiples of 3.', question: num(q3.prompt, q3.answer, { tolerance: 0.001, display: q3.display, why: 'There are ' + e3.f + ' favourable outcomes out of 6, so the probability is ' + e3.f + '/6 = ' + q3.display + '.', reteach: 'Count the matching outcomes (' + e3.f + '), put over 6, then divide top and bottom by their highest common factor.', hint: 'Simplify your fraction.' }) }
          ],
          recap: ['Probability = favourable outcomes ÷ total equally likely outcomes.', 'List outcomes carefully, especially with "greater than" or "less than".', 'Simplify the fraction and check it is between 0 and 1.'],
          final: num('Final check: ' + q4.prompt, q4.answer, { tolerance: 0.001, display: q4.display, why: 'There are ' + e4.f + ' favourable outcomes out of 6, so the probability is ' + e4.f + '/6 = ' + q4.display + '.', reteach: 'Count the matching outcomes (' + e4.f + '), divide by 6 and simplify.', hint: 'Count the matching outcomes first.' })
        });
      }
    },
    {
      key: 'averages', title: 'Averages and range practice', keywords: ['average', 'averages', 'mean', 'median', 'mode', 'range', 'statistics'],
      build: function (rng, ctx) {
        const list = Array.from({ length: 5 }, function () { return U.int(rng, 2, 20); });
        const sorted = list.slice().sort(function (x, y) { return x - y; });
        const sum = list.reduce(function (x, y) { return x + y; }, 0), mean = U.round(sum / 5, 2), median = sorted[2], range = sorted[4] - sorted[0];
        const list2 = Array.from({ length: 4 }, function () { return U.int(rng, 2, 16); });
        const mean2 = U.round(list2.reduce(function (x, y) { return x + y; }, 0) / 4, 2);
        return make({
          title: 'Averages with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:averages', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'averages', 'statistics', ctx.topicLabel.toLowerCase()], summary: 'Calculate mean, median and range from fresh small data sets.',
          steps: [
            { title: 'Mean', teach: 'The mean is the total of all the values divided by how many values there are. Add carefully, then divide.', example: 'Data: ' + list.join(', ') + '. Total = ' + sum + '. Mean = ' + sum + ' ÷ 5 = ' + mean + '.', question: num('Find the mean of ' + list.join(', ') + '.', mean, { tolerance: 0.01, why: 'Add the values: ' + sum + '. There are 5 values, so mean = ' + sum + ' ÷ 5 = ' + mean + '.', reteach: 'Add all five numbers to get ' + sum + ', then divide by 5.', hint: 'Add them all, then divide by how many there are.' }) },
            { title: 'Median', teach: 'The median is the middle value when the data is in order. With 5 values it is the 3rd value after sorting.', example: 'Sorted: ' + sorted.join(', ') + '. The middle value is ' + median + '.', question: num('Find the median of ' + list.join(', ') + '.', median, { tolerance: 0.01, why: 'Put the values in order: ' + sorted.join(', ') + '. The middle (3rd) value is ' + median + '.', reteach: 'Sort the numbers from smallest to largest, then pick the one in the middle.', hint: 'Sort the numbers first.' }) },
            { title: 'Range', teach: 'The range is the largest value minus the smallest value. It measures how spread out the data is.', example: 'Largest = ' + sorted[4] + ', smallest = ' + sorted[0] + ', so range = ' + sorted[4] + ' − ' + sorted[0] + ' = ' + range + '.', question: num('Find the range of ' + list.join(', ') + '.', range, { tolerance: 0.01, why: 'Largest = ' + sorted[4] + ' and smallest = ' + sorted[0] + '. Range = ' + sorted[4] + ' − ' + sorted[0] + ' = ' + range + '.', reteach: 'Subtract the smallest value from the largest value.', hint: 'Largest minus smallest.' }) }
          ],
          recap: ['Mean = total ÷ number of values.', 'Median = middle value after sorting.', 'Range = largest − smallest.'],
          final: num('Final check: find the mean of ' + list2.join(', ') + '.', mean2, { tolerance: 0.01, why: 'Total = ' + list2.reduce(function (x, y) { return x + y; }, 0) + '. Mean = total ÷ 4 = ' + mean2 + '.', reteach: 'Add the four numbers, then divide by 4.', hint: 'Add them, then divide by 4.' })
        });
      }
    }
  ];
});
