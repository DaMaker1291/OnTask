'use strict';
/*
 * Round 39: strict Groq examiner for real past-paper answers.
 * No fallback, no lesson bank, no invented mark-scheme points. The prompt
 * carries only the extracted paper question, exact mark-scheme lines and the
 * learner answer. Every returned point is checked against the real scheme.
 */
const Groq = require('./groq-marker');

function str(v, max) { return String(v == null ? '' : v).replace(/\r\n/g, '\n').trim().slice(0, max || 20000); }
function normCmp(s) {
  return String(s == null ? '' : s).toLowerCase()
    .replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2013\u2014]/g, '-').replace(/\s+/g, ' ').trim();
}

function buildStrictExaminerPrompt(input) {
  const x = input && typeof input === 'object' ? input : {};
  const marksAvailable = Number(x.marksAvailable);
  const schemeLines = Array.isArray(x.markSchemeLines) ? x.markSchemeLines.map(function (l) { return str(l, 500); }).filter(Boolean).join('\n') : str(x.markSchemeText, 12000);
  const system = [
    'You are a strict external examiner marking one real past-paper answer.',
    'Award a mark ONLY when the learner answer matches a mark-scheme point. No benefit of the doubt. No marks for restating the question. Use the exact mark-scheme wording. Never invent a mark-scheme point.',
    'If the question or mark scheme is unclear, missing or does not match the question number, do not guess. Return ONLY {"error":"plain reason"}.',
    'Return ONLY valid JSON with this exact schema: {"marksAwarded":0,"marksAvailable":0,"earned":[{"point":"exact mark scheme wording","quote":"exact words from the learner answer","marks":1}],"missed":[{"point":"exact mark scheme wording","quote":"exact words from the learner answer or empty string","why":"one line explaining why this point was not earned"}],"why":["one line for each missed point"]}.',
    'marksAvailable must equal the marks shown on the paper. marksAwarded must equal the sum of marks in earned. Every point in earned and missed must be copied exactly from the mark scheme lines. earned lists the mark-scheme points the answer does earn, quoted with the learner words. missed lists the points it does not earn, quoted with learner words or an empty string, with one line of why for each missed point. Do not add extra fields or commentary.'
  ].join(' ');
  const user = [
    'Question number: ' + (str(x.questionNumber, 30) || '(not supplied)'),
    'Marks available on the paper: ' + (Number.isFinite(marksAvailable) && marksAvailable > 0 ? marksAvailable : '(unknown)'),
    '',
    'Question text (extracted from the paper page):',
    str(x.questionText, 6000) || '(missing)',
    '',
    'Exact mark scheme lines for this question:',
    schemeLines || '(missing)',
    '',
    'Learner answer:',
    str(x.answer, 8000) || '(empty)'
  ].join('\n');
  return {
    system: system, user: user, temperature: 0,
    schema: {
      marksAwarded: 'integer', marksAvailable: 'integer',
      earned: [{ point: 'exact mark scheme wording', quote: 'learner words', marks: 1 }],
      missed: [{ point: 'exact mark scheme wording', quote: 'learner words or empty', why: 'one line' }],
      why: ['one line per missed point']
    }
  };
}

function parseModelJson(text) {
  let s = String(text == null ? '' : text).trim();
  if (!s) throw new Error('Groq returned an empty reply.');
  s = s.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  let body = s;
  const first = s.indexOf('{'), last = s.lastIndexOf('}');
  if (first >= 0 && last > first) body = s.slice(first, last + 1);
  try { return JSON.parse(body); } catch (e) {}
  const fixed = body.replace(/[\u201c\u201d]/g, '"').replace(/,\s*([}\]])/g, '$1');
  try { return JSON.parse(fixed); } catch (e) {}
  throw new Error('Groq did not return valid JSON.');
}

function fail(errorState, message) {
  return { ok: false, errorState: errorState, message: message, error: message };
}
function pointInScheme(point, schemeText) {
  const p = normCmp(point);
  const s = normCmp(schemeText);
  if (!p || !s) return false;
  if (s.indexOf(p) >= 0) return true;
  // Accept the exact wording without a leading scheme numbering token such as "1(a)" or "1.".
  const stripped = p.replace(/^(?:question\s+)?\d{1,2}\s*(?:\([a-z]\)|[.)])?\s*/i, '').trim();
  return !!stripped && stripped.length >= 4 && s.indexOf(stripped) >= 0;
}

function parseStrictMarkJson(text, opts) {
  const o = opts || {};
  let parsed;
  try { parsed = parseModelJson(text); } catch (e) { return fail('bad-mark', 'Groq did not return valid JSON. No marks were shown.'); }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return fail('bad-mark', 'Groq did not return a mark object. No marks were shown.');
  if (parsed.error) return fail('unclear', Groq.redact(str(parsed.error, 400) || 'Groq said the question or mark scheme was unclear.', o.apiKey));
  const marksAvailable = Number(parsed.marksAvailable);
  const marksAwarded = Number(parsed.marksAwarded);
  if (!Number.isInteger(marksAvailable) || marksAvailable <= 0 || marksAvailable > 200) return fail('bad-mark', 'Groq did not return a valid marksAvailable value. No marks were shown.');
  if (o.marksAvailable != null && marksAvailable !== Number(o.marksAvailable)) {
    return fail('unclear', 'Groq returned a different marks total from the paper (' + marksAvailable + ' instead of ' + o.marksAvailable + '). No marks were shown.');
  }
  if (!Number.isInteger(marksAwarded) || marksAwarded < 0 || marksAwarded > marksAvailable) return fail('bad-mark', 'Groq returned an invalid marksAwarded value. No marks were shown.');
  if (!Array.isArray(parsed.earned) || !Array.isArray(parsed.missed) || !Array.isArray(parsed.why)) {
    return fail('bad-mark', 'Groq did not return the required earned, missed and why lists. No marks were shown.');
  }
  if (parsed.earned.length + parsed.missed.length === 0) return fail('unclear', 'Groq returned no mark-scheme points for this question. No marks were shown.');
  const schemeText = o.markSchemeText || o.markSchemeLines && o.markSchemeLines.join('\n') || '';
  const earned = [];
  for (let i = 0; i < parsed.earned.length; i += 1) {
    const raw = parsed.earned[i];
    const item = typeof raw === 'string' ? { point: raw, quote: '', marks: 1 } : (raw && typeof raw === 'object' ? raw : null);
    if (!item) return fail('bad-mark', 'Groq returned an unreadable earned point. No marks were shown.');
    const point = str(item.point, 600);
    if (!point) return fail('bad-mark', 'Groq returned an earned point with no mark-scheme wording. No marks were shown.');
    if (schemeText && !pointInScheme(point, schemeText)) return fail('unclear', 'Groq returned an earned point that is not in the real mark scheme. No marks were shown.');
    const marks = item.marks == null ? 1 : Number(item.marks);
    if (!Number.isInteger(marks) || marks < 1 || marks > marksAvailable) return fail('bad-mark', 'Groq returned an invalid mark value for an earned point. No marks were shown.');
    earned.push({ point: point, quote: str(item.quote, 600), marks: marks });
  }
  const missed = [];
  for (let i = 0; i < parsed.missed.length; i += 1) {
    const raw = parsed.missed[i];
    const item = typeof raw === 'string' ? { point: raw, quote: '', why: '' } : (raw && typeof raw === 'object' ? raw : null);
    if (!item) return fail('bad-mark', 'Groq returned an unreadable missed point. No marks were shown.');
    const point = str(item.point, 600);
    if (!point) return fail('bad-mark', 'Groq returned a missed point with no mark-scheme wording. No marks were shown.');
    if (schemeText && !pointInScheme(point, schemeText)) return fail('unclear', 'Groq returned a missed point that is not in the real mark scheme. No marks were shown.');
    const why = str(item.why || parsed.why[i] || '', 400);
    missed.push({ point: point, quote: str(item.quote, 600), why: why });
  }
  if (parsed.why.length !== missed.length) return fail('bad-mark', 'Groq did not give one line of why for each missed point. No marks were shown.');
  for (let i = 0; i < parsed.why.length; i += 1) {
    if (!str(parsed.why[i], 400)) return fail('bad-mark', 'Groq gave an empty reason for a missed point. No marks were shown.');
    if (!missed[i].why) missed[i].why = str(parsed.why[i], 400);
  }
  const sum = earned.reduce(function (a, p) { return a + p.marks; }, 0);
  if (sum !== marksAwarded) return fail('bad-mark', 'Groq\'s marks do not add up to its earned points. No marks were shown.');
  return {
    ok: true,
    mark: { marksAwarded: marksAwarded, marksAvailable: marksAvailable, earned: earned, missed: missed, why: parsed.why.map(function (w) { return str(w, 400); }) }
  };
}

async function markWithGroq(input, opts) {
  const o = opts || {};
  const cfg = Groq.normalizeConfig(o.settingsAi || {});
  if (!cfg.enabled) return fail('off', 'Groq AI marking is off in Settings. Turn on Groq AI and save a key before marking a past paper.');
  if (!cfg.apiKey) return fail('no-key', 'No Groq API key is saved. Add a Groq API key in Settings.');
  const x = input && typeof input === 'object' ? input : {};
  const questionText = str(x.questionText, 6000);
  const markSchemeText = str(x.markSchemeText, 12000);
  const answer = str(x.answer, 8000);
  const marksAvailable = Number(x.marksAvailable);
  if (!questionText || !markSchemeText) return fail('unclear', 'The question text or mark scheme lines for this question are missing. Nothing was marked.');
  if (!answer) return fail('empty-answer', 'Type your answer first.');
  if (!Number.isInteger(marksAvailable) || marksAvailable <= 0) return fail('unclear', 'The marks for this question could not be read from the paper. Nothing was marked.');
  const prompt = buildStrictExaminerPrompt(Object.assign({}, x, { questionText: questionText, markSchemeText: markSchemeText, answer: answer, marksAvailable: marksAvailable }));
  const timeoutMs = Math.max(20, Number(o.timeoutMs) || Groq.GROQ_TIMEOUT_MS);
  let res;
  try {
    res = await Groq.requestJson(cfg.baseUrl + '/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: 'Bearer ' + cfg.apiKey },
      body: JSON.stringify({
        model: Groq.GROQ_MODEL,
        temperature: 0,
        response_format: { type: 'json_object' },
        messages: [{ role: 'system', content: prompt.system }, { role: 'user', content: prompt.user }]
      })
    }, timeoutMs, o.fetchImpl, cfg.apiKey);
  } catch (err) {
    const code = err && err.code;
    const msg = Groq.redact((err && err.message) || 'Groq could not be reached.', cfg.apiKey);
    if (code === 'offline' || code === 'timeout') return fail('offline', msg + ' No marks were shown.');
    return fail('service-error', msg + ' No marks were shown.');
  }
  if (!res.ok) {
    const detail = Groq.errorDetail(res, cfg.apiKey);
    if (res.status === 429) return fail('limit', 'Groq\'s limit was reached (HTTP 429). ' + detail + ' No marks were shown.');
    if (res.status === 401 || res.status === 403) return fail('bad-key', 'Groq rejected the API key (HTTP ' + res.status + '). Check the key in Settings. No marks were shown.');
    return fail('service-error', 'Groq could not mark this answer (HTTP ' + res.status + '): ' + detail + '. No marks were shown.');
  }
  const choice = res.json && Array.isArray(res.json.choices) ? res.json.choices[0] : null;
  const content = choice && choice.message ? choice.message.content : '';
  if (!content) return fail('bad-mark', 'Groq returned an empty reply. No marks were shown.');
  const parsed = parseStrictMarkJson(content, { marksAvailable: marksAvailable, markSchemeText: markSchemeText, apiKey: cfg.apiKey });
  if (!parsed.ok) return parsed;
  return { ok: true, mark: parsed.mark, model: Groq.GROQ_MODEL };
}

module.exports = {
  buildStrictExaminerPrompt: buildStrictExaminerPrompt,
  parseStrictMarkJson: parseStrictMarkJson,
  markWithGroq: markWithGroq,
  pointInScheme: pointInScheme
};
