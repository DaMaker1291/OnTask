/* AQA GCSE Computer Science 8525 course data: Programming core (3.2.1-3.2.5). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.OnTaskCs8525Parts = root.OnTaskCs8525Parts || []; var list = factory(); for (var i = 0; i < list.length; i++) root.OnTaskCs8525Parts.push(list[i]); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function L(id, sp, diff, title, summary, teach, examples, terms, facts, calcs, choice, written, extra) {
    return Object.assign({ id: id, sec: 'programming', sp: sp, diff: diff, title: title, summary: summary, teach: teach, examples: examples, terms: terms, facts: facts, calcs: calcs, choice: choice, written: written }, extra || {});
  }
  return [
    L('data-types', '3.2.1', 'foundation',
      'Data types: integer, real, Boolean, character and string',
      'Choose and use the five AQA data types and explain why the data type matters in C#.',
      'A data type says what kind of value a variable or field can hold and what operations are allowed on it. AQA 8525 uses five general names: integer (whole number, such as 42 or -7), real (a number with a fractional part, such as 3.75), Boolean (True or False), character (a single character such as \'A\'), and string (a sequence of characters such as "Hello"). In C# these are int, double, bool, char and string. Declaring the correct type prevents errors: you cannot store text in an int, and int / int does integer division.',
      [
        'C# declarations:\nint lives = 3;\ndouble price = 12.50;\nbool isLoggedIn = true;\nchar grade = \'A\';\nstring name = "Shaurjesh";',
        'Choosing types for a shop: quantity is an int, price is a double, inStock is a bool, size letter is a char and product name is a string.',
        'If you declare int score = 10; then score = "ten"; causes a compile error because a string cannot be stored in an integer variable.'
      ],
      [
        ['data type', 'The kind of value a variable or field can store, such as integer, real or string.'],
        ['integer', 'A whole number with no fractional part, such as 25 or -3; int in C#.'],
        ['real', 'A number that can have a fractional part, such as 2.5; double or float in C#.'],
        ['Boolean', 'A value that is either true or false; bool in C#.']
      ],
      [
        ['Which data type stores a single character such as A?', 'character;char', 'A character holds exactly one character, written in single quotes in C#.', 'Not a whole word.'],
        ['Which data type stores true or false?', 'Boolean;bool', 'A Boolean has only two possible values: true or false.', 'Think of a yes/no flag.'],
        ['Which data type is best for a price such as 4.99?', 'real;double;float', 'A price can have a decimal part, so it needs a real (double in C#).', 'It is not a whole number.'],
        ['Which data type is best for a person\'s name?', 'string', 'A name is a sequence of characters, so it needs a string.', 'It is more than one character.']
      ],
      [
        ['A program has int a = 7; and int b = 2;. What is a / b in C# using integer division?', 3, 'int / int does integer division, so 7 / 2 = 3 with remainder 1.', 0, '3', 'Integer division discards the fractional part.'],
        ['What is 9 % 4 in C#?', 1, '% gives the remainder: 9 divided by 4 is 2 remainder 1.', 0, '1', 'Find the remainder after dividing 9 by 4.']
      ],
      ['Which C# declaration correctly stores a decimal price?', ['int price = 19.99;', 'double price = 19.99;', 'bool price = 19.99;', 'char price = "19.99";'], 1, 'A decimal value needs a real type such as double; int cannot hold a fractional part.', 'Match the type to a number with decimals.'],
      {
        p: 'Explain why a programmer must choose a suitable data type for each variable. Give one example of a suitable type for a whole-number score and one for a true/false flag.',
        kp: [
          ['data type says what kind of value a variable can hold', ['what kind of value', 'type of value', 'kind of data', 'what data can be stored']],
          ['prevents errors or controls how data is processed', ['prevents errors', 'compile error', 'operations', 'correct operations', 'stored correctly', 'memory']],
          ['whole-number score uses integer or int', ['integer', 'int']],
          ['true/false flag uses Boolean or bool', ['Boolean', 'bool']]
        ], min: 3,
        model: 'A data type says what kind of value a variable can hold and what operations can be used on it, which helps prevent errors. A whole-number score should be an integer (int in C#), and a true/false flag should be a Boolean (bool in C#).',
        w: 'Link the type to the kind of data and to safe operations.',
        h: 'Mention integer/int and Boolean/bool.'
      })
    ,
    L('variables-identifiers-constants', '3.2.2', 'foundation',
      'Variables, constants and meaningful identifiers',
      'Declare and use variables and constants, and explain why meaningful identifier names matter.',
      'A variable is a named storage location whose value can change while a program runs. In C# you declare it with a type and name, then assign a value, for example int score = 0; score = score + 10;. A constant is declared with const and cannot change after it is set, such as const double VAT = 0.2;. Constants protect values that should never change and make the program easier to read. Identifier names for variables, constants and subroutines should be meaningful: totalPrice is better than x because it tells the reader what the value means. Names cannot contain spaces and should follow a consistent style.',
      [
        'C# variable and constant:\nint attempts = 0;\nconst int MAX_ATTEMPTS = 3;\nattempts = attempts + 1;',
        'Meaningful names: double totalCost = price * quantity; is easier to understand than double x = a * b;.',
        'A constant cannot be changed: const int MAX = 10; MAX = 20; causes a compile error.'
      ],
      [
        ['variable', 'A named storage location whose value can change while a program runs.'],
        ['constant', 'A named value that is fixed when declared and cannot be changed while the program runs.'],
        ['identifier', 'The name given to a variable, constant or subroutine in a program.'],
        ['assignment', 'Storing a value in a variable, such as total = total + 1.']
      ],
      [
        ['What keyword declares a constant in C#?', 'const', 'const declares a constant whose value cannot be changed after it is set.', 'It is short for constant.'],
        ['Which is a better identifier for a student\'s exam mark: m or examMark?', 'examMark;exam mark', 'examMark is meaningful because it says what the value represents; m is unclear.', 'Choose the descriptive name.'],
        ['Can the value of a constant be changed while the program runs? Answer yes or no.', 'no', 'A constant is fixed after declaration; trying to change it is an error.', 'Constants stay the same.'],
        ['What is stored in a variable?', 'a value;data;a value that can change', 'A variable is a named storage location that holds a value which can change.', 'It is a named place for data.']
      ],
      [
        ['A variable score starts at 0 and is increased by 5 three times. What is its final value?', 15, '0 + 5 + 5 + 5 = 15.', 0, '15', 'Add 5 three times.'],
        ['A constant VAT is 0.2. What is the VAT on a 50 pound item?', 10, '50 × 0.2 = 10 pounds.', 0, '10', 'Multiply the price by 0.2.']
      ],
      ['Which line correctly declares a constant for the number of days in a week?', ['int days = 7;', 'const int DAYS_IN_WEEK = 7;', 'const daysInWeek = 7;', 'DAYS_IN_WEEK = 7;'], 1, 'A C# constant needs const, a type (int) and a name: const int DAYS_IN_WEEK = 7;', 'A constant declaration needs const, a type and a name.'],
      {
        p: 'Explain the difference between a variable and a constant, and explain why meaningful identifier names are important.',
        kp: [
          ['variable value can change; constant value cannot change', ['variable value can change', 'variable can change', 'constant cannot change', 'constant is fixed', 'cannot be changed']],
          ['constant uses const and is set once', ['const', 'set once', 'fixed at declaration', 'declared with const']],
          ['meaningful names make code readable or easier to debug', ['readable', 'easier to understand', 'understand', 'debug', 'maintain', 'explain what the value is']]
        ], min: 2,
        model: 'A variable is a named storage location whose value can change while the program runs, while a constant is fixed once declared with const and cannot change. Meaningful identifier names such as totalPrice make code easier to read, understand and debug because they explain what each value represents.',
        w: 'Contrast changing and fixed values, then give a readability or debugging reason for good names.',
        h: 'Use const and say why descriptive names help a reader.'
      })
    ,
    L('type-conversion-casting', '3.2.8', 'core',
      'Type conversion and casting',
      'Convert values between strings, integers and reals in C# and explain why casting is needed.',
      'Casting or type conversion changes a value from one data type to another. User input from Console.ReadLine() is always a string, even if the user types 42, so you must convert it to int or double before doing arithmetic. Common C# conversions are int.Parse(text), double.Parse(text), Convert.ToInt32(text) and ToString(). Converting a real to an integer truncates the fractional part unless you round. Implicit conversion can happen safely (int to double), while explicit casting is written in brackets, such as (int)3.9, which gives 3.',
      [
        'C# input conversion:\nstring input = Console.ReadLine();\nint age = int.Parse(input);\nint nextYear = age + 1;\nConsole.WriteLine("Next year: " + nextYear);',
        'Casting a double to int truncates: double price = 9.99; int whole = (int)price; stores 9, not 10.',
        'Converting a number to text: int score = 10; string message = "Score: " + score.ToString(); joins text and number.'
      ],
      [
        ['casting', 'Converting a value from one data type to another.'],
        ['truncation', 'Discarding the fractional part of a number when converting a real to an integer.'],
        ['Parse', 'A C# method such as int.Parse that converts a string into a numeric type.'],
        ['implicit conversion', 'Automatic conversion to a compatible type, such as int to double, without a cast.']
      ],
      [
        ['What data type does Console.ReadLine() return in C#?', 'string', 'Console.ReadLine() always returns a string of text, even when the user types digits.', 'Input from the keyboard starts as text.'],
        ['What does int.Parse("37") return?', '37;the integer 37', 'int.Parse converts the string "37" into the integer 37.', 'It turns text into a whole number.'],
        ['What is (int)7.9 in C#?', '7', 'Casting a real to int truncates the fractional part, so 7.9 becomes 7.', 'It discards the decimal part.'],
        ['Why do you need to convert input before adding numbers?', 'input is a string;strings cannot be added numerically;to avoid joining text', 'Console.ReadLine() gives a string, and adding strings joins text instead of adding numbers.', 'Think about "5" + "3" versus 5 + 3.']
      ],
      [
        ['What does int.Parse("5") + int.Parse("3") equal?', 8, 'Both strings are converted to integers, then 5 + 3 = 8.', 0, '8', 'Convert first, then add.'],
        ['What does (int)9.8 equal?', 9, 'Casting 9.8 to int truncates the fractional part, giving 9.', 0, '9', 'Drop the decimal part.']
      ],
      ['What is the result of "5" + "3" in C# if both are strings?', ['8', '53', '15', 'Error'], 1, 'Adding two strings joins them together, so "5" + "3" gives "53", not 8.', 'String plus string concatenates text.'],
      {
        p: 'A program reads a number with Console.ReadLine(). Explain why casting is needed and show how to convert the input to an integer in C#.',
        kp: [
          ['Console.ReadLine returns a string', ['Console.ReadLine returns a string', 'returns a string', 'input is a string', 'reads a string', 'text']],
          ['converting changes one data type to another', ['changes one data type', 'converts', 'type conversion', 'from string to int', 'to another type']],
          ['use int.Parse or Convert.ToInt32', ['int.Parse', 'Convert.ToInt32', 'int.Parse(input)', 'Convert.ToInt32(input)']]
        ], min: 2,
        model: 'Console.ReadLine returns the user input as a string. Casting is needed to change the data from a string to an integer so arithmetic can be done. Use int.Parse(input) or Convert.ToInt32(input) to convert the input to an int.',
        w: 'Name the starting type, the target type and the conversion method.',
        h: 'Say that keyboard input is a string, then use int.Parse.'
      })
    ,
    L('sequence-assignment', '3.2.2', 'foundation',
      'Sequence and assignment',
      'Write simple sequence programs with variables, assignment and expressions in the correct order.',
      'A sequence is a list of statements that run one after another in order. Assignment stores the result of an expression in a variable, such as total = price * quantity;. The right-hand side is evaluated first, then the value is stored in the variable on the left. This means x = x + 1 is valid: it reads the old value of x, adds 1 and stores the result back. Changing the order of statements can change the result, so plan the sequence carefully before coding.',
      [
        'C# sequence:\nint a = 5;\nint b = 3;\nint sum = a + b;\nConsole.WriteLine(sum);\n// outputs 8',
        'Swap two variables in sequence:\nint temp = a;\na = b;\nb = temp;',
        'Order matters: starting with total = 0 then total = total + 5 gives 5; doing total = total + 5 before total = 0 would use an undefined value.'
      ],
      [
        ['sequence', 'Statements that run one after another in the order written.'],
        ['assignment', 'Storing the value of an expression in a variable using = in C#.'],
        ['expression', 'A combination of values, variables and operators that produces a value, such as price * 2.'],
        ['statement', 'A single instruction in a program, such as an assignment or output.']
      ],
      [
        ['In total = total + 1, which side is evaluated first?', 'right-hand side;right side;the right', 'The right-hand expression is evaluated first, then the result is stored in the left variable.', 'Look at the side with the expression.'],
        ['What does x = x + 5 do?', 'adds 5 to x;increases x by 5;adds 5', 'It reads the old x, adds 5 and stores the new value back in x.', 'It updates x using its old value.'],
        ['How many statements run in a sequence program that has 4 lines?', '4;four', 'In a sequence, each statement runs once in order, so 4 lines means 4 statements.', 'One per line.'],
        ['If a = 2, b = 3, what is a after temp = a; a = b; b = temp?', '3', 'temp gets 2, a gets b (3), b gets temp (2), so a ends as 3.', 'Trace each assignment in order.']
      ],
      [
        ['Trace: x = 4; y = 2; x = x * y; y = x + 3. What is y?', 11, 'x = 4 × 2 = 8; y = 8 + 3 = 11.', 0, '11', 'Update x first, then use it for y.'],
        ['Trace: total = 10; total = total - 4; total = total * 2. What is total?', 12, '10 - 4 = 6; 6 × 2 = 12.', 0, '12', 'Follow the assignments in order.']
      ],
      ['What is the final value of total after total = 3; total = total + 4; total = total * 2;?', ['14', '11', '10', '7'], 0, 'total = 3; then 3 + 4 = 7; then 7 × 2 = 14.', 'Update total line by line.'],
      {
        p: 'Explain what happens when the statement score = score + 10 is executed, and write the sequence that swaps two variables x and y.',
        kp: [
          ['reads old score, adds 10 and stores it back', ['old score', 'adds 10', 'stores the result', 'stores it back', 'current value']],
          ['needs a temporary variable to swap', ['temp', 'temporary variable', 'third variable']],
          ['temp = x, x = y, y = temp', ['temp = x', 'x = y', 'y = temp']]
        ], min: 2,
        model: 'The statement score = score + 10 reads the current value of score, adds 10 and stores the result back in score. To swap x and y, use a temporary variable: temp = x; x = y; y = temp.',
        w: 'Assignment evaluates the right side first. Without a temporary variable, the old value of x is lost.',
        h: 'Mention temp and show the three assignments.'
      })
    ,
    L('selection-if-else', '3.2.2', 'foundation',
      'Selection: if, else if and else',
      'Write and trace selection statements in C# and pseudo-code, including nested conditions and equality tests.',
      'Selection lets a program choose which statements run based on a condition. In C#, an if statement runs its block only when the condition is true. An else if tests another condition if the earlier ones were false, and else runs when none of the conditions matched. Conditions use relational operators such as ==, !=, <, >, <= and >=. Use == to compare values and = to assign; confusing them is a common error. AQA pseudo-code uses IF ... THEN ... ELSE ... ENDIF. Only one branch of an if/else if/else chain runs.',
      [
        'C# selection:\nif (mark >= 50) {\n    Console.WriteLine("Pass");\n} else {\n    Console.WriteLine("Fail");\n}',
        'else if chooses one of several bands:\nif (score >= 90) grade = "A";\nelse if (score >= 80) grade = "B";\nelse grade = "C";',
        'Pseudo-code:\nIF temperature > 30 THEN\n  OUTPUT "Hot"\nELSE\n  OUTPUT "Normal"\nENDIF'
      ],
      [
        ['selection', 'Choosing which statements to run based on a condition.'],
        ['condition', 'An expression that is either true or false, such as mark >= 50.'],
        ['else if', 'A further condition tested when the previous if or else if conditions were false.'],
        ['nested selection', 'An if statement placed inside another if or else block.']
      ],
      [
        ['Which operator tests whether two values are equal in C#?', '==', 'A double equals sign == compares values; a single = assigns a value.', 'Use the comparison operator, not assignment.'],
        ['Which keyword runs when no earlier condition is true?', 'else', 'else runs when the if and any else if conditions are false.', 'It is the final fallback branch.'],
        ['In an if / else if / else chain, how many branches can run?', '1;one;one branch', 'Only the first true condition runs; if none are true, else runs once.', 'They are mutually exclusive.'],
        ['What type must an if condition evaluate to?', 'Boolean;bool;true or false', 'A condition must be true or false, which is a Boolean value.', 'It is either true or false.']
      ],
      [
        ['A program uses: if (score >= 90) grade = 9; else if (score >= 80) grade = 8; else if (score >= 70) grade = 7; else grade = 6; What grade is stored when score = 75?', 7, '75 is not >= 90 or >= 80, but it is >= 70, so the third branch sets grade = 7.', 0, '7', 'Test the conditions in order: 70 <= 75 < 80.'],
        ['What is bonus after: int score = 85; int bonus = 0; if (score >= 85) bonus = 5; else bonus = 1;?', 5, '85 >= 85 is true, so the if branch runs and bonus becomes 5.', 0, '5', 'Check whether 85 is greater than or equal to 85.']
      ],
      ['For score = 45, which condition is true?', ['score > 50', 'score >= 50', 'score < 50', 'score == 50'], 2, '45 is less than 50, so score < 50 is true; the other three are false.', 'Compare 45 with 50.'],
      {
        p: 'Explain how an if / else if / else statement chooses which branch to run.',
        kp: [
          ['the condition is tested and must be true or false', ['condition', 'true or false', 'Boolean']],
          ['first true branch runs, later branches are skipped', ['first true', 'only one branch', 'skips the rest', 'skipped']],
          ['else runs when no condition is true', ['else runs', 'no condition is true', 'none are true', 'otherwise']]
        ], min: 2,
        model: 'Each condition is evaluated to true or false in order. The first true condition runs its branch and the rest are skipped. If none of the conditions is true, the else branch runs. Only one branch runs in the whole chain.',
        w: 'Describe evaluation in order, first true branch, and the final else.',
        h: 'Say what happens when a condition is true, and what else handles.'
      })
    ,
    L('definite-iteration-for', '3.2.2', 'core',
      'Definite (count-controlled) iteration: for loops',
      'Use definite iteration with FOR loops in pseudo-code and C#, trace loop counts and accumulators.',
      'Definite iteration repeats instructions a known number of times, controlled by a counter. In AQA pseudo-code a FOR loop looks like FOR i = 1 TO 5 ... ENDFOR; in C# a for loop looks like for (int i = 1; i <= 5; i++). The loop variable starts at the start value and stops at the end value inclusive (or one less depending on the condition). Each pass runs the body and then updates the counter. A for loop is ideal when the number of repetitions is known before the loop starts, such as checking every item in an array or adding the numbers 1 to 10.',
      [
        'C# for loop:\nfor (int i = 1; i <= 5; i++) {\n    Console.WriteLine(i);\n}\n// prints 1 2 3 4 5',
        'Accumulator with a for loop:\nint total = 0;\nfor (int i = 1; i <= 4; i++) total += i;\nConsole.WriteLine(total); // 10',
        'AQA pseudo-code:\nFOR i = 1 TO 3\n  OUTPUT i\nENDFOR'
      ],
      [
        ['definite iteration', 'A loop that repeats a known number of times, controlled by a counter.'],
        ['loop counter', 'The variable, such as i, that tracks the current repetition of a for loop.'],
        ['accumulator', 'A variable that builds up a total or result across iterations.'],
        ['loop body', 'The statements inside a loop that run on each repetition.']
      ],
      [
        ['How many times does for (int i = 1; i <= 5; i++) run?', '5;five', 'i takes 1, 2, 3, 4, 5, so the body runs five times.', 'Count from 1 to 5 inclusive.'],
        ['In C#, what does i++ do?', 'adds 1 to i;increments i;increases i by 1', 'i++ increases the loop counter by 1 after each pass.', 'It increments by one.'],
        ['What is the final value of i after for (int i = 1; i <= 4; i++) finishes?', '5;five', 'After i = 4 runs, i++ makes i 5, then 5 <= 4 is false and the loop ends.', 'The counter increases once more after the last pass.'],
        ['Which loop should you use when the number of repetitions is known?', 'for loop;FOR loop;definite iteration;for', 'A for loop is count-controlled and ideal when the repeat count is known.', 'It has a counter.']
      ],
      [
        ['What is printed?\nint total = 0;\nfor (int i = 2; i <= 6; i++) total += i;\nConsole.WriteLine(total);', 20, 'The loop adds 2 + 3 + 4 + 5 + 6 = 20.', 0, '20', 'Add the integers from 2 to 6 inclusive.'],
        ['How many times does for (int i = 0; i < 8; i += 2) run?', 4, 'i takes 0, 2, 4, 6; then i = 8 fails 8 < 8, so 4 times.', 0, '4', 'List the values of i before the condition fails.']
      ],
      ['What does this code print?\nint total = 0;\nfor (int i = 1; i <= 3; i++) total += i * 2;\nConsole.WriteLine(total);', ['12', '10', '6', '0'], 0, 'i = 1 adds 2, i = 2 adds 4, i = 3 adds 6: total = 12.', 'Add 2i for i = 1, 2, 3.'],
      {
        p: 'Write a C# for loop that outputs the numbers 1 to 5, and explain what the loop counter, condition and update do.',
        kp: [
          ['uses for with a counter starting at 1', ['for (int i = 1', 'for(int i = 1', 'i = 1']],
          ['condition i <= 5 and update i++', ['i <= 5', 'i <= 5;', 'i <= 5 ;', 'i <= 5; i++', 'i++']],
          ['prints i inside the loop', ['Console.WriteLine(i)', 'Console.WriteLine(i);', 'prints i']],
          ['explains counter, condition and update', ['counter', 'condition', 'update', 'increments']]
        ], min: 3,
        model: 'for (int i = 1; i <= 5; i++) { Console.WriteLine(i); }\nThe counter i starts at 1. The condition i <= 5 is checked before each pass and stops the loop when i becomes 6. The update i++ adds 1 to i after each pass.',
        w: 'Include the start value, the condition and i++ in the loop header, and print i inside the body.',
        h: 'Use for (int i = 1; i <= 5; i++).'
      })
    ,
    L('indefinite-iteration-while-repeat', '3.2.2', 'core',
      'Indefinite (condition-controlled) iteration: while and repeat until',
      'Use condition-controlled loops with the condition at the start (while) or at the end (repeat until), and avoid infinite loops.',
      'Indefinite iteration repeats while a condition controls the loop, so you do not need to know the number of repeats in advance. A while loop checks the condition before the body runs: in C# while (condition) { ... } and in pseudo-code WHILE condition ... ENDWHILE. If the condition is false at the start, the body runs zero times. A repeat until loop runs the body first and then checks the condition at the end: pseudo-code REPEAT ... UNTIL condition; in C# a do { ... } while (condition); loop continues while the condition is true. The body must change something that affects the condition, or the loop never ends (an infinite loop).',
      [
        'C# while loop:\nint count = 1;\nwhile (count <= 3) {\n    Console.WriteLine(count);\n    count++;\n}',
        'C# do-while (condition at end):\nint number;\ndo {\n    number = int.Parse(Console.ReadLine());\n} while (number < 1 || number > 10);',
        'Pseudo-code for repeat until:\nREPEAT\n  INPUT guess\nUNTIL guess = secret\n// runs at least once and stops when guess equals secret'
      ],
      [
        ['indefinite iteration', 'A loop whose number of repetitions depends on a condition, not a fixed count.'],
        ['while loop', 'A condition-controlled loop that checks its condition before each pass.'],
        ['repeat until loop', 'A condition-controlled loop that runs its body at least once and tests the condition at the end.'],
        ['infinite loop', 'A loop that never ends because its condition never becomes false (or true for until).']
      ],
      [
        ['Where is the condition checked in a while loop?', 'at the start;before the body;before each pass', 'A while loop checks the condition before running its body, so the body may run zero times.', 'Before the body runs.'],
        ['Where is the condition checked in a repeat until loop?', 'at the end;after the body;after each pass', 'A repeat until loop runs the body first and checks the condition at the end, so it runs at least once.', 'After the body.'],
        ['How many times does a while loop run if its condition is false at the start?', '0;zero', 'If the condition is false on entry, the body never runs.', 'Check before entering.'],
        ['What causes an infinite loop?', 'condition never changes;condition never becomes false;no update to condition', 'If nothing inside the loop changes the condition, it stays true (or false) forever.', 'The condition must eventually change.']
      ],
      [
        ['How many times does this loop run?\nint n = 5;\nwhile (n > 0) { n--; }', 5, 'n goes 5, 4, 3, 2, 1, then 0 fails n > 0, so 5 passes.', 0, '5', 'Count each decrement until 0.'],
        ['What is the final value of total?\nint total = 0, x = 1;\nwhile (x < 4) { total += x; x++; }', 6, 'x = 1, 2, 3 are added: 1 + 2 + 3 = 6; x becomes 4 and the loop stops.', 0, '6', 'Add x while x < 4.']
      ],
      ['Which loop is guaranteed to run its body at least once?', ['while loop with condition checked first', 'for loop with counter starting at 0', 'repeat until / do-while loop with condition at the end', 'A loop that never updates its counter'], 2, 'A repeat until or do-while checks the condition after the body, so the body always runs at least once.', 'Condition at the end means one pass happens first.'],
      {
        p: 'Explain the difference between a while loop and a repeat until loop, and state one way to stop an infinite loop.',
        kp: [
          ['while checks condition before the body and may run zero times', ['before the body', 'condition at the start', 'may run zero times', 'might not run', 'zero times']],
          ['repeat until checks after the body and runs at least once', ['after the body', 'condition at the end', 'at least once', 'runs once']],
          ['change a variable in the condition inside the loop', ['update', 'increment', 'decrement', 'change the value', 'make the condition false', 'changing something inside']]
        ], min: 2,
        model: 'A while loop checks its condition before the body, so the body may run zero times. A repeat until loop runs the body first and checks at the end, so it runs at least once. To stop an infinite loop, update a variable used in the condition inside the loop so the condition eventually becomes false.',
        w: 'Contrast when the condition is checked and mention updating the loop variable.',
        h: 'Start with where each condition is checked, then say what must change inside.'
      })
    ,
    L('nested-selection-iteration', '3.2.2', 'stretch',
      'Nested selection and nested iteration',
      'Read and write nested selection and loops, and trace how the inner structure runs for each outer pass.',
      'Nesting means placing one control structure inside another. A nested selection is an IF inside another IF or ELSE, used when a second decision depends on the first, such as checking whether a game is won and then checking whether the score is a high score. A nested loop is a loop inside another loop: for each pass of the outer loop, the inner loop runs completely from start to finish. If the outer loop runs m times and the inner loop runs n times, the inner body runs m × n times. Nested structures are powerful for processing tables and 2D arrays, but indentation must show which block each line belongs to.',
      [
        'Nested selection:\nif (gameWon) {\n    if (score > highScore) { highScore = score; }\n    Console.WriteLine("You win!");\n}',
        'Nested loop C#:\nfor (int row = 1; row <= 2; row++) {\n    for (int col = 1; col <= 3; col++) {\n        Console.Write(row + "," + col + " ");\n    }\n}\n// 1,1 1,2 1,3 2,1 2,2 2,3',
        'AQA pseudo-code nested loop:\nWHILE NotSolved\n  FOR i = 1 TO 5\n    // runs 5 times on every outer pass\n  ENDFOR\nENDWHILE',
        'A nested IF only runs when the outer condition is true, so test the outer condition first.'
      ],
      [
        ['nested structure', 'A selection or loop placed inside another selection or loop.'],
        ['outer loop', 'The loop that contains another loop; it controls how many times the inner loop restarts.'],
        ['inner loop', 'The loop inside another loop; it runs to completion on each outer pass.'],
        ['indentation', 'Spacing code to show which lines belong inside a block or loop.']
      ],
      [
        ['In a nested loop, how many times does the inner body run if the outer runs 3 times and inner runs 4 times?', '12;twelve', 'The inner loop runs completely for each outer pass: 3 × 4 = 12.', 'Multiply outer and inner counts.'],
        ['When does a nested IF condition get tested?', 'only when the outer condition is true;when outer is true;if the outer condition is true', 'The outer IF must be true before the code inside it runs, including the nested IF.', 'The outer condition guards the inner one.'],
        ['What does the inner loop do after each outer pass?', 'restarts from the beginning;starts again;resets', 'After each outer iteration, the inner loop starts again from its initial value.', 'It runs fully each time.'],
        ['Why is indentation important in nested code?', 'shows which lines are inside which block;shows blocks;readability;easy to see structure', 'Indentation makes it clear which statements belong to the outer or inner block.', 'It shows structure.']
      ],
      [
        ['What is printed?\nint count = 0;\nfor (int a = 1; a <= 3; a++)\n  for (int b = 1; b <= 2; b++)\n    count++;\nConsole.WriteLine(count);', 6, 'Outer runs 3 times, inner runs 2 times each: 3 × 2 = 6.', 0, '6', 'Multiply 3 by 2.'],
        ['What is the last pair printed by this nested loop?\nfor (int r = 1; r <= 2; r++)\n  for (int c = 1; c <= 3; c++)\n    Console.WriteLine(r * 10 + c);', 23, 'Last outer r = 2, last inner c = 3: 2 × 10 + 3 = 23.', 0, '23', 'Find the final outer and inner values.']
      ],
      ['How many times does the inner body run?\nfor (int i = 0; i < 4; i++)\n  for (int j = 0; j < 3; j++)\n    Console.WriteLine("x");', ['7', '12', '4', '3'], 1, 'Outer loop runs 4 times; for each outer pass the inner loop runs 3 times: 4 × 3 = 12.', 'Multiply the two loop counts.'],
      {
        p: 'Explain how a nested loop works and state how many times the inner body runs when the outer loop runs 5 times and the inner loop runs 4 times.',
        kp: [
          ['one loop is inside another loop', ['loop inside another loop', 'inside another', 'inner loop', 'outer loop']],
          ['inner loop runs completely for each outer pass', ['inner loop runs completely', 'runs to completion', 'for each outer', 'restarts', 'each pass of the outer']],
          ['total is 20', ['20', '5 × 4', '5 x 4']]
        ], min: 2,
        model: 'A nested loop has an inner loop inside an outer loop. For each pass of the outer loop, the inner loop runs completely from start to finish. With 5 outer passes and 4 inner passes each, the inner body runs 5 × 4 = 20 times.',
        w: 'Describe the outer pass controlling restarts of the inner loop, then multiply.',
        h: 'Say the inner loop restarts for every outer pass, then multiply 5 by 4.'
      }, { rich: true,
        analogy: 'Think of a clock: the minute hand (inner loop) goes all the way round once for each step of the hour hand (outer loop). Or think of a school timetable: for each day, you walk through every lesson in order.',
        formal: 'Step 1: identify the outer structure and its count or condition. Step 2: identify the inner structure and what it depends on. Step 3: trace one complete outer pass, running the inner structure fully. Step 4: repeat for each outer pass and count inner executions as outer × inner. Step 5: use indentation to keep each block clear.',
        faded: {
          prompt: 'Complete the last step: a nested loop has an outer loop of 4 passes and an inner loop of 3 passes. How many times does the inner body run in total?',
          steps: ['The inner loop runs 3 times for every outer pass.', 'There are 4 outer passes.', 'Total inner runs = 4 × 3 = ?'],
          answer: '12', accept: ['12'],
          hint: 'Multiply the number of outer passes by inner passes.',
          why: '4 outer passes × 3 inner passes = 12 executions of the inner body.'
        },
        misconception: 'cs-trace-loop',
        reteach: 'In a nested loop the inner loop starts again and runs fully for every outer pass. Multiply outer count by inner count. In nested selection the inner IF only gets tested when the outer condition is true.',
        teachBack: [
          'Nesting means putting one selection or loop inside another.',
          'In nested loops the inner loop runs completely for each pass of the outer loop.',
          'Total inner runs equal outer passes multiplied by inner passes.',
          'Nested IF statements only test their inner conditions when the outer condition is true.'
        ]
      })
    ,
    L('arithmetic-operators', '3.2.3', 'core',
      'Arithmetic operations in C# and pseudo-code',
      'Use addition, subtraction, multiplication, real division, integer division and remainder correctly in programs.',
      'Programs use arithmetic operators to calculate values. Addition is +, subtraction is -, multiplication is *, and real division is / when at least one operand is a real (double) number. Integer division DIV (C# / when both operands are int) gives the whole-number quotient and throws away the remainder; remainder MOD (C# %) gives what is left over. For example, 17 DIV 5 = 3 and 17 MOD 5 = 2. Operator precedence applies: brackets first, then * / DIV MOD, then + - from left to right. Use brackets when you want a sum before a division, such as (a + b) / 2.',
      [
        'C# arithmetic:\nint a = 17, b = 5;\nConsole.WriteLine(a / b);  // 3 (integer division)\nConsole.WriteLine(a % b);  // 2 (remainder)\nConsole.WriteLine(17.0 / 5); // 3.4 (real division)',
        'Pseudo-code: quotient = 17 DIV 5 gives 3; remainder = 17 MOD 5 gives 2.',
        'Precedence: 2 + 3 * 4 = 14, but (2 + 3) * 4 = 20.'
      ],
      [
        ['integer division', 'Division that gives only the whole-number quotient, discarding the remainder; DIV in pseudo-code.'],
        ['remainder', 'The amount left over after integer division; MOD % in pseudo-code and C#.'],
        ['real division', 'Division that keeps the fractional part, such as 7.0 / 2 = 3.5.'],
        ['operator precedence', 'The order in which operators are evaluated, with brackets first and * before +.']
      ],
      [
        ['What is 0 MOD 5?', '0;zero', '0 divided by 5 is 0 remainder 0, so 0 MOD 5 = 0.', 'Zero has no remainder.'],
        ['What is 23 DIV 4?', '5', '4 goes into 23 five whole times, with 3 left over.', 'Find the whole-number quotient.'],
        ['What is 23 MOD 4?', '3', '23 - 4 × 5 = 3, so the remainder is 3.', 'Find the leftover after the largest multiple of 4.'],
        ['Which has higher precedence: + or *?', 'multiplication;*', 'Multiplication is done before addition unless brackets change the order.', 'Think BIDMAS/BODMAS.']
      ],
      [
        ['What is 29 DIV 6?', 4, '6 × 4 = 24, so the whole-number quotient is 4.', 0, '4', 'Find the largest multiple of 6 not greater than 29.'],
        ['What is 29 MOD 6?', 5, '29 - 24 = 5, so the remainder is 5.', 0, '5', 'Subtract 6 × 4 from 29.']
      ],
      ['What is the value of 10 + 2 * 3 in C#?', ['36', '16', '18', '26'], 1, 'Multiplication happens before addition: 2 * 3 = 6, then 10 + 6 = 16.', 'Apply precedence before adding.'],
      {
        p: 'Explain the difference between DIV and MOD, and work out 47 DIV 8 and 47 MOD 8.',
        kp: [
          ['DIV gives the integer quotient', ['whole-number quotient', 'integer quotient', 'how many whole times', 'whole number']],
          ['MOD gives the remainder', ['remainder', 'left over', 'what is left']],
          ['47 DIV 8 = 5', ['5', '47 DIV 8 = 5', '5 remainder 7']],
          ['47 MOD 8 = 7', ['7', '47 MOD 8 = 7']]
        ], min: 3,
        model: 'DIV gives the whole-number quotient after division, while MOD gives the remainder. 8 × 5 = 40 and 47 - 40 = 7, so 47 DIV 8 = 5 and 47 MOD 8 = 7.',
        w: 'DIV is how many whole times the divisor fits; MOD is what remains.',
        h: 'Find the largest multiple of 8 below 47, then subtract.'
      })
    ,
    L('integer-division-mod', '3.2.3', 'core',
      'Integer division, remainders and rounding in programs',
      'Use DIV and MOD for real programming tasks such as converting units, testing even numbers and making change.',
      'Integer division and remainder are useful in many programs. To test whether an integer is even, check n % 2 == 0; if not, it is odd. To convert a total number of minutes into hours and minutes, use hours = totalMinutes DIV 60 and minutes = totalMinutes MOD 60. To convert pence into pounds and pence, use pounds = pence DIV 100 and remainder = pence MOD 100. Remember that dividing two ints in C# gives an int, so use a double or cast if you need the decimal answer. Round using Math.Round when an answer needs to be rounded rather than truncated.',
      [
        'C# even test:\nif (number % 2 == 0) Console.WriteLine("Even"); else Console.WriteLine("Odd");',
        'Minutes to hours and minutes:\nint totalMinutes = 145;\nint hours = totalMinutes / 60;   // 2\nint minutes = totalMinutes % 60; // 25',
        'Pence to pounds:\nint pence = 375;\nint pounds = pence / 100; // 3\nint left = pence % 100;   // 75'
      ],
      [
        ['even number', 'An integer that can be divided by 2 with no remainder; n % 2 == 0.'],
        ['odd number', 'An integer that leaves remainder 1 when divided by 2; n % 2 == 1.'],
        ['remainder', 'The value left over after integer division, found with MOD or %.'],
        ['truncation', 'Dropping the fractional part when dividing integers or casting a real to an int.']
      ],
      [
        ['Which expression tests whether n is even?', 'n % 2 == 0;n%2==0;n MOD 2 = 0', 'An even number has remainder 0 when divided by 2, so test n % 2 == 0.', 'Check the remainder mod 2.'],
        ['What is 145 DIV 60?', '2', '60 fits twice into 145, leaving 25.', 'Find the whole hours in 145 minutes.'],
        ['What is 145 MOD 60?', '25', '145 - 120 = 25, so 25 minutes remain.', 'Find the leftover minutes.'],
        ['What happens to the decimal part when both operands of / are int in C#?', 'it is discarded;truncated;discarded', 'Integer division discards the fractional part.', 'It truncates.']
      ],
      [
        ['Convert 200 minutes to hours using integer division (whole hours only).', 3, '200 / 60 = 3 whole hours.', 0, '3', 'Find how many whole 60s fit in 200.'],
        ['Convert 200 minutes to leftover minutes using MOD 60.', 20, '200 - 3 × 60 = 20 minutes.', 0, '20', 'Subtract 180 from 200.']
      ],
      ['What are the hours and minutes for 500 minutes using DIV and MOD by 60?', ['8 hours 20 minutes', '8 hours 2 minutes', '5 hours 0 minutes', '83 hours 20 minutes'], 0, '500 DIV 60 = 8 and 500 MOD 60 = 20, so 8 hours 20 minutes.', 'Find 8 × 60 = 480 and the leftover 20.'],
      {
        p: 'Explain how a program can convert 375 pence into pounds and pence using integer division and remainder. Give the values of each calculation.',
        kp: [
          ['use DIV or / to find whole pounds', ['integer division', 'DIV', '/ 100', 'divide by 100']],
          ['use MOD or % to find pence left over', ['MOD', '% 100', 'remainder']],
          ['pounds = 3', ['3 pounds', '3']],
          ['pence = 75', ['75', '75 pence']]
        ], min: 3,
        model: 'Use integer division by 100 to find whole pounds: 375 DIV 100 = 3 pounds. Use remainder: 375 MOD 100 = 75 pence. So 375 pence is 3 pounds and 75 pence.',
        w: 'DIV by 100 gives whole pounds; MOD 100 gives the remaining pence.',
        h: '375 / 100 = 3 remainder 75.'
      })
    ,
    L('relational-operators', '3.2.4', 'foundation',
      'Relational operators and comparisons',
      'Use equal to, not equal to, less than, greater than, less than or equal and greater than or equal in conditions.',
      'Relational operators compare two values and produce true or false. They are == (equal to), != (not equal to), < (less than), > (greater than), <= (less than or equal to) and >= (greater than or equal to). In C# the result is a bool. In AQA pseudo-code the same ideas are written =, <> or !=, <, >, <= and >= depending on the question. Relational operators are used in IF conditions and loop conditions. Remember that = assigns a value while == compares values, and strings can be compared for equality with == in C#.',
      [
        'C# comparisons:\nint age = 16;\nbool canVote = age >= 18; // false\nbool isTeen = age >= 13 && age <= 19; // true',
        'Checking a password match:\nif (entered == "secret") { Console.WriteLine("Welcome"); }',
        'AQA pseudo-code:\nIF mark >= 50 THEN\n  OUTPUT "Pass"\nENDIF'
      ],
      [
        ['relational operator', 'An operator that compares two values and gives true or false, such as < or ==.'],
        ['equal to', 'The comparison operator == in C#, true when both values are the same.'],
        ['not equal to', 'The comparison operator != in C#, true when values differ.'],
        ['condition', 'An expression that evaluates to true or false and controls a selection or loop.']
      ],
      [
        ['Which operator means "not equal to" in C#?', '!=', '!= is the not-equal-to comparison operator in C#.', 'An equals sign with an exclamation mark.'],
        ['Which operator means "greater than or equal to"?', '>=', '>= is true when the left value is greater than or equal to the right.', 'Greater than plus equals.'],
        ['What type does a comparison such as 5 > 3 produce?', 'Boolean;bool;true or false', 'A comparison produces true or false, a Boolean value.', 'True or false.'],
        ['What is the difference between = and ==?', '= assigns a value, == compares values;assignment versus comparison;assigns vs compares', 'A single = assigns a value; a double == compares two values for equality.', 'One stores, one compares.']
      ],
      [
        ['How many of these comparisons are true for x = 7? x > 5, x == 7, x != 7, x <= 6', 2, 'x > 5 is true; x == 7 is true; x != 7 is false; x <= 6 is false. So 2 are true.', 0, '2', 'Evaluate each comparison for x = 7.'],
        ['How many of these are true for n = 12? n >= 12, n < 10, n != 12, n <= 12', 2, 'n >= 12 is true; n < 10 is false; n != 12 is false; n <= 12 is true. Two are true.', 0, '2', 'Test each with 12.']
      ],
      ['For score = 45, which condition is true?', ['score > 50', 'score >= 50', 'score < 50', 'score == 50'], 2, '45 is less than 50, so score < 50 is true; all the others are false.', 'Compare 45 with 50.'],
      {
        p: 'List the six relational operators and explain the difference between = and == in C#.',
        kp: [
          ['lists equal, not equal, less than, greater than, less/equal, greater/equal', ['==', '!=', '<', '>', '<=', '>=']],
          ['= assigns a value', ['assignment', 'assigns', 'stores a value', 'assign']],
          ['== compares two values and gives true or false', ['compares', 'equality', 'true or false', 'boolean']]
        ], min: 2,
        model: 'The six relational operators are == (equal to), != (not equal to), < (less than), > (greater than), <= (less than or equal to) and >= (greater than or equal to). In C#, = assigns a value to a variable, while == compares two values and gives true or false.',
        w: 'Name all six operators and distinguish assignment from comparison.',
        h: 'Start with ==, !=, <, >, <=, >=.'
      })
    ,
    L('boolean-operators-conditions', '3.2.5', 'core',
      'Boolean operators: NOT, AND and OR in conditions',
      'Combine conditions with NOT, AND and OR in C# and pseudo-code and work out when a combined condition is true.',
      'Boolean operators combine or invert conditions. NOT (! in C#) reverses true and false. AND (&& in C#) is true only when both conditions are true. OR (|| in C#) is true when at least one condition is true. For example, a discount app might check age >= 60 AND student == true, so both must hold; a warning might check temperature < 0 OR roadsIcy, so either one triggers it. AQA pseudo-code uses NOT, AND and OR. Use brackets to make the order clear: (a > 0 AND a < 10) OR b == 5.',
      [
        'C# combined condition:\nif (age >= 13 && age <= 19) Console.WriteLine("Teenager");\nif (day == "Sat" || day == "Sun") Console.WriteLine("Weekend");',
        'Negation:\nif (!isLocked) Console.WriteLine("Open");',
        'Pseudo-code:\nIF mark >= 50 AND attendance >= 80 THEN\n  OUTPUT "Pass"\nENDIF'
      ],
      [
        ['Boolean operator', 'An operator that combines or reverses conditions: NOT, AND or OR.'],
        ['AND', 'A Boolean operator that is true only when both conditions are true; && in C#.'],
        ['OR', 'A Boolean operator that is true when at least one condition is true; || in C#.'],
        ['NOT', 'A Boolean operator that reverses a value, turning true into false and false into true; ! in C#.']
      ],
      [
        ['Which C# operator means AND?', 'AND;&&;and', '&& is logical AND in C#, true only when both sides are true.', 'Two ampersands.'],
        ['Which C# operator means OR?', 'OR;||;or', '|| is logical OR in C#, true when at least one side is true.', 'Two vertical bars.'],
        ['What does NOT true give?', 'false', 'NOT reverses true to false.', 'It flips the value.'],
        ['For A AND B to be true, what must be true?', 'both A and B are true;both are true;both', 'AND requires both conditions to be true.', 'Both sides must hold.']
      ],
      [
        ['How many of the 4 possible pairs of true/false inputs make A AND B true?', 1, 'Only (true, true) makes AND true, so 1 out of 4.', 0, '1', 'AND is true only for one input pair.'],
        ['How many of the 4 possible pairs of true/false inputs make A OR B true?', 3, 'OR is false only when both inputs are false, so 3 out of 4 are true.', 0, '3', 'All pairs except false, false.']
      ],
      ['Which condition is true when age = 15 and hasTicket = false?', ['age >= 13 && hasTicket', 'age >= 13 || hasTicket', 'age < 13 && hasTicket', '!hasTicket && age < 13'], 1, 'age >= 13 is true and hasTicket is false; OR is true when at least one is true, so age >= 13 || hasTicket is true.', 'Check each side, then apply AND/OR.'],
      {
        p: 'Explain what NOT, AND and OR do, and write a condition that is true when temperature is below 0 OR roads are icy in C# style.',
        kp: [
          ['NOT reverses true/false', ['reverses', 'flips', 'opposite', 'turns true into false']],
          ['AND true only when both conditions are true', ['both conditions are true', 'both must be true', 'both are true', 'both']],
          ['OR true when at least one condition is true', ['at least one', 'either condition', 'one or both']],
          ['condition temperature < 0 || roadsIcy', ['temperature < 0 || roadsIcy', 'temp < 0 || icy', '|| roadsIcy', 'or roads are icy']]
        ], min: 3,
        model: 'NOT reverses a Boolean value. AND is true only when both conditions are true. OR is true when at least one condition is true. A C# condition for freezing or icy roads is: temperature < 0 || roadsIcy.',
        w: 'Define each operator and use || for OR between the two conditions.',
        h: 'Use temperature < 0 || roadsIcy.'
      })
  ];
});
