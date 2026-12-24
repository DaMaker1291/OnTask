'use strict';
/*
 * Round 46 UI check: a paper question splits into its printed parts, each part
 * has its own marks and answer box, and drawing parts are skipped with a plain
 * reason and no answer box. Run under a virtual display:
 *   .tools/run-with-display.sh node tests/ui/round46-parts.js
 */
const path = require('path');
const fs = require('fs');
const os = require('os');
const assert = require('assert');
const { _electron: electron } = require('playwright-core');

const ROOT = path.resolve(__dirname, '..', '..');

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
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r46-ui-data-'));
  const papersDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r46-ui-papers-'));
  fs.writeFileSync(path.join(dataDir, 'past-paper-mode.json'), JSON.stringify({ lastFolder: papersDir }));
  fs.writeFileSync(path.join(papersDir, 'parts_qp.pdf'), makePdf([
    '1 A student investigates ionic compounds and group 1 metals.',
    '1(a)(i) State two properties of ionic compounds. (2 marks)',
    '1(a)(ii) Explain why magnesium has a high melting point. (3 marks)',
    '1(b) Draw the apparatus for the reaction. (2 marks)',
    '1(c) Describe the trend in reactivity down group 1. (4 marks)',
    '2(a) Complete the diagram by labelling the parts of the cell. (3 marks)',
    '2(b) A student plots the points on a graph. Explain what the graph shows. (2 marks)'
  ]));
  fs.writeFileSync(path.join(papersDir, 'parts_ms.pdf'), makePdf([
    '1(a)(i) State two properties of ionic compounds',
    '• high melting point (1)',
    '• conducts electricity when molten (1)',
    '1(a)(ii) Explain why magnesium has a high melting point',
    '• giant ionic lattice (1)',
    '• strong electrostatic attraction (1)',
    '• much energy needed to break bonds (1)',
    '1(b) Draw the apparatus for the reaction',
    '• labelled apparatus (2)',
    '1(c) Describe the trend in reactivity down group 1',
    '• reactivity increases down the group (2)',
    '• outer electron further from nucleus (2)',
    'Total 11',
    '2(a) Complete the diagram by labelling the parts of the cell',
    '• labelled cell (3)',
    '2(b) A student plots the points on a graph. Explain what the graph shows',
    '• line of best fit (1)',
    '• describes trend (1)'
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
    await page.selectOption('#pp-question-file', 'parts_qp.pdf');
    await page.waitForFunction(function () { const s = document.getElementById('pp-scheme-file'); return s && s.value.length > 0; }, null, { timeout: 8000 });
    await page.click('[data-action="ppOpenPaper"]');
    await page.waitForFunction(function () { const c = document.getElementById('pp-canvas'); return c && c.width > 100 && c.height > 100; }, null, { timeout: 30000 });
    await page.waitForFunction(function () {
      const P = window.PastPapersUI.state;
      return P.partMode && P.parts && P.parts.length === 4 && P.parts.every(function (p) { return p.skipped || p.schemeText; });
    }, null, { timeout: 30000 });
    await page.waitForTimeout(500);

    const view = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      const cards = Array.prototype.slice.call(document.querySelectorAll('.pp-part-card'));
      const bodyText = document.body.innerText;
      return {
        parts: P.parts.map(function (p) {
          return { label: p.label, marks: p.marksAvailable, skipped: p.skipped, skipReason: p.skipReason, schemeText: p.schemeText };
        }),
        cardLabels: cards.map(function (c) { return c.getAttribute('data-pp-part'); }),
        cardsWithTextarea: cards.map(function (c) { return !!c.querySelector('textarea[data-input="ppPartAnswer"]'); }),
        cardsWithMarkBtn: cards.map(function (c) { return !!c.querySelector('[data-action="ppMarkPart"]'); }),
        skippedText: (document.querySelector('.pp-part-card.is-skipped') || {}).innerText || '',
        cardTexts: cards.map(function (c) { return c.innerText; }),
        bodyHasScheme: /high melting point \(1\)|giant ionic lattice|reactivity increases down the group|Total 11/.test(bodyText),
        activePart: P.activePart,
        pageHighlightLabel: P.pageHighlightLabel,
        hasPdfSchemeCanvas: !!document.getElementById('pp-scheme-canvas')
      };
    });

    assert.deepEqual(view.parts.map(function (p) { return p.label; }), ['1(a)(i)', '1(a)(ii)', '1(b)', '1(c)']);
    assert.deepEqual(view.parts.map(function (p) { return p.marks; }), [2, 3, 2, 4]);
    assert.deepEqual(view.parts.map(function (p) { return p.skipped; }), [false, false, true, false]);
    assert.equal(view.parts[2].skipReason, 'Needs a drawing, so it is skipped.');
    for (let i = 0; i < 4; i += 1) {
      if (i === 2) continue;
      assert.match(view.parts[i].schemeText, /1\(/);
    }
    assert.match(view.parts[0].schemeText, /high melting point/);
    assert.doesNotMatch(view.parts[0].schemeText, /giant ionic lattice/);
    assert.match(view.parts[1].schemeText, /giant ionic lattice/);
    assert.doesNotMatch(view.parts[1].schemeText, /reactivity increases/);
    assert.match(view.parts[3].schemeText, /reactivity increases/);
    assert.doesNotMatch(view.parts[3].schemeText, /Total 11/);
    assert.equal(view.parts[2].schemeText, '', 'the skipped drawing part has no scheme text');

    assert.deepEqual(view.cardLabels, ['1(a)(i)', '1(a)(ii)', '1(b)', '1(c)']);
    assert.deepEqual(view.cardsWithTextarea, [true, true, false, true], 'written parts have answer boxes; skipped part does not');
    assert.deepEqual(view.cardsWithMarkBtn, [true, true, false, true], 'written parts have mark buttons; skipped part does not');
    assert.match(view.skippedText, /Needs a drawing, so it is skipped\./);
    assert.doesNotMatch(view.skippedText, /Your answer for/);
    assert.match(view.cardTexts[0], /2 marks/);
    assert.match(view.cardTexts[1], /3 marks/);
    assert.match(view.cardTexts[3], /4 marks/);
    assert.equal(view.bodyHasScheme, false, 'no part scheme text is in the page DOM before marking');
    assert.equal(view.hasPdfSchemeCanvas, false, 'no scheme page canvas before marking');
    assert.equal(view.activePart, 0);
    assert.equal(view.pageHighlightLabel, '1(a)(i)', 'active part lines are highlighted on the paper page');

    // Select part 1(c): the page highlight moves to that part.
    await page.click('.pp-part-card[data-pp-part="1(c)"] [data-action="ppSelectPart"]');
    await page.waitForFunction(function () { return window.PastPapersUI.state.activePart === 3 && window.PastPapersUI.state.pageHighlightLabel === '1(c)'; }, null, { timeout: 15000 });
    const switched = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      return { activePart: P.activePart, highlight: P.pageHighlightLabel, activeLabel: (document.querySelector('.pp-part-card.is-active') || {}).getAttribute('data-pp-part') };
    });
    assert.equal(switched.activePart, 3);
    assert.equal(switched.highlight, '1(c)');
    assert.equal(switched.activeLabel, '1(c)');

    // Simulate a marked result for 1(a)(i): only that part's page and scheme text are shown.
    const result = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      const part = P.parts[0];
      part.result = {
        paperName: P.questionFile, schemeName: P.schemeFile, page: 1,
        schemePage: part.schemePage, schemePageCount: part.schemePageCount,
        questionNumber: part.label, questionText: part.questionText,
        markSchemeText: part.schemeText, answer: 'High melting point and conducts when molten.',
        marksAwarded: 2, marksAvailable: 2, earned: [], missed: [], why: [],
        savedAt: new Date().toISOString()
      };
      P.result = part.result; P.resultPart = 0;
      window.renderApp();
      const panel = document.querySelector('.pp-official .pp-scheme-pre');
      return {
        title: (document.querySelector('#pp-result-title') || {}).textContent || '',
        text: panel ? panel.textContent : '',
        hasSchemeCanvas: !!document.getElementById('pp-scheme-canvas'),
        partSchemeVisible: /high melting point/.test(document.body.innerText)
      };
    });
    assert.match(result.title, /2 \/ 2 marks/);
    assert.equal(result.hasSchemeCanvas, true, 'marked part shows its scheme page canvas');
    assert.match(result.text, /high melting point/);
    assert.doesNotMatch(result.text, /giant ionic lattice/, 'scheme text is only for the marked part');
    assert.doesNotMatch(result.text, /reactivity increases/);
    assert.equal(result.partSchemeVisible, true);

    // Back to the paper: the other parts keep their scheme hidden; only the marked part has a result button.
    await page.click('[data-action="ppBackToPaper"]');
    await page.waitForFunction(function () { const c = document.getElementById('pp-canvas'); return c && c.width > 100 && c.height > 100; }, null, { timeout: 30000 });
    await page.waitForFunction(function () { const P = window.PastPapersUI.state; return P.partMode && P.parts.length === 4 && P.parts[0].result; }, null, { timeout: 15000 });
    const back = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      const cards = Array.prototype.slice.call(document.querySelectorAll('.pp-part-card'));
      return {
        viewButtons: cards.map(function (c) { return !!c.querySelector('[data-action="ppViewPartResult"]'); }),
        hasSchemeCanvas: !!document.getElementById('pp-scheme-canvas'),
        bodyHasScheme: /high melting point \(1\)|giant ionic lattice|reactivity increases down the group/.test(document.body.innerText)
      };
    });
    assert.deepEqual(back.viewButtons, [true, false, false, false], 'only the marked part has a view-result button');
    assert.equal(back.hasSchemeCanvas, false);
    assert.equal(back.bodyHasScheme, false, 'scheme text stays hidden until a marked result is opened');

    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ ok: true, view: view, switched: switched, result: result, back: back, errors: errors }, null, 2));
  } finally {
    await app.close();
  }
})().catch(function (e) { console.error(e && e.stack ? e.stack : e); process.exit(1); });
