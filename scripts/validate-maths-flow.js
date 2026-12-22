'use strict';
/* Round 19: audit every maths and FSMQ lesson for the surds-style defects:
 * repeated worked-example answers, repeated prompts, padding, flat difficulty,
 * missing teaching/feedback/recap and missing real past-paper questions. */
const Lesson = require('../src/core/lesson');
const PastPapers = require('../src/core/past-papers');
const MathAnswer = require('../src/core/math-answer');

const all = Lesson.allAvailableLessons([]);
const maths = all.filter(function (l) { return l.category === 'maths'; });
const fsmq = all.filter(function (l) { return l.category === 'fsmq'; });
const course = maths.filter(function (l) { return l.mathsCourse === true; });
const legacy = maths.filter(function (l) { return l.mathsCourse !== true; });
const audited = course.concat(fsmq);
let bad = 0;

function finalAnswerOfExample(text) {
  var t = String(text || '').replace(/\r?\n/g, ' ').trim();
  if (!t) return '';
  var parts = t.split(/(?<=[.!?])\s+/).filter(Boolean);
  var tail = parts.length ? parts[parts.length - 1] : t;
  var m = tail.match(/(?:=|→|⇒|\b(?:is|are|gives?|giving|answer is|simplify:|sum is|equals?)\b)\s*([^=]+)$/i);
  if (m) return m[1].trim().replace(/[.!?]+$/, '');
  return tail.replace(/[.!?]+$/, '').trim();
}
function normLoose(s) { return String(s == null ? '' : s).toLowerCase().replace(/[−–—]/g, '-').replace(/\s+/g, ''); }
function exampleRevealsWritten(ex, q) {
  const exN = normLoose(ex);
  const core = normLoose(String((q && q.prompt) || '').replace(/^(explain how to|rationalise|simplify|solve|find|show how to|write|calculate|expand)\s+/i, '').replace(/\b(show all steps|show each step|show the square factor|give the final answer[^.]*|describe the method)\b/gi, ''));
  if (core.length >= 8 && exN.indexOf(core) >= 0) return 'the same question';
  return '';
}
function numericShowsAnswer(ex, q) {
  const ans = String(Lesson.displayAnswer(q)).trim();
  if (!/^\d+(?:\.\d+)?$/.test(ans)) return '';
  const exFinal = finalAnswerOfExample(ex);
  if (exFinal && sameAnswer(exFinal, ans)) return ans;
  if (!/sqrt|√/.test(String(q.prompt || ''))) return '';
  const exN = normLoose(ex);
  const roots = (String(q.prompt || '').match(/(?:sqrt\([^)]*\)|√\d+)/g) || []).map(normLoose);
  if (!roots.some(function (r) { return r.length >= 4 && exN.indexOf(r) >= 0; })) return '';
  const re = new RegExp('(^|[^0-9.])' + ans.replace('.', '\\.') + '($|[^0-9.])');
  return re.test(ex) ? ans : '';
}
function sameAnswer(a, b) {
  var x = String(a == null ? '' : a).trim();
  var y = String(b == null ? '' : b).trim();
  if (!x || !y) return false;
  var norm = function (t) { return t.replace(/[−–—]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\s+/g, '').toLowerCase(); };
  if (norm(x) === norm(y)) return true;
  var mathy = function (t) { return !/[a-z]{3,}/i.test(t) && t.length <= 60; };
  if (!mathy(x) || !mathy(y)) return false;
  try { return MathAnswer.equivalent(x, y); } catch (e) { return false; }
}

audited.forEach(function (l) {
  var fail = function (msg) { console.error('FAIL', l.id, msg); bad++; };
  if (l.minQuestions !== l.steps.length + 1) fail('padded targetQuestions ' + l.minQuestions + ' for ' + (l.steps.length + 1) + ' questions');
  if (l.drill !== false) fail('maths/FSMQ lesson must not be marked as a drill');
  var qs = l.steps.map(function (s) { return s.question; }).concat([l.finalCheck]);
  if (new Set(qs.map(function (q) { return q.prompt; })).size !== qs.length) fail('duplicate question prompt');
  l.steps.forEach(function (s, i) {
    if (!s.teach || s.teach.length < 30) fail('step ' + (i + 1) + ' missing real teaching');
    if (!s.example || s.example.length < 10) fail('step ' + (i + 1) + ' missing worked example');
    if (!s.question || !s.question.prompt || !s.question.why || !s.question.reteach) fail('step ' + (i + 1) + ' not a complete question/feedback step');
    var exAns = finalAnswerOfExample(s.example);
    if (exAns && sameAnswer(exAns, Lesson.displayAnswer(s.question))) fail('step ' + (i + 1) + ' question repeats worked-example answer: ' + exAns);
    if (s.question.type === 'written') {
      var revealed = exampleRevealsWritten(s.example, s.question);
      if (revealed) fail('step ' + (i + 1) + ' worked example reveals written ' + revealed);
    }
    if (s.question.type === 'numeric') {
      var shownNum = numericShowsAnswer(s.example, s.question);
      if (shownNum) fail('step ' + (i + 1) + ' worked example shows the numeric answer ' + shownNum);
    }
  });
  if (l.finalCheck.type === 'written') {
    l.steps.forEach(function (s, i) {
      var revealedFinal = exampleRevealsWritten(s.example, l.finalCheck);
      if (revealedFinal) fail('step ' + (i + 1) + ' worked example reveals final written ' + revealedFinal);
    });
  }
  if (!qs.every(function (q) { return q.why && q.reteach; })) fail('question missing reteach/feedback');
  qs.slice(-3).forEach(function (q, i) { if (q.hard !== true) fail('hard tail missing at ' + (i + 8)); });
  if (!l.recap || !l.recap.points || l.recap.points.length < 2) fail('missing end-of-lesson recap/teach-back');
  qs.forEach(function (q) {
    if (!Lesson.markAnswer(q, Lesson.displayAnswer(q)).correct) fail('self-marking failed: ' + q.prompt);
  });
  var pp = PastPapers.questionsForLesson(l);
  var real = pp.filter(function (q) { return q.real === true && q.markSchemeUrl; });
  if (real.length < 8) fail('only ' + real.length + ' real past-paper questions with mark scheme');
});

// Legacy maths lessons are still audited for answer collisions and hard final checks,
// and all maths lessons must carry >= 8 real past-paper questions.
legacy.forEach(function (l) {
  var fail = function (msg) { console.error('FAIL', l.id, msg); bad++; };
  var qs = l.steps.map(function (s) { return s.question; }).concat([l.finalCheck]);
  if (l.finalCheck.hard !== true) fail('final check is not hard');
  l.steps.forEach(function (s, i) {
    var exAns = finalAnswerOfExample(s.example);
    if (exAns && sameAnswer(exAns, Lesson.displayAnswer(s.question))) fail('step ' + (i + 1) + ' question repeats worked-example answer: ' + exAns);
    if (s.question.type === 'written') {
      var revealed = exampleRevealsWritten(s.example, s.question);
      if (revealed) fail('step ' + (i + 1) + ' worked example reveals written ' + revealed);
    }
  });
  var pp = PastPapers.questionsForLesson(l);
  var real = pp.filter(function (q) { return q.real === true && q.markSchemeUrl; });
  if (real.length < 8) fail('only ' + real.length + ' real past-paper questions with mark scheme');
});

console.log('validate-maths-flow: audited ' + audited.length + ' maths/FSMQ course lessons (' + course.length + ' 4MA1 + ' + fsmq.length + ' FSMQ) and ' + legacy.length + ' legacy maths lessons; failures: ' + bad);
console.log('  course lessons: no padding (target = steps + final), unique prompts, taught steps, faded/replaced example answers, hard tail, recap/teach-back, 8+ real past papers with mark schemes; legacy maths: example-answer and past-paper checks.');
if (bad) process.exit(1);
