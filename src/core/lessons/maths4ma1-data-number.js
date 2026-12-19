/*
 * Edexcel IGCSE Mathematics A (4MA1) Higher course data: Number (1.1-1.5, 1.10-1.11).
 * All teaching, examples and questions are original OnTask content.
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
      id: 'integer-operations-order', sec: 'number', sp: '1.1', diff: 'foundation', higherOnly: false,
      title: 'Integer operations and order of operations',
      summary: 'Work accurately with negative integers and apply the order of operations (BIDMAS) to multi-step calculations.',
      teach: 'Integers include positive numbers, zero and negative numbers. When adding and subtracting, think of a number line: adding a negative moves left and subtracting a negative moves right. For any calculation, use the order of operations: Brackets, Indices, Division and Multiplication (left to right), then Addition and Subtraction (left to right). In an expression such as -2^2, the index applies only to the 2, so the result is -4; write (-2)^2 with brackets when the negative sign is also squared.',
      examples: [
        'Work out 20 - 4(3 - 8). Step 1: brackets first, 3 - 8 = -5. Step 2: multiply, 4 × (-5) = -20. Step 3: subtract, 20 - (-20) = 40.',
        'Work out (-3)^2 + 2 × (-4). Step 1: indices, (-3)^2 = 9. Step 2: multiply, 2 × (-4) = -8. Step 3: add, 9 + (-8) = 1.'
      ],
      terms: [
        ['integer', 'A whole number, positive, negative or zero, such as -7, 0 or 12.'],
        ['negative number', 'A number less than zero, written with a minus sign.'],
        ['order of operations', 'The agreed order for calculations: brackets, indices, division/multiplication, addition/subtraction.'],
        ['BIDMAS', 'A memory aid for the order of operations: Brackets, Indices, Division, Multiplication, Addition, Subtraction.']
      ],
      facts: [
        ['Work out -6 + 11.', '5', '-6 + 11 = 5: start at -6 and move 11 places right.', 'Adding a positive moves right on a number line.'],
        ['Work out (-3) × (-8).', '24', 'A negative multiplied by a negative gives a positive: 3 × 8 = 24.', 'Check the two signs before multiplying.'],
        ['Work out 2 + 3 × 4^2.', '50', 'Indices first: 4^2 = 16; then multiply: 3 × 16 = 48; then add: 2 + 48 = 50.', 'Do the power before the multiplication.'],
        ['Work out 20 - 4(3 - 8).', '40', 'Brackets: 3 - 8 = -5; multiply: 4 × (-5) = -20; subtract: 20 - (-20) = 40.', 'Subtracting a negative adds.']
      ],
      calcs: [
        ['Work out (-5)^2 - 2 × (-3)^3.', 79, '(-5)^2 = 25 and (-3)^3 = -27, so 25 - 2 × (-27) = 25 + 54 = 79.', 0.001, '79', 'Evaluate each power before multiplying.'],
        ['Work out (18 - 5 × 3)^2 + 4 × (-2).', 1, '5 × 3 = 15, 18 - 15 = 3, 3^2 = 9, and 4 × (-2) = -8; 9 + (-8) = 1.', 0.001, '1', 'Work inside the bracket first, then square.']
      ],
      choice: ['Work out 6 - 2(4 - 7)^2.', ['24', '-12', '30', '-6'], 1, 'Brackets: 4 - 7 = -3. Square: (-3)^2 = 9. Multiply: 2 × 9 = 18. Subtract: 6 - 18 = -12.', 'Square the bracket before multiplying by 2.'],
      written: {
        p: 'Explain the order of operations and use it to show that -2^2 + (-3)^2 = 5.',
        kp: [
          ['indices are done before addition', ['indices first', 'index first', 'powers first', 'bidmas', 'brackets indices']],
          ['-2^2 equals -4, not 4', ['-2^2 = -4', '-4', 'only the 2 is squared', 'minus 4']],
          ['(-3)^2 equals 9', ['(-3)^2 = 9', '9', 'negative squared']],
          ['final total is 5', ['-4 + 9 = 5', 'equals 5', '= 5', 'total is 5']]
        ],
        min: 3,
        model: 'Use BIDMAS: indices first. In -2^2 only the 2 is squared, so -2^2 = -4. The brackets make (-3)^2 = 9. Then -4 + 9 = 5.',
        w: 'The index applies only to the 2 unless brackets include the minus sign.',
        h: 'Say what the index applies to in each term, then add.'
      }
    },
    {
      id: 'hcf-lcm-prime-factors', sec: 'number', sp: '1.1', diff: 'foundation', higherOnly: false,
      title: 'Prime factors, HCF and LCM',
      summary: 'Write numbers as products of prime factors and use them to find the highest common factor and lowest common multiple.',
      teach: 'A prime number has exactly two factors, 1 and itself. Every integer greater than 1 can be written uniquely as a product of primes using a factor tree. To find the HCF of two numbers, multiply the primes that appear in both factorisations, using the lowest power of each. To find the LCM, multiply the highest power of every prime that appears in either factorisation. HCF × LCM = product of the two numbers for any pair of positive integers.',
      examples: [
        'Find the HCF and LCM of 24 and 36. 24 = 2^3 × 3 and 36 = 2^2 × 3^2. HCF uses the lowest powers: 2^2 × 3 = 12. LCM uses the highest powers: 2^3 × 3^2 = 72.',
        'Find the LCM of 8 and 15. 8 = 2^3 and 15 = 3 × 5. No primes are shared, so the LCM is 2^3 × 3 × 5 = 120.'
      ],
      terms: [
        ['prime number', 'A whole number greater than 1 with exactly two factors: 1 and itself.'],
        ['prime factorisation', 'A number written as a product of its prime factors, such as 24 = 2^3 × 3.'],
        ['highest common factor (HCF)', 'The largest integer that divides exactly into two or more given numbers.'],
        ['lowest common multiple (LCM)', 'The smallest positive integer that is a multiple of two or more given numbers.']
      ],
      facts: [
        ['What is the HCF of 18 and 24?', '6', '18 = 2 × 3^2 and 24 = 2^3 × 3, so the HCF is 2 × 3 = 6.', 'Use the lowest power of each shared prime.'],
        ['What is the LCM of 6 and 8?', '24', '6 = 2 × 3 and 8 = 2^3, so LCM = 2^3 × 3 = 24.', 'Use the highest power of every prime.'],
        ['Is 1 a prime number? Answer yes or no.', 'no', 'A prime has exactly two factors; 1 has only one factor, so it is not prime.', 'Check the definition of a prime number.'],
        ['Write 60 as a product of prime factors.', '2^2 x 3 x 5;2^2*3*5;2^2 × 3 × 5', '60 = 4 × 15 = 2^2 × 3 × 5.', 'Divide by primes until the answer is 1.']
      ],
      calcs: [
        ['Find the HCF of 84 and 120.', 12, '84 = 2^2 × 3 × 7 and 120 = 2^3 × 3 × 5, so HCF = 2^2 × 3 = 12.', 0.001, '12', 'Take the shared primes with their lowest powers.'],
        ['Find the LCM of 12 and 15.', 60, '12 = 2^2 × 3 and 15 = 3 × 5, so LCM = 2^2 × 3 × 5 = 60.', 0.001, '60', 'Use every prime once at its highest power.']
      ],
      choice: ['Two numbers have prime factorisations 2^3 × 5 and 2 × 5^2. What is their HCF?', ['10', '40', '200', '20'], 0, 'The shared primes are 2^1 and 5^1, so HCF = 2 × 5 = 10.', 'Take the lowest power of each shared prime.'],
      written: {
        p: 'Explain how to use prime factors to find the HCF and LCM of two numbers. Use 24 and 36 in your answer.',
        kp: [
          ['write both as prime factorisations', ['24 = 2^3 × 3', '36 = 2^2 × 3^2', 'prime factor']],
          ['HCF uses lowest shared powers', ['lowest power', 'shared prime', 'hcf = 12', '2^2 × 3 = 12']],
          ['LCM uses highest powers', ['highest power', 'lcm = 72', '2^3 × 3^2 = 72']]
        ],
        min: 2,
        model: 'Write both numbers as primes: 24 = 2^3 × 3 and 36 = 2^2 × 3^2. The HCF uses the lowest power of each shared prime: 2^2 × 3 = 12. The LCM uses the highest power of each prime: 2^3 × 3^2 = 72.',
        w: 'Shared primes with lower powers give the HCF; every prime at its highest power gives the LCM.',
        h: 'Show both factorisations first, then circle shared primes.'
      }
    },
    {
      id: 'fraction-operations', sec: 'number', sp: '1.2', diff: 'foundation', higherOnly: false,
      title: 'Fraction operations and mixed numbers',
      summary: 'Add, subtract, multiply and divide fractions and mixed numbers, giving answers in simplest form.',
      teach: 'To add or subtract fractions, first write them with a common denominator, then add or subtract only the numerators. To multiply fractions, multiply the numerators together and the denominators together, cancelling common factors first if possible. To divide by a fraction, multiply by its reciprocal: the second fraction is turned upside down. For mixed numbers, convert to improper fractions before multiplying or dividing; they can be added or subtracted as wholes and fractions separately.',
      examples: [
        'Work out 3/4 + 5/6. The lowest common denominator is 12: 3/4 = 9/12 and 5/6 = 10/12, so the sum is 19/12 = 1 7/12.',
        'Work out 2 1/3 ÷ 1 1/6. Convert: 7/3 ÷ 7/6. Multiply by the reciprocal: 7/3 × 6/7 = 42/21 = 2.'
      ],
      terms: [
        ['numerator', 'The top number of a fraction, showing how many parts are taken.'],
        ['denominator', 'The bottom number of a fraction, showing how many equal parts form the whole.'],
        ['reciprocal', 'The fraction turned upside down; the reciprocal of a/b is b/a.'],
        ['improper fraction', 'A fraction where the numerator is greater than or equal to the denominator, such as 7/3.']
      ],
      facts: [
        ['Work out 2/3 + 1/4.', '11/12', 'The common denominator is 12: 8/12 + 3/12 = 11/12.', 'Make the denominators the same before adding.'],
        ['Work out 3/5 × 10/9.', '2/3', 'Multiply and cancel: (3 × 10)/(5 × 9) = 30/45 = 2/3.', 'Cancel common factors before multiplying.'],
        ['Work out 4/5 ÷ 2/3.', '6/5', 'Multiply by the reciprocal: 4/5 × 3/2 = 12/10 = 6/5.', 'Flip the second fraction and multiply.'],
        ['Write 2 3/4 as an improper fraction.', '11/4', '2 × 4 + 3 = 11, so 2 3/4 = 11/4.', 'Multiply the whole number by the denominator and add the numerator.']
      ],
      calcs: [
        ['Work out 1 2/3 + 2 1/4. Give your answer as a decimal.', 3.9166666667, '1 2/3 = 20/12 and 2 1/4 = 27/12; total 47/12 ≈ 3.9167.', 0.01, '47/12 ≈ 3.92', 'Convert to improper fractions and use a common denominator of 12.'],
        ['Work out 2 1/2 × 1 3/5.', 4, '5/2 × 8/5 = 40/10 = 4.', 0.001, '4', 'Convert both mixed numbers to improper fractions first.']
      ],
      choice: ['Work out 5/6 - 1/3.', ['4/3', '1/2', '2/3', '1/6'], 1, '1/3 = 2/6, so 5/6 - 2/6 = 3/6 = 1/2.', 'Write both fractions with denominator 6.'],
      written: {
        p: 'Explain how to add fractions with different denominators. Use 1/4 + 2/3 as your example.',
        kp: [
          ['find a common denominator', ['common denominator', 'denominator 12', 'lowest common multiple']],
          ['convert both fractions correctly', ['3/12', '8/12', '1/4 = 3/12', '2/3 = 8/12']],
          ['add numerators only and simplify', ['11/12', 'add the numerators', 'keep the denominator']]
        ],
        min: 2,
        model: 'First find a common denominator. The LCM of 4 and 3 is 12, so 1/4 = 3/12 and 2/3 = 8/12. Add only the numerators and keep the denominator: 3/12 + 8/12 = 11/12.',
        w: 'A common denominator gives the fractions equal-sized parts; then only the numerators add.',
        h: 'Write each fraction as twelfths, then add the top numbers.'
      }
    },
    {
      id: 'fractions-of-amounts-word-problems', sec: 'number', sp: '1.2', diff: 'core', higherOnly: false,
      title: 'Fractions of amounts and multi-step fraction problems',
      summary: 'Find fractions of quantities, work backwards from a fraction to the whole, and solve multi-step fraction word problems.',
      teach: 'To find a fraction of an amount, divide by the denominator to find one part, then multiply by the numerator. To work backwards when you know a fraction of an amount, divide the given amount by the numerator to find one part, then multiply by the denominator to find the whole. In word problems, decide whether you need a fraction of a remainder or a fraction of the original amount, and keep track of what the whole represents at each step.',
      examples: [
        'Find 3/5 of 45 kg. Divide 45 by 5 to get 9 kg, then multiply by 3 to get 27 kg.',
        'After spending 2/7 of her money, Mia has £35 left. She spent 2/7, so £35 is 5/7 of her money. One seventh is £7, so her original amount was 7 × £7 = £49.'
      ],
      terms: [
        ['fraction of an amount', 'A quantity found by dividing by the denominator and multiplying by the numerator.'],
        ['remainder', 'What is left after part of an amount has been used or taken away.'],
        ['unit fraction', 'A fraction with numerator 1, such as 1/8.'],
        ['whole', 'The full amount that a fraction refers to; the denominator tells how many equal parts make the whole.']
      ],
      facts: [
        ['Find 2/7 of 63.', '18', '63 ÷ 7 = 9 and 9 × 2 = 18.', 'Divide by the denominator, then multiply by the numerator.'],
        ['Find 3/8 of 40 kg.', '15 kg;15', '40 ÷ 8 = 5 and 5 × 3 = 15 kg.', 'Find one eighth first.'],
        ['A jacket is reduced by 1/4. What fraction of the original price is left?', '3/4', 'The whole is 4/4; 4/4 - 1/4 = 3/4.', 'Subtract the fraction spent from 1.'],
        ['If 3/5 of a number is 24, what is the number?', '40', 'One fifth is 24 ÷ 3 = 8, so the whole is 5 × 8 = 40.', 'Divide by the numerator, then multiply by the denominator.']
      ],
      calcs: [
        ['A 2.4 litre bottle is 5/8 full. How many litres are in the bottle?', 1.5, '2.4 ÷ 8 = 0.3 litres per eighth; 0.3 × 5 = 1.5 litres.', 0.001, '1.5 litres', 'Find one eighth of 2.4 first.'],
        ['After walking 3/8 of a 24 km route, how many kilometres are left?', 15, '3/8 × 24 = 9 km walked, so 24 - 9 = 15 km remain.', 0.001, '15 km', 'Find the distance walked, then subtract from 24.']
      ],
      choice: ['A bag contains 36 sweets. 4/9 are red and 1/3 are green. How many are neither red nor green?', ['8', '16', '12', '20'], 0, '4/9 × 36 = 16 red and 1/3 × 36 = 12 green. 16 + 12 = 28, so 36 - 28 = 8 are neither.', 'Find each colour separately, then use the total.'],
      written: {
        p: 'A bus has 48 seats. 5/8 of the seats are taken. Explain how to work out the number of empty seats.',
        kp: [
          ['find the fraction of seats empty or taken', ['3/8', '5/8', '1 - 5/8 = 3/8']],
          ['calculate the number', ['48 ÷ 8 = 6', '6 × 3 = 18', '5/8 of 48 = 30', '48 - 30 = 18']],
          ['state the answer with units', ['18 empty seats', '18 seats', '18']]
        ],
        min: 2,
        model: 'The fraction of empty seats is 1 - 5/8 = 3/8. One eighth of 48 is 48 ÷ 8 = 6 seats, so 3/8 is 6 × 3 = 18 empty seats.',
        w: 'Find the fraction empty or find the number taken and subtract from 48.',
        h: 'Start with 1 - 5/8, then find that fraction of 48.'
      }
    },
    {
      id: 'decimals-rounding-estimation', sec: 'number', sp: '1.3', diff: 'foundation', higherOnly: false,
      title: 'Decimals, rounding, bounds and estimation',
      summary: 'Calculate with decimals, round to decimal places and significant figures, and estimate answers by rounding to 1 significant figure.',
      teach: 'When adding or subtracting decimals, line up the decimal points. When multiplying decimals, multiply the integers first and then place the decimal point using the total number of decimal places in the factors. Rounding to decimal places counts digits after the decimal point; rounding to significant figures counts from the first non-zero digit. For estimation, round each number to 1 significant figure, carry out the calculation, and check that the result is close to the exact answer.',
      examples: [
        'Work out 3.6 × 0.4. Multiply 36 × 4 = 144. There are two decimal places altogether, so the answer is 1.44.',
        'Round 0.04728 to 2 significant figures. The first significant figure is 4 (in the hundredths column); the next digit 7 rounds it up, giving 0.047 to 2 significant figures.'
      ],
      terms: [
        ['decimal place', 'A position after the decimal point, such as the second decimal place in 0.04728.'],
        ['significant figure', 'A digit counted from the first non-zero digit; used to round values to a stated precision.'],
        ['estimate', 'An approximate answer found by rounding numbers, usually to 1 significant figure.'],
        ['place value', 'The value of a digit according to its position in a number.']
      ],
      facts: [
        ['Round 7.468 to 2 decimal places.', '7.47', 'The third decimal digit is 8, so round the 6 up to 7: 7.47.', 'Look at the third decimal place.'],
        ['Round 0.00467 to 2 significant figures.', '0.0047', 'The first significant figure is 4; the next digit 6 rounds up to 7, giving 0.0047.', 'Start counting significant figures at the first non-zero digit.'],
        ['Work out 0.3 × 0.4.', '0.12', '3 × 4 = 12 and there are two decimal places in total, so 0.12.', 'Count the decimal places in both factors.'],
        ['Estimate 19.8 × 4.1 by rounding each number to 1 significant figure.', '80', '20 × 4 = 80.', 'Round 19.8 to 20 and 4.1 to 4.']
      ],
      calcs: [
        ['Work out 2.5 × 0.36.', 0.9, '25 × 36 = 900; three decimal places in total gives 0.900 = 0.9.', 0.0001, '0.9', 'Multiply as whole numbers, then place three decimal places.'],
        ['Work out 12.6 ÷ 0.3.', 42, '0.3 into 12.6 is the same as 126 ÷ 3 = 42.', 0.001, '42', 'Multiply both numbers by 10 to remove the decimal.']
      ],
      choice: ['Round 0.003649 to 3 significant figures.', ['0.003', '0.00364', '0.00365', '0.004'], 2, 'The first three significant figures are 3, 6 and 4; the next digit 9 rounds the 4 up to 5, giving 0.00365.', 'Count from the first non-zero digit, not from the decimal point.'],
      written: {
        p: 'Explain how to round 0.04685 to 2 significant figures and estimate 0.04685 × 39 by rounding each factor to 1 significant figure.',
        kp: [
          ['explain significant figures start at first non-zero digit', ['first non-zero', 'first significant', '4 and 6', '0.047']],
          ['round up because next digit is 8', ['round up', 'next digit 8', '0.047']],
          ['estimate rounds to 0.05 × 40', ['0.05', '40', '0.05 × 40']],
          ['estimate is 2', ['= 2', 'about 2', '2']]
        ],
        min: 2,
        model: 'For 2 significant figures, start at the first non-zero digit 4 and keep 4 and 6; the next digit 8 rounds 6 up to 7, giving 0.047. For the estimate, round to 1 significant figure: 0.04685 ≈ 0.05 and 39 ≈ 40, so 0.05 × 40 = 2.',
        w: 'Significant figures begin at the first non-zero digit; estimation uses one significant figure per number.',
        h: 'Write the rounded values for each number before multiplying.'
      }
    },
    {
      id: 'recurring-decimals-to-fractions', sec: 'number', sp: '1.3', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Recurring decimals as fractions',
      summary: 'Convert terminating and recurring decimals to fractions in simplest form using algebra.',
      teach: 'A terminating decimal such as 0.375 has a finite number of decimal places and can be written over a power of 10. A recurring decimal repeats for ever. Let x equal the recurring decimal, multiply by 10 or 100 so that the repeating block lines up, subtract the original equation to cancel the repeating part, solve for x, and simplify. For a decimal with a non-repeating part before the recurring digits, multiply first to move the non-repeating part to the left of the decimal point, then multiply again by a power of 10 to line up one repeating block.',
      examples: [
        'Convert 0.4 (4 recurring) to a fraction. Let x = 0.444…, so 10x = 4.444…. Subtract: 9x = 4, so x = 4/9.',
        'Convert 0.16 (6 recurring) to a fraction. Let x = 0.1666…; 10x = 1.666… and 100x = 16.666…. Subtract: 90x = 15, so x = 15/90 = 1/6.',
        'Convert 0.27 (27 recurring) to a fraction. Let x = 0.2727…, so 100x = 27.2727…. Subtract: 99x = 27, so x = 27/99 = 3/11.',
        'Check whether 0.375 terminates. It stops after three decimal places, so 0.375 = 375/1000 = 3/8. Recurring decimals never stop and need the subtraction method.'
      ],
      analogy: 'Think of subtracting equations as lining up two identical repeating trains. Shifting the decimal point moves the repeating carriages into line, so subtracting removes the never-ending tail completely.',
      formal: 'Step 1: let x equal the recurring decimal. Step 2: multiply by 10^n so one complete repeating block sits to the left of the decimal point, or multiply by 10^m and 10^(m+n) if there is a non-repeating prefix. Step 3: subtract the smaller equation from the larger to cancel the recurring tail. Step 4: solve for x and simplify the fraction.',
      faded: {
        prompt: 'Complete the last step: convert 0.3 (3 recurring) to a fraction.',
        steps: ['Let x = 0.333…', '10x = 3.333…', 'Subtract: 9x = 3'],
        answer: 'x = 1/3', accept: ['1/3', 'x = 1/3'],
        hint: 'Solve 9x = 3 and simplify.',
        why: 'Dividing both sides by 9 gives x = 3/9 = 1/3.'
      },
      misconception: 'maths-sign-error',
      reteach: 'Write x for the decimal, multiply by a power of 10 to align the repeating block, subtract to cancel the recurring tail, then solve and simplify.',
      teachBack: [
        'Let x equal the recurring decimal and multiply by a power of 10 to shift one repeat block.',
        'Subtract the original equation from the shifted equation so the recurring tail cancels.',
        'Solve for x and simplify the fraction; check by dividing numerator by denominator.'
      ],
      terms: [
        ['recurring decimal', 'A decimal that repeats the same digit or block of digits for ever, shown with a dot or bar.'],
        ['terminating decimal', 'A decimal that stops after a finite number of decimal places.'],
        ['repeating block', 'The digit or group of digits that repeats in a recurring decimal.'],
        ['simplest form', 'A fraction where the numerator and denominator have no common factor other than 1.']
      ],
      facts: [
        ['Write 0.5 (5 recurring) as a fraction in simplest form.', '5/9', 'Let x = 0.555…; 10x = 5.555…; 9x = 5, so x = 5/9.', 'Multiply by 10 and subtract.'],
        ['Write 0.75 (75 recurring) as a fraction in simplest form.', '25/33', 'Let x = 0.7575…; 100x = 75.7575…; 99x = 75, so x = 75/99 = 25/33.', 'The repeating block has two digits, so multiply by 100.'],
        ['Write 0.8 as a fraction in simplest form.', '4/5', '0.8 = 8/10 = 4/5.', 'Write the decimal over 10 and simplify.'],
        ['Write 0.125 as a fraction in simplest form.', '1/8', '0.125 = 125/1000 = 1/8.', 'Use denominator 1000 and divide by 125.']
      ],
      calcs: [
        ['Evaluate the fraction equal to 0.1 (1 recurring) plus 0.2 (2 recurring), giving a decimal.', 0.3333333333, '0.1 recurring = 1/9 and 0.2 recurring = 2/9; sum = 3/9 = 1/3 = 0.333…', 0.001, '0.333...', 'Convert both to ninths first.'],
        ['What is the denominator of 0.36 (36 recurring) when written as a fraction in simplest form?', 11, '100x - x = 36, so x = 36/99 = 4/11; denominator is 11.', 0.001, '11', 'Subtract x from 100x and simplify.']
      ],
      choice: ['Which fraction is equal to 0.16 (6 recurring)?', ['4/25', '1/6', '16/99', '8/45'], 1, 'Let x = 0.1666…; 10x = 1.666… and 100x = 16.666…; 90x = 15, so x = 15/90 = 1/6.', 'There is one non-repeating digit then one repeating digit; multiply by 10 and 100.'],
      written: {
        p: 'Show how to convert 0.2 (2 recurring) to a fraction, explaining why the method works.',
        kp: [
          ['let x equal the decimal', ['let x =', 'x = 0.222', 'x equals']],
          ['multiply by 10 to line up repeats', ['10x = 2.222', 'multiply by 10', '10x']],
          ['subtract to cancel the recurring tail', ['9x = 2', 'subtract', 'cancel']],
          ['solve and state the fraction', ['x = 2/9', '2/9']]
        ],
        min: 3,
        model: 'Let x = 0.222…. Then 10x = 2.222…. Subtracting the first equation from the second gives 9x = 2 because the recurring tails cancel. Dividing by 9 gives x = 2/9.',
        w: 'Multiplying by 10 shifts the repeating tail, and subtraction removes the infinite part.',
        h: 'Write x and 10x one above the other before subtracting.'
      }
    },
    {
      id: 'index-laws-higher', sec: 'number', sp: '1.4', diff: 'core', higherOnly: false,
      title: 'Index laws with algebra and numbers',
      summary: 'Apply the laws of indices to simplify expressions and evaluate numerical powers, including zero, negative and fractional indices.',
      teach: 'For powers of the same base: a^m × a^n = a^(m+n), a^m ÷ a^n = a^(m-n), and (a^m)^n = a^(mn). A power of a product applies to every factor: (ab)^n = a^n b^n. Any non-zero number raised to 0 equals 1. A negative index means a reciprocal: a^(-n) = 1/a^n. A fractional index means a root: a^(1/2) = √a and a^(1/3) = ∛a, with a^(m/n) = (nth root of a)^m.',
      examples: [
        'Simplify (3x^2)^3. Raise each factor to power 3: 3^3 = 27 and (x^2)^3 = x^6, giving 27x^6.',
        'Simplify (2a^3 b)^2 × 3a^4 b^5. First square: 4a^6 b^2. Multiply by 3a^4 b^5: 12a^10 b^7.'
      ],
      terms: [
        ['index law', 'A rule for combining powers with the same base, such as adding indices when multiplying.'],
        ['base', 'The number or letter being raised to a power, such as x in x^5.'],
        ['reciprocal', 'The multiplicative inverse of a value; a^(-n) = 1/a^n.'],
        ['root', 'A value that gives the original number when raised to a power, such as a square root.']
      ],
      facts: [
        ['Simplify x^4 × x^5.', 'x^9', 'Add the indices: 4 + 5 = 9, giving x^9.', 'Multiplying powers of the same base adds indices.'],
        ['Simplify (2x^3)^4.', '16x^12', '2^4 = 16 and (x^3)^4 = x^12, so 16x^12.', 'Raise both the number and the letter to power 4.'],
        ['What is 5^0?', '1', 'Any non-zero number to the power 0 equals 1.', 'Use the zero-index rule.'],
        ['Write 3^(-2) as a fraction.', '1/9', '3^(-2) = 1/3^2 = 1/9.', 'A negative index gives a reciprocal.']
      ],
      calcs: [
        ['Evaluate 2^(-3) × 2^5.', 4, '2^(-3) × 2^5 = 2^(2) = 4.', 0.001, '4', 'Add the indices first.'],
        ['Evaluate 81^(3/4).', 27, 'The fourth root of 81 is 3, and 3^3 = 27.', 0.001, '27', 'Take the root first, then raise to the power 3.']
      ],
      choice: ['Simplify (4x^5 y^2)/(2x^2 y^7).', ['2x^3/y^5', '2x^3 y^5', '2x^7/y^5', '2x^3/y^9'], 0, 'Divide numbers: 4/2 = 2. Subtract indices: x^(5-2)=x^3 and y^(2-7)=y^(-5)=1/y^5, giving 2x^3/y^5.', 'Subtract indices for division; a negative index moves to the denominator.'],
      written: {
        p: 'Explain the product, quotient and power laws for indices, and use them to simplify (2x^2)^3 ÷ x^4.',
        kp: [
          ['product law adds indices', ['add the indices', 'multiply powers', 'a^m × a^n']],
          ['quotient law subtracts indices', ['subtract the indices', 'divide powers', 'a^m ÷ a^n']],
          ['power law multiplies indices', ['multiply the indices', 'power of a power', '(a^m)^n']],
          ['simplified answer 8x^2', ['8x^2', '8 x^2', '8x²']]
        ],
        min: 3,
        model: 'The product law adds indices when multiplying powers of the same base. The quotient law subtracts indices when dividing. The power law multiplies indices for a power of a power. For (2x^2)^3 ÷ x^4: (2x^2)^3 = 8x^6, then 8x^6 ÷ x^4 = 8x^(6-4) = 8x^2.',
        w: 'Apply the power law to the bracket, then subtract the index of x.',
        h: 'Deal with the number and the power of x separately.'
      }
    },
    {
      id: 'negative-and-fractional-indices', sec: 'number', sp: '1.4', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Negative and fractional indices',
      summary: 'Evaluate and simplify numbers and expressions with negative, zero and fractional indices, including roots and reciprocals.',
      teach: 'A negative index tells you to take a reciprocal: a^(-n) = 1/a^n, and (p/q)^(-n) = (q/p)^n. A fractional index tells you to take a root: a^(1/n) is the nth root of a, and a^(m/n) is the nth root of a raised to the power m. Take the root first to keep numbers small. When an expression has a coefficient and a letter, apply the index to both factors, for example (8x^6)^(1/3) = 2x^2 and 4x^(-1/2) = 4/√x. Check each answer by substituting a simple value or by reversing the operation.',
      examples: [
        'Evaluate 16^(-3/4). The fourth root of 16 is 2; 2^3 = 8; the negative sign gives the reciprocal 1/8.',
        'Evaluate (27/64)^(2/3). Take the cube root of top and bottom: 3/4. Square: 9/16.',
        'Simplify (9x^4)^(1/2). The square root of 9 is 3 and the square root of x^4 is x^2, giving 3x^2 (for x ≥ 0).',
        'Write 2x^(-3) with a positive index: 2/x^3. Only the x is raised to -3; the 2 stays in the numerator.'
      ],
      analogy: 'A negative index is like flipping a fraction over before you apply the power, and a fractional index is like asking for the root first. Take the root to make the number smaller, then apply the power.',
      formal: 'Step 1: rewrite any negative index as a reciprocal and change the sign of the index. Step 2: for a fractional index m/n, take the nth root of the base first. Step 3: raise that result to the power m. Step 4: apply the index to every factor inside brackets, and keep coefficients separate from the letter.',
      faded: {
        prompt: 'Complete the last step: evaluate 8^(2/3).',
        steps: ['The fractional index 2/3 means take the cube root, then square.', 'The cube root of 8 is 2.', 'Now square the result: 2^2 = ?'],
        answer: '4', accept: ['4'],
        hint: 'Square the cube root 2.',
        why: '8^(2/3) = (∛8)^2 = 2^2 = 4.'
      },
      misconception: 'maths-sign-error',
      reteach: 'Rewrite a negative index as a reciprocal first, and for a fractional index take the root before raising to the power. Apply the index to numbers and letters separately.',
      teachBack: [
        'A negative index means a reciprocal: a^(-n) = 1/a^n.',
        'A fractional index m/n means the nth root raised to the power m.',
        'Take the root first, then the power, and keep coefficients separate from letters.'
      ],
      terms: [
        ['negative index', 'An index below zero; a^(-n) = 1/a^n, a reciprocal.'],
        ['fractional index', 'An index written as a fraction; a^(m/n) is the nth root of a raised to m.'],
        ['cube root', 'The value whose cube is the original number; the cube root of 27 is 3.'],
        ['reciprocal', 'The value 1 divided by a number; the reciprocal of 3/4 is 4/3.']
      ],
      facts: [
        ['Evaluate 9^(-1/2).', '1/3', '9^(1/2) = 3, so 9^(-1/2) = 1/3.', 'Take the square root, then the reciprocal.'],
        ['Evaluate 8^(2/3).', '4', 'The cube root of 8 is 2, and 2^2 = 4.', 'Take the cube root first.'],
        ['Evaluate (4/9)^(1/2).', '2/3', 'The square root of 4 is 2 and of 9 is 3, so 2/3.', 'Take the square root of top and bottom.'],
        ['Write x^(-2) as a fraction.', '1/x^2', 'A negative index gives the reciprocal: x^(-2) = 1/x^2.', 'Move the letter to the denominator.']
      ],
      calcs: [
        ['Evaluate 32^(2/5).', 4, 'The fifth root of 32 is 2, and 2^2 = 4.', 0.001, '4', 'Take the fifth root first.'],
        ['Evaluate (8/27)^(-2/3).', 2.25, 'First (8/27)^(2/3) = (2/3)^2 = 4/9; the negative gives 9/4 = 2.25.', 0.001, '9/4 = 2.25', 'Deal with the fractional index, then flip the fraction.']
      ],
      choice: ['Which expression is equal to 4x^(-1/2)?', ['4/√x', '2/√x', '4√x', '1/(4√x)'], 0, 'x^(-1/2) = 1/x^(1/2) = 1/√x, and the coefficient 4 stays on top, giving 4/√x.', 'Only the x has the negative fractional index.'],
      written: {
        p: 'Explain what a negative index and a fractional index mean. Evaluate 27^(-2/3) and show each step.',
        kp: [
          ['negative index means reciprocal', ['reciprocal', '1/a^n', 'flip', 'one over']],
          ['fractional index means root', ['root', 'cube root', 'nth root', '1/n']],
          ['take cube root of 27 first', ['cube root of 27 = 3', '∛27 = 3', 'root of 27 is 3']],
          ['final answer 1/9', ['1/9', '1 / 9']]
        ],
        min: 3,
        model: 'A negative index means a reciprocal, and a fractional index means a root. Take the cube root of 27 first, which is 3. Square it to get 3^2 = 9. The negative sign makes the reciprocal, so 27^(-2/3) = 1/9.',
        w: 'Take the root first, apply the power, then take the reciprocal because of the negative index.',
        h: 'Cube root of 27, then square, then flip.'
      }
    },
    {
      id: 'surds-and-rationalising', sec: 'number', sp: '1.4', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Surds and rationalising denominators',
      summary: 'Simplify surd expressions, expand brackets involving surds and rationalise denominators using conjugates.',
      teach: 'A surd is an irrational root that cannot be simplified to a rational number, such as √2 or √5. Simplify surds by finding the largest square factor: √72 = √(36 × 2) = 6√2. Multiply surds inside the root: √a × √b = √(ab). To rationalise a denominator, multiply top and bottom by the surd itself when the denominator is a single term, or by the conjugate when the denominator is a + √b: multiply by (a - √b)/(a - √b) to create a difference of two squares.',
      examples: [
        'Simplify √50 + √18. √50 = 5√2 (since 50 = 25 × 2) and √18 = 3√2 (since 18 = 9 × 2). Their sum is 8√2.',
        'Rationalise 6/√3. Multiply top and bottom by √3: 6√3/(√3 × √3) = 6√3/3 = 2√3.',
        'Rationalise 4/(3 - √5). Multiply by (3 + √5)/(3 + √5): numerator 4(3 + √5) = 12 + 4√5, denominator 9 - 5 = 4, giving 3 + √5.',
        'Expand (2 + √3)(2 - √3) using difference of squares: 2^2 - (√3)^2 = 4 - 3 = 1.'
      ],
      analogy: 'A surd denominator is like an unfinished fraction. Multiplying by the conjugate is the same as difference of two squares: the cross terms cancel and the root disappears.',
      formal: 'Step 1: simplify each surd by taking out the largest square factor. Step 2: collect like surds as you would like terms. Step 3: to rationalise a single-term denominator, multiply numerator and denominator by the surd. Step 4: for a two-term denominator a ± √b, multiply by its conjugate a ∓ √b; the denominator becomes a^2 - b.',
      faded: {
        prompt: 'Complete the last step: rationalise 10/√5.',
        steps: ['Multiply numerator and denominator by √5.', '(10√5)/(√5 × √5)', '(10√5)/5 = ?'],
        answer: '2√5', accept: ['2√5', '2 sqrt(5)', '2root5'],
        hint: 'Divide 10√5 by 5.',
        why: '10√5 ÷ 5 = 2√5.'
      },
      misconception: 'maths-sign-error',
      reteach: 'Simplify surds by taking out square factors first. To rationalise a two-term denominator, multiply top and bottom by the conjugate so the middle terms cancel.',
      teachBack: [
        'Simplify a surd by taking out the largest square factor.',
        'To rationalise a single surd denominator, multiply top and bottom by that surd.',
        'To rationalise a ± √b, multiply top and bottom by the conjugate a ∓ √b to use difference of squares.'
      ],
      terms: [
        ['surd', 'An irrational square root left in exact form, such as √2 or 3√5.'],
        ['rationalising the denominator', 'Rewriting a fraction so its denominator contains no surd.'],
        ['conjugate', 'The paired expression with the opposite sign between terms, such as a - √b paired with a + √b.'],
        ['difference of two squares', 'The identity (a + b)(a - b) = a^2 - b^2.']
      ],
      facts: [
        ['Simplify √48.', '4√3', '48 = 16 × 3, so √48 = √16 × √3 = 4√3.', 'Look for the largest square factor of 48.'],
        ['Simplify √3 × √12.', '6', '√3 × √12 = √36 = 6.', 'Multiply inside one square root.'],
        ['Rationalise 2/√2.', '√2', 'Multiply top and bottom by √2: 2√2/2 = √2.', 'Multiply by √2/√2.'],
        ['Expand (√5 + 1)(√5 - 1).', '4', 'Difference of squares: 5 - 1 = 4.', 'Use (a + b)(a - b) = a^2 - b^2.']
      ],
      calcs: [
        ['Work out (√7)^2 + √9.', 10, '(√7)^2 = 7 and √9 = 3, giving 10.', 0.001, '10', 'Square the surd first.'],
        ['Rationalise 8/(√5 + 1) and give its decimal value correct to 2 decimal places.', 2.47, 'Multiply by (√5 - 1): 8(√5 - 1)/(5 - 1) = 2(√5 - 1) ≈ 2(1.236) = 2.472.', 0.02, '2.47', 'Multiply top and bottom by (√5 - 1); denominator becomes 4.']
      ],
      choice: ['Which expression is equal to 1/(√3 - 1) after rationalising?', ['(√3 + 1)/2', '(√3 - 1)/2', '√3 + 1', '(√3 + 1)/4'], 0, 'Multiply top and bottom by (√3 + 1): denominator (√3)^2 - 1^2 = 3 - 1 = 2, numerator √3 + 1, giving (√3 + 1)/2.', 'Multiply by the conjugate (√3 + 1).'],
      written: {
        p: 'Rationalise 3/(2 + √3). Show all steps and give the final answer in the form a + b√3.',
        kp: [
          ['multiply by conjugate', ['2 - √3', 'multiply numerator and denominator', 'conjugate']],
          ['expand numerator', ['3(2 - √3)', '6 - 3√3']],
          ['denominator becomes 1', ['4 - 3', '2^2 - (√3)^2', '= 1']],
          ['final answer 6 - 3√3', ['6 - 3√3', '6-3√3']]
        ],
        min: 3,
        model: 'Multiply numerator and denominator by the conjugate 2 - √3: 3(2 - √3)/((2 + √3)(2 - √3)). The denominator is 2^2 - (√3)^2 = 4 - 3 = 1. The numerator is 6 - 3√3, so the answer is 6 - 3√3.',
        w: 'The conjugate makes the denominator a difference of two squares and removes the surd.',
        h: 'Multiply top and bottom by 2 - √3.'
      }
    },
    {
      id: 'set-language-venn-diagrams', sec: 'number', sp: '1.5', diff: 'core', higherOnly: false,
      title: 'Set language and Venn diagrams',
      summary: 'Use set notation, including subsets, union, intersection and complement, and interpret Venn diagrams.',
      teach: 'A set is a collection of objects or numbers. The universal set ξ contains every item under consideration, and ∅ is the empty set. A ⊆ B means every element of A is also in B; A ⊂ B means A is a proper subset. A ∪ B is the union (in A or B or both), A ∩ B is the intersection (in both), and A′ is the complement (not in A). In a Venn diagram, write the number of elements in each region, starting with the overlap, and remember that the total of all regions equals the number in the universal set.',
      examples: [
        'In a class of 30, 18 play football (F), 15 play tennis (T) and 7 play both. The overlap is 7; only F is 18 - 7 = 11; only T is 15 - 7 = 8. Neither is 30 - (11 + 7 + 8) = 4.',
        'If ξ = {1, 2, 3, 4, 5, 6}, A = {1, 2, 4} and B = {2, 4, 6}, then A ∪ B = {1, 2, 4, 6}, A ∩ B = {2, 4}, and A′ = {3, 5, 6}.'
      ],
      terms: [
        ['set', 'A collection of distinct objects or numbers, usually written inside curly brackets.'],
        ['universal set', 'The set of every element being considered, written ξ.'],
        ['intersection', 'The elements in both sets; written A ∩ B.'],
        ['complement', 'The elements not in a set; the complement of A is written A′.']
      ],
      facts: [
        ['What does A ∩ B mean?', 'intersection;both sets;in both A and B', 'A ∩ B is the intersection: elements that are in both A and B.', 'Think of the overlap in a Venn diagram.'],
        ['What does A′ mean?', 'complement;not in A;complement of A', 'A′ is the complement: elements in the universal set that are not in A.', 'It is everything outside the A circle.'],
        ['If A = {1, 2, 3} and B = {3, 4, 5}, what is A ∪ B?', '{1, 2, 3, 4, 5}', 'The union contains all elements in either set without repeats.', 'List every element that appears in at least one set.'],
        ['What is the name or symbol for the set with no elements?', 'empty set;∅;{}', 'The empty set is written ∅ and contains no elements.', 'It looks like a zero with a slash.']
      ],
      calcs: [
        ['In a Venn diagram, n(A ∩ B) = 6, n(A only) = 9 and n(B only) = 8. Find n(A ∪ B).', 23, 'Add all three regions: 9 + 6 + 8 = 23.', 0.001, '23', 'Union means everything inside either circle.'],
        ['In a survey of 40 people, 25 like tea, 20 like coffee and 11 like both. How many like neither?', 6, 'Like at least one = 25 + 20 - 11 = 34, so neither = 40 - 34 = 6.', 0.001, '6', 'Subtract the overlap from the sum before finding the outside region.']
      ],
      choice: ['For sets A and B, which region represents elements in A but not in B?', ['A ∩ B', 'A′ ∩ B', 'A ∩ B′', 'A ∪ B'], 2, 'A ∩ B′ is in A and not in B, the part of circle A outside circle B.', 'You want A and the complement of B.'],
      written: {
        p: 'In a group of 50 students, 32 study French (F), 24 study Spanish (S) and 12 study both. Draw on a Venn diagram idea and find how many study neither language.',
        kp: [
          ['identify overlap 12', ['12', 'both']],
          ['find French only and Spanish only', ['20', '12', '32 - 12 = 20', '24 - 12 = 12']],
          ['find union total', ['44', '20 + 12 + 12', '32 + 24 - 12']],
          ['subtract from 50 for neither', ['6', 'neither = 6', '50 - 44 = 6']]
        ],
        min: 2,
        model: 'Both is 12. French only = 32 - 12 = 20 and Spanish only = 24 - 12 = 12. At least one language = 20 + 12 + 12 = 44. Neither = 50 - 44 = 6 students.',
        w: 'Start with the overlap, then find each only region and subtract the union from the total.',
        h: 'Subtract 12 from each language total first.'
      }
    },
    {
      id: 'sets-subsets-counts-higher', sec: 'number', sp: '1.5', diff: 'stretch', higherOnly: true, rich: true,
      title: 'Sets, subsets and set algebra with counts',
      summary: 'Use set notation including subsets and n(A), solve Venn diagram problems with algebra, and reason about the number of subsets of a set.',
      teach: 'For any set A, n(A) is the number of elements in A. The union rule is n(A ∪ B) = n(A) + n(B) - n(A ∩ B), because the overlap is counted twice. In Venn diagram word problems, write an expression for each region in terms of x, the number in the overlap, then use the universal set total to form an equation. A set with k elements has 2^k subsets, including the empty set and the whole set itself; a proper subset leaves out at least the whole set. The notation A ⊆ B means every element of A is in B, while A ⊂ B means A is a proper subset of B.',
      examples: [
        'If n(A) = 17, n(B) = 12 and n(A ∪ B) = 23, then n(A ∩ B) = 17 + 12 - 23 = 6.',
        'In a group of 30, x students play both instruments, 2x play only guitar and 3x play only piano. Then x + 2x + 3x = 30, so 6x = 30 and x = 5. Thus 5 play both, 10 guitar only and 15 piano only.',
        'How many subsets does {a, b, c} have? 2^3 = 8 subsets, including ∅ and {a, b, c}. A set with 4 elements has 2^4 = 16 subsets.',
        'If n(A) = 12, n(B) = 15 and n(A ∪ B) = 21, find n(A ∩ B). Rearranging the union rule gives n(A ∩ B) = 12 + 15 - 21 = 6.'
      ],
      analogy: 'The union formula is like counting people in two clubs: add both membership lists, then subtract the people in both lists because you counted them twice.',
      formal: 'Step 1: define x as the number in the intersection region. Step 2: write each remaining region in terms of x using the set totals. Step 3: add every region and the outside region to equal the universal set total. Step 4: solve for x, then answer the exact region asked for. Use n(A ∪ B) = n(A) + n(B) - n(A ∩ B) to check.',
      faded: {
        prompt: 'Complete the last step: in a class of 28, 16 study history, 14 study geography and 5 study both. Find how many study neither.',
        steps: ['History only = 16 - 5 = 11.', 'Geography only = 14 - 5 = 9.', 'At least one = 11 + 5 + 9 = 25.'],
        answer: '3', accept: ['3'],
        hint: 'Subtract 25 from 28.',
        why: '28 - 25 = 3 students study neither subject.'
      },
      misconception: 'maths-mixed-problem',
      reteach: 'Write x for the overlap, put every set total in terms of x, and form an equation from the universal set total. Check with n(A ∪ B) = n(A) + n(B) - n(A ∩ B).',
      teachBack: [
        'n(A ∪ B) = n(A) + n(B) - n(A ∩ B) because the intersection is counted twice.',
        'Use x for the overlap and add all regions to equal the universal set total.',
        'A set with k elements has 2^k subsets, including the empty set and the set itself.'
      ],
      terms: [
        ['n(A)', 'The number of elements in set A, called the cardinality or size of A.'],
        ['subset', 'A set whose elements all belong to another set; A ⊆ B means A is contained in B.'],
        ['proper subset', 'A subset that is not equal to the whole set; written A ⊂ B.'],
        ['union rule', 'n(A ∪ B) = n(A) + n(B) - n(A ∩ B).']
      ],
      facts: [
        ['If n(A) = 10, n(B) = 8 and n(A ∩ B) = 3, what is n(A ∪ B)?', '15', '10 + 8 - 3 = 15.', 'Add the sizes and subtract the overlap.'],
        ['How many subsets does a set with 4 elements have?', '16', '2^4 = 16 subsets, including the empty set and the whole set.', 'Use 2^k for k elements.'],
        ['What does A ⊆ B mean?', 'A is a subset of B;subset;every element of A is in B', 'A ⊆ B means every element of A is also an element of B.', 'All of A sits inside B.'],
        ['If A = {1, 2} and B = {1, 2, 3}, is A a proper subset of B? Answer yes or no.', 'yes', 'Every element of A is in B and A is not equal to B, so A is a proper subset.', 'Check that A is contained in B but not equal to B.']
      ],
      calcs: [
        ['A set has 6 elements. How many proper subsets does it have?', 63, 'There are 2^6 = 64 subsets in total; exclude the whole set to get 63 proper subsets.', 0.001, '63', 'Subtract 1 from 2^6.'],
        ['In a group of 42, n(A) = 25, n(B) = 19 and n(A ∩ B) = 8. How many are in neither A nor B?', 6, 'n(A ∪ B) = 25 + 19 - 8 = 36, so neither = 42 - 36 = 6.', 0.001, '6', 'Find the union first, then subtract from 42.']
      ],
      choice: ['In a class of 32, every student studies maths or physics. 21 study maths, 18 study physics, and x study both. Which equation finds x?', ['21 + 18 + x = 32', '21 + 18 - x = 32', '21 + 18 = 32 + x', 'x + 21 - 18 = 32'], 1, 'By the union rule n(M ∪ P) = n(M) + n(P) - n(M ∩ P). Since everyone studies at least one, 21 + 18 - x = 32, giving x = 7.', 'Subtract the overlap when adding the two subject totals.'],
      written: {
        p: 'In a survey of 45 people, 27 read newspapers, 22 read magazines and 9 read both. Find how many read neither, and explain the method.',
        kp: [
          ['find union of readers', ['27 + 22 - 9 = 40', '40 read at least one', '40']],
          ['subtract union from total', ['45 - 40 = 5', 'neither = 5', '5 read neither']],
          ['explain subtracting overlap', ['subtract', 'counted twice', 'overlap', 'intersection']]
        ],
        min: 2,
        model: 'Use n(A ∪ B) = n(A) + n(B) - n(A ∩ B). So readers of at least one = 27 + 22 - 9 = 40. Subtracting from the total: 45 - 40 = 5 read neither. The 9 people in the intersection were counted twice in 27 + 22, so they are subtracted once.',
        w: 'Subtract the overlap from the sum of the two sets to find the union, then subtract from 45.',
        h: 'Write n(A ∪ B) = 27 + 22 - 9 first.'
      }
    },
    {
      id: 'number-problem-solving-calculators', sec: 'number', sp: '1.10', diff: 'core', higherOnly: false,
      title: 'Applied number problems and calculator checking',
      summary: 'Solve multi-step applied number problems, choose efficient calculator methods and check answers for reasonableness.',
      teach: 'Applied number problems often mix fractions, percentages, ratio and rounding. Read the question twice, write down what each number means with its units, decide on a plan, carry out one step at a time, and give the final answer with the required units and rounding. A scientific calculator should be used efficiently: use brackets for numerators and denominators, use the fraction button where it helps, store intermediate answers or write them down, and always check that the display is reasonable by estimating first.',
      examples: [
        'A recipe for 4 people needs 300 g of flour. For 10 people, flour = 300 × 10/4 = 750 g. Estimate: 10 people is 2.5 times 4 people, so 2.5 × 300 = 750 g is reasonable.',
        'A car travels 150 km in 2 hours 30 minutes. Time in hours is 2.5, so average speed = 150 ÷ 2.5 = 60 km/h. Check: 60 × 2.5 = 150.'
      ],
      terms: [
        ['estimate', 'A rough answer found by rounding, used to check a calculator answer.'],
        ['units', 'The measurement label attached to a number, such as km/h, £ or cm².'],
        ['efficient calculator use', 'Entering calculations with brackets and sensible operations so the display is accurate and easy to check.'],
        ['reasonableness', 'Whether an answer is sensible in the context of the question.']
      ],
      facts: [
        ['A recipe for 4 uses 300 g of flour. How much is needed for 10 people?', '750 g;750g;750', '300 × 10/4 = 750 g.', 'Scale by the number of people.'],
        ['A car travels 150 km in 2.5 hours. What is its average speed?', '60 km/h;60', 'Speed = distance ÷ time = 150 ÷ 2.5 = 60 km/h.', 'Divide distance by time in hours.'],
        ['What should you enter on a calculator to work out (18 + 6) ÷ (4 × 3)?', '(18+6)/(4*3);(18+6)÷(4×3);(18+6)/(4×3)', 'Use brackets around the numerator and denominator so the calculator divides 24 by 12.', 'Bracket each part before dividing.'],
        ['Estimate 0.48 × 51 to check a calculator answer.', '25;about 25', '0.48 ≈ 0.5 and 51 ≈ 50, so the estimate is 25.', 'Round each factor to an easy number.']
      ],
      calcs: [
        ['A 3.5 kg bag of rice is shared equally between 7 people. How many grams does each person get?', 500, '3.5 kg = 3500 g; 3500 ÷ 7 = 500 g.', 0.001, '500 g', 'Convert kilograms to grams first.'],
        ['A coat costs £84. It is reduced by 15%. What is the sale price in pounds?', 71.4, '15% of 84 = 12.60, so sale price = 84 - 12.60 = £71.40.', 0.01, '£71.40', 'Find the reduction, then subtract from 84.']
      ],
      choice: ['A calculator shows 24 for 18 × 16 ÷ 12. Which estimate shows the answer is reasonable?', ['20 × 15 ÷ 10 = 30', '20 × 20 ÷ 15 ≈ 27', '10 × 10 ÷ 10 = 10', '20 × 10 ÷ 20 = 10'], 1, '18 × 16 ÷ 12 ≈ 20 × 20 ÷ 15 ≈ 27, which is close to 24, so the calculator answer is reasonable.', 'Round each number to 1 significant figure and compare.'],
      written: {
        p: 'Explain how you would use a calculator efficiently and check that the answer to 3.6 × (8.4 + 1.6) ÷ 0.5 is reasonable.',
        kp: [
          ['use brackets around sum', ['brackets', '(8.4 + 1.6)', 'add first']],
          ['calculate value 72', ['3.6 × 10 = 36', '36 ÷ 0.5 = 72', '72']],
          ['check by estimation', ['estimate', '4 × 10 ÷ 0.5 = 80', 'about 80', 'close to']]
        ],
        min: 2,
        model: 'Enter 3.6 × (8.4 + 1.6) ÷ 0.5 so the calculator adds 8.4 + 1.6 = 10 first, then 3.6 × 10 = 36, then 36 ÷ 0.5 = 72. An estimate is 4 × 10 ÷ 0.5 = 80, and 72 is close to 80, so the answer is reasonable.',
        w: 'Brackets ensure the addition happens first; estimation checks the order of magnitude.',
        h: 'Add the bracket first, then multiply and divide; round to easy numbers to check.'
      }
    },
    {
      id: 'calculator-methods-checking', sec: 'number', sp: '1.11', diff: 'foundation', higherOnly: false,
      title: 'Calculator methods, fractions and sensible checking',
      summary: 'Use a scientific calculator efficiently for powers, roots, fractions and standard form, and check every display for reasonableness.',
      teach: 'A scientific calculator is allowed on both 4MA1 Higher papers, so accurate calculator use earns marks. Use the fraction button or brackets for fractions, the power button for indices, the root buttons for square and cube roots, and the standard form button (often ×10^x or EXP) for very large or small numbers. Write down intermediate values so your working can still be followed. Before accepting the display, estimate the answer by rounding each number to 1 significant figure, and check that the units, sign and size of the answer make sense in the question.',
      examples: [
        'Use a calculator to work out (2/3) + (3/5). Enter 2 ÷ 3 + 3 ÷ 5 = 0.7333... or use the fraction key to get 19/15 = 1 4/15. Check: 2/3 is about 0.67 and 3/5 is 0.6, so an answer near 1.27 is reasonable.',
        'Use a calculator to evaluate 3.6 × 10^5 + 2.4 × 10^4. Enter 360000 + 24000 = 384000 = 3.84 × 10^5. Estimate (4 × 10^5) + (2 × 10^4) ≈ 4.2 × 10^5, so 3.84 × 10^5 is the right size.',
        'A calculator shows 1.414213562 for √2. Round to 3 decimal places: 1.414. Check: 1.41^2 = 1.9881 and 1.42^2 = 2.0164, so √2 must lie between them.'
      ],
      terms: [
        ['fraction key', 'A calculator button that enters a fraction as a numerator over a denominator and can give exact fraction answers.'],
        ['standard form button', 'The EXP or ×10^x key used to enter powers of ten without counting zeros.'],
        ['significant figures', 'Rounding a number to a given number of significant digits, used to report and check calculator answers.'],
        ['reasonableness', 'Checking that a calculator display is plausible by estimating and by considering the context and units.']
      ],
      facts: [
        ['What is 2/3 + 3/5 as a fraction in lowest terms?', '19/15', '2/3 = 10/15 and 3/5 = 9/15, so the sum is 19/15.', 'Use a common denominator of 15.'],
        ['What is 4.2 × 10^3 written as an ordinary number?', '4200', '4.2 × 10^3 = 4.2 × 1000 = 4200.', 'Move the decimal point three places right.'],
        ['What is √81 + 3^4?', '90', '√81 = 9 and 3^4 = 81, so the total is 90.', 'Work out each part before adding.'],
        ['A calculator shows 7.499999 for 15 ÷ 2. Is the exact answer 7.5?', 'yes;7.5', '15 ÷ 2 = 7.5 exactly; the display is rounded by the calculator.', 'Check with an exact multiplication: 7.5 × 2 = 15.']
      ],
      calcs: [
        ['Use a calculator to work out (4.8 × 10^4) ÷ (1.6 × 10^2).', 300, '48000 ÷ 160 = 300 or (4.8 ÷ 1.6) × 10^2 = 3 × 100 = 300.', 0.001, '300', 'Divide the decimal parts and subtract the powers of ten.'],
        ['Work out 18 ÷ 0.25 + 7 and give the answer.', 79, '18 ÷ 0.25 = 72 and 72 + 7 = 79.', 0.001, '79', 'Divide by 0.25 first; use brackets if needed.']
      ],
      choice: ['Which calculator entry correctly works out (8 + 3) ÷ (2 × 5)?', ['No brackets: 8 + 3 ÷ 2 × 5', 'Brackets around both groups: (8 + 3) ÷ (2 × 5)', 'Brackets only on 2 × 5: 8 + 3 ÷ (2 × 5)', 'Divide first then add: 8 ÷ 2 × 5 + 3'], 1, 'Brackets must group the numerator (8 + 3) and the denominator (2 × 5), so the entry is (8 + 3) ÷ (2 × 5) = 1.1.', 'The whole numerator and whole denominator each need brackets.'],
      written: {
        p: 'Explain how to use a calculator to work out 5.4 × 10^6 ÷ 3 × 10^2 and how to check the answer is reasonable. Give the final answer in standard form.',
        kp: [
          ['use brackets or divide coefficients and indices separately', ['brackets', '(3 × 10^2)', 'divide 5.4 by 3', '5.4 ÷ 3', 'subtract the indices', '10^(6-2)', '10^4']],
          ['gives 1.8 × 10^4 or 18000', ['1.8 × 10^4', '1.8 x 10^4', '1.8 × 10⁴', '18000']],
          ['checks by estimation or reasonableness', ['estimate', '6 × 10^6 ÷ 3 × 10^2', '2 × 10^4', 'about 20000', 'close to', 'reasonable', 'reverse check']]
        ],
        min: 2,
        model: 'Enter (5.4 × 10^6) ÷ (3 × 10^2) with brackets, or divide the coefficients 5.4 ÷ 3 = 1.8 and subtract the indices 10^(6 - 2) = 10^4, giving 1.8 × 10^4 = 18000. Check by estimating: 6 × 10^6 ÷ 3 × 10^2 = 2 × 10^4 = 20000, and 18000 is close to 20000, so the answer is reasonable.',
        w: 'Brackets ensure the divisor is the whole 3 × 10^2; estimation confirms the power of ten.',
        h: 'Divide the number parts and subtract the indices, then estimate with easy numbers.'
      }
    }
  ];
});
