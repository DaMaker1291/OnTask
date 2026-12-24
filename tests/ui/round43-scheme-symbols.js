'use strict';
/*
 * Round 43/44 UI check: the Past papers mark-scheme band normalises the
 * Symbol-font private-use arrow U+F0E0 and draws a real arrow, not a box.
 * Run under a virtual display:
 *   .tools/run-with-display.sh node tests/ui/round43-scheme-symbols.js
 */
const path = require('path');
const fs = require('fs');
const os = require('os');
const assert = require('assert');
const { _electron: electron } = require('playwright-core');

const ROOT = path.resolve(__dirname, '..', '..');
// Use raw U+F0xx private-use codes from exam-board PDFs; the app must normalise them.
const SYMBOL_TEXT = [
  '1(a) Sulfur burns in oxygen.',
  'S + O2 \uF0E0 SO2',
  '(1) arrow equation',
  'N2 + 3H2 ⇌ 2NH3',
  'A \uF0DB B (1)',
  '(1) reversible arrow',
  'Work: 2 \uF0B4 3 = 6; 6 \uF0B8 2 = 3',
  'Area = 4 cm², volume = 8 cm³, 2⁻² = 1/4',
  'H₂O, CO₂ and NH₃; \uF0B1 0.5 \uF0B0C; \uF0BB 25 \uF0B0C; \uF0A3 30 \uF0B0C; \uF0B3 20 \uF0B0C; ΔH < 0'
].join('\n');

function escapePdfText(s) { return String(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)'); }
function makePdf(lines) {
  const content = 'BT /F1 12 Tf 50 780 Td 16 TL\n' + lines.map(function (l) { return '(' + escapePdfText(l) + ') Tj T*'; }).join('\n') + '\nET\n';
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Length ' + Buffer.byteLength(content) + ' >>\nstream\n' + content + 'endstream'
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach(function (obj, i) { offsets.push(Buffer.byteLength(pdf)); pdf += (i + 1) + ' 0 obj\n' + obj + '\nendobj\n'; });
  const xref = Buffer.byteLength(pdf);
  pdf += 'xref\n0 ' + (objects.length + 1) + '\n0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i += 1) pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  pdf += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
  return pdf;
}

(async function main() {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r43-ui-data-'));
  const papersDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r43-ui-papers-'));
  fs.writeFileSync(path.join(dataDir, 'past-paper-mode.json'), JSON.stringify({ lastFolder: papersDir }));
  fs.writeFileSync(path.join(papersDir, 'chem_qp.pdf'), makePdf(['1 State two properties of ionic compounds. (2 marks)']));
  fs.writeFileSync(path.join(papersDir, 'chem_ms.pdf'), makePdf(['1(a) State two properties of ionic compounds.', '(1) high melting point', '(1) conducts when molten']));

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
    await page.waitForSelector('#pp-question-file', { timeout: 15000 });
    await page.selectOption('#pp-question-file', 'chem_qp.pdf');
    await page.waitForFunction(function () { const s = document.getElementById('pp-scheme-file'); return s && s.value.length > 0; }, null, { timeout: 8000 });
    await page.click('[data-action="ppOpenPaper"]');
    await page.waitForFunction(function () { const c = document.getElementById('pp-canvas'); return c && c.width > 100 && c.height > 100; }, null, { timeout: 30000 });
    await page.waitForFunction(function () { const b = document.getElementById('pp-scheme-band'); return b && /high melting point/.test(b.textContent || ''); }, null, { timeout: 30000 });

    // Use the real band DOM and CSS; the unit test covers the PDF text extraction of the same symbols.
    // Read the band in the same synchronous turn, before the pending analyze() timer can replace it.
    const result = await page.evaluate(function (symbolText) {
      const P = window.PastPapersUI.state;
      if (P.analyzeTimer) { clearTimeout(P.analyzeTimer); P.analyzeTimer = null; }
      P.analysisToken += 1;
      P.schemeText = symbolText;
      window.renderApp();
      const pre = document.querySelector('#pp-scheme-band .pp-scheme-pre');
      const style = getComputedStyle(pre);
      function glyphShape(ch) {
        const canvas = document.createElement('canvas');
        canvas.width = 220; canvas.height = 140;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#000000';
        ctx.font = '84px ' + style.fontFamily;
        ctx.textBaseline = 'alphabetic';
        ctx.fillText(ch, 30, 105);
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let minX = canvas.width, minY = canvas.height, maxX = -1, maxY = -1, dark = 0;
        const darkAt = function (x, y) { const i = (y * canvas.width + x) * 4; return data[i] < 128 && data[i + 1] < 128 && data[i + 2] < 128; };
        for (let y = 0; y < canvas.height; y += 1) {
          for (let x = 0; x < canvas.width; x += 1) {
            if (!darkAt(x, y)) continue;
            dark += 1;
            if (x < minX) minX = x; if (x > maxX) maxX = x;
            if (y < minY) minY = y; if (y > maxY) maxY = y;
          }
        }
        if (maxX < minX || maxY < minY) return { width: 0, height: 0, aspect: 0, midRowRatio: 0, dark: 0 };
        const width = maxX - minX + 1, height = maxY - minY + 1;
        const midY = Math.floor((minY + maxY) / 2);
        let midDark = 0;
        for (let x = minX; x <= maxX; x += 1) for (let y = midY - 2; y <= midY + 2; y += 1) if (y >= minY && y <= maxY && darkAt(x, y)) midDark += 1;
        return { width: width, height: height, aspect: width / height, midRowRatio: midDark / (width * 5), dark: dark };
      }
      return {
        text: pre.textContent,
        puaLeft: /[\uE000-\uF8FF]/.test(pre.textContent),
        rawHadPua: symbolText.indexOf('\uF0E0') >= 0,
        fontFamily: style.fontFamily,
        arrow: glyphShape('→'),
        missing: glyphShape('\uE000'),
        symbolsPresent: ['→', '⇌', '⇔', '×', '÷', '²', '³', '₂', '₃', '⁻', '±', '°', '≈', '≤', '≥', 'Δ'].every(function (c) { return pre.textContent.indexOf(c) >= 0; })
      };
    }, SYMBOL_TEXT);
    assert.equal(result.rawHadPua, true, 'the UI test supplied U+F0E0');
    assert.equal(result.symbolsPresent, true, 'all test symbols are in the band text: ' + JSON.stringify(result.text));
    assert.equal(result.puaLeft, false, 'no private-use character remains in the band text');
    assert.ok(result.text.includes('S + O2 → SO2'), 'the band text normalises the reaction equation: ' + result.text);
    assert.ok(/Apple Symbols|Arial Unicode MS|Segoe UI Symbol|Cambria Math|DejaVu Sans/.test(result.fontFamily), 'scheme font stack has symbol fallbacks: ' + result.fontFamily);
    assert.ok(result.arrow.dark > 30, 'the arrow draws visible ink: ' + JSON.stringify(result.arrow));
    assert.ok(result.arrow.aspect > 1.15, 'the arrow is wider than tall, not a square missing-glyph box: ' + JSON.stringify(result.arrow));
    assert.ok(result.arrow.midRowRatio > 0.25, 'the arrow has a central shaft, not a hollow box: ' + JSON.stringify(result.arrow));
    assert.notDeepEqual(result.arrow, result.missing, 'the arrow shape differs from a missing-glyph box');
    assert.deepEqual(errors, []);
    await page.screenshot({ path: path.join(ROOT, 'out', 'r43-scheme-arrow.png'), fullPage: false });
    const resultPanel = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      P.result = {
        marksAwarded: 1, marksAvailable: 1, questionNumber: '1(a)',
        markSchemeText: 'S + O2 \uF0E0 SO2', answer: 'SO2', earned: [], missed: [], why: [],
        savedAt: new Date().toISOString()
      };
      window.renderApp();
      const pre = document.querySelector('.pp-official .pp-scheme-pre');
      return { text: pre ? pre.textContent : '', puaLeft: pre ? /[\uE000-\uF8FF]/.test(pre.textContent) : true };
    });
    assert.ok(resultPanel.text.includes('S + O2 → SO2'), 'the result panel normalises U+F0E0: ' + JSON.stringify(resultPanel.text));
    assert.equal(resultPanel.puaLeft, false, 'no private-use character remains in the result panel');
    console.log(JSON.stringify({ ok: true, result: result, resultPanel: resultPanel, errors: errors }, null, 2));
  } finally {
    await app.close();
  }
})().catch(function (e) { console.error(e && e.stack ? e.stack : e); process.exit(1); });
