'use strict';
/* Round 28: UI audit fixes, mastery queue fix, planner mistake mapping and olympiad logic marking. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const Lesson = require('../../src/core/lesson');
const Engine = require('../../src/core/engine');
const Planner = require('../../src/core/planner');
const Ask = require('../../src/core/ask-tutor');
const PP = require('./past-paper-helpers');
const ROOT = path.resolve(__dirname, '..', '..');
const NOW = new Date(2026, 11, 18, 9, 0, 0).getTime();

function fresh() {
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  return e;
}
function wrongFor(q) {
  q = Lesson.normalizeQuestion(q);
  if (q.type === 'choice') return 'zzz wrong choice';
  if (q.type === 'numeric') return String((Number.isFinite(q.answer) ? q.answer : 0) + 987654);
  if (q.type === 'typed') return 'zzz completely wrong';
  return 'idk';
}
function getLesson(id) { return Lesson.allAvailableLessons([]).find(l => l.id === id); }

test('Round 28 mastery: wrong-first on extra mastery-cycle questions still reaches 20 credited with an empty queue and short prompts', () => {
  const e = fresh();
  const id = 'maths4ma1-reverse-percentages';
  let t = NOW;
  const tick = () => ++t;
  e.startLesson({ lessonId: id }, tick());
  let guard = 0, longestPrompt = 0, nestedTag = false;
  while (e.state.activeSession && e.state.activeSession.mode === 'lesson' && guard++ < 1500) {
    const l = e.getLessonById(id);
    const s = e.state.activeSession.lesson;
    if (s.stage === 'done') break;
    if (s.stage === 'teach' || s.stage === 'recap') { e.advanceLesson(tick()); continue; }
    if (s.stage === 'question' || s.stage === 'final') {
      const q = s.retry && s.retry.question ? s.retry.question : Lesson.currentQuestion(s, l);
      longestPrompt = Math.max(longestPrompt, String(q.prompt || '').length);
      if (/Fresh question on the same skill:\s*Fresh question on the same skill|New (?:final )?question \d+[^\n]{0,40}New (?:final )?question \d+/i.test(q.prompt || '')) nestedTag = true;
      const firstTry = !s.retry && (s.tries || 0) === 0;
      e.submitLessonAnswer(firstTry ? wrongFor(q) : Lesson.displayAnswer(q), tick());
      continue;
    }
    if (s.stage === 'feedback' || s.stage === 'finalFeedback') { e.advanceLesson(tick()); continue; }
    if (s.stage === 'pastpaper') { PP.playPastPaper(e, id, tick); continue; }
    break;
  }
  const s = e.state.activeSession && e.state.activeSession.lesson;
  assert.ok(!e.state.activeSession || s.stage === 'done', 'lesson reaches done, not stuck in mastery cycles');
  const prog = Lesson.progressInfo(s, e.getLessonById(id)).mastery;
  assert.equal(prog.met, true, 'mastery met');
  assert.ok(prog.credited >= 20, 'credited at least 20');
  assert.equal(prog.queuePending, 0, 'no mastery queue left pending');
  assert.equal(nestedTag, false, 'prompt tags do not accumulate');
  assert.ok(longestPrompt < 800, 'prompts stay short, got ' + longestPrompt);
  assert.ok(guard < 300, 'completes without a huge guard loop');
});

test('Round 28 planner: a real physics electrical-power mistake maps to phy-electricity, comes back next day and revisits within 3 days', () => {
  const e = fresh();
  e.startLesson({ lessonId: 'physics-course-elec-power-i2r' }, NOW + 1000);
  e.advanceLesson(NOW + 2000);
  e.submitLessonAnswer('987654', NOW + 3000);
  e.endLessonEarly(NOW + 4000);
  const ev = e.state.planner.evidence.slice(-1)[0];
  assert.equal(ev.subject, 'physics');
  assert.equal(ev.topicId, 'phy-electricity', 'maps to electricity, not forces');
  const plan = e.derive(NOW + 5000).planner;
  assert.ok(plan.weakTopics.some(w => w.topicId === 'phy-electricity'));
  const moved = plan.blocks.filter(b => b.movedUp && b.topicId === 'phy-electricity').sort((a, b) => a.start - b.start)[0];
  assert.ok(moved, 'weak topic has a moved-up block');
  assert.equal(moved.dateKey, '2026-12-19', 'first weak block is next day');
  assert.equal(new Date(moved.start).getHours(), 9, 'top of the next day');
  assert.equal(plan.blocks.filter(b => b.topicId === 'phy-electricity' && b.dateKey === '2026-12-18').length, 0, 'no duplicate weak block on the mistake day');
  const revisit = plan.blocks.find(b => b.revisit && b.topicId === 'phy-electricity');
  assert.ok(revisit && revisit.newQuestion, 'revisit with a new question exists');
  assert.ok(revisit.start > moved.start && revisit.start <= moved.start + 3 * 86400000, 'revisit within 3 days');
  assert.equal(revisit.resource.type, 'generate');
});

test('Round 28 planner: trial subjects keep earlier slots than competition blocks and secure topics are dropped', () => {
  const plan = Planner.buildPlan({ now: NOW });
  const day = plan.blocks.filter(b => b.dateKey === '2026-12-18').sort((a, b) => a.start - b.start);
  const firstTrial = day.find(b => b.kind === 'exam');
  const firstComp = day.find(b => ['imo', 'bio', 'icho', 'bbo'].includes(b.subject));
  assert.ok(firstTrial && firstComp, 'trial and competition blocks exist');
  assert.ok(firstTrial.start < firstComp.start, 'trial subject comes before competition time');
  // Right answers make the topic secure and remove all its planned time.
  const e = fresh();
  const q = { type: 'written', prompt: 'Explain why the acceleration is zero.', keyPoints: [{ label: 'no resultant force', any: ['no resultant force', 'zero resultant'] }, { label: 'constant velocity', any: ['constant velocity', 'steady speed'] }], minPoints: 2, model: 'No resultant force and constant velocity.', why: 'Balanced forces mean no acceleration.', reteach: 'Think about the resultant force.' };
  for (let i = 0; i < 2; i++) e.markWhiteboard({ kind: 'lesson', subject: 'Physics', lessonId: 'physics-motion-graphs-gcse', title: 'Forces and motion', prompt: q.prompt, question: q, answerText: 'There is no resultant force and the car has constant velocity.' }, NOW + 1000 + i * 1000);
  const d = e.derive(NOW + 5000).planner;
  assert.ok(d.secureTopics.includes('physics|phy-forces'), 'right answers mark the topic secure');
  assert.equal(d.blocks.filter(b => b.topicId === 'phy-forces').length, 0, 'secure topic gets no planned blocks');
});

test('Round 28 olympiad: hints-only before trying and logic marking rejects final answer only', () => {
  const proof = getLesson('imo-sl-p1');
  const pq = proof.steps[0].question;
  assert.equal(pq.requiresReasoning, true);
  const hint = Ask.ask('Give me a hint', proof, { stage: 'question', stepIndex: 0 });
  assert.equal(hint.kind, 'hint');
  assert.ok(!/1,\s*2,\s*4(?: and 12)?\s+(?:all )?work/i.test(hint.answer), 'proof hint does not reveal the full answer list');
  const full = Ask.ask('Show me the full solution', proof, { stage: 'question', stepIndex: 0 });
  assert.match(full.answer, /only give hints/i);
  assert.equal(Lesson.markAnswer(pq, Lesson.displayAnswer(pq)).correct, true, 'proof model marks right');
  assert.equal(Lesson.markAnswer(pq, 'n = 1, 2, 4, 12.').correct, false, 'final list only fails logic marking');

  const bronze = getLesson('ukcho-r1-bronze');
  assert.equal(Lesson.markAnswer(bronze.steps[0].question, '[Kr]4d10 5s1').correct, true);
  assert.ok(!/\[Kr\]4d10 5s1/.test(bronze.steps[0].teach + ' ' + bronze.steps[0].example), 'UKChO teach/example does not reveal the answer');
  const iodate = getLesson('ukcho-r1-iodate');
  for (const st of iodate.steps) {
    const q = st.question;
    if (q.type === 'numeric') {
      const shown = Lesson.displayAnswer(q);
      assert.ok(!new RegExp('(^|[^0-9])' + String(q.answer).replace('.', '\\.') + '($|[^0-9])').test(st.teach + ' ' + st.example), 'UKChO teach/example does not reveal ' + shown);
    }
  }
  const ukWritten = iodate.steps.find(s => s.question.type === 'written').question;
  assert.equal(ukWritten.requiresReasoning, true);
  assert.equal(Lesson.markAnswer(ukWritten, Lesson.displayAnswer(ukWritten)).correct, true);
  assert.equal(Lesson.markAnswer(ukWritten, 'IO3- + 5I- + 6H+ -> 3I2 + 3H2O').correct, false, 'equation only without reasoning fails logic marking');

  const bio = getLesson('bio-alg-binary');
  const bq = bio.steps[0].question;
  assert.equal(bq.type, 'written');
  assert.equal(bq.requiresReasoning, true);
  assert.equal(Lesson.markAnswer(bq, '8').correct, false, 'BIO final number only fails logic marking');
  assert.equal(Lesson.markAnswer(bq, Lesson.displayAnswer(bq)).correct, true, 'BIO answer with logic marks right');
  const bioHint = Ask.ask('Give me a hint', bio, { stage: 'question', stepIndex: 0 });
  assert.ok(!/\b8\b/.test(bioHint.answer), 'BIO hint nudges without giving 8');
});

test('Round 28 UI source checks: lesson top stays visible, Ask sits below the card, whiteboard help collapses, nav text is readable', () => {
  const actions = fs.readFileSync(path.join(ROOT, 'src/renderer/ui-actions.js'), 'utf8');
  const core = fs.readFileSync(path.join(ROOT, 'src/renderer/ui-core.js'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'src/renderer/styles.css'), 'utf8');
  assert.ok(actions.includes('el.focus({ preventScroll: true })'), 'lesson focus does not scroll the header away');
  const mainAt = actions.indexOf("'<main class=\"ll-main\">' + section + '</main>'");
  const askAt = actions.indexOf('lessonAskHtml(payload)', mainAt);
  assert.ok(mainAt > 0 && askAt > mainAt, 'Ask panel renders below the lesson card');
  assert.ok(actions.includes('<details class="wb-wifi">'), 'whiteboard Wi-Fi help is collapsible');
  assert.ok(actions.includes('data-ll-mastery'), 'lesson shows live mastery progress');
  assert.ok(core.includes('class="btn btn-secondary" data-action="addTask"'), 'Today Add task is secondary when a hero action exists');
  assert.match(css, /\.mobile-nav-item\s*\{\s*font-size:\s*clamp\(10px/, 'bottom nav labels are at least 10px at 360px');
  assert.ok(css.includes('.lesson-card-meta.is-trial, .lesson-card-meta.is-rich, .lesson-card-meta.is-spec { display: none; }'), 'small screens hide non-essential lesson chips');
});
