'use strict';
/*
 * Package OnTask with @electron/packager.
 *   node scripts/pack.js linux
 *   node scripts/pack.js mac      (unsigned arm64 + x64 zips, built on any OS)
 */
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const crypto = require('crypto');
const { packager } = require('@electron/packager');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const ELECTRON_VERSION = require(path.join(ROOT, 'node_modules', 'electron', 'package.json')).version;

const IGNORE = [
  /^\/out($|\/)/, /^\/tests($|\/)/, /^\/scripts($|\/)/, /^\/docs($|\/)/, /^\/\.tools($|\/)/, /^\/\.git($|\/)/,
  /^\/node_modules($|\/)/, /^\/files($|\/)/, /^\/README\.md$/, /^\/package-lock\.json$/, /^\/\.gitignore$/
];

function zipEntries(cwd, entries, zipPath) {
  fs.rmSync(zipPath, { force: true });
  execFileSync('zip', ['-qry', zipPath].concat(entries), { cwd: cwd, stdio: 'inherit' });
  return zipPath;
}
function macBundlePath(appPath) {
  if (appPath.endsWith('.app')) return appPath;
  const found = fs.readdirSync(appPath).filter(n => n.endsWith('.app'));
  if (!found.length) throw new Error('No .app bundle found in ' + appPath);
  return path.join(appPath, found[0]);
}
function openOnMacText(arch, signed) {
  return [
    'OnTask for macOS (' + arch + ') - how to open',
    '================================================',
    '',
    '1. Unzip this file. You get OnTask.app and this OPEN-ON-MAC.txt.',
    '2. Drag OnTask.app to Applications.',
    '3. First open: right-click OnTask.app and choose Open, then Open again.',
    '   If macOS still blocks it, open Terminal and run:',
    '       xattr -dr com.apple.quarantine /Applications/OnTask.app',
    '   Then run the ad-hoc signature if one is not already in place:',
    '       codesign --force --deep --sign - /Applications/OnTask.app',
    '   and right-click Open OnTask.app again.',
    signed
      ? 'This build was ad-hoc signed with codesign --sign - on macOS.'
      : 'This build was made in a Linux container, so it is NOT ad-hoc signed and was not launched on macOS here. Run the codesign command above on the Mac if macOS asks.',
    '',
    '4. On first run, set up your workspace (write the unlock code on paper) or try the sample workspace.',
    '',
    'Trial Revision Planner (18 Dec 2026 to 21 Jan 2027)',
    '- Open Planner in the left bar or on the mobile nav. The Today card shows the next block, exam countdowns and competition countdowns.',
    '- Default Week A / Week B timetable matches the school timetable from the screenshot; edit any slot in the timetable editor and save. Study blocks never sit over a school lesson or exam.',
    '- Every block opens its exact OnTask lesson, generated lesson or mock paper. Missed blocks move to a free slot within 3 days.',
    '- Competition caps: IMO at most 15 min a day, dropped on every exam morning and exam day; BIO at most two 20 min blocks a week before 6 Jan and none on or after 6 Jan (paper 6 Jan); UKChO one 30 min weekend block before 15 Jan, then full focus 15-21 Jan (paper 21 Jan). The Planner shows these caps in the Competition caps card on every block.',
    '- All other time outside school lessons goes to the 10 trial subjects in their set weights (Spanish 13, Geography 13, English Literature 13, English Language 11, Physics 13, Chemistry 10, Biology 7, Maths and FSMQ 4, Computer Science 8, Design and Technology 8). Competitions never push a trial subject below its weight.',
    '- Dynamic plan from real answers: every lesson check, mock paper question, whiteboard answer and checklist tick records the topic, right or wrong, and missed mark-scheme points. Nothing is filled in by the app.',
    '- A weak topic moves to the top of the next day and returns within 3 days with a new question; a topic that keeps being right gets less time; subject weights shift a few points to the weakest subject until it improves. Moved blocks show a one-line reason, for example "moved up: you missed this on 18 Dec".',
    '- Adaptive lessons: a right first-try answer skips the next teach step; a wrong answer goes back to the explanation or an easier retry question; a topic with repeat mistakes starts its next lesson with the re-teach first.',
    '- Full-session lessons (Round 4): every lesson teaches with a worked example and runs at least 12 questions, or 20 for a vocabulary or grammar drill (including Spanish and French lessons). Question types are mixed and the last few questions are harder.',
    '- A lesson ends only at mastery: at least 80% correct overall AND the last 3 in a row right. If not, it gives new questions on the missed points and keeps going until mastery. It never ends after 3 questions. Progress shows "Question X of Y" and "20–30 min expected".',
    '- Spanish course (Round 4): 60 lessons from Sheet A (volunteering and the present subjunctive), Sheet B (Christmas Holiday Revision 2026), the Edexcel iGCSE core vocabulary themes and WOW phrases. Each lesson has 20 questions to mastery.',
    '- Physics course (Round 5): 107 short mastery lessons covering every Edexcel iGCSE 4PH1 section (forces and motion, moments, electricity, waves, energy, solids/liquids/gases, magnetism and electromagnetism, radioactivity and particles, astrophysics) plus the maths skills appendix. Every lesson has a spec point, teaching, worked examples, mixed question types and 20 questions to mastery. 101 lessons are marked "January trial list"; the 6 summer-only lessons (specific heat capacity, gas law equations, transformers) are marked "Summer exams (not in January trial)" and are on the checklist but not scheduled before the January trial.',
    '- Chemistry course (Round 5): 114 short mastery lessons covering every point on sb\'s Fifth Form Chemistry January Trial list and the Edexcel iGCSE 4CH1 topics (states and kinetic theory, atomic structure, formulae and calculations, bonding and structure, tests for ions and gases, periodic table, Group 1 and Group 7, reactivity series, gases in the atmosphere, organic chemistry, acids/bases/salts, electrolysis, energetics, rates and equilibrium). Every lesson has a spec point and is marked Core (non-bold, 90 lessons) or Extension (bold, 24 lessons). Cards, the Lesson Lock and the planner checklist show these tags.',
    '- Planner links (Round 5): every Physics and Chemistry topic on the topic checklists now points to a lesson in the new courses, and every planned Physics or Chemistry block opens that new lesson in Lesson Lock.',
    '- FSMQ Additional Maths course (Round 6, OCR 6993): 128 short mastery lessons covering all 62 statements in the current OCR FSMQ Additional Maths (6993) specification across 7 sections: algebra (AL1-AL11), enumeration including sequences, binomial and probability (EN1-EN6), coordinate geometry (CG1-CG8), Pythagoras and trigonometry (PT1-PT6), calculus (CA1-CA15), numerical methods (NM1-NM9) and exponentials and logarithms (EL1-EL7). Every lesson has a spec point, a Foundation/Core/Stretch difficulty tag, teaching, at least two worked examples, mixed question types and 20 questions to mastery. Seven optional lessons are clearly labelled "Beyond 6993": arithmetic and geometric series sums, limiting sum, sampling and bias, hypothesis testing basics, radians, and differentiation from first principles. The current 6993 specification has no vectors, matrices, sampling or formal hypothesis testing; radians and first principles are beyond its content and trigonometry is in degrees only.',
    '- Planner links (Round 6): the Maths checklist lists all seven FSMQ sections first, each tagged FSMQ 6993 and linked to an FSMQ course lesson; every planned FSMQ block carries the note "FSMQ Additional Maths 6993 · OCR" and opens that lesson in Lesson Lock.',
    '- Biology course (Round 7, Edexcel IGCSE 4BI1): 126 short mastery lessons covering all 147 statements on sb\'s Fifth Form Biology January trial list across sections 1-5. Every lesson has a 4BI1 spec point, a Foundation/Core/Stretch difficulty badge and the January trial tag, clear teaching, at least two worked examples, four key terms, mixed question types including numeric calculations with units, and 20 questions to mastery. 24 hard-topic lessons have extra-rich teaching and at least three worked examples. 28 lessons are marked "Triple Award only (B)" covering all 32 B statements; 14 lessons are marked "Core practical" for 2.9, 2.12, 2.14B, 2.17, 2.23, 2.33B, 2.39, 2.45B, 2.50, 2.58B, 3.5, 4.2, 4.4B and 5.6, with method, variables, results and likely exam questions. The school trial list does not include 2.70-2.95B, 5.15, 5.16 or 5.20B, so those are not in the course.',
    '- Planner links (Round 7): the Biology checklist has 21 January trial topics linked to the new Biology course, tagged January trial list, Triple Award only (B), Core practical or rich teaching where relevant; every planned Biology block carries the note "Edexcel IGCSE Biology 4BI1 · January trial list" (plus any B or practical tag) and opens that lesson in Lesson Lock.',
    '- Geography course (Round 8, AQA GCSE Geography 8035): 147 short mastery lessons covering all 27 specification codes across all three papers, with no school revision list supplied so the whole specification is marked January trial. Paper 1 (66 lessons): natural hazards (including Chile 2010, Nepal 2015, Typhoon Haiyan 2013 and the 2022 UK heatwave and drought), the living world (including Epping Forest, Malaysia, Thar Desert and Svalbard) and UK physical landscapes (including Swanage Bay and Studland, Lyme Regis, River Tees, Boscastle and the Lake District). Paper 2 (58 lessons): urban issues and challenges (including Lagos, Rio Favela Bairro, London, Stratford Olympic Park and BedZED), the changing economic world (including Kenya tourism, Nigeria, Nissan Sunderland and UK rural change) and resource management (including Punjab Green Revolution, Nairobi urban farming, China South-North Water Transfer, Rajasthan johads, North Sea oil and gas and M-KOPA solar Kenya). Paper 3 (23 lessons): issue evaluation and the pre-release booklet, fieldwork enquiry, methods, data presentation, analysis, evaluation and unfamiliar fieldwork, and geographical skills including OS maps, grid references, scale, contours, graphs, statistics, photographs, field sketches and GIS. Every lesson has an AQA 8035 spec point, Foundation/Core/Stretch difficulty, teaching, at least two worked examples, four key terms, mixed question types including describe, explain and evaluate, and 20 questions to mastery. 29 named case-study lessons have Location, Causes, Effects and Responses; 29 lessons are extra-rich; 15 lessons are marked Geographical skills; cards and Lesson Lock show Paper 1/2/3, case study, skills, spec, difficulty and January trial badges.',
    '- Planner links (Round 8): the Geography checklist has 43 January trial topics (19 Paper 1, 16 Paper 2, 8 Paper 3) linked to the new Geography course, tagged Paper 1/2/3, case study, geographical skills or rich teaching; all 43 are scheduled and every planned Geography block carries the note "AQA GCSE Geography 8035 · Paper N · January trial list" (plus case study or skills where relevant) and opens that lesson in Lesson Lock.',
    '- English courses (Round 9, Edexcel IGCSE English Language A 4EA1 and English Literature 4ET1): 142 short mastery lessons (56 Language, 86 Literature; Round 29 adds 2 Literature Paper 3 exam-skills lessons) covering the whole specification because no school revision list was supplied, with every lesson marked January trial list. Language: Paper 1 reading skills and all ten Part 1 anthology non-fiction texts, Paper 1 transactional writing (overview, letter, article, speech, guide/leaflet, review, blog, planning, sentence variety and a 45-mark model answer), Paper 2 poetry and prose skills and all ten Part 2 anthology poems and prose texts, Paper 2 imaginative writing, Paper 3 coursework and exam skills. Literature: Macbeth (context, plot, every act and key scene, five character lessons, six theme lessons, key quotations, extract and whole-text essay skills); An Inspector Calls (context, plot, every act, six character lessons, four theme lessons, key quotations, essay skills); Klara and the Sun (context, narrative viewpoint, six plot parts, five character lessons, three theme lessons, key quotations, essay skills); all 16 anthology poems with context, form and structure, language, themes, key quotations and comparison practice; unseen poetry; and 30-mark essay, short embedded quotation and context skills. Every lesson has an Edexcel 4EA1/4ET1 section reference, a Language/Literature subject badge, a Foundation/Core/Stretch difficulty badge, teaching with model paragraphs or sentence starters, worked examples, four key terms, four quotation-recognition questions, an Evaluate choice, a harder Analyse choice, key-point written answers and 20 questions to mastery. 67 lessons are extra-rich.',
    '- Planner links (Round 9): the English Language checklist has 26 January trial topics and the English Literature checklist 42, linked to the new English courses and tagged Paper 1/2/3, Language/Literature, Anthology text, Rich teaching and January trial list; all are scheduled and every planned English block opens that lesson in Lesson Lock.',
    '- Past paper questions step (Round 18): every one of the 1,596 built-in lessons ends with 8 real past paper or competition questions. The bank has 535 real questions across all built-in courses: Edexcel, AQA, OCR, RSC UKChO 2024, UKBC BBO sample, IMO Shortlist 2023/2024 and British Informatics Olympiad. Every question has board, paper code, year, question reference, question-paper and mark-scheme links, and a mark scheme or worked answer that scores full marks through the whiteboard marker. Where a subtopic has fewer than 8 real questions, the rest come from the same subject and tier; DT 8552 lessons now use real AQA 8552 June 2023 questions. Answers stay hidden until a real attempt, mark point by point, show missing points, allow retry and count towards finishing. Sources are listed in PAST-PAPER-SOURCES.md. Marking is key-point matching, not a human examiner.',
    '- Maths course (Round 11, Edexcel IGCSE Mathematics A 4MA1 Higher): 128 mastery lessons covering all 39 statements of the 4MA1 Higher specification across 9 sections: number, ratio and proportion, algebra, sequences and functions, graphs, geometry and trigonometry, vectors, calculus, and probability and statistics. Every lesson maps to an official 4MA1 reference and a Foundation/Core/Stretch difficulty band, is marked January trial list for Maths A 4MA1H (Thu 14 Jan 2027, 09:00, Paper 1H and Paper 2H, calculator allowed), and 56 Higher-tier-only lessons (including all of 2.5, 3.2, 3.4 and 5.1) carry a Higher tier only badge. 32 rich lessons cover calculus, 3D trigonometry and vectors, complex algebra, simultaneous/quadratic equations, functions, circle theorems, conditional/tree probability and mixed two-topic problems, with analogy/method/picture styles, an interactive faded example, misconception check and teach-back. Maths notation (fractions, indices, surds, trig, vectors and inequalities) renders with stacked fractions, superscripts, root and column-vector brackets and no horizontal overflow at 360 px and 320 px. No school Maths revision list was supplied, so topics are mapped from the official 4MA1 specification, not a school list.',
    '- Computer Science course (Round 12, AQA GCSE Computer Science 8525, school subject AQA Computing 8525A, C# examples): 128 mastery lessons covering all 36 taught 8525 specification references in 8 sections: algorithms (15), programming (30), data representation (25), computer systems (21), networks (8), cyber security (11), relational databases and SQL (10), and ethical, legal and environmental impacts (8). Every lesson maps to a 8525 reference and a Foundation/Core/Stretch difficulty band (43/73/12), carries the January trial list tag for Computing 8525A (Fri 15 Jan 2027, 09:00, Paper 1 and Paper 2) and a Paper 1 · C# or Paper 2 label, and has 20 mixed questions to mastery, C# code examples in 35 lessons and tables in 8. 19 rich lessons have analogy/method/formal styles, an interactive faded example, misconception check and teach-back. C# code blocks and tables render safely and wrap with no horizontal overflow at 360 px and 320 px.',
    '- Planner links (Round 12): Computer Science weight is 8 (weights rebalanced to keep the total at 100: Spanish 15, Geography 13, English Literature 13, English Language 11, Physics 16, Chemistry 10, Biology 7, Maths/FSMQ 4, Computer Science 8, DT 3), and the Computer Science checklist adds 8 8525 section topics (all 8 scheduled before the trial, with the existing legacy CS topics kept), tagged AQA 8525A, Paper 1 / Paper 2, Rich teaching and January trial list. The trial is set to Computing 8525A on Fri 15 Jan 2027, 09:00, and every planned CS block opens its 8525 lesson.',
    '- CS 8525 past paper step (Round 18): all 128 lessons end with 8 real AQA 8525 / OCR J277 Computer Science questions.',
    '- Design and Technology course (Round 13, AQA GCSE Design and Technology 8552/8555, autonomous ball-collecting robot NEA examples): 112 mastery lessons covering all 28 written-paper references (3.1.1-3.1.6, 3.2.1-3.2.10, 3.3.1-3.3.12) and NEA guidance in 4 sections: core technical principles (28), specialist technical principles (36), designing and making principles (36) and NEA robot project (12). Every lesson maps to a 8552 reference and a Foundation/Core/Stretch band (30/81/1), carries the January trial list tag for DT 8552 (Thu 14 Jan 2027, 13:30) and a Paper 1 · 8552 or NEA · 8552 label, and has 20 mixed questions to mastery, teaching, worked examples and four key terms. 16 rich lessons have analogy/method/formal styles, an interactive faded example, misconception check and teach-back. All 12 NEA lessons use the autonomous ball-collecting robot: brief, specification, concepts, materials, structure and drive, collection mechanism, control electronics and programming, prototype making, testing and evaluation, portfolio evidence and final evaluation.',
    '- Planner links (Round 13): Design and Technology weight is raised from 3 to 8 for the NEA and written paper (weights rebalanced to keep the total at 100: Spanish 13, Geography 13, English Literature 13, English Language 11, Physics 13, Chemistry 10, Biology 7, Maths/FSMQ 4, Computer Science 8, DT 8). The DT checklist adds 9 8552 topics (all 9 scheduled before the trial, legacy DT topics kept), tagged AQA 8552/8555, Paper 1 written paper + NEA, autonomous ball-collecting robot examples, Rich teaching and January trial list: Thu 14 Jan 2027 13:30. The DT trial is set to DT 8552 on Thu 14 Jan 2027, 13:30; every planned DT block opens its 8552 lesson.',
    '- DT 8552 past paper step (Round 18): all 112 lessons end with 8 real AQA 8552 June 2023 questions.',
    '- Round 13 Mac fixes: mac-adapter parses key=value lsappinfo output (LSDisplayName, CFBundleName, CFBundleIdentifier) so allowed study apps stay open and protected system apps are never closed; the lesson done summary shows numeric past-paper counts and marks instead of true of 2 or 0 / 0 marks; the 320 px bottom bar labels no longer overlap or clip.',
    '- Spanish vocabulary decks (Rounds 14 and 17): a vocabulary section inside the existing Spanish course adds 20 Quizlet decks (3,141 terms) including Edexcel IGCSE Minimum Core Vocabulary (1,721 terms), Environment (98), WOW Phrases (65), Time Expressions (36), Theme E sections 1-5 (Special Occasions 60, Hobbies/sport 87, Shopping/money 68, Health issues 77, Food & drink 155), Theme D sections 2-3 (Weather & Climate 60, Travel & Transport 94), Theme C sections 1-5 (House & home 62, Daily routines 121, Role models 28, Family & friends 107, Childhood 23) and Theme B sections 1, 2, 4 and 5 (School life 117, School Rules & Pressures 49, Work, Careers & Volunteering 87, Future plans 26). Each deck lesson runs 20-question sessions mixing ES->EN, EN->ES and fill-the-gap recall with explanation and worked example sentences, wrong answers return to mastery and spaced retrieval saves due dates (1/3/7/14/30/60 days) across sessions. Spanish planner weight stays 13 and all 7 existing topics stay; 20 vocabulary topics are scheduled before the Spanish trial on Tue 12 Jan 2027 09:00. Flagged: 110 core duplicate pairs, 5 Environment duplicate pairs and 4 incomplete core rows kept but not quizzed.',
    '- Planner links (Round 11): the Maths checklist adds 9 4MA1H topics (all 9 scheduled before the trial, with the existing FSMQ and legacy Maths topics kept), tagged Paper 1H / 2H, Higher tier only where relevant, Rich teaching and January trial list; every planned 4MA1H block carries the note "Edexcel IGCSE Mathematics A (4MA1) Higher · Paper 1H / 2H · calculator allowed · January trial list" and opens that lesson. Maths keeps its planner weight and the trial is set to Maths A 4MA1H on Thu 14 Jan 2027, 09:00.',
    '- Maths 4MA1H past paper step (Round 18): all 128 lessons end with 8 real Edexcel/OCR/AQA maths questions, filled from the same-tier maths bank where a subtopic has fewer than 8.',
    '- Round 29 (olympiad depth and coverage): the hub now has 210 olympiad lessons across 4 tracks: IMO 58 (ordered core, Shortlist proof bands, handout and depth lessons), IChO 86 (core, UKChO Round 1, prep and depth lessons), BIO 42 (real sample-paper plus depth lessons) and BBO 24. The general library lists 1,386 non-olympiad cards and 1,596 built-in lessons work offline. The planner keeps olympiad blocks after the school trial blocks. IMO Longlist and Shortlist lessons are original teaching, not copied official questions; answers are key-point marked, not by an external examiner.',
    '- Round 30 (local AI marker): when Local AI is on and the small model is installed, OnTask marks every question point by point against the real mark scheme (GCSE, olympiad, mock papers, whiteboard and proof questions) and shows who marked it, the earned mark, the reason citing the answer and the next step. The app calculates the final score from the canonical mark-scheme points, so the model cannot invent marks; a malformed reply, timeout (45 seconds), low memory, missing model or busy lock silently falls back to the built-in rules and says so. It uses one request at a time, the existing memory guard and no model larger than 2B by default. No cloud AI is used for local marking. New marker strings are in seven language packs; the six non-English packs are drafts that need a native-speaker check, and the Marking language selector in Settings translates the new marking labels only. No sound.',
    '- Round 31 (Settings card badge fix): the Local AI reading badge now uses the same free-memory measure as the Check local reader button (macOS vm_stat reusable memory, not only os.freemem()), so on an 8 GB Mac with Ollama running it no longer says not available or low memory while Check says ready. The badge now gives the real reason: ready with the model name, low memory with the free MB it needs, model missing with the ollama pull command, or Ollama off, and it matches the Check local reader result. Long badge text wraps at 320 px in all 7 marking languages. No sound.',
    '- Round 32 (test fixes only): no app behaviour change. Fixed the Round 31 memory test so the test memory fixture wins over the real macOS vm_stat read, and fixed the Round 30 timeout test so Node keeps running until the timeout fires on macOS. No sound.',
    '- All times are local. No sound. Works offline. The next block and countdowns also show inside Lesson Lock.',
    '',
    'Whiteboard answers and offline handwriting reading (Round 2 whiteboard)',
    '- On any lesson question or mock paper question press "Write your answer". OnTask starts a local whiteboard server on this Mac (no Vercel, no internet).',
    '- On the Surface (same Wi-Fi), open the Wi-Fi address shown in the whiteboard panel (http://<Mac-IP>:<port>/whiteboard?token=...). If macOS asks, allow incoming connections for OnTask on your private network.',
    '- Pen, eraser, undo, clear and Done work with a Surface pen, mouse or trackpad. Press Done and the ink PNG goes to the bundled offline reader (tesseract.js 7.0.0 LSTM + eng.traineddata tessdata_best in vendor/ocr). Nothing downloads at run time.',
    '- OnTask shows the recognised text clearly, in a "Recognised text - fix any misread words" edit box. Check it against your ink, fix anything misread, then press "Mark this answer". OnTask will not mark from ink without text and never invents a mark.',
    '- Marking uses the same mark scheme as typed answers: 6-mark biology awards each point, names missing points, teaches them and offers the question again; numeric answers check value and unit; proofs check rubric rows. Ink, recognised text, edited text, mark and feedback are saved in Lessons > Whiteboard answers.',
    '- Second path: "Send ink image to Freebuff" saves ink.png, question.md (question and mark scheme) and prompt.txt in one folder under Documents/OnTask Freebuff Handoffs, shows the folder path, copies a prompt and opens Freebuff so it can read the image and mark it.',
    '- HONEST LIMIT: handwriting reading is not perfect. In the test set (15 synthetic pen-stroke samples, not real human handwriting) mean word accuracy was 81.9%; neat print was mostly 98-100%, but joined-up, crossings-out and maths symbols were lower (41.7-81.3%), so raw OCR marks were 34/45 against 45/45 after fixing words in the edit box. Real Surface handwriting on a Mac was not tested here.',
    '',
    'Limits: OnTask is a strong focus blocker, not a security boundary. The dynamic plan only reacts to real answers recorded in OnTask; a topic with no answers yet keeps the balanced plan, and a wrong mock question changes the next competition block only inside its cap. The Physics, Chemistry, Biology, Geography, FSMQ, English, Maths 4MA1H and CS 8525 courses were checked automatically for structure, marking and coverage, not by an external examiner; the questions in the mastery blocks are original exam-style questions, not past papers; the separate past paper step now ends every built-in lesson with 8 real board or competition questions (Round 18). The Geography course covers the whole published AQA 8035 specification because no school revision list was supplied; it is not confirmed against the school list, case-study figures are rounded AQA-level teaching values, and Paper 3 issue-evaluation and fieldwork lessons teach the skills using worked examples rather than live pre-release material. The English Language and Literature courses cover the whole published Edexcel IGCSE 4EA1 and 4ET1 specification because no school revision list was supplied; they are not confirmed against the school list. Short quotations are teaching illustrations and some wording can vary by edition, so check quotations against the school text; the courses contain only 26 Language and 42 Literature checklist topics because the fixed planner has limited English blocks before the January trial, while all 142 English lessons are in the library. Summer-only Physics points (specific heat capacity, gas law equations, transformers) are not scheduled before the January trial. The Biology course covers exactly the 147 statements on the school trial list, not the full 4BI1 specification: 2.70-2.95B, 5.15, 5.16 and 5.20B are not on that list and are not taught. The Edexcel IGCSE Mathematics A (4MA1) Higher course covers all 39 statements of the published 4MA1 specification; no school Maths revision list was supplied, so it is mapped from the specification and is not confirmed against the school list. All 128 Maths 4MA1H lessons end with 8 real maths questions; where a subtopic has fewer than 8 of its own, the rest are from the same-tier maths bank. The CS 8525 course covers all 36 taught 8525 references mapped from the published AQA specification; no school CS revision list was supplied, so it is not confirmed against the school list. The DT 8552 course covers all 28 written-paper references and NEA guidance mapped from the published AQA 8552 specification; no school DT revision list was supplied, so it is not confirmed against the school list, and all 112 DT lessons now end with 8 real AQA 8552 questions (June 2023 paper and mark scheme). All 128 CS 8525 lessons also end with 8 real AQA 8525 / OCR J277 questions. The CS mastery questions are original exam-style questions, not past papers; the C# code is teaching illustration checked for syntax by structure only and was not compiled on Windows or macOS. The plan has a fixed number of Chemistry, Biology and Maths/FSMQ blocks, so not every Chemistry or Biology topic, not every lesson of the 128 Maths 4MA1H lessons, and not every one of the 128 FSMQ lessons, appears in every plan until topics are ticked or weak answers reflow it. Offline OCR needs the edit box check, especially for joined-up writing, crossings-out and maths symbols. Local whiteboard uses a per-session token and plain HTTP on the local network only; close the whiteboard when finished.',
    ''
  ].join('\n');
}

const MAC_EXTEND_INFO = {
  CFBundleDisplayName: 'OnTask',
  NSHumanReadableCopyright: 'OnTask for Shaurjesh. Local only. No sound.',
  LSMinimumSystemVersion: '11.0',
  NSHighResolutionCapable: true,
  NSLocalNetworkUsageDescription: 'OnTask runs a local whiteboard page on your Wi-Fi so your Surface pen can write answers to this Mac. OnTask only uses your local network for this page.'
};

async function build(target) {
  const platform = target === 'mac' ? 'darwin' : 'linux';
  const arches = target === 'mac' ? ['arm64', 'x64'] : ['x64'];
  const outRoot = path.join(OUT, target === 'mac' ? 'mac' : 'linux');
  fs.mkdirSync(outRoot, { recursive: true });
  const built = [];
  for (const arch of arches) {
    console.log('[pack] ' + platform + ' ' + arch + ' (Electron ' + ELECTRON_VERSION + ')');
    const appPaths = await packager({
      dir: ROOT, out: outRoot, name: 'OnTask', platform: platform, arch: arch,
      electronVersion: ELECTRON_VERSION, overwrite: true, asar: { unpackDir: 'vendor/ocr' }, prune: false, quiet: true,
      icon: platform === 'darwin' ? path.join(ROOT, 'assets', 'icon.icns') : path.join(ROOT, 'assets', 'icon.png'),
      appBundleId: 'com.ontask.app', appCategoryType: 'public.app-category.education',
      extendInfo: MAC_EXTEND_INFO,
      ignore: IGNORE
    });
    const appPath = appPaths[0];
    let artifact = appPath;
    let codesign = 'not needed';
    let appAsarSha256 = null;
    let openOnMacPath = null;
    if (platform === 'darwin') {
      const bundlePath = macBundlePath(appPath);
      if (process.platform === 'darwin') {
        execFileSync('codesign', ['--force', '--deep', '--sign', '-', bundlePath], { stdio: 'inherit' });
        codesign = 'ad-hoc (codesign --force --deep --sign -)';
        console.log('[pack] ad-hoc signed ' + bundlePath);
      } else {
        codesign = 'skipped: ad-hoc codesign needs macOS (built on ' + process.platform + ')';
        console.log('[pack] WARNING: ' + codesign);
      }
      const openText = openOnMacText(arch, process.platform === 'darwin');
      openOnMacPath = path.join(outRoot, 'OPEN-ON-MAC.txt');
      fs.writeFileSync(openOnMacPath, openText);
      const resDir = path.join(bundlePath, 'Contents', 'Resources');
      if (!fs.existsSync(resDir)) throw new Error('Missing Resources folder in ' + bundlePath);
      fs.writeFileSync(path.join(resDir, 'OPEN-ON-MAC.txt'), openText);
      const asarPath = path.join(resDir, 'app.asar');
      if (!fs.existsSync(asarPath)) throw new Error('Missing app.asar in ' + bundlePath);
      appAsarSha256 = crypto.createHash('sha256').update(fs.readFileSync(asarPath)).digest('hex');
      const macDir = path.dirname(bundlePath);
      fs.writeFileSync(path.join(macDir, 'OPEN-ON-MAC.txt'), openText);
      artifact = zipEntries(macDir, [path.basename(bundlePath), 'OPEN-ON-MAC.txt'], path.join(outRoot, 'OnTask-' + arch + '.zip'));
    }
    const size = fs.statSync(artifact).size;
    built.push({ platform, arch, path: artifact, sizeMB: Math.round(size / 1048576 * 10) / 10, codesign, openOnMac: openOnMacPath ? path.basename(openOnMacPath) : null, appAsarSha256 });
    console.log('[pack] built ' + artifact + ' (' + Math.round(size / 1048576 * 10) / 10 + ' MB)');
  }
  fs.writeFileSync(path.join(outRoot, 'build-info.json'), JSON.stringify({ when: new Date().toISOString(), electron: ELECTRON_VERSION, target, built }, null, 2));
  return built;
}

if (require.main === module) {
  const target = process.argv[2] || (process.platform === 'darwin' ? 'mac' : 'linux');
  build(target).catch((err) => { console.error('[pack] failed:', err); process.exit(1); });
}
module.exports = { build, MAC_EXTEND_INFO };
