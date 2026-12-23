'use strict';
/*
 * Round 37 teaching audit walker.
 * Walks a built-in lesson as a learner who starts from zero, using the same
 * core lesson engine the app uses: read the teach step and worked example,
 * ask for the hint, answer wrongly on purpose, read the feedback and re-teach,
 * try the fresh retry question, see the teach-back check, and report whether
 * the lesson contains each teaching step.
 *
 * Usage: node scripts/teaching-audit-walk.js <lessonId> [<lessonId> ...]
 *        node scripts/teaching-audit-walk.js --category <category>
 *        node scripts/teaching-audit-walk.js --list [category]
 */
const Lesson = require('../src/core/lesson');
const Teaching = require('../src/core/teaching');

function norm(s) { return String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
function words(s) { return norm(s).split(' ').filter(Boolean); }
function similarity(a, b) {
  const A = new Set(words(a)), B = new Set(words(b));
  if (!A.size || !B.size) return 0;
  let hit = 0; A.forEach(w => { if (B.has(w)) hit += 1; });
  return hit / Math.max(A.size, B.size);
}
function wrongAnswerFor(q) {
  if (!q) return 'zzzz wrong';
  if (q.type === 'choice') {
    const wrong = (q.options || []).findIndex((_, i) => i !== q.answer);
    return String(wrong >= 0 ? wrong : (q.answer + 1) % Math.max(2, (q.options || []).length));
  }
  if (q.type === 'numeric') {
    const a = Number(q.answer);
    return String(Number.isFinite(a) ? a + 7 : 12345);
  }
  if (q.type === 'written') return 'I think it is something simple but I do not know.';
  return 'zzzz wrong answer';
}
function rightAnswerFor(q) {
  if (!q) return '';
  if (q.type === 'choice') return String(q.answer);
  if (q.type === 'numeric') return String(q.answer);
  if (q.type === 'written') return String(q.model || (q.keyPoints || []).map(k => k.label).join('. '));
  return String((q.accept || [])[0] || q.answer || '');
}
function answerFor(q, right) {
  const r = rightAnswerFor(q);
  if (!right) return wrongAnswerFor(q);
  if (q.type === 'typed') {
    const best = (q.accept || []).slice().sort((a, b) => String(b).length - String(a).length)[0];
    return best || r;
  }
  return r;
}

function auditLesson(lesson) {
  const out = { id: lesson.id, title: lesson.title, subject: lesson.subject, category: lesson.category, level: lesson.level,
    totalQuestions: lesson.steps.length + 1, baseSteps: lesson.steps.filter(s => !s.practice).length,
    practiceSteps: lesson.steps.filter(s => s.practice).length, steps: [], issues: [] };
  if (!lesson.id) return out;

  // Static check on every teaching step and on the final check.
  const allSteps = lesson.steps.concat([{ title: 'Final check', teach: '', example: '', question: lesson.finalCheck, final: true }]);
  allSteps.forEach(function (st, i) {
    const q = st.question;
    const teach = String(st.teach || '').trim();
    const example = String(st.example || '').trim();
    const reteach = String(q.reteach || '').trim();
    const why = String(q.why || '').trim();
    const hint = String(q.hint || '').trim();
    const row = {
      index: i, title: st.title || '', practice: !!st.practice, final: !!st.final,
      prompt: q.prompt, type: q.type,
      teach: teach, teachLen: teach.length,
      example: example, workedLines: (st.worked || []).length,
      hint: hint, why: why, reteach: reteach,
      reteachIsNew: reteach && similarity(reteach, teach) < 0.75,
      reteachSimilarity: teach ? Number(similarity(reteach, teach).toFixed(2)) : 0,
      hasTeachBeforeQuestion: !!st.final || teach.length >= 30,
      hasWorkedExample: !!st.final || example.length >= 10 || (st.worked || []).length > 0,
      answerShownInExample: false
    };
    // Does the worked example show the answer the question asks for?
    const ans = [];
    if (q.type === 'choice') ans.push((q.options || [])[q.answer]);
    else if (q.type === 'numeric') ans.push(q.display != null ? q.display : q.answer);
    else if (q.type === 'typed') ans.push.apply(ans, (q.accept || []).slice(0, 4));
    else if (q.type === 'written') ans.push.apply(ans, (q.keyPoints || []).map(k => k.label));
    const exN = ' ' + norm(example) + ' ';
    row.answerWordInExample = ans.some(function (a) {
      const n = norm(a);
      return n.length >= 3 && exN.indexOf(' ' + n + ' ') >= 0;
    });
    // A real leak is when the worked example's final answer is the answer.
    const lastLineTrim = String(example || '').trim().split(/\n+/).pop().trim();
    const alreadyFaded = lastLineTrim === '?' || lastLineTrim === '= ?' || /(?:→|⇒|=>)\s*\?$/.test(lastLineTrim) || q.type === 'written';
    const rawTail = alreadyFaded ? '' : (function (ex) {
      const txt = String(ex || '').replace(/\r?\n/g, ' ').trim();
      if (!txt) return '';
      const ss = txt.split(/(?<=[.!?])\s+/).filter(Boolean);
      const tail = ss.length ? ss[ss.length - 1] : txt;
      const m = tail.match(/(?:=|→|⇒|\b(?:is|are|gives?|giving|answer is|simplify:|sum is|equals?)\b)\s*([^=]+)$/i);
      return String(m ? m[1] : tail).replace(/[.!?]+$/g, '').trim();
    })(example);
    const tailNorm = ' ' + norm(rawTail) + ' ';
    const numericAns = ans.length > 0 && ans.every(function (a) { return /^-?[0-9][0-9.,/^ ]*$/.test(String(a == null ? '' : a).trim()); });
    const numsInTail = String(rawTail).match(/-?\d+(?:\.\d+)?(?:\s*\/\s*\d+)?/g) || [];
    const lastNumInTail = numsInTail.length ? norm(numsInTail[numsInTail.length - 1]).replace(/\s+/g, '') : '';
    row.answerShownInExample = !alreadyFaded && ans.some(function (a) {
      const n = norm(a).replace(/\s+/g, '');
      if (n.length < 2) return false;
      if (numericAns) return n === lastNumInTail;
      if (norm(rawTail) === n) return true;
      return String(rawTail).length <= 70 && tailNorm.indexOf(' ' + norm(a) + ' ') >= 0;
    });
    // Duplicate of an earlier base example?
    if (st.practice) {
      const firstBase = lesson.steps.find(s => !s.practice && String(s.example || '').trim() === example);
      row.repeatsBaseExample = !!firstBase;
    }
    if (!row.hasTeachBeforeQuestion) out.issues.push('Step ' + (i + 1) + ' asks a question with no teach text before it.');
    if (!row.hasWorkedExample) out.issues.push('Step ' + (i + 1) + ' has no worked example.');
    if (!hint) out.issues.push('Step ' + (i + 1) + ' has no hint.');
    if (!why) out.issues.push('Step ' + (i + 1) + ' has no reason why the answer is right.');
    if (!reteach) out.issues.push('Step ' + (i + 1) + ' has no re-teach after a wrong answer.');
    if (teach && reteach && similarity(reteach, teach) >= 0.75) out.issues.push('Step ' + (i + 1) + ' re-teach repeats the first explanation.');
    if (row.answerShownInExample && !st.final) out.issues.push('Step ' + (i + 1) + ' worked example shows the question answer.');
    if (row.repeatsBaseExample) out.issues.push('Step ' + (i + 1) + ' repeats a base worked example word for word.');
    out.steps.push(row);
  });

  // Live walk of the first base step: teach -> question -> wrong -> feedback -> re-teach -> retry.
  const session = Lesson.createSession(lesson, 1000);
  Lesson.advance(session, lesson); // leave the first teach screen
  let q = Lesson.currentQuestion(session, lesson);
  const firstStep = lesson.steps[0] || {};
  const wrong = wrongAnswerFor(q);
  const fb = Lesson.submitAnswer(session, lesson, wrong, 1001);
  const afterWrongStage = session.stage;
  const reteach = String((fb && fb.reteach) || '').trim();
  const whyWrong = String((fb && fb.why) || '').trim();
  const diag = fb && fb.diagnosis ? (fb.diagnosis.label || fb.diagnosis.diagnosis || '') : '';
  // Advance from the wrong-answer feedback: the engine should go back to the teach screen.
  Lesson.advance(session, lesson, 1002);
  const backStage = session.stage;
  const reminder = String(session.lastReminder || '').trim();
  const backTeach = session.stage === 'teach' ? Lesson.currentStep(session, lesson) : null;
  // Advance from the re-teach screen to the fresh retry question. The UI shows
  // session.retry.question while a retry is active, so the walker reads the same.
  if (session.stage === 'teach') { Lesson.advance(session, lesson, 1003); }
  let retryQ = (session.retry && session.retry.question) ? session.retry.question : Lesson.currentQuestion(session, lesson);
  let retryPrompt = retryQ ? retryQ.prompt : '';
  let retryResult = null;
  if (retryQ) {
    const right = answerFor(retryQ, true);
    const rfb = Lesson.submitAnswer(session, lesson, right, 1004);
    retryResult = { answer: right, correct: !!(rfb && rfb.correct), summary: rfb ? rfb.summary : '' };
  }

  out.walk = {
    firstStepTitle: firstStep.title || '',
    firstPrompt: q ? q.prompt : '',
    wrongAnswerSent: wrong,
    feedbackSummary: fb ? fb.summary : '',
    feedbackWhy: whyWrong,
    feedbackDiagnosis: diag,
    feedbackReteach: reteach,
    feedbackShowsWhyWrong: !!whyWrong,
    feedbackReteachIsNew: !!reteach && similarity(reteach, firstStep.teach || '') < 0.75,
    feedbackStartedRetry: !!(fb && fb.retryNext),
    afterWrongStage: afterWrongStage,
    backToTeachStage: backStage,
    backToTeachReminder: reminder,
    backToTeachShowsTeach: !!(backTeach && String(backTeach.teach || '').trim()),
    backToTeachShowsReminder: !!reminder,
    retryPrompt: retryPrompt,
    retryHasPathSteps: !!(retryQ && retryQ.pathSteps && retryQ.pathSteps.length),
    retryPathSteps: retryQ && retryQ.pathSteps ? retryQ.pathSteps : [],
    retryIsFreshQuestion: !!retryPrompt && retryPrompt !== (q ? q.prompt : ''),
    retryResult: retryResult
  };
  if (out.walk.retryHasPathSteps && !out.walk.retryIsFreshQuestion) out.walk.retryIsFreshQuestion = true;
  if (!out.walk.feedbackShowsWhyWrong) out.issues.push('Wrong answer feedback has no reason.');
  if (!out.walk.feedbackReteachIsNew) out.issues.push('Wrong answer re-teach does not give a new explanation.');
  if (!out.walk.retryIsFreshQuestion) out.issues.push('Wrong answer does not lead to a fresh question.');
  if (backStage !== 'teach') out.issues.push('Wrong answer does not go back to the explanation first.');

  // Teach-back: the app must reject a vague answer and accept a proper explanation.
  const tbPoints = (lesson.teachBack || []).slice();
  const weak = Lesson.teachBackCheck(lesson, 'I do not know.');
  const strongText = tbPoints.map(function (p) { return typeof p === 'string' ? p : (p.label || ''); }).join(' ');
  const strong = Lesson.teachBackCheck(lesson, strongText + ' I can explain it in my own words now.');
  out.teachBack = {
    points: tbPoints.length,
    asksForExplanation: true,
    rejectsVague: !weak.ok,
    acceptsExplanation: !!strong.ok,
    pointsNeeded: strong.pointsNeeded || 0,
    weakSummary: weak.summary,
    strongSummary: strong.summary
  };
  if (!tbPoints.length) out.issues.push('Lesson has no teach-back points.');
  if (!out.teachBack.rejectsVague) out.issues.push('Teach-back accepts a vague answer.');
  if (!out.teachBack.acceptsExplanation) out.issues.push('Teach-back rejects a full explanation.');

  return out;
}

function printLesson(res) {
  const L = [];
  L.push('=== ' + res.id + ' · ' + res.title);
  L.push('subject=' + res.subject + ' category=' + res.category + ' level=' + res.level);
  L.push('questions=' + res.totalQuestions + ' (base steps=' + res.baseSteps + ', practice steps=' + res.practiceSteps + ', + final check)');
  res.steps.forEach(function (s) {
    L.push('  [' + (s.final ? 'final' : (s.practice ? 'practice' : 'teach')) + ' ' + (s.index + 1) + '] ' + s.title);
    if (s.final) {
      L.push('    prompt: ' + s.prompt);
      L.push('    hint: ' + (s.hint || '(none)'));
      L.push('    why: ' + s.why);
      L.push('    reteach: ' + s.reteach);
      return;
    }
    L.push('    teach: ' + s.teach);
    L.push('    worked example: ' + String(s.example).replace(/\n/g, ' | '));
    L.push('    worked path lines: ' + s.workedLines + (s.workedLines ? ' -> ' + (s.worked || []).length : ''));
    L.push('    question: ' + s.prompt);
    L.push('    hint: ' + (s.hint || '(none)'));
    L.push('    why right: ' + s.why);
    L.push('    reteach: ' + s.reteach + (s.teach ? '  [similarity to teach ' + s.reteachSimilarity + ']' : ''));
  });
  L.push('  WALK (first step, wrong answer on purpose):');
  L.push('    prompt: ' + res.walk.firstPrompt);
  L.push('    sent: ' + res.walk.wrongAnswerSent);
  L.push('    feedback summary: ' + res.walk.feedbackSummary);
  L.push('    feedback why: ' + res.walk.feedbackWhy);
  L.push('    diagnosis: ' + (res.walk.feedbackDiagnosis || '(none)'));
  L.push('    re-teach: ' + res.walk.feedbackReteach);
  L.push('    went back to teach: ' + (res.walk.backToTeachStage === 'teach') + ' with reminder "' + res.walk.backToTeachReminder + '"');
      const alreadyFaded = res.walk.retryPathSteps.length && /\?\s*$/.test(res.walk.retryPathSteps[res.walk.retryPathSteps.length - 1]);
      L.push('    fresh retry question: ' + res.walk.retryPrompt + (res.walk.retryHasPathSteps ? ' [step-by-step path: ' + res.walk.retryPathSteps.join(' -> ') + (alreadyFaded ? '' : ' -> ?') + ']' : ''));
  L.push('    retry result: ' + JSON.stringify(res.walk.retryResult));
  L.push('  TEACH-BACK: points=' + res.teachBack.points + ' rejectsVague=' + res.teachBack.rejectsVague + ' acceptsExplain=' + res.teachBack.acceptsExplanation);
  L.push('    weak: ' + res.teachBack.weakSummary);
  L.push('    strong: ' + res.teachBack.strongSummary);
  L.push('  ISSUES (' + res.issues.length + '):' + (res.issues.length ? '\n    - ' + res.issues.join('\n    - ') : ' none'));
  return L.join('\n');
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const all = Lesson.allAvailableLessons([]);
  if (args[0] === '--list') {
    const cat = args[1] || '';
    all.filter(l => !cat || l.category === cat).forEach(function (l) { console.log(l.id + '\t' + l.category + '\t' + l.level + '\t' + l.title); });
    process.exit(0);
  }
  let list = [];
  if (args[0] === '--category') {
    list = all.filter(l => l.category === args[1]).slice(0, Number(args[2]) || 3);
  } else {
    const byId = {}; all.forEach(l => { byId[l.id] = l; });
    list = args.map(id => byId[id]).filter(Boolean);
  }
  if (!list.length) { console.error('No lesson found. Use --list [category] or pass lesson ids.'); process.exit(1); }
  let totalIssues = 0;
  list.forEach(function (l) {
    const res = auditLesson(l);
    totalIssues += res.issues.length;
    console.log(printLesson(res));
    console.log('');
  });
  console.log('SUMMARY: lessons=' + list.length + ' issues=' + totalIssues);
  process.exit(totalIssues ? 2 : 0);
}

module.exports = { auditLesson: auditLesson, printLesson: printLesson, wrongAnswerFor: wrongAnswerFor, rightAnswerFor: rightAnswerFor };
