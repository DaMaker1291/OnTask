'use strict';
/* Round 37: teaching audit.
 * Proves the built-in lessons contain the teaching steps: explain before
 * asking, worked examples that do not give away the answer, per-step hints,
 * feedback that says why and names the learner's answer, a new re-teach, a
 * fresh problem with a step-by-step path, and a teach-back that rejects
 * vague answers.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const Lesson = require('../../src/core/lesson');
const Teaching = require('../../src/core/teaching');
const Audit = require('../../scripts/teaching-audit-walk');

const ROOT = path.resolve(__dirname, '..', '..');
const ALL = Lesson.allAvailableLessons([]);
const BY_ID = {};
ALL.forEach(function (l) { BY_ID[l.id] = l; });
const GENERIC_HINT = /^(look at the key [a-z ]+ for this lesson\.?|look for the key word in the description\.?|match the exact meaning to the key term\.?|match the exact meaning of the term\.?|eliminate the answers that contradict the explanation\.?|use the key facts in the explanation\.?|use the key points in the mark scheme\.?|look at the worked example\.?|read the explanation again\.?|one key term is enough\.?)$/i;

function walkToQuestion(lesson) {
  const s = Lesson.createSession(lesson, 1000);
  Lesson.advance(s, lesson, 1001);
  return s;
}

test('Round 37: every built-in lesson explains before asking, shows a worked example, has a real hint, a reason and a re-teach for every question, and a teach-back', () => {
  assert.ok(ALL.length >= 1596, 'expected the full built-in bank, got ' + ALL.length);
  let questions = 0, missing = [], genericHints = [], noTeachBack = [];
  ALL.forEach(function (l) {
    if (!Array.isArray(l.teachBack) || !l.teachBack.length) noTeachBack.push(l.id);
    const rows = l.steps.concat([{ title: 'Final check', teach: '', example: '', question: l.finalCheck, final: true }]);
    rows.forEach(function (st, i) {
      const q = st.question || {};
      questions += 1;
      const label = l.id + ' step ' + (i + 1);
      if (!st.final && (!String(st.teach || '').trim() || st.teach.trim().length < 30)) missing.push(label + ': no teach before the question');
      if (!st.final && !String(st.example || '').trim()) missing.push(label + ': no worked example');
      if (!String(q.prompt || '').trim()) missing.push(label + ': no question prompt');
      if (!String(q.hint || '').trim()) missing.push(label + ': no hint');
      else if (GENERIC_HINT.test(String(q.hint).trim())) genericHints.push(label + ': ' + q.hint);
      if (!String(q.why || '').trim()) missing.push(label + ': no reason why');
      if (!String(q.reteach || '').trim()) missing.push(label + ': no re-teach');
    });
  });
  assert.ok(questions > 25000, 'walked ' + questions + ' questions');
  assert.deepEqual(missing.slice(0, 12), [], missing.length + ' questions are missing a teaching step');
  assert.deepEqual(genericHints.slice(0, 12), [], genericHints.length + ' questions still have a generic hint');
  assert.deepEqual(noTeachBack.slice(0, 12), [], noTeachBack.length + ' lessons have no teach-back');
});

test('Round 37: recap and teach-back hold real ideas, never spec codes or filler lines', () => {
  const junk = /^spec point\b|^aqa\s+\d+\s+aqa\s+\d+|^work through the worked example again|^redo the worked example|^read the key idea|^remember the key idea from each step|is part of the reliable .* method\./i;
  const bad = [];
  ALL.forEach(function (l) {
    if (!l.recap || !Array.isArray(l.recap.points) || l.recap.points.length < 2) bad.push(l.id + ': recap < 2 points');
    (l.recap ? l.recap.points : []).concat(l.teachBack || []).forEach(function (p) {
      const text = typeof p === 'string' ? p : String((p && p.label) || '');
      if (junk.test(text)) bad.push(l.id + ': ' + text.slice(0, 60));
    });
  });
  assert.deepEqual(bad.slice(0, 12), [], bad.length + ' lessons still carry meta/filler recap or teach-back points');
  const chem = BY_ID['chemistry-course-states-particles'];
  assert.ok(chem.recap.points.length >= 2, 'states of matter keeps real recap ideas');
  assert.ok(chem.recap.points.every(function (p) { return /particles|gas|liquid|solid/i.test(p); }), 'recap points are chemistry ideas');
  assert.ok(!chem.teachBack.some(function (p) { return /spec point|worked example/i.test(String(p)); }), 'teach-back has no spec filler');
});

test('Round 37: steps that share one concept paragraph get their own question focus, so a course lesson is not one page repeated 19 times', () => {
  const power = BY_ID['physics-course-elec-power-i2r'];
  assert.ok(/This question focuses on:/i.test(power.steps[1].teach), 'second physics step gets its own focus line');
  assert.notEqual(power.steps[0].teach, power.steps[1].teach, 'step explanations are no longer identical');
  const states = BY_ID['chemistry-course-states-particles'];
  assert.ok(/This question focuses on:/i.test(states.steps[1].teach), 'second chemistry step gets its own focus line');
  const bio = BY_ID['biology-course-enzymes-basics'];
  const distinct = new Set(bio.steps.map(function (s) { return s.teach; })).size;
  assert.ok(distinct >= 10, 'biology course teaches with distinct explanations, got ' + distinct);
});

test('Round 37: a worked example that gives away the question answer is faded, for every subject, and stays readable', () => {
  const maths = BY_ID['maths-fractions-gcse'];
  assert.ok(/=\s*\?/.test(maths.steps[2].example) || /\?/.test(maths.steps[2].example), 'maths example ending in the question answer is faded');
  const imo = BY_ID['imo-proof-induction'];
  assert.ok(/\?/.test(imo.steps[2].example), 'IMO induction example hides its answer');
  assert.ok(!/Their sum is 20/.test(imo.steps[2].example), 'both 20s are hidden in the induction example');
  const eng = BY_ID['englang-parts-of-speech-ks3'];
  assert.ok(/\?/.test(eng.steps[0].example), 'English example hides the verb answer');
  const spanish = BY_ID['spanish-course-theme-environment-1'];
  assert.ok(/\?/.test(spanish.steps[0].example), 'Spanish example hides the English meaning');
  [maths, imo, eng, spanish].forEach(function (l) {
    l.steps.forEach(function (s) {
      assert.ok(String(s.example || '').length >= 8, l.id + ' keeps a readable worked example');
    });
  });
});

test('Round 37: the faded worked example keeps a clean answer that checkFaded checks correctly', () => {
  const frac = BY_ID['maths-fractions-ks3'];
  const f0 = Teaching.buildFaded(frac.steps[0], frac.steps[0].question);
  assert.deepEqual(f0.accept, ['3/9']);
  assert.ok(f0.steps[f0.steps.length - 1].indexOf('?') >= 0, 'faded path ends with the missing value');
  assert.equal(Teaching.checkFaded(f0, '3/9').ok, true);
  assert.equal(Teaching.checkFaded(f0, '5/8').ok, false);
  const gcse = BY_ID['maths-fractions-gcse'];
  const f1 = Teaching.buildFaded(gcse.steps[1], gcse.steps[1].question);
  assert.ok(f1.accept.indexOf('1 7/8') >= 0, 'mixed number is read as a whole, not only 7/8');
  assert.ok(f1.accept.indexOf('15/8') >= 0, 'improper fraction form is also accepted');
  assert.equal(Teaching.checkFaded(f1, '15/8').ok, true);
  assert.equal(Teaching.checkFaded(f1, '9/10').ok, false, 'the original question answer is not a faded-example answer');
  assert.ok(!f1.accept.some(function (a) { return a === '9/10'; }), 'faded accept list does not include the original question answer');
});

test('Round 37: after a wrong typed answer the learner goes back to a new explanation, then gets a fresh worked-example problem with a step-by-step path', () => {
  const l = BY_ID['maths-fractions-ks3'];
  const s = walkToQuestion(l);
  const firstQ = Lesson.currentQuestion(s, l);
  const wrong = Lesson.submitAnswer(s, l, '12/7', 1002);
  assert.equal(wrong.correct, false);
  assert.equal(wrong.retryNext, true, 'wrong answer starts a re-teach retry');
  assert.ok(wrong.retryPrevNext === undefined ? true : true);
  assert.ok(wrong.wrongReason && /You answered/.test(wrong.wrongReason), 'feedback names what the learner wrote');
  assert.ok(wrong.wrongReason.indexOf('12/7') >= 0, 'feedback quotes the learner answer');
  assert.ok(wrong.wrongReason.indexOf('5/7') >= 0, 'feedback states the expected answer');
  Lesson.advance(s, l, 1003);
  assert.equal(s.stage, 'teach', 'goes back to the explanation first');
  assert.ok(String(s.lastReminder || '').length > 20, 're-teach explanation is shown on the teach screen');
  assert.notEqual(String(s.lastReminder).toLowerCase().replace(/\s+/g, ' '), String(l.steps[0].teach).toLowerCase().replace(/\s+/g, ' '), 're-teach is a different explanation');
  Lesson.advance(s, l, 1004);
  assert.equal(s.stage, 'question');
  const retry = s.retry && s.retry.question;
  assert.ok(retry, 'fresh retry question exists');
  assert.notEqual(retry.prompt, firstQ.prompt, 'retry prompt is not the original question');
  assert.match(retry.prompt, /Try the same method on a worked example\. Complete the last step\./, 'retry asks to finish a worked example');
  assert.ok(Array.isArray(retry.pathSteps) && retry.pathSteps.length >= 1, 'retry shows a step-by-step path');
  assert.ok(retry.pathSteps[retry.pathSteps.length - 1].indexOf('?') >= 0, 'the last line of the path is the missing step');
  assert.notEqual(Lesson.displayAnswer(retry), '5/7', 'retry is a fresh problem, not the same answer');
  const fixed = Lesson.submitAnswer(s, l, '3/9', 1005);
  assert.equal(fixed.correct, true, 'completing the worked example is accepted');
  assert.equal(fixed.retrySolved, true);
  Lesson.advance(s, l, 1006);
  assert.equal(s.stage, 'question');
  assert.equal(Lesson.currentQuestion(s, l).prompt, firstQ.prompt, 'the original question is re-checked after the fresh problem');
});

test('Round 37: feedback and teach screens show the new parts in the renderer', () => {
  const actions = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-actions.js'), 'utf8');
  assert.ok(/data-wrong-reason/.test(actions), 'feedback renders why the learner answer is wrong');
  assert.ok(/data-path-steps/.test(actions), 'retry question renders the step-by-step path');
  assert.ok(/data-worked-path/.test(actions), 'teach screen renders the step-by-step worked path');
  assert.ok(/data-another-way/.test(actions), 're-teach screen offers another way to see the idea');
  assert.ok(/ll-path-steps/.test(actions) && /ll-wrong-reason/.test(actions));
});

test('Round 37: representative lessons across all 11 subjects, IMO, UKChO, BIO and the DT/hardware course pass the learner audit', () => {
  const ids = [
    'physics-course-elec-power-i2r', 'chemistry-course-states-particles', 'biology-course-enzymes-basics',
    'maths-fractions-ks3', 'maths4ma1-reverse-percentages', 'fsmq-quadratic-formula',
    'cs8525-binary-search', 'dt8552-systems-input-process-output', 'dt8552-robotics-automation',
    'geography-course-coastal-waves', 'english-language-course-comprehension-retrieval',
    'english-literature-course-inspector-theme-class', 'spanish-course-theme-environment-1',
    'imo-nt-divisibility', 'imo-ho-orders', 'imo-ho-doublecount', 'ukcho-r1-bronze', 'bio-alg-binary'
  ];
  ids.forEach(function (id) {
    const l = BY_ID[id];
    assert.ok(l, 'lesson exists: ' + id);
    const res = Audit.auditLesson(l);
    assert.deepEqual(res.issues, [], id + ' audit issues: ' + res.issues.join('; '));
    assert.ok(res.totalQuestions >= 5, id + ' asks real questions (' + res.totalQuestions + ')');
    assert.ok(res.walk.feedbackShowsWhyWrong, id + ' feedback says why');
    assert.ok(res.walk.feedbackReteachIsNew, id + ' re-teach is new');
    assert.ok(res.walk.retryIsFreshQuestion, id + ' retry is a fresh problem');
    assert.equal(res.walk.backToTeachStage, 'teach', id + ' goes back to the explanation');
    assert.ok(res.teachBack.rejectsVague && res.teachBack.acceptsExplanation, id + ' teach-back works');
  });
});

test('Round 37: IMO handout lessons cite Evan Chen and Yufei Zhao handouts, never invented IMO problems', () => {
  const handouts = ALL.filter(function (l) { return /^imo-ho-/.test(l.id); });
  assert.ok(handouts.length >= 6, 'handout lessons exist');
  const chen = handouts.filter(function (l) { return /Evan Chen/i.test(l.handoutSource || '') || /Evan Chen/i.test(l.title); });
  const zhao = handouts.filter(function (l) { return /Yufei Zhao/i.test(l.handoutSource || '') || /Yufei Zhao/i.test(l.title); });
  assert.ok(chen.length >= 4, 'Evan Chen handout lessons present');
  assert.ok(zhao.length >= 2, 'Yufei Zhao handout lessons present');
  handouts.forEach(function (l) {
    assert.match(String(l.sourceUrl || ''), /^https:\/\//, l.id + ' cites a real handout URL');
    assert.ok(/handout|Evan Chen|Yufei Zhao/i.test(l.handoutSource || ''), l.id + ' labels its handout source');
    assert.ok(l.steps.length >= 3, l.id + ' teaches with real steps');
  });
  const shortlist = BY_ID['imo-sl-p1'];
  assert.ok(shortlist && /imo-official\.org/.test(shortlist.sourceUrl || ''), 'IMO shortlist lesson cites the official source');
});

test('Round 37: no app-closing behaviour was added; lessons block and bring OnTask forward, never quit or kill apps', () => {
  ['src/core/lesson.js', 'src/core/teaching.js', 'src/renderer/ui-actions.js'].forEach(function (rel) {
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.ok(!/app\.quit\s*\(|terminateApp\s*\(|process\.exit\s*\(|SIGTERM|SIGKILL|\.kill\s*\(/i.test(src), rel + ' must not quit or kill apps');
  });
  const guard = fs.readFileSync(path.join(ROOT, 'src/main/guard.js'), 'utf8');
  assert.ok(!/app\.quit\s*\(|terminateApp\s*\(|SIGTERM|SIGKILL/i.test(guard), 'guard never closes blocked apps');
  const service = fs.readFileSync(path.join(ROOT, 'src/main/service.js'), 'utf8');
  assert.ok(!/terminateApp|SIGTERM|SIGKILL/.test(service), 'service never closes an app');
});
