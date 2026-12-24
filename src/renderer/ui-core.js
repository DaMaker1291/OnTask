/* OnTask interface: helpers, shell and main views. */
'use strict';

const S = { snap: null };
const SAMPLE_CODE = 'SAMPLE-2026';
const UI = {
  view: 'today', weekOffset: 0, summaryId: null, summaryFrom: 'today', lastViewKey: '',
  modal: null, overlayOpener: null, taskTab: 'learn', workDraft: {}, workFile: null,
  teacherSelected: null, teacherStudent: null, teacherMarkDraft: null,
  lockDialog: null, lockDialogError: '', helpSaved: false, strictError: '',
  studyWeb: { open: false, url: '', status: 'idle', message: '' },
  review: null, onboard: null, rulesDraft: null, taskEditResources: [], resourceFile: null,
  busy: false, lastFocusKey: null, teacherUnlockedDraft: null,
  lessonLevel: 'GCSE', lessonError: '', lessonSummaryId: null, lessonQuery: '', lessonSubject: 'all',
  olympiadTrack: 'imo', lessonAsk: null, lessonAskDraft: '', mockReportId: null, freebuffHandoff: null,
  listening: { id: '', started: false, checks: {} },
  listening: { id: '', started: false, checks: {} }
};
const MS_MIN = 60000, MS_DAY = 86400000;

/* ---------- small helpers ---------- */
function esc(v) {
  return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function attr(v) { return esc(v); }
function nl2br(v) { return esc(v).replace(/\n/g, '<br>'); }
/* Round 11: safe maths notation renderer for the 4MA1 Higher course. It handles
 * Unicode maths plus a small LaTeX-like subset (fractions, column vectors, vector
 * arrows, square roots, superscripts/subscripts) and always HTML-escapes text. */
const MATH_SYMBOLS = {
  times: '×', div: '÷', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', pm: '±', mp: '∓',
  theta: 'θ', alpha: 'α', beta: 'β', pi: 'π', angle: '∠', degree: '°', circ: '°', triangle: '△',
  therefore: '∴', Rightarrow: '⇒', rightarrow: '→', to: '→', approx: '≈', infty: '∞', cdot: '·',
  sin: 'sin', cos: 'cos', tan: 'tan', log: 'log', ln: 'ln', max: 'max', min: 'min'
};
function mathHtml(v) {
  const src = String(v == null ? '' : v);
  function readGroup(str, j) {
    if (str[j] !== '{') return null;
    let depth = 0;
    for (let k = j; k < str.length; k++) {
      if (str[k] === '{') depth += 1;
      else if (str[k] === '}') { depth -= 1; if (depth === 0) return { text: str.slice(j + 1, k), next: k + 1 }; }
    }
    return { text: str.slice(j + 1), next: str.length };
  }
  function render(str) {
    let out = '', i = 0;
    function readArg() {
      while (i < str.length && /[ \t]/.test(str[i])) i++;
      if (str[i] === '{') { const g = readGroup(str, i); i = g.next; return g.text; }
      if (str[i] === '\\') {
        const mm = /^\\[a-zA-Z]+/.exec(str.slice(i));
        if (mm) { const t = mm[0]; i += t.length; return t; }
      }
      if (i < str.length) return str[i++];
      return '';
    }
    while (i < str.length) {
      const ch = str[i];
      if (ch === '\\') {
        const m = /^[a-zA-Z]+/.exec(str.slice(i + 1));
        if (!m) { if (i + 1 < str.length) { out += esc(str[i + 1]); i += 2; } else i++; continue; }
        const cmd = m[0]; i += 1 + cmd.length;
        if (cmd === 'frac') {
          const a = readArg(), b = readArg();
          out += '<span class="m-frac"><span class="m-num">' + render(a) + '</span><span class="m-den">' + render(b) + '</span></span>';
          continue;
        }
        if (cmd === 'colvec') {
          const a = readArg(), b = readArg();
          out += '<span class="m-colvec"><span>' + render(a) + '</span><span>' + render(b) + '</span></span>';
          continue;
        }
        if (cmd === 'vec') { const a = readArg(); out += '<span class="m-vec">' + render(a) + '</span>'; continue; }
        if (cmd === 'sqrt') { const a = readArg(); out += '<span class="m-sqrt">√<span class="m-radicand">' + render(a) + '</span></span>'; continue; }
        if (cmd === 'text') { const a = readArg(); out += esc(a); continue; }
        if (cmd === 'left' || cmd === 'right') { while (i < str.length && /[ \t]/.test(str[i])) i++; if (str[i] === '.') i++; continue; }
        if (MATH_SYMBOLS[cmd]) { out += MATH_SYMBOLS[cmd]; continue; }
        out += esc('\\' + cmd);
        continue;
      }
      if (ch === '^' || ch === '_') {
        i++;
        let arg = '';
        if (str[i] === '{') { const g = readGroup(str, i); i = g.next; arg = g.text; }
        else if (str[i] === '\\') {
          const mm = /^\\([a-zA-Z]+)/.exec(str.slice(i));
          if (mm) { i += mm[0].length; arg = MATH_SYMBOLS[mm[1]] || mm[1]; }
          else if (i < str.length) arg = str[i++];
        } else if (i < str.length) arg = str[i++];
        if (ch === '^') { if (arg === 'circ' || arg === '°') out += '°'; else out += '<sup>' + render(arg) + '</sup>'; }
        else out += '<sub>' + render(arg) + '</sub>';
        continue;
      }
      if (ch === '\n') { out += '<br>'; i++; continue; }
      out += esc(ch); i++;
    }
    return out;
  }
  return render(src);
}
function mathNl2br(v) { return mathHtml(v); }
function csHtml(v) {
  const lines = String(v == null ? '' : v).split('\n');
  let out = '', i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      const lang = line.trim().slice(3).trim();
      i++;
      const code = [];
      while (i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i++]);
      if (i < lines.length) i++;
      out += '<pre class="cs-code' + (lang ? ' lang-' + attr(lang) : '') + '"><code>' + esc(code.join('\n')) + '</code></pre>';
      continue;
    }
    if (/^\s*\|.*\|\s*$/.test(line)) {
      const rows = [];
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) rows.push(lines[i++]);
      let parsed = rows.map(function (r) { return r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(function (c) { return c.trim(); }); });
      parsed = parsed.filter(function (cells, idx) { return !(idx === 1 && cells.every(function (c) { return /^:?-{2,}:?$/.test(c); })); });
      let t = '<div class="cs-table-wrap"><table class="cs-table">';
      if (parsed.length) {
        t += '<thead><tr>' + parsed[0].map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead>';
        if (parsed.length > 1) t += '<tbody>' + parsed.slice(1).map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>';
      }
      t += '</table></div>';
      out += t;
      continue;
    }
    out += esc(line);
    i++;
    if (i < lines.length) out += '<br>';
  }
  return out;
}
function csNl2br(v) { return csHtml(v); }
function uidShort(list, prefix) { let n = 0; const set = new Set(list || []); while (set.has(prefix + (++n))) {} return prefix + n; }
function clampNum(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
function startOfDayMs(ms) { const x = new Date(ms); x.setHours(0, 0, 0, 0); return x.getTime(); }
function dateKey(ms) { const x = new Date(ms); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
function nowMs() { return S.snap ? S.snap.flags.serverNow : Date.now(); }
function taskById(id) { const d = S.snap.derived; return d.tasks.find(t => t.id === id) || null; }
function rawTask(id) { return S.snap.data.assignments.find(t => t.id === id) || null; }
function cardById(id) { return S.snap.derived.cards.find(c => c.id === id) || null; }
function submissionById(id) { return S.snap.data.submissions.find(s => s.id === id) || null; }
function isTeacherMode() { return !!(UI.modal && UI.modal.teacherMode); }

function fmtTime(ms) { return new Date(ms).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); }
function fmtDate(ms, opts) { return new Date(ms).toLocaleDateString('en-GB', opts || { weekday: 'short', day: 'numeric', month: 'short' }); }
function fmtDateLong(ms) { return new Date(ms).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); }
function fmtDateTime(ms) { return fmtDate(ms, { weekday: 'short', day: 'numeric', month: 'short' }) + ', ' + fmtTime(ms); }
function relativeDay(ms, now) {
  const d = Math.round((startOfDayMs(ms) - startOfDayMs(now)) / MS_DAY);
  if (d === 0) return 'Today'; if (d === 1) return 'Tomorrow'; if (d === -1) return 'Yesterday';
  if (d > 1 && d < 7) return new Date(ms).toLocaleDateString('en-GB', { weekday: 'long' });
  return fmtDate(ms, { weekday: 'short', day: 'numeric', month: 'short' });
}
function fmtDue(ms, now) {
  if (ms == null) return 'No due date';
  const t = fmtTime(ms);
  if (ms < now) {
    const d = Math.round((startOfDayMs(ms) - startOfDayMs(now)) / MS_DAY);
    if (d === 0) return 'Was due today, ' + t;
    if (d === -1) return 'Was due yesterday';
    return 'Was due ' + fmtDate(ms, { day: 'numeric', month: 'short' });
  }
  const d = Math.round((startOfDayMs(ms) - startOfDayMs(now)) / MS_DAY);
  if (d === 0) return 'Today, ' + t;
  if (d === 1) return 'Tomorrow, ' + t;
  return fmtDate(ms, { weekday: 'short', day: 'numeric', month: 'short' }) + ', ' + t;
}
function fmtDueShort(ms, now) {
  if (ms == null) return 'No due date';
  if (ms < now) return 'Was due ' + relativeDay(ms, now).toLowerCase();
  return relativeDay(ms, now) + (startOfDayMs(ms) === startOfDayMs(now) || Math.abs(ms - now) < 36 * 3600000 ? ', ' + fmtTime(ms) : '');
}
function capFirst(v) { const x = String(v == null ? '' : v); return x ? x.charAt(0).toUpperCase() + x.slice(1) : x; }
function fmtReviewDue(dueAt, now) {
  if (!dueAt || dueAt <= now) return 'Due now';
  try { return capFirst(window.OnTaskSrs.plainLabel(dueAt, now)); } catch (e) { return 'Due soon'; }
}
function fmtMin(mins) {
  const n = Number(mins) || 0;
  if (n <= 0) return '0 min';
  if (n < 1) return 'Under 1 min';
  const total = Math.round(n);
  if (total >= 60) { const h = Math.floor(total / 60); const m = total % 60; return h + ' h' + (m ? ' ' + m + ' min' : ''); }
  return total + ' min';
}
function fmtMinShort(mins) { const n = Number(mins) || 0; if (n <= 0) return '0m'; const total = Math.round(n); return total >= 60 ? Math.floor(total / 60) + 'h ' + (total % 60) + 'm' : total + 'm'; }
function fmtFileSize(bytes) { const b = Number(bytes) || 0; if (b < 1024) return b + ' B'; if (b < 1048576) return Math.round(b / 1024) + ' KB'; return (b / 1048576).toFixed(1) + ' MB'; }
function statusClass(key) { return ({ todo: 'neutral', in_progress: 'info', submitted: 'wait', needs_work: 'warn', done: 'done' })[key] || 'neutral'; }
function minutesToClock(totalSeconds) { const s = Math.max(0, Math.ceil(totalSeconds)); const m = Math.floor(s / 60); return String(m).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
function localDatetimeValue(ms) {
  if (ms == null) return '';
  const d = new Date(ms); const p = n => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes());
}
function greeting(now) { const h = new Date(now).getHours(); if (h < 12) return 'Good morning'; if (h < 18) return 'Good afternoon'; return 'Good evening'; }
function priorityLabel(p) { return p === 'high' ? 'High priority' : p === 'low' ? 'Low priority' : 'Normal priority'; }
function intervalText(card, rating) { try { return window.OnTaskSrs.previewPlain(card.progress || {}, rating, nowMs()); } catch (e) { return ''; } }
function isSiteBlocked(host) {
  const h = String(host || '').toLowerCase().replace(/\.+$/, '');
  return (S.snap.data.settings.blockedSites || []).some(b => h === b || h.endsWith('.' + b));
}
function normalizeWebUrl(input) {
  let s = String(input || '').trim(); if (!s || /\s/.test(s)) return '';
  if (!/^[a-z][a-z0-9+.-]*:/i.test(s)) s = 'https://' + s;
  try { const u = new URL(s); if (u.protocol !== 'http:' && u.protocol !== 'https:') return ''; if (!u.hostname || /%/.test(u.hostname)) return ''; return u.toString(); } catch (e) { return ''; }
}
function hostOfUrl(url) { try { return new URL(url).hostname.toLowerCase(); } catch (e) { return ''; } }

/* ---------- icons ---------- */
const ICON_PATHS = {
  today: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2 12h2.2M19.8 12H22M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/>',
  week: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  review: '<rect x="7" y="4" width="13" height="16" rx="2.6"/><path d="M4 7.5v10.9A2.6 2.6 0 0 0 6.6 21H16"/><path d="M10.5 9.5h6M10.5 13h4"/>',
  progress: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  teacher: '<rect x="3" y="4" width="18" height="12" rx="2.4"/><path d="M7 20h10M12 16v4M8 9.2h8M8 12h5"/>',
  settings: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10M4 12h4M12 12h8"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/><circle cx="10" cy="12" r="2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  check: '<path d="M5 12.5l4.2 4.2L19 6.8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2.4"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  play: '<path d="M8 5.5v13l11-6.5-11-6.5z"/>',
  spark: '<path d="M12 2.5l2.1 6.1 6.4 3.4-6.4 3.4L12 21.5l-2.1-6.1L3.5 12l6.4-3.4L12 2.5z"/>',
  rotate: '<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v4.5h4.5"/>',
  link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l2.4-2.4a4.5 4.5 0 0 0-6.4-6.4L11 6.6"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-2.4 2.4a4.5 4.5 0 0 0 6.4 6.4l1.4-1.4"/>',
  file: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v5h4M10 13h5M10 17h5"/>',
  edit: '<path d="M4 20h4l11-11-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  book: '<path d="M3 5.5c3-1 6-1 9 .8 3-1.8 6-1.8 9-.8V19c-3-1-6-1-9 .8-3-1.8-6-1.8-9-.8z"/><path d="M12 6.3v13.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/>',
  moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2.2"/><path d="M8 20h8M12 16v4"/>',
  chevronLeft: '<path d="M14 6l-6 6 6 6"/>',
  chevronRight: '<path d="M10 6l6 6-6 6"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  switch: '<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>'
};
function icon(name, size, cls) {
  const p = ICON_PATHS[name] || '';
  return '<svg class="icon ' + (cls || '') + '" width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + p + '</svg>';
}
function logoMark(size) {
  const s = size || 32;
  return '<svg class="brand-mark" width="' + s + '" height="' + s + '" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><rect x="1.5" y="1.5" width="37" height="37" rx="11" fill="#F5F1E8"/><circle cx="20" cy="20" r="10.6" fill="none" stroke="#0E7A63" stroke-width="2.2"/><path d="M14.4 20.4l3.9 3.9 7.5-8.3" fill="none" stroke="#0B2A23" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

/* ---------- app shell ---------- */
function navItems() {
  const d = S.snap.derived, f = S.snap.flags;
  return [
    { view: 'today', label: 'Today', icon: 'today', group: 'Plan' },
    { view: 'planner', label: 'Planner', icon: 'target', group: 'Plan' },
    { view: 'week', label: 'Week', icon: 'week', group: 'Plan' },
    { view: 'lessons', label: 'Lessons', icon: 'book', group: 'Learn' },
    { view: 'pastpapers', label: 'Past papers', icon: 'file', group: 'Learn', hideMobile: true },
    { view: 'olympiad', label: 'Olympiad', icon: 'target', group: 'Learn' },
    { view: 'review', label: 'Review', icon: 'review', group: 'Learn', badge: d.dueCards.length || null },
    { view: 'progress', label: 'Progress', icon: 'progress', group: 'Learn' },
    { view: 'teacher', label: 'Teacher', icon: 'teacher', group: 'Class', lock: !f.teacherUnlocked }
  ];
}
function sidebarHtml() {
  const d = S.snap.derived, f = S.snap.flags, data = S.snap.data;
  const items = navItems();
  const todayStat = d.weekly.days[d.weekly.days.length - 1] || { focusMinutes: 0, cardsReviewed: 0 };
  const isSummary = UI.view === 'summary';
  const groups = ['Plan', 'Learn', 'Class'];
  let nav = '';
  groups.forEach(g => {
    nav += '<div class="nav-group"><p class="nav-label">' + g + '</p>';
    items.filter(i => i.group === g).forEach(i => {
      const active = !isSummary && UI.view === i.view;
      nav += '<button type="button" class="nav-item' + (active ? ' is-active' : '') + '" data-action="go" data-view="' + i.view + '"' + (active ? ' aria-current="page"' : '') + '>' +
        icon(i.icon, 20) + '<span class="nav-text">' + i.label + (i.lock ? ' <span class="nav-lock" aria-label="locked">' + icon('lock', 12) + '</span>' : '') + '</span>' +
        (i.badge ? '<span class="nav-badge" aria-label="' + i.badge + ' reviews due">' + i.badge + '</span>' : '') + '</button>';
    });
    nav += '</div>';
  });
  const settingsActive = UI.view === 'settings';
  return '<aside class="sidebar" aria-label="OnTask">' +
    '<div class="sidebar-head"><div class="brand">' + logoMark(34) + '<span class="brand-name">OnTask</span></div><p class="brand-sub">Study with intent.</p></div>' +
    '<nav class="nav" aria-label="Main navigation">' + nav + '</nav>' +
    '<div class="sidebar-foot">' +
      '<div class="side-card"><p class="side-card-label">Today</p><p class="side-card-value">' + fmtMin(todayStat.focusMinutes) + ' focused</p><p class="side-card-note">' + (todayStat.cardsReviewed ? todayStat.cardsReviewed + ' cards reviewed' : (d.dueCards.length ? d.dueCards.length + ' cards ready to review' : 'Reviews are ready when you are.')) + '</p></div>' +
      '<button type="button" class="nav-item nav-settings' + (settingsActive ? ' is-active' : '') + '" data-action="go" data-view="settings"' + (settingsActive ? ' aria-current="page"' : '') + '>' + icon('settings', 20) + '<span class="nav-text">Settings</span></button>' +
    '</div></aside>';
}
function mobileNavHtml() {
  const items = navItems().filter(i => !i.hideMobile), isSummary = UI.view === 'summary';
  return '<nav class="mobile-nav" aria-label="Main navigation">' + items.map(i => {
    const active = !isSummary && UI.view === i.view;
    return '<button type="button" class="mobile-nav-item' + (active ? ' is-active' : '') + '" data-action="go" data-view="' + i.view + '"' + (active ? ' aria-current="page"' : '') + '>' + icon(i.icon, 21) + '<span>' + i.label + '</span>' + (i.badge ? '<span class="mobile-badge">' + i.badge + '</span>' : '') + '</button>';
  }).join('') + '</nav>';
}
function mobileTopHtml() {
  return '<header class="mobile-top"><button type="button" class="mobile-brand" data-action="go" data-view="today" aria-label="OnTask, go to Today">' + logoMark(28) + '<span>OnTask</span></button>' +
    '<button type="button" class="icon-btn" data-action="go" data-view="settings" aria-label="Settings">' + icon('settings', 22) + '</button></header>';
}
function pageHead(eyebrow, title, lede, actions) {
  return '<header class="page-head"><div class="page-head-copy"><p class="eyebrow">' + eyebrow + '</p><h1 class="page-title">' + title + '</h1>' + (lede ? '<p class="lede">' + lede + '</p>' : '') + '</div>' + (actions ? '<div class="head-actions">' + actions + '</div>' : '') + '</header>';
}
function statusBadge(task) {
  return '<span class="badge is-' + statusClass(task.status) + '">' + esc(task.statusLabel) + '</span>';
}
function priorityDot(p) { return p === 'high' ? '<span class="prio prio-high" title="High priority"><span class="sr-only">High priority</span></span>' : p === 'low' ? '<span class="prio prio-low" title="Low priority"><span class="sr-only">Low priority</span></span>' : ''; }
function subjectChip(subject) { return subject ? '<span class="chip">' + esc(subject) + '</span>' : ''; }
function dueChip(task, now) {
  if (task.dueAt == null) return '<span class="chip chip-quiet">No due date</span>';
  return '<span class="chip' + (task.isOverdue ? ' chip-warn' : '') + '">' + icon('clock', 14) + esc(fmtDue(task.dueAt, now)) + '</span>';
}
function emptyState(title, text, actionHtml, iconName) {
  return '<div class="empty"><div class="empty-mark">' + icon(iconName || 'spark', 24) + '</div><h3 class="empty-title">' + esc(title) + '</h3><p class="empty-text">' + esc(text) + '</p>' + (actionHtml || '') + '</div>';
}

/* ---------- theme ---------- */
function applyTheme() {
  const pref = (S.snap && S.snap.data.settings.theme) || 'system';
  const root = document.documentElement;
  if (pref === 'system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', pref);
}

/* ---------- onboarding ---------- */
function initOnboard() { UI.onboard = { step: 1, code: null, error: '', fields: { studentName: '', className: '', teacherName: '' } }; }
function renderOnboarding() {
  if (!UI.onboard) initOnboard();
  const o = UI.onboard;
  let panel = '';
  if (o.step === 1) {
    panel = '<p class="eyebrow">Welcome</p><h1 class="onboard-title">One thing at a time.<br>Then the next thing.</h1>' +
      '<p class="onboard-lede">OnTask keeps your schoolwork, your review cards and a focus lock in one quiet place. During focus, only OnTask and the study apps you choose stay open.</p>' +
      '<ul class="onboard-points">' +
      '<li>' + icon('target', 20) + '<div><strong>Focus that holds.</strong><span>Other apps close. Listed sites stay blocked. The session stays in front.</span></div></li>' +
      '<li>' + icon('review', 20) + '<div><strong>Study that sticks.</strong><span>Learn, practise, recall, then review over time (1, 3, 7, 16, 35 and 60 days).</span></div></li>' +
      '<li>' + icon('teacher', 20) + '<div><strong>Work and feedback.</strong><span>Assignments, submissions and short feedback move by file. No account, no server.</span></div></li>' +
      '</ul>' +
      '<div class="onboard-actions"><button type="button" class="btn btn-light btn-lg" data-action="onboardStart" data-autofocus>Set up OnTask ' + icon('arrowRight', 18) + '</button><button type="button" class="btn btn-secondary btn-lg" data-action="onboardSample">Try a sample workspace</button><p class="onboard-small">Setup takes about a minute. Or skip it and try a small sample workspace first. Everything stays on this Mac. OnTask never plays sound.</p></div>';
  } else if (o.step === 2) {
    panel = '<p class="eyebrow">Step 2 of 3 · Your unlock code</p><h1 class="onboard-title">Write this code on paper.</h1>' +
      '<p class="onboard-lede">Give the paper to a study partner or your teacher. Do not keep a copy on this Mac. You need this code to end a session early, open Teacher view, and change focus rules.</p>' +
      '<div class="code-display" aria-label="Your unlock code" data-testid="setup-code">' + esc(o.code) + '</div>' +
      '<div class="code-instruction"><strong>This code is shown only during setup.</strong> After you confirm it, OnTask saves only a one-way fingerprint. It cannot show the code again later. If you lose the paper, there is no in-app recovery.</div>' +
      '<div class="onboard-actions"><button type="button" class="btn btn-light btn-lg" data-action="onboardWritten" data-autofocus>I have written it down ' + icon('arrowRight', 18) + '</button><button type="button" class="btn btn-ghost" data-action="onboardRestartCode">Make a new code</button></div>';
  } else {
    const f = o.fields;
    panel = '<p class="eyebrow">Step 3 of 3 · Check and name</p><h1 class="onboard-title">Type the code to check it.</h1>' +
      '<p class="onboard-lede">Then add your name. You can change the class name later.</p>' +
      '<form class="onboard-form" data-form="onboard" novalidate>' +
      '<div class="field"><label for="ob-code">Unlock code from your paper</label><input class="input code-input" id="ob-code" name="codeConfirm" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="20 letters and numbers" value="" data-autofocus required><p class="form-hint">Letters and numbers only. Dashes are optional.</p></div>' +
      '<div class="form-row"><div class="field"><label for="ob-name">Your name</label><input class="input" id="ob-name" name="studentName" type="text" maxlength="60" value="' + attr(f.studentName) + '" placeholder="Shaurjesh" required></div>' +
      '<div class="field"><label for="ob-class">Class</label><input class="input" id="ob-class" name="className" type="text" maxlength="80" value="' + attr(f.className) + '" placeholder="Year 11" required></div></div>' +
      '<div class="field"><label for="ob-teacher">Teacher (optional)</label><input class="input" id="ob-teacher" name="teacherName" type="text" maxlength="60" value="' + attr(f.teacherName) + '" placeholder="Ms Patel"></div>' +
      '<p class="form-error" role="alert" hidden></p>' +
      '<div class="onboard-actions"><button type="submit" class="btn btn-light btn-lg">Open OnTask ' + icon('arrowRight', 18) + '</button><button type="button" class="btn btn-ghost" data-action="onboardShowCode">Show the code again</button></div>' +
      '</form>';
  }
  const app = document.getElementById('app');
  app.innerHTML = '<div class="onboard"><div class="onboard-art"><div class="onboard-art-top">' + logoMark(38) + '<span>OnTask</span></div>' +
    '<div class="onboard-art-quote"><p class="onboard-quote">“Start with one thing.<br>Stay with it until the timer ends.”</p><p class="onboard-quote-note">A calm place to study, plan and remember.</p></div>' +
    '<div class="onboard-art-foot"><span>Local only</span><span>No accounts</span><span>No sound</span></div></div>' +
    '<div class="onboard-panel"><div class="onboard-card">' + panel + '</div><p class="onboard-step-label">' + (o.step === 2 ? 'Your code is not saved yet. It is saved only after you confirm it.' : '') + '</p></div></div>';
  if (o.error) { const e = app.querySelector('.form-error'); if (e) { e.textContent = o.error; e.hidden = false; } }
  document.getElementById('overlay-root').innerHTML = ''; document.getElementById('lock-root').innerHTML = '';
  document.body.classList.remove('lock-active', 'modal-open', 'is-mac');
  if (S.snap && S.snap.flags.isMac) document.body.classList.add('is-mac');
  document.getElementById('main') && document.getElementById('main').focus({ preventScroll: true });
}

/* ---------- Today ---------- */
function todayView() {
  const data = S.snap.data, d = S.snap.derived, now = d.now, f = S.snap.flags;
  const name = data.meta.studentName || 'there';
  const dueSoon = d.plan.dueToday.length + d.plan.overdue.length;
  const ledeBits = [];
  if (dueSoon) ledeBits.push(dueSoon + (dueSoon === 1 ? ' task needs a look today' : ' tasks need a look today'));
  if (d.dueCards.length) ledeBits.push(d.dueCards.length + (d.dueCards.length === 1 ? ' card is ready for review' : ' cards are ready for review'));
  const lede = ledeBits.length ? ledeBits.join(' · ') + '.' : 'A clear page. Choose one thing and begin.';
  const head = pageHead(fmtDateLong(now), greeting(now) + ', ' + esc(name) + '.', lede,
    d.tasks.length ? '<button type="button" class="btn btn-secondary" data-action="addTask">' + icon('plus', 18) + 'Add task</button>' : '');
  const sh = d.startHere;
  let hero;
  if (sh) {
    const ringMinutes = clampNum(Math.round(sh.estimateMin || 25), 5, 60);
    hero = '<section class="hero" aria-labelledby="start-here-title">' +
      '<div class="hero-copy"><p class="hero-kicker"><span class="hero-dot"></span>Start here</p>' +
      '<h2 class="hero-title" id="start-here-title">' + esc(sh.title) + '</h2>' +
      '<p class="hero-reason">' + esc(d.startHereReason) + '</p>' +
      '<div class="meta-row">' + subjectChip(sh.subject) + dueChip(sh, now) + '<span class="chip">' + icon('clock', 14) + fmtMin(sh.estimateMin) + ' planned</span></div>' +
      '<div class="hero-actions"><button type="button" class="btn btn-light btn-lg" data-action="openSessionSetup" data-task-id="' + attr(sh.id) + '">' + icon('play', 18) + 'Begin ' + ringMinutes + ' min focus</button>' +
      '<button type="button" class="btn btn-on-dark-ghost" data-action="openTask" data-task-id="' + attr(sh.id) + '">Open task ' + icon('arrowRight', 17) + '</button></div></div>' +
      '<div class="hero-art" aria-hidden="true"><div class="hero-ring"><span class="ring-number">' + ringMinutes + '</span><span class="ring-label">minute<br>sitting</span></div>' + icon('spark', 22, 'hero-spark') + '</div></section>';
  } else {
    hero = '<section class="hero hero-quiet"><div class="hero-copy"><p class="hero-kicker"><span class="hero-dot"></span>Start here</p><h2 class="hero-title" id="start-here-title">Nothing is waiting for you right now.</h2>' +
      '<p class="hero-reason">You are all caught up on focus work. Add your own task, or look over a few cards if they are due.</p>' +
      '<div class="hero-actions"><button type="button" class="btn btn-light btn-lg" data-action="addTask">' + icon('plus', 18) + 'Add your own task</button>' + (d.dueCards.length ? '<button type="button" class="btn btn-on-dark-ghost" data-action="startReview" data-mode="due">Review ' + d.dueCards.length + ' cards ' + icon('arrowRight', 17) + '</button>' : '') + '</div></div>' +
      '<div class="hero-art" aria-hidden="true"><div class="hero-ring hero-ring-quiet">' + icon('check', 40) + '</div></div></section>';
  }
  // Plan rows
  const load = d.plan.todayLoad || { minutes: 0, count: 0, overbooked: false };
  const loadWarning = load.overbooked ? '<div class="load-warning" role="status">' + icon('clock', 18) + '<div><strong>Today looks heavy: ' + fmtMin(load.minutes) + ' planned across ' + load.count + (load.count === 1 ? ' task' : ' tasks') + '.</strong><p>Pick one thing for now. Move or shorten another task if you can. A plan is a guide, not a test.</p></div></div>' : '';
  const rows = [];
  const seen = new Set(sh ? [sh.id] : []);
  const addTaskRow = (t, kicker, tone) => { if (!t || seen.has(t.id)) return; seen.add(t.id); rows.push('<li class="plan-row"><span class="plan-knot ' + tone + '" aria-hidden="true"></span><div class="plan-main"><p class="plan-meta">' + esc(kicker) + (t.subject ? ' · ' + esc(t.subject) : '') + '</p><button type="button" class="plan-title" data-action="openTask" data-task-id="' + attr(t.id) + '">' + esc(t.title) + '</button><div class="plan-tags">' + statusBadge(t) + '<span class="plan-small">' + icon('clock', 13) + fmtMin(t.estimateMin) + ' planned</span>' + (t.focusMinutes > 0 ? '<span class="plan-small">' + fmtMin(t.focusMinutes) + ' focused</span>' : '') + '</div></div><button type="button" class="icon-btn plan-go" data-action="openTask" data-task-id="' + attr(t.id) + '" aria-label="Open ' + attr(t.title) + '">' + icon('arrowRight', 18) + '</button></li>'); };
  d.plan.overdue.forEach(t => addTaskRow(t, 'Overdue · ' + fmtDue(t.dueAt, now), 'is-rust'));
  d.plan.dueToday.forEach(t => addTaskRow(t, 'Due ' + fmtDue(t.dueAt, now), 'is-amber'));
  d.plan.nextUp.forEach(t => addTaskRow(t, t.dueAt != null ? 'Due ' + fmtDueShort(t.dueAt, now) : 'No due date', 'is-teal'));
  (d.plan.noDueDate || []).forEach(t => addTaskRow(t, 'No due date', 'is-teal'));
  d.plan.revisionsToday.forEach(t => { if (rows.length < 6) rows.push('<li class="plan-row"><span class="plan-knot is-ink" aria-hidden="true"></span><div class="plan-main"><p class="plan-meta">Revision day</p><button type="button" class="plan-title" data-action="openTask" data-task-id="' + attr(t.id) + '">Look over ' + esc(t.title) + '</button><div class="plan-tags"><span class="plan-small">' + icon('rotate', 13) + 'A short review helps it stick</span></div></div><button type="button" class="icon-btn plan-go" data-action="openTask" data-task-id="' + attr(t.id) + '" aria-label="Open ' + attr(t.title) + '">' + icon('arrowRight', 18) + '</button></li>'); });
  if (d.dueCards.length) {
    rows.push('<li class="plan-row plan-row-review"><span class="plan-knot is-mint" aria-hidden="true"></span><div class="plan-main"><p class="plan-meta">Active recall</p><p class="plan-title-static">' + d.dueCards.length + (d.dueCards.length === 1 ? ' card is' : ' cards are') + ' ready to review</p><div class="plan-tags"><span class="plan-small">' + (d.mistakes.length ? d.mistakes.length + (d.mistakes.length === 1 ? ' mistake to fix' : ' mistakes to fix') + ' · ' : '') + 'Short and calm</span></div></div><button type="button" class="btn btn-secondary btn-sm" data-action="startReview" data-mode="due">Start review</button></li>');
  }
  if (!rows.length) rows.push('<li class="plan-empty">' + (sh ? 'Start Here above is your one task for now. Open it to add steps, or begin when you are ready.' : 'Nothing is scheduled for today. The evening review below is still a good way to close the day.') + '</li>');
  const planList = '<ol class="plan-list">' + rows.slice(0, 8).join('') + (rows.length > 8 ? '<li class="plan-more"><button type="button" class="text-link" data-action="go" data-view="week">View all ' + rows.length + ' tasks in Week ' + icon('arrowRight', 14) + '</button></li>' : '') + '</ol>';
  const interleave = d.interleave ? '<section class="interleave"><div class="interleave-icon">' + icon('switch', 22) + '</div><div class="interleave-copy"><p class="eyebrow">Switch it up</p><p>' + esc(d.interleave.text) + ' Changing topic gives your memory a fresh start.</p></div><button type="button" class="btn btn-secondary btn-sm" data-action="openTask" data-task-id="' + attr(d.interleave.second.id) + '">Open ' + esc(d.interleave.second.subject || 'next task') + '</button></section>' : '';
  // Side
  const w = d.weekly.thisWeek, todayStat = d.weekly.days[d.weekly.days.length - 1];
  const maxDay = Math.max(1, ...d.weekly.days.map(x => x.focusMinutes));
  const bars = d.weekly.days.map(x => '<div class="mini-bar' + (x.isToday ? ' is-today' : '') + '" title="' + esc(x.label + ': ' + fmtMin(x.focusMinutes)) + '"><span class="mini-bar-fill" style="height:' + Math.max(4, Math.round((x.focusMinutes / maxDay) * 100)) + '%"></span><span class="mini-bar-label">' + esc(x.label.slice(0, 1)) + '</span></div>').join('');
  const upcoming = d.tasks.filter(t => t.nextRevisionAt && t.nextRevisionAt >= now && t.status === 'done').sort((a, b) => a.nextRevisionAt - b.nextRevisionAt).slice(0, 2);
  const eveningReady = now >= d.plan.eveningReview.at;
  const side = '<aside class="today-side" aria-label="Today at a glance">' +
    (d.planner ? plannerTodayCardHtml(d.planner, d.plannerToday, true) : '') +
    '<section class="card glance-card"><div class="card-head"><h2 class="section-title">This week</h2><button type="button" class="text-link" data-action="go" data-view="progress">Progress ' + icon('arrowRight', 14) + '</button></div>' +
    '<div class="stat-grid"><div class="stat"><p class="stat-label">Focused</p><p class="stat-value">' + esc(fmtMin(w.focusMinutes)) + '</p></div><div class="stat"><p class="stat-label">Cards reviewed</p><p class="stat-value">' + w.cardsReviewed + '</p></div><div class="stat"><p class="stat-label">Steps done</p><p class="stat-value">' + w.stepsDone + '</p></div><div class="stat"><p class="stat-label">Stepped in</p><p class="stat-value">' + w.leaves + '</p></div></div>' +
    '<div class="mini-bars" role="img" aria-label="Focus minutes over the last seven days">' + bars + '</div><p class="chart-caption">Today: ' + esc(fmtMin(todayStat.focusMinutes)) + ' focused' + (todayStat.leaves ? ' · OnTask stepped in ' + todayStat.leaves + (todayStat.leaves === 1 ? ' time' : ' times') : '') + '</p>' +
    (upcoming.length ? '<div class="glance-upcoming"><p class="eyebrow">Next revision</p>' + upcoming.map(t => '<button type="button" class="upcoming-row" data-action="openTask" data-task-id="' + attr(t.id) + '"><span>' + esc(t.title) + '</span><small>' + esc(fmtDate(t.nextRevisionAt, { weekday: 'short', day: 'numeric', month: 'short' })) + '</small></button>').join('') + '</div>' : '') +
    '</section>' +
    '<section class="card evening-card"><p class="eyebrow">' + (eveningReady ? 'Ready now' : 'Tonight · 19:00') + '</p><h2 class="evening-title">A short evening review</h2><p class="evening-text">' + esc(d.plan.eveningReview.text) + ' Ten quiet minutes is enough.</p>' +
    (d.cards.length ? '<button type="button" class="btn btn-secondary" data-action="startReview" data-mode="evening">' + icon('review', 18) + 'Start 10 min review</button>' : '<button type="button" class="btn btn-secondary" data-action="openHowCards">How cards work</button>') +
    '<p class="evening-foot">' + d.cards.length + ' cards in your deck · ' + d.mistakes.length + ' to fix</p></section>' +
    '<section class="card calm-card"><div class="calm-line" aria-hidden="true"></div><p class="calm-quote">One thing at a time. The timer can hold the rest.</p></section>' +
    '</aside>';
  const sampleBanner = data.meta.isSample ? '<div class="sample-banner" role="status">' + icon('spark', 18) + '<div><strong>This is a sample workspace.</strong><p>Try anything. The sample unlock code is <code>' + SAMPLE_CODE + '</code>. Set up your own workspace in Settings when you are ready.</p></div><button type="button" class="btn btn-secondary btn-sm" data-action="go" data-view="settings">Settings</button></div>' : '';
  const body = '<div class="page today-page">' + head + sampleBanner + loadWarning +
    '<div class="today-grid"><div class="today-main">' + hero +
    '<section class="section"><div class="section-head"><h2 class="section-title">Today’s plan</h2><p class="section-note">Short and in order. Change it if your day changes.</p></div>' + planList + interleave + '</section></div>' + side + '</div></div>';
  return body;
}

/* ---------- Week ---------- */
function weekData(offset) {
  const d = S.snap.derived, now = d.now;
  const base = d.weekly.weekStart;
  const weekStart = base + offset * 7 * MS_DAY;
  const days = [];
  const nowKey = dateKey(now);
  for (let i = 0; i < 7; i++) {
    const start = weekStart + i * MS_DAY, end = start + MS_DAY;
    const key = dateKey(start + 12 * 3600000);
    days.push({ start, key, name: new Date(start).toLocaleDateString('en-GB', { weekday: 'short' }), longName: new Date(start).toLocaleDateString('en-GB', { weekday: 'long' }), num: new Date(start).getDate(), isToday: key === nowKey, tasks: [], revisions: [], reviews: (d.weekly.reviewsByDate[key] || 0), focusMinutes: (d.weekly.focusByDate[key] && d.weekly.focusByDate[key].focusMinutes) || 0, load: (d.plan.dayLoad && d.plan.dayLoad[key]) || null });
  }
  const dayByKey = {}; days.forEach(day => { dayByKey[day.key] = day; });
  d.tasks.forEach(t => {
    if (t.dueAt != null) { const k = dateKey(t.dueAt); if (dayByKey[k]) dayByKey[k].tasks.push(t); }
    if (t.nextRevisionAt != null) { const k = dateKey(t.nextRevisionAt); if (dayByKey[k]) dayByKey[k].revisions.push(t); }
  });
  return { weekStart, weekEnd: weekStart + 6 * MS_DAY, days };
}
function weekTaskHtml(t, now, compact) {
  return '<button type="button" class="week-task' + (t.status === 'done' ? ' is-done' : '') + ' is-' + statusClass(t.status) + '" data-action="openTask" data-task-id="' + attr(t.id) + '">' +
    '<span class="week-task-top">' + (t.dueAt != null ? '<span class="week-task-time">' + esc(fmtTime(t.dueAt)) + '</span>' : '<span class="week-task-time">Task</span>') + priorityDot(t.priority) + '</span>' +
    '<span class="week-task-title">' + esc(t.title) + '</span>' +
    '<span class="week-task-meta">' + (t.subject ? esc(t.subject) + ' · ' : '') + fmtMin(t.estimateMin) + ' · ' + esc(t.statusLabel) + '</span></button>';
}
function weekDayItemsHtml(day, now) {
  let html = '';
  if (day.load && day.load.overbooked) html += '<p class="week-overbooked">' + icon('clock', 14) + 'Heavy day · ' + fmtMin(day.load.minutes) + ' planned</p>';
  day.tasks.forEach(t => { html += weekTaskHtml(t, now); });
  day.revisions.forEach(t => { html += '<button type="button" class="week-item week-item-revision" data-action="openTask" data-task-id="' + attr(t.id) + '"><span class="week-item-icon">' + icon('rotate', 15) + '</span><span><strong>Revise ' + esc(t.title) + '</strong><small>Review day</small></span></button>'; });
  if (day.reviews > 0) {
    const reviewInner = '<span class="week-item-icon">' + icon('review', 15) + '</span><span><strong>' + day.reviews + (day.reviews === 1 ? ' card review' : ' card reviews') + '</strong><small>' + (day.isToday ? 'About ' + Math.max(3, day.reviews * 2) + ' min' : 'Due on this day') + '</small></span>';
    html += day.isToday ? '<button type="button" class="week-item week-item-review" data-action="go" data-view="review">' + reviewInner + '</button>' : '<div class="week-item week-item-review">' + reviewInner + '</div>';
  }
  if (!html) html = '<p class="week-empty">Nothing due.</p>';
  return html;
}
function weekView() {
  const d = S.snap.derived, now = d.now;
  const wk = weekData(UI.weekOffset);
  const range = fmtDate(wk.weekStart, { day: 'numeric', month: 'short' }) + ' – ' + fmtDate(wk.weekEnd, { day: 'numeric', month: 'short', year: new Date(wk.weekStart).getFullYear() !== new Date(now).getFullYear() || new Date(wk.weekEnd).getFullYear() !== new Date(now).getFullYear() ? 'numeric' : undefined });
  const head = pageHead(UI.weekOffset === 0 ? 'This week' : 'Week view', 'Week', 'Seven days at a glance. Pick a day, or move a small step forward.',
    '<div class="week-nav" role="group" aria-label="Change week"><button type="button" class="icon-btn" data-action="weekPrev" aria-label="Previous week">' + icon('chevronLeft', 20) + '</button><button type="button" class="btn btn-secondary btn-sm" data-action="weekToday"' + (UI.weekOffset === 0 ? ' disabled' : '') + '>This week</button><button type="button" class="icon-btn" data-action="weekNext" aria-label="Next week">' + icon('chevronRight', 20) + '</button></div>' +
    '<button type="button" class="btn btn-primary" data-action="addTask">' + icon('plus', 18) + 'Add task</button>');
  const boardCols = wk.days.map(day => '<section class="week-col' + (day.isToday ? ' is-today' : '') + '" aria-label="' + esc(day.longName + ' ' + day.num) + '">' +
    '<header class="week-col-head"><div><p class="week-day-name">' + esc(day.name) + '</p><p class="week-day-num">' + day.num + '</p></div>' + (day.isToday ? '<span class="today-pill">Today</span>' : '') + '</header>' +
    '<p class="week-focus">' + (day.load && day.load.minutes ? fmtMin(day.load.minutes) + ' planned' : '&nbsp;') + (day.focusMinutes > 0 ? (day.load && day.load.minutes ? ' · ' : '') + fmtMin(day.focusMinutes) + ' focused' : '') + '</p>' +
    '<div class="week-items">' + weekDayItemsHtml(day, now) + '</div></section>').join('');
  const agenda = wk.days.map(day => '<section class="agenda-day' + (day.isToday ? ' is-today' : '') + '"><header class="agenda-day-head"><span class="agenda-day-name">' + esc(day.longName) + ' ' + day.num + '</span><span class="agenda-day-focus">' + (day.focusMinutes > 0 ? fmtMin(day.focusMinutes) + ' focused' : '') + '</span></header><div class="agenda-items">' + weekDayItemsHtml(day, now) + '</div></section>').join('');
  const unscheduled = d.tasks.filter(t => t.dueAt == null && t.status !== 'done' && t.nextRevisionAt == null);
  const unschedHtml = unscheduled.length ? '<section class="section week-unscheduled"><div class="section-head"><h2 class="section-title">No due date</h2><p class="section-note">These are ready when you are.</p></div><div class="unscheduled-list">' + unscheduled.map(t => '<button type="button" class="unscheduled-item" data-action="openTask" data-task-id="' + attr(t.id) + '">' + statusBadge(t) + '<span>' + esc(t.title) + '</span>' + (t.subject ? '<small>' + esc(t.subject) + '</small>' : '') + '</button>').join('') + '</div></section>' : '';
  const hasAnything = wk.days.some(day => day.tasks.length || day.revisions.length || day.reviews);
  return '<div class="page week-page">' + head +
    '<section class="week-card"><div class="week-card-head"><p class="week-range">' + esc(range) + '</p><p class="week-summary">' + (hasAnything ? 'Tasks, revisions and reviews for the week.' : 'No tasks or reviews fall in this week.') + '</p></div>' +
    '<div class="week-board">' + boardCols + '</div><div class="week-agenda">' + agenda + '</div></section>' + unschedHtml + '</div>';
}

/* ---------- Review ---------- */
function dueLabelForCard(c) { return fmtReviewDue(c.progress.dueAt, S.snap.derived.now); }
function stageDots(card) {
  const stage = Math.min(5, Math.max(0, card.progress.stage || 0));
  return '<span class="stage-dots" aria-label="Review stage ' + Math.min(stage + 1, 6) + ' of 6">' + [0, 1, 2, 3, 4, 5].map(i => '<span class="stage-dot' + (i < stage ? ' is-filled' : i === stage ? ' is-now' : '') + '"></span>').join('') + '</span>';
}
function reviewView() {
  const d = S.snap.derived, now = d.now, cards = d.cards;
  const w = d.weekly.thisWeek;
  const head = pageHead('Active recall', 'Review', 'Close the book first. Try to remember. Then check.',
    (cards.length ? '<button type="button" class="btn btn-primary" data-action="startReview" data-mode="' + (d.dueCards.length ? 'due' : 'all') + '">' + icon('play', 18) + (d.dueCards.length ? 'Start review · ' + d.dueCards.length + ' due' : 'Review all cards') + '</button>' : '') +
    (d.mistakes.length ? '<button type="button" class="btn btn-secondary" data-action="startReview" data-mode="mistakes">' + icon('rotate', 18) + 'Fix mistakes · ' + d.mistakes.length + '</button>' : ''));
  if (!cards.length) {
    return '<div class="page review-page">' + head + emptyState('No flashcards yet.', 'Open a task and add a card in the Recall tab. One small question on the front, one clear answer on the back.', '<button type="button" class="btn btn-primary" data-action="go" data-view="today">Go to Today</button>', 'review') + '</div>';
  }
  const stats = '<section class="stat-band" aria-label="Review facts"><div class="stat-tile"><p class="stat-label">Due now</p><p class="stat-value">' + d.dueCards.length + '</p><p class="stat-note">' + (d.dueCards.length ? 'Start with these' : 'You are up to date') + '</p></div><div class="stat-tile"><p class="stat-label">Mistakes to fix</p><p class="stat-value">' + d.mistakes.length + '</p><p class="stat-note">' + (d.mistakes.length ? 'From missed cards' : 'None waiting') + '</p></div><div class="stat-tile"><p class="stat-label">Still confusing</p><p class="stat-value">' + d.confusingCards.length + '</p><p class="stat-note">' + (d.confusingCards.length ? 'Marked by you' : 'None marked') + '</p></div><div class="stat-tile"><p class="stat-label">Needs re-teaching</p><p class="stat-value">' + d.reteachCards.length + '</p><p class="stat-note">' + (d.reteachCards.length ? 'Missed 3 times in a row' : 'None flagged') + '</p></div></section>' +
    '<p class="review-deck-line">' + cards.length + (cards.length === 1 ? ' card' : ' cards') + ' in your deck · ' + w.cardsReviewed + ' reviewed this week</p>';
  let mistakes = '';
  if (d.mistakes.length) {
    mistakes = '<section class="card mistakes-card"><div class="card-head"><div><p class="eyebrow">Mistakes to fix</p><h2 class="section-title">' + d.mistakes.length + (d.mistakes.length === 1 ? ' card to see again' : ' cards to see again') + '</h2></div><button type="button" class="btn btn-secondary" data-action="startReview" data-mode="mistakes">' + icon('rotate', 18) + 'Practice mistakes</button></div>' +
      '<p class="section-copy">A missed card is not a failure. It is a signal to bring it back sooner. Answer it well and it leaves this list.</p>' +
      '<ul class="mistake-list">' + d.mistakes.map(c => '<li class="mistake-row"><span class="mistake-dot" aria-hidden="true"></span><div><p class="mistake-front">' + esc(c.front) + '</p><p class="mistake-meta">' + esc(c.assignmentTitle) + ' · missed ' + esc(fmtDate(c.progress.mistakeAt, { day: 'numeric', month: 'short' })) + '</p></div><button type="button" class="btn btn-quiet btn-sm" data-action="startReview" data-mode="card" data-card-id="' + attr(c.id) + '">See card</button></li>').join('') + '</ul></section>';
  }
  const flagCard = (c, kind) => {
    const worked = c.assignmentWorkedExample || c.assignmentExplanation || 'No worked example yet. Open the task and add one in the Learn tab.';
    const action = kind === 'confusing'
      ? '<button type="button" class="btn btn-secondary btn-sm" data-action="toggleConfusing" data-card-id="' + attr(c.id) + '" data-set="0">I understand it now</button>'
      : '<button type="button" class="btn btn-secondary btn-sm" data-action="resolveReteach" data-card-id="' + attr(c.id) + '" data-done="1">I have re-read the worked example</button>';
    return '<li class="flag-row"><div class="flag-main"><p class="flag-front">' + esc(c.front) + '</p><p class="flag-meta">' + esc(c.assignmentTitle) + (c.assignmentSubject ? ' · ' + esc(c.assignmentSubject) : '') + '</p>' +
      '<div class="flag-worked"><p class="flag-label">Worked example</p><p>' + esc(worked) + '</p></div>' +
      (c.reason ? '<p class="flag-reason"><strong>Why the answer is right:</strong> ' + esc(c.reason) + '</p>' : '') +
      '<div class="flag-actions"><button type="button" class="btn btn-quiet btn-sm" data-action="startReview" data-mode="card" data-card-id="' + attr(c.id) + '">Review card</button>' + action + '</div></div></li>';
  };
  let confusingSection = '';
  if (d.confusingCards.length) {
    confusingSection = '<section class="card flags-card"><div class="card-head"><div><p class="eyebrow">Still confusing</p><h2 class="section-title">' + d.confusingCards.length + (d.confusingCards.length === 1 ? ' card you marked as confusing' : ' cards you marked as confusing') + '</h2></div><button type="button" class="btn btn-secondary" data-action="startReview" data-mode="confusing">' + icon('review', 18) + (d.confusingCards.length === 1 ? 'Review this card' : 'Review these ' + d.confusingCards.length) + '</button></div>' +
      '<p class="section-copy">Read the worked example for each idea. When it makes sense, mark it clear. You can mark any card as still confusing from its answer.</p>' +
      '<ul class="flag-list">' + d.confusingCards.map(c => flagCard(c, 'confusing')).join('') + '</ul></section>';
  }
  let reteachSection = '';
  if (d.reteachCards.length) {
    reteachSection = '<section class="card flags-card flags-reteach"><div class="card-head"><div><p class="eyebrow">Needs re-teaching</p><h2 class="section-title">' + d.reteachCards.length + (d.reteachCards.length === 1 ? ' card to re-teach' : ' cards to re-teach') + '</h2></div><button type="button" class="btn btn-secondary" data-action="startReview" data-mode="reteach">' + icon('rotate', 18) + (d.reteachCards.length === 1 ? 'Review this card' : 'Review these ' + d.reteachCards.length) + '</button></div>' +
      '<p class="section-copy">You missed ' + (d.reteachCards.length === 1 ? 'this card' : 'these cards') + ' 3 times in a row. That means the idea needs re-teaching, not just a sooner review. Read the worked example again, then mark it done. It stays here until you do.</p>' +
      '<ul class="flag-list">' + d.reteachCards.map(c => flagCard(c, 'reteach')).join('') + '</ul></section>';
  }
  // due groups
  let dueSection = '';
  if (d.dueCards.length) {
    const groups = {};
    d.dueCards.forEach(c => { (groups[c.assignmentId] = groups[c.assignmentId] || { title: c.assignmentTitle, subject: c.assignmentSubject, cards: [] }).cards.push(c); });
    dueSection = '<section class="section"><div class="section-head"><h2 class="section-title">Ready now</h2><p class="section-note">' + d.dueCards.length + (d.dueCards.length === 1 ? ' card' : ' cards') + ' · about ' + Math.max(2, d.dueCards.length * 2) + ' minutes</p></div><div class="task-groups">' +
      Object.keys(groups).map(id => { const g = groups[id]; return '<article class="card task-group"><div class="task-group-head"><div><p class="eyebrow">' + esc(g.subject || 'Review') + '</p><h3 class="task-group-title">' + esc(g.title) + '</h3></div><button type="button" class="btn btn-secondary btn-sm" data-action="startReview" data-mode="assignmentDue" data-assignment-id="' + attr(id) + '">Review these ' + g.cards.length + '</button></div><ul class="card-list">' + g.cards.map(c => '<li class="card-mini"><span class="card-mini-front">' + esc(c.front) + '</span><span class="due-pill">' + esc(dueLabelForCard(c)) + '</span></li>').join('') + '</ul></article>'; }).join('') + '</div></section>';
  } else {
    dueSection = '<section class="section"><div class="card calm-done"><div class="calm-done-mark">' + icon('check', 24) + '</div><div><h2 class="section-title">No reviews are due right now.</h2><p class="section-copy">The next cards return when they are ready. You can still review all cards if you want a warm-up.</p></div><button type="button" class="btn btn-secondary" data-action="startReview" data-mode="all">Review all cards</button></div></section>';
  }
  // all groups
  const allGroups = {};
  cards.forEach(c => { (allGroups[c.assignmentId] = allGroups[c.assignmentId] || { title: c.assignmentTitle, subject: c.assignmentSubject, cards: [] }).cards.push(c); });
  const allHtml = '<section class="section"><div class="section-head"><h2 class="section-title">All cards</h2><p class="section-note">Reviews over time: 1, 3, 7, 16, 35 and 60 days. Hard comes back sooner; Easy moves further.</p></div><div class="task-groups">' +
    Object.keys(allGroups).map(id => { const g = allGroups[id]; return '<details class="card deck-group"' + (g.cards.some(c => (c.progress.stage || 0) > 0) || g.cards.length <= 2 ? ' open' : '') + '><summary class="deck-summary"><span><span class="eyebrow">' + esc(g.subject || 'Review') + '</span><span class="deck-title">' + esc(g.title) + '</span></span><span class="deck-count">' + g.cards.length + ' cards</span></summary><ul class="card-list">' + g.cards.map(c => '<li class="card-mini card-mini-deck"><div class="deck-card-copy"><span class="card-mini-front">' + esc(c.front) + '</span><span class="card-mini-back">' + esc(c.back) + '</span></div><div class="deck-card-meta">' + stageDots(c) + (c.progress.reteach ? '<span class="due-pill is-reteach">Re-teach</span>' : '') + (c.progress.confusing ? '<span class="due-pill is-confusing">Still confusing</span>' : '') + '<span class="due-pill' + (c.progress.mistake ? ' is-mistake' : '') + '">' + (c.progress.mistake ? 'Mistake · ' : '') + esc(dueLabelForCard(c)) + '</span><button type="button" class="btn btn-quiet btn-sm" data-action="startReview" data-mode="card" data-card-id="' + attr(c.id) + '">Review card</button></div></li>').join('') + '</ul></details>'; }).join('') + '</div></section>';
  return '<div class="page review-page">' + head + stats + reteachSection + confusingSection + mistakes + dueSection + allHtml + '</div>';
}

/* ---------- Progress ---------- */
function barsSvg(days) {
  const max = Math.max(1, ...days.map(x => x.focusMinutes));
  return '<div class="chart" role="img" aria-label="Focus minutes for each of the last seven days">' + days.map(x => '<div class="chart-col' + (x.isToday ? ' is-today' : '') + '"><span class="chart-value">' + (x.focusMinutes > 0 ? Math.round(x.focusMinutes) + 'm' : '') + '</span><div class="chart-track"><div class="chart-bar" style="height:' + Math.max(3, Math.round((x.focusMinutes / max) * 100)) + '%"></div></div><span class="chart-label">' + esc(x.label) + (x.isToday ? ' · today' : '') + '</span></div>').join('') + '</div>';
}
function progressView() {
  const data = S.snap.data, d = S.snap.derived, now = d.now, w = d.weekly.thisWeek, prev = d.weekly.prevWeek;
  const head = pageHead('Progress', 'Your progress', 'Facts about your focus and recall. They help you plan the next step.',
    '<button type="button" class="btn btn-secondary" data-action="exportPack" data-kind="work">' + icon('file', 18) + 'Export work pack</button>');
  const compare = (cur, last, unit) => { if (!last) return 'Last week: none yet'; if (cur === last) return 'Same as last week'; return Math.round(Math.abs(cur - last)) + ' ' + unit + (cur > last ? ' more' : ' less') + ' than last week'; };
  const summary = '<section class="stat-band" aria-label="This week"><div class="stat-tile stat-tile-lead"><p class="stat-label">Focused this week</p><p class="stat-value">' + esc(fmtMin(w.focusMinutes)) + '</p><p class="stat-note">' + esc(compare(w.focusMinutes, prev.focusMinutes, 'min')) + '</p></div><div class="stat-tile"><p class="stat-label">Cards reviewed</p><p class="stat-value">' + w.cardsReviewed + '</p><p class="stat-note">' + esc(compare(w.cardsReviewed, prev.cardsReviewed, 'cards')) + '</p></div><div class="stat-tile"><p class="stat-label">Steps done</p><p class="stat-value">' + w.stepsDone + '</p><p class="stat-note">' + esc(compare(w.stepsDone, prev.stepsDone, 'steps')) + '</p></div><div class="stat-tile"><p class="stat-label">Stepped in</p><p class="stat-value">' + w.leaves + '</p><p class="stat-note">' + w.sessions + (w.sessions === 1 ? ' focus session' : ' focus sessions') + ' this week</p></div></section>';
  const chart = '<section class="card chart-card"><div class="card-head"><div><p class="eyebrow">Last seven days</p><h2 class="section-title">Time on task</h2></div><p class="chart-total">' + esc(fmtMin(d.weekly.days.reduce((s, x) => s + x.focusMinutes, 0))) + ' total</p></div>' + barsSvg(d.weekly.days) + '<p class="chart-caption">Focus minutes count time with OnTask or a study app in front. “Stepped in” counts each time OnTask blocked another app or site. It is a fact, not a mark.</p></section>';
  const rows = d.tasks.map(t => {
    const raw = rawTask(t.id);
    const sub = t.submissionId ? submissionById(t.submissionId) : null;
    return '<article class="card progress-row"><div class="progress-row-head"><div><p class="eyebrow">' + esc(t.subject || (t.source === 'self' ? 'My task' : 'Classwork')) + '</p><h3 class="progress-row-title"><button type="button" class="link-title" data-action="openTask" data-task-id="' + attr(t.id) + '">' + esc(t.title) + '</button></h3></div>' + statusBadge(t) + '</div>' +
      '<div class="metric-row"><div class="metric"><p class="metric-label">Focus</p><p class="metric-value">' + esc(fmtMin(t.focusMinutes)) + '</p><p class="metric-sub">' + t.sessionCount + (t.sessionCount === 1 ? ' session' : ' sessions') + ' · ' + fmtMin(t.estimateMin) + ' planned</p></div><div class="metric"><p class="metric-label">Cards reviewed</p><p class="metric-value">' + t.reviewedCards + ' / ' + t.cardsTotal + '</p><p class="metric-sub">' + (t.mistakesCount ? t.mistakesCount + ' to fix' : t.dueCardsCount ? t.dueCardsCount + ' due now' : 'No cards due') + '</p></div><div class="metric"><p class="metric-label">Steps done</p><p class="metric-value">' + t.stepsDoneCount + ' / ' + t.stepsTotal + '</p><p class="metric-sub">' + (t.nextRevisionAt ? 'Next revision ' + fmtDate(t.nextRevisionAt, { day: 'numeric', month: 'short' }) : 'No revision set') + '</p></div><div class="metric"><p class="metric-label">Stepped in</p><p class="metric-value">' + t.leaveCount + '</p><p class="metric-sub">' + (t.lastSessionAt ? 'Last focus ' + relativeDay(t.lastSessionAt, now) : 'No focus yet') + '</p></div></div>' +
      '<div class="compare" aria-label="Estimated ' + t.estimateMin + ' minutes, focused ' + Math.round(t.focusMinutes) + ' minutes, ' + (t.estimateDiffMin > 0 ? Math.round(t.estimateDiffMin) + ' minutes more than planned' : t.estimateDiffMin < 0 ? Math.round(-t.estimateDiffMin) + ' minutes less than planned' : 'on estimate') + '"><div class="compare-row"><span>Estimate</span><div class="compare-track"><div class="compare-fill is-estimate" style="width:' + Math.min(100, Math.max(3, (t.estimateMin / Math.max(t.estimateMin, t.focusMinutes, 1)) * 100)) + '%"></div></div><strong>' + fmtMin(t.estimateMin) + '</strong></div><div class="compare-row"><span>Focused</span><div class="compare-track"><div class="compare-fill is-focus" style="width:' + Math.min(100, Math.max(t.focusMinutes > 0 ? 3 : 0, (t.focusMinutes / Math.max(t.estimateMin, t.focusMinutes, 1)) * 100)) + '%"></div></div><strong>' + fmtMin(t.focusMinutes) + '</strong></div></div>' +
      '<p class="compare-diff">' + (t.sessionCount === 0 ? 'No focus time yet, so there is nothing to compare.' : t.estimateDiffMin > 0 ? 'That is ' + fmtMin(t.estimateDiffMin) + ' more than planned. Big tasks often take longer. Use it to adjust your next estimate.' : t.estimateDiffMin < 0 ? 'That is ' + fmtMin(-t.estimateDiffMin) + ' less than planned. You may have stopped early, or the task was smaller than you thought.' : 'That matches your estimate. Nice planning.') + '</p>' +
      (!sub ? '' : '<p class="progress-note">' + (sub.mark === 'done' ? 'Marked done. ' : sub.mark === 'needs_work' ? 'Needs another look. ' : 'Waiting for feedback. ') + (sub.nextRevisionAt ? 'Next revision ' + fmtDate(sub.nextRevisionAt, { weekday: 'short', day: 'numeric', month: 'short' }) + '.' : '') + '</p>') +
      '</article>';
  }).join('');
  const sessions = data.sessions.slice().sort((a, b) => b.endedAt - a.endedAt).slice(0, 4);
  const recent = sessions.length ? '<section class="section"><div class="section-head"><h2 class="section-title">Recent focus sessions</h2><p class="section-note">Open a recap to see what happened, without judgement.</p></div><div class="card session-list">' + sessions.map(s => { const t = d.tasks.find(x => x.id === s.assignmentId); return '<div class="session-row"><div class="session-main"><p class="session-title">' + esc(t ? t.title : 'Task') + '</p><p class="session-meta">' + esc(fmtDate(s.endedAt, { weekday: 'short', day: 'numeric', month: 'short' })) + ' · ' + esc(fmtTime(s.endedAt)) + ' · ' + fmtMin(s.focusMinutes) + ' focused · OnTask stepped in ' + s.leaveCount + (s.leaveCount === 1 ? ' time' : ' times') + (s.endReason === 'early' ? ' · ended early' : '') + '</p></div><div class="session-score"><span>' + (s.actualSeconds < 120 ? '—' : s.score) + '</span><small>' + (s.actualSeconds < 120 ? 'too short' : 'focus score') + '</small></div><button type="button" class="btn btn-quiet btn-sm" data-action="openSummary" data-session-id="' + attr(s.id) + '">Recap ' + icon('arrowRight', 15) + '</button></div>'; }).join('') + '</div></section>' : '';
  const planned = w.plannedMinutes || 0, actual = w.focusMinutes || 0, diff = Math.round((actual - planned) * 10) / 10;
  const check = d.weekly.weekCheck || null;
  const selfCheck = '<section class="card weekly-check"><div class="card-head"><div><p class="eyebrow">Weekly self-check</p><h2 class="section-title">Planned time and real focus</h2></div><span class="badge ' + (diff >= 0 ? 'is-done' : 'is-wait') + '">' + (planned ? (diff >= 0 ? fmtMin(diff) + ' more' : fmtMin(-diff) + ' less') : 'No sessions yet') + '</span></div>' +
    '<div class="check-grid"><div class="check-stat"><p class="stat-label">Planned in sessions</p><p class="check-value">' + fmtMin(planned) + '</p><p class="stat-note">' + w.sessions + (w.sessions === 1 ? ' session' : ' sessions') + ' this week</p></div><div class="check-stat"><p class="stat-label">Actual focus</p><p class="check-value">' + fmtMin(actual) + '</p><p class="stat-note">Time with OnTask or a study app in front</p></div><div class="check-stat"><p class="stat-label">Task estimates due</p><p class="check-value">' + fmtMin(w.plannedTaskMinutes || 0) + '</p><p class="stat-note">Open tasks due this week</p></div></div>' +
    '<p class="section-copy">' + (planned ? (diff >= 0 ? 'You focused ' + fmtMin(diff) + ' more than you planned across your sessions.' : 'You focused ' + fmtMin(-diff) + ' less than you planned across your sessions. That is useful information, not a mark against you.') : 'Finish a focus session to compare planned time with real focus time.') + '</p>' +
    '<form class="weekly-check-form" data-form="weeklyCheck" novalidate><label for="weekly-note">One thing that helped or got in the way this week</label><div class="inline-form"><input class="input" id="weekly-note" name="note" type="text" maxlength="600" value="' + attr(check ? check.note : '') + '" placeholder="For example: my phone stayed in another room."><button type="submit" class="btn btn-secondary">Save check</button></div><p class="form-hint">' + (check && check.savedAt ? 'Saved ' + esc(fmtDate(check.savedAt, { weekday: 'short', day: 'numeric', month: 'short' })) + '. ' : '') + 'This stays on this Mac and helps you plan next week.</p><p class="form-error" role="alert" hidden></p></form></section>';
  const taskSection = d.tasks.length
    ? '<div class="progress-list">' + rows + '</div>'
    : emptyState('No tasks yet.', 'Add a task, or import a class pack from Settings. Your focus, review and planning facts will build up here.', '<button type="button" class="btn btn-primary" data-action="addTask">' + icon('plus', 18) + 'Add task</button>', 'progress');
  return '<div class="page progress-page">' + head + summary + selfCheck +
    '<div class="progress-grid"><div class="progress-main">' + chart +
    '<section class="section"><div class="section-head"><h2 class="section-title">By assignment</h2><p class="section-note">Plan, focus and recall side by side.</p></div>' + taskSection + '</section>' + recent + '</div>' +
    '<aside class="progress-side"><section class="card method-card"><p class="eyebrow">How the week adds up</p><h2 class="section-title">Small, steady reviews</h2><ul class="method-list"><li><span>1</span><div><strong>Focus time</strong><p>Time with OnTask or a study app in front.</p></div></li><li><span>2</span><div><strong>Cards reviewed</strong><p>Each answer sets the next review: 1, 3, 7, 16, 35 or 60 days. Hard comes back sooner; Easy moves further.</p></div></li><li><span>3</span><div><strong>Steps done</strong><p>Small steps checked off on your way to done.</p></div></li><li><span>4</span><div><strong>Times OnTask stepped in</strong><p>Each time OnTask blocked another app or site. A fact, not a mark.</p></div></li></ul></section></aside></div></div>';
}

/* ---------- Lessons (Lesson Lock) ---------- */
function fmtMockTime(sec) { const s = Math.max(0, Math.round(Number(sec) || 0)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
function fmtLessonTime(sec) { const s = Math.max(0, Math.round(Number(sec) || 0)); if (s < 60) return 'Under 1 min'; return Math.round(s / 60) + ' min'; }
function lessonCategoryLabel(cat) {
  const map = { maths: 'Maths', sciences: 'Sciences', english: 'English', history: 'History', geography: 'Geography', computing: 'Computing', languages: 'Languages', custom: 'Class lessons' };
  const bank = window.OnTaskLessonBank && window.OnTaskLessonBank.CATEGORY_LABELS;
  return (bank && bank[cat]) || map[cat] || capFirst(cat || 'Other');
}
function lessonLevelLabel(level) {
  const labels = (window.OnTaskLessonBank && window.OnTaskLessonBank.LEVEL_LABELS) || { KS3: 'KS3', GCSE: 'GCSE', A: 'A level' };
  return labels[level] || level || 'GCSE';
}
function lessonSummaryCardHtml(r, lessons) {
  const canRetry = lessons.some(l => l.id === r.lessonId);
  return '<section class="card lesson-summary-card" aria-labelledby="lesson-summary-title">' +
    '<div class="lesson-summary-head"><div><p class="eyebrow">' + (r.completed ? 'Lesson complete' : 'Lesson ended early') + '</p><h2 class="section-title" id="lesson-summary-title">' + esc(r.title) + '</h2><p class="lesson-summary-meta">' + esc(r.subject) + ' · ' + esc(lessonLevelLabel(r.level)) + ' · ' + esc(fmtDate(r.endedAt, { weekday: 'short', day: 'numeric', month: 'short' })) + '</p></div>' + icon(r.completed ? 'spark' : 'clock', 26) + '</div>' +
    '<div class="lesson-summary-stats"><div><strong>' + r.firstTryCorrect + ' / ' + r.totalQuestions + '</strong><span>right first try</span></div><div><strong>' + fmtLessonTime(r.seconds) + '</strong><span>time learning</span></div><div><strong>' + r.reteachCount + '</strong><span>' + (r.reteachCount === 1 ? 're-teach' : 're-teaches') + '</span></div><div><strong>' + r.questionsCompleted + ' / ' + r.totalQuestions + '</strong><span>questions done</span></div></div>' +
    (r.pastPaper && r.pastPaper.total ? '<div class="lesson-summary-pp"><p class="eyebrow">Past paper questions</p><p class="lesson-summary-pp-score"><strong>' + (r.pastPaper.awarded || 0) + ' / ' + (r.pastPaper.maxMarks || 0) + ' marks</strong> · ' + (r.pastPaper.attempted || 0) + ' of ' + r.pastPaper.total + ' questions attempted</p><ul>' + (r.pastPaper.questions || []).map(q => '<li><span class="pp-mini-badge ' + (q.real ? 'is-real' : 'is-original') + '">' + (q.real ? 'Real past paper' : 'Original exam-style') + '</span> ' + esc(q.sourceLabel || '') + ' — ' + (q.awarded || 0) + ' / ' + (q.total || 0) + '</li>').join('') + '</ul></div>' : '') +
    (r.learned && r.learned.length ? '<div class="lesson-summary-learned"><p class="eyebrow">What you learned</p><ul>' + r.learned.map(x => '<li>' + icon('check', 15) + '<span>' + esc(x) + '</span></li>').join('') + '</ul></div>' : '') +
    (r.recapPoints && r.recapPoints.length ? '<div class="lesson-summary-recap"><p class="eyebrow">Remember</p><ul>' + r.recapPoints.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' : '') +
    (r.endReason === 'unlocked' ? '<p class="form-hint">You left this lesson early with the unlock code. The lesson is saved in your history.</p>' : '') +
    (canRetry ? '<div class="lesson-summary-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="startLessonById" data-lesson-id="' + attr(r.lessonId) + '">' + icon('rotate', 16) + 'Run this lesson again</button></div>' : '') +
    '</section>';
}
function lessonSourceLabel(src) {
  return src === 'generated' ? 'Generated' : src === 'imported' ? 'Imported' : src === 'teacher' ? 'Class lesson' : src === 'pack' ? 'From pack' : '';
}
function lessonMetaBadges(l, card) {
  let out = '';
  const chip = card ? 'lesson-card-meta' : 'll-meta-chip';
  if (l.paperLabel || l.paper) out += '<span class="' + chip + ' is-paper is-paper' + esc(String(l.paper || 0)) + '">' + esc(l.paperLabel || ('Paper ' + l.paper)) + '</span>';
  if (l.caseStudy || l.caseStudyLabel) out += '<span class="' + chip + ' is-case">' + esc(l.caseStudyLabel || (l.caseStudyName ? 'Case study: ' + l.caseStudyName : 'Case study')) + '</span>';
  if (l.skills || l.skillsLabel) out += '<span class="' + chip + ' is-skill">' + esc(l.skillsLabel || 'Geographical skills') + '</span>';
  if (l.englishSubjectLabel || l.englishSubject) out += '<span class="' + chip + ' is-engsubject ' + (String(l.englishSubjectLabel || l.englishSubject) === 'Literature' ? 'is-englit' : 'is-englang') + '">' + esc(l.englishSubjectLabel || l.englishSubject) + '</span>';
  if (l.mathsCourse || l.fsmqCourse || l.category === 'fsmq') {
    const courseLabel = (window.OnTaskLesson && window.OnTaskLesson.courseBadge) ? window.OnTaskLesson.courseBadge(l) : (l.category === 'fsmq' ? 'OCR FSMQ 6993' : '4MA1 Higher');
    out += '<span class="' + chip + ' is-maths">' + esc(courseLabel) + '</span>';
  }
  if (l.csCourse) out += '<span class="' + chip + ' is-cs">AQA 8525A</span>';
  if (l.dtCourse) out += '<span class="' + chip + ' is-dt">AQA 8552</span>';
  if (l.deckTermCount) out += '<span class="' + chip + ' is-spanish">Quizlet deck · ' + l.deckTermCount + ' terms</span>';
  if (l.papersLabel) out += '<span class="' + chip + ' is-paper">' + esc(l.papersLabel) + '</span>';
  if (l.higherOnly) out += '<span class="' + chip + ' is-higher">' + esc(l.higherOnlyLabel || 'Higher tier only') + '</span>';
  if ((l.mathsCourse || l.csCourse || l.dtCourse || l.rich) && l.rich) out += '<span class="' + chip + ' is-rich">Rich teaching</span>';
  if (l.specPoint) out += '<span class="' + (card ? 'lesson-card-meta' : 'll-meta-chip') + ' is-spec">' + (card ? 'Spec ' : '') + esc(l.specPoint) + '</span>';
  if (l.difficultyLabel || l.difficulty) out += '<span class="' + (card ? 'lesson-card-meta' : 'll-meta-chip') + ' is-diff">' + esc(l.difficultyLabel || l.difficulty) + '</span>';
  if (l.beyond) out += '<span class="' + (card ? 'lesson-card-meta' : 'll-meta-chip') + ' is-beyond">' + esc(l.beyondNote || 'Beyond 6993') + '</span>';
  if (l.triple || l.tripleLabel) out += '<span class="' + (card ? 'lesson-card-meta' : 'll-meta-chip') + ' is-triple">' + esc(l.tripleLabel || 'Triple Award only (B)') + '</span>';
  if (l.practical || l.practicalLabel) out += '<span class="' + (card ? 'lesson-card-meta' : 'll-meta-chip') + ' is-practical">' + esc(l.practicalLabel || 'Core practical') + '</span>';
  if (l.trialLabel) out += '<span class="' + (card ? 'lesson-card-meta' : 'll-meta-chip') + (l.trial === false ? ' is-summer' : ' is-trial') + '">' + esc(l.trialLabel) + '</span>';
  if (l.tierLabel) out += '<span class="' + (card ? 'lesson-card-meta' : 'll-meta-chip') + (l.bold ? ' is-ext' : ' is-core') + '">' + esc(l.tierLabel) + '</span>';
  return out;
}
function lessonCardHtml(l, extraClass) {
  const src = lessonSourceLabel(l.source);
  const trackBadge = l.track ? '<span class="lesson-card-source is-olympiad">' + esc((window.OnTaskOlympiad && window.OnTaskOlympiad.trackLabel(l.track)) || String(l.track).toUpperCase()) + '</span>' : '';
  return '<button type="button" class="lesson-card' + (extraClass ? ' ' + extraClass : '') + '" data-action="startLessonById" data-lesson-id="' + attr(l.id) + '"><span class="lesson-card-top"><span class="lesson-card-level">' + esc(l.levelLabel || lessonLevelLabel(l.level)) + '</span>' + trackBadge + (src ? '<span class="lesson-card-source' + (l.source === 'generated' ? ' is-gen' : '') + '">' + esc(src) + '</span>' : '') + lessonMetaBadges(l, true) + '</span><span class="lesson-card-title">' + esc(l.title) + '</span><span class="lesson-card-sub">' + esc(l.subject) + ' · ' + l.stepCount + (l.stepCount === 1 ? ' step' : ' steps') + ' · about ' + Math.max(3, l.estimatedMin || 10) + ' min</span><span class="lesson-card-summary">' + esc(l.summary || '') + '</span><span class="lesson-card-go">Start lesson ' + icon('arrowRight', 15) + '</span></button>';
}
function lessonSearchHtml(q, level) {
  const query = String(q == null ? '' : q).trim();
  if (!query) return '';
  const lessons = (S.snap && S.snap.derived && S.snap.derived.lessons) || [];
  const L = window.OnTaskLesson;
  const res = L && L.searchLessons ? L.searchLessons(lessons, query, level) : { matches: [], level: level };
  const matches = (res.matches || []).filter(m => m.lesson && m.lesson.source !== 'generated');
  const gen = window.OnTaskLessonGen ? window.OnTaskLessonGen.plan(query, level) : null;
  const matchHtml = matches.length
    ? '<div class="lesson-results-head"><p class="eyebrow">Lesson browser</p><h3 class="lesson-results-title">' + matches.length + (matches.length === 1 ? ' matching lesson' : ' matching lessons') + ' for “' + esc(query) + '”</h3>' + (res.levelNote ? '<p class="lesson-results-note">' + esc(res.levelNote) + '</p>' : '') + '</div><div class="lesson-grid lesson-results-grid">' + matches.map(m => lessonCardHtml(m.lesson)).join('') + '</div>'
    : '<div class="lesson-results-head"><p class="eyebrow">Lesson browser</p><h3 class="lesson-results-title">No bank lesson matches “' + esc(query) + '” yet</h3><p class="lesson-results-note">You can still learn it now: generate a new lesson on this topic below.</p></div>';
  let genHtml = '';
  if (gen && gen.ok) {
    genHtml = '<div class="lesson-gen-wrap"><button type="button" class="lesson-gen-card" data-action="generateLesson" data-topic="' + attr(query) + '"><span class="lesson-card-top"><span class="lesson-card-level">' + esc(gen.levelLabel) + '</span><span class="lesson-card-source is-gen">Generator</span></span><span class="lesson-card-title">Generate a new lesson on this topic</span><span class="lesson-card-sub">' + esc(gen.subjectLabel) + ' · ' + esc(gen.levelLabel) + ' · ' + esc(gen.generatorLabel) + '</span><span class="lesson-card-summary">' + esc(gen.matchLabel || '') + (gen.accuracyNote ? ' ' + esc(gen.accuracyNote) : '') + '</span><span class="lesson-card-go">' + icon('spark', 15) + ' Generate and start lesson ' + icon('arrowRight', 15) + '</span></button></div>';
  }
  return '<section class="lesson-results" aria-label="Lesson search results" aria-live="polite">' + matchHtml + genHtml + '</section>';
}
function lessonsView() {
  const d = S.snap.derived;
  const lessons = d.lessons || [];
  const history = d.lessonHistory || [];
  const levels = (window.OnTaskLessonBank && window.OnTaskLessonBank.LEVELS) || ['KS3', 'GCSE', 'A'];
  const level = levels.includes(UI.lessonLevel) ? UI.lessonLevel : 'GCSE';
  const builtinCount = lessons.filter(l => l.source === 'builtin' && !l.track).length;
  const olympiadCount = lessons.filter(l => l.source === 'builtin' && l.track).length;
  const customCount = lessons.filter(l => l.source !== 'builtin' && l.source !== 'generated').length;
  const summaryRecord = UI.lessonSummaryId ? history.find(r => r.id === UI.lessonSummaryId) : null;
  const head = pageHead('Lesson Lock', 'Learn a topic, start to finish', 'Type any topic in your own words. OnTask teaches it, marks your answers, re-teaches what is tricky, and locks the Mac to the lesson and Freebuff until you finish.');
  const examples = ['GCSE chemistry moles', 'fractions', 'Spanish preterite', 'the causes of World War One', 'Python loops', 'BMO1 number theory'];
  const levelPicker = '<div class="lesson-level-picker" role="group" aria-labelledby="lesson-level-label"><span class="field-label" id="lesson-level-label">Level</span><div class="level-options">' + levels.map(lv => '<button type="button" class="level-option' + (lv === level ? ' is-active' : '') + '" data-action="setLessonLevel" data-level="' + attr(lv) + '" aria-pressed="' + (lv === level) + '">' + esc(lessonLevelLabel(lv)) + '</button>').join('') + '</div></div>';
  const startCard = '<section class="card lesson-start-card" aria-labelledby="lesson-start-title">' +
    '<div class="lesson-start-copy"><p class="eyebrow">' + icon('spark', 15) + 'Start a lesson</p><h2 class="lesson-start-title" id="lesson-start-title">What do you want to learn?</h2>' +
    '<p class="section-copy">Type any topic in your own words. OnTask searches the ' + builtinCount + ' built-in lessons first. If none match, it generates a new lesson on the spot, with a clear note about how it was made. Add a level if you want, like “GCSE chemistry moles” or “A level mechanics”.</p></div>' +
    '<form class="lesson-start-form" data-form="startLesson" novalidate>' +
      '<div class="field"><label for="lesson-topic">Topic</label><input class="input input-lg lesson-topic-input" id="lesson-topic" name="topic" type="text" maxlength="200" autocomplete="off" placeholder="For example: Spanish preterite" value="' + attr(UI.lessonQuery || '') + '" data-input="lessonTopic" data-autofocus required></div>' +
      levelPicker +
      (UI.lessonError ? '<p class="form-error" role="alert">' + esc(UI.lessonError) + '</p>' : '<p class="form-error" role="alert" hidden></p>') +
      '<div class="lesson-start-actions"><button type="submit" class="btn btn-primary btn-lg">' + icon('play', 18) + 'Start lesson</button><button type="button" class="btn btn-secondary btn-lg" data-action="importLessonFile">' + icon('file', 17) + 'Import lesson</button><span class="form-hint">Start uses the best match, or generates a lesson if none matches. Import adds a lesson from a JSON file.</span></div>' +
    '</form>' +
    '<div id="lesson-search-results">' + lessonSearchHtml(UI.lessonQuery, level) + '</div>' +
    '<div class="lesson-examples"><p class="eyebrow">Try one</p><div class="lesson-example-row">' + examples.map(t => '<button type="button" class="lesson-example" data-action="lessonExample" data-topic="' + attr(t) + '">' + esc(t) + '</button>').join('') + '</div></div>' +
    '<div class="lesson-lock-note">' + icon('lock', 16) + '<p><strong>Lesson Lock:</strong> while a lesson runs, OnTask and Freebuff are the only apps allowed. Other apps close. Only the salted unlock code ends a lesson early. When the lesson is finished, the lock opens by itself.</p></div>' +
    '</section>';
  // Library grouped by subject category. Generated lessons stay in history and can be regenerated any time.
  const libraryLessons = lessons.filter(l => l.source !== 'generated' && !l.track);
  const order = (window.OnTaskLessonBank && window.OnTaskLessonBank.CATEGORY_ORDER) || ['maths', 'physics', 'chemistry', 'biology', 'english-language', 'english-literature', 'history', 'geography', 'computer-science', 'spanish', 'french', 'religious-studies', 'economics', 'business', 'psychology', 'sociology', 'music', 'art', 'study-skills', 'custom'];
  const groups = {};
  libraryLessons.forEach(l => { const c = l.category || 'custom'; (groups[c] = groups[c] || []).push(l); });
  const catsAll = Object.keys(groups).sort((a, b) => { const ia = order.indexOf(a), ib = order.indexOf(b); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b); });
  const subjectFilter = UI.lessonSubject && groups[UI.lessonSubject] ? UI.lessonSubject : 'all';
  const cats = subjectFilter === 'all' ? catsAll : catsAll.filter(c => c === subjectFilter);
  const subjectSelect = '<label class="lesson-subject-filter"><span class="field-label">Subject</span><select class="input lesson-subject-select" data-change="lessonSubject" aria-label="Show lessons by subject"><option value="all"' + (subjectFilter === 'all' ? ' selected' : '') + '>All subjects (' + libraryLessons.length + ')</option>' + catsAll.map(c => '<option value="' + attr(c) + '"' + (subjectFilter === c ? ' selected' : '') + '>' + esc(lessonCategoryLabel(c)) + ' (' + groups[c].length + ')</option>').join('') + '</select></label>';
  const library = '<section class="section lesson-library" aria-labelledby="lesson-library-title"><div class="section-head lesson-library-head"><div><h2 class="section-title" id="lesson-library-title">Lesson library</h2><p class="section-note">' + builtinCount + ' built-in lessons work offline across 18 subjects plus FSMQ Additional Maths' + (olympiadCount ? ' · ' + olympiadCount + ' olympiad lessons in the <button type="button" class="text-link lesson-olympiad-link" data-action="go" data-view="olympiad">Olympiad hub</button>' : '') + (customCount ? ' · ' + customCount + (customCount === 1 ? ' class or imported lesson' : ' class or imported lessons') : '') + '.</p></div><div class="lesson-library-tools">' + subjectSelect + '<button type="button" class="btn btn-secondary btn-sm" data-action="importLessonFile">' + icon('file', 15) + 'Import lesson JSON</button></div></div>' +
    (cats.length ? cats.map(cat => '<div class="lesson-group"><div class="lesson-group-head"><h3 class="lesson-group-title">' + esc(lessonCategoryLabel(cat)) + '</h3><span class="lesson-group-count">' + groups[cat].length + (groups[cat].length === 1 ? ' lesson' : ' lessons') + '</span></div><div class="lesson-grid">' + groups[cat].map(l => lessonCardHtml(l)).join('') + '</div></div>').join('') : emptyState('No lessons yet.', 'Add a class lesson in Teacher view, or import a class pack with lessons.', '', 'book')) +
    '</section>';
  const historyHtml = history.length ? '<section class="card lesson-history-card"><div class="card-head"><div><p class="eyebrow">Your lessons</p><h2 class="section-title">Recent lessons</h2></div></div><ul class="lesson-history-list">' + history.slice(0, 10).map(r => { const isMock = r.kind === 'mock' && r.mock; const meta = isMock ? esc(r.track ? r.track.toUpperCase() : 'Mock') + ' mock paper · ' + esc(fmtDate(r.endedAt, { weekday: 'short', day: 'numeric', month: 'short' })) + ' · ' + r.mock.score + ' / ' + r.mock.maxMarks + ' (' + r.mock.percent + '%) · ' + esc(fmtMockTime(r.mock.timeTakenSeconds)) + (r.mock.timeUp ? ' · time up' : '') : esc(lessonLevelLabel(r.level)) + ' · ' + esc(fmtDate(r.endedAt, { weekday: 'short', day: 'numeric', month: 'short' })) + ' · ' + r.firstTryCorrect + ' of ' + r.totalQuestions + ' right first try · ' + esc(fmtLessonTime(r.seconds)) + (r.pastPaper && r.pastPaper.total ? ' · past paper ' + (r.pastPaper.awarded || 0) + ' / ' + (r.pastPaper.maxMarks || 0) : ''); return '<li class="lesson-history-row"><div class="lesson-history-main"><p class="lesson-history-title">' + esc(r.title) + '</p><p class="lesson-history-meta">' + meta + '</p></div><span class="badge ' + (r.completed ? 'is-done' : 'is-wait') + '">' + (isMock ? 'Mock' : (r.completed ? 'Completed' : 'Left early')) + '</span>' + (isMock ? '<button type="button" class="btn btn-quiet btn-sm" data-action="openMockReport" data-attempt-id="' + attr(r.id) + '">Report</button>' : (lessons.some(l => l.id === r.lessonId) ? '<button type="button" class="btn btn-quiet btn-sm" data-action="startLessonById" data-lesson-id="' + attr(r.lessonId) + '">Again</button>' : '')) + '</li>'; }).join('') + '</ul></section>' : '';
  function wbHistoryMethod(w) {
    const r = w.recognition || {};
    if (r.method === 'ocr') return 'Read offline by ' + (r.engine || 'Tesseract') + ' (confidence ' + Math.round(Number(r.confidence) || 0) + '%) and marked as recognised, with no edits. Check the recognised text against the ink.';
    if (r.method === 'ocr-edited') return 'Read offline by ' + (r.engine || 'Tesseract') + ' (confidence ' + Math.round(Number(r.confidence) || 0) + '%). You fixed misread words before it was marked.';
    return 'Marked from the typed fallback. Ink and text are kept.';
  }
  const wbHistory = d.whiteboardHistory || [];
  const wbHistoryHtml = wbHistory.length ? '<section class="card lesson-history-card wb-history-card"><div class="card-head"><div><p class="eyebrow">Whiteboard</p><h2 class="section-title">Whiteboard answers</h2></div></div><ul class="wb-history-list">' + wbHistory.slice(0, 12).map(w => {
    const pts = (w.points || []).map(p => '<li class="' + (p.earned ? 'is-earned' : 'is-missed') + '">' + (p.earned ? icon('check', 13) : icon('x', 13)) + ' ' + esc(p.label) + '</li>').join('');
    return '<li class="wb-history-row"><details><summary><strong>' + esc(w.title || 'Whiteboard answer') + '</strong><span> · ' + (w.sourceLabel ? esc(w.sourceLabel) + ' · ' : '') + (w.awarded || 0) + ' / ' + (w.total || 0) + ' · ' + esc(fmtDate(w.at, { weekday: 'short', day: 'numeric', month: 'short' })) + '</span></summary>' +
      (w.ink && w.ink.image ? '<img class="wb-history-img" alt="Whiteboard ink answer for ' + attr(w.title || 'question') + '" src="' + attr(w.ink.image) + '">' : '') +
      (w.recognisedText ? '<p class="wb-history-ocr"><strong>Recognised handwriting:</strong> ' + esc(String(w.recognisedText).slice(0, 500)) + '</p>' : '') +
      '<p class="wb-history-answer">' + ((w.recognition && /^ocr/.test(w.recognition.method || '')) ? 'Marked text' : 'Answer') + ': ' + esc(String(w.answer || '').slice(0, 500)) + '</p>' +
      (pts ? '<ul class="wb-history-points">' + pts + '</ul>' : '') +
      (w.missingPoints && w.missingPoints.length ? '<p class="wb-history-missing"><strong>Missing points:</strong> ' + esc(w.missingPoints.join('; ')) + '</p>' : '') +
      '<p class="wb-history-feedback">' + esc(w.summary || '') + '</p>' +
      '<p class="wb-history-method">' + esc(wbHistoryMethod(w)) + '</p></details></li>';
  }).join('') + '</ul></section>' : '';
  const side = '<aside class="lessons-side" aria-label="Lesson summary and history">' +
    (summaryRecord ? lessonSummaryCardHtml(summaryRecord, lessons) : '') +
    wbHistoryHtml +
    historyHtml +
    (summaryRecord ? '' : '<section class="card lesson-how-card"><p class="eyebrow">How a lesson works</p><h2 class="section-title">Teach, try, check, adapt</h2><ol class="lesson-how-list"><li><span>1</span><div><strong>Learn and see an example</strong><p>A short idea and one worked example.</p></div></li><li><span>2</span><div><strong>Try it yourself</strong><p>Type, choose or write an answer. OnTask marks it, not you.</p></div></li><li><span>3</span><div><strong>Re-teach if needed</strong><p>A wrong answer brings a different explanation and another try.</p></div></li><li><span>4</span><div><strong>Recap and final check</strong><p>Finish the lesson questions, then move on to the past paper step.</p></div></li><li><span>5</span><div><strong>Past paper questions</strong><p>Answer at least 8 past-paper-step questions on the whiteboard (or type instead). Each one is labelled plainly as a real past-paper question or an OnTask exam-style original (not a published past paper). They are marked point by point and count toward finishing.</p></div></li></ol></section>') +
    '</aside>';
  return '<div class="page lessons-page">' + head + '<div class="lessons-grid"><div class="lessons-main">' + startCard + library + '</div>' + side + '</div></div>';
}

/* ---------- Olympiad hub ---------- */
function olympiadView() {
  const d = S.snap.derived, lessons = d.lessons || [], history = d.lessonHistory || [];
  const O = window.OnTaskOlympiad;
  if (!O || !O.TRACKS) return '<div class="page olympiad-page">' + pageHead('Olympiad', 'Olympiad tracks', 'The olympiad syllabus could not load. Close and open OnTask again.') + '</div>';
  const MP = window.OnTaskMockPapers || null;
  const byId = {}; lessons.forEach(l => { byId[l.id] = l; });
  const trackId = O.BY_ID[UI.olympiadTrack] ? UI.olympiadTrack : 'imo';
  const track = O.BY_ID[trackId];
  const progressByTrack = d.lessonProgress || {};
  const completedFor = (id) => new Set(Array.isArray(progressByTrack[id]) ? progressByTrack[id] : []);
  const completedIds = completedFor(trackId);
  const mockHistory = (d.mockHistory || []).filter(a => !a.track || a.track === trackId);
  const allMockHistory = d.mockHistory || [];
  const trackStats = {};
  O.TRACKS.forEach(t => {
    const ls = lessons.filter(l => l.source === 'builtin' && l.track === t.id);
    const doneIds = completedFor(t.id);
    const done = ls.filter(l => doneIds.has(l.id)).length;
    trackStats[t.id] = { total: ls.length, done: done, pct: ls.length ? Math.round(100 * done / ls.length) : 0 };
  });
  const cards = O.TRACKS.map(t => {
    const st = trackStats[t.id], active = t.id === trackId;
    return '<button type="button" class="oly-track-card' + (active ? ' is-active' : '') + '" data-action="setOlympiadTrack" data-track="' + attr(t.id) + '" aria-pressed="' + active + '">' +
      '<span class="oly-track-top"><span class="oly-track-code">' + esc(t.code) + '</span><span class="oly-track-subject">' + esc(t.subject) + '</span></span>' +
      '<span class="oly-track-name">' + esc(t.name) + '</span>' +
      '<span class="oly-track-tagline">' + esc(t.tagline) + '</span>' +
      '<span class="oly-track-progress"><span class="oly-track-bar" aria-hidden="true"><span style="width:' + st.pct + '%"></span></span><span class="oly-track-count">' + st.done + ' / ' + st.total + ' lessons complete</span></span>' +
      '<span class="oly-track-go">' + (active ? 'Showing this track' : 'Open track') + ' ' + icon('arrowRight', 15) + '</span></button>';
  }).join('');
  const st = trackStats[trackId];
  const quickTopics = trackId === 'imo'
    ? ['IMO modular arithmetic', 'IMO linear congruence', 'IMO gcd lcm', 'IMO AM-GM', 'IMO counting', 'IMO pigeonhole', 'IMO Vieta']
    : trackId === 'icho'
      ? ['IChO titration', 'IChO ideal gas', 'IChO calorimetry', 'IChO first order', 'IChO equilibrium Kc', 'IChO Faraday', 'IChO buffer pH']
      : trackId === 'bbo' ? [] : ['BIO number bases', 'BIO modular arithmetic', 'BIO greedy intervals', 'BIO graph BFS', 'BIO big integers', 'BIO complexity'];
  const quick = trackId === 'bbo' ? '' : '<div class="oly-quick"><p class="eyebrow">' + icon('spark', 15) + 'Fresh random practice</p><p class="oly-quick-copy">Generate a new ' + (trackId === 'imo' ? 'IMO maths' : trackId === 'icho' ? 'IChO chemistry' : 'BIO computing') + ' problem with new numbers or data, worked steps, hints and checks. Every problem is marked by OnTask.</p><div class="oly-quick-row">' + quickTopics.map(t => '<button type="button" class="btn btn-secondary btn-sm" data-action="generateOlympiad" data-topic="' + attr(t) + '">' + icon('spark', 14) + esc(t.replace(/^(IMO|IChO|BIO) /, '')) + '</button>').join('') + '</div></div>';

  /* Study today card: weak topics first, then next incomplete lesson and nearest mock paper. */
  let studyHtml = '';
  if (MP) {
    const weak = MP.weakTopicsFor(mockHistory).filter(w => !w.track || w.track === trackId);
    const ordered = [];
    track.units.forEach(u => {
      u.topics.forEach(id => ordered.push({ id: id, hard: false, unit: u.title }));
      if (u.hard) ordered.push({ id: u.hard, hard: true, unit: u.title });
    });
    let next = null;
    for (let i = 0; i < weak.length; i++) {
      const wl = byId[weak[i].lessonId];
      if (wl && wl.track === trackId) { next = { id: wl.id, title: wl.title, reason: 'Weak topic from a past mock paper: ' + weak[i].topicTitle + ' (' + weak[i].lost + ' marks lost)' }; break; }
    }
    if (!next) {
      const nxt = ordered.find(o => !completedIds.has(o.id));
      if (nxt && byId[nxt.id]) next = { id: nxt.id, title: byId[nxt.id].title, reason: nxt.hard ? 'Next hard problem set (' + nxt.unit + ')' : 'Next lesson in this track' };
    }
    const near = MP.nearestPaper(trackId, d.now);
    const nearDate = near ? near.date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : '';
    const nearWhen = near ? (near.daysUntil === 0 ? 'today' : near.daysUntil === 1 ? 'tomorrow' : 'in ' + near.daysUntil + ' days') : '';
    const again = mockHistory.length ? '<p class="oly-study-weak">Past mock weak topics: ' + esc(MP.weakTopicsFor(mockHistory).slice(0, 3).map(w => w.topicTitle + ' (' + w.lost + ' lost)').join(', ') || 'no marks lost yet') + '</p>' : '';
    studyHtml = '<section class="card oly-study-card" aria-label="Study today">' +
      '<div class="oly-study-head"><p class="eyebrow">' + icon('target', 15) + 'Study today</p><h2 class="section-title">Your next step for ' + esc(track.code) + '</h2></div>' +
      '<div class="oly-study-grid">' +
      '<div class="oly-study-next"><p class="oly-study-label">Next lesson</p>' + (next ? '<p class="oly-study-title">' + esc(next.title) + '</p><p class="oly-study-why">' + esc(next.reason) + '</p><button type="button" class="btn btn-primary oly-study-start" data-action="startLessonById" data-lesson-id="' + attr(next.id) + '">' + icon('play', 16) + 'Start next lesson</button>' : '<p class="oly-study-title">All ' + st.total + ' lessons complete</p><p class="oly-study-why">Try a hard set again or sit the next mock paper.</p>') + again + '</div>' +
      '<div class="oly-study-mock"><p class="oly-study-label">Nearest mock paper</p>' + (near ? '<p class="oly-study-title">' + esc(near.paper.paperCode) + ' — ' + esc(near.paper.title) + '</p><p class="oly-study-date">' + icon('clock', 14) + '<span>' + esc(nearDate) + ' (' + esc(nearWhen) + ') · ' + near.paper.durationMin + ' min · ' + MP.totalMarks(near.paper) + ' marks</span></p><button type="button" class="btn btn-secondary oly-study-mock-btn" data-action="startMockPaper" data-paper-id="' + attr(near.paper.id) + '">' + icon('play', 16) + 'Sit mock paper</button>' : '') + '</div>' +
      '</div></section>';
  }

  /* Score report after a finished mock paper. */
  let reportHtml = '';
  if (MP && UI.mockReportId) {
    const att = allMockHistory.find(a => a.id === UI.mockReportId);
    if (att && att.mock) {
      const m = att.mock;
      const weakRows = (m.weakTopics || []).map(w => {
        const target = w.lessonId && byId[w.lessonId] ? w.lessonId : '';
        return '<li class="mock-weak"><span class="mock-weak-main"><strong>' + esc(w.topicTitle || w.topic) + '</strong> — ' + w.lost + ' of ' + w.total + ' marks lost, ' + w.questions + ' question' + (w.questions === 1 ? '' : 's') + '</span>' +
          (target ? '<button type="button" class="btn btn-primary btn-sm mock-redo-btn" data-action="startLessonById" data-lesson-id="' + attr(target) + '">' + icon('rotate', 14) + 'Redo missed topic</button>' : '<span class="mock-weak-note">Review the lesson for this topic.</span>') + '</li>';
      }).join('');
      const resultRows = (m.results || []).map(r => {
        const pts = (r.kind === 'written' && r.points && r.points.length)
          ? '<ul class="mock-points">' + r.points.map(p => '<li class="' + (p.earned ? 'is-earned' : 'is-missed') + '">' + (p.earned ? icon('check', 13) : icon('x', 13)) + ' ' + esc(p.label) + ' <span class="mock-point-mark">(' + (p.earned ? 'earned' : 'missed') + ', ' + p.marks + ')</span></li>').join('') + '</ul>'
          : '';
        return '<li class="mock-result-row"><div class="mock-result-head"><span class="mock-result-title">Q' + r.number + '. ' + esc(r.topicTitle || r.topic || 'Question') + '</span><span class="mock-result-score">' + r.awarded + ' / ' + r.total + '</span></div>' +
          '<p class="mock-result-given">' + (r.answered ? 'Your answer: ' + esc(String(r.given).slice(0, 300)) : 'Not answered') + '</p>' +
          '<p class="mock-result-summary">' + esc(r.summary || '') + '</p>' + pts + '</li>';
      }).join('');
      reportHtml = '<section class="card mock-report" aria-label="Mock paper report">' +
        '<div class="mock-report-head"><div><p class="eyebrow">' + icon('target', 15) + 'Mock report · ' + esc(att.track ? att.track.toUpperCase() : '') + '</p><h2 class="section-title">' + esc(att.title.replace(/^Mock paper: /, '')) + '</h2></div><button type="button" class="btn btn-secondary btn-sm" data-action="closeMockReport">' + icon('x', 14) + 'Close report</button></div>' +
        '<div class="mock-report-stats">' +
        '<div class="mock-stat"><span class="mock-stat-label">Score</span><strong class="mock-score">' + m.score + ' / ' + m.maxMarks + '</strong><span class="mock-stat-note">' + m.percent + '%</span></div>' +
        '<div class="mock-stat"><span class="mock-stat-label">Time taken</span><strong>' + fmtMockTime(m.timeTakenSeconds) + '</strong><span class="mock-stat-note">of ' + fmtMockTime(m.timeLimitSeconds) + (m.timeUp ? ' · time ran out' : '') + '</span></div>' +
        '<div class="mock-stat"><span class="mock-stat-label">Questions</span><strong>' + (m.results || []).filter(r => r.answered).length + ' / ' + (m.results || []).length + '</strong><span class="mock-stat-note">answered</span></div>' +
        '</div>' +
        '<div class="mock-report-weak"><h3 class="mock-subtitle">Per-topic weaknesses</h3>' + (weakRows ? '<ul class="mock-weak-list">' + weakRows + '</ul>' : '<p class="mock-strong">No weak topics: full marks on every question. Try the next mock paper.</p>') + '</div>' +
        '<div class="mock-report-results"><h3 class="mock-subtitle">Question breakdown</h3><ul class="mock-result-list">' + resultRows + '</ul></div>' +
        '<div class="mock-report-actions"><button type="button" class="btn btn-primary" data-action="startMockPaper" data-paper-id="' + attr(att.paperId) + '">' + icon('rotate', 16) + 'Sit this paper again</button>' + (weakRows ? '' : '') + '</div>' +
        '</section>';
    }
  }

  /* Mock paper cards. */
  let mockHtml = '';
  if (MP) {
    const papers = MP.papersFor(trackId);
    const cardsHtml = papers.map(p => {
      const tries = mockHistory.filter(a => a.paperId === p.id);
      const best = tries.reduce((mx, a) => Math.max(mx, (a.mock && a.mock.score) || 0), 0);
      const bestMax = tries.length ? tries[0].mock.maxMarks : MP.totalMarks(p);
      const near = MP.nearestPaper(trackId, d.now);
      const next = MP.nextDateFor(p, d.now).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
      const isNext = near && near.paper.id === p.id;
      return '<article class="card oly-mock-card' + (isNext ? ' is-next' : '') + '">' +
        '<div class="oly-mock-top"><span class="oly-mock-code">' + esc(p.paperCode) + '</span>' + (isNext ? '<span class="oly-mock-next">Next paper date</span>' : '') + '</div>' +
        '<h3 class="oly-mock-title">' + esc(p.title) + '</h3>' +
        '<p class="oly-mock-format">' + esc(p.format) + '</p>' +
        '<p class="oly-mock-meta">' + icon('clock', 14) + '<span>' + p.durationMin + ' min · ' + MP.totalMarks(p) + ' marks · ' + p.questions.length + ' questions</span></p>' +
        '<p class="oly-mock-date">' + icon('week', 14) + '<span>Date: ' + esc(next) + '</span></p>' +
        (tries.length ? '<p class="oly-mock-best">Best: ' + best + ' / ' + bestMax + ' · ' + tries.length + ' attempt' + (tries.length === 1 ? '' : 's') + '</p>' : '<p class="oly-mock-best">Not attempted yet</p>') +
        '<button type="button" class="btn btn-primary oly-mock-start" data-action="startMockPaper" data-paper-id="' + attr(p.id) + '">' + icon('play', 16) + (tries.length ? 'Sit again' : 'Start timed paper') + '</button>' +
        '</article>';
    }).join('');
    const histRows = mockHistory.map(a => {
      const m = a.mock || {};
      return '<li class="oly-mock-history-row"><div class="oly-mock-history-main"><strong>' + esc(a.title.replace(/^Mock paper: /, '')) + '</strong><span>' + fmtDate(a.endedAt, { weekday: 'short', day: 'numeric', month: 'short' }) + ' · ' + m.score + ' / ' + m.maxMarks + ' (' + m.percent + '%) · ' + fmtMockTime(m.timeTakenSeconds) + (m.timeUp ? ' · time up' : '') + '</span></div><button type="button" class="btn btn-secondary btn-sm" data-action="openMockReport" data-attempt-id="' + attr(a.id) + '">View report</button></li>';
    }).join('');
    mockHtml = papers.length ? '<section class="oly-mocks" aria-label="Timed mock papers"><div class="section-head"><div><p class="eyebrow">' + icon('clock', 15) + 'Past-paper style</p><h2 class="section-title">Timed ' + esc(track.code) + ' mock papers</h2></div><p class="section-note">Sit each paper inside Lesson Lock with a visible countdown. Every answer is marked when you submit it. Full report with weak topics and redo buttons at the end.</p></div>' +
      '<div class="oly-mock-grid">' + cardsHtml + '</div>' +
      (histRows ? '<div class="oly-mock-history"><h3 class="mock-subtitle">Saved mock attempts</h3><ul class="oly-mock-history-list">' + histRows + '</ul></div>' : '') + '</section>'
      : '<section class="card oly-source-note"><p class="eyebrow">Source honesty</p><h3 class="section-title">BBO past papers and mark schemes</h3><p class="section-copy">BBO 2027 runs 15–25 January 2027 as two 45-minute multiple-choice papers. UK Biology Competitions publishes past papers (for example BBO 2024) but states that mark schemes/answers are not provided. This track therefore uses real official BBO <strong>sample paper</strong> questions Q1–Q32 with the official sample answer key, and labels every generated practice variant as OnTask exam-style, not a past-paper question.</p></section>';
  }

  const units = track.units.map(u => {
    const prereq = u.prereq && u.prereq.length ? O.unitTitles(trackId, u.prereq).join(', ') : 'None — start here';
    const topics = u.topics.map((id, i) => {
      const l = byId[id], done = completedIds.has(id);
      const title = l ? l.title : id;
      const summary = l ? (l.summary || '') : 'Lesson not found in the bank.';
      return '<button type="button" class="oly-topic' + (done ? ' is-done' : '') + '" data-action="startLessonById" data-lesson-id="' + attr(id) + '">' +
        '<span class="oly-topic-num" aria-hidden="true">' + (done ? icon('check', 14) : (i + 1)) + '</span>' +
        '<span class="oly-topic-main"><span class="oly-topic-title">' + esc(title) + '</span><span class="oly-topic-summary">' + esc(summary) + '</span><span class="oly-topic-meta">' + (l ? l.stepCount + (l.stepCount === 1 ? ' step' : ' steps') + ' · about ' + Math.max(3, l.estimatedMin || 10) + ' min' : '') + (done ? ' · Completed' : '') + '</span></span>' +
        '<span class="oly-topic-go">' + (done ? 'Again' : 'Start') + ' ' + icon('arrowRight', 15) + '</span></button>';
    }).join('');
    let hardHtml = '';
    if (u.hard && byId[u.hard]) {
      const hl = byId[u.hard], hdone = completedIds.has(u.hard);
      hardHtml = '<button type="button" class="oly-hard' + (hdone ? ' is-done' : '') + '" data-action="startLessonById" data-lesson-id="' + attr(u.hard) + '">' +
        '<span class="oly-hard-tag">Hard set</span>' +
        '<span class="oly-topic-main"><span class="oly-topic-title">' + esc(hl.title) + '</span><span class="oly-topic-summary">' + esc(hl.summary || '') + '</span><span class="oly-topic-meta">' + hl.stepCount + ' harder problems · about ' + Math.max(3, hl.estimatedMin || 18) + ' min' + (hdone ? ' · Completed' : '') + '</span></span>' +
        '<span class="oly-topic-go">' + (hdone ? 'Again' : 'Try hard set') + ' ' + icon('arrowRight', 15) + '</span></button>';
    }
    return '<section class="card oly-unit"><div class="oly-unit-head"><div><p class="eyebrow">Unit ' + u.order + ' · ' + u.topics.length + ' lessons' + (u.hard ? ' + hard problem set' : '') + '</p><h3 class="oly-unit-title">' + esc(u.title) + '</h3><p class="oly-unit-prereq">' + icon('lock', 13) + 'Prerequisite: ' + esc(prereq) + '</p></div></div><div class="oly-topic-list">' + topics + hardHtml + '</div></section>';
  }).join('');
  const head = pageHead('Olympiad hub', 'IMO, IChO, BIO and BBO — taught properly', 'Four olympiad tracks inside Lessons and Lesson Lock. IMO, IChO and BIO Informatics keep their 36 taught lessons, hard sets and 4 timed mock papers; IMO adds real IMO Shortlist P1–P6 problem banks, 12 extra real IMO Shortlist problems from 2020–2022 and real Evan Chen / Yufei Zhao handout lessons; IChO adds a 40-lesson OnTask original IChO preparation track (clearly labelled as not official) plus real RSC UKChO 2024 Round 1 items; and BBO adds 8 core lessons from 32 real official BBO sample questions plus 16 depth lessons from 48 more real sample questions Q33–Q80 with reasoning marking. Missing a proof rubric row saves it here and shows it again later.');
  const trackHead = '<section class="card oly-track-head"><div class="oly-track-head-copy"><p class="eyebrow">' + esc(track.code) + ' · ' + esc(track.exam) + '</p><h2 class="section-title">' + esc(track.name) + '</h2><p class="section-copy">' + esc(track.tagline) + '</p><p class="oly-prereq-line"><strong>Starting point:</strong> ' + esc(track.prerequisites) + '</p></div><div class="oly-progress-box"><p class="eyebrow">Your progress</p><p class="oly-progress-value">' + st.done + ' / ' + st.total + '</p><p class="oly-progress-label">lessons complete</p><div class="oly-track-bar is-big" aria-hidden="true"><span style="width:' + st.pct + '%"></span></div></div></section>';
  const proofEvidence = (d.plannerEvidence || []).filter(e => e && e.correct === false && e.missedPoints && e.missedPoints.length && (e.subject === 'imo' || e.subject === 'icho' || e.subject === 'bbo' || /^imo-|^ukcho-|^bbo-/.test(e.lessonId || ''))).slice(0, 10);
  const proofReviewHtml = '<section class="card oly-proof-review" aria-label="Proof review saved"><div class="section-head"><div><p class="eyebrow">' + icon('target', 15) + 'Proof review</p><h2 class="section-title">Missed rubric rows saved for later</h2><p class="section-note">Every wrong proof-track whiteboard answer saves the rubric rows you missed. They stay here and return in spaced review in the planner.</p></div></div>' + (proofEvidence.length ? '<ul class="oly-proof-review-list">' + proofEvidence.map(e => '<li class="oly-proof-review-row"><div><strong>' + esc(e.topicTitle || e.lessonTitle || e.lessonId || 'Proof review') + '</strong><span class="oly-proof-review-missed">Missed: ' + esc(e.missedPoints.join('; ')) + '</span><span class="oly-proof-review-meta">' + esc(fmtDate(e.at, { weekday: 'short', day: 'numeric', month: 'short' })) + ' · ' + esc(e.subject === 'imo' ? 'IMO proof track' : e.subject === 'bbo' ? 'BBO' : 'UKChO') + '</span></div>' + (e.lessonId ? '<button type="button" class="btn btn-secondary btn-sm" data-action="startLessonById" data-lesson-id="' + attr(e.lessonId) + '">' + icon('rotate', 14) + 'Try again</button>' : '') + '</li>').join('') + '</ul>' : '<p class="oly-empty-note">No missed proof rubric rows saved yet. Try a real IMO Shortlist proof on the whiteboard; a missed rubric row will be saved here and shown again later.</p>') + '</section>';
  const rm = d.planner && d.planner.olympiadRoadmap;
  const roadmapHtml = rm ? '<section class="card oly-roadmap" aria-label="Olympiad roadmap"><div class="section-head"><div><p class="eyebrow">' + icon('week', 15) + 'Olympiad roadmap</p><h2 class="section-title">' + rm.totalHours + ' planned hours before BMO2 (25 Jan 2028)</h2><p class="section-note">' + rm.totalSessions + ' one-hour sessions from ' + esc(rm.startsOn) + ' to ' + esc(rm.endsOn) + ': real IMO Shortlist problems (24 core 2023–2024 plus 12 extra 2020–2022), six real Evan Chen / Yufei Zhao handout lessons, 40 OnTask original IChO-style preparation lessons, real RSC UKChO 2024 Round 1 parts, 32 core official BBO sample questions and 48 BBO depth questions Q33–Q80. Every session is tied to a checklist topic. Missed proof rubric rows are saved above and scheduled in spaced review.</p></div></div><p class="oly-roadmap-total"><strong>Planned real work:</strong> ' + rm.totalHours + ' h · ' + rm.totalSessions + ' sessions · all before BMO2 ' + esc(rm.bmo2Checkpoint) + ' · saved missed rubric rows: ' + rm.reviewQueue.length + '</p></section>' : '';
  const note = '<p class="oly-note">' + icon('lock', 14) + 'Lesson Lock works exactly as in Lessons: only OnTask and Freebuff are allowed, and opening Freebuff does not end the lesson or a mock paper. Inside every lesson and mock paper, the offline Ask box answers from the lesson steps, glossary and built-in knowledge base. It never gives away a marked answer; it gives a hint instead. On proof-track problems it gives hints only, will not show the full solution upfront, and says when it is unsure.</p>';
  return '<div class="page olympiad-page">' + head + '<div class="oly-track-grid" role="group" aria-label="Olympiad tracks">' + cards + '</div>' + trackHead + roadmapHtml + proofReviewHtml + studyHtml + reportHtml + mockHtml + quick + '<div class="oly-units">' + units + '</div>' + note + '</div>';
}

/* ---------- Summary ---------- */
function summaryView() {
  const data = S.snap.data, d = S.snap.derived;
  const summaryId = UI.summaryId || S.snap.flags.summaryId;
  const s = data.sessions.find(x => x.id === summaryId);
  const backAction = UI.summaryFrom === 'progress' ? 'goProgress' : 'goToday';
  if (!s) return '<div class="page">' + pageHead('Recap', 'Session recap', '', '<button type="button" class="btn btn-secondary" data-action="' + backAction + '">' + icon('arrowLeft', 18) + 'Back</button>') + emptyState('That recap is not here.', 'It may have been removed. Open Progress to see your recent sessions.', '<button type="button" class="btn btn-primary" data-action="goProgress">Open Progress</button>', 'clock') + '</div>';
  const t = d.tasks.find(x => x.id === s.assignmentId);
  const attempts = s.attempts || [];
  const appNames = Object.keys(s.appsUsed || {});
  const reason = s.endReason === 'early' ? 'You ended this session early with the unlock code.' : 'The timer reached zero and you closed the loop with a recall note.';
  const head = pageHead(s.endReason === 'early' ? 'Session closed early' : 'Session complete', 'Session recap', (t ? esc(t.title) + ' · ' : '') + esc(fmtDate(s.endedAt, { weekday: 'long', day: 'numeric', month: 'long' })) + ', ' + esc(fmtTime(s.endedAt)),
    '<button type="button" class="btn btn-secondary" data-action="' + backAction + '">' + icon('arrowLeft', 18) + (UI.summaryFrom === 'progress' ? 'Back to Progress' : 'Back to Today') + '</button>' + (t ? '<button type="button" class="btn btn-primary" data-action="openTask" data-task-id="' + attr(t.id) + '">Open task</button>' : ''));
  const plannedMin = s.plannedSeconds / 60, onTaskMin = s.onTaskSeconds / 60, diffMin = Math.round((onTaskMin - plannedMin) * 10) / 10;
  const diffLine = s.endReason === 'early' ? 'You planned ' + fmtMin(plannedMin) + ' and focused ' + fmtMin(onTaskMin) + '. That is ' + fmtMin(Math.abs(diffMin)) + ' less than planned. Ending early is a fact, not a mark against you.' : (Math.abs(diffMin) < 1 ? 'You planned ' + fmtMin(plannedMin) + ' and focused ' + fmtMin(onTaskMin) + '. That matches your plan.' : 'You planned ' + fmtMin(plannedMin) + ' and focused ' + fmtMin(onTaskMin) + '. That is ' + fmtMin(Math.abs(diffMin)) + (diffMin > 0 ? ' more' : ' less') + ' than planned.');
  const now = d.now;
  const nextReviewAt = t && t.nextRevisionAt && t.nextRevisionAt > now ? t.nextRevisionAt : (t && t.nextDueCardAt && t.nextDueCardAt > now ? t.nextDueCardAt : null);
  const nextReviewText = nextReviewAt
    ? esc(fmtDate(nextReviewAt, { weekday: 'long', day: 'numeric', month: 'long' }))
    : (t && ((t.nextRevisionAt && t.nextRevisionAt <= now) || t.dueCardsCount) ? 'Due now' : 'When the next cards are due');
  const openStep = t && t.steps ? t.steps.find(x => !x.done) : null;
  const nextStepText = t && t.nextStep ? t.nextStep : (openStep ? openStep.title : (t && t.dueCardsCount ? 'Review ' + t.dueCardsCount + (t.dueCardsCount === 1 ? ' card' : ' cards') + ' when they are due.' : 'Take a short break, then pick one small step.'));
  const tooShort = s.actualSeconds < 120;
  const scoreCard = '<section class="hero score-card"><div class="score-copy"><p class="hero-kicker"><span class="hero-dot"></span>Focus score</p><p class="score-number' + (tooShort ? ' is-none' : '') + '">' + (tooShort ? 'No score yet' : s.score + '<span>/100</span>') + '</p><p class="hero-reason">' + esc(tooShort ? 'This session was under 2 minutes, so there is not enough time for a fair focus score.' : reason) + '</p><p class="score-formula">Time with OnTask or a study app in front, divided by time in the session. It shows focus, not whether you finished.</p></div><div class="hero-art" aria-hidden="true"><div class="score-ring" style="--score:' + (tooShort ? 0 : s.score) + '"><div class="score-ring-inner"><span>' + (s.onTaskSeconds > 0 && s.onTaskSeconds < 60 ? '&lt;1' : Math.round(s.onTaskSeconds / 60)) + '</span><small>min on task</small></div></div></div></section>';
  const facts = '<div class="summary-cards">' +
    '<section class="card fact-card"><p class="eyebrow">Time</p><div class="facts-grid"><div class="fact"><p class="fact-label">Planned</p><p class="fact-value">' + fmtMin(plannedMin) + '</p></div><div class="fact"><p class="fact-label">On task</p><p class="fact-value">' + fmtMin(onTaskMin) + '</p></div><div class="fact"><p class="fact-label">OnTask stepped in</p><p class="fact-value">' + s.leaveCount + '</p></div><div class="fact"><p class="fact-label">Apps you used</p><p class="fact-value fact-value-sm">' + (appNames.length ? esc(appNames.slice(0, 3).join(', ')) : 'OnTask only') + '</p></div></div><p class="summary-diff">' + esc(diffLine) + '</p>' + ((s.warmupCardIds || []).length ? '<p class="summary-warmup">' + icon('rotate', 15) + 'Warm-up: you started by fixing ' + s.warmupCardIds.length + (s.warmupCardIds.length === 1 ? ' mistake.' : ' mistakes.') + '</p>' : '') + '<p class="summary-note">“OnTask stepped in” counts blocked apps or sites. It is not a mark against you.</p></section>' +
    '<section class="card fact-card"><p class="eyebrow">What happened</p>' + (attempts.length ? '<ul class="attempt-list">' + attempts.slice(0, 8).map(a => '<li><span class="attempt-time">' + esc(fmtTime(a.at)) + '</span><span class="attempt-name">' + esc(a.kind === 'site' ? (a.host || a.appName) + ' was blocked in Study web' : a.kind === 'blocked' ? a.appName + ' was blocked and closed' : a.kind === 'protected' ? a.appName + ' came forward, then OnTask returned' : a.kind === 'interrupted' ? 'OnTask was not running; time away counted as off task' : a.appName + ' was not a study app and was closed') + '</span></li>').join('') + '</ul>' + (attempts.length > 8 ? '<p class="form-hint">' + (attempts.length - 8) + ' more in the full log.</p>' : '') : '<p class="section-copy">No apps or blocked sites interrupted this session.</p>') + '</section>' +
    '</div>';
  const reflection = '<div class="summary-cards summary-reflection"><section class="card recall-card"><p class="eyebrow">What I remember</p><p class="recall-quote">' + (s.recallNote ? esc(s.recallNote) : 'No recall note yet.') + '</p></section><section class="card recall-card"><p class="eyebrow">Teach it back</p><p class="recall-quote">' + (s.teachBack ? esc(s.teachBack) : 'No teach-back note. You can add one in your next focus session.') + '</p></section></div>';
  const nextLine = '<div class="summary-next"><div><p class="eyebrow">Next review</p><p>' + nextReviewText + '</p></div><div><p class="eyebrow">One next step</p><p>' + esc(nextStepText) + '</p></div></div>';
  const footerNote = '<p class="summary-foot-note">' + (t && t.source === 'teacher' ? 'These recall notes travel with your next submission, so your teacher can see how you explained it. ' : '') + (s.endReason === 'early' ? 'This session is stored as ended early. You can begin again when you are ready.' : 'The next step is a short break. You earned it.') + '</p>';
  const actions = '<div class="summary-actions">' + (t ? '<button type="button" class="btn btn-primary" data-action="openTask" data-task-id="' + attr(t.id) + '">Open task ' + icon('arrowRight', 18) + '</button>' : '') + '<button type="button" class="btn btn-secondary" data-action="' + backAction + '">' + (UI.summaryFrom === 'progress' ? 'Back to Progress' : 'Back to Today') + '</button></div>';
  return '<div class="page summary-page">' + head + scoreCard + facts + nextLine + reflection + footerNote + actions + '</div>';
}

/* ---------- Teacher ---------- */
function teacherLockedView() {
  const d = S.snap.derived;
  return '<div class="page teacher-page">' + pageHead('Teacher', 'Teacher view', 'A calm place to set work, read submissions and give one clear next step.') +
    '<div class="teacher-locked"><div class="card lock-card"><div class="lock-card-mark">' + icon('lock', 26) + '</div><h2 class="section-title">Teacher view is locked.</h2><p class="section-copy">Enter the unlock code from the paper to create assignments, mark work and open class packs. Only the code holder should come in here.</p>' +
    '<form class="lock-form" data-form="unlockTeacher" novalidate><div class="field"><label for="teacher-code">Unlock code</label><input class="input code-input" id="teacher-code" name="code" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="20 letters and numbers" data-autofocus required><p class="form-hint">You cannot see the code in OnTask. Check your paper or ask the code holder.</p></div><p class="form-error" role="alert" hidden></p><button type="submit" class="btn btn-primary btn-lg">Open Teacher view ' + icon('arrowRight', 18) + '</button></form></div>' +
    '<div class="teacher-locked-side"><p class="eyebrow">What is inside</p><ul class="method-list"><li><span>1</span><div><strong>Plan the work</strong><p>Title, instructions, due date, steps, a short lesson and flashcards.</p></div></li><li><span>2</span><div><strong>Read the whole attempt</strong><p>See the work, focus minutes, times OnTask stepped in and their recall notes.</p></div></li><li><span>3</span><div><strong>Reply with one next step</strong><p>Mark done or needs another look, leave one short line and set a revision date.</p></div></li></ul></div></div></div>';
}
function ensureTeacherSelection() {
  const rows = S.snap.derived.teacher.assignments;
  if (!rows.length) { UI.teacherSelected = null; UI.teacherStudent = null; return null; }
  let selected = rows.find(a => a.id === UI.teacherSelected) || rows.find(a => a.rows.some(r => r.status === 'submitted')) || rows[0];
  UI.teacherSelected = selected.id;
  const studentKey = UI.teacherStudent;
  let row = selected.rows.find(r => r.studentName === studentKey) || selected.rows[0] || null;
  UI.teacherStudent = row ? row.studentName : null;
  return selected;
}
function teacherView() {
  const d = S.snap.derived, data = S.snap.data, now = d.now, t = d.teacher;
  if (!S.snap.flags.teacherUnlocked) return teacherLockedView();
  const selected = ensureTeacherSelection();
  const totalWaiting = t.assignments.reduce((sum, a) => sum + a.rows.filter(r => r.status === 'submitted').length, 0);
  const focusTotal = t.students.reduce((sum, s) => sum + s.focusMinutes, 0);
  const actions = '<button type="button" class="btn btn-secondary" data-action="lockTeacher">' + icon('lock', 18) + 'Lock</button><button type="button" class="btn btn-secondary" data-action="importPack" data-kind="work">Import work pack</button><button type="button" class="btn btn-secondary" data-action="exportPack" data-kind="class">Export class pack</button><button type="button" class="btn btn-secondary" data-action="newLesson">' + icon('book', 18) + 'New lesson</button><button type="button" class="btn btn-primary" data-action="addTeacherTask">' + icon('plus', 18) + 'New assignment</button>';
  const head = pageHead('Teacher' + (data.meta.teacherName ? ' · ' + esc(data.meta.teacherName) : ''), 'Classwork', 'Set work with a clear next step. Mark it with one useful line.', actions);
  const stats = '<section class="stat-band" aria-label="Class summary"><div class="stat-tile stat-tile-lead"><p class="stat-label">Class</p><p class="stat-value stat-value-text">' + esc(data.meta.className || 'My class') + '</p><p class="stat-note">' + t.students.length + (t.students.length === 1 ? ' student' : ' students') + ' with work here</p></div><div class="stat-tile"><p class="stat-label">Assignments</p><p class="stat-value">' + t.assignments.length + '</p><p class="stat-note">' + t.assignments.filter(a => a.dueAt && a.dueAt > now).length + ' with a future due date</p></div><div class="stat-tile"><p class="stat-label">Waiting to mark</p><p class="stat-value">' + totalWaiting + '</p><p class="stat-note">' + (totalWaiting ? 'Feedback will unlock the next step' : 'Nothing waiting right now') + '</p></div><div class="stat-tile"><p class="stat-label">Focus minutes</p><p class="stat-value">' + Math.round(focusTotal) + '</p><p class="stat-note">Across imported and local work</p></div></section>';
  const helpList = t.helpRequests.filter(h => !h.resolvedAt);
  const helpHtml = (helpList.length || t.helpRequests.length) ? '<section class="card help-card"><div class="card-head"><div><p class="eyebrow">Help notes</p><h2 class="section-title">' + (helpList.length ? helpList.length + (helpList.length === 1 ? ' open help note' : ' open help notes') : 'No open help notes') + '</h2></div></div>' +
    (t.helpRequests.slice(0, 4).map(h => '<div class="help-row' + (h.resolvedAt ? ' is-resolved' : '') + '"><div class="help-row-main"><p class="help-meta"><strong>' + esc(h.studentName) + '</strong> · ' + esc(h.assignmentTitle) + ' · ' + esc(fmtDate(h.createdAt, { weekday: 'short', day: 'numeric', month: 'short' })) + ', ' + esc(fmtTime(h.createdAt)) + '</p><p class="help-text">' + esc(h.text) + '</p></div>' + (h.resolvedAt ? '<span class="badge is-done">Read</span>' : '<button type="button" class="btn btn-secondary btn-sm" data-action="resolveHelp" data-help-id="' + attr(h.id) + '">Mark as read</button>') + '</div>').join('') + '</section>') : '';
  const listHtml = t.assignments.length ? '<div class="teacher-list">' + t.assignments.map(a => {
    const isActive = selected && selected.id === a.id;
    const waiting = a.rows.filter(r => r.status === 'submitted').length;
    const revisit = a.rows.filter(r => r.status === 'needs_work').length;
    return '<button type="button" class="teacher-assign' + (isActive ? ' is-active' : '') + '" data-action="selectTeacherAssignment" data-task-id="' + attr(a.id) + '"' + (isActive ? ' aria-current="true"' : '') + '><span class="teacher-assign-top"><span class="eyebrow">' + esc(a.subject || 'Classwork') + '</span>' + (waiting ? '<span class="badge is-wait">' + waiting + ' to mark</span>' : '') + (!waiting && revisit ? '<span class="badge is-warn">' + revisit + ' to revisit</span>' : '') + '</span><span class="teacher-assign-title">' + esc(a.title) + '</span><span class="teacher-assign-meta">' + esc(fmtDue(a.dueAt, now)) + ' · ' + a.doneCount + ' of ' + a.rows.length + ' done</span></button>';
  }).join('') + '</div>' : '';
  let mainHtml;
  if (!selected) {
    mainHtml = '<div class="card empty teacher-empty">' + emptyState('No assignments yet.', 'Create the first assignment with a short lesson, a few steps and a due date. Add flashcards once it is saved.', '<button type="button" class="btn btn-primary" data-action="addTeacherTask">' + icon('plus', 18) + 'New assignment</button>', 'teacher') + '</div>';
  } else {
    const row = selected.rows.find(r => r.studentName === UI.teacherStudent) || null;
    const sub = row && row.submissionId ? submissionById(row.submissionId) : null;
    const rowsHtml = selected.rows.length ? selected.rows.map(r => '<button type="button" class="student-row' + (row && r.studentName === row.studentName ? ' is-active' : '') + '" data-action="selectTeacherStudent" data-student="' + attr(r.studentName) + '"><div class="student-row-main"><span class="student-name">' + esc(r.studentName) + '</span><span class="student-facts">' + fmtMin(r.focusMinutes) + ' focused · ' + r.sessionCount + (r.sessionCount === 1 ? ' session' : ' sessions') + ' · OnTask stepped in ' + r.leaveCount + (r.leaveCount === 1 ? ' time' : ' times') + '</span></div>' + '<span class="badge is-' + statusClass(r.status) + '">' + esc(r.statusLabel) + '</span></button>').join('') : '';
    let detail = '';
    if (row) {
      const marking = sub ? (row.mark ? row.mark : '') : '';
      const feedbackHistory = sub && sub.feedbackHistory ? sub.feedbackHistory : [];
      const warm = row.lastSessionAt ? 'Last focus ' + relativeDay(row.lastSessionAt, now) : 'No focus session yet.';
      detail = '<div class="student-detail"><div class="student-detail-head"><div><p class="eyebrow">' + esc(row.studentName) + '’s work</p><h3 class="student-detail-title">' + (row.status === 'submitted' ? 'Waiting for feedback' : row.status === 'needs_work' ? 'Needs another look' : row.status === 'done' ? 'Marked done' : 'In progress') + '</h3></div>' + '<div class="student-metrics"><span><strong>' + fmtMin(row.focusMinutes) + '</strong> focused</span><span><strong>' + row.leaveCount + '</strong> ' + (row.leaveCount === 1 ? 'time' : 'times') + ' OnTask stepped in</span><span><strong>' + row.sessionCount + '</strong> ' + (row.sessionCount === 1 ? 'session' : 'sessions') + '</span></div></div>' +
        (row.nextRevisionAt ? '<p class="next-revision-line">' + icon('rotate', 15) + 'Next revision: <strong>' + esc(fmtDate(row.nextRevisionAt, { weekday: 'short', day: 'numeric', month: 'short' })) + ', ' + esc(fmtTime(row.nextRevisionAt)) + '</strong></p>' : '') +
        '<div class="detail-grid"><div class="detail-block"><p class="eyebrow">Submitted work</p>' + (sub ? (sub.text ? '<div class="work-text">' + nl2br(sub.text) + '</div>' : '<p class="muted-copy">No typed text. The student sent a file.</p>') + (sub.fileName ? '<div class="file-chip">' + icon('file', 18) + '<div><strong>' + esc(sub.fileName) + '</strong><small>' + esc(fmtFileSize(sub.fileSize)) + '</small></div><button type="button" class="btn btn-quiet btn-sm" data-action="saveSubmissionFile" data-submission-id="' + attr(sub.id) + '">Save file</button></div>' : '') + '<p class="work-meta">Submitted ' + esc(fmtDateTime(sub.submittedAt)) + (sub.updatedAt !== sub.submittedAt ? ' · updated ' + esc(fmtDateTime(sub.updatedAt)) : '') + ' · ' + warm + '</p>' : '<div class="empty-inline"><p class="muted-copy">No submission yet. ' + esc(warm) + '.</p><p class="form-hint">A focus session can start before the work is sent. When the student submits, the work and recall notes appear here.</p></div>') + '</div>' +
        '<div class="detail-block"><p class="eyebrow">Recall notes</p><div class="recall-note"><p class="recall-note-label">What I remember</p><p>' + (row.recallNote ? esc(row.recallNote) : '<span class="muted-copy">No recall note yet.</span>') + '</p></div><div class="recall-note"><p class="recall-note-label">Teach it back</p><p>' + (row.teachBack ? esc(row.teachBack) : '<span class="muted-copy">No teach-back note yet.</span>') + '</p></div></div></div>' +
        (feedbackHistory.length ? '<div class="previous-feedback"><p class="eyebrow">Earlier feedback</p>' + feedbackHistory.slice().reverse().map(h => '<p><strong>' + (h.mark === 'done' ? 'Done' : 'Needs another look') + ':</strong> ' + esc(h.feedback) + ' <span class="muted-copy">Next step: ' + esc(h.nextStep) + '</span></p>').join('') + '</div>' : '') +
        (sub ? '<form class="mark-form" data-form="mark" data-submission-id="' + attr(sub.id) + '" novalidate><div class="mark-form-head"><p class="eyebrow">Your marking</p><p class="form-hint">Short, kind and useful. One line of feedback, one next step.</p></div>' +
          '<fieldset class="choice-field"><legend>Mark</legend><div class="choice-row"><label class="choice"><input type="radio" name="mark" value="done"' + (marking === 'done' ? ' checked' : '') + ' required><span>Done</span></label><label class="choice"><input type="radio" name="mark" value="needs_work"' + (marking === 'needs_work' ? ' checked' : '') + ' required><span>Needs another look</span></label></div></fieldset>' +
          '<div class="field"><label for="mark-feedback">Feedback</label><input class="input" id="mark-feedback" name="feedback" type="text" maxlength="400" value="' + attr(row.feedback || '') + '" placeholder="One thing that works, or one clear problem." required></div>' +
          '<div class="field"><label for="mark-next">Next step</label><input class="input" id="mark-next" name="nextStep" type="text" maxlength="240" value="' + attr(row.nextStep || '') + '" placeholder="One small thing to do next." required></div>' +
          '<div class="form-row"><div class="field"><label for="mark-revision">Next revision date <span class="label-quiet">(optional)</span></label><input class="input" id="mark-revision" name="nextRevisionAt" type="datetime-local" value="' + attr(localDatetimeValue(row.nextRevisionAt)) + '"><p class="form-hint">Shows on the student’s list. If blank: 3 days for done, 1 day for another look.</p></div></div>' +
          '<p class="form-error" role="alert" hidden></p><div class="form-actions"><button type="submit" class="btn btn-primary">' + (marking ? 'Update marking' : 'Save marking') + '</button>' + (row.status === 'submitted' ? '<span class="form-hint">The student view updates now. The next class pack carries this marking.</span>' : '') + '</div></form>' : '') + '</div>';
    } else {
      detail = '<div class="empty student-empty">' + emptyState('No student work here yet.', 'Import a work pack to bring in submissions and focus facts, or work on this Mac and submit from the student view.', '<button type="button" class="btn btn-secondary" data-action="importPack" data-kind="work">Import work pack</button>', 'file') + '</div>';
    }
    mainHtml = '<div class="card marking-panel"><div class="marking-head"><div><p class="eyebrow">' + esc(selected.subject || 'Classwork') + ' · ' + esc(fmtDue(selected.dueAt, now)) + ' · ' + priorityLabel(selected.priority) + '</p><h2 class="marking-title">' + esc(selected.title) + '</h2><p class="marking-meta">' + selected.rows.length + (selected.rows.length === 1 ? ' student' : ' students') + ' with activity · ' + selected.doneCount + ' done · ' + selected.estimateMin + ' min planned</p></div><button type="button" class="btn btn-secondary" data-action="openTeacherTask" data-task-id="' + attr(selected.id) + '">' + icon('book', 18) + 'Lesson & cards</button></div>' +
      (rowsHtml ? '<div class="student-rows" role="group" aria-label="Students">' + rowsHtml + '</div>' : '') + detail + '</div>';
  }
  const customLessons = (d.lessons || []).filter(l => l.source === 'teacher' || l.source === 'imported' || l.source === 'pack');
  const classLessonsHtml = '<section class="card teacher-lessons"><div class="card-head"><div><p class="eyebrow">Lesson Lock</p><h2 class="section-title">Class lessons</h2></div><button type="button" class="btn btn-secondary btn-sm" data-action="newLesson">' + icon('plus', 15) + 'New lesson</button></div>' +
    '<p class="section-copy">Class lessons appear in every student’s Lessons library and travel in your class pack. Each one teaches in short steps, asks real marked questions and re-teaches wrong answers. No AI or internet is needed.</p>' +
    (customLessons.length ? '<ul class="class-lesson-list">' + customLessons.map(l => '<li class="class-lesson-row"><div class="class-lesson-main"><p class="class-lesson-title">' + esc(l.title) + '</p><p class="class-lesson-meta">' + esc(l.subject) + ' · ' + esc(l.levelLabel || lessonLevelLabel(l.level)) + ' · ' + l.stepCount + (l.stepCount === 1 ? ' step' : ' steps') + '</p></div><button type="button" class="btn btn-quiet btn-sm" data-action="editLesson" data-lesson-id="' + attr(l.id) + '">' + icon('edit', 15) + 'Edit</button><button type="button" class="btn btn-quiet btn-sm" data-action="deleteLesson" data-lesson-id="' + attr(l.id) + '">' + icon('trash', 15) + 'Delete</button></li>').join('') + '</ul>' : '<p class="muted-copy">No class lessons yet. Add one with a short explanation, a worked example, a marked question per step, a recap and a final check.</p>') + '</section>';
  return '<div class="page teacher-page">' + head + stats + helpHtml + classLessonsHtml + '<div class="teacher-layout">' + listHtml + '<div class="teacher-main">' + mainHtml + '</div></div></div>';
}

/* ---------- Settings ---------- */
function studyAppChoices() {
  const ids = ['com.apple.calculator', 'com.apple.Dictionary', 'com.apple.Notes', 'com.apple.Preview', 'com.apple.TextEdit', 'com.apple.iWork.Pages', 'com.apple.iWork.Keynote', 'com.apple.iWork.Numbers', 'com.microsoft.Word', 'com.microsoft.Powerpoint', 'com.microsoft.Excel', 'com.apple.freeform', 'com.apple.iBooksX'];
  return (window.OnTaskCatalog || []).filter(a => ids.includes(a.bundleId));
}
function blockedAppChoices() {
  const ids = ['com.apple.Safari', 'com.google.Chrome', 'org.mozilla.firefox', 'com.microsoft.edgemac', 'com.brave.Browser', 'company.thebrowser.Browser', 'com.operasoftware.Opera', 'com.hnc.Discord', 'com.tinyspeck.slackmacgap', 'com.apple.MobileSMS', 'net.whatsapp.WhatsApp', 'ru.keepcoder.Telegram', 'org.whispersystems.signal-desktop', 'com.spotify.client', 'com.apple.Music', 'com.valvesoftware.steam', 'com.roblox.RobloxPlayer', 'com.mojang.minecraftlauncher', 'com.epicgames.EpicGamesLauncher', 'com.netflix.Netflix', 'com.amazon.primeservices', 'tv.twitch.desktop', 'com.chess.Desktop'];
  return (window.OnTaskCatalog || []).filter(a => ids.includes(a.bundleId));
}
function settingsView() {
  const data = S.snap.data, st = data.settings, d = S.snap.derived;
  const head = pageHead('Settings', 'Settings', 'Make OnTask fit how you study. Focus rules stay locked behind the code.',
    '<button type="button" class="btn btn-primary" data-action="openRules">' + icon('lock', 18) + 'Edit focus rules</button>');
  const theme = '<section class="card settings-card"><div class="card-head"><div><p class="eyebrow">Appearance</p><h2 class="section-title">Light, dark or match this Mac</h2></div></div><div class="theme-options" role="group" aria-label="Theme">' + [['system', 'Match Mac', 'monitor'], ['light', 'Light', 'sun'], ['dark', 'Dark', 'moon']].map(t => '<button type="button" class="theme-option' + (st.theme === t[0] ? ' is-active' : '') + '" data-action="setTheme" data-theme="' + t[0] + '" aria-pressed="' + (st.theme === t[0]) + '">' + icon(t[2], 20) + '<span>' + t[1] + '</span></button>').join('') + '</div></section>';
  const aiStatus = S.snap.aiStatus || {};
  const aiCfg = st.ai || {};
  const localEarly = aiStatus.localReader || {};
  const groqEarly = aiStatus.groq || {};
  const groqOnNow = !!(groqEarly.enabled && groqEarly.available);
  const localAiOnNow = !!(localEarly.enabled && localEarly.available);
  const aiOnNow = !!(aiStatus.configured || groqOnNow || localAiOnNow);
  const aiProviderOptions = [['', 'Off — use the offline fallback'], ['ollama', 'Ollama (local model, free, no key)'], ['openai', 'OpenAI'], ['anthropic', 'Anthropic (Claude)'], ['compatible', 'OpenAI-compatible (custom base URL)']].map(o => '<option value="' + attr(o[0]) + '"' + ((aiCfg.provider || '') === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('');
  const aiDefaultResult = aiStatus.configured
    ? 'AI is on: ' + aiStatus.providerLabel + ' · ' + aiStatus.model + (aiStatus.visionModel && aiStatus.visionModel !== aiStatus.model ? ' · handwriting: ' + aiStatus.visionModel : '') + (aiStatus.source === 'env' ? ' (set by environment variables)' : '') + '.'
    : (localAiOnNow
      ? 'Local AI is on: ' + (localEarly.modelLabel || 'Qwen3.5 2B Q4') + ' reads and marks answers on this Mac. ' + (localEarly.reason || '')
      : 'AI is off: ' + (aiStatus.reason || 'no model is set up') + '. Every mark uses the offline fallback and says so.');
  const aiBadgeText = aiStatus.configured
    ? 'AI on · ' + esc(aiStatus.providerLabel)
    : (groqOnNow ? 'AI on · Groq AI' : (localAiOnNow ? 'AI on · ' + esc(localEarly.badge || ('Local AI on · ' + (localEarly.modelLabel || 'Qwen3.5 2B Q4'))) : 'Not set up · offline fallback'));
  const aiCard = '<section class="card settings-card ai-card" id="ai-settings" data-ai-card><div class="card-head"><div><p class="eyebrow">AI marking and handwriting</p><h2 class="section-title">Mark answers with a real AI model</h2></div><span class="badge ' + (aiOnNow ? 'is-done' : 'is-warn') + '" data-ai-badge data-ai-available="' + (aiOnNow ? 'true' : 'false') + '">' + aiBadgeText + '</span></div>' +
    '<p class="section-copy">When AI is set up, OnTask sends each written, short or numeric answer — typed or handwritten on the whiteboard — with the question and mark scheme to the AI model. The model reads the learner’s actual words, awards marks point by point, says what was hit and missed, and gives short feedback and a re-teach step. Without a model, OnTask uses the offline key-point fallback and labels every mark as fallback.</p>' +
    (aiStatus.source === 'env' ? '<p class="form-hint">AI is currently set by environment variables on this Mac (' + esc(aiStatus.providerLabel) + ' · ' + esc(aiStatus.model) + '). These settings are kept as a local backup.</p>' : '') +
    '<form class="ai-settings-form" data-form="aiSettings" novalidate>' +
    '<div class="field"><label for="ai-provider">AI provider</label><select class="input" id="ai-provider" name="provider">' + aiProviderOptions + '</select></div>' +
    '<div class="field"><label for="ai-base">Base URL</label><input class="input" id="ai-base" name="baseUrl" type="text" autocomplete="off" spellcheck="false" value="' + attr(aiCfg.baseUrl || '') + '" placeholder="https://api.openai.com/v1 or http://127.0.0.1:11434"><p class="form-hint">Leave blank for the default. OpenAI: https://api.openai.com/v1. Anthropic: https://api.anthropic.com/v1. Ollama: http://127.0.0.1:11434.</p></div>' +
    '<div class="field"><label for="ai-model">AI model (marking and typed answers)</label><input class="input" id="ai-model" name="model" type="text" autocomplete="off" spellcheck="false" value="' + attr(aiCfg.model || '') + '" placeholder="gpt-4o-mini, claude-sonnet-4-5 or qwen2.5vl:3b"><p class="form-hint">OpenAI example: gpt-4o-mini. Anthropic example: claude-sonnet-4-5. Local Ollama example: qwen2.5vl:3b.</p></div>' +
    '<div class="field"><label for="ai-vision">Handwriting model (optional)</label><input class="input" id="ai-vision" name="visionModel" type="text" autocomplete="off" spellcheck="false" value="' + attr(aiCfg.visionModel || '') + '" placeholder="Leave blank to use the model above"><p class="form-hint">Use a vision-capable model for whiteboard handwriting. If this is blank, the model above is used for handwriting too.</p></div>' +
    '<div class="field"><label for="ai-key">API key' + (aiStatus.hasKey ? ' (saved on this Mac — leave blank to keep it)' : '') + '</label><input class="input" id="ai-key" name="apiKey" type="password" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="' + (aiStatus.hasKey ? 'A key is saved locally' : 'Paste your API key (not needed for Ollama)') + '"></div>' +
    '<p class="form-hint">The key is stored only in OnTask’s local data on this Mac. It is sent only to the AI provider you choose, and never put in packs, exports or commits. Ollama needs no key: install Ollama, run <code>ollama pull qwen2.5vl:3b</code> in a terminal, then start Ollama. Offline use is never blocked: if the model is missing or fails, OnTask falls back and labels the mark as offline fallback.</p>' +
    '<div class="ai-actions"><button type="submit" class="btn btn-primary">' + icon('check', 17) + ' Save AI settings</button><button type="button" class="btn btn-secondary" data-action="testAi">' + icon('spark', 16) + ' Test connection</button>' + (aiStatus.hasKey && aiStatus.source !== 'env' ? '<button type="button" class="btn btn-quiet" data-action="clearAiKey">Remove saved key</button>' : '') + '</div>' +
    '<p class="ai-test-result" data-ai-test-result role="status">' + esc(UI.aiTest || aiDefaultResult) + '</p></form></section>';
  const groqCfg = st.ai || {};
  const groqOn = !!groqCfg.groqAi;
  const groqModel = groqEarly.modelLabel || groqEarly.model || 'openai/gpt-oss-120b';
  const groqBadge = groqEarly.badge || (groqOn ? 'Groq AI on · check the reason below' : 'Groq AI off');
  const groqReason = groqEarly.reason || (groqOn
    ? 'Groq AI marking is on. Add a Groq API key and press Save, then press Check key to test it.'
    : 'Groq AI marking is off. Turn it on, add your Groq API key, then press Save. OnTask uses the local AI if it is on, or the built-in rules.');
  const groqState = groqEarly.state || (groqOn ? (groqEarly.hasKey ? 'ready' : 'no-key') : 'off');
  const groqCard = '<section class="card settings-card groq-card" id="groq-settings" data-groq-card><div class="card-head"><div><p class="eyebrow">Groq cloud AI marking</p><h2 class="section-title">Mark answers with Groq AI</h2></div><span class="badge ' + (groqOn && groqEarly.available ? 'is-done' : 'is-warn') + '" data-groq-badge data-groq-state="' + attr(groqState) + '" title="' + attr(groqEarly.reason || '') + '">' + esc(groqBadge) + '</span></div>' +
    '<p class="section-copy">Groq cloud AI marks each written, short or numeric answer against the mark-scheme points, using ' + esc(groqModel) + '. It sends the question, the mark-scheme points and the learner’s answer (typed text or the OCR text from the whiteboard) to Groq. Groq waits up to 15 seconds. If Groq is off, has no key, is offline, times out or gives an error, OnTask falls back to the local AI if it is on, then the built-in rules, and says plainly which one marked your answer.</p>' +
    '<form class="ai-settings-form groq-settings-form" data-form="groqSettings" novalidate>' +
    '<div class="field"><label for="groq-enabled" class="check-row"><input type="checkbox" id="groq-enabled" name="enabled"' + (groqOn ? ' checked' : '') + '><span><strong>Use Groq AI marking</strong></span></label><p class="form-hint">Off by default. Turn it on and save a Groq API key to mark with Groq first, before the local AI and the built-in rules.</p></div>' +
    '<div class="field"><label for="groq-api-key">Groq API key' + (groqEarly.hasKey ? ' (saved on this Mac — leave blank to keep it)' : '') + '</label><input class="input" id="groq-api-key" name="groqApiKey" type="password" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="' + (groqEarly.hasKey ? 'A Groq key is saved locally' : 'Paste your Groq API key') + '"></div>' +
    '<p class="form-hint">The key is stored only in OnTask’s local settings file on this Mac. It is sent only to api.groq.com, never to any other site, and never put in packs, exports, logs or error text. Model and address are fixed to Groq. Press Check key to test the key with Groq GET /models.</p>' +
    '<p class="ai-test-result ' + (groqOn && groqEarly.available ? 'is-ok' : (groqOn ? 'is-bad' : '')) + '" data-groq-status role="status">' + esc(groqReason) + '</p>' +
    (UI.groqTest ? '<p class="ai-test-result" data-groq-test-result role="status">' + esc(UI.groqTest) + '</p>' : '<p class="ai-test-result" data-groq-test-result role="status"></p>') +
    '<div class="ai-actions"><button type="submit" class="btn btn-primary">' + icon('check', 17) + ' Save Groq settings</button><button type="button" class="btn btn-secondary" data-action="testGroqKey">' + icon('spark', 16) + ' Check key</button>' + (groqEarly.hasKey ? '<button type="button" class="btn btn-quiet" data-action="clearGroqKey">Remove Groq key</button>' : '') + '</div>' +
    '<p class="form-error" role="alert" hidden></p></form></section>';
  const localStatus = aiStatus.localReader || {};
  const localCfg = st.ai || {};
  const localOn = !!localCfg.localRead;
  const localModels = Array.isArray(localStatus.models) && localStatus.models.length ? localStatus.models : [
    { id: 'qwen3.5-2b-q4', label: 'Qwen3.5 2B Q4', approxMb: 1200, recommended: true },
    { id: 'qwen3.5-4b-q4', label: 'Qwen3.5 4B Q4 (opt-in, bigger)', approxMb: 2800, optIn: true },
    { id: 'llama3.2-3b-q4', label: 'Llama 3.2 3B Q4 (opt-in, bigger)', approxMb: 2100, optIn: true }
  ];
  const localSelected = localCfg.localModel || 'qwen3.5-2b-q4';
  const localModelOptions = localModels.map(function (m) {
    const tag = m.recommended ? ' (default, needs about ' + (m.requiredFreeMb || 3200) + ' MB free)' : (m.optIn ? ' (opt-in, bigger)' : '');
    return '<option value="' + attr(m.id) + '"' + (m.id === localSelected ? ' selected' : '') + '>' + esc(m.label + tag) + '</option>';
  }).join('');
  const localFree = localStatus.freeMb != null ? localStatus.freeMb + ' MB free' : 'free memory not checked yet';
  const localModelMb = localStatus.requiredFreeMb != null ? localStatus.requiredFreeMb : 1200;
  const localModelLabel = localStatus.modelLabel || 'Qwen3.5 2B Q4';
  const localBadge = localStatus.badge || (localOn ? (localStatus.available ? 'Local AI on · ' + localModelLabel : 'Local AI on · check the reason below') : 'Off · existing reader');
  const localStatusLine = localStatus.reason || (localOn ? 'Local AI reading and marking is on, but it has not been checked yet. OnTask uses the existing reader and built-in rules until a model is ready.' : 'Local AI reading and marking is off. OnTask uses the existing online/offline reader and built-in rules.');
  const localNote = localStatus.smallModelNote || 'A small model makes more mistakes than a big one. It can read your writing and mark each point against the mark scheme, but the app calculates the final score from the mark-scheme points.';
  const localCard = '<section class="card settings-card local-reader-card" id="local-reader-settings" data-local-reader-card><div class="card-head"><div><p class="eyebrow">Local AI reading</p><h2 class="section-title">Read handwriting and typed maths with a small local model</h2></div><span class="badge ' + (localOn && localStatus.available ? 'is-done' : 'is-warn') + '" data-local-reader-badge data-local-reader-state="' + attr(localStatus.state || '') + '" title="' + attr(localStatus.reason || '') + '">' + esc(localBadge) + '</span></div>' +
    '<p class="section-copy">Optional and size-limited for an 8 GB Mac. The local model transcribes and explains what you wrote into clean text or LaTeX, and marks each answer point by point against the real mark scheme. The app calculates the final score from the mark-scheme points, so the model cannot invent marks. If it is missing or slow, OnTask uses the built-in rules or the rough offline reader and says so plainly on screen.</p>' +
    '<form class="ai-settings-form local-reader-form" data-form="localReaderSettings" novalidate>' +
    '<div class="field"><label for="local-read-enabled" class="check-row"><input type="checkbox" id="local-read-enabled" name="enabled"' + (localOn ? ' checked' : '') + '><span><strong>Use local AI to read my writing and mark my answers</strong></span></label><p class="form-hint">Off by default. When on, OnTask tries Ollama first, then llama.cpp. If a server or model is missing, it still works with its existing offline reader and built-in rules, and says so.</p></div>' +
    '<div class="field"><label for="local-read-model">Model size</label><select class="input" id="local-read-model" name="localModel">' + localModelOptions + '</select><p class="form-hint">Default Qwen3.5 2B Q4 needs about 3200 MB free to load. Qwen3.5 4B or Llama 3.2 3B are opt-in and bigger. OnTask never allows 7B or larger and never pulls a big model automatically.</p></div>' +
    '<p class="local-memory" data-local-memory>Free memory now: ' + esc(localFree) + '. ' + esc(localModelLabel) + ' needs about ' + esc(localModelMb) + ' MB. OnTask stops and uses the existing reader if free memory is low.</p>' +
    '<p class="local-ai-note" data-local-note>' + esc(localNote) + '</p>' +
    '<p class="ai-test-result ' + (localOn && localStatus.available ? 'is-ok' : 'is-bad') + '" data-local-reader-status role="status">' + esc(localStatusLine) + '</p>' +
    (UI.localReaderTest ? '<p class="ai-test-result" data-local-test-result role="status">' + esc(UI.localReaderTest) + '</p>' : '<p class="ai-test-result" data-local-test-result role="status"></p>') +
    '<div class="ai-actions"><button type="submit" class="btn btn-primary">' + icon('check', 17) + ' Save local reader settings</button><button type="button" class="btn btn-secondary" data-action="testLocalReader">' + icon('spark', 16) + ' Check local reader</button></div>' +
    '<p class="form-hint">To use Ollama yourself: install Ollama, run <code>ollama pull qwen3.5:2b</code> in a terminal, then start Ollama. OnTask will not download it for you. Context is kept between 2048 and 4096 tokens; only one answer is read or marked at a time; the model is unloaded after each call and there is a 45-second timeout before the built-in rules take over.</p>' +
    '<div class="field"><label for="marking-language">Marking language</label><select class="input" id="marking-language" name="language" data-change="languageSetting">' + (function () {
      const I = window.OnTaskI18n;
      const langs = I && Array.isArray(I.LANGUAGES) ? I.LANGUAGES : [{ code: 'en', label: 'English', status: 'source' }];
      let cur = 'en'; try { cur = I ? I.normalise(localStorage.getItem('ontask:language') || 'en') : 'en'; } catch (e) {}
      return langs.map(function (l) { return '<option value="' + attr(l.code) + '"' + (l.code === cur ? ' selected' : '') + '>' + esc(l.label + (l.code === 'en' ? '' : ' (draft)')) + '</option>'; }).join('');
    })() + '</select><p class="form-hint">Draft packs translate the new marking labels, reasons and next step only; the rest of the app stays English. Arabic switches to right-to-left. Draft translations need a native-speaker check before release.</p></div>' +
    '<p class="form-error" role="alert" hidden></p></form></section>';
  const focusRules = '<section class="card settings-card"><div class="card-head"><div><p class="eyebrow">Focus rules</p><h2 class="section-title">Only OnTask and your study apps stay open</h2></div><button type="button" class="btn btn-secondary btn-sm" data-action="openRules">' + icon('lock', 15) + 'Change with code</button></div>' +
    '<div class="rule-block"><p class="rule-label">Study apps that can stay open</p><div class="tag-list">' + st.allowedApps.map(a => '<span class="tag">' + esc(a.name) + '</span>').join('') + '</div></div>' +
    '<div class="rule-block"><p class="rule-label">Always blocked apps</p><div class="tag-list">' + st.blockedApps.map(a => '<span class="tag tag-muted">' + esc(a.name) + '</span>').join('') + '</div></div>' +
    '<div class="rule-block"><p class="rule-label">Blocked sites in Study web</p><div class="tag-list">' + st.blockedSites.map(s => '<span class="tag tag-muted">' + esc(s) + '</span>').join('') + '</div><form class="inline-form" data-form="addSite" novalidate><label class="sr-only" for="add-site">Add a blocked site</label><input class="input" id="add-site" name="site" type="text" placeholder="Add a site, for example facebook.com" autocomplete="off" spellcheck="false"><button type="submit" class="btn btn-secondary">Block site</button></form><p class="form-hint">You can add blocks without the code. Removing a block or changing the study apps needs the code.</p><p class="form-error" role="alert" hidden></p></div>' +
    '<p class="rule-note">' + (st.strictMode ? 'Strict mode is on: after the correct code there is a ' + st.strictWaitSeconds + '-second wait before a session ends early.' : 'Strict mode is off. You can turn it on when you start a session, or turn it on here with the code.') + '</p></section>';
  const codeCard = '<section class="card settings-card"><div class="card-head"><div><p class="eyebrow">Unlock code</p><h2 class="section-title">One code, kept on paper</h2></div><span class="badge is-done">' + (data.meta.onboardingComplete ? 'Set' : 'Not set') + '</span></div><p class="section-copy">The code holder can end sessions early, open Teacher view, and change focus rules. OnTask stores only a one-way fingerprint. It cannot show the code again.</p><p class="form-hint">If the code is lost, there is no in-app recovery. Keep the paper safe. OnTask never asks for the code by message or email.</p></section>';
  const packs = '<section class="card settings-card"><div class="card-head"><div><p class="eyebrow">Classwork files</p><h2 class="section-title">Move work without an account</h2></div></div><p class="section-copy">A work pack carries your classwork submissions, focus facts, recall notes and weekly self-checks. Own tasks stay on this Mac. A class pack brings assignments, feedback and class lessons from your teacher. Send files with AirDrop, a shared folder or a USB stick. Nothing goes through a server.</p><div class="pack-actions"><button type="button" class="btn btn-secondary" data-action="exportPack" data-kind="work">' + icon('file', 18) + 'Export my work pack</button><button type="button" class="btn btn-secondary" data-action="importPack" data-kind="class">' + icon('file', 18) + 'Import class pack</button></div><p class="form-hint">Teacher packs are exported and imported from Teacher view, behind the code.</p></section>';
  const privacy = '<section class="card settings-card"><div class="card-head"><div><p class="eyebrow">Privacy and quiet</p><h2 class="section-title">Local only. No sound. No tracking.</h2></div></div><ul class="privacy-list"><li>' + icon('check', 18) + '<span>Your classwork, cards and focus facts are stored only in OnTask’s folder on this Mac.</span></li><li>' + icon('check', 18) + '<span>AI marking is off until you set a provider. When it is on, only the answer, question and mark scheme go to that provider to be marked or read.</span></li><li>' + icon('check', 18) + '<span>No account, no analytics, no ads, no external tracking.</span></li><li>' + icon('check', 18) + '<span>OnTask never plays sound, including in Study web.</span></li><li>' + icon('check', 18) + '<span>Study web keeps no saved cookies, blocks downloads, and denies camera, microphone, location and notifications.</span></li><li>' + icon('check', 18) + '<span>Review reminders are shown inside OnTask in Today and Review. They stay on this Mac.</span></li></ul></section>';
  const sampleCard = data.meta.isSample ? '<section class="card settings-card sample-card"><div class="card-head"><div><p class="eyebrow">Sample workspace</p><h2 class="section-title">Try it, then start your own</h2></div><span class="badge is-info">Sample</span></div><p class="section-copy">This sample uses the unlock code <strong>' + SAMPLE_CODE + '</strong>. When you are ready, clear it and set up your own workspace with your own code.</p><button type="button" class="btn btn-danger-ghost" data-action="resetSample" data-confirm="0">Set up my own workspace</button></section>' : '';
  const profile = '<section class="card settings-card"><div class="card-head"><div><p class="eyebrow">This study space</p><h2 class="section-title">' + esc(data.meta.studentName || 'Student') + ' · ' + esc(data.meta.className || 'My class') + '</h2></div></div><p class="section-copy">' + (data.meta.teacherName ? 'Teacher: ' + esc(data.meta.teacherName) + '. ' : '') + 'OnTask 1.0 · ' + d.tasks.length + ' tasks · ' + d.cards.length + ' cards · ' + data.sessions.length + ' focus sessions stored.</p></section>';
  return '<div class="page settings-page">' + head +     '<div class="settings-grid"><div class="settings-main">' + theme + groqCard + localCard + aiCard + focusRules + packs + '</div><aside class="settings-side">' + sampleCard + codeCard + privacy + profile + '</aside></div></div>';
}

/* ---------- app render ---------- */
function currentViewKey() { return UI.view + '|' + (UI.view === 'week' ? UI.weekOffset : '') + '|' + (UI.view === 'summary' ? (UI.summaryId || '') : '') + '|' + (UI.view === 'teacher' ? S.snap.flags.teacherUnlocked + '|' + UI.teacherSelected + '|' + UI.teacherStudent : ''); }
function renderApp() {
  const app = document.getElementById('app');
  if (!S.snap) { app.innerHTML = '<div class="boot"><div class="boot-brand">' + logoMark(44) + '<span>OnTask</span></div><div class="boot-bar"><span></span></div><p class="boot-text">Opening your study space…</p></div>'; return; }
  applyTheme();
  document.documentElement.classList.toggle('is-mac', !!S.snap.flags.isMac);
  if (S.snap.flags.phase !== 'idle' && typeof renderLock === 'function') { document.body.classList.add('lock-active'); document.body.classList.remove('modal-open'); renderLock(); return; }
  document.body.classList.remove('lock-active');
  document.getElementById('lock-root').innerHTML = '';
  if (!S.snap.data.meta.onboardingComplete) { renderOnboarding(); return; }
  let content = '';
  if (UI.view === 'planner') content = plannerView();
  else if (UI.view === 'week') content = weekView();
  else if (UI.view === 'lessons') content = lessonsView();
  else if (UI.view === 'pastpapers') content = (typeof pastPapersView === 'function' ? pastPapersView() : '');
  else if (UI.view === 'olympiad') content = olympiadView();
  else if (UI.view === 'review') content = reviewView();
  else if (UI.view === 'progress') content = progressView();
  else if (UI.view === 'teacher') content = teacherView();
  else if (UI.view === 'settings') content = settingsView();
  else if (UI.view === 'summary') content = summaryView();
  else content = todayView();
  const prevWrap = document.querySelector('.main-wrap');
  const prevWrapScroll = prevWrap ? prevWrap.scrollTop : 0;
  const prevMain = document.getElementById('main');
  const prevMainScroll = prevMain ? prevMain.scrollTop : 0;
  const prevWinScroll = window.scrollY || 0;
  app.innerHTML = '<div class="app-shell">' + sidebarHtml() + '<div class="main-wrap">' + mobileTopHtml() + '<main id="main" class="main" tabindex="-1">' + content + '</main></div>' + mobileNavHtml() + '</div>';
  const key = currentViewKey();
  if (UI.lastViewKey !== key) {
    UI.lastViewKey = key;
    const main = document.getElementById('main'); if (main) { try { main.scrollTop = 0; } catch (e) {} }
    const wrap = document.querySelector('.main-wrap'); if (wrap) { try { wrap.scrollTop = 0; } catch (e) {} }
    try { window.scrollTo(0, 0); } catch (e) {}
  } else {
    // Re-rendering the same view must not jump back to the top.
    const wrap = document.querySelector('.main-wrap'); if (wrap) { try { wrap.scrollTop = prevWrapScroll; } catch (e) {} }
    const main = document.getElementById('main'); if (main) { try { main.scrollTop = prevMainScroll; } catch (e) {} }
    try { window.scrollTo(0, prevWinScroll); } catch (e) {}
  }
  if (UI.view === 'pastpapers' && typeof PastPapersUI !== 'undefined' && PastPapersUI.afterRender) { try { PastPapersUI.afterRender(); } catch (e) {} }
}
