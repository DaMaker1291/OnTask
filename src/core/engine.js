/*
 * OnTask engine. Pure data rules shared by the app and the tests.
 * No Electron, no file access, no network.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./srs'), require('./lesson'), require('./lesson-gen'), require('./mock-papers'), require('./planner'), require('./whiteboard'), require('./past-papers'));
  else root.OnTaskEngine = factory(root.OnTaskSrs, root.OnTaskLesson, root.OnTaskLessonGen, root.OnTaskMockPapers, root.OnTaskPlanner, root.OnTaskWhiteboard, root.OnTaskPastPapers);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (srs, Lesson, LessonGen, MockPapers, Planner, Whiteboard, PastPapers) {
  'use strict';

  const DAY = srs.DAY;
  const MINUTE = srs.MINUTE;

  const APP_CATALOG = [
    // Browsers and social apps
    { bundleId: 'com.apple.Safari', name: 'Safari' },
    { bundleId: 'com.google.Chrome', name: 'Google Chrome' },
    { bundleId: 'org.mozilla.firefox', name: 'Firefox' },
    { bundleId: 'com.microsoft.edgemac', name: 'Microsoft Edge' },
    { bundleId: 'com.brave.Browser', name: 'Brave' },
    { bundleId: 'company.thebrowser.Browser', name: 'Arc' },
    { bundleId: 'com.operasoftware.Opera', name: 'Opera' },
    { bundleId: 'com.hnc.Discord', name: 'Discord' },
    { bundleId: 'com.tinyspeck.slackmacgap', name: 'Slack' },
    { bundleId: 'com.apple.MobileSMS', name: 'Messages' },
    { bundleId: 'net.whatsapp.WhatsApp', name: 'WhatsApp' },
    { bundleId: 'ru.keepcoder.Telegram', name: 'Telegram' },
    { bundleId: 'org.whispersystems.signal-desktop', name: 'Signal' },
    { bundleId: 'com.spotify.client', name: 'Spotify' },
    { bundleId: 'com.apple.Music', name: 'Music' },
    { bundleId: 'com.valvesoftware.steam', name: 'Steam' },
    { bundleId: 'com.roblox.RobloxPlayer', name: 'Roblox' },
    { bundleId: 'com.mojang.minecraftlauncher', name: 'Minecraft' },
    { bundleId: 'com.epicgames.EpicGamesLauncher', name: 'Epic Games' },
    { bundleId: 'com.netflix.Netflix', name: 'Netflix' },
    { bundleId: 'com.amazon.primeservices', name: 'Prime Video' },
    { bundleId: 'tv.twitch.desktop', name: 'Twitch' },
    { bundleId: 'com.chess.Desktop', name: 'Chess.com' },
    // Study apps
    { bundleId: 'com.apple.calculator', name: 'Calculator' },
    { bundleId: 'com.apple.Dictionary', name: 'Dictionary' },
    { bundleId: 'com.apple.Notes', name: 'Notes' },
    { bundleId: 'com.apple.Preview', name: 'Preview' },
    { bundleId: 'com.apple.TextEdit', name: 'TextEdit' },
    { bundleId: 'com.apple.iWork.Pages', name: 'Pages' },
    { bundleId: 'com.apple.iWork.Keynote', name: 'Keynote' },
    { bundleId: 'com.apple.iWork.Numbers', name: 'Numbers' },
    { bundleId: 'com.microsoft.Word', name: 'Microsoft Word' },
    { bundleId: 'com.microsoft.Powerpoint', name: 'Microsoft PowerPoint' },
    { bundleId: 'com.microsoft.Excel', name: 'Microsoft Excel' },
    { bundleId: 'com.apple.freeform', name: 'Freeform' },
    { bundleId: 'com.apple.iBooksX', name: 'Books' },
    // Freebuff is allowed to stay in front during a Lesson Lock (and only then).
    { bundleId: 'com.freebuff.app', name: 'Freebuff' }
  ];
  const FREEBUFF_BUNDLE_IDS = ['com.freebuff.app', 'com.freebuff.desktop', 'com.freebuff.mac'];
  const FREEBUFF_NAME = 'Freebuff';
  const DEFAULT_STUDY_IDS = ['com.apple.calculator', 'com.apple.Dictionary', 'com.apple.Notes', 'com.apple.Preview', 'com.apple.TextEdit'];
  const DEFAULT_BLOCKED_IDS = [
    'com.apple.Safari', 'com.google.Chrome', 'org.mozilla.firefox', 'com.microsoft.edgemac', 'com.brave.Browser', 'company.thebrowser.Browser', 'com.operasoftware.Opera',
    'com.hnc.Discord', 'com.tinyspeck.slackmacgap', 'com.apple.MobileSMS', 'net.whatsapp.WhatsApp', 'ru.keepcoder.Telegram', 'org.whispersystems.signal-desktop',
    'com.spotify.client', 'com.apple.Music', 'com.valvesoftware.steam', 'com.roblox.RobloxPlayer', 'com.mojang.minecraftlauncher', 'com.epicgames.EpicGamesLauncher',
    'com.netflix.Netflix', 'com.amazon.primeservices', 'tv.twitch.desktop', 'com.chess.Desktop'
  ];
  const DEFAULT_BLOCKED_SITES = [
    'youtube.com', 'youtu.be', 'tiktok.com', 'instagram.com', 'x.com', 'twitter.com', 'snapchat.com', 'reddit.com',
    'twitch.tv', 'netflix.com', 'discord.com', 'facebook.com', 'roblox.com', 'poki.com', 'friv.com', 'coolmathgames.com', 'chess.com'
  ];
  const PROTECTED_BUNDLE_IDS = [
    'com.apple.finder', 'com.apple.dock', 'com.apple.systemuiserver', 'com.apple.controlcenter', 'com.apple.loginwindow',
    'com.apple.notificationcenterui', 'com.apple.Spotlight', 'com.apple.WindowManager', 'com.apple.SecurityAgent',
    'com.apple.universalaccessAuthWarn', 'com.apple.UserNotificationCenter'
  ];
  const PROTECTED_NAMES = ['Finder', 'Dock', 'SystemUIServer', 'Control Center', 'loginwindow', 'Notification Center', 'Spotlight', 'Window Server'];
  const PRIORITIES = ['low', 'normal', 'high'];
  const STATUS_LABELS = {
    todo: 'To do',
    in_progress: 'In progress',
    submitted: 'Waiting for feedback',
    needs_work: 'Needs another look',
    done: 'Done'
  };

  function nowMs(now) { return Number.isFinite(now) ? now : Date.now(); }
  function uid(prefix) {
    const c = typeof globalThis !== 'undefined' ? globalThis.crypto : null;
    const raw = c && typeof c.randomUUID === 'function' ? c.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36) + Math.random().toString(36).slice(2);
    return (prefix || 'id') + '_' + raw.replace(/-/g, '').slice(0, 16);
  }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function str(v, max) { return String(v == null ? '' : v).replace(/\r\n/g, '\n').trim().slice(0, max || 10000); }
  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function dateKey(ms) {
    const d = new Date(ms);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }
  function startOfDay(ms) { const d = new Date(ms); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function startOfWeek(ms) {
    const d = new Date(ms); d.setHours(0, 0, 0, 0);
    const day = d.getDay(); const diff = (day + 6) % 7; // Monday is the first day
    d.setDate(d.getDate() - diff); return d.getTime();
  }
  function round1(n) { return Math.round(n * 10) / 10; }

  function normalizeSite(input) {
    let s = String(input || '').trim().toLowerCase();
    if (!s) return '';
    s = s.replace(/^[a-z]+:\/\//, '').replace(/^www\./, '');
    s = s.split('/')[0].split('?')[0].split('#')[0].split(':')[0].trim();
    s = s.replace(/\.+$/, '');
    if (!/^[a-z0-9.-]+$/.test(s) || s.indexOf('.') < 0 || s.length > 253) return '';
    return s;
  }
  function siteMatches(host, blocked) {
    const h = String(host || '').toLowerCase().replace(/\.+$/, '');
    if (!h) return false;
    return (blocked || []).some(function (b) {
      const d = String(b || '').toLowerCase().replace(/\.+$/, '');
      return d && (h === d || h.endsWith('.' + d));
    });
  }
  function normalizeUrl(input) {
    let s = String(input || '').trim();
    if (!s || /\s/.test(s)) return '';
    if (!/^[a-z][a-z0-9+.-]*:/i.test(s)) s = 'https://' + s;
    try {
      const u = new URL(s);
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
      if (!u.hostname || /%/.test(u.hostname)) return '';
      return u.toString();
    } catch (e) { return ''; }
  }
  function hostOf(url) {
    try { return new URL(url).hostname.toLowerCase(); } catch (e) { return ''; }
  }
  function appByBundle(id) { return APP_CATALOG.find(function (a) { return a.bundleId === id; }) || null; }
  function isFreebuffApp(app) {
    if (!app) return false;
    const id = String(app.bundleId || app.bundleID || '').toLowerCase();
    const name = String(app.name || app.appName || '').toLowerCase();
    if (FREEBUFF_BUNDLE_IDS.includes(id)) return true;
    if (id.startsWith('com.freebuff.')) return true;
    if (name === 'freebuff' || name.startsWith('freebuff ')) return true;
    return false;
  }

  function normalizeApps(list) {
    const seen = {};
    const out = [];
    (Array.isArray(list) ? list : []).forEach(function (a) {
      if (!a) return;
      const bundleId = str(a.bundleId, 160);
      if (!bundleId || seen[bundleId]) return;
      seen[bundleId] = true;
      const cat = appByBundle(bundleId);
      out.push({ bundleId: bundleId, name: str(a.name || (cat && cat.name) || bundleId, 80) });
    });
    return out;
  }
  function defaultApps(ids) {
    return ids.map(function (id) { const c = appByBundle(id); return { bundleId: id, name: c ? c.name : id }; });
  }
  function normalizeSites(list) {
    const seen = {};
    const out = [];
    (Array.isArray(list) ? list : []).forEach(function (s) {
      const n = normalizeSite(s);
      if (n && !seen[n]) { seen[n] = true; out.push(n); }
    });
    return out;
  }
  function normalizeSteps(steps) {
    const seen = {};
    return (Array.isArray(steps) ? steps : []).map(function (s) {
      const title = str(s && s.title, 160);
      if (!title) return null;
      let id = s.id && !seen[s.id] ? String(s.id) : uid('step');
      seen[id] = true;
      const est = clamp(Math.round(Number(s.estimateMin) || 0), 0, 600);
      return { id: id, title: title, estimateMin: est || 5 };
    }).filter(Boolean).slice(0, 40);
  }
  function normalizeResources(list) {
    return (Array.isArray(list) ? list : []).map(function (r) {
      if (!r) return null;
      const title = str(r.title, 120);
      let url = '';
      if (r.url) {
        url = normalizeUrl(r.url);
        if (!url) return null;
      }
      const fileName = str(r.fileName, 200);
      const fileData = typeof r.fileData === 'string' && r.fileData ? r.fileData : '';
      if (!url && !fileData) return null;
      return {
        id: r.id ? String(r.id) : uid('res'),
        title: title || fileName || hostOf(url) || 'Resource',
        url: url,
        fileName: fileName || null,
        fileType: str(r.fileType, 100) || null,
        fileSize: Number(r.fileSize) || (fileData ? Math.round(fileData.length * 0.75) : 0),
        fileData: fileData || null
      };
    }).filter(Boolean).slice(0, 10);
  }
  function normalizeLearn(learn) {
    const l = learn || {};
    const faded = (Array.isArray(l.faded) ? l.faded : []).map(function (f) {
      if (!f) return null;
      const prompt = str(f.prompt, 1200);
      if (!prompt) return null;
      return { prompt: prompt, hint: str(f.hint, 800) };
    }).filter(Boolean).slice(0, 3);
    return {
      explanation: str(l.explanation, 4000),
      workedExample: str(l.workedExample, 5000),
      practice: str(l.practice, 3000),
      faded: faded
    };
  }
  function cleanAssignment(a) {
    // class content only (student progress is stored separately)
    const steps = normalizeSteps(a.steps);
    const estimateMin = steps.length ? steps.reduce(function (s, x) { return s + x.estimateMin; }, 0) : clamp(Math.round(Number(a.estimateMin) || 25), 1, 600);
    const due = a.dueAt == null || a.dueAt === '' ? null : Number(a.dueAt);
    return {
      id: a.id || uid('task'),
      source: a.source === 'teacher' ? 'teacher' : 'self',
      createdBy: a.createdBy === 'teacher' ? 'teacher' : 'student',
      title: str(a.title, 160) || 'Untitled task',
      subject: str(a.subject, 60),
      instructions: str(a.instructions, 6000),
      dueAt: Number.isFinite(due) ? due : null,
      priority: PRIORITIES.includes(a.priority) ? a.priority : 'normal',
      estimateMin: estimateMin,
      steps: steps,
      resources: normalizeResources(a.resources),
      learn: normalizeLearn(a.learn),
      createdAt: Number(a.createdAt) || Date.now(),
      updatedAt: Number(a.updatedAt) || Date.now()
    };
  }
  function defaultProgress() {
    return { learnDoneAt: null, practiceDoneAt: null, fadedDoneAt: null, personalDoneAt: null, stepsDone: {} };
  }
  function normalizeProgress(p) {
    const src = p || {};
    const stepsDone = {};
    if (src.stepsDone && typeof src.stepsDone === 'object') {
      Object.keys(src.stepsDone).forEach(function (k) { if (Number.isFinite(Number(src.stepsDone[k])) && Number(src.stepsDone[k]) > 0) stepsDone[k] = Number(src.stepsDone[k]); });
    }
    return {
      learnDoneAt: Number.isFinite(Number(src.learnDoneAt)) && src.learnDoneAt ? Number(src.learnDoneAt) : null,
      practiceDoneAt: Number.isFinite(Number(src.practiceDoneAt)) && src.practiceDoneAt ? Number(src.practiceDoneAt) : null,
      fadedDoneAt: Number.isFinite(Number(src.fadedDoneAt)) && src.fadedDoneAt ? Number(src.fadedDoneAt) : null,
      personalDoneAt: Number.isFinite(Number(src.personalDoneAt)) && src.personalDoneAt ? Number(src.personalDoneAt) : null,
      stepsDone: stepsDone
    };
  }
  function defaultCardProgress(cardId, studentName) {
    return {
      cardId: cardId, studentName: studentName, stage: 0, dueAt: null, reviews: 0, lapses: 0,
      lastRating: null, lastReviewedAt: null, mistake: false, mistakeAt: null, mistakeResolvedAt: null,
      confusing: false, confusingAt: null, wrongStreak: 0, reteach: false, reteachAt: null, reteachDoneAt: null,
      createdAt: null, updatedAt: null
    };
  }
  function progressKey(studentName, cardId) { return String(studentName || '') + '::' + String(cardId || ''); }
  function cleanCard(c) {
    return {
      id: c.id || uid('card'),
      assignmentId: String(c.assignmentId),
      front: str(c.front, 600),
      back: str(c.back, 1500),
      reason: str(c.reason, 1200),
      source: c.source === 'student' ? 'student' : 'teacher',
      createdAt: Number(c.createdAt) || Date.now(),
      updatedAt: Number(c.updatedAt) || Date.now()
    };
  }
  function cleanFeedbackHistory(list) {
    return (Array.isArray(list) ? list : []).map(function (h) {
      return { mark: h.mark === 'done' ? 'done' : 'needs_work', feedback: str(h.feedback, 400), nextStep: str(h.nextStep, 240), nextRevisionAt: Number.isFinite(Number(h.nextRevisionAt)) ? Number(h.nextRevisionAt) : null, feedbackAt: Number(h.feedbackAt) || 0 };
    }).filter(function (h) { return h.feedbackAt > 0; }).sort(function (a, b) { return a.feedbackAt - b.feedbackAt; });
  }
  function cleanSubmission(s) {
    const out = {
      id: s.id || uid('sub'),
      assignmentId: String(s.assignmentId),
      studentName: str(s.studentName, 80) || 'Student',
      text: str(s.text, 30000),
      fileName: str(s.fileName, 220) || null,
      fileType: str(s.fileType, 120) || null,
      fileSize: Number(s.fileSize) || (typeof s.fileData === 'string' && s.fileData ? Math.round(s.fileData.length * 0.75) : 0),
      fileData: typeof s.fileData === 'string' && s.fileData ? s.fileData : null,
      recallNote: str(s.recallNote, 2000),
      teachBack: str(s.teachBack, 3000),
      submittedAt: Number(s.submittedAt) || Date.now(),
      updatedAt: Number(s.updatedAt) || Number(s.submittedAt) || Date.now(),
      mark: s.mark === 'done' || s.mark === 'needs_work' ? s.mark : null,
      feedback: str(s.feedback, 400),
      nextStep: str(s.nextStep, 240),
      nextRevisionAt: Number.isFinite(Number(s.nextRevisionAt)) && s.nextRevisionAt ? Number(s.nextRevisionAt) : null,
      feedbackAt: Number.isFinite(Number(s.feedbackAt)) && s.feedbackAt ? Number(s.feedbackAt) : null,
      feedbackHistory: cleanFeedbackHistory(s.feedbackHistory)
    };
    return out;
  }
  function cleanHelp(h) {
    return { id: h.id || uid('help'), assignmentId: String(h.assignmentId || ''), studentName: str(h.studentName, 80), sessionId: h.sessionId || null, text: str(h.text, 500), createdAt: Number(h.createdAt) || Date.now(), resolvedAt: Number.isFinite(Number(h.resolvedAt)) && h.resolvedAt ? Number(h.resolvedAt) : null };
  }
  function cleanSession(s) {
    const attempts = (Array.isArray(s.attempts) ? s.attempts : []).map(function (a) {
      return { at: Number(a.at) || 0, kind: str(a.kind, 30) || 'offTask', appName: str(a.appName, 100), bundleId: str(a.bundleId, 160) || null, host: a.host ? normalizeSite(a.host) : null };
    }).filter(function (a) { return a.at > 0; }).slice(0, 300);
    const appsUsed = {};
    if (s.appsUsed && typeof s.appsUsed === 'object') Object.keys(s.appsUsed).forEach(function (k) { appsUsed[str(k, 80)] = Math.max(0, Number(s.appsUsed[k]) || 0); });
    return {
      id: s.id || uid('session'),
      assignmentId: String(s.assignmentId),
      stepId: s.stepId || null,
      kind: s.kind === 'review' ? 'review' : 'task',
      studentName: str(s.studentName, 80),
      startedAt: Number(s.startedAt) || Date.now(),
      endedAt: Number(s.endedAt) || Date.now(),
      plannedSeconds: Math.max(1, Math.round(Number(s.plannedSeconds) || 60)),
      actualSeconds: Math.max(0, Math.round(Number(s.actualSeconds) || 0)),
      onTaskSeconds: Math.max(0, Math.round(Number(s.onTaskSeconds) || 0)),
      offTaskSeconds: Math.max(0, Math.round(Number(s.offTaskSeconds) || 0)),
      focusMinutes: round1(Math.max(0, Number(s.onTaskSeconds) || 0) / 60),
      leaveCount: Math.max(0, Math.round(Number(s.leaveCount) || 0)),
      attempts: attempts,
      appsUsed: appsUsed,
      score: clamp(Math.round(Number(s.score) || 0), 0, 100),
      endReason: s.endReason === 'early' ? 'early' : 'completed',
      strict: !!s.strict,
      recallNote: str(s.recallNote, 2000),
      teachBack: str(s.teachBack, 3000),
      warmupCardIds: (Array.isArray(s.warmupCardIds) ? s.warmupCardIds : []).map(function (x) { return String(x); }).filter(Boolean).slice(0, 40),
      hadInterruption: !!s.hadInterruption
    };
  }

  function createInitialState(now) {
    const t = nowMs(now);
    return {
      schema: 1,
      meta: { createdAt: t, updatedAt: t, classId: uid('class'), className: '', teacherName: '', studentName: '', onboardingComplete: false, isSample: false },
      security: { codeHash: null, codeSalt: null },
      settings: {
        theme: 'system', strictMode: false, strictWaitSeconds: 60, reviewReminders: true,
        ai: { provider: '', baseUrl: '', model: '', visionModel: '', apiKey: '', groqAi: false, groqApiKey: '', localRead: false, localModel: 'qwen3.5-2b-q4', localContext: 2048, localBackend: 'auto' },
        blockedSites: DEFAULT_BLOCKED_SITES.slice(),
        allowedApps: defaultApps(DEFAULT_STUDY_IDS),
        blockedApps: defaultApps(DEFAULT_BLOCKED_IDS)
      },
      assignments: [], cards: [], cardProgress: {}, submissions: [], sessions: [], reviews: [], helpRequests: [], weeklyChecks: {}, activeSession: null, lessonResume: {},
      customLessons: [], lessonSessions: [], vocabProgress: {},
      planner: { timetable: null, checked: {}, completed: {}, missed: {}, evidence: [] },
      whiteboardAttempts: []
    };
  }

  function migrate(raw, now) {
    const base = createInitialState(now);
    if (!raw || typeof raw !== 'object') return base;
    const state = Object.assign({}, base, raw);
    state.schema = 1;
    state.meta = Object.assign({}, base.meta, raw.meta || {});
    state.security = Object.assign({}, base.security, raw.security || {});
    state.settings = Object.assign({}, base.settings, raw.settings || {});
    const rai = (raw.settings && raw.settings.ai) || {};
    const localAllowedModel = ['qwen3.5-2b-q4', 'qwen3.5-4b-q4', 'llama3.2-3b-q4'];
    const localModel = localAllowedModel.indexOf(String(rai.localModel || '')) >= 0 ? String(rai.localModel) : 'qwen3.5-2b-q4';
    const localContextRaw = Math.round(Number(rai.localContext) || 2048);
    const localContext = localContextRaw < 2048 ? 2048 : (localContextRaw > 4096 ? 4096 : localContextRaw);
    const localBackend = ['auto', 'ollama', 'llama.cpp', 'bundled'].indexOf(String(rai.localBackend || 'auto')) >= 0 ? String(rai.localBackend || 'auto') : 'auto';
    state.settings.ai = {
      provider: String(rai.provider == null ? '' : rai.provider).slice(0, 30),
      baseUrl: String(rai.baseUrl == null ? '' : rai.baseUrl).slice(0, 300),
      model: String(rai.model == null ? '' : rai.model).slice(0, 120),
      visionModel: String(rai.visionModel == null ? '' : rai.visionModel).slice(0, 120),
      apiKey: String(rai.apiKey == null ? '' : rai.apiKey).slice(0, 400),
      groqAi: !!rai.groqAi,
      groqApiKey: String(rai.groqApiKey == null ? '' : rai.groqApiKey).slice(0, 400),
      localRead: !!rai.localRead,
      localModel: localModel,
      localContext: localContext,
      localBackend: localBackend
    };
    state.settings.strictWaitSeconds = clamp(Math.round(Number(state.settings.strictWaitSeconds) || 60), 5, 600);
    state.settings.blockedSites = normalizeSites(state.settings.blockedSites);
    state.settings.allowedApps = normalizeApps(state.settings.allowedApps);
    state.settings.blockedApps = normalizeApps(state.settings.blockedApps);
    state.assignments = (Array.isArray(raw.assignments) ? raw.assignments : []).map(function (a) {
      const clean = cleanAssignment(a);
      clean.studentProgress = normalizeProgress(a.studentProgress);
      return clean;
    });
    state.cards = (Array.isArray(raw.cards) ? raw.cards : []).map(cleanCard);
    state.cardProgress = raw.cardProgress && typeof raw.cardProgress === 'object' ? raw.cardProgress : {};
    state.submissions = (Array.isArray(raw.submissions) ? raw.submissions : []).map(cleanSubmission);
    state.sessions = (Array.isArray(raw.sessions) ? raw.sessions : []).map(cleanSession);
    state.reviews = (Array.isArray(raw.reviews) ? raw.reviews : []).map(function (r) {
      return { id: r.id || uid('rev'), cardId: r.cardId, assignmentId: r.assignmentId, studentName: str(r.studentName, 80), rating: srs.RATINGS.includes(r.rating) ? r.rating : 'good', at: Number(r.at) || 0, previousStage: Number(r.previousStage) || 0, nextStage: Number(r.nextStage) || 0, nextDueAt: Number(r.nextDueAt) || 0 };
    });
    state.helpRequests = (Array.isArray(raw.helpRequests) ? raw.helpRequests : []).map(cleanHelp);
    state.weeklyChecks = raw.weeklyChecks && typeof raw.weeklyChecks === 'object' ? raw.weeklyChecks : {};
    state.activeSession = raw.activeSession && typeof raw.activeSession === 'object' ? raw.activeSession : null;
    state.lessonResume = (raw.lessonResume && typeof raw.lessonResume === 'object' && !Array.isArray(raw.lessonResume)) ? clone(raw.lessonResume) : {};
    state.vocabProgress = (raw.vocabProgress && typeof raw.vocabProgress === 'object' && !Array.isArray(raw.vocabProgress)) ? raw.vocabProgress : {};
    state.customLessons = (Array.isArray(raw.customLessons) ? raw.customLessons : []).map(function (l) {
      try {
        const src = ['teacher', 'pack', 'generated', 'imported'].includes(l && l.source) ? l.source : 'teacher';
        const lesson = Lesson.cleanLesson(l, { source: src });
        lesson.source = src;
        return lesson;
      } catch (e) { return null; }
    }).filter(Boolean);
    state.lessonSessions = (Array.isArray(raw.lessonSessions) ? raw.lessonSessions : []).map(Lesson.cleanHistoryRecord).filter(function (r) { return r.endedAt > 0; });
    const pl = raw.planner && typeof raw.planner === 'object' ? raw.planner : {};
    state.planner = {
      timetable: pl.timetable && typeof pl.timetable === 'object' ? clone(pl.timetable) : null,
      checked: pl.checked && typeof pl.checked === 'object' ? clone(pl.checked) : {},
      completed: pl.completed && typeof pl.completed === 'object' ? clone(pl.completed) : {},
      missed: pl.missed && typeof pl.missed === 'object' ? clone(pl.missed) : {},
      evidence: Planner && Planner.cleanEvidenceList ? Planner.cleanEvidenceList(pl.evidence || []) : []
    };
    state.whiteboardAttempts = (Array.isArray(raw.whiteboardAttempts) ? raw.whiteboardAttempts : []).filter(function (x) { return x && x.id; }).slice(0, 100);
    return state;
  }

  function statusFor(state, a, studentName, now) {
    const progress = a.studentProgress || defaultProgress();
    const sub = state.submissions.find(function (s) { return s.assignmentId === a.id && s.studentName === studentName; });
    const hasSessions = state.sessions.some(function (s) { return s.assignmentId === a.id && s.studentName === studentName; });
    const hasSteps = Object.keys(progress.stepsDone || {}).some(function (k) { return progress.stepsDone[k]; });
    const started = hasSessions || hasSteps || !!progress.learnDoneAt || !!progress.practiceDoneAt;
    if (a.source === 'self') {
      if (progress.personalDoneAt) return 'done';
      return started ? 'in_progress' : 'todo';
    }
    if (sub) {
      if (sub.mark === 'done') return 'done';
      if (sub.mark === 'needs_work') return 'needs_work';
      return 'submitted';
    }
    return started ? 'in_progress' : 'todo';
  }

  function cardWithProgress(state, card, studentName) {
    const p = state.cardProgress[progressKey(studentName, card.id)] || defaultCardProgress(card.id, studentName);
    return Object.assign({}, card, { progress: Object.assign(defaultCardProgress(card.id, studentName), clone(p)) });
  }
  function getCardView(state, card, studentName) {
    const a = state.assignments.find(function (x) { return x.id === card.assignmentId; });
    const learn = a && a.learn ? a.learn : {};
    return Object.assign(cardWithProgress(state, card, studentName), {
      assignmentTitle: a ? a.title : 'Task', assignmentSubject: a ? a.subject : '', assignmentSource: a ? a.source : 'self',
      assignmentWorkedExample: learn.workedExample || '', assignmentExplanation: learn.explanation || ''
    });
  }
  function ensureCardProgress(state, cardId, studentName, now) {
    const key = progressKey(studentName, cardId);
    if (!state.cardProgress[key]) {
      state.cardProgress[key] = Object.assign(defaultCardProgress(cardId, studentName), { createdAt: now, updatedAt: now });
    }
    return state.cardProgress[key];
  }


  function computeMastery(lessonSessions, who, lessonMap) {
    const out = {};
    function ensure(id, r, res) {
      if (!out[id]) {
        const l = lessonMap[id] || {};
        out[id] = {
          lessonId: id, title: l.title || (res && res.topicTitle) || (r && r.title) || id, subject: l.subject || (r && r.subject) || '',
          track: l.track || (r && r.track) || '', topicKey: l.topicKey || (res && res.topic) || id,
          score: 0, attempts: 0, correct: 0, total: 0, recoveries: 0, reteaches: 0, mockAttempts: 0, mockLost: 0, mockTotal: 0,
          weakFromMock: false, updatedAt: 0, sources: { lesson: false, mock: false }, samples: [], lessonsDone: 0
        };
      }
      return out[id];
    }
    (Array.isArray(lessonSessions) ? lessonSessions : []).forEach(function (r) {
      if (!r || r.studentName !== who) return;
      if (r.kind === 'mock' && r.mock) {
        (r.mock.results || []).forEach(function (res) {
          if (!res.lessonId) return;
          const e = ensure(res.lessonId, r, res);
          const total = Math.max(1, Number(res.total) || 1);
          const pct = Math.max(0, Math.min(100, (Number(res.awarded) || 0) / total * 100));
          e.mockAttempts += 1; e.mockTotal += total; e.mockLost += Math.max(0, total - (Number(res.awarded) || 0));
          e.correct += res.correct ? 1 : 0; e.total += 1;
          e.samples.push(pct);
          if (pct < 60) e.weakFromMock = true;
          e.sources.mock = true; e.updatedAt = Math.max(e.updatedAt, r.endedAt || 0);
        });
        return;
      }
      if (!r.lessonId) return;
      const e = ensure(r.lessonId, r, null);
      const totalQ = Math.max(1, Number(r.totalQuestions) || 1);
      const pct = Math.max(0, Math.min(100, (Number(r.firstTryCorrect) || 0) / totalQ * 100));
      const recoveryBonus = Math.min(15, (Number(r.recoveredCount) || 0) * 5);
      e.samples.push(Math.min(100, pct + recoveryBonus));
      e.attempts += 1; e.lessonsDone += r.completed ? 1 : 0;
      e.correct += Number(r.firstTryCorrect) || 0; e.total += totalQ;
      e.recoveries += Number(r.recoveredCount) || 0; e.reteaches += Number(r.reteachCount) || 0;
      e.sources.lesson = true; e.updatedAt = Math.max(e.updatedAt, r.endedAt || 0);
    });
    Object.keys(out).forEach(function (id) {
      const e = out[id];
      const avg = e.samples.length ? e.samples.reduce(function (a, b) { return a + b; }, 0) / e.samples.length : 0;
      e.score = Math.round(avg);
      const ready = e.score >= 75 && !e.weakFromMock;
      e.status = ready ? 'ready' : 'review';
      e.label = ready ? 'You are ready for this' : 'Review this first';
      e.shortLabel = ready ? 'Ready' : 'Review first';
      e.accuracy = e.total ? Math.round(100 * e.correct / e.total) : 0;
      e.mockPercent = e.mockTotal ? Math.round(1000 * (e.mockTotal - e.mockLost) / e.mockTotal) / 10 : null;
      delete e.samples;
    });
    return out;
  }
  function computeDailyPlan(state, who, t, lessons, mastery, dueCards) {
    const todayStart = startOfDay(t), todayEnd = todayStart + DAY;
    let focusSeconds = 0, lessonSeconds = 0;
    (state.sessions || []).forEach(function (s) { if (s.studentName === who && s.endedAt >= todayStart && s.endedAt < todayEnd) focusSeconds += Number(s.onTaskSeconds) || 0; });
    (state.lessonSessions || []).forEach(function (r) { if (r.studentName === who && r.endedAt >= todayStart && r.endedAt < todayEnd) lessonSeconds += Number(r.seconds) || 0; });
    const spentMinutes = Math.round((focusSeconds + lessonSeconds) / 60);
    const budgetMinutes = clamp(45 - spentMinutes, 10, 45);
    const completed = {};
    (state.lessonSessions || []).forEach(function (r) { if (r.studentName === who && r.completed && r.kind !== 'mock' && r.lessonId) completed[r.lessonId] = true; });
    const list = (lessons || []).filter(function (l) { return l.source === 'builtin'; });
    // Review first: weakest lesson from past lessons or mock papers.
    let reviewLesson = null, reviewMastery = null;
    Object.keys(mastery || {}).map(function (id) { return { m: mastery[id], l: list.find(function (x) { return x.id === id; }) || null }; }).filter(function (x) { return x.l && x.m.status !== 'ready'; }).sort(function (a, b) { return a.m.score - b.m.score || b.m.updatedAt - a.m.updatedAt; }).forEach(function (x) { if (!reviewLesson) { reviewLesson = x.l; reviewMastery = x.m; } });
    if (!reviewLesson) {
      const recent = (state.lessonSessions || []).filter(function (r) { return r.studentName === who && r.completed && r.kind !== 'mock' && r.lessonId; }).sort(function (a, b) { return b.endedAt - a.endedAt; })[0];
      if (recent) reviewLesson = list.find(function (x) { return x.id === recent.lessonId; }) || null;
    }
    // New teach: next uncompleted lesson in bank order. If it was tried and is weak, review it first and teach the next fresh one.
    let teachLesson = null;
    for (let i = 0; i < list.length; i++) {
      const l = list[i];
      if (completed[l.id]) continue;
      const m = mastery[l.id];
      if (m && m.status !== 'ready') continue;
      if (!teachLesson) { teachLesson = l; break; }
    }
    if (!teachLesson) teachLesson = list.find(function (l) { return !completed[l.id]; }) || list[0] || null;
    // Practice: nearest mock paper or a completed lesson to practise again.
    let practicePaper = null, practiceTrack = '';
    if (MockPapers) {
      ['imo', 'icho', 'bio'].forEach(function (tr) {
        const near = MockPapers.nearestPaper(tr, t);
        if (near && (!practicePaper || near.date < practicePaper.date)) { practicePaper = near; practiceTrack = tr; }
      });
    }
    const items = [];
    if (teachLesson) {
      const m = mastery[teachLesson.id];
      const mins = Math.max(6, Math.min(18, Math.round(budgetMinutes * 0.45)));
      items.push({ kind: 'teach', label: 'New teach', title: teachLesson.title, lessonId: teachLesson.id, action: 'startLessonById', minutes: mins, readiness: m ? m.label : (completed[teachLesson.id] ? 'Review this first' : 'You are ready for this'), reason: m && m.status === 'ready' ? 'You are ready for this: your mastery is ' + m.score + '%.' : 'A fresh lesson picked for you today.' });
    }
    if (budgetMinutes >= 12 && reviewLesson) {
      const mins = Math.max(4, Math.min(10, Math.round(budgetMinutes * 0.25)));
      items.push({ kind: 'review', label: 'Review', title: reviewLesson.title, lessonId: reviewLesson.id, action: 'startLessonById', minutes: mins, readiness: reviewMastery ? reviewMastery.label : 'Review this first', reason: reviewMastery ? (reviewMastery.weakFromMock ? 'Weak topic from a mock paper. Review this first.' : 'Past answers show ' + reviewMastery.score + '% mastery. Review this first.') : 'A quick review of a recent lesson keeps it fresh.' });
    } else if (budgetMinutes >= 12 && dueCards && dueCards.length) {
      items.push({ kind: 'review', label: 'Review', title: dueCards.length + (dueCards.length === 1 ? ' flashcard ready' : ' flashcards ready'), action: 'startReview', mode: 'due', minutes: 5, readiness: 'Review this first', reason: 'Short active-recall cards are due.' });
    }
    if (budgetMinutes >= 18) {
      const practiceMins = Math.max(5, Math.min(20, budgetMinutes - items.reduce(function (s, it) { return s + it.minutes; }, 0)));
      if (practicePaper) {
        items.push({ kind: 'practice', label: 'Practice', title: 'Mock paper: ' + practicePaper.paper.paperCode + ' — ' + practicePaper.paper.title, paperId: practicePaper.paper.id, track: practiceTrack, action: 'startMockPaper', minutes: practiceMins, readiness: 'Practice what you know', reason: 'Nearest ' + practiceTrack.toUpperCase() + ' mock paper (' + (practicePaper.daysUntil === 0 ? 'today' : practicePaper.daysUntil === 1 ? 'tomorrow' : 'in ' + practicePaper.daysUntil + ' days') + ').' });
      } else if (teachLesson) {
        items.push({ kind: 'practice', label: 'Practice', title: 'Practice questions: ' + teachLesson.title, lessonId: teachLesson.id, action: 'startLessonById', minutes: practiceMins, readiness: 'Practice what you know', reason: 'Try one more round with less help.' });
      }
    }
    return { spentMinutes: spentMinutes, budgetMinutes: budgetMinutes, items: items.slice(0, 3) };
  }

  class OnTaskEngine {
    constructor(state, now) {
      this.state = state ? migrate(state, now) : createInitialState(now);
    }
    touch(now) { this.state.meta.updatedAt = nowMs(now); }
    studentName() { return this.state.meta.studentName || 'Student'; }
    getAssignment(id) {
      const a = this.state.assignments.find(function (x) { return x.id === id; });
      if (!a) throw new Error('That task was not found. It may have been removed.');
      return a;
    }
    getCard(id) {
      const c = this.state.cards.find(function (x) { return x.id === id; });
      if (!c) throw new Error('That card was not found.');
      return c;
    }
    getSubmissionFor(assignmentId, studentName) {
      return this.state.submissions.find(function (s) { return s.assignmentId === assignmentId && s.studentName === studentName; }) || null;
    }
    completeSetup(profile, now) {
      const t = nowMs(now);
      const p = profile || {};
      this.state.meta.studentName = str(p.studentName, 60) || 'Student';
      this.state.meta.className = str(p.className, 80) || 'My class';
      this.state.meta.teacherName = str(p.teacherName, 60);
      this.state.meta.onboardingComplete = true;
      this.touch(t);
      return this.state.meta;
    }
    updatePreferences(patch, now) {
      const t = nowMs(now);
      const p = patch || {};
      if (p.theme === 'light' || p.theme === 'dark' || p.theme === 'system') this.state.settings.theme = p.theme;
      if (typeof p.reviewReminders === 'boolean') this.state.settings.reviewReminders = p.reviewReminders;
      if (p.ai && typeof p.ai === 'object') {
        const cur = this.state.settings.ai || { provider: '', baseUrl: '', model: '', visionModel: '', apiKey: '', groqAi: false, groqApiKey: '', localRead: false, localModel: 'qwen3.5-2b-q4', localContext: 2048, localBackend: 'auto' };
        const next = Object.assign({}, cur);
        if (p.ai.provider !== undefined) next.provider = String(p.ai.provider == null ? '' : p.ai.provider).trim().slice(0, 30);
        if (p.ai.baseUrl !== undefined) next.baseUrl = String(p.ai.baseUrl == null ? '' : p.ai.baseUrl).trim().slice(0, 300);
        if (p.ai.model !== undefined) next.model = String(p.ai.model == null ? '' : p.ai.model).trim().slice(0, 120);
        if (p.ai.visionModel !== undefined) next.visionModel = String(p.ai.visionModel == null ? '' : p.ai.visionModel).trim().slice(0, 120);
        if (p.ai.clearKey) next.apiKey = '';
        else if (p.ai.apiKey) next.apiKey = String(p.ai.apiKey).trim().slice(0, 400);
        if (p.ai.groqAi !== undefined) next.groqAi = !!p.ai.groqAi;
        if (p.ai.clearGroqKey) next.groqApiKey = '';
        else if (p.ai.groqApiKey) next.groqApiKey = String(p.ai.groqApiKey).trim().slice(0, 400);
        if (p.ai.localRead !== undefined) next.localRead = !!p.ai.localRead;
        if (p.ai.localModel !== undefined) {
          const allowedLocal = ['qwen3.5-2b-q4', 'qwen3.5-4b-q4', 'llama3.2-3b-q4'];
          next.localModel = allowedLocal.indexOf(String(p.ai.localModel)) >= 0 ? String(p.ai.localModel) : 'qwen3.5-2b-q4';
        }
        if (p.ai.localContext !== undefined) {
          const n = Math.round(Number(p.ai.localContext) || 2048);
          next.localContext = n < 2048 ? 2048 : (n > 4096 ? 4096 : n);
        }
        if (p.ai.localBackend !== undefined) {
          next.localBackend = ['auto', 'ollama', 'llama.cpp', 'bundled'].indexOf(String(p.ai.localBackend)) >= 0 ? String(p.ai.localBackend) : 'auto';
        }
        this.state.settings.ai = next;
      }
      this.touch(t);
      return this.state.settings;
    }
    applyRestrictions(input, now) {
      const t = nowMs(now);
      const x = input || {};
      if (Array.isArray(x.allowedApps)) this.state.settings.allowedApps = normalizeApps(x.allowedApps);
      if (Array.isArray(x.blockedApps)) this.state.settings.blockedApps = normalizeApps(x.blockedApps);
      if (Array.isArray(x.blockedSites)) this.state.settings.blockedSites = normalizeSites(x.blockedSites);
      if (typeof x.strictMode === 'boolean') this.state.settings.strictMode = x.strictMode;
      if (Number.isFinite(Number(x.strictWaitSeconds))) this.state.settings.strictWaitSeconds = clamp(Math.round(Number(x.strictWaitSeconds)), 5, 600);
      this.touch(t);
      return this.state.settings;
    }
    addBlockedSite(site, now) {
      const n = normalizeSite(site);
      if (!n) throw new Error('That does not look like a website. Try youtube.com.');
      if (!this.state.settings.blockedSites.includes(n)) this.state.settings.blockedSites.push(n);
      this.touch(now);
      return this.state.settings.blockedSites;
    }
    saveAssignment(input, actor, now) {
      const t = nowMs(now);
      const x = input || {};
      if (x.id) {
        const old = this.state.assignments.find(function (a) { return a.id === x.id; });
        if (old) {
        if (actor === 'teacher') {
          const clean = cleanAssignment(Object.assign({}, old, x, { id: old.id, source: old.source, createdBy: old.createdBy, createdAt: old.createdAt, updatedAt: t }));
          clean.studentProgress = old.studentProgress || defaultProgress();
          this.state.assignments[this.state.assignments.indexOf(old)] = clean;
        } else {
          // A student can edit their own tasks, and the learning notes and steps of class tasks.
          if (old.source === 'self') {
            const clean = cleanAssignment(Object.assign({}, old, x, { id: old.id, source: 'self', createdBy: 'student', createdAt: old.createdAt, updatedAt: t }));
            clean.studentProgress = old.studentProgress || defaultProgress();
            this.state.assignments[this.state.assignments.indexOf(old)] = clean;
          } else {
            const steps = x.steps !== undefined ? normalizeSteps(x.steps) : old.steps;
            const estimate = steps.length ? steps.reduce(function (s, z) { return s + z.estimateMin; }, 0) : old.estimateMin;
            old.steps = steps;
            old.estimateMin = estimate;
            if (x.learn !== undefined) old.learn = normalizeLearn(x.learn);
            old.updatedAt = t;
          }
        }
        this.touch(t);
        return this.getAssignment(x.id);
        }
      }
      const source = actor === 'teacher' ? 'teacher' : 'self';
      const base = cleanAssignment(Object.assign({}, x, { source: source, createdBy: actor === 'teacher' ? 'teacher' : 'student', createdAt: t, updatedAt: t }));
      if (!str(x.title, 160)) throw new Error('Add a title first.');
      base.studentProgress = defaultProgress();
      this.state.assignments.push(base);
      this.touch(t);
      return base;
    }
    setStepDone(assignmentId, stepId, done, now) {
      const t = nowMs(now);
      const a = this.getAssignment(assignmentId);
      if (!a.steps.some(function (s) { return s.id === stepId; })) throw new Error('That step was not found.');
      a.studentProgress = normalizeProgress(a.studentProgress);
      if (done) a.studentProgress.stepsDone[stepId] = t; else delete a.studentProgress.stepsDone[stepId];
      this.touch(t);
      return a;
    }
    setLearnDone(assignmentId, phase, done, now) {
      const t = nowMs(now);
      const a = this.getAssignment(assignmentId);
      a.studentProgress = normalizeProgress(a.studentProgress);
      if (phase === 'learn') a.studentProgress.learnDoneAt = done ? t : null;
      else if (phase === 'practice') a.studentProgress.practiceDoneAt = done ? t : null;
      else if (phase === 'faded') a.studentProgress.fadedDoneAt = done ? t : null;
      else throw new Error('Unknown learning step.');
      this.touch(t);
      return a;
    }
    setSelfTaskDone(assignmentId, done, now) {
      const t = nowMs(now);
      const a = this.getAssignment(assignmentId);
      if (a.source !== 'self') throw new Error('Only your own tasks can be marked done here.');
      a.studentProgress = normalizeProgress(a.studentProgress);
      a.studentProgress.personalDoneAt = done ? t : null;
      this.touch(t);
      return a;
    }
    deleteAssignment(assignmentId, actor, now) {
      const t = nowMs(now);
      const a = this.getAssignment(assignmentId);
      if (actor === 'teacher') {
        if (a.source !== 'teacher') throw new Error('Only class assignments can be removed here.');
      } else if (a.source !== 'self') {
        throw new Error('Only your own tasks can be deleted. Ask your teacher to remove classwork.');
      }
      const cardIds = {};
      this.state.cards.forEach(function (c) { if (c.assignmentId === assignmentId) cardIds[c.id] = true; });
      this.state.assignments = this.state.assignments.filter(function (x) { return x.id !== assignmentId; });
      this.state.cards = this.state.cards.filter(function (c) { return c.assignmentId !== assignmentId; });
      Object.keys(this.state.cardProgress).forEach(function (k) {
        const p = this.state.cardProgress[k];
        if (p && cardIds[p.cardId]) delete this.state.cardProgress[k];
      }, this);
      this.state.submissions = this.state.submissions.filter(function (x) { return x.assignmentId !== assignmentId; });
      this.state.sessions = this.state.sessions.filter(function (x) { return x.assignmentId !== assignmentId; });
      this.state.helpRequests = this.state.helpRequests.filter(function (x) { return x.assignmentId !== assignmentId; });
      this.state.reviews = this.state.reviews.filter(function (x) { return x.assignmentId !== assignmentId; });
      this.touch(t);
      return { id: assignmentId };
    }
    saveWeeklyCheck(weekStart, note, now) {
      const t = nowMs(now);
      const key = dateKey(Number(weekStart) || startOfWeek(t));
      this.state.weeklyChecks = this.state.weeklyChecks || {};
      this.state.weeklyChecks[key] = { weekStart: Number(weekStart) || startOfWeek(t), note: str(note, 600), savedAt: t };
      this.touch(t);
      return this.state.weeklyChecks[key];
    }
    addCard(input, source, now) {
      const t = nowMs(now);
      const x = input || {};
      const a = this.getAssignment(x.assignmentId);
      const front = str(x.front, 600), back = str(x.back, 1500), reason = str(x.reason, 1200);
      if (!front) throw new Error('Add a question for the front of the card.');
      if (!back) throw new Error('Add the answer for the back of the card.');
      const card = cleanCard({ id: x.id, assignmentId: a.id, front: front, back: back, reason: reason, source: source === 'teacher' ? 'teacher' : 'student', createdAt: t, updatedAt: t });
      if (x.id) {
        const old = this.state.cards.find(function (c) { return c.id === x.id; });
        if (old) {
          old.front = front; old.back = back; old.reason = reason; old.updatedAt = t;
          this.touch(t);
          return old;
        }
      }
      this.state.cards.push(card);
      this.touch(t);
      return card;
    }
    updateCard(cardId, patch, now) {
      const t = nowMs(now);
      const card = this.getCard(cardId);
      const front = patch && patch.front !== undefined ? str(patch.front, 600) : card.front;
      const back = patch && patch.back !== undefined ? str(patch.back, 1500) : card.back;
      const reason = patch && patch.reason !== undefined ? str(patch.reason, 1200) : (card.reason || '');
      if (!front) throw new Error('Add a question for the front of the card.');
      if (!back) throw new Error('Add the answer for the back of the card.');
      card.front = front; card.back = back; card.reason = reason; card.updatedAt = t;
      this.touch(t);
      return card;
    }
    deleteCard(cardId, now) {
      const t = nowMs(now);
      const card = this.getCard(cardId);
      this.state.cards = this.state.cards.filter(function (c) { return c.id !== cardId; });
      Object.keys(this.state.cardProgress).forEach(function (k) { if (k.endsWith('::' + cardId)) delete this.state.cardProgress[k]; }, this);
      this.touch(t);
      return card;
    }
    reviewCard(cardId, rating, now, studentName) {
      const t = nowMs(now);
      if (!srs.RATINGS.includes(rating)) throw new Error('Unknown rating: ' + rating);
      const card = this.getCard(cardId);
      const who = studentName || this.studentName();
      const p = ensureCardProgress(this.state, cardId, who, t);
      const previousStage = p.stage || 0;
      const next = srs.schedule(p, rating, t);
      p.stage = next.stage;
      p.dueAt = next.dueAt;
      p.reviews = (p.reviews || 0) + 1;
      p.lastRating = rating;
      p.lastReviewedAt = t;
      p.updatedAt = t;
      if (rating === 'again') {
        p.lapses = (p.lapses || 0) + 1;
        p.mistake = true;
        p.mistakeAt = t;
        p.mistakeResolvedAt = null;
        p.wrongStreak = (p.wrongStreak || 0) + 1;
        if (p.wrongStreak >= 3) {
          if (!p.reteach) { p.reteach = true; p.reteachAt = t; }
          p.reteachDoneAt = null;
        }
      } else {
        p.wrongStreak = 0;
        if (p.mistake) { p.mistake = false; p.mistakeResolvedAt = t; }
      }
      this.state.cardProgress[progressKey(who, cardId)] = p;
      const review = { id: uid('rev'), cardId: cardId, assignmentId: card.assignmentId, studentName: who, rating: rating, at: t, previousStage: previousStage, nextStage: next.stage, nextDueAt: next.dueAt };
      this.state.reviews.push(review);
      this.touch(t);
      return { card: getCardView(this.state, card, who), review: review, progress: p };
    }
    resolveMistake(cardId, fixed, now, studentName) {
      const t = nowMs(now);
      const card = this.getCard(cardId);
      const who = studentName || this.studentName();
      const p = ensureCardProgress(this.state, cardId, who, t);
      p.mistake = !fixed; p.mistakeAt = p.mistake ? t : p.mistakeAt; p.mistakeResolvedAt = fixed ? t : null; p.updatedAt = t;
      this.touch(t);
      return card;
    }
    setCardConfusing(cardId, confusing, now, studentName) {
      const t = nowMs(now);
      const card = this.getCard(cardId);
      const who = studentName || this.studentName();
      const p = ensureCardProgress(this.state, cardId, who, t);
      p.confusing = !!confusing; p.confusingAt = p.confusing ? t : null; p.updatedAt = t;
      this.touch(t);
      return card;
    }
    resolveReteach(cardId, done, now, studentName) {
      const t = nowMs(now);
      const card = this.getCard(cardId);
      const who = studentName || this.studentName();
      const p = ensureCardProgress(this.state, cardId, who, t);
      p.reteach = !done; p.reteachAt = done ? null : (p.reteachAt || t); p.reteachDoneAt = done ? t : null;
      if (done) p.wrongStreak = 0;
      p.updatedAt = t;
      this.touch(t);
      return card;
    }
    submitWork(input, now) {
      const t = nowMs(now);
      const x = input || {};
      const a = this.getAssignment(x.assignmentId);
      if (a.source !== 'teacher') throw new Error('Only class assignments are submitted here. Mark your own tasks done.');
      const who = this.studentName();
      const text = str(x.text, 30000);
      const fileName = str(x.fileName, 220) || null;
      const fileData = typeof x.fileData === 'string' && x.fileData ? x.fileData : null;
      if (!text && !fileData) throw new Error('Add an answer or a file first.');
      if (fileData && !fileName) throw new Error('The file needs a name.');
      const latest = this.latestSession(a.id, who);
      const existing = this.getSubmissionFor(a.id, who);
      const history = existing ? cleanFeedbackHistory(existing.feedbackHistory) : [];
      if (existing && existing.mark && existing.feedbackAt) {
        const entry = { mark: existing.mark, feedback: existing.feedback, nextStep: existing.nextStep, nextRevisionAt: existing.nextRevisionAt, feedbackAt: existing.feedbackAt };
        if (!history.some(function (h) { return h.feedbackAt === entry.feedbackAt; })) history.push(entry);
      }
      const data = {
        id: existing ? existing.id : uid('sub'), assignmentId: a.id, studentName: who, text: text,
        fileName: fileName, fileType: str(x.fileType, 120) || null, fileSize: Number(x.fileSize) || 0, fileData: fileData,
        recallNote: latest ? latest.recallNote : '', teachBack: latest ? latest.teachBack : '',
        submittedAt: existing ? existing.submittedAt : t, updatedAt: t,
        mark: null, feedback: '', nextStep: '', nextRevisionAt: null, feedbackAt: null, feedbackHistory: history
      };
      if (existing) this.state.submissions[this.state.submissions.indexOf(existing)] = cleanSubmission(data);
      else this.state.submissions.push(cleanSubmission(data));
      this.touch(t);
      return this.getSubmissionFor(a.id, who);
    }
    markSubmission(input, now) {
      const t = nowMs(now);
      const x = input || {};
      const who = str(x.studentName, 80);
      let sub = x.submissionId ? this.state.submissions.find(function (s) { return s.id === x.submissionId; }) : null;
      if (!sub && x.assignmentId && who) sub = this.getSubmissionFor(x.assignmentId, who);
      if (!sub) throw new Error('There is no submission to mark yet.');
      const mark = x.mark === 'done' ? 'done' : x.mark === 'needs_work' ? 'needs_work' : null;
      if (!mark) throw new Error('Choose Done or Needs another look.');
      const feedback = str(x.feedback, 400);
      const nextStep = str(x.nextStep, 240);
      if (!feedback) throw new Error('Add one short line of feedback.');
      if (!nextStep) throw new Error('Add one next step.');
      let nextRevisionAt = x.nextRevisionAt === null || x.nextRevisionAt === '' || x.nextRevisionAt === undefined ? null : Number(x.nextRevisionAt);
      if (!Number.isFinite(nextRevisionAt) || !nextRevisionAt) nextRevisionAt = t + (mark === 'done' ? 3 : 1) * DAY;
      if (sub.mark && sub.feedbackAt) {
        const hist = cleanFeedbackHistory(sub.feedbackHistory);
        if (!hist.some(function (h) { return h.feedbackAt === sub.feedbackAt; })) {
          hist.push({ mark: sub.mark, feedback: sub.feedback, nextStep: sub.nextStep, nextRevisionAt: sub.nextRevisionAt, feedbackAt: sub.feedbackAt });
        }
        sub.feedbackHistory = hist;
      }
      sub.mark = mark; sub.feedback = feedback; sub.nextStep = nextStep; sub.nextRevisionAt = nextRevisionAt; sub.feedbackAt = t; sub.updatedAt = t;
      this.state.helpRequests.forEach(function (h) {
        if (h.assignmentId === sub.assignmentId && h.studentName === sub.studentName && !h.resolvedAt) h.resolvedAt = t;
      });
      this.touch(t);
      return sub;
    }
    addHelpRequest(input, now) {
      const t = nowMs(now);
      const x = input || {};
      const a = this.getAssignment(x.assignmentId || (this.state.activeSession && this.state.activeSession.assignmentId));
      const text = str(x.text, 500);
      if (!text) throw new Error('Write one line about what you need help with.');
      const h = cleanHelp({ assignmentId: a.id, studentName: this.studentName(), sessionId: this.state.activeSession ? this.state.activeSession.id : null, text: text, createdAt: t, resolvedAt: null });
      this.state.helpRequests.push(h);
      this.touch(t);
      return h;
    }
    resolveHelp(id, now) {
      const t = nowMs(now);
      const h = this.state.helpRequests.find(function (x) { return x.id === id; });
      if (!h) throw new Error('That help note was not found.');
      h.resolvedAt = t;
      this.touch(t);
      return h;
    }
    latestSession(assignmentId, studentName) {
      return this.state.sessions.filter(function (s) { return s.assignmentId === assignmentId && s.studentName === studentName; }).sort(function (a, b) { return b.endedAt - a.endedAt; })[0] || null;
    }

    // ----- Focus session -----
    startSession(input, now) {
      const t = nowMs(now);
      if (this.state.activeSession) throw new Error('A focus session is already running.');
      const x = input || {};
      const a = this.getAssignment(x.assignmentId);
      const plannedMin = Math.round(Number(x.plannedMin) || 25);
      if (plannedMin < 1 || plannedMin > 180) throw new Error('Choose a length from 1 to 180 minutes.');
      let stepId = x.stepId || null;
      if (stepId && !a.steps.some(function (s) { return s.id === stepId; })) stepId = null;
      const active = {
        id: uid('focus'), assignmentId: a.id, stepId: stepId, kind: x.kind === 'review' ? 'review' : 'task',
        studentName: this.studentName(), plannedMin: plannedMin, plannedSeconds: plannedMin * 60,
        startedAt: t, lastTickAt: t, plannedEndsAt: t + plannedMin * 60000,
        onTaskSeconds: 0, offTaskSeconds: 0, leaveCount: 0, attempts: [], appsUsed: {},
        lastFrontOnTask: true, timeReached: false, authorizedForRecall: false, authorizedReason: null,
        strict: !!x.strict, strictUntil: null, pendingReason: null, interrupted: false, recallAuthorizedAt: null,
        warmupCardIds: (Array.isArray(x.warmupCardIds) ? x.warmupCardIds : []).filter(function (id) { return this.state.cards.some(function (c) { return c.id === id; }); }, this).slice(0, 40),
        helpNoteCount: this.state.helpRequests.length
      };
      this.state.activeSession = active;
      this.touch(t);
      return active;
    }
    _tick(now, front) {
      const active = this.state.activeSession;
      if (!active) return { newEpisode: false, timeReached: false };
      const t = nowMs(now);
      if (active.authorizedForRecall) return { newEpisode: false, timeReached: true };
      const f = front || { onTask: true, appName: 'OnTask' };
      if (active.mode === 'lesson') {
        // A lesson has no timer that unlocks it. It stays locked until the lesson is finished or the code is entered.
        const deltaSec = Math.max(0, t - active.lastTickAt) / 1000;
        const res = { newEpisode: false, timeReached: false };
        if (f.onTask) {
          active.onTaskSeconds += deltaSec;
          const appName = f.appName || 'OnTask';
          if (appName !== 'OnTask' && appName !== 'OnTask session') active.appsUsed[appName] = (active.appsUsed[appName] || 0) + deltaSec;
          active.lastFrontOnTask = true;
        } else {
          active.offTaskSeconds += deltaSec;
          if (active.lastFrontOnTask) {
            active.lastFrontOnTask = false;
            active.leaveCount += 1;
            const attempt = { at: t, kind: f.kind || 'offTask', appName: f.appName || 'Another app', bundleId: f.bundleId || null };
            active.attempts.push(attempt);
            res.newEpisode = true;
            res.attempt = attempt;
          }
        }
        active.lastTickAt = t;
        if (active.onTaskSeconds > 6 * 3600) active.onTaskSeconds = 6 * 3600;
        return res;
      }
      let result = { newEpisode: false, timeReached: active.timeReached };
      if (active.timeReached) return result;
      const endLimit = Math.min(t, active.plannedEndsAt);
      const deltaMs = Math.max(0, endLimit - active.lastTickAt);
      const deltaSec = deltaMs / 1000;
      if (f.onTask) {
        active.onTaskSeconds += deltaSec;
        const appName = f.appName || 'OnTask';
        if (appName !== 'OnTask' && appName !== 'OnTask session') active.appsUsed[appName] = (active.appsUsed[appName] || 0) + deltaSec;
        active.lastFrontOnTask = true;
      } else {
        active.offTaskSeconds += deltaSec;
        if (active.lastFrontOnTask) {
          active.lastFrontOnTask = false;
          active.leaveCount += 1;
          const attempt = { at: t, kind: f.kind || 'offTask', appName: f.appName || 'Another app', bundleId: f.bundleId || null };
          active.attempts.push(attempt);
          result.newEpisode = true;
          result.attempt = attempt;
        }
      }
      active.lastTickAt = t;
      if (active.onTaskSeconds > active.plannedSeconds) active.onTaskSeconds = active.plannedSeconds;
      if (t >= active.plannedEndsAt) { active.timeReached = true; active.onTaskSeconds = Math.min(active.onTaskSeconds, active.plannedSeconds); }
      result.timeReached = active.timeReached;
      return result;
    }
    tickSession(now, front) {
      if (!this.state.activeSession) throw new Error('No focus session is running.');
      return this._tick(now, front);
    }
    resumeActiveSession(now) {
      const active = this.state.activeSession;
      if (!active) return null;
      const t = nowMs(now);
      const gap = t - (active.lastTickAt || active.startedAt);
      if (gap > 2000 && !active.authorizedForRecall) {
        active.interrupted = true;
        active.pendingReason = null;
        active.strictUntil = null;
        this._tick(t, { onTask: false, appName: 'OnTask was not running', bundleId: null, kind: 'interrupted' });
        if (active.timeReached && active.mode !== 'lesson') { active.pendingReason = 'completed'; }
      } else if (gap > 2000 && active.authorizedForRecall) {
        active.lastTickAt = t;
      }
      return active;
    }
    recordBlockedSite(host, now) {
      const t = nowMs(now);
      const active = this.state.activeSession;
      const cleanHost = normalizeSite(host);
      if (!active || !cleanHost) return null;
      const recent = active.attempts.some(function (a) { return a.kind === 'site' && a.host === cleanHost && t - a.at < 10000; });
      if (recent) return null;
      const attempt = { at: t, kind: 'site', appName: cleanHost, host: cleanHost, bundleId: null };
      active.attempts.push(attempt);
      return attempt;
    }
    beginEarlyExit(now) {
      const t = nowMs(now);
      const active = this.state.activeSession;
      if (!active || active.authorizedForRecall) throw new Error('There is no running session to end.');
      active.pendingReason = active.timeReached ? 'completed' : 'early';
      if (active.strict && !active.timeReached) {
        active.strictUntil = t + this.state.settings.strictWaitSeconds * 1000;
        return { strict: true, strictUntil: active.strictUntil, pendingReason: active.pendingReason };
      }
      active.strictUntil = null;
      return { strict: false, strictUntil: null, pendingReason: active.pendingReason };
    }
    cancelEarlyExit() {
      const active = this.state.activeSession;
      if (!active) return null;
      active.strictUntil = null; active.pendingReason = null;
      return active;
    }
    authorizeRecall(now, reason) {
      const t = nowMs(now);
      const active = this.state.activeSession;
      if (!active) throw new Error('No focus session is running.');
      // pick up the final part of the session before the clock freezes
      if (!active.authorizedForRecall && !active.timeReached) this._tick(t, { onTask: true, appName: 'OnTask' });
      const r = reason || (active.timeReached ? 'completed' : 'early');
      active.authorizedForRecall = true;
      active.authorizedReason = r === 'early' ? 'early' : 'completed';
      active.recallAuthorizedAt = t;
      active.lastTickAt = t;
      active.strictUntil = null;
      if (active.authorizedReason === 'completed') active.timeReached = true;
      return active;
    }
    finishSession(input, now) {
      const t = nowMs(now);
      const active = this.state.activeSession;
      if (!active) throw new Error('No focus session is running.');
      if (!active.authorizedForRecall) throw new Error('Finish the focus time or enter the unlock code first.');
      const x = input || {};
      const recallNote = str(x.recallNote, 2000);
      const teachBack = str(x.teachBack, 3000);
      if (!recallNote) throw new Error('Write one thing you remember first.');
      if (!teachBack) throw new Error('Explain it back in one line first. Your own words are enough.');
      const reason = active.authorizedReason === 'early' ? 'early' : 'completed';
      const endAt = active.recallAuthorizedAt || t;
      let elapsedSec = reason === 'completed' ? active.plannedSeconds : Math.max(1, (endAt - active.startedAt) / 1000);
      elapsedSec = clamp(elapsedSec, 1, active.plannedSeconds);
      const onTask = clamp(active.onTaskSeconds, 0, elapsedSec);
      const offTask = Math.max(0, elapsedSec - onTask);
      const session = cleanSession({
        id: active.id, assignmentId: active.assignmentId, stepId: active.stepId, kind: active.kind, studentName: active.studentName || this.studentName(),
        startedAt: active.startedAt, endedAt: endAt, plannedSeconds: active.plannedSeconds, actualSeconds: Math.round(elapsedSec),
        onTaskSeconds: Math.round(onTask), offTaskSeconds: Math.round(offTask), leaveCount: active.leaveCount, attempts: active.attempts,
        appsUsed: active.appsUsed, score: Math.round(clamp(100 * onTask / elapsedSec, 0, 100)),
        endReason: reason, strict: active.strict, recallNote: recallNote, teachBack: teachBack, warmupCardIds: active.warmupCardIds || [], hadInterruption: active.interrupted
      });
      this.state.sessions.push(session);
      this.state.activeSession = null;
      this.touch(t);
      return session;
    }

    _recordEvidence(entry) {
      if (!Planner || !Planner.evidenceRecord) return null;
      if (!this.state.planner) this.state.planner = { checked: {}, completed: {}, missed: {}, evidence: [] };
      if (!Array.isArray(this.state.planner.evidence)) this.state.planner.evidence = [];
      const rec = Planner.evidenceRecord(entry);
      if (!rec) return null;
      this.state.planner.evidence.push(rec);
      if (this.state.planner.evidence.length > 600) this.state.planner.evidence = this.state.planner.evidence.slice(-600);
      return rec;
    }
    // ----- Trial Revision Planner (Round 10) -----
    savePlannerTimetable(timetable) {
      if (!timetable || typeof timetable !== 'object') throw new Error('The timetable could not be read.');
      this.state.planner.timetable = clone(timetable);
      this.touch(Date.now());
      return { ok: true };
    }
    togglePlannerTopic(subject, topicId, now) {
      const key = String(subject || '') + '|' + String(topicId || '');
      if (!subject || !topicId) throw new Error('Choose a topic first.');
      if (!this.state.planner.checked) this.state.planner.checked = {};
      this.state.planner.checked[key] = !this.state.planner.checked[key];
      const on = !!this.state.planner.checked[key];
      const item = ((Planner && Planner.CHECKLISTS && Planner.CHECKLISTS[subject]) || []).find(function (it) { return it.id === topicId; }) || null;
      const t = now == null ? Date.now() : nowMs(now);
      if (item && Planner && Planner.WEIGHTS[subject]) {
        this._recordEvidence({
          at: t, source: 'checklist', subject: subject, topicId: topicId, lessonId: item.lessonId || '', topicTitle: item.title,
          correct: on, retry: false, missedPoints: on ? [] : [item.title], questionRef: key, note: on ? 'topic ticked as secure' : 'topic unticked as not secure'
        });
      }
      this.touch(t);
      return { key: key, checked: on };
    }
    completePlannerBlock(blockId) {
      if (!blockId) throw new Error('No block selected.');
      if (!this.state.planner.completed) this.state.planner.completed = {};
      this.state.planner.completed[String(blockId)] = Date.now();
      this.touch(Date.now());
      return { ok: true };
    }
    missPlannerBlock(blockId) {
      if (!blockId) throw new Error('No block selected.');
      if (!this.state.planner.missed) this.state.planner.missed = {};
      this.state.planner.missed[String(blockId)] = Date.now();
      this.touch(Date.now());
      return { ok: true };
    }
    // ----- Whiteboard answer marking (Round 10) -----
    markWhiteboard(input, now) {
      const t = nowMs(now);
      const x = Object.assign({}, input || {});
      if (!x.question && !x.mockQuestion && !x.pastPaperQuestion) {
        const active = this.state.activeSession;
        if (!active || active.mode !== 'lesson') throw new Error('Open a lesson or mock paper question first.');
        if (active.kind === 'mock') {
          const pair = this._mockForActive();
          const paper = pair.paper, mock = pair.mock;
          const idx = Math.max(0, Math.min(paper.questions.length - 1, mock.currentIndex));
          const q = paper.questions[idx];
          x.kind = 'mock'; x.mockQuestion = q; x.title = 'Mock paper: ' + paper.title; x.paperId = paper.id; x.subject = paper.track === 'imo' ? 'Mathematics' : paper.track === 'icho' ? 'Chemistry' : 'Computer Science'; x.track = paper.track;
          x.prompt = q.kind === 'written' ? q.prompt : q.question.prompt; x.questionRef = paper.id + ':' + q.id; x.prompt = x.prompt || '';
        } else {
          const pair = this._lessonForActive();
          const lesson = pair.lesson, s = pair.active.lesson;
          if (s.stage === 'pastpaper') {
            const pp = Lesson.ensurePastPaper(s, lesson);
            const pq = pp.question;
            if (!pq) throw new Error('There is no past paper question open right now.');
            x.kind = 'pastpaper'; x.pastPaperQuestion = PastPapers ? PastPapers.markQuestion(pq) : pq;
            x.title = lesson.title; x.lessonId = lesson.id; x.subject = lesson.subject; x.track = lesson.track || '';
            x.prompt = pq.prompt || ''; x.questionRef = pq.id;
          } else {
            const retry = s.retry && s.retry.question ? s.retry : null;
            const isFinal = retry ? !!retry.final : s.stage === 'final';
            const stepsNow = Lesson.effectiveSteps(lesson, s);
            const q = retry ? retry.question : (isFinal ? Lesson.finalQuestionFor(lesson, s) : (stepsNow[s.stepIndex] || {}).question);
            if (!q) throw new Error('There is no question open right now.');
            x.kind = 'lesson'; x.question = q; x.title = lesson.title; x.lessonId = lesson.id; x.subject = lesson.subject; x.track = lesson.track || '';
            x.prompt = q.prompt || ''; x.questionRef = lesson.id + ':' + (isFinal ? 'final' : 'step-' + (s.stepIndex + 1));
          }
        }
      } else if (x.pastPaperQuestion && x.kind !== 'pastpaper') {
        x.kind = 'pastpaper';
      }
      const marked = Whiteboard.markTyped(x, x.aiMark);
      if (!marked || !marked.ok || !marked.record) return marked || { ok: false, marked: false, error: 'Could not mark that answer.' };
      const rec = marked.record;
      if (x.localReaderInfo) rec.localReader = Object.assign({}, x.localReaderInfo);
      if (x.aiFail) {
        const fbProv = x.aiFail.provider || '';
        rec.marker = { mode: 'fallback', provider: fbProv, model: x.aiFail.model || '', reason: x.aiFail.reason || 'AI marking was not available.' };
        rec.markingNote = ((rec.markingNote ? rec.markingNote + ' ' : '') + (fbProv === 'groq'
          ? 'Groq did not answer, marked by the built-in rules (' + (x.aiFail.reason || 'Groq did not answer') + ').'
          : 'Offline fallback used: the AI marker could not mark this answer (' + (x.aiFail.reason || 'not available') + '). Marked by the built-in rules instead.'));
      }
      if (rec.ink && rec.ink.image && rec.ink.image.length > 500000) rec.ink.image = rec.ink.image.slice(0, 500000);
      const record = Object.assign({ id: uid('wb'), at: t, studentName: this.studentName() }, rec);
      if (!Array.isArray(this.state.whiteboardAttempts)) this.state.whiteboardAttempts = [];
      this.state.whiteboardAttempts.push(record);
      if (this.state.whiteboardAttempts.length > 100) this.state.whiteboardAttempts = this.state.whiteboardAttempts.slice(-100);
      if (record.kind === 'pastpaper') {
        const active = this.state.activeSession;
        if (active && active.mode === 'lesson' && active.kind !== 'mock') {
          try {
            const pair = this._lessonForActive();
            const lesson = pair.lesson, lsession = pair.active.lesson;
            if (lsession.stage === 'pastpaper') {
              const pp = Lesson.ensurePastPaper(lsession, lesson);
              if (pp.question && pp.question.id === record.pastPaperId) {
                const prev = pp.state.results[pp.index] || null;
                pp.state.results[pp.index] = {
                  questionId: record.pastPaperId, sourceLabel: record.sourceLabel || PastPapers.sourceLabel(pp.question), real: !!record.real,
                  prompt: pp.question.prompt, marks: pp.question.marks || 1, examMarks: pp.question.examMarks || 0,
                  awarded: Number(record.awarded) || 0, total: Number(record.total) || 0, correct: !!record.correct,
                  summary: record.summary || '', points: (record.points || []).map(function (p) { return { label: p.label, earned: !!p.earned, marks: Number(p.marks) || 1 }; }),
                  missingPoints: (record.missingPoints || []).slice(), model: record.model || '', why: record.why || '', reteach: record.reteach || '',
                  teachPoints: (record.teachPoints || []).slice(), marker: record.marker || null,
                  markingUnsure: !!record.markingUnsure, markingNote: record.markingNote || '',
                  attempts: (prev ? Number(prev.attempts) || 1 : 0) + 1, at: t
                };
                pp.state.attempts = (Number(pp.state.attempts) || 0) + 1;
              }
            }
          } catch (e) { /* result stays in whiteboard history even if the session changed */ }
        }
      }
      if (Planner && Planner.classifyWhiteboard) {
        let cls;
        if (x.kind === 'mock' && x.paperId) cls = Planner.classifyPaperQuestion(MockPapers.getPaper(x.paperId), x.mockQuestion);
        else {
          let lessonObj = null;
          if (x.lessonId) { try { lessonObj = this.getLessonById(x.lessonId); } catch (e) {} }
          cls = Planner.classifyWhiteboard(record, lessonObj);
        }
        if (cls && (Planner.WEIGHTS[cls.subject] || cls.subject === 'imo' || cls.subject === 'icho' || cls.subject === 'bio' || cls.subject === 'bbo')) {
          this._recordEvidence({
            at: t, source: 'whiteboard', subject: cls.subject, topicId: cls.topicId, lessonId: cls.lessonId || record.lessonId || '',
            topicTitle: cls.topicTitle || record.title, lessonTitle: cls.lessonTitle || record.title, correct: !!record.correct, retry: false,
            awarded: Number(record.awarded) || 0, maxMarks: Number(record.maxMarks || record.total) || 0,
            missedPoints: Array.isArray(record.missingPoints) ? record.missingPoints : [],
            questionRef: record.questionRef || '', note: 'whiteboard answer'
          });
        }
      }
      this.touch(t);
      return { ok: true, marked: true, needsTyped: false, record: clone(record) };
    }

    // ----- Whiteboard question metadata for Freebuff handoff (Round 2) -----
    whiteboardQuestionMeta() {
      const active = this.state.activeSession;
      if (!active || active.mode !== 'lesson') return null;
      if (active.kind === 'mock') {
        const pair = this._mockForActive();
        const paper = pair.paper, mock = pair.mock;
        const idx = Math.max(0, Math.min(paper.questions.length - 1, Number(mock.currentIndex) || 0));
        const q = paper.questions[idx];
        return {
          kind: 'mock', title: 'Mock paper: ' + paper.title, paperTitle: paper.title, paperId: paper.id,
          track: paper.track, subject: paper.track === 'imo' ? 'Mathematics' : paper.track === 'icho' ? 'Chemistry' : 'Computer Science',
          questionRef: paper.id + ':' + q.id, questionNumber: idx + 1, questionCount: paper.questions.length,
          prompt: q.kind === 'written' ? q.prompt : q.question.prompt,
          marks: q.marks || 1, questionType: q.kind === 'written' ? 'written' : ((q.question && q.question.type) || 'objective'),
          tolerance: Number(q.question && q.question.tolerance) || 0,
          keyPoints: (q.keyPoints || []).map(function (k) { return { label: k.label || '', any: k.any || [], marks: k.marks || 1 }; }),
          model: q.model || q.expected || '', why: q.why || '', reteach: q.reteach || '',
          unit: (q.question && q.question.unit) || '', answer: q.kind === 'written' ? '' : String(MockPapers.expectedAnswer(q) || '')
        };
      }
      const pair = this._lessonForActive();
      const lesson = pair.lesson, s = pair.active.lesson;
      if (s.stage === 'pastpaper') {
        const pp = Lesson.ensurePastPaper(s, lesson);
        const pq = pp.question;
        if (!pq) return null;
        const mq = PastPapers ? PastPapers.markQuestion(pq) : pq;
        return {
          kind: 'pastpaper', title: lesson.title, lessonId: lesson.id, subject: lesson.subject || '', track: lesson.track || '',
          questionRef: pq.id, sourceLabel: mq.sourceLabel || PastPapers.sourceLabel(pq),
          stepLabel: 'Past paper ' + (pp.index + 1) + ' of ' + pp.questions.length + ' · ' + (mq.sourceLabel || PastPapers.sourceLabel(pq)),
          prompt: pq.prompt || '', marks: Number(pq.marks) || 1, questionType: mq.questionType || 'written',
          keyPoints: (mq.keyPoints || []).map(function (k) { return { label: k.label || '', any: k.any || [], marks: 1 }; }),
          model: mq.model || '', why: mq.why || '', reteach: mq.reteach || '', unit: mq.unit || '',
          answer: mq.questionType === 'numeric' ? String(mq.answer != null ? mq.answer : '') + (mq.unit ? ' ' + mq.unit : '') : '',
          paperTitle: mq.paperTitle || '', board: mq.board || '', code: mq.code || '', session: mq.session || '', year: mq.year || 0,
          marksNote: mq.marksNote || '', examMarks: mq.examMarks || 0, real: !!mq.real, url: mq.url || '', markSchemeUrl: mq.markSchemeUrl || '',
          levelBands: Array.isArray(mq.levelBands) ? mq.levelBands : []
        };
      }
      const retry = s.retry && s.retry.question ? s.retry : null;
      const isFinal = retry ? !!retry.final : s.stage === 'final';
      const stepsNow = Lesson.effectiveSteps(lesson, s);
      const prog = Lesson.progressInfo(s, lesson);
      const rawQ = retry ? retry.question : (isFinal ? Lesson.finalQuestionFor(lesson, s) : (stepsNow[s.stepIndex] || {}).question);
      if (!rawQ) return null;
      const q = Lesson.normalizeQuestion(rawQ, lesson.title);
      return {
        kind: 'lesson', title: lesson.title, lessonId: lesson.id, subject: lesson.subject || '', track: lesson.track || '',
        questionRef: lesson.id + ':' + (isFinal ? 'final' : 'step-' + ((s.stepIndex || 0) + 1)),
        stepLabel: 'Question ' + prog.questionNumber + ' of ' + prog.totalQuestions + (isFinal ? ' · Final check' : '') + (prog.hard ? ' · harder' : ''),
        prompt: q.prompt || '', marks: q.type === 'written' ? Math.max(1, (q.keyPoints || []).length) : (Number(q.marks) > 0 ? Math.round(Number(q.marks)) : 1), questionType: q.type,
        keyPoints: (q.keyPoints || []).map(function (k) { return { label: k.label || '', any: k.any || [], marks: Number(k.marks) > 0 ? Math.round(Number(k.marks)) : 1 }; }),
        minPoints: q.minPoints || 1, tolerance: Number(q.tolerance) || 0,
        model: q.model || (q.type === 'written' ? '' : String(q.answer != null ? q.answer : '') + (q.unit ? ' ' + q.unit : '')),
        why: q.why || '', reteach: q.reteach || '', unit: q.unit || '',
        answer: q.type === 'written' ? '' : Lesson.displayAnswer(q)
      };
    }

    // ----- Lessons (Lesson Lock) -----
    availableLessons() {
      return Lesson.allAvailableLessons(this.state.customLessons);
    }
    resolveLesson(topic, level) {
      return Lesson.resolveTopic(this.availableLessons(), topic, level);
    }
    getLessonById(id) {
      return this.availableLessons().find(function (l) { return l.id === id; }) || null;
    }
    startLesson(input, now) {
      const t = nowMs(now);
      if (this.state.activeSession) throw new Error('A focus session or lesson is already running.');
      const x = input || {};
      let lesson = null;
      let note = '';
      let requestedLevel = Lesson.normLevel(x.level);
      if (x.lessonId) {
        lesson = this.getLessonById(String(x.lessonId));
        if (!lesson) throw new Error('That lesson was not found. It may have been removed.');
      } else {
        const topic = String(x.topic == null ? '' : x.topic).trim();
        const res = x.generate ? { ok: false } : this.resolveLesson(topic, x.level);
        if (res.ok) {
          lesson = res.lesson;
          note = res.note || '';
          requestedLevel = res.requestedLevel || requestedLevel;
        } else {
          if (!topic) throw new Error('Type a topic first, for example “GCSE chemistry moles” or “fractions”.');
          let generated;
          try { generated = LessonGen.generateLesson(topic, x.level, { now: t, seed: x.seed }); }
          catch (e) { throw new Error((e && e.message) || 'Could not generate a lesson for that topic.'); }
          if (this.state.customLessons.some(function (l) { return l.id === generated.id; })) generated.id = (generated.id.slice(0, 60) + '-' + uid('g').slice(-6)).slice(0, 80);
          generated.source = 'generated';
          this.state.customLessons.push(generated);
          lesson = generated;
          const plan = LessonGen.plan(topic, x.level);
          note = (x.generate ? 'Generated a new lesson on this topic' : 'No bank lesson matched, so OnTask generated one') + ': ' + ((plan && plan.generatorLabel) || 'OnTask generator') + '.';
          requestedLevel = generated.level || requestedLevel;
        }
      }
      const plannedMin = Math.max(3, Math.min(180, Math.round(lesson.estimatedMin || 12)));
      let repeatMistakes = false;
      try {
        const cls = Planner && Planner.classifyLesson ? Planner.classifyLesson(lesson) : null;
        const evs = ((this.state.planner && this.state.planner.evidence) || []).filter(function (e) {
          return e && (e.lessonId === lesson.id || (cls && cls.topicId && e.subject === cls.subject && e.topicId === cls.topicId));
        }).sort(function (a, b) { return a.at - b.at; });
        const recent = evs.slice(-4);
        repeatMistakes = recent.filter(function (e) { return !e.correct; }).length >= 2 && !!recent.length && !recent[recent.length - 1].correct;
      } catch (e) {}
      let lessonSession = null;
      let resumed = null;
      try {
        const cp = this.state.lessonResume && this.state.lessonResume[lesson.id];
        if (cp && !x.restart && cp.session && cp.lessonHash === (lesson.contentHash || '') && cp.session.stage && cp.session.stage !== 'done') {
          lessonSession = clone(cp.session);
          lessonSession.id = cp.session.id || lessonSession.id;
          lessonSession.lessonId = lesson.id;
          lessonSession.lessonHash = lesson.contentHash || '';
          resumed = cp;
        }
      } catch (e) { lessonSession = null; resumed = null; }
      if (!lessonSession) lessonSession = Lesson.createSession(lesson, t, { levelNote: note, requestedLevel: requestedLevel, topic: x.topic || lesson.title, reteachFirst: repeatMistakes });
      if (lesson.vocabDeck && !resumed) {
        this.state.vocabProgress = this.state.vocabProgress || {};
        Lesson.startDeckSession(lessonSession, lesson, this.state.vocabProgress, t);
      }
      const active = {
        id: lessonSession.id, mode: 'lesson', kind: 'lesson', assignmentId: '', stepId: null, lessonId: lesson.id, lesson: lessonSession,
        studentName: this.studentName(), plannedMin: plannedMin, plannedSeconds: plannedMin * 60,
        startedAt: resumed && resumed.startedAt ? resumed.startedAt : t, lastTickAt: t, plannedEndsAt: t + plannedMin * 60000,
        onTaskSeconds: resumed ? Math.max(0, Number(resumed.onTaskSeconds) || 0) : 0, offTaskSeconds: 0, leaveCount: 0, attempts: [], appsUsed: {},
        lastFrontOnTask: true, timeReached: false, authorizedForRecall: false, authorizedReason: null,
        strict: !!x.strict, strictUntil: null, pendingReason: null, interrupted: false, recallAuthorizedAt: null,
        warmupCardIds: [], helpNoteCount: this.state.helpRequests.length, resumed: !!resumed
      };
      this.state.activeSession = active;
      this.touch(t);
      return active;
    }
    _lessonForActive() {
      const active = this.state.activeSession;
      if (!active || active.mode !== 'lesson') throw new Error('No lesson is running.');
      if (active.kind === 'mock') throw new Error('A mock paper is running. Submit your mock answer instead.');
      const lesson = this.state.customLessons.find(function (l) { return l.id === active.lessonId; });
      const builtin = this.getLessonById(active.lessonId);
      const cleaned = builtin || (lesson ? Lesson.cleanLesson(lesson, { source: lesson.source === 'pack' ? 'pack' : 'teacher' }) : null);
      if (!cleaned) throw new Error('The lesson for this session was not found.');
      return { active: active, lesson: cleaned };
    }
    // ----- Timed mock papers (inside the same Lesson Lock) -----
    _mockForActive() {
      const active = this.state.activeSession;
      if (!active || active.mode !== 'lesson' || active.kind !== 'mock') throw new Error('No mock paper is running.');
      const paper = MockPapers.getPaper(active.lessonId);
      if (!paper || !active.mock) throw new Error('The mock paper for this session was not found.');
      return { active: active, paper: paper, mock: active.mock };
    }
    startMockPaper(input, now) {
      const t = nowMs(now);
      if (this.state.activeSession) throw new Error('A focus session, lesson or mock paper is already running.');
      const paper = MockPapers.getPaper(input && input.paperId);
      if (!paper) throw new Error('That mock paper was not found.');
      const durationMin = Math.max(5, Math.round(paper.durationMin || 60));
      const deadline = t + durationMin * 60000;
      const active = {
        id: uid('mock'), mode: 'lesson', kind: 'mock', assignmentId: '', stepId: null, lessonId: paper.id,
        studentName: this.studentName(), plannedMin: durationMin, plannedSeconds: durationMin * 60,
        startedAt: t, lastTickAt: t, plannedEndsAt: deadline, onTaskSeconds: 0, offTaskSeconds: 0,
        leaveCount: 0, attempts: [], appsUsed: {}, lastFrontOnTask: true, timeReached: false,
        authorizedForRecall: false, authorizedReason: null, strict: !!input.strict, strictUntil: null,
        pendingReason: null, interrupted: false, recallAuthorizedAt: null, warmupCardIds: [], helpNoteCount: this.state.helpRequests.length,
        mock: { paperId: paper.id, track: paper.track, startedAt: t, deadline: deadline, durationMin: durationMin, currentIndex: 0, answers: {}, submittedCount: 0 }
      };
      this.state.activeSession = active;
      this.touch(t);
      return active;
    }
    mockView(now) {
      const t = now == null ? Date.now() : Number(now);
      const pair = this._mockForActive();
      const active = pair.active, paper = pair.paper, mock = pair.mock;
      const questions = paper.questions.map(function (q, i) {
        const a = mock.answers[q.id];
        return { id: q.id, number: i + 1, kind: q.kind, marks: q.marks, topic: q.topic, topicTitle: q.topicTitle, prompt: q.kind === 'written' ? q.prompt : q.question.prompt, submitted: !!a, awarded: a ? a.marked.awarded : null };
      });
      const idx = Math.max(0, Math.min(questions.length - 1, Number(mock.currentIndex) || 0));
      const q = paper.questions[idx], a = mock.answers[q.id];
      const current = { id: q.id, number: idx + 1, kind: q.kind, marks: q.marks, topic: q.topic, topicTitle: q.topicTitle, prompt: q.kind === 'written' ? q.prompt : q.question.prompt, submitted: !!a };
      if (q.kind === 'objective') {
        const nq = Lesson.normalizeQuestion(q.question, 'mock');
        current.inputType = nq.type;
        if (nq.type === 'choice') current.options = nq.options.slice();
        if (nq.unit) current.unit = nq.unit;
      }
      if (a) { current.given = a.answer; current.result = a.marked; }
      return {
        kind: 'mock', mode: 'mock', sessionId: active.id, paperId: paper.id, paperCode: paper.paperCode, track: paper.track, title: paper.title, format: paper.format,
        instructions: paper.instructions, durationMin: mock.durationMin, date: paper.date, marksTotal: MockPapers.totalMarks(paper),
        startedAt: mock.startedAt, deadline: mock.deadline, remainingSeconds: Math.max(0, Math.ceil((mock.deadline - t) / 1000)),
        elapsedSeconds: Math.max(0, Math.min(mock.durationMin * 60, Math.round((Math.min(t, mock.deadline) - mock.startedAt) / 1000))),
        timeUp: t >= mock.deadline, currentIndex: idx, questions: questions, current: current, submittedCount: mock.submittedCount,
        allSubmitted: mock.submittedCount >= paper.questions.length, lastQuestion: idx === paper.questions.length - 1, stage: 'paper'
      };
    }
    submitMockAnswer(raw, now, aiMark, aiFail) {
      const t = nowMs(now);
      const pair = this._mockForActive();
      const paper = pair.paper, mock = pair.mock;
      if (t >= mock.deadline) throw new Error('Time is up. Finish the paper to see your report.');
      const q = paper.questions[Math.max(0, Math.min(paper.questions.length - 1, mock.currentIndex))];
      if (mock.answers[q.id]) throw new Error('This answer was already submitted. Move to the next question.');
      const text = String(raw == null ? '' : raw).trim();
      if (!text) throw new Error('Write an answer before you submit.');
      const marked = MockPapers.markQuestion(q, text, aiMark);
      if (aiFail) {
        const fbProv = aiFail.provider || '';
        marked.marker = { mode: 'fallback', provider: fbProv, model: aiFail.model || '', reason: aiFail.reason || 'AI marking was not available.' };
        marked.markingNote = ((marked.markingNote ? marked.markingNote + ' ' : '') + (fbProv === 'groq'
          ? 'Groq did not answer, marked by the built-in rules (' + (aiFail.reason || 'Groq did not answer') + ').'
          : 'Offline fallback used: the AI marker could not mark this answer (' + (aiFail.reason || 'not available') + '). Marked by the built-in rules instead.'));
      }
      mock.answers[q.id] = { answer: text.slice(0, 8000), at: t, marked: marked };
      mock.submittedCount = Object.keys(mock.answers).length;
      if (Planner && Planner.classifyPaperQuestion) {
        const cls = Planner.classifyPaperQuestion(paper, q);
        const missed = (marked.points || []).filter(function (p) { return !p.earned; }).map(function (p) { return p.label || 'Key point'; });
        if (!marked.correct && !missed.length) missed.push(String(marked.expected || 'Correct answer'));
        this._recordEvidence({
          at: t, source: 'mock', subject: cls.subject, topicId: cls.topicId, lessonId: cls.lessonId || q.lessonId || '',
          topicTitle: q.topicTitle || q.topic || cls.topicTitle, lessonTitle: paper.title, correct: !!marked.correct, retry: false,
          awarded: Number(marked.awarded) || 0, maxMarks: Number(marked.total) || 0, missedPoints: missed,
          questionRef: paper.id + ':' + q.id, note: q.kind === 'written' ? 'mock written question' : 'mock objective question'
        });
      }
      this.touch(t);
      return marked;
    }
    advanceMock(now) {
      const t = nowMs(now);
      const pair = this._mockForActive();
      const paper = pair.paper, mock = pair.mock;
      const idx = Math.max(0, Math.min(paper.questions.length - 1, mock.currentIndex));
      if (!mock.answers[paper.questions[idx].id]) throw new Error('Submit your answer before moving on.');
      if (idx < paper.questions.length - 1) mock.currentIndex = idx + 1;
      this.touch(t);
      return this._activeMockView(t);
    }
    _activeMockView(t) { return this.mockView(t); }
    _finishMock(t, forceReason) {
      const pair = this._mockForActive();
      const active = pair.active, paper = pair.paper, mock = pair.mock;
      const endReason = forceReason || (t >= mock.deadline ? 'time-up' : 'completed');
      const results = paper.questions.map(function (q, i) {
        const a = mock.answers[q.id];
        const marked = a ? a.marked : MockPapers.markQuestion(q, '');
        return {
          questionId: q.id, number: i + 1, kind: q.kind, marks: q.marks, awarded: a ? marked.awarded : 0, total: marked.total, correct: !!a && !!marked.correct, answered: !!a,
          given: a ? a.answer : '', expected: marked.expected, summary: a ? marked.summary : 'Not answered. 0 marks.', points: marked.points || [],
          prompt: q.kind === 'written' ? q.prompt : q.question.prompt, topic: q.topic, topicTitle: q.topicTitle, lessonId: q.lessonId
        };
      });
      const score = results.reduce(function (s, r) { return s + r.awarded; }, 0);
      const maxMarks = results.reduce(function (s, r) { return s + r.total; }, 0);
      const timeTakenSeconds = Math.max(0, Math.round((Math.min(t, mock.deadline) - mock.startedAt) / 1000));
      const subject = paper.track === 'imo' ? 'Mathematics' : paper.track === 'icho' ? 'Chemistry' : 'Computer Science';
      const record = Lesson.cleanHistoryRecord({
        id: active.id, lessonId: paper.id, title: 'Mock paper: ' + paper.title, subject: subject, level: 'A', track: paper.track,
        studentName: active.studentName || this.studentName(), startedAt: mock.startedAt, endedAt: t, seconds: timeTakenSeconds,
        stage: endReason === 'unlocked' ? 'ended_early' : 'done', completed: endReason !== 'unlocked', endReason: endReason,
        totalSteps: paper.questions.length, totalQuestions: paper.questions.length, questionsCompleted: mock.submittedCount, questionsSeen: mock.submittedCount,
        firstTryCorrect: results.filter(function (r) { return r.correct; }).length, reteachCount: 0,
        kind: 'mock', paperId: paper.id,
        mock: { score: score, maxMarks: maxMarks, percent: maxMarks ? Math.round((1000 * score) / maxMarks) / 10 : 0, timeTakenSeconds: timeTakenSeconds, timeLimitSeconds: mock.durationMin * 60, timeUp: t >= mock.deadline, weakTopics: MockPapers.weakTopicsFromResults(results), results: results }
      });
      this.state.lessonSessions.push(record);
      this.state.activeSession = null;
      this.touch(t);
      return record;
    }
    finishMockPaper(now) { return this._finishMock(nowMs(now), null); }
    lessonView(now) {
      const top = this.state.activeSession;
      if (top && top.mode === 'lesson' && top.kind === 'mock') return this.mockView(nowMs(now));
      const pair = this._lessonForActive();
      const active = pair.active, lesson = pair.lesson;
      const s = active.lesson;
      const prog = Lesson.progressInfo(s, lesson);
      const firstStep = Lesson.effectiveSteps(lesson, s)[0];
      return {
        sessionId: active.id, mode: 'lesson', lessonId: lesson.id, title: lesson.title, subject: lesson.subject, level: lesson.level, levelLabel: lesson.levelLabel || Lesson.levelLabel(lesson.level), difficulty: lesson.difficulty || '', difficultyLabel: lesson.difficultyLabel || '', beyond: typeof lesson.beyond === 'boolean' ? lesson.beyond : false, beyondNote: lesson.beyondNote || '', specCodes: (lesson.specCodes || []).slice(), triple: typeof lesson.triple === 'boolean' ? lesson.triple : false, tripleLabel: lesson.tripleLabel || '', practical: typeof lesson.practical === 'boolean' ? lesson.practical : false, practicalLabel: lesson.practicalLabel || '', rich: typeof lesson.rich === 'boolean' ? lesson.rich : false, paper: typeof lesson.paper === 'number' ? lesson.paper : 0, paperLabel: lesson.paperLabel || '', paperTitle: lesson.paperTitle || '', caseStudy: typeof lesson.caseStudy === 'boolean' ? lesson.caseStudy : false, caseStudyName: lesson.caseStudyName || '', caseStudyLabel: lesson.caseStudyLabel || '', skills: typeof lesson.skills === 'boolean' ? lesson.skills : false, skillsLabel: lesson.skillsLabel || '', englishSubject: lesson.englishSubject || '', englishSubjectLabel: lesson.englishSubjectLabel || '',
        track: lesson.track || '', unit: lesson.unit || '', unitTitle: lesson.unitTitle || '', glossary: (lesson.glossary || []).slice(), specPoint: lesson.specPoint || '', spec: lesson.spec || '', trial: typeof lesson.trial === 'boolean' ? lesson.trial : null, examWindow: lesson.examWindow || '', trialLabel: lesson.trialLabel || '', trialNote: lesson.trialNote || '', tier: lesson.tier || '', tierLabel: lesson.tierLabel || '', core: typeof lesson.core === 'boolean' ? lesson.core : null, extension: typeof lesson.extension === 'boolean' ? lesson.extension : null, bold: typeof lesson.bold === 'boolean' ? lesson.bold : null, section: lesson.section || '', sectionTitle: lesson.sectionTitle || '', mathsCourse: lesson.mathsCourse === true, csCourse: lesson.csCourse === true, csPaper: lesson.csPaper || 0, dtCourse: lesson.dtCourse === true, dtPaper: lesson.dtPaper || 0, dtSection: lesson.dtSection || '', schoolSubject: lesson.schoolSubject || '', examBoard: lesson.examBoard || '', qualification: lesson.qualification || '', mathsTier: lesson.mathsTier || '', papersLabel: lesson.papersLabel || '', higherOnly: lesson.higherOnly === true, higherOnlyLabel: lesson.higherOnlyLabel || '',
        stage: s.stage, stageLabel: Lesson.stepLabelFor(s), stepNumber: prog.stepNumber, totalSteps: prog.totalSteps,
        questionNumber: prog.questionNumber, questionTotal: prog.totalQuestions, pathNumber: prog.pathNumber, pathTotal: prog.pathTotal, hard: prog.hard,
        expectedMin: prog.expectedMin, expectedLabel: prog.expectedLabel, mastery: prog.mastery,
        minQuestions: lesson.minQuestions || Lesson.targetQuestionsFor(lesson), drill: !!lesson.drill,
        stepIndex: s.stepIndex, tries: s.tries, maxTries: Lesson.MAX_TRIES, lastFeedback: s.lastFeedback ? clone(s.lastFeedback) : null,
        retryQuestion: s.retry && s.retry.question ? clone(s.retry.question) : null, retryFinal: !!(s.retry && s.retry.final), retrySourcePrompt: s.retry ? (s.retry.sourcePrompt || '') : '',
        masteryCredited: s.masteryCredited || 0, masteryQueue: s.masteryQueue ? clone(s.masteryQueue) : [],
        resumed: !!active.resumed,
        reminder: s.lastReminder || '', levelNote: s.levelNote || '', lessonHash: lesson.contentHash || '',
        reteachFirst: !!(s.reteachFirst && !s.reteachDone && s.stage === 'teach'), reteachDone: !!s.reteachDone,
        skippedSteps: s.skippedSteps || 0, reteachReminder: (s.reteachFirst && !s.reteachDone && firstStep && firstStep.question && firstStep.question.reteach) || '',
        source: lesson.source || 'builtin', generator: lesson.generator || '', accuracyNote: lesson.accuracyNote || '',
        pastPaperStart: prog.pathStart, pastPaper: Lesson.pastPaperView(lesson, s), pastPaperSummary: Lesson.pastPaperSummary(s, lesson)
      };
    }
    lessonPayloadForActive() {
      const pair = this._lessonForActive();
      return Lesson.lessonForSession(pair.lesson, pair.active.lesson);
    }
    /* Round 16: exact real-source URLs of the running lesson, for safe external links. */
    activeLessonSourceUrls() {
      const active = this.state.activeSession;
      if (!active || active.mode !== 'lesson' || active.kind === 'mock') return [];
      let lesson = null;
      try { lesson = this._lessonForActive().lesson; } catch (e) { return []; }
      if (!lesson) return [];
      const urls = [];
      const add = function (u) {
        const n = normalizeUrl(String(u || '').replace(/[.,;:!?]+$/, ''));
        if (n && urls.indexOf(n) < 0) urls.push(n);
      };
      add(lesson.sourceUrl);
      const scan = function (v) { if (typeof v !== 'string') return; const m = v.match(/https?:\/\/[^\s<>"'()]+/g) || []; m.forEach(add); };
      scan(lesson.sourceNote);
      (lesson.steps || []).forEach(function (s) { scan(s.teach); scan(s.example); if (s.question) scan(s.question.prompt); });
      if (lesson.finalCheck) scan(lesson.finalCheck.prompt);
      if (lesson.recap && Array.isArray(lesson.recap.points)) lesson.recap.points.forEach(scan);
      return urls;
    }
    submitLessonAnswer(raw, now, aiMark, aiFail) {
      const t = nowMs(now);
      const pair = this._lessonForActive();
      Lesson.submitAnswer(pair.active.lesson, pair.lesson, raw, t, aiMark);
      const s = pair.active.lesson, fb = s.lastFeedback || {};
      if (aiFail && s.lastFeedback) {
        const fbProv = aiFail.provider || '';
        s.lastFeedback.marker = { mode: 'fallback', provider: fbProv, model: aiFail.model || '', reason: aiFail.reason || 'AI marking was not available.' };
        s.lastFeedback.markingNote = ((s.lastFeedback.markingNote ? s.lastFeedback.markingNote + ' ' : '') + (fbProv === 'groq'
          ? 'Groq did not answer, marked by the built-in rules (' + (aiFail.reason || 'Groq did not answer') + ').'
          : 'Offline fallback used: the AI marker could not mark this answer (' + (aiFail.reason || 'not available') + '). Marked by the built-in rules instead.'));
      }
      const attempts = s.attempts || [];
      const entry = attempts[attempts.length - 1] || {};
      if (Planner && Planner.classifyLesson) {
        const cls = Planner.classifyLesson(pair.lesson);
        if (cls && (Planner.WEIGHTS[cls.subject] || cls.subject === 'imo' || cls.subject === 'icho' || cls.subject === 'bio' || cls.subject === 'bbo')) {
          const missed = (Array.isArray(fb.pointsMissed) && fb.pointsMissed.length) ? fb.pointsMissed.slice() : (!fb.correct ? [String(fb.expected || 'Correct answer')] : []);
          this._recordEvidence({
            at: t, source: 'lesson', subject: cls.subject, topicId: cls.topicId, lessonId: cls.lessonId || pair.lesson.id,
            topicTitle: cls.topicTitle || pair.lesson.title, lessonTitle: pair.lesson.title, correct: !!fb.correct, retry: !!entry.retry,
            awarded: Array.isArray(fb.pointsHit) ? fb.pointsHit.length : (fb.correct ? 1 : 0), maxMarks: Number(fb.pointsTotal) || (fb.correct ? 1 : 0),
            missedPoints: missed, questionRef: pair.lesson.id + ':' + (entry.final ? 'final' : 'step-' + ((entry.stepIndex || 0) + 1)),
            note: entry.type || 'lesson check'
          });
        }
      }
      this.touch(t);
      return pair.active;
    }
    advanceLesson(now) {
      const t = nowMs(now);
      const pair = this._lessonForActive();
      Lesson.advance(pair.active.lesson, pair.lesson, t);
      this.touch(t);
      return pair.active;
    }
    finishLesson(now) {
      const t = nowMs(now);
      const pair = this._lessonForActive();
      const active = pair.active, lesson = pair.lesson;
      if (active.lesson.stage === 'pastpaper') throw new Error('Answer the past paper questions first.');
      if (active.lesson.stage !== 'done') throw new Error('Finish the final check first.');
      if (PastPapers) {
        const pp = Lesson.ensurePastPaper(active.lesson, lesson);
        if (pp.questions.length && pp.questions.some(function (q, i) { return !pp.state.results[i]; })) throw new Error('Answer all the past paper questions first.');
      }
      const summary = Lesson.summary(active.lesson, lesson, t, 'completed');
      if (lesson.vocabDeck) this.state.vocabProgress = Lesson.recordDeckSession(this.state.vocabProgress, lesson, active.lesson, t);
      const record = Lesson.cleanHistoryRecord(Object.assign({}, summary, { id: active.id, studentName: active.studentName || this.studentName(), completed: true, endReason: 'completed' }));
      this.state.lessonSessions.push(record);
      if (this.state.lessonResume) delete this.state.lessonResume[lesson.id];
      this.state.activeSession = null;
      this.touch(t);
      return record;
    }
    endLessonEarly(now) {
      const t = nowMs(now);
      const activeMock = this.state.activeSession;
      if (activeMock && activeMock.mode === 'lesson' && activeMock.kind === 'mock') return this._finishMock(t, 'unlocked');
      const pair = this._lessonForActive();
      const active = pair.active, lesson = pair.lesson;
      if (!this.state.lessonResume || typeof this.state.lessonResume !== 'object') this.state.lessonResume = {};
      this.state.lessonResume[lesson.id] = {
        lessonId: lesson.id, lessonHash: lesson.contentHash || '', savedAt: t,
        startedAt: active.startedAt, onTaskSeconds: active.onTaskSeconds || 0,
        session: clone(active.lesson)
      };
      const summary = Lesson.summary(active.lesson, lesson, t, 'unlocked');
      const record = Lesson.cleanHistoryRecord(Object.assign({}, summary, { id: active.id, studentName: active.studentName || this.studentName(), completed: false, endReason: 'unlocked' }));
      this.state.lessonSessions.push(record);
      this.state.activeSession = null;
      this.touch(t);
      return record;
    }
    saveLesson(input, actor, now) {
      const t = nowMs(now);
      const x = input || {};
      if (actor !== 'teacher') throw new Error('Only a teacher or parent with the unlock code can add a lesson.');
      const old = x.id ? this.state.customLessons.find(function (l) { return l.id === x.id; }) : null;
      if (x.id && !old) throw new Error('That lesson was not found.');
      const candidate = Object.assign({}, old || {}, x, {
        id: old ? old.id : (x.id && !this.getLessonById(x.id) ? String(x.id) : uid('lesson')),
        source: 'teacher', createdAt: old ? old.createdAt : t, updatedAt: t
      });
      if (this.getLessonById(candidate.id) && !old) candidate.id = uid('lesson');
      const clean = Lesson.cleanLesson(candidate, { source: 'teacher' });
      clean.source = 'teacher';
      clean.createdAt = old ? old.createdAt : t;
      clean.updatedAt = t;
      if (old) this.state.customLessons[this.state.customLessons.indexOf(old)] = clean;
      else this.state.customLessons.push(clean);
      this.touch(t);
      return clean;
    }
    deleteLesson(id, actor, now) {
      const t = nowMs(now);
      if (actor !== 'teacher') throw new Error('Only a teacher or parent with the unlock code can remove a class lesson.');
      const old = this.state.customLessons.find(function (l) { return l.id === id; });
      if (!old) throw new Error('That class lesson was not found.');
      this.state.customLessons = this.state.customLessons.filter(function (l) { return l.id !== id; });
      this.touch(t);
      return { id: id };
    }
    importLesson(input, now) {
      const t = nowMs(now);
      if (this.state.activeSession) throw new Error('Finish or end the current session or lesson before importing a lesson.');
      let raw = input;
      if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
        if (raw.format === 'ontask-lesson' && raw.lesson && typeof raw.lesson === 'object') raw = raw.lesson;
        else if (raw.lesson && typeof raw.lesson === 'object' && !raw.steps) raw = raw.lesson;
      }
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('That file is not an OnTask lesson JSON file.');
      if (!raw.title || !String(raw.title).trim()) throw new Error('The lesson JSON needs a title.');
      if (!Array.isArray(raw.steps) || !raw.steps.length) throw new Error('The lesson JSON needs at least one teaching step.');
      let clean;
      try { clean = Lesson.cleanLesson(Object.assign({}, raw, { source: 'imported' }), { source: 'imported' }); }
      catch (e) { throw new Error((e && e.message) || 'That lesson JSON is not valid.'); }
      clean.source = 'imported';
      clean.id = clean.id && !this.getLessonById(clean.id) ? clean.id : uid('lesson');
      clean.createdAt = Number(raw.createdAt) || t;
      clean.updatedAt = t;
      this.state.customLessons.push(clean);
      this.touch(t);
      return clean;
    }

    // ----- Pack export and import -----
    exportClassPack(now) {
      const t = nowMs(now);
      const teacherAssignments = this.state.assignments.filter(function (a) { return a.source === 'teacher'; });
      const ids = {};
      teacherAssignments.forEach(function (a) { ids[a.id] = true; });
      return {
        format: 'ontask-class', version: 1, exportedAt: t,
        classId: this.state.meta.classId, className: this.state.meta.className, teacherName: this.state.meta.teacherName,
        assignments: teacherAssignments.map(function (a) { const c = clone(a); delete c.studentProgress; return c; }),
        cards: this.state.cards.filter(function (c) { return ids[c.assignmentId] && c.source === 'teacher'; }).map(clone),
        lessons: this.state.customLessons.filter(function (l) { return l.source === 'teacher'; }).map(clone),
        returns: this.state.submissions.filter(function (s) { return ids[s.assignmentId] && s.mark && s.feedbackAt; }).map(function (s) {
          return { assignmentId: s.assignmentId, studentName: s.studentName, mark: s.mark, feedback: s.feedback, nextStep: s.nextStep, nextRevisionAt: s.nextRevisionAt, feedbackAt: s.feedbackAt };
        })
      };
    }
    exportWorkPack(now) {
      const t = nowMs(now);
      const who = this.studentName();
      const teacherAssignments = this.state.assignments.filter(function (a) { return a.source === 'teacher'; });
      const ids = {};
      teacherAssignments.forEach(function (a) { ids[a.id] = true; });
      const progress = {};
      teacherAssignments.forEach(function (a) { progress[a.id] = normalizeProgress(a.studentProgress); });
      const cards = this.state.cards.filter(function (c) { return ids[c.assignmentId] && c.source === 'student'; }).map(clone);
      const cardIdsForStudent = {};
      this.state.cards.filter(function (c) { return ids[c.assignmentId]; }).forEach(function (c) { cardIdsForStudent[c.id] = true; });
      const cardProgress = {};
      Object.keys(this.state.cardProgress).forEach(function (k) {
        const p = this.state.cardProgress[k];
        if (p && p.studentName === who && cardIdsForStudent[p.cardId]) cardProgress[k] = clone(p);
      }, this);
      const teacherCards = this.state.cards.filter(function (c) { return ids[c.assignmentId] && c.source === 'teacher'; }).map(clone);
      return {
        format: 'ontask-work', version: 1, exportedAt: t,
        classId: this.state.meta.classId, className: this.state.meta.className, studentName: who,
        assignments: teacherAssignments.map(function (a) { const c = clone(a); delete c.studentProgress; return c; }),
        teacherCards: teacherCards,
        weeklyChecks: clone(this.state.weeklyChecks || {}),
        progress: progress, cards: cards, cardProgress: cardProgress,
        submissions: this.state.submissions.filter(function (s) { return s.studentName === who && ids[s.assignmentId]; }).map(clone),
        sessions: this.state.sessions.filter(function (s) { return s.studentName === who && ids[s.assignmentId]; }).map(clone),
        helpRequests: this.state.helpRequests.filter(function (h) { return h.studentName === who && ids[h.assignmentId]; }).map(clone)
      };
    }
    importClassPack(pack, now) {
      const t = nowMs(now);
      if (!pack || pack.format !== 'ontask-class' || Number(pack.version) !== 1) throw new Error('That file is not an OnTask class pack.');
      const hasAny = ['assignments', 'cards', 'returns', 'lessons'].some(function (k) { return Array.isArray(pack[k]) && pack[k].length > 0; });
      if (!hasAny) throw new Error('This class pack is empty. Export it again from Teacher view.');
      const summary = { assignments: 0, cards: 0, returns: 0 };
      if (Array.isArray(pack.lessons) && pack.lessons.length) summary.lessons = 0;
      if (pack.classId) this.state.meta.classId = String(pack.classId);
      if (pack.className) this.state.meta.className = str(pack.className, 80);
      if (pack.teacherName !== undefined) this.state.meta.teacherName = str(pack.teacherName, 60);
      const who = this.studentName();
      (Array.isArray(pack.assignments) ? pack.assignments : []).forEach(function (inc) {
        if (!inc || !inc.id) return;
        const old = this.state.assignments.find(function (a) { return a.id === inc.id; });
        const clean = cleanAssignment(Object.assign({}, inc, { source: 'teacher', createdBy: 'teacher', createdAt: old ? old.createdAt : (inc.createdAt || t), updatedAt: inc.updatedAt || (old ? old.updatedAt : t) }));
        if (old) {
          clean.studentProgress = normalizeProgress(old.studentProgress);
          const before = clone(old); delete before.studentProgress;
          const after = clone(clean); delete after.studentProgress;
          if (JSON.stringify(before) !== JSON.stringify(after)) {
            this.state.assignments[this.state.assignments.indexOf(old)] = clean;
            summary.assignments += 1;
          }
        } else {
          clean.studentProgress = defaultProgress();
          this.state.assignments.push(clean);
          summary.assignments += 1;
        }
      }, this);
      const validAssignments = {};
      this.state.assignments.forEach(function (a) { validAssignments[a.id] = a; });
      (Array.isArray(pack.lessons) ? pack.lessons : []).forEach(function (inc) {
        if (!inc || !inc.id) return;
        let clean;
        try { clean = Lesson.cleanLesson(inc, { source: 'teacher' }); } catch (e) { return; }
        clean.id = String(inc.id);
        clean.source = 'teacher';
        clean.createdAt = Number(inc.createdAt) || t;
        clean.updatedAt = Number(inc.updatedAt) || t;
        if (this.getLessonById(clean.id) && !this.state.customLessons.some(function (l) { return l.id === clean.id; })) return; // never overwrite a built-in lesson
        const old = this.state.customLessons.find(function (l) { return l.id === clean.id; });
        if (old) {
          const before = clone(old); delete before.createdAt; delete before.updatedAt; delete before.contentHash;
          const after = clone(clean); delete after.createdAt; delete after.updatedAt; delete after.contentHash;
          if (JSON.stringify(before) !== JSON.stringify(after)) {
            clean.createdAt = old.createdAt;
            this.state.customLessons[this.state.customLessons.indexOf(old)] = clean;
            summary.lessons += 1;
          }
        } else {
          this.state.customLessons.push(clean);
          summary.lessons += 1;
        }
      }, this);
      (Array.isArray(pack.cards) ? pack.cards : []).forEach(function (inc) {
        if (!inc || !inc.id || !validAssignments[inc.assignmentId] || inc.source === 'student') return;
        const clean = cleanCard({ id: inc.id, assignmentId: inc.assignmentId, front: inc.front, back: inc.back, reason: inc.reason, source: 'teacher', createdAt: inc.createdAt || t, updatedAt: inc.updatedAt || t });
        const old = this.state.cards.find(function (c) { return c.id === clean.id; });
        if (old) {
          const changed = old.assignmentId !== clean.assignmentId || old.front !== clean.front || old.back !== clean.back || (old.reason || '') !== clean.reason || old.source !== 'teacher';
          if (changed) {
            old.assignmentId = clean.assignmentId; old.front = clean.front; old.back = clean.back; old.reason = clean.reason; old.source = 'teacher'; old.updatedAt = clean.updatedAt;
            summary.cards += 1;
          }
        } else {
          this.state.cards.push(clean);
          summary.cards += 1;
        }
      }, this);
      (Array.isArray(pack.returns) ? pack.returns : []).forEach(function (r) {
        if (!r || r.studentName !== who || !validAssignments[r.assignmentId]) return;
        const sub = this.getSubmissionFor(r.assignmentId, who);
        if (!sub) return;
        const incomingAt = Number(r.feedbackAt) || 0;
        if (!incomingAt || incomingAt <= (sub.feedbackAt || 0)) return;
        const entry = { mark: r.mark === 'done' ? 'done' : 'needs_work', feedback: str(r.feedback, 400), nextStep: str(r.nextStep, 240), nextRevisionAt: Number.isFinite(Number(r.nextRevisionAt)) ? Number(r.nextRevisionAt) : null, feedbackAt: incomingAt };
        if (sub.updatedAt <= incomingAt) {
          sub.mark = entry.mark; sub.feedback = entry.feedback; sub.nextStep = entry.nextStep; sub.nextRevisionAt = entry.nextRevisionAt; sub.feedbackAt = entry.feedbackAt;
        } else {
          const hist = cleanFeedbackHistory(sub.feedbackHistory);
          if (!hist.some(function (h) { return h.feedbackAt === entry.feedbackAt; })) hist.push(entry);
          sub.feedbackHistory = hist;
        }
        summary.returns += 1;
      }, this);
      this.touch(t);
      return summary;
    }
    importWorkPack(pack, now) {
      const t = nowMs(now);
      if (!pack || pack.format !== 'ontask-work' || Number(pack.version) !== 1) throw new Error('That file is not an OnTask work pack.');
      const who = str(pack.studentName, 80);
      if (!who) throw new Error('The work pack does not say who did the work.');
      const summary = { assignments: 0, submissions: 0, sessions: 0, cards: 0, helpRequests: 0, progress: 0, weeklyChecks: 0, skipped: 0 };
      // A work pack can carry the class assignment definitions, so a teacher with a fresh workspace can still open the work.
      (Array.isArray(pack.assignments) ? pack.assignments : []).forEach(function (inc) {
        if (!inc || !inc.id) return;
        const old = this.state.assignments.find(function (a) { return a.id === inc.id; });
        if (old) return;
        const clean = cleanAssignment(Object.assign({}, inc, { source: 'teacher', createdBy: 'teacher', createdAt: inc.createdAt || t, updatedAt: inc.updatedAt || t }));
        clean.studentProgress = defaultProgress();
        this.state.assignments.push(clean);
        summary.assignments += 1;
      }, this);
      (Array.isArray(pack.teacherCards) ? pack.teacherCards : []).forEach(function (inc) {
        if (!inc || !inc.id || !inc.assignmentId) return;
        if (!this.state.assignments.some(function (a) { return a.id === inc.assignmentId; })) return;
        const old = this.state.cards.find(function (c) { return c.id === inc.id; });
        if (old) return;
        this.state.cards.push(cleanCard({ id: inc.id, assignmentId: inc.assignmentId, front: inc.front, back: inc.back, reason: inc.reason, source: 'teacher', createdAt: inc.createdAt || t, updatedAt: inc.updatedAt || t }));
        summary.cards += 1;
      }, this);
      const teacherAssignments = {};
      this.state.assignments.forEach(function (a) { if (a.source === 'teacher') teacherAssignments[a.id] = a; });
      // assignment progress
      Object.keys(pack.progress || {}).forEach(function (aid) {
        const a = teacherAssignments[aid];
        if (!a) return;
        const inc = normalizeProgress(pack.progress[aid]);
        const cur = normalizeProgress(a.studentProgress);
        const beforeProgress = JSON.stringify(cur);
        cur.learnDoneAt = Math.max(cur.learnDoneAt || 0, inc.learnDoneAt || 0) || null;
        cur.practiceDoneAt = Math.max(cur.practiceDoneAt || 0, inc.practiceDoneAt || 0) || null;
        cur.fadedDoneAt = Math.max(cur.fadedDoneAt || 0, inc.fadedDoneAt || 0) || null;
        cur.personalDoneAt = Math.max(cur.personalDoneAt || 0, inc.personalDoneAt || 0) || null;
        Object.keys(inc.stepsDone).forEach(function (sid) { cur.stepsDone[sid] = Math.max(cur.stepsDone[sid] || 0, inc.stepsDone[sid]); });
        a.studentProgress = cur;
        if (JSON.stringify(cur) !== beforeProgress) summary.progress += 1;
      });
      // student-authored cards, then card progress
      (Array.isArray(pack.cards) ? pack.cards : []).forEach(function (inc) {
        if (!inc || !inc.id || !teacherAssignments[inc.assignmentId]) return;
        const clean = cleanCard({ id: inc.id, assignmentId: inc.assignmentId, front: inc.front, back: inc.back, reason: inc.reason, source: 'student', createdAt: inc.createdAt || t, updatedAt: inc.updatedAt || t });
        const old = this.state.cards.find(function (c) { return c.id === clean.id; });
        if (old) {
          const beforeCard = JSON.stringify(old);
          old.front = clean.front; old.back = clean.back; old.reason = clean.reason; old.updatedAt = clean.updatedAt;
          if (JSON.stringify(old) !== beforeCard) summary.cards += 1;
        } else { this.state.cards.push(clean); summary.cards += 1; }
      }, this);
      Object.keys(pack.cardProgress || {}).forEach(function (k) {
        const inc = pack.cardProgress[k];
        if (!inc || !inc.cardId) return;
        const card = this.state.cards.find(function (c) { return c.id === inc.cardId; });
        if (!card || !teacherAssignments[card.assignmentId]) return;
        const key = progressKey(who, inc.cardId);
        const cur = this.state.cardProgress[key];
        const incoming = Object.assign(defaultCardProgress(inc.cardId, who), clone(inc), { studentName: who });
        if (!cur || (incoming.updatedAt || 0) >= (cur.updatedAt || 0)) this.state.cardProgress[key] = incoming;
      }, this);
      // submissions
      (Array.isArray(pack.submissions) ? pack.submissions : []).forEach(function (inc) {
        if (!inc || !teacherAssignments[inc.assignmentId]) return;
        const incoming = cleanSubmission(Object.assign({}, inc, { studentName: who }));
        const idx = this.state.submissions.findIndex(function (s) { return s.assignmentId === incoming.assignmentId && s.studentName === who; });
        if (idx < 0) {
          this.state.submissions.push(incoming);
          summary.submissions += 1;
          return;
        }
        const local = this.state.submissions[idx];
        const history = cleanFeedbackHistory(local.feedbackHistory).concat(cleanFeedbackHistory(incoming.feedbackHistory));
        const uniq = {};
        history.forEach(function (h) { uniq[h.feedbackAt] = h; });
        const mergedHistory = Object.keys(uniq).map(function (k) { return uniq[k]; }).sort(function (a, b) { return a.feedbackAt - b.feedbackAt; });
        let next;
        if ((incoming.updatedAt || 0) > (local.feedbackAt || 0)) {
          // The student has sent work after the teacher's last marking, or there is no marking yet.
          next = Object.assign({}, incoming, { feedbackHistory: mergedHistory });
          if (local.mark && local.feedbackAt && !mergedHistory.some(function (h) { return h.feedbackAt === local.feedbackAt; })) {
            mergedHistory.push({ mark: local.mark, feedback: local.feedback, nextStep: local.nextStep, nextRevisionAt: local.nextRevisionAt, feedbackAt: local.feedbackAt });
            next.feedbackHistory = mergedHistory.sort(function (a, b) { return a.feedbackAt - b.feedbackAt; });
          }
        } else {
          // Local marking is newer than the incoming work. Keep the marking.
          next = Object.assign({}, local, {
            text: incoming.text, fileName: incoming.fileName, fileType: incoming.fileType, fileSize: incoming.fileSize, fileData: incoming.fileData,
            recallNote: incoming.recallNote, teachBack: incoming.teachBack, submittedAt: incoming.submittedAt,
            updatedAt: Math.max(local.updatedAt || 0, incoming.updatedAt || 0), feedbackHistory: mergedHistory
          });
        }
        const beforeSub = JSON.stringify(local);
        const cleanedNext = cleanSubmission(next);
        if (JSON.stringify(cleanedNext) !== beforeSub) summary.submissions += 1;
        this.state.submissions[idx] = cleanedNext;
      }, this);
      // sessions
      (Array.isArray(pack.sessions) ? pack.sessions : []).forEach(function (inc) {
        if (!inc || !inc.id || !teacherAssignments[inc.assignmentId]) return;
        const clean = cleanSession(Object.assign({}, inc, { studentName: who }));
        if (!this.state.sessions.some(function (s) { return s.id === clean.id; })) { this.state.sessions.push(clean); summary.sessions += 1; }
      }, this);
      // help requests (dedupe by student, assignment and text so repeated imports and demo seeds do not double up)
      (Array.isArray(pack.helpRequests) ? pack.helpRequests : []).forEach(function (inc) {
        if (!inc || !inc.id || !teacherAssignments[inc.assignmentId]) { summary.skipped += 1; return; }
        const clean = cleanHelp(Object.assign({}, inc, { studentName: who }));
        const old = this.state.helpRequests.find(function (h) { return h.id === clean.id || (h.studentName === clean.studentName && h.assignmentId === clean.assignmentId && h.text === clean.text); });
        if (!old) { this.state.helpRequests.push(clean); summary.helpRequests += 1; }
        else if (old.resolvedAt && !clean.resolvedAt) old.resolvedAt = old.resolvedAt; // keep a local resolution
        else if (!old.resolvedAt && clean.resolvedAt) old.resolvedAt = clean.resolvedAt;
      }, this);
      // weekly self-checks (merge by week key, newest saved note wins)
      Object.keys(pack.weeklyChecks || {}).forEach(function (k) {
        const inc = pack.weeklyChecks[k]; if (!inc || typeof inc !== 'object') return;
        const cur = this.state.weeklyChecks[k];
        if (!cur || (Number(inc.savedAt) || 0) >= (Number(cur.savedAt) || 0)) {
          const changed = !cur || cur.note !== inc.note || cur.savedAt !== inc.savedAt;
          this.state.weeklyChecks[k] = clone(inc);
          if (changed) summary.weeklyChecks += 1;
        }
      }, this);
      // count items that could not be matched to a class assignment
      ['progress', 'submissions', 'sessions'].forEach(function (key) {
        const list = key === 'progress' ? Object.keys(pack.progress || {}) : (Array.isArray(pack[key]) ? pack[key] : []);
        list.forEach(function (item) {
          const aid = key === 'progress' ? item : (item && item.assignmentId);
          if (!aid || !teacherAssignments[aid]) summary.skipped += 1;
        });
      });
      this.touch(t);
      return summary;
    }

    // ----- Derived views for the interface -----
    taskView(a, studentName, now) {
      const who = studentName || this.studentName();
      const progress = normalizeProgress(a.studentProgress);
      const sub = this.getSubmissionFor(a.id, who);
      const sessions = this.state.sessions.filter(function (s) { return s.assignmentId === a.id && s.studentName === who; }).sort(function (x, y) { return x.endedAt - y.endedAt; });
      const cards = this.state.cards.filter(function (c) { return c.assignmentId === a.id; }).map(function (c) { return getCardView(this.state, c, who); }, this);
      const focusSeconds = sessions.reduce(function (sum, s) { return sum + s.onTaskSeconds; }, 0);
      const steps = a.steps.map(function (s) { return { id: s.id, title: s.title, estimateMin: s.estimateMin, done: !!progress.stepsDone[s.id], doneAt: progress.stepsDone[s.id] || null }; });
      const status = statusFor(this.state, a, who, now);
      const latestSession = sessions.length ? sessions[sessions.length - 1] : null;
      const lastSessionAt = latestSession ? latestSession.endedAt : null;
      const dueCards = cards.filter(function (c) { return srs.isDue(c.progress, now); }).sort(function (x, y) { return (x.progress.dueAt || 0) - (y.progress.dueAt || 0); });
      const mistakes = cards.filter(function (c) { return c.progress.mistake; });
      const confusing = cards.filter(function (c) { return c.progress.confusing; });
      const reteach = cards.filter(function (c) { return c.progress.reteach; });
      const reviewed = cards.filter(function (c) { return c.progress.reviews > 0; });
      const nextDueAt = cards.filter(function (c) { return c.progress.dueAt; }).map(function (c) { return c.progress.dueAt; }).sort(function (x, y) { return x - y; })[0] || null;
      const avgScore = latestSession ? latestSession.score : null;
      return {
        id: a.id, source: a.source, createdBy: a.createdBy, title: a.title, subject: a.subject, instructions: a.instructions, dueAt: a.dueAt, priority: a.priority,
        estimateMin: a.estimateMin, resources: a.resources.map(function (r) { const c = Object.assign({}, r); c.hasFile = !!r.fileData; delete c.fileData; return c; }), learn: a.learn, createdAt: a.createdAt, updatedAt: a.updatedAt,
        steps: steps, stepsDoneCount: steps.filter(function (s) { return s.done; }).length, stepsTotal: steps.length,
        progress: { learnDoneAt: progress.learnDoneAt, practiceDoneAt: progress.practiceDoneAt, fadedDoneAt: progress.fadedDoneAt, personalDoneAt: progress.personalDoneAt },
        estimateDiffMin: round1(focusSeconds / 60 - a.estimateMin),
        status: status, statusLabel: STATUS_LABELS[status], isOverdue: !!(a.dueAt && a.dueAt < now && status !== 'done'),
        focusMinutes: round1(focusSeconds / 60), focusSeconds: focusSeconds, sessionCount: sessions.length, leaveCount: sessions.reduce(function (sum, s) { return sum + s.leaveCount; }, 0),
        lastSessionAt: lastSessionAt, lastScore: avgScore, lastRecallNote: latestSession ? latestSession.recallNote : '', lastTeachBack: latestSession ? latestSession.teachBack : '',
        cardsTotal: cards.length, dueCardsCount: dueCards.length, dueCardIds: dueCards.map(function (c) { return c.id; }), mistakesCount: mistakes.length, confusingCount: confusing.length, reteachCount: reteach.length, reviewedCards: reviewed.length, nextDueCardAt: nextDueAt,
        submissionId: sub ? sub.id : null, mark: sub ? sub.mark : null, feedback: sub ? sub.feedback : '', nextStep: sub ? sub.nextStep : '', nextRevisionAt: sub ? sub.nextRevisionAt : null,
        submittedAt: sub ? sub.submittedAt : null, updatedSubmissionAt: sub ? sub.updatedAt : null, feedbackAt: sub ? sub.feedbackAt : null,
        recallNote: sub ? sub.recallNote : '', teachBack: sub ? sub.teachBack : ''
      };
    }
    recommend(now) {
      const who = this.studentName();
      const candidates = [];
      this.state.assignments.forEach(function (a) {
        const v = this.taskView(a, who, now);
        if (v.status === 'done' || v.status === 'submitted') return;
        let score = 0;
        const reasons = [];
        if (v.dueAt == null) { score += 8; }
        else {
          const hours = (v.dueAt - now) / 3600000;
          if (hours < 0) { score += 100 + Math.min(20, (-hours / 24) * 4); reasons.push('It was due ' + relativeShort(now - v.dueAt) + ' ago.'); }
          else if (hours <= 24) { score += 70; reasons.push('Due ' + relativeShort(v.dueAt - now) + '.'); }
          else if (hours <= 48) { score += 55; reasons.push('Due ' + relativeShort(v.dueAt - now) + '.'); }
          else if (hours <= 24 * 7) { score += 35; reasons.push('Due ' + relativeShort(v.dueAt - now) + '.'); }
          else { score += 15; }
        }
        if (v.priority === 'high') score += 18; else if (v.priority === 'low') score -= 5;
        if (v.status === 'needs_work') { score += 20; reasons.push('Your teacher asked for another look.'); }
        if (v.mistakesCount) { score += Math.min(21, v.mistakesCount * 7); reasons.push(v.mistakesCount + (v.mistakesCount === 1 ? ' card to fix.' : ' cards to fix.')); }
        if (v.dueCardsCount) score += Math.min(8, v.dueCardsCount * 2);
        if (v.lastSessionAt == null) { score += 12; reasons.push('No focus time yet.'); }
        else {
          const days = (now - v.lastSessionAt) / DAY;
          score += Math.min(20, days * 4);
          if (days >= 2) reasons.push('Last focus was ' + Math.floor(days) + ' days ago.');
        }
        candidates.push({ task: v, score: score, reasons: reasons });
      }, this);
      candidates.sort(function (x, y) { return y.score - x.score || ((x.task.dueAt || Infinity) - (y.task.dueAt || Infinity)); });
      if (!candidates.length) return null;
      const top = candidates[0];
      let reason = top.reasons.slice(0, 2).join(' ');
      if (!reason) reason = top.task.source === 'self' ? 'A good time to start your own task.' : 'A calm next step.';
      return { task: top.task, reason: reason, score: top.score, candidates: candidates };
    }
    derive(now) {
      const t = nowMs(now);
      const who = this.studentName();
      const tasks = this.state.assignments.map(function (a) { return this.taskView(a, who, t); }, this);
      const byId = {};
      tasks.forEach(function (v) { byId[v.id] = v; });
      const allCards = this.state.cards.filter(function (c) { return !!byId[c.assignmentId]; }).map(function (c) {
        return Object.assign(getCardView(this.state, c, who), { task: { id: byId[c.assignmentId].id, title: byId[c.assignmentId].title, subject: byId[c.assignmentId].subject, status: byId[c.assignmentId].status } });
      }, this).sort(function (x, y) { return (x.progress.dueAt || 0) - (y.progress.dueAt || 0) || x.front.localeCompare(y.front); });
      const dueCards = allCards.filter(function (c) { return srs.isDue(c.progress, t); });
      const mistakes = allCards.filter(function (c) { return c.progress.mistake; });
      const confusingCards = allCards.filter(function (c) { return c.progress.confusing; });
      const reteachCards = allCards.filter(function (c) { return c.progress.reteach; });
      const rec = this.recommend(t);
      let interleave = null;
      if (rec && rec.candidates.length >= 2) {
        const first = rec.candidates[0].task;
        const other = rec.candidates.slice(1).find(function (c) { return (c.task.subject || c.task.id) !== (first.subject || first.id); }) || rec.candidates[1];
        interleave = { first: first, second: other.task, text: 'After 20 minutes on ' + first.title + ', switch to ' + other.task.title + ' for 10 minutes.' };
      }
      const todayStart = startOfDay(t), todayEnd = todayStart + DAY;
      const dueToday = tasks.filter(function (v) { return v.status !== 'done' && v.status !== 'submitted' && v.dueAt != null && v.dueAt >= todayStart && v.dueAt < todayEnd; }).sort(function (a, b) { return a.dueAt - b.dueAt; });
      const overdue = tasks.filter(function (v) { return v.status !== 'done' && v.status !== 'submitted' && v.dueAt != null && v.dueAt < todayStart; }).sort(function (a, b) { return a.dueAt - b.dueAt; });
      const revisionsToday = tasks.filter(function (v) { return v.nextRevisionAt != null && v.nextRevisionAt >= todayStart && v.nextRevisionAt < todayEnd; }).sort(function (a, b) { return a.nextRevisionAt - b.nextRevisionAt; });
      const openTasks = tasks.filter(function (v) { return v.status !== 'done' && v.status !== 'submitted'; });
      const noDueDate = openTasks.filter(function (v) { return v.dueAt == null; }).sort(function (a, b) { return (b.priority === 'high' ? 1 : 0) - (a.priority === 'high' ? 1 : 0); });
      const dayLoadMap = {};
      tasks.forEach(function (v) {
        if (v.status === 'done' || v.status === 'submitted' || v.dueAt == null) return;
        const k = dateKey(v.dueAt);
        if (!dayLoadMap[k]) dayLoadMap[k] = { key: k, minutes: 0, count: 0, overbooked: false };
        dayLoadMap[k].minutes += v.estimateMin; dayLoadMap[k].count += 1;
      });
      Object.keys(dayLoadMap).forEach(function (k) { dayLoadMap[k].overbooked = dayLoadMap[k].minutes > 90; });
      const todayLoad = dayLoadMap[dateKey(t)] || { key: dateKey(t), minutes: 0, count: 0, overbooked: false };
      const eveningStart = todayStart + 19 * 3600000;
      const eveningReview = { at: eveningStart, minutes: 10, cardsDue: dueCards.length, cardsTotal: allCards.length, title: 'Evening review', text: allCards.length ? (dueCards.length ? dueCards.length + ' cards are ready for a short look.' : 'Look back at a few cards before you stop.') : 'Add a flashcard to a task to start reviews.' };
      // stats
      const completed = this.state.sessions.filter(function (s) { return s.studentName === who; });
      const weekStart = startOfWeek(t);
      const statsFor = (from, to) => {
        const sessions = completed.filter(function (s) { return s.endedAt >= from && s.endedAt < to; });
        const focusSeconds = sessions.reduce(function (sum, s) { return sum + s.onTaskSeconds; }, 0);
        const cardsReviewed = this.state.reviews.filter(function (r) { return r.studentName === who && r.at >= from && r.at < to; }).length;
        let stepsDone = 0;
        this.state.assignments.forEach(function (a) {
          const p = normalizeProgress(a.studentProgress);
          Object.keys(p.stepsDone).forEach(function (k) { if (p.stepsDone[k] >= from && p.stepsDone[k] < to) stepsDone += 1; });
        });
        const plannedSeconds = sessions.reduce(function (sum, s) { return sum + (s.plannedSeconds || 0); }, 0);
        return { focusMinutes: round1(focusSeconds / 60), focusSeconds: focusSeconds, plannedMinutes: round1(plannedSeconds / 60), sessions: sessions.length, cardsReviewed: cardsReviewed, stepsDone: stepsDone, leaves: sessions.reduce(function (sum, s) { return sum + s.leaveCount; }, 0) };
      };
      const thisWeek = statsFor(weekStart, weekStart + 7 * DAY);
      const prevWeek = statsFor(weekStart - 7 * DAY, weekStart);
      const weekEnd = weekStart + 7 * DAY;
      const plannedTaskMinutes = tasks.reduce(function (sum, v) { return sum + (v.dueAt != null && v.dueAt >= weekStart && v.dueAt < weekEnd && v.status !== 'done' ? v.estimateMin : 0); }, 0);
      thisWeek.plannedTaskMinutes = plannedTaskMinutes;
      thisWeek.estimateDiffMin = round1(thisWeek.focusMinutes - thisWeek.plannedMinutes);
      const weekCheckKey = dateKey(weekStart);
      const weeklyCheck = (this.state.weeklyChecks && this.state.weeklyChecks[weekCheckKey]) || null;
      const days = [];
      for (let i = 6; i >= 0; i--) {
        const ds = startOfDay(t - i * DAY), de = ds + DAY;
        const st = statsFor(ds, de);
        days.push({ key: dateKey(ds), start: ds, label: new Date(ds).toLocaleDateString('en-GB', { weekday: 'short' }), focusMinutes: st.focusMinutes, cardsReviewed: st.cardsReviewed, stepsDone: st.stepsDone, leaves: st.leaves, sessions: st.sessions, isToday: ds === todayStart });
      }
      const focusByDate = {};
      completed.forEach(function (s) { const k = dateKey(s.endedAt); const v = focusByDate[k] || { focusMinutes: 0, cardsReviewed: 0, stepsDone: 0, leaves: 0 }; v.focusMinutes += s.onTaskSeconds / 60; focusByDate[k] = v; });
      const reviewsByDate = {};
      allCards.forEach(function (c) {
        const due = c.progress.dueAt == null ? t : c.progress.dueAt;
        const k = dateKey(Math.max(due, todayStart));
        reviewsByDate[k] = (reviewsByDate[k] || 0) + 1;
      });
      // teacher overview
      const studentsMap = {};
      const addStudent = function (name) { if (!name) return; if (!studentsMap[name]) studentsMap[name] = { name: name }; };
      if (this.state.meta.studentName && completed.length) addStudent(who);
      this.state.submissions.forEach(function (s) { addStudent(s.studentName); });
      this.state.sessions.forEach(function (s) { addStudent(s.studentName); });
      this.state.helpRequests.forEach(function (h) { addStudent(h.studentName); });
      const teacherAssignments = this.state.assignments.filter(function (a) { return a.source === 'teacher'; }).map(function (a) { return this.taskView(a, who, t); }, this);
      // Rows per student for each assignment. On a teacher Mac the imported packs supply the students.
      const students = Object.keys(studentsMap).map(function (name) {
        const sessions = this.state.sessions.filter(function (s) { return s.studentName === name; });
        const subs = this.state.submissions.filter(function (s) { return s.studentName === name; });
        return { name: name, focusMinutes: round1(sessions.reduce(function (sum, s) { return sum + s.onTaskSeconds; }, 0) / 60), sessions: sessions.length, leaves: sessions.reduce(function (sum, s) { return sum + s.leaveCount; }, 0), submitted: subs.filter(function (s) { return s.mark !== 'done'; }).length, done: subs.filter(function (s) { return s.mark === 'done'; }).length };
      }, this).sort(function (a, b) { return a.name.localeCompare(b.name); });
      const teacherRows = [];
      teacherAssignments.forEach(function (tv) {
        const a = this.state.assignments.find(function (x) { return x.id === tv.id; });
        const names = {};
        this.state.submissions.forEach(function (s) { if (s.assignmentId === a.id) names[s.studentName] = true; });
        this.state.sessions.forEach(function (s) { if (s.assignmentId === a.id) names[s.studentName] = true; });
        this.state.helpRequests.forEach(function (h) { if (h.assignmentId === a.id && !h.resolvedAt) names[h.studentName] = true; });
        if (Object.keys(names).length === 0 && a.source === 'teacher' && this.state.submissions.length === 0 && this.state.sessions.length === 0) {
          // No student data yet; keep the assignment visible with no rows.
        }
        const rows = Object.keys(names).sort().map(function (name) {
          const v = this.taskView(a, name, t);
          const sub = this.getSubmissionFor(a.id, name);
          return { studentName: name, status: v.status, statusLabel: v.statusLabel, focusMinutes: v.focusMinutes, sessionCount: v.sessionCount, leaveCount: v.leaveCount, submissionId: sub ? sub.id : null, mark: v.mark, feedback: v.feedback, nextStep: v.nextStep, nextRevisionAt: v.nextRevisionAt, submittedAt: v.submittedAt, updatedAt: v.updatedSubmissionAt, feedbackAt: v.feedbackAt, recallNote: v.recallNote, teachBack: v.teachBack, lastSessionAt: v.lastSessionAt, cardsTotal: v.cardsTotal, dueCardsCount: v.dueCardsCount, mistakesCount: v.mistakesCount, stepsDoneCount: v.stepsDoneCount, stepsTotal: v.stepsTotal };
        }, this);
        teacherRows.push({ id: a.id, title: a.title, subject: a.subject, dueAt: a.dueAt, priority: a.priority, status: tv.status, statusLabel: tv.statusLabel, estimateMin: a.estimateMin, createdAt: a.createdAt, updatedAt: a.updatedAt, rows: rows, doneCount: rows.filter(function (r) { return r.status === 'done'; }).length, submittedCount: rows.filter(function (r) { return r.status === 'submitted' || r.status === 'needs_work' || r.status === 'done'; }).length });
      }, this);
      const helpRequests = this.state.helpRequests.map(function (h) {
        const a = this.state.assignments.find(function (x) { return x.id === h.assignmentId; });
        return Object.assign({}, h, { assignmentTitle: a ? a.title : 'Task' });
      }, this).sort(function (a, b) { return b.createdAt - a.createdAt; });
      const lessonProgress = { imo: [], icho: [], bio: [], bbo: [] };
      const lessonMap = {};
      this.availableLessons().forEach(function (l) { lessonMap[l.id] = l; });
      const seenLesson = {};
      this.state.lessonSessions.forEach(function (r) {
        if (r.studentName !== who || !r.completed || r.kind === 'mock' || !lessonProgress[r.track]) return;
        const key = r.track + '|' + r.lessonId;
        if (seenLesson[key]) return;
        seenLesson[key] = true;
        lessonProgress[r.track].push(r.lessonId);
      });
      const mastery = computeMastery(this.state.lessonSessions, who, lessonMap);
      const dailyPlan = computeDailyPlan(this.state, who, t, this.availableLessons(), mastery, dueCards);
      const mockWeak = [];
      this.state.lessonSessions.forEach(function (r) { if (r.studentName === who && r.kind === 'mock' && r.mock) (r.mock.weakTopics || []).forEach(function (w) { mockWeak.push(w); }); });
      const plannerState = this.state.planner || {};
      const plannerEvidence = Planner && Planner.cleanEvidenceList ? Planner.cleanEvidenceList(plannerState.evidence || []) : [];
      const plannerPlan = Planner ? Planner.buildPlan({ now: t, timetable: plannerState.timetable || undefined, checked: plannerState.checked || {}, completed: plannerState.completed || {}, missed: plannerState.missed || {}, mastery: mastery, mockWeak: mockWeak, evidence: plannerEvidence, generatedAt: t }) : null;
      const plannerToday = plannerPlan ? Planner.todayCard(Object.assign({}, plannerPlan, { completed: plannerState.completed || {} }), t) : null;
      return {
        mastery: mastery, dailyPlan: dailyPlan, planner: plannerPlan, plannerToday: plannerToday, plannerEvidence: plannerEvidence.slice().sort(function (a, b) { return b.at - a.at; }).slice(0, 50), whiteboardHistory: (this.state.whiteboardAttempts || []).filter(function (w) { return w.studentName === who; }).slice().sort(function (a, b) { return b.at - a.at; }).slice(0, 50),
        now: t, tasks: tasks, cards: allCards, dueCards: dueCards, mistakes: mistakes, confusingCards: confusingCards, reteachCards: reteachCards, startHere: rec ? rec.task : null, startHereReason: rec ? rec.reason : '', interleave: interleave,
        plan: { dueToday: dueToday, overdue: overdue, revisionsToday: revisionsToday, openTasks: openTasks, noDueDate: noDueDate, todayLoad: todayLoad, dayLoad: dayLoadMap, nextUp: openTasks.filter(function (v) { return !rec || v.id !== rec.task.id; }).sort(function (a, b) { const ad = a.dueAt == null ? Infinity : a.dueAt; const bd = b.dueAt == null ? Infinity : b.dueAt; return ad - bd || (b.priority === 'high' ? 1 : 0) - (a.priority === 'high' ? 1 : 0); }), eveningReview: eveningReview },         weekly: { thisWeek: thisWeek, prevWeek: prevWeek, days: days, weekStart: weekStart, focusByDate: focusByDate, reviewsByDate: reviewsByDate, weekCheck: weeklyCheck },
        teacher: { assignments: teacherRows, students: students, helpRequests: helpRequests },
        lessons: this.availableLessons().map(function (l) {
          return { id: l.id, title: l.title, subject: l.subject, category: l.category, level: l.level, levelLabel: l.levelLabel || Lesson.levelLabel(l.level), source: l.source, generator: l.generator || '', accuracyNote: l.accuracyNote || '', estimatedMin: l.estimatedMin, stepCount: l.steps.length, summary: l.summary, track: l.track || '', unit: l.unit || '', unitTitle: l.unitTitle || '', glossary: (l.glossary || []).slice(), specPoint: l.specPoint || '', specCodes: (l.specCodes || []).slice(), difficulty: l.difficulty || '', difficultyLabel: l.difficultyLabel || '', beyond: typeof l.beyond === 'boolean' ? l.beyond : false, beyondNote: l.beyondNote || '', triple: typeof l.triple === 'boolean' ? l.triple : false, tripleLabel: l.tripleLabel || '', practical: typeof l.practical === 'boolean' ? l.practical : false, practicalLabel: l.practicalLabel || '', rich: typeof l.rich === 'boolean' ? l.rich : false, paper: typeof l.paper === 'number' ? l.paper : 0, paperLabel: l.paperLabel || '', paperTitle: l.paperTitle || '', caseStudy: typeof l.caseStudy === 'boolean' ? l.caseStudy : false, caseStudyName: l.caseStudyName || '', caseStudyLabel: l.caseStudyLabel || '', skills: typeof l.skills === 'boolean' ? l.skills : false, skillsLabel: l.skillsLabel || '', englishSubject: l.englishSubject || '', englishSubjectLabel: l.englishSubjectLabel || '', trial: typeof l.trial === 'boolean' ? l.trial : null, trialLabel: l.trialLabel || '', tier: l.tier || '', tierLabel: l.tierLabel || '', bold: typeof l.bold === 'boolean' ? l.bold : null, core: typeof l.core === 'boolean' ? l.core : null, extension: typeof l.extension === 'boolean' ? l.extension : null, section: l.section || '', sectionTitle: l.sectionTitle || '', mathsCourse: l.mathsCourse === true, csCourse: l.csCourse === true, csPaper: l.csPaper || 0, dtCourse: l.dtCourse === true, dtPaper: l.dtPaper || 0, dtSection: l.dtSection || '', schoolSubject: l.schoolSubject || '', examBoard: l.examBoard || '', qualification: l.qualification || '', mathsTier: l.mathsTier || '', papersLabel: l.papersLabel || '', higherOnly: l.higherOnly === true, higherOnlyLabel: l.higherOnlyLabel || '', vocabCourse: l.vocabCourse === true, deckTermCount: l.deckTermCount || 0, deckTitle: l.deckTitle || '', deckShortTitle: l.deckShortTitle || '', deckSection: l.deckSection || '', quizletId: l.quizletId || '', quizletUrl: l.quizletUrl || '' };
        }),
        lessonHistory: this.state.lessonSessions.filter(function (r) { return r.studentName === who; }).sort(function (a, b) { return b.endedAt - a.endedAt; }).slice(0, 40),
        mockHistory: this.state.lessonSessions.filter(function (r) { return r.studentName === who && r.kind === 'mock'; }).sort(function (a, b) { return b.endedAt - a.endedAt; }).slice(0, 30),
        lessonProgress: lessonProgress
      };
    }
  }

  function relativeShort(ms) {
    const abs = Math.abs(ms);
    if (abs < MINUTE) return 'a moment';
    if (abs < 3600000) return Math.round(abs / MINUTE) + ' min';
    if (abs < DAY) { const h = Math.round(abs / 3600000); return h + (h === 1 ? ' hour' : ' hours'); }
    const d = Math.round(abs / DAY); return d + (d === 1 ? ' day' : ' days');
  }

  // Exports
  const helpers = {
    APP_CATALOG, DEFAULT_STUDY_IDS, DEFAULT_BLOCKED_IDS, DEFAULT_BLOCKED_SITES, PROTECTED_BUNDLE_IDS, PROTECTED_NAMES, PRIORITIES, STATUS_LABELS,
    FREEBUFF_BUNDLE_IDS, FREEBUFF_NAME, isFreebuffApp,
    createInitialState, migrate, uid, normalizeSite, siteMatches, normalizeUrl, hostOf, normalizeApps, normalizeSites, normalizeSteps, normalizeResources, normalizeLearn,
    defaultApps, defaultProgress, normalizeProgress, cardWithProgress, defaultCardProgress, progressKey, cleanSubmission, cleanHelp, cleanSession, cleanCard,
    statusFor, dateKey, startOfDay, startOfWeek, relativeShort, round1, appByBundle, clone
  };
  OnTaskEngine.helpers = helpers;
  OnTaskEngine.createInitialState = createInitialState;
  OnTaskEngine.migrate = migrate;
  OnTaskEngine.CATALOG = APP_CATALOG;
  return OnTaskEngine;
});
