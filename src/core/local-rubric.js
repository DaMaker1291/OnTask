'use strict';
/*
 * OnTask local AI marker rubric helpers (Round 30).
 * Pure functions shared by the local marker, the main process and tests.
 * The local model only decides each mark-scheme point for the rubric it is
 * given. The app builds the canonical points and always calculates the final
 * score from those points, so a model reply can never invent marks or a total
 * above the real mark scheme.
 */
const AiMarking = require('./ai-marking');
const MathAnswer = require('./math-answer');

function str(v, max) {
  return String(v == null ? '' : v).replace(/\r\n/g, '\n').trim().slice(0, max || 2000);
}

function roundMarks(v) {
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0) return 1;
  return Math.max(1, Math.round(n));
}

function cleanList(v, maxItems, maxLen) {
  const arr = Array.isArray(v) ? v : (v == null ? [] : [v]);
  const out = [];
  arr.forEach(function (x) {
    const s = str(x, maxLen || 160);
    if (s && out.indexOf(s) < 0) out.push(s);
  });
  return out.slice(0, maxItems || 10);
}

function schemeTotal(q, canonical) {
  const sum = canonical.reduce(function (s, p) { return s + p.marks; }, 0);
  const raw = Number(q && q.marks);
  if (!canonical.length) return Math.max(1, Number.isFinite(raw) && raw > 0 ? Math.round(raw) : 1);
  // Key-point schemes carry their own marks and are the real mark scheme.
  if (Array.isArray(q && q.keyPoints) && q.keyPoints.length) return Math.max(1, sum);
  if (Number.isFinite(raw) && raw > 0) return Math.max(1, Math.round(raw));
  return Math.max(1, sum);
}

/*
 * Build the exact mark-scheme points the local model may judge.
 * Never trusts the model for labels, marks or the total.
 */
function canonicalPoints(input) {
  const q = input || {};
  const type = str(q.questionType || q.type || 'written', 30).toLowerCase() || 'written';
  const keyPoints = Array.isArray(q.keyPoints) ? q.keyPoints.filter(function (k) { return k && (k.label || k.any); }) : [];
  if (keyPoints.length) {
    return keyPoints.map(function (k, i) {
      const marks = roundMarks(k.marks);
      const label = str(k.label || cleanList(k.any, 1)[0] || ('Point ' + (i + 1)), 400);
      const any = cleanList(k.any, 10, 200);
      const p = { index: i + 1, label: label, marks: marks };
      if (k.required) p.required = true;
      if (any.length) p.accept = any;
      return p;
    });
  }
  const rawMarks = Number(q.marks);
  const schemeMarks = Number.isFinite(rawMarks) && rawMarks > 0 ? Math.max(1, Math.round(rawMarks)) : 1;
  if (type === 'numeric') {
    const unit = str(q.unit, 60);
    const value = str(q.expectedValue != null ? q.expectedValue : (q.expected != null ? q.expected : q.answerValue), 120);
    const labelValue = 'Correct value' + (value ? ' (' + value + ')' : '');
    if (unit && schemeMarks >= 2) {
      return [
        { index: 1, label: labelValue, marks: 1, accept: cleanList(q.accept, 6, 120), tolerance: Number(q.tolerance) || 0 },
        { index: 2, label: 'Correct unit (' + unit + ')', marks: 1, accept: [unit] }
      ];
    }
    return [{ index: 1, label: labelValue + (unit ? ' with unit ' + unit : ''), marks: schemeMarks, accept: cleanList(q.accept, 6, 120), tolerance: Number(q.tolerance) || 0 }];
  }
  if (type === 'choice') {
    const expected = str(q.expectedLabel != null ? q.expectedLabel : (q.expected != null ? q.expected : q.model), 400);
    return [{ index: 1, label: 'Correct option' + (expected ? ': ' + expected : ''), marks: schemeMarks }];
  }
  if (type === 'typed') {
    const accepts = cleanList(q.accept, 8, 300);
    if (!accepts.length && q.expected != null) accepts.push(str(q.expected, 300));
    return [{ index: 1, label: 'Correct answer' + (accepts[0] ? ': ' + accepts[0] : ''), marks: schemeMarks, accept: accepts }];
  }
  const expected = str(q.expected != null ? q.expected : q.model, 800);
  return [{ index: 1, label: 'Correct answer', marks: schemeMarks, expected: expected }];
}

function schemeTotalFor(input, canonical) {
  return schemeTotal(input || {}, canonical || canonicalPoints(input));
}

function buildLocalMarkPrompt(input) {
  const q = input || {};
  const canonical = canonicalPoints(q);
  const type = str(q.questionType || q.type || 'written', 30).toLowerCase() || 'written';
  const total = schemeTotalFor(q, canonical);
  const lines = [];
  const system = [
    'You are a careful human examiner marking one school answer against ONLY the mark-scheme points below.',
    'Award each point only if the student answer earns it. Give partial credit. Accept correct alternatives, equivalent forms, reordered working, correct units and notation. Ignore small spelling slips when the meaning is right.',
    'For maths and physics formulae, equivalent notation is the same answer: P = I²R, P = I² × R, P = I² X R, P = I^2 * R, P = R I² and P = I^2 R all count. A letter X or x between two factors means multiply, so never reject an X as a wrong letter or an unknown. Accept Unicode superscripts, √ and LaTeX forms when they mean the same thing.',
    'Do not award a point the student denies, contradicts or does not state. Do not invent points, marks or a total. The app calculates the final score from your per-point decisions.',
    'Return ONLY valid JSON with this exact shape: {"points":[{"index":1,"earned":true,"reason":"one line citing the student answer"}],"nextStep":"one short next step if any mark was lost, else empty string"}.',
    'Give exactly ' + canonical.length + ' point' + (canonical.length === 1 ? '' : 's') + ', one for each listed point, with real JSON booleans for earned and a one-line reason citing the answer. If any mark is lost, nextStep must be one short, specific next step.'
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
    let line = p.index + '. ' + p.label + ' [' + p.marks + ' mark' + (p.marks === 1 ? '' : 's') + ']';
    lines.push(line);
    if (p.accept && p.accept.length) lines.push('   Accept: ' + p.accept.slice(0, 8).join('; '));
    if (p.expected) lines.push('   Expected answer: ' + str(p.expected, 600));
  });
  if (q.expected && type !== 'choice' && !canonical.some(function (p) { return p.expected; })) lines.push('Expected answer: ' + str(q.expected, 600));
  if (q.model && type === 'written') lines.push('Model answer (guide only): ' + str(q.model, 900));
  if (q.unit) lines.push('Required unit: ' + str(q.unit, 60));
  if (Number(q.tolerance) > 0) lines.push('Accepted numeric tolerance: ' + Number(q.tolerance));
  if (q.why) lines.push('Mark-scheme note: ' + str(q.why, 400));
  lines.push('');
  lines.push('Student answer (verbatim):');
  lines.push('"""' + str(q.answer, 2500) + '"""');
  lines.push('');
  lines.push('Return only the JSON object with exactly ' + canonical.length + ' point' + (canonical.length === 1 ? '' : 's') + '.');
  return { system: system, user: lines.join('\n') };
}

function isMathLike(s) {
  return /[0-9=^√]|[+*/]|sqrt|frac/i.test(String(s == null ? '' : s));
}
function equivalentCandidate(answer, candidates) {
  if (!MathAnswer) return '';
  const a = str(answer, 1000);
  if (!a) return '';
  const list = Array.isArray(candidates) ? candidates : [];
  for (let i = 0; i < list.length; i++) {
    const c = str(list[i], 400);
    if (!c || !isMathLike(c)) continue;
    let ok = false;
    try { ok = MathAnswer.equivalent(a, c); } catch (e) { ok = false; }
    if (ok) return c;
  }
  return '';
}
function candidatesForPoint(q, cp) {
  const out = [];
  function add(v) { const s = str(v, 400); if (s && out.indexOf(s) < 0) out.push(s); }
  if (cp && cp.expected) add(cp.expected);
  (cp && Array.isArray(cp.accept) ? cp.accept : []).forEach(add);
  if (q && q.expected != null) add(q.expected);
  if (q && Array.isArray(q.accept)) q.accept.forEach(add);
  return out;
}

function oneLine(v, max) {
  const s = str(v, (max || 240) + 120).replace(/\s+/g, ' ');
  return s.length > (max || 240) ? s.slice(0, (max || 240) - 1).replace(/\s+\S*$/, '') + '…' : s;
}

function parseReply(raw) {
  if (raw && typeof raw === 'object') return raw;
  try { return AiMarking.parseModelJson(raw); } catch (e) { return null; }
}

function normaliseLocalMark(rawOrText, input, meta) {
  const q = input || {};
  const m = meta || {};
  const canonical = canonicalPoints(q);
  const parsed = parseReply(rawOrText);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return { ok: false, reason: 'The local AI reply was not a JSON object.' };
  if (!Array.isArray(parsed.points)) return { ok: false, reason: 'The local AI reply did not contain a points list.' };
  if (parsed.points.length !== canonical.length) {
    return { ok: false, reason: 'The local AI reply gave ' + parsed.points.length + ' point' + (parsed.points.length === 1 ? '' : 's') + ' instead of the ' + canonical.length + ' mark-scheme point' + (canonical.length === 1 ? '' : 's') + '.' };
  }
  const points = [];
  for (let i = 0; i < canonical.length; i++) {
    const cp = canonical[i];
    const rp = parsed.points[i];
    if (!rp || typeof rp !== 'object' || Array.isArray(rp)) return { ok: false, reason: 'Mark-scheme point ' + (i + 1) + ' is missing from the local AI reply.' };
    if (rp.index != null && Number(rp.index) !== i + 1) return { ok: false, reason: 'Mark-scheme point ' + (i + 1) + ' is out of order in the local AI reply.' };
    if (typeof rp.earned !== 'boolean') return { ok: false, reason: 'Mark-scheme point ' + (i + 1) + ' did not say earned true or false.' };
    if (typeof rp.reason !== 'string' || !rp.reason.trim()) return { ok: false, reason: 'Mark-scheme point ' + (i + 1) + ' has no reason.' };
    points.push({ label: cp.label, earned: rp.earned, marks: cp.marks, reason: oneLine(rp.reason, 240) });
  }
  // Deterministic equivalence guard: an answer that is mathematically the same
  // as the mark-scheme answer (for example P = I² X R and P = I^2 R) must never
  // lose the point because a small model misread X or a superscript.
  const answerText = str(q.answer, 4000);
  points.forEach(function (p, i) {
    if (p.earned) return;
    const cp = canonical[i] || {};
    const matched = equivalentCandidate(answerText, candidatesForPoint(q, cp));
    if (matched) {
      p.earned = true;
      p.reason = oneLine('Equivalent form accepted: the answer means the same as ' + matched + '.', 240);
    }
  });
  const total = canonical.reduce(function (s, p) { return s + p.marks; }, 0);
  let awarded = points.reduce(function (s, p) { return s + (p.earned ? p.marks : 0); }, 0);
  if (awarded > total) awarded = total;
  const missed = points.filter(function (p) { return !p.earned; });
  if (missed.length && (typeof parsed.nextStep !== 'string' || !parsed.nextStep.trim())) {
    return { ok: false, reason: 'The local AI reply did not give a next step when marks were lost.' };
  }
  const nextStep = typeof parsed.nextStep === 'string' ? oneLine(parsed.nextStep, 260) : '';
  const type = str(q.questionType || q.type || 'written', 30).toLowerCase() || 'written';
  const mode = q.markingMode || 'full';
  const hitCount = points.filter(function (p) { return p.earned; }).length;
  const correct = total > 0 && (mode === 'lesson' && type === 'written'
    ? hitCount >= Math.max(1, Number(q.minPoints) || 1)
    : awarded >= total);
  const summary = 'You earned ' + awarded + ' of ' + total + ' mark' + (total === 1 ? '' : 's') + '.' + (missed.length ? ' Missed: ' + missed.map(function (p) { return p.label; }).join('; ') + '.' : ' All mark-scheme points earned.');
  const reteach = correct ? '' : (nextStep || str(q.reteach, 300) || (missed.length ? 'Go back over: ' + missed.map(function (p) { return p.label; }).join('; ') + '.' : ''));
  const teachPoints = correct ? [] : missed.map(function (p) { return { label: p.label, tip: nextStep || p.reason || reteach }; });
  const modelLabel = str(m.modelLabel || m.model || '', 120);
  return {
    ok: true,
    result: {
      points: points, awarded: awarded, total: total, correct: correct,
      summary: summary,
      feedback: nextStep || (missed.length ? '' : 'Every mark-scheme point was earned.'),
      reteach: reteach,
      teachPoints: teachPoints,
      nextStep: nextStep,
      missedLabels: missed.map(function (p) { return p.label; }),
      unsure: false, unsureReason: ''
    },
    marker: {
      mode: 'local-ai', provider: 'local', model: modelLabel,
      label: 'Marked by local AI' + (modelLabel ? ' · ' + modelLabel : '')
    },
    provider: 'local', model: modelLabel
  };
}

module.exports = {
  canonicalPoints: canonicalPoints,
  schemeTotalFor: schemeTotalFor,
  buildLocalMarkPrompt: buildLocalMarkPrompt,
  normaliseLocalMark: normaliseLocalMark,
  parseReply: parseReply,
  oneLine: oneLine,
  equivalentCandidate: equivalentCandidate
};
