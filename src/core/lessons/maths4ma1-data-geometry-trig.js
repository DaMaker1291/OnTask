/* Edexcel IGCSE Mathematics A (4MA1) Higher course data: Geometry and trigonometry (4.8-4.11). */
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
      id: 'pythagoras-theorem', sec: 'geometry', sp: '4.8', diff: 'foundation', higherOnly: false, rich: false,
      title: 'Pythagoras: hypotenuse, legs and right-angled triangles',
      summary: 'Use a² + b² = c² to find the hypotenuse or a shorter side, and check whether a triangle is right-angled.',
      teach: 'In a right-angled triangle, the side opposite the right angle is the hypotenuse. It is always the longest side. Pythagoras theorem states that a² + b² = c², where c is the hypotenuse and a and b are the two legs. To find the hypotenuse, square the legs, add and take the positive square root. To find a leg, square the hypotenuse and the known leg, subtract and take the square root. The converse also works: if the two shorter squares add to the longest square, the triangle has a right angle. Always check which side you are finding before you add or subtract.',
      examples: [
        'A right-angled triangle has legs 9 cm and 12 cm. Find the hypotenuse. 9² + 12² = 81 + 144 = 225, so c = √225 = 15 cm.',
        'A right-angled triangle has hypotenuse 25 cm and one leg 24 cm. Find the other leg. a² = 25² − 24² = 625 − 576 = 49, so a = √49 = 7 cm.',
        'A triangle has sides 8 cm, 15 cm and 17 cm. Check for a right angle: 8² + 15² = 64 + 225 = 289 and 17² = 289, so the triangle is right-angled.',
        'A rectangle is 6 cm by 9 cm. Its diagonal splits it into two right-angled triangles. Diagonal² = 6² + 9² = 36 + 81 = 117, so diagonal = √117 ≈ 10.8 cm.',
        'A ladder leans against a wall. Its foot is 5 m from the wall and it reaches 12 m up the wall. Ladder² = 5² + 12² = 25 + 144 = 169, so the ladder is 13 m long.'
      ],
      terms: [
        ['hypotenuse', 'The longest side of a right-angled triangle, opposite the right angle.'],
        ['leg', 'One of the two sides that meet at the right angle.'],
        ['Pythagorean triple', 'Three whole numbers that satisfy a² + b² = c², such as 5, 12, 13.'],
        ['converse of Pythagoras', 'If the two shorter squares add to the longest square, the triangle has a right angle.']
      ],
      facts: [
        ['Find the hypotenuse of a right-angled triangle with legs 6 cm and 8 cm.', '10;10 cm', '6² + 8² = 36 + 64 = 100 and √100 = 10 cm.', 'Square both legs, add, then square-root.'],
        ['A right-angled triangle has hypotenuse 13 cm and one leg 5 cm. Find the other leg.', '12;12 cm', '13² − 5² = 169 − 25 = 144 and √144 = 12 cm.', 'Subtract the known square from the hypotenuse square.'],
        ['Does a triangle with sides 7 cm, 24 cm and 25 cm have a right angle? Answer yes or no.', 'yes', '7² + 24² = 49 + 576 = 625 = 25², so it is right-angled.', 'Compare the two shorter squares with the longest square.'],
        ['What is the name of the side opposite the right angle in a right-angled triangle?', 'hypotenuse', 'The hypotenuse is opposite the right angle and is the longest side.', 'It is the side Pythagoras uses as c.']
      ],
      calcs: [
        ['A ladder reaches 12 m up a vertical wall with its foot 5 m from the wall. How long is the ladder in metres?', 13, 'Length² = 5² + 12² = 25 + 144 = 169, so length = 13 m.', 0.001, '13', 'The ladder is the hypotenuse.'],
        ['A rectangular screen is 9 cm wide and 12 cm high. How long is its diagonal in centimetres?', 15, 'Diagonal² = 9² + 12² = 81 + 144 = 225, so diagonal = 15 cm.', 0.001, '15', 'The diagonal is the hypotenuse of the rectangle triangle.']
      ],
      choice: ['Which set of lengths is a Pythagorean triple?', ['3 cm, 4 cm, 6 cm', '5 cm, 12 cm, 13 cm', '6 cm, 8 cm, 11 cm', '8 cm, 15 cm, 16 cm'], 1, '5² + 12² = 25 + 144 = 169 = 13², so 5, 12, 13 is a Pythagorean triple.', 'Square the two shorter lengths and add them; look for the square of the longest.'],
      reteach: 'Mark the hypotenuse opposite the right angle first. If you are finding it, add the squares; if you are finding a leg, subtract the squares before square-rooting.',
      written: {
        p: 'A right-angled triangle has legs 9 cm and 12 cm. Work out the length of the hypotenuse. Show your method clearly.',
        kp: [
          ['squares the two legs and sets up the sum', ['9² + 12²', '81 + 144', '9^2 + 12^2', '81 + 144 = 225']],
          ['adds the squares to get 225', ['225']],
          ['takes the square root and gives 15 cm', ['√225', '15 cm', '15']]
        ],
        min: 2,
        model: 'Use a² + b² = c² with c the hypotenuse: c² = 9² + 12² = 81 + 144 = 225. Then c = √225 = 15 cm.',
        w: 'The mark scheme awards a method mark for squaring and adding the legs, and an answer mark for 15 cm.',
        h: 'Identify the hypotenuse, then use c² = a² + b².'
      }
    },
    {
      id: 'trig-ratios-right-triangles', sec: 'geometry', sp: '4.8', diff: 'core', higherOnly: false, rich: false,
      title: 'Trigonometry in right-angled triangles: SOHCAHTOA',
      summary: 'Choose sine, cosine or tangent to find a missing side or angle in a right-angled triangle.',
      teach: 'Label the sides of a right-angled triangle relative to the angle you are working with: the hypotenuse is opposite the right angle, the opposite is across from the angle, and the adjacent is next to the angle. SOHCAHTOA gives sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse and tan θ = opposite/adjacent. To find a side, substitute the known angle and side, then multiply or divide. To find an angle, use the inverse function sin⁻¹, cos⁻¹ or tan⁻¹. Make sure your calculator is in degree mode.',
      examples: [
        'A right-angled triangle has hypotenuse 12 cm and an angle of 35°. The side opposite the angle is x = 12 sin 35° ≈ 6.88 cm.',
        'A right-angled triangle has opposite 5 cm and hypotenuse 9 cm. sin θ = 5/9, so θ = sin⁻¹(5/9) ≈ 33.7°.',
        'A right-angled triangle has adjacent 7 cm and an angle of 48°. The hypotenuse is x = 7/cos 48° ≈ 10.46 cm.',
        'A ramp rises 1.2 m over a horizontal distance of 5 m. tan θ = 1.2/5 = 0.24, so θ = tan⁻¹(0.24) ≈ 13.5°.'
      ],
      terms: [
        ['sine ratio', 'sin θ = opposite ÷ hypotenuse in a right-angled triangle.'],
        ['cosine ratio', 'cos θ = adjacent ÷ hypotenuse in a right-angled triangle.'],
        ['tangent ratio', 'tan θ = opposite ÷ adjacent in a right-angled triangle.'],
        ['inverse trigonometric function', 'sin⁻¹, cos⁻¹ or tan⁻¹, used to find an angle from a ratio of sides.']
      ],
      facts: [
        ['In SOHCAHTOA, which ratio gives sin θ?', 'opposite/hypotenuse;O/H;opp/hyp', 'SOH means sine = opposite ÷ hypotenuse.', 'Use the first three letters SOH.'],
        ['A right-angled triangle has an angle of 30° and hypotenuse 10 cm. Find the opposite side.', '5;5 cm', 'Opposite = 10 sin 30° = 10 × 0.5 = 5 cm.', 'Use sine because you know the hypotenuse and want the opposite.'],
        ['A right-angled triangle has opposite 6 cm and adjacent 6 cm. What is tan θ?', '1', 'tan θ = opposite ÷ adjacent = 6/6 = 1.', 'Tangent is opposite over adjacent.'],
        ['Which calculator function finds an angle from two known sides?', 'inverse trig;inverse;sin^-1 cos^-1 tan^-1', 'Use sin⁻¹, cos⁻¹ or tan⁻¹ to turn a side ratio back into an angle.', 'It is the inverse of the trig ratio.']
      ],
      calcs: [
        ['A right-angled triangle has hypotenuse 15 cm and an angle of 40°. Find the opposite side in centimetres to 2 decimal places.', 9.64, 'Opposite = 15 × sin 40° = 9.6418... ≈ 9.64 cm.', 0.01, '9.64', 'Use sine = opposite/hypotenuse.'],
        ['A right-angled triangle has adjacent 8 cm and an angle of 25°. Find the hypotenuse in centimetres to 2 decimal places.', 8.83, 'Hypotenuse = 8 ÷ cos 25° = 8.8279... ≈ 8.83 cm.', 0.01, '8.83', 'Cosine = adjacent/hypotenuse, so divide by cos 25°.']
      ],
      choice: ['A right-angled triangle has opposite 7 cm and hypotenuse 25 cm. What is sin θ?', ['7/25', '24/25', '7/24', '25/7'], 0, 'sin θ = opposite ÷ hypotenuse = 7/25.', 'SOH: sine is opposite over hypotenuse.'],
      reteach: 'Label the sides opp, adj and hyp from the angle. Write the ratio that links the two sides you know or want, then solve.',
      written: {
        p: 'In a right-angled triangle, the side opposite angle θ is 12 cm and the hypotenuse is 15 cm. Work out θ. Give your answer to 1 decimal place and show your method.',
        kp: [
          ['uses sin θ = opposite/hypotenuse', ['sin θ = 12/15', 'sin θ = 0.8', '12/15']],
          ['uses the inverse sine', ['sin⁻¹', 'sin^-1', 'inverse sine']],
          ['gives 53.1°', ['53.1', '53.1°', '53.13']]
        ],
        min: 2,
        model: 'sin θ = opposite/hypotenuse = 12/15 = 0.8. So θ = sin⁻¹(0.8) ≈ 53.1°.',
        w: 'A method mark is for sin θ = 12/15 and an answer mark for 53.1°.',
        h: 'You know an opposite side and the hypotenuse, so use sine.'
      }
    },
    {
      id: 'angles-elevation-depression', sec: 'geometry', sp: '4.8', diff: 'core', higherOnly: false, rich: false,
      title: 'Angles of elevation, depression and bearings with trigonometry',
      summary: 'Model real contexts with right-angled triangles: elevation, depression and three-figure bearings.',
      teach: 'An angle of elevation is measured upwards from the horizontal line of sight to an object above. An angle of depression is measured downwards from the horizontal to an object below. Because horizontal lines are parallel, the angle of depression from A to B equals the angle of elevation from B to A (alternate angles). A bearing is measured clockwise from north and written with three figures, for example 047°. Draw a clear triangle with the horizontal or north line, mark the right angle, and decide whether to use sin, cos, tan, Pythagoras or the angle sum of a triangle.',
      examples: [
        'A tower is 20 m tall. A point on the ground is 35 m from its base. The angle of elevation is tan θ = 20/35, so θ ≈ 29.7°.',
        'From the top of a 50 m cliff, the angle of depression to a boat is 32°. The horizontal distance d satisfies tan 32° = 50/d, so d = 50/tan 32° ≈ 80.0 m.',
        'A ship is 4 km north and 3 km east of a port. The angle east of north is tan⁻¹(3/4) ≈ 36.9°, so the bearing is 037° to the nearest degree.',
        'A tree casts a 9 m shadow when the angle of elevation of the sun is 40°. Height h = 9 tan 40° ≈ 7.6 m.'
      ],
      terms: [
        ['angle of elevation', 'The angle measured upwards from the horizontal to a line of sight.'],
        ['angle of depression', 'The angle measured downwards from the horizontal to a line of sight.'],
        ['three-figure bearing', 'A direction measured clockwise from north, written with three digits such as 075°.'],
        ['line of sight', 'The straight line from an observer to the object being looked at.']
      ],
      facts: [
        ['Angle of elevation is measured from which reference line?', 'horizontal;horizontal line', 'Angles of elevation are measured upwards from a horizontal line.', 'It starts from the horizontal, not from the vertical.'],
        ['A lighthouse is 30 m above sea level. A boat is 40 m horizontally from its base. Find the angle of depression from the top to the boat to 1 decimal place.', '36.9;36.9°;36.87', 'tan θ = 30/40 = 0.75, so θ = tan⁻¹(0.75) ≈ 36.9°.', 'The triangle has opposite 30 and adjacent 40.'],
        ['A point is 4 km north and 3 km east of a harbour. Find the bearing from the harbour to the point to the nearest degree.', '037;37;037°', 'tan θ = 3/4 gives 36.9° east of north, so the bearing is 037°.', 'Bearings are measured clockwise from north.'],
        ['If the angle of elevation of the top of a tree from 10 m away is 45°, what is the tree height?', '10;10 m', 'h = 10 tan 45° = 10 × 1 = 10 m.', 'tan 45° = 1.']
      ],
      calcs: [
        ['A road climbs at an angle of 28° to the horizontal. A cyclist travels 250 m along the road. How much higher is the cyclist in metres to 1 decimal place?', 117.4, 'Height = 250 × sin 28° = 117.369... ≈ 117.4 m.', 0.1, '117.4', 'The road length is the hypotenuse; the height is opposite the angle.'],
        ['A building is 15 m from a surveyor. The angle of elevation to the top is 38.7°. How tall is the building in metres to 1 decimal place?', 12.0, 'Height = 15 × tan 38.7° = 12.01... ≈ 12.0 m.', 0.1, '12.0', 'Use tangent with adjacent 15.']
      ],
      choice: ['A person looks down at a boat with an angle of depression of 25°. Which angle equals this?', ['The angle of elevation from the boat to the person', 'The angle between the cliff and the vertical', 'The bearing of the boat', 'The angle of depression from the boat to the person'], 0, 'The horizontal lines at the top and bottom are parallel, so the angles are alternate and equal: the angle of elevation from boat to person is 25°.', 'Draw the two parallel horizontal lines and mark alternate angles.'],
      reteach: 'Draw the horizontal line first. From the top, depression is measured down from that horizontal; from the bottom, elevation is measured up from the horizontal.',
      written: {
        p: 'A man whose eyes are 1.8 m above the ground stands 12 m from the base of a vertical flagpole. The angle of elevation of the top of the flagpole from his eyes is 58°. Work out the height of the flagpole. Give your answer to 1 decimal place.',
        kp: [
          ['uses tan 58° = height above eyes / 12', ['tan 58', '12 tan 58', 'h = 12 tan 58']],
          ['finds the height above eye level as about 19.2 m', ['19.2', '19.20', '19.204', '12 × tan 58']],
          ['adds the 1.8 m eye height and gives 21.0 m', ['21.0', '21', '20.9', '21.0 m']]
        ],
        min: 2,
        model: 'Let h be the height of the flagpole above eye level. tan 58° = h/12, so h = 12 tan 58° ≈ 19.2 m. Total height = 19.2 + 1.8 = 21.0 m.',
        w: 'The mark scheme awards a mark for using tangent with 12 m, a mark for the height above eye level, and a mark for adding the observer height.',
        h: 'The triangle starts at eye level, so add 1.8 m at the end.'
      }
    },
    {
      id: 'sine-rule', sec: 'geometry', sp: '4.8', diff: 'stretch', higherOnly: true, rich: true,
      title: 'The sine rule: sides, angles and the ambiguous case',
      summary: 'Use a/sin A = b/sin B = c/sin C in non-right-angled triangles and check whether an angle can be obtuse.',
      teach: 'The sine rule works in any triangle: a/sin A = b/sin B = c/sin C, where side a is opposite angle A, b is opposite B and c is opposite C. Use it when you know a side and its opposite angle, plus one more side or angle. To find a side, multiply the sine of its opposite angle by a known side divided by that side’s opposite angle. To find an angle, rearrange to sin B = b sin A / a and use sin⁻¹. Be careful with the ambiguous SSA case: after finding sin B you may get two possible angles, B and 180° − B. Check whether both fit inside the triangle (all angles must sum to 180°) and whether the largest angle lies opposite the longest side.',
      examples: [
        'In triangle ABC, A = 40°, B = 65° and b = 9 cm. Find a. a/sin 40° = 9/sin 65°, so a = 9 sin 40°/sin 65° ≈ 6.38 cm.',
        'In triangle ABC, A = 50°, a = 10 cm and b = 7 cm. Find B. sin B = 7 sin 50°/10 = 0.5362, so B = sin⁻¹(0.5362) ≈ 32.4°. The obtuse option 147.6° is impossible because 50° + 147.6° > 180°.',
        'In triangle ABC, A = 30°, a = 5 cm and b = 12 cm. sin B = 12 sin 30°/5 = 1.2, which is greater than 1, so no triangle can be drawn with these measurements.',
        'Find the missing side c in a triangle with A = 63°, C = 72° and b = 14 cm. First B = 180° − 63° − 72° = 45°. Then c = 14 sin 72°/sin 45° ≈ 18.83 cm.',
        'In triangle ABC, B = 110°, b = 14 cm and c = 9 cm. Find C. sin C = 9 sin 110°/14 = 0.6040, so C ≈ 37.2° (the obtuse 142.8° is impossible because 110° + 142.8° > 180°). Then A ≈ 32.8°.'
      ],
      analogy: 'The sine rule is a fair-share rule: every side divided by the sine of the angle facing it gives the same number for the whole triangle. If one side is bigger, the angle facing it must be bigger too.',
      formal: 'Label sides a, b, c opposite angles A, B, C. Write a/sin A = b/sin B = c/sin C. Substitute the known pair and the unknown, solve for the unknown, then use sin⁻¹ for an angle. For SSA, check both B and 180° − B against the angle sum and the longest-side rule.',
      faded: {
        prompt: 'Complete the last step to find angle B.',
        steps: [
          'In triangle ABC, A = 45°, a = 11 cm and b = 8 cm.',
          'Use sin B / b = sin A / a, so sin B = b sin A / a.',
          'sin B = 8 × sin 45° / 11 = 0.5143.',
          'The acute value is B = sin⁻¹(0.5143) = 30.9°. The obtuse value 149.1° is impossible because 45° + 149.1° > 180°.',
          'Therefore B = ____° (to 1 d.p.).'
        ],
        answer: '30.9', accept: ['30.9', '30.9°', '30.94', '30.94°'],
        hint: 'Take the inverse sine of 0.5143 and reject the impossible obtuse value.',
        why: 'The acute angle 30.94° is the only value that leaves a positive third angle.'
      },
      misconception: 'maths-sine-cosine-rule',
      reteach: 'Write the sine rule with sides on top and sines underneath, pairing each side with its opposite angle. For an angle, rearrange before pressing sin⁻¹, and test whether the obtuse partner is possible.',
      teachBack: [
        'The sine rule pairs each side with the sine of the angle opposite it: a/sin A = b/sin B = c/sin C.',
        'Use the sine rule when you have a matching side-and-opposite-angle pair, such as two angles and a side, or two sides and a non-included angle.',
        'For SSA, sin B may give two angles, B and 180° − B; keep only values that fit the 180° angle sum and the longest-side/largest-angle rule.',
        'If sin B comes out greater than 1, no triangle exists.'
      ],
      terms: [
        ['sine rule', 'In any triangle, a/sin A = b/sin B = c/sin C, pairing each side with its opposite angle.'],
        ['opposite pair', 'A side and the angle directly across from it, such as side a and angle A.'],
        ['ambiguous case', 'The SSA situation where the sine rule can produce two possible angles, one acute and one obtuse.'],
        ['non-included angle', 'An angle that is not between the two known sides of a triangle.']
      ],
      facts: [
        ['In the sine rule, each side is divided by the sine of which angle?', 'opposite angle;the angle opposite it;opposite', 'Side a is paired with angle A, side b with B and side c with C.', 'Look across the triangle from the side.'],
        ['In triangle ABC, A = 42°, B = 73° and a = 9 cm. Find b to 1 decimal place.', '12.9;12.9 cm;12.87;12.87 cm', 'b = 9 sin 73°/sin 42° = 12.865... ≈ 12.9 cm.', 'Use b/sin B = a/sin A.'],
        ['In triangle ABC, a = 6 cm, b = 8 cm and A = 30°. Find the acute value of B to 1 decimal place.', '41.8;41.8°;41.81;41.81°', 'sin B = 8 sin 30°/6 = 0.6667, so acute B = 41.81° ≈ 41.8°.', 'Rearrange sin B = b sin A / a.'],
        ['Which case is the sine rule the better choice for: two angles and a side, or two sides and the included angle?', 'two angles and a side;two angles', 'Two angles and a side gives a matching side/angle pair; two sides and the included angle is the cosine rule.', 'The included angle is not opposite either known side.']
      ],
      calcs: [
        ['In triangle ABC, A = 38°, B = 80° and b = 10 cm. Find side a in centimetres to 2 decimal places.', 6.25, 'a = 10 sin 38°/sin 80° = 6.2515... ≈ 6.25 cm.', 0.01, '6.25', 'Use a/sin A = b/sin B.'],
        ['In triangle ABC, a = 9 cm, b = 12 cm and A = 40°. Find the acute angle B in degrees to 1 decimal place.', 59.0, 'sin B = 12 sin 40°/9 = 0.8570, so B = 59.0° (the obtuse 121.0° is also geometrically possible here, but the question asks for the acute value).', 0.1, '59.0', 'sin B = b sin A / a.']
      ],
      choice: ['Which equation is a correct form of the sine rule for triangle ABC?', ['a/sin A = b/sin B', 'a² = b² + c² − 2bc cos A', 'sin A/a = sin B/b = 1', 'a sin A = b sin B'], 0, 'The sine rule is a/sin A = b/sin B = c/sin C; each side is divided by the sine of its opposite angle.', 'Sides are on top and the sine of the opposite angle is below.'],
      written: {
        p: 'In triangle ABC, A = 52°, B = 61° and a = 8.4 cm. Work out the length of side b and the length of side c. Give your answers to 3 significant figures and show your method.',
        kp: [
          ['finds angle C = 67°, using the angle sum', ['C = 67', '67°', '67']],
          ['uses sine rule and gets b ≈ 9.32 cm', ['9.32', '9.32 cm', '8.4 sin 61', '8.4 × sin 61']],
          ['uses sine rule and gets c ≈ 9.81 cm', ['9.81', '9.81 cm', '8.4 sin 67', '8.4 × sin 67']]
        ],
        min: 3,
        model: 'Angle C = 180° − 52° − 61° = 67°. By the sine rule, b = 8.4 sin 61°/sin 52° = 9.32 cm (3 s.f.) and c = 8.4 sin 67°/sin 52° = 9.81 cm (3 s.f.).',
        w: 'The mark scheme awards a mark for the third angle, a mark for each side found with the sine rule, and accuracy marks for 9.32 cm and 9.81 cm.',
        h: 'Find the third angle first, then pair each unknown side with its opposite angle.'
      }
    },
    {
      id: 'cosine-rule', sec: 'geometry', sp: '4.8', diff: 'stretch', higherOnly: true, rich: true,
      title: 'The cosine rule: SAS, SSS and choosing the right triangle rule',
      summary: 'Use a² = b² + c² − 2bc cos A to find a side or angle, and decide between the cosine rule and the sine rule.',
      teach: 'The cosine rule states that a² = b² + c² − 2bc cos A, where angle A is between sides b and c and side a is opposite angle A. Use it when you know two sides and the included angle (SAS) to find the third side, or all three sides (SSS) to find an angle. Rearranged for an angle: cos A = (b² + c² − a²)/(2bc). Unlike the sine rule, the cosine rule needs no ambiguous-case discussion: there is exactly one angle between 0° and 180° for a given cosine. A negative cosine means an obtuse angle. Choose the cosine rule when the angle is included between the two known sides, and the sine rule when you have a side and its opposite angle.',
      examples: [
        'In triangle ABC, b = 7 cm, c = 9 cm and A = 55°. a² = 7² + 9² − 2 × 7 × 9 × cos 55° = 49 + 81 − 72.27 = 57.73, so a ≈ 7.60 cm.',
        'A triangle has sides a = 8 cm, b = 6 cm and c = 10 cm. Find the angle opposite side a. cos A = (6² + 10² − 8²)/(2 × 6 × 10) = 72/120 = 0.6, so A ≈ 53.1°.',
        'A triangle has sides 5 cm, 7 cm and 10 cm. The angle opposite the longest side is C. cos C = (5² + 7² − 10²)/(2 × 5 × 7) = −26/70 = −0.3714, so C ≈ 111.8°, an obtuse angle.',
        'A ship sails 12 km on a bearing of 040° and then 9 km on a bearing of 130°. The angle between the two legs is 90°, so the distance from the start is √(12² + 9²) = 15 km. If the angle were 70°, the cosine rule would give d² = 12² + 9² − 2 × 12 × 9 × cos 70°.',
        'In triangle ABC, AB = 9 cm, AC = 6 cm and BC = 10 cm. Find angle A, the angle between AB and AC. cos A = (9² + 6² − 10²)/(2 × 9 × 6) = 17/108 ≈ 0.1574, so A ≈ 80.9°.'
      ],
      analogy: 'Think of the cosine rule as Pythagoras with a correction term. If the included angle is 90°, cos 90° = 0 and the correction vanishes, leaving a² = b² + c². For a sharp angle the third side is shorter than Pythagoras predicts; for an obtuse angle it is longer.',
      formal: 'For side a opposite angle A: a² = b² + c² − 2bc cos A. Substitute the two sides that meet at A and the included angle, evaluate, then take the positive square root. For an angle: cos A = (b² + c² − a²)/(2bc); substitute all three sides, evaluate the cosine, then use cos⁻¹. Check whether the cosine is negative for an obtuse angle.',
      faded: {
        prompt: 'Complete the last step to find angle A.',
        steps: [
          'In triangle ABC, a = 7 cm, b = 5 cm and c = 8 cm.',
          'Angle A is opposite side a, so use cos A = (b² + c² − a²)/(2bc).',
          'Substitute: cos A = (5² + 8² − 7²)/(2 × 5 × 8) = (25 + 64 − 49)/80 = 40/80 = 0.5.',
          'Therefore A = cos⁻¹(0.5) = ____°.'
        ],
        answer: '60', accept: ['60', '60°'],
        hint: 'Which angle has cosine 0.5?',
        why: 'cos 60° = 0.5, so the angle is 60°.'
      },
      misconception: 'maths-sine-cosine-rule',
      reteach: 'Find the angle that sits between the two known sides. That is the cosine-rule angle. Rewrite the rule for that angle before substituting, and remember the correction term is minus 2bc cos A.',
      teachBack: [
        'The cosine rule is a² = b² + c² − 2bc cos A, where A is the included angle between sides b and c.',
        'Use the cosine rule for SAS (two sides and the included angle) to find the third side, or SSS (all three sides) to find an angle.',
        'For an angle, cos A = (b² + c² − a²)/(2bc); a negative cosine gives an obtuse angle.',
        'If the angle is 90°, cos 90° = 0 and the cosine rule becomes Pythagoras theorem.'
      ],
      terms: [
        ['cosine rule', 'a² = b² + c² − 2bc cos A for any triangle, where A is between sides b and c.'],
        ['included angle', 'The angle between two named sides, such as angle A between sides b and c.'],
        ['SAS', 'Two sides and the included angle are known, the case that finds the third side with the cosine rule.'],
        ['SSS', 'All three sides are known, the case that finds an angle with the cosine rule.']
      ],
      facts: [
        ['In a² = b² + c² − 2bc cos A, which angle is A?', 'the angle opposite side a;angle opposite a;opposite a;included', 'Angle A is opposite side a and is the included angle between sides b and c.', 'Look across the triangle from side a.'],
        ['A triangle has sides 5 cm and 7 cm with an included angle of 60°. Find the third side to 2 decimal places.', '6.24;6.24 cm;sqrt39', 'c² = 5² + 7² − 2 × 5 × 7 × cos 60° = 25 + 49 − 35 = 39, so c = √39 ≈ 6.24 cm.', 'Use a² = b² + c² − 2bc cos A with A = 60°.'],
        ['Which case uses the cosine rule directly: SSS or SSA?', 'SSS;three sides', 'SSS gives all three sides, so the cosine rule rearranges to find an angle. SSA is the ambiguous sine-rule case.', 'SSS means three sides are known.'],
        ['A triangle has sides 3 cm, 4 cm and 5 cm. What is the cosine of the angle opposite the 5 cm side?', '0', 'cos C = (3² + 4² − 5²)/(2 × 3 × 4) = 0/24 = 0, so the angle is 90°.', 'The 3-4-5 triangle is right-angled.']
      ],
      calcs: [
        ['A triangle has sides 6 cm and 8 cm with an included angle of 70°. Find the third side in centimetres to 2 decimal places.', 8.20, 'a² = 6² + 8² − 2 × 6 × 8 × cos 70° = 100 − 32.83 = 67.17, so a = 8.1955... ≈ 8.20 cm.', 0.01, '8.20', 'Use the cosine rule with the included angle.'],
        ['A triangle has sides 7 cm, 8 cm and 9 cm. Find the angle opposite the 9 cm side in degrees to 1 decimal place.', 73.4, 'cos C = (7² + 8² − 9²)/(2 × 7 × 8) = 32/112 = 0.2857, so C = cos⁻¹(0.2857) ≈ 73.4°.', 0.1, '73.4', 'Rearrange the cosine rule for the angle opposite 9 cm.']
      ],
      choice: ['Which is a correct rearrangement of the cosine rule for angle A?', ['cos A = (b² + c² − a²)/(2bc)', 'cos A = (a² − b² − c²)/(2bc)', 'cos A = (b² + c² + a²)/(2bc)', 'cos A = (a² + b² − c²)/(2ab)'], 0, 'Starting from a² = b² + c² − 2bc cos A, rearrange: 2bc cos A = b² + c² − a², so cos A = (b² + c² − a²)/(2bc).', 'Move the 2bc cos A term to the left and isolate cos A.'],
      written: {
        p: 'A triangle has sides 5 cm, 6 cm and 7 cm. Work out the largest angle of the triangle. Show your method and give the answer to 1 decimal place. State whether the triangle is acute-angled, right-angled or obtuse-angled.',
        kp: [
          ['identifies the largest angle as opposite the longest side 7 cm', ['opposite 7', 'longest side', 'largest angle is opposite']],
          ['substitutes into cos A = (b² + c² − a²)/(2bc)', ['(5² + 6² − 7²)/(2 × 5 × 6)', '(25 + 36 − 49)/60', '12/60', '0.2']],
          ['evaluates cos A = 0.2 and finds A ≈ 78.5°', ['78.5', '78.46', '78.5°']],
          ['concludes the triangle is acute-angled because 78.5° < 90°', ['acute', 'all angles acute', 'less than 90']]
        ],
        min: 3,
        model: 'The largest angle is opposite the longest side, 7 cm. cos C = (5² + 6² − 7²)/(2 × 5 × 6) = 12/60 = 0.2. So C = cos⁻¹(0.2) ≈ 78.5°. Since 78.5° < 90°, the largest angle is acute, so the triangle is acute-angled.',
        w: 'The mark scheme awards a mark for choosing the angle opposite 7 cm, a mark for correct substitution, a mark for 78.5°, and a mark for the correct conclusion.',
        h: 'The largest angle is opposite the longest side. Use the rearranged cosine rule, then compare the result with 90°.'
      }
    },
    {
      id: 'area-triangle-sine', sec: 'geometry', sp: '4.8', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Area of a triangle using 1/2 ab sin C',
      summary: 'Find the area of any triangle from two sides and the included angle, and work backwards to find a missing angle or side.',
      teach: 'The area of a triangle is Area = 1/2 ab sin C, where a and b are two sides and C is the angle between them. The angle must be the included angle. This formula works for acute and obtuse angles because sin C is positive for both. To find an angle from the area, rearrange to sin C = 2 × area / (ab). Remember that two angles between 0° and 180° can have the same sine, so check whether the question expects an acute or obtuse answer. For a parallelogram or quadrilateral, split it into triangles.',
      examples: [
        'A triangle has sides 8 cm and 11 cm with an included angle of 40°. Area = 1/2 × 8 × 11 × sin 40° = 44 × 0.6428 ≈ 28.3 cm².',
        'A triangle has sides 6 cm and 8 cm and area 20 cm². sin C = 2 × 20/(6 × 8) = 40/48 = 5/6, so C ≈ 56.4° (or 123.6° if obtuse is allowed).',
        'A parallelogram has adjacent sides 9 cm and 5 cm with an included angle of 65°. It splits into two congruent triangles, so area = 2 × 1/2 × 9 × 5 × sin 65° = 45 sin 65° ≈ 40.8 cm².',
        'A triangle has sides 12 cm and 7 cm with an included angle of 130°. Area = 1/2 × 12 × 7 × sin 130° = 42 × 0.7660 ≈ 32.2 cm².'
      ],
      terms: [
        ['included angle', 'The angle between two named sides of a triangle.'],
        ['area formula', 'Area = 1/2 ab sin C, using two sides and the angle between them.'],
        ['parallelogram area', 'Area = ab sin C, using adjacent sides and the angle between them.'],
        ['sine of an obtuse angle', 'For 90° < θ < 180°, sin θ is positive and equals sin(180° − θ).']
      ],
      facts: [
        ['Write the triangle area formula using two sides and the included angle.', '1/2 ab sin C;1/2ab sinC;area = 1/2 ab sin C;absinC/2', 'Area = 1/2 ab sin C, where C is the angle between sides a and b.', 'It uses two sides and the sine of the angle between them.'],
        ['A triangle has sides 7 cm and 10 cm with an included angle of 30°. Find its area.', '17.5;17.5 cm²;17.5 cm2', 'Area = 1/2 × 7 × 10 × sin 30° = 35 × 0.5 = 17.5 cm².', 'sin 30° = 0.5.'],
        ['A triangle has sides 6 cm and 8 cm and area 20 cm². Find the sine of the included angle as a fraction.', '5/6', '20 = 1/2 × 6 × 8 × sin C = 24 sin C, so sin C = 20/24 = 5/6.', 'Divide the area by half the product of the sides.'],
        ['In Area = 1/2 ab sin C, which angle is C?', 'the included angle;included angle;angle between a and b;between the sides', 'C is the angle between sides a and b, the included angle.', 'It is the angle between the two named sides.']
      ],
      calcs: [
        ['A triangle has sides 9 cm and 12 cm with an included angle of 35°. Find its area in cm² to 1 decimal place.', 31.0, 'Area = 1/2 × 9 × 12 × sin 35° = 54 × 0.5736 = 30.973... ≈ 31.0 cm².', 0.1, '31.0', 'Use Area = 1/2 ab sin C.'],
        ['A triangle has sides 6 cm and 9 cm with an included angle of 42°. Find its area in cm² to 2 decimal places.', 18.07, 'Area = 1/2 × 6 × 9 × sin 42° = 27 × 0.6691 = 18.0665... ≈ 18.07 cm².', 0.01, '18.07', 'Multiply half the side product by sin 42°.']
      ],
      choice: ['Which formula gives the area of a triangle with sides a and b and included angle C?', ['Area = 1/2 ab sin C', 'Area = 1/2 ab cos C', 'Area = ab sin C', 'Area = a² + b² − 2ab cos C'], 0, 'Area = 1/2 ab sin C uses half the product of two sides and the sine of the included angle.', 'The formula has a half and a sine.'],
      reteach: 'Check that the angle is between the two sides you multiply, take half their product, then multiply by the sine of that included angle.',
      written: {
        p: 'A parallelogram has sides 8 cm and 5 cm. The angle between these sides is 130°. Work out the area of the parallelogram. Give your answer to 3 significant figures and show your method.',
        kp: [
          ['splits the parallelogram into two congruent triangles or uses area = ab sin C', ['two triangles', '2 × 1/2', 'ab sin C', '1/2 × 8 × 5']],
          ['substitutes the sides and sin 130°', ['sin 130', '0.766']],
          ['evaluates to 30.6 cm² (3 s.f.)', ['30.6', '30.64', '30.6 cm²']]
        ],
        min: 2,
        model: 'A parallelogram splits into two congruent triangles, each with area 1/2 × 8 × 5 × sin 130°. Total area = 8 × 5 × sin 130° = 40 × 0.7660 ≈ 30.6 cm² (3 s.f.).',
        w: 'The mark scheme awards a mark for using the sine area formula with 130° and an accuracy mark for 30.6 cm².',
        h: 'The parallelogram is two copies of the triangle with sides 8 cm, 5 cm and included angle 130°.'
      }
    },
    {
      id: '3d-pythagoras-and-trigonometry', sec: 'geometry', sp: '4.8', diff: 'stretch', higherOnly: true, rich: true,
      title: '3D Pythagoras and trigonometry: space diagonals and line-plane angles',
      summary: 'Find lengths and angles in cuboids, pyramids and prisms by choosing the right right-angled triangle inside the solid.',
      teach: 'In 3D problems, find a right-angled triangle in a flat plane inside the solid. For a cuboid with dimensions l, w and h, the space diagonal is √(l² + w² + h²), found by using a face diagonal √(l² + w²) and then Pythagoras with the height. The angle between a line and a plane is the angle between the line and its projection on the plane. For a pyramid, drop a perpendicular from the apex to the centre of the base. Use the vertical height, not a sloping edge, with the distance from the base centre to the relevant point. For the angle between a sloping face and the base, use the slant height of the face and the distance from the base centre to the midpoint of the base edge. Always state which triangle you are using.',
      examples: [
        'A cuboid measures 6 cm by 8 cm by 10 cm. Space diagonal = √(6² + 8² + 10²) = √200 = 10√2 ≈ 14.1 cm.',
        'A cuboid has base 5 cm by 12 cm and height 9 cm. The base diagonal is √(5² + 12²) = 13 cm. If θ is the angle between the space diagonal and the base, tan θ = 9/13, so θ ≈ 34.7°.',
        'A square-based pyramid has base side 10 cm and vertical height 12 cm. M is the midpoint of a base edge. The slant height VM = √(12² + 5²) = 13 cm. The angle between a sloping face and the base has tan θ = 12/5, so θ ≈ 67.4°.',
        'For the same pyramid, the angle between a sloping edge and the base uses the distance from the base centre O to a corner: half the base diagonal = 5√2 ≈ 7.07 cm. tan α = 12/(5√2), so α ≈ 59.5°.',
        'A cuboid is 3 cm by 4 cm by 12 cm. Space diagonal = √(9 + 16 + 144) = √169 = 13 cm.'
      ],
      analogy: 'Think of walking across a room and then climbing a ladder. The floor diagonal is your walk across the room, and the vertical height is the ladder. The space diagonal is the straight rope from your starting corner on the floor to the opposite top corner.',
      formal: '1. Draw or name the right-angled triangle containing the unknown. 2. For a length, use Pythagoras in the base face, then again with the vertical height; for a cuboid use √(l² + w² + h²). 3. For an angle between a line and a plane, use the line, its projection on the plane and the perpendicular between them: sin θ = perp/line or tan θ = perp/projection. 4. For a face angle in a pyramid, use vertical height and the apothem (base centre to edge midpoint). Give units and check that the hypotenuse is the longest side.',
      faded: {
        prompt: 'Complete the last step to find the angle between the space diagonal and the base.',
        steps: [
          'A cuboid has base 6 cm by 8 cm and height 5 cm.',
          'The base diagonal is √(6² + 8²) = √100 = 10 cm.',
          'The angle θ between the space diagonal and the base has tan θ = opposite/adjacent = 5/10 = 0.5.',
          'Therefore θ = tan⁻¹(0.5) = ____° (to 1 d.p.).'
        ],
        answer: '26.6', accept: ['26.6', '26.6°', '26.57', '26.57°'],
        hint: 'Press tan⁻¹ on 0.5.',
        why: 'tan⁻¹(0.5) = 26.565...°, which rounds to 26.6°.'
      },
      misconception: 'maths-3d-trig',
      reteach: 'Sketch the solid and shade the flat right-angled triangle that contains the unknown. Use the perpendicular vertical height with the base distance; do not use a slant edge as if it were vertical.',
      teachBack: [
        'For a cuboid, the space diagonal is √(l² + w² + h²), found by using a face diagonal and then Pythagoras again.',
        'The angle between a line and a plane is measured between the line and its projection on the plane.',
        'In a pyramid use the vertical height with the base-centre distance; for a sloping face angle use the slant height and the midpoint of a base edge.',
        'Always identify the flat right-angled triangle inside the 3D solid before choosing sine, cosine, tangent or Pythagoras.'
      ],
      terms: [
        ['space diagonal', 'A line segment joining two opposite vertices of a 3D solid through its interior.'],
        ['projection', 'The shadow of a line or point on a plane along the perpendicular direction.'],
        ['vertical height', 'The perpendicular distance from the apex of a pyramid or cone to the base plane.'],
        ['slant height', 'The length from the apex to a point on the edge of the base, along a sloping face.']
      ],
      facts: [
        ['What is the space diagonal of a cube with edge 3 cm? Give the exact surd.', '3sqrt3;3√3;sqrt27;√27', 'Space diagonal = √(3² + 3² + 3²) = √27 = 3√3 cm.', 'Use √(l² + w² + h²) with all three dimensions 3.'],
        ['A cuboid measures 2 cm by 3 cm by 6 cm. Find its space diagonal.', '7;7 cm', '√(2² + 3² + 6²) = √(4 + 9 + 36) = √49 = 7 cm.', 'Square all three dimensions, add, then square-root.'],
        ['In a right pyramid, is the angle between a sloping face and the base found using the vertical height or the slant height?', 'vertical height;the vertical height', 'The angle between the sloping face and the base uses the vertical height and the distance from the base centre to the midpoint of the base edge.', 'The vertical height is perpendicular to the base.'],
        ['A line of length 10 cm makes an angle of 30° with a plane. How long is its projection on the plane?', '5sqrt3;5√3;8.66;8.660', 'Projection = 10 cos 30° = 10 × (√3/2) = 5√3 ≈ 8.66 cm.', 'The projection is adjacent to the 30° angle.']
      ],
      calcs: [
        ['A cuboid measures 9 cm by 12 cm by 20 cm. Find its space diagonal in centimetres.', 25, '√(9² + 12² + 20²) = √(81 + 144 + 400) = √625 = 25 cm.', 0.001, '25', 'Use the 3D Pythagoras formula.'],
        ['A square-based pyramid has base side 12 cm and vertical height 8 cm. Find the angle between a sloping face and the base in degrees to 1 decimal place.', 53.1, 'The distance from the base centre to a base edge midpoint is 6 cm. Slant height = √(8² + 6²) = 10 cm. tan θ = 8/6, so θ = 53.1°.', 0.1, '53.1', 'Use vertical height 8 and half the base side 6.']
      ],
      choice: ['Which triangle correctly gives the angle between a sloping line and a horizontal base plane?', ['The line, its projection on the plane, and the perpendicular from the top end to the plane', 'The line, a sloping face edge and the base diagonal', 'The vertical height, the slant height and a base edge', 'The space diagonal and two base edges only'], 0, 'The angle between a line and a plane is the angle between the line and its projection on the plane, forming a right-angled triangle with the perpendicular to the plane.', 'The angle sits between the line and its shadow on the plane.'],
      written: {
        p: 'A cuboid ABCDEFGH has AB = 8 cm, AD = 6 cm and AE = 5 cm, where AE is vertical. Work out the angle between the space diagonal AG and the base plane ABCD. Give your answer to 1 decimal place.',
        kp: [
          ['finds the base diagonal AC = 10 cm', ['AC = 10', '10 cm', '√(8² + 6²)', '√100 = 10']],
          ['identifies tan θ = AE/AC = 5/10', ['tan θ = 5/10', 'tan θ = 0.5', '5/10']],
          ['finds θ = 26.6°', ['26.6', '26.57', '26.6°']]
        ],
        min: 3,
        model: 'The projection of AG on the base is the base diagonal AC. AC = √(8² + 6²) = √100 = 10 cm. The angle θ between AG and the base satisfies tan θ = AE/AC = 5/10 = 0.5. So θ = tan⁻¹(0.5) ≈ 26.6°.',
        w: 'The mark scheme awards a mark for the base diagonal AC = 10 cm, a mark for the correct tangent ratio, and an accuracy mark for 26.6°.',
        h: 'Drop the perpendicular from G to the base at C. The triangle AGC is right-angled at C.'
      }
    },
    {
      id: 'arcs-sectors-segments', sec: 'geometry', sp: '4.9', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Arcs, sectors and segments of circles',
      summary: 'Calculate arc length, sector area, sector perimeter and segment area using fractions of a circle.',
      teach: 'A sector is a fraction θ/360 of a full circle. Arc length = θ/360 × 2πr. Sector area = θ/360 × πr². The perimeter of a sector is the arc plus the two radii. A segment is the region between a chord and an arc. Its area is sector area minus the area of the isosceles triangle formed by the two radii and the chord: segment area = θ/360 × πr² − 1/2 r² sin θ. Keep answers exact in terms of π when asked, or round to the required degree of accuracy. Remember the angle must be in degrees for these formulas.',
      examples: [
        'A sector has radius 9 cm and angle 70°. Arc length = 70/360 × 2π × 9 = 10.9956... ≈ 11.0 cm, and sector area = 70/360 × π × 9² ≈ 49.5 cm².',
        'A sector has radius 12 cm and angle 40°. Arc length = 40/360 × 2π × 12 ≈ 8.38 cm, so perimeter = 8.38 + 12 + 12 ≈ 32.4 cm.',
        'A segment has radius 8 cm and angle 90°. Sector area = 1/4 × π × 64 = 16π ≈ 50.27 cm². Triangle area = 1/2 × 8² × sin 90° = 32 cm². Segment area = 16π − 32 ≈ 18.3 cm².',
        'A sector has area 30π cm² and angle 60°. Then 60/360 × πr² = 30π, so r² = 180 and r = √180 ≈ 13.4 cm.'
      ],
      terms: [
        ['arc', 'A part of the circumference of a circle.'],
        ['sector', 'The region bounded by two radii and an arc.'],
        ['segment', 'The region between a chord and an arc of a circle.'],
        ['chord', 'A line segment joining two points on a circle.']
      ],
      facts: [
        ['What fraction of a full circle is a sector with angle 72°?', '1/5;0.2', '72/360 = 1/5.', 'Divide 72 by 360 and simplify.'],
        ['Arc length = (θ/360) × what?', 'circumference;2πr;2 pi r', 'Arc length is the same fraction of the circumference, 2πr.', 'Arc is part of the circle boundary.'],
        ['Sector area = (θ/360) × what?', 'area of circle;πr²;pi r^2', 'Sector area is the same fraction of the full circle area, πr².', 'It is part of the whole circle area.'],
        ['A circle has radius 6 cm. A sector has angle 60°. Find its arc length in terms of π.', '2π;2pi;2π cm', 'Arc = 60/360 × 2π × 6 = 1/6 × 12π = 2π cm.', 'Find the circumference first, then take one sixth.']
      ],
      calcs: [
        ['A sector has radius 10 cm and angle 108°. Find its area in cm² to 2 decimal places.', 94.25, 'Area = 108/360 × π × 10² = 30π ≈ 94.2478 cm².', 0.01, '94.25', 'Use (θ/360) × πr².'],
        ['A segment has radius 8 cm and angle 90°. Find its area in cm² to 2 decimal places.', 18.27, 'Sector area = 16π ≈ 50.2655 cm². Triangle area = 1/2 × 8 × 8 × sin 90° = 32 cm². Segment = 50.2655 − 32 = 18.2655 ≈ 18.27 cm².', 0.01, '18.27', 'Subtract the right-angled triangle from the quarter circle.']
      ],
      choice: ['How do you find the area of a segment?', ['Sector area minus triangle area', 'Sector area plus triangle area', 'Arc length times radius', 'Half the circumference times radius'], 0, 'A segment is the part of a sector left after removing the isosceles triangle formed by the two radii and the chord.', 'Draw the sector and the chord; the segment is the slice between them.'],
      reteach: 'Write the fraction θ/360 first. Multiply it by 2πr for an arc or πr² for a sector. For a segment, subtract the triangle area 1/2 r² sin θ from the sector area.',
      written: {
        p: 'A circle has radius 12 cm. A sector has angle 150°. Work out the arc length and the area of the sector. Give each answer to 3 significant figures and show your method.',
        kp: [
          ['uses the fraction 150/360 = 5/12', ['150/360', '5/12']],
          ['finds arc length = 10π ≈ 31.4 cm', ['10π', '31.4', '31.42']],
          ['finds sector area = 60π ≈ 188 cm² or 188.5 cm²', ['60π', '188', '188.5', '189']]
        ],
        min: 3,
        model: 'The fraction of the circle is 150/360 = 5/12. Arc length = 150/360 × 2π × 12 = 10π ≈ 31.4 cm (3 s.f.). Sector area = 150/360 × π × 12² = 60π ≈ 188 cm² (3 s.f.).',
        w: 'The mark scheme awards a mark for the fraction or correct substitution, a mark for arc length and a mark for sector area with appropriate accuracy.',
        h: 'Use θ/360 × 2πr for the arc and θ/360 × πr² for the area.'
      }
    },
    {
      id: 'mensuration-composite-shapes', sec: 'geometry', sp: '4.9', diff: 'core', higherOnly: false, rich: false,
      title: 'Mensuration of composite 2D shapes',
      summary: 'Find the area and perimeter of shapes made from rectangles, triangles, circles and semicircles.',
      teach: 'A composite shape is made from simpler shapes. To find its area, split it into rectangles, triangles, circles or sectors, or subtract a cut-out from a larger shape. To find the perimeter, add only the outside boundary lengths; do not add internal split lines. Watch for curved boundaries: the circumference of a full circle is 2πr or πd, and a semicircular arc is half of that plus the straight diameter if the diameter is part of the boundary. Keep units consistent and use the value of π stored on your calculator unless told to use an approximation.',
      examples: [
        'A 10 cm by 6 cm rectangle has a 4 cm by 3 cm rectangular hole. Area = 10 × 6 − 4 × 3 = 60 − 12 = 48 cm².',
        'An L-shape can be split into a 12 cm by 6 cm rectangle and an 8 cm by 3 cm rectangle. Total area = 72 + 24 = 96 cm².',
        'A rectangle 14 cm by 8 cm has a semicircle of radius 4 cm attached to its 8 cm side. Area = 14 × 8 + 1/2 × π × 4² = 112 + 8π ≈ 137.1 cm².',
        'A semicircle has radius 7 cm. Its perimeter is the curved arc πr plus the diameter 2r: 7π + 14 ≈ 36.0 cm.'
      ],
      terms: [
        ['composite shape', 'A shape made by joining or removing simpler shapes such as rectangles and circles.'],
        ['perimeter', 'The total distance around the outside boundary of a shape.'],
        ['semicircle', 'Half of a circle, bounded by a diameter and a half-circumference arc.'],
        ['annulus', 'The flat ring-shaped region between two concentric circles.']
      ],
      facts: [
        ['A 10 cm by 6 cm rectangle has a 4 cm by 3 cm rectangular hole. Find its area.', '48;48 cm²;48 cm2', 'Area = 10 × 6 − 4 × 3 = 60 − 12 = 48 cm².', 'Subtract the hole area from the whole rectangle.'],
        ['Find the perimeter of a 5 cm by 4 cm rectangle.', '18;18 cm', 'Perimeter = 2(5 + 4) = 18 cm.', 'Add all four sides, or double the sum of two adjacent sides.'],
        ['A semicircle has diameter 10 cm. What is its radius?', '5;5 cm', 'Radius = diameter ÷ 2 = 10 ÷ 2 = 5 cm.', 'The radius is half the diameter.'],
        ['Find the area of an annulus with outer radius 6 cm and inner radius 3 cm, in terms of π.', '27π;27pi', 'Area = π × 6² − π × 3² = 36π − 9π = 27π cm².', 'Subtract the inner circle area from the outer circle area.']
      ],
      calcs: [
        ['A composite shape is a 14 cm by 8 cm rectangle with a semicircle of radius 4 cm attached to one 8 cm side. Find the total area in cm² to 1 decimal place.', 137.1, 'Rectangle area = 14 × 8 = 112 cm². Semicircle area = 1/2 × π × 4² = 8π ≈ 25.13 cm². Total ≈ 137.1 cm².', 0.1, '137.1', 'Add the rectangle and half-circle areas.'],
        ['Find the perimeter of a semicircle of radius 7 cm in cm to 1 decimal place.', 36.0, 'Curved arc = π × 7 ≈ 21.99 cm. Diameter = 14 cm. Perimeter ≈ 35.99 ≈ 36.0 cm.', 0.1, '36.0', 'Remember to add the straight diameter as well as the curved arc.']
      ],
      choice: ['Which expression gives the area of the shaded shape: a 10 cm by 6 cm rectangle with a semicircle of diameter 6 cm removed from one side?', ['60 − 1/2 × π × 3²', '60 − π × 6²', '60 + 1/2 × π × 3²', '60 − 1/2 × π × 6²'], 0, 'The semicircle has radius 3 cm, so its area is 1/2 × π × 3², subtracted from 60 cm².', 'The diameter 6 cm gives radius 3 cm; the semicircle is removed.'],
      reteach: 'Split the shape with dashed lines. Add areas for joined pieces or subtract cut-outs. For perimeter, trace only the outside edge and include every curved and straight part.',
      written: {
        p: 'An L-shaped garden is 12 m long and 9 m high, with a 4 m by 3 m rectangular corner removed from the top right. Work out the area and the perimeter of the garden.',
        kp: [
          ['area = 12 × 9 − 4 × 3 = 96 m²', ['96', '96 m²', '108 − 12', '108 - 12']],
          ['identifies the outer boundary lengths', ['12 + 6 + 4 + 3 + 8 + 9', '12+6+4+3+8+9', '42']],
          ['gives perimeter 42 m', ['42 m', '42']]
        ],
        min: 2,
        model: 'Area = 12 × 9 − 4 × 3 = 108 − 12 = 96 m². The outside boundary is 12 + 6 + 4 + 3 + 8 + 9 = 42 m.',
        w: 'The mark scheme awards a mark for subtracting the cut-out area, an answer mark for 96 m², and a mark for adding the outside edges to get 42 m.',
        h: 'Draw the L-shape, mark the missing corner, and trace only the outside edges for the perimeter.'
      }
    },
    {
      id: 'volume-surface-area-prisms-cylinders', sec: 'geometry', sp: '4.10', diff: 'core', higherOnly: false, rich: false,
      title: 'Volume and surface area of prisms and cylinders',
      summary: 'Use cross-sectional area × length for prisms and πr²h for cylinders, and find total surface area.',
      teach: 'A prism has the same cross-section all along its length. Its volume is the area of the cross-section multiplied by the length. A cylinder is a prism with a circular cross-section, so its volume is πr²h. For surface area, find the area of every face. A closed cylinder has two circular ends and a curved surface that unrolls to a rectangle of length 2πr and height h: total surface area = 2πr² + 2πrh. Check whether a cylinder is open or closed before adding the ends. Keep all lengths in the same units.',
      examples: [
        'A triangular prism has a right-angled triangular cross-section with legs 6 cm and 8 cm, and length 15 cm. Cross-section area = 1/2 × 6 × 8 = 24 cm², so volume = 24 × 15 = 360 cm³.',
        'For the same prism, the hypotenuse of the triangle is 10 cm. Surface area = 2 × 24 + (6 + 8 + 10) × 15 = 48 + 360 = 408 cm².',
        'A cylinder has radius 5 cm and height 12 cm. Volume = π × 5² × 12 = 300π ≈ 942.5 cm³. Total surface area = 2π × 5² + 2π × 5 × 12 = 170π ≈ 534.1 cm².',
        'A cylinder has radius 4 cm and height 5 cm. Curved surface area = 2πrh = 2π × 4 × 5 = 40π ≈ 125.7 cm².'
      ],
      terms: [
        ['prism', 'A 3D solid with the same cross-section along its length.'],
        ['cross-section', 'The 2D shape obtained by slicing a solid at right angles to its length.'],
        ['curved surface area', 'The area of the curved part of a cylinder or cone, excluding flat ends.'],
        ['cylinder', 'A prism with a circular cross-section; volume = πr²h.']
      ],
      facts: [
        ['How do you find the volume of a prism?', 'cross-sectional area × length;area of cross-section x length;cross section area times length', 'Volume of a prism = area of cross-section × length.', 'Multiply the area of the uniform slice by how long the solid is.'],
        ['A cylinder has radius 3 cm and height 10 cm. Find its volume in terms of π.', '90π;90pi;90π cm³', 'V = πr²h = π × 3² × 10 = 90π cm³.', 'Use V = πr²h.'],
        ['A cylinder has radius 4 cm and height 5 cm. Find its curved surface area in terms of π.', '40π;40pi;40π cm²', 'Curved area = 2πrh = 2π × 4 × 5 = 40π cm².', 'The curved surface is 2πrh.'],
        ['Find the volume of a cuboid 5 cm by 6 cm by 7 cm.', '210;210 cm³;210 cm3', 'V = 5 × 6 × 7 = 210 cm³.', 'A cuboid is a prism with rectangular cross-section.']
      ],
      calcs: [
        ['A triangular prism has cross-section base 10 cm and perpendicular height 12 cm, and length 20 cm. Find its volume in cm³.', 1200, 'Cross-section area = 1/2 × 10 × 12 = 60 cm². Volume = 60 × 20 = 1200 cm³.', 0.001, '1200', 'Find the triangle area first, then multiply by the length.'],
        ['A closed cylinder has radius 7 cm and height 10 cm. Find its total surface area in cm² to 1 decimal place.', 747.7, 'Total SA = 2πr² + 2πrh = 2π × 49 + 2π × 7 × 10 = 98π + 140π = 238π ≈ 747.7 cm².', 0.1, '747.7', 'Add the two circular ends and the curved surface.']
      ],
      choice: ['Which expression gives the volume of a cylinder with radius r and height h?', ['πr²h', '2πrh', 'πr² + 2πrh', '2πr²h'], 0, 'Volume of a cylinder = area of circular cross-section × height = πr²h.', 'Multiply the circle area by the height.'],
      reteach: 'For a prism, first find the area of the face that is the same all the way along. Multiply by the length. For a closed cylinder, add two circle areas and the curved rectangle 2πrh.',
      written: {
        p: 'A closed cylinder has radius 5 cm and height 8 cm. Work out its volume and its total surface area. Give each answer to 3 significant figures and show your method.',
        kp: [
          ['uses volume = πr²h = 200π ≈ 628 cm³', ['200π', '628', '628.3', '628.32']],
          ['uses total surface area = 2πr² + 2πrh', ['2πr² + 2πrh', '2 × π × 25 + 2 × π × 5 × 8', '50π + 80π', '130π']],
          ['gives surface area ≈ 408 cm²', ['408', '408.4', '408.41']]
        ],
        min: 3,
        model: 'Volume = πr²h = π × 5² × 8 = 200π ≈ 628 cm³ (3 s.f.). Total surface area = 2πr² + 2πrh = 2π × 25 + 2π × 5 × 8 = 130π ≈ 408 cm² (3 s.f.).',
        w: 'The mark scheme awards a mark for each correct formula substitution, an accuracy mark for the volume and an accuracy mark for the surface area.',
        h: 'Volume is πr²h; a closed cylinder has two circular ends plus the curved surface 2πrh.'
      }
    },
    {
      id: 'spheres-cones-pyramids', sec: 'geometry', sp: '4.10', diff: 'stretch', higherOnly: false, rich: false,
      title: 'Spheres, cones, pyramids and frustums',
      summary: 'Use the Higher formulae sheet for sphere, cone and pyramid volume and surface area, including frustums.',
      teach: 'These formulae are given on the Higher formulae sheet, so practise choosing and substituting them accurately. Sphere: volume = 4/3 πr³ and surface area = 4πr². Cone: volume = 1/3 πr²h, where h is the perpendicular height; curved surface area = πrl, where l is the slant height; total surface area = πrl + πr². Pyramid: volume = 1/3 × base area × perpendicular height. For a cone, the slant height l = √(r² + h²). A frustum is a cone or pyramid with its top cut off parallel to the base: subtract the small removed solid from the large original solid. Do not confuse vertical height with slant height.',
      examples: [
        'A sphere has radius 6 cm. Volume = 4/3 π × 6³ = 288π ≈ 904.8 cm³; surface area = 4π × 6² = 144π ≈ 452.4 cm².',
        'A cone has radius 5 cm and vertical height 12 cm. Slant height l = √(5² + 12²) = 13 cm. Volume = 1/3 π × 25 × 12 = 100π ≈ 314.2 cm³; curved area = π × 5 × 13 = 65π ≈ 204.2 cm².',
        'A square pyramid has base side 10 cm and vertical height 12 cm. Volume = 1/3 × 100 × 12 = 400 cm³. Slant height = √(12² + 5²) = 13 cm, so surface area = 100 + 4 × (1/2 × 10 × 13) = 360 cm².',
        'A cone of radius 6 cm and height 12 cm has a smaller cone of radius 3 cm and height 6 cm removed from the top. Volumes are 144π and 18π, so the frustum volume is 126π ≈ 395.8 cm³.'
      ],
      terms: [
        ['sphere', 'A perfectly round 3D solid; volume = 4/3 πr³ and surface area = 4πr².'],
        ['cone', 'A 3D solid with a circular base and an apex; volume = 1/3 πr²h.'],
        ['frustum', 'The part of a cone or pyramid left after cutting off the top parallel to the base.'],
        ['slant height', 'The distance from the apex of a cone to a point on the circumference of its base.']
      ],
      facts: [
        ['Find the volume of a sphere of radius 3 cm in terms of π.', '36π;36pi;36π cm³', 'V = 4/3 π × 3³ = 4/3 × 27π = 36π cm³.', 'Use 4/3 πr³.'],
        ['Find the volume of a cone of radius 4 cm and height 9 cm in terms of π.', '48π;48pi;48π cm³', 'V = 1/3 π × 4² × 9 = 1/3 × 144π = 48π cm³.', 'Use 1/3 πr²h.'],
        ['Find the surface area of a sphere of radius 2 cm in terms of π.', '16π;16pi;16π cm²', 'SA = 4πr² = 4π × 2² = 16π cm².', 'Use 4πr².'],
        ['A cone has radius 3 cm and slant height 7 cm. Find its curved surface area in terms of π.', '21π;21pi;21π cm²', 'Curved area = πrl = π × 3 × 7 = 21π cm².', 'Use πrl with the slant height.']
      ],
      calcs: [
        ['Find the surface area of a sphere of radius 5 cm in cm² to 1 decimal place.', 314.2, 'SA = 4π × 5² = 100π ≈ 314.159 ≈ 314.2 cm².', 0.1, '314.2', 'Use 4πr².'],
        ['A cone has radius 6 cm and vertical height 8 cm. Find its total surface area in cm² to 1 decimal place.', 301.6, 'Slant height l = √(6² + 8²) = 10 cm. Total SA = πrl + πr² = 60π + 36π = 96π ≈ 301.6 cm².', 0.1, '301.6', 'Find the slant height with Pythagoras first, then add the curved area and the circular base.']
      ],
      choice: ['Which formula gives the volume of a pyramid with base area B and perpendicular height h?', ['1/3 × B × h', 'B × h', '1/2 × B × h', '4/3 × B × h'], 0, 'A pyramid is one third of a prism with the same base and height: V = 1/3 × base area × perpendicular height.', 'A cone is a special pyramid, so V = 1/3 πr²h.'],
      reteach: 'Write the formula from the formulae sheet, identify r, h and l carefully, and find the slant height with Pythagoras when only vertical height is given. For a frustum, subtract the removed top solid from the whole solid.',
      written: {
        p: 'A solid is made from a cylinder of radius 4 cm and height 10 cm with a hemisphere of radius 4 cm on top. Work out the total volume of the solid. Give your answer in terms of π and also to 1 decimal place.',
        kp: [
          ['finds cylinder volume = π × 4² × 10 = 160π cm³', ['160π', '160pi', '160π cm³']],
          ['finds hemisphere volume = 1/2 × 4/3 π × 4³ = 128π/3 cm³', ['128π/3', '128/3π', '(2/3)π × 64', '128π/3 cm³']],
          ['adds to get 608π/3 ≈ 636.7 cm³', ['608π/3', '608/3π', '636.7', '636.70']]
        ],
        min: 2,
        model: 'Cylinder volume = π × 4² × 10 = 160π cm³. Hemisphere volume = 1/2 × 4/3 π × 4³ = 128π/3 cm³. Total = 160π + 128π/3 = (480π + 128π)/3 = 608π/3 ≈ 636.7 cm³.',
        w: 'The mark scheme awards a mark for the cylinder volume, a mark for the hemisphere volume, and an accuracy mark for the total volume.',
        h: 'A hemisphere is half a sphere. Add its volume to the cylinder volume.'
      }
    },
    {
      id: 'similar-shapes-length-area-volume', sec: 'geometry', sp: '4.11', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Similar shapes: length, area and volume scale factors',
      summary: 'Use length scale factor k, area scale factor k² and volume scale factor k³ to connect similar shapes and solids.',
      teach: 'Two shapes are similar if one is an enlargement of the other. If corresponding lengths are in the ratio k, then areas are in the ratio k² and volumes are in the ratio k³. Find the length scale factor first by dividing a length on the image by the corresponding length on the original. To go from a length ratio to an area ratio, square it; to a volume ratio, cube it. To go backwards, take the square root of an area ratio or the cube root of a volume ratio. Keep ratios in the same order and check whether the question asks for small:large or large:small.',
      examples: [
        'Two similar triangles have corresponding sides 4 cm and 10 cm. The length scale factor is 10/4 = 2.5, so the area scale factor is 2.5² = 6.25. If the small triangle has area 12 cm², the large area is 12 × 6.25 = 75 cm².',
        'Two similar solids have heights 3 cm and 5 cm. The volume scale factor is (5/3)³ = 125/27. If the small volume is 54 cm³, the large volume is 54 × 125/27 = 250 cm³.',
        'Two similar shapes have surface areas in the ratio 16 : 25. The length ratio is 4 : 5, so the volume ratio is 4³ : 5³ = 64 : 125.',
        'A model is made to a scale of 1 : 50. A model area of 12 cm² represents an actual area of 12 × 50² = 30 000 cm² = 3 m². The volume ratio is 1 : 50³ = 1 : 125 000.'
      ],
      terms: [
        ['similar shapes', 'Shapes with the same angles and corresponding lengths in the same ratio.'],
        ['length scale factor', 'The ratio of a length on the image to the corresponding length on the original.'],
        ['area scale factor', 'The length scale factor squared; areas of similar shapes are in this ratio.'],
        ['volume scale factor', 'The length scale factor cubed; volumes of similar solids are in this ratio.']
      ],
      facts: [
        ['Two similar shapes have length scale factor 3. What is the area scale factor?', '9', 'Area scale factor = k² = 3² = 9.', 'Square the length scale factor.'],
        ['Two similar solids have volume scale factor 64. What is the length scale factor?', '4', 'k³ = 64, so k = ∛64 = 4.', 'Take the cube root.'],
        ['Two similar rectangles have widths 4 cm and 6 cm. Find the ratio of their areas.', '4:9;4to9;16:36', 'The width ratio is 4 : 6 = 2 : 3, so the area ratio is 2² : 3² = 4 : 9.', 'Square the simplified length ratio.'],
        ['Two similar solids have lengths in the ratio 2 : 3. What is the volume ratio?', '8:27;8to27', 'The volume ratio is 2³ : 3³ = 8 : 27.', 'Cube each part of the length ratio.']
      ],
      calcs: [
        ['Two similar triangles have corresponding sides 6 cm and 9 cm. The smaller triangle has area 20 cm². Find the area of the larger triangle in cm².', 45, 'Length scale factor = 9/6 = 1.5. Area factor = 1.5² = 2.25. Area = 20 × 2.25 = 45 cm².', 0.001, '45', 'Square the length scale factor.'],
        ['Two similar solids have heights 4 cm and 10 cm. The smaller volume is 32 cm³. Find the larger volume in cm³.', 500, 'Length scale factor = 10/4 = 2.5. Volume factor = 2.5³ = 15.625. Volume = 32 × 15.625 = 500 cm³.', 0.001, '500', 'Cube the length scale factor.']
      ],
      choice: ['A circle has radius 3 cm. A similar circle has radius 9 cm. By what factor is the area multiplied?', ['3', '6', '9', '27'], 2, 'The length scale factor is 9/3 = 3, so the area factor is 3² = 9.', 'Area uses the square of the length scale factor.'],
      reteach: 'Find k from corresponding lengths. Square k for areas and cube k for volumes. If you are given areas, take the square root to return to lengths; for volumes, take the cube root.',
      written: {
        p: 'Two similar solid cylinders have heights 6 cm and 15 cm. The smaller cylinder has volume 40 cm³. Work out the volume of the larger cylinder and the ratio of the curved surface area of the smaller cylinder to the curved surface area of the larger cylinder.',
        kp: [
          ['finds length scale factor 15/6 = 2.5', ['2.5', '15/6', '5/2']],
          ['cubes it to get volume factor 15.625 and volume 625 cm³', ['15.625', '625', '625 cm³']],
          ['squares 2.5 to get area ratio 4 : 25 (or 1 : 6.25)', ['4:25', '4 to 25', '4 : 25', '1 : 6.25', '6.25']]
        ],
        min: 2,
        model: 'Length scale factor = 15/6 = 2.5. Volume scale factor = 2.5³ = 15.625, so larger volume = 40 × 15.625 = 625 cm³. Area scale factor = 2.5² = 6.25, so smaller : larger curved surface area = 1 : 6.25 = 4 : 25.',
        w: 'The mark scheme awards a mark for the length scale factor, a mark for 625 cm³, and a mark for the area ratio 4 : 25.',
        h: 'Cube the length scale factor for volume and square it for surface area. Write the area ratio in the same order as the sides.'
      }
    },
    {
      id: 'similarity-problem-solving', sec: 'geometry', sp: '4.11', diff: 'stretch', higherOnly: false, rich: false,
      title: 'Similarity problem solving: nested triangles, shadows and proofs',
      summary: 'Prove triangles similar using AA and use corresponding sides to find missing lengths in diagrams and real contexts.',
      teach: 'Two triangles are similar if their corresponding angles are equal (AA). Equal angles can come from parallel lines (corresponding or alternate angles), a shared angle, or right angles. Once triangles are similar, write the vertices in matching order and form a proportion between corresponding sides. In nested triangles with parallel lines, the small triangle is similar to the whole triangle, so use the ratio of a small side to the whole corresponding side. For shadows, the sun makes the same angle with the ground, so the person and shadow triangle is similar to the tree and shadow triangle. Always state the reason for similarity.',
      examples: [
        'In triangle ABC, D lies on AB and E lies on AC with DE parallel to BC. Triangle ADE is similar to triangle ABC (AA: angle A shared, corresponding angles equal). If AD = 4 cm, AB = 10 cm and DE = 5 cm, then BC = 5 × 10/4 = 12.5 cm.',
        'A 2 m vertical pole casts a 3 m shadow. At the same time a tree casts a 12 m shadow. The triangles are similar, so tree height = 2 × 12/3 = 8 m.',
        'Triangles PQR and PXY share angle P, and QR is parallel to XY. If PQ = 6 cm, PX = 9 cm and QR = 4 cm, then XY = 4 × 9/6 = 6 cm.',
        'A map has scale 1 : 25 000. A length of 4 cm on the map is 4 × 25 000 = 100 000 cm = 1 km in real life. A map area of 6 cm² represents 6 × 25 000² cm² = 3.75 km².'
      ],
      terms: [
        ['AA similarity', 'If two angles of one triangle equal two angles of another, the triangles are similar.'],
        ['corresponding sides', 'Sides that occupy matching positions in similar shapes and are in the same ratio.'],
        ['nested triangles', 'A small triangle inside a larger triangle sharing a vertex and having parallel opposite sides.'],
        ['scale drawing', 'A drawing in which all lengths are in the same ratio to the real object.']
      ],
      facts: [
        ['What does having two pairs of equal corresponding angles prove about two triangles?', 'similar;they are similar;similar triangles', 'Two equal angles force the third pair to be equal too, so the triangles are similar (AA).', 'AA is the angle-angle similarity condition.'],
        ['A 2 m pole casts a 3 m shadow. At the same time a tree casts a 12 m shadow. Find the height of the tree.', '8;8 m', 'The triangles are similar, so height = 2 × 12/3 = 8 m.', 'Use corresponding sides: pole height/shadow = tree height/shadow.'],
        ['Triangles ABC and DEF are similar with AB = 4 cm, DE = 10 cm and BC = 6 cm. Find EF.', '15;15 cm', 'Scale factor from ABC to DEF is 10/4 = 2.5, so EF = 6 × 2.5 = 15 cm.', 'Multiply BC by the scale factor.'],
        ['Two triangles share one angle and both contain a right angle. Are they similar?', 'yes', 'They have two pairs of equal angles (the shared angle and the right angle), so they are similar by AA.', 'AA only needs two pairs of equal angles.']
      ],
      calcs: [
        ['A person 1.8 m tall casts a shadow 3 m long. At the same time a building casts a shadow 25 m long. Find the height of the building in metres.', 15, 'Similar triangles: height = 1.8 × 25/3 = 15 m.', 0.001, '15', 'Use person height/person shadow = building height/building shadow.'],
        ['Triangles ADE and ABC are similar with AD = 6 cm, AB = 9 cm and DE = 8 cm. Find BC in centimetres.', 12, 'Scale factor from ADE to ABC is 9/6 = 1.5, so BC = 8 × 1.5 = 12 cm.', 0.001, '12', 'Find the ratio of the corresponding whole sides first.']
      ],
      choice: ['Which condition is sufficient to prove two triangles are similar?', ['Two pairs of corresponding angles are equal', 'Two pairs of corresponding sides are equal', 'All three sides are equal', 'The areas are equal'], 0, 'AA similarity: if two angles of one triangle equal two corresponding angles of another, the triangles are similar.', 'Similarity is about shape, so angle equality is the quickest test.'],
      reteach: 'Identify two pairs of equal angles and name the reason (shared, parallel lines, or right angles). Then write corresponding sides in matching order and form a ratio.',
      written: {
        p: 'In triangle ABC, D lies on AB and E lies on AC. DE is parallel to BC, AD = 6 cm, DB = 4 cm and AE = 7.5 cm. Explain why triangle ADE is similar to triangle ABC, and work out the length of AC.',
        kp: [
          ['states angle A is shared and angle ADE = angle ABC (corresponding angles, DE parallel BC)', ['shared', 'corresponding angles', 'AA', 'parallel']],
          ['finds scale factor AB/AD = (6 + 4)/6 = 5/3', ['5/3', '10/6', '1.667', 'AB/AD']],
          ['finds AC = 7.5 × 5/3 = 12.5 cm', ['12.5', '12.5 cm', '25/2']]
        ],
        min: 3,
        model: 'Angle A is shared by both triangles. Because DE is parallel to BC, angle ADE = angle ABC (corresponding angles) and angle AED = angle ACB. So triangle ADE is similar to triangle ABC by AA. AB = 6 + 4 = 10 cm, so the scale factor is AB/AD = 10/6 = 5/3. Hence AC = AE × 5/3 = 7.5 × 5/3 = 12.5 cm.',
        w: 'The mark scheme awards a mark for a correct similarity reason, a mark for the scale factor 5/3, and an accuracy mark for AC = 12.5 cm.',
        h: 'Use AA similarity: one shared angle and a pair of corresponding angles from the parallel lines. Then scale AE up to AC.'
      }
    }
  ];
});
