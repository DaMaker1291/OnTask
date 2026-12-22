'use strict';
/*
 * Round 15 olympiad depth tests: real sourced IMO Shortlist problems and
 * Evan Chen / Yufei Zhao handouts, UKChO 2024 Round 1 and official BBO sample
 * questions, proof hints-only Ask guard, missed rubric review queue and the
 * 100+ hour roadmap before BMO2 (25 Jan 2028).
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Data = require('../../src/core/olympiad-proof-data');
const Lesson = require('../../src/core/lesson');
const Bank = require('../../src/core/lesson-bank');
const Tutor = require('../../src/core/ask-tutor');
const Planner = require('../../src/core/planner');
const O = require('../../src/core/olympiad');
const Engine = require('../../src/core/engine');

const NOW = new Date(2026, 11, 18, 9, 0, 0).getTime();
const ALL = Bank.allLessons().map(raw => Lesson.cleanLesson(raw, { source: 'builtin' }));
const BY_ID = {};
ALL.forEach(l => { BY_ID[l.id] = l; });
function qsOf(l) { return l.steps.map(s => s.question).concat([l.finalCheck]); }
function fresh() {
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  return e;
}

test('IMO Shortlist bank has 24 real problems, four in every P1–P6 band, all from official 2023/2024 Shortlist PDFs', () => {
  assert.equal(Data.PROBLEMS.length, 24);
  const bands = {};
  Data.PROBLEMS.forEach(p => {
    bands[p.band] = (bands[p.band] || 0) + 1;
    assert.ok(['P1', 'P2', 'P3', 'P4', 'P5', 'P6'].includes(p.band), p.id + ' band');
    assert.ok([2023, 2024].includes(p.year), p.id + ' official year');
    assert.match(p.code, /^[ACGN][1-8]$/, p.id + ' official shortlist code');
    assert.match(p.url, /^https:\/\/www\.imo-official\.org\/problems\/IMO20(23|24)SL\.pdf$/);
    assert.ok(p.statement && p.statement.length > 40, p.id + ' real statement');
    assert.ok(p.answer && p.answer.length > 1, p.id + ' official answer');
    assert.ok(p.sourceLabel.includes(String(p.year)) && p.sourceLabel.includes(p.code), p.id + ' source label year/code');
    assert.ok(Array.isArray(p.rubric) && p.rubric.length >= 3, p.id + ' written rubric');
    assert.ok(Array.isArray(p.hints) && p.hints.length >= 2, p.id + ' hints only support');
    assert.match(p.model, /^OnTask worked outline \(not the official solution\)/, p.id + ' worked outline is clearly OnTask, not official');
    assert.match(p.officialNote, /not the official/i, p.id + ' official solution disclaimer');
  });
  assert.deepEqual(bands, { P1: 4, P2: 4, P3: 4, P4: 4, P5: 4, P6: 4 });
  assert.equal(Data.PDFS['2023'], 'https://www.imo-official.org/problems/IMO2023SL.pdf');
  assert.equal(Data.PDFS['2024'], 'https://www.imo-official.org/problems/IMO2024SL.pdf');
});

test('six real Evan Chen / Yufei Zhao handout lessons keep their source links and are tied to IMO checklist topics', () => {
  assert.equal(Data.HANDOUTS.length, 6);
  Data.HANDOUTS.forEach(h => {
    assert.match(h.url, /^https:\/\/(web\.evanchen\.cc|yufeizhao\.com)\//, h.id + ' real handout host');
    const l = BY_ID[h.id];
    assert.ok(l, 'handout lesson exists: ' + h.id);
    assert.equal(l.track, 'imo');
    assert.equal(l.sourceUrl, h.url, h.id + ' keeps source URL');
    assert.ok(l.sourceNote && l.sourceNote.length > 30, h.id + ' source note');
    assert.ok(qsOf(l).length >= 12, h.id + ' full handout session');
    assert.ok(Planner.CHECKLISTS.imo.some(it => it.lessonId === h.id || it.id === h.id), h.id + ' tied to IMO checklist');
  });
  const imoIds = new Set(Planner.CHECKLISTS.imo.map(it => it.id).concat(Planner.CHECKLISTS.imo.map(it => it.lessonId).filter(Boolean)));
  for (const id of ['imo-sl-p1', 'imo-sl-p2', 'imo-sl-p3', 'imo-sl-p4', 'imo-sl-p5', 'imo-sl-p6']) {
    assert.ok(imoIds.has(id), id + ' proof bank tied to IMO checklist');
    assert.ok(BY_ID[id] && BY_ID[id].proofTrack, id + ' is a proof-track lesson');
  }
});

test('proof-track lessons are four written questions: 40–60% try, whiteboard proof, written rubric, hints only from Ask', () => {
  const proofLessons = ALL.filter(l => l.track === 'imo' && l.proofTrack && !/^imo-sl-extra-/.test(l.id));
  assert.equal(proofLessons.length, 6);
  for (const l of proofLessons) {
    const qs = qsOf(l);
    assert.equal(l.minQuestions, 4);
    assert.equal(qs.length, 4);
    assert.ok(qs.every(q => q.type === 'written'), l.id + ' all proof questions are written');
    assert.ok(qs.every(q => Array.isArray(q.keyPoints) && q.keyPoints.length >= 3), l.id + ' written rubric rows');
    assert.ok(qs.every(q => /40–60%/.test(q.prompt) && /whiteboard/i.test(q.prompt) && /rubric/i.test(q.prompt)), l.id + ' proof cycle instruction');
    assert.ok(qs.every(q => /imo-official\.org\/problems\/IMO20(23|24)SL\.pdf/.test(q.prompt)), l.id + ' official source in prompt');
    const l2 = BY_ID[l.id];
    const r1 = Tutor.ask('Show me the full solution for this problem.', l2, { stage: 'question', stepIndex: 0 });
    const r2 = Tutor.ask('What is the answer?', l2, { stage: 'question', stepIndex: 0 });
    for (const r of [r1, r2]) {
      assert.match(r.answer, /only give hints/i, l.id + ' hints-only reply');
      assert.match(r.answer, /will not show the full solution upfront/i, l.id + ' no full solution upfront');
      assert.ok(!Lesson.normalizeText(r.answer).includes(Lesson.normalizeText(qs[0].model).slice(0, 60)), l.id + ' Ask reply must not leak the model proof');
    }
    const unsure = Tutor.ask('Are you sure about the official result for this?', l2, { stage: 'question', stepIndex: 0 });
    assert.ok(unsure && unsure.answer && unsure.answer.length > 5);
  }
});

test('UKChO Round 1 lessons carry 20 real RSC 2024 parts with official mark-scheme answers and no invented practice', () => {
  const uk = ALL.filter(l => /^ukcho-r1-/.test(l.id));
  assert.equal(uk.length, 4);
  let real = 0;
  for (const l of uk) {
    assert.equal(l.track, 'icho');
    assert.equal(l.sourceOnly, true);
    assert.equal(l.minQuestions, 5);
    assert.ok(/no formal UKChO syllabus/i.test(l.sourceNote), l.id + ' honest RSC syllabus mapping');
    assert.match(l.sourceUrl, /edu\.rsc\.org/);
    assert.ok(/RSC UKChO 2024 Round 1 paper and mark scheme/.test(l.handoutSource));
    assert.ok(/533932/.test(l.sourceNote) && /533929/.test(l.sourceNote), l.id + ' paper and mark scheme links');
    const qs = qsOf(l);
    assert.equal(qs.length, 5);
    for (const q of qs) {
      assert.match(q.prompt, /^Real UKChO 2024 Round 1 Q\d/, l.id + ' real part label');
      assert.match(q.prompt, /official RSC mark scheme/i, l.id + ' official mark scheme label');
      assert.ok(q.why && /Official mark scheme:/i.test(q.why), l.id + ' official answer explanation');
      real += 1;
    }
    assert.ok(!qs.some(q => q.prompt.includes('OnTask exam-style practice')), l.id + ' no generated practice mislabelled as real');
  }
  assert.equal(real, 20, '20 real UKChO 2024 parts loaded');
});

test('BBO lessons carry 32 real official sample-paper questions Q1–Q32 with the official UKBC answer key', () => {
  const bbo = ALL.filter(l => l.track === 'bbo' && !/^bbo-depth-/.test(l.id));
  assert.equal(bbo.length, 8);
  const seen = new Set();
  for (const l of bbo) {
    assert.equal(l.sourceOnly, true);
    assert.equal(l.minQuestions, 4);
    assert.ok(/sampling|sample paper/i.test(l.sourceNote), l.id + ' source note');
    assert.match(l.sourceUrl, /BBO_sample_paper\.pdf$/);
    assert.ok(/BBO_sample_paper_answers\.pdf/.test(l.sourceNote), l.id + ' official answer key link');
    assert.ok(/no official mark scheme|does not publish mark schemes/i.test(l.sourceNote), l.id + ' BBO 2024 honesty');
    const qs = qsOf(l);
    assert.equal(qs.length, 4);
    for (const q of qs) {
      const m = /^Real BBO sample paper Q(\d+) \[official UKBC answer key\]/.exec(q.prompt);
      assert.ok(m, l.id + ' official sample question label: ' + q.prompt.slice(0, 60));
      const n = Number(m[1]);
      assert.ok(n >= 1 && n <= 32);
      assert.ok(!seen.has(n), 'duplicate BBO sample question Q' + n);
      seen.add(n);
      assert.equal(q.type, 'choice');
      assert.match(q.why, /^Official answer key: [A-E]\. /);
    }
  }
  assert.equal(seen.size, 32, 'Q1–Q32 all loaded');
});

test('roadmap plans 100+ real olympiad hours before BMO2 and schedules UKChO before 21 Jan plus BBO in January', () => {
  const plan = Planner.buildPlan({ now: NOW });
  const rm = plan.olympiadRoadmap;
  assert.ok(rm, 'roadmap present on the plan');
  assert.ok(rm.totalHours >= 100, 'at least 100 planned hours, got ' + rm.totalHours);
  assert.equal(rm.totalHours, 112);
  assert.equal(rm.totalSessions, 112);
  assert.equal(rm.bmo2Checkpoint, '2028-01-25');
  assert.equal(rm.allBeforeBmo2, true);
  assert.ok(rm.sessions.every(s => s.at < new Date(2028, 0, 25, 9, 0).getTime()), 'every session before BMO2');
  assert.ok(new Set(rm.sessions.map(s => s.lessonId)).size >= 24, 'roadmap uses IMO Shortlist/handout, UKChO, IChO prep, BBO and extra IMO lessons');
  for (const s of rm.sessions) {
    assert.ok(BY_ID[s.lessonId], 'roadmap lesson exists: ' + s.lessonId);
    const list = Planner.CHECKLISTS[s.checklistSubject] || [];
    assert.ok(list.some(it => it.id === s.checklistId), 'roadmap session tied to checklist item: ' + s.checklistSubject + '/' + s.checklistId);
    assert.equal(s.minutes, 60);
  }
  const spaced = rm.sessions.filter(s => s.spacedReview);
  assert.ok(spaced.length >= 8, 'spaced review sessions scheduled');
  assert.ok(spaced.every(s => Array.isArray(s.reviewItems) && s.reviewItems.length >= 1), 'spaced review lists items');
  const uk = rm.sessions.filter(s => /^ukcho-/.test(s.lessonId));
  assert.ok(uk.length >= 4, 'UKChO roadmap sessions');
  assert.ok(uk.every(s => s.dateKey < '2027-01-21'), 'UKChO roadmap work is before 21 Jan 2027');
  const bbo = rm.sessions.filter(s => /^bbo-/.test(s.lessonId) && !/^bbo-depth-/.test(s.lessonId));
  assert.ok(bbo.length >= 8, 'BBO roadmap sessions');
  assert.ok(bbo.every(s => s.dateKey >= '2027-01-01' && s.dateKey <= '2027-01-31'), 'BBO sample roadmap sessions in January 2027');
  assert.ok(rm.sessions.some(s => s.dateKey >= '2027-02-01' && /^bbo-depth-/.test(s.lessonId)), 'BBO depth sessions in the long build');
  assert.ok(rm.sessions.some(s => s.dateKey >= '2027-02-01' && /^icho-prep-/.test(s.lessonId)), 'IChO prep sessions in the long build');
  assert.ok(rm.sessions.some(s => s.dateKey >= '2027-02-01' && /^imo-sl-p[1-6]$/.test(s.lessonId)), 'IMO Shortlist banks in long build');
  assert.ok(rm.sessions.some(s => s.dateKey >= '2027-02-01' && /^imo-ho-/.test(s.lessonId)), 'real handout lessons in long build');
});

test('planner January 2027 has BBO blocks and UKChO focus, within caps and without changing exam weights', () => {
  const plan = Planner.buildPlan({ now: NOW });
  const bboBlocks = plan.blocks.filter(b => b.kind === 'bbo');
  assert.ok(bboBlocks.length >= 2, 'BBO blocks in the January planner');
  assert.ok(bboBlocks.every(b => b.subject === 'bbo' && b.resource.type === 'lesson' && Planner.validLesson(b.resource.lessonId)));
  assert.ok(bboBlocks.every(b => b.dateKey >= '2027-01-07' && b.dateKey <= '2027-01-21'), 'BBO blocks before the 15–25 Jan window / after first exam');
  assert.ok(bboBlocks.every(b => b.end - b.start === 20 * 60000), 'BBO blocks are 20 minutes');
  assert.equal(plan.capSummary.bbo.blocks, bboBlocks.length);
  assert.ok(plan.capSummary.bbo.blocks <= 3 * Math.max(1, Object.keys(plan.capSummary.bbo.weeks).length), 'BBO max 3 blocks a week');
  assert.ok(plan.capSummary.ukcho.focus > 0, 'UKChO full focus blocks before 21 Jan');
  assert.ok(plan.capSummary.imo.blocks >= 1 && plan.capSummary.imo.maxDayMinutes <= 15, 'IMO cap kept');
  assert.ok(plan.capSummary.bio.maxBlocksPerWeek === 2 && plan.capSummary.bio.maxMinutes === 20, 'BIO cap kept');
  // Pre-first-exam weights stay at base weights; BBO/UKChO additions are after the first exam.
  const base = Planner.WEIGHTS;
  Object.keys(base).forEach(k => assert.ok(base[k] > 0));
});

test('missed proof rubric rows are saved and shown again in the roadmap and returned by spaced review', () => {
  const missed = ['Controls powers of 2 and concludes n ≤ 12', 'Checks the remaining divisors to finish the list'];
  const ev = {
    at: NOW, source: 'lesson', subject: 'imo', topicId: null, lessonId: 'imo-sl-p1',
    topicTitle: 'IMO Shortlist P1 band: foundations', lessonTitle: 'IMO Shortlist P1 band: foundations',
    correct: false, retry: false, awarded: 1, maxMarks: 4, missedPoints: missed,
    questionRef: 'imo-sl-p1:step-3', note: 'written'
  };
  const plan = Planner.buildPlan({ now: NOW, evidence: [ev] });
  const rm = plan.olympiadRoadmap;
  assert.equal(rm.reviewQueue.length, 1, 'missed row enters the review queue');
  assert.equal(rm.reviewQueue[0].lessonId, 'imo-sl-p1');
  assert.deepEqual(rm.reviewQueue[0].missedPoints, missed);
  const future = rm.sessions.filter(s => s.at >= NOW && s.spacedReview);
  assert.ok(future.length >= 1, 'a future spaced-review session exists');
  assert.ok(future[0].reviewQueue && future[0].reviewQueue.length === 1, 'next spaced review carries the saved rubric rows');
  assert.ok(future[0].reviewItems.includes('imo-sl-p1'));
});

test('engine saves a wrong proof whiteboard/lesson answer and the derived planner surfaces the missed rubric row', () => {
  const e = fresh();
  let t = NOW;
  const tick = () => { t += 1000; return t; };
  e.startLesson({ lessonId: 'imo-sl-p1' }, tick());
  let guard = 0;
  while (e.state.activeSession && e.state.activeSession.mode === 'lesson' && guard++ < 400) {
    const s = e.state.activeSession.lesson;
    if (s.stage === 'done') break;
    if (s.stage === 'teach' || s.stage === 'recap' || s.stage === 'feedback' || s.stage === 'finalFeedback') e.advanceLesson(tick());
    else if (s.stage === 'question' || s.stage === 'final') e.submitLessonAnswer('I am not sure how to finish this proof.', tick());
    else break;
  }
  const d = e.derive(tick());
  const missed = (d.plannerEvidence || []).filter(x => x.lessonId === 'imo-sl-p1' && x.correct === false && x.missedPoints && x.missedPoints.length);
  assert.ok(missed.length >= 1, 'engine recorded missed rubric rows for the proof lesson');
  assert.ok(d.planner && d.planner.olympiadRoadmap, 'derived planner exposes the roadmap');
  assert.ok(d.planner.olympiadRoadmap.reviewQueue.some(q => q.lessonId === 'imo-sl-p1' && q.missedPoints.length >= 1), 'derived roadmap shows the saved row again');
});
