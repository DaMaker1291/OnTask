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
  // Round 49: rebuild page text in visual reading order. Some PDFs (school
  // mock papers in particular) draw part labels and mark lines before the
  // question body in the content stream, so raw item order mixes up parts.
  function pageTextFromItems(items, opts) {
    const list = Array.isArray(items) ? items : [];
    const normalise = opts && typeof opts.normalise === 'function' ? opts.normalise : function (it) { return String(it && it.str != null ? it.str : ''); };
    const rows = [];
    let fallback = '';
    list.forEach(function (it, index) {
      if (!it || typeof it.str !== 'string') return;
      let text = '';
      try { text = String(normalise(it) || ''); } catch (e) { text = it.str; }
      if (!text) return;
      fallback += text;
      const tr = Array.isArray(it.transform) ? it.transform : [];
      const x = Number(tr[4]);
      const y = Number(tr[5]);
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      const h = Number(it.height) > 0 ? Number(it.height) : Math.abs(Number(tr[3]) || 10);
      const w = Number(it.width) || 0;
      let row = null;
      let bestDy = Infinity;
      for (let r = 0; r < rows.length; r += 1) {
        const dy = Math.abs(rows[r].y - y);
        if (dy <= Math.max(2.5, Math.min(h, rows[r].h) * 0.45) && dy < bestDy) { row = rows[r]; bestDy = dy; }
      }
      if (!row) { row = { y: y, h: h, items: [] }; rows.push(row); }
      row.items.push({ str: text, x: x, w: w, h: h, index: index });
    });
    if (!rows.length) return fallback.replace(/\r\n?/g, '\n').trim();
    rows.sort(function (a, b) { return b.y - a.y; });
    const lines = [];
    rows.forEach(function (row) {
      row.items.sort(function (a, b) { return a.x - b.x || a.index - b.index; });
      let line = '';
      let prev = null;
      row.items.forEach(function (it) {
        if (prev && line && !/\s$/.test(line) && !/^\s/.test(it.str)) {
          const gap = it.x - (prev.x + prev.w);
          if (gap > Math.max(1.5, Math.min(prev.h, it.h) * 0.18)) line += ' ';
        }
        line += it.str;
        prev = it;
      });
      line = line.replace(/[ \t]+$/g, '');
      if (line.trim()) lines.push(line);
    });
    return lines.join('\n');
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
    return String(q == null ? '' : q).trim()
      .replace(/^question\s+/i, '').replace(/^q(?=\s*\d)/i, '')
      .replace(/\s+/g, '');
  }
  function questionTokenRe(q) {
    const tok = normaliseQuestionToken(q);
    if (!tok) return null;
    return '(?:0\\s*)?' + tok.split('').map(escapeRe).join('\\s*');
  }
  function questionStartRe(q) {
    const t = questionTokenRe(q);
    if (!t) return null;
    return new RegExp('^(?:box\\s*)?(?:Question\\s+|Q\\s*)?' + t + '(?![0-9A-Za-z])', 'i');
  }
  function normaliseBaseDigits(value) {
    const s = String(value == null ? '' : value).replace(/^0+(?=\d)/, '');
    return /^\d{1,2}$/.test(s) && s !== '0' ? s : '';
  }
  // Read the question number and any part path at the start of a printed line.
  // Handles "3", "3(a)", "Q1 This question...", AQA two-digit numbers such as
  // "0 1 . 1" and "1 4 . 1", and AQA mark-scheme dotted labels like "01.1".
  function parseLineLabelPrefix(line) {
    const raw = normSpace(line);
    if (!raw) return null;
    let s = raw.replace(/^box(?=\s*\d)\s*/i, '');
    const prefix = s.match(/^(?:Question\s+|Q(?=\s*\d))/i);
    if (prefix) s = s.slice(prefix[0].length).replace(/^\s+/, '');
    let m = s.match(/^(\d)\s+(\d)\s+\.\s*(\d(?:\s+\d)?|\d{1,2})(?=\s|$|[):])/);
    if (m) {
      const base = normaliseBaseDigits(m[1] + m[2]);
      const dot = normaliseBaseDigits(m[3].replace(/\s+/g, ''));
      if (base && dot) return { base: base, dot: dot, rest: s.slice(m[0].length), raw: raw };
    }
    m = s.match(/^(\d)\s+(\d)(?=\s+[\u2018\u2019\u201c\u201d"'(]?[A-Za-z])/);
    if (m) {
      const base = normaliseBaseDigits(m[1] + m[2]);
      if (base) return { base: base, dot: '', rest: s.slice(m[0].length), raw: raw };
    }
    m = s.match(/^0*(\d{1,2})\.0*(\d{1,2})(?=\s|$|[):])/);
    if (m) {
      const base = normaliseBaseDigits(m[1]);
      const dot = normaliseBaseDigits(m[2]);
      const rawBase = m[0].slice(0, m[0].indexOf('.'));
      const rest = s.slice(m[0].length);
      const restTrim = rest.replace(/^\s+/, '');
      const leadingZero = rawBase.length > 1 && rawBase.charAt(0) === '0';
      if (base && dot && Number(dot) <= 20 && (leadingZero || /^[A-Z\u2018\u2019\u201c\u201d"'\u2713]/.test(restTrim))) {
        return { base: base, dot: dot, rest: rest, raw: raw };
      }
      if (!/^[A-Za-z]/.test(restTrim)) return null;
    }
    m = s.match(/^0*(\d{1,2})(?=\s|$|\(|\)|\.(?![0-9])|:|;|,)/);
    if (!m) return null;
    const base = normaliseBaseDigits(m[1]);
    if (!base) return null;
    return { base: base, dot: '', rest: s.slice(m[0].length), raw: raw };
  }
  function lineQuestionNumber(line) {
    const parsed = parseLineLabelPrefix(line);
    if (!parsed) return null;
    const toks = readLabelTokens(parsed.rest || '');
    let part = '';
    if (toks.tokens.length) part = toks.tokens[0];
    return { number: parsed.base, dot: parsed.dot || '', part: part };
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
      .replace(/^\s*question\s+/i, '').replace(/^\s*q(?=\s*\d)/i, '')
      .replace(/\s+/g, '');
  }
  function isRomanToken(tok) { return ROMAN_RE.test(String(tok || '')); }
  function buildPartInfo(base, letter, roman, dot) {
    const b = normaliseBaseDigits(base);
    if (!b) return null;
    const l = String(letter || '').toLowerCase();
    const r = String(roman || '').toLowerCase();
    const d = dot != null && dot !== '' ? normaliseBaseDigits(dot) : '';
    if (dot != null && dot !== '' && !d) return null;
    if (l && !/^[a-z]$/.test(l)) return null;
    if (r && !isRomanToken(r)) return null;
    if (d && (l || r)) return null;
    return { base: b, dot: d, letter: l, roman: r, label: b + (d ? '.' + d : '') + (l ? '(' + l + ')' : '') + (r ? '(' + r + ')' : '') };
  }
  function readLabelTokens(text) {
    let rest = String(text || '').replace(/^\s+/, '');
    const tokens = [];
    while (tokens.length < 2) {
      // Accept both "(c)" and closing-paren labels such as "c)" and "b)(i)".
      // Labels are lower-case; an upper-case token such as "O)" is formula text.
      let m = rest.match(/^\(\s*([a-z]{1,4})\s*\)/);
      if (!m) m = rest.match(/^([a-z]{1,4})\s*\)/);
      if (!m) break;
      const tok = m[1].toLowerCase();
      // Reject ordinary words in brackets such as "(from)".
      if (!(tok.length === 1 || isRomanToken(tok))) break;
      const after = rest.slice(m[0].length);
      // "(i), or by..." is a sentence reference, not a part label.
      if (/^\s*[,;:]/.test(after)) break;
      // A state symbol such as "(l) + ..." in a chemical equation is not a part.
      if ((tok === 'l' || tok === 's' || tok === 'g') && /^\s*(?:[+\u2192\u21d2\u27f6]|->)/.test(after)) break;
      tokens.push(tok);
      rest = after.replace(/^\s+/, '');
    }
    return { tokens: tokens, rest: rest };
  }
  function tokensToPartInfo(base, tokens, currentLetter, dot) {
    const d = dot || '';
    if (!tokens.length) return buildPartInfo(base, '', '', d);
    const first = tokens[0], second = tokens[1] || '';
    if (second) {
      if (first.length === 1 && isRomanToken(second)) return buildPartInfo(base, first, second);
      return null;
    }
    // A single (i), (v) or (x) is normally a roman numeral. Inside a letter
    // part it continues that part, for example 1(a) then (i). But after (h)
    // the next letter part is (i): Spanish and UKChO papers run a..j.
    if (isRomanToken(first)) {
      if (currentLetter && first.length === 1 && first === String.fromCharCode(currentLetter.charCodeAt(0) + 1)) {
        return buildPartInfo(base, first, '');
      }
      return buildPartInfo(base, currentLetter || '', first);
    }
    if (first.length === 1) return buildPartInfo(base, first, '');
    return null;
  }
  function partInfo(value) {
    const s = normPartLabel(value);
    if (!s) return null;
    const m = s.match(/^0*(\d{1,2})(?:\.0*(\d{1,2}))?(.*)$/);
    if (!m) return null;
    const base = normaliseBaseDigits(m[1]);
    if (!base) return null;
    const dot = m[2] ? normaliseBaseDigits(m[2]) : '';
    if (m[2] && !dot) return null;
    const parsed = readLabelTokens(m[3] || '');
    if (parsed.rest) return null;
    if (!parsed.tokens.length) return buildPartInfo(base, '', '', dot);
    return tokensToPartInfo(base, parsed.tokens, '', dot);
  }
  function samePart(a, b) {
    const pa = partInfo(a), pb = partInfo(b);
    return !!(pa && pb && pa.label === pb.label);
  }
  function isPartDescendant(child, parent) {
    const c = partInfo(child), p = partInfo(parent);
    if (!c || !p || c.base !== p.base) return false;
    if (p.dot && c.dot !== p.dot) return false;
    if (p.dot && (c.letter || c.roman)) return false;
    // A top-level roman label such as 2(i) is not the parent of 2(e)(i).
    if (p.roman && !p.letter && c.letter) return false;
    if (p.letter && c.letter !== p.letter) return false;
    if (p.roman && c.roman !== p.roman) return false;
    if ((p.letter || p.roman) && c.dot) return false;
    return true;
  }
  function partFromLine(line, fallbackBase, currentLetter) {
    const raw = normSpace(line);
    if (!raw) return null;
    const parsed = parseLineLabelPrefix(raw);
    if (parsed) {
      let rest = (parsed.rest || '').replace(/^\s+/, '');
      if (rest.charAt(0) === '.' || rest.charAt(0) === ')' || rest.charAt(0) === ':') rest = rest.slice(1).replace(/^\s+/, '');
      const toks = readLabelTokens(rest);
      if (parsed.dot) {
        if (toks.tokens.length) return tokensToPartInfo(parsed.base, toks.tokens, '', parsed.dot);
        return buildPartInfo(parsed.base, '', '', parsed.dot);
      }
      if (!toks.tokens.length) return null;
      return tokensToPartInfo(parsed.base, toks.tokens, '');
    }
    if (!fallbackBase) return null;
    if (!/^[([a-z]/i.test(raw)) return null;
    const toks = readLabelTokens(raw);
    if (!toks.tokens.length) return null;
    return tokensToPartInfo(String(fallbackBase), toks.tokens, currentLetter || '');
  }
  // Lines that are paper furniture rather than question text: page numbers,
  // paper codes, running headers and footers, section headings and instructions.
  function buildPageContexts(pages) {
    const pageLines = pages.map(function (p) { return splitLines(p); });
    const marginKeys = pageLines.map(function (lines) {
      const keys = {};
      const n = lines.length;
      const top = Math.min(8, n);
      const bottomFrom = Math.max(0, n - 4);
      for (let i = 0; i < top; i += 1) keys[normSpace(lines[i]).toLowerCase()] = true;
      for (let i = bottomFrom; i < n; i += 1) keys[normSpace(lines[i]).toLowerCase()] = true;
      return keys;
    });
    const repeat = {};
    marginKeys.forEach(function (keys) {
      Object.keys(keys).forEach(function (k) { repeat[k] = (repeat[k] || 0) + 1; });
    });
    return pageLines.map(function (lines, pi) {
      const n = lines.length;
      return lines.map(function (line, li) {
        const isTop = li < Math.min(8, n);
        const isBottom = li >= Math.max(0, n - 4);
        const key = normSpace(line).toLowerCase();
        return {
          line: line, lineIndex: li, pageIndex: pi, pageLineCount: n,
          prevLine: li > 0 ? lines[li - 1] : '',
          nextLine: li + 1 < n ? lines[li + 1] : '',
          next2Line: li + 2 < n ? lines[li + 2] : '',
          isTop: isTop, isBottom: isBottom, isMargin: isTop || isBottom,
          repeatedMargin: (repeat[key] || 0) >= 2 && (isTop || isBottom)
        };
      });
    });
  }
  function isQuestionPaperBoilerplate(meta) {
    const s = normSpace(meta.line);
    if (!s) return true;
    const low = s.toLowerCase();
    if (/^(?:turn over\b.*|please turn over\b.*|blank page|end of (?:paper|examination|question paper)|copyright.*|[\u00a9].*|do not (?:write|turn over).*|answer (?:all|every) questions\.?|answer (?:all|every) questions in (?:this|each) section\.?)$/i.test(s)) return true;
    if (/^question \d{1,2} (?:continues|is continued) on the (?:next|following) page\.?$/i.test(s)) return true;
    if (/^(?:there are no questions printed on this page|do not write on this page|answer in the spaces provided|extra space\b.*)$/i.test(s)) return true;
    if (/^[._\u2026\-\s]{3,}$/.test(s)) return true;
    if (/^\(\s*0*(\d{1,3})\s*\)$/.test(s)) {
      const digits = s.replace(/\D/g, '');
      const num = Number(digits);
      const edge = meta.lineIndex <= 2 || meta.lineIndex >= meta.pageLineCount - 2;
      // Printed AQA page numbers are (03), (04), ... at the page edge; do not
      // mistake a part mark such as (1) or (3) for a page number.
      if (edge && num === meta.pageIndex + 1 && (/^0\d+$/.test(digits) || num >= 10)) return true;
    }
    if (meta.isMargin && (/(?:savemyexams\.com|save\s*my\s*exams)/i.test(s) || /^(?:\u00a9|copyright\b)/i.test(s))) return true;
    if (/^(?:section|SECTION|part|PART)\s+[A-Z0-9]{1,3}\b/.test(s) && s.length <= 60 && !/^part\s+\d+\s+of/i.test(s)) return true;
    if (/^component\s+\d+\b/i.test(s) && s.length <= 60) return true;
    if (meta.isMargin) {
      if (/^page\s+\d{1,3}(?:\s*(?:of|\/)\s*\d{1,3})?$/i.test(s)) return true;
      if (/^\d{1,3}(?:\s*(?:of|\/)\s*\d{1,3})?$/.test(s)) {
        const num = Number(s.split(/\s|\/|of/i)[0]);
        // Round 50: only the printed page number is furniture. A bare question
        // number at the top of a page (for example "1" on page 2 or "3" on
        // page 3) is a real heading when question text or a part follows it.
        if (meta.isBottom && meta.lineIndex >= meta.pageLineCount - 2 && (num === meta.pageIndex + 1 || num === meta.pageIndex)) return true;
        if (meta.isTop && meta.lineIndex <= 5 && num === meta.pageIndex + 1) {
          const next = normSpace(meta.nextLine || '');
          const next2 = normSpace(meta.next2Line || '');
          const furniture = !next || /^(?:turn over|please turn over|section\b|part\b|answer (?:all|every)|do not (?:write|turn over)|blank page|component\b|[\u00a9]|copyright|\*[A-Z0-9]+\*|question(?:\s+number)?\b|number\s+answer)/i.test(next) ||
            /^(?:turn over|section\b|part\b|do not write)/i.test(next2);
          const startsPart = /^(?:\(?[a-z]{1,4}[).]|\(?\d{1,2}\s*(?:\(?[a-z]|[A-Za-z]))/i.test(next);
          const nextIsQuestion = startsPart || /^\d{1,2}\s+[A-Za-z]/.test(next) || looksLikeQuestionText(next);
          if (furniture || !nextIsQuestion) return true;
        }
      }
      if (/^\*[A-Z0-9]{2,}\*/i.test(s)) return true;
      if (/^(?:IB|H|[GHJ])\/[A-Za-z]\/[A-Za-z0-9]+\/\d+\/\d+$/i.test(s)) return true;
      if (/(?:^|\s)(?:turn over|please turn over)\s*[\u25ba\u00bb]?\.?$/i.test(s)) return true;
      if (/^(?:outside the|box|use black ink.*|write (?:your answers|in black).*|show (?:all )?(?:your )?working\.?)$/i.test(s)) return true;
      if (meta.repeatedMargin && s.length <= 90 && !/^(?:\(\s*\d{1,2}(?:\s*marks?)?\s*\)|\[\s*\d{1,2}(?:\s*marks?)?\s*\]|\(?[a-z]{1,4}[).]|Q?\d|Question\b)/i.test(s)) return true;
    }
    return false;
  }
  function isMarkSchemeBoilerplate(meta) {
    const s = normSpace(meta.line);
    if (!s) return true;
    if (meta.pageIndex > 0 && meta.lineIndex <= 2 && /^\d{1,3}$/.test(s)) {
      const n = Number(s);
      if (n === meta.pageIndex + 1 || n === meta.pageIndex) return true;
    }
    if (/^(?:turn over\b.*|please turn over\b.*|blank page|end of (?:paper|examination|question paper)|copyright.*|[\u00a9].*|do not (?:write|turn over).*|mark scheme\b.*|general marking guidance)$/i.test(s)) return true;
    if (meta.isMargin && (/(?:savemyexams\.com|save\s*my\s*exams)/i.test(s) || /^(?:\u00a9|copyright\b)/i.test(s))) return true;
    if (meta.isMargin && /^\(\s*0*(\d{1,3})\s*\)$/.test(s)) {
      const digits = s.replace(/\D/g, '');
      const num = Number(digits);
      const edge = meta.lineIndex <= 2 || meta.lineIndex >= meta.pageLineCount - 2;
      if (edge && num === meta.pageIndex + 1 && (/^0\d+$/.test(digits) || num >= 10)) return true;
    }
    if (/^(?:section|SECTION|part|PART)\s+[A-Z0-9]{1,3}\b/.test(s) && s.length <= 60 && !/^part\s+\d+\s+of/i.test(s)) return true;
    if (meta.isMargin && meta.repeatedMargin && s.length <= 110 && !/^(?:\(?[a-z]{1,4}[).]|\(\s*\d{1,2}(?:\s*marks?)?\s*\)|\[\s*\d{1,2}(?:\s*marks?)?\s*\]|Q?\d|Question\b)/i.test(s)) return true;
    return false;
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
  const STANDALONE_MARK_RE = /^\s*[\(\[]\s*\d{1,2}\s*(?:marks?|mark)?\s*[\)\]]\s*$/i;
  function marksForPartLines(lines) {
    const list = (Array.isArray(lines) ? lines : []).filter(function (l) { return !isTotalLine(l); });
    // Round 50: read the mark from the part's own bracket first. A stray
    // standalone mark later in the block (for example from a badly ordered
    // OCR column or the next question) must never replace the bracket printed
    // on the part's own line or directly under it. Reading in line order keeps
    // Save My Exams' first standalone mark before a later parent total too.
    for (let i = 0; i < list.length; i += 1) {
      const m = marksFromText(String(list[i] || ''));
      if (m.marksAvailable) return m;
    }
    return { marksAvailable: null, marksRaw: '' };
  }
  function displayLabelForPart(label) {
    const p = partInfo(label);
    if (!p) return String(label || '');
    if (p.dot) return p.base + '.' + p.dot;
    if (p.letter || p.roman) return (p.letter ? '(' + p.letter + ')' : '') + (p.roman ? '(' + p.roman + ')' : '');
    return p.base;
  }
  function partRestText(line) {
    const raw = normSpace(line);
    if (!raw) return '';
    const parsed = parseLineLabelPrefix(raw);
    const rest = parsed ? (parsed.rest || '') : raw;
    const toks = readLabelTokens(rest.replace(/^\s+/, ''));
    return String(toks.rest || '').replace(/^[\s.):]+/, '').trim();
  }
  function meaningfulQuestionRest(rest) {
    const s = normSpace(rest).replace(/^[.):]\s*/, '');
    if (!s) return false;
    if (/^[._\u2026\-\u2013\u2014\s]+$/.test(s)) return false;
    if (/^\(?\d+\s*marks?\)?\.?$/i.test(s)) return false;
    if (/^[0-9]/.test(s)) {
      // Question text can open with a number ("5 120 children go..."), but a
      // data row such as "6 7.0" or "4 4.4" has no words after the number.
      return /^\d+(?:\.\d+)?\s+[A-Za-z][A-Za-z ,.'\u2019\-]{2,}/.test(s);
    }
    if (/^[/(]/.test(s)) return false;
    if (!/^[A-Z\u2018\u2019\u201c\u201d"']/.test(s) || !/[A-Za-z]/.test(s)) return false;
    const words = s.replace(/[\u2018\u2019\u201c\u201d"']/g, '').split(/\s+/).filter(Boolean);
    if (words.length >= 2) return true;
    if (/[.?!:]$/.test(s)) return true;
    if (/^(?:calculate|explain|describe|simplify|solve|work|find|show|write|complete|draw|plot|state|give|use|determine|expand|factorise|evaluate|estimate|tick|circle|name|read|look|here)$/i.test(s)) return true;
    // A single mixed-case heading word such as "Portrait" is valid; a unit
    // symbol such as "A", "V" or "Hz" is not.
    return words[0].length >= 3 && !/^[A-Z0-9]+$/.test(words[0]);
  }
  function looksLikeQuestionText(rest) {
    const s = normSpace(rest);
    if (!meaningfulQuestionRest(s)) return false;
    const words = s.replace(/[^A-Za-z0-9]+/g, ' ').trim().split(/\s+/).filter(Boolean);
    return words.length >= 2 || /[.?!:]$/.test(s);
  }
  function splitQuestionBlock(block, qNum) {
    const main = baseQuestionNumber(qNum);
    const requested = partInfo(qNum);
    const stem = [];
    const parts = [];
    let current = null;
    let currentLetter = '';
    let detached = false;
    (block || []).forEach(function (entry) {
      // A whole-question total line is never part of a part's text or marks.
      if (isTotalLine(entry.line)) { current = null; detached = false; return; }
      const info = partFromLine(entry.line, main, currentLetter);
      const multiQuestionRef = /^Question\s+\d/i.test(entry.line) && ((entry.line.match(/Question\s+\d/gi) || []).length > 1);
      if (info && info.letter) currentLetter = info.letter;
      const isPart = !!(info && info.base === main && (info.letter || info.roman || info.dot)) && !multiQuestionRef;
      if (isPart) {
        const existing = parts.find(function (p) { return p.label === info.label; });
        if (existing) {
          // Round 50: OCR often reads a margin label once on its own and again
          // on the question line. Keep one part per label and merge/replace the
          // lines instead of drawing duplicate answer cards. Prefer the line
          // with real text and its own mark bracket.
          const rest = partRestText(entry.line);
          const existingRest = existing.lines.map(function (x) { return partRestText(x.line); }).filter(Boolean).join(' ').trim();
          const existingHasMarks = !!marksForPartLines(existing.lines.map(function (x) { return x.line; })).marksAvailable;
          const entryMarks = marksFromText(entry.line);
          if (!existingRest && rest) {
            existing.lines = [entry];
            existing.startLine = entry.lineIndex != null ? entry.lineIndex : existing.startLine;
            existing.startPageIndex = entry.pageIndex != null ? entry.pageIndex : existing.startPageIndex;
            existing.endLine = entry.lineIndex != null ? entry.lineIndex : existing.endLine;
            existing.endPageIndex = entry.pageIndex != null ? entry.pageIndex : existing.endPageIndex;
          } else if (entryMarks.marksAvailable && !existingHasMarks) {
            existing.lines[0] = entry;
          }
          current = existing;
          detached = false;
          if (info.letter) currentLetter = info.letter;
          return;
        }
        detached = false;
        current = {
          label: info.label, info: info, lines: [entry],
          startLine: entry.lineIndex != null ? entry.lineIndex : 0,
          startPageIndex: entry.pageIndex != null ? entry.pageIndex : 0,
          endPageIndex: entry.pageIndex != null ? entry.pageIndex : 0,
          endLine: entry.lineIndex != null ? entry.lineIndex : 0
        };
        parts.push(current);
      } else if (current) {
        const hasMarks = marksForPartLines(current.lines.map(function (x) { return x.line; })).marksAvailable;
        // A standalone mark after this part already has its own bracket is a
        // parent total or a stray margin token, not part of the question text.
        if (hasMarks && STANDALONE_MARK_RE.test(normSpace(entry.line))) return;
        const curText = current.lines.map(function (x) { return x.line; }).join('\n');
        const startsNextContext = /^(?:study|look at|use|the (?:diagram|graph|figure|map|photograph|picture|image|table) (?:below|above|shows|is)|figure\s+\d+|source\s+[A-Z0-9]+\b)/i.test(normSpace(entry.line));
        // Material printed after this part's marks (a figure for the next part,
        // or layout instructions) does not belong to this part's question text.
        if (hasMarks && startsNextContext) detached = true;
        if (!detached) {
          current.lines.push(entry);
          const pi = entry.pageIndex != null ? entry.pageIndex : current.endPageIndex;
          if (pi > current.endPageIndex || (pi === current.endPageIndex && entry.lineIndex != null)) {
            current.endPageIndex = pi;
            if (entry.lineIndex != null) current.endLine = entry.lineIndex;
          }
        }
      } else if (!detached) {
        stem.push(entry);
      }
    });
    if (!parts.length) {
      const label = requested ? requested.label : (main || '1');
      const first = block && block[0] ? block[0] : null;
      const last = block && block.length ? block[block.length - 1] : null;
      parts.push({
        label: label, lines: (block || []).slice(),
        startLine: first && first.lineIndex != null ? first.lineIndex : 0,
        startPageIndex: first && first.pageIndex != null ? first.pageIndex : 0,
        endPageIndex: last && last.pageIndex != null ? last.pageIndex : 0,
        endLine: last && last.lineIndex != null ? last.lineIndex : 0
      });
    }
    // A printed parent heading such as 1(a) with no marks and only child parts
    // (i), (ii) is a heading, not an answer part. Do not invent an answer box.
    const leafParts = parts.filter(function (p) {
      const text = p.lines.map(function (x) { return x.line; }).join('\n');
      const mk = marksForPartLines(p.lines.map(function (x) { return x.line; }));
      const hasChild = parts.some(function (q) { return q !== p && isPartDescendant(q.label, p.label) && !isPartDescendant(p.label, q.label); });
      // A printed parent heading with children is never a separate answer card.
      return !hasChild || mk.marksAvailable;
    });
    let chosen = leafParts.length ? leafParts : parts;
    if (requested && (requested.letter || requested.roman || requested.dot)) {
      const exact = chosen.filter(function (p) { return p.label === requested.label; });
      if (exact.length) chosen = exact;
      else {
        const desc = chosen.filter(function (p) { return isPartDescendant(p.label, requested.label); });
        if (desc.length) chosen = desc;
      }
    }
    const chosenLabels = {};
    chosen.forEach(function (p) { chosenLabels[p.label] = true; });
    const stemLines = stem.map(function (x) { return x.line; });
    const built = chosen.map(function (p) {
      let ownLines = p.lines.map(function (x) { return x.line; });
      const hasAncestorHeading = parts.some(function (q) {
        return q !== p && !chosenLabels[q.label] && isPartDescendant(p.label, q.label) && !isPartDescendant(q.label, p.label);
      });
      const pi = partInfo(p.label);
      const hasRomanSiblings = !!(pi && pi.letter && pi.roman && parts.some(function (q) {
        if (q === p) return false;
        const qi = partInfo(q.label);
        return !!(qi && qi.base === pi.base && qi.letter === pi.letter && qi.roman && qi.roman !== pi.roman);
      }));
      // On papers that print one total for a letter part (for example
      // "1(a) ... (i) ... (ii) ... (2 marks)"), the trailing total is not the
      // mark for the last roman subpart. Drop it so marks are never guessed.
      if (hasAncestorHeading || hasRomanSiblings) {
        while (ownLines.length && /^[\[\(]\s*\d{1,2}\s*marks?\s*[\]\)]$/i.test(ownLines[ownLines.length - 1].trim())) ownLines.pop();
      }
      // Keep each part attached to its question stem and its printed parent
      // heading, for example 1(a)(i) keeps the 1(a) stem above it.
      const context = stemLines.slice();
      parts.forEach(function (q) {
        if (q === p || chosenLabels[q.label]) return;
        if (isPartDescendant(p.label, q.label) && !isPartDescendant(q.label, p.label)) {
          q.lines.forEach(function (x) { context.push(x.line); });
        }
      });
      const contextText = normalisePrivateUse(context.join('\n').trim());
      const ownText = normalisePrivateUse(ownLines.join('\n').trim());
      const text = (contextText && ownText && contextText !== ownText) ? (contextText + '\n' + ownText) : (ownText || contextText);
      const mk = marksForPartLines(ownLines);
      const skipped = needsDrawing(ownText || text);
      return {
        questionNumber: p.label, label: p.label, displayLabel: displayLabelForPart(p.label), questionText: text,
        pageIndex: p.startPageIndex,
        startPageIndex: p.startPageIndex, endPageIndex: p.endPageIndex,
        startLine: p.startLine, endLine: p.endLine,
        marksAvailable: mk.marksAvailable, marksRaw: mk.marksRaw,
        skipped: skipped, skipReason: skipped ? DRAWING_SKIP_REASON : ''
      };
    });
    return { parts: built, stemText: normalisePrivateUse(stem.map(function (x) { return x.line; }).join('\n').trim()) };
  }
  function isQuestionStartCandidate(line, main) {
    const parsed = parseLineLabelPrefix(line);
    if (!parsed) return false;
    if (parsed.base !== String(main)) return false;
    const toks = readLabelTokens(parsed.rest || '');
    if (toks.tokens.length || parsed.dot) return true;
    let rest = (parsed.rest || '').replace(/^\s+/, '');
    rest = rest.replace(/^[.):]\s*/, '');
    if (!rest) return true;
    if (/^0\d+\s+[a-z]/.test(normSpace(line))) return false;
    return meaningfulQuestionRest(rest);
  }
  function isBareHeadingLine(line) {
    const parsed = parseLineLabelPrefix(line);
    if (!parsed) return false;
    const toks = readLabelTokens(parsed.rest || '');
    if (parsed.dot || toks.tokens.length) return false;
    const rest = (parsed.rest || '').replace(/^\s+/, '').replace(/^[.):]\s*/, '');
    return !rest;
  }
  function nextCleanedEntry(cleanedPages, pi, i) {
    if (i + 1 < cleanedPages[pi].length) return cleanedPages[pi][i + 1];
    if (pi + 1 < cleanedPages.length && cleanedPages[pi + 1].length) return cleanedPages[pi + 1][0];
    return null;
  }
  function isBareQuestionHeading(rawPages, pi, lineIndex) {
    const ls = rawPages[pi] || [];
    const pageHead = ls.slice(0, 25).join(' ');
    if (/formulae\s+sheet|formula\s+sheet|periodic\s+table/i.test(pageHead)) return false;
    const prev = lineIndex > 0 ? normSpace(ls[lineIndex - 1]) : '';
    if (/^\d{1,3}$/.test(prev)) return false;
    // A bare digit after a unit or power such as "cm" / "cm³" is a superscript
    // in a table (for example the 3 in cm3), not a question heading.
    if (/(?:\b(?:cm|mm|dm|km|nm|m|g|kg|mg|s|ms|min|h|j|kj|mol|k|pa|kpa|mpa|v|mv|a|ma|w|kw|n|hz|khz|mhz|°c)|[\u00b2\u00b3]|\u00d7\s*10(?:\s*[-\u2212]?\d+)?|\b10\s*[-\u2212]?\d+)\s*$/i.test(prev)) return false;
    for (let j = lineIndex + 1; j < Math.min(ls.length, lineIndex + 10); j += 1) {
      const s = normSpace(ls[j]);
      if (!s) continue;
      if (/^(?:section\b|part\b|answer all questions.*|answer every question.*|do not write.*|component\b|question(?:\s+number)?$|number\s+answer|\*[A-Z0-9]{2,}\*|['\u2032\u2019]{2,}|accurately drawn)$/i.test(s)) return false;
      if (/^(?:turn over.*|please turn over.*)$/i.test(s)) continue;
      if (/^diagram not$/i.test(s)) return true;
      if (/^\d{1,3}$/.test(s)) return false;
      if (/^(?:page\s+)?\d{1,3}\s*(?:of|\/)\s*\d{1,3}$/i.test(s)) return false;
      // Diagram labels: single characters or up to two short tokens ("B R").
      if (/^(?:[A-Za-z0-9]\s+)*[A-Za-z0-9]$/.test(s)) continue;
      if (/^[([a-z]\s*[).]/i.test(s)) {
        const toks = readLabelTokens(s);
        if (toks.tokens.length) {
          if (looksLikeQuestionText(toks.rest || '')) return true;
          continue;
        }
      }
      if (/^[A-Za-z]{2,}$/.test(s)) {
        return /^(?:calculate|explain|describe|simplify|solve|work|find|show|write|complete|draw|plot|state|give|use|determine|expand|factorise|evaluate|estimate|tick|circle|name|read|look|here)$/i.test(s);
      }
      if (/^[a-z\u00df-\u00ff][a-z\u00df-\u00ff\u2019'-]*(?:\s+[a-z\u00df-\u00ff][a-z\u00df-\u00ff\u2019'-]*){0,2}$/.test(s)) continue;
      // A short table header ("Total mass of measuring") is not a question stem.
      if (/^(?:Total|Volume|Mass|Time|Speed|Distance|Temperature|Frequency|Number|Length|Height|Width|Area|Weight|Price|Cost|Year|Month|Day|Name|Question|Answer|Mark)\b/.test(s) && !/[.?!:]$/.test(s)) return false;
      return looksLikeQuestionText(s);
    }
    return false;
  }
  function isLowerMathHeading(rawPages, pi, lineIndex, main) {
    const ls = rawPages[pi] || [];
    if (lineIndex > 12) return false;
    const parsed = parseLineLabelPrefix(ls[lineIndex] || '');
    if (!parsed || parsed.base !== String(main)) return false;
    const rest = (parsed.rest || '').trim();
    if (!/^[a-z](?:\s|$)/.test(rest)) return false;
    for (let j = lineIndex + 1; j < Math.min(ls.length, lineIndex + 10); j += 1) {
      if (/^\(\s*[a-z]\s*\)\s+[A-Za-z]/.test(normSpace(ls[j]))) return true;
    }
    return false;
  }
  function isNextQuestionLine(line, main, nextLine) {
    const qn = lineQuestionNumber(line);
    if (!qn) return false;
    const n = Number(qn.number), m = Number(main);
    if (!Number.isFinite(n) || !Number.isFinite(m) || n === m) return false;
    if (n <= m) return false;
    if (qn.part || qn.dot) return true;
    const parsed = parseLineLabelPrefix(line);
    if (!parsed) return false;
    let rest = (parsed.rest || '').replace(/^\s+/, '').replace(/^[.):]\s*/, '');
    if (!rest) {
      // Sorted pages can put a superscript (cm3, 1023) or a plotted value on
      // its own line. A bare number stops the block only when it is the very
      // next question and the next line does not look like a step, axis or unit.
      if (n !== m + 1) return false;
      if (/^(?:step\b|figure\b|table\b|diagram\b|graph\b|source\b|study\b|look at\b|use\b|[\[\(]?\d)/i.test(normSpace(nextLine || ''))) return false;
      return true;
    }
    return meaningfulQuestionRest(rest);
  }
  function extractQuestionPartsFromPages(pages, qNum) {
    const list = Array.isArray(pages) ? pages : [pages];
    const main = baseQuestionNumber(qNum);
    // A typed label such as 1(a)(ii) still starts at the question 1 line: the
    // paper may print only tail labels (a), (i), (ii) on separate lines.
    const startRe = questionStartRe(main || qNum);
    if (!startRe) return { found: false, errorState: 'no-question', message: 'Type a question number first, for example 1 or 2(b).' };
    const rawPages = list.map(splitLines);
    const contexts = buildPageContexts(list);
    const cleanedPages = contexts.map(function (entries) {
      return entries.filter(function (e) { return !isQuestionPaperBoilerplate(e); });
    });
    // Rank real question headings above bare numbers and table rows. Some
    // PDFs draw bare numbers in table cells or as cm3 superscripts, and a
    // sorted page can otherwise put one before the real question heading.
    const candidates = [];
    for (let pi = 0; pi < cleanedPages.length; pi += 1) {
      const pageHead = String(list[pi] || '');
      if (/The Periodic Table of the Elements|Formulae and statistical tables|Formulae Sheet|Physics Equations Sheet|equation sheet/i.test(pageHead)) continue;
      const entries = cleanedPages[pi];
      for (let i = 0; i < entries.length; i += 1) {
        const e = entries[i];
        if (!startRe.test(e.line)) continue;
        if (!isQuestionStartCandidate(e.line, main) && !isLowerMathHeading(rawPages, pi, e.lineIndex, main)) continue;
        if (isBareHeadingLine(e.line) && !isBareQuestionHeading(rawPages, pi, e.lineIndex)) continue;
        const qn = lineQuestionNumber(e.line);
        if (qn && qn.dot) continue;
        const parsed = parseLineLabelPrefix(e.line);
        const toks = readLabelTokens(parsed ? (parsed.rest || '') : '');
        let score = 5;
        if (toks.tokens.length) score = 50;
        else if (parsed && normSpace(parsed.rest || '')) {
          const rest = normSpace(parsed.rest || '').replace(/^[.):]\s*/, '');
          score = meaningfulQuestionRest(rest) ? 40 : 10;
          if (/^Question\s+\d/i.test(e.line)) score += 5;
        }
        const isPartLine = !!(toks.tokens.length || (parsed && parsed.dot));
        candidates.push({ pi: pi, ci: i, entry: e, score: score, partLine: isPartLine });
      }
    }
    // Round 50: when a real question heading (for example "2" or
    // "2 A student investigated...") appears before the first part line, start
    // there so the stem stays above the parts. Papers that print only
    // "1 (a) ..." still start at that part line.
    const sortedCandidates = candidates.slice().sort(function (a, b) { return b.score - a.score || a.pi - b.pi || a.ci - b.ci; });
    const best = sortedCandidates.length ? sortedCandidates[0] : null;
    let start = best ? { pi: best.pi, ci: best.ci, entry: best.entry } : null;
    if (best) {
      const rootsBefore = candidates.filter(function (c) {
        if (c.partLine) return false;
        if (c.pi < best.pi) return true;
        return c.pi === best.pi && c.ci <= best.ci;
      });
      if (rootsBefore.length) {
        rootsBefore.sort(function (a, b) { return b.pi - a.pi || b.ci - a.ci; });
        const root = rootsBefore[0];
        start = { pi: root.pi, ci: root.ci, entry: root.entry };
      }
    }
    if (!start) return { found: false, errorState: 'question-not-found', message: 'Question ' + normaliseQuestionToken(qNum) + ' was not found in the text of this PDF. Choose another page or type the question number as the paper prints it.' };
    const block = [];
    let stopped = false;
    for (let pi = start.pi; pi < cleanedPages.length; pi += 1) {
      const entries = cleanedPages[pi];
      const from = pi === start.pi ? start.ci : 0;
      for (let i = from; i < entries.length; i += 1) {
        const e = entries[i];
        if (pi !== start.pi || i !== start.ci) {
          let nextEntry = null;
          if (i + 1 < entries.length) nextEntry = entries[i + 1];
          else if (pi + 1 < cleanedPages.length && cleanedPages[pi + 1].length) nextEntry = cleanedPages[pi + 1][0];
          if (isNextQuestionLine(e.line, main, nextEntry && nextEntry.line)) {
            if (isBareHeadingLine(e.line)) {
              if (isBareQuestionHeading(rawPages, pi, e.lineIndex)) { stopped = true; break; }
            } else { stopped = true; break; }
          }
        }
        block.push(e);
      }
      if (stopped) break;
    }
    const wholeText = normalisePrivateUse(block.map(function (x) { return x.line; }).join('\n').trim());
    const split = splitQuestionBlock(block, qNum);
    const mk = marksFromText(wholeText);
    const lastEntry = block.length ? block[block.length - 1] : start.entry;
    return {
      found: true, questionNumber: normPartLabel(qNum), mainQuestionNumber: main,
      questionText: wholeText, pageIndex: start.entry.pageIndex,
      startPageIndex: start.entry.pageIndex, endPageIndex: lastEntry.pageIndex,
      marksAvailable: mk.marksAvailable, marksRaw: mk.marksRaw,
      stemText: split.stemText, parts: split.parts,
      skippedParts: split.parts.filter(function (p) { return p.skipped; }),
      stoppedAtNextQuestion: stopped
    };
  }
  function baseQuestionNumber(q) {
    const s = normaliseQuestionToken(q);
    const m = s.match(/^0*(\d{1,2})(?:\.\d{1,2})?/);
    return m ? normaliseBaseDigits(m[1]) : '';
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
    if (token && !token.letter && !token.roman && !token.dot) {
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
  function isParenthesisedNonPart(rest) {
    const m = normSpace(rest).match(/^\(\s*([^)]+?)\s*\)/);
    if (!m) return false;
    const inner = m[1].toLowerCase();
    if (inner.length === 1) return false;
    if (isRomanToken(inner)) return false;
    return true;
  }
  function isNextQuestionStart(line, nextLine, main) {
    const qn = lineQuestionNumber(line);
    if (!qn) return false;
    const n = Number(qn.number), m = Number(main);
    // Only the next question number can stop the band. A standalone mark such
    // as "5" inside question 1 is not the next question (2).
    if (!Number.isFinite(n) || !Number.isFinite(m) || n !== m + 1) return false;
    if (qn.part || qn.dot) return true;
    const rest = String(line || '').replace(/^(?:box\s*)?(?:Question\s+|Q\s*)?\d{1,2}\s*[.):]?\s*/i, '').trim();
    if (rest) return meaningfulQuestionRest(rest) || /^\d{1,2}\s+(?:marks?|Mark\b)/i.test(rest) || /^[a-z][a-z ,.'-]{3,}$/i.test(rest);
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
  function schemePartFromLine(line, fallbackBase, currentLetter, requestedBase) {
    const raw = normSpace(line);
    if (!raw) return null;
    // AQA mark scheme two-number rows: "01 1 Mark is for...", "14 2 ...".
    let m = raw.match(/^(\d{2})\s+(\d{1,2})(?=\s|$)/);
    if (m) {
      const q = normaliseBaseDigits(m[1]);
      const p = normaliseBaseDigits(m[2]);
      const restAfter = raw.slice(m[0].length).trim();
      const leadingZeroQ = m[1].charAt(0) === '0';
      const label = q && p ? q + '.' + p : '';
      const wanted = !!(requestedBase && (label === requestedBase || (requestedBase === q && !restAfter)));
      const rowRest = /^(?:\d+\s*marks?\b|marks?\b|[A-Za-z\u2018\u2019\u201c\u201d"'(])/i.test(restAfter);
      if (q && p && Number(p) <= 20) {
        if (!restAfter && (leadingZeroQ || wanted)) return buildPartInfo(q, '', '', p);
        if (restAfter && rowRest) return buildPartInfo(q, '', '', p);
      }
    }
    // AQA mark scheme unspaced dotted rows: "01.1 F (false) 1", "10.1 V ...".
    m = raw.match(/^0*(\d{1,2})\.0*(\d{1,2})(?=\s|$)/);
    if (m) {
      const q = normaliseBaseDigits(m[1]);
      const p = normaliseBaseDigits(m[2]);
      const rawBase = m[0].slice(0, m[0].indexOf('.'));
      const restAfter = raw.slice(m[0].length).trim();
      const leadingZero = rawBase.length > 1 && rawBase.charAt(0) === '0';
      const label = q && p ? q + '.' + p : '';
      if (q && p && Number(p) <= 20 && (leadingZero || /^[A-Z\u2018\u2019\u201c\u201d"'\u2713]/.test(restAfter) || (requestedBase && label === requestedBase))) {
        return buildPartInfo(q, '', '', p);
      }
      if (!/^[A-Za-z]/.test(restAfter)) return null;
    }
    const parsed = parseLineLabelPrefix(raw);
    if (parsed) {
      if (parsed.dot) return buildPartInfo(parsed.base, '', '', parsed.dot);
      let rest = (parsed.rest || '').replace(/^\s+/, '');
      if (rest.charAt(0) === '.' || rest.charAt(0) === ')' || rest.charAt(0) === ':') rest = rest.slice(1).replace(/^\s+/, '');
      const toks = readLabelTokens(rest);
      if (toks.tokens.length) return tokensToPartInfo(parsed.base, toks.tokens, '');
      const headingLike = /^(?:Question\s+|Q\s*)?0*\d{1,2}\s*[.:)]\s+[A-Z\u201c(]/i.test(raw) ||
        /^Question\s+\d/i.test(raw) ||
        /^0\d\s+[A-Za-z\u201c\u2018"'(]/.test(raw) ||
        /^\d{1,2}\s+\d{1,2}\s+[A-Za-z\u201c\u2018"'(]/.test(raw);
      if (headingLike) return buildPartInfo(parsed.base, '', '', '');
      return null;
    }
    if (!fallbackBase) return null;
    if (!/^[([a-z]/i.test(raw)) return null;
    const toks = readLabelTokens(raw);
    if (!toks.tokens.length) return null;
    return tokensToPartInfo(String(fallbackBase), toks.tokens, currentLetter || '');
  }
  function schemeNodesFromFlat(flat, requestedBase) {
    const nodes = [];
    let base = '';
    let letter = '';
    for (let i = 0; i < flat.length; i += 1) {
      const entry = flat[i];
      if (isMarkSchemeBoilerplate(entry)) continue;
      if (/^\d{1,2}$/.test(normSpace(entry.line))) {
        let nxt = null;
        for (let j = i + 1; j < Math.min(flat.length, i + 4); j += 1) {
          if (isMarkSchemeBoilerplate(flat[j])) continue;
          nxt = flat[j];
          break;
        }
        let prev = null;
        for (let j = i - 1; j >= Math.max(0, i - 3); j -= 1) {
          if (isMarkSchemeBoilerplate(flat[j])) continue;
          prev = flat[j];
          break;
        }
        const atPageTop = entry.lineIndex != null && entry.lineIndex <= 1;
        const afterTotal = !!(prev && /^(?:\(\s*)?total\b.*marks?\)?/i.test(normSpace(prev.line)));
        if (nxt && /^\(\s*[a-z]\s*\)/i.test(normSpace(nxt.line)) && (atPageTop || afterTotal)) {
          base = normaliseBaseDigits(normSpace(entry.line));
          letter = '';
        }
        continue;
      }
      const info = schemePartFromLine(entry.line, base, letter, requestedBase);
      if (!info) continue;
      if (info.base !== base) {
        base = info.base;
        letter = info.letter || '';
      } else if (info.letter) {
        letter = info.letter;
      }
      if (!info.letter && !info.roman && !info.dot) continue;
      nodes.push({ info: info, start: i, pageIndex: entry.pageIndex });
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
  function schemeWholeStart(flat, startRe, main) {
    let withPart = -1;
    let withText = -1;
    let bare = -1;
    for (let i = 0; i < flat.length; i += 1) {
      const entry = flat[i];
      if (isMarkSchemeBoilerplate(entry)) continue;
      if (!startRe.test(entry.line)) continue;
      const parsed = parseLineLabelPrefix(entry.line);
      if (!parsed || String(parsed.base) !== String(main)) continue;
      const toks = readLabelTokens(parsed.rest || '');
      if (parsed.dot || toks.tokens.length) {
        if (withPart < 0) withPart = i;
        continue;
      }
      let rest = (parsed.rest || '').replace(/^\s+/, '').replace(/^[.):]\s*/, '');
      if (rest) {
        // Level descriptors ("2 (Clear) 3-4 AO2...") and answer values
        // ("3 (million square km)") are not question rows in the mark scheme.
        if (isParenthesisedNonPart(rest)) continue;
        if (/^\d{1,2}\s*[\u2013\u2014\u2212-]\s*\d{1,2}\b/.test(rest)) continue;
        if (/^\d{1,2}\s+AO[1-4]\b/i.test(rest) || /^AO[1-4]\b/i.test(rest)) continue;
        const rowRest = /^\d{1,2}\s+(?:marks?\b|Mark\b|\d{1,2}\s+marks?\b)/i.test(rest);
        if ((meaningfulQuestionRest(rest) || rowRest || /[A-Za-z]/.test(rest)) && withText < 0) withText = i;
        continue;
      }
      if (/^\d{1,3}$/.test(normSpace(entry.line))) { if (bare < 0) bare = i; continue; }
      if (withText < 0) withText = i;
    }
    return withPart >= 0 ? withPart : (withText >= 0 ? withText : bare);
  }
  function extractMarkSchemeFromPages(pages, qNum) {
    const list = Array.isArray(pages) ? pages : [pages];
    const startRe = questionStartRe(qNum);
    const main = baseQuestionNumber(qNum);
    const requested = partInfo(qNum);
    const specific = !!(requested && (requested.letter || requested.roman || requested.dot));
    if (!startRe) return { found: false, errorState: 'no-question', message: 'Type a question number first so OnTask can find the mark scheme band.' };
    const contexts = buildPageContexts(list);
    const flat = [];
    contexts.forEach(function (entries) { entries.forEach(function (e) { flat.push(e); }); });
    if (specific) {
      // Scheme bands are a nested tree. Real Edexcel papers print the full label
      // once, then only the tail: "1 (a) (i)...", then "(ii)...", then "(b)...".
      const nodes = schemeNodesFromFlat(flat, requested.label);
      const band = schemeBandForPart(flat, nodes, requested);
      if (!band) return { found: false, errorState: 'scheme-not-found', message: 'The mark scheme band for question ' + normaliseQuestionToken(qNum) + ' was not found in the mark scheme PDF. Nothing will be marked.' };
      const collected = [];
      for (let i = band.start; i < band.end; i += 1) {
        const lineText = flat[i].line;
        if (isColumnHeaderLine(lineText)) continue;
        if (isMarkSchemeBoilerplate(flat[i])) continue;
        // A whole-question total is never part of a part's band or marks.
        if (isTotalLine(lineText)) continue;
        collected.push(lineText);
      }
      const schemeLines = stripTrailingColumnHeader(collected).map(normalisePrivateUse);
      const text = schemeLines.join('\n').trim();
      const schemeMarks = countSchemeMarks(schemeLines);
      return { found: true, lines: schemeLines, text: text, pageIndex: band.pageIndex, marksAvailableFromScheme: schemeMarks, requestedPart: requested.label };
    }
    const start = schemeWholeStart(flat, startRe, main);
    if (start < 0) return { found: false, errorState: 'scheme-not-found', message: 'The mark scheme band for question ' + normaliseQuestionToken(qNum) + ' was not found in the mark scheme PDF. Nothing will be marked.' };
    const collected = [flat[start].line];
    const startPage = flat[start].pageIndex;
    for (let i = start + 1; i < flat.length; i += 1) {
      const lineText = flat[i].line;
      const nextLine = i + 1 < flat.length ? flat[i + 1].line : '';
      if (flat[i].pageIndex !== startPage && isBareHeadingLine(lineText)) {
        const bq = lineQuestionNumber(lineText);
        if (bq && Number(bq.number) === Number(main) + 1) break;
      }
      if (isNextQuestionStart(lineText, nextLine, main)) break;
      if (isColumnHeaderLine(lineText)) continue;
      if (isMarkSchemeBoilerplate(flat[i])) continue;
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
    if (info.dot) return info.base + '.' + (Number(info.dot) + 1);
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
    splitLines: splitLines, pageTextFromItems: pageTextFromItems, questionStartRe: questionStartRe, lineQuestionNumber: lineQuestionNumber,
    marksFromText: marksFromText, extractQuestionFromPages: extractQuestionFromPages,
    extractQuestionPartsFromPages: extractQuestionPartsFromPages, splitQuestionBlock: splitQuestionBlock,
    parseQuestionLabel: partInfo, partInfo: partInfo, samePart: samePart, isPartDescendant: isPartDescendant,
    partFromLine: partFromLine, isTotalLine: isTotalLine, displayLabelForPart: displayLabelForPart,
    needsDrawing: needsDrawing, DRAWING_SKIP_REASON: DRAWING_SKIP_REASON,
    extractMarkSchemeFromPages: extractMarkSchemeFromPages, countSchemeMarks: countSchemeMarks, isColumnHeaderLine: isColumnHeaderLine,
    isColumnHeaderGroup: isColumnHeaderGroup,
    hasTextLayer: hasTextLayer, nextQuestionNumber: nextQuestionNumber, pdfBase: pdfBase,
    normalisePrivateUse: normalisePrivateUse, examinerLabel: examinerLabel,
    classifyPaperFile: classifyPaperFile, buildPastPaperLibrary: buildPastPaperLibrary,
    detectSubject: detectSubject, isClearlyNotPaperName: isClearlyNotPaperName
  };
});
