'use strict';
/*
 * Round 39: pure helpers for the real Past papers mode.
 * Pairing PDF names, reading question text/marks and mark-scheme bands from
 * extracted PDF text. No network, no lesson bank, no invented marking.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PastPaperMode = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  function str(v, max) { return String(v == null ? '' : v).replace(/\r\n/g, '\n').trim().slice(0, max || 20000); }
  function normSpace(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function pdfBase(name) { return String(name == null ? '' : name).replace(/^.*[\\/]/, '').replace(/\.pdf$/i, ''); }
  function isPdfName(name) { return /\.pdf$/i.test(String(name == null ? '' : name)); }
  function escapeRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  // Symbol-font private-use codes from exam-board PDFs. 0xF020-0xF0F5 follow
  // the Adobe Symbol Encoding to Unicode table (unicode.org symbol.txt).
  // Edexcel papers also use Wingdings, Wingdings2, Wingdings3 and EuclidExtra,
  // which reuse some of the same private-use codes for different glyphs. The
  // font-specific sets below resolve those conflicts; DEFAULT_PUA covers codes
  // from extracted text when the font name is not available.
  const SYMBOL_PUA = {
    0xF020: ' ', 0xF021: '!', 0xF022: '∀', 0xF023: '#', 0xF024: '∃',
    0xF025: '%', 0xF026: '&', 0xF027: '∋', 0xF028: '(', 0xF029: ')',
    0xF02A: '∗', 0xF02B: '+', 0xF02C: ',', 0xF02D: '−', 0xF02E: '.',
    0xF02F: '/', 0xF030: '0', 0xF031: '1', 0xF032: '2', 0xF033: '3',
    0xF034: '4', 0xF035: '5', 0xF036: '6', 0xF037: '7', 0xF038: '8',
    0xF039: '9', 0xF03A: ':', 0xF03B: ';', 0xF03C: '<', 0xF03D: '=',
    0xF03E: '>', 0xF03F: '?', 0xF040: '≅', 0xF041: 'Α', 0xF042: 'Β',
    0xF043: 'Χ', 0xF044: 'Δ', 0xF045: 'Ε', 0xF046: 'Φ', 0xF047: 'Γ',
    0xF048: 'Η', 0xF049: 'Ι', 0xF04A: 'ϑ', 0xF04B: 'Κ', 0xF04C: 'Λ',
    0xF04D: 'Μ', 0xF04E: 'Ν', 0xF04F: 'Ο', 0xF050: 'Π', 0xF051: 'Θ',
    0xF052: 'Ρ', 0xF053: 'Σ', 0xF054: 'Τ', 0xF055: 'Υ', 0xF056: 'ς',
    0xF057: 'Ω', 0xF058: 'Ξ', 0xF059: 'Ψ', 0xF05A: 'Ζ', 0xF05B: '[',
    0xF05C: '∴', 0xF05D: ']', 0xF05E: '⊥', 0xF05F: '_', 0xF061: 'α',
    0xF062: 'β', 0xF063: 'χ', 0xF064: 'δ', 0xF065: 'ε', 0xF066: 'φ',
    0xF067: 'γ', 0xF068: 'η', 0xF069: 'ι', 0xF06A: 'ϕ', 0xF06B: 'κ',
    0xF06C: 'λ', 0xF06D: 'µ', 0xF06E: 'ν', 0xF06F: 'ο', 0xF070: 'π',
    0xF071: 'θ', 0xF072: 'ρ', 0xF073: 'σ', 0xF074: 'τ', 0xF075: 'υ',
    0xF076: 'ϖ', 0xF077: 'ω', 0xF078: 'ξ', 0xF079: 'ψ', 0xF07A: 'ζ',
    0xF07B: '{', 0xF07C: '|', 0xF07D: '}', 0xF07E: '∼', 0xF0A0: '€',
    0xF0A1: 'ϒ', 0xF0A2: '′', 0xF0A3: '≤', 0xF0A4: '⁄', 0xF0A5: '∞',
    0xF0A6: 'ƒ', 0xF0A7: '♣', 0xF0A8: '♦', 0xF0A9: '♥', 0xF0AA: '♠',
    0xF0AB: '↔', 0xF0AC: '←', 0xF0AD: '↑', 0xF0AE: '→', 0xF0AF: '↓',
    0xF0B0: '°', 0xF0B1: '±', 0xF0B2: '″', 0xF0B3: '≥', 0xF0B4: '×',
    0xF0B5: '∝', 0xF0B6: '∂', 0xF0B7: '•', 0xF0B8: '÷', 0xF0B9: '≠',
    0xF0BA: '≡', 0xF0BB: '≈', 0xF0BC: '…', 0xF0BF: '↵', 0xF0C0: 'ℵ',
    0xF0C1: 'ℑ', 0xF0C2: 'ℜ', 0xF0C3: '℘', 0xF0C4: '⊗', 0xF0C5: '⊕',
    0xF0C6: '∅', 0xF0C7: '∩', 0xF0C8: '∪', 0xF0C9: '⊃', 0xF0CA: '⊇',
    0xF0CB: '⊄', 0xF0CC: '⊂', 0xF0CD: '⊆', 0xF0CE: '∈', 0xF0CF: '∉',
    0xF0D0: '∠', 0xF0D1: '∇', 0xF0D5: '∏', 0xF0D6: '√', 0xF0D7: '⋅',
    0xF0D8: '¬', 0xF0D9: '∧', 0xF0DA: '∨', 0xF0DB: '⇔', 0xF0DC: '⇐',
    0xF0DD: '⇑', 0xF0DE: '⇒', 0xF0DF: '⇓', 0xF0E0: '◊', 0xF0E1: '〈',
    0xF0E5: '∑', 0xF0E6: '⎛', 0xF0E7: '⎜', 0xF0E8: '⎝', 0xF0E9: '⎡',
    0xF0EA: '⎢', 0xF0EB: '⎣', 0xF0EC: '⎧', 0xF0ED: '⎨', 0xF0EE: '⎩',
    0xF0EF: '⎪', 0xF0F1: '〉', 0xF0F2: '∫', 0xF0F3: '⌠', 0xF0F4: '⎮',
    0xF0F5: '⌡', 0xF0F6: '⎞', 0xF0F7: '⎟', 0xF0F8: '⎠', 0xF0F9: '⎤',
    0xF0FA: '⎥', 0xF0FB: '⎦', 0xF0FC: '⎫', 0xF0FD: '⎬', 0xF0FE: '⎭'
  };
  const DEFAULT_PUA = Object.assign({}, SYMBOL_PUA, {
    0xF022: '→', 0xF044: 'Δ', 0xF050: '✓', 0xF072: 'Δ', 0xF083: '⇌',
    0xF084: '≤', 0xF085: '≥', 0xF097: '•', 0xF098: '○', 0xF09F: '•', 0xF0A2: '′',
    0xF0E0: '→', 0xF0EE: '✸', 0xF0FC: '✓',
    0xF8E5: '‾', 0xF8E6: '│', 0xF8E7: '—', 0xF8E8: '®', 0xF8E9: '©', 0xF8EA: '™',
    0xF8EB: '⎛', 0xF8EC: '⎜', 0xF8ED: '⎝', 0xF8EE: '⎡', 0xF8EF: '⎢', 0xF8F0: '⎣',
    0xF8F1: '⎧', 0xF8F2: '⎨', 0xF8F3: '⎩', 0xF8F4: '⎪', 0xF8F5: '⎮', 0xF8F6: '⎞',
    0xF8F7: '⎟', 0xF8F8: '⎠', 0xF8F9: '⎤', 0xF8FA: '⎥', 0xF8FB: '⎦', 0xF8FC: '⎫',
    0xF8FD: '⎬', 0xF8FE: '⎭'
  });
  const WINGDINGS_PUA = { 0xF09F: '•', 0xF0E0: '→', 0xF0FC: '✓' };
  const WINGDINGS2_PUA = { 0xF050: '✓', 0xF097: '•', 0xF098: '○', 0xF0A2: '■', 0xF0EE: '✸' };
  const WINGDINGS3_PUA = { 0xF022: '→', 0xF072: 'Δ' };
  const EUCLID_PUA = Object.assign({}, SYMBOL_PUA, {
    0xF061: '↦', 0xF06F: '°', 0xF083: '⇌', 0xF084: '≤', 0xF085: '≥',
    0xF097: '•', 0xF09F: '•', 0xF0E0: '→', 0xF0FC: '✓'
  });
  function fontPuaSet(fontName) {
    const n = String(fontName == null ? '' : fontName).toLowerCase();
    if (/wingdings\s*2|wingdings2/.test(n)) return WINGDINGS2_PUA;
    if (/wingdings\s*3|wingdings3/.test(n)) return WINGDINGS3_PUA;
    if (/wingdings/.test(n)) return WINGDINGS_PUA;
    if (/euclid|mt-extra/.test(n)) return EUCLID_PUA;
    if (/symbol/.test(n)) return SYMBOL_PUA;
    return null;
  }
  const PUA_RE = /[\u{E000}-\u{F8FF}\u{F0000}-\u{FFFFD}\u{100000}-\u{10FFFD}]/gu;
  function normalisePrivateUse(s, fontName) {
    const fontMap = fontPuaSet(fontName);
    return String(s == null ? '' : s).replace(PUA_RE, function (ch) {
      const cp = ch.codePointAt(0);
      if (fontMap && Object.prototype.hasOwnProperty.call(fontMap, cp)) return fontMap[cp];
      if (Object.prototype.hasOwnProperty.call(DEFAULT_PUA, cp)) return DEFAULT_PUA[cp];
      return '[?]';
    });
  }

  function isMarkSchemeName(name) {
    const n = pdfBase(name);
    return /mark[\s._-]*scheme|marking[\s._-]*scheme|(^|[^a-z0-9])(ms|m\.s\.|msc)([^a-z0-9]|$)/i.test(n);
  }
  function isQuestionPaperName(name) {
    const n = pdfBase(name);
    if (isMarkSchemeName(n)) return false;
    return /(^|[^a-z0-9])(qp|q\.p\.|que)([^a-z0-9]|$)|question[\s._-]*paper|questionpaper|question[\s._-]*book/i.test(n);
  }
  function normalisePairKey(name) {
    return pdfBase(name).toLowerCase()
      .replace(/mark[\s._-]*scheme|marking[\s._-]*scheme/g, ' ')
      .replace(/question[\s._-]*paper|questionpaper|question[\s._-]*book/g, ' ')
      .replace(/(^|[^a-z0-9])(qp|q\.p\.|ms|m\.s\.|msc|que)([^a-z0-9]|$)/g, ' ')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }
  function tokens(s) { return normSpace(s).split(' ').filter(Boolean); }
  function similarity(a, b) {
    const ka = normalisePairKey(a), kb = normalisePairKey(b);
    if (!ka || !kb) return 0;
    if (ka === kb) return 1;
    const ta = tokens(ka), tb = tokens(kb);
    const setB = new Set(tb);
    let common = 0;
    ta.forEach(function (t) { if (setB.has(t)) common += 1; });
    const union = new Set(ta.concat(tb)).size || 1;
    let score = common / union;
    // Similar filenames often differ by a paper number or session token.
    const compactA = ka.replace(/\s+/g, ''), compactB = kb.replace(/\s+/g, '');
    if (compactA.length >= 4 && compactB.length >= 4 && (compactA.indexOf(compactB) >= 0 || compactB.indexOf(compactA) >= 0)) score += 0.35;
    const pa = ka.slice(0, Math.min(ka.length, kb.length));
    const sharedPrefix = pa.split(' ').filter(Boolean).filter(function (t, i) { return tokens(kb)[i] === t; }).length;
    score += Math.min(0.2, sharedPrefix * 0.05);
    return score;
  }
  function paperNumber(name) {
    const raw = pdfBase(name);
    let m = raw.match(/\bpaper[\s._-]*(\d{1,2})(?![0-9])/i);
    if (m) return String(Number(m[1]));
    m = raw.match(/(?:^|[^a-z0-9])(?:qp|q\.p\.|ms|m\.s\.|question[\s._-]*paper|mark[\s._-]*scheme)[\s._-]*(\d{1,2})(?=[^0-9]|$)/i);
    if (m) return String(Number(m[1]));
    return '';
  }
  function paperSeries(name) {
    const pn = paperNumber(name);
    return tokens(normalisePairKey(name)).filter(function (t) {
      if (t === 'paper') return false;
      if (pn && String(Number(t)) === pn) return false;
      return true;
    }).join(' ');
  }
  function suggestMarkScheme(questionName, pdfNames) {
    const list = Array.isArray(pdfNames) ? pdfNames.filter(isPdfName) : [];
    const q = String(questionName == null ? '' : questionName);
    if (!q) return null;
    const qKey = q.replace(/\\/g, '/').toLowerCase();
    const qBase = normalisePairKey(q);
    const qPaper = paperNumber(q);
    const qSeries = paperSeries(q);
    const seen = {};
    let candidates = [];
    list.forEach(function (name) {
      const key = String(name).replace(/\\/g, '/').toLowerCase();
      if (key === qKey || seen[key]) return;
      seen[key] = true;
      if (isQuestionPaperName(name) && !isMarkSchemeName(name)) return;
      const ms = isMarkSchemeName(name);
      const score = similarity(q, name);
      if (!ms && score < 0.75) return;
      const base = normalisePairKey(name);
      const paper = paperNumber(name);
      const series = paperSeries(name);
      candidates.push({
        name: name, ms: ms, score: score, paper: paper,
        baseExact: !!qBase && base === qBase,
        sameSeriesPaper: !!(qPaper && paper && qPaper === paper && qSeries && series && qSeries === series)
      });
    });
    if (!candidates.length) return null;
    // Prefer real mark-scheme files over a loose non-scheme fallback.
    if (candidates.some(function (c) { return c.ms; })) candidates = candidates.filter(function (c) { return c.ms; });
    // A same-number scheme exists: never suggest a different paper number.
    const hasSameNumber = candidates.some(function (c) { return qPaper && c.paper === qPaper; });
    if (hasSameNumber) candidates = candidates.filter(function (c) { return !c.paper || c.paper === qPaper; });
    candidates.sort(function (a, b) {
      if (a.baseExact !== b.baseExact) return a.baseExact ? -1 : 1;
      if (a.sameSeriesPaper !== b.sameSeriesPaper) return a.sameSeriesPaper ? -1 : 1;
      if (a.score !== b.score) return b.score - a.score;
      return String(a.name).localeCompare(String(b.name));
    });
    const best = candidates[0];
    if (!best.ms && best.score < 0.75) return null;
    return best.name;
  }
  function pairingStatus(questionName, schemeName, pdfNames) {
    const q = String(questionName == null ? '' : questionName);
    const s = String(schemeName == null ? '' : schemeName);
    if (!q) return { ok: false, state: 'no-question', suggestion: null, message: 'Choose a question paper PDF first.' };
    if (!isPdfName(q)) return { ok: false, state: 'bad-question', suggestion: null, message: 'Choose a question paper PDF.' };
    if (!s) {
      const suggestion = suggestMarkScheme(q, pdfNames || []);
      return {
        ok: false, state: 'no-scheme', suggestion: suggestion,
        message: suggestion
          ? 'No mark scheme is selected. Suggested match: ' + suggestion + '. Choose it to mark.'
          : 'No mark scheme PDF was found for this question paper. Nothing will be marked without one.'
      };
    }
    if (s === q) return { ok: false, state: 'same-file', suggestion: null, message: 'The mark scheme must be a different PDF from the question paper.' };
    if (!isPdfName(s)) return { ok: false, state: 'bad-scheme', suggestion: null, message: 'Choose a mark scheme PDF.' };
    return { ok: true, state: 'paired', suggestion: null, message: 'Question paper: ' + pdfBase(q) + ' · Mark scheme: ' + pdfBase(s) };
  }

  function splitLines(text) {
    return String(text == null ? '' : text).replace(/\r\n?/g, '\n')
      .split('\n').map(function (l) { return normSpace(l); }).filter(Boolean);
  }
  function isColumnHeaderGroup(lines) {
    if (!Array.isArray(lines) || !lines.length || lines.length > 4) return false;
    const joined = lines.map(function (l) { return normSpace(l); }).join(' ').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (!joined) return false;
    const words = joined.split(' ').filter(Boolean);
    if (!words.length) return false;
    const found = {};
    for (let i = 0; i < words.length; i += 1) {
      let w = words[i];
      // Allow a standalone mark number on a header line, e.g. "Question 5" or "Question (1)".
      if (/^\d{1,3}$/.test(w)) continue;
      // PDF extraction can join a mark number to the word, e.g. "Question1".
      w = w.replace(/^\d+/, '').replace(/\d+$/, '');
      if (w === 'question') found.question = true;
      else if (w === 'number') found.number = true;
      else if (w === 'answer' || w === 'answers') found.answer = true;
      else if (w === 'note' || w === 'notes') found.notes = true;
      else if (w === 'mark' || w === 'marks') found.marks = true;
      else return false;
    }
    return !!(found.question && found.number && found.answer && found.notes && found.marks);
  }
  function isColumnHeaderLine(line) { return isColumnHeaderGroup([line]); }
  function stripTrailingColumnHeader(lines) {
    const out = (lines || []).slice();
    let changed = true;
    while (changed && out.length > 1) {
      changed = false;
      const max = Math.min(4, out.length - 1);
      for (let k = max; k >= 1; k -= 1) {
        if (isColumnHeaderGroup(out.slice(out.length - k))) {
          out.splice(out.length - k, k);
          changed = true;
          break;
        }
      }
    }
    return out;
  }
  function normaliseQuestionToken(q) {
    return String(q == null ? '' : q).trim().replace(/\s+/g, '');
  }
  function questionTokenRe(q) {
    const tok = normaliseQuestionToken(q);
    if (!tok) return null;
    return tok.split('').map(escapeRe).join('\\s*');
  }
  function questionStartRe(q) {
    const t = questionTokenRe(q);
    if (!t) return null;
    return new RegExp('^(?:Question\\s+)?' + t + '(?![0-9A-Za-z])', 'i');
  }
  function lineQuestionNumber(line) {
    const m = String(line || '').match(/^(?:Question\s+)?(\d{1,2})(?:\s*\(([a-z])\)|[.)])?(?:\s|$)/i);
    return m ? { number: m[1], part: m[2] ? m[2].toLowerCase() : '' } : null;
  }
  function looksLikeQuestionStart(line) {
    return !!lineQuestionNumber(line);
  }

  // ----- Round 46: real question parts and drawing-only questions -----
  const DRAWING_SKIP_REASON = 'Needs a drawing, so it is skipped.';
  const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'];
  const ROMAN_RE = /^(?:i{1,3}|iv|v|vi{1,3}|ix|x)$/i;
  function romanNext(token) {
    const i = ROMAN.indexOf(String(token || '').toLowerCase());
    return i >= 0 && i + 1 < ROMAN.length ? ROMAN[i + 1] : '';
  }
  function normPartLabel(value) {
    return String(value == null ? '' : value).toLowerCase()
      .replace(/^\s*question\s*/i, '').replace(/\s+/g, '');
  }
  function isRomanToken(tok) { return ROMAN_RE.test(String(tok || '')); }
  function buildPartInfo(base, letter, roman) {
    const b = String(base || '');
    if (!b) return null;
    const l = String(letter || '').toLowerCase();
    const r = String(roman || '').toLowerCase();
    if (l && !/^[a-z]$/.test(l)) return null;
    if (r && !isRomanToken(r)) return null;
    return { base: b, letter: l, roman: r, label: b + (l ? '(' + l + ')' : '') + (r ? '(' + r + ')' : '') };
  }
  function readLabelTokens(text) {
    let rest = String(text || '');
    const tokens = [];
    while (tokens.length < 2) {
      const m = rest.match(/^\(\s*([a-z]{1,4})\s*\)/i);
      if (!m) break;
      const tok = m[1].toLowerCase();
      // Reject ordinary words in brackets such as "(from)".
      if (!(tok.length === 1 || isRomanToken(tok))) break;
      tokens.push(tok);
      rest = rest.slice(m[0].length).replace(/^\s+/, '');
    }
    return { tokens: tokens, rest: rest };
  }
  function tokensToPartInfo(base, tokens, currentLetter) {
    if (!tokens.length) return buildPartInfo(base, '', '');
    const first = tokens[0], second = tokens[1] || '';
    if (second) {
      if (first.length === 1 && isRomanToken(second)) return buildPartInfo(base, first, second);
      return null;
    }
    // A single (i), (v) or (x) is a roman numeral, never a letter part. Inside
    // a letter part it continues that part, for example 1(a) then (i).
    if (isRomanToken(first)) return buildPartInfo(base, currentLetter || '', first);
    if (first.length === 1) return buildPartInfo(base, first, '');
    return null;
  }
  function partInfo(value) {
    const s = normPartLabel(value);
    if (!s) return null;
    const m = s.match(/^(\d{1,2})(.*)$/);
    if (!m) return null;
    const parsed = readLabelTokens(m[2]);
    if (parsed.rest) return null;
    if (!parsed.tokens.length) return buildPartInfo(m[1], '', '');
    return tokensToPartInfo(m[1], parsed.tokens, '');
  }
  function samePart(a, b) {
    const pa = partInfo(a), pb = partInfo(b);
    return !!(pa && pb && pa.label === pb.label);
  }
  function isPartDescendant(child, parent) {
    const c = partInfo(child), p = partInfo(parent);
    if (!c || !p || c.base !== p.base) return false;
    if (p.letter && c.letter !== p.letter) return false;
    if (p.roman && c.roman !== p.roman) return false;
    return true;
  }
  function partFromLine(line, fallbackBase, currentLetter) {
    const raw = normSpace(line);
    if (!raw) return null;
    const m = raw.match(/^(?:Question\s+)?(\d{1,2})(?=\s|\(|$|[.):])/i);
    if (m) {
      let rest = raw.slice(m[0].length).replace(/^\s+/, '').replace(/^[.)]\s*/, '');
      if (rest.charAt(0) !== '(') return null;
      const parsed = readLabelTokens(rest);
      if (!parsed.tokens.length) return null;
      return tokensToPartInfo(m[1], parsed.tokens, '');
    }
    if (!fallbackBase || raw.charAt(0) !== '(') return null;
    const parsed = readLabelTokens(raw);
    if (!parsed.tokens.length) return null;
    return tokensToPartInfo(String(fallbackBase), parsed.tokens, currentLetter || '');
  }
  // Detect only tasks that need marks made on paper: a graph, diagram, apparatus,
  // circuit or grid. A written question that merely mentions a graph stays in.
  function needsDrawing(text) {
    const s = normSpace(text).toLowerCase();
    if (!s) return false;
    if (/\b(?:complete|finish|label)\s+the\s+(?:diagram|graph|circuit|drawing|figure|axes)\b/.test(s)) return true;
    if (/\b(?:describe|explain|state)\b[^.?!]{0,25}\bhow\b[^.?!]{0,20}\b(?:draw|plot|sketch)\b/.test(s)) return false;
    if (/\b(?:on|use)\s+the\s+grid\s+below\b/.test(s)) return true;
    if (/\b(?:draw|sketch|plot)\b[^.?!]{0,45}\b(?:graph|diagram|apparatus|circuit|sketch|axes|axis|curve|line|grid|shape|structure|molecule|ray|arrow|chart|points?|data)\b/.test(s)) return true;
    if (/\bdraw\s+and\s+label\b/.test(s)) return true;
    if (/\b(?:shade|colour|color)\s+the\s+(?:diagram|graph|circuit|figure|shape)\b/.test(s)) return true;
    return false;
  }
  function isTotalLine(line) {
    let s = normSpace(line);
    if (!s) return false;
    s = s.replace(/^[(\[]\s*/, '').replace(/\s*[)\]]\s*$/, '').replace(/\.\s*$/, '').trim();
    return /^total(?:\s+(?:for|of)\s+(?:(?:this|the)\s+)?(?:question|paper|section)(?:\s+\d+)?)?\s*(?:=|:|-)?\s*\d{1,2}\s*(?:marks?)?$/i.test(s);
  }
  function marksForPartLines(lines) {
    const list = (Array.isArray(lines) ? lines : []).filter(function (l) { return !isTotalLine(l); });
    const first = String(list[0] || '');
    const firstMarks = marksFromText(first);
    if (firstMarks.marksAvailable) return firstMarks;
    return marksFromText(list.join('\n'));
  }
  function splitQuestionBlock(block, qNum) {
    const main = baseQuestionNumber(qNum);
    const requested = partInfo(qNum);
    const stem = [];
    const parts = [];
    let current = null;
    let currentLetter = '';
    (block || []).forEach(function (entry) {
      // A whole-question total line is never part of a part's text or marks.
      if (isTotalLine(entry.line)) { current = null; return; }
      const info = partFromLine(entry.line, main, currentLetter);
      if (info && info.letter) currentLetter = info.letter;
      const isPart = !!(info && info.base === main && (info.letter || info.roman));
      if (isPart) {
        current = { label: info.label, lines: [entry], startLine: entry.lineIndex };
        parts.push(current);
      } else if (current) {
        current.lines.push(entry);
      } else {
        stem.push(entry);
      }
    });
    if (!parts.length) {
      const label = requested ? requested.label : (main || '1');
      parts.push({ label: label, lines: (block || []).slice(), startLine: block && block[0] ? block[0].lineIndex : 0 });
    }
    // A printed parent heading such as 1(a) with no marks and only child parts
    // (i), (ii) is a heading, not an answer part. Do not invent an answer box.
    const leafParts = parts.filter(function (p) {
      const text = p.lines.map(function (x) { return x.line; }).join('\n');
      const mk = marksForPartLines(p.lines.map(function (x) { return x.line; }));
      const hasChild = parts.some(function (q) { return q !== p && isPartDescendant(q.label, p.label) && !isPartDescendant(p.label, q.label); });
      return !hasChild || mk.marksAvailable || needsDrawing(text);
    });
    let chosen = leafParts.length ? leafParts : parts;
    if (requested && (requested.letter || requested.roman)) {
      const exact = chosen.filter(function (p) { return p.label === requested.label; });
      if (exact.length) chosen = exact;
      else {
        const desc = chosen.filter(function (p) { return isPartDescendant(p.label, requested.label); });
        if (desc.length) chosen = desc;
      }
    }
    const built = chosen.map(function (p, i) {
      const lines = p.lines.map(function (x) { return x.line; });
      const text = normalisePrivateUse(lines.join('\n').trim());
      const mk = marksForPartLines(lines);
      const next = chosen[i + 1];
      const endLine = next ? Math.max(p.startLine, next.startLine - 1) : (block && block.length ? block[block.length - 1].lineIndex : p.startLine);
      const skipped = needsDrawing(text);
      return {
        questionNumber: p.label, label: p.label, questionText: text,
        pageIndex: block && block[0] ? block[0].pageIndex : 0,
        startLine: p.startLine, endLine: endLine,
        marksAvailable: mk.marksAvailable, marksRaw: mk.marksRaw,
        skipped: skipped, skipReason: skipped ? DRAWING_SKIP_REASON : ''
      };
    });
    return { parts: built, stemText: normalisePrivateUse(stem.map(function (x) { return x.line; }).join('\n').trim()) };
  }
  function extractQuestionPartsFromPages(pages, qNum) {
    const list = Array.isArray(pages) ? pages : [pages];
    const main = baseQuestionNumber(qNum);
    // A typed label such as 1(a)(ii) still starts at the question 1 line: the
    // paper may print only tail labels (a), (i), (ii) on separate lines.
    const startRe = questionStartRe(main || qNum);
    if (!startRe) return { found: false, errorState: 'no-question', message: 'Type a question number first, for example 1 or 2(b).' };
    for (let pi = 0; pi < list.length; pi += 1) {
      const lines = splitLines(list[pi]);
      for (let li = 0; li < lines.length; li += 1) {
        if (!startRe.test(lines[li])) continue;
        const block = [];
        let stopped = false;
        for (let j = li; j < lines.length; j += 1) {
          if (j > li) {
            const qn = lineQuestionNumber(lines[j]);
            if (qn && String(qn.number) !== String(main)) { stopped = true; break; }
          }
          block.push({ line: lines[j], lineIndex: j, pageIndex: pi });
        }
        const wholeText = normalisePrivateUse(block.map(function (x) { return x.line; }).join('\n').trim());
        const split = splitQuestionBlock(block, qNum);
        const mk = marksFromText(wholeText);
        return {
          found: true, questionNumber: normPartLabel(qNum), mainQuestionNumber: main,
          questionText: wholeText, pageIndex: pi, marksAvailable: mk.marksAvailable, marksRaw: mk.marksRaw,
          stemText: split.stemText, parts: split.parts,
          skippedParts: split.parts.filter(function (p) { return p.skipped; }),
          stoppedAtNextQuestion: stopped
        };
      }
    }
    return { found: false, errorState: 'question-not-found', message: 'Question ' + normaliseQuestionToken(qNum) + ' was not found in the text of this PDF. Choose another page or type the question number as the paper prints it.' };
  }
  function baseQuestionNumber(q) {
    const m = String(q || '').match(/^\s*(\d{1,2})/);
    return m ? m[1] : '';
  }
  function partOfQuestion(q) {
    const m = String(q || '').match(/\(\s*([a-z])\s*\)/i);
    return m ? m[1].toLowerCase() : '';
  }
  function marksFromText(text) {
    const s = String(text || '');
    const re = /(?:\(|\[)\s*(?:total\s+(?:for\s+question\s+\d+\s*[=:]?\s*)?)?(\d{1,2})\s*(?:marks?|mark)?\s*(?:\)|\])/gi;
    let m, last = null;
    while ((m = re.exec(s))) {
      const n = Number(m[1]);
      if (Number.isInteger(n) && n > 0 && n <= 40) last = { marks: n, raw: m[0] };
    }
    if (last) return { marksAvailable: last.marks, marksRaw: last.raw };
    return { marksAvailable: null, marksRaw: '' };
  }
  function extractQuestionFromPages(pages, qNum) {
    const list = Array.isArray(pages) ? pages : [pages];
    const token = partInfo(qNum);
    const whole = extractQuestionPartsFromPages(list, qNum);
    if (!whole.found) return whole;
    if (token && !token.letter && !token.roman) {
      return {
        found: true, questionText: whole.questionText, pageIndex: whole.pageIndex,
        marksAvailable: whole.marksAvailable, marksRaw: whole.marksRaw,
        stoppedAtNextQuestion: whole.stoppedAtNextQuestion,
        parts: whole.parts
      };
    }
    // Round 46: a specific part such as 1(a) or 1(a)(ii) returns only that part.
    const want = token ? token.label : normPartLabel(qNum);
    let part = whole.parts.find(function (p) { return p.label === want; }) || null;
    if (!part && whole.parts.length) part = whole.parts[0];
    if (!part) return whole;
    return {
      found: true, questionText: part.questionText, pageIndex: part.pageIndex,
      marksAvailable: part.marksAvailable, marksRaw: part.marksRaw,
      stoppedAtNextQuestion: whole.stoppedAtNextQuestion,
      part: part, parts: whole.parts
    };
  }
  function countSchemeMarks(lines) {
    let total = 0;
    (lines || []).forEach(function (line) {
      if (isTotalLine(line)) return;
      // Only clear per-point mark tokens at the end of a line: ";1", "(1)", "[1]", or "1 mark".
      const m = line.match(/(?:;\s*(\d{1,2})|\(\s*(\d{1,2})\s*\)|\[\s*(\d{1,2})\s*\]|\b(\d{1,2})\s*marks?)\s*$/i);
      if (m) {
        const n = Number(m[1] || m[2] || m[3] || m[4]);
        if (Number.isInteger(n) && n > 0 && n <= 20) total += n;
      }
    });
    return total > 0 ? total : null;
  }
  function isNextQuestionStart(line, nextLine, main) {
    const qn = lineQuestionNumber(line);
    if (!qn) return false;
    const n = Number(qn.number), m = Number(main);
    // Only the next question number can stop the band. A standalone mark such
    // as "5" inside question 1 is not the next question (2).
    if (!Number.isFinite(n) || !Number.isFinite(m) || n !== m + 1) return false;
    if (qn.part) return true;
    const rest = String(line || '').replace(/^(?:Question\s+)?\d{1,2}\s*[.):]?\s*/i, '').trim();
    if (rest) return true;
    // A bare "2" on its own line can also be a mark (or page number). If the
    // next line is a later part such as "(b)" or "1(b)", the band continues.
    const nx = String(nextLine || '').trim();
    const pm = nx.match(/^(?:\(\s*([a-z])\s*\)|(\d{1,2})\s*\(\s*([a-z])\s*\))/i);
    if (pm) {
      const letter = String(pm[1] || pm[3] || '').toLowerCase();
      const partNum = pm[2] || '';
      if (letter && (letter !== 'a' || (partNum && partNum !== String(m + 1)))) return false;
    }
    // A bare number on its own line inside a scheme (for example "2" as a mark)
    // is not a question heading. Real next questions print 2 with a part or text.
    return false;
  }
  function schemeNodesFromFlat(flat) {
    const nodes = [];
    let base = '';
    let letter = '';
    for (let i = 0; i < flat.length; i += 1) {
      const info = partFromLine(flat[i].line, base, letter);
      if (!info) continue;
      if (info.base !== base) {
        base = info.base;
        letter = info.letter || '';
      } else if (info.letter) {
        letter = info.letter;
      }
      if (!info.letter && !info.roman) continue;
      nodes.push({ info: info, start: i, pageIndex: flat[i].pageIndex });
    }
    return nodes;
  }
  function schemeBandForPart(flat, nodes, requested) {
    const sameBase = nodes.filter(function (n) { return n.info.base === requested.base; });
    if (!sameBase.length) return null;
    let chosen = sameBase.filter(function (n) { return n.info.label === requested.label; });
    if (!chosen.length) {
      // A letter part such as 1(c) may be printed only as child bands (i), (ii).
      chosen = sameBase.filter(function (n) {
        return n.info.label !== requested.label && isPartDescendant(n.info.label, requested.label);
      });
    }
    if (!chosen.length) return null;
    const firstNode = chosen[0];
    const lastIndex = nodes.indexOf(chosen[chosen.length - 1]);
    let end = flat.length;
    for (let k = lastIndex + 1; k < nodes.length; k += 1) {
      const nxt = nodes[k];
      if (nxt.info.base !== requested.base) { end = nxt.start; break; }
      if (!isPartDescendant(nxt.info.label, requested.label)) { end = nxt.start; break; }
    }
    return { start: firstNode.start, end: end, pageIndex: firstNode.pageIndex };
  }
  function extractMarkSchemeFromPages(pages, qNum) {
    const list = Array.isArray(pages) ? pages : [pages];
    const startRe = questionStartRe(qNum);
    const main = baseQuestionNumber(qNum);
    const requested = partInfo(qNum);
    const specific = !!(requested && (requested.letter || requested.roman));
    if (!startRe) return { found: false, errorState: 'no-question', message: 'Type a question number first so OnTask can find the mark scheme band.' };
    const flat = [];
    list.forEach(function (pageText, pi) {
      splitLines(pageText).forEach(function (line) { flat.push({ line: line, pageIndex: pi }); });
    });
    if (specific) {
      // Scheme bands are a nested tree. Real Edexcel papers print the full label
      // once, then only the tail: "1 (a) (i)...", then "(ii)...", then "(b)...".
      const nodes = schemeNodesFromFlat(flat);
      const band = schemeBandForPart(flat, nodes, requested);
      if (!band) return { found: false, errorState: 'scheme-not-found', message: 'The mark scheme band for question ' + normaliseQuestionToken(qNum) + ' was not found in the mark scheme PDF. Nothing will be marked.' };
      const collected = [];
      for (let i = band.start; i < band.end; i += 1) {
        const lineText = flat[i].line;
        if (isColumnHeaderLine(lineText)) continue;
        // A whole-question total is never part of a part's band or marks.
        if (isTotalLine(lineText)) continue;
        collected.push(lineText);
      }
      const schemeLines = stripTrailingColumnHeader(collected).map(normalisePrivateUse);
      const text = schemeLines.join('\n').trim();
      const schemeMarks = countSchemeMarks(schemeLines);
      return { found: true, lines: schemeLines, text: text, pageIndex: band.pageIndex, marksAvailableFromScheme: schemeMarks, requestedPart: requested.label };
    }
    let start = -1;
    for (let i = 0; i < flat.length; i += 1) {
      if (startRe.test(flat[i].line)) { start = i; break; }
    }
    if (start < 0) return { found: false, errorState: 'scheme-not-found', message: 'The mark scheme band for question ' + normaliseQuestionToken(qNum) + ' was not found in the mark scheme PDF. Nothing will be marked.' };
    const collected = [flat[start].line];
    for (let i = start + 1; i < flat.length; i += 1) {
      const lineText = flat[i].line;
      const nextLine = i + 1 < flat.length ? flat[i + 1].line : '';
      if (isNextQuestionStart(lineText, nextLine, main)) break;
      if (isColumnHeaderLine(lineText)) continue;
      collected.push(lineText);
    }
    const schemeLines = stripTrailingColumnHeader(collected).map(normalisePrivateUse);
    const text = schemeLines.join('\n').trim();
    const schemeMarks = countSchemeMarks(schemeLines);
    return { found: true, lines: schemeLines, text: text, pageIndex: flat[start].pageIndex, marksAvailableFromScheme: schemeMarks, requestedPart: requested ? requested.label : '' };
  }
  function hasTextLayer(pages) {
    const list = Array.isArray(pages) ? pages : [pages];
    return list.some(function (p) { return splitLines(p).length > 0; });
  }
  function nextQuestionNumber(qNum) {
    const raw = normaliseQuestionToken(qNum);
    const info = partInfo(raw);
    if (!info) return '';
    if (info.roman) {
      const rn = romanNext(info.roman);
      if (rn) return info.label.replace(/\([^()]*\)$/, '(' + rn + ')');
    }
    if (info.letter) return info.base + '(' + String.fromCharCode(info.letter.charCodeAt(0) + 1) + ')';
    return String(Number(info.base) + 1);
  }
  function examinerLabel(result) {
    const r = result && typeof result === 'object' ? result : {};
    const model = str(r.model || r.aiModel || '', 120);
    if (!model) return '';
    const kind = [r.source, r.provider, r.markedBy, r.marker, r.engine, r.grader, r.method]
      .map(function (v) { return String(v == null ? '' : v); }).join(' ').toLowerCase();
    if (/\b(?:rules?|built[\s_-]*in|builtin|local|offline|fallback)\b/.test(kind)) return '';
    if (/\b(?:built[\s_-]*in|builtin|rules?)\b/i.test(model)) return '';
    return 'Marked by Groq AI · ' + model;
  }

  // ----- Round 45: classify files in a past-papers folder -----
  // The default past-papers folder is read by the main process. These helpers
  // classify one PDF from its file name, folder path and first-page text.
  function plainName(name) {
    return String(name == null ? '' : name).replace(/^.*[\\/]/, '').replace(/\.[a-z0-9]{1,5}$/i, '');
  }
  function normWords(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/[áàâä]/g, 'a').replace(/[éèêë]/g, 'e').replace(/[íìîï]/g, 'i')
      .replace(/[óòôö]/g, 'o').replace(/[úùûü]/g, 'u').replace(/ñ/g, 'n').replace(/ç/g, 'c')
      .replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function wordIn(paddedNorm, phrase) {
    const p = normWords(phrase);
    return !!p && (' ' + paddedNorm + ' ').indexOf(' ' + p + ' ') >= 0;
  }
  const SUBJECT_RULES = [
    { key: 'biology', label: 'Biology', words: ['biology', 'biological', 'bio'], codes: ['4bi1', '4bi0', '8461', '0610', '0970', '1bi0'] },
    { key: 'chemistry', label: 'Chemistry', words: ['chemistry', 'chemical', 'chem'], codes: ['4ch1', '4ch0', '8462', '0620', '0971', '1ch0', '1c', '1cr', '2c', '2cr'] },
    { key: 'physics', label: 'Physics', words: ['physics', 'phys', 'physis'], codes: ['4ph1', '4ph0', '8463', '0625', '0972', '1ph0'] },
    { key: 'fsmq', label: 'FSMQ Additional Maths', words: ['fsmq', 'additional mathematics', 'additional maths'], codes: ['6993'] },
    { key: 'maths', label: 'Maths', words: ['maths', 'mathematics', 'math', 'further mathematics', 'further maths'], codes: ['4ma1', '4ma0', '4mb1', '4pm1', '8300', '1ma1', '0580', '0606', '0607', '9709', 'j560'] },
    { key: 'computer-science', label: 'Computer Science', words: ['computer science', 'computing', 'computer studies', 'information technology', 'ict'], codes: ['8525', '0478', '0984', '1cp2', 'j277', '4cp0'] },
    { key: 'geography', label: 'Geography', words: ['geography', 'geographical', 'geog'], codes: ['8035', '0460', '0976', '1gb0', 'j383', '4ge1'] },
    { key: 'spanish', label: 'Spanish', words: ['spanish', 'espanol', 'span'], codes: ['4sp1', '4sp0', '8698', '0530', '1sp0'] },
    { key: 'english', label: 'English', words: ['english', 'english language', 'english literature'], codes: ['4ea1', '4et1', '8700', '8702', '0500', '0475', '0990', '0992', '1en0', '1et0', 'j351', 'j352'] },
    { key: 'dt', label: 'DT', words: ['design and technology', 'design technology', 'd&t', 'dt', 'product design', 'resistant materials', 'textiles technology', 'graphic products', 'electronic products'], codes: ['8552', '8555', '1dt0', '0445', '0979', 'j310', '4dt0'] },
    { key: 'business', label: 'Business', words: ['business', 'business studies'], codes: ['4bs1', '8132', '0450', '1bs0', 'j204'] },
    { key: 'economics', label: 'Economics', words: ['economics'], codes: ['4ec1', '8136', '0455', '1ec0', 'j205'] },
    { key: 'history', label: 'History', words: ['history'], codes: ['4hi1', '8145', '0470', '1hi0', 'j410'] },
    { key: 'religious-studies', label: 'Religious Studies', words: ['religious studies', 'religious education'], codes: ['8062', '8058', '1rb0', 'j625'] },
    { key: 'psychology', label: 'Psychology', words: ['psychology'], codes: ['8182', '1ps0', 'j203', '9990'] },
    { key: 'sociology', label: 'Sociology', words: ['sociology'], codes: ['8192', '1so0', 'j485', '0495'] },
    { key: 'music', label: 'Music', words: ['music'], codes: ['8271', '1mu0', 'j536'] },
    { key: 'art', label: 'Art and Design', words: ['art and design', 'art & design', 'fine art', 'art'], codes: ['8201', '1ad0', '0400'] },
    { key: 'french', label: 'French', words: ['french', 'francais'], codes: ['4fr1', '8658', '0520', '1fr0'] },
    { key: 'drama', label: 'Drama', words: ['drama', 'theatre studies'], codes: ['8261', '1dr0', 'j316'] },
    { key: 'latin', label: 'Latin', words: ['latin'], codes: ['j282'] },
    { key: 'pe', label: 'PE', words: ['physical education', 'pe'], codes: ['8582', '1pe0', '0413'] }
  ];
  function subjectRuleMatches(rule, sourceNorm) {
    const toks = sourceNorm ? sourceNorm.split(' ') : [];
    for (let i = 0; i < rule.words.length; i += 1) {
      if (wordIn(sourceNorm, rule.words[i])) return true;
    }
    for (let i = 0; i < rule.codes.length; i += 1) {
      const code = rule.codes[i];
      for (let j = 0; j < toks.length; j += 1) {
        const t = toks[j];
        if (t === code || (code.length >= 4 && t.indexOf(code) === 0 && t.length <= code.length + 2)) return true;
      }
    }
    return false;
  }
  function detectSubject(name, relPath, text) {
    const sources = [
      { weight: 4, norm: normWords(text) },
      { weight: 2, norm: normWords(relPath) },
      { weight: 1, norm: normWords(name) }
    ];
    let best = { key: 'other', label: 'Other', score: 0 };
    SUBJECT_RULES.forEach(function (rule) {
      let score = 0;
      sources.forEach(function (src) {
        if (src.norm && subjectRuleMatches(rule, src.norm)) score += src.weight;
      });
      if (score > best.score) best = { key: rule.key, label: rule.label, score: score };
    });
    return { key: best.key, label: best.label };
  }
  function isClearlyNotPaperName(name) {
    const base = normWords(plainName(name));
    if (!base) return false;
    const padded = ' ' + base + ' ';
    if (/(?:^| )(?:revision|revise|notes?|summary|summaries|mindmap|mind map|knowledge organiser|knowledge organizer|flashcards?|checklist|check list|formula|formulae|equation sheet|equations sheet|data sheet|specification|syllabus|spec|worksheet|work sheet|contents|glossary|vocab|vocabulary|textbook|revision guide|revision list|revision booklet|topic booklet|topic review|topic list|topic notes|practice|practise|mock)(?: |$)/.test(padded)) return true;
    // Examiner reports and grade boundaries are not question papers.
    if (/(?:^| )(?:er|exam report|examiner report|examiners report|grade boundaries?)(?: |$)/.test(padded)) return true;
    // Revision, exam-technique and study-skills booklets are not question papers.
    if (/(?:^| )(?:exam technique|exam skills|aiming for|dealing with|difficult topics|drawing diagrams|explaining processes|extendened|extended writing|geographical skills|geographical terms|knowing your|command words|map work|spag|using geographical|using statistics|statistics and graphs|writing good|case study answers|wider world)(?: |$)/.test(padded)) return true;
    if (/(?:^| )booklet(?: |$)/.test(padded) && !/(?:^| )(?:question booklet|question paper|exam paper|examination paper|past paper)(?: |$)/.test(padded)) return true;
    return false;
  }
  function isClearlyNotPaperText(text) {
    const t = normWords(text);
    if (!t) return false;
    const padded = ' ' + t + ' ';
    return /(?:^| )(?:revision notes|revision guide|revision list|revision booklet|knowledge organiser|knowledge organizer|topic booklet|formula sheet|equation sheet|equations sheet|data sheet|specification|syllabus|worksheet|work sheet|key words|glossary|contents|exam report|examiner report|examiners report|exam technique|exam skills|geographical skills|spag)(?: |$)/.test(padded);
  }
  function hasMarkSchemeText(text) {
    const t = String(text == null ? '' : text).slice(0, 4000);
    return /\bmark(?:ing)?[\s/_-]*scheme\b/i.test(t) || /\bmarks?\s*\/\s*notes?\b/i.test(t) || /\bquestion\s+number\b[\s\S]{0,80}\banswer\b[\s\S]{0,80}\bmarks?\b/i.test(t);
  }
  function examCoverScore(text) {
    const t = normWords(text);
    if (!t) return 0;
    let score = 0;
    const strong = [
      /\btime allowed\b/, /\btotal marks?\b/, /\bcandidate (?:number|name)\b/, /\bcent(?:re|er) number\b/,
      /\banswer all (?:the )?questions\b/, /\banswer one (?:of the )?questions\b/, /\binstructions to candidates\b/,
      /\bpaper reference\b/, /\bdo not write (?:in|outside|on)\b/, /\bturn over\b/, /\bexamination paper\b/,
      /\bquestion paper\b/, /\btime \d/, /\bduration\b/,
      /\bpearson edexcel\b/, /\bedexcel\b/, /\baqa\b/, /\bocr\b/, /\bcambridge (?:international|assessment)\b/, /\bcambridge igcse\b/, /\bccea\b/, /\bwjec\b/, /\beduqas\b/
    ];
    strong.forEach(function (re) { if (re.test(t)) score += 2; });
    const weak = [/\binstructions?\b/, /\binformation\b/, /\badvice\b/, /\bmaterials\b/, /\byou must have\b/, /\bcalculator\b/, /\btotal for question\b/, /\bmarks? for\b/];
    weak.forEach(function (re) { if (re.test(t)) score += 1; });
    if (/\b(?:igcse|gcse|international gcse)\b/.test(t)) score += 1;
    return score;
  }
  function namePaperSignals(name) {
    const base = normWords(plainName(name));
    const padded = ' ' + base + ' ';
    const hard = /(?:^| )(?:qp|q p|que|question paper|questionpaper|question book|question booklet|exam paper|examination paper|past paper|past exam|trial paper|trial exam)(?: |$)/.test(padded);
    const year = /(?:^| )(?:19|20)\d{2}(?: |$)/.test(padded);
    const month = /(?:^| )(?:jan|january|feb|february|mar|march|apr|april|may|june|jun|july|jul|aug|august|sep|sept|september|oct|october|nov|november|dec|december|winter|summer|spring|autumn)(?: |$)/.test(padded);
    const coreExt = /(?:^| )(?:core|ext|extension)(?: |$)/.test(padded);
    const examCode = /(?:^| )(?:1c|1cr|2c|2cr)(?: |$)/.test(padded);
    const paperWord = /(?:^| )paper(?: |$)/.test(padded) || coreExt || (examCode && !!(year || month));
    const context = year || month || examCode || /(?:^| )paper [0-9][a-z]?(?: |$)/.test(padded) || coreExt;
    return { hard: hard, paperWord: paperWord, context: context };
  }
  function pathLooksLikeSchemeFolder(filePath) {
    const bits = String(filePath == null ? '' : filePath).replace(/\\/g, '/').split('/');
    bits.pop();
    return bits.some(function (seg) { return /^(?:mark schemes?|marking schemes?|markschemes?|ms|m s)$/.test(normWords(seg)); });
  }
  function pathLooksLikeExamTechniqueFolder(filePath) {
    const bits = String(filePath == null ? '' : filePath).replace(/\\/g, '/').split('/');
    bits.pop();
    return bits.some(function (seg) {
      const n = normWords(seg);
      return /(?:^| )exam technique(?: |$)/.test(' ' + n + ' ') || /(?:^| )exam skills(?: |$)/.test(' ' + n + ' ');
    });
  }
  function classifyPaperFile(name, filePath, text) {
    const base = plainName(name);
    const rel = String(filePath == null ? '' : filePath);
    const body = String(text == null ? '' : text);
    const subj = detectSubject(base, rel, body);
    const out = { subject: subj.key, subjectLabel: subj.label };
    if (!base) return Object.assign({ kind: 'skip', reason: 'not-exam-question-paper' }, out);
    const signals = namePaperSignals(base);
    if (isMarkSchemeName(base) || (pathLooksLikeSchemeFolder(rel) && !signals.hard)) {
      return Object.assign({ kind: 'mark-scheme', reason: 'mark-scheme' }, out);
    }
    if (isClearlyNotPaperName(base)) return Object.assign({ kind: 'skip', reason: 'not-exam-question-paper' }, out);
    if (pathLooksLikeExamTechniqueFolder(rel)) return Object.assign({ kind: 'skip', reason: 'not-exam-question-paper' }, out);
    if (signals.hard) return Object.assign({ kind: 'paper', reason: 'exam-question-paper' }, out);
    if (hasMarkSchemeText(body)) return Object.assign({ kind: 'mark-scheme', reason: 'mark-scheme' }, out);
    const softPaper = signals.paperWord && (signals.context || subj.key !== 'other');
    if (isClearlyNotPaperText(body) && !softPaper) return Object.assign({ kind: 'skip', reason: 'not-exam-question-paper' }, out);
    if (examCoverScore(body) >= 4) return Object.assign({ kind: 'paper', reason: 'exam-question-paper' }, out);
    if (softPaper) return Object.assign({ kind: 'paper', reason: 'exam-question-paper' }, out);
    return Object.assign({ kind: 'skip', reason: 'not-exam-question-paper' }, out);
  }
  function dirOfRel(rel) {
    const p = String(rel == null ? '' : rel).replace(/\\/g, '/');
    const i = p.lastIndexOf('/');
    return i >= 0 ? p.slice(0, i) : '';
  }
  function buildPastPaperLibrary(entries) {
    const src = Array.isArray(entries) ? entries : [];
    const items = src.map(function (entry, idx) {
      const e = entry && typeof entry === 'object' ? entry : {};
      const name = String(e.name || '');
      const rel = String(e.rel || e.path || name).replace(/\\/g, '/');
      const subfolder = e.subfolder != null ? String(e.subfolder) : dirOfRel(rel);
      const cls = classifyPaperFile(name, rel, e.text || '');
      return {
        _idx: idx, name: name, rel: rel, subfolder: subfolder,
        path: String(e.path || ''), size: Number(e.size) || 0, mtimeMs: Number(e.mtimeMs) || 0,
        kind: cls.kind, reason: cls.reason, subject: cls.subject, subjectLabel: cls.subjectLabel
      };
    });
    const papers = items.filter(function (x) { return x.kind === 'paper'; });
    const schemes = items.filter(function (x) { return x.kind === 'mark-scheme'; });
    const paired = {};
    const used = {};
    function sameFolder(a, b) { return String(a.subfolder || '').toLowerCase() === String(b.subfolder || '').toLowerCase(); }
    function pairKey(x) { return normalisePairKey(x.name) || normalisePairKey(x.rel); }
    // 1. Exact base match in the same subfolder.
    papers.forEach(function (p) {
      const k = pairKey(p);
      if (!k) return;
      const hit = schemes.find(function (s) { return !used[s._idx] && sameFolder(p, s) && pairKey(s) === k; });
      if (hit) { paired[p._idx] = hit; used[hit._idx] = true; }
    });
    // 2. Exact base match across folders, only when unique on both sides.
    const paperKeys = {};
    papers.forEach(function (p) { const k = pairKey(p); if (k) paperKeys[k] = (paperKeys[k] || 0) + 1; });
    const schemeKeys = {};
    schemes.forEach(function (s) { const k = pairKey(s); if (k) schemeKeys[k] = (schemeKeys[k] || 0) + 1; });
    papers.forEach(function (p) {
      if (paired[p._idx]) return;
      const k = pairKey(p);
      if (!k || paperKeys[k] !== 1 || schemeKeys[k] !== 1) return;
      const hit = schemes.find(function (s) { return !used[s._idx] && pairKey(s) === k; });
      if (hit) { paired[p._idx] = hit; used[hit._idx] = true; }
    });
    // 2b. Trial/school papers in one folder often shorten the MS name to just
    // the paper number (for example "Paper 1 TRIAL MS"). Pair a unique same-folder
    // match on paper number when both names look like trial/exam files.
    function trialish(x) { return /\btrial\b/i.test(pdfBase(x.name)); }
    papers.forEach(function (p) {
      if (paired[p._idx]) return;
      const pn = paperNumber(p.name);
      if (!pn) return;
      const pool = schemes.filter(function (s) {
        if (used[s._idx] || !sameFolder(p, s) || paperNumber(s.name) !== pn) return false;
        return (trialish(p) && trialish(s)) || similarity(p.name, s.name) >= 0.25;
      });
      if (pool.length !== 1) return;
      paired[p._idx] = pool[0]; used[pool[0]._idx] = true;
    });
    // 3. Close filename match within the same folder or subject.
    papers.forEach(function (p) {
      if (paired[p._idx]) return;
      const pool = schemes.filter(function (s) {
        if (used[s._idx]) return false;
        if (sameFolder(p, s)) return true;
        return p.subject !== 'other' && s.subject === p.subject;
      }).sort(function (a, b) { return (sameFolder(p, a) ? 0 : 1) - (sameFolder(p, b) ? 0 : 1); });
      if (!pool.length) return;
      const pick = suggestMarkScheme(p.name, pool.map(function (s) { return s.name; }));
      if (!pick) return;
      const hit = pool.find(function (s) { return s.name === pick; });
      if (!hit || similarity(p.name, hit.name) < 0.75) return;
      paired[p._idx] = hit; used[hit._idx] = true;
    });
    // 4. Duplicate copies of the same paper in another folder (same base name)
    // share the already-paired mark scheme instead of losing it to a duplicate.
    papers.forEach(function (p) {
      if (paired[p._idx]) return;
      const k = pairKey(p);
      if (!k) return;
      const twin = papers.find(function (q) { return q !== p && paired[q._idx] && pairKey(q) === k; });
      if (twin) paired[p._idx] = paired[twin._idx];
    });
    function meta(x) {
      return { name: x.name, rel: x.rel, subfolder: x.subfolder, path: x.path, size: x.size, mtimeMs: x.mtimeMs };
    }
    const outPapers = papers.map(function (p) {
      const s = paired[p._idx] || null;
      const scheme = s ? Object.assign(meta(s), { kind: 'mark-scheme', role: 'mark-scheme', subject: p.subject, subjectLabel: p.subjectLabel, reason: s.reason, paperRel: p.rel }) : null;
      return Object.assign(meta(p), { kind: 'paper', role: 'paper', subject: p.subject, subjectLabel: p.subjectLabel, reason: p.reason, scheme: scheme, schemeRel: scheme ? scheme.rel : '' });
    });
    const files = [];
    const addedSchemes = {};
    outPapers.forEach(function (p) {
      const f = Object.assign({}, p);
      const scheme = f.scheme;
      delete f.scheme;
      files.push(f);
      if (scheme && !addedSchemes[scheme.rel]) { addedSchemes[scheme.rel] = true; files.push(scheme); }
    });
    const pairedIdx = {};
    papers.forEach(function (p) { if (paired[p._idx]) pairedIdx[paired[p._idx]._idx] = true; });
    const skipped = [];
    items.forEach(function (x) {
      if (x.kind === 'paper') return;
      if (x.kind === 'mark-scheme' && pairedIdx[x._idx]) return;
      skipped.push(Object.assign(meta(x), {
        kind: x.kind, subject: x.subject, subjectLabel: x.subjectLabel,
        reason: x.kind === 'mark-scheme' ? 'unpaired-mark-scheme' : x.reason
      }));
    });
    const counts = {};
    outPapers.forEach(function (p) {
      if (!counts[p.subject]) counts[p.subject] = { key: p.subject, label: p.subjectLabel, count: 0 };
      counts[p.subject].count += 1;
    });
    const subjects = Object.keys(counts).map(function (k) { return counts[k]; })
      .sort(function (a, b) { return b.count - a.count || a.label.localeCompare(b.label); });
    const pairedCount = Object.keys(addedSchemes).length;
    return {
      files: files,
      papers: outPapers,
      subjects: subjects,
      skipped: skipped,
      summary: { totalScanned: items.length, papersKept: outPapers.length, markSchemesPaired: pairedCount, filesSkipped: skipped.length }
    };
  }

  return {
    isPdfName: isPdfName, isMarkSchemeName: isMarkSchemeName, isQuestionPaperName: isQuestionPaperName,
    normalisePairKey: normalisePairKey, similarity: similarity, paperNumber: paperNumber, paperSeries: paperSeries,
    suggestMarkScheme: suggestMarkScheme, pairingStatus: pairingStatus,
    splitLines: splitLines, questionStartRe: questionStartRe, lineQuestionNumber: lineQuestionNumber,
    marksFromText: marksFromText, extractQuestionFromPages: extractQuestionFromPages,
    extractQuestionPartsFromPages: extractQuestionPartsFromPages, splitQuestionBlock: splitQuestionBlock,
    parseQuestionLabel: partInfo, partInfo: partInfo, samePart: samePart, isPartDescendant: isPartDescendant,
    partFromLine: partFromLine, isTotalLine: isTotalLine,
    needsDrawing: needsDrawing, DRAWING_SKIP_REASON: DRAWING_SKIP_REASON,
    extractMarkSchemeFromPages: extractMarkSchemeFromPages, countSchemeMarks: countSchemeMarks, isColumnHeaderLine: isColumnHeaderLine,
    isColumnHeaderGroup: isColumnHeaderGroup,
    hasTextLayer: hasTextLayer, nextQuestionNumber: nextQuestionNumber, pdfBase: pdfBase,
    normalisePrivateUse: normalisePrivateUse, examinerLabel: examinerLabel,
    classifyPaperFile: classifyPaperFile, buildPastPaperLibrary: buildPastPaperLibrary,
    detectSubject: detectSubject, isClearlyNotPaperName: isClearlyNotPaperName
  };
});
