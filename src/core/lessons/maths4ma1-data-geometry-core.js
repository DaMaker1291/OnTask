/* Edexcel IGCSE Mathematics A (4MA1) Higher course data: geometry core (4.1-4.7, 5.2). */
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
      id: 'angle-facts-parallel-lines', sec: 'geometry', sp: '4.1', diff: 'foundation', higherOnly: false,
      title: 'Angle facts and parallel lines',
      summary: 'Use angles at a point, on a straight line, in a triangle and between parallel lines.',
      teach: 'An angle is a measure of turn at a point. Angles on a straight line add to 180°, angles at a point add to 360° and vertically opposite angles are equal. In any triangle the three angles add to 180°. When a transversal cuts two parallel lines, corresponding angles are equal (F shape), alternate angles are equal (Z shape) and co-interior angles add to 180° (C shape). Always give the angle reason in your working.',
      examples: [
        'A transversal cuts two parallel lines. One obtuse angle is 112°. Step 1 the corresponding angle is 112° (F shape). Step 2 the co-interior angle is 180° − 112° = 68° (C shape).',
        'On a straight line the angles are 4x, 3x and 2x. Step 1 write 4x + 3x + 2x = 180. Step 2 9x = 180, so x = 20. Step 3 the angles are 80°, 60° and 40°.'
      ],
      terms: [
        ['vertically opposite angles', 'Angles opposite each other where two straight lines cross; they are equal.'],
        ['corresponding angles', 'Angles in matching positions on the same side of a transversal cutting parallel lines; they are equal.'],
        ['alternate angles', 'Angles on opposite sides of a transversal between parallel lines, forming a Z shape; they are equal.'],
        ['co-interior angles', 'Angles on the same side between parallel lines, forming a C shape; they add to 180°.'],
      ],
      facts: [
        ['Angles on a straight line add to how many degrees?', '180;180°', 'A straight line is a half turn, so the angles on it add to 180°.', 'Think of half a full turn.'],
        ['A transversal cuts two parallel lines. One angle is 73°. What is its corresponding angle?', '73;73°', 'Corresponding angles are equal, so the matching angle is 73°.', 'Look for the F shape.'],
        ['Alternate angles between two parallel lines are always what?', 'equal;the same', 'Alternate angles form a Z shape and are equal.', 'Look at the Z shape.'],
        ['Co-interior angles between parallel lines add to how many degrees?', '180;180°', 'Co-interior angles form a C shape and are supplementary, adding to 180°.', 'The C shape gives a straight-line total.'],
      ],
      calcs: [
        ['Angles on a straight line are 4x, 3x and 2x. Find the value of x.', 20, '4x + 3x + 2x = 9x = 180, so x = 20.', 0.0001, '20', 'Add the expressions and set the total to 180.'],
        ['A triangle has angles 52° and 71°. Find the third angle in degrees.', 57, '180° − 52° − 71° = 57°.', 0.0001, '57', 'The three angles add to 180°.'],
      ],
      choice: ['A transversal cuts two parallel lines. Which pair of angles is always equal?', ['corresponding angles', 'co-interior angles', 'angles on a straight line together', 'vertical angles only'], 0, 'Corresponding angles are equal when the lines are parallel. Co-interior angles add to 180°.', 'Look for the matching positions in the F shape.'],
      written: {
        p: 'Explain why co-interior angles add to 180° when two parallel lines are cut by a transversal.',
        kp: [
          ['corresponding angles are equal', ['corresponding angles', 'corresponding', 'equal']],
          ['angles on a straight line add to 180°', ['straight line', '180', 'supplementary']],
          ['replace the corresponding angle to show the co-interior pair adds to 180°', ['co-interior', 'replace', '180', 'same side']],
        ],
        min: 2,
        model: 'The corresponding angle is equal to the angle at the other intersection. Those two angles lie on a straight line, so they add to 180°. Replacing the corresponding angle shows the co-interior angles add to 180°.',
        w: 'Use the F angle to move an angle to the parallel intersection, then use the straight line total.',
        h: 'Draw the two parallel lines and a transversal, mark the F angle, then look at the straight line at the second intersection.',
      },
    },
    {
      id: 'triangle-angle-properties', sec: 'geometry', sp: '4.1', diff: 'foundation', higherOnly: false,
      title: 'Triangle angle properties',
      summary: 'Use angle sums in triangles, isosceles and equilateral triangles, and the exterior angle theorem.',
      teach: 'The angles inside any triangle add to 180°. An isosceles triangle has two equal sides and two equal base angles. An equilateral triangle has three equal sides and three equal angles of 60°. The exterior angle of a triangle is formed by extending one side; it is equal to the sum of the two opposite interior angles. This follows because the exterior angle and the adjacent interior angle add to 180°, just like the three interior angles.',
      examples: [
        'An isosceles triangle has base angles of 58° each. Step 1 the base angles total 58° + 58° = 116°. Step 2 the apex angle is 180° − 116° = 64°.',
        'A triangle has angles 3x, 2x and x. Step 1 3x + 2x + x = 6x = 180. Step 2 x = 30, so the angles are 90°, 60° and 30°.'
      ],
      terms: [
        ['isosceles triangle', 'A triangle with two equal sides and two equal base angles.'],
        ['equilateral triangle', 'A triangle with all three sides equal and all three angles equal to 60°.'],
        ['exterior angle', 'The angle between one side of a triangle and the extension of an adjacent side.'],
        ['scalene triangle', 'A triangle whose three sides and three angles are all different.'],
      ],
      facts: [
        ['The two base angles of an isosceles triangle are 58° each. Find the third angle.', '64;64°', '180° − 58° − 58° = 64°.', 'Subtract the two equal base angles from 180°.'],
        ['What is the size of each angle in an equilateral triangle?', '60;60°', '180° ÷ 3 = 60°.', 'All three angles are equal.'],
        ['An exterior angle of a triangle equals the sum of which two angles?', 'the two opposite interior angles;opposite interior angles', 'The exterior angle equals the sum of the two interior angles that are not adjacent to it.', 'Look at the two angles opposite the exterior angle.'],
        ['A triangle has angles 90° and 35°. Find the third angle.', '55;55°', '180° − 90° − 35° = 55°.', 'The three angles add to 180°.'],
      ],
      calcs: [
        ['In triangle ABC, angle A = 3x, angle B = 2x and angle C = x. Find x.', 30, '3x + 2x + x = 6x = 180, so x = 30.', 0.0001, '30', 'Set the sum of the three expressions equal to 180.'],
        ['An exterior angle of a triangle is 125°. One opposite interior angle is 47°. Find the other opposite interior angle in degrees.', 78, '125° − 47° = 78°.', 0.0001, '78', 'The exterior angle equals the sum of the two opposite interior angles.'],
      ],
      choice: ['An isosceles triangle has base angles of 72° each. What is the apex angle?', ['36°', '72°', '108°', '144°'], 0, '180° − 72° − 72° = 36°.', 'The two base angles are equal, so subtract both from 180°.'],
      written: {
        p: 'Explain how to find an exterior angle of a triangle from the two opposite interior angles.',
        kp: [
          ['the exterior angle equals the sum of the two opposite interior angles', ['sum', 'opposite interior', 'exterior angle']],
          ['the exterior angle and adjacent interior angle add to 180° on a straight line', ['straight line', '180', 'adjacent']],
          ['the three interior angles also add to 180°, which gives the result', ['interior angles', '180', 'triangle']],
        ],
        min: 2,
        model: 'The exterior angle and the adjacent interior angle lie on a straight line, so they add to 180°. The three interior angles also add to 180°. Therefore the exterior angle equals the sum of the two opposite interior angles. For example, opposite angles 47° and 78° give an exterior angle of 125°.',
        w: 'Both the exterior angle and the two opposite interior angles are linked through the 180° triangle total.',
        h: 'Write the straight-line equation and the triangle equation, then compare them.',
      },
    },
    {
      id: 'polygon-angles', sec: 'geometry', sp: '4.2', diff: 'core', higherOnly: false,
      title: 'Interior and exterior angles of polygons',
      summary: 'Find interior angle sums, exterior angle sums and angles in regular polygons.',
      teach: 'A polygon with n sides can be split into n − 2 triangles drawn from one vertex, so its interior angles add to (n − 2) × 180°. The exterior angles of any convex polygon add to 360°, because each exterior angle is the turn made at a corner and one full turn is 360°. For a regular polygon all interior angles are equal and all exterior angles are equal: each exterior angle is 360°/n and each interior angle is 180° − 360°/n.',
      examples: [
        'Find the interior angle sum of a heptagon (7 sides). Step 1 n − 2 = 5. Step 2 5 × 180° = 900°.',
        'Find each exterior angle of a regular 12-sided polygon. Step 1 360° ÷ 12 = 30°. Step 2 each interior angle is 180° − 30° = 150°.'
      ],
      terms: [
        ['polygon', 'A closed plane shape with straight sides.'],
        ['regular polygon', 'A polygon with all sides equal and all interior angles equal.'],
        ['interior angle', 'An angle inside a polygon at a vertex.'],
        ['exterior angle', 'The angle between one side of a polygon and the extension of the next side; the exterior angles add to 360°.'],
      ],
      facts: [
        ['What is the sum of the interior angles of a pentagon?', '540;540°', '(5 − 2) × 180° = 3 × 180° = 540°.', 'Split the pentagon into triangles.'],
        ['What is the sum of the exterior angles of any convex polygon?', '360;360°', 'The exterior angles make one full turn, so they add to 360°.', 'Think of walking all the way round the polygon.'],
        ['What is each exterior angle of a regular 10-sided polygon?', '36;36°', '360° ÷ 10 = 36°.', 'Divide 360° by the number of sides.'],
        ['What is each interior angle of a regular hexagon?', '120;120°', '360° ÷ 6 = 60°, so each interior angle is 180° − 60° = 120°.', 'Find the exterior angle first, then subtract from 180°.'],
      ],
      calcs: [
        ['Find the size of one interior angle of a regular 15-sided polygon, in degrees.', 156, 'Exterior angle = 360° ÷ 15 = 24°, so interior angle = 180° − 24° = 156°.', 0.0001, '156', 'Find the exterior angle first.'],
        ['A regular polygon has each exterior angle equal to 18°. How many sides does it have?', 20, '360° ÷ 18° = 20 sides.', 0.0001, '20', 'The exterior angles add to 360°.'],
      ],
      choice: ['The interior angle of a regular polygon is 150°. How many sides does the polygon have?', ['12', '10', '15', '8'], 0, 'Exterior angle = 180° − 150° = 30°, and 360° ÷ 30° = 12 sides.', 'Find the exterior angle first, then divide 360° by it.'],
      written: {
        p: 'Explain why the interior angles of an n-sided polygon add to (n − 2) × 180°.',
        kp: [
          ['draw diagonals from one vertex to split the polygon into triangles', ['triangles', 'split', 'one vertex', 'diagonals']],
          ['an n-sided polygon splits into n − 2 triangles', ['n - 2', 'n − 2', 'n-2', 'n − 2 triangles']],
          ['each triangle has angles adding to 180°', ['180', 'triangle']],
        ],
        min: 2,
        model: 'From one vertex draw diagonals to split the polygon into triangles. An n-sided polygon splits into n − 2 triangles. Each triangle has angles adding to 180°, so the total is (n − 2) × 180°.',
        w: 'The interior angle sum is the number of triangles multiplied by 180°.',
        h: 'Start at one corner and draw all the diagonals from it.',
      },
    },
    {
      id: 'regular-polygons-problem-solving', sec: 'geometry', sp: '4.2', diff: 'core', higherOnly: false,
      title: 'Regular polygons and tessellation',
      summary: 'Work backwards from angles to find the number of sides, and test whether regular polygons tessellate.',
      teach: 'For a regular n-sided polygon, each exterior angle is 360°/n and each interior angle is 180° − 360°/n. You can work backwards: given an exterior angle e, the number of sides is 360/e; given an interior angle i, first find the exterior angle 180° − i. A shape tessellates if copies fit together without gaps or overlaps. At any vertex the angles that meet must add to 360°, so a regular polygon tessellates on its own only when its interior angle divides 360° exactly.',
      examples: [
        'A regular polygon has an interior angle of 162°. Step 1 exterior angle = 180° − 162° = 18°. Step 2 number of sides = 360° ÷ 18° = 20.',
        'Can a regular octagon tessellate on its own? Step 1 each interior angle = 180° − 360°/8 = 135°. Step 2 360° ÷ 135° = 2.66..., not a whole number, so three would overlap and two leave a gap. No.'
      ],
      terms: [
        ['tessellation', 'A pattern of shapes that fit together with no gaps or overlaps.'],
        ['convex polygon', 'A polygon whose interior angles are all less than 180°.'],
        ['vertex', 'A corner point where two sides of a polygon meet.'],
        ['angular gap', 'The space left at a point when the angles meeting there total less than 360°.'],
      ],
      facts: [
        ['Each exterior angle of a regular polygon is 24°. How many sides does it have?', '15', '360° ÷ 24° = 15 sides.', '360 divided by the exterior angle.'],
        ['Can a regular pentagon tessellate on its own? Answer yes or no.', 'no', 'Each interior angle is 108°, and 360 ÷ 108 is not a whole number, so copies cannot meet exactly.', 'Check whether 108 divides 360.'],
        ['A regular polygon has 9 sides. What is each exterior angle?', '40;40°', '360° ÷ 9 = 40°.', 'Divide 360° by 9.'],
        ['Each interior angle of a regular polygon is 165°. How many sides does it have?', '24', 'Exterior angle = 180° − 165° = 15°, and 360° ÷ 15° = 24.', 'Find the exterior angle first.'],
      ],
      calcs: [
        ['A regular polygon has each interior angle equal to 162°. Find its number of sides.', 20, 'Exterior = 180° − 162° = 18°; 360° ÷ 18° = 20 sides.', 0.0001, '20', 'Subtract the interior angle from 180° to get the exterior angle.'],
        ['Three regular hexagons meet at a point. Find the sum of the three interior angles at that point, in degrees.', 360, 'Each interior angle is 120°, so 3 × 120° = 360°.', 0.0001, '360', 'Find one interior angle of a regular hexagon, then multiply by 3.'],
      ],
      choice: ['A regular polygon has 12 sides. What is each interior angle?', ['150°', '120°', '144°', '135°'], 0, 'Exterior = 360° ÷ 12 = 30°, so interior = 180° − 30° = 150°.', 'Find the exterior angle first.'],
      written: {
        p: 'Explain whether a regular octagon can tessellate on its own. Show your reasoning.',
        kp: [
          ['each interior angle of a regular octagon is 135°', ['135', 'interior angle']],
          ['360° is not a whole-number multiple of 135°', ['360', 'not a whole', '2.66', '2.67', 'does not divide']],
          ['so copies leave gaps or overlap and it cannot tessellate', ['gap', 'overlap', 'cannot tessellate', 'no']],
        ],
        min: 2,
        model: 'Each interior angle of a regular octagon is 135°. At a vertex, 360° ÷ 135° = 2.67, which is not a whole number. Two octagons leave a gap and three overlap, so a regular octagon cannot tessellate on its own.',
        w: 'Tessellation requires the angles meeting at each vertex to total exactly 360°.',
        h: 'Calculate 180° − 360°/8, then see whether that angle divides 360°.',
      },
    },
    {
      id: 'symmetry-line-rotational', sec: 'geometry', sp: '4.3', diff: 'foundation', higherOnly: false,
      title: 'Line and rotational symmetry',
      summary: 'Count lines of symmetry and the order of rotational symmetry of plane shapes.',
      teach: 'A line of symmetry is a mirror line that folds a shape onto itself. Rotational symmetry means a shape looks the same after a turn less than 360° about its centre. The order of rotational symmetry is the number of positions in which the shape looks the same during one full turn; for example a square has order 4, and the smallest matching turn is 360° ÷ 4 = 90°. A regular n-sided polygon has n lines of symmetry and rotational symmetry of order n. A shape can have both types, one type, or neither.',
      examples: [
        'A square has 4 lines of symmetry: vertical, horizontal and the two diagonals. It fits onto itself 4 times in a full turn about its centre, so its rotational symmetry order is 4.',
        'A kite has one line of symmetry along its long diagonal. It fits onto itself only once in a full turn, so its rotational symmetry order is 1.'
      ],
      terms: [
        ['line of symmetry', 'A mirror line that reflects a shape exactly onto itself.'],
        ['rotational symmetry', 'A shape has rotational symmetry if it looks the same after a turn of less than 360° about a centre.'],
        ['order of rotational symmetry', 'The number of matching positions in one full 360° turn about the centre.'],
        ['plane shape', 'A flat two-dimensional shape that lies in a plane.'],
      ],
      facts: [
        ['How many lines of symmetry does an equilateral triangle have?', '3', 'An equilateral triangle has one line through each vertex and the midpoint of the opposite side, so 3 lines.', 'One line from each corner.'],
        ['What is the order of rotational symmetry of a square?', '4', 'A square matches itself at 90°, 180°, 270° and 360°, so the order is 4.', 'Count the quarter turns.'],
        ['How many lines of symmetry does a kite have?', '1', 'A kite has one line along its long diagonal.', 'Think of folding a kite along its longer diagonal.'],
        ['What is the order of rotational symmetry of a parallelogram that is not a rectangle?', '2', 'It matches itself after a half turn and a full turn, so the order is 2.', 'A half turn maps it onto itself.'],
      ],
      calcs: [
        ['How many lines of symmetry does a regular 12-sided polygon have?', 12, 'A regular n-sided polygon has n lines of symmetry, so 12.', 0.0001, '12', 'The number of lines equals the number of sides.'],
        ['Through what smallest angle, in degrees, must a regular hexagon be rotated about its centre to look the same?', 60, '360° ÷ 6 = 60°.', 0.0001, '60°', 'Divide 360° by the rotational order, which is 6.'],
      ],
      choice: ['Which shape has rotational symmetry of order 1 only?', ['scalene triangle', 'square', 'rectangle', 'regular hexagon'], 0, 'A scalene triangle only looks the same after a full 360° turn, so its order is 1. The others have order 2 or more.', 'Order 1 means no turn smaller than 360° works.'],
      written: {
        p: 'Explain the difference between line symmetry and rotational symmetry, using a rectangle as an example.',
        kp: [
          ['line symmetry is a reflection in a mirror line', ['reflection', 'mirror line', 'line symmetry']],
          ['rotational symmetry is a turn about a centre', ['turn', 'rotate', 'rotation', 'centre']],
          ['a rectangle has 2 lines of symmetry and rotational symmetry of order 2', ['2 lines', 'two lines', 'order 2', 'order of 2', '180']],
        ],
        min: 2,
        model: 'A shape with line symmetry can be reflected in a mirror line onto itself. Rotational symmetry means a shape matches itself after a turn about a centre. A rectangle has 2 lines of symmetry (through the midpoints of opposite sides) and rotational symmetry of order 2, matching after a 180° turn.',
        w: 'Line symmetry is a fold or reflection; rotational symmetry is a turn.',
        h: 'Say what operation each symmetry uses, then count them for a rectangle.',
      },
    },
    {
      id: 'units-and-compound-measures', sec: 'geometry', sp: '4.4', diff: 'foundation', higherOnly: false,
      title: 'Units and compound measures',
      summary: 'Convert metric and common imperial units, and use speed, density and pressure formulae.',
      teach: 'Metric conversions you need: 1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 tonne = 1000 kg, 1 litre = 1000 cm³ and 1 m³ = 1 000 000 cm³. Useful approximate imperial conversions are 1 inch = 2.54 cm, 1 mile = 1.6 km, 1 kg = 2.2 lb and 1 gallon = 4.5 litres. A compound measure combines two amounts, such as speed = distance ÷ time, density = mass ÷ volume and pressure = force ÷ area. Watch the units in the question and convert before calculating if they do not match.',
      examples: [
        'A car travels 150 km in 2.5 hours. Step 1 speed = distance ÷ time. Step 2 speed = 150 ÷ 2.5 = 60 km/h.',
        'Convert 72 km/h to m/s. Step 1 72 km = 72 000 m. Step 2 1 hour = 3600 s. Step 3 72 000 ÷ 3600 = 20 m/s.'
      ],
      terms: [
        ['compound measure', 'A measure made from two other measures, such as speed, density or pressure.'],
        ['speed', 'Distance travelled per unit of time, calculated as distance ÷ time.'],
        ['density', 'Mass per unit of volume, calculated as mass ÷ volume.'],
        ['pressure', 'Force per unit of area, calculated as force ÷ area.'],
      ],
      facts: [
        ['How many centimetres are in 2.5 metres?', '250;250 cm', '2.5 × 100 = 250 cm.', 'Multiply metres by 100.'],
        ['What is the formula for speed?', 'distance / time;distance ÷ time;speed = distance / time;distance/time', 'Speed is distance divided by time.', 'Think of km per hour.'],
        ['How many cubic centimetres are in 1 litre?', '1000;1000 cm³;1000 cm3', '1 litre = 1000 cm³.', 'A 10 cm cube holds one litre.'],
        ['What is the formula for density?', 'mass / volume;mass ÷ volume;density = mass / volume;mass/volume', 'Density is mass divided by volume.', 'Think of grams per cm³.'],
      ],
      calcs: [
        ['A car travels 150 km in 2.5 hours. Find its average speed in km/h.', 60, 'Speed = 150 ÷ 2.5 = 60 km/h.', 0.0001, '60', 'Divide the distance by the time.'],
        ['A metal block has mass 540 g and volume 200 cm³. Find its density in g/cm³.', 2.7, 'Density = 540 ÷ 200 = 2.7 g/cm³.', 0.005, '2.7', 'Divide mass by volume.'],
      ],
      choice: ['A tap fills a 12-litre bucket in 4 minutes. What is the flow rate?', ['3 litres per minute', '48 litres per minute', '16 litres per minute', '0.33 litres per minute'], 0, 'Flow rate = 12 ÷ 4 = 3 litres per minute.', 'Divide the volume by the time.'],
      written: {
        p: 'Explain how to convert a speed of 72 km/h into metres per second.',
        kp: [
          ['multiply by 1000 to convert kilometres to metres', ['1000', 'kilometres to metres', 'km to m']],
          ['divide by 3600 to convert hours to seconds', ['3600', 'hours to seconds', 'hour to second']],
          ['calculate 72 000 ÷ 3600 = 20 m/s', ['20', '72000', '72 000']],
        ],
        min: 2,
        model: 'Convert 72 km into metres by multiplying by 1000: 72 000 m. Convert 1 hour into seconds: 3600 s. Divide 72 000 by 3600 to get 20 m/s.',
        w: 'One kilometre is 1000 metres and one hour is 3600 seconds.',
        h: 'Change the top unit first, then the bottom unit.',
      },
    },
    {
      id: 'constructions-and-loci', sec: 'geometry', sp: '4.5', diff: 'core', higherOnly: false,
      title: 'Constructions and loci',
      summary: 'Use ruler and compass constructions and describe the locus of points satisfying a condition.',
      teach: 'A locus is the set of all points that satisfy a given rule. The locus of points at a fixed distance r from a point P is a circle with centre P and radius r. The locus of points equidistant from two points A and B is the perpendicular bisector of AB. The locus of points equidistant from two intersecting lines is the pair of angle bisectors. The locus of points at a fixed distance from a straight line segment consists of two parallel line segments joined by semicircles at the ends. Constructions use compass arcs and must be left visible; do not erase your construction lines.',
      examples: [
        'Construct the perpendicular bisector of AB. Step 1 open the compasses to more than half of AB. Step 2 draw arcs from A and from B on both sides of AB. Step 3 join the two arc intersections; the line is the perpendicular bisector of AB.',
        'Point P is 5 cm from O. The locus of points 5 cm from O is a circle of radius 5 cm, so its circumference is 2 × π × 5 ≈ 31.4 cm.'
      ],
      terms: [
        ['locus', 'The set of all points that satisfy a given condition.'],
        ['perpendicular bisector', 'A line at 90° to a line segment that passes through its midpoint; it is equidistant from both endpoints.'],
        ['angle bisector', 'A line that divides an angle into two equal angles; every point on it is equidistant from the two sides of the angle.'],
        ['equidistant', 'At exactly the same distance from two or more points, lines or objects.'],
      ],
      facts: [
        ['What is the locus of points equidistant from two fixed points A and B?', 'the perpendicular bisector of AB;perpendicular bisector', 'Every point on the perpendicular bisector of AB is the same distance from A and B.', 'Think of folding A onto B.'],
        ['What is the locus of points at a fixed distance r from a fixed point P?', 'a circle with centre P and radius r;a circle', 'A fixed distance from one point traces a circle around that point.', 'Picture a compass drawing round P.'],
        ['Which construction gives the locus of points equidistant from two intersecting lines?', 'the angle bisector;angle bisector;the pair of angle bisectors', 'Points on the angle bisector are the same distance from both lines.', 'The locus bisects the angle where the lines meet.'],
        ['What is the locus of points at distance d from a straight line segment?', 'two parallel line segments joined by semicircles at the ends;two parallel lines and semicircles at the ends;parallel lines with semicircles at each end', 'Offset the segment on both sides and close the ends with semicircles around the endpoints.', 'Think of a running track around a straight segment.'],
      ],
      calcs: [
        ['A point P is 5 cm from O. Find the circumference of the locus of points at distance 5 cm from O, in cm, to 1 decimal place.', 31.4, 'Circumference = 2πr = 2 × π × 5 = 31.4 cm (to 1 d.p.).', 0.05, '31.4', 'Use 2πr with radius 5.'],
        ['A locus is a circle of radius 7 cm. Find the area enclosed, in cm², to 1 decimal place.', 153.9, 'Area = πr² = π × 7² = 153.9 cm² (to 1 d.p.).', 0.05, '153.9', 'Use πr² with radius 7.'],
      ],
      choice: ['Which construction produces the locus of points equidistant from A and B?', ['the perpendicular bisector of AB', 'the angle bisector at A', 'a circle with centre A and radius AB', 'a line through A parallel to AB'], 0, 'Points equidistant from A and B lie on the perpendicular bisector of AB.', 'Which line is a mirror line mapping A onto B?'],
      written: {
        p: 'Describe how to construct the perpendicular bisector of a line segment AB using a ruler and compasses.',
        kp: [
          ['open the compasses to more than half the length of AB', ['more than half', 'open the compasses', 'radius greater than half']],
          ['draw arcs centred at A and at B on both sides of AB', ['arcs', 'centred at A', 'from A and B', 'both sides']],
          ['join the two points where the arcs intersect', ['join', 'intersect', 'intersection', 'line through']],
        ],
        min: 2,
        model: 'Open the compasses to more than half the length of AB. Keeping the same radius, draw arcs centred at A and at B on both sides of AB. Join the two points where the arcs intersect. The joining line is the perpendicular bisector of AB.',
        w: 'Equal arcs from A and B locate points that are equidistant from both endpoints.',
        h: 'Mention the compass opening, the arcs from both ends, and joining the intersections.',
      },
    },
    {
      id: 'circle-theorems-angles', sec: 'geometry', sp: '4.6', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Circle theorems: angles at the centre and circumference',
      summary: 'Use the angle at the centre theorem, the semicircle theorem and the equal angles in the same segment theorem.',
      teach: 'A circle theorem is a fact that is true for every circle, provided the points lie on the circumference and the lines are straight chords. The angle at the centre of a circle is twice the angle at the circumference standing on the same arc. An angle in a semicircle is 90°, because the diameter subtends a straight angle of 180° at the centre and 180° ÷ 2 = 90°. Angles in the same segment are equal: angles at the circumference standing on the same chord and on the same side of it are equal. Always mark the arc or chord that the angles subtend, then quote the theorem as your reason.',
      examples: [
        'O is the centre of a circle. Angle AOB at the centre is 130°. C is on the major arc AB. Find angle ACB. Angle at centre = 2 × angle at circumference, so ACB = 130° ÷ 2 = 65°.',
        'AB is a diameter of a circle and C lies on the circumference. Angle CAB = 32°. Find angle ABC. Angle ACB = 90° (angle in a semicircle). Then ABC = 180° − 90° − 32° = 58°.',
        'A, B, C and D lie on a circle. Angle ADB = 41° and angle ACB = x lie on the same side of chord AB. Angles in the same segment are equal, so x = 41°.',
        'The reflex angle AOB at the centre is 250°, where A and B lie on the circle. C lies on the minor arc AB. The angle ACB stands on the major arc AB, the same arc as the reflex angle AOB. So ACB = 250° ÷ 2 = 125°.'
      ],
      analogy: 'Think of the angle at the centre as a wide spotlight from the middle of a round room, and the angle at the circumference as the same beam squeezed to half its width when it reaches the wall.',
      formal: 'Step 1 mark the centre O and identify the arc or chord shared by the angles. Step 2 decide whether the known angle is at the centre (twice the circumference angle) or at the circumference (half the centre angle). Step 3 if a diameter is involved, use 90° for the angle in a semicircle. Step 4 if two circumference angles stand on the same chord on the same side, set them equal. Step 5 quote the full theorem as the reason.',
      faded: {
        prompt: 'Complete the last step to find the angle at the circumference.',
        steps: [
          'The angle at the centre and the angle at the circumference stand on the same arc.',
          'The angle at the centre is twice the angle at the circumference.',
          'So angle at circumference = 118° ÷ 2 = ?',
        ],
        answer: '59',
        accept: ['59', '59°'],
        hint: 'Halve the angle at the centre.',
        why: 'Angle at centre = 2 × angle at circumference, so divide by 2.',
      },
      misconception: 'maths-circle-theorem',
      reteach: 'Identify which arc each angle stands on. If one angle is at the centre O and the other is on the circle standing on the same arc, the centre angle is double the circumference angle. If a diameter makes the angle, use 90°. If two angles stand on the same chord on the same side, they are equal.',
      teachBack: [
        'The angle at the centre equals twice the angle at the circumference standing on the same arc.',
        'An angle in a semicircle is 90 degrees because the diameter subtends 180 degrees at the centre.',
        'Angles in the same segment are equal because they stand on the same chord and arc on the same side.',
      ],
      terms: [
        ['angle at the centre', 'An angle with its vertex at the centre of a circle, formed by two radii.'],
        ['angle at the circumference', 'An angle with its vertex on the circle, formed by two chords.'],
        ['angle in a semicircle', 'An angle at the circumference subtended by a diameter; it is always 90°.'],
        ['angles in the same segment', 'Angles at the circumference standing on the same chord on the same side; they are equal.'],
      ],
      facts: [
        ['The angle at the centre is 128°. What is the angle at the circumference on the same arc?', '64;64°', 'Angle at circumference = 128° ÷ 2 = 64°.', 'Halve the centre angle.'],
        ['AB is a diameter and C lies on the circle. What is angle ACB?', '90;90°', 'The angle in a semicircle is 90°.', 'A diameter subtends a right angle at the circumference.'],
        ['Two angles in the same segment are always what?', 'equal;the same', 'Angles standing on the same chord on the same side are equal.', 'They stand on the same chord and arc.'],
        ['An angle at the circumference is 37°. What is the angle at the centre on the same arc?', '74;74°', 'Angle at centre = 2 × 37° = 74°.', 'Double the circumference angle.'],
      ],
      calcs: [
        ['An angle at the circumference is 43°. Find the angle at the centre on the same arc, in degrees.', 86, 'Angle at centre = 2 × 43° = 86°.', 0.0001, '86', 'Double the angle at the circumference.'],
        ['AB is a diameter of a circle and C lies on the circle. Angle CAB = 28°. Find angle CBA in degrees.', 62, 'Angle ACB = 90° (angle in a semicircle), so CBA = 180° − 90° − 28° = 62°.', 0.0001, '62', 'Use the 90° angle in the semicircle, then the triangle angle sum.'],
      ],
      choice: ['O is the centre of a circle. Angle AOB = 146°. C lies on the major arc AB. What is angle ACB?', ['73°', '146°', '292°', '107°'], 0, 'Angle at centre = 2 × angle at circumference, so ACB = 146° ÷ 2 = 73°.', 'The angle at C is standing on the same arc AB as the centre angle.'],
      written: {
        p: 'Explain how to find an angle at the circumference when the angle at the centre on the same arc is known. State the theorem and give an example.',
        kp: [
          ['the angle at the centre is twice the angle at the circumference on the same arc', ['twice', 'centre', 'circumference', 'same arc']],
          ['divide the angle at the centre by 2', ['divide', 'half', '÷ 2', '/ 2']],
          ['correct worked example, e.g. 130° gives 65°', ['65', '130', 'example']],
        ],
        min: 2,
        model: 'The angle at the centre is twice the angle at the circumference standing on the same arc. So divide the angle at the centre by 2. For example, if the angle at the centre is 130°, the angle at the circumference on the same arc is 130° ÷ 2 = 65°.',
        w: 'The theorem links a centre angle to a circumference angle on the same arc with a factor of 2.',
        h: 'Name the theorem, say what operation to do, and include one numerical example.',
      },
    },
    {
      id: 'circle-theorems-cyclic-quadrilaterals', sec: 'geometry', sp: '4.6', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Cyclic quadrilaterals and the alternate segment theorem',
      summary: 'Use opposite angles of a cyclic quadrilateral and the alternate segment theorem.',
      teach: 'A cyclic quadrilateral has all four vertices on a circle. Its opposite angles add to 180°, because each is half of the pair of angles at the centre that together make 360°. An exterior angle of a cyclic quadrilateral equals the opposite interior angle. The alternate segment theorem says that the angle between a tangent and a chord through the point of contact equals the angle in the alternate segment, which is the angle subtended by that chord at any point on the opposite side of the chord from the tangent. Identify the chord, the tangent-chord angle and the alternate segment carefully before using the theorem.',
      examples: [
        'ABCD is a cyclic quadrilateral. Angle A = 102°. Find angle C. Opposite angles of a cyclic quadrilateral add to 180°, so C = 180° − 102° = 78°.',
        'In cyclic quadrilateral ABCD, angle A = 3x and angle C = x. Opposite angles sum to 180°, so 4x = 180° and x = 45°. Angle C = 45°.',
        'PQ is a tangent to a circle at T and TR is a chord. The angle between the tangent and chord PTR is 58°. S lies in the alternate segment. Angle TSR = 58° by the alternate segment theorem.',
        'In cyclic quadrilateral ABCD, the side AD is extended beyond D. The exterior angle at D is 72°. This exterior angle equals the opposite interior angle B, so angle ABC = 72°.'
      ],
      analogy: 'Picture a cyclic quadrilateral as a four-cornered kite squeezed inside a hoop: opposite corners always use up exactly half a full turn between them, so they total 180°.',
      formal: 'Step 1 check whether all four vertices lie on the circle (cyclic). Step 2 for opposite angles use: opposite angles sum to 180°. Step 3 for an exterior angle use: exterior angle equals the opposite interior angle. Step 4 for a tangent-chord angle, locate the chord and the segment on the opposite side of that chord from the tangent; set the tangent-chord angle equal to the angle in that alternate segment. Step 5 always quote the theorem.',
      faded: {
        prompt: 'Complete the last step using the alternate segment theorem.',
        steps: [
          'XT is a tangent to the circle at T and TA is a chord.',
          'The angle between the tangent XT and the chord TA is 52°.',
          'C lies in the alternate segment, so angle TCA equals the tangent-chord angle = ?',
        ],
        answer: '52',
        accept: ['52', '52°'],
        hint: 'The alternate segment theorem makes these two angles equal.',
        why: 'The angle between a tangent and a chord equals the angle in the alternate segment.',
      },
      misconception: 'maths-circle-theorem',
      reteach: 'Check whether the four points lie on the circle. For a cyclic quadrilateral, opposite angles add to 180°. For a tangent and chord, find the angle between them at the point of contact and copy it to the angle in the opposite segment, standing on the same chord.',
      teachBack: [
        'Opposite angles of a cyclic quadrilateral add to 180 degrees.',
        'An exterior angle of a cyclic quadrilateral equals the opposite interior angle.',
        'The angle between a tangent and a chord equals the angle in the alternate segment on the other side of the chord.',
      ],
      terms: [
        ['cyclic quadrilateral', 'A quadrilateral whose four vertices all lie on the circumference of a circle.'],
        ['opposite angles', 'Angles at opposite vertices of a quadrilateral; in a cyclic quadrilateral they add to 180°.'],
        ['alternate segment theorem', 'The angle between a tangent and a chord equals the angle in the alternate segment on the opposite side of the chord.'],
        ['tangent', 'A straight line that touches a circle at exactly one point without crossing it.'],
      ],
      facts: [
        ['What do opposite angles of a cyclic quadrilateral add to?', '180;180°', 'Opposite angles of a cyclic quadrilateral sum to 180°.', 'They are supplementary.'],
        ['The angle between a tangent and a chord equals which angle?', 'the angle in the alternate segment;angle in the alternate segment', 'This is the alternate segment theorem.', 'Look on the other side of the chord.'],
        ['A cyclic quadrilateral has an angle of 113°. What is the opposite angle?', '67;67°', '180° − 113° = 67°.', 'Opposite angles add to 180°.'],
        ['A tangent and a chord meet at 64°. What is the angle in the alternate segment?', '64;64°', 'The alternate segment theorem makes the angles equal.', 'The two angles are equal.'],
      ],
      calcs: [
        ['In cyclic quadrilateral ABCD, angle A = 86°. Find angle C in degrees.', 94, 'Opposite angles add to 180°, so C = 180° − 86° = 94°.', 0.0001, '94', 'Subtract from 180°.'],
        ['The angle between a tangent and a chord is 71°. Find the angle in the alternate segment, in degrees.', 71, 'By the alternate segment theorem the angles are equal, so 71°.', 0.0001, '71', 'The tangent-chord angle equals the angle in the alternate segment.'],
      ],
      choice: ['ABCD is a cyclic quadrilateral. Angle A = 115°. What is angle C?', ['65°', '115°', '245°', '75°'], 0, 'Opposite angles of a cyclic quadrilateral add to 180°, so C = 180° − 115° = 65°.', 'A and C are opposite angles.'],
      written: {
        p: 'State the alternate segment theorem and explain how to identify the alternate segment.',
        kp: [
          ['the angle between a tangent and a chord equals the angle in the alternate segment', ['tangent', 'chord', 'alternate segment', 'equal']],
          ['identify the point of contact and the chord drawn from it', ['point of contact', 'chord', 'tangent point', 'touches']],
          ['the alternate segment lies on the opposite side of the chord from the tangent', ['opposite side', 'other side', 'alternate segment']],
        ],
        min: 2,
        model: 'The alternate segment theorem says the angle between a tangent and a chord through the point of contact equals the angle in the alternate segment. Find the point where the tangent touches the circle and the chord drawn from that point. The alternate segment is the part of the circle on the opposite side of the chord from the tangent, and angle TCA there equals the tangent-chord angle.',
        w: 'The theorem links a tangent-chord angle to an angle standing on the same chord on the other side.',
        h: 'Mention tangent, chord, point of contact and which side of the chord the alternate segment lies on.',
      },
    },
    {
      id: 'circle-theorems-tangents-chords', sec: 'geometry', sp: '4.6', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Circle theorems: tangents and chords',
      summary: 'Use tangent-radius perpendicularity, equal tangents from a point and the perpendicular bisector of a chord.',
      teach: 'Three tangent and chord facts are used constantly. First, a tangent to a circle is perpendicular to the radius at the point of contact, so the angle between them is 90°. Second, two tangents drawn from the same external point to a circle are equal in length; the triangles formed with the centre are congruent. Third, a line from the centre of a circle perpendicular to a chord bisects the chord: it cuts the chord into two equal halves. These facts create right-angled triangles, so Pythagoras theorem and trigonometry can then be used to find lengths and angles.',
      examples: [
        'PT is a tangent at T and OT is a radius. OT = 6 cm and OP = 10 cm. Angle OTP = 90°, so PT² = 10² − 6² = 64 and PT = 8 cm.',
        'TA and TB are two tangents from T to a circle. TA = 9 cm. Tangents from the same external point are equal, so TB = 9 cm.',
        'A chord AB is 16 cm long and is 6 cm from the centre O. The perpendicular from O bisects AB, so half the chord is 8 cm. Radius OA = √(8² + 6²) = √100 = 10 cm.',
        'The tangent at T meets radius OT at 90°. In right-angled triangle OTP, angle OPT = 35°. The remaining angle POT = 180° − 90° − 35° = 55°.'
      ],
      analogy: 'A tangent is like a straight wall just touching a rolling ball at one point: the radius to the touch point sticks out at exactly 90° to the wall, and that radius is the shortest line from the centre to the wall.',
      formal: 'Step 1 mark the centre O, the point of contact T and draw the radius OT. Step 2 write angle OTP = 90° (tangent is perpendicular to radius). Step 3 if two tangents leave one external point P, mark the tangent lengths equal and use congruent triangles or isosceles triangle properties. Step 4 for a chord AB, drop a perpendicular from O to meet AB at M; then AM = MB and triangle OMA is right-angled. Step 5 apply Pythagoras or angle sum in the right-angled triangle.',
      faded: {
        prompt: 'Complete the last step to find the tangent length.',
        steps: [
          'Radius OT is perpendicular to tangent PT, so triangle OTP is right-angled at T.',
          'Pythagoras: PT² = OP² − OT² = 5² − 3² = 25 − 9 = 16.',
          'PT = √16 = ?',
        ],
        answer: '4',
        accept: ['4', '4 cm'],
        hint: 'Find the positive square root of 16.',
        why: 'The tangent is perpendicular to the radius, so Pythagoras applies to triangle OTP.',
      },
      misconception: 'maths-circle-theorem',
      reteach: 'Look for the radius to the tangent point: it always makes 90° with the tangent. From an external point the two tangent lengths are equal. A perpendicular from the centre to a chord bisects the chord, creating a right-angled triangle with the radius as hypotenuse.',
      teachBack: [
        'A tangent is perpendicular to the radius at the point of contact.',
        'Two tangents drawn from the same external point to a circle are equal in length.',
        'A perpendicular from the centre of a circle to a chord bisects the chord.',
      ],
      terms: [
        ['tangent', 'A straight line touching a circle at exactly one point, perpendicular to the radius there.'],
        ['point of contact', 'The single point where a tangent touches the circle.'],
        ['chord', 'A straight line segment joining two points on the circumference of a circle.'],
        ['perpendicular bisector of a chord', 'A line through the midpoint of a chord at 90° to it; in a circle it passes through the centre.'],
      ],
      facts: [
        ['What is the angle between a tangent and the radius at the point of contact?', '90;90°', 'A tangent is perpendicular to the radius at the point of contact.', 'The angle is a right angle.'],
        ['Two tangents from the same external point to a circle are what?', 'equal in length;equal;same length', 'The tangent lengths from an external point are equal.', 'They form congruent triangles with the centre.'],
        ['A line from the centre of a circle perpendicular to a chord does what to the chord?', 'bisects it;bisects the chord;cuts it in half', 'The perpendicular from the centre bisects the chord.', 'It splits the chord into two equal parts.'],
        ['A chord of length 10 cm is bisected by a perpendicular from the centre. How long is each half?', '5;5 cm', '10 ÷ 2 = 5 cm.', 'Halve the chord length.'],
      ],
      calcs: [
        ['A tangent PT meets radius OT at T at 90°. OT = 6 cm and OP = 10 cm. Find PT in cm.', 8, 'PT² = 10² − 6² = 100 − 36 = 64, so PT = 8 cm.', 0.0001, '8', 'Use Pythagoras in the right-angled triangle OTP.'],
        ['A chord is 12 cm long. How far is each endpoint from the midpoint of the chord, in cm?', 6, 'A perpendicular from the centre bisects the chord, so each half is 12 ÷ 2 = 6 cm.', 0.0001, '6', 'The midpoint divides the chord into two equal halves.'],
      ],
      choice: ['From an external point P, tangents PA and PB touch a circle at A and B. PA = 7.5 cm. What is PB?', ['7.5 cm', '15 cm', '3.75 cm', 'It cannot be found'], 0, 'Tangents from the same external point are equal in length, so PB = PA = 7.5 cm.', 'Tangents from one external point are equal.'],
      written: {
        p: 'Prove that the perpendicular from the centre of a circle to a chord bisects the chord.',
        kp: [
          ['draw radii OA and OB and let the perpendicular from O meet AB at M', ['radii', 'OA', 'OB', 'perpendicular', 'M']],
          ['OA = OB because both are radii and OM is common; angles at M are 90°', ['radii', 'equal', 'common', '90']],
          ['triangles OMA and OMB are congruent by RHS, so AM = MB', ['congruent', 'RHS', 'AM = MB', 'AM=MB', 'bisects']],
        ],
        min: 3,
        model: 'Let O be the centre and let the perpendicular from O meet chord AB at M. Draw radii OA and OB. OA = OB because both are radii, OM is common, and angles OMA and OMB are both 90°. Triangles OMA and OMB are congruent by RHS, so AM = MB. Therefore the perpendicular bisects the chord.',
        w: 'Two right-angled triangles share OM and have equal hypotenuses (radii), so RHS congruence gives equal halves.',
        h: 'Draw the two radii and compare the two right-angled triangles.',
      },
    },
    {
      id: 'circle-theorem-problem-solving', sec: 'geometry', sp: '4.6', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Circle theorem problem solving and proof',
      summary: 'Combine circle theorems with isosceles triangles, angle sums and congruence in multi-step problems.',
      teach: 'Harder circle theorem questions rarely use just one theorem. You often need to combine a circle theorem with an isosceles triangle (two radii make equal sides and equal base angles), angles in a triangle adding to 180°, angles on a straight line or a congruence proof. Write one clear line for each angle you find and give the theorem or reason beside it. If a tangent and two radii are involved, remember the tangent-radius angle is 90° and the line from the external point to the centre bisects the angle between the two tangents.',
      examples: [
        'PA and PB are tangents to a circle and angle APB = 54°. PA = PB, so triangle APB is isosceles and angle PAB = (180° − 54°) ÷ 2 = 63°. Angle OAP = 90° (tangent-radius), so angle OAB = 90° − 63° = 27°.',
        'ABCD is cyclic. Angle ABD = 34°, angle DBC = 42° and angle BDC = 58°. In triangle BCD, angle BCD = 180° − 42° − 58° = 80°. Opposite angles of a cyclic quadrilateral add to 180°, so angle BAD = 100°.',
        'O is the centre and angle AOB = 110°. C lies on the major arc AB. Angle ACB = 110° ÷ 2 = 55° (angle at centre is twice angle at circumference). If D lies on the minor arc AB, ABCD is cyclic, so angle ADB = 180° − 55° = 125°.',
        'PA and PB are tangents from P. In triangles OAP and OBP: OA = OB (radii), PA = PB (equal tangents) and OP is common, so the triangles are congruent by SSS. Hence angle APO = angle BPO and OP bisects angle APB.'
      ],
      analogy: 'A circle theorem problem is a chain of clues: each theorem gives you one new angle or equal length, and that result becomes the starting clue for the next theorem.',
      formal: 'Step 1 mark every radius, tangent and cyclic quadrilateral in the diagram. Step 2 write the easiest known fact first: tangent-radius 90°, angle at centre = 2 × angle at circumference, angles in same segment, opposite cyclic angles sum to 180°, or alternate segment. Step 3 use isosceles triangles from equal radii and triangle angle sums to find missing angles. Step 4 for proofs, name the equal sides or angles and the congruence criterion (SSS, SAS, ASA or RHS). Step 5 give a reason for every line.',
      faded: {
        prompt: 'Complete the last step to find angle OAB.',
        steps: [
          'PA and PB are tangents from P, so PA = PB and triangle APB is isosceles.',
          'Angle APB = 48°, so angle PAB = (180° − 48°) ÷ 2 = 66°.',
          'OA is a radius and PA is a tangent, so angle OAP = 90°. Therefore angle OAB = 90° − 66° = ?',
        ],
        answer: '24',
        accept: ['24', '24°'],
        hint: 'Subtract 66° from 90°.',
        why: 'The tangent-radius angle is 90°, and the radius OA splits it into angle OAB plus angle PAB.',
      },
      misconception: 'maths-circle-theorem',
      reteach: 'Write the angle you can find immediately and its theorem. Join radii to make isosceles triangles when needed, and check whether the points form a cyclic quadrilateral. For tangent questions, mark the 90° tangent-radius angle and the equal tangent lengths before chasing other angles.',
      teachBack: [
        'A radius to a tangent point makes a 90 degree angle with the tangent.',
        'Two radii form an isosceles triangle, so base angles are equal.',
        'A multi-step circle problem needs a reason for each angle found, combining theorems with triangle and straight-line angle facts.',
      ],
      terms: [
        ['angle chase', 'A chain of angle calculations where each result gives the next missing angle.'],
        ['congruent', 'Exactly the same shape and size; corresponding sides and angles are equal.'],
        ['converse theorem', 'The reverse of a theorem; for example, if opposite angles of a quadrilateral sum to 180° then it is cyclic.'],
        ['subtended angle', 'An angle formed at a point by looking at the ends of an arc or chord.'],
      ],
      facts: [
        ['In triangle OAB, OA = OB because both are radii. Angle AOB = 80°. What is angle OAB?', '50;50°', 'The triangle is isosceles, so the base angles are (180° − 80°) ÷ 2 = 50°.', 'Equal radii make equal base angles.'],
        ['PA and PB are tangents from P and angle APB = 60°. What is angle PAB?', '60;60°', 'PA = PB, so triangle APB is isosceles and PAB = (180° − 60°) ÷ 2 = 60°.', 'The two tangent lengths are equal.'],
        ['A cyclic quadrilateral has opposite angles x and 2x + 30°. Find x.', '50', 'x + 2x + 30° = 180°, so 3x = 150° and x = 50.', 'Opposite angles add to 180°.'],
        ['The angle between tangent XT and chord TA is 34°. C is in the alternate segment. Find angle TCA.', '34;34°', 'The alternate segment theorem makes angle TCA equal to the tangent-chord angle.', 'Use the alternate segment theorem.'],
      ],
      calcs: [
        ['PA and PB are tangents from P with angle APB = 52°. Find angle PAB in degrees.', 64, 'PA = PB, so triangle APB is isosceles: PAB = (180° − 52°) ÷ 2 = 64°.', 0.0001, '64', 'The two tangents are equal, so the base angles are equal.'],
        ['ABCD is cyclic. Angle A = 3x and angle C = x + 40°. Find x.', 35, '3x + x + 40° = 180°, so 4x = 140° and x = 35.', 0.0001, '35', 'Opposite angles of a cyclic quadrilateral add to 180°.'],
      ],
      choice: ['PA and PB are tangents to a circle with centre O, and angle APB = 70°. What is angle OAB?', ['35°', '55°', '90°', '70°'], 0, 'Triangle APB is isosceles, so angle PAB = (180° − 70°) ÷ 2 = 55°. Angle OAP = 90° (tangent-radius), so angle OAB = 90° − 55° = 35°.', 'First find angle PAB in the isosceles triangle, then subtract it from the 90° tangent-radius angle.'],
      written: {
        p: 'PA and PB are tangents from an external point P to a circle with centre O. Prove that triangles OAP and OBP are congruent, and explain what this proves about PA and PB.',
        kp: [
          ['OA = OB because both are radii', ['OA = OB', 'radii', 'equal radii']],
          ['PA = PB because tangents from an external point are equal, and OP is common', ['PA = PB', 'tangents', 'common', 'OP']],
          ['angles OAP and OBP are 90° because radius perpendicular tangent', ['90', 'perpendicular', 'tangent']],
          ['SSS or RHS congruence and therefore PA = PB', ['Congruent', 'SSS', 'RHS', 'PA = PB']],
        ],
        min: 3,
        model: 'OA = OB because both are radii. PA = PB because tangents from the same external point are equal. OP is common to both triangles. Angles OAP and OBP are 90° because a radius is perpendicular to a tangent. Therefore triangles OAP and OBP are congruent by RHS (or SSS), and corresponding sides PA and PB are equal.',
        w: 'Identify the equal radii, equal tangents, common side and right angles, then apply a congruence criterion.',
        h: 'List the three pairs of equal sides or two sides and the right angle before naming the congruence.',
      },
    },
    {
      id: 'geometrical-proof-reasoning', sec: 'geometry', sp: '4.7', diff: 'core', higherOnly: false,
      title: 'Geometrical reasoning and congruence',
      summary: 'Give reasons for angle facts, prove triangles congruent and use congruence to prove properties of shapes.',
      teach: 'Geometrical reasoning means every statement must be justified by a fact, not by how a diagram looks. Common reasons include angles on a straight line add to 180°, angles in a triangle add to 180°, vertically opposite angles are equal, alternate/corresponding angles are equal for parallel lines, and angles in a parallelogram have opposite angles equal and adjacent angles supplementary. Two triangles are congruent if they have exactly the same shape and size; the criteria are SSS, SAS, ASA (or AAS) and RHS. A single counterexample disproves a general statement.',
      examples: [
        'A parallelogram has one angle of 118°. Adjacent angles add to 180° because they are co-interior between parallel sides, so the adjacent angle is 62°. Opposite angles are equal, so the angles are 118°, 62°, 118°, 62°.',
        'To prove two triangles are congruent: side AB = PQ (given), angle ABC = angle PQR (given), side BC = QR (given). The included angles are equal, so the triangles are congruent by SAS.'
      ],
      terms: [
        ['congruent', 'Two shapes are congruent when they are exactly the same shape and size.'],
        ['proof', 'A logical argument showing why a statement must be true in every case.'],
        ['counterexample', 'A single example that shows a general statement is false.'],
        ['converse', 'The statement obtained by reversing the hypothesis and conclusion of a theorem.'],
      ],
      facts: [
        ['Which congruence criterion applies to two right-angled triangles with equal hypotenuses and one equal side?', 'RHS', 'Right angle, Hypotenuse, Side gives RHS congruence.', 'Right angle, hypotenuse and one side.'],
        ['What do you need to prove that a general statement is false?', 'a counterexample;counterexample', 'One counterexample is enough to disprove a universal statement.', 'Give one case where it fails.'],
        ['If alternate angles are equal, what can you conclude about the two lines?', 'they are parallel;parallel;the lines are parallel', 'The converse of the alternate angles theorem says the lines are parallel.', 'Equal alternate angles imply parallel lines.'],
        ['In a parallelogram, opposite angles are what?', 'equal;the same', 'Opposite angles of a parallelogram are equal.', 'Use alternate angles or co-interior angles to prove it.'],
      ],
      calcs: [
        ['Two angles of a triangle are 48° and 64°. Find the third angle in degrees.', 68, '180° − 48° − 64° = 68°.', 0.0001, '68', 'The three angles add to 180°.'],
        ['A parallelogram has one angle of 118°. Find the size of an adjacent angle in degrees.', 62, 'Adjacent angles in a parallelogram add to 180°, so 180° − 118° = 62°.', 0.0001, '62', 'Co-interior angles between parallel sides add to 180°.'],
      ],
      choice: ['Which information is enough to prove two triangles are congruent by SAS?', ['two sides and the included angle are equal', 'two angles and one side are equal', 'all three angles are equal', 'two sides and a non-included angle are equal'], 0, 'SAS needs two sides and the angle between them. Two angles and a side gives ASA/AAS, and three angles only gives similarity.', 'SAS stands for Side-Angle-Side with the angle included.'],
      written: {
        p: 'Prove that the diagonals of a parallelogram bisect each other.',
        kp: [
          ['opposite sides of a parallelogram are equal and parallel', ['opposite sides', 'equal', 'parallel']],
          ['alternate angles are equal, so triangles formed with a diagonal are congruent by ASA', ['alternate angles', 'ASA', 'congruent']],
          ['corresponding sides are equal, so each diagonal is cut into two equal halves', ['corresponding', 'equal', 'halves', 'bisect', 'bisect each other']],
        ],
        min: 2,
        model: 'Let ABCD be a parallelogram and let the diagonals meet at M. AB = DC and AB is parallel to DC. Alternate angles give angle BAM = angle DCM and angle ABM = angle CDM. Therefore triangles ABM and CDM are congruent by ASA. Corresponding sides AM = MC and BM = MD, so the diagonals bisect each other.',
        w: 'The parallel sides and alternate angles give congruent triangles, and matching sides give the two halves equal.',
        h: 'Label the intersection M, then prove triangles ABM and CDM congruent.',
      },
    },
    {
      id: 'bearings-scale-drawings', sec: 'geometry', sp: '4.7', diff: 'foundation', higherOnly: false,
      title: 'Bearings and scale drawings',
      summary: 'Read and write three-figure bearings, find back bearings and use scale drawings.',
      teach: 'A bearing describes a direction from a point. It is measured clockwise from north, is written with three figures such as 045° or 270°, and is always between 000° and 360°. North is 000°, east is 090°, south is 180° and west is 270°. The back bearing is the direction back from the destination to the start; it differs by 180°: add 180° if the bearing is less than 180°, or subtract 180° if it is 180° or more. On a scale drawing, write the scale as a ratio or as a statement such as 1 cm represents 4 km, then use it to convert lengths.',
      examples: [
        'A bearing is 070°. It is less than 180°, so add 180°: 070° + 180° = 250°. The back bearing is 250°.',
        'On a scale of 1 cm to 4 km, a road measures 7.5 cm. Real length = 7.5 × 4 = 30 km.'
      ],
      terms: [
        ['three-figure bearing', 'A direction measured clockwise from north and written with three digits, from 000° to 359°.'],
        ['back bearing', 'The bearing in the opposite direction, found by adding or subtracting 180°.'],
        ['scale drawing', 'A drawing in which every length is reduced or enlarged by the same scale factor.'],
        ['bearing of B from A', 'The direction from point A to point B, measured clockwise from north at A.'],
      ],
      facts: [
        ['Bearings are measured clockwise from which direction?', 'north;true north', 'Bearings are always measured clockwise from north.', 'Think of a compass.'],
        ['A bearing is 070°. What is the back bearing?', '250;250°', '70° + 180° = 250°.', 'Add 180° because 70° is less than 180°.'],
        ['A bearing is 300°. What is the back bearing?', '120;120°', '300° − 180° = 120°.', 'Subtract 180° because 300° is more than 180°.'],
        ['What is the bearing of south-east?', '135;135°', 'South-east is halfway between south (180°) and east (090°), so 135°.', 'Halfway between south and east.'],
      ],
      calcs: [
        ['A bearing is 125°. Find its back bearing in degrees.', 305, '125° + 180° = 305°.', 0.0001, '305', 'Add 180° because the bearing is less than 180°.'],
        ['On a scale of 1 cm to 4 km, a road is 7.5 cm long. How long is the real road in km?', 30, '7.5 × 4 = 30 km.', 0.0001, '30', 'Multiply the drawing length by 4.'],
      ],
      choice: ['Which bearing represents due west?', ['270°', '090°', '180°', '360°'], 0, 'West is a quarter turn anticlockwise from north, which is 270° clockwise from north.', 'Start at north and turn clockwise to west.'],
      written: {
        p: 'Explain how to find the back bearing from a bearing of 040°.',
        kp: [
          ['the back bearing is in the opposite direction, 180° away', ['opposite', '180', 'back bearing']],
          ['since 040° is less than 180°, add 180°', ['add', '180', 'less than 180']],
          ['040° + 180° = 220°', ['220', '040', '40']],
        ],
        min: 2,
        model: 'A back bearing is 180° opposite the original bearing. Since 040° is less than 180°, add 180°: 040° + 180° = 220°. The back bearing is 220°.',
        w: 'Opposite directions differ by 180°; add 180° when the bearing is less than 180°.',
        h: 'Say whether to add or subtract 180°, then give the three-figure answer.',
      },
    },
    {
      id: 'transformations-translation-reflection', sec: 'geometry', sp: '5.2', diff: 'foundation', higherOnly: false,
      title: 'Transformations: translation and reflection',
      summary: 'Translate shapes with column vectors and reflect shapes in mirror lines.',
      teach: 'A transformation changes the position, size or orientation of a shape; the original is the object and the result is the image. A translation slides every point by the same distance and direction, described by a column vector such as (3 over -2), which moves points 3 units right and 2 units down. A reflection flips a shape in a mirror line. Useful coordinate rules: reflection in the x-axis maps (x, y) to (x, −y); reflection in the y-axis maps (x, y) to (−x, y); reflection in the line y = x maps (x, y) to (y, x). To describe a transformation fully, name the type and give the vector or mirror line.',
      examples: [
        'Translate A(2, 5) by vector (4 over -3). Step 1 add 4 to x: 2 + 4 = 6. Step 2 subtract 3 from y: 5 − 3 = 2. The image is A\'(6, 2).',
        'Reflect B(−3, 4) in the x-axis. Reflection in the x-axis keeps x and changes the sign of y, so B\' is (−3, −4).'
      ],
      terms: [
        ['translation', 'A transformation that slides every point of a shape by the same vector.'],
        ['vector', 'A column pair (x over y) giving movement x to the right and y up.'],
        ['reflection', 'A transformation that flips a shape across a mirror line.'],
        ['image', 'The shape or point that results after a transformation.'],
      ],
      facts: [
        ['A shape is translated by the vector (3 over -2). How do the coordinates change?', 'x increases by 3 and y decreases by 2;x+3, y-2;3 right and 2 down', 'The top number moves x by +3 and the bottom number moves y by −2.', 'Read the vector as right/left then up/down.'],
        ['Reflection in the x-axis sends (x, y) to which point?', '(x, -y);(x, −y)', 'Reflection in the x-axis keeps x and changes the sign of y.', 'A vertical flip keeps x the same.'],
        ['Reflection in the line y = x sends (x, y) to which point?', '(y, x)', 'Reflection in y = x swaps the coordinates.', 'The coordinates swap places.'],
        ['A translation moves every point of a shape by the same what?', 'vector;distance and direction;vector', 'Every point moves by the same vector, so the shape keeps its orientation and size.', 'It is described by a column vector.'],
      ],
      calcs: [
        ['Point A(2, 5) is translated by vector (4 over -3). Find the x-coordinate of the image.', 6, 'x-coordinate = 2 + 4 = 6.', 0.0001, '6', 'Add the top component of the vector to x.'],
        ['Point B(−3, 4) is reflected in the x-axis. Find the y-coordinate of the image.', -4, 'Reflection in the x-axis changes y to −y, so 4 becomes −4.', 0.0001, '-4', 'Change the sign of the y-coordinate.'],
      ],
      choice: ['The point (5, −2) is reflected in the y-axis. What is its image?', ['(−5, −2)', '(5, 2)', '(−5, 2)', '(2, −5)'], 0, 'Reflection in the y-axis changes the sign of x and keeps y, giving (−5, −2).', 'A reflection in the y-axis is a horizontal flip.'],
      written: {
        p: 'Describe fully the transformation that maps A(2, 3) to A\'(2, −3).',
        kp: [
          ['it is a reflection', ['reflection', 'reflect']],
          ['in the x-axis', ['x-axis', 'x axis']],
          ['the x-coordinate stays the same and the y-coordinate changes sign', ['x-coordinate', 'same', 'y-coordinate', 'sign']],
        ],
        min: 2,
        model: 'It is a reflection in the x-axis. The x-coordinate stays the same and the y-coordinate changes sign, so (2, 3) maps to (2, −3).',
        w: 'A vertical flip keeping x fixed is reflection in the x-axis.',
        h: 'Name the transformation type and the mirror line.',
      },
    },
    {
      id: 'transformations-rotation-enlargement', sec: 'geometry', sp: '5.2', diff: 'core', higherOnly: false,
      title: 'Transformations: rotation and enlargement',
      summary: 'Rotate shapes about a centre and enlarge shapes by positive, fractional or negative scale factors.',
      teach: 'A rotation turns a shape about a fixed centre by a given angle and direction (clockwise or anticlockwise). To describe it fully, give the centre, angle and direction. Useful rules about the origin: a 90° clockwise turn maps (x, y) to (y, −x); 180° maps (x, y) to (−x, −y); 90° anticlockwise maps (x, y) to (−y, x). An enlargement scales every length from a centre by the scale factor. A positive scale factor keeps the image on the same side of the centre; a negative scale factor puts the image on the opposite side of the centre. Fractional scale factors make the image smaller. Area is multiplied by the square of the scale factor.',
      examples: [
        'Rotate A(3, 1) by 90° clockwise about the origin. The rule (x, y) → (y, −x) gives (1, −3).',
        'Enlarge a rectangle of area 12 cm² by scale factor 3. Lengths are ×3 and area is ×3² = ×9, so the image area is 108 cm².',
        'Enlarge P by scale factor −2 about O. Draw the ray OP and continue it through O to the other side. Place P\' on that opposite ray at twice the distance OP from O.'
      ],
      terms: [
        ['rotation', 'A transformation that turns a shape about a fixed centre by an angle and direction.'],
        ['centre of rotation', 'The fixed point about which a shape is rotated.'],
        ['enlargement', 'A transformation that multiplies every length by a scale factor from a fixed centre.'],
        ['scale factor', 'The multiplier for lengths in an enlargement; negative values reverse direction through the centre.'],
      ],
      facts: [
        ['A 90° clockwise rotation about the origin maps (x, y) to which point?', '(y, -x);(y, −x)', 'A 90° clockwise turn sends (x, y) to (y, −x).', 'Try (1, 0) becoming (0, −1).'],
        ['An enlargement with scale factor 3 multiplies lengths by how much?', '3;three;3 times', 'Every length is multiplied by the scale factor 3.', 'Lengths scale by the scale factor.'],
        ['An enlargement with scale factor −2 places the image where relative to the centre?', 'on the opposite side of the centre, twice as far;opposite side;2 times as far', 'The negative sign reverses direction through the centre and the size doubles.', 'Negative scale factor means opposite side.'],
        ['For a 180° rotation, what is the centre relative to any point and its image?', 'the midpoint of the point and its image;midpoint', 'A half turn maps each point to the opposite point, so the centre is the midpoint.', 'Halfway between a point and its image.'],
      ],
      calcs: [
        ['A rectangle has area 12 cm². It is enlarged by scale factor 3. Find the area of the image in cm².', 108, 'Area factor = 3² = 9, so image area = 12 × 9 = 108 cm².', 0.0001, '108', 'Area is multiplied by the square of the scale factor.'],
        ['Point P is 4 cm from the centre of an enlargement. Its image is on the same side of the centre. Scale factor 2.5. How far is the image from the centre in cm?', 10, 'Distance = 4 × 2.5 = 10 cm.', 0.0001, '10', 'Multiply the distance by the scale factor.'],
      ],
      choice: ['A shape is enlarged by scale factor 1/2 about point O. What happens to its area?', ['divided by 4', 'divided by 2', 'multiplied by 2', 'multiplied by 1/4'], 0, 'Area is multiplied by (1/2)² = 1/4, which is the same as dividing by 4.', 'Area scales by the square of the scale factor.'],
      written: {
        p: 'Explain how to enlarge a triangle by scale factor −2 about a point O.',
        kp: [
          ['draw a ray from O through each vertex and continue it on the opposite side of O', ['ray', 'opposite side', 'through each vertex', 'from O']],
          ['place each image vertex at twice the distance from O, on the opposite side', ['twice', 'double', '2 times', 'opposite side']],
          ['join the image vertices to form the enlarged triangle', ['join', 'connect', 'image vertices']],
        ],
        min: 2,
        model: 'Draw a ray from O through each vertex of the triangle and continue it on the opposite side of O. Place each image vertex on that opposite ray at twice its distance from O, because the scale factor is −2. Join the image vertices to form the enlarged triangle.',
        w: 'The negative sign sends the image through O to the opposite side, and the magnitude 2 doubles distances from O.',
        h: 'Say where the image goes (opposite side) and how far from O.',
      },
    },
    {
      id: 'transformations-combined-describing', sec: 'geometry', sp: '5.2', diff: 'core', higherOnly: false,
      title: 'Combined transformations and describing transformations',
      summary: 'Describe transformations fully, combine transformations and identify invariant points.',
      teach: 'To describe a transformation fully you must give the type and every required detail. Reflection: state the mirror line as an equation or clear description. Translation: give the column vector. Rotation: give the centre, angle and direction. Enlargement: give the centre and scale factor. A single transformation can have the same effect as two transformations, for example two reflections in parallel lines give a translation through twice the distance between the lines. An invariant point is unchanged by the transformation; points on a mirror line are invariant under reflection. Enlargement and rotation, reflection and translation preserve angles and shape, but enlargement changes lengths by the scale factor and area by its square.',
      examples: [
        'Reflect a point in the mirror line x = 2. A point 3 units to the left of x = 2 goes 3 units to the right, so the mirror line is the midpoint between point and image.',
        'Two parallel vertical lines are 5 cm apart. Reflection in one line followed by reflection in the other is a translation by 2 × 5 = 10 cm, in the direction perpendicular to the lines.',
        'A shape of area 6 cm² is enlarged by scale factor 4. Area factor = 4² = 16, so image area = 6 × 16 = 96 cm².'
      ],
      terms: [
        ['invariant point', 'A point that does not move when a transformation is applied.'],
        ['combined transformation', 'Two or more transformations performed one after the other.'],
        ['mirror line', 'The fixed line of a reflection; points on it are invariant.'],
        ['orientation', 'The order of the vertices around a shape; reflections reverse orientation while translations, rotations and enlargements preserve it.'],
      ],
      facts: [
        ['For a reflection, which information must you give to describe it fully?', 'the mirror line;line of reflection;equation of the mirror line', 'A reflection is fully described by its mirror line.', 'Name the line used as the mirror.'],
        ['For a rotation, which three pieces of information must you give?', 'centre, angle and direction;centre angle direction', 'Rotation needs the centre, the angle and clockwise or anticlockwise direction.', 'Where, how far and which way.'],
        ['For an enlargement, which two pieces of information must you give?', 'centre and scale factor;scale factor and centre', 'Enlargement needs its centre and its scale factor.', 'Where from and how much bigger.'],
        ['Which property is preserved by translation, reflection, rotation and enlargement?', 'angles;shape;angles and shape', 'All four transformations preserve angles and shape (enlargement makes a similar shape).', 'Angles do not change under any of these transformations.'],
      ],
      calcs: [
        ['A shape of area 6 cm² is enlarged by scale factor 4. Find the image area in cm².', 96, 'Area factor = 4² = 16, so image area = 6 × 16 = 96 cm².', 0.0001, '96', 'Multiply by the square of the scale factor.'],
        ['A point is 3 cm from a mirror line. How far is its image from the mirror line, in cm?', 3, 'A reflection puts the image the same distance on the other side of the mirror line.', 0.0001, '3', 'Reflection is symmetrical about the mirror line.'],
      ],
      choice: ['An enlargement has scale factor −1 about centre O. What effect does it have on a point P?', ['a 180° rotation about O', 'a reflection in a horizontal line', 'no change at all', 'a translation by vector OP'], 0, 'Scale factor −1 sends P to the opposite side of O at the same distance, which is a 180° rotation about O.', 'A negative scale factor reverses direction through the centre.'],
      written: {
        p: 'Describe fully the single transformation equivalent to two reflections in parallel vertical lines 5 cm apart.',
        kp: [
          ['the combined transformation is a translation', ['translation']],
          ['the distance moved is twice the gap, 2 × 5 = 10 cm', ['10', 'twice', 'double', '2 × 5']],
          ['the direction is perpendicular to the mirror lines (horizontal)', ['perpendicular', 'horizontal', 'right angle to the lines']],
        ],
        min: 2,
        model: 'Two reflections in parallel lines combine to give a translation. The distance moved is twice the gap between the lines: 2 × 5 = 10 cm. The direction is perpendicular to the mirror lines, so here it is horizontal.',
        w: 'Each reflection doubles the separation effect, and parallel mirrors produce a slide, not a turn.',
        h: 'Think of reflecting a point across two parallel lines, then measure how far it has moved and in which direction.',
      },
    },
  ];
});
