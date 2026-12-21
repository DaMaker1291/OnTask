/* Shared builder for the AQA GCSE Geography (8035) mastery course. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskGeoKit = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var PAPERS = {
    1: { label: 'Paper 1', short: 'Paper 1 · Physical geography', title: 'Paper 1: Living with the physical environment' },
    2: { label: 'Paper 2', short: 'Paper 2 · Human geography', title: 'Paper 2: Challenges in the human environment' },
    3: { label: 'Paper 3', short: 'Paper 3 · Geographical applications', title: 'Paper 3: Geographical applications and skills' }
  };
  var SECTION_INFO = {
    'p1-hazards': { key: 'p1-hazards', paper: 1, title: 'Paper 1 · The challenge of natural hazards', unit: 'p1-natural-hazards', keywords: ['natural hazards', 'tectonic hazards', 'weather hazards', 'climate change', 'chile', 'nepal', 'typhoon haiyan'] },
    'p1-living': { key: 'p1-living', paper: 1, title: 'Paper 1 · The living world', unit: 'p1-living-world', keywords: ['ecosystems', 'tropical rainforests', 'malaysia', 'hot deserts', 'cold environments', 'svalbard'] },
    'p1-landscapes': { key: 'p1-landscapes', paper: 1, title: 'Paper 1 · Physical landscapes in the UK', unit: 'p1-uk-landscapes', keywords: ['coasts', 'rivers', 'glaciation', 'flood management', 'coastal management', 'lake district'] },
    'p1-exam': { key: 'p1-exam', paper: 1, title: 'Paper 1 · Exam practice and skills', unit: 'p1-exam-skills', keywords: ['paper 1 exam', 'physical geography exam', 'exam technique'] },
    'p2-urban': { key: 'p2-urban', paper: 2, title: 'Paper 2 · Urban issues and challenges', unit: 'p2-urban-issues', keywords: ['urbanisation', 'megacities', 'lagos', 'london', 'rio', 'sustainable cities'] },
    'p2-economic': { key: 'p2-economic', paper: 2, title: 'Paper 2 · The changing economic world', unit: 'p2-changing-economic-world', keywords: ['development gap', 'hdi', 'nigeria', 'tncs', 'uk economy', 'kenya tourism'] },
    'p2-resources': { key: 'p2-resources', paper: 2, title: 'Paper 2 · The challenge of resource management', unit: 'p2-resource-management', keywords: ['food', 'water', 'energy', 'resource management', 'food miles'] },
    'p2-exam': { key: 'p2-exam', paper: 2, title: 'Paper 2 · Exam practice and skills', unit: 'p2-exam-skills', keywords: ['paper 2 exam', 'human geography exam', 'exam technique'] },
    'p3-applications': { key: 'p3-applications', paper: 3, title: 'Paper 3 · Geographical applications: issue evaluation and fieldwork', unit: 'p3-geographical-applications', keywords: ['issue evaluation', 'pre-release', 'fieldwork', 'geographical enquiry'] },
    'p3-skills': { key: 'p3-skills', paper: 3, title: 'Paper 3 · Geographical skills and exam practice', unit: 'p3-geographical-skills', keywords: ['map skills', 'os maps', 'graphs', 'statistics', 'photographs', 'gis', 'geographical skills'] }
  };
  var ALLOWED_CODES = [
    '3.1.1.1', '3.1.1.2', '3.1.1.3', '3.1.1.4',
    '3.1.2.1', '3.1.2.2', '3.1.2.3', '3.1.2.4',
    '3.1.3.1', '3.1.3.2', '3.1.3.3', '3.1.3.4',
    '3.2.1', '3.2.2', '3.2.3.1', '3.2.3.2', '3.2.3.3', '3.2.3.4',
    '3.3.1', '3.3.2',
    '3.4.1', '3.4.2', '3.4.3', '3.4.4', '3.4.5', '3.4.6', '3.4.7'
  ];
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
  function normCodes(sp) {
    var arr = Array.isArray(sp) ? sp : String(sp == null ? '' : sp).split(/[,;]+/);
    return arr.map(function (c) { return String(c || '').trim().replace(/^AQA\s*8035\s*/i, '').toUpperCase(); }).filter(Boolean);
  }
  function normDifficulty(d) { return DIFFICULTY[String(d == null ? '' : d).trim().toLowerCase()] || ''; }

  function buildLesson(spec, index, allTerms, allFactAnswers) {
    if (!spec || typeof spec !== 'object') throw new Error('Geography spec ' + index + ' is not an object');
    if (!spec.id) throw new Error('Geography spec ' + index + ' needs an id');
    var id = 'geography-course-' + slugOf(spec.id);
    var info = SECTION_INFO[spec.sec];
    if (!info) throw new Error(id + ' has unknown section ' + spec.sec);
    var codes = normCodes(spec.sp);
    if (!codes.length) throw new Error(id + ' needs at least one AQA 8035 spec code');
    codes.forEach(function (c) { if (ALLOWED_CODES.indexOf(c) < 0) throw new Error(id + ' has unknown AQA 8035 code ' + c); });
    var diff = normDifficulty(spec.diff);
    if (!diff) throw new Error(id + ' needs diff foundation, core or stretch');
    var caseStudy = !!spec.caseStudy;
    var skills = !!spec.skills;
    var rich = !!spec.rich;
    var caseStudyName = String(spec.caseStudyName || '').trim();
    if (caseStudy) {
      if (caseStudyName.length < 3) throw new Error(id + ' case study needs a clear caseStudyName');
      if (!spec.rich) throw new Error(id + ' case study lesson must also set rich: true');
    }
    var teach = String(spec.teach || '').trim();
    var examples = (spec.examples || []).map(function (x) { return String(x || '').trim(); }).filter(Boolean);
    if (teach.length < (rich ? 450 : 150)) throw new Error(id + ' teach needs at least ' + (rich ? 450 : 150) + ' characters');
    if (examples.length < (rich ? 3 : 2)) throw new Error(id + ' needs at least ' + (rich ? 3 : 2) + ' worked examples');
    examples.forEach(function (ex, i) { if (ex.length < 45) throw new Error(id + ' example ' + (i + 1) + ' needs at least 45 characters'); });
    if (!spec.title || String(spec.title).trim().length < 5) throw new Error(id + ' needs a title');
    if (!spec.summary || String(spec.summary).trim().length < 30) throw new Error(id + ' needs a summary of at least 30 characters');
    if (caseStudy) {
      if (!/location/i.test(teach)) throw new Error(id + ' case study teach must name the location');
      if (!/caus/i.test(teach)) throw new Error(id + ' case study teach must explain causes');
      if (!/effect/i.test(teach)) throw new Error(id + ' case study teach must explain effects');
      if (!/response|management|action|strategy|strateg/i.test(teach)) throw new Error(id + ' case study teach must explain responses or management');
    }
    var dataSkillRe = /(map|maps|graph|graphs|chart|charts|photograph|photographs|photo|photos|data|table|sketch|satellite|diagram|statistic|statistics|GIS|contour|grid reference|population pyramid|scatter|choropleth|fieldwork)/i;
    var skillSource = [teach, examples.join(' '), (spec.facts || []).map(function (f) { return Array.isArray(f) ? f[0] : (f && f.p); }).join(' ')].join(' ');
    if (!dataSkillRe.test(skillSource)) throw new Error(id + ' must include a map, graph, photograph or data skill reference');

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

    var calcs = (spec.calcs || []).map(function (c) {
      if (Array.isArray(c)) {
        return { p: String(c[0] || '').trim(), answer: Number(c[1]), unit: String(c[2] == null ? '' : c[2]).trim(), tol: c[3], display: c[4] != null ? String(c[4]) : '', why: String(c[5] || '').trim(), hint: String(c[6] || '').trim() };
      }
      return { p: String(c && c.p || '').trim(), answer: Number(c && c.answer), unit: String(c && c.unit == null ? '' : c.unit).trim(), tol: c && c.tol, display: c && c.display != null ? String(c.display) : '', why: String(c && c.why || '').trim(), hint: String(c && c.hint || '').trim() };
    });
    if (calcs.length !== 2) throw new Error(id + ' needs exactly 2 numeric calculations, got ' + calcs.length);
    calcs.forEach(function (c, i) {
      if (!c.p) throw new Error(id + ' numeric calculation ' + (i + 1) + ' has no prompt');
      if (!Number.isFinite(c.answer)) throw new Error(id + ' numeric calculation ' + (i + 1) + ' answer is not finite');
      if (!c.unit) throw new Error(id + ' numeric calculation ' + (i + 1) + ' needs a unit');
      if (!c.why) throw new Error(id + ' numeric calculation ' + (i + 1) + ' needs worked why');
    });

    var ch = spec.choice;
    if (!ch) throw new Error(id + ' needs one curated choice question');
    var chArr = Array.isArray(ch) ? ch : [ch.p, ch.o, ch.answer, ch.w, ch.h];
    var chOpts = splitList(chArr[1]);
    var chAns = Number(chArr[2]);
    if (!chArr[0] || chOpts.length < 3 || chOpts.length > 5) throw new Error(id + ' choice needs a prompt and 3-5 options');
    if (!Number.isInteger(chAns) || chAns < 0 || chAns >= chOpts.length) throw new Error(id + ' choice answer index is invalid');

    var wr = spec.written;
    if (!wr) throw new Error(id + ' needs one written question');
    var wrP = Array.isArray(wr) ? wr[0] : wr.p;
    var wrKpRaw = Array.isArray(wr) ? wr[1] : wr.kp;
    var wrMin = Array.isArray(wr) ? wr[2] : wr.min;
    var wrModel = Array.isArray(wr) ? wr[3] : wr.model;
    var wrWhy = Array.isArray(wr) ? wr[4] : wr.w;
    var wrHint = Array.isArray(wr) ? wr[5] : wr.h;
    var kps = (wrKpRaw || []).map(function (k) {
      var label, any;
      if (Array.isArray(k)) { label = k[0]; any = splitList(k[1]); }
      else { label = k && k.label; any = splitList(k && k.any); }
      label = String(label || '').trim();
      if (any.indexOf(label) < 0) any.unshift(label);
      return { label: label, any: uniqueStrings(any) };
    }).filter(function (k) { return k.label && k.any.length; });
    if (!wrP || kps.length < 2) throw new Error(id + ' written question needs a prompt and at least 2 key points');
    var model = String(wrModel || '').trim();
    if (!model) model = kps.map(function (k) { return k.label; }).join('; ') + '.';
    var missing = kps.filter(function (k) { return !k.any.some(function (a) { return model.toLowerCase().indexOf(String(a).toLowerCase()) >= 0; }); });
    if (missing.length) model += (model ? ' ' : '') + 'Key points: ' + kps.map(function (k) { return k.label; }).join('; ') + '.';
    if (!wrWhy) wrWhy = 'Use the key points from the worked example and write full sentences.';
    if (!wrHint) wrHint = 'Use the command word, give named evidence and link each point back to the question.';

    var baseWhy = 'AQA GCSE Geography 8035 ' + codes.join(', ') + ' (' + spec.title + ').';
    var reteach = spec.reteach || ('Start again with the worked example for ' + spec.title + '. Copy its method one line at a time, then change only the numbers or words for this question.');
    function mkReteach(extra) { return extra || reteach; }
    function typedFromFact(f) {
      return { type: 'typed', prompt: f.p, accept: f.a.slice(), why: f.w || baseWhy, reteach: mkReteach(f.r), hint: f.h || '' };
    }
    function factChoice(f, n) {
      var correct = f.a[0];
      var pool = [];
      facts.forEach(function (o) { o.a.forEach(function (x) { if (x && x !== correct && pool.indexOf(x) < 0) pool.push(x); }); });
      (allFactAnswers || []).forEach(function (x) { if (x && x !== correct && pool.indexOf(x) < 0) pool.push(x); });
      var distract = shuffled(pool, hashSeed(id + '|fc|' + n)).slice(0, 3);
      if (distract.length < 3) distract = ['none of these', 'the opposite process', 'zero'].slice(0, 3);
      var opts = shuffled([correct].concat(distract), hashSeed(id + '|fco|' + n));
      return { type: 'choice', prompt: 'Choose the correct answer: ' + f.p, options: opts, answer: opts.indexOf(correct), why: f.w || baseWhy, reteach: mkReteach(f.r), hint: f.h || '' };
    }
    function termChoice(termObj, which, n) {
      var others = terms.filter(function (t) { return t.term !== termObj.term; }).map(function (t) { return t.term; });
      var pool = others.slice();
      (allTerms || []).forEach(function (t) { if (t.term !== termObj.term && pool.indexOf(t.term) < 0) pool.push(t.term); });
      var distract = shuffled(pool, hashSeed(id + '|tc|' + n)).slice(0, 3);
      var opts = shuffled([termObj.term].concat(distract), hashSeed(id + '|tco|' + n));
      if (which === 0) {
        return { type: 'choice', prompt: 'Which key term matches this description? ' + termObj.definition, options: opts, answer: opts.indexOf(termObj.term), why: termObj.term + ' means: ' + termObj.definition, reteach: mkReteach(''), hint: 'Look for the key word in the description.' };
      }
      var defs = [termObj.definition];
      terms.forEach(function (t) { if (t.term !== termObj.term && defs.indexOf(t.definition) < 0) defs.push(t.definition); });
      (allTerms || []).forEach(function (t) { if (t.term !== termObj.term && defs.indexOf(t.definition) < 0 && defs.length < 4) defs.push(t.definition); });
      var dopts = shuffled(defs.slice(0, 4), hashSeed(id + '|td|' + n));
      return { type: 'choice', prompt: 'Which definition matches the key term "' + termObj.term + '"?', options: dopts, answer: dopts.indexOf(termObj.definition), why: termObj.term + ' means: ' + termObj.definition, reteach: mkReteach(''), hint: 'Match the exact meaning of the term.' };
    }
    function numericFromSpec(c) {
      var tol = c.tol != null && Number.isFinite(Number(c.tol)) ? Number(c.tol) : Math.max(0.001, Math.abs(c.answer) * 0.002);
      return { type: 'numeric', prompt: c.p, answer: c.answer, unit: c.unit, tolerance: tol, display: c.display || String(c.answer), why: c.why, reteach: mkReteach(c.r), hint: c.hint || 'Write the relationship, substitute the numbers with units, then check the unit.' };
    }
    function choiceFromSpec(c) {
      return { type: 'choice', prompt: c.p, options: c.o, answer: Number(c.answer), why: c.w || baseWhy, reteach: mkReteach(c.r), hint: c.h || '' };
    }
    function writtenFromSpec(w) {
      return { type: 'written', prompt: w.p, keyPoints: w.kp, minPoints: Math.max(1, Math.min(w.kp.length, Number(w.min) || 2)), model: w.model, why: w.w || baseWhy, reteach: mkReteach(w.r), hint: w.h || '' };
    }
    var ftyped = facts.map(typedFromFact);
    var fchoices = facts.map(function (f, i) { return factChoice(f, i); });
    var tchoices = [];
    terms.forEach(function (t, i) { tchoices.push(termChoice(t, 0, i)); tchoices.push(termChoice(t, 1, i)); });
    var curated = [choiceFromSpec({ p: chArr[0], o: chOpts, answer: chAns, w: chArr[3], h: chArr[4] })];
    var easySeq = [
      ftyped[0], tchoices[0], fchoices[0], ftyped[1], tchoices[1], curated[0], ftyped[2], tchoices[2],
      fchoices[1], ftyped[3], tchoices[3], tchoices[4], fchoices[2], tchoices[5], tchoices[6], fchoices[3], tchoices[7]
    ];
    var hard = [numericFromSpec(calcs[0]), numericFromSpec(calcs[1]), writtenFromSpec({ p: wrP, kp: kps, min: wrMin, model: model, w: wrWhy, h: wrHint })];
    hard.forEach(function (q) { q.hard = true; });
    var questions = easySeq.concat(hard);
    if (questions.length !== 20) throw new Error(id + ' built ' + questions.length + ' questions');
    var allPrompts = questions.map(function (q) { return q.prompt; }).join(' ');
    ['describe', 'explain', 'evaluate'].forEach(function (word) {
      if (!new RegExp('\\b' + word + '\\b', 'i').test(allPrompts)) throw new Error(id + ' questions must include a "' + word + '" command word prompt');
    });
    var seenPrompt = {};
    questions.forEach(function (q) {
      if (!q.prompt || !String(q.prompt).trim()) throw new Error(id + ' has an empty prompt');
      if (!q.why || !String(q.why).trim()) throw new Error(id + ' has a question without why');
      if (!q.reteach || !String(q.reteach).trim()) throw new Error(id + ' has a question without reteach');
      var key = String(q.prompt).toLowerCase().replace(/\s+/g, ' ').trim();
      if (seenPrompt[key]) throw new Error(id + ' duplicate prompt: ' + q.prompt);
      seenPrompt[key] = true;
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
    ['aqa geography', 'gcse geography', 'geography 8035', '8035', 'geography', 'january trial geography', 'year 11 geography', 'fifth form geography'].forEach(addKw);
    addKw(PAPERS[info.paper].title);
    addKw(PAPERS[info.paper].short);
    (info.keywords || []).forEach(addKw);
    addKw(spec.title);
    codes.forEach(function (c) { addKw(c); });
    addKw(diff.toLowerCase());
    if (caseStudy) { addKw('case study'); addKw(caseStudyName); }
    if (skills) { addKw('geographical skills'); addKw('map skills'); addKw('data skills'); addKw('graph skills'); }
    if (rich) addKw('rich teaching');
    terms.forEach(function (t) { addKw(t.term); });
    (spec.keywords || []).forEach(addKw);

    var specPoint = 'AQA 8035 ' + codes.join(', ');
    var flags = [];
    flags.push('Paper ' + info.paper);
    if (caseStudy) flags.push('Case study: ' + caseStudyName);
    if (skills) flags.push('Geographical skills');
    if (rich) flags.push('Rich teaching and worked examples');
    var summary = 'AQA GCSE Geography 8035 ' + specPoint + ' · ' + diff + ' · ' + flags.join(' · ') + ': ' + spec.summary;
    var title = 'Paper ' + info.paper + ' · ' + String(spec.title).trim();

    return {
      id: id,
      title: title,
      subject: 'Geography',
      category: 'geography',
      level: 'GCSE',
      topicKey: slugOf(spec.title),
      keywords: keywords,
      summary: summary,
      estimatedMin: 30,
      minQuestions: 20,
      drill: true,
      paper: info.paper,
      paperLabel: PAPERS[info.paper].label,
      paperTitle: PAPERS[info.paper].title,
      unit: info.unit,
      unitTitle: 'AQA GCSE Geography 8035 · ' + info.title,
      section: info.key,
      sectionTitle: info.title,
      specCodes: codes,
      specPoint: specPoint,
      spec: specPoint,
      difficulty: diff,
      difficultyLabel: diff,
      caseStudy: caseStudy,
      caseStudyName: caseStudy ? caseStudyName : '',
      caseStudyLabel: caseStudy ? 'Case study: ' + caseStudyName : '',
      skills: skills,
      skillsLabel: skills ? 'Geographical skills' : '',
      trial: true,
      examWindow: 'January trial',
      trialLabel: 'January trial list',
      trialNote: 'On the Fifth Form Geography January trial list (AQA GCSE Geography 8035). No school revision list was supplied, so the whole specification is marked for the January trial.',
      rich: rich,
      glossary: terms.map(function (t) { return { term: t.term, definition: t.definition }; }),
      steps: steps,
      recap: {
        points: [
          spec.recap || terms[0].term + ': ' + terms[0].definition,
          'AQA 8035 ' + specPoint + ' · Paper ' + info.paper + ' · ' + diff + (caseStudy ? ' · Case study: ' + caseStudyName : '') + (skills ? ' · Geographical skills' : '') + '.',
          'Redo the worked example if a question felt hard, then explain the idea in your own words.'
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
      if (seenId[l.id]) throw new Error('Duplicate Geography lesson id: ' + l.id);
      seenId[l.id] = true;
      return l;
    });
    return lessons;
  }

  return { PAPERS: PAPERS, SECTION_INFO: SECTION_INFO, ALLOWED_CODES: ALLOWED_CODES, buildLessons: buildLessons, slugOf: slugOf };
});
