/*
 * OnTask lesson engine. Pure rules for building a lesson session, marking
 * answers (numeric, typed, multiple choice, written mark scheme), re-teaching
 * after a wrong answer, recap, final check and the summary.
 * Works with the built-in bank and with custom teacher/parent lessons.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./lesson-bank'), require('./teaching'), require('./past-papers'), require('./vocab-deck'), require('./math-answer'));
  else root.OnTaskLesson = factory(root.OnTaskLessonBank, root.OnTaskTeaching, root.OnTaskPastPapers, root.OnTaskVocabDeck, root.OnTaskMathAnswer);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (bank, Teaching, PastPapers, VocabDeck, MathAnswer) {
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
  /* Round 16: negation-aware rubric matching. A rubric row is only credited
   * when its idea is asserted, not denied or listed as missing. */
  const NEG_CUE_RE = /\b(?:no|not|never|neither|nor|without|cannot|can not|can't|could not|couldn't|did not|didn't|do not|don't|does not|doesn't|failed to|fail to|fails to|unable to|skipped|missed|forgot|forgotten|omitted|left out|isn't|wasn't|aren't|weren't|won't|would not|wouldn't|should not|shouldn't|have not|haven't|has not|hasn't|had not|hadn't|hardly)\b/g;
  const HEDGE_CUE_RE = /\b(?:maybe|perhaps|unsure|uncertain|not sure|i think maybe|i guess|might be)\b/g;
  const MISSING_SENTENCE_RE = /\b(?:what is missing|what was missing|what are missing|what's missing|what i missed|what i am missing|what i have missed|what i did not do|what i didn't do|i missed|i skipped|i forgot|i have missed|i did not write|i didn't write|i did not include|i didn't include|not sure|unsure|i think maybe|unsure|i guess)\b|\b(?:step|steps|part|parts|row|rows|case|cases|proof|working|answer|solution)s?\b[^]{0,60}?\b(?:is|are|was|were)\s+(?:missing|skipped|omitted|left out)\b|\b(?:is|are|was|were)\s+(?:missing|omitted|left out)\s+from\b/;
  const SAFE_CUE_PHRASES = ['without loss of generality', 'wlog', 'not only', 'not the official solution'];
  const CLAUSE_SPLIT_RE = /\b(?:but|however|although|though|yet|instead|whereas)\b|,\s*(?=(?:so|and|because|which|then)\b)|\b(?:and|so)\s+(?=(?:it|they|he|she|this|that|these|those|there|we|i|you|users|scanners|students|says|tells|explains|describes|shows|adds|notes|argues|suggests|states|asks|writes)\b)/i;
  const TRAILING_UNABLE_RE = /(?:^|\s)(?:cannot|can not|can't|could not|couldn't)\s*$/;
  function findSpans(clause, phrase) {
    const spans = [];
    if (!phrase) return spans;
    let from = 0;
    while (from <= clause.length) {
      const i = clause.indexOf(phrase, from);
      if (i < 0) break;
      spans.push([i, i + phrase.length]);
      from = i + Math.max(1, phrase.length);
    }
    return spans;
  }
  function inAnySpan(pos, spans) { return spans.some(function (s) { return pos >= s[0] && pos < s[1]; }); }
  function hasDenialCue(clause, start, end, safeSpans) {
    if (end <= start) return false;
    const slice = clause.slice(start, end);
    let m;
    NEG_CUE_RE.lastIndex = 0;
    while ((m = NEG_CUE_RE.exec(slice))) { if (!inAnySpan(start + m.index, safeSpans)) return true; }
    HEDGE_CUE_RE.lastIndex = 0;
    while ((m = HEDGE_CUE_RE.exec(slice))) { if (!inAnySpan(start + m.index, safeSpans)) return true; }
    return false;
  }
  function assertedRawClauses(raw) {
    const sentences = String(raw == null ? '' : raw).replace(/\r\n/g, '\n').split(/(?<=;)\s+|\n+|(?<=[.!?])\s+(?=[A-Z0-9])/);
    const out = [];
    sentences.forEach(function (sent) {
      const whole = normalizeText(sent);
      if (!whole || MISSING_SENTENCE_RE.test(whole)) return;
      sent.split(CLAUSE_SPLIT_RE).forEach(function (part) {
        const clause = normalizeText(part);
        if (clause) out.push({ raw: String(part == null ? '' : part).trim(), norm: clause });
      });
    });
    return out;
  }
  function assertedClauses(raw) {
    return assertedRawClauses(raw).map(function (x) { return x.norm; });
  }
  function phraseInAssertedClause(clause, phrase, safeSpans) {
    if (!phrase) return false;
    let from = 0;
    while (from <= clause.length) {
      const idx = clause.indexOf(phrase, from);
      if (idx < 0) break;
      // "cannot ... without X" and "needs X" assert a dependency, not a denial.
      let cueEnd = idx;
      const pfx = clause.slice(0, idx);
      const tm = TRAILING_UNABLE_RE.exec(pfx);
      if (tm) cueEnd = Math.max(0, tm.index + (tm[0].charAt(0) === ' ' ? 1 : 0));
      const before = phrase.indexOf('without ') === 0 ? false : hasDenialCue(clause, 0, cueEnd, safeSpans);
      if (!before) return true;
      from = idx + Math.max(1, phrase.length);
    }
    return false;
  }
  function keyPointsAsserted(raw, keyPoints) {
    const clauses = assertedClauses(raw);
    const hit = []; const missed = [];
    (keyPoints || []).forEach(function (k) {
      let found = false;
      if (clauses.length) {
        for (let ci = 0; ci < clauses.length && !found; ci += 1) {
          const clause = clauses[ci];
          const safeSpans = [];
          (keyPoints || []).forEach(function (kk) {
            (kk.any || []).forEach(function (a) { const n = normalizeText(a); findSpans(clause, n).forEach(function (s) { safeSpans.push(s); }); });
          });
          SAFE_CUE_PHRASES.forEach(function (p) { findSpans(clause, p).forEach(function (s) { safeSpans.push(s); }); });
          found = (k.any || []).some(function (a) {
            const n = normalizeText(a);
            if (!n) return false;
            // Round 18: short answers such as an option letter or a value like 45
            // must match a whole token, not a letter inside another word.
            if (n.length <= 2) {
              const tokens = clause.split(' ');
              let pos = 0;
              for (let ti = 0; ti < tokens.length; ti += 1) {
                const tok = tokens[ti];
                const suffix = tok.slice(n.length);
                const match = tok === n || (tok.indexOf(n) === 0 && /^[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉]/.test(suffix));
                if (match && !hasDenialCue(clause, 0, pos, safeSpans)) return true;
                pos += tok.length + 1;
              }
              return false;
            }
            return phraseInAssertedClause(clause, n, safeSpans);
          });
        }
      }
      if (found) hit.push(k.label); else missed.push(k.label);
    });
    return { hit: hit, missed: missed };
  }
  function showsDoubt(raw) {
    const s = String(raw == null ? '' : raw).toLowerCase();
    HEDGE_CUE_RE.lastIndex = 0;
    const hedge = HEDGE_CUE_RE.test(s);
    HEDGE_CUE_RE.lastIndex = 0;
    return hedge || /\b(?:i\s+do\s+not\s+know|i\s+don't\s+know|i\s+am\s+not\s+sure|not\s+sure|unsure|uncertain|i\s+guess|might\s+be|maybe|perhaps)\b/.test(s);
  }
  function isGenericReteach(value) {
    const s = str(value, 800);
    if (!s) return false;
    return /think of a physics formula like a map|rearranging the formula tells you which way to travel|^let us try that a different way|^start again with the worked example|^go back to the worked example|^read the explanation again|^use the worked example/i.test(s);
  }
  // Round 45: a re-teach must come from this question and this miss, never a
  // generic formula-rearrangement template or an old generic fallback.
  function specificReteach(q, candidate) {
    const c = str(candidate, 800);
    if (c && !isGenericReteach(c)) return c;
    const qr = str(q && q.reteach, 800);
    if (qr && !isGenericReteach(qr)) return qr;
    const why = str(q && q.why, 600);
    if (why) return why;
    const expected = q && q.type === 'numeric' ? (q.display || q.answer) : (q && (q.model || (q.accept && q.accept[0])));
    return expected != null && String(expected).trim() ? ('The mark-scheme answer is ' + String(expected).trim() + '.') : '';
  }
  function safeTip(tip, q) {
    const s = str(tip, 400);
    if (s && !isGenericReteach(s)) return s;
    return specificReteach(q, '') || 'Include this mark-scheme point clearly.';
  }
  function teachPointsFor(question, missedLabels) {
    const q = question || {};
    const labels = Array.isArray(missedLabels) ? missedLabels : [];
    const kps = Array.isArray(q.keyPoints) ? q.keyPoints : [];
    const model = String(q.model || '');
    const sentences = model.split(/(?<=[.!?])\s+/).map(function (x) { return x.trim(); }).filter(Boolean);
    const fallback = String(q.reteach || '').trim();
    return labels.map(function (label) {
      const kp = kps.find(function (k) { return k && k.label === label; }) || null;
      let tip = '';
      if (kp && kp.reteach) tip = String(kp.reteach).trim();
      else if (kp && kp.hint) tip = String(kp.hint).trim();
      if (!tip && kp) {
        const aliases = (kp.any || []).map(function (a) { return String(a || '').replace(/\\(.)/g, '$1'); })
          .filter(function (a) { return a.length >= 3 && !/[\\[\](){}.*+?|^$]/.test(a); });
        for (let i = 0; i < sentences.length; i += 1) {
          const low = sentences[i].toLowerCase();
          if (aliases.some(function (a) { return low.indexOf(a.toLowerCase()) >= 0; })) { tip = sentences[i]; break; }
        }
      }
      if (!tip && label) {
        const words = String(label).toLowerCase().split(/[^a-z0-9]+/).filter(function (w) { return w.length > 4; }).slice(0, 4);
        for (let i = 0; i < sentences.length; i += 1) {
          const low = sentences[i].toLowerCase();
          if (words.length && words.filter(function (w) { return low.indexOf(w) >= 0; }).length >= Math.min(2, words.length)) { tip = sentences[i]; break; }
        }
      }
      if (!tip) tip = (fallback && !isGenericReteach(fallback)) ? fallback : (str(q.why, 600) || ('Include this mark-scheme point clearly: ' + label + '.'));
      if (isGenericReteach(tip)) tip = specificReteach(q, '') || ('Include this mark-scheme point clearly: ' + label + '.');
      if (tip.length > 240) tip = tip.slice(0, 237).replace(/\s+\S*$/, '') + '...';
      return { label: label, tip: tip };
    });
  }
  function escapeHtmlText(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function sourceAnchorHtml(url) {
    const href = escapeHtmlText(url);
    return '<a class="source-link" href="' + href + '" data-action="openExternalLink" data-url="' + href + '" target="_blank" rel="noopener noreferrer">' + href + '</a>';
  }
  /* Escape lesson text, turn http(s) URLs into safe external-link anchors and keep newlines. */
  function sourceTextHtml(raw) {
    const s = String(raw == null ? '' : raw);
    const re = /https?:\/\/[^\s<>"'()]+/g;
    let out = '', last = 0, m;
    while ((m = re.exec(s))) {
      let url = m[0], tail = '';
      const tm = /[.,;:!?]+$/.exec(url);
      if (tm) { tail = tm[0]; url = url.slice(0, url.length - tail.length); }
      out += escapeHtmlText(s.slice(last, m.index)) + sourceAnchorHtml(url) + escapeHtmlText(tail);
      last = m.index + m[0].length;
    }
    out += escapeHtmlText(s.slice(last));
    return out.replace(/\n/g, '<br>');
  }
  function sourceLinkHtml(l) {
    const lesson = l || {};
    const url = str(lesson.sourceUrl, 400);
    if (!url) return '';
    const label = str(lesson.handoutSource, 300);
    const note = str(lesson.sourceNote, 700);
    return '<div class="ll-source" data-lesson-source>' +
      '<span class="ll-source-label">' + (label ? escapeHtmlText(label) : 'Real source') + '</span>' +
      sourceAnchorHtml(url) +
      (note ? '<span class="ll-source-note">' + sourceTextHtml(note) + '</span>' : '') + '</div>';
  }

  function isMathsLesson(l) {
    if (!l) return false;
    if (l.mathsCourse === true || l.category === 'maths' || l.category === 'fsmq') return true;
    const sub = String(l.subject || '');
    return /mathematics|^maths$|fsmq|additional maths/i.test(sub);
  }
  function canonicalMathText(x) {
    var s = String(x == null ? '' : x).toLowerCase().replace(/[−–—]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\s+/g, '').replace(/[£$€]/g, '');
    if (MathAnswer) {
      try {
        var n = MathAnswer.numericValue(s);
        if (Number.isFinite(n)) return String(n);
      } catch (e) {}
    }
    if (/^-?\d+(?:\.\d+)?$/.test(s)) return String(Number(s));
    if (/^-?\d+\/\d+$/.test(s)) { var p = s.split('/'); if (Number(p[1])) return String(Number(p[0]) / Number(p[1])); }
    return s.replace(/[.,;:!?"'()\[\]{}]/g, '');
  }
  function exampleFinalAnswer(ex) {
    var text = String(ex || '').replace(/\r?\n/g, ' ').trim();
    if (!text) return '';
    var sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
    var tail = sentences.length ? sentences[sentences.length - 1] : text;
    var m = tail.match(/(?:=|→|⇒|\b(?:is|are|gives?|giving|answer is|simplify:|sum is|equals?)\b)\s*([^=]+)$/i);
    var part = m ? m[1] : tail;
    part = String(part).replace(/[.!?]+$/g, '').trim();
    if (/\s/.test(part) && !MathAnswer) return canonicalMathText(part);
    return canonicalMathText(part);
  }
  function questionExpectedText(q) {
    if (!q) return '';
    if (q.type === 'choice') return (q.options || [])[q.answer] || '';
    if (q.type === 'written') return '';
    if (q.type === 'numeric') return q.display != null && String(q.display).trim() ? String(q.display) : String(q.answer);
    return (q.accept && q.accept[0]) || '';
  }
  function fadeMathExample(ex) {
    var t = String(ex == null ? '' : ex);
    if (!t.trim()) return t;
    var cut = Math.max(t.lastIndexOf('='), t.lastIndexOf('→'), t.lastIndexOf('⇒'));
    if (cut >= 0) return t.slice(0, cut + 1).replace(/\s+$/, '') + ' ?';
    var m = /(\b(?:is|are|gives?|giving|equals?|answer is|simplify:|sum is)\s+)([^.?!]+)([.!?]?\s*)$/i.exec(t);
    if (m) return t.slice(0, m.index) + m[1] + '?' + (m[3] || '');
    return t.replace(/[^.?!]+([.?!]?\s*)$/, '?$1');
  }
  function questionAnswerTexts(q) {
    if (!q) return [];
    if (q.type === 'choice') { var o = (q.options || [])[q.answer]; return o ? [String(o)] : []; }
    if (q.type === 'numeric') {
      var base = (q.display != null && String(q.display).trim()) ? String(q.display) : String(q.answer);
      return q.unit ? [base, base + ' ' + q.unit] : [base];
    }
    if (q.type === 'typed') return (q.accept || []).slice(0, 6).map(String);
    if (q.type === 'written') return (q.keyPoints || []).map(function (k) { return String(k.label || ''); });
    return [];
  }
  function exampleFinalRaw(ex) {
    var text = String(ex || '').replace(/\r?\n/g, ' ').trim();
    if (!text) return '';
    var ss = text.split(/(?<=[.!?])\s+/).filter(Boolean);
    var tail = ss.length ? ss[ss.length - 1] : text;
    var re = /(?:=|≡|→|=>|⇒|\bis\b|\bare\b|\bgives?\b|\bequals?\b)/gi;
    var m, idx = -1;
    while ((m = re.exec(tail))) idx = m.index + m[0].length;
    var part = idx >= 0 ? tail.slice(idx) : tail;
    part = String(part).trim();
    // A coordinate pair like "(2, 2)" keeps its comma; a trailing clause like
    // "20, matching the identity" is cut at the comma.
    if (!/^\(/.test(part)) part = part.split(/[,;]/)[0];
    part = part.replace(/[.!?]+$/g, '').trim();
    return part;
  }
  function answerPhraseNorm(v) {
    return normalizeText(v).replace(/[^a-z0-9\u00c0-\u024f]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function numberTokens(text) {
    var out = [];
    var s = String(text == null ? '' : text);
    var re = /-?\d+(?:,\d{3})*(?:\.\d+)?(?:\s*\/\s*\d+)?/g, m;
    while ((m = re.exec(s))) {
      var raw = m[0].replace(/,/g, '').replace(/\s+/g, '');
      var v = parseNumber(raw);
      if (Number.isFinite(v)) out.push({ start: m.index, end: m.index + m[0].length, raw: raw, value: v });
    }
    return out;
  }
  function exampleTailText(ex) {
    var text = String(ex || '').trim();
    if (!text) return '';
    var lines = text.split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
    if (lines.length > 1) return lines[lines.length - 1];
    var ss = text.split(/(?<=[.!?])\s+/).filter(Boolean);
    return ss.length ? ss[ss.length - 1] : text;
  }
  function lastValueText(text) {
    var t = String(text || '');
    var re = /(?:=|≡|→|=>|⇒|\bmeans\b|\bis\b|\bare\b|\bgives?\b|\bequals?\b)/gi, m, idx = -1;
    while ((m = re.exec(t))) idx = m.index + m[0].length;
    return idx >= 0 ? t.slice(idx).trim() : t.trim();
  }
  function answerNumericValues(q) {
    var answers = questionAnswerTexts(q).slice();
    if (q && q.type === 'numeric' && q.answer != null) answers.push(String(q.answer));
    if (q && q.type === 'numeric' && Number.isFinite(Number(q.answer))) answers.push(String(Number(q.answer)));
    var out = [];
    answers.forEach(function (a) {
      var s = String(a == null ? '' : a).trim();
      if (!s || !/^[−-]?\d/.test(s)) return;
      var nv = parseNumber(s);
      if (Number.isFinite(nv) && out.indexOf(nv) < 0) out.push(nv);
    });
    return out;
  }
  function exampleShowsAnswer(ex, q) {
    if (q && q.type === 'written') return false; // a model answer is the teaching, not a leak
    var text = String(ex || '').trim();
    if (!text) return false;
    var tail = exampleTailText(text);
    if (!tail) return false;
    if (/^\s*(?:=|→|⇒|=>)?\s*\?\s*[.?!]?\s*$/.test(tail)) return false;
    if (/(?:=|→|⇒|=>)\s*\?\s*[.?!]?\s*$/.test(tail)) return false;
    var tailNorm = ' ' + answerPhraseNorm(tail) + ' ';
    var valueText = lastValueText(tail);
    var valueNums = numberTokens(valueText);
    var tailNums = numberTokens(tail);
    var ansNums = answerNumericValues(q);
    if (ansNums.length) {
      var lastNum = valueNums.length ? valueNums[valueNums.length - 1].value : (tailNums.length ? tailNums[tailNums.length - 1].value : null);
      var numHit = function (v) {
        for (var nk = 0; nk < ansNums.length; nk++) {
          var av = ansNums[nk];
          if (Math.abs(v - av) <= 0.000001) return true;
          if (av < 0 && Math.abs(v - Math.abs(av)) <= 0.000001) return true;
        }
        return false;
      };
      if (lastNum != null && numHit(lastNum)) return true;
      // Round 38: an answer number shown earlier in the last sentence is also a leak.
      for (var ti = 0; ti < tailNums.length; ti++) {
        if (numHit(tailNums[ti].value)) return true;
      }
    }
    var answers = questionAnswerTexts(q);
    for (var i = 0; i < answers.length; i++) {
      var aStr = String(answers[i] == null ? '' : answers[i]).trim();
      if (!aStr) continue;
      var aNorm = answerPhraseNorm(aStr);
      if (!aNorm) continue;
      if (aNorm.length < 2) {
        if (q && q.type === 'numeric' && tailNorm.indexOf(' ' + aNorm + ' ') >= 0) return true;
        continue;
      }
      if (/^[0-9]+(?:\.[0-9]+)?$/.test(aNorm)) continue;
      if (tailNorm.indexOf(' ' + aNorm + ' ') >= 0) return true;
    }
    return false;
  }
  function hidePhraseInText(text, q) {
    var out = String(text == null ? '' : text);
    var changed = false;
    var answers = questionAnswerTexts(q).map(function (a) { return String(a == null ? '' : a).trim(); }).filter(Boolean);
    answers.sort(function (a, b) { return b.length - a.length; });
    answers.forEach(function (c) {
      if (c.length < 2 || /^[−-]?[0-9]+(?:\.[0-9]+)?$/.test(c)) return;
      var esc = c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+').replace(/[-−]/g, '[-−]');
      var re = new RegExp('(?<![A-Za-z0-9])' + esc + '(?:s|es)?(?![A-Za-z0-9])', 'gi');
      var next = out.replace(re, '?');
      if (next !== out) { out = next; changed = true; }
    });
    return changed ? out : null;
  }
  function maskAnswerInSentence(text, q) {
    var out = String(text || '');
    var answers = questionAnswerTexts(q).filter(function (a) { return String(a || '').trim().length >= 3; }).map(String);
    answers.sort(function (a, b) { return b.length - a.length; });
    answers.forEach(function (c) {
      var esc = c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+').replace(/[-−]/g, '[-−]');
      out = out.replace(new RegExp('(?<![A-Za-z0-9])' + esc + '(?:s|es)?(?![A-Za-z0-9])', 'gi'), '___');
    });
    return out;
  }
  function lastSentenceStart(text) {
    var s = String(text || '');
    var re = /[.!?][”"')\]]?\s+/g, m, last = 0;
    while ((m = re.exec(s))) last = m.index + m[0].length;
    return last;
  }
  function hideAnswerInText(text, q) {
    var out = hidePhraseInText(text, q);
    if (out != null) return out;
    var src = String(text == null ? '' : text);
    var nums = answerNumericValues(q);
    if (!nums.length) return null;
    var toks = numberTokens(src);
    if (!toks.length) return null;
    for (var i = toks.length - 1; i >= 0; i--) {
      var tv = toks[i].value;
      if (nums.some(function (av) { return Math.abs(tv - av) <= 0.000001 || (av < 0 && Math.abs(tv - Math.abs(av)) <= 0.000001); })) {
        return src.slice(0, toks[i].start) + '?' + src.slice(toks[i].end);
      }
    }
    return null;
  }
  function fadeRegion(region, q) {
    var out = String(region == null ? '' : region);
    for (var pass = 0; pass < 4; pass++) {
      if (!exampleShowsAnswer(out, q)) break;
      var ph = hidePhraseInText(out, q);
      if (ph != null && ph !== out) { out = ph; continue; }
      var toks = numberTokens(out);
      if (toks.length) {
        var nums = answerNumericValues(q);
        var pick = null;
        for (var i = toks.length - 1; i >= 0; i--) {
          var tv = toks[i].value;
          if (nums.some(function (av) { return Math.abs(tv - av) <= 0.000001 || (av < 0 && Math.abs(tv - Math.abs(av)) <= 0.000001); })) { pick = toks[i]; break; }
        }
        if (!pick) pick = toks[toks.length - 1];
        out = out.slice(0, pick.start) + '?' + out.slice(pick.end);
        continue;
      }
      var faded = fadeMathExample(out);
      if (faded !== out) { out = faded; break; }
      out = out.replace(/[^.?!]+([.?!]?)$/, '?$1');
    }
    return out;
  }
  function fadeShownAnswer(example, q) {
    var ex = String(example || '').trim();
    if (!ex) return ex;
    var lines = ex.split(/\n+/);
    if (lines.length > 1) {
      var last = lines[lines.length - 1].trim();
      if (/^[=→⇒]/.test(last)) { lines[lines.length - 1] = '= ?'; return lines.join('\n'); }
      lines[lines.length - 1] = fadeRegion(last, q);
      return lines.join('\n');
    }
    var start = lastSentenceStart(ex);
    var tail = ex.slice(start);
    var masked = fadeRegion(tail, q);
    if (masked !== tail) return ex.slice(0, start) + masked;
    return fadeMathExample(ex);
  }
  function fallbackExampleFor(st, q) {
    var why = String((q && q.why) || '').replace(/^The correct answer is:[^.]*\.\s*/i, '').replace(/^Key idea:\s*/i, '').trim();
    var sents = why.split(/(?<=[.!?])\s+/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length >= 15 && !/^the correct answer is\b/i.test(s); });
    var teachSents = String((st && st.teach) || '').split(/(?<=[.!?])\s+/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length >= 15 && !/^this question focuses on:/i.test(s); });
    var cands = sents.concat(teachSents);
    for (var i = 0; i < cands.length; i++) {
      var masked = hidePhraseInText(cands[i], q) || maskAnswerInSentence(cands[i], q);
      masked = fadeRegion(masked || '', q);
      masked = String(masked || '').replace(/\s+/g, ' ').trim();
      if (masked.replace(/[_\s?.!,;:]/g, '').length < 8) continue;
      var ex = 'Worked example: ' + masked + (/\?\s*[.!?]?\s*$/.test(masked) ? '' : ' Now finish the last step: ?');
      if (!exampleShowsAnswer(ex, q)) return ex;
    }
    var prompt = String((q && q.prompt) || '').replace(/^(?:Practice:\s*|Choose the correct answer:\s*|Harder:\s*)/i, '').trim();
    var showPrompt = q && q.type !== 'written' ? prompt : '';
    return ('Worked example: start from the rule in the explanation, one step at a time.' + (showPrompt ? ' Question: ' + showPrompt : '') + ' Now finish the last step: ?').slice(0, 600);
  }
  function avoidExampleAnswerRepeats(steps, finalQuestion, markFinalHard) {
    // Round 19/37/38: a worked example must not show the answer to the question
    // that follows it. If it does, fade the answer to "?" and, when the whole
    // example was the answer, build a readable worked example from the rule.
    (steps || []).forEach(function (st) {
      if (!st || !st.question || !st.example) return;
      if (!exampleShowsAnswer(st.example, st.question)) return;
      var fText = '';
      if (/ — /.test(st.example)) {
        // Keep the vocabulary pair shape "Spanish — English" while hiding the answer.
        fText = String(st.example).split(/\n+/).map(function (line) {
          return line.split(' — ').map(function (seg) {
            if (!exampleShowsAnswer(seg, st.question)) return seg;
            var m = hidePhraseInText(seg, st.question) || maskAnswerInSentence(seg, st.question);
            return (m && !exampleShowsAnswer(m, st.question) && m.replace(/[_?\s.!,;:]/g, '').length >= 1) ? m : '?';
          }).join(' — ');
        }).join('\n');
      } else {
        var faded = fadeShownAnswer(st.example, st.question);
        fText = String(faded || '').trim();
      }
      if (!fText || fText === '?' || fText.replace(/[^?\s.!,;:]/g, '').length === 0 || fText.length < 11 || exampleShowsAnswer(fText, st.question)) {
        fText = fallbackExampleFor(st, st.question);
      }
      if (fText && fText.trim() !== '?' && fText.length >= 8) st.example = fText;
    });
    if (finalQuestion && markFinalHard) finalQuestion.hard = true;
  }
  var GENERIC_HINT_RE = /^(?:look at the key [a-z ]+ for this lesson\.?|look for the key word in the description\.?|identify the key word in the description\.?|match the exact meaning to the key term\.?|match the exact meaning of the term\.?|eliminate the answers that contradict the explanation\.?|use the key facts in the explanation\.?|use the key points in the mark scheme\.?|look at the worked example\.?|read the explanation again\.?|one key term is enough\.?|spelling matters for key words\.? check the worked example if you are unsure\.?)$/i;
  function isLetterCountHint(s) {
    return /\bbegins with [“"']?[^”"']+[”"']? and has \d+ letters?\b/i.test(s) || /\bstarts with [“"']?[^”"']+[”"']? and has \d+ words?\b/i.test(s) || /\bhas \d+ letters?\b.*\bread the description again\b/i.test(s) || /\bis \d+ characters long\b/i.test(s);
  }
  function textHasPrimaryAnswer(text, q) {
    var p = String(displayAnswer(q) || '').trim();
    if (!p) return false;
    var fake = { type: q.type, answer: q.answer, options: q.options, accept: [p], display: p, unit: '' };
    return maskAnswerInSentence(text, fake) !== text;
  }
  function descriptionCueFor(q) {
    var rawPrompt = String((q && q.prompt) || '').replace(/^(?:Practice:\s*|Choose the correct answer:\s*|Harder:\s*)/i, '').trim();
    var dm = rawPrompt.match(/^(?:Name the scientific term|Which term matches this description|Which key term matches this description|Which definition matches the key term)\s*(?::|\?)\s*(.+)$/i);
    if (!dm || !dm[1]) return '';
    var desc = String(dm[1]).trim().replace(/[?.!]+$/, '').trim().replace(/^["“”']+/, '').replace(/["“”']+$/, '').trim();
    if (desc.length < 12) return '';
    if (maskAnswerInSentence(desc, q) !== desc) return '';
    desc = desc.replace(/[.]+$/, '');
    return 'Think about the description: ' + desc + '. Which key term matches it?';
  }
  function conceptCueFor(q, teach) {
    var rawPrompt = String(q.prompt || '').replace(/^(?:Practice:\s*|Choose the correct answer:\s*|Harder:\s*)/i, '').trim();
    var dCue = descriptionCueFor(q);
    if (dCue) return dCue;
    var inputs = [q.why, q.reteach, teach];
    for (var i = 0; i < inputs.length; i++) {
      var text = String(inputs[i] || '').trim();
      if (!text) continue;
      var sents = text.split(/(?<=[.!?])\s+/);
      for (var j = 0; j < sents.length; j++) {
        var s = String(sents[j] || '').replace(/^Key idea:\s*/i, '').replace(/^Hint:\s*/i, '').trim();
        if (!s || /^the correct answer is\b/i.test(s) || /^another way to see it\b/i.test(s) || /^follow the worked example\b/i.test(s) || /^spec point\b/i.test(s) || /^start again with the worked example\b/i.test(s)) continue;
        var masked = maskAnswerInSentence(s, q);
        if (masked.replace(/[_\s?!.,;:]/g, '').length < 8) continue;
        if (masked !== s) return 'Think about this idea: ' + masked;
        return 'Start from this idea: ' + s;
      }
    }
    if (rawPrompt.length >= 12) return 'Think about the question: ' + rawPrompt + ' Which idea in the explanation does it test?';
    if (q.type === 'numeric') return 'Choose the rule for this quantity, substitute the values carefully, and check the units or percent sign.';
    return 'Name the key idea, then check each word of your answer against the explanation.';
  }
  function autoHintFor(q, teach) {
    if (!q) return;
    var have = String(q.hint || '').trim();
    var weak = !have || GENERIC_HINT_RE.test(have) || isLetterCountHint(have);
    if (!weak) return;
    var dCue = descriptionCueFor(q);
    if (dCue) { q.hint = dCue.slice(0, 320); return; }
    var cands = [q.reteach, q.why, teach];
    var hint = '';
    for (var i = 0; i < cands.length && !hint; i++) {
      var text = String(cands[i] || '').trim();
      if (!text || /^spec point\b/i.test(text) || /^start again with the worked example\b/i.test(text)) continue;
      var sents = text.split(/(?<=[.!?])\s+/);
      var first = '';
      for (var si = 0; si < sents.length; si += 1) {
        var cand = String(sents[si] || '').trim()
          .replace(/^Key idea:\s*/i, '').replace(/^Hint:\s*/i, '')
          .replace(/^This question focuses on:\s*/i, '')
          .replace(/^The correct answer is:\s*[^.]*\.\s*/i, '');
        if (cand.length < 12) continue;
        if (/^another way to see it\b/i.test(cand) || /^follow the worked example\b/i.test(cand)) continue;
        if (GENERIC_HINT_RE.test(cand) || isLetterCountHint(cand)) continue;
        if (/^this shows that\b/i.test(cand)) continue;
        if (textHasPrimaryAnswer(cand, q)) continue;
        first = cand; break;
      }
      if (!first) continue;
      if (first.length > 170) first = first.slice(0, 167).replace(/\s+\S*$/, '') + '...';
      hint = (i === 0 ? 'Try this: ' : 'Start from: ') + first;
    }
    if (!hint) hint = conceptCueFor(q, teach);
    q.hint = String(hint).slice(0, 320);
  }
  function teachCoreKey(text) {
    return String(text || '').toLowerCase()
      .replace(/^this is an ontask exam-style practice question[^.]*\.\s*/i, '')
      .replace(/^this is a fresh practice question on the same idea\.\s*/i, '')
      .replace(/^apply this idea to a new problem\.\s*/i, '')
      .replace(/\s+/g, ' ').trim();
  }
  function cleanPointText(raw) {
    return String(raw == null ? '' : raw).replace(/\s+/g, ' ').trim()
      .replace(/^(?:this question focuses on|another way to see it|key idea|hint)\s*:\s*/i, '')
      .replace(/^spec point\b[^.]*\.\s*/i, '')
      .replace(/^the correct answer is:[^.]*\.\s*/i, '').trim();
  }
  function isJunkTeachPoint(raw) {
    var s = String(raw == null ? '' : raw).replace(/\s+/g, ' ').trim();
    if (!s) return true;
    if (/^spec point\b/i.test(s)) return true;
    if (/^aqa\s+\d+\s+aqa\s+\d+/i.test(s)) return true;
    if (/^work through the worked example again\b/i.test(s)) return true;
    if (/^redo the worked example\b/i.test(s)) return true;
    if (/^read the key idea\b/i.test(s)) return true;
    if (/^remember the key idea from each step\.?$/i.test(s)) return true;
    if (/\bis part of the reliable\b.*\bmethod\.?$/i.test(s)) return true;
    if (/\(non-bold\)|\(bold\)/i.test(s) && !/[.!?].+[.!?]/.test(s)) return true;
    if (/^(?:real source|official answers?|source note|source|answers?|mark scheme)\s*:/i.test(s)) return true;
    if (/^all questions in this lesson\b/i.test(s)) return true;
    if (s.indexOf('·') >= 0 && /^(?:AQA|Edexcel|OCR|WJEC|Eduqas|CIE|CCEA|Pearson)\b/i.test(s)) return true;
    if (s.indexOf('·') >= 0 && /\b(?:Paper \d|Core|Higher|Foundation|Tier|GCSE|IGCSE|A level)\b/i.test(s) && /(?:\b\d{4}\b|\b[45][A-Z]{2}\d\b|\b\d{2}[A-Z]{2}\b|\b[45][A-Z]1\b)/i.test(s)) return true;
    return false;
  }
  function splitSentencesText(text) {
    return String(text || '').split(/(?<=[.!?])\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function bestSharedSentences(shared, probe, max) {
    var sents = splitSentencesText(shared);
    if (sents.length <= 1) return sents;
    var uniq = answerPhraseNorm(probe).split(' ').filter(function (w) { return w.length > 2; }).filter(function (w, i, a) { return a.indexOf(w) === i; });
    var scored = sents.map(function (s, i) {
      var sn = ' ' + answerPhraseNorm(s) + ' ';
      var score = 0;
      uniq.forEach(function (w) { if (sn.indexOf(' ' + w + ' ') >= 0) score += 1; });
      return { s: s, i: i, score: score };
    });
    var picked = scored.filter(function (x) { return x.score > 0; });
    if (!picked.length) picked = [scored[0]];
    picked.sort(function (a, b) { return b.score - a.score || a.i - b.i; });
    picked = picked.slice(0, max || 1);
    picked.sort(function (a, b) { return a.i - b.i; });
    return picked.map(function (x) { return x.s; });
  }
  function stepTeachFor(sharedTeach, q, st) {
    var shared = String(sharedTeach || '').trim();
    var prompt = String((q && q.prompt) || '').replace(/^(?:Practice:\s*|Choose the correct answer:\s*|Harder:\s*)/i, '').replace(/\s+/g, ' ').trim();
    var why = String((q && q.why) || '').replace(/^The correct answer is:[^.]*\.\s*/i, '').replace(/^Key idea:\s*/i, '').trim();
    var sharedNorm = answerPhraseNorm(shared);
    var specific = splitSentencesText(why).filter(function (s) {
      var n = answerPhraseNorm(s);
      if (n.length <= 10 || sharedNorm.indexOf(n) >= 0) return false;
      if (/^real (?:UKChO|IMO|BBO)\b/i.test(s) || /^official mark scheme\b/i.test(s) || /^the correct answer is\b/i.test(s)) return false;
      var masked = hidePhraseInText(s, q) || maskAnswerInSentence(s, q);
      if (masked !== s) return false;
      if (q && q.type === 'numeric' && q.answer != null && String(q.answer) && s.indexOf(String(q.answer)) >= 0) return false;
      return true;
    });
    var chosen = bestSharedSentences(shared, prompt + ' ' + specific.join(' ') + ' ' + ((q && q.hint) || ''), 1);
    var core = specific.length ? specific.join(' ') : (chosen.length ? chosen.join(' ') : 'the idea in the question');
    var extra = '';
    if (specific.length && chosen.length && answerPhraseNorm(chosen.join(' ')) !== answerPhraseNorm(core)) extra = ' ' + chosen.join(' ');
    var focus = prompt ? ' The question asks: ' + prompt : '';
    return ('This question focuses on: ' + core + extra + focus).slice(0, 900);
  }
  function stepSpecificExampleFor(st, q) {
    var prompt = String((q && q.prompt) || '').replace(/^(?:Practice:\s*|Choose the correct answer:\s*|Harder:\s*)/i, '').replace(/\s+/g, ' ').trim();
    var why = String((q && q.why) || '').replace(/^The correct answer is:[^.]*\.\s*/i, '').replace(/^Key idea:\s*/i, '').trim();
    if (!why) why = splitSentencesText(st && st.teach)[0] || '';
    if (!why) return '';
    if ((q && q.type === 'numeric') || /[=×÷^]|\b\d/.test(why)) {
      return (prompt ? prompt + '\n' : '') + why;
    }
    return 'Worked example: ' + why + (prompt ? ' The question asks: ' + prompt : '') + ' Now finish the last step: ?';
  }
  function safeVaryCandidates(st) {
    var q = (st && st.question) || {};
    var out = [];
    var asExample = function (raw) {
      var s = String(raw || '').replace(/\s+/g, ' ').trim();
      if (!s || s.replace(/[_?.!,;:\s]/g, '').length < 8) return '';
      return 'Worked example: ' + s + (/\?\s*[.!?]?\s*$/.test(s) ? '' : ' Now finish the last step: ?');
    };
    var maskedLine = function (line) {
      var s = String(line || '').replace(/^Key idea:\s*/i, '').replace(/^Hint:\s*/i, '').trim();
      if (!s || /^another way to see it\b/i.test(s) || /^follow the worked example\b/i.test(s) || /^this question focuses on:/i.test(s)) return '';
      var safe = hidePhraseInText(s, q) || maskAnswerInSentence(s, q);
      safe = fadeRegion(String(safe || ''), q).replace(/\s+/g, ' ').trim();
      return asExample(safe);
    };
    var h = String(q.hint || '').trim();
    if (h) out.push('Worked example: ' + h + ' Now finish the last step: ?');
    var pr = String(q.prompt || '').replace(/^(?:Practice:\s*|Choose the correct answer:\s*|Harder:\s*)/i, '').trim();
    if (q.type !== 'written' && pr) out.push('Worked example: use the rule from the explanation. Question: ' + pr + ' Now finish the last step: ?');
    if (q.type === 'written') out.push('Worked example: plan the answer in steps, then write the final line, checking each step against the explanation.');
    var why = String(q.why || '').replace(/^The correct answer is:[^.]*\.\s*/i, '').replace(/^Key idea:\s*/i, '').trim();
    splitSentencesText(why).forEach(function (s) { var c = maskedLine(s); if (c) out.push(c); });
    if (why) {
      var whole = hidePhraseInText(why, q) || maskAnswerInSentence(why, q);
      whole = fadeRegion(String(whole || ''), q).replace(/\s+/g, ' ').trim();
      var wc = asExample(whole);
      if (wc) out.push(wc);
    }
    splitSentencesText(q.reteach).forEach(function (s) { var c = maskedLine(s); if (c) out.push(c); });
    splitSentencesText(st && st.teach).forEach(function (s) { var c = maskedLine(s); if (c) out.push(c); });
    var fb = fallbackExampleFor(st, q);
    if (fb) out.push(fb);
    return out;
  }
  function varyRepeatedExamples(steps) {
    var seen = {};
    var baseEx = {};
    (steps || []).forEach(function (st) { if (st && !st.practice && st.example) baseEx[answerPhraseNorm(st.example)] = true; });
    (steps || []).forEach(function (st) {
      if (!st || !st.example || !st.question) return;
      var key = answerPhraseNorm(st.example);
      if (!key) return;
      // Vocabulary examples use "Spanish — English"; keep that pair format.
      if (/ — /.test(st.example)) {
        if (seen[key]) {
          var vLines = st.example.split(/\n+/).filter(Boolean);
          if (vLines.length > 1) {
            for (var vi = 1; vi < vLines.length; vi += 1) {
              var rot = vLines.slice(vi).concat(vLines.slice(0, vi)).join('\n');
              if (!seen[answerPhraseNorm(rot)] && !exampleShowsAnswer(rot, st.question)) { st.example = rot; key = answerPhraseNorm(rot); break; }
            }
          }
        }
        seen[key] = (seen[key] || 0) + 1;
        return;
      }
      var duplicate = !!seen[key];
      var baseRepeat = !!(st.practice && baseEx[key]);
      if (!duplicate && !baseRepeat) { seen[key] = true; return; }
      var cands = safeVaryCandidates(st);
      var picked = '';
      for (var ci = 0; ci < cands.length; ci += 1) {
        var cand = String(cands[ci] || '').trim();
        var ck = answerPhraseNorm(cand);
        if (!cand || cand.length < 10 || !ck || ck === key) continue;
        if (seen[ck] || / — /.test(cand)) continue;
        if (st.practice && baseEx[ck]) continue;
        if (exampleShowsAnswer(cand, st.question)) continue;
        picked = cand; break;
      }
      if (picked) {
        st.example = picked.slice(0, 600);
        seen[answerPhraseNorm(st.example)] = true;
      } else {
        seen[key] = true;
      }
    });
  }
  function parseNumber(raw) {
    if (raw == null) return null;
    let s = String(raw).trim().toLowerCase();
    if (!s) return null;
    s = s.replace(/\u2212/g, '-').replace(/,/g, '').replace(/^£|\$|€/g, '').replace(/\s+/g, ' ').trim().replace(/^\+\s*/, '').replace(/\s*[×x]\s*10\s*\^?\s*([+-]?\d+)/g, 'e$1');
    // Mixed number: "3 3/4"
    let m = /^(-?\d+)\s+(\d+)\s*\/\s*(\d+)/.exec(s);
    if (m) { const d = Number(m[3]); if (d) return (Number(m[1]) < 0 ? -1 : 1) * (Math.abs(Number(m[1])) + Number(m[2]) / d); }
    // Fraction: "5/7", "-3/4"
    m = /^(-?\d+)\s*\/\s*(\d+)/.exec(s);
    if (m) { const d = Number(m[2]); if (d) return Number(m[1]) / d; }
    // Standard-form unit answers such as "6 10^7" or "18.06 ×10²³" mean the
    // coefficient in units of 10^n, so read the leading coefficient first.
    const stdUnit = /^(-?\d+(?:\.\d+)?)\s*(?:×|x|\*)\s*10\s*(?:\^|²|³)/.exec(s);
    if (stdUnit) return Number(stdUnit[1]);
    // Round 19: LaTeX / symbolic numeric forms such as 3\sqrt{2}, \frac{5}{6}, 2^3.
    // Try these before the leading-number fallback, otherwise "3\sqrt{2}" would read as 3.
    if (MathAnswer && (/\\|√|π|÷|×/.test(s) || (/\^/.test(s) && !/\s/.test(s)))) {
      const mv = MathAnswer.numericValue(String(raw == null ? '' : raw));
      if (Number.isFinite(mv)) return mv;
    }
    // Decimal / integer, optional trailing unit or words
    m = /^(-?\d+(?:\.\d+)?(?:e[+-]?\d+)?)/.exec(s);
    if (m) return Number(m[1]);
    if (MathAnswer) {
      const v = MathAnswer.numericValue(String(raw == null ? '' : raw));
      if (Number.isFinite(v)) return v;
      const worded = String(raw == null ? '' : raw).match(/-?\d+(?:\.\d+)?[^.;,]*$/);
      if (worded) { const v2 = MathAnswer.numericValue(worded[0]); if (Number.isFinite(v2)) return v2; }
    }
    return null;
  }
  function displayAnswer(q) {
    if (q.type === 'choice') return (q.options || [])[q.answer] != null ? String(q.options[q.answer]) : '';
    if (q.type === 'numeric') {
      const base = (q.display != null && String(q.display).trim()) ? String(q.display).trim() : String(q.answer);
      return q.unit && base.slice(-String(q.unit).length).toLowerCase() !== String(q.unit).toLowerCase() ? base + ' ' + q.unit : base;
    }
    if (q.type === 'typed') return (q.accept && q.accept[0]) || String(q.answer || '');
    if (q.type === 'written') return q.model || '';
    return '';
  }

  // Mark scheme for any question type, used by the whiteboard and by tests.
  function markSchemeFor(raw) {
    const q = normalizeQuestion(raw);
    const marks = Number(q.marks) > 0 ? Math.round(Number(q.marks)) : 1;
    if (q.type === 'choice') return [{ label: 'Correct option: ' + displayAnswer(q), marks: marks, expected: displayAnswer(q) }];
    if (q.type === 'typed') return [{ label: 'Correct answer: ' + displayAnswer(q), marks: marks, accept: q.accept.slice() }];
    if (q.type === 'numeric') {
      const value = q.display || String(q.answer);
      if (q.unit && marks >= 2) {
        return [
          { label: 'Correct value (' + value + ')', marks: 1 },
          { label: 'Correct unit (' + q.unit + ')', marks: 1 }
        ];
      }
      return [{ label: 'Correct value (' + value + ')' + (q.unit ? ' with unit ' + q.unit : ''), marks: marks }];
    }
    const kp = q.keyPoints || [];
    if (kp.length) return kp.map(function (k) { return { label: k.label, marks: k.marks || 1, accept: k.any.slice() }; });
    return [{ label: 'Correct answer', marks: marks, expected: q.model }];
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
        const point = { label: label, any: any };
        if (Number(k.marks) > 0) point.marks = Math.max(1, Math.round(Number(k.marks)));
        if (k.reteach) point.reteach = str(k.reteach, 300);
        if (k.hint) point.hint = str(k.hint, 300);
        return point;
      }).filter(Boolean).slice(0, 8);
      out.keyPoints = kp;
      const min = Math.round(Number(q.minPoints));
      out.minPoints = Number.isFinite(min) && min > 0 ? Math.min(min, kp.length || 1) : Math.max(1, Math.ceil((kp.length || 1) * 0.6));
      out.model = str(q.model, 3000) || (kp.length ? kp.map(function (k) { return k.label; }).join('; ') : '');
      if (q.requiresReasoning === true) out.requiresReasoning = true;
      if (Number(q.logicMinWords) > 0) out.logicMinWords = Math.min(100, Math.round(Number(q.logicMinWords)));
    }
    if (!out.why) out.why = out.type === 'written' ? 'Your answer covered the key points in the mark scheme.' : 'That matches the answer worked out in the lesson.';
    if (!out.reteach) out.reteach = 'Let us try that a different way. Go back to the worked example and take it one step at a time.';
    if (!out.display) out.display = displayAnswer(out);
    out.hard = q.hard === true;
    if (Number(q.marks) > 0) out.marks = Math.max(1, Math.round(Number(q.marks)));
    if (q.misconceptionId) out.misconceptionId = str(q.misconceptionId, 80);
    if (q.masteryKey) out.masteryKey = str(q.masteryKey, 80);
    if (q.listening && typeof q.listening === 'object') { try { out.listening = clone(q.listening); } catch (e) {} }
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
      exampleReveal: Array.isArray(s.worked) ? s.worked : (Array.isArray(s.exampleReveal) ? s.exampleReveal : null),
      hard: s.hard === true, practice: s.practice === true
    };
    return step;
  }

  // Round 4: every lesson is a full session (12 questions, or 20 for a vocabulary/grammar drill).
  const MIN_NORMAL_QUESTIONS = 12;
  const MIN_DRILL_QUESTIONS = 20;
  const MASTERY_OVERALL = 0.8;
  const MASTERY_STREAK = 3;
  const MASTERY_CORRECT_NEEDED = 20;
  function isDrillLesson(l) {
    if (!l) return false;
    if (l.drill === true) return true;
    if (Number(l.minQuestions) >= MIN_DRILL_QUESTIONS) return true;
    var sub = String(l.subject || '').toLowerCase(), cat = String(l.category || '').toLowerCase();
    if (sub === 'spanish' || sub === 'french' || cat === 'spanish' || cat === 'french') return true;
    var hay = String(l.title || '') + ' ' + String(l.topicKey || '');
    return /\b(vocabulary|vocab|grammar|drill|conjugation|subjunctive|preterite|imperfect)\b/i.test(hay);
  }
  function minQuestionsFor(l) {
    var n = Math.round(Number(l && l.minQuestions));
    if (Number.isFinite(n) && n >= MIN_NORMAL_QUESTIONS) return Math.min(40, n);
    return isDrillLesson(l) ? MIN_DRILL_QUESTIONS : MIN_NORMAL_QUESTIONS;
  }
  function smallRng(seed) {
    var h = 2166136261;
    var s = String(seed || 'practice');
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    var x = h >>> 0;
    return function () { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; };
  }
  function shuffled(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var tmp = a[i]; a[i] = a[j]; a[j] = tmp; }
    return a;
  }
  function normAns(v) { return normalizeText(v).replace(/[^a-z0-9]+/g, ' ').trim(); }
  function allQuestionTexts(allQs) {
    var out = [];
    (allQs || []).forEach(function (q) { if (!q) return; var t = displayAnswer(q); if (t && !out.some(function (x) { return normAns(x) === normAns(t); })) out.push(t); });
    return out;
  }
  var QUESTION_TAG_RE = /^(?:Fresh question on the same skill(?:\s*·\s*Final check)?\s*:\s*|New (?:final )?question \d+(?: on the point you missed)?\s*:\s*|Practice:\s*)/;
  function cleanPromptBase(prompt) {
    var s = String(prompt == null ? '' : prompt);
    for (var guard = 0; guard < 12; guard++) {
      var next = s.replace(QUESTION_TAG_RE, '');
      if (next === s) break;
      s = next;
    }
    return s;
  }
  function choiceFrom(q, allQs, rng, prefix) {
    var prompt = (prefix || '') + cleanPromptBase(q.prompt);
    if (q.type === 'choice') {
      var opts = shuffled((q.options || []).slice(), rng);
      var correctOpt = displayAnswer(q);
      var ans = opts.findIndex(function (o) { return normAns(o) === normAns(correctOpt); });
      if (ans < 0) { opts = (q.options || []).slice(); ans = q.answer; }
      return normalizeQuestion({ type: 'choice', prompt: prompt, options: opts, answer: ans, why: q.why, reteach: q.reteach, hint: q.hint, hard: q.hard }, 'Practice');
    }
    var correct = q.type === 'numeric' ? String(q.display && String(q.display).trim() ? q.display : q.answer) + (q.unit ? ' ' + q.unit : '') : displayAnswer(q);
    var optsList = [correct];
    var add = function (v) { v = String(v); if (!v) return; if (normAns(v) === normAns(correct)) return; if (optsList.some(function (x) { return normAns(x) === normAns(v); })) return; optsList.push(v); };
    if (q.type === 'numeric') {
      var a = Number(q.answer);
      var tols = Math.max(Number(q.tolerance) || 0, 0.000001);
      var vals = [a * 2, a / 2, a + 1, a - 1, a * 10, a - 10, a + 0.5, a - 0.5, 0, 1];
      var rngVals = shuffled(vals, rng);
      for (var i = 0; i < rngVals.length && optsList.length < 4; i++) {
        var v = rngVals[i];
        if (!Number.isFinite(v)) continue;
        if (Math.abs(v - a) <= tols) continue;
        var rounded = Math.round(v * 1000) / 1000;
        add(rounded + (q.unit ? ' ' + q.unit : ''));
      }
    } else {
      var others = shuffled(allQuestionTexts(allQs).filter(function (t) { return normAns(t) !== normAns(correct); }), rng);
      others.forEach(function (t) { if (optsList.length < 4) add(t); });
    }
    if (optsList.length < 2) add('None of these');
    var optShuffled = shuffled(optsList, rng);
    var idx = optShuffled.findIndex(function (o) { return normAns(o) === normAns(correct); });
    return normalizeQuestion({ type: 'choice', prompt: prompt, options: optShuffled, answer: idx < 0 ? 0 : idx, why: q.why || 'Look again at the worked example.', reteach: q.reteach || 'Go back to the worked example and take it one step at a time.', hint: q.hint || '', hard: q.hard }, 'Practice');
  }
  function typedFrom(q, rng, prefix) {
    if (q.type === 'written') return typedKeyFromWritten(q, prefix);
    var accept = [];
    if (q.type === 'choice') accept = [displayAnswer(q)];
    else if (q.type === 'numeric') { accept = [String(q.answer)]; var withUnit = displayAnswer(q); if (withUnit) accept.push(withUnit); }
    else accept = (q.accept || []).slice();
    accept = accept.filter(Boolean);
    if (!accept.length) accept = [displayAnswer(q) || 'answer'];
    return normalizeQuestion({ type: 'typed', prompt: (prefix || '') + cleanPromptBase(q.prompt), accept: accept, why: q.why, reteach: q.reteach, hint: q.hint || '', hard: q.hard }, 'Practice');
  }
  function typedKeyFromWritten(q, prefix) {
    var any = [];
    (q.keyPoints || []).forEach(function (k) { (k.any || []).forEach(function (a) { if (a && String(a).length <= 70 && !any.some(function (x) { return normAns(x) === normAns(a); })) any.push(String(a)); }); });
    if (!any.length) return normalizeQuestion({ type: 'written', prompt: (prefix || 'Practice: ') + cleanPromptBase(q.prompt), keyPoints: clone(q.keyPoints || []), minPoints: q.minPoints, model: q.model, why: q.why, reteach: q.reteach, hint: q.hint, hard: q.hard }, 'Practice');
    return normalizeQuestion({ type: 'typed', prompt: (prefix || '') + 'Write one key word or phrase for: ' + cleanPromptBase(q.prompt), accept: any.slice(0, 16), why: q.why || 'That is a key point in the mark scheme.', reteach: q.reteach || 'Look at the worked example and name one key term.', hint: q.hint || 'One key term is enough.', hard: q.hard }, 'Practice');
  }
  function rewordWritten(q, prefix) {
    return normalizeQuestion({ type: 'written', prompt: (prefix || 'Practice: ') + cleanPromptBase(q.prompt), keyPoints: clone(q.keyPoints || []), minPoints: q.minPoints, model: q.model, why: q.why, reteach: q.reteach, hint: q.hint, hard: q.hard }, 'Practice');
  }
  function practiceQuestionFor(srcQ, allQs, rng, index) {
    var prefix = index >= (allQs || []).length ? 'Practice: ' : '';
    var alt = index % 2 === 0;
    if (alt) {
      if (srcQ.type === 'written') return typedKeyFromWritten(srcQ, prefix);
      if (srcQ.type === 'choice') return typedFrom(srcQ, rng, prefix);
      return choiceFrom(srcQ, allQs, rng, prefix);
    }
    if (srcQ.type === 'choice') return choiceFrom(srcQ, allQs, rng, prefix);
    if (srcQ.type === 'written') return rewordWritten(srcQ, prefix);
    return normalizeQuestion(Object.assign({}, clone(srcQ), { prompt: prefix + srcQ.prompt }), 'Practice');
  }
  function markHardTail(steps, finalCheck) {
    if (finalCheck) { finalCheck.hard = true; }
    for (var i = Math.max(0, steps.length - 2); i < steps.length; i++) {
      steps[i].hard = true;
      if (steps[i].question) steps[i].question.hard = true;
    }
  }
  function practiceExampleFor(srcStep, srcQ) {
    if (!srcStep || !srcStep.example) return '';
    var lead = 'Follow these steps, then finish the last line yourself.\n';
    if (Teaching) {
      try {
        var faded = Teaching.buildFaded(srcStep, srcQ);
            if (faded && Array.isArray(faded.steps) && faded.steps.length) {
          var pSteps = faded.steps.slice();
          var pLast = String(faded.lastLine || '').trim();
          if (pLast && !pSteps.some(function (x) { return /\?\s*[.!?]?\s*$/.test(String(x)); })) {
            var pHidden = hideAnswerInText(pLast, srcQ) || maskAnswerInSentence(pLast, srcQ);
            if (pHidden && pHidden !== pLast) pSteps.push(pHidden.split(/\n+/)[0]);
          }
          return lead + pSteps.join('\n');
        }
      } catch (e) {}
    }
    return lead + fadeShownAnswer(srcStep.example, srcQ);
  }
  function expandLessonSteps(meta, steps, finalCheck, target) {
    meta = meta || {};
    var out = steps.slice();
    var needed = Math.max(0, target - 1 - out.length);
    if (needed > 0) {
      var sourceSteps = steps.slice();
      var sourceQs = sourceSteps.map(function (st) { return st.question; }).concat([finalCheck]);
      var rng = smallRng((meta.id || meta.title || 'lesson') + '|' + target);
      var madeTypes = {};
      sourceQs.forEach(function (q) { if (q) madeTypes[q.type] = true; });
      var extraIndex = 0, guard = 0;
      while (out.length < target - 1 && guard++ < 120) {
        var srcStep = sourceSteps[extraIndex % sourceSteps.length] || { title: meta.title || 'Practice', teach: meta.summary || 'Practise the key idea from the worked example.', example: '', question: finalCheck };
        var srcQ = srcStep.question || finalCheck;
        var pfx = meta.practicePrefix || (extraIndex >= sourceQs.length ? 'Practice: ' : '');
        var q = practiceQuestionFor(srcQ, sourceQs, rng, extraIndex);
        if (Object.keys(madeTypes).length < 2) {
          // Force a different type early so every session is mixed.
          if (!madeTypes.choice && srcQ.type !== 'written') q = choiceFrom(srcQ, sourceQs, rng, pfx);
          else if (!madeTypes.choice && srcQ.type === 'written') q = typedKeyFromWritten(srcQ, pfx);
          else if (!madeTypes.typed) q = typedFrom(srcQ, rng, pfx);
        }
        if (q && meta.practicePrefix) {
          var pp = /\s$/.test(meta.practicePrefix) ? meta.practicePrefix : meta.practicePrefix + ' ';
          q.prompt = pp + String(q.prompt || '').replace(/^Practice:\s*/, '');
        }
        madeTypes[q.type] = true;
        var baseTitle = srcStep.title || 'key idea';
        var lead = meta.practicePrefix ? 'This is an OnTask exam-style practice question generated from the sourced item, not a real past-paper question. ' : (extraIndex < sourceSteps.length ? 'Apply this idea to a new problem. ' : 'This is a fresh practice question on the same idea. ');
        out.push({
          title: 'Practice: ' + baseTitle,
          teach: lead + (srcStep.teach || 'Use the worked example to answer.'),
          example: practiceExampleFor(srcStep, srcQ),
          question: q,
          analogy: '', formal: '', faded: null, flow: null, exampleReveal: null,
          hard: false, practice: true
        });
        extraIndex += 1;
      }
    }
    markHardTail(out, finalCheck);
    return { steps: out, finalCheck: finalCheck };
  }
  function effectiveSteps(lesson, session) {
    var base = (session && Array.isArray(session.deckBaseSteps)) ? session.deckBaseSteps : (lesson && lesson.steps ? lesson.steps : []);
    return base.concat((session && session.extraSteps) || []);
  }
  function finalQuestionFor(lesson, session) {
    return (session && session.finalQuestion) || (lesson && lesson.finalCheck) || null;
  }
  function targetQuestionsFor(lesson) {
    var n = Math.round(Number(lesson && lesson.minQuestions));
    if (Number.isFinite(n) && n > MASTERY_CORRECT_NEEDED) return Math.min(40, n);
    return MASTERY_CORRECT_NEEDED;
  }
  function ensureMasteryState(session) {
    if (!session) return;
    if (!Array.isArray(session.masteryQueue)) session.masteryQueue = [];
    if (!Array.isArray(session.masteryCreditedKeys)) session.masteryCreditedKeys = [];
    if (!Number.isFinite(Number(session.masteryCredited))) session.masteryCredited = 0;
  }
  function queueMissedQuestion(session, key, question, isFinal, stepIndex) {
    ensureMasteryState(session);
    var existing = session.masteryQueue.find(function (x) { return x && x.key === key; });
    if (existing) { existing.rights = 0; existing.needs = 2; existing.question = question ? clone(question) : existing.question; return existing; }
    var entry = { key: key, rights: 0, needs: 2, question: question ? clone(question) : null, final: !!isFinal, stepIndex: isFinal ? -1 : stepIndex, cycle: session.cycle || 0, at: Date.now() };
    session.masteryQueue.push(entry);
    return entry;
  }
  function creditMasteryCorrect(session, key, sourceKey) {
    ensureMasteryState(session);
    var queued = session.masteryQueue.find(function (x) { return x && x.key === key; }) ||
      (sourceKey ? session.masteryQueue.find(function (x) { return x && x.key === sourceKey; }) : null);
    if (queued) {
      var targetKey = queued.key;
      queued.rights = Math.min(queued.needs || 2, (queued.rights || 0) + 1);
      if (queued.rights >= (queued.needs || 2)) {
        session.masteryQueue = session.masteryQueue.filter(function (x) { return !x || x.key !== targetKey; });
        if (session.masteryCreditedKeys.indexOf(targetKey) < 0) { session.masteryCreditedKeys.push(targetKey); session.masteryCredited += 1; }
      }
      return { queued: true, charged: false, rights: queued.rights, key: targetKey };
    }
    var targetKey = sourceKey || key;
    var creditKey = (sourceKey && session.masteryCreditedKeys.indexOf(sourceKey) >= 0) ? key : targetKey;
    if (session.masteryCreditedKeys.indexOf(creditKey) < 0) {
      session.masteryCreditedKeys.push(creditKey);
      session.masteryCredited += 1;
      return { queued: false, charged: true, rights: 0, key: creditKey };
    }
    return { queued: false, charged: false, rights: 0, key: creditKey };
  }
  function masteryStatus(session, lesson) {
    ensureMasteryState(session);
    var log = (session && session.questionLog) || [];
    var total = log.length;
    var correct = log.filter(function (x) { return x.correct; }).length;
    var recent = log.slice(-MASTERY_STREAK);
    var last3 = recent.length === MASTERY_STREAK && recent.every(function (x) { return x.correct; });
    var overall = total ? correct / total : 0;
    var credited = Math.max(0, Math.round(Number(session && session.masteryCredited) || 0));
    var pending = (session && session.masteryQueue ? session.masteryQueue : []).filter(function (x) { return x && (x.rights || 0) < (x.needs || 2); }).length;
    return {
      total: total, correct: correct, credited: credited, needCorrect: MASTERY_CORRECT_NEEDED, queuePending: pending,
      queue: clone(session && session.masteryQueue ? session.masteryQueue : []),
      percent: Math.round(overall * 100), overall: Math.round(overall * 1000) / 1000,
      needPercent: 80, last3Correct: last3, streakNeed: MASTERY_STREAK, targetQuestions: MASTERY_CORRECT_NEEDED,
      met: credited >= MASTERY_CORRECT_NEEDED && pending === 0
    };
  }
  function recordQuestionOutcome(session, key, correct, question, missedPoints, isFinal, stepIndex) {
    if (!session.questionLog) session.questionLog = [];
    if (session.questionLog.some(function (x) { return x.key === key; })) return;
    session.questionLog.push({
      key: key, correct: !!correct, type: question ? question.type : '', prompt: question ? question.prompt : '',
      expected: question ? displayAnswer(question) : '', missedPoints: (missedPoints || []).map(function (x) { return String(x); }),
      final: !!isFinal, stepIndex: isFinal ? -1 : stepIndex, question: question ? clone(question) : null
    });
  }
  function extensionQuestion(srcQ, allQs, rng, isFinal, cycle, index) {
    var q;
    var tag = isFinal ? 'New final question ' + ((cycle || 0) + 1) : 'New question ' + ((index || 0) + 1);
    var lead = tag + ' on the point you missed: ';
    if (srcQ.type === 'written') {
      if (isFinal) q = normalizeQuestion({ type: 'written', prompt: lead + cleanPromptBase(srcQ.prompt), keyPoints: clone(srcQ.keyPoints || []), minPoints: srcQ.minPoints, model: srcQ.model, why: srcQ.why, reteach: srcQ.reteach, hint: srcQ.hint, hard: true }, 'Extension');
      else if ((index || 0) === 0) q = rewordWritten(srcQ, lead);
      else q = typedKeyFromWritten(srcQ, lead);
    } else if (srcQ.type === 'choice') {
      q = isFinal ? choiceFrom(srcQ, allQs, rng, tag + ': ') : (index === 0 ? typedFrom(srcQ, rng, tag + ': ') : choiceFrom(srcQ, allQs, rng, tag + ': '));
    } else {
      q = isFinal ? choiceFrom(srcQ, allQs, rng, tag + ': ') : (index === 0 ? choiceFrom(srcQ, allQs, rng, tag + ': ') : typedFrom(srcQ, rng, tag + ': '));
    }
    q.hard = !!isFinal;
    return q;
  }
  function buildMasteryExtension(lesson, session) {
    ensureMasteryState(session);
    var steps = effectiveSteps(lesson, session);
    var allQs = steps.map(function (st) { return st.question; }).concat([finalQuestionFor(lesson, session)]);
    var log = session.questionLog || [];
    var sources = session.masteryQueue.slice().reverse().map(function (q) {
      var qq = q.question || null;
      if (!qq) { var le = log.find(function (e) { return e.key === q.key && e.question; }); qq = le ? le.question : null; }
      return { key: q.key, question: qq || finalQuestionFor(lesson, session) || allQs[allQs.length - 1] };
    });
    if (!sources.length) {
      var missed = log.filter(function (x) { return !x.correct; }).slice().reverse();
      missed.forEach(function (e) { if (e.question && !sources.some(function (x) { return x.question && x.question.prompt === e.question.prompt; })) sources.push({ key: e.key || ('step-' + (e.stepIndex || 0)), question: e.question }); });
    }
    if (!sources.length) { var lastQ = finalQuestionFor(lesson, session) || allQs[allQs.length - 1]; if (lastQ) sources.push({ key: 'final-' + (session.cycle || 0), question: lastQ }); }
    var rng = smallRng(lesson.id + '|mastery|' + ((session.cycle || 0) + 1));
    var newSteps = [];
    for (var i = 0; i < 2; i++) {
      var source = sources[i % sources.length];
      var srcQ = source.question;
      var cleanSrcPrompt = cleanPromptBase(srcQ.prompt);
      var srcStep = steps.find(function (st) { return st.question && cleanPromptBase(st.question.prompt) === cleanSrcPrompt; }) || steps[steps.length - 1] || { title: lesson.title, teach: 'Read the key idea again, then try a new question on the point you missed.', example: '' };
      var nq = extensionQuestion(srcQ, allQs, rng, false, session.cycle || 0, i);
      nq.masteryKey = source.key;
      newSteps.push({
        title: 'New question on your missed point: ' + (srcStep.title || 'key idea'),
        teach: 'You missed a question on this point. Read this again before the new question. ' + String(srcStep.teach || '').replace(/^You missed a question on this point\. Read this again before the new question\.\s*/, '').slice(0, 1600),
        example: srcStep.example || '',
        question: nq, analogy: '', formal: '', faded: null, flow: null, exampleReveal: null, hard: false, practice: true, masteryExtra: true
      });
    }
    var finalSrc = sources[0];
    var newFinal = extensionQuestion(finalSrc.question, allQs, rng, true, session.cycle || 0, 0);
    newFinal.masteryKey = finalSrc.key;
    markHardTail(newSteps, newFinal);
    return { steps: newSteps, finalQuestion: newFinal };
  }

  function retryPathStepsFor(outQ, origQ, step) {
    var q = outQ || origQ || {};
    var lines = [];
    if (step && step.example && !/https?:\/\//.test(String(step.example)) && Teaching) {
      try {
        var faded = Teaching.buildFaded(step, step.question || origQ || q);
        var accept = (faded && Array.isArray(faded.accept) ? faded.accept : []).map(String);
        var origAns = String(displayAnswer(origQ || q) || '');
        if (accept.length && faded.steps && faded.steps.length && normAns(accept[0]) !== normAns(origAns)) {
          faded.steps.slice(0, 5).forEach(function (x) { lines.push(String(x)); });
        }
      } catch (e) {}
    }
    if (!lines.length) {
      var sources = [origQ && origQ.reteach, outQ && outQ.reteach, origQ && origQ.hint, outQ && outQ.hint];
      sources.forEach(function (src) {
        if (lines.length >= 2) return;
        var sents = splitSentencesText(String(src || '').replace(/^Key idea:\s*/i, ''));
        sents.forEach(function (s) {
          if (lines.length >= 2) return;
          if (s.length <= 12 || /^the correct answer is\b/i.test(s) || /^another way to see it\b/i.test(s) || /^follow the worked example\b/i.test(s) || /^hint:\s*look at the key\b/i.test(s)) return;
          var masked = hidePhraseInText(s, origQ || q) || maskAnswerInSentence(s, origQ || q);
          masked = String(masked || '').replace(/\s+/g, ' ').trim();
          if (masked.replace(/[_\s?.!,;:]/g, '').length < 8) return;
          if (lines.some(function (x) { return answerPhraseNorm(x) === answerPhraseNorm(masked); })) return;
          lines.push(masked);
        });
      });
    }
    if (!lines.length && step && step.teach) {
      var best = bestSharedSentences(step.teach, String(q.prompt || '') + ' ' + String((origQ && origQ.why) || ''), 1)[0];
      if (best) {
        var maskedT = hidePhraseInText(best, origQ || q) || maskAnswerInSentence(best, origQ || q);
        if (String(maskedT || '').replace(/[_\s?.!,;:]/g, '').length >= 8) lines.push(maskedT);
      }
    }
    lines = lines.slice(0, 3);
    var lastLine = (q.type === 'choice') ? 'Choose the option that fits this reasoning: ?' : (q.type === 'numeric' ? 'Work out the value and finish the last step: ?' : 'Now finish the last step: ?');
    if (!lines.length || !/\?\s*$/.test(lines[lines.length - 1])) lines.push(lastLine);
    return lines;
  }
  function attachRetryPath(out, origQ, lesson, session, isFinal, sourceKey) {
    if (!out) return out;
    if (!out.masteryKey) out.masteryKey = sourceKey;
    var lastLine = (out.type === 'choice') ? 'Choose the option that fits this reasoning: ?' : (out.type === 'numeric' ? 'Work out the value and finish the last step: ?' : 'Now finish the last step: ?');
    if (Array.isArray(out.pathSteps) && out.pathSteps.length) {
      if (!/\?\s*$/.test(out.pathSteps[out.pathSteps.length - 1])) out.pathSteps.push(lastLine);
      return out;
    }
    var stepsForPath = effectiveSteps(lesson, session);
    var step = isFinal ? (stepsForPath[stepsForPath.length - 1] || null) : stepsForPath[session.stepIndex];
    var path = retryPathStepsFor(out, origQ, step);
    if (path && path.length) out.pathSteps = path;
    return out;
  }
  function freshRetryQuestion(q, diag, lesson, session, isFinal, sourceKey) {
    if (diag && diag.similar) {
      try { var sim = normalizeQuestion(diag.similar, q.prompt); return attachRetryPath(sim, q, lesson, session, isFinal, sourceKey); } catch (e) {}
    }
    var stepsForPath = effectiveSteps(lesson, session);
    // Round 37: typed and numeric retries no longer repeat the same question.
    // They ask the learner to complete the last step of the worked example,
    // with the earlier lines shown as a step-by-step path. The original
    // question is re-checked after the learner completes this fresh problem.
    if ((q.type === 'typed' || q.type === 'numeric') && Teaching) {
      var stForPath = isFinal
        ? { title: lesson.title, teach: '', example: stepsForPath.length ? stepsForPath[stepsForPath.length - 1].example : '', question: finalQuestionFor(lesson, session) }
        : stepsForPath[session.stepIndex];
      if (stForPath && stForPath.example && !/https?:\/\//.test(String(stForPath.example))) {
        try {
          var faded = Teaching.buildFaded(stForPath, stForPath.question || q);
          var fAccept = (faded && Array.isArray(faded.accept) ? faded.accept : []).map(String).filter(function (x) { return x && x !== 'answer' && x.length <= 60; });
          var origAns = String(displayAnswer(q) || '');
          if (fAccept.length && faded.steps && faded.steps.length && normAns(fAccept[0]) !== normAns(origAns)) {
            var pathQ = normalizeQuestion({
              type: 'typed', prompt: 'Try the same method on a worked example. Complete the last step.', accept: fAccept.slice(0, 8),
              why: faded.why || q.why || 'The last line follows the same method as the lines above.',
              reteach: faded.hint || q.reteach || 'Use the line above and repeat the same operation once more.',
              hint: faded.hint || q.hint || 'Look at the line above and do the same thing once more.'
            }, 'Practice');
            pathQ.masteryKey = sourceKey;
            pathQ.pathSteps = faded.steps.slice(0, 6);
            return attachRetryPath(pathQ, q, lesson, session, isFinal, sourceKey);
          }
        } catch (e) {}
      }
    }
    var steps = effectiveSteps(lesson, session);
    var allQs = steps.map(function (st) { return st.question; }).concat([finalQuestionFor(lesson, session)]);
    var rng = smallRng((lesson && lesson.id || 'lesson') + '|retry|' + sourceKey + '|' + ((session && session.tries) || 0) + '|' + ((session && session.cycle) || 0));
    var tag = 'Fresh question on the same skill';
    var out;
    if (q.type === 'written') {
      out = rewordWritten(q, tag + ': ');
    } else if (q.type === 'choice') {
      out = choiceFrom(q, allQs, rng, tag + ': ');
    } else {
      out = normalizeQuestion(Object.assign({}, clone(q), { prompt: tag + ': ' + cleanPromptBase(q.prompt), hard: q.hard === true }), cleanPromptBase(q.prompt));
    }
    return attachRetryPath(out || q, q, lesson, session, isFinal, sourceKey);
  }

  function courseBadge(l) {
    if (!l) return '';
    if (l.fsmqCourse || l.category === 'fsmq') return 'OCR FSMQ 6993';
    if (l.mathsCourse) return '4MA1 Higher';
    return '';
  }

  function improveQuestionReteach(step, q, fallbackTitle, lessonMeta) {
    if (!q) return;
    var reteach = String(q.reteach || '').trim();
    var teach = String((step && step.teach) || '').trim();
    var example = String((step && step.example) || '').trim();
    var cmp = function (v) { return String(v || '').toLowerCase().replace(/\s+/g, ' ').trim(); };
    var repeatedTeach = teach && reteach.length > 120 && cmp(reteach).indexOf(cmp(teach).slice(0, 60)) >= 0;
    // Round 37/38: a re-teach with nearly the same words as the first explanation is not a new explanation.
    var wordSet = function (v) { var o = {}; cmp(v).split(/[^a-z0-9]+/).filter(Boolean).forEach(function (w) { o[w] = 1; }); return o; };
    var overlap = function (a, b) { var wa = wordSet(a), wb = wordSet(b), ks = Object.keys(wa), hit = 0; ks.forEach(function (k) { if (wb[k]) hit += 1; }); return ks.length ? hit / ks.length : 0; };
    var nearCopy = false;
    if (teach && reteach && reteach.length > 80) {
      var wa = wordSet(teach), wb = wordSet(reteach);
      var keys = Object.keys(wa), hit = 0;
      keys.forEach(function (k) { if (wb[k]) hit += 1; });
      nearCopy = keys.length >= 6 && (hit / Math.max(keys.length, Object.keys(wb).length)) >= 0.75;
    }
    if (!nearCopy && teach && reteach) {
      var tSent = String(teach).split(/(?<=[.!?])\s+/), rLower = cmp(reteach);
      for (var si = 0; si < tSent.length; si++) {
        var ts = cmp(tSent[si]);
        if (ts.length >= 40 && rLower.indexOf(ts) >= 0) { nearCopy = true; break; }
      }
    }
    var keyWhyRepeats = false;
    if (teach && q.why && /^key idea:\s*/i.test(reteach)) {
      var rw = String(q.why).replace(/^key idea:\s*/i, '').replace(/^the correct answer is:\s*[^.]*\.\s*/i, '');
      keyWhyRepeats = rw.length > 20 && overlap(rw, teach) >= 0.6;
    }
    var generic = !reteach || nearCopy || keyWhyRepeats || isGenericReteach(reteach) || /^(start again with the worked example|read the explanation again|go back to the worked example|go back to the teaching|use the worked example|let us try that a different way)/i.test(reteach) || repeatedTeach;
    if (!generic) return;
    var parts = [];
    if (q.why) {
      var whyText = String(q.why).trim();
      var whyCore = whyText.replace(/^key idea:\s*/i, '').replace(/^the correct answer is:\s*[^.]*\.\s*/i, '');
      var whyInTeach = whyCore.length > 20 && overlap(whyCore, teach) >= 0.6;
      if (!whyInTeach) {
        // If the reason is just the whole first explanation again, keep only its
        // first sentence (the answer) so the re-teach is a fresh, short explanation.
        if (teach && whyText.length > 160 && cmp(whyText).indexOf(cmp(teach).slice(0, 50)) >= 0) {
          whyText = (whyText.split(/(?<=[.!?])\s+/)[0] || whyText).slice(0, 220);
        }
        parts.push('Key idea: ' + whyText);
      }
    }
    // Round 45: allow authored or subject-specific step guidance, but never a
    // generic formula-rearrangement template. The physics template was removed
    // from Teaching.autoAnalogy and is filtered here as a safety net.
    var alt = '';
    if (step && (step.analogy || step.formal)) alt = String(step.analogy || step.formal).trim();
    if (!alt && Teaching) {
      try {
        var styles = Teaching.buildStyles(step || {}, lessonMeta || {});
        alt = String((styles && (styles.analogy || styles.formal)) || '').trim();
      } catch (e) { alt = ''; }
    }
    if (alt && teach && alt.toLowerCase().replace(/\s+/g, ' ').indexOf(teach.toLowerCase().slice(0, 50)) >= 0) alt = '';
    if (alt && (alt.length < 40 || isGenericReteach(alt))) alt = '';
    if (!alt && q.why) {
      var shortWhy = String(q.why).trim();
      if (shortWhy.length > 180 || isGenericReteach(shortWhy)) shortWhy = '';
      if (shortWhy) alt = 'Use the idea for this question: ' + shortWhy;
    }
    if (alt) parts.push('Another way to see it: ' + alt);
    if (example) {
      var exLines = String(example).split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
      parts.push('Follow the worked example step by step' + (exLines.length > 1 ? ': ' + exLines[0] + ' ...' : '.') );
    } else if (teach) { var first = teach.split(/(?<=[.!?])\s+/)[0] || teach; parts.push('Read this step again: ' + first); }
    if (q.hint) {
      var hintText = String(q.hint).trim();
      var hintCore = hintText.replace(/^(?:Start from|Try this):\s*/i, '');
      var hintRepeats = teach && Object.keys(wordSet(hintCore)).length >= 5 && overlap(hintCore, teach) >= 0.6;
      if (!hintRepeats && !isGenericReteach(hintText)) parts.push('Hint: ' + hintText);
    }
    q.reteach = (parts.join(' ') || ('Re-read the step "' + ((step && step.title) || fallbackTitle || 'this step') + '" and follow its first line, then try a fresh question.')).slice(0, 3000);
  }

  function cleanLesson(raw, opts) {
    const o = opts || {};
    const l = raw || {};
    const proofTrack = l.proofTrack === true;
    const sourceOnly = l.sourceOnly === true;
    const maths = isMathsLesson(l);
    const courseMaths = l.mathsCourse === true;
    const fsmqCourse = l.category === 'fsmq';
    const noPadMaths = maths && (courseMaths || fsmqCourse);
    const proofBaseCount = (Array.isArray(l.steps) ? l.steps.length : 0) + 1;
    const baseSteps = (Array.isArray(l.steps) ? l.steps : []).map(normalizeStep).filter(function (s) { return s && s.question; }).slice(0, 40);
    if (l.track === 'imo' || l.track === 'icho' || l.track === 'bio' || l.track === 'bbo') {
      baseSteps.forEach(function (st) { if (st.question && st.question.type === 'written') st.question.requiresReasoning = true; });
    }
    const baseFinal = normalizeQuestion(l.finalCheck || l.finalQuestion || (baseSteps.length ? baseSteps[baseSteps.length - 1].question : null), 'final check');
    const targetQuestions = (proofTrack || sourceOnly) ? Math.max(1, Math.min(40, proofBaseCount)) : (noPadMaths ? Math.max(1, Math.min(40, baseSteps.length + 1)) : minQuestionsFor(l));
    const expanded = baseSteps.length
      ? ((proofTrack || sourceOnly || noPadMaths) ? { steps: baseSteps, finalCheck: baseFinal } : expandLessonSteps({ id: str(l.id, 80) || '', title: str(l.title, 160) || '', summary: str(l.summary, 600) || '', practicePrefix: str(l.practicePrefix, 140) || '' }, baseSteps, baseFinal, targetQuestions))
      : { steps: baseSteps, finalCheck: baseFinal };
    const steps = expanded.steps;
    const finalCheck = expanded.finalCheck;
    steps.forEach(function (st) { improveQuestionReteach(st, st.question, '', { subject: l.subject, category: l.category, track: l.track }); });
    improveQuestionReteach(steps[steps.length - 1] || { title: str(l.title, 160) || 'Final step' }, finalCheck, str(l.title, 160) || 'Final step', { subject: l.subject, category: l.category, track: l.track });
    // Round 38: repeated course pages get a step-specific explanation and
    // example, so the shared concept paragraph is not the whole teaching and
    // examples are varied inside one lesson.
    var seenTeachKey = {};
    steps.forEach(function (st) {
      if (!st || !st.teach) return;
      var baseKey = teachCoreKey(st.teach);
      if (!baseKey) return;
      if (seenTeachKey[baseKey]) {
        st.teach = stepTeachFor(st.teach, st.question || {}, st);
      } else {
        seenTeachKey[baseKey] = true;
      }
    });
    // Round 37/38: every subject fades a worked example that gives away the
    // answer, varies repeated examples, and gives every question a concept cue.
    varyRepeatedExamples(steps);
    avoidExampleAnswerRepeats(steps, finalCheck, maths);
    varyRepeatedExamples(steps);
    steps.forEach(function (st) { autoHintFor(st.question, st.teach); });
    autoHintFor(finalCheck, (steps[steps.length - 1] || {}).teach || l.summary || '');
    // Re-check re-teach against the final explanation and hint, so a re-teach
    // never repeats the first explanation word for word.
    steps.forEach(function (st) { improveQuestionReteach(st, st.question, '', { subject: l.subject, category: l.category, track: l.track }); });
    improveQuestionReteach(steps[steps.length - 1] || { title: str(l.title, 160) || 'Final step' }, finalCheck, str(l.title, 160) || 'Final step', { subject: l.subject, category: l.category, track: l.track });
    if (maths) {
      for (let mi = Math.max(0, steps.length - 2); mi < steps.length; mi++) {
        steps[mi].hard = true;
        if (steps[mi].question) steps[mi].question.hard = true;
      }
      if (steps.length) { steps[steps.length - 1].hard = true; if (steps[steps.length - 1].question) steps[steps.length - 1].question.hard = true; }
    }
    const level = normLevel(l.level);
    const source = ['teacher', 'pack', 'generated', 'imported'].includes(l.source) ? l.source : (o.source || 'builtin');
    let keywords = (Array.isArray(l.keywords) ? l.keywords : String(l.keywords || '').split(/[,;\n]+/)).map(function (k) { return str(k, 80).toLowerCase(); }).filter(Boolean);
    keywords = Array.from(new Set(keywords)).slice(0, 24);
    const recapRaw = l.recap || {};
    let points = (Array.isArray(recapRaw.points) ? recapRaw.points : String(recapRaw.points || '').split(/\n+/)).map(function (p) { return str(p, 300); }).filter(Boolean).filter(function (p) { return !isJunkTeachPoint(p); }).slice(0, 8);
    if (points.length < 2) {
      // Round 37: keep recap and teach-back to real ideas, not spec codes or
      // filler. If a lesson only had filler recap lines, rebuild real recap
      // points from the first ideas in its first steps.
      var extraPoints = [];
      var addPoint = function (raw) {
        var s = cleanPointText(raw);
        if (!s || isJunkTeachPoint(s) || GENERIC_HINT_RE.test(s) || isLetterCountHint(s)) return;
        s = str((s.split(/(?<=[.!?])\s+/)[0] || s), 220);
        if (!s || extraPoints.some(function (x) { return x.toLowerCase() === s.toLowerCase(); })) return;
        extraPoints.push(s);
      };
      points.forEach(function (p) { addPoint(p); });
      steps.slice(0, 5).forEach(function (st) {
        var q = st.question || {};
        addPoint(q.why || '');
        addPoint(q.reteach || '');
        addPoint(st.teach || '');
      });
      if (extraPoints.length < 2 && steps[0] && steps[0].teach) {
        String(steps[0].teach).split(/(?<=[.!?])\s+/).forEach(function (sent) { if (extraPoints.length < 3) addPoint(sent); });
      }
      points = extraPoints.slice(0, 8);
    }
    const lesson = {
      id: str(l.id, 80) || uid('lesson'),
      title: str(l.title, 160) || 'Untitled lesson',
      subject: str(l.subject, 60) || 'General',
      category: str(l.category, 40) || 'custom',
      level: level,
      topicKey: str(l.topicKey, 120).toLowerCase() || str(l.title, 120).toLowerCase(),
      keywords: keywords,
      summary: str(l.summary, 600),
      estimatedMin: proofTrack ? Math.max(45, Math.min(120, Math.round(Number(l.estimatedMin) || 90))) : sourceOnly ? Math.max(20, Math.min(30, Math.round(Number(l.estimatedMin) || 20))) : Math.max(20, Math.min(30, Math.round(Number(l.estimatedMin) || (targetQuestions >= MIN_DRILL_QUESTIONS ? 30 : 20)))),
      minQuestions: targetQuestions,
      drill: (proofTrack || sourceOnly || noPadMaths) ? false : isDrillLesson(l),
      source: source,
      generator: str(l.generator, 80),
      accuracyNote: str(l.accuracyNote, 600),
      track: ['imo', 'icho', 'bio', 'bbo'].includes(String(l.track || '').toLowerCase()) ? String(l.track).toLowerCase() : '',
      proofTrack: proofTrack,
      sourceOnly: sourceOnly,
      proofBand: proofTrack ? str(l.proofBand, 10) : '',
      sourceNote: str(l.sourceNote, 700),
      sourceUrl: str(l.sourceUrl, 400),
      handoutSource: str(l.handoutSource, 300),
      practicePrefix: str(l.practicePrefix, 140),
      unit: str(l.unit, 60),
      unitTitle: str(l.unitTitle, 180),
      section: str(l.section, 60),
      sectionTitle: str(l.sectionTitle, 160),
      glossary: (Array.isArray(l.glossary) ? l.glossary : []).map(function (g) {
        if (typeof g === 'string') return { term: str(g, 80), definition: '' };
        return { term: str(g && g.term, 80), definition: str(g && g.definition, 400) };
      }).filter(function (g) { return g.term; }).slice(0, 30),
      steps: steps,
      recap: { points: points.length ? points : ['Remember the key idea from each step.'] },
      finalCheck: finalCheck,
      createdAt: Number(l.createdAt) || 0,
      updatedAt: Number(l.updatedAt) || 0
    };
    const specPoint = str(l.specPoint || l.spec || '', 80);
    if (specPoint) { lesson.specPoint = specPoint; lesson.spec = specPoint; }
    const specCodes = Array.isArray(l.specCodes) ? l.specCodes.map(function (c) { return str(c, 20).toUpperCase(); }).filter(function (c) { return /^[1-5]\.\d{1,2}B?$/.test(c) || /^3\.[1-8](\.\d){1,2}$/.test(c) || /^4E[AT]1\/\d{2}(-[A-C])?$/.test(c); }).slice(0, 12) : [];
    if (specCodes.length) lesson.specCodes = specCodes;
    const levelLabel = str(l.levelLabel || '', 80);
    if (levelLabel) lesson.levelLabel = levelLabel;
    const difficulty = ['Foundation', 'Core', 'Stretch'].includes(l.difficulty) ? l.difficulty : '';
    if (difficulty) { lesson.difficulty = difficulty; lesson.difficultyLabel = str(l.difficultyLabel || difficulty, 40); }
    if (typeof l.beyond === 'boolean') {
      lesson.beyond = l.beyond;
      lesson.beyondNote = str(l.beyondNote || '', 120);
    }
    if (typeof l.triple === 'boolean') {
      lesson.triple = l.triple;
      lesson.tripleLabel = str(l.tripleLabel || (l.triple ? 'Triple Award only (B)' : ''), 80);
    }
    if (typeof l.practical === 'boolean') {
      lesson.practical = l.practical;
      lesson.practicalLabel = str(l.practicalLabel || (l.practical ? 'Core practical' : ''), 80);
    }
    if (typeof l.rich === 'boolean') lesson.rich = l.rich;
    if (fsmqCourse) lesson.fsmqCourse = true;
    if (typeof l.mathsCourse === 'boolean' || courseMaths) {
      lesson.mathsCourse = courseMaths;
      if (lesson.mathsCourse) {
        lesson.examBoard = str(l.examBoard || '', 80);
        lesson.qualification = str(l.qualification || '', 120);
        lesson.mathsTier = str(l.mathsTier || '', 40);
        lesson.papersLabel = str(l.papersLabel || '', 80);
        lesson.higherOnly = l.higherOnly === true;
        lesson.higherOnlyLabel = str(l.higherOnlyLabel || (l.higherOnly ? 'Higher tier only' : ''), 60);
        lesson.misconception = str(l.misconception || '', 80);
      }
    }
    if (typeof l.csCourse === 'boolean') {
      lesson.csCourse = l.csCourse;
      if (l.csCourse) {
        lesson.csPaper = l.csPaper === 1 ? 1 : 2;
        lesson.schoolSubject = str(l.schoolSubject || 'AQA Computing 8525A', 80);
        lesson.examBoard = str(l.examBoard || 'AQA', 80);
        lesson.qualification = str(l.qualification || 'AQA GCSE Computer Science 8525', 120);
        lesson.papersLabel = str(l.papersLabel || ('Paper ' + lesson.csPaper), 80);
        lesson.misconception = str(l.misconception || '', 80);
      }
    }
    if (Array.isArray(l.neaMilestones) && l.neaMilestones.length) {
      lesson.neaMilestones = l.neaMilestones.map(function (m) {
        return {
          id: str(m && m.id, 80),
          stage: str(m && m.stage, 40),
          stageOrder: Number(m && m.stageOrder) || 0,
          title: str(m && m.title, 160),
          evidence: str(m && m.evidence, 300),
          doneWhen: Array.isArray(m && m.doneWhen) ? m.doneWhen.map(function (x) { return str(x, 300); }).filter(Boolean).slice(0, 6) : []
        };
      }).filter(function (m) { return m.stage && m.title && m.doneWhen.length; });
    }
    if (typeof l.dtCourse === 'boolean') {
      lesson.dtCourse = l.dtCourse;
      if (l.dtCourse) {
        lesson.dtPaper = l.dtPaper === 2 ? 2 : 1;
        lesson.dtSection = str(l.dtSection || '', 40);
        lesson.schoolSubject = str(l.schoolSubject || 'AQA Design and Technology 8552/8555', 100);
        lesson.examBoard = str(l.examBoard || 'AQA', 80);
        lesson.qualification = str(l.qualification || 'AQA GCSE Design and Technology 8552', 140);
        lesson.papersLabel = str(l.papersLabel || ('Paper ' + lesson.dtPaper + ' · 8552'), 80);
        lesson.misconception = str(l.misconception || '', 80);
      }
    }
    if (l.vocabDeck && typeof l.vocabDeck === 'object' && Array.isArray(l.vocabDeck.terms) && VocabDeck) {
      var cleanedDeck = VocabDeck.normalizeDeck(l.vocabDeck);
      if (cleanedDeck && cleanedDeck.terms.length) {
        lesson.vocabDeck = cleanedDeck;
        lesson.vocabCourse = true;
        lesson.quizletId = str(l.quizletId || cleanedDeck.quizletId, 40);
        lesson.quizletUrl = str(l.quizletUrl || cleanedDeck.quizletUrl, 200);
        lesson.deckTitle = str(l.deckTitle || cleanedDeck.title, 200);
        lesson.deckTermCount = cleanedDeck.terms.length;
        lesson.deckShortTitle = str(l.deckShortTitle || cleanedDeck.shortTitle, 120);
        lesson.deckSection = str(l.deckSection || cleanedDeck.section, 40);
      }
    }
    if (typeof l.paper === 'number' && l.paper >= 1 && l.paper <= 3) {
      lesson.paper = l.paper;
      lesson.paperLabel = str(l.paperLabel || ('Paper ' + l.paper), 40);
      lesson.paperTitle = str(l.paperTitle || '', 120);
    }
    if (typeof l.caseStudy === 'boolean') {
      lesson.caseStudy = l.caseStudy;
      lesson.caseStudyName = str(l.caseStudyName || '', 120);
      lesson.caseStudyLabel = str(l.caseStudyLabel || (l.caseStudy && l.caseStudyName ? 'Case study: ' + l.caseStudyName : ''), 160);
    }
    if (typeof l.skills === 'boolean') {
      lesson.skills = l.skills;
      lesson.skillsLabel = str(l.skillsLabel || (l.skills ? 'Geographical skills' : ''), 60);
    }
    if (l.englishSubject === 'Language' || l.englishSubject === 'Literature') {
      lesson.englishSubject = l.englishSubject;
      lesson.englishSubjectLabel = str(l.englishSubjectLabel || l.englishSubject, 40);
    }
    if (typeof l.trial === 'boolean') {
      lesson.trial = l.trial;
      lesson.examWindow = str(l.examWindow || (l.trial ? 'January trial' : 'Summer exams'), 80);
      lesson.trialLabel = str(l.trialLabel || (l.trial ? 'January trial list' : 'Summer exams (not in January trial)'), 120);
      lesson.trialNote = str(l.trialNote || '', 300);
    }
    if (l.tier === 'Core' || l.tier === 'Extension') {
      lesson.tier = l.tier;
      lesson.tierLabel = str(l.tierLabel || (l.tier === 'Extension' ? 'Extension (bold)' : 'Core (non-bold)'), 80);
      lesson.core = l.tier === 'Core';
      lesson.extension = l.tier === 'Extension';
      lesson.bold = l.tier === 'Extension';
    } else if (typeof l.core === 'boolean' || typeof l.bold === 'boolean') {
      lesson.core = !!l.core;
      lesson.bold = !!l.bold;
      lesson.extension = !!l.bold;
      lesson.tier = l.bold ? 'Extension' : 'Core';
      lesson.tierLabel = str(l.tierLabel || (l.bold ? 'Extension (bold)' : 'Core (non-bold)'), 80);
    }
    // Round 18: every lesson has a teach-back check at the end. Lessons without
    // their own teach-back points use their recap points (or glossary/title).
    let teachBack = Array.isArray(l.teachBack) ? l.teachBack.map(function (x) {
      if (!x) return null;
      if (typeof x === 'string') return cleanPointText(x);
      var rawLabel = String(x.label || x[0] || '').trim();
      var cleaned = cleanPointText(rawLabel);
      if (!cleaned) return null;
      if (Array.isArray(x)) { var arr = x.slice(); arr[0] = cleaned; return arr; }
      var obj = Object.assign({}, x, { label: cleaned });
      return obj;
    }).filter(function (x) {
      if (!x) return false;
      var label = typeof x === 'string' ? x : String(x.label || x[0] || '');
      return !!label.trim() && !isJunkTeachPoint(label);
    }).slice(0, 5) : [];
    if (!teachBack.length) {
      const rp = lesson.recap && Array.isArray(lesson.recap.points) ? lesson.recap.points.map(cleanPointText).filter(function (p) { return p && String(p).trim() && !isJunkTeachPoint(p); }).slice(0, 4) : [];
      if (rp.length) teachBack = rp.map(function (p) { return String(p); });
      else {
        const gl = Array.isArray(lesson.glossary) ? lesson.glossary.slice(0, 3) : [];
        teachBack = gl.length ? gl.map(function (g) { return String(g.term || '') + ' means ' + String(g.definition || g.meaning || ''); }) : [String(lesson.title || 'the main idea')];
      }
    }
    lesson.teachBack = teachBack;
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

  function pastPaperCount(lesson, session) {
    if (lesson && lesson.vocabDeck) return 0;
    if (!PastPapers) return 0;
    if (session && session.pastPaper && Number.isFinite(Number(session.pastPaper.total)) && Number(session.pastPaper.total) > 0) return Number(session.pastPaper.total);
    try { return PastPapers.questionsForLesson(lesson).length; } catch (e) { return 0; }
  }
  function baseTotalSteps(lesson, session) {
    // Each mastery cycle adds two new questions plus a new final check.
    var baseSteps = (session && Array.isArray(session.deckBaseSteps)) ? session.deckBaseSteps : (lesson && lesson.steps ? lesson.steps : []);
    return (baseSteps.length + 1) + 3 * ((session && session.cycle) || 0);
  }
  function totalSteps(lesson, session) {
    // Lesson questions only. Past paper questions are additional steps shown in the
    // progress path after these, but they do not change the mastery question total.
    return baseTotalSteps(lesson, session);
  }
  function pathProgress(lesson, session) {
    const base = baseTotalSteps(lesson, session);
    const ppN = pastPaperCount(lesson, session);
    const pathTotal = base + ppN;
    let pathNumber;
    if (session.stage === 'pastpaper') {
      const idx = Math.max(0, Math.min(Math.max(0, ppN - 1), Math.round(Number(session.pastPaper && session.pastPaper.index) || 0)));
      pathNumber = base + idx + 1;
    } else if (session.stage === 'done') {
      pathNumber = pathTotal;
    } else {
      pathNumber = Math.min(pathTotal, currentStepNumber(session, lesson));
    }
    return { pathNumber: Math.max(1, Math.min(pathTotal, pathNumber)), pathTotal: pathTotal, pathStart: base };
  }
  function ensurePastPaper(session, lesson) {
    if (!session.pastPaper || typeof session.pastPaper !== 'object') session.pastPaper = { index: 0, results: [], attempts: 0, done: false, total: 0 };
    const pp = session.pastPaper;
    if (!Array.isArray(pp.results)) pp.results = [];
    const questions = (lesson && lesson.vocabDeck) ? [] : (PastPapers ? PastPapers.questionsForLesson(lesson) : []);
    pp.total = questions.length;
    pp.index = Math.max(0, Math.min(Math.max(0, questions.length - 1), Math.round(Number(pp.index) || 0)));
    return { state: pp, questions: questions, index: pp.index, question: questions[pp.index] || null };
  }
  function currentStepNumber(session, lesson) {
    const total = totalSteps(lesson, session);
    if (session.stage === 'final' || session.stage === 'finalFeedback' || session.stage === 'done' || session.stage === 'recap' || session.stage === 'pastpaper') return total;
    const n = effectiveSteps(lesson, session).length;
    const number = (session.stepIndex || 0) + 1 + ((session.cycle) || 0);
    return Math.max(1, Math.min(total, Math.min(n + 1 + ((session.cycle) || 0), number)));
  }
  function stepLabelFor(session) {
    if (session.stage === 'teach') return (session.reteachFirst && !session.reteachDone) ? 'Re-teach first' : 'Learn';
    if (session.stage === 'question') return session.tries > 0 ? 'Try again' : 'Try it';
    if (session.stage === 'feedback') return 'Marked';
    if (session.stage === 'recap') return 'Recap';
    if (session.stage === 'final') return session.tries > 0 ? 'Final check: try again' : 'Final check';
    if (session.stage === 'finalFeedback') return 'Final check marked';
    if (session.stage === 'pastpaper') {
      const n = (session.pastPaper && session.pastPaper.total) || 0;
      const i = (session.pastPaper && session.pastPaper.index) || 0;
      return 'Past paper ' + (i + 1) + (n ? ' of ' + n : '');
    }
    return 'Complete';
  }
  function currentQuestion(session, lesson) {
    const steps = effectiveSteps(lesson, session);
    if (session.stage === 'question') return steps[session.stepIndex] ? steps[session.stepIndex].question : null;
    if (session.stage === 'final') return finalQuestionFor(lesson, session);
    return null;
  }
  function currentStep(session, lesson) {
    if (session.stepIndex == null || session.stage === 'recap' || session.stage === 'final' || session.stage === 'finalFeedback' || session.stage === 'pastpaper' || session.stage === 'done') return null;
    return effectiveSteps(lesson, session)[session.stepIndex] || null;
  }
  function questionHard(session, lesson) {
    const q = currentQuestion(session, lesson);
    if (q && q.hard) return true;
    const st = currentStep(session, lesson);
    return !!(st && st.hard);
  }
  function progressInfo(session, lesson) {
    const total = totalSteps(lesson, session);
    const number = currentStepNumber(session, lesson);
    const pp = pathProgress(lesson, session);
    const mastery = masteryStatus(session, lesson);
    return {
      questionNumber: number, totalQuestions: total, stepNumber: number, totalSteps: total,
      pathNumber: pp.pathNumber, pathTotal: pp.pathTotal, pathStart: pp.pathStart,
      hard: questionHard(session, lesson), expectedMin: lesson ? lesson.estimatedMin : 25,
      expectedLabel: '20–30 min expected', mastery: mastery
    };
  }
  function lessonForSession(lesson, session) {
    const out = clone(lesson);
    delete out.vocabDeck;
    out.steps = effectiveSteps(lesson, session);
    out.finalCheck = finalQuestionFor(lesson, session);
    out.totalQuestions = totalSteps(lesson, session);
    out.extraCycles = session ? (session.cycle || 0) : 0;
    return out;
  }

  function createSession(lesson, now, opts) {
    const t = nowMs(now); const o = opts || {};
    const target = targetQuestionsFor(lesson);
    return {
      id: uid('lsess'), lessonId: lesson.id, lessonHash: lesson.contentHash || '',
      title: lesson.title, subject: lesson.subject, level: lesson.level, source: lesson.source || 'builtin',
      startedAt: t, stage: 'teach', stepIndex: 0, tries: 0,
      lastFeedback: null, lastReminder: '', attempts: [], results: [],
      firstTryCorrect: 0, questionsSeen: 0, questionsCompleted: 0, reteachCount: 0, hintsUsed: 0,
      locked: true, levelNote: str(o.levelNote, 300), requestedLevel: o.requestedLevel || lesson.level,
      topicInput: str(o.topic, 200), retry: null, retryWrong: 0, diagnosisCount: 0, teachBack: null,
      reteachFirst: !!o.reteachFirst, reteachDone: false, skippedSteps: 0, goBackTeach: false,
      targetQuestions: target, expectedMin: lesson.estimatedMin || (target >= MIN_DRILL_QUESTIONS ? 30 : 20),
      extraSteps: [], finalQuestion: null, questionLog: [], cycle: 0, mastery: null,
      masteryCredited: 0, masteryQueue: [], masteryCreditedKeys: [],
      pastPaper: null
    };
  }

  // Round 30: app-owned canonical mark-scheme points for AI results. The model
  // only says whether each point is earned; labels and marks never come from it.
  function aiCanonicalPoints(q) {
    const marksRaw = Number(q && q.marks);
    const schemeMarks = Number.isFinite(marksRaw) && marksRaw > 0 ? Math.max(1, Math.round(marksRaw)) : 1;
    if (q.type === 'numeric') {
      const unit = q.unit ? String(q.unit) : '';
      const value = q.display != null ? String(q.display) : (q.answer != null ? String(q.answer) : '');
      if (unit && schemeMarks >= 2) {
        return [
          { label: 'Correct value' + (value ? ' (' + value + ')' : ''), marks: 1 },
          { label: 'Correct unit (' + unit + ')', marks: 1 }
        ];
      }
      return [{ label: 'Correct value' + (value ? ' (' + value + ')' : '') + (unit ? ' with unit ' + unit : ''), marks: schemeMarks }];
    }
    if (q.type === 'typed') {
      const accepts = Array.isArray(q.accept) ? q.accept.filter(function (a) { return a != null && String(a).trim(); }) : [];
      return [{ label: 'Correct answer' + (accepts[0] ? ': ' + String(accepts[0]) : ''), marks: schemeMarks }];
    }
    return [{ label: 'Correct answer', marks: schemeMarks }];
  }
  // Round 45: if the awarded points cover the marks available, the mark is
  // full marks even when the model's summary fields contradict the points.
  function aiPointsCoverMarks(r, aiPts) {
    const pts = Array.isArray(aiPts) ? aiPts : [];
    if (pts.length) {
      let earned = 0, total = 0;
      let allEarned = true;
      pts.forEach(function (p) {
        const m = p && Number(p.marks) > 0 ? Math.round(Number(p.marks)) : 1;
        total += m;
        if (p && (p.earned === true || p.earned === 'true' || p.earned === 1 || p.earned === '1')) earned += m;
        else allEarned = false;
      });
      if (allEarned || (total > 0 && earned >= total)) return true;
    }
    const aw = Number(r && r.awarded), tt = Number(r && r.total);
    return Number.isFinite(aw) && Number.isFinite(tt) && tt > 0 && aw >= tt;
  }
  function reconcileFullSummary(rawSummary, ok, awarded, total, fallback) {
    if (ok) {
      const s = str(rawSummary, 600);
      const want = new RegExp('\\b' + awarded + '\\s*(?:of|/)\\s*' + total + '\\b');
      if (s && want.test(s) && !/\bnot quite\b/i.test(s)) return s;
      return 'You earned ' + awarded + ' of ' + total + ' mark' + (total === 1 ? '' : 's') + '. All mark-scheme points earned.';
    }
    return str(rawSummary, 600) || fallback;
  }
  // Round 22/30: AI marking result mapped onto the lesson question.
  function aiLessonResult(q, answer, aiMark) {
    const r = aiMark.result || {};
    const marker = aiMark.marker || { mode: 'ai', provider: aiMark.provider || '', model: aiMark.model || '', label: 'AI marker' };
    const unsure = !!r.unsure;
    const note = unsure ? 'The AI marker was not sure about this answer' + (r.unsureReason ? ': ' + r.unsureReason + '.' : '.') + ' Check the wording or write it again.' : '';
    if (q.type === 'written') {
      const kp = q.keyPoints || [];
      const aiPts = Array.isArray(r.points) ? r.points : [];
      const fullFromPoints = aiPointsCoverMarks(r, aiPts);
      const byLabel = {};
      aiPts.forEach(function (p) { if (p && p.label != null && byLabel[String(p.label)] == null) byLabel[String(p.label)] = p; });
      const hit = []; const missed = [];
      const pointMarks = {};
      const points = [];
      let totalMarks = 0; let awardedMarks = 0;
      kp.forEach(function (k, i) {
        const marks = Number(k.marks) > 0 ? Math.round(Number(k.marks)) : 1;
        pointMarks[k.label] = marks; totalMarks += marks;
        const p = byLabel[k.label] || (aiPts.length === kp.length ? aiPts[i] : null);
        const earned = !unsure && (!!(p && p.earned) || fullFromPoints);
        const reason = p && typeof p.reason === 'string' ? p.reason.trim() : '';
        points.push({ label: k.label, earned: earned, marks: marks, reason: reason });
        if (earned) { hit.push(k.label); awardedMarks += marks; } else missed.push(k.label);
      });
      if (awardedMarks > totalMarks) awardedMarks = totalMarks;
      const needed = Math.max(1, q.minPoints || 1);
      const ok = !unsure && (fullFromPoints || hit.length >= needed);
      let teachPoints = [];
      if (!ok) {
        if (Array.isArray(r.teachPoints) && r.teachPoints.length) {
          teachPoints = r.teachPoints.map(function (t) { return { label: t && t.label != null ? String(t.label) : '', tip: safeTip(t && t.tip, q) }; });
        } else {
          teachPoints = teachPointsFor(q, missed);
        }
      }
      return {
        correct: ok, result: {
          correct: ok, given: answer, expected: q.model, why: q.why, reteach: ok ? '' : specificReteach(q, r.reteach),
          points: points, pointsHit: hit, pointsMissed: missed, pointsTotal: kp.length, pointsNeeded: needed,
          pointMarks: pointMarks, awardedMarks: awardedMarks, totalMarks: totalMarks,
          teachPoints: teachPoints,
          feedback: r.feedback || '',
          markingUnsure: unsure, markingNote: note, marker: marker,
          summary: reconcileFullSummary(r.summary, ok, awardedMarks, totalMarks, 'You earned ' + awardedMarks + ' of ' + totalMarks + ' marks.')
        }
      };
    }
    const canonical = aiCanonicalPoints(q);
    const aiPts = Array.isArray(r.points) ? r.points : [];
    const fullFromPoints = aiPointsCoverMarks(r, aiPts);
    const scoreSaysFull = r.correct === true || (Number(r.awarded) > 0 && Number(r.total) > 0 && Number(r.awarded) >= Number(r.total));
    const byLabel = {};
    aiPts.forEach(function (p) { if (p && p.label != null && byLabel[String(p.label)] == null) byLabel[String(p.label)] = p; });
    const pts = canonical.map(function (cp, i) {
      const src = byLabel[cp.label] || (aiPts.length === canonical.length ? aiPts[i] : (aiPts.length === 1 && canonical.length === 1 ? aiPts[0] : null));
      let earned = src ? !!src.earned : false;
      if (!unsure && (fullFromPoints || scoreSaysFull || (aiPts.length === 0 && !!r.correct))) earned = true;
      if (unsure) earned = false;
      const reason = src && typeof src.reason === 'string' ? src.reason.trim() : '';
      return { label: cp.label, earned: earned, marks: cp.marks, reason: reason };
    });
    const totalMarks = pts.reduce(function (s, p) { return s + p.marks; }, 0) || 1;
    let awardedMarks = pts.filter(function (p) { return p.earned; }).reduce(function (s, p) { return s + p.marks; }, 0);
    if (awardedMarks > totalMarks) awardedMarks = totalMarks;
    const pointMarks = {}; pts.forEach(function (p) { pointMarks[p.label] = p.marks; });
    const missedPts = pts.filter(function (p) { return !p.earned; });
    const ok = !unsure && (fullFromPoints || awardedMarks >= totalMarks);
    let teachPoints = [];
    if (!ok && missedPts.length) {
      if (Array.isArray(r.teachPoints) && r.teachPoints.length) {
        teachPoints = r.teachPoints.map(function (t) { return { label: t && t.label != null ? String(t.label) : '', tip: safeTip(t && t.tip, q) }; });
      } else {
        teachPoints = missedPts.map(function (p) { return { label: p.label, tip: safeTip(r.reteach, q) || 'Check the method and try again.' }; });
      }
    }
    const expected = q.type === 'numeric' ? q.display : (q.accept && q.accept[0]) || '';
    return {
      correct: ok, result: {
        correct: ok, given: answer, expected: expected, why: q.why, reteach: ok ? '' : specificReteach(q, r.reteach),
        points: pts,
        pointsHit: pts.filter(function (p) { return p.earned; }).map(function (p) { return p.label; }),
        pointsMissed: missedPts.map(function (p) { return p.label; }), pointsTotal: pts.length, pointsNeeded: pts.length,
        pointMarks: pointMarks, awardedMarks: awardedMarks, totalMarks: totalMarks,
        teachPoints: teachPoints,
        feedback: r.feedback || '',
        markingUnsure: unsure, markingNote: note, marker: marker,
        summary: reconcileFullSummary(r.summary, ok, awardedMarks, totalMarks, ok ? 'Correct.' : (r.summary || 'Not quite.'))
      }
    };
  }
  // Mark an answer. Returns { correct, result } where result is stored on the session.
  function markAnswer(question, raw, aiMark) {
    const q = normalizeQuestion(question);
    const answer = raw == null ? '' : String(raw);
    if (aiMark && aiMark.ok && aiMark.result && q.type !== 'choice') return aiLessonResult(q, answer, aiMark);
    if (q.type === 'numeric') {
      const total = Number(q.marks) > 0 ? Math.round(Number(q.marks)) : 1;
      const shownValue = q.display && String(q.display).trim() ? String(q.display) : (q.answer != null ? String(q.answer) : '');
      const label = 'Correct value' + (shownValue ? ' (' + shownValue + ')' : '') + (q.unit ? ' with unit ' + q.unit : '');
      const num = parseNumber(answer);
      if (num == null) {
        const pts0 = [{ label: label, earned: false, marks: total, reason: 'That is not a number the app can read.' }];
        return { correct: false, result: { correct: false, given: answer, expected: q.display, summary: 'That is not a number the app can read. Type a number, for example 12 or 0.5.', reason: q.reteach, reteach: q.reteach, points: pts0, pointsHit: [], pointsMissed: [label], pointsTotal: 1, pointsNeeded: 1, pointMarks: { [label]: total }, awardedMarks: 0, totalMarks: total, feedback: 'Type a number the app can check against the mark scheme.', teachPoints: [{ label: label, tip: q.reteach || ('The mark scheme answer is ' + String(q.display || q.answer) + '.') }] } };
      }
      const ok = Math.abs(num - q.answer) <= Math.max(q.tolerance, 0.0000001) + 1e-12;
      const pts = [{ label: label, earned: ok, marks: total, reason: ok ? 'The value matches the mark-scheme answer.' : 'The mark-scheme answer is ' + String(q.display || q.answer) + '.' }];
      const teachPoints = ok ? [] : [{ label: label, tip: q.reteach || ('Check the working and get ' + String(q.display || q.answer) + '.') }];
      return { correct: ok, givenNumber: num, result: { correct: ok, given: answer, expected: q.display, summary: ok ? 'Correct.' : 'Not quite.', feedback: ok ? 'Your value matches the mark scheme.' : 'Check the calculation against the mark scheme.', why: q.why, reteach: q.reteach, points: pts, pointsHit: ok ? [label] : [], pointsMissed: ok ? [] : [label], pointsTotal: 1, pointsNeeded: 1, pointMarks: { [label]: total }, awardedMarks: ok ? total : 0, totalMarks: total, teachPoints: teachPoints } };
    }
    if (q.type === 'choice') {
      const rawTrim = String(answer).trim();
      const pref = /^#(\d+)$/.exec(rawTrim);
      const na = normalizeText(answer);
      // '#2' from the answer buttons is always an option index. Plain text checks the option text before an index.
      let idx = -1;
      if (pref) { const n = Number(pref[1]); if (Number.isInteger(n) && n >= 0 && n < q.options.length) idx = n; }
      if (idx < 0 && !pref) idx = q.options.findIndex(function (o) { return normalizeText(o) === na; });
      if (idx < 0 && !pref) {
        const asNumber = Number(rawTrim);
        if (Number.isInteger(asNumber) && asNumber >= 0 && asNumber < q.options.length) idx = asNumber;
      }
      const ok = idx === q.answer;
      const total = Number(q.marks) > 0 ? Math.round(Number(q.marks)) : 1;
      const want = q.options[q.answer];
      const label = 'Correct option: ' + want;
      const pts = [{ label: label, earned: ok, marks: total, reason: ok ? 'You chose the correct option.' : 'The correct option is: ' + want }];
      return { correct: ok, result: { correct: ok, given: idx >= 0 ? q.options[idx] : answer, expected: want, why: q.why, reteach: q.reteach, summary: ok ? 'Correct.' : 'Not quite.', feedback: ok ? 'Your choice matches the mark scheme.' : 'Compare your choice with the correct option in the mark scheme.', points: pts, pointsHit: ok ? [label] : [], pointsMissed: ok ? [] : [label], pointsTotal: 1, pointsNeeded: 1, pointMarks: { [label]: total }, awardedMarks: ok ? total : 0, totalMarks: total, teachPoints: ok ? [] : [{ label: label, tip: q.reteach || ('The correct option is ' + want + '.') }] } };
    }
    if (q.type === 'typed') {
      const given = stripPunctTight(answer);
      const total = Number(q.marks) > 0 ? Math.round(Number(q.marks)) : 1;
      const label = 'Correct answer: ' + q.accept[0];
      if (!given) {
        const pts0 = [{ label: label, earned: false, marks: total, reason: 'No answer was entered.' }];
        return { correct: false, result: { correct: false, given: answer, expected: q.accept[0], summary: 'Type an answer first.', why: q.why, reteach: q.reteach, points: pts0, pointsHit: [], pointsMissed: [label], pointsTotal: 1, pointsNeeded: 1, pointMarks: { [label]: total }, awardedMarks: 0, totalMarks: total, feedback: 'Type the answer you want marked.', teachPoints: [{ label: label, tip: q.reteach || ('The mark scheme answer is ' + q.accept[0] + '.') }] } };
      }
      const ok = q.accept.some(function (a) { return stripPunctTight(a) === given; }) ||
        q.accept.some(function (a) { const n = normalizeText(a); return n && normalizeText(answer) === n; }) ||
        !!(MathAnswer && q.accept.some(function (a) { try { return MathAnswer.equivalent(answer, a); } catch (e) { return false; } }));
      const near = !ok && q.accept.some(function (a) { const x = stripPunctTight(a); return x.length >= 5 && Math.abs(x.length - given.length) <= 1 && lev(x, given) <= 1; });
      let why = q.why;
      if (!ok && MathAnswer && MathAnswer.formulaMismatchNote) {
        const formulaExp = q.accept.find(function (a) { return /=/.test(String(a)) && /[a-zA-Z]/.test(String(a)); });
        if (formulaExp) {
          const note = MathAnswer.formulaMismatchNote(answer, formulaExp);
          if (note) why = (why ? why + ' ' : '') + note;
        }
      }
      const pts = [{ label: label, earned: ok, marks: total, reason: ok ? 'Your answer matches the mark scheme.' : 'The mark scheme answer is ' + q.accept[0] + '.' }];
      return { correct: ok, nearMiss: near, result: { correct: ok, nearMiss: near, given: answer, expected: q.accept[0], why: why, reteach: q.reteach, summary: ok ? 'Correct.' : (near ? 'Not quite — check the spelling.' : 'Not quite.'), feedback: ok ? 'Your answer matches the mark scheme.' : 'Compare your answer with the mark-scheme answer.', points: pts, pointsHit: ok ? [label] : [], pointsMissed: ok ? [] : [label], pointsTotal: 1, pointsNeeded: 1, pointMarks: { [label]: total }, awardedMarks: ok ? total : 0, totalMarks: total, teachPoints: ok ? [] : [{ label: label, tip: q.reteach || ('The mark scheme answer is ' + q.accept[0] + '.') }] } };
    }
    // written: mark scheme key points (negation-aware since Round 16)
    const text = normalizeText(answer);
    const words = wordCount(answer);
    if (!text) return { correct: false, result: { correct: false, given: answer, expected: q.model, summary: 'Write an answer first.', why: q.why, reteach: q.reteach, pointsHit: [], pointsTotal: q.keyPoints.length } };
    const asserted = keyPointsAsserted(answer, q.keyPoints);
    const hit = asserted.hit.slice(); const missed = asserted.missed.slice();
    if (MathAnswer) {
      (q.keyPoints || []).forEach(function (k) {
        if (hit.indexOf(k.label) >= 0) return;
        let eq = false;
        (k.any || []).some(function (a) {
          let hitEq = false;
          try { hitEq = MathAnswer.equivalent(answer, a); } catch (e) { hitEq = false; }
          if (!hitEq) {
            const wordsAnswer = MathAnswer.normalizeWords(answer);
            const wordsA = MathAnswer.normalizeWords(a);
            if (wordsAnswer && wordsA && wordsAnswer.toLowerCase().replace(/\s+/g, '') === wordsA.toLowerCase().replace(/\s+/g, '')) hitEq = true;
          }
          return hitEq;
        }) && (eq = true);
        if (eq) { hit.push(k.label); const mi = missed.indexOf(k.label); if (mi >= 0) missed.splice(mi, 1); }
      });
    }
    const needed = Math.max(1, q.minPoints || 1);
    const logicRequired = q.requiresReasoning === true;
    const logicCueRe = /\b(?:because|since|therefore|hence|thus|so|suppose|assume|let|then|if|contradiction|implies|means|gives|leaves|discards|discard|checks|check|halves|halved|half|eliminate|eliminates|substitute|combine|comparing|compare|case|modulo|divides|divisible|prime|square|parity|remaining|remains|only|works|fails|conclude|conclusion|balance|balanced|rules out|forces)\b|=>|→|⇒|=|≤|≥/i;
    const reasoningPresent = !logicRequired || logicCueRe.test(answer);
    const wordFloor = logicRequired ? Math.max(3, Math.round(Number(q.logicMinWords) || 6)) : 3;
    const ok = hit.length >= needed && words >= wordFloor && reasoningPresent;
    const pointMarks = {};
    q.keyPoints.forEach(function (k) { pointMarks[k.label] = Number(k.marks) > 0 ? Math.round(Number(k.marks)) : 1; });
    const totalMarks = q.keyPoints.reduce(function (s, k) { return s + pointMarks[k.label]; }, 0);
    const awardedMarks = hit.reduce(function (s, l) { return s + (pointMarks[l] || 1); }, 0);
    const doubt = showsDoubt(answer);
    const pointRows = q.keyPoints.map(function (k) {
      const isHit = hit.indexOf(k.label) >= 0;
      return { label: k.label, earned: isHit, marks: pointMarks[k.label] || 1, reason: isHit ? 'Your answer includes this mark-scheme point.' : 'This mark-scheme point is missing or not clear enough.' };
    });
    return {
      correct: ok, result: {
        correct: ok, given: answer, expected: q.model, why: q.why, reteach: q.reteach, points: pointRows, pointsHit: hit, pointsMissed: missed, pointsTotal: q.keyPoints.length, pointsNeeded: needed,
        pointMarks: pointMarks, awardedMarks: awardedMarks, totalMarks: totalMarks, teachPoints: teachPointsFor(q, missed), feedback: ok ? 'Your answer covers the mark-scheme points.' : 'Use the mark-scheme points above and the re-teach step.',
        markingUnsure: doubt, markingNote: doubt ? 'Some words say you are not sure. OnTask only credits clear statements that state the idea.' : '',
        reasoningMissing: logicRequired && !reasoningPresent,
        summary: ok ? 'Correct: you included ' + hit.length + ' of ' + q.keyPoints.length + ' key points.' : (logicRequired && !reasoningPresent ? 'Showing the final answer is not enough here. This question checks your reasoning: link each step with because, suppose, therefore, a calculation or a clear if-then argument.' : 'You included ' + hit.length + ' of ' + q.keyPoints.length + ' key points. This question needs ' + needed + '. ' + (words < wordFloor ? 'Write a fuller sentence or show your steps.' : ''))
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

  function learnerAnswerText(q, raw, marked) {
    if (q && q.type === 'choice') {
      if (marked && marked.result && marked.result.given != null && String(marked.result.given).trim()) return String(marked.result.given);
      var rawTrim = String(raw == null ? '' : raw).trim();
      var hm = /^#(\d+)$/.exec(rawTrim);
      if (hm && q.options && q.options[Number(hm[1])] != null) return String(q.options[Number(hm[1])]);
      var idx = Number(rawTrim);
      if (Number.isInteger(idx) && q.options && q.options[idx] != null) return String(q.options[idx]);
    }
    return str(raw, 160).replace(/\s+/g, ' ').trim();
  }
  function heuristicDiagnosis(q, raw, marked) {
    if (!q || q.type === 'written') return null;
    var expected = String((marked && marked.result && marked.result.expected) || displayAnswer(q) || '').trim();
    if (!expected) return null;
    var given = q.type === 'choice' ? learnerAnswerText(q, raw, marked) : str(raw, 200).trim();
    if (!given) return null;
    var rule = String(q.why || q.reteach || '').trim();
    var mk = function (id, label, text) { return { id: id, label: label, diagnosis: text, mini: rule || q.reteach || '' }; };
    if (q.type === 'numeric' || q.type === 'typed') {
      var ansNum = q.type === 'numeric' ? Number(q.answer) : parseNumber(expected);
      var gotNum = parseNumber(given);
      if (Number.isFinite(ansNum) && Number.isFinite(gotNum) && Math.abs(ansNum - gotNum) > 1e-9) {
        var tol = Math.max(1e-6, Number(q.tolerance) || 0);
        if (Math.abs(gotNum + ansNum) <= tol + 1e-9) return mk('sign-slip', 'Sign slip', 'You got the right size but the wrong sign. Check whether the quantity should be positive or negative before you write it.');
        if (ansNum !== 0) {
          var ratio = Math.abs(gotNum / ansNum);
          var powers = [10, 100, 1000, 1000000, 0.1, 0.01, 0.001, 0.000001];
          for (var pi = 0; pi < powers.length; pi += 1) {
            if (Math.abs(ratio - powers[pi]) / powers[pi] < 0.03) return mk('unit-slip', 'Unit or conversion slip', 'Your number has the right digits but the wrong scale. Check the unit conversion (for example cm to m, g to kg, or minutes to seconds) before you finish.');
          }
          if (Math.abs(gotNum * ansNum - 1) < 0.01) return mk('reversed-rule', 'Reversed the rule', 'Your answer is the reciprocal of the expected value. Check which quantity is divided by which.');
        }
      }
    }
    if (q.type === 'typed') {
      var eNorm = answerPhraseNorm(expected), gNorm = answerPhraseNorm(given);
      if (eNorm !== gNorm) {
        var stripSign = function (s) { return s.replace(/[−-]/g, ''); };
        if (stripSign(eNorm) === stripSign(gNorm)) return mk('sign-slip', 'Sign slip', 'You got the right terms but lost or added a minus sign. Check each sign separately.');
        var flip = function (c) { return c === '<' ? '>' : c === '>' ? '<' : c === '≤' ? '≥' : c === '≥' ? '≤' : c; };
        if (eNorm.replace(/[<>≤≥]/g, flip) === gNorm) return mk('reversed-rule', 'Reversed the rule', 'You reversed the inequality or comparison sign. Check whether dividing or multiplying by a negative flips it.');
        var ew = eNorm.split(' ').filter(function (w) { return w.length > 2; });
        var gw = gNorm.split(' ').filter(function (w) { return w.length > 2; });
        if (ew.length && gw.length) {
          var hit = ew.filter(function (w) { return gw.indexOf(w) >= 0; }).length;
          var overlap = hit / Math.max(ew.length, gw.length);
          if (overlap >= 0.4 && overlap < 1) return mk('mixed-up-ideas', 'Mixed up two ideas', 'You have a related idea but changed a key word. Check which term matches the exact description.');
        }
      }
    }
    if (q.type === 'choice') {
      var eN = answerPhraseNorm(expected), gN = answerPhraseNorm(given);
      if (eN && gN && eN !== gN) {
        return mk('mixed-up-ideas', 'Mixed up two ideas', 'You picked an option that belongs to a different idea. Compare the key word in the question with the exact wording of each option.');
      }
    }
    return null;
  }
  function diagnose(rawQuestion, raw, marked) {
    var q = normalizeQuestion(rawQuestion);
    var d = null;
    if (Teaching) { try { d = Teaching.diagnose(q, raw, marked); } catch (e) { d = null; } }
    return d || heuristicDiagnosis(q, raw, marked);
  }
  function teachBackCheck(lesson, raw) {
    return Teaching ? Teaching.checkTeachBack(lesson, raw) : { ok: false, summary: 'Teach-back is not available.', pointsHit: [], pointsMissed: [], pointsTotal: 0, pointsNeeded: 1 };
  }
  function wrongReasonFor(q, raw, marked, diag) {
    if (q && q.type === 'written') {
      return 'Your answer did not yet state all the mark-scheme points this question asks for.';
    }
    var given = learnerAnswerText(q, raw, marked);
    var expected = String((marked && marked.result && marked.result.expected) || displayAnswer(q) || '').trim();
    if (!given) return 'No answer was entered.';
    if (expected && normAns(given) === normAns(expected)) return '';
    return 'You answered “' + given + '”. ' + (expected ? 'The answer this step needs is “' + expected + '”.' : '');
  }
  function submitAnswer(session, lesson, raw, now, aiMark) {
    const t = nowMs(now);
    if (session.stage !== 'question' && session.stage !== 'final') throw new Error('There is no question to check right now.');
    const retry = session.retry && session.retry.question ? session.retry : null;
    const isFinal = retry ? !!retry.final : session.stage === 'final';
    const stepsNow = effectiveSteps(lesson, session);
    const originalQ = isFinal ? finalQuestionFor(lesson, session) : (stepsNow[session.stepIndex] ? stepsNow[session.stepIndex].question : null);
    const q = retry ? retry.question : originalQ;
    if (!q) throw new Error('That question was not found.');
    const marked = markAnswer(q, raw, aiMark);
    const attemptNo = retry ? Math.max(2, (session.tries || 1) + 1 + (session.retryWrong || 0)) : (session.tries || 0) + 1;
    const firstTry = !retry && attemptNo === 1;
    const masterySourceKey = retry ? (retry.sourceKey || (isFinal ? 'final-' + (session.cycle || 0) : 'step-' + session.stepIndex)) : (isFinal ? 'final-' + (session.cycle || 0) : 'step-' + session.stepIndex);
    ensureMasteryState(session);
    const entry = {
      at: t, stepIndex: isFinal ? -1 : session.stepIndex, final: isFinal, attempt: attemptNo, type: q.type, correct: marked.correct,
      firstTry: firstTry, given: str(raw, 2000), expected: str(marked.result.expected, 2000), retry: !!retry, diagnosis: retry ? (retry.diagnosisId || '') : ''
    };
    session.attempts.push(entry);
    if (!retry && firstTry) session.questionsSeen += 1;
    if (retry) {
      if (marked.correct) {
        session.retryWrong = 0;
        session.tries = Math.max(1, attemptNo || 2);
        creditMasteryCorrect(session, masterySourceKey, masterySourceKey);
        session.lastFeedback = {
          correct: true, revealed: false, retrySolved: true, diagnosisId: retry.diagnosisId || '', attempt: attemptNo, firstTry: false,
          why: q.why, expected: marked.result.expected, pointsHit: marked.result.pointsHit || [], pointsMissed: marked.result.pointsMissed || [], pointsTotal: marked.result.pointsTotal || 0, pointsNeeded: marked.result.pointsNeeded || 0, teachPoints: marked.result.teachPoints || [], markingNote: marked.result.markingNote || '', marker: marked.result.marker || null,
          feedback: marked.result.feedback || '', awardedMarks: marked.result.awardedMarks, totalMarks: marked.result.totalMarks, pointMarks: marked.result.pointMarks || null, points: marked.result.points || [],
          summary: 'You fixed that mistake. Now re-check the original question.'
        };
        session.stage = isFinal ? 'finalFeedback' : 'feedback';
      } else {
        session.retryWrong = (session.retryWrong || 0) + 1;
        const rule = Teaching ? Teaching.ruleById(retry.diagnosisId) : null;
        const diag = (Teaching && retry.diagnosisId && rule) ? { id: rule.id, label: rule.label, diagnosis: rule.diagnosis, mini: rule.mini } : diagnose(q, raw, marked);
        if (session.retryWrong >= 2) {
          session.questionsCompleted += 1;
          queueMissedQuestion(session, masterySourceKey, originalQ || q, isFinal, session.stepIndex);
          session.retry = null; session.retryWrong = 0; session.tries = 0; session.lastReminder = '';
          recordQuestionOutcome(session, isFinal ? 'final-' + (session.cycle || 0) : 'step-' + session.stepIndex, false, originalQ || q, (marked.result && marked.result.pointsMissed) || [], isFinal, session.stepIndex);
          session.lastFeedback = {
            correct: false, revealed: true, attempt: attemptNo, firstTry: false, why: originalQ ? originalQ.why : q.why, reteach: diag ? diag.mini : (q.reteach || ''),
            wrongReason: wrongReasonFor(originalQ || q, raw, marked, diag),
            expected: originalQ ? displayAnswer(originalQ) : marked.result.expected, diagnosis: diag || null,
            pointsHit: marked.result.pointsHit || [], pointsMissed: marked.result.pointsMissed || [], pointsTotal: marked.result.pointsTotal || 0, pointsNeeded: marked.result.pointsNeeded || 0, teachPoints: marked.result.teachPoints || [], markingNote: marked.result.markingNote || '', marker: marked.result.marker || null,
          feedback: marked.result.feedback || '', awardedMarks: marked.result.awardedMarks, totalMarks: marked.result.totalMarks, pointMarks: marked.result.pointMarks || null, points: marked.result.points || [],
            summary: 'Here is the answer and why it works.'
          };
          session.stage = isFinal ? 'finalFeedback' : 'feedback';
        } else {
          session.reteachCount += 1;
          session.tries = attemptNo;
          session.lastReminder = q.reteach || (diag ? diag.mini : '');
          session.lastFeedback = {
            correct: false, revealed: false, attempt: attemptNo, firstTry: false, why: q.why, reteach: q.reteach || (diag ? diag.mini : ''), expected: '',
            wrongReason: wrongReasonFor(q, raw, marked, diag),
            diagnosis: diag || null, retryStillWrong: true, goBack: true, goBackToTeach: true, goBackFinal: isFinal,
            pointsHit: marked.result.pointsHit || [], pointsMissed: marked.result.pointsMissed || [], pointsTotal: marked.result.pointsTotal || 0, pointsNeeded: marked.result.pointsNeeded || 0, teachPoints: marked.result.teachPoints || [], markingNote: marked.result.markingNote || '', marker: marked.result.marker || null,
          feedback: marked.result.feedback || '', awardedMarks: marked.result.awardedMarks, totalMarks: marked.result.totalMarks, pointMarks: marked.result.pointMarks || null, points: marked.result.points || [],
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
      creditMasteryCorrect(session, masterySourceKey, q.masteryKey || null);
      recordQuestionOutcome(session, isFinal ? 'final-' + (session.cycle || 0) : 'step-' + session.stepIndex, !!(firstTry && marked.correct), originalQ || q, (marked.result && marked.result.pointsMissed) || [], isFinal, session.stepIndex);
      const skipAhead = firstTry && !isFinal && !isMathsLesson(lesson) && session.stepIndex + 1 < effectiveSteps(lesson, session).length;
      session.lastFeedback = {
        correct: true, revealed: false, attempt: attemptNo, firstTry: firstTry, why: q.why, expected: marked.result.expected,
        pointsHit: marked.result.pointsHit || [], pointsMissed: marked.result.pointsMissed || [], pointsTotal: marked.result.pointsTotal || 0, pointsNeeded: marked.result.pointsNeeded || 0, teachPoints: marked.result.teachPoints || [], markingNote: marked.result.markingNote || '', marker: marked.result.marker || null,
          feedback: marked.result.feedback || '', awardedMarks: marked.result.awardedMarks, totalMarks: marked.result.totalMarks, pointMarks: marked.result.pointMarks || null, points: marked.result.points || [],
        skippedAhead: skipAhead,
        summary: marked.result.summary || (session.tries > 0 || !firstTry ? 'Correct.' : 'Correct.')
      };
      session.stage = isFinal ? 'finalFeedback' : 'feedback';
    } else if (attemptNo >= MAX_TRIES) {
      session.questionsCompleted += 1;
      queueMissedQuestion(session, masterySourceKey, originalQ || q, isFinal, session.stepIndex);
      session.retry = null; session.retryWrong = 0;
      session.tries = 0;
      session.lastReminder = '';
      recordQuestionOutcome(session, isFinal ? 'final-' + (session.cycle || 0) : 'step-' + session.stepIndex, false, originalQ || q, (marked.result && marked.result.pointsMissed) || [], isFinal, session.stepIndex);
      const diag = diagnose(q, raw, marked);
      session.lastFeedback = {
        correct: false, revealed: true, attempt: attemptNo, firstTry: firstTry, why: q.why, reteach: q.reteach, expected: marked.result.expected,
        wrongReason: wrongReasonFor(q, raw, marked, diag),
        diagnosis: diag || null, pointsHit: marked.result.pointsHit || [], pointsMissed: marked.result.pointsMissed || [], pointsTotal: marked.result.pointsTotal || 0, pointsNeeded: marked.result.pointsNeeded || 0, teachPoints: marked.result.teachPoints || [], markingNote: marked.result.markingNote || '', marker: marked.result.marker || null,
          feedback: marked.result.feedback || '', awardedMarks: marked.result.awardedMarks, totalMarks: marked.result.totalMarks, pointMarks: marked.result.pointMarks || null, points: marked.result.points || [],
        summary: 'Here is the answer and why it works.'
      };
      session.stage = isFinal ? 'finalFeedback' : 'feedback';
    } else {
      session.tries = attemptNo;
      session.reteachCount += 1;
      const diag = diagnose(q, raw, marked);
      queueMissedQuestion(session, masterySourceKey, originalQ || q, isFinal, session.stepIndex);
      const freshQ = freshRetryQuestion(q, diag, lesson, session, isFinal, masterySourceKey);
      session.retry = { question: freshQ, stepIndex: isFinal ? -1 : session.stepIndex, final: isFinal, diagnosisId: diag ? diag.id : '', sourceKey: masterySourceKey, sourcePrompt: q.prompt };
      session.retryWrong = 0;
      if (diag) { session.diagnosisCount = (session.diagnosisCount || 0) + 1; entry.diagnosis = diag.id; }
      const exactReteach = q.reteach || (diag && diag.mini) || '';
      session.lastReminder = exactReteach;
      session.lastFeedback = {
        correct: false, revealed: false, attempt: attemptNo, firstTry: firstTry, why: q.why,
        reteach: exactReteach, expected: '',
        wrongReason: wrongReasonFor(q, raw, marked, diag),
        diagnosis: diag ? { id: diag.id, label: diag.label, diagnosis: diag.diagnosis, mini: diag.mini } : null,
        retryNext: true, goBack: true, goBackToTeach: true, goBackFinal: isFinal,
        pointsHit: marked.result.pointsHit || [], pointsMissed: marked.result.pointsMissed || [], pointsTotal: marked.result.pointsTotal || 0, pointsNeeded: marked.result.pointsNeeded || 0, teachPoints: marked.result.teachPoints || [], markingNote: marked.result.markingNote || '', marker: marked.result.marker || null,
          feedback: marked.result.feedback || '', awardedMarks: marked.result.awardedMarks, totalMarks: marked.result.totalMarks, pointMarks: marked.result.pointMarks || null, points: marked.result.points || [],
        nearMiss: !!marked.nearMiss, summary: (marked.result.marker && marked.result.marker.mode === 'ai' && marked.result.summary) ? marked.result.summary : (diag ? 'Not quite — ' + diag.label.toLowerCase() + '.' : (marked.result.summary || 'Not quite yet.'))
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
      const returnFinal = !!session.goBackFinal;
      session.reteachDone = true; session.goBackTeach = false; session.goBackFinal = false;
      session.stage = returning && returnFinal ? 'final' : 'question';
      if (!returning) { session.tries = 0; session.lastReminder = ''; }
      return { stage: session.stage };
    }
    if (stage === 'feedback' || stage === 'finalFeedback') {
      const fb = session.lastFeedback || {};
      const isFinal = stage === 'finalFeedback';
      if (!fb.correct && !fb.revealed && fb.goBackToTeach) {
        session.lastFeedback = null;
        if (!session.retry) {
          const stepsNow0 = effectiveSteps(lesson, session);
          const srcQ = isFinal ? finalQuestionFor(lesson, session) : (stepsNow0[session.stepIndex] || {}).question;
          if (srcQ) {
            const key0 = isFinal ? 'final-' + (session.cycle || 0) : 'step-' + session.stepIndex;
            session.retry = { question: freshRetryQuestion(srcQ, null, lesson, session, isFinal, key0), stepIndex: isFinal ? -1 : session.stepIndex, final: isFinal, diagnosisId: '', sourceKey: key0 };
          }
        }
        session.goBackTeach = true; session.goBackFinal = isFinal; session.stage = 'teach';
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
        const stepsNow = effectiveSteps(lesson, session);
        if (isFinal) {
          const status = masteryStatus(session, lesson);
          session.mastery = status;
          if (status.met) {
            if (lesson && lesson.vocabDeck) {
              session.pastPaper = { index: 0, results: [], attempts: 0, done: false, total: 0 };
              session.stage = 'done';
            } else {
              const ppQuestions = PastPapers ? PastPapers.questionsForLesson(lesson) : [];
              session.pastPaper = { index: 0, results: [], attempts: 0, done: false, total: ppQuestions.length };
              session.stage = 'pastpaper';
            }
          } else {
            // Not at mastery yet: give new questions on the missed points and keep going.
            const ext = buildMasteryExtension(lesson, session);
            const before = stepsNow.length;
            session.extraSteps = (session.extraSteps || []).concat(ext.steps);
            session.finalQuestion = ext.finalQuestion;
            session.cycle = (session.cycle || 0) + 1;
            session.stepIndex = before;
            session.stage = 'teach';
            session.lastReminder = 'You are not at mastery yet. Try new questions on the skills in your queue. You need 20 correct answers and every queued skill answered right twice more.';
          }
        } else if (session.stepIndex + 1 < stepsNow.length) {
          session.stepIndex += 1;
          if (fb.correct && fb.firstTry && !isMathsLesson(lesson)) { session.stage = 'question'; session.skippedSteps = (session.skippedSteps || 0) + 1; }
          else session.stage = 'teach';
        } else {
          session.stage = 'recap';
        }
      } else {
        session.stage = isFinal ? 'final' : 'question';
        session.lastFeedback = null;
        session.lastReminder = session.lastReminder || '';
      }
      return { stage: session.stage };
    }
    if (stage === 'recap') { session.stage = 'final'; session.tries = 0; session.lastReminder = ''; session.lastFeedback = null; return { stage: session.stage }; }
    if (stage === 'pastpaper') {
      const ctx = ensurePastPaper(session, lesson);
      const res = ctx.state.results[ctx.index];
      if (!res) throw new Error('Answer the past paper question first.');
      if (ctx.index + 1 < ctx.questions.length) {
        ctx.state.index = ctx.index + 1;
        ctx.state.done = false;
        session.stage = 'pastpaper';
      } else {
        ctx.state.done = true;
        session.stage = 'done';
      }
      return { stage: session.stage };
    }
    return { stage: session.stage };
  }

  function pastPaperSummary(session, lesson) {
    if (!PastPapers) return { total: 0, attempted: 0, awarded: 0, maxMarks: 0, questions: [] };
    const ctx = ensurePastPaper(session, lesson);
    const results = ctx.state.results || [];
    const questions = ctx.questions.map(function (q, i) {
      const r = results[i];
      return {
        id: q.id, number: i + 1, real: !!q.real, sourceLabel: PastPapers.sourceLabel(q), prompt: str(q.prompt, 400),
        marks: Number(q.marks) || 1, attempted: !!r, awarded: r ? Number(r.awarded) || 0 : 0, total: r ? Number(r.total) || 0 : 0,
        correct: !!(r && r.correct), attempts: r ? Number(r.attempts) || 1 : 0
      };
    });
    const attempted = questions.filter(function (x) { return x.attempted; }).length;
    return {
      total: questions.length, attempted: attempted, done: !!ctx.state.done,
      awarded: questions.reduce(function (s, x) { return s + x.awarded; }, 0),
      maxMarks: questions.reduce(function (s, x) { return s + x.total; }, 0),
      questions: questions
    };
  }
  function pastPaperView(lesson, session) {
    if (!PastPapers) return null;
    const ctx = ensurePastPaper(session, lesson);
    const res = ctx.state.results[ctx.index] || null;
    return {
      total: ctx.questions.length, index: ctx.index, number: ctx.index + 1, done: !!ctx.state.done,
      attempted: !!res, current: ctx.question ? PastPapers.viewQuestion(ctx.question) : null,
      result: res ? clone(res) : null,
      questions: pastPaperSummary(session, lesson).questions
    };
  }
  function summary(session, lesson, now, endReason) {
    const t = nowMs(now);
    const seconds = Math.max(0, Math.round((t - session.startedAt) / 1000));
    const stepsNow = effectiveSteps(lesson, session);
    const totalQuestions = totalSteps(lesson, session);
    const mastery = masteryStatus(session, lesson);
    const learnedSteps = stepsNow.filter(function (st) { return !st.practice; });
    const learnedTitles = (learnedSteps.length ? learnedSteps : stepsNow).map(function (st) { return st.title; });
    return {
      lessonId: lesson.id, title: lesson.title, subject: lesson.subject, level: lesson.level, track: lesson.track || '',
      startedAt: session.startedAt, endedAt: t, seconds: seconds,
      stage: session.stage, completed: session.stage === 'done' || endReason === 'completed',
      endReason: endReason === 'early' ? 'early' : endReason === 'completed' ? 'completed' : 'unlocked',
      totalSteps: totalSteps(lesson, session), stepIndex: currentStepNumber(session, lesson),
      totalQuestions: totalQuestions, questionsSeen: session.questionsSeen, questionsCompleted: session.questionsCompleted,
      mastery: mastery, minQuestions: session.targetQuestions || targetQuestionsFor(lesson),
      firstTryCorrect: session.firstTryCorrect, reteachCount: session.reteachCount, diagnosisCount: session.diagnosisCount || 0,
      recoveredCount: (function () { const by = {}; let n = 0; (session.attempts || []).forEach(function (a) { const k = (a.stepIndex) + '|' + (a.final ? 'f' : 's'); if (!a.correct) by[k] = true; else if (by[k] && !a.retry) { n += 1; by[k] = false; } }); return n; })(),
      teachBack: session.teachBack || null,
      learned: learnedTitles.concat(['Recap', 'Final check', 'Past paper questions']).slice(0, 24),
      recapPoints: (lesson.recap && lesson.recap.points) || [],
      pastPaper: pastPaperSummary(session, lesson),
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
      id: s.id || uid('lsess'), lessonId: str(s.lessonId, 80), title: str(s.title, 160) || 'Lesson', subject: str(s.subject, 60), level: normLevel(s.level), track: ['imo', 'icho', 'bio', 'bbo'].includes(String(s.track || '').toLowerCase()) ? String(s.track).toLowerCase() : '',
      studentName: str(s.studentName, 80) || 'Student', startedAt: Number(s.startedAt) || 0, endedAt: Number(s.endedAt) || 0, seconds: Math.max(0, Math.round(Number(s.seconds) || 0)),
      kind: s.kind === 'mock' ? 'mock' : 'lesson', paperId: str(s.paperId, 80),
      mock: cleanMockRecord(s.mock),
      endReason: ['completed', 'time-up', 'unlocked'].includes(s.endReason) ? s.endReason : 'unlocked', completed: !!s.completed, totalSteps: Math.max(1, Math.round(Number(s.totalSteps) || 1)),
      totalQuestions: Math.max(1, Math.round(Number(s.totalQuestions) || 1)), questionsCompleted: Math.max(0, Math.round(Number(s.questionsCompleted) || 0)),
      firstTryCorrect: Math.max(0, Math.round(Number(s.firstTryCorrect) || 0)), reteachCount: Math.max(0, Math.round(Number(s.reteachCount) || 0)),
      minQuestions: Math.max(1, Math.round(Number(s.minQuestions) || MIN_NORMAL_QUESTIONS)),
      mastery: s.mastery && typeof s.mastery === 'object' ? {
        total: Math.max(0, Math.round(Number(s.mastery.total) || 0)), correct: Math.max(0, Math.round(Number(s.mastery.correct) || 0)),
        credited: Math.max(0, Math.round(Number(s.mastery.credited || s.mastery.correct) || 0)), needCorrect: MASTERY_CORRECT_NEEDED, queuePending: Math.max(0, Math.round(Number(s.mastery.queuePending) || 0)),
        percent: Math.max(0, Math.min(100, Math.round(Number(s.mastery.percent) || 0))), last3Correct: !!s.mastery.last3Correct, met: !!s.mastery.met
      } : { total: Math.max(0, Math.round(Number(s.questionsCompleted) || 0)), correct: Math.max(0, Math.round(Number(s.firstTryCorrect) || 0)), credited: Math.max(0, Math.round(Number(s.questionsCompleted) || 0)), needCorrect: MASTERY_CORRECT_NEEDED, queuePending: 0, percent: 0, last3Correct: false, met: !!s.completed },
      recoveredCount: Math.max(0, Math.round(Number(s.recoveredCount) || 0)), diagnosisCount: Math.max(0, Math.round(Number(s.diagnosisCount) || 0)), teachBack: s.teachBack && typeof s.teachBack === 'object' ? { ok: !!s.teachBack.ok, summary: str(s.teachBack.summary, 400) } : null,
      learned: (Array.isArray(s.learned) ? s.learned : []).map(function (x) { return str(x, 160); }).filter(Boolean).slice(0, 12),
      recapPoints: (Array.isArray(s.recapPoints) ? s.recapPoints : []).map(function (x) { return str(x, 300); }).filter(Boolean).slice(0, 8),
      pastPaper: cleanPastPaperRecord(s.pastPaper),
      attempts: (Array.isArray(s.attempts) ? s.attempts : []).slice(0, 100)
    };
  }
  function cleanPastPaperRecord(p) {
    if (!p || typeof p !== 'object') return { total: 0, attempted: 0, awarded: 0, maxMarks: 0, done: false, questions: [] };
    const qs = (Array.isArray(p.questions) ? p.questions : []).slice(0, 8).map(function (x) {
      const q = x || {};
      return {
        id: str(q.id, 100), number: Math.max(1, Math.round(Number(q.number) || 1)), real: !!q.real, sourceLabel: str(q.sourceLabel, 160),
        prompt: str(q.prompt, 300), marks: Math.max(1, Math.round(Number(q.marks) || 1)), attempted: !!q.attempted,
        awarded: Math.max(0, Math.round(Number(q.awarded) || 0)), total: Math.max(0, Math.round(Number(q.total) || 0)),
        correct: !!q.correct, attempts: Math.max(0, Math.round(Number(q.attempts) || 0))
      };
    });
    return {
      total: Math.max(0, Math.round(Number(p.total) || qs.length)), attempted: Math.max(0, Math.round(Number(p.attempted) || 0)),
      awarded: Math.max(0, Math.round(Number(p.awarded) || 0)), maxMarks: Math.max(0, Math.round(Number(p.maxMarks) || 0)),
      done: !!p.done, questions: qs
    };
  }

  function startDeckSession(session, lesson, progressMap, now) {
    if (!lesson || !lesson.vocabDeck || !VocabDeck) return session;
    return VocabDeck.startSession(session, lesson, progressMap || {}, nowMs(now));
  }
  function recordDeckSession(progressMap, lesson, session, now) {
    if (!lesson || !lesson.vocabDeck || !VocabDeck) return progressMap || {};
    return VocabDeck.updateProgress(progressMap || {}, lesson, session, nowMs(now));
  }

  return {
    startDeckSession: startDeckSession, recordDeckSession: recordDeckSession,
    LEVELS: LEVELS, LEVEL_LABELS: LEVEL_LABELS, MAX_TRIES: MAX_TRIES,
    normLevel: normLevel, levelLabel: levelLabel, normalizeText: normalizeText, stripPunctTight: stripPunctTight, parseNumber: parseNumber,
    normalizeQuestion: normalizeQuestion, normalizeStep: normalizeStep, cleanLesson: cleanLesson, hashLesson: hashLesson, courseBadge: courseBadge,
    resolveTopic: resolveTopic, searchLessons: searchLessons, scoreLesson: scoreLesson, levelFromQuery: levelFromQuery, customLessonsFromState: customLessonsFromState, allAvailableLessons: allAvailableLessons,
    MIN_NORMAL_QUESTIONS: MIN_NORMAL_QUESTIONS, MIN_DRILL_QUESTIONS: MIN_DRILL_QUESTIONS, MASTERY_OVERALL: MASTERY_OVERALL, MASTERY_STREAK: MASTERY_STREAK, MASTERY_CORRECT_NEEDED: MASTERY_CORRECT_NEEDED,
    isDrillLesson: isDrillLesson, isMathsLesson: isMathsLesson, minQuestionsFor: minQuestionsFor, targetQuestionsFor: targetQuestionsFor, masteryStatus: masteryStatus,
    effectiveSteps: effectiveSteps, finalQuestionFor: finalQuestionFor, lessonForSession: lessonForSession, progressInfo: progressInfo, questionHard: questionHard,
    totalSteps: totalSteps, baseTotalSteps: baseTotalSteps, pastPaperCount: pastPaperCount, pathProgress: pathProgress, currentStepNumber: currentStepNumber, stepLabelFor: stepLabelFor, currentQuestion: currentQuestion, currentStep: currentStep,
    ensurePastPaper: ensurePastPaper, pastPaperSummary: pastPaperSummary, pastPaperView: pastPaperView, cleanPastPaperRecord: cleanPastPaperRecord,
    createSession: createSession, markAnswer: markAnswer, markSchemeFor: markSchemeFor, submitAnswer: submitAnswer, advance: advance, summary: summary, cleanHistoryRecord: cleanHistoryRecord,
    displayAnswer: displayAnswer, diagnose: diagnose, teachBackCheck: teachBackCheck,
    exampleShowsAnswer: exampleShowsAnswer, fadeShownAnswer: fadeShownAnswer, hideAnswerInText: hideAnswerInText, answerPhraseNorm: answerPhraseNorm, learnerAnswerText: learnerAnswerText,
    sourceTextHtml: sourceTextHtml, sourceLinkHtml: sourceLinkHtml, keyPointsAsserted: keyPointsAsserted,
    assertedRawClauses: assertedRawClauses, showsDoubt: showsDoubt, teachPointsFor: teachPointsFor
  };
});
