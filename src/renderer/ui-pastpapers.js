'use strict';
/*
 * Round 39: Past papers mode. Real PDFs from a chosen folder, real pdf.js page
 * rendering, a side answer box, strict Groq marking against the real mark
 * scheme, offline saved attempts. No lesson steps, no hints, no invented marks.
 */
/* global api, esc, attr, icon, pageHead, PastPaperMode, pdfjsLib */

(function () {
  const P = {
    loaded: false, loading: false, scanning: false, lastFolder: '', pdfs: [], papers: [], subjects: [], skipped: [], scanSummary: null, subjectFilter: 'all',
    folderError: '', folderTruncated: false, folderTotal: 0, folderLimit: 0,
    questionFile: '', schemeFile: '', pairMessage: '', openBusy: false,
    questionDoc: null, schemeDoc: null, questionDocPath: '', schemeDocPath: '',
    docs: {}, pageTexts: {}, pageSources: {}, page: 1, pageCount: 0, zoom: 1, fitWidth: true,
    qNum: '1', answer: '', answerDraftKey: '',
    questionText: '', marksAvailable: null, marksRaw: '', schemeText: '', schemeLines: [], schemePage: 0, schemePageCount: 0,
    parts: [], partMode: false, activePart: 0, markingPart: -1, resultPart: -1, analysisKey: '', pageHighlightLabel: '', renderedMode: '',
    analysisError: '', analysisToken: 0, analyzeTimer: null, analyzeBusy: false, ocrNotice: '',
    pdfError: '', textLayerMissing: false,
    marking: false, markError: '', saveError: '', result: null, reviewing: false, attempts: [],
    schemeViewPage: 1, schemeViewPageCount: 1, resultSchemeDoc: null, resultSchemeDocPath: '',
    schemeRenderToken: 0, schemeRenderTask: null,
    renderToken: 0, renderTask: null
  };
  window.PastPapersUI = { state: P, actions: {}, forms: {}, changes: {}, inputs: {}, afterRender: afterRender };

  const OCR_CACHE_VERSION = 'r50-1';
  const SCAN_TIMEOUT_MS = 25000;
  const OCR_BUDGET_MS = 40000;
  const SCHEME_OCR_BUDGET_MS = 15000;
  const OCR_PAGE_TIMEOUT_MS = 25000;
  function withTimeout(promise, ms, message) {
    const wait = Math.max(1, Number(ms) || 1000);
    return new Promise(function (resolve, reject) {
      let done = false;
      const timer = setTimeout(function () {
        if (done) return;
        done = true;
        try { Promise.resolve(promise).catch(function () {}); } catch (e) {}
        reject(new Error(message || 'The action took too long.'));
      }, wait);
      Promise.resolve(promise).then(function (value) {
        if (done) return;
        done = true; clearTimeout(timer); resolve(value);
      }, function (err) {
        if (done) return;
        done = true; clearTimeout(timer); reject(err);
      });
    });
  }
  function scanFolderWithTimeout(folder) {
    return withTimeout(api.pastPapersScanFolder(folder), SCAN_TIMEOUT_MS,
      'Scanning the past papers folder took too long. Choose the folder again or refresh the list.');
  }
  function ocrSourceFor(source) { return source === 'ocr' || source === 'ocr-cache' || source === 'ocr-weak'; }

  function base64ToBytes(b64) {
    const bin = atob(String(b64 || ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }
  function basename(p) { return String(p || '').replace(/^.*[\\/]/, '').replace(/\.pdf$/i, ''); }
  function pdfKey(f) { return String(f && (f.rel || f.name) || ''); }
  function pdfLabel(f) {
    if (!f) return '';
    return f.subfolder ? (f.name + ' — ' + f.subfolder) : f.name;
  }
  function pdfNames() { return P.pdfs.map(function (f) { return pdfKey(f); }); }
  function paperNames() {
    return P.pdfs.filter(function (f) { return f && (f.role === 'paper' || f.kind === 'paper'); }).map(pdfKey);
  }
  function schemeNames() {
    return P.pdfs.filter(function (f) { return f && (f.role === 'mark-scheme' || f.kind === 'mark-scheme'); }).map(pdfKey);
  }
  function findPdf(key) { return P.pdfs.find(function (f) { return pdfKey(f) === key; }) || null; }
  function applyScanResult(res) {
    const r = res || {};
    P.lastFolder = r.lastFolder || P.lastFolder || '';
    P.pdfs = Array.isArray(r.files) ? r.files : [];
    P.papers = Array.isArray(r.papers) ? r.papers : [];
    P.subjects = Array.isArray(r.subjects) ? r.subjects : [];
    P.skipped = Array.isArray(r.skipped) ? r.skipped : [];
    P.scanSummary = r.summary || { totalScanned: P.pdfs.length, papersKept: P.papers.length, markSchemesPaired: 0, filesSkipped: P.skipped.length };
    P.folderTruncated = !!r.truncated; P.folderTotal = r.totalFound || P.pdfs.length; P.folderLimit = r.limit || 0;
    if (P.subjectFilter !== 'all' && !P.subjects.some(function (s) { return s.key === P.subjectFilter; })) P.subjectFilter = 'all';
  }
  function resetParts() {
    P.parts = []; P.partMode = false; P.activePart = 0; P.markingPart = -1; P.resultPart = -1;
    P.analysisKey = ''; P.pageHighlightLabel = ''; P.renderedMode = '';
  }
  function clearPaperSelection() {
    P.questionFile = ''; P.schemeFile = ''; P.pairMessage = ''; P.result = null; P.reviewing = false;
    resetParts();
    P.questionDoc = null; P.schemeDoc = null; P.docs = {}; P.pageTexts = {}; P.pageSources = {}; P.page = 1; P.pageCount = 0;
    P.answer = ''; P.questionText = ''; P.schemeText = ''; P.schemeLines = []; P.marksAvailable = null; P.marksRaw = '';
    P.schemePage = 0; P.schemePageCount = 0; P.schemeViewPage = 1; P.schemeViewPageCount = 1;
    P.resultSchemeDoc = null; P.resultSchemeDocPath = ''; P.schemeRenderToken += 1;
    P.analysisError = ''; P.pdfError = ''; P.markError = ''; P.textLayerMissing = false; P.ocrNotice = '';
  }
  function setMarkButton() {
    const btn = document.getElementById('pp-mark-btn');
    if (!btn) return;
    btn.disabled = P.marking || !P.questionDoc || !P.schemeDoc || !P.schemeText || !P.marksAvailable;
    btn.innerHTML = P.marking ? 'Marking…' : 'Mark my answer';
  }
  function syncActivePart() {
    if (!P.partMode || !P.parts.length) return;
    const part = P.parts[P.activePart] || P.parts[0];
    if (!part) return;
    P.questionText = part.questionText || '';
    P.marksAvailable = part.marksAvailable || null;
    P.marksRaw = part.marksRaw || '';
    P.schemeText = part.schemeText || '';
    P.schemeLines = part.schemeLines || [];
    P.schemePage = part.schemePage || 0;
    P.schemePageCount = part.schemePageCount || 0;
    P.answer = part.answer || '';
    P.analysisError = part.error || '';
  }
  function showMarkError(message) {
    P.markError = String(message || '');
    const el = document.getElementById('pp-mark-error');
    if (el) { el.textContent = P.markError; el.hidden = !P.markError; }
  }
  function updateInfoDom() {
    const marks = document.getElementById('pp-marks');
    if (marks) {
      marks.textContent = P.marksAvailable
        ? ('Marks available: ' + (P.marksRaw && P.marksRaw !== 'from mark scheme' ? P.marksRaw : P.marksAvailable + ' mark' + (P.marksAvailable === 1 ? '' : 's')) + (P.marksRaw === 'from mark scheme' ? ' (from mark scheme)' : ''))
        : 'Marks available: not detected yet';
    }
    const err = document.getElementById('pp-analysis-error');
    if (err) { err.textContent = P.analysisError; err.hidden = !P.analysisError; }
    setMarkButton();
  }
  function setPageStatus(text) {
    const el = document.getElementById('pp-page-status');
    if (el) { el.textContent = text || ''; el.hidden = !text; }
  }

  async function loadInitial() {
    if (P.loading || P.loaded) return;
    P.loading = true;
    P.folderError = '';
    try {
      const st = await api.pastPapersGetState();
      P.lastFolder = (st && st.lastFolder) || '';
      P.attempts = (st && st.attempts) || [];
      P.subjectFilter = 'all';
      if (P.lastFolder) {
        P.scanning = true;
        try { renderApp(); } catch (e) {}
        try {
          const res = await scanFolderWithTimeout(P.lastFolder);
          applyScanResult(res);
        } catch (e) {
          P.folderError = (e && e.message) || 'The last folder could not be read. Choose it again.';
          P.pdfs = []; P.papers = []; P.subjects = []; P.skipped = []; P.scanSummary = null; P.folderTruncated = false;
        }
        P.scanning = false;
      }
    } catch (e) { P.folderError = (e && e.message) || 'Past papers could not be loaded.'; }
    P.loaded = true; P.loading = false; P.scanning = false;
    try { renderApp(); } catch (e) {}
    if (P.attempts.some(function (a) { return a.id === P.answerDraftKey; })) P.answerDraftKey = '';
  }

  async function getPdfDoc(file, role) {
    const key = (role || '') + ':' + file;
    if (P.docs[key]) return P.docs[key];
    if (!window.pdfjsLib) throw new Error('The PDF reader is not available in this build.');
    const entry = findPdf(file);
    const fileInfo = await api.pastPapersReadPdf((entry && entry.path) || file);
    const bytes = base64ToBytes(fileInfo.base64);
    const doc = await window.pdfjsLib.getDocument({ data: bytes, isEvalSupported: false }).promise;
    P.docs[key] = doc;
    return doc;
  }
  function pageFontName(page, fontName) {
    try {
      if (page && page.commonObjs && typeof page.commonObjs.get === 'function') {
        const f = page.commonObjs.get(fontName);
        return (f && f.name) || '';
      }
    } catch (e) {}
    return '';
  }
  function pageTextUsable(text) {
    const s = String(text || '').replace(/\s+/g, ' ').trim();
    if (s.length < 25) return false;
    const words = s.match(/[A-Za-z]{2,}/g) || [];
    return words.length >= 4;
  }
  function ocrFileKey(docKey) { return String(docKey || '').replace(/^[a-z]+:/, ''); }
  function ocrCacheKey(docKey) {
    const fileKey = ocrFileKey(docKey);
    const f = findPdf(fileKey) || {};
    return [docKey, fileKey, Number(f.size) || 0, Number(f.mtimeMs) || 0, OCR_CACHE_VERSION].join('|');
  }
  function autoContrastCanvas(canvas) {
    try {
      const ctx = canvas.getContext('2d');
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const d = img.data;
      const hist = new Uint32Array(256);
      let count = 0;
      for (let i = 0; i < d.length; i += 16) {
        const lum = (d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8;
        hist[lum] += 1; count += 1;
      }
      if (!count) return;
      let acc = 0, lo = 0, hi = 255;
      const lowTarget = Math.floor(count * 0.02);
      for (let v = 0; v < 256; v += 1) { acc += hist[v]; if (acc >= lowTarget) { lo = v; break; } }
      acc = 0;
      const highTarget = Math.ceil(count * 0.98);
      for (let v = 255; v >= 0; v -= 1) { acc += hist[v]; if (acc >= count - highTarget) { hi = v; break; } }
      if (hi - lo < 60) { lo = 0; hi = 255; }
      if (lo <= 8 && hi >= 247) return;
      const range = Math.max(1, hi - lo);
      const lut = new Uint8Array(256);
      for (let v = 0; v < 256; v += 1) {
        let n = ((v - lo) * 255) / range;
        n = n < 0 ? 0 : (n > 255 ? 255 : n);
        lut[v] = n | 0;
      }
      for (let i = 0; i < d.length; i += 4) {
        const lum = (d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8;
        const v = lut[lum]; d[i] = v; d[i + 1] = v; d[i + 2] = v;
      }
      ctx.putImageData(img, 0, 0);
    } catch (e) {}
  }
  async function ocrPage(page, docKey, pageNum) {
    const cacheKey = ocrCacheKey(docKey);
    if (!api || typeof api.readPaperPage !== 'function') return { text: '', unsure: false, confidence: 0, cached: false };
    // Round 50: check the saved OCR result first so reopening a scanned paper
    // is instant and does not render or OCR the page again.
    try {
      const hit = await withTimeout(api.readPaperPage('', { cacheKey: cacheKey, page: pageNum, cacheOnly: true }), 5000, 'OCR cache lookup took too long.');
      if (hit && hit.cached && hit.text) {
        return { text: String(hit.text), unsure: !!hit.unsure, confidence: Number(hit.confidence) || 0, cached: true };
      }
    } catch (e) {}
    try {
      const base = page.getViewport({ scale: 1 });
      // About 150 dpi keeps small mark brackets readable and keeps OCR fast.
      const scale = Math.max(1.4, Math.min(2.2, 1240 / (base.width || 595)));
      const vp = page.getViewport({ scale: scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.floor(vp.width));
      canvas.height = Math.max(1, Math.floor(vp.height));
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
      autoContrastCanvas(canvas);
      const res = await withTimeout(api.readPaperPage(canvas.toDataURL('image/jpeg', 0.9), {
        cacheKey: cacheKey, page: pageNum, width: canvas.width, height: canvas.height
      }), OCR_PAGE_TIMEOUT_MS, 'Offline OCR took too long on this page.');
      if (!res || res.text == null || res.text === '') {
        if (res && res.ok === false) return { text: '', unsure: false, confidence: 0, cached: false };
        return { text: '', unsure: !!(res && res.unsure), confidence: 0, cached: false };
      }
      const text = String(res.text || '');
      return { text: text, unsure: !!res.unsure, confidence: Number(res.confidence) || 0, cached: !!res.cached };
    } catch (e) { return { text: '', unsure: true, confidence: 0, cached: false }; }
  }
  async function getPageText(docKey, doc, pageNum) {
    const key = docKey + '|' + pageNum;
    if (Object.prototype.hasOwnProperty.call(P.pageTexts, key)) return P.pageTexts[key];
    const page = await doc.getPage(pageNum);
    const tc = await page.getTextContent();
    const items = tc.items || [];
    const puaRe = /[\uE000-\uF8FF\u{F0000}-\u{FFFFD}\u{100000}-\u{10FFFD}]/u;
    const hasPua = items.some(function (it) { return it && typeof it.str === 'string' && puaRe.test(it.str); });
    if (hasPua) {
      // Resolve font names so Wingdings, Symbol and Euclid private-use codes get
      // the right glyph: the same code can mean different symbols per font.
      try { await page.getOperatorList(); } catch (e) {}
    }
    const fontNames = {};
    const out = PastPaperMode.pageTextFromItems(items, {
      normalise: function (it) {
        let text = it.str;
        if (!hasPua) return text;
        const fn = it.fontName || '';
        if (!Object.prototype.hasOwnProperty.call(fontNames, fn)) fontNames[fn] = pageFontName(page, fn);
        text = PastPaperMode.normalisePrivateUse(text, fontNames[fn]);
        return text;
      }
    });
    if (pageTextUsable(out)) {
      P.pageTexts[key] = out; P.pageSources[key] = 'text';
      return out;
    }
    // Round 49/50: photo scans, image-only school trials and PDFs with a broken
    // or missing text layer are read with the bundled offline OCR.
    const ocr = await ocrPage(page, docKey, pageNum);
    if (ocr && pageTextUsable(ocr.text)) {
      P.pageTexts[key] = ocr.text;
      P.pageSources[key] = ocr.unsure ? 'ocr-weak' : (ocr.cached ? 'ocr-cache' : 'ocr');
      return ocr.text;
    }
    if (ocr && ocr.unsure) {
      P.pageTexts[key] = ''; P.pageSources[key] = 'ocr-weak';
      return '';
    }
    P.pageTexts[key] = out; P.pageSources[key] = out.trim() ? 'weak' : 'none';
    return out;
  }
  async function getAllText(docKey, doc, opts) {
    const o = opts || {};
    const startedAt = Date.now();
    const parts = [];
    let sawOcr = false;
    let doneAt = -1;
    let timedOut = false;
    for (let i = 1; i <= doc.numPages; i += 1) {
      const text = await getPageText(docKey, doc, i);
      parts.push(text);
      const source = P.pageSources[docKey + '|' + i] || '';
      if (ocrSourceFor(source)) sawOcr = true;
      if (o.done && sawOcr) {
        let ok = false;
        try { ok = !!o.done(parts, i, doc.numPages); } catch (e) { ok = false; }
        if (ok && doneAt < 0) doneAt = i;
        if (doneAt >= 0) {
          const extra = Number(o.extraAfterDone) || 0;
          if (i >= doneAt + extra || i >= doc.numPages) break;
        }
      }
      if (o.budgetMs && Date.now() - startedAt > o.budgetMs) { timedOut = true; break; }
    }
    return { pages: parts, timedOut: timedOut };
  }

  function scheduleAnalyze() {
    if (P.analyzeTimer) clearTimeout(P.analyzeTimer);
    P.analyzeTimer = setTimeout(function () { P.analyzeTimer = null; analyze(); }, 160);
  }
  async function analyze() {
    const token = ++P.analysisToken;
    P.analysisError = '';
    P.questionText = '';
    P.marksAvailable = null;
    P.marksRaw = '';
    P.schemeText = '';
    P.schemeLines = [];
    P.schemePage = 0; P.schemePageCount = 0;
    P.textLayerMissing = false;
    P.ocrNotice = '';
    if (!P.questionDoc || !P.schemeDoc) { updateInfoDom(); return; }
    const qNum = String(P.qNum || '').trim();
    if (!qNum) { resetParts(); P.analysisError = 'Type a question number, for example 1 or 2(b).'; updateInfoDom(); return; }
    const key = P.questionFile + '|' + P.schemeFile + '|' + qNum;
    const prevByLabel = {};
    let prevActiveLabel = '';
    if (P.analysisKey === key) {
      (P.parts || []).forEach(function (p) { prevByLabel[p.questionNumber] = p; });
      const curPart = P.parts[P.activePart];
      if (curPart) prevActiveLabel = curPart.label || curPart.questionNumber || '';
    } else resetParts();
    P.analyzeBusy = true;
    updateInfoDom();
    try {
      // Round 48: read every page of the paper so a question and its parts are
      // found across page breaks, even when the next page starts with c) or i).
      const qKeyPrefix = 'q:' + P.questionFile;
      const questionRead = await getAllText(qKeyPrefix, P.questionDoc, {
        done: function (pages, pageNo, totalPages) {
          const r = PastPaperMode.extractQuestionPartsFromPages(pages, qNum);
          return !!r.found && (!!r.stoppedAtNextQuestion || pageNo >= totalPages);
        },
        budgetMs: OCR_BUDGET_MS
      });
      const questionPages = questionRead.pages;
      if (token !== P.analysisToken) return;
      function weakPageIn(prefix, fromPage, toPage) {
        for (let p = Math.max(1, fromPage); p <= toPage; p += 1) {
          if (P.pageSources[prefix + '|' + p] === 'ocr-weak') return p;
        }
        return 0;
      }
      function ocrUsedIn(prefix, fromPage, toPage) {
        for (let p = Math.max(1, fromPage); p <= toPage; p += 1) {
          if (ocrSourceFor(P.pageSources[prefix + '|' + p])) return true;
        }
        return false;
      }
      if (!PastPaperMode.hasTextLayer(questionPages)) {
        P.textLayerMissing = true; resetParts();
        P.analysisError = 'This paper has no readable text layer, and offline OCR could not read any words. OnTask cannot read the question and will not guess a mark.';
        updateInfoDom(); return;
      }
      const partsRes = PastPaperMode.extractQuestionPartsFromPages(questionPages, qNum);
      if (!partsRes.found) {
        resetParts();
        const weakQ = weakPageIn(qKeyPrefix, 1, questionPages.length);
        if (weakQ) {
          P.analysisError = 'Offline OCR was not sure it read question paper page ' + weakQ + '. OnTask will not guess the question, parts or marks. Try a clearer copy or check the image.';
        } else if (questionRead.timedOut && ocrUsedIn(qKeyPrefix, 1, questionPages.length)) {
          P.analysisError = 'Offline OCR stopped after reading ' + questionPages.length + ' pages because it took too long. OnTask will not guess the question or its marks. Try again or use a clearer scan.';
        } else {
          P.analysisError = 'Question ' + qNum + ' was not found in this paper. Type the question number as printed in the paper.';
        }
        updateInfoDom(); return;
      }
      const qStartPage = Math.max(1, (Number(partsRes.startPageIndex) || 0) + 1);
      const qEndPage = Math.max(qStartPage, (Number(partsRes.endPageIndex) || 0) + 1);
      const weakQuestionPage = weakPageIn(qKeyPrefix, qStartPage, qEndPage);
      if (weakQuestionPage) {
        resetParts();
        P.analysisError = 'Offline OCR was not sure it read question paper page ' + weakQuestionPage + '. OnTask will not guess the question, parts or marks. Try a clearer copy or check the image.';
        updateInfoDom(); return;
      }
      if (questionRead.timedOut) {
        resetParts();
        P.analysisError = 'Offline OCR stopped after reading ' + questionPages.length + ' pages because it took too long. OnTask will not guess the rest of the question or its marks. Try again or use a clearer scan.';
        updateInfoDom(); return;
      }
      let ocrNotice = ocrUsedIn(qKeyPrefix, qStartPage, qEndPage)
        ? 'Offline OCR read this scanned paper. Check each part, mark and mark scheme against the page image before answering.' : '';
      const rawParts = partsRes.parts || [];
      const sKeyPrefix = 's:' + P.schemeFile;
      const schemeRead = await getAllText(sKeyPrefix, P.schemeDoc, {
        done: function (pages) {
          if (!rawParts.length) return false;
          return rawParts.every(function (raw) {
            if (raw.skipped) return true;
            return PastPaperMode.extractMarkSchemeFromPages(pages, raw.questionNumber || raw.label).found;
          });
        },
        extraAfterDone: 1,
        budgetMs: SCHEME_OCR_BUDGET_MS
      });
      const schemePages = schemeRead.pages;
      if (token !== P.analysisToken) return;
      const schemeReadable = PastPaperMode.hasTextLayer(schemePages);
      const schemePageCount = P.schemeDoc.numPages || schemePages.length || 1;
      const schemeAnyOcr = ocrUsedIn(sKeyPrefix, 1, schemePages.length);
      const built = [];
      rawParts.forEach(function (raw) {
        const prev = prevByLabel[raw.questionNumber];
        const partLabel = raw.label || raw.questionNumber || '';
        const part = {
          questionNumber: raw.questionNumber || raw.label, label: partLabel,
          displayLabel: raw.displayLabel || PastPaperMode.displayLabelForPart(partLabel),
          questionText: raw.questionText || '', marksAvailable: raw.marksAvailable || null, marksRaw: raw.marksRaw || '',
          skipped: !!raw.skipped, skipReason: raw.skipReason || '',
          pageIndex: raw.pageIndex || 0,
          startPageIndex: raw.startPageIndex != null ? raw.startPageIndex : (raw.pageIndex || 0),
          endPageIndex: raw.endPageIndex != null ? raw.endPageIndex : (raw.pageIndex || 0),
          schemeText: '', schemeLines: [], schemePage: 0, schemePageCount: schemePageCount,
          answer: prev ? (prev.answer || '') : '', result: prev ? (prev.result || null) : null,
          markError: prev ? (prev.markError || '') : '', error: ''
        };
        if (!part.skipped) {
          if (!schemeReadable) {
            part.error = 'The mark scheme PDF has no readable text layer, and offline OCR could not read the official wording. Nothing will be marked.';
          } else {
            const sRes = PastPaperMode.extractMarkSchemeFromPages(schemePages, part.questionNumber);
            if (!sRes.found) {
              const weakScheme = weakPageIn(sKeyPrefix, 1, schemePages.length);
              if (weakScheme) {
                part.error = 'Offline OCR was not sure it read mark scheme page ' + weakScheme + '. OnTask will not show a guessed mark scheme or mark. Nothing will be marked.';
              } else if (schemeRead.timedOut && schemeAnyOcr) {
                part.error = 'Offline OCR stopped after reading ' + schemePages.length + ' mark scheme pages because it took too long. Nothing will be marked.';
              } else {
                part.error = 'The mark scheme band for question ' + part.questionNumber + ' was not found in the mark scheme PDF. Nothing will be marked.';
              }
            } else {
              const schemePageNo = Math.max(1, (Number(sRes.pageIndex) || 0) + 1);
              if (weakPageIn(sKeyPrefix, schemePageNo, schemePageNo)) {
                part.error = 'Offline OCR was not sure it read mark scheme page ' + schemePageNo + ' for question ' + part.questionNumber + '. OnTask will not show a guessed mark scheme or mark. Nothing will be marked.';
              } else {
                let marks = part.marksAvailable, rawMarks = part.marksRaw;
                if (!marks && sRes.marksAvailableFromScheme) { marks = sRes.marksAvailableFromScheme; rawMarks = 'from mark scheme'; }
                part.marksAvailable = marks || null;
                part.marksRaw = rawMarks || '';
                part.schemeText = sRes.text;
                part.schemeLines = sRes.lines;
                P.schemePage = Math.max(1, (Number(sRes.pageIndex) || 0) + 1);
                part.schemePage = P.schemePage;
                part.schemePageCount = schemePageCount;
                if (!part.marksAvailable) part.error = 'The marks for question ' + part.questionNumber + ' could not be read from this page or the mark scheme. Choose another question or page. Nothing was marked.';
              }
            }
          }
        }
        built.push(part);
      });
      if (schemeAnyOcr) {
        ocrNotice = ocrNotice
          ? 'Offline OCR read this scanned paper and mark scheme. Check each part, mark and mark scheme wording against the page images before answering.'
          : 'Offline OCR read this scanned mark scheme. Check the wording and mark against the page image before answering.';
      }
      P.ocrNotice = ocrNotice;
      P.analysisKey = key;
      P.parts = built;
      P.partMode = built.length > 1 || built.some(function (p) { return /\(\s*[a-z]\s*\)/i.test(p.label || ''); });
      let activeIndex = P.partMode ? Math.max(0, built.findIndex(function (p) { return !p.skipped; })) : 0;
      if (P.partMode && prevActiveLabel) {
        const kept = built.findIndex(function (p) { return (p.label || p.questionNumber) === prevActiveLabel; });
        if (kept >= 0) activeIndex = kept;
      }
      P.activePart = activeIndex;
      if (P.partMode) {
        syncActivePart();
        P.analysisError = '';
      } else {
        const part = built[0] || null;
        P.questionText = part ? part.questionText : '';
        P.marksAvailable = part ? part.marksAvailable : null;
        P.marksRaw = part ? part.marksRaw : '';
        P.schemeText = part ? part.schemeText : '';
        P.schemeLines = part ? part.schemeLines : [];
        P.schemePage = part ? part.schemePage : 0;
        P.schemePageCount = part ? part.schemePageCount : 0;
        P.analysisError = part ? (part.error || '') : '';
        if (part && part.answer) P.answer = part.answer;
      }
      const mode = P.partMode ? 'parts' : 'single';
      if (P.renderedMode !== mode) {
        try { renderApp(); } catch (e) {}
      } else if (P.partMode) {
        const active = P.parts[P.activePart];
        const label = active && !active.skipped ? active.label : '';
        if (label && P.pageHighlightLabel !== label) {
          // Draw the active part highlight on the already rendered paper page.
          try { renderCurrentPage(); } catch (e) {}
        }
      }
    } catch (e) {
      if (token === P.analysisToken) {
        resetParts();
        P.schemeText = ''; P.schemeLines = [];
        P.analysisError = 'The question or mark scheme text could not be read. Nothing was marked.';
      }
    } finally {
      if (token === P.analysisToken) { P.analyzeBusy = false; updateInfoDom(); }
    }
  }

  async function renderCurrentPage() {
    const canvas = document.getElementById('pp-canvas');
    if (!canvas || !P.questionDoc || P.result) return;
    const token = ++P.renderToken;
    try { if (P.renderTask && typeof P.renderTask.cancel === 'function') P.renderTask.cancel(); } catch (e) {}
    setPageStatus('Rendering page ' + P.page + '…');
    try {
      const page = await P.questionDoc.getPage(P.page);
      if (token !== P.renderToken) return;
      const base = page.getViewport({ scale: 1 });
      const wrap = canvas.parentElement;
      const avail = Math.max(240, ((wrap && wrap.clientWidth) || 720) - 10);
      const scale = P.fitWidth ? Math.min(3, Math.max(0.3, avail / base.width)) : Math.max(0.3, Math.min(3, P.zoom));
      const vp = page.getViewport({ scale: scale });
      const outputScale = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.floor(vp.width * outputScale));
      canvas.height = Math.max(1, Math.floor(vp.height * outputScale));
      canvas.style.width = Math.floor(vp.width) + 'px';
      canvas.style.height = Math.floor(vp.height) + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(outputScale, 0, 0, outputScale, 0, 0);
      const task = page.render({ canvasContext: ctx, viewport: vp });
      P.renderTask = task;
      await task.promise;
      if (token !== P.renderToken) return;
      let highlightedLabel = '';
      try { highlightedLabel = await highlightQuestionPart(page, vp, ctx); } catch (e) {}
      if (token !== P.renderToken) return;
      P.pageHighlightLabel = highlightedLabel;
      setPageStatus('');
    } catch (e) {
      if (token === P.renderToken) {
        if (e && e.name === 'RenderingCancelledException') return;
        setPageStatus('This PDF page could not be drawn. It may be damaged or unreadable. Nothing was marked.');
        P.pdfError = 'This PDF page could not be drawn. It may be damaged or unreadable. Nothing was marked.';
      }
    }
  }

  function setSchemeStatus(text) {
    const el = document.getElementById('pp-scheme-status');
    if (el) { el.textContent = text || ''; el.hidden = !text; }
  }
  function buildTextRows(tc) {
    const items = ((tc && tc.items) || []).filter(function (it) { return it && typeof it.str === 'string' && it.str.trim(); });
    const rows = [];
    items.forEach(function (it) {
      const tr = it.transform || [];
      const x = Number(tr[4]) || 0, y = Number(tr[5]) || 0;
      const h = Number(it.height) > 0 ? Number(it.height) : Math.abs(Number(tr[3]) || 10);
      const w = Number(it.width) || 0;
      let row = rows.find(function (r) { return Math.abs(r.y - y) <= Math.max(2.5, h * 0.45); });
      if (!row) { row = { y: y, items: [], minX: x, maxX: x + w, minY: y - h * 0.25, maxY: y + h * 0.95 }; rows.push(row); }
      row.items.push({ str: it.str, x: x });
      row.minX = Math.min(row.minX, x);
      row.maxX = Math.max(row.maxX, x + w);
      row.minY = Math.min(row.minY, y - h * 0.25);
      row.maxY = Math.max(row.maxY, y + h * 0.95);
    });
    rows.forEach(function (row) {
      row.text = row.items.sort(function (a, b) { return a.x - b.x; }).map(function (it) { return it.str; }).join(' ').replace(/\s+/g, ' ').trim();
    });
    rows.sort(function (a, b) { return b.y - a.y; });
    return rows;
  }
  function rowLabelList(rows, main, initialLetter) {
    const labels = [];
    let letter = String(initialLetter || '');
    let started = false;
    const mainStr = String(main || '');
    const startRe = PastPaperMode.questionStartRe(mainStr);
    rows.forEach(function (row) {
      if (!started) {
        if (startRe && startRe.test(row.text)) started = true;
        labels.push('');
        return;
      }
      const qn = PastPaperMode.lineQuestionNumber(row.text);
      if (qn && String(qn.number) !== mainStr) { started = false; labels.push(''); return; }
      const info = PastPaperMode.partFromLine(row.text, mainStr, letter);
      if (info && String(info.base) === mainStr) {
        if (info.letter) letter = info.letter;
        labels.push(info.label);
      } else {
        labels.push('');
      }
    });
    return labels;
  }
  function isPaperFurnitureRow(text) {
    const s = String(text || '').replace(/\s+/g, ' ').trim();
    if (!s) return true;
    if (/^\d{1,3}$/.test(s)) return true;
    if (/^\*[A-Z0-9]{2,}\*$/i.test(s)) return true;
    if (/^(?:do not write.*|turn over.*|please turn over.*|answer all questions.*|section\s+[A-Z0-9]{1,3}\b.*|component\s+\d+.*)$/i.test(s)) return true;
    if (/^[\u2032\u2019'"`.,;:\-–—\s]+$/.test(s)) return true;
    return false;
  }
  function findPartRowOnPage(rows, part) {
    const info = PastPaperMode.parseQuestionLabel(part.label);
    const base = info ? info.base : String(part.label || '').replace(/^(\d+).*$/, '$1');
    let letter = info && info.roman && info.letter ? info.letter : '';
    const labels = [];
    let start = -1;
    for (let i = 0; i < rows.length; i += 1) {
      const rowInfo = PastPaperMode.partFromLine(rows[i].text, base, letter);
      let label = '';
      if (rowInfo && String(rowInfo.base) === String(base)) {
        if (rowInfo.letter) letter = rowInfo.letter;
        label = rowInfo.label;
      }
      labels.push(label);
      if (start < 0 && label && label === part.label) start = i;
    }
    return { start: start, labels: labels, base: base };
  }
  function partEndRow(rows, labels, start, part, base) {
    let end = start;
    for (let i = start + 1; i < rows.length; i += 1) {
      if (PastPaperMode.isTotalLine(rows[i].text)) break;
      if (labels[i] && !PastPaperMode.isPartDescendant(labels[i], part.label)) break;
      const qn = PastPaperMode.lineQuestionNumber(rows[i].text);
      if (qn && String(qn.number) !== String(base)) break;
      end = i;
    }
    return end;
  }
  async function highlightQuestionPart(page, viewport, ctx) {
    if (!P.partMode || !P.parts.length) return '';
    const part = P.parts[P.activePart];
    if (!part || part.skipped) return '';
    const tc = await page.getTextContent();
    const rows = buildTextRows(tc);
    if (!rows.length) return '';
    const info = PastPaperMode.parseQuestionLabel(part.label);
    const base = info ? info.base : String(part.label || '').replace(/^(\d+).*$/, '$1');
    const found = findPartRowOnPage(rows, part);
    let start = found.start;
    let labels = found.labels;
    const pageIndex = Math.max(0, (Number(P.page) || 1) - 1);
    const firstPage = part.startPageIndex != null ? Number(part.startPageIndex) : pageIndex;
    const lastPage = part.endPageIndex != null ? Number(part.endPageIndex) : firstPage;
    if (start < 0 && pageIndex >= firstPage && pageIndex <= lastPage) {
      // The part began on an earlier page. Highlight the continuation content
      // on this page from the first line after headers and footers.
      for (let i = 0; i < rows.length; i += 1) {
        if (!isPaperFurnitureRow(rows[i].text)) { start = i; break; }
      }
      if (start < 0) return '';
      labels = rows.map(function () { return ''; });
      let letter = info && info.roman && info.letter ? info.letter : '';
      for (let i = start; i < rows.length; i += 1) {
        const rowInfo = PastPaperMode.partFromLine(rows[i].text, base, letter);
        if (rowInfo && String(rowInfo.base) === String(base)) {
          if (rowInfo.letter) letter = rowInfo.letter;
          labels[i] = rowInfo.label;
        }
      }
      // The first row on a continuation page belongs to the active part even
      // if it is plain text, not a label.
      labels[start] = part.label;
    }
    if (start < 0) return '';
    let end = partEndRow(rows, labels, start, part, base);
    if (end < start) end = start;
    function toViewport(x, y) {
      if (viewport && typeof viewport.convertToViewportPoint === 'function') return viewport.convertToViewportPoint(x, y);
      const t = (viewport && viewport.transform) || [1, 0, 0, -1, 0, 0];
      return [t[0] * x + t[2] * y + t[4], t[1] * x + t[3] * y + t[5]];
    }
    const a = toViewport(rows[start].minX, rows[start].maxY);
    const b = toViewport(rows[end].maxX, rows[end].minY);
    const y1 = Math.min(a[1], b[1]);
    const y2 = Math.max(a[1], b[1]);
    const left = 4;
    const w = Math.max(12, viewport.width - 8);
    const h = Math.max(10, y2 - y1);
    ctx.save();
    ctx.fillStyle = 'rgba(64, 156, 255, 0.22)';
    ctx.strokeStyle = '#2d6cdf';
    ctx.lineWidth = 2;
    ctx.fillRect(left, y1, w, h);
    ctx.strokeRect(left, y1, w, h);
    ctx.restore();
    return part.label;
  }
  async function findSchemeQuestionRect(page, viewport, qNum) {
    if (!qNum) return null;
    const tc = await page.getTextContent();
    const items = (tc.items || []).filter(function (it) { return it && typeof it.str === 'string' && it.str.trim(); });
    if (!items.length) return null;
    const rows = [];
    function toViewport(x, y) {
      if (viewport && typeof viewport.convertToViewportPoint === 'function') return viewport.convertToViewportPoint(x, y);
      const t = (viewport && viewport.transform) || [1, 0, 0, -1, 0, 0];
      return [t[0] * x + t[2] * y + t[4], t[1] * x + t[3] * y + t[5]];
    }
    items.forEach(function (it) {
      const tr = it.transform || [];
      const x = Number(tr[4]) || 0, y = Number(tr[5]) || 0;
      const h = Number(it.height) > 0 ? Number(it.height) : Math.abs(Number(tr[3]) || 10);
      const w = Number(it.width) || 0;
      let row = rows.find(function (r) { return Math.abs(r.y - y) <= Math.max(2.5, h * 0.45); });
      if (!row) { row = { y: y, items: [], minX: x, maxX: x + w, minY: y - h * 0.25, maxY: y + h * 0.95 }; rows.push(row); }
      row.items.push({ str: it.str, x: x });
      row.minX = Math.min(row.minX, x);
      row.maxX = Math.max(row.maxX, x + w);
      row.minY = Math.min(row.minY, y - h * 0.25);
      row.maxY = Math.max(row.maxY, y + h * 0.95);
    });
    rows.forEach(function (row) {
      row.text = row.items.sort(function (a, b) { return a.x - b.x; }).map(function (it) { return it.str; }).join(' ').replace(/\s+/g, ' ').trim();
    });
    rows.sort(function (a, b) { return b.y - a.y; });
    const info = PastPaperMode.parseQuestionLabel(qNum);
    const baseMatch = String(qNum || '').trim().match(/^(\d{1,2})/);
    const baseNum = info ? info.base : (baseMatch ? baseMatch[1] : '');
    let row = null;
    if (info) {
      const found = findPartRowOnPage(rows, { label: info.label });
      if (found.start >= 0) row = rows[found.start];
    }
    if (!row) {
      const startRe = PastPaperMode.questionStartRe(qNum);
      row = startRe ? rows.find(function (r) { return startRe.test(r.text); }) : null;
    }
    if (!row && baseNum) {
      const baseRe = new RegExp('^(?:Question\\s+)?' + baseNum + '(?![0-9A-Za-z])', 'i');
      row = rows.find(function (r) { return baseRe.test(r.text); });
    }
    if (!row) return null;
    const a = toViewport(row.minX, row.minY);
    const b = toViewport(row.maxX, row.maxY);
    const x1 = Math.min(a[0], b[0]), x2 = Math.max(a[0], b[0]);
    const y1 = Math.min(a[1], b[1]), y2 = Math.max(a[1], b[1]);
    const padY = Math.max(2, (y2 - y1) * 0.18);
    const left = Math.max(4, Math.min(x1 - 4, viewport.width * 0.04));
    const right = viewport.width - left;
    return { x: left, y: Math.max(0, y1 - padY), w: Math.max(12, right - left), h: Math.max(10, (y2 - y1) + padY * 2) };
  }
  async function renderSchemePage() {
    const r = P.result;
    const canvas = document.getElementById('pp-scheme-canvas');
    if (!r || !canvas) return;
    const schemeKey = r.schemeName || P.schemeFile || '';
    if (!schemeKey) {
      setSchemeStatus('The mark scheme PDF is not linked to this attempt. The official mark scheme text is shown below.');
      return;
    }
    const token = ++P.schemeRenderToken;
    try { if (P.schemeRenderTask && typeof P.schemeRenderTask.cancel === 'function') P.schemeRenderTask.cancel(); } catch (e) {}
    setSchemeStatus('Rendering mark scheme page…');
    try {
      let doc = P.resultSchemeDoc;
      if (!doc || P.resultSchemeDocPath !== schemeKey) {
        doc = await getPdfDoc(schemeKey, 'result-s');
        if (token !== P.schemeRenderToken) return;
        P.resultSchemeDoc = doc; P.resultSchemeDocPath = schemeKey;
      }
      const count = Math.max(1, doc.numPages || P.schemeViewPageCount || 1);
      const shownCount = P.schemeViewPageCount;
      const pageNum = Math.max(1, Math.min(count, Number(P.schemeViewPage) || Number(r.schemePage) || 1));
      P.schemeViewPage = pageNum; P.schemeViewPageCount = count;
      if (count !== shownCount) {
        // Older saved attempts have no stored page count; redraw the toolbar once with the real total.
        try { renderApp(); } catch (e) {}
        return;
      }
      const page = await doc.getPage(pageNum);
      if (token !== P.schemeRenderToken) return;
      const base = page.getViewport({ scale: 1 });
      const wrap = canvas.parentElement;
      const avail = Math.max(220, ((wrap && wrap.clientWidth) || 720) - 24);
      const scale = Math.min(3, Math.max(0.3, avail / base.width));
      const vp = page.getViewport({ scale: scale });
      const outputScale = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.floor(vp.width * outputScale));
      canvas.height = Math.max(1, Math.floor(vp.height * outputScale));
      canvas.style.width = Math.floor(vp.width) + 'px';
      canvas.style.height = Math.floor(vp.height) + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(outputScale, 0, 0, outputScale, 0, 0);
      const task = page.render({ canvasContext: ctx, viewport: vp });
      P.schemeRenderTask = task;
      await task.promise;
      if (token !== P.schemeRenderToken) return;
      let highlighted = false;
      try {
        const rect = await findSchemeQuestionRect(page, vp, r.questionNumber);
        if (rect) {
          ctx.save();
          ctx.fillStyle = 'rgba(255, 214, 64, 0.30)';
          ctx.strokeStyle = '#b8860b';
          ctx.lineWidth = 2;
          ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
          ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);
          ctx.restore();
          highlighted = true;
        }
      } catch (e) {}
      setSchemeStatus('Showing mark scheme page ' + pageNum + ' of ' + count + '. ' + (highlighted ? 'Question ' + r.questionNumber + ' row highlighted.' : (pageNum === (Number(r.schemePage) || 1) ? 'Question ' + r.questionNumber + ' row could not be highlighted.' : 'The highlighted question is on page ' + (Number(r.schemePage) || 1) + '.')));
    } catch (e) {
      if (token !== P.schemeRenderToken) return;
      if (e && e.name === 'RenderingCancelledException') return;
      setSchemeStatus('The mark scheme PDF page could not be drawn. The official mark scheme text is shown below.');
    }
  }
  function changeSchemePage(delta) {
    if (!P.result) return;
    const count = Math.max(1, Number(P.schemeViewPageCount) || (P.resultSchemeDoc && P.resultSchemeDoc.numPages) || 1);
    const next = Math.max(1, Math.min(count, (Number(P.schemeViewPage) || 1) + delta));
    if (next === P.schemeViewPage) return;
    P.schemeViewPage = next;
    try { renderApp(); } catch (e) {}
  }

  function afterRender() {
    if (!P.loaded && !P.loading) { loadInitial(); return; }
    if (P.result) { renderSchemePage(); return; }
    if (P.questionDoc && P.schemeDoc) {
      if (P.fitWidth) {
        // Fit width uses the real container width after the view is in the DOM.
      }
      renderCurrentPage();
    }
  }

  function selectOptions(keys, selected, placeholder) {
    let html = '<option value="">' + esc(placeholder) + '</option>';
    keys.forEach(function (key) {
      const f = findPdf(key);
      html += '<option value="' + attr(key) + '"' + (key === selected ? ' selected' : '') + '>' + esc(f ? pdfLabel(f) : key) + '</option>';
    });
    return html;
  }
  function pairInfo() {
    return PastPaperMode.pairingStatus(P.questionFile, P.schemeFile, pdfNames());
  }
  function resultHtml() {
    const r = P.result;
    if (!r) return '';
    const earned = Array.isArray(r.earned) ? r.earned : [];
    const missed = Array.isArray(r.missed) ? r.missed : [];
    const earnedHtml = earned.length ? earned.map(function (p) {
      return '<li class="pp-point is-earned"><span class="pp-point-tag">Earned ' + (p.marks == null ? 1 : p.marks) + '</span><p class="pp-point-text">' + esc(p.point) + '</p>' +
        (p.quote ? '<p class="pp-point-quote">You wrote: “' + esc(p.quote) + '”</p>' : '') + '</li>';
    }).join('') : '<li class="pp-point is-none">No mark-scheme point was earned.</li>';
    const missedHtml = missed.length ? missed.map(function (p, i) {
      const why = p.why || (Array.isArray(r.why) ? r.why[i] : '') || '';
      return '<li class="pp-point is-missed"><span class="pp-point-tag">Missed</span><p class="pp-point-text">' + esc(p.point) + '</p>' +
        (p.quote ? '<p class="pp-point-quote">You wrote: “' + esc(p.quote) + '”</p>' : '<p class="pp-point-quote">No matching words in your answer.</p>') +
        (why ? '<p class="pp-point-why">' + esc(why) + '</p>' : '') + '</li>';
    }).join('') : '<li class="pp-point is-none">No mark-scheme points were missed.</li>';
    const examiner = PastPaperMode.examinerLabel(r);
    const schemeCount = Math.max(1, Number(r.schemePageCount) || Number(P.schemeViewPageCount) || (P.schemeDoc && P.schemeDoc.numPages) || 1);
    const schemeShown = Math.max(1, Math.min(schemeCount, Number(P.schemeViewPage) || Number(r.schemePage) || 1));
    const hasSchemePdf = !!(r.schemeName || P.schemeDoc || P.schemeFile || r.schemePage);
    const schemePageHtml = hasSchemePdf ? '<section class="pp-scheme-page" data-pp-scheme-page aria-label="Mark scheme PDF page">' +
      '<h3 class="pp-subtitle">Mark scheme PDF page for question ' + esc(r.questionNumber) + '</h3>' +
      '<div class="pp-toolbar pp-scheme-toolbar" role="group" aria-label="Mark scheme PDF page controls">' +
        '<button type="button" class="btn btn-secondary btn-sm" data-action="ppSchemePrev"' + (schemeShown <= 1 ? ' disabled' : '') + '>' + icon('chevronLeft', 16) + 'Previous</button>' +
        '<label class="pp-page-label">Page <input class="input pp-page-input" type="number" min="1" max="' + schemeCount + '" value="' + schemeShown + '" data-change="ppSchemePage" aria-label="Mark scheme page number"> of ' + schemeCount + '</label>' +
        '<button type="button" class="btn btn-secondary btn-sm" data-action="ppSchemeNext"' + (schemeShown >= schemeCount ? ' disabled' : '') + '>Next ' + icon('chevronRight', 16) + '</button>' +
        (Number(r.schemePage) && Number(r.schemePage) !== schemeShown ? '<button type="button" class="btn btn-secondary btn-sm" data-action="ppSchemeQuestionPage">Back to question page ' + esc(r.schemePage) + '</button>' : '') +
      '</div>' +
      '<div class="pp-canvas-wrap pp-scheme-canvas-wrap"><canvas id="pp-scheme-canvas" aria-label="Mark scheme page ' + schemeShown + ' for question ' + esc(r.questionNumber) + '"></canvas><p id="pp-scheme-status" class="pp-page-status" role="status"></p></div>' +
    '</section>' : '';
    return '<section class="card pp-result" aria-labelledby="pp-result-title">' +
      '<div class="pp-result-head"><div><p class="eyebrow">' + (r.savedAttempt ? 'Saved attempt' : 'Strict examiner result') + '</p>' +
      (examiner ? '<p class="pp-examiner-label">' + esc(examiner) + '</p>' : '') +
      '<h2 class="section-title" id="pp-result-title">' + esc(r.marksAwarded) + ' / ' + esc(r.marksAvailable) + ' marks</h2>' +
      '<p class="pp-muted">Question ' + esc(r.questionNumber) + (r.paperName ? ' · ' + esc(basename(r.paperName)) : '') + (r.schemeName ? ' · mark scheme: ' + esc(basename(r.schemeName)) : '') + (r.savedAt ? ' · saved ' + esc(String(r.savedAt).replace('T', ' ').slice(0, 16)) : '') + '</p></div>' +
      '<span class="badge ' + (r.marksAwarded === r.marksAvailable ? 'is-done' : 'is-warn') + '">' + (r.marksAwarded === r.marksAvailable ? 'Full marks' : 'Marks lost') + '</span></div>' +
      '<p class="pp-result-mark">' + esc(r.marksAwarded) + ' / ' + esc(r.marksAvailable) + '</p>' +
      '<div class="pp-result-grid">' +
        '<section class="pp-answer-read" aria-label="Your answer"><h3 class="pp-subtitle">Your answer</h3><p class="pp-answer-text">' + esc(r.answer) + '</p></section>' +
        '<section class="pp-points" aria-label="Where marks were earned or lost"><h3 class="pp-subtitle">Where you earned or lost marks</h3>' +
          '<h4 class="pp-points-head">Earned (' + earned.length + ')</h4><ul class="pp-point-list">' + earnedHtml + '</ul>' +
          '<h4 class="pp-points-head">Missed (' + missed.length + ')</h4><ul class="pp-point-list">' + missedHtml + '</ul>' +
        '</section>' +
      '</div>' +
      schemePageHtml +
      '<section class="pp-official" aria-label="Real mark scheme"><h3 class="pp-subtitle">Official mark scheme for question ' + esc(r.questionNumber) + '</h3><pre class="pp-scheme-pre">' + esc(PastPaperMode.normalisePrivateUse(r.markSchemeText || '')) + '</pre></section>' +
      (P.saveError ? '<p class="pp-inline-error" role="alert">' + esc(P.saveError) + '</p>' : '') +
      '<div class="pp-result-actions">' +
        (r.savedAttempt
          ? '<button type="button" class="btn btn-secondary" data-action="ppBackToPaper">' + icon('arrowLeft', 17) + 'Back to question</button>'
          : (P.partMode ? '<button type="button" class="btn btn-secondary" data-action="ppBackToPaper">' + icon('arrowLeft', 17) + 'Back to the parts</button>' : '') +
            '<button type="button" class="btn btn-secondary" data-action="ppTryAgain">Try this question again</button>' +
            '<button type="button" class="btn btn-primary" data-action="ppNextQuestion">Next question ' + icon('arrowRight', 17) + '</button>') +
      '</div>' +
    '</section>';
  }
  function marksLabel(marks, raw) {
    if (!marks) return 'Marks available: not detected yet';
    return 'Marks available: ' + (raw && raw !== 'from mark scheme' ? raw : marks + ' mark' + (marks === 1 ? '' : 's') + (raw === 'from mark scheme' ? ' (from mark scheme)' : ''));
  }
  function partCardHtml(part, idx) {
    const label = part.label || part.questionNumber || '';
    const shown = part.displayLabel || PastPaperMode.displayLabelForPart(label);
    const active = P.partMode && idx === P.activePart;
    if (part.skipped) {
      return '<article class="pp-part-card is-skipped" data-pp-part="' + attr(label) + '">' +
        '<div class="pp-part-head"><button type="button" class="pp-part-label" data-action="ppSelectPart" data-part-index="' + idx + '">' + esc(shown) + '</button>' +
        '<span class="badge is-warn">Skipped</span></div>' +
        '<p class="pp-part-reason">' + esc(part.skipReason || PastPaperMode.DRAWING_SKIP_REASON) + '</p>' +
      '</article>';
    }
    const hasMarks = !!part.marksAvailable;
    const canMark = !!part.schemeText && hasMarks && !P.marking;
    const result = part.result || null;
    return '<article class="pp-part-card' + (active ? ' is-active' : '') + '" data-pp-part="' + attr(label) + '">' +
      '<div class="pp-part-head"><button type="button" class="pp-part-label" data-action="ppSelectPart" data-part-index="' + idx + '" aria-pressed="' + (active ? 'true' : 'false') + '">' + esc(shown) + '</button>' +
      '<span class="pp-part-marks">' + (hasMarks ? esc(part.marksRaw && part.marksRaw !== 'from mark scheme' ? part.marksRaw : part.marksAvailable + ' mark' + (part.marksAvailable === 1 ? '' : 's') + (part.marksRaw === 'from mark scheme' ? ' (from mark scheme)' : '')) : 'Marks not detected') + '</span>' +
      (result ? '<span class="badge is-done">Marked ' + esc(result.marksAwarded) + ' / ' + esc(result.marksAvailable) + '</span>' : '') + '</div>' +
      '<p class="pp-part-text">' + esc(part.questionText || '') + '</p>' +
      (part.error ? '<p class="pp-inline-error" role="alert">' + esc(part.error) + '</p>' : '') +
      (!part.error ? '<label class="pp-field-label" for="pp-answer-' + idx + '">Your answer for ' + esc(shown) + '</label>' +
      '<textarea id="pp-answer-' + idx + '" class="input pp-answer-box pp-part-answer" data-input="ppPartAnswer" data-part-index="' + idx + '" rows="7" placeholder="Write your answer for ' + attr(shown) + ' here.">' + esc(part.answer || '') + '</textarea>' : '') +
      '<p id="pp-mark-error-' + idx + '" class="pp-inline-error" role="alert"' + (part.markError ? '' : ' hidden') + '>' + esc(part.markError || '') + '</p>' +
      '<div class="pp-part-actions">' +
        (!part.error ? '<button type="button" class="btn btn-primary pp-mark-btn" data-action="ppMarkPart" data-part-index="' + idx + '"' + (canMark ? '' : ' disabled') + '>' + (P.marking && P.markingPart === idx ? 'Marking…' : (result ? 'Mark this part again' : 'Mark this part')) + '</button>' : '') +
        (result ? '<button type="button" class="btn btn-secondary" data-action="ppViewPartResult" data-part-index="' + idx + '">' + icon('file', 15) + 'View result and mark scheme</button>' : '') +
      '</div>' +
      '<p class="pp-muted pp-scheme-hidden-note">' + (result ? 'Scheme shown only for this marked part.' : 'Mark scheme appears after you mark this part.') + '</p>' +
    '</article>';
  }
  function updateActivePartDom() {
    const active = P.parts[P.activePart] || null;
    const cards = document.querySelectorAll('.pp-part-card');
    for (let i = 0; i < cards.length; i += 1) {
      const on = i === P.activePart;
      cards[i].classList.toggle('is-active', on);
      const btn = cards[i].querySelector('[data-action="ppSelectPart"]');
      if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    const note = document.querySelector('.pp-active-part-note');
    if (note) {
      if (active && active.skipped) { const s = active.displayLabel || active.label || ''; note.textContent = s + ' is skipped because it needs a drawing.'; }
      else note.textContent = 'Highlighted on the page: ' + (active ? (active.displayLabel || active.label || '') : '');
    }
  }
  function workHtml() {
    P.renderedMode = P.partMode ? 'parts' : 'single';
    const info = pairInfo();
    const schemeFound = !!P.schemeText;
    const viewer = '<section class="card pp-viewer" aria-label="Real question paper page">' +
      '<div class="pp-toolbar" role="group" aria-label="PDF page controls">' +
        '<button type="button" class="btn btn-secondary btn-sm" data-action="ppPrevPage"' + (P.page <= 1 ? ' disabled' : '') + '>' + icon('chevronLeft', 16) + 'Previous</button>' +
        '<label class="pp-page-label">Page <input class="input pp-page-input" type="number" min="1" max="' + P.pageCount + '" value="' + P.page + '" data-change="ppPage" aria-label="Page number"> of ' + P.pageCount + '</label>' +
        '<button type="button" class="btn btn-secondary btn-sm" data-action="ppNextPage"' + (P.page >= P.pageCount ? ' disabled' : '') + '>Next ' + icon('chevronRight', 16) + '</button>' +
        '<span class="pp-toolbar-gap"></span>' +
        '<button type="button" class="btn btn-secondary btn-sm" data-action="ppZoomOut" aria-label="Zoom out">−</button>' +
        '<button type="button" class="btn btn-secondary btn-sm" data-action="ppZoomIn" aria-label="Zoom in">+</button>' +
        '<button type="button" class="btn btn-secondary btn-sm' + (P.fitWidth ? ' is-on' : '') + '" data-action="ppFitWidth">Fit width</button>' +
      '</div>' +
      '<div class="pp-canvas-wrap"><canvas id="pp-canvas" aria-label="Question paper page ' + P.page + '"></canvas><p id="pp-page-status" class="pp-page-status" role="status"></p></div>' +
    '</section>';
    // Round 45: the real mark scheme text stays in P.schemeText for marking only.
    // It is not written to the DOM until the result screen after marking.
    if (P.partMode) {
      const cards = (P.parts || []).map(function (part, i) { return partCardHtml(part, i); }).join('');
      const active = P.parts[P.activePart];
      const activeNote = active && !active.skipped
        ? '<p class="pp-muted pp-active-part-note">Highlighted on the page: ' + esc(active.displayLabel || active.label) + '</p>'
        : (active && active.skipped ? '<p class="pp-muted pp-active-part-note">' + esc(active.displayLabel || active.label) + ' is skipped because it needs a drawing.</p>' : '');
      return '<div class="pp-work">' + viewer +
        '<aside class="card pp-answer-card pp-parts-card" aria-label="Answers for each question part">' +
          '<h2 class="section-title">Answer each part</h2>' +
          (P.ocrNotice ? '<p class="pp-muted pp-ocr-notice" role="status">' + esc(P.ocrNotice) + '</p>' : '') +
          '<p class="pp-muted">Exam practice only. Each part is marked on its own marks and its own mark scheme lines.</p>' +
          '<label class="pp-field-label" for="pp-qnum">Question number</label>' +
          '<input id="pp-qnum" class="input pp-qnum" type="text" value="' + attr(P.qNum) + '" data-input="ppQNum" autocomplete="off" spellcheck="false" placeholder="e.g. 1 or 2(b)">' +
          activeNote +
          '<div class="pp-parts-list" data-pp-parts>' + cards + '</div>' +
        '</aside>' +
      '</div>';
    }
    return '<div class="pp-work">' + viewer +
      '<aside class="card pp-answer-card" aria-label="Answer box">' +
        '<h2 class="section-title">Your answer</h2>' +
        (P.ocrNotice ? '<p class="pp-muted pp-ocr-notice" role="status">' + esc(P.ocrNotice) + '</p>' : '') +
        '<p class="pp-muted">Exam practice only. No lesson steps and no hints before marking.</p>' +
        '<label class="pp-field-label" for="pp-qnum">Question number</label>' +
        '<input id="pp-qnum" class="input pp-qnum" type="text" value="' + attr(P.qNum) + '" data-input="ppQNum" autocomplete="off" spellcheck="false" placeholder="e.g. 1 or 2(b)">' +
        '<p id="pp-marks" class="pp-marks">' + (P.marksAvailable ? ('Marks available: ' + esc(P.marksRaw && P.marksRaw !== 'from mark scheme' ? P.marksRaw : P.marksAvailable + ' mark' + (P.marksAvailable === 1 ? '' : 's'))) : 'Marks available: not detected yet') + '</p>' +
        '<p id="pp-analysis-error" class="pp-inline-error" role="alert"' + (P.analysisError ? '' : ' hidden') + '>' + esc(P.analysisError) + '</p>' +
        '<p class="pp-muted pp-scheme-hidden-note">Mark scheme appears after you mark your answer.</p>' +
        '<label class="pp-field-label" for="pp-answer">Type your full answer</label>' +
        '<textarea id="pp-answer" class="input pp-answer-box" data-input="ppAnswer" rows="10" placeholder="Write your full answer here. Include working, units and key words.">' + esc(P.answer) + '</textarea>' +
        '<p id="pp-mark-error" class="pp-inline-error" role="alert"' + (P.markError ? '' : ' hidden') + '>' + esc(P.markError) + '</p>' +
        '<button type="button" id="pp-mark-btn" class="btn btn-primary pp-mark-btn" data-action="ppMarkAnswer"' + (P.marking || !schemeFound || !P.marksAvailable ? ' disabled' : '') + '>' + (P.marking ? 'Marking…' : 'Mark my answer') + '</button>' +
        (!info.ok && P.schemeFile === P.questionFile ? '<p class="pp-inline-error" role="alert">' + esc(info.message) + '</p>' : '') +
      '</aside>' +
    '</div>';
  }
  function scanSummaryHtml() {
    const s = P.scanSummary;
    if (!s) return '';
    return '<div class="pp-scan-summary" data-pp-scan-summary>' +
      '<p><strong>Kept ' + s.papersKept + ' past paper' + (s.papersKept === 1 ? '' : 's') + '</strong> with ' + s.markSchemesPaired + ' mark scheme' + (s.markSchemesPaired === 1 ? '' : 's') + '.</p>' +
      '<p class="pp-muted">Skipped ' + s.filesSkipped + ' file' + (s.filesSkipped === 1 ? '' : 's') + ' that ' + (s.filesSkipped === 1 ? 'is' : 'are') + ' not past papers.</p></div>';
  }
  function libraryHtml() {
    if (!P.lastFolder) return '';
    if (!P.papers.length) {
      if (P.scanning) return '<section class="card pp-library"><p class="pp-muted">Scanning PDFs and sorting past papers…</p></section>';
      const summary = scanSummaryHtml();
      if (!summary) return '<section class="card"><p class="pp-empty">No PDF files were found in this folder or its subfolders. Choose another folder that contains your past papers and mark schemes.</p></section>';
      return '<section class="card pp-library"><div class="card-head"><div><p class="eyebrow">Past paper library</p><h2 class="section-title">Past papers by subject</h2></div></div>' + summary + '<p class="pp-empty">No exam question papers were found in this folder or its subfolders. Skipped ' + P.scanSummary.filesSkipped + ' file' + (P.scanSummary.filesSkipped === 1 ? '' : 's') + ' that ' + (P.scanSummary.filesSkipped === 1 ? 'is' : 'are') + ' not past papers. Choose another folder that contains your past papers and mark schemes.</p></section>';
    }
    const active = P.subjectFilter || 'all';
    const total = P.papers.length;
    const filters = '<div class="pp-subject-filters" role="group" aria-label="Filter past papers by subject">' +
      '<button type="button" class="pp-subject-filter' + (active === 'all' ? ' is-on' : '') + '" data-action="ppFilterSubject" data-subject="all" aria-pressed="' + (active === 'all' ? 'true' : 'false') + '">All <span class="pp-count">' + total + '</span></button>' +
      P.subjects.map(function (s) {
        return '<button type="button" class="pp-subject-filter' + (active === s.key ? ' is-on' : '') + '" data-action="ppFilterSubject" data-subject="' + attr(s.key) + '" aria-pressed="' + (active === s.key ? 'true' : 'false') + '">' + esc(s.label) + ' <span class="pp-count">' + s.count + '</span></button>';
      }).join('') + '</div>';
    const groups = P.subjects.filter(function (s) { return active === 'all' || s.key === active; }).map(function (s) {
      const papers = P.papers.filter(function (p) { return p.subject === s.key; });
      if (!papers.length) return '';
      const rows = papers.map(function (p) {
        const scheme = p.scheme;
        const where = [p.subfolder ? p.subfolder : '', scheme ? 'Mark scheme: ' + scheme.name : 'No mark scheme found'].filter(Boolean).join(' · ');
        return '<li class="pp-paper-row"><div class="pp-paper-main"><p class="pp-paper-name">' + esc(p.name) + '</p><p class="pp-muted">' + esc(where) + '</p></div>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-action="ppOpenListedPaper" data-rel="' + attr(p.rel) + '" aria-label="Open ' + attr(p.name) + '"' + (scheme ? '' : ' disabled') + '>' + icon('file', 15) + 'Open paper</button></li>';
      }).join('');
      return '<section class="pp-subject-group" data-pp-subject="' + attr(s.key) + '"><h3 class="pp-subject-title">' + esc(s.label) + ' <span class="pp-count">' + papers.length + '</span></h3><ul class="pp-paper-list">' + rows + '</ul></section>';
    }).join('');
    return '<section class="card pp-library" aria-label="Past papers by subject"><div class="card-head"><div><p class="eyebrow">Past paper library</p><h2 class="section-title">Past papers by subject</h2></div><span class="badge is-info">' + total + '</span></div>' +
      scanSummaryHtml() + filters + groups + '</section>';
  }
  function historyHtml() {
    if (!P.attempts.length) return '';
    const rows = P.attempts.slice(0, 30).map(function (a) {
      return '<li class="pp-history-row"><div><p class="pp-history-title">Q' + esc(a.questionNumber) + ' · ' + esc(a.marksAwarded) + ' / ' + esc(a.marksAvailable) + ' marks</p>' +
        '<p class="pp-muted">' + esc(a.paperName || 'Past paper') + (a.savedAt ? ' · ' + esc(String(a.savedAt).replace('T', ' ').slice(0, 16)) : '') + '</p></div>' +
        '<button type="button" class="btn btn-secondary btn-sm" data-action="ppViewAttempt" data-id="' + attr(a.id) + '">View attempt</button></li>';
    }).join('');
    return '<section class="card pp-history"><div class="card-head"><div><p class="eyebrow">Saved offline</p><h2 class="section-title">Past attempts</h2></div><span class="badge is-info">' + P.attempts.length + '</span></div>' +
      '<p class="pp-muted">Each marked attempt is saved as JSON in OnTask’s data folder so you can review it later.</p><ul class="pp-history-list">' + rows + '</ul></section>';
  }
  window.pastPapersView = function () {
    const head = pageHead('Exam practice', 'Past papers',
      'Choose a real paper and its mark scheme from your folder. See the actual PDF page, type your answer beside it, and get strict marking against the official mark scheme.',
      '<button type="button" class="btn btn-secondary" data-action="ppChooseFolder">' + icon('file', 18) + 'Choose folder</button>');
    if (!P.loaded) {
      return '<div class="page past-papers-page">' + head + '<section class="card"><p class="pp-muted">' + (P.scanning ? 'Scanning PDFs and sorting past papers…' : 'Loading your past papers…') + '</p></section></div>';
    }
    let folderBar = '<section class="card pp-folder-card"><div class="pp-folder-row"><div><p class="eyebrow">Past papers folder</p>' +
      '<p class="pp-folder-path">' + (P.lastFolder ? esc(P.lastFolder) : 'No folder chosen yet. Choose the folder that holds your past paper PDFs.') + '</p></div>' +
      '<div class="pp-folder-actions"><button type="button" class="btn btn-secondary" data-action="ppChooseFolder">' + icon('file', 17) + (P.lastFolder ? 'Change folder' : 'Choose folder') + '</button>' +
      (P.lastFolder ? '<button type="button" class="btn btn-secondary" data-action="ppRefreshFolder">Refresh list</button>' : '') + '</div></div>' +
      (P.folderError ? '<p class="pp-inline-error" role="alert">' + esc(P.folderError) + '</p>' : '') +
      '<p class="pp-muted">OnTask reads PDFs from this folder and its subfolders when you open them. It does not copy or change your papers. ' + (P.lastFolder ? esc(P.folderTruncated ? ('Showing the first ' + P.folderTotal + ' PDFs found. This folder has more PDFs; choose a narrower folder to see the rest.') : (P.scanning ? 'Scanning PDFs and sorting past papers…' : '')) : '') + '</p></section>';
    if (!P.lastFolder) return '<div class="page past-papers-page">' + head + folderBar + '</div>';
    const library = libraryHtml();
    if (!P.papers.length) return '<div class="page past-papers-page">' + head + folderBar + library + '</div>';
    const info = pairInfo();
    const pairing = '<section class="card pp-pair-card"><div class="card-head"><div><p class="eyebrow">Pairing</p><h2 class="section-title">Question paper and mark scheme</h2></div></div>' +
      '<div class="pp-pair-grid"><div class="form-field"><label class="pp-field-label" for="pp-question-file">Question paper PDF</label>' +
      '<select id="pp-question-file" class="input" data-change="ppQuestionFile">' + selectOptions(paperNames(), P.questionFile, 'Choose question paper PDF') + '</select></div>' +
      '<div class="form-field"><label class="pp-field-label" for="pp-scheme-file">Mark scheme PDF</label>' +
      '<select id="pp-scheme-file" class="input" data-change="ppSchemeFile">' + selectOptions(schemeNames(), P.schemeFile, 'Choose mark scheme PDF') + '</select></div></div>' +
      '<p class="pp-pair-message' + (info.ok ? ' is-ok' : '') + '" role="status">' + esc(P.pairMessage || info.message) + '</p>' +
      '<div class="pp-pair-actions"><button type="button" class="btn btn-primary" data-action="ppOpenPaper"' + (P.openBusy || !info.ok ? ' disabled' : '') + '>' + (P.openBusy ? 'Opening…' : 'Open paper') + '</button></div></section>';
    let body = '';
    if (P.result) body = resultHtml();
    else if (P.pdfError) body = '<section class="card"><p class="pp-inline-error" role="alert">' + esc(P.pdfError) + '</p><button type="button" class="btn btn-secondary" data-action="ppOpenPaper">Try opening again</button></section>';
    else if (P.questionDoc && P.schemeDoc) body = workHtml();
    else body = '<section class="card"><p class="pp-empty">Choose a question paper and its matching mark scheme, then press Open paper.</p></section>';
    return '<div class="page past-papers-page">' + head + folderBar + library + pairing + body + historyHtml() + '</div>';
  };

  async function chooseFolder() {
    P.folderError = '';
    try {
      const res = await api.pastPapersChooseFolder();
      if (!res || res.canceled) return;
      P.lastFolder = res.lastFolder || '';
      P.pdfs = []; P.papers = []; P.subjects = []; P.skipped = []; P.scanSummary = null; P.subjectFilter = 'all';
      P.folderTruncated = !!res.truncated; P.folderTotal = res.totalFound || 0; P.folderLimit = res.limit || 0;
      clearPaperSelection();
      P.scanning = true;
      try { renderApp(); } catch (e) {}
      try {
        const scan = await scanFolderWithTimeout(P.lastFolder);
        applyScanResult(scan);
      } catch (e) {
        P.folderError = (e && e.message) || 'That folder could not be opened.';
        P.pdfs = []; P.papers = []; P.subjects = []; P.skipped = []; P.scanSummary = null; P.folderTruncated = false;
      }
      P.scanning = false;
    } catch (e) { P.scanning = false; P.folderError = (e && e.message) || 'That folder could not be opened.'; }
    try { renderApp(); } catch (e) {}
  }
  async function refreshFolder() {
    if (!P.lastFolder) return;
    P.folderError = ''; P.scanning = true;
    try { renderApp(); } catch (e) {}
    try {
      const res = await scanFolderWithTimeout(P.lastFolder);
      applyScanResult(res);
      if (P.questionFile && !findPdf(P.questionFile)) { P.questionFile = ''; P.schemeFile = ''; P.questionDoc = null; P.schemeDoc = null; P.result = null; }
      if (P.schemeFile && !findPdf(P.schemeFile)) { P.schemeFile = ''; P.schemeDoc = null; P.result = null; }
      P.attempts = ((await api.pastPapersGetState()) || {}).attempts || P.attempts;
    } catch (e) { P.folderError = (e && e.message) || 'The folder could not be read.'; }
    P.scanning = false;
    try { renderApp(); } catch (e) {}
  }
  async function openPaper() {
    if (P.openBusy) return;
    const info = pairInfo();
    if (!info.ok) { P.pairMessage = info.message; P.markError = ''; try { renderApp(); } catch (e) {} return; }
    P.openBusy = true; P.pdfError = ''; P.analysisError = ''; P.markError = ''; P.result = null; P.reviewing = false; P.saveError = '';
    resetParts();
    P.analysisToken += 1;
    P.docs = {}; P.pageTexts = {}; P.pageSources = {}; P.questionDoc = null; P.schemeDoc = null; P.schemeText = ''; P.schemeLines = []; P.schemePage = 0; P.schemePageCount = 0; P.questionText = ''; P.marksAvailable = null; P.marksRaw = ''; P.page = 1; P.pageCount = 0; P.zoom = 1; P.fitWidth = true; P.answer = ''; P.qNum = '1'; P.ocrNotice = ''; P.analysisError = '';
    P.resultSchemeDoc = null; P.resultSchemeDocPath = ''; P.schemeViewPage = 1; P.schemeViewPageCount = 1; P.schemeRenderToken += 1;
    try { renderApp(); } catch (e) {}
    try {
      const qDoc = await getPdfDoc(P.questionFile, 'q');
      const sDoc = await getPdfDoc(P.schemeFile, 's');
      if (!qDoc || !qDoc.numPages) throw new Error('This question paper PDF has no pages.');
      if (!sDoc || !sDoc.numPages) throw new Error('This mark scheme PDF has no pages.');
      P.questionDoc = qDoc; P.schemeDoc = sDoc;
      P.questionDocPath = P.questionFile; P.schemeDocPath = P.schemeFile;
      P.pageCount = qDoc.numPages; P.page = 1;
      P.openBusy = false;
      try { renderApp(); } catch (e) {}
      scheduleAnalyze();
    } catch (err) {
      P.questionDoc = null; P.schemeDoc = null; P.openBusy = false;
      const msg = (err && err.message) || 'The PDF could not be opened.';
      P.pdfError = /PDF|Invalid|password|corrupt|structure|reader/i.test(msg)
        ? 'This PDF could not be opened. It may be damaged, password-protected or unreadable. Nothing was marked. (' + msg + ')'
        : (msg + ' Nothing was marked.');
      try { renderApp(); } catch (e) {}
    }
  }
  function changePage(value) {
    const n = Math.max(1, Math.min(P.pageCount || 1, Math.floor(Number(value) || 1)));
    if (n === P.page) return;
    // Round 48: the paper is read on every page, so turning a page keeps the
    // same parts, answers and mark scheme links. Only the view moves.
    P.page = n; P.markError = '';
    try { renderApp(); } catch (e) {}
  }
  function changeQuestionFile(el) {
    P.questionFile = el.value || '';
    P.schemeFile = '';
    resetParts();
    P.questionDoc = null; P.schemeDoc = null; P.docs = {}; P.pageTexts = {}; P.pageSources = {}; P.result = null; P.reviewing = false; P.pdfError = ''; P.markError = '';
    P.schemeText = ''; P.schemeLines = []; P.schemePage = 0; P.schemePageCount = 0; P.questionText = ''; P.marksAvailable = null; P.marksRaw = ''; P.analysisError = ''; P.ocrNotice = '';
    P.resultSchemeDoc = null; P.resultSchemeDocPath = ''; P.schemeViewPage = 1; P.schemeViewPageCount = 1; P.schemeRenderToken += 1;
    if (P.questionFile) {
      const listed = P.papers.find(function (p) { return p.rel === P.questionFile; });
      if (listed && listed.schemeRel && findPdf(listed.schemeRel)) P.schemeFile = listed.schemeRel;
      else {
        const suggestion = PastPaperMode.suggestMarkScheme(P.questionFile, pdfNames());
        if (suggestion) P.schemeFile = suggestion;
      }
    }
    P.pairMessage = pairInfo().message;
    try { renderApp(); } catch (e) {}
  }
  async function openListedPaper(btn) {
    const rel = btn && btn.dataset ? btn.dataset.rel : '';
    const paper = P.papers.find(function (p) { return p.rel === rel; }) || null;
    if (!paper || !paper.schemeRel) return;
    P.questionFile = paper.rel;
    P.schemeFile = paper.schemeRel;
    P.pairMessage = '';
    await openPaper();
  }
  function changeSchemeFile(el) {
    P.schemeFile = el.value || '';
    resetParts();
    P.schemeDoc = null; P.questionDoc = null; P.docs = {}; P.pageTexts = {}; P.pageSources = {}; P.result = null; P.reviewing = false; P.pdfError = ''; P.markError = '';
    P.schemeText = ''; P.schemeLines = []; P.schemePage = 0; P.schemePageCount = 0; P.questionText = ''; P.marksAvailable = null; P.marksRaw = ''; P.analysisError = ''; P.ocrNotice = '';
    P.resultSchemeDoc = null; P.resultSchemeDocPath = ''; P.schemeViewPage = 1; P.schemeViewPageCount = 1; P.schemeRenderToken += 1;
    P.pairMessage = pairInfo().message;
    try { renderApp(); } catch (e) {}
  }
  async function markAnswer() {
    if (P.marking) return;
    P.saveError = '';
    const info = pairInfo();
    if (!info.ok || !P.schemeFile) { showMarkError(info.ok ? 'Choose a mark scheme PDF first. Nothing was marked.' : info.message); return; }
    if (!P.questionDoc || !P.schemeDoc) { showMarkError('Open the question paper and mark scheme first. Nothing was marked.'); return; }
    if (!String(P.answer || '').trim()) { showMarkError('Type your answer first.'); return; }
    if (!P.questionText) { showMarkError('The question text could not be read from this page. Nothing was marked.'); return; }
    if (!P.schemeText) { showMarkError('No mark scheme lines were found for this question. Nothing was marked.'); return; }
    if (!P.marksAvailable) { showMarkError('The marks for this question could not be read. Nothing was marked.'); return; }
    P.marking = true; P.markError = ''; updateInfoDom();
    try {
      const res = await api.pastPapersMark({
        questionNumber: String(P.qNum || '').trim(), questionText: PastPaperMode.normalisePrivateUse(P.questionText),
        markSchemeText: PastPaperMode.normalisePrivateUse(P.schemeText), markSchemeLines: (P.schemeLines || []).map(PastPaperMode.normalisePrivateUse),
        answer: String(P.answer || ''), marksAvailable: P.marksAvailable,
        paperName: P.questionFile, schemeName: P.schemeFile, page: P.page
      });
      P.marking = false;
      if (!res || !res.ok) {
        showMarkError((res && (res.message || res.error)) || 'Groq did not return a mark. No marks were shown.');
        updateInfoDom(); return;
      }
      const m = res.mark;
      const record = {
        paperName: P.questionFile, schemeName: P.schemeFile, page: P.page,
        schemePage: P.schemePage || 1, schemePageCount: P.schemePageCount || (P.schemeDoc && P.schemeDoc.numPages) || 1,
        questionNumber: String(P.qNum || '').trim(), questionText: P.questionText,
        markSchemeText: P.schemeText, answer: String(P.answer || ''),
        marksAwarded: m.marksAwarded, marksAvailable: m.marksAvailable,
        earned: m.earned, missed: m.missed, why: m.why, model: res.model || ''
      };
      let saved = null;
      try {
        saved = await api.pastPapersSaveAttempt(record);
        const list = await api.pastPapersListAttempts();
        P.attempts = (list && list.attempts) || P.attempts;
      } catch (saveErr) {
        P.saveError = 'Marked, but this attempt could not be saved offline: ' + ((saveErr && saveErr.message) || 'unknown error') + '.';
      }
      P.result = Object.assign({}, record, m, saved ? { id: saved.id, savedAt: saved.savedAt } : { savedAt: new Date().toISOString() });
      P.schemeViewPage = Math.max(1, Number(record.schemePage) || 1);
      P.schemeViewPageCount = Math.max(1, Number(record.schemePageCount) || 1);
      P.resultSchemeDoc = P.schemeDoc; P.resultSchemeDocPath = record.schemeName;
      P.reviewing = false;
      updateInfoDom();
      try { renderApp(); } catch (e) {}
    } catch (err) {
      P.marking = false;
      showMarkError((err && err.message) || 'Groq could not be reached. No marks were shown.');
      updateInfoDom();
    }
  }

  async function markPart(index) {
    if (P.marking) return;
    const part = P.parts[index];
    if (!part || part.skipped) return; // A drawing part is never sent for marking.
    const info = pairInfo();
    if (!info.ok || !P.schemeFile) { part.markError = info.ok ? 'Choose a mark scheme PDF first. Nothing was marked.' : info.message; try { renderApp(); } catch (e) {} return; }
    if (!String(part.answer || '').trim()) { part.markError = 'Type your answer first.'; try { renderApp(); } catch (e) {} return; }
    if (!part.questionText) { part.markError = 'The question text could not be read from this page. Nothing was marked.'; try { renderApp(); } catch (e) {} return; }
    if (!part.schemeText) { part.markError = 'No mark scheme lines were found for this part. Nothing was marked.'; try { renderApp(); } catch (e) {} return; }
    if (!part.marksAvailable) { part.markError = 'The marks for this part could not be read. Nothing was marked.'; try { renderApp(); } catch (e) {} return; }
    const partLabel = String(part.label || part.questionNumber || '').trim();
    const partQuestionText = part.questionText;
    const partSchemeText = part.schemeText;
    const partSchemeLines = (part.schemeLines || []).slice();
    const partSchemePage = part.schemePage || 0;
    const partSchemePageCount = part.schemePageCount || 0;
    const partMarksAvailable = part.marksAvailable;
    const partAnswer = String(part.answer || '');
    P.saveError = ''; part.markError = '';
    P.marking = true; P.markingPart = index; P.activePart = index;
    syncActivePart();
    try { renderApp(); } catch (e) {}
    function livePart() {
      const found = P.parts.find(function (p) { return String(p.label || p.questionNumber || '').trim() === partLabel; });
      return found || P.parts[index] || part;
    }
    try {
      const res = await api.pastPapersMark({
        questionNumber: partLabel, questionText: PastPaperMode.normalisePrivateUse(partQuestionText),
        markSchemeText: PastPaperMode.normalisePrivateUse(partSchemeText), markSchemeLines: partSchemeLines.map(PastPaperMode.normalisePrivateUse),
        answer: partAnswer, marksAvailable: partMarksAvailable,
        paperName: P.questionFile, schemeName: P.schemeFile, page: P.page
      });
      P.marking = false; P.markingPart = -1;
      // The part list can be rebuilt while the mark request is in flight. Always
      // attach the result to the part object that is in P.parts now.
      let live = livePart();
      if (!res || !res.ok) {
        live.markError = (res && (res.message || res.error)) || 'Groq did not return a mark. No marks were shown.';
        try { renderApp(); } catch (e) {}
        return;
      }
      const m = res.mark;
      const record = {
        paperName: P.questionFile, schemeName: P.schemeFile, page: P.page,
        schemePage: partSchemePage || 1, schemePageCount: partSchemePageCount || (P.schemeDoc && P.schemeDoc.numPages) || 1,
        questionNumber: partLabel, questionText: partQuestionText,
        markSchemeText: partSchemeText, answer: partAnswer,
        marksAwarded: m.marksAwarded, marksAvailable: m.marksAvailable,
        earned: m.earned, missed: m.missed, why: m.why, model: res.model || ''
      };
      let saved = null;
      try {
        saved = await api.pastPapersSaveAttempt(record);
        const list = await api.pastPapersListAttempts();
        P.attempts = (list && list.attempts) || P.attempts;
      } catch (saveErr) {
        P.saveError = 'Marked, but this attempt could not be saved offline: ' + ((saveErr && saveErr.message) || 'unknown error') + '.';
      }
      live = livePart();
      const result = Object.assign({}, record, m, saved ? { id: saved.id, savedAt: saved.savedAt } : { savedAt: new Date().toISOString() });
      live.result = result;
      live.answer = partAnswer;
      live.markError = '';
      const liveIndex = P.parts.indexOf(live);
      P.activePart = liveIndex >= 0 ? liveIndex : index;
      P.result = result;
      P.resultPart = P.activePart;
      P.schemeViewPage = Math.max(1, Number(record.schemePage) || 1);
      P.schemeViewPageCount = Math.max(1, Number(record.schemePageCount) || 1);
      P.resultSchemeDoc = P.schemeDoc; P.resultSchemeDocPath = record.schemeName;
      P.reviewing = false;
      try { renderApp(); } catch (e) {}
    } catch (err) {
      P.marking = false; P.markingPart = -1;
      livePart().markError = (err && err.message) || 'Groq could not be reached. No marks were shown.';
      try { renderApp(); } catch (e) {}
    }
  }

  window.PastPapersUI.actions = {
    async ppChooseFolder() { await chooseFolder(); },
    // Folder picker accepts a parent folder; recursive scan shows nested PDFs with subfolder labels.
    async ppRefreshFolder() { await refreshFolder(); },
    async ppOpenPaper() { await openPaper(); },
    async ppOpenListedPaper(btn) { await openListedPaper(btn); },
    ppFilterSubject(btn) { P.subjectFilter = (btn && btn.dataset && btn.dataset.subject) || 'all'; try { renderApp(); } catch (e) {} },
    ppPrevPage() { changePage(P.page - 1); },
    ppNextPage() { changePage(P.page + 1); },
    ppZoomIn() { P.fitWidth = false; P.zoom = Math.min(3, Math.round((Number(P.zoom) || 1) * 10 + 2) / 10); try { renderApp(); } catch (e) {} },
    ppZoomOut() { P.fitWidth = false; P.zoom = Math.max(0.3, Math.round((Number(P.zoom) || 1) * 10 - 2) / 10); try { renderApp(); } catch (e) {} },
    ppFitWidth() { P.fitWidth = true; try { renderApp(); } catch (e) {} },
    async     ppMarkAnswer() { await markAnswer(); },
    async ppMarkPart(btn) { await markPart(Number(btn && btn.dataset ? btn.dataset.partIndex : -1)); },
    ppSelectPart(btn) {
      const index = Number(btn && btn.dataset ? btn.dataset.partIndex : -1);
      if (!P.partMode || !P.parts[index]) return;
      if (P.activePart !== index) {
        P.activePart = index;
        syncActivePart();
      }
      // Update the card and note in place so the scroll position and page stay put.
      updateActivePartDom();
      try { renderCurrentPage(); } catch (e) {}
    },
    ppViewPartResult(btn) {
      const index = Number(btn && btn.dataset ? btn.dataset.partIndex : -1);
      const part = P.parts[index];
      if (!part || !part.result) return;
      P.result = part.result; P.resultPart = index; P.reviewing = false;
      P.schemeViewPage = Math.max(1, Number(part.result.schemePage) || 1);
      P.schemeViewPageCount = Math.max(1, Number(part.result.schemePageCount) || 1);
      P.resultSchemeDoc = P.schemeDoc; P.resultSchemeDocPath = part.result.schemeName || P.schemeFile;
      P.schemeRenderToken += 1;
      try { renderApp(); } catch (e) {}
    },
    ppSchemePrev() { changeSchemePage(-1); },
    ppSchemeNext() { changeSchemePage(1); },
    ppSchemeQuestionPage() {
      if (!P.result) return;
      P.schemeViewPage = Math.max(1, Number(P.result.schemePage) || 1);
      try { renderApp(); } catch (e) {}
    },
    ppTryAgain() {
      const index = P.resultPart;
      const part = index >= 0 ? P.parts[index] : null;
      if (part) {
        part.result = null; part.answer = ''; part.markError = '';
        P.activePart = index; syncActivePart();
      } else {
        P.answer = '';
      }
      P.result = null; P.resultPart = -1; P.reviewing = false; P.markError = ''; P.saveError = '';
      P.resultSchemeDoc = null; P.resultSchemeDocPath = ''; P.schemeViewPage = 1; P.schemeViewPageCount = 1; P.schemeRenderToken += 1;
      try { renderApp(); } catch (e) {}
      setTimeout(function () {
        const box = document.getElementById(part ? ('pp-answer-' + index) : 'pp-answer');
        if (box) { try { box.focus(); } catch (e) {} }
      }, 60);
    },
    ppNextQuestion() {
      const index = P.resultPart;
      if (index >= 0 && P.partMode) {
        let nextIndex = -1;
        for (let i = index + 1; i < P.parts.length; i += 1) {
          if (!P.parts[i].skipped) { nextIndex = i; break; }
        }
        if (nextIndex >= 0) {
          P.result = null; P.resultPart = -1; P.activePart = nextIndex; syncActivePart();
          P.reviewing = false; P.saveError = '';
          P.resultSchemeDoc = null; P.resultSchemeDocPath = ''; P.schemeViewPage = 1; P.schemeViewPageCount = 1; P.schemeRenderToken += 1;
          try { renderApp(); } catch (e) {}
          setTimeout(function () { const box = document.getElementById('pp-answer-' + nextIndex); if (box) { try { box.focus(); } catch (e) {} } }, 60);
          return;
        }
      }
      const next = PastPaperMode.nextQuestionNumber(P.qNum);
      P.result = null; P.resultPart = -1; P.reviewing = false; P.answer = ''; P.markError = ''; P.saveError = ''; P.analysisError = '';
      resetParts();
      P.resultSchemeDoc = null; P.resultSchemeDocPath = ''; P.schemeViewPage = 1; P.schemeViewPageCount = 1; P.schemeRenderToken += 1;
      if (next) P.qNum = next;
      try { renderApp(); } catch (e) {}
    },
    ppBackToPaper() {
      P.result = null; P.resultPart = -1; P.reviewing = false; P.markError = ''; P.saveError = '';
      P.resultSchemeDoc = null; P.resultSchemeDocPath = ''; P.schemeViewPage = 1; P.schemeViewPageCount = 1; P.schemeRenderToken += 1;
      try { renderApp(); } catch (e) {}
    },
    ppViewAttempt(btn) {
      const id = btn && btn.dataset ? btn.dataset.id : '';
      const found = P.attempts.find(function (a) { return a.id === id; });
      if (!found) return;
      P.saveError = '';
      P.resultPart = -1;
      P.result = Object.assign({}, found, { savedAttempt: true });
      P.schemeViewPage = Math.max(1, Number(found.schemePage) || 1);
      P.schemeViewPageCount = Math.max(1, Number(found.schemePageCount) || 1);
      P.resultSchemeDoc = null; P.resultSchemeDocPath = ''; P.schemeRenderToken += 1;
      P.reviewing = true;
      try { renderApp(); } catch (e) {}
    }
  };
  window.PastPapersUI.changes = {
    ppQuestionFile(el) { changeQuestionFile(el); },
    ppSchemeFile(el) { changeSchemeFile(el); },
    ppPage(el) { changePage(el.value); },
    ppSchemePage(el) {
      if (!P.result) return;
      const count = Math.max(1, Number(P.schemeViewPageCount) || (P.resultSchemeDoc && P.resultSchemeDoc.numPages) || 1);
      P.schemeViewPage = Math.max(1, Math.min(count, Math.floor(Number(el.value) || 1)));
      try { renderApp(); } catch (e) {}
    }
  };
  window.PastPapersUI.inputs = {
    ppQNum(el) {
      P.analysisToken += 1;
      resetParts();
      P.qNum = el.value || '';
      P.analysisError = '';
      P.markError = '';
      P.questionText = ''; P.marksAvailable = null; P.marksRaw = ''; P.schemeText = ''; P.schemeLines = [];
      updateInfoDom();
      scheduleAnalyze();
    },
    ppAnswer(el) {
      P.answer = el.value || '';
      if (P.markError) showMarkError('');
      setMarkButton();
    },
    ppPartAnswer(el) {
      const index = Number(el && el.dataset ? el.dataset.partIndex : -1);
      const part = P.parts[index];
      if (!part || part.skipped) return;
      part.answer = el.value || '';
      if (part.markError) {
        part.markError = '';
        const err = document.getElementById('pp-mark-error-' + index);
        if (err) { err.textContent = ''; err.hidden = true; }
      }
      const card = el.closest ? el.closest('.pp-part-card') : null;
      const btn = card ? card.querySelector('[data-action="ppMarkPart"]') : null;
      if (btn) btn.disabled = P.marking || !part.schemeText || !part.marksAvailable;
      if (index === P.activePart) P.answer = part.answer;
    }
  };
})();
