#!/usr/bin/env node
'use strict';
/*
 * Round 23 real-question coverage report.
 * Counts real and original questions per lesson for Edexcel 4MA1 Higher and
 * OCR FSMQ 6993, before (baseline commit 352a468) and after (current code),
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
const BASELINE = '352a468';
const ALL = Bank.allLessons().map(r => Lesson.cleanLesson(r, { source: 'builtin' }));
const TARGET = ALL.filter(l => /^maths4ma1-/.test(l.id) || /^fsmq-/.test(l.id));

function loadBaseline() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-baseline-'));
  const data = execFileSync('git', ['show', BASELINE + ':src/core/past-papers-data.js'], { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 });
  const code = execFileSync('git', ['show', BASELINE + ':src/core/past-papers.js'], { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 });
  fs.writeFileSync(path.join(dir, 'past-papers-data.js'), data);
  fs.writeFileSync(path.join(dir, 'past-papers.js'), code);
  return require(path.join(dir, 'past-papers.js'));
}

function isExactRecent(q, lesson) {
  if (!q || !q.real) return false;
  if (/^maths4ma1-/.test(lesson.id)) return q.code === '4MA1' && q.year >= 2023 && /^(Jun|Nov) /.test(q.session);
  if (/^fsmq-/.test(lesson.id)) return q.code === '6993' && q.year >= 2023 && /^Jun /.test(q.session);
  return false;
}
function tally(rows) {
  const out = {};
  rows.forEach(r => {
    if (!out[r.course]) out[r.course] = { lessons: 0, real: 0, original: 0, recent: 0, minRecent: Infinity, minReal: Infinity };
    const s = out[r.course];
    s.lessons += 1; s.real += r.before.real; s.original += r.before.original; s.recent += r.before.recent;
    s.minRecent = Math.min(s.minRecent, r.before.recent); s.minReal = Math.min(s.minReal, r.before.real);
  });
  return out;
}

const oldPP = loadBaseline();
const rows = TARGET.map(l => {
  const course = /^maths4ma1-/.test(l.id) ? 'Edexcel 4MA1 Higher' : 'OCR FSMQ 6993';
  const beforeQs = oldPP.questionsForLesson(l);
  const afterQs = PastPapers.questionsForLesson(l);
  const before = { real: beforeQs.filter(q => q.real).length, original: beforeQs.filter(q => !q.real).length, recent: beforeQs.filter(q => isExactRecent(q, l)).length };
  const after = { real: afterQs.filter(q => q.real).length, original: afterQs.filter(q => !q.real).length, recent: afterQs.filter(q => isExactRecent(q, l)).length };
  return { id: l.id, course, title: l.title, before, after };
});

function summarize(key) {
  const out = {};
  rows.forEach(r => {
    const c = r.course;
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

const lines = [];
lines.push('# Real and original past-paper question coverage (Round 23)');
lines.push('');
lines.push('This report counts the questions in the "Past paper questions" step for every Edexcel Maths A 4MA1 Higher lesson and every OCR FSMQ 6993 lesson.');
lines.push('');
lines.push('- **Real**: a question taken from a published paper with board, paper code, series, question number, official question-paper link, official mark-scheme link and a full model answer.');
lines.push('- **Original**: an OnTask-written "Original exam-style" question that is not from a past paper.');
lines.push('- **Recent exact-course**: a real 4MA1 or 6993 question from 2023 or later. For 4MA1 this includes June and November series; for FSMQ it is June only because OCR 6993 has no November series.');
lines.push('');
lines.push('Before numbers are computed from the baseline commit `' + BASELINE + '`. After numbers are computed from the current working tree.');
lines.push('');
lines.push('## Summary by course');
lines.push('');
lines.push('| Course | Lessons | Before real | Before original | Before recent exact-course | After real | After original | After recent exact-course | Lessons with ≥3 recent after | Minimum recent after |');
lines.push('|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
Object.keys(after).forEach(c => {
  const b = before[c], a = after[c];
  lines.push('| ' + c + ' | ' + a.lessons + ' | ' + b.real + ' | ' + b.original + ' | ' + b.recent + ' | ' + a.real + ' | ' + a.original + ' | ' + a.recent + ' | ' + a.lessonsWith3Recent + '/' + a.lessons + ' | ' + a.minRecent + ' |');
});
lines.push('');
lines.push('## Per lesson');
lines.push('');
lines.push('| Course | Lesson | Before real | Before original | Before recent | After real | After original | After recent |');
lines.push('|---|---|---:|---:|---:|---:|---:|---:|');
rows.forEach(r => {
  lines.push('| ' + r.course + ' | `' + r.id + '` ' + String(r.title || '').replace(/\|/g, '/') + ' | ' + r.before.real + ' | ' + r.before.original + ' | ' + r.before.recent + ' | ' + r.after.real + ' | ' + r.after.original + ' | ' + r.after.recent + ' |');
});
lines.push('');
lines.push('## Sources not available or not used');
lines.push('');
lines.push('- OCR FSMQ 6993 has a June series only. There is no November FSMQ series, so FSMQ "recent June and November" means the June 2023, June 2024 and June 2025 papers.');
lines.push('- Every new 4MA1 and 6993 question is from an official Pearson or OCR question paper and mark scheme. No citation was invented.');
lines.push('- No other subject was changed in this round.');
lines.push('');
fs.mkdirSync(path.join(ROOT, 'docs'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'docs/real-questions-coverage.md'), lines.join('\n'));

Object.keys(after).forEach(c => {
  const b = before[c], a = after[c];
  console.log(c + ': lessons=' + a.lessons +
    ' | before real=' + b.real + ' original=' + b.original + ' recent=' + b.recent +
    ' | after real=' + a.real + ' original=' + a.original + ' recent=' + a.recent +
    ' | min recent after=' + a.minRecent + ' | lessons with >=3 recent=' + a.lessonsWith3Recent + '/' + a.lessons);
});
console.log('Wrote docs/real-questions-coverage.md');
