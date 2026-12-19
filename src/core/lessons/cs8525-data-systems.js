/* AQA GCSE Computer Science 8525 course data: Computer systems (3.4). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.OnTaskCs8525Parts = root.OnTaskCs8525Parts || []; var list = factory(); for (var i = 0; i < list.length; i++) root.OnTaskCs8525Parts.push(list[i]); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function L(id, sp, diff, title, summary, teach, examples, terms, facts, calcs, choice, written, extra) {
    return Object.assign({ id: id, sec: 'systems', sp: sp, diff: diff, title: title, summary: summary, teach: teach, examples: examples, terms: terms, facts: facts, calcs: calcs, choice: choice, written: written }, extra || {});
  }
  return [
    L('hardware-software', '3.4.1', 'foundation',
      'Hardware, software and their relationship',
      'Define hardware and software and explain that hardware needs software (and an operating system) to work.',
      'Hardware is the physical parts of a computer system that you can touch, such as the CPU, motherboard, memory, keyboard, screen and printer. Software is the set of programs and data that tell the hardware what to do; it cannot be touched. Software is split into system software, which includes the operating system and utility programs, and application software, which helps the user do a task such as writing a document or browsing the web. Hardware and software work together: without software the hardware does nothing useful, and without hardware the software cannot run. The operating system acts as the manager between application programs and the hardware, providing an interface for users and controlling devices, memory and files.',
      [
        'A keyboard (hardware) sends codes to the operating system (system software), which passes the characters to a word processor (application software).',
        'A printer is hardware; the printer driver is software that translates print jobs into commands the printer understands.',
        'A smartphone is hardware containing a CPU and memory, but it needs an operating system such as Android or iOS to be usable.'
      ],
      [
        ['hardware', 'The physical components of a computer system, such as the CPU, memory, screen and keyboard.'],
        ['software', 'Programs and data that instruct hardware; software cannot be physically touched.'],
        ['system software', 'Software that manages the computer, including the operating system and utility programs.'],
        ['application software', 'Software that helps a user perform a task, such as a web browser or word processor.']
      ],
      [
        ['Is a keyboard hardware or software?', 'hardware', 'A keyboard is a physical device that can be touched, so it is hardware.', 'Can you touch it?'],
        ['Is a web browser hardware or software?', 'software', 'A web browser is a program, so it is software.', 'It is a set of instructions.'],
        ['What are the two main types of software?', 'system software and application software;system and application', 'Software is divided into system software and application software.', 'System and application.'],
        ['Which type of software manages the hardware?', 'operating system;system software', 'The operating system (system software) manages hardware and provides services to applications.', 'It sits between applications and hardware.']
      ],
      [
        ['How many categories of software are there when split into system and application?', 2, 'Software is split into 2 categories: system software and application software.', 0, '2', 'System and application.'],
        ['A computer has 1 CPU, 1 screen and 1 keyboard. How many of these are hardware?', 3, 'All three are physical devices, so 3 are hardware.', 0, '3', 'Physical devices are hardware.']
      ],
      ['Which of these is application software?', ['A word processor', 'The CPU', 'A solid-state drive', 'The operating system'], 0, 'A word processor helps the user complete a task and is application software. The CPU and SSD are hardware, and the operating system is system software.', 'Which one is a user task program?'],
      {
        p: 'Explain the difference between hardware and software, and state why a computer needs both.',
        kp: [
          ['hardware is the physical parts that can be touched', ['physical', 'touch', 'components', 'devices']],
          ['software is programs/instructions that tell hardware what to do', ['programs', 'instructions', 'code', 'cannot be touched']],
          ['hardware cannot do useful work without software', ['hardware needs software', 'without software', 'no instructions', 'does nothing']],
          ['software needs hardware to run', ['without hardware', 'needs hardware', 'run on hardware', 'hardware to run']]
        ], min: 3,
        model: 'Hardware is the physical equipment of a computer, such as the CPU, memory and keyboard, which can be touched. Software is the programs and instructions that tell the hardware what to do. Hardware cannot perform useful tasks without software, and software cannot run without hardware.',
        w: 'Define both and state that each needs the other.',
        h: 'Hardware is physical; software is instructions; both are needed to work.'
      })
    ,
    L('logic-gates-not-and-or', '3.4.2', 'foundation',
      'Logic gates: NOT, AND and OR',
      'Identify the NOT, AND and OR gates, write their Boolean expressions and complete their truth tables.',
      'Logic gates are digital circuits that take binary inputs (0 or 1) and produce a binary output. In AQA 8525 you must know NOT, AND, OR and XOR gates. A NOT gate (inverter) has one input and reverses it: output 1 when input is 0, and 0 when input is 1; it is written with a bar over the input or NOT A. An AND gate has two or more inputs and outputs 1 only when all inputs are 1. An OR gate outputs 1 when at least one input is 1. A truth table lists every possible combination of inputs and the resulting output. For two inputs A and B there are four rows: 00, 01, 10, 11, and the order must be systematic so no combination is missed.',
      [
        'NOT gate truth table:\n| A | Output |\n| --- | --- |\n| 0 | 1 |\n| 1 | 0 |',
        'AND gate: A=1 and B=1 gives output 1; any other combination (00, 01, 10) gives 0.',
        'OR gate: A=0 and B=0 gives 0; if either input is 1 (01, 10, 11) the output is 1.'
      ],
      [
        ['logic gate', 'An electronic component that performs a Boolean operation on binary inputs to produce a binary output.'],
        ['NOT gate', 'A gate with one input that reverses it: output = NOT input.'],
        ['AND gate', 'A gate whose output is 1 only when all of its inputs are 1.'],
        ['OR gate', 'A gate whose output is 1 when at least one of its inputs is 1.']
      ],
      [
        ['Which gate reverses its input?', 'NOT;NOT gate;inverter', 'A NOT gate outputs the opposite of its single input.', 'It has one input.'],
        ['Which gate outputs 1 only when all inputs are 1?', 'AND;AND gate', 'An AND gate needs every input to be 1 for output 1.', 'Both must be true.'],
        ['Which gate outputs 1 when at least one input is 1?', 'OR;OR gate', 'An OR gate outputs 1 if any input is 1.', 'One or more true.'],
        ['How many rows are in a truth table for a 2-input gate?', '4;four', 'Two binary inputs give 2^2 = 4 combinations: 00, 01, 10, 11.', '2 to the power 2.']
      ],
      [
        ['How many input combinations (rows) does a 3-input truth table have?', 8, '2^3 = 8 combinations.', 0, '8', '2 raised to the power 3.'],
        ['What is the output of an AND gate when A=1 and B=0?', 0, 'AND outputs 1 only when both inputs are 1; here B=0, so output is 0.', 0, '0', 'Both must be 1 for AND.']
      ],
      ['What is the output of an OR gate when A=0 and B=1?', ['0', '1', 'It depends on the clock', 'Undefined'], 1, 'OR outputs 1 when at least one input is 1; B=1 so the output is 1.', 'One input is 1.'],
      {
        p: 'Explain what an AND gate and an OR gate do, and give the truth table row for A=1, B=0 for each.',
        kp: [
          ['AND outputs 1 only when all inputs are 1', ['all inputs are 1', 'both inputs are 1', 'only when both', 'all 1']],
          ['OR outputs 1 when at least one input is 1', ['at least one', 'either input', 'one or more', 'any input']],
          ['AND output for 1,0 is 0', ['and', '0']],
          ['OR output for 1,0 is 1', ['or', '1']]
        ], min: 2,
        model: 'An AND gate outputs 1 only when all inputs are 1, so for A=1, B=0 the output is 0. An OR gate outputs 1 when at least one input is 1, so for A=1, B=0 the output is 1.',
        w: 'State each rule, then apply it to A=1, B=0.',
        h: 'AND needs both inputs 1; OR needs at least one input 1.'
      })
    ,
    L('xor-gate-truth-table', '3.4.2', 'core',
      'XOR gate and combined truth tables',
      'Describe the XOR gate and produce truth tables for expressions using NOT, AND, OR and XOR.',
      'The XOR (exclusive OR) gate outputs 1 only when its two inputs are different: A XOR B = 1 when A=0, B=1 or A=1, B=0, and 0 when both inputs are the same (00 or 11). Compare this with OR, which also outputs 1 when both inputs are 1. Boolean expressions use symbols too: · or ∧ for AND, + or ∨ for OR, ⊕ for XOR, and a bar or NOT for negation. To complete a truth table for an expression, first list all input combinations, then add working columns for each part of the expression before the final output. For example, for Q = (A AND B) OR (NOT A AND C), work out A AND B, NOT A, NOT A AND C, then combine with OR.',
      [
        'XOR truth table:\n| A | B | A XOR B |\n| --- | --- | --- |\n| 0 | 0 | 0 |\n| 0 | 1 | 1 |\n| 1 | 0 | 1 |\n| 1 | 1 | 0 |',
        'For Q = NOT (A AND B), when A=1 and B=1, A AND B = 1 so NOT gives 0; for all other input pairs Q=1.',
        'For Q = A OR (B AND C), when A=0, B=1, C=1: B AND C = 1, so Q = 0 OR 1 = 1.'
      ],
      [
        ['XOR gate', 'A gate whose output is 1 only when its two inputs are different.'],
        ['exclusive OR', 'Another name for XOR; true when exactly one input is true.'],
        ['Boolean expression', 'An expression built from binary variables and logical operators such as AND, OR, NOT and XOR.'],
        ['truth table', 'A table showing the output of a logic circuit for every possible combination of inputs.']
      ],
      [
        ['What is the output of an XOR gate when both inputs are 1?', '0;zero', 'XOR outputs 1 only when inputs are different; equal inputs (1,1) give 0.', 'XOR means different.'],
        ['What is the output of an XOR gate when inputs are 0 and 1?', '1;one', 'The inputs are different, so XOR outputs 1.', 'Inputs differ.'],
        ['Which gate outputs 1 when both inputs are 1: OR or XOR?', 'OR', 'OR outputs 1 when at least one input is 1, including 1,1; XOR outputs 0 for 1,1.', 'One is inclusive, one exclusive.'],
        ['What symbol can be used for XOR in a Boolean expression?', 'XOR;⊕;xor;circle plus', 'XOR is often written with the ⊕ symbol.', 'A plus inside a circle.']
      ],
      [
        ['How many rows are in the truth table for an expression with two inputs, A and B?', 4, '2^2 = 4 input combinations.', 0, '4', '2 to the power 2.'],
        ['For Q = A XOR B, how many of the four input rows give output 1?', 2, 'XOR outputs 1 for 01 and 10, so 2 rows.', 0, '2', 'Inputs must differ.']
      ],
      ['What is the output of XOR when A=1 and B=1?', ['1', '0', 'Both 0 and 1', 'Depends on previous output'], 1, 'XOR is exclusive OR: when both inputs are 1 the output is 0.', 'XOR is true only when inputs differ.'],
      {
        p: 'Explain how an XOR gate differs from an OR gate and state the XOR output when both inputs are 1.',
        kp: [
          ['OR outputs 1 when at least one input is 1, including both 1', ['at least one', 'either input', 'both inputs are 1', 'inclusive']],
          ['XOR outputs 1 only when inputs are different', ['different', 'exactly one', 'one is 1 and the other 0', 'inputs differ']],
          ['XOR output for 1,1 is 0', ['0', 'zero']],
          ['XOR is 0 when inputs are the same', ['same', 'equal']]
        ], min: 3,
        model: 'An OR gate outputs 1 when at least one input is 1, including when both inputs are 1. An XOR gate outputs 1 only when the inputs are different, so when both inputs are 1 its output is 0.',
        w: 'Contrast inclusive OR with exclusive OR and give the 1,1 output.',
        h: 'OR accepts 1,1; XOR rejects 1,1.'
      })
    ,
    L('combined-logic-circuits', '3.4.2', 'stretch',
      'Combined logic circuits and Boolean expressions',
      'Derive a Boolean expression from a logic circuit and construct a truth table for it.',
      'A combined logic circuit connects several gates, so the output of one gate feeds an input of the next. To write the Boolean expression, label the output of each gate in order from left to right, then combine the final gate outputs. For example, if A and B feed an AND gate and its output is OR-ed with C, the expression is Q = (A AND B) OR C. To complete a truth table, list every input combination in a fixed order, add intermediate columns for each gate, and compute one column at a time. For three inputs A, B, C there are 8 rows. When drawing a circuit from an expression, work out the order of operations: NOT first, then AND, then OR unless brackets say otherwise, and use brackets to show grouping. Always check an expression by testing one or two rows against the circuit.',
      [
        'Circuit: A and B enter AND, then the result is NOT-ed. Expression: Q = NOT (A AND B). Truth table has Q=1 for 00, 01, 10 and Q=0 for 11.',
        'Circuit: A OR B feeds an AND gate with C. Expression: Q = (A OR B) AND C. When A=0, B=1, C=0: A OR B = 1, then 1 AND 0 = 0.',
        'For Q = (A AND B) OR (NOT A AND C) with A=1, B=0, C=1: A AND B = 0; NOT A = 0; NOT A AND C = 0; Q = 0 OR 0 = 0.',
        'In a truth table for Q = (A AND B) OR C, the intermediate column for A AND B is 1 only in the row A=1, B=1; the final Q is 1 for that row and every row where C=1.'
      ],
      [
        ['intermediate column', 'A working column in a truth table showing the output of one gate in a circuit.'],
        ['operator precedence', 'The order for evaluating Boolean expressions: NOT, then AND, then OR, unless brackets change it.'],
        ['combined circuit', 'A logic circuit with two or more gates connected together.'],
        ['Boolean expression', 'A formula using AND, OR, NOT and XOR that describes the output of a logic circuit.']
      ],
      [
        ['Which gate should be evaluated first when there are no brackets?', 'NOT', 'NOT is applied first, then AND, then OR.', 'Negation binds tightest.'],
        ['How many rows in a truth table for 3 inputs?', '8;eight', '2^3 = 8 input combinations.', '2 to the power 3.'],
        ['What is the expression for an AND gate followed by a NOT gate on its output?', 'NOT (A AND B);not(A AND B);NAND', 'The AND output is inverted, so Q = NOT (A AND B).', 'AND then invert the whole result.'],
        ['How do you find the expression from a circuit?', 'label each gate output then combine;work from left to right;label outputs', 'Label the output of each gate in order and substitute into the next gate.', 'Trace signals from inputs to output.']
      ],
      [
        ['For Q = (A AND B) OR C with A=1, B=1, C=0, what is Q?', 1, 'A AND B = 1, so Q = 1 OR 0 = 1.', 0, '1', 'AND gives 1, then OR with 0.'],
        ['For Q = NOT (A OR B) with A=0, B=0, what is Q?', 1, 'A OR B = 0, then NOT 0 = 1.', 0, '1', 'OR gives 0, reverse it.']
      ],
      ['What is the Boolean expression for a circuit where A and B feed an OR gate, and the result feeds an AND gate with C?', ['(A OR B) AND C', 'A OR (B AND C)', '(A AND B) OR C', 'A AND B AND C'], 0, 'The OR of A and B is computed first, then AND-ed with C, so Q = (A OR B) AND C.', 'Follow the gates from inputs to output.'],
      {
        p: 'Explain how to produce a truth table for a combined logic circuit with three inputs.',
        kp: [
          ['list all input combinations, 8 rows for 3 inputs', ['8 rows', 'eight rows', 'all combinations', '000 to 111', '2^3']],
          ['add intermediate columns for the output of each gate', ['intermediate', 'each gate', 'working column', 'one column at a time']],
          ['work from inputs to output using NOT then AND then OR', ['inputs to output', 'left to right', 'not', 'and', 'or']],
          ['the final column gives the output for each input combination', ['final column', 'output column', 'final output']]
        ], min: 3,
        model: 'List all 8 input combinations for the three inputs. Add an intermediate column for each gate, working from the inputs towards the output. Compute each gate column using its truth table, and the final column gives the circuit output for each input combination.',
        w: 'Mention 8 rows, intermediate gate columns and working towards the output.',
        h: 'Three inputs give 8 rows; add a column per gate, then the output.',
        r: 'Use 8 rows for 3 inputs, add intermediate columns for each gate, and work from the inputs to the output.'
      }, { rich: true,
        analogy: 'A combined logic circuit is like a factory assembly line. Each gate is a workstation that transforms items (bits) and passes its result down the line. The final workstation produces the finished product (output Q). A truth table is a full inspection report listing the finished product for every possible set of raw materials.',
        formal: 'Step 1: identify each gate from left to right and the inputs to it. Step 2: label each gate output as a new variable, such as X = A AND B. Step 3: write the final output as an expression using those labels. Step 4: build a truth table with all 2^n input rows in binary order. Step 5: add one column per intermediate label and compute each from its gate rule. Step 6: compute the final column from the last gate.',
        faded: {
          prompt: 'Complete the last step: for Q = (A AND B) OR (NOT C), when A=1, B=1 and C=0, what is the final output Q?',
          steps: ['A AND B = 1 AND 1 = 1.', 'NOT C = NOT 0 = 1.', 'Q = (A AND B) OR (NOT C) = 1 OR 1.', 'What is 1 OR 1?'],
          answer: '1', accept: ['1'],
          hint: 'OR outputs 1 when at least one input is 1.',
          why: '1 OR 1 = 1, so Q = 1.'
        },
        misconception: 'cs-boolean-logic',
        reteach: 'Label the output of each gate, write the expression, then list all input rows and compute intermediate columns before the final output.',
        teachBack: [
          'Label each gate output in a combined circuit to build the Boolean expression.',
          'For n inputs there are 2^n rows in the truth table.',
          'Add intermediate columns for each gate and work from inputs to output.',
          'Evaluate NOT first, then AND, then OR unless brackets say otherwise.'
        ]
      })
    ,
    L('boolean-expressions-circuits', '3.4.2', 'core',
      'From Boolean expressions to logic circuits',
      'Draw or describe a logic circuit for a given Boolean expression, including NOT, AND, OR and XOR.',
      'To turn a Boolean expression into a circuit, read the operators and build gates in the correct order. A NOT applies to a single input or to a bracketed sub-expression; AND combines two sub-expressions; OR and XOR combine two sub-expressions. For example, Q = (NOT A AND B) OR C needs a NOT gate on A, an AND gate combining NOT A with B, and an OR gate combining that result with C. Use brackets to show which gates feed which. For Q = A XOR (B OR C), first OR B and C, then feed that output into an XOR gate with A. In exams you may need to complete a truth table or draw the circuit using standard symbols, so label inputs and gates clearly and test one row to check your circuit matches the expression.',
      [
        'For Q = A AND (NOT B OR C): B enters NOT; NOT B and C enter OR; that output and A enter AND.',
        'For Q = (A OR B) AND (B OR C): two OR gates feed one AND gate; A=1, B=0, C=1 gives 1 AND 1 = 1.',
        'For Q = NOT A XOR B: NOT A and B feed an XOR gate; A=0, B=1 gives 1 XOR 1 = 0.'
      ],
      [
        ['gate symbol', 'The standard diagram shape used to represent a logic gate in a circuit.'],
        ['bracket', 'A grouping symbol showing which operation is done first in a Boolean expression.'],
        ['sub-expression', 'A part of a Boolean expression that produces an intermediate 1 or 0.'],
        ['circuit input', 'A variable (such as A, B or C) connected to a gate input.']
      ],
      [
        ['In Q = NOT A AND B, which input has the NOT gate?', 'A', 'NOT applies only to A, giving (NOT A) AND B.', 'Look at what immediately follows NOT.'],
        ['Which operation is done first in Q = A OR B AND C?', 'AND;B AND C', 'AND is evaluated before OR, so B AND C is computed first.', 'Operator precedence.'],
        ['What gate does the XOR operator use?', 'XOR gate;XOR', 'The XOR symbol represents an XOR gate.', 'Exclusive OR.'],
        ['In Q = A AND (B OR C), which gate comes first?', 'OR;B OR C', 'Brackets force B OR C to be computed first.', 'Brackets first.']
      ],
      [
        ['For Q = A XOR (B OR C), how many gates are needed?', 2, 'One OR gate for B OR C and one XOR gate combining with A: 2 gates.', 0, '2', 'OR then XOR.'],
        ['For Q = NOT (A AND B) OR C, how many gates are needed?', 3, 'AND, then NOT, then OR: 3 gates.', 0, '3', 'Count AND, NOT and OR.']
      ],
      ['Which circuit matches Q = (NOT A) AND B?', ['A feeds NOT, then its output and B feed AND', 'A and B feed AND, then the output feeds NOT', 'A and B feed OR, then NOT', 'A feeds NOT, then its output and B feed OR'], 0, 'The NOT applies to A only, and the result is AND-ed with B.', 'NOT only A, then AND with B.'],
      {
        p: 'Describe how to build a logic circuit from the expression Q = (A OR B) AND (NOT C).',
        kp: [
          ['OR gate on A and B', ['a or b', 'or gate on a and b', 'or gate']],
          ['NOT gate on C', ['not c', 'not gate on c', 'not gate']],
          ['outputs of OR and NOT feed AND gate', ['and gate', 'feed and', 'inputs to and']],
          ['final output is Q', ['q', 'final output']]
        ], min: 3,
        model: 'Connect A and B to an OR gate. Connect C to a NOT gate. Connect the outputs of the OR gate and the NOT gate to an AND gate; the output is Q.',
        w: 'Identify the OR, the NOT and the final AND, and say which outputs feed which gate.',
        h: 'First OR A and B, NOT C, then AND those two results.'
      })
    ,
    L('truth-tables-three-inputs', '3.4.2', 'stretch',
      'Truth tables with three inputs and Boolean laws',
      'Complete 8-row truth tables accurately and recognise simple Boolean identities.',
      'For a circuit with n inputs, a complete truth table needs 2^n rows. With three inputs A, B, C there are 8 rows, usually written in binary counting order: 000, 001, 010, 011, 100, 101, 110, 111. Write the inputs under A, B and C, then add columns for intermediate gates and finally Q. Check each row carefully against the gate rules: AND = 1 only if all inputs 1; OR = 1 if any input 1; NOT reverses; XOR = 1 if inputs differ. Simple Boolean identities help you check results: A AND 1 = A; A AND 0 = 0; A OR 1 = 1; A OR 0 = A; A AND NOT A = 0; A OR NOT A = 1. Using these you can sometimes predict a column without filling every row, then check a couple of rows.',
      [
        'For three inputs, row order: 000, 001, 010, 011, 100, 101, 110, 111. A=1, B=0, C=1 is row 5.',
        'Q = A AND (B OR C): when A=0, Q=0 for all four lower rows because A AND anything = 0.',
        'Q = (A AND B) OR C: if C=1 then Q=1 regardless of A and B, because anything OR 1 = 1.'
      ],
      [
        ['2^n rows', 'The number of rows needed in a truth table with n binary inputs.'],
        ['binary counting order', 'Listing input combinations from all 0s up to all 1s so none is missed or repeated.'],
        ['identity law', 'A rule such as A OR 0 = A that simplifies Boolean expressions.'],
        ['tautology', 'An expression that is always true for every input, such as A OR NOT A.']
      ],
      [
        ['How many rows are needed for 4 inputs?', '16', '2^4 = 16 rows.', '2 to the power 4.'],
        ['What is A AND 0?', '0;zero', 'Anything AND 0 is always 0.', 'AND with false.'],
        ['What is A OR 1?', '1;one', 'Anything OR 1 is always 1.', 'OR with true.'],
        ['What is A AND NOT A?', '0;zero', 'A cannot be both 1 and 0, so the AND is always 0.', 'Always false.']
      ],
      [
        ['How many rows are in a truth table for 5 inputs?', 32, '2^5 = 32 rows.', 0, '32', '2 raised to the power 5.'],
        ['For Q = (A AND B) OR C, how many of the 8 input rows give output Q=1?', 5, 'C=1 gives Q=1 in 4 rows. With C=0, A AND B=1 only when A=1 and B=1, adding 1 more row. Total 5.', 0, '5', 'Count rows with C=1 plus the row with C=0, A=1, B=1.']
      ],
      ['Which expression is always true for every input?', ['A OR NOT A', 'A AND NOT A', 'A AND 0', 'A XOR A'], 0, 'A OR NOT A is 1 whether A is 0 or 1, so it is always true (a tautology).', 'One of A or NOT A must be 1.'],
      {
        p: 'Explain how to lay out a complete truth table for a circuit with three inputs A, B and C.',
        kp: [
          ['there are 8 rows', ['8 rows', 'eight rows', '2^3']],
          ['list inputs in binary order 000 to 111', ['000', 'binary order', 'counting order', 'all combinations']],
          ['add intermediate columns for each gate', ['intermediate', 'gate columns', 'working columns', 'one column per gate']],
          ['use gate rules and check each row', ['check each row', 'gate rules', 'final column', 'output']]
        ], min: 3,
        model: 'A three-input truth table has 8 rows. List A, B and C in binary counting order from 000 to 111. Add a column for each intermediate gate, apply the gate rules to each row, and finish with the output column Q. Check a few rows against the circuit.',
        w: 'Say 8 rows, binary order, intermediate columns and final output.',
        h: '3 inputs → 8 rows from 000 to 111; add working columns for gates.'
      })
    ,
    L('system-application-software', '3.4.3', 'foundation',
      'System software and application software',
      'Classify software as system or application and describe the purpose of system software.',
      'Software is classified as system software or application software. System software manages and controls the computer hardware and provides a platform for applications. It includes the operating system (for example Windows, macOS, Linux, Android) and utility programs such as antivirus, backup, disk formatting and compression tools. Application software is written to help the user carry out a specific task, such as word processing, spreadsheets, web browsing, photo editing, games or programming environments. Some software sits between the two: a web browser is application software, while a printer driver is system software that lets the OS communicate with hardware. A general-purpose computer needs system software to start up, manage memory, files and devices, and protect the system, so applications can run reliably.',
      [
        'Windows 11 is system software (an operating system); Microsoft Word is application software.',
        'A backup utility that regularly copies files is system software; a photo editor is application software.',
        'A disk formatting tool prepares a storage device for use and is classified as system software/utility software.'
      ],
      [
        ['system software', 'Software that controls and manages the computer hardware and provides services for applications, such as the OS and utilities.'],
        ['application software', 'Software designed for a user task, such as a word processor, browser, game or spreadsheet.'],
        ['utility program', 'A type of system software that maintains or manages the computer, such as antivirus or backup software.'],
        ['operating system', 'The main system software that manages hardware, memory, files, users and running programs.']
      ],
      [
        ['Is Windows an example of system or application software?', 'system software;system;operating system', 'Windows is an operating system, which is system software.', 'It manages the computer.'],
        ['Is a spreadsheet program application or system software?', 'application software;application', 'A spreadsheet is an application used for a user task.', 'The user chooses to run it for work.'],
        ['Give one example of utility software.', 'antivirus;backup;disk formatting;compression;defragmentation', 'Utility software maintains the computer, for example antivirus or backup software.', 'Think maintenance tools.'],
        ['Which software manages memory and files?', 'operating system;OS;system software', 'The operating system manages memory, files, devices and running programs.', 'The main manager.']
      ],
      [
        ['How many main categories of software are there (system and application)?', 2, 'Software is classified into 2 main categories.', 0, '2', 'System and application.'],
        ['A computer has an OS, a browser and a game installed. How many of these are application software?', 2, 'The browser and the game are application software; the OS is system software, so 2.', 0, '2', 'Exclude the operating system.']
      ],
      ['Which of these is system software?', ['Disk backup utility', 'Web browser', 'Presentation program', 'Video game'], 0, 'A backup utility maintains the computer and is system software; the others are application software used for user tasks.', 'Which one maintains the system?'],
      {
        p: 'Explain the difference between system software and application software and give one example of each.',
        kp: [
          ['system software manages/controls hardware and provides services', ['manages hardware', 'controls hardware', 'manages the computer', 'platform', 'services']],
          ['application software performs a user task', ['user task', 'specific task', 'user needs', 'helps the user']],
          ['example of system software: operating system or utility', ['windows', 'macos', 'linux', 'operating system', 'antivirus', 'backup', 'utility']],
          ['example of application software: browser, word processor, game', ['word', 'browser', 'spreadsheet', 'game', 'photo', 'browser', 'excel']]
        ], min: 3,
        model: 'System software manages and controls the computer hardware and provides a platform for applications; examples are the operating system and utility programs such as antivirus. Application software is designed to help the user perform a specific task; examples are a word processor, web browser or game.',
        w: 'Contrast managing the computer with doing a user task, and give one example of each.',
        h: 'System = manages hardware (OS, utilities); application = user task (browser, word processor).'
      })
    ,
    L('operating-system-functions', '3.4.3', 'foundation',
      'Functions of an operating system',
      'Describe the main functions of an operating system: user interface, memory management, file management, device management and security.',
      'The operating system (OS) is the most important system software. It provides a user interface, which can be a graphical user interface (GUI) with windows, icons and menus, or a command-line interface (CLI) where users type commands. It manages memory by allocating RAM to running programs and freeing it when they close, and uses virtual memory if RAM is full. It manages files and folders, controlling where data is stored, permissions and file operations. It manages hardware devices through drivers, handling input and output, interrupts and printing. It also provides security with user accounts and passwords, manages processes so several programs can run (multi-tasking), and provides a platform for applications. On mobile devices the OS also manages power, touch input and apps.',
      [
        'When you open a browser and a music app, the OS allocates RAM to each and shares CPU time so both appear to run at once (multi-tasking).',
        'A GUI lets a user click icons; a CLI lets a user type commands such as dir or copy.',
        'Device drivers are software that lets the OS communicate with hardware such as a graphics card or printer.'
      ],
      [
        ['user interface', 'The way a user interacts with the computer, such as a GUI or CLI.'],
        ['memory management', 'Allocating RAM to programs, freeing it when they close and using virtual memory when RAM runs low.'],
        ['device driver', 'Software that allows the operating system to communicate with a particular hardware device.'],
        ['multi-tasking', 'Running several processes apparently at the same time by sharing CPU time between them.']
      ],
      [
        ['Name one type of user interface.', 'GUI;graphical user interface;CLI;command line interface;command-line', 'The OS provides a GUI or a CLI.', 'Graphical or command line.'],
        ['What manages RAM allocation?', 'operating system;OS;memory management', 'The operating system allocates memory to programs and frees it when they finish.', 'The OS manages memory.'],
        ['What software lets the OS talk to a printer?', 'driver;printer driver;device driver', 'A device driver translates between the OS and a hardware device.', 'It drives the device.'],
        ['What is virtual memory?', 'storage on secondary storage used when RAM is full;hard drive space used as RAM;part of disk used as RAM', 'Virtual memory uses secondary storage as an extension of RAM when RAM is full.', 'Disk space acting as RAM.']
      ],
      [
        ['How many of these are OS functions: memory management, file management, web browsing, user interface?', 3, 'Memory management, file management and user interface are OS functions; web browsing is an application, so 3.', 0, '3', 'Web browsing is an application task.'],
        ['A GUI and a CLI are two interface types. How many interface types is that?', 2, 'GUI and CLI are 2 types of user interface.', 0, '2', 'Count them.']
      ],
      ['Which of these is NOT a function of an operating system?', ['Editing a photograph for a poster', 'Managing memory', 'Providing a user interface', 'Managing files and folders'], 0, 'Photo editing is application software, not a core OS function.', 'Which one is a user task rather than system management?'],
      {
        p: 'Describe three functions of an operating system.',
        kp: [
          ['provides a user interface (GUI or CLI)', ['user interface', 'gui', 'cli', 'command line', 'graphical']],
          ['manages memory such as RAM allocation', ['memory', 'ram', 'virtual memory', 'allocates']],
          ['manages files and folders', ['file management', 'files', 'folders', 'permissions']],
          ['manages devices/drivers or security/user accounts or multi-tasking', ['device', 'driver', 'security', 'password', 'user account', 'multi-task', 'multitask', 'process']]
        ], min: 3,
        model: 'The operating system provides a user interface such as a GUI or CLI. It manages memory by allocating RAM to programs and freeing it when they close. It manages files and folders, controls hardware devices through drivers, provides security with user accounts and enables multi-tasking.',
        w: 'Give three distinct OS functions with a short explanation of each.',
        h: 'Choose from interface, memory, files, devices, security and multi-tasking.'
      })
    ,
    L('utility-programs', '3.4.3', 'core',
      'Utility programs and their purposes',
      'Describe common utility programs: antivirus, backup, disk formatting, compression, file management and defragmentation.',
      'Utility programs are system software that help maintain, protect and manage a computer. Antivirus and anti-malware software scans files and memory for malicious code and removes or quarantines threats; it needs frequent updates to recognise new malware. Backup software makes copies of files or whole systems to another location so data can be restored after loss, damage or ransomware. Disk formatting prepares a new storage device by setting up a file system and erasing existing data. Compression utilities such as ZIP reduce file sizes for storage or transfer, often using lossless compression. Defragmentation utilities reorganise files on magnetic hard disks so blocks are stored closer together, but they are not needed for solid-state drives. Some systems also include disk cleanup, encryption and task manager tools.',
      [
        'Backup software copies important files to an external drive or cloud every night so they can be restored if the computer fails.',
        'A ZIP compression utility shrinks a folder of documents before it is emailed, and the receiver decompresses it.',
        'Antivirus software detects a downloaded Trojan, quarantines the file and warns the user.'
      ],
      [
        ['antivirus software', 'Utility software that detects, blocks and removes malware, using a database of known threats and behaviour checks.'],
        ['backup utility', 'Software that copies files or systems so data can be restored after loss or damage.'],
        ['disk formatting', 'Preparing a storage device with a file system and erasing its contents for use.'],
        ['defragmentation', 'Reorganising file blocks on a magnetic disk so files are stored in contiguous blocks for faster access.']
      ],
      [
        ['What does antivirus software do?', 'detects and removes malware;detect and remove viruses;blocks malware', 'Antivirus scans for malware and removes or quarantines it.', 'Protects against malicious software.'],
        ['What is the purpose of backup software?', 'to copy files so they can be restored;restore data;copies data', 'Backup software makes copies so lost or damaged data can be recovered.', 'Think recovery after loss.'],
        ['Which utility prepares a new drive for use?', 'disk formatting;formatting;format', 'Disk formatting sets up a file system and erases the drive.', 'Sets up a new disk.'],
        ['Is defragmentation needed for SSDs?', 'no', 'SSDs have no moving read/write head, so defragmentation is not needed and can shorten their life.', 'SSDs access all blocks at similar speed.']
      ],
      [
        ['How many utility programs are listed: antivirus, backup, disk formatting?', 3, 'All three are utility programs, so 3.', 0, '3', 'Count them.'],
        ['A ZIP utility reduces a 20 MB folder to 8 MB. How many MB are saved?', 12, '20 - 8 = 12 MB saved.', 0, '12', 'Subtract the compressed size from the original.']
      ],
      ['Which utility would you use before selling an old hard drive to erase its contents and set up a new file system?', ['Disk formatting', 'Backup software', 'Defragmentation', 'Antivirus software'], 0, 'Disk formatting erases the drive and prepares a fresh file system.', 'Erasing and preparing a drive.'],
      {
        p: 'Describe the purpose of two utility programs other than antivirus software.',
        kp: [
          ['backup software copies files/system for restoring after loss or damage', ['backup', 'copies files', 'restore', 'back up']],
          ['disk formatting prepares/sets up a storage device and erases data', ['format', 'formatting', 'erases', 'file system', 'prepares']],
          ['compression reduces file size', ['compression', 'zip', 'reduces file size', 'smaller file']],
          ['defragmentation rearranges files on magnetic disk for faster access', ['defragment', 'defragmentation', 'reorganises', 'contiguous', 'faster access']]
        ], min: 2,
        model: 'Backup software copies files or the whole system to another location so data can be restored after loss, damage or ransomware. Disk formatting prepares a storage device by setting up a file system and erasing its existing contents.',
        w: 'Name two utilities and state what each does.',
        h: 'Choose from backup, formatting, compression and defragmentation.'
      })
    ,
    L('high-low-level-languages', '3.4.4', 'foundation',
      'High-level and low-level languages',
      'Compare high-level languages such as C#, Python and Java with low-level languages such as machine code and assembly.',
      'High-level languages use English-like keywords, variables, expressions and structured constructs such as if, for and functions. C#, Python, Java and JavaScript are high-level languages. They are easier for humans to read, write and debug, allow portable code that can run on different hardware with a translator, and let programmers work faster. They must be translated before the CPU can run them. Low-level languages sit close to the hardware. Machine code is the binary instructions the CPU executes directly; assembly language uses short mnemonics such as MOV and ADD that usually correspond one-to-one with machine instructions. Low-level languages give precise control over memory and hardware and can be fast and compact, but they are harder to write, understand and debug and are tied to a particular processor family.',
      [
        'In C#, Console.WriteLine("Hello"); is a high-level statement that a human can read and understand quickly.',
        'A low-level assembly instruction such as LDA 5 loads the value 5 into the accumulator; it maps closely to one machine-code instruction.',
        'The same C# program can be compiled for Windows, macOS or Linux, while machine code is specific to one CPU architecture.'
      ],
      [
        ['high-level language', 'A programming language with human-readable syntax that is independent of the processor and must be translated.'],
        ['low-level language', 'A language close to the machine, such as machine code or assembly, tied to a particular processor.'],
        ['machine code', 'Binary instructions that the CPU can execute directly.'],
        ['assembly language', 'A low-level language using mnemonic instructions that correspond closely to machine code.']
      ],
      [
        ['Which type of language is C#?', 'high-level;high level;high-level language', 'C# is a high-level language with readable syntax and a translator.', 'It looks like English.'],
        ['Which language is executed directly by the CPU as binary?', 'machine code;machine language', 'Machine code is the binary instruction set the CPU runs directly.', 'It is all 0s and 1s.'],
        ['Which level of language is easier to debug?', 'high-level;high level;high-level language', 'High-level code is easier for humans to read and debug.', 'More readable.'],
        ['Are low-level languages portable between different processors?', 'no', 'Low-level code is specific to a processor family and not portable.', 'It is tied to hardware.']
      ],
      [
        ['How many levels of language are usually compared here: high-level and low-level?', 2, 'The comparison uses 2 levels: high-level and low-level.', 0, '2', 'High and low.'],
        ['A high-level program is translated into machine code of 500 instructions. How many levels are involved: source and target?', 2, 'There are 2 levels: the high-level source and the machine-code target.', 0, '2', 'Source and target.']
      ],
      ['Which statement about high-level languages is true?', ['They are easier for humans to read and write than low-level languages', 'They run directly on the CPU without translation', 'They are specific to one processor', 'They are always faster than machine code'], 0, 'High-level languages use readable syntax and are easier to write and maintain than low-level languages, but must be translated.', 'Think readability and translation.'],
      {
        p: 'Compare high-level and low-level programming languages. Give one advantage of each.',
        kp: [
          ['high-level uses readable English-like syntax', ['readable', 'english-like', 'english like', 'easy to read', 'easy to understand']],
          ['high-level must be translated and is portable', ['translated', 'portable', 'different hardware', 'compiler', 'interpreter']],
          ['low-level is close to machine/hardware and gives direct control', ['close to hardware', 'machine', 'direct control', 'memory', 'hardware']],
          ['low-level is harder to write/debug or less portable', ['harder', 'difficult', 'specific processor', 'not portable', 'tied to']]
        ], min: 3,
        model: 'High-level languages such as C# use readable English-like syntax, are easier to write and debug, and are portable between machines because a translator converts them. Low-level languages such as assembly are close to the hardware, giving direct control over memory and speed, but they are harder to write and debug and are specific to a processor.',
        w: 'Contrast readability and portability with hardware control and difficulty.',
        h: 'High-level = readable, portable, needs translator; low-level = machine-close, fast, hard to write.'
      })
    ,
    L('machine-code-assembly', '3.4.4', 'core',
      'Machine code and assembly language',
      'Explain the difference between machine code and assembly language and why an assembler is needed.',
      'Machine code is the set of binary instructions that a particular CPU can execute directly. Each instruction has parts such as an operation code (opcode) telling the CPU what to do and an operand giving a value or address. Assembly language is a low-level language that represents machine instructions using short human-readable mnemonics, for example MOV, ADD, LDA, STA and JMP, plus labels and simple constants. There is usually a one-to-one correspondence between an assembly instruction and a machine-code instruction. Because the CPU only understands machine code, an assembler translates assembly language into machine code before the program runs. Assembly is still processor-specific: code written for one family of processors will not run unchanged on another. It is used in embedded systems, device drivers and small time-critical routines where direct hardware control matters.',
      [
        'An assembly line LDA 10 means load the contents of memory address 10 into the accumulator; the assembler turns it into a binary opcode and operand.',
        'A loop in assembly uses a label and a jump instruction rather than a high-level for loop, showing how close it is to machine code.',
        'A program written in assembly for one processor must be rewritten or reassembled for a different instruction set.'
      ],
      [
        ['opcode', 'The part of a machine instruction that specifies the operation, such as add or load.'],
        ['operand', 'The part of an instruction that gives the data value or memory address to use.'],
        ['mnemonic', 'A short human-readable name for an instruction in assembly language, such as MOV or ADD.'],
        ['assembler', 'A translator that converts assembly language into machine code.']
      ],
      [
        ['What does a CPU execute directly?', 'machine code;machine instructions;binary', 'The CPU executes machine code directly without a translator at run time.', 'Binary instructions.'],
        ['Which translator converts assembly language to machine code?', 'assembler', 'An assembler translates assembly language into machine code.', 'Starts with A and is not ADC.'],
        ['What is an opcode?', 'operation code;the part that says what operation;operation part', 'The opcode identifies the operation the instruction performs.', 'It tells the CPU what to do.'],
        ['Is assembly language high-level or low-level?', 'low-level;low level;low-level language', 'Assembly language is low-level because it corresponds closely to machine code.', 'Close to the hardware.']
      ],
      [
        ['If an assembly program has 40 instructions and each maps to 1 machine instruction, how many machine instructions are produced?', 40, 'One-to-one mapping gives 40 machine instructions.', 0, '40', 'Multiply by 1.'],
        ['An opcode uses 4 bits and an operand uses 4 bits. How many bits is one machine instruction?', 8, '4 + 4 = 8 bits.', 0, '8', 'Add the two fields.']
      ],
      ['Why is an assembler needed?', ['Assembly mnemonics must be converted to binary machine code for the CPU', 'Assembly is already binary and needs no translation', 'The CPU can execute assembly directly without conversion', 'It compresses assembly programs'], 0, 'The CPU only executes machine code, so an assembler translates assembly mnemonics into binary instructions.', 'CPU needs binary machine code.'],
      {
        p: 'Explain the difference between machine code and assembly language and state the role of an assembler.',
        kp: [
          ['machine code is binary instructions executed directly by the CPU', ['binary', 'executed directly', 'cpu', 'directly']],
          ['assembly uses mnemonics corresponding closely to machine instructions', ['mnemonic', 'short names', 'one-to-one', 'correspond', 'human-readable']],
          ['assembler translates assembly into machine code', ['assembler', 'translates', 'converts']],
          ['assembly is processor-specific or low-level', ['processor-specific', 'specific processor', 'low-level', 'low level']]
        ], min: 3,
        model: 'Machine code is binary instructions executed directly by the CPU. Assembly language is a low-level language that uses mnemonics corresponding closely to machine instructions. An assembler translates assembly language into machine code before it runs.',
        w: 'Contrast binary machine code with mnemonics and say the assembler converts assembly to machine code.',
        h: 'Machine code = binary; assembly = mnemonics; assembler = translator.'
      })
    ,
    L('compilers-interpreters-assemblers', '3.4.4', 'core',
      'Compilers, interpreters and assemblers',
      'Explain how compilers, interpreters and assemblers translate programs and compare the advantages of compilers and interpreters.',
      'A translator converts a program written in a source language into a form the computer can execute. A compiler translates the whole high-level source program into machine code (or intermediate code) in one go, producing an executable file. Errors are reported after compiling the whole program, and the executable runs without the compiler and without the source code. An interpreter translates and executes the source program line by line, or statement by statement, without producing a separate executable file. It stops at the first error it meets, which makes testing easier, but it needs the interpreter and source code every time the program runs. An assembler translates assembly language into machine code. Programs must be translated because the CPU can only execute machine code, not high-level or assembly source.',
      [
        'A compiler translates a C# program into an executable file that users can run on a machine without needing the source code or the compiler.',
        'An interpreter runs a Python script statement by statement; when it reaches a division by zero it stops at that line and reports an error.',
        'An assembler converts assembly mnemonics into machine code, often as part of the build for a compiled high-level program.',
        'An assembler turns an assembly instruction such as LDA 10 into the binary machine instruction that loads from address 10.'
      ],
      [
        ['compiler', 'A translator that converts the whole high-level program into machine code and produces an executable file.'],
        ['interpreter', 'A translator that translates and executes a high-level program statement by statement without making an executable file.'],
        ['assembler', 'A translator that converts assembly language into machine code.'],
        ['source code', 'The program as written by the programmer in a high-level or assembly language.']
      ],
      [
        ['Which translator converts the whole program to machine code at once?', 'compiler', 'A compiler translates the whole program in one go and produces an executable.', 'Whole program, executable file.'],
        ['Which translator runs code line by line without producing an executable?', 'interpreter', 'An interpreter translates and executes statement by statement at run time.', 'Line by line.'],
        ['Which translator converts assembly language to machine code?', 'assembler', 'An assembler translates assembly mnemonics into machine code.', 'Assembly translator.'],
        ['Why must high-level programs be translated?', 'the CPU only executes machine code;CPU only understands machine code;CPU cannot execute high-level code', 'The CPU can only execute machine code, so high-level code must be translated first.', 'CPU speaks binary.'],
      ],
      [
        ['How many translators are named: compiler, interpreter and assembler?', 3, 'There are 3 translators: compiler, interpreter and assembler.', 0, '3', 'Count them.'],
        ['A compiler finds 2 errors after compiling the whole program. How many errors must be fixed before an executable runs?', 2, 'Both errors must be fixed before the executable can be produced and run.', 0, '2', 'All errors stop the executable being produced.']
      ],
      ['Which statement about an interpreter is true?', ['It executes statements one at a time and stops when it reaches an error', 'It produces an executable file before running', 'It translates assembly into machine code', 'It translates the whole program before executing any of it'], 0, 'An interpreter translates and executes line by line and stops at the first error it reaches.', 'Line by line execution.'],
      {
        p: 'Compare a compiler and an interpreter. Give one advantage of each.',
        kp: [
          ['compiler translates whole program at once to machine code/executable', ['whole program', 'all at once', 'executable', 'machine code']],
          ['interpreter translates and executes line by line at run time', ['line by line', 'statement by statement', 'executes as it translates', 'at run time', 'one line at a time']],
          ['compiler advantage: runs faster or does not need source/translator once compiled', ['faster', 'does not need interpreter', 'no source', 'executable', 'distribute']],
          ['interpreter advantage: easier to test/debug or stops at the error line', ['easier to debug', 'easier to test', 'stops at error', 'error line', 'step by step']]
        ], min: 3,
        model: 'A compiler translates the whole high-level program into an executable file, which then runs without the translator and is usually faster. An interpreter translates and executes the program line by line at run time, which makes testing and debugging easier because it stops at the error line, but it is slower and needs the interpreter and source code each time.',
        w: 'Contrast whole-program translation with line-by-line execution and give one benefit of each.',
        h: 'Compiler = whole program, executable, fast; interpreter = line by line, easier debugging.',
        r: 'A compiler translates the whole program to machine code before it runs; an interpreter translates and runs it line by line. Compilers produce fast executables; interpreters make debugging easier.'
      }, { rich: true,
        analogy: 'A compiler is like translating a whole book into another language before printing it, so readers can read the translation quickly without a translator present. An interpreter is like a live interpreter at a meeting who translates each sentence as it is spoken: you hear the meaning immediately and can stop at the sentence where something went wrong, but the speaker must be present every time.',
        formal: 'Step 1: identify the translator. Compiler: entire source program goes in, machine-code executable comes out. Interpreter: source program is translated and executed statement by statement at run time. Assembler: assembly mnemonics become machine code. Step 2: link the translation model to its benefits: compilers give fast executables and protect source code; interpreters give easier debugging and stop at the first error line; assemblers produce machine code from low-level assembly.',
        faded: {
          prompt: 'Complete the comparison: a programmer wants to test small changes quickly and see exactly which line causes an error. Which translator is better, compiler or interpreter?',
          steps: ['The programmer wants to run code without making an executable each time.', 'They want the error reported at the exact line where it occurs.', 'An interpreter executes line by line and stops at the error line.', 'So which translator is the better choice?'],
          answer: 'interpreter', accept: ['interpreter', 'an interpreter'],
          hint: 'It translates and runs one statement at a time.',
          why: 'An interpreter runs line by line and stops at the line with the error, which makes testing and debugging easier.'
        },
        misconception: 'cs-translator',
        reteach: 'Compiler: whole program translated to machine code before running, producing an executable. Interpreter: translates and executes line by line at run time, stopping at the first error. Assembler: assembly to machine code.',
        teachBack: [
          'A compiler translates the whole program into machine code and produces an executable file.',
          'An interpreter translates and executes the program statement by statement at run time.',
          'An assembler translates assembly language into machine code.',
          'Compiled executables usually run faster; interpreters make testing and debugging easier.'
        ]
      })
    ,
    L('choosing-translator', '3.4.4', 'core',
      'Choosing a compiler or interpreter',
      'Choose the most suitable translator for a given programming situation and justify the choice.',
      'The best translator depends on the situation. A compiler is usually better when the finished program will be sold or distributed to many users, because the executable runs without the source code or translator, runs faster and protects the source code. An interpreter is often better while developing, learning or testing, because it runs code immediately and reports the exact line where an error occurs. Interpreted languages are also easier to run on different platforms when an interpreter exists for each platform. Many modern languages use both: for example Java compiles to bytecode that is then interpreted or just-in-time compiled by the Java Virtual Machine. In an exam, justify your choice with a clear reason linked to the scenario, such as speed, distribution, debugging or source-code protection.',
      [
        'A company selling a game to customers should use a compiler so customers get a fast executable without source code.',
        'A student learning to program should use an interpreter to run small programs quickly and see errors at the exact line.',
        'A web application may be compiled to intermediate bytecode so it can run on any server that has the runtime installed.'
      ],
      [
        ['executable', 'A machine-code file produced by a compiler that can be run directly without the translator.'],
        ['source-code protection', 'Keeping source code private by distributing only compiled executables.'],
        ['bytecode', 'Intermediate code produced by some compilers (for example Java) and then executed by a virtual machine.'],
        ['justification', 'An exam answer that gives a reason linked to the specific scenario, not just a definition.']
      ],
      [
        ['Which translator is better for distributing software without source code?', 'compiler', 'A compiler produces an executable, so source code need not be distributed.', 'Executable file.'],
        ['Which translator is better for quick testing with line-by-line errors?', 'interpreter', 'An interpreter runs code immediately and stops at the error line.', 'Easier debugging.'],
        ['Which is usually faster to run: compiled or interpreted code?', 'compiled;compiler;compiled code', 'Compiled machine code runs directly on the CPU without translation during execution.', 'No translation at run time.'],
        ['What should an exam justification include?', 'a reason linked to the scenario;linked to the scenario;specific reason', 'Link the translator benefit to the needs in the scenario, such as speed or debugging.', 'Use the scenario context.']
      ],
      [
        ['A team must choose one translator for a scenario. If both compiler and interpreter are possible choices, how many translators are named in AQA 8525?', 3, 'The three translators are compiler, interpreter and assembler.', 0, '3', 'Include assembler.'],
        ['A program compiled once runs on 5 customer computers. How many times was it compiled?', 1, 'The compiler produces one executable for distribution, so it is compiled once if the same executable is used.', 0, '1', 'One build for many users.']
      ],
      ['Which translator is most suitable for a programmer who wants to test a new line of code immediately and see the error line?', ['Interpreter', 'Assembler', 'Compiler', 'Linker only'], 0, 'An interpreter executes line by line and reports the exact line where an error occurs, making quick testing easier.', 'Immediate run and error line.'],
      {
        p: 'A school wants to sell a compiled-style quiz program to parents so it runs fast and hides the source code. Choose the best translator and justify your choice.',
        kp: [
          ['choose compiler', ['compiler']],
          ['produces executable so source code not needed/hidden', ['source code', 'hidden', 'not need source', 'executable', 'protect']],
          ['runs faster because translation is done beforehand', ['faster', 'already translated', 'runs directly', 'no translation at run time']],
          ['interpreter would need source/interpreter and be slower or less suitable', ['interpreter', 'slower', 'needs interpreter', 'source code available']]
        ], min: 3,
        model: 'A compiler is best. It translates the whole program into an executable, which runs faster than an interpreted program and can be given to parents without the source code, protecting the code. An interpreter would need the source code and interpreter at run time and be slower.',
        w: 'Name the compiler and justify using distribution, speed and source protection from the scenario.',
        h: 'Compiler → executable, fast, source hidden.'
      })
    ,
    L('cpu-components', '3.4.5', 'foundation',
      'CPU components and their functions',
      'Describe the ALU, control unit and registers (PC, MAR, MDR, CIR, accumulator) and cache.',
      'The CPU (central processing unit) fetches, decodes and executes instructions. It contains the control unit (CU), which decodes instructions and coordinates the other parts by sending control signals; the arithmetic logic unit (ALU), which performs arithmetic such as addition and logic operations such as AND, OR and comparisons; and registers, which are very fast small storage locations inside the CPU. Key registers include the program counter (PC), which holds the address of the next instruction; the memory address register (MAR), which holds the address being read from or written to; the memory data register (MDR), which holds data or an instruction passing to or from memory; the current instruction register (CIR), which holds the instruction being decoded and executed; and the accumulator (ACC), which stores the result of ALU calculations. Cache is fast memory that stores frequently used instructions and data close to the CPU.',
      [
        'The ALU adds two numbers held in registers and puts the result in the accumulator.',
        'The control unit decodes the instruction in the CIR and signals the ALU, memory and registers to perform the right actions.',
        'The PC holds the address of the next instruction; the MAR sends that address to memory to fetch the instruction.'
      ],
      [
        ['control unit', 'Decodes instructions and controls the movement and timing of data through the CPU.'],
        ['ALU', 'Arithmetic logic unit: performs arithmetic and logical operations on data.'],
        ['program counter', 'Register holding the address of the next instruction to be fetched.'],
        ['cache', 'Small, very fast memory on or close to the CPU that stores frequently used instructions and data.']
      ],
      [
        ['Which CPU component performs calculations?', 'ALU;arithmetic logic unit;arithmetic and logic unit', 'The ALU performs arithmetic and logical operations.', 'Arithmetic and logic.'],
        ['Which CPU component decodes instructions?', 'control unit;CU', 'The control unit decodes instructions and coordinates the CPU.', 'It controls operations.'],
        ['Which register holds the address of the next instruction?', 'PC;program counter', 'The program counter holds the address of the next instruction.', 'Program counter.'],
        ['Which register holds the result of a calculation?', 'accumulator;ACC', 'The accumulator stores ALU results.', 'Accumulates results.']
      ],
      [
        ['How many CPU components are named: CU, ALU, cache and registers?', 4, 'The list names 4 components or component groups.', 0, '4', 'Count them.'],
        ['How many key registers are named: PC, MAR, MDR, CIR and ACC?', 5, 'There are 5 key registers listed.', 0, '5', 'Count them.']
      ],
      ['Which register holds the instruction currently being decoded and executed?', ['Current instruction register (CIR)', 'Program counter (PC)', 'Memory address register (MAR)', 'Accumulator (ACC)'], 0, 'The CIR holds the instruction currently being decoded and executed.', 'Current instruction.'],
      {
        p: 'Describe the function of the ALU, the control unit and the program counter.',
        kp: [
          ['ALU performs arithmetic and logic operations', ['arithmetic', 'logic', 'calculations', 'calculations', 'calculates']],
          ['control unit decodes instructions and controls/coordinates the CPU', ['decodes', 'controls', 'coordinates', 'signals']],
          ['program counter holds address of next instruction', ['address of the next instruction', 'next instruction', 'address of next']],
          ['registers are fast storage inside the CPU (optional)', ['registers', 'fast storage', 'inside cpu']]
        ], min: 3,
        model: 'The ALU performs arithmetic and logical operations. The control unit decodes instructions and sends control signals to coordinate the CPU. The program counter holds the address of the next instruction to be fetched.',
        w: 'Give one clear function for each of the three named components.',
        h: 'ALU calculates, CU decodes and controls, PC points to the next instruction.'
      })
    ,
    L('fetch-execute-cycle', '3.4.5', 'core',
      'The fetch-decode-execute cycle',
      'Describe the fetch-decode-execute cycle step by step, naming the PC, MAR, MDR, CIR, CU and ALU.',
      'The CPU repeatedly runs the fetch-decode-execute cycle for each instruction. Fetch: the program counter (PC) holds the address of the next instruction, which is copied to the memory address register (MAR). The address is sent along the address bus to memory, and the instruction is returned along the data bus into the memory data register (MDR). The instruction is copied from the MDR into the current instruction register (CIR), and the PC is incremented to point to the next instruction. Decode: the control unit (CU) interprets the instruction in the CIR to work out what operation is needed and which operands are required. Execute: the CU sends control signals; the ALU performs the operation, data may be loaded from or stored to memory, and results are placed in a register such as the accumulator. The cycle then repeats for the next instruction.',
      [
        'Step order: PC → MAR → memory → MDR → CIR; then CU decodes; then ALU executes and stores the result.',
        'During fetch, the address bus carries the address from the MAR to memory, and the data bus carries the instruction back to the MDR.',
        'If an instruction is ADD 5, the CU decodes ADD and signals the ALU to add 5 to the value in the accumulator.',
        'If the PC holds address 204, after being incremented during fetch it holds 205 for the next cycle.'
      ],
      [
        ['fetch-decode-execute cycle', 'The repeating process by which the CPU fetches an instruction, decodes it and executes it.'],
        ['address bus', 'The set of wires that carries memory addresses from the CPU to memory.'],
        ['data bus', 'The set of wires that carries data and instructions between the CPU, memory and devices.'],
        ['increment the PC', 'Add 1 to the program counter so it points to the next instruction.']
      ],
      [
        ['What happens first in the fetch-decode-execute cycle?', 'fetch;the instruction is fetched;PC sends address', 'The cycle starts by fetching the instruction using the address in the PC.', 'Fetch comes first.'],
        ['Which register does the PC copy its address to at the start of fetch?', 'MAR;memory address register', 'The address in the PC is copied to the MAR, which sends it to memory.', 'Memory address register.'],
        ['Where does an instruction go after the MDR during fetch?', 'CIR;current instruction register', 'The instruction is copied from the MDR into the CIR for decoding.', 'Current instruction register.'],
        ['Who decodes the instruction?', 'control unit;CU', 'The control unit decodes the instruction held in the CIR.', 'Control unit.']
      ],
      [
        ['How many main stages are in the fetch-decode-execute cycle?', 3, 'There are 3 stages: fetch, decode, execute.', 0, '3', 'Fetch, decode, execute.'],
        ['If the PC holds address 100, what address does it hold after being incremented during fetch?', 101, 'The PC is incremented by 1 to point to the next instruction: 101.', 0, '101', 'Add 1 to 100.']
      ],
      ['Which register holds the instruction while the control unit decodes it?', ['CIR', 'PC', 'MAR', 'MDR'], 0, 'The current instruction register (CIR) holds the instruction being decoded by the control unit.', 'Current instruction register.'],
      {
        p: 'Describe the fetch stage of the fetch-decode-execute cycle, naming the registers used.',
        kp: [
          ['PC holds address of next instruction, copied to MAR', ['pc', 'program counter', 'mar', 'memory address register']],
          ['address sent to memory and instruction returned to MDR', ['mdr', 'memory data register', 'memory', 'data bus', 'address bus']],
          ['instruction copied from MDR to CIR', ['cir', 'current instruction register']],
          ['PC incremented to point to next instruction', ['incremented', 'increased by 1', 'next instruction', 'points to the next']]
        ], min: 3,
        model: 'The address in the program counter (PC) is copied to the memory address register (MAR) and sent to memory. The instruction at that address is returned into the memory data register (MDR). It is copied to the current instruction register (CIR), and the PC is incremented to point to the next instruction.',
        w: 'Name PC, MAR, MDR and CIR in order and say the PC is incremented.',
        h: 'PC → MAR → memory → MDR → CIR, then PC + 1.',
        r: 'Fetch: PC address → MAR → memory → MDR → CIR, and the PC increments. Decode: CU interprets the CIR. Execute: ALU and registers carry out the instruction.'
      }, { rich: true,
        analogy: 'The CPU is like a chef following a recipe book. The program counter is a bookmark showing the next step. The chef reads the step number into the address register, fetches that line from the book into the data register, places it in the current instruction slot, and moves the bookmark to the next line. The control unit reads the step and tells the ALU (the chopping and mixing station) what to do.',
        formal: 'Fetch: (1) Copy PC to MAR. (2) Send MAR address to memory along the address bus. (3) Copy the returned instruction from memory along the data bus into MDR. (4) Copy MDR to CIR. (5) Increment PC. Decode: (6) CU interprets the instruction in CIR, identifying the opcode and operands. Execute: (7) CU sends control signals; ALU performs arithmetic/logic, data is loaded or stored, and the result goes to a register such as ACC. Repeat from step 1.',
        faded: {
          prompt: 'Complete the cycle: after the instruction is copied from the MDR into the CIR, what happens to the PC?',
          steps: ['The PC initially holds the address of the instruction being fetched.', 'That address was copied to MAR and the instruction returned to MDR.', 'The instruction is copied into the CIR.', 'Now the PC must be updated for the next fetch.'],
          answer: 'incremented', accept: ['incremented', 'incremented by 1', 'increased by 1', 'increased by one', 'plus 1', 'adds 1', 'it is incremented'],
          hint: 'It moves on to point at the next instruction.',
          why: 'The PC is incremented (adds 1) so that it points to the next instruction for the next cycle.'
        },
        misconception: 'cs-storage-role',
        reteach: 'Fetch: PC → MAR → memory → MDR → CIR, then PC incremented. Decode: CU interprets CIR. Execute: CU signals, ALU calculates, registers store results.',
        teachBack: [
          'Fetch copies the PC address to the MAR and brings the instruction from memory into the MDR.',
          'The instruction is copied from the MDR to the CIR and the PC is incremented.',
          'Decode means the control unit interprets the instruction in the CIR.',
          'Execute means the ALU performs the operation and results are stored in registers.'
        ]
      })
    ,
    L('cpu-performance-clock-cores-cache', '3.4.5', 'core',
      'CPU performance: clock speed, cores and cache',
      'Explain how clock speed, number of cores and cache size affect CPU performance.',
      'CPU performance is affected by clock speed, number of cores and cache size. Clock speed is measured in hertz (GHz for modern CPUs) and shows how many clock cycles the CPU can complete per second; a higher clock speed generally means more instructions processed per second, so programs run faster. Number of cores: a multi-core CPU has several processing units on one chip. More cores allow more instructions to be executed in parallel, which improves performance for programs that can be split into parallel tasks, such as video rendering or running many programs at once, but does not speed up a single-threaded task. Cache size: cache is very fast memory close to the CPU holding frequently used instructions and data. A larger cache means fewer slow accesses to RAM, so performance improves. Other factors include the number of transistors, bus speed and RAM size, but AQA focuses on clock speed, cores and cache.',
      [
        'A 4-core CPU can run four independent tasks at the same time, while a single-core CPU must share its time between them.',
        'Increasing clock speed from 2.0 GHz to 3.0 GHz allows more cycles per second, so simple single-threaded programs may run faster.',
        'A larger cache reduces the number of times the CPU must wait for data from slower RAM.'
      ],
      [
        ['clock speed', 'The number of clock cycles per second of a CPU, measured in Hz or GHz; a measure of how fast it processes instructions.'],
        ['core', 'An independent processing unit inside a CPU; a multi-core CPU has two or more cores.'],
        ['cache', 'Small, fast memory close to the CPU that stores frequently used data and instructions to reduce wait time.'],
        ['parallel processing', 'Executing two or more tasks at the same time on different cores.']
      ],
      [
        ['What unit is clock speed measured in?', 'hertz;Hz;GHz;gigahertz', 'Clock speed is measured in hertz (Hz) or gigahertz (GHz).', 'Cycles per second.'],
        ['What does a larger cache do?', 'improves performance;stores more frequently used data;reduces RAM access;faster', 'A larger cache holds more frequently used data close to the CPU, reducing slow RAM accesses.', 'Keeps data close to the CPU.'],
        ['Does adding cores always double the speed of any program?', 'no', 'Only programs that can be split into parallel tasks benefit; a single-threaded task uses one core.', 'Think about parallel tasks.'],
        ['What is a CPU core?', 'a processing unit inside the CPU;an independent processor;processing unit', 'A core is an independent processing unit inside a CPU.', 'Several can work at once.']
      ],
      [
        ['A CPU has 4 cores and 2 of them run separate tasks at once. How many cores are still unused?', 2, '4 - 2 = 2 cores unused.', 0, '2', 'Subtract tasks from cores.'],
        ['A 2 GHz clock completes 2 billion cycles per second. How many billion cycles per second does a 3 GHz clock complete?', 3, '3 GHz = 3 billion cycles per second.', 0, '3', 'GHz means billion cycles per second.']
      ],
      ['Which change will most improve a program that cannot be split into parallel tasks?', ['Increasing clock speed', 'Adding more cores', 'Adding a second monitor', 'Increasing hard-drive size'], 0, 'A single-threaded program uses one core, so a higher clock speed helps it most; extra cores do not help a task that cannot be split.', 'Single task = one core; speed matters.'],
      {
        p: 'Explain how clock speed, number of cores and cache size each affect CPU performance.',
        kp: [
          ['higher clock speed means more cycles/instructions per second', ['more cycles', 'cycles per second', 'faster', 'instructions per second', 'ghz']],
          ['more cores allow parallel processing/more tasks at once', ['parallel', 'more tasks', 'at the same time', 'multiple tasks']],
          ['larger cache stores more frequently used data and reduces RAM access', ['frequently used', 'less ram access', 'reduces access to ram', 'closer to cpu', 'faster access']],
          ['cores only help programs that can be split into tasks', ['split', 'parallel-ready', 'written for multiple cores', 'single-threaded']]
        ], min: 3,
        model: 'A higher clock speed means more clock cycles per second, so instructions are processed faster. More cores allow multiple tasks to run in parallel, improving performance for programs that can be split into parallel tasks. A larger cache holds more frequently used instructions and data close to the CPU, reducing slow accesses to RAM.',
        w: 'Give the effect of each factor and mention parallel tasks for cores.',
        h: 'Clock = cycles per second; cores = parallel tasks; cache = fast local data.'
      })
    ,
    L('ram-rom-cache-registers', '3.4.5', 'core',
      'RAM, ROM, cache and registers',
      'Compare RAM, ROM, cache and registers in terms of volatility, speed, capacity and purpose.',
      'Memory in a computer includes RAM, ROM, cache and registers. RAM (random access memory) is volatile main memory that holds the operating system, currently running programs and data in use. It is read and written quickly but loses its contents when power is switched off. ROM (read-only memory) is non-volatile and normally stores the boot program (BIOS/UEFI) that starts the computer when it is switched on. Cache is very fast volatile memory between the CPU and RAM that stores frequently used instructions and data. Registers are tiny, extremely fast storage locations inside the CPU that hold the current instruction, addresses and results. As you move from registers to cache to RAM to secondary storage, capacity increases, cost per bit falls and access speed decreases.',
      [
        'When you open a program, it is copied from secondary storage into RAM so the CPU can access it quickly.',
        'ROM holds the boot program that runs first when the computer powers on, and it keeps this data when power is off.',
        'The CPU reads an instruction first from cache if possible, because cache is much faster than RAM.'
      ],
      [
        ['RAM', 'Volatile main memory that stores the OS, running programs and data currently in use.'],
        ['ROM', 'Non-volatile memory containing the boot program that starts the computer; it cannot normally be written to.'],
        ['volatile memory', 'Memory that loses its stored data when the power is turned off, such as RAM and cache.'],
        ['register', 'A very small, very fast storage location inside the CPU for instructions, addresses and data.']
      ],
      [
        ['Is RAM volatile or non-volatile?', 'volatile', 'RAM loses its contents when power is switched off, so it is volatile.', 'It forgets when power goes.'],
        ['What is stored in ROM?', 'boot program;BIOS;UEFI;startup program;bootstrap', 'ROM stores the boot program (BIOS/UEFI) that starts the computer.', 'It starts the computer.'],
        ['Which is faster: cache or RAM?', 'cache', 'Cache is closer to the CPU and much faster than RAM.', 'Closer to the CPU.'],
        ['Which is larger: RAM or registers?', 'RAM', 'RAM has much greater capacity than the tiny registers inside the CPU.', 'Main memory versus tiny CPU storage.']
      ],
      [
        ['How many memory types are named: RAM, ROM, cache and registers?', 4, 'There are 4 memory types in the list.', 0, '4', 'Count them.'],
        ['A computer has 8 GB RAM and 4 GB is in use. How many GB are free?', 4, '8 - 4 = 4 GB free.', 0, '4', 'Subtract used from total.']
      ],
      ['Which statement about ROM is true?', ['It is non-volatile and stores the boot program', 'It is volatile and stores open programs', 'It is faster than registers', 'It is erased when the computer is switched off'], 0, 'ROM is non-volatile and keeps its contents without power; it stores the boot program (BIOS/UEFI).', 'ROM does not forget.'],
      {
        p: 'Compare RAM and ROM, and explain why both are needed in a computer.',
        kp: [
          ['RAM is volatile and loses data when power is off', ['volatile', 'loses', 'temporary', 'power off']],
          ['RAM stores running programs/OS/data in use and can be read and written', ['running programs', 'programs in use', 'data in use', 'read and written', 'operating system']],
          ['ROM is non-volatile and stores the boot program', ['non-volatile', 'nonvolatile', 'boot', 'bios', 'uefi', 'start up']],
          ['ROM cannot usually be written to and keeps data without power', ['read-only', 'read only', 'cannot be written', 'keeps data', 'permanent']]
        ], min: 3,
        model: 'RAM is volatile main memory that stores the operating system, running programs and data in use; it can be read and written but loses its contents when power is switched off. ROM is non-volatile and stores the boot program (BIOS/UEFI) that starts the computer. Both are needed: RAM holds working data while the computer runs, and ROM starts the computer up.',
        w: 'Contrast volatile working memory with non-volatile boot memory.',
        h: 'RAM = volatile, working programs; ROM = non-volatile, boot program.'
      })
    ,
    L('main-memory-secondary-storage', '3.4.5', 'foundation',
      'Main memory and secondary storage',
      'Explain the difference between main memory and secondary storage and compare their speed, cost and volatility.',
      'Main memory (RAM) holds programs and data currently being used and is directly accessible by the CPU. It is fast and volatile, and it has limited capacity. Secondary storage is non-volatile storage that keeps data and programs when the power is off, for example solid-state drives (SSDs), hard disk drives (HDDs), USB flash drives, SD cards and optical discs. Secondary storage has much larger capacity and is cheaper per gigabyte than RAM, but it is much slower, so programs and files must be loaded into RAM before the CPU can use them. Secondary storage is needed to store the operating system, application software, user files, backups and archives. The CPU does not read directly from secondary storage; data is copied into main memory first.',
      [
        'A 2 GB game stored on an SSD is loaded into RAM before it runs; the SSD keeps it when the computer is off.',
        'Saving a document writes it from RAM to secondary storage so it is not lost when the power is switched off.',
        'An SSD is faster, quieter and more shock-resistant than a magnetic hard disk drive.'
      ],
      [
        ['main memory', 'Volatile memory (RAM) directly accessible by the CPU that stores programs and data currently in use.'],
        ['secondary storage', 'Non-volatile storage such as HDDs, SSDs, USB drives and optical discs that keeps data when power is off.'],
        ['non-volatile', 'Storage that keeps its data when the power is switched off.'],
        ['load', 'To copy a program or file from secondary storage into main memory so the CPU can use it.']
      ],
      [
        ['Which is volatile: main memory or secondary storage?', 'main memory;RAM;main memory (RAM)', 'Main memory (RAM) is volatile and loses data when power is off.', 'Which one needs power to keep data?'],
        ['Which has larger capacity: RAM or secondary storage?', 'secondary storage', 'Secondary storage has much larger capacity than main memory.', 'Think of a hard drive or SSD.'],
        ['Which is faster: RAM or secondary storage?', 'RAM;main memory', 'RAM is much faster than secondary storage.', 'Main memory is closer to the CPU.'],
        ['Give one example of secondary storage.', 'SSD;hard disk;HDD;USB flash drive;SD card;optical disc;DVD;CD', 'Secondary storage includes SSDs, HDDs, USB drives, SD cards and optical discs.', 'Any non-volatile storage device.']
      ],
      [
        ['A computer has 16 GB RAM and 1 TB SSD. How many GB is the SSD (using 1 TB = 1,000 GB)?', 1000, '1 TB = 1,000 GB in decimal units.', 0, '1000', 'Tera means 1,000.'],
        ['A 4 GB file is copied from SSD into RAM that has 12 GB free. How many GB of RAM are free afterwards?', 8, '12 - 4 = 8 GB free.', 0, '8', 'Subtract the file size.']
      ],
      ['Why must a program be loaded from secondary storage into RAM before it runs?', ['RAM is directly accessible by the CPU and much faster', 'Secondary storage is volatile', 'RAM keeps data when power is off', 'The CPU can read SSDs directly faster than RAM'], 0, 'The CPU accesses main memory directly and RAM is much faster, so programs are copied into RAM to run.', 'CPU works directly with RAM.'],
      {
        p: 'Explain the difference between main memory and secondary storage and why a computer needs both.',
        kp: [
          ['main memory is volatile RAM holding programs/data in use', ['volatile', 'ram', 'programs in use', 'currently in use', 'loses data']],
          ['main memory is fast and directly accessible by CPU', ['fast', 'directly accessible', 'cpu']],
          ['secondary storage is non-volatile and keeps data when power is off', ['non-volatile', 'nonvolatile', 'power off', 'permanent', 'keeps data']],
          ['secondary storage has larger capacity and is slower/cheaper', ['larger', 'more capacity', 'slower', 'cheaper', 'long term']]
        ], min: 3,
        model: 'Main memory is volatile RAM that holds programs and data in use; it is fast and directly accessible by the CPU but loses data when power is off. Secondary storage is non-volatile, so it keeps files and programs when power is off; it has larger capacity and is cheaper but slower. Both are needed: secondary storage stores data long term, and main memory holds the active data the CPU needs quickly.',
        w: 'Contrast volatile fast RAM with non-volatile slower high-capacity storage.',
        h: 'RAM = volatile and fast; secondary = non-volatile, large, slower.'
      })
    ,
    L('solid-state-magnetic-storage', '3.4.5', 'core',
      'Solid-state, magnetic and optical storage',
      'Compare solid-state, magnetic and optical storage in terms of how they work, speed, capacity, durability and cost.',
      'Secondary storage comes in three main types. Solid-state storage (SSD, USB flash, SD card) stores data in flash memory chips with no moving parts, so it is fast, quiet, shock-resistant and uses little power, but it costs more per gigabyte and has limited write cycles. Magnetic storage (hard disk drive, magnetic tape) stores data as magnetised areas on a spinning platter or tape read by a moving read/write head. HDDs offer large capacity at low cost per gigabyte but are slower, noisy, use more power and can be damaged by shock; magnetic tape is used for cheap long-term backup. Optical storage (CD, DVD, Blu-ray) uses a laser to read and write pits and lands on a disc; it is cheap to distribute and portable, but slow, lower capacity and easily scratched. Choice depends on speed, capacity, cost, portability and durability needs.',
      [
        'An SSD is chosen for a laptop because it is fast, silent, light and resistant to being knocked.',
        'A data centre uses magnetic hard disks or tape for cheap high-capacity backups, while using SSDs for fast access.',
        'A Blu-ray disc is used to distribute a large video because optical discs are cheap to mass-produce and portable.'
      ],
      [
        ['solid-state storage', 'Storage using flash memory chips with no moving parts, such as SSDs, USB flash drives and SD cards.'],
        ['magnetic storage', 'Storage that records data as magnetised regions on a spinning disk or tape, such as an HDD.'],
        ['optical storage', 'Storage read and written by a laser using pits and lands on a disc, such as CD, DVD or Blu-ray.'],
        ['moving parts', 'Parts such as spinning platters and read/write heads in HDDs; solid-state storage has none, making it more durable.']
      ],
      [
        ['Which storage type has no moving parts?', 'solid-state;SSD;flash;solid state', 'Solid-state storage uses flash memory chips with no moving parts.', 'Flash memory.'],
        ['Which storage type uses magnetised areas on a spinning platter?', 'magnetic;HDD;hard disk', 'Magnetic HDDs store data as magnetised regions on spinning platters.', 'Spinning disk.'],
        ['Which storage type uses a laser?', 'optical;CD;DVD;Blu-ray', 'Optical storage uses a laser to read pits and lands on a disc.', 'Discs and lasers.'],
        ['Which storage type is most resistant to shock and vibration?', 'solid-state;SSD;flash;solid state', 'Solid-state storage has no moving parts, so it is much more resistant to shock.', 'No moving parts.']
      ],
      [
        ['How many main types of secondary storage are compared here: solid-state, magnetic and optical?', 3, 'There are 3 types: solid-state, magnetic and optical.', 0, '3', 'Count them.'],
        ['An SSD costs 60 for 500 GB. What is the cost per 100 GB?', 12, '60 / 5 = 12 per 100 GB.', 0, '12', 'Divide by 5 lots of 100 GB.']
      ],
      ['Which storage is best for a fast, silent laptop that may be knocked in a bag?', ['Solid-state drive', 'Magnetic hard disk drive', 'Magnetic tape', 'CD-ROM'], 0, 'An SSD is fast, silent and has no moving parts, so it resists shock better than an HDD.', 'Fast and no moving parts.'],
      {
        p: 'Compare solid-state storage and magnetic storage. Give one advantage of each.',
        kp: [
          ['solid-state uses flash/no moving parts', ['flash', 'no moving parts', 'chips']],
          ['solid-state advantage: faster, quieter, more shock-resistant, lower power', ['faster', 'quieter', 'shock', 'durable', 'lower power']],
          ['magnetic uses spinning platter/read-write head', ['spinning', 'platter', 'read/write head', 'read write head', 'magnet']],
          ['magnetic advantage: cheaper per GB or larger capacity for low cost', ['cheaper', 'lower cost', 'larger capacity', 'higher capacity', 'cost per gb']]
        ], min: 3,
        model: 'Solid-state storage uses flash memory chips with no moving parts, so it is faster, quieter, uses less power and is more resistant to shock, but costs more per gigabyte. Magnetic storage uses spinning platters and a read/write head, giving large capacity at a low cost per gigabyte, but it is slower, noisier and more easily damaged by movement.',
        w: 'Contrast flash chips with spinning platters and give speed versus cost/capacity.',
        h: 'SSD = fast, durable, pricier; HDD = cheap, high capacity, slower.'
      })
    ,
    L('cloud-storage', '3.4.5', 'core',
      'Cloud storage and its advantages and disadvantages',
      'Explain what cloud storage is and evaluate its advantages and disadvantages for storing data.',
      'Cloud storage keeps files on servers owned by a provider, such as OneDrive, Google Drive or iCloud, and users access them over the internet. Advantages include access from any device with an internet connection, automatic backup and sync, easy sharing and collaboration, and no need to buy or maintain local storage hardware. It also scales easily: users can buy more space as needed. Disadvantages include needing a reliable internet connection, slow upload or download on poor connections, ongoing subscription costs, security and privacy concerns because data is held by a third party, and legal issues if data is stored in another country with different laws. A good answer weighs these points against the user scenario, for example a student who needs files on both a laptop and a phone may benefit from cloud sync.',
      [
        'A student writes an essay on a school laptop and continues at home because the file syncs automatically to cloud storage.',
        'A team shares a folder so several people can edit the same presentation at the same time and see changes straight away.',
        'A company avoids cloud storage for sensitive files without encryption because of privacy and data-protection concerns.'
      ],
      [
        ['cloud storage', 'Storing data on remote servers accessed over the internet, managed by a provider.'],
        ['synchronisation', 'Automatically updating the same files across several devices so each has the latest version.'],
        ['subscription', 'A recurring payment, often monthly or yearly, for cloud storage capacity.'],
        ['third-party data', 'Data stored on servers owned by another company, which raises security and privacy questions.']
      ],
      [
        ['Where is cloud data stored?', 'on remote servers;servers;data centres;on servers', 'Cloud files are stored on remote servers owned by the provider.', 'Not on your own device.'],
        ['What is needed to access cloud storage?', 'internet connection;internet;network', 'Cloud storage requires a network/internet connection to reach the servers.', 'Think connection.'],
        ['Name one advantage of cloud storage.', 'anywhere access;backup;sharing;collaboration;no local hardware', 'Advantages include access from any device, backup, sharing and collaboration.', 'Access or backup.'],
        ['Name one disadvantage of cloud storage.', 'needs internet;subscription cost;security;privacy;slow upload', 'Disadvantages include internet dependence, subscription cost, and security or privacy concerns.', 'Cost, connection or privacy.']
      ],
      [
        ['A cloud plan costs 3 per month. How much does it cost for 12 months?', 36, '3 × 12 = 36.', 0, '36', 'Multiply monthly cost by 12.'],
        ['A 2 GB file uploads at 1 GB per minute. How many minutes does it take?', 2, '2 / 1 = 2 minutes.', 0, '2', 'Divide size by speed.']
      ],
      ['Which is a disadvantage of cloud storage?', ['It depends on a reliable internet connection', 'It can only be accessed from one device', 'It never needs backing up', 'It always costs nothing'], 0, 'Without a reliable internet connection, cloud files cannot be accessed or synced.', 'Think connection dependence.'],
      {
        p: 'Explain one advantage and one disadvantage of using cloud storage for school files.',
        kp: [
          ['advantage: access anywhere/from any device', ['anywhere', 'any device', 'different devices', 'home and school']],
          ['advantage: automatic backup/sync or easy sharing', ['backup', 'sync', 'sharing', 'collaborate', 'no local hardware']],
          ['disadvantage: needs internet connection', ['internet', 'connection', 'offline', 'network']],
          ['disadvantage: cost/security/privacy', ['cost', 'subscription', 'security', 'privacy', 'third party', 'data protection']]
        ], min: 3,
        model: 'An advantage is that school files can be accessed from any device with internet access and are automatically backed up or synced. A disadvantage is that files cannot be reached without a reliable internet connection, and there may be subscription costs or privacy and security concerns because data is held by a third party.',
        w: 'Give one benefit and one drawback linked to the school file scenario.',
        h: 'Access and backup are advantages; internet dependence and privacy/cost are disadvantages.'
      })
    ,
    L('embedded-systems', '3.4.5', 'foundation',
      'Embedded systems',
      'Describe what an embedded system is, its characteristics and examples in everyday devices.',
      'An embedded system is a small computer built into a larger device to carry out a dedicated control function. It usually contains a microcontroller (a CPU, memory and input/output on one chip), runs one fixed program stored in ROM or flash memory, and has limited RAM and no general-purpose operating system or keyboard. Examples include washing machines, microwaves, digital cameras, car engine management systems, traffic lights, thermostats, fitness trackers and smart speakers. Characteristics include being small, cheap to mass-produce, low power, reliable and often responding to sensors and controlling actuators in real time. They are dedicated to one task, so they are simpler than a general-purpose computer, though many now connect to the internet as part of the Internet of Things.',
      [
        'A washing machine microcontroller reads the dial setting and temperature sensor, then controls the motor and water valve.',
        'A car engine management system repeatedly reads sensors and adjusts fuel injection timing in real time.',
        'A digital thermostat reads a temperature sensor and switches the heating on or off to reach the set temperature.'
      ],
      [
        ['embedded system', 'A small dedicated computer built into a device to control one specific function.'],
        ['microcontroller', 'A single chip containing a CPU, memory and input/output interfaces used in embedded systems.'],
        ['sensor', 'An input device that measures a physical quantity such as temperature, light or movement.'],
        ['actuator', 'An output device that produces a physical action, such as a motor, heater or valve.']
      ],
      [
        ['What is an embedded system?', 'a small computer built into a device for a dedicated function;dedicated computer;built into a device;small computer inside a device', 'An embedded system is a small computer built into a device to perform a dedicated control task.', 'Computer inside a device.'],
        ['Give one example of an embedded system.', 'washing machine;microwave;digital camera;car engine;traffic light;thermostat;smart speaker;fitness tracker', 'Everyday examples include washing machines, microwaves, cameras, cars and thermostats.', 'Any everyday smart device.'],
        ['Does an embedded system usually run many general-purpose applications?', 'no', 'Embedded systems usually run one dedicated program, not many general applications.', 'One job only.'],
        ['What device measures temperature in an embedded system?', 'sensor;temperature sensor', 'A sensor provides input by measuring a physical quantity such as temperature.', 'Input device.']
      ],
      [
        ['How many embedded systems are named: a washing machine, a smartphone app and a car engine controller?', 2, 'The washing machine and car engine controller are embedded systems; a smartphone app is application software, so 2.', 0, '2', 'An app is not a built-in dedicated system.'],
        ['A thermostat switches a heater on when temperature is below 18°C and off at or above 18°C. How many set points is that?', 1, 'There is one threshold set point: 18°C.', 0, '1', 'One target temperature.']
      ],
      ['Which is the best description of an embedded system?', ['A dedicated computer built into a device to control one function', 'A general-purpose laptop used for many tasks', 'An application installed on a smartphone', 'A large server in a data centre'], 0, 'An embedded system is a small dedicated computer inside a device that controls a specific function.', 'Dedicated computer inside a device.'],
      {
        p: 'Describe what an embedded system is and give two examples, explaining what each controls.',
        kp: [
          ['small computer built into a device for a dedicated task', ['built into', 'dedicated', 'specific function', 'small computer', 'inside a device']],
          ['uses a microcontroller/sensors and actuators', ['microcontroller', 'sensor', 'actuator', 'input', 'output']],
          ['example 1 with function (washing machine, thermostat, camera, car)', ['washing machine', 'thermostat', 'microwave', 'camera', 'engine', 'traffic light']],
          ['example 2 with function', ['washing machine', 'thermostat', 'microwave', 'camera', 'engine', 'traffic light', 'fitness', 'smart speaker']]
        ], min: 3,
        model: 'An embedded system is a small dedicated computer built into a device to control one specific function, usually using a microcontroller with sensors and actuators. For example, a washing machine embedded system controls the motor, water valve and temperature according to the chosen programme; a thermostat reads a temperature sensor and switches a heater on or off.',
        w: 'Define embedded system and link two examples to the function they control.',
        h: 'Built-in dedicated computer; examples: washing machine motor, thermostat heater.'
      })
  ];
});
