'use strict';
/*
 * Round 42 UI test: the Past papers mark-scheme band grows to show a whole
 * 6-mark scheme, including "Total 6", at a normal window size, and stays
 * readable without horizontal overflow at 320 px wide.
 * Run under a virtual display:
 *   .tools/run-with-display.sh node tests/ui/round42-pastpapers-band.js
 */
const path = require('path');
const fs = require('fs');
const os = require('os');
const assert = require('assert');
const { _electron: electron } = require('playwright-core');

const ROOT = path.resolve(__dirname, '..', '..');

function escapePdfText(s) {
  return String(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}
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
  objects.forEach(function (obj, i) {
    offsets.push(Buffer.byteLength(pdf));
    pdf += (i + 1) + ' 0 obj\n' + obj + '\nendobj\n';
  });
  const xref = Buffer.byteLength(pdf);
  pdf += 'xref\n0 ' + (objects.length + 1) + '\n0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i += 1) pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  pdf += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
  return pdf;
}
async function resize(app, w, h) {
  await app.evaluate(({ BrowserWindow }, size) => {
    const win = BrowserWindow.getAllWindows()[0];
    if (win) { win.setSize(size.w, size.h); win.center(); }
  }, { w: w, h: h });
  await new Promise(function (r) { setTimeout(r, 400); });
}

(async function main() {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r42-ui-data-'));
  const papersDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r42-ui-papers-'));
  fs.writeFileSync(path.join(dataDir, 'past-paper-mode.json'), JSON.stringify({ lastFolder: papersDir }));
  fs.writeFileSync(path.join(papersDir, 'six_qp.pdf'), makePdf([
    '1 State two properties of ionic compounds. (6 marks)',
    '2 Explain why magnesium has a high melting point. (3 marks)'
  ]));
  fs.writeFileSync(path.join(papersDir, 'six_ms.pdf'), makePdf([
    '1(a) State two properties of ionic compounds. (2)',
    '(1) high melting point because strong ionic bonds hold the ions in place',
    '(1) conducts electricity when molten because the ions are free to move',
    '1(b) Explain why sodium chloride conducts when molten. (2)',
    '(1) the ions are free to move through the liquid and carry the charge',
    '(1) the charged ions move towards the electrodes and complete the circuit',
    '1(c) Explain why magnesium has a high melting point. (2)',
    '(1) strong metallic bonds hold the positive ions in a regular lattice',
    '(1) a large amount of energy is needed to break those strong bonds',
    'Total 6',
    'Question',
    'number',
    'Answer Notes Marks',
    '2(a) Explain why chlorine is a gas at room temperature. (3)'
  ]));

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
    await resize(app, 1320, 880);
    await page.click('[data-action="go"][data-view="pastpapers"]');
    await page.waitForSelector('#pp-question-file', { timeout: 15000 });
    await page.selectOption('#pp-question-file', 'six_qp.pdf');
    await page.waitForFunction(function () { const s = document.getElementById('pp-scheme-file'); return s && s.value.length > 0; }, null, { timeout: 8000 });
    await page.click('[data-action="ppOpenPaper"]');
    await page.waitForFunction(function () { const c = document.getElementById('pp-canvas'); return c && c.width > 100 && c.height > 100; }, null, { timeout: 30000 });
    await page.waitForFunction(function () { const b = document.getElementById('pp-scheme-band'); return b && /Total 6/.test(b.textContent || ''); }, null, { timeout: 30000 });
    await page.waitForTimeout(600);

    const normal = await page.evaluate(function () {
      const band = document.getElementById('pp-scheme-band');
      const pre = band.querySelector('.pp-scheme-pre');
      const text = pre ? pre.textContent : '';
      const node = pre && pre.firstChild;
      let totalRect = null;
      if (node && node.nodeType === 3) {
        const idx = text.indexOf('Total 6');
        if (idx >= 0) {
          const r = document.createRange();
          r.setStart(node, idx);
          r.setEnd(node, idx + 'Total 6'.length);
          const q = r.getBoundingClientRect();
          totalRect = { top: q.top, bottom: q.bottom, left: q.left, right: q.right };
        }
      }
      const br = band.getBoundingClientRect();
      return {
        text: text, headerGone: !/Question number Answer Notes Marks/i.test(text),
        bandClientHeight: band.clientHeight, bandScrollHeight: band.scrollHeight,
        bandTop: br.top, bandBottom: br.bottom, bandHeight: br.height,
        bandLeft: br.left, bandRight: br.right, totalRect: totalRect,
        marks: (document.getElementById('pp-marks') || {}).textContent || '',
        analysisError: (document.getElementById('pp-analysis-error') || {}).textContent || '',
        viewport: { w: window.innerWidth, h: window.innerHeight }
      };
    });
    assert.ok(normal.text.includes('Total 6'), 'Total 6 is in the scheme band: ' + normal.text);
    assert.equal(normal.headerGone, true, 'the three-line column header is stripped: ' + normal.text);
    assert.match(normal.marks, /6 marks/, 'the paper marks show 6 marks: ' + normal.marks);
    assert.ok(normal.bandHeight > 190, 'band box is taller than the old 190 px box, got ' + normal.bandHeight);
    assert.ok(normal.bandScrollHeight <= normal.bandClientHeight + 1, 'band box shows the whole scheme without inner scrolling: scroll ' + normal.bandScrollHeight + ' client ' + normal.bandClientHeight);
    assert.ok(normal.totalRect, 'Total 6 has a visible text rectangle');
    assert.ok(normal.totalRect.top >= normal.bandTop - 1 && normal.totalRect.bottom <= normal.bandBottom + 1, 'Total 6 is inside the visible band box: ' + JSON.stringify({ band: normal.bandTop + '..' + normal.bandBottom, total: normal.totalRect }));

    await resize(app, 320, 760);
    const narrow = await page.evaluate(function () {
      const band = document.getElementById('pp-scheme-band');
      const pre = band.querySelector('.pp-scheme-pre');
      const br = band.getBoundingClientRect();
      const pr = pre ? pre.getBoundingClientRect() : null;
      return {
        docSW: document.documentElement.scrollWidth, iw: window.innerWidth,
        bandSW: band.scrollWidth, bandCW: band.clientWidth,
        bandHeight: band.clientHeight,
        preRight: pr ? pr.right : 0, bandRight: br.right,
        text: pre ? pre.textContent : ''
      };
    });
    assert.ok(narrow.text.includes('Total 6'), 'Total 6 stays in the band at 320 px');
    assert.ok(narrow.docSW <= narrow.iw + 1, 'no horizontal page overflow at 320 px: ' + narrow.docSW + ' > ' + narrow.iw);
    assert.ok(narrow.bandSW <= narrow.bandCW + 1, 'scheme text does not overflow the band horizontally at 320 px: ' + narrow.bandSW + ' > ' + narrow.bandCW);
    assert.ok(narrow.preRight <= narrow.bandRight + 1, 'scheme text stays inside the band at 320 px');
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ ok: true, normal: normal, narrow: narrow, errors: errors }, null, 2));
  } finally {
    await app.close();
  }
})().catch(function (e) { console.error(e && e.stack ? e.stack : e); process.exit(1); });
