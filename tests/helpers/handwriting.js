'use strict';
/*
 * Deterministic synthetic handwriting renderer for OnTask OCR tests.
 * This is NOT a computer font or canvas text: every letter is drawn from
 * hand-written single-stroke pen paths, with style transforms (slant, tilt,
 * scale, jitter, baseline wobble, cursive joins and crossings-out), then
 * rasterised to a real PNG data URL. The same function is used by the unit
 * tests and to make the fixture images in tests/fixtures/handwriting.
 */
const zlib = require('node:zlib');

function ell(cx, cy, rx, ry, a0, a1, steps) {
  if (a0 == null) a0 = 0; if (a1 == null) a1 = 360;
  const pts = []; const n = steps || 20;
  for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
  return pts;
}
const L = (...p) => p;
const B = { xh: 0.46, base: 1, asc: 0.12, desc: 1.26 };
const G = {
  a: [ell(.26, .74, .18, .24), L([.44, .48], [.44, 1])],
  b: [L([.07, .08], [.07, 1]), ell(.27, .74, .18, .24)],
  c: [ell(.28, .74, .19, .24, 45, 315)],
  d: [ell(.26, .74, .18, .24), L([.45, .06], [.45, 1])],
  e: [L([.09, .72], [.45, .72]), ell(.27, .74, .18, .24, 0, 315)],
  f: [L([.44, .14], [.32, .06], [.21, .12], [.17, .26], [.17, 1]), L([.04, .46], [.4, .46])],
  g: [ell(.27, .74, .18, .24), L([.45, .48], [.45, 1.12], [.36, 1.22], [.18, 1.24], [.09, 1.18])],
  h: [L([.07, .08], [.07, 1]), L([.07, .66], [.13, .5], [.26, .46], [.39, .53], [.44, .68], [.44, 1])],
  i: [L([.22, .5], [.22, 1]), L([.22, .3], [.23, .32])],
  j: [L([.34, .5], [.34, 1.12], [.25, 1.22], [.1, 1.22]), L([.34, .3], [.35, .32])],
  k: [L([.07, .08], [.07, 1]), L([.43, .5], [.08, .76]), L([.2, .68], [.45, 1])],
  l: [L([.22, .08], [.22, 1])],
  m: [L([.04, .46], [.04, 1]), L([.04, .62], [.12, .48], [.23, .48], [.3, .6], [.31, 1]), L([.31, .62], [.39, .48], [.5, .48], [.58, .6], [.59, 1])],
  n: [L([.06, .46], [.06, 1]), L([.06, .62], [.14, .48], [.27, .48], [.38, .58], [.42, .72], [.42, 1])],
  o: [ell(.27, .74, .19, .24)],
  p: [L([.06, .46], [.06, 1.26]), ell(.28, .74, .18, .24)],
  q: [ell(.26, .74, .18, .24), L([.44, .48], [.44, 1.26])],
  r: [L([.08, .46], [.08, 1]), L([.08, .64], [.17, .5], [.3, .48], [.42, .53])],
  s: [L([.43, .54], [.3, .46], [.14, .5], [.1, .62], [.23, .72], [.38, .8], [.4, .92], [.25, .99], [.07, .94])],
  t: [L([.25, .22], [.25, .92], [.32, 1]), L([.08, .46], [.43, .46])],
  u: [L([.06, .46], [.06, .84], [.15, .98], [.3, .98], [.4, .84]), L([.41, .46], [.41, 1])],
  v: [L([.04, .46], [.26, 1], [.48, .46])],
  w: [L([.02, .46], [.15, 1], [.29, .58], [.43, 1], [.57, .46])],
  x: [L([.05, .48], [.47, 1]), L([.47, .48], [.05, 1])],
  y: [L([.05, .46], [.25, .95]), L([.47, .46], [.19, 1.2], [.1, 1.25])],
  z: [L([.06, .48], [.44, .48], [.06, 1], [.46, 1])],
  A: [L([.02, 1], [.28, .06], [.54, 1]), L([.12, .7], [.44, .7])],
  B: [L([.07, .07], [.07, 1]), L([.07, .07], [.39, .11], [.45, .27], [.37, .41], [.07, .48]), L([.07, .48], [.44, .55], [.49, .77], [.4, .96], [.07, 1])],
  C: [ell(.3, .55, .23, .45, 48, 312)],
  D: [L([.07, .07], [.07, 1]), L([.07, .07], [.36, .16], [.49, .45], [.44, .78], [.28, .94], [.07, 1])],
  E: [L([.09, .07], [.09, 1]), L([.09, .07], [.45, .07]), L([.09, .5], [.39, .5]), L([.09, 1], [.46, 1])],
  F: [L([.09, .07], [.09, 1]), L([.09, .07], [.45, .07]), L([.09, .5], [.39, .5])],
  G: [ell(.31, .55, .23, .45, 45, 340), L([.53, .58], [.31, .58])],
  H: [L([.07, .07], [.07, 1]), L([.47, .07], [.47, 1]), L([.07, .5], [.47, .5])],
  I: [L([.25, .07], [.25, 1]), L([.1, .07], [.4, .07]), L([.1, 1], [.4, 1])],
  K: [L([.07, .07], [.07, 1]), L([.48, .07], [.08, .56]), L([.2, .45], [.5, 1])],
  L: [L([.09, .07], [.09, 1]), L([.09, 1], [.45, 1])],
  M: [L([.04, 1], [.04, .07], [.3, .62], [.56, .07], [.56, 1])],
  N: [L([.05, 1], [.05, .07], [.5, 1], [.5, .07])],
  O: [ell(.28, .54, .23, .46)],
  P: [L([.07, .07], [.07, 1]), L([.07, .07], [.4, .11], [.47, .28], [.4, .46], [.07, .52])],
  R: [L([.07, .07], [.07, 1]), L([.07, .07], [.4, .11], [.47, .28], [.4, .46], [.07, .52]), L([.22, .52], [.49, 1])],
  S: [L([.44, .16], [.31, .06], [.13, .12], [.08, .3], [.26, .5], [.42, .7], [.4, .9], [.24, .98], [.06, .92])],
  T: [L([.03, .07], [.53, .07]), L([.28, .07], [.28, 1])],
  U: [L([.06, .07], [.06, .78], [.16, .96], [.3, 1], [.44, .92], [.51, .74], [.51, .07])],
  V: [L([.03, .07], [.28, 1], [.53, .07])],
  W: [L([.02, .07], [.16, 1], [.3, .38], [.44, 1], [.58, .07])],
  X: [L([.05, .07], [.49, 1]), L([.49, .07], [.05, 1])],
  Y: [L([.04, .07], [.27, .52]), L([.5, .07], [.27, .52]), L([.27, .52], [.27, 1])],
  Z: [L([.06, .07], [.48, .07], [.06, 1], [.49, 1])],
  '0': [ell(.27, .54, .2, .46)],
  '1': [L([.13, .25], [.28, .07], [.28, 1]), L([.12, 1], [.42, 1])],
  '2': [ell(.27, .33, .2, .24, 190, 395), L([.44, .48], [.07, 1], [.47, 1])],
  '3': [L([.08, .17], [.26, .07], [.43, .18], [.41, .37], [.22, .48]), L([.22, .48], [.44, .6], [.45, .82], [.28, .97], [.07, .93])],
  '4': [L([.36, .07], [.05, .7], [.5, .7]), L([.36, .07], [.36, 1])],
  '5': [L([.45, .08], [.13, .08], [.1, .45]), L([.1, .45], [.3, .42], [.44, .58], [.42, .84], [.26, .98], [.06, .93])],
  '6': [L([.42, .1], [.22, .16], [.1, .42], [.08, .75], [.22, .97], [.4, .9], [.45, .7], [.35, .5], [.16, .5], [.08, .66])],
  '7': [L([.05, .08], [.48, .08], [.22, 1])],
  '8': [ell(.27, .3, .17, .22), ell(.27, .74, .2, .25)],
  '9': [ell(.28, .34, .19, .24), L([.47, .34], [.42, .8], [.22, 1.02], [.08, .94])],
  '.': [L([.2, .96], [.22, .98])],
  ',': [L([.22, .96], [.2, 1.06], [.12, 1.14])],
  '/': [L([.07, 1.08], [.42, -.05])],
  '=': [L([.04, .56], [.47, .56]), L([.04, .78], [.47, .78])],
  '+': [L([.05, .68], [.47, .68]), L([.26, .48], [.26, .9])],
  '-': [L([.06, .68], [.44, .68])],
  ':': [L([.22, .56], [.23, .58]), L([.22, .88], [.23, .9])],
  '(': [L([.38, .02], [.16, .28], [.14, .65], [.35, 1.06])],
  ')': [L([.12, .02], [.34, .28], [.36, .65], [.15, 1.06])],
  '^': [L([.07, .62], [.26, .38], [.45, .62])],
  '²': [ell(.3, .28, .16, .16, 190, 400), L([.42, .38], [.12, .7], [.45, .7])],
  '!': [L([.26, .08], [.26, .72]), L([.26, .95], [.27, .97])],
  "'": [L([.25, .06], [.22, .22])],
  '%': [L([.08, 1], [.46, .05]), ell(.16, .25, .09, .12), ell(.38, .8, .09, .12)]
};
const ADV = { ' ': .42, '.': .28, ',': .28, ':': .28, ';': .28, "'": .26, '!': .34, '/': .48, '=': .52, '+': .52, '-': .46, '(': .44, ')': .44, '^': .5, '²': .36, m: .64, w: .62, M: .62, W: .62, i: .34, l: .34, j: .36, I: .42, f: .42, t: .46, r: .44 };

function tokenize(text) {
  const out = []; let cross = false;
  const re = /~~([\s\S]*?)~~/g; let last = 0; let m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ text: text.slice(last, m.index), cross: false });
    out.push({ text: m[1], cross: true });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last), cross: false });
  return out.length ? out : [{ text: text, cross: false }];
}
function cleanExpected(text) { return text.replace(/~~([\s\S]*?)~~/g, ' ').replace(/\s+/g, ' ').trim(); }

function layout(text, style, width) {
  const o = Object.assign({ scale: 1, slant: 0.05, tilt: -3, jitter: 1.6, wobble: 2.2, pen: 5, gap: 1.0, maxWidth: width || 1500, marginX: 46, marginY: 50, lineGap: 1.65, connect: false }, style || {});
  const sx = 47 * o.scale, sy = 56 * o.scale;
  const lines = []; let x = o.marginX, y = o.marginY + sy * 0.55;
  const place = []; let prevChar = ''; let prevBase = null; let prevEnd = null;
  function newline() { x = o.marginX; y += sy * o.lineGap; prevChar = ''; }
  tokenize(text).forEach((tok, ti) => {
    const words = tok.text.split(/(\s+)/);
    const startX = x, startY = y;
    words.forEach((word) => {
      if (!word) return;
      if (/^\s+$/.test(word)) { x += sx * ADV[' '] * (word.length > 1 ? 1.5 : 1); prevChar = ''; return; }
      if (x + word.length * sx * 0.62 > o.maxWidth && x > o.marginX + 10) newline();
      for (const ch of word) {
        if (x + sx * 0.65 > o.maxWidth && x > o.marginX + 10) newline();
        const glyph = G[ch];
        if (!glyph) { x += sx * 0.35; continue; }
        const gy = y;
        const wob = Math.sin((x + gy) * 0.013) * sy * 0.012 + Math.sin(x * 0.031) * o.wobble * 0.35;
        const tilt = o.tilt * Math.PI / 180;
        const transforms = (p) => {
          let gx = p[0] * sx, gyv = (p[1] - 1) * sy;
          const jx = (Math.sin((x + p[0] * 31 + p[1] * 17) * 12.9898) * 43758.5453 % 1) * o.jitter;
          const jy = (Math.sin((x + p[0] * 23 + p[1] * 41) * 78.233) * 12345.678 % 1) * o.jitter;
          let rx = x + gx - (p[1] - 1) * sy * o.slant + jx;
          let ry = gy + gyv + wob + jy;
          const dx = rx - x, dy = ry - gy;
          rx = x + dx * Math.cos(tilt) - dy * Math.sin(tilt);
          ry = gy + dx * Math.sin(tilt) + dy * Math.cos(tilt);
          return [rx, ry];
        };
        const local = glyph.map(st => st.map(transforms));
        if (o.connect && /[a-z]/.test(prevChar) && /[a-z]/.test(ch) && prevEnd) {
          const start = local[0] && local[0][0] ? local[0][0] : [x, gy];
          local.unshift([[prevEnd[0], prevEnd[1]], [(prevEnd[0] + start[0]) / 2, Math.max(prevEnd[1], start[1]) + 2.5], [start[0], start[1]]]);
        }
        place.push({ strokes: local, cross: tok.cross });
        const lastStroke = local[local.length - 1];
        prevEnd = lastStroke && lastStroke.length ? lastStroke[0] : null;
        if (prevEnd) prevEnd = prevEnd.slice();
        // Cursive join leaves from the right edge of the glyph near baseline.
        if (o.connect && /[a-z]/.test(ch)) prevEnd = [x + sx * (ADV[ch] || 0.45) * 0.55, gy + sy * 0.06];
        prevChar = ch;
        x += sx * (ADV[ch] || 0.56) * o.gap;
      }
    });
    if (tok.cross) {
      const endY = y + sy * 0.15;
      place[place.length - 1] && place[place.length - 1].strokes.push([
        [startX - 4, startY + sy * 0.55], [x, startY + sy * 0.62], [startX - 2, startY + sy * 0.8], [x, startY + sy * 0.88],
        [startX - 4, startY + sy * 0.36], [x, startY + sy * 0.42], [startX - 2, endY + sy * 0.25], [x, endY + sy * 0.35]
      ]);
    }
  });
  return { place, height: Math.ceil(y + sy * 2.1 + o.marginY), width: o.maxWidth, pen: o.pen, meta: o };
}

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) { c ^= buf[i]; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); }
  return ~c >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length, 0);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td), 0);
  return Buffer.concat([len, td, crc]);
}
function strokesToPng(strokes, w, h, pen) {
  const px = Buffer.alloc(w * h * 3, 255);
  const rad = Math.max(1.2, (pen || 4.5) / 2);
  function dot(cx, cy) {
    const x0 = Math.max(0, Math.floor(cx - rad - 1)), x1 = Math.min(w - 1, Math.ceil(cx + rad + 1));
    const y0 = Math.max(0, Math.floor(cy - rad - 1)), y1 = Math.min(h - 1, Math.ceil(cy + rad + 1));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const d = Math.hypot(x - cx, y - cy);
      if (d <= rad) { const i = (y * w + x) * 3; px[i] = 15; px[i + 1] = 28; px[i + 2] = 24; }
    }
  }
  strokes.forEach(st => {
    if (!st.length) return;
    if (st.length === 1) dot(st[0][0], st[0][1]);
    for (let i = 1; i < st.length; i++) {
      const [x0, y0] = st[i - 1], [x1, y1] = st[i];
      const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.6));
      for (let k = 0; k <= steps; k++) dot(x0 + (x1 - x0) * k / steps, y0 + (y1 - y0) * k / steps);
    }
  });
  const stride = w * 3; const raw = Buffer.alloc((stride + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (stride + 1)] = 0; px.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride); }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

const STYLES = {
  neat: { scale: 1.0, slant: 0.04, tilt: -1, jitter: 0.7, wobble: 1.0, pen: 5, gap: 1.04 },
  joined: { scale: 1.0, slant: 0.14, tilt: -2, jitter: 1.0, wobble: 1.6, pen: 4.8, gap: 0.92, connect: true },
  tilted: { scale: 1.0, slant: 0.06, tilt: -8, jitter: 1.1, wobble: 1.8, pen: 5, gap: 1.0 },
  small: { scale: 0.72, slant: 0.05, tilt: -2, jitter: 0.8, wobble: 1.2, pen: 3.8, gap: 1.0 },
  crossings: { scale: 1.0, slant: 0.06, tilt: -3, jitter: 1.2, wobble: 1.8, pen: 5, gap: 1.0 }
};
function renderHandwriting(text, styleName, opts) {
  const style = Object.assign({}, STYLES[styleName] || STYLES.neat, opts || {});
  const lay = layout(text, style, style.maxWidth || 1500);
  const strokes = [];
  const bbox = [];
  lay.place.forEach(p => p.strokes.forEach(st => { strokes.push(st); if (p.cross) st.forEach(pt => bbox.push(pt)); }));
  const h = Math.max(300, lay.height);
  const png = strokesToPng(strokes, lay.width, h, style.pen);
  return { image: 'data:image/png;base64,' + png.toString('base64'), strokes: strokes.length, width: lay.width, height: h, png, style: styleName, expected: cleanExpected(text) };
}
module.exports = { renderHandwriting, STYLES, cleanExpected, layout };
