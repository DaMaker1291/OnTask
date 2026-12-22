/*
 * OnTask language packs (Round 30).
 * Seven packs: English source plus six draft packs. Round 30 adds the strings
 * for local AI marking and built-in rules marking. Draft packs are marked
 * "status":"draft" and are listed in docs/language-packs-draft-review.md.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./locales/en.json'), require('./locales/es.json'), require('./locales/fr.json'), require('./locales/de.json'), require('./locales/ar.json'), require('./locales/zh.json'), require('./locales/hi.json'));
  else root.OnTaskI18n = factory(root.OnTaskLocales && root.OnTaskLocales.en, root.OnTaskLocales && root.OnTaskLocales.es, root.OnTaskLocales && root.OnTaskLocales.fr, root.OnTaskLocales && root.OnTaskLocales.de, root.OnTaskLocales && root.OnTaskLocales.ar, root.OnTaskLocales && root.OnTaskLocales.zh, root.OnTaskLocales && root.OnTaskLocales.hi);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (en, es, fr, de, ar, zh, hi) {
  'use strict';
  const PACKS = { en: en, es: es, fr: fr, de: de, ar: ar, zh: zh, hi: hi };
  const LANGUAGES = [
    { code: 'en', label: 'English', dir: 'ltr', status: 'source' },
    { code: 'es', label: 'Español', dir: 'ltr', status: 'draft' },
    { code: 'fr', label: 'Français', dir: 'ltr', status: 'draft' },
    { code: 'de', label: 'Deutsch', dir: 'ltr', status: 'draft' },
    { code: 'ar', label: 'العربية', dir: 'rtl', status: 'draft' },
    { code: 'zh', label: '中文', dir: 'ltr', status: 'draft' },
    { code: 'hi', label: 'हिन्दी', dir: 'ltr', status: 'draft' }
  ];
  const CODES = LANGUAGES.map(function (l) { return l.code; });
  const DRAFT_CODES = LANGUAGES.filter(function (l) { return l.status === 'draft'; }).map(function (l) { return l.code; });

  function normalise(code) {
    const c = String(code == null ? '' : code).toLowerCase().split(/[-_]/)[0];
    return CODES.indexOf(c) >= 0 ? c : 'en';
  }
  function getPack(code) {
    const c = normalise(code);
    const p = PACKS[c] || PACKS.en;
    return { code: c, dir: (LANGUAGES.find(function (l) { return l.code === c; }) || {}).dir || 'ltr', status: c === 'en' ? 'source' : (p && p.meta && p.meta.status) || 'draft', strings: (p && p.strings) || {} };
  }
  function t(key, code, vars) {
    const pack = getPack(code);
    let s = Object.prototype.hasOwnProperty.call(pack.strings, key) ? pack.strings[key] : (PACKS.en.strings[key] != null ? PACKS.en.strings[key] : key);
    if (vars && typeof vars === 'object') {
      Object.keys(vars).forEach(function (k) { s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k])); });
    }
    return String(s);
  }
  function missingKeys(code) {
    const base = Object.keys(PACKS.en.strings || {});
    const pack = PACKS[normalise(code)] || {};
    const strings = pack.strings || {};
    return base.filter(function (k) { return typeof strings[k] !== 'string' || !strings[k].trim(); });
  }
  function allKeys() { return Object.keys(PACKS.en.strings || {}); }

  return { LANGUAGES: LANGUAGES, CODES: CODES, DRAFT_CODES: DRAFT_CODES, PACKS: PACKS, normalise: normalise, getPack: getPack, t: t, missingKeys: missingKeys, allKeys: allKeys };
});
