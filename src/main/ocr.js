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
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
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
  if (typeof worker.setParameters === 'function') {
    try {
      await worker.setParameters({ tessedit_pageseg_mode: T.PSM.AUTO, preserve_interword_spaces: '1' });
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
    const raw = String(opts.image == null ? '' : opts.image);
    if (!raw) {
      return { ok: false, unsure: true, text: '', confidence: 0, engine: ENGINE, reason: 'No whiteboard image or pen strokes were received.', error: 'No whiteboard image or pen strokes were received.', ms: 0 };
    }
    const m = raw.match(/^data:image\/png;base64,([A-Za-z0-9+/=\s]+)$/);
    if (!m) throw new Error('The whiteboard image is not a PNG.');
    const buf = Buffer.from(m[1].replace(/\s+/g, ''), 'base64');
    if (!buf.length) throw new Error('The whiteboard image is empty.');
    if (buf.length > MAX_IMAGE_BYTES) throw new Error('The whiteboard image is too large to read.');
    const started = Date.now();
    const res = await (ro.raw ? worker.recognize(buf) : worker.recognize(buf));
    const data = (res && res.data) || {};
    const text = String(data.text == null ? '' : data.text).replace(/\r\n/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, 8000);
    const conf = Math.max(0, Math.min(100, Number(data.confidence) || 0));
    if (!text) {
      return {
        ok: false, unsure: true, text: '', confidence: conf, engine: ENGINE, engineKind: 'tesseract',
        maths: false, readBy: 'tesseract', reason: 'I am not sure I read any words in that handwriting. Write it again clearly, or type the answer.',
        ms: Date.now() - started
      };
    }
    return {
      ok: true, text: text, confidence: conf, engine: ENGINE, engineKind: 'tesseract', maths: false, unsure: false,
      readBy: 'tesseract', vendor: 'vendor/ocr', ms: Date.now() - started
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
async function closeShared() {
  if (!sharedPromise) return;
  const p = sharedPromise; sharedPromise = null;
  try { const r = await p; await r.close(); } catch (e) {}
}
module.exports = { recognize: recognize, closeShared: closeShared, createReader: createReader, ENGINE: ENGINE, STROKE_ENGINE: STROKE_ENGINE, vendorRoot: vendorRoot };
