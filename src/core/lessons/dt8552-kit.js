/* Shared builder for the AQA GCSE Design and Technology (8552/8555) mastery course (Round 13).
 *
 * Each data spec has this shape:
 * { id, sec: 'core'|'specialist'|'designing'|'nea', sp: '3.1.1'..'3.3.12'|'NEA',
 *   diff: 'foundation'|'core'|'stretch', title, summary, teach,
 *   examples: ['...', '...'], terms: [['term','definition'], x4],
 *   rich: true|false, analogy, formal, faded:{prompt,steps,answer,accept,hint,why},
 *   misconception, teachBack:[...], calcs optional, recap }
 * The kit builds 20 mixed questions: 4 typed term questions, 8 term/definition choices,
 * 4 term choices, 1 definition choice, 2 DT numeracy calculations and 1 written explanation.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskDt8552Kit = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var SECTION_INFO = {
    core: { title: 'Core technical principles (8552 3.1)', keywords: ['core technical principles', 'new and emerging technologies', 'energy', 'materials', 'systems', 'mechanical devices'] },
    specialist: { title: 'Specialist technical principles (8552 3.2)', keywords: ['specialist technical principles', 'material selection', 'forces', 'stock forms', 'scales of production', 'specialist techniques'] },
    designing: { title: 'Designing and making principles (8552 3.3)', keywords: ['designing and making principles', 'design strategies', 'communication', 'prototype', 'tolerances', 'material management'] },
    nea: { title: 'Non-exam assessment (NEA): autonomous ball-collecting robot', keywords: ['nea', 'non-exam assessment', 'autonomous robot', 'ball-collecting robot', 'design brief', 'specification', 'testing', 'evaluation'] }
  };
  var ALLOWED_REFS = {
    core: ['3.1.1', '3.1.2', '3.1.3', '3.1.4', '3.1.5', '3.1.6'],
    specialist: ['3.2.1', '3.2.2', '3.2.3', '3.2.4', '3.2.5', '3.2.6', '3.2.7', '3.2.8', '3.2.9', '3.2.10'],
    designing: ['3.3.1', '3.3.2', '3.3.3', '3.3.4', '3.3.5', '3.3.6', '3.3.7', '3.3.8', '3.3.9', '3.3.10', '3.3.11', '3.3.12'],
    nea: ['NEA']
  };
  var DIFFICULTY = { foundation: 'Foundation', core: 'Core', stretch: 'Stretch' };
  var MISCONCEPTION_LABELS = {
    'dt-six-rs': 'Confused the 6 Rs or sustainability idea',
    'dt-forces': 'Confused tension, compression, shear or torsion',
    'dt-energy-store': 'Confused an energy source with energy storage',
    'dt-smart-materials': 'Confused a smart material with a modern material',
    'dt-systems': 'Confused inputs, processes, outputs or open/closed loop',
    'dt-gears': 'Confused gear direction, ratio or mechanical advantage',
    'dt-scales': 'Confused one-off, batch, mass or continuous production',
    'dt-design-data': 'Confused primary data with secondary data',
    'dt-tolerances': 'Confused tolerance, accuracy or precision',
    'dt-nea': 'Confused iterative testing with final evaluation'
  };

  function slugOf(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function hashSeed(s) { var h = 2166136261; String(s || '').split('').forEach(function (c) { h ^= c.charCodeAt(0); h = (h * 16777619) >>> 0; }); return h || 1; }
  function shuffle(arr, seed) {
    var a = arr.slice(), s = seed || 1;
    function rnd() { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function uniqueStrings(arr) { var out = [], seen = {}; arr.forEach(function (x) { var s = String(x == null ? '' : x).trim(); if (s && !seen[s]) { seen[s] = 1; out.push(s); } }); return out; }
  function splitList(s) { if (Array.isArray(s)) return s.map(function (x) { return String(x == null ? '' : x).trim(); }).filter(Boolean); return String(s == null ? '' : s).split(';').map(function (x) { return x.trim(); }).filter(Boolean); }
  function canonicalAnswer(x) {
    var s = String(x == null ? '' : x).toLowerCase().replace(/[−–—]/g, '-').replace(/\s+/g, ' ').trim();
    if (/^-?\d+(?:\.\d+)?$/.test(s)) return String(Number(s));
    return s.replace(/[.,;:!?"'()[\]{}]/g, '');
  }
  function normDifficulty(d) { return DIFFICULTY[String(d == null ? '' : d).trim().toLowerCase()] || ''; }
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

  // DT numeracy templates, used when a topic does not supply its own calculations.
  function autoCalcs(spec, index, title) {
    var a = 4 + (index % 8), b = a + 5 + (index % 7);
    var total = 20 + (index % 25), faulty = 1 + (index % 4);
    var len = 12 + (index % 9), scale = 5;
    var w = 20 + (index % 12), h = 10 + (index % 8);
    var nominal = 50 + (index % 18);
    var part = 15 + (index % 5);
    var minEach = 4 + (index % 5);
    var templates = [
      { p: 'A prototype for "' + title + '" uses materials costing £' + a + ' and sells for £' + b + '. Calculate the profit per unit in £.', answer: b - a, w: 'Profit = selling price - material cost = £' + b + ' - £' + a + ' = £' + (b - a) + '.', h: 'Subtract the material cost from the selling price.' },
      { p: 'A batch of ' + total + ' units for "' + title + '" has ' + faulty + ' faulty units. Calculate the percentage faulty, to 1 decimal place.', answer: Math.round((1000 * faulty) / total) / 10, w: 'Percentage faulty = (' + faulty + ' / ' + total + ') x 100 = ' + (Math.round((1000 * faulty) / total) / 10) + '%.', h: 'Divide faulty units by total units, then multiply by 100.' },
      { p: 'A dimension on a drawing for "' + title + '" is ' + len + ' cm long. At a scale of 1:' + scale + ', what is the real length in cm?', answer: len * scale, w: 'Real length = drawing length x scale factor = ' + len + ' x ' + scale + ' = ' + (len * scale) + ' cm.', h: 'Multiply the drawing length by the scale factor.' },
      { p: 'A rectangular panel for "' + title + '" is ' + w + ' cm by ' + h + ' cm. Calculate its area in cm squared.', answer: w * h, w: 'Area = length x width = ' + w + ' x ' + h + ' = ' + (w * h) + ' cm squared.', h: 'Multiply length by width.' },
      { p: 'A part for "' + title + '" has a nominal length of ' + nominal + ' mm with a tolerance of +/- 0.2 mm. What is the maximum allowed length in mm?', answer: Math.round((nominal + 0.2) * 10) / 10, w: 'Maximum length = nominal + tolerance = ' + nominal + ' + 0.2 = ' + (nominal + 0.2) + ' mm.', h: 'Add the tolerance to the nominal size.' },
      { p: 'A 100 cm strip of material for "' + title + '" is cut into 4 equal parts, each ' + part + ' cm long. How much material is wasted in cm?', answer: 100 - 4 * part, w: 'Used = 4 x ' + part + ' = ' + (4 * part) + ' cm; waste = 100 - ' + (4 * part) + ' = ' + (100 - 4 * part) + ' cm.', h: 'Find the total length used, then subtract from 100.' },
      { p: 'Making one unit for "' + title + '" takes ' + minEach + ' minutes. How many minutes does a batch of 12 units take?', answer: minEach * 12, w: 'Total time = 12 x ' + minEach + ' = ' + (minEach * 12) + ' minutes.', h: 'Multiply the time per unit by 12.' },
      { p: 'A written paper for "' + title + '" is worth 80 marks. One question is worth 6 marks. Calculate the percentage of the paper that question is worth, to 1 decimal place.', answer: Math.round((1000 * 6) / 80) / 10, w: 'Percentage = (6 / 80) x 100 = 7.5%.', h: 'Divide the question marks by the total marks, then multiply by 100.' }
    ];
    var i1 = (index * 2) % templates.length, i2 = (index * 2 + 3) % templates.length;
    if (i1 === i2) i2 = (i2 + 1) % templates.length;
    return [templates[i1], templates[i2]];
  }

  function buildLesson(spec, index, allTerms, allFactAnswers) {
    if (!spec || typeof spec !== 'object') throw new Error('DT 8552 spec ' + index + ' is not an object');
    if (!spec.id) throw new Error('DT 8552 spec ' + index + ' needs an id');
    var id = 'dt8552-' + slugOf(spec.id);
    var info = SECTION_INFO[spec.sec];
    if (!info) throw new Error(id + ' has unknown section ' + spec.sec);
    var sp = String(spec.sp || '').trim();
    if ((ALLOWED_REFS[spec.sec] || []).indexOf(sp) < 0) throw new Error(id + ' has spec ' + sp + ' not valid for section ' + spec.sec);
    var diff = normDifficulty(spec.diff);
    if (!diff) throw new Error(id + ' needs diff foundation, core or stretch');
    var rich = !!spec.rich;
    var teach = String(spec.teach || '').trim();
    var examples = (spec.examples || []).map(function (x) { return String(x || '').trim(); }).filter(Boolean);
    if (teach.length < (rich ? 450 : 120)) throw new Error(id + ' teach needs at least ' + (rich ? 450 : 120) + ' characters, got ' + teach.length);
    if (examples.length < 2) throw new Error(id + ' needs at least 2 worked examples, got ' + examples.length);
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
    if (!reteach) reteach = rich ? ('Use the worked example for ' + spec.title + ' and the key idea: ' + (formal || teach).slice(0, 220)) : ('Go back to the teaching for ' + spec.title + ' and match each key term to its definition.');

    var terms = [];
    (spec.terms || []).forEach(function (t) {
      var o = Array.isArray(t) ? { term: String(t[0] || '').trim(), definition: String(t[1] || '').trim() } : { term: String(t && t.term || '').trim(), definition: String(t && t.definition || '').trim() };
      if (o.term && o.definition) terms.push(o);
    });
    terms = terms.filter(function (t, i, arr) { return arr.findIndex(function (x) { return canonicalAnswer(x.term) === canonicalAnswer(t.term); }) === i; });
    if (terms.length !== 4) throw new Error(id + ' needs exactly 4 key terms, got ' + terms.length);

    var facts = terms.map(function (t) {
      return { p: 'Name the design and technology term: ' + t.definition, a: [t.term], w: t.term + ' means: ' + t.definition, h: 'Look at the key terms for this lesson.' };
    });
    var calcs = (spec.calcs || []).map(function (c) {
      if (Array.isArray(c)) return { p: String(c[0] || '').trim(), answer: Number(c[1]), w: String(c[2] || '').trim(), tol: c[3], display: c[4], h: String(c[5] || '').trim() };
      return { p: String(c && c.p || '').trim(), answer: Number(c && c.answer), w: String(c && c.w || '').trim(), tol: c && c.tol, display: c && c.display, h: String(c && c.h || '').trim() };
    });
    if (!calcs.length) calcs = autoCalcs(spec, index, spec.title);
    if (calcs.length !== 2) throw new Error(id + ' needs exactly 2 numeric calculations, got ' + calcs.length);
    calcs.forEach(function (c, i) {
      if (!c.p) throw new Error(id + ' calculation ' + (i + 1) + ' has no prompt');
      if (!Number.isFinite(c.answer)) throw new Error(id + ' calculation ' + (i + 1) + ' answer is not finite');
      if (!c.w) c.w = 'Work through the calculation carefully and check the units.';
    });

    var teachBack = (spec.teachBack || []).map(function (x) { return String(x || '').trim(); }).filter(Boolean);
    if (rich && teachBack.length < 3) throw new Error(id + ' rich lesson needs at least 3 teachBack points');
    if (!rich && !teachBack.length) teachBack = terms.slice(0, 3).map(function (t) { return t.term + ' means ' + t.definition; });

    var baseWhy = 'AQA GCSE Design and Technology 8552 ' + sp + ' (' + spec.title + ').';
    function mkReteach(extra) { return extra || reteach; }
    function misPatch(q, on) { if (rich && misconception && on !== false) { q.misconceptionId = misconception; q.misconceptions = [misconception]; } return q; }
    function typedFromFact(f, i) {
      return misPatch({ type: 'typed', prompt: f.p, accept: f.a.slice(), why: f.w || baseWhy, reteach: mkReteach(f.r), hint: f.h || 'Check the key terms for this lesson.' }, i === 2 || i === 3);
    }
    function factChoice(f, n) {
      var correct = f.a[0];
      var pot = [];
      facts.forEach(function (o) { o.a.forEach(function (x) { if (x && x !== correct && canonicalAnswer(x) !== canonicalAnswer(correct)) pot.push(x); }); });
      (allFactAnswers || []).forEach(function (x) { if (x && x !== correct && canonicalAnswer(x) !== canonicalAnswer(correct)) pot.push(x); });
      pot = uniqueStrings(pot).filter(function (x) { return canonicalAnswer(x) !== canonicalAnswer(correct); });
      var distract = shuffle(pot, hashSeed(id + '|fc|' + n)).slice(0, 3);
      if (distract.length < 3) distract = distract.concat(['none of these', 'an unrelated process', 'the opposite rule']).slice(0, 3);
      var opts = shuffle([correct].concat(distract), hashSeed(id + '|fco|' + n));
      return misPatch({ type: 'choice', prompt: 'Choose the correct term: ' + f.p.replace(/^Name the design and technology term:\s*/i, ''), options: opts, answer: opts.indexOf(correct), why: f.w || baseWhy, reteach: mkReteach(f.r), hint: f.h || 'Eliminate the options that do not match the definition.' }, n === 3);
    }
    function termChoice(termObj, which, n) {
      if (which === 0) {
        var others = terms.filter(function (t) { return t.term !== termObj.term; }).map(function (t) { return t.term; });
        var pool = others.slice();
        (allTerms || []).forEach(function (t) { if (t.term !== termObj.term && pool.indexOf(t.term) < 0) pool.push(t.term); });
        var distract = shuffle(pool, hashSeed(id + '|tc|' + n)).slice(0, 3);
        if (distract.length < 3) distract = distract.concat(['the opposite operation', 'a decorative finish', 'none of these']).slice(0, 3);
        var opts = shuffle([termObj.term].concat(distract), hashSeed(id + '|tco|' + n));
        return { type: 'choice', prompt: 'Which key term matches this description? ' + termObj.definition, options: opts, answer: opts.indexOf(termObj.term), why: termObj.term + ' means: ' + termObj.definition, reteach: mkReteach(''), hint: 'Match the exact meaning to the key term.' };
      }
      var defs = [termObj.definition];
      terms.forEach(function (t) { if (t.term !== termObj.term && defs.indexOf(t.definition) < 0) defs.push(t.definition); });
      (allTerms || []).forEach(function (t) { if (t.term !== termObj.term && defs.indexOf(t.definition) < 0 && defs.length < 4) defs.push(t.definition); });
      var dopts = shuffle(defs.slice(0, 4), hashSeed(id + '|td|' + n));
      return { type: 'choice', prompt: 'Which definition matches the key term "' + termObj.term + '"?', options: dopts, answer: dopts.indexOf(termObj.definition), why: termObj.term + ' means: ' + termObj.definition, reteach: mkReteach(''), hint: 'Say the meaning of the term before reading the options.' };
    }
    function numericFromSpec(c) {
      var tol = c.tol != null && Number.isFinite(Number(c.tol)) ? Number(c.tol) : 0.01;
      return misPatch({ type: 'numeric', prompt: c.p, answer: c.answer, unit: '', tolerance: tol, display: c.display != null ? String(c.display) : String(c.answer), why: c.w || baseWhy, reteach: mkReteach(c.r), hint: c.h || 'Work through the steps carefully.' }, true);
    }
    function writtenFromSpec() {
      var kps = terms.slice(0, 3).map(function (t) {
        return { label: t.term, any: uniqueStrings([t.term].concat(splitList(t.definition))) };
      });
      var prompt = 'Explain ' + String(spec.title).toLowerCase() + ' in design and technology. Use the key terms in your answer.';
      var model = teach + ' Key points: ' + kps.map(function (k) { return k.label; }).join('; ') + '.';
      return { type: 'written', prompt: prompt, keyPoints: kps, minPoints: 2, model: model, why: 'Use the key terms and the taught explanation; each key point earns a mark.', reteach: mkReteach(''), hint: 'Name each key term and say what it means in a full sentence.', hard: true };
    }
    function definitionChoice() {
      var t0 = terms[0];
      var opts = [t0.definition];
      terms.slice(1).forEach(function (t) { if (opts.indexOf(t.definition) < 0) opts.push(t.definition); });
      opts = shuffle(opts.slice(0, 4), hashSeed(id + '|dc|'));
      return { type: 'choice', prompt: 'Which statement about "' + t0.term + '" is correct?', options: opts, answer: opts.indexOf(t0.definition), why: t0.term + ' means: ' + t0.definition, reteach: mkReteach(''), hint: 'Check the exact definition of the term.' };
    }

    var ftyped = facts.map(typedFromFact);
    var fchoices = facts.map(function (f, i) { return factChoice(f, i); });
    var tchoices = [];
    terms.forEach(function (t, i) { tchoices.push(termChoice(t, 0, i)); tchoices.push(termChoice(t, 1, i)); });
    var curated = misPatch(definitionChoice(), true);
    var easySeq = [
      ftyped[0], tchoices[0], fchoices[0], tchoices[1], ftyped[1], fchoices[1], tchoices[2], tchoices[3],
      curated, ftyped[2], tchoices[4], fchoices[2], tchoices[5], ftyped[3], tchoices[6], fchoices[3], tchoices[7]
    ];
    var hard = [numericFromSpec(calcs[0]), numericFromSpec(calcs[1]), writtenFromSpec()];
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
    function normalizeQuestion(q) { var out = {}; Object.keys(q).forEach(function (k) { if (k && k.charAt(0) !== '_') out[k] = q[k]; }); out.hard = !!q.hard; return out; }
    var steps = questions.slice(0, 19).map(function (q, i) {
      var hardStep = i >= 17;
      q.hard = hardStep;
      var step = { title: spec.title + ': ' + (hardStep ? 'harder practice ' + (i - 16) : 'practice ' + (i + 1)), teach: teach, example: examples[i % examples.length], question: normalizeQuestion(q), hard: hardStep };
      if (rich) { step.analogy = analogy; step.formal = formal; if (i === 0 && faded) step.faded = faded; }
      return step;
    });
    var finalCheck = normalizeQuestion(questions[19]);
    finalCheck.hard = true;

    var keywords = [];
    function addKw(k) { var x = String(k || '').toLowerCase().trim(); if (x && keywords.indexOf(x) < 0) keywords.push(x); }
    ['aqa design and technology', 'aqa dt', '8552', '8555', 'gcse design and technology', 'design and technology', 'dt', 'paper 1', 'nea', 'autonomous robot', 'ball-collecting robot', 'january trial dt', 'year 11 dt'].forEach(addKw);
    (info.keywords || []).forEach(addKw);
    addKw(spec.title); addKw(sp); addKw(diff.toLowerCase());
    if (rich) addKw('rich teaching');
    terms.forEach(function (t) { addKw(t.term); });
    (spec.keywords || []).forEach(addKw);

    var paper = spec.sec === 'nea' ? 2 : 1;
    var paperLabel = spec.sec === 'nea' ? 'NEA · 8552' : 'Paper 1 · 8552';
    var flags = ['AQA 8552', paperLabel];
    if (rich) flags.push('Rich teaching');
    var summary = 'AQA GCSE Design and Technology 8552/8555 ' + sp + ' · ' + diff + ' · ' + paperLabel + ' · January trial list: ' + spec.summary;

    return {
      id: id, title: spec.title, subject: 'Design and Technology', category: 'design-technology', level: 'GCSE', levelLabel: 'GCSE 9-1',
      topicKey: slugOf(spec.title), keywords: keywords, summary: summary, estimatedMin: 30, minQuestions: 20, drill: true,
      unit: spec.sec, unitTitle: 'AQA GCSE Design and Technology 8552/8555 · ' + info.title, section: spec.sec, sectionTitle: info.title,
      specPoint: sp, spec: sp, specCodes: [sp], difficulty: diff, difficultyLabel: diff, examBoard: 'AQA',
      qualification: 'AQA GCSE Design and Technology 8552', dtCourse: true, dtPaper: paper, dtSection: spec.sec,
      schoolSubject: 'AQA Design and Technology 8552/8555', papersLabel: paperLabel,
      rich: rich, misconception: misconception, teachBack: teachBack.slice(0, 5),
      trial: true, examWindow: 'January trial', trialLabel: 'January trial list',
      trialNote: 'On the January trial list for AQA GCSE Design and Technology 8552/8555 (Thu 14 Jan 2027, 13:30). No school DT revision list was supplied, so the whole published AQA 8552 specification is marked for the January trial; the NEA guidance lessons support the autonomous ball-collecting robot project and the written paper.',
      glossary: terms.map(function (t) { return { term: t.term, definition: t.definition }; }),
      steps: steps,
      recap: { points: (spec.recap ? [spec.recap] : [terms[0].term + ': ' + terms[0].definition]).concat(spec.neaMilestones && spec.neaMilestones.length ? spec.neaMilestones.reduce(function (acc, m) { return acc.concat(['NEA milestone (' + m.stage + '): ' + m.title, 'Done when: ' + m.doneWhen.join('; ') + '. Evidence: ' + m.evidence + '.']); }, []) : []).concat(['AQA GCSE Design and Technology 8552/8555 · ' + sp + ' · ' + diff + ' · ' + paperLabel + ' · January trial list.']) },
      neaMilestones: spec.neaMilestones || [],
      finalCheck: finalCheck
    };
  }

  function buildLessons(parts) {
    var specs = [];
    (Array.isArray(parts) ? parts : []).forEach(function (part) { if (Array.isArray(part)) part.forEach(function (s) { specs.push(s); }); else if (part) specs.push(part); });
    var allTerms = [], allFactAnswers = [];
    specs.forEach(function (sp) {
      (sp.terms || []).forEach(function (t) { var o = Array.isArray(t) ? { term: t[0], definition: t[1] } : t; if (o && o.term && o.definition) { allTerms.push(o); if (allFactAnswers.indexOf(o.term) < 0) allFactAnswers.push(o.term); } });
    });
    var seenId = {};
    return specs.map(function (spec, i) {
      var l = buildLesson(spec, i, allTerms, allFactAnswers);
      if (seenId[l.id]) throw new Error('Duplicate DT 8552 lesson id: ' + l.id);
      seenId[l.id] = true;
      return l;
    });
  }

  return { SECTION_INFO: SECTION_INFO, ALLOWED_REFS: ALLOWED_REFS, MISCONCEPTION_LABELS: MISCONCEPTION_LABELS, buildLessons: buildLessons, slugOf: slugOf };
});
