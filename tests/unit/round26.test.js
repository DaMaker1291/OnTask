'use strict';
/*
 * Round 26: listening read-aloud task, true 20-answer mastery with a re-answer
 * queue, progress saved when leaving early, targeted re-teach with a fresh
 * question, and honest question-source labels on every lesson.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const Lesson = require('../../src/core/lesson');
const Engine = require('../../src/core/engine');
const Bank = require('../../src/core/lesson-bank');
const PastPapers = require('../../src/core/past-papers');

const ROOT = path.join(__dirname, '..', '..');
const NOW = new Date(2026, 11, 21, 9, 0, 0).getTime();
const RAW = {};
for (const r of Bank.allLessons()) RAW[r.id] = r;
function lesson(id) {
  assert.ok(RAW[id], 'missing built-in lesson ' + id);
  return Lesson.cleanLesson(RAW[id], { source: 'builtin' });
}
function fresh() {
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  return e;
}
function wrongFor(q) {
  if (q.type === 'choice') return 'zzz wrong';
  if (q.type === 'numeric') return '9999999';
  return 'zzz completely wrong';
}

test('Round 26: Spanish 4SP1/01 listening is a read-aloud task with spoken check and honest audio note', () => {
  const q = PastPapers.ALL_QUESTIONS.find(x => x.id === 'spa-4sp1-jun2024-q3-listening');
  assert.ok(q, 'listening question exists');
  assert.equal(q.real, true);
  assert.equal(q.paperCode, '4SP1/01');
  assert.equal(q.listening.kind, 'read-aloud');
  assert.match(q.prompt, /read-aloud listening task/i);
  assert.match(q.prompt, /real exam plays an audio recording/i);
  assert.match(q.prompt, /OnTask has no audio file/i);
  assert.doesNotMatch(q.prompt, /Audio is not included: read the transcript below instead/i);
  assert.ok(q.listening.transcript.length > 200, 'official transcript is kept');
  assert.match(q.listening.transcript, /Soy Isabel\. Tengo que comprar un regalo para mi hermana/);
  assert.match(q.listening.transcript, /cuesta 150 euros/);
  assert.ok(Array.isArray(q.listening.spokenCheck) && q.listening.spokenCheck.length >= 4, 'short spoken-aloud check');
  for (const p of q.listening.spokenCheck) {
    assert.ok(p.es && p.en, 'spoken phrase has Spanish and English');
  }
  assert.match(q.listening.note, /real exam has an audio recording/i);
  assert.match(q.listening.note, /no audio file/i);
  assert.match(q.listening.note, /does not use a fake recording/i);
  const view = PastPapers.viewQuestion(q);
  assert.equal(view.listening.kind, 'read-aloud', 'viewQuestion keeps the listening task');
  assert.ok(view.listening.spokenCheck.length >= 4);
  assert.match(q.marksNote, /real exam has an audio recording/i);
  assert.match(q.marksNote, /no audio file/i);
  // No question in the bank uses the old dead-end wording or claims a real audio file.
  for (const x of PastPapers.ALL_QUESTIONS) {
    assert.doesNotMatch(x.prompt || '', /Audio is not included: read the transcript below instead/i, x.id + ' old dead-end listening note');
    assert.ok(!/\.(mp3|wav|m4a)(\?|$)/i.test(x.prompt || ''), x.id + ' must not invent an audio file');
  }
  // The read-aloud UI hides the transcript after the spoken check and shows the honest audio note.
  const ui = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-actions.js'), 'utf8');
  assert.match(ui, /data-listening-task/, 'UI shows the read-aloud card');
  assert.match(ui, /data-spoken-check/, 'UI shows the spoken-aloud check');
  assert.match(ui, /data-change="listeningCheck"/, 'UI checks the spoken phrases');
  assert.match(ui, /data-action="listeningStart"/, 'UI starts the question after reading aloud');
  assert.match(ui, /data-listening-note/, 'UI keeps the honest audio note after the transcript is hidden');
  assert.match(ui, /hide transcript and start question/i);
  const core = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-core.js'), 'utf8');
  assert.match(core, /listening: \{ id: '', started: false, checks: \{\} \}/, 'UI tracks per-question listening state');
});

test('Round 26: mastery means 20 correct answers, a wrong answer is queued for two more right answers, and progress survives leaving', () => {
  const e = fresh();
  const id = 'spanish-course-a01-present-ar-participar';
  const l = e.getLessonById(id);
  e.startLesson({ lessonId: id }, NOW);
  e.advanceLesson(NOW + 1000);
  const s = e.state.activeSession.lesson;
  const q0 = Lesson.currentQuestion(s, l);
  const fb = e.submitLessonAnswer(wrongFor(q0), NOW + 2000).lesson.lastFeedback;
  assert.equal(fb.correct, false);
  assert.equal(fb.revealed, false);
  assert.equal(s.masteryQueue.length, 1, 'wrong answer goes into the mastery queue');
  assert.equal(s.masteryQueue[0].needs, 2);
  assert.ok(s.retry && s.retry.question.prompt !== q0.prompt, 'fresh retry question');
  assert.equal(s.masteryCredited, 0, 'wrong answer does not count yet');

  // Leave mid-way: the checkpoint keeps the queue, retry and step progress.
  e.endLessonEarly(NOW + 3000);
  assert.ok(e.state.lessonResume[id], 'early exit saves a resume checkpoint');
  assert.equal(e.state.lessonResume[id].session.masteryQueue.length, 1);
  e.startLesson({ lessonId: id }, NOW + 4000);
  assert.equal(e.lessonView(NOW + 4500).resumed, true, 'resuming the same lesson restores progress');
  const restored = e.state.activeSession.lesson;
  assert.equal(restored.masteryQueue.length, 1, 'queue kept after leaving');
  assert.ok(restored.retry && restored.retry.question, 'fresh retry kept after leaving');
  e.advanceLesson(NOW + 5000);
  assert.equal(restored.stage, 'teach');
  e.advanceLesson(NOW + 6000);
  assert.equal(restored.stage, 'question');
  const retryQ = restored.retry.question;
  e.submitLessonAnswer(Lesson.displayAnswer(retryQ), NOW + 7000);
  assert.equal(restored.masteryQueue[0].rights, 1, 'first right answer after the mistake: one of two');
  assert.equal(restored.masteryCredited, 0, 'still not counted after one right answer');
  e.advanceLesson(NOW + 8000);
  assert.equal(restored.retry, null, 'goes back to re-check the original question');
  e.submitLessonAnswer(Lesson.displayAnswer(q0), NOW + 9000);
  assert.equal(restored.masteryQueue.length, 0, 'second right answer clears the queue');
  assert.equal(restored.masteryCredited, 1, 'the skill now counts as one correct answer');

  // Finish the rest correctly; mastery is only awarded at 20 credited correct answers.
  let t = NOW + 10000, guard = 0;
  while (e.state.activeSession && restored.stage !== 'done' && guard++ < 400) {
    if (restored.stage === 'teach' || restored.stage === 'recap') { e.advanceLesson(t += 1000); continue; }
    if (restored.stage === 'pastpaper') { const PP = require('./past-paper-helpers'); PP.playPastPaper(e, id, function () { return t += 1000; }); continue; }
    if (restored.stage === 'question' || restored.stage === 'final') {
      const q = restored.retry && restored.retry.question ? restored.retry.question : Lesson.currentQuestion(restored, e.getLessonById(id));
      e.submitLessonAnswer(Lesson.displayAnswer(q), t += 1000);
      continue;
    }
    if (restored.stage === 'feedback' || restored.stage === 'finalFeedback') { e.advanceLesson(t += 1000); continue; }
    throw new Error('unexpected stage ' + restored.stage);
  }
  assert.equal(restored.stage, 'done');
  const ms = Lesson.masteryStatus(restored, e.getLessonById(id));
  assert.equal(ms.met, true);
  assert.equal(ms.credited, 20);
  assert.equal(ms.queuePending, 0);
  assert.equal(ms.needCorrect, 20);
  const rec = e.finishLesson(t + 1000);
  assert.equal(rec.mastery.met, true);
  assert.equal(rec.mastery.credited, 20);
  assert.equal(rec.mastery.needCorrect, 20);
  assert.equal(e.state.lessonResume[id], undefined, 'checkpoint is removed when the lesson is finished');
});

test('Round 26: re-teach gives the reason, the exact step, then a fresh question on the same skill (11 courses)', () => {
  const lessons = [
    ['Biology', 'biology-course-characteristics-living-organisms'],
    ['Chemistry', 'chemistry-course-states-particles'],
    ['Physics', 'physics-course-forces-units-scalars-vectors'],
    ['Maths 4MA1', 'maths4ma1-integer-operations-order'],
    ['FSMQ', 'fsmq-algebra-notation'],
    ['Computer Science', 'cs8525-algorithm-decomposition-abstraction'],
    ['Geography', 'geography-course-plate-tectonics'],
    ['English Language', 'english-language-course-lang-p1-reading-overview'],
    ['English Literature', 'english-literature-course-macbeth-context'],
    ['DT', 'dt8552-new-emerging-technologies-overview'],
    ['Spanish', 'spanish-course-b01-listening-practice-1']
  ];
  const oldGeneric = /follow each step, then use the key idea from the explanation|Go back to the worked example for .* and follow each step|model paragraph and sentence starters to rebuild your answer|Start again with the worked example/i;
  for (const [name, id] of lessons) {
    const l = lesson(id);
    const s = Lesson.createSession(l, NOW);
    s.stage = 'question'; s.stepIndex = 0; s.questionsSeen = 1;
    const q = l.steps[0].question;
    const fb = Lesson.submitAnswer(s, l, wrongFor(q), NOW + 1000);
    assert.equal(fb.correct, false, name + ' wrong answer marked wrong');
    assert.equal(fb.revealed, false, name + ' answer hidden on first wrong try');
    assert.ok(fb.why && fb.why.length > 15, name + ' feedback gives the reason');
    assert.ok(fb.reteach && fb.reteach.length > 30, name + ' feedback re-teaches the exact step');
    assert.doesNotMatch(fb.reteach, oldGeneric, name + ' re-teach is not old generic text');
    assert.notEqual(fb.reteach, l.steps[0].teach, name + ' re-teach is not a copy of the whole teach text');
    assert.ok(s.retry && s.retry.question, name + ' fresh retry question exists');
    assert.notEqual(s.retry.question.prompt, q.prompt, name + ' fresh question differs from the original prompt');
    assert.equal(s.masteryQueue.length, 1, name + ' wrong answer queued');
    Lesson.advance(s, l, NOW + 2000);
    assert.equal(s.stage, 'teach', name + ' goes back to the exact step');
    assert.equal(s.lastReminder, fb.reteach, name + ' re-teach reminder is shown on the step');
    Lesson.advance(s, l, NOW + 3000);
    assert.equal(s.stage, 'question', name + ' returns to a question');
    assert.ok(s.retry && s.retry.question, name + ' retry question is still the fresh one');
    const retryFb = Lesson.submitAnswer(s, l, Lesson.displayAnswer(s.retry.question), NOW + 4000);
    assert.equal(retryFb.correct, true, name + ' fresh question marks its own answer');
    assert.equal(s.masteryQueue[0].rights, 1, name + ' first right answer counted once');
    Lesson.advance(s, l, NOW + 5000);
    const recheckFb = Lesson.submitAnswer(s, l, Lesson.displayAnswer(q), NOW + 6000);
    assert.equal(recheckFb.correct, true, name + ' original question re-check marks right');
    assert.equal(s.masteryQueue.length, 0, name + ' second right answer clears the queue');
    assert.equal(s.masteryCredited, 1, name + ' skill counts after two right answers');
  }
});

test('Round 26: every lesson labels its question sources plainly as real past paper, exam-style originals, or not a past paper', () => {
  const all = Lesson.allAvailableLessons([]);
  assert.ok(all.length >= 1250);
  for (const l of all) {
    const qs = PastPapers.questionsForLesson(l);
    if (l.vocabDeck) continue;
    assert.ok(qs.length > 0, l.id + ' has past-paper-step questions');
    for (const q of qs) {
      assert.equal(typeof q.real, 'boolean', l.id + ' question has a real flag');
      if (q.real) {
        assert.ok(q.board && q.paperTitle && q.paperCode, l.id + ' real question names its paper');
        assert.doesNotMatch((q.marksNote || '') + ' ' + (q.sourceNote || ''), /not a past paper|not a published past paper/i, l.id + ' real question must not say not a past paper');
      } else {
        assert.match((q.sourceNote || '') + ' ' + (q.marksNote || ''), /not a (?:published )?past paper/i, l.id + ' original question says it is not a past paper');
      }
    }
  }
  const klara = lesson('english-literature-course-klara-context');
  assert.match(klara.steps[0].teach, /not a past paper/i);
  assert.ok(!PastPapers.questionsForLesson(klara).some(q => q.real && /Klara and the Sun/i.test(q.prompt || '')), 'no fake Klara past paper');
  const ui = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-actions.js'), 'utf8');
  assert.match(ui, /data-lesson-honesty/, 'lesson lock shows the honest source label');
  assert.match(ui, /Real past paper: every past-paper-step question is a real published paper question/);
  assert.match(ui, /Not a past paper: the past-paper-step questions are OnTask exam-style originals/);
  assert.match(ui, /Mixed question sources:/);
  const core = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'ui-core.js'), 'utf8');
  assert.doesNotMatch(core, /Answer at least 8 real past-paper or competition questions/, 'no blanket promise of real past papers');
  assert.match(core, /Each one is labelled plainly as a real past-paper question or an OnTask exam-style original/);
});

test('Round 26: Geography worked examples are self-contained and fair full-sentence answers are accepted', () => {
  const waves = lesson('geography-course-coastal-waves');
  assert.match(waves.steps[0].example, /0\.8 m/);
  assert.match(waves.steps[0].example, /2\.4 m/);
  assert.match(waves.steps[0].example, /12 s/);
  assert.match(waves.steps[0].example, /6 s/);
  const plates = lesson('geography-course-plate-tectonics');
  assert.match(plates.steps[0].example, /Pacific Plate/);
  assert.match(plates.steps[0].example, /Ring of Fire/);
  const q = plates.steps[0].question;
  for (const answer of [
    'The Earth has a thin crust, a thick semi-molten mantle and a dense core.',
    'The Earth is made of a thin crust, a thick mantle and a dense core.',
    'crust mantle outer core inner core'
  ]) {
    assert.equal(Lesson.markAnswer(q, answer).correct, true, 'fair answer accepted: ' + answer);
  }
  const chile = lesson('geography-course-chile-earthquake-case-study');
  assert.match(chile.steps[0].example, /Peru-Chile Trench/);
  assert.match(chile.steps[0].example, /Nazca Plate/);
  assert.match(chile.steps[0].example, /South American Plate/);
  const cq = chile.steps[0].question;
  assert.equal(Lesson.markAnswer(cq, 'The earthquake occurred offshore near the Maule region on the west coast of South America.').correct, true, 'Chile full-sentence answer accepted');
});
