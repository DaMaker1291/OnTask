/* OnTask built-in lesson bank: computing. */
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
      id: 'computing-python-loops-gcse', title: 'Python loops: for, while and trace tables', subject: 'Computer Science', category: 'computing', level: 'GCSE',
      topicKey: 'python loops', keywords: ['python loops', 'python', 'for loop', 'while loop', 'range', 'programming', 'gcse computer science', 'iteration', 'trace table', 'accumulator'], estimatedMin: 14,
      summary: 'Use for loops, while loops and accumulators, and trace what a loop prints.',
      steps: [
        {
          title: 'for loops and range',
          teach: 'A for loop repeats code a set number of times or once for each item in a sequence. In Python, range(stop) gives 0 up to stop - 1. range(start, stop) starts at start and stops before stop. range(start, stop, step) jumps by step.',
          example: 'total = 0\nfor i in range(1, 4):\n    total += i\n# i takes 1, 2, 3, so total = 6',
          question: {
            type: 'numeric', prompt: 'What is printed?\n\ntotal = 0\nfor i in range(1, 5):\n    total += i\nprint(total)', answer: 10,
            why: 'range(1, 5) gives 1, 2, 3, 4 (it stops before 5). 1 + 2 + 3 + 4 = 10, so the loop prints 10.',
            reteach: 'range(1, 5) does not include 5. The loop adds 1, then 2, then 3, then 4 to total. 1 + 2 + 3 + 4 = 10.',
            hint: 'List the numbers in range(1, 5). The last one is 4.'
          }
        },
        {
          title: 'while loops',
          teach: 'A while loop repeats as long as its condition is True. It is useful when you do not know in advance how many repetitions are needed. Something inside the loop must change the condition, or the loop never ends (an infinite loop).',
          example: 'i = 3\nwhile i > 0:\n    print(i)\n    i -= 1\n# prints 3, 2, 1',
          question: {
            type: 'typed', prompt: 'What is the missing line so the loop stops?\n\ni = 5\nwhile i > 0:\n    print(i)\n    ___', accept: ['i-=1', 'i=i-1', 'i = i - 1', 'i = i - 1'],
            why: 'The loop runs while i > 0. Subtracting 1 each time (i -= 1 or i = i - 1) makes i reach 0 and the condition becomes False.',
            reteach: 'The condition is i > 0. If i never changes, the loop runs forever. Each pass must make i smaller by 1: i -= 1 (or i = i - 1). Then 5, 4, 3, 2, 1 and the loop stops.',
            hint: 'Decrease i by 1 each time.'
          }
        },
        {
          title: 'Accumulators and traces',
          teach: 'An accumulator is a variable that starts at 0 (or an empty string or list) and collects a result across loop iterations. A trace table tracks each variable after every pass. Always check the start value, the stop value and the step.',
          example: 'count = 0\nfor x in range(2, 10, 2):\n    count += 1\n# x is 2, 4, 6, 8 → count = 4',
          question: {
            type: 'numeric', prompt: 'How many times does the loop body run?\n\ncount = 0\nfor x in range(2, 10, 2):\n    count += 1\nprint(count)', answer: 4,
            why: 'range(2, 10, 2) gives 2, 4, 6, 8. That is four values, so the body runs four times and count is 4.',
            reteach: 'Start at 2, add the step 2 each time, and stop before 10: 2, 4, 6, 8. Count them: four values. So the loop body runs four times.',
            hint: 'Write out the values: 2, 4, 6, ... stopping before 10.'
          }
        },
        {
          title: 'Choosing a loop',
          teach: 'Use a for loop when you know how many times to repeat, or when you are going through every item in a sequence. Use a while loop when the number of repeats depends on a condition, such as asking for a password until it is correct or processing data until a sentinel value arrives.',
          example: 'for score in scores: total += score  # known list\nwhile guess != secret: guess = input()  # unknown repeats',
          question: {
            type: 'written', prompt: 'Explain the difference between a for loop and a while loop, and when you would use each. Write two or three sentences.', minPoints: 2,
            keyPoints: [
              { label: 'for loop: repeats a known number of times or over a sequence', any: ['known number', 'set number', 'number of times', 'sequence', 'list', 'range', 'for each', 'each item', 'fixed'] },
              { label: 'while loop: repeats while a condition is true / unknown number of times', any: ['condition is true', 'condition', 'while', 'unknown', 'until', 'not know how many', 'depends'] },
              { label: 'example or reason for choosing', any: ['password', 'guess', 'input', 'menu', 'sentinel', 'until found', 'list of', 'scores', 'example', 'e.g.'] }
            ],
            model: 'A for loop repeats a fixed, known number of times or once for each item in a sequence such as a list. A while loop repeats while a condition is true, so it is used when you do not know in advance how many repeats you need, for example asking for a password until it is correct.',
            why: 'The key difference is whether the number of repetitions is known in advance or controlled by a condition.',
            reteach: 'Think about what you know before the loop starts. If you know you want five repeats or you have a list to walk through, use a for loop. If you are waiting for something to change, such as a correct password or a stop value, use a while loop.'
          }
        }
      ],
      recap: { points: ['range(stop) gives 0 to stop - 1; range(start, stop) stops before stop.', 'A while loop repeats while its condition is True and needs a change inside to stop.', 'Accumulators collect a result across iterations; trace tables show each value.', 'Use for for a known number of repeats or a sequence; use while for condition-controlled repeats.'] },
      finalCheck: {
        type: 'numeric', prompt: 'Final check: what is printed?\n\nn = 3\ntotal = 0\nwhile n > 0:\n    total += n\n    n -= 1\nprint(total)', answer: 6,
        why: 'The loop adds 3, then 2, then 1: total = 3 + 2 + 1 = 6. Then n becomes 0 and the loop stops.',
        reteach: 'Trace each pass in a table. Start n = 3, total = 0. Pass 1: total = 3, n = 2. Pass 2: total = 5, n = 1. Pass 3: total = 6, n = 0. Now n > 0 is False, so print 6.',
        hint: 'Trace n and total step by step: 3 + 2 + 1.'
      }
    },
    {
      id: 'computing-binary-gcse', title: 'Binary: converting and adding', subject: 'Computer Science', category: 'computing', level: 'GCSE',
      topicKey: 'binary', keywords: ['binary', 'denary', 'converting binary', 'bits', 'bytes', 'gcse computer science', 'binary addition', 'hexadecimal'], estimatedMin: 12,
      summary: 'Convert between denary and binary and add binary numbers.',
      steps: [
        {
          title: 'Denary to binary',
          teach: 'Computers store data in binary using bits (0 or 1). In an 8-bit binary number the place values from left to right are 128, 64, 32, 16, 8, 4, 2, 1. To convert denary to binary, subtract the largest place value that fits and put a 1 in that column; put 0 where it does not fit.',
          example: '13 = 8 + 4 + 1\nPlace values: 8 4 2 1 → 1 1 0 1\nSo 13 in binary is 1101.',
          question: {
            type: 'numeric', prompt: 'Convert the binary number 0101 to denary.', answer: 5,
            why: '0101 = 0×8 + 1×4 + 0×2 + 1×1 = 5.',
            reteach: 'Place values for 4 bits are 8, 4, 2, 1. The 1s are in the 4 and 1 columns. 4 + 1 = 5.',
            hint: 'Add the place values where there is a 1.'
          }
        },
        {
          title: 'Binary to denary',
          teach: 'To convert binary to denary, write the place value under each bit and add the values where the bit is 1. For 8 bits, the left bit is worth 128 and the right bit is worth 1.',
          example: '10110100\n= 128 + 32 + 16 + 4 = 180',
          question: {
            type: 'numeric', prompt: 'Convert 10110100 to denary.', answer: 180,
            why: '1×128 + 0×64 + 1×32 + 1×16 + 0×8 + 1×4 + 0×2 + 0×1 = 128 + 32 + 16 + 4 = 180.',
            reteach: 'Write the place values 128, 64, 32, 16, 8, 4, 2, 1 under the bits: 1 0 1 1 0 1 0 0. Add where there is a 1: 128 + 32 + 16 + 4 = 180.',
            hint: 'Place values: 128, 64, 32, 16, 8, 4, 2, 1.'
          }
        },
        {
          title: 'Binary addition',
          teach: 'Binary addition uses four rules: 0 + 0 = 0; 0 + 1 = 1; 1 + 1 = 10 (write 0, carry 1); 1 + 1 + 1 = 11 (write 1, carry 1). Work from right to left carry the 1 into the next column.',
          example: '  0011  (3)\n+ 0101  (5)\n= 1000  (8)',
          question: {
            type: 'typed', prompt: 'Add binary 0110 and 0011. Give your answer in binary.', accept: ['1001'],
            why: '0110 is 6 and 0011 is 3, and 6 + 3 = 9 = 1001. Column by column: 0+1=1, 1+1=10 (0 carry 1), 1+0+1=10 (0 carry 1), 0+0+1=1 → 1001.',
            reteach: 'Convert to check: 0110 = 4 + 2 = 6; 0011 = 2 + 1 = 3. 6 + 3 = 9. In binary 9 = 8 + 1 = 1001. Then check the columns: right to left with a carry when two 1s meet.',
            hint: '0110 is 6 and 0011 is 3. What is 9 in binary?'
          }
        }
      ],
      recap: { points: ['8-bit place values are 128, 64, 32, 16, 8, 4, 2, 1.', 'To convert to denary, add the place values where the bit is 1.', 'In binary addition, 1 + 1 = 10: write 0 and carry 1.', 'An 8-bit unsigned number holds 0 to 255.'] },
      finalCheck: {
        type: 'numeric', prompt: 'Final check: what is the largest denary number that can be stored in 8 bits (unsigned)?', answer: 255,
        why: 'The largest 8-bit binary number is 11111111 = 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255.',
        reteach: 'With 8 bits every column can be 1. Add all eight place values: 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255. (Or 2⁸ - 1 = 255.)',
        hint: 'Add 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1.'
      }
    },
    {
      id: 'computing-search-algorithms-gcse', title: 'Searching algorithms: linear and binary search', subject: 'Computer Science', category: 'computing', level: 'GCSE',
      topicKey: 'search algorithms', keywords: ['search algorithms', 'binary search', 'linear search', 'algorithms', 'gcse computer science', 'searching', 'sorted list'], estimatedMin: 12,
      summary: 'Compare linear and binary search and describe how each works.',
      steps: [
        {
          title: 'Linear search',
          teach: 'A linear search checks each item in the list in order, from the start, until it finds the target or reaches the end. It works on any list, sorted or unsorted. In the worst case it checks every item, so for a list of n items it can take n comparisons.',
          example: 'Searching for 7 in [4, 9, 2, 7, 1]: check 4, then 9, then 2, then 7 → found after 4 comparisons.',
          question: {
            type: 'numeric', prompt: 'A linear search checks a list of 50 items and the target is the last item. How many comparisons does it make?', answer: 50,
            why: 'The worst case checks every item once, so 50 items take 50 comparisons.',
            reteach: 'Linear search starts at the first item and moves one step at a time. If the target is at the very end, it has to check all 50 items before finding it. That is 50 comparisons.',
            hint: 'It checks one item at a time from the start.'
          }
        },
        {
          title: 'Binary search',
          teach: 'A binary search only works on a sorted list. It compares the target with the middle item. If they match, it stops. If the target is larger, it discards the left half and searches the right half; if smaller, it discards the right half. It repeats on the remaining half until found or the list is empty.',
          example: 'Find 7 in sorted [1, 3, 5, 7, 9, 11, 13]: middle is 7 → found in one comparison.',
          question: {
            type: 'choice', prompt: 'What must be true before a binary search can be used?', options: ['The list must be sorted', 'The list must contain only numbers', 'The list must have fewer than 100 items', 'The list must have no duplicates'], answer: 0,
            why: 'Binary search decides which half can contain the target by comparing values, so the list must be in order (sorted).',
            reteach: 'Binary search throws away half the list each time based on whether the target is bigger or smaller than the middle item. That only works if the list is in order. If it is unsorted, a bigger item could be anywhere.',
            hint: 'Think about how it decides which half to discard.'
          }
        },
        {
          title: 'Comparing the two searches',
          teach: 'Linear search is simple and works on any list, but it is slow on large lists. Binary search is much faster on large lists because it halves the search space each time, but it needs a sorted list. Sorting first takes time, so for a single search on a small unsorted list, linear search is often fine.',
          example: 'For 1,000,000 items, linear search may take 1,000,000 comparisons; binary search takes about 20.',
          question: {
            type: 'choice', prompt: 'Which search is the better choice for one search on a large unsorted list?', options: ['Binary search, because it is always faster', 'Linear search, because binary search needs a sorted list', 'Either one, because they do the same thing', 'Neither, because unsorted lists cannot be searched'], answer: 1,
            why: 'Binary search cannot be used on an unsorted list unless you sort it first, which adds work. Linear search works on any list, so it is the direct choice here.',
            reteach: 'Binary search relies on the order of the list. If the list is unsorted, you would have to sort it first. Linear search works on any order, so for a single search on an unsorted list, linear search is the better fit.'
          }
        }
      ],
      recap: { points: ['Linear search checks items in order and works on any list.', 'Binary search compares with the middle item and discards half each time; the list must be sorted.', 'Binary search is much faster on large sorted lists.', 'Linear search is simple and fine for small or unsorted lists.'] },
      finalCheck: {
        type: 'written', prompt: 'Final check: describe how a binary search finds a value in a sorted list. Write two or three sentences.', minPoints: 2,
        keyPoints: [
          { label: 'compare with the middle item', any: ['middle', 'midpoint', 'mid point', 'centre', 'center'] },
          { label: 'if equal stop; if target bigger search right half, if smaller search left half', any: ['equal', 'match', 'found', 'larger', 'bigger', 'greater', 'smaller', 'left half', 'right half', 'discard', 'half'] },
          { label: 'repeat until found or list exhausted', any: ['repeat', 'until', 'empty', 'no items', 'not found', 'remaining'] }
        ],
        model: 'A binary search compares the target with the middle item of the sorted list. If they are equal it stops; if the target is larger it ignores the left half and searches the right half, and if smaller it searches the left half. It repeats on the remaining half until the item is found or no items remain.',
        why: 'The middle comparison halves the search space each time, and the sorted order tells you which half can be discarded.',
        reteach: 'Use three steps: (1) find the middle item and compare; (2) if it is not a match, decide whether the target is bigger or smaller and keep only that half; (3) repeat until you find it or the list is empty. Mention that the list must be sorted.'
      }
    }
  ];
});
