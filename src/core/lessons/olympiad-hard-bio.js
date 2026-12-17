/* OnTask Round 8 hard layer: BIO hard problem set for each of the 6 units. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./kit'));
  else {
    root.OnTaskLessonBankParts = root.OnTaskLessonBankParts || [];
    var list = factory(root.OnTaskLessonKit);
    for (var i = 0; i < list.length; i++) root.OnTaskLessonBankParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (K) {
  'use strict';
  const { typed, numeric, lesson } = K;
  const BASE = { subject: 'Computer Science', category: 'computer-science', level: 'A', track: 'bio' };
  function L(spec) { return lesson(Object.assign({}, BASE, spec)); }
  return [
    L({
      id: 'bio-hard-programming', title: 'Hard problem set: programming', unit: 'bio-programming', unitTitle: 'Programming foundations', estimatedMin: 18,
      topicKey: 'bio hard programming python operators slicing', keywords: ['bio', 'hard', 'python', 'operators', 'slicing', 'programming', 'olympiad'],
      summary: 'Harder programming basics: operator precedence, list slices and mixing int() with len().',
      glossary: [{ term: 'Operator precedence', definition: 'The order in which operators are evaluated; ** is right-associative, so 2 ** 3 ** 2 means 2 ** (3 ** 2).' }, { term: 'Slice', definition: 'A sublist a[start:stop]; it includes start and excludes stop.' }, { term: 'int()', definition: 'Converts a string of digits such as "7" into the integer 7.' }],
      steps: [
        ['Right-associative power', 'In Python, ** groups from the right: a ** b ** c means a ** (b ** c), not (a ** b) ** c.', '2 ** 3 ** 2 = 2 ** (3 ** 2) = 2 ** 9 = 512. By contrast (2 ** 3) ** 2 = 8 ** 2 = 64.', numeric('What does print(2 ** 3 ** 2) output?', 512, { tolerance: 0, why: '** is right-associative: 3 ** 2 = 9, then 2 ** 9 = 512.', reteach: 'Evaluate 3 ** 2 first, then raise 2 to that result.', hint: 'Which power is evaluated first?' })],
        ['Slices and lengths', 'A slice a[start:stop] includes indices start up to stop − 1. In Python, len() returns the number of items.', 'For [1, 2, 3, 4, 5][1:4], the indices are 1, 2 and 3, giving [2, 3, 4], which has length 3.', numeric('What is len([1, 2, 3, 4, 5][1:4])?', 3, { tolerance: 0, why: 'The slice takes indices 2, 3, 4 (three items), so its length is 3.', reteach: 'List the indices included: 1, 2, 3 — three items.', hint: 'The stop index 4 is not included.' })]
      ],
      recap: ['** is right-associative in Python.', 'A slice excludes its stop index.'],
      final: numeric("Final check: what does int('7') + len('abc') give?", 10, { tolerance: 0, why: "int('7') is 7 and len('abc') is 3, so 7 + 3 = 10.", reteach: 'Convert the string to an integer 7, then add the length 3.', hint: 'What are the values of int("7") and len("abc") separately?' })
    }),
    L({
      id: 'bio-hard-algorithms', title: 'Hard problem set: algorithms', unit: 'bio-algorithms', unitTitle: 'Algorithms and complexity', estimatedMin: 18,
      topicKey: 'bio hard algorithms binary search merge sort prefix sums', keywords: ['bio', 'hard', 'binary search', 'merge sort', 'prefix sums', 'algorithms', 'olympiad'],
      summary: 'Harder algorithm analysis: halving in binary search, merge-sort levels and prefix-sum ranges.',
      glossary: [{ term: 'Binary search', definition: 'Searching a sorted array by comparing with the middle item and discarding one half each step.' }, { term: 'Divide and conquer', definition: 'Splitting a problem into smaller pieces, solving them, then combining the results.' }, { term: 'Prefix sum', definition: 'An array P where P[i] is the sum of the first i elements, allowing range sums in O(1).' }],
      steps: [
        ['Halving in binary search', 'Each comparison of binary search halves the remaining search range. Starting with n items, after k halvings the range has about n/2^k items, so k ≈ log2 n steps are needed.', 'For n = 1024 = 2^10, halving 10 times leaves 1 item; for n = 1000, at most 10 halvings are enough.', numeric('Binary search halves a range of 1024 items each step. What is the smallest k such that 2^k ≥ 1024?', 10, { tolerance: 0, why: '2^10 = 1024, so k = 10 halvings reduce 1024 items to 1.', reteach: 'Count how many times you can divide 1024 by 2 until you reach 1.', hint: 'Keep halving: 1024, 512, 256, …' })],
        ['Levels of merge sort', 'Merge sort splits the array in half repeatedly until each piece has one item. A merge costs O(n) work per level and there are log2 n levels.', 'For n = 16, splitting gives 16 → 8 → 4 → 2 → 1, which is log2 16 = 4 levels.', numeric('How many levels of splitting does merge sort perform on an array of 16 items?', 4, { tolerance: 0, why: 'log2(16) = 4 because 2^4 = 16.', reteach: 'Count divisions by 2 from 16 to 1: 16, 8, 4, 2, 1 is 4 steps.', hint: 'What power of 2 is 16?' })]
      ],
      recap: ['Binary search uses about log2 n comparisons.', 'Merge sort has log2 n levels of splitting.'],
      final: numeric('Final check: the array is [2, 5, 1, 4]. Using 0-based indices, what is the sum of the slice from index 1 to index 2 inclusive?', 6, { tolerance: 0, why: 'Index 1 is 5 and index 2 is 1, so the sum is 5 + 1 = 6.', reteach: 'Add the values at positions 1 and 2 (counting from 0).', hint: 'The values are 5 and 1.' })
    }),
    L({
      id: 'bio-hard-structures', title: 'Hard problem set: data structures', unit: 'bio-structures', unitTitle: 'Data structures', estimatedMin: 18,
      topicKey: 'bio hard stack heap hash map data structures', keywords: ['bio', 'hard', 'stack', 'heap', 'hash map', 'data structures', 'olympiad'],
      summary: 'Harder data-structure traces: a stack, a min-heap and a hash map.',
      glossary: [{ term: 'Stack', definition: 'A last-in first-out structure: the most recently pushed item is popped first.' }, { term: 'Min-heap', definition: 'A binary tree where every parent is ≤ its children, so the minimum is at the root.' }, { term: 'Hash map', definition: 'A structure mapping keys to values; a key is stored once, and inserting an existing key updates it.' }],
      steps: [
        ['Stack trace', 'A stack removes the most recently added item first (LIFO). Trace push and pop operations from left to right.', 'push 1, push 2, pop removes 2, push 3 leaves [1, 3] with top 3.', numeric('A stack is empty. Do: push 1, push 2, push 3, pop, pop, push 4. What is on top of the stack?', 4, { tolerance: 0, why: 'After pushing 1, 2, 3 the stack is [1, 2, 3]. Popping twice removes 3 and 2, leaving [1]; pushing 4 puts 4 on top.', reteach: 'Trace each operation in order; pop removes the last item pushed.', hint: 'What remains after two pops?' })],
        ['Min-heap root', 'In a min-heap every parent is smaller than or equal to its children, so the smallest value always sits at the root, regardless of insertion order.', 'Inserting 5, 2, 8, 1 into a min-heap leaves 1 at the root.', numeric('What is the root of a min-heap after inserting 5, 2, 8 and 1?', 1, { tolerance: 0, why: 'In a min-heap the smallest element is always at the root, which is 1.', reteach: 'Which of the inserted values is smallest?', hint: 'A min-heap keeps the minimum at the top.' })]
      ],
      recap: ['Stack: last in, first out.', 'Min-heap: minimum at the root. Hash map: one entry per distinct key.'],
      final: numeric('Final check: a hash map starts empty and inserts the keys a, a, b, c, b. How many distinct keys does it contain?', 3, { tolerance: 0, why: 'The distinct keys are a, b and c, so the map contains 3 entries.', reteach: 'List the unique keys ignoring repeats.', hint: 'Which letters appear only once in the set of unique keys?' })
    }),
    L({
      id: 'bio-hard-greedy-dp', title: 'Hard problem set: greedy and DP', unit: 'bio-greedy-dp', unitTitle: 'Greedy and dynamic programming', estimatedMin: 20,
      topicKey: 'bio hard longest increasing subsequence coin change grid paths', keywords: ['bio', 'hard', 'dynamic programming', 'greedy', 'lis', 'coin change', 'grid paths', 'olympiad'],
      summary: 'Harder greedy and DP problems: longest increasing subsequence, coin change and grid-path counting.',
      glossary: [{ term: 'Longest increasing subsequence', definition: 'The longest subsequence whose values are strictly increasing, keeping the original order.' }, { term: 'Optimal substructure', definition: 'A problem whose best answer can be built from the best answers to smaller subproblems.' }, { term: 'Grid path DP', definition: 'Counting paths by adding the counts from the square above and the square to the left.' }],
      steps: [
        ['Longest increasing subsequence', 'For a sequence, build the sequence by keeping values in order and only taking numbers larger than the last chosen one. Dynamic programming stores the best length ending at each position.', 'For [3, 1, 2, 4, 0, 5], one longest increasing subsequence is 1, 2, 4, 5, of length 4.', numeric('Find the length of the longest strictly increasing subsequence of [3, 1, 2, 4, 0, 5].', 4, { tolerance: 0, why: '1, 2, 4, 5 is a strictly increasing subsequence of length 4, and no longer one exists.', reteach: 'Start at 1 (the second item), then take 2, 4, 5.', hint: 'Try starting from 1 instead of 3.' })],
        ['Greedy coin change fails', 'Greedy takes the largest coin that fits, but for coins 1, 3, 4 this is not optimal for amount 6: greedy picks 4 + 1 + 1 (3 coins), while 3 + 3 uses 2 coins.', 'Coin systems need not be canonical; only some allow greedy to be optimal.', numeric('For coins 1, 3, 4 and amount 6, what is the minimum number of coins?', 2, { tolerance: 0, why: 'The best choice is 3 + 3, which uses 2 coins; greedy 4 + 1 + 1 uses 3.', reteach: 'Compare 4 + 1 + 1 with 3 + 3.', hint: 'Can you make 6 with two coins?' })]
      ],
      recap: ['DP stores the best length ending at each position.', 'Greedy is not always optimal for arbitrary coin sets.'],
      final: numeric('Final check: how many paths go from the top-left to the bottom-right of a 2 × 3 grid, moving only right or down?', 3, { tolerance: 0, why: 'The path needs 2 right moves and 1 down move, so there are 3!/(2!1!) = 3 paths.', reteach: 'Count sequences of two R moves and one D move: RRD, RDR, DRR.', hint: 'How many right moves and down moves are needed?' })
    }),
    L({
      id: 'bio-hard-graphs', title: 'Hard problem set: graphs', unit: 'bio-graphs', unitTitle: 'Graph search and graph algorithms', estimatedMin: 18,
      topicKey: 'bio hard dijkstra connected components lca graphs', keywords: ['bio', 'hard', 'dijkstra', 'connected components', 'lca', 'graphs', 'olympiad'],
      summary: 'Harder graph problems: shortest path with Dijkstra, connected components and LCA in a tree.',
      glossary: [{ term: 'Dijkstra', definition: 'A greedy shortest-path algorithm for graphs with non-negative edge weights.' }, { term: 'Connected component', definition: 'A maximal group of vertices that can all reach each other by following edges.' }, { term: 'Lowest common ancestor', definition: 'The deepest vertex that is an ancestor of both given vertices in a rooted tree.' }],
      steps: [
        ['Dijkstra by hand', 'Dijkstra settles the unsettled vertex with the smallest known distance, then relaxes its edges. With small graphs, compare all paths from the source.', 'With A–B = 1, B–C = 2, A–C = 5, C–D = 1: shortest A to D is A–B–C–D = 1 + 2 + 1 = 4, shorter than A–C–D = 6.', numeric('Edges: A–B = 1, B–C = 2, A–C = 5, C–D = 1. Find the shortest distance from A to D.', 4, { tolerance: 0, why: 'A–B–C–D has length 1 + 2 + 1 = 4, which is shorter than A–C–D = 5 + 1 = 6.', reteach: 'List the two routes from A to D: through B then C, or directly to C.', hint: 'Compare A–B–C–D with A–C–D.' })],
        ['Connected components', 'A connected component is a maximal set of vertices linked by edges. Count the separate groups of vertices.', 'Edges 1–2, 2–3 form one component {1, 2, 3}; edge 4–5 forms another {4, 5}.', numeric('Find the number of connected components in the graph with vertices {1,2,3,4,5} and edges 1–2, 2–3, 4–5.', 2, { tolerance: 0, why: '{1, 2, 3} is one component and {4, 5} is another, giving 2 components.', reteach: 'Follow the edges from vertex 1 and see which vertices it reaches; then start from the next unused vertex.', hint: 'Which vertices are connected through 2?' })]
      ],
      recap: ['Dijkstra settles the closest unsettled vertex next.', 'Connected components count separate edge-connected groups.'],
      final: numeric('Final check: tree with root 1, children 2 and 3, and 2 has children 4 and 5. What is the lowest common ancestor of 4 and 5?', 2, { tolerance: 0, why: 'The paths from the root are 1–2–4 and 1–2–5; the deepest shared ancestor is 2.', reteach: 'Trace both vertices up to the root and find the first shared vertex.', hint: 'Which vertex is the parent of both 4 and 5?' })
    }),
    L({
      id: 'bio-hard-problems', title: 'Hard problem set: BIO problem solving', unit: 'bio-problems', unitTitle: 'BIO-style problem solving', estimatedMin: 18,
      topicKey: 'bio hard input parsing string reversal simulation', keywords: ['bio', 'hard', 'parsing', 'strings', 'simulation', 'problem solving', 'olympiad'],
      summary: 'Harder BIO-style tasks: parsing a line of integers, reversing a string and tracing a simulation.',
      glossary: [{ term: 'Parsing', definition: 'Reading raw input text and converting it into useful values such as integers or a list.' }, { term: 'String slice', definition: 'A substring selected by indices, such as s[::-1] for the reverse of s.' }, { term: 'Simulation', definition: 'Following a set of rules step by step to find the final state.' }],
      steps: [
        ['Parsing a line of integers', 'Read a line as one string, split it on spaces, convert each piece to an integer, then compute with the list.', 'For input "3 4 5", split gives ["3", "4", "5"], map int gives [3, 4, 5], and the sum is 12.', numeric('The input line is "3 4 5". What is the sum of the integers?', 12, { tolerance: 0, why: '3 + 4 + 5 = 12.', reteach: 'Split the line on spaces and add the numbers.', hint: 'Add 3, 4 and 5.' })],
        ['Reversing a string', 'The slice s[::-1] steps through the string backwards and returns it reversed.', "For s = 'BIO', s[::-1] is 'OIB'.", typed("What does 'abc'[::-1] print?", ['cba'], 'The slice [::-1] reverses the string, so abc becomes cba.', 'Reverse the order of the three letters.', 'Write the last letter first.')]
      ],
      recap: ['Split input, convert to int, then compute.', 's[::-1] reverses a string.'],
      final: numeric('Final check: a token starts at position 0. It moves +3, then −1, then +2, then −5. What is its final position?', -1, { tolerance: 0, why: '0 + 3 − 1 + 2 − 5 = −1.', reteach: 'Add the moves in order starting from 0.', hint: 'Compute 0 + 3 first, then continue.' })
    })
  ];
});
