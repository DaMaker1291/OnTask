'use strict';
/*
 * OnTask Groq cloud AI marker (Round 36).
 * Marks one answer against the real mark scheme with Groq's OpenAI-style API.
 * The address is fixed to https://api.groq.com/openai/v1 and the model is fixed
 * to openai/gpt-oss-120b, so the key can only ever be sent to Groq.
 * The key is never stored in this module, never logged and never put in a
 * message or error string. If Groq is off, has no key, is offline, takes longer
 * than 15 seconds, rejects the key or sends malformed JSON, mark() returns
 * ok:false so the caller can fall back honestly to the local AI or built-in
 * rules. It never invents a score: the app calculates the total from the
 * canonical mark-scheme points.
 */
const LocalRubric = require('./local-rubric');
const AiMarking = require('./ai-marking');

const GROQ_BASE_URL = 'https://api.groq.com/openai/v1';
const GROQ_MODEL = 'openai/gpt-oss-120b';
const GROQ_MODEL_LABEL = 'openai/gpt-oss-120b';
const GROQ_TIMEOUT_MS = 15000;
const KEY_RE = /gsk_[A-Za-z0-9_-]{8,}/g;

let lastCheck = { ok: false, state: 'unchecked', reason: '', at: 0 };
let busy = false;

function str(v, max) {
  return String(v == null ? '' : v).replace(/\r\n/g, '\n').trim().slice(0, max || 2000);
}

function normalizeConfig(raw) {
  const x = raw && typeof raw === 'object' ? raw : {};
  const settings = x.ai && typeof x.ai === 'object' ? x.ai : x;
  return {
    enabled: !!settings.groqAi || settings.groqEnabled === true,
    apiKey: str(settings.groqApiKey != null ? settings.groqApiKey : settings.apiKey, 400),
    model: GROQ_MODEL,
    baseUrl: GROQ_BASE_URL,
    timeoutMs: GROQ_TIMEOUT_MS
  };
}

/* Remove the key and anything that looks like a Groq key from any text. */
function redact(text, key) {
  let s = String(text == null ? '' : text);
  const k = String(key == null ? '' : key).trim();
  if (k) s = s.split(k).join('[Groq key hidden]');
  s = s.replace(KEY_RE, '[Groq key hidden]');
  return s;
}

function resetCheck() {
  lastCheck = { ok: false, state: 'unchecked', reason: '', at: 0 };
}

function getLastCheck() {
  return Object.assign({}, lastCheck);
}

function setLastCheck(state, reason, ok) {
  lastCheck = { ok: !!ok, state: state, reason: redact(reason || ''), at: Date.now() };
  return lastCheck;
}

function status(settingsAi) {
  const cfg = normalizeConfig(settingsAi);
  const base = {
    enabled: cfg.enabled, hasKey: !!cfg.apiKey, available: false,
    state: 'off', badge: 'Groq AI off', reason: 'Groq AI marking is off. OnTask uses the local AI if it is on, or the built-in rules.',
    model: GROQ_MODEL, modelLabel: GROQ_MODEL_LABEL, baseUrl: GROQ_BASE_URL, timeoutMs: GROQ_TIMEOUT_MS
  };
  if (!cfg.enabled) return base;
  if (!cfg.apiKey) {
    return Object.assign(base, {
      state: 'no-key', badge: 'Groq AI on · no key',
      reason: 'Groq AI marking is on, but no Groq API key is saved. Add your Groq API key in Settings to use it. Until then OnTask uses the local AI if it is on, or the built-in rules.'
    });
  }
  const c = lastCheck;
  if (c.at && c.state === 'ready') {
    return Object.assign(base, {
      available: true, state: 'ready', badge: 'Groq AI on · ready · ' + GROQ_MODEL,
      reason: c.reason || ('Groq cloud AI marking is on: ' + GROQ_MODEL + ' is ready. The app calculates the final score from the mark-scheme points.')
    });
  }
  if (c.at && c.state === 'offline') {
    return Object.assign(base, {
      state: 'offline', badge: 'Groq AI on · offline',
      reason: c.reason || 'Groq cannot be reached right now. OnTask falls back to the local AI if it is on, then the built-in rules, and says so.'
    });
  }
  if (c.at && c.state === 'error') {
    return Object.assign(base, {
      state: 'error', badge: 'Groq AI on · error',
      reason: c.reason || 'Groq reported an error. Check the key in Settings. OnTask falls back to the local AI if it is on, then the built-in rules.'
    });
  }
  // A key is saved but the key has not been checked yet.
  return Object.assign(base, {
    available: true, state: 'ready', badge: 'Groq AI on · ready · ' + GROQ_MODEL,
    reason: 'Groq cloud AI marking is on: ' + GROQ_MODEL + ' is set with a saved key. Press Check key to test the key and connection.'
  });
}

function errorDetail(res, key) {
  const json = res && res.json;
  let detail = '';
  if (json && json.error) {
    detail = typeof json.error === 'string' ? json.error : (json.error.message || json.error.code || '');
  }
  if (!detail && json && json.message) detail = String(json.message);
  if (!detail && res && res.text) detail = String(res.text).slice(0, 300);
  detail = str(detail, 300) || ('HTTP ' + (res && res.status));
  return redact(detail, key);
}

function makeTimeoutError(ms) {
  const e = new Error('Groq took too long to answer (timeout after ' + Math.round(ms / 1000) + ' seconds).');
  e.code = 'timeout';
  return e;
}

function classifyNetworkError(err, key) {
  const raw = String((err && err.message) || err || 'Groq could not be reached.');
  if (err && (err.code === 'timeout' || /timed out|timeout|abort/i.test(raw))) return makeTimeoutError(15000);
  if (/fetch failed|network|ENOTFOUND|ECONNREFUSED|ECONNRESET|EAI_AGAIN|internet|offline|socket|getaddrinfo/i.test(raw)) {
    const e = new Error('Groq could not be reached (no internet connection or network error).');
    e.code = 'offline';
    return e;
  }
  return new Error(redact(raw, key));
}

/* Fetch JSON with a real timeout. Works with the real fetch and fake test fetches. */
async function requestJson(url, init, timeoutMs, fetchImpl, key) {
  const f = fetchImpl || (typeof fetch === 'function' ? fetch : null);
  if (!f) {
    const e = new Error('Groq could not be reached (no internet connection).');
    e.code = 'offline';
    throw e;
  }
  const ms = Math.max(20, Number(timeoutMs) || GROQ_TIMEOUT_MS);
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  let timer = null;
  let timedOut = false;
  const timeoutPromise = new Promise(function (_, reject) {
    timer = setTimeout(function () {
      timedOut = true;
      try { if (controller) controller.abort(); } catch (e) {}
      reject(makeTimeoutError(ms));
    }, ms);
  });
  const reqInit = Object.assign({}, init || {}, controller ? { signal: controller.signal } : {});
  const work = (async function () {
    let res;
    try {
      res = await f(url, reqInit);
    } catch (err) {
      throw classifyNetworkError(err, key);
    }
    const statusCode = Number(res && res.status) || (res && res.ok ? 200 : 0);
    let text = '';
    let json = null;
    if (res && typeof res.text === 'function') {
      try { text = await res.text(); } catch (e) {}
    }
    if (res && typeof res.json === 'function') {
      try { json = await res.json(); } catch (e) { json = null; }
    }
    if (json == null && text) {
      try { json = JSON.parse(text); } catch (e) { json = null; }
    }
    if (!text && json != null) {
      try { text = JSON.stringify(json); } catch (e) { text = ''; }
    }
    return { ok: !!(res && res.ok), status: statusCode, json: json, text: text };
  })();
  try {
    return await Promise.race([work, timeoutPromise]);
  } catch (err) {
    if (timedOut) throw makeTimeoutError(ms);
    throw classifyNetworkError(err, key);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/* Check a key with GET /models. Never throws and never returns the key. */
async function checkKey(settingsAi, opts) {
  const o = opts || {};
  const cfg = normalizeConfig(settingsAi);
  const key = str(o.groqApiKey != null ? o.groqApiKey : cfg.apiKey, 400);
  if (!key) {
    const reason = 'No Groq API key is saved. Add your Groq API key in Settings, then press Check key.';
    const last = setLastCheck('no-key', reason, false);
    return { ok: false, state: 'no-key', reason: reason, error: reason, model: GROQ_MODEL };
  }
  const timeoutMs = Math.max(20, Number(o.timeoutMs) || GROQ_TIMEOUT_MS);
  const started = Date.now();
  try {
    const res = await requestJson(GROQ_BASE_URL + '/models', {
      method: 'GET',
      headers: { Authorization: 'Bearer ' + key, Accept: 'application/json' }
    }, timeoutMs, o.fetchImpl, key);
    if (!res.ok) {
      const reason = 'Groq error (HTTP ' + res.status + '): ' + errorDetail(res, key);
      const state = res.status === 401 || res.status === 403 ? 'error' : 'error';
      setLastCheck(state, reason, false);
      return { ok: false, state: state, status: res.status, reason: reason, error: reason, model: GROQ_MODEL, ms: Date.now() - started };
    }
    const list = res.json && Array.isArray(res.json.data) ? res.json.data : [];
    const ids = list.map(function (m) { return String((m && (m.id || m.name)) || ''); }).filter(Boolean);
    const hasModel = ids.length === 0 ? true : ids.indexOf(GROQ_MODEL) >= 0;
    const reason = 'Groq key works. ' + (hasModel
      ? 'Model ' + GROQ_MODEL + ' is ready.'
      : 'The key works, but model ' + GROQ_MODEL + ' was not listed for this key.');
    setLastCheck('ready', reason, true);
    return {
      ok: true, state: 'ready', status: res.status, reason: reason, model: GROQ_MODEL,
      modelAvailable: hasModel, modelCount: ids.length, ms: Date.now() - started
    };
  } catch (err) {
    const code = err && err.code;
    const state = code === 'offline' || code === 'timeout' ? 'offline' : 'error';
    const reason = redact((err && err.message) || 'Groq could not be reached.', key);
    setLastCheck(state, reason, false);
    return { ok: false, state: state, reason: reason, error: reason, model: GROQ_MODEL, ms: Date.now() - started };
  }
}

function buildGroqMarkPrompt(input) {
  const q = input || {};
  const canonical = LocalRubric.canonicalPoints(q);
  const type = str(q.questionType || q.type || 'written', 30).toLowerCase() || 'written';
  const total = LocalRubric.schemeTotalFor(q, canonical);
  const lines = [];
  const system = [
    'You are OnTask\'s Groq AI marker for a school student. Mark the student\'s actual answer strictly and fairly against ONLY the mark-scheme points below.',
    'Use only the mark-scheme points listed. Do not invent points, marks or a total. The app calculates the final score from your per-point decisions.',
    'Award each point only if the student answer earns it. Give partial credit. Accept correct alternatives, equivalent forms and units, reordered working and correct notation. Ignore small spelling slips when the meaning is right.',
    'Accept equivalent forms and units. For maths and physics formulae, equivalent notation is the same answer: P = I^2 X R, P = I²R, P = I² × R, P = I^2 * R, P = R I² and P = I^2 R all count as the same as P = I^2 R. A letter X or x between two factors means multiply, so never reject an X as a wrong letter or an unknown. Accept Unicode superscripts, √ and LaTeX forms when they mean the same thing, and accept a correct unit written in any normal form.',
    'Do not award a point the student denies, contradicts or does not state. Never award marks to be kind.',
    'Return ONLY valid JSON with this exact shape: {"points":[{"index":1,"earned":true|false,"reason":"one line citing the student answer"}],"awarded":0,"total":0,"feedback":"one short learner feedback sentence","nextStep":"one short next step if any mark was lost, else empty string"}.',
    'Give exactly ' + canonical.length + ' point' + (canonical.length === 1 ? '' : 's') + ', one for each listed point and in order, with real JSON booleans for earned and a one-line reason citing the answer. If any mark is lost, nextStep must be one short, specific next step.'
  ].join(' ');
  lines.push('Subject: ' + (str(q.subject, 80) || 'General'));
  if (q.title) lines.push('Lesson or paper: ' + str(q.title, 160));
  lines.push('Question type: ' + type);
  lines.push('Marks available: ' + total);
  lines.push('');
  lines.push('Question:');
  lines.push(str(q.prompt, 1500) || '(not supplied)');
  if (q.context) lines.push('Context: ' + str(q.context, 500));
  lines.push('');
  lines.push('Mark scheme points (judge each one separately):');
  canonical.forEach(function (p) {
    lines.push(p.index + '. ' + p.label + ' [' + p.marks + ' mark' + (p.marks === 1 ? '' : 's') + ']');
    if (p.accept && p.accept.length) lines.push('   Accept: ' + p.accept.slice(0, 8).join('; '));
    if (p.expected) lines.push('   Expected answer: ' + str(p.expected, 600));
  });
  if (q.expected && type !== 'choice' && !canonical.some(function (p) { return p.expected; })) lines.push('Expected answer: ' + str(q.expected, 600));
  if (q.model && type === 'written') lines.push('Model answer (guide only): ' + str(q.model, 900));
  if (q.unit) lines.push('Required unit: ' + str(q.unit, 60));
  if (Number(q.tolerance) > 0) lines.push('Accepted numeric tolerance: ' + Number(q.tolerance));
  if (q.why) lines.push('Mark-scheme note: ' + str(q.why, 400));
  lines.push('');
  lines.push('Student answer (verbatim, typed text or whiteboard OCR text):');
  lines.push('"""' + str(q.answer, 4000) + '"""');
  lines.push('');
  lines.push('Return only the JSON object with exactly ' + canonical.length + ' point' + (canonical.length === 1 ? '' : 's') + '.');
  return { system: system, user: lines.join('\n') };
}

function groqFail(skipped, reason, cfg, statusCode, rawText) {
  const clean = redact(reason || 'Groq did not answer.', cfg && cfg.apiKey);
  return {
    ok: false, configured: true, groq: true, provider: 'groq', model: GROQ_MODEL,
    skipped: skipped || 'api-error', statusCode: statusCode || 0,
    reason: clean, error: clean
  };
}

/* Mark one answer with Groq. Never throws. */
async function mark(input, opts) {
  const o = opts || {};
  const x = input || {};
  const cfg = normalizeConfig(o.settingsAi || o.config || {});
  if (!cfg.enabled) {
    return { ok: false, configured: false, groq: true, provider: 'groq', model: GROQ_MODEL, skipped: 'disabled', reason: 'Groq AI marking is off.', error: 'Groq AI marking is off.' };
  }
  if (!cfg.apiKey) {
    return { ok: false, configured: false, groq: true, provider: 'groq', model: GROQ_MODEL, skipped: 'no-key', reason: 'No Groq API key is saved. Add a Groq API key in Settings.', error: 'No Groq API key is saved.' };
  }
  if (busy) return groqFail('busy', 'Groq is already marking one answer. OnTask did not stack a second request.', cfg);
  const prompt = buildGroqMarkPrompt(x);
  const timeoutMs = Math.max(20, Number(o.timeoutMs) || GROQ_TIMEOUT_MS);
  busy = true;
  const started = Date.now();
  try {
    const res = await requestJson(GROQ_BASE_URL + '/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: 'Bearer ' + cfg.apiKey
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        temperature: 0,
        response_format: { type: 'json_object' },
        messages: [{ role: 'system', content: prompt.system }, { role: 'user', content: prompt.user }]
      })
    }, timeoutMs, o.fetchImpl, cfg.apiKey);
    if (!res.ok) {
      const detail = errorDetail(res, cfg.apiKey);
      const reason = 'Groq error (HTTP ' + res.status + '): ' + detail;
      if (res.status === 401 || res.status === 403) {
        setLastCheck('error', 'Groq rejected the API key (HTTP ' + res.status + '). Check the Groq API key in Settings.', false);
        return groqFail('bad-key', reason, cfg, res.status);
      }
      return groqFail('api-error', reason, cfg, res.status);
    }
    const choice = res.json && Array.isArray(res.json.choices) ? res.json.choices[0] : null;
    const text = choice && choice.message ? choice.message.content : '';
    if (!text) return groqFail('bad-reply', 'Groq returned an empty reply.', cfg, 0);
    let parsed = null;
    try { parsed = AiMarking.parseModelJson(text); } catch (e) {
      return groqFail('bad-reply', 'Groq did not return valid JSON.', cfg, 0, text);
    }
    if (parsed && typeof parsed === 'object' && !parsed.nextStep && typeof parsed.feedback === 'string' && parsed.feedback.trim()) {
      parsed = Object.assign({}, parsed, { nextStep: parsed.feedback });
    }
    let out = LocalRubric.normaliseLocalMark(parsed, x, { model: GROQ_MODEL, modelLabel: GROQ_MODEL_LABEL });
    if (!out || !out.ok) {
      const reason = redact(String((out && out.reason) || 'Groq did not return a readable mark.').replace(/local AI/gi, 'Groq'), cfg.apiKey);
      return groqFail('bad-reply', reason, cfg, 0, text);
    }
    out.marker = {
      mode: 'ai', provider: 'groq', model: GROQ_MODEL, groq: true,
      label: 'Marked by Groq AI · ' + GROQ_MODEL
    };
    out.provider = 'groq';
    out.groq = true;
    out.model = GROQ_MODEL;
    out.ms = Date.now() - started;
    setLastCheck('ready', 'Groq answered with a mark.', true);
    return out;
  } catch (err) {
    const code = err && err.code;
    const skipped = code === 'timeout' ? 'timeout' : (code === 'offline' ? 'offline' : 'api-error');
    const reason = redact((err && err.message) || 'Groq did not answer.', cfg.apiKey);
    if (code === 'offline' || code === 'timeout') setLastCheck('offline', reason, false);
    return groqFail(skipped, reason, cfg, 0);
  } finally {
    busy = false;
  }
}

module.exports = {
  GROQ_BASE_URL: GROQ_BASE_URL, GROQ_MODEL: GROQ_MODEL, GROQ_MODEL_LABEL: GROQ_MODEL_LABEL, GROQ_TIMEOUT_MS: GROQ_TIMEOUT_MS,
  normalizeConfig: normalizeConfig, redact: redact, resetCheck: resetCheck, getLastCheck: getLastCheck,
  status: status, checkKey: checkKey, buildGroqMarkPrompt: buildGroqMarkPrompt, mark: mark,
  requestJson: requestJson, errorDetail: errorDetail,
  _resetForTests: function () { busy = false; lastCheck = { ok: false, state: 'unchecked', reason: '', at: 0 }; }
};
