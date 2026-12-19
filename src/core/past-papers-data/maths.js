/*
 * Real past-paper questions: Edexcel International GCSE Mathematics A (4MA1)
 * and OCR Level 3 FSMQ Additional Mathematics (6993).
 *
 * Every prompt below is taken from the official question paper PDF listed in
 * url; every mark-scheme point / answer is taken from the official mark
 * scheme PDF listed in markSchemeUrl. The QP and MS PDFs were downloaded to
 * out/papers/maths/ for verification.
 */
'use strict';

const EdexcelJan2020_1H = {
  board: 'Edexcel', code: '4MA1', paperCode: '4MA1/1H', session: 'Jan 2020', year: 2020,
  paperTitle: 'Edexcel International GCSE Mathematics A, Paper 1H (Higher Tier)',
  url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Mathematics%20A/2016/exam-materials/4MA1_1H_que_20200305.pdf',
  markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Mathematics%20A/2016/exam-materials/4MA1_1H_rms_20200305.pdf'
};
const EdexcelJan2020_2H = {
  board: 'Edexcel', code: '4MA1', paperCode: '4MA1/2H', session: 'Jan 2020', year: 2020,
  paperTitle: 'Edexcel International GCSE Mathematics A, Paper 2H (Higher Tier)',
  url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Mathematics%20A/2016/exam-materials/4MA1_2H_que_20200305.pdf',
  markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Mathematics%20A/2016/exam-materials/4MA1_2H_rms_20200305.pdf'
};
const EdexcelJan2021_1H = {
  board: 'Edexcel', code: '4MA1', paperCode: '4MA1/1H', session: 'Jan 2021', year: 2021,
  paperTitle: 'Edexcel International GCSE Mathematics A, Paper 1H (Higher Tier)',
  url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Mathematics%20A/2016/exam-materials/4MA1_1H_que_20210304.pdf',
  markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Mathematics%20A/2016/exam-materials/4MA1_1H_msc_20210304.pdf'
};
const EdexcelJan2021_2H = {
  board: 'Edexcel', code: '4MA1', paperCode: '4MA1/2H', session: 'Jan 2021', year: 2021,
  paperTitle: 'Edexcel International GCSE Mathematics A, Paper 2H (Higher Tier)',
  url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Mathematics%20A/2016/exam-materials/4MA1_2H_que_20210304.pdf',
  markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Mathematics%20A/2016/exam-materials/4MA1_2H_msc_20210304.pdf'
};
const OCRJun2019 = {
  board: 'OCR', code: '6993', paperCode: '6993/01', session: 'Jun 2019', year: 2019,
  paperTitle: 'OCR Level 3 FSMQ Additional Mathematics, Paper 1 (6993/01)',
  url: 'https://ocr.org.uk/Images/619293-question-paper.pdf',
  markSchemeUrl: 'https://ocr.org.uk/Images/619295-mark-scheme.pdf'
};
const OCRJun2022 = {
  board: 'OCR', code: '6993', paperCode: '6993/01', session: 'Jun 2022', year: 2022,
  paperTitle: 'OCR Level 3 FSMQ Additional Mathematics, Paper 1 (6993/01)',
  url: 'https://ocr.org.uk/Images/677805-question-paper.pdf',
  markSchemeUrl: 'https://ocr.org.uk/Images/677807-mark-scheme.pdf'
};

const questions = [
  {
    id: 'edexcel-4ma1-jan2020-1h-q5', subject: 'maths', ...EdexcelJan2020_1H,
    questionRef: 'Q5',
    prompt: '120 children go on an activity holiday.\nThe ratio of the number of girls to the number of boys is 3 : 5\nOn Sunday, all the children either go sailing or go climbing.\n16/25 of the boys go climbing.\nTwice as many girls go sailing as go climbing.\nWork out how many children go sailing on Sunday.',
    marks: 6, questionType: 'written', minPoints: 6,
    keyPoints: [
      { label: 'divides 120 in the ratio 3 : 5, e.g. 120 ÷ (3 + 5) = 15', any: ['120 ÷ (3 + 5)', '120 ÷ (3+5)', '120/(3+5)', '120 / (3 + 5)', '120 ÷ 8', '120/8', '3 + 5', '120 ÷ (3 + 5) = 15'] },
      { label: 'finds 45 girls or 75 boys', any: ['45 girls', 'girls = 45', '45', '75 boys', 'boys = 75', '75', '3/8 × 120', '5/8 × 120', '3/8 * 120', '5/8 * 120'] },
      { label: 'finds 30 girls sailing or 15 girls climbing', any: ['30 girls', 'girls sailing = 30', 'girls sailing=30', '15 girls', 'girls climbing = 15', 'girls climbing=15', '2/3 × 45', '45 ÷ 3 × 2', '45/3 × 2', '30', '15'] },
      { label: 'finds 48 boys climbing or 27 boys sailing', any: ['48 boys', 'boys climbing = 48', 'boys climbing=48', '27 boys', 'boys sailing = 27', 'boys sailing=27', '75 × 16/25', '75 × 9/25', '16/25 × 75', '9/25 × 75', '48', '27'] },
      { label: 'adds the girls sailing and boys sailing (30 + 27)', any: ['30 + 27', '30+27', '27 + 30', '27+30', '45 - 15 + 75 - 48', '45 − 15 + 75 − 48', '75 - 48 + 45 - 15'] },
      { label: 'final answer 57 children', any: ['57', '57 children', '57 children go sailing'] }
    ],
    model: '120 ÷ (3 + 5) = 15, so there are 45 girls and 75 boys. 16/25 of 75 = 48 boys climb, so 75 − 48 = 27 boys sail. Twice as many girls sail as climb, so 30 girls sail and 15 climb (30 + 15 = 45). Total sailing = 30 + 27 = 57 children.',
    why: 'The official mark scheme awards method marks for sharing 120 in 3 : 5, finding the girls and boys, working out boys climbing (or sailing), working out girls sailing (or climbing), and combining the two sailing groups.',
    reteach: 'Share 120 in the ratio 3 : 5 first, then work out the boys and girls groups separately before adding the two sailing numbers.',
    topics: ['ratio', 'fractions', 'sharing in a ratio', 'proportion', 'word problem'],
    lessonIds: ['maths-ratio-ks3', 'maths-fractions-gcse', 'maths-fractions-ks3', 'fsmq-equations-from-context', 'maths4ma1-ratio-problem-solving-maps', 'maths4ma1-ratio-sharing']
  },
  {
    id: 'edexcel-4ma1-jan2020-1h-q6a', subject: 'maths', ...EdexcelJan2020_1H,
    questionRef: 'Q6(a)',
    prompt: 'Write 7.8 × 10⁻⁴ as an ordinary number.',
    marks: 1, questionType: 'numeric', answer: 0.00078, tolerance: 0, unit: '',
    model: '0.00078',
    why: '10⁻⁴ means divide by 10 000, so 7.8 × 10⁻⁴ = 0.00078.',
    reteach: 'Move the decimal point four places to the left for a negative power of ten.',
    topics: ['standard form', 'ordinary number', 'powers of ten', 'place value'],
    lessonIds: ['physics-course-math-standard-form', 'maths-place-value-ks3', 'maths4ma1-standard-form']
  },
  {
    id: 'edexcel-4ma1-jan2020-1h-q7a', subject: 'maths', ...EdexcelJan2020_1H,
    questionRef: 'Q7(a)',
    prompt: 'Expand and simplify (m − 8)(m + 5)',
    marks: 2, questionType: 'written', minPoints: 2,
    keyPoints: [
      { label: 'expands to four correct terms, e.g. m² − 8m + 5m − 40', any: ['m^2 - 8m + 5m - 40', 'm^2-8m+5m-40', 'm^2 + 5m - 8m - 40', 'm^2+5m-8m-40', 'm² - 8m + 5m - 40', 'm² − 8m + 5m − 40', 'm^2 - 3m - 40', 'm^2-3m-40', 'm² - 3m - 40'] },
      { label: 'simplifies to m² − 3m − 40', any: ['m^2 - 3m - 40', 'm^2-3m-40', 'm² - 3m - 40', 'm²-3m-40', 'm^2 − 3m − 40', 'm^2 -3m -40', 'm² − 3m − 40'] }
    ],
    model: '(m − 8)(m + 5) = m² + 5m − 8m − 40 = m² − 3m − 40',
    why: 'Expand all four products from the brackets and then collect the two like terms 5m and −8m.',
    reteach: 'Use the grid or FOIL method: first, outside, inside, last. Then collect like terms.',
    topics: ['expanding brackets', 'expand and simplify', 'quadratics', 'algebra'],
    lessonIds: ['maths-expanding-brackets-gcse', 'maths-quadratics-gcse', 'fsmq-expanding-brackets', 'maths4ma1-expanding-triple-brackets']
  },
  {
    id: 'edexcel-4ma1-jan2020-1h-q11', subject: 'maths', ...EdexcelJan2020_1H,
    questionRef: 'Q11',
    prompt: 'Max invests $6000 in a savings account for 3 years.\nThe account pays compound interest at a rate of 1.5% per year for the first 2 years.\nThe compound interest rate changes for the third year.\nAt the end of 3 years, there is a total of $6311.16 in the account.\nWork out the compound interest rate for the third year.\nGive your answer correct to 1 decimal place.',
    marks: 3, questionType: 'written', minPoints: 3,
    keyPoints: [
      { label: 'finds the amount after two years: 6000 × 1.015² = 6181.35', any: ['6181.35', '6000 × 1.015^2', '6000 × 1.015²', '6000 × 1.015^2 = 6181.35', '6000 × 1.015² = 6181.35', '1.015^2', '1.015²', '1.030225'] },
      { label: 'divides to find the third-year multiplier: 6311.16 ÷ 6181.35 = 1.021', any: ['6311.16 ÷ 6181.35', '6311.16 / 6181.35', '6311.16÷6181.35', '6311.16/6181.35', '1.021', '1.021...', '1.05186 ÷ 1.030225'] },
      { label: 'gives the third-year rate as 2.1%', any: ['2.1%', '2.1 %', '2.1', '2.10%'] }
    ],
    model: 'After two years: 6000 × 1.015² = $6181.35. Third-year multiplier = 6311.16 ÷ 6181.35 = 1.021. This is a 2.1% increase, so the third-year rate is 2.1%.',
    why: 'The mark scheme awards M1 for the amount/multiplier after two years, M1 for finding the third-year multiplier, and A1 for 2.1%.',
    reteach: 'First apply 1.5% twice with multipliers, then divide the final amount by the two-year amount to find the third multiplier.',
    topics: ['percentages', 'compound interest', 'percentage change', 'multipliers', 'growth'],
    lessonIds: ['maths-percentages-ks3', 'fsmq-growth-decay', 'maths4ma1-compound-interest-depreciation']
  },
  {
    id: 'edexcel-4ma1-jan2020-2h-q9', subject: 'maths', ...EdexcelJan2020_2H,
    questionRef: 'Q9',
    prompt: 'The density of gold is 19.3 g/cm³\nA gold bar has volume 150 cm³\nWork out the mass of the gold bar.',
    marks: 2, questionType: 'numeric', answer: 2895, tolerance: 0, unit: 'g',
    model: '2895 g',
    why: 'Mass = density × volume = 19.3 × 150 = 2895 g.',
    reteach: 'Use the formula mass = density × volume, then check the units are grams.',
    topics: ['density', 'compound measures', 'mass', 'volume', 'formula'],
    lessonIds: ['physics-course-slg-density', 'maths4ma1-units-and-compound-measures']
  },
  {
    id: 'edexcel-4ma1-jan2020-2h-q17', subject: 'maths', ...EdexcelJan2020_2H,
    questionRef: 'Q17',
    prompt: 'Prove that the difference between two consecutive square numbers is always an odd number.\nShow clear algebraic working.',
    marks: 3, questionType: 'written', minPoints: 3,
    keyPoints: [
      { label: 'sets up two consecutive squares algebraically, e.g. n² − (n − 1)² or (n + 1)² − n²', any: ['n^2 - (n - 1)^2', 'n^2-(n-1)^2', 'n^2 - (n-1)^2', 'n² − (n − 1)²', 'n² - (n - 1)²', '(n + 1)^2 - n^2', '(n+1)^2 - n^2', '(n+1)^2-n^2', '(n + 1)² − n²', '(n-1)^2 - n^2', 'n^2 - (n+1)^2'] },
      { label: 'expands and simplifies to 2n − 1 or 2n + 1', any: ['2n - 1', '2n-1', '2n + 1', '2n+1', '2n − 1', '2n − 1', '-2n + 1', '-2n+1', '-2n − 1', 'n^2 - n^2 + 2n - 1', 'n^2 + 2n + 1 - n^2'] },
      { label: 'states that 2n ± 1 is always odd and concludes the proof', any: ['always odd', 'is odd', 'an odd number', 'odd number', '2n ± 1', '2n - 1 is odd', '2n + 1 is odd', '2n-1 is odd', '2n+1 is odd'] }
    ],
    model: 'Let the two consecutive square numbers be n² and (n − 1)². Their difference is n² − (n − 1)² = n² − (n² − 2n + 1) = 2n − 1. Since 2n − 1 = 2(n − 1) + 1, it is one more than an even number, so it is always odd.',
    why: 'The mark scheme awards M1 for a correct algebraic expression, M1 for correct expansion/simplification, and A1 for reaching an expression of the form 2n ± 1 with a conclusion.',
    reteach: 'Call the consecutive numbers n and n − 1 (or n and n + 1), square them, subtract, and simplify.',
    topics: ['proof', 'algebraic proof', 'consecutive numbers', 'odd and even', 'expanding brackets'],
    lessonIds: ['fsmq-proof-reasoning', 'fsmq-proof-identities', 'maths-expanding-brackets-gcse', 'maths4ma1-algebraic-proof-identities']
  },
  {
    id: 'edexcel-4ma1-jan2021-1h-q9b', subject: 'maths', ...EdexcelJan2021_1H,
    questionRef: 'Q9(b)',
    prompt: 'Factorise x² + 5x − 36\nHence, solve x² + 5x − 36 = 0',
    marks: 3, questionType: 'written', minPoints: 3,
    keyPoints: [
      { label: 'factorises as (x + 9)(x − 4)', any: ['(x + 9)(x - 4)', '(x+9)(x-4)', '(x - 4)(x + 9)', '(x-4)(x+9)', '(x + 9)(x − 4)', '(x − 4)(x + 9)', '(x+9)(x−4)'] },
      { label: 'finds the solution x = −9', any: ['x = -9', 'x=-9', 'x = −9', 'x=−9'] },
      { label: 'finds the solution x = 4', any: ['x = 4', 'x=4', 'x = +4', 'x=+4'] }
    ],
    model: 'x² + 5x − 36 = (x + 9)(x − 4). So (x + 9)(x − 4) = 0, giving x = −9 or x = 4.',
    why: 'The mark scheme awards M1 for a correct factor pair, A1 for the correct factorisation, and B1 for both solutions.',
    reteach: 'Look for two numbers with product −36 and sum +5: those are +9 and −4.',
    topics: ['quadratics', 'factorising', 'solving quadratics', 'factorise', 'algebra'],
    lessonIds: ['maths-quadratics-gcse', 'maths-factorising-gcse', 'fsmq-factorising-monic-quadratics', 'fsmq-quadratic-formula', 'maths4ma1-quadratic-factorising-solve']
  },
  {
    id: 'edexcel-4ma1-jan2021-1h-q19', subject: 'maths', ...EdexcelJan2021_1H,
    questionRef: 'Q19',
    prompt: 'Solve the simultaneous equations\nx² − 9y − x = 2y² − 12\nx + 2y − 1 = 0\nShow clear algebraic working.',
    marks: 5, questionType: 'written', minPoints: 5,
    keyPoints: [
      { label: 'substitutes x = 1 − 2y (or equivalent) into the quadratic equation', any: ['x = 1 - 2y', 'x=1-2y', '1 - 2y', '1-2y', 'x = 1 − 2y', 'y = (1 - x)/2', 'x = -(2y) + 1'] },
      { label: 'forms the correct quadratic, e.g. 2y² − 11y + 12 = 0 or x² + 9x + 14 = 0', any: ['2y^2 - 11y + 12 = 0', '2y^2-11y+12=0', '2y² - 11y + 12 = 0', '2y²-11y+12=0', '2y^2 - 11y + 12', 'x^2 + 9x + 14 = 0', 'x^2+9x+14=0', 'x² + 9x + 14 = 0'] },
      { label: 'factorises or solves the quadratic: y = 3/2 or y = 4 (or x = −2 or x = −7)', any: ['(2y - 3)(y - 4)', '(2y-3)(y-4)', '(y - 4)(2y - 3)', 'y = 3/2', 'y=3/2', 'y = 4', 'y=4', 'y = 1.5', 'y=1.5', '(x + 2)(x + 7)', '(x+2)(x+7)', 'x = -2', 'x=-2', 'x = -7', 'x=-7', 'x = −2', 'x = −7'] },
      { label: 'gives both y-values y = 3/2 and y = 4, or both x-values x = −2 and x = −7', any: ['y = 3/2', 'y=3/2', 'y = 1.5', 'y = 4', 'y=4', 'x = -2', 'x=-2', 'x = -7', 'x=-7', 'x = −2', 'x = −7'] },
      { label: 'pairs the solutions correctly: (−2, 3/2) and (−7, 4)', any: ['(-2, 3/2)', '(-2,3/2)', 'x = -2, y = 3/2', 'x=-2, y=3/2', 'x = −2, y = 3/2', '(-7, 4)', '(-7,4)', 'x = -7, y = 4', 'x=-7, y=4', 'x = −7, y = 4'] }
    ],
    model: 'From x + 2y − 1 = 0, x = 1 − 2y. Substitute into x² − 9y − x = 2y² − 12: (1 − 2y)² − 9y − (1 − 2y) = 2y² − 12. This simplifies to 2y² − 11y + 12 = 0, so (2y − 3)(y − 4) = 0. Thus y = 3/2 or y = 4. Substituting back gives x = −2 when y = 3/2, and x = −7 when y = 4. Solutions: (−2, 3/2) and (−7, 4).',
    why: 'The mark scheme awards M1 for substitution, A1 for the correct quadratic, M1 for a complete method to solve it, A1 for both x- or y-values, and A1 for correctly paired coordinates.',
    reteach: 'Rearrange the linear equation to make x the subject, substitute into the quadratic equation, solve for y, then substitute back to find each x.',
    topics: ['simultaneous equations', 'linear and quadratic', 'substitution', 'quadratics', 'algebra'],
    lessonIds: ['maths-simultaneous-equations-gcse', 'fsmq-simultaneous-linear-quadratic', 'fsmq-simultaneous-linear-substitution', 'maths4ma1-simultaneous-linear-quadratic']
  },
  {
    id: 'edexcel-4ma1-jan2021-1h-q24', subject: 'maths', ...EdexcelJan2021_1H,
    questionRef: 'Q24',
    prompt: 'An arithmetic series has first term a and common difference d.\nThe sum of the first 2n terms of the series is four times the sum of the first n terms of the series.\nFind an expression for a in terms of d.\nShow your working clearly.',
    marks: 4, questionType: 'written', minPoints: 4,
    keyPoints: [
      { label: 'writes a correct expression for S₂ₙ, e.g. n[2a + (2n − 1)d]', any: ['n[2a + (2n - 1)d]', 'n[2a+(2n-1)d]', 'n(2a + (2n - 1)d)', 'n(2a+(2n-1)d)', 'n[2a + (2n − 1)d]', '2n/2[2a + (2n - 1)d]', '2n/2(2a + (2n - 1)d)'] },
      { label: 'sets up the equation S₂ₙ = 4Sₙ', any: ['s2n = 4sn', 's2n=4sn', 's₂ₙ = 4sₙ', 's₂ₙ=4sₙ', 's_2n = 4s_n', '= 4 × n/2[2a + (n - 1)d]', '= 4 × n/2(2a + (n - 1)d)', '= 4 × n/2[2a + (n − 1)d]', '4 × n/2[2a + (n - 1)d]', '4 × n/2(2a + (n - 1)d)', '= 4n/2[2a + (n - 1)d]'] },
      { label: 'simplifies to a correct linear equation in a and d, e.g. 2a − d = 4a − 2d or d = 2a', any: ['2a - d = 4a - 2d', '2a-d=4a-2d', '2a − d = 4a − 2d', 'd = 2a', 'd=2a', '2a = d', '2a=d', '2a - d = 0', '2a-d=0'] },
      { label: 'final answer a = d/2', any: ['a = d/2', 'a=d/2', 'a = d / 2', 'a = 1/2 d', 'a = 0.5d', 'a = ½d', 'a = d/2 oe'] }
    ],
    model: 'S₂ₙ = (2n/2)[2a + (2n − 1)d] = n[2a + (2n − 1)d]. Sₙ = (n/2)[2a + (n − 1)d]. S₂ₙ = 4Sₙ gives n[2a + (2n − 1)d] = 2n[2a + (n − 1)d]. Divide by n: 2a + (2n − 1)d = 4a + (2n − 2)d. So 2a = d, giving a = d/2.',
    why: 'The mark scheme awards M1 for a correct S₂ₙ expression, M1 for setting S₂ₙ = 4Sₙ, M1 for a correct linear equation, and A1 for a = d/2.',
    reteach: 'Write down the sum formula for n terms and for 2n terms, substitute carefully, then divide both sides by n.',
    topics: ['sequences', 'arithmetic series', 'sum of series', 'algebra', 'proof'],
    lessonIds: ['fsmq-arithmetic-series', 'maths-sequences-gcse', 'fsmq-arithmetic-sequences', 'maths4ma1-arithmetic-series-sum']
  },
  {
    id: 'edexcel-4ma1-jan2021-2h-q5ci', subject: 'maths', ...EdexcelJan2021_2H,
    questionRef: 'Q5(c)(i)',
    prompt: 'Solve the inequality 7t − 8 < 2t + 7',
    marks: 2, questionType: 'written', minPoints: 2,
    keyPoints: [
      { label: 'rearranges to 5t < 15 (or 7t − 2t < 7 + 8)', any: ['5t < 15', '5t<15', '7t - 2t < 7 + 8', '7t-2t<7+8', '7t − 2t < 7 + 8', '7t - 8 - 2t < 7'] },
      { label: 'final answer t < 3', any: ['t < 3', 't<3', 't <3', 't< 3', 't is less than 3'] }
    ],
    model: '7t − 8 < 2t + 7; subtract 2t: 5t − 8 < 7; add 8: 5t < 15; divide by 5: t < 3.',
    why: 'The mark scheme awards M1 for collecting terms correctly and A1 for t < 3.',
    reteach: 'Collect the t terms on one side and the numbers on the other, remembering that adding or subtracting does not flip the inequality sign.',
    topics: ['inequalities', 'solving inequalities', 'linear inequalities', 'algebra'],
    lessonIds: ['maths-inequalities-gcse', 'fsmq-linear-inequalities', 'maths4ma1-linear-inequalities']
  },
  {
    id: 'edexcel-4ma1-jan2021-2h-q9', subject: 'maths', ...EdexcelJan2021_2H,
    questionRef: 'Q9',
    prompt: 'A = 2³ × 3² × 5² × 11\nB = 2⁴ × 3 × 5⁴ × 13\nFind the lowest common multiple (LCM) of A and B.\nGive your answer as a product of powers of prime numbers.',
    marks: 2, questionType: 'written', minPoints: 2,
    keyPoints: [
      { label: 'uses the highest power of a shared prime, e.g. 2⁴, 3² or 5⁴', any: ['2^4', '2⁴', '3^2', '3²', '5^4', '5⁴', '2^4 × 3^2', '2^4 × 5^4', '3^2 × 5^4'] },
      { label: 'gives the LCM as 2⁴ × 3² × 5⁴ × 11 × 13', any: ['2^4 × 3^2 × 5^4 × 11 × 13', '2^4 x 3^2 x 5^4 x 11 x 13', '2^4 * 3^2 * 5^4 * 11 * 13', '2⁴ × 3² × 5⁴ × 11 × 13', '2⁴×3²×5⁴×11×13', '2^4×3^2×5^4×11×13', '2^4 × 3^2 × 5^4 × 11 × 13'] }
    ],
    model: 'LCM = 2⁴ × 3² × 5⁴ × 11 × 13 (= 12 870 000)',
    why: 'The mark scheme awards B2 for 2⁴ × 3² × 5⁴ × 11 × 13; B1 is available for a correct unsimplified product or at least one of the highest powers correct.',
    reteach: 'For each prime, choose the greatest power that appears in either A or B, then multiply all those highest powers together.',
    topics: ['lcm', 'lowest common multiple', 'prime factors', 'prime factorisation', 'indices', 'number'],
    lessonIds: ['fsmq-index-laws-multiply-divide', 'maths-place-value-ks3', 'maths4ma1-hcf-lcm-prime-factors']
  },
  {
    id: 'ocr-6993-jun2019-q3', subject: 'fsmq', ...OCRJun2019,
    questionRef: 'Q3',
    prompt: 'Find the equation of the normal to the curve y = x³ − 2x² + 2x + 4 at the point (2, 8).',
    marks: 6, questionType: 'written', minPoints: 6,
    keyPoints: [
      { label: 'differentiates to get dy/dx = 3x² − 4x + 2', any: ['3x^2 - 4x + 2', '3x^2-4x+2', '3x² - 4x + 2', '3x²-4x+2', '3x^2 − 4x + 2', 'dy/dx = 3x^2 - 4x + 2', 'dy/dx=3x^2-4x+2'] },
      { label: 'evaluates the tangent gradient at (2, 8): 6', any: ['3(2)^2 - 4(2) + 2', '3(2)^2-4(2)+2', '3(2)² - 4(2) + 2', '12 - 8 + 2', '12-8+2', 'gradient = 6', 'gradient=6', 'm = 6', 'm=6', 'tangent gradient is 6'] },
      { label: 'uses the negative reciprocal: normal gradient = −1/6', any: ['-1/6', '−1/6', '-1/6', 'm = -1/6', 'm=-1/6', 'gradient of normal = -1/6', 'normal gradient = -1/6', '-1 ÷ 6', '-0.1667'] },
      { label: 'uses the point (2, 8) with the normal gradient: y − 8 = −1/6(x − 2)', any: ['y - 8 = -1/6(x - 2)', 'y-8=-1/6(x-2)', 'y − 8 = −1/6(x − 2)', 'y - 8 = -1/6 (x - 2)', 'y - 8 = -1/6(x-2)', 'y - 8 = -(1/6)(x - 2)'] },
      { label: 'multiplies through by 6: 6y − 48 = −(x − 2)', any: ['6y - 48 = -(x - 2)', '6y-48=-(x-2)', '6y − 48 = −(x − 2)', '6y - 48 = -x + 2', '6y-48=-x+2', '6(y - 8) = -(x - 2)', '6(y-8)=-(x-2)', '6y - 48 + x - 2 = 0'] },
      { label: 'rearranges to 6y = 50 − x or an equivalent correct form', any: ['6y = 50 - x', '6y=50-x', '6y = 50 − x', '6y=50−x', 'x + 6y = 50', 'x+6y=50', 'x + 6y = 50', 'y = (50 - x)/6', 'y = (50 − x)/6', 'y = 50/6 - x/6', 'y = -x/6 + 25/3', '6y + x = 50', '6y+x=50', 'x + 6y - 50 = 0'] }
    ],
    model: 'dy/dx = 3x² − 4x + 2. At x = 2, the tangent gradient is 3(2)² − 4(2) + 2 = 12 − 8 + 2 = 6. The normal gradient is the negative reciprocal, −1/6. Using the point (2, 8): y − 8 = −1/6(x − 2). Multiply by 6: 6y − 48 = −(x − 2), so 6y − 48 = −x + 2 and 6y = 50 − x (or x + 6y = 50).',
    why: 'The mark scheme awards marks for differentiating, evaluating the tangent gradient, taking the negative reciprocal, substituting the point into a line equation, and rearranging to a correct three-term form.',
    reteach: 'Differentiate first, substitute x = 2 for the tangent gradient, flip and negate for the normal gradient, then use y − y₁ = m(x − x₁).',
    topics: ['differentiation', 'normal', 'tangent', 'equation of a line', 'gradient', 'calculus'],
    lessonIds: ['fsmq-normal-equation', 'fsmq-tangent-gradient', 'fsmq-differentiate-sums', 'fsmq-equation-of-a-line', 'maths-differentiation-a']
  },
  {
    id: 'ocr-6993-jun2019-q5', subject: 'fsmq', ...OCRJun2019,
    questionRef: 'Q5',
    prompt: 'Solve the equation log₁₀ x + log₁₀(x + 2) = 3 log₁₀ 2.',
    marks: 5, questionType: 'written', minPoints: 5,
    keyPoints: [
      { label: 'combines the left-hand logs: log₁₀ x(x + 2)', any: ['log10 x(x + 2)', 'log10 x(x+2)', 'log10(x(x + 2))', 'log10(x(x+2))', 'log10(x^2 + 2x)', 'log10(x² + 2x)', 'log x(x + 2)', 'log x(x+2)', 'log₁₀ x(x + 2)', 'log₁₀(x(x + 2))'] },
      { label: 'uses the power rule on the right: log₁₀ 2³ = log₁₀ 8', any: ['log10 2^3', 'log10 8', 'log10(2^3)', 'log10(8)', 'log₁₀ 2³', 'log₁₀ 8', '2^3', '2³', 'log 2^3', 'log 8'] },
      { label: 'removes the logs and forms x² + 2x − 8 = 0', any: ['x^2 + 2x - 8 = 0', 'x^2+2x-8=0', 'x² + 2x − 8 = 0', 'x²+2x−8=0', 'x^2 + 2x = 8', 'x^2+2x=8', 'x² + 2x = 8', 'x^2 + 2x - 8'] },
      { label: 'factorises or solves to x = −4 and x = 2', any: ['(x + 4)(x - 2)', '(x+4)(x-2)', '(x - 2)(x + 4)', '(x-2)(x+4)', '(x + 4)(x − 2)', 'x = -4 or x = 2', 'x = -4, x = 2', 'x=-4 or x=2', 'x = 2 or x = -4', 'x = 2 or x = −4', '-4, 2', '-4 and 2', '-4 or 2'] },
      { label: 'rejects x = −4 and gives the valid solution x = 2', any: ['reject', 'x ≠ -4', 'x ≠ −4', 'x = -4 is invalid', 'x = -4 is not valid', 'x = -4 is not possible', 'x = -4 rejected', 'x=-4 rejected', 'negative root', 'log of a negative', 'log of negative', 'so x = 2', 'therefore x = 2', 'x = 2 only', 'x=2', 'x = 2'] }
    ],
    model: 'log₁₀ x + log₁₀(x + 2) = log₁₀[x(x + 2)] and 3 log₁₀ 2 = log₁₀ 2³ = log₁₀ 8. So x(x + 2) = 8, giving x² + 2x − 8 = 0. Factorise: (x + 4)(x − 2) = 0, so x = −4 or x = 2. Logs are only defined for positive numbers, so reject x = −4. Answer: x = 2.',
    why: 'The mark scheme awards B1 for the log multiplication rule, B1 for the power rule, M1 for removing logs and forming the quadratic, A1 for both roots, and A1 for rejecting −4 and giving x = 2.',
    reteach: 'Use log A + log B = log(AB) and n log A = log(Aⁿ), then equate the arguments. Check both roots in the original logs.',
    topics: ['logarithms', 'log equations', 'log laws', 'quadratics', 'algebra'],
    lessonIds: ['fsmq-log-equations', 'fsmq-log-laws', 'maths-logarithms-a']
  },
  {
    id: 'ocr-6993-jun2022-q2a', subject: 'fsmq', ...OCRJun2022,
    questionRef: 'Q2(a)',
    prompt: 'A passenger train is 175 m long and is stationary in a station. As it leaves the station it accelerates with uniform acceleration. When the front of the train reaches the end of the platform it is travelling at a speed of 3 m s⁻¹ and when the rear of the train reaches the end of the platform it is travelling at a speed of 18 m s⁻¹.\n(a) Determine the uniform acceleration of the train.',
    marks: 2, questionType: 'written', minPoints: 2,
    keyPoints: [
      { label: 'uses v² = u² + 2as with u = 3, v = 18, s = 175', any: ['18^2 = 3^2 + 2 × a × 175', '18^2 = 3^2 + 2a(175)', '18^2=3^2+2×a×175', '18^2 = 3^2 + 2a × 175', '18^2 = 3^2 + 2 * a * 175', '18² = 3² + 2 × a × 175', '18² = 3² + 2a × 175', 'v^2 = u^2 + 2as', 'v² = u² + 2as', '324 = 9 + 350a', '324=9+350a', '324 = 9 + 350 × a'] },
      { label: 'solves to a = 0.9 m/s²', any: ['a = 0.9', 'a=0.9', '0.9 m/s^2', '0.9 m/s²', '0.9 m s^-2', '0.9 ms^-2', '0.9 m/s2', '0.9'] }
    ],
    model: 'When the front reaches the end, the rear is 175 m behind it and moving at 3 m/s. When the rear reaches the end, it has travelled 175 m and has speed 18 m/s. Using v² = u² + 2as: 18² = 3² + 2 × a × 175, so 324 = 9 + 350a, 350a = 315, a = 0.9 m/s².',
    why: 'The mark scheme awards M1 for using a suitable SUVAT equation and A1 for a = 0.9.',
    reteach: 'Use v² = u² + 2as with u = 3, v = 18 and s = 175 (the length of the train).',
    topics: ['kinematics', 'constant acceleration', 'suvat', 'mechanics', 'motion'],
    lessonIds: ['fsmq-constant-acceleration', 'fsmq-kinematics-context', 'fsmq-kinematics-variable-integration']
  },
  {
    id: 'ocr-6993-jun2022-q6b', subject: 'fsmq', ...OCRJun2022,
    questionRef: 'Q6(b)',
    prompt: 'Layla drives to work along a road which has three sets of traffic lights. The lights work independently of each other. Experience indicates that the probability that Layla has to stop at each set of lights is 0.5, 0.6 and 0.7 respectively.\n(b) Calculate the probability that Layla has to stop exactly once on a particular journey to work.',
    marks: 3, questionType: 'written', minPoints: 3,
    keyPoints: [
      { label: 'finds a correct three-factor product for stopping exactly once, e.g. 0.5 × 0.4 × 0.3 = 0.06', any: ['0.5 × 0.4 × 0.3', '0.5×0.4×0.3', '0.5 * 0.4 * 0.3', '0.5 × 0.6 × 0.3', '0.5×0.6×0.3', '0.5 × 0.4 × 0.7', '0.5×0.4×0.7', '0.06', '0.09', '0.14'] },
      { label: 'adds the three stopping cases, e.g. 0.06 + 0.09 + 0.14', any: ['0.06 + 0.09 + 0.14', '0.06+0.09+0.14', '0.09 + 0.14 + 0.06', '0.14 + 0.09 + 0.06', '0.5 × 0.4 × 0.3 + 0.5 × 0.6 × 0.3 + 0.5 × 0.4 × 0.7', '0.5×0.4×0.3 + 0.5×0.6×0.3 + 0.5×0.4×0.7', '0.5 * 0.4 * 0.3 + 0.5 * 0.6 * 0.3 + 0.5 * 0.4 * 0.7'] },
      { label: 'final probability 0.29', any: ['0.29', '29%', '29/100', '0.290'] }
    ],
    model: 'Stopping at the first only: 0.5 × 0.4 × 0.3 = 0.06. Stopping at the second only: 0.5 × 0.6 × 0.3 = 0.09. Stopping at the third only: 0.5 × 0.4 × 0.7 = 0.14. Total = 0.06 + 0.09 + 0.14 = 0.29.',
    why: 'The mark scheme awards B1 for a correct product, B1 for adding the three cases, and B1 for 0.29.',
    reteach: 'List the three ways to stop exactly once: stop–go–go, go–stop–go, go–go–stop. Remember the probability of not stopping is 1 minus the stopping probability.',
    topics: ['probability', 'combined events', 'tree diagrams', 'independent events'],
    lessonIds: ['fsmq-tree-diagrams', 'fsmq-probability-combined', 'fsmq-probability-basics', 'maths-probability-gcse']
  },
  {
    id: 'ocr-6993-jun2022-q8', subject: 'fsmq', ...OCRJun2022,
    questionRef: 'Q8',
    prompt: 'The gradient function of a curve is given by dy/dx = 2 + 4x − 3x² and the curve passes through the point (1, 2).\nDetermine the equation of the curve.',
    marks: 4, questionType: 'written', minPoints: 4,
    keyPoints: [
      { label: 'integrates to get y = 2x + 2x² − x³ + c', any: ['y = 2x + 2x^2 - x^3 + c', 'y=2x+2x^2-x^3+c', '2x + 2x^2 - x^3 + c', '2x+2x^2-x^3+c', '2x + 2x² − x³ + c', '2x + 2x² - x³ + c', '2x+2x²-x³+c', 'y = 2x + 2x² − x³ + c'] },
      { label: 'substitutes (1, 2): 2 = 2 + 2 − 1 + c', any: ['2 = 2 + 2 - 1 + c', '2=2+2-1+c', '2 = 2 + 2 − 1 + c', '2 = 2(1) + 2(1)^2 - (1)^3 + c', '2 = 2(1) + 2(1)² - (1)³ + c', '2 = 2 + 2 - 1 + c', '2=2+2−1+c'] },
      { label: 'solves for c = −1', any: ['c = -1', 'c=-1', 'c = −1', 'c=−1', 'c = -1'] },
      { label: 'final equation y = 2x + 2x² − x³ − 1', any: ['y = 2x + 2x^2 - x^3 - 1', 'y=2x+2x^2-x^3-1', 'y = 2x + 2x² − x³ − 1', 'y=2x+2x²−x³−1', 'y = 2x + 2x^2 - x^3 -1', 'y = -x^3 + 2x^2 + 2x - 1', 'y=-x^3+2x^2+2x-1', 'y = -x³ + 2x² + 2x − 1', 'y=-x³+2x²+2x−1', '2x + 2x^2 - x^3 - 1'] }
    ],
    model: 'Integrate: y = 2x + 2x² − x³ + c. At (1, 2): 2 = 2(1) + 2(1)² − (1)³ + c = 2 + 2 − 1 + c = 3 + c, so c = −1. Therefore y = 2x + 2x² − x³ − 1.',
    why: 'The mark scheme awards M1 for integrating at least two powers correctly, A1 for the correct integral including + c, M1 for substituting (1, 2), and A1 for the final equation.',
    reteach: 'Integrate term by term: 2 becomes 2x, 4x becomes 2x², −3x² becomes −x³. Then use the point to find the constant c.',
    topics: ['integration', 'calculus', 'constant of integration', 'curve equation', 'differentiation'],
    lessonIds: ['fsmq-integrate-powers', 'fsmq-reverse-differentiation-constant', 'maths-integration-a']
  }
];

module.exports = { questions };
