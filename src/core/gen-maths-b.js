/* Procedural maths generators, part B: geometry, trigonometry, number, algebra and calculus. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./gen-util'));
  else root.OnTaskGenMathsB = factory(root.OnTaskGenUtil);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (U) {
  'use strict';
  const make = U.makeLesson, num = U.num;
  const MATH_NOTE = 'Generated maths practice with new numbers each time. Step-by-step workings show the method. If this topic is outside the named generator, check the exact method with your textbook or Freebuff.';
  return [
    {
      key: 'geometry', title: 'Area and perimeter practice', keywords: ['area', 'perimeter', 'rectangle', 'triangle', 'circle', 'circumference', 'geometry', 'compound shape'],
      build: function (rng, ctx) {
        const l = U.int(rng, 4, 15), w = U.int(rng, 3, 12), areaR = l * w;
        const b = U.int(rng, 4, 16), h = U.int(rng, 2, 6) * 2, areaT = b * h / 2;
        const r = U.int(rng, 2, 10), areaC = U.round(Math.PI * r * r, 2);
        const r2 = U.int(rng, 2, 10), circ = U.round(2 * Math.PI * r2, 2);
        return make({
          title: 'Area and perimeter with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:geometry', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'geometry', 'area', ctx.topicLabel.toLowerCase()], summary: 'Find areas and perimeters of rectangles, triangles and circles with fresh numbers.',
          steps: [
            { title: 'Rectangle area', teach: 'The area of a rectangle is length × width. Area is measured in square units such as cm².', example: 'Rectangle ' + l + ' cm by ' + w + ' cm: area = ' + l + ' × ' + w + ' = ' + areaR + ' cm².', question: num('A rectangle is ' + l + ' cm long and ' + w + ' cm wide. Work out its area in cm².', areaR, { unit: 'cm²', tolerance: 0.001, why: 'Area = length × width = ' + l + ' × ' + w + ' = ' + areaR + ' cm².', reteach: 'Multiply the length by the width: ' + l + ' × ' + w + '.', hint: 'Area = length × width.' }) },
            { title: 'Triangle area', teach: 'The area of a triangle is ½ × base × perpendicular height. Use the perpendicular height, not a sloping side.', example: 'Base ' + b + ' cm, height ' + h + ' cm: area = ½ × ' + b + ' × ' + h + ' = ' + areaT + ' cm².', question: num('A triangle has base ' + b + ' cm and perpendicular height ' + h + ' cm. Work out its area in cm².', areaT, { unit: 'cm²', tolerance: 0.001, why: 'Area = ½ × base × height = ½ × ' + b + ' × ' + h + ' = ' + areaT + ' cm².', reteach: 'Multiply base by height, then halve it.', hint: 'Half of base × height.' }) },
            { title: 'Circle area', teach: 'The area of a circle is πr², where r is the radius. Use π ≈ 3.14159 or the π button on a calculator.', example: 'Radius ' + r + ' cm: area = π × ' + r + '² = ' + areaC + ' cm² (2 dp).', question: num('A circle has radius ' + r + ' cm. Work out its area in cm² to 2 decimal places. Use π = 3.14159.', areaC, { unit: 'cm²', tolerance: 0.05, why: 'Area = πr² = 3.14159 × ' + r + '² = ' + areaC + ' cm².', reteach: 'Square the radius first (' + r + '² = ' + (r * r) + '), then multiply by π.', hint: 'Square the radius, then multiply by π.' }) }
          ],
          recap: ['Rectangle area = length × width.', 'Triangle area = ½ × base × perpendicular height.', 'Circle area = πr².'],
          final: num('Final check: a circle has radius ' + r2 + ' cm. Work out its circumference in cm to 2 decimal places. Use π = 3.14159.', circ, { unit: 'cm', tolerance: 0.05, why: 'Circumference = 2πr = 2 × 3.14159 × ' + r2 + ' = ' + circ + ' cm.', reteach: 'Circumference = 2 × π × radius. Substitute r = ' + r2 + '.', hint: 'C = 2πr.' })
        });
      }
    },
    {
      key: 'angles', title: 'Angle facts practice', keywords: ['angle', 'angles', 'angle facts', 'straight line', 'triangle angles', 'around a point', 'angles in a triangle'],
      build: function (rng, ctx) {
        let a = U.int(rng, 30, 90), b = U.int(rng, 30, 90);
        if (a + b > 150) b = 150 - a;
        const straight = 180 - a - b;
        let t1 = U.int(rng, 30, 80), t2 = U.int(rng, 30, 80);
        if (t1 + t2 > 150) t2 = 150 - t1;
        const tri = 180 - t1 - t2;
        let p = U.int(rng, 60, 140), q = U.int(rng, 60, 140), s = U.int(rng, 30, 100);
        if (p + q + s > 320) s = 320 - p - q;
        const point = 360 - p - q - s;
        let fa = U.int(rng, 40, 100), fb = U.int(rng, 40, 100);
        if (fa + fb > 150) fb = 150 - fa;
        const f = 180 - fa - fb;
        return make({
          title: 'Angles with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:angles', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'angles', 'geometry', ctx.topicLabel.toLowerCase()], summary: 'Use angle facts on a straight line, in a triangle and around a point.',
          steps: [
            { title: 'Angles on a straight line', teach: 'Angles on a straight line add up to 180°. To find a missing angle, subtract the known angles from 180°.', example: 'Angles ' + a + '° and ' + b + '° on a straight line: missing angle = 180° − ' + a + '° − ' + b + '° = ' + straight + '°.', question: num('Two angles on a straight line are ' + a + '° and ' + b + '°. Work out the third angle in degrees.', straight, { unit: '°', tolerance: 0.001, why: 'Angles on a straight line add to 180°. 180 − ' + a + ' − ' + b + ' = ' + straight + '°.', reteach: 'Subtract the two known angles from 180: 180 − ' + a + ' − ' + b + '.', hint: 'Straight line angles total 180°.' }) },
            { title: 'Angles in a triangle', teach: 'The three interior angles of any triangle add up to 180°.', example: 'Triangle angles ' + t1 + '° and ' + t2 + '°: third angle = 180° − ' + t1 + '° − ' + t2 + '° = ' + tri + '°.', question: num('A triangle has angles ' + t1 + '° and ' + t2 + '°. Work out the third angle in degrees.', tri, { unit: '°', tolerance: 0.001, why: 'Angles in a triangle add to 180°. 180 − ' + t1 + ' − ' + t2 + ' = ' + tri + '°.', reteach: 'Subtract both known angles from 180: 180 − ' + t1 + ' − ' + t2 + '.', hint: 'Triangle angles total 180°.' }) },
            { title: 'Angles around a point', teach: 'Angles around a point add up to 360°. Subtract the known angles from 360° to find the missing one.', example: 'Angles ' + p + '°, ' + q + '° and ' + s + '° around a point: missing = 360° − ' + p + '° − ' + q + '° − ' + s + '° = ' + point + '°.', question: num('Three angles around a point are ' + p + '°, ' + q + '° and ' + s + '°. Work out the fourth angle in degrees.', point, { unit: '°', tolerance: 0.001, why: 'Angles around a point add to 360°. 360 − ' + p + ' − ' + q + ' − ' + s + ' = ' + point + '°.', reteach: 'Subtract all three known angles from 360: 360 − ' + p + ' − ' + q + ' − ' + s + '.', hint: 'Angles around a point total 360°.' }) }
          ],
          recap: ['Angles on a straight line add to 180°.', 'Angles in a triangle add to 180°.', 'Angles around a point add to 360°.'],
          final: num('Final check: two angles on a straight line are ' + fa + '° and ' + fb + '°. Work out the third angle in degrees.', f, { unit: '°', tolerance: 0.001, why: '180 − ' + fa + ' − ' + fb + ' = ' + f + '°.', reteach: 'Subtract both angles from 180.', hint: 'Straight line angles total 180°.' })
        });
      }
    },
    {
      key: 'pythagoras', title: "Pythagoras' theorem practice", keywords: ['pythagoras', "pythagoras' theorem", 'hypotenuse', 'right angled triangle', 'right triangle'],
      build: function (rng, ctx) {
        const tri = U.pick(rng, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20]]);
        const tri2 = U.pick(rng, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]);
        const tri3 = U.pick(rng, [[3, 4, 5], [5, 12, 13], [6, 8, 10], [7, 24, 25]]);
        const f = U.pick(rng, [[3, 4, 5], [5, 12, 13], [8, 15, 17]]);
        const a = tri[0], b = tri[1], c = tri[2];
        return make({
          title: "Pythagoras with " + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:pythagoras', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'pythagoras', 'geometry', ctx.topicLabel.toLowerCase()], summary: 'Find the hypotenuse and a shorter side using a² + b² = c².',
          steps: [
            { title: 'Finding the hypotenuse', teach: "Pythagoras' theorem says a² + b² = c² for a right-angled triangle, where c is the hypotenuse opposite the right angle.", example: 'Legs ' + a + ' cm and ' + b + ' cm: c² = ' + a + '² + ' + b + '² = ' + (a * a + b * b) + ', so c = √' + (a * a + b * b) + ' = ' + c + ' cm.', question: num('A right-angled triangle has legs ' + a + ' cm and ' + b + ' cm. Work out the hypotenuse in cm.', c, { unit: 'cm', tolerance: 0.01, why: 'c² = ' + a + '² + ' + b + '² = ' + (a * a) + ' + ' + (b * b) + ' = ' + (a * a + b * b) + '. c = √' + (a * a + b * b) + ' = ' + c + ' cm.', reteach: 'Square both shorter sides, add them, then take the square root.', hint: 'Square, add, then square root.' }) },
            { title: 'Finding a shorter side', teach: 'When finding a shorter side, rearrange to a² = c² − b². Subtract the known leg squared from the hypotenuse squared.', example: 'Hypotenuse ' + c + ' cm, one leg ' + a + ' cm: b² = ' + c + '² − ' + a + '² = ' + (c * c - a * a) + ', so b = ' + b + ' cm.', question: num('A right-angled triangle has hypotenuse ' + c + ' cm and one leg ' + a + ' cm. Work out the other leg in cm.', b, { unit: 'cm', tolerance: 0.01, why: 'b² = c² − a² = ' + (c * c) + ' − ' + (a * a) + ' = ' + (c * c - a * a) + '. b = √' + (c * c - a * a) + ' = ' + b + ' cm.', reteach: 'Subtract the leg squared from the hypotenuse squared, then square root.', hint: 'Rearrange: leg² = hypotenuse² − other leg².' }) },
            { title: 'Checking a right-angled triangle', teach: 'A triangle is right-angled if its longest side squared equals the sum of the squares of the other two sides. This is the converse of Pythagoras\' theorem.', example: tri3[0] + '² + ' + tri3[1] + '² = ' + (tri3[0] * tri3[0] + tri3[1] * tri3[1]) + ' = ' + tri3[2] + '², so the triangle with sides ' + tri3.join(', ') + ' is right-angled.', question: num('A right-angled triangle has legs ' + tri2[0] + ' cm and ' + tri2[1] + ' cm. Work out the hypotenuse in cm.', tri2[2], { unit: 'cm', tolerance: 0.01, why: 'c² = ' + tri2[0] + '² + ' + tri2[1] + '² = ' + (tri2[0] * tri2[0] + tri2[1] * tri2[1]) + ', so c = ' + tri2[2] + ' cm.', reteach: 'Square both legs, add them, then take the square root.', hint: 'Use a² + b² = c².' }) }
          ],
          recap: ['For a right-angled triangle, a² + b² = c².', 'The hypotenuse is the longest side, opposite the right angle.', 'To find a leg, subtract the other leg squared from the hypotenuse squared.'],
          final: num('Final check: a right-angled triangle has legs ' + f[0] + ' cm and ' + f[1] + ' cm. Work out the hypotenuse in cm.', f[2], { unit: 'cm', tolerance: 0.01, why: 'c = √(' + f[0] + '² + ' + f[1] + '²) = √' + (f[0] * f[0] + f[1] * f[1]) + ' = ' + f[2] + ' cm.', reteach: 'Square both legs, add, then square root.', hint: 'Square, add, square root.' })
        });
      }
    },
    {
      key: 'trigonometry', title: 'Trigonometry (SOH CAH TOA) practice', keywords: ['trigonometry', 'sine', 'cosine', 'tangent', 'sohcahtoa', 'sin cos tan', 'right angled trigonometry'],
      build: function (rng, ctx) {
        const angs = [30, 35, 40, 45, 50, 55, 60], th = U.pick(rng, angs), hyp = U.pick(rng, [8, 10, 12, 15, 20]);
        const opp = U.round(hyp * Math.sin(th * Math.PI / 180), 2), adj = U.round(hyp * Math.cos(th * Math.PI / 180), 2);
        const th2 = U.pick(rng, angs), adj2 = U.pick(rng, [4, 5, 6, 8, 10, 12]), opp2 = U.round(adj2 * Math.tan(th2 * Math.PI / 180), 2);
        const th3 = U.pick(rng, angs), hyp3 = U.pick(rng, [6, 9, 10, 14, 16]), adj3 = U.round(hyp3 * Math.cos(th3 * Math.PI / 180), 2);
        const thF = U.pick(rng, angs), hypF = U.pick(rng, [10, 12, 18, 20]), oppF = U.round(hypF * Math.sin(thF * Math.PI / 180), 2);
        return make({
          title: 'Trigonometry with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:trigonometry', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'trigonometry', 'geometry', ctx.topicLabel.toLowerCase()], summary: 'Use sin, cos and tan to find missing sides in right-angled triangles.',
          steps: [
            { title: 'Finding the opposite side', teach: 'SOH CAH TOA: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent. If you know the hypotenuse and angle, opposite = hypotenuse × sin(angle).', example: 'Hypotenuse ' + hyp + ' cm, angle ' + th + '°: opposite = ' + hyp + ' × sin ' + th + '° = ' + opp + ' cm.', question: num('A right-angled triangle has hypotenuse ' + hyp + ' cm and an angle of ' + th + '°. Work out the side opposite the angle in cm to 2 decimal places.', opp, { unit: 'cm', tolerance: 0.05, why: 'opposite = hypotenuse × sin(angle) = ' + hyp + ' × sin ' + th + '° = ' + opp + ' cm.', reteach: 'Use SOH: sin = opposite ÷ hypotenuse, so opposite = ' + hyp + ' × sin ' + th + '°.', hint: 'Use sin: opposite = hypotenuse × sin(angle).' }) },
            { title: 'Finding the adjacent side', teach: 'With the hypotenuse and an angle, the adjacent side is hypotenuse × cos(angle). Use CAH.', example: 'Hypotenuse ' + hyp3 + ' cm, angle ' + th3 + '°: adjacent = ' + hyp3 + ' × cos ' + th3 + '° = ' + adj3 + ' cm.', question: num('A right-angled triangle has hypotenuse ' + hyp3 + ' cm and an angle of ' + th3 + '°. Work out the side adjacent to the angle in cm to 2 decimal places.', adj3, { unit: 'cm', tolerance: 0.05, why: 'adjacent = hypotenuse × cos(angle) = ' + hyp3 + ' × cos ' + th3 + '° = ' + adj3 + ' cm.', reteach: 'Use CAH: cos = adjacent ÷ hypotenuse, so adjacent = ' + hyp3 + ' × cos ' + th3 + '°.', hint: 'Use cos: adjacent = hypotenuse × cos(angle).' }) },
            { title: 'Finding the opposite from the adjacent', teach: 'With the adjacent side and an angle, opposite = adjacent × tan(angle). Use TOA.', example: 'Adjacent ' + adj2 + ' cm, angle ' + th2 + '°: opposite = ' + adj2 + ' × tan ' + th2 + '° = ' + opp2 + ' cm.', question: num('A right-angled triangle has an angle of ' + th2 + '° and an adjacent side of ' + adj2 + ' cm. Work out the opposite side in cm to 2 decimal places.', opp2, { unit: 'cm', tolerance: 0.05, why: 'opposite = adjacent × tan(angle) = ' + adj2 + ' × tan ' + th2 + '° = ' + opp2 + ' cm.', reteach: 'Use TOA: tan = opposite ÷ adjacent, so opposite = ' + adj2 + ' × tan ' + th2 + '°.', hint: 'Use tan: opposite = adjacent × tan(angle).' }) }
          ],
          recap: ['SOH: sin = opposite ÷ hypotenuse.', 'CAH: cos = adjacent ÷ hypotenuse.', 'TOA: tan = opposite ÷ adjacent. Check your calculator is in degrees.'],
          final: num('Final check: a right-angled triangle has hypotenuse ' + hypF + ' cm and an angle of ' + thF + '°. Work out the opposite side in cm to 2 decimal places.', oppF, { unit: 'cm', tolerance: 0.05, why: 'opposite = ' + hypF + ' × sin ' + thF + '° = ' + oppF + ' cm.', reteach: 'Use opposite = hypotenuse × sin(angle).', hint: 'Use SOH.' })
        });
      }
    },
    {
      key: 'indices', title: 'Indices and powers practice', keywords: ['indices', 'index laws', 'powers', 'exponent', 'exponents', 'power rules'],
      build: function (rng, ctx) {
        const a = U.int(rng, 2, 5), p = U.int(rng, 2, 4), v1 = Math.pow(a, p);
        const m = U.int(rng, 2, 5), n = U.int(rng, 2, 5);
        const b = U.int(rng, 2, 4), q = U.int(rng, 2, 3), k = U.int(rng, 2, 3), v3 = Math.pow(b, q * k);
        const fA = U.int(rng, 2, 4), fP = U.int(rng, 2, 3), fV = Math.pow(fA, fP);
        return make({
          title: 'Indices with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:indices', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'indices', ctx.topicLabel.toLowerCase()], summary: 'Evaluate powers and apply the multiplication and power laws of indices.',
          steps: [
            { title: 'Evaluating a power', teach: 'An index tells you how many times to multiply the base by itself. For example, 2⁴ = 2 × 2 × 2 × 2 = 16.', example: a + '^' + p + ' = ' + Array(p).fill(a).join(' × ') + ' = ' + v1 + '.', question: num('Work out ' + a + '^' + p + '.', v1, { why: a + '^' + p + ' means ' + a + ' multiplied by itself ' + p + ' times, which is ' + v1 + '.', reteach: 'Multiply ' + a + ' by itself ' + p + ' times.', hint: a + ' × ' + a + (p > 2 ? ' × ' + a + '...' : '') }) },
            { title: 'Multiplying powers', teach: 'When multiplying powers with the same base, add the indices: xᵃ × xᵇ = xᵃ⁺ᵇ.', example: 'x^' + m + ' × x^' + n + ' = x^' + (m + n) + '.', question: num('Simplify x^' + m + ' × x^' + n + '. What is the index of x?', m + n, { why: 'Add the indices: ' + m + ' + ' + n + ' = ' + (m + n) + ', so the answer is x^' + (m + n) + '.', reteach: 'Same base, multiply means add the powers: ' + m + ' + ' + n + '.', hint: 'Add the two indices.' }) },
            { title: 'A power of a power', teach: 'When a power is raised to another power, multiply the indices: (xᵃ)ᵇ = xᵃᵇ.', example: '(' + b + '^' + q + ')^' + k + ' = ' + b + '^' + (q * k) + ' = ' + v3 + '.', question: num('Work out (' + b + '^' + q + ')^' + k + '.', v3, { why: 'Multiply the indices: ' + q + ' × ' + k + ' = ' + (q * k) + '. So ' + b + '^' + (q * k) + ' = ' + v3 + '.', reteach: 'Power of a power: multiply the indices, then evaluate ' + b + '^' + (q * k) + '.', hint: 'Multiply the powers first.' }) }
          ],
          recap: ['aⁿ means a multiplied by itself n times.', 'xᵃ × xᵇ = xᵃ⁺ᵇ.', '(xᵃ)ᵇ = xᵃᵇ.'],
          final: num('Final check: work out ' + fA + '^' + fP + '.', fV, { why: fA + '^' + fP + ' = ' + Array(fP).fill(fA).join(' × ') + ' = ' + fV + '.', reteach: 'Multiply ' + fA + ' by itself ' + fP + ' times.', hint: 'Repeated multiplication.' })
        });
      }
    },
    {
      key: 'standard-form', title: 'Standard form practice', keywords: ['standard form', 'scientific notation', 'standard index form'],
      build: function (rng, ctx) {
        const coef = U.round(U.int(rng, 15, 95) / 10, 1), exp = U.int(rng, 3, 6), val = coef * Math.pow(10, exp);
        const c2 = U.int(rng, 1, 9), e2 = U.int(rng, 2, 4), v2 = c2 * Math.pow(10, -e2);
        const a = U.int(rng, 2, 3), b = U.int(rng, 2, 3), p = U.int(rng, 2, 5), q = U.int(rng, 2, 5);
        const cf = U.int(rng, 2, 9), ef = U.int(rng, 3, 5);
        return make({
          title: 'Standard form with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:standard-form', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'standard form', ctx.topicLabel.toLowerCase()], summary: 'Convert numbers to and from standard form and multiply in standard form.',
          steps: [
            { title: 'Writing large numbers in standard form', teach: 'Standard form writes a number as a × 10ⁿ where 1 ≤ a < 10 and n is an integer. For a large number, n is the number of places the decimal point moves left.', example: val + ' = ' + coef + ' × 10^' + exp + '.', question: num('Write ' + val + ' in standard form as a × 10^n. What is n?', exp, { why: 'Move the decimal point left until the number is between 1 and 10: ' + coef + '. It moves ' + exp + ' places, so the power is ' + exp + '.', reteach: 'Put the decimal point after the first digit to get ' + coef + '. Count how many places it moved: ' + exp + '.', hint: 'Count the digits after the first one for a large number.' }) },
            { title: 'Writing small numbers in standard form', teach: 'For a small number, n is negative. Move the decimal point right to get a number between 1 and 10 and count the places moved.', example: v2 + ' = ' + c2 + ' × 10^-' + e2 + '.', question: num('Write ' + v2 + ' in standard form as a × 10^n. What is n?', -e2, { why: 'Move the decimal point right ' + e2 + ' places to get ' + c2 + '. Moving right gives a negative index: -' + e2 + '.', reteach: 'Count how many places the point moves right to make ' + c2 + '. The index is negative.', hint: 'Small numbers have a negative power.' }) },
            { title: 'Multiplying in standard form', teach: 'To multiply numbers in standard form, multiply the front numbers and add the indices. Adjust the answer so the front number is between 1 and 10.', example: '(' + a + ' × 10^' + p + ') × (' + b + ' × 10^' + q + ') = ' + (a * b) + ' × 10^' + (p + q) + '.', question: num('Work out (' + a + ' × 10^' + p + ') × (' + b + ' × 10^' + q + '). What is the index of 10 in the answer?', p + q, { why: 'Multiply the front numbers and add the powers: ' + p + ' + ' + q + ' = ' + (p + q) + '. (If the front number is 10 or more, adjust once.)', reteach: 'Add the indices when multiplying powers of 10: ' + p + ' + ' + q + '.', hint: 'Add the powers.' }) }
          ],
          recap: ['Standard form is a × 10ⁿ with 1 ≤ a < 10.', 'Large numbers have a positive index; small numbers have a negative index.', 'Multiply front numbers and add indices.'],
          final: num('Final check: write ' + (cf * Math.pow(10, ef)) + ' in standard form as a × 10^n. What is n?', ef, { why: 'The number becomes ' + cf + ' × 10^' + ef + ', so n = ' + ef + '.', reteach: 'Move the decimal point left until you get ' + cf + ', then count the moves.', hint: 'Count the digits after the first digit.' })
        });
      }
    },
    {
      key: 'simultaneous', title: 'Simultaneous equations practice', keywords: ['simultaneous', 'simultaneous equations', 'two equations'],
      build: function (rng, ctx) {
        const x = U.int(rng, 3, 10), y = U.int(rng, 2, 9);
        const s = x + y, d = x - y;
        const x2 = U.int(rng, 2, 9), y2 = U.int(rng, 2, 8);
        const eq1 = 2 * x2 + y2, eq2 = x2 + y2;
        const xf = U.int(rng, 3, 11), yf = U.int(rng, 2, 9), sf = xf + yf, df = xf - yf;
        return make({
          title: 'Simultaneous equations with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:simultaneous', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'simultaneous', 'algebra', ctx.topicLabel.toLowerCase()], summary: 'Solve pairs of linear simultaneous equations by elimination.',
          steps: [
            { title: 'Eliminate by adding', teach: 'When the y terms have opposite signs (one +y and one −y), add the two equations to eliminate y. Solve for x.', example: 'x + y = ' + s + ' and x − y = ' + d + '. Add: 2x = ' + (s + d) + ', so x = ' + x + '.', question: num('Solve the simultaneous equations x + y = ' + s + ' and x − y = ' + d + '. What is x?', x, { why: 'Adding the equations eliminates y: 2x = ' + s + ' + ' + d + ' = ' + (s + d) + ', so x = ' + x + '.', reteach: 'Add the left sides and right sides: x + x = 2x and the y terms cancel. Then divide by 2.', hint: 'Add the two equations.' }) },
            { title: 'Find the other variable', teach: 'Once you know one variable, substitute it back into either original equation and solve for the other variable.', example: 'With x = ' + x + ' in x + y = ' + s + ': ' + x + ' + y = ' + s + ', so y = ' + s + ' − ' + x + ' = ' + y + '.', question: num('Using x = ' + x + ' and x + y = ' + s + ', what is y?', y, { why: 'Substitute x = ' + x + ': ' + x + ' + y = ' + s + ', so y = ' + s + ' − ' + x + ' = ' + y + '.', reteach: 'Put ' + x + ' in place of x in x + y = ' + s + ' and subtract to find y.', hint: 'Substitute x back into x + y = ' + s + '.' }) },
            { title: 'Eliminate by subtracting', teach: 'When both equations have the same coefficient for y, subtract one equation from the other to eliminate y.', example: '2x + y = ' + eq1 + ' and x + y = ' + eq2 + '. Subtract: x = ' + (eq1 - eq2) + '.', question: num('Solve 2x + y = ' + eq1 + ' and x + y = ' + eq2 + '. What is x?', eq1 - eq2, { why: 'Subtract the second equation from the first: (2x − x) + (y − y) = ' + eq1 + ' − ' + eq2 + ', so x = ' + (eq1 - eq2) + '.', reteach: 'Subtracting cancels y: 2x − x = x and ' + eq1 + ' − ' + eq2 + ' = ' + (eq1 - eq2) + '.', hint: 'Subtract the equations to remove y.' }) }
          ],
          recap: ['Add equations when y terms have opposite signs; subtract when they match.', 'Solve for one variable, then substitute back to find the other.', 'Check both values satisfy both equations.'],
          final: num('Final check: solve x + y = ' + sf + ' and x − y = ' + df + '. What is x?', xf, { why: 'Add the equations: 2x = ' + sf + ' + ' + df + ' = ' + (sf + df) + ', so x = ' + xf + '.', reteach: 'Add the two equations to eliminate y, then divide by 2.', hint: 'Add the equations.' })
        });
      }
    },
    {
      key: 'inequalities', title: 'Inequalities practice', keywords: ['inequality', 'inequalities', 'solving inequalities', 'integer solutions'],
      build: function (rng, ctx) {
        const a = U.int(rng, 2, 5), x0 = U.int(rng, 2, 9), b = U.int(rng, 1, 8), c = a * x0 + b;
        const b2 = U.int(rng, 2, 5), a2 = U.int(rng, 12, 24), x1 = U.int(rng, 2, 7), c2 = a2 - b2 * x1;
        const lo = U.int(rng, 1, 4), hi = U.int(rng, 3, 8), count = lo + hi;
        const aF = U.int(rng, 2, 6), xF = U.int(rng, 3, 10), bF = U.int(rng, 1, 9), cF = aF * xF + bF;
        return make({
          title: 'Inequalities with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:inequalities', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'inequalities', 'algebra', ctx.topicLabel.toLowerCase()], summary: 'Solve linear inequalities and find integer solutions.',
          steps: [
            { title: 'Solving a linear inequality', teach: 'Solve an inequality like an equation: do the same operation to both sides. Keep the inequality sign the same unless you multiply or divide by a negative number.', example: a + 'x + ' + b + ' ≤ ' + c + ' → ' + a + 'x ≤ ' + (c - b) + ' → x ≤ ' + x0 + '.', question: num('Solve ' + a + 'x + ' + b + ' ≤ ' + c + '. What is the greatest integer value of x?', x0, { why: 'Subtract ' + b + ': ' + a + 'x ≤ ' + (c - b) + '. Divide by ' + a + ': x ≤ ' + x0 + '. The greatest integer is ' + x0 + '.', reteach: 'Subtract ' + b + ', divide by ' + a + ', and remember x can equal ' + x0 + ' because of ≤.', hint: 'Solve it like an equation first.' }) },
            { title: 'Negative coefficient of x', teach: 'When you divide or multiply an inequality by a negative number, reverse the inequality sign.', example: a2 + ' − ' + b2 + 'x ≥ ' + c2 + ' → −' + b2 + 'x ≥ ' + (c2 - a2) + ' → x ≤ ' + x1 + '.', question: num('Solve ' + a2 + ' − ' + b2 + 'x ≥ ' + c2 + '. What is the greatest integer value of x?', x1, { why: 'Subtract ' + a2 + ': −' + b2 + 'x ≥ ' + (c2 - a2) + '. Divide by −' + b2 + ' and flip the sign: x ≤ ' + x1 + '. Greatest integer is ' + x1 + '.', reteach: 'Move ' + a2 + ' across, then divide by −' + b2 + ' and flip ≥ to ≤.', hint: 'Flip the sign when dividing by a negative.' }) },
            { title: 'Counting integer solutions', teach: 'List the integers that satisfy an inequality, or count them carefully using the endpoints.', example: 'Integers satisfying −' + lo + ' < x ≤ ' + hi + ' are ' + Array.from({ length: count }, function (_, i) { return -lo + 1 + i; }).join(', ') + ': there are ' + count + '.', question: num('How many integers satisfy −' + lo + ' < x ≤ ' + hi + '?', count, { why: 'The integers run from ' + (-lo + 1) + ' to ' + hi + ' inclusive. Count them: ' + count + '.', reteach: 'Start at −' + (lo - 1) + ' and count up to ' + hi + ' inclusive.', hint: 'List the integers and count them.' }) }
          ],
          recap: ['Solve inequalities like equations.', 'Flip the sign when multiplying or dividing by a negative.', 'Check whether endpoints are included by <, ≤, > or ≥.'],
          final: num('Final check: solve ' + aF + 'x + ' + bF + ' ≤ ' + cF + '. What is the greatest integer value of x?', xF, { why: 'Subtract ' + bF + ': ' + aF + 'x ≤ ' + (cF - bF) + '. Divide by ' + aF + ': x ≤ ' + xF + '. Greatest integer is ' + xF + '.', reteach: 'Subtract ' + bF + ', then divide by ' + aF + '.', hint: 'Solve like an equation.' })
        });
      }
    },
    {
      key: 'calculus', title: 'Differentiation practice', keywords: ['differentiate', 'differentiation', 'derivative', 'gradient function', 'calculus', 'differential calculus'],
      build: function (rng, ctx) {
        const a = U.int(rng, 2, 7), n = U.int(rng, 2, 4), b = U.int(rng, 1, 9), x = U.int(rng, 2, 5);
        const d1 = a * n * Math.pow(x, n - 1) + b;
        const a2 = U.int(rng, 2, 6), n2 = U.int(rng, 2, 4), x2 = U.int(rng, 2, 4), d2 = a2 * n2 * Math.pow(x2, n2 - 1);
        const a3 = U.int(rng, 2, 8), x3 = U.int(rng, 2, 6), d3 = 2 * a3 * x3;
        const aF = U.int(rng, 2, 6), nF = U.int(rng, 2, 3), bF = U.int(rng, 1, 7), xF = U.int(rng, 2, 4), f = aF * nF * Math.pow(xF, nF - 1) + bF;
        return make({
          title: 'Differentiation with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:calculus', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'calculus', 'differentiation', ctx.topicLabel.toLowerCase()], summary: 'Differentiate powers and evaluate the gradient at a point.',
          steps: [
            { title: 'Differentiating ax^n + bx', teach: 'To differentiate axⁿ, multiply by the power and reduce the power by 1: the derivative of axⁿ is anxⁿ⁻¹. The derivative of bx is b.', example: 'y = ' + a + 'x^' + n + ' + ' + b + 'x → dy/dx = ' + (a * n) + 'x^' + (n - 1) + ' + ' + b + '. At x = ' + x + ': ' + (a * n) + ' × ' + x + '^' + (n - 1) + ' + ' + b + ' = ' + d1 + '.', question: num('Find dy/dx of y = ' + a + 'x^' + n + ' + ' + b + 'x at x = ' + x + '.', d1, { why: 'dy/dx = ' + (a * n) + 'x^' + (n - 1) + ' + ' + b + '. At x = ' + x + ': ' + (a * n) + ' × ' + x + '^' + (n - 1) + ' + ' + b + ' = ' + d1 + '.', reteach: 'Bring the power ' + n + ' down to multiply ' + a + ', reduce the power to ' + (n - 1) + ', then substitute x = ' + x + '.', hint: 'Multiply by the power, then subtract 1 from the power.' }) },
            { title: 'Differentiating a single power term', teach: 'For y = axⁿ, dy/dx = anxⁿ⁻¹. Substitute the x value after differentiating.', example: 'y = ' + a2 + 'x^' + n2 + ' → dy/dx = ' + (a2 * n2) + 'x^' + (n2 - 1) + '. At x = ' + x2 + ': ' + d2 + '.', question: num('Find the gradient of y = ' + a2 + 'x^' + n2 + ' at x = ' + x2 + '.', d2, { why: 'dy/dx = ' + (a2 * n2) + 'x^' + (n2 - 1) + '. At x = ' + x2 + ': ' + (a2 * n2) + ' × ' + x2 + '^' + (n2 - 1) + ' = ' + d2 + '.', reteach: 'Differentiate to ' + (a2 * n2) + 'x^' + (n2 - 1) + ', then substitute x = ' + x2 + '.', hint: 'Differentiate first, then substitute.' }) },
            { title: 'Gradient of a quadratic', teach: 'For y = ax², dy/dx = 2ax. The gradient at a point is the value of dy/dx at that x.', example: 'y = ' + a3 + 'x² → dy/dx = ' + (2 * a3) + 'x. At x = ' + x3 + ': gradient = ' + (2 * a3) + ' × ' + x3 + ' = ' + d3 + '.', question: num('Find the gradient of y = ' + a3 + 'x² at x = ' + x3 + '.', d3, { why: 'dy/dx = ' + (2 * a3) + 'x. At x = ' + x3 + ': ' + (2 * a3) + ' × ' + x3 + ' = ' + d3 + '.', reteach: 'The derivative of ' + a3 + 'x² is ' + (2 * a3) + 'x. Multiply by x = ' + x3 + '.', hint: 'Derivative of ax² is 2ax.' }) }
          ],
          recap: ['d/dx (axⁿ) = anxⁿ⁻¹.', 'The derivative of a constant is 0; the derivative of bx is b.', 'Evaluate the gradient by substituting x into dy/dx.'],
          final: num('Final check: find dy/dx of y = ' + aF + 'x^' + nF + ' + ' + bF + 'x at x = ' + xF + '.', f, { why: 'dy/dx = ' + (aF * nF) + 'x^' + (nF - 1) + ' + ' + bF + '. At x = ' + xF + ': ' + f + '.', reteach: 'Bring the power down, reduce it by 1, add ' + bF + ', then substitute x = ' + xF + '.', hint: 'Differentiate, then substitute.' })
        });
      }
    },
    {
      key: 'integration', title: 'Definite integration practice', keywords: ['integrate', 'integration', 'definite integral', 'integral', 'area under curve'],
      build: function (rng, ctx) {
        const a = U.int(rng, 2, 8), k = U.int(rng, 2, 5), v1 = U.round(a * k * k / 2, 2);
        const a2 = U.int(rng, 2, 6), k2 = U.int(rng, 2, 4), v2 = U.round(a2 * Math.pow(k2, 3) / 3, 2);
        const a3 = U.int(rng, 2, 5), k3 = U.int(rng, 1, 3), v3 = U.round(a3 * Math.pow(k3, 4) / 4, 2);
        const af = U.int(rng, 2, 6), kf = U.int(rng, 2, 4), vf = U.round(af * Math.pow(kf, 3) / 3, 2);
        return make({
          title: 'Integration with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:integration', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'calculus', 'integration', ctx.topicLabel.toLowerCase()], summary: 'Integrate powers and evaluate definite integrals from 0 to k.',
          steps: [
            { title: 'Integrating ax', teach: 'To integrate axⁿ, add 1 to the power and divide by the new power: ∫axⁿ dx = axⁿ⁺¹/(n+1) + C. For a definite integral from 0 to k, substitute k and 0 and subtract.', example: '∫₀^' + k + ' ' + a + 'x dx = [' + a + 'x²/2]₀^' + k + ' = ' + a + ' × ' + k + '²/2 = ' + v1 + '.', question: num('Evaluate the definite integral of ' + a + 'x from 0 to ' + k + '.', v1, { tolerance: 0.02, why: '∫' + a + 'x dx = ' + a + 'x²/2. From 0 to ' + k + ': ' + a + ' × ' + k + '²/2 = ' + v1 + '.', reteach: 'Increase the power of x from 1 to 2 and divide by 2, then substitute x = ' + k + ' and x = 0 and subtract.', hint: 'Integral of ax is ax²/2.' }) },
            { title: 'Integrating ax²', teach: 'Integrate ax² by adding 1 to the power (giving x³) and dividing by 3. Evaluate between the limits.', example: '∫₀^' + k2 + ' ' + a2 + 'x² dx = [' + a2 + 'x³/3]₀^' + k2 + ' = ' + a2 + ' × ' + k2 + '³/3 = ' + v2 + '.', question: num('Evaluate the definite integral of ' + a2 + 'x² from 0 to ' + k2 + '.', v2, { tolerance: 0.02, why: '∫' + a2 + 'x² dx = ' + a2 + 'x³/3. At x = ' + k2 + ': ' + a2 + ' × ' + k2 + '³/3 = ' + v2 + '.', reteach: 'The integral of x² is x³/3, so ' + a2 + 'x² integrates to ' + a2 + 'x³/3. Substitute x = ' + k2 + '.', hint: 'Add 1 to the power and divide by 3.' }) },
            { title: 'Higher powers', teach: 'Use the same rule for any power: add 1 to the exponent and divide by the new exponent. For limits 0 to k, only the k term remains because 0 to a positive power is 0.', example: '∫₀^' + k3 + ' ' + a3 + 'x³ dx = [' + a3 + 'x⁴/4]₀^' + k3 + ' = ' + a3 + ' × ' + k3 + '⁴/4 = ' + v3 + '.', question: num('Evaluate the definite integral of ' + a3 + 'x³ from 0 to ' + k3 + '.', v3, { tolerance: 0.02, why: '∫' + a3 + 'x³ dx = ' + a3 + 'x⁴/4. At x = ' + k3 + ': ' + a3 + ' × ' + k3 + '⁴/4 = ' + v3 + '.', reteach: 'Increase the power from 3 to 4 and divide by 4, then substitute x = ' + k3 + '.', hint: 'Integral of x³ is x⁴/4.' }) }
          ],
          recap: ['∫axⁿ dx = axⁿ⁺¹/(n+1) + C.', 'For a definite integral, evaluate at the upper limit and subtract the lower limit.', 'With a lower limit of 0, the lower term is zero for positive powers.'],
          final: num('Final check: evaluate the definite integral of ' + af + 'x² from 0 to ' + kf + '.', vf, { tolerance: 0.02, why: '∫' + af + 'x² dx = ' + af + 'x³/3. At x = ' + kf + ': ' + af + ' × ' + kf + '³/3 = ' + vf + '.', reteach: 'Integrate ' + af + 'x² to ' + af + 'x³/3, then put x = ' + kf + ' and subtract the value at 0.', hint: 'Use ax³/3.' })
        });
      }
    },
    {
      key: 'logs', title: 'Logarithms practice', keywords: ['logarithm', 'logarithms', 'log', 'logs', 'log rules'],
      build: function (rng, ctx) {
        const base = U.pick(rng, [2, 3, 5, 10]), p = U.int(rng, 1, 4), v = Math.pow(base, p);
        const b2 = U.pick(rng, [2, 10, 5]), p2 = U.int(rng, 2, 4), v2 = Math.pow(b2, p2);
        const b3 = U.pick(rng, [2, 3, 10]), p3 = U.int(rng, 2, 3), p4 = U.int(rng, 1, 3), v3 = Math.pow(b3, p3 + p4);
        const bf = U.pick(rng, [2, 3, 5, 10]), pf = U.int(rng, 2, 4), vf = Math.pow(bf, pf);
        return make({
          title: 'Logarithms with ' + ctx.topicLabel, subject: 'Mathematics', category: 'maths', level: ctx.level, generator: 'maths:logs', accuracyNote: MATH_NOTE,
          keywords: ['maths', 'logarithms', ctx.topicLabel.toLowerCase()], summary: 'Evaluate logarithms and use the multiplication law of logs.',
          steps: [
            { title: 'What a logarithm means', teach: 'logₐ(x) asks: what power of a gives x? For example, log₂(8) = 3 because 2³ = 8.', example: 'log_' + base + '(' + v + ') = ' + p + ' because ' + base + '^' + p + ' = ' + v + '.', question: num('Work out log_' + base + '(' + v + ').', p, { why: base + '^' + p + ' = ' + v + ', so log_' + base + '(' + v + ') = ' + p + '.', reteach: 'Ask what power you raise ' + base + ' to in order to get ' + v + '.', hint: 'Which power of ' + base + ' gives ' + v + '?' }) },
            { title: 'Logs base 10 and base 2', teach: 'log₁₀(1000) = 3 because 10³ = 1000. log₂(16) = 4 because 2⁴ = 16. Use the definition every time.', example: 'log_' + b2 + '(' + v2 + ') = ' + p2 + ' because ' + b2 + '^' + p2 + ' = ' + v2 + '.', question: num('Work out log_' + b2 + '(' + v2 + ').', p2, { why: b2 + ' to the power ' + p2 + ' = ' + v2 + ', so the log is ' + p2 + '.', reteach: 'Rewrite ' + v2 + ' as a power of ' + b2 + '; the index is the answer.', hint: 'What power of ' + b2 + ' gives ' + v2 + '?' }) },
            { title: 'The product law', teach: 'The product law says logₐ(MN) = logₐ(M) + logₐ(N). Adding logs means multiplying the numbers inside.', example: 'log_' + b3 + '(' + Math.pow(b3, p3) + ') + log_' + b3 + '(' + Math.pow(b3, p4) + ') = log_' + b3 + '(' + v3 + ') = ' + (p3 + p4) + '.', question: num('Work out log_' + b3 + '(' + Math.pow(b3, p3) + ') + log_' + b3 + '(' + Math.pow(b3, p4) + ').', p3 + p4, { why: 'Add the logs by multiplying inside: log_' + b3 + '(' + v3 + '). Since ' + b3 + '^' + (p3 + p4) + ' = ' + v3 + ', the answer is ' + (p3 + p4) + '.', reteach: 'Use log M + log N = log(MN), so multiply the two numbers, then find the power of ' + b3 + '.', hint: 'Add the two logs by adding the powers.' }) }
          ],
          recap: ['logₐ(x) = n means aⁿ = x.', 'logₐ(MN) = logₐ(M) + logₐ(N).', 'Rewrite numbers as powers of the base to evaluate logs.'],
          final: num('Final check: work out log_' + bf + '(' + vf + ').', pf, { why: bf + '^' + pf + ' = ' + vf + ', so log_' + bf + '(' + vf + ') = ' + pf + '.', reteach: 'Find the power of ' + bf + ' that equals ' + vf + '.', hint: 'Which power of ' + bf + ' gives ' + vf + '?' })
        });
      }
    }
  ];
});
