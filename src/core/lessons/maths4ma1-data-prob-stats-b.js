/* Edexcel IGCSE Mathematics A (4MA1) Higher course data: Probability (6.3), part B. */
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
      id: 'probability-basic-scale',
      sec: 'probability',
      sp: '6.3',
      diff: 'foundation',
      higherOnly: false,
      rich: false,
      title: 'Probability scale and single events',
      summary: 'Measure probability on the 0 to 1 scale and find probabilities of single events and their complements.',
      teach: 'Probability measures how likely an event is. It lies on a scale from 0 (impossible) to 1 (certain). Write probability as a fraction, decimal or percentage: a fair coin landing on heads has probability 1/2 = 0.5 = 50%. For equally likely outcomes, P(event) = number of favourable outcomes / total number of outcomes. The complement of an event A is "not A", and P(not A) = 1 − P(A). Probabilities of all mutually exclusive outcomes add to 1.',
      examples: [
        'A bag has 3 red, 5 blue and 2 green counters, 10 in total. P(red) = 3/10 = 0.3 and P(not red) = 1 − 3/10 = 7/10 = 0.7.',
        'A fair six-sided die is rolled. P(even) = 3/6 = 1/2 because 2, 4 and 6 are even. P(prime) = 3/6 = 1/2 because 2, 3 and 5 are prime.',
        'A spinner has 4 equal red sections, 3 blue and 1 yellow, 8 sections in total. P(blue or yellow) = 4/8 = 1/2, and P(not blue) = 5/8.'
      ],
      terms: [
        ['probability', 'A number from 0 to 1 that measures how likely an event is.'],
        ['favourable outcome', 'An outcome that counts as a success for the event being asked about.'],
        ['complement', 'The event that A does not happen; its probability is 1 − P(A).'],
        ['mutually exclusive', 'Events that cannot happen at the same time, so their probabilities add.']
      ],
      facts: [
        ['A fair coin is flipped once. What is the probability of tails? Give a fraction.', '1/2', 'A coin has 2 equally likely outcomes and 1 is tails, so P(tails) = 1/2.', 'Favourable outcomes over total outcomes.'],
        ['What is the probability of an impossible event?', '0', 'An impossible event has probability 0 on the probability scale.', 'Impossible means never happens.'],
        ['A bag has 7 red and 3 blue counters. What is P(blue) as a fraction?', '3/10', 'There are 3 favourable blue counters out of 10 counters in total, so P(blue) = 3/10.', 'Total counters = 7 + 3.'],
        ['If P(rain) = 0.35, what is P(no rain)?', '0.65', 'The complement is 1 − 0.35 = 0.65.', 'Probabilities of an event and its complement add to 1.']
      ],
      calcs: [
        ['A fair six-sided die is rolled once. What is the probability of getting a number greater than 4? Give your answer as a decimal.', 0.333333, 'The favourable outcomes are 5 and 6, so P = 2/6 = 1/3 = 0.333... (0.333 to 3 d.p.).', 0.001, '1/3', 'There are 2 numbers greater than 4 on the die.'],
        ['A bag has 4 green, 6 white and 5 black balls. What is the probability of NOT choosing green? Give your answer as a decimal.', 11 / 15, 'There are 15 balls and 11 are not green, so P(not green) = 11/15 = 0.7333...', 0.001, '11/15', 'Subtract the green balls from the total, then divide by the total.']
      ],
      choice: [
        'A spinner has 5 equal sections numbered 1 to 5. Which probability is P(a number greater than 2)?',
        ['2/5', '3/5', '1/5', '2/3'],
        1,
        'The numbers greater than 2 are 3, 4 and 5: 3 favourable outcomes out of 5 equally likely sections, so P = 3/5.',
        'Count the numbers in 1 to 5 that are strictly greater than 2.'
      ],
      written: {
        p: 'A bag contains 6 red, 4 blue and 2 yellow counters. A counter is chosen at random. Explain how to find the probability that it is not red, and give the answer.',
        kp: [
          ['find the total number of counters (12)', ['total', '12', '6 + 4 + 2', '6+4+2']],
          ['identify the non-red counters (4 + 2 = 6)', ['not red', '4 + 2', '4+2', 'blue or yellow', '6 non-red', '6 counters']],
          ['probability is 6/12 = 1/2', ['6/12', '1/2', '0.5', '50%']]
        ],
        min: 2,
        model: 'There are 6 + 4 + 2 = 12 counters in total. The counters that are not red are 4 + 2 = 6, so the probability is 6/12 = 1/2. Alternatively P(red) = 6/12 = 1/2, so P(not red) = 1 − 1/2 = 1/2.',
        w: 'Divide the number of non-red counters by the total, or subtract P(red) from 1.',
        h: 'First find the total number of counters, then count only the blue and yellow ones.'
      }
    },
    {
      id: 'combined-events-sample-space',
      sec: 'probability',
      sp: '6.3',
      diff: 'core',
      higherOnly: false,
      rich: false,
      title: 'Combined events and sample space diagrams',
      summary: 'List all outcomes of two events systematically and find probabilities using sample space diagrams and tables.',
      teach: 'When two events happen together, list every possible pair of outcomes in a sample space. A sample space diagram shows all outcomes in a grid, which helps you count without missing any. If all outcomes are equally likely, P(event) = number of favourable pairs / total number of pairs. For two events A and B, "A and B" means both happen; "A or B" means at least one happens. Mutually exclusive events cannot both happen, so P(A or B) = P(A) + P(B) for mutually exclusive events.',
      examples: [
        'Two fair coins are flipped. The sample space is HH, HT, TH, TT. P(exactly one head) = 2/4 = 1/2 because HT and TH both have exactly one head.',
        'Two fair four-sided spinners are spun and their scores are added. The sample space has 4 × 4 = 16 outcomes. P(sum = 5) = 4/16 = 1/4 because (1,4), (2,3), (3,2) and (4,1) give 5.',
        'Two fair dice are rolled. P(both odd) = (3/6) × (3/6) = 9/36 = 1/4. This can also be counted as 9 pairs with both entries odd out of 36 equally likely pairs.'
      ],
      terms: [
        ['sample space', 'The set of all possible outcomes of an experiment or combined event.'],
        ['combined event', 'An event that uses the outcomes of two or more separate actions, such as two dice.'],
        ['independent events', 'Events where the outcome of one does not affect the probability of the other.'],
        ['equally likely', 'Outcomes that all have the same probability of occurring.']
      ],
      facts: [
        ['Two fair coins are flipped. What is P(two heads)? Give a fraction.', '1/4', 'The sample space is HH, HT, TH, TT; only HH has two heads, so P = 1/4.', 'List all 4 possible outcomes.'],
        ['Two fair dice are rolled. How many possible outcomes are there?', '36', 'Each die has 6 outcomes, so 6 × 6 = 36 pairs in the sample space.', 'Multiply the number of outcomes for each die.'],
        ['Two fair coins are flipped. What is P(at least one head)? Give a fraction.', '3/4', 'The outcomes with at least one head are HH, HT and TH: 3 out of 4, so P = 3/4.', 'The only outcome with no head is TT.'],
        ['Two fair dice are rolled. What is P(a double)? Give a fraction.', '1/6', 'There are 6 doubles out of 36 outcomes, so P = 6/36 = 1/6.', 'Count (1,1), (2,2), ..., (6,6).']
      ],
      calcs: [
        ['Two fair five-sided spinners numbered 1 to 5 are spun. What is the probability that the two numbers add to 6? Give your answer as a decimal.', 0.2, 'There are 25 outcomes and 5 give a sum of 6: (1,5), (2,4), (3,3), (4,2), (5,1). P = 5/25 = 1/5 = 0.2.', 0.001, '0.2', 'List the pairs that sum to 6 out of 5 × 5 = 25 pairs.'],
        ['A fair coin is flipped and a fair six-sided die is rolled. How many outcomes are in the sample space?', 12, 'There are 2 coin outcomes and 6 die outcomes, so 2 × 6 = 12 outcomes in total.', 0, '12', 'Multiply the number of outcomes of each action.']
      ],
      choice: [
        'Two fair dice are rolled. What is the probability that the total is 7?',
        ['1/12', '1/6', '1/4', '7/36'],
        1,
        'There are 6 ways to make 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). P = 6/36 = 1/6.',
        'List pairs that add to 7 and count them out of 36.'
      ],
      written: {
        p: 'Two fair coins are flipped. Explain why P(exactly one head) is not 1/3, and give the correct probability.',
        kp: [
          ['list the four equally likely outcomes HH, HT, TH, TT', ['hh', 'ht', 'th', 'tt', 'four outcomes', '4 outcomes']],
          ['exactly one head occurs in HT and TH (2 outcomes)', ['ht', 'th', 'two outcomes', '2 outcomes']],
          ['the correct probability is 2/4 = 1/2', ['2/4', '1/2', '0.5', '50%']]
        ],
        min: 2,
        model: 'The four equally likely outcomes are HH, HT, TH and TT. Exactly one head occurs in HT and TH, which is 2 of the 4 outcomes, so P(exactly one head) = 2/4 = 1/2. It is not 1/3 because the four outcomes are not equally split into zero, one and two heads: zero heads has 1 outcome, one head has 2 outcomes and two heads has 1 outcome.',
        w: 'List all outcomes, not just the number of heads.',
        h: 'Remember that HT and TH are different outcomes even though both have one head.'
      }
    },
    {
      id: 'relative-frequency-experimental',
      sec: 'probability',
      sp: '6.3',
      diff: 'core',
      higherOnly: false,
      rich: false,
      title: 'Relative frequency and expected frequency',
      summary: 'Estimate probability from experiments, calculate expected frequency and judge how reliable an estimate is.',
      teach: 'Relative frequency (also called experimental probability) is found by repeating an experiment: relative frequency = number of times the event happens / total number of trials. As the number of trials increases, relative frequency tends to get closer to the theoretical probability. The expected frequency in n trials is expected frequency = probability × number of trials. An estimate from a small sample is less reliable than one from a large sample. A frequency table can be used to estimate probabilities when outcomes are not equally likely.',
      examples: [
        'A coin is flipped 200 times and lands on heads 94 times. Relative frequency of heads = 94/200 = 0.47. This suggests the coin may be slightly biased, though 200 trials still allow some variation.',
        'A spinner is spun 400 times and lands on red 90 times. Estimated P(red) = 90/400 = 0.225. In 800 spins the expected number of reds is 0.225 × 800 = 180.',
        'A bag has 5 red and 3 blue counters. In 120 draws (each replaced after drawing), expected reds = (5/8) × 120 = 75.'
      ],
      terms: [
        ['relative frequency', 'The number of times an event occurs divided by the total number of trials.'],
        ['expected frequency', 'The number of times an event is expected to occur: probability × number of trials.'],
        ['biased', 'Not fair; some outcomes are more likely than others.'],
        ['trial', 'One repeat of an experiment, such as one coin flip or one spin.']
      ],
      facts: [
        ['A coin lands on heads 18 times in 30 flips. What is the relative frequency of heads?', '18/30;0.6;3/5', 'Relative frequency = 18/30 = 3/5 = 0.6.', 'Divide the number of heads by the total number of flips.'],
        ['A probability is estimated as 0.3 from 200 trials. How many times is the event expected in 500 trials?', '150', 'Expected frequency = 0.3 × 500 = 150.', 'Multiply the probability by the number of trials.'],
        ['A spinner lands on green 24 times in 80 spins. What is the estimated probability of green? Give a decimal.', '0.3;3/10', '24/80 = 3/10 = 0.3.', 'Divide 24 by 80.'],
        ['Would 20 trials or 2000 trials usually give a more reliable estimate of a probability?', '2000;2000 trials', 'More trials usually give a more reliable estimate because random variation has a smaller effect.', 'More data usually means a better estimate.']
      ],
      calcs: [
        ['A die is rolled 300 times and lands on a six 58 times. What is the relative frequency of a six? Give your answer as a decimal to 2 decimal places.', 0.193333, 'Relative frequency = 58/300 = 0.1933..., which is 0.19 to 2 d.p.', 0.01, '0.19', 'Divide 58 by 300.'],
        ['The probability that a seed germinates is 0.85. How many of 240 seeds are expected to germinate?', 204, 'Expected = 0.85 × 240 = 204 seeds.', 0, '204', 'Multiply 0.85 by 240.']
      ],
      choice: [
        'A spinner is spun 50 times and lands on blue 12 times. Which is the best estimate of P(blue)?',
        ['12/50', '12/38', '38/50', '1/12'],
        0,
        'Relative frequency = successes / total trials = 12/50 = 0.24.',
        'The denominator is the total number of spins.'
      ],
      written: {
        p: 'A footballer takes 40 penalties and scores 28. Estimate the probability that she scores her next penalty. Explain one limitation of this estimate.',
        kp: [
          ['relative frequency 28/40', ['28/40', '28 out of 40', '28 ÷ 40', '28/40 = 7/10']],
          ['estimate is 7/10 or 0.7 or 70%', ['7/10', '0.7', '70%']],
          ['small sample or conditions may differ', ['small sample', 'only 40', 'few trials', 'conditions', 'opponent', 'pressure', 'not reliable', 'different']]
        ],
        min: 2,
        model: 'The estimated probability is 28/40 = 7/10 = 0.7. This estimate is based on only 40 penalties, so random variation may make it unreliable; also the conditions for the next penalty may be different (opponent, pressure, pitch), so the estimate may not apply.',
        w: 'Use relative frequency and mention sample size or changing conditions.',
        h: 'Divide 28 by 40, then say why 40 penalties might not predict the next one perfectly.'
      }
    },
    {
      id: 'sets-probability-venn',
      sec: 'probability',
      sp: '6.3',
      diff: 'core',
      higherOnly: false,
      rich: false,
      title: 'Venn diagrams and probability',
      summary: 'Use Venn diagrams to find probabilities of union, intersection and complement events.',
      teach: 'A Venn diagram shows events as regions inside a rectangle that represents the universal set. The overlap of two circles is A ∩ B, both events happening. The union A ∪ B is everything inside either circle. The complement A′ is everything outside A. To find a probability, count the outcomes in the required region and divide by the total number of outcomes in the rectangle. Remember to include the number outside both circles in the total.',
      examples: [
        'In a class of 30 students, 18 play football, 12 play tennis and 5 play both. The region for football only is 18 − 5 = 13, tennis only is 12 − 5 = 7, and outside both is 30 − (13 + 5 + 7) = 5. P(football or tennis) = (13 + 5 + 7)/30 = 25/30 = 5/6.',
        'Using the same class, P(neither) = 5/30 = 1/6 and P(football only) = 13/30.',
        'A Venn diagram has 20 equally likely outcomes: 6 in A only, 4 in both A and B, 5 in B only and 5 outside. P(A ∪ B) = (6 + 4 + 5)/20 = 15/20 = 3/4.'
      ],
      terms: [
        ['Venn diagram', 'A diagram using circles inside a rectangle to show sets and their overlaps.'],
        ['intersection (A ∩ B)', 'The outcomes that belong to both set A and set B.'],
        ['union (A ∪ B)', 'The outcomes that belong to set A or set B or both.'],
        ['complement (A′)', 'The outcomes not in set A.']
      ],
      facts: [
        ['In a Venn diagram, A has 10 outcomes, B has 8 outcomes and A ∩ B has 3 outcomes. How many outcomes are in A ∪ B?', '15', 'A ∪ B has 10 + 8 − 3 = 15 outcomes: subtract the overlap so it is not counted twice.', 'Add both sets and subtract the overlap.'],
        ['In a Venn diagram with 20 equally likely outcomes, 7 are in A. What is P(not A)?', '13/20;0.65', 'There are 20 − 7 = 13 outcomes outside A, so P(A′) = 13/20 = 0.65.', 'Use 1 − P(A) or count outside A.'],
        ['What does A ∩ B mean in words?', 'both A and B;both;intersection;in both A and B', 'A ∩ B is the intersection: outcomes in both A and B.', 'Think of the overlap of the two circles.'],
        ['In a Venn diagram with 25 equally likely outcomes, 3 are outside both A and B. What is P(neither)?', '3/25;0.12', 'The region outside both circles has 3 of the 25 outcomes, so P = 3/25 = 0.12.', 'Divide the outside number by the total.']
      ],
      calcs: [
        ['In a class of 40 students, 22 study French, 15 study Spanish and 8 study both. How many study neither language?', 11, 'French only = 22 − 8 = 14, Spanish only = 15 − 8 = 7, both = 8, so at least one = 14 + 7 + 8 = 29. Neither = 40 − 29 = 11.', 0, '11', 'Fill the Venn diagram regions and subtract from 40.'],
        ['In a survey of 50 people, 30 like tea, 20 like coffee and 12 like both. How many like neither?', 12, 'At least one = 30 + 20 − 12 = 38, so neither = 50 − 38 = 12.', 0, '12', 'Use 30 + 20 − 12 first.']
      ],
      choice: [
        'In a Venn diagram, 15 outcomes are in A, 9 are in B and 4 are in both. How many outcomes are in A or B?',
        ['24', '20', '28', '11'],
        1,
        'A ∪ B = 15 + 9 − 4 = 20. The 4 outcomes in both have been counted twice, so subtract them once.',
        'Add the two totals and remove the double-counted overlap.'
      ],
      written: {
        p: 'In a group of 30 people, 17 like Maths, 14 like Physics and 8 like both. Draw or describe the Venn diagram regions and find the probability that a person chosen at random likes neither subject.',
        kp: [
          ['regions: Maths only 9, Physics only 6, both 8', ['9', '6', '8', 'maths only', 'physics only']],
          ['neither = 30 − (9 + 6 + 8) = 7', ['7', 'neither = 7', '30 - 23', '30 − 23']],
          ['probability 7/30', ['7/30', '0.233', '23.3%']]
        ],
        min: 2,
        model: 'Maths only = 17 − 8 = 9, Physics only = 14 − 8 = 6, both = 8. The total in at least one subject is 9 + 6 + 8 = 23, so neither = 30 − 23 = 7. The probability is 7/30 ≈ 0.233.',
        w: 'Fill all regions including the overlap once, then subtract from the group total.',
        h: 'Find Maths only and Physics only by subtracting the overlap from each subject total.'
      }
    },
    {
      id: 'tree-diagrams-independent',
      sec: 'probability',
      sp: '6.3',
      diff: 'stretch',
      higherOnly: true,
      rich: false,
      title: 'Tree diagrams for independent events',
      summary: 'Draw probability tree diagrams for two or more independent events and combine branches correctly.',
      teach: 'A tree diagram shows the outcomes of successive events as branches. Write the probability of each outcome on its branch. If events are independent, the probabilities on the second set of branches stay the same because the first event does not affect the second. To find the probability of a sequence of outcomes, multiply along the branches. To find the probability of "either of two sequences", add the probabilities of the separate paths. The probabilities on each set of branches must add to 1.',
      examples: [
        'A biased coin has P(heads) = 0.6 and P(tails) = 0.4. For two flips, P(HH) = 0.6 × 0.6 = 0.36, P(HT) = 0.6 × 0.4 = 0.24, P(TH) = 0.4 × 0.6 = 0.24 and P(TT) = 0.4 × 0.4 = 0.16. They total 1.',
        'Using the same coin, P(exactly one head) = P(HT) + P(TH) = 0.24 + 0.24 = 0.48. Multiply along each branch, then add the two paths.',
        'A spinner has P(red) = 1/3 and P(blue) = 2/3. Two independent spins: P(red then blue) = (1/3) × (2/3) = 2/9, and P(same colour) = (1/3)² + (2/3)² = 1/9 + 4/9 = 5/9.'
      ],
      terms: [
        ['probability tree', 'A diagram of branching paths showing the probabilities of successive outcomes.'],
        ['independent events', 'Events where one outcome does not change the probability of the next.'],
        ['multiplication rule', 'For independent events, P(A then B) = P(A) × P(B).'],
        ['branch probability', 'The probability written on a single branch of a tree diagram.']
      ],
      facts: [
        ['Events A and B are independent with P(A) = 0.5 and P(B) = 0.4. What is P(A and B)?', '0.2', 'Multiply: P(A and B) = 0.5 × 0.4 = 0.2.', 'Multiply along the branches for "and".'],
        ['On a tree diagram, P(rain) = 0.3. What must P(no rain) be?', '0.7', 'The two branches must add to 1, so 1 − 0.3 = 0.7.', 'Probabilities at one set of branches sum to 1.'],
        ['A fair coin is flipped twice. What is P(two tails)? Give a fraction.', '1/4', 'P(tails) = 1/2 each time, so P(TT) = 1/2 × 1/2 = 1/4.', 'Multiply 1/2 by 1/2.'],
        ['A fair coin is flipped twice. What is P(exactly one head)? Give a fraction.', '1/2', 'HT and TH each have probability 1/4, so P = 1/4 + 1/4 = 1/2.', 'Add the HT and TH paths.']
      ],
      calcs: [
        ['A biased spinner lands on red with probability 0.3. It is spun twice independently. What is the probability it lands on red both times?', 0.09, 'P(red then red) = 0.3 × 0.3 = 0.09.', 0.0001, '0.09', 'Multiply 0.3 by itself.'],
        ['A die is rolled twice. What is the probability that both rolls are even? Give your answer as a fraction or decimal.', 0.25, 'P(even) = 3/6 = 0.5 each time. P(even and even) = 0.5 × 0.5 = 0.25 = 1/4.', 0.001, '1/4', 'P(even) = 0.5; multiply for two rolls.']
      ],
      choice: [
        'A biased coin has P(heads) = 0.7. It is flipped twice. What is P(exactly one head)?',
        ['0.42', '0.49', '0.21', '0.3'],
        0,
        'P(HT) = 0.7 × 0.3 = 0.21 and P(TH) = 0.3 × 0.7 = 0.21. Add: 0.21 + 0.21 = 0.42.',
        'Exactly one head can happen as HT or TH; work out both paths and add.'
      ],
      written: {
        p: 'A biased coin has probability 0.6 of landing on heads. It is flipped twice independently. Draw or describe a tree diagram and find the probability of exactly one head.',
        kp: [
          ['first branches 0.6 heads and 0.4 tails', ['0.6', '0.4']],
          ['second branches repeat 0.6 and 0.4 because flips are independent', ['independent', 'same', '0.6', '0.4', 'repeat']],
          ['HT = 0.6 × 0.4 = 0.24 and TH = 0.4 × 0.6 = 0.24', ['0.24', '0.6 × 0.4', '0.4 × 0.6', '0.6 x 0.4', '0.4 x 0.6']],
          ['add the probabilities: 0.48', ['0.48', '0.24 + 0.24', '0.24+0.24']]
        ],
        min: 3,
        model: 'The first branches are heads 0.6 and tails 0.4. Because the flips are independent, the second branches are again 0.6 and 0.4. P(HT) = 0.6 × 0.4 = 0.24 and P(TH) = 0.4 × 0.6 = 0.24. Add the two paths: P(exactly one head) = 0.24 + 0.24 = 0.48.',
        w: 'Multiply along each branch and add the two paths that give exactly one head.',
        h: 'Remember HT and TH are two different paths.'
      }
    },
    {
      id: 'conditional-probability-trees',
      sec: 'probability',
      sp: '6.3',
      diff: 'stretch',
      higherOnly: true,
      rich: true,
      title: 'Conditional probability and tree diagrams',
      summary: 'Use tree diagrams for dependent events, where the second probability changes after the first outcome.',
      teach: 'Conditional probability is the probability of an event given that another event has already happened. On a tree diagram, if the first event changes what is left for the second event, the probabilities on the second branches must be updated. For selections without replacement, reduce both the number of favourable items and the total number of items by one. Multiply along a path to find the probability of a sequence, then add paths if there is more than one way for the event to happen. Always check that the branches from each point add to 1.',
      examples: [
        'A bag has 3 red and 2 blue counters. Two are taken without replacement. First draw: P(red) = 3/5, P(blue) = 2/5. After a red is removed, 2 red and 2 blue remain: P(red then red) = (3/5) × (2/4) = 6/20 = 3/10, and P(red then blue) = (3/5) × (2/4) = 3/10.',
        'Using the same bag, P(two different colours) = P(RB) + P(BR) = (3/5 × 2/4) + (2/5 × 3/4) = 3/10 + 3/10 = 3/5.',
        'A class has 7 girls and 5 boys. Two students are chosen without replacement. P(GG) = (7/12) × (6/11) = 42/132 = 7/22. After a girl is chosen, 6 girls and 5 boys remain out of 11 students.',
        'Given that the first counter drawn from the 3 red and 2 blue bag is red, P(second is blue | first is red) = 2/4 = 1/2. The condition changes the denominator from 5 to 4.'
      ],
      analogy: 'Think of a bag of fruit being eaten without replacement. Once you take out one apple, there is one fewer apple and one fewer fruit in the bag, so the fractions for the next pick must use the new, smaller totals.',
      formal: 'For without-replacement tree diagrams: first branch uses original counts over the original total; second branch uses (count − 1) if that item was chosen, over (total − 1). For a path, multiply branch probabilities. For a set of paths, add their probabilities. For conditional probability given the first outcome, follow only the branch after that outcome.',
      faded: {
        prompt: 'A bag has 4 red and 3 blue counters. Two counters are taken without replacement. Complete the probability of red then blue.',
        steps: [
          'First draw: P(red) = 4/7.',
          'After a red counter is removed, 3 red and 3 blue remain, 6 counters in total.',
          'Second draw: P(blue | red) = 3/6 = 1/2.'
        ],
        answer: '2/7',
        accept: ['2/7', '4/14'],
        hint: 'Multiply the first branch 4/7 by the second branch 3/6.',
        why: 'P(red then blue) = (4/7) × (3/6) = 12/42 = 2/7.'
      },
      misconception: 'maths-tree-branch',
      reteach: 'For without-replacement trees, update the denominator after the first pick: the total drops from n to n − 1. Multiply branches for a sequence; add separate paths for "either" outcomes. If a branch is conditional on the previous outcome, start from that outcome and use the updated counts.',
      teachBack: [
        'For without replacement, the total number of items falls by one on the second pick.',
        'Multiply along a branch for a sequence of outcomes; add separate paths for alternative ways.',
        'Conditional probability uses the reduced sample space after the first event is known.',
        'Check each pair of branches adds to 1.'
      ],
      terms: [
        ['conditional probability', 'The probability of an event given that another event has already happened.'],
        ['without replacement', 'Items are not put back, so the totals and probabilities change after each pick.'],
        ['dependent events', 'Events where the outcome of one changes the probability of the other.'],
        ['reduced sample space', 'The smaller set of possible outcomes left after some information is known.']
      ],
      facts: [
        ['A bag has 5 red and 3 blue counters. A red counter is removed and not replaced. What is the probability that the next counter is red?', '4/7', 'There are 4 red counters left out of 7 counters in total, so P = 4/7.', 'Reduce the red count by 1 and the total by 1.'],
        ['A bag has 5 red and 3 blue counters. A red counter is removed and not replaced. What is the probability that the next counter is blue?', '3/7', 'All 3 blue counters remain out of 7 counters, so P(blue) = 3/7.', 'Only the red count and total change.'],
        ['In a class of 10 girls and 8 boys, a girl is chosen and not replaced. What is the probability the next student is a girl?', '9/17', '9 girls remain out of 17 students, so P = 9/17.', 'Subtract 1 from girls and from the total.'],
        ['On a tree diagram, P(A then B) is found by multiplying along the path. If P(A) = 2/5 and P(B | A) = 1/4, what is P(A then B)? Give a fraction.', '1/10;2/20', 'P(A then B) = (2/5) × (1/4) = 2/20 = 1/10.', 'Multiply the two branch probabilities.']
      ],
      calcs: [
        ['A bag has 3 red and 2 blue counters. Two are taken without replacement. What is P(both red)? Give your answer as a decimal.', 0.3, 'P(RR) = (3/5) × (2/4) = 6/20 = 0.3.', 0.0001, '0.3', 'After one red is removed, 2 red remain out of 4 counters.'],
        ['A bag has 3 red and 2 blue counters. Two are taken without replacement. What is P(exactly one blue)? Give your answer as a decimal.', 0.6, 'P(RB) + P(BR) = (3/5 × 2/4) + (2/5 × 3/4) = 0.3 + 0.3 = 0.6.', 0.0001, '0.6', 'There are two orders: red then blue, or blue then red.']
      ],
      choice: [
        'A bag has 4 red and 3 blue counters. Two are taken without replacement. What is P(red then blue)?',
        ['12/49', '2/7', '4/7', '3/7'],
        1,
        'P(R then B) = (4/7) × (3/6) = 12/42 = 2/7. The second fraction has denominator 6 because one counter has been removed.',
        'Update the total to 6 after the first counter is removed.'
      ],
      written: {
        p: 'A bag contains 5 red and 3 blue counters. Two counters are taken without replacement. Find the probability that they are different colours. Show your working.',
        kp: [
          ['P(red then blue) = 5/8 × 3/7', ['5/8 × 3/7', '5/8 * 3/7', '15/56', '5/8', '3/7']],
          ['P(blue then red) = 3/8 × 5/7', ['3/8 × 5/7', '3/8 * 5/7', '15/56', '3/8', '5/7']],
          ['add the two paths: 30/56 = 15/28', ['30/56', '15/28', '0.536', '53.6%']]
        ],
        min: 3,
        model: 'Different colours can happen as red then blue or blue then red. P(red then blue) = (5/8) × (3/7) = 15/56. P(blue then red) = (3/8) × (5/7) = 15/56. Adding: 15/56 + 15/56 = 30/56 = 15/28.',
        w: 'The second probability uses 7 as the denominator because one counter has been removed. Add both orders.',
        h: 'Work out RB and BR separately, then add.'
      }
    },
    {
      id: 'independent-dependent-events',
      sec: 'probability',
      sp: '6.3',
      diff: 'stretch',
      higherOnly: false,
      rich: false,
      title: 'Independent and dependent events',
      summary: 'Decide whether events are independent, and compare with and without replacement.',
      teach: 'Two events are independent if the outcome of one does not change the probability of the other: P(A and B) = P(A) × P(B). Events are dependent when the first outcome changes the probability of the second, for example when items are chosen without replacement. With replacement, probabilities stay the same on each pick. Without replacement, both the number of favourable items and the total can change. To test independence, compare P(A and B) with P(A) × P(B), or compare P(B | A) with P(B).',
      examples: [
        'A fair coin and a fair die are used. P(head and 6) = 1/2 × 1/6 = 1/12 because they are independent.',
        'A bag has 4 red and 6 blue counters. With replacement, P(red then blue) = 4/10 × 6/10 = 24/100 = 6/25. Without replacement, P(red then blue) = 4/10 × 6/9 = 24/90 = 4/15.',
        'A card is drawn from a standard pack and not replaced. The probability the second card is a heart depends on whether the first was a heart, so the draws are dependent.'
      ],
      terms: [
        ['independent events', 'Events where one outcome does not affect the other; P(A and B) = P(A) × P(B).'],
        ['dependent events', 'Events where one outcome changes the probability of the other.'],
        ['with replacement', 'An item is put back after being chosen, so totals do not change.'],
        ['without replacement', 'An item is kept out after being chosen, so totals decrease.']
      ],
      facts: [
        ['Events A and B are independent with P(A) = 0.4 and P(B) = 0.5. What is P(A and B)?', '0.2', 'For independent events P(A and B) = 0.4 × 0.5 = 0.2.', 'Multiply the probabilities.'],
        ['A bag has 2 red and 3 green balls. A ball is chosen and replaced. What is P(red then green)? Give a fraction.', '6/25', 'With replacement, P(red) = 2/5 and P(green) = 3/5, so P = 6/25.', 'The probabilities do not change after replacement.'],
        ['A bag has 2 red and 3 green balls. A ball is chosen and NOT replaced. What is P(red then green)? Give a fraction.', '3/10;6/20', 'P(red) = 2/5. After removing a red, 3 green remain out of 4 balls, so P(green | red) = 3/4. P = 2/5 × 3/4 = 3/10.', 'Use 3/4 on the second branch, not 3/5.'],
        ['If P(A) = 0.3 and P(A | B) = 0.3, are A and B independent, dependent or impossible to tell?', 'independent;independent events', 'Knowing B happened did not change P(A), so the events are independent.', 'Compare conditional probability with the original probability.']
      ],
      calcs: [
        ['A bag has 6 red and 4 blue counters. One is taken without replacement. What is the probability that both first two are red? Give your answer as a decimal to 3 decimal places.', 1 / 3, 'P(RR) = (6/10) × (5/9) = 30/90 = 1/3 ≈ 0.333.', 0.001, '0.333', 'After a red is removed, 5 red remain out of 9.'],
        ['A bag has 6 red and 4 blue counters. One is taken and replaced. What is P(red then blue)? Give your answer as a decimal.', 0.24, 'With replacement, P(red) = 0.6 and P(blue) = 0.4, so P = 0.6 × 0.4 = 0.24.', 0.0001, '0.24', 'Replacement keeps the probabilities at 0.6 and 0.4.']
      ],
      choice: [
        'Which situation gives dependent events?',
        ['Rolling a fair die twice', 'Drawing two cards from a pack without replacement', 'Flipping a fair coin twice', 'Spinning a fair spinner twice'],
        1,
        'Drawing without replacement changes the totals and the probabilities for the second draw, so the events are dependent. The other actions are independent repeats.',
        'Look for the situation where the first outcome changes what is left.'
      ],
      written: {
        p: 'A bag has 3 red and 4 blue counters. One counter is chosen and not replaced, then a second is chosen. Explain whether the two choices are independent or dependent, and find the probability both are blue.',
        kp: [
          ['dependent because without replacement totals change', ['dependent', 'without replacement', 'changes', 'not replaced']],
          ['first P(blue) = 4/7 and second P(blue | blue) = 3/6', ['4/7', '3/6', '1/2', '3 out of 6']],
          ['P(blue then blue) = 4/7 × 3/6 = 2/7', ['2/7', '12/42', '4/14']]
        ],
        min: 2,
        model: 'The choices are dependent because the first counter is not replaced, so both the number of blue counters and the total change. P(first blue) = 4/7. After a blue is removed, 3 blue counters remain out of 6, so P(second blue | first blue) = 3/6. P(blue then blue) = 4/7 × 3/6 = 12/42 = 2/7.',
        w: 'State why the events are dependent and update the second fraction after the first pick.',
        h: 'After taking a blue counter, there are 3 blue left out of 6 counters.'
      }
    },
    {
      id: 'probability-problem-solving',
      sec: 'probability',
      sp: '6.3',
      diff: 'stretch',
      higherOnly: true,
      rich: true,
      title: 'Probability problem solving: mixing two topics',
      summary: 'Solve multi-step probability problems that combine tree diagrams, conditional probability, algebra or ratio.',
      teach: 'Hard probability questions rarely tell you which method to use. Read the whole problem and identify the underlying structure: are outcomes equally likely, are events independent, or are items removed without replacement? Often you must combine two topics, such as using ratio to find counts before drawing a tree diagram, or using algebra to solve for an unknown probability or number of items. Write down what each letter means, keep totals consistent, multiply along branches and add separate paths. Check that your final probability lies between 0 and 1.',
      examples: [
        'A bag has red and blue counters in the ratio 2 : 3, 20 counters in total. Then red = 8 and blue = 12. Without replacement, P(RB) = (8/20) × (12/19) = 96/380 = 24/95.',
        'For two spins, P(win) = p and P(lose) = 1 − p. Given P(win both) = 0.16, p² = 0.16, so p = 0.4. Then P(exactly one win) = 2 × 0.4 × 0.6 = 0.48.',
        'A code has 2 letters chosen independently from A, B, C with repeats allowed. There are 3 × 3 = 9 codes. P(both same) = 3/9 = 1/3 and P(different) = 6/9 = 2/3.',
        'In a class, 60% walk and 40% cycle. Of walkers, 25% are late; of cyclists, 10% are late. P(walk and late) = 0.6 × 0.25 = 0.15. P(cycle and late) = 0.4 × 0.1 = 0.04. Total P(late) = 0.15 + 0.04 = 0.19.'
      ],
      analogy: 'Think of a mixed problem like a recipe with two stages. First sort out the ingredients you need (counts, ratio or algebra), then follow the probability branches; skipping the first stage gives the wrong totals for the second.',
      formal: 'Method for mixed probability problems: (1) define the events and write down counts, totals or a variable; (2) decide whether events are independent, dependent or conditional; (3) draw a tree/sample space if more than one stage; (4) use ratios or equations to find any missing counts; (5) multiply along branches and add paths; (6) check 0 ≤ P ≤ 1 and branch sums equal 1.',
      faded: {
        prompt: 'A bag has red and blue counters in the ratio 1 : 2, with 12 counters in total. Two counters are taken without replacement. Complete P(red then blue).',
        steps: [
          'Ratio 1 : 2 means 4 red and 8 blue counters.',
          'P(first red) = 4/12 = 1/3.',
          'After a red is removed, 8 blue remain out of 11 counters.'
        ],
        answer: '8/33',
        accept: ['8/33', '1/3 × 8/11', '1/3 * 8/11'],
        hint: 'Multiply 4/12 by 8/11.',
        why: 'P(red then blue) = (4/12) × (8/11) = 32/132 = 8/33.'
      },
      misconception: 'maths-mixed-problem',
      reteach: 'Break mixed probability questions into two stages. First extract the counts or probabilities from the ratio, fraction or algebra. Then use a tree diagram: multiply along a branch, add paths, and use the updated total if items are not replaced.',
      teachBack: [
        'Use ratio or algebra to find the exact counts or probabilities before applying probability rules.',
        'Multiply along tree branches and add separate paths for "either" outcomes.',
        'Without replacement changes the total and favourable count on the next branch.',
        'Check the answer is between 0 and 1 and branches add to 1.'
      ],
      terms: [
        ['multi-stage problem', 'A probability problem that needs another topic such as ratio or algebra before the probability step.'],
        ['conditional step', 'A later branch whose probability depends on what happened earlier.'],
        ['weighted total', 'A total probability found by adding the probabilities of all separate ways an event can happen.'],
        ['consistency check', 'Checking branch probabilities sum to 1 and final probability is between 0 and 1.']
      ],
      facts: [
        ['A bag has red and blue counters in the ratio 1 : 3 with 16 counters in total. How many are red?', '4', 'The ratio has 1 + 3 = 4 parts, so one part is 16 ÷ 4 = 4; red is 4.', 'Divide the total by the number of ratio parts.'],
        ['Two independent spins each have probability p of winning, and P(both win) = 0.25. What is p?', '0.5', 'p² = 0.25, so p = 0.5.', 'Take the square root of 0.25.'],
        ['Events A and B are mutually exclusive with P(A) = 0.3 and P(B) = 0.2. What is P(A or B)?', '0.5', 'Mutually exclusive means they cannot both happen, so add: 0.3 + 0.2 = 0.5.', 'Add the probabilities when there is no overlap.'],
        ['A code uses two independent letters chosen from A, B, C with repeats allowed. How many possible codes are there?', '9', '3 choices for each position gives 3 × 3 = 9 codes.', 'Multiply the choices for each letter.']
      ],
      calcs: [
        ['A bag has red and blue counters in the ratio 1 : 2 with 12 counters in total. Two counters are taken without replacement. What is P(red then blue)? Give your answer as a decimal to 3 decimal places.', 8 / 33, 'Red = 4, blue = 8, total 12. P(red then blue) = (4/12) × (8/11) = 32/132 = 8/33 ≈ 0.242.', 0.001, '8/33', 'First find 4 red and 8 blue; after a red is removed there are 8 blue out of 11.'],
        ['In a class, 60% of students walk and the rest cycle. 25% of walkers and 10% of cyclists are late. What is the probability a randomly chosen student is late? Give your answer as a decimal.', 0.19, 'P(walk and late) = 0.6 × 0.25 = 0.15. P(cycle and late) = 0.4 × 0.10 = 0.04. Total = 0.19.', 0.0001, '0.19', 'Find each group separately and add the late probabilities.']
      ],
      choice: [
        'A bag has 3 red and 5 blue counters. Two counters are taken without replacement. What is P(both the same colour)?',
        ['15/32', '13/28', '1/4', '15/64'],
        1,
        'P(RR) = (3/8) × (2/7) = 6/56. P(BB) = (5/8) × (4/7) = 20/56. Total = 26/56 = 13/28. Notice the second denominator is 7, not 8.',
        'Work out RR and BB separately with a total of 7 on the second pick, then add.'
      ],
      written: {
        p: 'A game has two independent rounds. The probability of winning each round is p. The probability of winning both rounds is 0.36. Find p, and then find the probability of winning exactly one round.',
        kp: [
          ['p² = 0.36 or P(both) = p × p', ['p^2 = 0.36', 'p² = 0.36', '0.36', 'p × p', 'p x p']],
          ['p = 0.6', ['0.6', '3/5']],
          ['P(exactly one) = 2 × 0.6 × 0.4 = 0.48', ['2 × 0.6 × 0.4', '2 * 0.6 * 0.4', '0.6 × 0.4 + 0.4 × 0.6', '0.24 + 0.24', '0.48']]
        ],
        min: 3,
        model: 'For independent rounds, P(both win) = p × p = p². So p² = 0.36 and p = 0.6 (since probability is positive). The probability of losing is 1 − 0.6 = 0.4. Exactly one win can be win-lose or lose-win: 0.6 × 0.4 + 0.4 × 0.6 = 0.24 + 0.24 = 0.48.',
        w: 'Take the positive square root for p, then add the two orders for exactly one win.',
        h: 'Exactly one win has two paths: WL or LW.'
      }
    }
  ];
});
