/*
 * OnTask lesson authoring kit. Small pure helpers used by the built-in subject
 * files so every lesson has the same taught shape and markable questions.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskLessonKit = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function typed(prompt, accept, why, reteach, hint) {
    return { type: 'typed', prompt: prompt, accept: Array.isArray(accept) ? accept : [accept], why: why, reteach: reteach, hint: hint || '' };
  }
  function numeric(prompt, answer, opts) {
    const o = opts || {};
    return { type: 'numeric', prompt: prompt, answer: answer, tolerance: o.tolerance != null ? o.tolerance : 0.001, unit: o.unit || '', display: o.display != null ? o.display : '', why: o.why || '', reteach: o.reteach || '', hint: o.hint || '' };
  }
  function choice(prompt, options, answer, why, reteach, hint) {
    return { type: 'choice', prompt: prompt, options: options, answer: answer, why: why, reteach: reteach, hint: hint || '' };
  }
  function written(prompt, keyPoints, minPoints, model, why, reteach, hint) {
    const points = (Array.isArray(keyPoints) ? keyPoints : []).map(function (k) {
      if (Array.isArray(k)) return { label: k[0], any: Array.isArray(k[1]) ? k[1] : [k[1]] };
      return { label: k.label || k[0], any: Array.isArray(k.any) ? k.any : [k.any] };
    });
    return { type: 'written', prompt: prompt, keyPoints: points, minPoints: Math.max(1, Number(minPoints) || 1), model: model || '', why: why || '', reteach: reteach || '', hint: hint || '' };
  }
  function step(title, teach, example, question) {
    return { title: title, teach: teach, example: example, question: question };
  }
  function normalizeStepInput(s) {
    if (Array.isArray(s)) return step(s[0], s[1], s[2], s[3]);
    return s;
  }
  function lesson(spec) {
    const s = spec || {};
    const steps = (s.steps || []).map(normalizeStepInput);
    return {
      id: s.id, title: s.title, subject: s.subject, category: s.category, level: s.level || 'GCSE',
      topicKey: s.topicKey || s.id, keywords: s.keywords || [], estimatedMin: s.estimatedMin || 10,
      summary: s.summary || '', steps: steps,
      recap: { points: Array.isArray(s.recap) ? s.recap : [] },
      finalCheck: s.final || s.finalCheck,
      track: s.track || '', unit: s.unit || '', unitTitle: s.unitTitle || '',
      glossary: Array.isArray(s.glossary) ? s.glossary : [],
      minQuestions: s.minQuestions, proofTrack: s.proofTrack === true, proofBand: s.proofBand || '', sourceOnly: s.sourceOnly === true,
      sourceNote: s.sourceNote || '', sourceUrl: s.sourceUrl || '', handoutSource: s.handoutSource || '', practicePrefix: s.practicePrefix || ''
    };
  }
  return { typed: typed, numeric: numeric, choice: choice, written: written, step: step, lesson: lesson };
});
