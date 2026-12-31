'use strict';
/*
 * Round 50 UI check: a synthetic photo-scan Biology trial paper with Q1 on
 * page 2, Q2 parts with own bracket marks and Q3 at the top of page 3. The
 * renderer must use offline OCR, find Q1, drop duplicates, keep marks 1/2/3/4,
 * keep Q3 out of Q2, hide the mark scheme before marking, and reopen from cache.
 * Run under a virtual display:
 *   .tools/run-with-display.sh node tests/ui/round50-scan.js
 */
const path = require('path');
const fs = require('fs');
const os = require('os');
const assert = require('assert');
const { _electron: electron } = require('playwright-core');

const ROOT = path.resolve(__dirname, '..', '..');

function makeImagePdf(pages) {
  const jpegs = pages.map(function (p) {
    return Buffer.from(String(p.jpegBase64).replace(/^data:image\/jpeg;base64,/, ''), 'base64');
  });
  const n = pages.length;
  const pageIds = [], imgIds = [], contentIds = [];
  let nextId = 3;
  for (let i = 0; i < n; i += 1) { pageIds.push(nextId++); imgIds.push(nextId++); contentIds.push(nextId++); }
  const total = nextId - 1;
  const parts = [];
  const offsets = [0];
  let length = 0;
  function push(buf) { parts.push(buf); length += buf.length; }
  function text(s) { push(Buffer.from(s, 'binary')); }
  function obj(num, body, stream) {
    offsets[num] = length;
    text(num + ' 0 obj\n');
    if (stream) {
      text('<< ' + body + ' /Length ' + stream.length + ' >>\nstream\n');
      push(stream);
      text('\nendstream\n');
    } else text(body + '\n');
    text('endobj\n');
  }
  text('%PDF-1.4\n');
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, '<< /Type /Pages /Kids [' + pageIds.map(function (id) { return id + ' 0 R'; }).join(' ') + '] /Count ' + n + ' >>');
  for (let i = 0; i < n; i += 1) {
    const content = Buffer.from('q 595 0 0 842 0 0 cm /Im' + i + ' Do Q\n', 'ascii');
    obj(pageIds[i], '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im' + i + ' ' + imgIds[i] + ' 0 R >> >> /Contents ' + contentIds[i] + ' 0 R >>');
    obj(imgIds[i], '/Type /XObject /Subtype /Image /Width ' + pages[i].width + ' /Height ' + pages[i].height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode', jpegs[i]);
    obj(contentIds[i], '', content);
  }
  const xref = length;
  text('xref\n0 ' + (total + 1) + '\n0000000000 65535 f \n');
  for (let i = 1; i <= total; i += 1) text(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
  text('trailer\n<< /Size ' + (total + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
  return Buffer.concat(parts);
}

(async function main() {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r50-scan-data-'));
  const papersDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ontask-r50-scan-papers-'));
  fs.writeFileSync(path.join(dataDir, 'past-paper-mode.json'), JSON.stringify({ lastFolder: papersDir }));
  const app = await electron.launch({
    executablePath: path.join(ROOT, 'node_modules', 'electron', 'dist', 'electron'),
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--user-data-dir=' + path.join(dataDir, 'profile'), ROOT],
    env: { ...process.env, ELECTRON_DISABLE_SANDBOX: '1', ONTASK_TEST_MODE: '1', ONTASK_DATA_DIR: dataDir, ONTASK_SEED: 'demo' },
    timeout: 60000
  });
  try {
    const page = await app.firstWindow();
    const errors = [];
    page.on('console', function (m) { if (m.type() === 'error') errors.push('console: ' + m.text()); });
    page.on('pageerror', function (e) { errors.push('pageerror: ' + e.message); });
    await page.waitForSelector('.app-shell', { timeout: 90000 });
    await page.click('[data-action="go"][data-view="pastpapers"]');
    await page.waitForSelector('[data-action="ppRefreshFolder"]', { timeout: 15000 });

    async function drawPage(rows) {
      return page.evaluate(function (lines) {
        const c = document.createElement('canvas');
        c.width = 1240; c.height = 1754;
        const x = c.getContext('2d');
        x.fillStyle = '#f4f3ee'; x.fillRect(0, 0, c.width, c.height);
        x.fillStyle = '#111111'; x.textBaseline = 'alphabetic';
        lines.forEach(function (r) {
          x.font = (r.bold ? 'bold ' : '') + (r.size || 38) + 'px Arial';
          x.textAlign = r.right ? 'right' : 'left';
          x.fillText(r.text, r.right ? 1140 : (r.x || 100), r.y || 200);
        });
        return c.toDataURL('image/jpeg', 0.93);
      }, rows);
    }
    const qpPages = [
      await drawPage([
        { text: 'Biology Trial Paper 1 2023', x: 100, y: 220, size: 46, bold: true },
        { text: 'Time allowed: 1 hour 45 minutes', x: 100, y: 310, size: 36 },
        { text: 'Answer all questions.', x: 100, y: 380, size: 36 },
        { text: 'Trial examination paper', x: 100, y: 450, size: 36 }
      ]),
      await drawPage([
        { text: 'Do not write outside the box', x: 100, y: 80, size: 28 },
        { text: '2', x: 1140, y: 80, size: 28, right: true },
        { text: '1', x: 100, y: 180, size: 44, bold: true },
        { text: 'The diagram shows a plant cell.', x: 100, y: 250 },
        { text: 'Name the part labelled X. (2)', x: 100, y: 320 },
        { text: '2', x: 100, y: 425, size: 44, bold: true },
        { text: 'A student investigated osmosis in potato cells.', x: 100, y: 495 },
        { text: '2(a)(i) State what is meant by osmosis. (1)', x: 100, y: 575, size: 35 },
        { text: '2(a)(ii) Describe how the student could measure', x: 100, y: 650, size: 35 },
        { text: 'the mass of the potato. (2)', x: 140, y: 700, size: 35 },
        { text: '2(a)(iii) Explain the change in mass of the potato', x: 100, y: 785, size: 35 },
        { text: 'in pure water. (3)', x: 140, y: 835, size: 35 },
        { text: '2(b) Explain why the potato lost mass', x: 100, y: 920, size: 35 },
        { text: 'in the salt solution. (4)', x: 140, y: 970, size: 35 },
        { text: 'Turn over', x: 100, y: 1650, size: 28 }
      ]),
      await drawPage([
        { text: 'Do not write outside the box', x: 100, y: 80, size: 28 },
        { text: '3', x: 1140, y: 80, size: 28, right: true },
        { text: '3', x: 100, y: 180, size: 44, bold: true },
        { text: 'The graph shows the results.', x: 100, y: 250 },
        { text: '(5)', x: 100, y: 320 },
        { text: 'Turn over', x: 100, y: 1650, size: 28 }
      ])
    ];
    const msPage = await drawPage([
      { text: 'Question 1 mark scheme', x: 100, y: 120, size: 40, bold: true },
      { text: '1 (a) cell wall (2)', x: 100, y: 230, size: 35 },
      { text: '2 (a) (i) movement of water through a membrane (1)', x: 100, y: 320, size: 35 },
      { text: '2 (a) (ii) measure mass before and after (2)', x: 100, y: 410, size: 35 },
      { text: '2 (a) (iii) water enters by osmosis so mass increases (3)', x: 100, y: 500, size: 35 },
      { text: '2 (b) water leaves by osmosis so mass decreases (4)', x: 100, y: 590, size: 35 },
      { text: '3 graph shows an upward trend (5)', x: 100, y: 680, size: 35 }
    ]);
    fs.writeFileSync(path.join(papersDir, 'Biology Trial Paper 1 2023.pdf'), makeImagePdf(qpPages.map(function (j) { return { jpegBase64: j, width: 1240, height: 1754 }; })));
    fs.writeFileSync(path.join(papersDir, 'Biology Trial Paper 1 2023 MS.pdf'), makeImagePdf([{ jpegBase64: msPage, width: 1240, height: 1754 }]));

    await page.click('[data-action="ppRefreshFolder"]');
    await page.waitForSelector('#pp-question-file', { timeout: 15000 });
    await page.waitForFunction(function () {
      const s = document.getElementById('pp-question-file');
      return s && Array.prototype.some.call(s.options, function (o) { return o.value === 'Biology Trial Paper 1 2023.pdf'; });
    }, null, { timeout: 15000 });
    await page.selectOption('#pp-question-file', 'Biology Trial Paper 1 2023.pdf');
    await page.waitForFunction(function () { const s = document.getElementById('pp-scheme-file'); return s && s.value === 'Biology Trial Paper 1 2023 MS.pdf'; }, null, { timeout: 10000 });
    const openStart = Date.now();
    await page.click('[data-action="ppOpenPaper"]');
    await page.waitForFunction(function () { const c = document.getElementById('pp-canvas'); return c && c.width > 100 && c.height > 100; }, null, { timeout: 60000 });

    const qpName = 'Biology Trial Paper 1 2023.pdf';
    const msName = 'Biology Trial Paper 1 2023 MS.pdf';
    await page.waitForFunction(function () {
      const P = window.PastPapersUI.state;
      return P.parts && P.parts.length === 1 && P.parts[0].label === '1' && P.parts[0].marksAvailable === 2 && P.parts[0].schemeText;
    }, null, { timeout: 120000 });
    const q1Ms = Date.now() - openStart;

    const q1 = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      return {
        error: P.analysisError || '',
        notice: P.ocrNotice || '',
        sources: Object.assign({}, P.pageSources),
        parts: P.parts.map(function (p) { return { label: p.label, display: p.displayLabel, marks: p.marksAvailable, text: p.questionText, scheme: p.schemeText, schemePage: p.schemePage }; }),
        cards: Array.prototype.slice.call(document.querySelectorAll('.pp-part-card')).map(function (c) { return c.getAttribute('data-pp-part'); }),
        body: document.body.innerText
      };
    });
    assert.equal(q1.error, '');
    assert.match(q1.notice, /Offline OCR read this scanned paper/);
    assert.equal(q1.sources['q:' + qpName + '|2'], 'ocr', 'Q1 page was read by offline OCR');
    assert.equal(q1.sources['q:' + qpName + '|1'], 'ocr');
    assert.equal(q1.parts.length, 1);
    assert.equal(q1.parts[0].label, '1');
    assert.equal(q1.parts[0].marks, 2, 'Q1 keeps its own (2) mark');
    assert.match(q1.parts[0].text, /The diagram shows a plant cell\./);
    assert.match(q1.parts[0].text, /Name the part labelled X\./);
    assert.match(q1.parts[0].scheme, /cell wall/);
    assert.doesNotMatch(q1.body, /cell wall/i, 'mark scheme must stay out of the DOM before marking');
    assert.equal(await page.locator('#pp-mark-btn').isEnabled(), true, 'Q1 can be marked once its own mark is read');

    const q2Start = Date.now();
    await page.fill('#pp-qnum', '2');
    await page.waitForFunction(function () {
      const P = window.PastPapersUI.state;
      return P.parts && P.parts.length === 4 &&
        P.parts.map(function (p) { return p.label; }).join(',') === '2(a)(i),2(a)(ii),2(a)(iii),2(b)' &&
        P.parts.every(function (p) { return p.marksAvailable && p.schemeText; });
    }, null, { timeout: 120000 });
    const q2Ms = Date.now() - q2Start;
    const q2 = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      return {
        error: P.analysisError || '',
        notice: P.ocrNotice || '',
        sources: Object.assign({}, P.pageSources),
        parts: P.parts.map(function (p) { return { label: p.label, display: p.displayLabel, marks: p.marksAvailable, text: p.questionText, scheme: p.schemeText, schemePage: p.schemePage }; }),
        cards: Array.prototype.slice.call(document.querySelectorAll('.pp-part-card')).map(function (c) { return c.getAttribute('data-pp-part'); }),
        body: document.body.innerText
      };
    });
    assert.equal(q2.error, '');
    assert.equal(q2.sources['q:' + qpName + '|3'], 'ocr', 'Q2 continues onto page 3');
    assert.deepEqual(q2.parts.map(function (p) { return p.label; }), ['2(a)(i)', '2(a)(ii)', '2(a)(iii)', '2(b)']);
    assert.deepEqual(q2.parts.map(function (p) { return p.display; }), ['(a)(i)', '(a)(ii)', '(a)(iii)', '(b)']);
    assert.deepEqual(q2.parts.map(function (p) { return p.marks; }), [1, 2, 3, 4]);
    q2.parts.forEach(function (p, i) {
      assert.match(p.text, /A student investigated osmosis in potato cells\./, p.label + ' keeps its own stem');
      assert.doesNotMatch(p.text, /The graph shows the results|\(5\)/, p.label + ' must not include Q3 content');
      assert.ok(p.scheme && p.schemePage === 1, p.label + ' has its own scheme band');
    });
    assert.doesNotMatch(q2.body, /movement of water through a membrane|water enters by osmosis|graph shows an upward trend/i, 'mark scheme stays hidden before marking');
    assert.doesNotMatch(q2.parts[0].text, /2\(a\)\(ii\)|2\(a\)\(iii\)|2\(b\)/);
    assert.doesNotMatch(q2.parts[3].text, /The graph shows/);
    assert.deepEqual(q2.cards, ['2(a)(i)', '2(a)(ii)', '2(a)(iii)', '2(b)']);

    // Q3 must be read from the very top of page 3 with its (5) mark.
    await page.fill('#pp-qnum', '3');
    await page.waitForFunction(function () {
      const P = window.PastPapersUI.state;
      return P.parts && P.parts.length === 1 && P.parts[0].label === '3' && P.parts[0].marksAvailable === 5 && P.parts[0].schemeText;
    }, null, { timeout: 30000 });
    const q3 = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      return { marks: P.parts[0].marksAvailable, text: P.parts[0].questionText, scheme: P.parts[0].schemeText };
    });
    assert.equal(q3.marks, 5);
    assert.match(q3.text, /The graph shows the results\./);
    assert.match(q3.scheme, /upward trend/);

    // Reopen the paper: OCR results must come from the saved cache and be fast.
    await page.click('[data-action="ppOpenPaper"]');
    await page.waitForFunction(function () {
      const P = window.PastPapersUI.state;
      return P.parts && P.parts.length === 1 && P.parts[0].label === '1' && P.pageSources['q:Biology Trial Paper 1 2023.pdf|2'] === 'ocr-cache';
    }, null, { timeout: 30000 });
    const reopen = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      return { sources: Object.assign({}, P.pageSources), parts: P.parts.length };
    });
    assert.equal(reopen.sources['q:Biology Trial Paper 1 2023.pdf|1'], 'ocr-cache');
    assert.equal(reopen.sources['q:Biology Trial Paper 1 2023.pdf|2'], 'ocr-cache');
    assert.equal(reopen.sources['s:Paper 1 TRIAL MS.pdf|1'], undefined);
    assert.equal(reopen.sources['s:' + msName + '|1'], 'ocr-cache');

    const cacheStart = Date.now();
    await page.fill('#pp-qnum', '2');
    await page.waitForFunction(function () {
      const P = window.PastPapersUI.state;
      return P.parts && P.parts.length === 4 && P.parts[0].label === '2(a)(i)' &&
        P.pageSources['q:Biology Trial Paper 1 2023.pdf|3'] === 'ocr-cache' &&
        P.parts.every(function (p) { return p.schemeText && p.marksAvailable; });
    }, null, { timeout: 20000 });
    const cacheMs = Date.now() - cacheStart;
    const cachedSources = await page.evaluate(function () { return Object.assign({}, window.PastPapersUI.state.pageSources); });
    assert.equal(cachedSources['q:Biology Trial Paper 1 2023.pdf|1'], 'ocr-cache');
    assert.equal(cachedSources['q:Biology Trial Paper 1 2023.pdf|2'], 'ocr-cache');
    assert.equal(cachedSources['q:Biology Trial Paper 1 2023.pdf|3'], 'ocr-cache');
    assert.equal(cachedSources['s:' + msName + '|1'], 'ocr-cache');
    assert.ok(cacheMs < 8000, 'cached reopen should not run OCR again (took ' + cacheMs + ' ms)');

    // If OCR is unsure on the paper page or scheme page, the panel must say so
    // instead of showing guessed parts, marks or scheme wording.
    await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      P.pageSources['s:' + 'Biology Trial Paper 1 2023 MS.pdf' + '|1'] = 'ocr-weak';
    });
    await page.fill('#pp-qnum', '1');
    await page.waitForFunction(function () {
      const P = window.PastPapersUI.state;
      return P.parts && P.parts.length === 1 && P.parts[0].error && /not sure it read mark scheme page 1/.test(P.parts[0].error);
    }, null, { timeout: 15000 });
    const weakSchemeUi = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      return { error: P.analysisError || '', scheme: P.schemeText || '', body: document.body.innerText, markDisabled: document.getElementById('pp-mark-btn') ? document.getElementById('pp-mark-btn').disabled : true };
    });
    assert.match(weakSchemeUi.error, /Offline OCR was not sure it read mark scheme page 1/);
    assert.equal(weakSchemeUi.scheme, '');
    assert.equal(weakSchemeUi.markDisabled, true);
    assert.match(weakSchemeUi.body, /Offline OCR was not sure it read mark scheme page 1/);

    await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      P.pageSources['s:Biology Trial Paper 1 2023 MS.pdf|1'] = 'ocr-cache';
      P.pageSources['q:Biology Trial Paper 1 2023.pdf|2'] = 'ocr-weak';
    });
    await page.fill('#pp-qnum', '2');
    await page.waitForFunction(function () {
      const P = window.PastPapersUI.state;
      return P.analysisError && /not sure it read question paper page 2/.test(P.analysisError);
    }, null, { timeout: 15000 });
    const weakQuestionUi = await page.evaluate(function () {
      const P = window.PastPapersUI.state;
      return { error: P.analysisError || '', parts: P.parts.length, question: P.questionText || '', body: document.body.innerText };
    });
    assert.match(weakQuestionUi.error, /Offline OCR was not sure it read question paper page 2/);
    assert.equal(weakQuestionUi.parts, 0, 'no guessed parts are shown when OCR is unsure');
    assert.equal(weakQuestionUi.question, '');
    assert.match(weakQuestionUi.body, /Offline OCR was not sure it read question paper page 2/);

    assert.deepEqual(errors, []);
    console.log(JSON.stringify({
      ok: true,
      q1: 'label 1 = 2 marks on page 2',
      q2: q2.parts.map(function (p) { return p.display + '=' + p.marks; }),
      q3: 'label 3 = 5 marks on page 3',
      cachedSources: { q1: cachedSources['q:Biology Trial Paper 1 2023.pdf|1'], q2: cachedSources['q:Biology Trial Paper 1 2023.pdf|2'], q3: cachedSources['q:Biology Trial Paper 1 2023.pdf|3'], ms: cachedSources['s:' + msName + '|1'] },
      cacheMs: cacheMs,
      firstQ1Ms: q1Ms,
      firstQ2Ms: q2Ms,
      schemeHiddenBeforeMarking: true
    }, null, 2));
  } finally {
    await app.close();
  }
})().catch(function (e) { console.error(e && e.stack ? e.stack : e); process.exit(1); });
