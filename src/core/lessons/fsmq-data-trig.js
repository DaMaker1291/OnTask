/* OCR FSMQ 6993 course data: Pythagoras and trigonometry (PT). */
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
      id: 'trig-ratios-any-angle', sec: 'trig', sp: 'PT1', diff: 'foundation',
      title: 'Trigonometric ratios for any angle',
      summary: 'Find sin, cos and tan of angles in any quadrant using coordinates, reference angles and the CAST signs.',
      teach: 'For an angle theta in standard position, take a point (x, y) on its terminal side and let r = sqrt(x^2 + y^2). Then sin theta = y/r, cos theta = x/r and tan theta = y/x. The reference angle is the acute angle between the terminal side and the x-axis. In quadrant 1 all three ratios are positive (CAST: All). In quadrant 2 only sin is positive (Sin). In quadrant 3 only tan is positive (Tan). In quadrant 4 only cos is positive (Cos). Use the reference angle to get the size, then choose the sign from the quadrant.',
      examples: [
        'Find sin 150°, cos 150° and tan 150°. Step 1: 150° is in quadrant 2 and its reference angle is 180° - 150° = 30°. Step 2: in quadrant 2 only sin is positive. Step 3: sin 150° = sin 30° = 1/2, cos 150° = -cos 30° = -sqrt(3)/2 and tan 150° = -tan 30° = -1/sqrt(3).',
        'The point P(-3, 4) lies on the terminal side of an angle theta. Step 1: r = sqrt((-3)^2 + 4^2) = 5. Step 2: sin theta = y/r = 4/5, cos theta = x/r = -3/5 and tan theta = y/x = -4/3.'
      ],
      terms: [
        ['reference angle', 'The acute angle between the terminal side of an angle and the x-axis.'],
        ['quadrant', 'One of the four regions of the coordinate plane, numbered anticlockwise from the top right.'],
        ['CAST diagram', 'A sign rule for quadrants: All positive in Q1, Sin in Q2, Tan in Q3, Cos in Q4.'],
        ['standard position', 'An angle drawn with its vertex at the origin and its starting side on the positive x-axis.']
      ],
      facts: [
        ['In which quadrant are both sin theta and cos theta positive?', 'first;1;quadrant 1', 'In quadrant 1 both x and y are positive, so sin and cos are positive.', 'Use the CAST diagram.'],
        ['What is the sign of cos 120°?', 'negative;-', '120° is in quadrant 2, where only sin is positive, so cos is negative.', 'Quadrant 2 is the Sin quadrant.'],
        ['What is the exact value of sin 150° as a fraction?', '1/2;0.5', '150° has reference angle 30° and is in quadrant 2 where sin is positive, so sin 150° = sin 30° = 1/2.', 'Use the reference angle 30°.'],
        ['For a point (-5, 12) on the terminal side of theta, what is r = sqrt(x^2 + y^2)?', '13', 'r = sqrt((-5)^2 + 12^2) = sqrt(25 + 144) = sqrt(169) = 13.', 'Square both coordinates, add, then square root.']
      ],
      calcs: [
        ['Given sin theta = 3/5 and theta in quadrant 2, calculate cos theta.', -0.8, 'cos theta = -sqrt(1 - (3/5)^2) = -sqrt(16/25) = -4/5 = -0.8 because cos is negative in quadrant 2.', 0.001, '-0.8', 'Use sin^2 + cos^2 = 1 and the quadrant sign.'],
        ['The point P(-8, -6) lies on the terminal side of theta. Calculate tan theta.', 0.75, 'tan theta = y/x = (-6)/(-8) = 6/8 = 0.75.', 0.001, '0.75', 'tan theta = y divided by x.']
      ],
      choice: ['Which expression equals tan 210°?', ['tan 30°', '-tan 30°', '-tan 60°', 'cos 30°'], 0, '210° is in quadrant 3 with reference angle 30°. Tan is positive in quadrant 3, so tan 210° = tan 30°.'],
      written: {
        p: 'Explain how to find sin theta, cos theta and tan theta when theta is an obtuse angle, such as 120°.',
        kp: [
          ['find the reference angle', ['reference angle', '180 - 120', '60']],
          ['choose signs from the quadrant', ['quadrant 2', 'second quadrant', 'only sin is positive', 'CAST']],
          ['give correct values with signs', ['sin 120', 'cos 120', 'tan 120']]
        ],
        min: 2,
        model: 'For 120°, find the reference angle 180° - 120° = 60°. It lies in quadrant 2, where only sin is positive. So sin 120° = sin 60° = sqrt(3)/2, cos 120° = -cos 60° = -1/2 and tan 120° = -tan 60° = -sqrt(3).',
        w: 'Use the reference angle 60°, then apply the quadrant 2 signs: sin positive, cos and tan negative.',
        h: 'Start with the acute angle to the x-axis, then decide the signs.'
      }
    },
    {
      id: 'trig-graphs-exact-values', sec: 'trig', sp: 'PT1', diff: 'core',
      title: 'Trigonometric graphs and exact values',
      summary: 'Sketch and use the graphs of sin, cos and tan, and recall exact values for 0°, 30°, 45°, 60° and 90°.',
      teach: 'Between 0° and 360°, y = sin x starts at 0, reaches 1 at 90°, returns to 0 at 180°, reaches -1 at 270° and returns to 0 at 360°. The graph of y = cos x starts at 1, is 0 at 90°, -1 at 180°, 0 at 270° and 1 at 360°. Both have period 360° and repeat every 360°. The graph of y = tan x has period 180° and has asymptotes at 90°, 270° and every 180° after that, because cos x = 0 there. Exact values come from the triangles for 30°-60°-90° and 45°-45°-90°: sin 30° = 1/2, sin 45° = sqrt(2)/2, sin 60° = sqrt(3)/2; cos runs in reverse; tan 30° = 1/sqrt(3), tan 45° = 1, tan 60° = sqrt(3).',
      examples: [
        'Sketch y = sin x for 0° ≤ x ≤ 360°. Step 1: mark the key points (0, 0), (90, 1), (180, 0), (270, -1) and (360, 0). Step 2: join them with a smooth wave, symmetric about 90° and 270°.',
        'Find cos 135° and tan 240°. Step 1: 135° is in quadrant 2 with reference angle 45°, and cos is negative there, so cos 135° = -cos 45° = -sqrt(2)/2. Step 2: 240° = 180° + 60° is in quadrant 3 where tan is positive, so tan 240° = tan 60° = sqrt(3).'
      ],
      terms: [
        ['period', 'The smallest positive angle over which a trigonometric graph repeats its pattern.'],
        ['asymptote', 'A line that a graph approaches but never meets, such as x = 90° for y = tan x.'],
        ['amplitude', 'Half the distance between the maximum and minimum values of a wave.'],
        ['exact value', 'A value written as a fraction or surd rather than a rounded decimal.']
      ],
      facts: [
        ['What is the period of y = sin x in degrees?', '360;360°', 'The sin graph repeats every 360°.', 'One full wave is one circle.'],
        ['What is the period of y = tan x in degrees?', '180;180°', 'The tan graph repeats every 180°.', 'It repeats twice in 360°.'],
        ['What is the exact value of cos 60°?', '1/2;0.5', 'cos 60° = 1/2.', 'Use the 30-60-90 triangle.'],
        ['At which angles between 0° and 360° does y = tan x have asymptotes?', '90 and 270;90, 270;90;270', 'tan x = sin x / cos x is undefined where cos x = 0, at 90° and 270°.', 'Look where cos x = 0.']
      ],
      calcs: [
        ['Calculate sin 225°, giving your answer to 3 significant figures.', -0.707, '225° is in quadrant 3 with reference angle 45°, so sin 225° = -sin 45° = -sqrt(2)/2 = -0.707106... = -0.707 to 3 s.f.', 0.001, '-0.707', '225° = 180° + 45° and sin is negative in quadrant 3.'],
        ['The curve y = 3 + 2 cos x has maximum value M. Calculate M.', 5, 'cos x has maximum 1, so the maximum of y is 3 + 2 × 1 = 5.', 0.001, '5', 'The largest value of cos x is 1.']
      ],
      choice: ['At which angle between 0° and 360° does y = cos x have a maximum?', ['0°', '90°', '180°', '270°'], 0, 'cos 0° = 1, which is the maximum value of cos x. At 180° the value is -1.'],
      written: {
        p: 'Describe the graph of y = sin x for 0° ≤ x ≤ 360°. Include its maximum, minimum, period and where it crosses the x-axis.',
        kp: [
          ['maximum 1 at 90° and minimum -1 at 270°', ['90', '270', 'maximum 1', 'minimum -1']],
          ['zeros at 0°, 180° and 360°', ['0', '180', '360', 'crosses']],
          ['period 360° and wave shape', ['period 360', 'period', 'wave', 'smooth']]
        ],
        min: 2,
        model: 'The graph is a smooth wave with period 360°. It has maximum 1 at 90° and minimum -1 at 270°. It crosses the x-axis at 0°, 180° and 360°.',
        w: 'Mention max 1 at 90°, min -1 at 270°, zeros at 0°, 180°, 360° and period 360°.',
        h: 'Start at (0, 0), then go through the five key points.'
      }
    },
    {
      id: 'sine-rule', sec: 'trig', sp: 'PT2', diff: 'foundation',
      title: 'The sine rule',
      summary: 'Use a/sin A = b/sin B = c/sin C to find missing sides and angles in non-right-angled triangles.',
      teach: 'In any triangle ABC, side a is opposite angle A, side b is opposite angle B and side c is opposite angle C. The sine rule says a/sin A = b/sin B = c/sin C, or equivalently sin A/a = sin B/b = sin C/c. Use it when you know a side and its opposite angle, plus one more side or angle. To find a side, multiply the known side by the sine of its opposite angle: for example b = a sin B / sin A. Always pair each side with the angle opposite it and check that the triangle is possible.',
      examples: [
        'In triangle ABC, A = 40°, B = 65° and a = 10 cm. Step 1: pair a with A and b with B. Step 2: b = a sin B / sin A = 10 sin 65° / sin 40°. Step 3: b = 10 × 0.9063 / 0.6428 = 14.1 cm to 3 s.f.',
        'In triangle ABC, B = 50°, C = 70° and b = 12 cm. Step 1: pair b with B and c with C. Step 2: c = b sin C / sin B = 12 sin 70° / sin 50°. Step 3: c = 12 × 0.9397 / 0.7660 = 14.7 cm to 3 s.f.'
      ],
      terms: [
        ['sine rule', 'The relationship a/sin A = b/sin B = c/sin C in any triangle.'],
        ['opposite side', 'The side of a triangle that does not touch a given vertex, labelled with the matching lowercase letter.'],
        ['opposite angle', 'The angle across the triangle from a given side.'],
        ['solving a triangle', 'Finding all the missing sides and angles of a triangle.']
      ],
      facts: [
        ['Write the sine rule linking side a, angle A, side b and angle B.', 'a/sin A = b/sin B; a/sinA = b/sinB; sin A/a = sin B/b; sinA/a = sinB/b', 'The sine rule pairs each side with the sine of its opposite angle.', 'Put each side over the sine of its opposite angle.'],
        ['In triangle ABC, which side is opposite angle A?', 'a;side a;BC', 'Side a is opposite angle A and joins vertices B and C.', 'Use the matching lowercase letter.'],
        ['In triangle ABC, which angle is opposite side b?', 'angle B;B;B', 'Side b is opposite angle B.', 'Match lowercase side with uppercase angle.'],
        ['If x/sin 30° = 8/sin 90°, what is x?', '4', 'x = 8 sin 30° / sin 90° = 8 × 0.5 / 1 = 4.', 'sin 30° = 0.5 and sin 90° = 1.']
      ],
      calcs: [
        ['In triangle ABC, A = 35°, B = 80° and a = 8 cm. Calculate b in cm to 3 significant figures.', 13.7, 'b = a sin B / sin A = 8 × sin 80° / sin 35° = 8 × 0.9848 / 0.5736 = 13.736... = 13.7 cm to 3 s.f.', 0.05, '13.7', 'Pair b with B and a with A.'],
        ['In triangle ABC, B = 55°, C = 45° and b = 9 cm. Calculate c in cm to 3 significant figures.', 7.77, 'c = b sin C / sin B = 9 × sin 45° / sin 55° = 9 × 0.7071 / 0.8192 = 7.769... = 7.77 cm to 3 s.f.', 0.005, '7.77', 'Rearrange the sine rule for c.']
      ],
      choice: ['Which information is enough to use the sine rule directly?', ['Two angles and one side', 'Three sides', 'Two sides and the included angle', 'All three angles only'], 0, 'With two angles and one side you have a side opposite an angle and can pair it with the other side and angle. Three sides or two sides with the included angle need the cosine rule.'],
      written: {
        p: 'Explain when and how to use the sine rule to find a missing side of a triangle.',
        kp: [
          ['pair each side with its opposite angle', ['opposite angle', 'opposite', 'pair', 'matching angle']],
          ['write the sine rule', ['a/sin A', 'sin A/a', 'sine rule']],
          ['rearrange and substitute', ['rearrange', 'b = a sin B', 'multiply', 'substitute']]
        ],
        min: 2,
        model: 'Use the sine rule when you know a side and its opposite angle, plus another side or angle. Write a/sin A = b/sin B and pair each side with its opposite angle. Rearrange to b = a sin B / sin A, then substitute the values.',
        w: 'You need a matching side-angle pair; pair sides with opposite angles and rearrange.',
        h: 'Mention opposite angles and the formula a/sin A = b/sin B.'
      }
    },
    {
      id: 'cosine-rule', sec: 'trig', sp: 'PT2', diff: 'foundation',
      title: 'The cosine rule',
      summary: 'Use a^2 = b^2 + c^2 - 2bc cos A to find a side from two sides and the included angle, or find an angle from three sides.',
      teach: 'The cosine rule states that a^2 = b^2 + c^2 - 2bc cos A, where angle A is between sides b and c and side a is opposite A. Rearranged, cos A = (b^2 + c^2 - a^2) / (2bc). Use the first form when you know two sides and the angle between them (SAS) and want the third side. Use the rearranged form when you know all three sides (SSS) and want an angle. If A = 90°, cos A = 0 and the rule becomes Pythagoras: a^2 = b^2 + c^2.',
      examples: [
        'Find side a when b = 7 cm, c = 10 cm and A = 60°. Step 1: a^2 = b^2 + c^2 - 2bc cos A. Step 2: a^2 = 49 + 100 - 2 × 7 × 10 × cos 60° = 149 - 140 × 0.5 = 79. Step 3: a = sqrt(79) = 8.89 cm to 3 s.f.',
        'Find the angle opposite the side of length 7 cm when the other sides are 5 cm and 6 cm. Step 1: cos A = (5^2 + 6^2 - 7^2) / (2 × 5 × 6). Step 2: cos A = (25 + 36 - 49) / 60 = 12/60 = 0.2. Step 3: A = cos^-1(0.2) = 78.5° to 1 d.p.'
      ],
      terms: [
        ['cosine rule', 'The relationship a^2 = b^2 + c^2 - 2bc cos A in any triangle.'],
        ['included angle', 'The angle between two named sides, at the vertex where they meet.'],
        ['SAS', 'Two sides and the included angle of a triangle.'],
        ['SSS', 'All three side lengths of a triangle, which determine its angles.']
      ],
      facts: [
        ['Write the cosine rule for side a.', 'a^2 = b^2 + c^2 - 2bc cos A; a^2=b^2+c^2-2bc cosA; a^2 = b^2 + c^2 - 2bc cosA', 'Square side a equals b squared plus c squared minus 2bc cos A.', 'The minus term uses the angle opposite a.'],
        ['In triangle ABC, which angle is included between sides b and c?', 'A;angle A;A', 'Sides b and c meet at vertex A, so A is the included angle.', 'Look for the vertex shared by b and c.'],
        ['If A = 90°, what does the cosine rule become?', 'a^2 = b^2 + c^2; Pythagoras; Pythagoras theorem; a^2=b^2+c^2', 'cos 90° = 0, so the -2bc cos A term disappears and a^2 = b^2 + c^2.', 'cos 90° = 0.'],
        ['Which rule finds an angle when all three sides are known?', 'cosine rule;cosine;cos rule', 'The cosine rule rearranges to cos A = (b^2 + c^2 - a^2)/(2bc).', 'The sine rule needs an angle to start.']
      ],
      calcs: [
        ['In triangle ABC, b = 8 cm, c = 11 cm and A = 70°. Calculate a in cm to 3 significant figures.', 11.2, 'a^2 = 8^2 + 11^2 - 2 × 8 × 11 × cos 70° = 64 + 121 - 176 × 0.3420 = 124.804... so a = sqrt(124.804...) = 11.172... = 11.2 cm to 3 s.f.', 0.05, '11.2', 'Use a^2 = b^2 + c^2 - 2bc cos A.'],
        ['A triangle has sides 6 cm, 7 cm and 8 cm. Calculate the largest angle in degrees to 1 decimal place.', 75.5, 'The largest angle is opposite the longest side 8: cos C = (6^2 + 7^2 - 8^2)/(2 × 6 × 7) = (36 + 49 - 64)/84 = 21/84 = 0.25. C = cos^-1(0.25) = 75.52...° = 75.5° to 1 d.p.', 0.05, '75.5', 'Use the rearranged cosine rule with a = 8.']
      ],
      choice: ['Which set of data needs the cosine rule to find a missing side?', ['Two sides 8 cm and 9 cm with 40° between them', 'Two angles and one side', 'Two sides and an angle not between them', 'One side and its opposite angle'], 0, 'Two sides with the angle between them (SAS) is the cosine rule case. Two angles and a side, or two sides and a non-included angle, use the sine rule.'],
      written: {
        p: 'Explain how to decide between the sine rule and the cosine rule, and write the cosine rule for finding a side.',
        kp: [
          ['use cosine rule for SAS or SSS', ['SAS', 'SSS', 'included angle', 'three sides', 'two sides and the included angle']],
          ['use sine rule for matching side-angle pair', ['sine rule', 'opposite angle', 'side and its opposite angle']],
          ['write cosine rule correctly', ['a^2 = b^2 + c^2 - 2bc cos A', 'a2 = b2 + c2 - 2bc cos A', '2bc cos A']]
        ],
        min: 2,
        model: 'Use the cosine rule for SAS (two sides and the included angle) or SSS (three sides). Use the sine rule when you have a side paired with its opposite angle. The cosine rule is a^2 = b^2 + c^2 - 2bc cos A.',
        w: 'Cosine handles included angle or three sides; sine handles a matching side-angle pair.',
        h: 'Think: included angle means cosine; opposite pair means sine.'
      }
    },
    {
      id: 'area-triangle', sec: 'trig', sp: 'PT2', diff: 'foundation',
      title: 'Area of a triangle using 1/2 ab sin C',
      summary: 'Find the area of any triangle from two sides and the angle between them using Area = 1/2 ab sin C.',
      teach: 'For any triangle, the area is Area = 1/2 × a × b × sin C, where a and b are two sides and C is the angle between them (the included angle). The formula works for acute and obtuse angles because sin C is positive for all angles between 0° and 180°. Always use the angle sandwiched between the two sides: if the angle is not included, find it first using the sine or cosine rule. The result is in square units, such as cm^2. You can rearrange the formula to find a missing side or angle: sin C = 2 × Area / (ab).',
      examples: [
        'A triangle has sides 9 cm and 12 cm with 35° between them. Step 1: Area = 1/2 × 9 × 12 × sin 35°. Step 2: Area = 54 × 0.5736 = 30.97... = 31.0 cm^2 to 3 s.f.',
        'A triangle has sides 14 cm and 10 cm with 120° between them. Step 1: Area = 1/2 × 14 × 10 × sin 120°. Step 2: Area = 70 × sqrt(3)/2 = 60.62... = 60.6 cm^2 to 3 s.f.'
      ],
      terms: [
        ['included angle', 'The angle between two named sides at the vertex where they meet.'],
        ['sine', 'In a right-angled triangle, opposite divided by hypotenuse; used for sin C in the area formula.'],
        ['area', 'The amount of surface inside a two-dimensional shape, measured in square units.'],
        ['square units', 'The unit of area, such as cm^2 or m^2.']
      ],
      facts: [
        ['Write the area formula for a triangle using sides a and b and included angle C.', '1/2 ab sin C; Area = 1/2 ab sin C; 1/2 x ab x sin C; ab sin C / 2', 'Area = 1/2 × a × b × sin C where C is between sides a and b.', 'Half times two sides times sine of the angle between them.'],
        ['Which angle must be used with sides p and q in the area formula?', 'the angle between them;included angle;the included angle;angle between p and q', 'The angle must be the one included between the two chosen sides.', 'It is the angle at the vertex where the sides meet.'],
        ['What is the area of a triangle with sides 4 cm and 6 cm and an included angle of 90°?', '12', 'Area = 1/2 × 4 × 6 × sin 90° = 12 × 1 = 12 cm^2.', 'sin 90° = 1.'],
        ['What is the exact value of sin 150°?', '1/2;0.5', 'sin 150° = sin 30° = 1/2, so the area stays positive for an obtuse included angle.', 'Reference angle is 30°.']
      ],
      calcs: [
        ['Two sides of a triangle are 8 cm and 13 cm with 55° between them. Calculate the area in cm^2 to 3 significant figures.', 42.6, 'Area = 1/2 × 8 × 13 × sin 55° = 52 × 0.81915... = 42.595... = 42.6 cm^2 to 3 s.f.', 0.05, '42.6', 'Use the included angle 55°.'],
        ['A triangle has area 48 cm^2 and two sides 10 cm and 12 cm with angle theta between them. Calculate sin theta.', 0.8, '48 = 1/2 × 10 × 12 × sin theta = 60 sin theta, so sin theta = 48/60 = 0.8.', 0.001, '0.8', 'Rearrange Area = 1/2 ab sin C.']
      ],
      choice: ['Which arrangement correctly uses the area formula with sides 7 cm, 10 cm and 50°?', ['Use sides 7 and 10 with the 50° angle between them', 'Use sides 7 and 10 with any angle of 50° not between them', 'Use only side 7 and 50°', 'Use sides 7 and 10 and angle 130° instead'], 0, 'The angle must be included between the two sides, so use 1/2 × 7 × 10 × sin 50°.'],
      written: {
        p: 'Explain how to find the area of a triangle using two sides and an angle, and explain why the angle must be the included angle.',
        kp: [
          ['use Area = 1/2 ab sin C', ['1/2 ab sin C', '1/2 x ab x sin C', 'half', 'ab sin C']],
          ['angle C must be between sides a and b', ['included angle', 'between', 'sandwiched', 'angle between']],
          ['substitute and give square units', ['substitute', 'square units', 'cm^2', 'm^2', 'sin']]
        ],
        min: 2,
        model: 'Use Area = 1/2 ab sin C, where C is the angle included between sides a and b. The formula comes from the perpendicular height b sin C, so the angle must be between the two sides used. Substitute the values and give the answer in square units.',
        w: 'Choose two sides and the angle between them; substitute into 1/2 ab sin C; use square units.',
        h: 'The formula needs the angle between the two chosen sides.'
      }
    },
    {
      id: 'ambiguous-case', sec: 'trig', sp: 'PT2', diff: 'stretch',
      title: 'The ambiguous case of the sine rule',
      summary: 'Identify when two sides and a non-included angle can produce zero, one or two triangles.',
      teach: 'The ambiguous case happens when you know two sides and an angle that is not between them (SSA). Suppose angle A is acute, side b is adjacent to A and side a is opposite A. The perpendicular height is h = b sin A. If a < h, no triangle is possible. If a = h, there is exactly one right-angled triangle. If h < a < b, two different triangles are possible. If a >= b, there is only one triangle. When the sine rule gives sin C, both C and 180° - C may be possible; check that all angles add to less than 180° before accepting both. If A is obtuse, there is one triangle when a > b and none when a <= b.',
      examples: [
        'In triangle ABC, AB = 10 cm, AC = 8 cm and angle B = 40°. Step 1: side b = AC = 8 cm is opposite B = 40° and side c = AB = 10 cm is opposite C. Step 2: sin C = c sin B / b = 10 sin 40° / 8 = 0.8035..., so C = 53.46° or C = 180° - 53.46° = 126.54°. Step 3: with B = 40°, both give a third angle above 0°: A = 86.54° or 13.46°. So two triangles are possible.',
        'In triangle ABC, A = 30°, a = 6 cm and b = 10 cm. Step 1: h = b sin A = 10 × 0.5 = 5 cm. Step 2: h < a < b because 5 < 6 < 10, so two triangles exist. Step 3: sin B = b sin A / a = 10 × 0.5 / 6 = 0.8333..., so B = 56.44° or 123.56°. Both are valid because A + B < 180° in each case.'
      ],
      terms: [
        ['ambiguous case', 'The SSA situation where the sine rule can give two possible triangles.'],
        ['included angle', 'The angle between two named sides; the sine rule ambiguous case does not use the included angle.'],
        ['opposite side', 'A side across the triangle from a given angle.'],
        ['valid triangle', 'A triangle whose three angles are all positive and add to 180°.']
      ],
      facts: [
        ['In the SSA ambiguous case, how many triangles are possible when a = b sin A?', 'one;1;one right-angled triangle', 'When a equals the perpendicular height b sin A, there is exactly one right-angled triangle.', 'That is the boundary between zero and two.'],
        ['For A = 30° and b = 10 cm, what is the perpendicular height h = b sin A in cm?', '5', 'h = 10 sin 30° = 10 × 0.5 = 5 cm.', 'sin 30° = 0.5.'],
        ['If sin C = 0.5 for an angle C in a triangle, what are the two possible values of C?', '30 and 150;30, 150;30° and 150°;30;150', 'C can be 30° or 180° - 30° = 150°, provided the rest of the triangle is still valid.', 'Use 180° - principal value.'],
        ['If angle A is obtuse and a > b in the SSA case, how many triangles are possible?', 'one;1', 'For obtuse A, a > b gives exactly one triangle; a <= b gives none.', 'A large a opposite the obtuse angle leaves one triangle.']
      ],
      calcs: [
        ['In triangle ABC, A = 30°, a = 7 cm and b = 10 cm. Calculate the larger possible value of angle B in degrees to 1 decimal place.', 134.4, 'sin B = b sin A / a = 10 × sin 30° / 7 = 5/7 = 0.714285..., so B = 45.584...° or B = 180° - 45.584...° = 134.416...° = 134.4° to 1 d.p. Both are valid because 30° + 134.4° < 180°.', 0.05, '134.4', 'Find the principal value, then subtract from 180°.'],
        ['In triangle ABC, A = 25°, a = 4 cm and b = 9 cm. How many different triangles can be formed?', 2, 'h = b sin A = 9 sin 25° = 3.803... cm. Since h < a < b (3.803 < 4 < 9), there are two triangles.', 0.001, '2', 'Compare a with h = b sin A and with b.']
      ],
      choice: ['In triangle ABC, angle A = 40°, side a = 5 cm and side b = 4 cm. How many triangles are possible?', ['0', '1', '2', 'Infinitely many'], 1, 'Here a > b (5 > 4), so the side opposite angle A is longer than the side adjacent to it. There is exactly one triangle.'],
      written: {
        p: 'Explain the ambiguous case of the sine rule and how to decide whether two triangles are possible.',
        kp: [
          ['occurs for two sides and a non-included angle (SSA)', ['SSA', 'two sides', 'non-included', 'not between']],
          ['compare a with h = b sin A and with b', ['b sin A', 'height', 'h < a < b', 'compare']],
          ['two triangles when h < a < b; check both angles', ['two triangles', 'two', '180 - C', 'both valid', 'check']]
        ],
        min: 2,
        model: 'The ambiguous case arises with two sides and a non-included angle (SSA). For acute A, find h = b sin A. If h < a < b there are two triangles; if a = h there is one; if a < h there are none. Check both C and 180° - C, accepting only angles that leave a valid triangle.',
        w: 'Mention SSA, the height b sin A, and h < a < b for two triangles.',
        h: 'Draw the side b, mark angle A, then see where side a can meet the base.'
      }
    },
    {
      id: 'tan-identity', sec: 'trig', sp: 'PT3', diff: 'core',
      title: 'The identity tan theta = sin theta / cos theta',
      summary: 'Use tan theta = sin theta / cos theta to simplify expressions and solve equations, and know where tan is undefined.',
      teach: 'For any angle theta where cos theta is not zero, tan theta = sin theta / cos theta. This follows from the coordinate definitions: sin theta = y/r and cos theta = x/r, so sin theta / cos theta = (y/r)/(x/r) = y/x = tan theta. The identity is undefined when cos theta = 0, at 90°, 270° and every 180° after these. It is useful for simplifying expressions and for turning an equation such as 3 sin theta = 2 cos theta into 3 tan theta = 2 by dividing both sides by cos theta.',
      examples: [
        'Simplify sin theta / cos theta + 1. Step 1: replace sin theta / cos theta by tan theta. Step 2: the expression becomes tan theta + 1, defined where cos theta is not zero.',
        'Solve 3 sin theta = 2 cos theta for 0° ≤ theta ≤ 360°. Step 1: divide by cos theta to get 3 tan theta = 2. Step 2: tan theta = 2/3, so the acute solution is theta = 33.69° to 2 d.p. Step 3: tan has period 180°, so the other solution is 33.69° + 180° = 213.69°. Solutions: 33.7° and 213.7° to 1 d.p.'
      ],
      terms: [
        ['tangent', 'The ratio tan theta = sin theta / cos theta, also equal to opposite/adjacent in a right-angled triangle.'],
        ['quotient identity', 'The identity tan theta = sin theta / cos theta, valid when cos theta is not zero.'],
        ['undefined', 'A value that cannot be calculated because a denominator is zero, as tan theta when cos theta = 0.'],
        ['cosine', 'The ratio cos theta = x/r for a point (x, y) with distance r from the origin.']
      ],
      facts: [
        ['Write tan theta in terms of sin theta and cos theta.', 'sin theta / cos theta; sin/cos; tan theta = sin theta / cos theta; sinθ/cosθ', 'tan theta = sin theta / cos theta.', 'Think of the quotient identity.'],
        ['At which angles between 0° and 360° is tan theta undefined?', '90 and 270;90, 270;90;270', 'tan theta = sin theta / cos theta is undefined where cos theta = 0, at 90° and 270°.', 'Find where cos theta = 0.'],
        ['If sin theta = 5/13 and cos theta = 12/13, what is tan theta?', '5/12', 'tan theta = sin theta / cos theta = (5/13)/(12/13) = 5/12.', 'Divide the two fractions.'],
        ['Simplify (sin theta / cos theta) × cos theta, where cos theta is not zero.', 'sin theta;sin;sinθ', 'The cos theta factors cancel, leaving sin theta.', 'Cancel cos theta.']
      ],
      calcs: [
        ['Given tan theta = 4/3 and theta in quadrant 3, calculate sin theta.', -0.8, 'A 3-4-5 triangle gives sin and cos with magnitude 4/5 and 3/5. In quadrant 3 sine is negative, so sin theta = -4/5 = -0.8.', 0.001, '-0.8', 'Use tan = opposite/adjacent and the quadrant sign.'],
        ['Solve tan theta = 1 for 0° ≤ theta ≤ 360°. Calculate the larger solution in degrees.', 225, 'tan theta = 1 has acute solution 45°. Tan repeats every 180°, so the solutions are 45° and 225°; the larger is 225°.', 0.001, '225', 'Add 180° to the acute solution.']
      ],
      choice: ['Which expression is always equal to tan theta where it is defined?', ['sin theta / cos theta', 'cos theta / sin theta', '1 / sin theta', 'sin theta cos theta'], 0, 'By definition tan theta = sin theta / cos theta. The reciprocal cos theta / sin theta is 1/tan theta.'],
      written: {
        p: 'Explain why tan theta = sin theta / cos theta and when this identity is undefined.',
        kp: [
          ['use sin = y/r and cos = x/r', ['y/r', 'x/r', 'opposite', 'adjacent', 'hypotenuse']],
          ['divide to get y/x = tan theta', ['y/x', 'opposite/adjacent', 'divide', 'cancel r']],
          ['undefined when cos theta = 0', ['cos theta = 0', '90', '270', 'denominator zero', 'undefined']]
        ],
        min: 2,
        model: 'For a point on the terminal side, sin theta = y/r and cos theta = x/r, so sin theta / cos theta = (y/r)/(x/r) = y/x = tan theta. The identity is undefined when cos theta = 0, at 90°, 270° and every 180° after these.',
        w: 'Use sin = y/r, cos = x/r, then divide; undefined where cos = 0.',
        h: 'Write both ratios with the same r and divide.'
      }
    },
    {
      id: 'pythagorean-identity', sec: 'trig', sp: 'PT4', diff: 'core',
      title: 'The identity sin^2 theta + cos^2 theta = 1',
      summary: 'Use sin^2 theta + cos^2 theta = 1 to find missing ratios, simplify expressions and prove trigonometric identities.',
      teach: 'On the unit circle, a point at angle theta has coordinates (cos theta, sin theta) and distance 1 from the origin. Pythagoras gives cos^2 theta + sin^2 theta = 1. By convention sin^2 theta means (sin theta)^2. Rearranging gives sin^2 theta = 1 - cos^2 theta and cos^2 theta = 1 - sin^2 theta. Use the identity to find sin theta or cos theta from the other ratio, taking the sign from the quadrant, and to simplify expressions such as 1 - cos^2 theta = sin^2 theta.',
      examples: [
        'Given cos theta = 5/13 and theta in quadrant 4, find sin theta. Step 1: sin^2 theta = 1 - cos^2 theta = 1 - 25/169 = 144/169. Step 2: sin theta = ±12/13. Step 3: sine is negative in quadrant 4, so sin theta = -12/13.',
        'Simplify (1 - cos^2 theta) / sin theta for sin theta not zero. Step 1: replace 1 - cos^2 theta by sin^2 theta. Step 2: sin^2 theta / sin theta = sin theta. The result is sin theta.'
      ],
      terms: [
        ['Pythagorean identity', 'The identity sin^2 theta + cos^2 theta = 1, true for every angle theta.'],
        ['unit circle', 'A circle of radius 1 centred at the origin; a point on it at angle theta is (cos theta, sin theta).'],
        ['sin^2 theta', 'A short way to write (sin theta)^2.'],
        ['cos^2 theta', 'A short way to write (cos theta)^2.']
      ],
      facts: [
        ['Write the Pythagorean identity linking sin theta and cos theta.', 'sin^2 theta + cos^2 theta = 1; sin^2 + cos^2 = 1; cos^2 theta + sin^2 theta = 1; sin2 theta + cos2 theta = 1', 'The identity is sin^2 theta + cos^2 theta = 1.', 'It comes from x^2 + y^2 = 1 on the unit circle.'],
        ['If sin theta = 3/5, what is sin^2 theta?', '9/25', 'sin^2 theta = (3/5)^2 = 9/25.', 'Square the numerator and denominator.'],
        ['If cos theta = 0.6, what is sin^2 theta?', '0.64;16/25', 'sin^2 theta = 1 - 0.6^2 = 1 - 0.36 = 0.64.', 'Use 1 - cos^2 theta.'],
        ['In which quadrants is sin theta positive?', 'first and second;1 and 2;Q1 and Q2;first, second', 'Sine is positive in quadrants 1 and 2, where y is positive.', 'Use the CAST diagram.']
      ],
      calcs: [
        ['Given sin theta = 7/25 and theta is acute, calculate cos theta.', 0.96, 'cos^2 theta = 1 - (7/25)^2 = 1 - 49/625 = 576/625, so cos theta = 24/25 = 0.96 because theta is acute.', 0.001, '0.96', 'Use cos^2 = 1 - sin^2 and take the positive root.'],
        ['Given cos theta = -0.8 and theta in quadrant 2, calculate sin theta.', 0.6, 'sin^2 theta = 1 - (-0.8)^2 = 1 - 0.64 = 0.36, so sin theta = 0.6 in quadrant 2 where sine is positive.', 0.001, '0.6', 'Use the identity, then choose the quadrant sign.']
      ],
      choice: ['Which expression is always equal to 1?', ['sin^2 theta + cos^2 theta', 'sin theta + cos theta', '1 - sin^2 theta', 'tan theta cos theta'], 0, 'sin^2 theta + cos^2 theta = 1 for every theta. 1 - sin^2 theta = cos^2 theta and tan theta cos theta = sin theta.'],
      written: {
        p: 'Explain how to find sin theta when cos theta = -3/5 and theta is in quadrant 3, using sin^2 theta + cos^2 theta = 1.',
        kp: [
          ['substitute cos^2 = 9/25', ['9/25', '(-3/5)^2', '0.36']],
          ['find sin^2 = 16/25', ['16/25', '1 - 9/25', '0.64']],
          ['choose negative sign in quadrant 3', ['quadrant 3', 'third quadrant', 'negative', '-4/5', '-0.8']]
        ],
        min: 2,
        model: 'sin^2 theta = 1 - cos^2 theta = 1 - 9/25 = 16/25, so sin theta = ±4/5. In quadrant 3 sine is negative, so sin theta = -4/5.',
        w: 'Use the identity to get sin^2 theta = 16/25, then choose the negative sign in quadrant 3.',
        h: 'Square -3/5, subtract from 1, then choose the sign from quadrant 3.'
      }
    },
    {
      id: 'trig-equations-sin-cos', sec: 'trig', sp: 'PT5', diff: 'core',
      title: 'Solving trigonometric equations with sin and cos',
      summary: 'Solve equations of the form sin theta = k or cos theta = k in a given degree interval using symmetry and the CAST diagram.',
      teach: 'To solve sin theta = k or cos theta = k in a given interval, first find the principal acute angle alpha using the inverse trig function on the positive value of k. Then use the quadrant and symmetry of the graph to find every solution in the interval. For sin theta = sin alpha, the solutions in one full turn are theta = alpha and theta = 180° - alpha. For cos theta = cos alpha, they are theta = alpha and theta = 360° - alpha. Remember the signs in each quadrant, and add or subtract 360° to reach solutions in intervals beyond 0° to 360°. Always check each solution lies in the stated interval.',
      examples: [
        'Solve sin theta = 0.6 for 0° ≤ theta ≤ 360°. Step 1: principal value alpha = sin^-1(0.6) = 36.87°. Step 2: sine is positive in quadrants 1 and 2, so the second solution is 180° - 36.87° = 143.13°. Step 3: the solutions are 36.9° and 143.1° to 1 d.p.',
        'Solve cos theta = -0.5 for 0° ≤ theta ≤ 720°. Step 1: the reference angle is cos^-1(0.5) = 60°. Step 2: cosine is negative in quadrants 2 and 3, so theta = 120° and theta = 240°. Step 3: add 360° for the second turn: 480° and 600°. All four are in the interval, so the solutions are 120°, 240°, 480° and 600°.'
      ],
      terms: [
        ['principal value', 'The acute or first solution returned by an inverse trigonometric function, used as the starting angle.'],
        ['interval', 'The range of values for which a solution is required, such as 0° ≤ theta ≤ 360°.'],
        ['symmetry', 'The matching of values on a trigonometric graph, such as sin(180° - theta) = sin theta.'],
        ['solution', 'A value of the variable that makes the equation true.']
      ],
      facts: [
        ['If sin theta = 0.5 and theta is acute, what is theta in degrees?', '30;30°', 'sin 30° = 0.5, so the acute solution is 30°.', 'Use the exact value for 30°.'],
        ['If cos theta = 0.5, what is the other solution between 0° and 360° besides 60°?', '300;300°', 'Cos is also positive in quadrant 4, and 360° - 60° = 300°.', 'Use 360° - alpha.'],
        ['If sin theta = 0.5, what is the other solution between 0° and 360° besides 30°?', '150;150°', 'Sin is also positive in quadrant 2, and 180° - 30° = 150°.', 'Use 180° - alpha.'],
        ['How many solutions does sin theta = 0.5 have between 0° and 360°?', '2;two', 'One in quadrant 1 and one in quadrant 2: 30° and 150°.', 'Look at one full wave.']
      ],
      calcs: [
        ['Solve sin theta = 0.8 for 0° ≤ theta ≤ 360°. Calculate the larger solution in degrees to 1 decimal place.', 126.9, 'Principal angle alpha = sin^-1(0.8) = 53.130...°. The second solution is 180° - 53.130...° = 126.870...° = 126.9° to 1 d.p. The larger solution is 126.9°.', 0.05, '126.9', 'Use 180° - alpha.'],
        ['Solve cos theta = -0.25 for 0° ≤ theta ≤ 360°. Calculate the smaller solution in degrees to 1 decimal place.', 104.5, 'Reference angle alpha = cos^-1(0.25) = 75.522...°. Cos is negative in quadrants 2 and 3, so theta = 180° - 75.522...° = 104.478...° or 180° + 75.522...° = 255.522...°. The smaller is 104.5° to 1 d.p.', 0.05, '104.5', 'Cos is negative in quadrants 2 and 3.']
      ],
      choice: ['Which angle is a solution of cos theta = -1/2 for 0° ≤ theta ≤ 360°?', ['120°', '60°', '30°', '45°'], 0, 'cos 120° = -cos 60° = -1/2. 60° gives +1/2, and 30° and 45° are not solutions.'],
      written: {
        p: 'Explain how to solve sin theta = 0.7 for 0° ≤ theta ≤ 360°, including how many solutions there are.',
        kp: [
          ['find principal value with inverse sine', ['sin^-1', 'inverse', 'principal', 'alpha', '44.4']],
          ['use second solution 180° - alpha', ['180 -', '180° -', 'second solution', 'quadrant 2']],
          ['check both are in the interval and give two solutions', ['two solutions', 'two', 'both', '44.4', '135.6', '44', '136']]
        ],
        min: 2,
        model: 'Find the principal value alpha = sin^-1(0.7) = 44.4° to 1 d.p. Sine is positive in quadrants 1 and 2, so the second solution is 180° - 44.4° = 135.6°. Both 44.4° and 135.6° lie in 0° ≤ theta ≤ 360°, so there are two solutions.',
        w: 'Use sin^-1(0.7) for the acute angle, then 180° - alpha for the second solution; check the interval.',
        h: 'Sine is positive in two quadrants, so expect two solutions.'
      }
    },
    {
      id: 'trig-equations-tan-quadratic', sec: 'trig', sp: 'PT5', diff: 'stretch',
      title: 'Trigonometric equations with tan and quadratics',
      summary: 'Solve tan equations using the 180° period and quadratic trigonometric equations by factorising and rejecting impossible roots.',
      teach: 'The tan graph repeats every 180°, so if tan theta = k has acute solution alpha, all solutions are theta = alpha + 180°n. To solve a quadratic trigonometric equation, substitute u = sin theta, cos theta or tan theta, factorise or use the quadratic formula, then solve each linear trigonometric equation. Reject any value of sin theta or cos theta outside -1 to 1 because those ratios cannot take those values. For tan, check cos theta is not zero. Collect only solutions inside the given interval and sort them.',
      examples: [
        'Solve 2 sin^2 theta - sin theta - 1 = 0 for 0° ≤ theta ≤ 360°. Step 1: let u = sin theta, so 2u^2 - u - 1 = 0 = (2u + 1)(u - 1). Step 2: u = -1/2 or u = 1. Step 3: sin theta = 1 gives theta = 90°. sin theta = -1/2 has reference angle 30° and is negative in quadrants 3 and 4, giving 210° and 330°. Solutions: 90°, 210°, 330°.',
        'Solve tan theta = 2 for 0° ≤ theta ≤ 360°. Step 1: alpha = tan^-1(2) = 63.435°. Step 2: tan repeats every 180°, so the second solution is 63.435° + 180° = 243.435°. Step 3: solutions are 63.4° and 243.4° to 1 d.p.'
      ],
      terms: [
        ['quadratic in trig', 'An equation involving sin^2 theta, cos^2 theta or tan^2 theta that can be solved by factorising or the quadratic formula.'],
        ['periodic', 'Repeating at regular intervals; tan repeats every 180°.'],
        ['reject a root', 'Discard a solution of the algebra that cannot be a value of sin theta or cos theta, such as 2.'],
        ['substitution', 'Replacing sin theta, cos theta or tan theta by a letter such as u to solve the equation more easily.']
      ],
      facts: [
        ['If one solution of tan theta = 3 is 71.6°, what is the next solution in 0° to 360°?', '251.6;251.6°', 'Tan repeats every 180°, so add 180°: 71.6° + 180° = 251.6°.', 'Add the period of tan.'],
        ['If sin theta = 2, why is there no solution?', 'sin cannot be greater than 1;sin is between -1 and 1;out of range;outside -1 to 1', 'The sine of an angle is always between -1 and 1, so sin theta = 2 is impossible.', 'Sine values lie in a restricted range.'],
        ['Solve (sin theta - 1)(sin theta + 2) = 0 for sin theta, giving only valid values.', '1;sin theta = 1', 'sin theta = 1 or sin theta = -2. Reject -2 because sine cannot be less than -1, leaving sin theta = 1.', 'Reject the root outside -1 to 1.'],
        ['How many solutions does tan theta = 3 have in 0° ≤ theta ≤ 360°?', '2;two', 'Tan has period 180°, so there are two solutions in a 360° interval.', 'Two periods fit in 360°.']
      ],
      calcs: [
        ['How many solutions does sin^2 theta = 1/4 have for 0° ≤ theta ≤ 360°?', 4, 'sin theta = 1/2 gives 30° and 150°; sin theta = -1/2 gives 210° and 330°. That is 4 solutions in total.', 0.001, '4', 'Take both positive and negative square roots, then find all four angles.'],
        ['Solve 2 cos^2 theta + cos theta - 1 = 0 for 0° ≤ theta ≤ 360°. Calculate the largest solution in degrees.', 300, 'Let u = cos theta: 2u^2 + u - 1 = (2u - 1)(u + 1) = 0, so cos theta = 1/2 or cos theta = -1. cos theta = 1/2 gives 60° and 300°; cos theta = -1 gives 180°. The largest solution is 300°.', 0.001, '300', 'Factorise with u = cos theta, then list all solutions.']
      ],
      choice: ['Which angle is a solution of 2 sin^2 theta - sin theta - 1 = 0 for 0° ≤ theta ≤ 360°?', ['90°', '60°', '120°', '180°'], 0, 'The equation factorises to (2 sin theta + 1)(sin theta - 1) = 0. sin theta = 1 gives 90°; sin theta = -1/2 gives 210° and 330°. Only 90° is in the options.'],
      written: {
        p: 'Explain how to solve 2 cos^2 theta + cos theta - 1 = 0 for 0° ≤ theta ≤ 360°.',
        kp: [
          ['substitute u = cos theta and factorise', ['u = cos', 'factorise', '(2u - 1)(u + 1)', '2u^2 + u - 1']],
          ['solve for cos theta and reject invalid roots', ['cos theta = 1/2', 'cos theta = -1', 'reject', 'valid', 'range']],
          ['find all solutions in the interval', ['60', '180', '300', 'quadrant']]
        ],
        min: 2,
        model: 'Let u = cos theta. Then 2u^2 + u - 1 = (2u - 1)(u + 1) = 0, so cos theta = 1/2 or cos theta = -1. Both are valid. cos theta = 1/2 gives 60° and 300°; cos theta = -1 gives 180°. The solutions are 60°, 180° and 300°.',
        w: 'Substitute, factorise, solve each cos equation and collect all valid angles in the interval.',
        h: 'Treat it like a quadratic in cos theta, then use the cosine graph for each value.'
      }
    },
    {
      id: 'trig-2d-problems', sec: 'trig', sp: 'PT6', diff: 'core',
      title: 'Trigonometry in 2D problems',
      summary: 'Apply right-angled trigonometry, the sine rule and the cosine rule to bearings, elevations and distances in two dimensions.',
      teach: 'For 2D problems, draw a clear diagram and mark all known lengths, angles and compass directions. For right-angled triangles use sin, cos and tan; for other triangles use the sine rule, cosine rule or area formula. A bearing is measured clockwise from north and written with three digits, such as 060°. The angle of elevation is measured upwards from the horizontal to an object; the angle of depression is measured downwards from the horizontal. To find an angle from two sides in a right-angled triangle, use the inverse trigonometric function. Always give the answer in the units asked for and check it is sensible.',
      examples: [
        'A flagpole is 8 m tall. A point on the ground is 15 m from its base. Step 1: the pole, ground and line of sight form a right-angled triangle. Step 2: tan theta = opposite/adjacent = 8/15. Step 3: theta = tan^-1(8/15) = 28.07...° = 28.1° to 1 d.p., the angle of elevation.',
        'A ship sails 12 km on a bearing of 060° and then 9 km on a bearing of 150°. Step 1: the angle between the two legs is 150° - 60° = 90°. Step 2: by Pythagoras the distance from the start is sqrt(12^2 + 9^2) = sqrt(225) = 15 km.'
      ],
      terms: [
        ['bearing', 'A direction measured clockwise from north, written with three digits such as 045°.'],
        ['angle of elevation', 'The angle measured upwards from the horizontal to a line of sight.'],
        ['angle of depression', 'The angle measured downwards from the horizontal to a line of sight.'],
        ['line of sight', 'The straight line from an observer to the object being viewed.']
      ],
      facts: [
        ['How is a bearing measured?', 'clockwise from north;from north clockwise;clockwise from north', 'A bearing is measured clockwise from north and written with three digits.', 'Start at north and turn clockwise.'],
        ['What is the angle between bearings 050° and 140°?', '90;90°', '140° - 50° = 90°.', 'Subtract the smaller bearing from the larger.'],
        ['A tower is 12 m tall and a point is 16 m from its base. What is tan of the angle of elevation?', '3/4;0.75', 'tan theta = opposite/adjacent = 12/16 = 3/4.', 'Use height over horizontal distance.'],
        ['An angle of depression is measured in which direction from the horizontal?', 'downwards;down;below the horizontal;below', 'The angle of depression is measured downwards from the horizontal.', 'Depression means looking down.']
      ],
      calcs: [
        ['A ladder 6 m long leans against a wall with its base 2.5 m from the wall. Calculate the angle the ladder makes with the ground in degrees to 1 decimal place.', 65.4, 'cos theta = adjacent/hypotenuse = 2.5/6 = 0.416667, so theta = cos^-1(0.416667) = 65.375...° = 65.4° to 1 d.p.', 0.05, '65.4', 'The ground distance is adjacent to the angle at the ground.'],
        ['Two sides of a triangle are 7 m and 9 m with 120° between them. Calculate the third side in metres to 3 significant figures.', 13.9, 'c^2 = 7^2 + 9^2 - 2 × 7 × 9 × cos 120° = 49 + 81 - 126 × (-0.5) = 193, so c = sqrt(193) = 13.892... = 13.9 m to 3 s.f.', 0.05, '13.9', 'Use the cosine rule with the included angle 120°.']
      ],
      choice: ['A bearing of 225° points in which direction?', ['South-west', 'South-east', 'North-west', 'North-east'], 0, 'Starting at north and turning clockwise: 90° is east, 180° is south and 270° is west. 225° is halfway between south and west, so it is south-west.'],
      written: {
        p: 'Describe a method for solving a 2D problem involving a bearing and a distance between two points.',
        kp: [
          ['draw a diagram and mark north lines', ['diagram', 'sketch', 'north', 'bearing']],
          ['find the angle between the lines', ['angle between', 'difference', 'subtract', 'interior angle']],
          ['choose sine, cosine or right-angled rule and solve', ['sine rule', 'cosine rule', 'Pythagoras', 'trigonometry', 'solve']]
        ],
        min: 2,
        model: 'Draw a clear diagram with north lines at each point. Use the bearings to find the angle between the two lines, for example by subtracting the bearings. Then choose the sine rule, cosine rule or right-angled trigonometry for the triangle and solve for the required distance or angle.',
        w: 'Draw a diagram, use bearings to get the angle between the lines, then apply the appropriate trig rule.',
        h: 'North lines are parallel, so bearings help you find the angles inside the triangle.'
      }
    },
    {
      id: 'trig-3d-problems', sec: 'trig', sp: 'PT6', diff: 'stretch',
      title: 'Trigonometry and Pythagoras in 3D',
      summary: 'Find lengths and angles in cuboids, pyramids and other 3D shapes by identifying right-angled triangles in different planes.',
      teach: 'There are no new trigonometric formulas for 3D problems. Instead, find right-angled triangles in the solid and use Pythagoras or sin, cos and tan on them. A cuboid with dimensions a, b and c has base diagonal sqrt(a^2 + b^2) and space diagonal sqrt(a^2 + b^2 + c^2). To find the angle between a sloping line and a horizontal base, drop a perpendicular to the base: the angle is between the sloping line and its projection on the base. Draw each triangle separately, showing the vertical height, the horizontal distance and the line whose length or angle you need.',
      examples: [
        'A cuboid is 3 cm by 4 cm by 12 cm. Step 1: the base diagonal is sqrt(3^2 + 4^2) = 5 cm. Step 2: the space diagonal is sqrt(5^2 + 12^2) = 13 cm. Step 3: the angle between the space diagonal and the base has tan theta = 12/5, so theta = tan^-1(2.4) = 67.38...° = 67.4° to 1 d.p.',
        'A square-based pyramid has base side 8 cm and vertical height 6 cm. Step 1: the centre of the base to a corner is half the base diagonal: 1/2 × 8sqrt(2) = 4sqrt(2) cm. Step 2: a slant edge has length sqrt(6^2 + (4sqrt(2))^2) = sqrt(36 + 32) = sqrt(68) = 8.25 cm to 3 s.f. Step 3: the angle the edge makes with the base has tan theta = 6/(4sqrt(2)) = 1.0607, so theta = 46.7° to 1 d.p.'
      ],
      terms: [
        ['space diagonal', 'A line joining two opposite vertices of a 3D solid, passing through its interior.'],
        ['projection', 'The shadow of a line or point on a plane, such as the base diagonal under a space diagonal.'],
        ['cross-section', 'A 2D slice through a 3D solid, used to expose a right-angled triangle.'],
        ['plane', 'A flat two-dimensional surface, such as the base of a cuboid.']
      ],
      facts: [
        ['In a cuboid with dimensions a, b and c, what is the length of the space diagonal?', 'sqrt(a^2 + b^2 + c^2);sqrt(a^2+b^2+c^2);square root of a squared plus b squared plus c squared', 'Apply Pythagoras twice: base diagonal sqrt(a^2 + b^2), then space diagonal sqrt(a^2 + b^2 + c^2).', 'Use the base diagonal and the height.'],
        ['A cuboid is 2 cm by 3 cm by 6 cm. What is the length of its space diagonal in cm?', '7', 'The space diagonal is sqrt(2^2 + 3^2 + 6^2) = sqrt(4 + 9 + 36) = sqrt(49) = 7 cm.', 'Square each dimension, add, then square root.'],
        ['Which triangle is used to find the angle between a sloping edge and the base?', 'right-angled triangle;right triangle;vertical height, projection and sloping edge', 'Use the right-angled triangle formed by the vertical height, the projection on the base and the sloping edge.', 'Look for the perpendicular height.'],
        ['A vertical height is 5 m and the horizontal distance from the foot is 5 m. What is the angle of elevation in degrees?', '45;45°', 'tan theta = 5/5 = 1, so theta = 45°.', 'tan theta = opposite/adjacent.']
      ],
      calcs: [
        ['A cuboid has base 3 cm by 4 cm and height 8 cm. Calculate the angle between the space diagonal and the base in degrees to 1 decimal place.', 58.0, 'Base diagonal = sqrt(3^2 + 4^2) = 5 cm. tan theta = height/base diagonal = 8/5 = 1.6, so theta = tan^-1(1.6) = 57.994...° = 58.0° to 1 d.p.', 0.05, '58.0', 'First find the base diagonal, then use tan theta = height / base diagonal.'],
        ['A cuboid measures 5 cm by 6 cm by 8 cm. Calculate the length of its space diagonal in cm to 3 significant figures.', 11.2, 'Space diagonal = sqrt(5^2 + 6^2 + 8^2) = sqrt(25 + 36 + 64) = sqrt(125) = 11.180... = 11.2 cm to 3 s.f.', 0.05, '11.2', 'Square all three dimensions, add, then square root.']
      ],
      choice: ['A cuboid has a base 6 cm by 8 cm and height 24 cm. What is the length of its space diagonal?', ['26 cm', '25 cm', '38 cm', '24 cm'], 0, 'Base diagonal = sqrt(6^2 + 8^2) = 10 cm. Space diagonal = sqrt(10^2 + 24^2) = sqrt(100 + 576) = sqrt(676) = 26 cm.'],
      written: {
        p: 'Explain how to find the length of the space diagonal of a cuboid and the angle it makes with the base.',
        kp: [
          ['find the base diagonal with Pythagoras', ['base diagonal', 'sqrt(a^2 + b^2)', 'a^2 + b^2', 'Pythagoras']],
          ['find space diagonal using base diagonal and height', ['sqrt(a^2 + b^2 + c^2)', 'space diagonal', 'sqrt', 'height']],
          ['use tan theta = height / base diagonal for the angle', ['tan', 'height', 'base diagonal', 'opposite/adjacent', 'inverse']]
        ],
        min: 2,
        model: 'First find the base diagonal using Pythagoras: sqrt(a^2 + b^2). Then the space diagonal is sqrt((base diagonal)^2 + c^2) = sqrt(a^2 + b^2 + c^2). For the angle with the base, use tan theta = height / base diagonal and take tan^-1.',
        w: 'Two right-angled triangles: base diagonal first, then space diagonal; use tan for the angle.',
        h: 'Draw the base diagonal, then a vertical triangle above it.'
      }
    },
    {
      id: 'radians-enrichment', sec: 'trig', sp: 'PT1', diff: 'core', beyond: true,
      beyondNote: 'Beyond 6993 · optional enrichment',
      title: 'Radians and arc length (optional enrichment)',
      summary: 'Convert between degrees and radians and use arc length with radians; OCR 6993 exams use degrees only.',
      teach: 'A radian is the angle at the centre of a circle that cuts off an arc equal in length to the radius. One full turn is 2pi radians, so pi radians = 180°, 1 radian = 180/pi = 57.2958° to 4 d.p., and 1° = pi/180 radians. To convert degrees to radians multiply by pi/180; to convert radians to degrees multiply by 180/pi. With theta in radians, arc length s = r theta and sector area = 1/2 r^2 theta. The OCR FSMQ 6993 specification says trigonometry is measured in degrees only, and its formulae use degrees, so radians are optional enrichment for later A-level study.',
      examples: [
        'Convert 150° to radians. Step 1: multiply by pi/180. Step 2: 150 × pi/180 = 5pi/6 radians = 2.618... radians to 3 d.p.',
        'Convert 2 radians to degrees. Step 1: multiply by 180/pi. Step 2: 2 × 180/pi = 360/pi = 114.591...° = 114.6° to 1 d.p.'
      ],
      terms: [
        ['radian', 'The angle at the centre of a circle subtended by an arc equal in length to the radius.'],
        ['arc length', 'The distance along a circle between two points; in radians s = r theta.'],
        ['sector area', 'The area enclosed by two radii and an arc; in radians Area = 1/2 r^2 theta.'],
        ['degree', 'A unit of angle where one full turn is 360°; OCR 6993 trigonometry uses degrees only.']
      ],
      facts: [
        ['How many degrees are equal to pi radians?', '180;180°', 'A half turn is pi radians, which equals 180°.', 'Think of half a circle.'],
        ['Convert 90° to radians in terms of pi.', 'pi/2;0.5pi;pi / 2', '90° × pi/180 = pi/2 radians.', '90 is one quarter of 360.'],
        ['What is 1 radian in degrees to 1 decimal place?', '57.3;57.3°', '1 radian = 180/pi = 57.2958...° = 57.3° to 1 d.p.', 'Divide 180 by pi.'],
        ['Which angle unit does the OCR 6993 specification use for trigonometry?', 'degrees;degree;degrees only', 'The 6993 specification says trigonometry is measured in degrees only.', 'It is not radians in the exam.']
      ],
      calcs: [
        ['Convert 210° to radians. Give your answer as a decimal to 3 significant figures.', 3.67, '210 × pi/180 = 7pi/6 = 3.66519... = 3.67 radians to 3 s.f.', 0.005, '3.67', 'Multiply degrees by pi/180.'],
        ['A sector has radius 6 cm and angle 1.2 radians. Calculate its arc length in cm.', 7.2, 'Arc length s = r theta = 6 × 1.2 = 7.2 cm.', 0.001, '7.2', 'Use s = r theta with theta in radians.']
      ],
      choice: ['Which angle is equal to 60° in radians?', ['pi/3', 'pi/6', 'pi/4', 'pi/2'], 0, '60 × pi/180 = pi/3 radians. pi/6 is 30°, pi/4 is 45° and pi/2 is 90°.'],
      written: {
        p: 'Explain what a radian is, how to convert degrees to radians, and why radians are optional for OCR 6993.',
        kp: [
          ['radian: arc length equals radius', ['arc length', 'radius', 'arc equal', 'at the centre']],
          ['convert degrees to radians by multiplying by pi/180', ['pi/180', '180/pi', 'multiply', 'convert']],
          ['6993 uses degrees only; radians are enrichment', ['degrees only', 'degrees', '6993', 'enrichment', 'optional']]
        ],
        min: 2,
        model: 'A radian is the angle at the centre of a circle that cuts off an arc equal in length to the radius. To convert degrees to radians, multiply by pi/180. OCR 6993 uses degrees only, so radians are optional enrichment for A-level study.',
        w: 'Define the radian, give the conversion factor pi/180, and state that 6993 uses degrees only.',
        h: 'Think of the arc length equal to the radius, then the conversion factor.'
      }
    }
  ];
});
