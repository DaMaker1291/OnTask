/* Shared builder for the Edexcel IGCSE English Language A (4EA1) and English Literature (4ET1) mastery courses. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskEngKit = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var COURSES = {
    lang: {
      key: 'lang',
      subject: 'English Language',
      category: 'english-language',
      prefix: 'english-language-course-',
      board: 'Edexcel IGCSE English Language A 4EA1',
      subjectLabel: 'Language',
      papers: {
        1: { label: 'Paper 1', title: 'Paper 1: Non-fiction Texts and Transactional Writing' },
        2: { label: 'Paper 2', title: 'Paper 2: Poetry and Prose Texts and Imaginative Writing' },
        3: { label: 'Paper 3', title: 'Paper 3: Coursework (Poetry and Prose Texts and Imaginative Writing)' }
      }
    },
    lit: {
      key: 'lit',
      subject: 'English Literature',
      category: 'english-literature',
      prefix: 'english-literature-course-',
      board: 'Edexcel IGCSE English Literature 4ET1',
      subjectLabel: 'Literature',
      papers: {
        1: { label: 'Paper 1', title: 'Paper 1: Poetry and Modern Prose' },
        2: { label: 'Paper 2', title: 'Paper 2: Modern Drama and Literary Heritage Texts' }
      }
    }
  };

  var SECTION_INFO = {
    'eng-lang-p1-reading': { course: 'lang', paper: 1, title: 'Language Paper 1 Section A · Non-fiction reading (unseen and anthology)', unit: 'lang-p1-reading', keywords: ['non-fiction', 'reading', 'comprehension', 'language analysis', 'structure', 'comparison', 'anthology'] },
    'eng-lang-p1-transactional': { course: 'lang', paper: 1, title: 'Language Paper 1 Section B · Transactional writing', unit: 'lang-p1-transactional', keywords: ['transactional writing', 'letter', 'article', 'speech', 'guide', 'review', 'blog', 'spag'] },
    'eng-lang-p2-anthology': { course: 'lang', paper: 2, title: 'Language Paper 2 Section A · Poetry and prose texts', unit: 'lang-p2-anthology', keywords: ['poetry and prose', 'anthology', 'unseen poetry', 'prose extract', 'comparison', 'essay'] },
    'eng-lang-p2-imaginative': { course: 'lang', paper: 2, title: 'Language Paper 2 Section B · Imaginative writing', unit: 'lang-p2-imaginative', keywords: ['imaginative writing', 'narrative', 'description', 'story opening', 'structure', 'spag'] },
    'eng-lang-p3-coursework': { course: 'lang', paper: 3, title: 'Language Paper 3 · Coursework assignments', unit: 'lang-p3-coursework', keywords: ['coursework', 'nea', 'assignment', 'poetry and prose', 'imaginative writing'] },
    'eng-lang-exam': { course: 'lang', paper: 1, title: 'Language exam skills · Paper 1 and Paper 2', unit: 'lang-exam-skills', keywords: ['exam skills', 'timing', 'mock', 'paper 1', 'paper 2', 'spag'] },
    'eng-lit-macbeth': { course: 'lit', paper: 2, title: 'Literature Paper 2 Section B · Macbeth', unit: 'lit-macbeth', keywords: ['macbeth', 'shakespeare', 'tragedy', 'ambition', 'guilt', 'kingship', 'supernatural'] },
    'eng-lit-inspector': { course: 'lit', paper: 2, title: 'Literature Paper 2 Section A · An Inspector Calls', unit: 'lit-inspector-calls', keywords: ['an inspector calls', 'priestley', 'responsibility', 'class', 'gender', 'drama'] },
    'eng-lit-klara': { course: 'lit', paper: 1, title: 'Literature Paper 1 Section C · Klara and the Sun', unit: 'lit-klara-sun', keywords: ['klara and the sun', 'ishiguro', 'modern prose', 'ai', 'narrative viewpoint', 'humanity'] },
    'eng-lit-poetry': { course: 'lit', paper: 1, title: 'Literature Paper 1 Section B · Anthology poetry and unseen poetry', unit: 'lit-poetry', keywords: ['poetry anthology', 'unseen poetry', 'comparison', 'form', 'structure', 'context'] },
    'eng-lit-exam': { course: 'lit', paper: 1, title: 'Literature exam skills · Paper 1 and Paper 2', unit: 'lit-exam-skills', keywords: ['exam skills', '30 mark essay', 'extract question', 'context', 'quotations', 'timing'] }
  };

  var ALLOWED_REFS = [
    '4EA1/01-A', '4EA1/01-B', '4EA1/02-A', '4EA1/02-B', '4EA1/03-A', '4EA1/03-B',
    '4ET1/01-A', '4ET1/01-B', '4ET1/01-C', '4ET1/02-A', '4ET1/02-B'
  ];
  var REF_INFO = {
    '4EA1/01-A': { course: 'lang', paper: 1, title: 'Edexcel IGCSE English Language A 4EA1 · Paper 1 Section A: Non-fiction reading' },
    '4EA1/01-B': { course: 'lang', paper: 1, title: 'Edexcel IGCSE English Language A 4EA1 · Paper 1 Section B: Transactional writing' },
    '4EA1/02-A': { course: 'lang', paper: 2, title: 'Edexcel IGCSE English Language A 4EA1 · Paper 2 Section A: Poetry and prose texts' },
    '4EA1/02-B': { course: 'lang', paper: 2, title: 'Edexcel IGCSE English Language A 4EA1 · Paper 2 Section B: Imaginative writing' },
    '4EA1/03-A': { course: 'lang', paper: 3, title: 'Edexcel IGCSE English Language A 4EA1 · Paper 3 Coursework Assignment A: Poetry and prose texts' },
    '4EA1/03-B': { course: 'lang', paper: 3, title: 'Edexcel IGCSE English Language A 4EA1 · Paper 3 Coursework Assignment B: Imaginative writing' },
    '4ET1/01-A': { course: 'lit', paper: 1, title: 'Edexcel IGCSE English Literature 4ET1 · Paper 1 Section A: Unseen poetry' },
    '4ET1/01-B': { course: 'lit', paper: 1, title: 'Edexcel IGCSE English Literature 4ET1 · Paper 1 Section B: Anthology poetry' },
    '4ET1/01-C': { course: 'lit', paper: 1, title: 'Edexcel IGCSE English Literature 4ET1 · Paper 1 Section C: Modern prose (Klara and the Sun)' },
    '4ET1/02-A': { course: 'lit', paper: 2, title: 'Edexcel IGCSE English Literature 4ET1 · Paper 2 Section A: Modern drama (An Inspector Calls)' },
    '4ET1/02-B': { course: 'lit', paper: 2, title: 'Edexcel IGCSE English Literature 4ET1 · Paper 2 Section B: Literary heritage (Macbeth)' }
  };
  var DIFFICULTY = { foundation: 'Foundation', core: 'Core', stretch: 'Stretch' };

  function slugOf(s) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function hashSeed(s) {
    var h = 2166136261;
    String(s || '').split('').forEach(function (c) { h ^= c.charCodeAt(0); h = (h * 16777619) >>> 0; });
    return h || 1;
  }
  function shuffled(arr, seed) {
    var a = arr.slice(), s = seed || 1;
    function rnd() { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function uniqueStrings(arr) {
    var out = [], seen = {};
    arr.forEach(function (x) { var s = String(x == null ? '' : x).trim(); if (s && !seen[s]) { seen[s] = 1; out.push(s); } });
    return out;
  }
  function splitList(s) {
    if (Array.isArray(s)) return s.map(function (x) { return String(x == null ? '' : x).trim(); }).filter(Boolean);
    return String(s == null ? '' : s).split(';').map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function normDifficulty(d) { return DIFFICULTY[String(d == null ? '' : d).trim().toLowerCase()] || ''; }
  function normRef(sp) {
    var v = String(Array.isArray(sp) ? sp[0] : (sp == null ? '' : sp)).trim().replace(/^Edexcel\s*(IGCSE)?\s*/i, '').replace(/\s+/g, '').toUpperCase();
    return v;
  }

  function buildLesson(spec, index, allTerms, allFactAnswers) {
    if (!spec || typeof spec !== 'object') throw new Error('English spec ' + index + ' is not an object');
    if (!spec.id) throw new Error('English spec ' + index + ' needs an id');
    var info = SECTION_INFO[spec.sec];
    if (!info) throw new Error((spec.id || 'English spec ' + index) + ' has unknown section ' + spec.sec);
    var course = COURSES[spec.course || info.course];
    if (!course) throw new Error(spec.id + ' has unknown course ' + spec.course);
    if (info.course !== course.key) throw new Error(spec.id + ' section ' + spec.sec + ' does not match course ' + course.key);
    var id = course.prefix + slugOf(spec.id);
    var ref = normRef(spec.ref || spec.sp);
    if (ALLOWED_REFS.indexOf(ref) < 0) throw new Error(id + ' has unknown spec reference ' + ref);
    var refInfo = REF_INFO[ref];
    if (refInfo.course !== course.key) throw new Error(id + ' reference ' + ref + ' belongs to ' + refInfo.course + ', not ' + course.key);
    var paper = refInfo.paper;
    var diff = normDifficulty(spec.diff);
    if (!diff) throw new Error(id + ' needs diff foundation, core or stretch');
    var rich = !!spec.rich;
    var teach = String(spec.teach || '').trim();
    var examples = (spec.examples || []).map(function (x) { return String(x || '').trim(); }).filter(Boolean);
    if (teach.length < (rich ? 550 : 300)) throw new Error(id + ' teach needs at least ' + (rich ? 550 : 300) + ' characters, got ' + teach.length);
    if (examples.length < (rich ? 4 : 2)) throw new Error(id + ' needs at least ' + (rich ? 4 : 2) + ' worked examples');
    examples.forEach(function (ex, i) { if (ex.length < 60) throw new Error(id + ' example ' + (i + 1) + ' needs at least 60 characters'); });
    if (!spec.title || String(spec.title).trim().length < 5) throw new Error(id + ' needs a title');
    if (!spec.summary || String(spec.summary).trim().length < 30) throw new Error(id + ' needs a summary of at least 30 characters');
    var supportText = [teach, examples.join(' ')].join(' ');
    if (!/(model paragraph|sentence starter|sentence starters|annotated|essay structure|paragraph structure|planning structure|answer structure|worked paragraph|model answer|model response|guided paragraph)/i.test(supportText)) {
      throw new Error(id + ' must include a model paragraph, sentence starter, annotated example or answer structure');
    }

    var terms = (spec.terms || []).map(function (t) {
      if (Array.isArray(t)) return { term: String(t[0] || '').trim(), definition: String(t[1] || '').trim(), extra: splitList(t[2] || '') };
      return { term: String(t && t.term || '').trim(), definition: String(t && t.definition || '').trim(), extra: splitList(t && t.extra || '') };
    }).filter(function (t) { return t.term && t.definition; });
    if (terms.length !== 4) throw new Error(id + ' needs exactly 4 key terms, got ' + terms.length);

    var facts = (spec.facts || []).map(function (f) {
      var arr = Array.isArray(f) ? f : [f.p, f.a, f.w, f.h];
      var any = splitList(arr[1]);
      return { p: String(arr[0] || '').trim(), a: any, w: String(arr[2] || '').trim(), h: String(arr[3] || '').trim() };
    }).filter(function (f) { return f.p && f.a.length; });
    if (facts.length !== 4) throw new Error(id + ' needs exactly 4 facts, got ' + facts.length);

    var quotes = (spec.quotes || []).map(function (f) {
      var arr = Array.isArray(f) ? f : [f.p, f.a, f.w, f.h];
      var any = splitList(arr[1]);
      var p = String(arr[0] || '').trim();
      if (!/^quotation recognition:/i.test(p)) p = 'Quotation recognition: ' + p;
      return { p: p, a: any, w: String(arr[2] || '').trim(), h: String(arr[3] || '').trim() };
    }).filter(function (f) { return f.p && f.a.length; });
    if (quotes.length !== 4) throw new Error(id + ' needs exactly 4 quotation recognition items, got ' + quotes.length);

    var ch = spec.choice;
    if (!ch) throw new Error(id + ' needs one curated choice question');
    var chArr = Array.isArray(ch) ? ch : [ch.p, ch.o, ch.answer, ch.w, ch.h];
    var chOpts = (Array.isArray(chArr[1]) ? chArr[1] : splitList(chArr[1])).map(function (o) { return String(o || '').trim(); }).filter(Boolean);
    var chAns = Number(chArr[2]);
    if (!chArr[0] || chOpts.length < 3 || chOpts.length > 5) throw new Error(id + ' choice needs a prompt and 3-5 options');
    if (!Number.isInteger(chAns) || chAns < 0 || chAns >= chOpts.length) throw new Error(id + ' choice answer index is invalid');
    if (!chArr[3] || !chArr[4]) throw new Error(id + ' choice needs a why and hint');

    var sch = spec.stretchChoice;
    if (!sch) throw new Error(id + ' needs one harder stretch choice question');
    var schArr = Array.isArray(sch) ? sch : [sch.p, sch.o, sch.answer, sch.w, sch.h];
    var schOpts = (Array.isArray(schArr[1]) ? schArr[1] : splitList(schArr[1])).map(function (o) { return String(o || '').trim(); }).filter(Boolean);
    var schAns = Number(schArr[2]);
    if (!schArr[0] || schOpts.length < 3 || schOpts.length > 5) throw new Error(id + ' stretchChoice needs a prompt and 3-5 options');
    if (!Number.isInteger(schAns) || schAns < 0 || schAns >= schOpts.length) throw new Error(id + ' stretchChoice answer index is invalid');
    if (!schArr[3] || !schArr[4]) throw new Error(id + ' stretchChoice needs a why and hint');

    function normalizeWritten(w, label) {
      if (!w) throw new Error(id + ' needs a ' + label + ' question');
      var p = Array.isArray(w) ? w[0] : w.p;
      var kpRaw = Array.isArray(w) ? w[1] : w.kp;
      var min = Array.isArray(w) ? w[2] : w.min;
      var mdl = Array.isArray(w) ? w[3] : w.model;
      var why = Array.isArray(w) ? w[4] : w.w;
      var hint = Array.isArray(w) ? w[5] : w.h;
      var kps = (kpRaw || []).map(function (k) {
        var lab, any;
        if (Array.isArray(k)) { lab = k[0]; any = splitList(k[1]); }
        else { lab = k && k.label; any = splitList(k && k.any); }
        lab = String(lab || '').trim();
        if (any.indexOf(lab) < 0) any.unshift(lab);
        return { label: lab, any: uniqueStrings(any) };
      }).filter(function (k) { return k.label && k.any.length; });
      if (!p || kps.length < 3) throw new Error(id + ' ' + label + ' needs a prompt and at least 3 key points');
      var model = String(mdl || '').trim();
      var missing = kps.filter(function (k) { return !k.any.some(function (a) { return model.toLowerCase().indexOf(String(a).toLowerCase()) >= 0; }); });
      if (missing.length) model += (model ? ' ' : '') + 'Key points: ' + kps.map(function (k) { return k.label; }).join('; ') + '.';
      var whyText = String(why || '').trim();
      if (!whyText) throw new Error(id + ' ' + label + ' needs a worked why');
      var hintText = String(hint || '').trim();
      if (!hintText) hintText = 'Use the command word, embed a short quotation if relevant, and link method to effect and context.';
      return { p: String(p).trim(), kp: kps, min: Math.max(2, Math.min(kps.length, Number(min) || 3)), model: model, w: whyText, h: hintText };
    }
    var wr = normalizeWritten(spec.written, 'written');
    var es = normalizeWritten(spec.essay, 'essay');

    var baseWhy = course.board + ' ' + ref + ' (' + spec.title + ').';
    var reteach = spec.reteach || ('Go back to the worked example for ' + spec.title + ' and copy the method it uses. Then write your answer in your own words, one short sentence at a time.');
    function mkReteach(extra) { return extra || reteach; }

    function typedFrom(item) {
      return { type: 'typed', prompt: item.p, accept: item.a.slice(), why: item.w || baseWhy, reteach: mkReteach(item.r), hint: item.h || 'Look again at the worked example.' };
    }
    function factChoice(f, n) {
      var correct = f.a[0];
      var pool = [];
      facts.forEach(function (o) { o.a.forEach(function (x) { if (x && x !== correct && pool.indexOf(x) < 0) pool.push(x); }); });
      (allFactAnswers || []).forEach(function (x) { if (x && x !== correct && pool.indexOf(x) < 0) pool.push(x); });
      var distract = shuffled(pool, hashSeed(id + '|fc|' + n)).slice(0, 3);
      var fillers = ['It is not relevant to the text or question', 'It describes the opposite method or effect', 'It is a detail from a different text'];
      while (distract.length < 3) distract.push(fillers[distract.length]);
      distract = uniqueStrings(distract).filter(function (x) { return x !== correct; }).slice(0, 3);
      while (distract.length < 3) distract.push(fillers[distract.length]);
      var opts = shuffled([correct].concat(distract), hashSeed(id + '|fco|' + n));
      return { type: 'choice', prompt: 'Choose the correct answer: ' + f.p, options: opts, answer: opts.indexOf(correct), why: f.w || baseWhy, reteach: mkReteach(f.r), hint: f.h || '' };
    }
    function termChoice(termObj, which, n) {
      if (which === 0) {
        var others = terms.filter(function (t) { return t.term !== termObj.term; }).map(function (t) { return t.term; });
        var pool = others.slice();
        (allTerms || []).forEach(function (t) { if (t.term !== termObj.term && pool.indexOf(t.term) < 0) pool.push(t.term); });
        var distract = shuffled(pool, hashSeed(id + '|tc|' + n)).slice(0, 3);
        if (distract.length < 3) distract = ['the opposite technique', 'a different text', 'none of these'].slice(0, 3).concat(distract).slice(0, 3);
        var opts = shuffled([termObj.term].concat(distract), hashSeed(id + '|tco|' + n));
        return { type: 'choice', prompt: 'Which key term matches this description? ' + termObj.definition, options: opts, answer: opts.indexOf(termObj.term), why: termObj.term + ': ' + termObj.definition, reteach: mkReteach(''), hint: 'Look for the key word that matches the description.' };
      }
      var defs = [termObj.definition];
      terms.forEach(function (t) { if (t.term !== termObj.term && defs.indexOf(t.definition) < 0) defs.push(t.definition); });
      (allTerms || []).forEach(function (t) { if (t.term !== termObj.term && defs.indexOf(t.definition) < 0 && defs.length < 4) defs.push(t.definition); });
      var dopts = shuffled(defs.slice(0, 4), hashSeed(id + '|td|' + n));
      if (dopts.length < 3) throw new Error(id + ' term choice needs at least 3 definitions');
      return { type: 'choice', prompt: 'Which definition matches the key term "' + termObj.term + '"?', options: dopts, answer: dopts.indexOf(termObj.definition), why: termObj.term + ': ' + termObj.definition, reteach: mkReteach(''), hint: 'Match the exact meaning of the term.' };
    }
    function choiceQ(c, label) {
      var arr = Array.isArray(c) ? c : [c.p, c.o, c.answer, c.w, c.h];
      var opts = (Array.isArray(arr[1]) ? arr[1] : splitList(arr[1])).map(function (o) { return String(o || '').trim(); }).filter(Boolean);
      return { type: 'choice', prompt: String(arr[0] || '').trim(), options: opts, answer: Number(arr[2]), why: String(arr[3] || '').trim(), reteach: mkReteach(c.r), hint: String(arr[4] || '').trim() };
    }
    function writtenQ(w) {
      return { type: 'written', prompt: w.p, keyPoints: w.kp, minPoints: w.min, model: w.model, why: w.w, reteach: mkReteach(w.r), hint: w.h };
    }

    var ftyped = facts.map(typedFrom);
    var fchoices = facts.map(function (f, i) { return factChoice(f, i); });
    var tchoices = terms.map(function (t, i) { return termChoice(t, i % 2, i); });
    var qtyped = quotes.map(typedFrom);
    var curated = choiceQ({ p: chArr[0], o: chOpts, answer: chAns, w: chArr[3], h: chArr[4] }, 'choice');
    var stretch = choiceQ({ p: schArr[0], o: schOpts, answer: schAns, w: schArr[3], h: schArr[4] }, 'stretchChoice');
    var shortWritten = writtenQ(wr);
    var longWritten = writtenQ(es);

    var easy = [
      ftyped[0], fchoices[0], tchoices[0], qtyped[0],
      ftyped[1], fchoices[1], tchoices[1], qtyped[1],
      curated,
      ftyped[2], fchoices[2], tchoices[2], qtyped[2],
      ftyped[3], fchoices[3], tchoices[3], qtyped[3]
    ];
    var hard = [stretch, shortWritten, longWritten];
    hard.forEach(function (q) { q.hard = true; });
    var questions = easy.concat(hard);
    if (questions.length !== 20) throw new Error(id + ' built ' + questions.length + ' questions');

    var seenPrompt = {};
    questions.forEach(function (q) {
      if (!q.prompt || !String(q.prompt).trim()) throw new Error(id + ' has an empty prompt');
      if (!q.why || !String(q.why).trim()) throw new Error(id + ' has a question without why');
      if (!q.reteach || !String(q.reteach).trim()) throw new Error(id + ' has a question without reteach');
      if (!q.hint || !String(q.hint).trim()) throw new Error(id + ' has a question without hint: ' + q.prompt);
      var key = String(q.prompt).toLowerCase().replace(/\s+/g, ' ').trim();
      if (seenPrompt[key]) throw new Error(id + ' duplicate prompt: ' + q.prompt);
      seenPrompt[key] = true;
    });
    var quoteCount = questions.filter(function (q) { return /^quotation recognition:/i.test(q.prompt); }).length;
    if (quoteCount !== 4) throw new Error(id + ' needs 4 quotation recognition questions, got ' + quoteCount);
    var types = {};
    questions.forEach(function (q) { types[q.type] = true; });
    ['typed', 'choice', 'written'].forEach(function (t) { if (!types[t]) throw new Error(id + ' is missing question type ' + t); });
    var allPrompts = questions.map(function (q) { return q.prompt; }).join(' ');
    ['describe', 'explain', 'analyse', 'evaluate'].forEach(function (w) {
      if (!new RegExp('\\b' + w + '|' + w + 's?\\b', 'i').test(allPrompts) && !new RegExp('\\b' + w, 'i').test(allPrompts)) throw new Error(id + ' questions should include the command word "' + w + '"');
    });

    function normalizeQuestion(q) {
      var out = {};
      Object.keys(q).forEach(function (k) { if (k && k.charAt(0) !== '_') out[k] = q[k]; });
      out.hard = !!q.hard;
      return out;
    }
    var steps = questions.slice(0, 19).map(function (q, i) {
      var hardStep = i >= 17;
      q.hard = hardStep;
      return { title: spec.title + ': ' + (hardStep ? 'harder practice ' + (i - 16) : 'practice ' + (i + 1)), teach: teach, example: examples[i % examples.length], question: normalizeQuestion(q), hard: hardStep };
    });
    var finalCheck = normalizeQuestion(questions[19]);
    finalCheck.hard = true;

    var keywords = [];
    function addKw(k) { var x = String(k || '').toLowerCase().trim(); if (x && keywords.indexOf(x) < 0) keywords.push(x); }
    var baseKw = ['edexcel igcse english', 'english ' + course.subjectLabel.toLowerCase(), course.subjectLabel.toLowerCase(), 'igcse english', 'january trial english', 'year 11 english', 'fifth form english'];
    if (course.key === 'lang') baseKw = baseKw.concat(['4ea1', '4ea1a', '4ea1za', 'english language', 'gcse english language', 'language']);
    else baseKw = baseKw.concat(['4et1', '4et1a', 'english literature', 'gcse english literature', 'literature']);
    baseKw.forEach(addKw);
    addKw(course.board);
    addKw(course.papers[paper].title);
    addKw(ref);
    addKw(refInfo.title);
    (info.keywords || []).forEach(addKw);
    addKw(spec.title);
    addKw(diff.toLowerCase());
    if (rich) addKw('rich teaching');
    terms.forEach(function (t) { addKw(t.term); });
    (spec.keywords || []).forEach(addKw);

    var specPoint = ref;
    var flags = [];
    flags.push(course.subjectLabel);
    flags.push('Paper ' + paper);
    if (rich) flags.push('Rich teaching and worked examples');
    var summary = course.board + ' ' + specPoint + ' · ' + course.subjectLabel + ' · ' + diff + ' · ' + flags.join(' · ') + ': ' + spec.summary;
    var title = 'Paper ' + paper + ' · ' + String(spec.title).trim();

    return {
      id: id,
      title: title,
      subject: course.subject,
      category: course.category,
      level: 'GCSE',
      topicKey: slugOf(spec.title),
      keywords: keywords,
      summary: summary,
      estimatedMin: 30,
      minQuestions: 20,
      drill: true,
      paper: paper,
      paperLabel: course.papers[paper].label,
      paperTitle: course.papers[paper].title,
      englishSubject: course.subjectLabel,
      englishSubjectLabel: course.subjectLabel,
      examBoard: course.key === 'lang' ? 'Edexcel IGCSE English Language A 4EA1' : 'Edexcel IGCSE English Literature 4ET1',
      unit: info.unit,
      unitTitle: course.board + ' · ' + info.title,
      section: info.key,
      sectionTitle: info.title,
      specCodes: [ref],
      specPoint: specPoint,
      spec: specPoint,
      specRefTitle: refInfo.title,
      difficulty: diff,
      difficultyLabel: diff,
      trial: true,
      examWindow: 'January trial',
      trialLabel: 'January trial list',
      trialNote: 'On the Fifth Form English January trial list (' + course.board + '). No school revision list was supplied, so the whole specification is marked for the January trial.',
      rich: rich,
      glossary: terms.map(function (t) { return { term: t.term, definition: t.definition }; }),
      steps: steps,
      recap: {
        points: [
          spec.recap || terms[0].term + ': ' + terms[0].definition,
          course.board + ' ' + specPoint + ' · ' + course.subjectLabel + ' · Paper ' + paper + ' · ' + diff + '.',
          'Redo the worked example if a question felt hard, then explain the idea in your own words with a short embedded quotation.'
        ]
      },
      finalCheck: finalCheck
    };
  }

  function buildLessons(parts) {
    var specs = [];
    (Array.isArray(parts) ? parts : []).forEach(function (part) {
      if (Array.isArray(part)) part.forEach(function (s) { specs.push(s); });
      else if (part) specs.push(part);
    });
    var allTerms = [], allFactAnswers = [];
    specs.forEach(function (sp) {
      (sp.terms || []).forEach(function (t) { var o = Array.isArray(t) ? { term: t[0], definition: t[1], extra: splitList(t[2] || '') } : t; if (o && o.term && o.definition) { allTerms.push(o); splitList(o.extra || '').forEach(function (x) { if (x) allTerms.push({ term: x, definition: o.definition }); }); } });
      (sp.facts || []).forEach(function (f) { var arr = Array.isArray(f) ? splitList(f[1]) : splitList(f && f.a); arr.forEach(function (a) { if (a && allFactAnswers.indexOf(a) < 0) allFactAnswers.push(a); }); });
    });
    var seenId = {};
    var lessons = specs.map(function (spec, i) {
      var l = buildLesson(spec, i, allTerms, allFactAnswers);
      if (seenId[l.id]) throw new Error('Duplicate English lesson id: ' + l.id);
      seenId[l.id] = true;
      return l;
    });
    return lessons;
  }

  return { COURSES: COURSES, SECTION_INFO: SECTION_INFO, ALLOWED_REFS: ALLOWED_REFS, REF_INFO: REF_INFO, buildLessons: buildLessons, slugOf: slugOf };
});
