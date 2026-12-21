const PP = require('./past-paper-helpers');
'use strict';
/*
 * Round 9: full Edexcel IGCSE English Language A (4EA1) and English Literature (4ET1)
 * January trial mastery courses. Checks 140 lessons, all 11 section references,
 * anthology texts, set texts, poetry, subject and difficulty badges, 4 key terms,
 * quotation recognition and 20 mixed questions per lesson, engine metadata and planner links.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const Engine = require('../../src/core/engine');
const Lesson = require('../../src/core/lesson');
const Bank = require('../../src/core/lesson-bank');
const Planner = require('../../src/core/planner');

const NOW = new Date(2026, 11, 18, 9, 0, 0).getTime();

function freshEngine() {
  const e = new Engine(Engine.createInitialState(NOW), NOW);
  e.completeSetup({ studentName: 'Shaurjesh', className: 'Year 11', teacherName: 'Ms Patel' }, NOW);
  return e;
}
function wrongFor(q) {
  if (q.type === 'choice') return 'zzz wrong choice';
  if (q.type === 'numeric') return String((Number.isFinite(Number(q.answer)) ? Number(q.answer) : 0) + 987654);
  if (q.type === 'typed') return 'zzz completely wrong';
  return 'idk';
}
function play(e, lessonId, startAt, opts) {
  const o = opts || {};
  let t = startAt || NOW;
  const tick = () => { t += 1000; return t; };
  const wrongKeys = new Set(o.wrongKeys || []);
  const firstDone = new Set();
  const seenExt = [];
  e.startLesson({ lessonId: lessonId }, tick());
  let guard = 0;
  while (e.state.activeSession && e.state.activeSession.mode === 'lesson' && guard++ < 4000) {
    const l = e.getLessonById(e.state.activeSession.lessonId);
    const s = e.state.activeSession.lesson;
    if (s.stage === 'done') break;
    if (s.cycle > 0 && s.extraSteps && s.extraSteps.length) {
      s.extraSteps.forEach(function (st) { if (!seenExt.some(function (x) { return x.prompt === st.question.prompt; })) seenExt.push(st.question); });
      if (s.finalQuestion && !seenExt.some(function (x) { return x.prompt === s.finalQuestion.prompt; })) seenExt.push(s.finalQuestion);
    }
    if (s.stage === 'teach' || s.stage === 'recap') { e.advanceLesson(tick()); continue; }
    if (s.stage === 'question' || s.stage === 'final') {
      const q = s.retry && s.retry.question ? s.retry.question : Lesson.currentQuestion(s, l);
      assert.ok(q, 'a question must exist in stage ' + s.stage);
      const key = s.stage === 'final' ? 'f' + (s.cycle || 0) : 's' + s.stepIndex;
      let answer;
      if (!s.retry && s.tries === 0 && !firstDone.has(key)) {
        firstDone.add(key);
        answer = wrongKeys.has(key) ? wrongFor(q) : Lesson.displayAnswer(q);
      } else {
        answer = Lesson.displayAnswer(q);
      }
      e.submitLessonAnswer(answer, tick());
      continue;
    }
    if (s.stage === 'feedback' || s.stage === 'finalFeedback') { e.advanceLesson(tick()); continue; }
    if (s.stage === 'pastpaper') { PP.playPastPaper(e, l.id, tick); continue; }
    throw new Error('Unexpected lesson stage: ' + s.stage);
  }
  const s = e.state.activeSession ? e.state.activeSession.lesson : null;
  const rec = s && s.stage === 'done' ? e.finishLesson(tick()) : null;
  return { active: s, record: rec, seenExt: seenExt };
}

const all = Lesson.allAvailableLessons([]);
const lang = all.filter(function (l) { return l.id.indexOf('english-language-course-') === 0; });
const lit = all.filter(function (l) { return l.id.indexOf('english-literature-course-') === 0; });
const eng = lang.concat(lit);

const SPEC_REFS = [
  '4EA1/01-A', '4EA1/01-B', '4EA1/02-A', '4EA1/02-B', '4EA1/03-A', '4EA1/03-B',
  '4ET1/01-A', '4ET1/01-B', '4ET1/01-C', '4ET1/02-A', '4ET1/02-B'
];
const PAPER_1_TEXTS = [
  'dangers-single-story', 'passage-to-africa', 'explorers-daughter', 'explorers-or-boys', '127-hours',
  'young-dyslexic', 'game-of-polo', 'beyond-sky-earth', 'h-is-for-hawk', 'chinese-cinderella'
];
const PAPER_2_TEXTS = [
  'disabled', 'out-out', 'unknown-girl', 'bright-lights-sarajevo', 'still-i-rise',
  'story-of-an-hour', 'the-necklace', 'significant-cigarettes', 'whistle-ill-come-to-you', 'night-munro'
];
const POEMS = [
  'if-kipling', 'prayer-before-birth', 'blessing-dharker', 'search-for-my-tongue',
  'half-past-two', 'piano-lawrence', 'hide-and-seek', 'sonnet-116', 'la-belle-dame-sans-merci',
  'poem-at-thirty-nine', 'war-photographer', 'the-tyger', 'my-last-duchess', 'half-caste',
  'do-not-go-gentle', 'remember-rossetti'
];

test('English courses have 140 lessons covering all 11 Edexcel 4EA1/4ET1 spec references, both subjects and every named text', () => {
  assert.equal(lang.length, 56, 'English Language has 56 lessons');
  assert.equal(lit.length, 84, 'English Literature has 84 lessons');
  assert.equal(eng.length, 140, 'both English courses together have 140 lessons');
  const covered = new Set();
  const papers = { 1: 0, 2: 0, 3: 0 };
  const diff = { Foundation: 0, Core: 0, Stretch: 0 };
  let rich = 0;
  eng.forEach(function (l) {
    const isLang = l.id.indexOf('english-language-course-') === 0;
    assert.equal(l.subject, isLang ? 'English Language' : 'English Literature', l.id + ' subject');
    assert.equal(l.category, isLang ? 'english-language' : 'english-literature', l.id + ' category');
    assert.equal(l.englishSubject, isLang ? 'Language' : 'Literature', l.id + ' Language/Literature badge');
    assert.equal(l.englishSubjectLabel, isLang ? 'Language' : 'Literature', l.id + ' badge label');
    assert.equal(l.subject === 'English Language', isLang, l.id + ' subject matches badge');
    assert.equal(l.level, 'GCSE', l.id + ' level');
    assert.equal(l.source, 'builtin', l.id + ' source');
    assert.ok(l.paper >= 1 && l.paper <= 3, l.id + ' has a paper');
    assert.equal(l.paperLabel, 'Paper ' + l.paper, l.id + ' paper label');
    assert.match(l.title, new RegExp('^Paper ' + l.paper + ' · '), l.id + ' title marks its paper');
    assert.ok(l.paperTitle && l.paperTitle.length > 8, l.id + ' paper title');
    assert.equal(l.specPoint, l.specCodes[0], l.id + ' specPoint matches specCodes');
    assert.ok(SPEC_REFS.includes(l.specPoint), l.id + ' has an official 4EA1/4ET1 reference, got ' + l.specPoint);
    assert.equal(l.spec, l.specPoint, l.id + ' spec copy');
    assert.equal(Number(l.specPoint.charAt(6)), l.paper, l.id + ' paper matches spec reference ' + l.specPoint);
    assert.ok(l.sectionTitle && l.sectionTitle.length > 6, l.id + ' section title');
    assert.equal(l.trial, true, l.id + ' is marked for the January trial');
    assert.equal(l.trialLabel, 'January trial list', l.id + ' trial label');
    assert.equal(l.examWindow, 'January trial', l.id + ' examWindow');
    assert.match(l.trialNote, /January trial/i, l.id + ' trial note');
    assert.match(l.trialNote, /no school revision list was supplied/i, l.id + ' explains whole-spec trial marking');
    assert.ok(['Foundation', 'Core', 'Stretch'].includes(l.difficulty), l.id + ' difficulty badge');
    assert.equal(l.difficultyLabel, l.difficulty, l.id + ' difficulty label');
    assert.equal(typeof l.rich, 'boolean', l.id + ' rich flag');
    if (l.rich) rich++;
    covered.add(l.specPoint);
    papers[l.paper]++;
    diff[l.difficulty]++;
  });
  SPEC_REFS.forEach(function (r) { assert.ok(covered.has(r), 'spec reference covered: ' + r); });
  assert.equal(covered.size, 11, 'all 11 section references covered');
  assert.deepEqual(papers, { 1: 72, 2: 66, 3: 2 }, 'lesson counts by paper');
  assert.deepEqual(diff, { Foundation: 26, Core: 74, Stretch: 40 }, 'difficulty spread');
  assert.equal(rich, 67, '67 rich lessons');
  assert.ok(Bank.CATEGORY_LABELS['english-language'] && Bank.CATEGORY_LABELS['english-literature'], 'category labels exist');
  assert.ok(Bank.SUBJECT_LABELS.includes('English Language') && Bank.SUBJECT_LABELS.includes('English Literature'), 'subject labels exist');
  PAPER_1_TEXTS.forEach(function (s) { assert.ok(lang.some(function (l) { return l.id === 'english-language-course-' + (s === 'dangers-single-story' ? 'lang-p1-anthology-dangers-single-story' : 'anthology-' + s); }), 'Paper 1 anthology text lesson: ' + s); });
  PAPER_2_TEXTS.forEach(function (s) { assert.ok(lang.some(function (l) { return l.id === 'english-language-course-' + s; }), 'Paper 2 anthology text lesson: ' + s); });
  POEMS.forEach(function (s) { assert.ok(lit.some(function (l) { return l.id === 'english-literature-course-' + s; }), 'Literature poem lesson: ' + s); });
  ['macbeth-context', 'macbeth-act1-witches-bravery', 'macbeth-act5-final', 'macbeth-character-macbeth', 'macbeth-character-lady-macbeth', 'macbeth-character-banquo', 'macbeth-character-witches', 'macbeth-character-macduff', 'macbeth-theme-ambition', 'macbeth-theme-guilt', 'macbeth-theme-fate', 'macbeth-theme-kingship', 'macbeth-theme-gender', 'macbeth-theme-supernatural', 'macbeth-extract-essay-skills'].forEach(function (s) { assert.ok(lit.some(function (l) { return l.id === 'english-literature-course-' + s; }), 'Macbeth lesson: ' + s); });
  ['inspector-act1-arrival', 'inspector-act2-gerald-mrs-birling', 'inspector-act3-eric-final', 'inspector-character-inspector', 'inspector-character-arthur', 'inspector-character-sybil', 'inspector-character-sheila', 'inspector-character-eric', 'inspector-character-gerald', 'inspector-theme-responsibility', 'inspector-theme-class', 'inspector-theme-gender', 'inspector-theme-age-generation', 'inspector-extract-essay-skills'].forEach(function (s) { assert.ok(lit.some(function (l) { return l.id === 'english-literature-course-' + s; }), 'Inspector Calls lesson: ' + s); });
  ['klara-narrative-viewpoint', 'klara-plot-part1-store', 'klara-plot-part2-home', 'klara-plot-part3-portraits', 'klara-plot-part4-illness', 'klara-plot-part5-recovery', 'klara-plot-part6-ending', 'klara-character-klara', 'klara-character-josie', 'klara-character-mother', 'klara-character-rick', 'klara-character-father', 'klara-theme-love-friendship', 'klara-theme-human', 'klara-theme-technology-ai', 'klara-extract-essay-skills'].forEach(function (s) { assert.ok(lit.some(function (l) { return l.id === 'english-literature-course-' + s; }), 'Klara lesson: ' + s); });
});

test('every English lesson has full teaching, worked examples, 4 key terms, quotation recognition, mixed tasks and 20 questions to mastery', () => {
  eng.forEach(function (l) {
    assert.ok(l.specPoint && /^4E[AT]1\/\d{2}-[A-C]$/.test(l.specPoint), l.id + ' spec reference');
    assert.equal(l.glossary.length, 4, l.id + ' needs exactly 4 key terms');
    l.glossary.forEach(function (t) { assert.ok(t.term && t.definition, l.id + ' key term and definition'); });
    const qs = l.steps.map(function (s) { return s.question; }).concat([l.finalCheck]);
    assert.equal(qs.length, 20, l.id + ' must have 20 questions to mastery');
    assert.equal(l.minQuestions, 20, l.id + ' minQuestions');
    assert.equal(l.estimatedMin, 30, l.id + ' expected minutes');
    const types = new Set(qs.map(function (q) { return q.type; }));
    ['typed', 'choice', 'written'].forEach(function (t) { assert.ok(types.has(t), l.id + ' needs question type ' + t); });
    assert.ok(qs.slice(-3).every(function (q) { return q.hard === true; }), l.id + ' last 3 questions are hard');
    const quoteQs = qs.filter(function (q) { return /^quotation recognition:/i.test(q.prompt); });
    assert.equal(quoteQs.length, 4, l.id + ' needs 4 quotation recognition questions');
    const writtenQs = qs.filter(function (q) { return q.type === 'written'; });
    assert.equal(writtenQs.length, 2, l.id + ' needs 2 key-point written questions');
    writtenQs.forEach(function (q) {
      assert.ok(Array.isArray(q.keyPoints) && q.keyPoints.length >= 3, l.id + ' written answer needs at least 3 key points');
      assert.ok(q.model && q.model.length >= 80, l.id + ' written answer needs a model answer');
      const marked = Lesson.markAnswer(q, Lesson.displayAnswer(q));
      assert.equal(marked.correct, true, l.id + ' written model should mark itself right');
    });
    const prompts = qs.map(function (q) { return q.prompt.toLowerCase(); }).join(' \n ');
    ['describe', 'explain', 'analyse', 'evaluate'].forEach(function (w) { assert.match(prompts, new RegExp('\\b' + w), l.id + ' needs a question with ' + w); });
    const seenPrompts = new Set();
    qs.forEach(function (q, i) {
      const shown = Lesson.displayAnswer(q);
      const marked = Lesson.markAnswer(q, shown);
      assert.equal(marked.correct, true, l.id + ' question ' + (i + 1) + ' should mark its own displayed answer right: ' + String(q.prompt).slice(0, 80));
      assert.ok(q.hint, l.id + ' question ' + (i + 1) + ' needs a hint');
      assert.ok(q.why && q.reteach, l.id + ' question ' + (i + 1) + ' needs why and re-teach');
      assert.ok(!seenPrompts.has(q.prompt), l.id + ' duplicate prompt: ' + String(q.prompt).slice(0, 60));
      seenPrompts.add(q.prompt);
    });
    const teach = l.steps[0].teach;
    assert.ok(teach.length >= (l.rich ? 550 : 300), l.id + ' needs full teaching, got ' + teach.length);
    const examples = new Set(l.steps.map(function (s) { return s.example; }).filter(Boolean));
    assert.ok(examples.size >= (l.rich ? 4 : 2), l.id + ' needs worked examples, got ' + examples.size);
    const text = [teach].concat(Array.from(examples)).join(' ');
    assert.match(text, /model paragraph|sentence starter|annotated|essay structure|worked paragraph|model answer|model response|guided paragraph|planning structure|paragraph structure|answer structure/i, l.id + ' needs a model paragraph, sentence starter, annotated example or essay structure');
    assert.ok(l.steps.every(function (s) { return s.title && s.teach && s.example; }), l.id + ' every step needs teaching and a worked example');
  });
});

test('English metadata reaches the engine lesson view and mastery play works with re-teaching', () => {
  const e = freshEngine();
  const snap = e.derive(NOW);
  const adichie = snap.lessons.find(function (x) { return x.id === 'english-language-course-lang-p1-anthology-dangers-single-story'; });
  assert.ok(adichie, 'Adichie lesson in derived lessons');
  assert.equal(adichie.subject, 'English Language');
  assert.equal(adichie.category, 'english-language');
  assert.equal(adichie.englishSubject, 'Language');
  assert.equal(adichie.englishSubjectLabel, 'Language');
  assert.equal(adichie.specPoint, '4EA1/01-A');
  assert.deepEqual(adichie.specCodes, ['4EA1/01-A']);
  assert.equal(adichie.paper, 1);
  assert.equal(adichie.paperLabel, 'Paper 1');
  assert.match(adichie.paperTitle, /Paper 1/);
  assert.equal(adichie.difficulty, 'Core');
  assert.equal(adichie.trial, true);
  assert.equal(adichie.trialLabel, 'January trial list');
  assert.equal(adichie.rich, true);
  e.startLesson({ lessonId: 'english-language-course-lang-p1-anthology-dangers-single-story' }, NOW + 1000);
  const view = e.lessonView(NOW + 2000);
  assert.equal(view.lessonId, 'english-language-course-lang-p1-anthology-dangers-single-story');
  assert.equal(view.englishSubject, 'Language');
  assert.equal(view.englishSubjectLabel, 'Language');
  assert.equal(view.specPoint, '4EA1/01-A');
  assert.equal(view.paper, 1);
  assert.equal(view.paperLabel, 'Paper 1');
  assert.equal(view.trial, true);
  assert.equal(view.questionTotal, 20, 'mastery session has 20 questions');
  const e2 = freshEngine();
  e2.startLesson({ lessonId: 'english-literature-course-macbeth-extract-essay-skills' }, NOW + 3000);
  const v2 = e2.lessonView(NOW + 4000);
  assert.equal(v2.subject, 'English Literature');
  assert.equal(v2.englishSubject, 'Literature');
  assert.equal(v2.englishSubjectLabel, 'Literature');
  assert.equal(v2.specPoint, '4ET1/02-B');
  assert.equal(v2.paper, 2);
  assert.equal(v2.paperLabel, 'Paper 2');
  assert.equal(v2.difficulty, 'Stretch');
  assert.equal(v2.rich, true);
  assert.equal(v2.trial, true);
  assert.equal(v2.questionTotal, 20);
  const e3 = freshEngine();
  const played = play(e3, 'english-language-course-lang-p1-anthology-dangers-single-story', NOW + 100000, { wrongKeys: ['s0', 's1', 's2', 's3', 's4'] });
  assert.ok(played.record && played.record.completed, 'English lesson reaches mastery');
  assert.ok(played.record.totalQuestions >= 20, 'answered at least 20 questions');
  assert.ok(played.record.attempts.filter(function (a) { return !a.correct; }).length >= 5, 'wrong answers were attempted');
  assert.ok(played.record.mastery.credited >= 20, '20 correct answers credited');
  assert.equal(played.record.mastery.queuePending, 0, 'queued skills answered right twice more');
  assert.equal(played.record.mastery.met, true);
});

test('English checklists and planner link to the new courses and mark paper, subject, anthology, rich and January trial tags', () => {
  const langTopics = Planner.CHECKLISTS['english-language'];
  const litTopics = Planner.CHECKLISTS['english-literature'];
  assert.equal(langTopics.length, 26, 'English Language checklist has 26 topics');
  assert.equal(litTopics.length, 42, 'English Literature checklist has 42 topics');
  const checkTopic = function (t, subject, prefix) {
    assert.ok(!t.excluded, t.id + ' is on the January trial list');
    assert.equal(t.trial, true, t.id + ' trial');
    assert.equal(t.examWindow, 'January trial', t.id + ' examWindow');
    assert.ok(t.paper >= 1 && t.paper <= 3, t.id + ' has a paper');
    assert.match(t.title, new RegExp('^Paper ' + t.paper + ' · '), t.id + ' title marks its paper');
    assert.equal(t.englishSubject, subject, t.id + ' subject tag');
    assert.ok(t.resource && t.resource.type === 'lesson', t.id + ' opens a lesson');
    assert.ok(t.resource.lessonId.indexOf(prefix) === 0, t.id + ' opens an English course lesson');
    const l = Bank.getLesson(t.resource.lessonId);
    assert.ok(l, t.id + ' lesson exists');
    assert.equal(l.trial, true, t.id + ' linked lesson is on the January trial list');
    assert.equal(l.paper, t.paper, t.id + ' paper tag matches linked lesson');
    assert.equal(l.englishSubject, subject, t.id + ' subject tag matches linked lesson');
    if (t.anthology) assert.match(l.id, /anthology|disabled|story-of-an-hour|war-photographer|my-last-duchess|sonnet-116|la-belle-dame/, t.id + ' anthology tag points to an anthology text lesson');
    assert.equal(!!t.rich, !!l.rich, t.id + ' rich tag matches linked lesson');
  };
  langTopics.forEach(function (t) { checkTopic(t, 'Language', 'english-language-course-'); });
  litTopics.forEach(function (t) { checkTopic(t, 'Literature', 'english-literature-course-'); });
  [langTopics, litTopics].forEach(function (list) {
    assert.ok(list.some(function (t) { return t.paper === 1; }), 'Paper 1 topics');
    assert.ok(list.some(function (t) { return t.paper === 2; }), 'Paper 2 topics');
    assert.ok(list.some(function (t) { return t.anthology; }), 'anthology topics');
    assert.ok(list.some(function (t) { return t.rich; }), 'rich teaching topics');
  });
  assert.ok(langTopics.some(function (t) { return t.paper === 3; }), 'Language Paper 3 coursework topic');
  const plan = Planner.buildPlan({ now: NOW });
  [['english-language', 26, /Edexcel IGCSE English Language A 4EA1/], ['english-literature', 42, /Edexcel IGCSE English Literature 4ET1/]].forEach(function (row) {
    const subject = row[0], count = row[1], board = row[2];
    const topics = Planner.CHECKLISTS[subject];
    const blocks = plan.blocks.filter(function (b) { return b.kind === 'exam' && b.subject === subject; });
    assert.ok(blocks.length >= count, subject + ' blocks scheduled, got ' + blocks.length);
    blocks.forEach(function (b) {
      assert.equal(b.resource.type, 'lesson', b.id);
      assert.ok(b.resource.lessonId.indexOf(subject === 'english-language' ? 'english-language-course-' : 'english-literature-course-') === 0, b.id + ' opens an English course lesson');
      assert.ok(Planner.validLesson(b.resource.lessonId), 'planned English lesson exists: ' + b.resource.lessonId);
      assert.match(b.checklistNote, board, b.id + ' shows its exam board');
      assert.match(b.checklistNote, new RegExp('Paper [123]'), b.id + ' shows its paper');
      assert.match(b.checklistNote, /January trial list/, b.id + ' shows January trial list');
    });
    topics.forEach(function (t) { assert.ok(blocks.some(function (b) { return b.topicId === t.id; }), subject + ' checklist topic is scheduled: ' + t.id); });
  });
  const eng = freshEngine();
  const snap = eng.derive(NOW);
  const block = snap.planner.blocks.find(function (b) { return b.kind === 'exam' && b.subject === 'english-language' && b.topicId === 'enla-p1-adichie'; });
  assert.ok(block, 'planner has the Adichie English Language block');
  eng.startLesson({ lessonId: block.resource.lessonId }, NOW + 1000);
  const v = eng.lessonView(NOW + 2000);
  assert.equal(v.lessonId, 'english-language-course-lang-p1-anthology-dangers-single-story');
  assert.equal(v.questionTotal, 20);
  assert.equal(v.specPoint, '4EA1/01-A');
  assert.equal(v.paper, 1);
  assert.equal(v.englishSubject, 'Language');
  assert.equal(v.trial, true);
  assert.match(v.title, /^Paper 1 · The Danger of a Single Story/);
});
