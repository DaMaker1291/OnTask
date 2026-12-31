'use strict';
/*
 * Offline handwriting reader for OnTask (Round 2 whiteboard).
 * Uses the bundled tesseract.js 7.0.0 worker + LSTM engine and the committed
 * eng.traineddata (tessdata_best) from vendor/ocr. Nothing downloads at run
 * time. The app only calls this locally from the main process.
 */
const fs = require('fs');
const path = require('path');

const ENGINE = 'tesseract.js 7.0.0 (LSTM) + eng.traineddata (tessdata_best)';
const STROKE_ENGINE = 'OnTask pen-stroke maths reader (Round 19)';
const PAPER_OCR_VERSION = 'r50-ocr-1';
const PAPER_POOL_SIZE = 2;
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const MAX_PAGE_BYTES = 10 * 1024 * 1024;
let MathStrokes = null;
try { MathStrokes = require('../core/math-strokes'); } catch (e) { MathStrokes = null; }

function vendorRoot() {
  const plain = path.resolve(__dirname, '..', '..', 'vendor', 'ocr');
  const unpacked = plain.replace(/app\.asar([\\/])/, 'app.asar.unpacked$1');
  if (unpacked !== plain) {
    try { if (fs.existsSync(unpacked)) return unpacked; } catch (e) {}
  }
  return plain;
}
function packedTesseract() {
  const root = vendorRoot();
  return require(path.join(root, 'node_modules', 'tesseract.js', 'src', 'index.js'));
}
async function createReader(options) {
  const o = options || {};
  const root = vendorRoot();
  const T = packedTesseract();
  const workerPath = path.join(root, 'node_modules', 'tesseract.js', 'src', 'worker-script', 'node', 'index.js');
  const langPath = path.join(root, 'tessdata');
  const trained = path.join(langPath, 'eng.traineddata');
  if (!fs.existsSync(trained)) throw new Error('The bundled English handwriting data file is missing.');
  if (!fs.existsSync(workerPath)) throw new Error('The bundled OCR worker is missing.');
  const worker = await T.createWorker('eng', T.OEM.LSTM_ONLY, {
    workerPath: workerPath,
    langPath: langPath,
    cacheMethod: 'none',
    gzip: false,
    logger: typeof o.logger === 'function' ? o.logger : function () {},
    errorHandler: typeof o.errorHandler === 'function' ? o.errorHandler : function () {}
  });
  const isPaperReader = !!(o && o.paper);
  if (typeof worker.setParameters === 'function') {
    try {
      const psm = isPaperReader ? String((T.PSM && T.PSM.SINGLE_BLOCK) || '6') : T.PSM.AUTO;
      const params = { tessedit_pageseg_mode: psm, preserve_interword_spaces: '1' };
      if (isPaperReader) params.user_defined_dpi = '200';
      await worker.setParameters(params);
    } catch (e) {}
  }
  let closed = false;
  async function recognize(input, recOpts) {
    if (closed) throw new Error('The handwriting reader is closed.');
    const ro = recOpts || {};
    const opts = (input && typeof input === 'object') ? input : { image: input };
    const strokes = Array.isArray(opts.strokes) ? opts.strokes : [];
    const mathsMode = opts.maths !== false;
    if (strokes.length && mathsMode && MathStrokes) {
      const startedAt = Date.now();
      const sr = MathStrokes.recognize(strokes, opts);
      if (sr.ok && sr.text) {
        return {
          ok: true, text: sr.text, confidence: sr.confidence, engine: STROKE_ENGINE, engineKind: 'pen-strokes',
          maths: true, unsure: false, readBy: 'pen-strokes', strokes: strokes.length,
          note: 'Read from the real pen strokes (not a flattened image). Check the answer before marking.', ms: Date.now() - startedAt
        };
      }
      // Do not let Tesseract guess maths after the stroke reader says it is unsure.
      return {
        ok: false, unsure: true, text: '', confidence: Math.max(0, Math.min(100, Number(sr.confidence) || 0)),
        engine: STROKE_ENGINE, engineKind: 'pen-strokes', maths: true, readBy: 'pen-strokes',
        reason: sr.reason || 'I am not sure I read all of your marks. Please write it again clearly, or type the answer in the maths box.',
        error: '', strokes: strokes.length, ms: Date.now() - startedAt
      };
    }
    const isPaper = !!(ro && ro.paper);
    const raw = String(opts.image == null ? '' : opts.image);
    if (!raw) {
      if (isPaper) return { ok: false, text: '', confidence: 0, engine: ENGINE, error: 'No page image was received.', reason: 'No page image was received.', ms: 0 };
      return { ok: false, unsure: true, text: '', confidence: 0, engine: ENGINE, reason: 'No whiteboard image or pen strokes were received.', error: 'No whiteboard image or pen strokes were received.', ms: 0 };
    }
    const m = raw.match(/^data:image\/(?:png|jpeg);base64,([A-Za-z0-9+/=\s]+)$/);
    if (!m) throw new Error(isPaper ? 'The page image is not a PNG or JPEG.' : 'The whiteboard image is not a PNG.');
    const buf = Buffer.from(m[1].replace(/\s+/g, ''), 'base64');
    if (!buf.length) throw new Error(isPaper ? 'The page image is empty.' : 'The whiteboard image is empty.');
    if (buf.length > (isPaper ? MAX_PAGE_BYTES : MAX_IMAGE_BYTES)) throw new Error(isPaper ? 'The page image is too large to read.' : 'The whiteboard image is too large to read.');
    const started = Date.now();
    let res;
    try {
      const out = isPaper ? { text: true, blocks: true } : { text: true };
      res = await worker.recognize(buf, {}, out);
    } catch (err) {
      const out = await worker.recognize(buf);
      res = out;
    }
    const data = (res && res.data) || {};
    let text = '';
    let layout = null;
    if (isPaper) {
      layout = layoutPaperText(data, { width: ro.width, height: ro.height, page: ro.page });
      text = String(layout && layout.text != null ? layout.text : (data.text == null ? '' : data.text))
        .replace(/\r\n/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, 30000);
    } else {
      text = String(data.text == null ? '' : data.text).replace(/\r\n/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, 8000);
    }
    const rawConf = layout && Number.isFinite(Number(layout.confidence)) && Number(layout.confidence) > 0
      ? Number(layout.confidence) : Number(data.confidence);
    const conf = Math.max(0, Math.min(100, Number.isFinite(rawConf) ? rawConf : 0));
    const unsure = isPaper ? isPaperTextUnsure(text, conf) : false;
    if (!text) {
      return {
        ok: false, unsure: !isPaper, text: '', confidence: conf, engine: ENGINE, engineKind: 'tesseract',
        maths: false, readBy: 'tesseract',
        reason: isPaper ? 'The OCR reader could not read any words from this page image.' : 'I am not sure I read any words in that handwriting. Write it again clearly, or type the answer.',
        ms: Date.now() - started
      };
    }
    return {
      ok: true, text: text, confidence: conf, engine: ENGINE, engineKind: 'tesseract', maths: false, unsure: unsure,
      readBy: 'tesseract', vendor: 'vendor/ocr', paper: isPaper, ms: Date.now() - started
    };
  }
  async function close() {
    if (closed) return; closed = true;
    try { await worker.terminate(); } catch (e) {}
  }
  return { recognize: recognize, close: close, engine: ENGINE, vendorRoot: root };
}

let sharedPromise = null;
let queue = Promise.resolve();
async function getShared() {
  if (!sharedPromise) sharedPromise = createReader().catch((e) => { sharedPromise = null; throw e; });
  return sharedPromise;
}
/* Round 50: sort Tesseract word boxes into real reading order, drop page margin
 * numbers and headers, and keep each part's own bracketed mark. Never guesses. */
function layoutPaperText(data, opts) {
  const o = opts || {};
  const rawLines = [];
  const blocks = Array.isArray(data && data.blocks) ? data.blocks : [];
  blocks.forEach(function (block) {
    (block && block.paragraphs || []).forEach(function (para) {
      (para && para.lines || []).forEach(function (line) {
        if (!line || !Array.isArray(line.words) || !line.words.length) return;
        const words = line.words.filter(function (w) { return w && String(w.text == null ? '' : w.text).trim(); }).map(function (w) {
          return {
            text: String(w.text).replace(/\s+/g, ' ').trim(),
            x0: Number(w.bbox && w.bbox.x0) || 0, x1: Number(w.bbox && w.bbox.x1) || 0,
            y0: Number(w.bbox && w.bbox.y0) || 0, y1: Number(w.bbox && w.bbox.y1) || 0,
            conf: Number.isFinite(Number(w.confidence)) ? Number(w.confidence) : 0
          };
        });
        if (!words.length) return;
        words.sort(function (a, b) { return a.x0 - b.x0; });
        const bbox = line.bbox || {};
        rawLines.push({ words: words, x0: Number(bbox.x0) || words[0].x0, x1: Number(bbox.x1) || words[words.length - 1].x1, y0: Number(bbox.y0) || words[0].y0, y1: Number(bbox.y1) || words[0].y1 });
      });
    });
  });
  if (!rawLines.length) {
    const fallback = String(data && data.text != null ? data.text : '').replace(/\r\n/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
    return { text: fallback, confidence: Math.max(0, Math.min(100, Number(data && data.confidence) || 0)), lines: fallback ? fallback.split('\n') : [] };
  }
  let width = Number(o.width) > 0 ? Number(o.width) : 0;
  let height = Number(o.height) > 0 ? Number(o.height) : 0;
  if (!width) rawLines.forEach(function (l) { l.words.forEach(function (w) { width = Math.max(width, w.x1); }); });
  if (!height) rawLines.forEach(function (l) { height = Math.max(height, l.y1); });
  if (!width) width = 1;
  if (!height) height = 1;
  function norm(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function isBareDigits(s) { return /^\d{1,3}$/.test(s); }
  function isBracketedMark(s) { return /^[\(\[]\s*\d{1,2}\s*(?:marks?|mark)?\s*[\)\]]$/i.test(s); }
  function isNoiseToken(s) { return /^[|~_=+*^<>\\\/\[\]{}]+$/.test(s); }
  const rows = [];
  rawLines.forEach(function (raw) {
    let words = raw.words.slice();
    // A bare number at the far right of a line is a page margin mark, not part
    // of the question. Keep bracketed marks such as (2) and real labels.
    const hasLeftText = words.some(function (w) { return w.x0 < width * 0.62 && /[A-Za-z]/.test(w.text); });
    words = words.filter(function (w) {
      if (isNoiseToken(w.text)) return false;
      if (hasLeftText && isBareDigits(w.text) && w.x0 > width * 0.78) return false;
      return true;
    });
    if (!words.length) return;
    let text = norm(words.map(function (w) { return w.text; }).join(' ')).replace(/\s+([,.;:?!])/g, '$1');
    if (!text) return;
    const x0 = Math.min.apply(null, words.map(function (w) { return w.x0; }));
    const x1 = Math.max.apply(null, words.map(function (w) { return w.x1; }));
    const y0 = Math.min.apply(null, words.map(function (w) { return w.y0; }));
    const y1 = Math.max.apply(null, words.map(function (w) { return w.y1; }));
    // A lone bare number at the far right is a page margin mark, not a label.
    if (isBareDigits(text) && x0 > width * 0.82) return;
    // Strip headers, footers and instructions that Tesseract reads as text.
    if (/^(?:do not write (?:outside|on|in).*|turn over\.?|please turn over\.?|blank page|end of (?:paper|examination|question paper)\.?|copyright.*|[\u00a9].*)$/i.test(text)) return;
    if (/^(?:do not write outside the box|answer all questions\.?|answer every question\.?|extra space.*)$/i.test(text)) return;
    if (/^[._\u2026\-\s]{3,}$/.test(text)) return;
    const atTop = y1 <= height * 0.065;
    const atBottom = y0 >= height * 0.94;
    if ((atTop || atBottom) && isBareDigits(text)) return;
    if ((atTop || atBottom) && /^(?:\d{1,3}|page\s+\d{1,3}(?:\s*(?:of|\/)\s*\d{1,3})?|\(\d{1,3}\))$/i.test(text)) return;
    if (atTop && /\b(?:paper|trial|mock|exam|turn over)\b/i.test(text) && !/^\(?[a-z0-9]{1,2}[).]/i.test(text)) return;
    if (atBottom && /\b(?:turn over|paper|trial|exam)\b/i.test(text) && !/^\(?[a-z0-9]{1,2}[).]/i.test(text)) return;
    // A line entirely in the outer page margin is usually rotated margin text.
    if (x1 < width * 0.035 || x0 > width * 0.965) {
      if (!isBracketedMark(text) && !/^\(?[a-z]\s*[\)\.]|^\d{1,2}$/i.test(text)) return;
    }
    let confSum = 0, confWeight = 0;
    words.forEach(function (w) { const n = Math.max(1, w.text.length); confSum += (w.conf >= 0 ? w.conf : 0) * n; confWeight += n; });
    const conf = confWeight ? confSum / confWeight : 0;
    rows.push({ text: text, x0: x0, x1: x1, y0: y0, y1: y1, conf: conf, words: words });
  });
  rows.sort(function (a, b) { return a.y0 - b.y0 || a.x0 - b.x0; });
  // Drop a near-identical line drawn twice by OCR on the same rows.
  const kept = [];
  rows.forEach(function (row) {
    const key = row.text.toLowerCase();
    const twin = kept.some(function (k) {
      if (k.text.toLowerCase() !== key) return false;
      const overlap = Math.min(k.y1, row.y1) - Math.max(k.y0, row.y0);
      const h = Math.max(1, Math.min(k.y1 - k.y0, row.y1 - row.y0));
      return overlap > h * 0.55;
    });
    if (!twin) kept.push(row);
  });
  let confSum = 0, confWeight = 0;
  kept.forEach(function (r) { r.words.forEach(function (w) { const n = Math.max(1, w.text.length); confSum += w.conf * n; confWeight += n; }); });
  const fallbackConf = Number(data && data.confidence);
  const conf = confWeight ? confSum / confWeight : (Number.isFinite(fallbackConf) ? fallbackConf : 0);
  return { text: kept.map(function (r) { return r.text; }).join('\n'), confidence: Math.round(Math.max(0, Math.min(100, conf))), lines: kept.map(function (r) { return r.text; }) };
}
function isPaperTextUnsure(text, confidence) {
  const s = String(text || '');
  const words = s.match(/[A-Za-z0-9]+/g) || [];
  if (words.length < 4) return true;
  const conf = Number(confidence);
  if (Number.isFinite(conf) && conf > 0 && conf < 60) return true;
  let weird = 0, real = 0;
  words.forEach(function (w) {
    if (!/[A-Za-z]{2,}/.test(w)) return;
    real += 1;
    if (/[^A-Za-z0-9'\-]/.test(w) || w.length > 28) weird += 1;
  });
  if (!real) return true;
  if (weird / real > 0.35) return true;
  return false;
}

/* One OCR job at a time so the worker is never asked to run two images at once. */
function recognize(image, options) {
  const input = image;
  if (input && typeof input === 'object' && Array.isArray(input.strokes) && input.strokes.length && input.maths !== false && MathStrokes) {
    const startedAt = Date.now();
    const sr = MathStrokes.recognize(input.strokes, options || {});
    if (sr.ok && sr.text) {
      return Promise.resolve({
        ok: true, text: sr.text, confidence: sr.confidence, engine: STROKE_ENGINE, engineKind: 'pen-strokes',
        maths: true, unsure: false, readBy: 'pen-strokes', strokes: input.strokes.length,
        note: 'Read from the real pen strokes (not a flattened image). Check the answer before marking.', ms: Date.now() - startedAt
      });
    }
    return Promise.resolve({
      ok: false, unsure: true, text: '', confidence: Math.max(0, Math.min(100, Number(sr.confidence) || 0)),
      engine: STROKE_ENGINE, engineKind: 'pen-strokes', maths: true, readBy: 'pen-strokes',
      reason: sr.reason || 'I am not sure I read all of your marks. Please write it again clearly, or type the answer in the maths box.',
      error: '', strokes: input.strokes.length, ms: Date.now() - startedAt
    });
  }
  const job = queue.then(async () => {
    try {
      const reader = await getShared();
      return await reader.recognize(image, options);
    } catch (err) {
      return { ok: false, unsure: true, text: '', confidence: 0, engine: ENGINE, error: String((err && err.message) || err || 'Could not read handwriting.'), reason: String((err && err.message) || err || 'Could not read handwriting.'), ms: 0 };
    }
  });
  queue = job.then(() => {}, () => {});
  return job;
}
/* Round 49/50: read a rendered paper or mark-scheme page with the bundled OCR.
 * Two page readers work in parallel. This path never calls the handwriting AI
 * and never invents a mark. */
let paperPoolPromise = null;
const paperSlots = [];
const paperWaiters = [];
async function getPaperPool() {
  if (paperPoolPromise) return paperPoolPromise;
  paperPoolPromise = (async function () {
    const make = function () { return createReader({ paper: true }); };
    let readers = [];
    try {
      readers = await Promise.all(Array.from({ length: PAPER_POOL_SIZE }, make));
    } catch (e) {
      try { readers = [await make()]; } catch (e2) { paperPoolPromise = null; throw e2; }
    }
    if (!readers.length) { paperPoolPromise = null; throw new Error('The bundled OCR worker could not start.'); }
    paperSlots.length = 0;
    readers.forEach(function (reader) { paperSlots.push({ reader: reader, busy: false }); });
    return paperSlots;
  })();
  return paperPoolPromise.catch(function (err) { paperPoolPromise = null; throw err; });
}
async function withPaperReader(fn) {
  const slots = await getPaperPool();
  return new Promise(function (resolve, reject) {
    function tryRun() {
      const slot = slots.find(function (s) { return !s.busy; });
      if (!slot) { paperWaiters.push(tryRun); return; }
      slot.busy = true;
      Promise.resolve().then(function () { return fn(slot.reader); }).then(function (value) {
        resolve(value);
      }, function (err) {
        reject(err);
      }).finally(function () {
        slot.busy = false;
        const next = paperWaiters.shift();
        if (next) next();
      });
    }
    tryRun();
  });
}
function recognizePage(image, options) {
  const raw = String(image == null ? '' : image);
  if (!raw) return Promise.resolve({ ok: false, text: '', confidence: 0, engine: ENGINE, error: 'No page image was received.', reason: 'No page image was received.', ms: 0, unsure: false });
  const o = options && typeof options === 'object' ? options : {};
  if (o.cacheOnly) return Promise.resolve({ ok: true, text: '', confidence: 0, engine: ENGINE, ms: 0, unsure: false });
  return withPaperReader(async function (reader) {
    try {
      return await reader.recognize({ image: raw }, { paper: true, width: o.width, height: o.height, page: o.page });
    } catch (err) {
      const msg = String((err && err.message) || err || 'Could not read the page image.');
      return { ok: false, text: '', confidence: 0, engine: ENGINE, error: msg, reason: msg, unsure: true, ms: 0 };
    }
  });
}
async function closeShared() {
  if (sharedPromise) {
    const p = sharedPromise; sharedPromise = null;
    try { const r = await p; await r.close(); } catch (e) {}
  }
  if (paperPoolPromise) {
    const p = paperPoolPromise; paperPoolPromise = null;
    try {
      const slots = await p;
      await Promise.all(slots.map(function (s) { return s.reader.close(); }));
    } catch (e) {}
    paperSlots.length = 0;
  }
}
module.exports = { recognize: recognize, recognizePage: recognizePage, closeShared: closeShared, createReader: createReader, layoutPaperText: layoutPaperText, isPaperTextUnsure: isPaperTextUnsure, ENGINE: ENGINE, STROKE_ENGINE: STROKE_ENGINE, PAPER_OCR_VERSION: PAPER_OCR_VERSION, vendorRoot: vendorRoot };
