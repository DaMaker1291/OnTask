/* AQA GCSE Computer Science 8525 course data: Programming advanced (3.2.6-3.2.11). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.OnTaskCs8525Parts = root.OnTaskCs8525Parts || []; var list = factory(); for (var i = 0; i < list.length; i++) root.OnTaskCs8525Parts.push(list[i]); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function L(id, sp, diff, title, summary, teach, examples, terms, facts, calcs, choice, written, extra) {
    return Object.assign({ id: id, sec: 'programming', sp: sp, diff: diff, title: title, summary: summary, teach: teach, examples: examples, terms: terms, facts: facts, calcs: calcs, choice: choice, written: written }, extra || {});
  }
  return [
    L('arrays-1d', '3.2.6', 'core',
      'One-dimensional arrays',
      'Declare, fill, index and loop through one-dimensional arrays in C#, and avoid off-by-one errors.',
      'An array is a data structure that stores a fixed number of items of the same data type under one name. In C# you declare int[] scores = new int[5]; which creates 5 integers. Each item is accessed by an index in square brackets. C# arrays are zero-based: scores[0] is the first item and scores[4] is the fifth and last item. A loop is used to fill or process an array, for example for (int i = 0; i < scores.Length; i++). Trying to access scores[5] causes an index-out-of-range error because the last valid index is length - 1.',
      [
        'C# array declaration and loop:\nint[] scores = new int[4];\nscores[0] = 12;\nscores[1] = 8;\nfor (int i = 0; i < scores.Length; i++) Console.WriteLine(scores[i]);',
        'Finding a total:\nint total = 0;\nfor (int i = 0; i < marks.Length; i++) total += marks[i];\nConsole.WriteLine(total);',
        'AQA pseudo-code style:\nFOR i = 0 TO 9\n  OUTPUT names[i]\nENDFOR'
      ],
      [
        ['array', 'A data structure holding a fixed number of items of the same type under one name.'],
        ['index', 'The position of an item in an array, starting at 0 in C#.'],
        ['element', 'One item stored in an array, such as scores[2].'],
        ['out of range', 'An error caused by using an index that does not exist, such as scores[5] in a 5-item array.']
      ],
      [
        ['What is the index of the first item in a C# array?', '0;zero', 'C# arrays are zero-based, so the first item is at index 0.', 'Counting starts at zero.'],
        ['In an array of 10 items, what is the last valid index?', '9;nine', 'The valid indices are 0 to 9 because the length is 10.', 'One less than the length.'],
        ['Which property gives the number of items in a C# array?', 'Length;length', 'array.Length gives the number of elements in a C# array.', 'It is the length of the array.'],
        ['What error happens if you use an index larger than length - 1?', 'index out of range;out of range;runtime error', 'The index is outside the array bounds, causing an index-out-of-range error.', 'The index does not exist.']
      ],
      [
        ['How many elements are in int[] a = new int[7]?', 7, 'new int[7] creates an array of 7 integers.', 0, '7', 'Read the size inside the square brackets.'],
        ['What is the output?\nint[] a = {3, 5, 2};\nConsole.WriteLine(a[0] + a[2]);', 5, 'a[0] = 3 and a[2] = 2, so 3 + 2 = 5.', 0, '5', 'Index 0 is first and index 2 is last in a 3-item array.']
      ],
      ['Which loop correctly visits every item of int[] a?', ['for (int i = 1; i <= a.Length; i++)', 'for (int i = 0; i < a.Length; i++)', 'for (int i = 0; i <= a.Length; i++)', 'for (int i = 0; i < a.Length - 1; i--)'], 1, 'Valid indices are 0 to a.Length - 1, so i < a.Length visits all items and stops before out of range.', 'Start at 0 and stop before Length.'],
      {
        p: 'Explain how a one-dimensional array stores data and write a C# loop that adds all the values in int[] marks and stores the total.',
        kp: [
          ['stores multiple items of the same type under one name', ['same type', 'same data type', 'one name', 'fixed number', 'multiple items']],
          ['uses an index starting at 0', ['index', 'zero-based', 'starts at 0', 'square brackets']],
          ['loop runs from 0 while i < marks.Length', ['i = 0', 'i < marks.Length', 'i < marks.length', '0 to marks.Length - 1']],
          ['adds each element to total', ['total += marks[i]', 'total = total + marks[i]', 'total += marks', 'sum']]
        ], min: 3,
        model: 'A one-dimensional array stores multiple items of the same data type under one name, accessed by an index starting at 0. To add all values: int total = 0; for (int i = 0; i < marks.Length; i++) { total += marks[i]; }.',
        w: 'Mention same type, indexing from 0 and a loop bounded by Length.',
        h: 'Write int total = 0; then loop i from 0 while i < marks.Length.'
      })
    ,
    L('arrays-2d', '3.2.6', 'stretch',
      'Two-dimensional arrays and nested loops',
      'Declare and access two-dimensional arrays in C# and use nested loops to process rows and columns.',
      'A two-dimensional array stores items arranged in rows and columns, like a table or grid. In C# you declare int[,] grid = new int[3, 4]; for 3 rows and 4 columns. An item is accessed with two indices, grid[row, col], both starting at 0. To visit every item you need nested loops: an outer loop for the row and an inner loop for the column. grid.GetLength(0) gives the number of rows and grid.GetLength(1) gives the number of columns. Two-dimensional arrays are useful for game boards, seating plans, image grids and marks tables.',
      [
        'C# 2D array:\nint[,] grid = new int[2, 3];\ngrid[0, 0] = 5;\ngrid[1, 2] = 9;\nConsole.WriteLine(grid[0, 0] + grid[1, 2]); // 14',
        'Nested loops over a grid:\nfor (int r = 0; r < grid.GetLength(0); r++)\n  for (int c = 0; c < grid.GetLength(1); c++)\n    Console.Write(grid[r, c] + " ");',
        'A 4 × 4 chessboard is a two-dimensional array with 4 rows and 4 columns, holding 16 items in total.'
      ],
      [
        ['two-dimensional array', 'An array arranged in rows and columns, accessed using two indices.'],
        ['row', 'A horizontal line of items in a two-dimensional array; the first index in C#.'],
        ['column', 'A vertical line of items in a two-dimensional array; the second index in C#.'],
        ['GetLength', 'A C# method that returns the size of a chosen dimension of a multidimensional array.']
      ],
      [
        ['How many indices are needed to access an item in a 2D array?', '2;two', 'A 2D array uses two indices: [row, column].', 'One for row, one for column.'],
        ['In int[,] grid = new int[3, 4], how many rows are there?', '3;three', 'The first dimension is the number of rows: 3.', 'First number is rows.'],
        ['In int[,] grid = new int[3, 4], how many columns are there?', '4;four', 'The second dimension is the number of columns: 4.', 'Second number is columns.'],
        ['Which loop structure visits every item of a 2D array?', 'nested loops;two nested loops;loop inside a loop', 'One loop for rows and an inner loop for columns visits every cell.', 'A loop inside a loop.']
      ],
      [
        ['How many items are in int[,] grid = new int[3, 5]?', 15, '3 rows × 5 columns = 15 items.', 0, '15', 'Multiply rows by columns.'],
        ['What is grid[1, 2] + grid[0, 0] if grid[0, 0] = 4 and grid[1, 2] = 7?', 11, '4 + 7 = 11.', 0, '11', 'Read both cells and add.']
      ],
      ['What is the output?\nint[,] g = {{1, 2}, {3, 4}};\nConsole.WriteLine(g[1, 0]);', ['1', '2', '3', '4'], 2, 'Row 1, column 0 is the first item of the second row, which is 3.', 'Row index 1 is the second row; column 0 is the first column.'],
      {
        p: 'Explain how a two-dimensional array is stored and accessed, and state how many items a 4 by 6 grid holds.',
        kp: [
          ['arranged in rows and columns', ['rows and columns', 'table', 'grid']],
          ['accessed with two indices', ['two indices', '[row, col]', 'row and column index', 'row, column']],
          ['nested loops visit all cells', ['nested loop', 'loop inside a loop', 'outer loop for rows', 'inner loop for columns']],
          ['4 by 6 holds 24 items', ['24', '4 × 6', '4 x 6']]
        ], min: 3,
        model: 'A two-dimensional array stores items in rows and columns like a table. Each item is accessed with two indices [row, column]. Nested loops visit every cell, with an outer loop for rows and an inner loop for columns. A 4 by 6 grid holds 4 × 6 = 24 items.',
        w: 'Mention rows and columns, two indices, nested loops and multiply 4 by 6.',
        h: 'Say that 4 × 6 gives the number of cells.'
      })
    ,
    L('records-structs', '3.2.6', 'stretch',
      'Records and structs for related data',
      'Define and use a record (struct or class in C#) to group related fields about one item.',
      'An array holds many items of the same type, but a record groups different fields about one thing, such as a student with a name, age and average mark. AQA pseudo-code uses RECORD ... ENDRECORD with fields such as name : String and score : Integer. In C# you define a struct or class with properties or fields and create objects from it. Each record has its own values for every field. Records make programs easier to read because related data stays together, and an array of records can store a whole table, such as a list of books with title, author and price.',
      [
        'AQA-style record:\nRECORD Student\n  name : String\n  age : Integer\n  average : Real\nENDRECORD',
        'C# struct:\nstruct Student {\n    public string Name;\n    public int Age;\n    public double Average;\n}\nStudent s = new Student();\ns.Name = "Shaurjesh"; s.Age = 15;',
        'Declaring an array of records: Student[] classList = new Student[30]; then classList[0].Name gives the first student\'s name.'
      ],
      [
        ['record', 'A data structure that groups together related fields of different data types about one item.'],
        ['field', 'One named data item inside a record, such as name or age.'],
        ['struct', 'A C# value type used to define a record-like structure with fields or properties.'],
        ['object', 'An instance of a struct or class created from the definition, holding its own field values.']
      ],
      [
        ['What is a data structure that groups related fields about one item called?', 'record;struct;class', 'A record groups related fields such as name, age and average about one item.', 'AQA pseudo-code uses RECORD.'],
        ['In AQA pseudo-code, which keyword closes a record definition?', 'ENDRECORD', 'RECORD ... ENDRECORD defines the start and end of a record.', 'END followed by RECORD.'],
        ['How many fields does a record with name, age and average have?', '3;three', 'There are three named fields inside that record.', 'Count the field lines.'],
        ['Which data structure is better for one student with name and age: an int array or a record?', 'record;record or struct', 'A record allows different types and named fields, while an int array holds only integers.', 'Different types of data need a record.']
      ],
      [
        ['A record has 4 fields and an array stores 12 records. How many field values are stored in total?', 48, '12 records × 4 fields = 48 field values.', 0, '48', 'Multiply records by fields per record.'],
        ['A record has fields name (String), age (Integer) and price (Real). How many of these fields are numeric?', 2, 'Age and price are numeric; name is text, so 2 numeric fields.', 0, '2', 'Count age and price.']
      ],
      ['Which is the best reason to use a record for a book with title, author and price?', ['It stores all three fields in one variable of the same type', 'It groups related fields of different data types together', 'It sorts the fields automatically', 'It allows only integer values to be stored'], 1, 'A record groups related fields of different types under one name, unlike an array of one type.', 'Think about different data types staying together.'],
      {
        p: 'Explain what a record is and give one advantage of using a record for storing book details such as title, author and price.',
        kp: [
          ['groups related fields about one item', ['groups related', 'group together', 'related fields', 'one item', 'single item']],
          ['fields can have different data types', ['different data types', 'different types', 'String and Integer', 'mixed types']],
          ['advantage: keeps data together, easier to read or pass around', ['keeps data together', 'easier to read', 'easier to understand', 'pass to a subroutine', 'organised', 'one variable']]
        ], min: 2,
        model: 'A record is a data structure that groups related fields of different data types about one item. For a book, it can hold title as a String, author as a String and price as a Real. This keeps the data together, makes the program easier to read and lets the whole book be passed to a subroutine.',
        w: 'Say that a record groups related fields of different types, then give a clarity or reuse advantage.',
        h: 'Mention title, author and price as different types in one record.'
      })
    ,
    L('console-input-output', '3.2.7', 'foundation',
      'Keyboard input and display output',
      'Obtain input with Console.ReadLine(), convert it to the right type and output results with Console.WriteLine().',
      'Programs need to get data from the user and show results. In C# Console.ReadLine() reads a line of text typed by the user, and Console.WriteLine() displays text or values on the screen. Because ReadLine returns a string, convert numeric input with int.Parse or double.Parse before calculations. Use + to join text and values in output, or use string interpolation such as $"Total: {total}". A prompt before input, such as Console.Write("Enter name: "), tells the user what to type. Output can show labels and units so the result is clear.',
      [
        'C# input and output:\nConsole.Write("Enter your name: ");\nstring name = Console.ReadLine();\nConsole.WriteLine("Hello, " + name);',
        'Reading a number and adding 10:\nConsole.Write("Enter a number: ");\nint n = int.Parse(Console.ReadLine());\nConsole.WriteLine("Result: " + (n + 10));',
        'String interpolation:\nint score = 8;\nConsole.WriteLine($"Score: {score}");'
      ],
      [
        ['Console.ReadLine()', 'A C# method that reads a line of text entered by the user.'],
        ['Console.WriteLine()', 'A C# method that prints text or values on the screen and moves to a new line.'],
        ['prompt', 'A message asking the user to enter data, such as "Enter your name: ".'],
        ['input', 'Data that a program receives from the user or another source.']
      ],
      [
        ['What data type does Console.ReadLine() return?', 'string', 'Console.ReadLine() returns text as a string, so numeric input must be converted.', 'It reads a line of text.'],
        ['Which C# method prints output on the screen?', 'Console.WriteLine();Console.WriteLine;Console.Write();Console.Write', 'Console.WriteLine prints output and starts a new line; Console.Write prints without a new line.', 'It writes a line to the console.'],
        ['Why convert input with int.Parse before adding 1?', 'input is a string;to do arithmetic;otherwise it joins text', 'Console.ReadLine returns a string, so adding 1 would join text instead of arithmetic unless converted.', 'String plus number concatenates.'],
        ['What is a prompt used for?', 'to ask the user what to enter;tells the user what to type;asks for input', 'A prompt tells the user what data the program expects.', 'It guides the user before input.']
      ],
      [
        ['What is output if the user enters 4 in this code?\nint n = int.Parse(Console.ReadLine());\nConsole.WriteLine(n * 3);', 12, 'n = 4, so 4 × 3 = 12 is printed.', 0, '12', 'Convert 4 to int, then multiply by 3.'],
        ['The user enters 2 and 5 on two lines. What is printed?\nint a = int.Parse(Console.ReadLine());\nint b = int.Parse(Console.ReadLine());\nConsole.WriteLine(a + b);', 7, '2 + 5 = 7.', 0, '7', 'Add the two converted integers.']
      ],
      ['What is printed by Console.WriteLine("Total: " + (3 + 4));?', ['Total: 34', 'Total: 7', '7', 'Total: 3 + 4'], 1, 'The brackets add 3 and 4 first to get 7, then the text "Total: " is joined to give "Total: 7".', 'Do the arithmetic inside brackets before joining.'],
      {
        p: 'Explain how a C# program reads a number typed by the user, and why conversion is needed before doing arithmetic.',
        kp: [
          ['Console.ReadLine reads the input', ['Console.ReadLine', 'ReadLine']],
          ['input is a string', ['returns a string', 'is a string', 'text', 'string']],
          ['use int.Parse or double.Parse to convert', ['int.Parse', 'double.Parse', 'Convert.ToInt32']],
          ['converted number can be used in arithmetic', ['arithmetic', 'add numbers', 'calculation', 'otherwise it joins text', 'concatenates']]
        ], min: 3,
        model: 'Use Console.ReadLine() to read the typed line. It returns a string, so convert it with int.Parse (or double.Parse for a decimal) before arithmetic. Without conversion, adding would join text instead of adding numbers.',
        w: 'Name ReadLine, say it returns a string, then name the conversion method.',
        h: 'Say Console.ReadLine returns a string and use int.Parse.'
      })
    ,
    L('string-length-position-substring', '3.2.8', 'core',
      'String handling: length, position and substring',
      'Use string length, position (IndexOf) and Substring in C#, remembering that positions start at 0.',
      'Strings have built-in operations for examining and extracting characters. In C# length is s.Length, which counts every character including spaces. IndexOf finds the position of the first occurrence of a substring and returns -1 if it is not found; positions start at 0. Substring(startIndex, length) returns a new string beginning at startIndex with the given number of characters; Substring(startIndex) returns from that position to the end. Remember that the first character is at index 0, so s[0] is the first character and s[s.Length - 1] is the last.',
      [
        'C# string operations:\nstring word = "Computer";\nConsole.WriteLine(word.Length);      // 8\nConsole.WriteLine(word.IndexOf("p")); // 3\nConsole.WriteLine(word.Substring(0, 3)); // Com',
        'Extracting a username from an email:\nstring email = "sam@school.org";\nint at = email.IndexOf("@");\nstring user = email.Substring(0, at); // sam',
        'Checking for a space:\nif (name.IndexOf(" ") >= 0) Console.WriteLine("Contains a space");'
      ],
      [
        ['length', 'The number of characters in a string, found with Length in C#.'],
        ['position', 'The index of a character or substring in a string, starting at 0; IndexOf finds it.'],
        ['substring', 'A section of a string extracted with Substring(start, length).'],
        ['character', 'A single letter, digit, symbol or space inside a string.']
      ],
      [
        ['What is the index of the first character in a C# string?', '0;zero', 'C# strings are zero-indexed, so the first character is at position 0.', 'Start counting at 0.'],
        ['What does IndexOf return if the substring is not found?', '-1', 'IndexOf returns -1 when the search text does not appear in the string.', 'A negative value.'],
        ['What is "HELLO".Length?', '5;five', 'The string has 5 characters: H, E, L, L, O.', 'Count each letter.'],
        ['What does "abcdef".Substring(2, 3) return?', 'cde', 'Starting at index 2 gives c, and three characters are c, d, e.', 'Index 0 = a, 1 = b, 2 = c.']
      ],
      [
        ['What is "Computer".Substring(0, 3)?. Give the number of characters returned.', 3, 'Substring(0, 3) takes three characters starting at index 0, giving "Com" which has 3 characters.', 0, '3', 'The second argument is the number of characters.'],
        ['What is "banana".IndexOf("na")?', 2, 'Index 0 = b, 1 = a, 2 = n; "na" starts at index 2.', 0, '2', 'Find the first n followed by a.']
      ],
      ['What does "AQA 8525".Substring(4, 4) return?', ['"8525"', '"AQA "', '"525"', '"25"'], 0, 'Index 0 = A, 1 = Q, 2 = A, 3 = space, 4 = 8. Four characters from index 4 are 8, 5, 2, 5.', 'Count four characters starting at index 4.'],
      {
        p: 'Explain how to find the number of characters in a string and how to extract the first three characters in C#. Use "Computer" as an example.',
        kp: [
          ['Length gives the number of characters', ['Length', 'length']],
          ['positions start at 0 and Substring takes start and length', ['Substring(0, 3)', 'starting at index 0', 'start index', 'three characters']],
          ['result for Computer is Com', ['Com', '"Com"']],
          ['Computer has 8 characters', ['8', 'eight']]
        ], min: 3,
        model: 'Use "Computer".Length to get the number of characters, which is 8. To extract the first three characters use Substring(0, 3): start at index 0 and take 3 characters, giving "Com".',
        w: 'Mention Length, zero-based indexing and Substring(0, 3).',
        h: 'Use Length for the count and Substring(0, 3) for the first three characters.'
      })
    ,
    L('string-concatenation-char-codes', '3.2.8', 'core',
      'String concatenation and character codes',
      'Join strings with concatenation, and convert between characters and character codes in C#.',
      'Concatenation joins strings end to end. In C# the + operator joins a string with another string or value, such as "Hello " + name, and string.Concat does the same. You can loop through a string character by character using an index. Characters have character codes: in ASCII, \'A\' is 65, \'B\' is 66 and so on. In C# you can get a character\'s code with (int)ch or Convert.ToInt32(ch), and turn a code back into a character with (char)code. This is useful for simple ciphers, checking whether a character is a letter and working with encoding tables.',
      [
        'C# concatenation:\nstring first = "Ada";\nstring last = "Lovelace";\nstring full = first + " " + last;\nConsole.WriteLine(full); // Ada Lovelace',
        'Character to code and back:\nchar letter = \'A\';\nint code = (int)letter;        // 65\nchar fromCode = (char)66;      // \'B\'',
        'Looping over a string:\nstring word = "cat";\nfor (int i = 0; i < word.Length; i++) Console.WriteLine(word[i]);'
      ],
      [
        ['concatenation', 'Joining two or more strings together end to end, using + in C#.'],
        ['character code', 'A number that represents a character in a character set, such as 65 for A in ASCII.'],
        ['ASCII', 'A 7-bit character encoding set with codes 0 to 127 for letters, digits and symbols.'],
        ['casting', 'Converting a value from one type to another, such as char to int to get its code.']
      ],
      [
        ['What operator joins strings in C#?', '+', 'The + operator concatenates strings, for example "Hello " + "Sam".', 'It is the plus sign.'],
        ['What is the ASCII code for capital A?', '65', 'In ASCII, capital A has code 65; B is 66 and so on.', 'It is between 64 and 66.'],
        ['Which C# cast turns a char into its integer code?', '(int);(int)ch;Convert.ToInt32', '(int)ch converts a char to its numeric character code.', 'Cast to int.'],
        ['How do you get the character with code 66 in C#?', '(char)66;(char) code', '(char)66 converts the integer 66 to the character \'B\'.', 'Cast the number to char.']
      ],
      [
        ['How many characters are in the concatenated string "Hello " + "Sam"?', 9, '"Hello " has 6 characters including the space; "Sam" has 3, so 6 + 3 = 9.', 0, '9', 'Count spaces too.'],
        ['If \'A\' is 65, what is the ASCII code of \'D\'?', 68, 'A=65, B=66, C=67, D=68.', 0, '68', 'Add 3 to 65.']
      ],
      ['What is the result of "2" + "3" + 4 in C#?', ['9', '234', '54', '"23" + 4 then error', '27'], 1, 'Evaluation is left to right: "2" + "3" gives "23"; then "23" + 4 joins text to give "234".', 'String + anything joins as text.'],
      {
        p: 'Explain what concatenation is and how a C# program can convert the character \'C\' to its character code.',
        kp: [
          ['concatenation joins strings end to end', ['joins strings', 'joining strings', 'end to end', 'combines text']],
          ['uses the + operator', ['+ operator', 'plus operator', 'the + sign', 'string + string']],
          ['casting char to int gives the code', ['(int)', '(int)ch', 'cast', 'Convert.ToInt32', 'character code']],
          ['code for C is 67 if A is 65', ['67', '66 for B', '65 for A']]
        ], min: 3,
        model: 'Concatenation joins strings end to end, using the + operator in C#. To convert \'C\' to its character code, cast it to int with (int)\'C\' (or use Convert.ToInt32). Since A is 65, B is 66 and C is 67.',
        w: 'Define concatenation, mention +, and show casting to int.',
        h: 'Use + for joining and (int) for the character code.'
      })
    ,
    L('string-conversions', '3.2.8', 'core',
      'String conversion operations',
      'Convert strings to integers and reals, and convert numbers to strings, choosing the right method and avoiding concatenation mistakes.',
      'Programs often need to change between strings and numbers. To convert a string to an integer use int.Parse(text) or Convert.ToInt32(text); to convert a string to a real use double.Parse(text). To convert a number to a string use ToString(), or join it to an empty string. These conversions matter because user input starts as a string and output often needs text. Converting can fail: int.Parse("abc") throws an error because "abc" is not a valid integer. Use TryParse or validation when input might be invalid. Remember that "5" + "3" concatenates to "53", while int.Parse("5") + int.Parse("3") gives 8.',
      [
        'C# conversions:\nstring s = "42";\nint n = int.Parse(s);            // 42\ndouble d = double.Parse("3.5"); // 3.5\nstring back = n.ToString();      // "42"',
        'Safe check with TryParse:\nint n;\nif (int.TryParse(input, out n)) Console.WriteLine(n + 1);\nelse Console.WriteLine("Not a number");',
        'Joining a number to text: int score = 7; string msg = "Score: " + score.ToString();'
      ],
      [
        ['string conversion', 'Changing data between a string and a numeric type, such as int.Parse or ToString.'],
        ['Parse', 'Converting a string into a number, such as int.Parse("42") giving 42.'],
        ['ToString', 'A C# method that converts a number or other value into a string.'],
        ['TryParse', 'A safe C# method that attempts conversion and returns true or false instead of crashing on bad input.']
      ],
      [
        ['Which method converts the string "25" to an integer?', 'int.Parse;Convert.ToInt32;int.Parse("25")', 'int.Parse("25") converts the text "25" into the integer 25.', 'Use a Parse method for int.'],
        ['Which method converts 3.5 to the string "3.5"?', 'ToString();ToString', '3.5.ToString() converts the number into the string "3.5".', 'Call ToString on the number.'],
        ['What happens if int.Parse("abc") runs?', 'an error;throws an error;exception;it fails', 'int.Parse cannot convert letters to an integer, so it throws an error.', '"abc" is not a valid number.'],
        ['What is double.Parse("2.5")?', '2.5;the real number 2.5', 'double.Parse converts the string "2.5" into the real number 2.5.', 'It becomes a decimal number.']
      ],
      [
        ['What does int.Parse("12") + int.Parse("8") equal?', 20, '12 + 8 = 20, because both strings are converted to integers first.', 0, '20', 'Convert both strings before adding.'],
        ['What is the length of the string produced by 3.ToString() + 4.ToString()?', 2, '3.ToString() gives "3" and 4.ToString() gives "4"; concatenating gives "34", which has 2 characters.', 0, '2', 'Join "3" and "4" then count characters.']
      ],
      ['What is the result of int.Parse("7") + int.Parse("5")?', ['75', '12', '"75"', 'Error'], 1, 'Both strings convert to integers 7 and 5; 7 + 5 = 12.', 'Convert both before adding.'],
      {
        p: 'Explain why string conversion is needed when reading a number from the user, and show how to convert the string "18" to an integer and back to a string in C#.',
        kp: [
          ['input is text, arithmetic needs a number', ['input is a string', 'input is text', 'returns a string', 'needs a number', 'arithmetic']],
          ['use int.Parse or Convert.ToInt32 for string to int', ['int.Parse', 'Convert.ToInt32']],
          ['use ToString to convert back to string', ['ToString()', 'ToString', '.ToString']],
          ['shows "18" becomes 18 then "18"', ['18', '"18"', 'int.Parse("18")']]
        ], min: 3,
        model: 'Keyboard input arrives as a string, so it must be converted to a number before arithmetic. Use int n = int.Parse("18"); to get the integer 18, then string s = n.ToString(); to convert it back to the string "18".',
        w: 'State the starting and target types and name Parse and ToString.',
        h: 'Use int.Parse("18") and 18.ToString().'
      })
    ,
    L('random-numbers', '3.2.9', 'core',
      'Random number generation',
      'Use a Random object in C# to generate random integers in a range for games, simulations and sampling.',
      'Random numbers are used in programs such as dice games, quizzes that pick questions, password generators and simulations. C# provides the Random class: Random rng = new Random(); then rng.Next(1, 7) returns a random integer from 1 up to but not including 7, so 1 to 6. The lower bound is inclusive and the upper bound is exclusive. rng.Next(10) returns 0 to 9, and rng.Next(1, 101) returns 1 to 100. Computers use pseudo-random numbers generated by an algorithm, so they look random but are reproducible with the same seed. In AQA pseudo-code random generation is written as RANDOM_INT(lower, upper) or similar.',
      [
        'C# dice roll:\nRandom rng = new Random();\nint roll = rng.Next(1, 7);\nConsole.WriteLine("You rolled " + roll);',
        'Random digit from 0 to 9:\nint digit = rng.Next(10); // returns 0, 1, ..., 9',
        'Random 1 to 100 inclusive:\nint number = rng.Next(1, 101);'
      ],
      [
        ['random number', 'A value produced so it appears unpredictable, often using a pseudo-random algorithm.'],
        ['Random class', 'The C# class used to create random numbers, for example rng.Next().'],
        ['range', 'The set of possible values a random number can take, from a lower to an upper bound.'],
        ['pseudo-random', 'Numbers generated by a deterministic algorithm that look random; not truly random.']
      ],
      [
        ['In C#, what does rng.Next(1, 7) return?', '1 to 6 inclusive;1 to 6;an integer from 1 to 6', 'The lower bound 1 is included and the upper bound 7 is excluded, so values are 1 to 6.', 'Upper bound is not included.'],
        ['In C#, what does rng.Next(10) return?', '0 to 9 inclusive;0 to 9;0-9', 'With one argument, Next(10) returns 0 up to 9.', 'Starts at 0 and stops before 10.'],
        ['Which method gets the next random number from a C# Random object?', 'Next();Next', 'Next() returns the next random integer from the Random object.', 'It is the method name on rng.'],
        ['Are computer random numbers truly random or pseudo-random?', 'pseudo-random;pseudo random', 'They are pseudo-random, produced by an algorithm so they look random.', 'They are generated by a deterministic algorithm.']
      ],
      [
        ['How many different values can rng.Next(1, 7) produce?', 6, 'Values are 1, 2, 3, 4, 5, 6: 6 possible outcomes.', 0, '6', 'Subtract the lower bound from the upper bound.'],
        ['What is the largest number rng.Next(1, 101) can return?', 100, 'Upper bound 101 is excluded, so the largest value is 100.', 0, '100', 'One less than the upper bound.']
      ],
      ['Which C# expression returns a random integer from 1 to 10 inclusive?', ['rng.Next(1, 10)', 'rng.Next(0, 10)', 'rng.Next(1, 11)', 'rng.Next(10)'], 2, 'The upper bound is exclusive, so Next(1, 11) gives 1 to 10 inclusive.', 'Add one to the upper bound for inclusive 10.'],
      {
        p: 'Explain how to generate a random integer from 1 to 6 in C# and explain why the numbers are called pseudo-random.',
        kp: [
          ['create a Random object', ['Random rng', 'new Random', 'Random object']],
          ['use Next(1, 7) with exclusive upper bound', ['Next(1, 7)', 'rng.Next(1, 7)', 'upper bound 7', '1 to 7', 'Next(1,7)']],
          ['pseudo-random because an algorithm produces the sequence', ['algorithm', 'deterministic', 'looks random', 'not truly random', 'seed']]
        ], min: 2,
        model: 'Create a Random object with Random rng = new Random(); then call rng.Next(1, 7). The lower bound 1 is included and the upper bound 7 is excluded, so the result is 1 to 6. The numbers are pseudo-random because a deterministic algorithm generates a sequence that only looks random.',
        w: 'Show new Random and Next(1, 7), then say an algorithm generates the sequence.',
        h: 'Remember the upper bound is excluded, so use 7 for a maximum of 6.'
      })
    ,
    L('subroutines-procedures-functions', '3.2.10', 'core',
      'Subroutines: procedures and functions',
      'Explain what a subroutine is, how to call one, and the difference between a procedure and a function.',
      'A subroutine is a named block of code kept out of the main program that can be called by writing its name. Subroutines help avoid repeating code, make programs easier to read and test, and allow code to be reused. In C# a procedure is a method with return type void, which does a job but returns no value, such as Console.WriteLine or a method that prints a receipt. A function returns a value to the calling code with the return keyword and has a return type such as int or double. AQA pseudo-code uses PROCEDURE name(...) and FUNCTION name(...) RETURNS type ... ENDFUNCTION.',
      [
        'C# procedure (no return value):\nvoid PrintGreeting(string name) {\n    Console.WriteLine("Hello " + name);\n}\nPrintGreeting("Sam");',
        'C# function (returns a value):\nint Add(int a, int b) {\n    return a + b;\n}\nint total = Add(3, 4); // 7',
        'AQA pseudo-code:\nFUNCTION Square(n)\n  RETURN n * n\nENDFUNCTION\nOUTPUT Square(5)'
      ],
      [
        ['subroutine', 'A named block of code that can be called from other parts of a program.'],
        ['procedure', 'A subroutine that performs a task but does not return a value; void in C#.'],
        ['function', 'A subroutine that returns a value to the code that called it.'],
        ['call', 'Running a subroutine by writing its name with any needed parameters.']
      ],
      [
        ['What is a named block of code that can be called called?', 'subroutine;method;procedure;function', 'A subroutine is a named block of code that can be called by name.', 'It can be a procedure or function.'],
        ['Which type of subroutine returns a value?', 'function', 'A function returns a value using return; a procedure returns no value.', 'Not a procedure.'],
        ['What return type does a C# procedure have?', 'void', 'A procedure has return type void, meaning it returns nothing.', 'It means nothing is returned.'],
        ['What keyword sends a value back from a function?', 'return', 'The return keyword ends the function and sends a value back to the caller.', 'It gives the answer back.']
      ],
      [
        ['A function Add(a, b) returns a + b. What does Add(12, 8) return?', 20, '12 + 8 = 20.', 0, '20', 'Add the two arguments.'],
        ['A function Double(n) returns n * 2. What is Double(Double(5))?', 20, 'Double(5) = 10, then Double(10) = 20.', 0, '20', 'Apply the function twice.']
      ],
      ['Which is true of a C# function?', ['It must have void return type', 'It returns a value to the calling code', 'It cannot take parameters', 'It runs automatically once at startup'], 1, 'A function returns a value with return; a procedure has void and returns nothing.', 'Functions return a value.'],
      {
        p: 'Explain what a subroutine is and give one difference between a procedure and a function.',
        kp: [
          ['named block of code that can be called', ['named block of code', 'block of code', 'can be called', 'named section']],
          ['avoids repetition or makes code reusable/easier to test', ['reuse', 'avoid repeating', 'easier to test', 'easier to read', 'modular']],
          ['function returns a value, procedure does not', ['function returns a value', 'procedure does not return', 'procedure returns no value', 'void', 'returns a value']]
        ], min: 2,
        model: 'A subroutine is a named block of code that can be called from other parts of a program, which helps avoid repetition and makes code easier to test. A function returns a value to the calling code, while a procedure performs a task without returning a value (void in C#).',
        w: 'Define subroutine, mention reuse, and contrast returning a value with void.',
        h: 'Say that functions return a value and procedures do not.'
      })
    ,
    L('parameters-arguments', '3.2.10', 'core',
      'Parameters and arguments',
      'Pass data into subroutines using parameters, including more than one parameter, and explain how the data is passed.',
      'Parameters are the inputs listed in a subroutine definition; arguments are the actual values supplied when the subroutine is called. In C# void Greet(string name, int age) has two parameters: a string and an int. Calling Greet("Sam", 15) passes two arguments, which are copied into the parameters for that call. Parameters let one subroutine work with different data each time, such as calculating the area of different rectangles or checking different scores. AQA 8525 uses the word parameter for both the definition and the values passed.',
      [
        'C# method with two parameters:\nvoid PrintTotal(string item, double price) {\n    Console.WriteLine(item + " costs " + price);\n}\nPrintTotal("Book", 7.50);',
        'Function with parameters:\nint Area(int width, int height) {\n    return width * height;\n}\nConsole.WriteLine(Area(4, 5)); // 20',
        'Calling with wrong types or count causes a compile error, for example Area(4) missing the second parameter.'
      ],
      [
        ['parameter', 'A named input in a subroutine definition that receives a value when called.'],
        ['argument', 'The actual value passed to a subroutine when it is called.'],
        ['pass data', 'Sending values into a subroutine through its parameters.'],
        ['signature', 'The name and parameter list of a subroutine that shows how it is called.']
      ],
      [
        ['Where are parameters written in C#?', 'in the parentheses after the method name;inside brackets;parentheses', 'Parameters are listed inside the parentheses in the method definition.', 'After the method name.'],
        ['How many parameters does void Show(int a, string b) have?', '2;two', 'It has two parameters: int a and string b.', 'Count the comma-separated list.'],
        ['What is the value passed in a call called?', 'argument;arguments', 'The actual value supplied in a call is an argument (AQA often calls it a parameter too).', 'It is the actual value passed.'],
        ['Why use parameters in a subroutine?', 'so it can work with different data each time;reuse with different values;pass data in', 'Parameters let the same subroutine process different inputs on each call.', 'It makes the subroutine reusable.']
      ],
      [
        ['A function Area(w, h) returns w * h. What does Area(6, 7) return?', 42, '6 × 7 = 42.', 0, '42', 'Substitute w = 6 and h = 7.'],
        ['A method has 3 parameters and is called 4 times. How many arguments are passed in total?', 12, 'Each call passes 3 arguments, and 4 calls pass 4 × 3 = 12 arguments in total.', 0, '12', 'Multiply calls by arguments per call.']
      ],
      ['Which call correctly matches void DrawLine(int length, char symbol)?', ['DrawLine(5);', 'DrawLine(5, \'*\');', 'DrawLine(\'*\', 5);', 'DrawLine();'], 1, 'The signature needs an int then a char: DrawLine(5, \'*\') matches both order and types.', 'Match the order and types int then char.'],
      {
        p: 'Explain how data is passed into a subroutine using parameters, using a method with two parameters as an example.',
        kp: [
          ['parameters are listed in the subroutine definition', ['in the definition', 'in parentheses', 'parameter list', 'method definition']],
          ['arguments supply actual values in the call', ['values in the call', 'actual values', 'when called', 'call passes']],
          ['values are copied into the parameters for that call', ['copied', 'passed into', 'received by', 'matched to']],
          ['example with two parameters such as Area(width, height)', ['Area(4, 5)', 'width, height', 'two parameters', 'Add(3, 4)', 'PrintTotal']]
        ], min: 3,
        model: 'Parameters are named inputs listed in the subroutine definition, such as int Area(int width, int height). When the subroutine is called with Area(4, 5), the arguments 4 and 5 are passed and copied into width and height for that call, so the subroutine returns 20.',
        w: 'Contrast definition parameters with call arguments, and note values are copied into the parameters.',
        h: 'Use Area(4, 5) to show two parameters receiving values.'
      })
    ,
    L('return-values', '3.2.10', 'core',
      'Return values from functions',
      'Write functions that return values, store the result in a variable and explain how data is passed back to the caller.',
      'A function returns a value to the code that called it using the return keyword. The return type in the definition, such as int, string or bool, says what type of value will come back. When the call runs, the returned value can be stored in a variable, printed, or used inside a larger expression, for example int total = Add(3, 4) * 2;. A function stops immediately when it reaches return, so code after return in the same path does not run. A procedure cannot be used as a value because it returns nothing (void).',
      [
        'C# function returning an int:\nint Square(int n) {\n    return n * n;\n}\nint result = Square(6);\nConsole.WriteLine(result); // 36',
        'Function returning a bool:\nbool IsPass(int mark) {\n    return mark >= 40;\n}\nif (IsPass(45)) Console.WriteLine("Pass");',
        'Using the result in an expression: int total = Square(3) + Square(4); gives 9 + 16 = 25.'
      ],
      [
        ['return value', 'The value a function sends back to the code that called it.'],
        ['return type', 'The data type stated in a function definition for the value it returns, such as int.'],
        ['calling code', 'The part of the program that calls a subroutine and receives any returned value.'],
        ['void', 'A return type meaning the subroutine returns no value.']
      ],
      [
        ['Which keyword returns a value from a C# function?', 'return', 'The return keyword sends a value back and ends the function.', 'It gives the result back.'],
        ['What return type should a function that returns true or false have?', 'bool;Boolean', 'A true/false result is a bool (Boolean).', 'It is a Boolean value.'],
        ['Can a void procedure be assigned to a variable as a result?', 'no', 'A void procedure returns no value, so it cannot be used as a value.', 'It returns nothing.'],
        ['What happens to a function when it reaches return?', 'it ends;it stops;returns the value and ends', 'The function stops running and sends the value back to the caller.', 'It finishes at that point.']
      ],
      [
        ['What does Square(7) return if Square(n) returns n * n?', 49, '7 × 7 = 49.', 0, '49', 'Square the argument.'],
        ['What is Square(3) + Square(4) if Square(n) returns n * n?', 25, 'Square(3) = 9 and Square(4) = 16; 9 + 16 = 25.', 0, '25', 'Evaluate each call, then add.']
      ],
      ['Which function definition correctly returns a Boolean true when mark is at least 40?', ['bool IsPass(int mark) { return mark >= 40; }', 'void IsPass(int mark) { return mark >= 40; }', 'int IsPass(int mark) { return "Pass"; }', 'bool IsPass() { Console.WriteLine(mark >= 40); }'], 0, 'The return type bool matches the Boolean expression mark >= 40, and the function returns it.', 'Check the return type and the return expression.'],
      {
        p: 'Explain how data is passed out of a function using a return value, and show how the returned value is used in C#.',
        kp: [
          ['return sends a value back to the calling code', ['sends a value back', 'returns a value', 'to the calling code', 'back to the caller']],
          ['return type states the kind of value', ['return type', 'int', 'bool', 'double', 'string']],
          ['return keyword stops the function', ['stops the function', 'ends the function', 'exits the function', 'immediately returns']],
          ['caller can store or print the result', ['store in a variable', 'assign', 'print', 'display', 'int result = Square(6)']]
        ], min: 3,
        model: 'A function sends a value back to the calling code with the return keyword. The return type in the definition, such as int, says what kind of value comes back. The function ends at return. The caller can store the returned value in a variable, print it or use it in an expression, for example int result = Square(6);.',
        w: 'Mention return, the return type, and what the caller does with the value.',
        h: 'Use return and store the call in a variable.'
      })
    ,
    L('local-variables-scope', '3.2.10', 'stretch',
      'Local variables and variable scope',
      'Explain local variables, when they exist, where they can be accessed, and why local scope is good practice.',
      'A local variable is a variable declared inside a subroutine or block of code. It is created when the subroutine starts executing and destroyed when it returns. Its scope is limited to the block where it is declared, so code outside the subroutine cannot read or change it. This is different from a global variable declared outside subroutines, which many parts of the program can access. Local variables are good practice because they keep data private, prevent one part of a program accidentally changing the values of another part, and make programs easier to test and debug. Pass data into a subroutine with parameters and send answers back with a return value instead of relying on global variables.',
      [
        'C# local variable:\nint DoubleIt(int n) {\n    int result = n * 2; // local to DoubleIt\n    return result;\n}\nConsole.WriteLine(DoubleIt(5)); // 10\n// Console.WriteLine(result); would not compile here',
        'Two methods can both use a local variable called total without clashing, because each has its own copy.',
        'A local variable declared inside a loop only exists inside that block; you cannot use it after the loop ends.',
        'Using a global variable can let one subroutine accidentally change data used by another, which makes debugging harder.'
      ],
      [
        ['local variable', 'A variable declared inside a subroutine that only exists and can be used within that subroutine.'],
        ['scope', 'The part of a program where a variable or name can be accessed.'],
        ['global variable', 'A variable declared outside subroutines that can be accessed in many parts of the program.'],
        ['parameter', 'A named input in a subroutine definition that receives a value when called.']
      ],
      [
        ['Where can a local variable be used?', 'only inside the subroutine where it is declared;inside that subroutine;within its scope', 'Scope is limited to the subroutine or block where it is declared.', 'Only in the method that declares it.'],
        ['How long does a local variable exist while a program runs?', 'while the subroutine is executing;during the call;until the subroutine returns', 'A local variable is created when the subroutine starts and destroyed when it returns.', 'Only during that call.'],
        ['True or false: two different methods can both have a local variable called total.', 'true', 'Each method has its own scope, so local variables with the same name do not clash.', 'Local scope keeps them separate.'],
        ['Why are local variables good practice?', 'they cannot be changed by other subroutines;they prevent accidental changes;easier to debug', 'Local variables keep data private to the subroutine, reducing unintended changes and making debugging easier.', 'They limit where a value can be changed.']
      ],
      [
        ['A program has 3 subroutines, each declaring 2 local variables. How many local variables are declared in total?', 6, '3 × 2 = 6 local variable declarations across the three subroutines.', 0, '6', 'Multiply subroutines by locals per subroutine.'],
        ['A local variable only exists during a subroutine call. If a method is called 5 times, how many separate copies of that local variable are created over the calls?', 5, 'One copy is created per call, so 5 calls create 5 copies (one at a time).', 0, '5', 'One new local per call.']
      ],
      ['Why does this code fail to compile?\nint Calculate() { int x = 5; return x; }\nConsole.WriteLine(x);', ['x is a global variable', 'x is local to Calculate and not accessible outside it', 'int cannot be returned', 'return x has no semicolon'], 1, 'x is declared inside Calculate, so its scope is only inside that method. It cannot be used outside the method.', 'Think about where x was declared.'],
      {
        p: 'Explain what a local variable is, when it exists and why using local variables is good practice.',
        kp: [
          ['declared inside a subroutine', ['inside a subroutine', 'inside a method', 'within the subroutine', 'declared in a method']],
          ['only exists while the subroutine runs', ['while the subroutine', 'during the call', 'until the subroutine returns', 'only exists while']],
          ['only accessible inside that subroutine', ['only accessible inside', 'only used inside', 'scope is limited', 'cannot be accessed outside']],
          ['keeps data private and prevents accidental changes', ['cannot be changed by other', 'prevents accidental', 'private', 'easier to debug', 'avoids clashes']]
        ], min: 3,
        model: 'A local variable is declared inside a subroutine. It only exists while the subroutine is running and can only be accessed inside that subroutine. Using local variables is good practice because data stays private to the subroutine, other parts of the program cannot accidentally change it, and debugging is easier.',
        w: 'Cover where it is declared, when it exists, where it can be used, and one benefit.',
        h: 'Say it exists only during the subroutine call and cannot be used outside.',
        r: 'A local variable is declared inside a subroutine, exists only while that subroutine runs, and cannot be accessed outside it. This protects data from accidental changes elsewhere.'
      }, { rich: true,
        analogy: 'A local variable is like a whiteboard in one classroom: it is only visible and usable inside that room. When the lesson (subroutine call) finishes, the whiteboard is wiped. A global variable is like a noticeboard in the corridor that every classroom can read and change, which can cause confusion.',
        formal: 'Step 1: declare the variable inside the subroutine where it is needed. Step 2: use it only within that block while the subroutine executes. Step 3: the variable is created on each call and destroyed when the subroutine returns. Step 4: pass values in with parameters and send results out with a return value instead of using global variables. Step 5: check that no code outside the subroutine tries to access the local.',
        faded: {
          prompt: 'Complete the last step: a local variable count is declared inside method Show. After Show returns, can the main program read count? Answer yes or no.',
          steps: ['count is declared inside Show.', 'Its scope is limited to Show.', 'When Show returns, count no longer exists.', 'Can main read count?'],
          answer: 'no', accept: ['no'],
          hint: 'Think about where count can be accessed.',
          why: 'count is local to Show and is destroyed when Show returns, so main cannot access it.'
        },
        misconception: 'cs-subroutine',
        reteach: 'A local variable is declared inside a subroutine and exists only during that call. It cannot be accessed outside. Pass data in with parameters and send results out with return, rather than sharing global variables.',
        teachBack: [
          'A local variable is declared inside a subroutine or block.',
          'It only exists while that subroutine is executing.',
          'It can only be accessed inside the subroutine where it is declared.',
          'Local scope prevents other code from accidentally changing the data and makes debugging easier.'
        ]
      })
    ,
    L('structured-programming-design', '3.2.10', 'stretch',
      'Structured programming and top-down design',
      'Describe the structured approach to programming, modular design, clear interfaces and its advantages.',
      'The structured approach builds a program from small, well-defined modules (subroutines) rather than one long block of code. Programmers use top-down design: start with the main task, break it into sub-tasks using decomposition, then break each sub-task down until each module is simple enough to code. Each module should have a clear interface: a meaningful name, documented parameters (inputs), local variables and a return value (output) where needed. Modules should each do one job. The advantages are that code is easier to read, test, debug, reuse and maintain, and different programmers can work on separate modules at the same time.',
      [
        'Top-down design for a quiz: main program calls AskQuestions(), CheckAnswers() and ShowScore(). Each can be written and tested separately.',
        'A clear interface: int CalculateScore(int correct, int total) returns the percentage. The name, parameters and return type tell a programmer exactly how to use it.',
        'C# main method calls modules:\nint score = CalculateScore(8, 10);\nShowResult(score);',
        'Structured code avoids goto-style jumps and keeps each method short enough to understand.'
      ],
      [
        ['structured programming', 'Building programs from well-defined modules using sequence, selection, iteration and subroutines.'],
        ['top-down design', 'Breaking a problem into smaller sub-tasks starting from the main task.'],
        ['module', 'A self-contained part of a program, usually a subroutine, that performs one clear job.'],
        ['interface', 'The name, parameters and return type of a subroutine that show how other code uses it.']
      ],
      [
        ['What design approach starts with the main task and breaks it into sub-tasks?', 'top-down design;top down;decomposition', 'Top-down design breaks the main problem into smaller sub-tasks step by step.', 'Start at the top and go down.'],
        ['What is the name, parameters and return type of a subroutine together called?', 'interface;its interface', 'The interface describes how other code calls the subroutine: name, inputs and output.', 'How code connects to it.'],
        ['Which is an advantage of modular structured programming?', 'easier to test and reuse modules;easier to test;reuse', 'Small modules can be tested on their own and reused in other programs.', 'Think about testing and reuse.'],
        ['How many jobs should each module ideally do?', '1;one;one clear job', 'Each module should do one clear job so it is easy to understand and test.', 'Keep modules focused.']
      ],
      [
        ['A top-down design splits a program into 4 modules, each with 3 sub-tasks. How many leaf sub-tasks are there?', 12, '4 × 3 = 12 sub-tasks.', 0, '12', 'Multiply modules by sub-tasks.'],
        ['A program has 5 modules and 2 programmers share the work equally. How many modules does each programmer take if work divides evenly?', 2.5, '5 / 2 = 2.5, so work does not divide into whole modules evenly; one programmer would need 3 and the other 2.', 0, '2.5', 'Divide 5 by 2.']
      ],
      ['Which is NOT an advantage of structured programming?', ['Modules can be tested separately', 'Code is easier to read and maintain', 'One long main method is easier to debug than small modules', 'Modules can be reused in other programs'], 2, 'One long method is harder to debug; structured programming replaces it with small testable modules.', 'Look for the option that is a disadvantage.'],
      {
        p: 'Describe the structured approach to programming and give two advantages of it.',
        kp: [
          ['breaks program into modules or subroutines', ['modules', 'subroutines', 'smaller parts', 'top-down', 'decomposition']],
          ['each module has a clear interface with parameters and return values', ['interface', 'parameters', 'return value', 'clear inputs', 'documented']],
          ['easier to test/debug modules separately', ['easier to test', 'tested separately', 'easier to debug', 'find errors', 'debugging']],
          ['easier to reuse or maintain or work in teams', ['reuse', 'maintain', 'readable', 'team', 'several programmers', 'divide work']]
        ], min: 3,
        model: 'The structured approach breaks a program into small modules using top-down design. Each module has a clear interface with parameters and a return value where needed, and does one job. This makes modules easier to test and debug separately, easier to read and maintain, and easier to reuse or share between programmers.',
        w: 'Describe modules and interfaces, then give two benefits such as testing and reuse.',
        h: 'Mention modules, clear interfaces and easier testing.'
      })
    ,
    L('validation-routines', '3.2.11', 'core',
      'Data validation routines',
      'Write simple validation checks for range, length and empty input, and explain the difference between validation and verification.',
      'Validation checks that data is sensible and allowed before the program uses it. Common validation checks are a range check (a number between 1 and 10), a length check (a username has at least 3 characters, or a password at least 8), a presence/empty check (the field is not blank), and a type check (the value can be converted to an integer). In C# you can validate inside a while loop that repeats until the input is valid. Validation cannot prove data is true: it only checks rules. Verification checks data is entered correctly, such as typing a password twice or confirming an email address.',
      [
        'C# range validation:\nint age = -1;\nwhile (age < 1 || age > 120) {\n    Console.Write("Enter age 1-120: ");\n    int.TryParse(Console.ReadLine(), out age);\n}',
        'Length validation:\nif (username.Length < 3) Console.WriteLine("Username too short");',
        'Empty validation:\nif (string.IsNullOrWhiteSpace(name)) Console.WriteLine("Name is required");',
        'A simple presence check on a string: if (input == "") show an error.'
      ],
      [
        ['validation', 'Checking that input data follows sensible rules, such as range, length or presence.'],
        ['range check', 'A check that a value lies between a minimum and a maximum.'],
        ['length check', 'A check that a string has at least or at most a certain number of characters.'],
        ['verification', 'Checking that data has been entered correctly, such as typing a password twice.']
      ],
      [
        ['Which check makes sure a number is between 1 and 10?', 'range check;range', 'A range check confirms a value is within a lower and upper limit.', 'Between two limits.'],
        ['Which check makes sure a password is at least 8 characters?', 'length check;length', 'A length check compares the number of characters with a minimum.', 'Counts characters.'],
        ['Which check makes sure a name field is not blank?', 'presence check;empty check;presence', 'A presence check rejects empty input.', 'It checks something was entered.'],
        ['What is the difference between validation and verification?', 'validation checks rules, verification checks data was entered correctly;validation rules versus verification correctness', 'Validation checks data is sensible by rules; verification checks it was typed correctly, such as double entry.', 'Rules versus correct entry.']
      ],
      [
        ['How many values in 1 to 10 pass a range check of 1 to 10 inclusive?', 10, '1, 2, ..., 10 are 10 values.', 0, '10', 'Count from 1 to 10 inclusive.'],
        ['A password must be 8 to 12 characters. How many different lengths are allowed?', 5, 'Lengths 8, 9, 10, 11, 12: 5 possible lengths.', 0, '5', 'Count 8 to 12 inclusive.']
      ],
      ['Which input fails a length check requiring at least 4 characters?', ['"cat"', '"four"', '"12345"', '"AQA!"'], 0, '"cat" has only 3 characters, which is below 4, so it fails.', 'Count the characters in each option.'],
      {
        p: 'Explain what validation is and describe how to write a range check for a number from 1 to 10 in a program.',
        kp: [
          ['validation checks data is sensible or allowed', ['sensible', 'allowed', 'follows rules', 'valid data', 'acceptable']],
          ['check value >= 1 and <= 10', ['>= 1', '<= 10', 'between 1 and 10', 'less than 1', 'greater than 10']],
          ['reject or ask again when invalid', ['ask again', 'repeat', 'while loop', 'error', 'reject', 'until valid']],
          ['example condition number < 1 || number > 10', ['number < 1 || number > 10', 'n < 1 || n > 10', '< 1 ||', '> 10']]
        ], min: 3,
        model: 'Validation checks that input data is sensible and follows rules before it is used. For a range 1 to 10, reject the value if number < 1 || number > 10, then ask the user to enter it again, often using a while loop until a valid value is given.',
        w: 'Define validation, give the range condition and say what happens when it fails.',
        h: 'Use number < 1 || number > 10 to reject out-of-range input.'
      })
    ,
    L('authentication-routines', '3.2.11', 'core',
      'Simple authentication routines',
      'Write a simple username and password check in C# and explain authentication, error messages and retry limits.',
      'Authentication checks who a user is before allowing access. A simple routine reads a username and password, compares them with stored values, and grants access only when both match. In AQA 8525 you only need plain-text username and password comparisons, not encryption. Good routines give a general error message such as "Incorrect username or password" so attackers cannot tell which part was wrong (though a simple school routine may just say invalid login). Limit the number of attempts, for example 3, then lock or stop. Never write passwords in output or display them while typing. For real systems passwords should be hashed and stored securely, but 8525 only requires simple plain-text comparison.',
      [
        'C# simple authentication:\nstring user = "sb";\nstring pass = "Trial2027";\nConsole.Write("Username: ");\nstring u = Console.ReadLine();\nConsole.Write("Password: ");\nstring p = Console.ReadLine();\nif (u == user && p == pass) Console.WriteLine("Access granted");\nelse Console.WriteLine("Incorrect username or password");',
        'Limiting attempts:\nint tries = 0;\nwhile (tries < 3) {\n    // read and check credentials\n    tries++;\n}',
        'Comparing strings uses == in C# and gives a Boolean true when they match exactly, including case.'
      ],
      [
        ['authentication', 'Checking the identity of a user, for example with a username and password, before allowing access.'],
        ['username', 'A name that identifies a user account.'],
        ['password', 'A secret string used with a username to prove identity.'],
        ['retry limit', 'The maximum number of login attempts allowed before access is refused or locked.']
      ],
      [
        ['What two pieces of data are checked in a simple username/password authentication routine?', 'username and password', 'The routine compares both the entered username and password with stored values.', 'Both must match.'],
        ['Why should a login routine limit the number of attempts?', 'to stop guessing or brute force;prevents repeated guesses;security', 'A retry limit makes repeated guessing harder and slows down attacks.', 'To stop someone trying every password.'],
        ['What should be shown if a login fails?', 'a general error message;incorrect username or password;access denied', 'A general message avoids telling an attacker which field was wrong.', 'Do not reveal which part failed.'],
        ['Can a password be echoed on screen while typing? Answer yes or no.', 'no', 'Passwords should be hidden so people looking over the user\'s shoulder cannot read them.', 'Keep it secret.']
      ],
      [
        ['A login allows 3 attempts. After 3 wrong attempts, how many attempts remain?', 0, '3 - 3 = 0 attempts remain before lockout.', 0, '0', 'Subtract the used attempts from 3.'],
        ['A login allows 3 attempts. A user enters 1 wrong attempt and then 1 correct attempt. How many attempts remain?', 1, '3 - 2 = 1 attempt remains unused.', 0, '1', 'Subtract the 2 attempts used from 3.']
      ],
      ['Which code correctly grants access only when both username and password match?', ['if (u == user || p == pass)', 'if (u == user && p == pass)', 'if (u != user && p != pass)', 'if (u = user && p = pass)'], 1, 'Both conditions must be true, so use &&. A single = would assign instead of compare.', 'Use AND and comparison ==.'],
      {
        p: 'Describe how a simple authentication routine checks a username and password, and give one way to make it more secure.',
        kp: [
          ['reads entered username and password', ['reads username', 'reads password', 'input username', 'input password']],
          ['compares both with stored values', ['compared with stored', 'matches stored', 'checks username', 'checks password', 'both match']],
          ['grants access only if both match; otherwise denies access', ['only if both match', 'grants access', 'access denied', 'otherwise', 'incorrect']],
          ['limit attempts or hide password or general error', ['limit attempts', 'retry limit', '3 attempts', 'hide password', 'general error', 'lock']]
        ], min: 3,
        model: 'The routine reads the entered username and password, compares both with the stored values, and grants access only if both match. Otherwise it denies access. To make it more secure, limit the number of attempts (for example 3), hide the password while typing and show only a general error message.',
        w: 'Cover reading, comparing both fields, and a security improvement.',
        h: 'Mention both fields matching and a retry limit.'
      })
    ,
    L('testing-test-data', '3.2.11', 'core',
      'Testing and choosing test data',
      'Explain normal, boundary and erroneous test data and choose suitable tests for a validation rule.',
      'Testing checks that a program works as expected and finds errors. Good test data covers three categories. Normal (typical) data is valid data in the middle of the allowed range, such as age 15 for a range 1 to 120. Boundary (extreme) data tests the edges of the range: for a valid range 1 to 10, test 1 and 10 (valid boundaries) and 0 and 11 (just outside the boundaries). Erroneous data is invalid data that should be rejected, such as "abc" for an age field or -5 for a positive number. You should choose tests that exercise every branch and justify each choice, such as "10 tests the upper allowed boundary".',
      [
        'For an input that must be 1 to 10: normal = 5; boundary = 0, 1, 10, 11; erroneous = "hello" or -3.',
        'For a password at least 8 characters: normal = "football1" (9 chars); boundary = 7 chars and 8 chars; erroneous = an empty string.',
        'A test plan table has columns: test data, type (normal/boundary/erroneous), expected result, actual result.'
      ],
      [
        ['normal data', 'Typical valid data in the middle of the allowed range, used to test the main path.'],
        ['boundary data', 'Data at the edge of a range, such as 1 and 10 for 1 to 10, or just outside it.'],
        ['erroneous data', 'Invalid data that should be rejected by validation, such as letters for a number field.'],
        ['test plan', 'A table listing the test data, the type of test, the expected result and the actual result.']
      ],
      [
        ['Which type of test data is a typical valid value such as 5 for range 1 to 10?', 'normal;normal data;typical', 'Normal data is valid and typical, using the main path of the program.', 'Ordinary valid data.'],
        ['Which test data checks the edges of a range?', 'boundary;boundary data;extreme', 'Boundary data tests values at and just outside the limits, such as 1, 10, 0 and 11.', 'Edges of the range.'],
        ['Which test data is invalid and should be rejected?', 'erroneous;erroneous data;invalid', 'Erroneous data is deliberately invalid to check validation rejects it.', 'It should not be accepted.'],
        ['For age 1 to 10, is 10 boundary or normal data?', 'boundary;boundary data', '10 is the upper edge of the allowed range, so it is boundary data.', 'It is the top limit.']
      ],
      [
        ['For a range check 1 to 10 inclusive, how many boundary values are there if you include one just below and one just above?', 4, 'The values 0, 1, 10 and 11 are boundary values: 4 in total.', 0, '4', 'Use one below, the two limits and one above.'],
        ['A password must be at least 8 characters. How many characters does a boundary test with exactly the minimum length have?', 8, 'The boundary is exactly at the minimum length, so 8 characters.', 0, '8', 'Minimum allowed length.']
      ],
      ['Which set is the best boundary test data for a range check of 1 to 10?', ['5', '0, 1, 10, 11', '"abc"', '100'], 1, 'Boundary data tests the limits and values just outside: 0, 1, 10 and 11.', 'Include the edges and one step outside.'],
      {
        p: 'Explain the three types of test data and choose test data for a program that accepts a mark from 0 to 100 inclusive.',
        kp: [
          ['normal is typical valid data such as 50', ['normal', 'typical', '50', 'middle']],
          ['boundary data tests the edges such as 0 and 100 and -1 and 101', ['boundary', '0 and 100', '100', '-1', '101', 'edge']],
          ['erroneous data is invalid such as -1 or 101 or text', ['erroneous', 'invalid', 'text', 'abc', '-5', '101']],
          ['explains expected accepted or rejected result', ['accepted', 'rejected', 'valid', 'invalid', 'error message']]
        ], min: 3,
        model: 'Normal data is typical valid data, such as 50. Boundary data tests the edges and just outside, such as 0 and 100 (valid), and -1 and 101 (invalid). Erroneous data is invalid, such as "abc" or -5, which should be rejected with an error message.',
        w: 'Define normal, boundary and erroneous, and give examples for 0 to 100.',
        h: 'Use 50 for normal, 0 and 100 for limits, and -1 or 101 for just outside.'
      })
    ,
    L('syntax-logic-errors-debugging', '3.2.11', 'core',
      'Syntax and logic errors, and debugging',
      'Identify syntax errors and logic errors, explain how they differ and use trace tables to debug programs.',
      'A syntax error breaks the rules of the programming language, so the program will not compile or run. Examples include a missing semicolon, a missing closing bracket, a misspelled keyword or using an undeclared variable. A logic error does not stop the program running, but it produces the wrong result, for example using < instead of <=, starting a loop at 1 instead of 0, or adding when you should multiply. Debugging is the process of finding and fixing errors. Tools include the compiler error messages, trace tables, adding temporary print statements and using an IDE debugger with breakpoints to step through code.',
      [
        'Syntax error: Console.WriteLine("Hello" — missing closing bracket and semicolon; the compiler reports an error and the program does not run.',
        'Logic error: int total = 0; for (int i = 1; i <= 5; i++) total = total + i; if the intended sum is 1 to 4, the <= 5 is a logic error, giving 15 instead of 10.',
        'Debugging with a trace table: record i and total after each pass to see where the value goes wrong.'
      ],
      [
        ['syntax error', 'A mistake in the rules of the language, such as a missing bracket, that stops the program compiling or running.'],
        ['logic error', 'A mistake in the logic that lets the program run but gives the wrong result.'],
        ['debugging', 'The process of finding and fixing errors in a program.'],
        ['breakpoint', 'A marker set in a debugger where execution pauses so variable values can be checked.']
      ],
      [
        ['Which error stops a program compiling or running?', 'syntax error;compile error', 'A syntax error breaks language rules, so compilation fails.', 'It is about grammar.'],
        ['Which error lets the program run but gives the wrong answer?', 'logic error;logic', 'A logic error runs but produces incorrect output.', 'It runs but is wrong.'],
        ['What tool shows variable values step by step to help find a logic error?', 'trace table;trace;debugger', 'A trace table records variable values after each step to expose where the logic goes wrong.', 'A table of values.'],
        ['What is the process of finding and fixing errors called?', 'debugging', 'Debugging means finding and correcting errors in code.', 'Fixing bugs.']
      ],
      [
        ['A loop should run 5 times but runs 6 times because it uses <= instead of <. How many extra times does it run?', 1, '6 - 5 = 1 extra run.', 0, '1', 'Subtract the intended count from the actual count.'],
        ['A program adds 1 to total instead of adding i during 4 iterations. If i is 1, 2, 3, 4, the intended total is 10; what is the wrong total?', 4, 'Adding 1 four times gives 4 instead of 10.', 0, '4', 'Add 1 once per iteration.']
      ],
      ['Which is a syntax error?', ['Using < instead of <= in a loop', 'Forgetting a closing bracket', 'Dividing by the wrong value', 'Starting a loop counter at the wrong number'], 1, 'A missing closing bracket breaks language rules, so it is a syntax error. The others run but give wrong logic.', 'Syntax is about the rules of the language.'],
      {
        p: 'Explain the difference between a syntax error and a logic error, and describe one way to find a logic error.',
        kp: [
          ['syntax error breaks language rules and prevents running', ['will not compile', 'will not run', 'stops the program', 'breaks rules', 'grammar']],
          ['logic error runs but gives wrong result', ['runs but', 'wrong result', 'wrong answer', 'incorrect output', 'still runs']],
          ['use a trace table or debugger or print statements', ['trace table', 'debugger', 'breakpoint', 'print statements', 'step through']],
          ['example of each', ['missing semicolon', 'missing bracket', '< instead of <=', 'wrong loop', 'misspelled keyword']]
        ], min: 3,
        model: 'A syntax error breaks the rules of the language, such as a missing bracket or semicolon, so the program will not compile or run. A logic error still runs but gives the wrong result, such as using < instead of <=. To find a logic error, use a trace table, add print statements or step through with a debugger breakpoint to check variable values.',
        w: 'Contrast not running with wrong output, then name a debugging method.',
        h: 'Mention a missing bracket for syntax and a trace table for logic.'
      })
    ,
    L('robust-secure-programming', '3.2.11', 'stretch',
      'Writing robust and secure programs',
      'Combine validation, authentication, testing and defensive coding so a program handles bad input safely.',
      'A robust and secure program handles unexpected or invalid input safely instead of crashing or doing the wrong thing. It validates every input before using it: checking type, range, length and presence, and asking again or showing a clear error if the data is invalid. It converts strings safely with int.TryParse or checks so that letters typed into a number field cannot crash the program. Authentication routines check a username and password, limit the number of attempts and show only a general error message. Testing with normal, boundary and erroneous data checks that both valid and invalid inputs behave correctly. In databases, validation also helps prevent malicious input such as SQL injection from changing a query.',
      [
        'C# robust input routine:\nint age;\nwhile (!int.TryParse(Console.ReadLine(), out age) || age < 1 || age > 120) {\n    Console.WriteLine("Enter a whole number from 1 to 120.");\n}',
        'Authentication with retry limit and a general error message checks that username and password match before granting access, and stops after 3 failed attempts.',
        'Testing a robust program uses normal, boundary and erroneous data, for example age 20, 1, 120, 0, 121 and "abc".',
        'Secure code never prints passwords, avoids giving detailed error messages to users, and checks every input before using it in a calculation or query.'
      ],
      [
        ['robust', 'A program that handles invalid input or errors without crashing or giving wrong results.'],
        ['validation', 'Checking input against rules such as range, length, type or presence before processing it.'],
        ['defensive programming', 'Writing code that checks assumptions and handles unexpected input safely.'],
        ['SQL injection', 'An attack where malicious input changes a database query; prevented by validation and parameterised queries.']
      ],
      [
        ['What should a robust program do with invalid input?', 'reject it and ask again or show an error;reject;handle it safely', 'A robust program detects invalid input and asks again or shows a clear error instead of crashing.', 'Handle it without crashing.'],
        ['Which technique prevents a crash when converting text to an integer?', 'TryParse;validation;check before converting', 'int.TryParse returns false on invalid text instead of throwing an error.', 'It safely attempts conversion.'],
        ['Why give a general error message on failed login?', 'so attackers do not learn whether the username or password was wrong;security;avoids revealing details', 'A general message avoids giving attackers useful clues about which part was wrong.', 'Do not reveal which field failed.'],
        ['Name one type of test data used to check robustness.', 'erroneous;erroneous data;boundary;invalid', 'Erroneous and boundary test data check that validation rejects bad input and accepts limits.', 'Invalid data checks error handling.']
      ],
      [
        ['A validation loop receives 4 invalid inputs before 1 valid input. How many times did the loop repeat?', 5, 'The loop runs for each of the 4 invalid inputs plus once for the valid input: 5 iterations in total.', 0, '5', 'Count invalid attempts plus the successful one.'],
        ['A login allows 3 attempts. A user makes 2 wrong attempts and 1 correct attempt. How many attempts are left?', 0, '3 - 3 = 0 attempts left; the successful login uses the third attempt.', 0, '0', 'Subtract the 3 attempts used from 3.']
      ],
      ['Which practice makes a program more robust and secure?', ['Trusting all user input without checks', 'Showing the password on screen while typing', 'Validating input and limiting login attempts', 'Using the same password for every user'], 2, 'Validating input handles bad data safely, and limiting login attempts slows guessing; the other options weaken security.', 'Look for validation and attempt limits.'],
      {
        p: 'Explain how validation, authentication and testing help make a program robust and secure. Give one example of each.',
        kp: [
          ['validation rejects invalid input such as range or type checks', ['range check', 'type check', 'rejects invalid', 'validates input', 'TryParse', 'within range']],
          ['authentication checks username and password and limits attempts', ['username and password', 'limit attempts', 'retry limit', 'checks identity', 'login']],
          ['testing with normal, boundary and erroneous data finds errors', ['erroneous', 'boundary', 'normal', 'test data', 'finds errors']],
          ['prevents crashes or unauthorised access or protects data', ['crash', 'unauthorised', 'security', 'protects data', 'safe']]
        ], min: 3,
        model: 'Validation rejects invalid input, for example a range check that only accepts age 1 to 120 and asks again after bad input. Authentication checks a username and password and limits login attempts to stop guessing. Testing with normal, boundary and erroneous data finds errors before users meet them. Together these prevent crashes and unauthorised access.',
        w: 'Give one clear example of each of validation, authentication and testing, and link them to safety or security.',
        h: 'Use a range check, a login routine with retries, and erroneous test data.',
        r: 'Robust code validates input before use, handles bad conversion with TryParse, limits login attempts and uses general error messages; test with normal, boundary and erroneous data.'
      }, { rich: true,
        analogy: 'A robust program is like a careful receptionist. It checks that a visitor has filled in the right form (validation), asks for ID before letting them in (authentication), and has a plan for people who forgot their form or try the wrong door (error handling and retry limits). It does not leave the door open.',
        formal: 'Step 1: identify every input and its allowed rules (type, range, length, presence). Step 2: validate each input before using it, repeating until valid or rejecting with a clear error. Step 3: convert safely using TryParse or checks so bad text cannot crash the program. Step 4: authenticate users with username and password, a retry limit and a general error message. Step 5: test with normal, boundary and erroneous data, and fix any error or logic fault found before release.',
        faded: {
          prompt: 'Complete the last step: a login allows 3 attempts. After 3 failed attempts, how many attempts remain?',
          steps: ['The retry limit is 3 attempts.', '3 failed attempts have been used.', 'Attempts left = 3 - 3 = ?'],
          answer: '0', accept: ['0', 'zero'],
          hint: 'Subtract used attempts from the limit.',
          why: 'After 3 failed attempts, 3 - 3 = 0 attempts remain and access is refused or locked.'
        },
        misconception: 'cs-test-data',
        reteach: 'Robust code validates input before using it, converts safely with TryParse, handles errors without crashing, limits login attempts and uses general error messages. Test with normal, boundary and erroneous data, and check every branch.',
        teachBack: [
          'Validation checks input against rules such as range, length, type and presence before the program uses it.',
          'Authentication checks username and password and should limit failed attempts.',
          'TryParse and error handling stop bad input crashing the program.',
          'Testing with normal, boundary and erroneous data finds errors and confirms the program is robust.'
        ]
      })
  ];
});
