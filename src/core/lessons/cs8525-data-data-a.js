/* AQA GCSE Computer Science 8525 course data: Data representation A (3.3.1-3.3.4). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.OnTaskCs8525Parts = root.OnTaskCs8525Parts || []; var list = factory(); for (var i = 0; i < list.length; i++) root.OnTaskCs8525Parts.push(list[i]); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function L(id, sp, diff, title, summary, teach, examples, terms, facts, calcs, choice, written, extra) {
    return Object.assign({ id: id, sec: 'data', sp: sp, diff: diff, title: title, summary: summary, teach: teach, examples: examples, terms: terms, facts: facts, calcs: calcs, choice: choice, written: written }, extra || {});
  }
  return [
    L('number-bases-binary-hex', '3.3.1', 'foundation',
      'Number bases: decimal, binary and hexadecimal',
      'Explain base 10, base 2 and base 16, and why computers use binary to represent all data and instructions.',
      'A number base tells you how many different digits are used and what each place is worth. Decimal (base 10) uses digits 0-9 and place values 1, 10, 100, and so on. Binary (base 2) uses only 0 and 1 and place values 1, 2, 4, 8, 16, ... . Hexadecimal (base 16) uses 0-9 and A-F, where A=10, B=11, C=12, D=13, E=14 and F=15, with place values 1, 16, 256, ... . Computers use binary because electronic circuits have two reliable states: off (0) and on (1). A single bit can be 0 or 1, and a pattern of bits can represent different types of data such as an integer, a character, an image pixel or a sound sample.',
      [
        'In decimal, 352 means 3 × 100 + 5 × 10 + 2 × 1. In binary, 1011 means 1×8 + 0×4 + 1×2 + 1×1 = 11.',
        'In hexadecimal, 2F means 2 × 16 + 15 × 1 = 32 + 15 = 47.',
        'The same 8-bit pattern 01000001 can be the integer 65, the ASCII character \'A\', or part of an image depending on how the program interprets it.'
      ],
      [
        ['base', 'The number of different digits used in a number system; decimal is base 10, binary base 2, hexadecimal base 16.'],
        ['binary', 'A base-2 number system using only the digits 0 and 1, matching the on/off states of circuits.'],
        ['hexadecimal', 'A base-16 number system using digits 0-9 and letters A-F.'],
        ['bit', 'A single binary digit, either 0 or 1.']
      ],
      [
        ['Which number base uses only digits 0 and 1?', 'binary;base 2;base-2', 'Binary is base 2 and uses only 0 and 1.', 'Base 2.'],
        ['What is the decimal value of hexadecimal A?', '10;ten', 'In hexadecimal, A represents 10, B=11, and so on up to F=15.', 'Count on from 9.'],
        ['Why do computers use binary?', 'circuits have two states on and off;two states;on/off', 'Electronic circuits reliably represent two states, off (0) and on (1).', 'Think of a switch.'],
        ['What is the highest digit or letter in hexadecimal?', 'F;15', 'Hexadecimal digits go from 0 to F, where F represents 15.', 'The sixth letter.']
      ],
      [
        ['What is the decimal value of binary 1111?', 15, '8 + 4 + 2 + 1 = 15.', 0, '15', 'Add the place values 8, 4, 2 and 1.'],
        ['What is the decimal value of hexadecimal 10?', 16, '1 × 16 + 0 × 1 = 16.', 0, '16', 'Hexadecimal 10 is one sixteen and zero ones.']
      ],
      ['What is binary 1010 in decimal?', ['8', '10', '12', '5'], 1, '8 + 0 + 2 + 0 = 10.', 'Add the place values under the 1 bits.'],
      {
        p: 'Explain why computers use binary and name the three number bases in AQA 8525.',
        kp: [
          ['computers use binary because circuits have two states', ['two states', 'on and off', 'off and on', 'two reliable states', 'switch']],
          ['decimal is base 10', ['decimal', 'base 10']],
          ['binary is base 2', ['binary', 'base 2', 'base-2']],
          ['hexadecimal is base 16', ['hexadecimal', 'base 16', 'base-16']]
        ], min: 3,
        model: 'Computers use binary because electronic circuits have two reliable states: off (0) and on (1). The three number bases are decimal (base 10), binary (base 2) and hexadecimal (base 16).',
        w: 'Link binary to two circuit states and name all three bases.',
        h: 'Mention on/off and state the bases 10, 2 and 16.'
      })
    ,
    L('why-hexadecimal-bit-patterns', '3.3.1', 'core',
      'Why hexadecimal is used and bit patterns',
      'Explain why hexadecimal is used in computing and how the same bit pattern can represent different kinds of data.',
      'Hexadecimal is used because it is compact and easy to convert to and from binary. One hexadecimal digit represents exactly 4 bits (a nibble), so a byte such as 1101 0011 is just D3 in hexadecimal instead of eight binary digits. This makes memory addresses, colour codes such as #FF8800 and error values shorter and less error-prone for humans to read. A bit pattern has no meaning until a data type or encoding is known: the 8 bits 01000001 could be integer 65, ASCII character \'A\', a pixel colour value or part of an instruction. The computer and programmer must interpret the bits using the agreed format.',
      [
        'Binary 1111 0000 = hexadecimal F0 because 1111 = F and 0000 = 0. Only two hexadecimal digits replace eight bits.',
        'HTML colour #FF0000 uses hex: FF red, 00 green, 00 blue, making bright red.',
        'The byte 01000001 is 65 as an unsigned integer and \'A\' in ASCII; the same bits have different meanings depending on interpretation.'
      ],
      [
        ['nibble', 'A group of 4 bits, represented by exactly one hexadecimal digit.'],
        ['byte', 'A group of 8 bits, often written as two hexadecimal digits.'],
        ['bit pattern', 'A sequence of bits that can represent different data depending on how it is interpreted.'],
        ['memory address', 'A location in memory, often shown in hexadecimal because it is shorter.']
      ],
      [
        ['How many bits does one hexadecimal digit represent?', '4;four', 'Each hexadecimal digit represents 4 bits, called a nibble.', 'Half a byte.'],
        ['How many hexadecimal digits represent one byte?', '2;two', 'A byte is 8 bits and each hex digit is 4 bits, so 8 / 4 = 2 hex digits.', '8 bits divided by 4 bits per digit.'],
        ['Why is hexadecimal shorter than binary?', 'one hex digit represents 4 bits;represents 4 bits;compact', 'Each hex digit stands for 4 binary bits, so fewer characters are needed.', 'It groups bits in fours.'],
        ['Can the same bit pattern mean different things? Answer yes or no.', 'yes', 'A bit pattern can represent an integer, character, image pixel and more depending on the agreed encoding.', 'It depends on interpretation.']
      ],
      [
        ['How many nibbles are in 3 bytes?', 6, '1 byte = 8 bits = 2 nibbles, so 3 bytes = 6 nibbles.', 0, '6', 'Each byte has two nibbles.'],
        ['How many bits are in 5 hexadecimal digits?', 20, 'Each hexadecimal digit is 4 bits, so 5 × 4 = 20 bits.', 0, '20', 'Multiply digits by 4.']
      ],
      ['Which is the main reason hexadecimal is used for colour codes and memory addresses?', ['Computers store data in hexadecimal internally', 'It is shorter and easier for humans to read than binary, with simple bit grouping', 'It uses more bits than binary', 'It can store letters only'], 1, 'Hexadecimal groups every 4 bits into one digit, so long binary patterns become short and easier to read while staying easy to convert.', 'Think compact notation for bits.'],
      {
        p: 'Explain why hexadecimal is often used in computer science and how many bits are represented by one hexadecimal digit.',
        kp: [
          ['one hexadecimal digit represents 4 bits', ['4 bits', 'four bits', 'nibble']],
          ['shorter or easier to read than binary', ['shorter', 'easier to read', 'compact', 'less error', 'fewer digits']],
          ['easy to convert because 4 bits group into one hex digit', ['easy to convert', 'groups of 4', 'groups of four', 'direct conversion']],
          ['used for colours, addresses or error codes', ['colour', 'address', 'error code', 'memory']]
        ], min: 3,
        model: 'Hexadecimal is used because one hexadecimal digit represents exactly 4 bits, so it is shorter and easier for humans to read than binary and converts directly by grouping bits in fours. It is used for colour codes, memory addresses and error codes.',
        w: 'Mention 4 bits per hex digit, compactness and easy conversion.',
        h: 'Say one hex digit is 4 bits and it is shorter than binary.'
      })
    ,
    L('binary-denary-conversions', '3.3.2', 'foundation',
      'Converting between binary and decimal',
      'Convert whole numbers 0 to 255 between binary and decimal using place values up to 128.',
      'To convert binary to decimal, write the place values under the bits from right to left: 128, 64, 32, 16, 8, 4, 2, 1. Add the place values where the bit is 1. To convert decimal to binary, subtract the largest place value that fits, write a 1 there, and repeat with the remainder; write 0 for place values that are too big. AQA requires numbers up to 255, which is 1111 1111, using 8 bits. Always write binary in groups of 4 bits to make it easier to read.',
      [
        'Convert binary 11010100 to decimal: place values 128, 64, 32, 16, 8, 4, 2, 1; add 128 + 64 + 16 + 4 = 212.',
        'Convert decimal 45 to binary: largest place is 32 (remainder 13), then 8 (remainder 5), then 4 (remainder 1), then 1 → 0010 1101.',
        'Table of place values:\n| Bit | 1 | 1 | 0 | 1 | 0 | 1 | 0 | 0 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| Value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |'
      ],
      [
        ['binary number system', 'A base-2 system using bits 0 and 1; each place value doubles from right to left.'],
        ['place value', 'The value of a bit position in binary: 1, 2, 4, 8, 16, 32, 64, 128.'],
        ['decimal', 'The base-10 number system used in everyday counting.'],
        ['byte', 'An 8-bit binary number, which can represent values from 0 to 255.']
      ],
      [
        ['What is the largest decimal number that fits in 8 bits?', '255', '1111 1111 = 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255.', 'All eight bits set to 1.'],
        ['What is binary 00000001 in decimal?', '1;one', 'Only the 1 place has a 1, so the value is 1.', 'Just the rightmost bit is on.'],
        ['What is binary 11111111 in decimal?', '255', 'Adding all place values 128 down to 1 gives 255.', 'Largest 8-bit value.'],
        ['When converting decimal to binary, which place value do you try first?', 'the largest that fits;largest place value;128', 'Subtract the largest place value that fits the number, then continue with the remainder.', 'Start with the biggest place value that is not too large.']
      ],
      [
        ['Convert binary 11010100 to decimal.', 212, '128 + 64 + 16 + 4 = 212.', 0, '212', 'Add the place values under the 1 bits.'],
        ['Convert binary 10110010 to decimal.', 178, '128 + 32 + 16 + 2 = 178.', 0, '178', 'Check the place values 128, 32, 16 and 2.']
      ],
      ['What is decimal 45 in 8-bit binary?', ['0010 1101', '0010 1011', '0100 1101', '1011 0100'], 0, '32 + 8 + 4 + 1 = 45, so the bits at 32, 8, 4 and 1 are 1: 0010 1101.', 'Find place values 32, 8, 4 and 1.'],
      {
        p: 'Explain how to convert the binary number 10110100 to decimal. Show each place value you add.',
        kp: [
          ['write place values 128 to 1', ['128, 64, 32, 16, 8, 4, 2, 1', 'place values', '128']],
          ['identify the 1 bits at 128, 32, 16 and 4', ['128', '32', '16', '4']],
          ['adds the values', ['128 + 32 + 16 + 4', '128 + 32 + 16 + 4 = 180', '180']],
          ['answer is 180', ['180']]
        ], min: 3,
        model: 'Write the place values 128, 64, 32, 16, 8, 4, 2, 1 under 10110100. The 1 bits are at 128, 32, 16 and 4. Add them: 128 + 32 + 16 + 4 = 180.',
        w: 'List the place values under the bits, pick the 1 bits and add them.',
        h: 'The 1 bits are in the 128, 32, 16 and 4 columns.'
      })
    ,
    L('hexadecimal-denary-conversions', '3.3.2', 'foundation',
      'Converting between hexadecimal and decimal',
      'Convert whole numbers 0 to 255 between hexadecimal and decimal using place values 16 and 1 and hex digits A-F.',
      'Hexadecimal is base 16, so the place values are 1, 16, 256, and so on. For two-digit hexadecimal numbers up to FF (255), the left digit is worth that many 16s and the right digit is worth that many 1s. Convert a hex digit letter to its value first: A=10, B=11, C=12, D=13, E=14, F=15. To convert decimal to hexadecimal, divide by 16 to get the first digit and use the remainder as the second digit. For example, 200 ÷ 16 = 12 remainder 8, so 200 = C8 in hex.',
      [
        'Convert hexadecimal 2F to decimal: 2 × 16 + 15 = 32 + 15 = 47.',
        'Convert decimal 200 to hexadecimal: 200 ÷ 16 = 12 remainder 8; 12 is C, so 200 = C8.',
        'Hex digits table:\n| Hex | 9 | A | B | C | D | E | F |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| Decimal | 9 | 10 | 11 | 12 | 13 | 14 | 15 |'
      ],
      [
        ['hexadecimal digit A', 'The hexadecimal digit with decimal value 10.'],
        ['hexadecimal digit F', 'The hexadecimal digit with decimal value 15, the largest single hex digit.'],
        ['place value in hex', 'Each position in hexadecimal is worth a power of 16: 1, 16, 256, ... .'],
        ['remainder', 'The amount left after dividing by 16, used as the right-hand hexadecimal digit.']
      ],
      [
        ['What decimal value does hex B represent?', '11;eleven', 'A=10, B=11.', 'One more than A.'],
        ['What is hex 10 in decimal?', '16', '1 × 16 + 0 = 16.', 'One sixteen.'],
        ['What is hex FF in decimal?', '255', '15 × 16 + 15 = 240 + 15 = 255.', 'Largest 2-digit hex value.'],
        ['What is the place value of the left digit in a 2-digit hex number?', '16;sixteen', 'The left digit is worth that many 16s.', 'Base 16.']
      ],
      [
        ['Convert hex 2F to decimal.', 47, '2 × 16 + 15 = 47.', 0, '47', '2 × 16 = 32, then add 15.'],
        ['Convert hex C8 to decimal.', 200, '12 × 16 + 8 = 192 + 8 = 200.', 0, '200', 'C = 12, so 12 × 16 + 8.']
      ],
      ['What is decimal 200 in hexadecimal?', ['C8', '8C', 'B8', 'D8'], 0, '200 ÷ 16 = 12 remainder 8; 12 is C, so the digits are C then 8.', 'Divide 200 by 16 and convert the remainder.'],
      {
        p: 'Explain how to convert hexadecimal 3A to decimal and show each step.',
        kp: [
          ['A represents 10', ['10', 'A = 10', 'a is 10']],
          ['left digit is multiplied by 16', ['3 × 16', '3 x 16', '48']],
          ['add the right digit', ['48 + 10', '58']],
          ['answer is 58', ['58']]
        ], min: 3,
        model: 'In hexadecimal 3A, A represents 10. The left digit is worth 3 × 16 = 48 and the right digit is worth 10. Add them: 48 + 10 = 58.',
        w: 'Convert A to 10, multiply the left digit by 16 and add the right digit.',
        h: '3 × 16 + 10 = 58.'
      })
    ,
    L('binary-hexadecimal-conversions', '3.3.2', 'core',
      'Converting between binary and hexadecimal',
      'Convert 8-bit binary numbers to hexadecimal and back by grouping bits into nibbles of four.',
      'Binary to hexadecimal is quick because each hexadecimal digit represents exactly 4 bits. Split the binary number into nibbles of 4 bits from right to left, padding with leading zeros if needed. Convert each nibble separately to its decimal value and then to one hex digit. For example, 1101 0011 splits into 1101 (13 = D) and 0011 (3), giving D3. To convert hexadecimal to binary, do the reverse: turn each hex digit into its 4-bit binary value and join them. Hex F = 1111, A = 1010, 5 = 0101, so FA5 = 1111 1010 0101.',
      [
        'Convert binary 1101 0011 to hex: nibble 1101 = 13 = D; nibble 0011 = 3. Answer D3.',
        'Convert hex B7 to binary: B = 11 = 1011; 7 = 0111. Answer 1011 0111.',
        'Nibble table:\n| Hex | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| Binary | 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 |'
      ],
      [
        ['nibble', 'A group of 4 bits that converts directly to one hexadecimal digit.'],
        ['pad with zeros', 'Adding leading zeros to make the number of bits a multiple of 4, without changing the value.'],
        ['hex digit', 'One character 0-9 or A-F in a hexadecimal number.'],
        ['grouping', 'Splitting binary bits into blocks of four from the right when converting to hexadecimal.']
      ],
      [
        ['How many bits are in each group when converting binary to hexadecimal?', '4;four', 'Each group of 4 bits (a nibble) converts to one hexadecimal digit.', 'One hex digit equals this many bits.'],
        ['What is binary 1111 in hexadecimal?', 'F', '1111 = 15 in decimal = F in hexadecimal.', 'The maximum 4-bit value.'],
        ['What is binary 1010 in hexadecimal?', 'A', '1010 = 10 decimal = A in hex.', 'Ten in hex is A.'],
        ['From which end do you group bits when converting binary to hex?', 'right;right-hand side;from the right', 'Group in fours from the right-hand end, padding the left with zeros if needed.', 'Start at the units end.']
      ],
      [
        ['Convert binary 11010011 to hexadecimal and give the decimal value of the first nibble (1101).', 13, '1101 = 8 + 4 + 1 = 13, which is D in hex.', 0, '13', '8 + 4 + 1 = 13.'],
        ['Convert hex B7 to binary and give the decimal value of the second nibble (7).', 7, 'Hex 7 converts to 0111, which has decimal value 7.', 0, '7', 'The right hex digit is 7.']
      ],
      ['What is binary 1011 0111 in hexadecimal?', ['B7', '7B', 'B3', '117'], 0, '1011 = 11 = B and 0111 = 7, so the hex number is B7.', 'Convert each nibble: 1011 is B and 0111 is 7.'],
      {
        p: 'Explain how to convert binary 1101 0011 to hexadecimal. Show the nibble values and the final answer.',
        kp: [
          ['split into two nibbles 1101 and 0011', ['1101', '0011', 'two nibbles', 'groups of 4']],
          ['1101 is 13 or D', ['1101 = 13', '13', 'D', '1101 is 13']],
          ['0011 is 3', ['0011 = 3', '3', '0011 is 3']],
          ['answer D3', ['D3', 'd3']]
        ], min: 3,
        model: 'Split the binary into nibbles: 1101 and 0011. 1101 = 8 + 4 + 1 = 13, which is D in hexadecimal. 0011 = 3, which is 3 in hexadecimal. Join the digits to get D3.',
        w: 'Convert each 4-bit group to its hex digit, then join them.',
        h: '1101 is 13 (D) and 0011 is 3.'
      })
    ,
    L('base-conversion-problem-solving', '3.3.2', 'core',
      'Base conversion problem solving',
      'Choose the right conversion method and solve multi-step problems mixing binary, decimal and hexadecimal.',
      'Exam questions often ask you to convert one value, add or compare values across bases, or check an answer by converting to a common base. Use decimal as a bridge when you need to compare binary and hexadecimal: convert both to decimal, compare, then convert the answer to the requested base. Remember 8 bits = 2 hex digits, and the maximum 8-bit value is 255 (FF). If a value has leading zeros, they do not change its value, so 0000 1010 = 1010 = 10. Show your working so a small slip in one column does not lose all the marks.',
      [
        'Which is larger: binary 1011 0010 or hex B8? 1011 0010 = 128 + 32 + 16 + 2 = 178. B8 = 11 × 16 + 8 = 184. So hex B8 is larger.',
        'What is binary 1111 1111 plus 1 in decimal? 1111 1111 = 255, so 255 + 1 = 256.',
        'Convert hex 4C to binary and decimal: 4C = 4 × 16 + 12 = 76 decimal; 0100 1100 in binary.'
      ],
      [
        ['common base', 'Converting values to the same number base to compare or combine them.'],
        ['leading zeros', 'Zeros at the left of a number that do not change its value, used to fill a fixed width.'],
        ['conversion', 'Changing a number from one base to another, such as binary to decimal.'],
        ['8-bit value', 'A binary number using 8 bits, ranging from 0000 0000 (0) to 1111 1111 (255).']
      ],
      [
        ['How many decimal values can an 8-bit binary number represent?', '256', '8 bits give 2^8 = 256 patterns, from 0 to 255.', '2 raised to the power 8.'],
        ['What is 0000 1010 in decimal?', '10;ten', 'The leading zeros do not change the value: 1010 = 8 + 2 = 10.', 'Ignore the leading zeros.'],
        ['Which is easier to compare directly with a byte: hex or binary?', 'hexadecimal;hex', 'Two hex digits represent one byte compactly, making comparison easier.', 'It uses two digits for a byte.'],
        ['What is hex 10 + 1 in decimal?', '17', 'Hex 10 = 16, plus 1 = 17.', 'Convert hex 10 first.']
      ],
      [
        ['Which is larger: binary 1000 0000 or hex 7F? Give the larger value in decimal.', 128, '1000 0000 = 128; 7F = 7 × 16 + 15 = 127. So 128 is larger.', 0, '128', 'Convert both: 128 versus 112 + 15 = 127.'],
        ['Convert hex 4C to decimal.', 76, '4 × 16 + 12 = 64 + 12 = 76.', 0, '76', 'C = 12, so 4 × 16 + 12.']
      ],
      ['Which value is the largest?', ['binary 1010 1010', 'hex AA', 'decimal 170', 'They are all equal'], 3, '1010 1010 = 128 + 32 + 8 + 2 = 170; hex AA = 10 × 16 + 10 = 170; decimal is 170. All equal.', 'Convert each to decimal.'],
      {
        p: 'Explain how you would compare binary 1011 0010 with hexadecimal B8, and state which is larger.',
        kp: [
          ['convert both to decimal or a common base', ['convert to decimal', 'convert both to decimal', 'common base', 'same base']],
          ['binary 1011 0010 is 178', ['178']],
          ['hex B8 is 184', ['184', '11 × 16 + 8', '11 x 16 + 8']],
          ['B8 is larger', ['B8 is larger', 'hex B8 is larger', 'hexadecimal B8 is larger']]
        ], min: 3,
        model: 'Convert both values to decimal. Binary 1011 0010 = 128 + 32 + 16 + 2 = 178. Hexadecimal B8 = 11 × 16 + 8 = 184. Since 184 > 178, hexadecimal B8 is larger.',
        w: 'Use decimal as a common base for both, then compare 178 and 184.',
        h: 'B = 11, so B8 = 11 × 16 + 8.'
      })
    ,
    L('bits-bytes-prefixes', '3.3.3', 'foundation',
      'Bits, bytes and decimal prefixes',
      'Know that a bit is 0 or 1, a byte is 8 bits, and use decimal prefixes kilo, mega, giga and tera.',
      'A bit is the fundamental unit of information and is either 0 or 1. A byte is a group of 8 bits. Larger quantities use decimal prefixes: 1 kilobyte (kB) = 1,000 bytes, 1 megabyte (MB) = 1,000 kB = 1,000,000 bytes, 1 gigabyte (GB) = 1,000 MB and 1 terabyte (TB) = 1,000 GB. In AQA 8525 these prefixes are powers of 10, not 1024. Remember the symbols: lowercase b can mean bit and uppercase B means byte, so 1 B = 8 b. When converting, multiply when going from a larger unit to a smaller unit, and divide when going the other way.',
      [
        'Convert 2 MB to bytes: 2 × 1,000 × 1,000 = 2,000,000 bytes.',
        'Convert 16,000,000 bits to MB: divide by 8 to get 2,000,000 bytes, then divide by 1,000,000 to get 2 MB.',
        'A 4 GB file is 4 × 1,000 MB = 4,000 MB, which fits on a 16 GB drive.'
      ],
      [
        ['bit', 'The fundamental unit of information, either 0 or 1; symbol b.'],
        ['byte', 'A group of 8 bits; symbol B.'],
        ['decimal prefix', 'A prefix based on powers of 10: kilo = 1,000, mega = 1,000,000, giga = 1,000,000,000.'],
        ['kilobyte', '1,000 bytes, written kB.']
      ],
      [
        ['How many bits are in one byte?', '8;eight', 'A byte is a group of 8 bits.', 'Group of 8.'],
        ['How many bytes are in 1 kB?', '1000;1,000', 'In AQA 8525, 1 kB = 1,000 bytes (decimal prefix).', 'Kilo means one thousand.'],
        ['How many MB are in 1 GB?', '1000;1,000', 'Giga means 1,000 times mega, so 1 GB = 1,000 MB.', 'Giga is 1,000 times mega.'],
        ['Which is larger: 1 MB or 1 GB?', '1 GB;GB;gigabyte', '1 GB = 1,000 MB, so 1 GB is larger.', 'Giga comes after mega.']
      ],
      [
        ['How many bytes are in 3 kB?', 3000, '3 × 1,000 = 3,000 bytes.', 0, '3000', 'Multiply by 1,000.'],
        ['How many bits are in 4 bytes?', 32, '4 × 8 = 32 bits.', 0, '32', 'Each byte has 8 bits.']
      ],
      ['Which is the largest amount of data?', ['1 GB', '1,000 MB', '1 TB', '1,000 kB'], 2, '1 TB = 1,000 GB, which is larger than 1 GB = 1,000 MB and 1,000 kB = 1 MB.', 'Compare the prefixes: TB > GB > MB > kB.'],
      {
        p: 'Explain the difference between a bit and a byte, and state how many bytes are in 2 kB.',
        kp: [
          ['bit is a single 0 or 1', ['single 0 or 1', '0 or 1', 'binary digit', 'one binary digit']],
          ['byte is 8 bits', ['8 bits', 'eight bits', 'group of 8']],
          ['2 kB equals 2,000 bytes', ['2000', '2,000', '2 × 1000', '2 x 1000']]
        ], min: 2,
        model: 'A bit is a single binary digit, either 0 or 1. A byte is a group of 8 bits. Since 1 kB = 1,000 bytes, 2 kB = 2 × 1,000 = 2,000 bytes.',
        w: 'Define bit and byte, then multiply by 1,000 for kB.',
        h: '1 kB = 1,000 bytes, so 2 kB = 2,000 bytes.'
      })
    ,
    L('comparing-file-units', '3.3.3', 'core',
      'Converting and comparing file sizes with units',
      'Convert between bits, bytes, kB, MB, GB and TB, and compare file sizes in different units.',
      'To compare or convert file sizes, use the relationships 1 byte = 8 bits and decimal prefixes of 1,000. Going from a larger unit to a smaller unit multiplies: kB × 1,000 = bytes, MB × 1,000 = kB, GB × 1,000 = MB, TB × 1,000 = GB. Going from smaller to larger divides. Always convert both quantities to the same unit before comparing. A common exam question is converting bits to megabytes: divide by 8 to get bytes, then divide by 1,000,000. Check your answer is sensible: 16 million bits is about 2 MB, not 16 MB, because there are 8 bits in a byte.',
      [
        'Convert 16,000,000 bits to MB: 16,000,000 / 8 = 2,000,000 bytes; 2,000,000 / 1,000,000 = 2 MB.',
        'Which is larger: 1,500 kB or 1.4 MB? 1,500 kB = 1.5 MB, so 1,500 kB is larger than 1.4 MB.',
        'Convert 2.5 GB to MB: 2.5 × 1,000 = 2,500 MB.'
      ],
      [
        ['unit conversion', 'Changing a measurement from one unit to another using a multiplier, such as 1 MB = 1,000 kB.'],
        ['multiply', 'The operation used when converting from a larger unit to a smaller one.'],
        ['divide', 'The operation used when converting from a smaller unit to a larger one or from bits to bytes.'],
        ['MB', 'One million bytes (1,000 kB), used for file and storage sizes.']
      ],
      [
        ['How many bits are in 1 byte?', '8;eight', '1 byte = 8 bits, so divide bits by 8 to get bytes.', 'It is eight bits.'],
        ['To convert bytes to MB, what do you divide by?', '1000000;1,000,000;one million', '1 MB = 1,000,000 bytes, so divide by 1,000,000.', 'Mega means one million.'],
        ['When converting from MB to kB, do you multiply or divide?', 'multiply', 'MB is larger than kB, so multiply by 1,000 to get kB.', 'Going down a unit means multiply.'],
        ['Which is bigger: 500 kB or 0.6 MB?', '0.6 MB;0.6MB', '0.6 MB = 600 kB, which is bigger than 500 kB.', 'Convert both to kB.']
      ],
      [
        ['Convert 16,000,000 bits to MB.', 2, 'Divide by 8 for bytes: 2,000,000 bytes; divide by 1,000,000 for MB: 2 MB.', 0, '2', 'Divide by 8, then by 1,000,000.'],
        ['How many kB are in 3.5 MB?', 3500, '3.5 × 1,000 = 3,500 kB.', 0, '3500', 'Multiply by 1,000.']
      ],
      ['Which is the largest?', ['0.5 GB', '400 MB', '500,000 kB', '0.3 TB'], 3, 'Convert to MB: 0.5 GB = 500 MB; 400 MB; 500,000 kB = 500 MB; 0.3 TB = 300 GB = 300,000 MB. So 0.3 TB is largest.', 'Convert each to MB: 0.3 TB = 300 GB.'],
      {
        p: 'Explain how to convert 16,000,000 bits into megabytes. Show your working and give the answer.',
        kp: [
          ['divide by 8 to convert bits to bytes', ['divide by 8', 'bits to bytes', '/ 8']],
          ['2,000,000 bytes', ['2,000,000 bytes', '2000000 bytes', '2 million bytes', '2000000']],
          ['divide by 1,000,000 to convert bytes to MB', ['divide by 1,000,000', 'divide by 1000000', '÷ 1,000,000', '/ 1,000,000']],
          ['answer is 2 MB', ['2 MB', '2 megabytes', '2']]
        ], min: 3,
        model: 'First divide by 8 to change bits into bytes: 16,000,000 / 8 = 2,000,000 bytes. Then divide by 1,000,000 to change bytes into megabytes: 2,000,000 / 1,000,000 = 2 MB.',
        w: 'There are 8 bits in a byte and 1,000,000 bytes in an MB.',
        h: 'Divide 16,000,000 by 8, then divide the result by 1,000,000.'
      })
    ,
    L('binary-addition', '3.3.4', 'core',
      'Binary addition',
      'Add up to three 8-bit binary numbers, handling carries correctly.',
      'Binary addition works like decimal column addition, but only digits 0 and 1 exist. For each column, add the bits plus any carry: 0+0=0, 0+1=1, 1+0=1, 1+1=10 (write 0, carry 1), and 1+1+1=11 (write 1, carry 1). AQA requires adding up to three binary numbers with at most 8 bits each, and the result fits in 8 bits without carrying beyond the eighth bit. Work from the rightmost column to the left, writing any carry above the next column. Check your answer by converting the numbers and result to decimal.',
      [
        'Add 0010 1101 (45) and 0001 0110 (22): right column 1+0=1; next 0+1=1; next 1+1=10 write 0 carry 1; continue: result 0100 0011 = 67.',
        'Column example 1 + 1:\n| Carry |   | 1 |\n| --- | --- | --- |\n| First | 0 | 1 |\n| Second | 0 | 1 |\n| Result | 1 | 0 |',
        'Adding three values 1 + 1 + 1 in a column gives 11 in binary: write 1 and carry 1.',
        'Check: 1010 (10) + 0110 (6) = 1 0000 (16); 10 + 6 = 16.'
      ],
      [
        ['binary addition', 'Adding binary numbers column by column with carries, following 1 + 1 = 10.'],
        ['carry', 'A 1 moved to the next column to the left when a column total is 2 or 3 in binary addition.'],
        ['sum', 'The result of adding numbers.'],
        ['column addition', 'Adding numbers by lining up matching place-value columns from the right.']
      ],
      [
        ['What is 1 + 1 in binary?', '10', '1 + 1 = 2, which is 10 in binary: write 0 and carry 1.', 'Write 0 and carry 1.'],
        ['What is 1 + 1 + 1 in binary?', '11', 'Three ones total 3, which is 11 in binary: write 1 and carry 1.', 'Write 1 and carry 1.'],
        ['From which column do you start binary addition?', 'right;rightmost;the rightmost column', 'Start at the rightmost 1s column and move left with carries.', 'Start at the units column.'],
        ['What is the maximum length of an answer in AQA 8-bit binary addition?', '8 bits;8;eight bits', 'Answers are a maximum of 8 bits and do not carry beyond the 8th bit.', 'No carry past the eighth bit.']
      ],
      [
        ['What is binary 1010 + 0110 in decimal?', 16, '1010 = 10 and 0110 = 6; 10 + 6 = 16.', 0, '16', 'Convert both to decimal and add.'],
        ['What is binary 1111 + 0001 in decimal?', 16, '1111 = 15 and 0001 = 1; 15 + 1 = 16.', 0, '16', 'All four low bits carry into a new bit.']
      ],
      ['What is binary 0101 + 0011?', ['0110', '1000', '1001', '1010'], 1, '5 + 3 = 8, and 8 is 1000 in binary.', 'Convert to decimal: 5 + 3 = 8 = 1000.'],
      {
        p: 'Explain how to add binary 1011 and 0111 column by column, including what happens when a column adds to 2 or 3.',
        kp: [
          ['start from the right column', ['rightmost', 'right to left', 'right-hand', '1s column']],
          ['1 + 1 = 10, write 0 carry 1', ['1 + 1 = 10', 'write 0 and carry 1', 'carry 1', '10']],
          ['1 + 1 + 1 = 11, write 1 carry 1', ['1 + 1 + 1 = 11', 'write 1 and carry 1', 'three ones', '11']],
          ['answer 10010 or decimal 18', ['10010', '18']]
        ], min: 3,
        model: 'Start from the rightmost column and add each column with any carry. 1 + 1 = 10, so write 0 and carry 1. Where 1 + 1 + 1 = 11, write 1 and carry 1. For 1011 (11) + 0111 (7) the result is 10010 (18).',
        w: 'Work right to left; each pair of 1s makes 10 (write 0, carry 1), and three 1s make 11 (write 1, carry 1).',
        h: 'Check in decimal: 11 + 7 = 18, which is 10010 in binary.',
        r: 'Add from the right column leftwards. 1 + 1 = 10 (write 0, carry 1); 1 + 1 + 1 = 11 (write 1, carry 1). Check the sum in decimal.'
      }, { rich: true,
        analogy: 'Binary addition is like decimal column addition with only two digit symbols. Whenever two 1s land in the same column they make a pair, so you write 0 and send a carry of 1 to the next column, just like 5 + 5 = 10 in decimal sends a carry.',
        formal: 'Step 1: line up the binary numbers by their rightmost bit. Step 2: start at the rightmost column. Step 3: add the bits in the column plus any carry from the right: 0 or 1 is written directly; 2 gives 0 carry 1; 3 gives 1 carry 1. Step 4: move left and repeat. Step 5: write the final carry if present and check by converting both numbers and the answer to decimal.',
        faded: {
          prompt: 'Complete the last step: add binary 0110 and 0011. The sum in decimal is 6 + 3 = 9. What is 9 in 4-bit binary?',
          steps: ['0110 is 6 in decimal.', '0011 is 3 in decimal.', '6 + 3 = 9.', 'Convert 9 to 4-bit binary: 8 + 1, so which bits are 1?'],
          answer: '1001', accept: ['1001', '1001 '],
          hint: '9 = 8 + 1, so the 8 and 1 columns are 1.',
          why: '9 = 8 + 1, so 4-bit binary is 1001.'
        },
        misconception: 'cs-binary-add',
        reteach: 'Add from the rightmost column. 1 + 1 = 10, so write 0 and carry 1; 1 + 1 + 1 = 11, so write 1 and carry 1. Check by adding the decimal values and converting back.',
        teachBack: [
          'Binary addition lines up columns and works from right to left.',
          '1 + 1 gives 10: write 0 and carry 1 to the next column.',
          '1 + 1 + 1 gives 11: write 1 and carry 1.',
          'Check an 8-bit sum by converting the numbers and result to decimal.'
        ]
      })
    ,
    L('binary-shifts', '3.3.4', 'core',
      'Logical binary shifts',
      'Apply logical left and right shifts to 8-bit binary numbers and state what happens to the bits.',
      'A logical binary shift moves every bit a fixed number of places left or right within the 8-bit register. A left shift by 1 moves each bit one place to the left; the leftmost bit is lost and a 0 fills the rightmost position. A right shift by 1 moves each bit one place to the right; the rightmost bit is lost and a 0 fills the leftmost position. AQA requires only logical shifts on a maximum of 8 bits and no fractional representations. Shifting left by n places multiplies the value by 2^n if no 1 bits are lost; shifting right by n places divides by 2^n and discards the remainder if bits fall off the right.',
      [
        'Left shift 0001 0110 by 1: bits move left, leftmost 0 is lost, 0 fills the right → 0010 1100 (22 becomes 44).',
        'Right shift 0010 1100 by 2: move two places right and fill left with zeros → 0000 1011 (44 becomes 11).',
        'Left shift 1000 0001 by 1 drops the leading 1 and fills right with 0 → 0000 0010, not 258, because the 8-bit register loses the top bit.'
      ],
      [
        ['logical shift', 'Moving all bits of a binary number left or right and filling the empty positions with 0.'],
        ['left shift', 'A shift that moves bits towards the most significant bit (left), losing the leftmost bit and filling the right with 0.'],
        ['right shift', 'A shift that moves bits towards the least significant bit (right), losing the rightmost bit and filling the left with 0.'],
        ['register', 'A small fixed-width storage location in a processor; AQA shifts use up to 8 bits.']
      ],
      [
        ['What bit fills the empty position in a logical shift?', '0;zero', 'Logical shifts always fill empty positions with 0.', 'It is a zero, not a sign bit.'],
        ['Which bit is lost in a left shift by 1?', 'the leftmost bit;leftmost;most significant', 'All bits move left, so the leftmost bit falls out of the 8-bit register.', 'The bit at the far left.'],
        ['Which bit is lost in a right shift by 1?', 'the rightmost bit;rightmost;least significant', 'All bits move right, so the rightmost bit falls out.', 'The bit at the far right.'],
        ['What happens to an 8-bit number if all bits are shifted left once and no 1 is lost?', 'it doubles;multiplied by 2;×2', 'Shifting left one place doubles the value because each bit moves to a place worth twice as much.', 'Think multiplication by 2.']
      ],
      [
        ['Left shift 0000 0110 by 1. Give the result in decimal.', 12, '0000 0110 is 6; left shift gives 0000 1100, which is 12.', 0, '12', 'Double 6.'],
        ['Right shift 0010 0000 by 2. Give the result in decimal.', 8, '0010 0000 is 32; right shift by 2 divides by 4: 32 / 4 = 8 (0000 1000).', 0, '8', 'Divide 32 by 2 twice.']
      ],
      ['What is 0001 0011 left-shifted by 2 places (8-bit)?', ['0100 1100', '0000 0100', '0100 1101', '0010 0110'], 0, 'Shift each bit two places left and fill right with 0s: 0001 0011 → 0100 1100 (19 becomes 76).', 'Move bits left two places, filling zeros on the right.'],
      {
        p: 'Describe what happens to the bits of an 8-bit binary number in a logical left shift by 1 and a logical right shift by 1.',
        kp: [
          ['left shift moves bits left, loses leftmost bit, fills right with 0', ['moves left', 'leftmost bit is lost', 'fills right with 0', 'leftmost']],
          ['right shift moves bits right, loses rightmost bit, fills left with 0', ['moves right', 'rightmost bit is lost', 'fills left with 0', 'rightmost']],
          ['left shift multiplies by 2 if no bit lost', ['multiplies by 2', 'doubles', '×2']],
          ['right shift divides by 2 if no bit lost', ['divides by 2', 'halves', '÷2']]
        ], min: 3,
        model: 'In a logical left shift by 1, every bit moves one place left, the leftmost bit is lost and a 0 fills the rightmost position, which multiplies the value by 2 if no bit is lost. In a logical right shift by 1, every bit moves one place right, the rightmost bit is lost and a 0 fills the leftmost position, which divides the value by 2 if no bit is lost.',
        w: 'For each shift say which way bits move, which bit is lost, what fills the gap and the effect on value.',
        h: 'Left: move left, lose leftmost, fill right with 0, double. Right: move right, lose rightmost, fill left with 0, halve.'
      })
    ,
    L('binary-shift-multiply-divide', '3.3.4', 'core',
      'Using binary shifts to multiply and divide',
      'Use left and right shifts by several places to multiply and divide by powers of 2, and explain when bits are lost.',
      'Binary shifts are a fast way for a processor to multiply or divide by powers of 2. A left shift by n places multiplies the number by 2^n: shift left 1 = ×2, shift left 2 = ×4, shift left 3 = ×8. A right shift by n places divides by 2^n, discarding any remainder when bits fall off the right: shift right 1 = ÷2, shift right 2 = ÷4. The processor can do this without a full multiplication or division instruction. However, an 8-bit register has a limit: if a left shift pushes a 1 out of the left side, that value is lost and the result is not mathematically exact. Similarly a right shift loses the fractional part.',
      [
        'Multiply 12 by 4 using an 8-bit left shift: 12 = 0000 1100; shift left 2 → 0011 0000 = 48.',
        'Divide 40 by 8 using an 8-bit right shift: 40 = 0010 1000; shift right 3 → 0000 0101 = 5.',
        'Overflow example: 1000 0000 (128) left shifted by 1 gives 0000 0000 because the 1 falls out of the 8-bit register.'
      ],
      [
        ['power of 2', 'A number such as 2, 4, 8, 16; multiplying or dividing by a power of 2 can be done with shifts.'],
        ['overflow', 'When a bit is shifted out of the register and the value is lost.'],
        ['left shift', 'Moving bits left; multiplies by 2 for each place shifted.'],
        ['right shift', 'Moving bits right; divides by 2 for each place shifted, discarding remainder.']
      ],
      [
        ['Which shift multiplies a binary number by 4?', 'left shift by 2;left shift 2 places;shift left 2', 'Each left shift multiplies by 2, so shifting left 2 multiplies by 4.', 'Left shifts multiply.'],
        ['Which shift divides a binary number by 8?', 'right shift by 3;right shift 3 places;shift right 3', 'Each right shift divides by 2, so shifting right 3 divides by 8.', 'Right shifts divide.'],
        ['What happens if a left shift pushes a 1 out of an 8-bit register?', 'the bit is lost;overflow;value lost', 'Bits shifted beyond 8 bits are lost, so the result may no longer be mathematically exact.', 'Overflow loses the bit.'],
        ['What happens to a remainder when right shifting an odd number by 1?', 'it is discarded;lost;truncated', 'The rightmost 1 falls off the register, so the remainder is discarded (integer division).', 'The bit is lost.']
      ],
      [
        ['Use a left shift by 2 to multiply 9 by 4.', 36, '9 × 4 = 36.', 0, '36', 'Double twice: 9 → 18 → 36.'],
        ['Use a right shift by 2 to divide 30 by 4 (give the whole-number result).', 7, '30 ÷ 2 = 15, ÷ 2 = 7 (remainder 2 discarded), so the result is 7.', 0, '7', 'Halve twice, discarding the remainder at the end.']
      ],
      ['What is 0010 0100 left-shifted by 1 place in decimal?', ['18', '72', '36', '48'], 1, '0010 0100 = 36; left shift by 1 doubles it to 72 (0100 1000).', 'Double 36.'],
      {
        p: 'Explain how binary shifts can be used to multiply and divide a number by powers of 2. Give one example of each and one limitation.',
        kp: [
          ['left shift by n multiplies by 2^n', ['left shift', 'multiplies by 2', '× 2', 'times by 2', 'doubles']],
          ['right shift by n divides by 2^n', ['right shift', 'divides by 2', '÷ 2', 'halves']],
          ['example such as shifting left 2 multiplies by 4', ['shift left 2', 'left 2', 'multiplies by 4', '× 4', 'shifting right 3 divides by 8']],
          ['limitation: bits can be lost/overflow or remainder discarded', ['lost', 'overflow', 'discarded', 'remainder', '8-bit limit', 'only 8 bits']]
        ], min: 3,
        model: 'A left shift by n places multiplies the number by 2^n, so a left shift by 2 multiplies by 4. A right shift by n places divides by 2^n, discarding any remainder, so a right shift by 3 divides by 8. A limitation is that bits shifted out of an 8-bit register are lost, so overflow can give a wrong result.',
        w: 'Link shifts to powers of 2 and mention lost bits or discarded remainders.',
        h: 'Left shift ×2 per place; right shift ÷2 per place; bits fall off the ends.'
      })
  ];
});
