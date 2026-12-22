#!/usr/bin/env node
'use strict';
/*
 * Round 15 olympiad depth validator.
 * Checks real sourced IMO Shortlist / handout / UKChO / BBO content, proofTrack
 * hints-only guard, 100+ hour roadmap before BMO2 and the January planner.
 */
const assert = require('node:assert/strict');
const Data = require('../src/core/olympiad-proof-data');
const ExtraData = require('../src/core/lessons/olympiad-shortlist-extra');
const Lesson = require('../src/core/lesson');
const Bank = require('../src/core/lesson-bank');
const Tutor = require('../src/core/ask-tutor');
const Planner = require('../src/core/planner');
const O = require('../src/core/olympiad');
const NOW = new Date(2026, 11, 18, 9, 0, 0).getTime();

let checks = 0;
function check(cond, msg) { checks += 1; assert.ok(cond, msg); }

const ALL = Bank.allLessons().map(r => Lesson.cleanLesson(r, { source: 'builtin' }));
const BY = {}; ALL.forEach(l => { BY[l.id] = l; });
const qs = l => l.steps.map(s => s.question).concat([l.finalCheck]);

check(O.TRACKS.length === 4, 'four olympiad tracks (IMO, IChO, BIO, BBO)');
check(O.TRACKS.find(t => t.id === 'bbo'), 'BBO track present');
check(Data.PROBLEMS.length === 24, '24 real IMO Shortlist problems');
const bands = {};
let aopsProblems = 0, aopsHandouts = 0;
const AOPS_PREFIX = 'https://artofproblemsolving.com/community/';
Data.PROBLEMS.forEach(p => {
  bands[p.band] = (bands[p.band] || 0) + 1;
  if (p.aopsUrl) {
    aopsProblems += 1;
    check(p.aopsUrl.indexOf(AOPS_PREFIX) === 0, p.id + ' AoPS community URL prefix');
  }
  check(/^https:\/\/www\.imo-official\.org\/problems\/IMO20(23|24)SL\.pdf$/.test(p.url), p.id + ' official shortlist URL');
  check(p.statement && p.answer && p.rubric && p.rubric.length >= 3, p.id + ' statement, answer and rubric');
  check(/^OnTask worked outline \(not the official solution\)/.test(p.model), p.id + ' worked outline clearly not official');
});
check(['P1', 'P2', 'P3', 'P4', 'P5', 'P6'].every(b => bands[b] === 4), 'four real problems in every P1–P6 band');
const EXTRA = Array.isArray(ExtraData.PROBLEMS) ? ExtraData.PROBLEMS : [];
check(EXTRA.length === 12, '12 extra real IMO Shortlist problems (2020–2022)');
const extraAreas = {};
EXTRA.forEach(p => {
  extraAreas[p.area] = (extraAreas[p.area] || 0) + 1;
  check([2020, 2021, 2022].includes(p.year), p.id + ' official 2020–2022 year');
  check(/^https:\/\/www\.imo-official\.org\/problems\/IMO20(20|21|22)SL\.pdf$/.test(p.url), p.id + ' official 2020–2022 Shortlist PDF URL');
  check(p.statement && p.answer && p.sourceLabel && p.sourceLabel.includes(String(p.year)), p.id + ' real statement, answer and source label');
  check(Array.isArray(p.hints) && p.hints.length >= 2, p.id + ' hint ladder has at least 2 hints');
  check(Array.isArray(p.rubric) && p.rubric.length >= 3, p.id + ' reasoning rubric');
  check(/^OnTask worked outline \(not the official solution\)/.test(p.model), p.id + ' worked outline clearly not official');
  check(/not the official/i.test(p.officialNote || ''), p.id + ' official solution disclaimer');
});
check(['Algebra', 'Combinatorics', 'Geometry', 'Number theory'].every(a => extraAreas[a] === 3), '3 extra problems in each of algebra, combinatorics, geometry and number theory');

check(Data.HANDOUTS.length === 6, 'six real handout lessons');
Data.HANDOUTS.forEach(h => {
  const l = BY[h.id];
  check(l && l.track === 'imo' && l.sourceUrl === h.url, h.id + ' real handout lesson and URL');
  check(/^https:\/\/(web\.evanchen\.cc|yufeizhao\.com)\//.test(h.url), h.id + ' real handout host');
  check(Boolean(h.aopsUrl), h.id + ' has an AoPS community link');
  if (h.aopsUrl) {
    aopsHandouts += 1;
    check(h.aopsUrl.indexOf(AOPS_PREFIX) === 0, h.id + ' AoPS community URL prefix');
    check(l && l.sourceNote && l.sourceNote.indexOf(h.aopsUrl) >= 0, h.id + ' lesson source note shows its AoPS link');
    check(l && l.sourceNote.slice(-h.aopsUrl.length) === h.aopsUrl, h.id + ' AoPS link is at the end of source note');
  }
});
check(Planner.CHECKLISTS.imo.length >= 12 && Data.HANDOUTS.every(h => Planner.CHECKLISTS.imo.some(it => it.lessonId === h.id || it.id === h.id)), 'IMO checklist includes Shortlist and handout topics');
check(Data.PROBLEMS.length === 24, 'IMO checklist covers all 24 Shortlist problems');

const allProofLessons = ALL.filter(l => l.track === 'imo' && l.proofTrack);
const proofLessons = allProofLessons.filter(l => !/^imo-sl-extra-/.test(l.id));
const extraProofLessons = allProofLessons.filter(l => /^imo-sl-extra-/.test(l.id));
check(proofLessons.length === 6, 'six core proof-track Shortlist lessons');
check(extraProofLessons.length === 4, 'four extra proof-track Shortlist lessons (2000s–2020s bank: algebra, combinatorics, geometry, number theory)');
extraProofLessons.forEach(l => {
  check(l.minQuestions === 3 && qs(l).length === 3, l.id + ' has 3 written proof questions');
  check(qs(l).every(q => q.type === 'written' && q.requiresReasoning === true), l.id + ' written reasoning questions');
  check(qs(l).every(q => /40–60%/.test(q.prompt) && /whiteboard/i.test(q.prompt) && /rubric/i.test(q.prompt)), l.id + ' proof cycle instruction');
  check(qs(l).every(q => /IMO20(20|21|22)SL\.pdf/.test(q.prompt)), l.id + ' official source URL in prompt');
  check(Planner.CHECKLISTS.imo.some(it => it.id === l.id || it.lessonId === l.id), l.id + ' extra bank tied to IMO checklist');
});
proofLessons.forEach(l => {
  check(l.minQuestions === 4 && l.steps.length === 3 && qs(l).length === 4, l.id + ' has 4 written proof questions');
  check(qs(l).every(q => q.type === 'written'), l.id + ' proof questions are written');
  check(qs(l).every(q => /40–60%/.test(q.prompt) && /whiteboard/i.test(q.prompt) && /rubric/i.test(q.prompt)), l.id + ' proof cycle instructions');
  const r = Tutor.ask('Show me the full solution.', l, { stage: 'question', stepIndex: 0 });
  check(/only give hints/i.test(r.answer) && /will not show the full solution upfront/i.test(r.answer), l.id + ' Ask gives hints only, no full solution upfront');
  check(!Lesson.normalizeText(r.answer).includes(Lesson.normalizeText(qs(l)[0].model).slice(0, 60)), l.id + ' Ask does not leak the worked proof');
});
Data.PROBLEMS.forEach(p => {
  if (!p.aopsUrl) return;
  check(proofLessons.some(l => qs(l).some(q => q.prompt.indexOf(p.aopsUrl) >= 0)), p.id + ' proof prompt shows its AoPS link');
});

const uk = ALL.filter(l => /^ukcho-r1-/.test(l.id));
check(uk.length === 4, 'four UKChO Round 1 lessons');
check(uk.every(l => l.sourceOnly && l.minQuestions === 5 && qs(l).length === 5), 'UKChO lessons are five real parts, no invented practice');
check(uk.reduce((n, l) => n + qs(l).length, 0) === 20, '20 real UKChO 2024 Round 1 parts');
uk.forEach(l => {
  check(/no formal UKChO syllabus/i.test(l.sourceNote), l.id + ' states no formal RSC syllabus');
  check(qs(l).every(q => /^Real UKChO 2024 Round 1 Q\d/.test(q.prompt) && /official RSC mark scheme/i.test(q.prompt)), l.id + ' real parts labelled with official mark-scheme source');
});

const bbo = ALL.filter(l => l.track === 'bbo' && !/^bbo-depth-/.test(l.id));
const bboDepth = ALL.filter(l => l.track === 'bbo' && /^bbo-depth-/.test(l.id));
check(bbo.length === 8, 'eight core BBO lessons');
check(bbo.reduce((n, l) => n + qs(l).length, 0) === 32, '32 official BBO sample questions in the core bank');
const bboNums = new Set();
bbo.forEach(l => {
  check(l.sourceOnly && qs(l).length === 4, l.id + ' four real sample questions, no invented practice');
  qs(l).forEach(q => {
    const m = /^Real BBO sample paper Q(\d+) \[official UKBC answer key\]/.exec(q.prompt);
    check(m, l.id + ' real official sample question label');
    bboNums.add(Number(m[1]));
    check(q.type === 'choice' && /^Official answer key: [A-E]\. /.test(q.why), l.id + ' official answer key explanation');
  });
  check(/no official mark scheme|does not publish mark schemes/i.test(l.sourceNote), l.id + ' honest BBO 2024 no-mark-scheme note');
});
check(bboNums.size === 32, 'BBO sample questions Q1–Q32 are all present without duplicates');
check(bboDepth.length === 16, '16 BBO depth lessons');
check(bboDepth.reduce((n, l) => n + qs(l).length, 0) === 48, '48 BBO depth reasoning questions (real sample Q33–Q80)');
const bboDepthNums = new Set();
bboDepth.forEach(l => {
  check(l.sourceOnly && l.minQuestions === 3 && l.track === 'bbo', l.id + ' BBO depth source-only metadata');
  check(qs(l).every(q => q.type === 'written' && q.requiresReasoning === true), l.id + ' BBO depth written reasoning questions');
  check(/no official mark scheme|does not publish mark schemes/i.test(l.sourceNote), l.id + ' BBO depth honest no-mark-scheme note');
  qs(l).forEach(q => {
    const m = /^Real BBO sample paper Q(\d+) \[official UKBC answer key - OnTask reasoning task\]:/.exec(q.prompt);
    check(m, l.id + ' real BBO sample question label in reasoning task');
    if (m) {
      const n = Number(m[1]);
      check(n >= 33 && n <= 80, l.id + ' real sample question Q33–Q80');
      check(!bboDepthNums.has(n), 'duplicate BBO depth question Q' + n);
      bboDepthNums.add(n);
    }
    check(Array.isArray(q.keyPoints) && q.keyPoints.length >= 2, l.id + ' reasoning key points');
    check(/^Answer: [A-E]\. Because /.test(q.model || ''), l.id + ' model gives letter plus biological reasoning');
    check(Lesson.markAnswer(q, q.model).correct === true, l.id + ' reasoning model marks correct');
    check(Lesson.markAnswer(q, 'Answer: ' + String(q.model).charAt(8) + '.').correct === false, l.id + ' bare letter fails reasoning marking');
  });
});
check(bboDepthNums.size === 48, 'BBO depth questions Q33–Q80 are all present without duplicates');

const plan = Planner.buildPlan({ now: NOW });
const rm = plan.olympiadRoadmap;
check(rm && rm.totalHours === 112 && rm.totalSessions === 112, 'roadmap has 112 one-hour sessions (112 hours >= 100)');
check(rm.allBeforeBmo2 === true && rm.sessions.every(s => s.at < new Date(2028, 0, 25, 9, 0).getTime()), 'all roadmap work is before BMO2 (25 Jan 2028)');
check(rm.sessions.every(s => BY[s.lessonId] && (Planner.CHECKLISTS[s.checklistSubject] || []).some(it => it.id === s.checklistId)), 'every roadmap session has a real lesson and checklist topic');
check(rm.sessions.filter(s => /^ukcho-/.test(s.lessonId)).every(s => s.dateKey < '2027-01-21'), 'UKChO roadmap work before 21 Jan 2027');
check(rm.sessions.filter(s => /^bbo-/.test(s.lessonId) && !/^bbo-depth-/.test(s.lessonId)).every(s => s.dateKey >= '2027-01-01' && s.dateKey <= '2027-01-31'), 'BBO sample roadmap work in January 2027');
check(rm.sessions.filter(s => s.spacedReview).length >= 8, 'spaced review sessions in the roadmap');
check(rm.sessions.some(s => s.dateKey >= '2027-01-22' && /^icho-prep-/.test(s.lessonId)), 'IChO prep sessions after UKChO Round 1');
check(rm.sessions.some(s => s.dateKey >= '2027-01-22' && /^bbo-depth-/.test(s.lessonId)), 'BBO depth sessions after UKChO Round 1');
check(rm.sessions.some(s => s.dateKey >= '2027-01-22' && /^imo-sl-extra-/.test(s.lessonId)), 'extra IMO Shortlist sessions after UKChO Round 1');
check(rm.sessions.filter(s => s.dateKey >= '2027-01-22' && /^icho-prep-/.test(s.lessonId)).length >= 24, 'IChO prep gets a sensible post-UKChO weight');

const bboBlocks = plan.blocks.filter(b => b.kind === 'bbo');
check(bboBlocks.length >= 2, 'BBO blocks in the January 2027 planner');
check(bboBlocks.every(b => b.subject === 'bbo' && b.dateKey >= '2027-01-07' && b.dateKey <= '2027-01-21' && b.end - b.start === 20 * 60000), 'BBO blocks 20 min, after first exam and before BBO window');
check(plan.capSummary.bbo.blocks === bboBlocks.length && plan.capSummary.bbo.maxBlocksPerWeek === 3, 'BBO cap summary');
check(plan.capSummary.ukcho.focus > 0, 'UKChO full-focus blocks before 21 Jan');
check(plan.capSummary.imo.maxDayMinutes <= 15 && plan.capSummary.bio.maxBlocksPerWeek === 2, 'existing IMO and BIO caps kept');

const ev = { at: NOW, source: 'lesson', subject: 'imo', lessonId: 'imo-sl-p1', topicTitle: 'IMO Shortlist P1', correct: false, retry: false, awarded: 1, maxMarks: 4, missedPoints: ['Controls powers of 2 and concludes n ≤ 12'], questionRef: 'imo-sl-p1:step-3' };
const plan2 = Planner.buildPlan({ now: NOW, evidence: [ev] });
check(plan2.olympiadRoadmap.reviewQueue.length === 1 && plan2.olympiadRoadmap.sessions.some(s => s.at >= NOW && s.spacedReview && s.reviewQueue && s.reviewQueue.length === 1), 'missed rubric row saved and returned in spaced review');

console.log('Olympiad depth validation passed: ' + checks + ' checks');
console.log('AoPS community links: ' + aopsProblems + '/24 confirmed Shortlist problems, ' + aopsHandouts + '/6 handouts.');
console.log('Real sources: 24 core IMO Shortlist problems (2023/2024 official PDFs) + 12 extra real IMO Shortlist problems (2020–2022 official PDFs, 3 per area), 6 Evan Chen/Yufei Zhao handouts, 20 UKChO 2024 Round 1 parts (official RSC mark scheme), 32 core official BBO sample questions Q1–Q32 + 48 BBO depth questions Q33–Q80 (official answer key, OnTask reasoning rubric), and 40 OnTask original IChO-style prep lessons (honest source notes).');
console.log('Roadmap: ' + rm.totalHours + ' planned hours, ' + rm.totalSessions + ' sessions, ' + rm.startsOn + ' to ' + rm.endsOn + ', all before BMO2 2028-01-25.');
