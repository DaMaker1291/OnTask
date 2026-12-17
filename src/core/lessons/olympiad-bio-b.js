/* OnTask Olympiad Track lessons: British Informatics Olympiad (BIO) / IOI — Part B (greedy, DP, graphs, problem solving). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./kit'));
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory(root.OnTaskLessonKit);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (K) {
  'use strict';
  const { typed, numeric, choice, written, lesson } = K;
  return [
    lesson({
      id: 'bio-greedy-intervals', title: 'Greedy: interval scheduling and exchange argument', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-greedy-dp', unitTitle: 'Greedy and dynamic programming', topicKey: 'interval scheduling', estimatedMin: 14,
      keywords: ['greedy', 'interval scheduling', 'exchange argument', 'activity selection', 'bio', 'olympiad'],
      summary: 'Choose the largest set of non-overlapping intervals by always taking the earliest finishing compatible interval, and prove it with an exchange argument.',
      glossary: [
        { term: 'greedy algorithm', definition: 'An algorithm that makes the choice that looks best at each step and never changes it later.' },
        { term: 'compatible intervals', definition: 'Two intervals are compatible when one ends no later than the other starts, so they do not overlap in time.' },
        { term: 'exchange argument', definition: 'A proof that replaces the first greedy choice in any optimal solution without making that solution worse.' }
      ,
        { term: "optimal solution", definition: "A valid solution with the best possible value, such as the largest number of compatible intervals." },
        { term: "sorting", definition: "Arranging items in order, here by finishing time, so a greedy scan can run in one pass." },
        { term: "O(n log n)", definition: "A running time that grows roughly in proportion to n times the logarithm of n, typical when sorting dominates." }],
      steps: [
        ['Choosing by earliest finish time',
          'Given intervals, we want as many non-overlapping intervals as possible. Sort the intervals by finishing time. Repeatedly take the next interval whose start time is at least the finish time of the last interval you took. Choosing the earliest finish leaves the most room for later intervals. For intervals [1,4], [2,3], [3,5], [4,7] the sorted finish order is [2,3], [1,4], [3,5], [4,7], so we take [2,3], then [3,5], then [4,7].',
          'Intervals [1,4], [2,3], [3,5], [4,7]: sort by finish time. Take [2,3] (finish 3). Next start at least 3 is [3,5] (finish 5). Next start at least 5 is [4,7] (finish 7). The greedy set has 3 intervals.',
          numeric('For intervals [1,4], [2,3], [3,5], [4,7], how many intervals does the earliest-finish greedy algorithm choose?', 3, { tolerance: 0.001, why: 'It takes [2,3], [3,5] and [4,7], which are three compatible intervals.', reteach: 'Sort by end time, take the first one, then jump to the first interval that starts at or after the end you just reached.', hint: 'Trace the finish times and count every interval you accept.' })],
        ['Why the greedy choice is safe',
          'Let I be the interval with the earliest finish time. Take any optimal set S of compatible intervals. If S already contains I, we are done. Otherwise S contains some interval J that overlaps I, or starts after I ends earlier in the sorted order. Since I finishes no later than J, replacing J by I cannot clash with any interval that starts after J finishes. So there is an optimal set containing I. Repeating this exchange argument proves the greedy algorithm is optimal.',
          'If an optimal solution uses interval J = [1,4] and the earliest-finishing interval is I = [2,3], replace J with I. Every interval that started at or after 4 also starts after I ends, so the replacement is still compatible with all the later intervals.',
          choice('In the exchange argument for earliest-finish interval scheduling, why can the earliest-finishing interval replace the first interval in an optimal solution?', ['It finishes no later, so it cannot clash with later intervals', 'It starts earliest, so it is always shortest', 'It has the largest number of overlaps'], 0, 'Replacing the first chosen interval with one that finishes earlier leaves at least as much time for the remaining intervals.', 'Focus on the end time: later intervals must start after the chosen interval ends.', 'Think about which end time frees the most time for the rest.')],
        ['Tracing the greedy loop',
          'In code, sort by right endpoint, set lastEnd = -infinity and count = 0. For each interval [start, end], if start >= lastEnd, accept it and set lastEnd = end. This loop is O(n log n) because sorting dominates and the scan is linear. A common mistake is to sort by start time, which fails on [1,10], [2,3], [3,4]: starting with [1,10] would leave no room for the other two.',
          'Intervals [1,10], [2,3], [3,4] sorted by finish: [2,3], [3,4], [1,10]. Scan accepts [2,3] then [3,4]; [1,10] starts at 1 < 4 so it is skipped. Answer 2. Sorting by start would accept [1,10] first and give 1.',
          typed('Sorting intervals [1,10], [2,3], [3,4] by start time gives 1 chosen interval, but sorting by finish time gives 2. Enter the end time of the last interval accepted by the greedy scan.', ['4'], 'The greedy scan accepts [2,3] and then [3,4], so the last accepted end time is 4.', 'List the intervals in finish-time order: [2,3], [3,4], [1,10].', 'The second accepted interval ends at 4.')]
      ],
      recap: ['Sort by finish time then scan, accepting any interval that starts at or after the last accepted end.', 'The exchange argument replaces the first interval of an optimal solution with the earliest-finishing interval.', 'The running time is O(n log n) because sorting is the slowest part.'],
      final: numeric('Five intervals are [1,3], [2,5], [4,6], [5,8], [7,9]. Run the earliest-finish greedy algorithm. How many intervals are accepted?', 3, { tolerance: 0.001, why: 'Sorted by finish: [1,3], [2,5], [4,6], [5,8], [7,9]. Accept [1,3], then [4,6] (4 >= 3), then [7,9] (7 >= 6). Total 3.', reteach: 'Write the end times in order: 3, 5, 6, 8, 9. Keep a lastEnd value and accept the next interval whose start is at least lastEnd.', hint: 'Do not choose by start time. Follow the finishing times and update lastEnd after each acceptance.' })
    }),
    lesson({
      id: 'bio-greedy-coins', title: 'Greedy: sorting and classic greedy tasks', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-greedy-dp', unitTitle: 'Greedy and dynamic programming', topicKey: 'greedy coin change', estimatedMin: 13,
      keywords: ['greedy', 'coin change', 'sorting', 'exchange argument', 'bio', 'olympiad'],
      summary: 'Use sorting and the largest-first greedy rule for coin change, recognise when greedy works, and spot when a greedy choice fails.',
      glossary: [
        { term: 'canonical coin system', definition: 'A coin system where the greedy largest-first algorithm always uses the fewest coins for every amount.' },
        { term: 'greedy choice property', definition: 'The property that a locally best choice can always be part of some globally optimal solution.' }
      ,
        { term: "coin change", definition: "The problem of making a target amount with the fewest coins from a given set." },
        { term: "descending order", definition: "Largest value first, the order greedy coin change scans." },
        { term: "dynamic programming", definition: "A method that stores answers to subproblems; needed for coin systems where greedy fails." },
        { term: "counterexample", definition: "A single case that proves a general claim is false." }],
      steps: [
        ['Largest coin first',
          'For a coin system such as 1, 2, 5, 10, 20, 50, greedy takes as many of the largest coin as possible, then moves to the next coin. To make 43 pence: take 20 (left 23), take 20 (left 3), take 2 (left 1), take 1 (left 0). That is four coins. This is fast, O(number of coin types), because the coin list is fixed and sorted once.',
          'Amount 28 with coins 20, 10, 5, 2, 1: 20 leaves 8; 5 leaves 3; 2 leaves 1; 1 leaves 0. Four coins are used.',
          numeric('Using coins 20, 10, 5, 2, 1 with the largest-first greedy rule, what is the minimum number of coins needed to make 43?', 4, { tolerance: 0.001, why: '43 = 20 + 20 + 2 + 1, which uses 4 coins.', reteach: 'Subtract the largest coin that does not exceed the amount, then repeat on the remainder. Count every coin you subtract.', hint: 'Start with two 20s and then make the remaining 3.' })],
        ['Sorting first makes the rule easy',
          'When the coins are given in arbitrary order, sort them in descending order first. Then one pass with integer division works: take amount / coin of each coin, add that count, and replace amount by amount % coin. Greedy is not always optimal for every coin system. With coins 1, 3 and 4, making 6 by greedy gives 4 + 1 + 1 (3 coins), while the optimal answer is 3 + 3 (2 coins). That is why the exchange argument matters: it must actually hold for the coin system.',
          'Coins [1, 3, 4], amount 6. Descending greedy: 4 (left 2), then 1 (left 1), then 1 (left 0): 3 coins. Try two 3s: 2 coins. Here greedy is wrong.',
          choice('Which coin system is a counterexample to greedy being optimal?', ['Coins 1, 3, 4; amount 6', 'Coins 1, 2, 5; amount 6', 'Coins 1, 5, 10; amount 10'], 0, 'Greedy picks 4 + 1 + 1 for 6, but 3 + 3 uses only two coins.', 'Look for an amount where taking the largest coin leaves a remainder that is expensive to make.', 'Try making 6 with coins 1, 3 and 4.')],
        ['Counting coins in code',
          'For a canonical system, sort descending and loop: count += amount / coin; amount %= coin. The answer for 99 with UK coins 50, 20, 10, 5, 2, 1 is 50 + 20 + 20 + 5 + 2 + 2 = 6 coins. Remember that greedy coin change with arbitrary coin sets needs care: if the system is not canonical, use dynamic programming instead.',
          'Amount 99 with [50, 20, 10, 5, 2, 1]: 50 leaves 49; 20 leaves 29; 20 leaves 9; 5 leaves 4; 2 leaves 2; 2 leaves 0. Six coins.',
          numeric('Using UK coins 50, 20, 10, 5, 2, 1 with greedy largest-first, how many coins make 99?', 6, { tolerance: 0.001, why: '99 = 50 + 20 + 20 + 5 + 2 + 2, six coins.', reteach: 'Subtract 50, then as many 20s as fit, then 5, then 2s and 1s.', hint: 'After 50 and two 20s, only 9 remains.' })]
      ],
      recap: ['Greedy takes the largest coin that fits, then repeats on the remainder.', 'Greedy coin change is fast and correct for canonical systems such as 1, 2, 5, 10, 20, 50, 100.', 'For arbitrary coin systems, greedy can fail: coins 1, 3, 4 on amount 6 needs 3 coins greedily but 2 optimally.'],
      final: numeric('Amount 78 with coins 50, 20, 10, 5, 2, 1. Using greedy largest-first, how many coins are used?', 5, { tolerance: 0.001, why: '78 = 50 + 20 + 5 + 2 + 1, so five coins are used.', reteach: 'Subtract 50, then 20, then 5, then 2, then 1 and count each subtraction.', hint: 'The remainder after 50 and 20 is 8.' })
    }),
    lesson({
      id: 'bio-dp-intro', title: 'Dynamic programming: states and transitions', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-greedy-dp', unitTitle: 'Greedy and dynamic programming', topicKey: 'dynamic programming introduction', estimatedMin: 15,
      keywords: ['dynamic programming', 'state', 'transition', 'memoisation', 'fibonacci', 'staircase', 'bio', 'olympiad'],
      summary: 'Turn a recursive problem into dynamic programming by naming the state, writing a transition, and storing each answer once.',
      glossary: [
        { term: 'state', definition: 'The set of values that describes a subproblem, such as dp[i] = number of ways to reach position i.' },
        { term: 'transition', definition: 'The rule that computes a state from smaller states, such as dp[i] = dp[i-1] + dp[i-2].' },
        { term: 'memoisation', definition: 'Caching the result of a recursive function for each state so it is computed only once.' }
      ,
        { term: "recurrence", definition: "An equation that defines a value using smaller values of the same kind." },
        { term: "base case", definition: "A small input whose answer is known directly and stops the recursion." },
        { term: "bottom-up", definition: "Filling a DP table with loops from small states to large states." },
        { term: "exponential time", definition: "Running time that grows like 2^n, too slow for large n." }],
      steps: [
        ['From recursion to states',
          'A staircase has n steps. You may climb 1 or 2 steps at a time. Let f(n) be the number of ways to reach the top. The last move is either a 1-step from n-1 or a 2-step from n-2, so f(n) = f(n-1) + f(n-2), with base cases f(0) = 1 and f(1) = 1. Naming f(n) as the state and the sum as the transition is the heart of dynamic programming. Plain recursion recomputes f(n-2) many times and takes exponential time; storing each f(i) makes it O(n).',
          'Compute f(0)=1, f(1)=1, f(2)=2, f(3)=3, f(4)=5, f(5)=8. The sequence is 1, 1, 2, 3, 5, 8, 13, ... so f(5) = 8.',
          numeric('How many ways are there to climb a staircase of 5 steps using moves of 1 or 2 steps?', 8, { tolerance: 0.001, why: 'f(0)=1, f(1)=1, f(2)=2, f(3)=3, f(4)=5, f(5)=8.', reteach: 'Write the first few values and add the previous two each time.', hint: 'Add the number of ways for 3 steps and 4 steps.' })],
        ['Base cases and order',
          'Every DP needs base cases that are correct and a fill order where each state is computed after the states it depends on. For the staircase, fill an array dp from 0 up to n: dp[0] = 1, and if n >= 1, dp[1] = 1; for i from 2 to n, dp[i] = dp[i-1] + dp[i-2]. An empty staircase has one way: do nothing. Setting dp[0] = 0 would make the recurrence wrong for small cases.',
          'For n = 2: dp[2] = dp[1] + dp[0] = 1 + 1 = 2. The two ways are 1+1 and 2.',
          choice('For the staircase recurrence dp[i] = dp[i-1] + dp[i-2], what is the correct base case for dp[0]?', ['1, because there is one way to climb zero steps: do nothing', '0, because you have not moved', '2, because you can move 1 or 2 steps'], 0, 'The empty climb has one valid sequence: the empty sequence. Using 1 makes dp[2] = 1 + 1 = 2 correct.', 'Think of the choice sequence. For zero steps, there is one empty sequence.', 'If dp[0] were 0 then dp[2] would be 1, but there are two ways: 1+1 and 2.')],
        ['Memoisation versus bottom-up',
          'Top-down DP writes a recursive function and caches results in an array, returning the cache when a state repeats. Bottom-up DP fills the table with loops. Both run in O(number of states) time here, but top-down only visits states it needs, while bottom-up is usually faster and avoids recursion depth limits. On n = 30, the answer counts fit in a normal integer; for much larger n, counts grow exponentially and need big integers or modular arithmetic.',
          'A top-down function ways(n): if n <= 1 return 1; if memo[n] is set return memo[n]; memo[n] = ways(n-1) + ways(n-2); return memo[n]. Each n is evaluated once.',
          numeric('Using the staircase recurrence, what is f(6) when f(0)=1, f(1)=1 and f(n)=f(n-1)+f(n-2)?', 13, { tolerance: 0.001, why: 'Sequence: 1, 1, 2, 3, 5, 8, 13, so f(6)=13.', reteach: 'Continue the sequence one term past f(5)=8 by adding f(5) and f(4).', hint: 'Add the values for 4 steps and 5 steps.' })]
      ],
      recap: ['Name the state and write how it depends on smaller states.', 'Set base cases correctly and fill states in dependency order.', 'Memoisation or bottom-up avoids repeated work, turning exponential recursion into O(n).'],
      final: numeric('A staircase allows moves of 1, 2 or 3 steps. Let g(n) be the number of ways to climb n steps with g(0)=1. What is g(4)?', 7, { tolerance: 0.001, why: 'g(0)=1, g(1)=1, g(2)=2, g(3)=4 (111,12,21,3), g(4)=g(3)+g(2)+g(1)=4+2+1=7.', reteach: 'List ways for small n, or use g(n)=g(n-1)+g(n-2)+g(n-3) with g(0)=1.', hint: 'Use the recurrence g(n)=g(n-1)+g(n-2)+g(n-3).' })
    }),
    lesson({
      id: 'bio-dp-knapsack', title: 'Knapsack and subset DP', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-greedy-dp', unitTitle: 'Greedy and dynamic programming', topicKey: 'knapsack problem', estimatedMin: 16,
      keywords: ['knapsack', 'dp', 'subset', '0/1 knapsack', 'bio', 'olympiad'],
      summary: 'Solve the 0/1 knapsack problem with a capacity-by-item DP table and understand why greedy can fail with weights and values.',
      glossary: [
        { term: '0/1 knapsack', definition: 'Choose a subset of items, each used at most once, with total weight at most the capacity, to maximise total value.' },
        { term: 'capacity state', definition: 'dp[i][c] = best value using the first i items with total weight at most c.' }
      ,
        { term: "unbounded knapsack", definition: "A variant where each item type can be used any number of times." },
        { term: "pseudopolynomial", definition: "A running time like O(nC) that depends on the numeric value of the capacity, not just its bit length." },
        { term: "reconstruction", definition: "Recovering which items were chosen from the DP table." },
        { term: "ratio", definition: "Value divided by weight, used by a greedy heuristic that can fail for 0/1 knapsack." }],
      steps: [
        ['Defining the DP table',
          'For items with weights w_i and values v_i and capacity C, let dp[i][c] be the best value using the first i items with capacity c. For item i, either skip it (dp[i-1][c]) or take it when w_i <= c (v_i + dp[i-1][c - w_i]). Take the maximum of the two. The answer is dp[n][C]. This is pseudopolynomial O(nC) time, which is fine when C is small, as in many BIO subtasks.',
          'Items (weight 2, value 3), (3, 4), (4, 5), capacity 5. Options: take item 1 and 2 (weight 5, value 7), or item 3 alone (value 5). Best value is 7.',
          numeric('Items (weight 2, value 3), (weight 3, value 4), (weight 4, value 5), capacity 5. What is the maximum total value?', 7, { tolerance: 0.001, why: 'Taking the first two items uses weight 2+3=5 and gives value 3+4=7, better than item 3 alone (5).', reteach: 'List subsets with total weight at most 5 and add their values.', hint: 'Two lighter items fit together exactly at the capacity.' })],
        ['Why greedy by value or ratio can fail',
          'Greedy by highest value might pick one heavy item and miss two lighter items. Greedy by value/weight ratio can also fail for 0/1 knapsack because items cannot be split. For example, capacity 10 with items (weight 6, value 12), (weight 5, value 9), (weight 5, value 9): ratio order picks the weight 6 item (ratio 2) and then cannot fit either weight 5 item, giving 12. The optimal choice is the two weight 5 items, giving 18. DP considers all capacities and avoids this trap.',
          'Capacity 10, items A(6,12), B(5,9), C(5,9). Greedy by value/weight picks A (ratio 2.0), then B and C do not fit, value 12. Optimal B+C has weight 10, value 18.',
          choice('Why does greedy by value/weight ratio fail on 0/1 knapsack in the example with A(6,12), B(5,9), C(5,9) and capacity 10?', ['After choosing A, neither B nor C fits, so greedy stops at 12 while B+C gives 18', 'B and C have a higher ratio than A', 'The capacity is larger than the sum of all weights'], 0, 'A has the best ratio 2.0, but taking it leaves capacity 4, so the two weight 5 items cannot both fit. DP finds B+C = 18.', 'Check the remaining capacity after the greedy pick and compare with the best combination of other items.', 'A uses 6 of the 10 capacity; what is left for B and C?')],
        ['Subset DP and reconstruction',
          'A boolean DP can also answer reachability: reachable[c] is true if some subset has total weight c. Iterate items and capacities downwards in 1D: for c from C down to w_i: dp[c] = max(dp[c], dp[c - w_i] + v_i). Going downwards ensures each item is used at most once; going upwards would allow an item to be reused, which is unbounded knapsack. To reconstruct which items were chosen, store a choice table or run the recurrence backwards.',
          'One-dimensional array of length C+1 starting at 0. For item (2,3) and capacity 5: update c from 5 down to 2. Then item (3,4): update c from 5 down to 3. dp[5] becomes max(3, dp[2]+4) = 7.',
          typed('In 1D 0/1 knapsack, should the capacity loop run upwards or downwards so each item is used at most once? Enter UP or DOWN.', ['DOWN'], 'Updating downwards means dp[c - w] still holds the value before the current item is considered, so the item cannot be picked twice.', 'Think about what happens if you update small capacities first: the current item could be added again at a larger capacity.', 'Read dp[c - w]. If it was already updated for this item, the item would be counted twice.')]
      ],
      recap: ['dp[i][c] is the best value using the first i items with capacity c.', 'Transition: skip the item or take it plus dp[i-1][c-w_i] when it fits.', 'Use downward capacity loops in 1D 0/1 knapsack to avoid reusing an item.'],
      final: numeric('Items (w=2, v=3), (w=3, v=4), (w=4, v=5), (w=5, v=6), capacity 6. What is the maximum value?', 8, { tolerance: 0.001, why: 'Options: items 1+3 weight 2+4=6 value 3+5=8; items 2+1 weight 5 value 7; item 4 alone 6; item 2+3 weight 7 too heavy. Best is 8.', reteach: 'Try every pair whose weights add to at most 6 and compare values.', hint: 'Check the 2 kg item together with the 4 kg item.' })
    }),
    lesson({
      id: 'bio-dp-grid', title: 'Grid DP and paths', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-greedy-dp', unitTitle: 'Greedy and dynamic programming', topicKey: 'grid dynamic programming', estimatedMin: 14,
      keywords: ['grid dp', 'paths', 'obstacles', 'combinatorics', 'bio', 'olympiad'],
      summary: 'Count monotone grid paths with obstacles using dp[r][c] = dp[r-1][c] + dp[r][c-1].',
      glossary: [
        { term: 'monotone path', definition: 'A path that only moves right or down from the top-left cell to the bottom-right cell.' },
        { term: 'obstacle cell', definition: 'A blocked cell that no valid path may visit; its DP value is set to zero.' }
      ,
        { term: "rolling array", definition: "Keeping only the previous row of a DP table to save memory." },
        { term: "binomial coefficient", definition: "The number C(n, k) of ways to choose k positions out of n, used for unobstructed grid paths." },
        { term: "Manhattan distance", definition: "The number of right/down grid steps between two cells without obstacles." },
        { term: "64-bit integer", definition: "An integer type that can hold values up to about 9 times 10^18." }],
      steps: [
        ['Counting paths one cell at a time',
          'In an R by C grid, a monotone path moves only right or down. The number of paths to cell (r, c) equals the number from above plus the number from the left: dp[r][c] = dp[r-1][c] + dp[r][c-1]. Base cases: dp[0][0] = 1, and cells with no valid predecessor keep 0. In a 3 by 4 grid (3 rows, 4 columns), the bottom-right value is C(5, 2) = 10.',
          'A 2 by 3 grid (2 rows, 3 columns): fill row 0 with 1,1,1; row 1 with 1,2,3. The bottom-right cell has 3 paths: RRD, RDR, DRR.',
          numeric('How many monotone paths (only right and down) go from the top-left to the bottom-right of a 3-row by 4-column grid with no obstacles?', 10, { tolerance: 0.001, why: 'There are 5 moves in total, 2 down and 3 right, so C(5,2)=10.', reteach: 'Fill the grid adding the cell above and the cell to the left, starting with 1 in the top-left corner.', hint: 'Use binomial coefficients: choose which 2 of the 5 moves are down moves.' })],
        ['Blocked cells: set the value to zero',
          'If a cell is blocked, set dp[r][c] = 0 regardless of its neighbours. In a 3 by 3 grid with the centre cell (row 1, column 1) blocked, there are 6 total monotone paths without obstacles, and 4 of them pass through the centre, leaving 2 valid paths. Starting cell blocked means answer 0; destination blocked also means 0.',
          '3x3 grid with centre blocked. Two valid paths: Right, Right, Down, Down and Down, Down, Right, Right. All other monotone paths step on the centre.',
          numeric('In a 3 by 3 grid, the centre cell is blocked. How many monotone paths remain from top-left to bottom-right?', 2, { tolerance: 0.001, why: 'There are 6 paths in total; 4 pass through the centre, so 2 remain.', reteach: 'Sketch the grid and draw paths around the blocked centre along the top/right edge or the left/bottom edge.', hint: 'Only the paths that stay on the outer edge avoid the centre.' })],
        ['Sizes, values and reconstruction',
          'The DP takes O(RC) time and O(RC) memory, or O(C) memory with a rolling row because each row only needs the previous row. Answers can be large: for a 10 by 10 grid they are C(18, 9) = 48620. Use 64-bit integers or big integers for larger grids. For weighted shortest paths on a grid, replace the sum with a minimum of the neighbours plus the cell cost; for blocked cells use infinity instead of zero.',
          'Rolling-row update for each cell: cur[c] = cur[c-1] + prev[c]. For a 3x3 grid the rows become [1,1,1], [1,2,3], [1,3,6], and the final answer is 6.',
          choice('In grid path counting, what value should dp[r][c] be when cell (r, c) is blocked?', ['0', '1', 'The sum of its neighbours'], 0, 'No path can end at a blocked cell, so its number of paths is 0.', 'Can any valid path visit a blocked cell? If not, the count for ending there must be zero.', 'Blocked cells are forbidden, so no path may enter them.')]
      ],
      recap: ['dp[r][c] = dp[r-1][c] + dp[r][c-1] for open cells.', 'Blocked cells have DP value 0.', 'Rolling arrays save memory, and large grid counts may need 64-bit or big integers.'],
      final: numeric('A 3-row by 4-column grid has one blocked cell at row 1, column 1 (zero-indexed from the top-left). How many monotone paths remain from top-left to bottom-right?', 4, { tolerance: 0.001, why: 'Total paths = C(5,2)=10. Paths through (1,1): 2 ways to reach it and 3 ways from it to (2,3), so 6 paths pass through it. 10 - 6 = 4.', reteach: 'Use the grid DP: fill each cell as the sum of the cell above and the cell left, with the blocked cell equal to 0.', hint: 'Compute dp row by row, setting the blocked cell to zero.' })
    }),
    lesson({
      id: 'bio-dp-lis', title: 'Longest increasing subsequence and sequence DP', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-greedy-dp', unitTitle: 'Greedy and dynamic programming', topicKey: 'longest increasing subsequence', estimatedMin: 15,
      keywords: ['lis', 'longest increasing subsequence', 'patience sorting', 'dp', 'bio', 'olympiad'],
      summary: 'Find the length of the longest strictly increasing subsequence with O(n^2) DP or O(n log n) tails and binary search.',
      glossary: [
        { term: 'subsequence', definition: 'A sequence obtained by deleting zero or more elements without changing the order of the remaining elements.' },
        { term: 'tails array', definition: 'tails[k] is the smallest possible ending value of an increasing subsequence of length k+1 found so far.' }
      ,
        { term: "strictly increasing", definition: "Each next element is greater than the previous one; equal values are not allowed." },
        { term: "lower_bound", definition: "Binary search for the first position whose value is greater than or equal to x." },
        { term: "binary search", definition: "Searching a sorted array by halving the range each step in O(log n)." },
        { term: "Dilworth style", definition: "A connection between increasing subsequences and partitioning into decreasing subsequences." }],
      steps: [
        ['O(n^2) DP definition',
          'Let dp[i] be the longest increasing subsequence that ends at position i. Then dp[i] = 1 + max(dp[j]) over j < i with a[j] < a[i], or 1 if no such j exists. The answer is max(dp[i]). This is O(n^2) time and O(n) memory, which passes subtasks with n up to a few thousand. Strictly increasing means equal values cannot extend a subsequence.',
          'Sequence [3, 1, 4, 1, 5, 9, 2, 6]. dp values: 3->1, 1->1, 4->2, 1->1, 5->3, 9->4, 2->2, 6->4. The answer is 4.',
          numeric('For the sequence [3, 1, 4, 1, 5, 9, 2, 6], what is the length of the longest strictly increasing subsequence?', 4, { tolerance: 0.001, why: 'For example 3, 4, 5, 9 has length 4; no longer increasing subsequence exists.', reteach: 'For each position, write the best length ending there by looking at smaller earlier values.', hint: 'Try building 3, 4, 5, 9 or 1, 2, 6.' })],
        ['O(n log n) patience sorting',
          'Maintain an array tails where tails[k] is the smallest ending value of an increasing subsequence of length k+1. For each value x, find the first tails position that is greater than or equal to x (lower_bound) and replace it with x. If x is larger than every tail, append it. The length of tails is the LIS length. Binary search takes O(log n) per element. Keeping the smallest endpoint never hurts future extensions. For strictly increasing, replace at lower_bound (>= x); for non-decreasing, use upper_bound (> x).',
          'Sequence [3,1,4,1,5,9,2,6]. tails evolves: [3] -> [1] -> [1,4] -> [1,4] (replace 1) -> [1,4,5] -> [1,4,5,9] -> [1,2,5,9] -> [1,2,5,6]. Length 4.',
          numeric('After processing sequence [3, 1, 4, 1, 5, 9, 2, 6] with the O(n log n) tails method (lower_bound), what is the sum of the final tails values?', 14, { tolerance: 0.001, why: 'Final tails = [1, 2, 5, 6], sum = 14.', reteach: 'Trace tails step by step; for each x replace the first value >= x, or append x if none.', hint: 'The final tails array contains four values starting with 1 and ending with 6.' })],
        ['Reconstructing and variants',
          'The tails array gives the length, not necessarily the subsequence itself. To reconstruct, store for each position its predecessor index from the DP, or store the index of the element that last updated each tails slot and walk back. The O(n log n) tails approach is also the basis for the minimum number of increasing subsequences needed to partition an array (Dilworth style patience sorting). For problems with a modified ordering, sort pairs carefully so equal first values are handled in the right direction.',
          'For [10, 9, 2, 5, 3, 7, 101, 18], the LIS length is 4: one is 2, 3, 7, 18. The tails array ends as [2, 3, 7, 18].',
          choice('When using tails for a strictly increasing subsequence, what should you do with x equal to an existing tail value?', ['Replace that tail with x (lower_bound)', 'Append x at the end', 'Ignore x completely'], 0, 'For strictly increasing subsequences, equal values cannot extend, so lower_bound replaces the first tail >= x.', 'Equal values cannot both appear in a strictly increasing subsequence, so x should occupy the same length slot.', 'Use lower_bound (first >= x), not upper_bound.')]
      ],
      recap: ['dp[i] = 1 + max(dp[j]) for j < i and a[j] < a[i]; O(n^2).', 'tails with lower_bound gives LIS length in O(n log n).', 'For strictly increasing use lower_bound; for non-decreasing use upper_bound.'],
      final: numeric('What is the length of the longest strictly increasing subsequence of [10, 9, 2, 5, 3, 7, 101, 18]?', 4, { tolerance: 0.001, why: '2, 3, 7, 18 has length 4, and no length 5 subsequence exists.', reteach: 'Trace the tails array or compute dp[i] for each position.', hint: 'Look for a subsequence starting 2, 3, 7 and then a larger value.' })
    }),
    lesson({
      id: 'bio-graph-dfs-bfs', title: 'DFS, BFS and connected components', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-graphs', unitTitle: 'Graph search and graph algorithms', topicKey: 'dfs bfs', estimatedMin: 14,
      keywords: ['graph', 'dfs', 'bfs', 'connected components', 'queue', 'stack', 'bio', 'olympiad'],
      summary: 'Traverse graphs with DFS and BFS, compute unweighted shortest distances with BFS, and count connected components.',
      glossary: [
        { term: 'adjacency list', definition: 'A list for each vertex of its neighbours, used to store a graph in O(V + E) space.' },
        { term: 'BFS', definition: 'Breadth-first search: explore vertices in order of distance from the start using a queue.' },
        { term: 'DFS', definition: 'Depth-first search: go as far as possible along each branch before backtracking, using recursion or a stack.' }
      ,
        { term: "queue", definition: "A first-in first-out structure used by BFS." },
        { term: "stack", definition: "A last-in first-out structure used by DFS, explicitly or through recursion." },
        { term: "connected component", definition: "A maximal set of vertices where every pair is joined by a path." },
        { term: "O(V + E)", definition: "Linear time in the number of vertices plus edges, the cost of graph traversal." }],
      steps: [
        ['BFS gives shortest unweighted distances',
          'Breadth-first search starts at a source, puts it in a queue with distance 0, and repeatedly removes the front vertex and visits its unvisited neighbours at distance + 1. Because vertices are processed in increasing distance order, the first time a vertex is reached is along a shortest path in an unweighted graph. For the undirected graph with edges A-B, A-C, B-D, C-D, D-E, BFS from A gives distances A=0, B=1, C=1, D=2, E=3.',
          'Queue trace from A: [A]. Pop A, push B and C with distance 1. Pop B, push D with distance 2. Pop C, D already seen. Pop D, push E with distance 3. Pop E. Distance A to E is 3.',
          numeric('In the undirected graph with edges A-B, A-C, B-D, C-D, D-E, what is the shortest path length (number of edges) from A to E?', 3, { tolerance: 0.001, why: 'A to E needs three edges, for example A-B-D-E or A-C-D-E.', reteach: 'Run BFS from A: distance 0 at A, distance 1 at B and C, distance 2 at D, distance 3 at E.', hint: 'Count the edges on A-B-D-E.' })],
        ['DFS visits deep before wide',
          'Depth-first search visits a vertex, then recursively visits each unvisited neighbour before returning. With neighbours sorted alphabetically and edges A-B, A-C, B-D, C-D, D-E, DFS from A visits A, then B, then D, then C, then E. DFS is useful for connected components, cycle detection and topological sorting. It uses O(V) stack space in the worst case, while BFS uses O(V) queue space.',
          'DFS trace from A: visit A; go to B; from B go to D; from D neighbours B, C, E so visit C; C has neighbours A and D already visited; back to D and visit E; back to A and C is already visited. Order: A, B, D, C, E.',
          choice('With neighbours visited in alphabetical order, what is the DFS visit order from A for edges A-B, A-C, B-D, C-D, D-E?', ['A, B, D, C, E', 'A, B, C, D, E', 'A, C, B, D, E'], 0, 'DFS goes A -> B -> D -> C, then backtracks to D and visits E.', 'Follow one branch as far as possible before backtracking. From B the next unvisited neighbour is D.', 'At D, C comes before E alphabetically.')],
        ['Connected components',
          'An undirected graph is connected if every pair of vertices has a path between them. To count connected components, loop over all vertices; whenever an unvisited vertex is found, start a DFS or BFS from it and mark every reachable vertex. Each new search is one component. For a graph on vertices 1 to 6 with edges 1-2, 2-3, 4-5, the components are {1,2,3}, {4,5} and {6}, so there are 3 components. The total time is O(V + E).',
          'Vertices 1..6, edges 1-2, 2-3, 4-5. Start at 1: visit 1,2,3. Next unvisited is 4: visit 4,5. Next unvisited is 6: visit 6. Three components.',
          numeric('How many connected components does the undirected graph on vertices 1..6 with edges 1-2, 2-3, 4-5 have?', 3, { tolerance: 0.001, why: 'The components are {1,2,3}, {4,5} and {6}.', reteach: 'Start a search at each unvisited vertex and mark everything reachable from it.', hint: 'Vertex 6 has no edges, so it forms its own component.' })]
      ],
      recap: ['BFS uses a queue and finds shortest paths in unweighted graphs.', 'DFS uses recursion or a stack and explores one branch fully before backtracking.', 'Count connected components by starting a search from every unvisited vertex.'],
      final: numeric('In the graph with edges A-B, A-C, B-D, C-D, D-E, what is the BFS distance from A to E?', 3, { tolerance: 0.001, why: 'BFS layers are A at 0, B and C at 1, D at 2, E at 3.', reteach: 'Draw the graph and mark each vertex with its distance from A one layer at a time.', hint: 'E is reached from D, and D is two edges from A.' })
    }),
    lesson({
      id: 'bio-graph-grid', title: 'Grid traversal and flood fill', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-graphs', unitTitle: 'Graph search and graph algorithms', topicKey: 'grid flood fill', estimatedMin: 14,
      keywords: ['grid', 'flood fill', 'bfs', 'islands', 'shortest path', 'bio', 'olympiad'],
      summary: 'Treat grid cells as graph vertices, count islands with flood fill, and find shortest grid paths with BFS.',
      glossary: [
        { term: 'flood fill', definition: 'A DFS or BFS that visits every cell connected to a starting cell through cells of the same type.' },
        { term: '4-directional', definition: 'Moving only up, down, left and right between grid cells, not diagonally.' }
      ,
        { term: "island", definition: "A connected component of land cells in a grid." },
        { term: "visited array", definition: "A boolean grid recording which cells have already been processed." },
        { term: "deque", definition: "A double-ended queue used by 0-1 BFS." },
        { term: "weighted grid", definition: "A grid where entering a cell has a cost, so plain BFS is not enough." }],
      steps: [
        ['Counting islands with flood fill',
          'A grid of 0 (water) and 1 (land) cells can be viewed as a graph where each land cell is a vertex joined to its 4-directional land neighbours. An island is a connected component of land cells. Loop over every cell; when an unvisited 1 is found, increase the island count and flood fill from it, marking all reachable land cells as visited. Each cell is visited once, so the time is O(RC).',
          'Grid rows: 110, 110, 001. The top-left block of four 1s is one island; the bottom-right 1 is a second island. Answer 2.',
          numeric('How many 4-directional islands are in the grid rows 110, 110, 001?', 2, { tolerance: 0.001, why: 'The four 1s at the top-left form one connected island and the single 1 at the bottom-right is another.', reteach: 'Mark every 1 reachable up, down, left or right from a starting 1; count each new group.', hint: 'The bottom-right 1 does not touch the top-left block.' })],
        ['Shortest path in a grid with BFS',
          'To find the shortest number of moves from a start cell to a target cell, run BFS over cells. Each move to an open 4-directional neighbour costs 1. BFS explores cells in increasing distance, so the first time the target is removed from the queue gives the shortest distance. For a 4x4 grid with rows 0000, 0110, 0100, 0000, start (0,0) and target (3,3), the Manhattan distance is 6 and a path of length 6 exists along the top and right edges, so the answer is 6.',
          'Grid: 0000 / 0110 / 0100 / 0000. Path (0,0)->(0,1)->(0,2)->(0,3)->(1,3)->(2,3)->(3,3) uses 6 moves. BFS finds distance 6.',
          numeric('In the 4x4 grid with rows 0000, 0110, 0100, 0000, what is the shortest 4-directional path length from (0,0) to (3,3)?', 6, { tolerance: 0.001, why: 'The Manhattan distance is 6 and the path along the top row then down the right column avoids the 1s, so 6 is achievable and minimal.', reteach: 'Run BFS from the start, or check whether a path of the Manhattan length exists without hitting a blocked cell.', hint: 'Go along the top row and then down the right column.' })],
        ['Visited marks and complexity',
          'Always mark a cell as visited when you push it into the queue, not when you pop it; otherwise the same cell can be queued many times. For an R by C grid, BFS and flood fill take O(RC) time and O(RC) memory. If diagonal moves are allowed, use 8 directions instead of 4. If each cell has a cost to enter, BFS no longer works for weighted costs; use Dijkstra or 0-1 BFS when costs are 0 or 1.',
          'For a 4x4 grid with rows 0000, 0010, 0010, 0000, a shortest path from (0,0) to (3,3) goes down the left column and along the bottom row: 6 moves. The blocked column in the middle does not force a detour.',
          choice('When should a grid cell be marked as visited in BFS?', ['When it is added to the queue', 'Only after it is removed from the queue', 'Never, because BFS cannot revisit cells'], 0, 'Marking on insertion prevents the same cell from being queued multiple times by different neighbours.', 'Think about two neighbours that both see the same unvisited cell before it is popped.', 'If you wait until popping, duplicate entries can flood the queue.')]
      ],
      recap: ['Flood fill counts connected regions of grid cells in O(RC).', 'BFS on a grid gives shortest paths when every move costs 1.', 'Mark cells visited when you enqueue them to avoid duplicate work.'],
      final: numeric('In the 4x4 grid with rows 0000, 0010, 0010, 0000, what is the shortest 4-directional path length from (0,0) to (3,3)?', 6, { tolerance: 0.001, why: 'The Manhattan distance is 6 and the path down the left column then along the bottom row avoids the blocked cells, so the shortest length is 6.', reteach: 'Check the Manhattan distance first, then see whether a monotone path avoids the 1s.', hint: 'Go down first, then right along the bottom row.' })
    }),
    lesson({
      id: 'bio-graph-toposort', title: 'Topological sort and DAGs', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-graphs', unitTitle: 'Graph search and graph algorithms', topicKey: 'topological sort', estimatedMin: 15,
      keywords: ['topological sort', 'dag', 'kahn', 'cycle', 'prerequisites', 'bio', 'olympiad'],
      summary: 'Order the vertices of a directed acyclic graph so every edge points forward, detect cycles with Kahn\'s algorithm, and count valid orders.',
      glossary: [
        { term: 'DAG', definition: 'A directed acyclic graph: a directed graph with no directed cycle.' },
        { term: 'indegree', definition: 'The number of edges pointing into a vertex.' },
        { term: 'topological order', definition: 'An ordering of vertices where for every edge u -> v, u appears before v.' }
      ,
        { term: "Kahn algorithm", definition: "A topological sort that repeatedly removes vertices with indegree zero." },
        { term: "source", definition: "A vertex with indegree zero in a directed graph." },
        { term: "sink", definition: "A vertex with outdegree zero in a directed graph." },
        { term: "subset DP", definition: "A DP over bitmasks of vertices, useful for counting topological orders when n is small." }],
      steps: [
        ['Kahn\'s algorithm',
          'Kahn\'s algorithm repeatedly removes a vertex with indegree 0, appends it to the order, and decreases the indegree of its outgoing neighbours. If the order contains all vertices, the graph is a DAG. For edges A->B, A->C, B->D, C->D, D->E, the indegrees are A=0, B=1, C=1, D=2, E=1. Start with A, then B and C become available, then D, then E. One valid topological order is A, B, C, D, E.',
          'Indegrees: A0 B1 C1 D2 E1. Queue [A]. Pop A -> B0, C0. Queue [B,C]. Pop B -> D1. Pop C -> D0. Pop D -> E0. Pop E. Order A B C D E.',
          typed('For edges A->B, A->C, B->D, C->D, D->E, enter one valid topological order as letters with no spaces (for example ABCDE).', ['ABCDE', 'ACBDE'], 'A must come before B and C; B and C must both come before D; D must come before E. Both ABCDE and ACBDE are valid.', 'Start with the only vertex with no incoming edges, then repeatedly take a vertex whose prerequisites are all placed.', 'A has indegree 0. After A, both B and C are free.')],
        ['Detecting a directed cycle',
          'If Kahn\'s algorithm stops before all vertices are output, the remaining vertices contain a directed cycle. For example, with edges 1->2, 2->3, 3->1, every vertex has indegree 1, so the queue starts empty and zero vertices are processed. A cycle means no topological order exists. In code, count how many vertices are popped and compare with n; if count < n, report that a cycle exists.',
          'Edges 1->2, 2->3, 3->1: indegrees are all 1. Queue is empty, processed count is 0, which is less than 3, so a cycle exists.',
          choice('What does Kahn\'s algorithm report if it outputs fewer than n vertices?', ['The graph contains a directed cycle', 'The graph is a tree', 'The graph has a unique topological order'], 0, 'Vertices left with positive indegree are blocked by a cycle, so no topological order exists.', 'If every remaining vertex waits for another remaining vertex, following the edges must eventually repeat a vertex.', 'A DAG always has at least one vertex of indegree 0 at every stage.')],
        ['Counting topological orders',
          'Some BIO problems ask how many valid topological orders exist, often for small n. One method is subset DP: dp[mask] = number of ways to order the vertices in mask, adding a vertex whose prerequisites are already in mask. For small graphs you can also count by casework. For edges A->C, B->C, B->D, the constraints are A before C, B before C and B before D. If A is first, B must be second, then C and D in either order (2 ways). If B is first, the remaining A, C, D only need A before C (3 ways). Total 5.',
          'Edges A->C, B->C, B->D. Valid orders: A B C D, A B D C, B A C D, B A D C, B D A C. Count 5.',
          numeric('How many valid topological orders does the DAG with edges A->C, B->C, B->D have?', 5, { tolerance: 0.001, why: 'Case A first gives 2 orders; case B first gives 3 orders; total 5.', reteach: 'Split on which of A or B comes first, then count the orders of the remaining vertices that respect the edges.', hint: 'If A is first, B must be next. If B is first, only A before C matters.' })]
      ],
      recap: ['Kahn\'s algorithm repeatedly removes indegree-0 vertices and detects cycles when fewer than n vertices are output.', 'A topological order places every vertex before all vertices it points to.', 'Subset DP or casework can count topological orders for small DAGs.'],
      final: numeric('How many valid topological orders does the DAG with edges A->B, A->C, B->D, C->E, D->E have?', 3, { tolerance: 0.001, why: 'A must be first and E must be last. The middle three B, C, D only need B before D, giving 3 orders: B C D, B D C, C B D.', reteach: 'Find vertices that must be first and last, then count the orders of the remaining vertices that respect B before D.', hint: 'A is the only source and E is the only sink. Count arrangements of B, C, D with B before D.' })
    }),
    lesson({
      id: 'bio-graph-shortest', title: 'Dijkstra and 0-1 BFS', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-graphs', unitTitle: 'Graph search and graph algorithms', topicKey: 'dijkstra shortest path', estimatedMin: 16,
      keywords: ['dijkstra', 'shortest path', '0-1 bfs', 'priority queue', 'weighted graph', 'bio', 'olympiad'],
      summary: 'Find shortest paths in weighted graphs with Dijkstra\'s algorithm and use 0-1 BFS when edge weights are only 0 or 1.',
      glossary: [
        { term: 'Dijkstra\'s algorithm', definition: 'A shortest-path algorithm for graphs with non-negative edge weights that repeatedly settles the closest unsettled vertex.' },
        { term: '0-1 BFS', definition: 'A deque-based shortest-path algorithm for graphs whose edge weights are only 0 or 1.' }
      ,
        { term: "priority queue", definition: "A structure that returns the smallest key first, often implemented with a heap." },
        { term: "relaxation", definition: "Updating dist[v] to dist[u] + w when a shorter route is found." },
        { term: "Bellman-Ford", definition: "A shortest-path algorithm that handles negative edges in O(VE)." },
        { term: "Floyd-Warshall", definition: "An O(V^3) algorithm for all-pairs shortest paths." }],
      steps: [
        ['Dijkstra by hand',
          'Dijkstra keeps a distance array, initially infinity except the source at 0, and a priority queue of (distance, vertex). Repeatedly pop the smallest tentative distance; if it is already settled, skip it. Otherwise relax every outgoing edge: if dist[u] + w < dist[v], update dist[v]. With non-negative weights, once a vertex is popped its distance is final. For undirected edges A-B 4, A-C 1, C-B 2, C-D 5, B-D 1, D-E 3, the distances from A are A=0, C=1, B=3, D=4, E=7.',
          'Start A=0. Relax B=4, C=1. Pop C(1): B becomes 3, D becomes 6. Pop B(3): D becomes 4. Pop D(4): E becomes 7. Pop E(7). Distances: A0 C1 B3 D4 E7.',
          numeric('For undirected edges A-B 4, A-C 1, C-B 2, C-D 5, B-D 1, D-E 3, what is the shortest distance from A to E?', 7, { tolerance: 0.001, why: 'A-C-B-D-E has length 1+2+1+3=7, and no shorter route exists.', reteach: 'Run Dijkstra from A, updating each neighbour whenever a shorter route is found.', hint: 'The best route goes A -> C -> B -> D -> E.' })],
        ['0-1 BFS with a deque',
          'When every edge weight is 0 or 1, use a deque instead of a priority queue. Pop the front vertex u; for each edge u->v with weight w, if dist[u] + w < dist[v], update dist[v]. If w is 0, push v to the front; if w is 1, push v to the back. This keeps the deque ordered by distance and runs in O(V + E). For edges A-B(0), A-C(1), B-C(0), the shortest distance from A to C is 0 via A->B->C.',
          'Start A=0. Relax B with weight 0: dist[B]=0, push front. Relax C with weight 1: dist[C]=1, push back. Pop B(0): edge B-C weight 0 gives dist[C]=0, push front. Pop C(0). Final dist[C]=0.',
          numeric('In a 0-1 weighted graph with edges A-B(0), A-C(1), B-C(0), what is the shortest distance from A to C?', 0, { tolerance: 0.001, why: 'The path A->B->C uses two weight-0 edges, so its total weight is 0.', reteach: 'Add the edge weights along A->B->C: 0 + 0 = 0.', hint: 'Zero-weight edges cost nothing.' })],
        ['Limits and negative weights',
          'Dijkstra fails if any edge has a negative weight, because a vertex settled early could later be reached more cheaply through a negative edge. For graphs with negative edges and no negative cycles, use Bellman-Ford in O(VE). For all-pairs shortest paths on small graphs, Floyd-Warshall runs in O(V^3). In BIO tasks, check the constraints: dense small graphs may suit Floyd-Warshall, while sparse large graphs with non-negative weights need Dijkstra with a priority queue in O((V + E) log V).',
          'A graph with edge A-B 2 and B-C -5: Dijkstra settles B at 2, then C at -3; but if a negative edge later reduced B, C would need updating. Bellman-Ford relaxes all edges V-1 times and handles this.',
          choice('Which condition is required for Dijkstra\'s algorithm to be correct?', ['All edge weights must be non-negative', 'All edge weights must be 0 or 1', 'The graph must be a tree'], 0, 'Dijkstra relies on settled distances never decreasing later, which holds when all edge weights are non-negative.', 'Think about what happens if a later edge can reduce the distance to a vertex already popped.', 'Negative edges can create a cheaper route to an already-settled vertex.')]
      ],
      recap: ['Dijkstra settles the closest unsettled vertex and relaxes its edges; it needs non-negative weights.', '0-1 BFS uses a deque: push weight-0 neighbours to the front and weight-1 neighbours to the back.', 'Use Bellman-Ford for negative edges and Floyd-Warshall for small all-pairs problems.'],
      final: numeric('For undirected edges A-B 2, A-C 5, B-C 1, B-D 4, C-D 2, D-E 3, what is the shortest distance from A to E?', 8, { tolerance: 0.001, why: 'A-B-C-D-E has length 2+1+2+3=8. Other routes are longer: A-B-D-E=9, A-C-D-E=10.', reteach: 'Run Dijkstra from A and compare all routes to E.', hint: 'Try A -> B -> C -> D -> E.' })
    }),
    lesson({
      id: 'bio-graph-mst', title: 'Minimum spanning trees: Kruskal and Prim', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-graphs', unitTitle: 'Graph search and graph algorithms', topicKey: 'minimum spanning tree', estimatedMin: 14,
      keywords: ['mst', 'kruskal', 'prim', 'union find', 'spanning tree', 'bio', 'olympiad'],
      summary: 'Build a minimum spanning tree with Kruskal\'s sorted-edge algorithm or Prim\'s growing-tree algorithm, and use the cut property to justify both.',
      glossary: [
        { term: 'spanning tree', definition: 'A subset of edges that connects all vertices of a connected graph with no cycles.' },
        { term: 'cut property', definition: 'The cheapest edge crossing any cut of the vertices belongs to some minimum spanning tree.' }
      ,
        { term: "union-find", definition: "A data structure that tracks connected components and supports fast union and find." },
        { term: "cycle property", definition: "The heaviest edge on any cycle cannot belong to the minimum spanning tree." },
        { term: "dense graph", definition: "A graph with many edges, often stored as an adjacency matrix." },
        { term: "sparse graph", definition: "A graph with relatively few edges, often stored as adjacency lists." }],
      steps: [
        ['Kruskal: sort edges and skip cycles',
          'Kruskal sorts all edges by weight and adds each edge if it does not create a cycle, using a disjoint-set union structure to test connectivity. For 4 vertices A, B, C, D with edges BC 1, AB 2, AC 3, BD 4, CD 5: take BC (1), take AB (2), skip AC (3) because A and C are already connected, take BD (4), skip CD (5). The tree has 3 edges and total weight 1+2+4=7.',
          'Sorted edges: BC1, AB2, AC3, BD4, CD5. Accept BC, AB; reject AC (cycle A-B-C); accept BD; reject CD. Total 7.',
          numeric('For 4 vertices with edges BC 1, AB 2, AC 3, BD 4, CD 5, what is the total weight of a minimum spanning tree?', 7, { tolerance: 0.001, why: 'Kruskal accepts BC (1), AB (2) and BD (4), giving 7.', reteach: 'Sort the edges by weight and add each one that joins two different components.', hint: 'Take the three cheapest edges that do not form a cycle.' })],
        ['Prim: grow one tree',
          'Prim starts from any vertex and repeatedly adds the cheapest edge that connects the current tree to a vertex outside it. Starting from A on the same graph: cheapest edge from A is AB (2); from {A,B} the cheapest edge leaving is BC (1); from {A,B,C} the cheapest edge leaving is BD (4). Total 7. Prim is useful for dense graphs with an adjacency matrix in O(V^2), while Kruskal is O(E log E) and suits sparse graphs.',
          'Start A. Add AB(2). Tree {A,B}. Cheapest crossing edge is BC(1). Tree {A,B,C}. Cheapest crossing edge is BD(4). Tree {A,B,C,D}. Total 7.',
          choice('Which edge does Prim\'s algorithm choose first when starting from vertex A in the graph with edges BC 1, AB 2, AC 3, BD 4, CD 5?', ['AB (weight 2)', 'BC (weight 1)', 'AC (weight 3)'], 0, 'Prim can only use edges leaving the current tree, which starts as {A}. The cheapest edge from A is AB with weight 2.', 'Prim grows from the start vertex, so the first edge must touch A.', 'BC is cheaper but neither endpoint is A yet.')],
        ['MST facts and cycle property',
          'A spanning tree on n vertices always has exactly n-1 edges. If all edge weights are distinct, the minimum spanning tree is unique. The cycle property says the heaviest edge on any cycle cannot be in the MST. Kruskal\'s cycle check is usually implemented with union-find: find the roots of the two endpoints; if they differ, union them and add the edge. With path compression and union by size, each check is almost constant time.',
          'For 5 vertices with edges AB 1, BC 2, CD 3, DE 4, AC 5, BD 6, Kruskal accepts AB, BC, CD, DE for total 10 and 4 edges. Edge AC is skipped because A and C are already connected.',
          numeric('For 5 vertices with edges AB 1, BC 2, CD 3, DE 4, AC 5, BD 6, what is the total weight of the minimum spanning tree?', 10, { tolerance: 0.001, why: 'The MST uses AB(1), BC(2), CD(3), DE(4), total 10.', reteach: 'Sort the edges and accept the four cheapest edges that do not make a cycle.', hint: 'The four cheapest edges already connect all five vertices.' })]
      ],
      recap: ['Kruskal sorts edges and adds each edge that joins two different components.', 'Prim grows a tree from one vertex by repeatedly adding the cheapest crossing edge.', 'An MST on n vertices has n-1 edges; union-find makes Kruskal fast.'],
      final: numeric('For 4 vertices with edges AB 2, AC 3, BC 1, BD 4, CD 5, what is the total weight of the minimum spanning tree?', 7, { tolerance: 0.001, why: 'Kruskal accepts BC(1), AB(2), BD(4), total 7.', reteach: 'Sort edges by weight and add the cheapest edges that do not create a cycle.', hint: 'BC, AB and BD connect all four vertices.' })
    }),
    lesson({
      id: 'bio-graph-trees-lca', title: 'Trees, binary lifting and LCA basics', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-graphs', unitTitle: 'Graph search and graph algorithms', topicKey: 'lowest common ancestor', estimatedMin: 15,
      keywords: ['tree', 'lca', 'binary lifting', 'ancestor', 'depth', 'bio', 'olympiad'],
      summary: 'Root a tree, compute depths and parents, and answer lowest common ancestor and distance queries with binary lifting.',
      glossary: [
        { term: 'rooted tree', definition: 'A tree with one chosen root vertex, giving every other vertex a unique parent and a depth.' },
        { term: 'LCA', definition: 'Lowest common ancestor: the deepest vertex that is an ancestor of both given vertices.' },
        { term: 'binary lifting', definition: 'Precomputing up[k][v], the 2^k-th ancestor of v, so ancestor jumps take O(log n).' }
      ,
        { term: "ancestor", definition: "A vertex on the path from a node up to the root." },
        { term: "sibling", definition: "Two vertices with the same parent." },
        { term: "up table", definition: "The binary lifting table where up[k][v] is the 2^k-th ancestor of v." },
        { term: "root", definition: "The top vertex of a rooted tree, with depth 0." }],
      steps: [
        ['Parents and depths',
          'Root the tree at vertex 1. The depth of the root is 0, and each child has depth parent + 1. For the tree with root 1, children 2 and 3; 2 has children 4 and 5; 3 has child 6; 5 has children 7 and 8: depths are 1:0, 2:1, 3:1, 4:2, 5:2, 6:2, 7:3, 8:3. A DFS or BFS from the root fills parent[v] and depth[v] in O(n).',
          'Root 1 -> children 2,3. 2 -> 4,5. 3 -> 6. 5 -> 7,8. Depth of 7 is 3: 1 -> 2 -> 5 -> 7.',
          numeric('In the rooted tree where 1 has children 2 and 3; 2 has children 4 and 5; 3 has child 6; 5 has children 7 and 8, what is the depth of vertex 7 (root depth 0)?', 3, { tolerance: 0.001, why: 'Path from root: 1 -> 2 -> 5 -> 7, which has 3 edges.', reteach: 'Count the edges on the path from the root to the vertex.', hint: 'Follow parents upward from 7 to 1 and count the steps.' })],
        ['Finding the LCA by climbing',
          'The lowest common ancestor of u and v is the deepest vertex that is an ancestor of both. A simple method: bring the deeper vertex up until both have the same depth, then move both up together until they meet. For the same tree, LCA(7,8) = 5 because both have parent 5. LCA(4,7) = 2 because 4 is under 2 and 7 is under 2. LCA(7,6) = 1 because their paths meet only at the root.',
          'LCA(7,8): depths both 3, parents both 5, so LCA is 5. LCA(4,7): depth 4 is 2, depth 7 is 3; lift 7 to 5 (depth 2), then 4 and 5 have parent 2, so LCA is 2.',
          numeric('In the tree from the previous step, what is the LCA of vertices 7 and 8?', 5, { tolerance: 0.001, why: 'Both 7 and 8 have parent 5, so 5 is their lowest common ancestor.', reteach: 'List the ancestors of 7 (5, 2, 1) and of 8 (5, 2, 1); the deepest shared one is the LCA.', hint: '7 and 8 are siblings.' })],
        ['Binary lifting and distances',
          'Binary lifting stores up[k][v], the 2^k-th ancestor of v. up[0][v] is the parent, and up[k][v] = up[k-1][up[k-1][v]]. To find the LCA, lift the deeper vertex by the depth difference using binary bits, then if the vertices differ, lift both from the largest k down when their 2^k ancestors differ. Each query takes O(log n) after O(n log n) preprocessing. The distance between u and v in edges is depth[u] + depth[v] - 2 * depth[LCA(u,v)]. For vertices 8 and 6: LCA is 1, so distance = 3 + 2 - 0 = 5.',
          'Distance(8,6): depth 8 = 3, depth 6 = 2, LCA(8,6) = 1 with depth 0. Distance = 3 + 2 - 2*0 = 5.',
          numeric('In the same tree, what is the distance in edges between vertices 8 and 6?', 5, { tolerance: 0.001, why: 'LCA(8,6)=1, depth(8)=3, depth(6)=2, so distance = 3+2-2*0 = 5.', reteach: 'Find the LCA, then add the depths and subtract twice the LCA depth.', hint: 'The path goes 8 -> 5 -> 2 -> 1 -> 3 -> 6.' })]
      ],
      recap: ['Root the tree to get parent and depth for every vertex.', 'The LCA is the deepest shared ancestor; climb deeper vertices first, then both together.', 'Binary lifting answers LCA and distance queries in O(log n) after O(n log n) preprocessing.'],
      final: numeric('In the tree where 1 has children 2 and 3; 2 has children 4 and 5; 3 has child 6; 5 has children 7 and 8, what is the distance in edges between vertices 7 and 4?', 3, { tolerance: 0.001, why: 'LCA(7,4)=2, depth(7)=3, depth(4)=2, so distance = 3+2-2*1 = 3.', reteach: 'Find the path 7 -> 5 -> 2 -> 4 and count its edges.', hint: 'The path goes up from 7 to 2 and then down to 4.' })
    }),
    lesson({
      id: 'bio-prob-parsing', title: 'Parsing input and formatting output', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-problems', unitTitle: 'BIO-style problem solving', topicKey: 'input parsing', estimatedMin: 12,
      keywords: ['input', 'output', 'parsing', 'stdin', 'bio', 'olympiad'],
      summary: 'Read tokens safely from standard input in Python and C++, handle whitespace and line breaks, and print exact output.',
      glossary: [
        { term: 'token', definition: 'A whitespace-separated piece of input, such as a number or a word.' },
        { term: 'standard input', definition: 'The input stream (stdin) from which a competitive programming program reads its test data.' }
      ,
        { term: "whitespace", definition: "Spaces, tabs and newlines that separate tokens in input." },
        { term: "sys.stdin.read", definition: "A Python call that reads all of standard input as one string." },
        { term: "fast I/O", definition: "Techniques such as disabling C++ stream synchronisation to speed up input and output." },
        { term: "trailing newline", definition: "A newline at the end of output; usually harmless, but output must not contain extra words." }],
      steps: [
        ['Reading all tokens',
          'BIO-style input often has a count on the first line and then values spread over one or more lines. The safest approach is to read all whitespace-separated tokens. In Python use data = sys.stdin.read().split(); in C++ use while (cin >> x) or cin >> n followed by a loop. This ignores line breaks and extra spaces. For input 3 on the first line and 10 20 30 on the second, the tokens are 3, 10, 20, 30 and the sum of the three values is 60.',
          'Python: import sys; data = list(map(int, sys.stdin.read().split())); n = data[0]; print(sum(data[1:1+n])). For input 3 / 10 20 30, n=3 and the sum is 60.',
          numeric('Input is two lines: 3 then 10 20 30. What is the sum of the three values?', 60, { tolerance: 0.001, why: '10 + 20 + 30 = 60.', reteach: 'Read the first token as the count n, then add the next n tokens.', hint: 'Add the three numbers on the second line.' })],
        ['Whitespace and line breaks',
          'Do not assume all values are on one line. A test file may split values across lines or have trailing spaces. Reading token by token handles this automatically. For input 4 on the first line, then 2 5 on the second line, then 1 3 on the third line, the four values are 2, 5, 1, 3 and their sum is 11. In Python, sys.stdin.read().split() returns strings, so convert with int() or map(int, ...). In C++, cin >> x skips whitespace for you.',
          'Input: 4 / 2 5 / 1 3. Tokens after the count: 2, 5, 1, 3. Sum = 2 + 5 + 1 + 3 = 11.',
          numeric('Input is 4 on the first line, 2 5 on the second line, and 1 3 on the third line. What is the sum of the four values?', 11, { tolerance: 0.001, why: '2 + 5 + 1 + 3 = 11.', reteach: 'Read every token after the first one and add them.', hint: 'Add 2, 5, 1 and 3.' })],
        ['Exact output format',
          'Output must match the statement exactly: one answer per line, no extra prompts or labels. Use print(ans) in Python and cout << ans << "\n"; in C++. Avoid printing things like "The answer is" because the checker compares tokens or lines. If the problem asks for each answer on its own line, print inside the loop. For large outputs, build a list of strings and join with newlines, or use fast I/O in C++ (ios::sync_with_stdio(false); cin.tie(nullptr);).',
          'If there are three queries with answers 4, 7 and 2, print three lines: 4, 7, 2. Do not print "Answer: 4".',
          choice('What is the safest way to read n numbers that may be split across several lines?', ['Read whitespace-separated tokens until n numbers are read', 'Read exactly one line and assume it has all n numbers', 'Read only the first line and ignore the rest'], 0, 'Token-based input ignores line breaks and extra spaces, so it works for any layout.', 'Think about what happens if the input has the numbers on two lines.', 'Line breaks are just whitespace between tokens.')]
      ],
      recap: ['Read all whitespace-separated tokens so line breaks do not break your parser.', 'Convert tokens to integers or keep them as strings as needed.', 'Print only the required answers, one per line when asked.'],
      final: numeric('Input is 5 on the first line and 1 2 3 4 5 on the second line. What is the sum of the five values?', 15, { tolerance: 0.001, why: '1 + 2 + 3 + 4 + 5 = 15.', reteach: 'Read the count 5, then add the next five tokens.', hint: 'Add 1 through 5.' })
    }),
    lesson({
      id: 'bio-prob-strings', title: 'String problems and palindromes', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-problems', unitTitle: 'BIO-style problem solving', topicKey: 'string algorithms', estimatedMin: 14,
      keywords: ['strings', 'palindrome', 'anagram', 'two pointers', 'bio', 'olympiad'],
      summary: 'Use two pointers and character counts to solve palindrome and anagram problems efficiently.',
      glossary: [
        { term: 'palindrome', definition: 'A string that reads the same forwards and backwards, such as level or racecar.' },
        { term: 'anagram', definition: 'Two strings are anagrams if one can be rearranged to form the other, so their character counts match.' }
      ,
        { term: "two pointers", definition: "Using one index from each end or two moving indices to scan a string or array." },
        { term: "character frequency", definition: "How many times each character appears in a string." },
        { term: "expand around centre", definition: "Trying each character and each gap as the middle of a palindrome." },
        { term: "substring", definition: "A contiguous part of a string." }],
      steps: [
        ['Checking a palindrome with two pointers',
          'A string is a palindrome if it reads the same forwards and backwards. Put one pointer at the left end and one at the right end. While left < right, compare the characters; if they differ, it is not a palindrome; otherwise move left forward and right backward. This takes O(n) time and O(1) extra space. For example, level is a palindrome, while algorithm is not.',
          'Check racecar: compare r/r, a/a, c/c, then the middle e. All match, so it is a palindrome. Check abca: a/a match, then b vs c differ, so not a palindrome.',
          choice('Which of these strings is a palindrome?', ['level', 'algorithm', 'queue'], 0, 'level reads the same forwards and backwards; the others do not.', 'Compare the first and last letters, then move inwards.', 'Try reading each word backwards.')],
        ['Longest palindromic substring',
          'To find the longest palindromic substring, expand around each centre. A palindrome has either one centre character (odd length) or a gap between two characters (even length). For each centre, expand while the characters on both sides match, and record the best length. There are 2n-1 centres and each expansion takes O(n) in the worst case, giving O(n^2) time, which is fine for n up to a few thousand. For babad, the longest palindromic substrings are bab and aba, both length 3.',
          'babad: centre at index 1 (a) expands to bab length 3; centre at index 2 (b) expands to aba length 3. No longer palindrome exists, so answer 3.',
          numeric('What is the length of the longest palindromic substring of babad?', 3, { tolerance: 0.001, why: 'bab and aba both have length 3, and no palindrome of length 4 or 5 exists.', reteach: 'Try each centre and expand outwards while the characters match.', hint: 'Look at the middle three characters: aba and bab.' })],
        ['Anagrams and character counts',
          'Two strings are anagrams if they contain the same characters with the same frequencies. Count characters in an array of size 26 for lowercase letters, or use a hash map for general characters. Increment counts for the first string and decrement for the second; all counts must end at zero. This is O(n) time. For example, listen and silent are anagrams because both have e, i, l, n, s, t once each.',
          'listen and silent: sorted letters of both are eilnst, so they are anagrams. listen and listing differ in the last letters, so they are not.',
          choice('Which pair of words are anagrams?', ['listen and silent', 'listen and listing', 'level and lever'], 0, 'listen and silent both have the letters e, i, l, n, s, t once each.', 'Count the letters in each word or sort both words and compare.', 'Check whether both words use exactly the same letters.')]
      ],
      recap: ['Two pointers check a palindrome in O(n) time and O(1) space.', 'Expand around each of the 2n-1 centres to find the longest palindromic substring in O(n^2).', 'Two strings are anagrams when their character counts are equal.'],
      final: numeric('What is the length of the longest palindromic substring of forgeeksskeegfor?', 10, { tolerance: 0.001, why: 'The substring geeksskeeg is a palindrome of length 10, and no longer palindrome exists.', reteach: 'Expand around the middle ss and count the matching characters on both sides.', hint: 'Look at the central double s and expand outwards.' })
    }),
    lesson({
      id: 'bio-prob-simulation', title: 'Simulation and state machines', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-problems', unitTitle: 'BIO-style problem solving', topicKey: 'simulation', estimatedMin: 13,
      keywords: ['simulation', 'state machine', 'modulo', 'cycle detection', 'bio', 'olympiad'],
      summary: 'Simulate processes step by step with explicit state, handle boundaries and simultaneous updates, and use cycles to skip huge step counts.',
      glossary: [
        { term: 'state', definition: 'All the information needed to describe the system at one moment, such as a robot position or a traffic light colour.' },
        { term: 'cycle detection', definition: 'Finding a repeated state so the simulation can jump ahead by whole cycles instead of stepping one at a time.' }
      ,
        { term: "boundary check", definition: "Testing whether a move would leave the allowed range before applying it." },
        { term: "modulo", definition: "The remainder operation, used to wrap states around a cycle." },
        { term: "cellular automaton", definition: "A grid of cells updated simultaneously by a local rule." },
        { term: "state transition", definition: "The rule that maps the current state and an input to the next state." }],
      steps: [
        ['Simulating a bounded robot',
          'A robot moves on integer positions from 0 to 5. It starts at 2. Command R adds 1 unless it is already at 5; command L subtracts 1 unless it is already at 0. Simulate one command at a time and update the position. For commands R, R, R, L, L, L, L: positions are 3, 4, 5, 4, 3, 2, 1, so the final position is 1. Always apply the boundary check before moving.',
          'Start 2. R -> 3; R -> 4; R -> 5; L -> 4; L -> 3; L -> 2; L -> 1. Final position 1.',
          numeric('A robot starts at 2 on positions 0 to 5. Commands R,R,R,L,L,L,L move +1 for R and -1 for L, ignoring moves past 0 or 5. What is the final position?', 1, { tolerance: 0.001, why: 'Positions: 2 -> 3 -> 4 -> 5 -> 4 -> 3 -> 2 -> 1. Final position 1.', reteach: 'Write the position after every command, checking the boundary at 0 and 5 each time.', hint: 'There are three R moves and four L moves; the third R stops at 5.' })],
        ['Modulo state machines',
          'A traffic light has four states: 0 red, 1 red and amber, 2 green, 3 amber. Each step moves to (state + 1) % 4. Starting at 0, after 1 step it is 1, after 2 steps 2, after 3 steps 3, after 4 steps back to 0. After 7 steps, 7 % 4 = 3, so the state is amber. Using modulo avoids writing a long chain of if statements and makes the cycle length explicit.',
          'State 0 after 7 transitions: 7 mod 4 = 3, which is amber. After 100 transitions: 100 mod 4 = 0, red.',
          numeric('A traffic light cycles 0 -> 1 -> 2 -> 3 -> 0 each step. Starting at state 0, what is the state after 7 steps?', 3, { tolerance: 0.001, why: '7 mod 4 = 3, so the state is 3.', reteach: 'List states for steps 0 to 4 to see the cycle length is 4, then take 7 mod 4.', hint: 'The cycle repeats every 4 steps.' })],
        ['Simultaneous updates and huge step counts',
          'In simulations such as cellular automata or particles moving at once, compute the next state from the old state into a new array, then replace the old state. Updating cells in place can make a cell see changes from the same step. If the number of steps is huge (for example 10^18), detect a repeated state and skip cycles, or find a formula. For small step limits, direct simulation is fine.',
          'In a 1D cellular automaton, if you update cell i before reading cell i+1, the next cell uses a value from the new step instead of the old step. Copying the old row into a new row avoids this bug.',
          choice('Why should simultaneous simulations write into a new array before replacing the old state?', ['So every cell uses only values from the previous step', 'To make the program use less memory', 'Because arrays cannot be changed in place'], 0, 'Writing to a new array keeps all reads from the old step, so updates do not interfere with each other.', 'Think about a cell reading a neighbour that has already been updated in the same step.', 'If you update in place, later cells see a mix of old and new values.')]
      ],
      recap: ['Simulate with an explicit state and check boundaries before every move.', 'Modulo arithmetic handles repeating state machines cleanly.', 'Use a new array for simultaneous updates and detect cycles for huge step counts.'],
      final: numeric('A robot starts at 1 on positions 0 to 4. Commands R,R,R,R,L,L move +1 for R and -1 for L, ignoring moves past 0 or 4. What is the final position?', 2, { tolerance: 0.001, why: 'Positions: 1 -> 2 -> 3 -> 4 -> 4 -> 3 -> 2. Final position 2.', reteach: 'Trace each command and remember the fourth R is blocked at 4.', hint: 'The robot reaches 4 and the next R does nothing.' })
    }),
    lesson({
      id: 'bio-prob-constructive', title: 'Constructive and ad-hoc problems', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-problems', unitTitle: 'BIO-style problem solving', topicKey: 'constructive algorithms', estimatedMin: 14,
      keywords: ['constructive', 'ad-hoc', 'permutation', 'parity', 'bio', 'olympiad'],
      summary: 'Build any valid object that satisfies the constraints, verify your construction, and use parity and small cases to guide it.',
      glossary: [
        { term: 'constructive problem', definition: 'A problem that asks you to output any object satisfying given conditions, rather than a single number.' },
        { term: 'checker', definition: 'A program that verifies whether a submitted output satisfies the problem conditions.' }
      ,
        { term: "permutation", definition: "An ordering of the numbers 1 to n, each used once." },
        { term: "parity", definition: "Whether an integer is even or odd." },
        { term: "edge case", definition: "A small or extreme input that needs special handling." },
        { term: "ad-hoc", definition: "A problem solved by a problem-specific observation rather than a standard algorithm." }],
      steps: [
        ['Building a valid permutation',
          'A constructive task might ask for a permutation of 1..n where no two adjacent numbers differ by 1. For n = 4, try putting the larger half first and the smaller half after: 2, 4, 1, 3. Adjacent differences are 2, 3, 2, none equal to 1, so it is valid. For n = 5, 2, 4, 1, 3, 5 has differences 2, 3, 2, 2, also valid. Always test your construction on small n and check every required condition.',
          'Permutation 2, 4, 1, 3: |2-4|=2, |4-1|=3, |1-3|=2. No adjacent difference is 1, so it is valid.',
          choice('Which permutation of 1..4 has no two adjacent numbers differing by 1?', ['2, 4, 1, 3', '1, 3, 2, 4', '2, 1, 4, 3'], 0, 'In 2,4,1,3 the adjacent differences are 2, 3 and 2. The other options contain adjacent pairs like 3,2 or 2,1 that differ by 1.', 'Check each adjacent pair in every option and look for a difference of 1.', 'Test the pairs one by one: 2-4, 4-1, 1-3.')],
        ['Parity and small cases',
          'Parity often decides whether a construction exists. The sum 1 + 2 + ... + n = n(n+1)/2 is even when n is 0 or 3 modulo 4. For n = 3 the sum is 6, which is even; for n = 2 the sum is 3, which is odd. If a problem asks for a split into two equal-sum groups, the total sum must be even, so n must be 0 or 3 mod 4. Checking small cases first tells you when a construction is possible and suggests the pattern.',
          'n=3: sum 6 even, split {1,2} and {3} both sum 3. n=4: sum 10 even, split {1,4} and {2,3} both sum 5. n=2: sum 3 odd, impossible.',
          numeric('What is the smallest n > 1 for which 1 + 2 + ... + n is even?', 3, { tolerance: 0.001, why: 'n=2 gives 3 (odd); n=3 gives 6 (even).', reteach: 'Compute the sum for n=2, then n=3, and check parity.', hint: 'Try n=2 first: 1+2=3 is odd.' })],
        ['Output any valid answer',
          'When the statement says output any valid construction, the checker verifies your output rather than comparing it to one fixed answer. That means you can choose a simple pattern, but you must satisfy every constraint and print the right format. Do not use randomness that might fail edge cases. Handle small n separately if your pattern needs n >= 4. For example, to choose 4 distinct positive integers summing to 12, 1, 2, 3, 6 works; 1, 2, 4, 6 sums to 13 and is invalid.',
          'Need 4 distinct positive integers summing to 12. Try 1, 2, 3, 6: sum = 12, all distinct, all positive. Valid.',
          choice('Which set of 4 distinct positive integers sums to 12?', ['1, 2, 3, 6', '1, 2, 4, 6', '1, 2, 3, 5'], 0, '1+2+3+6 = 12. The second set sums to 13 and the third to 11.', 'Add the four numbers in each option and check they are distinct.', 'Add 1+2+3+6.')]
      ],
      recap: ['Constructive problems accept any valid output, so verify every condition on your construction.', 'Parity and small cases reveal when a construction exists and suggest a pattern.', 'Handle small n separately and print exactly the required format.'],
      final: numeric('What is the smallest n > 1 for which 1 + 2 + ... + n is even?', 3, { tolerance: 0.001, why: 'n=2 gives 3 (odd); n=3 gives 6 (even).', reteach: 'Compute the sum for n=2, then n=3, and check parity.', hint: 'Try n=2 first: 1+2=3 is odd.' })
    }),
    lesson({
      id: 'bio-prob-ioi', title: 'IOI-style subtasks and partial marks', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-problems', unitTitle: 'BIO-style problem solving', topicKey: 'subtasks and partial marks', estimatedMin: 13,
      keywords: ['subtasks', 'partial marks', 'ioi', 'constraints', 'complexity', 'bio', 'olympiad'],
      summary: 'Read constraints and subtask tables, choose an algorithm that scores as many subtasks as possible, and plan partial marks under time pressure.',
      glossary: [
        { term: 'subtask', definition: 'A group of test cases with extra restrictions and its own share of the total points.' },
        { term: 'partial marks', definition: 'Points earned for passing some subtasks even when the full solution is not finished.' }
      ,
        { term: "constraint", definition: "A limit on the input size or values, such as n <= 200000." },
        { term: "time limit", definition: "The maximum running time allowed for a submission." },
        { term: "brute force", definition: "Trying all possibilities, often correct but slow." },
        { term: "full solution", definition: "An algorithm that passes every subtask and earns all points." }],
      steps: [
        ['Reading a subtask table',
          'Olympiad programming tasks often split points into subtasks. Suppose a problem has n up to 200000, with subtasks: n <= 20 worth 20 points, n <= 2000 worth 30 points, and n <= 200000 worth 50 points. An O(n^2) solution passes the first two subtasks (20 + 30 = 50 points) but times out on the largest. An O(n log n) solution passes all three for 100 points. Always read the constraints and subtask table before coding.',
          'O(n^2) on n <= 2000 is about 4 million operations, which is fast enough. On n = 200000 it is 40 billion operations, far too slow. So O(n^2) scores 50 of 100 here.',
          numeric('Subtasks are n<=20 worth 20 points, n<=2000 worth 30 points, and n<=200000 worth 50 points. How many points does an O(n^2) solution score?', 50, { tolerance: 0.001, why: 'O(n^2) passes the first two subtasks (20 + 30 = 50) but not the largest.', reteach: 'Compare n^2 operations with the limits: 2000^2 is fine, 200000^2 is too slow.', hint: 'It passes the first two subtasks and fails the third.' })],
        ['Choosing the right complexity',
          'As a rough guide, about 10^8 simple operations fit in one second in C++ and somewhat fewer in Python. For n = 200000, O(n^2) is too slow, O(n log n) is comfortable, and O(n) is even better. For n <= 20, exponential brute force over subsets (2^20 is about one million) may pass. Match the algorithm to the subtask limits: brute force for small subtasks, a better DP or data structure for medium, and the full algorithm for the largest.',
          'n <= 20: try all subsets (2^20 ~ 10^6) for a small subtask. n <= 2000: O(n^2) ~ 4*10^6 is fine. n <= 200000: need O(n log n) or O(n).',
          choice('For n up to 200000, which complexity is most likely to pass the largest subtask within a typical time limit?', ['O(n log n)', 'O(n^2)', 'O(2^n)'], 0, 'n log n for 200000 is a few million operations; n^2 is 40 billion and 2^n is impossible.', 'Estimate the operation count for each option at n = 200000.', 'Only one of these grows slowly enough for 200000.')],
        ['Scoring strategy in a contest',
          'Do not chase full marks on one problem and leave others untouched. Read all problems, solve the easiest subtasks first, and submit early to bank points. A brute force that passes small subtasks is valuable. Keep a correct slow solution as a fallback while you work on the fast one. Test edge cases such as n = 1, all equal values, and maximum values. In the IOI, each contest day has three problems over five hours; in BIO Round 1 you have three programming problems in a three-hour paper.',
          'Subtasks worth 10, 20, 30 and 40 points. An O(n^2) solution passes the first three (n <= 20, 200, 2000) and fails the largest, scoring 10+20+30 = 60 points.',
          numeric('Subtasks are worth 10, 20, 30 and 40 points. An O(n^2) solution passes the first three subtasks and fails the last. How many points does it score?', 60, { tolerance: 0.001, why: '10 + 20 + 30 = 60 points.', reteach: 'Add the points of the subtasks that the solution passes.', hint: 'Add the first three subtask values.' })]
      ],
      recap: ['Read the subtask table and match your algorithm to each constraint limit.', 'O(n^2) is fine for n up to a few thousand but too slow for n = 200000.', 'Bank partial marks with correct slow solutions before optimising.'],
      final: numeric('Subtasks are worth 10, 20, 30 and 40 points. An O(n^2) solution passes the first three subtasks and fails the last. How many points does it score?', 60, { tolerance: 0.001, why: '10 + 20 + 30 = 60 points.', reteach: 'Add the points of the subtasks that the solution passes.', hint: 'Add the first three subtask values.' })
    }),
    lesson({
      id: 'bio-prob-mock', title: 'BIO-style timed problem walkthrough', subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio',
      unit: 'bio-problems', unitTitle: 'BIO-style problem solving', topicKey: 'maximum subarray', estimatedMin: 16,
      keywords: ['kadane', 'maximum subarray', 'bio', 'walkthrough', 'dynamic programming', 'olympiad'],
      summary: 'Walk through a complete BIO-style problem: maximum sum of a non-empty contiguous subarray, from brute force to Kadane\'s O(n) algorithm in Python and C++.',
      glossary: [
        { term: 'subarray', definition: 'A contiguous block of elements from an array, for example positions 2 to 4.' },
        { term: 'Kadane\'s algorithm', definition: 'A linear-time dynamic programming algorithm for the maximum sum of a non-empty contiguous subarray.' }
      ,
        { term: "contiguous", definition: "Next to each other with no gaps, as in a subarray." },
        { term: "running sum", definition: "A sum maintained as you scan through the array." },
        { term: "long long", definition: "A C++ 64-bit integer type used to avoid overflow." },
        { term: "all-negative case", definition: "An input where every number is negative, so the best non-empty subarray is the largest single element." }],
      steps: [
        ['Understanding the problem and brute force',
          'Problem: given n integers a[0..n-1], find the maximum sum of a non-empty contiguous subarray. Input: first line n, second line n integers. Output: one integer, the maximum sum. For [-2, 1, -3, 4, -1, 2, 1, -5, 4], the best subarray is [4, -1, 2, 1] with sum 6. A brute force tries every start and end in O(n^2), which is fine for small subtasks but too slow for n = 200000.',
          'Array [-2, 1, -3, 4, -1, 2, 1, -5, 4]. Subarray from index 3 to 6 is [4, -1, 2, 1], sum 6. No subarray has a larger sum.',
          numeric('For the array [-2, 1, -3, 4, -1, 2, 1, -5, 4], what is the maximum sum of a non-empty contiguous subarray?', 6, { tolerance: 0.001, why: 'The subarray [4, -1, 2, 1] has sum 6, which is the maximum.', reteach: 'Try starting at the 4 and keep adding while the running sum stays high.', hint: 'The best block starts at 4 and ends at the 1 before -5.' })],
        ['Kadane\'s algorithm',
          'Kadane\'s algorithm keeps two values: cur, the best sum of a subarray ending at the current position, and best, the best sum seen anywhere so far. For each x, set cur = max(x, cur + x), then best = max(best, cur). Starting with cur = best = a[0] handles negative arrays correctly. This is O(n) time and O(1) extra space. For [-1, 4, -2, 3, -1, 2], the best subarray is [4, -2, 3, -1, 2] with sum 6.',
          'Trace [-1, 4, -2, 3, -1, 2]: cur/best start -1/-1. x=4: cur=4, best=4. x=-2: cur=2, best=4. x=3: cur=5, best=5. x=-1: cur=4, best=5. x=2: cur=6, best=6. Answer 6.',
          numeric('Using Kadane\'s algorithm, what is the maximum subarray sum of [-1, 4, -2, 3, -1, 2]?', 6, { tolerance: 0.001, why: 'The whole array except the first -1 sums to 4-2+3-1+2 = 6.', reteach: 'Trace cur = max(x, cur + x) and best = max(best, cur) for each element.', hint: 'The best block starts at 4 and continues to the end.' })],
        ['Full solution in Python and C++',
          'Python: import sys; data = list(map(int, sys.stdin.read().split())); n = data[0]; a = data[1:1+n]; cur = best = a[0]; for x in a[1:]: cur = max(x, cur + x); best = max(best, cur); print(best). C++: read n, then loop reading x; long long cur, best; initialise with the first value; for each next x, cur = max(x, cur + x); best = max(best, cur); cout << best. Use long long in C++ because sums can exceed 32-bit range. For all-negative arrays such as [-2, -3, -1, -5], the answer is the largest single element, -1.',
          'All-negative array [-2, -3, -1, -5]: cur starts -2, best -2. x=-3: cur=max(-3,-5)=-3, best=-2. x=-1: cur=max(-1,-4)=-1, best=-1. x=-5: cur=max(-5,-6)=-5, best=-1. Answer -1.',
          numeric('What is the maximum sum of a non-empty contiguous subarray of [-2, -3, -1, -5]?', -1, { tolerance: 0.001, why: 'Every subarray has negative sum, so the best is the single element -1.', reteach: 'When all numbers are negative, the best non-empty subarray is the largest single element.', hint: 'Pick the least negative single number.' })]
      ],
      recap: ['Read the input format and identify the exact output required.', 'Kadane\'s algorithm computes cur = max(x, cur + x) and best = max(best, cur) in O(n).', 'Initialise with the first element so all-negative arrays work, and use 64-bit sums in C++.'],
      final: numeric('What is the maximum sum of a non-empty contiguous subarray of [-2, -3, -1, -5]?', -1, { tolerance: 0.001, why: 'Every subarray has negative sum, so the best is the single element -1.', reteach: 'When all numbers are negative, the best non-empty subarray is the largest single element.', hint: 'Pick the least negative single number.' })
    })
  ];
});
