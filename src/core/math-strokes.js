/*
 * OnTask pen-stroke maths reader (Round 19).
 * Reads the actual pen points from the whiteboard canvas. This is not a
 * computer-font OCR pass: it uses the shape of real pointer strokes.
 * It reads digits, decimal points, + - = / ^ ( ) < > x, pi, square root
 * and writes back a plain maths answer such as 7.5 or 6 - 3√3.
 * If a mark is not clear, it says it is unsure and returns no guessed answer.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OnTaskMathStrokes = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function line(x1, y1, x2, y2, n) {
    const out = [];
    const steps = n || 10;
    for (let i = 0; i <= steps; i++) out.push([x1 + (x2 - x1) * i / steps, y1 + (y2 - y1) * i / steps]);
    return out;
  }
  function poly() {
    const pts = Array.prototype.slice.call(arguments);
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) { out.push([pts[i][0], pts[i][1]]); continue; }
      const seg = line(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], 8);
      for (let j = 1; j < seg.length; j++) out.push(seg[j]);
    }
    return out;
  }
  function ell(cx, cy, rx, ry, a0, a1, steps) {
    const start = a0 == null ? -90 : a0, end = a1 == null ? 270 : a1;
    const n = steps || 26;
    const out = [];
    for (let i = 0; i <= n; i++) {
      const a = (start + (end - start) * i / n) * Math.PI / 180;
      out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
    }
    return out;
  }

  const TEMPLATES = {
    '0': [[ell(.5, .5, .34, .48, -90, 270)]],
    '1': [
      [line(.45, .04, .45, .97)],
      [line(.24, .18, .5, .04), line(.5, .04, .5, .98)],
      [poly([.13, .25], [.28, .07], [.28, .98]), line(.12, .98, .42, .98)]
    ],
    '2': [
      [poly([.12, .22], [.22, .08], [.44, .02], [.68, .07], [.8, .22], [.76, .38], [.58, .54], [.18, .96], [.9, .96])],
      [ell(.46, .24, .34, .22, 175, 395), line(.78, .34, .18, .96), line(.18, .96, .9, .96)]
    ],
    '3': [[
      poly([.16, .12], [.42, .03], [.7, .1], [.8, .26], [.72, .42], [.48, .5]),
      poly([.48, .5], [.78, .58], [.86, .76], [.72, .92], [.46, .98], [.15, .9])
    ]],
    '4': [
      [poly([.68, .04], [.12, .66], [.92, .66]), line(.7, .04, .7, .98)],
      [poly([.68, .04], [.12, .66], [.92, .66]), line(.7, .04, .7, .98), line(.25, .66, .92, .66)]
    ],
    '5': [[
      poly([.82, .05], [.22, .05], [.2, .44]),
      poly([.2, .44], [.46, .38], [.72, .48], [.84, .68], [.76, .88], [.5, .98], [.18, .92])
    ]],
    '6': [[poly([.78, .06], [.5, .04], [.26, .18], [.14, .48], [.16, .78], [.36, .96], [.62, .96], [.82, .8], [.82, .58], [.64, .44], [.36, .46], [.18, .62])]],
    '7': [
      [poly([.12, .06], [.88, .06], [.44, .98])],
      [poly([.12, .06], [.88, .06], [.44, .98]), line(.3, .58, .66, .58)]
    ],
    '8': [
      [ell(.5, .25, .27, .22, -90, 270), ell(.5, .74, .33, .25, -90, 270)],
      [ell(.5, .25, .27, .22, 0, 360), ell(.5, .74, .33, .25, 0, 360)]
    ],
    '9': [
      [poly([.22, .92], [.5, .98], [.74, .84], [.86, .56], [.84, .28], [.66, .08], [.4, .06], [.2, .2], [.2, .4], [.38, .52], [.64, .5], [.82, .34])],
      [ell(.28, .34, .19, .24, 0, 360), poly([.47, .34], [.42, .8], [.22, 1.02], [.08, .94])]
    ],
    '-': [[line(.08, .5, .92, .5)]],
    '=': [[line(.08, .36, .92, .36), line(.08, .64, .92, .64)]],
    '+': [[line(.08, .5, .92, .5), line(.5, .12, .5, .88)]],
    '/': [[line(.76, .04, .24, .96)]],
    'x': [[line(.14, .16, .86, .84), line(.86, .16, .14, .84)]],
    '^': [[poly([.14, .72], [.5, .28], [.86, .72])]],
    '√': [
      [poly([.02, .55], [.18, .82], [.95, .06])],
      [poly([.02, .62], [.16, .88], [.52, .06], [.98, .06])]
    ],
    '(': [
      [poly([.72, .02], [.46, .2], [.3, .5], [.46, .8], [.72, .98])],
      [poly([.95, .02], [.1, .25], [.02, .62], [.88, 1.0])]
    ],
    ')': [
      [poly([.28, .02], [.54, .2], [.7, .5], [.54, .8], [.28, .98])],
      [poly([.05, .02], [.9, .25], [.98, .62], [.12, 1.0])]
    ],
    '<': [[poly([.82, .15], [.18, .5], [.82, .85])]],
    '>': [[poly([.18, .15], [.82, .5], [.18, .85])]],
    'π': [[line(.12, .22, .88, .22), line(.32, .22, .28, .95), line(.7, .22, .72, .95)]],
    'y': [[poly([.15, .25], [.5, .92]), poly([.85, .25], [.42, .95], [.28, 1.02])]],
    'a': [[ell(.5, .72, .25, .26), line(.75, .46, .75, .98)]],
    'n': [[line(.15, .45, .15, .98), poly([.15, .62], [.3, .48], [.5, .46], [.7, .56], [.78, .72], [.78, .98])]]
  };

  const SYMBOLS = Object.keys(TEMPLATES);
  const PREPARED = {};
  function bboxOf(strokes) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    (strokes || []).forEach(function (st) {
      (st || []).forEach(function (p) {
        if (!p || p.length < 2 || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) return;
        if (p[0] < minX) minX = p[0]; if (p[0] > maxX) maxX = p[0];
        if (p[1] < minY) minY = p[1]; if (p[1] > maxY) maxY = p[1];
      });
    });
    if (!Number.isFinite(minX)) return { x: 0, y: 0, w: 0, h: 0 };
    return { x: minX, y: minY, w: Math.max(0.0001, maxX - minX), h: Math.max(0.0001, maxY - minY) };
  }
  function resample(points, count) {
    if (!points.length) return [];
    if (points.length === 1) { const out = []; for (let i = 0; i < count; i++) out.push(points[0].slice()); return out; }
    const dist = [0];
    for (let i = 1; i < points.length; i++) dist.push(dist[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
    const total = dist[dist.length - 1];
    if (total <= 1e-9) { const out = []; for (let i = 0; i < count; i++) out.push(points[0].slice()); return out; }
    const step = total / (count - 1);
    const out = [];
    let j = 0;
    for (let i = 0; i < count; i++) {
      const target = i === count - 1 ? total : i * step;
      while (j < points.length - 2 && dist[j + 1] < target) j++;
      const seg = dist[j + 1] - dist[j];
      const t = seg <= 1e-9 ? 0 : (target - dist[j]) / seg;
      out.push([points[j][0] + (points[j + 1][0] - points[j][0]) * t, points[j][1] + (points[j + 1][1] - points[j][1]) * t]);
    }
    return out;
  }
  function flattenNormalise(strokes, reverse) {
    const all = [];
    let list = strokes || [];
    if (reverse) list = list.slice().reverse().map(function (st) { return st.slice().reverse(); });
    const bb = bboxOf(list);
    const sx = bb.w || 1, sy = bb.h || 1;
    const cx = bb.x + bb.w / 2, cy = bb.y + bb.h / 2;
    list.forEach(function (st) {
      st.forEach(function (p) {
        // Normalise each axis to the unit box. This keeps a narrow handwritten
        // 7, 1 or 0 aligned with the same shape at any size or aspect.
        all.push([0.5 + (p[0] - cx) / sx, 0.5 + (p[1] - cy) / sy]);
      });
    });
    return { points: resample(all, 36), box: bb };
  }
  function rotate(points, deg) {
    if (!deg) return points;
    const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    return points.map(function (p) {
      const dx = p[0] - .5, dy = p[1] - .5;
      return [.5 + dx * c - dy * s, .5 + dx * s + dy * c];
    });
  }
  function pathDistance(a, b) {
    let sum = 0;
    for (let i = 0; i < a.length; i++) {
      const dx = a[i][0] - b[i][0], dy = a[i][1] - b[i][1];
      sum += dx * dx + dy * dy;
    }
    return Math.sqrt(sum / a.length);
  }
  // Closed loops can start at any point on the loop (top, right, bottom ...).
  function cyclicDistance(a, b) {
    let best = Infinity;
    const n = a.length;
    for (let shift = 0; shift < n; shift++) {
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const dx = a[i][0] - b[(i + shift) % n][0], dy = a[i][1] - b[(i + shift) % n][1];
        sum += dx * dx + dy * dy;
      }
      if (sum < best) best = sum;
    }
    return Math.sqrt(best / n);
  }
  const CYCLIC = { '0': true, '8': true, '6': true, '9': true, 'a': true };
  function prepareTemplates() {
    SYMBOLS.forEach(function (sym) {
      PREPARED[sym] = [];
      (TEMPLATES[sym] || []).forEach(function (strokes) {
        const norm = flattenNormalise(strokes, false);
        const rev = flattenNormalise(strokes, true);
        PREPARED[sym].push({ strokes: strokes.length, norm: norm.points, rev: rev.points });
      });
    });
  }
  prepareTemplates();

  /* Try every stroke order and direction; return the best score for a symbol. */
  function matchSymbol(strokes, sym) {
    const list = strokes.slice(0, 4);
    let best = Infinity;
    function perms(arr) {
      if (arr.length <= 1) return [arr];
      const out = [];
      arr.forEach(function (x, i) {
        const rest = arr.slice(0, i).concat(arr.slice(i + 1));
        perms(rest).forEach(function (p) { out.push([x].concat(p)); });
      });
      return out;
    }
    const orders = list.length <= 3 ? perms(list) : [list];
    const dirs = [];
    for (let mask = 0; mask < (1 << list.length); mask++) dirs.push(mask);
    const templates = PREPARED[sym] || [];
    for (let oi = 0; oi < orders.length; oi++) {
      for (let di = 0; di < dirs.length; di++) {
        const ordered = orders[oi].map(function (st, i) { return (dirs[di] & (1 << i)) ? st.slice().reverse() : st; });
        const norm = flattenNormalise(ordered, false);
        for (let ti = 0; ti < templates.length; ti++) {
          const t = templates[ti];
          const countPenalty = Math.abs(list.length - t.strokes) * 0.035;
          for (let ang = -12; ang <= 12; ang += 6) {
            const pts = ang ? rotate(norm.points, ang) : norm.points;
            const d1 = CYCLIC[sym] ? cyclicDistance(pts, t.norm) : pathDistance(pts, t.norm);
            const d2 = CYCLIC[sym] ? cyclicDistance(pts, t.rev) : pathDistance(pts, t.rev);
            const d = Math.min(d1, d2) + countPenalty;
            if (d < best) best = d;
          }
        }
      }
    }
    return best;
  }

  function straightness(st) {
    if (!st || st.length < 2) return 1;
    let len = 0;
    for (let i = 1; i < st.length; i++) len += Math.hypot(st[i][0] - st[i - 1][0], st[i][1] - st[i - 1][1]);
    const bb = bboxOf([st]);
    const diag = Math.hypot(bb.w, bb.h) || 1;
    return len / diag;
  }
  function isMostlyHorizontal(strokes) {
    let ok = true;
    strokes.forEach(function (st) {
      const bb = bboxOf([st]);
      if (bb.w < 1.8 * bb.h || bb.w < 2) ok = false;
    });
    return ok;
  }
  function isMostlyVertical(strokes) {
    let ok = true;
    strokes.forEach(function (st) {
      const bb = bboxOf([st]);
      if (bb.h < 1.8 * bb.w || bb.h < 2) ok = false;
    });
    return ok;
  }

  function segmentStrokes(strokes) {
    const items = [];
    (strokes || []).forEach(function (s) {
      if (!s || !Array.isArray(s.pts)) return;
      if (s.tool && s.tool !== 'pen') return;
      const pts = s.pts.filter(function (p) { return Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]); });
      if (!pts.length) return;
      items.push({ pts: pts, bb: bboxOf([pts]), idx: items.length });
    });
    // Base glyph height from strokes, ignoring tiny dots.
    const hs = items.map(function (it) { return it.bb.h; }).filter(function (h) { return h > 3; }).sort(function (a, b) { return a - b; });
    const medH = hs.length ? hs[Math.floor(hs.length / 2)] : 20;
    const parent = items.map(function (_, i) { return i; });
    function find(i) { while (parent[i] !== i) { parent[i] = parent[parent[i]]; i = parent[i]; } return i; }
    function union(a, b) { const ra = find(a), rb = find(b); if (ra !== rb) parent[rb] = ra; }
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i].bb, b = items[j].bb;
        const overlapX = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x));
        const overlapY = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
        const minW = Math.max(1, Math.min(a.w, b.w)), minH = Math.max(1, Math.min(a.h, b.h));
        const smallA = a.w <= 5 && a.h <= 5, smallB = b.w <= 5 && b.h <= 5;
        // Two stacked horizontal strokes: '=' or a crossed bar.
        if (isMostlyHorizontal([items[i].pts]) && isMostlyHorizontal([items[j].pts]) &&
            overlapX > 0.6 * Math.max(a.w, b.w) && Math.abs(a.y - b.y) < Math.max(6, 0.7 * medH)) { union(i, j); continue; }
        // Dot above a stem: i, j, ! or a superscript loop.
        if ((smallA || smallB) && overlapX > 0.2 * Math.max(a.w, b.w) && (overlapY > 0 || Math.abs((a.y + a.h) - b.y) < 0.35 * medH || Math.abs((b.y + b.h) - a.y) < 0.35 * medH)) { union(i, j); continue; }
        // A thin vertical stem (4, +, 1) inside a wider shape's x-range.
        const aCx = a.x + a.w / 2, aCy = a.y + a.h / 2;
        const bCx = b.x + b.w / 2, bCy = b.y + b.h / 2;
        function thinIn(thin, other) {
          if (thin.w <= thin.h) {
            // vertical stem crosses or lies inside the other shape
            return bCx >= 0 && (thin.x + thin.w / 2) >= other.x - 0.15 * other.w &&
              (thin.x + thin.w / 2) <= other.x + 1.15 * other.w &&
              (other.y + other.h / 2) >= thin.y - 0.15 * thin.h &&
              (other.y + other.h / 2) <= thin.y + 1.15 * thin.h;
          }
          // horizontal bar crosses or lies inside the other shape
          return (other.x + other.w / 2) >= thin.x - 0.15 * thin.w &&
            (other.x + other.w / 2) <= thin.x + 1.15 * thin.w &&
            (thin.y + thin.h / 2) >= other.y - 0.15 * other.h &&
            (thin.y + thin.h / 2) <= other.y + 1.15 * other.h;
        }
        if (a.w < 0.16 * medH && thinIn(a, b)) { union(i, j); continue; }
        if (b.w < 0.16 * medH && thinIn(b, a)) { union(i, j); continue; }
        if (overlapX > 0.42 * minW && (overlapY > 0.12 * minH || Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > -0.25 * medH)) union(i, j);
      }
    }
    const groups = {};
    items.forEach(function (it, i) {
      const r = find(i);
      if (!groups[r]) groups[r] = [];
      groups[r].push(it.pts);
    });
    return Object.keys(groups).map(function (k) { return groups[k]; }).map(function (g) {
      const bb = bboxOf(g); return { strokes: g, bb: bb };
    }).filter(function (g) { return g.bb.w > 0.2 || g.bb.h > 0.2; }).sort(function (a, b) { return a.bb.x - b.bb.x; });
  }

  function classifyGroup(group, medH) {
    const strokes = group.strokes, bb = group.bb;
    // A very small mark is a decimal point (or a stray dot).
    if (bb.w <= Math.max(5, 0.12 * medH) && bb.h <= Math.max(5, 0.12 * medH)) return { sym: '.', conf: 0.95 };
    if (strokes.length === 1 && isMostlyHorizontal(strokes)) {
      const slope = Math.abs(strokes[0][strokes[0].length - 1][1] - strokes[0][0][1]) / Math.max(1, bb.w);
      if (slope < 0.25 && bb.w > 0.22 * medH) return { sym: '-', conf: 0.9 };
    }
    if (strokes.length === 2 && isMostlyHorizontal([strokes[0]]) && isMostlyHorizontal([strokes[1]])) {
      const ys = [bboxOf([strokes[0]]).y, bboxOf([strokes[1]]).y].sort(function (a, b) { return a - b; });
      if (ys[1] - ys[0] > 0.16 * medH) return { sym: '=', conf: 0.94 };
    }
    if (strokes.length === 2 && ((isMostlyHorizontal([strokes[0]]) && isMostlyVertical([strokes[1]])) || (isMostlyHorizontal([strokes[1]]) && isMostlyVertical([strokes[0]])))) {
      const h = isMostlyHorizontal([strokes[0]]) ? strokes[0] : strokes[1];
      const v = isMostlyHorizontal([strokes[0]]) ? strokes[1] : strokes[0];
      const hb = bboxOf([h]), vb = bboxOf([v]);
      const hMidY = hb.y + hb.h / 2;
      const crossX = (hb.x <= vb.x + vb.w * 0.6) && (hb.x + hb.w >= vb.x - vb.w * 0.6);
      const crossY = hMidY > vb.y + vb.h * 0.2 && hMidY < vb.y + vb.h * 0.8 &&
        vb.y < hb.y - vb.h * 0.12 && vb.y + vb.h > hb.y + hb.h + vb.h * 0.12;
      if (crossX && crossY) return { sym: '+', conf: 0.92 };
    }
    if (strokes.length === 2) {
      // Two diagonal crossing strokes: x (or multiplication sign by context).
      const a = bboxOf([strokes[0]]), b = bboxOf([strokes[1]]);
      const overlapX = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x));
      const overlapY = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
      if (straightness(strokes[0]) < 1.25 && straightness(strokes[1]) < 1.25 &&
          overlapX > 0.25 * Math.max(a.w, b.w) && overlapY > 0.25 * Math.max(a.h, b.h)) {
        const s1 = strokes[0][strokes[0].length - 1][1] - strokes[0][0][1];
        const s2 = strokes[1][strokes[1].length - 1][1] - strokes[1][0][1];
        if (s1 * s2 < 0) return { sym: 'x', conf: 0.82 };
      }
    }
    const scores = [];
    let bestSym = '', bestScore = Infinity;
    SYMBOLS.forEach(function (sym) {
      if (sym === '=' || sym === '+') return;
      const sc = matchSymbol(strokes, sym);
      scores.push({ sym: sym, score: sc });
      if (sc < bestScore) { bestScore = sc; bestSym = sym; }
    });
    scores.sort(function (a, b) { return a.score - b.score; });
    // confidence drops quickly when the nearest two shapes are close
    const second = scores[1] ? scores[1].score : bestScore + 0.2;
    const margin = second - bestScore;
    const raw = Math.max(0, Math.min(1, 1 - bestScore / 0.30));
    const conf = Math.max(0, Math.min(1, raw * 0.78 + Math.min(0.22, margin * 1.8)));
    // Single tall narrow vertical is 1, diagonal is /, etc. Templates handle most cases.
    return { sym: bestSym, conf: conf, score: bestScore, margin: margin };
  }

  function recognize(strokesIn, options) {
    const started = Date.now();
    const groups = segmentStrokes(strokesIn);
    if (!groups.length) return { ok: false, unsure: true, text: '', confidence: 0, tokens: [], reason: 'No pen strokes were found.', ms: Date.now() - started };
    const hs = groups.map(function (g) { return g.bb.h; }).filter(function (h) { return h > 4; }).sort(function (a, b) { return a - b; });
    const medH = hs.length ? hs[Math.floor(hs.length / 2)] : 24;
    const baseline = (function () {
      const bottoms = groups.filter(function (g) { return g.bb.h > 0.25 * medH; }).map(function (g) { return g.bb.y + g.bb.h; }).sort(function (a, b) { return a - b; });
      return bottoms.length ? bottoms[Math.floor(bottoms.length * 0.7)] : 0;
    })();
    const rawTokens = [];
    let confSum = 0, low = false;
    for (let i = 0; i < groups.length; i++) {
      const g = groups[i];
      const c = classifyGroup(g, medH);
      let sym = c.sym;
      let conf = c.conf;
      // A tiny raised closed mark after a number is a degree sign; drop it from the value.
      const raised = g.bb.h < 0.62 * medH && (g.bb.y + g.bb.h) < baseline - 0.38 * medH;
      if (raised && (sym === '0' || sym === '.') && i > 0) { sym = '°'; conf = 0.75; }
      rawTokens.push({ sym: sym, conf: conf, bb: g.bb, raised: raised, score: c.score || 0 });
      confSum += conf;
      if (conf < 0.52) low = true;
    }
    const tokens = [];
    rawTokens.forEach(function (t, i) {
      if (t.sym === '°') return;
      const noExponent = ['=', '-', '^', '.', '°', '+', '(', ')', '<', '>'].indexOf(t.sym) >= 0;
      if (t.raised && !noExponent && tokens.length && /[0-9A-Za-zπ√)]$/.test(tokens[tokens.length - 1])) tokens.push('^');
      // Multiplication context: x between two numeric factors is ×.
      const prev = tokens.length ? tokens[tokens.length - 1] : '';
      const next = rawTokens[i + 1] ? rawTokens[i + 1].sym : '';
      if (t.sym === 'x' && /[0-9)]/.test(prev) && /[0-9(√πa-zA-Z]/.test(next)) tokens.push('×');
      else if (t.sym === '√') tokens.push('√');
      else if (t.sym === 'π') tokens.push('π');
      else tokens.push(t.sym);
    });
    // Drop a long radical top bar directly before/after a root sign.
    const cleaned = [];
    tokens.forEach(function (t, i) {
      if (t === '-' && tokens[i - 1] === '√') return;
      cleaned.push(t);
    });
    let text = cleaned.join('');
    // Normalise a few common pen shapes to friendly text.
    text = text.replace(/×/g, '×');
    const avg = rawTokens.length ? confSum / rawTokens.length : 0;
    const confidence = Math.round(Math.max(0, Math.min(100, avg * 100)));
    const minConf = rawTokens.reduce(function (m, t) { return Math.min(m, t.conf); }, 1);
    const uncertain = low || minConf < 0.5 || confidence < 58 || !text.trim();
    if (uncertain) {
      return {
        ok: false, unsure: true, text: '', tokens: cleaned, confidence: confidence,
        reason: 'I am not sure I read all of your marks correctly. Please write it again more clearly, or type the answer in the maths box.',
        ms: Date.now() - started
      };
    }
    return {
      ok: true, unsure: false, text: text, tokens: cleaned, confidence: confidence,
      reason: '', ms: Date.now() - started
    };
  }

  return { recognize: recognize, TEMPLATES: TEMPLATES, _segment: segmentStrokes, _classify: classifyGroup, _match: matchSymbol, _flatten: flattenNormalise, _dist: pathDistance, _prep: PREPARED };
});
