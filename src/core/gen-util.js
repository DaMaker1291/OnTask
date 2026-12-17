/* Shared helpers for OnTask procedural lesson generators. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./lessons/kit'));
  else root.OnTaskGenUtil = factory(root.OnTaskLessonKit);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (K) {
  'use strict';
  function makeRng(seed) {
    let a = (Number(seed) >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function int(rng, min, max) { return min + Math.floor(rng() * (max - min + 1)); }
  function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a || 1; }
  function fraction(n, d) { const g = gcd(n, d); return { n: n / g, d: d / g, text: (n / g) + '/' + (d / g), value: n / d }; }
  function round(x, dp) { const m = Math.pow(10, dp == null ? 2 : dp); return Math.round((x + Number.EPSILON) * m) / m; }
  function num(prompt, answer, opts) {
    const o = opts || {};
    return K.numeric(prompt, answer, { tolerance: o.tolerance != null ? o.tolerance : 0.001, unit: o.unit || '', display: o.display != null ? o.display : '', why: o.why || '', reteach: o.reteach || '', hint: o.hint || '' });
  }
  function makeLesson(d) {
    return {
      title: d.title, subject: d.subject, category: d.category, level: d.level, topicKey: d.topicKey || d.title, keywords: d.keywords || [],
      summary: d.summary || '', estimatedMin: 10, generator: d.generator || '', accuracyNote: d.accuracyNote || '',
      track: d.track || '', unit: d.unit || '', unitTitle: d.unitTitle || '', glossary: d.glossary || [],
      steps: d.steps, recap: { points: d.recap || [] }, finalCheck: d.final
    };
  }
  return { makeRng: makeRng, int: int, pick: pick, gcd: gcd, fraction: fraction, round: round, num: num, makeLesson: makeLesson };
});
