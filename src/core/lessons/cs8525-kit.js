/* Shared builder for the AQA GCSE Computer Science (8525) mastery course (Round 12).
 *
 * Every data spec has this shape (all lesson content is original teaching written for OnTask):
 * {
 *   id: 'short-unique-slug',              // lesson id becomes cs8525-<slug>
 *   sec: 'algorithms'|'programming'|'data'|'systems'|'networks'|'security'|'databases'|'ethics',
 *   sp: '3.2.1',                          // official AQA 8525 specification reference
 *   diff: 'foundation'|'core'|'stretch',  // difficulty band
 *   rich: true|false,                     // rich lessons need analogy, formal, faded, misconception, teachBack
 *   title: '...',
 *   summary: 'One or two clear sentences.',
 *   teach: 'Teaching explanation. Rich lessons need at least 450 characters; others at least 120.',
 *   examples: ['Worked example 1 ...', 'Worked example 2 ...'],  // rich: at least 4, each >= 45 chars
 *   analogy: '...',                        // required for rich lessons
 *   formal: 'Step-by-step formal method ...', // required for rich lessons
 *   faded: { prompt, steps: ['...','...'], answer: '...', accept: ['...'], hint: '...', why: '...' }, // rich
 *   misconception: 'cs-trace-loop',        // required for rich: id from teaching.js MISCONCEPTIONS
 *   reteach: '...',                        // specific re-teach for this lesson
 *   teachBack: ['point 1', 'point 2', 'point 3'], // required for rich: 3-4 explanation points
 *   terms: [ ['term', 'definition'], x4 ],
 *   facts: [ [prompt, 'accepted answer;second accepted answer', why, hint], x4 ],
 *   calcs: [ [prompt, numericAnswer, why, tolerance, display, hint], x2 ],
 *   choice: [prompt, ['option A','option B','option C','option D'], correctIndex, why, hint],
 *   written: { p: 'prompt', kp: [ ['key point label', ['accepted phrase','another phrase']], ... ], min: 2, model: 'full model answer', w: 'why', h: 'hint' }
 * }
 *
 * Code and tables for display: wrap code in triple backticks (```csharp ... ```) and simple
 * pipe tables in lines starting and ending with |. The app renders them in safe, wrapping
 * code blocks and tables at 320 px and 360 px.
 * Use plain ASCII inside fact answers, calcs and written key points so marking works.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskCs8525Kit = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var SECTION_INFO = {
    algorithms: {
      title: 'Fundamentals of algorithms (8525 3.1)', paper: 1,
      keywords: ['algorithm', 'decomposition', 'abstraction', 'pseudocode', 'flowchart', 'trace table', 'linear search', 'binary search', 'bubble sort', 'merge sort', 'efficiency']
    },
    programming: {
      title: 'Programming (8525 3.2)', paper: 1,
      keywords: ['programming', 'c#', 'data types', 'variables', 'constants', 'selection', 'iteration', 'arrays', 'records', 'subroutines', 'validation', 'testing', 'debugging']
    },
    data: {
      title: 'Fundamentals of data representation (8525 3.3)', paper: 2,
      keywords: ['binary', 'hexadecimal', 'denary', 'bits', 'bytes', 'ASCII', 'Unicode', 'bitmap', 'pixels', 'sound', 'sampling', 'compression', 'Huffman', 'RLE']
    },
    systems: {
      title: 'Computer systems (8525 3.4)', paper: 2,
      keywords: ['hardware', 'software', 'Boolean logic', 'truth table', 'logic gate', 'operating system', 'translator', 'compiler', 'interpreter', 'assembler', 'CPU', 'memory', 'storage']
    },
    networks: {
      title: 'Fundamentals of computer networks (8525 3.5)', paper: 2,
      keywords: ['network', 'PAN', 'LAN', 'WAN', 'protocol', 'TCP/IP', 'HTTP', 'HTTPS', 'IMAP', 'firewall', 'encryption', 'packet']
    },
    security: {
      title: 'Cyber security (8525 3.6)', paper: 2,
      keywords: ['cyber security', 'social engineering', 'phishing', 'malware', 'virus', 'trojan', 'spyware', 'pharming', 'password', 'penetration testing', 'biometrics', 'CAPTCHA']
    },
    databases: {
      title: 'Relational databases and SQL (8525 3.7)', paper: 2,
      keywords: ['database', 'relational database', 'table', 'record', 'field', 'primary key', 'foreign key', 'SQL', 'SELECT', 'INSERT', 'UPDATE', 'DELETE']
    },
    ethics: {
      title: 'Ethical, legal and environmental impacts (8525 3.8)', paper: 2,
      keywords: ['ethics', 'legal', 'environment', 'privacy', 'Data Protection Act', 'Computer Misuse Act', 'copyright', 'hacking', 'autonomous vehicles', 'wearable', 'implant', 'cloud']
    }
  };
  var ALLOWED_REFS = {
    algorithms: ['3.1.1', '3.1.2', '3.1.3', '3.1.4'],
    programming: ['3.2.1', '3.2.2', '3.2.3', '3.2.4', '3.2.5', '3.2.6', '3.2.7', '3.2.8', '3.2.9', '3.2.10', '3.2.11'],
    data: ['3.3.1', '3.3.2', '3.3.3', '3.3.4', '3.3.5', '3.3.6', '3.3.7', '3.3.8'],
    systems: ['3.4.1', '3.4.2', '3.4.3', '3.4.4', '3.4.5'],
    networks: ['3.5'],
    security: ['3.6.1', '3.6.2', '3.6.2.1', '3.6.2.2', '3.6.3'],
    databases: ['3.7.1', '3.7.2'],
    ethics: ['3.8']
  };
  var DIFFICULTY = { foundation: 'Foundation', core: 'Core', stretch: 'Stretch' };
  var MISCONCEPTION_LABELS = {
    'cs-trace-loop': 'Misread the loop bounds or update step',
    'cs-off-by-one': 'Off-by-one error in indexing or counting',
    'cs-binary-place': 'Used the wrong binary place value',
    'cs-hex-convert': 'Mixed up hexadecimal nibbles or place values',
    'cs-binary-add': 'Forgot a carry in binary addition',
    'cs-file-size': 'Forgot to divide bits by 8 or used the wrong unit',
    'cs-boolean-logic': 'Used the wrong logic gate or operator',
    'cs-operator-order': 'Used the wrong order or integer division rule',
    'cs-sql-where': 'Missed or miswrote the WHERE condition',
    'cs-translator': 'Confused compilers, interpreters and assemblers',
    'cs-storage-role': 'Confused volatile and non-volatile memory roles',
    'cs-security-threat': 'Confused the cyber security threat or protection',
    'cs-network-layer': 'Placed a protocol in the wrong TCP/IP layer',
    'cs-compression': 'Counted bits wrongly or used fixed-length codes',
    'cs-subroutine': 'Confused parameters with return values or local scope',
    'cs-test-data': 'Chose the wrong test data category'
  };

  function slugOf(s) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function hashSeed(s) {
    var h = 2166136261;
    String(s || '').split('').forEach(function (c) { h ^= c.charCodeAt(0); h = (h * 16777619) >>> 0; });
    return h || 1;
  }
  function shuffle(arr, seed) {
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
    return s.replace(/[.,;:!?"'()[\]{}]/g, '');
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

  function buildLesson(spec, index, allTerms, allFactAnswers) {
    if (!spec || typeof spec !== 'object') throw new Error('CS 8525 spec ' + index + ' is not an object');
    if (!spec.id) throw new Error('CS 8525 spec ' + index + ' needs an id');
    var id = 'cs8525-' + slugOf(spec.id);
    var info = SECTION_INFO[spec.sec];
    if (!info) throw new Error(id + ' has unknown section ' + spec.sec);
    var sp = String(spec.sp || '').trim();
    var allowed = ALLOWED_REFS[spec.sec] || [];
    if (allowed.indexOf(sp) < 0) throw new Error(id + ' has spec ' + sp + ' which is not valid for section ' + spec.sec);
    var diff = normDifficulty(spec.diff);
    if (!diff) throw new Error(id + ' needs diff foundation, core or stretch');
    var rich = !!spec.rich;
    var teach = String(spec.teach || '').trim();
    var examples = (spec.examples || []).map(function (x) {
      var s = String(x || '').trim();
      if (s && s.indexOf('```') < 0 && s.indexOf('|') < 0 && ((/\n/.test(s) && /(Console\.|;\s*\n|\{\s*\n|\bfor\s*\(|\bif\s*\(|\bwhile\s*\(|\bint\s+\w+\s*=|\bdouble\s+\w+\s*=|\bstring\s+\w+\s*=|\bconst\s+|\bchar\s+\w+\s*=|\bbool\s+\w+\s*=)/.test(s)) || /^(SELECT|INSERT INTO|UPDATE|DELETE FROM)\b/i.test(s))) {
        return '```csharp\n' + s + '\n```';
      }
      return s;
    }).filter(Boolean);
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

    var baseWhy = 'AQA GCSE Computer Science 8525 ' + sp + ' (' + spec.title + ').';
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
      var distract = shuffle(pot, hashSeed(id + '|fc|' + n)).slice(0, 3);
      if (distract.length < 3) distract = distract.concat(['none of these', 'zero', 'the opposite rule']).slice(0, 3);
      var opts = shuffle([correct].concat(distract), hashSeed(id + '|fco|' + n));
      return misPatch({ type: 'choice', prompt: 'Choose the correct answer: ' + f.p, options: opts, answer: opts.indexOf(correct), why: f.w || baseWhy, reteach: mkReteach(f.r), hint: f.h || 'Eliminate the options that break the rule.' }, n === 3);
    }
    function termChoice(termObj, which, n) {
      if (which === 0) {
        var others = terms.filter(function (t) { return t.term !== termObj.term; }).map(function (t) { return t.term; });
        var pool = others.slice();
        (allTerms || []).forEach(function (t) { if (t.term !== termObj.term && pool.indexOf(t.term) < 0) pool.push(t.term); });
        var distract = shuffle(pool, hashSeed(id + '|tc|' + n)).slice(0, 3);
        if (distract.length < 3) distract = distract.concat(['the opposite operation', 'a comment', 'none of these']).slice(0, 3);
        var opts = shuffle([termObj.term].concat(distract), hashSeed(id + '|tco|' + n));
        return { type: 'choice', prompt: 'Which key term matches this description? ' + termObj.definition, options: opts, answer: opts.indexOf(termObj.term), why: termObj.term + ' means: ' + termObj.definition, reteach: mkReteach(''), hint: 'Match the exact meaning to the key term.' };
      }
      var defs = [termObj.definition];
      terms.forEach(function (t) { if (t.term !== termObj.term && defs.indexOf(t.definition) < 0) defs.push(t.definition); });
      (allTerms || []).forEach(function (t) { if (t.term !== termObj.term && defs.indexOf(t.definition) < 0 && defs.length < 4) defs.push(t.definition); });
      var dopts = shuffle(defs.slice(0, 4), hashSeed(id + '|td|' + n));
      return { type: 'choice', prompt: 'Which definition matches the key term "' + termObj.term + '"?', options: dopts, answer: dopts.indexOf(termObj.definition), why: termObj.term + ' means: ' + termObj.definition, reteach: mkReteach(''), hint: 'Say the meaning of the term before reading the options.' };
    }
    function numericFromSpec(c, n) {
      var tol = c.tol != null && Number.isFinite(Number(c.tol)) ? Number(c.tol) : Math.min(0.001, Math.max(0.000001, Math.abs(c.answer) * 0.0001));
      return misPatch({ type: 'numeric', prompt: c.p, answer: c.answer, unit: '', tolerance: tol, display: c.display || String(c.answer), why: c.w || baseWhy, reteach: mkReteach(c.r), hint: c.h || 'Work through the steps carefully.' }, true);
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
    var easySeq = [
      ftyped[0], tchoices[0], fchoices[0], tchoices[1], ftyped[1], fchoices[1], tchoices[2], tchoices[3],
      curated, ftyped[2], tchoices[4], fchoices[2], tchoices[5], ftyped[3], tchoices[6], fchoices[3], tchoices[7]
    ];
    var hard = [numericFromSpec(calcs[0], 0), numericFromSpec(calcs[1], 1), writtenFromSpec({ p: wrP, kp: kps, min: wrMin, model: model, w: wrWhy, h: wrHint })];
    hard.forEach(function (q) { q.hard = true; });
    var questions = easySeq.concat(hard);
    if (questions.length !== 20) throw new Error(id + ' built ' + questions.length + ' questions');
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
      var step = {
        title: spec.title + ': ' + (hardStep ? 'harder practice ' + (i - 16) : 'practice ' + (i + 1)),
        teach: teach,
        example: examples[i % examples.length],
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
    var finalCheck = normalizeQuestion(questions[19]);
    finalCheck.hard = true;

    var keywords = [];
    function addKw(k) { var x = String(k || '').toLowerCase().trim(); if (x && keywords.indexOf(x) < 0) keywords.push(x); }
    ['aqa computer science', 'aqa computing 8525a', '8525', '8525a', 'aqa 8525', 'computer science', 'gcse computer science', 'c#', 'csharp', 'paper 1', 'paper 2', 'january trial computer science', 'year 11 computer science'].forEach(addKw);
    (info.keywords || []).forEach(addKw);
    addKw(spec.title);
    addKw(sp);
    addKw(diff.toLowerCase());
    if (rich) addKw('rich teaching');
    terms.forEach(function (t) { addKw(t.term); });
    (spec.keywords || []).forEach(addKw);

    var paper = info.paper;
    var paperLabel = paper === 1 ? 'Paper 1 · C#' : 'Paper 2';
    var flags = ['AQA Computing 8525A', paperLabel];
    if (rich) flags.push('Rich teaching');
    var summary = 'AQA GCSE Computer Science 8525 (school: AQA Computing 8525A) ' + sp + ' · ' + diff + ' · ' + paperLabel + ' · January trial list: ' + spec.summary;

    return {
      id: id,
      title: spec.title,
      subject: 'Computer Science',
      category: 'computer-science',
      level: 'GCSE',
      levelLabel: 'GCSE 9-1',
      topicKey: slugOf(spec.title),
      keywords: keywords,
      summary: summary,
      estimatedMin: 30,
      minQuestions: 20,
      drill: true,
      unit: spec.sec,
      unitTitle: 'AQA GCSE Computer Science 8525 · ' + info.title,
      section: spec.sec,
      sectionTitle: info.title,
      specPoint: sp,
      spec: sp,
      specCodes: [sp],
      difficulty: diff,
      difficultyLabel: diff,
      examBoard: 'AQA',
      qualification: 'AQA GCSE Computer Science 8525',
      csCourse: true,
      csPaper: paper,
      schoolSubject: 'AQA Computing 8525A',
      papersLabel: paperLabel,
      rich: rich,
      misconception: misconception,
      teachBack: teachBack.slice(0, 5),
      trial: true,
      examWindow: 'January trial',
      trialLabel: 'January trial list',
      trialNote: 'On the January trial list for AQA Computing 8525A (Fri 15 Jan 2027, 09:00, one 90-minute trial slot). No school revision list was supplied, so the whole AQA 8525 specification is marked for the January trial; the full GCSE has Paper 1 and Paper 2.',
      glossary: terms.map(function (t) { return { term: t.term, definition: t.definition }; }),
      steps: steps,
      recap: {
        points: (spec.recap ? [spec.recap] : [terms[0].term + ': ' + terms[0].definition])
          .concat(['AQA GCSE Computer Science 8525 · ' + sp + ' · ' + diff + ' · ' + paperLabel + ' · January trial list.'])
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
      if (seenId[l.id]) throw new Error('Duplicate CS 8525 lesson id: ' + l.id);
      seenId[l.id] = true;
      return l;
    });
    return lessons;
  }

  return { SECTION_INFO: SECTION_INFO, ALLOWED_REFS: ALLOWED_REFS, MISCONCEPTION_LABELS: MISCONCEPTION_LABELS, buildLessons: buildLessons, slugOf: slugOf };
});
