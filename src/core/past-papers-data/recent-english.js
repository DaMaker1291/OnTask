/*
 * Round 24 real recent past-paper questions for English Language A (4EA1) and
 * English Literature (4ET1), 2023-2025 series. Every prompt and mark-scheme
 * point was checked against the official question paper and mark scheme PDFs
 * named in each question. Level bands are copied from the mark scheme for the
 * question used; OnTask's key-point whiteboard check is separate from the exam
 * level and does not claim to award an exam level.
 */
'use strict';

const Bank = require('../lesson-bank');
const Lesson = require('../lesson');
const ALL = Bank.allLessons().map(function (r) { return Lesson.cleanLesson(r, { source: 'builtin' }); });

function ids(prefix, unitRe) {
  return ALL.filter(function (l) {
    return l.id.indexOf(prefix) === 0 && unitRe.test(l.unitTitle || '');
  }).map(function (l) { return l.id; });
}
const IDS = {
  langP1A: ids('english-language-course-', /Language Paper 1 Section A/),
  langP1B: ids('english-language-course-', /Language Paper 1 Section B/),
  langP2A: ids('english-language-course-', /Language Paper 2 Section A/),
  langP2B: ids('english-language-course-', /Language Paper 2 Section B/),
  langSkills: ids('english-language-course-', /Language exam skills/),
  litInspector: ids('english-literature-course-', /An Inspector Calls/),
  litMacbeth: ids('english-literature-course-', /Macbeth/),
  litPoetry: ids('english-literature-course-', /poetry/i),
  litKlara: ids('english-literature-course-', /Klara/),
  litSkills: ids('english-literature-course-', /Literature exam skills/)
};
function withIds(base, extra) {
  return base.concat(extra || []).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
}

const P = {
  ea01Jan23: {
    board: 'Edexcel', code: '4EA1', paperCode: '4EA1/01', session: 'Jan 2023', year: 2023,
    paperTitle: 'Pearson Edexcel International GCSE English Language A, Paper 1: Non-fiction Texts and Transactional Writing (4EA1/01), January 2023',
    url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/English%20Language%20A/2016/exam-materials/4ea1-01-que-20230113.pdf',
    markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/English%20Language%20A/2016/exam-materials/4ea1-01-rms-20230302.pdf'
  },
  ea01Jun24: {
    board: 'Edexcel', code: '4EA1', paperCode: '4EA1/01', session: 'Jun 2024', year: 2024,
    paperTitle: 'Pearson Edexcel International GCSE English Language A, Paper 1: Non-fiction Texts and Transactional Writing (4EA1/01), June 2024',
    url: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Language-A/2016/Exam-materials/4ea1-01-que-20240524.pdf',
    markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Language-A/2016/Exam-materials/4ea1-01-rms-20240822.pdf'
  },
  ea02Jan23: {
    board: 'Edexcel', code: '4EA1', paperCode: '4EA1/02', session: 'Jan 2023', year: 2023,
    paperTitle: 'Pearson Edexcel International GCSE English Language A, Paper 2: Poetry and Prose Texts and Imaginative Writing (4EA1/02), January 2023',
    url: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/English%20Language%20A/2016/exam-materials/4ea1-02-que-20230120.pdf',
    markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/English%20Language%20A/2016/exam-materials/4ea1-02-rms-20230302.pdf'
  },
  ea02Jun23: {
    board: 'Edexcel', code: '4EA1', paperCode: '4EA1/02', session: 'Jun 2023', year: 2023,
    paperTitle: 'Pearson Edexcel International GCSE English Language A, Paper 2: Poetry and Prose Texts and Imaginative Writing (4EA1/02), June 2023',
    url: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Language-A/2016/Exam-materials/4ea1-02-que-20230613.pdf',
    markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Language-A/2016/Exam-materials/4ea1-02-rms-20230824.pdf'
  },
  ea02Nov23: {
    board: 'Edexcel', code: '4EA1', paperCode: '4EA1/02', session: 'Nov 2023', year: 2023,
    paperTitle: 'Pearson Edexcel International GCSE English Language A, Paper 2: Poetry and Prose Texts and Imaginative Writing (4EA1/02), November 2023',
    url: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Language-A/2016/Exam-materials/4ea1-02-que-20231110.pdf',
    markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Language-A/2016/Exam-materials/4ea1-02-rms-20240125.pdf'
  },
  et01Jun24: {
    board: 'Edexcel', code: '4ET1', paperCode: '4ET1/01', session: 'Jun 2024', year: 2024,
    paperTitle: 'Pearson Edexcel International GCSE English Literature, Paper 1: Poetry and Modern Prose (4ET1/01), June 2024',
    url: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Literature/2016/Exam-materials/4et1-01-que-20240514.pdf',
    markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Literature/2016/Exam-materials/4et1-01-rms-20240822.pdf'
  },
  et01Nov24: {
    board: 'Edexcel', code: '4ET1', paperCode: '4ET1/01', session: 'Nov 2024', year: 2024,
    paperTitle: 'Pearson Edexcel International GCSE English Literature, Paper 1: Poetry and Modern Prose (4ET1/01), November 2024',
    url: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Literature/2016/Exam-materials/4et1-01-que-20241105.pdf',
    markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Literature/2016/Exam-materials/4et1-01-rms-20250123.pdf'
  },
  et02Nov23: {
    board: 'Edexcel', code: '4ET1', paperCode: '4ET1/02', session: 'Nov 2023', year: 2023,
    paperTitle: 'Pearson Edexcel International GCSE English Literature, Paper 2: Modern Drama and Literary Heritage Texts (4ET1/02), November 2023',
    url: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Literature/2016/Exam-materials/4et1-02-que-20231125.pdf',
    markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Literature/2016/Exam-materials/4et1-02-rms-20240125.pdf'
  },
  et02Jun24: {
    board: 'Edexcel', code: '4ET1', paperCode: '4ET1/02', session: 'Jun 2024', year: 2024,
    paperTitle: 'Pearson Edexcel International GCSE English Literature, Paper 2: Modern Drama and Literary Heritage Texts (4ET1/02), June 2024',
    url: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Literature/2016/Exam-materials/4et1-02-que-20240521.pdf',
    markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Literature/2016/Exam-materials/4et1-02-rms-20240822.pdf'
  },
  et02Jun25: {
    board: 'Edexcel', code: '4ET1', paperCode: '4ET1/02', session: 'Jun 2025', year: 2025,
    paperTitle: 'Pearson Edexcel International GCSE English Literature, Paper 2: Modern Drama and Literary Heritage Texts (4ET1/02), June 2025',
    url: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Literature/2016/Exam-materials/4et1-02-que-20250521.pdf',
    markSchemeUrl: 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Literature/2016/Exam-materials/4et1-02-rms-20250821.pdf'
  }
};

function b(ao, level, marks, descriptor) { return { ao: ao, level: level, marks: marks, descriptor: descriptor }; }

const BANDS = {
  ea01q4: [
    b('AO2', 'Level 1', '1–2', 'Basic identification and little understanding of the language and/or structure used by writers to achieve effects. The use of references is limited.'),
    b('AO2', 'Level 2', '3–4', 'Some understanding of and comment on language and structure and how these are used by writers to achieve effects, including use of vocabulary. The selection of references is valid, but not developed.'),
    b('AO2', 'Level 3', '5–7', 'Clear understanding and explanation of language and structure and how these are used by writers to achieve effects, including use of vocabulary and sentence structure. The selection of references is appropriate and relevant to the points being made.'),
    b('AO2', 'Level 4', '8–10', 'Thorough understanding and exploration of language and structure and how these are used by writers to achieve effects, including use of vocabulary, sentence structure and other language features. The selection of references is detailed, appropriate and fully supports the points being made.'),
    b('AO2', 'Level 5', '11–12', 'Perceptive understanding and analysis of language and structure and how these are used by writers to achieve effects, including use of vocabulary, sentence structure and other language features. The selection of references is discriminating and clarifies the points being made.')
  ],
  ea01q5: [
    b('AO3', 'Level 1', '1–4', 'The response does not compare the texts. Description of writers’ ideas and perspectives, including theme, language and/or structure. The use of references is limited.'),
    b('AO3', 'Level 2', '5–8', 'The response considers obvious comparisons between the texts. Comment on writers’ ideas and perspectives, including theme, language and/or structure. The selection of references is valid, but not developed. NB: candidates who have considered only ONE text may only achieve a mark up to the top of Level 2.'),
    b('AO3', 'Level 3', '9–13', 'The response considers a range of comparisons between the texts. Explanation of writers’ ideas and perspectives, including theme, language and/or structure. The selection of references is appropriate and relevant to the points being made.'),
    b('AO3', 'Level 4', '14–18', 'The response considers a wide range of comparisons between the texts. Exploration of writers’ ideas and perspectives, including how theme, language and/or structure are used across the texts. References are balanced across both texts and fully support the points being made.'),
    b('AO3', 'Level 5', '19–22', 'The response considers a varied and comprehensive range of comparisons between the texts. Analysis of writers’ ideas and perspectives, including how theme, language and/or structure are used across the texts. References are balanced across both texts; they are discriminating and fully support the points being made.')
  ],
  trans45: [
    b('AO4', 'Level 1', '1–5', 'Communication is at a basic level, and limited in clarity. Little awareness is shown of the purpose of the writing and the intended reader. Little awareness of form, tone and register.'),
    b('AO4', 'Level 2', '6–11', 'Communicates in a broadly appropriate way. Shows some grasp of the purpose and of the expectations/requirements of the intended reader. Straightforward use of form, tone and register.'),
    b('AO4', 'Level 3', '12–17', 'Communicates clearly. Shows a clear sense of purpose and understanding of the expectations/requirements of the intended reader. Appropriate use of form, tone and register.'),
    b('AO4', 'Level 4', '18–22', 'Communicates successfully. A secure realisation of purpose and the expectations/requirements of the intended reader. Effective use of form, tone and register.'),
    b('AO4', 'Level 5', '23–27', 'Communication is perceptive and subtle. Task is sharply focused on purpose and the expectations/requirements of the intended reader. Sophisticated use of form, tone and register.'),
    b('AO5', 'Level 1', '1–3', 'Expresses information and ideas, with limited use of structural and grammatical features. Uses basic vocabulary, often misspelt. Uses punctuation with basic control, creating undeveloped, often repetitive, sentence structures.'),
    b('AO5', 'Level 2', '4–7', 'Expresses and orders information and ideas; uses paragraphs and a range of structural and grammatical features. Uses some correctly spelt vocabulary, e.g. words with regular patterns such as prefixes, suffixes, double consonants. Uses punctuation with some control, creating a range of sentence structures, including coordination and subordination.'),
    b('AO5', 'Level 3', '8–11', 'Develops and connects appropriate information and ideas; structural and grammatical features and paragraphing make the meaning clear. Uses a varied vocabulary and spells words containing irregular patterns correctly. Uses accurate and varied punctuation, adapting sentence structures as appropriate.'),
    b('AO5', 'Level 4', '12–15', 'Manages information and ideas, with structural and grammatical features used cohesively and deliberately across the text. Uses a wide, selective vocabulary with only occasional spelling errors. Positions a range of punctuation for clarity, managing sentence structures for deliberate effect.'),
    b('AO5', 'Level 5', '16–18', 'Manipulates complex ideas, utilising a range of structural and grammatical features to support coherence and cohesion. Uses extensive vocabulary strategically; rare spelling errors do not detract from overall meaning. Punctuates writing with accuracy to aid emphasis and precision, using a range of sentence structures accurately and selectively to achieve particular effects.')
  ],
  p2q1: [
    b('AO1/AO2', 'Level 1', '1–6', 'Basic understanding of the text. Selection and interpretation of information/ideas/perspectives is limited. Basic identification and little understanding of the language and/or structure used by writers to achieve effects. The use of references is limited.'),
    b('AO1/AO2', 'Level 2', '7–12', 'Some understanding of the text. Selection and interpretation of information/ideas/perspectives is valid, but not developed. Some understanding of and comment on language and structure and how these are used by writers to achieve effects, including use of vocabulary. The selection of references is valid, but not developed.'),
    b('AO1/AO2', 'Level 3', '13–18', 'Sound understanding of the text. Selection and interpretation of information/ideas/perspectives is appropriate and relevant to the points being made. Clear understanding and explanation of language and structure and how these are used by writers to achieve effects, including use of vocabulary and sentence structure. The selection of references is appropriate and relevant to the points being made.'),
    b('AO1/AO2', 'Level 4', '19–24', 'Sustained understanding of the text. Selection and interpretation of information/ideas/perspectives is appropriate, detailed and fully supports the points being made. Thorough understanding and exploration of language and structure and how these are used by writers to achieve effects, including use of vocabulary, sentence structure and other language features. The selection of references is detailed, appropriate and fully supports the points being made.'),
    b('AO1/AO2', 'Level 5', '25–30', 'Perceptive understanding of the text. Selection and interpretation of information/ideas/perspectives is apt and is persuasive in clarifying the points being made. Perceptive understanding and analysis of language and structure and how these are used by writers to achieve effects, including use of vocabulary, sentence structure and other language features. The selection of references is discriminating and clarifies the points being made.')
  ],
  p2writing: [
    b('AO4', 'Level 1', '1–3', 'Communication is at a basic level, and limited in clarity. Little awareness is shown of the purpose of the writing and the intended reader. Little awareness of form, tone and register.'),
    b('AO4', 'Level 2', '4–7', 'Communicates in a broadly appropriate way. Shows some grasp of the purpose and of the expectations/requirements of the intended reader. Straightforward use of form, tone and register.'),
    b('AO4', 'Level 3', '8–11', 'Communicates clearly. Shows a clear sense of purpose and understanding of the expectations/requirements of the intended reader. Appropriate use of form, tone and register.'),
    b('AO4', 'Level 4', '12–15', 'Communicates successfully. A secure realisation of purpose and the expectations/requirements of the intended reader. Effective use of form, tone and register.'),
    b('AO4', 'Level 5', '16–18', 'Communication is perceptive and subtle. Task is sharply focused on purpose and the expectations/requirements of the intended reader. Sophisticated use of form, tone and register.'),
    b('AO5', 'Level 1', '1–2', 'Expresses information and ideas, with limited use of structural and grammatical features. Uses basic vocabulary, often misspelt. Uses punctuation with basic control, creating undeveloped, often repetitive, sentence structures.'),
    b('AO5', 'Level 2', '3–4', 'Expresses and orders information and ideas; uses paragraphs and a range of structural and grammatical features. Uses some correctly spelt vocabulary, e.g. words with regular patterns such as prefixes, suffixes, double consonants. Uses punctuation with some control, creating a range of sentence structures, including coordination and subordination.'),
    b('AO5', 'Level 3', '5–7', 'Develops and connects appropriate information and ideas; structural and grammatical features and paragraphing make the meaning clear. Uses a varied vocabulary and spells words containing irregular patterns correctly. Uses accurate and varied punctuation, adapting sentence structures as appropriate.'),
    b('AO5', 'Level 4', '8–10', 'Manages information and ideas, with structural and grammatical features used cohesively and deliberately across the text. Uses a wide, selective vocabulary with only occasional spelling errors. Positions a range of punctuation for clarity, managing sentence structures for deliberate effect.'),
    b('AO5', 'Level 5', '11–12', 'Manipulates complex ideas, utilising a range of structural and grammatical features to support coherence and cohesion. Uses extensive vocabulary strategically; rare spelling errors do not detract from overall meaning. Punctuates writing with accuracy to aid emphasis and precision, using a range of sentence structures accurately and selectively to achieve particular effects.')
  ],
  litP2SecA: [
    b('AO1/AO2', 'Level 1', '1–6', 'Limited knowledge and understanding of the text. The response is simple with little evidence of personal engagement or critical style. Minimal identification of language, form and structure. Limited use of relevant examples in support.'),
    b('AO1/AO2', 'Level 2', '7–12', 'Some knowledge and understanding of the text. The response may be largely narrative with some evidence of personal engagement or critical style. Some comment on the language, form and structure. Some use of relevant examples in support.'),
    b('AO1/AO2', 'Level 3', '13–18', 'Sound knowledge and understanding of the text. The response shows relevant personal engagement and an appropriate critical style. Sound understanding of language, form and structure. Use of clearly relevant examples in support.'),
    b('AO1/AO2', 'Level 4', '19–24', 'Thorough knowledge and understanding of the text. The response shows thorough personal engagement and a sustained critical style. Sustained analysis of language, form and structure. Use of fully relevant examples in support.'),
    b('AO1/AO2', 'Level 5', '25–30', 'Assured knowledge and understanding of the text. The response shows assured personal engagement and a perceptive critical style. Cohesive evaluation of language, form and structure. Discriminating use of relevant examples in support.')
  ],
  litP2SecB: [
    b('AO1/AO2/AO4', 'Level 1', '1–6', 'Limited knowledge and understanding of the text. The response is simple with little evidence of personal engagement or critical style. Minimal identification of language, form and structure. There is little comment on the relationship between text and context. Limited use of relevant examples in support.'),
    b('AO1/AO2/AO4', 'Level 2', '7–12', 'Some knowledge and understanding of the text. The response may be largely narrative with some evidence of personal engagement or critical style. Some comment on the language, form and structure. There is some comment on the relationship between text and context. Some use of relevant examples in support.'),
    b('AO1/AO2/AO4', 'Level 3', '13–18', 'Sound knowledge and understanding of the text. The response shows relevant personal engagement and an appropriate critical style. Sound understanding of language, form and structure. There is relevant comment on the relationship between text and context. Use of clearly relevant examples in support.'),
    b('AO1/AO2/AO4', 'Level 4', '19–24', 'Thorough knowledge and understanding of the text. The response shows thorough personal engagement and a sustained critical style. Sustained analysis of language, form and structure. There is a detailed awareness of the relationship between text and context. Use of fully relevant examples in support.'),
    b('AO1/AO2/AO4', 'Level 5', '25–30', 'Assured knowledge and understanding of the text. The response shows assured personal engagement and a perceptive critical style. Cohesive evaluation of language, form and structure. Understanding of the relationship between text and context is integrated convincingly into the response. Discriminating use of relevant examples in support.')
  ],
  litUnseen: [
    b('AO2', 'Level 1', '1–4', 'The response is simple and the identification of language, form and structure used by the writer is minimal. Limited use of relevant examples to support the response.'),
    b('AO2', 'Level 2', '5–8', 'The response may be largely descriptive, with some comment on the language, form and structure used by the writer. Some use of relevant examples to support the response.'),
    b('AO2', 'Level 3', '9–12', 'The response shows an understanding of the range of language, form and structure used by the writer and links these to their effect on the reader. Use of clearly relevant examples to support the response.'),
    b('AO2', 'Level 4', '13–16', 'The response is focused and detailed, and the analysis of the language, form and structure used by the writer and their effect on the reader is sustained. Use of fully relevant examples to support the response.'),
    b('AO2', 'Level 5', '17–20', 'The response is a cohesive evaluation of the interrelationship of the language, form and structure used by the writer and their effect on the reader. Discriminating use of relevant examples to support the response.')
  ],
  litAnth: [
    b('AO2/AO3', 'Level 1', '1–6', 'The response is simple and the identification of language, form and structure used by the writer is minimal. There is little or no comparison of the two poems. Limited use of relevant examples in support.'),
    b('AO2/AO3', 'Level 2', '7–12', 'The response may be largely descriptive, with some comment on the language, form and structure used by the writer. There are some underdeveloped comparisons and contrasts presented, with obvious similarities and/or differences between the poems. Some use of relevant examples to support the response. NB: the mark awarded cannot progress beyond the top of Level 2 if only ONE poem has been considered.'),
    b('AO2/AO3', 'Level 3', '13–18', 'The response shows an understanding of the range of language, form and structure used by the writer and links these to their effect on the reader. The response compares and contrasts a range of points and considers some similarities and/or differences between the poems. Use of clearly relevant examples to support the response.'),
    b('AO2/AO3', 'Level 4', '19–24', 'The response is focused and detailed, and the analysis of the language, form and structure used by the writer and their effect on the reader is sustained. The response compares and contrasts the poems effectively, considering a wide range of similarities and/or differences between the poems. Use of fully relevant examples to support the response.'),
    b('AO2/AO3', 'Level 5', '25–30', 'The response is a cohesive evaluation of the interrelationship of the language, form and structure used by the writer and their effect on the reader. The response compares and contrasts the poems perceptively with a varied and comprehensive range of similarities and/or differences between the poems. Discriminating use of relevant examples to support the response.')
  ]
};

const LEVEL_NOTE = 'Official mark scheme is level-marked (see levelBands). OnTask checks key points from the published indicative content; it does not award an exam level.';
const POINT_NOTE = 'Official mark scheme is point-marked: 1 mark per valid point. There are no level bands for this question.';

function W(id, base, subject, qref, prompt, marks, examMarks, keyPoints, model, why, reteach, topics, lessonIds, opts) {
  const o = opts || {};
  return Object.assign({}, base, {
    id: id, subject: subject, questionRef: qref, prompt: prompt,
    marks: marks, examMarks: examMarks, marksNote: o.marksNote || (examMarks > marks ? LEVEL_NOTE : POINT_NOTE),
    levelBands: o.levelBands || undefined,
    questionType: 'written', keyPoints: keyPoints, minPoints: keyPoints.length,
    model: model, why: why, reteach: reteach, topics: topics, lessonIds: lessonIds
  });
}
function kp(label, any) { return { label: label, any: any }; }

module.exports = { questions: [
  W(
    'eng-r24-4ea1-jan23-q2', P.ea01Jan23, 'english-language', 'Q2',
    'Look again at lines 52–62. In your own words, describe the writer’s thoughts and actions.\n\n(Total for Question 2 = 4 marks)',
    4, 4,
    [
      kp('The writer looks intently at the magpie and feels that the bird is examining him in return', ['looks intently', 'look', 'examines', 'reciprocating', 'looking back', 'stares', 'watch']),
      kp('He thinks the magpie is very clever and behaves like a small child', ['clever', 'small child', 'child', 'demanding', 'intelligent', 'toddler']),
      kp('He fears that things may go badly and believes he has negative qualities that make caring for the bird hard', ['fears', 'may go badly', 'negative', 'flaw', 'bad', 'hard', 'wrong']),
      kp('He collects food for the bird, does what it seems to demand and feels his whole life is devoted to caring for it, which wears him out', ['collects food', 'food', 'demand', 'devoted', 'worn out', 'look after', 'cares for'])
    ],
    'The writer looks closely at the magpie and feels that the bird is scrutinising him just as intently as he is watching it. He thinks the magpie is very clever and behaves like a demanding small child. He fears that things may go badly and believes he has negative qualities that could make it hard to look after the bird. He collects food for it, does whatever it seems to demand and feels that his whole life is devoted to caring for it, which wears him out.',
    POINT_NOTE + ' The mark scheme accepts any reasonable description of the writer’s thoughts and actions, in his own words where possible, up to 4 marks.',
    'Choose four separate points from lines 52–62: what he thinks about the bird, how he feels about himself, what he fears and what he does. Put each point in your own words.',
    ['reading', 'retrieval', 'comprehension', 'own words', 'magpie', 'non-fiction', 'paper 1 reading'],
    withIds(IDS.langP1A, IDS.langSkills)
  ),
  W(
    'eng-r24-4ea1-jan23-q4', P.ea01Jan23, 'english-language', 'Q4',
    'Text Two: From H is for Hawk\nRemind yourself of the extract from H is for Hawk (Text Two in the Source Booklet).\n\nHow does the writer, Helen Macdonald, use language and structure in Text Two to present the two birds?\nYou should support your answer with close reference to the extract, including brief quotations.\n\n(12 marks)',
    4, 12,
    [
      kp('The writer presents the first bird as rare and powerful, building suspense as the box is opened and revealing it gradually', ['rare', 'box', 'suspense', 'reveal', 'gradual', 'first bird', 'powerful', 'hawk']),
      kp('Onomatopoeia, italics, repetition and striking metaphors present the first hawk as noisy, enormous and confusing: ‘thump’, ‘enormous’, ‘like gold falling through water’', ['thump', 'onomatopoeia', 'enormous', 'gold falling', 'metaphor', 'chaotic', 'whirring', 'italics']),
      kp('The writer then presents the bird as vulnerable and frightened, using ‘lumpen, fluffy chick’ and ‘alien brain fizzing and fusing with terror’', ['vulnerable', 'fluffy chick', 'lumpen', 'terror', 'fizzing', 'frightened', 'chick']),
      kp('The second hawk is presented as a shocking contrast: ‘It was the wrong bird’, the isolated ‘Oh’, dark Gothic imagery and ‘a sort of madwoman in the attack’ create drama and a cliffhanger', ['wrong bird', 'second hawk', 'contrast', 'oh', 'gothic', 'madwoman', 'cliffhanger', 'dramatic', 'different'])
    ],
    'Macdonald presents the first bird as rare and powerful. The opening builds suspense as the man squints into the dark box, and the onomatopoeic ‘thump’, italicised repetition of ‘enormous’ and striking metaphors such as ‘like gold falling through water’ convey the hawk’s size, noise and confusing beauty. She also presents it as vulnerable and frightened: it is a ‘lumpen, fluffy chick’ with an ‘alien brain fizzing and fusing with terror’. The second bird is a shocking contrast. The blunt single-line paragraph ‘It was the wrong bird’, the isolated ‘Oh’, dark Gothic imagery and the simile ‘a sort of madwoman in the attack’ create horror and tension, and the extract ends on a cliffhanger.',
    'The real mark scheme uses five levels for AO2: Level 1 (1–2), Level 2 (3–4), Level 3 (5–7), Level 4 (8–10), Level 5 (11–12). It rewards analysis of language and structure with close references to the extract. The OnTask check below marks key points, not an exam level.',
    'Write about the first hawk first, then the second hawk. For each bird, quote two or three phrases and name the technique (metaphor, onomatopoeia, contrast, short sentence) and its effect.',
    ['language analysis', 'structure', 'h is for hawk', 'helen macdonald', 'birds', 'paper 1 reading', 'non-fiction', 'comparison'],
    withIds(IDS.langP1A, IDS.langSkills),
    { levelBands: BANDS.ea01q4, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4ea1-jan23-q5', P.ea01Jan23, 'english-language', 'Q5',
    'Question 5 is based on both Text One and Text Two from the Source Booklet.\n\nCompare how the writers present their ideas and perspectives about their experiences.\nSupport your answer with detailed examples from both texts, including brief quotations.\n\n(22 marks)',
    4, 22,
    [
      kp('Both writers present close, intense experiences with birds and show how the birds affect them and change their lives', ['both', 'birds', 'experience', 'magpie', 'hawk', 'affect', 'relationship', 'encounter']),
      kp('Both use vivid imagery and figurative language: Gilmour’s magpie is ‘princely’ with a ‘cape of black silk’; Macdonald’s hawks are ‘a fallen angel’, ‘a broken marionette’ and ‘a sort of madwoman in the attack’', ['imagery', 'simile', 'metaphor', 'princely', 'black silk', 'fallen angel', 'marionette', 'madwoman', 'figurative']),
      kp('Both writers use honest self-reflection and humour about their own shortcomings, and both describe a bird looking back at them', ['honest', 'shortcomings', 'humour', 'self-reflection', 'looking back', 'scrutinising', 'stare', 'admits']),
      kp('The experiences differ in time and tone: Gilmour’s quiet, reflective present-tense account develops over two weeks as a novice rescues a magpie, while Macdonald’s tense, dramatic encounter is shorter, varies tenses and ends on a cliffhanger', ['two weeks', 'present tense', 'reflective', 'quiet', 'novice', 'rescue', 'tense', 'dramatic', 'shorter', 'cliffhanger', 'different tone'])
    ],
    'Both writers present intense experiences with birds. Gilmour, a novice, rescues and nurtures a baby magpie over two weeks, while Macdonald, who knows about birds of prey, describes the tense experience of acquiring a hawk. Both use vivid imagery: Gilmour’s magpie has something ‘princely’ in its ‘cape of black silk’, while Macdonald calls the first hawk ‘a fallen angel’ and ‘a broken marionette’ and the second ‘a sort of madwoman in the attack’. Both are honest about their shortcomings and describe a bird looking back at them. However, Text One is quiet, reflective and written in the present tense, whereas Text Two is tense and dramatic, varies its tenses and ends on a cliffhanger, leaving the reader wondering what will happen.',
    'The real mark scheme uses five levels for AO3 comparison: Level 1 (1–4), Level 2 (5–8), Level 3 (9–13), Level 4 (14–18), Level 5 (19–22). A response that considers only one text cannot go above Level 2. The OnTask check below marks key points, not an exam level.',
    'Plan two sides: similarities (both write about birds, use vivid imagery, reflect honestly) and differences (tone, time span, tense, ending). Quote both texts in every paragraph.',
    ['comparison', 'comparing texts', 'ideas and perspectives', 'h is for hawk', 'magpie', 'paper 1 reading', 'non-fiction'],
    withIds(IDS.langP1A, IDS.langSkills),
    { levelBands: BANDS.ea01q5, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4ea1-jan23-q6', P.ea01Jan23, 'english-language', 'Q6',
    'A magazine is running a competition to reward the best ‘Letter to teenagers of the future’.\nWrite the letter that you would enter for this competition.\nYour letter may include:\n• information and opinions about life at the present time\n• advice for teenagers of the future\n• any other points you wish to make.\nYour response will be marked for the accurate and appropriate use of vocabulary, spelling, punctuation and grammar.\n(Total for Question 6 = 45 marks)',
    4, 45,
    [
      kp('Uses the correct form of a formal letter with an appropriate salutation and valediction, and a clear introduction, development and conclusion', ['dear', 'yours sincerely', 'yours faithfully', 'letter', 'salutation', 'valediction', 'introduction', 'conclusion']),
      kp('Informs the reader about life at the present time with specific details and opinions', ['today', 'now', 'present', 'technology', 'internet', 'school', 'world', 'life', 'opinion', 'believe']),
      kp('Offers relevant advice to teenagers of the future and addresses the intended magazine readers directly', ['advice', 'advise', 'should', 'future', 'teenagers', 'readers', 'you']),
      kp('Organises ideas in clear paragraphs for the purpose and audience, using varied vocabulary, sentence structures and accurate spelling, punctuation and grammar', ['firstly', 'furthermore', 'however', 'therefore', 'in conclusion', 'paragraph', 'because', 'although'])
    ],
    'Dear teenagers of the future,\n\nI am writing this letter to tell you what life is like for teenagers in 2023 and to offer you some advice. Firstly, I will describe life today; furthermore, I will offer advice because I want to help you. Today, much of our lives happen online: we learn, socialise and argue through our phones, and artificial intelligence is beginning to change how we work and study. Although technology is useful, it can also make us feel lonely and anxious.\n\nMy advice is to use technology, but do not let it control you. Make time to see friends face to face, read books and spend time outside. Also, do not be afraid to ask adults for help when you feel overwhelmed.\n\nI hope that your world is kinder and greener than ours. Whatever happens, remember that your friendships and your curiosity matter more than any screen.\n\nYours sincerely,\n[Your name]',
    'The real mark scheme is level-marked for AO4 (27 marks: Levels 1–5, 1–5 to 23–27) and AO5 (18 marks: Levels 1–5, 1–3 to 16–18). It rewards clear form, audience and purpose, structured writing and accurate, varied language. The OnTask check below marks key criteria, not an exam level.',
    'Plan three paragraphs: life now, advice for the future, and a conclusion. Keep the letter form clear and use direct address to the reader.',
    ['transactional writing', 'letter', 'formal letter', 'audience', 'purpose', 'form', 'paper 1 writing', 'future'],
    IDS.langP1B,
    { levelBands: BANDS.trans45, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4ea1-jan23-q7', P.ea01Jan23, 'english-language', 'Q7',
    '‘Do celebrities make the best role models?’\nYou have been asked to deliver a speech in which you give your views on this topic.\nYour speech may include:\n• reasons why celebrities may or may not be good role models\n• consideration of who else might be an effective role model\n• any other points you wish to make.\nYour response will be marked for the accurate and appropriate use of vocabulary, spelling, punctuation and grammar.\n(Total for Question 7 = 45 marks)',
    4, 45,
    [
      kp('Uses the conventions of a speech, addressing the audience directly with a clear introduction, developed points and a conclusion', ['good morning', 'today', 'audience', 'you', 'speech', 'conclusion', 'thank you', 'welcome']),
      kp('Gives reasons why celebrities may or may not be good role models, with examples and explanation', ['celebrity', 'celebrities', 'famous', 'role model', 'influence', 'good', 'bad', 'support', 'reason']),
      kp('Considers other people who might be effective role models, such as teachers, parents, activists or doctors', ['teacher', 'parent', 'family', 'doctor', 'activist', 'scientist', 'friend', 'nurse', 'other role model']),
      kp('Persuades the audience with rhetorical devices, a clear viewpoint and accurate, varied vocabulary, sentence structures and punctuation', ['believe', 'clearly', 'imagine', 'why', 'however', 'therefore', 'rhetorical', 'question', 'should'])
    ],
    'Good morning everyone. Today I want to ask whether celebrities really make the best role models. Celebrities can inspire us: many give money to charity and show young people how to work hard. However, fame is not the same as integrity. Some celebrities are admired for their image rather than their actions, and young people may copy unsafe behaviour.\n\nWho else could be a better role model? Think about the teacher who stays late to help you, the nurse who cares for patients, or the neighbour who organises a food bank. These people show kindness and responsibility every day.\n\nI believe we should admire people for what they do, not just for how famous they are. Let us choose role models who make us better people. Thank you.',
    'The real mark scheme is level-marked for AO4 (27 marks: Levels 1–5, 1–5 to 23–27) and AO5 (18 marks: Levels 1–5, 1–3 to 16–18). It rewards a clear speech form, persuasive content for the audience and accurate, varied language. The OnTask check below marks key criteria, not an exam level.',
    'Start with a direct greeting, state your viewpoint, give two reasons with examples, offer alternative role models and finish with a strong closing line.',
    ['transactional writing', 'speech', 'persuasive', 'role models', 'celebrity', 'audience', 'paper 1 writing'],
    IDS.langP1B,
    { levelBands: BANDS.trans45, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4ea1-jun24-q6', P.ea01Jun24, 'english-language', 'Q6',
    'A magazine is inviting readers to send in a review of a memorable event which they attended.\nWrite the review that you would submit to the magazine.\nYour review may include:\n• what the event was and where it took place\n• what happened and what you thought of it\n• any other points you wish to make.\nYour response will be marked for the accurate and appropriate use of vocabulary, spelling, punctuation and grammar.\n(Total for Question 6 = 45 marks)',
    4, 45,
    [
      kp('Uses the form of a review for a magazine with a clear introduction, description, judgement and conclusion', ['review', 'event', 'magazine', 'title', 'introduction', 'conclusion', 'recommend', 'rating', 'verdict']),
      kp('Describes the memorable event with vivid detail: what happened, who was involved, the setting and atmosphere', ['happened', 'atmosphere', 'setting', 'crowd', 'lights', 'sound', 'place', 'stage', 'performance', 'match']),
      kp('Gives personal opinions or judgements about the event to inform and engage the magazine’s readers', ['think', 'opinion', 'enjoyed', 'impressive', 'disappointing', 'best', 'worst', 'brilliant', 'boring', 'judgement']),
      kp('Organises the review in clear paragraphs and uses varied vocabulary and sentence structures with accurate spelling, punctuation and grammar', ['firstly', 'however', 'although', 'finally', 'because', 'paragraph', 'overall', 'in conclusion'])
    ],
    'A Night to Remember: review of the school charity concert\n\nLast Friday I attended the school charity concert in the main hall. From the moment the lights went down, the atmosphere was electric. The audience fell silent as the first band walked on stage.\n\nThe highlight was the final performance: a group of students played three original songs while images of the charity’s work appeared behind them. The music was loud, confident and surprisingly moving. However, the interval was too long and the queues for the refreshments were frustrating.\n\nOverall, the concert was a brilliant success and raised over £2,000 for a good cause. I would strongly recommend it to anyone who enjoys live music.',
    'The real mark scheme is level-marked for AO4 (27 marks: Levels 1–5, 1–5 to 23–27) and AO5 (18 marks: Levels 1–5, 1–3 to 16–18). It rewards a clear review form, informative content and opinions for the magazine audience, and accurate, varied language. The OnTask check below marks key criteria, not an exam level.',
    'Give your review a short title. In three or four paragraphs, describe the event, give your opinion and finish with a recommendation or judgement.',
    ['transactional writing', 'review', 'magazine', 'audience', 'opinion', 'paper 1 writing'],
    IDS.langP1B,
    { levelBands: BANDS.trans45, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4ea1-jan23-p2-q1', P.ea02Jan23, 'english-language', 'Q1',
    'Remind yourself of The Necklace, taken from the Pearson Edexcel International GCSE English Anthology, which is provided in the Source Booklet.\n\nHow does the writer present the character of Madame Loisel in The Necklace?\nIn your answer, you should write about:\n• how Madame Loisel is presented before the loss of the necklace\n• how she is presented after the necklace is lost\n• the use of language and structure.\nYou should support your answer with close reference to the story, including brief quotations.\n(Total for Question 1 = 30 marks)',
    4, 30,
    [
      kp('Before the loss, Madame Loisel is presented as pretty and charming but disadvantaged by ‘some error of Fate’, with no dowry and an unhappy marriage to a junior clerk', ['pretty', 'delightful', 'error of fate', 'no dowry', 'dowry', 'unhappy', 'marriage', 'junior clerk', 'poor']),
      kp('Before the loss she is obsessed with luxury and status, dreams of expensive possessions, feels she deserves them and is ashamed of her modest home', ['dream', 'luxury', 'possessions', 'expensive', 'deserves', 'ashamed', 'status', 'tapestries', 'jewels', 'unhappy']),
      kp('After the loss she shows determination and courage, works hard to repay the debt, ages physically and loses her beauty and former vanity', ['determined', 'courage', 'heroic', 'hard-working', 'heavy domestic work', 'debt', 'aged', 'old', 'lost her beauty', 'working-class']),
      kp('The writer structures a sharp contrast between her dreams and her harsh reality, and uses irony: the necklace was fake and one night of triumph causes years of suffering', ['contrast', 'irony', 'fake', 'imitation', 'fake necklace', 'one night', 'suffering', 'poverty', 'reality', 'twist'])
    ],
    'Before the necklace is lost, the writer presents Madame Loisel as pretty and charming but disadvantaged by ‘some error of Fate’: she has no dowry and marries a junior clerk. She is unhappy with her modest home and dreams obsessively of luxury, fine furniture, jewels and admiration, believing she deserves such things. After the necklace is lost, she changes completely. She resigns herself heroically to the debt, works hard at heavy domestic chores, haggles in shops and grows coarse and old, losing her beauty. The writer contrasts her dreams with the grinding reality of poverty, and uses irony: the borrowed necklace was an imitation, so one night of triumph costs her ten years of hardship.',
    'The real mark scheme uses five levels for AO1 and AO2: Level 1 (1–6), Level 2 (7–12), Level 3 (13–18), Level 4 (19–24), Level 5 (25–30). It rewards understanding of the story and analysis of language and structure. The OnTask check below marks key points, not an exam level.',
    'Organise your answer in two halves: before the loss and after the loss. For each half, choose two quotations and explain what they show about her character, then add a final paragraph on contrast and irony.',
    ['the necklace', 'madame loisel', 'prose', 'character', 'anthology', 'paper 2 reading', 'language and structure'],
    withIds(IDS.langP2A, ['english-language-course-p3-coursework-poetry-prose']),
    { levelBands: BANDS.p2q1, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4ea1-jun23-p2-q1', P.ea02Jun23, 'english-language', 'Q1',
    'How does the writer create sympathy for the boy in “Out, Out –”?\nIn your answer, you should write about:\n• how the saw and the boy’s reaction to the accident are presented\n• how the other people in the poem react to the accident\n• the use of language and structure.\nYou should support your answer with close reference to the poem, including brief quotations.\n(30 marks)',
    4, 30,
    [
      kp('The saw is presented before the boy and described as violent and almost independent, ‘snarled and rattled’, which builds a sense of threat and makes the boy seem less powerful', ['saw', 'snarled', 'rattled', 'violent', 'threat', 'before the boy', 'danger', 'independent', 'buzz saw']),
      kp('The boy is presented as a child doing ‘a man’s work’, tired and distracted by his sister calling him to supper, which creates sympathy for him', ['boy', 'child', 'man’s work', 'man\'s work', 'tired', 'distracted', 'sister', 'supper', 'work']),
      kp('His reaction to the accident is shocking and pathetic: he gives a ‘rueful laugh’, holds up his hand and pleads, ‘Don’t let him cut my hand off – / The doctor, when he comes. Don’t let him, sister!’', ['rueful laugh', 'hand', 'pleads', 'don’t let him', 'don\'t let him', 'doctor', 'sister', 'shock', 'realisation', 'saw all spoiled']),
      kp('The onlookers, sister and doctor increase sympathy, and the ending is bleak and indifferent: ‘And they, since they / Were not the one dead, turned to their affairs’', ['onlookers', 'doctor', 'ether', 'turned to their affairs', 'indifferent', 'ending', 'death', 'bleak', 'others'])
    ],
    'Frost creates sympathy for the boy by presenting the saw first, as a violent, almost living thing that ‘snarled and rattled’ in the yard. The boy is not named until later, and he is a child doing ‘a man’s work’, tired and distracted when his sister calls him to supper. The accident is shocking: the saw ‘leaped out at the boy’s hand’, and he reacts with a ‘rueful laugh’, holds up his hand and begs his sister, ‘Don’t let him cut my hand off – / The doctor, when he comes.’ The onlookers, his sister and the doctor seem helpless, and the ending is bleak and indifferent: ‘And they, since they / Were not the one dead, turned to their affairs.’',
    'The real mark scheme uses five levels for AO1 and AO2: Level 1 (1–6), Level 2 (7–12), Level 3 (13–18), Level 4 (19–24), Level 5 (25–30). It rewards understanding of the poem and analysis of language and structure. The OnTask check below marks key points, not an exam level.',
    'Write one paragraph on the saw and the accident, one on the boy’s reaction, and one on how other people react. Quote short phrases and name the effect of each technique.',
    ['out out', 'robert frost', 'sympathy', 'poem', 'anthology', 'paper 2 reading', 'language and structure'],
    withIds(IDS.langP2A, ['english-language-course-p3-coursework-poetry-prose']),
    { levelBands: BANDS.p2q1, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4ea1-nov23-p2-q1', P.ea02Nov23, 'english-language', 'Q1',
    'Remind yourself of The Story of an Hour, taken from the Pearson Edexcel International GCSE English Anthology, which is provided in the Source Booklet.\n\nHow does the writer try to present strong feelings in The Story of An Hour?\nIn your answer, you should write about:\n• how the news of Brently Mallard’s death is presented\n• how the writer presents Mrs. Mallard\n• the use of language and structure.\nYou should support your answer with close reference to the story, including brief quotations.\n(30 marks)',
    4, 30,
    [
      kp('The news of Brently Mallard’s death is delivered carefully by Richards and Josephine, and Mrs Mallard reacts with ‘sudden, wild abandonment’ before retreating alone to her room', ['news', 'richards', 'josephine', 'wild abandonment', 'wept', 'alone', 'room', 'death', 'heart trouble']),
      kp('The writer presents Mrs Mallard’s feelings as conflicting: grief for her kind husband and a shocking sense of freedom and ‘monstrous joy’', ['conflicting', 'grief', 'freedom', 'monstrous joy', 'free', 'joy', 'loved him', 'husband', 'body and soul free']),
      kp('Language and imagery present her heightened senses and new life: the open window, spring, blue sky and ‘new spring life’ contrast with the ‘ghost’ of exhaustion and the idea of years to come', ['open window', 'spring', 'blue sky', 'new spring life', 'senses', 'exhaustion', 'ghost', 'years to come', 'imagery']),
      kp('The structure creates irony and tension: the events happen in one hour; Brently returns alive, and the doctors think Mrs Mallard dies of ‘joy that kills’', ['one hour', 'irony', 'tension', 'returns', 'alive', 'joy that kills', 'doctors', 'twist', 'ending'])
    ],
    'The writer presents strong feelings in The Story of an Hour through Mrs Mallard’s unexpected reaction to her husband’s death. The news is delivered gently by Richards and Josephine, and Mrs Mallard weeps with ‘wild abandonment’ before going alone to her room. There, her grief conflicts with an exhilarating sense of freedom: she whispers ‘Free! Body and soul free!’ and feels ‘monstrous joy’. The open window, spring, blue sky and ‘new spring life’ reflect her awakening, while her exhaustion is described like a ghost. The structure creates irony: the whole change happens within an hour, Brently returns alive, and the doctors believe she has died from ‘joy that kills’.',
    'The real mark scheme uses five levels for AO1 and AO2: Level 1 (1–6), Level 2 (7–12), Level 3 (13–18), Level 4 (19–24), Level 5 (25–30). It rewards understanding of the story and analysis of language and structure. The OnTask check below marks key points, not an exam level.',
    'Write three paragraphs: the news and her first reaction, her conflicting feelings and freedom, then the language, imagery and ironic ending. Quote short phrases.',
    ['story of an hour', 'kate chopin', 'strong feelings', 'prose', 'anthology', 'paper 2 reading', 'language and structure'],
    withIds(IDS.langP2A, ['english-language-course-p3-coursework-poetry-prose']),
    { levelBands: BANDS.p2q1, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4ea1-jan23-p2-q2', P.ea02Jan23, 'english-language', 'Q2',
    'Write about a time when you, or someone you know, had to work very hard.\nYour response could be real or imagined.\nYour response will be marked for the accurate and appropriate use of vocabulary, spelling, punctuation and grammar.\n(Total for Question 2 = 30 marks)',
    4, 30,
    [
      kp('Shapes a clear narrative about a time of hard work, with an engaging opening, a consistent viewpoint and a clear sequence of events', ['opening', 'introduction', 'first person', 'I', 'event', 'hard work', 'beginning', 'ending']),
      kp('Organises the narrative into paragraphs and uses structural features such as time shifts, repetition or varied sentence lengths to build pace or tension', ['paragraph', 'then', 'later', 'finally', 'short sentence', 'sentence', 'time', 'however']),
      kp('Uses vivid description, figurative language and ambitious vocabulary to show effort, exhaustion and emotion', ['exhausted', 'sweat', 'ache', 'determined', 'as if', 'like', 'metaphor', 'simile', 'tired', 'effort']),
      kp('Writes with accurate spelling, punctuation and grammar, using varied sentence structures and a consistent tense', ['because', 'although', 'while', 'which', 'therefore', 'despite', 'until'])
    ],
    'The last week of rehearsals taught me what hard work really means. I was playing the lead in the school play, and I had also promised to help my brother revise for his exams. Every morning I woke before school to practise my lines; every evening I ran through the scenes until my throat was sore. By Thursday I was exhausted. My legs ached and my eyes blurred, but I refused to give up. Then, when the curtain rose on Friday night, all those hours seemed worth it. The audience fell silent, and for ten minutes I forgot how tired I was.',
    'The real mark scheme is level-marked for AO4 (18 marks: Levels 1–5, 1–3 to 16–18) and AO5 (12 marks: Levels 1–5, 1–2 to 11–12). It rewards engaging, well-structured writing and accurate, varied language. The OnTask check below marks key criteria, not an exam level.',
    'Plan a clear beginning, middle and end: what the hard work was, the hardest moment, and how it ended. Use short sentences for tiredness and longer sentences for description.',
    ['imaginative writing', 'narrative', 'hard work', 'paper 2 writing', 'short story', 'writing'],
    withIds(IDS.langP2B, ['english-language-course-p3-coursework-imaginative']),
    { levelBands: BANDS.p2writing, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4ea1-jan23-p2-q3', P.ea02Jan23, 'english-language', 'Q3',
    'Write a story with the title ‘A Surprise Invitation’.\nYour response could be real or imagined.\nYour response will be marked for the accurate and appropriate use of vocabulary, spelling, punctuation and grammar.\n(Total for Question 3 = 30 marks)',
    4, 30,
    [
      kp('Shapes a clear story that explains the mystery and impact of the surprise invitation, with an engaging opening and a satisfying ending', ['invitation', 'surprise', 'letter', 'email', 'card', 'story', 'beginning', 'ending']),
      kp('Organises the story into paragraphs and uses structural features such as shifts in time, suspense or a twist to control pace', ['paragraph', 'then', 'later', 'finally', 'suddenly', 'however', 'twist', 'suspense']),
      kp('Uses vivid description, figurative language and ambitious vocabulary to create setting, character and atmosphere', ['like', 'as if', 'description', 'atmosphere', 'cold', 'dark', 'bright', 'heart', 'could not believe']),
      kp('Writes with accurate spelling, punctuation and grammar, using varied sentence structures and a consistent tense', ['because', 'although', 'while', 'which', 'therefore', 'despite', 'until'])
    ],
    'The envelope lay on the mat with my name written in gold ink. Inside was a card inviting me to a surprise dinner at the old lighthouse. Who had sent it? All afternoon I imagined the worst as dark clouds gathered and the cold wind rattled the windows, although I tried to stay calm. Suddenly, when I arrived that evening, the door opened and a room full of familiar faces shouted, “Surprise!” My friends had organised the dinner for my sixteenth birthday because I had not expected anything after we moved house only months before. I stood in the doorway, blinking back tears, and realised how lucky I was.',
    'The real mark scheme is level-marked for AO4 (18 marks: Levels 1–5, 1–3 to 16–18) and AO5 (12 marks: Levels 1–5, 1–2 to 11–12). It rewards engaging, well-structured writing and accurate, varied language. The OnTask check below marks key criteria, not an exam level.',
    'Decide what the invitation is, who sends it and how the story ends. Open with the invitation arriving, build suspense, then reveal the surprise.',
    ['imaginative writing', 'narrative', 'surprise invitation', 'paper 2 writing', 'short story', 'writing'],
    withIds(IDS.langP2B, ['english-language-course-p3-coursework-imaginative']),
    { levelBands: BANDS.p2writing, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4ea1-jun23-p2-q2', P.ea02Jun23, 'english-language', 'Q2',
    'Write about a time when you, or someone you know, met up with family or friends.\nYour response could be real or imagined.\nYour response will be marked for the accurate and appropriate use of vocabulary, spelling, punctuation and grammar.\n(Total for Question 2 = 30 marks)',
    4, 30,
    [
      kp('Shapes a clear narrative about a meeting with family or friends, with an engaging opening, a clear viewpoint and a meaningful ending', ['meeting', 'met', 'family', 'friends', 'arrived', 'beginning', 'ending', 'remember']),
      kp('Organises the narrative into paragraphs and uses structural features such as time shifts, dialogue or varied sentence lengths to control pace', ['paragraph', 'then', 'later', 'finally', 'said', 'asked', 'suddenly', 'however']),
      kp('Uses vivid description, figurative language and ambitious vocabulary to show setting, atmosphere and feelings', ['like', 'as if', 'felt', 'smile', 'laugh', 'voice', 'warm', 'nervous', 'excited']),
      kp('Writes with accurate spelling, punctuation and grammar, using varied sentence structures and a consistent tense', ['because', 'although', 'while', 'which', 'therefore', 'despite', 'until'])
    ],
    'I had not seen my cousins for three years, so the meeting at the station felt unreal. When the train doors opened, my aunt stepped out first, followed by two tall teenagers who looked nothing like the children I remembered. For a moment nobody moved. Then my cousin shouted my name and ran towards me. We hugged on the platform while the tannoy announced delays and commuters hurried past. That evening we sat around one table and talked until midnight, filling the gaps of the years. The awkwardness had vanished.',
    'The real mark scheme is level-marked for AO4 (18 marks: Levels 1–5, 1–3 to 16–18) and AO5 (12 marks: Levels 1–5, 1–2 to 11–12). It rewards engaging, well-structured writing and accurate, varied language. The OnTask check below marks key criteria, not an exam level.',
    'Choose a real or invented meeting. Describe the arrival, one key moment and how the meeting changed things. Use dialogue and sensory detail.',
    ['imaginative writing', 'narrative', 'family', 'friends', 'paper 2 writing', 'short story', 'writing'],
    withIds(IDS.langP2B, ['english-language-course-p3-coursework-imaginative']),
    { levelBands: BANDS.p2writing, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4et1-nov23-p2-q3', P.et02Nov23, 'english-literature', 'Q3',
    'An Inspector Calls, J B Priestley\n\nHow does the character of Eric Birling change in An Inspector Calls?\nYou must consider language, form and structure and refer to the context of the play in your answer.\n(Total for Question 3 = 30 marks)',
    4, 30,
    [
      kp('Eric is initially presented as naïve, weak and immature: ‘not quite at ease, half shy, half assertive’, drinks too much and is treated like a child by his parents', ['naïve', 'naive', 'weak', 'immature', 'half shy', 'half assertive', 'drinks', 'child', 'parents']),
      kp('As the play progresses he develops a social conscience, questions his father’s treatment of Eva/Daisy and admits his own role in her downfall', ['social conscience', 'questions', 'father', 'sacked', 'Eva', 'Daisy', 'admits', 'responsibility', 'forced', 'nasty']),
      kp('He matures through taking responsibility: ‘We did her in all right’, stands up to his father and condemns the family’s behaviour', ['we did her in', 'responsibility', 'stands up', 'father', 'ashamed', 'condemns', 'blame', 'mature', 'matured']),
      kp('Language and structure show the change: childish slang and awkward stage directions at the start contrast with blunt, serious sentences at the end, and his views remain unchanged after Gerald’s doubts', ['language', 'structure', 'slang', 'stage directions', 'short sentence', 'blunt', 'unchanged', 'still the same rotten story', 'contrast'])
    ],
    'At the start of the play Priestley presents Eric as immature and weak. Stage directions describe him as ‘not quite at ease, half shy, half assertive’, he drinks too much, and his parents treat him like a child. He uses childish slang and is awkward at the engagement celebration. As the Inspector questions the family, Eric’s social conscience develops: he challenges his father’s sacking of Eva/Daisy and admits his own part in her downfall, saying ‘I was in that state when a chap easily turns nasty’. By the end he takes responsibility: ‘You lot may be letting yourselves out nicely, but I can’t. We did her in all right.’ He stands up to his father and accuses him, and his feelings do not change when Gerald questions whether the Inspector was real.',
    'The real mark scheme uses five levels for AO1 and AO2: Level 1 (1–6), Level 2 (7–12), Level 3 (13–18), Level 4 (19–24), Level 5 (25–30). It rewards knowledge of the play and analysis of language, form and structure. The OnTask check below marks key points, not an exam level.',
    'Start with Eric at the beginning, then show two or three stages of change, and finish with his final position. Quote a phrase from the stage directions, one from his confession and one from the ending.',
    ['an inspector calls', 'eric birling', 'character', 'change', 'modern drama', 'paper 2 literature'],
    withIds(IDS.litInspector, IDS.litSkills),
    { levelBands: BANDS.litP2SecA, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4et1-nov23-p2-q4', P.et02Nov23, 'english-literature', 'Q4',
    'An Inspector Calls, J B Priestley\n\n‘Things are not always what they appear to be in the Birling household.’\nExplore the theme of appearance and reality in the play.\nYou must consider language, form and structure and refer to the context of the play in your answer.\n(Total for Question 4 = 30 marks)',
    4, 30,
    [
      kp('The opening presents an apparently happy, respectable family celebration, but cracks are already visible beneath the surface', ['apparently happy', 'happy family', 'celebration', 'engagement', 'respectable', 'cracks', 'surface', 'facade', 'well-behaved']),
      kp('Mr Birling’s respectable image is exposed: he claims a knighthood and good standing, but he sacked Eva/Daisy and wants to cover up the scandal', ['birling', 'knighthood', 'respectable', 'sacked', 'cover up', 'thousands', 'scandal', 'reputation']),
      kp('The family’s flaws are revealed: Sheila’s spoiled action gets Eva/Daisy sacked, Eric takes advantage of her, and Mrs Birling’s charity rejects her while posing as charitable', ['sheila', 'spoilt', 'spoiled', 'Mrs Birling', 'charity', 'reject', 'Eric', 'takes advantage', 'flaws', 'hypocrisy']),
      kp('The Inspector is not what he appears to be: ‘Goole’ suggests a ghost, he seems to know everything, and the final phone call shows the reality of Eva/Daisy’s death returns', ['inspector', 'goole', 'ghoul', 'supernatural', 'photograph', 'not real', 'phone call', 'final', 'reality', 'twist'])
    ],
    'Priestley presents appearance and reality as a central theme. The play opens with an apparently happy family celebrating Sheila and Gerald’s engagement, yet cracks are already visible: Sheila mentions that Gerald ignored her the previous summer, and the stage directions call the house ‘not cosy and homelike’. Mr Birling presents himself as a respectable man with a good chance of a knighthood, but he sacked Eva/Daisy and later offers ‘thousands’ to cover up the scandal. The Inspector’s revelations expose the family’s flaws: Sheila’s spoiled behaviour gets Eva/Daisy sacked, Eric takes advantage of her, and Mrs Birling’s charity rejects her. The Inspector himself is not what he seems: his name sounds like ‘ghoul’, his knowledge is unnerving, and the final phone call brings the reality of a girl’s death back to the family.',
    'The real mark scheme uses five levels for AO1 and AO2: Level 1 (1–6), Level 2 (7–12), Level 3 (13–18), Level 4 (19–24), Level 5 (25–30). It rewards knowledge of the play and analysis of language, form and structure. The OnTask check below marks key points, not an exam level.',
    'Plan four paragraphs: the false happy opening, Mr Birling’s image, the hidden flaws of Sheila, Eric and Mrs Birling, and the Inspector’s unreality and the final twist.',
    ['an inspector calls', 'appearance and reality', 'theme', 'birling', 'inspector goole', 'modern drama', 'paper 2 literature'],
    withIds(IDS.litInspector, IDS.litSkills),
    { levelBands: BANDS.litP2SecA, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4et1-jun24-p2-q3', P.et02Jun24, 'english-literature', 'Q3',
    'An Inspector Calls, J B Priestley\n\n‘The Birlings place more importance on their family name than on relationships with each other.’\nDiscuss the significance of family in An Inspector Calls.\nYou must consider language, form and structure in your answer.\n(Total for Question 3 = 30 marks)',
    4, 30,
    [
      kp('Family is significant because the Birling name is used for power, status and business: Mr Birling treats Sheila’s engagement to Gerald as a business advantage', ['family name', 'birling name', 'power', 'status', 'business', 'engagement', 'Crofts and Birlings', 'competing', 'Gerald']),
      kp('Mr Birling places more importance on reputation and business than on loving relationships, justifying his capitalist attitude: ‘a man has to mind his own business’', ['reputation', 'business', 'capitalist', 'mind his own business', 'look after himself', 'money', 'profit', 'father']),
      kp('The family hierarchy and facade crack under the Inspector’s questions: Mr and Mrs Birling treat Sheila and Eric like children, while Eric and Sheila confront their parents', ['hierarchy', 'facade', 'treat like children', 'Mr Birling', 'Mrs Birling', 'Eric', 'Sheila', 'confront', 'cracks', 'outburst']),
      kp('Family status is used to harm Eva/Daisy, and by the end the family relationships are damaged, although Sheila and Eric accept responsibility', ['Eva', 'Daisy', 'Sheila', 'power', 'Milwards', 'charity', 'Mrs Birling', 'responsibility', 'damaged', 'Gerald'])
    ],
    'Priestley presents family as a source of status and power that often matters more to the Birlings than love. Mr Birling treats Sheila’s engagement to Gerald as a business opportunity: he looks forward to the time when ‘Crofts and Birlings are no longer competing’. He believes ‘a man has to mind his own business and look after himself and his own’, which reveals his selfish priorities. The family hierarchy is clear: Mr and Mrs Birling treat Sheila and Eric like children, and the apparently ‘nice well-behaved family’ cracks under the Inspector’s questions. The family name is also used to harm Eva/Daisy: Sheila uses her status to get her fired from Milwards, and Mrs Birling rejects her for impertinently using the Birling name. By the end, Eric and Sheila accept responsibility, but their relationships with their parents are badly damaged.',
    'The real mark scheme uses five levels for AO1 and AO2: Level 1 (1–6), Level 2 (7–12), Level 3 (13–18), Level 4 (19–24), Level 5 (25–30). It rewards knowledge of the play and analysis of language, form and structure. The OnTask check below marks key points, not an exam level.',
    'Write about the family name as business, Mr Birling’s priorities, the family hierarchy and facade, and how the name is used against Eva/Daisy. End with what changes by the end.',
    ['an inspector calls', 'family', 'birling', 'theme', 'modern drama', 'paper 2 literature'],
    withIds(IDS.litInspector, IDS.litSkills),
    { levelBands: BANDS.litP2SecA, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4et1-nov23-p2-q13', P.et02Nov23, 'english-literature', 'Q13',
    'Macbeth, William Shakespeare\n\n‘Throughout the play there is a battle between good and evil.’\nExplore the theme of good versus evil in Macbeth.\nYou must consider language, form and structure and refer to the context of the play in your answer.\n(Total for Question 13 = 30 marks)',
    4, 30,
    [
      kp('Macbeth begins as a loyal, brave soldier fighting for Duncan, while the Witches and Lady Macbeth act as catalysts for evil', ['brave', 'loyal', 'soldier', 'Duncan', 'Witches', 'Lady Macbeth', 'catalyst', 'evil', 'Thane', 'battle']),
      kp('Evil grows through Macbeth’s ambition and the murder of Duncan, which disrupts the natural order and Scotland: pathetic fallacy such as ‘dark night strangles the travelling lamp’', ['ambition', 'murder', 'Duncan', 'natural order', 'Scotland', 'pathetic fallacy', 'dark night', 'disruption']),
      kp('Good is represented by Banquo, Duncan, Malcolm and Macduff: Banquo warns that the Witches tell truths to betray, and Malcolm and Macduff raise an army to restore rightful order', ['Banquo', 'Duncan', 'Malcolm', 'Macduff', 'instruments of darkness', 'betray', 'army', 'rightful', 'good']),
      kp('The structure ends with good overcoming evil: Macduff kills Macbeth, Malcolm takes the throne and order is restored; context includes the Divine Right of Kings and the Chain of Being', ['Macduff', 'kills Macbeth', 'Malcolm', 'throne', 'order restored', 'ending', 'Divine Right', 'Chain of Being', 'context'])
    ],
    'Shakespeare presents a continuous battle between good and evil in Macbeth. At the start Macbeth is a brave, loyal soldier praised by Duncan, but the Witches’ prophecies plant ambition in his mind. Lady Macbeth pushes him towards evil, and he murders Duncan, disrupting the natural order: Scotland suffers, and Ross describes how ‘dark night strangles the travelling lamp’. Good is represented by Banquo, who warns that the instruments of darkness tell truths to betray, and by Malcolm and Macduff, who raise an army to restore rightful rule. Shakespeare uses the tragic structure to show evil apparently winning for a time before good triumphs: Macduff kills Macbeth and Malcolm takes the throne. In the context of the Divine Right of Kings and the Chain of Being, Macbeth’s crime is a sin against God’s order.',
    'The real mark scheme uses five levels for AO1, AO2 and AO4: Level 1 (1–6), Level 2 (7–12), Level 3 (13–18), Level 4 (19–24), Level 5 (25–30). It rewards knowledge of the play, analysis of language, form and structure, and understanding of context. The OnTask check below marks key points, not an exam level.',
    'Plan by character and stage: Macbeth’s fall, the Witches and Lady Macbeth, Banquo and Duncan as good, Malcolm and Macduff’s victory. Add one contextual point about kingship and natural order.',
    ['macbeth', 'good versus evil', 'theme', 'shakespeare', 'context', 'paper 2 literature', 'literary heritage'],
    withIds(IDS.litMacbeth, IDS.litSkills),
    { levelBands: BANDS.litP2SecB, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4et1-nov23-p2-q14', P.et02Nov23, 'english-literature', 'Q14',
    'Macbeth, William Shakespeare\n\nHow does Shakespeare present the character of Macbeth in the play?\nYou must consider language, form and structure and refer to the context of the play in your answer.\n(Total for Question 14 = 30 marks)',
    4, 30,
    [
      kp('Macbeth is initially presented as a brave, courageous soldier and loyal subject: ‘brave Macbeth’ and ‘Bellona’s bridegroom’', ['brave', 'courageous', 'soldier', 'loyal', 'Bellona', 'bridegroom', 'Duncan', 'battle']),
      kp('His character changes through ambition, the Witches’ prophecies and Lady Macbeth’s manipulation; he is indecisive and conscience-stricken before Duncan’s murder', ['ambition', 'Witches', 'prophecies', 'Lady Macbeth', 'manipulation', 'indecisive', 'conscience', 'host', 'kinsman', 'proceed no further']),
      kp('Fear and jealousy drive him to tyranny: he murders Banquo and Macduff’s family, and Banquo’s ghost reveals his guilt and loss of control', ['fear', 'jealousy', 'Banquo', 'murder', 'tyranny', 'ghost', 'guilt', 'Avaunt', 'Macduff', 'family']),
      kp('Later he becomes hardened and Pessimistic but still brave in battle; his ambition and belief in the Witches lead to his downfall, showing hubris and tragic fall', ['hardened', 'pessimistic', 'Life’s but a walking shadow', 'brave', 'fight', 'hubris', 'downfall', 'tragic', 'Witches', 'invincible'])
    ],
    'At the beginning of the play Shakespeare presents Macbeth as a brave and loyal soldier. The Captain calls him ‘brave Macbeth’, and Duncan rewards him with the title Thane of Cawdor. However, the Witches’ prophecies awaken his ambition, and Lady Macbeth manipulates him into murdering Duncan. Before the murder he is indecisive and conscience-stricken, describing himself as Duncan’s ‘host’ and ‘kinsman’. After the murder, fear and jealousy drive him to further tyranny: he kills Banquo and Macduff’s family, and Banquo’s ghost exposes his guilt and loss of control. Later he becomes hardened and pessimistic about life, yet he remains brave when he faces Macduff. His ambition and trust in the Witches lead to his tragic downfall.',
    'The real mark scheme uses five levels for AO1, AO2 and AO4: Level 1 (1–6), Level 2 (7–12), Level 3 (13–18), Level 4 (19–24), Level 5 (25–30). It rewards knowledge of the play, analysis of language, form and structure, and understanding of context. The OnTask check below marks key points, not an exam level.',
    'Trace Macbeth’s character from brave soldier to murderer to tyrant to final fight. Use one quotation for each stage and link his change to ambition, the Witches and Lady Macbeth.',
    ['macbeth', 'character', 'shakespeare', 'ambition', 'tragic hero', 'context', 'paper 2 literature', 'literary heritage'],
    withIds(IDS.litMacbeth, IDS.litSkills),
    { levelBands: BANDS.litP2SecB, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4et1-jun25-p2-q13', P.et02Jun25, 'english-literature', 'Q13',
    'Macbeth, William Shakespeare\n\nIn what ways does Shakespeare present Macbeth’s conscience in the play?\nYou must consider language, form and structure and refer to the context of the play in your answer.\n(Total for Question 13 = 30 marks)',
    4, 30,
    [
      kp('At the start Macbeth’s conscience is set against his ambition: he is intrigued by the Witches, but he hesitates and decides, ‘We will proceed no further in this business’', ['ambition', 'Witches', 'hesitate', 'proceed no further', 'conscience', 'loyal', 'Duncan']),
      kp('His conscience is shown through soliloquy and language: he sees himself as Duncan’s ‘host’ and ‘kinsman’, and Duncan’s virtues ‘will plead like angels, trumpet-tongued’', ['soliloquy', 'host', 'kinsman', 'virtues', 'angels', 'trumpet-tongued', 'guilt', 'language']),
      kp('After Duncan’s murder his conscience torments him: he cannot say ‘Amen’, hears ‘Macbeth hath murdered sleep’, and later sees Banquo’s ghost', ['Amen', 'murdered sleep', 'sleep', 'Banquo', 'ghost', 'guilt', 'torment', 'conscience', 'blood']),
      kp('As the play progresses his conscience fades while Lady Macbeth’s guilt grows, and he hesitates before Macduff because his ‘soul is already charged with blood’; context includes prayer, kinship and patriarchy', ['fades', 'less troubled', 'Lady Macbeth', 'mad', 'guilt', 'Macduff', 'hesitate', 'soul', 'charged', 'context', 'prayer', 'kinship', 'patriarchy'])
    ],
    'Shakespeare presents Macbeth’s conscience as a force that struggles with his ambition. After meeting the Witches he is intrigued, but he decides, ‘We will proceed no further in this business’. His conscience appears in soliloquy: he calls himself Duncan’s ‘host’ and ‘kinsman’ and imagines Duncan’s virtues pleading ‘like angels, trumpet-tongued’ against the murder. Lady Macbeth then attacks his courage and persuades him. After the murder his conscience torments him: he cannot say ‘Amen’, hears that ‘Macbeth hath murdered sleep’, and later sees Banquo’s ghost. As the play progresses, Macbeth becomes less troubled while Lady Macbeth’s guilt destroys her. Yet he still hesitates before Macduff because his ‘soul is already charged with blood’. In the context of Jacobean beliefs about prayer and kinship, his conscience is a moral voice he chooses to ignore.',
    'The real mark scheme uses five levels for AO1, AO2 and AO4: Level 1 (1–6), Level 2 (7–12), Level 3 (13–18), Level 4 (19–24), Level 5 (25–30). It rewards knowledge of the play, analysis of language, form and structure, and understanding of context. The OnTask check below marks key points, not an exam level.',
    'Track the conscience across the play: hesitation before Duncan, the dagger soliloquy, ‘murdered sleep’, Banquo’s ghost, then the final hesitation before Macduff. Add context about prayer and kinship.',
    ['macbeth', 'conscience', 'guilt', 'shakespeare', 'context', 'paper 2 literature', 'literary heritage'],
    withIds(IDS.litMacbeth, IDS.litSkills),
    { levelBands: BANDS.litP2SecB, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4et1-jun24-p1-q1', P.et01Jun24, 'english-literature', 'Q1',
    'SECTION A: Unseen Poetry\nRead the poem ‘Unfinished Poem’ by Barrie Wade (printed in the question paper).\n\nExplore how the writer presents nature in this poem.\nIn your answer, you should consider the writer’s:\n• descriptive skills\n• choice of language\n• use of form and structure.\nSupport your answer with examples from the poem.\n(Total for Question 1 = 20 marks)',
    4, 20,
    [
      kp('The writer presents nature as a cycle of growth: a tiny seed becomes a tender shoot, slender stalk, velvet bud and fragrant flower, then a shrivelled pod that produces a new seed', ['tiny seed', 'shoot', 'warm soil', 'slender stalk', 'velvet bud', 'fragrant flower', 'shrivelled pod', 'cycle', 'new seed', 'growth']),
      kp('Descriptive skills and sensory images present nature as delicate, beautiful and fragile, using ‘tender’, ‘velvet bud’, ‘fragrant flower’ and ‘happy visiting’ bees', ['tender', 'velvet bud', 'fragrant flower', 'sensory', 'senses', 'beautiful', 'delicate', 'bees', 'happy visiting', 'touch', 'smell']),
      kp('Language choices such as imperative verbs, gentle adjectives, alliteration, sibilance and onomatopoeia give instructions and bring the cycle to life; harsh ‘shrivelled’ contrasts with earlier soft adjectives', ['imperative', 'Drop it', 'Cover it', 'Water it', 'Shelter it', 'alliteration', 'sibilance', 'onomatopoeia', 'shrivelled', 'harsh', 'contrast', 'soft']),
      kp('Form and structure reflect the natural cycle: six triplets and a single line, repeated opening and closing line, anaphora ‘Here is the’, regular rhythm and contrasts between warm soil and cold wind', ['six triplets', 'single line', 'first line', 'last line', 'repeated', 'circular', 'anaphora', 'Here is the', 'rhythm', 'warm soil', 'cold wind', 'contrast', 'structure'])
    ],
    'Barrie Wade presents nature as a continuous cycle of growth and decay. The poem begins with a ‘tiny seed’ and follows it through a ‘tender shoot’ breaking ‘warm soil’, a ‘slender stalk’, a ‘velvet bud’ and a ‘fragrant flower’ visited by bees, before it becomes a ‘shrivelled pod’ that releases a new seed. The descriptive language is gentle and sensory: words such as ‘tender’, ‘velvet’ and ‘fragrant’ create delicacy, while the harsh adjective ‘shrivelled’ contrasts with the earlier beauty. Imperative verbs – ‘Drop it’, ‘Water it’, ‘Shelter it’ – sound like instructions and draw the reader into the process. Alliteration and sibilance add emphasis and smoothness. Structurally, the six triplets and final single line, the repeated first and last line and the anaphora ‘Here is the’ create a circular form that mirrors nature’s cycle.',
    'The real mark scheme uses five levels for AO2: Level 1 (1–4), Level 2 (5–8), Level 3 (9–12), Level 4 (13–16), Level 5 (17–20). It rewards analysis of language, form and structure with relevant examples. The OnTask check below marks key points, not an exam level.',
    'Write one paragraph on the cycle of nature, one on descriptive language and imagery, one on form and structure, and a short conclusion about the poem’s overall effect.',
    ['unseen poetry', 'nature', 'barrie wade', 'unfinished poem', 'language', 'form', 'structure', 'paper 1 literature'],
    withIds(IDS.litPoetry, IDS.litSkills),
    { levelBands: BANDS.litUnseen, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4et1-jun24-p1-q2', P.et01Jun24, 'english-literature', 'Q2',
    'SECTION B: Anthology Poetry\nRe-read Half-caste and Remember.\nCompare the ways the writers express their feelings in Half-caste and Remember.\nYou should make reference to language, form and structure.\nSupport your answer with examples from the poems.\n(Total for Question 2 = 30 marks)',
    4, 30,
    [
      kp('Half-caste is confrontational and direct: the speaker repeatedly demands ‘Explain yuself’ and rejects the offensive term ‘half-caste’ with anger and humour', ['Half-caste', 'confrontational', 'Explain yuself', 'reject', 'offensive', 'anger', 'humour', 'direct address', 'I will tell yu']),
      kp('Agard mixes standard English and Afro-Caribbean patois to express identity and belonging, using comparisons and imagery to question others’ assumptions', ['patois', 'standard English', 'mixed language', 'identity', 'belonging', 'comparison', 'imagery', 'Picasso', 'Tchaikovsky', 'weather']),
      kp('Remember is gentle, sad and tender: Rossetti directly addresses her partner about death and asks him to remember her, but finally to ‘forget and smile’ rather than grieve', ['Remember', 'gentle', 'sad', 'tender', 'death', 'partner', 'forget and smile', 'grieve', 'remember me']),
      kp('Both poems are personal and use direct address and repetition, but their tone and form contrast: Half-caste uses free verse and an aggressive, informal voice; Remember uses a Petrarchan sonnet, formal tone and a volta', ['both', 'personal', 'direct address', 'repetition', 'free verse', 'informal', 'aggressive', 'sonnet', 'formal', 'volta', 'contrast', 'tone'])
    ],
    'Both poems express deeply personal feelings through direct address, but in very different ways. In Half-caste, Agard confronts the listener with the repeated demand ‘Explain yuself’ and rejects the insulting term ‘half-caste’ with anger, wit and questions. He mixes standard English with Afro-Caribbean patois and uses comparisons – Picasso, Tchaikovsky, the weather – to show that identity is complex. In Remember, Rossetti speaks gently to her partner about her approaching death. Her tone is sad and tender, and she asks him to remember her, yet finally tells him it is better to ‘forget and smile’ than to grieve. Half-caste is written in free verse with an aggressive, informal voice, while Remember is a Petrarchan sonnet with a formal tone and a turn or volta in the final lines. Both poems use repetition to emphasise their feelings.',
    'The real mark scheme uses five levels for AO2 and AO3: Level 1 (1–6), Level 2 (7–12), Level 3 (13–18), Level 4 (19–24), Level 5 (25–30). A response that considers only one poem cannot go above Level 2. The OnTask check below marks key points, not an exam level.',
    'Plan by poem and by comparison: tone, direct address, language, form, and feelings about identity or death. Quote from both poems in each comparison paragraph.',
    ['half-caste', 'remember', 'john agard', 'christina rossetti', 'comparison', 'anthology poetry', 'paper 1 literature'],
    withIds(IDS.litPoetry, IDS.litSkills),
    { levelBands: BANDS.litAnth, marksNote: LEVEL_NOTE }
  ),
  W(
    'eng-r24-4et1-nov24-p1-q1', P.et01Nov24, 'english-literature', 'Q1',
    'SECTION A: Unseen Poetry\nRead the poem ‘Gathering Leaves’ by Robert Frost (printed in the question paper).\n\nExplore how the writer presents the gathering of leaves in this poem.\nIn your answer, you should consider the writer’s:\n• descriptive skills\n• choice of language\n• use of form and structure.\nSupport your answer with examples from the poem.\n(Total for Question 1 = 20 marks)',
    4, 20,
    [
      kp('The speaker describes gathering leaves as frustrating, endless and unrewarding: spades are ‘No better than spoons’, leaves are ‘light as balloons’ and the pile flows away like water', ['gathering leaves', 'frustrating', 'endless', 'No better than spoons', 'light as balloons', 'rustling', 'rabbit and deer', 'flowing', 'unrewarding', 'pointless']),
      kp('Descriptive skills create vivid images of the task: ‘rustling all day’, the ‘mountains I raise’ that ‘elude my embrace’, and leaves flowing over his arms and into his face', ['rustling all day', 'mountains', 'elude', 'embrace', 'arms', 'face', 'vivid', 'descriptive', 'sensory', 'image']),
      kp('Language choices such as onomatopoeia, simile, hyperbole, repetition, anaphora and rhetorical questions emphasise monotony and disappointment', ['onomatopoeia', 'simile', 'hyperbole', 'repetition', 'anaphora', 'Next to nothing', 'rhetorical question', 'what have I then', 'a crop is a crop', 'monotony']),
      kp('Form and structure support the meaning: six quatrains, first-person voice, rhyme, short lines and enjambment create a repetitive, nursery-rhyme feel, while contrasts and the final question leave the harvest open-ended', ['six quatrains', 'first-person', 'rhyme', 'short lines', 'enjambment', 'nursery rhyme', 'repetitive', 'contrast', 'final question', 'harvest'])
    ],
    'Frost presents gathering leaves as an endless, frustrating task. The speaker compares a spade to ‘No better than spoons’ and the leaves to ‘light as balloons’, showing how difficult they are to collect. The leaves are ‘rustling all day / Like rabbit and deer / Running away’, and the ‘mountains I raise’ elude his embrace and flow over his arms and face. The language uses onomatopoeia, simile, hyperbole and repetition: ‘Again and again’ stresses monotony, while ‘Next to nothing’ is repeated to show how little he has gained. The six quatrains, rhyme and short lines give the poem a repetitive, almost nursery-rhyme rhythm. Contrasts between spades and spoons, and loading and unloading, reinforce the futility, yet ‘a crop is a crop’ suggests some stubborn value in the work.',
    'The real mark scheme uses five levels for AO2: Level 1 (1–4), Level 2 (5–8), Level 3 (9–12), Level 4 (13–16), Level 5 (17–20). It rewards analysis of language, form and structure with relevant examples. The OnTask check below marks key points, not an exam level.',
    'Write one paragraph on the task and the speaker’s frustration, one on imagery and language, one on form and structure, then a short conclusion about the poem’s meaning.',
    ['unseen poetry', 'gathering leaves', 'robert frost', 'nature', 'language', 'form', 'structure', 'paper 1 literature'],
    withIds(IDS.litPoetry),
    { levelBands: BANDS.litUnseen, marksNote: LEVEL_NOTE }
  )
], BANDS: BANDS, GAPS: [
  { code: '4ET1', topic: 'Klara and the Sun (Literature Paper 1 Section C)', lessons: IDS.litKlara, reason: 'Klara and the Sun is a new 4ET1 set text for first teaching September 2024 and first assessment May 2026. No 2023-2025 4ET1 past-paper question exists for this text. Its lessons use real same-course 4ET1 questions from other texts to reach 8; no Klara question is claimed and no original is labelled as real.' },
  { code: '4EA1', topic: 'Paper 3 coursework', reason: 'Paper 3 coursework is internally assessed and has no external past-paper question. Lessons use recent 4EA1 Paper 2 questions on the same poetry/prose and imaginative writing skills.' }
] };
