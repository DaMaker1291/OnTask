'use strict';
/*
 * Round 49 UI check: an image-only (photo scan / trial) question paper and an
 * image-only mark scheme have no text layer. The renderer must render each page
 * and use the bundled offline OCR, then show the real parts, marks, visible
 * labels and scheme page. The mark scheme must stay out of the DOM until the
 * student marks the part.
 * Run under a virtual display:
 *   .tools/run-with-display.sh node tests/ui/round49-scan.js
 */
const path = require('path');
const fs = require('fs');
const os = require('os');
const assert = require('assert');
const { _electron: electron } = require('playwright-core');

const ROOT = path.resolve(__dirname, '..', '..');

// Wrap one JPEG page image in a one-page PDF with no text operators at all.
function makeImagePdf(jpegBase64, width, height) {
  const jpg = Buffer.from(String(jpegBase64).replace(/^data:image\/jpeg;base64,/, ''), 'base64');
  const content = Buffer.from('q 595 0 0 842 0 0 cm /Im0 Do Q\n', 'ascii');
  const parts = [];
  const offsets = [0];
  let length = 0;
  function push(buf) { parts.push(buf); length += buf.length; }
  function text(s) { push(Buffer.from(s, 'binary')); }
  function obj(n, body, stream) {
    offsets[n] = length;
    text(n + ' 0 obj\n');
    if (stream) {
      text('<< ' + body + ' /Length ' + stream.length + ' >>\nstream\n');
      push(stream);
      text('\nendstream\n');
    } else {
      text(body + '\n');
    }
    text('endobj\n');
  }
  text('%PDF-1.4\n');
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
  obj(4, '/Type /XObject /Subtype /Image /Width ' + width + ' /Height ' + height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode', jpg);
  obj(5, '', content);
  const xref = length;
  text('xref\n0 6\n0000000000 65535 f \n');
  for (let i = 1; i <= 5; i += 1) text(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
  text('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
  return Buffer.concat(parts);
}

(async function main() {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r49-ui-data-'));
  const papersDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r49-ui-papers-'));
  fs.writeFileSync(path.join(dataDir, 'past-paper-mode.json'), JSON.stringify({ lastFolder: papersDir }));
  const app = await electron.launch({
    executablePath: path.join(ROOT, 'node_modules', 'electron', 'dist', 'electron'),
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--user-data-dir=' + path.join(dataDir, 'profile'), ROOT],
    env: { ...process.env, ELECTRON_DISABLE_SANDBOX: '1', ONTASK_TEST_MODE: '1', ONTASK_DATA_DIR: dataDir, ONTASK_SEED: 'demo' },
    timeout: 30000
  });
  try {
    const page = await app.firstWindow();
    const errors = [];
    page.on('console', function (m) { if (m.type() === 'error') errors.push('console: ' + m.text()); });
    page.on('pageerror', function (e) { errors.push('pageerror: ' + e.message); });
    await page.waitForSelector('.app-shell', { timeout: 60000 });
    await page.click('[data-action="go"][data-view="pastpapers"]');
    await page.waitForSelector('[data-action="ppRefreshFolder"]', { timeout: 15000 });

    // Render two clean "scanned" pages to JPEG inside the renderer, then wrap
    // them as image-only PDFs (no text layer, like Shaurjesh's trial papers).
    async function drawPage(lines) {
      return page.evaluate(function (rows) {
        const c = document.createElement('canvas');
        c.width = 1240; c.height = 1754;
        const x = c.getContext('2d');
        x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
        x.fillStyle = '#000'; x.font = '40px Arial';
        rows.forEach(function (l, i) { if (l) x.fillText(l, 100, 160 + i * 92); });
        return c.toDataURL('image/jpeg', 0.95);
      }, lines);
    }
    const qpJpeg = await drawPage([
      '1 A student investigates how light affects plant growth.',
      '',
      '(a) The student puts one plant in a dark cupboard.',
      '',
      '(i) Name the gas the plant takes in for photosynthesis.',
      '(1)',
      '',
      '(ii) State one reason why the plant grows towards light.',
      '(2)',
      '',
      '(b) Explain why the plant in the cupboard turns yellow.',
      '(3)'
    ]);
    const msJpeg = await drawPage([
      'Question 1 mark scheme',
      '',
      '1 (a) (i) carbon dioxide (1)',
      '',
      '(ii) light from one side (2)',
      '',
      '(b) no light so no photosynthesis (3)'
    ]);
    fs.writeFileSync(path.join(papersDir, 'scan_qp.pdf'), makeImagePdf(qpJpeg, 1240, 1754));
    fs.writeFileSync(path.join(papersDir, 'scan_ms.pdf'), makeImagePdf(msJpeg, 1240, 1754));

    await page.click('[data-action="ppRefreshFolder"]');
    await page.waitForSelector('#pp-question-file', { timeout: 15000 });
    await page.waitForFunction(function () {
      const s = document.getElementById('pp-question-file');
      return s && Array.prototype.some.call(s.options, function (o) { return o.value === 'scan_qp.pdf'; });
    }, null, { timeout: 15000 });
    await page.selectOption('#pp-question-file', 'scan_qp.pdf');
    await page.waitForFunction(function () { const s = document.getElementById('pp-scheme-file'); return s && s.value === 'scan_ms.pdf'; }, null, { timeout: 8000 });
    await page.click('[data-action="ppOpenPaper"]');
    await page.waitForFunction(function () { const c = document.getElementById('pp-canvas'); return c && c.width > 100 && c.height > 100; }, null, { timeout: 30000 });
    await page.fill('#pp-qnum', '1');
    await page.waitForFunction(function () {
      const P = window.PastPapersUI.state;
      return P.parts && P.parts.length === 3 && P.parts.every(function (p) { return p.marksAvailable && p.schemeText; });
    }, null, { timeout: 90000 });

    const state = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      return {
        sources: P.pageSources,
        textLayerMissing: P.textLayerMissing,
        error: P.analysisError || '',
        parts: P.parts.map(function (p) {
          return { label: p.label, display: p.displayLabel, marks: p.marksAvailable, schemeText: p.schemeText, schemePage: p.schemePage, schemePageCount: p.schemePageCount };
        }),
        cards: Array.prototype.slice.call(document.querySelectorAll('.pp-part-card')).map(function (c) {
          return {
            canonical: c.getAttribute('data-pp-part'),
            label: (c.querySelector('.pp-part-label') || {}).textContent || ''
          };
        }),
        body: document.body.innerText
      };
    });
    assert.equal(state.sources['q:scan_qp.pdf|1'], 'ocr', 'question page was read by offline OCR');
    assert.equal(state.sources['s:scan_ms.pdf|1'], 'ocr', 'mark scheme page was read by offline OCR');
    assert.equal(state.textLayerMissing, false);
    assert.equal(state.error, '');
    assert.deepEqual(state.parts.map(function (p) { return p.label; }), ['1(a)(i)', '1(a)(ii)', '1(b)']);
    assert.deepEqual(state.parts.map(function (p) { return p.display; }), ['(a)(i)', '(a)(ii)', '(b)']);
    assert.deepEqual(state.parts.map(function (p) { return p.marks; }), [1, 2, 3]);
    assert.deepEqual(state.parts.map(function (p) { return p.schemePage; }), [1, 1, 1]);
    assert.match(state.parts[0].schemeText, /carbon dioxide/);
    assert.match(state.parts[1].schemeText, /light from one side/);
    assert.doesNotMatch(state.parts[1].schemeText, /carbon dioxide/);
    assert.match(state.parts[2].schemeText, /no light so no photosynthesis/);
    assert.doesNotMatch(state.parts[2].schemeText, /light from one side/);
    assert.deepEqual(state.cards.map(function (c) { return c.canonical; }), ['1(a)(i)', '1(a)(ii)', '1(b)']);
    assert.deepEqual(state.cards.map(function (c) { return c.label; }), ['(a)(i)', '(a)(ii)', '(b)']);
    assert.doesNotMatch(state.body, /has no text layer/i);
    assert.doesNotMatch(state.body, /carbon dioxide/i, 'mark scheme must not be in the DOM before marking');
    assert.doesNotMatch(state.body, /light from one side/i, 'mark scheme must not be in the DOM before marking');
    assert.doesNotMatch(state.body, /no light so no photosynthesis/i, 'mark scheme must not be in the DOM before marking');

    // Simulate a real marked result for 1(a)(i): the scheme is then shown.
    await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      const part = P.parts[0];
      part.answer = 'Carbon dioxide.';
      part.result = {
        paperName: P.questionFile, schemeName: P.schemeFile, page: 1,
        schemePage: part.schemePage, schemePageCount: part.schemePageCount,
        questionNumber: part.label, questionText: part.questionText,
        markSchemeText: part.schemeText, answer: part.answer,
        marksAwarded: 1, marksAvailable: 1,
        earned: [{ point: 'carbon dioxide', quote: 'carbon dioxide', marks: 1 }], missed: [], why: [],
        savedAt: new Date().toISOString()
      };
      P.result = part.result; P.resultPart = 0; P.activePart = 0; P.reviewing = false;
      P.schemeViewPage = Math.max(1, Number(part.result.schemePage) || 1);
      P.schemeViewPageCount = Math.max(1, Number(part.result.schemePageCount) || 1);
      P.resultSchemeDoc = P.schemeDoc; P.resultSchemeDocPath = part.result.schemeName || P.schemeFile;
      P.schemeRenderToken += 1;
      window.renderApp();
    });
    await page.waitForFunction(function () {
      const c = document.getElementById('pp-scheme-canvas');
      return !!c && c.width > 100 && c.height > 100;
    }, null, { timeout: 30000 });
    const resultScreen = await page.evaluate(function () {
      const pre = document.querySelector('.pp-official .pp-scheme-pre');
      return { schemeText: pre ? pre.textContent : '', body: document.body.innerText };
    });
    assert.match(resultScreen.schemeText, /carbon dioxide/i, 'scheme appears after marking');
    assert.match(resultScreen.schemeText, /1 \(a\) \(i\)/);

    assert.deepEqual(errors, []);
    console.log(JSON.stringify({
      ok: true,
      sources: { q: state.sources['q:scan_qp.pdf|1'], ms: state.sources['s:scan_ms.pdf|1'] },
      parts: state.parts.map(function (p) { return p.display + '=' + p.marks + ' marks@p' + p.schemePage; }),
      cards: state.cards,
      schemeHiddenBeforeMarking: true,
      schemeShownAfterMarking: true
    }, null, 2));
  } finally {
    await app.close();
  }
})().catch(function (e) { console.error(e && e.stack ? e.stack : e); process.exit(1); });
