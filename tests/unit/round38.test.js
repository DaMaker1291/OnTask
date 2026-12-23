'use strict';
/* Round 38: fixes from the real learner click-through of the installed build.
 * Covers per-step explanations and example variety, diagnosis lines, a single
 * reason line, chosen option text in choice feedback, retry paths for choice
 * and numeric questions, real teach-back ideas and concept hints, path spacing,
 * and a clean whole-set teaching audit.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const Lesson = require('../../src/core/lesson');
const Audit = require('../../scripts/teaching-audit-walk');

const ROOT = path.resolve(__dirname, '..', '..');
const ALL = Lesson.allAvailableLessons([]);
const BY_ID = {};
ALL.forEach(function (l) { BY_ID[l.id] = l; });

function walkToQuestion(lesson) {
  const s = Lesson.createSession(lesson, 1000);
  Lesson.advance(s, lesson, 1001);
  return s;
}
function retryOf(lesson, wrongRaw) {
  const s = walkToQuestion(lesson);
  Lesson.submitAnswer(s, lesson, wrongRaw, 1002);
  Lesson.advance(s, lesson, 1003);
  Lesson.advance(s, lesson, 1004);
  return s.retry && s.retry.question;
}

test('Round 38 fault 1: course steps give their own explanation and examples vary inside a lesson', () => {
  ['physics-course-elec-power-i2r', 'chemistry-course-states-particles', 'english-literature-course-inspector-theme-class'].forEach(function (id) {
    const l = BY_ID[id];
    const teach = new Set(l.steps.map(function (s) { return s.teach; })).size;
    const examples = new Set(l.steps.map(function (s) { return s.example; })).size;
    assert.ok(teach >= Math.min(12, l.steps.length - 1), id + ' has distinct explanations, got ' + teach + ' of ' + l.steps.length);
    assert.ok(examples >= Math.min(12, l.steps.length - 1), id + ' has varied examples, got ' + examples + ' of ' + l.steps.length);
  });
  const power = BY_ID['physics-course-elec-power-i2r'];
  assert.notEqual(power.steps[0].example, power.steps[1].example, 'step 1 and step 2 do not share one example');
  assert.ok(!(/4 ohm resistor carries 3 A/.test(power.steps[0].example) && /4 ohm resistor carries 3 A/.test(power.steps[1].example)), 'the 4 ohm / 3 A example is not reused on step 1 and step 2');
  const chem = BY_ID['chemistry-course-states-particles'];
  assert.ok(/Liquids have close but irregular particles/.test(chem.steps[2].teach), 'liquid step explains liquid particles, not the solid paragraph');
  assert.ok(chem.steps.slice(0, 5).every(function (s) { return /Think about the description:/.test(s.question.hint); }), 'chemistry hints are concept cues from the description');
});

test('Round 38 fault 2: wrong feedback diagnoses sign slip, unit slip, reversed rule and mixed up ideas before the reason and rule', () => {
  const sign = Lesson.diagnose({ type: 'numeric', prompt: 'Work out the value.', answer: -5 }, '5');
  assert.ok(sign && sign.id === 'sign-slip', 'sign slip is diagnosed');
  const unit = Lesson.diagnose({ type: 'numeric', prompt: 'Convert and work out the value in metres.', answer: 5, unit: 'm' }, '5000');
  assert.ok(unit && unit.id === 'unit-slip', 'unit or conversion slip is diagnosed');
  const rev = Lesson.diagnose({ type: 'numeric', prompt: 'Work out the value.', answer: 2 }, '0.5');
  assert.ok(rev && rev.id === 'reversed-rule', 'reversed rule is diagnosed');
  const mix = Lesson.diagnose({ type: 'choice', prompt: 'Choose the word.', options: ['solid', 'liquid', 'gas'], answer: 'solid' }, '#1');
  assert.ok(mix && mix.id === 'mixed-up-ideas', 'mixed up choice options are diagnosed');
  const typedMix = Lesson.diagnose({ type: 'typed', prompt: 'Name the term.', accept: ['active transport'], answer: 'active transport' }, 'active transport energy');
  assert.ok(typedMix && typedMix.id === 'mixed-up-ideas', 'related but changed idea is diagnosed');

  const actions = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-actions.js'), 'utf8');
  assert.ok(/data-wrong-diagnosis/.test(actions), 'diagnosis line is rendered');
  assert.ok(actions.indexOf('diagHtml + whyWrongHtml') >= 0, 'diagnosis comes before the reason and rule');
  const math = BY_ID['maths4ma1-algebraic-fractions-simplify'];
  const s = walkToQuestion(math);
  const fb = Lesson.submitAnswer(s, math, '-3x+12', 1002);
  assert.ok(fb.diagnosis && fb.diagnosis.id === 'sign-slip', 'real wrong maths answer gets a diagnosis line');
  assert.ok(fb.wrongReason && /You answered/.test(fb.wrongReason), 'reason still names the learner answer');
});

test('Round 38 fault 3: the wrong-feedback box shows the reason line once, then the rule once', () => {
  const actions = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-actions.js'), 'utf8');
  const start = actions.indexOf('const whyWrongHtml');
  const end = actions.indexOf('\n', start);
  const line = actions.slice(start, end);
  assert.equal((line.match(/data-rule-why/g) || []).length, 1, 'one rule line in the wrong-feedback box');
  assert.equal((line.match(/data-wrong-reason/g) || []).length, 1, 'one reason line in the wrong-feedback box');
  assert.ok(line.indexOf('data-wrong-reason') < line.indexOf('data-rule-why'), 'reason comes before the rule');
});

test('Round 38 fault 4: UKChO choice feedback quotes the option the learner picked, not "#0"', () => {
  const uk = BY_ID['ukcho-r1-bronze'];
  const s = walkToQuestion(uk);
  const q = Lesson.currentQuestion(s, uk);
  assert.equal(q.type, 'choice');
  const picked = q.options[0];
  const fb = Lesson.submitAnswer(s, uk, '#0', 1002);
  assert.ok(fb.wrongReason.indexOf(picked) >= 0, 'chosen option text is shown: ' + fb.wrongReason);
  assert.ok(!/#0/.test(fb.wrongReason), 'raw option index is not shown');
  assert.ok(fb.wrongReason.indexOf('#0') < 0, 'no hash index in feedback');
});

test('Round 38 fault 5: retry has a step-by-step path for choice and numeric questions too', () => {
  const cases = [
    ['ukcho-r1-bronze', 'choice'],
    ['chemistry-ionic-bonding-gcse', 'choice'],
    ['chemistry-atomic-structure-gcse', 'numeric'],
    ['imo-ho-orders', 'numeric']
  ];
  cases.forEach(function (pair) {
    const l = BY_ID[pair[0]];
    const q = Lesson.currentQuestion(walkToQuestion(l), l);
    const wrong = pair[1] === 'choice' ? '#0' : '99999';
    const rq = retryOf(l, wrong);
    assert.ok(rq, pair[0] + ' has a retry question');
    if (pair[1] === 'choice') assert.equal(rq.type, 'choice', pair[0] + ' choice retry stays a choice');
    else assert.ok(rq.type === 'numeric' || rq.type === 'typed', pair[0] + ' numeric retry asks for a value');
    assert.ok(Array.isArray(rq.pathSteps) && rq.pathSteps.length >= 1, pair[0] + ' retry has a path');
    assert.ok(/\?\s*$/.test(rq.pathSteps[rq.pathSteps.length - 1]), pair[0] + ' path ends with the missing step');
  });
  ALL.filter(function (l) { return /^chemistry-course-|^imo-|^ukcho-/.test(l.id); }).slice(0, 24).forEach(function (l) {
    const q = l.steps[0].question;
    if (q.type !== 'choice' && q.type !== 'numeric') return;
    const rq = retryOf(l, q.type === 'choice' ? '#0' : '99999');
    assert.ok(rq && Array.isArray(rq.pathSteps) && rq.pathSteps.length >= 1, l.id + ' choice/numeric retry has a path');
    assert.ok(/\?\s*$/.test(rq.pathSteps[rq.pathSteps.length - 1]), l.id + ' path ends with a question');
  });
});

test('Round 38 fault 6: teach-back points are real ideas and hints are concept cues, never meta or letter counts', () => {
  const meta = /^Real source:|^Official answers:|^All questions in this lesson are real|Edexcel IGCSE English Literature|4ET1/i;
  ALL.filter(function (l) { return /^ukcho-/.test(l.id); }).forEach(function (l) {
    assert.ok(l.teachBack.length >= 2, l.id + ' keeps at least two teach-back ideas');
    l.teachBack.forEach(function (p) {
      const text = typeof p === 'string' ? p : String((p && p.label) || '');
      assert.ok(!meta.test(text), l.id + ' teach-back is a real idea: ' + text.slice(0, 80));
      assert.ok(text.length > 20, l.id + ' teach-back point is a full idea');
    });
  });
  const eng = BY_ID['english-literature-course-inspector-theme-class'];
  eng.teachBack.forEach(function (p) {
    const text = typeof p === 'string' ? p : String((p && p.label) || '');
    assert.ok(!/Edexcel|4ET1|Paper \d|Core\.|\bspec\b|spec line/i.test(text), 'English Lit teach-back is an idea, not a spec line: ' + text.slice(0, 80));
  });
  const chem = BY_ID['chemistry-course-states-particles'];
  chem.steps.slice(0, 6).forEach(function (st, i) {
    const hint = String(st.question.hint || '');
    assert.ok(!/begins with|has \d+ letters?|key word/i.test(hint), 'chem step ' + (i + 1) + ' hint is not a letter-count clue: ' + hint);
    assert.ok(/description|idea|Think about/i.test(hint), 'chem step ' + (i + 1) + ' hint is a concept cue: ' + hint);
  });
  const letterCountHints = [];
  ALL.forEach(function (l) {
    l.steps.concat([{ question: l.finalCheck }]).forEach(function (st) {
      const h = String((st.question && st.question.hint) || '');
      if (/begins with .* and has \d+ letters?|has \d+ letters?.*read the description/i.test(h)) letterCountHints.push(l.id + ': ' + h);
    });
  });
  assert.deepEqual(letterCountHints.slice(0, 8), [], letterCountHints.length + ' hints still give letter or word counts');
});

test('Round 38 fault 7: the worked step-by-step path keeps a space before the reason text', () => {
  const actions = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-actions.js'), 'utf8');
  const m = actions.match(/<li><span>' \+ tf\(w\.text\) \+ '<\/span>' \+ \(w\.why \? '([^']*)'/);
  assert.ok(m, 'worked path renders the reason in a small tag');
  assert.ok(/\s$/.test(m[1]) || /^\s/.test(m[1]), 'a space separates the step text from the reason');
  assert.ok(actions.indexOf("</span>' + (w.why ? ' <small>'") >= 0, 'explicit space before the reason tag');
});

test('Round 38 fault 8: the whole built-in lesson bank passes the learner audit with no flags left', () => {
  let flaggedLessons = 0, flaggedSteps = 0;
  const sample = [];
  ALL.forEach(function (l) {
    const res = Audit.auditLesson(l);
    if (res.issues.length) {
      flaggedLessons += 1;
      flaggedSteps += res.issues.length;
      if (sample.length < 8) sample.push(l.id + ': ' + res.issues[0]);
    }
  });
  assert.equal(flaggedSteps, 0, flaggedLessons + ' lessons / ' + flaggedSteps + ' step flags remain: ' + sample.join('; '));
  assert.ok(ALL.length >= 1596, 'audited the full bank, got ' + ALL.length);
});

test('Round 38: no app-closing behaviour was added', () => {
  ['src/core/lesson.js', 'src/core/teaching.js', 'src/renderer/ui-actions.js', 'src/core/lessons/olympiad-ukcho.js'].forEach(function (rel) {
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.ok(!/app\.quit\s*\(|terminateApp\s*\(|process\.exit\s*\(|SIGTERM|SIGKILL|\.kill\s*\(/i.test(src), rel + ' must not quit or kill apps');
  });
});
