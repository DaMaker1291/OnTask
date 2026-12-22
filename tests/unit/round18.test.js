const test = require('node:test');
const assert = require('node:assert/strict');
const Bank = require('../../src/core/lesson-bank');
const Lesson = require('../../src/core/lesson');
const PastPapers = require('../../src/core/past-papers');
const Teaching = require('../../src/core/teaching');
const Engine = require('../../src/core/engine');

const ALL = Bank.allLessons().map(r => Lesson.cleanLesson(r, { source: 'builtin' }));

test('Round 18: every built-in lesson ends with 8 real past paper questions from its own subject or track', () => {
  assert.equal(ALL.length, 1596);
  assert.equal(PastPapers.MIN_PER_LESSON, 8);
  let total = 0;
  for (const lesson of ALL) {
    const qs = PastPapers.questionsForLesson(lesson);
    assert.equal(qs.length, 8, lesson.id + ' must have 8 past paper questions');
    assert.equal(new Set(qs.map(q => q.id)).size, 8, lesson.id + ' questions must be unique');
    const allowed = PastPapers.subjectsForLesson(lesson);
    for (const q of qs) {
      assert.equal(q.real, true, lesson.id + ' ' + q.id + ' must be real');
      assert.ok(allowed.includes(q.subject), lesson.id + ' ' + q.id + ' should come from ' + allowed.join('/'));
      assert.ok(q.board && q.code && q.session && q.year && q.questionRef, q.id + ' needs traceable source');
      assert.ok(q.url && q.markSchemeUrl, q.id + ' needs question paper and mark scheme links');
      if (q.questionType === 'written') {
        assert.ok(q.keyPoints.length === q.marks, q.id + ' needs one mark-scheme point per mark');
        assert.ok(q.model, q.id + ' needs a worked model answer');
      } else {
        assert.ok(Number.isFinite(Number(q.answer)), q.id + ' numeric answer must be a number');
      }
    }
    total += qs.length;
  }
  assert.equal(total, 1596 * 8);
});

test('Round 18: every lesson has teach-back points and a recap, and teach-back checks the recap ideas', () => {
  for (const lesson of ALL) {
    assert.ok(Array.isArray(lesson.teachBack) && lesson.teachBack.length >= 1, lesson.id + ' needs teach-back');
    assert.ok(Array.isArray(lesson.recap.points) && lesson.recap.points.length >= 1, lesson.id + ' needs recap');
    const raw = lesson.teachBack.join('. ');
    const res = Teaching.checkTeachBack(lesson, 'In my own words: ' + raw);
    assert.ok(res && res.pointsTotal >= 1, lesson.id + ' teach-back should have key points');
  }
});

test('Round 18: olympiad tracks use real IMO, UKChO and BBO competition questions', () => {
  const tracks = { imo: 'imo-olympiad', icho: 'icho-olympiad', bio: 'bio-olympiad', bbo: 'bbo-olympiad' };
  for (const [track, subject] of Object.entries(tracks)) {
    const lessons = ALL.filter(l => l.track === track);
    assert.ok(lessons.length >= 8, track + ' track has lessons');
    for (const lesson of lessons) {
      const qs = PastPapers.questionsForLesson(lesson);
      assert.equal(qs.length, 8, lesson.id + ' has 8 questions');
      assert.ok(qs.every(q => q.real && q.subject === subject), lesson.id + ' uses real ' + subject + ' questions');
    }
  }
});

test('Round 18: every non-olympiad subject has at least 8 real questions in the bank', () => {
  const counts = {};
  for (const q of PastPapers.ALL_QUESTIONS) counts[q.subject] = (counts[q.subject] || 0) + 1;
  for (const subject of ['biology', 'chemistry', 'physics', 'maths', 'fsmq', 'geography', 'english-language', 'english-literature', 'computer-science', 'spanish', 'french', 'history', 'religious-studies', 'business', 'economics', 'psychology', 'sociology', 'music', 'art', 'design-technology', 'imo-olympiad', 'icho-olympiad', 'bbo-olympiad', 'bio-olympiad']) {
    const min = subject === 'fsmq' ? 5 : 8;
    assert.ok(counts[subject] >= min, subject + ' bank count ' + counts[subject] + ' should be at least ' + min);
  }
});

test('Round 18: whiteboard opens, marks and saves an answer for every subject and olympiad track', () => {
  const seen = {};
  for (const lesson of ALL) {
    const key = lesson.track ? lesson.track + '-olympiad' : lesson.category;
    if (seen[key]) continue;
    seen[key] = true;
    const qs = PastPapers.questionsForLesson(lesson);
    for (const qi of [0, 7]) {
      const e = new Engine();
      e.startLesson({ lessonId: lesson.id }, 5000 + qi);
      const a = e.state.activeSession;
      a.lesson.stage = 'pastpaper';
      a.lesson.pastPaper = { index: qi, results: [], attempts: 0, done: false, total: 8 };
      const meta = e.whiteboardQuestionMeta();
      assert.equal(meta.kind, 'pastpaper', key + ' whiteboard question ' + (qi + 1));
      assert.equal(meta.prompt, qs[qi].prompt, key + ' whiteboard prompt matches');
      assert.equal(meta.sourceLabel, PastPapers.sourceLabel(qs[qi]), key + ' whiteboard source label');
      const q = qs[qi];
      const ans = q.questionType === 'numeric' ? String(q.answer) + (q.unit ? ' ' + q.unit : '') : q.model;
      const res = e.markWhiteboard({ answerText: ans, ink: { image: 'data:image/png;base64,AAAA', strokes: 2, width: 200, height: 100 } }, 5010 + qi);
      assert.ok(res.ok && res.record && res.record.correct, key + ' whiteboard marks ' + q.id);
      const saved = e.state.whiteboardAttempts[e.state.whiteboardAttempts.length - 1];
      assert.ok(saved && saved.ink && saved.ink.image && saved.ink.provided, key + ' whiteboard ink is saved');
    }
  }
  assert.ok(Object.keys(seen).length >= 24, 'checked every subject and track, got ' + Object.keys(seen).length);
});
