/* AQA GCSE Computer Science 8525 course data: Fundamentals of algorithms (3.1). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.OnTaskCs8525Parts = root.OnTaskCs8525Parts || []; var list = factory(); for (var i = 0; i < list.length; i++) root.OnTaskCs8525Parts.push(list[i]); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function L(id, sp, diff, title, summary, teach, examples, terms, facts, calcs, choice, written, extra) {
    return Object.assign({ id: id, sec: 'algorithms', sp: sp, diff: diff, title: title, summary: summary, teach: teach, examples: examples, terms: terms, facts: facts, calcs: calcs, choice: choice, written: written }, extra || {});
  }
  return [
    L('algorithm-decomposition-abstraction', '3.1.1', 'foundation',
      'Algorithms, decomposition and abstraction',
      'Explain what an algorithm, decomposition and abstraction are, and why a program is not the same as an algorithm.',
      'An algorithm is a sequence of clear steps that can be followed to complete a task. The same algorithm can be written in pseudo-code, a flowchart or a program in C#, but the algorithm is the plan and the program is one implementation of it. Decomposition breaks a big problem into smaller sub-problems that each do one identifiable job. Abstraction removes unnecessary detail so you can focus on what matters for the problem. For example, a shop till program can be decomposed into input items, calculate total, apply discount and print receipt; abstraction ignores the colour of the till when planning the logic.',
      [
        'A recipe is an algorithm: "whisk eggs, fry for 3 minutes, serve". The recipe is the algorithm; writing it as a C# method is one program implementation.',
        'A school app is decomposed into login, timetable, homework and grades. Each part can be planned and tested on its own.',
        'A map app hides traffic-light colours and road widths when finding a route. Removing those details is abstraction.'
      ],
      [
        ['algorithm', 'A sequence of steps that can be followed to complete a task.'],
        ['decomposition', 'Breaking a problem into smaller sub-problems that each do an identifiable task.'],
        ['abstraction', 'Removing unnecessary detail from a problem so only the important features remain.'],
        ['program', 'An implementation of an algorithm written in a programming language such as C#.']
      ],
      [
        ['Is a computer program the same thing as an algorithm? Answer yes or no.', 'no', 'A program is an implementation of an algorithm; the algorithm is the plan, and one algorithm can be implemented in different languages.', 'Think of the plan versus one way to carry it out.'],
        ['What technique breaks a large problem into smaller sub-problems?', 'decomposition', 'Decomposition splits a problem into smaller identifiable tasks that can be solved separately.', 'The word starts with de-.'],
        ['What technique removes unnecessary detail from a problem?', 'abstraction', 'Abstraction keeps the important features and ignores detail that does not matter for the task.', 'Think of a tube map that ignores real distances.'],
        ['Which is more abstract: a map of the London Underground or a street map with every building?', 'underground map;tube map;london underground map', 'The Underground map shows lines and stations only, so it removes unnecessary detail such as street layout and distance.', 'Which one leaves out more detail?']
      ],
      [
        ['A school task is split into 3 smaller sub-problems. If 2 of them are solved, how many are left?', 1, '3 - 2 = 1 sub-problem left to solve.', 0, '1', 'Subtract the solved parts from the total.'],
        ['A team breaks a project into 6 modules and each module has 4 small tasks. How many small tasks are there?', 24, '6 modules × 4 tasks = 24 small tasks.', 0, '24', 'Multiply the modules by tasks per module.']
      ],
      ['Which statement best describes decomposition?', ['Writing a program in C# instead of pseudo-code', 'Breaking a problem into smaller identifiable sub-problems', 'Removing every variable from a program', 'Running a program twice to check it'], 1, 'Decomposition means breaking a problem into smaller sub-problems, each with a clear task.', 'Look for the option that splits a problem into parts.'],
      {
        p: 'Explain the difference between an algorithm and a program, and explain one benefit of decomposition.',
        kp: [
          ['an algorithm is a sequence of steps, while a program is an implementation', ['algorithm is a sequence of steps', 'program is an implementation', 'algorithm is the plan', 'program is an implementation of an algorithm']],
          ['decomposition breaks a problem into smaller sub-problems', ['breaks a problem into smaller', 'smaller sub-problems', 'breaks the problem down', 'sub-problems']],
          ['smaller parts are easier to plan, test, debug or reuse', ['easier to test', 'easier to debug', 'easier to plan', 'reuse', 'solve separately', 'each part can be checked']]
        ], min: 2,
        model: 'An algorithm is a sequence of steps that can be followed to complete a task, while a program is an implementation of an algorithm in a programming language such as C#. Decomposition breaks a problem into smaller sub-problems, which makes each part easier to plan, test and debug.',
        w: 'An algorithm is the plan; a program is one implementation. Decomposition makes a hard problem into smaller, manageable tasks.',
        h: 'Start with "An algorithm is..." and then say how decomposition splits a problem.'
      })
    ,
    L('pseudocode-aqa', '3.1.1', 'foundation',
      'Pseudo-code and the AQA standard',
      'Write and read simple algorithms in AQA-style pseudo-code, including input, output, assignment, selection and loops.',
      'Pseudo-code is a structured mix of English and programming-like keywords used to plan an algorithm before coding. AQA exam questions use a standard pseudo-code style with keywords such as INPUT, OUTPUT, IF ... THEN ... ELSE ... ENDIF, FOR ... TO ... ENDFOR, WHILE ... ENDWHILE, REPEAT ... UNTIL and assignment using an arrow or equals sign. Pseudo-code must be unambiguous: each step has a clear order, and every loop and selection has a matching END. When you write C# after pseudo-code, the pseudo-code lines translate into C# statements.',
      [
        'Pseudo-code to add two numbers:\nINPUT number1\nINPUT number2\ntotal = number1 + number2\nOUTPUT total',
        'AQA-style selection:\nIF mark >= 50 THEN\n  OUTPUT "Pass"\nELSE\n  OUTPUT "Fail"\nENDIF',
        'C# version of the same selection:\nif (mark >= 50) { Console.WriteLine("Pass"); } else { Console.WriteLine("Fail"); }'
      ],
      [
        ['pseudo-code', 'A structured way of writing an algorithm using English and programming-like keywords.'],
        ['assignment', 'Giving a value to a variable, such as total = price * quantity.'],
        ['selection', 'A choice between different instructions using IF, ELSE or CASE.'],
        ['iteration', 'Repeating instructions using a loop such as FOR, WHILE or REPEAT UNTIL.']
      ],
      [
        ['In pseudo-code, which keyword reads a value from the user?', 'INPUT', 'INPUT obtains data from the user, such as INPUT age.', 'The opposite of OUTPUT.'],
        ['Which keyword shows the end of an IF block in AQA pseudo-code?', 'ENDIF', 'An IF block is closed by ENDIF so the end of the selection is clear.', 'It is IF with END in front.'],
        ['What does the line total = price * 2 do?', 'assigns price times 2 to total;assigns to total;calculates total', 'The equals sign assigns the result of price * 2 to the variable total.', 'Look for the variable on the left of the equals sign.'],
        ['Which loop keyword pair repeats until a condition becomes true?', 'REPEAT UNTIL', 'REPEAT ... UNTIL repeats the body and then stops when the condition is true.', 'The condition is checked at the end.']
      ],
      [
        ['What is output by this pseudo-code if x = 4?\ny = x * 3\nOUTPUT y', 12, 'y = 4 * 3 = 12, so 12 is output.', 0, '12', 'Substitute x = 4 into x * 3.'],
        ['What is output by this pseudo-code if a = 5 and b = 2?\nIF a > b THEN\n  OUTPUT a\nELSE\n  OUTPUT b\nENDIF', 5, '5 > 2 is true, so the THEN branch outputs a, which is 5.', 0, '5', 'Test the condition first.']
      ],
      ['Which pseudo-code line correctly adds 1 to score?', ['score = score + 1', 'score + 1', 'IF score + 1', 'OUTPUT score + 1'], 0, 'Assignment needs a variable on the left: score = score + 1 stores the new value.', 'An assignment must store the result in a variable.'],
      {
        p: 'Write pseudo-code for an algorithm that inputs a number and outputs "positive" if it is greater than 0, otherwise outputs "not positive".',
        kp: [
          ['inputs a number', ['INPUT', 'input number', 'input n']],
          ['tests whether number is greater than 0 with IF', ['IF number > 0', 'IF n > 0', 'if number > 0 THEN', 'if n > 0 then']],
          ['outputs positive in the THEN branch', ['OUTPUT "positive"', 'output positive']],
          ['uses ELSE and ENDIF for the other branch', ['ELSE', 'OUTPUT "not positive"', 'ENDIF', 'output not positive']]
        ], min: 2,
        model: 'INPUT number\nIF number > 0 THEN\n  OUTPUT "positive"\nELSE\n  OUTPUT "not positive"\nENDIF',
        w: 'Use INPUT for data, IF ... THEN for the choice, ELSE for the other case and ENDIF to close it.',
        h: 'Start with INPUT, then an IF line testing number > 0.'
      })
    ,
    L('flowcharts-shapes', '3.1.1', 'foundation',
      'Flowcharts and their symbols',
      'Draw and read flowcharts using the correct symbols for input/output, process, decision, start and end.',
      'A flowchart shows an algorithm as a diagram. An oval shows Start or Stop. A parallelogram shows input or output. A rectangle shows a process such as a calculation or assignment. A diamond shows a decision with two labeled arrows, usually Yes and No. Arrows show the order in which steps run. Every flowchart needs a start, at least one path to a stop, and labels on decision branches so the reader knows which way to go.',
      [
        'A flowchart for checking age: Start → parallelogram "INPUT age" → diamond "age >= 18?" → Yes arrow to parallelogram "OUTPUT Adult", No arrow to parallelogram "OUTPUT Child" → Stop.',
        'A process box contains an instruction such as "total = total + 1". An input/output box contains "INPUT score" or "OUTPUT total".',
        'A diamond must have both exits labelled: "Yes" and "No". It is not a process box because it asks a question.'
      ],
      [
        ['flowchart', 'A diagram that represents an algorithm using standard shapes and arrows.'],
        ['decision', 'A step in a flowchart shown as a diamond with two branches, such as Yes and No.'],
        ['process', 'A flowchart rectangle showing an action such as a calculation or assignment.'],
        ['input/output', 'A flowchart parallelogram showing data entering or leaving the system.']
      ],
      [
        ['Which flowchart shape shows a decision?', 'diamond', 'A diamond is the decision symbol; it has two labelled branches.', 'It has four points.'],
        ['Which flowchart shape shows input or output?', 'parallelogram', 'Input and output use a parallelogram.', 'It leans to one side.'],
        ['Which shape shows Start or Stop?', 'oval;rounded rectangle;terminator', 'Start and Stop use an oval (sometimes called a terminator).', 'It is rounded.'],
        ['Which shape shows a calculation or assignment?', 'rectangle;process box;process', 'A rectangle is a process box, used for assignments and calculations.', 'It has four right angles and no slant.']
      ],
      [
        ['A flowchart has 4 decision diamonds in a row, each with a Yes path that stops. What is the maximum number of Stop ovals needed?', 4, 'Each decision can stop on its Yes branch, so one stop per decision gives 4 stops.', 0, '4', 'One stop per decision branch.'],
        ['A flowchart has 3 input/output boxes, 5 process boxes and 2 decision diamonds. How many of these shapes are processing shapes?', 5, 'Only the 5 process rectangles are processing shapes; input/output and decisions are different symbols.', 0, '5', 'Count only the process rectangles.']
      ],
      ['Which symbol and label pair is correct for asking "Is score >= 50?"', ['Rectangle labelled "score >= 50"', 'Diamond with Yes and No branches', 'Parallelogram labelled "score >= 50"', 'Oval labelled "Yes" and "No"'], 1, 'A question is a decision, so it needs a diamond with two labelled branches.', 'A question is a decision, not a process.'],
      {
        p: 'Describe the symbols you would use to draw a flowchart that inputs a number and outputs its double.',
        kp: [
          ['oval for Start and Stop', ['oval', 'start', 'stop', 'terminator']],
          ['parallelogram for input and output', ['parallelogram', 'INPUT', 'OUTPUT']],
          ['rectangle for the calculation double', ['rectangle', 'process', 'total = n * 2', 'double = number * 2', 'multiply by 2']],
          ['arrows show the order of steps', ['arrow', 'arrows', 'flow', 'order']]
        ], min: 2,
        model: 'Use an oval for Start and Stop, parallelograms for INPUT number and OUTPUT result, and a rectangle for the process result = number * 2. Arrows connect the shapes in order.',
        w: 'Match each step to the correct symbol: oval, parallelogram, rectangle and arrows.',
        h: 'Start and Stop are ovals; input and output are parallelograms; the calculation is a rectangle.'
      })
    ,
    L('inputs-processing-outputs', '3.1.1', 'foundation',
      'Inputs, processing and outputs',
      'Identify the inputs, processing and outputs in a simple algorithm and explain what each part does.',
      'Every useful algorithm takes inputs, processes them and produces outputs. Inputs are the data that enter the algorithm, such as values typed by a user or read from a sensor. Processing is the work done on the data: calculations, comparisons, searches or decisions. Outputs are the results shown, stored or sent onward. Identifying these three parts helps you check that an algorithm makes sense: if there is no way for data to enter, or no result leaves, the algorithm is incomplete.',
      [
        'A program takes price and quantity as inputs, calculates total = price * quantity as processing, and outputs total as the result.',
        'A quiz program inputs an answer, compares it with the correct answer, updates the score and outputs "Correct" or "Wrong".',
        'In a temperature alarm, the input is the sensor reading, the processing is checking whether it is above 30 degrees, and the output is switching on the alarm.'
      ],
      [
        ['input', 'Data that enters an algorithm or program from a user, sensor or file.'],
        ['processing', 'The work an algorithm does on data, such as a calculation or comparison.'],
        ['output', 'The result an algorithm produces, such as text on screen or a value saved.'],
        ['algorithm', 'A sequence of steps that turns inputs into outputs to complete a task.']
      ],
      [
        ['In "INPUT price, total = price * 1.2, OUTPUT total", what is the input?', 'price', 'price is read in with INPUT, so it enters the algorithm.', 'Look after the word INPUT.'],
        ['In "INPUT price, total = price * 1.2, OUTPUT total", what is the output?', 'total', 'OUTPUT displays total, so it is the result produced by the algorithm.', 'Look after the word OUTPUT.'],
        ['In "INPUT price, total = price * 1.2, OUTPUT total", what is the processing?', 'total = price * 1.2;multiply price by 1.2', 'Multiplying price by 1.2 is the calculation that turns the input into the output.', 'It is the line that does the calculation.'],
        ['A sensor sends a reading to a program that turns on a fan. What is the input?', 'sensor reading;temperature reading;reading', 'The sensor reading enters the program, so it is the input.', 'What data comes into the system?']
      ],
      [
        ['A program inputs 6 items at 250 each. What is the output total?', 1500, '6 × 250 = 1500.', 0, '1500', 'Multiply quantity by price.'],
        ['A program adds 3 numbers: inputs are 14, 9 and 7. What output is produced?', 30, '14 + 9 + 7 = 30.', 0, '30', 'Add the three inputs.']
      ],
      ['Which of these is an output rather than an input?', ['A temperature reading from a sensor', 'A name typed on a keyboard', 'A message printed on screen', 'A number read from a file'], 2, 'Printing a message on screen sends a result out, so it is an output. The others bring data in.', 'Inputs enter the program; outputs leave it.'],
      {
        p: 'A program inputs a student mark out of 100 and outputs "Pass" when the mark is at least 40. Identify the input, processing and output.',
        kp: [
          ['input is the student mark', ['input is the mark', 'input mark', 'mark is the input', 'mark out of 100']],
          ['processing compares the mark with 40', ['compares', 'mark >= 40', 'at least 40', 'check if']],
          ['output is Pass or Fail on screen', ['output is Pass', 'outputs Pass', 'output Pass or Fail', 'Pass/Fail']]
        ], min: 2,
        model: 'The input is the student mark out of 100. The processing compares the mark with 40 to check whether mark >= 40. The output is a message on screen: "Pass" if the mark is at least 40, otherwise "Fail".',
        w: 'Inputs are data entering, processing is the comparison, outputs are the messages shown.',
        h: 'Say what enters, what the computer checks, and what is displayed.'
      })
    ,
    L('trace-tables-purpose', '3.1.1', 'core',
      'Trace tables and determining purpose',
      'Use a trace table to follow an algorithm, check variable values after each step and work out what the algorithm does.',
      'A trace table has one column for each variable and one column for output. You write a new row each time a value changes, usually after each iteration of a loop, and record the current value of every variable and anything printed. To trace by hand, start with the initial values, then follow each statement in order. Include an output column or write printed values beside the row. Once the table is complete, look at the outputs or final values to work out the purpose of the algorithm, such as adding a list, counting matches or finding a maximum.',
      [
        'Trace:\ntotal = 0\nFOR i = 1 TO 3\n  total = total + i\nENDFOR\nOUTPUT total\nRows: i=1 total=1; i=2 total=3; i=3 total=6. Purpose: total of the numbers 1 to 3; output 6.',
        'Trace:\ncount = 0\nINPUT word = "hello"\nFOR each letter in word\n  IF letter = "l" THEN count = count + 1\nENDFOR\nOUTPUT count\nThe variable count ends at 2, so the algorithm counts how many times the letter l appears.'
      ],
      [
        ['trace table', 'A table that records the value of each variable after each step or loop iteration.'],
        ['iteration', 'One complete pass through the body of a loop.'],
        ['variable', 'A named storage location whose value can change while a program runs.'],
        ['output column', 'The column in a trace table that records what the algorithm prints.']
      ],
      [
        ['In a trace table, what should the first row usually show?', 'initial values;starting values;the starting values', 'The first row records the starting values before the loop runs, such as total = 0.', 'Start before the first step runs.'],
        ['What does one row of a trace table usually represent?', 'the values after one step or iteration;values after each iteration;one iteration', 'A row shows the variable values after a step or one pass through a loop.', 'Think about each pass of a loop.'],
        ['If a trace table has columns for i, total and output, which is printed at the end?', 'output', 'The output column records what is printed; i and total are variable values.', 'Which column is not a variable?'],
        ['What is a trace table used for?', 'to find values or the purpose of an algorithm;to follow an algorithm;to work out purpose', 'A trace table tracks values step by step so you can find a final value or work out what the algorithm does.', 'It helps you follow an algorithm.']
      ],
      [
        ['Trace this algorithm and give the final value of total:\ntotal = 0\nFOR i = 1 TO 4\n  total = total + i^2\nENDFOR\nOUTPUT total', 30, 'The loop adds 1, 4, 9 and 16: 1 + 4 + 9 + 16 = 30.', 0, '30', 'List the squares of 1, 2, 3 and 4, then add them.'],
        ['Trace and output the final value of x:\nx = 10\nFOR i = 1 TO 3\n  x = x - 2\nENDFOR\nOUTPUT x', 4, 'x starts at 10 and subtracts 2 three times: 10 → 8 → 6 → 4, so the output is 4.', 0, '4', 'Subtract 2 on each of the 3 passes.']
      ],
      ['What is most likely the purpose of an algorithm with inputs "first name" and "surname", which joins them with a space and outputs the result?', ['Count the letters in a name', 'Create a full name from a first name and surname', 'Sort a list of names', 'Find the length of the surname'], 1, 'The algorithm joins first name, a space and surname, so it builds a full name. It does not count, sort or take a length.', 'Read what the output is made from.'],
      {
        p: 'Trace this algorithm and state its purpose:\nsum = 0\nFOR n = 1 TO 5\n  sum = sum + n\nENDFOR\nOUTPUT sum',
        kp: [
          ['final value is 15', ['15']],
          ['adds the whole numbers from 1 to 5', ['sum of the numbers', 'adds the numbers 1 to 5', '1 + 2 + 3 + 4 + 5', 'total of 1 to 5', 'sum of 1 to 5']],
          ['loop runs five times or shows trace values', ['loop runs 5 times', 'runs five times', '1, 2, 3, 4, 5', 'i=1', 'n = 1']]
        ], min: 2,
        model: 'The trace adds 1, 2, 3, 4 and 5: 1 + 2 + 3 + 4 + 5 = 15. The loop runs five times, so the purpose is to add the whole numbers from 1 to 5 and output their sum.',
        w: 'Track sum after each pass, then describe what the added numbers have in common.',
        h: 'Write sum after each pass: 1, 3, 6, 10, 15.'
      })
    ,
    L('simple-algorithms-purpose', '3.1.1', 'core',
      'Reading algorithms by inspection',
      'Work out the purpose of a simple algorithm by inspecting its inputs, comparisons, loops and output.',
      'Visual inspection means reading an algorithm carefully without running it, looking for patterns: a loop that adds to a total sums values; a loop that compares each item with the current maximum finds the largest; an IF that checks a condition and prints a message classifies data. Look at the inputs, the loop bounds, any accumulator variables, the condition in an IF and the final OUTPUT. Then describe the purpose in one sentence that says what data goes in and what result comes out. Test your guess with one small example.',
      [
        'Algorithm: total = 0; FOR i = 1 TO 10: total = total + i; OUTPUT total. By inspection it adds 1 to 10, so its purpose is to find the sum of the first 10 whole numbers.',
        'Algorithm: largest = list[0]; FOR each x in list: IF x > largest THEN largest = x; OUTPUT largest. The comparison keeps the biggest value seen, so the purpose is to find the maximum item.',
        'Algorithm: count = 0; FOR each mark in marks: IF mark >= 40 THEN count = count + 1; OUTPUT count. It counts how many marks are at least 40 (the passes).'
      ],
      [
        ['visual inspection', 'Understanding an algorithm by reading its steps carefully rather than running it.'],
        ['accumulator', 'A variable that builds up a total or count over several iterations.'],
        ['maximum', 'The largest value in a set or list.'],
        ['condition', 'An expression that is either true or false and controls a selection or loop.']
      ],
      [
        ['What does an accumulator variable usually start as when adding numbers?', '0;zero', 'An accumulator for a sum or count starts at 0 so the first added value is correct.', 'Start with nothing collected.'],
        ['An algorithm sets largest = list[0] then replaces largest when x > largest. What does it find?', 'the largest value;maximum;the maximum', 'Keeping the bigger value whenever x > largest finds the maximum.', 'Look at the greater-than comparison.'],
        ['An algorithm counts marks with IF mark >= 40. What is it counting?', 'marks at least 40;passes;marks that pass;number of marks 40 or more', 'The condition mark >= 40 is true for marks of 40 or more, so it counts passes.', 'Read the threshold in the condition.'],
        ['If a loop is FOR i = 1 TO 6, how many times does the loop body run?', '6;six', 'The loop includes both 1 and 6, so it runs 6 times.', 'Count 1 to 6 inclusive.']
      ],
      [
        ['What is output by an algorithm that counts how many values in [4, 9, 2, 9, 5] are greater than 4?', 3, 'The values greater than 4 are 9, 9 and 5, so the count is 3.', 0, '3', 'Check each value against > 4.'],
        ['What is the final value of best if best starts at 3 and is replaced whenever a value is greater than best, for values [5, 2, 8, 4]?', 8, 'Start 3; 5 > 3 so best = 5; 2 is not; 8 > 5 so best = 8; 4 is not. Final best = 8.', 0, '8', 'Update best only when a value is larger.']
      ],
      ['An algorithm sets total = 0 and for every even number from 2 to 10 does total = total + n. What is its purpose?', ['Count the even numbers from 2 to 10', 'Add the even numbers from 2 to 10', 'Find the largest even number up to 10', 'Multiply the numbers 2 to 10'], 1, 'The accumulator adds each even number (2 + 4 + 6 + 8 + 10), so it finds their sum.', 'Look at the accumulator action total = total + n.'],
      {
        p: 'A function takes a list of prices and returns a value. It starts with highest = 0, then for each price checks IF price > highest THEN highest = price, and finally returns highest. Describe its purpose and say what it would return for [12, 7, 19, 4].',
        kp: [
          ['finds the highest or maximum price', ['highest price', 'maximum price', 'largest price', 'find the maximum', 'maximum']],
          ['returns 19 for the list', ['19']],
          ['explains that it compares each price with the current highest', ['compares each price', 'checks if price > highest', 'replaces highest when a larger price', 'keeps the largest']]
        ], min: 2,
        model: 'The algorithm finds the highest price in the list. It compares each price with the current highest value and replaces highest when it finds a larger price. For [12, 7, 19, 4], it returns 19.',
        w: 'The IF keeps the largest price seen, so the variable highest ends as the maximum. For that list the largest value is 19.',
        h: 'Compare each price with highest in turn and note the final value.'
      })
    ,
    L('algorithm-efficiency', '3.1.2', 'core',
      'Comparing the efficiency of algorithms',
      'Explain why one algorithm can be more efficient than another and compare algorithms by how many steps they take.',
      'More than one algorithm can solve the same problem: you can search a list linearly or by binary search, and you can sort with bubble sort or merge sort. In AQA 8525, efficiency comparisons focus on time efficiency: how many steps or comparisons an algorithm needs as the amount of data grows. A linear search on n items may check up to n items, while binary search on a sorted list checks about log2(n) items. Bubble sort uses nested loops and many comparisons, while merge sort splits and merges halves and needs fewer comparisons for large lists. Smaller numbers of steps mean faster completion, especially with big data.',
      [
        'For a sorted list of 1000 items, linear search may check all 1000 items in the worst case, while binary search needs at most about 10 comparisons.',
        'Bubble sort on 1000 items makes hundreds of thousands of comparisons, while merge sort needs roughly 10,000, so merge sort is more time efficient for large lists.',
        'Counting steps is enough: if algorithm A takes 50 steps and algorithm B takes 20 steps for the same input, B is more efficient in time.'
      ],
      [
        ['efficiency', 'How well an algorithm uses time or resources; in 8525 comparisons focus on time.'],
        ['time efficiency', 'How many steps or operations an algorithm takes to solve a problem.'],
        ['worst case', 'The input or situation that makes an algorithm take the largest number of steps.'],
        ['binary search', 'A search on a sorted list that checks the middle item and halves the remaining list each time.']
      ],
      [
        ['Which search is generally more time efficient on a large sorted list?', 'binary search', 'Binary search halves the list each step, so it uses far fewer comparisons than linear search on large sorted lists.', 'Which one splits the problem in half?'],
        ['Which sort usually takes fewer comparisons on large lists: bubble sort or merge sort?', 'merge sort', 'Merge sort divides the list and merges sorted lists, giving fewer comparisons than bubble sort on large data.', 'Think divide and conquer.'],
        ['True or false: an algorithm with more steps for the same input is more time efficient.', 'false', 'More steps usually means less time efficient; fewer steps means faster.', 'Compare the number of steps.'],
        ['What is the worst-case number of checks for a linear search on 100 items?', '100;one hundred', 'In the worst case the item is last or missing, so linear search checks all 100 items.', 'It may check every item.']
      ],
      [
        ['Algorithm A takes 40 steps and algorithm B takes 15 steps on the same input. How many steps does A take more than B?', 25, '40 - 15 = 25 steps.', 0, '25', 'Subtract the smaller step count.'],
        ['A linear search on 50 items checks 50 items in the worst case. A binary search checks at most 6. How many fewer checks is that?', 44, '50 - 6 = 44 fewer checks.', 0, '44', 'Subtract 6 from 50.']
      ],
      ['Two algorithms solve the same problem. Algorithm A uses 120 steps; algorithm B uses 80 steps. Which statement is correct?', ['A is more time efficient than B', 'B is more time efficient than A', 'They are equally efficient', 'Neither can be compared without adding more memory'], 1, 'Fewer steps means B takes less time, so B is more time efficient for this input.', 'Fewer steps means faster in time efficiency.'],
      {
        p: 'Explain what is meant by the time efficiency of an algorithm and give one reason why a more efficient algorithm is useful.',
        kp: [
          ['efficiency is the number of steps or time an algorithm takes', ['number of steps', 'how many steps', 'time an algorithm takes', 'amount of time', 'steps needed', 'operations']],
          ['fewer steps means it finishes faster or handles more data', ['finishes faster', 'runs faster', 'quicker', 'handles more data', 'larger data', 'less time']],
          ['example comparison such as linear vs binary or bubble vs merge', ['binary search', 'linear search', 'merge sort', 'bubble sort', 'comparison']]
        ], min: 2,
        model: 'Time efficiency means how many steps or how much time an algorithm takes to solve a problem. A more efficient algorithm uses fewer steps, so it finishes faster and can handle larger data sets, for example binary search uses fewer comparisons than linear search on a sorted list.',
        w: 'Say that efficiency is about steps or time, then link fewer steps to faster results or bigger inputs.',
        h: 'Start with "Time efficiency is..." and mention fewer steps.'
      })
    ,
    L('comparing-algorithms', '3.1.2', 'stretch',
      'Comparing algorithm efficiency: step counts and growth',
      'Compare algorithms for the same problem using step counts and explain how their work grows as the input gets larger.',
      'Algorithm efficiency means how many steps an algorithm takes to solve a problem. Two algorithms can solve the same problem with different numbers of steps. For example, linear search may check every item in a list, while binary search halves the list each time. Bubble sort repeatedly compares adjacent pairs, while merge sort splits the list and merges sorted halves. For large inputs, an algorithm whose step count grows more slowly is more time efficient. In AQA 8525 you only compare time efficiency, not formal Big-O notation: count or estimate steps, identify the worst case, and explain why fewer steps means faster completion on large data.',
      [
        'Example 1: a linear search on a sorted list of 8 items may check 8 items, while binary search needs at most 3 comparisons (log2(8) = 3).',
        'Example 2: for 100 items, bubble sort can make about 100 × 99 / 2 = 4950 comparisons, while merge sort needs about 100 × log2(100) ≈ 664 comparisons.',
        'Example 3: two algorithms for the same task take 2n steps and 5n steps. The first always takes fewer steps for n > 0, so it is more efficient in time.',
        'Example 4: an algorithm that checks every pair of items among 20 items makes 20 × 19 / 2 = 190 pairs, while a single pass through the list checks only 20 items.'
      ],
      [
        ['algorithmic efficiency', 'A comparison of how many steps or resources an algorithm needs as its input grows.'],
        ['linear time', 'Work grows in direct proportion to the input size, such as checking each item once.'],
        ['input size', 'The amount of data an algorithm must process, often written n.'],
        ['divide and conquer', 'Breaking a problem into smaller parts, solving them and combining the results, as merge sort does.']
      ],
      [
        ['If n = 8, how many comparisons does binary search need at most?', '3', 'log2(8) = 3, because halving 8 gives 4, 2, 1.', 'Halve 8 until you reach 1.'],
        ['For n = 16, how many comparisons does binary search need at most?', '4', 'log2(16) = 4; 16 → 8 → 4 → 2 → 1.', 'Halve 16 four times to reach 1.'],
        ['Which grows faster: n^2 work or n work?', 'n^2;n squared', 'n^2 grows faster than n, so an algorithm doing n^2 steps becomes much slower as n grows.', 'Test with n = 10: 10^2 = 100 versus 10.'],
        ['If n = 10, how many comparisons can bubble sort make at most?', '45', 'n(n-1)/2 = 10 × 9 / 2 = 45 comparisons.', 'Use n(n - 1) / 2.']
      ],
      [
        ['For n = 32, how many comparisons does binary search need at most?', 5, 'log2(32) = 5 since 2^5 = 32.', 0, '5', 'Halve 32 until 1.'],
        ['How many comparisons does bubble sort make at most for 12 items?', 66, '12 × 11 / 2 = 66 comparisons.', 0, '66', 'Use n(n - 1) / 2.']
      ],
      ['Algorithm A does n^2 steps and algorithm B does n log2 n steps. Which is more time efficient for large n?', ['A, because n^2 is larger', 'B, because n log2 n grows more slowly', 'They are always equal', 'A, because it has fewer loops'], 1, 'For large n, n^2 grows much faster than n log2 n, so B takes fewer steps and is more time efficient.', 'Test large n such as 100: 10,000 versus about 664.'],
      {
        p: 'Explain why merge sort is usually more time efficient than bubble sort for large lists. Use numbers of comparisons in your answer.',
        kp: [
          ['merge sort splits the list into halves and merges them', ['splits', 'halves', 'divide', 'merge sorted']],
          ['bubble sort compares adjacent pairs repeatedly', ['adjacent', 'swaps', 'nested loops', 'repeated passes', 'pairs']],
          ['merge sort grows like n log n while bubble sort grows like n squared', ['n log n', 'n^2', 'n squared', 'fewer comparisons', 'grows slower']],
          ['for 100 items merge sort needs about 664 comparisons while bubble sort can need 4950', ['4950', '664', '100 x 99', 'about 10 times']]
        ], min: 3,
        model: 'Merge sort splits the list into halves, sorts the halves and merges them, so its work grows about n log2 n; for 100 items that is roughly 664 comparisons. Bubble sort repeatedly compares adjacent pairs and swaps them, so its worst case grows like n(n-1)/2; for 100 items that is 4950 comparisons. Merge sort is therefore more time efficient for large lists.',
        w: 'Compare divide-and-conquer work with repeated adjacent swaps, and show how n log n is smaller than n squared for large n.',
        h: 'Use the 100-item numbers: 4950 for bubble sort versus about 664 for merge sort.'
      }, { rich: true,
        analogy: 'Imagine sorting a huge pile of cards. Bubble sort keeps scanning the whole pile for adjacent cards to swap. Merge sort splits the pile into small stacks, sorts each stack, then merges sorted stacks. Splitting and merging means fewer total comparisons on a big pile.',
        formal: 'Step 1: identify what each algorithm does with each item. Step 2: count comparisons or steps as a function of n. Bubble sort uses nested loops and at most n(n-1)/2 comparisons; binary search uses log2 n decisions on a sorted list; merge sort splits into halves and merges in about n log2 n comparisons. Step 3: compare growth: for large n, log2 n < n < n log2 n < n^2, so algorithms with smaller growth are more time efficient.',
        faded: {
          prompt: 'Complete the last step: bubble sort makes at most n(n-1)/2 comparisons. How many comparisons for n = 8?',
          steps: ['Substitute n = 8 into 8 × 7 / 2.', '8 × 7 = 56', '56 / 2 = ?'],
          answer: '28', accept: ['28'],
          hint: 'Divide 56 by 2.',
          why: '8 × 7 / 2 = 56 / 2 = 28 comparisons.'
        },
        misconception: 'cs-trace-loop',
        reteach: 'Compare algorithms by counting steps as n grows. Binary search halves the problem, merge sort splits and merges, and bubble sort uses nested passes with about n(n-1)/2 comparisons.',
        teachBack: [
          'Efficiency in 8525 compares the number of steps or time an algorithm needs as input size grows.',
          'Binary search on a sorted list needs about log2 n comparisons, while linear search may need n.',
          'Bubble sort makes about n(n-1)/2 comparisons, while merge sort splits and merges in about n log2 n.',
          'A smaller growth in comparisons means better time efficiency for large inputs.'
        ]
      })
    ,
    L('linear-search', '3.1.3', 'foundation',
      'Linear search',
      'Explain and trace a linear search on an unsorted or sorted list, and state its best and worst case.',
      'Linear search checks items one by one from the start of the list until it finds the target or reaches the end. It works on any list, sorted or unsorted. For each position, compare the list item with the target: if it matches, return the position or True; if not, move to the next item. If the loop ends without a match, return not found (often -1 or False). Its best case is 1 comparison when the target is first. Its worst case is n comparisons for n items when the target is last or missing.',
      [
        'Search for 7 in [3, 9, 7, 4]: compare 3 (no), compare 9 (no), compare 7 (yes) → found at position 2 (counting from 0). Three comparisons.',
        'Pseudo-code:\nFOR i = 0 TO length(list) - 1\n  IF list[i] = target THEN RETURN i\nENDFOR\nRETURN -1',
        'C# linear search:\nfor (int i = 0; i < items.Length; i++) { if (items[i] == target) return i; }\nreturn -1;'
      ],
      [
        ['linear search', 'A search that checks each item in order from the start until the target is found or the list ends.'],
        ['target', 'The value being searched for in a list or data set.'],
        ['unsorted list', 'A list whose items are not in a sorted order; linear search still works on it.'],
        ['worst case', 'The input that makes the algorithm take the most steps, such as the target being last or missing.']
      ],
      [
        ['Which algorithm works on an unsorted list: linear search or binary search?', 'linear search', 'Linear search checks every item in order, so it works on unsorted data; binary search needs sorted data.', 'Which one checks every item one by one?'],
        ['What is the best-case number of comparisons for linear search?', '1;one', 'If the first item is the target, linear search stops after one comparison.', 'Target is first in the list.'],
        ['What is the worst-case number of comparisons for linear search on 20 items?', '20;twenty', 'If the target is last or not present, all 20 items are checked.', 'It may have to check every item.'],
        ['What is returned when a linear search does not find the target?', 'not found;-1;false', 'After checking every item, the search reports not found, often coded as -1 or False.', 'The loop ends without a match.']
      ],
      [
        ['A linear search checks 7 items before finding the target at the 8th item. How many comparisons were made?', 8, 'The 7 non-matching items plus the matching 8th item gives 8 comparisons.', 0, '8', 'Include the successful comparison.'],
        ['A list has 15 items and linear search checks 6 items without a match before reaching the end. How many items are left unchecked?', 9, '15 - 6 = 9 items left unchecked.', 0, '9', 'Subtract the checked items from 15.']
      ],
      ['In a linear search for target 5 on list [2, 4, 5, 8], how many comparisons are needed?', ['2', '3', '4', '1'], 1, 'Compare 2 (no), 4 (no), 5 (yes): 3 comparisons.', 'Count each item compared until the match.'],
      {
        p: 'Describe the steps of a linear search for a target value in a list, and state its worst-case number of comparisons for 100 items.',
        kp: [
          ['start at the first item and compare with target', ['start at the first', 'compare each item', 'compare the first', 'beginning', 'one by one']],
          ['stop when found or reach the end', ['stop when found', 'until the target', 'end of the list', 'if found', 'if not found']],
          ['worst case is 100 comparisons', ['100', '100 comparisons', 'all 100']]
        ], min: 2,
        model: 'Start at the first item and compare it with the target. If it matches, stop and report the position. If not, move to the next item and repeat. After the last item, report not found. For 100 items the worst case is 100 comparisons when the target is last or missing.',
        w: 'Linear search moves through the list in order; the worst case checks all 100 items.',
        h: 'Say where it starts, when it stops, and how many checks in the worst case.'
      })
    ,
    L('binary-search', '3.1.3', 'core',
      'Binary search',
      'Explain and trace a binary search on a sorted list, including the middle item, discarding a half and stopping conditions.',
      'Binary search is a fast search that only works on a sorted list. It finds the middle item of the current search range and compares it with the target. If they match, the item is found. If the middle item is too small, the target must be in the right half, so the left half is discarded. If the middle item is too large, the target must be in the left half, so the right half is discarded. The algorithm repeats on the remaining half until the target is found or the range becomes empty. Each comparison halves the number of items left, so binary search needs at most about log2 n comparisons for n sorted items.',
      [
        'Search for 23 in sorted list [3, 8, 12, 19, 23, 31, 40]: middle is 19. 23 > 19, so discard left half including 19. Remaining [23, 31, 40], middle is 31. 23 < 31, discard right half. Remaining [23], middle is 23: found in 3 comparisons.',
        'Search for 5 in [2, 4, 6, 8]: middle (lower middle) 4. 5 > 4, discard left half. Remaining [6, 8], middle 6. 5 < 6, discard 6 and 8; remaining empty, so 5 is not found.',
        'Pseudo-code:\nlow = 0\nhigh = length(list) - 1\nWHILE low <= high\n  mid = (low + high) DIV 2\n  IF list[mid] = target THEN RETURN mid\n  ELSE IF list[mid] < target THEN low = mid + 1\n  ELSE high = mid - 1\nENDWHILE\nRETURN -1',
        'For 16 sorted items, binary search needs at most 4 comparisons because 16 → 8 → 4 → 2 → 1.'
      ],
      [
        ['binary search', 'A search on a sorted list that checks the middle item and discards half the list each time.'],
        ['sorted list', 'A list arranged in order, such as smallest to largest, which binary search requires.'],
        ['midpoint', 'The middle item of the current search range, calculated as (low + high) DIV 2.'],
        ['discard', 'To remove the half of the list that cannot contain the target.']
      ],
      [
        ['What must be true about a list before binary search can be used?', 'it must be sorted;sorted;in order', 'Binary search decides which half to discard by comparing with the middle, so the list must be sorted.', 'Think about order.'],
        ['Which item does binary search compare first?', 'the middle item;middle;midpoint', 'Binary search always starts with the middle item of the current range.', 'It splits the list in half first.'],
        ['If the middle item is smaller than the target, which half is discarded?', 'the left half;left;lower half', 'If the middle is smaller than the target, the target must be to the right, so the left half is discarded.', 'The target is larger, so look to the right.'],
        ['How many comparisons does binary search need at most for 8 sorted items?', '3;three', '8 → 4 → 2 → 1 takes 3 halvings, so at most 3 comparisons.', 'Halve 8 until one item is left.']
      ],
      [
        ['Trace binary search for 31 in [3, 8, 12, 19, 23, 31, 40]. How many comparisons are needed?', 2, 'First middle is 19 (31 > 19), remaining [23, 31, 40] with middle 31, found on comparison 2.', 0, '2', 'First compare 19, then the middle of the right half.'],
        ['For a sorted list of 32 items, what is the maximum number of comparisons for binary search?', 5, 'Halving 32 gives 16, 8, 4, 2, 1: 5 comparisons at most.', 0, '5', 'Count how many times you can halve 32 until 1.']
      ],
      ['Binary search is looking for 10 in sorted list [2, 5, 8, 10, 14, 20, 25]. Which item is compared first?', ['2', '10', '14', '20'], 1, 'There are 7 items, so the middle item is at index 3, which is 10. It is found immediately.', 'Find the middle position of 7 items (the 4th item).'],
      {
        p: 'Describe how binary search finds a number in a sorted list. Include what happens when the middle value is too small and when the search stops.',
        kp: [
          ['compare the middle item with the target', ['middle item', 'middle value', 'midpoint', 'middle number', 'middle']],
          ['if too small discard left half, if too large discard right half', ['discard left', 'discard the left', 'discard right', 'discard the right', 'ignore left', 'ignore right', 'too small', 'too large']],
          ['repeat on remaining half until found or empty', ['repeat', 'until found', 'until the list is empty', 'one item left', 'no items left', 'remaining half']]
        ], min: 2,
        model: 'Compare the middle item of the sorted list with the target. If it matches, the search ends. If the middle item is too small, discard the left half and search the right half; if it is too large, discard the right half and search the left half. Repeat on the remaining half until the target is found or the remaining list is empty.',
        w: 'Binary search halves a sorted list each step and discards the half that cannot contain the target.',
        h: 'Start with the middle item, then say which half is thrown away.'
      }, { rich: true,
        analogy: 'Binary search is like finding a word in a dictionary. You open near the middle, see whether your word comes before or after that page, and ignore the half that cannot contain it. Each check halves the pages left.',
        formal: 'Step 1: set low to the first index and high to the last index of the sorted list. Step 2: calculate mid = (low + high) DIV 2 and compare list[mid] with target. Step 3: if equal, return mid; if list[mid] < target, set low = mid + 1; if list[mid] > target, set high = mid - 1. Step 4: repeat while low <= high. If the range becomes empty, return not found. Each iteration halves the range.',
        faded: {
          prompt: 'Complete the last step: searching for 40 in [5, 10, 15, 20, 25, 30, 35, 40]. After checking 20 (too small), the list becomes [25, 30, 35, 40]. What is the next middle item?',
          steps: ['The remaining list is [25, 30, 35, 40].', 'There are 4 items; the lower middle is index 1 of this range.', 'Item at that position is ?'],
          answer: '30', accept: ['30'],
          hint: 'The list is 25, 30, 35, 40; pick the second item.',
          why: 'For [25, 30, 35, 40] the middle index is (0 + 3) DIV 2 = 1, which holds 30.'
        },
        misconception: 'cs-off-by-one',
        reteach: 'Binary search needs a sorted list. Compare the middle item, discard the half that cannot contain the target, and repeat until the target is found or the range is empty. Use DIV 2 for the middle index and update low = mid + 1 or high = mid - 1.',
        teachBack: [
          'Binary search only works on a sorted list.',
          'It compares the middle item and discards the left half if the target is larger, or the right half if the target is smaller.',
          'It repeats on the remaining half until the target is found or the list is empty.',
          'It needs about log2 n comparisons, far fewer than linear search on large lists.'
        ]
      })
    ,
    L('compare-linear-binary-search', '3.1.3', 'core',
      'Comparing linear and binary search',
      'Compare linear and binary search on data order, number of comparisons and best use cases.',
      'Linear search works on any list, sorted or not, and checks items one by one. Its best case is 1 comparison and its worst case is n comparisons for n items. Binary search is much faster on large sorted lists: it checks the middle and halves the range each time, needing at most about log2 n comparisons. However, binary search cannot be used on unsorted data unless you sort it first, and sorting itself takes time. Choose linear search for small or unsorted lists; choose binary search for large sorted lists that are searched often.',
      [
        'A list of 1000 items: linear search worst case 1000 comparisons; binary search about 10 comparisons, but only if the list is sorted.',
        'For a 5-item unsorted list, linear search needs at most 5 comparisons. Sorting first then binary searching would cost more steps for one search.',
        'A dictionary is sorted, so binary search suits lookups; a pile of unlabelled photos is unsorted, so linear search is the practical choice.'
      ],
      [
        ['linear search', 'Checks items one by one; works on any order; worst case n comparisons.'],
        ['binary search', 'Halves a sorted list; needs sorted data; worst case about log2 n comparisons.'],
        ['precondition', 'Something that must be true before an algorithm works, such as a sorted list for binary search.'],
        ['comparison', 'One check of an item or middle value against the target.']
      ],
      [
        ['Which search needs the list to be sorted?', 'binary search', 'Binary search decides which half to discard, which only works if the list is in order.', 'One of them requires order.'],
        ['Which search is usually better for a small unsorted list?', 'linear search', 'Linear search works without sorting and is simple for small lists.', 'No sorting needed.'],
        ['For 64 sorted items, how many comparisons does binary search need at most?', '6;six', '64 → 32 → 16 → 8 → 4 → 2 → 1 is 6 halvings.', '2^6 = 64.'],
        ['Which search has a worst case of n comparisons for n items?', 'linear search', 'If the target is last or missing, linear search checks all n items.', 'One search may check every item.']
      ],
      [
        ['How many comparisons does linear search need in the worst case for 200 items?', 200, 'Worst case linear search checks every one of the 200 items.', 0, '200', 'It checks all items in the worst case.'],
        ['How many comparisons does binary search need at most for 64 sorted items?', 6, 'Halving 64 takes 6 steps to reach 1 item.', 0, '6', 'Count halvings from 64 to 1.']
      ],
      ['Which statement best compares linear and binary search?', ['Binary search works on unsorted lists and is always faster', 'Linear search needs sorted data; binary search does not', 'Binary search is faster on large sorted lists but needs sorted data', 'Linear search always uses fewer comparisons than binary search'], 2, 'Binary search is faster on large sorted lists, but it requires the list to be sorted; linear search works on any order.', 'Remember the sorting requirement for binary search.'],
      {
        p: 'Compare linear search and binary search. Give one advantage and one disadvantage of each.',
        kp: [
          ['linear search works on unsorted data or is simpler', ['works on unsorted', 'any order', 'does not need sorting', 'simple', 'no sorting']],
          ['linear search is slow on large lists or needs up to n comparisons', ['slow on large', 'n comparisons', 'checks every item', 'worst case n', 'many comparisons']],
          ['binary search is faster on large sorted lists or uses log2 n comparisons', ['faster', 'fewer comparisons', 'log2', 'halves', 'large sorted']],
          ['binary search needs sorted data or sorting first', ['needs sorted', 'must be sorted', 'requires sorted', 'sorting first', 'cannot use unsorted']]
        ], min: 3,
        model: 'Linear search works on any list, even unsorted data, and is simple to implement, but it can need up to n comparisons, which is slow for large lists. Binary search is much faster on large sorted lists, needing about log2 n comparisons, but it requires the data to be sorted first, so it cannot be used directly on an unsorted list.',
        w: 'Give one clear advantage and disadvantage for each search, mentioning data order and comparisons.',
        h: 'Use sorted vs unsorted and n vs log2 n comparisons.'
      })
    ,
    L('bubble-sort', '3.1.4', 'core',
      'Bubble sort',
      'Explain and trace bubble sort, including adjacent comparisons, swaps and repeated passes until sorted.',
      'Bubble sort sorts a list by repeatedly comparing adjacent items and swapping them if they are in the wrong order. Each pass moves the largest remaining item to the end of the unsorted part, like a bubble rising. After the first pass the last item is in place; after the second pass the last two are in place. The algorithm stops when a complete pass makes no swaps, or after n-1 passes. Bubble sort is easy to code and works in place, but it is slow on large lists because it makes many comparisons and swaps.',
      [
        'Sort [5, 2, 9, 1] with bubble sort. Pass 1: compare 5 and 2 → swap [2, 5, 9, 1]; compare 5 and 9 → no swap; compare 9 and 1 → swap [2, 5, 1, 9]. Pass 2: compare 2 and 5 → no swap; compare 5 and 1 → swap [2, 1, 5, 9]. Pass 3: compare 2 and 1 → swap [1, 2, 5, 9]; compare 2 and 5 → no swap. Sorted.',
        'Pseudo-code:\nFOR pass = 1 TO n-1\n  FOR i = 0 TO n-2\n    IF list[i] > list[i+1] THEN\n      swap list[i] and list[i+1]\n    ENDIF\n  ENDFOR\nENDFOR',
        'To sort into descending order, swap when list[i] < list[i+1] instead of >.'
      ],
      [
        ['bubble sort', 'A sorting algorithm that repeatedly compares adjacent items and swaps them if they are in the wrong order.'],
        ['pass', 'One complete scan through the unsorted part of the list in bubble sort.'],
        ['swap', 'Exchanging the positions of two items in a list.'],
        ['adjacent', 'Next to each other in a list, such as items at index i and i + 1.']
      ],
      [
        ['Which two items does bubble sort compare in each step?', 'adjacent items;neighbouring items;items next to each other', 'Bubble sort compares next to each other items at index i and i+1.', 'They are side by side in the list.'],
        ['After the first pass of bubble sort, where is the largest item?', 'at the end;end of the list;last position', 'The largest item is repeatedly swapped rightwards until it reaches the end of the list.', 'It bubbles up to one end.'],
        ['How many passes can bubble sort need at most for n items?', 'n-1;n - 1', 'Each pass puts at least one item in its final place, so at most n-1 passes are needed.', 'One fewer than the number of items.'],
        ['Bubble sort swaps two items when they are in the wrong order. What order does this produce if using >?', 'ascending;smallest to largest;increasing', 'Swapping when the left item is greater than the right moves larger items rightwards, so the list becomes ascending.', 'Smaller items move to the front.']
      ],
      [
        ['How many comparisons does one full pass make on a list of 8 items?', 7, 'A pass compares pairs (0,1), (1,2), ..., (6,7), which is 7 comparisons.', 0, '7', 'One fewer comparison than the number of items.'],
        ['Trace bubble sort on [4, 1, 3]. How many swaps happen in the first pass?', 2, 'Compare 4 and 1 → swap [1, 4, 3]; compare 4 and 3 → swap [1, 3, 4]. Two swaps in pass 1.', 0, '2', 'Step through adjacent pairs 4,1 then 4,3.']
      ],
      ['After ONE pass of bubble sort (ascending) on [6, 3, 8, 2], what is the list?', ['[3, 2, 6, 8]', '[3, 6, 2, 8]', '[2, 6, 3, 8]', '[3, 6, 8, 2]'], 1, 'Pass: 6>3 swap → [3,6,8,2]; 6<8 no swap; 8>2 swap → [3,6,2,8].', 'Go left to right, swapping a pair only when the left item is bigger.'],
      {
        p: 'Explain how bubble sort sorts a list into ascending order and why it is slow for large lists.',
        kp: [
          ['compares adjacent items and swaps if left is greater than right', ['adjacent', 'next to each other', 'swaps', 'wrong order', 'left is greater']],
          ['repeats passes until no swaps or sorted', ['repeats', 'passes', 'until no swaps', 'until sorted', 'n-1']],
          ['slow because many comparisons and swaps are needed', ['many comparisons', 'many swaps', 'nested loops', 'n^2', 'inefficient', 'slow for large']]
        ], min: 2,
        model: 'Bubble sort compares adjacent items and swaps them if the left item is greater than the right, moving the largest item to the end on each pass. It repeats passes until a pass makes no swaps, so the list is sorted. For large lists it is slow because it needs many comparisons and swaps in nested loops, roughly n^2 work.',
        w: 'Describe adjacent comparisons, repeated passes and the cost of nested loops.',
        h: 'Say what happens in one pass, then why many passes are slow.'
      })
    ,
    L('merge-sort', '3.1.4', 'stretch',
      'Merge sort',
      'Explain how merge sort splits a list into single items and merges sorted halves, and trace a merge step.',
      'Merge sort is a divide-and-conquer sorting algorithm. It splits the unsorted list into two halves, then splits each half again until every part has one item. A list with one item is already sorted. It then merges pairs of sorted lists back together: compare the front item of each sorted list, take the smaller one into the new list, and repeat until one list is empty; then append the remaining items. Merging two sorted halves produces a sorted list, and repeating this up the split levels leaves the whole list sorted. Merge sort is much faster than bubble sort on large lists, though it needs extra memory for the merged lists.',
      [
        'Sort [5, 2, 9, 1]: split into [5, 2] and [9, 1]; split again into [5], [2], [9], [1]. Merge [5] and [2] → [2, 5]; merge [9] and [1] → [1, 9]. Merge [2, 5] and [1, 9]: compare 2 and 1 → take 1; compare 2 and 9 → take 2; compare 5 and 9 → take 5; take 9 → [1, 2, 5, 9].',
        'Merge [1, 4, 7] and [2, 3, 8]: compare 1 and 2 → 1; compare 4 and 2 → 2; compare 4 and 3 → 3; compare 4 and 8 → 4; compare 7 and 8 → 7; take 8 → [1, 2, 3, 4, 7, 8].',
        'Pseudo-code for merge:\nWHILE both lists have items\n  compare front items and add the smaller to result\nENDWHILE\nappend any remaining items to result',
        'For 8 items, merge sort splits into 8 single items (3 split levels) and merges them back in 3 levels, using about 8 × 3 = 24 comparisons.'
      ],
      [
        ['merge sort', 'A divide-and-conquer sorting algorithm that splits a list into halves, sorts each half and merges the sorted halves.'],
        ['divide and conquer', 'Splitting a problem into smaller sub-problems, solving them and combining the results.'],
        ['merge', 'Combining two sorted lists into one sorted list by repeatedly taking the smaller front item.'],
        ['recursion', 'When a method or algorithm calls itself on a smaller version of the same problem.']
      ],
      [
        ['What does merge sort do before merging?', 'splits the list into halves until single items;split the list;divide the list into halves', 'Merge sort repeatedly splits the list in half until each part has one item, which is already sorted.', 'It divides and conquers.'],
        ['When merging two sorted lists, which item is placed next in the result?', 'the smaller of the two front items;smaller;the smallest front item', 'Compare the front items of both sorted halves and take the smaller one each time.', 'Compare the first remaining item in each list.'],
        ['How many items are in each part when merge sort starts merging?', '1;one;single items', 'Splitting stops at single-item lists because one item is already sorted.', 'The smallest possible sorted list.'],
        ['Name the sorting algorithm that uses divide and conquer.', 'merge sort', 'Merge sort splits the list into halves, sorts them and merges them, which is divide and conquer.', 'It merges sorted halves.']
      ],
      [
        ['Merge [2, 5] and [1, 4]. How many comparisons are needed at most?', 2, 'Compare 2 with 1 → take 1; compare 2 with 4 → take 2; then 5 and 4 remain and can be appended: 2 key comparisons.', 0, '2', 'Compare front items while both lists have items.'],
        ['For 16 items, how many comparisons does merge sort need roughly?', 64, 'n log2 n = 16 × 4 = 64 comparisons.', 0, '64', 'Use 16 × log2(16) = 16 × 4.']
      ],
      ['What is the result of merging sorted lists [2, 6, 9] and [1, 6, 10]?', ['[1, 2, 6, 6, 9, 10]', '[1, 2, 6, 9, 6, 10]', '[2, 6, 9, 1, 6, 10]', '[1, 2, 6, 9, 10]'], 0, 'Compare front items, always taking the smaller: 1, 2, then 6 from first, 6 from second, 9, 10 → [1, 2, 6, 6, 9, 10].', 'Compare the front item of each list and take the smaller one.'],
      {
        p: 'Describe how merge sort sorts the list [8, 3, 5, 1]. Show the split and merge stages.',
        kp: [
          ['splits into halves until single items', ['split into halves', 'single items', 'split again', '[8, 3] and [5, 1]', '[8], [3], [5], [1]']],
          ['merges sorted pairs into sorted halves', ['merge [8] and [3]', '[3, 8]', 'merge [5] and [1]', '[1, 5]', 'merges sorted']],
          ['final merge produces [1, 3, 5, 8]', ['[1, 3, 5, 8]', '1, 3, 5, 8', '1 3 5 8']],
          ['explains comparing front items when merging', ['compare', 'smaller', 'front item', 'smallest']]
        ], min: 3,
        model: 'Split [8, 3, 5, 1] into [8, 3] and [5, 1], then split into single items [8], [3], [5], [1]. Merge [8] and [3] into [3, 8] by comparing front items and taking the smaller; merge [5] and [1] into [1, 5]. Finally merge [3, 8] and [1, 5], each time taking the smaller front item, to get [1, 3, 5, 8].',
        w: 'Splitting makes single-item lists; merging compares front items to build sorted lists until the whole list is sorted.',
        h: 'Show the split levels first, then each merge pair.'
      }, { rich: true,
        analogy: 'Merge sort is like sorting two stacks of already-sorted cards. You look at the top card of each stack, take the smaller one, and keep going until both stacks are empty. To get sorted stacks in the first place, split the whole pile into halves again and again until every stack has one card.',
        formal: 'Step 1: if the list has 0 or 1 items it is already sorted. Step 2: split the list into two halves at the middle. Step 3: recursively merge sort each half. Step 4: merge the two sorted halves: compare their front items, take the smaller into the result, and repeat until one half is empty; append the rest. Step 5: the merged list is sorted.',
        faded: {
          prompt: 'Complete the last step: merge sorted lists [1, 5, 8] and [2, 6]. After taking 1, 2, 5 and 6, what items remain to append?',
          steps: ['Compare 1 and 2 → take 1.', 'Compare 5 and 2 → take 2.', 'Compare 5 and 6 → take 5; compare 8 and 6 → take 6.', 'Which list still has items left, and what are they?'],
          answer: '8', accept: ['8', '[8]'],
          hint: 'The first list has one item left after the second list is empty.',
          why: 'After taking 6, the second list is empty, so append the remaining item 8 from the first list.'
        },
        misconception: 'cs-off-by-one',
        reteach: 'Split the list in half until each part has one item. Then merge pairs of sorted lists by comparing their front items and taking the smaller one, appending what remains. Merge sort is divide and conquer and uses fewer comparisons than bubble sort on large lists.',
        teachBack: [
          'Merge sort splits the list into halves repeatedly until each part has one item.',
          'A single item is already sorted, so merging starts from single-item lists.',
          'Merging two sorted lists compares their front items and takes the smaller one each time.',
          'Merge sort is divide and conquer and is more time efficient than bubble sort on large lists.'
        ]
      })
    ,
    L('compare-bubble-merge-sort', '3.1.4', 'stretch',
      'Comparing bubble sort and merge sort',
      'Compare bubble sort and merge sort by comparisons, memory, simplicity and speed on large data.',
      'Bubble sort repeatedly compares adjacent items and swaps them, moving the largest item to the end each pass. It is simple and works in place, but it uses nested loops and needs about n(n-1)/2 comparisons, so it is slow for large lists. Merge sort splits the list into halves, sorts them and merges them, using about n log2 n comparisons, which is much faster for large lists. Merge sort usually needs extra memory for the temporary merged lists, while bubble sort can swap inside the original list. Choose bubble sort for teaching or tiny lists; choose merge sort for large lists where speed matters.',
      [
        'For n = 8, bubble sort worst case is 8 × 7 / 2 = 28 comparisons, while merge sort is about 8 × 3 = 24 comparisons.',
        'For n = 100, bubble sort worst case is 4950 comparisons, while merge sort is about 100 × 7 = 700 comparisons.',
        'Bubble sort swaps items in the original list; merge sort creates merged lists, which uses extra memory.'
      ],
      [
        ['bubble sort', 'A simple sort that repeatedly compares adjacent items and swaps them; slow for large lists.'],
        ['merge sort', 'A divide-and-conquer sort that splits and merges sorted halves; faster for large lists.'],
        ['in-place', 'An algorithm that rearranges data in the original list without needing a full extra copy.'],
        ['temporary storage', 'Extra memory used while an algorithm runs, such as merged lists in merge sort.']
      ],
      [
        ['Which sort is usually faster on large lists?', 'merge sort', 'Merge sort uses about n log2 n comparisons, much fewer than bubble sort on large lists.', 'Divide and conquer is faster.'],
        ['Which sort is simpler to code and often taught first?', 'bubble sort', 'Bubble sort uses simple nested loops and adjacent swaps, so it is easier to write and trace first.', 'It compares adjacent pairs.'],
        ['Which sort needs extra temporary lists?', 'merge sort', 'Merging creates new sorted lists, which needs extra memory.', 'Think about the merge step.'],
        ['Which sort moves the largest item to the end on each pass?', 'bubble sort', 'Bubble sort swaps larger items rightwards until the largest reaches the end of the pass.', 'It bubbles the largest item up.']
      ],
      [
        ['How many comparisons does bubble sort make at most for 6 items?', 15, '6 × 5 / 2 = 15 comparisons.', 0, '15', 'Use n(n - 1) / 2.'],
        ['For 8 items, merge sort uses about 24 comparisons and bubble sort at most 28. How many fewer is merge sort?', 4, '28 - 24 = 4 fewer comparisons.', 0, '4', 'Subtract 24 from 28.']
      ],
      ['Which statement about bubble sort and merge sort is correct?', ['Bubble sort is faster on large lists', 'Merge sort makes more comparisons than bubble sort on large lists', 'Bubble sort is simpler but slower on large lists; merge sort is faster but uses extra memory', 'Both use exactly the same number of comparisons'], 2, 'Bubble sort is simple and works in place but slower on large data; merge sort is faster on large data but needs temporary lists for merging.', 'Compare simplicity, comparisons and memory.'],
      {
        p: 'Compare bubble sort and merge sort for sorting a large list of 1000 names. Mention speed and memory.',
        kp: [
          ['merge sort is faster because it uses fewer comparisons', ['merge sort is faster', 'fewer comparisons', 'n log n', 'divide and conquer', 'faster on large']],
          ['bubble sort is slower because it makes many comparisons and swaps', ['bubble sort is slower', 'many comparisons', 'n^2', 'nested loops', 'many swaps']],
          ['merge sort uses extra temporary memory for merging', ['extra memory', 'temporary', 'extra storage', 'merged list', 'uses more memory']],
          ['bubble sort sorts in place or is simpler', ['in place', 'in-place', 'original list', 'simpler', 'less memory']]
        ], min: 3,
        model: 'Merge sort is much faster on 1000 names because it splits and merges using about n log2 n comparisons, while bubble sort is slower because it repeatedly compares and swaps adjacent items, taking about n^2 comparisons. However, merge sort needs extra temporary memory for the merged lists, whereas bubble sort works in place in the original list.',
        w: 'Compare speed (comparisons), memory use and simplicity for a large list.',
        h: 'Say which is faster and why, then mention memory.'
      })
    ,
    L('sorting-trace-pseudocode', '3.1.4', 'core',
      'Sorting practice: trace tables and pseudo-code',
      'Trace bubble and merge sort steps and write pseudo-code for sorting algorithms.',
      'Exam questions often give a list and ask you to show the list after each pass of bubble sort, or ask you to complete pseudo-code for a merge. For bubble sort, show the list after each pass and remember the largest remaining item settles at the end. For merge sort, show the split into halves and each merge comparison. When writing pseudo-code, use nested FOR loops for bubble sort and a WHILE loop to merge two sorted lists by comparing their front items. Use meaningful variable names such as list, pass, i, indexA and indexB.',
      [
        'Bubble sort pass on [4, 7, 2, 9]: compare 4 and 7 (no swap); 7 and 2 (swap) → [4, 2, 7, 9]; compare 7 and 9 (no swap). After pass 1: [4, 2, 7, 9].',
        'Merge pseudo-code:\nWHILE indexA < length(A) AND indexB < length(B)\n  IF A[indexA] <= B[indexB] THEN\n    add A[indexA] to result; indexA = indexA + 1\n  ELSE\n    add B[indexB] to result; indexB = indexB + 1\n  ENDIF\nENDWHILE\nadd remaining items to result',
        'Trace merge of [2, 6] and [3, 5]: compare 2 and 3 → 2; 6 and 3 → 3; 6 and 5 → 5; append 6 → [2, 3, 5, 6].'
      ],
      [
        ['pass', 'One complete scan through the list in bubble sort.'],
        ['merge', 'Combining two sorted lists into one sorted list.'],
        ['index', 'A variable showing the position of an item in a list, often starting at 0.'],
        ['nested loop', 'A loop inside another loop, as used by bubble sort.']
      ],
      [
        ['In bubble sort, how many items are fixed at the end after 3 passes?', '3;three', 'Each pass places one more largest remaining item at the end, so after 3 passes 3 items are fixed.', 'One item settles per pass.'],
        ['In merge sort, what do you compare to choose the next item?', 'the front item of each list;front items;the first remaining item in each list', 'You compare the first remaining item of each sorted list and take the smaller.', 'Look at the start of each sorted list.'],
        ['Which loop is used to merge two lists whose lengths may differ?', 'WHILE;while loop;while', 'A WHILE loop keeps comparing while both lists still have items.', 'A FOR loop would not know when one list ends.'],
        ['After merging [1, 4] and [2, 3], what is the last item in the result?', '4;four', 'Merged result is [1, 2, 3, 4], so 4 is last.', 'The largest item ends at the end.']
      ],
      [
        ['Trace bubble sort on [7, 3, 5]. How many swaps happen in total?', 2, 'Pass 1: swap 7 and 3 → [3,7,5]; swap 7 and 5 → [3,5,7]. Pass 2 makes no swaps, so there are 2 swaps in total.', 0, '2', 'Count each swap in each pass.'],
        ['Trace merge of [1, 5] and [2, 4]. How many comparisons are made before one list is empty?', 3, 'Compare 1 and 2 → take 1; compare 5 and 2 → take 2; compare 5 and 4 → take 4; the right list is empty, so append 5. That is 3 comparisons.', 0, '3', 'Compare front items until one list runs out.']
      ],
      ['After TWO passes of bubble sort (ascending) on [5, 1, 4, 2, 8], what is the list?', ['[1, 2, 4, 5, 8]', '[1, 2, 4, 8, 5]', '[1, 4, 2, 5, 8]', '[1, 2, 5, 4, 8]'], 0, 'Pass 1: 5>1 swap → [1,5,4,2,8]; 5>4 swap → [1,4,5,2,8]; 5>2 swap → [1,4,2,5,8]; 5<8 no swap. Pass 2: 1<4; 4>2 swap → [1,2,4,5,8]; 4<5; 5<8 → sorted after 2 passes.', 'Do one full left-to-right pass, then a second pass.'],
      {
        p: 'Write pseudo-code for one pass of bubble sort that swaps adjacent items when the left item is greater than the right item.',
        kp: [
          ['loops through adjacent index positions', ['FOR i = 0 TO', 'FOR i = 0 TO n-2', 'FOR i = 0 TO n - 2', 'for i', 'adjacent pairs']],
          ['checks left item greater than right item', ['IF list[i] > list[i+1]', 'IF list[i] > list[i + 1]', 'if list[i] > list[i+1]', 'greater than']],
          ['swaps the two items using a temporary variable', ['temp', 'swap', 'list[i] = list[i+1]', 'temporary']],
          ['closes IF and FOR with ENDIF and ENDFOR', ['ENDIF', 'ENDFOR', 'end if', 'end for']]
        ], min: 3,
        model: 'FOR i = 0 TO n - 2\n  IF list[i] > list[i + 1] THEN\n    temp = list[i]\n    list[i] = list[i + 1]\n    list[i + 1] = temp\n  ENDIF\nENDFOR',
        w: 'Compare each adjacent pair with IF, use a temporary variable to swap, and close both blocks.',
        h: 'Start with FOR i = 0 TO n - 2, then IF list[i] > list[i + 1].'
      })
  ];
});
