'use strict';
/*
 * Round 17: AoPS community links for confirmed IMO Shortlist problems and all
 * six handout lessons, plus the four Spanish Quizlet decks added in Round 17.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Data = require('../../src/core/olympiad-proof-data');
const Lesson = require('../../src/core/lesson');
const Bank = require('../../src/core/lesson-bank');
const Planner = require('../../src/core/planner');
const decks = require('../../src/core/lessons/spanish-vocab-data');
const lessons = require('../../src/core/lessons/spanish-vocab-course');

const PREFIX = 'https://artofproblemsolving.com/community/';
const MISSING = ['sl-2024-a5', 'sl-2024-a7', 'sl-2024-c2', 'sl-2024-g1', 'sl-2024-n2', 'sl-2024-n3', 'sl-2024-n4', 'sl-2024-n7', 'sl-2023-n2', 'sl-2023-n4'];

test('Round 17/24 AoPS: all 24 confirmed Shortlist links, 6 handout links, no guessed links', function () {
  const confirmed = Data.PROBLEMS.filter(function (p) { return p.aopsUrl; });
  assert.equal(confirmed.length, 24, 'confirmed Shortlist AoPS links');
  confirmed.forEach(function (p) {
    assert.equal(p.aopsUrl.indexOf(PREFIX), 0, p.id + ' AoPS prefix');
  });
  MISSING.forEach(function (id) {
    const p = Data.PROBLEMS.find(function (x) { return x.id === id; });
    assert.ok(p, 'previously missing-link problem exists: ' + id);
    assert.equal(p.aopsUrl.indexOf(PREFIX), 0, id + ' has a confirmed AoPS link');
  });
  assert.equal(Data.HANDOUTS.length, 6);
  Data.HANDOUTS.forEach(function (h) {
    assert.equal(h.aopsUrl.indexOf(PREFIX), 0, h.id + ' handout AoPS prefix');
  });
});

test('Round 17 AoPS: links appear in proof prompts, teach/example text and handout source notes and are allowlisted', function () {
  const clean = Bank.allLessons().map(function (r) { return Lesson.cleanLesson(r, { source: 'builtin' }); });
  const proof = clean.filter(function (l) { return l.track === 'imo' && l.proofTrack; });
  Data.PROBLEMS.forEach(function (p) {
    if (!p.aopsUrl) return;
    const found = proof.some(function (l) {
      return l.steps.concat([{ question: l.finalCheck }]).some(function (st) {
        return st.question && st.question.prompt.indexOf(p.aopsUrl) >= 0;
      });
    });
    assert.ok(found, p.id + ' link appears in a proof prompt');
  });
  assert.ok(proof.filter(function (l) { return !/^imo-sl-extra-/.test(l.id); }).every(function (l) {
    return l.steps.some(function (st) {
      return (st.teach || '').indexOf(PREFIX) >= 0 && (st.example || '').indexOf(PREFIX) >= 0;
    });
  }), 'each core proof lesson teach and example text shows an AoPS link');
  Data.HANDOUTS.forEach(function (h) {
    const l = clean.find(function (x) { return x.id === h.id; });
    assert.ok(l, h.id + ' handout lesson exists');
    assert.ok(l.sourceNote.indexOf(h.aopsUrl) >= 0, h.id + ' source note includes its AoPS link');
  });
  const Engine = require('../../src/core/engine');
  const NOW = new Date(2026, 11, 19, 9, 0, 0).getTime();
  ['imo-sl-p1', 'imo-sl-p2', 'imo-sl-p3', 'imo-sl-p4', 'imo-sl-p6', 'imo-ho-proofwriting'].forEach(function (id) {
    const e = new Engine(Engine.createInitialState(NOW), NOW);
    e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
    e.startLesson({ lessonId: id }, NOW + 1000);
    const urls = e.activeLessonSourceUrls();
    assert.ok(Array.isArray(urls), id + ' allowlist returns a list');
    assert.ok(urls.some(function (u) { return u.indexOf(PREFIX) === 0; }), id + ' running lesson allowlist includes AoPS URL');
  });
});

test('Round 17 Spanish: four new decks are loaded with exact term counts and 20 decks in total', function () {
  function byQid(qid) { return decks.find(function (d) { return d.quizletId === qid; }); }
  const checks = [
    ['1218192663', 60, 'spanish-vocab-e1', 'Special Occasions'],
    ['1218192255', 60, 'spanish-vocab-d2', 'Weather & Climate'],
    ['240745467', 49, 'spanish-vocab-b2', 'School Rules & Pressures'],
    ['240746233', 87, 'spanish-vocab-b4', 'Work, Careers & Volunteering']
  ];
  checks.forEach(function (c) {
    const d = byQid(c[0]);
    assert.ok(d, 'deck loaded for Quizlet id ' + c[0]);
    assert.equal(d.terms.length, c[1], c[0] + ' exact term count');
    assert.equal(d.id, c[2], c[0] + ' deck id');
    assert.ok(d.title.indexOf(c[3]) >= 0, c[0] + ' title matches set');
    assert.ok(d.quizletUrl.indexOf(c[0]) >= 0, c[0] + ' Quizlet URL');
    d.terms.forEach(function (t) { assert.equal(t.length, 2); assert.ok(t[0].trim() && t[1].trim()); });
  });
  assert.equal(decks.length, 20, '20 Spanish vocabulary decks');
  assert.equal(lessons.length, 20, 'one lesson per deck');
  assert.equal(decks.reduce(function (n, d) { return n + d.terms.length; }, 0), 3141, '3,141 terms total');
  assert.ok(byQid('1218192663').terms.some(function (t) { return t[0] === 'acróbata (m/f)' && t[1] === 'acrobat'; }), 'Special Occasions includes exact first term');
  assert.ok(byQid('1218192255').terms.some(function (t) { return /weather/i.test(t[1]); }), 'Weather deck has an English weather term');
  assert.ok(byQid('240745467').terms.some(function (t) { return t[0] === 'a tiempo' && t[1] === 'on time'; }), 'B2 original set term');
  assert.ok(byQid('240746233').terms.some(function (t) { return t[0] === 'aconsejar (v)' && t[1] === 'to advise'; }), 'B4 original set term');
});

test('Round 17 Spanish planner: new vocab topics are linked and Spanish weight stays 13', function () {
  ['sp-vocab-e1', 'sp-vocab-d2', 'sp-vocab-b2', 'sp-vocab-b4'].forEach(function (id) {
    const t = Planner.CHECKLISTS.spanish.find(function (x) { return x.id === id; });
    assert.ok(t, 'planner topic exists: ' + id);
    assert.ok(Planner.validLesson(t.lessonId), 'planner topic links to real deck: ' + id);
  });
  assert.equal(Planner.CHECKLISTS.spanish.filter(function (t) { return /^sp-vocab-/.test(t.id); }).length, 20);
  assert.equal(Planner.WEIGHTS.spanish, 13);
  const sum = Object.keys(Planner.WEIGHTS).reduce(function (n, k) { return n + Planner.WEIGHTS[k]; }, 0);
  assert.equal(sum, 100);
});
