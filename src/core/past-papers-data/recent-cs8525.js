/*
 * Round 24 real recent past-paper questions for AQA GCSE Computer Science 8525.
 * Sources: official AQA 8525/2 June 2024 and June 2025, 8525/1B June 2024 and
 * June 2025, and 8525/2 June 2023 question papers and mark schemes. Every
 * prompt was copied from the question paper PDF; mark-scheme points come from
 * the official mark scheme PDF. PDFs were downloaded and checked before use.
 */
'use strict';

const ALG = ['cs8525-algorithm-decomposition-abstraction', 'cs8525-pseudocode-aqa', 'cs8525-flowcharts-shapes', 'cs8525-inputs-processing-outputs', 'cs8525-trace-tables-purpose', 'cs8525-simple-algorithms-purpose', 'cs8525-algorithm-efficiency', 'cs8525-comparing-algorithms', 'cs8525-linear-search', 'cs8525-binary-search', 'cs8525-compare-linear-binary-search', 'cs8525-bubble-sort', 'cs8525-merge-sort', 'cs8525-compare-bubble-merge-sort', 'cs8525-sorting-trace-pseudocode'];
const PROG = ['cs8525-data-types', 'cs8525-variables-identifiers-constants', 'cs8525-type-conversion-casting', 'cs8525-sequence-assignment', 'cs8525-selection-if-else', 'cs8525-definite-iteration-for', 'cs8525-indefinite-iteration-while-repeat', 'cs8525-nested-selection-iteration', 'cs8525-arithmetic-operators', 'cs8525-integer-division-mod', 'cs8525-relational-operators', 'cs8525-boolean-operators-conditions', 'cs8525-arrays-1d', 'cs8525-arrays-2d', 'cs8525-records-structs', 'cs8525-console-input-output', 'cs8525-string-length-position-substring', 'cs8525-string-concatenation-char-codes', 'cs8525-string-conversions', 'cs8525-random-numbers', 'cs8525-subroutines-procedures-functions', 'cs8525-parameters-arguments', 'cs8525-return-values', 'cs8525-local-variables-scope', 'cs8525-structured-programming-design', 'cs8525-validation-routines', 'cs8525-authentication-routines', 'cs8525-testing-test-data', 'cs8525-syntax-logic-errors-debugging', 'cs8525-robust-secure-programming'];
const DATA = ['cs8525-number-bases-binary-hex', 'cs8525-why-hexadecimal-bit-patterns', 'cs8525-binary-denary-conversions', 'cs8525-hexadecimal-denary-conversions', 'cs8525-binary-hexadecimal-conversions', 'cs8525-base-conversion-problem-solving', 'cs8525-bits-bytes-prefixes', 'cs8525-comparing-file-units', 'cs8525-binary-addition', 'cs8525-binary-shifts', 'cs8525-binary-shift-multiply-divide', 'cs8525-character-sets-ascii', 'cs8525-ascii-character-code-patterns', 'cs8525-unicode-advances', 'cs8525-pixels-bitmaps', 'cs8525-image-size-colour-depth', 'cs8525-bitmap-file-size-calculations', 'cs8525-bitmap-binary-conversion', 'cs8525-analogue-digital-sound', 'cs8525-sampling-rate-resolution', 'cs8525-sound-file-size-calculations', 'cs8525-data-compression-purpose', 'cs8525-huffman-trees-codes', 'cs8525-huffman-bit-calculations', 'cs8525-run-length-encoding'];
const SYSTEMS = ['cs8525-hardware-software', 'cs8525-logic-gates-not-and-or', 'cs8525-xor-gate-truth-table', 'cs8525-combined-logic-circuits', 'cs8525-boolean-expressions-circuits', 'cs8525-truth-tables-three-inputs', 'cs8525-system-application-software', 'cs8525-operating-system-functions', 'cs8525-utility-programs', 'cs8525-high-low-level-languages', 'cs8525-machine-code-assembly', 'cs8525-compilers-interpreters-assemblers', 'cs8525-choosing-translator', 'cs8525-cpu-components', 'cs8525-fetch-execute-cycle', 'cs8525-cpu-performance-clock-cores-cache', 'cs8525-ram-rom-cache-registers', 'cs8525-main-memory-secondary-storage', 'cs8525-solid-state-magnetic-storage', 'cs8525-cloud-storage', 'cs8525-embedded-systems'];
const NETWORKS = ['cs8525-network-definition-advantages', 'cs8525-pan-lan-wan', 'cs8525-wired-wireless-cables', 'cs8525-network-protocols-intro', 'cs8525-http-https-tcp-ip-imap', 'cs8525-network-security-methods', 'cs8525-tcp-ip-model', 'cs8525-packets-network-exam-practice'];
const CYBER = ['cs8525-cyber-security-fundamentals', 'cs8525-social-engineering-phishing', 'cs8525-blagging-shouldering', 'cs8525-malware-virus-trojan-spyware', 'cs8525-malware-protection', 'cs8525-other-cyber-threats', 'cs8525-pharming-removable-media', 'cs8525-penetration-testing', 'cs8525-security-biometrics-passwords', 'cs8525-security-captcha-email-updates', 'cs8525-layered-security-exam-practice'];
const SQL = ['cs8525-databases-relational-concepts', 'cs8525-tables-records-fields-types', 'cs8525-primary-foreign-keys', 'cs8525-redundancy-inconsistency', 'cs8525-sql-select-from-where', 'cs8525-sql-order-by', 'cs8525-sql-two-table-queries', 'cs8525-sql-insert', 'cs8525-sql-update', 'cs8525-sql-delete'];
const ETHICS = ['cs8525-ethical-impacts-digital-technology', 'cs8525-legal-framework-data-protection', 'cs8525-computer-misuse-copyright', 'cs8525-privacy-vs-security', 'cs8525-mobile-wearable-implantable', 'cs8525-autonomous-vehicles', 'cs8525-cloud-wireless-ethics-environment', 'cs8525-environmental-impacts-e-waste'];

function kp(label, any) { return { label: label, any: any }; }
function W(id, base, ref, prompt, examMarks, keyPoints, model, why, reteach, topics, lessonIds, marksNote) {
  const marks = keyPoints.length;
  return Object.assign({}, base, {
    id: id, subject: 'computer-science', questionRef: ref, prompt: prompt,
    marks: marks, examMarks: examMarks || marks,
    marksNote: marksNote || (examMarks && examMarks !== marks ? 'Marked on ' + marks + ' key points from the published mark scheme; the full exam question is worth ' + examMarks + ' marks and is marked by level.' : ''),
    questionType: 'written', keyPoints: keyPoints, minPoints: marks,
    model: model, why: why, reteach: reteach, topics: topics, lessonIds: lessonIds
  });
}

const P24P2 = {
  board: 'AQA', code: '8525', paperCode: '8525/2', session: 'Jun 2024', year: 2024,
  paperTitle: 'AQA GCSE Computer Science, Paper 2 Computing concepts (8525/2), June 2024',
  url: 'https://www.aqa.org.uk/files/sample-papers-and-mark-schemes.2024.June.AQA-85252-QP-JUN24_PDF/a9703e569c09f625738372f526c90dae7454af91.pdf',
  markSchemeUrl: 'https://www.aqa.org.uk/files/sample-papers-and-mark-schemes.2024.June.AQA-85252-MS-JUN24_PDF/65d8c4e457c40eb2412bd7b8b4d5af3676542c1f.pdf'
};
const P25P2 = {
  board: 'AQA', code: '8525', paperCode: '8525/2', session: 'Jun 2025', year: 2025,
  paperTitle: 'AQA GCSE Computer Science, Paper 2 Computing concepts (8525/2), June 2025',
  url: 'https://www.aqa.org.uk/files/daa321b9-5341-4451-bf85-45daa3246979/19cf14ec3ae2a621a92bc60083d50c28d8f70a95.pdf',
  markSchemeUrl: 'https://www.aqa.org.uk/files/cRIpdimsSKiybuSFvQ2KT0/d1d1873b506156a3c8c9d8e3690de08a27c1d812.pdf'
};
const P24P1B = {
  board: 'AQA', code: '8525', paperCode: '8525/1B', session: 'Jun 2024', year: 2024,
  paperTitle: 'AQA GCSE Computer Science, Paper 1 Computational thinking and programming skills - Python (8525/1B), June 2024',
  url: 'https://www.aqa.org.uk/files/sample-papers-and-mark-schemes.2024.June.AQA-85251B-QP-JUN24_PDF/913d712ed4e9707c12841a89f484ddfa43383702.pdf',
  markSchemeUrl: 'https://www.aqa.org.uk/files/sample-papers-and-mark-schemes.2024.June.AQA-85251-MS-JUN24_PDF/d1b4a2c8d977091e68ff31e84d2d3028140e977f.pdf'
};
const P25P1B = {
  board: 'AQA', code: '8525', paperCode: '8525/1B', session: 'Jun 2025', year: 2025,
  paperTitle: 'AQA GCSE Computer Science, Paper 1 Computational thinking and programming skills - Python (8525/1B), June 2025',
  url: 'https://www.aqa.org.uk/files/2vT3LmcUzNO62qpl9J6SDB/d5a1bd4a1e4a206710d017ef563cfecba3038d22.pdf',
  markSchemeUrl: 'https://www.aqa.org.uk/files/cRIpdimsSKiybuSFvQ256Y/8423d8fb627ea22a22cf6ee62644bd633375472f.pdf'
};
const P23P2 = {
  board: 'AQA', code: '8525', paperCode: '8525/2', session: 'Jun 2023', year: 2023,
  paperTitle: 'AQA GCSE Computer Science, Paper 2 Computing concepts (8525/2), June 2023',
  url: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-85252-QP-JUN23.PDF',
  markSchemeUrl: 'https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-85252-MS-JUN23.PDF'
};

module.exports = {
  questions: [
    /* ---------------- Fundamentals of algorithms (8525 3.1) ---------------- */
    W('cs8525-r24-24p1-q4-1', P24P1B, 'Q4.1',
      'Define the term abstraction. (1 mark)', 1,
      [kp('Removing unnecessary detail/information from the problem so only the important parts remain', ['removing unnecessary', 'unnecessary detail', 'unnecessary information', 'ignore irrelevant', 'removing irrelevant', 'important details only', 'focus on important', 'simplifying the problem'])],
      'Abstraction means removing unnecessary detail or information from a problem so that only the important parts are kept.',
      'AQA mark scheme: removing unnecessary detail/information/data from the problem/task. References to code or programs are rejected.',
      'Think of a map: it leaves out things you do not need and keeps only the details needed for the task.',
      ['algorithms', 'abstraction', 'decomposition', 'computational thinking'], ALG),
    W('cs8525-r24-24p1-q4-2', P24P1B, 'Q4.2',
      'State the name for the process of breaking a problem down into sub-problems. (1 mark)', 1,
      [kp('Decomposition', ['decomposition', 'decompose', 'decomposing'])],
      'Decomposition is the process of breaking a problem down into smaller sub-problems.',
      'AQA mark scheme: Decomposition. Minor spelling errors are ignored.',
      'The word starts with de- and means breaking a big problem into smaller parts.',
      ['algorithms', 'decomposition', 'computational thinking'], ALG),
    W('cs8525-r24-25p1-q6-3', P25P1B, 'Q6.3',
      'A series of numbers is to be sorted into ascending order. State one advantage and one disadvantage of a bubble sort compared to a merge sort. (2 marks)', 2,
      [kp('Advantage: bubble sort is simpler to code / uses fewer lines of code / is quicker for small lists / uses less memory', ['simpler', 'easier to code', 'fewer lines', 'less code', 'quicker for small', 'small lists', 'small arrays', 'less memory', 'one additional memory']),
       kp('Disadvantage: bubble sort is slower / less efficient than merge sort for large lists or arrays', ['slower', 'less efficient', 'not as quick', 'large lists', 'large arrays', 'many comparisons'])],
      'Advantage: bubble sort is simpler to code and can be quicker for small lists, and it needs less extra memory. Disadvantage: bubble sort is slower and less efficient than merge sort on large lists or arrays.',
      'AQA mark scheme: advantage from simpler to code/fewer lines/quicker for small lists or arrays/less memory; disadvantage from slower for large lists/less efficient.',
      'Compare the two sorts on a small list and on a very large list: which is easier to write and which is faster?',
      ['algorithms', 'sorting', 'bubble sort', 'merge sort', 'efficiency'], ALG),
    W('cs8525-r24-25p1-q6-4', P25P1B, 'Q6.4',
      'A programmer has an array of 2500 numbers, stored in ascending order. The programmer needs to write a program to search for a value in the array. Explain why a binary search is better than a linear search for this array. (2 marks)', 2,
      [kp('A binary search is more efficient / takes less time on average because it halves the number of values to search each time (at most about 12 comparisons)', ['more efficient', 'less time', 'fewer comparisons', 'halves', 'half the', '12 searches', '12 comparisons', 'binary search is faster']),
       kp('A linear search may have to check all 2500 elements one by one, so it is slower on average', ['check all', 'all 2500', 'one by one', 'linear search is slower', 'linear search less efficient', 'may need to check every'])],
      'A binary search repeatedly halves the sorted array, so it needs far fewer comparisons (at most about 12 for 2500 values). A linear search may have to check all 2500 values one by one.',
      'AQA mark scheme: binary search is more efficient/takes less time; linear search may check all 2500 elements; fewer comparisons because binary search halves the number of values each time.',
      'The array is already sorted. Each comparison in a binary search throws away half of what is left; a linear search throws away only one item.',
      ['algorithms', 'searching', 'binary search', 'linear search', 'efficiency'], ALG),

    /* ---------------- Programming (8525 3.2) ---------------- */
    W('cs8525-r24-25p1-q1-3', P25P1B, 'Q1.3',
      'Figure 1 shows a program written in Python.\n\n1  # Python program\n2  a = 1\n3  b = 1\n4  c = 5\n5  while b < c:\n6      a = a + a\n7      b = b + 1\n8      print(a)\n\nState the relational operator used in the program in Figure 1. (1 mark)', 1,
      [kp('The less-than operator, <', ['<', 'less than'])],
      'The relational operator is < (less than), used in the condition while b < c.',
      'AQA mark scheme: < or less than. The equals sign alone is rejected.',
      'Look inside the while condition for the symbol that compares b with c.',
      ['programming', 'relational operators', 'conditions', 'loops'], PROG),
    W('cs8525-r24-25p1-q5-1', P25P1B, 'Q5.1',
      'An integer data type is used in the program in Figure 5.\n\nDescribe what is meant by a data type. (1 mark)', 1,
      [kp('A data type specifies the type of value or data a variable can store, or the operations that can be performed on that value', ['type of value', 'type of data', 'kind of value', 'kind of data', 'what type of data', 'what kind of data', 'operations that can be performed', 'operations that can be done'])],
      'A data type says what kind of value a variable can hold (for example integer, real, string or Boolean) and which operations can be used on it.',
      'AQA mark scheme: specifies the type of value/data a variable stores/has, or defines the type of operations that can be performed on a value. Information in place of data is rejected.',
      'Ask: what kind of value is stored, and what can you do with it?',
      ['programming', 'data types', 'variables'], PROG),
    W('cs8525-r24-25p1-q7-1', P25P1B, 'Q7.1',
      'Figure 7 shows a subroutine written in pseudo-code.\n\nSUBROUTINE testSub(number)\n    OUTPUT number\n    x <- number MOD 2\n    OUTPUT x\n    IF x = 0 THEN RETURN True ELSE RETURN False ENDIF\nENDSUBROUTINE\n\nDescribe the purpose of the subroutine in Figure 7. (1 mark)', 1,
      [kp('To determine whether a number is odd or even (a multiple of 2) and return True if even and False if odd', ['odd or even', 'even or odd', 'multiple of 2', 'multiple of two', 'returns true if even', 'return true if even', 'returns true if the number is even', 'return false if odd', 'remainder is 0', 'remainder is 1', 'checks if a number is even'])],
      'testSub finds number MOD 2. If the remainder is 0 the number is even and it returns True; otherwise it returns False.',
      'AQA mark scheme: to determine if a number/x is odd or even, or a multiple of 2; to return True if even and False if odd (or equivalent).',
      'What does MOD 2 tell you about a whole number, and what do True and False mean here?',
      ['programming', 'subroutines', 'functions', 'MOD', 'return values'], PROG),
    W('cs8525-r24-25p1-q7-5', P25P1B, 'Q7.5',
      'State two characteristics of the structured approach to programming. (2 marks)', 2,
      [kp('The program is modularised, broken into sections/chunks, or uses subroutines or named blocks of code', ['modular', 'module', 'broken down', 'sections', 'chunks', 'subroutine', 'subroutines', 'named blocks', 'out of line blocks']),
       kp('It uses parameters, return values, local variables, selection, iteration, or well documented interfaces', ['parameters', 'parameter', 'return value', 'return values', 'local variable', 'local variables', 'selection', 'iteration', 'documented interfaces', 'documented interface'])],
      'Two characteristics are: the program is modularised using subroutines, and it uses parameters, return values, local variables, selection or iteration.',
      'AQA mark scheme: maximum two marks from modularised/subroutines, parameters, return values, local variables, selection, iteration, well documented interfaces.',
      'Think of the features you use when you split a big program into named subroutines and pass values in and out.',
      ['programming', 'structured programming', 'subroutines', 'parameters', 'local variables'], PROG),

    /* ---------------- Fundamentals of data representation (8525 3.3) ---------------- */
    W('cs8525-r24-25p2-q1-1', P25P2, 'Q1.1',
      'State the number of bits in one byte. (1 mark)', 1,
      [kp('8 bits', ['8', 'eight'])],
      'There are 8 bits in one byte.',
      'AQA mark scheme: 8 / eight, or 2^3.',
      'Remember: 1 byte = 8 bits.',
      ['data representation', 'bits', 'bytes', 'units'], DATA),
    W('cs8525-r24-25p2-q2-1', P25P2, 'Q2.1',
      'Convert the hexadecimal number 3F into decimal. You should show your working. (2 marks)', 2,
      [kp('Uses place values: 3 x 16 = 48', ['3 x 16', '3*16', '3 × 16', '48']),
       kp('Uses F = 15 and adds: 48 + 15 = 63', ['15', 'f = 15', 'f is 15', '63'])],
      '3 in the sixteens column is 3 x 16 = 48. F is 15. 48 + 15 = 63.',
      'AQA mark scheme: 63 for 2 marks. One working mark for 3 x 16 = 48, for converting F to 15, or for converting 3F to binary (00)111111.',
      'Write the place values 16 and 1 under the two hex digits. Convert each digit to decimal, then add.',
      ['data representation', 'hexadecimal', 'denary', 'number bases'], DATA),
    W('cs8525-r24-25p2-q8-5', P25P2, 'Q8.5',
      'A different bitmap image is made up of 1000 pixels and contains four colours. Calculate the minimum file size of the image in bits. Show your working. (2 marks)', 2,
      [kp('Four colours need a colour depth of 2 bits per pixel', ['2 bits', '2 bit', 'two bits', 'colour depth 2', 'color depth 2', '2 bpp', '2 bits per pixel']),
       kp('1000 pixels x 2 bits = 2000 bits', ['2000', '1000 x 2', '1000*2', '1000 × 2', '2 x 1000', 'two thousand'])],
      'Four colours need 2 bits per pixel because 2^2 = 4. 1000 pixels x 2 bits = 2000 bits.',
      'AQA mark scheme: 2000 bits for 2 marks. One working mark for multiplying by 2 (colour depth 2), or for multiplying by 1000.',
      'First work out the colour depth: how many bits are needed to store four different values? Then multiply by the number of pixels.',
      ['data representation', 'bitmap', 'image size', 'colour depth'], DATA),

    /* ---------------- Computer systems (8525 3.4) ---------------- */
    W('cs8525-r24-25p2-q4', P25P2, 'Q4',
      'Define the terms software and hardware. (2 marks)', 2,
      [kp('Software: programs, instructions or code that run on a computer or device', ['program', 'programs', 'instructions', 'code', 'software is code', 'software is programs']),
       kp('Hardware: the physical, mechanical, electrical or electronic components that make up a computer or device', ['physical', 'mechanical', 'electrical', 'electronic', 'components', 'parts of a computer', 'physical parts'])],
      'Software is the programs or instructions that run on a computer. Hardware is the physical, mechanical, electrical or electronic components of the computer.',
      'AQA mark scheme: software = programs/instructions/code; hardware = physical/mechanical/electrical/electronic components or parts. Digital component and applications are rejected for software.',
      'Software is what you can change by writing code; hardware is what you can touch.',
      ['computer systems', 'hardware', 'software'], SYSTEMS),
    W('cs8525-r24-25p2-q5', P25P2, 'Q5',
      'One function of an operating system is processor management. State two other functions of an operating system. (2 marks)', 2,
      [kp('Any one valid function other than processor management, such as memory/RAM management, input/output or peripheral device management, applications management, security management, file/storage management, network management or user management', ['memory management', 'manages memory', 'ram management', 'device management', 'peripheral', 'i/o', 'input output', 'applications management', 'manages applications', 'security management', 'file management', 'storage management', 'network management', 'user management', 'user interface']),
       kp('A second, different valid function from the same list', ['memory management', 'manages memory', 'ram management', 'device management', 'peripheral', 'i/o', 'input output', 'applications management', 'manages applications', 'security management', 'file management', 'storage management', 'network management', 'user management', 'user interface'])],
      'Two functions are memory management (managing RAM) and file/storage management. Other valid answers include device, application, security, network or user management.',
      'AQA mark scheme: maximum two marks from memory/RAM management, input/output device management, applications management, security management, file/storage management, network management, user management. Processor management is rejected.',
      'Think of the jobs the operating system does besides scheduling the processor: memory, files, devices, users and security.',
      ['computer systems', 'operating system', 'system software'], SYSTEMS),
    W('cs8525-r24-24p2-q8-2', P24P2, 'Q8.2',
      'Explain three ways to improve the performance of a CPU. (3 marks)', 3,
      [kp('Increase the clock speed', ['clock speed', 'increase clock', 'higher clock', 'overclock']),
       kp('Increase the number of processor cores', ['more cores', 'number of cores', 'processor cores', 'increase cores', 'more core']),
       kp('Increase the cache size, or change the type of cache memory (for example L3 to L1)', ['cache size', 'increase cache', 'larger cache', 'more cache', 'cache type', 'l3 to l1', 'l1 cache'])],
      'You can increase the clock speed, increase the number of processor cores, or increase the cache size (or use a faster type of cache).',
      'AQA mark scheme: maximum three marks from increasing clock speed, increasing number of cores, increasing cache size, changing the type of cache memory.',
      'A CPU can process more quickly if it ticks faster, works on more tasks at once, or keeps more data close by in cache.',
      ['computer systems', 'cpu', 'performance', 'clock speed', 'cores', 'cache'], SYSTEMS),

    /* ---------------- Fundamentals of computer networks (8525 3.5) ---------------- */
    W('cs8525-r24-24p2-q13-1', P24P2, 'Q13.1',
      'Define the term computer network. (2 marks)', 2,
      [kp('A group, collection or number of computers or computing devices', ['group', 'collection', 'number of computers', 'two or more computers', 'multiple computers', 'devices', 'computers']),
       kp('Connected or linked together so they can share data or resources', ['connected', 'linked', 'joined', 'share data', 'share resources', 'communicate'])],
      'A computer network is a group of computers or devices connected together so that they can share data and resources.',
      'AQA mark scheme: a group/collection/number of computers or devices; connected/linked together.',
      'Start with how many computers and what joins them.',
      ['networks', 'network definition', 'lan', 'wan'], NETWORKS),
    W('cs8525-r24-24p2-q14', P24P2, 'Q14',
      'SMTP and IMAP are email protocols. Describe how SMTP and IMAP are used. (2 marks)', 2,
      [kp('SMTP sends emails (between servers)', ['smtp sends', 'smtp is used to send', 'send emails', 'sends email', 'sending email', 'outgoing mail']),
       kp('IMAP stores emails on a server and retrieves them, or lets a client view and manage emails on the server', ['imap stores', 'stores emails', 'retrieves emails', 'receive emails', 'receiving emails', 'view and manipulate', 'email displayed', 'keeps emails on server', 'synchronises'])],
      'SMTP is used to send emails between servers. IMAP stores emails on a server and lets a client retrieve, view and manage them.',
      'AQA mark scheme: SMTP sends emails between servers; IMAP stores emails on a server, retrieves/receives them, or lets the client view and manipulate them.',
      'SMTP is for sending; IMAP is for keeping and reading mail on the server.',
      ['networks', 'protocols', 'email', 'smtp', 'imap'], NETWORKS),
    W('cs8525-r24-24p2-q15', P24P2, 'Q15',
      'Describe how encryption can make the transmission of data more secure. (2 marks)', 2,
      [kp('It scrambles the data, or changes plaintext into ciphertext, before transmission', ['scrambles', 'scramble', 'plaintext', 'ciphertext', 'encodes', 'encrypts the data', 'unreadable']),
       kp('So the data cannot be read or understood by unauthorised users or devices', ['cannot be read', 'can not be read', 'cannot be understood', 'unauthorised', 'unauthorized', 'not understood', 'without the key'])],
      'Encryption scrambles the data (turning plaintext into ciphertext) before it is sent, so anyone who intercepts it cannot read or understand it without the key.',
      'AQA mark scheme: scrambles the data / changes plaintext into ciphertext before transmission; so it cannot be read or understood by unauthorised users or devices.',
      'What happens to the message before it travels, and what happens to someone who intercepts it?',
      ['networks', 'encryption', 'security', 'data transmission'], NETWORKS),

    /* ---------------- Cyber security (8525 3.6) ---------------- */
    W('cs8525-r24-24p2-q16', P24P2, 'Q16',
      'Blagging and phishing are social engineering techniques. Describe blagging and phishing. (4 marks)', 4,
      [kp('Both try to persuade a person to reveal private or sensitive information, or to make a payment', ['persuade', 'reveal private', 'sensitive information', 'divulge', 'make a payment', 'give personal information', 'give passwords']),
       kp('Both can lead to identity theft, financial theft or data theft, or access by unauthorised people', ['identity theft', 'financial theft', 'data theft', 'unauthorised', 'unauthorized', 'steal', 'fraud']),
       kp('Blagging targets an individual, often by making up a convincing story', ['blagging targets an individual', 'targets an individual', 'one person', 'convincing story', 'made up story', 'blagging']),
       kp('Phishing can be by email, text or social media, is disguised as a reputable source, targets a large group and often has a link to a fake website', ['phishing', 'email', 'text', 'social media', 'reputable', 'large group', 'link', 'fake website', 'disguised'])],
      'Blagging and phishing both try to persuade people to give private information or money, which can lead to identity or financial theft. Blagging targets one person with a convincing story. Phishing is sent to many people by email, text or social media, looks like it comes from a reputable organisation, and often links to a fake website.',
      'AQA mark scheme: both persuade someone to divulge private/sensitive information or make payments; may lead to identity/financial/data theft; blagging targets an individual; phishing uses email/text/social media, is disguised as a reputable source, targets a large group and often contains a link to a fake website.',
      'Compare the two: who is targeted, how the message is sent, and what the attacker wants?',
      ['cyber security', 'social engineering', 'phishing', 'blagging'], CYBER),
    W('cs8525-r24-24p2-q19-2', P24P2, 'Q19.2',
      'A website wants to improve its cyber security procedures. Explain how CAPTCHA and email confirmations could improve the security of the website. (4 marks)', 4,
      [kp('CAPTCHA stops computer programs or bots from accessing the website or creating an account', ['captcha', 'stops bots', 'stop bots', 'prevents bots', 'computer programs', 'automated']),
       kp('CAPTCHA checks that the user is human, using a test that only a human can pass', ['checks the user is human', 'check user is human', 'human', 'not a bot', 'only a human']),
       kp('Email confirmation sends an email to a registered address when an account is created', ['sends an email', 'send an email', 'email address', 'account is created', 'confirm email', 'confirmation email', 'email confirmation']),
       kp('Email confirmation confirms the user has access to that email account, preventing unauthorised or bot accounts and high-volume account creation', ['access to the email', 'access to the email account', 'confirms identity', 'confirm identity', 'unauthorised', 'unauthorized', 'stops unauthorised accounts', 'high volume', 'crashing'])],
      'CAPTCHA stops bots from creating accounts or accessing the website and checks that the user is human. Email confirmation sends a message to the registered email address when an account is created, confirming the user has access to that address and reducing unauthorised or bulk account creation.',
      'AQA mark scheme: CAPTCHA stops bots accessing the website or creating an account and checks the user is human; email confirmation sends an email to the registered address when an account is created and prevents unauthorised users or bots because they would need access to the email account.',
      'One method blocks automated programs before they act; the other proves the person can read an email sent to the registered address.',
      ['cyber security', 'captcha', 'email confirmation', 'authentication', 'website security'], CYBER),
    W('cs8525-r24-23p2-q16-3', P23P2, 'Q16.3',
      'The network manager of a new computer games company, AQAware, is configuring the network. They are concerned about potential cyber security threats that could affect the company\'s systems. Discuss the potential impact of the following threats on AQAware:\n- weak and default passwords\n- misconfigured access rights\n- unpatched and/or outdated software\nIn your response include how these threats could be exploited by an attacker and how AQAware could protect themselves against these threats. (9 marks)', 9,
      [kp('Weak and default passwords can be cracked by brute force or guessed, or default passwords are published online, giving attackers access; protection includes a strong password policy and changing default passwords', ['weak', 'default password', 'brute force', 'password policy', 'strong password', 'change default', 'guess']),
       kp('Misconfigured access rights let staff or attackers access areas or data they should not; protection includes least privilege, giving only the access needed and reviewing rights', ['access rights', 'least privilege', 'only access', 'read only', 'read-only', 'area they are not supposed', 'reconfigure', 'review access']),
       kp('Unpatched or outdated software lets attackers exploit known weaknesses to install malware; protection includes regular updates and patches', ['unpatched', 'outdated', 'known weakness', 'known flaw', 'patch', 'update', 'software update', 'install malware']),
       kp('A balanced answer explains impacts for AQAware and gives relevant protections for the threats', ['impact', 'protect', 'prevent', 'security', 'loss', 'access', 'malware', 'reputation'])],
      'Weak/default passwords allow attackers to crack or guess access, so AQAware should enforce strong passwords and change defaults. Misconfigured access rights give people too much access, so the company should apply least privilege and review rights. Unpatched software exposes known flaws that attackers can use to install malware, so AQAware should apply updates and patches regularly. These threats could allow data theft, system damage or unauthorised access.',
      'AQA mark scheme: level marks for a detailed discussion of how the threats could be exploited and how AQAware could protect its systems. Indicative content covers brute force/default passwords and strong password policies; misconfigured rights and least privilege; outdated software and patching/updates.',
      'For each threat, say how an attacker uses it, what harm it causes AQAware, and one control that stops it.',
      ['cyber security', 'passwords', 'access rights', 'patching', 'threats', 'protection'], CYBER.concat(ETHICS), 'Marked on 4 key points from the published mark scheme; the full exam question is worth 9 marks and is marked by level.'),

    /* ---------------- Relational databases and SQL (8525 3.7) ---------------- */
    W('cs8525-r24-24p2-q18-2', P24P2, 'Q18.2',
      'Explain what is meant by data inconsistency within a database. (2 marks)', 2,
      [kp('The same data exists in multiple places', ['same data', 'multiple places', 'more than one place', 'duplicated', 'repeated in different tables', 'two tables']),
       kp('But the instances of the data are not identical', ['not identical', 'different values', 'does not match', 'do not match', 'inconsistent', 'changed in only one', 'one table has different'])],
      'Data inconsistency happens when the same data is stored in more than one place but the different copies do not match.',
      'AQA mark scheme: when the same data exists in multiple places but instances of the data are not identical.',
      'Picture one person\'s address stored in two tables; then it is changed in only one table.',
      ['databases', 'sql', 'redundancy', 'inconsistency'], SQL),
    W('cs8525-r24-24p2-q18-3', P24P2, 'Q18.3',
      'Define the term foreign key. (2 marks)', 2,
      [kp('A field in one table', ['field in one table', 'field', 'column', 'attribute']),
       kp('That is a primary key in another table, or a primary key whose values are used in another table', ['primary key in another table', 'primary key of another table', 'links to another table', 'links two tables', 'used in another table', 'references another table'])],
      'A foreign key is a field in one table that is a primary key in another table, used to link the two tables together.',
      'AQA mark scheme: a field in one table that is a primary key in another table; or a primary key in one table whose values are used in a field in another table.',
      'It is the link column: it is not the primary key of its own table, but it matches the primary key of another table.',
      ['databases', 'sql', 'foreign key', 'primary key', 'relationships'], SQL),
    W('cs8525-r24-24p2-q18-6', P24P2, 'Q18.6',
      'The film with the title Toy Story 3 has been entered incorrectly into the database and should have the title Toy Story 4. The table Film has fields FilmID, Title and Year. Write the SQL to make this change. (3 marks)', 3,
      [kp('UPDATE Film', ['update film', 'update  film']),
       kp("SET Title = 'Toy Story 4'", ["set title = 'toy story 4'", 'set title="toy story 4"', "set title = \"toy story 4\"", "title = 'toy story 4'"]),
       kp("WHERE FilmID = 101 (or WHERE Title = 'Toy Story 3')", ['where filmid = 101', 'where filmid=101', "where title = 'toy story 3'", 'where title="toy story 3"', 'where filmid = 101'])],
      "UPDATE Film\nSET Title = 'Toy Story 4'\nWHERE FilmID = 101",
      'AQA mark scheme: 1 mark for correct UPDATE Film; 1 mark for correct SET clause Title = \'Toy Story 4\'; 1 mark for correct WHERE condition (FilmID = 101 or Title = \'Toy Story 3\'). Case and spacing ignored; double quotes accepted.',
      'An UPDATE needs three parts: the table to change, the field and new value, and the condition that picks the right record.',
      ['databases', 'sql', 'update', 'sql syntax'], SQL),

    /* ---------------- Ethical, legal and environmental impacts (8525 3.8) ---------------- */
    W('cs8525-r24-23p2-q15', P23P2, 'Q15',
      'Wearable devices, such as smartwatches and fitness trackers, have become more popular in recent years. This has led to an increase in the amount of personal, health-related data being collected by technology companies. Discuss the benefits of collecting personal, health-related data using wearable devices, the data privacy issues, and the legal issues related to the collection of personal, health-related data. (9 marks)', 9,
      [kp('Benefits: health and fitness monitoring, tracking activity or sleep, early warning of health problems, convenience, or research using large data sets', ['benefit', 'health', 'fitness', 'monitor', 'track', 'sleep', 'heart rate', 'early warning', 'research', 'convenient']),
       kp('Privacy issues: companies collect personal health data, users may not know what is collected or how it is shared, consent may be unclear, and a data breach can expose private information', ['privacy', 'personal data', 'health data', 'consent', 'breach', 'shared', 'companies', 'profiling', 'security']),
       kp('Legal issues: data protection laws such as GDPR, the need for clear consent, responsibility to keep data secure, and rules about storing data across countries', ['legal', 'law', 'gdpr', 'data protection', 'consent', 'secure', 'stored', 'country', 'countries', 'regulation']),
       kp('A balanced discussion covers both benefits and issues, with a clear conclusion or judgement', ['balanced', 'however', 'on the other hand', 'both', 'benefit', 'issue', 'privacy', 'legal'])],
      'Wearable devices bring benefits such as monitoring health and fitness, tracking sleep and giving early warnings, and they support research. However, they collect personal health data, so privacy issues include unclear consent, profiling and the risk of a data breach. Legal issues include data protection law such as GDPR, the need for valid consent and the duty to keep data secure, including when it is stored across borders.',
      'AQA mark scheme: level marks for a discussion of benefits of collecting personal health-related data, data privacy issues, and legal issues. A balanced answer with good explanations can reach Level 3.',
      'Plan three paragraphs: what the data is used for, why privacy matters, and what the law requires.',
      ['ethics', 'legal', 'privacy', 'wearable devices', 'personal data', 'gdpr'], ETHICS, 'Marked on 4 key points from the published mark scheme; the full exam question is worth 9 marks and is marked by level.'),
    W('cs8525-r24-25p2-q14', P25P2, 'Q14',
      'A company has fallen victim to a cyber attack. The hackers gained unauthorised access to the personal data of customers. Discuss the impacts for the company caused by the unauthorised access of customer data. Your answer must include ethical and/or legal issues for the company, and cyber security measures the company should consider. (9 marks)', 9,
      [kp('Ethical/legal issues: the company is responsible for keeping personal data secure, may breach data protection law such as GDPR, may face fines or legal action, and must be transparent about the breach', ['legal', 'law', 'gdpr', 'data protection', 'responsible', 'fine', 'fined', 'legal action', 'transparent', 'breach', 'liable']),
       kp('Impact on trust and reputation: customers may lose trust, leave or sue the company, causing reputational and financial damage', ['trust', 'reputation', 'customers leave', 'lose business', 'embarrass', 'insurance', 'financial', 'privacy']),
       kp('Cyber security measures: encryption, strong passwords, two-factor authentication, access rights, staff training, antivirus, backups or penetration testing', ['encryption', 'strong password', 'two-factor', '2fa', 'access rights', 'training', 'antivirus', 'anti-virus', 'backup', 'penetration test', 'biometrics']),
       kp('A balanced answer gives well-developed ethical/legal issues and security measures, with a clear structure', ['balanced', 'however', 'on the other hand', 'both', 'measure', 'secure', 'protect'])],
      'The company may breach data protection law such as GDPR and face fines or legal claims, and customers may lose trust, causing reputational and financial damage. To improve security it should consider encryption, strong passwords, two-factor authentication, access controls, staff training, backups and penetration testing.',
      'AQA mark scheme: level marks for a thorough discussion with well-developed explanations of ethical and/or legal issues and cyber security measures. Indicative content includes trust, privacy, disclosure, security, accountability, data protection/GDPR, insurance, and measures such as biometrics, passwords, antivirus, training, 2FA, encryption, access rights, backups and penetration testing.',
      'Split your answer into two halves: the company\'s legal/ethical responsibilities and the practical security measures it should use.',
      ['ethics', 'legal', 'privacy', 'data protection', 'cyber security', 'data breach'], ETHICS, 'Marked on 4 key points from the published mark scheme; the full exam question is worth 9 marks and is marked by level.')
  ]
};
