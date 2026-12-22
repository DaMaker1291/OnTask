/* Shared builder for the OCR FSMQ Additional Maths (6993) mastery course. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskFsmqKit = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var SECTION_INFO = {
    algebra: { title: 'Algebra (AL)', keywords: ['fsmq algebra', 'additional maths algebra', 'ocr 6993'] },
    enumeration: { title: 'Enumeration (EN)', keywords: ['fsmq enumeration', 'binomial', 'probability', 'ocr 6993'] },
    coordinate: { title: 'Coordinate geometry (CG)', keywords: ['fsmq coordinate geometry', 'straight lines', 'circles', 'linear programming', 'ocr 6993'] },
    trig: { title: 'Pythagoras and trigonometry (PT)', keywords: ['fsmq trigonometry', 'sine rule', 'cosine rule', 'ocr 6993'] },
    calculus: { title: 'Calculus (CA)', keywords: ['fsmq calculus', 'differentiation', 'integration', 'kinematics', 'ocr 6993'] },
    numerical: { title: 'Numerical methods (NM)', keywords: ['fsmq numerical methods', 'trapezium rule', 'iteration', 'ocr 6993'] },
    exponentials: { title: 'Exponentials and logarithms (EL)', keywords: ['fsmq logarithms', 'exponentials', 'growth and decay', 'ocr 6993'] }
  };
  var SPEC_RANGES = { AL: 11, EN: 6, CG: 8, PT: 6, CA: 15, NM: 9, EL: 7 };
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
  function checkSpecCode(sp) {
    var m = /^(AL|EN|CG|PT|CA|NM|EL)(\d+)$/.exec(String(sp || ''));
    if (!m) return false;
    var n = Number(m[2]);
    return n >= 1 && n <= SPEC_RANGES[m[1]];
  }
  function normDifficulty(d) {
    var key = String(d == null ? '' : d).trim().toLowerCase();
    return DIFFICULTY[key] || '';
  }

  function canonicalAnswer(x) {
    var s = String(x == null ? '' : x).toLowerCase().replace(/[−–—]/g, '-').replace(/\s+/g, '').replace(/[£$€]/g, '');
    s = s.replace(/^x=/, '').replace(/^y=/, '');
    if (/^-?\d+(?:\.\d+)?$/.test(s)) return String(Number(s));
    if (/^-?\d+\/\d+$/.test(s)) { var p = s.split('/'); if (Number(p[1])) return String(Number(p[0]) / Number(p[1])); }
    return s.replace(/[.,;:!?"'()\[\]{}]/g, '');
  }
  function exampleFinalAnswer(ex) {
    var text = String(ex || '').replace(/\r?\n/g, ' ').trim();
    if (!text) return '';
    var sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
    var tail = sentences.length ? sentences[sentences.length - 1] : text;
    var m = tail.match(/(?:=|giving|gives|answer is|simplify:|sum is|equals?)\s*([^=]+)$/i);
    var part = m ? m[1] : tail;
    return canonicalAnswer(String(part).replace(/[.!?]+$/g, '').trim());
  }
  function answerForQuestion(q) {
    if (!q) return '';
    if (q.type === 'choice') return (q.options || [])[q.answer] || '';
    if (q.type === 'written') return '';
    if (q.type === 'numeric') return q.display != null && String(q.display).trim() ? String(q.display) : String(q.answer);
    return (q.accept && q.accept[0]) || '';
  }
  function normLoose(s) { return String(s == null ? '' : s).toLowerCase().replace(/[−–—]/g, '-').replace(/\s+/g, ''); }
  function exampleRevealsWrittenAnswer(ex, q) {
    if (!q || q.type !== 'written') return false;
    var exN = normLoose(ex);
    var core = normLoose(String(q.prompt || '').replace(/^(explain how to|rationalise|simplify|solve|find|show how to|write|calculate|expand)\s+/i, '').replace(/\b(show all steps|show each step|show the square factor|give the final answer[^.]*|describe the method)\b/gi, ''));
    if (core.length >= 8 && exN.indexOf(core) >= 0) return true;
    return false;
  }
  function chooseExample(examples, idx, q) {
    var ans = canonicalAnswer(answerForQuestion(q));
    for (var k = 0; k < examples.length; k++) {
      var ex = examples[(idx + k) % examples.length];
      if (exampleRevealsWrittenAnswer(ex, q)) continue;
      if (!ans || exampleFinalAnswer(ex) !== ans) return ex;
    }
    for (var k2 = 0; k2 < examples.length; k2++) {
      var ex2 = examples[(idx + k2) % examples.length];
      if (!exampleRevealsWrittenAnswer(ex2, q)) return ex2;
    }
    return examples[idx % examples.length];
  }

  function buildLesson(spec, index, allTerms, allFactAnswers) {
    if (!spec || typeof spec !== 'object') throw new Error('FSMQ spec ' + index + ' is not an object');
    var id = 'fsmq-' + slugOf(spec.id);
    var info = SECTION_INFO[spec.sec];
    if (!info) throw new Error(id + ' has unknown section ' + spec.sec);
    if (!checkSpecCode(spec.sp)) throw new Error(id + ' has invalid 6993 spec code "' + spec.sp + '"');
    var diff = normDifficulty(spec.diff);
    if (!diff) throw new Error(id + ' needs diff foundation, core or stretch');
    var teach = String(spec.teach || '').trim();
    var examples = (spec.examples || []).map(function (x) { return String(x || '').trim(); }).filter(Boolean);
    if (teach.length < 100) throw new Error(id + ' teach needs at least 100 characters');
    if (examples.length < 2) throw new Error(id + ' needs at least 2 worked examples');
    examples.forEach(function (ex, i) { if (ex.length < 35) throw new Error(id + ' example ' + (i + 1) + ' needs at least 35 characters'); });
    if (!spec.title || String(spec.title).trim().length < 5) throw new Error(id + ' needs a title');
    if (!spec.summary || String(spec.summary).trim().length < 25) throw new Error(id + ' needs a summary of at least 25 characters');

    var terms = (spec.terms || []).map(function (t) {
      return Array.isArray(t) ? { term: String(t[0] || '').trim(), definition: String(t[1] || '').trim() } : { term: String(t && t.term || '').trim(), definition: String(t && t.definition || '').trim() };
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
        return { p: String(c[0] || '').trim(), answer: Number(c[1]), w: String(c[2] || '').trim(), tol: c[3], display: c[4] != null ? String(c[4]) : '', h: String(c[5] || '').trim() };
      }
      return { p: String(c && c.p || '').trim(), answer: Number(c && c.answer), w: String(c && c.w || '').trim(), tol: c && c.tol, display: c && c.display != null ? String(c.display) : '', h: String(c && c.h || '').trim() };
    });
    if (calcs.length !== 2) throw new Error(id + ' needs exactly 2 numeric calculations, got ' + calcs.length);
    calcs.forEach(function (c, i) {
      if (!c.p) throw new Error(id + ' numeric calculation ' + (i + 1) + ' has no prompt');
      if (!Number.isFinite(c.answer)) throw new Error(id + ' numeric calculation ' + (i + 1) + ' answer is not finite');
      if (!c.w) throw new Error(id + ' numeric calculation ' + (i + 1) + ' needs worked why');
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
      if (any.indexOf(label) < 0) any.push(label);
      return { label: label, any: uniqueStrings(any) };
    }).filter(function (k) { return k.label && k.any.length; });
    if (!wrP || kps.length < 2) throw new Error(id + ' written question needs a prompt and at least 2 key points');
    var model = String(wrModel || '').trim();
    var missing = kps.filter(function (k) { return !k.any.some(function (a) { return model.toLowerCase().indexOf(String(a).toLowerCase()) >= 0; }); });
    if (missing.length) model += (model ? ' ' : '') + 'Key points: ' + kps.map(function (k) { return k.label; }).join('; ') + '.';
    if (!wrWhy) wrWhy = 'Use the key points from the worked example and show each step.';

    var baseWhy = 'OCR FSMQ 6993 ' + spec.sp + ' (' + spec.title + ').';
    function mkReteach(extra) { return extra || ('Start again with the worked example for ' + spec.title + '. Copy its method one line at a time, then change only the numbers or words for this question.'); }
    function typedFromFact(f) {
      return { type: 'typed', prompt: f.p, accept: f.a.slice(), why: f.w || baseWhy, reteach: mkReteach(f.r), hint: f.h || '' };
    }
    function factChoice(f, n) {
      var correct = f.a[0];
      var pool = [];
      facts.forEach(function (o) { o.a.forEach(function (x) { if (x && x !== correct && pool.indexOf(x) < 0) pool.push(x); }); });
      (allFactAnswers || []).forEach(function (x) { if (x && x !== correct && pool.indexOf(x) < 0) pool.push(x); });
      var distract = shuffled(pool, hashSeed(id + '|fc|' + n)).slice(0, 3);
      if (distract.length < 3) distract = ['none of these', 'the reciprocal', 'zero'].slice(0, 3);
      var opts = shuffled([correct].concat(distract), hashSeed(id + '|fco|' + n));
      return {
        type: 'choice', prompt: 'Choose the correct answer: ' + f.p, options: opts, answer: opts.indexOf(correct),
        why: f.w || baseWhy, reteach: mkReteach(f.r), hint: f.h || ''
      };
    }
    function termChoice(termObj, which, n) {
      var others = terms.filter(function (t) { return t.term !== termObj.term; }).map(function (t) { return t.term; });
      var pool = others.slice();
      (allTerms || []).forEach(function (t) { if (t.term !== termObj.term && pool.indexOf(t.term) < 0) pool.push(t.term); });
      var distract = shuffled(pool, hashSeed(id + '|tc|' + n)).slice(0, 3);
      var opts = shuffled([termObj.term].concat(distract), hashSeed(id + '|tco|' + n));
      if (which === 0) {
        return {
          type: 'choice', prompt: 'Which key term matches this description? ' + termObj.definition, options: opts, answer: opts.indexOf(termObj.term),
          why: termObj.term + ' means: ' + termObj.definition, reteach: mkReteach(''), hint: ''
        };
      }
      var defs = [termObj.definition];
      terms.forEach(function (t) { if (t.term !== termObj.term && defs.indexOf(t.definition) < 0) defs.push(t.definition); });
      (allTerms || []).forEach(function (t) { if (t.term !== termObj.term && defs.indexOf(t.definition) < 0 && defs.length < 4) defs.push(t.definition); });
      var dopts = shuffled(defs.slice(0, 4), hashSeed(id + '|td|' + n));
      return {
        type: 'choice', prompt: 'Which definition matches the key term "' + termObj.term + '"?', options: dopts, answer: dopts.indexOf(termObj.definition),
        why: termObj.term + ' means: ' + termObj.definition, reteach: mkReteach(''), hint: ''
      };
    }
    function numericFromSpec(c, n) {
      var tol = c.tol != null && Number.isFinite(Number(c.tol)) ? Number(c.tol) : Math.min(0.001, Math.max(0.000001, Math.abs(c.answer) * 0.0001));
      return {
        type: 'numeric', prompt: c.p, answer: c.answer, unit: '', tolerance: tol,
        display: c.display || String(c.answer), why: c.w || baseWhy, reteach: mkReteach(c.r), hint: c.h || ''
      };
    }
    function choiceFromSpec(c) {
      return {
        type: 'choice', prompt: c.p, options: c.o, answer: Number(c.answer), why: c.w || baseWhy, reteach: mkReteach(c.r), hint: c.h || ''
      };
    }
    function writtenFromSpec(w) {
      return {
        type: 'written', prompt: w.p, keyPoints: w.kp, minPoints: Math.max(1, Math.min(w.kp.length, Number(w.min) || 2)),
        model: w.model, why: w.w || baseWhy, reteach: mkReteach(w.r), hint: w.h || ''
      };
    }
    var ftyped = facts.map(typedFromFact);
    var fchoices = facts.map(function (f, i) { return factChoice(f, i); });
    var tchoices = [];
    terms.forEach(function (t, i) { tchoices.push(termChoice(t, 0, i)); tchoices.push(termChoice(t, 1, i)); });
    var curated = [choiceFromSpec({ p: chArr[0], o: chOpts, answer: chAns, w: chArr[3], h: chArr[4] })];
    // Round 19: no padding. Ten unique questions that rise in difficulty.
    var questions = [
      ftyped[0], tchoices[0], fchoices[1], ftyped[2], tchoices[3], fchoices[3],
      curated[0], numericFromSpec(calcs[0], 0), numericFromSpec(calcs[1], 1),
      writtenFromSpec({ p: wrP, kp: kps, min: wrMin, model: model, w: wrWhy, h: wrHint })
    ];
    questions.forEach(function (q, i) { q.hard = i >= 5; });
    if (questions.length !== 10) throw new Error(id + ' built ' + questions.length + ' questions');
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
    var steps = questions.slice(0, 9).map(function (q, i) {
      var hard = i >= 5;
      q.hard = hard;
      return {
        title: spec.title + ': ' + (hard ? 'exam practice ' + (i - 4) : 'learn ' + (i + 1)),
        teach: teach,
        example: chooseExample(examples, i, q),
        question: normalizeQuestion(q),
        hard: hard
      };
    });
    var finalCheck = normalizeQuestion(questions[9]);
    finalCheck.hard = true;

    var keywords = [];
    function addKw(k) { var x = String(k || '').toLowerCase().trim(); if (x && keywords.indexOf(x) < 0) keywords.push(x); }
    ['fsmq', 'fsmq additional maths', 'ocr 6993', 'additional maths', 'additional mathematics', 'year 11 fsmq', 'level 3 maths'].forEach(addKw);
    (info.keywords || []).forEach(addKw);
    (spec.keywords || []).forEach(addKw);
    addKw(spec.title);
    addKw(spec.sp);
    addKw(spec.sp.toLowerCase());
    addKw(diff.toLowerCase());
    terms.forEach(function (t) { addKw(t.term); });

    var beyond = !!spec.beyond;
    var summary = 'OCR FSMQ 6993 ' + spec.sp + ' · ' + diff + ': ' + spec.summary + (beyond ? ' Optional enrichment beyond the 6993 content.' : '');
    return {
      id: id,
      title: spec.title,
      subject: 'FSMQ Additional Maths',
      category: 'fsmq',
      level: 'A',
      levelLabel: 'FSMQ Level 3',
      topicKey: slugOf(spec.title),
      keywords: keywords,
      summary: summary,
      estimatedMin: 30,
      minQuestions: 10,
      drill: false,
      unit: spec.sec,
      unitTitle: 'OCR FSMQ Additional Maths 6993 · ' + info.title,
      section: spec.sec,
      sectionTitle: info.title,
      specPoint: spec.sp,
      spec: spec.sp,
      difficulty: diff,
      difficultyLabel: diff,
      beyond: beyond,
      beyondNote: beyond ? (spec.beyondNote || 'Beyond 6993 · optional enrichment') : '',
      glossary: terms.map(function (t) { return { term: t.term, definition: t.definition }; }),
      steps: steps,
      recap: { points: terms.map(function (t) { return t.term + ': ' + t.definition; }).slice(0, 4).concat(['Spec point ' + spec.sp + ' · ' + diff + (beyond ? ' · Beyond 6993 (optional).' : '.')]) },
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
      (sp.terms || []).forEach(function (t) { var o = Array.isArray(t) ? { term: t[0], definition: t[1] } : t; if (o && o.term && o.definition) allTerms.push(o); });
      (sp.facts || []).forEach(function (f) { var arr = Array.isArray(f) ? splitList(f[1]) : splitList(f && f.a); arr.forEach(function (a) { if (a && allFactAnswers.indexOf(a) < 0) allFactAnswers.push(a); }); });
    });
    var seenId = {};
    var lessons = specs.map(function (spec, i) {
      var l = buildLesson(spec, i, allTerms, allFactAnswers);
      if (seenId[l.id]) throw new Error('Duplicate FSMQ lesson id: ' + l.id);
      seenId[l.id] = true;
      return l;
    });
    return lessons;
  }

  return { SECTION_INFO: SECTION_INFO, SPEC_RANGES: SPEC_RANGES, buildLessons: buildLessons, checkSpecCode: checkSpecCode, slugOf: slugOf };
});
