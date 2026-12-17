'use strict';
/* Draws the OnTask icon and menu-bar icon with plain math. No image libraries needed. */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

function crc32(buf) { let c, crc = 0xffffffff; for (let n = 0; n < buf.length; n++) { c = (crc ^ buf[n]) & 0xff; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crc = (crc >>> 8) ^ c; } return (crc ^ 0xffffffff) >>> 0; }
function chunk(type, data) { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td)); return Buffer.concat([len, td, crc]); }
function encodePNG(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4); ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) { raw[y * (width * 4 + 1)] = 0; rgba.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4); }
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
function sdRoundRect(x, y, x0, y0, x1, y1, r) { const cx = Math.max(x0 + r, Math.min(x, x1 - r)); const cy = Math.max(y0 + r, Math.min(y, y1 - r)); return Math.hypot(x - cx, y - cy) - r; }
function distSeg(px, py, ax, ay, bx, by) { const vx = bx - ax, vy = by - ay; const t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy))); return Math.hypot(px - (ax + t * vx), py - (ay + t * vy)); }
function blend(dst, i, col, a) { const ia = 1 - a; dst[i] = Math.round(dst[i] * ia + col[0] * a); dst[i + 1] = Math.round(dst[i + 1] * ia + col[1] * a); dst[i + 2] = Math.round(dst[i + 2] * ia + col[2] * a); dst[i + 3] = Math.round(dst[i + 3] * ia + 255 * a); }

function makeIcon(size) {
  const buf = Buffer.alloc(size * size * 4);
  const pine = hex('#0E2A23'), mint = hex('#59D2B1'), cream = hex('#F5F1E8'), glow = hex('#1A4A3D');
  const ss = 3;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let acc = [0, 0, 0, 0];
    for (let sy = 0; sy < ss; sy++) for (let sx = 0; sx < ss; sx++) {
      const u = (x + (sx + 0.5) / ss) / size, v = (y + (sy + 0.5) / ss) / size;
      const local = Buffer.alloc(4);
      const bg = sdRoundRect(u, v, 0.035, 0.035, 0.965, 0.965, 0.21);
      if (bg < 0) {
        const dx = u - 0.32, dy = v - 0.22; const g = Math.max(0, 6 - 10 * Math.hypot(dx, dy));
        blend(local, 0, [Math.min(255, pine[0] + glow[0] * g / 6), Math.min(255, pine[1] + glow[1] * g / 6), Math.min(255, pine[2] + glow[2] * g / 6)], 1);
        const dist = Math.hypot(u - 0.5, v - 0.5);
        const ring = Math.abs(dist - 0.265) - 0.026;
        if (ring < 0) blend(local, 0, mint, Math.min(1, -ring * size * 0.9));
        const tick = Math.min(distSeg(u, v, 0.36, 0.51, 0.46, 0.615), distSeg(u, v, 0.46, 0.615, 0.665, 0.39)) - 0.036;
        if (tick < 0) blend(local, 0, cream, Math.min(1, -tick * size * 0.9));
      }
      acc[0] += local[0]; acc[1] += local[1]; acc[2] += local[2]; acc[3] += local[3];
    }
    const i = (y * size + x) * 4; const n = ss * ss;
    buf[i] = Math.round(acc[0] / n); buf[i + 1] = Math.round(acc[1] / n); buf[i + 2] = Math.round(acc[2] / n); buf[i + 3] = Math.round(acc[3] / n);
  }
  return encodePNG(size, size, buf);
}

function makeTray(size) {
  const buf = Buffer.alloc(size * size * 4);
  const ss = 3;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let alpha = 0;
    for (let sy = 0; sy < ss; sy++) for (let sx = 0; sx < ss; sx++) {
      const u = (x + (sx + 0.5) / ss) / size, v = (y + (sy + 0.5) / ss) / size;
      const tick = Math.min(distSeg(u, v, 0.20, 0.52, 0.42, 0.74), distSeg(u, v, 0.42, 0.74, 0.82, 0.27)) - 0.085;
      const bar = sdRoundRect(u, v, 0.22, 0.10, 0.78, 0.19, 0.045);
      if (tick < 0 || bar < 0) alpha += 1;
    }
    const i = (y * size + x) * 4;
    buf[i] = 0; buf[i + 1] = 0; buf[i + 2] = 0; buf[i + 3] = Math.round(255 * alpha / (ss * ss));
  }
  return encodePNG(size, size, buf);
}

const outDir = path.resolve(__dirname, '..', 'assets');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'icon.png'), makeIcon(512));
fs.writeFileSync(path.join(outDir, 'trayTemplate.png'), makeTray(16));
fs.writeFileSync(path.join(outDir, 'trayTemplate@2x.png'), makeTray(32));
console.log('icons written');
