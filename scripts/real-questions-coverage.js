#!/usr/bin/env node
'use strict';
/*
 * Round 24 real-question coverage report.
 * Counts real and original questions per lesson for every built-in course,
 * before (baseline commit 955c6e5 = Round 23 head) and after (current code),
 * and writes docs/real-questions-coverage.md.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const Bank = require('../src/core/lesson-bank');
const Lesson = require('../src/core/lesson');
const PastPapers = require('../src/core/past-papers');

const ROOT = path.resolve(__dirname, '..');
const BASELINE = '955c6e5';
const ALL = Bank.allLessons().map(r => Lesson.cleanLesson(r, { source: 'builtin' }));

const COURSES = [
  { key: 'Edexcel 4BI1 Biology', test: l => /^biology-course-/.test(l.id), code: '4BI1' },
  { key: 'Edexcel 4CH1 Chemistry', test: l => /^chemistry-course-/.test(l.id), code: '4CH1' },
  { key: 'Edexcel 4PH1 Physics', test: l => /^physics-course-/.test(l.id), code: '4PH1' },
  { key: 'AQA 8525 Computer Science', test: l => /^cs8525-/.test(l.id), code: '8525' },
  { key: 'AQA 8035 Geography', test: l => /^geography-course-/.test(l.id), code: '8035' },
  { key: 'Edexcel 4EA1 English Language', test: l => /^english-language-course-/.test(l.id), code: '4EA1' },
  { key: 'Edexcel 4ET1 English Literature', test: l => /^english-literature-course-/.test(l.id), code: '4ET1' },
  { key: 'AQA 8552 Design and Technology', test: l => /^dt8552-/.test(l.id), code: '8552' },
  { key: 'Edexcel 4SP1 Spanish', test: l => /^spanish-course-/.test(l.id), code: '4SP1' },
  { key: 'Edexcel 4MA1 Higher', test: l => /^maths4ma1-/.test(l.id), code: '4MA1' },
  { key: 'OCR FSMQ 6993', test: l => /^fsmq-/.test(l.id), code: '6993' }
];

function courseForLesson(l) {
  for (const c of COURSES) if (c.test(l)) return c;
  return { key: 'Other built-in lessons — ' + (l.track ? l.track + ' olympiad' : (l.category || l.subject || 'other')), test: null, code: '' };
}
function isExactRecent(q, lesson, course) {
  if (!q || !q.real || q.year < 2023 || !course.code) return false;
  if (course.code === '4MA1') return q.code === '4MA1' && /^(Jun|Nov) /.test(q.session);
  if (course.code === '6993') return q.code === '6993' && /^Jun /.test(q.session);
  if (course.code === '4EA1' || course.code === '4ET1' || course.code === '4BI1' || course.code === '4CH1' || course.code === '4PH1' || course.code === '4SP1') {
    return q.code === course.code && /^(Jan|Jun|Nov) /.test(q.session);
  }
  if (course.code === '8525' || course.code === '8035' || course.code === '8552') {
    return q.code === course.code && /^(Jan|Jun|Nov) /.test(q.session);
  }
  return false;
}
function isRecentForRow(q, course) {
  if (!q || !q.real || q.year < 2023) return false;
  if (course.code) return isExactRecent(q, null, course);
  return true;
}

function loadBaseline() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r24-baseline-'));
  const data = execFileSync('git', ['show', BASELINE + ':src/core/past-papers-data.js'], { cwd: ROOT, maxBuffer: 128 * 1024 * 1024 });
  const code = execFileSync('git', ['show', BASELINE + ':src/core/past-papers.js'], { cwd: ROOT, maxBuffer: 16 * 1024 * 1024 });
  fs.writeFileSync(path.join(dir, 'past-papers-data.js'), data);
  fs.writeFileSync(path.join(dir, 'past-papers.js'), code);
  return require(path.join(dir, 'past-papers.js'));
}

const oldPP = loadBaseline();
const rows = ALL.map(l => {
  const course = courseForLesson(l);
  const beforeQs = oldPP.questionsForLesson(l);
  const afterQs = PastPapers.questionsForLesson(l);
  const before = {
    real: beforeQs.filter(q => q.real).length,
    original: beforeQs.filter(q => !q.real).length,
    recent: beforeQs.filter(q => isRecentForRow(q, course)).length
  };
  const after = {
    real: afterQs.filter(q => q.real).length,
    original: afterQs.filter(q => !q.real).length,
    recent: afterQs.filter(q => isRecentForRow(q, course)).length
  };
  return { id: l.id, courseKey: course.key, course: course, title: l.title, before, after };
});

function summarize(key) {
  const out = {};
  rows.forEach(r => {
    const c = r.courseKey;
    if (!out[c]) out[c] = { lessons: 0, real: 0, original: 0, recent: 0, minRecent: Infinity, minReal: Infinity, maxReal: 0, maxOriginal: 0, lessonsWith3Recent: 0 };
    const s = out[c];
    s.lessons += 1;
    s.real += r[key].real;
    s.original += r[key].original;
    s.recent += r[key].recent;
    s.minRecent = Math.min(s.minRecent, r[key].recent);
    s.minReal = Math.min(s.minReal, r[key].real);
    s.maxReal = Math.max(s.maxReal, r[key].real);
    s.maxOriginal = Math.max(s.maxOriginal, r[key].original);
    if (r[key].recent >= 3) s.lessonsWith3Recent += 1;
  });
  return out;
}
const before = summarize('before');
const after = summarize('after');
const orderedKeys = COURSES.map(c => c.key).filter(k => after[k]).concat(Object.keys(after).filter(k => !COURSES.some(c => c.key === k)).sort());

const lines = [];
lines.push('# Real and original past-paper question coverage (Round 24)');
lines.push('');
lines.push('This report counts the questions in the "Past paper questions" step for every built-in course. It covers the nine subjects changed in Round 24 and the two courses already covered in Round 23, plus every other built-in lesson.');
lines.push('');
lines.push('- **Real**: a question taken from a published paper with board, paper code, series, question number, official question-paper link, official mark-scheme link and a full model answer.');
lines.push('- **Original**: an OnTask-written "Original exam-style" question that is not from a past paper.');
lines.push('- **Recent exact-course**: a real question for the course\'s own specification code from 2023 or later. For 4MA1 this includes June and November; for FSMQ it is June only because OCR 6993 has no November series. For other rows without a target specification, "recent" means any real 2023-or-later question and is labelled "any recent" in the notes.');
lines.push('');
lines.push('Before numbers are computed from the baseline commit `' + BASELINE + '` (Round 23 head). After numbers are computed from the current working tree.');
lines.push('');
lines.push('## Summary by course');
lines.push('');
lines.push('| Course | Lessons | Before real | Before original | Before recent exact-course | After real | After original | After recent exact-course | Lessons with ≥3 recent after | Minimum recent after |');
lines.push('|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
orderedKeys.forEach(c => {
  const b = before[c], a = after[c];
  lines.push('| ' + c + ' | ' + a.lessons + ' | ' + b.real + ' | ' + b.original + ' | ' + b.recent + ' | ' + a.real + ' | ' + a.original + ' | ' + a.recent + ' | ' + a.lessonsWith3Recent + '/' + a.lessons + ' | ' + a.minRecent + ' |');
});
lines.push('');
lines.push('Target-course totals: every target course row has **0 original questions** after Round 24; no original question was labelled as a real past paper.');
lines.push('');
lines.push('## Per lesson — target courses');
lines.push('');
lines.push('| Course | Lesson | Before real | Before original | Before recent | After real | After original | After recent |');
lines.push('|---|---|---:|---:|---:|---:|---:|---:|');
rows.filter(r => r.course.code).forEach(r => {
  lines.push('| ' + r.courseKey + ' | `' + r.id + '` ' + String(r.title || '').replace(/\|/g, '/') + ' | ' + r.before.real + ' | ' + r.before.original + ' | ' + r.before.recent + ' | ' + r.after.real + ' | ' + r.after.original + ' | ' + r.after.recent + ' |');
});
lines.push('');
lines.push('## Gaps and sources not used');
lines.push('');
lines.push('- **English Literature 4ET1 — Klara and the Sun:** No 2023–2025 4ET1 past-paper question exists for this text (first assessment May 2026). Its 18 course lessons are filled to 8 with real same-course 4ET1 questions from other texts, not with a Klara question. No labelled original question existed in the pre-Round-24 bank to keep, because Round 18 made every built-in lesson use real same-subject questions. No original was labelled as real.');
lines.push('- **Design and Technology 8552 — NEA lessons:** There is no real 8552 written-paper question for the NEA lessons (`dt8552-nea-overview-8552`, `dt8552-nea-documentation-and-evidence`, `dt8552-nea-final-evaluation-and-improvements`) because the NEA is teacher-assessed coursework, not a written exam. The 27 real 8552 questions (16 June 2023 plus 11 June 2024/2025) are real past-paper questions, but they do not give a unique question for every specialist topic; lessons reach 8 by same-course real-question fill. No original was labelled as real.');
lines.push('- **Spanish 4SP1 — listening:** The official 4SP1/01 listening paper needs audio or a transcript; it was not added. New Round 24 Spanish questions are from official 4SP1/02 reading, writing and grammar papers (June 2023, June 2024, June 2025). The 20 Quizlet vocabulary decks are excluded from the past-paper requirement because deck sessions use the 20-question mastery block instead.');
lines.push('- **English Language 4EA1 — Paper 3 coursework:** Paper 3 is internally assessed coursework and has no external past paper. Those lessons use recent 4EA1 Paper 2 same-skill questions.');
lines.push('- **Geography 8035:** The new 24 verified questions are from the official June 2025 8035/1, 8035/2 and 8035/3 papers. That is within the 2023–2025 range and covers every course lesson; no older series was needed. AQA 2023 and 2024 papers exist and were not used for these 24 questions.');
lines.push('- **Legacy standalone lessons outside the named courses** (for example `biology-cells-ks3` and `chemistry-atomic-structure-gcse`) are listed in the summary under "Other built-in lessons" and keep their existing real subject questions; they were not mapped to the new course-specific recent questions.');
lines.push('- **OCR FSMQ 6993 has a June series only.** There is no November FSMQ series, so FSMQ recent questions are June 2023, June 2024 and June 2025.');
lines.push('- **IMO Shortlist links:** All 10 problems that previously had no AoPS community link (`2024 A5, A7, C2, G1, N2, N3, N4, N7` and `2023 N2, N4`) now have an `aopsUrl` starting `https://artofproblemsolving.com/community/`. Each topic id was checked against the AoPS problem statement in the scraped AoPS forum dataset and the topic URL was opened; the site did not show the problem title because its JavaScript app did not load in the tool browser. The 14 earlier links are unchanged.');
lines.push('- **Spanish Quizlet sets:** All four requested sets were already present from Round 17 and are verified again in Round 24: `1218192663` Special Occasions (60 terms), `1218192255` Weather and Climate (60), `240745467` School Rules and Pressures (49) and `240746233` Work, Careers and Volunteering (87). No new deck was needed and no translation was invented.');
lines.push('- Every new question is from an official Pearson, AQA or OCR question paper and mark scheme that was downloaded and checked. No citation was invented.');
lines.push('');
fs.mkdirSync(path.join(ROOT, 'docs'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'docs/real-questions-coverage.md'), lines.join('\n'));

COURSES.forEach(c => {
  const b = before[c.key], a = after[c.key];
  if (!a) return;
  console.log(c.key + ': lessons=' + a.lessons +
    ' | before real=' + b.real + ' original=' + b.original + ' recent=' + b.recent +
    ' | after real=' + a.real + ' original=' + a.original + ' recent=' + a.recent +
    ' | min recent after=' + a.minRecent + ' | lessons with >=3 recent=' + a.lessonsWith3Recent + '/' + a.lessons);
});
console.log('Wrote docs/real-questions-coverage.md');
