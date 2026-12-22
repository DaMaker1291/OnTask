'use strict';
/*
 * Round 29 tests: IChO preparation track, BBO depth, extra real IMO Shortlist
 * problems, four coverage-gap units (4SP1 official-transcript listening, 4EA1
 * Paper 3 coursework, Klara honest set-text labels, 8552 NEA checkable
 * milestones) and the post-UKChO planner balance.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Lesson = require('../../src/core/lesson');
const Bank = require('../../src/core/lesson-bank');
const Tutor = require('../../src/core/ask-tutor');
const Planner = require('../../src/core/planner');
const PastPapers = require('../../src/core/past-papers');
const ExtraData = require('../../src/core/lessons/olympiad-shortlist-extra');

const NOW = new Date(2026, 11, 18, 9, 0, 0).getTime();
const ALL = Bank.allLessons().map(raw => Lesson.cleanLesson(raw, { source: 'builtin' }));
const BY_ID = {};
ALL.forEach(l => { BY_ID[l.id] = l; });
function qsOf(l) { return l.steps.map(s => s.question).concat([l.finalCheck]); }

test('Round 29: IChO prep has 40 original IChO-style lessons across all 10 syllabus areas with reasoning marking and honest sources', () => {
  const prep = ALL.filter(l => /^icho-prep-/.test(l.id));
  assert.equal(prep.length, 40);
  const areas = {};
  const urls = new Set();
  for (const l of prep) {
    assert.equal(l.track, 'icho');
    assert.equal(l.sourceOnly, true);
    assert.match(l.sourceUrl, /^https:\/\//);
    assert.ok(/^https:\/\/(www\.icho2024\.sa|cdn\.prod\.website-files\.com)\//.test(l.sourceUrl), l.id + ' official host prep PDF');
    assert.match(l.sourceNote, /OnTask original IChO-style problem/i);
    assert.match(l.sourceNote, /Not an official IChO/i);
    assert.match(l.sourceNote, /https:\/\/www\.icho\.sk\/files\/syllabus/);
    assert.ok(l.glossary.length >= 3);
    urls.add(l.sourceUrl);
    const area = l.id.replace(/^icho-prep-/, '').replace(/-\d+$/, '');
    areas[area] = (areas[area] || 0) + 1;
    const qs = qsOf(l);
    assert.equal(l.minQuestions, 3);
    assert.equal(qs.length, 3);
    for (const q of qs) {
      assert.equal(q.type, 'written');
      assert.equal(q.requiresReasoning, true, l.id + ' reasoning gate');
      assert.ok(Number(q.logicMinWords) >= 8, l.id + ' reasoning word floor');
      assert.ok(q.model && q.model.length > 40, l.id + ' worked reasoning');
      assert.ok(q.keyPoints && q.keyPoints.length >= 2, l.id + ' rubric');
      assert.ok(q.why && q.reteach, l.id + ' worked solution after attempt');
      assert.equal(Lesson.markAnswer(q, q.model).correct, true, l.id + ' model marks right');
      assert.equal(Lesson.markAnswer(q, '42').correct, false, l.id + ' bare final value fails');
    }
  }
  assert.deepEqual(areas, { stoich: 4, eq: 4, kin: 4, thermo: 4, electro: 4, org: 4, spec: 4, struct: 4, anal: 4, prac: 4 });
  assert.ok(urls.size >= 2, 'style references vary across official prep PDFs');
});

test('Round 29: BBO depth has 16 reasoning lessons using real sample Q33–Q80 once with official answer letters', () => {
  const depth = ALL.filter(l => /^bbo-depth-/.test(l.id));
  assert.equal(depth.length, 16);
  const seen = new Set();
  for (const l of depth) {
    assert.equal(l.track, 'bbo');
    assert.equal(l.sourceOnly, true);
    assert.equal(l.minQuestions, 3);
    assert.match(l.sourceUrl, /BBO_sample_paper\.pdf$/);
    assert.match(l.sourceNote, /official UKBC sample answer key/i);
    assert.match(l.sourceNote, /does not publish mark schemes/i);
    const qs = qsOf(l);
    assert.equal(qs.length, 3);
    for (const q of qs) {
      const m = /^Real BBO sample paper Q(\d+) \[official UKBC answer key - OnTask reasoning task\]:/.exec(q.prompt);
      assert.ok(m, l.id + ' real sample label');
      const n = Number(m[1]);
      assert.ok(n >= 33 && n <= 80, 'Q' + n + ' in depth range');
      assert.ok(!seen.has(n), 'BBO depth Q' + n + ' used once');
      seen.add(n);
      assert.equal(q.type, 'written');
      assert.equal(q.requiresReasoning, true);
      assert.ok(Number(q.logicMinWords) >= 6);
      assert.match(q.model, /^Answer: [A-E]\. Because /);
      assert.equal(Lesson.markAnswer(q, q.model).correct, true, l.id + ' model marks right');
      const letter = q.model.charAt(8);
      assert.equal(Lesson.markAnswer(q, letter).correct, false, l.id + ' bare letter fails');
      assert.equal(Lesson.markAnswer(q, 'Answer: ' + letter + '.').correct, false, l.id + ' bare labelled letter fails');
    }
  }
  assert.equal(seen.size, 48);
  const core = ALL.filter(l => l.track === 'bbo' && !/^bbo-depth-/.test(l.id));
  assert.equal(core.length, 8, 'core BBO sample bank kept');
});

test('Round 29: 12 extra real IMO Shortlist problems are spread across 4 areas with hint ladders that do not leak answers', () => {
  const P = ExtraData.PROBLEMS;
  assert.equal(P.length, 12);
  const areas = {};
  for (const p of P) {
    areas[p.area] = (areas[p.area] || 0) + 1;
    assert.ok([2020, 2021, 2022].includes(p.year));
    assert.match(p.url, /^https:\/\/www\.imo-official\.org\/problems\/IMO20(20|21|22)SL\.pdf$/);
    assert.ok(p.statement && p.statement.length > 40);
    assert.ok(p.answer && p.answer.length >= 1);
    assert.ok(Array.isArray(p.hints) && p.hints.length >= 2, p.id + ' hint ladder');
    assert.ok(p.hints.every(h => h && !String(h).includes(String(p.answer).trim())), p.id + ' hints do not state the answer');
    assert.ok(Array.isArray(p.rubric) && p.rubric.length >= 3);
    assert.match(p.model, /^OnTask worked outline \(not the official solution\)/);
    assert.match(p.officialNote, /not the official/i);
  }
  assert.deepEqual(areas, { Algebra: 3, Combinatorics: 3, Geometry: 3, 'Number theory': 3 });
  const lessons = ALL.filter(l => /^imo-sl-extra-/.test(l.id));
  assert.equal(lessons.length, 4);
  for (const l of lessons) {
    assert.equal(l.track, 'imo');
    assert.equal(l.proofTrack, true);
    assert.equal(l.minQuestions, 3);
    const qs = qsOf(l);
    assert.equal(qs.length, 3);
    assert.ok(qs.every(q => q.type === 'written' && q.requiresReasoning === true && Number(q.logicMinWords) >= 12));
    assert.ok(qs.every(q => /IMO20(20|21|22)SL\.pdf/.test(q.prompt)));
    const a1 = Tutor.ask('Show me the full solution for this problem.', l, { stage: 'question', stepIndex: 0 });
    const a2 = Tutor.ask('What is the answer?', l, { stage: 'question', stepIndex: 0 });
    for (const r of [a1, a2]) {
      assert.match(r.answer, /only give hints/i, l.id + ' Ask hints only');
      assert.match(r.answer, /will not show the full solution upfront/i, l.id + ' Ask no full solution');
      assert.ok(!Lesson.normalizeText(r.answer).includes(Lesson.normalizeText(qs[0].model).slice(0, 60)), l.id + ' Ask must not leak model');
    }
    assert.ok(Planner.CHECKLISTS.imo.some(it => it.id === l.id || it.lessonId === l.id));
  }
});

test('Round 29: Spanish 4SP1 listening lessons teach from the official transcript with clear no-audio wording and full comprehension', () => {
  for (const id of ['spanish-course-b01-listening-practice-1', 'spanish-course-b02-listening-practice-2']) {
    const l = BY_ID[id];
    assert.ok(l, id + ' exists');
    assert.match(l.summary, /no audio file in OnTask/i);
    assert.match(l.steps[0].teach, /There is no audio file in OnTask and no fake recording/i);
    assert.match(l.steps[0].teach, /official transcript/i);
    assert.match(l.steps[0].teach, /Soy Isabel\. Tengo que comprar un regalo para mi hermana/);
    assert.match(l.steps[0].teach, /150 euros/);
    const qs = qsOf(l);
    assert.equal(qs.length, 20);
    const allText = qs.map(q => q.prompt + ' ' + (q.options || []).join(' ') + ' ' + Lesson.displayAnswer(q)).join(' ');
    for (const detail of ['hermana', 'cumpleaños', 'viernes', 'centro comercial', 'móvil', '150']) {
      assert.ok(allText.includes(detail), id + ' comprehension covers ' + detail);
    }
    const real = PastPapers.questionsForLesson(l);
    assert.ok(real.some(q => q.id === 'spa-4sp1-jun2024-q3-listening'), id + ' still includes the real 4SP1/01 question');
    assert.equal(real.length, 8);
  }
});

test('Round 29: 4EA1 Paper 3 is a real coursework unit with planning, drafting, editing guidance and model paragraphs', () => {
  const p3 = ALL.filter(l => l.secret === 'eng-lang-p3-coursework' || (l.specPoint && l.specPoint.indexOf('4EA1/03') === 0));
  assert.ok(p3.length >= 4, 'at least 4 Paper 3 coursework lessons, got ' + p3.length);
  const ids = p3.map(l => l.id);
  assert.ok(ids.includes('english-language-course-p3-coursework-unit-planning'));
  assert.ok(ids.includes('english-language-course-p3-coursework-unit-editing-and-submission'));
  for (const l of p3) {
    assert.match(l.summary, /coursework/i);
    assert.match(l.summary, /no written-paper exam questions/i);
    assert.match(l.steps[0].teach, /Paper 3 is coursework, not a written examination/i);
    assert.match(l.steps[0].teach, /no written-paper past questions/i);
    assert.match(l.steps[0].teach, /Model paragraph/i);
    assert.ok(l.steps.length === 19 && l.finalCheck);
    for (const q of PastPapers.questionsForLesson(l)) {
      assert.equal(q.real, true);
      assert.ok(q.code === '4EA1' && /^4EA1\/0[12]$/.test(q.paperCode), l.id + ' same-skill real Paper 1/2 only');
    }
  }
  const planning = BY_ID['english-language-course-p3-coursework-unit-planning'];
  assert.match(planning.steps[0].teach, /quotation bank/i);
  assert.match(planning.steps[0].teach, /thesis/i);
  assert.match(planning.steps[0].teach, /draft a paragraph|drafting|redraft/i);
  const editing = BY_ID['english-language-course-p3-coursework-unit-editing-and-submission'];
  assert.match(editing.steps[0].teach, /Editing checklist/i);
  assert.match(editing.steps[0].teach, /show-not-tell/i);
});

test('Round 29: every Klara and the Sun lesson is labelled honestly as a new set text with no 2023–2025 paper', () => {
  const klara = ALL.filter(l => l.id.indexOf('klara-') >= 0 && l.subject === 'English Literature');
  assert.ok(klara.length >= 18, 'all Klara lessons present, got ' + klara.length);
  for (const l of klara) {
    assert.match(l.summary, /new 4ET1 set text/i, l.id + ' summary label');
    assert.match(l.summary, /not labelled as (a )?past papers?/i, l.id + ' summary no-past-paper label');
    assert.match(l.steps[0].teach, /no 2023–2025 4ET1 past-paper question exists/i, l.id + ' teach label');
  }
  const claimed = PastPapers.ALL_QUESTIONS.filter(q => q.real && /Klara and the Sun/i.test(q.prompt || ''));
  assert.equal(claimed.length, 0);
});

test('Round 29: 8552 NEA unit has checkable milestones across research, specification, design ideas, development, making and evaluation', () => {
  const nea = ALL.filter(l => l.dtSection === 'nea' || l.unit === 'nea');
  assert.equal(nea.length, 12);
  const stages = new Set();
  for (const l of nea) {
    assert.ok(Array.isArray(l.neaMilestones) && l.neaMilestones.length === 1, l.id + ' has a checkable milestone');
    const m = l.neaMilestones[0];
    assert.ok(['research', 'specification', 'design ideas', 'development', 'making', 'evaluation'].includes(m.stage), l.id + ' stage');
    assert.ok(m.title && m.evidence && Array.isArray(m.doneWhen) && m.doneWhen.length >= 2, l.id + ' evidence and done-when checks');
    assert.ok(l.recap.points.some(p => /NEA milestone \(/.test(p)), l.id + ' recap shows milestone');
    assert.ok(l.recap.points.some(p => /Done when:/i.test(p)), l.id + ' recap shows checkable done-when');
    stages.add(m.stage);
  }
  assert.equal(stages.size, 6, 'all six NEA stages covered');
  const topic = Planner.CHECKLISTS['design-technology'].find(t => t.id === 'dt8552-nea');
  assert.ok(topic && /checkable milestones/i.test(topic.title));
});

test('Round 29: planner keeps January trials and UKChO priority, then balances IChO, BBO and IMO after 21 Jan', () => {
  const plan = Planner.buildPlan({ now: NOW });
  const ichoBlocks = plan.blocks.filter(b => b.kind === 'icho' || (b.kind === 'mock' && b.subject === 'icho'));
  const before21 = ichoBlocks.filter(b => b.dateKey <= '2027-01-21');
  assert.ok(before21.length >= 1);
  assert.ok(before21.every(b => b.kind === 'mock' || /^ukcho-r1-/.test(String(b.resource && b.resource.lessonId || ''))), 'planner work up to 21 Jan is UKChO only');
  assert.ok(plan.capSummary.ukcho.focus > 0, 'UKChO focus block 15-21 Jan');
  assert.equal(plan.capSummary.imo.maxDayMinutes <= 15, true);
  assert.equal(plan.capSummary.bio.maxBlocksPerWeek, 2);
  assert.equal(plan.capSummary.bbo.maxBlocksPerWeek, 3);
  const rm = plan.olympiadRoadmap;
  assert.equal(rm.totalHours, 112);
  assert.equal(rm.totalSessions, 112);
  const post = rm.sessions.filter(s => s.dateKey >= '2027-01-22');
  const icho = post.filter(s => /^icho-prep-/.test(s.lessonId));
  const bbo = post.filter(s => /^bbo-depth-/.test(s.lessonId));
  const imo = post.filter(s => /^imo-/.test(s.lessonId));
  assert.ok(icho.length >= 24, 'IChO prep gets a sensible post-UKChO weight, got ' + icho.length);
  assert.ok(bbo.length >= 8, 'BBO depth gets a post-UKChO weight, got ' + bbo.length);
  assert.ok(imo.length >= 40, 'IMO keeps the largest post-UKChO weight, got ' + imo.length);
  assert.ok(imo.length > icho.length && icho.length > bbo.length, 'weights: IMO > IChO > BBO');
  for (const s of post) {
    assert.ok(BY_ID[s.lessonId], 'roadmap lesson exists: ' + s.lessonId);
    assert.ok((Planner.CHECKLISTS[s.checklistSubject] || []).some(it => it.id === s.checklistId), 'roadmap checklist tie: ' + s.lessonId);
  }
  assert.ok(Planner.CHECKLISTS.icho.slice(0, 4).every(it => /^ukcho-r1-/.test(it.id)), 'UKChO stays first in the IChO checklist order');
});
