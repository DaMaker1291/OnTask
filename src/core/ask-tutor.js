/*
 * OnTask local Ask tutor. Answers questions during a lesson from the current
 * lesson's steps, glossary, worked examples and the small built-in knowledge
 * base. No network, no AI key. It never reveals the marked answer to the
 * current question; it gives a hint instead. When it cannot answer, it says so
 * clearly and points to Freebuff or a named lesson step.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./ask-kb'), require('./lesson'));
  else root.OnTaskAskTutor = factory(root.OnTaskAskKB || { ENTRIES: [] }, root.OnTaskLesson);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (KB, Lesson) {
  'use strict';
  const ENTRIES = (KB && Array.isArray(KB.ENTRIES)) ? KB.ENTRIES : [];
  const STOP = new Set(['a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'am', 'do', 'does', 'did', 'to', 'of', 'in', 'on', 'at', 'for', 'from', 'by', 'with', 'about', 'as', 'into', 'like', 'through', 'after', 'before', 'between', 'out', 'up', 'down', 'off', 'over', 'under', 'again', 'further', 'then', 'once', 'here', 'there', 'when', 'where', 'why', 'how', 'what', 'which', 'who', 'whom', 'whose', 'this', 'that', 'these', 'those', 'it', 'its', 'i', 'me', 'my', 'we', 'our', 'you', 'your', 'he', 'she', 'they', 'them', 'their', 'and', 'or', 'but', 'if', 'so', 'than', 'too', 'very', 'can', 'will', 'just', 'should', 'now', 'please', 'explain', 'mean', 'means', 'meaning', 'define', 'definition', 'tell', 'know', 'need', 'want', 'help', 'question', 'lesson', 'step', 'topic', 'work', 'works', 'working', 'use', 'using', 'used', 'does', 'dont', 'don\'t']);

  function norm(v) {
    return String(v == null ? '' : v).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u2013\u2014]/g, '-').replace(/[^a-z0-9+'\-\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function tokens(v) {
    return norm(v).split(' ').map(function (w) { return w.replace(/^['-]+|['-]+$/g, ''); }).filter(function (w) { return w && w.length > 1 && !STOP.has(w); });
  }
  function hasPhrase(text, phrase) {
    const p = norm(phrase); if (!p) return false;
    return (' ' + norm(text) + ' ').indexOf(' ' + p + ' ') >= 0;
  }
  function editDist(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (Math.abs(m - n) > 2) return 3;
    const d = [];
    for (let i = 0; i <= m; i++) { d[i] = [i]; }
    for (let j = 0; j <= n; j++) { d[0][j] = j; }
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[m][n];
  }
  const COMMON_WORDS = new Set(['start', 'begin', 'first', 'another', 'way', 'method', 'alternative', 'different', 'explain', 'simple', 'simply', 'understand', 'name', 'called', 'stand', 'synonym', 'other', 'word', 'reason', 'true', 'happen', 'happens', 'correct', 'wrong', 'stuck', 'hint', 'clue', 'example', 'again', 'mean', 'meant', 'stands', 'tell', 'show', 'give', 'look', 'try', 'solve', 'answer', 'question', 'step', 'lesson', 'topic', 'maths', 'chemistry', 'informatics', 'computer', 'science', 'olympiad', 'board', 'exam', 'paper', 'question']);
  function vocabFor(lesson) {
    const words = new Set();
    const add = function (text) { tokens(text).forEach(function (w) { if (w.length >= 4) { words.add(w); if (w.length >= 5 && /s$/.test(w)) words.add(w.slice(0, -1)); } }); };
    COMMON_WORDS.forEach(function (w) { words.add(w); });
    const gl = (lesson && Array.isArray(lesson.glossary)) ? lesson.glossary : [];
    gl.forEach(function (g) { add(g.term || ''); tokens(g.term || '').forEach(function (w) { words.add(w); }); });
    const steps = (lesson && Array.isArray(lesson.steps)) ? lesson.steps : [];
    steps.forEach(function (s) { add(s.title || ''); });
    ENTRIES.forEach(function (e) {
      (e.terms || []).forEach(function (t) { add(t); tokens(t).forEach(function (w) { if (w.length >= 4) words.add(w); }); });
      add(e.title || '');
    });
    return words;
  }
  function correctQuery(raw, lesson) {
    const words = vocabFor(lesson);
    const base = norm(raw);
    if (!base) return '';
    const list = Array.from(words);
    return base.split(' ').map(function (w) {
      if (w.length < 5 || words.has(w) || STOP.has(w)) return w;
      const max = w.length >= 9 ? 2 : 1;
      let best = '', bestD = max + 1;
      for (let i = 0; i < list.length; i++) {
        const v = list[i];
        if (Math.abs(v.length - w.length) > max) continue;
        if (v[0] !== w[0] && w.length < 7) continue;
        const d = editDist(w, v);
        const closer = Math.abs(v.length - w.length) - Math.abs(best.length - w.length);
        if (d < bestD || (d === bestD && (closer < 0 || (closer === 0 && v.length > best.length)))) { bestD = d; best = v; }
      }
      return best && bestD <= max ? best : w;
    }).join(' ');
  }
  function overlap(aTokens, bTokens) {
    const set = new Set(bTokens);
    return aTokens.filter(function (t) { return set.has(t); }).length;
  }
  function sentenceAround(text, term) {
    const parts = String(text || '').split(/(?<=[.!?])\s+/);
    const hit = parts.find(function (p) { return hasPhrase(p, term); });
    return (hit || parts[0] || '').trim();
  }
  function firstSentences(text, n) {
    const parts = String(text || '').split(/(?<=[.!?])\s+/).filter(Boolean);
    return parts.slice(0, n || 2).join(' ').trim();
  }
  function currentStep(lesson, ctx) {
    const steps = (lesson && Array.isArray(lesson.steps)) ? lesson.steps : [];
    const c = ctx || {};
    let idx = Number.isInteger(c.stepIndex) ? c.stepIndex : 0;
    if (idx < 0 || idx >= steps.length) idx = 0;
    return { step: steps[idx] || null, index: idx };
  }
  function currentQuestion(lesson, ctx) {
    const c = ctx || {};
    const cur = currentStep(lesson, c);
    if (c.stage === 'final' || c.stage === 'finalFeedback') return { q: lesson && lesson.finalCheck ? lesson.finalCheck : null, step: cur.step, index: cur.index, isFinal: true };
    return { q: cur.step ? cur.step.question : null, step: cur.step, index: cur.index, isFinal: false };
  }
  function leaksAnswer(lesson, ctx, text) {
    const cur = currentQuestion(lesson, ctx);
    const q = cur.q || {};
    const h = String(text || '');
    if (!h) return false;
    const answer = q ? String(Lesson.displayAnswer(q) || '').trim() : '';
    const escapeRe = function (s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
    const nh = norm(h), na = norm(answer);
    if (na && na.length > 1 && nh.indexOf(na) >= 0) return true;
    if (q.type === 'numeric' && Number.isFinite(q.answer)) {
      const re = new RegExp('(^|[^0-9.])' + escapeRe(q.answer) + '([^0-9.]|$)');
      if (re.test(h)) return true;
    }
    if (q.type === 'typed' && answer && answer.length <= 4) {
      const re = new RegExp('(^|[^a-z0-9])' + escapeRe(answer) + '([^a-z0-9]|$)', 'i');
      if (re.test(h)) return true;
    }
    if (q.type === 'choice' && q.options && q.options[q.answer] && hasPhrase(h, q.options[q.answer])) return true;
    if (q.type === 'written' && q.model && norm(q.model).length > 20 && nh.indexOf(norm(q.model).slice(0, 30)) >= 0) return true;
    return false;
  }
  function safeHint(lesson, ctx) {
    const cur = currentQuestion(lesson, ctx);
    const q = cur.q || {};
    const step = cur.step || { title: 'this step', teach: '', example: '' };
    const level = Math.max(0, Math.min(2, Math.round(Number(ctx && ctx.hintLevel) || 0)));
    const base = q.hint ? String(q.hint).trim() : '';
    const stepClue = step.teach ? firstSentences(step.teach, 1) : '';
    const fallback = 'Re-read the worked example for “' + step.title + '”. Ask yourself what the question is testing, then try the first small step on your own.';
    let hint = '';
    let socratic = false;
    // Always use the question's own hint when it has one. The old generic
    // "guiding question" ignored the hint field and helped no subject.
    if (base && !leaksAnswer(lesson, ctx, base)) {
      hint = base;
    } else if (level === 0) {
      // No question hint: one next-step guiding question, without giving the answer.
      const guide = q.type === 'numeric'
        ? 'Guiding question: what is the question asking you to find, and which single rule or formula links the values you are given? Re-read the worked example for “' + step.title + '”, then try just the first line.'
        : q.type === 'written'
          ? 'Guiding question: which two key ideas must a full answer include? Say the first one in your own words, then look back at “' + step.title + '”.'
          : 'Guiding question: what is the first thing the lesson says to notice in “' + step.title + '”? Look at the worked example and try only that step.';
      hint = (!leaksAnswer(lesson, ctx, guide) && guide.length > 12) ? guide : fallback;
      socratic = true;
    } else if (level === 1) {
      hint = (stepClue && !leaksAnswer(lesson, ctx, stepClue)) ? stepClue : fallback;
    } else {
      const candidates = [base, q.reteach, stepClue];
      for (let i = 0; i < candidates.length; i++) {
        const c = String(candidates[i] || '').trim();
        if (c.length > 12 && !leaksAnswer(lesson, ctx, c)) { hint = c; break; }
      }
      if (!hint) hint = fallback;
    }
    if (!hint || leaksAnswer(lesson, ctx, hint)) hint = fallback;
    return { hint: hint, step: step, index: cur.index, isFinal: cur.isFinal, hintLevel: level, socratic: socratic };
  }
  function anotherWay(lesson, ctx) {
    const cur = currentQuestion(lesson, ctx);
    const q = cur.q || {};
    const step = cur.step || {};
    const steps = (lesson && Array.isArray(lesson.steps)) ? lesson.steps : [];
    const candidates = [];
    if (q.reteach) candidates.push(String(q.reteach).trim());
    if (q.hint) candidates.push(String(q.hint).trim());
    const other = steps.find(function (s, i) { return i !== cur.index && s.teach; });
    if (other) candidates.push(firstSentences(other.teach, 1));
    if (step.teach) candidates.push(firstSentences(step.teach, 1));
    const recap = lesson && lesson.recap && Array.isArray(lesson.recap.points) ? lesson.recap.points : [];
    recap.forEach(function (p) { candidates.push(String(p || '').trim()); });
    for (let i = 0; i < candidates.length; i++) {
      const c = candidates[i];
      if (c && c.length > 12 && !leaksAnswer(lesson, ctx, c)) {
        return { ok: true, text: c, from: other && c === firstSentences(other.teach, 1) ? 'another step' : 'this lesson' };
      }
    }
    return { ok: true, text: 'Re-read the worked example for “' + (step.title || 'this step') + '” and try the same method on the question one step at a time.', from: 'this lesson' };
  }
  function entryScore(entry, query, qTokens) {
    let score = 0;
    const terms = (entry.terms || []).concat([entry.title || '']);
    terms.forEach(function (term) {
      const nt = norm(term); if (!nt) return;
      if (hasPhrase(query, nt)) score = Math.max(score, 20 + nt.length * 2);
      const tt = tokens(nt);
      if (tt.length) {
        const ov = overlap(tt, qTokens);
        if (ov === tt.length) score = Math.max(score, 10 + tt.length * 2);
        else if (ov > 0 && tt.length === 1 && tt[0].length >= 4) score = Math.max(score, 5);
      }
    });
    return score;
  }
  function bestEntry(query, qTokens, lessonTrack) {
    let best = null;
    ENTRIES.forEach(function (e) {
      let s = entryScore(e, query, qTokens);
      if (s > 0 && lessonTrack && e.track === lessonTrack) s += 3;
      if (s > 0 && (!best || s > best.score)) best = { entry: e, score: s };
    });
    return best;
  }
  function bestGlossary(lesson, query, qTokens) {
    const gl = (lesson && Array.isArray(lesson.glossary)) ? lesson.glossary : [];
    let best = null;
    gl.forEach(function (g, i) {
      const term = g.term || '';
      let s = 0;
      if (hasPhrase(query, term)) s = 30 + norm(term).length * 2;
      else {
        const tt = tokens(term);
        if (tt.length) {
          const ov = overlap(tt, qTokens);
          if (ov === tt.length) s = 14 + tt.length * 2;
          else if (ov > 0 && tt.length === 1 && tt[0].length >= 4) s = 6;
        }
      }
      if (s > 0 && (!best || s > best.score)) best = { term: term, definition: g.definition || '', index: i, score: s };
    });
    return best;
  }
  function bestStep(lesson, query, qTokens) {
    const steps = (lesson && Array.isArray(lesson.steps)) ? lesson.steps : [];
    let best = null;
    steps.forEach(function (step, i) {
      const title = step.title || '';
      let s = 0;
      if (hasPhrase(query, title)) s += 30;
      const titleOv = overlap(tokens(title), qTokens);
      s += titleOv * 5;
      const teachOv = overlap(tokens(step.teach || ''), qTokens);
      s += Math.min(teachOv, 5) * 2;
      const exOv = overlap(tokens(step.example || ''), qTokens);
      s += Math.min(exOv, 4);
      const qOv = overlap(tokens((step.question && step.question.prompt) || ''), qTokens);
      s += Math.min(qOv, 4);
      if (s > 0 && (!best || s > best.score)) best = { step: step, index: i, score: s };
    });
    return best;
  }
  function extractTerm(query) {
    let q = String(query || '').trim().replace(/[?!.]+$/g, '').trim();
    const patterns = [
      /^(?:what(?:'s| is)?\s+)?(?:another\s+(?:name|word)|other\s+(?:name|word)|synonym|term)\s+for\s+(.+)$/i,
      /^what\s+(?:is|are)\s+(?:a\s+|an\s+|the\s+)?(.+?)(?:\s+in\s+(?:simple|plain)\s+(?:words|terms|english))?(?:\s+in\s+(?:this lesson|maths|chemistry|informatics|computer science|olympiads?))?$/i,
      /^what\s+does\s+(.+?)\s+(?:mean|stand\s+for|refer\s+to)(?:\s+in\s+.*)?$/i,
      /^what\s+do\s+(?:you|we)\s+(?:mean\s+by|call)\s+(.+)$/i,
      /^what\s+is\s+meant\s+by\s+(.+)$/i,
      /^(?:define|definition of|meaning of)\s+(.+)$/i,
      /^(?:can you\s+)?explain\s+(?:what\s+)?(?:a\s+|an\s+|the\s+)?(.+?)(?:\s+(?:is|in simple terms|simply|to me))?$/i,
      /^help\s+me\s+(?:understand|with)\s+(.+)$/i,
      /^tell\s+me\s+about\s+(.+)$/i,
      /^how\s+does\s+(.+?)\s+work(?:\s+in\s+.*)?$/i,
      /^how\s+do\s+(?:i|you)\s+(?:use|do|apply)\s+(.+)$/i,
      /^why\s+(?:is|are|does|do)\s+(.+?)(?:\s+(?:true|work|happen|happens|correct))?(?:\s+in\s+.*)?$/i
    ];
    for (const re of patterns) {
      const m = re.exec(q);
      if (m && m[1]) return m[1].trim().replace(/\s+(?:in simple terms|simply|is true|is correct|work|happen|happens)$/i, '').trim();
    }
    return q;
  }
  function suggestionsFor(lesson, ctx, stepIndex) {
    const steps = (lesson && Array.isArray(lesson.steps)) ? lesson.steps : [];
    const idx = Math.max(0, Math.min(steps.length - 1, Number.isInteger(stepIndex) ? stepIndex : 0));
    const step = steps[idx];
    const out = [{ type: 'freebuff', label: 'Ask Freebuff — it stays open during the lesson' }];
    if (step) out.push({ type: 'step', stepIndex: idx, label: 'Re-read step ' + (idx + 1) + ': ' + step.title });
    if (step && step.example) out.push({ type: 'example', stepIndex: idx, label: 'Study the worked example in step ' + (idx + 1) });
    return out;
  }
  function unsupported(lesson, ctx, query, bestStepIdx) {
    const steps = (lesson && Array.isArray(lesson.steps)) ? lesson.steps : [];
    const idx = Number.isInteger(bestStepIdx) ? bestStepIdx : currentStep(lesson, ctx).index;
    const step = steps[idx] || steps[0];
    const stepLabel = step ? ('step ' + (idx + 1) + ': ' + step.title) : 'the lesson steps';
    return {
      ok: false, canAnswer: false, kind: 'unsupported', query: String(query || ''), source: 'none',
      title: 'I cannot answer that from this lesson',
      answer: 'I cannot answer that from this lesson’s offline content. OnTask has no internet or AI key here. Try asking Freebuff (it stays allowed during the lesson), or re-read ' + stepLabel + '.',
      example: '', stepTitle: step ? step.title : '', stepIndex: idx,
      suggestions: suggestionsFor(lesson, ctx, idx)
    };
  }
  function makeAnswer(kind, title, answer, example, source, stepTitle, stepIndex, extra) {
    return Object.assign({
      ok: true, canAnswer: true, kind: kind, title: title, answer: answer, example: example || '',
      source: source, stepTitle: stepTitle || '', stepIndex: Number.isInteger(stepIndex) ? stepIndex : 0, suggestions: []
    }, extra || {});
  }

  function ask(query, lesson, ctx) {
    const raw = String(query == null ? '' : query).trim();
    if (!raw) {
      return { ok: false, canAnswer: false, kind: 'empty', query: '', title: 'Type a question', answer: 'Type a question about this lesson, for example “What does this mean?” or “Give me a hint”.', example: '', source: 'none', suggestions: suggestionsFor(lesson, ctx, currentStep(lesson, ctx).index) };
    }
    if (!lesson || !Array.isArray(lesson.steps) || !lesson.steps.length) {
      return { ok: false, canAnswer: false, kind: 'unsupported', query: raw, title: 'No lesson is open', answer: 'Open a lesson first, then ask a question about it.', example: '', source: 'none', suggestions: [] };
    }
    const queryText = correctQuery(raw, lesson);
    const q = queryText || norm(raw);
    const qNorm = norm(raw);
    const intentText = qNorm + ' ' + q;
    const qTokens = tokens(queryText || raw);
    const cur = currentStep(lesson, ctx);
    const track = lesson.track || '';
    const answerRequest = /\b(give me (?:the )?answer|what(?:'s| is) the answer|tell me the answer|answer to (?:this|the) question|solve (?:it|this) for me|just tell me|show me the answer)\b/.test(intentText);
    const proofSolutionRequest = /\b(full solution|worked solution|show (?:me )?(?:the )?(?:full )?(?:solution|proof)|give me the full solution|solution to (?:this|the problem)|prove (?:it|this) for me|final answer)\b/.test(intentText);
    if (lesson.proofTrack && (proofSolutionRequest || answerRequest)) {
      const h = safeHint(lesson, ctx);
      return makeAnswer('hint', 'Hints only on proof-track problems', 'I only give hints here. I will not show the full solution upfront: try at 40–60% of your time first, write your full proof on the whiteboard, and use the rubric to check it. If I am unsure about a specialist result I will say so rather than invent one. ' + h.hint, '', 'lesson', h.step.title, h.index, { hint: h.hint, isFinal: h.isFinal, stepTitle: h.step.title, stepIndex: h.index, hintLevel: h.hintLevel, socratic: !!h.socratic, proofTrack: true });
    }
    const altRequest = !answerRequest && /\b(another way|another method|different way|different method|alternative (?:way|method|approach)|explain (?:it )?(?:differently|another way|in another way)|simpler way|easier way|other method|show me (?:a|another) way)\b/.test(intentText);
    if (altRequest) {
      const alt = anotherWay(lesson, ctx);
      const h = safeHint(lesson, ctx);
      const ex = h.step && h.step.example ? h.step.example : '';
      return makeAnswer('alternative', 'Another way to think about it', alt.text , ex, 'lesson', h.step.title, h.index, { hint: h.hint, stepTitle: h.step.title, stepIndex: h.index, alternativeFrom: alt.from });
    }
    const fullExplainRequest = /\b(?:explain|teach|go through|walk me through|break (?:this|it) down)\b.*\b(?:from the start|from scratch|from the beginning|step by step|like i(?:'m| am) (?:new|a beginner)|as if i know nothing|i know nothing|no prior knowledge)\b|\bi (?:do not|don't) understand\b|\bi (?:do not|don't) get (?:this|it)\b|\b(?:so |very |totally )?confused\b|\bexplain (?:this|it|the idea|the lesson) in simple (?:words|terms)\b/.test(qNorm);
    if (fullExplainRequest && !lesson.proofTrack) {
      const curQ = currentQuestion(lesson, ctx);
      const step = curQ.step || {};
      const teach = String(step.teach || '').trim();
      if (teach) {
        const isFinal = !!curQ.isFinal;
        let explain = (isFinal ? 'This is the final check, which uses the ideas from the lesson. ' : 'We are on step ' + (curQ.index + 1) + ': ' + (step.title || 'this step') + '. ') + teach;
        if (step.analogy) explain += '\n\nThink of it like this: ' + step.analogy;
        if (step.formal) explain += '\n\nMethod: ' + step.formal;
        if (curQ.q && curQ.q.prompt) explain += '\n\nThis screen asks: ' + curQ.q.prompt + '\nRead the explanation above again, then do the question one line at a time. I will not give the marked answer.';
        const h = safeHint(lesson, Object.assign({}, ctx, { hintLevel: 1 }));
        if (h.hint && !leaksAnswer(lesson, ctx, h.hint)) explain += '\n\nFirst clue: ' + h.hint;
        return makeAnswer('explanation', 'Explaining from the start · ' + (step.title || 'this step'), explain, step.example || '', 'lesson', step.title || '', curQ.index, { stepTitle: step.title || '', stepIndex: curQ.index, hint: h.hint, isFinal: isFinal });
      }
    }
    const wrongRequest = /\bwhy\b.*\b(?:wrong|incorrect|not right|mistake)\b|\bwhat did i (?:get )?wrong\b|\bwhat (?:am i|did i) miss(?:ing)?\b/.test(qNorm);
    if (wrongRequest) {
      const curQ = currentQuestion(lesson, ctx);
      const step = curQ.step || {};
      const qq = curQ.q || {};
      const h = safeHint(lesson, Object.assign({}, ctx, { hintLevel: 1 }));
      const tried = ctx && (ctx.stage === 'feedback' || ctx.stage === 'finalFeedback' || (Number(ctx.tries) || 0) > 0);
      if (tried && qq.why) {
        let answer = 'The mark scheme needs this idea: ' + qq.why;
        if (qq.reteach) answer += '\n\nTry it again this way: ' + qq.reteach;
        return makeAnswer('why', 'Why that answer did not earn the mark yet', answer, step.example || '', 'lesson', step.title || '', curQ.index, { stepTitle: step.title || '', stepIndex: curQ.index });
      }
      return makeAnswer('hint', 'Check this before you try again', 'Compare your answer with the question, then use this clue: ' + h.hint, '', 'lesson', step.title || '', curQ.index, { hint: h.hint, stepTitle: step.title || '', stepIndex: curQ.index });
    }
    const hintRequest = /\b(hint|clue|stuck|help me|i don'?t know|what do i do|next step|how do i start|how do i begin|where do i (?:start|begin)|how to start|how to begin|first step|how (?:do|should) i (?:approach|get started)|can you help|give me a clue)\b/.test(intentText) || answerRequest;
    if (hintRequest) {
      const h = safeHint(lesson, Object.assign({}, ctx, { hintLevel: (ctx && ctx.hintLevel) || 1 }));
      const title = answerRequest ? 'I will not give the marked answer — here is a hint' : 'Hint for this step';
      const answer = answerRequest
        ? 'I will not give away the marked answer. ' + h.hint
        : h.hint;
      return makeAnswer('hint', title, answer, '', 'lesson', h.step.title, h.index, { hint: h.hint, isFinal: h.isFinal, stepTitle: h.step.title, stepIndex: h.index, hintLevel: h.hintLevel, socratic: !!h.socratic });
    }
    const isWhy = /^(why|how come|for what reason|what is the reason)\b/.test(q) || /\bwhy\b/.test(qNorm);
    const isHow = /^(how do|how does|how can|how to|how would)\b/.test(q) || /\bhow (?:do|does|can|to)\b/.test(qNorm);
    const term = extractTerm(queryText || raw);
    const termTokens = tokens(term);
    const searchTokens = termTokens.length ? termTokens : qTokens;

    // 1. Current lesson glossary (closest to the lesson the student is reading).
    const gl = bestGlossary(lesson, queryText || raw, searchTokens.length ? searchTokens : qTokens);
    const kb = bestEntry(queryText || raw, searchTokens.length ? searchTokens : qTokens, track);
    const st = bestStep(lesson, queryText || raw, searchTokens.length ? searchTokens : qTokens);
    // Prefer a glossary hit when it is clearly about the asked term; otherwise compare KB and lesson.
    if (gl && (!kb || gl.score >= kb.score - 4)) {
      const step = st && st.score >= 2 ? st : { step: cur.step, index: cur.index };
      const ex = step.step && step.step.example ? step.step.example : '';
      const kbMatch = bestEntry(gl.term, tokens(gl.term), track);
      let extra = kbMatch && kbMatch.score >= 10 ? ' ' + kbMatch.entry.how : '';
      if (isWhy && kb && kb.score >= 20) extra = ' ' + kb.entry.definition + (kb.entry.how ? ' ' + kb.entry.how : '');
      return makeAnswer(isWhy ? 'why' : 'definition', gl.term, gl.definition + extra, ex, 'glossary', step.step ? step.step.title : '', step.index, { term: gl.term });
    }
    if (kb && kb.score >= 5) {
      const e = kb.entry;
      const step = st && st.score >= 2 ? st : null;
      const ex = step && step.step && step.step.example ? step.step.example : e.example;
      const answer = e.definition + (e.how ? ' ' + e.how : '');
      return makeAnswer(isWhy ? 'why' : (isHow ? 'how' : 'definition'), e.title, answer, ex, 'knowledge-base', step ? step.step.title : '', step ? step.index : cur.index, { term: e.title });
    }
    if (st && st.score >= 3) {
      const step = st.step;
      const answer = firstSentences(step.teach, 2);
      return makeAnswer(isWhy ? 'why' : (isHow ? 'how' : 'explanation'), step.title, answer, step.example || '', 'lesson', step.title, st.index, { term: step.title });
    }
    // 2. Try the full query against lesson text (for open questions like "why does this step use a modulus?").
    const fullStep = bestStep(lesson, queryText || raw, qTokens);
    if (fullStep && fullStep.score >= 4) {
      const step = fullStep.step;
      return makeAnswer(isWhy ? 'why' : 'explanation', step.title, firstSentences(step.teach, 2), step.example || '', 'lesson', step.title, fullStep.index, { term: step.title });
    }
    // 3. Try a glossary term mentioned inside the query even when the question is long.
    const glAny = bestGlossary(lesson, queryText || raw, qTokens);
    if (glAny && glAny.score >= 14) {
      return makeAnswer(isWhy ? 'why' : 'definition', glAny.term, glAny.definition, cur.step ? cur.step.example : '', 'glossary', cur.step ? cur.step.title : '', cur.index, { term: glAny.term });
    }
    const kbAny = bestEntry(queryText || raw, qTokens, track);
    if (kbAny && kbAny.score >= 10) {
      const e = kbAny.entry;
      return makeAnswer(isWhy ? 'why' : 'definition', e.title, e.definition + (e.how ? ' ' + e.how : ''), e.example, 'knowledge-base', '', cur.index, { term: e.title });
    }
    const genericWhy = isWhy && /^(why|how come|for what reason|what is the reason)\b/.test(qNorm) && /\b(this|it|that|the step|this step)\b/.test(qNorm) && /\b(work|works|true|happen|happens|correct|make sense)\b/.test(qNorm);
    if (genericWhy && cur.step) {
      const ss = firstSentences(cur.step.teach, 2);
      return makeAnswer('why', cur.step.title || 'Why this step works', ss, cur.step.example || '', 'lesson', cur.step.title || '', cur.index, { term: cur.step.title || '' });
    }
    const bestIdx = fullStep ? fullStep.index : (st ? st.index : cur.index);
    return unsupported(lesson, ctx, raw, bestIdx);
  }

  return { ask: ask, extractTerm: extractTerm, tokens: tokens, norm: norm, correctQuery: correctQuery, editDist: editDist, safeHint: safeHint, KB_COUNT: ENTRIES.length };
});
