/*
 * OnTask AI marking helpers (Round 22).
 * Pure prompt builders and reply parsing, shared by the main process and tests.
 * The actual model call lives in src/main/ai-marker.js. Nothing here uses the
 * network or stores a key.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskAiMarking = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const PROVIDERS = {
    openai: { label: 'OpenAI', defaultBase: 'https://api.openai.com/v1', defaultModel: 'gpt-4o-mini', needsKey: true },
    compatible: { label: 'OpenAI-compatible', defaultBase: '', defaultModel: '', needsKey: false },
    anthropic: { label: 'Anthropic (Claude)', defaultBase: 'https://api.anthropic.com/v1', defaultModel: 'claude-sonnet-4-5', needsKey: true },
    ollama: { label: 'Ollama (local model)', defaultBase: 'http://127.0.0.1:11434', defaultModel: 'qwen2.5vl:3b', needsKey: false }
  };
  const PROVIDER_KEYS = ['', 'openai', 'compatible', 'anthropic', 'ollama'];
  const LOW_CONFIDENCE = 60;

  function str(v, max) { return String(v == null ? '' : v).trim().slice(0, max || 4000); }

  function normalizeConfig(raw) {
    const r = raw && typeof raw === 'object' ? raw : {};
    let provider = String(r.provider == null ? '' : r.provider).toLowerCase().trim();
    if (provider === 'openai-compatible' || provider === 'custom') provider = 'compatible';
    if (PROVIDER_KEYS.indexOf(provider) < 0) provider = '';
    const def = PROVIDERS[provider] || {};
    let baseUrl = str(r.baseUrl, 300).replace(/\/+$/, '');
    if (!baseUrl && def.defaultBase) baseUrl = def.defaultBase;
    let model = str(r.model, 120);
    if (!model && def.defaultModel) model = def.defaultModel;
    const visionModel = str(r.visionModel, 120);
    const apiKey = str(r.apiKey, 400);
    return {
      provider: provider, baseUrl: baseUrl, model: model, visionModel: visionModel, apiKey: apiKey,
      timeoutMs: Math.max(5000, Math.min(300000, Number(r.timeoutMs) || 120000))
    };
  }

  function providerLabel(provider) {
    return (PROVIDERS[provider] && PROVIDERS[provider].label) || 'Off';
  }

  function configReady(cfg) {
    const c = cfg || {};
    if (!c.provider) return { ok: false, reason: 'No AI provider is set up.' };
    if ((c.provider === 'openai' || c.provider === 'compatible' || c.provider === 'anthropic') && !c.baseUrl) return { ok: false, reason: 'The AI base URL is missing.' };
    if (!c.model) return { ok: false, reason: 'The AI model name is missing.' };
    if (c.provider === 'openai' && !c.apiKey) return { ok: false, reason: 'The OpenAI API key is missing.' };
    if (c.provider === 'anthropic' && !c.apiKey) return { ok: false, reason: 'The Anthropic API key is missing.' };
    if (c.provider === 'compatible' && !c.baseUrl) return { ok: false, reason: 'The OpenAI-compatible base URL is missing.' };
    return { ok: true };
  }

  function safeStatus(raw, envConfigured) {
    const c = normalizeConfig(raw);
    const ready = configReady(c);
    return {
      configured: !!ready.ok, provider: c.provider, providerLabel: providerLabel(c.provider),
      baseUrl: c.baseUrl, model: c.model, visionModel: c.visionModel || c.model,
      hasKey: !!c.apiKey, source: envConfigured ? 'env' : (ready.ok ? 'settings' : 'none'),
      reason: ready.ok ? '' : ready.reason,
      lowConfidence: LOW_CONFIDENCE
    };
  }

  function formatMarkScheme(input) {
    const lines = [];
    const kps = Array.isArray(input && input.keyPoints) ? input.keyPoints : [];
    if (kps.length) {
      lines.push('Mark scheme points (award each point only if the answer clearly makes it):');
      kps.forEach(function (k, i) {
        const marks = Number(k.marks) > 0 ? Math.round(Number(k.marks)) : 1;
        lines.push((i + 1) + '. ' + str(k.label || ('Point ' + (i + 1)), 400) + ' [' + marks + ' mark' + (marks === 1 ? '' : 's') + ']');
        if (k.any) {
          const any = Array.isArray(k.any) ? k.any : [k.any];
          const clean = any.map(function (x) { return str(x, 200); }).filter(Boolean).slice(0, 12);
          if (clean.length) lines.push('   Accept ideas such as: ' + clean.join('; '));
        }
      });
    } else {
      lines.push('No key-point list is supplied. Mark against the expected answer below.');
    }
    const opts = Array.isArray(input && input.objectivePoints) ? input.objectivePoints : [];
    if (opts.length) {
      lines.push('');
      lines.push('Award these mark points separately:');
      opts.forEach(function (p, i) {
        const marks = Number(p.marks) > 0 ? Math.round(Number(p.marks)) : 1;
        lines.push((i + 1) + '. ' + str(p.label || ('Point ' + (i + 1)), 300) + ' [' + marks + ' mark' + (marks === 1 ? '' : 's') + ']');
      });
    }
    return lines.join('\n');
  }

  function buildMarkPrompt(input) {
    const q = input || {};
    const type = str(q.questionType || 'written', 30) || 'written';
    const system = [
      'You are OnTask\'s AI marker for a school student. Mark the student\'s actual answer strictly and fairly against the mark scheme.',
      'Read the student\'s real words and working. Do not invent evidence the student did not write.',
      'Award each mark-scheme point only when the answer clearly makes that point. Do not award a point the student denies or contradicts.',
      'Be strict about multi-part points: if a point requires two or more ideas (for example "electrostatic attraction" AND "between oppositely charged ions", or "many strong bonds" AND "need a lot of energy to break"), award it only when the student states every required part. A vague phrase such as "strong forces" does not earn a point that needs the specific mechanism or the energy explanation.',
      'Accept equivalent wording, correct mathematical notation, equivalent forms and correct units, but do not accept a different or weaker idea. Award method marks when valid working earns them.',
      'For mathematics, check each value or equation in the mark scheme against the value the student actually wrote. A different number or sign does not earn the point: if the scheme says "x = 3", an answer of "x = 2" or "x = -3" does not earn it; if the scheme says "x = -2", an answer of "x = 2" does not earn it. A student who gives one correct root earns only that root, not both. Do not call an answer correct because it is close or looks similar: verify the values.',
      'Never award marks to be kind. If the work is wrong, missing a needed idea, or only partly right, award only the points the student actually earned. Do not give marks for effort unless the mark scheme says so.',
      'Return ONLY valid JSON, with no markdown, using this exact shape:',
      '{"points":[{"label":"<exact mark-scheme label>","earned":true|false,"reason":"short reason"}],"awarded":0,"total":0,"correct":true|false,"summary":"one short sentence with the mark","feedback":"one or two short sentences on what was right and what was wrong or missing","reteach":"one short re-teach step for the main mistake","teachPoints":[{"label":"<exact missed label>","tip":"short specific tip"}],"unsure":false,"unsureReason":""}',
      'If mark-scheme points are listed, return one entry in "points" for every listed label, with the exact label text. If award points are listed, use those labels. If no points are listed, return one point called "Correct answer".',
      'Use real JSON booleans for earned, correct and unsure (true or false, never "true" or "false" strings). Before returning, check every earned=true point against the student answer; if the student did not clearly write that value or idea, set earned=false.',
      'Set "unsure" to true only if the answer truly cannot be read or judged; then explain in "unsureReason".'
    ].join(' ');
    const lines = [];
    lines.push('Subject: ' + (str(q.subject, 80) || 'General'));
    lines.push('Title: ' + (str(q.title, 200) || 'OnTask question'));
    lines.push('Question type: ' + type);
    lines.push('Marks available: ' + (Number(q.marks) > 0 ? Math.round(Number(q.marks)) : Math.max(1, (q.keyPoints || []).length || 1)));
    lines.push('');
    lines.push('Question prompt:');
    lines.push(str(q.prompt, 4000) || '(not supplied)');
    if (q.context) { lines.push(''); lines.push('Context: ' + str(q.context, 1500)); }
    lines.push('');
    lines.push(formatMarkScheme(q));
    if (q.expected) { lines.push(''); lines.push('Expected answer: ' + str(q.expected, 1500)); }
    if (q.model) { lines.push(''); lines.push('Model answer: ' + str(q.model, 2500)); }
    if (q.unit) lines.push('Required unit: ' + str(q.unit, 60));
    if (Number.isFinite(Number(q.tolerance)) && Number(q.tolerance) > 0) lines.push('Accepted numeric tolerance: ' + Number(q.tolerance));
    if (q.minPoints) lines.push('A written answer passes when it earns at least ' + Number(q.minPoints) + ' mark-scheme point' + (Number(q.minPoints) === 1 ? '' : 's') + '.');
    if (q.why) { lines.push(''); lines.push('Mark-scheme explanation (do not reveal unless teaching): ' + str(q.why, 1500)); }
    if (q.reteach) lines.push('Suggested re-teach: ' + str(q.reteach, 1200));
    lines.push('');
    lines.push('Student answer (verbatim):');
    lines.push('"""' + str(q.answer, 8000) + '"""');
    lines.push('');
    lines.push('Now return only the JSON object.');
    return { system: system, user: lines.join('\n') };
  }

  function parseModelJson(text) {
    let s = String(text == null ? '' : text).trim();
    if (!s) throw new Error('The AI model returned an empty reply.');
    s = s.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    let body = s;
    const first = s.indexOf('{');
    const last = s.lastIndexOf('}');
    if (first >= 0 && last > first) body = s.slice(first, last + 1);
    try { return JSON.parse(body); } catch (e) {}
    // Common small-model slips: trailing commas and smart quotes.
    const fixed = body.replace(/[\u201c\u201d]/g, '"').replace(/,\s*([}\]])/g, '$1');
    try { return JSON.parse(fixed); } catch (e) {}
    throw new Error('The AI model did not return valid JSON.');
  }

  function normLabel(v) { return String(v == null ? '' : v).toLowerCase().replace(/[\u2013\u2014]/g, '-').replace(/\s+/g, ' ').trim(); }

  // Guard against an AI false-positive on a simple "variable = number" mark-scheme point.
  // If the student clearly gives values for that variable and none equals the mark-scheme value,
  // an earned mark for that point is removed. It never adds a mark the AI did not award.
  function valueCheckPoints(points, answer) {
    const text = String(answer == null ? '' : answer).replace(/\u2212/g, '-');
    const values = {};
    const eq = /(?:^|[^a-z0-9_])([a-z])\s*=\s*([^.;\n]{1,60})/gi;
    let m;
    while ((m = eq.exec(text))) {
      const variable = m[1].toLowerCase();
      const expr = m[2].split(/\b(?:not|except|rather)\b/i)[0];
      const nums = expr.match(/±\s*\d+(?:\.\d+)?|(?<![\d.])[+-]?\s*\d+(?:\.\d+)?/g) || [];
      nums.forEach(function (raw) {
        const plusMinus = /±/.test(raw);
        const n = Number(raw.replace(/±/, '').replace(/\s+/g, ''));
        if (!Number.isFinite(n)) return;
        values[variable] = values[variable] || [];
        values[variable].push(n);
        if (plusMinus) values[variable].push(-n);
      });
    }
    return points.map(function (p) {
      const lab = String(p.label || '').trim().match(/^([a-z])\s*=\s*(-?\d+(?:\.\d+)?)$/i);
      if (!lab) return p;
      const variable = lab[1].toLowerCase();
      const want = Number(lab[2]);
      const got = values[variable];
      if (p.earned && got && got.length && !got.some(function (v) { return Math.abs(v - want) < 1e-9; })) {
        return Object.assign({}, p, { earned: false, reason: 'Value check: the answer gives ' + Array.from(new Set(got)).join(', ') + ', not ' + want + '.' });
      }
      return p;
    });
  }

  function pointsFromCanonical(canonical, rawPoints, awardedFlag) {
    const list = Array.isArray(rawPoints) ? rawPoints : [];
    const byLabel = {};
    list.forEach(function (p) { if (p && typeof p === 'object' && p.label != null) byLabel[normLabel(p.label)] = p; });
    const indexFallback = list.length === canonical.length;
    const out = canonical.map(function (k, i) {
      const marks = Number(k.marks) > 0 ? Math.round(Number(k.marks)) : 1;
      let src = byLabel[normLabel(k.label)];
      if (!src && indexFallback) src = list[i] || null;
      let earned;
      if (src && typeof src === 'object' && src.earned !== undefined) earned = src.earned === true || src.earned === 'true' || src.earned === 1 || src.earned === '1';
      else if (src === true || src === false) earned = src;
      else earned = false;
      let reason = src && typeof src === 'object' ? str(src.reason || src.tip || src.feedback || '', 400) : '';
      if (earned === false && awardedFlag === true) earned = true;
      if (earned === true && awardedFlag === false && !src) earned = false;
      return { label: str(k.label || ('Point ' + (i + 1)), 400), earned: earned, marks: marks, reason: reason };
    });
    return out;
  }

  function normaliseMark(raw, input, meta) {
    const q = input || {};
    const m = meta || {};
    const r = raw && typeof raw === 'object' ? raw : {};
    const unsureRaw = r.unsure === true || r.unsure === 'true';
    const unsureReason = str(r.unsureReason || r.unsure_reason || '', 500);
    const keyPoints = Array.isArray(q.keyPoints) ? q.keyPoints.filter(function (k) { return k && (k.label || k.any); }) : [];
    const objectivePoints = Array.isArray(q.objectivePoints) && q.objectivePoints.length ? q.objectivePoints : null;
    const canonical = keyPoints.length
      ? keyPoints.map(function (k, i) { return { label: str(k.label || k.any || ('Point ' + (i + 1)), 400), marks: Number(k.marks) > 0 ? Math.round(Number(k.marks)) : 1 }; })
      : (objectivePoints || [{ label: 'Correct answer', marks: Number(q.marks) > 1 ? Math.round(Number(q.marks)) : 1 }]);
    const rawPoints = Array.isArray(r.points) ? r.points : [];
    const correctFlag = r.correct === true || r.correct === 'true';
    const looksUnreadable = unsureRaw && !r.points;
    if (keyPoints.length && !rawPoints.length && !looksUnreadable) {
      return { ok: false, reason: 'The AI reply did not list the mark-scheme points.' };
    }
    let points = pointsFromCanonical(canonical, rawPoints, objectivePoints || keyPoints.length ? undefined : correctFlag);
    if (!rawPoints.length && !keyPoints.length) {
      // Objective answer with only correct: true/false.
      points = points.map(function (p) { return Object.assign({}, p, { earned: correctFlag }); });
    }
    let valueAdjusted = false;
    if (keyPoints.length) {
      const beforeEarned = points.map(function (p) { return p.earned; });
      points = valueCheckPoints(points, q.answer);
      valueAdjusted = points.some(function (p, i) { return p.earned !== beforeEarned[i]; });
    }
    const total = points.reduce(function (s, p) { return s + p.marks; }, 0);
    const awarded = points.filter(function (p) { return p.earned; }).reduce(function (s, p) { return s + p.marks; }, 0);
    const earnedCount = points.filter(function (p) { return p.earned; }).length;
    const mode = q.markingMode || 'full';
    let correct;
    if (mode === 'lesson') correct = earnedCount >= Math.max(1, Number(q.minPoints) || 1);
    else correct = total > 0 && awarded >= total;
    if (unsureRaw) correct = false;
    const missed = points.filter(function (p) { return !p.earned; });
    const rawTeach = Array.isArray(r.teachPoints) ? r.teachPoints : [];
    const teachByLabel = {};
    rawTeach.forEach(function (t) { if (t && t.label != null) teachByLabel[normLabel(t.label)] = str(t.tip || t.reason || '', 400); });
    const reteachLine = correct ? '' : (str(r.reteach || '', 800) || str(q.reteach || '', 800) || ('Go back over: ' + (missed.map(function (p) { return p.label; }).join('; ') || 'this answer') + '.'));
    const teachPoints = correct ? [] : missed.map(function (p) {
      const tip = teachByLabel[normLabel(p.label)] || p.reason || reteachLine;
      return { label: p.label, tip: str(tip, 400) };
    });
    const parts = [];
    const lead = 'You earned ' + awarded + ' of ' + total + ' mark' + (total === 1 ? '' : 's') + '.';
    function short(v, max) {
      let t = str(v, max + 200);
      const sent = t.match(/^[\s\S]*?[.!?](?:\s|$)/);
      if (sent && sent[0].trim().length >= 8) t = sent[0].trim();
      if (t.length > max) t = t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
      return t;
    }
    const missedNames = missed.map(function (p) { return p.label; }).join('; ');
    const fb = short(valueAdjusted
      ? ('Your values do not match the mark scheme. Missed: ' + missedNames + '. Check each value and its sign carefully.')
      : (r.feedback || ''), 320);
    const sum = short(valueAdjusted
      ? (missedNames ? 'Missed: ' + missedNames + '.' : '')
      : (r.summary || ''), 240);
    parts.push(lead);
    if (sum && normLabel(sum) !== normLabel(lead)) parts.push(sum);
    if (unsureRaw) parts.push('The AI marker was not sure about this answer' + (unsureReason ? ': ' + unsureReason : '.') + ' Check it or type it again.');
    const summary = str(parts.join(' '), 1200);
    return {
      ok: true,
      result: {
        points: points, awarded: awarded, total: total, correct: correct,
        summary: summary,
        feedback: fb || sum || '', reteach: reteachLine,
        teachPoints: teachPoints,
        unsure: unsureRaw, unsureReason: unsureReason,
        rawTotal: Number(r.total), rawAwarded: Number(r.awarded)
      },
      marker: {
        mode: 'ai', provider: str(m.provider || '', 40), model: str(m.model || '', 120),
        label: 'AI marker' + (m.provider ? ' · ' + providerLabel(m.provider) : '') + (m.model ? ' · ' + m.model : '')
      },
      provider: m.provider || '', model: m.model || ''
    };
  }

  function buildReadHandwritingPrompt(input) {
    const q = input || {};
    const system = [
      'You are OnTask\'s handwriting reader. Transcribe exactly what the learner wrote or drew on the whiteboard, in any school subject.',
      'Read the actual marks: words, numbers, mathematical notation, formulae, chemical formulae and equations, code, diagrams written as text, units and symbols.',
      'Do not solve the question. Do not correct the learner\'s answer. Do not add words that are not written.',
      'For maths use plain readable notation such as x^2, 3*sqrt(2), 7/8, 2H2O, H2SO4, or LaTeX where clearer.',
      'Return ONLY valid JSON with this exact shape: {"text":"<exact transcription>","confidence":0-100,"unsure":true|false,"reason":"<short reason if unsure>"}.',
      'If any important word, number or symbol is unclear, set unsure to true and confidence below 60, and say why in reason.',
      'If the board is blank or has no readable writing, return text "" and unsure true.'
    ].join(' ');
    const lines = [];
    lines.push('Subject: ' + (str(q.subject, 80) || 'General'));
    if (q.title) lines.push('Lesson or paper: ' + str(q.title, 200));
    if (q.prompt) lines.push('Question on screen (for context only): ' + str(q.prompt, 1500));
    if (q.strokeSummary) lines.push('Pen strokes captured: ' + str(q.strokeSummary, 200));
    lines.push('');
    lines.push('Transcribe the handwriting in the image. Return only the JSON object.');
    return { system: system, user: lines.join('\n') };
  }

  function normaliseHandwriting(raw, meta) {
    const r = raw && typeof raw === 'object' ? raw : {};
    const m = meta || {};
    const text = str(r.text == null ? '' : r.text, 4000).replace(/\r\n/g, '\n').trim();
    let confidence = Math.round(Number(r.confidence));
    if (!Number.isFinite(confidence)) confidence = text ? 80 : 0;
    confidence = Math.max(0, Math.min(100, confidence));
    const modelUnsure = r.unsure === true || r.unsure === 'true';
    const unsure = modelUnsure || !text || confidence < LOW_CONFIDENCE;
    const modelName = str(m.model || '', 120);
    const prov = str(m.provider || '', 40);
    const engine = 'AI handwriting reader' + ((prov || modelName) ? ' (' + [prov ? providerLabel(prov) : '', modelName].filter(Boolean).join(', ') + ')' : '');
    if (unsure) {
      const reason = str(r.reason || r.unsureReason || '', 400) || 'I could not read the handwriting with confidence.';
      return {
        ok: false, unsure: true, text: '', confidence: confidence, engine: engine, engineKind: 'ai-vision', readBy: 'ai-vision',
        provider: prov, model: modelName,
        reason: 'I could not read your handwriting with confidence. ' + reason + ' Write it again more clearly, or type your answer in the box.',
        rawText: text
      };
    }
    return {
      ok: true, text: text, confidence: confidence, engine: engine, engineKind: 'ai-vision', readBy: 'ai-vision',
      provider: prov, model: modelName, maths: true, unsure: false,
      note: 'Read by AI from your handwriting. Check the text before marking and fix any misread word.'
    };
  }

  return {
    PROVIDERS: PROVIDERS, PROVIDER_KEYS: PROVIDER_KEYS, LOW_CONFIDENCE: LOW_CONFIDENCE,
    normalizeConfig: normalizeConfig, providerLabel: providerLabel, configReady: configReady, safeStatus: safeStatus,
    buildMarkPrompt: buildMarkPrompt, buildReadHandwritingPrompt: buildReadHandwritingPrompt,
    parseModelJson: parseModelJson, normaliseMark: normaliseMark, normaliseHandwriting: normaliseHandwriting
  };
});
