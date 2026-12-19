/*
 * Edexcel IGCSE Mathematics A (4MA1) Higher course data: Vectors (5.1).
 * All teaching, examples and questions are original OnTask content.
 * Column vectors are written in prompts with \\colvec{x}{y}, which the app renders vertically.
 */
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
      id: 'column-vectors', sec: 'vectors', sp: '5.1', diff: 'foundation', higherOnly: true,
      title: 'Column vectors and vector arithmetic',
      summary: 'Read, write, add, subtract and multiply column vectors by scalars, and understand what the components represent.',
      teach: 'A column vector describes a movement. The top number is the horizontal movement (positive to the right) and the bottom number is the vertical movement (positive upwards), so \\colvec{3}{-2} means 3 units right and 2 units down. To add vectors, add matching components: \\colvec{a}{b} + \\colvec{c}{d} = \\colvec{a+c}{b+d}. To subtract, subtract matching components. To multiply by a scalar, multiply both components: k\\colvec{a}{b} = \\colvec{ka}{kb}. A negative scalar reverses the direction of the vector.',
      examples: [
        'Add \\colvec{2}{5} and \\colvec{-4}{1}. Top: 2 + (-4) = -2; bottom: 5 + 1 = 6. The result is \\colvec{-2}{6}.',
        'Work out 3\\colvec{-2}{4} - \\colvec{1}{-5}. First 3\\colvec{-2}{4} = \\colvec{-6}{12}. Then \\colvec{-6}{12} - \\colvec{1}{-5} = \\colvec{-6-1}{12-(-5)} = \\colvec{-7}{17}.'
      ],
      terms: [
        ['column vector', 'A pair of numbers written one above the other that gives a horizontal and vertical movement.'],
        ['component', 'One of the numbers in a vector; the top component is horizontal and the bottom is vertical.'],
        ['scalar multiple', 'The result of multiplying a vector by a number, such as 3a; it is parallel to the original vector.'],
        ['resultant', 'The single vector obtained by adding two or more vectors together.']
      ],
      facts: [
        ['For the column vector \\colvec{6}{-2}, what is the vertical (y) component?', '-2', 'The bottom component is -2, meaning 2 units down.', 'The bottom number is vertical.'],
        ['Add \\colvec{2}{5} and \\colvec{-4}{1}. What is the horizontal (x) component of the result?', '-2', 'Add the top components: 2 + (-4) = -2.', 'Add matching components.'],
        ['Multiply \\colvec{3}{-2} by 4. What is the vertical component of the result?', '-8', 'Multiply both components by 4: the bottom component is 4 × (-2) = -8.', 'Multiply the bottom component by the scalar.'],
        ['Subtract \\colvec{1}{4} from \\colvec{5}{-2}. What is the horizontal component of the result?', '4', 'Subtract top components: 5 - 1 = 4.', 'Subtract the matching components in the correct order.']
      ],
      calcs: [
        ['Find the horizontal component of 3\\colvec{-2}{5} - \\colvec{4}{-1}.', -10, '3 × (-2) = -6, then -6 - 4 = -10.', 0.001, '-10', 'Work out the top components only.'],
        ['Find the vertical component of 2\\colvec{3}{-4} + 3\\colvec{-1}{5}.', 7, '2 × (-4) = -8 and 3 × 5 = 15, then -8 + 15 = 7.', 0.001, '7', 'Work out the bottom components only.']
      ],
      choice: ['Which vector is parallel to \\colvec{3}{-2}?', ['\\colvec{6}{-4}', '\\colvec{-2}{3}', '\\colvec{2}{3}', '\\colvec{6}{2}'], 0, '\\colvec{6}{-4} = 2\\colvec{3}{-2}, so it is a scalar multiple and parallel. The others are not scalar multiples.', 'Parallel vectors are scalar multiples of each other.'],
      written: {
        p: 'Explain how to add two column vectors and how to multiply a column vector by a scalar. Use \\colvec{3}{-1} and \\colvec{-2}{4} in your answer.',
        kp: [
          ['add matching components', ['add the top', 'add the bottom', 'matching components', 'component by component']],
          ['correct sum \\colvec{1}{3}', ['(1, 3)', '1 over 3', 'x = 1', 'y = 3']],
          ['multiply both components by scalar', ['both components', 'multiply each component', 'multiply top and bottom']]
        ],
        min: 2,
        model: 'To add column vectors, add matching components: top 3 + (-2) = 1 and bottom -1 + 4 = 3, giving \\colvec{1}{3}. To multiply by a scalar, multiply each component by the scalar; for example 2\\colvec{3}{-1} = \\colvec{6}{-2}.',
        w: 'Vectors are added component by component, and a scalar multiplies every component.',
        h: 'Do the top numbers together and the bottom numbers together.'
      }
    },
    {
      id: 'vector-magnitude', sec: 'vectors', sp: '5.1', diff: 'core', higherOnly: true,
      title: 'Vector magnitude and distance',
      summary: 'Find the magnitude of a column vector using Pythagoras and use it to find distances between points or midpoints.',
      teach: 'The magnitude of a vector is its length, written |v|. For the vector \\colvec{x}{y}, the horizontal and vertical components form a right-angled triangle, so the magnitude is √(x^2 + y^2) by Pythagoras. A negative component is squared to become positive. The vector from point A to point B is the position vector of B minus the position vector of A, and its magnitude gives the distance AB. The midpoint of A(x₁, y₁) and B(x₂, y₂) has coordinates ((x₁ + x₂)/2, (y₁ + y₂)/2).',
      examples: [
        'Find the magnitude of \\colvec{6}{-8}. |v| = √(6^2 + (-8)^2) = √(36 + 64) = √100 = 10.',
        'Find the distance between A(1, 2) and B(4, 6). \\vec{AB} = \\colvec{3}{4}, so AB = √(3^2 + 4^2) = √25 = 5.'
      ],
      terms: [
        ['magnitude', 'The length of a vector, found using Pythagoras: √(x^2 + y^2).'],
        ['position vector', 'The vector from the origin O to a point, written as the coordinates as a column vector.'],
        ['midpoint', 'The point exactly halfway between two points, with each coordinate the average of the endpoints.'],
        ['distance formula', 'The distance between two points found from the magnitude of the vector joining them.']
      ],
      facts: [
        ['Find the magnitude of \\colvec{3}{4}.', '5', '√(3^2 + 4^2) = √25 = 5.', 'Use Pythagoras on the two components.'],
        ['Find the magnitude of \\colvec{6}{-8}.', '10', '√(6^2 + (-8)^2) = √100 = 10.', 'Square the negative component too.'],
        ['Find the midpoint of A(2, 1) and B(8, 7).', '(5, 4);5, 4;x=5 y=4', 'Average the x-coordinates: (2+8)/2 = 5; average the y-coordinates: (1+7)/2 = 4.', 'Add each pair of coordinates and halve.'],
        ['Find the magnitude of \\colvec{1}{1} as a surd.', '√2;sqrt2;sqrt(2)', '√(1^2 + 1^2) = √2.', 'Add the squares inside the root; 2 has no square factor.']
      ],
      calcs: [
        ['Find the magnitude of \\colvec{-5}{12}.', 13, '√((-5)^2 + 12^2) = √(25 + 144) = √169 = 13.', 0.001, '13', 'Square -5 and 12, add, then square root.'],
        ['Find the distance between the points (1, 2) and (4, 6).', 5, 'Differences are 3 and 4; distance = √(3^2 + 4^2) = 5.', 0.001, '5', 'Subtract coordinates, then use Pythagoras.']
      ],
      choice: ['What is the magnitude of \\colvec{2}{-3}?', ['√13', '√5', '5', '13'], 0, '√(2^2 + (-3)^2) = √(4 + 9) = √13.', 'Add the squares of both components inside the root.'],
      written: {
        p: 'Explain how to find the magnitude of a column vector. Find the magnitude of \\colvec{-9}{12}.',
        kp: [
          ['use Pythagoras on the components', ['pythagoras', 'square each component', '√(x^2 + y^2)', 'sum of squares']],
          ['show squares 81 and 144', ['81', '144', '(-9)^2', '12^2']],
          ['answer 15', ['15', '√225 = 15', '225']]
        ],
        min: 2,
        model: 'The magnitude is found using Pythagoras: √(x^2 + y^2). For \\colvec{-9}{12}, the squares are (-9)^2 = 81 and 12^2 = 144. Their sum is 225, and √225 = 15.',
        w: 'Treat the horizontal and vertical components as the legs of a right-angled triangle.',
        h: 'Square -9 and 12, add, then take the square root.'
      }
    },
    {
      id: 'geometric-vectors-addition', sec: 'vectors', sp: '5.1', diff: 'core', higherOnly: true,
      title: 'Geometric vectors and vector paths',
      summary: 'Use vector notation for directed line segments, follow vector paths around a shape and recognise opposite, parallel and resultant vectors.',
      teach: 'The vector \\vec{AB} goes from A to B as a directed line segment. If you travel from A to B and then B to C, the total displacement is \\vec{AC} = \\vec{AB} + \\vec{BC}. Reversing a direction changes the sign: \\vec{BA} = -\\vec{AB}. A vector from the origin to a point is a position vector. Two vectors are parallel when one is a scalar multiple of the other, and equal vectors have the same length and direction even if they start at different points. To find a route between two points, follow the arrows; if you travel against an arrow, subtract that vector.',
      examples: [
        'In triangle ABC, \\vec{AB} = a and \\vec{BC} = b. Then \\vec{AC} = \\vec{AB} + \\vec{BC} = a + b. Going from C back to A gives \\vec{CA} = -(a + b).',
        'A parallelogram ABCD has \\vec{AB} = p and \\vec{AD} = q. Then \\vec{DC} = \\vec{AB} = p and \\vec{BC} = \\vec{AD} = q, so the path A to C gives \\vec{AC} = p + q.'
      ],
      terms: [
        ['directed line segment', 'A line with an arrow showing the direction of movement from one point to another.'],
        ['opposite vector', 'A vector with the same length but opposite direction; \\vec{BA} = -\\vec{AB}.'],
        ['parallel vectors', 'Vectors with the same or opposite direction; one is a scalar multiple of the other.'],
        ['resultant vector', 'The single vector that has the same effect as following two or more vectors in sequence.']
      ],
      facts: [
        ['Let \\vec{AB} = a and \\vec{BC} = b. What is \\vec{AC} in terms of a and b?', 'a+b;a + b', 'Following A to B then B to C gives \\vec{AC} = \\vec{AB} + \\vec{BC} = a + b.', 'Add the vectors along the path.'],
        ['What is \\vec{BA} in terms of \\vec{AB}?', '-AB;-\\vec{AB};-\\vec{AB}', 'Reversing the direction changes the sign: \\vec{BA} = -\\vec{AB}.', 'Opposite direction means negative.'],
        ['If \\vec{AB} = a and \\vec{BC} = 2a, what is \\vec{AC} in terms of a?', '3a', '\\vec{AC} = a + 2a = 3a.', 'Add like terms in a.'],
        ['If \\vec{AB} = 2\\vec{CD}, what is the relationship between AB and CD?', 'parallel;AB is parallel to CD;twice as long', 'A scalar multiple means the vectors are parallel; AB is twice as long as CD.', 'A vector times a number points the same way, scaled.']
      ],
      calcs: [
        ['A to B is \\colvec{3}{1}, B to C is \\colvec{-2}{5} and C to D is \\colvec{1}{-4}. Find the vertical component of \\vec{AD}.', 2, 'Add the bottom components: 1 + 5 + (-4) = 2.', 0.001, '2', 'Add the y-components along the path.'],
        ['Let \\vec{AB} = \\colvec{4}{-1} and \\vec{BC} = \\colvec{1}{3}. Find the horizontal component of 2\\vec{AB} - \\vec{BC}.', 7, '2 × 4 = 8, then 8 - 1 = 7.', 0.001, '7', 'Double AB first, then subtract the x-component of BC.']
      ],
      choice: ['In triangle ABC, which vector is equal to \\vec{AB} + \\vec{BC}?', ['\\vec{AC}', '\\vec{CA}', '\\vec{BA}', '2\\vec{AC}'], 0, 'Following A to B then B to C takes you from A to C, so the resultant is \\vec{AC}.', 'Follow the arrows from start to finish.'],
      written: {
        p: 'In triangle ABC, \\vec{AB} = a and \\vec{AC} = b. Express \\vec{BC} in terms of a and b and explain your reasoning.',
        kp: [
          ['use path from B to C via A', ['B to C', 'BA + AC', 'from B to A then A to C', 'BA + AC']],
          ['BA is negative a', ['-a', 'BA = -a', 'opposite of AB']],
          ['final answer b - a', ['b - a', 'b-a', '-a + b']]
        ],
        min: 2,
        model: 'To go from B to C, travel from B to A and then A to C: \\vec{BC} = \\vec{BA} + \\vec{AC}. Since \\vec{BA} = -\\vec{AB} = -a, this gives \\vec{BC} = -a + b = b - a.',
        w: 'Follow a path from B to C and replace reversed arrows with negatives.',
        h: 'Write \\vec{BC} = \\vec{BA} + \\vec{AC}.'
      }
    },
    {
      id: 'geometric-vectors-proof', sec: 'vectors', sp: '5.1', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Geometric vector proofs',
      summary: 'Prove midpoint, parallel and collinear results using vector algebra and scalar multiples.',
      teach: 'A vector proof starts by choosing two basic vectors, such as a and b from a common origin O, and writing every other vector in the diagram in terms of a and b. To prove two lines are parallel, show their vectors are scalar multiples: one equals k times the other. To prove points are collinear, show two connecting vectors are parallel and share a point. To prove a midpoint result, write both halves as equal multiples, such as \\vec{AM} = \\vec{MB} = 1/2 \\vec{AB}. Always finish with a sentence stating the geometric conclusion, not just an equation.',
      examples: [
        'In triangle OAB, let \\vec{OA} = a and \\vec{OB} = b. M is the midpoint of OA and N is the midpoint of AB. Then \\vec{OM} = 1/2 a, \\vec{AN} = 1/2 \\vec{AB} = 1/2(b - a), so \\vec{ON} = a + 1/2(b - a) = 1/2(a + b).',
        'Using the same triangle, \\vec{MN} = \\vec{ON} - \\vec{OM} = 1/2(a + b) - 1/2 a = 1/2 b = 1/2 \\vec{OB}. Since \\vec{MN} is a scalar multiple of \\vec{OB}, MN is parallel to OB and half its length.',
        'To prove P, Q and R are collinear, show \\vec{PQ} = k\\vec{QR} for a scalar k. Because both vectors start from or meet at Q and are parallel, the three points lie on one straight line.',
        'If \\vec{AB} = 2p + q and \\vec{CD} = 6p + 3q, then \\vec{CD} = 3(2p + q) = 3\\vec{AB}. The vectors are scalar multiples with the same direction, so AB and CD are parallel and CD is three times as long.'
      ],
      analogy: 'A vector proof is like a train map: choose two main routes a and b, then describe every other journey as a combination of those routes. If one journey is a multiple of another, the tracks are parallel.',
      formal: 'Step 1: define two independent vectors from a common origin in terms of a and b. Step 2: write the target vectors using vector path addition, and replace reversed directions with minus signs. Step 3: simplify to a single expression in a and b. Step 4: factorise to show a scalar multiple for parallel lines, or show two connecting vectors are multiples for collinear points. Step 5: state the geometric conclusion in words.',
      faded: {
        prompt: 'Complete the last step: in triangle OAB, \\vec{OA} = a and \\vec{OB} = b. M is the midpoint of OA. What is \\vec{MB}?',
        steps: ['\\vec{OM} = 1/2 a.', 'To go from M to B, use \\vec{MB} = \\vec{MO} + \\vec{OB}.', '\\vec{MO} = -1/2 a, so \\vec{MB} = -1/2 a + b.'],
        answer: 'b - 1/2 a', accept: ['b - 1/2 a', 'b - a/2', '-1/2 a + b', 'b - 0.5a'],
        hint: 'Write -1/2 a + b with b first.',
        why: 'The vector from M to B is b - 1/2 a.'
      },
      misconception: 'maths-vector-direction',
      reteach: 'Write every vector in terms of a and b, reversing arrows with a minus sign. Show one vector is a scalar multiple of another, then state the geometric conclusion.',
      teachBack: [
        'Choose two base vectors a and b and express every other vector in terms of them.',
        'Reversing an arrow changes the sign of the vector.',
        'Prove parallel lines by showing a scalar multiple; for collinear points show two connecting vectors are parallel and share a point.'
      ],
      terms: [
        ['collinear', 'Points that lie on the same straight line.'],
        ['scalar multiple', 'A vector k times another vector; it is parallel to the original.'],
        ['midpoint theorem', 'The segment joining midpoints of two sides of a triangle is parallel to the third side and half its length.'],
        ['position vector', 'A vector from an origin O to a point, used to write other vectors as differences.']
      ],
      facts: [
        ['If M is the midpoint of AB, what is \\vec{AM} in terms of \\vec{AB}?', '1/2 AB;0.5 AB;1/2\\vec{AB};0.5\\vec{AB}', 'A midpoint divides AB into two equal halves, so \\vec{AM} = 1/2 \\vec{AB}.', 'The midpoint is halfway along the vector.'],
        ['If position vectors are a and b for A and B, what is the position vector of the midpoint of AB?', '(a+b)/2;1/2(a+b);(a + b)/2', 'The midpoint vector is the average of the position vectors: (a + b)/2.', 'Average the two position vectors.'],
        ['If \\vec{PQ} = 2\\vec{RS}, what can you conclude about lines PQ and RS?', 'parallel;PQ is parallel to RS;parallel and PQ is twice RS', 'A scalar multiple means the vectors are parallel. PQ is also twice as long as RS.', 'A scalar multiple gives parallel lines.'],
        ['In triangle OAB, M is the midpoint of OA and N is the midpoint of AB. What is \\vec{MN} in terms of \\vec{OB}?', '1/2 OB;0.5 OB;1/2\\vec{OB};0.5\\vec{OB}', 'By the midpoint theorem, MN is parallel to OB and half its length, so \\vec{MN} = 1/2 \\vec{OB}.', 'The midpoint segment is half the third side.']
      ],
      calcs: [
        ['In triangle OAB, \\vec{OA} = a and \\vec{OB} = b. M is the midpoint of AB. \\vec{OM} = k(a + b). What is k?', 0.5, 'The midpoint of AB has position vector (a + b)/2, so k = 0.5.', 0.001, '0.5', 'Average the position vectors of A and B.'],
        ['P has position vector 3a + 2b and Q has position vector a + 6b. \\vec{PQ} = ma + nb. Find m.', -2, '\\vec{PQ} = (a + 6b) - (3a + 2b) = -2a + 4b, so m = -2.', 0.001, '-2', 'Subtract the position vector of P from Q.']
      ],
      choice: ['To prove that points P, Q and R are collinear using vectors, what must you show?', ['\\vec{PQ} and \\vec{QR} are parallel scalar multiples', '\\vec{PQ} and \\vec{QR} have equal length only', '\\vec{PQ} = \\vec{QR} = 0', '\\vec{PQ} and \\vec{QR} are perpendicular'], 0, 'Collinear points lie on one straight line, so the connecting vectors must be parallel: one is a scalar multiple of the other.', 'Collinear means on the same straight line.'],
      written: {
        p: 'In triangle OAB, \\vec{OA} = a and \\vec{OB} = b. M is the midpoint of OA and N is the midpoint of AB. Prove that MN is parallel to OB.',
        kp: [
          ['write OM and AN using half vectors', ['1/2 a', '1/2(b - a)', 'midpoint']],
          ['find ON', ['1/2(a + b)', 'a + 1/2(b - a)', '1/2 a + 1/2 b']],
          ['find MN by subtraction', ['1/2 b', 'ON - OM', '1/2(a + b) - 1/2 a']],
          ['conclude scalar multiple so parallel', ['scalar multiple', 'half of OB', 'parallel to OB', 'MN is parallel']]
        ],
        min: 3,
        model: 'M is the midpoint of OA, so \\vec{OM} = 1/2 a. N is the midpoint of AB, so \\vec{AN} = 1/2 \\vec{AB} = 1/2(b - a). Then \\vec{ON} = \\vec{OA} + \\vec{AN} = a + 1/2(b - a) = 1/2(a + b). Therefore \\vec{MN} = \\vec{ON} - \\vec{OM} = 1/2(a + b) - 1/2 a = 1/2 b = 1/2 \\vec{OB}. Since \\vec{MN} is a scalar multiple of \\vec{OB}, MN is parallel to OB.',
        w: 'Express both vectors in terms of a and b, then show the connecting vector is a scalar multiple of OB.',
        h: 'Find \\vec{ON} first, then subtract \\vec{OM}.'
      }
    },
    {
      id: 'position-vectors-midpoints', sec: 'vectors', sp: '5.1', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Position vectors, midpoints and ratio division',
      summary: 'Use position vectors from an origin to find midpoints and points that divide a segment in a given ratio.',
      teach: 'If points A and B have position vectors a and b relative to an origin O, then \\vec{AB} = b - a and \\vec{OA} = a. The midpoint M of AB has position vector \\vec{OM} = (a + b)/2, the average of the two position vectors. More generally, if P divides AB in the ratio m : n, then P is m/(m+n) of the way from A to B, so \\vec{OP} = a + m/(m+n)(b - a) = (n a + m b)/(m + n). Check which end is closer: a point dividing in ratio 1 : 2 is one third of the way from A.',
      examples: [
        'A has position vector a and B has position vector b. The midpoint M of AB has \\vec{OM} = (a + b)/2. Then \\vec{AM} = (a + b)/2 - a = (b - a)/2 = 1/2 \\vec{AB}.',
        'A(2, 1) and B(8, 7). Midpoint = ((2+8)/2, (1+7)/2) = (5, 4). The vector from A to B is \\colvec{6}{6}, and half of it is \\colvec{3}{3}; A + \\colvec{3}{3} = (5, 4).',
        'A has position vector a and B has b. P divides AB in ratio 1 : 3, so P is 1/4 of the way from A: \\vec{OP} = a + 1/4(b - a) = (3a + b)/4.',
        'With A(4, -1) and B(10, 5), a point R divides AB in ratio 2 : 1 from A. R is 2/3 of the way from A: (4, -1) + 2/3(6, 6) = (4 + 4, -1 + 4) = (8, 3).'
      ],
      analogy: 'Position vectors are directions from home O to each point. The midpoint is the average of the two positions, just as the average of two numbers lies halfway between them.',
      formal: 'Step 1: write the position vectors of A and B or the coordinates. Step 2: for a midpoint use (a + b)/2. Step 3: for a division ratio m : n from A, write P = A + m/(m+n)(B - A). Step 4: simplify coordinates or vector coefficients carefully and check the point lies between A and B.',
      faded: {
        prompt: 'Complete the last step: A has position vector a and B has b. P divides AB in the ratio 2 : 3 from A. Find OP.',
        steps: ['P is 2/5 of the way from A to B.', 'AP = 2/5(b - a).', 'OP = a + 2/5(b - a) = a + 2/5 b - 2/5 a.'],
        answer: '3/5 a + 2/5 b', accept: ['3/5 a + 2/5 b', '(3a + 2b)/5', '3/5a + 2/5b'],
        hint: 'Combine a - 2/5 a = 3/5 a.',
        why: 'OP = (1 - 2/5)a + 2/5 b = 3/5 a + 2/5 b.'
      },
      misconception: 'maths-vector-direction',
      reteach: 'Use OP = OA + fraction of AB. The fraction is m/(m+n) when P divides AB in ratio m : n starting from A. Double-check which end is closer.',
      teachBack: [
        'Position vector of A is a and vector AB = b - a.',
        'Midpoint has position vector (a + b)/2, the average of the endpoints.',
        'For a ratio m : n from A, P = A + m/(m+n)(B - A).'
      ],
      terms: [
        ['position vector', 'The vector from the origin to a point, giving its coordinates.'],
        ['midpoint', 'The point halfway between two points; its position vector is the average of their position vectors.'],
        ['ratio division', 'Dividing a segment AB so that AP : PB = m : n, giving P = A + m/(m+n)(B - A).'],
        ['origin', 'The fixed reference point O from which position vectors are measured.']
      ],
      facts: [
        ['What is the midpoint of A(1, 5) and B(7, -1)?', '(4, 2);4, 2;x=4 y=2', 'Average the coordinates: ((1+7)/2, (5-1)/2) = (4, 2).', 'Average the x- and y-coordinates separately.'],
        ['A and B have position vectors a and b. What is the position vector of the midpoint of AB?', '(a+b)/2;1/2(a+b);(a + b)/2', 'The midpoint is the average of the position vectors: (a + b)/2.', 'Average a and b.'],
        ['If P divides AB in the ratio 1 : 2 from A, what fraction of AB is AP?', '1/3', 'AP is 1 part out of 1 + 2 = 3 equal parts.', 'Add the ratio parts for the denominator.'],
        ['A and B have position vectors a and b. What is \\vec{AB}?', 'b-a;b - a', '\\vec{AB} = \\vec{OB} - \\vec{OA} = b - a.', 'End vector minus start vector.']
      ],
      calcs: [
        ['A(1, 2) and B(7, 10). M is the midpoint of AB. Find the y-coordinate of M.', 6, 'Average the y-coordinates: (2 + 10)/2 = 6.', 0.001, '6', 'Average 2 and 10.'],
        ['P has position vector (4, -1) and Q has (10, 5). R divides PQ in the ratio 1 : 2 from P. Find the x-coordinate of R.', 6, 'R = P + 1/3(Q - P) = (4, -1) + 1/3(6, 6) = (6, 1). The x-coordinate is 6.', 0.001, '6', 'R is one third of the way from P to Q.']
      ],
      choice: ['M is the midpoint of AB. The position vectors of A and B are a and b. What is \\vec{OM}?', ['(a + b)/2', '(a - b)/2', '2(a + b)', 'b - a'], 0, 'The midpoint position vector is the average (a + b)/2.', 'Average the two position vectors.'],
      written: {
        p: 'A has position vector a and B has position vector b. P divides AB in the ratio 3 : 1 from A. Find the position vector of P in terms of a and b, showing your working.',
        kp: [
          ['find fraction along AB', ['3/4', '3/(3+1)', 'three quarters']],
          ['write AB as b - a', ['b - a', 'AB = b - a', '\\vec{AB} = b - a']],
          ['use OP = OA + fraction of AB', ['a + 3/4(b - a)', 'a + 3/4(b-a)', 'OA + 3/4 AB']],
          ['simplify to 1/4 a + 3/4 b', ['1/4 a + 3/4 b', '(a + 3b)/4', '1/4a + 3/4b']]
        ],
        min: 3,
        model: 'P divides AB in the ratio 3 : 1, so AP is 3/4 of AB. Now AB = b - a. Therefore OP = OA + AP = a + 3/4(b - a) = a + 3/4 b - 3/4 a = 1/4 a + 3/4 b.',
        w: 'Use OP = OA + (fraction of AB) × AB, with fraction 3/(3+1) = 3/4.',
        h: 'Start with a + 3/4(b - a), then collect the a terms.'
      }
    },
    {
      id: 'vectors-problem-solving', sec: 'vectors', sp: '5.1', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Vector problem-solving with scalars and geometry',
      summary: 'Solve multi-step vector problems by equating components, using parallelism, magnitude and collinearity.',
      teach: 'Many vector problems combine two ideas. Equal vectors have equal components, so if k a + l b = m a + n b and a, b are not parallel, the coefficients of a and b must match. Parallel vectors are scalar multiples, so if \\vec{AB} is parallel to \\vec{CD}, then \\vec{CD} = k\\vec{AB} for some scalar k. Collinear points have parallel connecting vectors. When a magnitude is given, square both sides to solve for an unknown component, and remember to reject a negative length. Draw a clear sketch labelling every vector before writing equations.',
      examples: [
        'If \\colvec{p}{4} is parallel to \\colvec{3}{2}, then \\colvec{p}{4} = k\\colvec{3}{2}. Comparing vertical components gives 2k = 4, so k = 2 and p = 3k = 6.',
        'If A, B and C are collinear with \\vec{AB} = \\colvec{2}{-3} and \\vec{BC} = \\colvec{-4}{k}, then \\vec{BC} = m\\vec{AB}. From the first components, -4 = 2m, so m = -2; then k = -2 × (-3) = 6.',
        'If \\vec{v} = \\colvec{x}{5} and |v| = 13, then x^2 + 5^2 = 13^2, so x^2 = 144 and x = 12 or -12. Both directions are possible unless the diagram or wording chooses one.',
        'Given a = \\colvec{2}{-1} and b = \\colvec{1}{3}, 2a + 3b = \\colvec{4}{-2} + \\colvec{3}{9} = \\colvec{7}{7}. Check by adding components separately.'
      ],
      analogy: 'Parallel vectors are the same recipe at different scales: one is a number of copies of the other. Compare the ingredients (components) to find the scale factor.',
      formal: 'Step 1: sketch or write down the known vectors and the unknown. Step 2: for parallel vectors write one as k times the other. Step 3: compare corresponding components to form equations. Step 4: for magnitude use |v|^2 = x^2 + y^2. Step 5: for collinearity show two connecting vectors are scalar multiples sharing a point.',
      faded: {
        prompt: 'Complete the last step: \\colvec{k}{6} is parallel to \\colvec{2}{3}. Find k.',
        steps: ['Write \\colvec{k}{6} = m\\colvec{2}{3}.', 'Compare vertical components: 3m = 6, so m = 2.', 'Now compare horizontal components: k = 2m.'],
        answer: '4', accept: ['4'],
        hint: 'Substitute m = 2 into k = 2m.',
        why: 'k = 2 × 2 = 4.'
      },
      misconception: 'maths-vector-direction',
      reteach: 'For parallel vectors write one as k times the other and compare components. For magnitude square the equation |v|^2 = x^2 + y^2; for collinear points show connecting vectors are parallel.',
      teachBack: [
        'Parallel vectors satisfy one = k times the other; compare components to find k.',
        'Equal vectors have equal components, so coefficients of non-parallel base vectors can be equated.',
        'For magnitude use x^2 + y^2 = |v|^2; collinear points need parallel connecting vectors.'
      ],
      terms: [
        ['collinear', 'Points on the same straight line; connecting vectors are scalar multiples.'],
        ['scalar parameter', 'The number k such that one parallel vector equals k times another.'],
        ['equating components', 'Setting the horizontal parts equal and the vertical parts equal for two equal vectors.'],
        ['magnitude equation', 'Writing |v|^2 = x^2 + y^2 to solve for an unknown component.']
      ],
      facts: [
        ['Find k if \\colvec{k}{4} is parallel to \\colvec{3}{2}.', '6', 'Scale factor from bottom component is 4/2 = 2, so k = 3 × 2 = 6.', 'Find the scale factor from the matching component.'],
        ['If a = \\colvec{2}{-1} and b = \\colvec{1}{3}, what is the horizontal component of 2a + 3b?', '7', '2 × 2 + 3 × 1 = 4 + 3 = 7.', 'Multiply each vector by its scalar first.'],
        ['If \\vec{AB} = \\colvec{x}{5} has magnitude 13, what is the positive value of x?', '12', 'x^2 + 5^2 = 13^2, so x^2 = 169 - 25 = 144 and x = 12.', 'Use Pythagoras with 13 as the hypotenuse.'],
        ['Given 3\\colvec{2}{k} = \\colvec{6}{15}, find k.', '5', 'Comparing bottom components: 3k = 15, so k = 5.', 'Multiply out the left side and compare components.']
      ],
      calcs: [
        ['a = \\colvec{2}{3} and b = \\colvec{-1}{4}. Find the vertical component of 3a - 2b.', 1, '3 × 3 = 9 and 2 × 4 = 8, so 9 - 8 = 1.', 0.001, '1', 'Work out the y-components only.'],
        ['A(1, 2), B(4, 6) and C(k, 10) are collinear. Find k.', 7, '\\vec{AB} = \\colvec{3}{4} and \\vec{BC} = \\colvec{k-4}{4}. Equal vertical components mean the same scale factor 1, so k - 4 = 3 and k = 7.', 0.001, '7', 'Find AB first, then match the vertical component of BC.']
      ],
      choice: ['If \\vec{AB} = \\colvec{2}{-3} and \\vec{BC} = \\colvec{-4}{k}, and A, B and C are collinear, what is k?', ['6', '-6', '3', '-3'], 0, 'For collinear points, \\vec{BC} is a scalar multiple of \\vec{AB}. From the top components, -4 = -2 × 2, so the scale factor is -2; k = -2 × (-3) = 6.', 'Find the scale factor from the horizontal components.'],
      written: {
        p: 'A(1, 2), B(4, 6) and C(7, k) are collinear. Find k using vectors and explain your method.',
        kp: [
          ['find AB and BC', ['(3, 4)', '\\colvec{3}{4}', '(6, k-2)', '\\colvec{6}{k-2}']],
          ['use scalar multiple for collinear points', ['scalar multiple', 'parallel', 'BC = 2AB', 'scale factor 2']],
          ['solve and give k = 10', ['k = 10', 'k=10', '10']]
        ],
        min: 2,
        model: '\\vec{AB} = \\colvec{3}{4} and \\vec{AC} = \\colvec{6}{k-2}. For collinear points the vectors are parallel, so \\vec{AC} is a scalar multiple of \\vec{AB}. Comparing horizontal components gives scale factor 6/3 = 2, so k - 2 = 2 × 4 = 8 and k = 10.',
        w: 'Use two connecting vectors from the same point, or note that equal x-steps of 3 require equal y-steps of 4.',
        h: 'Find AB = (3, 4) and AC = (6, k - 2); AC must be 2AB.'
      }
    }
  ];
});
