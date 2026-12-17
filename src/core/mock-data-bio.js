/*
 * OnTask Round 8 BIO mock papers. Original British Informatics Olympiad style
 * training papers: short answers, number systems, algorithms, complexity and
 * written explanations marked against key points. Not copied past papers.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskMockData = (root.OnTaskMockData || []).concat(factory());
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'bio-mock-1', track: 'bio', title: 'Number bases and big integers', paperCode: 'BIO Mock Paper 1',
      format: 'BIO round 1 style training paper · 5 problems · short answers and algorithm explanations', durationMin: 60, date: '2027-01-23',
      instructions: 'Give short exact answers for the objective problems. For written problems, explain the algorithm clearly, step by step.',
      questions: [
        {
          id: 'bio-m1-q1', kind: 'objective', marks: 3, topic: 'bio-algorithms', topicTitle: 'Algorithms and complexity', lessonId: 'bio-alg-binary',
          question: { type: 'numeric', prompt: 'What is the binary number 101101 in decimal?', answer: 45, tolerance: 0, unit: '', display: '45', why: '101101₂ = 32 + 0 + 8 + 4 + 0 + 1 = 45.', reteach: 'Label bits from right to left with values 1, 2, 4, 8, 16, 32 and add those with a 1.', hint: 'The place values are 32, 16, 8, 4, 2, 1.' }
        },
        {
          id: 'bio-m1-q2', kind: 'objective', marks: 3, topic: 'bio-programming', topicTitle: 'Programming foundations', lessonId: 'bio-prog-integers',
          question: { type: 'typed', prompt: 'Write the decimal number 255 in hexadecimal, without a 0x prefix (for example 1F).', accept: ['FF', 'ff'], why: '255 = 15 × 16 + 15, and 15 is F in hexadecimal, so 255 is FF.', reteach: 'Divide 255 by 16: quotient 15, remainder 15. Both are the digit F.', hint: 'What is 255 divided by 16, and what is the remainder?' }
        },
        {
          id: 'bio-m1-q3', kind: 'objective', marks: 3, topic: 'bio-algorithms', topicTitle: 'Algorithms and complexity', lessonId: 'bio-alg-bit',
          question: { type: 'numeric', prompt: 'What is the largest integer that fits in an unsigned 8-bit integer?', answer: 255, tolerance: 0, unit: '', display: '255', why: 'An unsigned 8-bit integer has 8 bits, so its largest value is 2^8 − 1 = 256 − 1 = 255.', reteach: 'The largest n-bit unsigned value is 2^n − 1.', hint: 'What is 2^8?' }
        },
        {
          id: 'bio-m1-q4', kind: 'written', marks: 5, topic: 'bio-problems', topicTitle: 'BIO-style problem solving', lessonId: 'bio-prob-ioi',
          prompt: 'Explain how to add two non-negative big integers stored as decimal strings. Describe the algorithm and give its time complexity.',
          keyPoints: [
            { label: 'Stores or reads the digits as strings or arrays', any: ['digits|string|array|character'], marks: 1 },
            { label: 'Adds from the least significant digit (right to left)', any: ['right.?to.?left|least significant|from the right|reverse|end of the string|last digit'], marks: 1 },
            { label: 'Keeps a carry when a column sum is 10 or more', any: ['carry|10 or more|>= ?10|\\b10\\b.{0,25}carry'], marks: 1 },
            { label: 'Handles the final carry as an extra leading digit', any: ['final carry|extra digit|leading (digit|1)|prepend|carry.{0,30}left|remaining carry'], marks: 1 },
            { label: 'Runs in O(n) time (linear in the number of digits)', any: ['o\\(n\\)', 'o\\(max', 'linear|proportional to.{0,20}(number of )?digits'], marks: 1 }
          ],
          model: 'Store each number as a string or array of digits. Start at the right-hand end (least significant digit) of both strings and add the matching digits with a carry that starts at 0. For each column, total = digitA + digitB + carry; write total % 10 as the next result digit and set carry = total // 10. When one string runs out, treat its missing digits as 0. After the leftmost column, if carry is 1, prepend a final 1 to the result. Each digit is processed once, so the time complexity is O(n) where n is the larger number of digits.',
          why: 'Big integers do not fit in a machine word, so you simulate column addition digit by digit.',
          reteach: 'Think of the column addition you do by hand: align the digits on the right, add each column with a carry, then handle any final carry.',
          hint: 'Where do you start adding, and what do you do when a column adds to 10 or more?'
        },
        {
          id: 'bio-m1-q5', kind: 'written', marks: 4, topic: 'bio-algorithms', topicTitle: 'Algorithms and complexity', lessonId: 'bio-alg-complexity',
          prompt: 'What does O(log n) mean? Explain why binary search on a sorted array of n items is O(log n).',
          keyPoints: [
            { label: 'Big-O describes how running time grows as the input size n grows', any: ['grows|growth|how (fast|the time)|upper bound|proportional|increases'], marks: 1 },
            { label: 'log n counts repeated halving (inverse of powers of 2)', any: ['halv|half|power of 2|log.{0,10}2|2\\^'], marks: 1 },
            { label: 'Binary search compares with the middle and discards half the remaining items', any: ['middle|mid', 'discard|throw away|ignore|cut.{0,20}half|half.{0,25}(remain|search|list|array)'], marks: 1 },
            { label: 'Worst case is O(log n) comparisons (about 10 for n = 1024)', any: ['o\\(log\\s*n\\)|o\\(logn\\)', 'at most.{0,20}log', 'log.?2.{0,15}n.{0,20}comparisons', '10.{0,20}(comparisons|steps)|1024.{0,30}10'], marks: 1 }
          ],
          model: 'Big-O describes how the running time grows as the input size n grows. O(log n) means the work grows like the logarithm of n, which is the number of times you can halve n before reaching 1. Binary search compares the target with the middle item of a sorted array. If it is not there, half of the remaining items cannot contain it and are discarded. Each step halves the search range, so the worst case is O(log n) comparisons; for example, an array of 1024 items takes at most 10 comparisons.',
          why: 'Each comparison halves the remaining candidates, so the number of steps is the number of halvings.',
          reteach: 'Start with n items, halve the range at each step, and count how many halvings reach 1.',
          hint: 'How large does the remaining range get after one comparison? After k comparisons?'
        }
      ]
    },
    {
      id: 'bio-mock-2', track: 'bio', title: 'Greedy, modular arithmetic and graphs', paperCode: 'BIO Mock Paper 2',
      format: 'BIO round 1 style training paper · 5 problems · short answers and algorithm explanations', durationMin: 60, date: '2027-02-27',
      instructions: 'Give short exact answers for the objective problems. For written problems, explain the algorithm clearly, step by step.',
      questions: [
        {
          id: 'bio-m2-q1', kind: 'objective', marks: 3, topic: 'bio-algorithms', topicTitle: 'Algorithms and complexity', lessonId: 'bio-alg-number-theory',
          question: { type: 'numeric', prompt: 'Compute 2^10 mod 13.', answer: 10, tolerance: 0, unit: '', display: '10', why: '2^10 = 1024. Since 13 × 78 = 1014, the remainder is 1024 − 1014 = 10.', reteach: 'Square modulo 13 repeatedly: 2^4 = 16 ≡ 3, 2^8 ≡ 9, so 2^10 = 2^8 × 2^2 ≡ 9 × 4 = 36 ≡ 10.', hint: 'Use repeated squaring modulo 13.' }
        },
        {
          id: 'bio-m2-q2', kind: 'objective', marks: 3, topic: 'bio-greedy-dp', topicTitle: 'Greedy and dynamic programming', lessonId: 'bio-greedy-intervals',
          question: { type: 'numeric', prompt: 'Intervals [1,4], [3,5], [6,8] and [7,9] are given. Two intervals conflict if they share any point. What is the maximum number of non-conflicting intervals you can choose?', answer: 2, tolerance: 0, unit: '', display: '2', why: 'The greedy earliest-finish rule picks [1,4], then [6,8]. No third interval is compatible, so the maximum is 2.', reteach: 'Sort by finishing time and always take the next interval that starts after the last chosen one ends.', hint: 'Which interval finishes first? What can you take after it?' }
        },
        {
          id: 'bio-m2-q3', kind: 'objective', marks: 3, topic: 'bio-graphs', topicTitle: 'Graph search and graph algorithms', lessonId: 'bio-graph-dfs-bfs',
          question: { type: 'numeric', prompt: 'How many edges does a tree with 10 vertices have?', answer: 9, tolerance: 0, unit: '', display: '9', why: 'A tree with n vertices has exactly n − 1 edges, so 10 vertices give 9 edges.', reteach: 'A tree is connected with no cycles; each new vertex needs exactly one edge.', hint: 'How many edges does a tree with 4 vertices have?' }
        },
        {
          id: 'bio-m2-q4', kind: 'written', marks: 5, topic: 'bio-graphs', topicTitle: 'Graph search and graph algorithms', lessonId: 'bio-graph-shortest',
          prompt: 'Explain how breadth-first search (BFS) finds the shortest path from a start vertex to every other vertex in an unweighted graph. Why is its time complexity O(V + E)?',
          keyPoints: [
            { label: 'BFS explores vertices level by level using a queue', any: ['level by level|breadth.?first|queue|fifo'], marks: 1 },
            { label: 'The first time a vertex is discovered gives the fewest-edge path to it', any: ['first (time )?(visit|discover|reach|found)\\w*.{0,80}shortest', 'shortest.{0,30}first (time|discover)', 'fewest (possible )?edges', 'first discovery.{0,30}shortest'], marks: 1 },
            { label: 'Marks vertices as visited so each is processed once', any: ['visited|mark.{0,20}(seen|visited)|avoid.{0,25}repeat|do not visit.{0,20}again'], marks: 1 },
            { label: 'Each vertex is enqueued once and each edge is checked a constant number of times', any: ['each vertex.{0,25}once|every vertex.{0,25}once', 'each edge.{0,25}(once|twice|constant)', 'every edge.{0,25}(once|twice|constant)'], marks: 1 },
            { label: 'Therefore total time is O(V + E)', any: ['o\\(v\\s*\\+\\s*e\\)', 'o\\(v\\+e\\)', 'linear in.{0,20}(vertices|edges)', 'vertices and edges.{0,25}once'], marks: 1 }
          ],
          model: 'BFS starts from the source and uses a queue (first in, first out). It explores vertices level by level: first all vertices at distance 1, then distance 2, and so on. When a vertex is first discovered, the path used has the fewest possible edges, so its stored distance is the shortest path length. A visited array marks vertices so that each vertex is enqueued only once. Every vertex is processed once and each edge is examined a constant number of times in the adjacency list, so the total time complexity is O(V + E).',
          why: 'A queue processes closer vertices first, so no shorter path can appear after a vertex is first reached.',
          reteach: 'Use a queue, mark visited vertices, and record the distance when a vertex is first found.',
          hint: 'What data structure keeps BFS in order of distance from the start?'
        },
        {
          id: 'bio-m2-q5', kind: 'written', marks: 4, topic: 'bio-greedy-dp', topicTitle: 'Greedy and dynamic programming', lessonId: 'bio-greedy-coins',
          prompt: 'Explain why a greedy coin-change algorithm can fail to give the minimum number of coins for some coin systems. Give an example.',
          keyPoints: [
            { label: 'Greedy takes the largest coin that fits at each step', any: ['largest|biggest|best.{0,20}(at each|each step|now)|biggest coin'], marks: 1 },
            { label: 'This is not guaranteed to be optimal for every coin system', any: ['not always|can fail|not guaranteed|may not be optimal|fails?'], marks: 1 },
            { label: 'Example: coins 1, 3, 4 and amount 6; greedy gives 4 + 1 + 1 (3 coins) but 3 + 3 uses 2', any: ['1.{0,4}3.{0,4}4|4\\s*\\+\\s*1\\s*\\+\\s*1|3\\s*\\+\\s*3|coins?.{0,20}(1|one).{0,10}(3|three).{0,10}(4|four)'], marks: 1 },
            { label: 'Dynamic programming (or checking all choices) guarantees the optimum', any: ['dynamic programming|\\bdp\\b|all (possible )?combinations|try every|check all choices|memo'], marks: 1 }
          ],
          model: 'A greedy algorithm picks the largest coin that fits at each step. This is not guaranteed to give the minimum number of coins for every coin system. For example, with coins 1, 3 and 4 and target 6, greedy takes 4 first, then 1 and 1, using three coins: 4 + 1 + 1. The optimal answer is 3 + 3, which uses two coins. Dynamic programming tries all choices systematically and guarantees the minimum number of coins.',
          why: 'Taking the largest coin now can leave a remainder that is costly to make, while a smaller coin may allow a better total.',
          reteach: 'Build the example with coins 1, 3, 4 and target 6, then compare greedy with 3 + 3.',
          hint: 'Try coins 1, 3 and 4 to make 6.'
        }
      ]
    },
    {
      id: 'bio-mock-3', track: 'bio', title: 'Dynamic programming and complexity', paperCode: 'BIO Mock Paper 3',
      format: 'BIO round 1 style training paper · 5 problems · short answers and algorithm explanations', durationMin: 60, date: '2027-03-27',
      instructions: 'Give short exact answers for the objective problems. For written problems, explain the algorithm clearly, step by step.',
      questions: [
        {
          id: 'bio-m3-q1', kind: 'objective', marks: 3, topic: 'bio-greedy-dp', topicTitle: 'Greedy and dynamic programming', lessonId: 'bio-dp-intro',
          question: { type: 'numeric', prompt: 'How many ways can you climb a staircase of 5 steps if each move goes up 1 or 2 steps?', answer: 8, tolerance: 0, unit: '', display: '8', why: 'The counts follow Fibonacci: 1 way for 1 step, 2 ways for 2 steps, then 3, 5 and 8 ways for 3, 4 and 5 steps.', reteach: 'Let f(n) = f(n − 1) + f(n − 2), with f(1) = 1 and f(2) = 2.', hint: 'The last move is either 1 step or 2 steps.' }
        },
        {
          id: 'bio-m3-q2', kind: 'objective', marks: 3, topic: 'bio-greedy-dp', topicTitle: 'Greedy and dynamic programming', lessonId: 'bio-dp-knapsack',
          question: { type: 'numeric', prompt: '0/1 knapsack: weights [2, 3, 4], values [3, 4, 5], capacity 5. What is the maximum total value?', answer: 7, tolerance: 0, unit: '', display: '7', why: 'Taking the items of weight 2 and 3 uses weight 5 and gives value 3 + 4 = 7. No other valid choice gives more.', reteach: 'List valid subsets under capacity 5: {2,3} has weight 5 and value 7, {4} has value 5, {2} has 3.', hint: 'Compare taking the weight-2 and weight-3 items together with taking the weight-4 item alone.' }
        },
        {
          id: 'bio-m3-q3', kind: 'objective', marks: 3, topic: 'bio-algorithms', topicTitle: 'Algorithms and complexity', lessonId: 'bio-alg-complexity',
          question: { type: 'numeric', prompt: 'An O(n^2) algorithm takes 2 seconds for n = 1000. Roughly how many seconds does it take for n = 3000, assuming the same constant factor?', answer: 18, tolerance: 1, unit: '', display: '18', why: 'Tripling n multiplies n² by 3² = 9, so the time is about 2 × 9 = 18 seconds.', reteach: 'n grows by a factor of 3; n² grows by 3² = 9.', hint: 'If n is three times larger, what happens to n²?' }
        },
        {
          id: 'bio-m3-q4', kind: 'written', marks: 5, topic: 'bio-greedy-dp', topicTitle: 'Greedy and dynamic programming', lessonId: 'bio-dp-knapsack',
          prompt: 'Explain how 0/1 knapsack is solved with dynamic programming. State what dp[i][w] means, give the transition, a base case and the complexity.',
          keyPoints: [
            { label: 'dp[i][w] is the best value using the first i items with capacity w', any: ['first\\s+i\\s+items|i\\s+items.{0,25}capacity\\s+w|capacity\\s+w.{0,25}first\\s+i', 'dp\\[i\\]\\[w\\].{0,40}(first|capacity|best)'], marks: 1 },
            { label: 'Transition chooses the max of skipping the item and taking it plus dp[i-1][w-wi]', any: ['max\\s*\\(', 'max.{0,50}(skip|not take|without)', 'dp\\[i-1\\]\\[w\\s*-\\s*w|dp\\[i\\s*-\\s*1\\]\\[w-'], marks: 1 },
            { label: 'Base case is 0 when there are no items or capacity is 0', any: ['base case', 'dp\\[0\\]\\[w\\]\\s*=\\s*0', 'dp\\[i\\]\\[0\\]\\s*=\\s*0', 'zero.{0,30}(items|capacity)'], marks: 1 },
            { label: 'The answer is dp[n][W]', any: ['dp\\[n\\]\\[w\\]', 'answer.{0,25}dp\\[n\\]', 'dp\\[n\\]\\[capacity\\]'], marks: 1 },
            { label: 'Time O(nW) and space O(nW) (or O(W) with a rolling array)', any: ['o\\(nw\\)', 'o\\(n\\s*\\*?\\s*w\\)', 'n\\s*[x×*]\\s*w', 'quadratic|n times w'], marks: 1 }
          ],
          model: 'Let dp[i][w] be the maximum value you can get using the first i items with capacity w. For item i with weight wi and value vi, the transition is dp[i][w] = max(dp[i-1][w], dp[i-1][w - wi] + vi when wi <= w). The first choice skips the item; the second takes it. The base case is dp[0][w] = 0 for every w, and dp[i][0] = 0. Fill the table in order of increasing i and w; the answer is dp[n][W]. The time complexity is O(nW) and the space complexity is O(nW), or O(W) with a rolling array.',
          why: 'Every subset either leaves item i out or includes it, which gives the two transition options.',
          reteach: 'Decide for each item whether to skip it or take it; record the best value for each capacity.',
          hint: 'What are the last item choices for the first i items at capacity w?'
        },
        {
          id: 'bio-m3-q5', kind: 'written', marks: 4, topic: 'bio-problems', topicTitle: 'BIO-style problem solving', lessonId: 'bio-prob-simulation',
          prompt: 'A simulation has 3 possible states and runs T = 1000 steps for each of 100 tests. State its time complexity and give two ways to speed it up.',
          keyPoints: [
            { label: 'States or implies O(T) per test, so O(tests × T) overall', any: ['o\\(t\\)|o\\(q\\s*\\*?\\s*t\\)|o\\(100.{0,10}1000\\)|100000|100,000|linear in t'], marks: 1 },
            { label: 'Uses a constant-time transition or transition table for each state', any: ['transition|constant time|o\\(1\\)|table|precompute'], marks: 1 },
            { label: 'Detects repeated states/cycles and skips whole cycles using modulo arithmetic', any: ['cycle|period|repeat.{0,30}skip|modulo|pattern.{0,20}repeat'], marks: 1 },
            { label: 'Caches or precomputes results shared across tests, or uses matrix exponentiation', any: ['memo|cache|reuse|matrix|exponentiation|precompute.{0,30}all|log\\s*t'], marks: 1 }
          ],
          model: 'For each test the simulation takes O(T) time, so for Q tests the total complexity is O(Q × T), here 100 × 1000 = 100,000 steps. One speed-up is to precompute a constant-time transition for each of the 3 states, so each step is O(1). A second speed-up is to detect cycles: with only 3 states the sequence must repeat quickly, so you can skip whole cycles using modulo arithmetic, or precompute the result for all tests and cache repeated starting states. Matrix exponentiation can also jump T steps in O(log T).',
          why: 'With only 3 states, the same transitions repeat; cycle detection or precomputation avoids simulating every step.',
          reteach: 'Count the steps, then ask how repeated states or shared work across tests can be reused.',
          hint: 'How many different states can the simulation be in?'
        }
      ]
    },
    {
      id: 'bio-mock-4', track: 'bio', title: 'Mixed programming and strings', paperCode: 'BIO Mock Paper 4',
      format: 'BIO round 1 style training paper · 5 problems · short answers and algorithm explanations', durationMin: 60, date: '2027-05-01',
      instructions: 'Give short exact answers for the objective problems. For written problems, explain the algorithm clearly, step by step.',
      questions: [
        {
          id: 'bio-m4-q1', kind: 'objective', marks: 3, topic: 'bio-programming', topicTitle: 'Programming foundations', lessonId: 'bio-prog-python-io',
          question: { type: 'numeric', prompt: 'What does this Python program print? print(17 // 5 + 17 % 5)', answer: 5, tolerance: 0, unit: '', display: '5', why: '17 // 5 is 3 and 17 % 5 is 2, so the sum is 3 + 2 = 5.', reteach: '// gives the whole-number quotient and % gives the remainder.', hint: 'Work out 17 // 5 and 17 % 5 separately.' }
        },
        {
          id: 'bio-m4-q2', kind: 'objective', marks: 3, topic: 'bio-programming', topicTitle: 'Programming foundations', lessonId: 'bio-prog-integers',
          question: { type: 'numeric', prompt: 'In Python, what is 2**20?', answer: 1048576, tolerance: 0, unit: '', display: '1048576', why: '2**20 means 2 to the power 20, which is 1,048,576.', reteach: '2**10 = 1024, so 2**20 = 1024 × 1024.', hint: 'Use 2^20 = (2^10)^2.' }
        },
        {
          id: 'bio-m4-q3', kind: 'objective', marks: 3, topic: 'bio-algorithms', topicTitle: 'Algorithms and complexity', lessonId: 'bio-alg-sorting',
          question: { type: 'typed', prompt: 'Give the worst-case time complexity of merge sort in Big-O notation (for example O(n^2)).', accept: ['O(n log n)', 'O(nlogn)', 'O(n log(n))', 'O(n*log n)', 'n log n', 'O(n log n) '], why: 'Merge sort splits the array into halves (log n levels) and merges O(n) work per level, giving O(n log n).', reteach: 'Splitting in half gives log n levels; each level does O(n) work to merge.', hint: 'How many times can you halve n before reaching single items?' }
        },
        {
          id: 'bio-m4-q4', kind: 'written', marks: 5, topic: 'bio-problems', topicTitle: 'BIO-style problem solving', lessonId: 'bio-prob-strings',
          prompt: 'Explain an O(n) algorithm to check whether a string is a palindrome, and why it uses O(1) extra space.',
          keyPoints: [
            { label: 'Uses two pointers/indices, one at the left and one at the right', any: ['two (pointers|indices)|left.{0,20}right|i\\s*=\\s*0.{0,20}j\\s*=\\s*n|start.{0,15}end'], marks: 1 },
            { label: 'Compares characters while the left index is less than the right index', any: ['while|compare.{0,25}(character|char|letter)|left\\s*<\\s*right|i\\s*<\\s*j'], marks: 1 },
            { label: 'Returns false on a mismatch and moves both pointers inward', any: ['mismatch.{0,25}false|return false|different.{0,25}false', 'left\\s*\\+\\+|right\\s*--|move.{0,20}(inward|towards)|i\\s*\\+\\+'], marks: 1 },
            { label: 'Returns true if all matching pairs succeed', any: ['return true|all.{0,20}match|loop.{0,25}(ends|finishes|complete)|reaches? the middle'], marks: 1 },
            { label: 'Time O(n) because each character is compared at most once; extra space O(1)', any: ['o\\(n\\)|o\\(1\\)|linear|constant.{0,15}space|no extra (array|string)'], marks: 1 }
          ],
          model: 'Set a left index to 0 and a right index to the last position. While left < right, compare the character at left with the character at right. If they differ, return false. Otherwise move left one step right and right one step left (left++ and right--). When the pointers meet or cross, every matching pair has been checked, so return true. Each character is visited at most once, so the time is O(n). Only two index variables are stored, so the extra space is O(1).',
          why: 'Comparing symmetric characters from the outside in checks every pair once.',
          reteach: 'Put one pointer at each end, compare, then move both pointers toward the middle.',
          hint: 'Which two characters must match first? What happens after they match?'
        },
        {
          id: 'bio-m4-q5', kind: 'written', marks: 4, topic: 'bio-programming', topicTitle: 'Programming foundations', lessonId: 'bio-prog-cpp-io',
          prompt: 'Explain why a C++ int can overflow when adding two large numbers, and how long long and Python integers differ from int.',
          keyPoints: [
            { label: 'int has a fixed size, usually 32 bits', any: ['32.?bit|fixed (number of )?bits|limited range|fixed size'], marks: 1 },
            { label: 'Overflow happens when the result is larger than the maximum value', any: ['overflow|exceeds.{0,20}(max|limit)|too large|wraps? around|out of range'], marks: 1 },
            { label: 'long long has 64 bits, so a much larger range', any: ['64.?bit|long long.{0,30}(64|larger|bigger)|larger range'], marks: 1 },
            { label: 'Python int has arbitrary precision and grows as needed', any: ['arbitrary precision|grows? (as needed|automatically)|unlimited|no overflow|big integer|bignum'], marks: 1 }
          ],
          model: 'A C++ int has a fixed size, usually 32 bits, so it can only store a limited range of values. If the sum of two ints is larger than the maximum value, overflow happens and the result wraps around or becomes undefined. A long long is 64 bits, so it has a much larger range but can still overflow. A Python int uses arbitrary precision: it grows automatically to hold the exact result and does not overflow.',
          why: 'Fixed-width machine integers have a maximum value; Python integers are stored with as many digits as needed.',
          reteach: 'Fixed 32-bit int → overflow; 64-bit long long → bigger range; Python int → arbitrary precision.',
          hint: 'How many bits does an int usually have? What does Python do instead?'
        }
      ]
    }
  ];
});
