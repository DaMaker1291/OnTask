const PP = require('./past-paper-helpers');
'use strict';
/*
 * Round 7/8/15/29 olympiad tests: syllabus structure, all 210 olympiad lessons parse,
 * mark correctly and run end to end in the engine, plus IMO/IChO generators.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Engine = require('../../src/core/engine');
const Lesson = require('../../src/core/lesson');
const Bank = require('../../src/core/lesson-bank');
const O = require('../../src/core/olympiad');
const Gen = require('../../src/core/olympiad-gen');
const LessonGen = require('../../src/core/lesson-gen');

const NOW = new Date(2026, 11, 17, 9, 0, 0).getTime();
function fresh() {
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  return e;
}
function wrongAnswerFor(q) {
  q = Lesson.normalizeQuestion(q);
  if (q.type === 'choice') return 'zzz wrong choice';
  if (q.type === 'numeric') { const a = Number.isFinite(q.answer) ? q.answer : 0; const tol = Number(q.tolerance) || 0; return String(Math.abs(a) > 1e6 ? a * 1.5 + 12345 : a + Math.max(987654, tol * 10 + 1)); }
  if (q.type === 'typed') return 'zzz completely wrong';
  return 'idk';
}
function playLesson(e, lesson, startAt) {
  const times = { t: startAt || NOW };
  const tick = () => { times.t += 1000; return times.t; };
  e.startLesson({ lessonId: lesson.id }, tick());
  let guard = 0;
  while (e.state.activeSession && e.state.activeSession.mode === 'lesson' && guard++ < 500) {
    const s = e.state.activeSession.lesson;
    if (s.stage === 'done') break;
    if (s.stage === 'teach' || s.stage === 'recap') e.advanceLesson(tick());
    else if (s.stage === 'question' || s.stage === 'final') {
      const q = Lesson.currentQuestion(s, e.getLessonById(lesson.id));
      e.submitLessonAnswer(Lesson.displayAnswer(q), tick());
    } else if (s.stage === 'feedback' || s.stage === 'finalFeedback') e.advanceLesson(tick());
    else if (s.stage === 'pastpaper') PP.playPastPaper(e, lesson.id, tick);
    else break;
  }
  return e.finishLesson(tick());
}

const ALL = Bank.allLessons().map(raw => Lesson.cleanLesson(raw, { source: 'builtin' }));
const OLY = ALL.filter(l => l.track);

test('olympiad bank has 210 lessons across four tracks: IMO 58, IChO 86, BIO 42, BBO 24', () => {
  const TRACK_COUNTS = { imo: 58, icho: 86, bio: 42, bbo: 24 };
  assert.equal(O.TRACKS.length, 4);
  assert.equal(OLY.length, 210, 'expected 210 olympiad lessons, got ' + OLY.length);
  const ids = new Set(ALL.map(l => l.id));
  for (const t of O.TRACKS) {
    assert.equal(O.lessonCount(t.id), TRACK_COUNTS[t.id], t.id + ' lesson count');
    const trackLessons = OLY.filter(l => l.track === t.id);
    assert.equal(trackLessons.length, TRACK_COUNTS[t.id], t.id + ' lessons');
    if (t.id !== 'bbo') assert.equal(O.hardIds(t.id).length, 6, t.id + ' needs one hard set per unit');
    else assert.equal(O.hardIds(t.id).length, 0, 'BBO has no hard sets');
    const seen = new Set();
    t.units.forEach((u, ui) => {
      assert.equal(u.order, ui + 1, u.id + ' order');
      assert.equal(u.track, t.id);
      assert.ok(u.topics.length >= 4, u.id + ' needs at least 4 topics');
      assert.ok(Array.isArray(u.prereq), u.id + ' prereq list');
      u.prereq.forEach(p => assert.ok(t.units.some(x => x.id === p), u.id + ' has unknown prereq ' + p));
      if (u.hard) {
        assert.ok(ids.has(u.hard), 'hard set missing from bank: ' + u.hard);
        const hl = OLY.find(x => x.id === u.hard);
        assert.ok(hl, 'hard set lesson missing: ' + u.hard);
        assert.equal(hl.track, t.id, u.hard + ' track');
        assert.equal(hl.unit, u.id, u.hard + ' unit');
        assert.equal(hl.unitTitle, u.title, u.hard + ' unitTitle');
        assert.ok(hl.glossary.length >= 3 && hl.steps.length >= 2 && hl.finalCheck, u.hard + ' shape');
        assert.ok(!seen.has(u.hard), 'duplicate hard set ' + u.hard);
        seen.add(u.hard);
      }
      u.topics.forEach(id => {
        assert.ok(ids.has(id), 'syllabus topic missing from bank: ' + id);
        assert.ok(!seen.has(id), 'duplicate topic ' + id);
        seen.add(id);
        const l = OLY.find(x => x.id === id);
        assert.ok(l, 'olympiad lesson missing: ' + id);
        assert.equal(l.track, t.id, id + ' track');
        assert.equal(l.unit, u.id, id + ' unit');
        assert.equal(l.unitTitle, u.title, id + ' unitTitle');
        assert.equal(l.level, 'A', id + ' level');
        assert.ok(l.glossary.length >= 3, id + ' needs a glossary');
        assert.ok(l.summary && l.keywords.length, id + ' needs summary and keywords');
        if (l.proofTrack) {
          const extraProof = /^imo-sl-extra-/.test(l.id);
          assert.equal(l.minQuestions, extraProof ? 3 : 4, id + ' proof lesson question count');
          assert.equal(l.steps.length, extraProof ? 2 : 3, id + ' proof lesson steps');
          assert.ok(l.estimatedMin >= 45 && l.estimatedMin <= 120, id + ' proof lesson time');
        } else if (l.sourceOnly) {
          assert.equal(l.minQuestions, l.steps.length + 1, id + ' source-only lesson equals its real question count');
          assert.ok(l.minQuestions >= 3 && l.minQuestions <= 6, id + ' real sourced question count');
          assert.ok(l.estimatedMin >= 20 && l.estimatedMin <= 30, id + ' real sourced lesson time');
        } else {
          assert.ok(l.steps.length >= 2 && l.steps.length + 1 >= l.minQuestions && l.minQuestions >= 12, id + ' full-session step count');
        }
        for (const s of l.steps) {
          assert.ok(s.title && s.teach.length > 40 && s.example.length > 10, id + ' step content');
          assert.ok(s.question && s.question.prompt && s.question.why && s.question.reteach, id + ' question fields');
        }
        assert.ok(l.finalCheck && l.finalCheck.prompt, id + ' final check');
        assert.ok(l.recap && l.recap.points.length >= 2, id + ' recap');
      });
    });
    assert.equal(seen.size, TRACK_COUNTS[t.id]);
  }
  assert.equal(O.allTopicIds().length, 192);
  for (const id of O.allTopicIds()) assert.ok(ids.has(id), 'topic id not in bank: ' + id);
});

test('every olympiad lesson marks displayed answers correct and rejects wrong answers', () => {
  assert.equal(OLY.length, 210);
  for (const l of OLY) {
    const qs = l.steps.map(s => s.question).concat([l.finalCheck]);
    for (const q of qs) {
      const shown = Lesson.displayAnswer(q);
      assert.ok(shown && String(shown).trim(), l.id + ' needs a display answer');
      const right = Lesson.markAnswer(q, shown);
      assert.equal(right.correct, true, l.id + ' should mark "' + shown + '" correct');
      const wrong = Lesson.markAnswer(q, wrongAnswerFor(q));
      assert.equal(wrong.correct, false, l.id + ' should reject a wrong answer');
    }
  }
});

test('every olympiad lesson runs end to end in the engine and records its track', () => {
  const e = fresh();
  let t = NOW;
  for (const l of OLY) {
    t += 1000;
    const rec = playLesson(e, l, t);
    t += 1000;
    assert.equal(rec.completed, true, l.id + ' should complete');
    assert.equal(rec.lessonId, l.id);
    assert.equal(rec.track, l.track, l.id + ' history should keep track');
    assert.equal(rec.firstTryCorrect, rec.totalQuestions, l.id + ' should be right first try');
    assert.equal(e.state.activeSession, null);
  }
  assert.equal(e.state.lessonSessions.length, 210);
  const derived = e.derive(t + 1000);
  const dOly = derived.lessons.filter(l => l.track);
  assert.equal(dOly.length, 210);
  assert.ok(dOly.every(l => l.track && l.unit && l.unitTitle && l.glossary.length >= 3));
  assert.equal(e.state.lessonSessions.filter(r => r.track === 'imo').length, 58);
  assert.equal(e.state.lessonSessions.filter(r => r.track === 'icho').length, 86);
  assert.equal(e.state.lessonSessions.filter(r => r.track === 'bio').length, 42);
  assert.equal(e.state.lessonSessions.filter(r => r.track === 'bbo').length, 24);
  assert.equal(derived.lessonHistory.length, 40, 'derived history keeps the latest 40 records');
  assert.equal(derived.lessonProgress.imo.length, 58, 'hub progress must keep all 58 IMO lessons beyond the 40-record history slice');
  assert.equal(derived.lessonProgress.icho.length, 86);
  assert.equal(derived.lessonProgress.bio.length, 42);
  assert.equal(derived.lessonProgress.bbo.length, 24);
});

test('olympiad lesson view and lock keep track, unit and glossary', () => {
  const e = fresh();
  e.startLesson({ lessonId: 'imo-nt-modular' }, NOW);
  const v = e.lessonView();
  assert.equal(v.track, 'imo');
  assert.equal(v.unit, 'imo-number-theory');
  assert.equal(v.unitTitle, 'Number theory');
  assert.ok(v.glossary.length >= 3);
  assert.equal(e.getLessonById('imo-nt-modular').track, 'imo');
  e.endLessonEarly(NOW + 1000);
});

test('IMO and IChO generators produce valid marked lessons with units, tolerance and fresh numbers', () => {
  assert.ok(Gen.IMO_FAMILIES.length >= 6, 'need at least 6 IMO families');
  assert.ok(Gen.ICHO_FAMILIES.length >= 6, 'need at least 6 IChO families');
  for (const track of ['imo', 'icho']) {
    for (const f of Gen.familiesFor(track)) {
      const seen = new Set();
      for (const seed of [1, 2, 7, 42, 99]) {
        const raw = Gen.generate(track, f.key, { seed: seed, topicLabel: f.title });
        const l = Lesson.cleanLesson(raw, { source: 'generated' });
        assert.equal(l.track, track, f.key + ' track');
        assert.equal(l.source, 'generated');
        assert.equal(l.level, 'A');
        assert.ok(l.generator.startsWith('olympiad-' + track + ':'), f.key + ' generator');
        assert.ok(l.accuracyNote && /Generated olympiad-style practice/.test(l.accuracyNote), f.key + ' accuracy note');
        assert.ok(l.steps.length >= 2, f.key + ' steps');
        assert.ok(l.finalCheck, f.key + ' final');
        const originalQs = l.steps.filter(s => !s.practice).map(s => s.question).concat([l.finalCheck]);
        const qs = l.steps.map(s => s.question).concat([l.finalCheck]);
        for (const q of originalQs) {
          assert.equal(q.type, 'numeric', f.key + ' should use numeric checks');
          assert.ok(Number.isFinite(q.answer), f.key + ' numeric answer');
          assert.ok(q.why && q.reteach && q.hint, f.key + ' needs why, reteach and hint');
          const shown = Lesson.displayAnswer(q);
          assert.equal(Lesson.markAnswer(q, shown).correct, true, f.key + ' seed ' + seed + ' marks ' + shown);
          assert.equal(Lesson.markAnswer(q, wrongAnswerFor(q)).correct, false, f.key + ' rejects wrong');
          if (q.type === 'numeric') seen.add(String(q.answer));
        }
        for (const q of qs) assert.equal(Lesson.markAnswer(q, Lesson.displayAnswer(q)).correct, true, f.key + ' practice answers mark correctly');
        if (track === 'icho' && f.key !== 'buffer-ph') assert.ok(qs.some(q => q.unit && q.unit.length), f.key + ' needs a unit');
      }
      assert.ok(seen.size >= 2, f.key + ' should vary with the seed');
    }
  }
});

test('lesson generator detects IMO and IChO queries and engine runs generated olympiad practice', () => {
  const imoPlan = LessonGen.plan('IMO modular arithmetic', 'A');
  assert.equal(imoPlan.kind, 'olympiad');
  assert.equal(imoPlan.subjectKey, 'maths');
  assert.match(imoPlan.generator, /^olympiad-imo:/);
  const ichoPlan = LessonGen.plan('IChO titration', 'A');
  assert.equal(ichoPlan.kind, 'olympiad');
  assert.equal(ichoPlan.subjectKey, 'chemistry');
  assert.match(ichoPlan.generator, /^olympiad-icho:/);
  const e = fresh();
  e.startLesson({ topic: 'IMO AM-GM', level: 'A', generate: true, seed: 5 }, NOW);
  const v = e.lessonView();
  assert.equal(v.track, 'imo');
  assert.equal(v.source, 'generated');
  assert.match(v.title, /IMO practice/);
  const lesson = e.getLessonById(v.lessonId);
  assert.equal(lesson.track, 'imo');
  e.endLessonEarly(NOW + 1000);
  e.startLesson({ topic: 'IChO buffer pH', level: 'A', generate: true, seed: 5 }, NOW + 2000);
  const v2 = e.lessonView();
  assert.equal(v2.track, 'icho');
  assert.equal(v2.source, 'generated');
  e.endLessonEarly(NOW + 3000);
});
