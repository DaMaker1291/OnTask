'use strict';
/*
 * OnTask AI marker and handwriting reader (Round 22).
 * Runs only in the main process. Sends the learner's answer to the configured
 * AI model (OpenAI / OpenAI-compatible / Anthropic / local Ollama) with the mark
 * scheme or handwriting image. No key is stored in this file or in the repo.
 * Settings live in state.json; environment variables can override them:
 * ONTASK_AI_PROVIDER (openai|compatible|anthropic|ollama),
 * ONTASK_AI_BASE_URL, ONTASK_AI_MODEL, ONTASK_AI_VISION_MODEL, ONTASK_AI_API_KEY.
 */
const http = require('http');
const https = require('https');
const AiMarking = require('../core/ai-marking');
const LocalReader = require('../core/local-reader');
const Groq = require('../core/groq-marker');

const ENV_KEYS = ['ONTASK_AI_PROVIDER', 'ONTASK_AI_BASE_URL', 'ONTASK_AI_MODEL', 'ONTASK_AI_VISION_MODEL', 'ONTASK_AI_API_KEY', 'ONTASK_AI_TIMEOUT_MS'];

function envOverrides(env) {
  const e = env || {};
  const out = {};
  if (e.ONTASK_AI_PROVIDER) out.provider = String(e.ONTASK_AI_PROVIDER).trim().toLowerCase();
  if (e.ONTASK_AI_BASE_URL) out.baseUrl = String(e.ONTASK_AI_BASE_URL).trim();
  if (e.ONTASK_AI_MODEL) out.model = String(e.ONTASK_AI_MODEL).trim();
  if (e.ONTASK_AI_VISION_MODEL) out.visionModel = String(e.ONTASK_AI_VISION_MODEL).trim();
  if (e.ONTASK_AI_API_KEY) out.apiKey = String(e.ONTASK_AI_API_KEY).trim();
  if (e.ONTASK_AI_TIMEOUT_MS) out.timeoutMs = Number(e.ONTASK_AI_TIMEOUT_MS);
  return out;
}

function resolveConfig(settingsAi, env) {
  const e = env || process.env;
  const over = envOverrides(e);
  const envConfigured = Object.keys(over).length > 0;
  const base = AiMarking.normalizeConfig(settingsAi);
  let merged = Object.assign({}, base);
  if (envConfigured) {
    if (over.provider) merged.provider = over.provider;
    else if (!merged.provider && over.baseUrl) merged.provider = 'compatible';
    if (over.baseUrl) merged.baseUrl = over.baseUrl;
    if (over.model) merged.model = over.model;
    if (over.visionModel) merged.visionModel = over.visionModel;
    if (over.apiKey) merged.apiKey = over.apiKey;
    if (over.timeoutMs) merged.timeoutMs = over.timeoutMs;
    merged = AiMarking.normalizeConfig(merged);
    if (over.timeoutMs) merged.timeoutMs = Math.max(5000, Math.min(300000, Number(over.timeoutMs)));
    // Environment values must win over provider defaults filled in by normalizeConfig.
    if (over.baseUrl) merged.baseUrl = over.baseUrl.replace(/\/+$/, '');
    if (over.model) merged.model = over.model;
    if (over.visionModel) merged.visionModel = over.visionModel;
    if (over.provider) merged.provider = AiMarking.normalizeConfig({ provider: over.provider }).provider;
  }
  return { config: merged, envConfigured: envConfigured, source: envConfigured ? 'env' : '' };
}

function status(settingsAi, env) {
  const r = resolveConfig(settingsAi, env);
  const out = AiMarking.safeStatus(r.config, r.envConfigured);
  try { out.groq = Groq.status(settingsAi); } catch (e) { out.groq = null; }
  try {
    // Same memory rule as the Check button, reading and marking: LocalReader.status
    // uses the shared reusable-memory gate (vm_stat on macOS).
    out.localReader = LocalReader.status(settingsAi);
    const lr = out.localReader;
    out.aiAvailable = !!(out.configured || (out.groq && out.groq.available) || (lr && lr.enabled && lr.available));
    if (lr && lr.enabled && lr.available && !out.configured) {
      out.providerLabel = out.providerLabel || 'Local AI';
    }
  } catch (e) {
    try {
      out.localReader = LocalReader.status(settingsAi, { freeBytes: 0, totalBytes: 0 });
    } catch (e2) {
      out.localReader = {
        enabled: !!(settingsAi && settingsAi.localRead), available: false, busy: false,
        state: 'error', badge: 'Local AI on · status unavailable',
        reason: 'The local reader status could not be checked. OnTask uses the existing offline reader.'
      };
    }
  }
  if (out.aiAvailable == null) out.aiAvailable = !!(out.configured || (out.groq && out.groq.available));
  return out;
}

function postJson(urlString, headers, payload, timeoutMs) {
  return new Promise(function (resolve, reject) {
    let u;
    try { u = new URL(urlString); } catch (e) { reject(new Error('The AI base URL is not valid.')); return; }
    const lib = u.protocol === 'https:' ? https : http;
    const body = Buffer.from(JSON.stringify(payload), 'utf8');
    const started = Date.now();
    const req = lib.request({
      protocol: u.protocol, hostname: u.hostname, port: u.port || (u.protocol === 'https:' ? 443 : 80),
      path: u.pathname + (u.search || ''), method: 'POST',
      headers: Object.assign({ 'Content-Type': 'application/json', 'Content-Length': body.length }, headers || {})
    }, function (res) {
      const chunks = [];
      res.on('data', function (c) { chunks.push(c); });
      res.on('end', function () {
        const text = Buffer.concat(chunks).toString('utf8');
        let json = null;
        try { json = JSON.parse(text); } catch (e) { json = null; }
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve({ status: res.statusCode, json: json, text: text, ms: Date.now() - started });
        } else {
          const detail = (json && (json.error && (json.error.message || json.error) || json.message)) || text.slice(0, 300) || ('HTTP ' + res.statusCode);
          const err = new Error('AI server error (' + res.statusCode + '): ' + String(detail).slice(0, 400));
          err.statusCode = res.statusCode; err.body = text; reject(err);
        }
      });
    });
    req.setTimeout(Math.max(1000, timeoutMs || 60000), function () { try { req.destroy(new Error('The AI model took too long to reply.')); } catch (e) {} });
    req.on('error', function (err) {
      let msg = String((err && err.message) || err || 'The AI server could not be reached.');
      if (err && (err.code === 'ECONNREFUSED' || err.code === 'EHOSTUNREACH' || err.code === 'ECONNRESET')) {
        msg = 'Could not connect to the AI server at ' + (u.origin || urlString) + '. ' + (u.hostname === '127.0.0.1' || u.hostname === 'localhost' ? 'Is the local model server (Ollama) running?' : 'Check the base URL and your internet connection.');
      }
      reject(new Error(msg));
    });
    req.write(body);
    req.end();
  });
}

function dataUrlParts(image) {
  const m = String(image || '').match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=\s]+)$/);
  if (!m) return null;
  return { mediaType: m[1], data: m[2].replace(/\s+/g, '') };
}

async function callChat(cfg, model, prompt, images) {
  const provider = cfg.provider;
  const imgs = (Array.isArray(images) ? images : []).map(dataUrlParts).filter(Boolean);
  if (provider === 'anthropic') {
    const content = [{ type: 'text', text: prompt.user }];
    imgs.forEach(function (img) {
      content.push({ type: 'image', source: { type: 'base64', media_type: img.mediaType, data: img.data } });
    });
    const res = await postJson(cfg.baseUrl.replace(/\/+$/, '') + '/messages', {
      'x-api-key': cfg.apiKey, 'anthropic-version': '2023-06-01'
    }, {
      model: model, max_tokens: 1200, temperature: 0, system: prompt.system,
      messages: [{ role: 'user', content: content }]
    }, cfg.timeoutMs);
    const blocks = res.json && Array.isArray(res.json.content) ? res.json.content : [];
    const text = blocks.filter(function (b) { return b && b.type === 'text'; }).map(function (b) { return b.text || ''; }).join('\n');
    if (!text) throw new Error('The AI model returned an empty reply.');
    return { text: text, ms: res.ms };
  }
  if (provider === 'ollama') {
    const userMsg = { role: 'user', content: prompt.user };
    if (imgs.length) userMsg.images = imgs.map(function (img) { return img.data; });
    const res = await postJson(cfg.baseUrl.replace(/\/+$/, '') + '/api/chat', {}, {
      model: model, stream: false, format: 'json', options: { temperature: 0 },
      messages: [{ role: 'system', content: prompt.system }, userMsg]
    }, cfg.timeoutMs);
    const text = res.json && res.json.message && res.json.message.content;
    if (!text) throw new Error('The AI model returned an empty reply.');
    return { text: String(text), ms: res.ms };
  }
  // openai / compatible
  let userContent = prompt.user;
  if (imgs.length) {
    userContent = [{ type: 'text', text: prompt.user }];
    imgs.forEach(function (img) { userContent.push({ type: 'image_url', image_url: { url: 'data:' + img.mediaType + ';base64,' + img.data } }); });
  }
  const headers = {};
  if (cfg.apiKey) headers.Authorization = 'Bearer ' + cfg.apiKey;
  const res = await postJson(cfg.baseUrl.replace(/\/+$/, '') + '/chat/completions', headers, {
    model: model, temperature: 0,
    messages: [{ role: 'system', content: prompt.system }, { role: 'user', content: userContent }]
  }, cfg.timeoutMs);
  const choice = res.json && Array.isArray(res.json.choices) ? res.json.choices[0] : null;
  const text = choice && choice.message ? choice.message.content : '';
  if (!text) throw new Error('The AI model returned an empty reply.');
  return { text: String(text), ms: res.ms };
}

function friendlyError(err, cfg) {
  const msg = String((err && err.message) || err || 'The AI model could not be reached.');
  if (err && err.statusCode === 401) return 'The AI API key was rejected. Check the key in Settings.';
  if (err && err.statusCode === 404 && cfg && cfg.provider === 'ollama') return 'The local model "' + cfg.model + '" is not downloaded. In a terminal run: ollama pull ' + cfg.model;
  if (err && err.statusCode === 404) return msg + ' Check the model name and base URL in Settings.';
  if (cfg && cfg.provider === 'ollama' && /ECONNREFUSED|Could not connect/.test(msg)) return 'Could not connect to Ollama at ' + cfg.baseUrl + '. Start Ollama and run: ollama pull ' + (cfg.visionModel || cfg.model);
  return msg;
}

/* Mark one answer against the mark scheme. Never throws. */
async function mark(input, opts) {
  const o = opts || {};
  const rc = resolveConfig(o.settingsAi, o.env);
  const cfg = rc.config;
  const ready = AiMarking.configReady(cfg);
  if (!ready.ok) return { ok: false, configured: false, provider: cfg.provider, model: cfg.model, reason: ready.reason, error: ready.reason };
  const prompt = AiMarking.buildMarkPrompt(input);
  try {
    const res = await callChat(cfg, cfg.model, prompt, null);
    let raw = null; let parseErr = null;
    try { raw = AiMarking.parseModelJson(res.text); } catch (e) { parseErr = e; }
    let parsed = raw ? AiMarking.normaliseMark(raw, input, { provider: cfg.provider, model: cfg.model }) : null;
    if (!parsed || !parsed.ok) {
      // One repair retry for small local models that slip out of JSON.
      const retry = await callChat(cfg, cfg.model, {
        system: prompt.system,
        user: prompt.user + '\n\nYour last reply was not usable. Return ONLY one valid JSON object with the fields points, awarded, total, correct, summary, feedback, reteach, teachPoints, unsure, unsureReason.'
      }, null);
      try { raw = AiMarking.parseModelJson(retry.text); } catch (e) { parseErr = e; }
      parsed = raw ? AiMarking.normaliseMark(raw, input, { provider: cfg.provider, model: cfg.model }) : null;
      if (parsed && parsed.ok) res.ms = (res.ms || 0) + (retry.ms || 0);
    }
    if (!parsed || !parsed.ok) {
      const reason = (parsed && parsed.reason) || (parseErr && 'The AI model did not return a readable mark.') || 'The AI model did not return a readable mark.';
      return { ok: false, configured: true, provider: cfg.provider, model: cfg.model, reason: reason, error: reason, raw: String(res.text || '').slice(0, 500) };
    }
    parsed.ms = res.ms;
    parsed.configured = true;
    return parsed;
  } catch (err) {
    const msg = friendlyError(err, cfg);
    return { ok: false, configured: true, provider: cfg.provider, model: cfg.model, reason: msg, error: msg };
  }
}

/* Read handwriting from a whiteboard image. Never throws. */
async function readHandwriting(input, opts) {
  const o = opts || {};
  const rc = resolveConfig(o.settingsAi, o.env);
  const cfg = rc.config;
  const ready = AiMarking.configReady(cfg);
  if (!ready.ok) return { ok: false, configured: false, callFailed: true, reason: ready.reason, error: ready.reason };
  const img = dataUrlParts(input && input.image);
  if (!img) return { ok: false, configured: true, callFailed: true, reason: 'No whiteboard image was received.', error: 'No whiteboard image was received.' };
  const model = cfg.visionModel || cfg.model;
  const prompt = AiMarking.buildReadHandwritingPrompt(input);
  try {
    const res = await callChat(cfg, model, prompt, [input.image]);
    let raw;
    try { raw = AiMarking.parseModelJson(res.text); }
    catch (e) {
      return {
        ok: false, configured: true, callFailed: true, unsure: true, text: '', confidence: 0,
        engine: 'AI handwriting reader (' + AiMarking.providerLabel(cfg.provider) + ', ' + model + ')', engineKind: 'ai-vision', readBy: 'ai-vision',
        provider: cfg.provider, model: model,
        reason: 'The AI handwriting reader did not return readable text. Write it again clearly, or type your answer.',
        error: e.message, raw: String(res.text).slice(0, 500)
      };
    }
    const out = AiMarking.normaliseHandwriting(raw, { provider: cfg.provider, model: model });
    out.configured = true; out.ms = res.ms; out.callFailed = false;
    return out;
  } catch (err) {
    const msg = friendlyError(err, cfg);
    return {
      ok: false, configured: true, callFailed: true, unsure: true, text: '', confidence: 0,
      engine: 'AI handwriting reader (' + AiMarking.providerLabel(cfg.provider) + ', ' + model + ')', engineKind: 'ai-vision', readBy: 'ai-vision',
      provider: cfg.provider, model: model,
      reason: msg, error: msg
    };
  }
}

/* Test the configured model with a tiny prompt. Never throws. */
async function testConnection(patch, opts) {
  const o = opts || {};
  const rc = resolveConfig(patch, o.env);
  const cfg = rc.config;
  const ready = AiMarking.configReady(cfg);
  if (!ready.ok) return { ok: false, provider: cfg.provider, model: cfg.model, reason: ready.reason, error: ready.reason };
  try {
    const res = await callChat(cfg, cfg.model, {
      system: 'You are a connection check. Reply with the single word OK.',
      user: 'Reply with OK.'
    }, null);
    return {
      ok: true, provider: cfg.provider, providerLabel: AiMarking.providerLabel(cfg.provider), model: cfg.model,
      visionModel: cfg.visionModel || cfg.model, ms: res.ms, reply: String(res.text).slice(0, 80)
    };
  } catch (err) {
    const msg = friendlyError(err, cfg);
    return { ok: false, provider: cfg.provider, model: cfg.model, reason: msg, error: msg };
  }
}

module.exports = {
  ENV_KEYS: ENV_KEYS, resolveConfig: resolveConfig, status: status,
  mark: mark, readHandwriting: readHandwriting, testConnection: testConnection,
  callChat: callChat, friendlyError: friendlyError
};
