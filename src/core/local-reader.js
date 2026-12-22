'use strict';
/*
 * OnTask local reader (Round 27).
 * A small optional local model reads handwriting or typed maths and, from Round
 * 30, marks answers point by point against the real mark scheme. The app still
 * calculates the final score from the canonical mark-scheme points, so the model
 * can never invent marks. If the model is unavailable, slow or gives a bad
 * reply, OnTask silently falls back to the built-in rules. Default Qwen3.5 2B Q4
 * via Ollama, else llama.cpp. Never allows a 7B+ model, never pulls a model,
 * runs one request at a time, unloads Ollama after each call, and stops if free
 * memory is low. Safe to import in Node tests with mocked fetch/memory.
 */
const os = require('os');
const { execFileSync } = require('child_process');
const AiMarking = require('./ai-marking');
const LocalRubric = require('./local-rubric');
const MARK_TIMEOUT_MS = 45000;
// Reading handwriting waits while the local model makes progress. There is no
// fixed 120 s cap: the idle timer resets on each streamed token, and a real
// upper bound stops a stuck model from hanging forever.
const READ_IDLE_TIMEOUT_MS = 180000;
const READ_MAX_MS = 20 * 60 * 1000;
const READ_PROGRESS_MS = 5000;

const MODELS = [
  // approxMb is the download size; requiredFreeMb includes enough headroom to
  // load the model into reusable memory (qwen3.5:2b needs about 3.2 GB).
  { id: 'qwen3.5-2b-q4', label: 'Qwen3.5 2B Q4', ollamaTag: 'qwen3.5:2b', approxMb: 1200, requiredFreeMb: 3200, recommended: true },
  { id: 'qwen3.5-4b-q4', label: 'Qwen3.5 4B Q4 (opt-in, bigger)', ollamaTag: 'qwen3.5:4b', approxMb: 2800, requiredFreeMb: 4800, optIn: true },
  { id: 'llama3.2-3b-q4', label: 'Llama 3.2 3B Q4 (opt-in, bigger)', ollamaTag: 'llama3.2:3b', approxMb: 2100, requiredFreeMb: 4100, optIn: true }
];
const DEFAULT_MODEL_ID = 'qwen3.5-2b-q4';
const CONTEXT_MIN = 2048;
const CONTEXT_MAX = 4096;
const CONTEXT_DEFAULT = 2048;
const DEFAULT_OLLAMA_URL = 'http://127.0.0.1:11434';
const DEFAULT_LLAMA_URL = 'http://127.0.0.1:8080';
const SMALL_MODEL_NOTE = 'A small model makes more mistakes than a big one. It can read your writing and mark each point against the mark scheme, but the app calculates the final score from the mark-scheme points, not from the model.';
const BIG_MODEL_RE = /(?:^|[^0-9])(?:7|8|9|1[0-9]|2[0-9]|3[0-9]|[4-9]0)b(?:[^a-z]|$)|70b|mixtral|qwen.*(?:7|14|32|72)b|llama.*(?:7|8|13|70)b/i;

let busy = false;
let lastProbe = { checkedAt: 0, ollama: false, llama: false, models: [], error: '' };
let memoryForTests = null;

function modelById(id) {
  return MODELS.find(function (m) { return m.id === id; }) || null;
}
function getModel(id) {
  return modelById(id) || MODELS[0];
}
function isAllowedModel(id) {
  return MODELS.some(function (m) { return m.id === id; });
}
function clampContext(value) {
  let n = Number(value);
  if (!Number.isFinite(n)) n = CONTEXT_DEFAULT;
  n = Math.round(n / 256) * 256;
  if (n < CONTEXT_MIN) n = CONTEXT_MIN;
  if (n > CONTEXT_MAX) n = CONTEXT_MAX;
  return n;
}
function cleanUrl(value, fallback) {
  const s = String(value == null ? '' : value).trim();
  if (!/^https?:\/\/[^\s]+$/i.test(s)) return fallback;
  return s.replace(/\/+$/, '');
}
function normalizeConfig(input) {
  const outer = input && typeof input === 'object' ? input : {};
  const x = outer.localReader && typeof outer.localReader === 'object' ? Object.assign({}, outer, outer.localReader) : outer;
  const requested = String(x.localModel != null ? x.localModel : (x.modelId != null ? x.modelId : '')).trim();
  const rejectedModel = !!requested && !isAllowedModel(requested) && (BIG_MODEL_RE.test(requested) || /b$/i.test(requested));
  const modelId = isAllowedModel(requested) ? requested : DEFAULT_MODEL_ID;
  const backend = ['auto', 'ollama', 'llama.cpp', 'bundled'].indexOf(String(x.localBackend || 'auto')) >= 0 ? String(x.localBackend || 'auto') : 'auto';
  return {
    enabled: !!x.localRead || x.enabled === true,
    modelId: modelId,
    model: getModel(modelId),
    requestedModel: requested,
    rejectedModel: rejectedModel,
    context: clampContext(x.localContext),
    backend: backend,
    ollamaUrl: cleanUrl(x.localOllamaUrl, DEFAULT_OLLAMA_URL),
    llamaUrl: cleanUrl(x.localLlamaUrl, DEFAULT_LLAMA_URL)
  };
}
function vmStatFreeBytes(text) {
  const pageMatch = /page size of (\d+) bytes/i.exec(String(text || ''));
  const pageSize = pageMatch ? Number(pageMatch[1]) : 16384;
  const grab = function (name) {
    const m = new RegExp(name + '\\s*:\\s*(\\d+)', 'i').exec(String(text || ''));
    return m ? Number(m[1]) : 0;
  };
  const pages = grab('Pages free') + grab('Pages inactive') + grab('Pages speculative') + grab('Pages purgeable');
  return pages > 0 && pageSize > 0 ? pages * pageSize : 0;
}
function availableFreeBytes(opts) {
  // macOS reports only truly free pages through os.freemem(); most reusable memory
  // sits in inactive/speculative pages. Use vm_stat so the free-memory guard is
  // realistic on an 8 GB M1 Mac, while still stopping when memory is really low.
  const o = opts || {};
  // Test hook only: a supplied test memory value always wins over the real
  // vm_stat/os.freemem read, so tests give the same result on macOS and Linux.
  // memoryForTests is null in the app, so real macOS behaviour is unchanged.
  if (typeof memoryForTests === 'function') {
    try { const v = memoryForTests(o); if (typeof v === 'number' && Number.isFinite(v)) return v; } catch (e) {}
  }
  const platform = o.platform || process.platform;
  if (platform === 'darwin') {
    try {
      const out = typeof o.vmStat === 'string' ? o.vmStat : execFileSync('/usr/bin/vm_stat', { encoding: 'utf8', timeout: 300 });
      const bytes = vmStatFreeBytes(out);
      if (bytes > 0) return bytes;
    } catch (e) {}
  }
  if (typeof o.freemem === 'number' && Number.isFinite(o.freemem)) return o.freemem;
  return os.freemem();
}
function memorySnapshot(opts) {
  const o = opts || {};
  let freeBytes = o.freeBytes, totalBytes = o.totalBytes;
  if (typeof o.memory === 'function') {
    try { const m = o.memory() || {}; if (m.freeBytes != null) freeBytes = m.freeBytes; if (m.totalBytes != null) totalBytes = m.totalBytes; } catch (e) {}
  }
  if (freeBytes == null) freeBytes = availableFreeBytes(o);
  if (totalBytes == null) totalBytes = os.totalmem();
  return { freeMb: Math.max(0, Math.round(Number(freeBytes) / 1048576)), totalMb: Math.max(0, Math.round(Number(totalBytes) / 1048576)) };
}
function requiredFreeMbFor(cfg) {
  const model = cfg && cfg.model ? cfg.model : MODELS[0];
  if (model.requiredFreeMb != null) return Math.max(600, Number(model.requiredFreeMb));
  return Math.max(600, Number(model.approxMb || 0) + 2000);
}
/* One memory rule for the badge, the Check button, reading and marking: the same
 * reusable-memory measure (vm_stat on macOS) and the same required amount. */
function memoryGate(cfg, opts) {
  const mem = memorySnapshot(opts);
  const requiredFreeMb = requiredFreeMbFor(cfg);
  return { mem: mem, requiredFreeMb: requiredFreeMb, ok: mem.freeMb >= requiredFreeMb };
}
function backendLabel(backend, cfg) {
  if (backend === 'ollama') return 'Ollama';
  if (backend === 'llama.cpp') return 'llama.cpp';
  return 'existing offline reader';
}
function selectBackend(cfg, probe) {
  const p = probe || lastProbe || {};
  if (cfg.backend === 'ollama') return p.ollama ? 'ollama' : 'bundled';
  if (cfg.backend === 'llama.cpp') return p.llama ? 'llama.cpp' : 'bundled';
  if (cfg.backend === 'bundled') return 'bundled';
  if (p.ollama) return 'ollama';
  if (p.llama) return 'llama.cpp';
  return 'bundled';
}
function modelPresent(probe, cfg) {
  const p = probe || lastProbe || {};
  const list = Array.isArray(p.models) ? p.models : [];
  return list.some(function (m) {
    const name = String(m && typeof m === 'object' ? (m.name || m.model || m.id) : m || '').toLowerCase();
    const tag = cfg.model.ollamaTag.toLowerCase();
    return name === tag || name === tag + ':latest' || name.indexOf(tag) === 0;
  });
}
function fallback(skipped, reason, cfg, extra) {
  return Object.assign({
    ok: false, skipped: skipped, localRead: false, engineKind: 'local-ai-unavailable',
    label: 'Local AI reader not available',
    reason: reason,
    fallbackNote: reason + ' OnTask used the existing offline reader instead.',
    model: cfg ? cfg.model.id : '', modelLabel: cfg ? cfg.model.label : ''
  }, extra || {});
}
/* Plain on-screen note when the local model was slow and Tesseract read the ink. */
function fallbackNoteFor(localFail) {
  if (localFail && (localFail.slowModel || localFail.skipped === 'timeout')) {
    return 'The small model was slow, so OnTask read your handwriting roughly with the offline Tesseract reader. Check the recognised text and fix any misread words before marking.';
  }
  return 'Local AI reading did not run (' + ((localFail && localFail.reason) || 'it was not available') + '). OnTask used the existing offline handwriting reader instead.';
}
function status(settingsAi, opts) {
  const o = opts || {};
  const cfg = normalizeConfig(settingsAi);
  const gate = memoryGate(cfg, o);
  const mem = gate.mem;
  const probe = o.probe || lastProbe || {};
  const backend = selectBackend(cfg, probe);
  const requiredFreeMb = gate.requiredFreeMb;
  const memoryOk = gate.ok;
  const installed = backend !== 'ollama' || modelPresent(probe, cfg);
  let reason = '';
  let badge = 'Off · existing reader';
  let state = 'off';
  let available = false;
  if (!cfg.enabled) {
    state = 'off';
    badge = 'Off · existing reader';
    reason = 'Local AI reading and marking is off. OnTask uses the existing offline reader or built-in rules.';
  } else if (cfg.rejectedModel) {
    state = 'model-too-big';
    badge = 'Local AI on · model too big';
    reason = 'That model is too big for this Mac. OnTask only allows Qwen3.5 2B, Qwen3.5 4B or Llama 3.2 3B. Using the existing reader.';
  } else if (!memoryOk) {
    const shortMb = Math.max(0, requiredFreeMb - mem.freeMb);
    state = 'low-memory';
    badge = 'Local AI on · low memory: ' + mem.freeMb + ' MB free, needs ' + requiredFreeMb + ' MB';
    reason = 'Low memory: ' + mem.freeMb + ' MB free, but ' + cfg.model.label + ' needs ' + requiredFreeMb + ' MB free to load. Free up about ' + shortMb + ' MB. Until then OnTask uses the existing offline reader.';
  } else if (backend === 'bundled') {
    state = 'ollama-off';
    badge = 'Local AI on · Ollama off';
    reason = 'Ollama and llama.cpp were not found. OnTask uses the existing offline reader.';
  } else if (!installed) {
    state = 'model-missing';
    badge = 'Local AI on · model missing: ' + cfg.model.ollamaTag;
    reason = 'The model ' + cfg.model.label + ' is not installed in Ollama. In a terminal run: ollama pull ' + cfg.model.ollamaTag + '. Until then OnTask uses the existing offline reader.';
  } else {
    state = 'ready';
    available = true;
    badge = 'Local AI on · ' + cfg.model.label;
    reason = 'Local AI reading and marking is on: ' + cfg.model.label + ' via ' + backendLabel(backend, cfg) + ' is ready. It reads and marks each point against the mark scheme; the app calculates the final score from the mark-scheme points.';
  }
  if (o.busy != null ? o.busy : busy) {
    state = 'busy';
    badge = 'Local AI on · busy';
    reason = 'The local AI reader is already reading one answer. A second request is dropped back to the existing reader, not stacked.';
  }
  return {
    enabled: cfg.enabled, available: available, busy: o.busy != null ? !!o.busy : busy,
    model: cfg.model.id, modelLabel: cfg.model.label, modelMb: cfg.model.approxMb, requiredFreeMb: requiredFreeMb,
    context: cfg.context, backend: backend, backendLabel: backendLabel(backend, cfg),
    freeMb: mem.freeMb, totalMb: mem.totalMb, memoryOk: memoryOk, installed: installed,
    rejectedModel: cfg.rejectedModel, requestedModel: cfg.requestedModel,
    state: state, badge: badge, reason: reason, smallModelNote: SMALL_MODEL_NOTE, note: SMALL_MODEL_NOTE,
    models: MODELS.map(function (m) { return { id: m.id, label: m.label, approxMb: m.approxMb, requiredFreeMb: m.requiredFreeMb, recommended: !!m.recommended, optIn: !!m.optIn }; })
  };
}

function timeoutSignal(ms) {
  if (typeof AbortController !== 'function') return null;
  const c = new AbortController();
  const t = setTimeout(function () { try { c.abort(); } catch (e) {} }, Math.max(200, ms || 800));
  if (t.unref) t.unref();
  return { signal: c.signal, clear: function () { clearTimeout(t); } };
}
async function fetchJson(url, options, fetchImpl, timeoutMs) {
  const f = fetchImpl || (typeof fetch === 'function' ? fetch : null);
  if (!f) throw new Error('No fetch is available in this runtime.');
  const ts = timeoutSignal(timeoutMs || 1500);
  try {
    const res = await f(url, Object.assign({}, options || {}, ts ? { signal: ts.signal } : {}));
    const statusCode = Number(res && res.status) || (res && res.ok ? 200 : 0);
    let json = null;
    if (res && typeof res.json === 'function') {
      try { json = await res.json(); } catch (e) { json = null; }
    }
    return { ok: !!(res && res.ok), status: statusCode, json: json, text: res && typeof res.text === 'function' ? await res.text().catch(function () { return ''; }) : '' };
  } finally {
    if (ts) ts.clear();
  }
}
async function probe(opts) {
  const o = opts || {};
  const cfg = normalizeConfig(o.settingsAi || o.config || o);
  const fetchImpl = o.fetchImpl;
  const out = { checkedAt: Date.now(), ollama: false, llama: false, models: [], error: '' };
  try {
    const r = await fetchJson(cfg.ollamaUrl + '/api/tags', { method: 'GET' }, fetchImpl, o.timeoutMs || 900);
    if (r.ok) {
      out.ollama = true;
      out.models = Array.isArray(r.json && r.json.models) ? r.json.models.map(function (m) { return { name: String((m && (m.name || m.model)) || ''), size: m && m.size }; }) : [];
    }
  } catch (e) {}
  try {
    const r2 = await fetchJson(cfg.llamaUrl + '/health', { method: 'GET' }, fetchImpl, o.timeoutMs || 900);
    if (r2.ok) out.llama = true;
  } catch (e) {}
  lastProbe = out;
  return out;
}
function getProbe() { return Object.assign({}, lastProbe, { models: (lastProbe.models || []).slice() }); }
function _resetForTests() {
  busy = false;
  memoryForTests = null;
  lastProbe = { checkedAt: 0, ollama: false, llama: false, models: [], error: '' };
}
function _setMemoryForTests(fn) {
  memoryForTests = typeof fn === 'function' ? fn : null;
}

function buildReadPrompt(input, typed) {
  const x = input || {};
  const context = [];
  if (x.subject) context.push('Subject: ' + x.subject);
  if (x.title) context.push('Lesson: ' + x.title);
  if (x.prompt) context.push('Question: ' + String(x.prompt).slice(0, 700));
  if (x.strokeSummary) context.push('Ink: ' + String(x.strokeSummary).slice(0, 120));
  const system = 'You are a careful handwriting and school maths transcriber. Transcribe exactly what the learner wrote, including numbers, algebra and formulae. Do not solve it, do not correct mistakes, and do not award marks. A written X or x between two factors means multiply, for example P = I² X R; keep it as written. Preserve superscripts such as I². Return ONLY JSON: {"text":"clean plain text or formula","latex":"LaTeX if it is maths, else empty string","confidence":0-100,"unsure":true or false,"explanation":"one short plain sentence saying what you read"}. If you cannot read a mark with confidence, set unsure true.';
  const user = typed
    ? 'Clean this typed maths into plain text or LaTeX without changing its meaning or solving it.\n' + context.join('\n') + '\nTyped answer: ' + String(x.text != null ? x.text : x.typedText || '').slice(0, 2000) + '\nReturn ONLY the JSON object.'
    : 'Read the handwriting in the image and return the JSON object.\n' + context.join('\n');
  return { system: system, user: user };
}
function parseReadReply(raw) {
  let obj = raw;
  if (typeof raw === 'string') {
    try { obj = AiMarking.parseModelJson(raw); } catch (e) { obj = null; }
  }
  if (!obj || typeof obj !== 'object') return { ok: false, error: 'The local reader did not return usable JSON.' };
  let text = String(obj.text != null ? obj.text : (obj.transcription != null ? obj.transcription : (obj.latex != null ? obj.latex : ''))).trim();
  const latex = String(obj.latex != null ? obj.latex : '').trim();
  if (!text && latex) text = latex;
  if (!text) return { ok: false, error: 'The local reader did not return usable text.' };
  let confidence = Number(obj.confidence);
  if (!Number.isFinite(confidence)) confidence = 70;
  if (confidence > 0 && confidence <= 1) confidence = confidence * 100;
  confidence = Math.max(0, Math.min(100, Math.round(confidence)));
  return {
    ok: true, text: text.slice(0, 4000), latex: latex.slice(0, 4000),
    confidence: confidence, unsure: !!obj.unsure,
    explanation: String(obj.explanation != null ? obj.explanation : (obj.note != null ? obj.note : '')).trim().slice(0, 500)
  };
}
function dataUrlParts(image) {
  const m = String(image || '').match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=\s]+)$/);
  if (!m) return null;
  return { mediaType: m[1], data: m[2].replace(/\s+/g, '') };
}
function parseOllamaText(res) {
  const j = res && res.json ? res.json : {};
  if (j && j.message && j.message.content != null) return String(j.message.content);
  if (j && j.response != null) return String(j.response);
  return '';
}
async function ollamaChat(cfg, prompt, imageData, ctx, opts) {
  const body = {
    model: cfg.model.ollamaTag, stream: false, format: 'json', keep_alive: 0,
    options: { temperature: 0, num_ctx: ctx },
    messages: [{ role: 'system', content: prompt.system }, { role: 'user', content: prompt.user }]
  };
  if (opts.maxTokens) body.options.num_predict = Math.max(32, Number(opts.maxTokens) || 400);
  if (imageData) body.messages[1].images = [imageData];
  const res = await fetchJson(cfg.ollamaUrl + '/api/chat', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  }, opts.fetchImpl, opts.timeoutMs || 120000);
  if (!res.ok) {
    const detail = res.json && res.json.error ? String(res.json.error) : ('HTTP ' + res.status);
    const err = new Error(detail); err.statusCode = res.status; throw err;
  }
  return parseOllamaText(res);
}
function positiveMs(value, fallbackMs) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallbackMs;
}
function slowModelError(kind, idleMs, maxMs, startedAt) {
  const e = new Error(kind === 'max' ? 'The small model took too long.' : 'The small model stopped making progress.');
  e.code = 'timeout';
  e.slowModel = true;
  e.slowKind = kind;
  e.idleMs = idleMs;
  e.maxMs = maxMs;
  e.elapsedMs = Date.now() - startedAt;
  return e;
}
/* Stream tokens from Ollama while reading. The wait adapts to the machine: every
 * token resets the idle timer, and the absolute upper bound still stops a hang.
 * Works with a normal fetch Response (web stream) and with simple test fakes. */
async function ollamaReadChat(cfg, prompt, imageData, ctx, opts) {
  const o = opts || {};
  const idleMs = positiveMs(o.idleTimeoutMs, READ_IDLE_TIMEOUT_MS);
  const maxMs = positiveMs(o.maxReadMs, READ_MAX_MS);
  const startedAt = Date.now();
  const onProgress = typeof o.onProgress === 'function' ? o.onProgress : null;
  const body = {
    model: cfg.model.ollamaTag, stream: true, format: 'json', keep_alive: 0,
    options: { temperature: 0, num_ctx: ctx },
    messages: [{ role: 'system', content: prompt.system }, { role: 'user', content: prompt.user }]
  };
  if (o.maxTokens) body.options.num_predict = Math.max(32, Number(o.maxTokens) || 400);
  if (imageData) body.messages[1].images = [imageData];
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  let failSlow = null;
  const slowPromise = new Promise(function (_, reject) { failSlow = reject; });
  let idleTimer = null;
  let maxTimer = null;
  function abortSlow(kind) {
    const err = slowModelError(kind, idleMs, maxMs, startedAt);
    try { if (controller) controller.abort(); } catch (e) {}
    try { failSlow(err); } catch (e) {}
  }
  function armIdle() {
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(function () { abortSlow('idle'); }, idleMs);
    if (idleTimer.unref) idleTimer.unref();
  }
  maxTimer = setTimeout(function () { abortSlow('max'); }, maxMs);
  if (maxTimer.unref) maxTimer.unref();
  armIdle();
  let content = '';
  function noteProgress() {
    armIdle();
    if (onProgress) {
      try { onProgress({ phase: 'streaming', elapsedMs: Date.now() - startedAt, chars: content.length, idleTimeoutMs: idleMs, maxReadMs: maxMs }); } catch (e) {}
    }
  }
  function handleObject(j) {
    if (j && j.error) throw new Error(String(j.error));
    if (!j) return;
    const piece = (j.message && j.message.content != null) ? String(j.message.content) : (j.response != null ? String(j.response) : '');
    if (piece) { content += piece; noteProgress(); }
  }
  function handleLine(line) {
    const t = String(line || '').trim();
    if (!t) return;
    let j = null;
    try { j = JSON.parse(t); } catch (e) { return; }
    handleObject(j);
  }
  try {
    const init = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
    if (controller) init.signal = controller.signal;
    const fetcher = o.fetchImpl || (typeof fetch === 'function' ? fetch : null);
    if (!fetcher) throw new Error('No fetch is available in this runtime.');
    const res = await Promise.race([fetcher(cfg.ollamaUrl + '/api/chat', init), slowPromise]);
    const statusCode = Number(res && res.status) || (res && res.ok ? 200 : 0);
    if (!res || !res.ok) {
      let detail = 'HTTP ' + statusCode;
      try { if (res && typeof res.json === 'function') { const j = await res.json(); if (j && j.error) detail = String(j.error); } } catch (e) {}
      const err = new Error(detail); err.statusCode = statusCode; throw err;
    }
    if (res.body && typeof res.body.getReader === 'function') {
      const reader = res.body.getReader();
      const decoder = typeof TextDecoder === 'function' ? new TextDecoder() : null;
      let buf = '';
      while (true) {
        const step = await Promise.race([reader.read(), slowPromise]);
        if (step && step.value != null) {
          buf += decoder ? decoder.decode(step.value, { stream: true }) : Buffer.from(step.value).toString('utf8');
        }
        let nl;
        while ((nl = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, nl);
          buf = buf.slice(nl + 1);
          handleLine(line);
        }
        if (!step || step.done) break;
      }
      if (decoder) buf += decoder.decode();
      if (buf.trim()) handleLine(buf);
    } else if (typeof res.text === 'function') {
      const txt = await Promise.race([res.text(), slowPromise]);
      const trimmed = String(txt || '').trim();
      if (trimmed) {
        if (trimmed.indexOf('\n') < 0) handleLine(trimmed);
        else trimmed.split('\n').forEach(handleLine);
      }
    } else if (typeof res.json === 'function') {
      const j = await Promise.race([res.json(), slowPromise]);
      handleObject(j);
    }
    if (!content) throw new Error('The local reader returned an empty reply.');
    return content;
  } finally {
    if (idleTimer) clearTimeout(idleTimer);
    if (maxTimer) clearTimeout(maxTimer);
  }
}
async function unloadOllama(cfg, opts) {
  // Explicitly unload after each read so the model is not kept in memory on an 8 GB Mac.
  try {
    await fetchJson(cfg.ollamaUrl + '/api/generate', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: cfg.model.ollamaTag, prompt: '', stream: false, keep_alive: 0 })
    }, opts.fetchImpl, opts.unloadTimeoutMs || 1500);
  } catch (e) {}
}
async function llamaChat(cfg, prompt, dataUrl, ctx, opts) {
  let userContent = prompt.user;
  if (dataUrl) {
    userContent = [{ type: 'text', text: prompt.user }, { type: 'image_url', image_url: { url: dataUrl } }];
    const parts = dataUrlParts(dataUrl);
    if (parts) userContent[1].image_url.url = 'data:' + parts.mediaType + ';base64,' + parts.data;
  }
  const res = await fetchJson(cfg.llamaUrl + '/v1/chat/completions', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: cfg.model.id, stream: false, temperature: 0, max_tokens: 600, n_ctx: ctx,
      messages: [{ role: 'system', content: prompt.system }, { role: 'user', content: userContent }]
    })
  }, opts.fetchImpl, opts.timeoutMs || 120000);
  if (!res.ok) { const e = new Error('llama.cpp error (HTTP ' + res.status + ')'); e.statusCode = res.status; throw e; }
  const choice = res.json && Array.isArray(res.json.choices) ? res.json.choices[0] : null;
  const txt = choice && choice.message ? choice.message.content : '';
  if (!txt) throw new Error('The local reader returned an empty reply.');
  return String(txt);
}
function classifyError(err, cfg, backend) {
  const msg = String((err && err.message) || err || 'The local reader failed.');
  const code = err && err.statusCode;
  if (backend === 'ollama' && code === 404) return 'The model ' + cfg.model.label + ' is not installed in Ollama. In a terminal run: ollama pull ' + cfg.model.ollamaTag + '. OnTask did not download it automatically.';
  if (backend === 'ollama' && /fetch failed|ECONNREFUSED|abort|timeout/i.test(msg)) return 'Could not reach Ollama at ' + cfg.ollamaUrl + '. Start Ollama and make sure ' + cfg.model.label + ' is installed.';
  if (backend === 'llama.cpp' && /fetch failed|ECONNREFUSED|abort|timeout/i.test(msg)) return 'Could not reach llama.cpp at ' + cfg.llamaUrl + '.';
  return msg.slice(0, 400);
}

/* Read one image or typed maths answer. Never throws; guards are always checked. */
async function read(input, opts) {
  const o = opts || {};
  const x = input || {};
  const cfg = normalizeConfig(o.settingsAi || o.config || {});
  if (!cfg.enabled) return fallback('disabled', 'Local AI reading is off. OnTask used the existing reader.', cfg);
  if (cfg.rejectedModel) return fallback('model-too-big', 'That model is too big for this Mac. OnTask only allows Qwen3.5 2B, Qwen3.5 4B or Llama 3.2 3B. It did not use or download a bigger model.', cfg);
  const gate = memoryGate(cfg, o);
  const mem = gate.mem;
  const requiredFreeMb = gate.requiredFreeMb;
  if (!gate.ok) return fallback('low-memory', 'Low memory: ' + mem.freeMb + ' MB free, but ' + cfg.model.label + ' needs ' + requiredFreeMb + ' MB free to load. Free up about ' + Math.max(0, requiredFreeMb - mem.freeMb) + ' MB.', cfg);
  if (busy) return fallback('busy', 'The local AI reader is already reading one answer. OnTask dropped this request to the existing reader instead of stacking it.', cfg);
  const isTyped = x.mode === 'typed' || (!x.image && x.text != null);
  let probeNow = o.probe;
  if (!probeNow) {
    if (!lastProbe.checkedAt) probeNow = await probe({ settingsAi: o.settingsAi || o.config, fetchImpl: o.fetchImpl, timeoutMs: o.probeTimeoutMs });
    else probeNow = lastProbe;
  }
  const backend = selectBackend(cfg, probeNow);
  if (backend === 'bundled') return fallback('bundled', 'Ollama and llama.cpp were not found. OnTask uses the existing offline reader. Install Ollama (or llama.cpp) and the model to turn on local AI reading.', cfg);
  if (backend === 'ollama' && !modelPresent(probeNow, cfg)) return fallback('model-missing', 'The model ' + cfg.model.label + ' is not installed in Ollama. In a terminal run: ollama pull ' + cfg.model.ollamaTag + '. OnTask did not download it automatically.', cfg);
  const prompt = buildReadPrompt(x, isTyped);
  const image = x.image || '';
  let imageData = '';
  if (!isTyped) {
    const parts = dataUrlParts(image);
    if (!parts) return fallback('no-image', 'No readable handwriting image was supplied.', cfg);
    imageData = parts.data;
  }
  const onProgressIn = typeof o.onProgress === 'function' ? o.onProgress : null;
  const progress = function (p) { if (onProgressIn) { try { onProgressIn(p); } catch (e) {} } };
  const readStarted = Date.now();
  let heartbeat = null;
  if (onProgressIn) {
    const everyMs = positiveMs(o.progressEveryMs, READ_PROGRESS_MS);
    heartbeat = setInterval(function () {
      progress({ phase: 'waiting', elapsedMs: Date.now() - readStarted, chars: 0 });
    }, everyMs);
    if (heartbeat.unref) heartbeat.unref();
  }
  busy = true;
  const started = Date.now();
  try {
    let raw = '';
    if (backend === 'ollama') {
      try {
        raw = await ollamaReadChat(cfg, prompt, imageData, cfg.context, Object.assign({}, o, { onProgress: progress }));
      } finally {
        await unloadOllama(cfg, o);
      }
    } else {
      raw = await llamaChat(cfg, prompt, isTyped ? '' : 'data:image/png;base64,' + imageData, cfg.context, Object.assign({}, o, { timeoutMs: positiveMs(o.maxReadMs || o.timeoutMs, READ_MAX_MS) }));
    }
    const parsed = parseReadReply(raw);
    if (!parsed.ok) return fallback('bad-reply', parsed.error, cfg);
    return {
      ok: true, localRead: true, engineKind: 'local-ai', readBy: 'local-ai', provider: 'local',
      backend: backend, engineLabel: backendLabel(backend, cfg),
      engine: 'Local AI reader (' + cfg.model.label + ' via ' + backendLabel(backend, cfg) + ')',
      label: 'Read by local AI · ' + cfg.model.label,
      text: parsed.text, latex: parsed.latex, confidence: parsed.confidence, unsure: parsed.unsure,
      explanation: parsed.explanation, confidenceNote: parsed.confidence < 70 || parsed.unsure ? 'The small local model was not fully sure. Check the recognised text before marking.' : '',
      model: cfg.model.id, modelLabel: cfg.model.label, context: cfg.context,
      ms: Date.now() - started, markedBy: 'rules'
    };
  } catch (err) {
    if (err && err.slowModel) {
      const secs = Math.max(1, Math.round((err.elapsedMs || (Date.now() - started)) / 1000));
      const why = err.slowKind === 'max'
        ? 'The small model was slow and took longer than ' + Math.round(err.maxMs / 60000) + ' minutes (' + secs + ' s).'
        : 'The small model was slow and made no progress for ' + Math.round(err.idleMs / 1000) + ' seconds after ' + secs + ' s.';
      return fallback('timeout', why + ' OnTask stopped waiting and read the handwriting roughly with the offline Tesseract reader.', cfg, {
        slowModel: true, roughRead: true, slowKind: err.slowKind, elapsedMs: err.elapsedMs || (Date.now() - started),
        idleTimeoutMs: err.idleMs, maxReadMs: err.maxMs
      });
    }
    return fallback('error', classifyError(err, cfg, backend), cfg);
  } finally {
    if (heartbeat) clearInterval(heartbeat);
    busy = false;
  }
}

function markFallback(skipped, reason, cfg) {
  return {
    ok: false, skipped: skipped, localMark: false, engineKind: 'local-ai-unavailable',
    provider: 'local', label: 'Local AI marker not available',
    reason: reason,
    fallbackNote: reason + ' OnTask used the built-in rules instead.',
    model: cfg ? cfg.model.id : '', modelLabel: cfg ? cfg.model.label : ''
  };
}

/* Mark one answer point by point with the local model. Never throws; the app
 * always computes the final score from the canonical mark-scheme points. */
async function mark(input, opts) {
  const o = opts || {};
  const x = input || {};
  const cfg = normalizeConfig(o.settingsAi || o.config || {});
  if (!cfg.enabled) return markFallback('disabled', 'Local AI marking is off. OnTask used the built-in rules instead.', cfg);
  if (cfg.rejectedModel) return markFallback('model-too-big', 'That model is too big for this Mac. OnTask only allows Qwen3.5 2B, Qwen3.5 4B or Llama 3.2 3B. It did not use or download a bigger model.', cfg);
  const gate = memoryGate(cfg, o);
  const mem = gate.mem;
  const requiredFreeMb = gate.requiredFreeMb;
  if (!gate.ok) return markFallback('low-memory', 'Low memory: ' + mem.freeMb + ' MB free, but ' + cfg.model.label + ' needs ' + requiredFreeMb + ' MB free to load. Free up about ' + Math.max(0, requiredFreeMb - mem.freeMb) + ' MB. OnTask did not start the local model.', cfg);
  if (busy) return markFallback('busy', 'The local AI is already marking or reading one answer. OnTask dropped this request to the built-in rules instead of stacking it.', cfg);
  let probeNow = o.probe;
  if (!probeNow) {
    if (lastProbe.checkedAt) probeNow = lastProbe;
    else probeNow = await probe({ settingsAi: o.settingsAi || o.config, fetchImpl: o.fetchImpl, timeoutMs: o.probeTimeoutMs || 900 });
  }
  const backend = selectBackend(cfg, probeNow);
  if (backend === 'bundled') return markFallback('bundled', 'Ollama and llama.cpp were not found. The local AI marker needs Ollama (or llama.cpp) and the model. OnTask used the built-in rules instead.', cfg);
  if (backend === 'ollama' && !modelPresent(probeNow, cfg)) return markFallback('model-missing', 'The model ' + cfg.model.label + ' is not installed in Ollama. In a terminal run: ollama pull ' + cfg.model.ollamaTag + '. OnTask did not download it automatically.', cfg);
  const prompt = LocalRubric.buildLocalMarkPrompt(x);
  const timeoutMs = Math.max(20, Number(o.timeoutMs) || MARK_TIMEOUT_MS);
  busy = true;
  const started = Date.now();
  let timedOut = false;
  let timer = null;
  try {
    const work = backend === 'ollama'
      ? ollamaChat(cfg, prompt, '', cfg.context, Object.assign({}, o, { timeoutMs: timeoutMs, maxTokens: o.maxTokens || 400 }))
      : llamaChat(cfg, prompt, '', cfg.context, Object.assign({}, o, { timeoutMs: timeoutMs }));
    const timeoutPromise = new Promise(function (_, reject) {
      timer = setTimeout(function () {
        timedOut = true;
        const e = new Error('Local AI marking timed out.');
        e.code = 'timeout';
        reject(e);
      }, timeoutMs);
      if (timer.unref) timer.unref();
    });
    let raw;
    try {
      raw = await Promise.race([work, timeoutPromise]);
    } finally {
      if (timer) clearTimeout(timer);
      if (backend === 'ollama') await unloadOllama(cfg, o);
    }
    const out = LocalRubric.normaliseLocalMark(raw, x, { model: cfg.model.id, modelLabel: cfg.model.label });
    if (!out.ok) return markFallback('bad-reply', out.reason, cfg);
    return {
      ok: true, localMark: true, engineKind: 'local-ai', readBy: 'local-ai', markedBy: 'local-ai',
      provider: 'local', backend: backend, engineLabel: backendLabel(backend, cfg),
      engine: 'Local AI marker (' + cfg.model.label + ' via ' + backendLabel(backend, cfg) + ')',
      model: cfg.model.id, modelLabel: cfg.model.label, context: cfg.context,
      result: out.result, marker: out.marker,
      points: out.result.points, awarded: out.result.awarded, total: out.result.total,
      ms: Date.now() - started
    };
  } catch (err) {
    const msg = String((err && err.message) || err || '');
    if (timedOut || (err && (err.code === 'timeout' || err.name === 'AbortError')) || /abort|timed out|timeout/i.test(msg)) {
      return markFallback('timeout', 'The local AI marker took too long and was stopped after ' + Math.round(timeoutMs / 1000) + ' seconds. OnTask used the built-in rules instead.', cfg);
    }
    return markFallback('error', classifyError(err, cfg, backend), cfg);
  } finally {
    busy = false;
  }
}

async function readTyped(text, input, opts) {
  const payload = Object.assign({ mode: 'typed', text: String(text == null ? '' : text) }, input || {});
  return read(payload, opts);
}
async function testConnection(input, opts) {
  const cfg = normalizeConfig(input || {});
  if (cfg.rejectedModel) return { ok: false, available: false, reason: 'That model is too big for this Mac. Choose Qwen3.5 2B, Qwen3.5 4B or Llama 3.2 3B.' };
  const p = await probe({ settingsAi: input || {}, fetchImpl: opts && opts.fetchImpl, timeoutMs: opts && opts.probeTimeoutMs });
  const st = status(input || {}, Object.assign({}, opts || {}, { probe: p }));
  if (!st.memoryOk) return Object.assign({ ok: false }, st);
  if (!st.available) return Object.assign({ ok: false }, st);
  return Object.assign({ ok: true }, st);
}

module.exports = {
  MODELS: MODELS, DEFAULT_MODEL_ID: DEFAULT_MODEL_ID, CONTEXT_MIN: CONTEXT_MIN, CONTEXT_MAX: CONTEXT_MAX,
  SMALL_MODEL_NOTE: SMALL_MODEL_NOTE, DEFAULT_OLLAMA_URL: DEFAULT_OLLAMA_URL, DEFAULT_LLAMA_URL: DEFAULT_LLAMA_URL,
  READ_IDLE_TIMEOUT_MS: READ_IDLE_TIMEOUT_MS, READ_MAX_MS: READ_MAX_MS, fallbackNoteFor: fallbackNoteFor,
  normalizeConfig: normalizeConfig, clampContext: clampContext, getModel: getModel, isAllowedModel: isAllowedModel,
  memorySnapshot: memorySnapshot, requiredFreeMbFor: requiredFreeMbFor, memoryGate: memoryGate, selectBackend: selectBackend, modelPresent: modelPresent,
  status: status, probe: probe, getProbe: getProbe, read: read, readTyped: readTyped, mark: mark, testConnection: testConnection,
  buildReadPrompt: buildReadPrompt, parseReadReply: parseReadReply, fallback: fallback, _resetForTests: _resetForTests, _setMemoryForTests: _setMemoryForTests
};
