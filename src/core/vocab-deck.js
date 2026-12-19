/*
 * OnTask Spanish vocabulary decks (Round 14).
 * Pure helpers for Quizlet decks: exact term cleanup, worked examples, 20-question
 * mixed recall sessions (ES->EN, EN->ES and fill-the-gap), and spaced retrieval.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskVocabDeck = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var DAY = 86400000;
  var INTERVALS = [1, 3, 7, 14, 30, 60];
  var POS = '(?:v|m|f|m\\/f|f\\/m|adj|adv|m, pl|f, pl|m/f, pl|f/m, pl|mpl|m pl|m, p|f, p|adj, m/f|n|exp|expr|phrase|phr)';
  var POS_END = new RegExp('\\s*\\(' + POS + '\\)\\s*$', 'i');
  var POS_ANY = new RegExp('\\s*\\(' + POS + '\\)', 'gi');

  function str(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }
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
    arr.forEach(function (x) { var s = str(x); if (s && !seen[s]) { seen[s] = true; out.push(s); } });
    return out;
  }
  function cap(s) { s = String(s || ''); return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  function tagOf(es) {
    var m = POS_END.exec(es || '');
    return m ? m[0].trim().replace(/^\(|\)$/g, '').toLowerCase() : '';
  }
  function stripTags(es) { return str(str(es).replace(POS_ANY, ' ')); }
  function stripAllParens(es) { return str(str(es).replace(/\s*\([^()]*\)/g, ' ')); }
  function cleanPhrase(es) { return stripAllParens(es) || stripTags(es) || str(es); }

  function answerVariants(es) {
    var raw = str(es);
    var out = [raw, stripTags(raw), stripAllParens(raw)];
    var base = stripAllParens(raw);
    // Expand common gender endings: abuelo/a -> abuelo, abuela; trabajador/a -> trabajador, trabajadora; buen/o/a -> bueno, buena, buen.
    if (/o\/a$/.test(base)) { var p = base.slice(0, -3); out.push(p + 'o', p + 'a'); }
    if (/a\/o$/.test(base)) { var q = base.slice(0, -3); out.push(q + 'o', q + 'a'); }
    else if (/[a-z]\/a$/.test(base)) { var r = base.slice(0, -2); out.push(r, r + 'a'); }
    if (/\/o\/a$/.test(base)) { var t = base.slice(0, -4); out.push(t + 'o', t + 'a', t); }
    return uniqueStrings(out.map(function (x) { return x.replace(/\s+/g, ' ').trim(); }));
  }
  function englishVariants(en) {
    var raw = str(en);
    var out = [raw, raw.replace(/^to\s+/i, ''), raw.replace(/^the\s+/i, ''), raw.replace(/^a\s+/i, ''), raw.replace(/^an\s+/i, '')];
    return uniqueStrings(out);
  }

  function makeExample(es, en) {
    var tag = tagOf(es);
    var clean = cleanPhrase(es);
    var meaning = str(en);
    if (tag === 'v' && /^to\b/i.test(meaning)) {
      var inf = stripAllParens(es).replace(/^to\s+/i, '');
      return { ex: 'Es importante ' + inf + '.', exEn: 'It is important ' + meaning + '.' };
    }
    if (/^m\b|^f\b|^m, pl|^f, pl|^mpl|^m pl|^m, p|^f, p|^m\/f/.test(tag)) {
      var plural = /pl|m p|f p|, p/.test(tag);
      var noun = clean.replace(/^(el|la|los|las)\s+/i, '');
      var englishNoun = meaning.replace(/^(the|a|an)\s+/i, '');
      return {
        ex: 'En mi opinión, ' + noun + (plural ? ' son muy importantes.' : ' es muy importante.'),
        exEn: 'In my opinion, ' + englishNoun + (plural ? ' are very important.' : ' is very important.')
      };
    }
    if (/^adj\b/.test(tag)) {
      var adj = clean.replace(/^[^/]+\//, '');
      if (/o\/a$/.test(adj)) adj = adj.slice(0, -3) + 'o';
      else if (/\/a$/.test(adj)) adj = adj.slice(0, -2);
      if (/o\/a$/.test(clean)) adj = clean.slice(0, -3) + 'o';
      var engAdj = meaning.replace(/^(the|a|an)\s+/i, '');
      return { ex: 'Es muy ' + adj + '.', exEn: 'It is very ' + engAdj + '.' };
    }
    return {
      ex: 'En español, «' + clean + '» quiere decir «' + meaning + '».',
      exEn: 'In Spanish, “' + clean + '” means “' + meaning + '”.'
    };
  }

  function normalizeDeck(raw) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.terms)) return null;
    var terms = raw.terms.map(function (t, i) {
      var es = str(Array.isArray(t) ? t[0] : t && t.es);
      var en = str(Array.isArray(t) ? t[1] : t && t.en);
      var unclear = !!(t && t.unclear) || !es || !en;
      var ex = makeExample(es, en);
      return { i: i, es: es, en: en, ex: ex.ex, exEn: ex.exEn, answer: answerVariants(es), enAnswers: englishVariants(en), unclear: unclear };
    });
    return {
      id: str(raw.id), key: str(raw.key), quizletId: str(raw.quizletId), quizletUrl: str(raw.quizletUrl),
      title: str(raw.title), shortTitle: str(raw.shortTitle || raw.title), section: str(raw.section || 'core'),
      terms: terms
    };
  }

  function usableTerms(deck) { return deck.terms.filter(function (t) { return t && !t.unclear && t.es && t.en; }); }
  function pairKey(t) { return t.es + '||' + t.en; }

  function selectTerms(deck, progress, now, count) {
    count = count || 20;
    var usable = usableTerms(deck);
    var state = (progress && progress.terms) || {};
    var due = [], unseen = [], later = [];
    usable.forEach(function (t) {
      var p = state[t.i];
      if (!p || !p.seen) unseen.push(t);
      else if (!p.dueAt || p.dueAt <= now) due.push(t);
      else later.push(t);
    });
    due.sort(function (a, b) { return (state[a.i].dueAt || 0) - (state[b.i].dueAt || 0) || (state[a.i].level || 0) - (state[b.i].level || 0) || a.i - b.i; });
    later.sort(function (a, b) { return (state[a.i].dueAt || 0) - (state[b.i].dueAt || 0) || a.i - b.i; });
    var picked = [], seenPair = {};
    function take(list) {
      for (var i = 0; i < list.length && picked.length < count; i++) {
        var t = list[i], k = pairKey(t);
        if (seenPair[k]) continue;
        seenPair[k] = true; picked.push(t);
      }
    }
    take(due.slice(0, 10)); take(unseen); take(due.slice(10)); take(later);
    if (picked.length < count) {
      // Top up with more unseen or due terms only if the deck has fewer than 20 distinct terms.
      take(usable);
    }
    if (!picked.length) take(usable);
    return picked;
  }

  function optionsFor(term, pool, key, seed) {
    var correct = key === 'en' ? term.en : term.es;
    var others = [];
    pool.forEach(function (t) { var v = key === 'en' ? t.en : t.es; if (v && v !== correct && others.indexOf(v) < 0) others.push(v); });
    var opts = shuffle(others, seed).slice(0, 3);
    opts.push(correct);
    return shuffle(opts, seed + 17);
  }

  function buildQuestions(deck, selected, seed) {
    var pool = usableTerms(deck);
    var selectedList = selected.slice();
    while (selectedList.length < 20) selectedList.push(pool[(selectedList.length * 7 + 3) % pool.length]);
    selectedList = selectedList.slice(0, 20);
    function questionFor(term, slot, idx) {
      var s = seed + '|' + idx + '|' + slot;
      var dir = idx < 6 ? 'es-en-choice' : idx < 11 ? 'en-es-typed' : idx < 15 ? 'en-es-choice' : idx < 17 ? 'es-en-typed' : 'fill-gap';
      var why = '“' + term.es + '” means “' + term.en + '”.';
      var reteach = 'Say “' + term.es + '” aloud and link it to “' + term.en + '”. Worked example: ' + term.ex + ' — ' + term.exEn;
      var base = { why: why, reteach: reteach, hint: 'Use the worked example if you are unsure.', hard: idx >= 17 };
      if (dir === 'es-en-choice') {
        var opts = optionsFor(term, pool, 'en', hashSeed(s));
        return Object.assign(base, {
          type: 'choice', prompt: 'What does “' + term.es + '” mean in English?', options: opts, answer: opts.indexOf(term.en),
          title: 'Meaning of: ' + term.es, teach: 'Read the Spanish carefully, then choose the exact English meaning. ' + why + ' Worked example: ' + term.ex + ' — ' + term.exEn
        });
      }
      if (dir === 'en-es-choice') {
        var esOpts = optionsFor(term, pool, 'es', hashSeed(s));
        return Object.assign(base, {
          type: 'choice', prompt: 'Which Spanish phrase means “' + term.en + '”?', options: esOpts, answer: esOpts.indexOf(term.es),
          title: 'Say it in Spanish: ' + term.es, teach: 'Picture the English meaning, then choose the Spanish phrase. ' + why + ' Worked example: ' + term.ex + ' — ' + term.exEn
        });
      }
      if (dir === 'en-es-typed') {
        return Object.assign(base, {
          type: 'typed', prompt: 'Write the Spanish for “' + term.en + '”.', accept: term.answer,
          title: 'Write in Spanish: ' + term.es, teach: 'Build the Spanish phrase from memory. ' + why + ' Worked example: ' + term.ex + ' — ' + term.exEn
        });
      }
      if (dir === 'es-en-typed') {
        return Object.assign(base, {
          type: 'typed', prompt: 'Write the English meaning of “' + term.es + '”.', accept: term.enAnswers,
          title: 'Recall: ' + term.es, teach: 'Recall the English meaning, then check spelling. ' + why + ' Worked example: ' + term.ex + ' — ' + term.exEn
        });
      }
      var clean = cleanPhrase(term.es);
      var sentence = term.ex.indexOf(clean) >= 0 ? term.ex.replace(clean, '_____') : 'En español, «_____» quiere decir «' + term.en + '».';
      return Object.assign(base, {
        type: 'typed', prompt: 'Fill the gap with the Spanish for “' + term.en + '”: ' + sentence, accept: term.answer,
        title: 'Fill the gap: ' + term.es, teach: 'Read the whole Spanish sentence, then fill the gap. ' + why + ' Worked example: ' + term.ex + ' — ' + term.exEn
      });
    }
    var questions = selectedList.map(function (t, idx) { return questionFor(t, 'base', idx); });
    var baseSteps = questions.slice(0, 19).map(function (q, i) {
      var term = selectedList[i];
      return {
        title: q.title, teach: q.teach, example: term.ex + ' — ' + term.exEn, question: q,
        hard: i >= 17, practice: false
      };
    });
    var finalQ = questions[19];
    finalQ.hard = true;
    return {
      steps: baseSteps, finalQuestion: finalQ,
      refs: selectedList.map(function (t) { return t.i; }),
      selected: selectedList
    };
  }

  function startSession(session, lesson, progressMap, now) {
    var deck = lesson && lesson.vocabDeck;
    if (!deck) return session;
    var prog = (progressMap && progressMap[deck.id]) || { sessions: 0, terms: {} };
    var sessionNo = (prog.sessions || 0) + 1;
    var selected = selectTerms(deck, prog, now, 20);
    var built = buildQuestions(deck, selected, deck.id + '|' + sessionNo + '|' + Math.floor(now / DAY));
    session.deckId = deck.id;
    session.deckBaseSteps = built.steps;
    session.finalQuestion = built.finalQuestion;
    session.deckTermRefs = built.refs;
    session.deckSessionNo = sessionNo;
    session.deckSelected = built.selected.map(function (t) { return { i: t.i, es: t.es, en: t.en }; });
    // Let the first question show the explanation and worked example before recall.
    session.stage = 'teach';
    session.stepIndex = 0;
    return session;
  }

  function updateProgress(progressMap, lesson, session, now) {
    var map = progressMap && typeof progressMap === 'object' ? progressMap : {};
    var deck = lesson && lesson.vocabDeck;
    if (!deck || !session || !Array.isArray(session.deckTermRefs)) return map;
    var deckId = deck.id;
    var prog = map[deckId] && typeof map[deckId] === 'object' ? map[deckId] : { sessions: 0, terms: {} };
    if (!prog.terms || typeof prog.terms !== 'object') prog.terms = {};
    var logs = {};
    (session.questionLog || []).forEach(function (x) { if (x && x.key) logs[x.key] = x; });
    session.deckTermRefs.forEach(function (termIndex, j) {
      var key = j === 19 ? 'final-0' : 'step-' + j;
      var entry = logs[key];
      if (!entry) return;
      var old = prog.terms[termIndex] || { seen: 0, correct: 0, wrong: 0, level: 0, dueAt: 0, lastAt: 0 };
      var firstTry = !!entry.correct;
      var level = firstTry ? Math.min(INTERVALS.length, (old.level || 0) + 1) : 0;
      var interval = firstTry ? INTERVALS[Math.max(0, level - 1)] : 1;
      prog.terms[termIndex] = {
        seen: (old.seen || 0) + 1, correct: (old.correct || 0) + (firstTry ? 1 : 0), wrong: (old.wrong || 0) + (firstTry ? 0 : 1),
        level: level, dueAt: now + interval * DAY, lastAt: now
      };
    });
    prog.sessions = (prog.sessions || 0) + 1;
    prog.lastSessionAt = now;
    map[deckId] = prog;
    return map;
  }

  function deckStats(deck, progress, now) {
    var prog = (progress && progress[deck.id]) || { sessions: 0, terms: {} };
    var usable = usableTerms(deck);
    var mastered = 0, due = 0, seen = 0;
    usable.forEach(function (t) {
      var p = prog.terms && prog.terms[t.i];
      if (p && p.seen) { seen += 1; if ((p.level || 0) >= 3) mastered += 1; if (!p.dueAt || p.dueAt <= now) due += 1; }
    });
    return { total: deck.terms.length, usable: usable.length, seen: seen, mastered: mastered, due: due, sessions: prog.sessions || 0 };
  }

  return {
    DAY: DAY, INTERVALS: INTERVALS, normalizeDeck: normalizeDeck, usableTerms: usableTerms, answerVariants: answerVariants,
    englishVariants: englishVariants, makeExample: makeExample, selectTerms: selectTerms, buildQuestions: buildQuestions,
    startSession: startSession, updateProgress: updateProgress, deckStats: deckStats
  };
});
