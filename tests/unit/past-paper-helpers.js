/* Shared unit-test helper: answer the current past-paper question on the whiteboard and move on. */
const Lesson = require('../../src/core/lesson');

function fullPastPaperAnswer(q) {
  if (!q) return '';
  if (q.questionType === 'numeric') return String(q.answer) + (q.unit ? ' ' + q.unit : '');
  return q.model || (q.keyPoints || []).map(function (k) { return k.label; }).join('; ');
}

function playPastPaper(e, lessonId, tick, opts) {
  const o = opts || {};
  const s = e.state.activeSession.lesson;
  const l = e.getLessonById(lessonId);
  const pp = Lesson.ensurePastPaper(s, l);
  const q = pp.question;
  if (!q) throw new Error('No past paper question in lesson ' + lessonId);
  const text = o.wrong ? 'zzzz wrong answer' : fullPastPaperAnswer(q);
  const res = e.markWhiteboard({ answerText: text }, tick());
  if (!res || !res.ok || !res.marked) throw new Error('Past paper mark failed for ' + q.id + ': ' + JSON.stringify(res && (res.error || res.gap)));
  if (!o.retry) e.advanceLesson(tick());
  return res;
}

module.exports = { fullPastPaperAnswer: fullPastPaperAnswer, playPastPaper: playPastPaper };
