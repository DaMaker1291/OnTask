'use strict';
/*
 * Round 47 UI check: real 2CR-style tail-only mark scheme tree, total line
 * marks, clicking part c highlights and stays on part c without scrolling,
 * and a marked part keeps its badge and view-result button after going back.
 * Run under a virtual display:
 *   .tools/run-with-display.sh node tests/ui/round47-parts.js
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
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r47-ui-data-'));
  const papersDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r47-ui-papers-'));
  fs.writeFileSync(path.join(dataDir, 'past-paper-mode.json'), JSON.stringify({ lastFolder: papersDir }));
  // Extra pairs make the library tall enough to check scroll position.
  for (let i = 1; i <= 6; i += 1) {
    fs.writeFileSync(path.join(papersDir, 'extra' + i + '_qp.pdf'), makePdf(['1 Extra question ' + i + '. (1 mark)']));
    fs.writeFileSync(path.join(papersDir, 'extra' + i + '_ms.pdf'), makePdf(['1 Extra answer ' + i + ' (1)']));
  }
  fs.writeFileSync(path.join(papersDir, 'parts_qp.pdf'), makePdf([
    '1 Substances can exist as solids, liquids or gases.',
    '(a) (i) Give the change of state that occurs when a substance melts.',
    '(1)',
    '....................................................................................................................................................',
    '(ii) Complete the word equation for the sublimation of iodine.',
    'iodine (s) -> iodine (...........)',
    '(1)',
    '....................................................................................................................................................',
    '(b) The circle in the diagram represents a particle.',
    'Complete the diagram to show the arrangement of particles in a gas.',
    '(1)',
    '(c) The table lists some statements about particles.',
    'Place ticks in boxes to show which two statements are correct for',
    'water particles.',
    '(2)',
    '(Total for Question 1 = 5 marks)'
  ]));
  // Real 2CR scheme shape: full label once, then only (ii), (b), (c).
  fs.writeFileSync(path.join(papersDir, 'parts_ms.pdf'), makePdf([
    'Question',
    'number Answer Notes Marks',
    '1 (a) (i) (from) solid to liquid 1',
    '(ii) iodine (s) -> iodine (g )',
    '1',
    '(b) (diagram showing) particles well spread out with',
    'none touching',
    '1',
    '(c)',
    'Statement Tick',
    'the particles only vibrate',
    'the particles move randomly',
    'tick in 4th box (1)',
    'tick in 5th box (1)',
    '(Total for Question 1 = 5)',
    '2 (a) (i) First part of question 2 (1)'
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
    await page.waitForFunction(function () {
      const P = window.PastPapersUI.state;
      return P.pageHighlightLabel === '1(a)(i)';
    }, null, { timeout: 15000 });

    const view = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      const cards = Array.prototype.slice.call(document.querySelectorAll('.pp-part-card'));
      return {
        parts: P.parts.map(function (p) {
          return { label: p.label, marks: p.marksAvailable, skipped: p.skipped, skipReason: p.skipReason, schemeText: p.schemeText, error: p.error || '' };
        }),
        cardLabels: cards.map(function (c) { return c.getAttribute('data-pp-part'); }),
        cardsWithTextarea: cards.map(function (c) { return !!c.querySelector('textarea[data-input="ppPartAnswer"]'); }),
        cardsWithMarkBtn: cards.map(function (c) { return !!c.querySelector('[data-action="ppMarkPart"]'); }),
        errorsInCards: cards.map(function (c) { return /band .* was not found/.test(c.innerText); }),
        bodyHasScheme: /tick in 4th box|solid to liquid 1|Total for Question 1/.test(document.body.innerText)
      };
    });
    assert.deepEqual(view.parts.map(function (p) { return p.label; }), ['1(a)(i)', '1(a)(ii)', '1(b)', '1(c)']);
    assert.deepEqual(view.parts.map(function (p) { return p.marks; }), [1, 1, 1, 2], '1(c) is 2 marks, not the total line 5');
    assert.deepEqual(view.parts.map(function (p) { return p.skipped; }), [false, false, true, false]);
    assert.equal(view.parts[2].skipReason, 'Needs a drawing, so it is skipped.');
    view.parts.forEach(function (p) { assert.equal(p.error, '', p.label + ' has no band error'); });
    assert.match(view.parts[0].schemeText, /1 \(a\) \(i\) \(from\) solid to liquid 1/);
    assert.doesNotMatch(view.parts[0].schemeText, /\(ii\) iodine/);
    assert.match(view.parts[1].schemeText, /\(ii\) iodine \(s\) -> iodine \(g \)/, 'tail-only (ii) band found');
    assert.doesNotMatch(view.parts[1].schemeText, /solid to liquid/);
    assert.match(view.parts[3].schemeText, /tick in 4th box \(1\)/);
    assert.doesNotMatch(view.parts[3].schemeText, /Total for Question 1/, 'total line excluded from the part scheme');
    assert.equal(view.parts[2].schemeText, '', 'skipped drawing part has no scheme text');
    assert.deepEqual(view.cardLabels, ['1(a)(i)', '1(a)(ii)', '1(b)', '1(c)']);
    assert.deepEqual(view.cardsWithTextarea, [true, true, false, true]);
    assert.deepEqual(view.cardsWithMarkBtn, [true, true, false, true]);
    assert.deepEqual(view.errorsInCards, [false, false, false, false]);
    assert.equal(view.bodyHasScheme, false, 'no scheme text or total line is shown before marking');

    const initialHighlight = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      const canvas = document.getElementById('pp-canvas');
      const ctx = canvas.getContext('2d');
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let minY = canvas.height, maxY = -1, count = 0;
      for (let y = 0; y < canvas.height; y += 1) {
        for (let x = 0; x < canvas.width; x += 1) {
          const i = (y * canvas.width + x) * 4;
          const r = data[i], g = data[i + 1], b = data[i + 2];
          if (b > r + 25 && b > 150 && g > r + 10) {
            count += 1;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      return { activePart: P.activePart, highlight: P.pageHighlightLabel, count: count, minY: minY, maxY: maxY, height: canvas.height };
    });
    assert.equal(initialHighlight.activePart, 0);
    assert.equal(initialHighlight.highlight, '1(a)(i)');
    assert.ok(initialHighlight.count > 500, 'the active part is really drawn on the paper canvas: ' + JSON.stringify(initialHighlight));

    // Put the part c card in view, record the scroll, then click it.
    const before = await page.evaluate(function () {
      const btn = document.querySelector('.pp-part-card[data-pp-part="1(c)"] [data-action="ppSelectPart"]');
      btn.scrollIntoView({ block: 'center' });
      const wrap = document.querySelector('.main-wrap');
      return { scrollTop: wrap.scrollTop, scrollHeight: wrap.scrollHeight, clientHeight: wrap.clientHeight };
    });
    assert.ok(before.scrollTop > 20, 'the page is tall enough to scroll: ' + JSON.stringify(before));
    await page.click('.pp-part-card[data-pp-part="1(c)"] [data-action="ppSelectPart"]');
    await page.waitForFunction(function () {
      const P = window.PastPapersUI.state;
      return P.activePart === 3 && P.pageHighlightLabel === '1(c)';
    }, null, { timeout: 15000 });
    await page.waitForTimeout(600);
    const after = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      const canvas = document.getElementById('pp-canvas');
      const ctx = canvas.getContext('2d');
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let minY = canvas.height, maxY = -1, count = 0;
      for (let y = 0; y < canvas.height; y += 1) {
        for (let x = 0; x < canvas.width; x += 1) {
          const i = (y * canvas.width + x) * 4;
          const r = data[i], g = data[i + 1], b = data[i + 2];
          if (b > r + 25 && b > 150 && g > r + 10) {
            count += 1;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      const wrap = document.querySelector('.main-wrap');
      const card = document.querySelector('.pp-part-card.is-active');
      const note = document.querySelector('.pp-active-part-note');
      return {
        activePart: P.activePart,
        highlight: P.pageHighlightLabel,
        activeLabel: card ? card.getAttribute('data-pp-part') : '',
        note: note ? note.textContent : '',
        scrollTop: wrap.scrollTop,
        count: count,
        minY: minY,
        maxY: maxY,
        height: canvas.height
      };
    });
    assert.equal(after.activePart, 3, 'active part stays on 1(c)');
    assert.equal(after.highlight, '1(c)', 'active highlight stays on 1(c)');
    assert.equal(after.activeLabel, '1(c)');
    assert.match(after.note, /Highlighted on the page: 1\(c\)/);
    assert.ok(Math.abs(after.scrollTop - before.scrollTop) <= 2, 'scroll does not jump: before=' + before.scrollTop + ' after=' + after.scrollTop);
    assert.ok(after.count > 500, 'part c is really drawn on the paper canvas: ' + JSON.stringify(after));
    assert.ok(after.minY > initialHighlight.minY + 30, 'the highlight moved down the page to part c: ' + JSON.stringify({ initial: initialHighlight, c: after }));
    assert.ok(after.minY < after.height, 'part c highlight is inside the page');

    // Simulate a marked result for 1(a)(i), open it, then go back to the parts.
    await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      const part = P.parts[0];
      part.answer = 'It changes from solid to liquid.';
      part.result = {
        paperName: P.questionFile, schemeName: P.schemeFile, page: 1,
        schemePage: part.schemePage, schemePageCount: part.schemePageCount,
        questionNumber: part.label, questionText: part.questionText,
        markSchemeText: part.schemeText, answer: part.answer,
        marksAwarded: 1, marksAvailable: 1,
        earned: [{ point: '(from) solid to liquid', quote: 'solid to liquid', marks: 1 }], missed: [], why: [],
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
      const title = (document.querySelector('#pp-result-title') || {}).textContent || '';
      const pre = document.querySelector('.pp-official .pp-scheme-pre');
      return { title: title, schemeText: pre ? pre.textContent : '', hasCanvas: !!document.getElementById('pp-scheme-canvas') };
    });
    assert.match(resultScreen.title, /1 \/ 1 marks/);
    assert.match(resultScreen.schemeText, /1 \(a\) \(i\) \(from\) solid to liquid 1/);
    assert.equal(resultScreen.hasCanvas, true);

    await page.click('[data-action="ppBackToPaper"]');
    await page.waitForFunction(function () { const c = document.getElementById('pp-canvas'); return c && c.width > 100 && c.height > 100; }, null, { timeout: 30000 });
    await page.waitForFunction(function () { const P = window.PastPapersUI.state; return P.partMode && P.parts.length === 4 && P.parts[0].result; }, null, { timeout: 15000 });
    const back = await page.evaluate(function () {
      const cards = Array.prototype.slice.call(document.querySelectorAll('.pp-part-card'));
      const first = cards[0];
      return {
        badges: cards.map(function (c) { const b = c.querySelector('.badge.is-done'); return b ? b.textContent.trim() : ''; }),
        viewButtons: cards.map(function (c) { return !!c.querySelector('[data-action="ppViewPartResult"]'); }),
        firstAnswer: (first.querySelector('textarea') || {}).value || '',
        hasSchemeCanvas: !!document.getElementById('pp-scheme-canvas'),
        bodyHasScheme: /tick in 4th box|\(from\) solid to liquid 1/.test(document.body.innerText)
      };
    });
    assert.deepEqual(back.badges, ['Marked 1 / 1', '', '', ''], 'the marked part keeps its badge after going back');
    assert.deepEqual(back.viewButtons, [true, false, false, false], 'the marked part keeps its view-result button');
    assert.equal(back.firstAnswer, 'It changes from solid to liquid.', 'the answer stays in the box');
    assert.equal(back.hasSchemeCanvas, false);
    assert.equal(back.bodyHasScheme, false, 'scheme text stays hidden until the button is pressed');

    await page.click('.pp-part-card[data-pp-part="1(a)(i)"] [data-action="ppViewPartResult"]');
    await page.waitForFunction(function () {
      const c = document.getElementById('pp-scheme-canvas');
      return !!c && c.width > 100 && c.height > 100;
    }, null, { timeout: 30000 });
    const reopened = await page.evaluate(function () {
      const title = (document.querySelector('#pp-result-title') || {}).textContent || '';
      const pre = document.querySelector('.pp-official .pp-scheme-pre');
      return { title: title, schemeText: pre ? pre.textContent : '', hasCanvas: !!document.getElementById('pp-scheme-canvas') };
    });
    assert.match(reopened.title, /1 \/ 1 marks/, 'the button reopens the result');
    assert.match(reopened.schemeText, /1 \(a\) \(i\) \(from\) solid to liquid 1/, 'the button reopens the part scheme');
    assert.equal(reopened.hasCanvas, true, 'the scheme page is shown again');

    assert.deepEqual(errors, []);
    await page.screenshot({ path: path.join(ROOT, 'out', 'r47-parts-highlight.png'), fullPage: false });
    console.log(JSON.stringify({ ok: true, view: view, initialHighlight: initialHighlight, before: before, after: after, resultScreen: resultScreen, back: back, reopened: reopened, errors: errors }, null, 2));
  } finally {
    await app.close();
  }
})().catch(function (e) { console.error(e && e.stack ? e.stack : e); process.exit(1); });
