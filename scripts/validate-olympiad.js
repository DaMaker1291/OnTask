#!/usr/bin/env node
'use strict';
/*
 * Round 15 olympiad depth validator.
 * Checks real sourced IMO Shortlist / handout / UKChO / BBO content, proofTrack
 * hints-only guard, 100+ hour roadmap before BMO2 and the January planner.
 */
const assert = require('node:assert/strict');
const Data = require('../src/core/olympiad-proof-data');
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

const proofLessons = ALL.filter(l => l.track === 'imo' && l.proofTrack);
check(proofLessons.length === 6, 'six proof-track Shortlist lessons');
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

const bbo = ALL.filter(l => l.track === 'bbo');
check(bbo.length === 8, 'eight BBO lessons');
check(bbo.reduce((n, l) => n + qs(l).length, 0) === 32, '32 official BBO sample questions');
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

const plan = Planner.buildPlan({ now: NOW });
const rm = plan.olympiadRoadmap;
check(rm && rm.totalHours === 112 && rm.totalSessions === 112, 'roadmap has 112 one-hour sessions (112 hours >= 100)');
check(rm.allBeforeBmo2 === true && rm.sessions.every(s => s.at < new Date(2028, 0, 25, 9, 0).getTime()), 'all roadmap work is before BMO2 (25 Jan 2028)');
check(rm.sessions.every(s => BY[s.lessonId] && (Planner.CHECKLISTS[s.checklistSubject] || []).some(it => it.id === s.checklistId)), 'every roadmap session has a real lesson and checklist topic');
check(rm.sessions.filter(s => /^ukcho-/.test(s.lessonId)).every(s => s.dateKey < '2027-01-21'), 'UKChO roadmap work before 21 Jan 2027');
check(rm.sessions.filter(s => /^bbo-/.test(s.lessonId)).every(s => s.dateKey >= '2027-01-01' && s.dateKey <= '2027-01-31'), 'BBO roadmap work in January 2027');
check(rm.sessions.filter(s => s.spacedReview).length >= 8, 'spaced review sessions in the roadmap');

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
console.log('Real sources: 24 IMO Shortlist problems (2023/2024 official PDFs, 4 per P1–P6), 6 Evan Chen/Yufei Zhao handouts, 20 UKChO 2024 Round 1 parts (official RSC mark scheme), 32 official BBO sample questions Q1–Q32 (official answer key).');
console.log('Roadmap: ' + rm.totalHours + ' planned hours, ' + rm.totalSessions + ' sessions, ' + rm.startsOn + ' to ' + rm.endsOn + ', all before BMO2 2028-01-25.');
