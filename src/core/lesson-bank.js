/*
 * OnTask lesson bank registry. Loads the built-in curated lessons (one file per
 * subject group) and exposes simple lookup helpers. No network, no API key.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory([
      require('./lessons/maths'),
      require('./lessons/maths-extra'),
      require('./lessons/sciences'),
      require('./lessons/physics'),
      require('./lessons/chemistry'),
      require('./lessons/biology'),
      require('./lessons/biology-trials'),
      require('./lessons/english'),
      require('./lessons/english-extra'),
      require('./lessons/humanities'),
      require('./lessons/history-extra'),
      require('./lessons/geography-extra'),
      require('./lessons/computing'),
      require('./lessons/computing-extra'),
      require('./lessons/languages'),
      require('./lessons/languages-extra'),
      require('./lessons/spanish-course'),
      require('./lessons/spanish-vocab-course'),
      require('./lessons/physics-course'),
      require('./lessons/chemistry-course'),
      require('./lessons/biology-course'),
      require('./lessons/fsmq-course'),
      require('./lessons/geography-course'),
      require('./lessons/english-course'),
      require('./lessons/maths4ma1-course'),
      require('./lessons/cs8525-course'),
      require('./lessons/dt8552-course'),
      require('./lessons/religious-studies'),
      require('./lessons/economics'),
      require('./lessons/business'),
      require('./lessons/psychology'),
      require('./lessons/sociology'),
      require('./lessons/music'),
      require('./lessons/art'),
      require('./lessons/olympiad-imo-a'),
      require('./lessons/olympiad-imo-b'),
      require('./lessons/olympiad-icho-a'),
      require('./lessons/olympiad-icho-b'),
      require('./lessons/olympiad-icho-prep-a'),
      require('./lessons/olympiad-icho-prep-b'),
      require('./lessons/olympiad-bio-a'),
      require('./lessons/olympiad-bio-b'),
      require('./lessons/olympiad-shortlist'),
      require('./lessons/olympiad-shortlist-extra'),
      require('./lessons/olympiad-handouts'),
      require('./lessons/olympiad-ukcho'),
      require('./lessons/olympiad-bbo'),
      require('./lessons/olympiad-bbo-depth'),
      require('./lessons/olympiad-hard-imo'),
      require('./lessons/olympiad-hard-icho'),
      require('./lessons/olympiad-hard-bio')
    ]);
  } else {
    root.OnTaskLessonBank = factory(root.OnTaskLessonBankParts || []);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (parts) {
  'use strict';

  const LEVELS = ['KS3', 'GCSE', 'A'];
  const LEVEL_LABELS = { KS3: 'KS3', GCSE: 'GCSE', A: 'A level' };
  const LEVEL_ALIASES = { KS3: ['ks3', 'key stage 3', 'year 7', 'year 8', 'year 9'], GCSE: ['gcse', 'key stage 4', 'year 10', 'year 11', 'igcse'], A: ['a level', 'a-level', 'alevel', 'a2', 'as level', 'as-level', 'bmo1', 'bmo', 'olympiad', 'year 12', 'year 13'] };
  const CATEGORY_LABELS = {
    maths: 'Maths', fsmq: 'FSMQ Additional Maths', sciences: 'Sciences', physics: 'Physics', chemistry: 'Chemistry', biology: 'Biology', english: 'English', 'english-language': 'English Language', 'english-literature': 'English Literature',
    history: 'History', geography: 'Geography', computing: 'Computing', 'computer-science': 'Computer Science', languages: 'Languages', spanish: 'Spanish', french: 'French',
    'religious-studies': 'Religious Studies', economics: 'Economics', business: 'Business Studies', psychology: 'Psychology', sociology: 'Sociology', music: 'Music', art: 'Art', custom: 'Class lessons', 'study-skills': 'Study Skills'
  };
  const CATEGORY_ORDER = ['maths', 'fsmq', 'physics', 'chemistry', 'biology', 'sciences', 'english-language', 'english-literature', 'english', 'history', 'geography', 'computer-science', 'computing', 'spanish', 'french', 'languages', 'religious-studies', 'economics', 'business', 'psychology', 'sociology', 'music', 'art', 'study-skills', 'custom'];
  const SUBJECT_LABELS = ['Mathematics', 'FSMQ Additional Maths', 'Physics', 'Chemistry', 'Biology', 'English Language', 'English Literature', 'History', 'Geography', 'Computer Science', 'Spanish', 'French', 'Religious Studies', 'Economics', 'Business Studies', 'Psychology', 'Sociology', 'Music', 'Art'];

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
    LESSONS: LESSONS, BY_ID: BY_ID, LEVELS: LEVELS, LEVEL_LABELS: LEVEL_LABELS, LEVEL_ALIASES: LEVEL_ALIASES, CATEGORY_LABELS: CATEGORY_LABELS, CATEGORY_ORDER: CATEGORY_ORDER, SUBJECT_LABELS: SUBJECT_LABELS,
    getLesson: getLesson, allLessons: allLessons, byCategory: byCategory, lessonCount: lessonCount
  };
});
