#!/usr/bin/env node
'use strict';
/*
 * Round 18 past paper validator.
 * FAILS if any built-in lesson has fewer than 8 end-of-lesson real past-paper
 * or competition questions, or if a question lacks a traceable source, a mark
 * scheme or a model answer that earns full marks.
 */
const assert = require('node:assert/strict');
const Bank = require('../src/core/lesson-bank');
const Lesson = require('../src/core/lesson');
const PastPapers = require('../src/core/past-papers');
const Whiteboard = require('../src/core/whiteboard');

const MIN = 8;
let checks = 0;
function check(cond, msg) { checks += 1; assert.ok(cond, msg); }

const ALL = Bank.allLessons().map(r => Lesson.cleanLesson(r, { source: 'builtin' }));
check(ALL.length === 1596, 'built-in lesson count is 1596');

function fullAnswer(q) {
  return q.questionType === 'numeric' ? String(q.answer) + (q.unit ? ' ' + q.unit : '') : q.model;
}

// Every real question must be traceable and have a checkable mark scheme.
check(PastPapers.ALL_QUESTIONS.length >= 305, 'real question bank has at least 305 questions');
const ids = {};
PastPapers.ALL_QUESTIONS.forEach(function (q) {
  check(!ids[q.id], q.id + ' is unique');
  ids[q.id] = true;
  check(q.real === true, q.id + ' is marked real');
  ['board', 'code', 'session', 'questionRef', 'paperTitle', 'url', 'markSchemeUrl', 'prompt'].forEach(function (k) {
    check(q[k] && String(q[k]).trim().length > 0, q.id + ' has source field ' + k);
  });
  check(Number(q.year) > 1900, q.id + ' has a real year');
  check(Number(q.marks) >= 1, q.id + ' has marks');
  const recentCodes = ['4MA1', '6993', '4BI1', '4CH1', '4PH1', '8525', '8035', '4EA1', '4ET1', '8552', '4SP1'];
  if (recentCodes.indexOf(q.code) >= 0 && q.year >= 2023) {
    check(/^https:\/\/(qualifications\.pearson\.com|www\.ocr\.org\.uk|filestore\.aqa\.org\.uk|www\.aqa\.org\.uk)\//.test(q.url), q.id + ' recent question paper is an official board URL');
    check(/^https:\/\/(qualifications\.pearson\.com|www\.ocr\.org\.uk|filestore\.aqa\.org\.uk|www\.aqa\.org\.uk)\//.test(q.markSchemeUrl), q.id + ' recent mark scheme is an official board URL');
    check(q.questionRef && q.prompt && q.model, q.id + ' recent question has question number, prompt and full answer');
    if (['4EA1', '4ET1', '8702'].indexOf(q.code) >= 0 && q.examMarks > q.marks) {
      check(Array.isArray(q.levelBands) && q.levelBands.length >= 2, q.id + ' English level-marked question carries real mark-scheme levelBands');
      check(q.levelBands.every(function (b) { return b && b.level && (b.marks || b.range) && b.descriptor; }), q.id + ' level bands have level, mark range and descriptor');
    }
  }
  if (q.questionType === 'numeric') {
    check(Number.isFinite(Number(q.answer)), q.id + ' numeric answer is a number');
  } else {
    check(Array.isArray(q.keyPoints) && q.keyPoints.length >= 1, q.id + ' has mark scheme points');
    check(q.keyPoints.length === Number(q.marks), q.id + ' mark scheme has one point per mark');
    check(q.model && String(q.model).trim().length > 0, q.id + ' has a model answer');
  }
  const rec = Whiteboard.markTyped({ kind: 'pastpaper', pastPaperQuestion: PastPapers.markQuestion(q), answerText: fullAnswer(q), title: 'Validator', subject: q.subject });
  check(rec.ok && rec.record && rec.record.correct, q.id + ' model answer earns full marks: ' + JSON.stringify(rec.record && rec.record.missingPoints));
  check(rec.record.awarded === rec.record.total, q.id + ' awards all marks');
  const wrong = Whiteboard.markTyped({ kind: 'pastpaper', pastPaperQuestion: PastPapers.markQuestion(q), answerText: 'zzz wrong attempt', title: 'Validator', subject: q.subject });
  check(wrong.ok && wrong.record && !wrong.record.correct, q.id + ' rejects a wrong answer');
});

let with8 = 0, allReal = 0, teachBack = 0;
const bySubject = {};
ALL.forEach(function (l) {
  const qs = PastPapers.questionsForLesson(l);
  check(qs.length >= MIN, l.id + ' has at least 8 past paper questions (has ' + qs.length + ')');
  check(qs.every(function (q) { return q.real === true; }), l.id + ' uses only real past paper questions');
  check(new Set(qs.map(function (q) { return q.id; })).size === qs.length, l.id + ' past paper questions are unique');
  const recentPrefixes = [
    ['maths4ma1-', '4MA1'], ['fsmq-', '6993'], ['biology-course-', '4BI1'], ['chemistry-course-', '4CH1'],
    ['physics-course-', '4PH1'], ['cs8525-', '8525'], ['geography-course-', '8035'],
    ['english-language-course-', '4EA1'], ['english-literature-course-', '4ET1'],
    ['dt8552-', '8552'], ['spanish-course-', '4SP1']
  ];
  const targetCourse = recentPrefixes.find(function (p) { return l.id.indexOf(p[0]) === 0; });
  if (targetCourse) {
    const recent = qs.filter(function (q) { return PastPapers.isRecentExactQuestion(q, l); });
    check(recent.length >= 3, l.id + ' has at least 3 recent exact-course past paper questions (has ' + recent.length + ')');
    check(recent.every(function (q) { return q.code === targetCourse[1] && q.year >= 2023; }), l.id + ' recent questions are from the exact course and 2023-2025');
  }
  if (qs.length >= MIN) with8 += 1;
  if (qs.length >= MIN && qs.every(function (q) { return q.real === true; })) allReal += 1;
  check(Array.isArray(l.teachBack) && l.teachBack.length >= 1, l.id + ' has teach-back points');
  if (l.teachBack && l.teachBack.length) teachBack += 1;
  check(Array.isArray(l.steps) && l.steps.length >= 1, l.id + ' has teaching steps');
  const fc = l.finalCheck || {};
  const fcMarkable = fc.type === 'numeric' ? Number.isFinite(Number(fc.answer)) : (fc.type === 'typed' ? Array.isArray(fc.accept) && fc.accept.length > 0 : (fc.type === 'choice' ? Array.isArray(fc.options) && fc.options.length > 0 && Number(fc.answer) >= 0 && Number(fc.answer) < fc.options.length : Array.isArray(fc.keyPoints) && fc.keyPoints.length > 0));
  check(fc.prompt && fcMarkable, l.id + ' has a marked final check');
  check(l.recap && Array.isArray(l.recap.points) && l.recap.points.length >= 1, l.id + ' has recap points');
  check(Number(l.minQuestions) >= 1, l.id + ' has mastery question target');
  const key = l.track ? l.track + '-olympiad' : l.subject;
  bySubject[key] = (bySubject[key] || 0) + 1;
});

check(with8 === ALL.length, 'every lesson has at least 8 past paper questions');
check(allReal === ALL.length, 'every lesson ends with real past paper questions only');
check(teachBack === ALL.length, 'every lesson has teach-back');

const cov = PastPapers.coverage(ALL);
check(cov.realLessons === ALL.length && cov.allRealLessons === ALL.length, 'past paper coverage reports every lesson as all-real');
check(cov.originalOnlyLessons === 0, 'no built-in lesson is original-only');

console.log('validate-past-papers: OK — ' + checks + ' checks, ' + ALL.length + ' lessons, ' + PastPapers.ALL_QUESTIONS.length + ' real questions, all lessons have >= 8 real questions, all 11 target courses have >= 3 recent exact-course questions per lesson, and teach-back.');
