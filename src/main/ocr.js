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
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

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
  async function recognize(image, recOpts) {
    if (closed) throw new Error('The handwriting reader is closed.');
    const ro = recOpts || {};
    const raw = String(image == null ? '' : image);
    const m = raw.match(/^data:image\/png;base64,([A-Za-z0-9+/=\s]+)$/);
    if (!m) throw new Error('The whiteboard image is not a PNG.');
    const buf = Buffer.from(m[1].replace(/\s+/g, ''), 'base64');
    if (!buf.length) throw new Error('The whiteboard image is empty.');
    if (buf.length > MAX_IMAGE_BYTES) throw new Error('The whiteboard image is too large to read.');
    const started = Date.now();
    const res = await (ro.raw ? worker.recognize(buf) : worker.recognize(buf));
    const data = (res && res.data) || {};
    const text = String(data.text == null ? '' : data.text).replace(/\r\n/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, 8000);
    return {
      ok: true, text: text, confidence: Math.max(0, Math.min(100, Number(data.confidence) || 0)),
      engine: ENGINE, vendor: 'vendor/ocr', ms: Date.now() - started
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
  const job = queue.then(async () => {
    try {
      const reader = await getShared();
      return await reader.recognize(image, options);
    } catch (err) {
      return { ok: false, text: '', confidence: 0, engine: ENGINE, error: String((err && err.message) || err || 'Could not read handwriting.'), ms: 0 };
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
module.exports = { recognize: recognize, closeShared: closeShared, createReader: createReader, ENGINE: ENGINE, vendorRoot: vendorRoot };
