/*
 * OnTask offline lesson generator. Picks a curated topic card, a procedural
 * maths/science generator with random examples, or a reliable study-frame
 * lesson. No network and no API key. The accuracy limit of the study-frame
 * fallback is stated inside every generated lesson.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./topic-library'), require('./gen-maths-a').concat(require('./gen-maths-b')), require('./gen-physics').concat(require('./gen-chem'), require('./gen-bio')), require('./lesson'), require('./gen-util'), require('./olympiad-gen'));
  } else {
    root.OnTaskLessonGen = factory(root.OnTaskTopicLibrary || {}, (root.OnTaskGenMathsA || []).concat(root.OnTaskGenMathsB || []), (root.OnTaskGenPhysics || []).concat(root.OnTaskGenChem || [], root.OnTaskGenBio || []), root.OnTaskLesson, root.OnTaskGenUtil, root.OnTaskOlympiadGen);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Library, Maths, Science, Lesson, U, OlympiadGen) {
  'use strict';
  const SUBJECTS = (Library && Library.SUBJECTS) || {};
  const FRAMES = (Library && Library.STUDY_FRAMES) || {};
  const CARDS = (Library && Library.CARDS) || [];
  const MATH_FAMILIES = (Array.isArray(Maths) ? Maths : []).map(function (f) { return Object.assign({ subject: 'maths' }, f); });
  const SCI_FAMILIES = Array.isArray(Science) ? Science : [];
  const GENERIC_FALLBACKS = { maths: 'arithmetic', physics: 'motion', chemistry: 'moles', biology: 'percentage-change' };
  const FACT_SUBJECTS = ['english-language', 'english-literature', 'history', 'geography', 'computer-science', 'spanish', 'french', 'religious-studies', 'economics', 'business', 'psychology', 'sociology', 'music', 'art'];

  function normPhrase(v) {
    return String(v == null ? '' : v).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9']+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function hasPhrase(padded, phrase) {
    const p = normPhrase(phrase);
    return !!p && padded.indexOf(' ' + p + ' ') >= 0;
  }
  function cleanTopicLabel(raw) {
    let t = String(raw == null ? '' : raw).replace(/\s+/g, ' ').trim();
    t = t.replace(/^(ks3|gcse|igcse|a[\s-]?level|as[\s-]?level|year\s*(10|11|12|13|7|8|9))\b[\s:,\-]*/i, '').trim();
    t = t.replace(/^[\s:,\-]+|[\s:,\-]+$/g, '');
    if (!t) t = 'Your topic';
    t = t.slice(0, 80);
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  function subjectExtraKeywords(key) {
    let out = [];
    const add = function (arr) { out = out.concat(arr || []); };
    if (key === 'maths') MATH_FAMILIES.forEach(function (f) { add(f.keywords); });
    else SCI_FAMILIES.filter(function (f) { return f.subject === key; }).forEach(function (f) { add(f.keywords); });
    CARDS.filter(function (c) { return c.category === key; }).forEach(function (c) { add(c.keywords); add([c.title]); });
    return out;
  }
  function detectSubject(query) {
    const q = normPhrase(query);
    if (!q) return null;
    const padded = ' ' + q + ' ';
    let best = null;
    Object.keys(SUBJECTS).forEach(function (key) {
      const sub = SUBJECTS[key];
      let score = 0;
      [sub.label, sub.subject, key.replace(/-/g, ' ')].forEach(function (name) {
        if (hasPhrase(padded, name)) score = Math.max(score, 200 + normPhrase(name).length);
      });
      let kws = (sub.keywords || []).concat(subjectExtraKeywords(key));
      kws.forEach(function (kw) {
        if (hasPhrase(padded, kw)) score = Math.max(score, 20 + normPhrase(kw).length * 3);
      });
      if (score > 0 && (!best || score > best.score)) best = { key: key, score: score };
    });
    if (!best && hasPhrase(padded, 'english')) best = { key: 'english-language', score: 20 };
    if (!best && hasPhrase(padded, 'study skills')) best = { key: 'general', score: 20 };
    return best ? best.key : null;
  }
  function familiesFor(subjectKey) {
    if (subjectKey === 'maths') return MATH_FAMILIES;
    return SCI_FAMILIES.filter(function (f) { return f.subject === subjectKey; });
  }
  function matchFamily(subjectKey, query) {
    const padded = ' ' + normPhrase(query) + ' ';
    let best = null;
    familiesFor(subjectKey).forEach(function (f) {
      let score = 0;
      (f.keywords || []).forEach(function (kw) {
        if (hasPhrase(padded, kw)) score = Math.max(score, normPhrase(kw).length);
      });
      if (score > 0 && (!best || score > best.score)) best = { family: f, score: score };
    });
    return best ? best.family : null;
  }
  function matchCard(subjectKey, query) {
    const padded = ' ' + normPhrase(query) + ' ';
    let best = null;
    CARDS.filter(function (c) { return c.category === subjectKey; }).forEach(function (card) {
      let score = 0;
      (card.keywords || []).concat([card.title]).forEach(function (kw) {
        if (hasPhrase(padded, kw)) score = Math.max(score, normPhrase(kw).length);
      });
      if (score > 0 && (!best || score > best.score)) best = { card: card, score: score };
    });
    return best ? best.card : null;
  }
  function subjectMeta(subjectKey) {
    if (SUBJECTS[subjectKey]) return SUBJECTS[subjectKey];
    return { label: 'Study Skills', subject: 'Study Skills', category: 'study-skills' };
  }
  function toSteps(rows) {
    return (Array.isArray(rows) ? rows : []).map(function (r) {
      if (Array.isArray(r)) return { title: r[0], teach: r[1], example: r[2], question: r[3] };
      return r;
    });
  }
  function fallbackFrame(subjectKey) {
    return FRAMES[subjectKey] || FRAMES.general;
  }
  function detectOlympiadTrack(query) {
    const q = ' ' + normPhrase(query) + ' ';
    if (!q.trim()) return '';
    const hasBio = /\bbio\b/.test(q) || hasPhrase(q, 'british informatics olympiad') || hasPhrase(q, 'informatics olympiad') || hasPhrase(q, 'bio olympiad') || hasPhrase(q, 'bio round 1');
    if (hasBio) {
      const bioCompute = /\b(number base|number bases|modular|greedy|interval|intervals|graph|bfs|binary|big integer|big integers|complexity|programming|python|c\+\+|algorithm|algorithms|code|coding|informatics|computer|search|tree|sort|sorting|bit|bits|carry|operations|exponent|exponents|power|powers)\b/.test(q);
      if (bioCompute || hasPhrase(q, 'british informatics olympiad') || hasPhrase(q, 'informatics olympiad') || hasPhrase(q, 'bio olympiad') || hasPhrase(q, 'bio round 1') || q.trim() === 'bio') return 'bio';
    }
    if (/\bicho\b/.test(q) || hasPhrase(q, 'chemistry olympiad')) return 'icho';
    if (/\bimo\b/.test(q) || /\bbmo[12]?\b/.test(q) || hasPhrase(q, 'maths olympiad') || hasPhrase(q, 'math olympiad')) return 'imo';
    if (hasPhrase(q, 'olympiad')) return /\bchem/.test(q) ? 'icho' : (/\bmath/.test(q) ? 'imo' : '');
    return '';
  }

  // Decide what a topic will produce. Pure apart from the random numbers inside a procedural build (not used here).
  function choose(topic, level) {
    const text = String(topic == null ? '' : topic).trim();
    if (!text) return { ok: false, error: 'Type a topic first, for example "GCSE chemistry moles" or "fractions".' };
    const explicit = Lesson.levelFromQuery ? Lesson.levelFromQuery(text) : null;
    const chosenLevel = Lesson.normLevel(explicit || level);
    const topicLabel = cleanTopicLabel(text);
    const olympiadTrack = detectOlympiadTrack(text);
    if (olympiadTrack && OlympiadGen) {
      const fam = OlympiadGen.matchFamily(olympiadTrack, text) || OlympiadGen.familiesFor(olympiadTrack)[0];
      const okey = olympiadTrack === 'imo' ? 'maths' : olympiadTrack === 'icho' ? 'chemistry' : 'computer-science';
      const ometa = subjectMeta(okey);
      return { ok: true, kind: 'olympiad', track: olympiadTrack, family: fam, subjectKey: okey, meta: ometa, level: chosenLevel, topicLabel: topicLabel, generator: 'olympiad-' + olympiadTrack + ':' + fam.key, generatorLabel: (olympiadTrack === 'imo' ? 'IMO' : olympiadTrack === 'icho' ? 'IChO' : 'BIO') + ' random problem generator', accuracyNote: OlympiadGen.NOTE, matching: true };
    }
    const subjectKey = detectSubject(text) || 'general';
    const meta = subjectMeta(subjectKey);
    if (meta.procedural) {
      const family = matchFamily(subjectKey, text);
      if (family) {
        return { ok: true, kind: 'procedural', subjectKey: subjectKey, meta: meta, level: chosenLevel, topicLabel: topicLabel, family: family, generator: subjectKey + ':' + family.key, generatorLabel: meta.label + ' practice generator', accuracyNote: '', matching: true };
      }
      const fallback = familiesFor(subjectKey).find(function (f) { return f.key === GENERIC_FALLBACKS[subjectKey]; }) || familiesFor(subjectKey)[0];
      return { ok: true, kind: 'generic', subjectKey: subjectKey, meta: meta, level: chosenLevel, topicLabel: topicLabel, family: fallback, generator: subjectKey + ':generic-' + fallback.key, generatorLabel: 'Generic ' + meta.label + ' practice', accuracyNote: 'No dedicated ' + meta.label + ' generator matches "' + topicLabel + '" yet. This lesson practises core ' + meta.label + ' skills with new random numbers. Check the exact "' + topicLabel + '" method with your textbook, class notes or Freebuff.', matching: false };
    }
    const card = matchCard(subjectKey, text);
    if (card) {
      return { ok: true, kind: 'card', subjectKey: subjectKey, meta: meta, level: chosenLevel, topicLabel: topicLabel, card: card, generator: 'topic-library:' + card.key, generatorLabel: 'Topic library card', accuracyNote: 'Built from OnTask\'s curated topic card on ' + card.title + '. Check details against your specification or textbook.', matching: true };
    }
    const frames = fallbackFrame(subjectKey);
    const note = frames.note || 'No curated facts are stored for this exact topic. This study-frame lesson teaches reliable subject skills. Check specific facts with your textbook or Freebuff.';
    return { ok: true, kind: 'study-frame', subjectKey: subjectKey, meta: meta, level: chosenLevel, topicLabel: topicLabel, frames: frames, generator: 'study-frame:' + subjectKey, generatorLabel: meta.label + ' study frame', accuracyNote: note, matching: false };
  }

  function plan(topic, level) {
    const c = choose(topic, level);
    if (!c.ok) return c;
    return {
      ok: true, topic: String(topic), topicLabel: c.topicLabel, level: c.level, levelLabel: Lesson.levelLabel(c.level),
      subjectKey: c.subjectKey, subject: c.meta.subject, category: c.meta.category, subjectLabel: c.meta.label,
      kind: c.kind, generator: c.generator, generatorLabel: c.generatorLabel, accuracyNote: c.accuracyNote,
      matching: c.matching, canGenerate: true,
      matchLabel: c.kind === 'olympiad' ? (c.track === 'imo' ? 'IMO' : c.track === 'icho' ? 'IChO' : 'BIO') + ' random problem with worked steps, hints and checks' : c.kind === 'procedural' ? 'New random practice with worked steps and unit checks' : c.kind === 'card' ? 'Curated topic card from the offline library' : c.kind === 'generic' ? 'Core practice with new numbers (no dedicated generator for this topic yet)' : 'Study-frame lesson from the reliable subject library (no curated facts for this exact topic)'
    };
  }

  function randomSeed() {
    const c = typeof globalThis !== 'undefined' ? globalThis.crypto : null;
    if (c && typeof c.getRandomValues === 'function') { const arr = new Uint32Array(1); c.getRandomValues(arr); return arr[0] || 1; }
    return (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0 || 1;
  }
  function slug(v) { return normPhrase(v).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30) || 'topic'; }

  function generateLesson(topic, level, opts) {
    const options = opts || {};
    const c = choose(topic, options.level != null ? options.level : level);
    if (!c.ok) throw new Error(c.error);
    const seed = options.seed != null ? (Number(options.seed) >>> 0) || 1 : randomSeed();
    const rng = U.makeRng(seed);
    let raw = null, generator = c.generator, accuracyNote = c.accuracyNote, title = '', summary = '', steps = [], recap = [], final = null, keywords = [];
    if (c.kind === 'olympiad') {
      raw = OlympiadGen.generate(c.track, c.family.key, { seed: seed, topic: String(topic), topicLabel: c.topicLabel, level: c.level });
      raw.source = 'generated';
      raw.subject = c.meta.subject; raw.category = c.meta.category; raw.level = c.level;
      raw.generator = generator; raw.accuracyNote = accuracyNote || raw.accuracyNote || '';
      raw.title = (c.track === 'imo' ? 'IMO practice: ' : c.track === 'icho' ? 'IChO practice: ' : 'BIO practice: ') + c.family.title;
      raw.summary = 'Generated ' + (c.track === 'imo' ? 'IMO maths' : c.track === 'icho' ? 'IChO chemistry' : 'BIO informatics') + ' practice for "' + c.topicLabel + '" with fresh numbers, worked steps, hints and checks.';
    } else if (c.kind === 'procedural' || c.kind === 'generic') {
      raw = c.family.build(rng, { topic: String(topic), topicLabel: c.topicLabel, level: c.level });
      raw.source = 'generated';
      raw.subject = c.meta.subject; raw.category = c.meta.category; raw.level = c.level;
      raw.generator = generator; raw.accuracyNote = accuracyNote || raw.accuracyNote || '';
      raw.title = (c.kind === 'generic' ? 'Core ' + c.meta.label + ' practice: ' : '') + c.topicLabel;
      raw.summary = c.kind === 'generic' ? 'Generic practice for "' + c.topicLabel + '" using fresh numbers and core ' + c.meta.label + ' skills.' : 'Generated ' + c.meta.label + ' practice for "' + c.topicLabel + '" with fresh numbers, worked steps, hints and unit checks.';
    } else if (c.kind === 'card') {
      const card = c.card;
      raw = {
        title: card.title, subject: card.subject, category: card.category, level: c.level, summary: card.summary,
        steps: toSteps(card.steps), recap: { points: (card.recap || []).slice() }, finalCheck: card.final,
        keywords: [c.topicLabel, card.title].concat(card.keywords || [])
      };
      generator = 'topic-library:' + card.key; accuracyNote = c.accuracyNote;
      raw.generator = generator; raw.accuracyNote = accuracyNote;
    } else {
      const frames = c.frames;
      raw = {
        title: 'Topic study: ' + c.topicLabel, subject: c.meta.subject, category: c.meta.category, level: c.level,
        summary: 'Topic study lesson for "' + c.topicLabel + '" using OnTask\'s reliable ' + c.meta.label + ' study frame. ' + frames.note,
        steps: toSteps(frames.steps).map(function (st) { return { title: st.title, teach: st.teach, example: st.example, question: st.question }; }),
        recap: { points: frames.steps.map(function (st) { return st[0] + ' is part of the reliable ' + c.meta.label + ' method.'; }) },
        finalCheck: frames.final, keywords: [c.topicLabel, c.meta.label, 'study frame']
      };
      generator = 'study-frame:' + c.subjectKey; accuracyNote = frames.note;
      raw.generator = generator; raw.accuracyNote = accuracyNote;
    }
    raw.id = ('gen-' + (c.kind === 'olympiad' ? c.track : c.subjectKey) + '-' + slug(c.topicLabel) + '-' + seed.toString(36)).slice(0, 80);
    raw.topicKey = normPhrase(c.topicLabel) || raw.topicKey || 'generated topic';
    raw.keywords = Array.from(new Set((raw.keywords || []).concat([c.topicLabel, c.meta.label, c.meta.subject]).map(function (k) { return String(k || '').toLowerCase(); }).filter(Boolean))).slice(0, 24);
    raw.source = 'generated';
    raw.createdAt = options.now || Date.now(); raw.updatedAt = options.now || Date.now();
    const clean = Lesson.cleanLesson(raw, { source: 'generated' });
    clean.source = 'generated';
    clean.generator = generator;
    clean.accuracyNote = accuracyNote || raw.accuracyNote || '';
    return clean;
  }

  return {
    plan: plan, generateLesson: generateLesson, detectSubject: detectSubject, cleanTopicLabel: cleanTopicLabel,
    normPhrase: normPhrase, FACT_SUBJECTS: FACT_SUBJECTS, randomSeed: randomSeed
  };
});
