'use strict';
/*
 * Round 39: Past papers mode. Real PDFs from a chosen folder, real pdf.js page
 * rendering, a side answer box, strict Groq marking against the real mark
 * scheme, offline saved attempts. No lesson steps, no hints, no invented marks.
 */
/* global api, esc, attr, icon, pageHead, PastPaperMode, pdfjsLib */

(function () {
  const P = {
    loaded: false, loading: false, lastFolder: '', pdfs: [], folderError: '', folderTruncated: false, folderTotal: 0, folderLimit: 0,
    questionFile: '', schemeFile: '', pairMessage: '', openBusy: false,
    questionDoc: null, schemeDoc: null, questionDocPath: '', schemeDocPath: '',
    docs: {}, pageTexts: {}, page: 1, pageCount: 0, zoom: 1, fitWidth: true,
    qNum: '1', answer: '', answerDraftKey: '',
    questionText: '', marksAvailable: null, marksRaw: '', schemeText: '', schemeLines: [],
    analysisError: '', analysisToken: 0, analyzeTimer: null, analyzeBusy: false,
    pdfError: '', textLayerMissing: false,
    marking: false, markError: '', saveError: '', result: null, reviewing: false, attempts: [],
    renderToken: 0, renderTask: null
  };
  window.PastPapersUI = { state: P, actions: {}, forms: {}, changes: {}, inputs: {}, afterRender: afterRender };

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
  function findPdf(key) { return P.pdfs.find(function (f) { return pdfKey(f) === key; }) || null; }
  function setMarkButton() {
    const btn = document.getElementById('pp-mark-btn');
    if (!btn) return;
    btn.disabled = P.marking || !P.questionDoc || !P.schemeDoc || !P.schemeText || !P.marksAvailable;
    btn.innerHTML = P.marking ? 'Marking…' : 'Mark my answer';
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
    const scheme = document.getElementById('pp-scheme-band');
    if (scheme) {
      scheme.innerHTML = P.schemeText
        ? '<pre class="pp-scheme-pre">' + esc(PastPaperMode.normalisePrivateUse(P.schemeText)) + '</pre>'
        : '<p class="pp-muted">' + (P.analyzeBusy ? 'Reading the mark scheme band…' : 'No mark scheme band for this question yet.') + '</p>';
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
    try {
      const st = await api.pastPapersGetState();
      P.lastFolder = (st && st.lastFolder) || '';
      P.attempts = (st && st.attempts) || [];
      if (P.lastFolder) {
        try {
          const res = await api.pastPapersListFolder(P.lastFolder);
          P.lastFolder = res.lastFolder || P.lastFolder;
          P.pdfs = res.files || [];
          P.folderTruncated = !!res.truncated; P.folderTotal = res.totalFound || P.pdfs.length; P.folderLimit = res.limit || 0;
        } catch (e) { P.folderError = e.message || 'The last folder could not be read. Choose it again.'; P.pdfs = []; P.folderTruncated = false; }
      }
    } catch (e) { P.folderError = e.message || 'Past papers could not be loaded.'; }
    P.loaded = true; P.loading = false;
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
  async function getPageText(docKey, doc, pageNum) {
    const key = docKey + '|' + pageNum;
    if (Object.prototype.hasOwnProperty.call(P.pageTexts, key)) return P.pageTexts[key];
    const page = await doc.getPage(pageNum);
    const tc = await page.getTextContent();
    let out = '';
    let lastY = null;
    (tc.items || []).forEach(function (it) {
      if (!it || typeof it.str !== 'string') return;
      const y = it.transform && it.transform.length >= 6 ? it.transform[5] : null;
      if (lastY !== null && y !== null && Math.abs(y - lastY) > 2.2) out += '\n';
      out += it.str;
      if (it.hasEOL) out += '\n';
      lastY = y;
    });
    P.pageTexts[key] = out;
    return out;
  }
  async function getAllText(docKey, doc) {
    const parts = [];
    for (let i = 1; i <= doc.numPages; i += 1) {
      parts.push(await getPageText(docKey, doc, i));
    }
    return parts;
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
    P.textLayerMissing = false;
    if (!P.questionDoc || !P.schemeDoc) { updateInfoDom(); return; }
    const qNum = String(P.qNum || '').trim();
    if (!qNum) { P.schemeText = ''; P.schemeLines = []; P.analysisError = 'Type a question number, for example 1 or 2(b).'; updateInfoDom(); return; }
    P.analyzeBusy = true;
    updateInfoDom();
    try {
      const qPageText = await getPageText('q:' + P.questionFile, P.questionDoc, P.page);
      if (token !== P.analysisToken) return;
      if (!PastPaperMode.hasTextLayer([qPageText])) {
        P.textLayerMissing = true; P.schemeText = ''; P.schemeLines = [];
        P.analysisError = 'This page has no text layer, so OnTask cannot read the question. It will not guess a mark.';
        updateInfoDom(); return;
      }
      const qRes = PastPaperMode.extractQuestionFromPages([qPageText], qNum);
      if (!qRes.found) {
        P.schemeText = ''; P.schemeLines = [];
        P.analysisError = 'Question ' + qNum + ' was not found on this page. Type the question number as printed on this page, or turn to the page where that question starts.';
        updateInfoDom(); return;
      }
      const schemePages = await getAllText('s:' + P.schemeFile, P.schemeDoc);
      if (token !== P.analysisToken) return;
      if (!PastPaperMode.hasTextLayer(schemePages)) {
        P.schemeText = ''; P.schemeLines = []; P.marksAvailable = qRes.marksAvailable; P.marksRaw = qRes.marksRaw; P.questionText = qRes.questionText;
        P.analysisError = 'The mark scheme PDF has no text layer, so OnTask cannot read the official wording. Nothing will be marked.';
        updateInfoDom(); return;
      }
      const sRes = PastPaperMode.extractMarkSchemeFromPages(schemePages, qNum);
      if (!sRes.found) {
        P.questionText = qRes.questionText; P.marksAvailable = qRes.marksAvailable; P.marksRaw = qRes.marksRaw;
        P.schemeText = ''; P.schemeLines = [];
        P.analysisError = 'The mark scheme band for question ' + qNum + ' was not found in the mark scheme PDF. Nothing will be marked.';
        updateInfoDom(); return;
      }
      let marks = qRes.marksAvailable, raw = qRes.marksRaw;
      if (!marks && sRes.marksAvailableFromScheme) { marks = sRes.marksAvailableFromScheme; raw = 'from mark scheme'; }
      P.questionText = qRes.questionText;
      P.marksAvailable = marks || null;
      P.marksRaw = raw || '';
      P.schemeText = sRes.text;
      P.schemeLines = sRes.lines;
      if (!P.marksAvailable) {
        P.analysisError = 'The marks for question ' + qNum + ' could not be read from this page or the mark scheme. Choose another question or page. Nothing was marked.';
      }
    } catch (e) {
      if (token === P.analysisToken) {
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
      setPageStatus('');
      scheduleAnalyze();
    } catch (e) {
      if (token === P.renderToken) {
        if (e && e.name === 'RenderingCancelledException') return;
        setPageStatus('This PDF page could not be drawn. It may be damaged or unreadable. Nothing was marked.');
        P.pdfError = 'This PDF page could not be drawn. It may be damaged or unreadable. Nothing was marked.';
      }
    }
  }

  function afterRender() {
    if (!P.loaded && !P.loading) { loadInitial(); return; }
    if (P.result) return;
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
      '<section class="pp-official" aria-label="Real mark scheme"><h3 class="pp-subtitle">Official mark scheme for question ' + esc(r.questionNumber) + '</h3><pre class="pp-scheme-pre">' + esc(PastPaperMode.normalisePrivateUse(r.markSchemeText || '')) + '</pre></section>' +
      (P.saveError ? '<p class="pp-inline-error" role="alert">' + esc(P.saveError) + '</p>' : '') +
      '<div class="pp-result-actions">' +
        (r.savedAttempt
          ? '<button type="button" class="btn btn-secondary" data-action="ppBackToPaper">' + icon('arrowLeft', 17) + 'Back to question</button>'
          : '<button type="button" class="btn btn-secondary" data-action="ppTryAgain">Try this question again</button>' +
            '<button type="button" class="btn btn-primary" data-action="ppNextQuestion">Next question ' + icon('arrowRight', 17) + '</button>') +
      '</div>' +
    '</section>';
  }
  function workHtml() {
    const info = pairInfo();
    const schemeFound = !!P.schemeText;
    return '<div class="pp-work">' +
      '<section class="card pp-viewer" aria-label="Real question paper page">' +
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
      '</section>' +
      '<aside class="card pp-answer-card" aria-label="Answer box and mark scheme band">' +
        '<h2 class="section-title">Your answer</h2>' +
        '<p class="pp-muted">Exam practice only. No lesson steps and no hints before marking.</p>' +
        '<label class="pp-field-label" for="pp-qnum">Question number</label>' +
        '<input id="pp-qnum" class="input pp-qnum" type="text" value="' + attr(P.qNum) + '" data-input="ppQNum" autocomplete="off" spellcheck="false" placeholder="e.g. 1 or 2(b)">' +
        '<p id="pp-marks" class="pp-marks">' + (P.marksAvailable ? ('Marks available: ' + esc(P.marksRaw && P.marksRaw !== 'from mark scheme' ? P.marksRaw : P.marksAvailable + ' mark' + (P.marksAvailable === 1 ? '' : 's'))) : 'Marks available: not detected yet') + '</p>' +
        '<p id="pp-analysis-error" class="pp-inline-error" role="alert"' + (P.analysisError ? '' : ' hidden') + '>' + esc(P.analysisError) + '</p>' +
        '<div class="pp-scheme-band-wrap"><h3 class="pp-subtitle">Mark scheme band for this question</h3><div id="pp-scheme-band" class="pp-scheme-band">' + (schemeFound ? '<pre class="pp-scheme-pre">' + esc(PastPaperMode.normalisePrivateUse(P.schemeText)) + '</pre>' : '<p class="pp-muted">' + (P.analyzeBusy ? 'Reading the mark scheme band…' : 'No mark scheme band for this question yet.') + '</p>') + '</div></div>' +
        '<label class="pp-field-label" for="pp-answer">Type your full answer</label>' +
        '<textarea id="pp-answer" class="input pp-answer-box" data-input="ppAnswer" rows="10" placeholder="Write your full answer here. Include working, units and key words.">' + esc(P.answer) + '</textarea>' +
        '<p id="pp-mark-error" class="pp-inline-error" role="alert"' + (P.markError ? '' : ' hidden') + '>' + esc(P.markError) + '</p>' +
        '<button type="button" id="pp-mark-btn" class="btn btn-primary pp-mark-btn" data-action="ppMarkAnswer"' + (P.marking || !schemeFound || !P.marksAvailable ? ' disabled' : '') + '>' + (P.marking ? 'Marking…' : 'Mark my answer') + '</button>' +
        (!info.ok && P.schemeFile === P.questionFile ? '<p class="pp-inline-error" role="alert">' + esc(info.message) + '</p>' : '') +
      '</aside>' +
    '</div>';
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
      return '<div class="page past-papers-page">' + head + '<section class="card"><p class="pp-muted">Loading your past papers…</p></section></div>';
    }
    let folderBar = '<section class="card pp-folder-card"><div class="pp-folder-row"><div><p class="eyebrow">Past papers folder</p>' +
      '<p class="pp-folder-path">' + (P.lastFolder ? esc(P.lastFolder) : 'No folder chosen yet. Choose the folder that holds your past paper PDFs.') + '</p></div>' +
      '<div class="pp-folder-actions"><button type="button" class="btn btn-secondary" data-action="ppChooseFolder">' + icon('file', 17) + (P.lastFolder ? 'Change folder' : 'Choose folder') + '</button>' +
      (P.lastFolder ? '<button type="button" class="btn btn-secondary" data-action="ppRefreshFolder">Refresh list</button>' : '') + '</div></div>' +
      (P.folderError ? '<p class="pp-inline-error" role="alert">' + esc(P.folderError) + '</p>' : '') +
      '<p class="pp-muted">OnTask reads PDFs from this folder and its subfolders when you open them. It does not copy or change your papers. ' + (P.lastFolder ? esc(P.folderTruncated ? ('Showing the first ' + P.pdfs.length + ' PDFs found. This folder has more PDFs; choose a narrower folder to see the rest.') : (P.pdfs.length + ' PDF' + (P.pdfs.length === 1 ? '' : 's') + ' found.')) : '') + '</p></section>';
    if (!P.lastFolder) return '<div class="page past-papers-page">' + head + folderBar + '</div>';
    if (!P.pdfs.length) {
      return '<div class="page past-papers-page">' + head + folderBar + '<section class="card"><p class="pp-empty">No PDF files were found in this folder or its subfolders. Choose another folder that contains your past papers and mark schemes.</p></section></div>';
    }
    const names = pdfNames();
    const info = pairInfo();
    const pairing = '<section class="card pp-pair-card"><div class="card-head"><div><p class="eyebrow">Pairing</p><h2 class="section-title">Question paper and mark scheme</h2></div></div>' +
      '<div class="pp-pair-grid"><div class="form-field"><label class="pp-field-label" for="pp-question-file">Question paper PDF</label>' +
      '<select id="pp-question-file" class="input" data-change="ppQuestionFile">' + selectOptions(names, P.questionFile, 'Choose question paper PDF') + '</select></div>' +
      '<div class="form-field"><label class="pp-field-label" for="pp-scheme-file">Mark scheme PDF</label>' +
      '<select id="pp-scheme-file" class="input" data-change="ppSchemeFile">' + selectOptions(names, P.schemeFile, 'Choose mark scheme PDF') + '</select></div></div>' +
      '<p class="pp-pair-message' + (info.ok ? ' is-ok' : '') + '" role="status">' + esc(P.pairMessage || info.message) + '</p>' +
      '<div class="pp-pair-actions"><button type="button" class="btn btn-primary" data-action="ppOpenPaper"' + (P.openBusy || !info.ok ? ' disabled' : '') + '>' + (P.openBusy ? 'Opening…' : 'Open paper') + '</button></div></section>';
    let body = '';
    if (P.result) body = resultHtml();
    else if (P.pdfError) body = '<section class="card"><p class="pp-inline-error" role="alert">' + esc(P.pdfError) + '</p><button type="button" class="btn btn-secondary" data-action="ppOpenPaper">Try opening again</button></section>';
    else if (P.questionDoc && P.schemeDoc) body = workHtml();
    else body = '<section class="card"><p class="pp-empty">Choose a question paper and its matching mark scheme, then press Open paper.</p></section>';
    return '<div class="page past-papers-page">' + head + folderBar + pairing + body + historyHtml() + '</div>';
  };

  async function chooseFolder() {
    P.folderError = '';
    try {
      const res = await api.pastPapersChooseFolder();
      if (!res || res.canceled) return;
      P.lastFolder = res.lastFolder || '';
      P.pdfs = res.files || [];
      P.folderTruncated = !!res.truncated; P.folderTotal = res.totalFound || P.pdfs.length; P.folderLimit = res.limit || 0;
      P.questionFile = ''; P.schemeFile = ''; P.pairMessage = ''; P.result = null; P.reviewing = false;
      P.questionDoc = null; P.schemeDoc = null; P.docs = {}; P.pageTexts = {}; P.page = 1; P.pageCount = 0;
      P.answer = ''; P.questionText = ''; P.schemeText = ''; P.schemeLines = []; P.marksAvailable = null; P.marksRaw = '';
      P.analysisError = ''; P.pdfError = ''; P.markError = ''; P.textLayerMissing = false;
    } catch (e) { P.folderError = e.message || 'That folder could not be opened.'; }
    try { renderApp(); } catch (e) {}
  }
  async function refreshFolder() {
    if (!P.lastFolder) return;
    P.folderError = '';
    try {
      const res = await api.pastPapersListFolder(P.lastFolder);
      P.pdfs = res.files || [];
      P.folderTruncated = !!res.truncated; P.folderTotal = res.totalFound || P.pdfs.length; P.folderLimit = res.limit || 0;
      if (P.questionFile && !findPdf(P.questionFile)) { P.questionFile = ''; P.schemeFile = ''; P.questionDoc = null; P.schemeDoc = null; P.result = null; }
      if (P.schemeFile && !findPdf(P.schemeFile)) { P.schemeFile = ''; P.schemeDoc = null; P.result = null; }
      P.attempts = ((await api.pastPapersGetState()) || {}).attempts || P.attempts;
    } catch (e) { P.folderError = e.message || 'The folder could not be read.'; }
    try { renderApp(); } catch (e) {}
  }
  async function openPaper() {
    if (P.openBusy) return;
    const info = pairInfo();
    if (!info.ok) { P.pairMessage = info.message; P.markError = ''; try { renderApp(); } catch (e) {} return; }
    P.openBusy = true; P.pdfError = ''; P.analysisError = ''; P.markError = ''; P.result = null; P.reviewing = false; P.saveError = '';
    P.analysisToken += 1;
    P.docs = {}; P.pageTexts = {}; P.questionDoc = null; P.schemeDoc = null; P.schemeText = ''; P.schemeLines = []; P.questionText = ''; P.marksAvailable = null; P.marksRaw = ''; P.page = 1; P.pageCount = 0; P.zoom = 1; P.fitWidth = true; P.answer = ''; P.qNum = '1';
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
    P.analysisToken += 1;
    P.page = n; P.markError = ''; P.analysisError = '';
    P.questionText = ''; P.marksAvailable = null; P.marksRaw = ''; P.schemeText = ''; P.schemeLines = [];
    try { renderApp(); } catch (e) {}
  }
  function changeQuestionFile(el) {
    P.questionFile = el.value || '';
    P.schemeFile = '';
    P.questionDoc = null; P.schemeDoc = null; P.docs = {}; P.pageTexts = {}; P.result = null; P.reviewing = false; P.pdfError = ''; P.markError = '';
    P.schemeText = ''; P.schemeLines = []; P.questionText = ''; P.marksAvailable = null; P.marksRaw = ''; P.analysisError = '';
    if (P.questionFile) {
      const suggestion = PastPaperMode.suggestMarkScheme(P.questionFile, pdfNames());
      if (suggestion) P.schemeFile = suggestion;
    }
    P.pairMessage = pairInfo().message;
    try { renderApp(); } catch (e) {}
  }
  function changeSchemeFile(el) {
    P.schemeFile = el.value || '';
    P.schemeDoc = null; P.questionDoc = null; P.docs = {}; P.pageTexts = {}; P.result = null; P.reviewing = false; P.pdfError = ''; P.markError = '';
    P.schemeText = ''; P.schemeLines = []; P.questionText = ''; P.marksAvailable = null; P.marksRaw = ''; P.analysisError = '';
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
      P.reviewing = false;
      updateInfoDom();
      try { renderApp(); } catch (e) {}
    } catch (err) {
      P.marking = false;
      showMarkError((err && err.message) || 'Groq could not be reached. No marks were shown.');
      updateInfoDom();
    }
  }

  window.PastPapersUI.actions = {
    async ppChooseFolder() { await chooseFolder(); },
    // Folder picker accepts a parent folder; recursive scan shows nested PDFs with subfolder labels.
    async ppRefreshFolder() { await refreshFolder(); },
    async ppOpenPaper() { await openPaper(); },
    ppPrevPage() { changePage(P.page - 1); },
    ppNextPage() { changePage(P.page + 1); },
    ppZoomIn() { P.fitWidth = false; P.zoom = Math.min(3, Math.round((Number(P.zoom) || 1) * 10 + 2) / 10); try { renderApp(); } catch (e) {} },
    ppZoomOut() { P.fitWidth = false; P.zoom = Math.max(0.3, Math.round((Number(P.zoom) || 1) * 10 - 2) / 10); try { renderApp(); } catch (e) {} },
    ppFitWidth() { P.fitWidth = true; try { renderApp(); } catch (e) {} },
    async ppMarkAnswer() { await markAnswer(); },
    ppTryAgain() { P.result = null; P.reviewing = false; P.answer = ''; P.markError = ''; P.saveError = ''; try { renderApp(); } catch (e) {} setTimeout(function () { const box = document.getElementById('pp-answer'); if (box) { try { box.focus(); } catch (e) {} } }, 60); },
    ppNextQuestion() {
      const next = PastPaperMode.nextQuestionNumber(P.qNum);
      P.result = null; P.reviewing = false; P.answer = ''; P.markError = ''; P.saveError = ''; P.analysisError = '';
      if (next) P.qNum = next;
      try { renderApp(); } catch (e) {}
    },
    ppBackToPaper() { P.result = null; P.reviewing = false; P.markError = ''; P.saveError = ''; try { renderApp(); } catch (e) {} },
    ppViewAttempt(btn) {
      const id = btn && btn.dataset ? btn.dataset.id : '';
      const found = P.attempts.find(function (a) { return a.id === id; });
      if (!found) return;
      P.saveError = '';
      P.result = Object.assign({}, found, { savedAttempt: true });
      P.reviewing = true;
      try { renderApp(); } catch (e) {}
    }
  };
  window.PastPapersUI.changes = {
    ppQuestionFile(el) { changeQuestionFile(el); },
    ppSchemeFile(el) { changeSchemeFile(el); },
    ppPage(el) { changePage(el.value); }
  };
  window.PastPapersUI.inputs = {
    ppQNum(el) {
      P.analysisToken += 1;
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
    }
  };
})();
