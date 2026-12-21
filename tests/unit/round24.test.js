const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Bank = require('../../src/core/lesson-bank');
const Lesson = require('../../src/core/lesson');
const PastPapers = require('../../src/core/past-papers');
const Whiteboard = require('../../src/core/whiteboard');

const ALL = Bank.allLessons().map(r => Lesson.cleanLesson(r, { source: 'builtin' }));
const COURSES = [
  ['Edexcel 4BI1 Biology', /^biology-course-/, '4BI1'],
  ['Edexcel 4CH1 Chemistry', /^chemistry-course-/, '4CH1'],
  ['Edexcel 4PH1 Physics', /^physics-course-/, '4PH1'],
  ['AQA 8525 Computer Science', /^cs8525-/, '8525'],
  ['AQA 8035 Geography', /^geography-course-/, '8035'],
  ['Edexcel 4EA1 English Language', /^english-language-course-/, '4EA1'],
  ['Edexcel 4ET1 English Literature', /^english-literature-course-/, '4ET1'],
  ['AQA 8552 Design and Technology', /^dt8552-/, '8552'],
  ['Edexcel 4SP1 Spanish', /^spanish-course-/, '4SP1'],
  ['Edexcel 4MA1 Higher', /^maths4ma1-/, '4MA1'],
  ['OCR FSMQ 6993', /^fsmq-/, '6993']
];

test('Round 24: every target course lesson gets at least 3 recent exact-course real questions, from official board papers', () => {
  for (const [name, re, code] of COURSES) {
    const lessons = ALL.filter(l => re.test(l.id));
    assert.ok(lessons.length > 0, name + ' has lessons');
    for (const lesson of lessons) {
      const qs = PastPapers.questionsForLesson(lesson);
      assert.ok(qs.length >= 8, lesson.id + ' keeps at least 8 questions');
      assert.ok(qs.every(q => q.real === true), lesson.id + ' uses only real questions');
      const recent = qs.filter(q => PastPapers.isRecentExactQuestion(q, lesson));
      assert.ok(recent.length >= 3, name + ' ' + lesson.id + ' needs 3 recent exact-course questions, got ' + recent.length);
      for (const q of recent) {
        assert.equal(q.code, code, q.id + ' must be exact course code ' + code);
        assert.ok(q.year >= 2023 && q.year <= 2025, q.id + ' must be from 2023-2025');
        assert.ok(q.board && q.paperCode && q.session && q.questionRef && q.paperTitle, q.id + ' has paper, series and question number');
        assert.ok(/^https:\/\//.test(q.url) && /^https:\/\//.test(q.markSchemeUrl), q.id + ' has official question and mark-scheme URLs');
        assert.ok(/^https:\/\/(qualifications\.pearson\.com|www\.ocr\.org\.uk|filestore\.aqa\.org\.uk|www\.aqa\.org\.uk)\//.test(q.url), q.id + ' official question paper domain');
        assert.ok(/^https:\/\/(qualifications\.pearson\.com|www\.ocr\.org\.uk|filestore\.aqa\.org\.uk|www\.aqa\.org\.uk)\//.test(q.markSchemeUrl), q.id + ' official mark scheme domain');
        assert.ok(q.prompt && q.model, q.id + ' has prompt and model answer');
      }
    }
  }
});

test('Round 24: English level-marked questions carry real mark-scheme level bands, not approximated level marking', () => {
  const english = PastPapers.ALL_QUESTIONS.filter(q => ['4EA1', '4ET1', '8702'].includes(q.code));
  assert.ok(english.length >= 32, 'English bank includes old and new questions');
  let levelCount = 0;
  for (const q of english) {
    if (q.examMarks > q.marks) {
      levelCount += 1;
      assert.ok(Array.isArray(q.levelBands) && q.levelBands.length >= 2, q.id + ' level-marked question needs real levelBands');
      for (const b of q.levelBands) {
        assert.ok(b.level && (b.marks || b.range) && b.descriptor, q.id + ' band needs level, mark range and descriptor');
      }
      assert.match(q.marksNote, /level-marked/i, q.id + ' marksNote states level marking');
      assert.match(q.marksNote, /does not award an exam level|not an exam level|not award an exam level/i, q.id + ' does not claim OnTask awards an exam level');
    } else {
      assert.ok(!q.levelBands || !q.levelBands.length, q.id + ' point-marked question has no fake level bands');
      assert.match(q.marksNote, /point-marked/i, q.id + ' point-marked question says so plainly');
    }
  }
  assert.ok(levelCount >= 20, 'expected at least 20 level-marked English questions, got ' + levelCount);
  const sample = english.find(q => q.code === '4EA1' && q.examMarks > q.marks);
  const view = PastPapers.viewQuestion(sample);
  assert.ok(Array.isArray(view.levelBands) && view.levelBands.length >= 2, 'past-paper view exposes real level bands to the UI');
});

test('Round 24: coverage report covers all 11 target courses and records honest gaps', () => {
  const md = fs.readFileSync(path.join(__dirname, '..', '..', 'docs', 'real-questions-coverage.md'), 'utf8');
  assert.match(md, /# Real and original past-paper question coverage \(Round 24\)/);
  for (const [name] of COURSES) assert.ok(md.includes(name), 'coverage table includes ' + name);
  assert.match(md, /126\/126/);
  assert.match(md, /114\/114/);
  assert.match(md, /107\/107/);
  assert.match(md, /128\/128/);
  assert.match(md, /147\/147/);
  assert.match(md, /112\/112/);
  assert.match(md, /60\/60/);
  assert.match(md, /Klara and the Sun/);
  assert.match(md, /NEA/);
  assert.match(md, /OCR FSMQ 6993 has a June series only/);
  assert.match(md, /No citation was invented/);
});

test('Round 24: the four requested Spanish Quizlet sets are present as decks with their verified term counts', () => {
  const decks = require('../../src/core/lessons/spanish-vocab-data');
  const byId = {};
  decks.forEach(d => { byId[d.quizletId] = d; });
  assert.equal(byId['1218192663'].terms.length, 60, 'Special Occasions set 1218192663 has 60 terms');
  assert.equal(byId['1218192255'].terms.length, 60, 'Weather set 1218192255 has 60 terms');
  assert.equal(byId['240745467'].terms.length, 49, 'School Rules set 240745467 has 49 terms');
  assert.equal(byId['240746233'].terms.length, 87, 'Work and Volunteering set 240746233 has 87 terms');
  assert.match(byId['1218192663'].title, /Special Occasions/);
  assert.match(byId['1218192255'].title, /Weather/);
});

test('Round 24: all 24 IMO Shortlist problems have checked AoPS community source links', () => {
  const D = require('../../src/core/olympiad-proof-data');
  const prefix = 'https://artofproblemsolving.com/community/';
  const ids = ['sl-2024-a5', 'sl-2024-a7', 'sl-2024-c2', 'sl-2024-g1', 'sl-2024-n2', 'sl-2024-n3', 'sl-2024-n4', 'sl-2024-n7', 'sl-2023-n2', 'sl-2023-n4'];
  assert.equal(D.PROBLEMS.length, 24, '24 shortlist problems');
  assert.equal(D.PROBLEMS.filter(p => p.aopsUrl).length, 24, 'all 24 have an AoPS link');
  for (const id of ids) {
    const p = D.PROBLEMS.find(x => x.id === id);
    assert.ok(p && p.aopsUrl.indexOf(prefix) === 0, id + ' has a confirmed AoPS community link');
  }
  for (const p of D.PROBLEMS) assert.ok(p.aopsUrl.indexOf(prefix) === 0, p.id + ' AoPS prefix');
});
