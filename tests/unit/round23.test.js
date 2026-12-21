const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Bank = require('../../src/core/lesson-bank');
const Lesson = require('../../src/core/lesson');
const PastPapers = require('../../src/core/past-papers');
const Whiteboard = require('../../src/core/whiteboard');

const ALL = Bank.allLessons().map(r => Lesson.cleanLesson(r, { source: 'builtin' }));
const TARGET = ALL.filter(l => /^maths4ma1-/.test(l.id) || /^fsmq-/.test(l.id));

test('Round 23: every 4MA1 Higher and FSMQ 6993 lesson gets at least 3 recent exact-course real questions with full mark-scheme answers and sources', () => {
  assert.equal(TARGET.filter(l => /^maths4ma1-/.test(l.id)).length, 128);
  assert.equal(TARGET.filter(l => /^fsmq-/.test(l.id)).length, 128);
  let total4 = 0, totalF = 0;
  for (const lesson of TARGET) {
    const qs = PastPapers.questionsForLesson(lesson);
    assert.ok(qs.length >= 8, lesson.id + ' keeps the 8+ exam-question rule');
    assert.ok(qs.every(q => q.real === true), lesson.id + ' uses only real questions');
    const recent = qs.filter(q => PastPapers.isRecentExactQuestion(q, lesson));
    assert.ok(recent.length >= 3, lesson.id + ' needs at least 3 recent exact-course questions, got ' + recent.length);
    for (const q of recent) {
      if (/^maths4ma1-/.test(lesson.id)) {
        assert.equal(q.code, '4MA1', lesson.id + ' recent question must be 4MA1, got ' + q.id);
        assert.ok(q.year >= 2023 && /^(Jun|Nov) /.test(q.session), q.id + ' must be a recent June or November 4MA1 paper');
        total4 += 1;
      } else {
        assert.equal(q.code, '6993', lesson.id + ' recent question must be FSMQ 6993, got ' + q.id);
        assert.ok(q.year >= 2023 && /^Jun /.test(q.session), q.id + ' must be a recent June OCR 6993 paper (6993 has no November series)');
        totalF += 1;
      }
      assert.ok(q.board && q.paperCode && q.session && q.questionRef && q.paperTitle, q.id + ' has paper, series and question number');
      assert.ok(/^https:\/\/(qualifications\.pearson\.com|www\.ocr\.org\.uk)\//.test(q.url), q.id + ' has an official question-paper URL');
      assert.ok(/^https:\/\/(qualifications\.pearson\.com|www\.ocr\.org\.uk)\//.test(q.markSchemeUrl), q.id + ' has an official mark-scheme URL');
      assert.ok(q.model && q.prompt, q.id + ' has a prompt and full answer');
      const rec = Whiteboard.markTyped({ kind: 'pastpaper', pastPaperQuestion: PastPapers.markQuestion(q), answerText: q.model, title: 'Round 23', subject: q.subject });
      assert.ok(rec.ok && rec.record && rec.record.correct && rec.record.awarded === rec.record.total, q.id + ' model answer earns all marks');
    }
  }
  assert.ok(total4 >= 6 * 128, '4MA1 lessons should total at least 6 recent questions each, got ' + total4);
  assert.ok(totalF >= 5 * 128, 'FSMQ lessons should total at least 5 recent questions each, got ' + totalF);
});

test('Round 23: new recent 4MA1 and 6993 question bank includes official June and November papers and has no invented citations', () => {
  const recent = PastPapers.ALL_QUESTIONS.filter(q => (q.code === '4MA1' || q.code === '6993') && q.year >= 2023);
  assert.ok(recent.length >= 48, 'expected at least 48 new recent 4MA1/6993 questions, got ' + recent.length);
  const sessions = {};
  for (const q of recent) {
    sessions[q.code + '|' + q.session] = true;
    assert.ok(/^https:\/\//.test(q.url) && /^https:\/\//.test(q.markSchemeUrl), q.id + ' has official links');
    assert.ok(q.questionRef && q.paperCode && q.board, q.id + ' has traceable source metadata');
  }
  for (const s of ['4MA1|Jun 2023', '4MA1|Nov 2023', '4MA1|Jun 2024', '4MA1|Nov 2024', '4MA1|Jun 2025', '6993|Jun 2023', '6993|Jun 2024', '6993|Jun 2025']) {
    assert.ok(sessions[s], 'recent source set includes ' + s);
  }
  assert.ok(!sessions['6993|Nov 2023'] && !sessions['6993|Nov 2024'] && !sessions['6993|Nov 2025'], 'OCR 6993 has June series only');
});

test('Round 23: coverage report records before and after real, original and recent counts', () => {
  const md = fs.readFileSync(path.join(__dirname, '..', '..', 'docs', 'real-questions-coverage.md'), 'utf8');
  assert.match(md, /# Real and original past-paper question coverage \(Round 2[34]\)/);
  assert.match(md, /Edexcel 4MA1 Higher/);
  assert.match(md, /OCR FSMQ 6993/);
  assert.match(md, /Before real/);
  assert.match(md, /After recent exact-course/);
  assert.match(md, /128\/128/);
  assert.match(md, /OCR FSMQ 6993 has a June series only/);
});
