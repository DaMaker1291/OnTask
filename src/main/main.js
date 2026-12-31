'use strict';
const { app, BrowserWindow, ipcMain, dialog, Menu, Tray, nativeImage, shell, session: electronSession, powerMonitor, clipboard } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');

const TEST_MODE = process.env.ONTASK_TEST_MODE === '1';
const IS_MAC = process.platform === 'darwin';
const IS_WIN = process.platform === 'win32';
const DATA_DIR = process.env.ONTASK_DATA_DIR || null;
if (DATA_DIR) app.setPath('userData', DATA_DIR);
app.setName('OnTask');

// OnTask never plays sound. Background network activity is off; only Study web talks to the sites the student types.
['disable-background-networking', 'disable-component-update', 'disable-domain-reliability', 'disable-sync', 'metrics-recording-only', 'no-pings'].forEach((flag) => {
  try { app.commandLine.appendSwitch(flag); } catch (e) {}
});
app.commandLine.appendSwitch('autoplay-policy', 'user-gesture-required');

const guard = require('./guard');
const { shouldBlockShortcut } = require('./shortcuts');
const whiteboardServer = require('./whiteboard-server');

// Round 50: heavy core, OCR and service modules load after the window is on
// screen so a normal launch never sits hidden while JavaScript is parsed.
const core = { Engine: null, OnTaskService: null, buildSeed: null };
let ocrModule = null;
let aiMarkerModule = null;
let inkHandoffModule = null;
let serviceReadyPromise = null;
function ensureCore() {
  if (!core.Engine) {
    core.Engine = require('../core/engine');
    core.OnTaskService = require('./service').OnTaskService;
    core.buildSeed = require('../core/seed').buildSeed;
  }
  return core;
}
function getOcr() { if (!ocrModule) ocrModule = require('./ocr'); return ocrModule; }
function getAiMarker() { if (!aiMarkerModule) aiMarkerModule = require('./ai-marker'); return aiMarkerModule; }
function getInkHandoff() { if (!inkHandoffModule) inkHandoffModule = require('./ink-handoff'); return inkHandoffModule; }

let win = null;
let tray = null;
let service = null;
let lockMode = false;
let lockKind = 'focus';
let normalBounds = null;
let serviceStarted = false;
let studySession = null;
let wbServer = null;
let firstPaintPromise = null;

if (!TEST_MODE) {
  const gotLock = app.requestSingleInstanceLock();
  if (!gotLock) app.quit();
  else app.on('second-instance', () => { if (win) { win.show(); ensureFront(); } });
}

function trayIconPath() {
  const p = IS_WIN
    ? path.join(__dirname, '..', '..', 'assets', 'icon.png')
    : path.join(__dirname, '..', '..', 'assets', 'trayTemplate.png');
  return fs.existsSync(p) ? p : null;
}
function createTray() {
  if (TEST_MODE || tray) return;
  try {
    const icon = trayIconPath();
    const img = icon ? nativeImage.createFromPath(icon) : nativeImage.createEmpty();
    if (IS_MAC && icon) { try { img.setTemplateImage(true); } catch (e) {} }
    tray = new Tray(img);
    tray.setToolTip('OnTask focus');
    tray.setContextMenu(Menu.buildFromTemplate([
      { label: 'Return to OnTask', click: () => { if (win) { win.show(); ensureFront(); } } },
      { type: 'separator' },
      { label: 'Focus is locked. Use the button in OnTask to ask for help or end early.', enabled: false }
    ]));
    tray.on('click', () => { if (win) { win.show(); ensureFront(); } });
  } catch (e) { tray = null; }
}
function destroyTray() {
  if (tray) { try { tray.destroy(); } catch (e) {} tray = null; }
}
function updateTray() {
  if (!tray || !service) return;
  const active = service.engine.state.activeSession;
  if (!active) return;
  if (active.mode === 'lesson') {
    try { if (IS_MAC) tray.setTitle('Lesson'); tray.setToolTip('OnTask lesson lock'); } catch (e) {}
    return;
  }
  const remaining = Math.max(0, Math.ceil((active.plannedEndsAt - service.now()) / 1000));
  const label = String(Math.floor(remaining / 60)).padStart(2, '0') + ':' + String(remaining % 60).padStart(2, '0');
  try {
    if (IS_MAC) tray.setTitle(label);
    tray.setToolTip('OnTask focus · ' + label + ' left');
  } catch (e) {}
}
function buildMenu() {
  const isMac = IS_MAC;
  const locked = !!lockMode;
  const template = [];
  if (isMac) {
    template.push({
      label: 'OnTask',
      submenu: locked ? [{ role: 'about' }] : [
        { role: 'about' }, { type: 'separator' },
        { role: 'hide' }, { role: 'hideOthers' }, { role: 'unhide' }, { type: 'separator' },
        { role: 'quit' }
      ]
    });
  }
  // While locked, hide/quit and view shortcuts are removed from the menu. Only basic text editing stays.
  template.push({
    label: 'Edit',
    submenu: locked ? [{ role: 'copy' }, { role: 'paste' }, { role: 'selectAll' }] : [
      { role: 'undo' }, { role: 'redo' }, { type: 'separator' },
      { role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { role: 'pasteAndMatchStyle' }, { role: 'delete' }, { role: 'selectAll' }
    ]
  });
  if (!locked) {
    template.push({
      label: 'View',
      submenu: [
        { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }, { type: 'separator' }, { role: 'togglefullscreen' }
      ]
    });
    if (!app.isPackaged) template.push({ label: 'Develop', submenu: [{ role: 'reload' }, { role: 'toggleDevTools' }] });
  }
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function ensureFront() {
  if (!win || TEST_MODE) return;
  try {
    if (win.isMinimized()) win.restore();
    if (!win.isVisible()) win.show();
    if (lockMode) {
      // Re-assert the lock on every return: this also pulls OnTask back from another Space or a full-screen app.
      win.setAlwaysOnTop(true, 'screen-saver', 1);
      try { win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true, skipTransformProcessType: true }); } catch (e) {}
      if (IS_MAC) app.focus({ steal: true });
      if (IS_WIN) { try { win.moveTop(); } catch (e) {} }
      win.show();
      win.focus();
    } else {
      win.show(); win.focus();
    }
  } catch (e) {}
}

function setLockMode(lock, opts) {
  if (TEST_MODE) return;
  if (!win) return;
  lockKind = (opts && opts.mode) || 'focus';
  if (lock) {
    if (lockMode) { buildMenu(); return; }
    lockMode = true;
    normalBounds = win.getBounds();
    try {
      win.setResizable(true);
      win.setMinimizable(false);
      try { win.setClosable(false); } catch (e) {}
      if (IS_MAC) win.setKiosk(true); else win.setFullScreen(true);
      win.setAlwaysOnTop(true, 'screen-saver', 1);
      try { win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true, skipTransformProcessType: true }); } catch (e) {}
      createTray();
      updateTray();
      buildMenu();
      win.show();
      if (IS_MAC) app.focus({ steal: true });
      if (IS_WIN) { try { win.moveTop(); } catch (e) {} }
      win.focus();
    } catch (e) { console.error('[ontask] lock window:', e.message); }
  } else {
    if (!lockMode) return;
    lockMode = false;
    lockKind = 'focus';
    destroyTray();
    try {
      if (IS_MAC) { try { if (win.isKiosk()) win.setKiosk(false); } catch (e) {} }
      else { try { if (win.isFullScreen()) win.setFullScreen(false); } catch (e) {} }
      win.setAlwaysOnTop(false);
      try { win.setVisibleOnAllWorkspaces(false); } catch (e) {}
      win.setResizable(true);
      try { win.setMinimizable(true); } catch (e) {}
      try { win.setClosable(true); } catch (e) {}
      if (normalBounds) win.setBounds(normalBounds);
      buildMenu();
      win.show();
      win.focus();
    } catch (e) { console.error('[ontask] restore window:', e.message); }
  }
}

function createWindow() {
  const preload = path.join(__dirname, '..', 'preload', 'preload.js');
  win = new BrowserWindow({
    width: 1320, height: 880, minWidth: 320, minHeight: 560, show: !IS_MAC,
    title: 'OnTask', backgroundColor: '#0C1412',
    titleBarStyle: IS_MAC ? 'hiddenInset' : 'default',
    trafficLightPosition: IS_MAC ? { x: 20, y: 22 } : undefined,
    webPreferences: {
      preload: preload, contextIsolation: true, nodeIntegration: false, sandbox: true, webviewTag: true, spellcheck: false,
      additionalArguments: TEST_MODE ? ['--ontask-test'] : []
    }
  });
  if (!IS_MAC && !firstPaintPromise) {
    firstPaintPromise = new Promise(function (resolve) { win.once('ready-to-show', resolve); });
  }
  if (IS_MAC) win.once('ready-to-show', () => { if (win) { win.show(); win.focus(); } });
  else win.once('ready-to-show', () => { if (win && !win.isVisible()) { win.show(); win.focus(); } });
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('file://')) event.preventDefault();
  });
  win.webContents.on('will-attach-webview', (event, webPreferences, params) => {
    delete webPreferences.preload;
    webPreferences.nodeIntegration = false;
    webPreferences.contextIsolation = true;
    webPreferences.sandbox = true;
    webPreferences.webSecurity = true;
    webPreferences.allowRunningInsecureContent = false;
    if (params.partition !== 'ontask-study') { event.preventDefault(); return; }
    if (params.src && params.src !== 'about:blank' && !/^https?:\/\//i.test(params.src)) event.preventDefault();
  });
  win.on('close', (event) => {
    if (!TEST_MODE && service && service.hasActiveSession()) {
      event.preventDefault();
      ensureFront();
    }
  });
  // Keep the lock visible. The window may hide without a session, or hide on purpose for a study app.
  win.on('minimize', () => {
    if (!TEST_MODE && lockMode && service && !service.windowHidden) ensureFront();
  });
  win.on('hide', () => {
    if (!TEST_MODE && lockMode && service && !service.windowHidden) ensureFront();
  });
  // Swallow escape shortcuts (Cmd+Q/H/M/W/N/Tab/`, Cmd+Option+Esc, F11) while the screen is locked.
  win.webContents.on('before-input-event', (event, input) => {
    if (shouldBlockShortcut(input, lockMode, IS_MAC)) { try { event.preventDefault(); } catch (e) {} }
  });
  win.on('closed', () => { win = null; });
  win.webContents.once('did-finish-load', () => {
    ensureService().then(function (svc) {
      if (!serviceStarted) { serviceStarted = true; try { svc.start(); } catch (e) { console.error('[ontask] service start:', e.message); } }
    }).catch(function (err) { console.error('[ontask] service start:', err && err.message); });
  });
  win.loadFile(path.join(__dirname, '..', 'renderer', 'index.html'));
}

function setupStudyWeb() {
  studySession = electronSession.fromPartition('ontask-study');
  studySession.setPermissionRequestHandler((wc, permission, callback) => callback(false));
  studySession.setPermissionCheckHandler(() => false);
  studySession.setDisplayMediaRequestHandler((request, callback) => { callback({}); });
  studySession.on('will-download', (event, item) => { try { item.cancel(); } catch (e) {} });
  studySession.webRequest.onBeforeRequest({ urls: ['http://*/*', 'https://*/*'] }, (details, callback) => {
    try {
      if (service && service.hasActiveSession()) {
        const host = new URL(details.url).hostname.toLowerCase();
        if (ensureCore().Engine.helpers.siteMatches(host, service.engine.state.settings.blockedSites)) {
          service.recordBlockedSite(host);
          callback({ cancel: true }); return;
        }
      }
    } catch (e) {}
    callback({ cancel: false });
  });
}

function registerIpc() {
  ipcMain.handle('ontask:copyText', async (_event, text) => {
    try { clipboard.writeText(String(text == null ? '' : text).slice(0, 4000)); return { ok: true, value: { copied: true } }; }
    catch (err) { return { ok: false, error: 'Could not copy the Freebuff message.' }; }
  });
  ipcMain.handle('ontask:call', async (_event, method, args) => {
    const a = Array.isArray(args) ? args : [];
    try {
      await ensureService();
      if (method === 'getSnapshot') return { ok: true, value: service.getSnapshot() };
      if (method === 'whiteboardInfo') {
        if (!wbServer) throw new Error('The local whiteboard is not ready yet.');
        // Re-read the Mac's Wi-Fi addresses each time so a Wi-Fi change after launch still works.
        const lanUrls = whiteboardServer.lanAddresses().map(function (ip) { return 'http://' + ip + ':' + wbServer.port + '/whiteboard?token=' + wbServer.token; });
        return { ok: true, value: { url: wbServer.url, lanUrls: lanUrls, urls: [wbServer.url].concat(lanUrls), port: wbServer.port, host: wbServer.host, reachable: lanUrls.length > 0 } };
      }
      if (method === 'readWhiteboard') {
        const payload = a[0] || {};
        const settingsAi = service && service.engine ? service.engine.state.settings.ai : {};
        const status = getAiMarker().status(settingsAi);
        const LocalReader = require('../core/local-reader');
        let activeMeta = null;
        try { activeMeta = service && service.engine ? service.engine.whiteboardQuestionMeta() : null; } catch (e) { activeMeta = null; }
        let aiFail = null;
        let localFail = null;
        const localStatus = status.localReader || LocalReader.status(settingsAi);
        const sendReadProgress = function (p) {
          if (win && !win.isDestroyed()) {
            try { win.webContents.send('ontask:whiteboard-read-progress', p); } catch (e) {}
          }
        };
        if (localStatus && localStatus.enabled) {
          const lr = await LocalReader.read({
            image: payload.image,
            maths: payload.maths !== false,
            subject: activeMeta ? activeMeta.subject : '',
            title: activeMeta ? activeMeta.title : '',
            prompt: activeMeta ? activeMeta.prompt : '',
            strokeSummary: Array.isArray(payload.strokes) ? (payload.strokes.length + ' pen strokes') : ''
          }, { settingsAi: settingsAi, onProgress: sendReadProgress });
          if (lr && lr.ok && !lr.unsure) return { ok: true, value: lr };
          if (lr && lr.ok && lr.unsure) {
            // The local model was not sure. Still offer existing reader rather than guessing a mark from ink.
            localFail = { reason: 'The local model was not sure it read every mark.', localUnsure: true };
          } else {
            localFail = lr || { reason: 'The local reader did not reply.' };
          }
        }
        if (status.configured) {
          const r = await getAiMarker().readHandwriting({
            image: payload.image,
            subject: activeMeta ? activeMeta.subject : '',
            title: activeMeta ? activeMeta.title : '',
            prompt: activeMeta ? activeMeta.prompt : '',
            strokeSummary: Array.isArray(payload.strokes) ? (payload.strokes.length + ' pen strokes') : ''
          }, { settingsAi: settingsAi });
          if (r && r.ok) return { ok: true, value: r };
          // AI could read the image but was not sure: warn and ask for a rewrite or typing. Do not fall back to guessing.
          if (r && r.configured && !r.callFailed && r.unsure) return { ok: true, value: r };
          aiFail = r || { reason: 'The AI handwriting reader did not reply.' };
        }
        const result = await getOcr().recognize({
          image: payload.image,
          strokes: Array.isArray(payload.strokes) ? payload.strokes : [],
          maths: payload.maths !== false
        });
        if (localFail) {
          result.localConfigured = true;
          result.localFallback = true;
          result.localReaderLabel = 'Local AI reader not available';
          result.localSlow = !!(localFail.slowModel || localFail.skipped === 'timeout');
          result.localReason = localFail.reason || '';
          result.fallbackNote = LocalReader.fallbackNoteFor(localFail);
        }
        if (aiFail && status.configured) {
          result.aiConfigured = true;
          result.aiFallback = true;
          result.fallbackNote = (result.fallbackNote ? result.fallbackNote + ' ' : '') + 'The AI handwriting reader was not available (' + (aiFail.reason || aiFail.error || 'it could not be reached') + '). OnTask used the offline handwriting reader instead.';
        }
        return { ok: true, value: result };
      }
      if (method === 'sendInkFreebuff') {
        const payload = a[0] || {};
        let meta = null;
        try { meta = service ? service.engine.whiteboardQuestionMeta() : null; } catch (e) { meta = null; }
        if (!meta && payload.meta) meta = payload.meta;
        if (!meta) meta = { title: payload.title || 'OnTask question', prompt: payload.prompt || '', kind: payload.kind || 'lesson', questionRef: payload.questionRef || '', marks: 1 };
        let baseDir = process.env.ONTASK_HANDOFF_DIR || '';
        if (!baseDir) {
          let docs = '';
          try { docs = app.getPath('documents'); } catch (e) { docs = ''; }
          if (!docs) docs = app.getPath('userData');
          baseDir = path.join(docs, 'OnTask Freebuff Handoffs');
        }
        const saved = getInkHandoff().save({ baseDir: baseDir, image: payload.image, meta: meta, recognisedText: payload.recognisedText || '', ocrEngine: payload.ocrEngine || getOcr().ENGINE });
        clipboard.writeText(saved.prompt);
        return { ok: true, value: Object.assign({ copied: true }, saved) };
      }
      if (method === 'readPaperPage') {
        const payload = a[0] || {};
        const cacheKey = payload.cacheKey ? String(payload.cacheKey) : '';
        const pageNo = Number(payload.page) || 0;
        if (cacheKey) {
          const cached = service.pastPapersOcrCacheGet(cacheKey, pageNo);
          if (cached) return { ok: true, value: Object.assign({ ok: true, cached: true }, cached) };
          if (payload.cacheOnly) return { ok: true, value: { ok: true, cached: false, text: '', confidence: 0, unsure: false } };
        }
        const result = await getOcr().recognizePage(payload.image != null ? payload.image : payload, {
          width: payload.width, height: payload.height, page: pageNo
        });
        if (cacheKey && result && result.ok && result.text) {
          try { service.pastPapersOcrCacheSet(cacheKey, pageNo, result); } catch (e) {}
        }
        return { ok: true, value: result };
      }
      if (method === 'copyInk') {
        const payload = a[0] || {};
        const img = payload.image && /^data:image\//.test(String(payload.image)) ? nativeImage.createFromDataURL(String(payload.image)) : null;
        if (img && !img.isEmpty()) clipboard.write({ text: String(payload.text == null ? '' : payload.text).slice(0, 4000), image: img });
        else clipboard.writeText(String(payload.text == null ? '' : payload.text).slice(0, 4000));
        return { ok: true, value: { copied: true, image: !!(img && !img.isEmpty()) } };
      }
      if (method === 'exportPack') {
        const kind = a[0];
        const pack = service.exportPack(kind);
        const suggested = kind === 'class' ? 'OnTask Class Pack.ontask' : 'OnTask Work Pack.ontask';
        const res = await dialog.showSaveDialog(win, { title: 'Export OnTask pack', defaultPath: path.join(app.getPath('documents'), suggested), filters: [{ name: 'OnTask pack', extensions: ['ontask'] }] });
        if (res.canceled || !res.filePath) return { ok: true, value: { canceled: true } };
        fs.writeFileSync(res.filePath, JSON.stringify(pack, null, 2));
        return { ok: true, value: { canceled: false, path: res.filePath, format: pack.format } };
      }
      if (method === 'importPack') {
        const res = await dialog.showOpenDialog(win, { title: 'Import OnTask pack', properties: ['openFile'], filters: [{ name: 'OnTask pack', extensions: ['ontask'] }] });
        if (res.canceled || !res.filePaths || !res.filePaths[0]) return { ok: true, value: { canceled: true } };
        let pack;
        try { pack = JSON.parse(fs.readFileSync(res.filePaths[0], 'utf8')); } catch (e) { throw new Error('That file is not an OnTask pack.'); }
        const summary = service.importPack(pack);
        return { ok: true, value: { canceled: false, summary: summary, fileName: path.basename(res.filePaths[0]) } };
      }
      if (method === 'importLessonFile') {
        const res = await dialog.showOpenDialog(win, { title: 'Import OnTask lesson', properties: ['openFile'], filters: [{ name: 'OnTask lesson JSON', extensions: ['json', 'ontask'] }] });
        if (res.canceled || !res.filePaths || !res.filePaths[0]) return { ok: true, value: { canceled: true } };
        let data;
        try { data = JSON.parse(fs.readFileSync(res.filePaths[0], 'utf8')); } catch (e) { throw new Error('That lesson file is not valid JSON.'); }
        const lesson = service.importLesson(data);
        return { ok: true, value: { canceled: false, lesson: lesson, fileName: path.basename(res.filePaths[0]) } };
      }
      if (method === 'openExternal') {
        const url = ensureCore().Engine.helpers.normalizeUrl(a[0]);
        if (!url) throw new Error('That link does not look right.');
        if (service.hasActiveSession()) {
          const sourceUrls = service.engine.activeLessonSourceUrls ? service.engine.activeLessonSourceUrls() : [];
          if (sourceUrls.indexOf(url) < 0) throw new Error('Links open in Study web during a focus session.');
          if (service.noteLessonSourceLink) service.noteLessonSourceLink();
        }
        await shell.openExternal(url);
        return { ok: true, value: { ok: true } };
      }
      if (method === 'saveSubmissionFile') {
        if (!service.flags.teacherUnlocked) throw new Error('Enter the unlock code to open Teacher view first.');
        const sub = service.engine.state.submissions.find((x) => x.id === a[0]);
        if (!sub || !sub.fileData) throw new Error('That submitted file was not found.');
        const res = await dialog.showSaveDialog(win, { title: 'Save submitted file', defaultPath: path.join(app.getPath('documents'), sub.fileName || 'submission') });
        if (res.canceled || !res.filePath) return { ok: true, value: { canceled: true } };
        fs.writeFileSync(res.filePath, Buffer.from(sub.fileData, 'base64'));
        return { ok: true, value: { canceled: false, path: res.filePath } };
      }
      if (method === 'pastPapersChooseFolder') {
        const res = await dialog.showOpenDialog(win, { title: 'Choose past papers folder', properties: ['openDirectory'] });
        if (res.canceled || !res.filePaths || !res.filePaths[0]) return { ok: true, value: { canceled: true } };
        const info = service.pastPapersSetFolder(res.filePaths[0]);
        return { ok: true, value: Object.assign({ canceled: false }, info) };
      }
      if (method === 'saveResource') {
        const assignment = service.engine.getAssignment(a[0]);
        const resource = (assignment.resources || []).find((r) => r.id === a[1]);
        if (!resource || !resource.fileData) throw new Error('That file resource was not found.');
        const res = await dialog.showSaveDialog(win, { title: 'Save resource', defaultPath: path.join(app.getPath('documents'), resource.fileName || 'resource') });
        if (res.canceled || !res.filePath) return { ok: true, value: { canceled: true } };
        fs.writeFileSync(res.filePath, Buffer.from(resource.fileData, 'base64'));
        return { ok: true, value: { canceled: false, path: res.filePath } };
      }
      if (typeof service[method] !== 'function') throw new Error('Unknown action.');
      const value = await service[method](...a);
      return { ok: true, value: value === undefined ? null : value };
    } catch (err) {
      return { ok: false, error: (err && err.message) || 'Something went wrong.' };
    }
  });
  ipcMain.handle('ontask:test', async (_event, method, args) => {
    if (!TEST_MODE) return { ok: false, error: 'Test hooks are off.' };
    const a = Array.isArray(args) ? args : [];
    try {
      await ensureService();
      if (method === 'readClipboard') { const text = await clipboard.readText(); return { ok: true, value: { text: String(text == null ? '' : text) } }; }
      const map = { advance: 'testAdvance', setFront: 'testSetFront', getFront: 'testGetFront', adapterLog: 'testAdapterLog', exportPackTo: 'testExportPackTo', importPackFrom: 'testImportPackFrom', importLessonFrom: 'testImportLessonFrom', setTeacherUnlocked: 'testSetTeacherUnlocked', getDerived: 'testGetDerived' };
      const fn = map[method];
      if (!fn) throw new Error('Unknown test hook.');
      const value = await service[fn](...a);
      return { ok: true, value: value === undefined ? null : value };
    } catch (err) { return { ok: false, error: (err && err.message) || 'Test call failed.' }; }
  });
}

function guardOptions() {
  if (!IS_MAC || !app.isPackaged) return null;
  return { dataDir: service.dataDir, appBundlePath: path.resolve(path.dirname(app.getPath('exe')), '..', '..'), uid: typeof process.getuid === 'function' ? process.getuid() : undefined };
}

function makeAdapter() {
  const adapters = require('./mac-adapter');
  if (TEST_MODE) return new adapters.TestAdapter();
  if (IS_MAC) return new adapters.MacAdapter();
  if (IS_WIN) {
    // Keep the require and the constructor call on separate steps. Joining them
    // as one-line require(...).Class with new parses the wrong way and calls the class without new.
    const { WindowsAdapter } = require('./win-adapter');
    return new WindowsAdapter();
  }
  return new adapters.NullAdapter();
}
function ensureService() {
  if (service) return Promise.resolve(service);
  if (serviceReadyPromise) return serviceReadyPromise;
  serviceReadyPromise = (async function () {
    try {
      // Wait for the first painted frame so the window shows its boot screen
      // before the main thread loads the heavy core modules.
      if (!IS_MAC && firstPaintPromise) {
        try { await Promise.race([firstPaintPromise, new Promise(function (resolve) { setTimeout(resolve, 2500); })]); } catch (e) {}
      }
      const c = ensureCore();
      const dataDir = DATA_DIR || app.getPath('userData');
      const seedState = process.env.ONTASK_SEED === 'demo' ? c.buildSeed(Date.now()) : null;
      const adapter = makeAdapter();
      const svc = new c.OnTaskService({
        dataDir: dataDir, adapter: adapter, testMode: TEST_MODE, platform: process.platform, seedState: seedState,
        callbacks: {
          onState: (snap) => { if (win && !win.isDestroyed()) win.webContents.send('ontask:state', snap); },
          onTick: (payload) => { if (win && !win.isDestroyed()) win.webContents.send('ontask:tick', payload); updateTray(); },
          onLockMode: (lock, opts) => setLockMode(lock, opts),
          onEnsureFront: () => ensureFront(),
          onSetHidden: (hidden) => { if (!win || TEST_MODE) return; try { if (hidden) win.hide(); else { win.show(); updateTray(); } } catch (e) {} },
          onGuard: (on, sessionId) => {
            if (TEST_MODE || !IS_MAC) return;
            const opts = guardOptions();
            if (!opts) return;
            if (on) { const r = guard.installGuard(Object.assign({ sessionId: sessionId }, opts)); if (!r.ok) console.error('[ontask] guard:', r.error || r.skipped); }
            else guard.removeGuard(opts);
          }
        }
      });
      service = svc;
      setupStudyWeb();
      // Non-Mac: the window is already visible. Start the service behind it.
      // Mac keeps the old order and starts on did-finish-load.
      if (!IS_MAC && !serviceStarted) {
        serviceStarted = true;
        try { svc.start(); } catch (e) { console.error('[ontask] service start:', e.message); }
      }
      return svc;
    } catch (err) {
      serviceReadyPromise = null;
      throw err;
    }
  })();
  return serviceReadyPromise;
}
function startWhiteboardServer() {
  (async () => {
    try {
      wbServer = await whiteboardServer.start({
        port: process.env.ONTASK_WHITEBOARD_PORT ? Number(process.env.ONTASK_WHITEBOARD_PORT) : 0,
        host: '0.0.0.0',
        onSubmit: (payload) => { if (win && !win.isDestroyed()) win.webContents.send('ontask:whiteboard', payload); }
      });
      if (wbServer) console.log('[ontask] local whiteboard on port ' + wbServer.port);
    } catch (err) { console.error('[ontask] whiteboard server:', err && err.message); }
  })();
}

app.whenReady().then(() => {
  buildMenu();
  registerIpc();
  startWhiteboardServer();
  if (IS_MAC) {
    // Keep the Mac launch order and ready-to-show behaviour unchanged.
    ensureService().then(() => { if (!win) createWindow(); }).catch((err) => {
      console.error('[ontask] service:', err && err.message);
      if (!win) createWindow();
    });
  } else {
    // Show the window first, then build the service and load the library behind it.
    createWindow();
    setTimeout(function () {
      ensureService().catch(function (err) { console.error('[ontask] service:', err && err.message); });
    }, 60);
  }

  if (!TEST_MODE) {
    try {
      powerMonitor.on('suspend', () => { if (service) service.handleSuspend(); });
      powerMonitor.on('resume', () => { if (service) service.handleResume(); });
    } catch (e) {}
  }
  app.on('before-quit', () => {
    if (!service || service.hasActiveSession()) return;
    const opts = guardOptions();
    if (opts) { try { guard.removeGuard(opts); } catch (e) {} }
  });

  app.on('activate', () => {
    if (!win) { createWindow(); ensureService().catch(function () {}); }
    else { win.show(); if (lockMode || (service && service.hasActiveSession())) ensureFront(); }
  });
  app.on('hide', () => {
    if (!TEST_MODE && lockMode && service && !service.windowHidden) ensureFront();
  });
});

app.on('web-contents-created', (_event, contents) => {
  // Mute every web contents. OnTask never plays sound, including Study web.
  try { contents.setAudioMuted(true); } catch (e) {}
  if (contents.getType() === 'webview') {
    contents.setWindowOpenHandler(() => ({ action: 'deny' }));
    contents.on('will-navigate', (event, url) => { if (!/^https?:\/\//i.test(url)) event.preventDefault(); });
  }
});

app.on('before-quit', (event) => {
  if (TEST_MODE) return;
  if (service && service.hasActiveSession()) {
    event.preventDefault();
    ensureFront();
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin' && !TEST_MODE) app.quit();
});

app.on('will-quit', () => {
  if (service) service._stopTimer();
  if (wbServer) { try { wbServer.close(); } catch (e) {} wbServer = null; }
  try { if (ocrModule) ocrModule.closeShared(); } catch (e) {}
  destroyTray();
});
