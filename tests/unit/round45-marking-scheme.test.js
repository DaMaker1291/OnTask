'use strict';
/* Round 45: real-list classifier names, AI marking reconciliation and scheme page view. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const Mode = require('../../src/core/past-paper-mode');
const Lesson = require('../../src/core/lesson');
const Bank = require('../../src/core/lesson-bank');
const LocalRubric = require('../../src/core/local-rubric');
const Store = require('../../src/core/past-paper-store');

const ROOT = path.resolve(__dirname, '..', '..');
const NOW = 1700000000000;
const CHEM_COVER = 'Pearson Edexcel International GCSE\nCHEMISTRY\nPaper 1C\n4CH1/1C\nTime allowed: 2 hours\nAnswer all questions.\nTotal marks: 110';
const PHYSICS_COVER = 'Physics\n5th Form mock trial exam\nTime allowed: 1 hour 15 minutes\nAnswer all questions.\nTotal marks: 60';

test('Round 45 real names: Revision Chemistry, ER/report skips, specimen, mock Physics, trial pairs and non-papers', () => {
  const lib = Mode.buildPastPaperLibrary([
    { name: 'June 2019 Core Paper.pdf', rel: '7. Revision/2019/June 2019 Core Paper.pdf', text: CHEM_COVER },
    { name: 'June 2019 Core Paper MS.pdf', rel: '7. Revision/2019/June 2019 Core Paper MS.pdf', text: '' },
    { name: 'June 2019 Core Paper ER.pdf', rel: '7. Revision/2019/June 2019 Core Paper ER.pdf', text: 'Examiner report\nCommon errors' },
    { name: 'June 2019 Ext Paper 2.pdf', rel: '7. Revision/2019/June 2019 Ext Paper 2.pdf', text: CHEM_COVER },
    { name: 'June 2019 Ext Paper 2 MS.pdf', rel: '7. Revision/2019/June 2019 Ext Paper 2 MS.pdf', text: '' },
    { name: 'Nov 2020 1C.pdf', rel: '7. Revision/2020/June/Nov 2020 1C.pdf', text: CHEM_COVER },
    { name: 'Nov 2020 1C MS.pdf', rel: '7. Revision/2020/June/Nov 2020 1C MS.pdf', text: '' },
    { name: 'Nov 2020 1C Exam Report.pdf', rel: '7. Revision/2020/June/Nov 2020 1C Exam Report.pdf', text: 'Examiner report' },
    { name: '2023 June Core R.pdf', rel: '7. Revision/2023/2023 June Core R.pdf', text: CHEM_COVER },
    { name: '2023 June Core R MS.pdf', rel: '7. Revision/2023/2023 June Core R MS.pdf', text: '' },
    { name: 'IGCSE Chemistry 2017 specification.pdf', rel: '7. Revision/IGCSE Chemistry 2017 specification.pdf', text: 'IGCSE Chemistry (4CH1) specification\nAssessment overview' },
    { name: 'Chemistry 1C - Specimen paper.pdf', rel: '7. Revision/Specimen Papers/Chemistry 1C - Specimen paper.pdf', text: 'Pearson Edexcel International GCSE\nCHEMISTRY\nSpecimen Paper' },
    { name: 'IGCSE Chemistry Sample Paper (9-1).pdf', rel: '7. Revision/Specimen Papers/IGCSE Chemistry Sample Paper (9-1).pdf', text: 'CHEMISTRY sample paper' },
    { name: '5th Form Core Trial Exam 2024.pdf', rel: '5. Past mock exam papers/5th Form Core Trial Exam 2024.pdf', text: PHYSICS_COVER },
    { name: '5th Form Core Trial Exam 2024 MS.pdf', rel: '5. Past mock exam papers/5th Form Core Trial Exam 2024 MS.pdf', text: '' },
    { name: '5th Form Extension Trial Exam 2024.pdf', rel: '5. Past mock exam papers/5th Form Extension Trial Exam 2024.pdf', text: PHYSICS_COVER },
    { name: '5th Form Extension Trial Exam 2024 MS.pdf', rel: '5. Past mock exam papers/5th Form Extension Trial Exam 2024 MS.pdf', text: '' },
    { name: '5th Physis Trial Exam (Double Science) 2026.pdf', rel: '5. Past mock exam papers/5th Physis Trial Exam (Double Science) 2026.pdf', text: '' },
    { name: '5th Physis Trial Exam (Double Science) 2026 MS.pdf', rel: '5. Past mock exam papers/5th Physis Trial Exam (Double Science) 2026 MS.pdf', text: '' },
    { name: 'TRIAL Paper 1 2023.pdf', rel: '7. Trial Resources/2023/TRIAL Paper 1 2023.pdf', text: CHEM_COVER },
    { name: 'TRIAL Paper 2 2023.pdf', rel: '7. Trial Resources/2023/TRIAL Paper 2 2023.pdf', text: CHEM_COVER },
    { name: '5th Form Trial PAPER 2 - MS.pdf', rel: '7. Trial Resources/2024/5th Form Trial PAPER 2 - MS.pdf', text: 'Mark Scheme' },
    { name: 'Paper 1 TRIAL MS.pdf', rel: '7. Trial Resources/2024/Paper 1 TRIAL MS.pdf', text: 'Mark Scheme' },
    { name: 'TRIAL Paper 1 2023.pdf', rel: '7. Trial Resources/2024/TRIAL Paper 1 2023.pdf', text: CHEM_COVER },
    { name: 'TRIAL Paper 2 2023.pdf', rel: '7. Trial Resources/2024/TRIAL Paper 2 2023.pdf', text: CHEM_COVER },
    { name: 'Jan 2025 Biology TRIAL Paper 1.pdf', rel: '7. Trial Resources/2025/Jan 2025 Biology TRIAL Paper 1.pdf', text: '' },
    { name: 'Jan 2025 Biology TRIAL Paper 2.pdf', rel: '7. Trial Resources/2025/Jan 2025 Biology TRIAL Paper 2.pdf', text: '' },
    { name: '5th Form Revision List for Trial Exam 2027.pdf', rel: '7. Trial Resources/5th Form Revision List for Trial Exam 2027.pdf', text: '' },
    { name: 'Alberto Moravia - Dejar a Matilde.pdf', rel: '5th Form Extension Work/Alberto Moravia - Dejar a Matilde.pdf', text: 'Cuento breve' },
    { name: 'GGM questions.pdf', rel: '5th Form Extension Work/GGM questions.pdf', text: 'Preguntas sobre el cuento' },
    { name: '1. Natural Hazards GCSE revision booklet.pdf', rel: 'GCSE/1. Natural Hazards GCSE revision booklet.pdf', text: 'GCSE Geography revision guide' },
    { name: 'Aiming for an A Star.pdf', rel: 'GCSE/Exam Technique/Exam Skills/Aiming for an A Star.pdf', text: 'Exam technique' },
    { name: 'GCSE Specification.PDF', rel: 'GCSE/GCSE Specification.PDF', text: 'GCSE Geography specification' }
  ]);

  const revision = lib.papers.filter(function (p) { return /^7\. Revision\//.test(p.rel) && !/Specimen Papers\//.test(p.rel); });
  assert.equal(revision.length, 4);
  assert.ok(revision.every(function (p) { return p.subject === 'chemistry' && p.scheme; }), 'all Revision Chemistry papers kept, tagged Chemistry and paired');
  const specimen = lib.papers.filter(function (p) { return /Specimen Papers\//.test(p.rel); });
  assert.equal(specimen.length, 2);
  assert.ok(specimen.every(function (p) { return p.subject === 'chemistry'; }), 'specimen/sample papers are kept and tagged Chemistry');
  const mock = lib.papers.filter(function (p) { return /^5\. Past mock exam papers\//.test(p.rel); });
  assert.equal(mock.length, 3);
  assert.ok(mock.every(function (p) { return p.subject === 'physics' && p.scheme; }), 'mock trial papers use Physics (including Physis typo and first-page text for Core/Extension) and pair to MS');
  const trial = lib.papers.filter(function (p) { return /^7\. Trial Resources\//.test(p.rel); });
  const trial2324 = trial.filter(function (p) { return /2023|2024/.test(p.rel); });
  assert.equal(trial2324.length, 4, '2023 and 2024 trial copies kept');
  assert.ok(trial2324.every(function (p) { return p.subject === 'chemistry' && p.scheme; }), '2023/2024 trial copies pair to the two trial MS files (shared across duplicate copies)');
  assert.equal(lib.summary.markSchemesPaired, 2 + 4 + 3, 'unique paired schemes: 2 trial MS + 4 Revision MS + 3 mock MS');
  assert.equal(trial.filter(function (p) { return /2025\//.test(p.rel) && p.subject === 'biology'; }).length, 2, '2025 Biology trial papers kept as Biology (no MS in folder)');
  const skippedNames = lib.skipped.map(function (s) { return s.name; });
  for (const name of ['June 2019 Core Paper ER.pdf', 'Nov 2020 1C Exam Report.pdf', 'IGCSE Chemistry 2017 specification.pdf', '5th Form Revision List for Trial Exam 2027.pdf', 'Alberto Moravia - Dejar a Matilde.pdf', 'GGM questions.pdf', '1. Natural Hazards GCSE revision booklet.pdf', 'Aiming for an A Star.pdf', 'GCSE Specification.PDF']) {
    assert.ok(skippedNames.indexOf(name) >= 0, name + ' should be skipped');
  }
  assert.equal(lib.papers.some(function (p) { return /^5th Form Extension Work|^GCSE\//.test(p.rel); }), false, 'stories and GCSE revision/technique files never appear as papers');
});

test('Round 45 marking bug: every earned point/mark resolves to full marks, no wrong block or re-teach on the alpha-particle answer', () => {
  const raw = Bank.allLessons().find(function (l) { return l.id === 'physics-course-rad-alpha-beta-gamma'; });
  const lesson = Lesson.cleanLesson(raw, { source: 'builtin' });
  const stepIndex = lesson.steps.findIndex(function (s) { return /alpha particle has 2 protons/i.test(s.question.prompt); });
  assert.ok(stepIndex >= 0, 'alpha-particle question exists in the real Physics course');
  const q = lesson.steps[stepIndex].question;
  assert.equal(q.display, '4 nucleons');
  assert.doesNotMatch(q.reteach, /physics formula like a map|rearranging the formula/i, 'bank re-teach is specific, not a formula template');
  assert.match(q.reteach, /4 nucleons|nucleon/i, 'bank re-teach names the actual step');

  // Exact reported contradiction: one point is earned and the feedback says both value and unit are correct,
  // while the score fields say 0 / 1 and a generic formula re-teach was attached.
  const badAi = {
    ok: true, marker: { mode: 'ai', provider: 'groq', model: 'openai/gpt-oss-120b', label: 'Marked by Groq AI' },
    result: {
      points: [{ label: 'Correct value (4) with unit nucleons', earned: true, marks: 1, reason: 'Well done, both value and unit are correct.' }],
      awarded: 0, total: 1, correct: false,
      summary: 'You earned 0 of 1 mark.', feedback: 'Well done, both value and unit are correct.',
      reteach: 'Think of a physics formula like a map: each symbol is a place, and rearranging the formula tells you which way to travel to find the missing quantity.',
      teachPoints: [{ label: 'Correct value (4) with unit nucleons', tip: 'Think of a physics formula like a map.' }]
    }
  };
  let session = Lesson.createSession(lesson, NOW);
  session.stage = 'question'; session.stepIndex = stepIndex; session.questionsSeen = 1;
  const fb = Lesson.submitAnswer(session, lesson, '4 nucleons', NOW + 1000, badAi);
  assert.equal(fb.correct, true, 'contradiction resolves to correct full marks');
  assert.equal(fb.awardedMarks, 1, 'score is 1 / 1');
  assert.equal(fb.totalMarks, 1);
  assert.deepEqual(fb.points.map(function (p) { return p.earned; }), [true], 'the earned point stays earned');
  assert.deepEqual(fb.teachPoints, [], 'correct answer has no targeted re-teach');
  assert.equal(fb.reteach || '', '', 'correct answer has no re-teach text');
  assert.equal(fb.wrongReason, undefined, 'correct answer has no why-this-is-wrong reason');
  assert.doesNotMatch(JSON.stringify(fb), /physics formula like a map/i);
  assert.match(fb.feedback, /both value and unit are correct/i);

  // Reproduce the original canonical-point mismatch: local rubric returned 2 value/unit points while
  // the lesson question has one 1-mark point. The reconciled mark must still be full marks.
  const rubricInput = {
    kind: 'lesson', title: lesson.title, subject: 'Physics', prompt: q.prompt, questionType: 'numeric',
    marks: 2, unit: 'nucleons', answer: '4', expected: '4 nucleons', why: q.why, reteach: q.reteach
  };
  const local = LocalRubric.normaliseLocalMark({
    points: [{ index: 1, earned: true, reason: 'Value 4 is correct.' }, { index: 2, earned: true, reason: 'Unit nucleons is correct.' }],
    nextStep: 'Well done, both value and unit are correct.'
  }, rubricInput, { model: 'local-test' });
  assert.equal(local.ok, true);
  assert.equal(local.result.awarded, 2);
  assert.equal(local.result.total, 2);
  session = Lesson.createSession(lesson, NOW);
  session.stage = 'question'; session.stepIndex = stepIndex; session.questionsSeen = 1;
  const fb2 = Lesson.submitAnswer(session, lesson, '4 nucleons', NOW + 2000, local);
  assert.equal(fb2.correct, true);
  assert.equal(fb2.awardedMarks, 1);
  assert.equal(fb2.totalMarks, 1);
  assert.deepEqual(fb2.teachPoints, []);
  assert.equal(fb2.reteach || '', '');
});

test('Round 45 marking bug: a genuinely wrong alpha-particle answer keeps the miss and re-teaches that exact step', () => {
  const raw = Bank.allLessons().find(function (l) { return l.id === 'physics-course-rad-alpha-beta-gamma'; });
  const lesson = Lesson.cleanLesson(raw, { source: 'builtin' });
  const stepIndex = lesson.steps.findIndex(function (s) { return /alpha particle has 2 protons/i.test(s.question.prompt); });
  const q = lesson.steps[stepIndex].question;
  const wrongAi = {
    ok: true, marker: { mode: 'ai', provider: 'groq', model: 'openai/gpt-oss-120b', label: 'Marked by Groq AI' },
    result: {
      points: [{ label: 'Correct value (4) with unit nucleons', earned: false, marks: 1, reason: 'The answer says 2 nucleons, not 4.' }],
      awarded: 0, total: 1, correct: false,
      summary: 'You earned 0 of 1 mark.', feedback: 'You wrote 2 nucleons. An alpha particle has 4 nucleons.',
      reteach: 'Think of a physics formula like a map: each symbol is a place, and rearranging the formula tells you which way to travel to find the missing quantity.',
      teachPoints: [{ label: 'Correct value (4) with unit nucleons', tip: 'Think of a physics formula like a map.' }]
    }
  };
  let session = Lesson.createSession(lesson, NOW);
  session.stage = 'question'; session.stepIndex = stepIndex; session.questionsSeen = 1;
  const fb = Lesson.submitAnswer(session, lesson, '2 nucleons', NOW + 1000, wrongAi);
  assert.equal(fb.correct, false, 'wrong answer stays wrong');
  assert.equal(fb.awardedMarks, 0);
  assert.equal(fb.totalMarks, 1);
  assert.equal(fb.points.length, 1);
  assert.equal(fb.points[0].earned, false);
  assert.ok(fb.teachPoints.length >= 1, 'a real miss has a targeted re-teach');
  const tip = fb.teachPoints[0].tip;
  const reteach = fb.reteach || '';
  assert.doesNotMatch(tip + ' ' + reteach, /physics formula like a map|rearranging the formula/i, 'no generic formula template');
  assert.match(tip + ' ' + reteach, /nucleon|4/i, 're-teach names alpha particle / 4 nucleons from this question');
  assert.ok(fb.why && fb.why.length >= 1, 'wrong answer keeps its why-this-is-not-right reason');

  // Built-in fallback without AI: also re-teaches the actual 4-nucleon step, never the formula map.
  const builtIn = Lesson.markAnswer(q, '2 nucleons');
  assert.equal(builtIn.correct, false);
  assert.doesNotMatch(builtIn.result.reteach, /physics formula like a map|rearranging the formula/i);
  assert.match(builtIn.result.reteach, /nucleon|4/i);
  assert.ok(builtIn.result.teachPoints.length >= 1);
  assert.doesNotMatch(builtIn.result.teachPoints[0].tip, /physics formula like a map|rearranging the formula/i);
});

test('Round 45 change A: mark-scheme page is recorded from extraction, saved with the attempt and rendered only in the result panel', () => {
  const pages = [
    'Question 1\nSome earlier marks',
    'Question 2(a) State two properties.\n(1) high melting point\n(1) conducts when molten\nQuestion 2(b) Explain why.'
  ];
  const sRes = Mode.extractMarkSchemeFromPages(pages, '2(a)');
  assert.equal(sRes.found, true);
  assert.equal(sRes.pageIndex, 1, 'pageIndex is the zero-based scheme page that holds the question row');

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r45-scheme-'));
  const saved = Store.saveAttempt(dir, {
    questionNumber: '2(a)', questionText: 'State two properties.', markSchemeText: sRes.text, answer: 'High melting point.',
    marksAwarded: 1, marksAvailable: 2, earned: [], missed: [], why: [],
    paperName: 'chem_qp.pdf', schemeName: 'chem_ms.pdf', page: 1, schemePage: sRes.pageIndex + 1, schemePageCount: pages.length
  });
  assert.equal(saved.schemePage, 2);
  assert.equal(saved.schemePageCount, 2);
  const loaded = Store.listAttempts(dir)[0];
  assert.equal(loaded.schemePage, 2);
  assert.equal(loaded.schemePageCount, 2);

  const ui = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-pastpapers.js'), 'utf8');
  const workStart = ui.indexOf('function workHtml()');
  const workEnd = ui.indexOf('function scanSummaryHtml()');
  const work = ui.slice(workStart, workEnd);
  assert.doesNotMatch(work, /pp-scheme-canvas|pp-scheme-page|ppSchemePrev|ppSchemeNext/, 'no scheme PDF canvas or controls before marking');
  const resultStart = ui.indexOf('function resultHtml()');
  const resultEnd = ui.indexOf('function workHtml()');
  const result = ui.slice(resultStart, resultEnd);
  assert.match(result, /pp-scheme-canvas/, 'result panel renders the scheme page canvas');
  assert.match(result, /ppSchemePrev/, 'result panel has previous page control');
  assert.match(result, /ppSchemeNext/, 'result panel has next page control');
  assert.match(result, /pp-official/, 'extracted official mark scheme text is kept');
  assert.match(ui, /P\.schemePage = Math\.max\(1, \(Number\(sRes\.pageIndex\) \|\| 0\) \+ 1\)/, 'analyze stores the scheme page holding the question marks');
  assert.match(ui, /schemePage: P\.schemePage \|\| 1/, 'marked attempt saves the scheme page');
  assert.match(ui, /if \(P\.result\) \{ renderSchemePage\(\); return; \}/, 'scheme page renders only when a result exists');
  assert.match(ui, /if \(!canvas \|\| !P\.questionDoc \|\| P\.result\) return;/, 'question page render is skipped while the result panel is shown');
  assert.match(ui, /const\s+schemeKey = r\.schemeName \|\| P\.schemeFile/, 'saved attempts reload their saved scheme PDF');
  assert.match(ui, /findSchemeQuestionRect/, 'the scheme question row is located for highlighting');
  assert.match(ui, /rgba\(255, 214, 64/, 'the scheme question row is highlighted on the rendered page');
});
