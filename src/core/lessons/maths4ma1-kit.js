/* Shared builder for the Edexcel International GCSE Mathematics A (4MA1) Higher tier mastery course.
 *
 * Every data spec has this shape (all lesson content is original teaching written for OnTask):
 * {
 *   id: 'short-unique-slug',              // lesson id becomes maths4ma1-<slug>
 *   sec: 'number'|'ratio'|'algebra'|'sequences'|'graphs'|'geometry'|'vectors'|'calculus'|'probability',
 *   sp: '1.4',                             // official 4MA1 specification reference, valid for the section
 *   diff: 'foundation'|'core'|'stretch',   // difficulty band (shown Foundation/Core/Stretch)
 *   higherOnly: true|false,                // true only for Higher-tier-only content
 *   rich: true|false,                      // rich lessons need analogy, formal, faded, misconception, teachBack
 *   title: '...',
 *   summary: 'One or two clear sentences.',
 *   teach: 'Teaching explanation. Rich lessons need at least 450 characters; others at least 120.',
 *   examples: ['Worked example 1 ...', 'Worked example 2 ...'],  // rich: at least 4, each >= 45 chars
 *   analogy: '...',                        // required for rich lessons
 *   formal: 'Step-by-step formal method ...', // required for rich lessons
 *   faded: { prompt, steps: ['...','...'], answer: '...', accept: ['...'], hint: '...', why: '...' }, // rich
 *   misconception: 'maths-sign-error',     // required for rich: id from teaching.js MISCONCEPTIONS
 *   reteach: '...',                        // specific re-teach for this lesson (used when an answer is wrong)
 *   teachBack: ['point 1', 'point 2', 'point 3'], // required for rich: 3-4 explanation points
 *   terms: [ ['term', 'definition'], x4 ],
 *   facts: [ [prompt, 'accepted answer;second accepted answer', why, hint], x4 ],
 *   calcs: [ [prompt, numericAnswer, why, tolerance, display, hint], x2 ],
 *   choice: [prompt, ['option A','option B','option C','option D'], correctIndex, why, hint],
 *   written: { p: 'prompt', kp: [ ['key point label', ['accepted phrase','another phrase']], ... ], min: 2, model: 'full model answer', w: 'why', h: 'hint' }
 * }
 *
 * Notation markup for display in the app: Unicode is fine (² ³ √ × ÷ ≤ ≥ ≠ π θ ° →) and these
 * LaTeX-like commands are rendered cleanly (including stacked fractions and vector arrows):
 * \frac{a}{b}, \sqrt{x}, \vec{AB}, \sin, \cos, \tan, \theta, \pi, \le, \ge, \ne, \times, \div, \pm, \angle, \degree, \Rightarrow
 * Use plain ASCII inside fact answers, calcs and written key points so marking works.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskMaths4ma1Kit = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var SECTION_INFO = {
    number: { title: 'Number (4MA1 1.1–1.5, 1.10–1.11)', keywords: ['number', 'arithmetic', 'fractions', 'indices', 'surds', 'sets'] },
    ratio: { title: 'Ratio, proportion and percentages (4MA1 1.6–1.9, 2.5)', keywords: ['ratio', 'proportion', 'percentage', 'bounds', 'standard form'] },
    algebra: { title: 'Algebra and equations (4MA1 2.1–2.4, 2.6–2.8)', keywords: ['algebra', 'equations', 'quadratics', 'simultaneous', 'inequalities'] },
    sequences: { title: 'Sequences and functions (4MA1 3.1–3.2)', keywords: ['sequences', 'nth term', 'functions', 'inverse', 'composite'] },
    graphs: { title: 'Graphs (4MA1 3.3)', keywords: ['graphs', 'coordinates', 'straight lines', 'curves', 'gradient'] },
    geometry: { title: 'Geometry and trigonometry (4MA1 4.1–4.11, 5.2)', keywords: ['geometry', 'trigonometry', 'circle theorems', 'vectors', 'transformations'] },
    vectors: { title: 'Vectors (4MA1 5.1)', keywords: ['vectors', 'column vectors', 'geometric vectors', 'magnitude'] },
    calculus: { title: 'Calculus (4MA1 3.4)', keywords: ['calculus', 'differentiation', 'gradient', 'tangents', 'maxima', 'minima'] },
    probability: { title: 'Probability and statistics (4MA1 6.1–6.3)', keywords: ['probability', 'statistics', 'averages', 'charts', 'tree diagrams'] }
  };
  var ALLOWED_REFS = {
    number: ['1.1', '1.2', '1.3', '1.4', '1.5', '1.10', '1.11'],
    ratio: ['1.6', '1.7', '1.8', '1.9', '2.5'],
    algebra: ['2.1', '2.2', '2.3', '2.4', '2.6', '2.7', '2.8'],
    sequences: ['3.1', '3.2'],
    graphs: ['3.3'],
    geometry: ['4.1', '4.2', '4.3', '4.4', '4.5', '4.6', '4.7', '4.8', '4.9', '4.10', '4.11', '5.2'],
    vectors: ['5.1'],
    calculus: ['3.4'],
    probability: ['6.1', '6.2', '6.3']
  };
  var WHOLE_HIGHER_ONLY = { '2.5': true, '3.2': true, '3.4': true, '5.1': true };
  var DIFFICULTY = { foundation: 'Foundation', core: 'Core', stretch: 'Stretch' };
  var MISCONCEPTION_LABELS = {
    'maths-sign-error': 'Lost a minus sign',
    'maths-calculus-power': 'Forgot to lower the power in differentiation',
    'maths-sine-cosine-rule': 'Chose the wrong rule or angle',
    'maths-3d-trig': 'Used a slant length instead of the perpendicular height',
    'maths-vector-direction': 'Reversed a vector direction or missed a scale factor',
    'maths-circle-theorem': 'Used the wrong circle theorem',
    'maths-tree-branch': 'Added instead of multiplying along a tree branch',
    'maths-simultaneous-substitute': 'Did not substitute back to find both variables',
    'maths-completing-square': 'Halved the coefficient incorrectly or lost the sign',
    'maths-function-inverse': 'Confused the inverse with the reciprocal or reversed the order',
    'maths-quadratic-solve': 'Lost a solution or did not rearrange to zero',
    'maths-mixed-problem': 'Did not identify the second tool needed for a mixed problem',
    'maths-probability-scale': 'Used a probability outside the 0 to 1 scale or forgot the complement'
  };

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
  function canonicalAnswer(x) {
    var s = String(x == null ? '' : x).toLowerCase().replace(/[−–—]/g, '-').replace(/\s+/g, '').replace(/[£$€]/g, '');
    s = s.replace(/^x=/, '').replace(/^y=/, '');
    if (/^-?\d+(?:\.\d+)?$/.test(s)) return String(Number(s));
    if (/^-?\d+\/\d+$/.test(s)) { var p = s.split('/'); if (Number(p[1])) return String(Number(p[0]) / Number(p[1])); }
    return s.replace(/[.,;:!?"'()\[\]{}]/g, '');
  }
  function normDifficulty(d) {
    var key = String(d == null ? '' : d).trim().toLowerCase();
    return DIFFICULTY[key] || '';
  }
  function normaliseFaded(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var accept = splitList(raw.accept != null ? raw.accept : raw.answer);
    if (!accept.length) return null;
    return {
      prompt: String(raw.prompt || 'Complete the last step of the worked example.').trim(),
      steps: (Array.isArray(raw.steps) ? raw.steps : []).map(function (x) { return String(x || '').trim(); }).filter(Boolean).slice(0, 6),
      answer: accept[0], accept: accept,
      hint: String(raw.hint || 'Use the same method as the step above.').trim(),
      why: String(raw.why || 'The last step follows the same method as the lines above.').trim()
    };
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
    if (!spec || typeof spec !== 'object') throw new Error('Maths 4MA1 spec ' + index + ' is not an object');
    if (!spec.id) throw new Error('Maths 4MA1 spec ' + index + ' needs an id');
    var id = 'maths4ma1-' + slugOf(spec.id);
    var info = SECTION_INFO[spec.sec];
    if (!info) throw new Error(id + ' has unknown section ' + spec.sec);
    var sp = String(spec.sp || '').trim();
    var allowed = ALLOWED_REFS[spec.sec] || [];
    if (allowed.indexOf(sp) < 0) throw new Error(id + ' has spec ' + sp + ' which is not valid for section ' + spec.sec);
    var diff = normDifficulty(spec.diff);
    if (!diff) throw new Error(id + ' needs diff foundation, core or stretch');
    var rich = !!spec.rich;
    var higherOnly = spec.higherOnly === true || WHOLE_HIGHER_ONLY[sp] === true;
    if (WHOLE_HIGHER_ONLY[sp] && spec.higherOnly === false) throw new Error(id + ' spec ' + sp + ' is Higher tier only');
    var teach = String(spec.teach || '').trim();
    var examples = (spec.examples || []).map(function (x) { return String(x || '').trim(); }).filter(Boolean);
    if (teach.length < (rich ? 450 : 120)) throw new Error(id + ' teach needs at least ' + (rich ? 450 : 120) + ' characters, got ' + teach.length);
    if (examples.length < (rich ? 4 : 2)) throw new Error(id + ' needs at least ' + (rich ? 4 : 2) + ' worked examples, got ' + examples.length);
    examples.forEach(function (ex, i) { if (ex.length < 45) throw new Error(id + ' example ' + (i + 1) + ' needs at least 45 characters'); });
    if (!spec.title || String(spec.title).trim().length < 5) throw new Error(id + ' needs a title');
    if (!spec.summary || String(spec.summary).trim().length < 30) throw new Error(id + ' needs a summary of at least 30 characters');

    var analogy = String(spec.analogy || '').trim();
    var formal = String(spec.formal || '').trim();
    var faded = normaliseFaded(spec.faded);
    var misconception = String(spec.misconception || '').trim();
    if (rich) {
      if (analogy.length < 35) throw new Error(id + ' rich lesson needs an analogy of at least 35 characters');
      if (formal.length < 45) throw new Error(id + ' rich lesson needs a formal method of at least 45 characters');
      if (!faded) throw new Error(id + ' rich lesson needs a faded example object');
      if (!misconception) throw new Error(id + ' rich lesson needs a misconception id');
      if (!MISCONCEPTION_LABELS[misconception]) throw new Error(id + ' has unknown misconception ' + misconception);
    }
    var reteach = String(spec.reteach || '').trim();
    if (!reteach) reteach = rich ? ('Use the worked example for ' + spec.title + ' and the key idea: ' + (formal || teach).slice(0, 220)) : ('Start again with the worked example for ' + spec.title + '. Copy its method one line at a time, then change only the numbers or words for this question.');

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
    var chOpts = (Array.isArray(chArr[1]) ? chArr[1] : splitList(chArr[1])).map(function (o) { return String(o == null ? '' : o).trim(); }).filter(Boolean);
    var chAns = Number(chArr[2]);
    if (!chArr[0] || chOpts.length < 3 || chOpts.length > 5) throw new Error(id + ' choice needs a prompt and 3-5 options');
    if (!Number.isInteger(chAns) || chAns < 0 || chAns >= chOpts.length) throw new Error(id + ' choice answer index is invalid');
    if (!chArr[3] || !chArr[4]) throw new Error(id + ' choice needs a why and hint');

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
    if (!wrP || kps.length < (rich ? 3 : 2)) throw new Error(id + ' written question needs a prompt and at least ' + (rich ? 3 : 2) + ' key points');
    var model = String(wrModel || '').trim();
    var missing = kps.filter(function (k) { return !k.any.some(function (a) { return model.toLowerCase().indexOf(String(a).toLowerCase()) >= 0; }); });
    if (missing.length) model += (model ? ' ' : '') + 'Key points: ' + kps.map(function (k) { return k.label; }).join('; ') + '.';
    if (!wrWhy) wrWhy = 'Use the key points from the worked example and show each step.';
    if (!wrHint) wrHint = 'Write the steps clearly; each key point is one mark in the mark scheme.';
    var teachBack = (spec.teachBack || []).map(function (x) { return String(x || '').trim(); }).filter(Boolean);
    if (rich && teachBack.length < 3) throw new Error(id + ' rich lesson needs at least 3 teachBack points');
    if (!rich && !teachBack.length) teachBack = terms.slice(0, 3).map(function (t) { return t.term + ' means ' + t.definition; });

    var baseWhy = 'Edexcel IGCSE Mathematics A (4MA1) Higher ' + sp + ' (' + spec.title + ').';
    function mkReteach(extra) { return extra || reteach; }
    function misPatch(q, on) {
      if (rich && misconception && on !== false) { q.misconceptionId = misconception; q.misconceptions = [misconception]; }
      return q;
    }
    function typedFromFact(f, i) {
      return misPatch({ type: 'typed', prompt: f.p, accept: f.a.slice(), why: f.w || baseWhy, reteach: mkReteach(f.r), hint: f.h || 'Check the worked example for the matching fact.' }, i === 2 || i === 3);
    }
    function factChoice(f, n) {
      var correct = f.a[0];
      var pot = [];
      facts.forEach(function (o) { o.a.forEach(function (x) { if (x && x !== correct && canonicalAnswer(x) !== canonicalAnswer(correct)) pot.push(x); }); });
      (allFactAnswers || []).forEach(function (x) { if (x && x !== correct && canonicalAnswer(x) !== canonicalAnswer(correct)) pot.push(x); });
      pot = uniqueStrings(pot).filter(function (x) { return canonicalAnswer(x) !== canonicalAnswer(correct); });
      var distract = shuffled(pot, hashSeed(id + '|fc|' + n)).slice(0, 3);
      if (distract.length < 3) distract = distract.concat(['none of these', 'zero', 'the reciprocal']).slice(0, 3);
      var opts = shuffled([correct].concat(distract), hashSeed(id + '|fco|' + n));
      return misPatch({ type: 'choice', prompt: 'Choose the correct answer: ' + f.p, options: opts, answer: opts.indexOf(correct), why: f.w || baseWhy, reteach: mkReteach(f.r), hint: f.h || 'Eliminate the options that break the rule.' }, n === 3);
    }
    function termChoice(termObj, which, n) {
      if (which === 0) {
        var others = terms.filter(function (t) { return t.term !== termObj.term; }).map(function (t) { return t.term; });
        var pool = others.slice();
        (allTerms || []).forEach(function (t) { if (t.term !== termObj.term && pool.indexOf(t.term) < 0) pool.push(t.term); });
        var distract = shuffled(pool, hashSeed(id + '|tc|' + n)).slice(0, 3);
        if (distract.length < 3) distract = distract.concat(['the inverse operation', 'the gradient', 'none of these']).slice(0, 3);
        var opts = shuffled([termObj.term].concat(distract), hashSeed(id + '|tco|' + n));
        return { type: 'choice', prompt: 'Which key term matches this description? ' + termObj.definition, options: opts, answer: opts.indexOf(termObj.term), why: termObj.term + ' means: ' + termObj.definition, reteach: mkReteach(''), hint: 'Match the exact meaning to the key term.' };
      }
      var defs = [termObj.definition];
      terms.forEach(function (t) { if (t.term !== termObj.term && defs.indexOf(t.definition) < 0) defs.push(t.definition); });
      (allTerms || []).forEach(function (t) { if (t.term !== termObj.term && defs.indexOf(t.definition) < 0 && defs.length < 4) defs.push(t.definition); });
      var dopts = shuffled(defs.slice(0, 4), hashSeed(id + '|td|' + n));
      return { type: 'choice', prompt: 'Which definition matches the key term "' + termObj.term + '"?', options: dopts, answer: dopts.indexOf(termObj.definition), why: termObj.term + ' means: ' + termObj.definition, reteach: mkReteach(''), hint: 'Say the meaning of the term before reading the options.' };
    }
    function numericFromSpec(c, n) {
      var tol = c.tol != null && Number.isFinite(Number(c.tol)) ? Number(c.tol) : Math.min(0.001, Math.max(0.000001, Math.abs(c.answer) * 0.0001));
      return misPatch({ type: 'numeric', prompt: c.p, answer: c.answer, unit: '', tolerance: tol, display: c.display || String(c.answer), why: c.w || baseWhy, reteach: mkReteach(c.r), hint: c.h || 'Substitute carefully and check the sign.' }, true);
    }
    function choiceFromSpec(c) {
      return misPatch({ type: 'choice', prompt: c.p, options: c.o, answer: Number(c.answer), why: c.w || baseWhy, reteach: mkReteach(c.r), hint: c.h || 'Check each option against the rule.' }, true);
    }
    function writtenFromSpec(w) {
      return { type: 'written', prompt: w.p, keyPoints: w.kp, minPoints: Math.max(1, Math.min(w.kp.length, Number(w.min) || 2)), model: w.model, why: w.w || baseWhy, reteach: mkReteach(w.r), hint: w.h || '' };
    }
    var ftyped = facts.map(typedFromFact);
    var fchoices = facts.map(function (f, i) { return factChoice(f, i); });
    var tchoices = [];
    terms.forEach(function (t, i) { tchoices.push(termChoice(t, 0, i)); tchoices.push(termChoice(t, 1, i)); });
    var curated = choiceFromSpec({ p: chArr[0], o: chOpts, answer: chAns, w: chArr[3], h: chArr[4] });
    // Round 19: no padding. Each question is authored or calculated once and
    // difficulty rises from recall to Grade 8-9 / past-paper style.
    var questions = [
      ftyped[0], tchoices[0], fchoices[1], ftyped[2], tchoices[3], fchoices[3],
      curated, numericFromSpec(calcs[0], 0), numericFromSpec(calcs[1], 1),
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
      var hardStep = i >= 5;
      q.hard = hardStep;
      var step = {
        title: spec.title + ': ' + (hardStep ? 'exam practice ' + (i - 4) : 'learn ' + (i + 1)),
        teach: teach,
        example: chooseExample(examples, i, q),
        question: normalizeQuestion(q),
        hard: hardStep
      };
      if (rich) {
        step.analogy = analogy;
        step.formal = formal;
        step.flow = spec.flow || null;
        if (i === 0 && faded) step.faded = faded;
      }
      return step;
    });
    var finalCheck = normalizeQuestion(questions[9]);
    finalCheck.hard = true;

    var keywords = [];
    function addKw(k) { var x = String(k || '').toLowerCase().trim(); if (x && keywords.indexOf(x) < 0) keywords.push(x); }
    ['edexcel igcse maths', '4ma1', '4ma1h', 'maths a 4ma1h', 'igcse mathematics a', 'mathematics', 'higher tier', 'maths higher', 'january trial maths', 'year 11 maths'].forEach(addKw);
    (info.keywords || []).forEach(addKw);
    addKw(spec.title);
    addKw(sp);
    addKw(diff.toLowerCase());
    addKw('paper 1h');
    addKw('paper 2h');
    if (higherOnly) addKw('higher tier only');
    if (rich) addKw('rich teaching');
    terms.forEach(function (t) { addKw(t.term); });
    (spec.keywords || []).forEach(addKw);

    var flags = ['Edexcel 4MA1 Higher', 'Paper 1H / 2H', 'calculator allowed'];
    if (higherOnly) flags.push('Higher tier only');
    if (rich) flags.push('Rich teaching');
    var summary = 'Edexcel IGCSE Mathematics A (4MA1) Higher ' + sp + ' · ' + diff + ' · ' + flags.join(' · ') + ': ' + spec.summary;

    return {
      id: id,
      title: spec.title,
      subject: 'Mathematics',
      category: 'maths',
      level: 'GCSE',
      levelLabel: 'IGCSE Higher',
      topicKey: slugOf(spec.title),
      keywords: keywords,
      summary: summary,
      estimatedMin: 30,
      minQuestions: 10,
      drill: false,
      unit: spec.sec,
      unitTitle: 'Edexcel IGCSE Mathematics A (4MA1) Higher · ' + info.title,
      section: spec.sec,
      sectionTitle: info.title,
      specPoint: sp,
      spec: sp,
      specCodes: [sp],
      difficulty: diff,
      difficultyLabel: diff,
      examBoard: 'Edexcel IGCSE Mathematics A (4MA1)',
      mathsCourse: true,
      mathsTier: 'Higher',
      qualification: 'Edexcel IGCSE Mathematics A (4MA1) Higher',
      papersLabel: 'Paper 1H / 2H · calculator',
      higherOnly: higherOnly,
      higherOnlyLabel: higherOnly ? 'Higher tier only' : '',
      trial: true,
      examWindow: 'January trial',
      trialLabel: 'January trial list',
      trialNote: 'On the January trial list for Maths A 4MA1H (Thu 14 Jan 2027, 09:00, Paper 1H and Paper 2H, calculators allowed). No school revision list was supplied, so the whole 4MA1 Higher specification is marked for the January trial.',
      rich: rich,
      misconception: misconception,
      teachBack: teachBack.slice(0, 5),
      glossary: terms.map(function (t) { return { term: t.term, definition: t.definition }; }),
      steps: steps,
      recap: {
        points: (spec.recap ? [spec.recap] : [terms[0].term + ': ' + terms[0].definition])
          .concat(['Edexcel IGCSE Mathematics A (4MA1) Higher · ' + sp + ' · ' + diff + ' · Paper 1H and Paper 2H (calculator allowed).'])
          .concat(higherOnly ? ['Higher tier only content.'] : [])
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
      (sp.terms || []).forEach(function (t) { var o = Array.isArray(t) ? { term: t[0], definition: t[1] } : t; if (o && o.term && o.definition) allTerms.push(o); });
      (sp.facts || []).forEach(function (f) { var arr = Array.isArray(f) ? splitList(f[1]) : splitList(f && f.a); arr.forEach(function (a) { if (a && allFactAnswers.indexOf(a) < 0) allFactAnswers.push(a); }); });
    });
    var seenId = {};
    var lessons = specs.map(function (spec, i) {
      var l = buildLesson(spec, i, allTerms, allFactAnswers);
      if (seenId[l.id]) throw new Error('Duplicate Maths 4MA1 lesson id: ' + l.id);
      seenId[l.id] = true;
      return l;
    });
    return lessons;
  }

  return { SECTION_INFO: SECTION_INFO, ALLOWED_REFS: ALLOWED_REFS, WHOLE_HIGHER_ONLY: WHOLE_HIGHER_ONLY, MISCONCEPTION_LABELS: MISCONCEPTION_LABELS, buildLessons: buildLessons, slugOf: slugOf };
});
