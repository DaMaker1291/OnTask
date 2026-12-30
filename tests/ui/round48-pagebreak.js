'use strict';
/*
 * Round 48 UI check: a multi-page paper keeps every part on its real question
 * path across page breaks: letter c), roman ii) and nested c)(i) / ii).
 * Run under a virtual display:
 *   .tools/run-with-display.sh node tests/ui/round48-pagebreak.js
 */
const path = require('path');
const fs = require('fs');
const os = require('os');
const assert = require('assert');
const { _electron: electron } = require('playwright-core');

const ROOT = path.resolve(__dirname, '..', '..');

function escapePdfText(s) { return String(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)'); }
function makePdfPages(pagesLines) {
  const objects = [];
  const kids = pagesLines.map(function (_, i) { return (4 + i * 2) + ' 0 R'; }).join(' ');
  objects.push('<< /Type /Catalog /Pages 2 0 R >>');
  objects.push('<< /Type /Pages /Kids [' + kids + '] /Count ' + pagesLines.length + ' >>');
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  pagesLines.forEach(function (lines, i) {
    const pageId = 4 + i * 2;
    const contentId = pageId + 1;
    const content = 'BT /F1 12 Tf 50 780 Td 16 TL\n' + lines.map(function (l) { return '(' + escapePdfText(l) + ') Tj T*'; }).join('\n') + '\nET\n';
    objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ' + contentId + ' 0 R >>');
    objects.push('<< /Length ' + Buffer.byteLength(content) + ' >>\nstream\n' + content + 'endstream');
  });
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
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r48-ui-data-'));
  const papersDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r48-ui-papers-'));
  fs.writeFileSync(path.join(dataDir, 'past-paper-mode.json'), JSON.stringify({ lastFolder: papersDir }));
  fs.writeFileSync(path.join(papersDir, 'break_qp.pdf'), makePdfPages([
    [
      '*P10048A0101*',
      '3 A student investigates plants.',
      '(a) State one reason for watering the plant.',
      '(1)',
      '(b) Describe how to measure the height.',
      '(2)'
    ],
    [
      '*P10048A0202*',
      '2',
      'DO NOT WRITE IN THIS AREA',
      'Turn over',
      'SECTION B',
      'Answer all questions.',
      'c) Explain why the plant wilts.',
      '(3)',
      '(Total for Question 3 = 6 marks)',
      '4 A student measures temperature.',
      '(a) The table shows the results.',
      '(i) Calculate the mean.',
      '(1)'
    ],
    [
      '*P10048A0303*',
      '3',
      'DO NOT WRITE IN THIS AREA',
      'Turn over',
      'SECTION B',
      'Answer all questions.',
      'ii) Explain the pattern.',
      '(2)',
      '(b) State one improvement.',
      '(1)',
      '(Total for Question 4 = 4 marks)',
      '5 A student studies food.',
      '(a) Name one food group.',
      '(1)',
      '(b) Give one example.',
      '(1)',
      '(c) The table shows food tests.'
    ],
    [
      '*P10048A0404*',
      '4',
      'DO NOT WRITE IN THIS AREA',
      'Turn over',
      'SECTION B',
      'Answer all questions.',
      'c)(i) Complete the table.',
      '(1)',
      'ii) Explain the result.',
      '(2)',
      '(d) State one conclusion.',
      '(1)',
      '(Total for Question 5 = 6 marks)'
    ]
  ]));
  fs.writeFileSync(path.join(papersDir, 'break_ms.pdf'), makePdfPages([
    [
      'Question',
      'number Answer Notes Marks',
      '3 (a) water (1)',
      '(b) ruler (2)'
    ],
    [
      'Page 2 Turn over',
      'Question',
      'number Answer Notes Marks',
      '(c) loss of water (3)',
      '(Total for Question 3 = 6 marks)',
      '4 (a) (i) mean value (1)'
    ],
    [
      'Page 3 Turn over',
      'Question',
      'number Answer Notes Marks',
      '(ii) pattern explained (2)',
      '(b) improvement (1)',
      '(Total for Question 4 = 4 marks)',
      '5 (a) food group (1)',
      '(b) example (1)'
    ],
    [
      'Page 4 Turn over',
      'Question',
      'number Answer Notes Marks',
      '(c) (i) table filled (1)',
      '(ii) result explained (2)',
      '(d) conclusion (1)',
      '(Total for Question 5 = 6 marks)'
    ]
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
    await page.click('[data-action="go"][data-view="pastpapers"]');
    await page.waitForSelector('#pp-question-file', { timeout: 15000 });
    await page.selectOption('#pp-question-file', 'break_qp.pdf');
    await page.waitForFunction(function () { const s = document.getElementById('pp-scheme-file'); return s && s.value.length > 0; }, null, { timeout: 8000 });
    await page.click('[data-action="ppOpenPaper"]');
    await page.waitForFunction(function () { const c = document.getElementById('pp-canvas'); return c && c.width > 100 && c.height > 100; }, null, { timeout: 30000 });

    async function ask(qNum, expectedLabels, expectedSchemePages) {
      await page.fill('#pp-qnum', qNum);
      await page.waitForFunction(function (labels) {
        const P = window.PastPapersUI.state;
        return P.partMode && P.parts && P.parts.length === labels.length && P.parts.every(function (p, i) { return p.label === labels[i] && (p.skipped || p.schemeText); });
      }, expectedLabels, { timeout: 30000 });
      const got = await page.evaluate(function () {
        const P = window.PastPapersUI.state;
        return {
          page: P.page,
          activePart: P.activePart,
          highlight: P.pageHighlightLabel,
          parts: P.parts.map(function (p) { return { label: p.label, marks: p.marksAvailable, schemePage: p.schemePage, schemeText: p.schemeText, error: p.error || '', startPage: p.startPageIndex, endPage: p.endPageIndex }; })
        };
      });
      assert.deepEqual(got.parts.map(function (p) { return p.label; }), expectedLabels);
      assert.deepEqual(got.parts.map(function (p) { return p.schemePage; }), expectedSchemePages);
      got.parts.forEach(function (p) { assert.equal(p.error, '', p.label + ' has a scheme error'); });
      return got;
    }

    const q3 = await ask('3', ['3(a)', '3(b)', '3(c)'], [1, 1, 2]);
    assert.match(q3.parts[2].schemeText, /loss of water/);
    assert.equal(q3.parts[2].startPage, 1, '3(c) starts on page 2');
    await page.waitForFunction(function () { const P = window.PastPapersUI.state; return P.pageHighlightLabel === '3(a)'; }, null, { timeout: 15000 });
    await page.fill('[data-pp-part="3(c)"] textarea', 'Water loss through leaves.');
    await page.click('[data-action="ppNextPage"]');
    await page.waitForFunction(function () { const P = window.PastPapersUI.state; return P.page === 2; }, null, { timeout: 10000 });
    await page.click('[data-pp-part="3(c)"] [data-action="ppSelectPart"]');
    await page.waitForFunction(function () { const P = window.PastPapersUI.state; return P.activePart === 2 && P.pageHighlightLabel === '3(c)'; }, null, { timeout: 15000 });
    const afterPageTurn = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      return { page: P.page, partCount: P.parts.length, answer: P.parts[2].answer, activeLabel: P.parts[P.activePart].label, highlight: P.pageHighlightLabel, schemePage: P.parts[2].schemePage };
    });
    assert.equal(afterPageTurn.page, 2);
    assert.equal(afterPageTurn.partCount, 3, 'turning the page keeps all parts');
    assert.equal(afterPageTurn.answer, 'Water loss through leaves.', 'turning the page keeps the typed answer');
    assert.equal(afterPageTurn.activeLabel, '3(c)');
    assert.equal(afterPageTurn.highlight, '3(c)', '3(c) is highlighted on the page it starts');
    assert.equal(afterPageTurn.schemePage, 2);

    const q4 = await ask('4', ['4(a)(i)', '4(a)(ii)', '4(b)'], [2, 3, 3]);
    assert.match(q4.parts[1].schemeText, /pattern explained/);
    assert.equal(q4.parts[1].startPage, 2, '4(a)(ii) starts on page 3');
    await page.click('[data-action="ppNextPage"]');
    await page.waitForFunction(function () { const P = window.PastPapersUI.state; return P.page === 3; }, null, { timeout: 10000 });
    await page.click('[data-pp-part="4(a)(ii)"] [data-action="ppSelectPart"]');
    await page.waitForFunction(function () { const P = window.PastPapersUI.state; return P.activePart === 1 && P.pageHighlightLabel === '4(a)(ii)'; }, null, { timeout: 15000 });

    const q5 = await ask('5', ['5(a)', '5(b)', '5(c)(i)', '5(c)(ii)', '5(d)'], [3, 3, 4, 4, 4]);
    assert.match(q5.parts[3].schemeText, /result explained/);
    assert.equal(q5.parts[2].startPage, 3, '5(c)(i) starts on page 4');
    assert.equal(q5.parts[3].startPage, 3, '5(c)(ii) starts on page 4');
    await page.click('[data-action="ppNextPage"]');
    await page.waitForFunction(function () { const P = window.PastPapersUI.state; return P.page === 4; }, null, { timeout: 10000 });
    await page.click('[data-pp-part="5(c)(ii)"] [data-action="ppSelectPart"]');
    await page.waitForFunction(function () { const P = window.PastPapersUI.state; return P.activePart === 3 && P.pageHighlightLabel === '5(c)(ii)'; }, null, { timeout: 15000 });
    const finalView = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      const cards = Array.prototype.slice.call(document.querySelectorAll('.pp-part-card'));
      return {
        page: P.page,
        labels: P.parts.map(function (p) { return p.label; }),
        activeLabel: P.parts[P.activePart].label,
        highlight: P.pageHighlightLabel,
        schemePages: P.parts.map(function (p) { return p.schemePage; }),
        cardLabels: cards.map(function (c) { return c.getAttribute('data-pp-part'); })
      };
    });
    assert.equal(finalView.page, 4);
    assert.deepEqual(finalView.labels, ['5(a)', '5(b)', '5(c)(i)', '5(c)(ii)', '5(d)']);
    assert.deepEqual(finalView.cardLabels, ['5(a)', '5(b)', '5(c)(i)', '5(c)(ii)', '5(d)']);
    assert.deepEqual(finalView.schemePages, [3, 3, 4, 4, 4]);
    assert.equal(finalView.activeLabel, '5(c)(ii)');
    assert.equal(finalView.highlight, '5(c)(ii)');
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ ok: true, q3: q3.parts.map(function (p) { return p.label + '@' + p.schemePage; }), q4: q4.parts.map(function (p) { return p.label + '@' + p.schemePage; }), q5: finalView, afterPageTurn: afterPageTurn, errors: errors }, null, 2));
  } finally {
    await app.close();
  }
})().catch(function (e) { console.error(e && e.stack ? e.stack : e); process.exit(1); });
