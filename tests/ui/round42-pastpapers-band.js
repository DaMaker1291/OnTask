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
    await page.waitForFunction(function () { const P = window.PastPapersUI.state; return P.schemeText && /Total 6/.test(P.schemeText); }, null, { timeout: 30000 });
    await page.waitForTimeout(400);

    const preAnswer = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      return {
        band: !!document.getElementById('pp-scheme-band'),
        note: document.body.innerText.includes('Mark scheme appears after you mark your answer.'),
        bodyHasScheme: /Total 6|high melting point|conducts electricity when molten/.test(document.body.innerText),
        markDisabled: document.getElementById('pp-mark-btn').disabled,
        schemeInState: /Total 6/.test(P.schemeText || ''),
        marks: (document.getElementById('pp-marks') || {}).textContent || ''
      };
    });
    assert.equal(preAnswer.band, false, 'no mark scheme band before marking');
    assert.equal(preAnswer.note, true, 'the plain note replaces the band');
    assert.equal(preAnswer.bodyHasScheme, false, 'the mark scheme text is not in the page DOM before marking');
    assert.equal(preAnswer.schemeInState, true, 'the scheme text is kept privately for marking');
    assert.equal(preAnswer.markDisabled, false, 'Mark my answer is enabled ready to mark');
    assert.match(preAnswer.marks, /6 marks/, 'the paper marks show 6 marks: ' + preAnswer.marks);

    // The result screen after marking shows the real mark scheme panel.
    const normal = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      P.result = {
        marksAwarded: 6, marksAvailable: 6, questionNumber: '1', answer: 'test',
        earned: [], missed: [], why: [], markSchemeText: P.schemeText, savedAt: new Date().toISOString()
      };
      window.renderApp();
      const panel = document.querySelector('.pp-official');
      const pre = panel.querySelector('.pp-scheme-pre');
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
      const br = panel.getBoundingClientRect();
      return {
        text: text, headerGone: !/Question number Answer Notes Marks/i.test(text),
        panelClientHeight: panel.clientHeight, panelScrollHeight: panel.scrollHeight,
        panelTop: br.top, panelBottom: br.bottom, panelHeight: br.height,
        panelLeft: br.left, panelRight: br.right, totalRect: totalRect,
        viewport: { w: window.innerWidth, h: window.innerHeight }
      };
    });
    assert.ok(normal.text.includes('Total 6'), 'Total 6 is in the result mark scheme: ' + normal.text);
    assert.equal(normal.headerGone, true, 'the three-line column header is stripped: ' + normal.text);
    assert.ok(normal.panelHeight > 150, 'the result mark scheme panel is tall enough to show the whole scheme, got ' + normal.panelHeight);
    assert.ok(normal.panelScrollHeight <= normal.panelClientHeight + 1, 'the result panel shows the whole scheme without scrolling: ' + normal.panelScrollHeight + ' > ' + normal.panelClientHeight);
    assert.ok(normal.totalRect, 'Total 6 has a visible text rectangle');
    assert.ok(normal.totalRect.top >= normal.panelTop - 1 && normal.totalRect.bottom <= normal.panelBottom + 1, 'Total 6 is inside the visible result panel: ' + JSON.stringify({ panel: normal.panelTop + '..' + normal.panelBottom, total: normal.totalRect }));

    await resize(app, 320, 760);
    const narrow = await page.evaluate(function () {
      const panel = document.querySelector('.pp-official');
      const pre = panel.querySelector('.pp-scheme-pre');
      const br = panel.getBoundingClientRect();
      const pr = pre ? pre.getBoundingClientRect() : null;
      return {
        docSW: document.documentElement.scrollWidth, iw: window.innerWidth,
        panelSW: panel.scrollWidth, panelCW: panel.clientWidth,
        preRight: pr ? pr.right : 0, panelRight: br.right,
        text: pre ? pre.textContent : ''
      };
    });
    assert.ok(narrow.text.includes('Total 6'), 'Total 6 stays in the result panel at 320 px');
    assert.ok(narrow.docSW <= narrow.iw + 1, 'no horizontal page overflow at 320 px: ' + narrow.docSW + ' > ' + narrow.iw);
    assert.ok(narrow.panelSW <= narrow.panelCW + 1, 'scheme text does not overflow the panel horizontally at 320 px: ' + narrow.panelSW + ' > ' + narrow.panelCW);
    assert.ok(narrow.preRight <= narrow.panelRight + 1, 'scheme text stays inside the result panel at 320 px');
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ ok: true, preAnswer: preAnswer, normal: normal, narrow: narrow, errors: errors }, null, 2));
  } finally {
    await app.close();
  }
})().catch(function (e) { console.error(e && e.stack ? e.stack : e); process.exit(1); });
