'use strict';
/*
 * Round 14: Quizlet Spanish vocabulary decks inside the existing Spanish course.
 * Checks exact deck data, full term counts, 20-question mixed recall sessions,
 * fill-the-gap, wrong-answer mastery cycles, spaced retrieval across sessions and
 * planner blocks before the Spanish trial (Tue 12 Jan 2027 09:00).
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Engine = require('../../src/core/engine');
const Lesson = require('../../src/core/lesson');
const Planner = require('../../src/core/planner');
const decks = require('../../src/core/lessons/spanish-vocab-data');
const lessons = require('../../src/core/lessons/spanish-vocab-course');

const NOW = new Date(2026, 11, 19, 9, 0, 0).getTime();
const DAY = 86400000;
function freshEngine() {
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  return e;
}
function play(e, lessonId, startAt, opts) {
  const o = opts || {};
  let t = startAt || NOW;
  const tick = () => { t += 1000; return t; };
  const wrongKeys = new Set(o.wrongKeys || []);
  const firstDone = new Set();
  const prompts = [];
  e.startLesson({ lessonId: lessonId }, tick());
  const base = e.state.activeSession.lesson;
  base.deckBaseSteps.forEach(function (st) { prompts.push(st.question); });
  prompts.push(base.finalQuestion);
  let guard = 0;
  while (e.state.activeSession && e.state.activeSession.lesson.stage !== 'done' && guard++ < 4000) {
    const l = e.getLessonById(lessonId);
    const s = e.state.activeSession.lesson;
    if (s.stage === 'teach' || s.stage === 'recap') { e.advanceLesson(tick()); continue; }
    if (s.stage === 'question' || s.stage === 'final') {
      const q = s.retry && s.retry.question ? s.retry.question : Lesson.currentQuestion(s, l);
      assert.ok(q, 'a question must exist at stage ' + s.stage);
      const key = s.stage === 'final' ? 'f' + (s.cycle || 0) : 's' + s.stepIndex;
      let answer = Lesson.displayAnswer(q);
      if (!s.retry && s.tries === 0 && !firstDone.has(key)) {
        firstDone.add(key);
        if (wrongKeys.has(key)) answer = q.type === 'choice' ? 'zzz wrong' : 'zzz completely wrong';
      }
      e.submitLessonAnswer(answer, tick());
      continue;
    }
    if (s.stage === 'feedback' || s.stage === 'finalFeedback') { e.advanceLesson(tick()); continue; }
    throw new Error('unexpected lesson stage ' + s.stage);
  }
  const session = e.state.activeSession && e.state.activeSession.lesson;
  assert.equal(session && session.stage, 'done', 'lesson should reach mastery done stage');
  const record = e.finishLesson(tick());
  return { record: record, prompts: prompts, session: session };
}

test('Spanish vocab decks: one lesson per Quizlet set with exact full term counts', function () {
  assert.ok(Array.isArray(decks) && decks.length >= 15, 'at least 15 Quizlet decks loaded');
  assert.equal(lessons.length, decks.length, 'one course lesson per deck');
  const byId = {};
  decks.forEach(function (d) {
    assert.ok(!byId[d.quizletId], 'unique Quizlet id ' + d.quizletId);
    byId[d.quizletId] = d;
    assert.ok(d.title && d.quizletUrl.indexOf(d.quizletId) >= 0, 'named like the set and links to Quizlet');
    assert.ok(Array.isArray(d.terms) && d.terms.length > 0, 'deck has terms');
    d.terms.forEach(function (t) {
      assert.equal(t.length, 2);
      assert.equal(typeof t[0], 'string');
      assert.equal(typeof t[1], 'string');
    });
  });
  assert.equal(byId['1218194074'].terms.length, 1721, 'minimum core vocabulary set');
  assert.equal(byId['1218194074'].title, 'Edexcel IGCSE Spanish (9-1) Minimum Core Vocabulary');
  assert.equal(byId['569789605'].terms.length, 98, 'Environment set');
  assert.equal(byId['1218194358'].terms.length, 65, 'WOW phrases set');
  assert.equal(byId['1218194786'].terms.length, 36, 'Time expressions set');
  assert.equal(byId['1218191887'].terms.length, 23, 'Childhood set');
  assert.equal(byId['1218193883'].terms.length, 155, 'Food & Drink set');
  assert.equal(byId['1216338512'].terms.length, 117, 'School Life & Routine set');
  assert.equal(byId['1216338873'].terms.length, 26, 'Future Plans set');
  const text = JSON.stringify(byId['1218194074'].terms);
  [['actividades (f)', 'activities'], ['habitación con dos camas individuales (f)', 'twin-bedded room'], ['hacer las maletas (v)', 'to pack']].forEach(function (pair) {
    assert.ok(byId['1218194074'].terms.some(function (t) { return t[0] === pair[0] && t[1] === pair[1]; }), 'exact core term present: ' + pair[0]);
  });
  // Unclear core rows are kept exactly and flagged rather than guessed.
  const unclear = decks.reduce(function (arr, d) { d.terms.forEach(function (t) { if (!t[0].trim() || !t[1].trim()) arr.push({ deck: d.key, es: t[0], en: t[1] }); }); return arr; }, []);
  assert.equal(unclear.length, 4, 'four incomplete core rows flagged');
  unclear.forEach(function (u) { assert.equal(u.deck, 'core'); });
  assert.equal(byId['1218194074'].terms.filter(function (t) { return !t[1].trim(); })[0][0], 'inversión (f) - investment');
  // Duplicate pairs are kept (all terms included) but flagged for the report.
  function dupCount(d) { const seen = {}; let n = 0; d.terms.forEach(function (t) { const k = t[0] + '||' + t[1]; if (seen[k]) n++; else seen[k] = true; }); return n; }
  assert.equal(dupCount(byId['1218194074']), 110, 'core duplicate pairs flagged');
  assert.equal(dupCount(byId['569789605']), 5, 'environment duplicate pairs flagged');
  lessons.forEach(function (l) {
    assert.match(l.id, /^spanish-vocab-/);
    assert.equal(l.subject, 'Spanish');
    assert.equal(l.category, 'spanish');
    assert.equal(l.level, 'GCSE');
    assert.equal(l.minQuestions, 20);
    assert.equal(l.vocabCourse, true);
    assert.equal(l.deckTermCount, l.vocabDeck.terms.length);
  });
  assert.ok(lessons.some(function (l) { return l.id === 'spanish-vocab-core' && l.deckTermCount === 1721; }));
});

test('Spanish vocab decks: every preview question marks its own answer and includes explain, worked example and mixed types', function () {
  let fill = 0, esEn = 0, enEs = 0, choice = 0, typed = 0;
  lessons.forEach(function (raw) {
    const clean = Lesson.cleanLesson(raw, { source: 'builtin' });
    assert.ok(clean.vocabDeck, 'cleanLesson keeps the deck');
    assert.equal(clean.steps.length, 19);
    const qs = clean.steps.map(function (s) { return s.question; }).concat([clean.finalCheck]);
    assert.equal(qs.length, 20);
    qs.forEach(function (q) {
      assert.ok(Lesson.markAnswer(q, Lesson.displayAnswer(q)).correct, raw.id + ' marks its own answer: ' + q.prompt);
      if (q.type === 'choice') { choice++; assert.equal(q.options.length, 4); assert.equal(new Set(q.options).size, 4); }
      if (q.type === 'typed') typed++;
      if (/Fill the gap/i.test(q.prompt)) { fill++; assert.match(q.prompt, /_____/); }
      if (/mean in English|English meaning/i.test(q.prompt)) esEn++;
      if (/Spanish phrase means|Write the Spanish/i.test(q.prompt)) enEs++;
      assert.ok(q.why.length > 10 && q.reteach.length > 10);
    });
    clean.steps.forEach(function (st) {
      assert.ok(st.teach && st.teach.length >= 40, 'explanation');
      assert.ok(st.example && st.example.indexOf(' — ') > 0, 'worked Spanish sentence and its English');
    });
    assert.ok(qs.some(function (q) { return /Fill the gap/i.test(q.prompt); }), raw.id + ' has fill-the-gap');
  });
  assert.ok(fill >= lessons.length * 3, 'three fill-gap questions per session');
  assert.ok(esEn >= lessons.length * 8 && enEs >= lessons.length * 9, 'both translation directions mixed');
  assert.ok(choice >= lessons.length * 10 && typed >= lessons.length * 9, 'choice and typed questions mixed');
});

test('Spanish vocab decks: engine runs 20-question sessions, returns wrong answers to mastery and saves spaced retrieval', function () {
  const e = freshEngine();
  const first = play(e, 'spanish-vocab-core', NOW, { wrongKeys: ['s0', 's1', 'f0'] });
  const baseQs = first.prompts;
  assert.equal(baseQs.length, 20, '20 questions in the session');
  assert.ok(baseQs.some(function (q) { return /Fill the gap/i.test(q.prompt); }), 'fill the gap in live session');
  assert.ok(first.session.questionLog.length >= 20, '20 credited questions in the mastery session');
  assert.ok(first.session.questionLog.some(function (x) { return !x.correct; }), 'wrong answers logged');
  assert.equal(first.record.mastery.met, true, 'mastery met after queued skills were recovered');
  assert.ok(first.record.mastery.credited >= 20);
  assert.equal(first.record.mastery.queuePending, 0);
  const prog = e.state.vocabProgress['spanish-vocab-core'];
  assert.ok(prog && prog.sessions === 1, 'deck progress saved');
  assert.ok(Object.keys(prog.terms).length >= 20, 'selected terms saved');
  const wrongTerm = prog.terms[0];
  assert.equal(wrongTerm.wrong, 1, 'first wrong term recorded weak');
  assert.equal(wrongTerm.level, 0, 'wrong term resets interval');
  assert.ok(wrongTerm.dueAt > NOW && wrongTerm.dueAt <= NOW + DAY + 300000, 'wrong term due next day');

  // Next session: up to 10 due words come first, then new words from the same deck.
  const second = play(e, 'spanish-vocab-core', NOW + 2 * DAY, {});
  assert.equal(second.prompts.length, 20);
  const firstEs = first.prompts.map(function (q) { return q.prompt; });
  const newCount = second.prompts.filter(function (q) { return firstEs.indexOf(q.prompt) < 0; }).length;
  assert.ok(newCount >= 8, 'next session mixes due retrieval with new words, got ' + newCount);
  assert.equal(e.state.vocabProgress['spanish-vocab-core'].sessions, 2);
  assert.ok(Object.keys(e.state.vocabProgress['spanish-vocab-core'].terms).length >= 28, 'new terms added to progress');

  // Saved progress migrates with the state and survives a new engine instance.
  const migrated = Engine.migrate(JSON.parse(JSON.stringify(e.state)), NOW + 3 * DAY);
  assert.ok(migrated.vocabProgress['spanish-vocab-core'].sessions === 2, 'vocab progress survives save/migrate');
});

test('Spanish vocab decks stay in the Spanish course and plan vocab blocks before the 12 Jan 2027 trial', function () {
  assert.equal(Planner.WEIGHTS.spanish, 13, 'Spanish weight unchanged');
  const sum = Object.keys(Planner.WEIGHTS).reduce(function (n, k) { return n + Planner.WEIGHTS[k]; }, 0);
  assert.equal(sum, 100, 'planner weights still sum to 100');
  const existing = ['sp-listening', 'sp-reading', 'sp-writing', 'sp-grammar-tenses', 'sp-grammar-connectives', 'sp-vocab', 'sp-subjunctive'];
  existing.forEach(function (id) { assert.ok(Planner.CHECKLISTS.spanish.some(function (t) { return t.id === id; }), 'existing Spanish topic kept: ' + id); });
  const vocabTopics = Planner.CHECKLISTS.spanish.filter(function (t) { return /^sp-vocab-/.test(t.id); });
  assert.equal(vocabTopics.length, lessons.length, 'one planner topic per vocabulary deck');
  const examAt = new Date(2027, 0, 12, 9, 0, 0).getTime();
  const plan = Planner.buildPlan({ now: new Date(2026, 11, 19, 0, 0).getTime() });
  vocabTopics.forEach(function (t) {
    assert.ok(Planner.validLesson(t.lessonId), 'planner topic has a real deck lesson: ' + t.id);
    const blocks = plan.blocks.filter(function (b) { return b.topicId === t.id; });
    assert.ok(blocks.length >= 1, 'vocabulary topic scheduled: ' + t.id);
    assert.ok(blocks.some(function (b) { return b.start < examAt; }), 'scheduled before the Spanish trial: ' + t.id);
    assert.equal(blocks[0].subject, 'spanish');
    assert.equal(blocks[0].resource.lessonId, t.lessonId);
  });
  const deckLessons = lessons.filter(function (l) { return /^spanish-vocab-/.test(l.id); });
  assert.equal(deckLessons.length, lessons.length);
  const coreCls = Planner.classifyLesson(lessons.find(function (l) { return l.id === 'spanish-vocab-core'; }));
  assert.equal(coreCls.subject, 'spanish');
  assert.equal(coreCls.topicId, 'sp-vocab-core');
  const existingStill = Planner.classifyLesson(require('../../src/core/lessons/spanish-course').find(function (l) { return l.id === 'spanish-course-theme-house-home-1'; }));
  assert.equal(existingStill.subject, 'spanish');
});
