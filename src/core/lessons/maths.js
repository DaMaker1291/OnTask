/* OnTask built-in lesson bank: maths. Add lessons here or create them in Teacher view. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory();
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'maths-fractions-ks3', title: 'Fractions: add, subtract and simplify', subject: 'Mathematics', category: 'maths', level: 'KS3',
      topicKey: 'fractions', keywords: ['fractions', 'adding fractions', 'subtracting fractions', 'common denominator', 'simplify fractions', 'numerator', 'denominator'], estimatedMin: 10,
      summary: 'Add and subtract fractions, make equivalent fractions, and simplify answers.',
      steps: [
        {
          title: 'Same denominator first',
          teach: 'The denominator tells you the size of each part. The numerator counts how many parts you have. When two fractions have the same denominator, add or subtract only the numerators and keep the denominator the same.',
          example: '3/8 + 2/8 = (3 + 2)/8 = 5/8\n7/9 - 4/9 = (7 - 4)/9 = 3/9',
          question: {
            type: 'typed', prompt: 'Work out 3/7 + 2/7. Write your answer as a fraction.', accept: ['5/7'],
            why: 'The denominators match (7), so add the numerators: 3 + 2 = 5. The answer is 5/7.',
            reteach: 'Picture a pizza cut into 7 slices. You have 3 slices, then 2 more. That is 5 slices out of 7, so 5/7. You never add the denominators when the pieces are already the same size.',
            hint: 'Keep the 7 on the bottom and add the top numbers.'
          }
        },
        {
          title: 'Equivalent fractions',
          teach: 'To add fractions with different denominators, first make the denominators match. Multiply the numerator and denominator of a fraction by the same number. That does not change its value.',
          example: '1/3 + 1/4\n= 4/12 + 3/12\n= 7/12',
          question: {
            type: 'typed', prompt: 'Work out 1/2 + 1/5. Write your answer as a fraction in its simplest form.', accept: ['7/10'],
            why: 'Use 10 as the common denominator: 1/2 = 5/10 and 1/5 = 2/10. Then 5/10 + 2/10 = 7/10. It cannot be simplified.',
            reteach: 'List the multiples of each denominator: 2, 4, 6, 8, 10 and 5, 10. The first match is 10. Turn both fractions into tenths (5/10 and 2/10) and then add the top numbers.',
            hint: 'What is the smallest number both 2 and 5 divide into?'
          }
        },
        {
          title: 'Simplifying fractions',
          teach: 'A fraction is simplest when the numerator and denominator share no common factor other than 1. Divide both by their highest common factor (HCF).',
          example: '6/8: HCF of 6 and 8 is 2.\n6 ÷ 2 = 3, 8 ÷ 2 = 4, so 6/8 = 3/4',
          question: {
            type: 'typed', prompt: 'Simplify 9/12. Write your answer as a fraction.', accept: ['3/4'],
            why: 'The HCF of 9 and 12 is 3. Dividing top and bottom by 3 gives 3/4.',
            reteach: 'List the factors of 9 (1, 3, 9) and 12 (1, 2, 3, 4, 6, 12). The biggest factor in both lists is 3. Divide 9 and 12 each by 3.',
            hint: 'What is the biggest number that divides both 9 and 12?'
          }
        }
      ],
      recap: { points: ['Fractions must have the same denominator before you add or subtract.', 'Make equivalent fractions by multiplying top and bottom by the same number.', 'Simplify by dividing top and bottom by their highest common factor.'] },
      finalCheck: {
        type: 'typed', prompt: 'Final check: work out 2/3 + 1/6. Give your answer in its simplest form.', accept: ['5/6'],
        why: '2/3 = 4/6, and 4/6 + 1/6 = 5/6. 5 and 6 share no common factor, so it is already simplest.',
        reteach: 'The common denominator of 3 and 6 is 6. One third is 2/6, so two thirds is 4/6. Add the 1/6 to get 5/6.',
        hint: 'Turn 2/3 into sixths first.'
      }
    },
    {
      id: 'maths-fractions-gcse', title: 'Fractions: multiply, divide and mixed numbers', subject: 'Mathematics', category: 'maths', level: 'GCSE',
      topicKey: 'fractions', keywords: ['fractions', 'multiplying fractions', 'dividing fractions', 'mixed numbers', 'gcse fractions', 'reciprocal'], estimatedMin: 12,
      summary: 'Multiply and divide fractions, convert mixed numbers, and keep answers in simplest form.',
      steps: [
        {
          title: 'Multiplying fractions',
          teach: 'To multiply two fractions, multiply the numerators together and the denominators together. Cancel common factors before or after multiplying to keep numbers small.',
          example: '2/3 × 3/4\n= (2 × 3)/(3 × 4) = 6/12\n= 1/2',
          question: {
            type: 'typed', prompt: 'Work out 2/5 × 3/4. Give your answer in its simplest form.', accept: ['3/10'],
            why: 'Multiply across: (2 × 3)/(5 × 4) = 6/20. Divide top and bottom by 2 to get 3/10.',
            reteach: 'Multiply the top numbers: 2 × 3 = 6. Multiply the bottom numbers: 5 × 4 = 20. Now simplify 6/20 by dividing both by 2 to get 3/10.',
            hint: 'Multiply straight across, then simplify.'
          }
        },
        {
          title: 'Dividing fractions',
          teach: 'Dividing by a fraction is the same as multiplying by its reciprocal. Keep the first fraction, change ÷ to ×, and flip the second fraction.',
          example: '3/4 ÷ 2/5\n= 3/4 × 5/2\n= 15/8 = 1 7/8',
          question: {
            type: 'typed', prompt: 'Work out 3/5 ÷ 2/3. Write your answer as a fraction in its simplest form.', accept: ['9/10'],
            why: 'Flip the second fraction and multiply: 3/5 × 3/2 = 9/10. It is already simplest.',
            reteach: 'How many times does 2/3 fit into 3/5? Keep-change-flip: 3/5 stays, the ÷ becomes ×, and 2/3 becomes 3/2. Then multiply across: (3 × 3)/(5 × 2) = 9/10.',
            hint: 'Keep, change, flip. Then multiply.'
          }
        },
        {
          title: 'Mixed numbers',
          teach: 'A mixed number has a whole part and a fraction part. To calculate with one, first turn it into an improper fraction: multiply the whole number by the denominator and add the numerator.',
          example: '1 1/4 + 2 1/2\n= 5/4 + 5/2\n= 5/4 + 10/4\n= 15/4 = 3 3/4',
          question: {
            type: 'typed', prompt: 'Work out 1 1/4 + 2 1/2. Give your answer as a mixed number or an improper fraction.', accept: ['15/4', '3 3/4', '3¾'],
            why: '1 1/4 = 5/4 and 2 1/2 = 5/2 = 10/4. Then 5/4 + 10/4 = 15/4, which is 3 3/4.',
            reteach: 'Convert each mixed number first: 1 1/4 is 4/4 plus 1/4, so 5/4. 2 1/2 is 5/2. Make the denominators match (10/4) and add: 15/4, or 3 and 3/4.',
            hint: 'Turn both mixed numbers into improper fractions first.'
          }
        }
      ],
      recap: { points: ['Multiply fractions straight across.', 'Divide by keeping the first fraction, changing ÷ to ×, and flipping the second.', 'Convert mixed numbers to improper fractions before calculating.', 'Always give the answer in its simplest form.'] },
      finalCheck: {
        type: 'numeric', prompt: 'Final check: work out 2 1/3 ÷ 7/9. Give your answer as a whole number.', answer: 3, unit: '',
        why: '2 1/3 = 7/3. Then 7/3 ÷ 7/9 = 7/3 × 9/7 = 63/21 = 3.',
        reteach: 'Change 2 1/3 into an improper fraction: 3 × 2 + 1 = 7, so 7/3. Keep-change-flip: 7/3 × 9/7. The 7s cancel, leaving 9/3 = 3.',
        hint: '2 1/3 is 7/3. Flip 7/9 to 9/7.'
      }
    },
    {
      id: 'maths-linear-equations-gcse', title: 'Solving linear equations', subject: 'Mathematics', category: 'maths', level: 'GCSE',
      topicKey: 'linear equations', keywords: ['solving equations', 'linear equations', 'algebra', 'rearrange', 'unknowns both sides', 'brackets equations'], estimatedMin: 12,
      summary: 'Solve linear equations by keeping them balanced, expanding brackets and collecting like terms.',
      steps: [
        {
          title: 'Keep the equation balanced',
          teach: 'An equation is a balance. Whatever you do to one side, do to the other. Undo additions and subtractions first, then multiplications and divisions.',
          example: '3x + 4 = 19\n3x = 19 - 4 = 15\nx = 15 ÷ 3 = 5\nCheck: 3(5) + 4 = 19',
          question: {
            type: 'numeric', prompt: 'Solve 4x + 7 = 31. Give the value of x.', answer: 6,
            why: 'Subtract 7 from both sides: 4x = 24. Divide both sides by 4: x = 6. Check: 4 × 6 + 7 = 31.',
            reteach: 'The x term has had 7 added to it, so undo that first: 31 - 7 = 24. Now 4 lots of x make 24, so one x is 24 ÷ 4 = 6.',
            hint: 'Subtract 7 from both sides first.'
          }
        },
        {
          title: 'Unknowns on both sides',
          teach: 'When x appears on both sides, subtract the smaller x term from both sides so all the x terms are together. Then move the numbers.',
          example: '5x - 3 = 2x + 9\n3x - 3 = 9\n3x = 12\nx = 4',
          question: {
            type: 'numeric', prompt: 'Solve 7x - 2 = 3x + 14. Give the value of x.', answer: 4,
            why: 'Subtract 3x from both sides: 4x - 2 = 14. Add 2: 4x = 16. Divide by 4: x = 4. Check: 7(4) - 2 = 26 and 3(4) + 14 = 26.',
            reteach: 'Take 3x away from both sides so you have 4x - 2 = 14. Add 2 to both sides to get 4x = 16. Divide by 4 to get x = 4.',
            hint: 'Subtract 3x from both sides first.'
          }
        },
        {
          title: 'Equations with brackets',
          teach: 'Expand the bracket first by multiplying the number outside by each term inside. Then solve as usual.',
          example: '3(x + 2) = 21\n3x + 6 = 21\n3x = 15\nx = 5',
          question: {
            type: 'numeric', prompt: 'Solve 5(x - 2) = 20. Give the value of x.', answer: 6,
            why: 'Expand: 5x - 10 = 20. Add 10: 5x = 30. Divide by 5: x = 6.',
            reteach: 'The 5 multiplies both terms inside: 5 × x = 5x and 5 × -2 = -10. So 5x - 10 = 20. Add 10, then divide by 5.',
            hint: 'Expand the bracket to get 5x - 10 = 20.'
          }
        }
      ],
      recap: { points: ['Do the same to both sides to keep the balance.', 'Collect x terms on one side and numbers on the other.', 'Expand brackets before solving.', 'Check by substituting your answer back in.'] },
      finalCheck: {
        type: 'numeric', prompt: 'Final check: solve 2(3x + 1) = 4x + 16. Give the value of x.', answer: 7,
        why: 'Expand: 6x + 2 = 4x + 16. Subtract 4x: 2x + 2 = 16. Subtract 2: 2x = 14. Divide by 2: x = 7.',
        reteach: 'First expand the left side: 6x + 2. Now 6x + 2 = 4x + 16. Take 4x from both sides to get 2x + 2 = 16, then subtract 2 and halve.',
        hint: 'Expand 2(3x + 1) first.'
      }
    },
    {
      id: 'maths-quadratics-gcse', title: 'Quadratics: expand and factorise', subject: 'Mathematics', category: 'maths', level: 'GCSE',
      topicKey: 'quadratics', keywords: ['quadratics', 'factorising', 'factorise', 'expand double brackets', 'quadratic equations', 'roots'], estimatedMin: 12,
      summary: 'Expand double brackets, factorise simple quadratics and solve quadratic equations by factorising.',
      steps: [
        {
          title: 'Expanding double brackets',
          teach: 'Multiply every term in the first bracket by every term in the second. A quick check: (x + a)(x + b) = x² + (a + b)x + ab.',
          example: '(x + 2)(x + 5) = x² + 5x + 2x + 10 = x² + 7x + 10',
          question: {
            type: 'typed', prompt: 'Expand (x + 3)(x + 4). Write it as a simplified expression.', accept: ['x^2+7x+12', 'x²+7x+12', 'x2+7x+12'],
            why: 'x × x = x², x × 4 = 4x, 3 × x = 3x, 3 × 4 = 12. Collect 4x + 3x = 7x, giving x² + 7x + 12.',
            reteach: 'Use FOIL: First x·x = x², Outer x·4 = 4x, Inner 3·x = 3x, Last 3·4 = 12. The two middle terms are like terms, so 4x + 3x = 7x.',
            hint: 'There are four multiplications, then collect the two x terms.'
          }
        },
        {
          title: 'Factorising a quadratic',
          teach: 'Factorising undoes expanding. For x² + bx + c, find two numbers that multiply to c and add to b. They go inside (x + __)(x + __).',
          example: 'x² + 7x + 12: numbers that multiply to 12 and add to 7 are 3 and 4.\nSo x² + 7x + 12 = (x + 3)(x + 4)',
          question: {
            type: 'typed', prompt: 'Factorise x² + 9x + 20.', accept: ['(x+4)(x+5)', '(x+5)(x+4)'],
            why: '4 × 5 = 20 and 4 + 5 = 9, so the factors are (x + 4)(x + 5).',
            reteach: 'List factor pairs of 20: 1×20, 2×10, 4×5. Which pair adds to 9? 4 + 5 = 9. So the brackets are (x + 4) and (x + 5).',
            hint: 'Find two numbers that multiply to 20 and add to 9.'
          }
        },
        {
          title: 'Solving by factorising',
          teach: 'If two things multiply to zero, at least one of them must be zero. Factorise the quadratic, set each bracket equal to zero and solve.',
          example: 'x² + 5x + 6 = 0\n(x + 2)(x + 3) = 0\nx + 2 = 0 or x + 3 = 0\nx = -2 or x = -3',
          question: {
            type: 'choice', prompt: 'Solve x² + 2x - 15 = 0.', options: ['x = 3 or x = -5', 'x = -3 or x = 5', 'x = 5 or x = -3', 'x = 15 or x = -1'], answer: 0,
            why: 'We need two numbers that multiply to -15 and add to 2: 5 and -3. So (x + 5)(x - 3) = 0, giving x = -5 or x = 3.',
            reteach: 'Check each option by factorising x² + 2x - 15. The pair 5 and -3 multiplies to -15 and adds to 2. So the brackets are (x + 5)(x - 3), and the solutions are x = -5 and x = 3.'
          }
        }
      ],
      recap: { points: ['(x + a)(x + b) expands to x² + (a + b)x + ab.', 'To factorise x² + bx + c, find two numbers that multiply to c and add to b.', 'If a product is zero, one factor must be zero.', 'Quadratic equations usually have two solutions.'] },
      finalCheck: {
        type: 'typed', prompt: 'Final check: factorise x² - 49.', accept: ['(x+7)(x-7)', '(x-7)(x+7)'],
        why: 'This is a difference of two squares: a² - b² = (a + b)(a - b). Here a = x and b = 7, so (x + 7)(x - 7).',
        reteach: 'x² - 49 has no x term. It is x² - 7², a difference of two squares. The pattern gives (x + 7)(x - 7). Check by expanding: the middle terms +7x and -7x cancel.',
        hint: '49 is 7². Use the difference of two squares.'
      }
    },
    {
      id: 'maths-percentages-ks3', title: 'Percentages: of amounts, increase and reverse', subject: 'Mathematics', category: 'maths', level: 'KS3',
      topicKey: 'percentages', keywords: ['percentages', 'percentage of amount', 'percent increase', 'percent decrease', 'reverse percentage', 'ks3 percentages'], estimatedMin: 10,
      summary: 'Find percentages of amounts, increase or decrease by a percentage, and work backwards to the original amount.',
      steps: [
        {
          title: 'Per cent means out of 100',
          teach: 'Percent means "out of 100". To find 1%, divide by 100. To find 10%, divide by 10. To find 5%, find 10% and halve it. Then build the percentage you need.',
          example: '15% of 80: 10% of 80 = 8, 5% of 80 = 4, so 15% = 8 + 4 = 12.',
          question: {
            type: 'numeric', prompt: 'What is 15% of 80?', answer: 12,
            why: '10% of 80 is 8 and 5% is 4. 8 + 4 = 12.',
            reteach: 'Use the multiplier method: 15% = 0.15. Multiply 80 × 0.15 = 12. Or find 10% (8), half it for 5% (4), and add.',
            hint: 'Find 10% first, then half it for 5%.'
          }
        },
        {
          title: 'Percentage increase and decrease',
          teach: 'A percentage increase or decrease can be done in one step with a multiplier. Increase by 20% → multiply by 1.20. Decrease by 15% → multiply by 0.85.',
          example: 'Increase 60 by 20%: 60 × 1.20 = 72.\nDecrease 60 by 20%: 60 × 0.80 = 48.',
          question: {
            type: 'numeric', prompt: 'Increase 50 by 12%.', answer: 56,
            why: '50 × 1.12 = 56. The original 50 plus 12% of 50 (6) is 56.',
            reteach: 'A 12% increase means you keep 100% and add 12%, so multiply by 1.12. 50 × 1.12 = 50 + 6 = 56.',
            hint: 'Multiply by 1.12.'
          }
        },
        {
          title: 'Reverse percentages',
          teach: 'To find the original amount before a percentage change, divide by the multiplier. Do not just subtract the percentage from the final amount, because the percentage was taken of the original.',
          example: 'After a 20% increase the price is £72.\nOriginal × 1.20 = 72, so original = 72 ÷ 1.20 = £60.',
          question: {
            type: 'numeric', prompt: 'A price after a 25% increase is £75. What was the original price in pounds?', answer: 60,
            why: 'Original × 1.25 = 75, so original = 75 ÷ 1.25 = 60.',
            reteach: 'The new price is 125% of the original. Divide 75 by 1.25 (or by 125 and multiply by 100) to get back to 100%, which is £60. Check: 25% of 60 is 15, and 60 + 15 = 75.',
            hint: 'Divide by 1.25.'
          }
        }
      ],
      recap: { points: ['Percent means out of 100. 10% is divide by 10; 5% is half of 10%.', 'Use a multiplier for increase (1 + r) or decrease (1 - r).', 'For reverse percentages, divide by the multiplier to get the original.'] },
      finalCheck: {
        type: 'numeric', prompt: 'Final check: a jacket costs £40 and is reduced by 15%. What is the sale price in pounds?', answer: 34,
        why: 'A 15% reduction means paying 85%, so 40 × 0.85 = 34. Check: 15% of 40 = 6, and 40 - 6 = 34.',
        reteach: 'Reducing by 15% leaves 85% of the price. Multiply 40 × 0.85 = 34. Or find 10% (4) and 5% (2) to get 15% = 6, then subtract from 40.',
        hint: 'Multiply by 0.85.'
      }
    },
    {
      id: 'maths-bmo-number-theory-a', title: 'BMO1 number theory: remainders and invariants', subject: 'Mathematics', category: 'maths', level: 'A',
      topicKey: 'number theory', keywords: ['bmo1', 'bmo', 'number theory', 'olympiad', 'modular arithmetic', 'remainders', 'congruences', 'invariant', 'divisibility'], estimatedMin: 20,
      summary: 'Use modular arithmetic, divisibility and invariants to solve olympiad-style number theory problems.',
      steps: [
        {
          title: 'Remainders and modular arithmetic',
          teach: 'Writing a ≡ b (mod n) means a and b leave the same remainder when divided by n. Congruences behave like equations for +, - and ×: if a ≡ b and c ≡ d, then a + c ≡ b + d and ac ≡ bd (mod n). Powers often settle into a short repeating cycle.',
          example: '17 ≡ 2 (mod 5), so 17² ≡ 2² = 4 (mod 5).\nPowers of 3 mod 5: 3, 4, 2, 1, 3, 4, 2, 1, ... with cycle length 4.',
          question: {
            type: 'numeric', prompt: 'What is the remainder when 3^100 is divided by 5?', answer: 1,
            why: 'Modulo 5 the powers of 3 repeat 3, 4, 2, 1. Since 100 is a multiple of 4, 3^100 ≡ 1 (mod 5), so the remainder is 1.',
            reteach: 'Work out powers of 3 modulo 5 one at a time: 3¹ ≡ 3, 3² = 9 ≡ 4, 3³ ≡ 12 ≡ 2, 3⁴ ≡ 6 ≡ 1. The cycle 3, 4, 2, 1 has length 4. 100 ÷ 4 leaves no remainder, so you land on 1.',
            hint: 'List 3, 3², 3³, 3⁴ modulo 5 and look for a cycle.'
          }
        },
        {
          title: 'Divisibility and prime factors',
          teach: 'If a prime p divides a product ab, then p divides a or p divides b. Factorising an expression often reveals divisibility by several primes at once.',
          example: '2^10 - 1 = 1024 - 1 = 1023 = 3 × 11 × 31.\nModulo 3: 2 ≡ -1, so 2^10 ≡ (-1)^10 = 1 (mod 3).',
          question: {
            type: 'numeric', prompt: 'Find the remainder when 2^20 - 1 is divided by 3.', answer: 0,
            why: '2 ≡ -1 (mod 3), so 2^20 ≡ (-1)^20 = 1 (mod 3). Therefore 2^20 - 1 ≡ 0, so 3 divides it and the remainder is 0.',
            reteach: 'Negative numbers are allowed in modular arithmetic: 2 is the same as -1 mod 3. An even power of -1 is +1. So 2^20 - 1 ≡ 1 - 1 = 0 (mod 3). That means no remainder.',
            hint: 'Replace 2 by -1 modulo 3 and use an even power.'
          }
        },
        {
          title: 'Invariants: the BMO1 style',
          teach: 'An invariant is a quantity that does not change when you make a move. If a target state would have a different invariant, it is impossible. Colourings, parities and sums that stay the same are common invariants.',
          example: 'Colour an 8×8 chessboard black and white. Every domino covers one black and one white square. Remove two opposite corners: they are the same colour, so 30 squares of one colour and 32 of the other remain. No tiling by dominoes is possible.',
          question: {
            type: 'choice', prompt: 'A standard 8×8 chessboard has two diagonally opposite corners removed. Can the remaining 62 squares be tiled by 31 dominoes?', options: ['Yes, because 62 is even', 'No, because the removed corners are the same colour, leaving unequal numbers of black and white squares', 'Yes, because each domino covers two squares', 'No, because 31 is prime'], answer: 1,
            why: 'Opposite corners of a chessboard have the same colour. Removing them leaves 30 of one colour and 32 of the other. Each domino covers one of each colour, so 31 dominoes always cover 31 black and 31 white.',
            reteach: 'Colour the board like a chessboard. A domino always covers two touching squares, which are different colours. So 31 dominoes need exactly 31 black and 31 white squares. Opposite corners are the same colour, so after removing them the colour counts are 30 and 32. Impossible.'
          }
        },
        {
          title: 'Writing an olympiad proof',
          teach: 'A short proof has a clear claim, a key algebraic step, and a reason it works for every case. Factorising into consecutive integers and checking divisibility prime by prime is a reliable pattern.',
          example: 'Claim: n³ - n is divisible by 6 for every integer n.\nn³ - n = n(n² - 1) = (n - 1)n(n + 1), three consecutive integers. One is a multiple of 3, and at least one is even. So 2 and 3 both divide the product, hence 6 does.',
          question: {
            type: 'written', prompt: 'Explain why n³ - n is always divisible by 6 for any integer n.', minPoints: 3,
            keyPoints: [
              { label: 'factorises into three consecutive integers', any: ['(n-1)n(n+1)', '(n - 1)n(n + 1)', '(n-1)(n)(n+1)', 'three consecutive', '3 consecutive', 'consecutive integers', 'consecutive numbers'] },
              { label: 'one of the three is a multiple of 3', any: ['multiple of 3', 'divisible by 3', 'factor of 3', 'factor 3', 'one is a multiple of 3'] },
              { label: 'at least one is even, giving a factor of 2', any: ['even', 'factor of 2', 'divisible by 2', 'multiple of 2', 'factor 2'] }
            ],
            model: 'n³ - n = n(n² - 1) = (n - 1)n(n + 1), a product of three consecutive integers. Among three consecutive integers one is a multiple of 3, and at least one is even. So the product is divisible by both 2 and 3, and therefore by 6.',
            why: 'Factorising gives three consecutive integers. Divisibility by 3 and by 2 comes from the consecutive block, and since 2 and 3 are coprime, 6 divides the product.',
            reteach: 'Start by taking out the common factor n: n³ - n = n(n² - 1). Then use the difference of two squares: n² - 1 = (n - 1)(n + 1). So the expression is (n - 1)n(n + 1), three numbers in a row. In any three numbers in a row, one is a multiple of 3 and at least one is even. That gives factors 3 and 2, so 6 divides it.'
          }
        }
      ],
      recap: { points: ['Congruences let you replace numbers by their remainders in sums, products and powers.', 'Powers modulo n often repeat in a short cycle — use the cycle length.', 'An invariant (colour count, parity, sum) can prove a target state is impossible.', 'For divisibility, factorise and check each prime factor separately.'] },
      finalCheck: {
        type: 'numeric', prompt: 'Final check: what is the remainder when 7^2026 is divided by 5?', answer: 4,
        why: '7 ≡ 2 (mod 5). Powers of 2 mod 5 repeat 2, 4, 3, 1 with cycle length 4. 2026 = 4 × 506 + 2, so 7^2026 ≡ 2^2 = 4 (mod 5).',
        reteach: 'Reduce the base first: 7 ≡ 2 (mod 5). List powers of 2 mod 5: 2, 4, 3, 1, then repeat. Divide 2026 by 4: it leaves remainder 2. The second number in the cycle is 4.',
        hint: 'Replace 7 by 2 mod 5. What is 2026 mod 4?'
      }
    }
  ];
});
