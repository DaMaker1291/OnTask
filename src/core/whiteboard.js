/*
 * OnTask whiteboard answer marking (Round 10, Round 2 whiteboard).
 * Pure rules for honest marking. Handwriting is read offline by the bundled
 * Tesseract reader in the main process; the student checks and can edit the
 * recognised text before it is marked against the same mark scheme (key
 * points, value and unit, proof rubric). No network, no sound.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./lesson'), require('./mock-papers'), require('./math-answer'));
  else root.OnTaskWhiteboard = factory(root.OnTaskLesson, root.OnTaskMockPapers, root.OnTaskMathAnswer);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Lesson, MockPapers, MathAnswer) {
  'use strict';

  const OCR_ENGINE = 'tesseract.js 7.0.0 (LSTM) + eng.traineddata (tessdata_best)';
  const OCR_NOTE = 'OnTask reads your handwriting offline with Tesseract. Handwriting can misread words, so check the recognised text and fix any misread words before marking. The ink image is kept with the marked answer.';
  const GAP = 'OnTask did not get any text from the handwriting. It will not guess a mark from ink. Type the answer you wrote on the whiteboard, or send the ink image to Freebuff.';
  function clean(v, max) { return String(v == null ? '' : v).replace(/\r\n/g, '\n').trim().slice(0, max || 8000); }
  function normUnitText(u) { return String(u == null ? '' : u).toLowerCase().replace(/²/g, '^2').replace(/³/g, '^3').replace(/·/g, '.').replace(/\s+/g, '').replace(/[.,;]+$/g, ''); }
  // Round 18: read the value in an answer that may contain commas, a unicode minus,
  // scientific notation (9.01 x 10^-4) or a unit with digits (cm3, g cm-3).
  function readNumericAnswer(text, unit) {
    let scan = String(text == null ? '' : text).replace(/[−–]/g, '-');
    const u = String(unit || '').trim();
    if (u) {
      const esc = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s*'); };
      scan = scan.replace(new RegExp(esc(u), 'gi'), ' ');
      const bare = u.replace(/[\d^]+/g, '').trim();
      if (bare && bare !== u) scan = scan.replace(new RegExp(esc(bare) + '\\s*[234]?', 'gi'), ' ');
    }
    const re = /-?\d[\d,]*(?:\.\d+)?(?:\s*(?:[×xX*]\s*10\s*(?:\^|\*\*)?\s*-?\d+))?/g;
    const matches = scan.match(re) || [];
    if (MathAnswer) {
      // Round 19: LaTeX / surd / fraction answers (3\sqrt{2}, \frac{5}{6}) have the same value.
      const direct = MathAnswer.numericValue(text);
      if (Number.isFinite(direct)) return direct;
    }
    if (!matches.length) return NaN;
    const token = matches[matches.length - 1].replace(/,/g, '');
    const sci = token.match(/^(-?\d+(?:\.\d+)?)\s*[×xX*]\s*10\s*(?:\^|\*\*)?\s*(-?\d+)$/);
    if (sci) return Number(sci[1]) * Math.pow(10, Number(sci[2]));
    return Number(token);
  }
  function recognitionInfo() {
    return { available: true, reliable: 'needs-check', automatic: true, label: 'Offline pen-stroke reader', engine: OCR_ENGINE, gap: OCR_NOTE, note: 'Maths is read from real pen strokes; words use the offline Tesseract reader. If the reader is unsure it says so and never guesses a mark.', fallbacks: ['edit-ocr', 'type', 'freebuff'] };
  }

  function pointsFromLesson(q, marked) {
    const hit = Array.isArray(marked.pointsHit) ? marked.pointsHit : [];
    const missed = Array.isArray(marked.pointsMissed) ? marked.pointsMissed : [];
    const labels = [];
    (q.keyPoints || []).forEach(function (k) { labels.push(k.label); });
    if (!labels.length) return { points: [], hit: hit, missed: missed };
    const points = labels.map(function (l) { return { label: l, earned: hit.indexOf(l) >= 0, marks: 1 }; });
    return { points: points, hit: hit, missed: missed };
  }
  function markTyped(input) {
    const o = input || {};
    const text = clean(o.answerText, 8000);
    const ink = o.ink || null;
    const rc = o.recognition && typeof o.recognition === 'object' ? o.recognition : null;
    const rawText = clean(rc ? (rc.rawText != null ? rc.rawText : (rc.text != null ? rc.text : o.recognisedText)) : (o.recognisedText != null ? o.recognisedText : ''), 8000);
    const edited = !!(rc && rc.edited) || (!!rc && rawText !== '' && rawText !== text);
    const recognition = rc ? {
      method: text ? (edited ? 'ocr-edited' : 'ocr') : 'ink-only',
      automatic: true, engine: clean(rc.engine || OCR_ENGINE, 160), confidence: Math.max(0, Math.min(100, Number(rc.confidence) || 0)),
      rawText: rawText, edited: edited, ms: Math.max(0, Math.round(Number(rc.ms) || 0)), gap: OCR_NOTE,
      note: edited ? 'OCR text checked and edited by the student before marking.' : 'OCR text marked as recognised; the student can edit it before marking.'
    } : { method: text ? 'typed-fallback' : 'ink-only', automatic: false, gap: GAP, rawText: '', edited: false };
    const base = {
      answer: text, recognisedText: rawText,
      ink: ink ? { image: clean(ink.image, 1600000), strokes: Math.max(0, Math.round(Number(ink.strokes) || 0)), width: Math.max(0, Math.round(Number(ink.width) || 0)), height: Math.max(0, Math.round(Number(ink.height) || 0)), provided: true } : null,
      recognition: recognition,
      prompt: clean(o.prompt, 2000), title: clean(o.title, 160) || 'Whiteboard answer', subject: clean(o.subject, 60), track: clean(o.track, 10),
      questionRef: clean(o.questionRef, 120), paperId: clean(o.paperId, 80), lessonId: clean(o.lessonId, 80), kind: o.kind === 'mock' ? 'mock' : (o.kind === 'pastpaper' ? 'pastpaper' : 'lesson')
    };
    if (!text) {
      return { ok: false, marked: false, needsTyped: true, needsText: true, gap: rc ? GAP : GAP, record: null, fallbacks: recognitionInfo().fallbacks, draft: base };
    }
    if (o.kind === 'mock') {
      if (!o.mockQuestion || !MockPapers || !MockPapers.markQuestion) return { ok: false, marked: false, error: 'The mock question was not found.' };
      const marked = MockPapers.markQuestion(o.mockQuestion, text);
      const points = (marked.points || []).slice();
      const missing = points.filter(function (p) { return !p.earned; });
      return {
        ok: true, marked: true, needsTyped: false,
        record: Object.assign(base, {
          marked: true, correct: !!marked.correct, awarded: Number(marked.awarded) || 0, total: Number(marked.total) || 0,
          maxMarks: Number(marked.total) || 0, summary: marked.summary || '', why: marked.why || '', reteach: marked.reteach || '',
          points: points, missingPoints: missing.map(function (p) { return p.label; }),
          teachMissing: missing.length ? missing.map(function (p) { return p.label; }).join('; ') : '',
          model: marked.expected || '', retry: true
        })
      };
    }
    if (o.kind === 'pastpaper') {
      const pq = o.pastPaperQuestion;
      if (!pq) return { ok: false, marked: false, error: 'The past paper question was not found.' };
      const sourceLabel = clean(pq.sourceLabel || pq.fullSourceLabel || (pq.real ? ([pq.board, pq.code, pq.session, pq.questionRef].filter(Boolean).join(', ')) : 'Original exam-style'), 240);
      const pqBase = Object.assign({}, base, {
        kind: 'pastpaper', pastPaperId: clean(pq.id, 100), real: !!pq.real, sourceLabel: sourceLabel,
        board: clean(pq.board, 30), code: clean(pq.code, 30), paperCode: clean(pq.paperCode, 40), session: clean(pq.session, 40),
        year: Math.max(0, Math.round(Number(pq.year) || 0)), questionRef: clean(pq.questionRef, 40), paperTitle: clean(pq.paperTitle, 240),
        marksNote: clean(pq.marksNote, 500), examMarks: Math.max(0, Math.round(Number(pq.examMarks) || 0))
      });
      if (pq.questionType === 'numeric' || pq.type === 'numeric') {
        const nq = Lesson.normalizeQuestion({ type: 'numeric', prompt: pq.prompt, answer: pq.answer, tolerance: pq.tolerance, unit: pq.unit, why: pq.why, reteach: pq.reteach }, o.title);
        const tol = Math.abs(Number(nq.tolerance) || 0);
        const needUnit = nq.unit ? String(nq.unit) : '';
        const given = readNumericAnswer(text, needUnit);
        const valueOk = Number.isFinite(given) && Math.abs(given - Number(nq.answer)) <= tol + 1e-12;
        const unitOk = needUnit ? normUnitText(text).indexOf(normUnitText(needUnit)) >= 0 : true;
        const points = [{ label: 'Correct value' + (Number.isFinite(given) ? ' (got ' + given + ')' : ''), earned: valueOk, marks: 1 }];
        if (needUnit) points.push({ label: 'Correct unit (' + needUnit + ')', earned: unitOk, marks: 1 });
        const total = points.length;
        const awarded = points.filter(function (p) { return p.earned; }).length;
        const missing = points.filter(function (p) { return !p.earned; }).map(function (p) { return p.label; });
        const correct = awarded === total;
        return { ok: true, marked: true, needsTyped: false, record: Object.assign(pqBase, {
          marked: true, correct: correct, awarded: awarded, total: total, maxMarks: total,
          summary: awarded + ' of ' + total + ' mark' + (total === 1 ? '' : 's') + '. ' + (correct ? 'Correct value' + (needUnit ? ' and unit.' : '.') : 'Missing: ' + missing.join('; ') + '.'),
          why: nq.why || '', reteach: nq.reteach || '', expected: String(nq.display || nq.answer) + (needUnit ? ' ' + needUnit : ''),
          points: points, missingPoints: missing, teachMissing: missing.join('; '),
          model: String(nq.display || nq.answer) + (needUnit ? ' ' + needUnit : ''), retry: true
        }) };
      }
      const q = Lesson.normalizeQuestion({ type: 'written', prompt: pq.prompt, keyPoints: pq.keyPoints || [], minPoints: pq.minPoints || 1, model: pq.model || '', why: pq.why || '', reteach: pq.reteach || '' }, o.title);
      if (!q.keyPoints.length) return { ok: false, marked: false, error: 'This past paper question has no mark-scheme points.' };
      const marked = Lesson.markAnswer(q, text);
      const pts = pointsFromLesson(q, marked.result);
      const total = q.keyPoints.length;
      const awarded = pts.hit.length;
      const missing = pts.points.filter(function (p) { return !p.earned; }).map(function (p) { return p.label; });
      const correct = awarded === total;
      return { ok: true, marked: true, needsTyped: false, record: Object.assign(pqBase, {
        marked: true, correct: correct, awarded: awarded, total: total, maxMarks: total,
        summary: awarded + ' of ' + total + ' mark' + (total === 1 ? '' : 's') + '. ' + (correct ? 'Full marks.' : 'Missing: ' + missing.join('; ') + '.'),
        why: pq.why || '', reteach: pq.reteach || '', expected: pq.model || '', points: pts.points, missingPoints: missing,
        teachMissing: missing.join('; '), model: pq.model || '', retry: true
      }) };
    }
    if (!o.question) return { ok: false, marked: false, error: 'The question was not found.' };
    const q = Lesson.normalizeQuestion(o.question, o.title);
    if (q.type === 'numeric') {
      const tol = Math.abs(Number(q.tolerance) || 0);
      const needUnit = q.unit ? String(q.unit) : '';
      const given = readNumericAnswer(text, needUnit);
      const valueOk = Number.isFinite(given) && Math.abs(given - Number(q.answer)) <= tol + 1e-12;
      const unitOk = needUnit ? normUnitText(text).indexOf(normUnitText(needUnit)) >= 0 : true;
      const points = [{ label: 'Correct value' + (Number.isFinite(given) ? ' (got ' + given + ')' : ''), earned: valueOk, marks: 1 }];
      if (needUnit) points.push({ label: 'Correct unit (' + needUnit + ')', earned: unitOk, marks: 1 });
      const total = points.length;
      const awarded = points.filter(function (p) { return p.earned; }).length;
      const missing = points.filter(function (p) { return !p.earned; }).map(function (p) { return p.label; });
      const correct = awarded === total;
      const summary = correct ? 'Correct value and unit.' : 'Value ' + (valueOk ? 'correct' : 'not correct') + (needUnit ? '; unit ' + (unitOk ? 'correct' : 'missing or wrong (needs ' + needUnit + ')') : '') + '.';
      return { ok: true, marked: true, needsTyped: false, record: Object.assign(base, { marked: true, correct: correct, awarded: awarded, total: total, maxMarks: total, summary: summary, why: q.why || '', reteach: q.reteach || '', expected: String(q.answer) + (needUnit ? ' ' + needUnit : ''), points: points, missingPoints: missing, teachMissing: missing.join('; '), model: String(q.answer) + (needUnit ? ' ' + needUnit : ''), retry: true }) };
    }
    const marked = Lesson.markAnswer(q, text);
    const pts = pointsFromLesson(q, marked.result);
    const total = q.type === 'written' ? Math.max(1, q.keyPoints.length) : 1;
    const awarded = q.type === 'written' ? pts.hit.length : (marked.correct ? 1 : 0);
    const missing = pts.points.filter(function (p) { return !p.earned; }).map(function (p) { return p.label; });
    const teach = missing.length ? missing.join('; ') : '';
    return {
      ok: true, marked: true, needsTyped: false,
      record: Object.assign(base, {
        marked: true, correct: !!marked.correct, awarded: awarded, total: total, maxMarks: total,
        summary: marked.result.summary || (marked.correct ? 'Correct.' : 'Not quite.'), why: marked.result.why || q.why || '',
        reteach: marked.result.reteach || q.reteach || '', expected: q.type === 'written' ? q.model : Lesson.displayAnswer(q),
        points: pts.points, missingPoints: missing, teachMissing: teach, model: q.model || '', retry: true
      })
    };
  }

  return { markTyped: markTyped, recognitionInfo: recognitionInfo, GAP: GAP, OCR_NOTE: OCR_NOTE, OCR_ENGINE: OCR_ENGINE };
});
