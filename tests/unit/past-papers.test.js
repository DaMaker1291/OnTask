const test = require('node:test');
const assert = require('node:assert/strict');
const Bank = require('../../src/core/lesson-bank');
const Lesson = require('../../src/core/lesson');
const Engine = require('../../src/core/engine');
const PastPapers = require('../../src/core/past-papers');
const Whiteboard = require('../../src/core/whiteboard');

const ALL = Bank.allLessons();

function enterPastPaper(e, lessonId, now) {
  e.startLesson({ lessonId: lessonId }, now);
  const active = e.state.activeSession;
  const qs = PastPapers.questionsForLesson(e.getLessonById(lessonId));
  active.lesson.stage = 'pastpaper';
  active.lesson.pastPaper = { index: 0, results: [], attempts: 0, done: false, total: qs.length };
  return qs;
}
function fullAnswer(q) {
  return q.questionType === 'numeric' ? String(q.answer) + (q.unit ? ' ' + q.unit : '') : q.model;
}

test('every built-in lesson has at least 8 real past paper questions, each with a traceable source', () => {
  assert.ok(ALL.length >= 1250);
  for (const lesson of ALL) {
    const qs = PastPapers.questionsForLesson(lesson);
    assert.ok(qs.length >= 8, lesson.id + ' should have at least 8 past paper questions, got ' + qs.length);
    assert.equal(new Set(qs.map(q => q.id)).size, qs.length, lesson.id + ' past paper ids should be unique');
    for (const q of qs) {
      assert.ok(q.prompt && q.prompt.length > 8, lesson.id + ' question needs a prompt');
      assert.equal(q.real, true, lesson.id + ' ' + q.id + ' should be a real past paper question');
      assert.ok(q.board && q.code && q.session && q.year && q.questionRef, q.id + ' real question needs board, code, session, year and questionRef');
      assert.ok(/^https:\/\//.test(q.url) && /^https:\/\//.test(q.markSchemeUrl), q.id + ' needs source and mark scheme URLs');
      assert.equal(PastPapers.sourceLabel(q), q.board + ' ' + q.code + ', ' + q.session + ', ' + q.questionRef);
    }
  }
});

test('real past paper bank has 305 verified questions from 70 official papers across 24 subjects and multiple years', () => {
  assert.ok(PastPapers.ALL_QUESTIONS.length >= 305, 'expected at least 305 real past paper questions');
  const subjects = {};
  const years = {};
  for (const q of PastPapers.ALL_QUESTIONS) {
    subjects[q.subject] = (subjects[q.subject] || 0) + 1;
    (years[q.subject] = years[q.subject] || new Set()).add(q.year);
    assert.ok(q.questionRef && q.paperTitle, q.id + ' needs questionRef and paper title');
    assert.ok(!/progressay/i.test(q.url) || /mirrored by Progressay/.test(q.sourceNote || ''), q.id + ' must not hide a mirror source');
    if (q.questionType === 'written') {
      assert.ok(q.keyPoints.length >= 1, q.id + ' written question needs key points');
      assert.equal(q.keyPoints.length, q.marks, q.id + ' should mark one point per mark');
      assert.ok(q.model, q.id + ' needs a model answer');
    } else {
      assert.ok(Number.isFinite(Number(q.answer)), q.id + ' numeric question needs an answer');
    }
  }
  for (const subject of ['biology', 'chemistry', 'physics', 'maths', 'fsmq', 'geography', 'english-language', 'english-literature', 'computer-science', 'spanish', 'french', 'history', 'religious-studies', 'business', 'economics', 'psychology', 'sociology', 'music', 'art', 'design-technology', 'imo-olympiad', 'icho-olympiad', 'bbo-olympiad', 'bio-olympiad']) {
    const min = subject === 'fsmq' ? 5 : 8;
    assert.ok(subjects[subject] >= min, subject + ' should have at least ' + min + ' real past paper questions, got ' + subjects[subject]);
  }
  const multiYear = Object.keys(years).filter(s => years[s].size >= 2).length;
  assert.ok(multiYear >= 15, 'at least 15 subjects should use questions from 2 or more years, got ' + multiYear);
  const cov = PastPapers.coverage(ALL);
  assert.equal(cov.realLessons, ALL.length, 'every built-in lesson should have real past paper questions');
  assert.equal(cov.allRealLessons, ALL.length, 'every built-in lesson should have 8 all-real past paper questions');
  assert.equal(cov.originalOnlyLessons, 0, 'no built-in lesson should rely on original exam-style questions');
  assert.equal(cov.realLessons + cov.originalOnlyLessons, cov.total);
});

test('real questions are marked point by point against their mark schemes and numeric answers mark correctly', () => {
  for (const q of PastPapers.ALL_QUESTIONS) {
    const rec = Whiteboard.markTyped({ kind: 'pastpaper', pastPaperQuestion: PastPapers.markQuestion(q), answerText: fullAnswer(q), title: 'Test', subject: q.subject });
    assert.ok(rec.ok && rec.marked && rec.record, q.id + ' should mark');
    assert.equal(rec.record.awarded, rec.record.total, q.id + ' model answer should earn full marks: ' + JSON.stringify(rec.record.missingPoints));
    assert.equal(rec.record.correct, true, q.id + ' should be correct');
    assert.equal(rec.record.sourceLabel, PastPapers.sourceLabel(q), q.id + ' should show its board, paper and year');
    assert.equal(rec.record.real, true);
    const wrong = Whiteboard.markTyped({ kind: 'pastpaper', pastPaperQuestion: PastPapers.markQuestion(q), answerText: 'zzz wrong attempt', title: 'Test', subject: q.subject });
    assert.ok(wrong.ok && wrong.record.awarded < wrong.record.total, q.id + ' wrong answer should lose marks');
    assert.ok(Array.isArray(wrong.record.missingPoints) && wrong.record.missingPoints.length >= 1, q.id + ' should show missing mark-scheme points');
  }
  const written = PastPapers.ALL_QUESTIONS.find(q => q.questionType === 'written' && q.keyPoints.length >= 2);
  const partial = Whiteboard.markTyped({ kind: 'pastpaper', pastPaperQuestion: PastPapers.markQuestion(written), answerText: written.keyPoints[0].any[0], title: 'Test' });
  assert.equal(partial.record.awarded, 1, 'partial written answer earns part marks');
  assert.ok(partial.record.missingPoints.length === written.marks - 1);
});

test('past paper answers and mark points stay hidden until a real attempt, then show marks, missing points and retry', () => {
  const lesson = ALL.find(l => l.id === 'biology-homeostasis-gcse');
  assert.ok(lesson);
  const e = new Engine();
  const qlist = enterPastPaper(e, lesson.id, 1000);
  const qs = qlist;
  const v0 = e.lessonView(1001);
  const safe = v0.pastPaper;
  assert.equal(v0.stage, 'pastpaper');
  assert.equal(v0.stageLabel, 'Past paper 1 of ' + qlist.length);
  assert.equal(safe.current.real, true);
  assert.ok(safe.current.sourceLabel.includes('Edexcel 4BI1'));
  assert.ok(!JSON.stringify(v0.pastPaper).includes('keyPoints'), 'view must not expose key points before an attempt');
  assert.ok(!JSON.stringify(v0.pastPaper).includes(qs[0].model), 'view must not expose the model answer before an attempt');
  assert.equal(safe.result, null);
  assert.equal(safe.attempted, false);
  // The serialized active session also must not store the mark scheme before an attempt.
  const sess = JSON.stringify(e.state.activeSession.lesson);
  assert.ok(!sess.includes('keyPoints') && !sess.includes(qs[0].model), 'session must not store answers in renderer payload before an attempt');
  // Finish and advance are blocked until a real attempt is marked.
  assert.throws(() => e.finishLesson(1002), /Answer the past paper questions first/);
  assert.throws(() => e.advanceLesson(1002), /Answer the past paper question first/);
  const meta = e.whiteboardQuestionMeta();
  assert.equal(meta.kind, 'pastpaper');
  assert.equal(meta.prompt, qs[0].prompt);
  assert.equal(meta.sourceLabel, PastPapers.sourceLabel(qs[0]));
  // A wrong first attempt is marked and shows what is missing, and can be retried.
  const wrong = e.markWhiteboard({ answerText: 'zzz wrong' }, 1003);
  assert.ok(wrong.ok && wrong.record.kind === 'pastpaper');
  assert.ok(wrong.record.awarded < wrong.record.total);
  assert.ok(wrong.record.missingPoints.length >= 1);
  const v1 = e.lessonView(1004);
  assert.equal(v1.pastPaper.attempted, true);
  assert.ok(v1.pastPaper.result.awarded < v1.pastPaper.result.total);
  assert.equal(v1.pastPaper.result.attempts, 1);
  // Retry on the whiteboard and get full marks.
  const right = e.markWhiteboard({ answerText: fullAnswer(qs[0]) }, 1005);
  assert.equal(right.record.correct, true);
  assert.equal(right.record.awarded, right.record.total);
  const v2 = e.lessonView(1006);
  assert.equal(v2.pastPaper.result.attempts, 2);
  assert.equal(v2.pastPaper.result.awarded, v2.pastPaper.result.total);
  // Tap through every remaining question; the lesson can finish only after all 8.
  let t = 1007;
  e.advanceLesson(t++);
  assert.equal(e.lessonView(t).stage, 'pastpaper');
  assert.equal(e.lessonView(t).pastPaper.number, 2);
  assert.equal(e.lessonView(t).pastPaper.attempted, false);
  for (let i = 1; i < qlist.length; i += 1) {
    if (i > 1) assert.equal(e.lessonView(t).pastPaper.number, i + 1);
    if (i === 1) assert.equal(e.lessonView(t).pastPaper.number, 2);
    e.markWhiteboard({ answerText: fullAnswer(qlist[i]) }, t++);
    e.advanceLesson(t++);
  }
  assert.equal(qlist.length, 8, 'the lesson ends with 8 real past paper questions');
  assert.equal(e.lessonView(t).stage, 'done');
  const rec = e.finishLesson(t + 1);
  assert.equal(rec.completed, true);
  assert.ok(rec.learned.includes('Past paper questions'));
  assert.equal(rec.pastPaper.total, qlist.length);
  assert.equal(rec.pastPaper.attempted, qlist.length);
  assert.equal(rec.pastPaper.done, true);
  assert.equal(rec.pastPaper.awarded, rec.pastPaper.maxMarks);
  assert.ok(rec.pastPaper.questions.every(q => q.real && q.attempted));
  assert.equal(e.state.activeSession, null);
  assert.equal(e.state.lessonSessions[0].pastPaper.attempted, qlist.length);
  const wb = e.state.whiteboardAttempts;
  assert.ok(wb.length >= 3 && wb[0].kind === 'pastpaper' && wb[0].sourceLabel.includes('Edexcel 4BI1'), 'past paper whiteboard attempts are saved with their source');
});

test('olympiad lessons use real olympiad questions from the IMO, UKChO and BBO banks', () => {
  const olympiad = ALL.find(l => l.track === 'imo');
  assert.ok(olympiad);
  const qs = PastPapers.questionsForLesson(olympiad);
  assert.equal(qs.length, 8);
  for (const q of qs) {
    assert.equal(q.real, true);
    assert.equal(q.board, 'IMO');
    assert.equal(q.subject, 'imo-olympiad');
    assert.ok(q.questionRef && q.year && q.url);
    assert.ok(q.keyPoints.length >= 3);
    assert.ok(q.model);
  }
  const e = new Engine();
  const oqs = enterPastPaper(e, olympiad.id, 2000);
  const wrong = e.markWhiteboard({ answerText: 'zzz wrong' }, 2001);
  assert.ok(wrong.ok && wrong.record.kind === 'pastpaper' && wrong.record.real === true);
  assert.match(wrong.record.sourceLabel, /^IMO /);
  e.advanceLesson(2002);
  assert.equal(oqs.length, 8);
});

test('source list names every real paper with its official question paper and mark scheme links', () => {
  const list = PastPapers.sourceList();
  assert.ok(list.length >= 70, 'expected at least 70 papers, got ' + list.length);
  const covered = new Set();
  for (const p of list) {
    assert.ok(p.board && p.code && p.session && p.year && p.paperTitle, 'paper metadata complete');
    assert.ok(/^https:\/\//.test(p.url) && /^https:\/\//.test(p.markSchemeUrl), 'official https links for ' + p.code);
    assert.ok(p.questions >= 1 && p.questionRefs.length >= 1);
    covered.add(p.subject);
  }
  assert.ok(covered.size >= 24, 'expected at least 24 subjects, got ' + covered.size);
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'PAST-PAPER-SOURCES.md'), 'utf8');
  assert.match(src, /Past paper sources/);
  assert.match(src, /Edexcel 4BI1/);
  assert.match(src, /AQA 8035/);
  assert.match(src, /OCR 6993/);
  assert.match(src, /AQA 8552/);
  assert.match(src, /IMO/);
  assert.match(src, /Not a past paper|not past papers/);
  assert.ok(!/invent/i.test(src.replace(/Do not invent/gi, '')));
});
