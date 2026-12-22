const PP = require('./past-paper-helpers');
'use strict';
/*
 * Round 4 full-session lessons: minimum question counts, mixed types, harder
 * tail, 20-30 minute expected time, mastery (80% overall and last 3 in a row),
 * new questions on missed points, and the 60-lesson Spanish course.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Engine = require('../../src/core/engine');
const Lesson = require('../../src/core/lesson');
const Bank = require('../../src/core/lesson-bank');
const LessonGen = require('../../src/core/lesson-gen');
const SpanishCourse = require('../../src/core/lessons/spanish-course');

const NOW = new Date(2026, 11, 17, 9, 0, 0).getTime();
const MIN = 60000;

function fresh() {
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  return e;
}
function wrongFor(q) {
  if (q.type === 'choice') return 'zzz wrong choice';
  if (q.type === 'numeric') { const a = Number(q.answer); return String((Number.isFinite(a) ? a : 0) + 987654); }
  if (q.type === 'typed') return 'zzz completely wrong';
  return 'idk';
}
function questionFor(s, l) {
  return s.retry && s.retry.question ? s.retry.question : Lesson.currentQuestion(s, l);
}
function play(e, startInput, startAt, opts) {
  const o = opts || {};
  const times = { t: startAt || NOW };
  const tick = () => { times.t += 1000; return times.t; };
  const wrongKeys = new Set(o.wrongKeys || []);
  const wrongAlways = new Set(o.wrongAlwaysKeys || []);
  const firstDone = new Set();
  const seenExt = [];
  if (!o.resume) e.startLesson(startInput, tick());
  let guard = 0;
  while (e.state.activeSession && e.state.activeSession.mode === 'lesson' && guard++ < 2500) {
    const l = e.getLessonById(e.state.activeSession.lessonId);
    const s = e.state.activeSession.lesson;
    if (s.stage === 'done') break;
    if (s.cycle > 0 && s.extraSteps && s.extraSteps.length) {
      s.extraSteps.forEach(function (st) { if (!seenExt.some(function (x) { return x.prompt === st.question.prompt; })) seenExt.push(st.question); });
      if (s.finalQuestion && !seenExt.some(function (x) { return x.prompt === s.finalQuestion.prompt; })) seenExt.push(s.finalQuestion);
    }
    if (o.stopAt && o.stopAt(e, l, s)) { return { active: s, lesson: l, stopped: true, seenExt: seenExt }; }
    if (s.stage === 'teach' || s.stage === 'recap') { e.advanceLesson(tick()); continue; }
    if (s.stage === 'question' || s.stage === 'final') {
      const q = questionFor(s, l);
      assert.ok(q, 'a question must exist in stage ' + s.stage);
      const key = s.stage === 'final' ? 'f' + (s.cycle || 0) : 's' + s.stepIndex;
      let answer;
      if (wrongAlways.has(key)) {
        answer = wrongFor(q);
      } else if (!s.retry && s.tries === 0 && !firstDone.has(key)) {
        firstDone.add(key);
        answer = wrongKeys.has(key) ? wrongFor(q) : Lesson.displayAnswer(q);
      } else {
        answer = Lesson.displayAnswer(q);
      }
      e.submitLessonAnswer(answer, tick());
      continue;
    }
    if (s.stage === 'feedback' || s.stage === 'finalFeedback') { e.advanceLesson(tick()); continue; }
    if (s.stage === 'pastpaper') { PP.playPastPaper(e, l.id, tick); continue; }
    throw new Error('Unexpected lesson stage: ' + s.stage);
  }
  const s = e.state.activeSession ? e.state.activeSession.lesson : null;
  const rec = s && s.stage === 'done' ? e.finishLesson(tick()) : null;
  return { active: s, record: rec, seenExt: seenExt, time: times.t };
}

test('every built-in, olympiad, GCSE and Spanish lesson is a full session with mixed types, a harder tail and 20 to 30 minutes expected', () => {
  const all = Lesson.allAvailableLessons([]);
  assert.ok(all.length >= 1250, 'bank should include the general built-ins, the 60-lesson Spanish course, the 107-lesson Physics course, the 114-lesson Chemistry course, the 126-lesson Biology course, the 128-lesson FSMQ course, the 128-lesson Maths 4MA1 Higher course, the 147-lesson Geography course, the 140-lesson English Language and Literature courses and 150 olympiad lessons, got ' + all.length);
  const spanishCourse = all.filter(function (l) { return l.id.indexOf('spanish-course-') === 0; });
  assert.ok(spanishCourse.length >= 50, 'Spanish course should have at least 50 lessons');
  let normal = 0, drills = 0;
  for (const l of all) {
    const qs = l.steps.map(function (s) { return s.question; }).concat([l.finalCheck]);
    const types = new Set(qs.map(function (q) { return q.type; }));
    const min = l.minQuestions;
    if (l.proofTrack) {
      // Round 15 IMO Shortlist proof cycle: four written steps, try at 40–60% before help, full proof on the whiteboard.
      assert.ok(min >= (/^imo-sl-extra-/.test(l.id) ? 3 : 4) && min <= 12, l.id + ' proof track needs 3–12 questions (3 for extra bank), got ' + min);
      assert.equal(qs.length, l.steps.length + 1, l.id + ' question count');
      assert.ok(qs.length >= min, l.id + ' has ' + qs.length + ' questions but needs at least ' + min);
      assert.ok(l.estimatedMin >= 45 && l.estimatedMin <= 120, l.id + ' proof session should be 45–120 min, got ' + l.estimatedMin);
      assert.ok(l.steps.every(function (s) { return s.title && s.teach && s.example; }), l.id + ' needs teaching and worked examples');
      continue;
    }
    if (l.sourceOnly) {
      // Round 15/29 real-question-only lessons (UKChO 2024, official BBO sample, IChO original prep): every question is sourced, no invented padding.
      assert.ok(min >= 3 && min <= 6, l.id + ' sourced lesson needs 3–6 questions, got ' + min);
      assert.equal(qs.length, l.steps.length + 1, l.id + ' question count');
      assert.equal(qs.length, min, l.id + ' has exactly its sourced questions');
      assert.ok(l.estimatedMin >= 20 && l.estimatedMin <= 30, l.id + ' sourced session time should be 20–30 min, got ' + l.estimatedMin);
      assert.ok(l.steps.every(function (s) { return s.title && s.teach && s.example; }), l.id + ' needs teaching and worked examples');
      continue;
    }
    if (l.category === 'fsmq' || l.mathsCourse) {
      // Round 19: maths/FSMQ lessons stop at mastery instead of padding.
      assert.ok(min >= 4 && min <= 12, l.id + ' maths/FSMQ mastery session needs 4–12 questions, got ' + min);
      assert.equal(qs.length, l.steps.length + 1, l.id + ' question count');
      assert.equal(qs.length, min, l.id + ' maths/FSMQ session must not pad: target = steps + final');
      assert.ok(l.estimatedMin >= 20 && l.estimatedMin <= 30, l.id + ' expected time should be 20 to 30 min, got ' + l.estimatedMin);
      assert.ok(types.size >= 3, l.id + ' course lesson needs at least 3 question types');
      assert.ok(qs.slice(-3).every(function (q) { return q.hard === true; }), l.id + ' last 3 questions should be harder');
      assert.ok(l.steps.every(function (s) { return s.title && s.teach && s.example; }), l.id + ' needs teaching and worked examples');
      normal++;
      continue;
    }
    assert.ok(min >= 12, l.id + ' needs at least 12 questions');
    assert.equal(qs.length, l.steps.length + 1, l.id + ' question count');
    assert.ok(qs.length >= min, l.id + ' has ' + qs.length + ' questions but needs at least ' + min);
    assert.ok(l.estimatedMin >= 20 && l.estimatedMin <= 30, l.id + ' expected time should be 20 to 30 min, got ' + l.estimatedMin);
    assert.ok(types.size >= 2, l.id + ' should mix question types, got ' + [...types].join(','));
    assert.ok(qs.slice(-3).every(function (q) { return q.hard === true; }), l.id + ' last 3 questions should be harder');
    assert.ok(l.steps.every(function (s) { return s.title && s.teach && s.example; }), l.id + ' needs teaching and worked examples');
    if (l.category === 'spanish' || l.category === 'french') {
      assert.ok(min >= 20, l.id + ' is a vocabulary or grammar drill and needs 20 questions');
    }
    if (min >= 20) drills++; else normal++;
    if (l.id.indexOf('spanish-course-') === 0 || l.id.indexOf('physics-course-') === 0 || l.id.indexOf('chemistry-course-') === 0 || l.id.indexOf('biology-course-') === 0 || l.id.indexOf('geography-course-') === 0 || l.id.indexOf('english-language-course-') === 0 || l.id.indexOf('english-literature-course-') === 0) {
      assert.equal(qs.length, 20, l.id + ' course lesson must have exactly 20 questions');
      assert.equal(min, 20, l.id + ' course lesson minQuestions');
      assert.ok(types.size >= 3, l.id + ' course lesson needs at least 3 question types');
    }
  }
  assert.ok(normal >= 12 && drills >= 20, 'both normal lessons and drills are present');
  // Generated lessons also get the full-session expansion.
  for (const [topic, level, expectMin] of [['fractions', 'GCSE', 12], ['Spanish house and home vocabulary', 'GCSE', 20], ['photosynthesis', 'GCSE', 12], ['BMO1 number theory', 'A', 12]]) {
    const raw = LessonGen.generateLesson(topic, level, { seed: 42, now: NOW });
    const clean = Lesson.cleanLesson(raw, { source: 'generated' });
    const qs = clean.steps.map(function (s) { return s.question; }).concat([clean.finalCheck]);
    assert.ok(qs.length >= expectMin, topic + ' generated lesson should be a full session');
    assert.ok(new Set(qs.map(function (q) { return q.type; })).size >= 2, topic + ' generated lesson should mix types');
    assert.ok(qs.slice(-3).every(function (q) { return q.hard === true; }), topic + ' generated lesson needs a harder tail');
    assert.ok(clean.estimatedMin >= 20 && clean.estimatedMin <= 30, topic + ' generated expected time');
  }
});

test('no lesson can finish under the minimum question count (built-in, generated, olympiad, GCSE and Spanish course)', () => {
  const e = fresh();
  const olympiadId = Bank.allLessons().find(function (l) { return l.track === 'imo'; }).id;
  const starts = [
    { name: 'built-in GCSE maths', input: { lessonId: 'maths-fractions-gcse' }, min: 12 },
    { name: 'built-in GCSE language drill', input: { lessonId: 'languages-spanish-preterite-gcse' }, min: 20 },
    { name: 'built-in GCSE history', input: { lessonId: 'history-ww1-causes-gcse' }, min: 12 },
    { name: 'olympiad lesson', input: { lessonId: olympiadId }, min: 12 },
    { name: 'Spanish course lesson', input: { lessonId: 'spanish-course-a14-mosaic-sentence-building' }, min: 20 },
    { name: 'generated lesson', input: { topic: 'marine biology food webs', level: 'GCSE', generate: true }, min: 12 },
    { name: 'generated Spanish vocabulary drill', input: { topic: 'Spanish travel vocabulary', level: 'GCSE', generate: true }, min: 20 }
  ];
  let t = NOW;
  for (const c of starts) {
    // After three correct questions the lesson is never finished and cannot be ended as complete.
    const early = play(e, c.input, t, { stopAt: function (eng, l, s) { return s.questionsCompleted >= 3; } });
    t = early.time + 1000;
    assert.ok(early.stopped, c.name + ' should still be running after 3 questions');
    assert.notEqual(early.active.stage, 'done', c.name + ' must never finish after 3 questions');
    assert.ok(early.active.questionLog.length < c.min, c.name + ' should have fewer than the minimum after 3 questions');
    assert.throws(function () { e.finishLesson(t); }, /Finish the final check/, c.name + ' cannot be finished early');
    // Continue the same session from where it stopped; it must not be possible to finish under the minimum.
    const done = play(e, c.input, t + 1000, { resume: true });
    t = done.time + 1000;
    assert.ok(done.record && done.record.completed, c.name + ' should complete only through the full session');
    assert.ok(done.record.totalQuestions >= c.min, c.name + ' total questions should be at least ' + c.min);
    assert.ok(done.record.questionsCompleted >= c.min, c.name + ' completed questions should be at least ' + c.min);
    assert.equal(done.record.mastery.met, true, c.name + ' should reach mastery');
  }
  // Structural proof for every lesson in the bank: the session queue can never be shorter than the minimum.
  for (const raw of Bank.allLessons()) {
    const l = Lesson.cleanLesson(raw, { source: 'builtin' });
    const session = Lesson.createSession(l, NOW);
    assert.equal(Lesson.totalSteps(l, session), l.steps.length + 1, l.id + ' total questions');
    assert.ok(Lesson.totalSteps(l, session) >= l.minQuestions, l.id + ' projected total below minimum');
  }
  for (const raw of SpanishCourse) {
    const l = Lesson.cleanLesson(raw, { source: 'builtin' });
    const session = Lesson.createSession(l, NOW);
    assert.equal(Lesson.totalSteps(l, session), 20, l.id + ' Spanish session total');
  }
});

test('mastery needs 20 correct answers; a wrong answer is queued and must be answered right twice more before it counts', () => {
  // All right: a 12-question GCSE lesson keeps adding questions until 20 answers are credited.
  let e = fresh();
  const r1 = play(e, { lessonId: 'maths-fractions-gcse' }, NOW, {});
  assert.ok(r1.record, 'lesson should finish at 20 credited correct answers');
  assert.equal(r1.record.completed, true);
  assert.equal(r1.record.mastery.met, true);
  assert.ok(r1.record.mastery.credited >= 20, 'mastery needs at least 20 credited correct answers, got ' + r1.record.mastery.credited);
  assert.equal(r1.record.mastery.queuePending, 0);
  assert.ok(r1.record.totalQuestions >= 20, 'must answer at least 20 questions');
  assert.ok(r1.seenExt.length >= 3, 'new questions are added after the first 12 to reach 20 correct answers');
  assert.ok(r1.seenExt.every(function (q) { return q.prompt && q.type; }), 'new questions are real marked questions');

  // One wrong answer: queue item needs two more right answers (fresh question + re-check), then it counts.
  e = fresh();
  const eQueue = e.getLessonById('maths-fractions-gcse');
  const sQueue = Lesson.createSession(eQueue, NOW);
  sQueue.stage = 'question';
  const q0 = eQueue.steps[0].question;
  const fb1 = Lesson.submitAnswer(sQueue, eQueue, 'zzz wrong', NOW + 1000);
  assert.equal(fb1.correct, false);
  assert.equal(fb1.revealed, false);
  assert.equal(sQueue.masteryQueue.length, 1, 'wrong answer goes back into the queue');
  assert.equal(sQueue.masteryQueue[0].rights, 0);
  assert.ok(sQueue.retry && sQueue.retry.question, 'a fresh retry question is ready');
  assert.notEqual(sQueue.retry.question.prompt, q0.prompt, 'the retry is a fresh question on the same skill');
  assert.equal(Lesson.masteryStatus(sQueue, eQueue).credited, 0, 'wrong answer does not count yet');
  Lesson.advance(sQueue, eQueue, NOW + 2000);
  assert.equal(sQueue.stage, 'teach', 'feedback goes back to the exact step');
  Lesson.advance(sQueue, eQueue, NOW + 2500);
  assert.equal(sQueue.stage, 'question');
  const fb2 = Lesson.submitAnswer(sQueue, eQueue, Lesson.displayAnswer(sQueue.retry.question), NOW + 3000);
  assert.equal(fb2.correct, true);
  assert.equal(sQueue.masteryQueue[0].rights, 1, 'one right answer after the mistake is only the first of two');
  assert.equal(Lesson.masteryStatus(sQueue, eQueue).credited, 0, 'queued skill does not count after one right answer');
  Lesson.advance(sQueue, eQueue, NOW + 3500);
  assert.equal(sQueue.stage, 'question', 'goes back to re-check the original question');
  const fb3 = Lesson.submitAnswer(sQueue, eQueue, Lesson.displayAnswer(q0), NOW + 4000);
  assert.equal(fb3.correct, true);
  assert.equal(sQueue.masteryQueue.length, 0, 'two right answers clear the queue item');
  assert.equal(Lesson.masteryStatus(sQueue, eQueue).credited, 1, 'now the skill counts as one correct answer');

  // Wrong answers on early steps are recovered the same way; the lesson still reaches 20 credits.
  e = fresh();
  const r2 = play(e, { lessonId: 'maths-fractions-gcse' }, NOW, { wrongKeys: ['s0', 's1', 's2'] });
  assert.ok(r2.record && r2.record.completed);
  assert.equal(r2.record.mastery.queuePending, 0);
  assert.ok(r2.record.mastery.credited >= 20);
  assert.ok(r2.record.attempts.filter(function (a) { return !a.correct; }).length >= 3);

  // A wrong final check is answered right twice more on the same skill and then counts.
  e = fresh();
  const r3 = play(e, { lessonId: 'spanish-course-a07-regular-present-subjunctive-ar' }, NOW, { wrongKeys: ['f0'] });
  assert.ok(r3.record && r3.record.completed);
  assert.equal(r3.record.totalQuestions, 20, 'the recovered final skill counts as the 20th correct answer');
  assert.equal(r3.record.mastery.credited, 20);
  assert.equal(r3.record.mastery.met, true);
  assert.equal(r3.record.mastery.queuePending, 0);

  // If a final check is still wrong after all tries, new questions on that skill are added until mastery.
  e = fresh();
  const r4 = play(e, { lessonId: 'spanish-course-a11-es-importante-que-volunteering' }, NOW, { wrongAlwaysKeys: ['f0'] });
  assert.ok(r4.record && r4.record.completed);
  assert.ok(r4.seenExt.length >= 3, 'extension questions exist after an unresolved wrong final check');
  assert.ok(r4.seenExt.some(function (q) { return q.prompt !== e.getLessonById('spanish-course-a11-es-importante-que-volunteering').finalCheck.prompt || q.type !== e.getLessonById('spanish-course-a11-es-importante-que-volunteering').finalCheck.type; }), 'extension differs from the original final question');
  assert.ok(r4.seenExt.every(function (q) { return q.prompt && q.why && q.reteach; }), 'extension questions have feedback');
  assert.ok(r4.record.mastery.credited >= 20);
  assert.equal(r4.record.mastery.queuePending, 0);
  assert.equal(r4.record.mastery.met, true);

  // A 10-question maths/FSMQ lesson also needs 20 correct answers, using new questions to get there.
  e = fresh();
  const r5 = play(e, { lessonId: 'fsmq-algebra-notation' }, NOW, {});
  assert.ok(r5.record && r5.record.completed);
  assert.ok(r5.record.mastery.credited >= 20);
  assert.ok(r5.record.totalQuestions >= 20);
  assert.equal(r5.record.mastery.met, true);
});

test('the Spanish course has at least 50 lessons from the school sheets, each with 20 questions to mastery', () => {
  assert.ok(SpanishCourse.length >= 50, 'expected at least 50 Spanish lessons, got ' + SpanishCourse.length);
  assert.equal(SpanishCourse.length, 60);
  const ids = new Set();
  for (const raw of SpanishCourse) {
    assert.ok(raw.id && raw.id.indexOf('spanish-course-') === 0 && !ids.has(raw.id), 'unique Spanish course id: ' + raw.id);
    ids.add(raw.id);
    assert.equal(raw.subject, 'Spanish');
    assert.equal(raw.category, 'spanish');
    assert.equal(raw.level, 'GCSE');
    assert.ok(raw.title && raw.topicKey && raw.keywords.length >= 3 && raw.summary, raw.id + ' needs title, topic, keywords and summary');
    assert.ok(raw.minQuestions === 20 && raw.drill === true, raw.id + ' needs 20 questions to mastery');
    assert.equal(raw.steps.length, 19, raw.id + ' should have 19 teaching steps');
    assert.ok(raw.finalCheck && raw.finalCheck.prompt, raw.id + ' needs a final check');
    assert.ok(raw.estimatedMin >= 20 && raw.estimatedMin <= 30, raw.id + ' expected time 20 to 30 minutes');
    const qs = raw.steps.map(function (s) { return s.question; }).concat([raw.finalCheck]);
    assert.equal(qs.length, 20, raw.id + ' total questions');
    assert.ok(new Set(qs.map(function (q) { return q.type; })).size >= 3, raw.id + ' should mix at least 3 question types');
    assert.ok(raw.steps.every(function (s) { return s.title && s.teach.length > 30 && s.example.length > 10; }), raw.id + ' needs teaching and examples');
    assert.ok(qs.slice(-3).every(function (q) { return q.hard === true; }), raw.id + ' last 3 harder');
    for (const q of qs) {
      assert.ok(q.prompt && q.why && q.reteach, raw.id + ' question needs prompt, why and reteach');
      const shown = Lesson.displayAnswer(Lesson.normalizeQuestion(q));
      assert.equal(Lesson.markAnswer(q, shown).correct, true, raw.id + ' marks its own answer');
      assert.equal(Lesson.markAnswer(q, wrongFor(Lesson.normalizeQuestion(q))).correct, false, raw.id + ' rejects a wrong answer');
    }
  }
  const allText = JSON.stringify(SpanishCourse);
  for (const phrase of ['participar', 'aprender', 'descubrir', 'stem-changing', 'opinions', 'subjunctive', 'contaminar', 'proteger', 'consumir', 'Es importante', 'Es necesario', 'Es esencial', 'Es terrible', 'proyectos voluntarios', 'descubran el mundo profesional', 'conozcan', 'hagan trabajo voluntario', 'para desarrollar el currículo', 'para acostumbrarse al mundo laboral', 'para conocer a amigos nuevos', 'Christmas Holiday Revision', 'listening', 'reading', '130', '150', 'festivals', 'traditions', 'last Christmas', 'festival in Spain', 'WOW phrases', 'house and home', 'daily routines', 'role models', 'family and friends', 'childhood', 'environmental issues', 'weather', 'travel', 'special occasions', 'hobbies', 'shopping', 'health', 'food and drink', 'future plans', 'time expressions']) {
    assert.ok(allText.toLowerCase().indexOf(phrase.toLowerCase()) >= 0, 'Spanish course should cover: ' + phrase);
  }
  // Run a sample of course lessons end to end at exactly 20 questions to mastery.
  const e = fresh();
  let t = NOW;
  for (const id of ['spanish-course-a01-present-ar-participar', 'spanish-course-a07-regular-present-subjunctive-ar', 'spanish-course-b04-writing-article-traditions-festivals', 'spanish-course-theme-house-home-1', 'spanish-course-theme-time-expressions-2']) {
    const r = play(e, { lessonId: id }, t, {});
    t = r.time + 1000;
    assert.ok(r.record && r.record.completed, id + ' should complete');
    assert.equal(r.record.questionsCompleted, 20, id + ' should complete 20 questions');
    assert.equal(r.record.totalQuestions, 20, id + ' total questions');
    assert.equal(r.record.firstTryCorrect, 20, id + ' all right first try');
    assert.equal(r.record.mastery.met, true, id + ' mastery');
    assert.equal(r.record.mastery.percent, 100, id + ' mastery percent');
  }
});

test('lesson progress shows Question X of Y and the expected 20 to 30 minutes, including on later and whiteboard questions', () => {
  const e = fresh();
  e.startLesson({ lessonId: 'spanish-course-a14-mosaic-sentence-building' }, NOW);
  let v = e.lessonView(NOW);
  assert.equal(v.questionNumber, 1);
  assert.equal(v.questionTotal, 20);
  assert.equal(v.totalSteps, 20);
  assert.equal(v.questionNumber, v.stepNumber);
  assert.match(v.expectedLabel, /20–30 min expected/);
  assert.ok(v.expectedMin >= 20 && v.expectedMin <= 30);
  assert.equal(v.minQuestions, 20);
  const meta1 = e.whiteboardQuestionMeta();
  assert.match(meta1.stepLabel, /Question 1 of 20/);
  e.advanceLesson(NOW + 1000);
  const q1 = Lesson.currentQuestion(e.state.activeSession.lesson, e.getLessonById('spanish-course-a14-mosaic-sentence-building'));
  e.submitLessonAnswer(Lesson.displayAnswer(q1), NOW + 2000);
  e.advanceLesson(NOW + 3000);
  v = e.lessonView(NOW + 3000);
  assert.equal(v.stage, 'question', 'a right first-try answer skips ahead to the next question');
  assert.equal(v.questionNumber, 2, 'progress moved to Question 2');
  assert.equal(v.questionTotal, 20);
  const meta2 = e.whiteboardQuestionMeta();
  assert.match(meta2.stepLabel, /Question 2 of 20/);
  assert.notEqual(meta2.questionRef, meta1.questionRef, 'whiteboard gets the current question metadata');
});
