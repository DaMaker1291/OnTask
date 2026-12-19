/* AQA GCSE Computer Science 8525 course data: Data representation B (3.3.5-3.3.8). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.OnTaskCs8525Parts = root.OnTaskCs8525Parts || []; var list = factory(); for (var i = 0; i < list.length; i++) root.OnTaskCs8525Parts.push(list[i]); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function L(id, sp, diff, title, summary, teach, examples, terms, facts, calcs, choice, written, extra) {
    return Object.assign({ id: id, sec: 'data', sp: sp, diff: diff, title: title, summary: summary, teach: teach, examples: examples, terms: terms, facts: facts, calcs: calcs, choice: choice, written: written }, extra || {});
  }
  return [
    L('character-sets-ascii', '3.3.5', 'foundation',
      'Character sets and ASCII',
      'Explain what a character set is and how ASCII represents characters with 7-bit codes for 0 to 127.',
      'A character set is an agreed list of characters and the unique binary code assigned to each one. Computers can only store bits, so a character such as A must be converted to a code before it can be stored or sent. ASCII (American Standard Code for Information Interchange) is a 7-bit character set covering 128 codes from 0 to 127. It includes upper-case letters, lower-case letters, digits, punctuation and control characters such as line feed and carriage return. An 8-bit extended ASCII version covers 256 codes, 0 to 255, to add symbols and some accented characters. Both sender and receiver must use the same character set so that codes are interpreted correctly.',
      [
        'ASCII is a 7-bit code, so it can represent 2^7 = 128 different characters, numbered 0 to 127.',
        'In ASCII, the capital letter A is code 65. In binary 65 = 0100 0001.',
        'If a file is sent as ASCII codes but opened with a different character set, codes can display as wrong symbols (mojibake).'
      ],
      [
        ['character set', 'An agreed mapping between characters and their unique numeric codes.'],
        ['ASCII', 'A 7-bit character set of 128 characters covering English letters, digits, punctuation and control codes.'],
        ['control character', 'A non-printing ASCII code used to control devices or formatting, such as line feed (10).'],
        ['extended ASCII', 'An 8-bit character set covering 256 codes, adding extra symbols to standard ASCII.']
      ],
      [
        ['How many bits does standard ASCII use per character?', '7;seven', 'Standard ASCII uses 7 bits for each character, giving 128 codes.', 'It is less than a byte.'],
        ['How many characters can 7-bit ASCII represent?', '128', '2^7 = 128 codes, numbered 0 to 127.', '2 to the power 7.'],
        ['What does ASCII stand for?', 'American Standard Code for Information Interchange;american standard code for information interchange', 'ASCII stands for American Standard Code for Information Interchange.', 'It is an American standard.'],
        ['How many bits does extended ASCII use?', '8;eight', 'Extended ASCII uses 8 bits, giving 256 codes from 0 to 255.', 'It fills a whole byte.']
      ],
      [
        ['How many different characters can 8-bit extended ASCII represent?', 256, '2^8 = 256 codes from 0 to 255.', 0, '256', '2 raised to the power 8.'],
        ['How many bits are needed to store the ASCII codes for 5 characters using 7-bit ASCII?', 35, '5 × 7 = 35 bits.', 0, '35', 'Multiply the number of characters by 7.']
      ],
      ['What is a character set?', ['A list of characters and the unique code assigned to each one', 'A type of computer screen', 'A compression method for images', 'A network protocol for sending files'], 0, 'A character set is an agreed list mapping each character to a unique code so it can be stored as binary.', 'Think about mapping characters to binary codes.'],
      {
        p: 'Explain what a character set is and why sender and receiver must agree on the same character set.',
        kp: [
          ['character set is an agreed list of characters mapped to unique codes', ['unique code', 'agreed code', 'maps characters', 'list of characters']],
          ['the code is stored or transmitted as binary', ['binary', 'stored as bits', 'number']],
          ['same character set ensures codes are interpreted as the intended character', ['interpreted correctly', 'same code', 'correct character', 'same character set', 'correctly']],
          ['different character sets would display wrong characters', ['wrong character', 'wrong symbol', 'incorrect character', 'garbled']]
        ], min: 3,
        model: 'A character set is an agreed list of characters, each mapped to a unique binary code. If both the sender and receiver use the same character set, each code is interpreted as the intended character. If they use different character sets, the same code can be displayed as the wrong character.',
        w: 'Define character set, link to binary codes, and explain agreement prevents wrong symbols.',
        h: 'A code means a character only if both sides use the same table.'
      })
    ,
    L('ascii-character-code-patterns', '3.3.5', 'core',
      'ASCII character codes and patterns',
      'Use the main ASCII code values and the patterns between uppercase, lowercase and digit codes to work out codes.',
      'You do not need to memorise every ASCII code, but you should know the key ones and the patterns. In ASCII: space is 32, digit 0 is 48 (so digit 9 is 57), uppercase A is 65 and lowercase a is 97. Letters follow in alphabetical order, so B is 66, C is 67 and so on; lowercase b is 98, c is 99. The gap between an uppercase letter and its lowercase partner is 32 (for example a - A = 97 - 65 = 32), because bit 5 (the 32 place, counting from 0 at the right) differs. Digits are in order too, so the character 7 has code 55. Remember that the character 7 (code 55) is not the same as the numeric value 7 (binary 0000 0111).',
      [
        'The character A is code 65, so D is 65 + 3 = 68 (0100 0100).',
        'The character a is code 97. The character c is 97 + 2 = 99 (0110 0011).',
        'The character 5 is code 48 + 5 = 53. The character 9 is 48 + 9 = 57.'
      ],
      [
        ['ASCII code for uppercase A', '65 in decimal or 0100 0001 in binary.'],
        ['ASCII code for lowercase a', '97 in decimal or 0110 0001 in binary.'],
        ['difference between upper and lower case ASCII codes', '32, because the 32 bit position changes between them.'],
        ['ASCII code for digit 0', '48 in decimal, with digits following in order up to 9 at 57.']
      ],
      [
        ['What is the ASCII code for uppercase A?', '65', 'Uppercase A is code 65 in ASCII.', 'A is 65.'],
        ['What is the ASCII code for lowercase a?', '97', 'Lowercase a is code 97 in ASCII.', '65 + 32 = 97.'],
        ['What is the ASCII code for the character 0?', '48', 'The digit character 0 is code 48 in ASCII.', 'Digits start at 48.'],
        ['What is the ASCII code for the character 9?', '57', 'The digit 9 is 48 + 9 = 57 in ASCII.', 'Add 9 to 48.']
      ],
      [
        ['What is the ASCII code for uppercase F?', 70, 'A is 65, so F = 65 + 5 = 70.', 0, '70', 'Count 65 for A, 66 for B, up to F.'],
        ['What is the ASCII code for lowercase d?', 100, 'a is 97, so d = 97 + 3 = 100.', 0, '100', 'Count from a = 97.']
      ],
      ['Which ASCII code represents the character C (uppercase)?', ['65', '66', '67', '99'], 2, 'A = 65, B = 66, C = 67.', 'Count two after A = 65.'],
      {
        p: 'State the ASCII codes for A, a and the digit 0, and explain the link between A and a.',
        kp: [
          ['A is 65', ['65']],
          ['a is 97', ['97']],
          ['digit 0 is 48', ['48']],
          ['difference of 32 (A + 32 = a)', ['32', 'differ by 32', 'add 32', '97 - 65']]
        ], min: 3,
        model: 'In ASCII, uppercase A is 65, lowercase a is 97 and the digit character 0 is 48. Lowercase a is 32 higher than uppercase A because the bit worth 32 changes between them.',
        w: 'Give the three key values and state the difference of 32.',
        h: 'A = 65, a = 97, 0 = 48 and 97 - 65 = 32.'
      })
    ,
    L('unicode-advances', '3.3.5', 'foundation',
      'Unicode and why it is needed',
      'Explain the limitations of ASCII and how Unicode represents characters from many languages.',
      'ASCII works well for English but has limits: 7-bit ASCII has only 128 codes and cannot represent characters from other languages such as Greek, Arabic, Chinese or emoji. Extended ASCII still has only 256 codes, far too few for all written languages. Unicode is a much larger character set designed to represent characters from almost every writing system, plus symbols and emoji. The first 128 Unicode codes match ASCII, so English text stays compatible. Unicode can use different encodings such as UTF-8 (1 to 4 bytes per character), UTF-16 (2 bytes for many characters) and UTF-32 (4 bytes). A larger character set uses more bits per character, which increases file size but allows global text.',
      [
        'ASCII cannot store the Greek letter π or the emoji 😀; Unicode assigns each of them a unique code point.',
        'The capital letter A is code point U+0041 in Unicode, the same as 65 in ASCII, so ASCII text is valid UTF-8.',
        'A text file in UTF-16 uses 2 bytes per character, so 10 characters need about 20 bytes before any extra overhead.'
      ],
      [
        ['Unicode', 'A large international character set covering characters from most writing systems, symbols and emoji.'],
        ['limitation of ASCII', 'Only 128 codes in 7-bit ASCII (or 256 in extended ASCII), too few for languages such as Chinese or Arabic.'],
        ['code point', 'A unique number assigned to a character in Unicode, often written with a U+ prefix.'],
        ['UTF-8', 'A Unicode encoding that uses 1 byte for ASCII characters and up to 4 bytes for other characters.']
      ],
      [
        ['Why is ASCII limited for global text?', 'too few codes;only 128;256;cannot represent other languages', 'ASCII has only 128 (or 256 extended) codes, not enough for thousands of characters in other languages.', 'Think how many codes ASCII has.'],
        ['How many of the first Unicode characters match ASCII?', '128;the first 128', 'Unicode code points 0 to 127 match ASCII, so ASCII text works in Unicode.', 'It matches the ASCII range.'],
        ['Which character set is larger: ASCII or Unicode?', 'Unicode', 'Unicode contains far more code points than ASCII.', 'It aims to cover all languages.'],
        ['Does Unicode ever use more than 1 byte per character?', 'yes', 'Yes; encodings such as UTF-8 can use up to 4 bytes, and UTF-16 uses 2 or 4 bytes per character.', 'Think of UTF-8 and UTF-16.']
      ],
      [
        ['How many characters can a 16-bit Unicode encoding represent directly?', 65536, '2^16 = 65,536 code points.', 0, '65536', '2 raised to the power 16.'],
        ['A UTF-16 file stores 12 characters using 2 bytes each. How many bytes is that?', 24, '12 × 2 = 24 bytes.', 0, '24', 'Multiply 12 by 2.']
      ],
      ['Why is Unicode needed instead of ASCII?', ['It supports characters from many languages, symbols and emoji', 'It uses fewer bits than ASCII for every character', 'It compresses images automatically', 'It only stores English letters more efficiently'], 0, 'ASCII has too few codes for all world languages; Unicode covers many writing systems, symbols and emoji.', 'Think global languages and emoji.'],
      {
        p: 'Explain one limitation of ASCII and how Unicode solves it.',
        kp: [
          ['ASCII has only 128 or 256 codes', ['128', '256', 'too few', 'limited number of codes', 'only english']],
          ['cannot represent characters from many other languages or symbols/emoji', ['other languages', 'chinese', 'arabic', 'greek', 'emoji', 'symbols', 'world languages']],
          ['Unicode has a much larger set of code points', ['larger', 'more code points', 'more characters', 'millions', 'many more']],
          ['first 128 codes match ASCII for compatibility', ['first 128', 'match ascii', 'compatible', 'same as ascii']]
        ], min: 3,
        model: 'A limitation of ASCII is that it has only 128 codes (256 in extended ASCII), so it cannot represent characters from languages such as Chinese or Arabic, or emoji. Unicode solves this by providing a much larger set of code points for characters from most writing systems, while its first 128 codes match ASCII for compatibility.',
        w: 'Name the code limit of ASCII and say Unicode has many more characters.',
        h: 'ASCII has too few codes; Unicode is much larger and still matches ASCII at the start.'
      })
    ,
    L('pixels-bitmaps', '3.3.6', 'foundation',
      'Pixels, bitmaps and image resolution',
      'Explain how bitmap images are made of pixels, and define image resolution, colour depth and metadata.',
      'A bitmap image is stored as a grid of pixels (picture elements). Each pixel records one colour using a binary code whose length is the colour depth in bits. Image resolution is the number of pixels in the width and height, such as 1920 × 1080. A higher resolution gives more detail but more pixels and a larger file. A higher colour depth gives more possible colours but more bits per pixel and a larger file. Metadata is extra data stored with the image, such as width, height, colour depth and file type, so the computer knows how to decode the pixel bits. When an image is enlarged beyond its resolution, individual pixels become visible and the image looks blocky or pixelated.',
      [
        'A 4 × 3 pixel image has 4 × 3 = 12 pixels in total.',
        'With a colour depth of 1 bit, each pixel is either 0 or 1, giving 2 colours (black and white).',
        'A 1920 × 1080 image has 2,073,600 pixels; doubling the resolution to 3840 × 2160 multiplies the pixel count by 4.'
      ],
      [
        ['pixel', 'A small single-colour dot in a bitmap image; the smallest unit of the image grid.'],
        ['image resolution', 'The number of pixels across the width and height of an image, such as 800 × 600.'],
        ['colour depth', 'The number of bits used to store the colour of each pixel.'],
        ['metadata', 'Data stored with an image file describing it, such as width, height, colour depth and format.']
      ],
      [
        ['What is a pixel?', 'picture element;smallest unit;single colour dot;dot', 'A pixel (picture element) is a single coloured dot in a bitmap grid.', 'Picture element.'],
        ['What does colour depth measure?', 'bits per pixel;number of bits per pixel;bits used for each pixel', 'Colour depth is the number of bits used to store each pixel colour.', 'It is measured in bits per pixel.'],
        ['How many colours can 1-bit colour depth represent?', '2;two', '2^1 = 2 colours.', '0 or 1.'],
        ['What is image resolution?', 'number of pixels in width and height;width and height in pixels;number of pixels', 'Image resolution is the number of pixels across the width and height of the image.', 'Think width × height.']
      ],
      [
        ['How many pixels are in a 6 × 4 image?', 24, '6 × 4 = 24 pixels.', 0, '24', 'Multiply width by height.'],
        ['How many colours can 3-bit colour depth represent?', 8, '2^3 = 8 colours.', 0, '8', '2 raised to the power 3.']
      ],
      ['What happens when a bitmap image is enlarged too much?', ['It becomes pixelated and individual pixels are visible', 'It becomes sharper with more detail', 'It automatically becomes a vector image', 'Its colour depth doubles'], 0, 'Enlarging beyond the pixel grid makes individual pixels visible, so edges look blocky (pixelated).', 'Think blocky edges.'],
      {
        p: 'Explain what is meant by resolution and colour depth in a bitmap image.',
        kp: [
          ['resolution is the number of pixels in width and height', ['number of pixels', 'width and height', 'pixels across', 'pixels wide and high']],
          ['higher resolution means more detail or more pixels', ['more detail', 'more pixels', 'finer detail', 'sharper']],
          ['colour depth is the number of bits per pixel', ['bits per pixel', 'number of bits', 'bits used']],
          ['more colour depth means more colours', ['more colours', 'more colors', 'number of colours', '2^n']]
        ], min: 3,
        model: 'Resolution is the number of pixels in the width and height of the image; higher resolution means more pixels and more detail. Colour depth is the number of bits used to store each pixel; higher colour depth allows more colours per pixel.',
        w: 'Define both terms and state the effect of increasing each one.',
        h: 'Resolution is pixels across and down; colour depth is bits per pixel.'
      })
    ,
    L('image-size-colour-depth', '3.3.6', 'core',
      'Colour depth and number of colours',
      'Calculate the number of colours available from a colour depth and explain the effect of changing colour depth.',
      'Each pixel has a fixed number of bits set by the colour depth. With n bits per pixel you can store 2^n different binary patterns, so the number of possible colours is 2^n. For example, 1 bit gives 2 colours, 2 bits give 4 colours, 3 bits give 8 colours, 4 bits give 16 colours, 8 bits give 256 colours and 24 bits give 16,777,216 colours (true colour, often 8 bits each for red, green and blue). Increasing colour depth improves colour accuracy and reduces banding, but adds bits per pixel and increases the file size. Reducing colour depth saves space but can cause banding or loss of detail. AQA questions often ask for the number of colours from a colour depth or the colour depth needed for a given number of colours.',
      [
        'Calculate the number of colours for a 4-bit colour depth: 2^4 = 16 colours.',
        'What colour depth is needed for 256 colours? Solve 2^n = 256; since 2^8 = 256, the colour depth is 8 bits.',
        'True colour uses 24 bits per pixel, giving 2^24 = 16,777,216 colours.'
      ],
      [
        ['true colour', '24-bit colour, using 8 bits each for red, green and blue and giving about 16.7 million colours.'],
        ['colour palette', 'The set of colours available at a particular colour depth.'],
        ['bit depth', 'Another name for colour depth: the number of bits per pixel or per colour channel.'],
        ['banding', 'Visible steps between similar colours caused by using too few colours.']
      ],
      [
        ['How many colours does 2-bit colour depth give?', '4;four', '2^2 = 4 colours.', 'Two bits give four patterns.'],
        ['How many colours does 8-bit colour depth give?', '256', '2^8 = 256 colours.', 'One byte per pixel.'],
        ['What colour depth gives 16 colours?', '4 bits;4-bit;4', '2^4 = 16, so 4 bits are needed.', 'Find n where 2^n = 16.'],
        ['How many colours does 24-bit colour give?', '16777216;16,777,216;about 16.7 million;16.7 million', '2^24 = 16,777,216 colours.', '2 raised to the power 24.']
      ],
      [
        ['How many colours are available at 6-bit colour depth?', 64, '2^6 = 64 colours.', 0, '64', '2 raised to the power 6.'],
        ['What colour depth is needed for 1024 colours?', 10, '2^10 = 1024, so 10 bits are needed.', 0, '10', 'Find n with 2^n = 1024.']
      ],
      ['What is the effect of increasing colour depth from 8 bits to 24 bits?', ['More colours and better colour accuracy, but a larger file', 'Fewer colours and a smaller file', 'The same colours but a smaller file', 'More pixels in the image'], 0, 'Increasing colour depth from 8 to 24 bits raises colours from 256 to 16,777,216 and improves accuracy, but uses 3 times as many bits per pixel so the file is larger.', 'More bits per pixel means more colours and bigger files.'],
      {
        p: 'Explain how the number of colours depends on colour depth and how changing colour depth affects file size.',
        kp: [
          ['number of colours is 2^n where n is bits per pixel', ['2^n', '2 to the power', 'two to the power', '2 raised']],
          ['more colour depth means more colours or better accuracy', ['more colours', 'more colors', 'better colour', 'more accurate']],
          ['more bits per pixel increases file size', ['increases file size', 'larger file', 'more bits per pixel', 'more storage']],
          ['less colour depth reduces file size but can cause banding or fewer colours', ['reduces file size', 'smaller file', 'banding', 'fewer colours']]
        ], min: 3,
        model: 'With n bits per pixel the number of colours is 2^n. Increasing colour depth gives more colours and better accuracy, but each pixel uses more bits so the file size increases. Reducing colour depth makes files smaller but gives fewer colours and can cause banding.',
        w: 'Link bits per pixel to 2^n, then to file size.',
        h: 'n bits give 2^n colours; more bits per pixel means larger files.'
      })
    ,
    L('bitmap-file-size-calculations', '3.3.6', 'core',
      'Calculating bitmap file sizes',
      'Calculate bitmap file size in bits and bytes using width × height × colour depth.',
      'The size of an uncompressed bitmap image in bits is: number of pixels × colour depth in bits. The number of pixels is width × height, so file size in bits = width × height × colour depth. To convert to bytes, divide by 8. To convert to kB divide by 8 × 1,000, and to MB divide by 8 × 1,000 × 1,000. Remember that metadata and the file header add a small amount of extra storage, which is usually ignored in these calculations. This formula lets you compare images: doubling either width or height doubles the file size; doubling both makes it four times larger; doubling colour depth doubles the file size.',
      [
        'A 100 × 80 image at 8-bit colour depth: 100 × 80 × 8 = 64,000 bits; 64,000 / 8 = 8,000 bytes.',
        'A 640 × 480 image at 24-bit colour depth: 640 × 480 × 24 = 7,372,800 bits; divide by 8 = 921,600 bytes (921.6 kB).',
        'A 50 × 40 image at 1-bit colour depth: 50 × 40 × 1 = 2,000 bits; 2,000 / 8 = 250 bytes.',
        'Size formula table:\n| Step | Formula |\n| --- | --- |\n| Pixels | width × height |\n| Bits | pixels × colour depth |\n| Bytes | bits ÷ 8 |'
      ],
      [
        ['file size formula', 'Width × height × colour depth gives the size in bits for an uncompressed bitmap.'],
        ['uncompressed', 'Stored without compression, so every pixel uses its full number of bits.'],
        ['header or metadata', 'Extra bytes stored with the image describing width, height and format; usually ignored in exam calculations.'],
        ['resolution and size', 'Doubling both width and height multiplies the number of pixels and the file size by 4.']
      ],
      [
        ['What is the formula for bitmap file size in bits?', 'width × height × colour depth;width x height x colour depth;width x height x bits per pixel', 'Multiply width by height to get pixels, then multiply by colour depth in bits.', 'Pixels times bits per pixel.'],
        ['How do you convert file size in bits to bytes?', 'divide by 8;÷ 8;/ 8', 'There are 8 bits in a byte, so divide by 8.', 'Eight bits make a byte.'],
        ['If width doubles and height stays the same, what happens to file size?', 'it doubles;multiplied by 2;×2', 'Only one dimension doubles, so the number of pixels and the file size double.', 'Twice as many pixels.'],
        ['If both width and height double, what happens to file size?', 'it becomes 4 times larger;multiplied by 4;×4;quadruples', '2 × 2 = 4, so there are four times as many pixels.', 'Two dimensions double.']
      ],
      [
        ['A 100 × 80 image uses 8 bits per pixel. What is its size in bits?', 64000, '100 × 80 × 8 = 64,000 bits.', 0, '64000', 'Width × height × 8.'],
        ['A 50 × 40 image uses 24 bits per pixel. What is its size in bytes?', 6000, '50 × 40 × 24 = 48,000 bits; 48,000 / 8 = 6,000 bytes.', 0, '6000', 'Multiply width × height × 24, then divide by 8.']
      ],
      ['A 200 × 150 image has 8-bit colour depth. What is its size in bytes?', ['30,000 bytes', '240,000 bytes', '3,750 bytes', '12,000 bytes'], 0, '200 × 150 × 8 = 240,000 bits; 240,000 / 8 = 30,000 bytes.', 'Calculate bits, then divide by 8.'],
      {
        p: 'Explain step by step how to calculate the file size in bytes of a 200 × 150 pixel image with 8-bit colour depth.',
        kp: [
          ['multiply width by height to get pixels', ['200 × 150', '200 x 150', '30000 pixels', '30,000 pixels']],
          ['multiply pixels by colour depth to get bits', ['× 8', 'x 8', 'times 8', '240000 bits', '240,000 bits']],
          ['divide by 8 to convert bits to bytes', ['divide by 8', '/ 8', '÷ 8']],
          ['answer 30,000 bytes', ['30000', '30,000', '30 kB']]
        ], min: 3,
        model: 'First find the number of pixels: 200 × 150 = 30,000 pixels. Multiply by colour depth to get bits: 30,000 × 8 = 240,000 bits. Divide by 8 to convert to bytes: 240,000 / 8 = 30,000 bytes.',
        w: 'Pixels = width × height; bits = pixels × colour depth; bytes = bits ÷ 8.',
        h: '200 × 150 = 30,000; × 8 = 240,000; ÷ 8 = 30,000.',
        r: 'For bitmap size in bytes: multiply width by height, multiply by colour depth, then divide by 8.'
      }, { rich: true,
        analogy: 'Think of a bitmap as a grid of tiles. Each tile needs a paint code of a fixed number of bits. The total storage is the number of tiles (width × height) multiplied by the number of bits of paint code per tile. Converting bits to bytes simply groups the bits into sets of eight.',
        formal: 'Step 1: number of pixels = width × height. Step 2: file size in bits = number of pixels × colour depth. Step 3: file size in bytes = size in bits ÷ 8. Step 4: for kB divide bytes by 1,000; for MB divide bytes by 1,000,000. Step 5: check units and whether compression or metadata is mentioned.',
        faded: {
          prompt: 'Complete the last step: a 400 × 300 image at 8-bit colour depth is 960,000 bits. How many bytes is that?',
          steps: ['Pixels = 400 × 300 = 120,000.', 'Size in bits = 120,000 × 8 = 960,000 bits.', 'Divide the number of bits by 8 to get bytes.', '960,000 / 8 = ?'],
          answer: '120000', accept: ['120000', '120,000', '120000 bytes', '120,000 bytes'],
          hint: 'There are 8 bits in a byte.',
          why: '960,000 ÷ 8 = 120,000 bytes (120 kB).'
        },
        misconception: 'cs-file-size',
        reteach: 'Bitmap size in bits = width × height × colour depth. Divide by 8 for bytes, then by 1,000 for kB. Keep track of whether the question asks for bits or bytes.',
        teachBack: [
          'Number of pixels = width × height.',
          'File size in bits = pixels × colour depth.',
          'Divide by 8 to change bits into bytes.',
          'Doubling both width and height multiplies file size by 4.'
        ]
      })
    ,
    L('bitmap-binary-conversion', '3.3.6', 'core',
      'Representing bitmap images as binary',
      'Decode and encode simple bitmap images using binary pixel values and a colour palette.',
      'A simple bitmap can be stored as a grid of binary values, one per pixel. With 1-bit colour depth each pixel is 0 or 1, for example 0 = white and 1 = black. With 2-bit colour depth each pixel uses 2 bits, so 00, 01, 10 and 11 can map to four colours in a palette. The palette (colour table) is stored as metadata so the computer knows which binary pattern means which colour. To decode an image, read the bits in row order and replace each code with its colour. To encode an image, replace each pixel colour with its binary code and join the rows. More rows and columns mean more pixels and more bits.',
      [
        'A 3 × 2 image with 1-bit depth stored row by row as 101 010 means row 1: black, white, black and row 2: white, black, white.',
        'With a 2-bit palette 00 = red, 01 = green, 10 = blue, 11 = white, the row 00 01 10 11 represents red, green, blue, white.',
        'A 4 × 4 image has 16 pixels. At 1 bit per pixel it needs 16 bits, which is 2 bytes.'
      ],
      [
        ['pixel code', 'The binary value stored for one pixel, whose length equals the colour depth.'],
        ['palette', 'A table mapping each binary pixel code to a colour.'],
        ['row order', 'Storing pixels one row at a time from left to right, then moving to the next row.'],
        ['1-bit image', 'An image with colour depth 1, so each pixel is 0 or 1 and there are two colours.']
      ],
      [
        ['How many bits represent one pixel at 2-bit colour depth?', '2;two', 'Colour depth 2 means 2 bits per pixel.', 'Colour depth = bits per pixel.'],
        ['How many colours can a 2-bit image use?', '4;four', '2^2 = 4 colours: 00, 01, 10 and 11.', 'Four binary patterns.'],
        ['What is stored in a palette?', 'colour for each binary code;maps codes to colours;mapping', 'A palette maps each binary pixel code to the colour it represents.', 'It links codes to colours.'],
        ['In a 1-bit image with 0 = white and 1 = black, what colour is code 1?', 'black', 'The palette says 1 = black.', 'Check the mapping.']
      ],
      [
        ['A 5 × 3 image at 1 bit per pixel needs how many bits?', 15, '5 × 3 × 1 = 15 bits.', 0, '15', 'Multiply width by height.'],
        ['A 10 × 10 image at 2 bits per pixel needs how many bytes?', 25, '10 × 10 × 2 = 200 bits; 200 / 8 = 25 bytes.', 0, '25', 'Find bits then divide by 8.']
      ],
      ['Using a 2-bit palette 00 = red, 01 = green, 10 = blue, 11 = white, what colours does 10 00 represent?', ['blue then red', 'green then blue', 'white then red', 'red then blue'], 0, '10 = blue and 00 = red, so the pixels are blue then red.', 'Look up each 2-bit code in the palette.'],
      {
        p: 'Explain how a simple bitmap image is stored using binary values and a palette.',
        kp: [
          ['image is a grid of pixels stored row by row', ['grid of pixels', 'pixels', 'row by row', 'each pixel']],
          ['each pixel uses a binary code of colour depth bits', ['binary code', 'bits per pixel', 'colour depth', 'binary value']],
          ['palette maps each code to a colour', ['palette', 'maps', 'colour table', 'colour for each code']],
          ['more pixels or greater depth means more bits', ['more bits', 'more pixels', 'larger file', 'more storage']]
        ], min: 3,
        model: 'A simple bitmap is stored as a grid of pixels, one row at a time. Each pixel has a binary code with a number of bits equal to the colour depth, such as 1 bit for 0 or 1. A palette maps each binary code to its colour. More pixels or a higher colour depth requires more bits.',
        w: 'Mention pixel grid, binary code per pixel, palette and bit count.',
        h: 'Pixels become binary codes; the palette tells the computer which colour each code means.'
      })
    ,
    L('analogue-digital-sound', '3.3.7', 'foundation',
      'Analogue and digital sound',
      'Explain how sound waves are sampled and converted between analogue and digital form.',
      'Sound in the real world is an analogue signal: a continuous wave that changes smoothly in air pressure over time. A microphone converts the sound wave into an electrical analogue signal. To store or process it in a computer it must be converted to digital form by an analogue-to-digital converter (ADC). The ADC measures (samples) the height of the wave at regular time intervals and rounds each measurement to a binary number. Sample rate is the number of samples taken per second, measured in hertz (Hz) or kilohertz (kHz). Bit depth (sample resolution) is the number of bits used for each sample. To play sound back, a digital-to-analogue converter (DAC) turns the digital samples into an analogue electrical signal that drives a speaker.',
      [
        'An ADC samples a microphone signal 44,100 times per second, so its sample rate is 44.1 kHz.',
        'With a bit depth of 16 bits, each sample is stored as a 16-bit binary number.',
        'A DAC converts stored digital samples back into a continuous analogue wave for loudspeakers or headphones.'
      ],
      [
        ['analogue signal', 'A continuous signal that can take any value, such as a sound wave.'],
        ['digital signal', 'A signal stored as discrete binary numbers, such as sound samples.'],
        ['ADC', 'Analogue-to-digital converter: samples an analogue signal and turns each sample into binary.'],
        ['DAC', 'Digital-to-analogue converter: turns digital samples back into a continuous analogue signal.']
      ],
      [
        ['What does ADC stand for?', 'analogue to digital converter;analogue-to-digital converter', 'ADC means analogue-to-digital converter.', 'It changes analogue to digital.'],
        ['What does DAC stand for?', 'digital to analogue converter;digital-to-analogue converter', 'DAC means digital-to-analogue converter.', 'It changes digital to analogue.'],
        ['What is sample rate measured in?', 'hertz;Hz;kHz;kilohertz;samples per second', 'Sample rate is samples per second, measured in hertz (Hz) or kHz.', 'Samples per second.'],
        ['What is bit depth in sound?', 'bits per sample;number of bits per sample;sample resolution', 'Bit depth is the number of bits used to store each sample.', 'Bits for each sample.']
      ],
      [
        ['A signal is sampled 8,000 times per second. What is the sample rate in kHz?', 8, '8,000 samples per second = 8 kHz.', 0, '8', 'Divide by 1,000.'],
        ['A sound is sampled for 4 seconds at 10,000 samples per second. How many samples are taken?', 40000, '4 × 10,000 = 40,000 samples.', 0, '40000', 'Multiply rate by time.']
      ],
      ['What is the purpose of an ADC when recording sound?', ['Converts a continuous analogue signal into digital samples', 'Converts digital samples into sound waves', 'Compresses the sound file', 'Increases the speaker volume'], 0, 'The ADC samples an analogue signal and converts each measurement into a binary number.', 'ADC = analogue to digital.'],
      {
        p: 'Explain how sound is converted from an analogue wave into digital data and back again.',
        kp: [
          ['sound is an analogue/continuous wave', ['analogue', 'analog', 'continuous wave', 'continuous signal']],
          ['ADC samples the wave at regular intervals and converts to binary', ['adc', 'analogue-to-digital', 'analogue to digital', 'samples', 'converts to binary']],
          ['sample rate is samples per second and bit depth is bits per sample', ['sample rate', 'bit depth', 'samples per second', 'bits per sample']],
          ['DAC converts digital samples back to analogue for a speaker', ['dac', 'digital-to-analogue', 'digital to analogue', 'speaker']]
        ], min: 3,
        model: 'Sound is an analogue continuous wave. An ADC samples the wave at regular intervals and converts each sample into a binary number using the bit depth. On playback, a DAC converts the digital samples back into an analogue signal that drives a speaker.',
        w: 'Mention ADC sampling into binary and DAC converting back to analogue.',
        h: 'ADC records samples; DAC plays them back as a wave.'
      })
    ,
    L('sampling-rate-resolution', '3.3.7', 'core',
      'Sample rate, bit depth and sound quality',
      'Explain how sample rate and bit depth affect the quality and file size of digitised sound.',
      'When a sound wave is sampled, the sample rate controls how many measurements are taken each second and the bit depth controls how accurately each measurement is stored. A higher sample rate captures rapid changes in the wave more closely, so high notes and detail are reproduced better, but more samples means a larger file. A higher bit depth gives each sample more possible values, reducing quantisation error and background noise, again increasing file size. Lower sample rate or bit depth gives smaller files but poorer quality: sounds may be distorted, muffled or have background hiss. For good music quality, typical values are 44.1 kHz and 16-bit or 24-bit depth. The Nyquist idea is that the sample rate must be at least twice the highest frequency to capture a sound, which is why human hearing up to about 20 kHz needs sample rates around 40 kHz or more.',
      [
        'Raising sample rate from 8 kHz to 44.1 kHz takes far more samples per second, improving quality and increasing file size.',
        'Raising bit depth from 8 bits to 16 bits gives 256 times as many possible sample values per sample (65,536 versus 256), reducing noise.',
        'Lowering bit depth to 4 bits on music makes quiet parts sound rough and noisy because each sample has only 16 possible levels.'
      ],
      [
        ['quantisation error', 'The difference between the true analogue value and the rounded digital sample value.'],
        ['sample rate', 'The number of samples taken each second; higher rates capture more detail in the wave.'],
        ['bit depth', 'The number of bits per sample; higher bit depth gives more possible values and less noise.'],
        ['audio quality', 'How faithfully the digitised sound reproduces the original wave.']
      ],
      [
        ['What happens to sound quality when sample rate increases?', 'it improves;better;higher quality;more detail', 'More samples per second capture the wave more accurately, so quality improves.', 'More measurements per second.'],
        ['What happens to file size when bit depth increases?', 'it increases;larger file;bigger', 'More bits per sample means more storage per sample, so the file is larger.', 'More bits per sample.'],
        ['What causes quantisation error?', 'rounding each sample to a limited number of values;rounding;too few bits;low bit depth', 'Each sample is rounded to the nearest available value, so low bit depth causes larger rounding errors.', 'Think rounding to available levels.'],
        ['Which settings give better quality: 8 kHz/8-bit or 44.1 kHz/16-bit?', '44.1 kHz/16-bit;44.1 kHz 16-bit;44.1 and 16', 'Higher sample rate and higher bit depth give better sound quality.', 'Higher numbers give better quality.']
      ],
      [
        ['How many possible sample values does 8-bit bit depth give?', 256, '2^8 = 256 possible values.', 0, '256', '2 raised to the power 8.'],
        ['How many possible sample values does 16-bit bit depth give?', 65536, '2^16 = 65,536 possible values.', 0, '65536', '2 raised to the power 16.']
      ],
      ['What is the effect of reducing sample rate from 44.1 kHz to 8 kHz?', ['Smaller file but worse quality, losing high-frequency detail', 'Larger file and better quality', 'Same file size and same quality', 'Smaller file and better quality'], 0, 'Fewer samples per second make the file smaller, but rapid changes and high frequencies are captured less accurately so quality drops.', 'Fewer samples means less data and less detail.'],
      {
        p: 'Explain how increasing sample rate and increasing bit depth each affect sound quality and file size.',
        kp: [
          ['higher sample rate takes more samples per second', ['more samples', 'samples per second', 'sample rate']],
          ['higher sample rate improves quality or captures more detail', ['better quality', 'improves quality', 'more detail', 'more accurate', 'captures changes']],
          ['higher bit depth gives more values per sample and less noise or quantisation error', ['more values', 'less noise', 'quantisation', 'more accurate', 'less distortion']],
          ['both increases increase file size', ['larger file', 'increases file size', 'bigger file', 'more storage']]
        ], min: 3,
        model: 'A higher sample rate takes more samples per second, capturing changes in the wave more accurately and improving quality. A higher bit depth gives more possible values per sample, reducing quantisation error and noise. Both increases make the file larger because more bits are stored each second.',
        w: 'For each setting say what increases and the effect on quality and file size.',
        h: 'Sample rate = samples per second; bit depth = values per sample; both improve quality and increase size.'
      })
    ,
    L('sound-file-size-calculations', '3.3.7', 'core',
      'Calculating sound file sizes',
      'Calculate uncompressed sound file size using sample rate × bit depth × duration, including mono and stereo.',
      'For uncompressed sound, file size in bits = sample rate (samples per second) × bit depth (bits per sample) × duration in seconds × number of channels. Mono has 1 channel and stereo has 2 channels. So for mono: file size in bits = sample rate × bit depth × duration; for stereo multiply by 2. Divide by 8 for bytes, by 8 × 1,000 for kB, and by 8 × 1,000,000 for MB. Always convert kHz to Hz by multiplying by 1,000, and minutes to seconds by multiplying by 60, before calculating. Sound file sizes are often large because there are tens of thousands of samples every second, which is why compression such as MP3 is used.',
      [
        'Mono 8,000 Hz, 8-bit, 10 seconds: 8,000 × 8 × 10 = 640,000 bits; / 8 = 80,000 bytes (80 kB).',
        'Stereo 44,100 Hz, 16-bit, 5 seconds: 44,100 × 16 × 5 × 2 = 7,056,000 bits; / 8 = 882,000 bytes (882 kB).',
        'Formula table:\n| Quantity | Formula |\n| --- | --- |\n| Bits | sample rate × bit depth × seconds × channels |\n| Bytes | bits ÷ 8 |\n| kB | bytes ÷ 1,000 |'
      ],
      [
        ['channels', 'The number of separate sound tracks: mono = 1, stereo = 2.'],
        ['mono', 'Single-channel sound, using one sample stream and half the storage of stereo.'],
        ['stereo', 'Two-channel sound (left and right), needing twice the bits of mono.'],
        ['sound file size formula', 'Sample rate × bit depth × duration × channels gives the size in bits.']
      ],
      [
        ['What is the formula for mono sound file size in bits?', 'sample rate × bit depth × duration;sample rate x bit depth x duration;sample rate x bit depth x time', 'Multiply samples per second by bits per sample by seconds.', 'Rate × depth × time.'],
        ['How many channels does stereo sound have?', '2;two', 'Stereo has 2 channels, left and right.', 'Left and right.'],
        ['How do you convert 20 kHz to Hz?', 'multiply by 1000;20000;× 1000', '1 kHz = 1,000 Hz, so 20 kHz = 20,000 Hz.', 'kilo means 1,000.'],
        ['How do you convert bits to bytes?', 'divide by 8;÷ 8;/ 8', 'There are 8 bits per byte, so divide by 8.', 'Eight bits make a byte.']
      ],
      [
        ['Mono 8,000 Hz, 8-bit, 10 seconds. What is the size in bytes?', 80000, '8,000 × 8 × 10 = 640,000 bits; / 8 = 80,000 bytes.', 0, '80000', 'Multiply the three values then divide by 8.'],
        ['Stereo 10,000 Hz, 16-bit, 2 seconds. What is the size in bytes?', 80000, '10,000 × 16 × 2 × 2 = 640,000 bits; / 8 = 80,000 bytes.', 0, '80000', 'Include a factor of 2 for stereo, then divide by 8.']
      ],
      ['A mono recording is 44,100 Hz, 16-bit and 2 seconds. What is its size in bytes?', ['176,400 bytes', '88,200 bytes', '352,800 bytes', '141,120 bytes'], 0, '44,100 × 16 × 2 = 1,411,200 bits; / 8 = 176,400 bytes.', 'Multiply 44,100 × 16 × 2 and divide by 8.'],
      {
        p: 'Explain how to calculate the file size in bytes of a 10-second stereo recording at 8,000 Hz and 16-bit depth.',
        kp: [
          ['multiply sample rate by bit depth by duration', ['8000 × 16 × 10', '8,000 × 16 × 10', 'sample rate × bit depth × duration', 'sample rate x bit depth x duration']],
          ['multiply by 2 for stereo channels', ['× 2', 'x 2', 'times 2', 'two channels', 'stereo']],
          ['bits value 2,560,000', ['2560000', '2,560,000']],
          ['divide by 8 to get 320,000 bytes', ['320000', '320,000', '320000 bytes', '320,000 bytes']]
        ], min: 3,
        model: 'For stereo, multiply sample rate × bit depth × duration × 2 channels: 8,000 × 16 × 10 × 2 = 2,560,000 bits. Then divide by 8 to convert bits to bytes: 2,560,000 / 8 = 320,000 bytes (320 kB).',
        w: 'Use rate × depth × seconds × 2 for stereo, then divide by 8.',
        h: '8,000 × 16 × 10 × 2 = 2,560,000 bits; ÷ 8 = 320,000 bytes.'
      })
    ,
    L('data-compression-purpose', '3.3.8', 'foundation',
      'Why data is compressed and lossy versus lossless',
      'Explain why data compression is used and compare lossy and lossless compression.',
      'Compression reduces the number of bits needed to store or transmit data. This saves storage space, reduces the time to send files over a network and lowers bandwidth use. Lossless compression keeps every bit of the original data so it can be restored exactly when decompressed. It is used for text files, program files, ZIP archives and some image formats such as PNG. Lossy compression permanently removes some data that humans are less likely to notice, giving much smaller files. It is used for photos (JPEG), music (MP3) and video, where losing small details is acceptable. Lossy compression cannot restore the original exactly, so it is not suitable for text or code where every character must be correct. Choosing a method depends on whether exact recovery is needed and how much size reduction is required.',
      [
        'A 20 MB photo saved as JPEG might become 3 MB with lossy compression; the original pixel data is partly discarded.',
        'A text document compressed into a ZIP file with lossless compression decompresses back to exactly the same characters.',
        'Sending an MP3 instead of WAV saves bandwidth, so the track downloads faster and uses less data.'
      ],
      [
        ['compression', 'Reducing the number of bits used to store or transmit data.'],
        ['lossless compression', 'Compression that allows the original data to be restored exactly when decompressed.'],
        ['lossy compression', 'Compression that permanently removes some data, so the original cannot be restored exactly.'],
        ['bandwidth', 'The amount of data that can be transmitted over a network in a given time.']
      ],
      [
        ['Why is data compressed?', 'save storage space;reduce file size;faster transmission;save bandwidth', 'Compression reduces file size, saving storage, speeding up transmission and using less bandwidth.', 'Think size, speed and space.'],
        ['Which type of compression is used for text files?', 'lossless;lossless compression', 'Text must be restored exactly, so lossless compression is used.', 'Text must not lose characters.'],
        ['Which type of compression is used for MP3 music?', 'lossy;lossy compression', 'MP3 uses lossy compression, discarding sound details people are less likely to notice.', 'Music and photos often use this.'],
        ['Can lossy compression restore the original file exactly?', 'no', 'Lossy compression permanently removes data, so the original cannot be restored exactly.', 'Data is permanently removed.']
      ],
      [
        ['A 20 MB image is compressed to 4 MB. What is its new size in MB?', 4, 'Given directly: 4 MB.', 0, '4', 'Read the new size from the question.'],
        ['A file is 50 MB and compresses to 10 MB. By how many MB was it reduced?', 40, '50 - 10 = 40 MB reduction.', 0, '40', 'Subtract the new size from the original.']
      ],
      ['Which statement about lossless compression is true?', ['It allows the original file to be reconstructed exactly', 'It permanently removes some details to make files much smaller', 'It only works on images', 'It always gives smaller files than lossy compression'], 0, 'Lossless compression preserves all the data, so decompression restores the exact original file.', 'Lossless means no data is lost.'],
      {
        p: 'Explain why compression is used and give one difference between lossy and lossless compression.',
        kp: [
          ['compression reduces file size', ['reduces file size', 'smaller file', 'fewer bits', 'less storage']],
          ['saves storage or bandwidth or speeds up transmission', ['storage', 'bandwidth', 'faster', 'quicker', 'transmission', 'download']],
          ['lossless restores the original exactly', ['lossless', 'restored exactly', 'no data lost', 'original file']],
          ['lossy permanently removes data or cannot restore exactly', ['lossy', 'permanently', 'removes data', 'cannot be restored', 'cannot restore', 'not exact']]
        ], min: 3,
        model: 'Compression reduces the number of bits needed to store or transmit data, which saves storage space, uses less bandwidth and makes transfers faster. Lossless compression allows the exact original file to be restored when decompressed, while lossy compression permanently removes some data and cannot restore the exact original.',
        w: 'State why compression helps and contrast exact recovery with permanent data removal.',
        h: 'Compression saves space and bandwidth; lossless = exact, lossy = data removed.'
      })
    ,
    L('huffman-trees-codes', '3.3.8', 'core',
      'Huffman coding and code trees',
      'Build a Huffman tree from character frequencies and read off prefix-free binary codes.',
      'Huffman coding is a lossless compression method that gives shorter binary codes to the most frequent characters and longer codes to rare ones. To build a Huffman tree, list each character with its frequency. Repeatedly take the two smallest frequencies, join them under a new parent node whose frequency is their sum, and put the parent back in the list. Repeat until one root node remains. Label each left branch 0 and each right branch 1 (or the other way round, as long as you are consistent). Read the code for a character by following the path from the root to that character and writing the branch labels. Huffman codes are prefix-free: no character code is the start of another character code, so a stream of bits can be decoded without separators. Decoding follows the tree from the root, outputting a character each time a leaf is reached. Both sides must use the same tree to decode correctly.',
      [
        'Build a tree for A:5, B:2, C:1. Join C(1) and B(2) to make node 3; join A(5) and node 3 to make root 8. With left=0, right=1: A = 0, B = 11, C = 10.',
        'A Huffman tree for A:3, B:2, C:1, D:1: join C and D (2), join B with CD (4), join A with BCD (7); codes A=0, B=10, C=110, D=111.',
        'Decode 01110 using that tree: 0 → A, 111 → D, 10 → B, giving ADB.',
        'A message with codes A=0, B=10, C=110, D=111 and data ABAC uses 1+2+1+3 = 7 bits.'
      ],
      [
        ['Huffman coding', 'A lossless compression method that assigns short binary codes to frequent characters and longer codes to rare characters.'],
        ['frequency', 'How often a character occurs in the data; more frequent characters get shorter codes.'],
        ['prefix-free code', 'A code where no character code is the beginning of another, so no separators are needed.'],
        ['Huffman tree', 'A binary tree with characters at the leaves; the path from root to leaf gives each character code.']
      ],
      [
        ['Which characters get the shortest Huffman codes?', 'most frequent;the most frequent;most common', 'Frequent characters are merged later and sit nearer the root, so their codes are shorter.', 'Think about compression benefit.'],
        ['What does prefix-free mean?', 'no code is the start of another;one code is not the prefix of another;no code begins another code', 'No character code is the start of a longer character code, so decoding is unambiguous.', 'Codes cannot start each other.'],
        ['When building a Huffman tree, which two nodes are joined first?', 'the two smallest frequencies;two lowest frequencies;lowest frequencies', 'Repeatedly combine the two nodes with the smallest frequencies.', 'Start with the least frequent.'],
        ['How do you read each character code from the tree?', 'follow the path from root to leaf, left 0 right 1;path from root to leaf;left 0 right 1', 'Trace from the root to the character leaf and record 0 for left and 1 for right.', 'Path from root to leaf.']
      ],
      [
        ['In a Huffman tree with left=0 and right=1, how many bits is the code for a leaf reached by left, left, right?', 3, 'Each branch adds 1 bit, so 3 branches = 3 bits (001).', 0, '3', 'Count the branches on the path.'],
        ['A character has frequency 10 and another has 4. How many nodes are combined in the first merge?', 2, 'Each merge joins two nodes with the smallest frequencies.', 0, '2', 'A merge combines two nodes.']
      ],
      ['Why does Huffman coding compress data effectively?', ['Frequent characters get short codes and rare characters get longer codes', 'All characters always get the same length code', 'It removes vowels from the text', 'It stores each character as 8 bits'], 0, 'Huffman coding gives the shortest codes to the most frequent characters, reducing the total number of bits.', 'Think frequency-based code lengths.'],
      {
        p: 'Explain how a Huffman tree is built and how codes are obtained from it.',
        kp: [
          ['list characters with their frequencies', ['frequency', 'frequencies', 'how often']],
          ['repeatedly join the two smallest frequencies', ['two smallest', 'two lowest', 'smallest frequencies', 'lowest frequencies']],
          ['new node has sum of frequencies', ['sum', 'combined', 'added', 'total']],
          ['left branch 0 and right branch 1; follow path root to leaf for code', ['left 0', 'right 1', 'left = 0', 'right = 1', 'path from root to leaf']],
          ['most frequent characters get shortest codes or prefix-free', ['shortest', 'most frequent', 'prefix-free', 'prefix free']]
        ], min: 3,
        model: 'List each character with its frequency. Repeatedly join the two smallest frequencies under a parent node whose frequency is their sum until one root remains. Label left branches 0 and right branches 1. Follow the path from the root to each character leaf to get its code. Frequent characters have shorter codes, and the codes are prefix-free.',
        w: 'Mention repeatedly merging the two lowest frequencies and reading paths as 0/1.',
        h: 'Merge two lowest, add frequencies, repeat; left=0, right=1; read root to leaf.'
      }, { rich: true,
        analogy: 'A Huffman tree is like planning shortest roads from a town centre (root) to houses (characters). Houses visited most often (frequent letters) should be close to the centre so most trips are short. Rarely visited houses can be further away. The route directions (left 0, right 1) give each character its unique address.',
        formal: 'Step 1: list characters with frequencies in ascending order. Step 2: remove the two smallest and create a parent node with their sum; attach them as left and right children. Step 3: put the parent back and repeat until one root node remains. Step 4: label left edges 0 and right edges 1. Step 5: for each character, read the edge labels from the root to its leaf. Step 6: decode a bit stream by walking the tree from the root, outputting a character whenever a leaf is reached and restarting at the root.',
        faded: {
          prompt: 'Complete the last step: for A:5, B:2, C:1, C and B merge to node 3, then A(5) and node 3 merge to root 8. With left=0 and right=1, what is the code for B if B is the right child of node 3?',
          steps: ['Smallest frequencies are C(1) and B(2), so they merge to node 3.', 'Node 3 is the right child of root 8, so the first bit is 1.', 'B is the right child of node 3, so the next bit is 1.', 'Read the path to B: right then right.'],
          answer: '11', accept: ['11'],
          hint: 'Right branch is 1 at both steps.',
          why: 'Root to node 3 is right (1), then node 3 to B is right (1), so B = 11.'
        },
        misconception: 'cs-compression',
        reteach: 'Build a Huffman tree by joining the two smallest frequencies repeatedly. Label left 0 and right 1. Read each code along the path from the root to the character.',
        teachBack: [
          'Huffman coding is lossless and gives short codes to frequent characters.',
          'Build the tree by repeatedly joining the two smallest frequencies.',
          'Read codes from root to leaf, using 0 for left and 1 for right.',
          'Huffman codes are prefix-free, so no separators are needed.'
        ]
      })
    ,
    L('huffman-bit-calculations', '3.3.8', 'core',
      'Huffman coding calculations',
      'Calculate the number of bits used by Huffman codes and compare it with fixed-length codes.',
      'Once characters have Huffman codes, the total number of bits is found by multiplying each character code length by how many times that character occurs, then adding the results. Fixed-length codes use the same number of bits for every character: for n different characters, each code needs ceil(log2 n) bits. For example, 4 characters need 2 bits each with fixed-length codes, so a 10-character message uses 20 bits. With Huffman coding, the same message might use fewer bits because frequent characters have shorter codes. The saving is fixed-length total minus Huffman total. Remember that a Huffman tree must be stored or known by the receiver to decode, which adds a small overhead to the compressed file.',
      [
        'Codes A=0, B=10, C=11. Message ABAC has lengths 1, 2, 1, 2 bits: 1+2+1+2 = 6 bits.',
        'If the fixed-length code uses 2 bits per character, ABAC would use 4 × 2 = 8 bits. Huffman saves 8 - 6 = 2 bits.',
        'For frequencies A:5, B:2, C:1 with codes A=0, B=11, C=10, the total bits = 5×1 + 2×2 + 1×2 = 11 bits.'
      ],
      [
        ['fixed-length code', 'A code where every character uses the same number of bits, such as 8-bit ASCII.'],
        ['Huffman total bits', 'Sum of (frequency × code length) for every character in the message.'],
        ['bit saving', 'Fixed-length total bits minus Huffman total bits.'],
        ['overhead', 'Extra data stored with compressed data, such as the code tree, that reduces the net saving.']
      ],
      [
        ['How do you calculate total bits for a Huffman-coded message?', 'multiply each frequency by code length then add;frequency × code length;multiply and add', 'Total bits = sum of frequency × code length for each character.', 'Frequency times length, then add.'],
        ['How many bits per character does a fixed-length code need for 4 characters?', '2;two', 'log2(4) = 2 bits, since 2^2 = 4 codes.', '2^2 = 4.'],
        ['How many bits per character does a fixed-length code need for 8 characters?', '3;three', '2^3 = 8, so 3 bits per character.', '2^3 = 8.'],
        ['With A=0, B=10, C=11, what is the total bits for AAB?', '1+1+2=4;4 bits;4', 'A is 1 bit twice and B is 2 bits once: 1+1+2 = 4 bits.', 'Add the code lengths.']
      ],
      [
        ['Codes A=0, B=10, C=11. How many bits is the message ABAC?', 6, 'A(1) + B(2) + A(1) + C(2) = 6 bits.', 0, '6', 'Add code lengths 1+2+1+2.'],
        ['Frequencies A:5, B:2, C:1; codes A=0, B=11, C=10. What is the total number of bits?', 11, '5×1 + 2×2 + 1×2 = 5 + 4 + 2 = 11 bits.', 0, '11', 'Multiply each frequency by its code length and add.']
      ],
      ['With codes A=0, B=10, C=11, how many bits are saved by Huffman coding for ABAC compared with a 2-bit fixed-length code?', ['2 bits', '4 bits', '6 bits', '8 bits'], 0, 'Fixed length: 4 characters × 2 bits = 8 bits. Huffman: 6 bits. Saving = 8 - 6 = 2 bits.', 'Compare 8 fixed bits with 6 Huffman bits.'],
      {
        p: 'Explain how to calculate the total bits used by a Huffman-coded message.',
        kp: [
          ['multiply frequency of each character by its code length', ['multiply', 'frequency', 'code length', 'times']],
          ['add all the results', ['add', 'sum', 'total']],
          ['compare with fixed length (length × number of characters) to find saving', ['fixed length', 'fixed-length', 'number of characters', 'saving']],
          ['mention tree/overhead must be stored', ['tree', 'overhead', 'stored', 'receiver']]
        ], min: 3,
        model: 'For each character, multiply its frequency in the message by the length of its Huffman code in bits, then add all the results to get the total bits. Compare this with a fixed-length code by multiplying the number of characters by the fixed code length to find the saving. The tree or code table also needs to be stored so the receiver can decode.',
        w: 'Say frequency × code length, add, then compare with fixed length.',
        h: 'Sum frequency × code length; fixed length = characters × bits per character.'
      })
    ,
    L('run-length-encoding', '3.3.8', 'core',
      'Run-length encoding',
      'Encode and decode data with run-length encoding and explain when it compresses well.',
      'Run-length encoding (RLE) is a lossless compression method that replaces repeated consecutive values (runs) with one value followed by the number of times it repeats. For example, the pixels 000001111100 could be stored as 0×5, 1×5, 0×2, or in a simple text form 050512 (value 0 repeated 5, value 1 repeated 5, value 0 repeated 2). RLE works very well on images or data with long runs of the same value, such as simple logos, black-and-white scans or bitmap icons, because each long run becomes just two numbers. It works poorly on data with lots of variation, such as detailed photos, because short runs may take more space than the original. RLE is lossless: decoding rebuilds the exact original data.',
      [
        'Encode the pixel row 111100001111 with RLE: four 1s, four 0s, four 1s → 14 04 14 (or 1×4, 0×4, 1×4).',
        'Decode 03 12 01: three 0s, two 1s and one 0, giving the original row 000110.',
        'A row of 20 identical pixels becomes just two numbers under RLE, saving 18 values; a row alternating 01010101 stays almost the same length.'
      ],
      [
        ['run', 'A sequence of consecutive identical values in data.'],
        ['run-length encoding', 'A lossless method that stores each run as a value and a repeat count.'],
        ['RLE lossless', 'RLE can be decoded back to the exact original data.'],
        ['when RLE works best', 'Data with long runs of the same value, such as simple images with large areas of one colour.']
      ],
      [
        ['What are the two parts stored for each run in RLE?', 'the value and the count;value and repeat count;value and number', 'RLE stores the repeated value and how many times it occurs.', 'What and how many.'],
        ['Is run-length encoding lossy or lossless?', 'lossless', 'RLE can be decoded back to the exact original data.', 'Nothing is discarded.'],
        ['When does RLE compress poorly?', 'when data has many short runs or alternating values;lots of variation;detailed photos;short runs', 'Lots of short runs need value and count for almost every item, so little or no saving occurs.', 'When values change constantly.'],
        ['How would RLE encode 000111?', '0 three times and 1 three times;03 13;3 zeros 3 ones', 'Two runs: three 0s and three 1s, stored as 03 13 (or 0×3, 1×3).', 'Two runs of three.']
      ],
      [
        ['Encode 111100 with RLE as value-count pairs. How many 0s are there in the data?', 2, '111100 has four 1s and two 0s.', 0, '2', 'Count the zeros at the end.'],
        ['Decode 05 13 02 using value-count format (0 repeated 5, 1 repeated 3, 0 repeated 2). How many 1s are in the decoded data?', 3, 'The run 13 means three 1s.', 0, '3', 'Look at the count after value 1.']
      ],
      ['Which image is compressed best by run-length encoding?', ['A simple black-and-white logo with large solid areas', 'A detailed photograph with many shades', 'A random noise pattern', 'A gradient with every pixel a different colour'], 0, 'Large solid areas give long runs of one value, which RLE stores as one value and one count.', 'Long runs of same value compress best.'],
      {
        p: 'Explain how run-length encoding works and state one type of data it compresses well and one type it compresses poorly.',
        kp: [
          ['replaces runs of repeated values with value and count', ['repeated', 'run', 'value and count', 'count', 'number of times']],
          ['lossless or decodes exactly', ['lossless', 'exact', 'rebuild']],
          ['compresses well: simple images, logos, long runs of same value', ['logo', 'simple image', 'solid colour', 'long runs', 'black and white', 'icons']],
          ['compresses poorly: detailed photos or many short runs', ['photo', 'detailed', 'short runs', 'changing', 'alternating', 'variation']]
        ], min: 3,
        model: 'Run-length encoding stores each run of identical consecutive values as the value followed by how many times it repeats. It is lossless. It compresses simple images with long runs such as logos well, but compresses detailed photos with few repeated values poorly.',
        w: 'Describe value + count, then contrast simple images with detailed photos.',
        h: 'Repeated values become value and count; good for long runs, poor for short runs.'
      })
  ];
});
