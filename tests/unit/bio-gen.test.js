const PP = require('./past-paper-helpers');
'use strict';
/*
 * Round 8 BIO generator tests: all six procedural families (number bases,
 * modular arithmetic, greedy intervals, graph BFS, binary and big integers,
 * complexity estimation) generate marked lessons, plus lesson search routing.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Engine = require('../../src/core/engine');
const Lesson = require('../../src/core/lesson');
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
  if (q.type === 'numeric') { const a = Number.isFinite(q.answer) ? q.answer : 0; const tol = Number(q.tolerance) || 0; return String(a + Math.max(987654, tol * 10 + 1)); }
  if (q.type === 'typed') return 'zzz definitely wrong';
  return 'nothing relevant here';
}

const EXPECTED = {
  'number-bases': /base|binary|hexadecimal/i,
  'modular-power': /mod|power|exponent/i,
  'greedy-intervals': /interval|greedy|schedul/i,
  'graph-bfs': /graph|bfs|tree/i,
  'binary-bigint': /big integer|binary|carry|bit/i,
  'complexity-growth': /complexity|big-o|operations|grow/i
};

test('BIO generator exposes all six procedural families with the required topics', () => {
  const keys = Gen.BIO_FAMILIES.map(f => f.key);
  assert.deepEqual(keys.slice().sort(), Object.keys(EXPECTED).sort());
  assert.equal(Gen.familiesFor('bio').length, 6);
  assert.ok(Gen.allFamilies().some(f => f.key === 'number-bases'), 'allFamilies includes BIO');
  for (const f of Gen.BIO_FAMILIES) {
    assert.ok(f.title && f.build && f.keywords.length >= 3, f.key + ' family shape');
    assert.match(f.keywords.join(' '), EXPECTED[f.key], f.key + ' keywords describe its topic');
  }
});

test('each BIO family generates fresh marked lessons across seeds', () => {
  for (const f of Gen.BIO_FAMILIES) {
    const prompts = new Set();
    for (const seed of [1, 2, 7, 42, 99, 2027]) {
      const raw = Gen.generate('bio', f.key, { seed: seed, topicLabel: f.title });
      prompts.add(raw.steps[0].question.prompt);
      const l = Lesson.cleanLesson(raw, { source: 'generated' });
      assert.equal(l.track, 'bio', f.key + ' track');
      assert.equal(l.source, 'generated');
      assert.equal(l.level, 'A');
      assert.equal(l.subject, 'Computer Science');
      assert.ok(l.generator.startsWith('olympiad-bio:'), f.key + ' generator label');
      assert.ok(l.accuracyNote && /Generated olympiad-style practice/.test(l.accuracyNote), f.key + ' accuracy note');
      assert.match(l.title, /^BIO practice:/, f.key + ' title');
      assert.ok(l.keywords.includes('bio') && l.keywords.includes('olympiad'), f.key + ' keywords');
      assert.ok(l.glossary.length >= 2, f.key + ' glossary');
      assert.ok(l.steps.length >= 2 && l.steps.length + 1 >= l.minQuestions && l.minQuestions >= 12, f.key + ' full-session steps');
      assert.ok(l.recap.points.length >= 2, f.key + ' recap');
      for (const s of l.steps) {
        assert.ok(s.title && s.teach.length > 30 && s.example.length > 5, f.key + ' step content');
        assert.ok(s.question && s.question.prompt && s.question.why && s.question.reteach, f.key + ' question fields');
      }
      const qs = l.steps.map(s => s.question).concat([l.finalCheck]);
      for (const q of qs) {
        const shown = Lesson.displayAnswer(q);
        assert.ok(shown && String(shown).trim(), f.key + ' display answer');
        assert.equal(Lesson.markAnswer(q, shown).correct, true, f.key + ' marks its own answer "' + shown + '"');
        assert.equal(Lesson.markAnswer(q, wrongAnswerFor(q)).correct, false, f.key + ' rejects a wrong answer');
      }
    }
    assert.ok(prompts.size >= 2, f.key + ' should vary questions across seeds');
  }
});

test('BIO generated lessons run end to end in the engine for every family', () => {
  const e = fresh();
  let t = NOW;
  // Generate and play one lesson through the public LessonGen.plan route per family.
  const route = {
    'number-bases': 'BIO number bases', 'modular-power': 'BIO modular arithmetic', 'greedy-intervals': 'BIO greedy intervals',
    'graph-bfs': 'BIO graph BFS', 'binary-bigint': 'BIO big integers', 'complexity-growth': 'BIO complexity estimation'
  };
  for (const f of Gen.BIO_FAMILIES) {
    const plan = LessonGen.plan(route[f.key]);
    assert.equal(plan.ok, true, route[f.key] + ' should plan');
    assert.equal(plan.generator, 'olympiad-bio:' + f.key, route[f.key] + ' selects ' + f.key);
    t += 1000;
    e.startLesson({ topic: route[f.key], level: 'A', generate: true }, t);
    let guard = 0;
    while (e.state.activeSession && guard++ < 300) {
      const active = e.state.activeSession;
      if (active.mode !== 'lesson') break;
      const s = active.lesson, l = e.getLessonById(active.lessonId);
      if (!l) break;
      if (s.stage === 'done') break;
      if (s.stage === 'teach' || s.stage === 'recap') e.advanceLesson(t += 1000);
      else if (s.stage === 'question' || s.stage === 'final') {
        const q = Lesson.currentQuestion(s, l);
        e.submitLessonAnswer(Lesson.displayAnswer(q), t += 1000);
      } else if (s.stage === 'feedback' || s.stage === 'finalFeedback') e.advanceLesson(t += 1000);
      else if (s.stage === 'pastpaper') PP.playPastPaper(e, l.id, () => (t += 1000));
      else break;
    }
    if (e.state.activeSession) {
      const rec = e.finishLesson(t += 1000);
      assert.equal(rec.completed, true, f.key + ' generated lesson completes');
      assert.equal(rec.track, 'bio');
    }
    t += 1000;
  }
});

test('BIO topic detection and generator routing work for student phrasings', () => {
  for (const q of ['BIO number bases', 'British Informatics Olympiad number bases', 'BIO round 1 number bases']) {
    const p = LessonGen.plan(q);
    assert.equal(p.ok, true, q);
    assert.equal(p.subjectKey, 'computer-science', q + ' subject');
    assert.equal(p.generator, 'olympiad-bio:number-bases', q + ' family');
    assert.match(p.matchLabel, /BIO/i, q + ' label');
  }
  const cases = [
    ['BIO big integers', 'binary-bigint'],
    ['BIO modular arithmetic', 'modular-power'],
    ['BIO greedy intervals', 'greedy-intervals'],
    ['BIO graph BFS', 'graph-bfs'],
    ['BIO complexity estimation', 'complexity-growth'],
    ['BIO round 1 binary search', 'complexity-growth']
  ];
  for (const [q, key] of cases) {
    const p = LessonGen.plan(q);
    assert.equal(p.ok, true, q);
    assert.equal(p.generator, 'olympiad-bio:' + key, q + ' should pick ' + key + ', got ' + p.generator);
  }
  for (const q of ['BIO nutrients', 'BIO genetics', 'BIO ecology']) {
    // Non-computing BIO topics must not be hijacked by the informatics generator.
    const p = LessonGen.plan(q);
    if (p.ok) assert.ok(!p.generator || !p.generator.startsWith('olympiad-bio:'), q + ' should not route to the informatics track');
  }
});
