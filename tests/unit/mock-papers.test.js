'use strict';
/*
 * Round 8 mock paper tests: all 12 original papers, objective marking with
 * tolerance and units, written key-point marking, engine submission, timer and
 * time-up, history saving, early unlock and weak-topic redo links.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Engine = require('../../src/core/engine');
const Lesson = require('../../src/core/lesson');
const MP = require('../../src/core/mock-papers');

const NOW = new Date(2026, 11, 17, 9, 0, 0).getTime();
function fresh() {
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  return e;
}
function wrongRaw(q) {
  if (q.kind === 'written') return 'I do not know.';
  const nq = Lesson.normalizeQuestion(q.question, 'mock');
  if (nq.type === 'choice') return String((nq.answer + 1) % nq.options.length);
  if (nq.type === 'numeric') {
    const a = Number.isFinite(nq.answer) ? nq.answer : 0;
    return String(a + 1000) + (nq.unit ? ' ' + nq.unit : '');
  }
  return 'zzz wrong answer';
}
function playPaper(e, paper, t0, wrongEvery) {
  let t = t0;
  e.startMockPaper({ paperId: paper.id }, t);
  let n = 0;
  for (const q of paper.questions) {
    const raw = wrongEvery && (n % 3 === 0) ? wrongRaw(q) : MP.expectedAnswer(q);
    e.submitMockAnswer(raw, t);
    t += 30000;
    if (n < paper.questions.length - 1) e.advanceMock(t);
    n += 1;
  }
  return { record: e.finishMockPaper(t), endedAt: t };
}

test('mock papers: at least 4 original papers per track, past-paper style with limits and mark totals', () => {
  assert.equal(MP.allPapers().length, 12, 'expected 12 papers');
  for (const track of ['imo', 'icho', 'bio']) {
    const papers = MP.papersFor(track);
    assert.ok(papers.length >= 4, track + ' needs at least 4 papers');
    for (const p of papers) {
      assert.equal(p.track, track);
      assert.ok(p.id && p.title && p.paperCode && p.format && p.date, p.id + ' metadata');
      assert.match(p.date, /^\d{4}-\d{2}-\d{2}$/, p.id + ' date');
      assert.ok(p.durationMin >= 30 && p.durationMin <= 180, p.id + ' time limit');
      assert.ok(p.questions.length >= 4 && p.questions.length <= 6, p.id + ' needs 4 to 6 questions');
      assert.ok(MP.totalMarks(p) >= 10, p.id + ' mark total');
      assert.ok(p.questions.some(q => q.kind === 'objective'), p.id + ' needs objective questions');
      assert.ok(p.questions.some(q => q.kind === 'written'), p.id + ' needs written or proof questions');
      const qids = new Set();
      for (const q of p.questions) {
        assert.ok(q.id && !qids.has(q.id), p.id + ' duplicate question id ' + q.id);
        qids.add(q.id);
        assert.ok(q.marks >= 1, q.id + ' marks');
        assert.ok(q.topic && q.topicTitle && q.lessonId, q.id + ' topic mapping for redo');
        if (q.kind === 'written') {
          assert.ok(q.prompt && q.model && q.why && q.reteach, q.id + ' written fields');
          assert.ok(Array.isArray(q.keyPoints) && q.keyPoints.length >= 2, q.id + ' needs key-point checklist');
          const kpMarks = q.keyPoints.reduce((s, k) => s + (Number(k.marks) || 1), 0);
          assert.equal(kpMarks, q.marks, q.id + ' key points must add up to the marks');
          assert.ok(q.keyPoints.every(k => k.label && k.any), q.id + ' key point fields');
        } else {
          assert.ok(q.question && q.question.prompt && q.question.why && q.question.reteach, q.id + ' objective fields');
        }
      }
    }
  }
  const nextImo = MP.nearestPaper('imo', NOW);
  assert.ok(nextImo && nextImo.paper && nextImo.daysUntil >= 0, 'nearest IMO paper');
  assert.equal(nextImo.paper.id, 'imo-mock-1');
  assert.equal(nextImo.dateKey, '2027-01-09');
});

test('every objective item marks the right answer full marks and a wrong answer zero, with unit enforcement', () => {
  let objectiveCount = 0, unitCount = 0, toleranceCount = 0;
  for (const p of MP.allPapers()) {
    for (const q of p.questions) {
      if (q.kind !== 'objective') continue;
      objectiveCount += 1;
      const right = MP.markQuestion(q, MP.expectedAnswer(q));
      assert.equal(right.correct, true, q.id + ' right answer should be correct');
      assert.equal(right.awarded, q.marks, q.id + ' full marks');
      const wrong = MP.markQuestion(q, wrongRaw(q));
      assert.equal(wrong.correct, false, q.id + ' wrong answer rejected');
      assert.equal(wrong.awarded, 0, q.id + ' zero for wrong');
      const nq = Lesson.normalizeQuestion(q.question, 'mock');
      if (nq.unit) {
        unitCount += 1;
        const bare = String(nq.display || nq.answer).replace(nq.unit, '').trim();
        const noUnit = MP.markQuestion(q, bare);
        assert.equal(noUnit.correct, false, q.id + ' must reject a missing unit');
        assert.equal(noUnit.awarded, 0, q.id + ' zero for missing unit');
        assert.equal(noUnit.unitOk, false, q.id + ' unitOk false');
        assert.match(noUnit.summary, /unit/i, q.id + ' should explain the unit');
        const alias = (q.question.unitAliases && q.question.unitAliases[0]) || nq.unit;
        const withAlias = MP.markQuestion(q, bare + ' ' + alias);
        assert.equal(withAlias.correct, true, q.id + ' accepts unit alias ' + alias);
      }
      if ((Number(nq.tolerance) || 0) > 0) toleranceCount += 1;
    }
  }
  assert.ok(objectiveCount >= 30, 'expected many objective items, got ' + objectiveCount);
  assert.ok(unitCount >= 10, 'expected unit items, got ' + unitCount);
  assert.ok(toleranceCount >= 3, 'expected tolerance items, got ' + toleranceCount);
  // Synthetic checks for tolerance boundaries and unit aliases.
  const tolQ = { id: 't', kind: 'objective', marks: 2, question: { type: 'numeric', prompt: 'x', answer: 1.0, tolerance: 0.05, unit: 'mol dm^-3', unitAliases: ['mol dm-3', 'M'] } };
  assert.equal(MP.markQuestion(tolQ, '1.04 mol dm^-3').correct, true);
  assert.equal(MP.markQuestion(tolQ, '0.95 mol dm^-3').correct, true);
  assert.equal(MP.markQuestion(tolQ, '1.06 mol dm^-3').correct, false);
  assert.equal(MP.markQuestion(tolQ, '1.00 M').correct, true);
  assert.equal(MP.markQuestion(tolQ, '1.00 kg').correct, false);
});

test('every written or proof item marks the model answer full marks and a blank or wrong answer zero, point by point', () => {
  let writtenCount = 0, pointTotal = 0;
  for (const p of MP.allPapers()) {
    for (const q of p.questions) {
      if (q.kind !== 'written') continue;
      writtenCount += 1;
      const right = MP.markQuestion(q, q.model);
      assert.equal(right.correct, true, q.id + ' model answer should be full marks: ' + JSON.stringify(right.summary));
      assert.equal(right.awarded, q.marks, q.id + ' model full marks');
      assert.equal(right.total, q.marks, q.id + ' total marks');
      assert.equal(right.points.length, q.keyPoints.length, q.id + ' checklist length');
      assert.ok(right.points.every(pt => pt.earned && pt.label), q.id + ' all key points earned');
      pointTotal += q.keyPoints.length;
      for (const bad of ['', 'I do not know.', 'blah blah nothing relevant']) {
        const wrong = MP.markQuestion(q, bad);
        assert.equal(wrong.correct, false, q.id + ' wrong answer rejected');
        assert.equal(wrong.awarded, 0, q.id + ' wrong answer gets zero');
        assert.ok(wrong.points.length >= 2 && wrong.points.every(pt => !pt.earned), q.id + ' all key points missed');
      }
    }
  }
  assert.ok(writtenCount >= 24, 'expected written items, got ' + writtenCount);
  assert.ok(pointTotal >= 70, 'expected a rich checklist, got ' + pointTotal);
});

test('all 12 papers run through the engine start to finish and save to history with full marks', () => {
  const e = fresh();
  let t = NOW;
  for (const p of MP.allPapers()) {
    t += 1000;
    e.startMockPaper({ paperId: p.id }, t);
    const v0 = e.mockView(t);
    assert.equal(v0.kind, 'mock');
    assert.equal(v0.paperId, p.id);
    assert.equal(v0.questions.length, p.questions.length);
    assert.ok(v0.remainingSeconds >= p.durationMin * 60 - 1, p.id + ' timer starts at limit');
    assert.equal(v0.timeUp, false);
    e.endLessonEarly(t + 1000);
    // Unlock-early records an attempt too; finish each paper normally in a second pass below.
  }
  const e2 = fresh();
  let t2 = NOW;
  for (const p of MP.allPapers()) {
    t2 += 1000;
    const out = playPaper(e2, p, t2, false);
    const rec = out.record;
    assert.equal(rec.kind, 'mock', p.id + ' history kind');
    assert.equal(rec.paperId, p.id, p.id + ' paperId');
    assert.equal(rec.completed, true);
    assert.equal(rec.endReason, 'completed');
    assert.equal(rec.mock.score, MP.totalMarks(p), p.id + ' full score');
    assert.equal(rec.mock.maxMarks, MP.totalMarks(p));
    assert.equal(rec.mock.percent, 100, p.id + ' percent');
    assert.equal(rec.mock.timeUp, false);
    assert.equal(rec.mock.weakTopics.length, 0, p.id + ' no weak topics on full marks');
    assert.equal(rec.mock.results.length, p.questions.length);
    assert.ok(rec.mock.timeTakenSeconds > 0 && rec.mock.timeTakenSeconds <= rec.mock.timeLimitSeconds, p.id + ' time taken');
    assert.equal(rec.mock.timeLimitSeconds, p.durationMin * 60);
    t2 = out.endedAt;
  }
  const d = e2.derive(t2 + 1000);
  assert.equal(d.mockHistory.length, 12, 'all attempts saved in mock history');
  assert.equal(e2.state.lessonSessions.filter(r => r.kind === 'mock').length, 12);
  assert.equal(d.lessonProgress.imo.length || 0, 0, 'mock papers must not count as completed lessons');
  const clean = Lesson.cleanHistoryRecord(e2.state.lessonSessions[0]);
  assert.equal(clean.kind, 'mock');
  assert.ok(clean.mock && clean.mock.results.length === 5, 'history cleaner keeps mock data');
});

test('wrong answers give partial marks, weak topics, redo lesson links and every attempt is kept', () => {
  const e = fresh();
  const p = MP.getPaper('imo-mock-1');
  const out = playPaper(e, p, NOW + 1000, true);
  const rec = out.record;
  assert.ok(rec.mock.score > 0 && rec.mock.score < rec.mock.maxMarks, 'partial score expected');
  assert.ok(rec.mock.weakTopics.length >= 1, 'weak topics from lost marks');
  for (const w of rec.mock.weakTopics) {
    assert.ok(w.topic && w.topicTitle && w.lessonId && w.lost > 0 && w.total > 0, 'weak topic fields');
    const target = e.getLessonById(w.lessonId);
    assert.ok(target && target.track === 'imo', 'redo link points to a real IMO lesson: ' + w.lessonId);
  }
  assert.ok(rec.mock.results.some(r => r.kind === 'written' && r.points && r.points.length >= 2), 'written result keeps checklist');
  assert.ok(rec.mock.results.some(r => r.awarded === 0 && r.total > 0), 'at least one zero-mark answer');
  // Second attempt is saved alongside the first.
  const out2 = playPaper(e, p, out.endedAt + 5000, false);
  assert.equal(out2.record.mock.score, MP.totalMarks(p));
  const d = e.derive(out2.endedAt + 1000);
  assert.equal(d.mockHistory.filter(a => a.paperId === p.id).length, 2, 'both attempts saved');
  const weak = MP.weakTopicsFor(d.mockHistory);
  assert.ok(weak.length >= 1 && weak[0].lessonId, 'aggregated weak topics keep a redo lesson');
});

test('timer counts down, blocks late submission, marks time-up papers and finishes with time taken capped at the limit', () => {
  const e = fresh();
  const p = MP.getPaper('bio-mock-1');
  const t0 = NOW + 1000;
  e.startMockPaper({ paperId: p.id }, t0);
  const v0 = e.mockView(t0);
  assert.equal(v0.remainingSeconds, p.durationMin * 60);
  assert.equal(v0.timeUp, false);
  const vMid = e.mockView(t0 + 10 * 60 * 1000);
  assert.equal(vMid.remainingSeconds, p.durationMin * 60 - 600);
  assert.equal(vMid.elapsedSeconds, 600);
  const q0 = p.questions[0];
  e.submitMockAnswer(MP.expectedAnswer(q0), t0 + 1000);
  const vAfterSubmit = e.mockView(t0 + 1000);
  assert.equal(vAfterSubmit.current.submitted, true);
  assert.equal(vAfterSubmit.submittedCount, 1);
  assert.equal(vAfterSubmit.current.result.correct, true);
  assert.throws(() => e.submitMockAnswer(MP.expectedAnswer(q0), t0 + 2000), /already submitted/i);
  e.advanceMock(t0 + 2000);
  const deadline = t0 + p.durationMin * 60 * 1000;
  const vEnd = e.mockView(deadline);
  assert.equal(vEnd.remainingSeconds, 0);
  assert.equal(vEnd.timeUp, true);
  assert.throws(() => e.submitMockAnswer(MP.expectedAnswer(p.questions[1]), deadline + 1), /Time is up/i);
  const rec = e.finishMockPaper(deadline + 5000);
  assert.equal(rec.endReason, 'time-up');
  assert.equal(rec.completed, true);
  assert.equal(rec.mock.timeUp, true);
  assert.equal(rec.mock.timeTakenSeconds, p.durationMin * 60, 'time taken capped at the time limit');
  assert.equal(rec.mock.score, q0.marks, 'only the submitted answer scores');
  assert.ok(rec.mock.results.slice(1).every(r => r.answered === false && r.awarded === 0), 'unanswered questions score zero');
  assert.equal(e.state.activeSession, null);
});

test('ending a mock early with the unlock code is saved as an incomplete attempt', () => {
  const e = fresh();
  const p = MP.getPaper('icho-mock-1');
  e.startMockPaper({ paperId: p.id }, NOW + 1000);
  const rec = e.endLessonEarly(NOW + 61000);
  assert.equal(rec.kind, 'mock');
  assert.equal(rec.endReason, 'unlocked');
  assert.equal(rec.completed, false);
  assert.equal(rec.mock.score, 0);
  assert.equal(rec.mock.timeTakenSeconds, 60);
  assert.equal(e.state.activeSession, null);
  assert.throws(() => e.mockView(NOW + 62000), /No mock paper/i);
});

test('starting a mock paper is rejected while another session or invalid paper is active', () => {
  const e = fresh();
  assert.throws(() => e.startMockPaper({ paperId: 'nope' }, NOW), /paper|not found/i);
  e.startLesson({ lessonId: 'imo-nt-modular' }, NOW);
  assert.throws(() => e.startMockPaper({ paperId: 'imo-mock-1' }, NOW + 1000), /already/i);
  e.endLessonEarly(NOW + 2000);
  e.startMockPaper({ paperId: 'imo-mock-1' }, NOW + 3000);
  assert.throws(() => e.startLesson({ lessonId: 'imo-nt-modular' }, NOW + 4000), /already/i);
  e.finishMockPaper(NOW + 5000);
});
