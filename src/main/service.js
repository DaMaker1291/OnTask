'use strict';
/*
 * OnTask service: connects the pure engine to storage, the front-app adapter,
 * the focus guard and the window callbacks. Electron-independent for easy testing.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const Engine = require('../core/engine');
const unlock = require('../core/unlock');
const srs = require('../core/srs');
const { buildSample, SAMPLE_CODE } = require('../core/seed');
const aiMarker = require('./ai-marker');
const LocalReader = require('../core/local-reader');
const Groq = require('../core/groq-marker');
const PastPaperMode = require('../core/past-paper-mode');
const PastPaperMarker = require('../core/past-paper-marker');
const PastPaperStore = require('../core/past-paper-store');

const PROTECTED_BUNDLE_IDS = Engine.helpers.PROTECTED_BUNDLE_IDS;
const PROTECTED_NAMES = Engine.helpers.PROTECTED_NAMES;
const clone = Engine.helpers.clone;
const PAST_PAPER_LIST_LIMIT = 500;
// Round 45: sb's papers live here on his Mac. Used read-only when the folder exists.
const DEFAULT_PAST_PAPERS_FOLDER = '/Users/shaurjeshbasu/Downloads/untitled folder';
let pastPaperPdfjs = null;
function getPastPaperPdfjs() {
  if (!pastPaperPdfjs) pastPaperPdfjs = require(path.join(__dirname, '..', 'renderer', 'vendor', 'pdf.js'));
  return pastPaperPdfjs;
}
function withTimeout(promise, ms, message) {
  const wait = Math.max(1, Number(ms) || 1500);
  return new Promise(function (resolve, reject) {
    let done = false;
    const timer = setTimeout(function () {
      if (done) return;
      done = true;
      try { Promise.resolve(promise).catch(function () {}); } catch (e) {}
      reject(new Error(message || 'The PDF read took too long.'));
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
async function readPdfFirstPageText(filePath, timeoutMs) {
  let stat;
  try { stat = fs.statSync(filePath); } catch (e) { return ''; }
  if (!stat.isFile() || stat.size <= 0 || stat.size > 150 * 1024 * 1024) return '';
  const data = new Uint8Array(fs.readFileSync(filePath));
  const pdfjs = getPastPaperPdfjs();
  const task = (async function () {
    const doc = await pdfjs.getDocument({ data: data, isEvalSupported: false, disableFontFace: true, useWorkerFetch: false, verbosity: 0 }).promise;
    try {
      if (!doc || !doc.numPages) return '';
      const page = await doc.getPage(1);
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
      return out.slice(0, 20000);
    } finally {
      try { if (doc && typeof doc.destroy === 'function') await doc.destroy(); } catch (e) {}
    }
  })();
  return withTimeout(task, Number(timeoutMs) > 0 ? Number(timeoutMs) : 1800, 'Reading the first page of a PDF took too long.');
}

class OnTaskService {
  constructor(opts) {
    const o = opts || {};
    this.dataDir = o.dataDir;
    this.adapter = o.adapter;
    this.callbacks = o.callbacks || {};
    this.testMode = !!o.testMode;
    this.platform = o.platform || process.platform;
    this.pastPaperFetchImpl = o.pastPaperFetchImpl || null;
    this.defaultPastPapersFolder = o.defaultPastPapersFolder != null ? String(o.defaultPastPapersFolder) : DEFAULT_PAST_PAPERS_FOLDER;
    this.clockOffset = 0;
    this.flags = { teacherUnlocked: false, phase: 'idle' };
    this.warning = null;
    this.lastSummaryId = null;
    this.lastSummaryKind = null;
    this.pendingSetup = null;
    this.windowHidden = false;
    this.timer = null;
    this._tickQueue = Promise.resolve();
    this._lastPersistReal = 0;
    this._lastBackupReal = 0;
    this._focusBackoff = {};
    this._suspendedAt = null;
    this._sourceLinkUntil = 0;
    fs.mkdirSync(this.dataDir, { recursive: true });
    this.statePath = path.join(this.dataDir, 'state.json');
    this.backupPath = path.join(this.dataDir, 'state.bak.json');
    let state = this._load();
    if (!state && o.seedState) state = clone(o.seedState);
    this.engine = new Engine(state, this.now());
    this._persist(true);
    if (this.engine.state.settings.ai && this.engine.state.settings.ai.localRead) {
      try {
        LocalReader.probe({ settingsAi: this.engine.state.settings.ai }).then(() => { try { this._broadcastState(); } catch (e) {} }).catch(() => {});
      } catch (e) {}
    }
  }

  now() { return Date.now() + this.clockOffset; }
  _load() {
    for (const p of [this.statePath, this.backupPath]) {
      try {
        if (fs.existsSync(p)) return JSON.parse(fs.readFileSync(p, 'utf8'));
      } catch (e) {
        try { fs.renameSync(p, p + '.corrupt-' + Date.now()); } catch (e2) {}
      }
    }
    return null;
  }
  _persist(force) {
    const real = Date.now();
    if (!force && real - this._lastPersistReal < 1800) return;
    this._lastPersistReal = real;
    const data = JSON.stringify(this.engine.state);
    const tmp = this.statePath + '.tmp-' + process.pid;
    try {
      fs.writeFileSync(tmp, data);
      if (real - this._lastBackupReal > 60000) {
        this._lastBackupReal = real;
        try { if (fs.existsSync(this.statePath)) fs.copyFileSync(this.statePath, this.backupPath); } catch (e) {}
      }
      fs.renameSync(tmp, this.statePath);
    } catch (e) {
      try { fs.unlinkSync(tmp); } catch (e2) {}
      console.error('[ontask] Could not save:', e.message);
    }
  }
  _publicData() {
    const data = clone(this.engine.state);
    delete data.security;
    if (data.settings && data.settings.ai) {
      const ai = data.settings.ai;
      delete ai.apiKey;
      delete ai.groqApiKey;
    }
    return data;
  }
  _aiReady() { return aiMarker.status(this.engine.state.settings.ai).configured; }
  _groqReady() { const g = Groq.normalizeConfig(this.engine.state.settings.ai || {}); return !!(g.enabled && g.apiKey); }
  _localMarkingOn() { return LocalReader.normalizeConfig(this.engine.state.settings.ai).enabled; }
  _groqFallbackFail(groqMark, localFail) {
    const groqReason = Groq.redact((groqMark && (groqMark.reason || groqMark.error)) || 'Groq did not answer.', (this.engine.state.settings.ai || {}).groqApiKey);
    const localReason = localFail ? Groq.redact((localFail.reason || localFail.error) || 'local AI did not answer.', (this.engine.state.settings.ai || {}).groqApiKey) : '';
    const reason = groqReason + (localReason ? ' Local AI also did not answer: ' + localReason : '');
    return { ok: false, skipped: (groqMark && groqMark.skipped) || 'api-error', provider: 'groq', model: Groq.GROQ_MODEL, groq: true, reason: reason, error: reason };
  }
  _noteGroqFallback(marker, groqMark) {
    const why = Groq.redact((groqMark && (groqMark.reason || groqMark.error)) || 'Groq did not answer.', (this.engine.state.settings.ai || {}).groqApiKey);
    return Object.assign({}, marker || {}, { fallbackNote: 'Groq did not answer (' + why + '). Marked by local AI instead.' });
  }
  _localMarkInput(meta, answer, markingMode) {
    const input = Object.assign({}, meta || {});
    if (meta && meta.answer != null && String(meta.answer).trim() !== '') input.expected = String(meta.answer);
    input.answer = String(answer == null ? '' : answer);
    input.markingMode = markingMode || 'full';
    if (input.minPoints == null) input.minPoints = 1;
    return input;
  }
  saveAiConfig(patch) {
    const p = patch && typeof patch === 'object' ? patch : {};
    const aiPatch = {};
    ['provider', 'baseUrl', 'model', 'visionModel'].forEach((k) => { if (p[k] !== undefined) aiPatch[k] = p[k]; });
    if (p.apiKey) aiPatch.apiKey = p.apiKey;
    if (p.clearKey) aiPatch.clearKey = true;
    this.engine.updatePreferences({ ai: aiPatch }, this.now());
    this._persist(true);
    this._broadcastState();
    return aiMarker.status(this.engine.state.settings.ai);
  }
  saveGroqConfig(patch) {
    const p = patch && typeof patch === 'object' ? patch : {};
    const cur = this.engine.state.settings.ai || {};
    const aiPatch = {};
    if (p.groqAi !== undefined) aiPatch.groqAi = !!p.groqAi;
    if (p.enabled !== undefined) aiPatch.groqAi = !!p.enabled;
    if (p.clearGroqKey) { aiPatch.clearGroqKey = true; Groq.resetCheck(); }
    else if (p.groqApiKey !== undefined && String(p.groqApiKey).trim()) {
      const nextKey = String(p.groqApiKey).trim();
      if (nextKey !== String(cur.groqApiKey || '')) Groq.resetCheck();
      aiPatch.groqApiKey = nextKey;
    }
    this.engine.updatePreferences({ ai: aiPatch }, this.now());
    this._persist(true);
    this._broadcastState();
    return aiMarker.status(this.engine.state.settings.ai);
  }
  async testGroqKey(patch) {
    const cur = Object.assign({}, this.engine.state.settings.ai || {});
    const p = patch && typeof patch === 'object' ? patch : {};
    const enabled = p.groqAi !== undefined ? !!p.groqAi : (p.enabled !== undefined ? !!p.enabled : !!cur.groqAi);
    const typedKey = p.groqApiKey !== undefined ? String(p.groqApiKey).trim() : '';
    const key = typedKey || String(cur.groqApiKey || '');
    const candidate = Object.assign({}, cur, { groqAi: enabled, groqApiKey: key });
    const res = await Groq.checkKey(candidate, {});
    this._broadcastState();
    return res;
  }
  async saveLocalReaderConfig(patch) {
    const p = patch && typeof patch === 'object' ? patch : {};
    const cur = this.engine.state.settings.ai || {};
    const localPatch = {};
    if (p.localRead !== undefined) localPatch.localRead = !!p.localRead;
    if (p.enabled !== undefined) localPatch.localRead = !!p.enabled;
    if (p.localModel !== undefined) localPatch.localModel = LocalReader.normalizeConfig({ localModel: p.localModel }).modelId;
    if (p.modelId !== undefined) localPatch.localModel = LocalReader.normalizeConfig({ localModel: p.modelId }).modelId;
    if (p.localContext !== undefined) localPatch.localContext = LocalReader.clampContext(p.localContext);
    if (p.localBackend !== undefined) localPatch.localBackend = p.localBackend;
    this.engine.updatePreferences({ ai: localPatch }, this.now());
    if (this.engine.state.settings.ai.localRead) {
      try { await LocalReader.probe({ settingsAi: this.engine.state.settings.ai }); } catch (e) {}
    }
    this._persist(true);
    this._broadcastState();
    return aiMarker.status(this.engine.state.settings.ai);
  }
  async testLocalReaderConfig(patch) {
    const cur = Object.assign({}, this.engine.state.settings.ai || {});
    const p = patch && typeof patch === 'object' ? patch : {};
    const candidate = Object.assign({}, cur, {
      localRead: p.localRead !== undefined ? !!p.localRead : (p.enabled !== undefined ? !!p.enabled : cur.localRead),
      localModel: p.localModel !== undefined ? p.localModel : (p.modelId !== undefined ? p.modelId : cur.localModel),
      localContext: p.localContext !== undefined ? p.localContext : cur.localContext
    });
    const res = await LocalReader.testConnection(candidate, {});
    this._broadcastState();
    return res;
  }
  async testAiConfig(patch) {
    const cur = Object.assign({}, this.engine.state.settings.ai || {});
    const p = patch && typeof patch === 'object' ? patch : {};
    const candidate = Object.assign({}, cur, {
      provider: p.provider !== undefined ? p.provider : cur.provider,
      baseUrl: p.baseUrl !== undefined ? p.baseUrl : cur.baseUrl,
      model: p.model !== undefined ? p.model : cur.model,
      visionModel: p.visionModel !== undefined ? p.visionModel : cur.visionModel
    });
    if (p.clearKey) candidate.apiKey = '';
    else if (p.apiKey) candidate.apiKey = p.apiKey;
    return aiMarker.testConnection(candidate);
  }
  _activeLessonPayload() {
    const active = this.engine.state.activeSession;
    if (!active || active.mode !== 'lesson') return null;
    if (active.kind === 'mock') {
      let mview = null;
      try { mview = this.engine.mockView(this.now()); } catch (e) {}
      return { mock: true, lesson: null, view: mview, session: clone(active.mock), startedAt: active.startedAt };
    }
    let lesson = null;
    try { lesson = this.engine.lessonPayloadForActive(); } catch (e) { try { lesson = this.engine.getLessonById(active.lessonId); } catch (e2) {} }
    let view = null;
    try { view = this.engine.lessonView(this.now()); } catch (e) {}
    return { lesson: lesson ? clone(lesson) : null, view: view, session: clone(active.lesson), startedAt: active.startedAt };
  }
  getSnapshot() {
    const now = this.now();
    const active = this.engine.state.activeSession;
    return {
      data: this._publicData(),
      aiStatus: aiMarker.status(this.engine.state.settings.ai),
      derived: this.engine.derive(now),
      activeLesson: this._activeLessonPayload(),
      flags: {
        platform: this.platform, isMac: this.platform === 'darwin', testMode: this.testMode,
        teacherUnlocked: this.flags.teacherUnlocked, phase: this.flags.phase, warning: this.warning ? clone(this.warning) : null,
        serverNow: now, active: !!active, requiresCode: !!(active && active.timeReached && !active.authorizedForRecall),
        strictUntil: active && active.strictUntil ? active.strictUntil : null, summaryId: this.lastSummaryId, summaryKind: this.lastSummaryKind,
        lessonActive: !!(active && active.mode === 'lesson'), setupPending: !!this.pendingSetup,
        focusAvailable: this.platform === 'darwin' || this.testMode
      },
      now
    };
  }
  _broadcastState() {
    if (this.callbacks.onState) this.callbacks.onState(this.getSnapshot());
  }
  _tickPayload() {
    const active = this.engine.state.activeSession;
    return {
      type: 'tick', serverNow: this.now(), phase: this.flags.phase, warning: this.warning ? clone(this.warning) : null,
      active: active ? clone(active) : null, requiresCode: !!(active && active.timeReached && !active.authorizedForRecall),
      strictUntil: active && active.strictUntil ? active.strictUntil : null, windowHidden: this.windowHidden
    };
  }
  _emitTick() { if (this.callbacks.onTick) this.callbacks.onTick(this._tickPayload()); }
  hasActiveSession() { return !!this.engine.state.activeSession; }
  /* Round 16: a lesson source link opens the default browser for a short read window. */
  noteLessonSourceLink() { const a = this.engine.state.activeSession; if (a && a.mode === 'lesson') this._sourceLinkUntil = Date.now() + 5 * 60 * 1000; }
  _sourceLinkBrowserOpen(bundleId) {
    if (!this._sourceLinkUntil || Date.now() >= this._sourceLinkUntil) return false;
    const a = this.engine.state.activeSession;
    if (!a || a.mode !== 'lesson') return false;
    const browsers = ['com.apple.Safari', 'com.google.Chrome', 'org.mozilla.firefox', 'com.microsoft.edgemac', 'com.brave.Browser', 'company.thebrowser.Browser', 'com.operasoftware.Opera'];
    return browsers.indexOf(bundleId) >= 0;
  }

  start() {
    const active = this.engine.state.activeSession;
    if (!active) {
      this.flags.phase = 'idle'; this._persist(true);
      if (this.callbacks.onGuard) this.callbacks.onGuard(false);
      return this.getSnapshot();
    }
    this.engine.resumeActiveSession(this.now());
    const a = this.engine.state.activeSession;
    const lessonMode = a.mode === 'lesson';
    this.flags.phase = a.authorizedForRecall ? 'recall' : 'locked';
    if (!a.authorizedForRecall && a.interrupted) {
      this.warning = a.timeReached && !lessonMode
        ? { kind: 'interrupted', appName: 'OnTask', message: 'The timer ended while OnTask was closed. Enter your unlock code to close this session.', at: this.now() }
        : { kind: 'interrupted', appName: 'OnTask', message: lessonMode ? 'OnTask was closed during this lesson. The lesson is back and still locked. Type the unlock code to leave early.' : 'OnTask was closed during this session. It is back now. Time away counted as off task.', at: this.now() };
    }
    this._persist(true);
    if (this.callbacks.onLockMode) this.callbacks.onLockMode(true, { mode: lessonMode ? 'lesson' : 'focus' });
    if (this.callbacks.onGuard) this.callbacks.onGuard(true, a.id);
    if (this.flags.phase !== 'recall') this._startTimer();
    this._broadcastState();
    return this.getSnapshot();
  }

  _startTimer() {
    if (this.timer) clearInterval(this.timer);
    this.timer = setInterval(() => { this._queueTick(); }, this.testMode ? 250 : 500);
  }
  _stopTimer() { if (this.timer) { clearInterval(this.timer); this.timer = null; } }
  _queueTick() {
    this._tickQueue = this._tickQueue.then(() => this._runTickOnce()).catch((err) => { console.error('[ontask] tick error:', err && err.message ? err.message : err); });
    return this._tickQueue;
  }
  _classifyFront(app) {
    if (!app || app.self) return { onTask: true, appName: 'OnTask', appKind: 'self' };
    const settings = this.engine.state.settings;
    const active = this.engine.state.activeSession;
    const lessonMode = !!(active && active.mode === 'lesson');
    // Map a helper process back to its parent app, so a browser helper cannot reopen the parent in a loop.
    let bundleId = app.bundleId || app.bundleID || '';
    let appName = app.name || app.appName || '';
    if (app.helper || /helper/i.test(appName)) {
      const catalog = Engine.CATALOG || [];
      const byId = catalog.find((a) => bundleId.toLowerCase().startsWith(a.bundleId.toLowerCase() + '.'));
      const byName = catalog.find((a) => appName.toLowerCase().startsWith(a.name.toLowerCase() + ' helper'));
      const parent = byId || byName;
      if (parent) { bundleId = parent.bundleId; appName = parent.name; }
    }
    const isProtected = PROTECTED_BUNDLE_IDS.includes(bundleId) || PROTECTED_NAMES.includes(appName);
    if (lessonMode) {
      // Lesson Lock: only OnTask and the Freebuff app may be visible or in front. Every other app is blocked,
      // including study apps that are allowed during a normal focus session and all helpers.
      const freebuff = Engine.helpers.isFreebuffApp({ bundleId: bundleId, name: appName }) || (app.helper && Engine.helpers.isFreebuffApp(app));
      if (freebuff) return { onTask: true, allowed: true, lessonAllowed: true, allowInFront: true, appName: 'Freebuff', bundleId: bundleId || Engine.helpers.FREEBUFF_BUNDLE_IDS[0], pid: app.pid, appKind: 'lessonAllowed' };
      if (this._sourceLinkBrowserOpen(bundleId)) return { onTask: true, allowed: true, lessonAllowed: false, appName: appName || 'Browser', bundleId: bundleId, pid: app.pid || null, appKind: 'sourceLink' };
      const blocked = settings.blockedApps.some((a) => a.bundleId === bundleId);
      const appKind = isProtected ? 'protected' : 'blocked';
      return {
        onTask: false, appName: appName || 'Another app', bundleId: bundleId, pid: app.pid || null,
        protected: isProtected, eligibleToClose: !isProtected, appKind: appKind, kind: appKind, blockedInLesson: true, wasBlocked: blocked
      };
    }
    const allowed = settings.allowedApps.find((a) => a.bundleId === bundleId);
    if (allowed) return { onTask: true, allowed: true, appName: appName || allowed.name, bundleId: bundleId, pid: app.pid, appKind: 'allowed' };
    const blocked = settings.blockedApps.some((a) => a.bundleId === bundleId);
    const appKind = blocked ? 'blocked' : isProtected ? 'protected' : 'notAllowed';
    return {
      onTask: false, appName: appName || 'Another app', bundleId: bundleId, pid: app.pid || null,
      protected: isProtected, eligibleToClose: !isProtected, appKind: appKind, kind: appKind
    };
  }

  async _runTickOnce() {
    const active0 = this.engine.state.activeSession;
    if (!active0 || this.flags.phase === 'recall') return;
    const app = await this.adapter.getFrontmostApp().catch(() => null);
    const front = this._classifyFront(app);
    const now = this.now();
    if (active0.authorizedForRecall) return;
    const wasTimeReached = !!active0.timeReached;
    const res = this.engine.tickSession(now, front);
    let changed = false;
    const lessonMode = active0.mode === 'lesson';
    if (front.lessonAllowed) {
      // Freebuff is the only other app allowed during a lesson. It stays in front; OnTask keeps the lesson window.
      if (this.warning) { this.warning = null; changed = true; }
      if (this.windowHidden) {
        this.windowHidden = false;
        if (this.callbacks.onSetHidden) this.callbacks.onSetHidden(false);
      }
    } else if (front.allowed) {
      // A study app is in front. Step back; the menu-bar timer stays visible.
      if (this.warning) { this.warning = null; changed = true; }
      if (!this.windowHidden) {
        this.windowHidden = true;
        if (this.callbacks.onSetHidden) this.callbacks.onSetHidden(true);
      }
    } else if (front.onTask) {
      if (this.windowHidden) {
        this.windowHidden = false;
        if (this.callbacks.onSetHidden) this.callbacks.onSetHidden(false);
      }
    } else {
      // Off task. Never close another app: bring OnTask back to the front and show a warning.
      if (this.windowHidden) {
        this.windowHidden = false;
        if (this.callbacks.onSetHidden) this.callbacks.onSetHidden(false);
      }
      this._focusOnTaskWithBackoff(front);
      const message = front.appKind === 'blocked'
        ? (lessonMode ? front.appName + ' is blocked during this lesson. Go back to OnTask.' : front.appName + ' is blocked in this session. Go back to OnTask.')
        : front.appKind === 'protected'
          ? front.appName + ' is a system app. OnTask came back to the front.'
          : front.appName + ' is not a study app. Go back to OnTask.';
      if (res.newEpisode || !this.warning || this.warning.message !== message || this.warning.appName !== front.appName) {
        this.warning = { kind: front.appKind, appName: front.appName, message: message, at: now };
        changed = true;
      }
    }
    // Timer reached zero while OnTask was alive and enforcing: go to the recall step.
    if (!wasTimeReached && active0.timeReached && !active0.authorizedForRecall) {
      this.engine.authorizeRecall(now, 'completed');
      this._enterRecall();
      return;
    }
    // Strict wait ended: end the session early now.
    if (this.flags.phase === 'strictWait' && active0.strictUntil && now >= active0.strictUntil) {
      if (lessonMode) {
        const record = this.engine.endLessonEarly(now);
        this._afterLessonEnd(record);
        return;
      }
      const reason = active0.pendingReason || (active0.timeReached ? 'completed' : 'early');
      this.engine.authorizeRecall(now, reason);
      this._enterRecall();
      return;
    }
    if (changed || res.newEpisode) this._persist(true);
    else this._persist(false);
    this._emitTick();
  }

  _focusOnTaskWithBackoff(front) {
    // Backoff per app: if the same app fights back to the front straight away, wait longer each time
    // before pulling OnTask forward again. No other app is closed or told to quit.
    const key = (front && (front.bundleId || front.appName)) || 'app';
    const real = Date.now();
    const b = this._focusBackoff[key] || { count: 0, nextAt: 0, lastAt: 0 };
    if (real - b.lastAt > 30000) b.count = 0;
    let focused = false;
    if (real >= b.nextAt) {
      b.count += 1;
      b.lastAt = real;
      b.nextAt = real + Math.min(15000, 1000 * Math.pow(2, b.count - 1));
      focused = true;
    }
    this._focusBackoff[key] = b;
    if (!focused) return false;
    if (typeof this.adapter.focusOnTask === 'function') {
      try { this.adapter.focusOnTask(); } catch (e) {}
    } else if (this.callbacks.onEnsureFront) {
      this.callbacks.onEnsureFront();
    }
    return true;
  }

  handleSuspend() {
    this._suspendedAt = Date.now();
  }
  handleResume() {
    const active = this.engine.state.activeSession;
    if (!active) return this.getSnapshot();
    const now = this.now();
    if (!active.authorizedForRecall) {
      this.engine.resumeActiveSession(now);
      const a = this.engine.state.activeSession;
      if (a) {
        this.warning = a.timeReached
          ? { kind: 'interrupted', appName: 'OnTask', message: 'The timer ended while this Mac was asleep. Enter your unlock code to close this session.', at: now }
          : { kind: 'interrupted', appName: 'OnTask', message: 'This Mac slept during the session. Time asleep counted as off task. OnTask is back in front.', at: now };
      }
      this.windowHidden = false;
      if (this.callbacks.onSetHidden) this.callbacks.onSetHidden(false);
      if (this.callbacks.onLockMode) this.callbacks.onLockMode(true);
      if (this.callbacks.onEnsureFront) this.callbacks.onEnsureFront();
      this._persist(true);
      this._broadcastState();
      this._emitTick();
    }
    this._suspendedAt = null;
    return this.getSnapshot();
  }

  _enterRecall() {
    this.flags.phase = 'recall';
    this.warning = null;
    this._stopTimer();
    this.windowHidden = false;
    if (this.callbacks.onSetHidden) this.callbacks.onSetHidden(false);
    if (this.callbacks.onEnsureFront) this.callbacks.onEnsureFront();
    this._persist(true);
    this._broadcastState();
  }

  // ----- Setup and code -----
  createSetupCode() {
    if (this.engine.state.meta.onboardingComplete) throw new Error('OnTask is already set up.');
    const code = unlock.generateCode();
    this.pendingSetup = { code: code, record: unlock.createRecord(code) };
    return { code: code };
  }
  completeSetup(input) {
    if (!this.pendingSetup) throw new Error('Create a code first.');
    if (!this.engine.state.meta.onboardingComplete) {
      const x = input || {};
      const confirm = unlock.normalizeCode(x.codeConfirm);
      const expect = unlock.normalizeCode(this.pendingSetup.code);
      if (confirm !== expect) throw new Error('The code you typed does not match. Check the paper code and try again.');
      this.engine.state.security = this.pendingSetup.record;
      this.pendingSetup = null;
      this.engine.completeSetup({ studentName: x.studentName, className: x.className, teacherName: x.teacherName }, this.now());
      this._persist(true);
      this._broadcastState();
    }
    return this.getSnapshot();
  }
  startSample() {
    if (this.engine.state.meta.onboardingComplete) throw new Error('OnTask is already set up.');
    this.engine = new Engine(buildSample(this.now()), this.now());
    this.pendingSetup = null;
    this.flags.phase = 'idle';
    this.flags.teacherUnlocked = false;
    this._persist(true);
    this._broadcastState();
    return { ok: true, code: SAMPLE_CODE };
  }
  resetSample() {
    if (!this.engine.state.meta.isSample) throw new Error('This is not a sample workspace.');
    this.engine = new Engine(null, this.now());
    this.pendingSetup = null;
    this.flags.phase = 'idle';
    this.flags.teacherUnlocked = false;
    this._persist(true);
    this._broadcastState();
    return { ok: true };
  }
  _verify(code) { return unlock.verifyCode(code, { codeHash: this.engine.state.security.codeHash, codeSalt: this.engine.state.security.codeSalt }); }
  verifyUnlockCode(code) {
    const active = this.engine.state.activeSession;
    if (!active) throw new Error('There is no running focus session or lesson.');
    if (active.authorizedForRecall) return { ok: true, phase: this.flags.phase };
    if (!this._verify(code)) return { ok: false };
    if (this.flags.phase === 'strictWait') return { ok: true, strict: true, strictUntil: active.strictUntil };
    if (active.mode === 'lesson') {
      const now = this.now();
      if (active.strict) {
        active.strictUntil = now + this.engine.state.settings.strictWaitSeconds * 1000;
        active.pendingReason = 'unlocked';
        this.flags.phase = 'strictWait';
        this._persist(true);
        this._broadcastState();
        return { ok: true, strict: true, strictUntil: active.strictUntil };
      }
      const record = this.engine.endLessonEarly(now);
      this._afterLessonEnd(record);
      return { ok: true, strict: false, lessonEnded: true, sessionId: record.id };
    }
    const now = this.now();
    const begun = this.engine.beginEarlyExit(now);
    if (begun.strict) {
      this.flags.phase = 'strictWait';
      this._persist(true);
      this._broadcastState();
      return { ok: true, strict: true, strictUntil: begun.strictUntil };
    }
    this.engine.authorizeRecall(now, begun.pendingReason);
    this._enterRecall();
    return { ok: true, strict: false };
  }
  cancelEarlyExit() {
    const active = this.engine.state.activeSession;
    if (!active) return { ok: true };
    if (active.authorizedForRecall) return { ok: true };
    this.engine.cancelEarlyExit();
    this.flags.phase = 'locked';
    this._persist(true);
    this._broadcastState();
    return { ok: true };
  }
  unlockTeacher(code) {
    const ok = this._verify(code);
    if (ok) { this.flags.teacherUnlocked = true; this._broadcastState(); }
    return { ok: ok };
  }
  lockTeacher() {
    this.flags.teacherUnlocked = false;
    this._broadcastState();
    return { ok: true };
  }

  // ----- Settings -----
  updatePreferences(patch) {
    this.engine.updatePreferences(patch, this.now());
    this._persist(true);
    this._broadcastState();
    return { ok: true };
  }
  applyRestrictions(input, code) {
    if (this.hasActiveSession()) throw new Error('Focus rules cannot be changed during a focus session.');
    if (!this._verify(code)) throw new Error('That code is not correct. Check the paper code.');
    this.engine.applyRestrictions(input, this.now());
    this._persist(true);
    this._broadcastState();
    return { ok: true };
  }
  addBlockedSite(site) {
    if (this.hasActiveSession()) throw new Error('Sites cannot be changed during a focus session.');
    this.engine.addBlockedSite(site, this.now());
    this._persist(true);
    this._broadcastState();
    return { ok: true };
  }

  // ----- Tasks and cards -----
  saveAssignment(input, asTeacher) {
    const x = input || {};
    if (asTeacher && !this.flags.teacherUnlocked) throw new Error('Enter the unlock code to change class assignments.');
    if (!x.id && x.source === 'teacher' && !this.flags.teacherUnlocked) throw new Error('Enter the unlock code to create class assignments.');
    const actor = asTeacher ? 'teacher' : 'student';
    const saved = this.engine.saveAssignment(x, actor, this.now());
    this._persist(true);
    this._broadcastState();
    return { id: saved.id };
  }
  setStepDone(assignmentId, stepId, done) {
    this.engine.setStepDone(assignmentId, stepId, !!done, this.now());
    this._persist(true); this._broadcastState(); return { ok: true };
  }
  setLearnDone(assignmentId, phase, done) {
    this.engine.setLearnDone(assignmentId, phase, !!done, this.now());
    this._persist(true); this._broadcastState(); return { ok: true };
  }
  deleteAssignment(assignmentId, asTeacher) {
    if (asTeacher && !this.flags.teacherUnlocked) throw new Error('Enter the unlock code to remove class assignments.');
    this.engine.deleteAssignment(assignmentId, asTeacher ? 'teacher' : 'student', this.now());
    this._persist(true); this._broadcastState(); return { ok: true };
  }
  saveWeeklyCheck(weekStart, note) {
    const saved = this.engine.saveWeeklyCheck(weekStart, note, this.now());
    this._persist(true); this._broadcastState(); return { ok: true, saved: saved };
  }
  setSelfTaskDone(assignmentId, done) {
    this.engine.setSelfTaskDone(assignmentId, !!done, this.now());
    this._persist(true); this._broadcastState(); return { ok: true };
  }
  addCard(input, asTeacher) {
    if (asTeacher && !this.flags.teacherUnlocked) throw new Error('Enter the unlock code to change class cards.');
    const x = input || {};
    const existing = x.id ? this.engine.state.cards.find((c) => c.id === x.id) : null;
    if (existing && existing.source === 'teacher' && !(asTeacher && this.flags.teacherUnlocked)) throw new Error('Enter the unlock code to edit class cards.');
    const source = asTeacher && this.flags.teacherUnlocked ? 'teacher' : 'student';
    const card = this.engine.addCard(x, source, this.now());
    this._persist(true); this._broadcastState(); return card;
  }
  updateCard(cardId, patch, asTeacher) {
    if (asTeacher && !this.flags.teacherUnlocked) throw new Error('Enter the unlock code to change class cards.');
    const existing = this.engine.getCard(cardId);
    if (existing.source === 'teacher' && !(asTeacher && this.flags.teacherUnlocked)) throw new Error('Enter the unlock code to edit class cards.');
    const card = this.engine.updateCard(cardId, patch || {}, this.now());
    this._persist(true); this._broadcastState(); return card;
  }
  deleteCard(cardId, asTeacher) {
    if (asTeacher && !this.flags.teacherUnlocked) throw new Error('Enter the unlock code to remove class cards.');
    const existing = this.engine.getCard(cardId);
    if (existing.source === 'teacher' && !(asTeacher && this.flags.teacherUnlocked)) throw new Error('Enter the unlock code to remove class cards.');
    this.engine.deleteCard(cardId, this.now());
    this._persist(true); this._broadcastState(); return { ok: true };
  }
  reviewCard(cardId, rating) {
    const result = this.engine.reviewCard(cardId, rating, this.now(), this.engine.studentName());
    this._persist(true); this._broadcastState();
    return { review: result.review, progress: result.progress };
  }
  resolveMistake(cardId, fixed) {
    this.engine.resolveMistake(cardId, !!fixed, this.now(), this.engine.studentName());
    this._persist(true); this._broadcastState(); return { ok: true };
  }
  setCardConfusing(cardId, confusing) {
    this.engine.setCardConfusing(cardId, !!confusing, this.now(), this.engine.studentName());
    this._persist(true); this._broadcastState(); return { ok: true };
  }
  resolveReteach(cardId, done) {
    this.engine.resolveReteach(cardId, !!done, this.now(), this.engine.studentName());
    this._persist(true); this._broadcastState(); return { ok: true };
  }
  submitWork(input) {
    const sub = this.engine.submitWork(input, this.now());
    this._persist(true); this._broadcastState(); return { id: sub.id };
  }
  markSubmission(input) {
    if (!this.flags.teacherUnlocked) throw new Error('Enter the unlock code to mark work.');
    const sub = this.engine.markSubmission(input, this.now());
    this._persist(true); this._broadcastState(); return { id: sub.id };
  }
  addHelpRequest(input) {
    const h = this.engine.addHelpRequest(input, this.now());
    this._persist(true);
    this._broadcastState();
    return { id: h.id };
  }
  resolveHelp(id) {
    this.engine.resolveHelp(id, this.now());
    this._persist(true); this._broadcastState(); return { ok: true };
  }

  // ----- Focus session API -----
  startSession(input) {
    if (this.hasActiveSession()) throw new Error('A focus session is already running.');
    const x = Object.assign({}, input || {});
    if (x.strict === undefined) x.strict = this.engine.state.settings.strictMode;
    const now = this.now();
    const active = this.engine.startSession(x, now);
    this.flags.phase = 'locked';
    this.warning = null;
    this.windowHidden = false;
    this._focusBackoff = {};
    this._suspendedAt = null;
    this.lastSummaryId = null;
    this.lastSummaryKind = null;
    this._persist(true);
    if (this.callbacks.onLockMode) this.callbacks.onLockMode(true, { mode: 'focus' });
    if (this.callbacks.onGuard) this.callbacks.onGuard(true, active.id);
    this._startTimer();
    this._broadcastState();
    this._queueTick();
    return { sessionId: active.id, phase: this.flags.phase, warmupCardIds: (active.warmupCardIds || []).slice() };
  }
  finishSession(input) {
    const session = this.engine.finishSession(input, this.now());
    this.flags.phase = 'idle';
    this.warning = null;
    this.windowHidden = false;
    this._focusBackoff = {};
    this._suspendedAt = null;
    this.lastSummaryId = session.id;
    this.lastSummaryKind = 'focus';
    this._stopTimer();
    this._persist(true);
    if (this.callbacks.onGuard) this.callbacks.onGuard(false);
    if (this.callbacks.onLockMode) this.callbacks.onLockMode(false, { mode: 'focus' });
    if (this.callbacks.onSetHidden) this.callbacks.onSetHidden(false);
    this._broadcastState();
    return { sessionId: session.id };
  }

  // ----- Lesson Lock -----
  startLesson(input) {
    if (this.hasActiveSession()) throw new Error('A focus session or lesson is already running.');
    const x = Object.assign({}, input || {});
    if (x.strict === undefined) x.strict = this.engine.state.settings.strictMode;
    const active = this.engine.startLesson(x, this.now());
    this.flags.phase = 'locked';
    this.warning = null;
    this.windowHidden = false;
    this._focusBackoff = {};
    this._suspendedAt = null;
    this.lastSummaryId = null;
    this.lastSummaryKind = null;
    this._persist(true);
    if (this.callbacks.onLockMode) this.callbacks.onLockMode(true, { mode: 'lesson' });
    if (this.callbacks.onGuard) this.callbacks.onGuard(true, active.id);
    this._startTimer();
    this._broadcastState();
    this._queueTick();
    return { sessionId: active.id, lessonId: active.lessonId, phase: this.flags.phase };
  }
  submitLessonAnswer(answer) {
    const active = this.engine.state.activeSession;
    if (!active || active.mode !== 'lesson') throw new Error('No lesson is running.');
    if (active.kind === 'mock') throw new Error('A mock paper is running. Submit your mock answer instead.');
    let meta = null;
    try { meta = this.engine.whiteboardQuestionMeta(); } catch (e) { meta = null; }
    if (meta && meta.questionType !== 'choice') {
      if (this._groqReady()) return this._submitLessonAnswerGroq(answer, meta);
      if (this._localMarkingOn()) return this._submitLessonAnswerLocal(answer, meta);
      if (this._aiReady()) return this._submitLessonAnswerAI(answer, meta);
    }
    this.engine.submitLessonAnswer(answer, this.now());
    this._persist(true);
    this._broadcastState();
    return { ok: true };
  }
  async _submitLessonAnswerLocal(answer, meta) {
    const localMark = await LocalReader.mark(this._localMarkInput(meta, answer, 'lesson'), { settingsAi: this.engine.state.settings.ai });
    if (localMark.ok) this.engine.submitLessonAnswer(answer, this.now(), localMark, null);
    else this.engine.submitLessonAnswer(answer, this.now(), null, localMark);
    this._persist(true);
    this._broadcastState();
    return { ok: true, ai: localMark.ok ? 'local-ai' : 'fallback' };
  }
  async _submitLessonAnswerAI(answer, meta) {
    const aiMark = await aiMarker.mark(Object.assign({}, meta, { answer: String(answer == null ? '' : answer), markingMode: 'lesson' }), { settingsAi: this.engine.state.settings.ai });
    if (aiMark.ok) this.engine.submitLessonAnswer(answer, this.now(), aiMark, null);
    else this.engine.submitLessonAnswer(answer, this.now(), null, aiMark);
    this._persist(true);
    this._broadcastState();
    return { ok: true, ai: aiMark.ok ? 'ai' : 'fallback' };
  }
  async _submitLessonAnswerGroq(answer, meta) {
    const input = this._localMarkInput(meta, answer, 'lesson');
    const groqMark = await Groq.mark(input, { settingsAi: this.engine.state.settings.ai });
    if (groqMark.ok) {
      this.engine.submitLessonAnswer(answer, this.now(), groqMark, null);
      this._persist(true);
      this._broadcastState();
      return { ok: true, ai: 'groq' };
    }
    let localFail = null;
    if (this._localMarkingOn()) {
      const localMark = await LocalReader.mark(input, { settingsAi: this.engine.state.settings.ai });
      if (localMark.ok) {
        localMark.marker = this._noteGroqFallback(localMark.marker, groqMark);
        this.engine.submitLessonAnswer(answer, this.now(), localMark, null);
        this._persist(true);
        this._broadcastState();
        return { ok: true, ai: 'local-ai' };
      }
      localFail = localMark;
    }
    this.engine.submitLessonAnswer(answer, this.now(), null, this._groqFallbackFail(groqMark, localFail));
    this._persist(true);
    this._broadcastState();
    return { ok: true, ai: 'fallback' };
  }
  startMockPaper(input) {
    if (this.hasActiveSession()) throw new Error('A focus session, lesson or mock paper is already running.');
    const x = Object.assign({}, input || {});
    if (x.strict === undefined) x.strict = this.engine.state.settings.strictMode;
    const active = this.engine.startMockPaper(x, this.now());
    this.flags.phase = 'locked';
    this.warning = null;
    this.windowHidden = false;
    this._focusBackoff = {};
    this._suspendedAt = null;
    this.lastSummaryId = null;
    this.lastSummaryKind = null;
    this._persist(true);
    if (this.callbacks.onLockMode) this.callbacks.onLockMode(true, { mode: 'lesson' });
    if (this.callbacks.onGuard) this.callbacks.onGuard(true, active.id);
    this._startTimer();
    this._broadcastState();
    this._queueTick();
    return { sessionId: active.id, paperId: active.lessonId, phase: this.flags.phase };
  }
  submitMockAnswer(answer) {
    const active = this.engine.state.activeSession;
    if (!active || active.mode !== 'lesson' || active.kind !== 'mock') throw new Error('No mock paper is running.');
    let meta = null;
    try { meta = this.engine.whiteboardQuestionMeta(); } catch (e) { meta = null; }
    if (meta && meta.questionType !== 'choice') {
      if (this._groqReady()) return this._submitMockAnswerGroq(answer, meta);
      if (this._localMarkingOn()) return this._submitMockAnswerLocal(answer, meta);
      if (this._aiReady()) return this._submitMockAnswerAI(answer, meta);
    }
    const marked = this.engine.submitMockAnswer(answer, this.now());
    this._persist(true);
    this._broadcastState();
    return { ok: true, marked: marked };
  }
  async _submitMockAnswerLocal(answer, meta) {
    const localMark = await LocalReader.mark(this._localMarkInput(meta, answer, 'full'), { settingsAi: this.engine.state.settings.ai });
    let marked;
    if (localMark.ok) marked = this.engine.submitMockAnswer(answer, this.now(), localMark, null);
    else marked = this.engine.submitMockAnswer(answer, this.now(), null, localMark);
    this._persist(true);
    this._broadcastState();
    return { ok: true, marked: marked, ai: localMark.ok ? 'local-ai' : 'fallback' };
  }
  async _submitMockAnswerAI(answer, meta) {
    const aiMark = await aiMarker.mark(Object.assign({}, meta, { answer: String(answer == null ? '' : answer), markingMode: 'full' }), { settingsAi: this.engine.state.settings.ai });
    let marked;
    if (aiMark.ok) marked = this.engine.submitMockAnswer(answer, this.now(), aiMark, null);
    else marked = this.engine.submitMockAnswer(answer, this.now(), null, aiMark);
    this._persist(true);
    this._broadcastState();
    return { ok: true, marked: marked, ai: aiMark.ok ? 'ai' : 'fallback' };
  }
  async _submitMockAnswerGroq(answer, meta) {
    const input = this._localMarkInput(meta, answer, 'full');
    const groqMark = await Groq.mark(input, { settingsAi: this.engine.state.settings.ai });
    if (groqMark.ok) {
      const marked = this.engine.submitMockAnswer(answer, this.now(), groqMark, null);
      this._persist(true);
      this._broadcastState();
      return { ok: true, marked: marked, ai: 'groq' };
    }
    let localFail = null;
    if (this._localMarkingOn()) {
      const localMark = await LocalReader.mark(input, { settingsAi: this.engine.state.settings.ai });
      if (localMark.ok) {
        localMark.marker = this._noteGroqFallback(localMark.marker, groqMark);
        const marked = this.engine.submitMockAnswer(answer, this.now(), localMark, null);
        this._persist(true);
        this._broadcastState();
        return { ok: true, marked: marked, ai: 'local-ai' };
      }
      localFail = localMark;
    }
    const marked = this.engine.submitMockAnswer(answer, this.now(), null, this._groqFallbackFail(groqMark, localFail));
    this._persist(true);
    this._broadcastState();
    return { ok: true, marked: marked, ai: 'fallback' };
  }
  advanceMock() {
    const active = this.engine.state.activeSession;
    if (!active || active.mode !== 'lesson' || active.kind !== 'mock') throw new Error('No mock paper is running.');
    this.engine.advanceMock(this.now());
    this._persist(true);
    this._broadcastState();
    return { ok: true };
  }
  finishMockPaper() {
    const active = this.engine.state.activeSession;
    if (!active || active.mode !== 'lesson' || active.kind !== 'mock') throw new Error('No mock paper is running.');
    const record = this.engine.finishMockPaper(this.now());
    this._afterLessonEnd(record);
    return { sessionId: record.id, record: record };
  }
  advanceLesson() {
    const active = this.engine.state.activeSession;
    if (!active || active.mode !== 'lesson') throw new Error('No lesson is running.');
    this.engine.advanceLesson(this.now());
    this._persist(true);
    this._broadcastState();
    return { ok: true };
  }
  lessonSnapshot() {
    return this._activeLessonPayload();
  }
  _afterLessonEnd(record) {
    this.flags.phase = 'idle';
    this.warning = null;
    this.windowHidden = false;
    this._focusBackoff = {};
    this._suspendedAt = null;
    this.lastSummaryId = record ? record.id : null;
    this.lastSummaryKind = record && record.kind === 'mock' ? 'mock' : 'lesson';
    this._stopTimer();
    this._persist(true);
    if (this.callbacks.onGuard) this.callbacks.onGuard(false);
    if (this.callbacks.onLockMode) this.callbacks.onLockMode(false, { mode: 'lesson' });
    if (this.callbacks.onSetHidden) this.callbacks.onSetHidden(false);
    this._broadcastState();
  }
  finishLesson() {
    const active = this.engine.state.activeSession;
    if (!active || active.mode !== 'lesson') throw new Error('No lesson is running.');
    const record = this.engine.finishLesson(this.now());
    this._afterLessonEnd(record);
    return { sessionId: record.id, record: record };
  }
  savePlannerTimetable(timetable) { const r = this.engine.savePlannerTimetable(timetable); this._persist(true); this._broadcastState(); return r; }
  togglePlannerTopic(subject, topicId) { const r = this.engine.togglePlannerTopic(subject, topicId, this.now()); this._persist(true); this._broadcastState(); return r; }
  completePlannerBlock(blockId) { const r = this.engine.completePlannerBlock(blockId); this._persist(true); this._broadcastState(); return r; }
  missPlannerBlock(blockId) { const r = this.engine.missPlannerBlock(blockId); this._persist(true); this._broadcastState(); return r; }
  async markWhiteboard(input) {
    const x = Object.assign({}, input || {});
    let meta = null;
    try { meta = this.engine.whiteboardQuestionMeta(); } catch (e) { meta = null; }
    const aiCfg = this.engine.state.settings.ai || {};
    const localCfg = LocalReader.normalizeConfig(aiCfg);
    const groqReady = this._groqReady();
    // Groq marks the typed text or the whiteboard OCR text directly. Do not send
    // the answer through the local Ollama reader/memory gate when Groq is on.
    if (!groqReady && localCfg.enabled && meta && meta.questionType !== 'choice') {
      const original = String(x.answerText == null ? (x.answer == null ? '' : x.answer) : x.answerText).trim();
      // Round 33: the local AI reader reads typed and written answers in every
      // subject, including handwritten maths and formulae. It never decides a
      // mark; the mark still comes from the mark-scheme marker below.
      if (original) {
        const lr = await LocalReader.readTyped(original, { subject: meta.subject || '', title: meta.title || '', prompt: meta.prompt || '' }, { settingsAi: aiCfg });
        if (lr.ok && lr.text) {
          const trust = !lr.unsure && Number(lr.confidence) >= 60;
          x.localReaderInfo = { read: true, trusted: trust, label: lr.label || 'Read by local AI', engine: lr.engine || '', explanation: lr.explanation || '', original: original, cleaned: lr.text, usedCleaned: trust && lr.text.trim() !== original };
          if (trust && lr.text.trim() !== original) x.answerText = lr.text;
        } else {
          x.localReaderInfo = { read: false, label: lr.label || 'Local AI reader not available', reason: lr.reason || '' };
        }
      }
    }
    if (groqReady && meta && meta.questionType !== 'choice') {
      const answer = String(x.answerText == null ? (x.answer == null ? '' : x.answer) : x.answerText).trim();
      if (answer) return this._markWhiteboardGroq(x, meta);
      const r0 = this.engine.markWhiteboard(x, this.now());
      if (r0 && x.localReaderInfo) r0.localReader = x.localReaderInfo;
      if (r0 && r0.marked) { this._persist(true); this._broadcastState(); }
      return r0;
    }
    if (localCfg.enabled && meta && meta.questionType !== 'choice') {
      const answer = String(x.answerText == null ? (x.answer == null ? '' : x.answer) : x.answerText).trim();
      if (answer) return this._markWhiteboardLocal(x, meta);
      const r0 = this.engine.markWhiteboard(x, this.now());
      if (r0 && x.localReaderInfo) r0.localReader = x.localReaderInfo;
      if (r0 && r0.marked) { this._persist(true); this._broadcastState(); }
      return r0;
    }
    if (this._aiReady() && meta) {
      return this._markWhiteboardAI(x, meta);
    }
    const r = this.engine.markWhiteboard(x, this.now());
    if (r && x.localReaderInfo) r.localReader = x.localReaderInfo;
    if (r && r.marked) { this._persist(true); this._broadcastState(); }
    return r;
  }
  async _markWhiteboardGroq(x, meta) {
    const answer = String(x.answerText == null ? (x.answer == null ? '' : x.answer) : x.answerText).trim();
    const input = this._localMarkInput(meta, answer, (meta.kind === 'lesson' && meta.questionType === 'written') ? 'lesson' : 'full');
    const groqMark = await Groq.mark(input, { settingsAi: this.engine.state.settings.ai });
    if (groqMark.ok) {
      x.aiMark = groqMark;
    } else {
      let localFail = null;
      if (this._localMarkingOn()) {
        const localMark = await LocalReader.mark(input, { settingsAi: this.engine.state.settings.ai });
        if (localMark.ok) {
          localMark.marker = this._noteGroqFallback(localMark.marker, groqMark);
          x.aiMark = localMark;
        } else {
          localFail = localMark;
        }
      }
      if (!x.aiMark) x.aiFail = this._groqFallbackFail(groqMark, localFail);
    }
    const r = this.engine.markWhiteboard(x, this.now());
    if (r && x.localReaderInfo) r.localReader = x.localReaderInfo;
    if (r && r.marked) { this._persist(true); this._broadcastState(); }
    return r;
  }
  async _markWhiteboardLocal(x, meta) {
    const answer = String(x.answerText == null ? (x.answer == null ? '' : x.answer) : x.answerText).trim();
    const input = this._localMarkInput(meta, answer, (meta.kind === 'lesson' && meta.questionType === 'written') ? 'lesson' : 'full');
    const localMark = await LocalReader.mark(input, { settingsAi: this.engine.state.settings.ai });
    if (localMark.ok) x.aiMark = localMark;
    else x.aiFail = localMark;
    const r = this.engine.markWhiteboard(x, this.now());
    if (r && x.localReaderInfo) r.localReader = x.localReaderInfo;
    if (r && r.marked) { this._persist(true); this._broadcastState(); }
    return r;
  }
  async _markWhiteboardAI(x, meta) {
    const answer = String(x.answerText == null ? (x.answer == null ? '' : x.answer) : x.answerText).trim();
    const input = Object.assign({}, meta);
    if ((input.questionType === 'numeric') && input.unit && input.kind !== 'mock') {
      input.objectivePoints = [{ label: 'Correct value', marks: 1 }, { label: 'Correct unit (' + input.unit + ')', marks: 1 }];
      input.marks = Math.max(Number(input.marks) || 1, 2);
    }
    input.answer = answer;
    input.markingMode = (input.kind === 'lesson' && input.questionType === 'written') ? 'lesson' : 'full';
    if (input.minPoints == null) input.minPoints = 1;
    let aiMark = null;
    if (answer && input.questionType !== 'choice') {
      aiMark = await aiMarker.mark(input, { settingsAi: this.engine.state.settings.ai });
      if (aiMark.ok || aiMark.configured) x.aiMark = aiMark;
      if (!aiMark.ok) x.aiFail = aiMark;
    }
    const r = this.engine.markWhiteboard(x, this.now());
    if (r && r.marked) { this._persist(true); this._broadcastState(); }
    return r;
  }
  saveLesson(input) {
    if (!this.flags.teacherUnlocked) throw new Error('Enter the unlock code to add a class lesson.');
    const saved = this.engine.saveLesson(input, 'teacher', this.now());
    this._persist(true);
    this._broadcastState();
    return { id: saved.id, lesson: saved };
  }
  deleteLesson(id) {
    if (!this.flags.teacherUnlocked) throw new Error('Enter the unlock code to remove a class lesson.');
    const res = this.engine.deleteLesson(id, 'teacher', this.now());
    this._persist(true);
    this._broadcastState();
    return res;
  }
  async openAllowedApp(bundleId) {
    const active = this.engine.state.activeSession;
    if (!active) throw new Error('Study apps can be opened during a focus session.');
    if (active.mode === 'lesson') {
      if (Engine.helpers.isFreebuffApp({ bundleId: bundleId })) return this.adapter.openApp(Engine.helpers.FREEBUFF_BUNDLE_IDS[0]);
      throw new Error('During a lesson lock only OnTask and Freebuff are allowed.');
    }
    const allowed = this.engine.state.settings.allowedApps.find((a) => a.bundleId === bundleId);
    if (!allowed) throw new Error('That app is not on the study list.');
    const res = await this.adapter.openApp(bundleId);
    if (res && res.ok) await this._queueTick();
    return res || { ok: false, error: 'That app could not be opened. Check that it is installed.' };
  }
  clearWarning() {
    if (this.warning && this.warning.kind === 'site') { this.warning = null; this._emitTick(); }
    return { ok: true };
  }
  recordBlockedSite(host) {
    const active = this.engine.state.activeSession;
    if (!active) return { blocked: false };
    const clean = Engine.helpers.normalizeSite(host);
    if (!clean || !Engine.helpers.siteMatches(clean, this.engine.state.settings.blockedSites)) return { blocked: false };
    const attempt = this.engine.recordBlockedSite(clean, this.now());
    if (attempt) {
      this.warning = { kind: 'site', appName: clean, message: clean + ' is blocked in Study web.', at: this.now() };
      this._persist(true);
      this._emitTick();
    }
    return { blocked: true };
  }

  // ----- Packs -----
  exportPack(kind) {
    if (kind === 'class') {
      if (!this.flags.teacherUnlocked) throw new Error('Enter the unlock code to open Teacher view first.');
      return this.engine.exportClassPack(this.now());
    }
    if (kind === 'work') return this.engine.exportWorkPack(this.now());
    throw new Error('Unknown pack type.');
  }
  importLesson(input) {
    const lesson = this.engine.importLesson(input, this.now());
    this._persist(true);
    this._broadcastState();
    return { lessonId: lesson.id, title: lesson.title, subject: lesson.subject, level: lesson.level };
  }
  importPack(pack) {
    if (!pack || typeof pack !== 'object') throw new Error('That file is not an OnTask pack.');
    let summary;
    if (pack.format === 'ontask-class') {
      summary = this.engine.importClassPack(pack, this.now());
      const total = (summary.assignments || 0) + (summary.cards || 0) + (summary.returns || 0) + (summary.lessons || 0);
      if (total === 0) summary.alreadyImported = true;
    } else if (pack.format === 'ontask-work') {
      if (!this.flags.teacherUnlocked) throw new Error('Enter the unlock code to open Teacher view before importing a work pack.');
      summary = this.engine.importWorkPack(pack, this.now());
      const total = (summary.assignments || 0) + (summary.submissions || 0) + (summary.sessions || 0) + (summary.cards || 0) + (summary.helpRequests || 0) + (summary.progress || 0) + (summary.weeklyChecks || 0);
      const hasContent = ['assignments', 'submissions', 'sessions', 'cards', 'teacherCards', 'helpRequests'].some(k => Array.isArray(pack[k]) && pack[k].length) || Object.keys(pack.progress || {}).length > 0 || Object.keys(pack.cardProgress || {}).length > 0 || Object.keys(pack.weeklyChecks || {}).length > 0;
      if (total === 0 && !hasContent) throw new Error('This work pack has no work that matches this class. Import the class pack first, or check that it is the right file.');
      if (total === 0) summary.alreadyImported = true;
    } else throw new Error('That file is not an OnTask pack.');
    this._persist(true);
    this._broadcastState();
    return summary;
  }

  // ----- Past papers (Round 39) -----
  _pastPaperFolder() {
    const saved = PastPaperStore.loadMode(this.dataDir).lastFolder;
    if (saved) {
      try { if (fs.statSync(saved).isDirectory()) return saved; } catch (e) {}
    }
    const fallback = String(this.defaultPastPapersFolder || '').trim();
    if (fallback) {
      const resolved = path.resolve(fallback);
      try { if (fs.statSync(resolved).isDirectory()) return resolved; } catch (e) {}
    }
    return saved;
  }
  pastPapersGetState() {
    return { lastFolder: this._pastPaperFolder(), attempts: PastPaperStore.listAttempts(this.dataDir) };
  }
  _pastPaperFiles(dir) {
    let stat;
    try { stat = fs.statSync(dir); } catch (e) { throw new Error('That folder could not be read. Check the folder and try again.'); }
    if (!stat.isDirectory()) throw new Error('That is not a folder.');
    const root = path.resolve(dir);
    try { fs.readdirSync(root, { withFileTypes: true }); } catch (e) { throw new Error('That folder could not be read. Check your permissions and try again.'); }
    const found = [];
    let totalFound = 0;
    let truncated = false;
    const stack = [{ abs: root, rel: '' }];
    while (stack.length) {
      const cur = stack.pop();
      let entries;
      try { entries = fs.readdirSync(cur.abs, { withFileTypes: true }); } catch (e) { continue; }
      const dirs = [];
      entries.forEach((x) => {
        const rel = cur.rel ? cur.rel + '/' + x.name : x.name;
        if (x.isDirectory()) {
          dirs.push({ abs: path.join(cur.abs, x.name), rel: rel });
          return;
        }
        if (!x.isFile() || !PastPaperMode.isPdfName(x.name)) return;
        totalFound += 1;
        if (found.length >= PAST_PAPER_LIST_LIMIT) { truncated = true; return; }
        let st = null;
        try { st = fs.statSync(path.join(cur.abs, x.name)); } catch (e) { st = null; }
        found.push({
          name: x.name, rel: rel, subfolder: cur.rel,
          path: path.join(cur.abs, x.name), size: st ? st.size : 0, mtimeMs: st ? st.mtimeMs : 0
        });
      });
      dirs.sort((a, b) => a.rel.toLowerCase().localeCompare(b.rel.toLowerCase(), undefined, { numeric: true, sensitivity: 'base' }));
      for (let i = dirs.length - 1; i >= 0; i -= 1) stack.push(dirs[i]);
    }
    found.sort((a, b) => a.rel.toLowerCase().localeCompare(b.rel.toLowerCase(), undefined, { numeric: true, sensitivity: 'base' }));
    return { files: found, totalFound: totalFound, truncated: truncated, limit: PAST_PAPER_LIST_LIMIT };
  }
  pastPapersSetFolder(folder) {
    const raw = String(folder == null ? '' : folder).trim();
    if (!raw) throw new Error('Choose a past papers folder first.');
    const dir = path.resolve(raw);
    const scan = this._pastPaperFiles(dir);
    PastPaperStore.saveMode(this.dataDir, { lastFolder: dir });
    return { lastFolder: dir, files: scan.files, totalFound: scan.totalFound, truncated: scan.truncated, limit: scan.limit };
  }
  pastPapersListFolder(folder) {
    const dir = folder ? path.resolve(String(folder)) : this._pastPaperFolder();
    if (!dir) return { lastFolder: '', files: [], totalFound: 0, truncated: false, limit: PAST_PAPER_LIST_LIMIT };
    const scan = this._pastPaperFiles(dir);
    return { lastFolder: dir, files: scan.files, totalFound: scan.totalFound, truncated: scan.truncated, limit: scan.limit };
  }
  async _pastPaperFirstPageTexts(entries, opts) {
    const list = Array.isArray(entries) ? entries : [];
    const o = opts || {};
    const out = new Array(list.length);
    const deadline = Date.now() + Math.max(200, Number(o.timeoutMs) > 0 ? Number(o.timeoutMs) : 8000);
    const perFile = Math.max(200, Math.min(2000, Number(o.perFileTimeoutMs) > 0 ? Number(o.perFileTimeoutMs) : 1500));
    let next = 0;
    async function run() {
      while (next < list.length) {
        const i = next; next += 1;
        const entry = list[i];
        let text = '';
        // Open the PDF only when the name and folder path are not enough.
        const quick = PastPaperMode.classifyPaperFile(entry.name, entry.rel || entry.name, '');
        const skipRead = PastPaperMode.isClearlyNotPaperName(entry.name) ||
          (quick.kind === 'mark-scheme' && PastPaperMode.isMarkSchemeName(entry.name)) ||
          (quick.kind === 'paper' && quick.subject !== 'other');
        const left = deadline - Date.now();
        if (!skipRead && left > 30) {
          try { text = await readPdfFirstPageText(entry.path, Math.min(perFile, left)); } catch (e) { text = ''; }
        }
        out[i] = Object.assign({}, entry, { text: text });
      }
    }
    const workers = [];
    const count = Math.min(4, list.length);
    for (let i = 0; i < count; i += 1) workers.push(run());
    await Promise.all(workers);
    return out;
  }
  pastPapersOcrCacheGet(cacheKey, pageNum) {
    const key = String(cacheKey || '') + '|p' + (Number(pageNum) || 0);
    if (!String(cacheKey || '')) return null;
    try {
      const file = path.join(this.dataDir, 'past-paper-ocr-cache', crypto.createHash('sha1').update(key).digest('hex') + '.json');
      if (!fs.existsSync(file)) return null;
      const obj = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (!obj || obj.key !== key || typeof obj.text !== 'string' || !obj.text.trim()) return null;
      return { text: obj.text, confidence: Number(obj.confidence) || 0, unsure: !!obj.unsure, engine: obj.engine || '' };
    } catch (e) { return null; }
  }
  pastPapersOcrCacheSet(cacheKey, pageNum, result) {
    if (!String(cacheKey || '') || !result || typeof result.text !== 'string' || !result.text.trim()) return false;
    const key = String(cacheKey) + '|p' + (Number(pageNum) || 0);
    try {
      const dir = path.join(this.dataDir, 'past-paper-ocr-cache');
      fs.mkdirSync(dir, { recursive: true });
      const file = path.join(dir, crypto.createHash('sha1').update(key).digest('hex') + '.json');
      fs.writeFileSync(file, JSON.stringify({
        key: key, savedAt: new Date().toISOString(), text: String(result.text),
        confidence: Number(result.confidence) || 0, unsure: !!result.unsure, engine: String(result.engine || '')
      }));
      return true;
    } catch (e) { return false; }
  }
  async pastPapersScanFolder(folder) {
    const dir = folder ? path.resolve(String(folder)) : this._pastPaperFolder();
    if (!dir) {
      return {
        lastFolder: '', files: [], papers: [], subjects: [], skipped: [],
        summary: { totalScanned: 0, papersKept: 0, markSchemesPaired: 0, filesSkipped: 0 },
        totalFound: 0, truncated: false, limit: PAST_PAPER_LIST_LIMIT
      };
    }
    const scan = this._pastPaperFiles(dir);
    const scanned = await this._pastPaperFirstPageTexts(scan.files);
    const library = PastPaperMode.buildPastPaperLibrary(scanned);
    return {
      lastFolder: dir, files: library.files, papers: library.papers, subjects: library.subjects,
      skipped: library.skipped, summary: library.summary,
      totalFound: scan.totalFound, truncated: scan.truncated, limit: scan.limit
    };
  }
  pastPapersReadPdf(filePath) {
    const last = this._pastPaperFolder();
    if (!last) throw new Error('Choose a past papers folder first.');
    const dir = path.resolve(last);
    const p = path.resolve(String(filePath == null ? '' : filePath));
    if (!PastPaperMode.isPdfName(p)) throw new Error('Choose a PDF file.');
    let realDir;
    try { realDir = fs.realpathSync(dir); } catch (e) { throw new Error('That folder could not be read. Choose the past papers folder again.'); }
    let realP;
    try { realP = fs.realpathSync(p); } catch (e) { throw new Error('That PDF could not be read. Nothing was marked.'); }
    const rel = path.relative(realDir, realP);
    if (!rel || rel === '..' || rel.indexOf('..' + path.sep) === 0 || path.isAbsolute(rel)) {
      throw new Error('That PDF is not in the chosen past papers folder.');
    }
    let stat;
    try { stat = fs.statSync(realP); } catch (e) { throw new Error('That PDF could not be read. Nothing was marked.'); }
    if (!stat.isFile()) throw new Error('That PDF could not be read. Nothing was marked.');
    if (stat.size > 150 * 1024 * 1024) throw new Error('That PDF is too large to open (over 150 MB). Nothing was marked.');
    let buf;
    try { buf = fs.readFileSync(realP); } catch (e) { throw new Error('That PDF could not be read. Nothing was marked.'); }
    return { name: path.basename(p), rel: rel.split(path.sep).join('/'), size: stat.size, base64: buf.toString('base64') };
  }
  pastPapersSuggestMatch(questionName, pdfNames) {
    return { suggestion: PastPaperMode.suggestMarkScheme(questionName, Array.isArray(pdfNames) ? pdfNames : []) };
  }
  async pastPapersMark(input) {
    return PastPaperMarker.markWithGroq(input || {}, {
      settingsAi: this.engine.state.settings.ai || {},
      fetchImpl: this.pastPaperFetchImpl || undefined
    });
  }
  pastPapersSaveAttempt(attempt) { return PastPaperStore.saveAttempt(this.dataDir, attempt); }
  pastPapersListAttempts() { return { attempts: PastPaperStore.listAttempts(this.dataDir) }; }
  pastPapersGetAttempt(id) { return { attempt: PastPaperStore.getAttempt(this.dataDir, id) }; }

  // ----- Test hooks (only exposed when ONTASK_TEST_MODE=1) -----
  async testAdvance(seconds) {
    this.clockOffset += Math.max(0, Number(seconds) || 0) * 1000;
    if (this.engine.state.activeSession && this.flags.phase !== 'recall') await this._queueTick();
    return this.getSnapshot();
  }
  async testSetFront(app) {
    if (typeof this.adapter.setFront !== 'function') throw new Error('Test front adapter is not active.');
    this.adapter.setFront(app || null);
    if (this.engine.state.activeSession && this.flags.phase !== 'recall') await this._queueTick();
    return this.getSnapshot();
  }
  async testGetFront() { return this.adapter.front ? Object.assign({}, this.adapter.front) : null; }
  async testAdapterLog() { return (this.adapter.log || []).slice(); }
  async testExportPackTo(kind, filePath) {
    const pack = this.exportPack(kind);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(pack, null, 2));
    return { path: filePath, format: pack.format };
  }
  async testImportPackFrom(filePath) {
    let pack;
    try { pack = JSON.parse(fs.readFileSync(filePath, 'utf8')); } catch (e) { throw new Error('That file is not an OnTask pack.'); }
    const summary = this.importPack(pack);
    return { summary: summary };
  }
  async testImportLessonFrom(filePath) {
    let data;
    try { data = JSON.parse(fs.readFileSync(filePath, 'utf8')); } catch (e) { throw new Error('That file is not valid JSON.'); }
    return { lesson: this.importLesson(data) };
  }
  async testSetTeacherUnlocked(on) { this.flags.teacherUnlocked = !!on; this._broadcastState(); return { ok: true }; }
  async testGetDerived() { return this.engine.derive(this.now()); }
}

module.exports = { OnTaskService, DEFAULT_PAST_PAPERS_FOLDER, readPdfFirstPageText, withTimeout };
