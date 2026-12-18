/*
 * OnTask whiteboard answer marking (Round 10). Pure rules for honest marking:
 * ink is kept, but OnTask does not guess marks from handwriting. A typed
 * fallback is marked against the same mark scheme (key points, value and
 * unit, proof rubric). No network, no sound.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./lesson'), require('./mock-papers'));
  else root.OnTaskWhiteboard = factory(root.OnTaskLesson, root.OnTaskMockPapers);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Lesson, MockPapers) {
  'use strict';

  const GAP = 'OnTask cannot read handwriting offline with enough accuracy in this build. It will not guess a mark from ink. Your whiteboard image is saved and attached to this answer. Type the answer you wrote to mark it now, or send the ink image to Freebuff and paste its checked answer here.';
  function recognitionInfo() { return { available: false, reliable: false, label: 'Offline handwriting reading not available', gap: GAP, fallbacks: ['type', 'freebuff'] }; }
  function clean(v, max) { return String(v == null ? '' : v).replace(/\r\n/g, '\n').trim().slice(0, max || 8000); }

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
    const base = {
      answer: text, ink: ink ? { image: clean(ink.image, 1600000), strokes: Math.max(0, Math.round(Number(ink.strokes) || 0)), width: Math.max(0, Math.round(Number(ink.width) || 0)), height: Math.max(0, Math.round(Number(ink.height) || 0)), provided: true } : null,
      recognition: { method: text ? 'typed-fallback' : 'ink-only', automatic: false, gap: GAP },
      prompt: clean(o.prompt, 2000), title: clean(o.title, 160) || 'Whiteboard answer', subject: clean(o.subject, 60), track: clean(o.track, 10),
      questionRef: clean(o.questionRef, 120), paperId: clean(o.paperId, 80), lessonId: clean(o.lessonId, 80), kind: o.kind === 'mock' ? 'mock' : 'lesson'
    };
    if (!text) {
      return { ok: false, marked: false, needsTyped: true, gap: GAP, record: null, fallbacks: recognitionInfo().fallbacks, draft: base };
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
    if (!o.question) return { ok: false, marked: false, error: 'The question was not found.' };
    const q = Lesson.normalizeQuestion(o.question, o.title);
    if (q.type === 'numeric') {
      const normUnit = function (u) { return String(u == null ? '' : u).toLowerCase().replace(/²/g, '^2').replace(/³/g, '^3').replace(/·/g, '.').replace(/\s+/g, '').replace(/[.,;]+$/g, ''); };
      const scanText = text.replace(/²/g, '^2').replace(/³/g, '^3').replace(/\^\s*-?\d+/g, '^');
      const nums = scanText.match(/-?\d+(?:\.\d+)?/g) || [];
      const given = nums.length ? Number(nums[nums.length - 1]) : NaN;
      const last = nums.length ? text.lastIndexOf(nums[nums.length - 1]) + nums[nums.length - 1].length : text.length;
      const tail = text.slice(last).trim();
      const tol = Math.abs(Number(q.tolerance) || 0);
      const valueOk = Number.isFinite(given) && Math.abs(given - Number(q.answer)) <= tol + 1e-12;
      const needUnit = q.unit ? String(q.unit) : '';
      const unitOk = needUnit ? (normUnit(tail).indexOf(normUnit(needUnit)) >= 0 || normUnit(tail) === normUnit(needUnit)) : true;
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

  return { markTyped: markTyped, recognitionInfo: recognitionInfo, GAP: GAP };
});
