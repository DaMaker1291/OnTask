/*
 * Real recent past-paper questions for Round 23:
 * Edexcel International GCSE Mathematics A (4MA1) Higher, June and November
 * 2023-2025, and OCR Level 3 FSMQ Additional Mathematics (6993), June
 * 2023-2025 (the OCR 6993 qualification has a June series only).
 *
 * Every prompt is from the official question paper PDF in url; every answer
 * and mark-scheme point is from the official mark scheme PDF in markSchemeUrl.
 * PDFs were downloaded and checked before writing this file.
 */
'use strict';

const PEARSON = 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/Mathematics-A/2016/Exam-materials/';
function edexcel(paperCode, session, year, qp, ms) {
  return {
    board: 'Edexcel', code: '4MA1', paperCode: paperCode, session: session, year: year,
    paperTitle: 'Edexcel International GCSE Mathematics A, Paper ' + paperCode.split('/')[1] + ' (Higher Tier)',
    url: PEARSON + qp, markSchemeUrl: PEARSON + ms
  };
}
function ocr(session, year, qp, ms) {
  return {
    board: 'OCR', code: '6993', paperCode: '6993/01', session: session, year: year,
    paperTitle: 'OCR Level 3 FSMQ Additional Mathematics, Paper 1 (6993/01)',
    url: 'https://www.ocr.org.uk/Images/' + qp + '-question-paper.pdf',
    markSchemeUrl: 'https://www.ocr.org.uk/Images/' + ms + '-mark-scheme.pdf'
  };
}

const Jun23_1H = edexcel('4MA1/1H', 'Jun 2023', 2023, '4ma1-1h-que-20230520.pdf', '4ma1-1h-rms-20230824.pdf');
const Jun23_2H = edexcel('4MA1/2H', 'Jun 2023', 2023, '4ma1-2h-que-20230608.pdf', '4ma1-2h-rms-20230824.pdf');
const Nov23_1H = edexcel('4MA1/1H', 'Nov 2023', 2023, '4ma1-1h-que-20231109.pdf', '4ma1-1h-rms-20240125.pdf');
const Nov23_2H = edexcel('4MA1/2H', 'Nov 2023', 2023, '4ma1-2h-que-20231111.pdf', '4ma1-2h-rms-20240125.pdf');
const Jun24_1H = edexcel('4MA1/1H', 'Jun 2024', 2024, '4ma1-1h-que-20240517.pdf', '4ma1-1h-rms-20240822.pdf');
const Jun24_2H = edexcel('4MA1/2H', 'Jun 2024', 2024, '4ma1-2h-que-20240604.pdf', '4ma1-2h-rms-20240822.pdf');
const Nov24_1H = edexcel('4MA1/1H', 'Nov 2024', 2024, '4ma1-1h-que-20241107.pdf', '4ma1-1h-rms-20250123.pdf');
const Nov24_2H = edexcel('4MA1/2H', 'Nov 2024', 2024, '4ma1-2h-que-20241109.pdf', '4ma1-2h-rms-20250123.pdf');
const Jun25_1H = edexcel('4MA1/1H', 'Jun 2025', 2025, '4ma1-1h-que-20250516.pdf', '4ma1-1h-rms-20250821.pdf');
const Jun25_2H = edexcel('4MA1/2H', 'Jun 2025', 2025, '4ma1-2h-que-20250605.pdf', '4ma1-2h-rms-20250821.pdf');

const Jun23 = ocr('Jun 2023', 2023, '704596', '704598');
const Jun24 = ocr('Jun 2024', 2024, '727373', '727375');
const Jun25 = ocr('Jun 2025', 2025, '753118', '753120');

const NUMBER = ['maths4ma1-integer-operations-order', 'maths4ma1-hcf-lcm-prime-factors', 'maths4ma1-fraction-operations', 'maths4ma1-fractions-of-amounts-word-problems', 'maths4ma1-decimals-rounding-estimation', 'maths4ma1-recurring-decimals-to-fractions', 'maths4ma1-index-laws-higher', 'maths4ma1-negative-and-fractional-indices', 'maths4ma1-surds-and-rationalising', 'maths4ma1-set-language-venn-diagrams', 'maths4ma1-sets-subsets-counts-higher', 'maths4ma1-number-problem-solving-calculators', 'maths4ma1-calculator-methods-checking'];
const RATIO = ['maths4ma1-percentage-increase-decrease', 'maths4ma1-reverse-percentages', 'maths4ma1-compound-interest-depreciation', 'maths4ma1-ratio-sharing', 'maths4ma1-ratio-problem-solving-maps', 'maths4ma1-direct-inverse-proportion', 'maths4ma1-upper-lower-bounds', 'maths4ma1-bounds-calculations', 'maths4ma1-standard-form', 'maths4ma1-standard-form-calculations', 'maths4ma1-algebraic-proportion-construction', 'maths4ma1-inverse-proportion-equations'];
const ALGEBRA = ['maths4ma1-algebraic-notation-expressions', 'maths4ma1-writing-formulae-from-context', 'maths4ma1-expanding-triple-brackets', 'maths4ma1-factorising-harder-quadratics', 'maths4ma1-completing-the-square', 'maths4ma1-algebraic-fractions-simplify', 'maths4ma1-algebraic-fractions-add-subtract', 'maths4ma1-algebraic-proof-identities', 'maths4ma1-mixed-two-topic-problem-solving', 'maths4ma1-substitution-formulae', 'maths4ma1-rearranging-formulae', 'maths4ma1-linear-equations-both-sides', 'maths4ma1-linear-equations-fractions', 'maths4ma1-simultaneous-elimination', 'maths4ma1-simultaneous-word-problems', 'maths4ma1-simultaneous-linear-quadratic', 'maths4ma1-quadratic-factorising-solve', 'maths4ma1-quadratic-formula', 'maths4ma1-quadratic-completing-square-solve', 'maths4ma1-quadratic-discriminant', 'maths4ma1-linear-inequalities', 'maths4ma1-quadratic-inequalities'];
const SEQUENCES = ['maths4ma1-nth-term-linear-sequences', 'maths4ma1-nth-term-quadratic-sequences', 'maths4ma1-geometric-and-other-sequences', 'maths4ma1-arithmetic-series-sum', 'maths4ma1-sequence-problem-solving', 'maths4ma1-function-notation-domain-range', 'maths4ma1-composite-functions', 'maths4ma1-inverse-functions', 'maths4ma1-functions-problem-solving'];
const GRAPHS = ['maths4ma1-straight-line-graphs-gradient-intercept', 'maths4ma1-gradient-parallel-perpendicular-lines', 'maths4ma1-line-equations-from-coordinates', 'maths4ma1-quadratic-graphs-parabolas', 'maths4ma1-cubic-reciprocal-graphs', 'maths4ma1-trig-graphs-sin-cos-tan', 'maths4ma1-graph-transformations', 'maths4ma1-drawing-graphs-from-tables', 'maths4ma1-simultaneous-equations-graphically', 'maths4ma1-solving-equations-graphically', 'maths4ma1-distance-velocity-time-graphs', 'maths4ma1-graph-problem-solving-contexts'];
const GEOMETRY = ['maths4ma1-angle-facts-parallel-lines', 'maths4ma1-triangle-angle-properties', 'maths4ma1-polygon-angles', 'maths4ma1-regular-polygons-problem-solving', 'maths4ma1-symmetry-line-rotational', 'maths4ma1-units-and-compound-measures', 'maths4ma1-constructions-and-loci', 'maths4ma1-circle-theorems-angles', 'maths4ma1-circle-theorems-cyclic-quadrilaterals', 'maths4ma1-circle-theorems-tangents-chords', 'maths4ma1-circle-theorem-problem-solving', 'maths4ma1-geometrical-proof-reasoning', 'maths4ma1-bearings-scale-drawings', 'maths4ma1-transformations-translation-reflection', 'maths4ma1-transformations-rotation-enlargement', 'maths4ma1-transformations-combined-describing', 'maths4ma1-pythagoras-theorem', 'maths4ma1-trig-ratios-right-triangles', 'maths4ma1-angles-elevation-depression', 'maths4ma1-sine-rule', 'maths4ma1-cosine-rule', 'maths4ma1-area-triangle-sine', 'maths4ma1-3d-pythagoras-and-trigonometry', 'maths4ma1-arcs-sectors-segments', 'maths4ma1-mensuration-composite-shapes', 'maths4ma1-volume-surface-area-prisms-cylinders', 'maths4ma1-spheres-cones-pyramids', 'maths4ma1-similar-shapes-length-area-volume', 'maths4ma1-similarity-problem-solving'];
const VECTORS = ['maths4ma1-column-vectors', 'maths4ma1-vector-magnitude', 'maths4ma1-geometric-vectors-addition', 'maths4ma1-geometric-vectors-proof', 'maths4ma1-position-vectors-midpoints', 'maths4ma1-vectors-problem-solving'];
const CALCULUS = ['maths4ma1-differentiation-powers', 'maths4ma1-differentiation-polynomials', 'maths4ma1-tangents-and-normals', 'maths4ma1-stationary-points', 'maths4ma1-maxima-minima-problems', 'maths4ma1-rates-of-change', 'maths4ma1-differentiation-kinematics', 'maths4ma1-calculus-curve-sketching', 'maths4ma1-calculus-problem-solving'];
const STATS = ['maths4ma1-data-charts-tables', 'maths4ma1-stem-leaf-scatter-correlation', 'maths4ma1-histograms-frequency-density', 'maths4ma1-cumulative-frequency-curves', 'maths4ma1-averages-mean-median-mode', 'maths4ma1-mean-from-frequency-table', 'maths4ma1-spread-range-iqr-quartiles', 'maths4ma1-comparing-distributions-outliers', 'maths4ma1-probability-basic-scale', 'maths4ma1-combined-events-sample-space', 'maths4ma1-relative-frequency-experimental', 'maths4ma1-sets-probability-venn', 'maths4ma1-tree-diagrams-independent', 'maths4ma1-conditional-probability-trees', 'maths4ma1-independent-dependent-events', 'maths4ma1-probability-problem-solving'];

const F_ALGEBRA = ['fsmq-algebra-notation', 'fsmq-index-laws-multiply-divide', 'fsmq-index-laws-powers-negative-zero', 'fsmq-expanding-brackets', 'fsmq-factorising-common-difference-squares', 'fsmq-factorising-monic-quadratics', 'fsmq-factorising-harder-quadratics', 'fsmq-quadratic-formula', 'fsmq-discriminant', 'fsmq-completing-square-form', 'fsmq-completing-square-solve', 'fsmq-surds-simplify', 'fsmq-surds-add-subtract', 'fsmq-surds-multiply-rationalise', 'fsmq-algebraic-fractions-simplify', 'fsmq-algebraic-fractions-add', 'fsmq-polynomials-add-subtract-multiply', 'fsmq-polynomial-division', 'fsmq-factor-theorem', 'fsmq-cubic-factorising', 'fsmq-function-notation', 'fsmq-proof-identities', 'fsmq-proof-reasoning', 'fsmq-simultaneous-linear-elimination', 'fsmq-simultaneous-linear-substitution', 'fsmq-simultaneous-linear-quadratic', 'fsmq-equations-from-context', 'fsmq-linear-inequalities', 'fsmq-quadratic-inequalities', 'fsmq-inequalities-two-variables', 'fsmq-recurrence-notation', 'fsmq-recurrence-modelling', 'fsmq-arithmetic-sequences', 'fsmq-arithmetic-series', 'fsmq-geometric-sequences', 'fsmq-geometric-series', 'fsmq-limiting-sum'];
const F_ENUM = ['fsmq-binomial-expansion', 'fsmq-binomial-coefficients', 'fsmq-binomial-finding-terms', 'fsmq-product-rule', 'fsmq-factorial-notation', 'fsmq-permutations-npr', 'fsmq-permutations-restrictions', 'fsmq-combinations-ncr', 'fsmq-combinations-selection', 'fsmq-tree-diagrams', 'fsmq-two-way-tables', 'fsmq-venn-diagrams', 'fsmq-binomial-distribution', 'fsmq-probability-basics', 'fsmq-probability-combined', 'fsmq-binomial-probability', 'fsmq-data-sampling', 'fsmq-hypothesis-testing-basics'];
const F_COORD = ['fsmq-distance-between-points', 'fsmq-midpoint', 'fsmq-gradient', 'fsmq-equation-of-a-line', 'fsmq-parallel-perpendicular-lines', 'fsmq-circle-equation', 'fsmq-circle-completing-square', 'fsmq-circle-diameter-tangent', 'fsmq-linear-inequalities-context', 'fsmq-feasible-region', 'fsmq-objective-function', 'fsmq-linear-programming-solve', 'fsmq-graphs-linear-quadratic', 'fsmq-graphs-trig-exponential'];
const F_TRIG = ['fsmq-trig-ratios-any-angle', 'fsmq-trig-graphs-exact-values', 'fsmq-sine-rule', 'fsmq-cosine-rule', 'fsmq-area-triangle', 'fsmq-ambiguous-case', 'fsmq-tan-identity', 'fsmq-pythagorean-identity', 'fsmq-trig-equations-sin-cos', 'fsmq-trig-equations-tan-quadratic', 'fsmq-trig-2d-problems', 'fsmq-trig-3d-problems', 'fsmq-radians-enrichment'];
const F_CALC = ['fsmq-differentiation-first-principles', 'fsmq-differentiate-powers', 'fsmq-differentiate-sums', 'fsmq-gradient-rate-of-change', 'fsmq-tangent-gradient', 'fsmq-tangent-equation', 'fsmq-normal-equation', 'fsmq-stationary-points', 'fsmq-nature-stationary-points', 'fsmq-curve-sketching', 'fsmq-optimisation-intro', 'fsmq-optimisation-context', 'fsmq-integrate-powers', 'fsmq-reverse-differentiation-constant', 'fsmq-indefinite-vs-definite', 'fsmq-definite-integrals', 'fsmq-area-under-curve', 'fsmq-area-curve-crosses-axis', 'fsmq-area-between-curves', 'fsmq-kinematics-variable-differentiation', 'fsmq-kinematics-variable-integration', 'fsmq-constant-acceleration', 'fsmq-kinematics-context'];
const F_NUM = ['fsmq-change-of-sign', 'fsmq-locating-roots', 'fsmq-iteration', 'fsmq-numerical-failure', 'fsmq-chord-gradient', 'fsmq-improving-gradient', 'fsmq-rectangular-strips', 'fsmq-trapezium-rule', 'fsmq-over-under-estimate', 'fsmq-improving-trapezium', 'fsmq-numerical-context'];
const F_EXP = ['fsmq-exponential-graph', 'fsmq-exponential-transformations', 'fsmq-log-inverse', 'fsmq-log-laws', 'fsmq-log-equations', 'fsmq-reduction-exponential', 'fsmq-reduction-power', 'fsmq-estimating-k-a', 'fsmq-estimating-k-n', 'fsmq-solving-a-power-x', 'fsmq-growth-decay', 'fsmq-exponential-modelling'];

function kp(label, any) { return { label: label, any: Array.isArray(any) ? any : [any] }; }
function W(id, subject, paper, questionRef, prompt, keyPoints, model, why, reteach, topics, lessonIds) {
  return Object.assign({ id: id, subject: subject }, paper, {
    questionRef: questionRef, prompt: prompt, marks: keyPoints.length, questionType: 'written',
    minPoints: keyPoints.length, keyPoints: keyPoints, model: model, why: why, reteach: reteach,
    topics: topics, lessonIds: lessonIds
  });
}

const questions = [
  // ---------------------------------------------------------------- 4MA1 Number
  W('edexcel-4ma1-jun2024-1h-q3', 'maths', Jun24_1H, 'Q3',
    'Find the highest common factor (HCF) of 72 and 108.\nShow your working clearly.',
    [
      kp('writes 72 and 108 as products of prime factors', ['72 = 2^3 x 3^2', '72 = 2^3 × 3^2', '72 = 2³ × 3²', '108 = 2^2 x 3^3', '108 = 2^2 × 3^3', '108 = 2² × 3³']),
      kp('uses the lowest powers to get HCF = 36', ['hcf = 36', 'hcf is 36', '2^2 x 3^2 = 36', '2² × 3² = 36', '36'])
    ],
    '72 = 2^3 × 3^2 and 108 = 2^2 × 3^3. The HCF uses the lowest power of each prime: 2^2 × 3^2 = 36.',
    'The official mark scheme gives M1 for correct prime factorisation or a correct factor method, and A1 for 36.',
    'Write both numbers as prime factor products, then take the smallest power of each prime that appears in both.',
    ['hcf', 'prime factors', 'number'], NUMBER),
  W('edexcel-4ma1-jun2025-1h-q4', 'maths', Jun25_1H, 'Q4',
    '(a) x^5 × x^7 = x^m. Find the value of m.\n(b) y^8 ÷ y^3 = y^n. Find the value of n.\n(c) Simplify fully (5a^4r^2)^3.',
    [
      kp('adds powers for multiplication: m = 12', ['m = 12', 'm=12', '12']),
      kp('subtracts powers for division: n = 5', ['n = 5', 'n=5', '5']),
      kp('cubes the coefficient: 125', ['125']),
      kp('multiplies both indices to get a^12 r^6', ['a^12 r^6', 'a^12r^6', 'a^12 r^6'])
    ],
    'x^5 × x^7 = x^(5+7) = x^12, so m = 12. y^8 ÷ y^3 = y^(8-3) = y^5, so n = 5. (5a^4r^2)^3 = 5^3 × a^(4×3) × r^(2×3) = 125a^12 r^6.',
    'The mark scheme gives B1 for m = 12, B1 for n = 5, and B2 for 125a^12 r^6 (B1 for a partially correct product).',
    'For powers of the same letter, add indices when multiplying and subtract when dividing. For a power of a product, apply the outside index to every factor.',
    ['indices', 'index laws', 'powers'], NUMBER),
  W('edexcel-4ma1-nov2024-1h-q17a', 'maths', Nov24_1H, 'Q17(a)',
    'Express √675 in the form n√27, where n is a positive integer.',
    [
      kp('writes 675 = 25 × 27 and simplifies to 5√27', ['5√27', '5√(27)', '5 root 27'])
    ],
    '√675 = √(25 × 27) = √25 × √27 = 5√27.',
    'The mark scheme gives B1 for 5√27.',
    'Look for the largest square factor of 675. Here 675 = 25 × 27, and √25 = 5.',
    ['surds', 'simplifying surds'], NUMBER),

  // ---------------------------------------------------------------- 4MA1 Ratio
  W('edexcel-4ma1-jun2025-1h-q2', 'maths', Jun25_1H, 'Q2',
    'Anna makes cups. Each cup costs 6 Swiss francs to make.\nAnna puts the cups into boxes to sell. Each box contains 4 cups.\nAnna sells 80 boxes of cups for a total of 2160 Swiss francs.\n(a) Work out the percentage profit Anna makes. Show your working clearly.\nThe height of each cup is 9 cm, correct to the nearest cm.\n(b) Write down the lower bound of the height.\nThe weight of each cup is 120 g, correct to the nearest 10 g.\n(c) Write down the upper bound of the weight.',
    [
      kp('finds the total number of cups: 80 × 4 = 320', ['80 x 4 = 320', '80 × 4 = 320', '320 cups', '320']),
      kp('finds the total cost: 320 × 6 = 1920 francs', ['320 x 6 = 1920', '320 × 6 = 1920', '1920']),
      kp('finds the profit: 2160 - 1920 = 240 francs', ['2160 - 1920 = 240', 'profit = 240', '240']),
      kp('works out percentage profit = 12.5%', ['12.5%', '12.5 %', '12.5 percent']),
      kp('lower bound of 9 cm to nearest cm is 8.5 cm', ['8.5 cm', '8.5']),
      kp('upper bound of 120 g to nearest 10 g is 125 g', ['125 g', '125'])
    ],
    'Total cups = 80 × 4 = 320. Total cost = 320 × 6 = 1920 francs. Profit = 2160 - 1920 = 240 francs. Percentage profit = 240/1920 × 100 = 12.5%.\n(b) Lower bound = 9 - 0.5 = 8.5 cm.\n(c) Upper bound = 120 + 5 =125 g.',
    'The mark scheme gives method marks for the number of cups, total cost, profit and percentage profit, then B1 for 8.5 cm and B1 for 125 g.',
    'Percentage profit = (profit ÷ cost) × 100. For bounds, add or subtract half the rounded unit.',
    ['percentages', 'profit', 'bounds', 'upper and lower bounds'], RATIO),
  W('edexcel-4ma1-jun2024-1h-q4', 'maths', Jun24_1H, 'Q4',
    'Ava records the number of kilometres she drives each month.\nIn April, Ava drove 943 kilometres.\nThis is 15% more than the number of kilometres she drove in March.\nWork out the number of kilometres Ava drove in March.',
    [
      kp('recognises 943 km is 115% of the March distance', ['115%', '1.15', '943 is 115%']),
      kp('divides 943 by 1.15', ['943 ÷ 1.15', '943 / 1.15', '943 ÷ 115']),
      kp('gives the answer 820 km', ['820 km', '820'])
    ],
    '943 km is 115% of the March distance. March distance = 943 ÷ 1.15 = 820 km.',
    'The mark scheme gives M1 for 943 ÷ 1.15 or equivalent, and A1 for 820.',
    'For reverse percentages, divide by the decimal multiplier. A 15% increase has multiplier 1.15.',
    ['reverse percentages', 'percentages'], RATIO),
  W('edexcel-4ma1-nov2024-1h-q7', 'maths', Nov24_1H, 'Q7',
    'Shop A and Shop B have offers for buying the same type of laptop. The normal price in Shop A is different from the normal price in Shop B.\nShop A: normal price £475, get 16% off the normal price.\nShop B: get 15% off the normal price, only pay £408.\nWhich shop gives more money off its normal price? Show your working clearly.',
    [
      kp('works out Shop A money off: 16% of £475 = £76', ['0.16 x 475 = 76', '16% of 475 = 76', '£76', '76']),
      kp('works out Shop B normal price: 408 ÷ 0.85 = £480', ['408 ÷ 0.85 = 480', '408 / 0.85 = 480', '£480', '480']),
      kp('works out Shop B money off: £480 - £408 = £72', ['480 - 408 = 72', '£72', '72']),
      kp('concludes Shop A gives more money off', ['shop a gives more', 'shop a gives the greater', 'shop a'])
    ],
    'Shop A: 16% of 475 = 0.16 × 475 = £76 off. Shop B: 408 is 85% of the normal price, so normal price = 408 ÷ 0.85 = £480. Shop B money off = 480 - 408 = £72. £76 > £72, so Shop A gives more money off.',
    'The mark scheme gives marks for the Shop A discount, the Shop B normal price, the Shop B discount and the conclusion.',
    'Find each discount separately. For Shop B, first find the normal price by reverse percentage.',
    ['percentages', 'percentage decrease', 'reverse percentages'], RATIO),

  // ---------------------------------------------------------------- 4MA1 Algebra
  W('edexcel-4ma1-jun2025-1h-q6', 'maths', Jun25_1H, 'Q6',
    '(a) Solve x - 4 = (3 + 2x)/6. Show clear algebraic working.\n(b) (i) Factorise y^2 - 11y + 30.\n(ii) Hence solve y^2 - 11y + 30 = 0.',
    [
      kp('multiplies both sides by 6: 6(x - 4) = 3 + 2x', ['6(x - 4) = 3 + 2x', '6x - 24 = 3 + 2x']),
      kp('collects terms to get 4x = 27', ['4x = 27']),
      kp('solves to x = 27/4', ['x = 27/4', 'x=27/4', '27/4', '6.75']),
      kp('factorises y^2 - 11y + 30 as (y - 6)(y - 5)', ['(y - 6)(y - 5)', '(y-6)(y-5)', '(y - 5)(y - 6)']),
      kp('gives y = 6', ['y = 6', 'y=6', 'y = 6 or']),
      kp('gives y = 5', ['y = 5', 'y=5', 'or y = 5'])
    ],
    '(a) Multiply by 6: 6(x - 4) = 3 + 2x, so 6x - 24 = 3 + 2x. Then 4x = 27, so x = 27/4.\n(b)(i) y^2 - 11y + 30 = (y - 6)(y - 5).\n(ii) (y - 6)(y - 5) = 0, so y = 6 or y = 5.',
    'The mark scheme gives 3 marks for solving the linear equation (multiply by 6, collect terms, answer), 2 marks for the factorisation and 1 mark for both solutions.',
    'Multiply every term by 6 to clear the fraction, then collect x on one side. For the quadratic, find two numbers with product 30 and sum -11.',
    ['linear equations', 'factorising quadratics', 'solving quadratics', 'algebra'], ALGEBRA),
  W('edexcel-4ma1-nov2024-1h-q8', 'maths', Nov24_1H, 'Q8',
    '(a) (i) Factorise x^2 + 5x - 24.\n(ii) Hence solve x^2 + 5x - 24 = 0.\n(b) Solve the inequality 3y + 5 > 7y - 10. Show clear algebraic working.',
    [
      kp('factorises as (x + 8)(x - 3)', ['(x + 8)(x - 3)', '(x+8)(x-3)', '(x - 3)(x + 8)']),
      kp('solves x = -8 or x = 3', ['x = -8 or x = 3', 'x = 3 or x = -8', 'x = -8, x = 3']),
      kp('rearranges the inequality to 15 > 4y', ['15 > 4y', '15>4y']),
      kp('divides by 4 to get y < 15/4', ['y < 15/4', 'y<15/4', 'y < 3.75', '15/4']),
      kp('states the final inequality clearly', ['y < 15/4', 'y < 3.75', '15/4'])
    ],
    '(a)(i) x^2 + 5x - 24 = (x + 8)(x - 3).\n(ii) x + 8 = 0 or x - 3 = 0, so x = -8 or x = 3.\n(b) 3y + 5 > 7y - 10. Add 10 and subtract 3y: 15 > 4y, so y < 15/4 (or y < 3.75).',
    'The mark scheme gives B2 for (x + 8)(x - 3), B1 for both roots, and 3 marks for the inequality (rearrange, divide by 4, y < 15/4).',
    'For the quadratic, find two numbers with product -24 and sum 5. For the inequality, collect y terms on one side and numbers on the other; dividing by a positive 4 keeps the sign.',
    ['factorising quadratics', 'solving quadratics', 'linear inequalities', 'algebra'], ALGEBRA),
  W('edexcel-4ma1-nov2023-2h-q16', 'maths', Nov23_2H, 'Q16',
    'Expand and simplify (2x + 3)(x - 5)(x + 4).',
    [
      kp('expands two brackets correctly: (x - 5)(x + 4) = x^2 - x - 20', ['x^2 - x - 20', 'x² - x - 20']),
      kp('multiplies by (2x + 3): 2x^3 + x^2 - 43x - 60', ['2x^3 + x^2 - 43x - 60', '2x^3+x^2-43x-60', '2x³ + x² - 43x - 60']),
      kp('gives the fully simplified cubic', ['2x^3 + x^2 - 43x - 60', '2x^3+x^2-43x-60', '2x³ + x² - 43x - 60'])
    ],
    '(x - 5)(x + 4) = x^2 - x - 20. Then (2x + 3)(x^2 - x - 20) = 2x^3 - 2x^2 - 40x + 3x^2 - 3x - 60 = 2x^3 + x^2 - 43x - 60.',
    'The mark scheme gives marks for expanding a pair of brackets, completing the expansion and simplifying to 2x^3 + x^2 - 43x - 60.',
    'Multiply two brackets first, then multiply every term of the result by each term of the remaining bracket. Collect like terms carefully.',
    ['expanding brackets', 'triple brackets', 'algebra'], ALGEBRA),

  // ---------------------------------------------------------------- 4MA1 Sequences and functions
  W('edexcel-4ma1-jun2024-1h-q1', 'maths', Jun24_1H, 'Q1',
    'Here are the first four terms of an arithmetic sequence: 1, 4, 7, 10.\n(a) Find an expression, in terms of n, for the nth term of this sequence.\n(b) The nth term of a different arithmetic sequence is 5n + 17. Find the 12th term of this sequence.',
    [
      kp('identifies the common difference 3 and writes 3n - 2', ['3n - 2', '3n-2', '3n − 2']),
      kp('substitutes n = 12 into 5n + 17', ['5 x 12 + 17', '5 × 12 + 17', '5(12) + 17']),
      kp('works out the 12th term as 77', ['77'])
    ],
    '(a) The common difference is 3, so the nth term is 3n - 2 (check: n = 1 gives 1).\n(b) 12th term = 5 × 12 + 17 = 60 + 17 = 77.',
    'The mark scheme gives B2 for 3n - 2 (B1 for 3n + c) and B1 for 77.',
    'For an arithmetic sequence the nth term is 3n plus a constant. Substitute n = 1 to find the constant.',
    ['sequences', 'nth term', 'arithmetic sequence'], SEQUENCES),
  W('edexcel-4ma1-jun2023-1h-q20', 'maths', Jun23_1H, 'Q20',
    'The sum of the first 80 terms of an arithmetic series, S, is 470.\nThe 75th term of S is 14.5.\nThe sum of the first X terms of S is 171.\nWork out the value of X. Show your working clearly.',
    [
      kp('uses the sum formula: 80/2[2a + 79d] = 470', ['40(2a + 79d) = 470', '40[2a + 79d] = 470', '2a + 79d = 11.75']),
      kp('uses the 75th term: a + 74d = 14.5', ['a + 74d = 14.5', 'a+74d=14.5']),
      kp('solves to find d = 0.25', ['d = 0.25', 'd=0.25', 'd = 1/4']),
      kp('solves to find a = -4', ['a = -4', 'a=-4']),
      kp('forms the quadratic X^2 - 33X - 1368 = 0', ['x^2 - 33x - 1368 = 0', 'x² - 33x - 1368 = 0', 'x^2 - 33x - 1368']),
      kp('solves to X = 57', ['x = 57', 'x=57', '57'])
    ],
    'S80 = 80/2[2a + 79d] = 470, so 2a + 79d = 11.75. The 75th term gives a + 74d = 14.5, so 2a + 148d = 29. Subtracting: 69d = 17.25, so d = 0.25 and a = -4.\nSX = X/2[2(-4) + (X - 1)(0.25)] = 171, which simplifies to X^2 - 33X - 1368 = 0. So (X - 57)(X + 24) = 0. X must be positive, so X = 57.',
    'The mark scheme gives marks for the sum equation, the 75th-term equation, finding d and a, forming the quadratic and solving to X = 57.',
    'Write the sum formula and the nth-term formula as two equations in a and d. Solve those first, then substitute into the sum formula for X.',
    ['arithmetic series', 'sequences', 'sum of series'], SEQUENCES),
  W('edexcel-4ma1-nov2023-2h-q19', 'maths', Nov23_2H, 'Q19',
    'The functions f and g are such that f : x -> 5x + 7 and g : x -> 5/(2x - 9).\n(a) State which value of x cannot be included in any domain of g.\n(b) Find fg(4).\nThe function h is such that h : x -> 3x^2 - 12x + 8 where x > 2.\n(c) Express the inverse function h^-1 in the form h^-1 : x -> ...',
    [
      kp('states x = 4.5 is excluded because 2x - 9 = 0', ['x = 4.5', '4.5', 'x = 9/2']),
      kp('works out g(4) = -5', ['g(4) = -5', 'g(4)=-5', '-5']),
      kp('works out f(-5) = -18', ['f(-5) = -18', 'f(-5)=-18', '-18']),
      kp('completes the square: 3(x - 2)^2 - 4', ['3(x - 2)^2 - 4', '3(x-2)^2-4', '3(x - 2)² - 4']),
      kp('rearranges to (y + 4)/3 = (x - 2)^2', ['(y + 4)/3 = (x - 2)^2', '(y+4)/3=(x-2)^2', 'x = 3(y - 2)^2 - 4']),
      kp('takes the positive square root and adds 2', ['2 + sqrt((x + 4)/3)', '2 + √((x + 4)/3)', '2 + sqrt((x+4)/3)']),
      kp('gives h^-1(x) = 2 + sqrt((x + 4)/3)', ['2 + sqrt((x + 4)/3)', '2 + √((x + 4)/3)', '2+sqrt((x+4)/3)', '2 + sqrt((x+4)/3)'])
    ],
    '(a) g is undefined when 2x - 9 = 0, so x = 4.5 cannot be in the domain.\n(b) g(4) = 5/(8 - 9) = -5, then f(-5) = 5(-5) + 7 = -18.\n(c) h(x) = 3x^2 - 12x + 8 = 3(x - 2)^2 - 4. Let y = 3(x - 2)^2 - 4, so (y + 4)/3 = (x - 2)^2. Since x > 2, x - 2 = sqrt((y + 4)/3) and x = 2 + sqrt((y + 4)/3). Therefore h^-1(x) = 2 + sqrt((x + 4)/3).',
    'The mark scheme gives B1 for 4.5, 2 marks for fg(4) = -18, and 4 marks for completing the square, rearranging, taking the positive root and giving h^-1(x) = 2 + sqrt((x + 4)/3).',
    'A denominator cannot be zero. For a composite function, work from the inside out. To find an inverse, complete the square, swap x and y, then choose the sign that matches the domain.',
    ['functions', 'composite functions', 'inverse functions', 'completing the square'], SEQUENCES),

  // ---------------------------------------------------------------- 4MA1 Graphs
  W('edexcel-4ma1-jun2024-2h-q18', 'maths', Jun24_2H, 'Q18',
    'The straight line P has equation 5y + 2x = 7.\nFind the gradient of a straight line that is perpendicular to P.',
    [
      kp('rearranges 5y + 2x = 7 to get gradient of P = -2/5', ['y = -2/5 x + 7/5', 'gradient of p = -2/5', '-2/5', '-0.4']),
      kp('uses the negative reciprocal to get perpendicular gradient 5/2', ['5/2', '2.5', 'gradient = 5/2'])
    ],
    'Rearrange 5y + 2x = 7 to y = -2/5 x + 7/5, so the gradient of P is -2/5. A perpendicular line has gradient equal to the negative reciprocal: -1 ÷ (-2/5) = 5/2.',
    'The mark scheme gives M1 for the gradient of P = -2/5 and A1 for the perpendicular gradient 5/2.',
    'Rearrange into y = mx + c to read the gradient m. Perpendicular gradients multiply to -1, so use the negative reciprocal.',
    ['straight line', 'gradient', 'perpendicular lines'], GRAPHS),
  W('edexcel-4ma1-nov2023-1h-q24', 'maths', Nov23_1H, 'Q24',
    'The curve with equation f(x) = 5x^2 + 9x + 2 is transformed to the curve with equation g(x) = 5(x + 4)^2 + 9(x + 4) + 8 by the translation (a, b).\n(a) Write down the value of a and the value of b.\nThe graph of y = p cos(x + q)° for 0 ≤ x ≤ 360 is drawn. The graph has maximum 3, minimum -3, crosses the x-axis at x = 45 and x = 225, and has a minimum at x = 135. Given that p > 0 and 0 < q < 360:\n(b) Find the value of p and the value of q.',
    [
      kp('finds a = -4 from the shift x -> x + 4', ['a = -4', 'a=-4', '-4']),
      kp('finds b = 6 from +8 instead of +2', ['b = 6', 'b=6', '6']),
      kp('finds p = 3 from the amplitude', ['p = 3', 'p=3']),
      kp('finds q = 45 from the cosine shift', ['q = 45', 'q=45', '45'])
    ],
    '(a) g(x) replaces x by x + 4, which shifts the graph 4 left, so a = -4. The constant changes from 2 to 8, a shift of 6 up, so b = 6.\n(b) The amplitude is 3, so p = 3. The graph is y = 3 cos(x + 45)°: it has a maximum at x = 315 and a minimum at x = 135, matching cos(x + 45)°. Thus q = 45.',
    'The mark scheme gives B1 for a = -4 and b = 6, and B1 for p = 3 and q = 45.',
    'For a translation, compare how x and the constant have changed. For y = p cos(x + q), p is the amplitude and q is found from a key point such as a maximum or minimum.',
    ['transformations', 'trig graphs', 'graph transformations'], GRAPHS),
  W('edexcel-4ma1-nov2024-1h-q11', 'maths', Nov24_1H, 'Q11',
    '(a) Complete the table of values for y = 2(x + 1/x).\nTable: x = 0.5, 1, 2, 3, 4, 5, 6; y = ____, ____, 5, 6.7, ____, ____, 12.3.\n(b) On the grid, draw the graph of y = 2(x + 1/x) for 0.5 ≤ x ≤ 6.',
    [
      kp('completes y = 5 and y = 4 for x = 0.5 and x = 1', ['x = 0.5, y = 5', 'x = 1, y = 4', '5 and 4', 'y = 2(0.5 + 2) = 5', 'y = 2(1 + 1) = 4']),
      kp('completes y = 6.7, 8.5 and 10.4 for x = 3, 4 and 5', ['6.7, 8.5, 10.4', 'y = 8.5', '8.5 and 10.4']),
      kp('plots all the table points accurately', ['plot the points', 'plots the points', 'points plotted']),
      kp('draws a smooth curve through the points for 0.5 ≤ x ≤ 6', ['smooth curve', 'smooth curve through the points', 'join with a smooth curve'])
    ],
    '(a) For x = 0.5: y = 2(0.5 + 2) = 5. For x = 1: y = 2(1 + 1) = 4. For x = 3: y = 6.7 (to 1 d.p.), x = 4: y = 8.5, x = 5: y = 10.4.\n(b) Plot the points (0.5, 5), (1, 4), (2, 5), (3, 6.7), (4, 8.5), (5, 10.4), (6, 12.3) and join them with a smooth curve for 0.5 ≤ x ≤ 6.',
    'The mark scheme gives B2 for the correct y values (B1 for some correct), and B2 for a correct smooth graph through the plotted points.',
    'Substitute each x value carefully, then plot each point and join them with one smooth curve, not straight line segments.',
    ['graphs', 'substitution', 'drawing graphs'], GRAPHS),

  // ---------------------------------------------------------------- 4MA1 Geometry
  W('edexcel-4ma1-jun2024-1h-q20', 'maths', Jun24_1H, 'Q20',
    'The diagram shows a sector OABC of a circle with centre O. Angle AOC = 60°. The area of the shaded segment ABC is 38 cm².\nWork out the perimeter of the shaded segment ABC. Give your answer correct to 1 decimal place.',
    [
      kp('uses segment area = sector area - triangle area', ['1/2 r^2(π/3 - sin 60)', 'r^2(π/6 - √3/4)', 'πr^2/6 - 1/2 r^2 sin 60']),
      kp('solves for r² or r: r ≈ 20.48 cm', ['r^2 = 38/(π/6 - √3/4)', 'r = 20.48', 'r ≈ 20.48']),
      kp('finds the arc length: r × π/3 = 21.45 cm', ['r × π/3', '20.48 × π/3', '21.45']),
      kp('adds arc and chord to get perimeter 41.9 cm', ['41.9', '41.9 cm'])
    ],
    'Shaded segment area = πr²/6 - (1/2)r² sin 60° = r²(π/6 - √3/4) = 38. So r² = 38 ÷ (π/6 - √3/4) = 419.5, giving r = 20.48 cm. Arc length = r × π/3 = 21.45 cm. The chord AC equals r because triangle AOC is equilateral (60° and OA = OC). Perimeter = 21.45 + 20.48 = 41.9 cm (1 d.p.).',
    'The mark scheme gives M1 for a correct segment-area expression, M1 for solving for r, M1 for the arc length and A1 for 41.9 cm.',
    'The segment is the sector minus the triangle. Use area = (θ/360)πr² for the sector and area = 1/2 r² sin θ for the triangle.',
    ['sectors', 'segments', 'arc length', 'area'], GEOMETRY),
  W('edexcel-4ma1-jun2024-1h-q24', 'maths', Jun24_1H, 'Q24',
    'A polygon has n sides, where n > 5. The interior angles of the polygon form an arithmetic sequence. The smallest angle is 84° and the common difference is 4°.\nWork out the sum of the interior angles of the polygon.',
    [
      kp('uses the arithmetic sum formula with a = 84 and d = 4', ['n/2[2(84) + (n - 1)4]', 'n/2[168 + 4(n - 1)]', '2n^2 + 82n']),
      kp('equates the angle sum to (n - 2) × 180', ['n/2[168 + 4(n - 1)] = (n - 2) × 180', '2n^2 + 82n = 180(n - 2)', '2n² + 82n = 180n - 360', 'equating gives']),
      kp('forms the quadratic n^2 - 49n + 180 = 0', ['n^2 - 49n + 180 = 0', 'n² - 49n + 180 = 0']),
      kp('factorises (n - 45)(n - 4) = 0', ['(n - 45)(n - 4)', '(n-45)(n-4)']),
      kp('chooses n = 45 because n > 5 and angles must be below 180°', ['n = 45', 'n=45']),
      kp('works out the sum of interior angles = 7740°', ['7740', '7740°'])
    ],
    'Sum of the angles = n/2[2(84) + (n - 1)4] = 2n² + 82n. The interior angle sum is also (n - 2) × 180 = 180n - 360. Equating gives 2n² + 82n = 180n - 360, so n² - 49n + 180 = 0. Factorising: (n - 45)(n - 4) = 0, so n = 45 or n = 4. Since n > 5, n = 45. Sum = (45 - 2) × 180 = 7740°.',
    'The mark scheme gives marks for substituting into the arithmetic sum formula, equating to (n - 2) × 180, forming and solving the quadratic, choosing n = 45 and finding the sum 7740°.',
    'Write the angle sum in two ways: arithmetic series and (n - 2) × 180. Solve the resulting quadratic and reject values that do not fit a polygon.',
    ['polygon angles', 'arithmetic series', 'quadratics'], GEOMETRY),
  W('edexcel-4ma1-nov2024-1h-q2', 'maths', Nov24_1H, 'Q2',
    'Construct the angle bisector of angle ABC using a ruler and compasses. Leave all your construction arcs visible.',
    [
      kp('draws an arc from B that crosses both BA and BC', ['arc from b crossing both arms', 'arc crosses both arms', 'arc from b', 'arc that crosses ba and bc']),
      kp('draws two arcs from those crossing points and a straight line from B through the intersection', ['two arcs from the crossing points', 'line from b through the intersection', 'bisector line', 'two arcs of equal radius that intersect', 'line from b through that intersection'])
    ],
    'Place the compass point at B and draw an arc that crosses BA and BC. From each crossing point, draw two arcs of equal radius that intersect inside the angle. Draw a straight line from B through that intersection. This line is the angle bisector of angle ABC.',
    'The mark scheme gives 2 marks for a correct angle-bisector construction with all arcs visible and accurate.',
    'The key construction steps are: arc from the vertex across both arms, equal arcs from the two crossing points, then the line from the vertex.',
    ['constructions', 'angle bisector', 'loci'], GEOMETRY),

  // ---------------------------------------------------------------- 4MA1 Vectors
  W('edexcel-4ma1-jun2023-1h-q19', 'maths', Jun23_1H, 'Q19',
    'OMA, ONB, MPB and NPA are straight lines. M is the midpoint of OA. ON : NB = 1 : 5. OM = a and ON = b.\n(a) Find AN in terms of a and b.\n(b) Find the ratio AP : PN. Show your vector method clearly.',
    [
      kp('uses OA = 2a and writes AN = b - 2a', ['b - 2a', 'b-2a', '-2a + b']),
      kp('expresses a position vector or AP in two different ways using a and b', ['x(-2a + b)', 'y(6b - 2a)', 'ap = x(-2a + b)', 'op = 2a + x(-2a + b)']),
      kp('forms a pair of simultaneous equations from the vector expressions', ['6y = x', 'x = 6y', '2 - 2x = -6y']),
      kp('solves the equations to get x = 6/11 and y = 1/11', ['x = 6/11', 'x=6/11', 'y = 1/11', 'y=1/11']),
      kp('gives the ratio AP : PN = 6 : 5', ['6 : 5', '6:5', '6/11 : 5/11'])
    ],
    'M is the midpoint of OA, so OA = 2a and AN = ON - OA = b - 2a.\nFor part (b), use the straight lines to write AP in two ways, for example AP = x(b - 2a) and AP = y(6b - 2a) - 2a. Comparing coefficients gives x = 6y and 2 - 2x = -6y, so x = 6/11 and y = 1/11. Thus AP : PN = 6 : 5.',
    'The mark scheme gives B1 for b - 2a, then M2 for writing a vector in two ways, M1 for a pair of equations, and A1 for the ratio 6 : 5.',
    'Write OA as 2a and OB as 6b. Choose a vector on a straight line, write it in two ways using scalar multiples, then compare the a and b coefficients.',
    ['vectors', 'geometric vectors', 'ratio', 'proof'], VECTORS),
  W('edexcel-4ma1-jun2025-1h-q23', 'maths', Jun25_1H, 'Q23',
    'OAB is a triangle. P is the midpoint of OA. Q is a point on OB. ABR and PQR are straight lines. OA = 12a and OB = 8b.\n(a) Express AB in terms of a and b.\nAB : BR = 1 : 2 and OQ = nb.\n(b) Use a vector method to find the value of n.',
    [
      kp('finds AB = -12a + 8b or 8b - 12a', ['-12a + 8b', '8b - 12a', '-12a+8b']),
      kp('uses AB : BR = 1 : 2 to get AR = 3AB', ['ar = 3ab', 'ar = 3 x ab', '3(-12a + 8b)', '3ab']),
      kp('finds PR = -30a + 24b', ['-30a + 24b', '24b - 30a', '-30a+24b']),
      kp('uses collinearity to compare the a and b coefficients', ['pq = nb - 6a', 'nb - 6a', '5pq = pr', 'ratio']),
      kp('solves to n = 4.8', ['n = 4.8', 'n=4.8', '4.8'])
    ],
    'AB = OB - OA = 8b - 12a = -12a + 8b.\nAB : BR = 1 : 2, so BR = 2AB and AR = AB + BR = 3AB = -36a + 24b. P is the midpoint of OA, so OP = 6a and OR = OA + AR = 12a - 36a + 24b = -24a + 24b. Thus PR = OR - OP = -30a + 24b. Also PQ = OQ - OP = nb - 6a. Since P, Q and R are collinear, PQ is a scalar multiple of PR. The a-components give the scale factor 1/5, so n = 24/5 = 4.8.',
    'The mark scheme gives B1 for -12a + 8b, then marks for using the ratio and collinearity, comparing coefficients and finding n = 4.8.',
    'Express every needed vector in terms of a and b. Write PQ as a multiple of PR because the points are collinear, then compare the a coefficients to find the multiplier.',
    ['vectors', 'geometric vectors', 'collinearity'], VECTORS),
  W('edexcel-4ma1-nov2024-2h-q17', 'maths', Nov24_2H, 'Q17',
    'Here are two vectors: FG = (-5, 2) and HG = (4, 14). Calculate the magnitude of the vector HF.',
    [
      kp('finds HF = HG - FG = (9, 12)', ['hf = (9, 12)', '(9, 12)', '9 and 12', '9i + 12j']),
      kp('uses Pythagoras: magnitude = sqrt(9² + 12²)', ['sqrt(9^2 + 12^2)', '√(9² + 12²)', 'sqrt(81 + 144)', 'sqrt(225)']),
      kp('gives the magnitude 15', ['15'])
    ],
    'HF = HG - FG = (4, 14) - (-5, 2) = (9, 12). Magnitude = sqrt(9² + 12²) = sqrt(81 + 144) = sqrt(225) = 15.',
    'The mark scheme gives M1 for finding HF or FH, M1 for the Pythagoras expression, and A1 for 15.',
    'Subtract the vectors carefully to get HF, then use Pythagoras on its components.',
    ['vectors', 'column vectors', 'magnitude'], VECTORS),

  // ---------------------------------------------------------------- 4MA1 Calculus
  W('edexcel-4ma1-jun2023-1h-q11', 'maths', Jun23_1H, 'Q11',
    'The curve C has equation y = 4x^3 + x^2 - 20x.\n(a) Find dy/dx.\n(b) Find the x coordinates of the points on C where the gradient is 4. Show clear algebraic working.',
    [
      kp('differentiates to get the terms 12x², 2x and -20', ['12x^2 + 2x - 20', '12x² + 2x - 20', '12x^2']),
      kp('states dy/dx = 12x² + 2x - 20', ['dy/dx = 12x^2 + 2x - 20', 'dy/dx = 12x² + 2x - 20']),
      kp('sets the gradient equal to 4: 12x² + 2x - 20 = 4', ['12x^2 + 2x - 20 = 4', '12x² + 2x - 20 = 4']),
      kp('simplifies to 6x² + x - 12 = 0', ['6x^2 + x - 12 = 0', '6x² + x - 12 = 0']),
      kp('factorises as (3x - 4)(2x + 3) = 0', ['(3x - 4)(2x + 3)', '(3x-4)(2x+3)']),
      kp('gives x = 4/3 and x = -3/2', ['x = 4/3 and x = -3/2', '4/3, -3/2', 'x = 4/3, x = -3/2', 'x = 4/3 or x = -3/2'])
    ],
    '(a) dy/dx = 12x² + 2x - 20.\n(b) Set 12x² + 2x - 20 = 4, so 12x² + 2x - 24 = 0. Divide by 2: 6x² + x - 12 = 0. Factorise: (3x - 4)(2x + 3) = 0. So x = 4/3 or x = -3/2.',
    'The mark scheme gives B2 for the derivative (B1 for two correct terms), then marks for setting the gradient to 4, forming the quadratic, factorising and finding both x values.',
    'Differentiate term by term using d/dx(x^n) = nx^(n-1). Set the derivative equal to the given gradient, rearrange to zero and factorise.',
    ['differentiation', 'gradient', 'calculus'], CALCULUS),
  W('edexcel-4ma1-jun2024-1h-q18', 'maths', Jun24_1H, 'Q18',
    'A curve has equation y = x^3 - 40x + 1. The gradient of the curve is 8 at each of two points. Work out the coordinates of the two points.',
    [
      kp('differentiates: dy/dx = 3x² - 40', ['3x^2 - 40', '3x² - 40']),
      kp('sets 3x² - 40 = 8 to get x² = 16', ['3x^2 - 40 = 8', 'x^2 = 16']),
      kp('finds x = 4 and x = -4', ['x = 4 and x = -4', 'x = 4, x = -4', '±4', 'x = 4 or x = -4']),
      kp('substitutes x = 4 to get y = -95', ['y = -95', 'y=-95', '-95']),
      kp('substitutes x = -4 to get y = 97 and gives (4, -95), (-4, 97)', ['(4, -95)', '(-4, 97)'])
    ],
    'dy/dx = 3x² - 40. Set 3x² - 40 = 8, so 3x² = 48 and x² = 16. Thus x = 4 or x = -4.\nAt x = 4: y = 4³ - 40(4) + 1 = 64 - 160 + 1 = -95.\nAt x = -4: y = (-4)³ - 40(-4) + 1 = -64 + 160 + 1 = 97.\nThe points are (4, -95) and (-4, 97).',
    'The mark scheme gives mark for differentiating, setting the gradient to 8, finding both x values, finding both y values and giving both coordinate pairs.',
    'Differentiate, set dy/dx equal to the given gradient and solve for x. Substitute each x value back into the original equation for y.',
    ['differentiation', 'gradient', 'coordinates'], CALCULUS),
  W('edexcel-4ma1-nov2024-1h-q20', 'maths', Nov24_1H, 'Q20',
    'The curve with equation y = 2x^4 - 64x has a minimum point.\nFind an equation of the tangent to the curve at the minimum point. Show clear algebraic working.',
    [
      kp('differentiates: dy/dx = 8x³ - 64', ['8x^3 - 64', '8x³ - 64']),
      kp('sets dy/dx = 0 to get x³ = 8 and x = 2', ['8x^3 - 64 = 0', 'x^3 = 8', 'x = 2']),
      kp('substitutes x = 2 to get y = -96', ['2(2)^4 - 64(2)', '32 - 128', '-96']),
      kp('states the tangent is the horizontal line y = -96', ['y = -96', 'y=-96'])
    ],
    'dy/dx = 8x³ - 64. At a stationary point 8x³ - 64 = 0, so x³ = 8 and x = 2. Then y = 2(2)^4 - 64(2) = 32 - 128 = -96. The tangent at a minimum is horizontal, so its equation is y = -96.',
    'The mark scheme gives M1 for differentiating, M1 for solving dy/dx = 0, A1 for y = -96 and A1 for the tangent equation y = -96.',
    'Find the stationary point by solving dy/dx = 0. A tangent at a minimum or maximum is horizontal, so its equation is y = the y-coordinate.',
    ['differentiation', 'stationary points', 'tangents', 'calculus'], CALCULUS),

  // ---------------------------------------------------------------- 4MA1 Probability and statistics
  W('edexcel-4ma1-jun2025-1h-q1', 'maths', Jun25_1H, 'Q1',
    'A survey of 100 adults recorded the distance d km they travel to work.\nDistance (km): 0 < d ≤ 5, 5 < d ≤ 10, 10 < d ≤ 15, 15 < d ≤ 20, 20 < d ≤ 25.\nFrequency: 26, 40, 16, 10, 8.\n(a) Write down the modal class.\n(b) Work out an estimate for the mean distance travelled to work.',
    [
      kp('states the modal class 5 < d ≤ 10', ['5 < d ≤ 10', '5<d≤10', '5 to 10']),
      kp('uses the class midpoints 2.5, 7.5, 12.5, 17.5 and 22.5', ['2.5, 7.5, 12.5, 17.5 and 22.5', 'midpoints 2.5, 7.5, 12.5, 17.5, 22.5', '2.5, 7.5, 12.5, 17.5, 22.5']),
      kp('finds the total of midpoint × frequency: 920', ['26 × 2.5 + 40 × 7.5 + 16 × 12.5 + 10 × 17.5 + 8 × 22.5 = 920', '920']),
      kp('divides by the total frequency 100', ['920 ÷ 100', '920/100']),
      kp('gives the estimated mean 9.2 km', ['9.2 km', '9.2'])
    ],
    '(a) The modal class is the one with the highest frequency: 5 < d ≤ 10.\n(b) Use the midpoints 2.5, 7.5, 12.5, 17.5, 22.5: 26 × 2.5 + 40 × 7.5 + 16 × 12.5 + 10 × 17.5 + 8 × 22.5 = 65 + 300 + 200 + 175 + 180 = 920. Estimated mean = 920 ÷ 100 = 9.2 km.',
    'The mark scheme gives B1 for 5 < d ≤ 10 and 4 marks for the estimated mean (midpoints, products, total 920, divide by 100 and answer 9.2).',
    'For grouped data, use the midpoint of each class in place of each value, multiply by frequency, add, then divide by the total frequency.',
    ['mean from frequency table', 'modal class', 'statistics'], STATS),
  W('edexcel-4ma1-jun2024-1h-q13b', 'maths', Jun24_1H, 'Q13(b)',
    'Harman has two bags of beads. In bag A there are 3 white beads and 7 black beads. In bag B there are 5 white beads and 4 black beads. Harman takes at random a bead from bag A and a bead from bag B.\n(b) Work out the probability that Harman takes two beads of the same colour.',
    [
      kp('finds P(WW) = 3/10 × 5/9 = 15/90', ['3/10 × 5/9', '3/10 x 5/9', '15/90', '1/6']),
      kp('finds P(BB) = 7/10 × 4/9 = 28/90', ['7/10 × 4/9', '7/10 x 4/9', '28/90', '14/45']),
      kp('adds the two cases to get 43/90', ['43/90', '0.477', '47.7%'])
    ],
    'P(WW) = 3/10 × 5/9 = 15/90. P(BB) = 7/10 × 4/9 = 28/90. These are mutually exclusive, so P(same colour) = 15/90 + 28/90 = 43/90 (or 0.477 to 3 s.f.).',
    'The mark scheme gives M1 for a correct product, M1 for adding the two products, and A1 for 43/90.',
    'The two beads come from different bags, so multiply along each pair of branches. Add the WW and BB probabilities because either can happen.',
    ['probability', 'tree diagrams', 'independent events'], STATS),
  W('edexcel-4ma1-nov2023-2h-q8', 'maths', Nov23_2H, 'Q8',
    'The mean number of goals scored by a hockey team in 8 matches is 6.\nThe team plays 2 more matches and scores k goals in each match.\nThe mean number of goals scored by the hockey team in the 10 matches is 7.\nWork out the value of k.',
    [
      kp('finds the total goals for 8 matches and 10 matches: 8 × 6 = 48 and 10 × 7 = 70', ['8 × 6 = 48', '8 x 6 = 48', '10 × 7 = 70', '48 and 70']),
      kp('finds the extra goals in the 2 matches: 70 - 48 = 22, so 2k = 22', ['70 - 48 = 22', '2k = 22', '22']),
      kp('solves to k = 11', ['k = 11', 'k=11', '11'])
    ],
    'Total goals in 8 matches = 8 × 6 = 48. Total goals in 10 matches = 10 × 7 = 70. The 2 extra matches scored 70 - 48 = 22 goals, so 2k = 22 and k = 11.',
    'The mark scheme gives marks for finding the two totals, finding the difference 22 and solving k = 11.',
    'Use total = mean × number of values. Find the total for both sets of matches, then divide the extra goals by the number of extra matches.',
    ['mean', 'averages', 'statistics'], STATS),

  // ---------------------------------------------------------------- FSMQ Algebra
  W('ocr-6993-jun2024-q1', 'fsmq', Jun24, 'Q1',
    'Solve the inequality 2 - (x + 1) > 7.',
    [
      kp('simplifies the left side to 1 - x > 7', ['1 - x > 7', '1-x>7', '-x > 6']),
      kp('solves to x < -6', ['x < -6', 'x<-6', 'x < −6'])
    ],
    '2 - (x + 1) > 7, so 2 - x - 1 > 7, giving 1 - x > 7. Subtract 1: -x > 6. Divide by -1 and reverse the sign: x < -6.',
    'The mark scheme gives M1 for simplifying and A1 for x < -6.',
    'Expand the bracket carefully. When you multiply or divide an inequality by a negative number, reverse the inequality sign.',
    ['linear inequalities', 'algebra'], F_ALGEBRA),
  W('ocr-6993-jun2024-q3', 'fsmq', Jun24, 'Q3',
    'You are given the quadratic polynomial f(x) = x^2 + 6x - 11.\n(a) Write f(x) in the form (x + b)^2 + a where a and b are integers to be found.\n(b) Using your answer to part (a), solve the equation f(x) = 0, giving exact answers.',
    [
      kp('completes the square for x² + 6x as (x + 3)² - 9', ['(x + 3)^2 - 9', '(x+3)^2 - 9', '(x + 3)² - 9']),
      kp('writes f(x) = (x + 3)² - 20', ['(x + 3)^2 - 20', '(x+3)^2 - 20', '(x + 3)² - 20']),
      kp('sets (x + 3)² = 20', ['(x + 3)^2 = 20', '(x+3)^2 = 20']),
      kp('takes the square root: x + 3 = ±√20', ['x + 3 = ±√20', 'x + 3 = ±2√5', '±√20']),
      kp('gives x = -3 ± 2√5', ['x = -3 ± 2√5', '-3 ± 2√5', '-3 + 2√5'])
    ],
    '(a) x² + 6x = (x + 3)² - 9, so f(x) = (x + 3)² - 9 - 11 = (x + 3)² - 20.\n(b) (x + 3)² - 20 = 0, so (x + 3)² = 20. Thus x + 3 = ±√20 = ±2√5, giving x = -3 ± 2√5.',
    'The mark scheme gives M1 for the completing-square form, A1 for (x + 3)² - 20 in part (a), then B1 for the square-root step and A1 for both exact solutions in part (b).',
    'Half the coefficient of x gives the number in the bracket. Subtract the square of that number, then adjust the constant. For exact roots, simplify the surd.',
    ['completing the square', 'quadratics', 'surds'], F_ALGEBRA),
  W('ocr-6993-jun2025-q2', 'fsmq', Jun25, 'Q2',
    'In this question you must show detailed reasoning.\nSolve the inequality 7 < 3(x - 2) + 1 < 16.',
    [
      kp('subtracts 1 to get 6 < 3(x - 2) < 15', ['6 < 3(x - 2) < 15', '6 < 3(x-2) < 15', '6 < 3x - 6 < 15']),
      kp('divides by 3 to get 2 < x - 2 < 5', ['2 < x - 2 < 5', '2 < x-2 < 5']),
      kp('adds 2 to get 4 < x < 7', ['4 < x < 7', '4<x<7'])
    ],
    'Subtract 1 from all three parts: 6 < 3(x - 2) < 15. Divide by 3: 2 < x - 2 < 5. Add 2: 4 < x < 7.',
    'The mark scheme gives M1 for subtracting 1, M1 for dividing by 3, and A1 for 4 < x < 7.',
    'Do the same operation to all three parts of the inequality until x is alone in the middle.',
    ['linear inequalities', 'algebra'], F_ALGEBRA),

  // ---------------------------------------------------------------- FSMQ Enumeration
  W('ocr-6993-jun2025-q1', 'fsmq', Jun25, 'Q1',
    'Find the coefficient of x^3 in the expansion of (2 - 3x)^5.',
    [
      kp('uses the general binomial term C(5,3) × 2² × (-3x)³', ['C(5,3) × 2^2 × (-3x)^3', '10 × 4 × (-27x^3)', 'C(5,3)']),
      kp('evaluates the coefficient: 10 × 4 × (-27) = -1080', ['10 × 4 × (-27)', '10 x 4 x -27', '-1080']),
      kp('gives the coefficient -1080', ['-1080', '−1080'])
    ],
    'The x³ term is C(5,3) × 2² × (-3x)³ = 10 × 4 × (-27x³) = -1080x³. The coefficient is -1080.',
    'The mark scheme gives M1 for a correct binomial term, M1 for evaluating the factors and A1 for -1080.',
    'Use the rth term C(n,r) a^(n-r) b^r with n = 5, a = 2, b = -3x and r = 3. Include the negative sign when b is negative.',
    ['binomial expansion', 'binomial coefficients', 'enumeration'], F_ENUM),
  W('ocr-6993-jun2025-q7', 'fsmq', Jun25, 'Q7',
    'A small club consists of 10 members.\n(a) In how many ways can 4 members be chosen from the 10 members?\nYou are given that half of the members are male and half are female.\n(b) In how many ways can 4 members be chosen so that\n(i) they are either all male or all female,\n(ii) 2 are male and 2 are female?',
    [
      kp('uses C(10,4) for part (a)', ['C(10,4)', '10C4', '10 choose 4']),
      kp('works out C(10,4) = 210', ['210']),
      kp('uses C(5,4) + C(5,4) for all male or all female', ['C(5,4) + C(5,4)', '5 + 5', 'C(5,4)']),
      kp('works out part (b)(i) = 10', ['10']),
      kp('uses C(5,2) × C(5,2) for 2 male and 2 female', ['C(5,2) × C(5,2)', 'C(5,2)C(5,2)', '10 × 10']),
      kp('works out part (b)(ii) = 100', ['100'])
    ],
    '(a) Number of ways = C(10,4) = 10!/(4!6!) = 210.\n(b) There are 5 male and 5 female members.\n(i) All male or all female: C(5,4) + C(5,4) = 5 + 5 = 10.\n(ii) 2 male and 2 female: C(5,2) × C(5,2) = 10 × 10 = 100.',
    'The mark scheme gives M1 for C(10,4) and A1 for 210; B1 for C(5,4) + C(5,4) and B1 for 10; M1 for C(5,2) × C(5,2) and A1 for 100.',
    'Use combinations because order does not matter. For "or" add the counts; for independent choices multiply them.',
    ['combinations', 'nCr', 'counting'], F_ENUM),
  W('ocr-6993-jun2024-q9b', 'fsmq', Jun24, 'Q9(b)',
    'Two fair six-sided dice are rolled. If they both display the same number, that number is recorded. When they display different numbers, the higher of the two numbers is recorded.\n(b) Write down the probability that:\n(i) a 1 is recorded,\n(ii) a 6 is recorded.',
    [
      kp('finds P(1 recorded) = 1/36 because only (1,1) records 1', ['1/36']),
      kp('finds P(6 recorded) = 11/36 because 36 - 25 = 11 outcomes include a 6', ['11/36'])
    ],
    '(i) A 1 is recorded only when both dice show 1, so P = 1/36.\n(ii) There are 36 equally likely outcomes. A 6 is recorded whenever at least one die shows 6. The outcomes with no 6 are 5 × 5 = 25, so 36 - 25 = 11 outcomes record a 6. P = 11/36.',
    'The mark scheme gives B1 for 1/36 and B1 for 11/36.',
    'List or count the outcomes. For "6 recorded", count at least one 6 among the 36 outcomes by subtracting the outcomes with no 6.',
    ['probability', 'sample space', 'combined events'], F_ENUM),

  // ---------------------------------------------------------------- FSMQ Coordinate geometry
  W('ocr-6993-jun2023-q9', 'fsmq', Jun23, 'Q9',
    'The point A has coordinates (3, 7) and the point B has coordinates (7, 1).\nFind the equation of the perpendicular bisector of AB.',
    [
      kp('finds the midpoint of AB: (5, 4)', ['(5, 4)', '(5,4)']),
      kp('finds the gradient of AB: (1 - 7)/(7 - 3) = -3/2', ['-3/2', '-1.5', 'gradient of ab = -3/2']),
      kp('finds the perpendicular gradient 2/3', ['2/3', 'gradient = 2/3', 'm = 2/3']),
      kp('uses the midpoint and gradient in y - 4 = 2/3(x - 5)', ['y - 4 = 2/3(x - 5)', 'y-4=2/3(x-5)', 'y = 2/3x + 2/3']),
      kp('gives a correct equation: 3y = 2x + 2 or 2x - 3y + 2 = 0', ['3y = 2x + 2', '3y=2x+2', '2x - 3y + 2 = 0', 'y = 2/3 x + 2/3'])
    ],
    'Midpoint of AB = ((3 + 7)/2, (7 + 1)/2) = (5, 4). Gradient of AB = (1 - 7)/(7 - 3) = -6/4 = -3/2. The perpendicular gradient is the negative reciprocal, 2/3. Using the midpoint: y - 4 = 2/3(x - 5), so 3y - 12 = 2x - 10, giving 3y = 2x + 2 (or 2x - 3y + 2 = 0).',
    'The mark scheme gives marks for the midpoint, gradient of AB, perpendicular gradient, substituting into a line equation and a correct final equation.',
    'Find the midpoint and the gradient of AB. The perpendicular gradient is the negative reciprocal. Then use y - y₁ = m(x - x₁).',
    ['perpendicular bisector', 'coordinate geometry', 'straight line'], F_COORD),
  W('ocr-6993-jun2025-q8', 'fsmq', Jun25, 'Q8',
    'In this question you must show detailed reasoning.\n(a) Solve the simultaneous equations y = 2x^2 - 5x + 4 and x + y = 2.\n(b) State the geometrical relationship between the graphs of y = 2x^2 - 5x + 4 and x + y = 2.',
    [
      kp('rearranges the line to y = 2 - x and substitutes', ['y = 2 - x', '2 - x = 2x^2 - 5x + 4', 'substitute y = 2 - x']),
      kp('forms the quadratic 2x² - 4x + 2 = 0', ['2x^2 - 4x + 2 = 0', '2x² - 4x + 2 = 0', 'x^2 - 2x + 1 = 0']),
      kp('factorises as (x - 1)² = 0', ['(x - 1)^2 = 0', '(x-1)^2 = 0', '(x - 1)² = 0']),
      kp('finds the repeated solution (1, 1)', ['x = 1 and y = 1', '(1, 1)', '(1,1)']),
      kp('states the line is a tangent to the curve', ['tangent', 'line is a tangent', 'the line is a tangent to the curve'])
    ],
    '(a) From x + y = 2, y = 2 - x. Substitute: 2 - x = 2x² - 5x + 4, so 2x² - 4x + 2 = 0. Divide by 2: x² - 2x + 1 = 0, so (x - 1)² = 0. Thus x = 1 and y = 2 - 1 = 1. The only solution is (1, 1).\n(b) Because there is one repeated solution, the line x + y = 2 is a tangent to the curve y = 2x² - 5x + 4 at (1, 1).',
    'The mark scheme gives marks for substituting, forming and solving the quadratic, finding (1, 1), and stating that the line is a tangent.',
    'Rearrange the linear equation and substitute into the quadratic. A repeated root means the line touches the curve once, so it is a tangent.',
    ['simultaneous equations', 'line and curve', 'tangent'], F_COORD),
  W('ocr-6993-jun2024-q6b', 'fsmq', Jun24, 'Q6(b)',
    '(a) On the grid, plot the graphs of y = x^2 - 4x + 1 and y = 2^x - 2.\n(b) Hence write down the root of the equation 2^x = x^2 - 4x + 3, giving your answer correct to 1 decimal place.',
    [
      kp('plots the quadratic y = x² - 4x + 1 correctly', ['plot y = x^2 - 4x + 1', 'parabola with minimum at (2, -3)', 'quadratic graph']),
      kp('plots the exponential y = 2^x - 2 correctly', ['plot y = 2^x - 2', 'exponential graph', 'y = 2^x - 2']),
      kp('finds the intersection of the two graphs', ['intersection', 'where the graphs cross', 'point of intersection', 'where the two graphs intersect']),
      kp('reads the x-coordinate of the intersection', ['x ≈ 0.45', 'x = 0.4', 'x = 0.5', 'x ≈ 0.4 or 0.5']),
      kp('gives the root 0.4 or 0.5 to 1 decimal place', ['0.4 or 0.5', 'x = 0.4', 'x = 0.5'])
    ],
    '(a) Plot y = x² - 4x + 1 as a parabola with minimum at (2, -3), and y = 2^x - 2 as an exponential curve. (b) The equation 2^x = x² - 4x + 3 is the same as 2^x - 2 = x² - 4x + 1, so the root is the x-coordinate where the two graphs intersect. This is x ≈ 0.4 or 0.5, to 1 decimal place.',
    'The mark scheme gives 4 marks for the two correct graphs and 1 mark for the root 0.4 or 0.5 (accept either at 1 d.p.).',
    'Rearrange the equation so each side matches one of the drawn graphs. The root is the x-coordinate of the intersection point.',
    ['graphs', 'solving equations graphically', 'exponential'], F_COORD),

  // ---------------------------------------------------------------- FSMQ Trigonometry
  W('ocr-6993-jun2023-q8', 'fsmq', Jun23, 'Q8',
    'The triangle ABC is such that AB = 12 cm and angle A = 50°.\n(a) Given that BC = 10 cm, determine the two possible values of angle C.\n(b) State two conditions for BC such that if either of them is satisfied there will be only one value for angle C.',
    [
      kp('uses the sine rule: sin C / 12 = sin 50° / 10', ['sin c / 12 = sin 50 / 10', 'sin c/12 = sin 50/10', '12 sin 50 / 10', 'sin c / 12']),
      kp('works out sin C = 0.9193...', ['0.9193', '12 sin 50 / 10 = 0.919']),
      kp('finds the acute value C = 66.8°', ['66.8°', '66.8']),
      kp('finds the obtuse value C = 113.2°', ['113.2°', '113.2', '180 - 66.8']),
      kp('gives one condition: BC = 12 sin 50° ≈ 9.19 cm', ['bc = 12 sin 50', '9.19 cm', '9.19']),
      kp('gives a second condition: BC ≥ 12 cm', ['bc ≥ 12', 'bc > 12', 'bc = 12', 'bc = 12 cm or more'])
    ],
    '(a) By the sine rule, sin C / AB = sin A / BC, so sin C / 12 = sin 50° / 10. Thus sin C = 12 sin 50° / 10 = 0.9193... The two possible angles are C = 66.8° and C = 180° - 66.8° = 113.2°.\n(b) There is only one value for angle C if BC = 12 sin 50° ≈ 9.19 cm (then angle C = 90°) or if BC ≥ 12 cm (then angle A is the largest angle and C must be acute).',
    'The mark scheme gives marks for the sine rule, sin C, both angles 66.8° and 113.2°, and for each valid condition in part (b).',
    'Use the sine rule and remember sin C = sin(180° - C), so there can be two angles. A unique triangle occurs at the right-angle case or when the side opposite A is at least as long as AB.',
    ['sine rule', 'ambiguous case', 'trigonometry'], F_TRIG),
  W('ocr-6993-jun2024-q7', 'fsmq', Jun24, 'Q7',
    'A hillside can be modelled by a wedge. The base ABCD is a horizontal rectangle with BC = AD = 80 metres. The back of the wedge is a vertical rectangle CDFE with DF = CE = 20 metres. M is a point on AB where BM = 60 metres. A straight path goes up the hill from M to N where N is on FE such that MN is a line of greatest slope.\n(a) Calculate the angle that the path MN makes with the horizontal, correct to 1 decimal place.\n(b) A second straight path goes up the hill from M to E. Calculate the angle that this path makes with the horizontal, correct to 1 decimal place.',
    [
      kp('uses tan θ = 20/80 for the greatest slope', ['tan θ = 20/80', '20/80', 'tan = 20/80']),
      kp('finds part (a) angle 14.0°', ['14.0°', '14.0']),
      kp('finds the horizontal distance for ME: sqrt(60² + 80²) = 100 m', ['sqrt(60^2 + 80^2)', '60^2 + 80^2', '100 m', '100']),
      kp('uses tan θ = 20/100 for path ME', ['tan θ = 20/100', '20/100', 'tan = 20/100']),
      kp('finds part (b) angle 11.3°', ['11.3°', '11.3']),
      kp('states both angles clearly to 1 decimal place', ['14.0° and 11.3°', '14.0°, 11.3°', '14.0°', '11.3°'])
    ],
    '(a) For the line of greatest slope, the horizontal run is the full depth 80 m and the rise is 20 m, so tan θ = 20/80 = 0.25 and θ = 14.0°.\n(b) The horizontal distance from M to E is sqrt(60² + 80²) = sqrt(3600 + 6400) = 100 m. So tan θ = 20/100 = 0.2 and θ = 11.3°.',
    'The mark scheme gives marks for the tan ratio and angle 14.0° in part (a), and for finding the horizontal distance 100 m, the tan ratio and angle 11.3° in part (b).',
    'For an angle with the horizontal, use tan θ = vertical rise ÷ horizontal distance. In 3D, find the horizontal distance with Pythagoras on the base first.',
    ['3d trigonometry', 'trigonometry', 'angle of elevation'], F_TRIG),
  W('ocr-6993-jun2025-q9', 'fsmq', Jun25, 'Q9',
    'Tom plans to travel by car from A to B along either a motorway route AC + CB or a non-motorway route AB. AC = 50 km, CB = 40 km and angle ACB = 120°.\n(a) Calculate the distance AB.\nTom assumes constant speed, no speed loss at C, and speed on the non-motorway route kv where v is his speed on the motorway route (k > 1? use k). \n(b) Determine the value of k such that the time taken to travel each route is the same.',
    [
      kp('uses the cosine rule: AB² = 50² + 40² - 2 × 50 × 40 × cos 120°', ['50^2 + 40^2 - 2 × 50 × 40 × cos 120', '2500 + 1600 - 4000 cos 120', 'cos 120']),
      kp('works out AB² = 6100', ['6100']),
      kp('finds AB = 78.1 km', ['78.1 km', '78.1', '√6100']),
      kp('writes time on motorway = 90/v', ['90/v', '90 ÷ v']),
      kp('writes time on non-motorway = 78.1/(kv)', ['78.1/(kv)', '√6100/(kv)', '78.1 ÷ (kv)']),
      kp('equates times and solves k = 78.1/90 ≈ 0.87', ['k = 78.1/90', '78.1/90', '0.87', '0.868'])
    ],
    '(a) By the cosine rule: AB² = 50² + 40² - 2(50)(40) cos 120° = 2500 + 1600 - 4000(-0.5) = 6100. So AB = √6100 = 78.1 km (3 s.f.).\n(b) Motorway distance = 50 + 40 = 90 km, so time = 90/v. Non-motorway time = 78.1/(kv). Equal times: 90/v = 78.1/(kv), so k = 78.1/90 = 0.868... ≈ 0.87.',
    'The mark scheme gives marks for the cosine rule, AB² = 6100 and AB = 78.1 km, then for the two time expressions and k = 0.87.',
    'Use the cosine rule when two sides and the included angle are given. For equal times, write time = distance ÷ speed for each route and equate them.',
    ['cosine rule', 'trigonometry', 'problem solving'], F_TRIG),

  // ---------------------------------------------------------------- FSMQ Calculus
  W('ocr-6993-jun2024-q10', 'fsmq', Jun24, 'Q10',
    'Determine the coordinates of the stationary points on the curve y = x^3 - 6x^2 + 9x + 4.',
    [
      kp('differentiates: dy/dx = 3x² - 12x + 9', ['3x^2 - 12x + 9', '3x² - 12x + 9']),
      kp('sets dy/dx = 0 and factorises to 3(x - 1)(x - 3) = 0', ['3(x - 1)(x - 3) = 0', '(x - 1)(x - 3) = 0', '3x^2 - 12x + 9 = 0', '3(x - 1)(x - 3)']),
      kp('finds x = 1 and x = 3', ['x = 1 and x = 3', 'x = 1, x = 3', 'x = 1 or x = 3']),
      kp('substitutes x = 1 to get y = 8, giving (1, 8)', ['(1, 8)', '(1,8)', 'y = 8']),
      kp('substitutes x = 3 to get y = 4, giving (3, 4)', ['(3, 4)', '(3,4)', 'y = 4'])
    ],
    'dy/dx = 3x² - 12x + 9 = 3(x² - 4x + 3) = 3(x - 1)(x - 3). At stationary points dy/dx = 0, so x = 1 or x = 3.\nWhen x = 1: y = 1 - 6 + 9 + 4 = 8, giving (1, 8).\nWhen x = 3: y = 27 - 54 + 27 + 4 = 4, giving (3, 4).',
    'The mark scheme gives M1 for differentiating, M1 for solving dy/dx = 0, A1 for both x values, and A1 for each y coordinate.',
    'Differentiate, set dy/dx = 0 and solve for x. Substitute each x value into the original curve equation to find y.',
    ['stationary points', 'differentiation', 'calculus'], F_CALC),
  W('ocr-6993-jun2025-q4', 'fsmq', Jun25, 'Q4',
    'Determine the equation of the tangent to the curve y = 4 + x + x^2 at the point (1, 6).',
    [
      kp('differentiates: dy/dx = 1 + 2x', ['1 + 2x', '2x + 1', 'dy/dx = 1 + 2x']),
      kp('evaluates the gradient at x = 1: 3', ['1 + 2(1) = 3', 'gradient = 3', 'm = 3']),
      kp('uses the point (1, 6): y - 6 = 3(x - 1)', ['y - 6 = 3(x - 1)', 'y-6=3(x-1)']),
      kp('gives the tangent equation y = 3x + 3', ['y = 3x + 3', 'y=3x+3', '3x + 3'])
    ],
    'dy/dx = 1 + 2x. At x = 1, the gradient is 1 + 2(1) = 3. Using the point (1, 6): y - 6 = 3(x - 1), so y = 3x + 3.',
    'The mark scheme gives M1 for differentiating, A1 for gradient 3, M1 for using the point and A1 for y = 3x + 3.',
    'Differentiate, substitute the x-coordinate to get the gradient, then use y - y₁ = m(x - x₁).',
    ['tangent', 'differentiation', 'calculus'], F_CALC),
  W('ocr-6993-jun2025-q6', 'fsmq', Jun25, 'Q6',
    'A car accelerates from rest in a straight line. At time t seconds the displacement s metres is modelled by s = t^3/2 - t^4/24.\n(a) Determine the maximum velocity of the car.\n(b) Describe what is happening when t ≥ 9.',
    [
      kp('differentiates displacement to get v = (3/2)t² - (1/6)t³', ['v = 3/2 t^2 - 1/6 t^3', '1.5t^2 - t^3/6', '(3/2)t^2 - (1/6)t^3']),
      kp('differentiates again: dv/dt = 3t - t²/2', ['3t - t^2/2', '3t - 0.5t^2', 'dv/dt = 3t - t^2/2']),
      kp('sets dv/dt = 0 and solves t = 6', ['t = 6', 't=6', 't(3 - t/2) = 0']),
      kp('substitutes t = 6 to get maximum velocity 18 m/s', ['18 m/s', 'v = 18', '18']),
      kp('evaluates v at t = 9 to get 0', ['v(9) = 0', 'v = 0 at t = 9', '0 m/s', 't = 9, v']),
      kp('states that at t = 9 the car is momentarily at rest', ['momentarily at rest', 'stationary', 'comes to rest']),
      kp('states that for t > 9 the velocity is negative', ['v < 0', 'negative velocity', 'velocity is negative']),
      kp('concludes the car moves backwards', ['moves backwards', 'moving backwards', 'reverse direction'])
    ],
    '(a) v = ds/dt = (3/2)t² - (1/6)t³. For maximum velocity, dv/dt = 3t - t²/2 = 0, so t = 0 or t = 6. When t = 6, v = (3/2)(36) - (1/6)(216) = 54 - 36 = 18 m/s.\n(b) When t = 9, v = (3/2)(81) - (1/6)(729) = 121.5 - 121.5 = 0, so the car is momentarily at rest. For t > 9, v < 0, so the car moves backwards (in the opposite direction).',
    'The mark scheme gives marks for differentiating to v, differentiating to acceleration, solving dv/dt = 0, finding t = 6 and v = 18 m/s; then for v(9) = 0, negative velocity after 9 and moving backwards.',
    'Differentiate displacement to get velocity, and velocity to get acceleration. Maximum velocity occurs when acceleration is zero. A negative velocity means motion in the opposite direction.',
    ['kinematics', 'differentiation', 'calculus'], F_CALC),

  // ---------------------------------------------------------------- FSMQ Numerical methods
  W('ocr-6993-jun2024-q12', 'fsmq', Jun24, 'Q12',
    'The table gives coordinates of six points: x = 0, 1, 2, 3, 4, 5; y = 1, 1.13, 1.43, 2.11, 3.69, 7.30. A smooth curve passes through the points.\n(a) Using the trapezium rule with 5 strips, find an estimate for the area between the x-axis, the y-axis, the curve and x = 5. Give your answer correct to 1 decimal place.\n(b) (i) Calculate an estimate for the rate of change of y with respect to x at x = 3. Give your answer correct to 1 decimal place.\n(ii) Explain how this estimate could be improved.',
    [
      kp('uses the trapezium rule with h = 1: 1/2[1 + 7.30 + 2(1.13 + 1.43 + 2.11 + 3.69)]', ['1/2[1 + 7.30 + 2(1.13 + 1.43 + 2.11 + 3.69)]', '0.5(8.30 + 16.72)', 'h/2']),
      kp('evaluates the estimate to 12.51 or 12.5', ['12.51', '12.5']),
      kp('uses a central difference at x = 3: (3.69 - 2.11)/2 = 0.79', ['(3.69 - 2.11)/2', '1.58/2', '0.79']),
      kp('gives the gradient estimate 0.8 to 1 decimal place', ['0.8']),
      kp('explains that smaller intervals or more points improve the estimate', ['smaller intervals', 'more points', 'smaller h', 'closer points']),
      kp('states the improvement clearly', ['use smaller intervals', 'use more points', 'reduce the strip width', 'smaller intervals or more points'])
    ],
    '(a) h = 1, so area ≈ 1/2[1 + 7.30 + 2(1.13 + 1.43 + 2.11 + 3.69)] = 1/2[8.30 + 2(8.36)] = 1/2(25.02) = 12.51 ≈ 12.5.\n(b)(i) Using the chord from x = 2 to x = 4: gradient ≈ (3.69 - 2.11)/(4 - 2) = 1.58/2 = 0.79 ≈ 0.8.\n(ii) The estimate improves with smaller intervals or more points, because the chord then is closer to the tangent.',
    'The mark scheme gives marks for the trapezium rule expression and 12.5, for the central difference and 0.8, and for stating that smaller intervals or more points improve the estimate.',
    'For the trapezium rule use h/2[y₀ + yₙ + 2(y₁ + ... + yₙ₋₁)]. For a gradient at a point, use the points either side of it.',
    ['trapezium rule', 'numerical methods', 'gradient'], F_NUM),
  W('ocr-6993-jun2024-q13', 'fsmq', Jun24, 'Q13',
    'Tom has been asked to solve the equation x^3 - x - 7 = 0.\n(a) Show by sign change that x^3 - x - 7 = 0 has a root, α, in the interval [2, 3].\n(b) Tom uses the iterative formula x_{r+1} = ∛(x_r + 7) to find α.\n(i) Explain how he obtained this iterative formula.\n(ii) Using this iterative formula with x₀ = 2, find α correct to 3 significant figures.',
    [
      kp('evaluates f(2) = 2³ - 2 - 7 = -1', ['f(2) = -1', 'f(2) = 8 - 2 - 7 = -1', '-1']),
      kp('evaluates f(3) = 3³ - 3 - 7 = 17', ['f(3) = 17', 'f(3) = 27 - 3 - 7 = 17', '17']),
      kp('states there is a sign change, so a root lies in [2, 3]', ['sign change', 'changes sign without']),
      kp('rearranges x³ = x + 7 and takes cube roots to get x = ∛(x + 7)', ['x^3 = x + 7', 'x³ = x + 7', 'x = ∛(x + 7)', 'cube root']),
      kp('iterates from x₀ = 2 to get x₁ ≈ 2.080, x₂ ≈ 2.087 and so on', ['x1 = 2.080', '2.080', '2.087']),
      kp('gives α = 2.09 to 3 significant figures', ['2.09'])
    ],
    '(a) f(2) = 2³ - 2 - 7 = -1 and f(3) = 3³ - 3 - 7 = 17. There is a sign change, so a root lies between 2 and 3.\n(b)(i) Rearrange x³ - x - 7 = 0 to x³ = x + 7, then take cube roots: x = ∛(x + 7), giving x_{r+1} = ∛(x_r + 7).\n(ii) Starting with x₀ = 2: x₁ = ∛9 = 2.0801, x₂ = ∛9.0801 = 2.0868, x₃ = ∛9.0868 = 2.0888, and the values converge to α = 2.09 (3 s.f.).',
    'The mark scheme gives marks for f(2) = -1 and f(3) = 17 with a sign change, for the rearrangement, for the iteration and for α = 2.09.',
    'For a sign change, evaluate f at both ends and show one is negative and one is positive. Rearrange the equation to make x the subject for the iteration.',
    ['iteration', 'roots', 'numerical methods'], F_NUM),
  W('ocr-6993-jun2025-q12', 'fsmq', Jun25, 'Q12',
    'Heidi and Charlie have been asked to solve the equation f(x) = 1.3^x - x = 0.\n(a) Show by sign change that f(x) = 0 has a root, α, in the interval [1, 2].\n(b) Heidi uses the iterative formula x_{r+1} = log₁₀ x_r / log₁₀ 1.3 with x₀ = 1.4. Show that the sequence fails to find α.\n(c) Charlie uses the iterative formula x_{r+1} = 1.3^{x_r} with x₀ = 1.4. Determine α correct to 3 significant figures.',
    [
      kp('evaluates f(1) = 0.3 > 0 and f(2) = -0.31 < 0', ['f(1) = 0.3', 'f(2) = -0.31', '0.3 and -0.31', '0.3 > 0']),
      kp('states the sign change gives a root in [1, 2]', ['sign change', 'changes sign']),
      kp('Heidi iteration gives x₁ ≈ 1.282 and x₂ ≈ 0.948', ['x1 = 1.282', '1.282', '0.948']),
      kp('next term x₃ ≈ -0.203 and the following log is undefined because log of a negative number does not exist', ['x3 = -0.203', '-0.203', 'log of a negative', 'log negative']),
      kp('Charlie iteration gives x₁ ≈ 1.444', ['x1 = 1.444', '1.444']),
      kp('next values converge: x₂ ≈ 1.461, x₃ ≈ 1.467, x₄ ≈ 1.469', ['1.461', '1.467', '1.469']),
      kp('gives α = 1.47 to 3 significant figures', ['1.47'])
    ],
    '(a) f(1) = 1.3 - 1 = 0.3 > 0 and f(2) = 1.69 - 2 = -0.31 < 0. There is a sign change, so a root lies in [1, 2].\n(b) Starting with x₀ = 1.4: x₁ = log₁₀(1.4)/log₁₀(1.3) = 1.282, x₂ = log₁₀(1.282)/log₁₀(1.3) = 0.948, x₃ = log₁₀(0.948)/log₁₀(1.3) = -0.203. The next step needs log₁₀ of a negative number, which is undefined, so the sequence fails.\n(c) Starting with x₀ = 1.4: x₁ = 1.3^1.4 = 1.444, x₂ = 1.461, x₃ = 1.467, x₄ = 1.469, x₅ = 1.470. So α = 1.47 to 3 significant figures.',
    'The mark scheme gives marks for f(1) and f(2) and the sign change, for showing the first iteration fails (negative value then log undefined), and for Charlie iteration converging to 1.47.',
    'A root is trapped when f changes sign. For an iteration, calculate successive terms and watch for failure such as log of a negative number.',
    ['iteration', 'roots', 'logarithms'], F_NUM),

  // ---------------------------------------------------------------- FSMQ Exponentials and logarithms
  W('ocr-6993-jun2024-q2', 'fsmq', Jun24, 'Q2',
    'Write log₁₀ 2a + 2 log₁₀ b as a single logarithm.',
    [
      kp('uses the power law: 2 log₁₀ b = log₁₀ b²', ['log10 b^2', 'log₁₀ b²', 'b^2']),
      kp('uses the addition law to get log₁₀(2ab²)', ['log10(2ab^2)', 'log(2ab^2)', '2ab²'])
    ],
    '2 log₁₀ b = log₁₀ b². Then log₁₀ 2a + log₁₀ b² = log₁₀(2a × b²) = log₁₀(2ab²).',
    'The mark scheme gives B1 for log₁₀ b² (or equivalent) and B1 for log₁₀(2ab²).',
    'Use n log A = log Aⁿ, then log A + log B = log(AB).',
    ['logarithms', 'log laws'], F_EXP),
  W('ocr-6993-jun2024-q14', 'fsmq', Jun24, 'Q14',
    'Layla is given data: n = 1, 3, 5, 7, 9; x = 0.5, 1.1, 2.5, 5.7, 12.8. She believes x = k a^n where k and a are constants.\n(a) Show by taking logs of both sides that a straight line is obtained by plotting log₁₀ x against n.\n(b) Plot the values of log₁₀ x against n.\n(c) (i) Draw the line of best fit. (ii) Explain why the model is reasonable.\n(d) Hence estimate values for k and a.',
    [
      kp('takes logs: log₁₀ x = log₁₀ k + n log₁₀ a', ['log10 x = log10 k + n log10 a', 'logx = logk + n loga', 'log₁₀ x = log₁₀ k + n log₁₀ a']),
      kp('identifies the gradient as log₁₀ a and intercept as log₁₀ k', ['gradient = log10 a', 'gradient is log₁₀ a', 'intercept = log10 k', 'gradient log₁₀ a', 'intercept log₁₀ k']),
      kp('explains it is linear in n: intercept log₁₀ k and gradient log₁₀ a', ['straight line', 'linear in n', 'equation of a straight line']),
      kp('calculates log₁₀ x: -0.301, 0.041, 0.398, 0.756, 1.107', ['-0.30, 0.04, 0.40, 0.76, 1.1', '-0.301', '1.107']),
      kp('plots the five points correctly', ['plot the points', 'plots the points', 'points plotted', 'plot these against n']),
      kp('draws a line of best fit', ['line of best fit', 'draw a line of best fit']),
      kp('notes the points lie close to a straight line, so the model is reasonable', ['lie close to a straight line', 'straight line so', 'points lie on a straight line']),
      kp('estimates the gradient ≈ 0.175, giving a ≈ 1.5', ['gradient ≈ 0.175', 'a = 1.5', 'a ≈ 1.5', '1.5']),
      kp('estimates the intercept ≈ -0.5, giving k ≈ 0.3', ['intercept ≈ -0.5', 'k = 0.3', 'k ≈ 0.3', '0.3'])
    ],
    '(a) x = k a^n. Taking log₁₀ of both sides: log₁₀ x = log₁₀ k + n log₁₀ a. This is of the form Y = c + mn, so the graph is a straight line with gradient log₁₀ a and intercept log₁₀ k.\n(b) The values of log₁₀ x are -0.301, 0.041, 0.398, 0.756, 1.107. Plot these against n = 1, 3, 5, 7, 9.\n(c)(i) Draw a straight line of best fit through the plotted points.\n(ii) The points lie close to a straight line, so the model x = k a^n is reasonable.\n(d) Gradient ≈ (1.107 - (-0.301))/(9 - 1) = 0.176, so log₁₀ a ≈ 0.176 and a ≈ 10^0.176 ≈ 1.5. The intercept on the log₁₀ x axis is about -0.5, so k ≈ 10^-0.5 ≈ 0.3.',
    'The mark scheme gives 3 marks for the log derivation, 3 marks for plotting, 1 mark for the line of best fit, 1 mark for the reason and 3 marks for estimating k and a.',
    'Take logs to turn a power relationship into a straight line. The gradient gives log a and the vertical intercept gives log k.',
    ['logarithms', 'exponential models', 'straight line graphs'], F_EXP),
  W('ocr-6993-jun2025-q15a', 'fsmq', Jun25, 'Q15(a)',
    'The population p million of a country after t years since 1920 is modelled by p = c × 10^(kt), where c and k are constants.\n(a) Derive an equation for log₁₀ p in terms of c, k and t.',
    [
      kp('takes log₁₀ of both sides: log₁₀ p = log₁₀(c × 10^(kt))', ['log10 p = log10(c × 10^(kt))', 'log10(c) + log10(10^(kt))', 'log₁₀ p = log₁₀ c + log₁₀ 10^(kt)', 'log₁₀(c × 10^(kt))']),
      kp('uses log₁₀ 10^(kt) = kt', ['log10 10^(kt) = kt', 'log₁₀ 10^(kt) = kt', '= kt']),
      kp('states log₁₀ p = log₁₀ c + kt', ['log10 p = log10 c + kt', 'log₁₀ p = log₁₀ c + kt', 'log10 p = log10 c + k t'])
    ],
    'Take log₁₀ of both sides: log₁₀ p = log₁₀(c × 10^(kt)) = log₁₀ c + log₁₀(10^(kt)). Since log₁₀(10^(kt)) = kt, log₁₀ p = log₁₀ c + kt.',
    'The mark scheme gives M1 for taking logs, M1 for using log₁₀ 10^(kt) = kt, and A1 for log₁₀ p = log₁₀ c + kt.',
    'Use log(AB) = log A + log B, then use the fact that log₁₀(10^X) = X.',
    ['exponential models', 'logarithms', 'log laws'], F_EXP)
];

module.exports = { questions };
