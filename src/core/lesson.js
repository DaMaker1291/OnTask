/*
 * OnTask lesson engine. Pure rules for building a lesson session, marking
 * answers (numeric, typed, multiple choice, written mark scheme), re-teaching
 * after a wrong answer, recap, final check and the summary.
 * Works with the built-in bank and with custom teacher/parent lessons.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./lesson-bank'), require('./teaching'));
  else root.OnTaskLesson = factory(root.OnTaskLessonBank, root.OnTaskTeaching);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (bank, Teaching) {
  'use strict';

  const LEVELS = bank ? bank.LEVELS : ['KS3', 'GCSE', 'A'];
  const LEVEL_LABELS = bank ? bank.LEVEL_LABELS : { KS3: 'KS3', GCSE: 'GCSE', A: 'A level' };
  const MAX_TRIES = 3; // first try + two re-teach retries; then the answer is shown
  const STOPWORDS = { a: 1, an: 1, the: 1, of: 1, on: 1, in: 1, to: 1, for: 1, and: 1, about: 1, how: 1, what: 1, why: 1, is: 1, are: 1, do: 1, does: 1, my: 1, i: 1, me: 1, at: 1, by: 1, with: 1, lesson: 1, study: 1, learn: 1, revise: 1 };

  function nowMs(now) { return Number.isFinite(now) ? now : Date.now(); }
  function str(v, max) { return String(v == null ? '' : v).replace(/\r\n/g, '\n').trim().slice(0, max || 20000); }
  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function uid(prefix) {
    const c = typeof globalThis !== 'undefined' ? globalThis.crypto : null;
    const raw = c && typeof c.randomUUID === 'function' ? c.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36) + Math.random().toString(36).slice(2);
    return (prefix || 'id') + '_' + raw.replace(/-/g, '').slice(0, 16);
  }
  function normLevel(level) { return LEVELS.includes(level) ? level : 'GCSE'; }
  function levelLabel(level) { return LEVEL_LABELS[normLevel(level)] || 'GCSE'; }

  function normalizeText(v) {
    return String(v == null ? '' : v)
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"')
      .replace(/\u00b2/g, '^2').replace(/\u00b3/g, '^3').replace(/\u2212/g, '-')
      .replace(/\u00bd/g, ' 1/2').replace(/\u00bc/g, ' 1/4').replace(/\u00be/g, ' 3/4')
      .replace(/[.,;:!?"()\[\]{}]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function stripPunctTight(v) {
    // For short typed answers: lowercase, drop spaces and most punctuation, keep / ^ + - ' =.
    return normalizeText(v).replace(/\s+/g, '').replace(/[\u2013\u2014]/g, '-').replace(/[^a-z0-9\/^+\-'=]/g, '');
  }
  function wordCount(v) { const t = normalizeText(v); return t ? t.split(' ').length : 0; }

  function parseNumber(raw) {
    if (raw == null) return null;
    let s = String(raw).trim().toLowerCase();
    if (!s) return null;
    s = s.replace(/\u2212/g, '-').replace(/,/g, '').replace(/^£|\$|€/g, '').replace(/\s+/g, ' ').trim();
    // Mixed number: "3 3/4"
    let m = /^(-?\d+)\s+(\d+)\s*\/\s*(\d+)/.exec(s);
    if (m) { const d = Number(m[3]); if (d) return (Number(m[1]) < 0 ? -1 : 1) * (Math.abs(Number(m[1])) + Number(m[2]) / d); }
    // Fraction: "5/7", "-3/4"
    m = /^(-?\d+)\s*\/\s*(\d+)/.exec(s);
    if (m) { const d = Number(m[2]); if (d) return Number(m[1]) / d; }
    // Decimal / integer, optional trailing unit or words
    m = /^(-?\d+(?:\.\d+)?(?:e[+-]?\d+)?)/.exec(s);
    if (m) return Number(m[1]);
    return null;
  }
  function displayAnswer(q) {
    if (q.type === 'choice') return (q.options || [])[q.answer] != null ? String(q.options[q.answer]) : '';
    if (q.type === 'numeric') return ((q.display != null && String(q.display).trim()) ? String(q.display) : String(q.answer)) + (q.unit ? ' ' + q.unit : '');
    if (q.type === 'typed') return (q.accept && q.accept[0]) || String(q.answer || '');
    if (q.type === 'written') return q.model || '';
    return '';
  }

  function normalizeQuestion(raw, fallbackTitle) {
    const q = raw || {};
    const type = ['numeric', 'typed', 'choice', 'written'].includes(q.type) ? q.type : 'typed';
    const out = {
      type: type, prompt: str(q.prompt, 3000) || 'Try a question on this step.', why: str(q.why, 2000), reteach: str(q.reteach, 3000), hint: str(q.hint, 600),
      answer: q.answer, accept: [], options: [], tolerance: 0, unit: str(q.unit, 20), keyPoints: [], minPoints: 0, model: str(q.model, 3000), display: ''
    };
    if (type === 'numeric') {
      const a = typeof q.answer === 'number' ? q.answer : parseNumber(q.answer);
      out.answer = Number.isFinite(a) ? a : NaN;
      const tol = Number(q.tolerance);
      out.tolerance = Number.isFinite(tol) && tol >= 0 ? tol : 0.000001;
      if (q.display != null && String(q.display).trim()) out.display = String(q.display).trim();
    } else if (type === 'choice') {
      out.options = (Array.isArray(q.options) ? q.options : []).map(function (o) { return str(o, 300); }).filter(Boolean).slice(0, 8);
      const ans = Number(q.answer);
      out.answer = Number.isInteger(ans) && ans >= 0 && ans < out.options.length ? ans : 0;
    } else if (type === 'typed') {
      const list = (Array.isArray(q.accept) ? q.accept : (q.accept ? [q.accept] : (q.answer != null ? [q.answer] : []))).map(function (x) { return str(x, 400); }).filter(Boolean);
      out.accept = Array.from(new Set(list.map(function (x) { return x; }))).slice(0, 24);
      if (!out.accept.length) out.accept = [fallbackTitle ? str(fallbackTitle, 200) : 'answer'];
    } else if (type === 'written') {
      const kp = (Array.isArray(q.keyPoints) ? q.keyPoints : []).map(function (k) {
        if (!k) return null;
        const label = str(k.label, 300);
        const any = (Array.isArray(k.any) ? k.any : [k.any]).map(function (x) { return str(x, 300).toLowerCase(); }).filter(Boolean);
        if (!label || !any.length) return null;
        return { label: label, any: any };
      }).filter(Boolean).slice(0, 8);
      out.keyPoints = kp;
      const min = Math.round(Number(q.minPoints));
      out.minPoints = Number.isFinite(min) && min > 0 ? Math.min(min, kp.length || 1) : Math.max(1, Math.ceil((kp.length || 1) * 0.6));
      out.model = str(q.model, 3000) || (kp.length ? kp.map(function (k) { return k.label; }).join('; ') : '');
    }
    if (!out.why) out.why = out.type === 'written' ? 'Your answer covered the key points in the mark scheme.' : 'That matches the answer worked out in the lesson.';
    if (!out.reteach) out.reteach = 'Let us try that a different way. Go back to the worked example and take it one step at a time.';
    if (!out.display) out.display = displayAnswer(out);
    if (q.misconceptionId) out.misconceptionId = str(q.misconceptionId, 80);
    out.misconceptions = Array.isArray(q.misconceptions) ? q.misconceptions.slice(0, 6) : (q.misconceptionId ? [q.misconceptionId] : (Teaching ? Teaching.inferMisconceptions(out) : []));
    if (q.similar && typeof q.similar === 'object') { try { out.similar = normalizeQuestion(q.similar, fallbackTitle); } catch (e) { out.similar = null; } }
    return out;
  }

  function normalizeStep(raw, i) {
    const s = raw || {};
    const q = normalizeQuestion(s.question, s.title);
    const step = {
      title: str(s.title, 140) || ('Step ' + (i + 1)),
      teach: str(s.teach, 4000) || 'Read the idea carefully, then look at the worked example.',
      example: str(s.example, 5000),
      question: q,
      analogy: str(s.analogy, 1200), formal: str(s.formal, 2400),
      faded: s.faded && typeof s.faded === 'object' ? s.faded : null,
      flow: Array.isArray(s.flow) ? s.flow.map(function (x) { return str(x, 80); }).filter(Boolean).slice(0, 4) : null,
      exampleReveal: Array.isArray(s.worked) ? s.worked : (Array.isArray(s.exampleReveal) ? s.exampleReveal : null)
    };
    return step;
  }

  function cleanLesson(raw, opts) {
    const o = opts || {};
    const l = raw || {};
    const steps = (Array.isArray(l.steps) ? l.steps : []).map(normalizeStep).filter(function (s) { return s && s.question; }).slice(0, 8);
    const level = normLevel(l.level);
    const source = ['teacher', 'pack', 'generated', 'imported'].includes(l.source) ? l.source : (o.source || 'builtin');
    let keywords = (Array.isArray(l.keywords) ? l.keywords : String(l.keywords || '').split(/[,;\n]+/)).map(function (k) { return str(k, 80).toLowerCase(); }).filter(Boolean);
    keywords = Array.from(new Set(keywords)).slice(0, 24);
    const recapRaw = l.recap || {};
    const points = (Array.isArray(recapRaw.points) ? recapRaw.points : String(recapRaw.points || '').split(/\n+/)).map(function (p) { return str(p, 300); }).filter(Boolean).slice(0, 8);
    const lesson = {
      id: str(l.id, 80) || uid('lesson'),
      title: str(l.title, 160) || 'Untitled lesson',
      subject: str(l.subject, 60) || 'General',
      category: str(l.category, 40) || 'custom',
      level: level,
      topicKey: str(l.topicKey, 120).toLowerCase() || str(l.title, 120).toLowerCase(),
      keywords: keywords,
      summary: str(l.summary, 600),
      estimatedMin: Math.max(3, Math.min(90, Math.round(Number(l.estimatedMin) || (steps.length * 3 + 4)))),
      source: source,
      generator: str(l.generator, 80),
      accuracyNote: str(l.accuracyNote, 600),
      track: ['imo', 'icho', 'bio'].includes(String(l.track || '').toLowerCase()) ? String(l.track).toLowerCase() : '',
      unit: str(l.unit, 60),
      unitTitle: str(l.unitTitle, 120),
      glossary: (Array.isArray(l.glossary) ? l.glossary : []).map(function (g) {
        if (typeof g === 'string') return { term: str(g, 80), definition: '' };
        return { term: str(g && g.term, 80), definition: str(g && g.definition, 400) };
      }).filter(function (g) { return g.term; }).slice(0, 30),
      steps: steps,
      recap: { points: points.length ? points : ['Remember the key idea from each step.'] },
      finalCheck: normalizeQuestion(l.finalCheck || l.finalQuestion || (steps.length ? steps[steps.length - 1].question : null), 'final check'),
      createdAt: Number(l.createdAt) || 0,
      updatedAt: Number(l.updatedAt) || 0
    };
    lesson.teachBack = Array.isArray(l.teachBack) ? l.teachBack.slice(0, 5) : [];
    if (Teaching) {
      lesson.steps.forEach(function (st) {
        st.styles = Teaching.buildStyles(st, lesson);
        st.worked = Teaching.workedLines(st, st.question);
        st.faded = Teaching.buildFaded(st, st.question);
      });
    }
    if (lesson.source !== 'builtin') {
      if (!lesson.title || !String(l.title || '').trim()) throw new Error('Add a title for the lesson.');
      if (!steps.length) throw new Error('Add at least one teaching step.');
      const badStep = steps.find(function (s) { return !String((s.question && s.question.prompt) || '').trim(); });
      if (badStep) throw new Error('Each step needs a question prompt.');
      const numericBad = steps.concat([{ question: lesson.finalCheck }]).find(function (s) { return s.question.type === 'numeric' && !Number.isFinite(s.question.answer); });
      if (numericBad) throw new Error('A numeric question needs a correct number.');
      const choiceBad = steps.concat([{ question: lesson.finalCheck }]).find(function (s) { return s.question.type === 'choice' && s.question.options.length < 2; });
      if (choiceBad) throw new Error('A multiple-choice question needs at least two options.');
      const writtenBad = steps.concat([{ question: lesson.finalCheck }]).find(function (s) { return s.question.type === 'written' && !s.question.keyPoints.length; });
      if (writtenBad) throw new Error('A written question needs at least one mark-scheme key point.');
    }
    lesson.contentHash = hashLesson(lesson);
    return lesson;
  }
  function hashLesson(lesson) {
    const copy = clone(lesson); delete copy.contentHash;
    const s = JSON.stringify(copy);
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  function levelFromQuery(q) {
    const s = (' ' + String(q || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' ');
    for (const level of ['A', 'GCSE', 'KS3']) {
      const aliases = bank.LEVEL_ALIASES[level] || [];
      for (const a of aliases) if (s.indexOf(' ' + a.toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' ') >= 0) return level;
    }
    return null;
  }
  function queryTokens(q) {
    return String(q || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(/\s+/).filter(function (t) { return t && !STOPWORDS[t] && !['ks3', 'gcse', 'igcse', 'level', 'alevel'].includes(t); });
  }

  function scoreLesson(lesson, query, wantLevel) {
    const q = ' ' + String(query || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' ';
    const toks = queryTokens(query);
    if (!toks.length) return 0;
    const key = String(lesson.topicKey || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    let score = 0;
    let strong = false;
    if (key && q.indexOf(' ' + key + ' ') >= 0) { score += 80; strong = true; }
    else if (key && toks.join(' ') === key) { score += 80; strong = true; }
    const kws = (lesson.keywords || []).map(function (k) { return String(k).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }).filter(Boolean);
    kws.forEach(function (k) {
      if (q.indexOf(' ' + k + ' ') >= 0) { score += Math.min(30, 8 + k.split(' ').length * 4); strong = true; }
    });
    const hay = normalizeText([lesson.title, lesson.subject, lesson.topicKey].concat(lesson.keywords || []).join(' '));
    toks.forEach(function (t) {
      if (hay.indexOf(t) >= 0) score += t.length >= 4 ? 4 : 2;
      else if (t.length >= 5) {
        // simple prefix match helps "fractions" vs "fraction", "enzymes" vs "enzyme"
        if (hay.split(' ').some(function (w) { return w.length >= 4 && (w.indexOf(t) >= 0 || t.indexOf(w) >= 0); })) score += 3;
      }
    });
    // A weak single-word substring match is not enough to claim a topic match.
    // Check this before the level bonus, so the level alone never creates a match.
    if (!strong && score < 6) return 0;
    if (wantLevel && lesson.level === wantLevel) score += 6;
    return score;
  }

  function resolveTopic(lessons, query, level) {
    const list = (Array.isArray(lessons) ? lessons : []).filter(Boolean);
    const text = str(query, 200);
    if (!text) return { ok: false, error: 'Type a topic first, for example "GCSE chemistry moles" or "fractions".', suggestions: [] };
    const explicit = levelFromQuery(text);
    const chosen = explicit || normLevel(level);
    const explicitNote = explicit ? 'Level read from your topic: ' + levelLabel(explicit) + '.' : '';
    const scored = list.map(function (l) { return { lesson: l, score: scoreLesson(l, text, chosen), level: normLevel(l.level) }; }).filter(function (x) { return x.score >= 4; });
    scored.sort(function (a, b) { return b.score - a.score || (a.lesson.title || '').localeCompare(b.lesson.title || ''); });
    const suggestions = scored.slice(0, 4).map(function (x) { return x.lesson; });
    if (!scored.length) return { ok: false, error: 'No built-in lesson matches that topic yet. Try one of the suggestions, pick a lesson from the library, or add your own lesson in Teacher view.', suggestions: [] };
    const topScore = scored[0].score;
    const near = scored.filter(function (x) { return x.score >= Math.max(10, topScore - 6); });
    // Prefer a lesson that matches the topic at the wanted level if one exists among the near-best matches.
    let best = null;
    if (explicit) {
      best = near.find(function (x) { return x.level === chosen && x.lesson.category === (near.find(function (y) { return y.level === chosen; }) || {}).lesson.category; }) || scored.find(function (x) { return x.level === chosen && x.score >= topScore - 18; });
      if (!best) best = scored.find(function (x) { return x.level === chosen; });
      if (!best) best = scored[0];
    } else {
      const topCategory = scored[0].lesson.category;
      const sameTopic = scored.filter(function (x) { return x.lesson.topicKey === scored[0].lesson.topicKey || x.score >= topScore - 4; });
      best = sameTopic.find(function (x) { return x.level === chosen && x.lesson.category === topCategory; }) || sameTopic.find(function (x) { return x.level === chosen; });
      if (!best) best = scored[0];
    }
    const lesson = best.lesson;
    const fallback = normLevel(lesson.level) !== chosen;
    const note = fallback ? 'Showing the ' + levelLabel(lesson.level) + ' version — there is no ' + levelLabel(chosen) + ' lesson for this topic yet.' : '';
    return {
      ok: true, lesson: lesson, requestedLevel: chosen, level: normLevel(lesson.level), explicitLevel: !!explicit, levelFallback: fallback,
      note: explicitNote + (note ? (explicitNote ? ' ' : '') + note : ''), suggestions: suggestions
    };
  }

  function customLessonsFromState(state) {
    const custom = Array.isArray(state && state.customLessons) ? state.customLessons : [];
    return custom.map(function (l) { try { return cleanLesson(l, { source: ['teacher', 'pack', 'generated', 'imported'].includes(l.source) ? l.source : 'teacher' }); } catch (e) { return null; } }).filter(Boolean);
  }
  function searchLessons(lessons, query, level) {
    const list = (Array.isArray(lessons) ? lessons : []).filter(Boolean);
    const text = str(query, 200);
    if (!text) return { query: '', level: normLevel(level), matches: [], levelFallback: false, levelLabelNote: '' };
    const explicit = levelFromQuery(text);
    const chosen = explicit || normLevel(level);
    const scored = list.map(function (l) { return { lesson: l, score: scoreLesson(l, text, chosen), level: normLevel(l.level) }; }).filter(function (x) { return x.score >= 4; });
    scored.sort(function (a, b) { return b.score - a.score || (a.lesson.title || '').localeCompare(b.lesson.title || ''); });
    const matches = scored.slice(0, 8);
    return { query: text, level: chosen, matches: matches, levelNote: explicit ? 'Level read from your topic: ' + levelLabel(explicit) + '.' : '' };
  }
  let builtinCache = null;
  const customCleanCache = typeof WeakMap === 'function' ? new WeakMap() : null;
  function allAvailableLessons(customLessons) {
    if (!builtinCache) builtinCache = bank ? bank.allLessons().map(function (l) { return cleanLesson(l, { source: 'builtin' }); }) : [];
    const bankList = builtinCache;
    const custom = (Array.isArray(customLessons) ? customLessons : []).map(function (l) {
      if (!l || typeof l !== 'object') return null;
      if (customCleanCache && customCleanCache.has(l)) return customCleanCache.get(l);
      try {
        const c = cleanLesson(l, { source: ['teacher', 'pack', 'generated', 'imported'].includes(l.source) ? l.source : 'teacher' });
        if (customCleanCache) customCleanCache.set(l, c);
        return c;
      } catch (e) { return null; }
    }).filter(Boolean);
    const out = []; const seen = {};
    custom.concat(bankList).forEach(function (l) { if (!seen[l.id]) { seen[l.id] = true; out.push(l); } });
    return out;
  }

  function totalSteps(lesson) { return (lesson.steps ? lesson.steps.length : 0) + 2; } // each teaching step, recap, final check
  function currentStepNumber(session, lesson) {
    const n = lesson.steps.length;
    if (session.stage === 'recap') return n + 1;
    if (session.stage === 'final' || session.stage === 'finalFeedback') return n + 2;
    if (session.stage === 'done') return n + 2;
    return Math.min(n, (session.stepIndex || 0) + 1);
  }
  function stepLabelFor(session) {
    if (session.stage === 'teach') return (session.reteachFirst && !session.reteachDone) ? 'Re-teach first' : 'Learn';
    if (session.stage === 'question') return session.tries > 0 ? 'Try again' : 'Try it';
    if (session.stage === 'feedback') return 'Marked';
    if (session.stage === 'recap') return 'Recap';
    if (session.stage === 'final') return session.tries > 0 ? 'Final check: try again' : 'Final check';
    if (session.stage === 'finalFeedback') return 'Final check marked';
    return 'Complete';
  }
  function currentQuestion(session, lesson) {
    if (session.stage === 'question') return lesson.steps[session.stepIndex] ? lesson.steps[session.stepIndex].question : null;
    if (session.stage === 'final') return lesson.finalCheck;
    return null;
  }
  function currentStep(session, lesson) {
    if (session.stepIndex == null || session.stage === 'recap' || session.stage === 'final' || session.stage === 'finalFeedback' || session.stage === 'done') return null;
    return lesson.steps[session.stepIndex] || null;
  }

  function createSession(lesson, now, opts) {
    const t = nowMs(now); const o = opts || {};
    return {
      id: uid('lsess'), lessonId: lesson.id, lessonHash: lesson.contentHash || '',
      title: lesson.title, subject: lesson.subject, level: lesson.level, source: lesson.source || 'builtin',
      startedAt: t, stage: 'teach', stepIndex: 0, tries: 0,
      lastFeedback: null, lastReminder: '', attempts: [], results: [],
      firstTryCorrect: 0, questionsSeen: 0, questionsCompleted: 0, reteachCount: 0, hintsUsed: 0,
      locked: true, levelNote: str(o.levelNote, 300), requestedLevel: o.requestedLevel || lesson.level,
      topicInput: str(o.topic, 200), retry: null, retryWrong: 0, diagnosisCount: 0, teachBack: null,
      reteachFirst: !!o.reteachFirst, reteachDone: false, skippedSteps: 0, goBackTeach: false
    };
  }

  // Mark an answer. Returns { correct, result } where result is stored on the session.
  function markAnswer(question, raw) {
    const q = normalizeQuestion(question);
    const answer = raw == null ? '' : String(raw);
    if (q.type === 'numeric') {
      const num = parseNumber(answer);
      if (num == null) return { correct: false, result: { correct: false, given: answer, expected: q.display, summary: 'That is not a number the app can read. Type a number, for example 12 or 0.5.', reason: q.reteach, reteach: q.reteach } };
      const ok = Math.abs(num - q.answer) <= Math.max(q.tolerance, 0.0000001) + 1e-12;
      return { correct: ok, givenNumber: num, result: { correct: ok, given: answer, expected: q.display, summary: ok ? 'Correct.' : 'Not quite.', why: q.why, reteach: q.reteach } };
    }
    if (q.type === 'choice') {
      const asNumber = Number(String(answer).trim());
      let idx = Number.isInteger(asNumber) && asNumber >= 0 && asNumber < q.options.length ? asNumber : -1;
      if (idx < 0) {
        const na = normalizeText(answer);
        idx = q.options.findIndex(function (o) { return normalizeText(o) === na; });
      }
      const ok = idx === q.answer;
      return { correct: ok, result: { correct: ok, given: idx >= 0 ? q.options[idx] : answer, expected: q.options[q.answer], why: q.why, reteach: q.reteach } };
    }
    if (q.type === 'typed') {
      const given = stripPunctTight(answer);
      if (!given) return { correct: false, result: { correct: false, given: answer, expected: q.accept[0], summary: 'Type an answer first.', why: q.why, reteach: q.reteach } };
      const ok = q.accept.some(function (a) { return stripPunctTight(a) === given; }) || q.accept.some(function (a) { const n = normalizeText(a); return n && normalizeText(answer) === n; });
      const near = !ok && q.accept.some(function (a) { const x = stripPunctTight(a); return x.length >= 5 && Math.abs(x.length - given.length) <= 1 && lev(x, given) <= 1; });
      return { correct: ok, nearMiss: near, result: { correct: ok, nearMiss: near, given: answer, expected: q.accept[0], why: q.why, reteach: q.reteach } };
    }
    // written: mark scheme key points
    const text = normalizeText(answer);
    const words = wordCount(answer);
    if (!text) return { correct: false, result: { correct: false, given: answer, expected: q.model, summary: 'Write an answer first.', why: q.why, reteach: q.reteach, pointsHit: [], pointsTotal: q.keyPoints.length } };
    const padded = ' ' + text + ' ';
    const hit = []; const missed = [];
    q.keyPoints.forEach(function (k) {
      const found = k.any.some(function (a) {
        const n = normalizeText(a);
        if (!n) return false;
        if (n === '?' || n.length <= 2) return padded.indexOf(n) >= 0;
        return padded.indexOf(' ' + n + ' ') >= 0 || padded.indexOf(n) >= 0;
      });
      if (found) hit.push(k.label); else missed.push(k.label);
    });
    const needed = Math.max(1, q.minPoints || 1);
    const ok = hit.length >= needed && words >= 3;
    return {
      correct: ok, result: {
        correct: ok, given: answer, expected: q.model, why: q.why, reteach: q.reteach, pointsHit: hit, pointsMissed: missed, pointsTotal: q.keyPoints.length, pointsNeeded: needed,
        summary: ok ? 'Correct: you included ' + hit.length + ' of ' + q.keyPoints.length + ' key points.' : 'You included ' + hit.length + ' of ' + q.keyPoints.length + ' key points. This question needs ' + needed + '. ' + (words < 3 ? 'Write a fuller sentence.' : '')
      }
    };
  }
  function lev(a, b) {
    if (a === b) return 0; if (!a.length) return b.length; if (!b.length) return a.length;
    let prev = []; for (let j = 0; j <= b.length; j++) prev[j] = j;
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }

  function diagnose(rawQuestion, raw, marked) {
    if (!Teaching) return null;
    try { return Teaching.diagnose(normalizeQuestion(rawQuestion), raw, marked); } catch (e) { return null; }
  }
  function teachBackCheck(lesson, raw) {
    return Teaching ? Teaching.checkTeachBack(lesson, raw) : { ok: false, summary: 'Teach-back is not available.', pointsHit: [], pointsMissed: [], pointsTotal: 0, pointsNeeded: 1 };
  }
  function submitAnswer(session, lesson, raw, now) {
    const t = nowMs(now);
    if (session.stage !== 'question' && session.stage !== 'final') throw new Error('There is no question to check right now.');
    const retry = session.retry && session.retry.question ? session.retry : null;
    const isFinal = retry ? !!retry.final : session.stage === 'final';
    const originalQ = isFinal ? lesson.finalCheck : (lesson.steps[session.stepIndex] ? lesson.steps[session.stepIndex].question : null);
    const q = retry ? retry.question : originalQ;
    if (!q) throw new Error('That question was not found.');
    const marked = markAnswer(q, raw);
    const attemptNo = retry ? Math.max(1, session.tries || 1) : (session.tries || 0) + 1;
    const firstTry = !retry && attemptNo === 1;
    const entry = {
      at: t, stepIndex: isFinal ? -1 : session.stepIndex, final: isFinal, attempt: attemptNo, type: q.type, correct: marked.correct,
      firstTry: firstTry, given: str(raw, 2000), expected: str(marked.result.expected, 2000), retry: !!retry, diagnosis: retry ? (retry.diagnosisId || '') : ''
    };
    session.attempts.push(entry);
    if (!retry && firstTry) session.questionsSeen += 1;
    if (retry) {
      if (marked.correct) {
        session.retryWrong = 0;
        session.lastFeedback = {
          correct: true, revealed: false, retrySolved: true, diagnosisId: retry.diagnosisId || '', attempt: attemptNo, firstTry: false,
          why: q.why, expected: marked.result.expected, pointsHit: marked.result.pointsHit || [], pointsMissed: marked.result.pointsMissed || [], pointsTotal: marked.result.pointsTotal || 0, pointsNeeded: marked.result.pointsNeeded || 0,
          summary: 'You fixed that mistake. Now re-check the original question.'
        };
        session.stage = isFinal ? 'finalFeedback' : 'feedback';
      } else {
        session.retryWrong = (session.retryWrong || 0) + 1;
        const rule = Teaching ? Teaching.ruleById(retry.diagnosisId) : null;
        const diag = (Teaching && retry.diagnosisId && rule) ? { id: rule.id, label: rule.label, diagnosis: rule.diagnosis, mini: rule.mini } : diagnose(q, raw, marked);
        if (session.retryWrong >= 2) {
          session.questionsCompleted += 1;
          session.retry = null; session.retryWrong = 0; session.tries = 0; session.lastReminder = '';
          session.lastFeedback = {
            correct: false, revealed: true, attempt: attemptNo, firstTry: false, why: originalQ ? originalQ.why : q.why, reteach: diag ? diag.mini : (q.reteach || ''),
            expected: originalQ ? displayAnswer(originalQ) : marked.result.expected, diagnosis: diag || null,
            pointsHit: marked.result.pointsHit || [], pointsMissed: marked.result.pointsMissed || [], pointsTotal: marked.result.pointsTotal || 0, pointsNeeded: marked.result.pointsNeeded || 0,
            summary: 'Here is the answer and why it works.'
          };
          session.stage = isFinal ? 'finalFeedback' : 'feedback';
        } else {
          session.lastReminder = diag ? diag.mini : (q.reteach || '');
          session.lastFeedback = {
            correct: false, revealed: false, attempt: attemptNo, firstTry: false, why: q.why, reteach: diag ? diag.mini : (q.reteach || ''), expected: '',
            diagnosis: diag || null, retryStillWrong: true, goBack: true,
            pointsHit: marked.result.pointsHit || [], pointsMissed: marked.result.pointsMissed || [], pointsTotal: marked.result.pointsTotal || 0, pointsNeeded: marked.result.pointsNeeded || 0,
            summary: diag ? 'Not quite again — ' + diag.label.toLowerCase() + '.' : 'Not quite yet.'
          };
          session.stage = isFinal ? 'finalFeedback' : 'feedback';
        }
      }
      return session.lastFeedback;
    }
    if (marked.correct) {
      if (firstTry) session.firstTryCorrect += 1;
      session.questionsCompleted += 1;
      session.retry = null; session.retryWrong = 0;
      session.tries = 0;
      session.lastReminder = '';
      const skipAhead = firstTry && !isFinal && session.stepIndex + 1 < lesson.steps.length;
      session.lastFeedback = {
        correct: true, revealed: false, attempt: attemptNo, firstTry: firstTry, why: q.why, expected: marked.result.expected,
        pointsHit: marked.result.pointsHit || [], pointsMissed: marked.result.pointsMissed || [], pointsTotal: marked.result.pointsTotal || 0, pointsNeeded: marked.result.pointsNeeded || 0,
        skippedAhead: skipAhead,
        summary: marked.result.summary || (session.tries > 0 || !firstTry ? 'Correct.' : 'Correct.')
      };
      session.stage = isFinal ? 'finalFeedback' : 'feedback';
    } else if (attemptNo >= MAX_TRIES) {
      session.questionsCompleted += 1;
      session.retry = null; session.retryWrong = 0;
      session.tries = 0;
      session.lastReminder = '';
      const diag = diagnose(q, raw, marked);
      session.lastFeedback = {
        correct: false, revealed: true, attempt: attemptNo, firstTry: firstTry, why: q.why, reteach: q.reteach, expected: marked.result.expected,
        diagnosis: diag || null, pointsHit: marked.result.pointsHit || [], pointsMissed: marked.result.pointsMissed || [], pointsTotal: marked.result.pointsTotal || 0, pointsNeeded: marked.result.pointsNeeded || 0,
        summary: 'Here is the answer and why it works.'
      };
      session.stage = isFinal ? 'finalFeedback' : 'feedback';
    } else {
      session.tries = attemptNo;
      session.reteachCount += 1;
      const diag = diagnose(q, raw, marked);
      let similar = null;
      if (diag && diag.similar) {
        try { similar = normalizeQuestion(diag.similar, q.prompt); } catch (e) { similar = null; }
      }
      if (similar) {
        session.retry = { question: similar, stepIndex: isFinal ? -1 : session.stepIndex, final: isFinal, diagnosisId: diag.id };
        session.retryWrong = 0;
        session.diagnosisCount = (session.diagnosisCount || 0) + 1;
        entry.diagnosis = diag.id;
      }
      session.lastReminder = diag ? (diag.mini || q.reteach) : q.reteach;
      session.lastFeedback = {
        correct: false, revealed: false, attempt: attemptNo, firstTry: firstTry, why: q.why,
        reteach: diag ? (diag.mini || q.reteach) : q.reteach, expected: '',
        diagnosis: diag ? { id: diag.id, label: diag.label, diagnosis: diag.diagnosis, mini: diag.mini } : null,
        retryNext: !!similar, goBack: true, goBackToTeach: !similar,
        pointsHit: marked.result.pointsHit || [], pointsMissed: marked.result.pointsMissed || [], pointsTotal: marked.result.pointsTotal || 0, pointsNeeded: marked.result.pointsNeeded || 0,
        nearMiss: !!marked.nearMiss, summary: diag ? 'Not quite — ' + diag.label.toLowerCase() + '.' : (marked.result.summary || 'Not quite yet.')
      };
      session.stage = isFinal ? 'finalFeedback' : 'feedback';
    }
    session.results.push({ stepIndex: entry.stepIndex, final: isFinal, firstTryCorrect: marked.correct && firstTry, attempts: attemptNo, type: q.type, retry: !!retry });
    return session.lastFeedback;
  }

  function advance(session, lesson, now) {
    nowMs(now);
    const stage = session.stage;
    if (stage === 'teach') {
      const returning = !!session.goBackTeach;
      session.reteachDone = true; session.goBackTeach = false;
      session.stage = 'question';
      if (!returning) { session.tries = 0; session.lastReminder = ''; }
      return { stage: session.stage };
    }
    if (stage === 'feedback' || stage === 'finalFeedback') {
      const fb = session.lastFeedback || {};
      const isFinal = stage === 'finalFeedback';
      if (!fb.correct && !fb.revealed && fb.goBackToTeach) {
        session.lastFeedback = null; session.retry = null; session.retryWrong = 0;
        session.goBackTeach = true; session.stage = 'teach';
        session.lastReminder = fb.reteach || session.lastReminder || '';
        return { stage: session.stage };
      }
      if (fb.retrySolved) {
        session.lastFeedback = null; session.lastReminder = '';
        session.retry = null; session.retryWrong = 0;
        session.tries = Math.max(1, session.tries || 1);
        session.stage = isFinal ? 'final' : 'question';
        return { stage: session.stage };
      }
      if (fb.retryNext && session.retry) {
        session.lastFeedback = null; session.lastReminder = '';
        session.stage = session.retry.final ? 'final' : 'question';
        return { stage: session.stage };
      }
      if (fb.retryStillWrong && session.retry) {
        session.lastFeedback = null; session.lastReminder = '';
        session.stage = session.retry.final ? 'final' : 'question';
        return { stage: session.stage };
      }
      if (fb.correct || fb.revealed) {
        session.lastFeedback = null; session.tries = 0; session.lastReminder = '';
        session.retry = null; session.retryWrong = 0;
        if (isFinal) session.stage = 'done';
        else if (session.stepIndex + 1 < lesson.steps.length) {
          session.stepIndex += 1;
          if (fb.correct && fb.firstTry) { session.stage = 'question'; session.skippedSteps = (session.skippedSteps || 0) + 1; }
          else session.stage = 'teach';
        }
        else session.stage = 'recap';
      } else {
        session.stage = isFinal ? 'final' : 'question';
        session.lastFeedback = null;
        session.lastReminder = session.lastReminder || '';
      }
      return { stage: session.stage };
    }
    if (stage === 'recap') { session.stage = 'final'; session.tries = 0; session.lastReminder = ''; session.lastFeedback = null; return { stage: session.stage }; }
    return { stage: session.stage };
  }

  function summary(session, lesson, now, endReason) {
    const t = nowMs(now);
    const seconds = Math.max(0, Math.round((t - session.startedAt) / 1000));
    const totalQuestions = lesson.steps.length + 1;
    return {
      lessonId: lesson.id, title: lesson.title, subject: lesson.subject, level: lesson.level, track: lesson.track || '',
      startedAt: session.startedAt, endedAt: t, seconds: seconds,
      stage: session.stage, completed: session.stage === 'done' || endReason === 'completed',
      endReason: endReason === 'early' ? 'early' : endReason === 'completed' ? 'completed' : 'unlocked',
      totalSteps: totalSteps(lesson), stepIndex: currentStepNumber(session, lesson),
      totalQuestions: totalQuestions, questionsSeen: session.questionsSeen, questionsCompleted: session.questionsCompleted,
      firstTryCorrect: session.firstTryCorrect, reteachCount: session.reteachCount, diagnosisCount: session.diagnosisCount || 0,
      recoveredCount: (function () { const by = {}; let n = 0; (session.attempts || []).forEach(function (a) { const k = (a.stepIndex) + '|' + (a.final ? 'f' : 's'); if (!a.correct) by[k] = true; else if (by[k] && !a.retry) { n += 1; by[k] = false; } }); return n; })(),
      teachBack: session.teachBack || null,
      learned: lesson.steps.map(function (s) { return s.title; }).concat(['Recap', 'Final check']),
      recapPoints: (lesson.recap && lesson.recap.points) || [],
      attempts: session.attempts.slice(), results: session.results.slice()
    };
  }
  function cleanMockRecord(m) {
    if (!m || typeof m !== 'object') return null;
    const num = function (v) { const n = Number(v); return Number.isFinite(n) ? n : 0; };
    const results = (Array.isArray(m.results) ? m.results : []).slice(0, 30).map(function (r) {
      const x = r || {};
      return {
        questionId: str(x.questionId, 80), number: Math.max(1, Math.round(num(x.number) || 1)), kind: x.kind === 'written' ? 'written' : 'objective',
        marks: Math.max(1, Math.round(num(x.marks) || 1)), awarded: Math.max(0, num(x.awarded)), total: Math.max(1, num(x.total) || 1),
        correct: !!x.correct, answered: !!x.answered, given: str(x.given, 4000), expected: str(x.expected, 4000), summary: str(x.summary, 1200),
        prompt: str(x.prompt, 3000), topic: str(x.topic, 80), topicTitle: str(x.topicTitle, 120), lessonId: str(x.lessonId, 80),
        points: (Array.isArray(x.points) ? x.points : []).slice(0, 12).map(function (p) { return { label: str(p && p.label, 300), earned: !!(p && p.earned), marks: Math.max(0, num(p && p.marks)) }; })
      };
    });
    const weakTopics = (Array.isArray(m.weakTopics) ? m.weakTopics : []).slice(0, 20).map(function (w) {
      const x = w || {};
      return { topic: str(x.topic, 80), topicTitle: str(x.topicTitle, 120), lessonId: str(x.lessonId, 80), lost: Math.max(0, num(x.lost)), total: Math.max(0, num(x.total)), questions: Math.max(0, Math.round(num(x.questions))) };
    });
    const score = Math.max(0, num(m.score)), maxMarks = Math.max(0, num(m.maxMarks));
    return {
      score: score, maxMarks: maxMarks, percent: maxMarks ? Math.round((1000 * score) / maxMarks) / 10 : 0,
      timeTakenSeconds: Math.max(0, Math.round(num(m.timeTakenSeconds))), timeLimitSeconds: Math.max(0, Math.round(num(m.timeLimitSeconds))), timeUp: !!m.timeUp,
      weakTopics: weakTopics, results: results
    };
  }
  function cleanHistoryRecord(r) {
    const s = r || {};
    return {
      id: s.id || uid('lsess'), lessonId: str(s.lessonId, 80), title: str(s.title, 160) || 'Lesson', subject: str(s.subject, 60), level: normLevel(s.level), track: ['imo', 'icho', 'bio'].includes(String(s.track || '').toLowerCase()) ? String(s.track).toLowerCase() : '',
      studentName: str(s.studentName, 80) || 'Student', startedAt: Number(s.startedAt) || 0, endedAt: Number(s.endedAt) || 0, seconds: Math.max(0, Math.round(Number(s.seconds) || 0)),
      kind: s.kind === 'mock' ? 'mock' : 'lesson', paperId: str(s.paperId, 80),
      mock: cleanMockRecord(s.mock),
      endReason: ['completed', 'time-up', 'unlocked'].includes(s.endReason) ? s.endReason : 'unlocked', completed: !!s.completed, totalSteps: Math.max(1, Math.round(Number(s.totalSteps) || 1)),
      totalQuestions: Math.max(1, Math.round(Number(s.totalQuestions) || 1)), questionsCompleted: Math.max(0, Math.round(Number(s.questionsCompleted) || 0)),
      firstTryCorrect: Math.max(0, Math.round(Number(s.firstTryCorrect) || 0)), reteachCount: Math.max(0, Math.round(Number(s.reteachCount) || 0)),
      recoveredCount: Math.max(0, Math.round(Number(s.recoveredCount) || 0)), diagnosisCount: Math.max(0, Math.round(Number(s.diagnosisCount) || 0)), teachBack: s.teachBack && typeof s.teachBack === 'object' ? { ok: !!s.teachBack.ok, summary: str(s.teachBack.summary, 400) } : null,
      learned: (Array.isArray(s.learned) ? s.learned : []).map(function (x) { return str(x, 160); }).filter(Boolean).slice(0, 12),
      recapPoints: (Array.isArray(s.recapPoints) ? s.recapPoints : []).map(function (x) { return str(x, 300); }).filter(Boolean).slice(0, 8),
      attempts: (Array.isArray(s.attempts) ? s.attempts : []).slice(0, 100)
    };
  }

  return {
    LEVELS: LEVELS, LEVEL_LABELS: LEVEL_LABELS, MAX_TRIES: MAX_TRIES,
    normLevel: normLevel, levelLabel: levelLabel, normalizeText: normalizeText, stripPunctTight: stripPunctTight, parseNumber: parseNumber,
    normalizeQuestion: normalizeQuestion, normalizeStep: normalizeStep, cleanLesson: cleanLesson, hashLesson: hashLesson,
    resolveTopic: resolveTopic, searchLessons: searchLessons, scoreLesson: scoreLesson, levelFromQuery: levelFromQuery, customLessonsFromState: customLessonsFromState, allAvailableLessons: allAvailableLessons,
    totalSteps: totalSteps, currentStepNumber: currentStepNumber, stepLabelFor: stepLabelFor, currentQuestion: currentQuestion, currentStep: currentStep,
    createSession: createSession, markAnswer: markAnswer, submitAnswer: submitAnswer, advance: advance, summary: summary, cleanHistoryRecord: cleanHistoryRecord,
    displayAnswer: displayAnswer, diagnose: diagnose, teachBackCheck: teachBackCheck
  };
});
