/*
 * OnTask teaching layer (Round 9). Pure helpers that turn every lesson step
 * into a real teaching sequence: four explanation styles, a step-by-step
 * worked example with "why" notes, a faded example, a teach-back check and
 * diagnostic feedback for common mistakes. No network, no sound.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskTeaching = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function str(v, max) { return String(v == null ? '' : v).replace(/\r\n/g, '\n').trim().slice(0, max || 6000); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function norm(v) {
    return String(v == null ? '' : v).toLowerCase().replace(/[’‘]/g, "'").replace(/[−–—]/g, '-').replace(/\s+/g, ' ').trim();
  }
  function tight(v) { return norm(v).replace(/[^a-z0-9/^+\-'.=]/g, ''); }
  function words(v) { const t = norm(v); return t ? t.split(' ').filter(Boolean) : []; }

  /* ---------- explanation styles ---------- */
  function firstSentence(text) {
    const parts = String(text || '').split(/(?<=[.!?])\s+/).filter(Boolean);
    return (parts[0] || String(text || '')).trim();
  }
  function sentences(text) {
    return String(text || '').split(/(?<=[.!?])\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function shortTitle(step) { return str(step && step.title, 70) || 'This idea'; }

  function autoAnalogy(step, lesson) {
    const title = shortTitle(step).toLowerCase();
    const subject = String((lesson && lesson.subject) || '').toLowerCase();
    const teach = String((step && step.teach) || '');
    if (/fraction|ratio|proportion|percent/.test(title)) return 'Think of a fraction like a slice of cake: the bottom number says how many equal slices the whole cake is cut into, and the top number says how many slices you take.';
    if (/mole|stoich|concentration|titration/.test(title)) return 'Think of a mole like a dozen: a dozen always means 12 things, and a mole always means 6.02 × 10²³ things, whether they are atoms, ions or molecules.';
    if (/equation|inequalit|algebra|simultaneous/.test(title)) return 'Think of an equation like a balanced pair of scales: whatever you do to one side, do the same to the other side so it stays balanced.';
    if (/circuit|ohm|resistance|current/.test(title)) return 'Think of electrical current like water flowing through pipes: voltage is the push, current is the flow, and resistance is a narrow pipe that slows the flow.';
    if (/enzyme|digestion|homeostasis|cell/.test(title)) return 'Think of an enzyme like a lock and its substrate like the key: only the right key fits the active site, and extreme heat bends the lock out of shape.';
    if (/state of matter|particles|solid|liquid|gas|matter/.test(title)) return 'Picture the particles as a crowd at a concert: in a solid they stand in rows and only sway on the spot; in a liquid they walk past each other; in a gas they run freely around the whole hall.';
    if (/photosynth|respiration|energy/.test(title)) return 'Think of energy as money in a bank account: it is never created or lost, only moved between accounts or changed into another form.';
    if (/graph|tree|sort|search|loop|algorithm|complexity/.test(title)) return 'Think of an algorithm like a recipe: the same clear steps, followed in the same order, give the right result every time.';
    if (/poem|macbeth|inspector|novel|character|language|writing/.test(title)) return 'Think of a writer like a film director: every word, image and pause is chosen to steer how the audience feels and what they notice.';
    if (/tectonic|climate|coast|river|glacial|urban|development/.test(title)) return 'Think of the Earth like a slow-moving puzzle: pieces of crust push, pull and slide, and the landforms we see are the result of that long pressure.';
    if (/design|material|mechanism|electronics|food|textile/.test(title)) return 'Think of a design like a recipe for a product: each choice (material, shape, joint, finish) changes how well the final product works for its user.';
    if (/addition|multiplication|subtraction|division|number|arithmetic/.test(title)) return 'Think of ' + title + ' like sharing out equal groups: the operation tells you how many equal groups you have and how many are in each group.';
    if (/physics|motion|force|wave|momentum/.test(subject)) {
      const q = (step && step.question) || {};
      const qwhy = String(q.why || '').replace(/^The correct answer is:[^.]*\.\s*/i, '').replace(/^Key idea:\s*/i, '').trim();
      const clue = firstSentence(qwhy) || firstSentence(teach);
      return 'Picture “' + shortTitle(step) + '” as a real situation: ' + clue + ' Then name what the question gives you, what it asks for, and the link between them.';
    }
    return 'Think of “' + shortTitle(step) + '” like learning a new game: first you learn the rule, then you watch one move, then you make the move yourself. ' + firstSentence(teach);
  }

  function autoFormal(step) {
    const q = (step && step.question) || {};
    const lines = [];
    lines.push('Method: ' + (str(q.reteach, 400) || firstSentence(step && step.teach) || 'Follow the worked example one line at a time.'));
    if (step && step.example) {
      const steps = workedLines(step, q);
      steps.forEach(function (w, i) { lines.push((i + 1) + '. ' + w.text); });
    }
    lines.push('Check: ' + (str(q.why, 260) || 'Does the answer fit the question and the units?'));
    return lines.join('\n');
  }

  /* ---------- visual diagram drawn in code (SVG) ---------- */
  function splitFlow(step) {
    const raw = (step && (step.flow || step.visualSteps)) || null;
    if (Array.isArray(raw) && raw.length) return raw.map(function (x) { return str(x, 70); }).filter(Boolean).slice(0, 4);
    const q = (step && step.question) || {};
    const teach = String((step && step.teach) || '');
    const example = String((step && step.example) || '');
    const parts = sentences(teach).slice(0, 2).map(function (s) { return s.length > 58 ? s.slice(0, 55).replace(/\s+\S*$/, '') + '…' : s; });
    if (parts.length < 2 && example) {
      const ex = sentences(example)[0] || example;
      parts.push(ex.length > 58 ? ex.slice(0, 55).replace(/\s+\S*$/, '') + '…' : ex);
    }
    while (parts.length < 3) {
      if (parts.length === 0) parts.push('Read the idea: ' + shortTitle(step));
      else if (parts.length === 1) parts.push('Use the method: ' + (q.type === 'numeric' ? 'work out the number' : 'write the key step'));
      else parts.push('Check: ' + (q.unit ? 'include the unit ' + q.unit : 'does it answer the question?'));
    }
    return parts.slice(0, 4);
  }
  function svgFor(step, lesson) {
    const flow = splitFlow(step);
    const n = flow.length;
    const W = 640, H = 210, pad = 22, gap = 18;
    const boxW = Math.floor((W - pad * 2 - gap * (n - 1)) / n);
    const boxH = 118;
    const title = shortTitle(step);
    const accent = lesson && lesson.track ? '#7b4dd8' : lesson && /math/i.test(lesson.subject || '') ? '#1f6f5c' : lesson && /chem|bio|phys/i.test(lesson.subject || '') ? '#b4552d' : '#2c5f88';
    let parts = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Diagram for ' + esc(title) + '" class="teach-svg"><rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="16" fill="#f7fbf9" stroke="#d4e3dc"/>';
    parts += '<text x="' + pad + '" y="28" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700" fill="' + accent + '">' + esc(title.length > 54 ? title.slice(0, 51) + '…' : title) + '</text>';
    for (let i = 0; i < n; i++) {
      const x = pad + i * (boxW + gap);
      const y = 46;
      parts += '<rect x="' + x + '" y="' + y + '" width="' + boxW + '" height="' + boxH + '" rx="12" fill="#ffffff" stroke="' + accent + '" stroke-width="1.6"/>';
      parts += '<circle cx="' + (x + 20) + '" cy="' + (y + 22) + '" r="12" fill="' + accent + '"/><text x="' + (x + 20) + '" y="' + (y + 27) + '" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700" fill="#ffffff">' + (i + 1) + '</text>';
      const wordsList = wrapWords(flow[i], 19).slice(0, 4);
      wordsList.forEach(function (line, li) {
        parts += '<text x="' + (x + 10) + '" y="' + (y + 52 + li * 16) + '" font-family="Helvetica,Arial,sans-serif" font-size="12" fill="#17352d">' + esc(line) + '</text>';
      });
      if (i < n - 1) parts += '<path d="M ' + (x + boxW + 3) + ' ' + (y + boxH / 2) + ' L ' + (x + boxW + gap - 3) + ' ' + (y + boxH / 2) + '" stroke="' + accent + '" stroke-width="2.2" marker-end="url(#arr)"/>';
    }
    parts += '<defs><marker id="arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#1f6f5c"/></marker></defs>';
    parts += '<text x="' + pad + '" y="' + (H - 16) + '" font-family="Helvetica,Arial,sans-serif" font-size="11" fill="#5c6f68">One idea per box. Say each step aloud, then try the faded example.</text></svg>';
    return parts;
  }
  function wrapWords(text, maxChars) {
    const ws = String(text || '').split(/\s+/).filter(Boolean);
    const lines = []; let cur = '';
    ws.forEach(function (w) {
      if ((cur + ' ' + w).trim().length > maxChars) { if (cur) lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
    });
    if (cur) lines.push(cur);
    return lines;
  }

  /* ---------- worked example lines with why notes ---------- */
  function splitExample(raw) {
    let text = String(raw == null ? '' : raw).replace(/\r\n/g, '\n').trim();
    if (!text) return [];
    let lines = text.split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
    if (lines.length === 1) {
      const s = sentences(lines[0]);
      if (s.length > 1) lines = s;
      else {
        const arrow = lines[0].split(/\s*(?:→|=>|⇒)\s*/).filter(Boolean);
        if (arrow.length > 1) lines = arrow.map(function (x, i, a) { return i ? '→ ' + x : x; });
        else if (/;\s+/.test(lines[0])) lines = lines[0].split(/;\s+/).filter(Boolean);
        else if (/,\s+so\s+/i.test(lines[0])) { const p = lines[0].split(/,\s+so\s+/i); lines = [p[0] + ',', 'so ' + p[1]]; }
      }
    }
    // If a line is very long, split it at a sensible midpoint so that 320 px stays readable.
    const out = [];
    lines.forEach(function (line) {
      if (line.length <= 150) { out.push(line); return; }
      const parts = sentences(line);
      if (parts.length > 1) parts.forEach(function (p) { out.push(p); });
      else out.push(line);
    });
    return out.slice(0, 6);
  }
  function workedLines(step, q) {
    const raw = step && (step.worked || step.exampleReveal || step.example);
    let items = [];
    if (Array.isArray(raw)) {
      raw.forEach(function (x) {
        if (typeof x === 'string') { splitExample(x).forEach(function (t) { items.push({ text: t, why: '' }); }); }
        else if (x && x.text) items.push({ text: str(x.text, 500), why: str(x.why, 300) });
      });
    } else {
      splitExample(raw).forEach(function (t) { items.push({ text: t, why: '' }); });
    }
    if (!items.length) {
      items.push({ text: firstSentence(step && step.teach) || 'Read the idea once more, then follow the method.', why: 'This is the starting idea.' });
    }
    const whyDefault = [
      'Start from what the question gives you and name the rule you will use.',
      'Do the operation carefully and keep the units or signs in view.',
      'Finish the calculation or reasoning and check it answers the question.'
    ];
    return items.map(function (it, i) {
      let why = it.why || '';
      if (!why) {
        if (i === items.length - 1 && q && q.why) why = str(q.why, 300);
        else if (i === 0 && q && q.reteach) why = str((String(q.reteach).split(/(?<=[.!?])\s+/)[0] || q.reteach).replace(/^Key idea:\s*/i, ''), 220);
        else why = whyDefault[Math.min(i, whyDefault.length - 1)];
      }
      return { text: it.text, why: why };
    });
  }

  /* ---------- faded example ---------- */
  function extractFinalValue(text) {
    const t = String(text || '').trim();
    if (!t) return '';
    // Round 37: read the step after the LAST =, →, ⇒, => or is/gives/equals
    // marker, so a line like "(7 - 4)/9 = 3/9" yields "3/9", not the whole line.
    const re = /(?:=|≡|→|=>|⇒|\bis\b|\bgives?\b|\bequals?\b)/gi;
    let m, idx = -1;
    while ((m = re.exec(t))) idx = m.index + m[0].length;
    if (idx >= 0) {
      let tail = t.slice(idx).trim().split(/[,;]/)[0].replace(/^so\s+/i, '').replace(/\(mod\s*\d+\)/i, '').replace(/[.!?]+$/g, '').trim();
      if (/^-?\d+\s+\d+\s*\/\s*\d+$/.test(tail)) return tail.replace(/\s+/g, ' ');
      if (/^-?\d+(?:\.\d+)?(?:\s*\/\s*\d+)?$/.test(tail)) return tail.replace(/\s+/g, '');
      const numUnit = tail.match(/^(-?\d+(?:\.\d+)?(?:\s*\/\s*\d+)?)\s+[a-z°][a-z0-9/^°²³ .-]*$/i);
      if (numUnit) return numUnit[1].replace(/\s+/g, '');
      if (/^[a-z][a-z0-9' -]{0,24}$/i.test(tail)) return tail;
      if (tail.length <= 40 && /[0-9]/.test(tail)) {
        const nums = tail.match(/-?\d+(?:\.\d+)?(?:\s*\/\s*\d+)?/g);
        if (nums && nums.length) return nums[nums.length - 1].replace(/\s+/g, '');
      }
    }
    const nums = t.match(/-?\d+(?:\.\d+)?(?:\s*\/\s*\d+)?/g);
    if (nums && nums.length) return nums[nums.length - 1].replace(/\s+/g, '');
    return '';
  }
  function buildFaded(step, q) {
    const raw = step && (step.faded || step.fadedExample);
    if (raw && typeof raw === 'object') {
      const accept = (Array.isArray(raw.accept) ? raw.accept : [raw.answer != null ? raw.answer : raw.accept]).filter(function (x) { return x != null && String(x).trim() !== ''; }).map(function (x) { return String(x); });
      if (accept.length) {
        return {
          prompt: str(raw.prompt, 600) || 'Complete the last step.',
          steps: (Array.isArray(raw.steps) ? raw.steps : []).map(function (x) { return str(x, 500); }).filter(Boolean),
          answer: accept[0], accept: accept, hint: str(raw.hint, 400) || (q && q.hint) || 'Use the same method as the line above.',
          why: str(raw.why, 400) || (q && q.why) || 'This completes the same method one step further.'
        };
      }
    }
    const lines = workedLines(step, q);
    const last = lines[lines.length - 1] || { text: '' };
    const shown = lines.slice(0, -1);
    const display = q && q.display ? String(q.display) : '';
    // If the example was already faded to hide the question answer, the hidden
    // value is that answer, not another number left in the line.
    const alreadyFaded = /\?/.test(String(last.text || ''));
    const extracted = alreadyFaded ? (display || extractFinalValue(last.text)) : extractFinalValue(last.text);
    const accept = [];
    if (extracted) {
      accept.push(extracted);
      const mixed = /^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(extracted);
      if (mixed && Number(mixed[3])) {
        const sign = Number(mixed[1]) < 0 ? -1 : 1;
        accept.push(String(sign * (Math.abs(Number(mixed[1])) * Number(mixed[3]) + Number(mixed[2]))) + '/' + mixed[3]);
      }
    } else if (display) {
      accept.push(display);
    }
    const acceptList = Array.from(new Set(accept.filter(Boolean)));
    if (!acceptList.length) acceptList.push('answer');
    // Show the last line with its answer hidden ("... = ?") so the learner
    // sees the step-by-step path that leads to the missing value.
    const fadedLast = (extracted && /(?:=|→|=>|⇒)/.test(last.text)) ? last.text.replace(/([=→⇒])\s*[^=→⇒]*$/, '$1 ?').trim() : '';
    const shownSteps = shown.map(function (w) { return w.text; });
    if (fadedLast && fadedLast !== last.text) shownSteps.push(fadedLast);
    return {
      prompt: 'Complete the last step of the worked example. The earlier lines are done for you.',
      steps: shownSteps,
      lastLine: last.text,
      answer: acceptList[0], accept: acceptList,
      hint: (q && q.hint) || 'Look at the previous line and repeat the same operation once more.',
      why: (q && q.why) || 'The last line follows the same method as the lines above.'
    };
  }
  function parseNum(v) {
    const s = String(v == null ? '' : v).trim().replace(/,/g, '');
    let m = /^(-?\d+)\s*\/\s*(\d+)/.exec(s);
    if (m && Number(m[2])) return Number(m[1]) / Number(m[2]);
    m = /^(-?\d+(?:\.\d+)?)/.exec(s.replace(/^£|\$|€/, ''));
    return m ? Number(m[1]) : null;
  }
  function checkFaded(faded, raw) {
    const text = tight(raw);
    if (!text) return { ok: false, summary: 'Type the last step first.', hint: faded.hint || 'Use the line above.' };
    const accept = (faded && Array.isArray(faded.accept) ? faded.accept : []).map(String);
    const ok = accept.some(function (a) {
      const ta = tight(a);
      if (!ta) return false;
      if (ta === text) return true;
      const na = parseNum(a), nr = parseNum(raw);
      if (na != null && nr != null && Math.abs(na - nr) < 0.001) return true;
      return text.indexOf(ta) >= 0;
    });
    return ok
      ? { ok: true, summary: 'That completes the worked example. Now try one on your own.', why: faded.why || '' }
      : { ok: false, summary: 'Not the last step yet.', hint: faded.hint || 'Use the same method as the line above.', why: '' };
  }

  /* ---------- explanation style builder ---------- */
  function buildStyles(step, lesson) {
    const s = step || {};
    const authored = s.styles && typeof s.styles === 'object' ? s.styles : {};
    const plain = str(authored.plain || s.teach, 4000) || 'Read the idea carefully, then look at the worked example.';
    const analogy = str(authored.analogy || s.analogy, 1200) || autoAnalogy(s, lesson);
    const formal = str(authored.formal || s.formal, 2400) || autoFormal(s);
    let visual = authored.visual || s.visual || s.visualSvg || '';
    if (!/^\s*<svg/i.test(String(visual))) {
      const caption = str(visual, 300);
      visual = svgFor(Object.assign({}, s, { flow: s.flow || (caption ? caption.split(/→|->/).map(function (x) { return x.trim(); }).filter(Boolean) : null) }), lesson);
    }
    return { plain: plain, visual: String(visual), analogy: analogy, formal: formal };
  }
  function styleLabels() {
    return [
      { id: 'plain', label: 'Plain', help: 'The idea in simple words.' },
      { id: 'visual', label: 'Picture', help: 'A diagram drawn step by step.' },
      { id: 'analogy', label: 'Analogy', help: 'A real-life comparison.' },
      { id: 'formal', label: 'Method', help: 'The formal steps and check.' }
    ];
  }

  /* ---------- teach it back ---------- */
  const STOP = new Set(['the', 'and', 'for', 'that', 'this', 'with', 'from', 'into', 'your', 'you', 'are', 'was', 'were', 'has', 'have', 'had', 'not', 'but', 'can', 'will', 'then', 'than', 'when', 'what', 'why', 'how', 'its', 'it\'s', 'they', 'them', 'their', 'there', 'here', 'each', 'every', 'more', 'most', 'less', 'very', 'just', 'also', 'used', 'use', 'using', 'about', 'which', 'because', 'always', 'never', 'only', 'same']);
  function keywordsFor(point) {
    return words(point).filter(function (w) { return w.length >= 4 && !STOP.has(w); }).map(function (w) { return w.replace(/[^a-z0-9]/g, ''); }).filter(Boolean);
  }
  function normalizeTextLoose(v) { return norm(v).replace(/[.,;:!?"'()\[\]{}]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function teachBackPoints(lesson) {
    const l = lesson || {};
    if (Array.isArray(l.teachBack) && l.teachBack.length) return l.teachBack.map(function (x) { return typeof x === 'string' ? { label: x, any: [x] } : { label: str(x.label || x[0], 240), any: (Array.isArray(x.any) ? x.any : [x.any || x.label || x[0]]).map(String) }; }).filter(function (x) { return x.label; });
    const recap = (l.recap && Array.isArray(l.recap.points)) ? l.recap.points : [];
    if (recap.length) return recap.slice(0, 4).map(function (p) { return { label: p, any: keywordsFor(p).slice(0, 3).concat([String(p).toLowerCase()]) }; });
    const gl = Array.isArray(l.glossary) ? l.glossary : [];
    if (gl.length) return gl.slice(0, 4).map(function (g) { return { label: g.term, any: [String(g.term).toLowerCase()].concat(keywordsFor(g.definition || '').slice(0, 2)) }; });
    return [{ label: l.title || 'the main idea', any: [String(l.title || 'idea').toLowerCase()] }];
  }
  function checkTeachBack(lesson, raw) {
    const answer = normalizeTextLoose(raw);
    const wc = words(answer).length;
    const points = teachBackPoints(lesson);
    if (!answer || wc < 4) {
      return { ok: false, summary: 'Write a full sentence or two in your own words.', pointsHit: [], pointsMissed: points.map(function (p) { return p.label; }), pointsTotal: points.length, pointsNeeded: Math.max(1, Math.ceil(points.length * 0.6)), hint: 'Use the recap points as a checklist, but say them in your own words.' };
    }
    const padded = ' ' + answer + ' ';
    const hit = [], missed = [];
    points.forEach(function (p) {
      const found = (p.any || []).some(function (a) {
        const na = normalizeTextLoose(a);
        if (!na) return false;
        if (na.length <= 3) return padded.indexOf(na) >= 0;
        return padded.indexOf(' ' + na + ' ') >= 0 || padded.indexOf(na) >= 0;
      });
      if (found) hit.push(p.label); else missed.push(p.label);
    });
    const needed = Math.min(points.length, Math.max(1, Math.ceil(points.length * 0.6)));
    const ok = hit.length >= needed && wc >= 6;
    return {
      ok: ok, summary: ok ? 'Good teach-back: you included ' + hit.length + ' of ' + points.length + ' key points.' : 'You included ' + hit.length + ' of ' + points.length + ' key points. Add ' + Math.max(1, needed - hit.length) + ' more idea' + (needed - hit.length === 1 ? '' : 's') + ' in your own words.',
      pointsHit: hit, pointsMissed: missed, pointsTotal: points.length, pointsNeeded: needed,
      hint: ok ? '' : 'Try mentioning: ' + missed.slice(0, 2).join('; ')
    };
  }

  /* ---------- misconception library ---------- */
  function qObj(prompt, answer, opts) {
    const o = opts || {};
    return { type: o.type || 'numeric', prompt: prompt, answer: answer, accept: o.accept, options: o.options, tolerance: o.tolerance == null ? 0.001 : o.tolerance, unit: o.unit || '', display: o.display, why: o.why || 'This matches the method taught in the lesson.', reteach: o.reteach || 'Go back to the method and check each step.', hint: o.hint || 'Look at the worked example and try the first step.' };
  }
  function R(id, label, re, test, diagnosis, mini, sample, wrong, similar) {
    return { id: id, label: label, re: re, test: test || null, diagnosis: diagnosis, mini: mini, sample: sample, wrong: String(wrong), similar: similar };
  }
  const MISCONCEPTIONS = [
    R('fraction-add-denominators', 'Added the denominators', /\b(add|plus|sum)\b.*\bfraction|1\/\d+\s*\+\s*1\/\d+/i,
      function (q, raw, num) { const m = String(q.prompt || '').match(/(\d+)\s*\/\s*(\d+)\s*\+\s*(\d+)\s*\/\s*(\d+)/); return !!m && num != null && Math.abs(num - ((+m[1] + +m[3]) / (+m[2] + +m[4]))) < 1e-6; },
      'You added the top numbers and the bottom numbers. That treats the fractions as separate pieces of different-sized cakes.',
      'To add fractions, first make the bottom numbers the same. Then add only the top numbers and keep the bottom number.',
      qObj('What is 1/2 + 1/3? Give your answer as a fraction.', 5 / 6, { display: '5/6', tolerance: 0.001, why: '1/2 = 3/6 and 1/3 = 2/6, so the total is 5/6.', reteach: 'Use a common denominator of 6, then add the numerators.' }),
      '2/5',
      qObj('What is 1/4 + 1/2? Give your answer as a fraction.', 3 / 4, { display: '3/4', tolerance: 0.001, why: '1/2 = 2/4 and 1/4 + 2/4 = 3/4.', reteach: 'Use a common denominator of 4.' })),
    R('fraction-multiply-cross', 'Cross-multiplied when multiplying fractions', /\bmultiply\b.*\bfraction|\d+\/\d+\s*[×*]\s*\d+\/\d+/i,
      function (q, raw, num, ans) { return num != null && ans != null && Math.abs(num - ans) > 0.01 && /cross/i.test(String(q.reteach || '') + String(q.prompt || '')); },
      'You cross-multiplied. Cross-multiplying is for comparing or solving proportions, not for multiplying two fractions.',
      'To multiply fractions, multiply the top numbers together and the bottom numbers together. Do not cross-multiply.',
      qObj('Multiply 2/3 × 3/4. Give your answer as a fraction.', 1 / 2, { display: '1/2', tolerance: 0.001, why: '2×3 = 6 and 3×4 = 12, so 6/12 = 1/2.', reteach: 'Multiply numerators and denominators; do not cross-multiply.' }),
      '8/9',
      qObj('Multiply 2/5 × 5/6. Give your answer as a fraction.', 1 / 3, { display: '1/3', tolerance: 0.001, why: '2×5 = 10 and 5×6 = 30, so 10/30 = 1/3.', reteach: 'Multiply tops and bottoms.' })),
    R('negative-sign-expand', 'Dropped a minus sign when expanding', /\bexpand\b.*-\d|negative.*bracket|-\d+\(/i,
      function (q, raw) { const s = norm(raw); return /^[^-]/.test(s) && /-\d+/.test(String(q.prompt || '')) && /\(/.test(String(q.prompt || '')); },
      'You lost the minus sign. A negative number outside a bracket multiplies every term inside, so both signs change.',
      'Multiply the number outside by each term inside, then check each sign separately. A negative times a negative is positive.',
      qObj('Expand -3(x - 4).', '-3x+12', { type: 'typed', accept: ['-3x+12', '-3x + 12'], why: '-3 × x = -3x and -3 × -4 = +12, so the result is -3x + 12.', reteach: 'Multiply each term by -3 and check both signs.' }),
      '3x+12',
      qObj('Expand -2(x - 5).', '-2x+10', { type: 'typed', accept: ['-2x+10', '-2x + 10'], why: '-2 × x = -2x and -2 × -5 = +10.', reteach: 'Multiply each term by -2.' })),
    R('inequality-not-flipped', 'Forgot to flip the inequality', /\binequalit|solve\b.*[<>≤≥]|-\d+x\s*[<>]/i,
      function (q, raw) { const s = norm(raw); const p = String(q.prompt || ''); return /-\d+x/.test(p) && !/[<>]\s*-?\d+\s*$/.test(s) && /^x/.test(s); },
      'You divided by a negative number but kept the inequality sign the same. Dividing or multiplying by a negative flips the sign.',
      'When you multiply or divide both sides of an inequality by a negative number, reverse the inequality sign.',
      qObj('Solve -2x > 6.', 'x<-3', { type: 'typed', accept: ['x<-3', 'x < -3'], why: 'Divide by -2 and flip the sign: x < -3.', reteach: 'Dividing by -2 reverses > into <.' }),
      'x>-3',
      qObj('Solve -3x < 9.', 'x>-3', { type: 'typed', accept: ['x>-3', 'x > -3'], why: 'Divide by -3 and flip < into >: x > -3.', reteach: 'Flip the sign after dividing by -3.' })),
    R('inequality-boundary-off-by-one', 'Missed the boundary value', /\bat least|at most|minimum|no more than|no more than|smallest number/i,
      function (q, raw, num, ans) { return num != null && ans != null && Math.abs(ans - num) === 1; },
      'You are one away from the boundary. “At least” includes the boundary, so the smallest whole number is the boundary itself (or one more if it says “more than”).',
      'Read the wording carefully: “at least n” starts at n; “more than n” starts at n + 1.',
      qObj('What is the smallest whole number that is at least 7?', 7, { tolerance: 0, why: '“At least 7” includes 7 itself, so the smallest whole number is 7.', reteach: 'At least means the boundary is allowed.' }),
      '8',
      qObj('What is the smallest whole number that is at least 12?', 12, { tolerance: 0, why: 'At least 12 includes 12.', reteach: 'At least includes the boundary.' })),
    R('grams-used-as-moles', 'Used grams as moles', /\bmoles?\b|molar mass|relative formula mass/i,
      function (q, raw, num) { return num != null && /mol/.test(String(q.unit || '')) && /\bg\b|grams?/i.test(String(q.prompt || '')) && num >= 20 && /molar mass|relative formula|mass/i.test(String(q.prompt || '')); },
      'You gave the mass in grams instead of the amount in moles. Moles = mass ÷ molar mass.',
      'Cover the formula triangle: moles = mass ÷ molar mass. Divide the mass by the molar mass; do not leave it in grams.',
      qObj('How many moles are in 44 g of carbon dioxide? Molar mass = 44 g/mol.', 1, { tolerance: 0, unit: 'mol', why: 'moles = mass ÷ molar mass = 44 ÷ 44 = 1 mol.', reteach: 'Divide mass by molar mass.' }),
      '44',
      qObj('How many moles are in 88 g of carbon dioxide? Molar mass = 44 g/mol.', 2, { tolerance: 0, unit: 'mol', why: '88 ÷ 44 = 2 mol.', reteach: 'Divide mass by molar mass.' })),
    R('avogadro-factor', 'Used the wrong Avogadro factor', /particles|molecules|atoms.*moles|moles.*particles/i,
      function (q, raw, num, ans) { return num != null && ans != null && ans > 0 && Math.abs(num / ans - 1000) < 1 || (num != null && ans != null && Math.abs(num - ans * 1e23) / (ans * 1e23) < 0.01); },
      'You used the wrong power of ten for Avogadro’s constant. One mole contains 6.02 × 10²³ particles.',
      'Multiply the number of moles by 6.02 × 10²³. Check the power of ten by estimating: a small fraction of a mole still has around 10²³ particles.',
      qObj('How many particles are in 0.5 mol? Give the answer as a number times 10^23.', 3.01, { tolerance: 0.02, why: '0.5 × 6.02 × 10²³ = 3.01 × 10²³.', reteach: 'Multiply moles by 6.02 × 10²³.' }),
      '3.01',
      qObj('How many particles are in 0.25 mol? Give the answer as a number times 10^23.', 1.505, { tolerance: 0.02, why: '0.25 × 6.02 × 10²³ = 1.505 × 10²³.', reteach: 'Multiply moles by 6.02 × 10²³.' })),
    R('concentration-forgot-dm3', 'Forgot to convert cm³ to dm³', /concentration|mol dm|titration|volume.*cm/i,
      function (q, raw, num, ans) { return num != null && ans != null && ans > 0 && Math.abs(num / ans - 1000) < 5 && /cm/i.test(String(q.prompt || '')); },
      'You divided by the volume in cm³ instead of dm³. Concentration uses dm³, and 1 dm³ = 1000 cm³.',
      'Convert cm³ to dm³ first by dividing by 1000, then use concentration = moles ÷ volume in dm³.',
      qObj('0.5 mol of solute is dissolved in 250 cm³. What is the concentration in mol/dm³?', 2, { tolerance: 0.01, unit: 'mol/dm^3', why: '250 cm³ = 0.25 dm³; 0.5 ÷ 0.25 = 2 mol/dm³.', reteach: 'Convert cm³ to dm³ before dividing.' }),
      '0.002',
      qObj('0.2 mol of solute is dissolved in 100 cm³. What is the concentration in mol/dm³?', 2, { tolerance: 0.01, unit: 'mol/dm^3', why: '100 cm³ = 0.1 dm³; 0.2 ÷ 0.1 = 2 mol/dm³.', reteach: 'Convert cm³ to dm³ first.' })),
    R('gas-used-celsius', 'Used °C instead of kelvin', /ideal gas|pv\s*=\s*nrt|gas volume|temperature/i,
      function (q, raw, num) { return num != null && /°c|celsius/i.test(String(q.prompt || '')) && !/kelvin|\bk\b/.test(norm(raw)); },
      'You used the temperature in degrees Celsius. Gas equations need kelvin: add 273.15 to °C.',
      'Convert °C to K before using pV = nRT: T(K) = T(°C) + 273.',
      qObj('Convert 25 °C to kelvin.', 298.15, { tolerance: 0.5, unit: 'K', why: '25 + 273.15 = 298.15 K.', reteach: 'Add 273.15 to the Celsius temperature.' }),
      '25',
      qObj('Convert 20 °C to kelvin.', 293.15, { tolerance: 0.5, unit: 'K', why: '20 + 273.15 = 293.15 K.', reteach: 'Add 273.15 to the Celsius temperature.' })),
    R('titration-ratio', 'Ignored the mole ratio', /titration|mole ratio|sulphuric|h2so4|stoichiometr/i,
      function (q, raw, num, ans) { return num != null && ans != null && ans > 0 && Math.abs(num - ans * 2) / ans < 0.05; },
      'You used a 1:1 ratio. In this reaction the balanced equation gives a different ratio, so multiply the moles by that ratio.',
      'Write the balanced equation first. Use the coefficients to find the ratio of moles, then convert to the other substance.',
      qObj('20 cm³ of acid reacts with 2 mol of base in a 1:2 ratio. How many moles of acid react?', 1, { tolerance: 0.01, unit: 'mol', why: 'Acid : base = 1 : 2, so 2 mol base needs 1 mol acid.', reteach: 'Use the 1:2 ratio from the equation.' }),
      '2',
      qObj('30 cm³ of acid reacts with 4 mol of base in a 1:2 ratio. How many moles of acid react?', 2, { tolerance: 0.01, unit: 'mol', why: '4 mol base ÷ 2 = 2 mol acid.', reteach: 'Use the 1:2 ratio.' })),
    R('faraday-missing-time', 'Forgot to multiply by time', /faraday|electrolysis|coulombs|charge|current/i,
      function (q, raw, num, ans) { return num != null && ans != null && /current|\bA\b|amps?/i.test(String(q.prompt || '')) && /time|seconds|\bs\b/i.test(String(q.prompt || '')) && Math.abs(num - ans) > 0.01; },
      'You found only part of the charge. Charge Q = current × time, so you must multiply amps by seconds.',
      'Use Q = I × t with current in amps and time in seconds. Then use moles = Q ÷ (n × F).',
      qObj('A current of 2 A flows for 30 s. What charge passes in coulombs?', 60, { tolerance: 0, unit: 'C', why: 'Q = I × t = 2 × 30 = 60 C.', reteach: 'Multiply current by time.' }),
      '2',
      qObj('A current of 3 A flows for 20 s. What charge passes in coulombs?', 60, { tolerance: 0, unit: 'C', why: 'Q = I × t = 3 × 20 = 60 C.', reteach: 'Multiply current by time.' })),
    R('equilibrium-sign', 'Subtracted the change instead of adding it', /equilibrium|kc|ice table|shift/i,
      function (q, raw, num, ans) { return num != null && ans != null && num !== ans && /\badd|produce|formed\b/i.test(String(q.prompt || '')); },
      'You moved the equilibrium amount the wrong way. If the change produces a substance, its equilibrium amount is the initial amount plus the change.',
      'Set up an ICE table: Initial, Change, Equilibrium. Add or subtract the change to match the direction of the reaction.',
      qObj('A reaction starts with 2 mol A and 1 mol B; 0.5 mol B is added. What is the initial amount of B?', 1.5, { tolerance: 0.01, unit: 'mol', why: 'Initial B = 1 + 0.5 = 1.5 mol.', reteach: 'Add the added amount to the initial amount.' }),
      '0.5',
      qObj('A reaction starts with 3 mol A and 1 mol B; 0.5 mol B is added. What is the initial amount of B?', 1.5, { tolerance: 0.01, unit: 'mol', why: '1 + 0.5 = 1.5 mol.', reteach: 'Add the added amount.' })),
    R('half-life-halved-once', 'Halved only once', /half.?life|radioactive decay|first.?order/i,
      function (q, raw, num, ans) { return num != null && ans != null && ans > 0 && Math.abs(num - ans * 1.5) / ans < 0.05; },
      'You halved the amount once instead of once for each half-life. After n half-lives, divide by 2ⁿ.',
      'Count the number of half-lives first. Divide the starting amount by 2 for each half-life (or by 2ⁿ).',
      qObj('A sample starts at 80 g. What mass remains after 2 half-lives?', 20, { tolerance: 0.01, unit: 'g', why: '80 ÷ 2² = 80 ÷ 4 = 20 g.', reteach: 'Divide by 2 for each half-life.' }),
      '40',
      qObj('A sample starts at 80 g. What mass remains after 3 half-lives?', 10, { tolerance: 0.01, unit: 'g', why: '80 ÷ 2³ = 10 g.', reteach: 'Divide by 2 for each half-life.' })),
    R('ph-forgot-minus-log', 'Forgot the minus sign in pH', /\bph\b|hydrogen ion|h\+/i,
      function (q, raw, num) { return num != null && num < 0 && /ph/i.test(String(q.prompt || '')); },
      'pH is the negative log of the hydrogen ion concentration: pH = −log[H⁺]. A concentration below 1 gives a positive pH.',
      'Use pH = −log₁₀[H⁺]. Because [H⁺] is less than 1, its log is negative, so the minus sign makes pH positive.',
      qObj('What is the pH when [H⁺] = 0.01 mol/dm³?', 2, { tolerance: 0.05, why: 'pH = −log(0.01) = 2.', reteach: 'Take −log of the concentration.' }),
      '-2',
      qObj('What is the pH when [H⁺] = 0.001 mol/dm³?', 3, { tolerance: 0.05, why: 'pH = −log(0.001) = 3.', reteach: 'Take −log of the concentration.' })),
    R('bond-enthalpy-sign', 'Used the wrong sign for bond enthalpy', /bond entha|mean bond|bonds broken|bonds formed/i,
      function (q, raw, num, ans) { return num != null && ans != null && num === -ans; },
      'You reversed the sign. Bond breaking takes energy in; bond making releases energy. Enthalpy change = energy in − energy out.',
      'Use ΔH = sum of bonds broken − sum of bonds formed. Breaking bonds is positive, forming bonds is negative.',
      qObj('Bonds broken = 600 kJ, bonds formed = 750 kJ. What is ΔH in kJ?', -150, { tolerance: 1, unit: 'kJ', why: 'ΔH = 600 − 750 = −150 kJ.', reteach: 'Subtract energy released from energy taken in.' }),
      '150',
      qObj('Bonds broken = 800 kJ, bonds formed = 900 kJ. What is ΔH in kJ?', -100, { tolerance: 1, unit: 'kJ', why: 'ΔH = 800 − 900 = −100 kJ.', reteach: 'Subtract energy released from energy taken in.' })),
    R('joule-kj-factor', 'Used the wrong factor for J and kJ', /\bkj\b|\bjoules?\b|kilojoules/i,
      function (q, raw, num, ans) { return num != null && ans != null && ans > 0 && Math.abs(num / ans - 1000) < 5; },
      'You multiplied by 1000 instead of dividing (or did not convert). There are 1000 joules in 1 kilojoule.',
      'To change joules to kilojoules, divide by 1000. To change kilojoules to joules, multiply by 1000.',
      qObj('Convert 2500 J to kJ.', 2.5, { tolerance: 0.001, unit: 'kJ', why: '2500 ÷ 1000 = 2.5 kJ.', reteach: 'Divide joules by 1000.' }),
      '2500000',
      qObj('Convert 1500 J to kJ.', 1.5, { tolerance: 0.001, unit: 'kJ', why: '1500 ÷ 1000 = 1.5 kJ.', reteach: 'Divide joules by 1000.' })),
    R('force-mass-grams', 'Used mass in grams instead of kilograms', /\bforce\b|f\s*=\s*ma|newton|acceleration/i,
      function (q, raw, num) { return num != null && /n\b|newton/i.test(String(q.unit || '')) && /\bg\b|grams?/i.test(String(q.prompt || '')) && num >= 100; },
      'You put the mass in grams into F = ma. The unit of force, the newton, needs mass in kilograms.',
      'Convert grams to kilograms by dividing by 1000 first. Then multiply mass in kg by acceleration in m/s².',
      qObj('What force accelerates 500 g at 2 m/s²?', 1, { tolerance: 0.01, unit: 'N', why: '500 g = 0.5 kg; F = 0.5 × 2 = 1 N.', reteach: 'Convert grams to kilograms before using F = ma.' }),
      '500',
      qObj('What force accelerates 200 g at 3 m/s²?', 0.6, { tolerance: 0.01, unit: 'N', why: '200 g = 0.2 kg; F = 0.2 × 3 = 0.6 N.', reteach: 'Convert grams to kilograms first.' })),
    R('kinetic-energy-no-half', 'Forgot the ½ in kinetic energy', /kinetic energy|e\s*=\s*½|0\.5\s*m\s*v/i,
      function (q, raw, num, ans) { return num != null && ans != null && ans > 0 && Math.abs(num - ans * 2) / ans < 0.05; },
      'You used mv² instead of ½mv². Kinetic energy has a factor of one half.',
      'Use KE = ½ × mass × speed². Square the speed before multiplying by mass and ½.',
      qObj('What is the kinetic energy of 4 kg moving at 3 m/s?', 18, { tolerance: 0.01, unit: 'J', why: 'KE = ½ × 4 × 3² = 18 J.', reteach: 'Use ½mv².' }),
      '36',
      qObj('What is the kinetic energy of 2 kg moving at 4 m/s?', 16, { tolerance: 0.01, unit: 'J', why: 'KE = ½ × 2 × 4² = 16 J.', reteach: 'Use ½mv².' })),
    R('height-cm-not-m', 'Used height in cm', /potential energy|gpe|gravitational|height/i,
      function (q, raw, num, ans) { return num != null && ans != null && ans > 0 && Math.abs(num / ans - 100) < 5 && /cm/i.test(String(q.prompt || '')); },
      'The height is in centimetres. Gravitational potential energy needs height in metres.',
      'Convert cm to m by dividing by 100, then use ΔGPE = m × g × h.',
      qObj('A 2 kg book is lifted 50 cm. What is the gain in GPE? Use g = 10 N/kg.', 10, { tolerance: 0.01, unit: 'J', why: '50 cm = 0.5 m; GPE = 2 × 10 × 0.5 = 10 J.', reteach: 'Convert cm to m first.' }),
      '100',
      qObj('A 1 kg book is lifted 20 cm. What is the gain in GPE? Use g = 10 N/kg.', 2, { tolerance: 0.01, unit: 'J', why: '20 cm = 0.2 m; GPE = 1 × 10 × 0.2 = 2 J.', reteach: 'Convert cm to m first.' })),
    R('speed-multiplied', 'Multiplied distance and time', /speed|distance.*time|time.*distance/i,
      function (q, raw, num, ans) { return num != null && ans != null && ans > 0 && Math.abs(num / ans - (ans * ans)) < 0.01; },
      'You multiplied distance by time. Speed is distance divided by time.',
      'Use speed = distance ÷ time. Check units: metres divided by seconds gives m/s.',
      qObj('A car travels 100 m in 5 s. What is its speed?', 20, { tolerance: 0.01, unit: 'm/s', why: 'speed = distance ÷ time = 100 ÷ 5 = 20 m/s.', reteach: 'Divide distance by time.' }),
      '500',
      qObj('A car travels 60 m in 4 s. What is its speed?', 15, { tolerance: 0.01, unit: 'm/s', why: '60 ÷ 4 = 15 m/s.', reteach: 'Divide distance by time.' })),
    R('parallel-added-as-series', 'Added parallel resistors directly', /parallel|resistance|series|ohm/i,
      function (q, raw, num, ans) { return num != null && ans != null && /parallel/i.test(String(q.prompt || '')) && num > ans && Math.abs(num - (ans * 2)) / ans < 0.15; },
      'You added the resistors as if they were in series. In parallel the total resistance is smaller than the smallest resistor.',
      'For parallel resistors use 1/R = 1/R₁ + 1/R₂, then flip the answer. Do not just add them.',
      qObj('Two 6 Ω resistors are in parallel. What is the total resistance?', 3, { tolerance: 0.01, unit: 'Ω', why: '1/R = 1/6 + 1/6 = 1/3, so R = 3 Ω.', reteach: 'Use reciprocals for parallel resistors.' }),
      '12',
      qObj('Two 4 Ω resistors are in parallel. What is the total resistance?', 2, { tolerance: 0.01, unit: 'Ω', why: '1/R = 1/4 + 1/4 = 1/2, so R = 2 Ω.', reteach: 'Use reciprocals for parallel resistors.' })),
    R('power-minutes-not-seconds', 'Used minutes instead of seconds', /power|energy.*time|kwh|watt/i,
      function (q, raw, num, ans) { return num != null && ans != null && Math.abs(num / ans - 60) < 2 && /min/i.test(String(q.prompt || '')); },
      'You used minutes in the energy equation. Power in watts is energy per second, so time must be in seconds.',
      'Convert minutes to seconds by multiplying by 60, then use energy = power × time.',
      qObj('A 100 W lamp runs for 2 minutes. How much energy is transferred?', 12000, { tolerance: 1, unit: 'J', why: '2 min = 120 s; E = 100 × 120 = 12000 J.', reteach: 'Multiply minutes by 60 to get seconds.' }),
      '200',
      qObj('A 50 W lamp runs for 4 minutes. How much energy is transferred?', 12000, { tolerance: 1, unit: 'J', why: '4 min = 240 s; E = 50 × 240 = 12000 J.', reteach: 'Multiply minutes by 60.' })),
    R('limiting-reagent-wrong', 'Used the excess reagent', /limiting|excess|yield|mole|reagent/i,
      function (q, raw, num, ans) { return num != null && ans != null && ans > 0 && Math.abs(num - ans * 2) / ans < 0.05; },
      'You based the calculation on the reagent in excess. The limiting reagent is used up first and controls the amount of product.',
      'Compare moles ÷ coefficient for each reactant. The smaller value tells you the limiting reagent; use that one.',
      qObj('2 mol A reacts with 1 mol B (A + B → AB). How many moles of AB form?', 1, { tolerance: 0.01, unit: 'mol', why: 'B is limiting: 1 mol B gives 1 mol AB.', reteach: 'Use the limiting reagent B.' }),
      '2',
      qObj('3 mol A reacts with 1 mol B (A + B → AB). How many moles of AB form?', 1, { tolerance: 0.01, unit: 'mol', why: 'B is limiting: 1 mol B gives 1 mol AB.', reteach: 'Use the limiting reagent B.' })),
    R('gradient-inverted', 'Inverted the gradient', /gradient|velocity.?time|distance.?time|slope/i,
      function (q, raw, num, ans) { return num != null && ans != null && ans > 0 && Math.abs(num - (1 / ans)) < 0.01 && Math.abs(num - ans) > 0.01; },
      'You divided the horizontal change by the vertical change. Gradient is rise ÷ run: vertical change ÷ horizontal change.',
      'Pick two points. Subtract the y-values and divide by the difference in x-values: (y₂ − y₁) ÷ (x₂ − x₁).',
      qObj('A line goes through (0, 0) and (2, 6). What is its gradient?', 3, { tolerance: 0.01, why: 'Gradient = 6 ÷ 2 = 3.', reteach: 'Divide the change in y by the change in x.' }),
      '0.333',
      qObj('A line goes through (0, 0) and (4, 8). What is its gradient?', 2, { tolerance: 0.01, why: 'Gradient = 8 ÷ 4 = 2.', reteach: 'Divide the change in y by the change in x.' })),
    R('probability-added-independent', 'Added independent probabilities', /independent|two dice|both|and.*probability|probability.*and/i,
      function (q, raw, num, ans) { return num != null && ans != null && ans < 1 && num > ans && Math.abs(num - ans * 2) < 0.2 && /independent|dice|coin/i.test(String(q.prompt || '')); },
      'You added the probabilities. For independent events, “and” means multiply: P(A and B) = P(A) × P(B).',
      'Multiply the probabilities of independent events. Add only when the events cannot happen together (“or”).',
      qObj('A coin is heads with probability 1/2. What is the probability of two heads in a row?', 0.25, { tolerance: 0.001, why: 'P = 1/2 × 1/2 = 1/4 = 0.25.', reteach: 'Multiply for independent events.' }),
      '0.5',
      qObj('A fair dice shows a 6 with probability 1/6. What is the probability of two 6s in a row?', 1 / 36, { tolerance: 0.002, why: 'P = 1/6 × 1/6 = 1/36.', reteach: 'Multiply for independent events.' })),
    R('probability-complement', 'Forgot the complement', /at least once|not\b.*prob|complement/i,
      function (q, raw, num, ans) { return num != null && ans != null && ans > 0 && ans < 1 && Math.abs(num - (1 - ans)) < 0.02 && /at least once|not/i.test(String(q.prompt || '')); },
      'You gave the probability of the event itself. For “at least once”, use 1 − P(none).',
      'Find the probability that it never happens, then subtract from 1.',
      qObj('A fair coin lands heads with probability 1/2. What is the probability of at least one head in two tosses?', 0.75, { tolerance: 0.01, why: 'P(no heads) = 1/4, so P(at least one) = 1 − 1/4 = 0.75.', reteach: 'Use 1 minus the probability of none.' }),
      '0.25',
      qObj('A die shows a 6 with probability 1/6. Probability of at least one 6 in two rolls?', 11 / 36, { tolerance: 0.01, why: 'P(no 6) = 25/36, so 1 − 25/36 = 11/36.', reteach: 'Use 1 minus the probability of none.' })),
    R('ratio-share-wrong-total', 'Shared in the wrong ratio total', /ratio|share.*in the|divide.*ratio/i,
      function (q, raw, num) { return num != null && /ratio/i.test(String(q.prompt || '')) && /share|divide/i.test(String(q.prompt || '')); },
      'You divided by the wrong number of parts. Add the ratio numbers to find the total number of parts, then divide the amount by that total.',
      'For a ratio a : b, the total parts = a + b. One part = amount ÷ (a + b). Multiply one part by each ratio number.',
      qObj('Share £60 in the ratio 2 : 3. What is the larger share?', 36, { tolerance: 0.01, why: 'Total parts = 5; one part = 60 ÷ 5 = 12; larger share = 12 × 3 = 36.', reteach: 'Add the ratio numbers first.' }),
      '20',
      qObj('Share £80 in the ratio 1 : 3. What is the larger share?', 60, { tolerance: 0.01, why: 'Total parts = 4; one part = 20; larger share = 60.', reteach: 'Add the ratio numbers first.' })),
    R('percentage-change-old-denominator', 'Divided by the new value', /percentage change|percentage increase|percentage profit|percentage error/i,
      function (q, raw, num, ans) { return num != null && ans != null && ans > 0 && Math.abs(num - (ans > 0 ? ans : 0)) > 0.01 && /percentage change/i.test(String(q.prompt || '')); },
      'Percentage change is the change divided by the original (old) value, not the new value.',
      'Use percentage change = (change ÷ original) × 100. The original is the value before the change.',
      qObj('A price rises from £50 to £60. What is the percentage increase?', 20, { tolerance: 0.1, unit: '%', why: 'Change = 10; 10 ÷ 50 × 100 = 20%.', reteach: 'Divide the change by the original value.' }),
      '16.7',
      qObj('A price rises from £40 to £50. What is the percentage increase?', 25, { tolerance: 0.1, unit: '%', why: 'Change = 10; 10 ÷ 40 × 100 = 25%.', reteach: 'Divide the change by the original value.' })),
    R('reverse-percentage-wrong-base', 'Used the new value as the base', /reverse percentage|original price|before.*increase|before.*discount/i,
      function (q, raw, num, ans) { return num != null && ans != null && num !== ans && /reverse|before|original/i.test(String(q.prompt || '')); },
      'After a percentage increase, the new value is not 100%; it is 100% plus the increase. Divide by the multiplier instead.',
      'If a price after 20% increase is £120, the multiplier is 1.2, so the original is 120 ÷ 1.2 = £100.',
      qObj('After a 20% increase a price is £60. What was the original price?', 50, { tolerance: 0.01, unit: '£', why: 'Original × 1.2 = 60, so original = 50.', reteach: 'Divide by 1.2, not by 1.2 after subtracting.' }),
      '48',
      qObj('After a 25% increase a price is £100. What was the original price?', 80, { tolerance: 0.01, unit: '£', why: 'Original × 1.25 = 100, so original = 80.', reteach: 'Divide by 1.25.' })),
    R('loop-off-by-one', 'Off-by-one in a loop', /range\(|for i in|how many times.*loop|iterations|while loop/i,
      function (q, raw, num) { return num != null && /range\(/.test(String(q.prompt || '')) && /loop|iterations|times/i.test(String(q.prompt || '')); },
      'You counted the end value as well. range(a, b) stops before b, so it runs b − a times.',
      'For range(start, stop), the loop runs stop − start times. Check with a tiny example: range(1, 4) gives 1, 2, 3 — three times.',
      qObj('How many times does the loop run? for i in range(1, 5):', 4, { tolerance: 0, unit: 'times', why: 'range(1, 5) gives 1, 2, 3, 4 — four runs.', reteach: 'Count up to one less than the stop value.' }),
      '5',
      qObj('How many times does the loop run? for i in range(0, 6):', 6, { tolerance: 0, unit: 'times', why: 'range(0, 6) gives 0 to 5 — six runs.', reteach: 'Count up to one less than the stop value.' })),
    R('zero-based-index', 'Used 1-based indexing', /index|zero.?based|list.*first|array/i,
      function (q, raw, num) { return num != null && /index/i.test(String(q.prompt || '')) && num === 1; },
      'You counted from 1. In Python and many languages the first list item is at index 0.',
      'The first item is index 0, the second index 1. The index of the nth item is n − 1.',
      qObj('In a Python list, what index holds the first item?', 0, { tolerance: 0, why: 'Python lists start at index 0.', reteach: 'The first item is index 0.' }),
      '1',
      qObj('In a Python list, what index holds the third item?', 2, { tolerance: 0, why: 'The third item is index 2.', reteach: 'Index = position − 1.' })),
    R('binary-place-value', 'Forgot binary place values', /binary|denary|base 2/i,
      function (q, raw, num, ans) { return num != null && ans != null && /binary|base 2/i.test(String(q.prompt || '')) && num !== ans; },
      'Each binary digit is a place value: 128, 64, 32, 16, 8, 4, 2, 1 from left to right. Add only the values where the bit is 1.',
      'Write the powers of two under each bit, then add the ones with a 1.',
      qObj('Convert the binary number 1011 to denary.', 11, { tolerance: 0, why: '8 + 0 + 2 + 1 = 11.', reteach: 'Use place values 8, 4, 2, 1.' }),
      '1011',
      qObj('Convert the binary number 1101 to denary.', 13, { tolerance: 0, why: '8 + 4 + 0 + 1 = 13.', reteach: 'Use place values 8, 4, 2, 1.' })),
    R('hex-base-ten', 'Treated hexadecimal as base 10', /hexadecimal|\bhex\b|base 16/i,
      function (q, raw, num, ans) { return num != null && ans != null && /hex/i.test(String(q.prompt || '')) && num !== ans; },
      'Hexadecimal is base 16, not base 10. Each place is worth 16 times the place to its right.',
      'Use place values 16 and 1. A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.',
      qObj('Convert the hexadecimal number 1A to denary.', 26, { tolerance: 0, why: '1×16 + 10 = 26.', reteach: 'Use place values 16 and 1.' }),
      '110',
      qObj('Convert the hexadecimal number 2B to denary.', 43, { tolerance: 0, why: '2×16 + 11 = 43.', reteach: 'Use place values 16 and 1.' })),
    R('integer-division-decimal', 'Used decimal division instead of integer division', /integer division|\/\/|floor division|whole number.*divide/i,
      function (q, raw, num, ans) { return num != null && ans != null && Math.abs(num - ans) > 0.001 && num < 100; },
      'In Python, // gives the whole-number quotient and throws away the remainder. It does not give a decimal.',
      'Use // for integer division: 7 // 2 is 3. Use / if you want the decimal 3.5.',
      qObj('What is 7 // 2 in Python?', 3, { tolerance: 0, why: '7 // 2 = 3, the whole-number part of 7 ÷ 2.', reteach: 'Floor division gives the whole-number part.' }),
      '3.5',
      qObj('What is 9 // 4 in Python?', 2, { tolerance: 0, why: '9 // 4 = 2.', reteach: 'Floor division gives the whole-number part.' })),
    R('modulo-wrong-remainder', 'Gave the quotient or negative remainder', /\bmod\b|modulo|remainder|% operator/i,
      function (q, raw, num, ans) { return num != null && ans != null && num !== ans && /mod|remainder|%/i.test(String(q.prompt || '')); },
      'The remainder after division is the amount left over, not the quotient. Modulo is always between 0 and the divisor minus 1.',
      'Divide and keep the remainder only: 17 mod 5 = 2 because 17 = 3×5 + 2.',
      qObj('What is 17 mod 5?', 2, { tolerance: 0, why: '17 = 3×5 + 2, so the remainder is 2.', reteach: 'Keep only the remainder.' }),
      '3',
      qObj('What is 23 mod 5?', 3, { tolerance: 0, why: '23 = 4×5 + 3, so the remainder is 3.', reteach: 'Keep only the remainder.' })),
    R('bigint-fixed-width', 'Assumed a fixed-width integer', /big integer|bigint|overflow|arbitrary precision|2\s*\^\s*\d+/i,
      function (q, raw, num, ans) { return num != null && ans != null && num !== ans && /big integer|bigint|overflow/i.test(String(q.prompt || '')); },
      'Python integers have arbitrary precision and do not overflow at 64 bits. Do not wrap around or round; calculate the exact number.',
      'Big integers can grow as large as memory allows. Multiply or add normally and keep every digit.',
      qObj('In Python, how many bits are needed to store 2^100 exactly without overflow?', 101, { tolerance: 0, why: '2^100 needs 101 bits (one more than the exponent).', reteach: '2^n needs n + 1 bits.' }),
      '64',
      qObj('In Python, how many bits are needed to store 2^80 exactly without overflow?', 81, { tolerance: 0, why: '2^80 needs 81 bits.', reteach: '2^n needs n + 1 bits.' })),
    R('complexity-binary-search', 'Said binary search is O(n)', /complexity|big.?o|time complexity|binary search/i,
      function (q, raw, num) { return num != null && /binary search/i.test(String(q.prompt || '')) && num !== undefined && /log/i.test(String(q.prompt || '')) === false && /time complexity|big.?o|order/i.test(String(q.prompt || '')); },
      'Binary search halves the search space each time, so it is O(log n), not O(n). O(n) would be a linear scan.',
      'Each comparison discards half the remaining items, so the number of steps grows with log₂ n.',
      qObj('What is the worst-case time complexity of binary search on a sorted list of n items? Choose 1 for O(log n), 2 for O(n), 3 for O(n^2).', 1, { tolerance: 0, why: 'Binary search halves the list each step, so it is O(log n).', reteach: 'Halving the problem each step gives a log n number of steps.' }),
      '2',
      qObj('What is the worst-case time complexity of binary search? Choose 1 for O(log n), 2 for O(n), 3 for O(n^2).', 1, { tolerance: 0, why: 'Binary search is O(log n).', reteach: 'Halving the problem gives log n steps.' })),
    R('recursion-missing-base', 'Missed the base case', /recursion|base case|factorial|recursive/i,
      function (q, raw, num, ans) { return num != null && ans != null && /factorial|recursion/i.test(String(q.prompt || '')) && num > ans && num !== ans; },
      'A recursive function must reach a base case that stops the calls. Without it, the function calls itself forever.',
      'Write the base case first (for factorial, 0! = 1 and 1! = 1), then the recursive step that shrinks the input.',
      qObj('For a factorial function, what should factorial(0) return?', 1, { tolerance: 0, why: 'The empty product is 1, and 0! = 1 stops the recursion.', reteach: 'The base case for factorial is 1.' }),
      '0',
      qObj('For a factorial function, what should factorial(1) return?', 1, { tolerance: 0, why: '1! = 1 is the base case.', reteach: 'The base case for factorial is 1.' })),
    R('newton-mass-vs-weight', 'Confused mass and weight', /weight|mass|newton|gravitational field/i,
      function (q, raw, num, ans) { return num != null && ans != null && /n\b|newton/i.test(String(q.unit || '')) && /\bkg\b|mass/i.test(String(q.prompt || '')) && Math.abs(num - ans) > 1; },
      'Mass is in kilograms and does not change; weight is a force in newtons. Weight = mass × gravitational field strength.',
      'Multiply mass in kg by g (about 10 N/kg on Earth) to get weight in N.',
      qObj('What is the weight of a 5 kg box on Earth? Use g = 10 N/kg.', 50, { tolerance: 0.1, unit: 'N', why: 'W = m × g = 5 × 10 = 50 N.', reteach: 'Multiply mass by g.' }),
      '5',
      qObj('What is the weight of a 3 kg box on Earth? Use g = 10 N/kg.', 30, { tolerance: 0.1, unit: 'N', why: 'W = m × g = 3 × 10 = 30 N.', reteach: 'Multiply mass by g.' })),
    R('osmosis-direction', 'Reversed osmosis direction', /osmosis|water potential|partially permeable/i,
      function (q, raw, num, ans) { return num != null && ans != null && /osmosis/i.test(String(q.prompt || '')) && num !== ans; },
      'Water moves from higher water potential (dilute) to lower water potential (more concentrated) through a partially permeable membrane.',
      'Compare the two solutions: pure water has the highest water potential. Water moves toward the more concentrated solution.',
      qObj('Osmosis moves water from high to low water potential. Which way: 1 into the cell or 2 out of the cell, if the outside is more concentrated?', 2, { tolerance: 0, why: 'The outside is more concentrated, so water leaves the cell by osmosis.', reteach: 'Water moves toward the more concentrated solution.' }),
      '1',
      qObj('Osmosis moves water from high to low water potential. Which way: 1 into the cell or 2 out of the cell, if the inside is more concentrated?', 1, { tolerance: 0, why: 'Water moves into the more concentrated cell.', reteach: 'Water moves toward the more concentrated solution.' })),
    R('enzyme-active-site', 'Said high temperature changes the active site only temporarily', /enzyme|denature|active site|temperature.*ph/i,
      function (q, raw) { return /enzyme|denature/i.test(String(q.prompt || '')) && /temporar|reversible|active site.*changes shape/i.test(norm(raw)) && !/permanent|irrevers/.test(norm(raw)); },
      'High temperature permanently denatures an enzyme. The active site changes shape and stays changed, so the substrate no longer fits.',
      'Extreme heat breaks bonds holding the enzyme’s shape. The active site is permanently changed; cooling does not restore it.',
      qObj('What happens to an enzyme’s active site above its optimum temperature? Choose 1: it changes shape permanently, 2: it changes briefly then returns.', 1, { tolerance: 0, why: 'High temperature denatures the enzyme, permanently changing the active site.', reteach: 'Denaturation is permanent.' }),
      '2',
      qObj('What happens to an enzyme after it is denatured by heat? Choose 1: active site permanently changed, 2: active site returns on cooling.', 1, { tolerance: 0, why: 'Denaturation is permanent.', reteach: 'Denaturation is permanent.' })),
    R('photosynthesis-limiting', 'Said light always limits photosynthesis', /photosynthesis|limiting factor|light intensity|carbon dioxide/i,
      function (q, raw) { return /photosynthesis|limiting factor/i.test(String(q.prompt || '')) && /light/i.test(norm(raw)) && /temperature|carbon dioxide|co2/i.test(String(q.prompt || '')); },
      'The limiting factor is whichever needed resource is in shortest supply. If carbon dioxide or temperature is low, adding light will not help.',
      'Look at the graph or the conditions: the factor whose increase raises the rate is limiting. At the plateau, something else is limiting.',
      qObj('A plant has plenty of light but low carbon dioxide. Which factor limits photosynthesis? Choose 1: light, 2: carbon dioxide.', 2, { tolerance: 0, why: 'Carbon dioxide is the resource in short supply, so it limits the rate.', reteach: 'The limiting factor is the one in shortest supply.' }),
      '1',
      qObj('A plant has plenty of carbon dioxide and warm temperature but very low light. Which factor limits photosynthesis? Choose 1: light, 2: carbon dioxide.', 1, { tolerance: 0, why: 'Light is in short supply and limits the rate.', reteach: 'The limiting factor is the one in shortest supply.' })),
    R('dna-base-pairing', 'Used the wrong DNA base pair', /base pair|dna|rna|adenine|thymine|cytosine|guanine/i,
      function (q, raw) { const s = norm(raw); return /dna|base pair|adenine|thymine|cytosine|guanine/i.test(String(q.prompt || '')) && /(a.*t|t.*a|c.*g|g.*c)/i.test(s) === false && /(a.*c|a.*g|t.*c|t.*g)/i.test(s); },
      'In DNA, adenine pairs with thymine (A–T) and cytosine pairs with guanine (C–G). In RNA, adenine pairs with uracil (U) instead of thymine.',
      'Use complementary base pairs: A–T and C–G in DNA. A–U in RNA. A purine always pairs with a pyrimidine.',
      qObj('In DNA, which base pairs with adenine? Choose 1: thymine, 2: cytosine, 3: guanine.', 1, { tolerance: 0, why: 'Adenine pairs with thymine in DNA.', reteach: 'Remember A–T and C–G.' }),
      '2',
      qObj('In DNA, which base pairs with cytosine? Choose 1: adenine, 2: guanine, 3: thymine.', 2, { tolerance: 0, why: 'Cytosine pairs with guanine.', reteach: 'Remember A–T and C–G.' })),
    // Round 11: Edexcel IGCSE Mathematics A (4MA1) Higher misconception diagnoses.
    // Rich maths questions carry misconceptionId, so any wrong answer gets this targeted re-teach.
    R('maths-sign-error', 'Lost a minus sign', null, null,
      'A minus sign was lost or applied to only one term. A negative sign outside a bracket multiplies every term inside, and subtracting a negative gives a plus.',
      'Write each term with its sign on its own line before collecting. Check by substituting a simple value into the original and your answer.',
      qObj('Expand -3(x - 4).', '-3x+12', { type: 'typed', accept: ['-3x+12', '-3x + 12'], why: '-3x + 12.', reteach: 'Multiply both terms by -3.' }), '', null),
    R('maths-calculus-power', 'Forgot to lower the power in differentiation', null, null,
      'When differentiating ax^n, multiply by the power and then lower the power by 1: d/dx(ax^n) = anx^(n-1). A common slip is to keep the old power or drop the coefficient.',
      'Say the rule out loud: bring the power down in front, then subtract 1 from the power. Differentiate each term separately and check a constant becomes 0.',
      qObj('Differentiate y = x^3.', '3x^2', { type: 'typed', accept: ['3x^2', '3x²'], why: 'dy/dx = 3x^2.', reteach: 'Bring the 3 down and lower the power to 2.' }), '', null),
    R('maths-sine-cosine-rule', 'Chose the wrong rule or angle', null, null,
      'The sine rule uses a side opposite a known angle in a pair; the cosine rule is for two sides with the included angle, or all three sides. Check which pattern the triangle actually gives you.',
      'Write the triangle facts: SAS or SSS needs the cosine rule; a matching side-angle pair needs the sine rule. For an obtuse angle, use the cosine rule or take the obtuse solution when appropriate.',
      qObj('Which rule finds a side from two sides and the included angle?', 'cosine rule', { type: 'typed', accept: ['cosine rule', 'cosine'], why: 'Two sides and the included angle (SAS) uses the cosine rule.', reteach: 'SAS means cosine rule.' }), '', null),
    R('maths-3d-trig', 'Used a slant length instead of the perpendicular height', null, null,
      'In 3D trigonometry, the angle between a line and a plane uses the perpendicular projection on the plane. Using a slant edge or slant height introduces the wrong triangle.',
      'Draw the right-angled triangle inside the solid. Identify the perpendicular height, the projection on the base and the line itself. For a cuboid, space diagonal squared = l^2 + w^2 + h^2.',
      qObj('What is the space diagonal of a 1 cm cube?', 'sqrt3', { type: 'typed', accept: ['sqrt3', '√3', 'sqrt(3)'], why: '√(1² + 1² + 1²) = √3 cm.', reteach: 'Use l² + w² + h² then square root.' }), '', null),
    R('maths-vector-direction', 'Reversed a vector direction or missed a scale factor', null, null,
      'Reversing a vector changes its sign: vec(BA) = -vec(AB). Multiplying a vector scales both components, so k(a, b) = (ka, kb). Check the direction from start to finish.',
      'Read the route letter by letter. Going against an arrow makes that vector negative. Multiply a column vector by a scalar by multiplying top and bottom by the same number.',
      qObj('What is vec(BA) in terms of vec(AB)?', '-AB', { type: 'typed', accept: ['-AB', '-\\vec{AB}'], why: 'Reversing the direction gives the negative vector.', reteach: 'Reverse the direction, change the sign.' }), '', null),
    R('maths-circle-theorem', 'Used the wrong circle theorem', null, null,
      'Circle theorem questions depend on identifying the exact configuration: angle at centre is twice the angle at the circumference, angles in the same segment are equal, opposite angles in a cyclic quadrilateral sum to 180°, or the alternate segment theorem.',
      'Mark the centre and the chord or tangent on the diagram. Name the theorem that fits the two angles you are relating, and give its reason in one short sentence before calculating.',
      qObj('What is the angle at the centre if the angle at the circumference on the same arc is 35°?', '70', { tolerance: 0.01, why: 'The angle at the centre is twice the angle at the circumference: 70°.', reteach: 'Double the circumference angle.' }), '', null),
    R('maths-tree-branch', 'Added instead of multiplying along a tree branch', null, null,
      'Along a branch, probabilities multiply: P(A then B) = P(A) × P(B given A). Add probabilities only across different branches that represent separate outcomes.',
      'Follow the path from left to right and multiply the probabilities on each branch. When the second draw is without replacement, reduce the denominator and the numerator for the item removed.',
      qObj('A bag has 2 red and 3 blue counters. What is P(red then red) without replacement?', '0.1', { tolerance: 0.001, display: '1/10', why: '2/5 × 1/4 = 2/20 = 1/10.', reteach: 'Multiply along the branch and reduce after the first draw.' }), '', null),
    R('maths-simultaneous-substitute', 'Did not substitute back to find both variables', null, null,
      'A simultaneous equation needs both variables in each solution pair. After finding one variable, substitute each value back into the linear equation to find the matching value of the other variable.',
      'Always finish with pairs (x, y). Substitute every solution for x back into the linear equation, then check the pair in the quadratic equation.',
      qObj('If y = x + 1 and x = 2, what is y?', '3', { tolerance: 0, why: 'y = 2 + 1 = 3.', reteach: 'Substitute x back into the linear equation.' }), '', null),
    R('maths-completing-square', 'Halved the coefficient incorrectly or lost the sign', null, null,
      'To complete the square on x^2 + bx, write (x + b/2)^2 - (b/2)^2 + c. Halve b including its sign, then subtract the square of that half so the expression stays equal.',
      'Write (x + b/2)^2 first, expand it mentally to check the x coefficient, then subtract (b/2)^2 and add the original constant.',
      qObj('Write x^2 + 6x in completed square form (x + a)^2 - b. What is a?', '3', { tolerance: 0, why: 'Half of 6 is 3, so a = 3.', reteach: 'Halve the coefficient of x.' }), '', null),
    R('maths-function-inverse', 'Confused the inverse with the reciprocal or reversed the order', null, null,
      'f^{-1}(x) undoes f, so swap x and y in y = f(x) and rearrange for y. It is not 1/f(x). For composite functions, work from the inside out.',
      'For an inverse: replace f(x) by y, swap x and y, rearrange to make y the subject, then write f^{-1}(x). Check by feeding a value through f and then through f^{-1}.',
      qObj('If f(x) = 2x + 1, what is f^{-1}(x)?', '(x-1)/2', { type: 'typed', accept: ['(x-1)/2', 'x/2-1/2', '(x - 1)/2'], why: 'Swap x and y: x = 2y + 1, so y = (x - 1)/2.', reteach: 'Swap x and y, then rearrange.' }), '', null),
    R('maths-quadratic-solve', 'Lost a solution or did not rearrange to zero', null, null,
      'A quadratic equation must equal zero before factorising or using the formula. A quadratic can have two solutions, so do not drop a negative root.',
      'Rearrange every term to one side with 0 on the other. Factorise or substitute into x = (-b ± sqrt(b^2 - 4ac))/(2a), and keep both signs.',
      qObj('Solve x^2 - 5x + 6 = 0.', 'x=2 or x=3', { type: 'typed', accept: ['x=2 or x=3', 'x=2,x=3', '2,3', 'x = 2 or x = 3'], why: '(x - 2)(x - 3) = 0 gives x = 2 or x = 3.', reteach: 'Factorise to (x - 2)(x - 3) = 0.' }), '', null),
    R('maths-mixed-problem', 'Did not identify the second tool needed for a mixed problem', null, null,
      'Mixed problems often need two steps from different topics. Identify what each part asks for: for example a quadratic to form an equation, then similarity or a gradient to interpret the answer.',
      'Highlight the unknown and list the mathematical tools that connect the given information. Solve one stage, then use that result in the next stage rather than starting again.',
      qObj('A rectangle has area 12 and length 4. What is its width?', '3', { tolerance: 0, why: 'width = area ÷ length = 12 ÷ 4 = 3.', reteach: 'Use the area formula and divide.' }), '', null),
    R('maths-probability-scale', 'Used a probability outside the 0 to 1 scale or forgot the complement', null, null,
      'Probabilities lie between 0 and 1. The complement rule gives P(not A) = 1 - P(A), and all probabilities in a sample space must add to 1.',
      'Check the answer is between 0 and 1. For “at least once”, find 1 minus the probability of “never”.',
      qObj('If P(rain) = 0.3, what is P(no rain)?', '0.7', { tolerance: 0.001, why: '1 - 0.3 = 0.7.', reteach: 'Use 1 minus the probability.' }), '', null)
  ];


  /* ---------- Round 12: AQA GCSE Computer Science 8525 misconceptions ---------- */
  function csR(id, label, diagnosis, mini, answer, wrong, why) {
    return R(id, label, null, null, diagnosis, mini, qObj(mini, answer, { tolerance: 0, why: why, reteach: mini }), wrong, null);
  }
  MISCONCEPTIONS.push(
    csR('cs-trace-loop', 'Misread the loop bounds or update step', 'You misread how many times the loop runs or how the counter changes. Trace each iteration one line at a time in a table.', 'A loop runs from 1 to 4 inclusive. How many times does it run?', 4, '3', 'Counting 1, 2, 3, 4 gives 4 iterations.'),
    csR('cs-off-by-one', 'Off-by-one error in indexing or counting', 'You are one out. Check whether counting starts at 0 or 1 and whether the last value is included.', 'A list has 5 items indexed from 0. What is the index of the last item?', 4, '5', 'Indices 0, 1, 2, 3, 4 end at 4.'),
    csR('cs-binary-place', 'Used the wrong binary place value', 'You used the wrong place value. Binary places double from 1 on the right: 1, 2, 4, 8, 16, 32, 64, 128.', 'What is binary 0000 0100 in decimal?', 4, '8', 'The 1 is in the 4 column.'),
    csR('cs-hex-convert', 'Mixed up hexadecimal nibbles or place values', 'Check the hex place values and letter values: A=10 to F=15, and each hex digit is worth 4 bits.', 'What is decimal 10 in hexadecimal?', 'A', 'G', '10 is A in hexadecimal because A=10.'),
    csR('cs-binary-add', 'Forgot a carry in binary addition', 'You forgot a carry. In binary 1 + 1 = 10, so write 0 and carry 1 to the next column.', 'What is binary 1 + 1?', '10', '2', 'In binary, 1 + 1 gives 0 carry 1, written 10.'),
    csR('cs-file-size', 'Forgot to divide bits by 8 or used the wrong unit', 'Check the units. There are 8 bits in a byte and 1,000 bytes in a kB.', 'How many bytes are in 64 bits?', 8, '64', '64 / 8 = 8 bytes.'),
    csR('cs-boolean-logic', 'Used the wrong logic gate or operator', 'Check each gate rule: AND needs all inputs 1, OR needs at least one 1, NOT reverses, XOR needs different inputs.', 'What is 1 AND 0?', 0, '1', 'AND outputs 1 only when both inputs are 1.'),
    csR('cs-operator-order', 'Used the wrong order or integer division rule', 'Check operator precedence and integer division. Brackets first, then multiplication/division, then addition/subtraction; integer division discards the remainder.', 'What is 17 mod 5?', 2, '3', '17 = 3 × 5 + 2, so the remainder is 2.'),
    csR('cs-sql-where', 'Missed or miswrote the WHERE condition', 'Check the WHERE clause. It must name the exact field, operator and value, with text in single quotes.', 'Which SQL keyword filters rows?', 'WHERE', 'FROM', 'WHERE filters rows using a condition.'),
    csR('cs-translator', 'Confused compilers, interpreters and assemblers', 'A compiler translates the whole program to machine code; an interpreter translates and runs line by line; an assembler translates assembly to machine code.', 'Which translator converts assembly language to machine code?', 'assembler', 'compiler', 'An assembler translates assembly mnemonics into machine code.'),
    csR('cs-storage-role', 'Confused volatile and non-volatile memory roles', 'RAM is volatile working memory; ROM is non-volatile and stores the boot program; cache is fast memory close to the CPU.', 'Which is volatile: RAM or ROM?', 'RAM', 'ROM', 'RAM loses its contents when power is off, so it is volatile.'),
    csR('cs-security-threat', 'Confused the cyber security threat or protection', 'Match the threat to its definition and choose the control that directly addresses it: encryption for interception, firewall for unwanted traffic, training for social engineering.', 'What is phishing?', 'fake emails;phishing', 'a firewall', 'Phishing is a social engineering attack using fake messages to steal information.'),
    csR('cs-network-layer', 'Placed a protocol in the wrong TCP/IP layer', 'Check the layer: application for HTTP/HTTPS/IMAP, transport for TCP/UDP, internet for IP, link for Ethernet/Wi-Fi/MAC.', 'Which TCP/IP layer contains IP?', 'internet', 'transport', 'IP addressing and routing are in the internet layer.'),
    csR('cs-compression', 'Counted bits wrongly or used fixed-length codes', 'Check the code lengths. Huffman total bits = sum of frequency × code length; lossless compression must allow exact recovery.', 'With codes A=0 and B=11, how many bits is ABA?', 4, '3', 'A is 1 bit, B is 2 bits, A is 1 bit: 1 + 2 + 1 = 4 bits.'),
    csR('cs-subroutine', 'Confused parameters with return values or local scope', 'Parameters pass values into a subroutine; a return value sends a result back; local variables exist only inside the subroutine.', 'What sends a result back from a function to the calling code?', 'return value', 'parameter', 'A return value sends the result back to the caller.'),
    csR('cs-test-data', 'Chose the wrong test data category', 'Normal data should be accepted, boundary data tests the edges of valid ranges, erroneous data should be rejected, and extreme data tests very large values.', 'Which test data is exactly at the edge of an allowed range?', 'boundary', 'normal', 'Boundary data sits exactly at the edge of the valid range.')
  );

  function dtR(id, label, diagnosis, mini, answer, wrong, why) {
    return R(id, label, null, null, diagnosis, mini, qObj(mini, answer, { tolerance: 0, why: why, reteach: mini }), wrong, null);
  }
  MISCONCEPTIONS.push(
    dtR('dt-six-rs', 'Confused the 6 Rs or sustainability idea', 'Check the 6 Rs: Rethink, Refuse, Reduce, Reuse, Recycle and Repair. Match the action in the question to the correct R.', 'Which R means using a part again instead of discarding it?', 'reuse', 'recycle', 'Reuse means using the item again; recycling breaks it down into new material.'),
    dtR('dt-forces', 'Confused tension, compression, shear or torsion', 'Tension pulls apart, compression squeezes, shear slides layers, torsion twists and bending combines tension and compression.', 'Which force twists a drive shaft?', 'torsion', 'tension', 'Torsion is a twisting force on a shaft or material.'),
    dtR('dt-energy-store', 'Confused an energy source with energy storage', 'A source generates energy (solar, wind, coal); storage holds energy for later (battery, capacitor, pumped hydro).', 'Which of these stores energy for later use?', 'battery', 'solar panel', 'A battery stores chemical energy and releases it as electrical energy.'),
    dtR('dt-smart-materials', 'Confused a smart material with a modern material', 'Smart materials change a property in response to a stimulus; modern materials such as carbon fibre are engineered for fixed properties.', 'Which material changes colour when heated?', 'thermochromic', 'carbon fibre', 'Thermochromic material changes colour in response to temperature.'),
    dtR('dt-systems', 'Confused inputs, processes, outputs or open/closed loop', 'Inputs sense or receive, the process decides or transforms, outputs act. Closed loop uses feedback; open loop does not.', 'In a robot, what is an ultrasonic sensor?', 'input', 'output', 'A sensor supplies information to the controller, so it is an input.'),
    dtR('dt-gears', 'Confused gear direction, ratio or mechanical advantage', 'Gear ratio = driven teeth / driver teeth. A larger driven gear turns slower with more torque, and external meshed gears reverse direction.', 'A 12-tooth gear drives a 36-tooth gear. What is the gear ratio?', 3, '0.33', 'Ratio = driven / driver = 36 / 12 = 3.'),
    dtR('dt-scales', 'Confused one-off, batch, mass or continuous production', 'One-off makes one unique item, batch makes a finite set, mass makes large numbers on a line, continuous runs non-stop.', 'A class set of 24 identical robot kits is made by which method?', 'batch production', 'one-off production', 'A finite set of identical items made with shared set-up is batch production.'),
    dtR('dt-design-data', 'Confused primary data with secondary data', 'Primary data is collected first-hand for this project; secondary data already exists and was collected by someone else.', 'A student interviews the PE teacher about ball collection. What type of data is this?', 'primary data', 'secondary data', 'First-hand research collected for this project is primary data.'),
    dtR('dt-tolerances', 'Confused tolerance, accuracy or precision', 'Tolerance is the acceptable range around a nominal size; accuracy is closeness to target; precision is repeatability and resolution.', 'A dimension is 20 +/- 0.5 mm. What is the lowest acceptable size?', 19.5, '20.5', 'Lowest size = 20 - 0.5 = 19.5 mm.'),
    dtR('dt-nea', 'Confused iterative testing with final evaluation', 'Iterative testing improves the design in cycles during development; final evaluation judges the finished prototype against the specification with evidence.', 'What is the main purpose of testing a prototype during development?', 'to improve the design', 'to decorate the portfolio', 'Prototype testing gives evidence to change and improve the design.')
  );

  function inferMisconceptions(q) {
    const out = [];
    const prompt = String(q && q.prompt || '');
    if (!prompt) return out;
    MISCONCEPTIONS.forEach(function (r) {
      if (r.re && r.re.test(prompt)) out.push(r.id);
    });
    return Array.from(new Set(out));
  }
  function ruleById(id) { return MISCONCEPTIONS.find(function (r) { return r.id === id; }) || null; }
  function rulePayload(r, q) {
    let similar = null;
    if (typeof r.similar === 'function') { try { similar = r.similar(q); } catch (e) { similar = null; } }
    else if (r.similar) similar = r.similar;
    return { id: r.id, label: r.label, diagnosis: r.diagnosis, mini: r.mini, similar: similar || null };
  }
  function diagnose(q, raw, marked) {
    if (!q || q.type === 'written') return null;
    const num = q.type === 'numeric' ? parseNum(raw) : null;
    const typedRaw = norm(raw);
    const choiceIdx = q.type === 'choice' ? Number(String(raw).trim()) : null;
    const ids = Array.isArray(q.misconceptions) ? q.misconceptions : (q.misconception ? [q.misconception] : []);
    const candidates = [];
    ids.forEach(function (id) { const r = typeof id === 'string' ? ruleById(id) : id; if (r && r.id) candidates.push(r); });
    MISCONCEPTIONS.forEach(function (r) { if (candidates.indexOf(r) < 0 && r.re && r.re.test(String(q.prompt || ''))) candidates.push(r); });
    for (let i = 0; i < candidates.length; i++) {
      const r = candidates[i];
      let hit = false;
      try {
        if (r.id === 'binary-place-value' || r.id === 'hex-base-ten') hit = r.test ? r.test(q, raw, num, q.answer) : false;
        else if (q.type === 'numeric') hit = !!r.test && r.test(q, raw, num, q.answer);
        else if (q.type === 'typed') {
          if (r.id === 'negative-sign-expand' || r.id === 'inequality-not-flipped' || r.id === 'dna-base-pairing' || r.id === 'enzyme-active-site' || r.id === 'photosynthesis-limiting') hit = r.test ? r.test(q, raw, num, q.answer) : false;
          else hit = false;
        } else if (q.type === 'choice') {
          if (r.id === 'recursion-missing-base' || r.id === 'newton-mass-vs-weight' || r.id === 'osmosis-direction' || r.id === 'dna-base-pairing') hit = r.test ? r.test(q, raw, choiceIdx == null ? raw : (q.options && q.options[choiceIdx] != null ? q.options[choiceIdx] : raw), choiceIdx, q.answer) : false;
        }
      } catch (e) { hit = false; }
      if (hit) return rulePayload(r, q);
    }
    if (q.misconceptionId) { const r = ruleById(q.misconceptionId); if (r) return rulePayload(r, q); }
    return null;
  }
  function ruleForWrongAnswer(q, wrong) {
    // Explicit helper used by generators and tests when they know the misconception.
    if (typeof wrong === 'function') {
      for (const r of MISCONCEPTIONS) { try { if (r.test && r.test(q, '', null, q.answer)) return rulePayload(r, q); } catch (e) {} }
    }
    return null;
  }

  return {
    styleLabels: styleLabels, buildStyles: buildStyles, svgFor: svgFor, workedLines: workedLines, buildFaded: buildFaded, checkFaded: checkFaded,
    checkTeachBack: checkTeachBack, teachBackPoints: teachBackPoints, extractFinalValue: extractFinalValue,
    MISCONCEPTIONS: MISCONCEPTIONS, inferMisconceptions: inferMisconceptions, diagnose: diagnose, ruleById: ruleById, ruleForWrongAnswer: ruleForWrongAnswer
  };
});
