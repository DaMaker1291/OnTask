/*
 * OnTask lesson bank registry. Loads the built-in curated lessons (one file per
 * subject group) and exposes simple lookup helpers. No network, no API key.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory([
      require('./lessons/maths'),
      require('./lessons/sciences'),
      require('./lessons/english'),
      require('./lessons/humanities'),
      require('./lessons/computing'),
      require('./lessons/languages')
    ]);
  } else {
    root.OnTaskLessonBank = factory(root.OnTaskLessonBankParts || []);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (parts) {
  'use strict';

  const LEVELS = ['KS3', 'GCSE', 'A'];
  const LEVEL_LABELS = { KS3: 'KS3', GCSE: 'GCSE', A: 'A level' };
  const LEVEL_ALIASES = { KS3: ['ks3', 'key stage 3', 'year 7', 'year 8', 'year 9'], GCSE: ['gcse', 'key stage 4', 'year 10', 'year 11', 'igcse'], A: ['a level', 'a-level', 'alevel', 'a2', 'as level', 'as-level', 'bmo1', 'bmo', 'olympiad', 'year 12', 'year 13'] };
  const CATEGORY_LABELS = { maths: 'Maths', sciences: 'Sciences', english: 'English', history: 'History', geography: 'Geography', computing: 'Computing', languages: 'Languages' };

  const LESSONS = [];
  const BY_ID = {};
  (Array.isArray(parts) ? parts : []).forEach(function (part) {
    (Array.isArray(part) ? part : []).forEach(function (lesson) {
      if (!lesson || !lesson.id || BY_ID[lesson.id]) return;
      LESSONS.push(lesson);
      BY_ID[lesson.id] = lesson;
    });
  });
  LESSONS.forEach(function (l) { l.source = 'builtin'; });

  function getLesson(id) { return BY_ID[id] || null; }
  function allLessons() { return LESSONS.slice(); }
  function byCategory() {
    const out = {};
    LESSONS.forEach(function (l) { (out[l.category] = out[l.category] || []).push(l); });
    return out;
  }
  function lessonCount() { return LESSONS.length; }

  return {
    LESSONS: LESSONS, BY_ID: BY_ID, LEVELS: LEVELS, LEVEL_LABELS: LEVEL_LABELS, LEVEL_ALIASES: LEVEL_ALIASES, CATEGORY_LABELS: CATEGORY_LABELS,
    getLesson: getLesson, allLessons: allLessons, byCategory: byCategory, lessonCount: lessonCount
  };
});
