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

  function isMarkSchemeName(name) {
    const n = pdfBase(name);
    return /mark[\s._-]*scheme|marking[\s._-]*scheme|(^|[^a-z0-9])(ms|m\.s\.)([^a-z0-9]|$)/i.test(n);
  }
  function isQuestionPaperName(name) {
    const n = pdfBase(name);
    if (isMarkSchemeName(n)) return false;
    return /(^|[^a-z0-9])(qp|q\.p\.)([^a-z0-9]|$)|question[\s._-]*paper|questionpaper|question[\s._-]*book/i.test(n);
  }
  function normalisePairKey(name) {
    return pdfBase(name).toLowerCase()
      .replace(/mark[\s._-]*scheme|marking[\s._-]*scheme/g, ' ')
      .replace(/question[\s._-]*paper|questionpaper|question[\s._-]*book/g, ' ')
      .replace(/(^|[^a-z0-9])(qp|q\.p\.|ms|m\.s\.)([^a-z0-9]|$)/g, ' ')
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
  function suggestMarkScheme(questionName, pdfNames) {
    const list = Array.isArray(pdfNames) ? pdfNames.filter(isPdfName) : [];
    const q = String(questionName == null ? '' : questionName);
    if (!q) return null;
    let best = null;
    list.forEach(function (name) {
      if (name === q) return;
      if (isQuestionPaperName(name) && !isMarkSchemeName(name)) return;
      let score = similarity(q, name);
      const ms = isMarkSchemeName(name);
      if (ms) score += 0.5;
      if (score <= 0) return;
      if (!best || score > best.score) best = { name: name, score: score };
    });
    if (!best) return null;
    if (!isMarkSchemeName(best.name) && best.score < 0.75) return null;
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
    const startRe = questionStartRe(qNum);
    const main = baseQuestionNumber(qNum);
    if (!startRe) return { found: false, errorState: 'no-question', message: 'Type a question number first, for example 1 or 2(b).' };
    for (let pi = 0; pi < list.length; pi += 1) {
      const lines = splitLines(list[pi]);
      for (let li = 0; li < lines.length; li += 1) {
        if (!startRe.test(lines[li])) continue;
        const block = [lines[li]];
        let stopped = false;
        for (let j = li + 1; j < lines.length; j += 1) {
          const qn = lineQuestionNumber(lines[j]);
          if (qn && qn.number !== main) { stopped = true; break; }
          // A new top-level number in the same main question (e.g. 1 followed by 2 on the same page) is caught above.
          block.push(lines[j]);
        }
        const questionText = block.join('\n').trim();
        const mk = marksFromText(questionText);
        return {
          found: true, questionText: questionText, pageIndex: pi,
          marksAvailable: mk.marksAvailable, marksRaw: mk.marksRaw,
          stoppedAtNextQuestion: stopped
        };
      }
    }
    return { found: false, errorState: 'question-not-found', message: 'Question ' + normaliseQuestionToken(qNum) + ' was not found in the text of this PDF. Choose another page or type the question number as the paper prints it.' };
  }
  function countSchemeMarks(lines) {
    let total = 0;
    (lines || []).forEach(function (line) {
      // Only clear per-point mark tokens at the end of a line: ";1", "(1)", "[1]", or "1 mark".
      const m = line.match(/(?:;\s*(\d{1,2})|\(\s*(\d{1,2})\s*\)|\[\s*(\d{1,2})\s*\]|\b(\d{1,2})\s*marks?)\s*$/i);
      if (m) {
        const n = Number(m[1] || m[2] || m[3] || m[4]);
        if (Number.isInteger(n) && n > 0 && n <= 20) total += n;
      }
    });
    return total > 0 ? total : null;
  }
  function extractMarkSchemeFromPages(pages, qNum) {
    const list = Array.isArray(pages) ? pages : [pages];
    const startRe = questionStartRe(qNum);
    const main = baseQuestionNumber(qNum);
    const part = partOfQuestion(qNum);
    if (!startRe) return { found: false, errorState: 'no-question', message: 'Type a question number first so OnTask can find the mark scheme band.' };
    for (let pi = 0; pi < list.length; pi += 1) {
      let lines = splitLines(list[pi]);
      for (let li = 0; li < lines.length; li += 1) {
        if (!startRe.test(lines[li])) continue;
        const block = [lines[li]];
        let cp = pi, cj = li + 1;
        while (true) {
          if (cj >= lines.length) {
            if (cp + 1 >= list.length) break;
            cp += 1; lines = splitLines(list[cp]); cj = 0;
            if (!lines.length) continue;
          }
          const line = lines[cj];
          const qn = lineQuestionNumber(line);
          if (qn) {
            if (qn.number !== main) break;
            if (part && qn.part && qn.part !== part) break;
            if (part && !qn.part && qn.number === main && /^\(/.test(line)) break;
          }
          block.push(line); cj += 1;
        }
        const schemeLines = block.slice(0);
        const text = schemeLines.join('\n').trim();
        const schemeMarks = countSchemeMarks(schemeLines);
        return { found: true, lines: schemeLines, text: text, pageIndex: pi, marksAvailableFromScheme: schemeMarks };
      }
    }
    return { found: false, errorState: 'scheme-not-found', message: 'The mark scheme band for question ' + normaliseQuestionToken(qNum) + ' was not found in the mark scheme PDF. Nothing will be marked.' };
  }
  function hasTextLayer(pages) {
    const list = Array.isArray(pages) ? pages : [pages];
    return list.some(function (p) { return splitLines(p).length > 0; });
  }
  function nextQuestionNumber(qNum) {
    const raw = normaliseQuestionToken(qNum);
    const m = raw.match(/^(\d{1,2})(\s*\(\s*([a-z])\s*\))?$/i);
    if (!m) return '';
    if (m[3]) return m[1] + '(' + String.fromCharCode(m[3].toLowerCase().charCodeAt(0) + 1) + ')';
    return String(Number(m[1]) + 1);
  }

  return {
    isPdfName: isPdfName, isMarkSchemeName: isMarkSchemeName, isQuestionPaperName: isQuestionPaperName,
    normalisePairKey: normalisePairKey, similarity: similarity, suggestMarkScheme: suggestMarkScheme, pairingStatus: pairingStatus,
    splitLines: splitLines, questionStartRe: questionStartRe, lineQuestionNumber: lineQuestionNumber,
    marksFromText: marksFromText, extractQuestionFromPages: extractQuestionFromPages,
    extractMarkSchemeFromPages: extractMarkSchemeFromPages, countSchemeMarks: countSchemeMarks,
    hasTextLayer: hasTextLayer, nextQuestionNumber: nextQuestionNumber, pdfBase: pdfBase
  };
});
